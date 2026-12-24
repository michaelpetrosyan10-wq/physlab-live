/** The coach for "Identical particles". See README.md in the folder above. */
import type { Random } from "../random";
import { fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, BOLTZMANN, capital, LIGHT, many, num, PEOPLE, PLANCK, plus, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "like-strangers", habit: "adding", name: "Counted them like strangers",
    thinking: "There are two ways, each with its own chance, and chances of different ways add up. With dice, with coins, or with any two things that you could mark, that is exactly right.",
    why: [
      "Put two dollars into a bank account and take one out. Which of the two was it? The bank is not hiding the answer. There are two dollars in the account, but no first one and no second one. Identical particles are like that.",
      "A hidden mark would show. Then two electrons with equal spins would reach the counter at 90° as often as strangers do. They never get there. So both ways lead to one and the same end, and the arrows have to be put together before you square: (1 + 1)² = 4 or (1 − 1)² = 0, but not 1 + 1 = 2.",
    ],
    fix: "Ask whether anything in the world could tell the two ends apart. If nothing could, it is one end with two ways: arrows first, then the square.",
    always: "No difference at all? One end, two ways, arrows first.",
  },
  {
    id: "took-strangers-for-twins", habit: "limits", name: "Took strangers for twins",
    thinking: "They are the same kind of particle, so they are identical. The rule had just worked so well, and a spin that points the other way looks like a small detail.",
    why: [
      "Small or not, it can be read. Afterwards the electron in the counter has spin up or it has spin down. These are two different ends, as different as helium in the counter and neon in the counter.",
      "Take two white balls, one of them with a tiny dot of ink. You need not look at the dot. It is enough that anybody could. From then on \"the dotted one is here\" and \"the plain one is here\" are two stories and not one.",
    ],
    fix: "Compare everything that could be known at the end: the kind of particle and its spin. Only if all of it agrees do the arrows combine.",
    always: "Same kind and same spin. Only then the arrows combine.",
  },
  {
    id: "wrong-family", habit: "names", name: "Used the rule of the other family",
    thinking: "Both families are made of particles that nobody can tell apart, and in both the arrows are combined before squaring. So it is easy to take the plus of the one for the minus of the other.",
    why: [
      "Let both particles head for the very same state, where the two arrows are equal. A plus gives 2 f, and the state fills up with more and more particles. That is light in a laser. A minus gives f − f, which is nothing. That is an electron looking for room in an atom.",
      "If electrons used the plus, all the electrons of an atom would sit at the bottom, and there would be no salt, no water and no you. So the minus must belong to them.",
    ],
    fix: "Settle the family first. Electrons, protons and neutrons, with spin one half, subtract. Photons, and things built from an even number of fermions, add.",
    always: "Electrons, protons, neutrons: minus. Photons and even groups: plus.",
  },
  {
    id: "some-of-the-parts", habit: "part", name: "Counted only some of the parts",
    thinking: "One part stands out and gets counted: the heavy nucleus, the electrons that make the chemistry, or the first of several cases that comes to mind. The others are easily left out.",
    why: [
      "One missing part can turn the answer around. The nucleus of lithium-6 has 3 protons and 3 neutrons, six in all, which is even. Add the 3 electrons, and the atom has nine, which is odd. The bare nucleus is a boson and the whole atom is a fermion.",
      "It is the same with ways, and with gains and losses. Throw two coins. One head and one tail comes up in half of the throws and not in a quarter, because it can happen in two ways. Count only one of them, and half of it is gone.",
    ],
    fix: "Make the whole list before you calculate: every part of an atom, every way to the same end, everything that gives and everything that takes.",
    always: "Write the whole list down first. Then count.",
  },
  {
    id: "chemistry-decides", habit: "names", name: "Judged by weight, charge or chemistry",
    thinking: "Things with the same name, the same chemistry or nearly the same weight should behave alike. And if they do not, weight or charge seems the natural place to look. In most of daily life that works.",
    why: [
      "Look at potassium. Potassium-39 is a boson, potassium-40 a fermion, and potassium-41 a boson again. The weight goes up by the same amount each time, and the family jumps there and back. Nothing that grows smoothly can do that. Only odd and even jump like this.",
      "And the chemistry is the same for all three, since each has 19 electrons and 19 protons. What differs is one neutron more, and with it one minus sign more.",
    ],
    fix: "Forget how heavy it is and what it reacts with. Count the fermions in it, and look only at whether the number is odd or even.",
    always: "Not heavy or light. Only odd or even.",
  },
  {
    id: "lost-the-one", habit: "part", name: "Lost the 1",
    thinking: "The 1 looks like a small extra beside the other number, so it slips away. When there are a great many photons it really does hardly matter.",
    why: [
      "Go to the other end, where the state is empty. With n alone, an atom in the dark could never give out light, and no lamp could ever be lit. The first photon comes from the 1.",
      "In Planck's formula it is the same. Let a photon cost a tenth of kT, so that the power of e is 1.105. With the 1 taken away the bottom is 0.105, and that makes 9.5 photons. Without it you get 0.9. For slow waves the 1 is nearly everything.",
    ],
    fix: "Write n + 1 for giving out, n for taking in, and the power of e minus 1 in Planck's formula. Then test each with an empty or a very full state.",
    always: "Test it with zero photons there. The 1 must do its work.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Three of them, so three times as much. Half the width, so twice as much. Prices and distances work like this all day long, and it feels safe.",
    why: [
      "Let three friends sit down on three chairs in every possible order, and write the orders down. The first friend has 3 choices, the next 2 and the last 1, so there are 6 orders and not 3. With four friends there are 24.",
      "Or squeeze an electron into half the width. Its wave is half as long, so its momentum is twice as large. The energy goes with the square of the momentum, and 2 × 2 = 4.",
    ],
    fix: "Ask what kind of growth it is before you scale: ways to share out multiply, and energies of motion go with a square.",
    always: "Count the ways or find the square before you scale anything.",
  },
  {
    id: "hidden-force", habit: "cause", name: "Looked for a force",
    thinking: "Where things gather, something seems to pull them together. Where they stay apart, something seems to push. And electrons do have a charge, so a push is close at hand.",
    why: [
      "Cross the beams of two flashlights. They pass through each other, since photons neither pull nor push one another. Still photons love to share a state. And neutrons have no charge at all, yet two of them with equal spins avoid each other just as electrons do.",
      "So it cannot be a force. What acts is the way in which arrows add up. For bosons they help each other, for fermions they cancel, and the counts come out higher or lower.",
    ],
    fix: "Do not ask who pushes. Ask how many ways there are, and whether their arrows add or cancel.",
    always: "Nobody pulls, nobody pushes. Ask how the arrows add up.",
  },
  {
    id: "all-at-the-bottom", habit: "limits", name: "Put them all at the bottom",
    thinking: "Everything settles as low as it can: water, marbles, a tired hiker. So all the electrons seem to belong in the lowest state, and for bosons that would even be true.",
    why: [
      "Then every atom would be like helium, small and wanting nothing. But sodium has an electron so loose that a spark or a flame shakes it, and you see its yellow light in many street lamps. It is out there because farther in there is no room.",
      "Try to put two electrons with equal spins into one state. First here and second there has the arrow a b. The other way around has a b as well. The minus sign makes a b − a b = 0. It never happens.",
    ],
    fix: "Fill from below, two to a cloud with opposite spins. When a level is full, the next electron has to go higher.",
    always: "Two to a cloud, spins opposite. Then one level up.",
  },
  {
    id: "forgot-two-spins", habit: "part", name: "Forgot that each place counts twice",
    thinking: "You counted the clouds or the waves themselves, and each of them looks like one place. That a spin can point two ways, or that light can shake in two directions, was left out.",
    why: [
      "Look at helium. If each cloud took only one electron, its second one would sit far out and be easy to pull off, as in lithium. But no atom holds its electrons harder than helium. Both sit in the lowest cloud.",
      "They may, because their spins are opposite. A state is everything that can be said about a particle, so \"this cloud, spin up\" and \"this cloud, spin down\" are two states. There is no third spin, and that is why it stops at two.",
    ],
    fix: "Read \"state\" as \"where and how it moves, and which way its spin points\". So every cloud and every wave has two places.",
    always: "A state has a spin in it. Two spins, two places.",
  },
  {
    id: "every-wave-kt", habit: "limits", name: "Gave every wave its share kT",
    thinking: "In heat everything gets the same share, kT. That is true for atoms in a gas and for slow waves, so you used it here as well.",
    why: [
      "Then the room you sit in would blaze. Violet light has far more kinds of waves than red, and X-rays more still. If each of them held kT, your walls would pour out violet light and X-rays, even at night. They are dark.",
      "Light comes in lumps. At room temperature one photon of green light costs about 90 times kT. Heat can hardly ever pay that, so this wave is empty nearly always, and its share is far below kT.",
    ],
    fix: "First compare the price of one photon with kT. Only if it is much cheaper than kT is the old rule nearly right.",
    always: "First ask: what does one photon cost, measured in kT?",
  },
  {
    id: "crowd-is-enough", habit: "part", name: "Trusted the crowd alone",
    thinking: "The crowd draws each atom back into the common state, by the factor n + 1, and n is enormous. So it seems that such a crowd must always flow without friction.",
    why: [
      "Look at it from the side of the stone. It is slowed if it can hand over energy and momentum. Among atoms that do not push each other it can knock out a single one, as gently as it likes. Half the kick costs a quarter of the energy, so there is always something it can afford.",
      "In real helium the neighbors go along, and every gentle kick turns into sound. Half the kick then costs half the energy. Nothing cheap is left, and that is what makes slow flow free.",
    ],
    fix: "Ask two questions: is there a crowd in one state, and what is the cheapest thing that a stone can stir up in it?",
    always: "Crowd or not, ask what the stone can stir up.",
  },
  {
    id: "cheapest-energy", habit: "names", name: "Paid only one of the two prices",
    thinking: "What costs least is stirred up first. That sounds like common sense. So you looked at the energy alone, or at the speed alone, and did not ask whether energy and momentum can both be paid at the same time.",
    why: [
      "A stone cannot hand over energy alone. Whatever it makes must also carry off momentum, and a stone at the speed V that gives away the momentum p loses the energy V p, no more and no less.",
      "Think of a shop where you must pay a fixed amount for each kilogram. A thing for 10 dollars that weighs 1 kg is harder to get than one for 20 dollars that weighs 5 kg, if you may only pay 4 dollars a kilogram.",
    ],
    fix: "Divide energy by momentum for each thing. The smallest ratio is the speed at which friction can begin.",
    always: "Energy divided by momentum. Compare only these ratios.",
  },
  {
    id: "side-story", habit: "cause", name: "Took a side story for the reason",
    thinking: "What you picked belongs to the picture you have of the thing, and it comes to mind first. It sounds right, and it may even play a part. But it is not what decides here.",
    why: [
      "Test a reason by taking it away. Take the mirrors from a laser and send the light once through a long tube of lifted atoms: it still gets stronger, all in step. Take away the atoms that are lifted, and the best mirrors in the world only pass around what you put in.",
      "The other test is to keep the reason and see whether the effect comes back elsewhere. Red bulbs and red paint are everywhere, and none of them makes a beam like a laser.",
    ],
    fix: "Ask of each explanation: if this were gone, would the thing stop? If this were there alone, would it happen?",
    always: "Take the reason away in your mind. Does the effect go too?",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers and a good idea of what goes with what. Then one step went wrong on the way: divided instead of multiplied, a plus for a minus, a square, a root or a ½ that does not belong there, or the wrong one of two numbers.",
    why: [
      "A quick test shows it. Make one number very large and ask in words what should happen. If a photon costs a great deal, there must be few of them. If your way gives many, a fraction stands on its head.",
      "Going back over the result helps too. If you say that 4 photons are there, then n/(n + 1) is 4/5, and that has to be the share of atoms that are up. Put your answer into the first line, and see whether both sides agree.",
    ],
    fix: "Say in words which way the answer must go when one number grows. Then check that your formula does the same.",
    always: "Make one number huge and watch which way the answer goes.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "The number you found is true and it is needed. It comes from the middle of the way, though, and it took enough work to feel like the end.",
    why: [
      "Say what your number is in words, with its unit. \"0.6 is the arrow\" is not yet a chance, and \"5 kinds of waves fit\" is not yet a number of photons.",
      "In quantum mechanics there is nearly always one more step at the end: the square. An arrow 0.6 long means a chance of 0.36, and the two are never the same, except for 0 and 1.",
    ],
    fix: "Before you answer, say \"my number is this, of that\" with its unit, and compare it with the last sentence of the question.",
    always: "Name your number, then read the last sentence once more.",
  },
];

type Wrong = Made["wrong"][number];
const miss = (value: number, mistake: string, why: string, ...work: string[]): Wrong & { value: number } => ({ value, mistake, why, ...(work.length > 0 && { work }) });

const ADD = ["helium-4 nuclei", "carbon-12 nuclei", "oxygen-16 nuclei", "neon-20 nuclei"] as const, SUBTRACT = ["electrons", "protons", "neutrons", "helium-3 nuclei"] as const;
/** What two arrows give, at `turn` degrees from each other, when they add (sign 1) or subtract (−1). Drawn tip to tail. */
const tipToTail = (a: number, b: number, turn: number, sign: number) => (a + sign * b * Math.cos((turn * Math.PI) / 180)) ** 2 + (sign * b * Math.sin((turn * Math.PI) / 180)) ** 2;
/** Goes through all pairs from two beams of 100 particles, some of them up, and counts the strangers. */
const strangersIn = (up1: number, up2: number) => { let n = 0; for (let i = 0; i < 100; i++) for (let j = 0; j < 100; j++) if (i < up1 !== j < up2) n++; return n / 10000; };

const tellApart: Idea = {
  id: "tell-apart", name: "Twins or strangers?",
  spot: "Two particles meet, a counter stands at 90° or at some other angle, and you are told what strangers would give, or how the spins point.",
  teach: [
    "Compare two dollar bills with two dollars in a bank account. Each bill has a number printed on it. Hand one over, and you can say which it was. The dollars in the account have no numbers. Spend one, and nobody can say which one it was, because there is nothing to say.",
    "Swap two bills, and you have a new situation. Swap two dollars in the account, and it is the same account as before. So \"the first here, the second there\" and the other way around are not two ends. They are two ways to one end, and for that the arrows combine before you square.",
    "Let each arrow be 1 long, as at 90°. Strangers give 1 + 1 = 2. Bosons give (1 + 1)² = 4, twice as many. Fermions give (1 − 1)² = 0. The average of 4 and 0 is 2 again, and at every angle strangers lie just in the middle between the two families.",
    "Opposite spins are like numbers on the bills: somebody could read them. So in a beam with mixed spins sort the pairs first. The pairs with equal spins are twins and the others are strangers. Work out each group by itself and add the counts.",
  ],
  see: {
    demo: { plot: "twins" },
    guess: "Leave the electric push at 0 and set the angle to 60°. Strangers give 4.44 there, and twins that add give 7.11. What will the twins that subtract give? Guess from these two numbers, then read it off. After that go to 90° and raise the push.",
    saw: "They give 1.78, just as far below 4.44 as 7.11 lies above it. At 90° you read 2, 4 and 0, whatever the push. At 60° a push of 2 turns it around: now those that add give less, 2.88, and those that subtract give 6.01. Strangers stay in the middle.",
  },
  plan: [
    "Ask what could be known at the end: the kind of particle and its spin. Sort the pairs into twins and strangers.",
    "Strangers: square each arrow, then add.",
    "Twins: put the arrows together first, with plus for bosons and minus for fermions, then square.",
    "With a mixed beam, give each group its share and add the counts.",
  ],
  say: {
    ask: "If nobody can tell two electrons apart, how can an experiment ever show that they are identical?",
    points: ["If a hidden mark existed, there would be two different ends", "Then the chances would add, and electrons would arrive at 90°", "With equal spins none arrive there", "So nature itself finds no difference"],
    model: "You count at 90°. If each electron had a mark, even one we cannot see, then \"this one in the counter\" and \"that one in the counter\" would be two ends, and their chances would add. Some electrons would arrive. But with equal spins none ever does. The two arrows have cancelled, and arrows can only cancel when both ways lead to the very same end. So there is no mark.",
  },
  step: "The same in every way",
  before: { lesson: "amplitudes", what: "when amplitudes add and when chances add, and the two nuclei that meet at a counter" },
  make: (r, level): Made | null => {
    const C = r.pick([20, 30, 40, 50, 60, 80, 90, 100, 120, 150, 160, 200, 240, 300]), per = r.pick(["an hour", "a minute", "a day"]);
    const setting = `If they were as different as helium and neon, but with the same push between them, a counter at 90° would get ${C} ${per}`;
    if (level === 1) {
      const kind = r.int(0, 4);
      if (kind === 0) {
        const pair = r.pick(ADD);
        return {
          question: `Two beams of ${pair} meet head-on. ${setting}. How many does it really get?`,
          right: { value: 2 * C, why: `They are bosons without spin, so nothing tells them apart. The arrows add first: (1 + 1)² = 4 where strangers give 1 + 1 = 2. That is twice ${C}.` },
          wrong: [
            miss(C, "like-strangers", "That would need two different ends. Nobody can say which of the two is in the counter, so there is only one.", "1 + 1 = 2, as for strangers", `So ${C}`),
            miss(4 * C, "stopped-early", `Four is right when you compare with one way alone. The ${C} already count both ways, so the factor is 4 / 2 = 2.`, "(1 + 1)² = 4", `4 × ${C} = ${num(4 * C)}`),
            miss(0, "wrong-family", "The arrows would cancel for fermions. These nuclei are built from an even number of them, so they add.", "1 − 1 = 0"),
          ],
          typed: { unit: per, hint: "Let each way have an arrow of length 1. What do strangers give, and what do two arrows give that are added before squaring?" },
          solution: ["At 90° there are two ways to make the counter click, with equal arrows. Let each be 1 long.", `Strangers have two different ends: 1² + 1² = 2, and that is the ${C} ${per}.`, `These nuclei have one end with two ways, and they are bosons: (1 + 1)² = 4. That is twice as much, ${2 * C} ${per}.`],
          sense: "Nothing is made from nothing. The extra ones at 90° are missing elsewhere, at other angles or straight on.",
          proof: () => 2 * C - (C / 2) * tipToTail(1, 1, 0, -1),
        };
      }
      if (kind === 1) {
        const pair = r.pick(SUBTRACT);
        return {
          question: `Two beams of ${pair} meet head-on. In one beam all spins are up, in the other all are down, and the spins stay as they are. ${setting}. How many does it really get?`,
          right: { value: C, why: `The spin says which one is in the counter. These are two different ends, so the chances add, as for strangers: ${C}.` },
          wrong: [
            miss(0, "took-strangers-for-twins", "Nothing arrives only if the spins are equal. Here the spin in the counter gives away which one it is.", "1 − 1 = 0"),
            miss(2 * C, "wrong-family", "That is what twins that add would give. Here the particles are not even twins, because their spins differ.", `(1 + 1)² = 4, so 2 × ${C} = ${2 * C}`),
            miss(C / 2, "took-strangers-for-twins", "Half is right for an ordinary beam, where half of the pairs have equal spins. Here no pair has.", `${C} / 2 = ${num(C / 2)}`),
          ],
          typed: { unit: per, hint: "Could anybody find out afterwards which of the two is in the counter?" },
          solution: ["Look at the end. A particle is in the counter, and its spin can be read.", "Spin up means it came from the first beam, spin down from the second. So there are two different ends.", `For different ends the chances add, just as for helium and neon: ${C} ${per}.`],
          sense: "Nobody has to read the spin. It is enough that it is there to be read.",
          proof: () => (C / 2) * (tipToTail(1, 0, 0, 1) + tipToTail(0, 1, 0, 1)),
        };
      }
      if (kind === 2) {
        const pair = r.pick(SUBTRACT);
        return {
          question: `Two ordinary beams of ${pair} meet head-on, with spins up and down mixed evenly in both. ${setting}. How many does it really get?`,
          right: { value: C / 2, why: `Half of the pairs have equal spins, and they never get to 90°. The other half count like strangers: half of ${C}.` },
          wrong: [
            miss(C, "like-strangers", "That would be right if no two of them were twins. Half of the pairs have equal spins, and those are.", `All pairs count like strangers: ${C}`),
            miss(0, "took-strangers-for-twins", "Only pairs with equal spins give nothing. Half of the pairs have opposite spins.", "1 − 1 = 0 for all pairs"),
            miss(2 * C, "wrong-family", "Twice as many is what bosons give. These have spin one half, and their arrows subtract.", `2 × ${C} = ${2 * C}`),
          ],
          typed: { unit: per, hint: "Four kinds of pairs meet: up-up, down-down, up-down and down-up. What does each kind give at 90°?" },
          solution: ["Four kinds of pairs meet, all equally often: up-up, down-down, up-down, down-up.", "The first two kinds are twins. Their arrows are equal and subtract, so none of them arrive at 90°.", `The last two can be told apart by the spin, so they count like strangers. That is half of all pairs: ${C} / 2 = ${num(C / 2)} ${per}.`],
          sense: "An ordinary beam gives half of what strangers give. If it gives less, the spins are partly lined up.",
          proof: () => C * strangersIn(50, 50),
        };
      }
      if (kind === 3) {
        const pair = r.pick(ADD), M = 2 * C;
        return {
          question: `Two beams of ${pair} meet head-on, and a counter at 90° gets ${M} ${per}. How many would it get if the two beams were different nuclei with just the same push between them?`,
          right: { value: C, why: `Twins that add give (1 + 1)² = 4 where strangers give 1 + 1 = 2. So strangers give half: ${C}.` },
          wrong: [
            miss(M, "like-strangers", "The push is the same, but the way of counting is not. Different nuclei have two ends, and identical ones have only one.", `The same push, so the same ${M}`),
            miss(M / 4, "stopped-early", "A quarter is what one of the two ways would give alone. Strangers still have both ways.", `${M} / 4 = ${num(M / 4)}`),
            miss(2 * M, "upside-down", "You went the wrong way. It is the identical ones that arrive more often at 90°.", `2 × ${M} = ${num(2 * M)}`),
          ],
          typed: { unit: per, hint: "Which of the two gives more at 90°, twins that add or strangers, and by what factor?" },
          solution: ["Let the arrow of each way be 1 long.", `Identical bosons: (1 + 1)² = 4, and that is the ${M} ${per}.`, `Different nuclei: 1² + 1² = 2, half as much, so ${C} ${per}.`],
          sense: "The electric push alone does not settle the count. It also matters whether the two can be told apart.",
          proof: () => ((M / 4) * (tipToTail(1, 1, 0, 1) + tipToTail(1, 1, 0, -1))) / 2,
        };
      }
      const L = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45]), pair = r.pick(ADD);
      return {
        question: `Two ${pair} meet. At 90° each of the two ways has an arrow ${L} long, and both arrows point the same way. What is the chance that the counter gets one of them?`,
        right: { value: 4 * L * L, why: `They are identical bosons, so add first: ${L} + ${L} = ${num(2 * L)}. The square is ${num(4 * L * L)}.` },
        wrong: [
          miss(2 * L * L, "like-strangers", "You squared each arrow by itself. That is right for two different ends, but here nobody can tell the ends apart.", `${L}² + ${L}² = ${num(2 * L * L)}`),
          miss(2 * L, "stopped-early", "That is the arrow for both ways together. The chance is its square.", `${L} + ${L} = ${num(2 * L)}`),
          miss(L * L, "stopped-early", "That is one way alone. There are two ways to make the counter click.", `${L}² = ${num(L * L)}`),
        ],
        typed: { unit: "", hint: "One end, two ways. What comes first, adding or squaring?" },
        solution: ["The two nuclei are identical and have no spin, so nobody can say which one is in the counter. That is one end with two ways.", `The arrows add first: ${L} + ${L} = ${num(2 * L)}.`, `Then square: ${num(2 * L)}² = ${num(4 * L * L)}.`],
        sense: `Two different nuclei would give half as much, ${num(2 * L * L)}.`,
        proof: () => 2 * (2 * L * L) - tipToTail(L, L, 0, -1),
      };
    }
    if (level === 2) {
      const kind = r.int(0, 3), [a, b] = r.pick([[3, 1], [4, 1], [5, 1], [5, 2], [4, 2], [5, 3], [6, 2], [7, 2], [7, 3], [6, 1], [8, 3], [9, 2]] as const);
      if (kind === 0) {
        const p = r.pick([10, 15, 20, 25, 30, 35, 40, 60, 65, 70, 75, 80, 85, 90, 95]), pair = r.pick(SUBTRACT), value = (C * (100 - p)) / 100;
        return {
          question: `Two beams of ${pair} are prepared so that ${p}% of the pairs that meet have equal spins. The others have opposite spins. ${setting}. How many does it really get?`,
          right: { value, why: `The ${p}% with equal spins give nothing at 90°. The other ${100 - p}% count like strangers: ${num(value)}.` },
          wrong: [
            miss((C * p) / 100, "upside-down", "You kept the pairs with equal spins. Those are the ones that never arrive.", `${p}% of ${C} = ${num((C * p) / 100)}`),
            miss(C, "like-strangers", "That counts every pair like strangers. The pairs with equal spins are twins, and at 90° their arrows cancel.", `All ${C} arrive.`),
            miss(C * (1 + p / 100), "wrong-family", `For bosons the twins would give twice as much. These particles have spin one half, and their arrows subtract.`, `2 × ${num((C * p) / 100)} + ${num(value)} = ${num(C * (1 + p / 100))}`),
          ],
          typed: { unit: per, hint: "Take the two groups separately. What do pairs with equal spins give at 90°?" },
          solution: [`Sort the pairs. ${p}% have equal spins and ${100 - p}% have opposite spins.`, "Equal spins: nobody can tell the two apart, the arrows are equal at 90° and subtract, so nothing comes.", `Opposite spins: the spin tells which one is in the counter, so they count like strangers. That is ${100 - p}% of ${C}, or ${num(value)} ${per}.`],
          sense: "The count at 90° is a way to measure how well the spins are lined up.",
          proof: () => (C / 2) * ((p / 100) * tipToTail(1, 1, 0, -1) + (1 - p / 100) * (1 + 1)),
        };
      }
      if (kind === 1) {
        const miss2 = r.pick([5, 10, 15, 20, 25, 30, 35, 40]), got = (C * miss2) / 100, pair = r.pick(SUBTRACT);
        return {
          question: `Two beams of ${pair} meet, and a counter at 90° gets ${num(got)} ${per}. Particles as different as helium and neon, with the same push, would give ${C}. What percent of the pairs have equal spins?`,
          right: { value: 100 - miss2, why: `Only pairs with opposite spins arrive, and ${num(got)} / ${C} is ${miss2}%. The other ${100 - miss2}% have equal spins.` },
          wrong: [
            miss(miss2, "stopped-early", "That is the share with opposite spins. The question asks for the rest.", `${num(got)} / ${C} = ${miss2}%`),
            miss(100 - miss2 / 2, "took-strangers-for-twins", "Pairs with opposite spins are complete strangers. They give the full count, not twice it, so nothing has to be halved.", `${miss2}% / 2 = ${num(miss2 / 2)}%`, `100% − ${num(miss2 / 2)}% = ${num(100 - miss2 / 2)}%`),
            miss((100 - miss2) / 2, "some-of-the-parts", "Up-up and down-down both count as equal spins. Do not halve their share.", `${100 - miss2}% / 2 = ${num((100 - miss2) / 2)}%`),
          ],
          typed: { unit: "%", hint: "Which pairs can reach the counter at 90° at all?" },
          solution: ["Pairs with equal spins never reach 90°, since their two arrows cancel there.", `So all ${num(got)} come from pairs with opposite spins, and those count like strangers. Their share is ${num(got)} / ${C} = ${miss2}%.`, `The rest, 100 − ${miss2} = ${100 - miss2}%, have equal spins.`],
          sense: "With all spins equal the counter would be silent, and with ordinary beams it would show half.",
          proof: () => solve((s) => C * (1 - s / 100) - got, 0, 100),
        };
      }
      const same = r.chance(0.5), way = same ? "point the same way" : "point opposite ways", sum = (a + b) ** 2, diff = (a - b) ** 2, apart = a * a + b * b;
      if (kind === 2) {
        const boson = r.chance(0.5), pair = boson ? r.pick(ADD) : `${r.pick(SUBTRACT)} with equal spins`, long = boson === same, value = long ? sum : diff;
        return {
          question: `Two ${pair} meet, and a counter stands away from 90°. One way to it has an arrow of length ${a}, the other of length ${b}, and the two arrows ${way}. In these units, how large is the count?`,
          right: { value, why: `${boson ? "Bosons add" : "Fermions subtract"}, and the arrows ${way}. ${same === boson ? "So" : boson ? "So one takes away from the other:" : "The minus sign turns one of them around, so"} ${long ? `${a} + ${b} = ${a + b}` : `${a} − ${b} = ${a - b}`}, and squared that is ${value}.` },
          wrong: [
            miss(apart, "like-strangers", "You squared each arrow by itself. That is right only for particles that can be told apart.", `${a}² + ${b}² = ${apart}`),
            miss(long ? diff : sum, "wrong-family", boson ? `Bosons add, so nothing is turned around. Look once more at how the two arrows point.` : `Fermions subtract, and minus an arrow is the arrow turned half around.`, `${long ? `${a} − ${b} = ${a - b}` : `${a} + ${b} = ${a + b}`}, squared ${long ? diff : sum}`),
            miss(long ? a + b : a - b, "stopped-early", "That is the length of the arrow for both ways together. The count goes with its square.", `${long ? `${a} + ${b} = ${a + b}` : `${a} − ${b} = ${a - b}`}`),
          ],
          typed: { unit: "", hint: `Twins, so arrows first. ${boson ? "Bosons add." : "Fermions subtract, which means: turn one arrow half around, then add."}` },
          solution: ["Nobody can tell the two apart, so there is one end with two ways. The arrows are combined before squaring.", boson ? `Bosons add. The arrows ${way}, so together they are ${same ? `${a} + ${b}` : `${a} − ${b}`} = ${same ? a + b : a - b} long.` : `Fermions subtract: turn one arrow half around, then add. The arrows ${way}, so after the turn they ${same ? "point against each other" : "agree"}: ${same ? `${a} − ${b}` : `${a} + ${b}`} = ${same ? a - b : a + b}.`, `The count is the square: ${value}.`],
          sense: `Strangers would give ${apart}. That lies just in the middle between ${diff} and ${sum}.`,
          proof: () => 2 * apart - tipToTail(a, b, same ? 0 : 180, boson ? -1 : 1),
        };
      }
      const twins = same ? diff : sum, value = (twins + apart) / 2, pair = r.pick(SUBTRACT);
      return {
        question: `Two ordinary beams of ${pair} meet, with spins up and down evenly mixed. A counter stands away from 90°. One way to it has an arrow of length ${a}, the other of length ${b}, and the arrows ${way}. In these units, how large is the average count for one pair?`,
        right: { value, why: `Half of the pairs are twins and give ${twins}. The other half are strangers and give ${apart}. The average is ${num(value)}.` },
        wrong: [
          miss(twins, "took-strangers-for-twins", "That is right for pairs with equal spins. Half of the pairs have opposite spins and can be told apart.", `${same ? `(${a} − ${b})²` : `(${a} + ${b})²`} = ${twins}`),
          miss(apart, "like-strangers", "That is right for pairs with opposite spins. Half of the pairs have equal spins, and nobody can tell those apart.", `${a}² + ${b}² = ${apart}`),
          miss((apart + (same ? sum : diff)) / 2, "wrong-family", `The twins went in with the sign of bosons. ${capital(pair)} subtract.`, `(${apart} + ${same ? sum : diff}) / 2 = ${num((apart + (same ? sum : diff)) / 2)}`),
        ],
        typed: { unit: "", hint: "Half of the pairs have equal spins, and half have opposite spins. Work out both groups, then take the average." },
        solution: [`Equal spins, half of the pairs: twins, and they subtract. The arrows ${way}, so that gives ${same ? `(${a} − ${b})²` : `(${a} + ${b})²`} = ${twins}.`, `Opposite spins, the other half: strangers. ${a}² + ${b}² = ${apart}.`, `The average of the two is (${twins} + ${apart}) / 2 = ${num(value)}.`],
        sense: "It lies between what twins and what strangers give, as an average must.",
        proof: () => { let sumOf = 0; for (const x of [1, -1]) for (const y of [1, -1]) sumOf += x === y ? tipToTail(a, b, same ? 0 : 180, -1) : a * a + b * b; return sumOf / 4; },
      };
    }
    const kind = r.int(0, 3), pair = r.pick(SUBTRACT);
    if (kind === 0) {
      const u = r.pick([60, 70, 75, 80, 90]), v = r.pick([55, 60, 65, 70, 75, 80, 85, 90, 95]), equal = (u * v + (100 - u) * (100 - v)) / 10000, value = C * (1 - equal);
      return {
        question: `In one beam of ${pair} ${u}% of the spins are up, in the other ${v}%. The rest are down. The beams meet head-on. ${setting}. How many does it really get?`,
        right: { value, why: `Equal spins are ${num(equal * 100, 4)}% of the pairs, and those give nothing. Opposite spins are ${num(100 - equal * 100, 4)}%, and they count like strangers: ${num(value)}.` },
        wrong: [
          miss(C * equal, "upside-down", "You kept the pairs with equal spins. Those are the ones that never arrive at 90°.", `${num(equal * 100, 4)}% of ${C} = ${num(C * equal)}`),
          miss(C * (1 - (u * v) / 10000), "some-of-the-parts", "You left out the pairs in which both are down. They are twins as well.", `${u}% × ${v}% = ${num((u * v) / 100)}% up-up`, `${num(100 - (u * v) / 100)}% of ${C} = ${num(C * (1 - (u * v) / 10000))}`),
          miss((C * u * (100 - v)) / 10000, "some-of-the-parts", "There are two kinds of opposite pairs: up with down, and down with up. You counted one of them.", `${u}% × ${100 - v}% = ${num((u * (100 - v)) / 100)}%`, `of ${C}: ${num((C * u * (100 - v)) / 10000)}`),
          miss(C, "like-strangers", "That counts every pair like strangers. Pairs with equal spins are twins, and they cancel.", `All ${C} arrive.`),
        ],
        typed: { unit: per, hint: "Up-down and down-up are the pairs that can be told apart. How large are their shares?" },
        solution: [
          "Only pairs with opposite spins reach 90°. There are two kinds of them.",
          `Up from the first beam and down from the second: ${num(u / 100)} × ${num((100 - v) / 100)} = ${num((u * (100 - v)) / 10000)}.`,
          `Down from the first and up from the second: ${num((100 - u) / 100)} × ${num(v / 100)} = ${num(((100 - u) * v) / 10000)}.`,
          `Together that is ${num(1 - equal, 4)} of all pairs. They count like strangers: ${num(1 - equal, 4)} × ${C} = ${num(value)} ${per}.`,
        ],
        sense: "With both beams fully up it would be zero, and with one fully up and one fully down it would be all of them.",
        proof: () => C * strangersIn(u, v),
      };
    }
    if (kind === 1) {
      const a = r.pick([2, 3, 4, 5, 6, 8]), b = r.pick([1, 2, 3, 4]), turn = r.pick([60, 120]), boson = r.chance(0.5), who = boson ? r.pick(ADD) : `${r.pick(SUBTRACT)} with equal spins`;
      if (b >= a) return null;
      const cos = turn === 60 ? 0.5 : -0.5, mixed = 2 * a * b * cos, sign = boson ? 1 : -1, value = a * a + b * b + sign * mixed, up = sign * mixed > 0;
      return {
        question: `Two ${who} meet, and a counter stands away from 90°. The two ways to it have arrows of length ${a} and ${b}, and the angle between them is ${turn}°. In these units, how large is the count? (cos ${turn}° = ${num(cos)}.)`,
        right: { value, why: `${boson ? "Bosons add" : "Fermions subtract"} the arrows. For two arrows at an angle the square is ${a}² + ${b}² ${boson ? "+" : "−"} 2 × ${a} × ${b} × cos ${turn}° = ${num(value)}.` },
        wrong: [
          miss(a * a + b * b, "like-strangers", "You left out the piece in which the two arrows meet. That is right only for particles that can be told apart.", `${a}² + ${b}² = ${a * a + b * b}`),
          miss(a * a + b * b - sign * mixed, "wrong-family", boson ? "The mixed piece went in with the sign of fermions. These add." : "The mixed piece went in with the sign of bosons. These subtract.", `${a * a + b * b} ${up ? "−" : "+"} ${Math.abs(mixed)} = ${a * a + b * b - sign * mixed}`),
          miss(Math.sqrt(value), "stopped-early", "That is the length of the arrow for both ways together. The count goes with its square.", `√${num(value)} = ${num(Math.sqrt(value))}`),
        ],
        typed: { unit: "", hint: "Lay the arrows tip to tail. The square of the sum is both squares and twice the product, times the cosine of the angle between them." },
        solution: [
          `Nobody can tell them apart, so the arrows are combined first. ${boson ? "Bosons add them." : "Fermions subtract them: turn one half around and add."}`,
          `The square of two arrows together is both squares plus twice the product times the cosine of the angle: 2 × ${a} × ${b} × ${cos < 0 ? `(${num(cos)})` : num(cos)} = ${num(mixed)}.`,
          boson ? `So the count is ${a * a} + ${b * b} ${plus(mixed)} = ${num(value)}.` : `With the minus sign this piece is taken away: ${a * a} + ${b * b} ${plus(-mixed)} = ${num(value)}.`,
        ],
        sense: `Strangers would give ${a * a + b * b}. ${up ? "Here it is more" : "Here it is less"}, and for the other family it would lie just as far on the other side.`,
        proof: () => tipToTail(a, b, turn, sign),
      };
    }
    if (kind === 2) {
      const S = r.pick([20, 24, 30, 36, 40, 50, 60, 80]), P = S + r.pick([-12, -10, -8, -6, 6, 8, 10, 12, 16]), F = 2 * S - P, ordinary = (S + F) / 2;
      return {
        question: `At a certain angle, different particles give ${S} counts ${per}. Identical bosons without spin, with the same push and the same energy, give ${P} there. How many would an ordinary beam of electrons give, with the same push and energy, and with spins up and down evenly mixed?`,
        right: { value: ordinary, why: `Twins that subtract lie as far from ${S} as twins that add, on the other side: ${F}. Half of the electron pairs are twins and half are strangers: (${F} + ${S}) / 2 = ${num(ordinary)}.` },
        wrong: [
          miss(F, "took-strangers-for-twins", "That is the count for electrons with equal spins. In an ordinary beam half of the pairs have opposite spins.", `2 × ${S} − ${P} = ${F}`),
          miss((S + P) / 2, "wrong-family", "You let the electron twins add like bosons. They subtract, so they lie on the other side of the strangers.", `(${P} + ${S}) / 2 = ${num((S + P) / 2)}`),
          miss(S, "like-strangers", "Half of the electron pairs have equal spins, and those are twins.", `The same as different particles: ${S}`),
          miss(S / 2, "upside-down", "Half is right at 90°, where the twins give nothing. At other angles they give something.", `${S} / 2 = ${num(S / 2)}`),
        ],
        typed: { unit: per, hint: "Adding gives the two squares plus a mixed piece, subtracting gives them minus the same piece. What do you get for the twins that subtract?" },
        solution: [
          `Strangers give both squares, together ${S}.`,
          `Twins that add give the same plus a mixed piece: ${P} − ${S} = ${num(P - S)}. So the mixed piece is ${num(P - S)}.`,
          `Twins that subtract have the mixed piece with the other sign: ${S} ${plus(S - P)} = ${F}.`,
          `In an ordinary beam half of the pairs are twins and half are strangers: (${F} + ${S}) / 2 = ${num(ordinary)} ${per}.`,
        ],
        sense: "No arrow had to be known. The counts of two experiments give away the third.",
        proof: () => { const x = Math.sqrt(S / 2), turn = (Math.acos((P - S) / S) * 180) / Math.PI; return (tipToTail(x, x, turn, -1) + S) / 2; },
      };
    }
    const u = r.pick([60, 70, 80, 90]), D = r.pick([100, 200, 250, 300, 400, 500]), share = (2 * u * (100 - u)) / 10000, got = D * share;
    return {
      question: `A magnet lines up the spins in a beam of ${pair}. The beam is split into two, and the halves meet head-on. At 90° a counter gets ${num(got)} ${per}, where particles as different as helium and neon would give ${D}. More spins are up than down. What percent are up?`,
      right: { value: u, why: `With the share u up, pairs with opposite spins are 2 u (1 − u). That must be ${num(got)} / ${D} = ${num(share)}, and u = ${num(u / 100)} fits: 2 × ${num(u / 100)} × ${num(1 - u / 100)} = ${num(share)}.` },
      wrong: [
        miss(100 * (1 - share), "stopped-early", "That is the share of pairs with equal spins. The question asks for the share of single particles that are up.", `1 − ${num(share)} = ${num(1 - share)}`),
        miss(100 - u, "upside-down", "That fits the same equation, but it is the share that is down. More of them are up.", `2 × ${num(1 - u / 100)} × ${num(u / 100)} = ${num(share)}`),
        miss(100 * share, "stopped-early", "That is the share of pairs with opposite spins. The question asks for the share of single particles that are up.", `${num(got)} / ${D} = ${num(share)}`),
      ],
      typed: { unit: "%", hint: "Call the share that is up u. How often is a pair up-down or down-up? Then try values for u." },
      solution: [
        `Only pairs with opposite spins arrive, and they count like strangers. Their share is ${num(got)} / ${D} = ${num(share)}.`,
        "Let u be the share that is up. Up-down has the share u (1 − u), and down-up has the same. Together 2 u (1 − u).",
        `So u (1 − u) = ${num(share / 2)}. Try values above one half: ${num(u / 100)} × ${num(1 - u / 100)} = ${num(share / 2)} fits.`,
        `So ${u}% of the spins are up.`,
      ],
      sense: "At 50% the share would be one half, and at 100% it would be zero. This lies between.",
      proof: () => solve((x) => strangersIn(Math.floor(x), Math.floor(x)) + (x % 1) * (strangersIn(Math.floor(x) + 1, Math.floor(x) + 1) - strangersIn(Math.floor(x), Math.floor(x))) - share, 50.5, 99),
    };
  },
};

/** Name, number of protons, and isotopes that exist and last long enough to work with. */
const ELEMENTS = [
  ["helium", 2, [3, 4]], ["lithium", 3, [6, 7]], ["boron", 5, [10, 11]], ["carbon", 6, [12, 13, 14]], ["nitrogen", 7, [14, 15]], ["oxygen", 8, [16, 17, 18]], ["neon", 10, [20, 21, 22]],
  ["sodium", 11, [22, 23]], ["magnesium", 12, [24, 25, 26]], ["calcium", 20, [40, 42, 43, 44]], ["potassium", 19, [39, 40, 41]], ["chromium", 24, [50, 52, 53]], ["rubidium", 37, [85, 86, 87]],
  ["strontium", 38, [84, 86, 87, 88]], ["ytterbium", 70, [170, 171, 172, 173, 174]], ["dysprosium", 66, [161, 162, 163, 164]],
] as const;
interface Atom { name: string; z: number; a: number; e: number }
const isotope = (r: Random, small = false): Atom => { const [el, z, all] = r.pick(small ? ELEMENTS.slice(0, 9) : ELEMENTS), a = r.pick<number>(all); return { name: `${el}-${a}`, z, a, e: z }; };
/** Metals whose atoms have been joined in pairs in cold traps, or could be. */
const METALS = ELEMENTS.filter(([el]) => ["lithium", "sodium", "potassium", "rubidium", "strontium", "ytterbium"].includes(el));
const metalAtom = (r: Random): Atom => { const [el, z, all] = r.pick(METALS), a = r.pick<number>(all); return { name: `${el}-${a}`, z, a, e: z }; };
const parts = (x: Atom) => x.a + x.e;
const isFermion = (x: Atom) => parts(x) % 2 === 1;
/** Another way than counting everything: each fermion has half a unit of spin. Turn a sign around once for each one. */
const signOf = (count: number) => { let s = 1; for (let i = 0; i < count; i++) s = -s; return s; };
const family = (fermion: boolean) => (fermion ? "fermion" : "boson");
const list = (x: Atom) => `${many(x.z, "proton")}, ${many(x.a - x.z, "neutron")}, ${many(x.e, "electron")}`;
const sum3 = (x: Atom) => `${x.z} + ${x.a - x.z} + ${x.e} = ${parts(x)}`;

const oddOrEven: Idea = {
  id: "odd-or-even", name: "Count the fermions",
  spot: "An atom, a nucleus or a molecule is given, and you are to say whether it is a boson or a fermion, or how two kinds of the same element will behave in the cold.",
  teach: [
    "Think of a light switch. Flip it once, and the light is on. Flip it again, and it is off, as before. After a thousand flips you need not remember them all. Odd or even is enough.",
    "A minus sign is such a switch. When two atoms trade places, each electron, proton and neutron of the one trades with its partner in the other, and each such pair flips the sign once. An even number of flips leaves the arrow as it was: a boson. An odd number leaves it turned around: a fermion.",
    "Take rubidium-87: 37 protons, 50 neutrons, 37 electrons. That is 124, an even number, so whole atoms of it can crowd into one state. This was the first gas in which that was seen. In a whole atom there are as many electrons as protons, so these two together are always even. Only the neutrons decide.",
    "For a bare nucleus, for an atom that has lost an electron, or for a molecule the short way does not hold. Then count everything again.",
  ],
  plan: [
    "Write down protons, neutrons and electrons. The neutrons are the mass number minus the protons.",
    "An ion has fewer or more electrons, and a bare nucleus has none.",
    "Add everything up. For a pair or a molecule add all its atoms.",
    "Even: a boson, and many can share one state. Odd: a fermion, and no two can.",
  ],
  say: {
    ask: "Potassium-40 has only one neutron more than potassium-39. How can one neutron among sixty particles change so much?",
    points: ["When two atoms swap, each fermion in them brings one minus sign", "Only odd or even counts, not how many there are", "One more neutron turns even into odd", "So one kind can share a state and the other cannot"],
    model: "Swap two atoms, and every fermion in the one trades places with its partner. Each pair gives a minus sign. In potassium-39 there are 58 of them, and they all cancel, so it is a boson. In potassium-40 there are 59, and one minus sign is left over. It is like a light switch: one more flip, and everything is the other way around. That is why one crowds into a common state in the cold and the other cannot.",
  },
  step: "Count the minus signs",
  make: (r, level): Made | null => {
    if (level === 1) {
      const x = isotope(r, true), ion = r.chance(0.3);
      if (ion) x.e -= 1;
      if (x.e < 1) return null;
      if (r.chance(0.4)) return {
        question: `Two ${x.name} ${ion ? "ions, each with one electron missing," : "atoms"} trade places. Each has ${list(x)}. How many minus signs does that bring?`,
        right: { value: parts(x), why: `Every fermion in the one trades places with its partner in the other, and each pair gives one minus sign: ${sum3(x)}.` },
        wrong: [
          miss(x.a, "some-of-the-parts", "Those are the protons and neutrons of the nucleus. The electrons change places as well.", `${x.z} + ${x.a - x.z} = ${x.a}`),
          miss(x.e, "some-of-the-parts", "Those are the electrons alone. The protons and neutrons of the nucleus change places as well.", many(x.e, "electron")),
          miss(2 * parts(x), "upside-down", "You counted the particles of both atoms. But the minus signs come from pairs, one particle from each atom.", `2 × ${parts(x)} = ${2 * parts(x)}`),
        ],
        typed: { unit: "minus signs", hint: "Each electron, proton and neutron in the one trades places with its partner in the other." },
        solution: ["Protons, neutrons and electrons are all fermions.", "When the two trade places, each of these particles meets its partner on the way, and each such pair gives one minus sign.", `That makes ${sum3(x)}.`],
        sense: `${parts(x)} is ${isFermion(x) ? "odd, so one minus sign is left over: a fermion" : "even, so they all cancel: a boson"}.`,
        proof: () => (2 * x.a + 2 * x.e) / 2,
      };
      const want = r.chance(0.5), all = [isotope(r, true), isotope(r, true), isotope(r, true)];
      if (new Set(all.map((y) => y.name)).size < 3 || all.filter((y) => isFermion(y) === want).length !== 1) return null;
      const right = all.find((y) => isFermion(y) === want)!;
      return {
        question: `Here are three whole atoms. ${all.map((y) => `${capital(y.name)} has ${list(y)}.`).join(" ")} Which one is a ${family(want)}?`,
        right: { text: capital(right.name), value: right.name, why: `${sum3(right)}, an ${want ? "odd" : "even"} number.` },
        wrong: all.filter((y) => y !== right).map((y) => ({ text: capital(y.name), value: y.name, mistake: y.a % 2 === (want ? 1 : 0) ? "some-of-the-parts" : "chemistry-decides", why: `${sum3(y)}, an ${want ? "even" : "odd"} number, so this one is a ${family(!want)}.${y.a % 2 === (want ? 1 : 0) ? " The nucleus alone would mislead you." : ""}`, ...(y.a % 2 === (want ? 1 : 0) && { work: [`The nucleus alone has ${y.z} + ${y.a - y.z} = ${y.a}`] }) })),
        solution: ["Each proton, neutron and electron brings one minus sign when two such atoms are swapped. So add up all three.", ...all.map((y) => `${capital(y.name)}: ${sum3(y)}, which is ${isFermion(y) ? "odd" : "even"}.`), `Odd means fermion and even means boson. So it is ${right.name}.`],
        sense: "In a whole atom protons and electrons are equally many, so only the neutrons decide.",
        proof: () => all.find((y) => (y.a - y.z) % 2 === (want ? 1 : 0))!.name,
      };
    }
    if (level === 2) {
      const kind = r.pick([0, 0, 0, 1, 1, 1, 2]);
      if (kind === 0) {
        const [el, z, as] = r.pick(ELEMENTS.filter((e) => e[2].length > 2)), want = r.chance(0.5), shown = r.shuffle<number>(as).slice(0, 3).map((a): Atom => ({ name: `${el}-${a}`, z, a, e: z }));
        if (shown.filter((y) => isFermion(y) === want).length !== 1) return null;
        const right = shown.find((y) => isFermion(y) === want)!, cold = want ? "cannot gather in one common state, however cold it gets" : "can gather in one common state when it is cold enough";
        return {
          question: `Whole atoms of ${el} have ${z} protons. Of ${shown.map((y) => y.name).join(", ").replace(/, ([^,]*)$/, " and $1")}, which one ${cold}?`,
          right: { text: capital(right.name), value: right.name, why: `It has ${right.a} − ${z} = ${many(right.a - z, "neutron")}, and ${sum3(right)} is ${want ? "odd, so it is a fermion" : "even, so it is a boson"}.` },
          wrong: shown.filter((y) => y !== right).map((y) => ({ text: capital(y.name), value: y.name, mistake: "chemistry-decides", why: `${sum3(y)} is ${want ? "even" : "odd"}, so this one is a ${family(!want)}. Being ${y.a > right.a ? "heavier" : "lighter"} has nothing to do with it.` })),
          solution: [`All three have ${z} protons and ${z} electrons. That makes ${2 * z}, an even number.`, `The neutrons are the mass number minus ${z}: ${shown.map((y) => `${y.a - z} for ${y.name}`).join(", ")}.`, `So the total is odd just where the neutrons are odd. ${capital(right.name)} has ${sum3(right)}.`, want ? "Odd means fermion, and two fermions never share a state." : "Even means boson, and bosons can crowd into one state."],
          sense: `To a chemist the three are the same. In the cold they are not.`,
          proof: () => shown.find((y) => signOf(y.a - y.z) === (want ? -1 : 1))!.name,
        };
      }
      if (kind === 1) {
        const x = isotope(r), z = x.z, want = r.chance(0.5), forms = [
          { text: "The whole atom", value: "atom", count: x.a + z, sum: `${z} + ${x.a - z} + ${z}` },
          { text: "The bare nucleus", value: "nucleus", count: x.a, sum: `${z} + ${x.a - z}` },
          { text: "The atom with one electron missing", value: "one electron missing", count: x.a + z - 1, sum: `${z} + ${x.a - z} + ${z - 1}` },
          { text: "The atom with two electrons missing", value: "two electrons missing", count: x.a + z - 2, sum: `${z} + ${x.a - z} + ${z - 2}` },
        ];
        const good = forms.filter((f) => (f.count % 2 === 1) === want), bad = forms.filter((f) => (f.count % 2 === 1) !== want);
        if (bad.length < 2 || good.length < 1 || z < 3) return null;
        const right = r.pick(good), others = bad.slice(0, 3);
        return {
          question: `${capital(x.name)} has ${z} protons. Which of these is a ${family(want)}?`,
          right: { text: right.text, value: right.value, why: `${right.sum} = ${right.count}, an ${want ? "odd" : "even"} number.` },
          wrong: others.map((f) => ({ text: f.text, value: f.value, mistake: "some-of-the-parts", why: `${f.sum} = ${f.count}, an ${want ? "even" : "odd"} number, so it is a ${family(!want)}.` })),
          solution: [`The nucleus has ${z} protons and ${x.a} − ${z} = ${many(x.a - z, "neutron")}, together ${x.a}.`, `The whole atom has ${z} electrons more. Each electron that is taken away changes the count by one, and turns odd into even or even into odd.`, `${right.text}: ${right.sum} = ${right.count}. That is ${want ? "odd, a fermion" : "even, a boson"}.`, `The others: ${others.map((f) => `${f.sum} = ${f.count}`).join(", and ")}.`],
          sense: "Take away one electron, and the thing changes its family. Take away two, and it is back in the old one.",
          proof: () => forms.filter((f) => [right, ...others].includes(f)).find((f) => signOf(x.a) * signOf(f.count - x.a) === (want ? -1 : 1))!.value,
        };
      }
      const [name, atoms] = r.pick([["water", [[1, 1], [1, 1], [8, 16]]], ["heavy water", [[1, 2], [1, 2], [8, 16]]], ["half-heavy water", [[1, 1], [1, 2], [8, 16]]], ["ordinary hydrogen gas", [[1, 1], [1, 1]]], ["carbon monoxide", [[6, 12], [8, 16]]], ["carbon monoxide with carbon-13", [[6, 13], [8, 16]]], ["carbon dioxide", [[6, 12], [8, 16], [8, 16]]], ["nitrogen gas", [[7, 14], [7, 14]]], ["methane", [[6, 12], [1, 1], [1, 1], [1, 1], [1, 1]]], ["ammonia", [[7, 14], [1, 1], [1, 1], [1, 1]]], ["salt vapor", [[11, 23], [17, 35]]]] as [string, [number, number][]][]);
      const nucleons = atoms.reduce((t, [, a]) => t + a, 0), electrons = atoms.reduce((t, [z]) => t + z, 0), total = nucleons + electrons, SYMBOL: Record<number, string> = { 1: "hydrogen", 6: "carbon", 7: "nitrogen", 8: "oxygen", 11: "sodium", 17: "chlorine" };
      const said = [...new Set(atoms.map(([z, a]) => `${SYMBOL[z]}-${a}`))].map((n) => { const k = atoms.filter(([z, a]) => `${SYMBOL[z]}-${a}` === n).length; return `${k === 1 ? "one atom" : `${["", "", "two", "three", "four"][k]} atoms`} of ${n}`; }).join(" and ");
      const zs = [...new Set(atoms.map(([z]) => z))].map((z) => `${SYMBOL[z]} has ${many(z, "proton")}`).join(", ");
      const thing = r.pick(["A chemist cools", "A cold trap holds", "A bottle contains"]);
      return {
        question: `${thing} molecules of ${name}. Each is made of ${said}. (${capital(zs)}.) How many fermions are there in one molecule, counting protons, neutrons and electrons?`,
        right: { value: total, why: `The nuclei hold ${nucleons} protons and neutrons, and there are ${electrons} electrons. Together ${total}.` },
        wrong: [
          miss(nucleons, "some-of-the-parts", "Those are the protons and neutrons. The electrons are fermions too.", `${atoms.map(([, a]) => a).join(" + ")} = ${nucleons}`),
          miss(electrons, "some-of-the-parts", "Those are the electrons. The protons and neutrons in the nuclei are fermions too.", `${atoms.map(([z]) => z).join(" + ")} = ${electrons}`),
          miss(nucleons + 2 * electrons, "upside-down", "The mass numbers contain the protons already. You added them once more.", `${nucleons} + ${electrons} + ${electrons} = ${nucleons + 2 * electrons}`),
        ],
        typed: { unit: "fermions", hint: "The number behind the name counts protons and neutrons together. Then add one electron for each proton." },
        solution: ["The number behind the name counts the protons and neutrons of a nucleus together.", `All nuclei of the molecule: ${atoms.map(([, a]) => a).join(" + ")} = ${nucleons}.`, `One electron for each proton: ${atoms.map(([z]) => z).join(" + ")} = ${electrons}.`, `Together ${nucleons} + ${electrons} = ${total}. That is ${total % 2 ? "odd, so the molecule is a fermion" : "even, so the molecule is a boson"}.`],
        sense: "In a whole molecule protons and electrons are equally many, so only the number of neutrons makes it odd or even.",
        proof: () => { let n = 0; for (const [z, a] of atoms) for (let k = 0; k < a; k++) n += k < z ? 2 : 1; return n; },
      };
    }
    const kind = r.int(0, 3);
    if (kind === 0) {
      const turn = r.pick([30, 36, 40, 45, 60, 72, 90, 120]), ask = r.chance(0.5), swaps = 360 / turn, around = r.int(2, 4);
      if (ask) return {
        question: `In a very thin layer, one swap of two identical lumps of electrons turns their arrow by ${turn}°. One of them is now led all the way around the other, ${around === 2 ? "twice" : `${around} times`}. By how many degrees does the arrow turn in all?`,
        right: { value: 2 * around * turn, why: `Once around is the same as two swaps, so it turns the arrow by 2 × ${turn}° = ${2 * turn}°. ${around} times that is ${2 * around * turn}°.` },
        wrong: [
          miss(around * turn, "some-of-the-parts", "You took one trip around for one swap. In a swap each goes only half around the other, so a full trip is two swaps.", `${around} × ${turn}° = ${around * turn}°`),
          miss(2 * turn, "stopped-early", "That is one trip around. The question asks for more of them.", `2 × ${turn}° = ${2 * turn}°`),
          miss(around * 360, "wrong-family", `That is right for fermions, where each swap turns the arrow by 180°. Here a swap turns it by ${turn}°.`, `2 × ${around} swaps × 180° = ${around * 360}°`),
        ],
        typed: { unit: "degrees", hint: "In a swap each one goes half around the other. How many swaps make one full trip?" },
        solution: ["In one swap each goes half around the other. Do it twice, and one has gone once around the other.", `So one trip around turns the arrow by 2 × ${turn}° = ${2 * turn}°.`, `${around} trips turn it by ${around} × ${2 * turn}° = ${2 * around * turn}°.`],
        sense: "In our space of three dimensions a trip around can be pulled together to nothing. So there it must turn the arrow by nothing or by whole turns. In a flat layer the loop is caught.",
        proof: () => { let deg = 0; for (let i = 0; i < 2 * around; i++) deg += turn; return deg; },
      };
      return {
        question: `In a very thin layer, one swap of two identical lumps of electrons turns their arrow by ${turn}°. How many swaps, always the same way around, does it take until the arrow points as at the beginning?`,
        right: { value: swaps, why: `Each swap adds ${turn}°, and the arrow is back after 360°: 360 / ${turn} = ${swaps} swaps.` },
        wrong: [
          miss(2, "wrong-family", "Two swaps bring the arrow of a fermion back, because each turns it by 180°. Here each turns it by less.", "Two swaps, and everything is as before."),
          miss(1, "wrong-family", "One swap leaves only the arrow of a boson as it is.", "Nothing changes in a swap."),
          miss(swaps / 2, "stopped-early", "That is where the arrow points the opposite way. It must turn on until it points as before.", `180 / ${turn} = ${num(swaps / 2)}`),
        ],
        typed: { unit: "swaps", hint: "The turns add up. After how many degrees does an arrow point as before?" },
        solution: ["Each swap turns the arrow further by the same angle.", "An arrow points as before after one full turn, 360°.", `360 / ${turn} = ${swaps}, so it takes ${swaps} swaps.`],
        sense: "For a fermion the angle is 180° and it takes 2. For a boson it is 0°. In between is possible only in a flat layer.",
        proof: () => { let deg = 0, n = 0; do { deg = (deg + turn) % 360; n++; } while (deg !== 0); return n; },
      };
    }
    if (kind === 1) {
      const x = metalAtom(r), y = metalAtom(r), fx = isFermion(x), fy = isFermion(y), total = parts(x) + parts(y), fermion = total % 2 === 1;
      if (x.z === y.z && x.a !== y.a) return null;
      const same = x.name === y.name, how = same ? `Two atoms of ${x.name} join to a molecule` : `One atom of ${x.name} and one of ${y.name} join to a molecule`;
      const single = same ? `a single atom of ${x.name} is a ${family(fx)}` : fx === fy ? `both kinds of atoms are ${family(fx)}s` : `${fx ? x.name : y.name} is a fermion and ${fx ? y.name : x.name} a boson`;
      return {
        question: `${how}. ${same ? `Each atom has ${x.z} protons` : `They have ${x.z} and ${y.z} protons`}. Many such molecules are cooled. Can they gather in one common state?`,
        right: { text: fermion ? "No, the molecule is a fermion" : "Yes, the molecule is a boson", value: family(fermion), why: `It holds ${parts(x)} + ${parts(y)} = ${total} fermions, an ${fermion ? "odd" : "even"} number.` },
        wrong: [
          { text: fermion ? "Yes, the molecule is a boson" : "No, the molecule is a fermion", value: family(!fermion), mistake: fermion ? "chemistry-decides" : "some-of-the-parts", why: fermion ? `Two atoms in it do not make it even by themselves. ${capital(single)}, and together there are ${total}.` : `${same && fx ? "A single atom would be a fermion. But the molecule" : "The molecule"} holds ${total} fermions, and all the minus signs cancel.` },
          { text: "Only the lighter of the atoms in it can", value: "lighter", mistake: "chemistry-decides", why: "The molecule moves as one thing, and it is swapped as one thing. Weight does not enter." },
          { text: "Yes, since every molecule can when it is cold enough", value: "every", mistake: "chemistry-decides", why: "Cold helps only bosons to share a state. Two fermions never share one, at any temperature." },
        ].slice(0, fermion ? 3 : 2),
        solution: [
          `${capital(x.name)}: ${sum3(x)}.${same ? "" : ` ${capital(y.name)}: ${sum3(y)}.`}`,
          "Swap two such molecules, and all their parts trade places. So the counts of both atoms add up.",
          `${parts(x)} + ${parts(y)} = ${total}, which is ${fermion ? "odd" : "even"}.`,
          fermion ? "One minus sign is left over. The molecule is a fermion, and no two of them share a state." : "All minus signs cancel. The molecule is a boson, and many of them can share one state.",
        ],
        sense: `Here ${single}. Odd and odd make even, even and even make even, odd and even make odd.`,
        proof: () => family(signOf(parts(x)) * signOf(parts(y)) === -1),
      };
    }
    if (kind === 2) {
      const picked = r.some(ELEMENTS, 4).map(([el, z, as]): Atom => ({ name: `${el}-${r.pick<number>(as)}`, z, a: 0, e: z })).map((y) => ({ ...y, a: Number(y.name.split("-")[1]) }));
      const bosons = picked.filter((y) => !isFermion(y)).length, nuclei = picked.filter((y) => y.a % 2 === 0).length, r4 = r.pick(PEOPLE);
      if (bosons < 1 || bosons > 3) return null;
      return {
        question: `${r4} has four bottles with atoms of ${picked.map((y) => `${y.name} (${y.z} protons)`).join(", ").replace(/, ([^,]*)$/, " and $1")}. In how many of the bottles can the atoms be brought into one common state?`,
        right: { value: bosons, why: `Only bosons share a state. The totals are ${picked.map((y) => parts(y)).join(", ")}, and ${bosons === 1 ? "one of them is" : `${bosons} of them are`} even.` },
        wrong: [
          miss(4 - bosons, "wrong-family", "You counted the bottles with fermions. Those are the ones that never share a state.", `${4 - bosons} odd ${4 - bosons === 1 ? "total" : "totals"}`),
          miss(nuclei, "some-of-the-parts", "You looked at the nuclei alone. For whole atoms the electrons have to be counted as well.", `${nuclei} even mass ${nuclei === 1 ? "number" : "numbers"}`),
          miss(4, "chemistry-decides", "Cold alone does not do it. Atoms with an odd number of fermions never share a state.", "All four, if they are cold enough"),
        ],
        typed: { unit: "of the four bottles", hint: "Neutrons = mass number − protons. In a whole atom, are the neutrons alone enough to decide?" },
        solution: ["Only bosons can share a state, so look for an even number of fermions.", ...picked.map((y) => `${capital(y.name)}: ${y.a} − ${y.z} = ${many(y.a - y.z, "neutron")}, in all ${sum3(y)}, ${isFermion(y) ? "odd: a fermion" : "even: a boson"}.`), `That makes ${bosons}.`],
        sense: "Protons and electrons are equally many and cancel out of the question. Counting the neutrons would have been enough.",
        proof: () => picked.filter((y) => (y.a - y.z) % 2 === 0).length,
      };
    }
    // The total spin tells the family as well: halves for fermions.
    const [name, z, a, twice] = r.pick([["hydrogen-1", 1, 1, 1], ["hydrogen-2", 1, 2, 2], ["lithium-6", 3, 6, 2], ["lithium-7", 3, 7, 3], ["sodium-23", 11, 23, 3], ["potassium-39", 19, 39, 3], ["potassium-40", 19, 40, 8], ["potassium-41", 19, 41, 3], ["rubidium-85", 37, 85, 5], ["rubidium-87", 37, 87, 3], ["cesium-133", 55, 133, 7]] as [string, number, number, number][]);
    const x: Atom = { name, z, a, e: z }, fermion = isFermion(x), spin = (t: number) => (t % 2 ? `${t}/2` : `${t / 2}`), who = r.pick(PEOPLE);
    return {
      question: `The nucleus of ${name} has the spin ${spin(twice)}. In the atom one electron with spin ½ is left unpaired, and the two spins can point the same way or opposite ways. ${who} asks what the spin of the whole atom can be, and to which family it belongs. (${capital(name)} has ${many(z, "proton")}.)`,
      right: { text: `${spin(twice + 1)} or ${spin(twice - 1)}, a ${family(fermion)}`, value: "both", why: `${spin(twice)} plus or minus ½ gives ${spin(twice + 1)} or ${spin(twice - 1)}. ${fermion ? "Halves" : "Whole numbers"} mean a ${family(fermion)}, and ${sum3(x)} says the same.` },
      wrong: [
        { text: `${spin(twice + 1)} or ${spin(twice - 1)}, a ${family(!fermion)}`, value: "wrong family", mistake: "wrong-family", why: `The numbers are right. But ${fermion ? "halves belong to fermions" : "whole numbers belong to bosons"}, as ${parts(x)} fermions in one atom confirm.` },
        { text: `${spin(twice)} or ${spin(twice + 2)}, a ${family(!fermion)}`, value: "no electron", mistake: "some-of-the-parts", why: `The electron can only bring half a unit, up or down. It changes ${spin(twice)} by ½, not by a whole one or by nothing.` },
        { text: `Only ${spin(twice + 1)}, a ${family(fermion)}`, value: "one only", mistake: "some-of-the-parts", why: "That is one of two cases. The electron can also point the other way, and then half a unit is taken away." },
      ],
      solution: [`Pointing the same way, the spins add: ${spin(twice)} + ½ = ${spin(twice + 1)}.`, `Pointing opposite ways, they are taken from each other: ${spin(twice)} − ½ = ${spin(twice - 1)}.`, `Both are ${fermion ? "halves, so the atom is a fermion" : "whole numbers, so the atom is a boson"}.`, `Count to check: ${sum3(x)}, which is ${fermion ? "odd" : "even"}.`],
      sense: "Each fermion has half a unit. An odd number of halves never makes a whole one, however they point.",
      proof: () => (signOf(parts(x)) === (Number.isInteger((twice + 1) / 2) ? 1 : -1) && (fermion ? !Number.isInteger((twice - 1) / 2) : Number.isInteger((twice - 1) / 2)) ? "both" : "wrong family"),
    };
  },
};

/** In how many ways k things can be shared out over k places, one in each. Counted by leaving out: all ways, minus those that miss a place, and so on. */
const waysToShare = (k: number) => { let sum = 0, choose = 1; for (let j = k; j >= 0; j--) { sum += (k - j) % 2 ? -choose * j ** k : choose * j ** k; choose = (choose * j) / (k - j + 1); } return sum; };
const product = (from: number, to: number) => { let p = 1; for (let i = from; i <= to; i++) p *= i; return p; };
const down = (k: number) => Array.from({ length: k }, (_, i) => k - i).join(" × ");
/** Two particles from two different places: what is left of each must be able to cancel what the two have in common. Only then is the chance the plain square of a sum or difference. */
const apartAtStart = (a1: number, a2: number, b1: number, b2: number) => { const a = 1 - a1 * a1 - a2 * a2, b = 1 - b1 * b1 - b2 * b2; return a > 0 && b > 0 && a1 * b1 + a2 * b2 <= Math.sqrt(a * b); };
const JOINERS = [["rubidium-87 atoms", "atom", "a cold trap"], ["photons", "photon", "a small box with mirrors"], ["helium-4 atoms", "atom", "a cold drop"], ["sodium-23 atoms", "atom", "a cold trap"]] as const;

const crowd: Idea = {
  id: "crowd", name: "Bosons like company",
  spot: "Several bosons are to end up in one state, or some are there already and one more may join.",
  teach: [
    "Take three equal arrows, each 1 cm long. Square each one and add: 1 + 1 + 1 = 3. Now add them first: one arrow of 3 cm, and squared that is 9. So adding first gives three times as much. With any number of ways it is the same. For 6 ways it is 36 against 6, and that is 6 times as much. The gain is always the number of ways.",
    "So all you need is to count the ways. Three bosons head for three states that lie close together, one in each. The first can take any of 3 places, the second any of the 2 that are left, and the last has no choice: 3 × 2 × 1 = 6. Strangers have 6 different ends. Bosons have one end with 6 ways, and it happens 6 times as often.",
    "Now one more joins a crowd of n. In all n + 1 bosons share out n + 1 places. Any one of the n + 1 can be on the last place, and for each such choice the others have as many ways as before. So the number of ways grows by the factor n + 1, and the chance with it.",
    "It works only if they are identical bosons. Strangers do not care who is there. And if an electron is in the state, a second one with the same spin does not come at all.",
  ],
  see: {
    demo: { plot: "crowd" },
    guess: "Five bosons are in a state. How many times as likely is it that one more joins: 1, 5 or 6 times? Guess, then set the number to 5. After that set it to 0.",
    saw: "It is 6 times as likely, one more than are there. With nobody there it is 1 and not 0: the first one comes without any help. The curve for ordinary objects stays at 1.",
  },
  plan: [
    "Make sure that they are identical bosons.",
    "How many are there already, and how many are to join? Do not mix up the two questions.",
    "One more joins n: the factor is n + 1. All k together: the factor is k × (k − 1) × … × 1.",
    "Multiply the chance for strangers by this factor. If the amplitude is asked, take the root of the factor.",
  ],
  say: {
    ask: "Do photons attract each other, since they like to be in the same state?",
    points: ["There is no force between them", "With n there, there are n + 1 ways to one and the same end", "The amplitudes of these ways add before squaring", "So the end is more likely, without any pull"],
    model: "No, nothing pulls. Two beams of light go straight through each other. But if some photons are in a state and one more could go there, nobody can say which of them is which. So there are many ways to the same end, and their arrows all point the same way. Added first and squared after, they make a much larger chance than for things with names. It looks like a pull, but it is only how the arrows add.",
  },
  step: "How likely is one more to join?",
  before: { lesson: "amplitudes", what: "adding amplitudes before squaring, with many ways to one end" },
  make: (r, level): Made | null => {
    const [things, thing, where] = r.pick(JOINERS);
    if (level === 1) {
      const n = r.pick([2, 3, 4, 5, 6, 7, 8, 9]);
      if (r.chance(0.6)) {
        const p = r.pick([0.0001, 0.0002, 0.0005, 0.001, 0.002, 0.003, 0.005]), v = (n + 1) * p;
        return {
          question: `In ${where}, ${an(thing)} goes into a certain empty state with a chance of ${num(p)}. Now ${n} of the ${things} are in that state already. With what chance does the next one go there?`,
          right: { value: v, why: `With ${n} there, the next one is ${n} + 1 = ${n + 1} times as likely to join: ${n + 1} × ${num(p)} = ${num(v)}.` },
          wrong: [
            miss(n * p, "lost-the-one", `The newcomer counts as well. There are ${n + 1} of them to share out in the end, so the factor is ${n + 1}.`, `${n} × ${num(p)} = ${num(n * p)}`),
            miss(p, "like-strangers", "Strangers would not care who is there. These are identical bosons, and their arrows add.", `Still ${num(p)}`),
            miss((n + 1) ** 2 * p, "upside-down", `The square is already in the ${n + 1}. One end with ${n + 1} ways gives ${n + 1}², strangers have ${n + 1} ends, and the ratio is ${n + 1}. Do not square again.`, `${n + 1}² × ${num(p)} = ${num((n + 1) ** 2 * p)}`),
          ],
          typed: { unit: "", hint: "How many times as likely is one more to join, if n are there already?" },
          solution: [`With ${n} there, ${n + 1} bosons will share the state in the end. Any one of them can be the last one, so there are ${n + 1} times as many ways as before, all to one end.`, `For bosons that makes the chance ${n + 1} times as large: ${n + 1} × ${num(p)} = ${num(v)}.`],
          sense: `With no other there, the rule gives (0 + 1) × ${num(p)}, as it should.`,
          proof: () => (p * waysToShare(n + 1)) / waysToShare(n),
        };
      }
      const k = r.pick([2, 3, 4, 5]), N = product(1, k) * r.pick([10, 20, 25, 30, 40, 50, 80, 100, 200]) * (k === 5 ? 10 : 1), v = N / product(1, k);
      return {
        question: `For ${k} particles that do not care about each other, the chance to end up together in one certain state is 1 in ${num(N)}. For ${k} ${things} with the same single amplitudes it is 1 in how many?`,
        right: { value: v, why: `${k} bosons are ${down(k)} = ${product(1, k)} times as likely to be together, and ${num(N)} / ${product(1, k)} = ${num(v)}.` },
        wrong: [
          miss(N, "like-strangers", "That is the chance for strangers. For identical bosons all ways lead to one end, and the arrows add first.", `Still 1 in ${num(N)}`),
          ...(k > 2 ? [miss(N / k, "grows-evenly", `${k} particles do not make it ${k} times as likely. What counts is the number of ways to share them out.`, `${num(N)} / ${k} = ${num(N / k)}`)] : [miss(N / 4, "stopped-early", "You squared the 2 and did not compare. Strangers have two ways as well, so it is 4 against 2.", `${num(N)} / 4 = ${num(N / 4)}`)]),
          miss(N * product(1, k), "upside-down", "That makes it rarer. Bosons are found together more often, so the number behind \"1 in\" must be smaller.", `${num(N)} × ${product(1, k)} = ${num(N * product(1, k))}`),
        ],
        typed: { unit: "", hint: `In how many ways can ${k} particles be shared out over ${k} places?` },
        solution: [`Share out ${k} particles over ${k} states that lie close together. There are ${down(k)} = ${product(1, k)} ways.`, `For bosons all of them lead to one end, and that makes it ${product(1, k)} times as likely as for strangers.`, `So it is 1 in ${num(N)} / ${product(1, k)}, or 1 in ${num(v)}.`],
        sense: "More likely means a smaller number behind \"1 in\".",
        proof: () => N / waysToShare(k),
      };
    }
    if (level === 2) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const n = r.pick([3, 8, 15, 24, 35, 48]), a = r.pick([0.001, 0.002, 0.003, 0.004, 0.005, 0.01, 0.02]), root = Math.sqrt(n + 1), v = root * a;
        return {
          question: `${capital(an(thing))} goes into a certain empty state with the amplitude ${num(a)}. How large is the amplitude when ${n} ${things} are in the state already?`,
          right: { value: v, why: `The chance is ${n + 1} times as large, so the amplitude is √${n + 1} = ${root} times as large: ${num(v)}.` },
          wrong: [
            miss((n + 1) * a, "stopped-early", `${n + 1} is the factor for the chance. The amplitude is its root.`, `${n + 1} × ${num(a)} = ${num((n + 1) * a)}`),
            miss(a, "like-strangers", "For strangers nothing would change. For identical bosons there are more ways to the same end.", `Still ${num(a)}`),
            miss((n + 1) * a * a, "stopped-early", "That is the chance. The question asks for the amplitude, before squaring.", `${n + 1} × ${num(a)}² = ${num((n + 1) * a * a)}`),
          ],
          typed: { unit: "", hint: "How many times larger is the chance? And what does that mean for the arrow, whose square the chance is?" },
          solution: [`With ${n} there, the chance is ${n} + 1 = ${n + 1} times as large as for an empty state.`, "The chance is the square of the amplitude. So the amplitude grows by the root of that factor.", `√${n + 1} = ${root}, and ${root} × ${num(a)} = ${num(v)}.`],
          sense: `Check it: the square of ${num(v)} is ${n + 1} times the square of ${num(a)}.`,
          proof: () => solve((x) => (x * x) / (a * a) - (n <= 8 ? waysToShare(n + 1) / waysToShare(n) : product(2, n + 1) / product(2, n)), 0, 1),
        };
      }
      if (kind === 1) {
        const k = r.pick([3, 4]), one = r.pick([5, 10, 20]), chance = 1 / one ** k, v = 1e6 * product(1, k) * chance;
        return {
          question: `Each of ${k} atoms has a chance of 1 in ${one} to end up in one certain state, if it is alone. In a million tries with ${k} identical bosons, how often will all ${k} be found there together? Take the single amplitudes as equal.`,
          right: { value: v, why: `Strangers: 1 in ${one}^${k} = ${num(one ** k)}, or ${num(1e6 * chance)} times in a million. Bosons: ${down(k)} = ${product(1, k)} times as often, ${num(v)}.`.replace(/\^(\d)/, (_, d: string) => raised(Number(d))) },
          wrong: [
            miss(1e6 * chance, "like-strangers", "That is right for strangers. For identical bosons the ways to share them out all lead to one end.", `1,000,000 / ${num(one ** k)} = ${num(1e6 * chance)}`),
            miss(1e6 * k * chance, "grows-evenly", `The factor is not ${k}. Count the ways to share out ${k} particles: ${down(k)}.`, `${k} × ${num(1e6 * chance)} = ${num(1e6 * k * chance)}`),
            miss(1e6 * product(1, k) ** 2 * chance, "stopped-early", `The square ${product(1, k)}² is right for the bosons, but strangers have ${product(1, k)} ways too. Only the ratio counts.`, `${product(1, k)}² × ${num(1e6 * chance)} = ${num(1e6 * product(1, k) ** 2 * chance)}`),
          ],
          typed: { unit: "times", hint: "First the chance for strangers: all must go there. Then the factor for bosons." },
          solution: [`If they were strangers, each would go there with 1 in ${one}. All ${k} must, so multiply: 1 in ${num(one ** k)}.`, `In a million tries that is ${num(1e6 * chance)} times.`, `${k} bosons can be shared out in ${down(k)} = ${product(1, k)} ways, and all lead to the same end. So it happens ${product(1, k)} times as often.`, `${product(1, k)} × ${num(1e6 * chance)} = ${num(v)}.`],
          sense: "Atoms of helium-4 have been caught in such bunches. Atoms of helium-3, which are fermions, stay apart.",
          proof: () => { let ways = 0; for (let i = 0; i < k ** k; i++) if (new Set(Array.from({ length: k }, (_, j) => Math.floor(i / k ** j) % k)).size === k) ways++; return (1e6 * ways * ways * chance) / ways; },
        };
      }
      const n = r.int(2, 9), m = r.pick([12, 14, 19, 24, 29, 39, 49, 99]), base = r.pick([1, 2, 3, 4, 5, 6, 8]), P = (n + 1) * base, v = (m + 1) * base;
      return {
        question: `With ${n} ${things} in a state, one more joins them ${num(P)} times in a second. How often does one more join when ${m} are there? Nothing else has changed.`,
        right: { value: v, why: `The rate goes with n + 1. From ${n + 1} to ${m + 1} it grows by ${num((m + 1) / (n + 1))}, and that makes ${num(v)} in a second.` },
        wrong: [
          miss((P * m) / n, "lost-the-one", "You compared the numbers that are there. The rate goes with one more than that.", `${num(P)} × ${m} / ${n} = ${num((P * m) / n)}`),
          miss(P, "like-strangers", "For strangers the rate would stay as it is. For bosons it grows with the crowd.", `Still ${num(P)}`),
          miss(P * ((m + 1) / (n + 1)) ** 2, "upside-down", "The square is in the rule already. The rate goes with n + 1 itself.", `${num(P)} × (${m + 1}/${n + 1})² = ${num(P * ((m + 1) / (n + 1)) ** 2)}`),
        ],
        typed: { unit: "times a second", hint: "How often would one join an empty state? The rate with n there is (n + 1) times that." },
        solution: [`With ${n} there, the rate is ${n} + 1 = ${n + 1} times that of an empty state. So for an empty state it is ${num(P)} / ${n + 1} = ${base} in a second.`, `With ${m} there it is ${m} + 1 = ${m + 1} times that.`, `${m + 1} × ${base} = ${num(v)} in a second.`],
        sense: "The larger the crowd, the faster it grows. That is how a laser beam or a cloud of cold atoms builds up.",
        proof: () => { let rate = P; for (let k = n + 1; k <= m; k++) rate *= (k + 1) / k; return rate; },
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [a1, a2, b1, b2] = [r.int(2, 8), r.int(1, 7), r.int(1, 7), r.int(2, 8)].map((x) => x / 10), x = a1 * b2, y = a2 * b1, fermion = r.chance(0.4), v = fermion ? (x - y) ** 2 : (x + y) ** 2, other = fermion ? (x + y) ** 2 : (x - y) ** 2;
      if (!apartAtStart(a1, a2, b1, b2) || Math.abs(x - y) < 0.05 || y < 0.03) return null;
      const [who, seen] = fermion ? ["Two helium-3 atoms with equal spins", "Fermions click together less often, as was seen with cold helium-3 in 2007"] : r.pick([["Two helium-4 atoms", "Bosons click together more often, as was seen with cold helium-4"], ["Two photons with the same polarization", "Bosons click together more often. With light from a lamp that was first seen in the 1950s"], ["Two rubidium-87 atoms in the same inner state", "Bosons click together more often"]] as const);
      return {
        question: `${who} fly from two different places toward two small detectors, 1 and 2. The first has the amplitude ${num(a1)} for detector 1 and ${num(a2)} for detector 2. The second has ${num(b1)} and ${num(b2)}. What is the chance that both detectors click?`,
        right: { value: v, why: `The two ways are ${num(a1)} × ${num(b2)} = ${num(x)} and ${num(a2)} × ${num(b1)} = ${num(y)}. ${fermion ? "Fermions subtract" : "Bosons add"}: ${num(x)} ${fermion ? "−" : "+"} ${num(y)} = ${num(fermion ? x - y : x + y)}, squared ${num(v)}.` },
        wrong: [
          miss(x * x + y * y, "like-strangers", "You squared each way by itself. Nobody can say which of the two is in which detector, so the ways lead to one end.", `${num(x)}² + ${num(y)}² = ${num(x * x + y * y)}`),
          miss(other, "wrong-family", fermion ? "You added the two ways. An atom of helium-3 is a fermion, and its arrows subtract." : "You subtracted the two ways. These are bosons, and their arrows add.", `(${num(x)} ${fermion ? "+" : "−"} ${num(y)})² = ${num(other)}`),
          miss(x * x, "some-of-the-parts", "That is one of two ways. The first can also go to detector 2 and the second to detector 1.", `${num(a1)} × ${num(b2)} = ${num(x)}, squared ${num(x * x)}`),
          miss(Math.abs(fermion ? x - y : x + y), "stopped-early", "That is the arrow. The chance is its square.", `${num(x)} ${fermion ? "−" : "+"} ${num(y)} = ${num(fermion ? x - y : x + y)}`),
        ],
        typed: { unit: "", hint: "There are two ways to make both click. Find the arrow for each: multiply, because both must happen." },
        solution: [
          `One way: the first to 1 and the second to 2. Both must happen, so multiply: ${num(a1)} × ${num(b2)} = ${num(x)}.`,
          `The other way: the first to 2 and the second to 1: ${num(a2)} × ${num(b1)} = ${num(y)}.`,
          `Nobody can tell the two ways apart, so combine the arrows. ${fermion ? "Helium-3 atoms are fermions, so subtract" : "These are bosons, so add"}: ${num(x)} ${fermion ? "−" : "+"} ${num(y)} = ${num(fermion ? x - y : x + y)}.`,
          `Square: ${num(v)}.`,
        ],
        sense: `Strangers would give ${num(x * x + y * y)}. ${seen}.`,
        proof: () => 2 * (x * x + y * y) - (fermion ? (x + y) * (x + y) : (x - y) * (x - y)),
      };
    }
    if (kind === 1) {
      const n = r.int(1, 7), k = r.int(2, 3), v = product(n + 1, n + k), chance = r.pick([10000, 20000, 50000, 100000]);
      const factors = Array.from({ length: k }, (_, i) => n + 1 + i).join(" × ");
      return {
        question: `${n === 1 ? "One of the" : n} ${things} ${n === 1 ? "is" : "are"} in a state already. How many times as likely is it that the next ${k === 2 ? "2 both" : `${k} all`} go there too, compared with ${k} strangers and an empty state? The single amplitudes are the same.`,
        right: { value: v, why: `One after the other the factors are ${factors.replaceAll(" × ", ", then ")}. Together ${factors} = ${v}.` },
        wrong: [
          miss((n + 1) ** k, "some-of-the-parts", "The crowd grows on the way. After the first has joined, there is one more in the state.", `${Array(k).fill(n + 1).join(" × ")} = ${(n + 1) ** k}`),
          miss(product(1, k), "some-of-the-parts", `That is the factor for ${k} bosons in an empty state. ${n === 1 ? "One is" : `${n} are`} there already.`, `${down(k)} = ${product(1, k)}`),
          miss(product(n, n + k - 1), "lost-the-one", `With ${n} there the factor is ${n + 1}, not ${n}.`, `${Array.from({ length: k }, (_, i) => n + i).join(" × ")} = ${product(n, n + k - 1)}`),
          miss(n + k, "grows-evenly", "The factors multiply, because all of them have to join, one after the other.", `${n} + ${k} = ${n + k}`),
        ],
        typed: { unit: "times", hint: "Let them join one at a time. After each one, the crowd is larger." },
        solution: [
          "Let them come one after the other. All must join, so the factors multiply.",
          `The first finds ${n} there, so it is ${n + 1} times as likely to join. The next one finds ${n + 1}, and the factor is ${n + 2}.${k === 3 ? ` The third finds ${n + 2}, which gives ${n + 3}.` : ""}`,
          `Together ${factors} = ${v}.`,
        ],
        sense: `If strangers manage it once in ${num(chance)} tries, these bosons manage it about ${num(v)} times.`,
        proof: () => waysToShare(n + k) / waysToShare(n),
      };
    }
    const k = r.pick([3, 4, 5]), have = r.pick([2, 3]), p = r.pick([0.01, 0.02, 0.05, 0.1]);
    if (have >= k) return null;
    // Of k atoms each alone goes there with chance p. Compare "all k there" for bosons if one of them is a stranger.
    const same = k - 1, v = product(1, k), w = product(1, same), base = p ** k;
    return {
      question: `${k} atoms are shot at one state. Each alone would go there with a chance of ${p}. First all ${k} are identical bosons. Then one of them is swapped for an atom of another kind with the same chance, while the other ${same} stay as they were. How many times as often did all ${k} arrive together in the first case?`,
      right: { value: v / w, why: `${k} identical bosons bring the factor ${down(k)} = ${v}. With one stranger only ${same} are identical, and the factor is ${down(same)} = ${w}. The ratio is ${v / w}.` },
      wrong: [
        miss(v, "like-strangers", `You compared with ${k} strangers. In the second case ${same} of them are still identical, and they still help each other.`, `${down(k)} = ${v}`),
        miss(v - w, "upside-down", "\"How many times as often\" asks for a ratio, and not for a difference.", `${v} − ${w} = ${v - w}`),
        miss(1, "some-of-the-parts", "One atom of another kind does change something. It brings no ways to swap.", `The same chance ${p} for each`),
        miss(k / same, "grows-evenly", "The factors do not grow evenly with the number of atoms. Count the ways.", `${k} / ${same} = ${num(k / same)}`),
      ],
      typed: { unit: "times", hint: "Work out the factor for each case: in how many ways can the identical ones be shared out?" },
      solution: [
        `If all were strangers, the chance would be ${p}${raised(k)} = ${num(base)} in both cases. So only the extra factors matter.`,
        `All ${k} identical: ${down(k)} = ${v} ways lead to one end, so the factor is ${v}.`,
        `One stranger: it can be told apart from the rest. Only the ${same} identical ones can trade places, and that gives ${down(same)} = ${w}.`,
        `${v} / ${w} = ${v / w} times as often.`,
      ],
      sense: `This is the same as saying that the last one joins ${same} others: ${same} + 1 = ${k}.`,
      proof: () => (waysToShare(k) ** 2 / waysToShare(k)) / (waysToShare(same) ** 2 / waysToShare(same)),
    };
  },
};

const lightFromLight: Idea = {
  id: "light-from-light", name: "Light calls forth light",
  spot: "Atoms give out light or take it in while photons are already there: lasers, lamps, and light that fades or grows in a material.",
  teach: [
    "Keep accounts with coins. Let the chance that a lifted atom gives out a photon in the dark be 1 coin a second. Now let n photons be in the state. A lifted atom gives with n + 1 coins: n are called forth by the photons that are there, and the last 1 comes by itself. An atom that is down takes a photon with n coins. It has nothing to take from an empty state.",
    "So one lifted atom and one that is down nearly balance when there is much light. What decides is how many there are of each. Take 1,000 photons, 40 atoms up and 60 down. The upper ones give 40 × 1,001 = 40,040, the lower ones take 60 × 1,000 = 60,000. The light gets weaker. That is how all ordinary matter behaves, since in heat more atoms are down than up.",
    "Turn the numbers around, 60 up and 40 down. Now 60,060 are given and 40,000 taken, and the light grows. The more there is, the faster it grows, and every new photon is just like the ones that called it. That is a laser. Mirrors only help by keeping the photons in the same state for a long time.",
  ],
  see: {
    demo: { plot: "lasergain" },
    guess: "A beam runs through a material in which 10% of the atoms are lifted. It fades. How many percent must be lifted so that the beam comes out just as bright as it went in? Guess, then move the slider. After that try 80%.",
    saw: "At 50% the beam keeps its brightness: giving and taking are equal. At 80% it comes out 3.32 times as bright, and at 20% only 0.30 times. Atoms down take, atoms up give, and the majority wins.",
  },
  plan: [
    "Find the chance for an empty state. That is the 1 of the rule.",
    "Giving out: (n + 1) times that chance, for each atom that is up.",
    "Taking in: n times that chance, for each atom that is down.",
    "For the whole material multiply each by its number of atoms and compare the two.",
  ],
  say: {
    ask: "Why does a laser need more atoms up than down?",
    points: ["A photon passing an atom that is up calls forth another photon", "A photon passing an atom that is down can be taken in, with the same chance", "With more atoms down, more are lost than gained", "With more up, each photon leaves more than one behind"],
    model: "A photon does two things in the material. An atom that is up may be led to give out another photon just like it. An atom that is down may swallow it. For one atom each the chances are the same. So the majority decides. If more atoms are down, the light fades, as in ordinary glass or gas. If more are up, one photon becomes more than one, and these make still more. That is the avalanche in a laser.",
  },
  step: "Three processes, one number",
  make: (r, level): Made | null => {
    const n = r.pick([2, 3, 4, 5, 7, 9, 11, 14, 19, 24, 49]), A = r.pick([0.001, 0.002, 0.003, 0.004, 0.005]);
    if (level === 1) {
      const kind = r.int(0, 2), up = `With an empty state, an atom that is up gives a photon into it with a chance of ${num(A)} in a second`;
      if (kind === 0) return {
        question: `${up}. Now ${n} photons are in that state. With what chance does the atom give one more in a second?`,
        right: { value: (n + 1) * A, why: `${n} photons call it forth and 1 comes by itself: (${n} + 1) × ${num(A)} = ${num((n + 1) * A)}.` },
        wrong: [
          miss(n * A, "lost-the-one", "That is only the part that the photons call forth. The atom would also give one by itself.", `${n} × ${num(A)} = ${num(n * A)}`),
          miss(A, "like-strangers", "The photons that are there make it more likely. The new one joins them as one more boson.", `Still ${num(A)}`),
          miss(Math.sqrt(n + 1) * A, "upside-down", "The root belongs to the amplitude. The chance grows with n + 1 itself.", `√${n + 1} × ${num(A)} = ${num(Math.sqrt(n + 1) * A)}`),
        ],
        typed: { unit: "", hint: "How many times as likely is one more boson to join, if n are there?" },
        solution: [`Photons are bosons. With ${n} in the state, one more is ${n} + 1 = ${n + 1} times as likely to join.`, `The atom gives with ${n + 1} × ${num(A)} = ${num((n + 1) * A)} in a second.`],
        sense: `In the dark it would be 1 × ${num(A)}. The light that is there does the rest.`,
        proof: () => { let sum = A; for (let i = 0; i < n; i++) sum += A; return sum; },
      };
      if (kind === 1) return {
        question: `${up}. An atom that is down sits in the same light, with ${n} photons in the state. With what chance does it take one in during a second?`,
        right: { value: n * A, why: `Taking in is giving out with the film run backwards, from ${many(n - 1, "photon")} to ${n}. So the factor is ${n}, and ${n} × ${num(A)} = ${num(n * A)}.` },
        wrong: [
          miss((n + 1) * A, "upside-down", `n + 1 is the factor for giving out. An atom that takes one goes from ${n} photons to ${n - 1}, and backwards that is ${n - 1} + 1.`, `(${n} + 1) × ${num(A)} = ${num((n + 1) * A)}`),
          miss(A, "like-strangers", "More light means that more is taken in. With twice the photons it is twice as likely.", `Still ${num(A)}`),
          miss(n * n * A, "upside-down", "The light is counted once and not squared. Twice the light, twice as much taken in.", `${n}² × ${num(A)} = ${num(n * n * A)}`),
        ],
        typed: { unit: "", hint: "Run the film backwards: the atom gives a photon into a state where one fewer is there." },
        solution: [`Run the film backwards. Then the atom gives out a photon into a state that holds ${n - 1}, and afterwards there are ${n}.`, `The factor for that is ${n - 1} + 1 = ${n}, and forward and backward are equally likely.`, `So the chance is ${n} × ${num(A)} = ${num(n * A)} in a second.`],
        sense: "From an empty state nothing can be taken, and the rule gives 0 for that.",
        proof: () => solve((x) => x / A - ((n - 1) + 1), 0, 100),
      };
      if (kind === 2) {
        const m = r.pick([1, 3, 4, 9, 19, 24, 49, 99]);
        return {
          question: `${many(m, "photon")} ${m === 1 ? "is" : "are"} in a state, and lifted atoms give more light into it. What percent of the new photons would have come even in the dark?`,
          right: { value: 100 / (m + 1), why: `Of ${m + 1} parts, ${m} ${m === 1 ? "is" : "are"} called forth and 1 comes by itself. 1 / ${m + 1} is ${num(100 / (m + 1))}%.` },
          wrong: [
            miss((100 * m) / (m + 1), "upside-down", "That is the share called forth by the light. The question asks for the rest.", `${m} / ${m + 1} = ${num((100 * m) / (m + 1))}%`),
            ...(m > 1 ? [miss(100 / m, "lost-the-one", "You compared with the part that is called forth, and not with the whole.", `1 / ${m} = ${num(100 / m)}%`)] : []),
            miss(0, "lost-the-one", "An atom also gives light by itself. Otherwise no light could ever begin.", "Only light makes light."),
            miss(100, "like-strangers", "Photons that are there do bring forth more. Without that there would be no lasers.", "Atoms do not care about the light."),
          ],
          typed: { unit: "%", hint: "Giving out goes with n + 1. Which part of it is there when n is zero?" },
          solution: [`With ${m} there, giving out goes with ${m} + 1 = ${m + 1}.`, `The 1 is there even in the dark. The ${m} ${m === 1 ? "is" : "are"} called forth.`, `So the share that comes by itself is 1 / ${m + 1} = ${num(100 / (m + 1))}%.`],
          sense: "The more light there is, the smaller this share. In a laser beam it is as good as nothing.",
          proof: () => { const all = 1000 * (m + 1); let own = 0; for (let i = 0; i < all; i++) if (i % (m + 1) === 0) own++; return (100 * own) / all; },
        };
      }
      return null;
    }
    if (level === 2) {
      const N2 = 10 * r.int(1, 9), N1 = 100 - N2, gives = N2 * (n + 1) * A, takes = N1 * n * A, net = gives - takes, kind = r.int(0, 1);
      if (N1 === N2 && kind === 0) return null;
      if (kind === 0) {
        if (Math.abs(net) < 0.05) return null;
        return {
          question: `Of 100 atoms ${N2} are up and ${N1} down. In one state there are ${n} photons. In the dark an atom that is up gives a photon into this state with a chance of ${num(A)} in a second. By how many photons a second does the light in this state change now, on average? Use a minus sign if it gets less.`,
          right: { value: net, why: `Given: ${N2} × ${n + 1} × ${num(A)} = ${num(gives)}. Taken: ${N1} × ${n} × ${num(A)} = ${num(takes)}. The difference is ${num(net)}.` },
          wrong: [
            miss(gives, "some-of-the-parts", "That is what the upper atoms give. The lower ones take some in at the same time.", `${N2} × ${n + 1} × ${num(A)} = ${num(gives)}`),
            miss((N2 - N1) * n * A, "lost-the-one", "You left out the light that atoms give by themselves.", `(${N2} − ${N1}) × ${n} × ${num(A)} = ${num((N2 - N1) * n * A)}`),
            miss(-net, "upside-down", `Upper atoms give and lower atoms take. Here ${net > 0 ? "more is given" : "more is taken"}.`, `${num(takes)} − ${num(gives)} = ${num(-net)}`),
            miss((N2 - N1) * (n + 1) * A, "upside-down", "The n + 1 belongs only to giving out. Taking in goes with n.", `(${N2} − ${N1}) × ${n + 1} × ${num(A)} = ${num((N2 - N1) * (n + 1) * A)}`),
          ],
          typed: { unit: "photons a second", hint: "Two accounts: what the upper atoms give, with n + 1, and what the lower atoms take, with n." },
          solution: [`Each atom that is up gives with (${n} + 1) × ${num(A)}. ${N2} of them give ${N2} × ${n + 1} × ${num(A)} = ${many(gives, "photon")} a second.`, `Each atom that is down takes with ${n} × ${num(A)}. ${N1} of them take ${N1} × ${n} × ${num(A)} = ${num(takes)} a second.`, `The light changes by ${num(gives)} − ${num(takes)} = ${many(net, "photon")} a second.`],
          sense: N2 > N1 ? "More atoms are up than down, so the light grows, as in a laser." : net > 0 ? "Fewer atoms are up, but there is so little light that what they give by themselves still wins." : "More atoms are down than up, so the light fades, as in ordinary matter.",
          proof: () => { let sum = 0; for (let atom = 0; atom < 100; atom++) sum += atom < N2 ? A * n + A : -A * n; return sum; },
        };
      }
      const settle = N2 / (N1 - N2);
      if (N1 <= N2 || settle < 0.05 || settle > 60) return null;
      const extra = r.pick([1, 10, 100, 1000]);
      return {
        question: `In a closed box ${num(N1 * extra)} atoms are kept down and ${num(N2 * extra)} are kept up. Light is given out and taken in until the number of photons in a state no longer changes. How many photons does the state hold then, on average?`,
        right: { value: settle, why: `Given and taken are equal: ${num(N2 * extra)} (n + 1) = ${num(N1 * extra)} n. So n = ${num(N2 * extra)} / ${num((N1 - N2) * extra)} = ${num(settle)}.` },
        wrong: [
          miss(N2 / N1, "lost-the-one", "You set what is given equal to what is taken without the light that atoms give by themselves. That is n/(n + 1), and not n.", `${num(N2 * extra)} / ${num(N1 * extra)} = ${num(N2 / N1)}`),
          miss(N1 / (N1 - N2), "upside-down", "The atoms that are down take light away. More of them must mean less light.", `${num(N1 * extra)} / ${num((N1 - N2) * extra)} = ${num(N1 / (N1 - N2))}`),
          miss((N1 - N2) / N2, "upside-down", "The fraction stands on its head. If nearly as many are up as down, there must be much light.", `${num((N1 - N2) * extra)} / ${num(N2 * extra)} = ${num((N1 - N2) / N2)}`),
        ],
        typed: { unit: "photons", hint: "What the upper atoms give, with n + 1, must equal what the lower ones take, with n." },
        solution: [`Upper atoms give with n + 1, lower ones take with n. The chance |a|² is the same for both and drops out.`, `When nothing changes any more: ${num(N2 * extra)} × (n + 1) = ${num(N1 * extra)} × n.`, `So ${num(N2 * extra)} = (${num(N1 * extra)} − ${num(N2 * extra)}) × n = ${num((N1 - N2) * extra)} × n.`, `n = ${num(N2 * extra)} / ${num((N1 - N2) * extra)} = ${num(settle)}.`],
        sense: `Check it: n/(n + 1) must be ${num(N2 * extra)}/${num(N1 * extra)} = ${num(N2 / N1)}, and ${num(settle)} / ${num(settle + 1)} is ${num(settle / (settle + 1))}.`,
        proof: () => { let m = 0; for (let i = 0; i < 40000; i++) m += 0.002 * (N2 * (m + 1) - N1 * m); return m; },
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const lost = r.pick([2, 3, 4, 5, 6, 8, 10]), a = r.pick([0.01, 0.02, 0.04, 0.05]), low = r.int(1, 9), more = lost / a / 100, v = low + more, e8 = " × 10⁸";
      return {
        question: `In a laser the mirrors and the glass lose light: for each photon that is there, ${lost} million a second go. An atom that is up would give ${num(a)} photons a second into this state in the dark. ${low}${e8} atoms are down. How many must be up so that the light, once it is strong, does not die out? Answer in units of 10⁸ atoms.`,
        right: { value: v, why: `Each atom more up than down brings ${num(a)} a second for each photon. To make up for ${lost} million it takes ${lost},000,000 / ${num(a)} = ${num(more)}${e8} more. With the ${low}${e8} that are down that is ${num(v)}${e8}.` },
        wrong: [
          miss(more, "stopped-early", "That is how many more must be up than down. The question asks for all that are up.", `${lost},000,000 / ${num(a)} = ${num(more)}${e8}`),
          miss(low, "some-of-the-parts", "With as many up as down, giving and taking are equal. But the mirrors lose light as well.", `As many up as down: ${low}${e8}`),
          miss(Math.abs(more - low), "upside-down", "You took the lower atoms away. They swallow light, so the upper ones have to make up for them as well.", `${num(Math.max(more, low))} − ${num(Math.min(more, low))} = ${num(Math.abs(more - low))}`),
        ].filter((w) => w.value > 0),
        typed: { unit: "× 10⁸ atoms", hint: "When there are many photons, the 1 does not matter. Then an atom that is up gives as much as one that is down takes." },
        solution: [
          "Look at each photon that is there. With many photons n + 1 is as good as n, so each atom that is up gives as much as each one that is down takes.",
          `So for each photon the material gives (up − down) × ${num(a)} a second, and the mirrors lose ${lost} million a second.`,
          `The two are equal when up − down = ${lost},000,000 / ${num(a)} = ${num(more)}${e8}.`,
          `${low}${e8} are down, so ${low} + ${num(more)} = ${num(v)}, all in units of 10⁸, must be up.`,
        ],
        sense: "This is the threshold of a laser. Below it you have a lamp, above it an avalanche.",
        proof: () => { const n = 1e9; return solve((up) => up * 1e8 * (n + 1) * a - low * 1e8 * n * a - n * lost * 1e6, 0, 1000); },
      };
    }
    if (kind === 1) {
      const G = r.int(2, 9), T = r.int(1, 9), K = r.int(1, 9), rest = T + K - G, v = G / rest;
      if (rest <= 0 || v < 0.2) return null;
      return {
        question: `One state of light sits between two mirrors. The atoms that are up would together give ${G} million photons a second into it if it were empty. For each photon that is there, the atoms that are down take ${T} million a second and the mirrors lose ${K} million a second. How many photons are in the state when nothing changes any more?`,
        right: { value: v, why: `Given and lost must be equal: ${G} (n + 1) = ${T} n + ${K} n. So ${G} = ${rest} n, and n = ${num(v)}.` },
        wrong: [
          miss(G / (T + K), "like-strangers", "You let the atoms give the same as in the dark. The photons that are there call forth more.", `${G} = ${T + K} n`, `n = ${num(G / (T + K))}`),
          ...(T > G ? [miss(G / (T - G), "some-of-the-parts", "The loss at the mirrors was left out.", `${G} (n + 1) = ${T} n`, `n = ${num(G / (T - G))}`)] : []),
          ...(K > G ? [miss(G / (K - G), "some-of-the-parts", "What the lower atoms take in was left out.", `${G} (n + 1) = ${K} n`, `n = ${num(G / (K - G))}`)] : []),
          miss(rest / G, "upside-down", "The fraction stands on its head. More light given must mean more photons.", `${rest} / ${G} = ${num(rest / G)}`),
          miss((T + K) / rest, "upside-down", "The 1 went to the wrong side. What is there without any light is given and not lost.", `${G} n = ${T + K} (n − 1)`, `n = ${T + K} / ${rest} = ${num((T + K) / rest)}`),
        ],
        typed: { unit: "photons", hint: "The upper atoms give with n + 1. The lower atoms and the mirrors take with n." },
        solution: [
          `With n photons there, the upper atoms give ${G} × (n + 1) million a second.`,
          `The lower atoms take ${T} × n and the mirrors lose ${K} × n, together ${T + K} × n million a second.`,
          `When nothing changes, ${G} n + ${G} = ${T + K} n. Take ${G} n away on both sides: ${G} = ${rest} n.`,
          `n = ${G} / ${rest} = ${num(v)}, on average.`,
        ],
        sense: `If the upper atoms gave ${T + K} million or more, the light would never settle. Then it is a laser.`,
        proof: () => { let n = 0; for (let i = 0; i < 60000; i++) n += 0.001 * (G * (n + 1) - T * n - K * n); return n; },
      };
    }
    const grow = r.pick([4, 5, 6, 8, 10, 12]), lose = r.pick([1, 2, 3, 4, 5]), trips = r.pick([50, 100, 150, 200, 300]), each = (1 + grow / 100) * (1 - lose / 100), v = each ** trips;
    if (each < 1.01 || v > 1e12) return null;
    return {
      question: `Light runs back and forth in a laser. On each trip the lifted atoms make ${num(1 + grow / 100)} photons out of every one, on average. Then the mirrors let ${lose}% of them out. One photon starts. How many are there after ${trips} trips, if the atoms are lifted again each time?`,
      right: { value: v, why: `Each trip multiplies by ${num(1 + grow / 100)} × ${num(1 - lose / 100)} = ${num(each, 5)}. After ${trips} trips that is ${num(each, 5)}${raised(trips)} = ${num(v)}.` },
      wrong: [
        miss(1 + trips * (each - 1), "grows-evenly", "You added the gain of one trip each time. But the new photons call forth more as well, so each trip multiplies.", `1 + ${trips} × ${num(each - 1)} = ${num(1 + trips * (each - 1))}`),
        miss((1 + grow / 100) ** trips, "some-of-the-parts", "The loss at the mirrors was left out. It comes on every trip.", `${num(1 + grow / 100)}${raised(trips)} = ${num((1 + grow / 100) ** trips)}`),
        miss(each, "stopped-early", "That is the factor for one trip. It works again on every trip.", `${num(1 + grow / 100)} × ${num(1 - lose / 100)} = ${num(each, 5)}`),
      ],
      typed: { unit: "photons", hint: "By what factor does the number change on one trip, with gain and loss together? Then do the same factor again and again." },
      solution: [`On one trip the atoms multiply the light by ${num(1 + grow / 100)}, and the mirrors leave ${num(1 - lose / 100)} of it. Together ${num(each, 5)}.`, "All photons call forth others, the new ones too. So the next trip multiplies by the same factor again.", `After ${trips} trips: ${num(each, 5)}${raised(trips)} = ${num(v)}.`],
      sense: "It cannot go on forever. In the end the light empties the upper level as fast as the atoms are lifted, and the gain falls until it just covers the loss.",
      proof: () => { let n = 1; for (let i = 0; i < trips; i++) { n += (n * grow) / 100; n -= (n * lose) / 100; } return n; },
    };
  },
};

/** The average number of photons, counted rung by rung: each photon more makes a state rarer by the same factor. */
const countRungs = (z: number) => { const x = Math.exp(-z); let share = 1, all = 0, photons = 0; for (let n = 0; n < 20000 && share > 1e-18; n++) { all += share; photons += n * share; share *= x; } return photons / all; };
const inState = (z: number) => 1 / (Math.exp(z) - 1);
/** A number below the line. One with a power of ten needs brackets there. */
const under = (x: number, digits = 3) => { const t = num(x, digits); return t.includes("×") ? `(${t})` : t; };
const THz = 1e12;
/** The power of e as it is printed, less 1, so that the sum on the page comes out as written. */
const less1 = (E: number) => round(E, 5) - 1;
const inKT = (z: number) => (z === 1 ? "just kT" : `${num(z)} times kT`);

const photonNumber: Idea = {
  id: "photon-number", name: "How many photons are there?",
  spot: "Light in a box or in the glow of a hot thing: a temperature, a frequency or the power of e is given, and photons, energy or brightness are asked for.",
  teach: [
    "Take a thousand boxes, all alike and all at the same temperature, and look at the same state of light in each. A photon costs energy, so each photon more makes the case rarer, always by the same factor. Say the factor is ½. Then 500 boxes hold no photon, 250 hold one, 125 hold two, about 63 hold three, and so on.",
    "Now the average: 250 × 1 + 125 × 2 + 63 × 3 and so on, divided by 1,000. It comes out as 1. And the formula? If the factor is ½, the power of e is 2, and 1/(2 − 1) = 1. It fits. Make the photon dearer, so that the factor is 1/10. Then 900 boxes are empty, 90 hold one and 9 hold two, and the average is 0.11. The formula says 1/(10 − 1), the same.",
    "So one number decides everything: the price of a photon divided by kT. If it is small, there are many photons, about kT divided by the price, and the energy comes out near kT. If it is large, the state is nearly always empty.",
    "To get the brightness of one color, multiply three things: how many states there are, which grows with f², the energy h f of one photon, and the average number n.",
  ],
  see: {
    demo: { plot: "photoncount" },
    guess: "Leave the temperature at 300 K, about that of your room. Set the frequency to 1, then to 10, then to 40. One photon costs 0.2, then 1.6, then 6.4 times kT. How many photons do you expect each time, and how does the old theory do?",
    saw: "You read 5.8, then 0.3, then 0.002 photons. The old theory says 6.3, then 0.6, then 0.2. For cheap photons the two agree. For dear ones the old theory gives far too many, about a hundred times too many at 40.",
  },
  plan: [
    "Find what one photon costs, measured in kT: h f divided by k T.",
    "Raise e to this number, take away 1, and turn it upside down. That is n.",
    "If energy is asked, multiply n by the energy of one photon.",
    "If brightness is asked, multiply by the number of states as well. It goes with f².",
    "Compare with the old kT. The true energy must always be smaller.",
  ],
  say: {
    ask: "Your walls hold heat. Why do they not glow blue, if every kind of wave can carry heat energy?",
    points: ["Light comes in lumps of energy h f", "At room temperature one blue photon costs about a hundred times kT", "So such a state is empty nearly always", "Slow waves are cheap, so the walls do send out infrared"],
    model: "Each wave can carry energy, but only in lumps, and a lump of blue light costs more than a hundred times the heat share kT of my room. The chance that heat gathers that much in one place is as good as zero, so these waves stay empty. Slower waves have cheaper lumps. That is why the walls do shine, but in infrared, which I cannot see. Heat them to a thousand degrees or more, and the lumps of red light become affordable.",
  },
  step: "What the formula says",
  before: { lesson: "statistical-mechanics", what: "why a state that costs the energy E is rarer by the factor e^(−E/(k T))" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.int(0, 2), who = r.pick(["some microwave in a very cold box", "a radio wave in a cold metal can", "a slow wave between two cold mirrors", "one state of infrared light in an oven", "one state of light in a hot furnace"]);
      if (kind === 0) {
        const n = r.pick([0.25, 0.4, 0.5, 0.8, 1, 2, 2.5, 4, 5, 8, 10, 12.5, 20, 25, 40, 50]), E = 1 + 1 / n;
        return {
          question: `For ${who}, e^(h f/(k T)) is ${num(E, 5)}. How many photons are in that state, on average?`,
          right: { value: n, why: `Take away 1 and turn it upside down: 1 / (${num(E, 5)} − 1) = 1 / ${num(E - 1, 5)} = ${num(n)}.` },
          wrong: [
            miss(1 / E, "lost-the-one", "You forgot to take away the 1. For slow waves it is the 1 that makes the number large.", `1 / ${num(E, 5)} = ${num(1 / E)}`),
            miss(E - 1, "upside-down", "That is the bottom of the fraction. A large power of e means dear photons, so it must give few of them.", `${num(E, 5)} − 1 = ${num(E - 1, 5)}`),
            miss(1 / (E + 1), "upside-down", "The 1 is taken away, not added.", `1 / (${num(E, 5)} + 1) = ${num(1 / (E + 1))}`),
          ],
          typed: { unit: "photons", hint: "n = 1/(e^(h f/(k T)) − 1). Take away 1, then divide 1 by the rest." },
          solution: [`Planck's rule: n = 1 / (e^(h f/(k T)) − 1).`, `${num(E, 5)} − 1 = ${num(E - 1, 5)}.`, `1 / ${num(E - 1, 5)} = ${many(n, "photon")}, on average.`],
          sense: `Check it: n/(n + 1) = ${num(n)} / ${num(n + 1)} = ${num(n / (n + 1))}, and 1 / ${num(E, 5)} is the same.`,
          proof: () => countRungs(Math.log(E)),
        };
      }
      if (kind === 1) {
        const share = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8, 0.9, 0.95, 0.96, 0.98]), n = share / (1 - share);
        return {
          question: `In ${r.pick(["an iron oven", "a clay oven", "a hot closed box", "a furnace"])} there are, for every 100 atoms that are down, ${num(100 * share)} that are up. The step between the two is just the energy of one photon of a certain light. How many photons are in one state of this light, on average?`,
          right: { value: n, why: `In balance n/(n + 1) = ${num(share)}. So n = ${num(share)} / (1 − ${num(share)}) = ${num(n)}.` },
          wrong: [
            miss(share, "lost-the-one", "That is n/(n + 1), and not n. The atoms also give out light by themselves, and that is where the 1 comes from.", `${num(100 * share)} / 100 = ${num(share)}`),
            miss(1 / share, "upside-down", "The fraction stands on its head, and the 1 is missing. More atoms up must mean more light.", `100 / ${num(100 * share)} = ${num(1 / share)}`),
            miss((1 - share) / share, "upside-down", "That is 1/n. The two parts of the fraction changed places.", `(1 − ${num(share)}) / ${num(share)} = ${num((1 - share) / share)}`),
          ],
          typed: { unit: "photons", hint: "As many atoms go up as go down: N₁ n = N₂ (n + 1)." },
          solution: [`In balance as many atoms go up as go down: 100 × n = ${num(100 * share)} × (n + 1).`, `Take ${num(100 * share)} n away on both sides: ${num(100 - 100 * share)} × n = ${num(100 * share)}.`, `n = ${num(100 * share)} / ${num(100 - 100 * share)} = ${num(n)}.`],
          sense: "The nearer the two numbers of atoms, the more light there is.",
          proof: () => solve((m) => m / (m + 1) - share, 0, 1000),
        };
      }
      const z = r.pick([0.05, 0.1, 0.2, 0.3, 0.4, 0.5, 0.7, 1, 1.5, 2, 2.5, 3, 4, 5]), E = Math.exp(z), v = inState(z);
      return {
        question: `For ${who}, one photon costs ${inKT(z)}. How many photons are in that state, on average?`,
        right: { value: v, why: `e raised to ${num(z)} is ${num(E, 5)}. Take away 1 and turn it upside down: ${num(v)}.` },
        wrong: [
          miss(1 / z, "every-wave-kt", "That gives the wave the energy kT, as in the old theory. It is nearly right only for very cheap photons.", `kT / (${num(z)} kT) = ${num(1 / z)}`),
          miss(1 / E, "lost-the-one", "The 1 has to be taken away before you turn it upside down.", `1 / ${num(E, 5)} = ${num(1 / E)}`),
          miss(E - 1, "upside-down", "That is the bottom of the fraction. Turn it upside down.", `${num(E, 5)} − 1 = ${num(less1(E), 5)}`),
        ],
        typed: { unit: "photons", hint: `First e raised to ${num(z)}. Then take away 1 and divide 1 by the rest.` },
        solution: [`The price of a photon, measured in kT, is the number in the exponent: ${num(z)}.`, `e raised to ${num(z)} is ${num(E, 5)}, and ${num(E, 5)} − 1 = ${num(less1(E), 5)}.`, `n = 1 / ${num(less1(E), 5)} = ${num(v)}.`],
        sense: z < 0.5 ? "The photon is cheap, so there are several of them." : z > 2 ? "The photon costs much more than kT, so the state is empty most of the time." : "The photon costs about kT, so there is about one of them, now and then.",
        proof: () => countRungs(z),
      };
    }
    if (level === 2) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const z = r.pick([0.1, 0.2, 0.3, 0.5, 0.8, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8]), E = Math.exp(z), n = inState(z), v = z * n, asked = r.chance(0.5);
        if (asked) return {
          question: `In one state of light in ${r.pick(["a hot oven", "a furnace", "a cold box", "a star"])} a photon costs ${inKT(z)}. How much energy does the state hold on average, measured in kT?`,
          right: { value: v, why: `n = 1/(${num(E, 5)} − 1) = ${num(n, 4)} ${n === 1 ? "photon" : "photons"}, each of ${num(z)} kT. That is ${num(v)} kT.` },
          wrong: [
            miss(1, "every-wave-kt", "The old theory gives kT to every wave. That is nearly right only when a photon costs much less than kT.", "Every wave has kT"),
            miss(n, "stopped-early", "That is the number of photons. Each of them brings its own energy.", `1 / (${num(E, 5)} − 1) = ${num(n)}`),
            miss(z / E, "lost-the-one", "The 1 was not taken away, so the number of photons came out too small.", `${num(z)} / ${num(E, 5)} = ${num(z / E)}`),
          ],
          typed: { unit: "kT", hint: "First the number of photons. Then multiply by the energy of one." },
          solution: [`e raised to ${num(z)} is ${num(E, 5)}, so n = 1 / (${num(E, 5)} − 1) = ${num(n, 4)} photons.`, `Each photon has the energy ${num(z)} kT.`, `Together ${num(z)} × ${num(n, 4)} = ${num(v)} kT.`],
          sense: v > 0.85 ? "Nearly the kT of the old theory, since this photon is cheap." : "Less than kT, as it must be. The dearer the photon, the farther below.",
          proof: () => z * countRungs(z),
        };
        return {
          question: `The old theory gives each wave the energy kT. For a wave whose photons cost ${inKT(z)}, how many times too much is that?`,
          right: { value: 1 / v, why: `The wave holds ${num(z)} / (${num(E, 5)} − 1) = ${num(v, 4)} kT. The old theory says 1 kT, and 1 / ${num(v, 4)} = ${num(1 / v)}.` },
          wrong: [
            miss(E, "lost-the-one", "You divided kT by the power of e alone. The 1 has to be taken away from it, and each photon has its own price.", `e raised to ${num(z)} = ${num(E, 5)}`),
            miss(v, "upside-down", "That is the true energy in kT. The question asks how many times larger the old value is.", `${num(z)} / (${num(E, 5)} − 1) = ${num(v)}`),
            miss(E - 1, "stopped-early", "That compares kT with the number of photons. Each photon also has its own price.", `${num(E, 5)} − 1 = ${num(less1(E), 5)}`),
          ],
          typed: { unit: "times", hint: "Work out the true energy of the wave in kT, then compare 1 with it." },
          solution: [`Photons there: 1 / (${num(E, 5)} − 1) = ${num(n, 4)}.`, `Their energy: ${num(n, 4)} × ${num(z)} kT = ${num(v, 4)} kT.`, `The old theory says 1 kT. That is 1 / ${num(v, 4)} = ${num(1 / v)} times as much.`],
          sense: z < 0.6 ? "For cheap photons the old theory is nearly right." : "The dearer the photons, the worse the old theory gets, and quickly.",
          proof: () => 1 / (z * countRungs(z)),
        };
      }
      const [story, f, T] = r.pick([
        ["microwaves of 20 GHz in a box cooled with liquid helium to 4 K", 0.02, 4], ["the faint glow that fills all of space, at 2.73 K, measured at 160 GHz", 0.16, 2.73], ["the faint glow that fills all of space, at 2.73 K, measured at 30 GHz", 0.03, 2.73], ["the faint glow that fills all of space, at 2.73 K, measured at 60 GHz", 0.06, 2.73],
        ["infrared of 30 × 10¹² per second from a wall at 295 K", 30, 295], ["infrared of 28 × 10¹² per second from your skin at 306 K", 28, 306], ["slow infrared of 5 × 10¹² per second in a room at 293 K", 5, 293],
        ["red light of 430 × 10¹² per second from an oven at 1,300 K", 430, 1300], ["infrared of 100 × 10¹² per second in an oven at 500 K", 100, 500], ["green light of 550 × 10¹² per second from the surface of the Sun at 5,800 K", 550, 5800], ["violet light of 750 × 10¹² per second from the surface of the Sun at 5,800 K", 750, 5800], ["infrared of 200 × 10¹² per second from the filament of a bulb at 2,800 K", 200, 2800], ["yellow light of 510 × 10¹² per second from a candle flame at 1,800 K", 510, 1800],
        ["microwaves of 6 GHz in a chip cooled to 0.1 K", 0.006, 0.1], ["microwaves of 5 GHz in a chip cooled to 0.3 K", 0.005, 0.3], ["microwaves of 10 GHz in a chip cooled to 0.2 K", 0.01, 0.2], ["radio waves of 1.4 GHz in a receiver at 20 K", 0.0014, 20], ["slow infrared of 2 × 10¹² per second in liquid nitrogen at 77 K", 2, 77],
      ] as const);
      const price = PLANCK * f * THz, heat = BOLTZMANN * T, z = price / heat, E = Math.exp(z), n = inState(z);
      return {
        question: `Take ${story}. How many photons are in one state of this light, on average? (h = 6.626 × 10⁻³⁴ J·s, k = 1.381 × 10⁻²³ J/K.)`,
        right: { value: n, why: `h f = ${num(price, 4)} J and k T = ${num(heat, 4)} J, so a photon costs ${num(z, 4)} kT. Then n = 1/(e^${num(z, 4)} − 1) = ${num(n)}.` },
        wrong: [
          miss(1 / z, "every-wave-kt", "That gives the wave the energy kT. The old theory holds only when a photon costs much less than kT.", `kT / (h f) = ${num(1 / z)}`),
          miss(1 / E, "lost-the-one", "The 1 has to be taken away from the power of e.", `1 / e^${num(z, 4)} = ${num(1 / E)}`),
          miss(inState(1 / z), "upside-down", "The exponent stands on its head. It is the price of a photon divided by the heat share.", `(k T)/(h f) = ${num(1 / z)}`, `1/(e^${num(1 / z)} − 1) = ${num(inState(1 / z))}`),
          miss(z, "stopped-early", "That is the price of a photon in kT. It goes into the exponent.", `h f/(k T) = ${num(z)}`),
        ].filter((w) => w.value < 1e9 && w.value > 1e-15),
        typed: { unit: "photons", hint: `First h f, then k T, both in joules. Their ratio goes into the exponent.${z > 3 ? " Keep four digits there, for the power of e feels every one of them." : ""}` },
        solution: [`One photon: h f = 6.626 × 10⁻³⁴ × ${num(f * THz)} = ${num(price, 4)} J.`, `The heat share: k T = 1.381 × 10⁻²³ × ${num(T)} = ${num(heat, 4)} J.`, `The photon costs ${num(price, 4)} / ${under(heat, 4)} = ${num(z, 4)} kT.`, `n = 1 / (e^${num(z, 4)} − 1) = ${num(n)}.`],
        sense: n > 5 ? "The photon is cheap for this temperature, so there are many. Radio engineers can treat such waves as smooth." : n > 1 ? "The photon costs less than kT, so on average there is more than one." : n > 0.05 ? "Often the state is empty, and now and then it holds a photon." : "The state is empty nearly always. That such light is still bright comes from the huge number of states.",
        proof: () => countRungs(z),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const f = r.pick([20, 30, 50, 100, 200, 400, 500, 600]), n = r.pick([0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1]), price = PLANCK * f * THz, ln = Math.log(1 + 1 / n), T = price / (BOLTZMANN * ln);
      if (T < 200 || T > 9000) return null;
      return {
        question: `${T > 3000 ? r.pick(["Somebody measures the light at the surface of a star.", "The hot gas in an electric arc is measured by its light."]) : T > 500 ? r.pick(["A physicist measures the glow of a closed oven.", "A probe looks into a furnace through a small hole."]) : T > 330 ? r.pick(["A camera for infrared looks at a hot plate.", "The glow of a hot engine is measured."]) : T > 240 ? r.pick(["A camera for infrared looks at a wall.", "A satellite measures the glow of the ground below it."]) : r.pick(["A space probe measures the glow of the ground on Mars at night.", "A camera for infrared looks into a deep freezer in a laboratory."])} At the frequency ${num(f)} × 10¹² per second there ${n === 1 ? "is 1 photon" : `are ${num(n)} photons`} in each state, on average. What is the temperature? (h/k = 4.80 × 10⁻¹¹ K·s.)`,
        right: { value: T, why: `The power of e is 1 + 1/n = ${num(1 + 1 / n)}, so h f/(k T) is ln ${num(1 + 1 / n)} = ${num(ln)}. And T = h f/k divided by that: ${num(price / BOLTZMANN)} / ${num(ln)} = ${num(T)} K.` },
        wrong: [
          miss((price / BOLTZMANN) * n, "every-wave-kt", "You set n h f equal to kT, as in the old theory. That is right only when there are many photons in a state.", `${num(n)} × ${num(price / BOLTZMANN)} = ${num((price / BOLTZMANN) * n)} K`),
          miss(price / BOLTZMANN, "stopped-early", "That is the price of one photon, turned into a temperature. It would be right if h f were just kT.", `4.80 × 10⁻¹¹ × ${num(f * THz)} = ${num(price / BOLTZMANN)} K`),
          ...(n < 1 ? [miss(price / BOLTZMANN / Math.log(1 / n), "lost-the-one", "The power of e is 1 + 1/n. The 1 was left out.", `ln ${num(1 / n)} = ${num(Math.log(1 / n))}`, `${num(price / BOLTZMANN)} / ${num(Math.log(1 / n))} = ${num(price / BOLTZMANN / Math.log(1 / n))} K`)] : []),
          miss((price / BOLTZMANN) * ln, "upside-down", "You multiplied. But a dear photon in small numbers means a low temperature.", `${num(price / BOLTZMANN)} × ${num(ln)} = ${num((price / BOLTZMANN) * ln)} K`),
        ],
        typed: { unit: "K", hint: "Turn the formula around: e^(h f/(k T)) = 1 + 1/n. Then take the natural logarithm." },
        solution: [`From n = 1/(e^(h f/(k T)) − 1) comes e^(h f/(k T)) = 1 + 1/n = 1 + ${num(1 / n)} = ${num(1 + 1 / n)}.`, `The exponent is the natural logarithm of that: h f/(k T) = ${num(ln)}.`, `h f/k = 4.80 × 10⁻¹¹ × ${num(f * THz)} = ${num(price / BOLTZMANN)} K.`, `T = ${num(price / BOLTZMANN)} / ${num(ln)} = ${num(T)} K.`],
        sense: "This is how one reads the temperature of a star or a furnace without touching it.",
        proof: () => solve((t) => countRungs(price / (BOLTZMANN * t)) - n, 50, 20000),
      };
    }
    if (kind === 1) {
      const z = r.pick([0.2, 0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 3.5, 4]), k = r.pick([2, 3]), E = Math.exp(z), F = Math.exp(k * z), v = (k ** 3 * (E - 1)) / (F - 1);
      return {
        question: `In an oven a photon of the frequency f costs ${inKT(z)}. Compare the brightness of the glow at ${k === 2 ? "twice" : "three times"} this frequency with that at f. How many times as bright is it there, in strips of equal width?`,
        right: { value: v, why: `States and price together grow by ${k}³ = ${k ** 3}. The number of photons falls from 1/(${num(E, 5)} − 1) to 1/(${num(F, 5)} − 1). Together that is ${num(v)}.` },
        wrong: [
          miss((k * k * (E - 1)) / (F - 1), "some-of-the-parts", `There are ${k * k} times as many states. But each photon also carries ${k} times the energy.`, `${k * k} × ${num((E - 1) / (F - 1))} = ${num((k * k * (E - 1)) / (F - 1))}`),
          miss((E - 1) / (F - 1), "some-of-the-parts", "That compares the photons in one state. There are more states there, and each photon has more energy.", `${num(less1(E), 5)} / ${num(less1(F), 5)} = ${num((E - 1) / (F - 1))}`),
          miss(k * k, "every-wave-kt", "With kT for every wave only the number of states would count. But dear photons are rare.", `${k}² = ${k * k}`),
          miss(k ** 3 / Math.exp((k - 1) * z), "lost-the-one", "The 1 was not taken away from the powers of e.", `${k ** 3} × ${num(E, 5)} / ${num(F, 5)} = ${num(k ** 3 / Math.exp((k - 1) * z))}`),
        ],
        typed: { unit: "times", hint: "Three things change: the number of states with f², the energy of a photon with f, and the number of photons in a state." },
        solution: [
          `States in a strip go with f²: ${k * k} times as many.`,
          `Each photon costs ${k} times as much: now ${num(k * z)} kT.`,
          `Photons in a state: before, 1/(${num(E, 5)} − 1) = ${num(inState(z))}. Now, 1/(${num(F, 5)} − 1) = ${num(inState(k * z))}. That is ${num((E - 1) / (F - 1))} times as many.`,
          `Together ${k * k} × ${k} × ${num((E - 1) / (F - 1))} = ${num(v)}.`,
        ],
        sense: v > 1 ? "Brighter, so the peak of the glow lies above f." : "Darker, although there are more states. The photons have become too dear.",
        proof: () => (k * k * k * countRungs(k * z)) / countRungs(z),
      };
    }
    const f = r.pick([430, 460, 500, 550, 600, 650, 700]) * THz, wide = r.pick([1, 2, 5, 10]) * 1e9, side = r.pick([1, 2, 5, 10]), T = r.pick([0, 0, 2000, 2400, 2800, 3000, 3200]), V = (side / 100) ** 3;
    const states = (8 * Math.PI * f * f * wide * V) / LIGHT ** 3, z = (PLANCK * f) / (BOLTZMANN * (T || 1)), n = T ? inState(z) : 1, all = states * n, power = all < 1e4 ? 0 : 3 * Math.floor(Math.log10(all) / 3), v = all / 10 ** power, inU = (x: number) => num(x / 10 ** power), ofU = power ? `10${raised(power)} ` : "", say = (x: number) => (power ? `${inU(x)} × 10${raised(power)}` : num(x));
    const box = `a box with sides of ${side} cm`, ask = power ? ` Answer in units of 10${raised(power)}.` : "";
    return {
      question: T ? `${capital(box)} has walls at ${num(T)} K. How many photons are there in it with frequencies in a strip ${num(wide)} per second wide at ${num(f)} per second? (h/k = 4.80 × 10⁻¹¹ K·s, c = 2.998 × 10⁸ m/s.)${ask}` : `How many states of light are there in ${box}, in a strip of frequency ${num(wide)} per second wide at ${num(f)} per second? (c = 2.998 × 10⁸ m/s.)${ask}`,
      right: { value: v, why: `The strip holds 8π f² Δf/c³ states in a cubic meter, and ${T ? num(states) : say(states)} in this box.${T ? ` Each holds 1/(e^${num(z, 4)} − 1) = ${many(n, "photon")} on average, together ${say(all)}.` : ""}` },
      wrong: [
        miss(v / 2, "forgot-two-spins", "Light can shake in two directions, and each is a state of its own. That doubles the count.", `4π f² Δf/c³ × ${num(V)} m³ = ${num(states / 2)}${T ? " states" : ""}`),
        ...(T ? [miss(states / 10 ** power, "stopped-early", "That is the number of states. How many photons sit in each?", `8π f² Δf/c³ × ${num(V)} m³ = ${num(states)}`), miss(states / z / 10 ** power, "every-wave-kt", "You gave every state the energy kT. For visible light one photon costs much more than that.", `${num(states)} × kT/(h f) = ${num(states / z)}`)] : [miss(states / V / 10 ** power, "stopped-early", `That is the number in a whole cubic meter. The box has only ${num(V)} of that.`, `8π f² Δf/c³ = ${num(states / V)}`), miss((states * f) / (3 * wide) / 10 ** power, "some-of-the-parts", "Those are all the states up to this frequency. The strip holds only a thin skin of them.", `(8π/3) f³/c³ × ${num(V)} m³ = ${num((states * f) / (3 * wide))}`)]),
      ],
      typed: { unit: `${power ? `× ${ofU}` : ""}${T ? "photons" : "states"}`, hint: T ? "First the number of states, 8π f² Δf/c³ times the volume. Then the average number of photons in one. Keep four digits in the exponent." : "In each cubic meter there are 8π f² Δf/c³. Then the volume of the box." },
      solution: [
        `In a cubic meter: 8π f² Δf/c³ = 8π × (${num(f)})² × ${num(wide)} / (2.998 × 10⁸)³ = ${num(states / V)} states.`,
        `The box has ${num(side / 100)}³ = ${num(V)} m³, so it holds ${T ? num(states) : say(states)} states of this color.`,
        ...(T ? [`One photon costs h f/(k T) = 4.80 × 10⁻¹¹ × ${num(f)} / ${num(T)} = ${num(z, 4)} kT, so a state holds 1/(e^${num(z, 4)} − 1) = ${many(n, "photon")}.`, `Together ${num(states)} × ${num(n)} = ${say(all)} photons.`] : ["The 8π contains the 2 for the two ways in which light can shake."]),
      ],
      sense: T ? "Nearly every state is empty, and still there is light, because there are so many states." : "Hundreds of millions of states and more, in a strip so narrow that no eye could tell its ends apart. That is why a lamp never fills any one of them.",
      proof: () => { const L = side / 100, ball = (R: number) => (4 * Math.PI * R ** 3) / 3, R1 = (2 * L * f) / LIGHT, dR = (2 * L * wide) / LIGHT; const dots = (2 * (ball(R1 * 1.001) - ball(R1 * 0.999))) / 8 / ((0.002 * R1) / dR); return (dots * (T ? countRungs(z) : 1)) / 10 ** power; },
    };
  },
};

/** The speed a stone must have, found from its own energy and momentum before and after, at a slant if need be. */
const speedToPay = (energy: number, p: number, slant = 0, mass = (1e5 * p * p) / energy) =>
  solve((v) => { const along = mass * v - p * Math.cos(slant), across = p * Math.sin(slant); return (mass * v * v) / 2 - (along * along + across * across) / (2 * mass) - energy; }, 0, (100 * energy) / p);

const noRubbing: Idea = {
  id: "no-rubbing", name: "When a slow flow cannot rub",
  spot: "Something moves through a liquid or a cold gas in which many atoms share one state. You are given the energy and the momentum of what it could stir up, and asked for a speed.",
  teach: [
    "Think of a strange shop. Things have a price, and they have a weight. You may only pay a fixed amount for each kilogram, say 10 dollars. A thing of 2 kg that costs 15 dollars is yours. A thing of 1 kg that costs 60 is not, however rich you are. All that counts is price per kilogram.",
    "A stone in a liquid shops like that. To make a ripple it must hand over the energy ε and the momentum p, both at once. When a heavy stone with the speed V gives away the momentum p, it loses the energy V p. So the speed is what it pays for each unit of momentum. At 10 m/s it pays 10 joules for each kg·m/s.",
    "Now go through the shelves and look at ε divided by p for each thing. If the smallest of these ratios is 59 m/s, a stone with 10 m/s can buy nothing at all. It loses no energy, and that means no friction.",
    "If the atoms do not push each other, there is something cheap on the shelf: a single atom, nudged gently. It costs p²/(2m), so its ratio is p/(2m), as small as you like. Then no speed is slow enough. The push between the atoms makes the nudge into a sound, with one fixed ratio, the speed of sound.",
  ],
  plan: [
    "List what can be stirred up, each with its energy ε and its momentum p.",
    "Divide ε by p for each. That is the speed at which a heavy thing can just make it.",
    "The smallest ratio is the limit. Below it nothing can be made, and there is no friction.",
    "Is it a free atom? Then ε = p²/(2m), and the ratio goes down to zero for gentle kicks.",
  ],
  say: {
    ask: "All the atoms of a very cold gas share one state. Is that enough to make it flow without friction?",
    points: ["Friction means that something is stirred up", "It must carry off energy and momentum in a certain ratio", "Free atoms can be nudged at almost no cost", "Only when atoms push each other does every small kick become sound, which costs too much for a slow flow"],
    model: "No, the crowd is only half of it. Friction means that the flow stirs something up and pays for it, with energy and with momentum, in just the ratio that the thing asks for. If the atoms do not push each other, a single atom can be nudged very gently, and that costs almost nothing. So even the slowest stone loses speed. If they do push each other, a nudge becomes a sound wave, and a stone slower than sound cannot pay for it. Then the flow is free.",
  },
  step: "Going deeper: the smallest of all",
  before: { lesson: "momentum", what: "momentum is conserved, and the energy of motion is p²/(2m)" },
  make: (r, level): Made | null => {
    const thing = r.pick(["pebble", "steel ball", "wire", "stone", "glass bead", "lead ball"]);
    if (level === 1) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [what, e10, energies, p10, kicks, mass] = r.pick([["A lump of motion in very cold helium", -22, [0.95, 1, 1.05, 1.1, 1.15, 1.2, 1.25], -24, [1.9, 2, 2.1, 2.2, 2.3], 0], ["A ripple in a cloud of cold rubidium atoms", -31, [1.5, 2, 2.5, 3, 4, 5], -28, [0.8, 1, 1.25, 1.5, 2], 1.443e-25], ["A ripple in a cloud of cold sodium atoms", -31, [3, 4, 5, 6, 8], -28, [0.6, 0.8, 1, 1.2, 1.6], 3.818e-26]] as const);
        const a = r.pick(energies), b = r.pick(kicks), e = a * 10 ** e10, p = b * 10 ** p10, cold = e10 < -25, unit = cold ? "mm/s" : "m/s", k = cold ? 1000 : 1, v = (k * e) / p, plain = cold ? ` = ${num(e / p)} m/s` : "";
        // Atoms that push each other make a ripple dearer than a free atom with the same momentum, never cheaper.
        if (mass && e < (1.1 * p * p) / (2 * mass)) return null;
        return {
          question: `${what} has the energy ${num(e)} J and the momentum ${num(p)} kg·m/s. How fast must a ${thing} move at least to stir it up?${cold ? " Answer in millimeters a second." : ""}`,
          right: { value: v, why: `Giving away the momentum p costs the ${thing} the energy V p. That must be ε, so V = ε/p = ${num(v)} ${unit}.` },
          wrong: [
            miss(p / e, "upside-down", "The fraction stands on its head. Something that costs more energy needs a faster stone, not a slower one.", `p/ε = ${num(p)} / ${under(e)} = ${num(p / e)}`),
            miss(2 * v, "upside-down", "That is the rule for a free atom, turned around. Here the energy and the momentum are given, and V p must pay for ε.", `2 ε/p = ${num(2 * v)} ${unit}`),
            miss(v / 2, "upside-down", "The ½ belongs to a single free atom. The loss of a heavy stone is V p, without a ½.", `½ × ${num(v)} = ${num(v / 2)} ${unit}`),
          ],
          typed: { unit, hint: "When something heavy with the speed V gives away the momentum p, it loses the energy V p." },
          solution: [`It must hand over ${num(p)} kg·m/s and ${num(e)} J at the same time.`, "Something heavy that gives away p loses the energy V p. This must pay for ε.", `V = ε/p = ${num(e)} / ${under(p)}${plain} = ${num(v)} ${unit}.`],
          sense: !cold ? "A slower one glides past and leaves no trace." : "Millimeters in a second. Such clouds are so cold and thin that even this is fast.",
          proof: () => k * speedToPay(e, p),
        };
      }
      if (kind === 1) {
        const cold = r.chance(0.5), c = cold ? r.pick([1.5, 2, 2.4, 3, 4, 5]) : r.pick([238, 238, 250, 270, 300, 330, 360]), L = cold ? r.pick([2, 3, 4, 5, 6, 8, 10]) : r.pick([5, 10, 20, 50, 100, 200]), f = round((c * (cold ? 1e3 : 1e9)) / L, 4), unit = cold ? "mm/s" : "m/s", small = cold ? "micrometers" : "nanometers";
        return {
          question: `${cold ? "In a cloud of very cold atoms" : c === 238 ? "In very cold helium" : "In very cold helium under pressure"} a sound has the wavelength ${L} ${small} and the frequency ${num(f, 4)} per second. How fast must a ${thing} be to make such a lump of sound?${cold ? " Answer in millimeters a second." : ""}`,
          right: { value: c, why: `The energy is h f and the momentum h/λ. In the ratio h drops out: V = f λ = ${num(c)} ${unit}, the speed of the sound.` },
          wrong: [
            miss(c / 2, "upside-down", "The ½ belongs to free atoms. For sound, energy and momentum grow alike.", `½ × ${num(c)} = ${num(c / 2)} ${unit}`),
            miss(f * L, "stopped-early", `That is the distance in ${small} for each second. It still has to be turned into ${cold ? "millimeters" : "meters"}.`, `${num(f, 4)} × ${L} = ${num(f * L)}`),
            miss(0, "crowd-is-enough", "A crowd in one state does not make sound free, and it does not make it impossible either. There is a price, ε/p, and a stone that is fast enough can pay it.", "The crowd lets everything pass."),
          ],
          typed: { unit, hint: "The energy of a lump of sound is h f, its momentum is h/λ. What is left when you divide?" },
          solution: ["A lump of sound has the energy h f and the momentum h/λ.", "Divide: h f ÷ (h/λ) = f λ. Planck's constant drops out.", `f λ = ${num(f, 4)} × ${L} ${small} = ${num(f * L)} ${small} a second, and that is ${num(c)} ${unit}. It is the speed of the sound itself.`],
          sense: "The same holds for every other wavelength. So a stone slower than sound can make no sound at all.",
          proof: () => { const meters = L * (cold ? 1e-6 : 1e-9); return (cold ? 1000 : 1) * speedToPay(PLANCK * f, PLANCK / meters); },
        };
      }
      const V = r.pick([5, 10, 15, 20, 25, 30, 40, 50]), k = r.pick([1, 1.5, 2, 2.5, 3]), v = (V * k) / 10, atom = (k * k) / (2 * 0.6646);
      return {
        question: `A ${thing} moves through very cold helium at ${V} m/s and gives away the momentum ${num(k)} × 10⁻²⁴ kg·m/s, straight ahead. It is much heavier than an atom. How much energy does it lose by that, in units of 10⁻²³ J?`.replace("1 × 10⁻²⁴", "10⁻²⁴"),
        right: { value: v, why: `A heavy thing that gives away p loses V p: ${V} × ${num(k)} × 10⁻²⁴ J, and that is ${num(v)} × 10⁻²³ J.` },
        wrong: [
          miss(v / 2, "upside-down", "½ m v² is all the energy of a moving thing. The loss from a small change of momentum is V p, without a ½.", `½ × ${V} × ${num(k)} × 10⁻²⁴ = ${num(v / 2)} × 10⁻²³`),
          miss(atom * 10, "upside-down", "That is what a single helium atom would gain from this kick, with its own small mass in the ½. Here you want what the heavy thing loses.", `p²/(2m) = ${num(atom * 10)} × 10⁻²³ J`),
          miss(v * 10, "stopped-early", "Watch the unit. The question counts in 10⁻²³ J, and that is ten times as much as 10⁻²⁴ J.", `${V} × ${num(k)} = ${num(v * 10)}`),
        ],
        typed: { unit: "× 10⁻²³ J", hint: "Its energy is (momentum)²/(2M). What happens to that when the momentum falls a little? For something heavy only V p is left." },
        solution: ["The energy of motion is (M V)²/(2M). After giving away p it is (M V − p)²/(2M).", "The difference is V p − p²/(2M), and for something heavy the last part is as good as nothing.", `V p = ${V} × ${num(k)} × 10⁻²⁴ = ${num(v * 10)} × 10⁻²⁴ J, or ${num(v)} × 10⁻²³ J.`],
        sense: k === 2 && V < 55 ? "The cheapest lump with about this momentum costs 11.9 × 10⁻²³ J. So at this speed it cannot be paid." : "If nothing in the helium costs just this much with this momentum, nothing can be handed over.",
        proof: () => { const M = 1e12; let lost = 0; for (let i = 0, now = V; i < 100; i++) { lost += (now * k) / 100; now -= k / 100 / M; } return lost / 10; },
      };
    }
    if (level === 2) {
      const kind = r.int(0, 1);
      if (kind === 0) {
        const [atom, m, speeds] = r.pick([["helium-4", 6.646e-27, [2, 4, 6, 8, 10, 12, 20]], ["rubidium-87", 1.443e-25, [2, 4, 6, 10, 20]], ["sodium-23", 3.818e-26, [4, 6, 10, 20, 50]]] as const), u = r.pick(speeds), cold = atom !== "helium-4", unit = cold ? "mm/s" : "m/s", k = cold ? 1000 : 1, p = (m * u) / k, askSpeed = r.chance(0.5), inMm = cold ? " Answer in millimeters a second." : "";
        if (askSpeed) return {
          question: `Think of a cold cloud of ${atom} atoms that do not push each other. A heavy ${thing} is to knock out a single atom with the momentum ${num(p)} kg·m/s, straight ahead. An atom has the mass ${num(m)} kg. How fast must the ${thing} be?${inMm}`,
          right: { value: u / 2, why: `ε = p²/(2m), so ε/p = p/(2m) = ${num(p)} / (2 × ${num(m)}) = ${num(u / 2)} ${unit}.` },
          wrong: [
            miss(u, "upside-down", "That is the speed of the atom after the kick. The energy has a ½ in it, and so the stone needs only half of that.", `p/m = ${num(u)} ${unit}`),
            miss(0, "cheapest-energy", "Any speed is enough to knock out some atom, as gently as you like. But this one carries a certain momentum, and that has its price.", "As slow as you like"),
            miss(2 * u, "upside-down", "The 2 went to the wrong place. It stands below the line.", `2 p/m = ${num(2 * u)} ${unit}`),
          ],
          typed: { unit, hint: "The free atom has the energy p²/(2m). Divide by p." },
          solution: [`The atom flies off with the energy p²/(2m) and the momentum p.`, "The stone pays V p, so V = ε/p = p/(2m).", `${num(p)} / (2 × ${num(m)}) = ${num(u / 2)} ${unit}.`],
          sense: "Half the kick needs half the speed, and so on down to nothing. So no stone is too slow to knock out something.",
          proof: () => k * speedToPay((p * p) / (2 * m), p),
        };
        const V = u;
        return {
          question: `A heavy ${thing} moves at ${num(V)} ${unit} through a cold cloud of ${atom} atoms that rest and do not push each other. With what speed can it knock an atom away, straight ahead?`,
          right: { value: 2 * V, why: `V = p/(2m), and p/m is the speed of the atom. So the atom gets 2 V = ${num(2 * V)} ${unit}.` },
          wrong: [
            miss(V, "cheapest-energy", `Then the atom would have the energy ½ p V, and the ${thing} loses V p. Half of it would be left over with nowhere to go. Only an atom that is twice as fast takes all of it.`, `The same speed: ${num(V)} ${unit}`),
            miss(V / 2, "upside-down", "You turned it around. The stone is half as fast as the atom it knocks away.", `${num(V)} / 2 = ${num(V / 2)} ${unit}`),
            miss(0, "crowd-is-enough", "Sharing one state does not protect the atoms, if they do not push each other. A single atom can always be knocked out.", "Nothing can be stirred up."),
          ],
          typed: { unit, hint: "For a free atom ε = p²/(2m). The stone pays V p. What is p/m?" },
          solution: ["What the stone pays is V p, and what the atom gets is p²/(2m).", "Set them equal and divide by p: V = p/(2m).", `p/m is the speed of the atom, so it is 2 V = ${num(2 * V)} ${unit}.`],
          sense: "Watch it from the stone. The atom comes in with V and bounces back with V. Seen from the cloud that is 2 V.",
          proof: () => { const M = 1e6; return (2 * M * V) / (M + 1); },
        };
      }
      const c = r.pick([220, 230, 238, 250, 260]), pS = r.pick([0.2, 0.3, 0.4, 0.5]) * 1e-24, pR = r.pick([1.9, 2, 2.1, 2.2]) * 1e-24, eR = r.pick([0.9, 1, 1.1, 1.2, 1.3]) * 1e-22, pX = r.pick([1, 1.2, 1.4]) * 1e-24, eX = r.pick([1.7, 1.8, 1.9]) * 1e-22, eS = round(c * pS, 3), v = eR / pR;
      // The trap needs the sound to be the cheapest in energy, though not for each unit of momentum.
      if (eS > 0.92 * eR) return null;
      const lumps = r.shuffle([[eS, pS], [eR, pR], [eX, pX]]), name = (e: number) => "ABC"[lumps.findIndex((l) => l[0] === e)];
      return {
        question: `In a very cold liquid three kinds of lumps can be stirred up. ${lumps.map(([e, p], n) => `${"ABC"[n]}: energy ${num(e)} J, momentum ${num(p)} kg·m/s.`).join(" ")} How fast may a ${thing} move at most without stirring up any of them?`,
        right: { value: v, why: `The ratios ε/p are ${lumps.map(([e, p]) => num(e / p)).join(", ").replace(/, ([^,]*)$/, " and $1")} m/s. The smallest decides: ${num(v)} m/s.` },
        wrong: [
          miss(eS / pS, "cheapest-energy", `${name(eS)} costs the least energy, but it also carries little momentum. The stone pays by momentum, so the ratio counts.`, `${num(eS)} / ${under(pS)} = ${num(eS / pS)} m/s`),
          miss(eX / pX, "upside-down", `That is a larger ratio than ${name(eR)} has. Before the stone gets that fast, it can already make ${name(eR)}.`, `${num(eX)} / ${under(pX)} = ${num(eX / pX)} m/s`),
          miss((eS / pS + v + eX / pX) / 3, "some-of-the-parts", "An average does not help. As soon as one kind can be made, there is friction.", `(${lumps.map(([e, p]) => num(e / p)).join(" + ")}) / 3 = ${num((eS / pS + v + eX / pX) / 3)} m/s`),
        ],
        typed: { unit: "m/s", hint: "Work out ε/p for each of the three. Which one can be made first when the speed grows?" },
        solution: [...lumps.map(([e, p], n) => `${"ABC"[n]}: ${num(e)} / ${under(p)} = ${num(e / p)} m/s.`), `Below the smallest of these, ${num(v)} m/s, none can be made. So there is no friction.`],
        sense: "In real helium it is the same. Sound asks for 238 m/s and a roton only for 59 m/s, so the roton sets the limit.",
        proof: () => { let speed = 0; while (!lumps.some(([e, p]) => speed * p >= e)) speed += 0.01; return speed; },
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const limit = r.pick([46, 50, 55, 59]), angle = r.pick([20, 25, 30, 35, 40, 45, 50, 60, 70]), V = limit / Math.cos((angle * Math.PI) / 180), back = r.chance(0.5), shown = round(V, 4);
      if (back) return {
        question: `In very cold helium the cheapest lump has ε/p = ${limit} m/s. A heavy ${thing} flies through it at ${num(shown)} m/s and makes such lumps. At what angle to its path do they fly off?`,
        right: { value: angle, why: `Only the part of p along the path brings in energy: V p cos θ = ε. So cos θ = ${limit} / ${num(shown)} = ${num(limit / shown)}, and θ is ${angle}°.` },
        wrong: [
          miss((Math.asin(limit / shown) * 180) / Math.PI, "upside-down", "You took the sine. The part of an arrow along the path goes with the cosine of the angle.", `sin θ = ${num(limit / shown)}`, `θ = ${num((Math.asin(limit / shown) * 180) / Math.PI)}°`),
          miss((Math.atan(limit / shown) * 180) / Math.PI, "upside-down", "You took the tangent. But V p cos θ must pay for ε, so the ratio is a cosine.", `tan θ = ${num(limit / shown)}`, `θ = ${num((Math.atan(limit / shown) * 180) / Math.PI)}°`),
          miss(0, "some-of-the-parts", `Straight ahead is right only at ${limit} m/s. A faster one would pay too much, so the lump must go off at a slant.`, "Straight ahead"),
        ],
        typed: { unit: "degrees", hint: "Which part of the momentum p counts for the energy that the moving thing loses?" },
        solution: ["If the lump flies off at the angle θ, only the part p cos θ lies along the path.", "Only that part takes energy from something heavy: it loses V p cos θ, and this must be ε.", `cos θ = (ε/p)/V = ${limit} / ${num(shown)} = ${num(limit / shown)}.`, `So θ = ${angle}°.`],
        sense: "The faster it flies, the farther to the side the lumps go. A jet that is faster than sound sends its sound off to the side by the same rule.",
        proof: () => { let a = 0; while (speedToPay(limit * 1e-24, 1e-24, (a * Math.PI) / 180) < shown) a += 0.05; return a; },
      };
      return {
        question: `In very cold helium the cheapest lump has ε/p = ${limit} m/s. A heavy ${thing} is to make such a lump that flies off at ${angle}° to its path. How fast must it move?`,
        right: { value: V, why: `Only p cos ${angle}° lies along the path, so V = ${limit} / cos ${angle}° = ${limit} / ${num(Math.cos((angle * Math.PI) / 180))} = ${num(V)} m/s.` },
        wrong: [
          miss(limit, "some-of-the-parts", "That is enough only for a lump that flies straight ahead. At a slant a part of p brings in no energy.", `ε/p = ${limit} m/s`),
          miss(limit * Math.cos((angle * Math.PI) / 180), "upside-down", "At a slant it is harder to pay, so it must be faster. Divide by the cosine.", `${limit} × ${num(Math.cos((angle * Math.PI) / 180))} = ${num(limit * Math.cos((angle * Math.PI) / 180))} m/s`),
          miss(limit / Math.sin((angle * Math.PI) / 180), "upside-down", "You took the part across the path. That part takes no energy from something heavy.", `${limit} / sin ${angle}° = ${num(limit / Math.sin((angle * Math.PI) / 180))} m/s`),
        ],
        typed: { unit: "m/s", hint: "How much of the momentum p lies along the path? Only that part costs the moving thing energy." },
        solution: [`At ${angle}° only p cos ${angle}° lies along the path.`, `Something heavy that gives it away loses V p cos ${angle}°. The part across the path changes its direction a little and costs it nothing.`, `This must pay for ε: V = (ε/p) / cos ${angle}° = ${limit} / ${num(Math.cos((angle * Math.PI) / 180))} = ${num(V)} m/s.`],
        sense: `More than ${limit}, as it must be. Straight ahead is the cheapest way.`,
        proof: () => speedToPay(limit * 1e-24, 1e-24, (angle * Math.PI) / 180),
      };
    }
    if (kind === 1) {
      const [who, M] = r.pick([["a xenon atom", 2.18e-25], ["a rubidium atom", 1.443e-25], ["a potassium atom", 6.49e-26], ["a silver atom", 1.79e-25], ["a cesium atom", 2.207e-25], ["a water molecule", 2.99e-26]] as const), e = r.pick([1, 1.1, 1.19, 1.3]) * 1e-22, p = r.pick([1.9, 2.02, 2.1, 2.2]) * 1e-24, plain = e / p, extra = p / (2 * M), v = plain + extra;
      if (extra / plain < 0.09) return null;
      return {
        question: `This time ${who} flies through very cold helium. Its mass is ${num(M)} kg, only about ${num(M / 6.646e-27, 2)} times that of a helium atom. How fast must it be to make a lump with the energy ${num(e)} J and the momentum ${num(p)} kg·m/s, straight ahead?`,
        right: { value: v, why: `Giving away p, it loses V p − p²/(2M). That must be ε, so V = ε/p + p/(2M) = ${num(plain)} + ${num(extra)} = ${num(v)} m/s.` },
        wrong: [
          miss(plain, "some-of-the-parts", "That holds for something heavy. This one is light, so the part p²/(2M) does not vanish.", `ε/p = ${num(plain)} m/s`),
          miss(plain - extra, "upside-down", "The second part has the wrong sign. A light thing loses less energy for the same momentum, so it must be faster.", `${num(plain)} − ${num(extra)} = ${num(plain - extra)} m/s`),
          miss(plain + 2 * extra, "upside-down", "The ½ was lost. The energy of motion is the momentum squared divided by twice the mass.", `${num(plain)} + ${num(2 * extra)} = ${num(plain + 2 * extra)} m/s`),
        ],
        typed: { unit: "m/s", hint: "Write down its energy before and after: (M V)²/(2M) and (M V − p)²/(2M). Now keep the last part." },
        solution: [`Before: (M V)²/(2M). After: (M V − p)²/(2M).`, "The loss is V p − p²/(2M). For a stone the last part would not matter, here it does.", "Set it equal to ε and divide by p: V = ε/p + p/(2M).", `ε/p = ${num(plain)} m/s, and p/(2M) = ${num(p)} / (2 × ${num(M)}) = ${num(extra)} m/s.`, `Together ${num(v)} m/s.`],
        sense: "A light thing has to be faster than a stone. With a growing mass the second part shrinks to nothing.",
        proof: () => speedToPay(e, p, 0, M),
      };
    }
    const [half, c, whole] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 6, 10], [6, 8, 10], [1.5, 2, 2.5], [2, 1.5, 2.5], [2.4, 3.2, 4], [3.2, 2.4, 4], [1.2, 0.9, 1.5], [0.9, 1.2, 1.5]] as const), [atom, m] = r.pick([["rubidium-87", 1.443e-25], ["sodium-23", 3.818e-26], ["potassium-41", 6.8e-26]] as const), p = (2 * m * half) / 1000;
    return {
      question: `In a cloud of cold ${atom} atoms that push each other gently, sound has the speed c = ${num(c)} mm/s. A lump with the momentum p costs the energy √((c p)² + (p²/(2m))²), partly like sound and partly like a free atom. For one lump p/(2m) is ${num(half)} mm/s. How fast must a heavy ${thing} be to make it?`,
      right: { value: whole, why: `Divide the energy by p: V = √(c² + (p/(2m))²) = √(${num(c)}² + ${num(half)}²) = ${num(whole)} mm/s.` },
      wrong: [
        miss(c, "some-of-the-parts", "That is right only for very small p, where the lump is all sound. Here the part of the free atom counts as well.", `V = c = ${num(c)} mm/s`),
        miss(half, "some-of-the-parts", "That is a single free atom. But these atoms push each other, and the part of the sound is there too.", `V = p/(2m) = ${num(half)} mm/s`),
        miss(c + half, "upside-down", "The two parts stand under a root as squares. They do not add up plainly.", `${num(c)} + ${num(half)} = ${num(c + half)} mm/s`),
      ],
      typed: { unit: "mm/s", hint: "V = ε/p. Take the p under the root and divide each part by it." },
      solution: ["The speed needed is ε/p.", "Under the root everything contains p². Take it out: ε = p × √(c² + (p/(2m))²).", `So V = √(c² + (p/(2m))²) = √(${num(c)}² + ${num(half)}²) = √${num(whole * whole)} = ${num(whole)} mm/s.`],
      sense: `For gentler kicks the second part shrinks, and V comes down to c = ${num(c)} mm/s, but never below. That is the limit for flow without friction.`,
      proof: () => { const speed = c / 1000; return 1000 * speedToPay(Math.hypot(speed * p, (p * p) / (2 * m)), p); },
    };
  },
};

/** The lowest energy for `count` particles, found by trying every way to put them on different places. `each` is how many may share a level. */
const cheapest = (count: number, each: number, start = 1): number => {
  const places = Array.from({ length: Math.ceil(count / each) + 2 }, (_, i) => Array<number>(each).fill((i + start) ** 2)).flat();
  const best = (from: number, left: number): number => { if (!left) return 0; let low = Infinity; for (let i = from; i <= places.length - left; i++) low = Math.min(low, places[i] + best(i + 1, left - 1)); return low; };
  return best(0, count);
};
/** The same from below, as one would do it by hand: the levels that are filled, with how many sit in each. */
const filled = (count: number, each: number) => Array.from({ length: Math.ceil(count / each) }, (_, i) => ({ level: i + 1, here: Math.min(each, count - i * each) }));
const inUnits = (count: number, each: number) => filled(count, each).reduce((t, { level, here }) => t + here * level * level, 0);
const spelled = (count: number, each: number) => filled(count, each).map(({ level, here }) => (here === 1 ? `${level * level}` : `${here} × ${level * level}`)).join(" + ");
const NOBLE = [2, 10, 18], ATOMS = ["hydrogen", "helium", "lithium", "beryllium", "boron", "carbon", "nitrogen", "oxygen", "fluorine", "neon", "sodium", "magnesium", "aluminum", "silicon", "phosphorus", "sulfur", "chlorine"] as const;

const fillingUp: Idea = {
  id: "filling-up", name: "Fill the states from below",
  spot: "Several electrons, or protons and neutrons, share one atom, one box or one nucleus, and you want to know where they sit or how much energy that takes.",
  teach: [
    "Picture a tall house where rent goes up with every floor. Each floor has two beds, one for spin up and one for spin down. Tenants want to live as low as they can. The first two take the ground floor. The third would like to as well, but both beds are taken, so up it goes.",
    "Bosons would live in another house, with beds without end on the ground floor. All of them would stay down there. That is the whole difference, and out of it comes nearly everything we touch.",
    "Now with numbers. In a box the waves cost 1, 4, 9, 16 and so on, in units of the lowest energy. Put in five electrons. Two pay 1 each, two pay 4 each, and the fifth pays 9: 2 + 8 + 9 = 19. Five bosons would pay 5 in all. The more you put in, the wider the gap.",
    "In an atom the floors are shells. The first has one cloud, with room for 2. The second has four clouds of nearly equal energy, with room for 8. So lithium with 3 and sodium with 11 both have one lonely electron on top, and to a chemist they are brothers.",
  ],
  see: {
    demo: { plot: "well" },
    guess: "This is the wave of one particle in a box. State 1 costs 1 unit. Four electrons go into the box. Which states do they fill, and what do they cost together? Work it out, then set the state to 1, 2 and 3 and read off the energies.",
    saw: "State 1 costs 1 and state 2 costs 4. Two electrons fit into each, so four cost 1 + 1 + 4 + 4 = 10. If you had put all four into state 1, you would have got 4, and that would be bosons. State 3 costs 9 and stays empty.",
  },
  plan: [
    "Write the levels from below, each with its energy.",
    "Two electrons to each cloud or wave, with opposite spins. If all spins are equal, only one.",
    "Fill from below until all have a place. Protons and neutrons fill separately.",
    "Add up the energies of all of them, not only of the last one.",
  ],
  say: {
    ask: "Why does helium keep to itself, while lithium, with only one electron more, reacts with so many things?",
    points: ["Two electrons fit into the lowest cloud, with opposite spins", "Helium has just two, and the shell is full", "The third electron of lithium must go to a higher state, far out", "There it is held loosely and is easily given away"],
    model: "The lowest cloud has two places, one for each direction of the spin. Helium fills both, and both electrons sit close to the nucleus. Nothing is loose and nothing is missing. The third electron of lithium finds no place there. It must go to the next level, much farther out, and the two inner ones hide most of the nucleus from it. It is held loosely, so lithium gives it away. If electrons were bosons, all three would sit at the bottom.",
  },
  step: "The first shell",
  before: { lesson: "size-of-things", what: "why a wave in a smaller box has more energy" },
  make: (r, level): Made | null => {
    const L = r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.5]), E1 = round(0.376 / (L * L), 3), box = `box ${many(L, "nanometer")} long`;
    if (level === 1) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const Z = r.pick([3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17]), inner = NOBLE.filter((n) => n < Z).pop()!, v = Z - inner, full = inner === 2 ? "2" : "2 + 8 = 10", half = (Z - 1) % 4 || 4;
        return {
          question: `An atom of ${ATOMS[Z - 1]} has ${Z} electrons. The first shell has room for 2, the second for 8, and the third takes 8 before the next one begins. How many electrons are in the outermost shell?`,
          right: { value: v, why: `The inner ${inner === 2 ? "shell holds 2" : "shells hold 2 + 8 = 10"}, and ${Z} − ${inner} = ${v} are left for the outermost one.` },
          wrong: [
            miss(Z, "all-at-the-bottom", "That is all of them. They cannot sit in one shell, since each state takes only one electron.", `All ${Z} in one shell`),
            ...(Z > 10 ? [miss(Z - 2, "some-of-the-parts", "The second shell is full as well, with 8.", `${Z} − 2 = ${Z - 2}`)] : [miss(8 - v, "upside-down", "That is the number of places still free in this shell.", `8 − ${v} = ${8 - v}`)]),
            miss(half, "forgot-two-spins", "You gave each cloud one electron. Each takes two, one of each spin.", `Shells of 1, then 4 each: ${Z} − ${Z - half} = ${half}`),
          ].filter((w) => w.value > 0),
          typed: { unit: "in the outermost shell", hint: "Fill from the inside: 2, then 8. What is left goes into the next shell." },
          solution: [`Fill from below. The first shell takes 2 electrons${inner === 10 ? " and the second takes 8" : ""}.`, `That uses up ${full}. So ${Z} − ${inner} = ${v} ${v === 1 ? "is" : "are"} left for the outermost shell.`],
          sense: v === 1 ? "One loose electron on top: such an atom gives it away easily." : v === 7 ? "Just one place is free, so such an atom takes an electron wherever it can." : "It is these outer electrons that make the chemistry.",
          proof: () => { let last = 0; for (let i = 0, room = 2; i < Z; i++) { if (last === room) { last = 0; room = 8; } last++; } return last; },
        };
      }
      const N = r.pick([2, 3, 4]);
      if (kind === 1) {
        const boson = r.chance(0.35), units = inUnits(N, 2), v = boson ? N * E1 : units * E1;
        return {
          question: `In a ${box} the lowest state costs ${num(E1)} eV, the next one 4 times as much, then 9 times. ${boson ? `Suppose ${N} particles with these energies were bosons that do not push each other. ` : `${capital(["two", "three", "four"][N - 2])} electrons go in. Leave out their electric push. `}What is the least energy they can have together?`,
          right: { value: v, why: boson ? `Bosons can all sit in the lowest state: ${N} × ${num(E1)} = ${num(v)} eV.` : `Two fit into each level: ${spelled(N, 2)} = ${units} times ${num(E1)} eV, which is ${num(v)} eV.` },
          wrong: [
            boson ? miss(inUnits(N, 1) * E1, "wrong-family", "You gave each particle a state of its own. Only fermions need that.", `${spelled(N, 1)} = ${inUnits(N, 1)}`, `${inUnits(N, 1)} × ${num(E1)} = ${num(inUnits(N, 1) * E1)} eV`) : N === 2 ? miss(E1, "some-of-the-parts", "That is one electron. Both of them have this energy.", `Lowest state: ${num(E1)} eV`) : miss(N * E1, "all-at-the-bottom", "The lowest state has room for two electrons, one of each spin. The others must go higher.", `${N} × ${num(E1)} = ${num(N * E1)} eV`),
            boson ? miss(E1, "some-of-the-parts", "That is one of them. Each one has this energy.", `Lowest state: ${num(E1)} eV`) : miss(inUnits(N, 1) * E1, "forgot-two-spins", "You gave each level one electron. Two fit, if their spins are opposite.", `${spelled(N, 1)} = ${inUnits(N, 1)}`, `${inUnits(N, 1)} × ${num(E1)} = ${num(inUnits(N, 1) * E1)} eV`),
            ...(boson ? (N > 2 ? [miss(units * E1, "wrong-family", "That is right for electrons. Bosons may all share the lowest state.", `${spelled(N, 2)} = ${units}`, `${units} × ${num(E1)} = ${num(units * E1)} eV`)] : []) : N > 2 ? [miss(4 * E1, "stopped-early", "That is the energy of the highest one alone. Add up all of them.", `4 × ${num(E1)} = ${num(4 * E1)} eV`)] : [miss(4 * E1, "forgot-two-spins", "That is one electron in the second state. Both fit into the first one.", `4 × ${num(E1)} = ${num(4 * E1)} eV`)]),
          ],
          typed: { unit: "eV", hint: boson ? "How many bosons may share one state?" : "Each wave has two places, one for spin up and one for spin down. Fill from below." },
          solution: boson ? ["For bosons there is no limit. All of them can share the lowest state.", `${N} × ${num(E1)} = ${num(v)} eV.`] : ["Each wave takes two electrons with opposite spins.", `Fill from below. In units of the lowest energy: ${spelled(N, 2)} = ${units}.`, `${units} × ${num(E1)} = ${num(v)} eV.`],
          sense: boson ? `Electrons would need ${N === 2 ? "just as much, since two of them still fit into the lowest state" : `${num(units * E1)} eV`}.` : N === 2 ? "The third one would find no place there." : `If they were bosons, ${num(N * E1)} eV would be enough.`,
          proof: () => (boson ? N * cheapest(1, 1) : cheapest(N, 2)) * E1,
        };
      }
      const e = r.int(5, 40), v = Math.ceil(e / 2);
      return {
        question: `${e} electrons go into a long narrow box and settle as low as they can. How many different waves of the box do they use?`,
        right: { value: v, why: `Two electrons share each wave, one of each spin: ${e % 2 ? `${e - 1} of them fill ${(e - 1) / 2}, and the last one takes one more` : `${e} / 2`}. That makes ${v} waves.` },
        wrong: [
          miss(e, "forgot-two-spins", "You gave each electron a wave of its own. Two may share one, if their spins are opposite.", `${e} electrons, ${e} waves`),
          miss(1, "all-at-the-bottom", "Only two electrons fit into the lowest wave. All the others have to go higher.", "All in the lowest wave"),
          miss(2 * e, "upside-down", "You multiplied by the two spins. But two spins mean that one wave is enough for two electrons.", `2 × ${e} = ${2 * e}`),
        ],
        typed: { unit: "waves", hint: "How many electrons may share one wave?" },
        solution: ["A state is a wave together with a direction of the spin. So each wave has two places.", `${e} electrons fill ${e % 2 ? `${(e - 1) / 2} waves completely, and the last one sits alone in the next: ${v} waves` : `${v} waves`}.`],
        sense: "Bosons would all sit in one wave.",
        proof: () => { const places = new Map<number, number>(); let w = 1; for (let i = 0; i < e; i++) { if (places.get(w) === 2) w++; places.set(w, (places.get(w) ?? 0) + 1); } return places.size; },
      };
    }
    if (level === 2) {
      const kind = r.int(0, 3);
      if (kind === 0) {
        const N = r.int(5, 10), units = inUnits(N, 2), v = units * E1;
        return {
          question: `${N} electrons sit in a ${box}. The lowest state costs ${num(E1)} eV, and state number m costs m² times as much. Leave out their electric push. What is their least energy together?`,
          right: { value: v, why: `Two in each state from below: ${spelled(N, 2)} = ${units}. Times ${num(E1)} eV that is ${num(v)} eV.` },
          wrong: [
            miss(N * E1, "all-at-the-bottom", "Only two of them fit into the lowest state. This would be the answer for bosons.", `${N} × ${num(E1)} = ${num(N * E1)} eV`),
            miss(inUnits(N, 1) * E1, "forgot-two-spins", "You put one electron into each state of the box. Two fit, with opposite spins.", `1 + 4 + 9 and so on up to ${N}² = ${inUnits(N, 1)}`, `${inUnits(N, 1)} × ${num(E1)} = ${num(inUnits(N, 1) * E1)} eV`),
            miss(Math.ceil(N / 2) ** 2 * E1, "stopped-early", "That is the energy of the highest one alone. Add up all of them.", `${Math.ceil(N / 2)}² × ${num(E1)} = ${num(Math.ceil(N / 2) ** 2 * E1)} eV`),
          ],
          typed: { unit: "eV", hint: "Fill from below, two to a state: 1, 1, 4, 4, 9, 9 and so on. Then add." },
          solution: ["Each wave takes two electrons, one of each spin.", `So ${N} electrons fill the lowest ${Math.ceil(N / 2)} waves${N % 2 ? ", the last of them only half" : ""}.`, `In units of the lowest energy: ${spelled(N, 2)} = ${units}.`, `${units} × ${num(E1)} = ${num(v)} eV.`],
          sense: `Bosons would need only ${num(N * E1)} eV. The rest is the price of exclusion.`,
          proof: () => cheapest(N, 2) * E1,
        };
      }
      if (kind === 1) {
        const k = r.pick([2, 3, 4, 5]), N = r.pick([1, 2, 4, 6]), before = inUnits(N, 2) * E1, v = before * k * k - before, what = N === 1 ? "One electron sits" : `${N} electrons sit, as low as they can,`;
        return {
          question: `${what} in a ${box}, with ${num(before)} eV ${N === 1 ? "of energy" : "in all"}. You squeeze the box slowly to 1/${k} of its length, and ${N === 1 ? "it stays" : "they stay"} as low as possible. How much energy do you have to supply?`,
          right: { value: v, why: `All waves are ${k} times shorter, so each momentum is ${k} times and each energy ${k * k} times as large: ${num(before * k * k)} eV. You supply the difference, ${num(v)} eV.` },
          wrong: [
            miss(before * k * k, "stopped-early", "That is the energy afterwards. A part of it was there before.", `${k * k} × ${num(before)} = ${num(before * k * k)} eV`),
            miss(before * (k - 1), "grows-evenly", `The momentum becomes ${k} times as large. The energy goes with its square.`, `${k} × ${num(before)} − ${num(before)} = ${num(before * (k - 1))} eV`),
            miss(before * (1 - 1 / (k * k)), "upside-down", "You let the energy get smaller. But a shorter wave has a larger momentum.", `${num(before)} − ${num(before)} / ${k * k} = ${num(before * (1 - 1 / (k * k)))} eV`),
          ],
          typed: { unit: "eV", hint: "What happens to the wavelength, then to the momentum p = h/λ, then to the energy p²/(2m)?" },
          solution: [`The box is ${k} times shorter, so each wave in it is ${k} times shorter.`, `p = h/λ, so each momentum is ${k} times as large. The energy goes with p²: ${k * k} times as large.`, `Afterwards they have ${k * k} × ${num(before)} = ${num(before * k * k)} eV.`, `You supply ${num(before * k * k)} − ${num(before)} = ${num(v)} eV.`],
          sense: "This is what pushes back when you stand on the floor. No electric push was needed for it.",
          // Pushing against the force of the waves, in many short steps.
          proof: () => { let sum = 0; const steps = 4000, end = L / k, d = (L - end) / steps; for (let i = 0; i < steps; i++) { const at = L - (i + 0.5) * d; sum += ((2 * before * L * L) / at ** 3) * d; } return sum; },
        };
      }
      if (kind === 2) {
        const [a1, a2, b1, b2] = [r.int(2, 8), r.int(1, 7), r.int(1, 7), r.int(2, 8)].map((x) => x / 10), x = a1 * b2, y = a2 * b1, v = (x - y) ** 2;
        if (!apartAtStart(a1, a2, b1, b2) || Math.abs(x - y) < 0.05 || y < 0.03) return null;
        const who = r.pick(["electrons", "neutrons", "protons"]);
        return {
          question: `Two ${who} with the same spin can go to two states, 1 and 2. One has the amplitudes ${num(a1)} for state 1 and ${num(a2)} for state 2. The other has ${num(b1)} and ${num(b2)}. What is the chance to find one of them in each state?`,
          right: { value: v, why: `The two ways are ${num(a1)} × ${num(b2)} = ${num(x)} and ${num(a2)} × ${num(b1)} = ${num(y)}. Fermions subtract them: ${num(x - y)}, squared ${num(v)}.` },
          wrong: [
            miss((x + y) ** 2, "wrong-family", "You added the two ways, as bosons do. These are fermions, and a swap brings a minus sign.", `(${num(x)} + ${num(y)})² = ${num((x + y) ** 2)}`),
            miss(x * x + y * y, "like-strangers", "You squared each way by itself. Nobody can say which one is in which state.", `${num(x)}² + ${num(y)}² = ${num(x * x + y * y)}`),
            miss(Math.abs(x - y), "stopped-early", "That is the length of the arrow. The chance is its square.", `${num(x)} − ${num(y)} = ${num(x - y)}`),
          ],
          typed: { unit: "", hint: "First to 1 and second to 2, or the other way around. Find both products, then subtract, then square." },
          solution: [`First to 1, second to 2: ${num(a1)} × ${num(b2)} = ${num(x)}.`, `First to 2, second to 1: ${num(a2)} × ${num(b1)} = ${num(y)}.`, `Same kind, same spin: one end with two ways, and fermions subtract. ${num(x)} − ${num(y)} = ${num(x - y)}.`, `Square: ${num(v)}.`],
          sense: "The more alike the two states are, the more alike the two products get, and the less is left. For one and the same state it is zero.",
          proof: () => 2 * (x * x + y * y) - (x + y) * (x + y),
        };
      }
      const N = r.int(2, 6), up = inUnits(N, 1), both = inUnits(N, 2), v = (up - both) * E1;
      return {
        question: `${N} electrons sit in a ${box}, as low as they can. The lowest state costs ${num(E1)} eV, state m costs m² times as much. Now a magnet turns all their spins the same way. How much more energy must they have at least? Leave out the energy in the magnet's field.`,
        right: { value: v, why: `Before, two share a state: ${spelled(N, 2)} = ${both}. With equal spins each needs its own: ${spelled(N, 1)} = ${up}. The difference is ${up - both} × ${num(E1)} = ${num(v)} eV.` },
        wrong: [
          miss(up * E1, "stopped-early", "That is all their energy afterwards. The question asks how much more it is.", `${up} × ${num(E1)} = ${num(up * E1)} eV`),
          miss(both * E1, "stopped-early", "That is their energy before the spins are turned.", `${both} × ${num(E1)} = ${num(both * E1)} eV`),
          miss(0, "forgot-two-spins", "Where they sit does depend on the spins. Two with equal spins cannot share a wave any longer.", "Only the spins change."),
          miss((up - N) * E1, "all-at-the-bottom", "They were not all in the lowest state before. Only two of them fit there.", `(${up} − ${N}) × ${num(E1)} = ${num((up - N) * E1)} eV`),
        ],
        typed: { unit: "eV", hint: "With equal spins, how many electrons may share a wave?" },
        solution: [`Before: two to a wave, ${spelled(N, 2)} = ${both} units.`, "With equal spins no two can share a wave, so each needs one of its own.", `After: ${spelled(N, 1)} = ${up} units.`, `The difference is ${up - both} units of ${num(E1)} eV: ${num(v)} eV.`],
        sense: "Lining up the spins is not free. In iron the electric energy that is saved by it is larger, and so iron is a magnet.",
        proof: () => (cheapest(N, 1) - cheapest(N, 2)) * E1,
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const N = r.pick([4, 6, 8, 10, 12, 14]), long = r.pick([0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.8, 2]), low = 0.376 / long ** 2, top = N / 2, jump = (2 * top + 1) * low, wave = 1239.84 / jump, askWave = r.chance(0.5);
      if (wave < 250 || wave > 1100) return null;
      const color = wave < 380 ? "That is ultraviolet, so the liquid looks clear." : wave < 480 ? "That is blue or violet light. What is left looks yellow or orange." : wave < 580 ? "That is green light. What is left looks red or purple." : wave < 750 ? "That is orange or red light. What is left looks blue." : "That is infrared, which the eye does not see.";
      return {
        question: `The molecules of a dye have ${N} electrons that run freely along a chain, like particles in a box ${many(long, "nanometer")} long. State m costs m² × ${num(low, 4)} eV. The molecule takes in light by lifting an electron from the highest filled state to the next one. ${askWave ? "What wavelength does that need, in nanometers? (A photon of 1 eV has a wavelength of 1,240 nanometers.)" : "How much energy must the photon have at least?"}`,
        right: { value: askWave ? wave : jump, why: `${N} electrons fill ${top} states. From ${top} to ${top + 1} it costs (${(top + 1) ** 2} − ${top ** 2}) × ${num(low, 4)} = ${num(jump)} eV${askWave ? `, and 1,240 / ${num(jump)} = ${num(wave)} nanometers` : ""}.` },
        wrong: [
          miss(askWave ? 1239.84 / ((2 * N + 1) * low) : (2 * N + 1) * low, "forgot-two-spins", `You filled ${N} states with one electron each. Two fit into each, so only ${top} are filled.`, `(${(N + 1) ** 2} − ${N ** 2}) × ${num(low, 4)} = ${num((2 * N + 1) * low)} eV`, ...(askWave ? [`1,240 / ${num((2 * N + 1) * low)} = ${num(1239.84 / ((2 * N + 1) * low))} nm`] : [])),
          miss(askWave ? 1239.84 / (3 * low) : 3 * low, "all-at-the-bottom", "You lifted an electron out of the lowest state. But state 2 is full already, so there is no room for it.", `(4 − 1) × ${num(low, 4)} = ${num(3 * low)} eV`, ...(askWave ? [`1,240 / ${num(3 * low)} = ${num(1239.84 / (3 * low))} nm`] : [])),
          miss(askWave ? 1239.84 / ((top + 1) ** 2 * low) : (top + 1) ** 2 * low, "stopped-early", "That is the energy of the next state, counted from zero. The electron has some energy already.", `${(top + 1) ** 2} × ${num(low, 4)} = ${num((top + 1) ** 2 * low)} eV`, ...(askWave ? [`1,240 / ${num((top + 1) ** 2 * low)} = ${num(1239.84 / ((top + 1) ** 2 * low))} nm`] : [])),
          ...(askWave ? [miss(jump, "stopped-early", "That is the energy of the photon in eV. The question asks for the wavelength.", `${2 * top + 1} × ${num(low, 4)} = ${num(jump)}`)] : []),
        ],
        typed: { unit: askWave ? "nm" : "eV", hint: "How many states do the electrons fill, two to a state? Then find the step to the next one." },
        solution: [
          `Two electrons fit into each state, so ${N} electrons fill the states 1 ${top === 2 ? "and" : "to"} ${top}.`,
          `All of them are full, so the easiest jump is from state ${top} to state ${top + 1}.`,
          `It costs (${top + 1}² − ${top}²) × ${num(low, 4)} = ${2 * top + 1} × ${num(low, 4)} = ${num(jump)} eV.`,
          ...(askWave ? [`A photon with 1 eV has 1,240 nanometers, and one with more energy a shorter wave: 1,240 / ${num(jump)} = ${num(wave)} nanometers.`] : []),
        ],
        sense: askWave ? color : "Visible light has photons of about 1.7 to 3.1 eV. Exclusion decides which of them a dye takes away.",
        proof: () => { const total = (extra: number) => (extra ? cheapest(N - 1, 2) + (top + 1) ** 2 : cheapest(N, 2)); const gap = (total(1) - total(0)) * low; return askWave ? 1239.84 / gap : gap; },
      };
    }
    if (kind === 1) {
      const A = r.pick([4, 6, 8, 10, 12]), Z = A / 2, unit = r.pick(A > 6 ? [1.5, 2, 2.5, 3] : [4, 5, 6, 8]), even = 2 * inUnits(Z, 2), only = inUnits(A, 2), v = (only - even) * unit, wrongAll = inUnits(A, 1);
      return {
        question: `As a rough model, think of a nucleus as a box in which the lowest state costs ${unit} MeV and state m costs m² times as much. Compare ${A} neutrons with ${Z} protons and ${Z} neutrons, each as low as possible. How much more energy do the ${A} neutrons need? Leave out all other pushes and pulls.`,
        right: { value: v, why: `Protons and neutrons differ, so they fill separately: 2 × (${spelled(Z, 2)}) = ${even}. The ${A} neutrons alone need ${only}. The difference is ${only - even} × ${unit} = ${num(v)} MeV.` },
        wrong: [
          miss(0, "chemistry-decides", "Neutrons and protons weigh nearly the same, but that is not what counts. A neutron and a proton may share a wave, two neutrons with the same spin may not.", `${A} particles of the same weight`),
          miss(only * unit, "stopped-early", `That is all the energy of the ${A} neutrons. The question asks how much more it is than for the mixed nucleus.`, `${only} × ${unit} = ${num(only * unit)} MeV`),
          miss((wrongAll - 2 * inUnits(Z, 1)) * unit, "forgot-two-spins", "You put one particle of each kind into a state. Each kind has two places there, spin up and spin down.", `${wrongAll} − 2 × ${inUnits(Z, 1)} = ${wrongAll - 2 * inUnits(Z, 1)}`, `${wrongAll - 2 * inUnits(Z, 1)} × ${unit} = ${num((wrongAll - 2 * inUnits(Z, 1)) * unit)} MeV`),
          miss((only - inUnits(Z, 2)) * unit, "some-of-the-parts", "In the mixed nucleus there are protons and neutrons, and both need energy. You took away only one kind.", `(${only} − ${inUnits(Z, 2)}) × ${unit} = ${num((only - inUnits(Z, 2)) * unit)} MeV`),
        ],
        typed: { unit: "MeV", hint: "How many places has each wave for neutrons, and how many more for protons?" },
        solution: [
          "Each wave has two places for neutrons and two more for protons, because a proton and a neutron are different particles.",
          `${Z} protons and ${Z} neutrons: each kind needs ${spelled(Z, 2)} = ${inUnits(Z, 2)} units, together ${even}.`,
          `${A} neutrons: ${spelled(A, 2)} = ${only} units.`,
          `The difference is ${only - even} units of ${unit} MeV: ${num(v)} MeV.`,
        ],
        sense: "This is one reason why light nuclei like to have equal numbers of both.",
        proof: () => (cheapest(A, 2) - cheapest(A, 4)) * unit,
      };
    }
    const N = r.pick([4, 6, 8, 10]), two = r.chance(0.5);
    if (two) {
      // Two boxes with N/2 electrons each are pushed together into one box of the same length.
      const each = N / 2, before = 2 * inUnits(each, 2) * E1, after = inUnits(N, 2) * E1, v = after - before;
      if (each % 2) return null;
      return {
        question: `Two ${box.replace("box", "boxes")} hold ${each} electrons each, as low as they can. The lowest state costs ${num(E1)} eV, state m costs m² times as much. Now you push the two boxes into each other, until all ${N} electrons share one box of the same length. How much energy does that take at least? Leave out all electric pushes.`,
        right: { value: v, why: `Before: 2 × (${spelled(each, 2)}) = ${2 * inUnits(each, 2)}. After: ${spelled(N, 2)} = ${inUnits(N, 2)}. The difference is ${inUnits(N, 2) - 2 * inUnits(each, 2)} × ${num(E1)} = ${num(v)} eV.` },
        wrong: [
          miss(0, "all-at-the-bottom", "The lower states are taken already. The electrons of the second box have to go to higher ones.", "Each electron keeps its energy."),
          miss(after, "stopped-early", "That is all the energy afterwards. A part of it was there before.", `${inUnits(N, 2)} × ${num(E1)} = ${num(after)} eV`),
          miss(after - before / 2, "some-of-the-parts", "There were two boxes before, and both held energy.", `(${inUnits(N, 2)} − ${inUnits(each, 2)}) × ${num(E1)} = ${num(after - before / 2)} eV`),
          miss((inUnits(N, 1) - 2 * inUnits(each, 1)) * E1, "forgot-two-spins", "You put one electron into each state. Two fit, with opposite spins.", `${inUnits(N, 1)} − 2 × ${inUnits(each, 1)} = ${inUnits(N, 1) - 2 * inUnits(each, 1)}`),
        ],
        typed: { unit: "eV", hint: "Fill the boxes before and after, two electrons to a state. What is the difference?" },
        solution: [`Before, each box: ${spelled(each, 2)} = ${inUnits(each, 2)} units. Both boxes: ${2 * inUnits(each, 2)}.`, `After, ${N} electrons in one box: ${spelled(N, 2)} = ${inUnits(N, 2)} units.`, `The difference is ${inUnits(N, 2) - 2 * inUnits(each, 2)} units of ${num(E1)} eV: ${num(v)} eV.`],
        sense: "Two atoms that are pressed together are in the same trouble. That is why the floor does not let you sink in.",
        proof: () => (cheapest(N, 2) - cheapest(each, 2) - cheapest(each, 2)) * E1,
      };
    }
    const fermi = inUnits(N, 2) * E1, bose = N * E1, v = fermi / bose;
    return {
      question: `${N} electrons sit in a ${box}, as low as they can. Suppose they were bosons with the same mass. Into a box of what length could they then be squeezed, so that their energy is just what it is now? The lowest state costs ${num(E1)} eV, state m costs m² times as much. Leave out their electric push.`,
      right: { value: L / Math.sqrt(v), why: `Electrons need ${spelled(N, 2)} = ${inUnits(N, 2)} units, bosons only ${N}. So for bosons each energy may be ${num(v)} times as large, and the box √${num(v)} = ${num(Math.sqrt(v))} times shorter: ${num(L / Math.sqrt(v))} nanometers.` },
      wrong: [
        miss(L / v, "grows-evenly", "The energy goes with the square of the momentum. So the length shrinks only by the root.", `${num(L)} / ${num(v)} = ${num(L / v)} nm`),
        miss(L * Math.sqrt(v), "upside-down", "You made the box longer. Bosons have energy to spare, so theirs can be shorter.", `${num(L)} × ${num(Math.sqrt(v))} = ${num(L * Math.sqrt(v))} nm`),
        miss(L, "wrong-family", "Bosons do not have to climb to higher states. In the same box they would have much less energy.", `The same number, the same length: ${num(L)} nm`),
        miss(L / Math.sqrt(inUnits(N, 1) / N), "forgot-two-spins", "You put one electron into each state. Two fit, with opposite spins.", `${inUnits(N, 1)} / ${N} = ${num(inUnits(N, 1) / N)}`, `${num(L)} / √${num(inUnits(N, 1) / N)} = ${num(L / Math.sqrt(inUnits(N, 1) / N))} nm`),
      ],
      typed: { unit: "nm", hint: `First compare the energies in the same box. A box half as long means four times the energy.` },
      solution: [
        `Electrons fill from below: ${spelled(N, 2)} = ${inUnits(N, 2)} units.`,
        `Bosons all sit in the lowest state: ${N} units in the same box. So their energy may grow ${inUnits(N, 2)} / ${N} = ${num(v)} times.`,
        "A box k times shorter has waves k times shorter, momenta k times larger and energies k² times larger.",
        `So k = √${num(v)} = ${num(Math.sqrt(v))}, and the length is ${num(L)} / ${num(Math.sqrt(v))} = ${num(L / Math.sqrt(v))} nanometers.`,
      ],
      sense: "With more electrons the difference grows without end. Matter made of bosons would shrink and shrink the more of it you put together.",
      proof: () => solve((len) => (N * cheapest(1, 1) * E1 * L * L) / (len * len) - cheapest(N, 2) * E1, L / 100, L),
    };
  },
};

const minusAtWork: Idea = {
  id: "minus-at-work", name: "The minus sign at work", concept: true,
  spot: "The question asks why matter behaves as it does: why it is solid, why spins line up, why some atoms or nuclei hold together and others do not.",
  teach: [
    "Exclusion is a rule about seats, and nobody pushes anybody. Think of numbered seats in a theater. If your seat is taken, no force throws you out. You sit somewhere else, and that can cost you more. In nature the seats are states, and the farther ones cost energy.",
    "So whenever particles with spin one half come close, ask which seats are free. Opposite spins, or different kinds such as a proton and a neutron, are different seats at the same place. Equal spins of the same kind are the same seat, and one of the two has to go elsewhere.",
    "What it costs to go elsewhere decides the rest. If two atoms are pressed together and all the near seats are taken, somebody must pay for dearer ones, and that somebody is you. The table feels hard. Now take two electrons with opposite spins and two protons. At the best place, between the protons, there are two seats, one for each spin. Both electrons sit there and hold the protons together. That is a bond.",
    "And there is a second effect. Electrons with equal spins are hardly ever found close together. So their electric energy changes, and by far more than two tiny magnets could change it. That is what lines up the spins in iron.",
  ],
  see: {
    demo: { plot: "takeone" },
    guess: "The graph shows how much energy it takes to pull one electron off an atom. Helium has 2 electrons and holds them with 24.6 eV. Will lithium, with 3 and a nucleus that pulls harder, hold its last one more tightly? Guess, then set the element to 2, 3, 10 and 11.",
    saw: "Helium 24.6 eV, lithium only 5.4. Neon 21.6, sodium only 5.1. After each full shell the next electron finds no seat close in and sits far out. If electrons were bosons, the curve would climb and climb.",
  },
  plan: [
    "Name the particles, and say for each its kind and its spin.",
    "Are any two of them the same in both? Then they cannot be in the same state.",
    "Ask where the next free state is and what it costs.",
    "Compare that with what is gained. The cheaper way is what nature does.",
  ],
  say: {
    ask: "The atoms of a table are nearly empty. Why does your hand not go through?",
    points: ["The electrons of hand and table would have to share the same space", "Equal spins cannot share a state there", "So some must go to states with more energy", "That energy has to come from your push"],
    model: "Empty is not the point. If my hand went into the table, the electrons of both would have to share the same space. The low states there are taken, and two electrons with equal spins never share one. So some would have to go to states with more energy, and I would have to supply it. The harder I press, the more it costs. That is what I feel as a hard table. It is not mainly the electric push, because the nuclei pull about as much as the electrons push.",
  },
  step: "Why the floor holds you up",
  before: { lesson: "size-of-things", what: "why squeezing an electron into a small space costs energy" },
  make: fromCases({
    1: [
      (r) => {
        const [name, Z, low] = r.pick([["lithium", 3, "helium"], ["sodium", 11, "neon"]] as const);
        return {
          question: `The outermost electron of ${name} is held loosely, though its nucleus has one more plus charge than that of ${low}. Why does this electron not move in to the others?`,
          right: ["All the states farther in are taken", `The inner ${Z - 1} electrons fill the inner ${Z === 3 ? "shell" : "shells"}, with both spins. For one more there is no state left there.`],
          wrong: [["The inner electrons push it away with their charge", "They do repel it. But they repel each other as well, and still they sit close together. If a state were free, it would go in.", "hidden-force"], ["Nothing keeps it out, and most of the time it is inside with them", "Then it would be held as tightly as they are. But it comes off with about a quarter of the energy that helium or neon asks for.", "all-at-the-bottom"], ["It is too heavy for the inner clouds", "All electrons are the same, also in their mass.", "chemistry-decides"]],
          solution: [`The first ${Z - 1} electrons fill the inner states, two to a cloud.`, "Another electron would have to share a state with one of them, and that never happens.", "So it goes to the next level, much farther out. The inner electrons hide most of the nucleus from it, and it is held loosely."],
          sense: `That is why ${name} gives this electron away so easily, to oxygen, to chlorine and even to water.`,
          because: "Take away that one electron, and the next one is held about ten times as tightly, or even more. So the inner states are full and closed.",
        };
      },
      (r) => {
        const [who, where] = r.pick([["Two electrons with equal spins", "in one atom"], ["Two neutrons with equal spins", "in one nucleus"], ["Two protons with equal spins", "in one nucleus"], ["Two electrons with equal spins", "in a piece of metal"]] as const);
        return {
          question: `${who} move about ${where}. How often are they found at the very same place?`,
          right: ["Never", "Same kind, same spin, same place: that would be one and the same state for both, and the two arrows cancel."],
          wrong: [["As often as chance would have it", "That is right for strangers. Here the two ways to be there have equal arrows with opposite signs.", "like-strangers"], ["More often than by chance", "That is what bosons do. These have spin one half, and their arrows subtract.", "wrong-family"], ["Never, because their charges push them apart", "Neutrons have no charge and keep apart in the same way. And electrons with opposite spins are found at the same place, although they repel just as much.", "hidden-force"]],
          solution: ["Ask for the amplitude that one is here and the other is here as well.", "There are two ways: this one first and that one second, or the other way around. At the same place the two arrows are equal.", "For fermions they subtract, so nothing is left. Close to each other they are nearly equal, and very little is left."],
          sense: "So around each electron there is a small space in which others with its spin are rare.",
          because: "Turn one of the spins around, and the two can be told apart. Then they may meet. Nothing but the spin has changed.",
        };
      },
      (r) => {
        const k = r.pick([1, 3, 4]);
        return {
          question: `An atom has ${k === 1 ? "one round cloud in its lowest shell" : `${k} clouds in a certain shell, all with nearly the same energy`}. How many electrons have room there, and why?`,
          right: [`${2 * k}, since each cloud takes two with opposite spins`, "The spin can point in two ways, and each way makes a state of its own."],
          wrong: [[`${k}, since no two electrons share a cloud`, "They may share a cloud if their spins are opposite. Then their states differ. Helium does it.", "forgot-two-spins"], ["Any number, as long as the nucleus pulls hard enough", "Then the shell would never be full, and there would be no noble gases.", "all-at-the-bottom"], [`${3 * k}, for spin up, spin down and spin sideways`, "Sideways is not a third kind. It is a mixture of up and down, as you will see in the lesson on spin one half.", "side-story"]],
          solution: ["A state is everything that can be said about an electron: its cloud and its spin.", "For each cloud there are two directions of the spin.", `So ${k} × 2 = ${2 * k} electrons have room.`],
          sense: "Shells with 2 and with 8 places are what makes the table of elements repeat.",
          because: "Helium, with two electrons in one cloud, is the atom that holds its electrons most tightly of all. Lithium, with a third one, is among the weakest.",
        };
      },
      (r) => {
        const who = r.pick(PEOPLE), what = r.pick(["a brick", "a glass of water", "a coin", "a wooden block"]);
        return {
          question: `${who} presses ${what} with both hands. It hardly gets any smaller. What makes it so hard to squeeze?`,
          right: ["Its electrons would have to go to states with more energy", "In less space the waves are shorter, and equal spins cannot share the low states. That energy must come from outside."],
          wrong: [["The electrons repel each other, and that is all", "The nuclei pull on the electrons about as much as the electrons push. Dyson and Lenard showed that without exclusion this would not hold matter up.", "hidden-force"], ["Atoms are little hard balls that touch each other", "An atom is nearly empty, and it has no hard skin. What keeps others out is that its states are taken.", "side-story"], ["The nuclei touch each other and cannot come closer", "They are far too small for that. Between two of them there is room for ten thousand more in a row.", "side-story"]],
          solution: ["In less space each electron has a shorter wave, so more momentum and more energy.", "Most electrons cannot even stay low, since each state takes only one of them.", "All this energy has to be supplied by the hands. That is what pushes back."],
          sense: "It is no force of a new kind. It is the price of shorter waves and higher states.",
          because: "If electrons were bosons, all of them could stay in the lowest state, and matter would give way until it had shrunk to something far denser.",
        };
      },
      (r) => {
        const n = r.pick([100, 1000, 10000]);
        return {
          question: `One state holds one electron with spin up. Another state holds ${num(n)} photons, all alike. Somebody says: \"The photons pull each other in, and the electron pushes others out.\" What is wrong with that?`,
          right: ["Nothing pulls and nothing pushes. It is only the sign with which arrows combine", "With a plus the arrows of many ways help each other, with a minus they cancel."],
          wrong: [["Only the second half. Electrons push, but photons do not pull", "Electrons do repel each other. But that does not forbid the second one with spin up. Neutrons have no charge, and the rule is the same for them.", "hidden-force"], ["Nothing. That is what happens", "Two beams of light pass right through each other. So there is no pull.", "hidden-force"], ["Photons do not like company more than electrons do", "They do share states. That is what a laser is. But no force makes them do it.", "wrong-family"]],
          solution: ["Nobody can tell the particles apart. So several ways lead to one end, and their arrows combine.", "For photons all of them add. The end becomes more likely, the more are there.", "For electrons they subtract. For two with equal spins in one state nothing is left."],
          sense: "It looks like a pull or a push, and in the end it moves things about. But there is no field and no charge behind it.",
          because: "Let the particles differ in anything at all, and the effect is gone at once, though every charge and every mass is the same as before.",
        };
      },
    ],
    2: [
      (r) => {
        const [pair, other, charge] = r.pick([["Two neutrons", "neutrons", "They have no charge at all."], ["Two protons", "protons", "Their charges do repel, but much more weakly than the nuclear force pulls."]] as const);
        return {
          question: `A proton and a neutron stay together, and only with parallel spins, since the nuclear force pulls best that way. ${pair} do not stay together. What is the main reason?`,
          right: [`Two ${other} with parallel spins cannot both be in the lowest state`, "Same kind and same spin would be the same state. With opposite spins the pull is a bit too weak."],
          wrong: [["Electric charge pushes them apart", `${charge} The same pull would hold them if they were allowed to line up.`, "hidden-force"], [`The nuclear force does not act between two ${other}`, "It does, and with opposite spins almost strongly enough. In larger nuclei it holds many of them.", "side-story"], [`${capital(other)} are bosons and would need many partners`, "A single proton or neutron has three quarks, an odd number. Both are fermions.", "wrong-family"]],
          solution: ["To stay together, both must be in the lowest state of the pair, at the same place.", "The pull is strong enough only with parallel spins.", "A proton and a neutron may do that, because they are different kinds.", `Two ${other} with parallel spins would be the same in everything. So they must take opposite spins, and that pull just fails to hold them.`],
          sense: "It fails by very little. That is why adding one particle of the other kind is enough: hydrogen-3 and helium-3 hold together.",
          because: "The pair of proton and neutron itself falls apart when its spins are opposite, so opposite spins are too weak for any two of them.",
        };
      },
      (r) => {
        const [fifth, spins] = r.pick([["a neutron", "a neutron up and a neutron down"], ["a proton", "a proton up and a proton down"]] as const), who = r.pick(PEOPLE);
        return {
          question: `The nucleus of helium-4 has 2 protons and 2 neutrons in its lowest state and is very stable. ${who} wants to add ${fifth}. Why does it not stay?`,
          right: ["The lowest state is full, and in the next one the pull is not enough to hold it", `It holds ${spins} already, and there is no third direction for the spin.`],
          wrong: [["Five is an odd number, and only even numbers of particles hold together", "Helium-3 has three and holds. Lithium-7 has seven and holds. Odd or even decides about the family, not about holding together.", "side-story"], ["Its charge pushes it out", "A neutron has no charge and does not stay either. Look for a free state.", "hidden-force"], ["It does stay, in the lowest state with the others", "That would put two particles with the same kind and spin into one state.", "all-at-the-bottom"]],
          solution: ["In the lowest state there are four places: a proton up, a proton down, a neutron up, a neutron down.", "Helium-4 has taken all four.", "The fifth would have to go to a higher state, and there the nuclear force cannot hold it alone."],
          sense: "There is no stable nucleus with five particles at all. That is one reason why the young universe stopped at helium.",
          because: "Add a proton and a neutron together, and the two hold each other: that is lithium-6. Nothing is wrong with larger nuclei. Only a lone one above a full state is held too badly.",
        };
      },
      (r) => {
        const spins = r.chance(0.5) ? "equal" : "opposite", equal = spins === "equal";
        return {
          question: `Two hydrogen atoms meet. Their electrons have ${spins} spins. What happens in the space between the two protons?`,
          right: equal ? ["The electrons stay out of each other's way, and no bond forms", "Both cannot be in the one good cloud between the protons, since they would be in the same state."] : ["Both electrons gather there and hold the protons together", "Their states differ by the spin, so both may be in the same cloud between the protons."],
          wrong: equal ? [["Both electrons gather there and make a bond", "That needs opposite spins. With equal spins it would be one state for two electrons.", "all-at-the-bottom"], ["The spins repel like two small magnets, and that prevents the bond", "The magnetic force between them is thousands of times too weak to matter here.", "hidden-force"]] : [["No bond forms, because two electrons repel each other", "They do repel. But both are pulled by both protons there, and that saves more than the repelling costs.", "hidden-force"], ["Only one of them can be there, and the other goes to a higher state", "That is right for equal spins. With opposite spins the cloud has room for two.", "forgot-two-spins"]],
          solution: equal ? ["The best place is between the protons, where both of them pull.", "There is one low cloud there, and it takes two electrons only if their spins are opposite.", "With equal spins one of them would need a higher state, and that costs more than is gained. The atoms push each other away."] : ["The best place is between the protons, where both of them pull.", "Opposite spins make two different states of one cloud, so both electrons may be there.", "They pull the two protons toward each other. That is a chemical bond."],
          sense: "Two electrons with opposite spins in one shared cloud: that is what a stroke between two letters means in chemistry.",
          because: "A third atom cannot join in the same way. Its electron would find both places of the cloud taken.",
        };
      },
      (r) => {
        const metal = r.pick(["iron", "nickel", "cobalt"]);
        return {
          question: `In a piece of ${metal} the electron spins of a whole region point the same way. What turns them that way?`,
          right: ["Electric energy is saved, because electrons with equal spins stay apart", "Where equal spins may be found is changed by the minus sign, and with it the electric energy."],
          wrong: [["Each electron is a small magnet, and small magnets line up", "They do act on each other, but thousands of times too weakly. The heat of the room would shake such an order to pieces.", "hidden-force"], ["Exclusion forces all spins to be equal", "It is the other way around. Exclusion lets two with opposite spins sit together, and equal ones have to pay for higher states. It is electric energy that makes it worth while.", "wrong-family"], ["Electrons are bosons there and like the same state", "Electrons are fermions everywhere. The kind of a particle never changes.", "wrong-family"]],
          solution: ["Two electrons with equal spins are never at the same place, and seldom close together.", "That changes the electric push and pull among all the charges. Often the energy comes out lower.", "So lining up the spins saves electric energy, and that is strong enough to hold against the heat of the room."],
          sense: "Above about 1,000 K, for iron, the heat wins after all, and the magnet is gone.",
          because: "If it were the magnetic force between the spins, a degree or so above absolute zero would be enough to destroy the order.",
        };
      },
      (r) => {
        const [thing, why] = r.pick([["two helium atoms", "There are four electrons, but only two find room in the shared cloud."], ["two neon atoms", "All shells are full, so the electrons of one atom find no free low place in the other."]] as const);
        return {
          question: `Two hydrogen atoms make a molecule, but ${thing} do not join in this way. Why?`,
          right: ["There is no low place left for all the electrons", `${why} The others would have to go higher, and that costs more than is saved.`],
          wrong: [["Their nuclei have too much charge and push each other away", "The nuclei of iodine have far more charge, and still two iodine atoms hold together as a molecule.", "hidden-force"], ["Their electrons are bosons", "All electrons are fermions, in every atom. What differs is how many there are.", "wrong-family"], ["They are too light to hold together", "Hydrogen is lighter still. Weight does not enter.", "chemistry-decides"]],
          solution: ["A bond is a cloud between two nuclei with two electrons of opposite spin.", `Here it is different. ${why}`, "The rest must go to a higher state that pushes the nuclei apart. On the whole nothing is saved, so no bond forms."],
          sense: "That is why helium and neon stay single atoms, even when they are cooled until they are liquid.",
          because: "Take one electron away from a pair of helium atoms, and the rest does hold together. So it is really the electron too many that spoils it.",
        };
      },
      (r) => {
        const [flow, mass] = r.pick([["helium-3", "lighter"], ["lithium-6", "lighter"]] as const), other = flow === "helium-3" ? "helium-4" : "lithium-7";
        return {
          question: `Atoms of ${flow} and of ${other} fall on a detector from equally cold clouds. One kind tends to arrive in bunches, the other keeps apart. Which keeps apart, and why?`,
          right: [`${capital(flow)}, since it has an odd number of fermions in it`, "Its atoms are fermions, so the two ways for a pair to arrive together cancel."],
          wrong: [[`${capital(flow)}, since it is ${mass}`, "The kind is right, but not the reason. Weight changes how fast they fly, and not whether they bunch.", "chemistry-decides"], [`${capital(other)}, since bosons need more room`, "Bosons do the opposite. They are found together more often than strangers.", "wrong-family"], ["Neither, since both atoms are neutral and do not feel each other", "No force is needed. It is the arrows of the two ways that add or cancel.", "hidden-force"]],
          solution: [`Count the fermions. ${capital(flow)} has ${flow === "helium-3" ? "2 + 1 + 2 = 5" : "3 + 3 + 3 = 9"}, and ${other} has ${flow === "helium-3" ? "2 + 2 + 2 = 6" : "3 + 4 + 3 = 10"}.`, `Odd means fermion. So for ${flow} the two ways to arrive together subtract.`, `For ${other} they add, and its atoms come in bunches.`],
          sense: "This was seen with helium in 2007, in one and the same apparatus.",
          because: "Far apart in time both kinds arrive like raindrops. Only when two could arrive in the same state do they differ, one up and one down.",
        };
      },
    ],
    3: [
      (r) => {
        const factor = r.pick(["½", "2", "0.9"]), who = r.pick(PEOPLE);
        return {
          question: `${who} imagines a new kind of particle. Whenever two of them are swapped, their amplitude is multiplied by ${factor}. Can such a particle exist in our space?`,
          right: ["No, since two swaps bring everything back, and the amplitude must be back too", `Two swaps would multiply it by ${factor} × ${factor}, and that is not 1.`],
          wrong: [["Yes, if its spin is neither whole nor half", "Spin comes in steps of one half, so there is nothing else. And the argument with two swaps needs no spin.", "side-story"], ["Yes, but it would be neither boson nor fermion", "The numbers must fit with themselves first. After two swaps nothing has changed, and yet every chance would be a different one.", "side-story"], [`No, since a swap can never change the amplitude`, "It can. For fermions a swap turns it around. Only the length has to stay.", "wrong-family"]],
          solution: ["Swap two of them, and swap them again. Every particle is back in its place.", "So the number s for one swap must fulfill s × s = 1.", `With ${factor} that fails. Already after one swap all chances would be changed, although nobody can see a difference.`, "Only +1 and −1 are left."],
          sense: "In a flat layer two swaps need not be the same as nothing. But even there the arrow only turns and never changes its length.",
          because: "Identical means that every chance is the same before and after a swap. A factor of any other size would change the chances at once.",
        };
      },
      (r) => {
        const what = r.pick(["all electrons and all nuclei", "all protons, neutrons and electrons", "all particles in the world"]);
        return {
          question: `Suppose ${what} turned into bosons overnight, with their charges as before. What would happen to a table with a plate on it?`,
          right: ["Both would shrink into one small, very dense lump and set free a huge amount of energy", "Nothing would keep the electrons in high states any more. The more of them there are, the tighter they would sit."],
          wrong: [["Nothing, since the charges hold matter up", "With bosons the charges alone do not do it. Dyson showed that such matter falls together, the tighter the more there is.", "hidden-force"], ["Both would fly apart, since nothing holds the atoms any more", "The nuclei would still pull. The electrons would sit closer than ever, not farther out.", "wrong-family"], ["Only the colors would change", "All shells would be gone, and with them every kind of bond. Wood and china would not exist.", "some-of-the-parts"]],
          solution: ["Today most electrons are in high states, because the low ones are taken. That is why atoms with many electrons are as large as they are.", "As bosons all of them would drop to the lowest state and give off energy.", "Two pieces together could then sit still tighter than each alone. So the plate and the table would fall into one lump."],
          sense: "The minus sign costs us the comfort of low states. In return there are things.",
          because: "In a box of any length ten bosons need only ten times the lowest energy, and ten electrons need 110 times. Without this extra energy nothing holds out against the pull of the charges.",
        };
      },
      (r) => {
        const n = r.pick([3, 4]);
        return {
          question: `Can ${n} electrons sit in one and the same cloud of an atom, if each of them has a spin that points in a direction of its own?`,
          right: ["No, a cloud has room for two, whatever the directions", "Any direction of the spin is made of up and down. So there are only two different states to fill."],
          wrong: [["Yes, since every direction is another state", "Directions that lie between are mixtures of up and down. They are no new places, just as northeast is no third direction beside north and east.", "side-story"], [`Yes, since ${n} different spins can always be told apart`, "Two spins at a slant cannot be told apart with certainty. Only opposite ones can.", "side-story"], ["No, since the charges would push them out", "The charges push the second one just as well, and it stays. The limit is the number of states.", "hidden-force"]],
          solution: ["To fill a cloud with several electrons, each needs a state of its own.", "Along any line a spin is found up or down, with nothing else. All other directions are mixtures of these two.", `So a cloud has two states, and for ${n} electrons ${n === 3 ? "one is" : "two are"} too many.`],
          sense: "If slanted spins gave new places, lithium would be as small as helium.",
          because: "Chemistry answers it. In no atom and no molecule has a cloud ever been found with more than two electrons.",
        };
      },
      (r) => {
        const star = r.pick(["The faint companion of Sirius is a white dwarf. It", "A white dwarf"]);
        return {
          question: `${star} is about as large as the Earth, with the mass of the Sun. Its fire is out, and yet it does not fall together under its own weight. What holds it up?`,
          right: ["Its electrons would have to go to higher states if it shrank", "In less space the waves are shorter, and each state is taken by one only. That costs more energy than gravity can pay."],
          wrong: [["The electrons repel each other with their charge", "The star is neutral. There are as many plus as minus charges, and as a whole they do not push.", "hidden-force"], ["The heat that is still left in it", "It cools for billions of years and does not get smaller. What holds it up works at absolute zero as well.", "side-story"], ["All electrons sit in the lowest state, and that cannot be squeezed", "Then they would be bosons, and gravity would win easily. It is because they are not all down there that the star holds.", "all-at-the-bottom"]],
          solution: ["The star is full of electrons, and they are fermions. Two at most share a wave.", "So most of them are in very high states, with large momentum.", "Make the star smaller, and all the waves get shorter and all the energies rise.", "Gravity gains less than that costs, so the star stays as it is."],
          sense: "It is the same thing that holds up your floor, on a far larger scale. Above about 1.4 times the mass of the Sun even this is not enough.",
          because: "It does not matter that the star gets cold. A gas held up by heat would shrink as it cools, and this one does not.",
        };
      },
      (r) => {
        const metal = r.pick(["copper", "silver", "aluminum", "gold"]);
        return {
          question: `A piece of ${metal} is full of electrons that move freely. In a gas each particle takes its share of the heat. The electrons of ${metal} take up hardly any when it is warmed. Why?`,
          right: ["Most of them have no free state that they could reach with so little energy", "The states just above them are all taken. Only the few near the top can move up."],
          wrong: [["They are too light to carry heat", "In a gas the share of the heat does not depend on the mass of a particle at all.", "chemistry-decides"], ["The electric push holds them in their places", "They move freely. That is why metals carry current so well.", "hidden-force"], ["They are all in the lowest state and stay there, like bosons", "Then a little heat could lift every one of them, since all higher states would be free.", "all-at-the-bottom"]],
          solution: ["The electrons fill the states from below, two to a wave, up to a high level.", "Heat offers each of them only about kT, which is very little compared with that height.", "An electron deep down would have to land in a state just above it. But that one is taken.", "Only those within about kT of the top can take the offer, roughly one in a hundred at room temperature."],
          sense: "This was a great puzzle around 1900. Free electrons that carry current, but no heat worth speaking of: exclusion solved it in 1928.",
          because: "If they did take their share like a gas, a metal would need at least half as much heat again for each degree as it really does.",
        };
      },
      (r) => {
        const who = r.pick(PEOPLE);
        return {
          question: `In helium with one electron raised, the atom has 0.8 eV less energy when the two spins are equal than when they are opposite. ${who} concludes that there is a strong force between spins. What is a better way to say it?`,
          right: ["The spins decide where the electrons may be, and that changes the electric energy", "With equal spins the two keep apart. So they hide less of the nucleus from each other, and it pulls them in closer."],
          wrong: [["The two spins are magnets, and a magnetic force of that size is normal in atoms", "The magnetic energy of the two spins is thousands of times smaller than 0.8 eV.", "hidden-force"], ["Equal spins are the same state, and one state costs less than two", "Equal spins in one state would be forbidden. Here the clouds differ, and so it is allowed.", "side-story"], ["Exclusion is a force that gives off 0.8 eV", "It is no force and has no energy of its own. It only says which arrows cancel.", "hidden-force"]],
          solution: ["There is no strong force between the spins themselves.", "With equal spins the arrows of the two electrons subtract. They are hardly ever close together.", "So each hides less of the nucleus from the other, and the nucleus pulls them in closer.", "That lowers the electric energy by 0.8 eV. It looks as if the spins had done it."],
          sense: "0.8 eV is a third of a photon of green light. That is an electric size. Magnetic ones are a few ten-thousandths of an eV.",
          because: "If the spins turned each other by magnetism, the energy would depend on how they lie to the line between the electrons. It does not. Only equal or opposite counts.",
        };
      },
      (r) => {
        const [x, y] = r.pick([["protons", "neutrons"], ["neutrons", "protons"]] as const);
        return {
          question: `Suppose a proton and a neutron were one and the same kind of particle. How many of them would find room in the lowest state of a nucleus, and what would that do to helium-4?`,
          right: ["Two, and helium-4 would no longer be so stable", `Today there is room for two ${x} and for two ${y} beside them. With one kind only the two spins would be left.`],
          wrong: [["Four as before, since the nuclear force is the same for both", "The force is not the question. Room in a state depends on what can be told apart, and then only the spin would differ.", "hidden-force"], ["As many as you like, since nothing would tell them apart", "That is how bosons behave. For fermions it is the other way around: being identical is just what forbids it.", "wrong-family"], ["One, since no two could ever share the state", "Two may still share it, with opposite spins.", "forgot-two-spins"]],
          solution: ["A place in a state belongs to one kind of particle with one direction of the spin.", "Today there are two kinds and two directions, which makes four places. Helium-4 fills all of them.", "With one kind only two places are left. The other two particles would have to go to a higher state.", "There they would be held much less, and the nucleus would lose its great stability."],
          sense: "So the difference between proton and neutron, small as it is, doubles the room.",
          because: "The electrons show it. There is one kind of them, and so the lowest cloud of an atom is full with two and not with four.",
        };
      },
    ],
  }),
};

export const coach: LessonCoach = {
  lesson: "identical-particles", mistakes, ideas: [tellApart, oddOrEven, crowd, lightFromLight, photonNumber, noRubbing, fillingUp, minusAtWork],
  questions: {
    // Two beams of electrons are prepared so that 80 percent of the pairs that meet have equal spins.
    "1p4ge0i": {
      idea: "tell-apart", level: 2,
      typed: [
        { value: 80, why: "You kept the pairs with equal spins. Those are the ones whose arrows cancel at 90°, so they never arrive.", mistake: "upside-down", work: ["80% of 100 = 80"] },
        { value: 100, why: "That counts every pair like strangers. Pairs with equal spins cannot be told apart, and at 90° their two arrows cancel.", mistake: "like-strangers", work: ["All 100 arrive."] },
        { value: 180, why: "Twice as many is what bosons would give. Electrons have spin one half, and their arrows subtract.", mistake: "wrong-family", work: ["2 × 80 = 160", "160 + 20 = 180"] },
        { value: 10, why: "You halved the pairs with opposite spins. But up-down and down-up are both strangers, and all of them count in full.", mistake: "some-of-the-parts", work: ["20 / 2 = 10"] },
      ],
      solution: ["Sort the pairs into two groups.", "80 percent have equal spins. Nothing can tell those two electrons apart, so there is one end with two ways. At 90° the two arrows are equal, and for electrons they subtract: nothing arrives.", "20 percent have opposite spins. The spin in the counter tells which one it is, so these are two ends, and the chances add as for different particles.", "So of the 100 only the 20 percent come: 20 an hour."],
      sense: "With all spins equal the counter would be silent. With ordinary beams it would get 50. So 20 says that the spins are partly lined up.",
    },
    // Count protons, neutrons and electrons. Which of these whole atoms is a fermion?
    dvzte7: {
      idea: "odd-or-even", level: 1, options: [{ mistake: "some-of-the-parts", work: ["The nucleus alone has 1, which is odd."] }, { mistake: "chemistry-decides" }, null],
      solution: ["Protons, neutrons and electrons are all fermions. When two atoms are swapped, each of them brings one minus sign.", "Hydrogen: 1 + 1 = 2. Even, so the minus signs cancel.", "Helium-4: 2 + 2 + 2 = 6. Even as well.", "Helium-3: 2 + 1 + 2 = 5. Odd, so one minus sign is left. That makes it a fermion."],
      sense: "In a whole atom protons and electrons are equally many, so the neutrons decide alone. Helium-3 has one, an odd number.",
    },
    // Take three particles that do not care about each other.
    xgvlpm: {
      idea: "crowd", level: 1,
      typed: [
        { value: 3, why: "Three particles do not make it three times as likely. Count the ways to share them out over three places: 3 × 2 × 1.", mistake: "grows-evenly", work: ["3 × 1 = 3"] },
        { value: 1, why: "That is the chance for strangers. For bosons all the ways lead to the same end, and their arrows add before squaring.", mistake: "like-strangers", work: ["Still 1 in 1,000"] },
        { value: 36, why: "6² = 36 is right for the bosons, if one way alone counts as 1. But strangers have 6 ways too, so compare 36 with 6.", mistake: "stopped-early", work: ["(6 a b c)² = 36 |a b c|²"] },
        { value: 9, why: "You squared the number of particles. What is squared is the number of ways, and that is 6. Then it is compared with 6.", mistake: "upside-down", work: ["3² = 9"] },
      ],
      solution: ["Think of three states that lie close together, with one particle going to each.", "The first particle can take any of 3, the next any of the 2 that are left, the last only 1: 3 × 2 × 1 = 6 ways.", "Strangers: 6 different ends, so 6 equal chances. Bosons: one end with 6 equal arrows, which gives 6² = 36.", "36 / 6 = 6 times as likely. So instead of 1 in 1,000 it is 6 in 1,000."],
      sense: "It must be more than 1, since bosons like company, and it is still rare.",
    },
    // What makes a laser work?
    "171q394": {
      idea: "light-from-light", level: 1, options: [null, { mistake: "side-story" }, { mistake: "side-story" }],
      solution: ["Photons are bosons. If n of them are in a state, an atom gives the next one into it (n + 1) times as readily as into an empty one.", "So each photon makes it likelier that lifted atoms give out more, in the same direction, with the same color and in step.", "If more atoms are up than down, more photons are made than swallowed. The new ones call forth still more, and the light grows like an avalanche."],
      sense: "Mirrors help, because they keep the photons in the same state for longer. But mirrors alone never made a beam.",
    },
    // For some microwave in a very cold box, e^(h f/(k T)) is 1.25.
    ns4dgi: {
      idea: "photon-number", level: 1,
      typed: [
        { value: 0.8, why: "You turned 1.25 upside down without taking away the 1 first. That gives n/(n + 1), the share of atoms that are up, and not n.", mistake: "lost-the-one", work: ["1 / 1.25 = 0.8"] },
        { value: 0.25, why: "That is the bottom of the fraction. Now divide 1 by it.", mistake: "upside-down", work: ["1.25 − 1 = 0.25"] },
        { value: 0.444, why: "The 1 is taken away and not added. With a plus, no state could ever hold even half a photon on average, however cheap it is.", mistake: "upside-down", work: ["1 / (1.25 + 1) = 0.444"] },
        { value: 4.48, why: "You took the logarithm to find the price of a photon, 0.223 kT, and then gave the wave the energy kT. That is the old theory. It comes near, but not all the way.", mistake: "every-wave-kt", work: ["ln 1.25 = 0.223", "1 / 0.223 = 4.48"] },
      ],
      solution: ["Planck's rule gives the average number of photons in one state: n = 1 / (e^(h f/(k T)) − 1).", "Take away 1: 1.25 − 1 = 0.25.", "Turn it upside down: 1 / 0.25 = 4 photons.", "Check it in the first line, N₁ n = N₂ (n + 1): n/(n + 1) = 4/5 = 0.8, and N₂/N₁ = 1/1.25 = 0.8."],
      sense: "The photon is cheap here, less than a quarter of kT. So there are several, even in the cold.",
    },
    // At 1 degree above absolute zero, helium-4 flows without friction and helium-3 does not.
    "13hpxxm": {
      idea: "odd-or-even", level: 2, options: [null, { mistake: "chemistry-decides" }, { mistake: "chemistry-decides" }],
      solution: ["Count the fermions in a whole atom. Helium-4: 2 protons, 2 neutrons, 2 electrons, which is 6. Helium-3: 2 + 1 + 2 = 5.", "Six is even, so helium-4 is a boson. A large crowd of its atoms can share one state, and that is what lets it flow without friction.", "Five is odd, so helium-3 is a fermion. No two of its atoms are ever in the same state, and there is no crowd.", "Only far colder, at a few thousandths of a degree, do its atoms join in pairs. A pair holds ten fermions, an even number, and then helium-3 flows freely too."],
      sense: "Weight cannot be the reason. A lighter atom has a longer wave, and that would make it easier to share a state, not harder.",
    },
    // Think of a liquid of bosons that do not push on each other at all.
    "11ktu7u": {
      idea: "no-rubbing", level: 2, options: [{ mistake: "crowd-is-enough" }, null, { mistake: "side-story" }],
      solution: ["Friction means that the stone stirs something up and pays for it with energy and momentum. When it gives away the momentum p, it loses the energy V p.", "In this liquid the cheapest thing is a single atom. It costs ε = p²/(2m), so the stone needs the speed ε/p = p/(2m).", "For a gentle kick p is small, and then this speed is as small as you like.", "So there is always an atom that even a slow stone can knock out, and it is slowed down. The crowd alone does not protect it."],
      sense: "In real helium the atoms push each other. A nudge becomes sound, with ε/p = 238 m/s for every size of kick, and a slow stone cannot pay that.",
    },
    // What would atoms be like if electrons were bosons?
    "1h88ok0": {
      idea: "filling-up", level: 1, options: [{ mistake: "some-of-the-parts" }, null, { mistake: "wrong-family" }],
      solution: ["Bosons may share a state, and they even like to. So nothing would keep the electrons out of the lowest one.", "All of them would sit in the smallest cloud, close to the nucleus.", "Then there would be no shells and no loose outer electrons. But it is the outer electrons that make salt, water and wood.", "All elements would be small, tightly closed and much alike, somewhat like helium."],
      sense: "Compare carbon, with 6 electrons. Two sit at the bottom and four farther out, and with these four it builds everything that lives.",
    },
    // A proton and a neutron hold together, but only with their spins parallel.
    uahdm1: {
      idea: "minus-at-work", level: 2, options: [{ mistake: "hidden-force" }, { mistake: "hidden-force" }, null],
      solution: ["The nuclear force pulls best when the spins are parallel, and only then is it strong enough to hold two particles together.", "A proton and a neutron may both be in the lowest state with parallel spins, because they are different kinds.", "Two neutrons with parallel spins would be the same in everything. Two fermions are never in the same state, so that is excluded.", "They may only try with opposite spins, and that pull is a little too weak."],
      sense: "Charge plays no part: neither the proton nor the neutron is held by it, and the neutron has none.",
    },
  },
};
