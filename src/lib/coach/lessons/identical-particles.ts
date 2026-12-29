/** The coach for "Identical particles". See README.md in the folder above. */
import type { Random } from "../random";
import { fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, BOLTZMANN, capital, LIGHT, many, num, PEOPLE, PLANCK, plus, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "like-strangers", habit: "adding", name: "Counted them like different particles",
    thinking: "There are two ways it can happen, each with its own chance, and chances of different ways add up. For dice, coins, or any two things you could put a mark on, that's exactly right.",
    why: [
      "Put two dollars into a bank account and take one out. Which of the two was it? The bank isn't hiding the answer from you. There are two dollars in the account, but there's no first one and no second one, and identical particles are like that.",
      "If there were a hidden mark, we'd see it in the count. Two electrons with equal spins would reach a counter at 90° just as often as two different particles do, and they never get there. So both ways lead to one and the same end, and you add or subtract the arrows before you square: (1 + 1)² = 4 or (1 − 1)² = 0, but not 1 + 1 = 2.",
    ],
    fix: "Ask whether anything in the world could tell the two ends apart. If nothing could, it's one end with two ways, so combine the arrows first and then square.",
    always: "If nothing can tell them apart, combine the arrows first.",
  },
  {
    id: "took-strangers-for-twins", habit: "limits", name: "Treated different spins as identical",
    thinking: "They're the same kind of particle, so they must be identical. The rule for identical particles had just worked so well, and a spin pointing the other way looks like a small detail.",
    why: [
      "It may be small, but you can check it. Afterward the electron in the counter has spin up or spin down. Those are two different ends, just as different as helium in the counter and neon in the counter.",
      "Take two white balls, one with a tiny dot of ink on it. You don't have to look at the dot. It's enough that somebody could, because that already makes “the dotted one is here” and “the plain one is here” two different results.",
    ],
    fix: "Compare everything you could find out at the end, both the kind of particle and its spin. The arrows only combine if all of it matches.",
    always: "Same kind and same spin: only then do the arrows combine.",
  },
  {
    id: "wrong-family", habit: "names", name: "Used the rule for the other family",
    thinking: "In both families the particles can't be told apart, and in both you combine the arrows before you square. So it's easy to use the plus of one family where the minus of the other belongs.",
    why: [
      "Send both particles into the same state, where the two arrows are equal. With a plus you get 2 f, and the state fills up with more and more particles, like light in a laser. With a minus you get f − f, which is nothing, and that's the electron that finds no room in an atom.",
      "If electrons used the plus, every electron in an atom would sit at the bottom, and there'd be no salt, no water and no you. So the minus has to be theirs.",
    ],
    fix: "Decide on the family first. Electrons, protons and neutrons have spin one half, and they subtract. Photons add, and so does anything built from an even number of fermions.",
    always: "Electrons, protons, neutrons: minus. Photons and even groups: plus.",
  },
  {
    id: "some-of-the-parts", habit: "part", name: "Counted only some of the parts",
    thinking: "One part stands out, so that's what gets counted. It may be the heavy nucleus, the electrons that do the chemistry, or the first case that comes to mind, and the others are easy to forget.",
    why: [
      "One missing part can flip the answer. The nucleus of lithium-6 has 3 protons and 3 neutrons, which makes six, an even number. Add the 3 electrons and the atom has nine, which is odd. So the bare nucleus is a boson, but the whole atom is a fermion.",
      "It's the same when you count ways, or gains and losses. Toss two coins, and you get one head and one tail in half of the tosses, not a quarter, because it can happen in two ways. If you count only one of them, you lose half the answer.",
    ],
    fix: "Before you calculate, list everything: every part of the atom, every way to the same end, everything that adds and everything that takes away.",
    always: "Write down the whole list first, then count.",
  },
  {
    id: "chemistry-decides", habit: "names", name: "Judged by weight, charge or chemistry",
    thinking: "You'd expect things with the same name, the same chemistry or nearly the same weight to behave alike. And if they don't, weight or charge seems like the natural place to look. Most of the time in daily life, that works.",
    why: [
      "Look at potassium. Potassium-39 is a boson, potassium-40 is a fermion, and potassium-41 is a boson again. The weight goes up by about the same amount each time, but the family flips back and forth. Something that grows smoothly can't do that. Odd and even can.",
      "The chemistry is the same for all three, since each has 19 protons and 19 electrons. The only difference is one more neutron each time, and it brings one more minus sign.",
    ],
    fix: "Don't worry about how heavy it is or what it reacts with. Count the fermions in it, and check whether the number is odd or even.",
    always: "Heavy or light doesn't matter. Odd or even does.",
  },
  {
    id: "lost-the-one", habit: "part", name: "Lost the 1",
    thinking: "Next to the other number the 1 looks like a small extra, so it slips away. And when there are a great many photons, it really does hardly matter.",
    why: [
      "Look at the other extreme, an empty state. If the chance went with n alone, an atom in the dark could never give off light, and you could never turn on a lamp. The first photon comes from the 1.",
      "It's the same in Planck's formula. Let a photon cost a tenth of kT, so that the power of e is 1.105. Subtract the 1 and the bottom is 0.105, which gives 9.5 photons. If you forget to subtract it, you get only 0.9. For slow waves the 1 makes nearly all the difference.",
    ],
    fix: "Use n + 1 for giving off light, n for absorbing it, and the power of e minus 1 in Planck's formula. Then test each one with an empty state or a very full one.",
    always: "Try it with zero photons and see what the 1 does.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Assumed it grows in proportion",
    thinking: "Three of them, so three times as much. Half the width, so twice as much. Prices and distances work like that all day long, so it feels like a safe bet.",
    why: [
      "Seat three friends on three chairs in every possible order. The first friend has 3 choices, the next has 2 and the last has 1, so there are 6 orders, not 3. With four friends there are 24.",
      "Or squeeze an electron into half the width. Its wave is half as long, so its momentum is twice as big. But the energy goes with the square of the momentum, and 2 × 2 = 4.",
    ],
    fix: "Before you scale anything, ask how it grows. Ways to arrange things multiply, and kinetic energy goes with a square.",
    always: "Before you scale, count the ways or look for a square.",
  },
  {
    id: "hidden-force", habit: "cause", name: "Looked for a force",
    thinking: "When things gather, it looks as if something pulls them together, and when they stay apart, it looks as if something pushes. Electrons even have a charge, so a push is the first thing you'd think of.",
    why: [
      "Cross the beams of two flashlights. They go right through each other, because photons don't pull or push on one another, and yet photons love to share a state. Neutrons have no charge at all, and still two of them with equal spins avoid each other, just as electrons do.",
      "So a force can't be the reason. It's the way the arrows add up. For bosons they help each other and for fermions they cancel, and that makes the counts higher or lower.",
    ],
    fix: "Don't ask who's pushing. Ask how many ways there are, and whether their arrows add or cancel.",
    always: "Nobody pulls and nobody pushes. Ask how the arrows add up.",
  },
  {
    id: "all-at-the-bottom", habit: "limits", name: "Put them all at the bottom",
    thinking: "Water, marbles, a tired hiker: everything settles as low as it can. So it seems that all the electrons belong in the lowest state too, and if they were bosons, you'd be right.",
    why: [
      "Then every atom would be like helium, small and not interested in reacting. But sodium has one electron so loose that a flame is enough to disturb it, and that makes the yellow light you see in many street lamps. It's that far out because there's no room farther in.",
      "Try putting two electrons with equal spins into one state. The arrow for the first here and the second there is a b, and the arrow for the other way around is a b too. With the minus sign you get a b − a b = 0, so it never happens.",
    ],
    fix: "Fill the states from the bottom, two electrons to a cloud with opposite spins. When a level is full, the next electron has to go higher.",
    always: "Two to a cloud with opposite spins, then on to the next level.",
  },
  {
    id: "forgot-two-spins", habit: "part", name: "Forgot that each place counts twice",
    thinking: "You counted the clouds or the waves themselves, and each one looks like a single place. It's easy to forget that a spin can point two ways, or that light can vibrate in two directions.",
    why: [
      "Look at helium. If a cloud held only one electron, helium's second one would sit far out and come off easily, the way it does in lithium. But no atom holds on to its electrons more tightly than helium, because both are in the lowest cloud.",
      "They're allowed to be there because their spins are opposite. A state is everything there is to say about a particle, so “this cloud, spin up” and “this cloud, spin down” are two states. There's no third direction of spin, so it stops at two.",
    ],
    fix: "Read “state” as “how it moves, where it is, and which way its spin points.” Then every cloud and every wave has two places.",
    always: "Spin is part of the state. Two spins, two places.",
  },
  {
    id: "every-wave-kt", habit: "limits", name: "Gave every wave its share kT",
    thinking: "When things are hot, everything gets the same share of the energy, kT. That's true for atoms in a gas and nearly true for slow waves, so you used it here as well.",
    why: [
      "Then the room you're in would be blazing. There are more kinds of violet waves than red ones, and far more kinds of X-rays. If each of them held kT, your walls would pour out violet light and X-rays all night long. But at night they're dark.",
      "Light comes in lumps. At room temperature one photon of green light costs about 90 times kT, and heat can hardly ever pay that. So this wave is almost always empty, and its share is far below kT.",
    ],
    fix: "First compare the cost of one photon with kT. The old rule is nearly right only if the photon is much cheaper than that.",
    always: "First ask what one photon costs, measured in kT.",
  },
  {
    id: "crowd-is-enough", habit: "part", name: "Relied on the crowd alone",
    thinking: "The crowd draws each atom back into the shared state by the factor n + 1, and n is enormous. So it sounds as if a crowd like that should always flow without friction.",
    why: [
      "Look at it from the stone's side. It slows down if it can hand over energy and momentum. If the atoms don't push on each other, it can knock out a single one as gently as it likes. Half the momentum costs only a quarter of the energy, so there's always something it can afford.",
      "In real helium the neighbors move along, and every gentle nudge becomes sound. Then half the momentum costs half the energy. Nothing is cheap anymore, and that's what lets a slow flow run without friction.",
    ],
    fix: "Ask two questions. Is there a crowd in one state, and what's the cheapest thing a stone can stir up in it?",
    always: "Crowd or not, ask what the stone can stir up.",
  },
  {
    id: "cheapest-energy", habit: "names", name: "Paid only one of the two costs",
    thinking: "Whatever costs the least gets stirred up first. That sounds like common sense, so you looked at one number by itself and didn't check whether the energy and the momentum can both be paid at the same time.",
    why: [
      "A stone can't hand over energy alone. Whatever it stirs up has to carry off momentum too, and a heavy stone with speed V that gives up the momentum p loses the energy V p, no more and no less.",
      "Imagine a store where you're allowed to pay only 4 dollars per kilogram. You can't get a 10-dollar item that weighs 1 kg, but you can get a 20-dollar item that weighs 5 kg.",
    ],
    fix: "Divide the energy by the momentum for each thing. The smallest ratio is the speed at which friction can begin.",
    always: "Compare energy divided by momentum, not energy alone.",
  },
  {
    id: "side-story", habit: "cause", name: "Took a side story for the reason",
    thinking: "What you picked is part of how we picture these things, so it comes to mind first. It sounds right, and it may even play a part, but it isn't what decides the question here.",
    why: [
      "You can test a reason by taking it away. Remove the mirrors from a laser and send light once through a long tube of excited atoms, and it still gets stronger, all in step. Remove the excited atoms instead, and the best mirrors in the world only pass around the light you put in.",
      "You can also keep the reason and see whether the effect shows up elsewhere. Red bulbs and red paint are everywhere, and none of them makes a beam like a laser.",
    ],
    fix: "For each explanation ask two things. Without it, would the effect stop? And if you had only that, would the effect happen?",
    always: "Take the reason away in your mind. Is the effect gone too?",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers and a good idea of what goes with what. Then one step went wrong: dividing instead of multiplying, a plus for a minus, a square, a root or a ½ that doesn't belong there, or the wrong one of two numbers.",
    why: [
      "There's a quick test. Make one number very large and ask in words what should happen. If a photon costs a lot, there have to be few of them. If your formula gives many, a fraction is upside down.",
      "It also helps to put your answer back in. If you say there are 4 photons, then n/(n + 1) is 4/5, and that has to be the number of atoms in the upper level divided by the number in the lower one. See whether both sides of the first line agree.",
    ],
    fix: "Say in words which way the answer should go when one number grows, then check that your formula does the same.",
    always: "Make one number huge and watch which way the answer goes.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "The number you found is right, and you need it. But it's a step along the way, and it took enough work to feel like the end.",
    why: [
      "Say in words what your number is, with its unit. “0.6 is the arrow” isn't a chance yet, and “5 kinds of waves fit” isn't a number of photons yet.",
      "In quantum mechanics there's nearly always one more step at the end, the square. An arrow 0.6 long means a chance of 0.36, and the two are only the same for 0 and 1.",
    ],
    fix: "Before you answer, say what your number measures and in what unit, and compare that with the last sentence of the question.",
    always: "Name your number, then read the last sentence again.",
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
  id: "tell-apart", name: "Identical or different?",
  spot: "Two particles collide and a counter stands at 90° or some other angle. You're told what different particles would give, or how the spins point.",
  teach: [
    "Compare two dollar bills with two dollars in a bank account. Each bill has a serial number, so when you hand one over, you can say which one it was. The dollars in the account have no numbers. If you spend one, nobody can say which one it was, because there's nothing to say.",
    "If you swap two bills, you have a new situation, but if you swap two dollars in the account, it's the same account as before. So “the first one here, the second one there” and the other way around aren't two ends. They're two ways to one end, and that means we combine the arrows before we square.",
    "Let each arrow be 1 long, as at 90°. Different particles give 1 + 1 = 2. Bosons give (1 + 1)² = 4, twice as many, and fermions give (1 − 1)² = 0. Notice that the average of 4 and 0 is 2 again. At every angle, different particles are exactly halfway between the two families.",
    "Opposite spins are like serial numbers, because somebody could read them. So when a beam has mixed spins, sort the pairs first. Pairs with equal spins are true twins, and all the others count like different particles. Work out each group by itself and then add the counts.",
  ],
  see: {
    demo: { plot: "twins" },
    guess: "Leave the electric push at 0 and set the angle to 60°. Different particles give 4.44 there, and twins that add give 7.11. What will the twins that subtract give? Make a guess from these two numbers and then read it off. After that, go to 90° and raise the push.",
    saw: "They give 1.78, which is as far below 4.44 as 7.11 is above it. At 90° you get 2, 4 and 0, no matter how big the push is. But at 60° a push of 2 turns things around. Now the twins that add give less, 2.88, and the ones that subtract give 6.01. Different particles are still halfway between.",
  },
  plan: [
    "Ask what you could find out at the end, the kind of particle and its spin. Sort the pairs into identical and different.",
    "If they're different, square each arrow and then add.",
    "If they're identical, combine the arrows first, with a plus for bosons and a minus for fermions, and then square.",
    "In a mixed beam, give each group its share and add the counts.",
  ],
  say: {
    ask: "If nobody can tell two electrons apart, how could an experiment ever show that they're identical?",
    points: ["With a hidden mark, there would be two different ends", "Then the chances would add, and electrons would show up at 90°", "With equal spins, none ever do", "So nature itself sees no difference"],
    model: "You count at 90°. If each electron had a mark, even one we can't see, then “this one in the counter” and “that one in the counter” would be two different ends. Their chances would add, and some electrons would arrive. But with equal spins none ever does. The two arrows have canceled, and they can only cancel if both ways lead to exactly the same end. So there is no mark.",
  },
  step: "The same in every way",
  before: { lesson: "amplitudes", what: "when amplitudes add and when chances add, and the two nuclei that collide near a counter" },
  make: (r, level): Made | null => {
    const C = r.pick([20, 30, 40, 50, 60, 80, 90, 100, 120, 150, 160, 200, 240, 300]), per = r.pick(["an hour", "a minute", "a day"]);
    const setting = `If they were two different kinds of particle with the same push between them, a counter at 90° would get ${C} ${per}`;
    if (level === 1) {
      const kind = r.int(0, 4);
      if (kind === 0) {
        const pair = r.pick(ADD);
        return {
          question: `Two beams of ${pair} collide head-on. ${setting}. How many does it really get?`,
          right: { value: 2 * C, why: `They're bosons without spin, so nothing tells them apart. The arrows add first and give (1 + 1)² = 4, where different particles give 1 + 1 = 2. That's twice ${C}.` },
          wrong: [
            miss(C, "like-strangers", "That would take two different ends. But nobody can say which of the two is in the counter, so there's only one end.", "1 + 1 = 2, as for different particles", `So ${C}`),
            miss(4 * C, "stopped-early", `Four is right if you compare with one way alone. But the ${C} already includes both ways, so the factor is 4 / 2 = 2.`, "(1 + 1)² = 4", `4 × ${C} = ${num(4 * C)}`),
            miss(0, "wrong-family", "The arrows would cancel for fermions. But these nuclei are built from an even number of fermions, so they add.", "1 − 1 = 0"),
          ],
          typed: { unit: per, hint: "Give each way an arrow of length 1. What do different particles give, and what do you get if you add the two arrows before squaring?" },
          solution: ["At 90° there are two ways to make the counter click, and their arrows are equal. Let each one be 1 long.", `Different particles have two different ends: 1² + 1² = 2, and that's the ${C} ${per}.`, `These nuclei have one end with two ways, and they're bosons, so (1 + 1)² = 4. That's twice as much, ${2 * C} ${per}.`],
          sense: "They don't come out of nowhere. The extra ones at 90° are missing in other directions.",
          proof: () => 2 * C - (C / 2) * tipToTail(1, 1, 0, -1),
        };
      }
      if (kind === 1) {
        const pair = r.pick(SUBTRACT);
        return {
          question: `Two beams of ${pair} collide head-on. In one beam all the spins are up, in the other they're all down, and the collision doesn't change them. ${setting}. How many does it really get?`,
          right: { value: C, why: `The spin tells you which one is in the counter. So there are two different ends and the chances add, just as for different particles: ${C}.` },
          wrong: [
            miss(0, "took-strangers-for-twins", "You only get nothing if the spins are equal. Here the spin of the one in the counter gives away which one it is.", "1 − 1 = 0"),
            miss(2 * C, "wrong-family", "That's what identical bosons would give. These aren't bosons, and their spins even tell them apart.", `(1 + 1)² = 4, so 2 × ${C} = ${2 * C}`),
            miss(C / 2, "took-strangers-for-twins", "Half is right for an ordinary beam, where half of the pairs have equal spins. Here none of them do.", `${C} / 2 = ${num(C / 2)}`),
          ],
          typed: { unit: per, hint: "Could anybody find out afterward which of the two is in the counter?" },
          solution: ["Look at the end. There's a particle in the counter, and you could check its spin.", "If it's up, it came from the first beam, and if it's down, from the second. So there are two different ends.", `For different ends the chances add, just as for different kinds of particle: ${C} ${per}.`],
          sense: "Nobody actually has to check the spin. It's enough that somebody could.",
          proof: () => (C / 2) * (tipToTail(1, 0, 0, 1) + tipToTail(0, 1, 0, 1)),
        };
      }
      if (kind === 2) {
        const pair = r.pick(SUBTRACT);
        return {
          question: `Two ordinary beams of ${pair} collide head-on, each with an even mix of spins up and down. ${setting}. How many does it really get?`,
          right: { value: C / 2, why: `Half of the pairs have equal spins, and those never get to 90°. The other half count like different particles, so it's half of ${C}.` },
          wrong: [
            miss(C, "like-strangers", "That would be right if every pair could be told apart. But half of the pairs have equal spins, and those can't.", `Every pair counted as different: ${C}`),
            miss(0, "took-strangers-for-twins", "Only pairs with equal spins give nothing, and half of the pairs have opposite spins.", "1 − 1 = 0 for every pair"),
            miss(2 * C, "wrong-family", "Twice as many is what bosons give. These have spin one half, so their arrows subtract.", `2 × ${C} = ${2 * C}`),
          ],
          typed: { unit: per, hint: "There are four kinds of pairs: up-up, down-down, up-down and down-up. What does each kind give at 90°?" },
          solution: ["There are four kinds of pairs, all equally common: up-up, down-down, up-down and down-up.", "In the first two kinds, nothing tells the particles apart. Their arrows are equal and subtract, so none of them arrive at 90°.", `In the last two, the spin tells them apart, so they count like different particles. That's half of all pairs: ${C} / 2 = ${num(C / 2)} ${per}.`],
          sense: "An ordinary beam gives half of what different particles give. If you ever get less, the spins are partly lined up.",
          proof: () => C * strangersIn(50, 50),
        };
      }
      if (kind === 3) {
        const pair = r.pick(ADD), M = 2 * C;
        return {
          question: `Two beams of ${pair} collide head-on, and a counter at 90° gets ${M} ${per}. How many would it get if the two beams were different nuclei with exactly the same push between them?`,
          right: { value: C, why: `Identical bosons give (1 + 1)² = 4 where different particles give 1 + 1 = 2. So different nuclei give half as many: ${C}.` },
          wrong: [
            miss(M, "like-strangers", "The push is the same, but the counting isn't. With different nuclei there are two ends, and with identical ones there's only one.", `Same push, so the same ${M}`),
            miss(M / 4, "stopped-early", "A quarter is what just one of the two ways would give. Different nuclei still have both.", `${M} / 4 = ${num(M / 4)}`),
            miss(2 * M, "upside-down", "You went the wrong way. The identical ones are the ones that arrive more often at 90°.", `2 × ${M} = ${num(2 * M)}`),
          ],
          typed: { unit: per, hint: "Which gives more at 90°, identical bosons or different particles, and by what factor?" },
          solution: ["Let the arrow for each way be 1 long.", `Identical bosons give (1 + 1)² = 4, and that's the ${M} ${per}.`, `Different nuclei give 1² + 1² = 2, which is half as much, so ${C} ${per}.`],
          sense: "So the electric push alone doesn't settle the count. It also matters whether you could tell the two apart.",
          proof: () => ((M / 4) * (tipToTail(1, 1, 0, 1) + tipToTail(1, 1, 0, -1))) / 2,
        };
      }
      const L = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45]), pair = r.pick(ADD);
      return {
        question: `Two ${pair} collide. At 90° each of the two ways has an arrow ${L} long, and both arrows point the same way. What's the chance that the counter gets one of them?`,
        right: { value: 4 * L * L, why: `They're identical bosons, so add first: ${L} + ${L} = ${num(2 * L)}. Squared, that's ${num(4 * L * L)}.` },
        wrong: [
          miss(2 * L * L, "like-strangers", "You squared each arrow by itself. That's right for two different ends, but here nobody could tell the ends apart.", `${L}² + ${L}² = ${num(2 * L * L)}`),
          miss(2 * L, "stopped-early", "That's the arrow for both ways together. The chance is its square.", `${L} + ${L} = ${num(2 * L)}`),
          miss(L * L, "stopped-early", "That's just one way, and there are two ways to make the counter click.", `${L}² = ${num(L * L)}`),
        ],
        typed: { unit: "", hint: "There's one end with two ways. What comes first, adding or squaring?" },
        solution: ["The two nuclei are identical and have no spin, so nobody can say which one is in the counter. That makes it one end with two ways.", `So we add the arrows first: ${L} + ${L} = ${num(2 * L)}.`, `Then we square: ${num(2 * L)}² = ${num(4 * L * L)}.`],
        sense: `Two different nuclei would give half as much, ${num(2 * L * L)}.`,
        proof: () => 2 * (2 * L * L) - tipToTail(L, L, 0, -1),
      };
    }
    if (level === 2) {
      const kind = r.int(0, 3), [a, b] = r.pick([[3, 1], [4, 1], [5, 1], [5, 2], [4, 2], [5, 3], [6, 2], [7, 2], [7, 3], [6, 1], [8, 3], [9, 2]] as const);
      if (kind === 0) {
        const p = r.pick([10, 15, 20, 25, 30, 35, 40, 60, 65, 70, 75, 80, 85, 90, 95]), pair = r.pick(SUBTRACT), value = (C * (100 - p)) / 100;
        return {
          question: `Two beams of ${pair} are prepared so that ${p}% of the pairs that collide have equal spins, and the rest have opposite spins. ${setting}. How many does it really get?`,
          right: { value, why: `The ${p}% with equal spins give nothing at 90°. The other ${100 - p}% count like different particles, and that's ${num(value)}.` },
          wrong: [
            miss((C * p) / 100, "upside-down", "You kept the pairs with equal spins, but those are the ones that never arrive.", `${p}% of ${C} = ${num((C * p) / 100)}`),
            miss(C, "like-strangers", "That treats every pair as different particles. The pairs with equal spins can't be told apart, and at 90° their arrows cancel.", `All ${C} arrive.`),
            miss(C * (1 + p / 100), "wrong-family", `Bosons with equal spins would give twice as much. But these particles have spin one half, so their arrows subtract.`, `2 × ${num((C * p) / 100)} + ${num(value)} = ${num(C * (1 + p / 100))}`),
          ],
          typed: { unit: per, hint: "Take the two groups separately. What do pairs with equal spins give at 90°?" },
          solution: [`Sort the pairs. ${p}% have equal spins and ${100 - p}% have opposite spins.`, "With equal spins, nobody can tell the two apart. The arrows are equal at 90° and they subtract, so nothing arrives.", `With opposite spins, the spin tells you which one is in the counter, so they count like different particles. That's ${100 - p}% of ${C}, or ${num(value)} ${per}.`],
          sense: "So counting at 90° is a way to measure how well the spins are lined up.",
          proof: () => (C / 2) * ((p / 100) * tipToTail(1, 1, 0, -1) + (1 - p / 100) * (1 + 1)),
        };
      }
      if (kind === 1) {
        const miss2 = r.pick([5, 10, 15, 20, 25, 30, 35, 40]), got = (C * miss2) / 100, pair = r.pick(SUBTRACT);
        return {
          question: `Two beams of ${pair} collide, and a counter at 90° gets ${num(got)} ${per}. Two different kinds of particle with the same push would give ${C}. What percent of the pairs have equal spins?`,
          right: { value: 100 - miss2, why: `Only pairs with opposite spins arrive, and ${num(got)} / ${C} is ${miss2}%. The other ${100 - miss2}% have equal spins.` },
          wrong: [
            miss(miss2, "stopped-early", "That's the share with opposite spins. The question asks for the others.", `${num(got)} / ${C} = ${miss2}%`),
            miss(100 - miss2 / 2, "took-strangers-for-twins", "Pairs with opposite spins count exactly like different particles. They give the full count and not twice that, so there's nothing to divide by 2.", `${miss2}% / 2 = ${num(miss2 / 2)}%`, `100% − ${num(miss2 / 2)}% = ${num(100 - miss2 / 2)}%`),
            miss((100 - miss2) / 2, "some-of-the-parts", "Up-up and down-down both count as equal spins, so don't cut their share in half.", `${100 - miss2}% / 2 = ${num((100 - miss2) / 2)}%`),
          ],
          typed: { unit: "%", hint: "Which pairs can get to the counter at 90° at all?" },
          solution: ["Pairs with equal spins never get to 90°, because their two arrows cancel there.", `So all ${num(got)} come from pairs with opposite spins, and those count like different particles. Their share is ${num(got)} / ${C} = ${miss2}%.`, `The rest have equal spins, and that's 100 − ${miss2} = ${100 - miss2}%.`],
          sense: "If all the spins were equal, the counter would be silent, and with ordinary beams it would show half.",
          proof: () => solve((s) => C * (1 - s / 100) - got, 0, 100),
        };
      }
      const same = r.chance(0.5), way = same ? "point the same way" : "point in opposite directions", sum = (a + b) ** 2, diff = (a - b) ** 2, apart = a * a + b * b;
      if (kind === 2) {
        const boson = r.chance(0.5), pair = boson ? r.pick(ADD) : `${r.pick(SUBTRACT)} with equal spins`, long = boson === same, value = long ? sum : diff;
        return {
          question: `Two ${pair} collide, and there's a counter at an angle other than 90°. One way to get there has an arrow of length ${a}, the other has one of length ${b}, and the two arrows ${way}. In these units, how big is the count?`,
          right: { value, why: `${boson ? "Bosons add" : "Fermions subtract"}, and the arrows ${way}. ${same === boson ? "So" : boson ? "So one cancels part of the other:" : "The minus sign flips one of them, so"} ${long ? `${a} + ${b} = ${a + b}` : `${a} − ${b} = ${a - b}`}, and squared that's ${value}.` },
          wrong: [
            miss(apart, "like-strangers", "You squared each arrow by itself. That's only right for particles you can tell apart.", `${a}² + ${b}² = ${apart}`),
            miss(long ? diff : sum, "wrong-family", boson ? `Bosons add, so nothing gets flipped. Look again at how the two arrows point.` : `Fermions subtract, and subtracting an arrow means flipping it around and then adding.`, `${long ? `${a} − ${b} = ${a - b}` : `${a} + ${b} = ${a + b}`}, squared ${long ? diff : sum}`),
            miss(long ? a + b : a - b, "stopped-early", "That's the length of the arrow for both ways together. The count goes with its square.", `${long ? `${a} + ${b} = ${a + b}` : `${a} − ${b} = ${a - b}`}`),
          ],
          typed: { unit: "", hint: `They're identical, so combine the arrows first. ${boson ? "Bosons add." : "Fermions subtract, so flip one arrow around and then add."}` },
          solution: ["Nobody can tell the two apart, so there's one end with two ways. That's why we combine the arrows before squaring.", boson ? `Bosons add. The arrows ${way}, so together they're ${same ? `${a} + ${b}` : `${a} − ${b}`} = ${same ? a + b : a - b} long.` : `Fermions subtract, so flip one arrow around and then add. The arrows ${way}, so after the flip they ${same ? "work against each other" : "line up"}: ${same ? `${a} − ${b}` : `${a} + ${b}`} = ${same ? a - b : a + b}.`, `The count is the square of that, ${value}.`],
          sense: `Different particles would give ${apart}, exactly halfway between ${diff} and ${sum}.`,
          proof: () => 2 * apart - tipToTail(a, b, same ? 0 : 180, boson ? -1 : 1),
        };
      }
      const twins = same ? diff : sum, value = (twins + apart) / 2, pair = r.pick(SUBTRACT);
      return {
        question: `Two ordinary beams of ${pair} collide, with an even mix of spins up and down. There's a counter at an angle other than 90°. One way to get there has an arrow of length ${a}, the other has one of length ${b}, and the arrows ${way}. In these units, how big is the average count for one pair?`,
        right: { value, why: `Half of the pairs have equal spins and give ${twins}. The other half can be told apart and give ${apart}. The average is ${num(value)}.` },
        wrong: [
          miss(twins, "took-strangers-for-twins", "That's right for pairs with equal spins. But half of the pairs have opposite spins, and those can be told apart.", `${same ? `(${a} − ${b})²` : `(${a} + ${b})²`} = ${twins}`),
          miss(apart, "like-strangers", "That's right for pairs with opposite spins. But half of the pairs have equal spins, and nobody can tell those apart.", `${a}² + ${b}² = ${apart}`),
          miss((apart + (same ? sum : diff)) / 2, "wrong-family", `For the pairs with equal spins you used the sign for bosons. ${capital(pair)} subtract.`, `(${apart} + ${same ? sum : diff}) / 2 = ${num((apart + (same ? sum : diff)) / 2)}`),
        ],
        typed: { unit: "", hint: "Half of the pairs have equal spins and half have opposite spins. Work out both groups, then take the average." },
        solution: [`Half of the pairs have equal spins, so they subtract. The arrows ${way}, and that gives ${same ? `(${a} − ${b})²` : `(${a} + ${b})²`} = ${twins}.`, `The other half have opposite spins and count like different particles: ${a}² + ${b}² = ${apart}.`, `The average of the two is (${twins} + ${apart}) / 2 = ${num(value)}.`],
        sense: "It's between what the two groups give, as an average has to be.",
        proof: () => { let sumOf = 0; for (const x of [1, -1]) for (const y of [1, -1]) sumOf += x === y ? tipToTail(a, b, same ? 0 : 180, -1) : a * a + b * b; return sumOf / 4; },
      };
    }
    const kind = r.int(0, 3), pair = r.pick(SUBTRACT);
    if (kind === 0) {
      const u = r.pick([60, 70, 75, 80, 90]), v = r.pick([55, 60, 65, 70, 75, 80, 85, 90, 95]), equal = (u * v + (100 - u) * (100 - v)) / 10000, value = C * (1 - equal);
      return {
        question: `In one beam of ${pair}, ${u}% of the spins are up, and in the other ${v}% are. The rest are down. The beams collide head-on. ${setting}. How many does it really get?`,
        right: { value, why: `${num(equal * 100, 4)}% of the pairs have equal spins, and those give nothing. The other ${num(100 - equal * 100, 4)}% have opposite spins and count like different particles: ${num(value)}.` },
        wrong: [
          miss(C * equal, "upside-down", "You kept the pairs with equal spins, but those are the ones that never arrive at 90°.", `${num(equal * 100, 4)}% of ${C} = ${num(C * equal)}`),
          miss(C * (1 - (u * v) / 10000), "some-of-the-parts", "You left out the pairs where both spins are down. Those spins are equal too, so they cancel as well.", `${u}% × ${v}% = ${num((u * v) / 100)}% up-up`, `${num(100 - (u * v) / 100)}% of ${C} = ${num(C * (1 - (u * v) / 10000))}`),
          miss((C * u * (100 - v)) / 10000, "some-of-the-parts", "There are two kinds of opposite pairs, up with down and down with up, and you counted only one of them.", `${u}% × ${100 - v}% = ${num((u * (100 - v)) / 100)}%`, `of ${C}: ${num((C * u * (100 - v)) / 10000)}`),
          miss(C, "like-strangers", "That treats every pair as different particles. Pairs with equal spins can't be told apart, and their arrows cancel.", `All ${C} arrive.`),
        ],
        typed: { unit: per, hint: "The pairs you can tell apart are up-down and down-up. What are their shares?" },
        solution: [
          "Only pairs with opposite spins get to 90°, and there are two kinds of them.",
          `Up from the first beam and down from the second: ${num(u / 100)} × ${num((100 - v) / 100)} = ${num((u * (100 - v)) / 10000)}.`,
          `Down from the first beam and up from the second: ${num((100 - u) / 100)} × ${num(v / 100)} = ${num(((100 - u) * v) / 10000)}.`,
          `Together that's ${num(1 - equal, 4)} of all pairs, and they count like different particles: ${num(1 - equal, 4)} × ${C} = ${num(value)} ${per}.`,
        ],
        sense: "If both beams were entirely up, you'd get zero, and with one entirely up and the other entirely down you'd get all of them.",
        proof: () => C * strangersIn(u, v),
      };
    }
    if (kind === 1) {
      const a = r.pick([2, 3, 4, 5, 6, 8]), b = r.pick([1, 2, 3, 4]), turn = r.pick([60, 120]), boson = r.chance(0.5), who = boson ? r.pick(ADD) : `${r.pick(SUBTRACT)} with equal spins`;
      if (b >= a) return null;
      const cos = turn === 60 ? 0.5 : -0.5, mixed = 2 * a * b * cos, sign = boson ? 1 : -1, value = a * a + b * b + sign * mixed, up = sign * mixed > 0;
      return {
        question: `Two ${who} collide, and there's a counter at an angle other than 90°. The two ways to get there have arrows of length ${a} and ${b}, with an angle of ${turn}° between them. In these units, how big is the count? (cos ${turn}° = ${num(cos)}.)`,
        right: { value, why: `${boson ? "Bosons add" : "Fermions subtract"} the arrows. For two arrows at an angle, the square is ${a}² + ${b}² ${boson ? "+" : "−"} 2 × ${a} × ${b} × cos ${turn}° = ${num(value)}.` },
        wrong: [
          miss(a * a + b * b, "like-strangers", "You left out the term with both arrows in it. That's only right for particles you can tell apart.", `${a}² + ${b}² = ${a * a + b * b}`),
          miss(a * a + b * b - sign * mixed, "wrong-family", boson ? "You gave the mixed term the sign for fermions. These are bosons, so they add." : "You gave the mixed term the sign for bosons. These are fermions, so they subtract.", `${a * a + b * b} ${up ? "−" : "+"} ${Math.abs(mixed)} = ${a * a + b * b - sign * mixed}`),
          miss(Math.sqrt(value), "stopped-early", "That's the length of the arrow for both ways together. The count goes with its square.", `√${num(value)} = ${num(Math.sqrt(value))}`),
        ],
        typed: { unit: "", hint: "Put the arrows tip to tail. The square of the total is both squares plus twice the product times the cosine of the angle between them. For fermions, that last term gets a minus." },
        solution: [
          `Nobody can tell them apart, so we combine the arrows first. ${boson ? "Bosons add them." : "Fermions subtract them, so flip one around and then add."}`,
          `The square of two arrows together is both squares plus a mixed term, twice the product times the cosine of the angle: 2 × ${a} × ${b} × ${cos < 0 ? `(${num(cos)})` : num(cos)} = ${num(mixed)}.`,
          boson ? `So the count is ${a * a} + ${b * b} ${plus(mixed)} = ${num(value)}.` : `With the minus sign we subtract the mixed term: ${a * a} + ${b * b} ${plus(-mixed)} = ${num(value)}.`,
        ],
        sense: `Different particles would give ${a * a + b * b}. ${up ? "Here you get more" : "Here you get less"}, and the other family would be just as far away on the other side.`,
        proof: () => tipToTail(a, b, turn, sign),
      };
    }
    if (kind === 2) {
      const S = r.pick([20, 24, 30, 36, 40, 50, 60, 80]), P = S + r.pick([-12, -10, -8, -6, 6, 8, 10, 12, 16]), F = 2 * S - P, ordinary = (S + F) / 2;
      return {
        question: `At a certain angle, different particles give ${S} counts ${per}. Identical bosons without spin give ${P} there, with the same push and the same energy. How many would an ordinary beam of electrons give, again with the same push and energy, and with an even mix of spins up and down?`,
        right: { value: ordinary, why: `Electrons with equal spins are as far from ${S} as the bosons are, but on the other side: ${F}. Half of the electron pairs are like that and half count like different particles, so we get (${F} + ${S}) / 2 = ${num(ordinary)}.` },
        wrong: [
          miss(F, "took-strangers-for-twins", "That's the count for electrons with equal spins. In an ordinary beam half of the pairs have opposite spins.", `2 × ${S} − ${P} = ${F}`),
          miss((S + P) / 2, "wrong-family", "You let the electrons with equal spins add like bosons. They subtract, so they're on the other side of the different particles.", `(${P} + ${S}) / 2 = ${num((S + P) / 2)}`),
          miss(S, "like-strangers", "Half of the electron pairs have equal spins, and nobody can tell those apart.", `Same as different particles: ${S}`),
          miss(S / 2, "upside-down", "Half is right at 90°, where pairs with equal spins give nothing. At other angles they give something.", `${S} / 2 = ${num(S / 2)}`),
        ],
        typed: { unit: per, hint: "If the arrows add, you get the two squares plus a mixed term. If they subtract, you get the same squares minus that term. So what do electrons with equal spins give?" },
        solution: [
          `Different particles give the two squares, together ${S}.`,
          `Bosons give the same squares plus a mixed term, so the mixed term is ${P} − ${S} = ${num(P - S)}.`,
          `For electrons with equal spins the mixed term has the opposite sign: ${S} ${plus(S - P)} = ${F}.`,
          `In an ordinary beam half of the pairs have equal spins and half can be told apart: (${F} + ${S}) / 2 = ${num(ordinary)} ${per}.`,
        ],
        sense: "We never had to know a single arrow. The counts from two experiments tell us the third.",
        proof: () => { const x = Math.sqrt(S / 2), turn = (Math.acos((P - S) / S) * 180) / Math.PI; return (tipToTail(x, x, turn, -1) + S) / 2; },
      };
    }
    const u = r.pick([60, 70, 80, 90]), D = r.pick([100, 200, 250, 300, 400, 500]), share = (2 * u * (100 - u)) / 10000, got = D * share;
    return {
      question: `A magnet lines up some of the spins in a beam of ${pair}. The beam is split in two, and the halves collide head-on. At 90° a counter gets ${num(got)} ${per}, where two different kinds of particle would give ${D}. More spins are up than down. What percent are up?`,
      right: { value: u, why: `If the share u is up, pairs with opposite spins have the share 2 u (1 − u). That has to be ${num(got)} / ${D} = ${num(share)}, and u = ${num(u / 100)} works: 2 × ${num(u / 100)} × ${num(1 - u / 100)} = ${num(share)}.` },
      wrong: [
        miss(100 * (1 - share), "stopped-early", "That's the share of pairs with equal spins. The question asks how many single particles are up.", `1 − ${num(share)} = ${num(1 - share)}`),
        miss(100 - u, "upside-down", "That solves the same equation, but it's the share that's down. More of them are up.", `2 × ${num(1 - u / 100)} × ${num(u / 100)} = ${num(share)}`),
        miss(100 * share, "stopped-early", "That's the share of pairs with opposite spins. The question asks how many single particles are up.", `${num(got)} / ${D} = ${num(share)}`),
      ],
      typed: { unit: "%", hint: "Call the share that's up u. How often is a pair up-down or down-up? Then try some values for u." },
      solution: [
        `Only pairs with opposite spins arrive, and they count like different particles. Their share is ${num(got)} / ${D} = ${num(share)}.`,
        "Let u be the share that's up. Up-down has the share u (1 − u), and so does down-up. Together that's 2 u (1 − u).",
        `So u (1 − u) = ${num(share / 2)}. Try values above one half: ${num(u / 100)} × ${num(1 - u / 100)} = ${num(share / 2)} works.`,
        `So ${u}% of the spins are up.`,
      ],
      sense: "At 50% up the share would be one half, and at 100% it would be zero. This one is in between.",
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
  spot: "You're given an atom, a nucleus or a molecule, and you have to say whether it's a boson or a fermion. Or you're asked how two kinds of the same element will behave in the cold.",
  teach: [
    "Think of a light switch. Flip it once and the light is on. Flip it again and it's off, just as before. After a thousand flips you don't have to remember them all, because odd or even is all that matters.",
    "A minus sign is a switch like that. When two atoms trade places, each electron, proton and neutron in one trades with its partner in the other, and every one of those pairs flips the sign once. An even number of flips leaves the arrow as it was, and that's a boson. An odd number leaves it pointing the other way, and that's a fermion.",
    "Take rubidium-87, with 37 protons, 50 neutrons and 37 electrons. That's 124, an even number, so whole atoms of it can crowd into one state, and this was the first gas where people saw it happen. A whole atom has as many electrons as protons, so those two together are always even. That means only the neutrons decide.",
    "This shortcut only works when there are as many electrons as protons. For a molecule, you can add up the neutrons in all its atoms. But for a bare nucleus, or an atom that has lost an electron, go back and count everything.",
  ],
  plan: [
    "Write down the protons, neutrons and electrons. The number of neutrons is the mass number minus the protons.",
    "An ion has fewer or more electrons than protons, and a bare nucleus has none.",
    "Add everything up. For a pair or a molecule, add up all its atoms.",
    "Even means a boson, and many can share one state. Odd means a fermion, and no two can.",
  ],
  say: {
    ask: "Potassium-40 has just one more neutron than potassium-39. How can one neutron among almost sixty particles change so much?",
    points: ["When two atoms swap, each fermion in them brings one minus sign", "It only matters whether the number is odd or even, not how big it is", "One more neutron turns even into odd", "So one kind can share a state and the other can't"],
    model: "Swap two atoms, and every fermion in one trades places with its partner in the other. Each of those pairs gives a minus sign. In potassium-39 there are 58 of them, and they all cancel, so it's a boson. In potassium-40 there are 59, so one minus sign is left over. It's like a light switch, where one more flip reverses everything. That's why one kind can crowd into a shared state in the cold and the other can't.",
  },
  step: "Count the minus signs",
  make: (r, level): Made | null => {
    if (level === 1) {
      const x = isotope(r, true), ion = r.chance(0.3);
      if (ion) x.e -= 1;
      if (x.e < 1) return null;
      if (r.chance(0.4)) return {
        question: `Two ${x.name} ${ion ? "ions, each with one electron missing," : "atoms"} trade places. Each has ${list(x)}. How many minus signs does that bring?`,
        right: { value: parts(x), why: `Every fermion in one trades places with its partner in the other, and each pair gives one minus sign: ${sum3(x)}.` },
        wrong: [
          miss(x.a, "some-of-the-parts", "Those are the protons and neutrons in the nucleus. The electrons trade places too.", `${x.z} + ${x.a - x.z} = ${x.a}`),
          miss(x.e, "some-of-the-parts", "Those are just the electrons. The protons and neutrons in the nucleus trade places too.", many(x.e, "electron")),
          miss(2 * parts(x), "upside-down", "You counted the particles in both atoms. But each minus sign comes from a pair, with one particle from each atom.", `2 × ${parts(x)} = ${2 * parts(x)}`),
        ],
        typed: { unit: "minus signs", hint: "Each electron, proton and neutron in one trades places with its partner in the other." },
        solution: ["Protons, neutrons and electrons are all fermions.", "When the two trade places, each of these particles trades with its partner, and every pair that trades gives one minus sign.", `That makes ${sum3(x)}.`],
        sense: `${parts(x)} is ${isFermion(x) ? "odd, so one minus sign is left over: a fermion" : "even, so they all cancel: a boson"}.`,
        proof: () => (2 * x.a + 2 * x.e) / 2,
      };
      const want = r.chance(0.5), all = [isotope(r, true), isotope(r, true), isotope(r, true)];
      if (new Set(all.map((y) => y.name)).size < 3 || all.filter((y) => isFermion(y) === want).length !== 1) return null;
      const right = all.find((y) => isFermion(y) === want)!;
      return {
        question: `Here are three whole atoms. ${all.map((y) => `${capital(y.name)} has ${list(y)}.`).join(" ")} Which one is a ${family(want)}?`,
        right: { text: capital(right.name), value: right.name, why: `${sum3(right)}, an ${want ? "odd" : "even"} number.` },
        wrong: all.filter((y) => y !== right).map((y) => ({ text: capital(y.name), value: y.name, mistake: y.a % 2 === (want ? 1 : 0) ? "some-of-the-parts" : "chemistry-decides", why: `${sum3(y)}, an ${want ? "even" : "odd"} number, so this one is a ${family(!want)}.${y.a % 2 === (want ? 1 : 0) ? " It looks different if you count only the nucleus." : ""}`, ...(y.a % 2 === (want ? 1 : 0) && { work: [`The nucleus alone has ${y.z} + ${y.a - y.z} = ${y.a}`] }) })),
        solution: ["When you swap two of these atoms, each proton, neutron and electron brings one minus sign. So add up all three.", ...all.map((y) => `${capital(y.name)}: ${sum3(y)}, which is ${isFermion(y) ? "odd" : "even"}.`), `Odd means fermion and even means boson, so it's ${right.name}.`],
        sense: "A whole atom has as many protons as electrons, so only the neutrons decide.",
        proof: () => all.find((y) => (y.a - y.z) % 2 === (want ? 1 : 0))!.name,
      };
    }
    if (level === 2) {
      const kind = r.pick([0, 0, 0, 1, 1, 1, 2]);
      if (kind === 0) {
        const [el, z, as] = r.pick(ELEMENTS.filter((e) => e[2].length > 2)), want = r.chance(0.5), shown = r.shuffle<number>(as).slice(0, 3).map((a): Atom => ({ name: `${el}-${a}`, z, a, e: z }));
        if (shown.filter((y) => isFermion(y) === want).length !== 1) return null;
        const right = shown.find((y) => isFermion(y) === want)!, cold = want ? "can't gather in one shared state, no matter how cold it gets" : "can gather in one shared state if it's cold enough";
        return {
          question: `Whole atoms of ${el} have ${z} protons. Of ${shown.map((y) => y.name).join(", ").replace(/, ([^,]*)$/, " and $1")}, which one ${cold}?`,
          right: { text: capital(right.name), value: right.name, why: `It has ${right.a} − ${z} = ${many(right.a - z, "neutron")}, and ${sum3(right)} is ${want ? "odd, so it's a fermion" : "even, so it's a boson"}.` },
          wrong: shown.filter((y) => y !== right).map((y) => ({ text: capital(y.name), value: y.name, mistake: "chemistry-decides", why: `${sum3(y)} is ${want ? "even" : "odd"}, so this one is a ${family(!want)}. It doesn't matter that it's ${y.a > right.a ? "heavier" : "lighter"}.` })),
          solution: [`All three have ${z} protons and ${z} electrons. That makes ${2 * z}, an even number.`, `The number of neutrons is the mass number minus ${z}: ${shown.map((y) => `${y.a - z} for ${y.name}`).join(", ")}.`, `So the total is odd exactly when the number of neutrons is odd. ${capital(right.name)} has ${sum3(right)}.`, want ? "Odd means fermion, and two fermions never share a state." : "Even means boson, and bosons can crowd into one state."],
          sense: `A chemist can hardly tell the three apart, but in the cold they behave very differently.`,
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
          wrong: others.map((f) => ({ text: f.text, value: f.value, mistake: "some-of-the-parts", why: `${f.sum} = ${f.count}, an ${want ? "even" : "odd"} number, so it's a ${family(!want)}.` })),
          solution: [`The nucleus has ${z} protons and ${x.a} − ${z} = ${many(x.a - z, "neutron")}, which makes ${x.a} together.`, `The whole atom has ${z} electrons as well. Each electron you take away changes the count by one, which turns odd into even or even into odd.`, `${right.text}: ${right.sum} = ${right.count}. That's ${want ? "odd, a fermion" : "even, a boson"}.`, `The others: ${others.map((f) => `${f.sum} = ${f.count}`).join(", and ")}.`],
          sense: "Take away one electron and it switches to the other family. Take away two and it's back where it started.",
          proof: () => forms.filter((f) => [right, ...others].includes(f)).find((f) => signOf(x.a) * signOf(f.count - x.a) === (want ? -1 : 1))!.value,
        };
      }
      const [name, atoms] = r.pick([["water", [[1, 1], [1, 1], [8, 16]]], ["heavy water", [[1, 2], [1, 2], [8, 16]]], ["half-heavy water", [[1, 1], [1, 2], [8, 16]]], ["ordinary hydrogen gas", [[1, 1], [1, 1]]], ["carbon monoxide", [[6, 12], [8, 16]]], ["carbon monoxide with carbon-13", [[6, 13], [8, 16]]], ["carbon dioxide", [[6, 12], [8, 16], [8, 16]]], ["nitrogen gas", [[7, 14], [7, 14]]], ["methane", [[6, 12], [1, 1], [1, 1], [1, 1], [1, 1]]], ["ammonia", [[7, 14], [1, 1], [1, 1], [1, 1]]], ["salt vapor", [[11, 23], [17, 35]]]] as [string, [number, number][]][]);
      const nucleons = atoms.reduce((t, [, a]) => t + a, 0), electrons = atoms.reduce((t, [z]) => t + z, 0), total = nucleons + electrons, SYMBOL: Record<number, string> = { 1: "hydrogen", 6: "carbon", 7: "nitrogen", 8: "oxygen", 11: "sodium", 17: "chlorine" };
      const said = [...new Set(atoms.map(([z, a]) => `${SYMBOL[z]}-${a}`))].map((n) => { const k = atoms.filter(([z, a]) => `${SYMBOL[z]}-${a}` === n).length; return `${k === 1 ? "one atom" : `${["", "", "two", "three", "four"][k]} atoms`} of ${n}`; }).join(" and ");
      const zs = [...new Set(atoms.map(([z]) => z))].map((z) => `${SYMBOL[z]} has ${many(z, "proton")}`).join(", ");
      const thing = r.pick(["A chemist cools", "A cold trap holds", "A bottle contains"]);
      return {
        question: `${thing} molecules of ${name}. Each one is made of ${said}. (${capital(zs)}.) How many fermions are there in one molecule, counting protons, neutrons and electrons?`,
        right: { value: total, why: `The nuclei hold ${nucleons} protons and neutrons, and there are ${electrons} electrons. That makes ${total}.` },
        wrong: [
          miss(nucleons, "some-of-the-parts", "Those are the protons and neutrons. The electrons are fermions too.", `${atoms.map(([, a]) => a).join(" + ")} = ${nucleons}`),
          miss(electrons, "some-of-the-parts", "Those are the electrons. The protons and neutrons in the nuclei are fermions too.", `${atoms.map(([z]) => z).join(" + ")} = ${electrons}`),
          miss(nucleons + 2 * electrons, "upside-down", "The mass numbers already include the protons, and you added them again.", `${nucleons} + ${electrons} + ${electrons} = ${nucleons + 2 * electrons}`),
        ],
        typed: { unit: "fermions", hint: "The number after each name counts protons and neutrons together. Then add one electron for each proton." },
        solution: ["The number after each name counts the protons and neutrons in the nucleus together.", `Add up all the nuclei in the molecule: ${atoms.map(([, a]) => a).join(" + ")} = ${nucleons}.`, `There's one electron for each proton: ${atoms.map(([z]) => z).join(" + ")} = ${electrons}.`, `Together that's ${nucleons} + ${electrons} = ${total}, which is ${total % 2 ? "odd, so the molecule is a fermion" : "even, so the molecule is a boson"}.`],
        sense: "A whole molecule has as many protons as electrons, so only the number of neutrons makes it odd or even.",
        proof: () => { let n = 0; for (const [z, a] of atoms) for (let k = 0; k < a; k++) n += k < z ? 2 : 1; return n; },
      };
    }
    const kind = r.int(0, 3);
    if (kind === 0) {
      const turn = r.pick([30, 36, 40, 45, 60, 72, 90, 120]), ask = r.chance(0.5), swaps = 360 / turn, around = r.int(2, 4);
      if (ask) return {
        question: `In a very thin layer, one swap of two identical groups of electrons turns their arrow by ${turn}°. Now one of them is led all the way around the other, ${around === 2 ? "twice" : `${around} times`}. By how many degrees does the arrow turn in all?`,
        right: { value: 2 * around * turn, why: `Going around once is the same as two swaps, so it turns the arrow by 2 × ${turn}° = ${2 * turn}°. Going around ${around} times gives ${2 * around * turn}°.` },
        wrong: [
          miss(around * turn, "some-of-the-parts", "You counted one trip around as one swap. But in a swap each one goes only halfway around the other, so a full trip is two swaps.", `${around} × ${turn}° = ${around * turn}°`),
          miss(2 * turn, "stopped-early", "That's for one trip around, and the question asks for more than one.", `2 × ${turn}° = ${2 * turn}°`),
          miss(around * 360, "wrong-family", `That's right for fermions, where each swap turns the arrow by 180°. Here a swap turns it by ${turn}°.`, `2 × ${around} swaps × 180° = ${around * 360}°`),
        ],
        typed: { unit: "degrees", hint: "In a swap, each one goes halfway around the other. So how many swaps make one full trip?" },
        solution: ["In one swap, each one goes halfway around the other. Do it twice, and one of them has gone all the way around the other.", `So one trip around turns the arrow by 2 × ${turn}° = ${2 * turn}°.`, `Then ${around} trips turn it by ${around} × ${2 * turn}° = ${2 * around * turn}°.`],
        sense: "In three dimensions you can shrink a trip around down to no trip at all, so it can't change the arrow. In a flat layer the loop is caught.",
        proof: () => { let deg = 0; for (let i = 0; i < 2 * around; i++) deg += turn; return deg; },
      };
      return {
        question: `In a very thin layer, one swap of two identical groups of electrons turns their arrow by ${turn}°. If you keep swapping them in the same direction, how many swaps does it take until the arrow points the way it did at the start?`,
        right: { value: swaps, why: `Each swap adds ${turn}°, and the arrow is back after 360°: 360 / ${turn} = ${swaps} swaps.` },
        wrong: [
          miss(2, "wrong-family", "Two swaps bring back the arrow of a fermion, because each one turns it by 180°. Here each one turns it by less.", "After two swaps, everything is as before."),
          miss(1, "wrong-family", "One swap only leaves the arrow alone if it's a boson.", "A swap changes nothing."),
          miss(swaps / 2, "stopped-early", "That's where the arrow points the opposite way. It has to keep turning until it points the way it did at the start.", `180 / ${turn} = ${num(swaps / 2)}`),
        ],
        typed: { unit: "swaps", hint: "The turns add up. After how many degrees does an arrow point the same way again?" },
        solution: ["Each swap turns the arrow by the same angle again.", "An arrow points the same way again after one full turn, 360°.", `360 / ${turn} = ${swaps}, so it takes ${swaps} swaps.`],
        sense: "For a fermion the angle is 180°, so it takes 2 swaps, and for a boson it's 0°. Anything in between is only possible in a flat layer.",
        proof: () => { let deg = 0, n = 0; do { deg = (deg + turn) % 360; n++; } while (deg !== 0); return n; },
      };
    }
    if (kind === 1) {
      const x = metalAtom(r), y = metalAtom(r), fx = isFermion(x), fy = isFermion(y), total = parts(x) + parts(y), fermion = total % 2 === 1;
      if (x.z === y.z && x.a !== y.a) return null;
      const same = x.name === y.name, how = same ? `Two atoms of ${x.name} join to make a molecule` : `One atom of ${x.name} and one of ${y.name} join to make a molecule`;
      const single = same ? `a single atom of ${x.name} is a ${family(fx)}` : fx === fy ? `both kinds of atoms are ${family(fx)}s` : `${fx ? x.name : y.name} is a fermion and ${fx ? y.name : x.name} a boson`;
      return {
        question: `${how}. ${same ? `Each atom has ${x.z} protons` : `They have ${x.z} and ${y.z} protons`}. Now many of these molecules are cooled down. Can they gather in one shared state?`,
        right: { text: fermion ? "No, the molecule is a fermion" : "Yes, the molecule is a boson", value: family(fermion), why: `It holds ${parts(x)} + ${parts(y)} = ${total} fermions, an ${fermion ? "odd" : "even"} number.` },
        wrong: [
          { text: fermion ? "Yes, the molecule is a boson" : "No, the molecule is a fermion", value: family(!fermion), mistake: fermion ? "chemistry-decides" : "some-of-the-parts", why: fermion ? `Two atoms don't automatically make an even number. ${capital(single)}, and together there are ${total} fermions.` : `${same && fx ? "A single atom would be a fermion. But the molecule" : "The molecule"} holds ${total} fermions, and all the minus signs cancel.` },
          { text: "Only the lighter of its atoms can", value: "lighter", mistake: "chemistry-decides", why: "The molecule moves as one thing, and it gets swapped as one thing. The weight doesn't matter." },
          { text: "Yes, any molecule can if it's cold enough", value: "every", mistake: "chemistry-decides", why: "Cold only helps bosons share a state. Two fermions never share one, at any temperature." },
        ].slice(0, fermion ? 3 : 2),
        solution: [
          `${capital(x.name)}: ${sum3(x)}.${same ? "" : ` ${capital(y.name)}: ${sum3(y)}.`}`,
          "When you swap two of these molecules, all their parts trade places. So you add the counts of both atoms.",
          `${parts(x)} + ${parts(y)} = ${total}, which is ${fermion ? "odd" : "even"}.`,
          fermion ? "One minus sign is left over, so the molecule is a fermion, and no two of them share a state." : "All the minus signs cancel, so the molecule is a boson, and many of them can share one state.",
        ],
        sense: `Here ${single}. Odd plus odd is even, even plus even is even, and odd plus even is odd.`,
        proof: () => family(signOf(parts(x)) * signOf(parts(y)) === -1),
      };
    }
    if (kind === 2) {
      const picked = r.some(ELEMENTS, 4).map(([el, z, as]): Atom => ({ name: `${el}-${r.pick<number>(as)}`, z, a: 0, e: z })).map((y) => ({ ...y, a: Number(y.name.split("-")[1]) }));
      const bosons = picked.filter((y) => !isFermion(y)).length, nuclei = picked.filter((y) => y.a % 2 === 0).length, r4 = r.pick(PEOPLE);
      if (bosons < 1 || bosons > 3) return null;
      return {
        question: `${r4} has four bottles, with atoms of ${picked.map((y) => `${y.name} (${y.z} protons)`).join(", ").replace(/, ([^,]*)$/, " and $1")}. In how many of the bottles could the atoms all go into one shared state?`,
        right: { value: bosons, why: `Only bosons share a state. The totals are ${picked.map((y) => parts(y)).join(", ")}, and ${bosons === 1 ? "one of them is" : `${bosons} of them are`} even.` },
        wrong: [
          miss(4 - bosons, "wrong-family", "You counted the bottles with fermions, but those never share a state.", `${4 - bosons} odd ${4 - bosons === 1 ? "total" : "totals"}`),
          miss(nuclei, "some-of-the-parts", "You looked only at the nuclei. For whole atoms you have to count the electrons as well.", `${nuclei} even mass ${nuclei === 1 ? "number" : "numbers"}`),
          miss(4, "chemistry-decides", "Cold alone isn't enough. Atoms with an odd number of fermions never share a state.", "All four, if they're cold enough"),
        ],
        typed: { unit: "of the four bottles", hint: "Neutrons = mass number − protons. In a whole atom, are the neutrons enough to decide?" },
        solution: ["Only bosons can share a state, so we're looking for an even number of fermions.", ...picked.map((y) => `${capital(y.name)}: ${y.a} − ${y.z} = ${many(y.a - y.z, "neutron")}, so the total is ${sum3(y)}, ${isFermion(y) ? "odd: a fermion" : "even: a boson"}.`), `That makes ${bosons}.`],
        sense: "Every whole atom has as many protons as electrons, so counting the neutrons would have been enough.",
        proof: () => picked.filter((y) => (y.a - y.z) % 2 === 0).length,
      };
    }
    // The total spin tells the family as well: halves for fermions.
    const [name, z, a, twice] = r.pick([["hydrogen-1", 1, 1, 1], ["hydrogen-2", 1, 2, 2], ["lithium-6", 3, 6, 2], ["lithium-7", 3, 7, 3], ["sodium-23", 11, 23, 3], ["potassium-39", 19, 39, 3], ["potassium-40", 19, 40, 8], ["potassium-41", 19, 41, 3], ["rubidium-85", 37, 85, 5], ["rubidium-87", 37, 87, 3], ["cesium-133", 55, 133, 7]] as [string, number, number, number][]);
    const x: Atom = { name, z, a, e: z }, fermion = isFermion(x), spin = (t: number) => (t % 2 ? `${t}/2` : `${t / 2}`), who = r.pick(PEOPLE);
    return {
      question: `The nucleus of ${name} has spin ${spin(twice)}. One electron in the atom, with spin ½, is unpaired, and the two spins can point the same way or opposite ways. ${who} asks what the spin of the whole atom can be, and which family it belongs to. (${capital(name)} has ${many(z, "proton")}.)`,
      right: { text: `${spin(twice + 1)} or ${spin(twice - 1)}, a ${family(fermion)}`, value: "both", why: `${spin(twice)} plus or minus ½ gives ${spin(twice + 1)} or ${spin(twice - 1)}. ${fermion ? "Halves" : "Whole numbers"} mean a ${family(fermion)}, and ${sum3(x)} says the same.` },
      wrong: [
        { text: `${spin(twice + 1)} or ${spin(twice - 1)}, a ${family(!fermion)}`, value: "wrong family", mistake: "wrong-family", why: `The numbers are right. But ${fermion ? "halves belong to fermions" : "whole numbers belong to bosons"}, and you can check that by counting the ${parts(x)} fermions in the atom.` },
        { text: `${spin(twice)} or ${spin(twice + 2)}, a ${family(!fermion)}`, value: "no electron", mistake: "some-of-the-parts", why: `The electron can only bring half a unit, up or down. So it changes ${spin(twice)} by ½, not by 1 and not by 0.` },
        { text: `Only ${spin(twice + 1)}, a ${family(fermion)}`, value: "one only", mistake: "some-of-the-parts", why: "That's only one of two cases. The electron can also point the other way, and then you subtract half a unit." },
      ],
      solution: [`If they point the same way, the spins add: ${spin(twice)} + ½ = ${spin(twice + 1)}.`, `If they point opposite ways, they subtract: ${spin(twice)} − ½ = ${spin(twice - 1)}.`, `Both are ${fermion ? "halves, so the atom is a fermion" : "whole numbers, so the atom is a boson"}.`, `You can check it by counting: ${sum3(x)}, which is ${fermion ? "odd" : "even"}.`],
      sense: "Each fermion has half a unit of spin. An odd number of halves never adds up to a whole number, however they point.",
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
  spot: "Several bosons are supposed to end up in one state, or some are already there and one more may join.",
  teach: [
    "Take three equal arrows, each 1 cm long. If you square each one and add, you get 1 + 1 + 1 = 3. If you add them first, you get one 3 cm arrow, and squared that's 9, three times as much. It works for any number of ways. For 6 ways it's 36 compared with 6, which is 6 times as much. The gain is always the number of ways.",
    "So all you have to do is count the ways. Three bosons go to three states that are close together, one in each. The first can take any of 3 places, the second has 2 left, and the last has no choice: 3 × 2 × 1 = 6. Different particles have 6 different ends. Bosons have one end with 6 ways, so it happens 6 times as often.",
    "Now let one more join a crowd of n. That makes n + 1 bosons in n + 1 places. Any one of the n + 1 can take the last place, and for each choice the others have as many ways as before. So the number of ways grows by the factor n + 1, and the chance does too.",
    "This only works for identical bosons. Different particles don't care who's there, and if an electron is in the state, a second one with the same spin never joins it.",
  ],
  see: {
    demo: { plot: "crowd" },
    guess: "There are five bosons in a state. How many times as likely is it that one more joins: 1, 5 or 6 times? Make a guess and set the number to 5. Then set it to 0.",
    saw: "It's 6 times as likely, one more than the number already there. With nobody there it's 1 and not 0, because the first one doesn't need any help. The curve for ordinary objects stays at 1.",
  },
  plan: [
    "Make sure they're identical bosons.",
    "Ask how many are already there and how many are going to join. Those are two different questions.",
    "If one more joins n, the factor is n + 1. If all k arrive together, it's k × (k − 1) × … × 1.",
    "Multiply the chance for different particles by this factor. If the question asks for the amplitude, use the square root of the factor.",
  ],
  say: {
    ask: "Photons like to be in the same state. Does that mean they attract each other?",
    points: ["There is no force between them", "With n already there, there are n + 1 ways to one and the same end", "The amplitudes of these ways add before you square", "So that end is more likely, without any pull"],
    model: "No, nothing is pulling. Two beams of light go straight through each other. But if there are photons in a state and one more could join them, nobody can say which one is which. So there are many ways to the same end, and their arrows all point the same way. If you add them first and then square, you get a much bigger chance than you would for different particles. It looks like a pull, but it's only the way the arrows add.",
  },
  step: "How likely is one more to join?",
  before: { lesson: "amplitudes", what: "adding amplitudes before squaring when there are many ways to one end" },
  make: (r, level): Made | null => {
    const [things, thing, where] = r.pick(JOINERS);
    if (level === 1) {
      const n = r.pick([2, 3, 4, 5, 6, 7, 8, 9]);
      if (r.chance(0.6)) {
        const p = r.pick([0.0001, 0.0002, 0.0005, 0.001, 0.002, 0.003, 0.005]), v = (n + 1) * p;
        return {
          question: `In ${where}, ${an(thing)} goes into a certain empty state with a chance of ${num(p)}. Now ${n} of the ${things} are already in that state. What's the chance that the next one goes there?`,
          right: { value: v, why: `With ${n} there, the next one is ${n} + 1 = ${n + 1} times as likely to join: ${n + 1} × ${num(p)} = ${num(v)}.` },
          wrong: [
            miss(n * p, "lost-the-one", `The new one counts too. In the end there are ${n + 1} of them to arrange, so the factor is ${n + 1}.`, `${n} × ${num(p)} = ${num(n * p)}`),
            miss(p, "like-strangers", "Different particles wouldn't care who's there. But these are identical bosons, and their arrows add.", `Still ${num(p)}`),
            miss((n + 1) ** 2 * p, "upside-down", `The square is already included. One end with ${n + 1} ways gives ${n + 1}², different particles have ${n + 1} ends, and the ratio is ${n + 1}. So don't square again.`, `${n + 1}² × ${num(p)} = ${num((n + 1) ** 2 * p)}`),
          ],
          typed: { unit: "", hint: "How many times as likely is one more to join if n are already there?" },
          solution: [`With the ${n} already there, ${n + 1} bosons will share the state in the end. Any one of them could be the last, so there are ${n + 1} times as many ways as before, all to the same end.`, `For bosons that makes the chance ${n + 1} times as big: ${n + 1} × ${num(p)} = ${num(v)}.`],
          sense: `With nobody there, the rule gives (0 + 1) × ${num(p)}, as it should.`,
          proof: () => (p * waysToShare(n + 1)) / waysToShare(n),
        };
      }
      const k = r.pick([2, 3, 4, 5]), N = product(1, k) * r.pick([10, 20, 25, 30, 40, 50, 80, 100, 200]) * (k === 5 ? 10 : 1), v = N / product(1, k);
      return {
        question: `If ${k} particles ignore each other completely, the chance that they end up together in one particular state is 1 in ${num(N)}. For ${k} ${things} with the same single amplitudes, it's 1 in how many?`,
        right: { value: v, why: `${k} bosons are ${down(k)} = ${product(1, k)} times as likely to end up together, and ${num(N)} / ${product(1, k)} = ${num(v)}.` },
        wrong: [
          miss(N, "like-strangers", "That's the chance for different particles. For identical bosons all the ways lead to one end, so the arrows add first.", `Still 1 in ${num(N)}`),
          ...(k > 2 ? [miss(N / k, "grows-evenly", `Having ${k} particles doesn't make it ${k} times as likely. What counts is how many ways there are to arrange them.`, `${num(N)} / ${k} = ${num(N / k)}`)] : [miss(N / 4, "stopped-early", "You squared the 2 but didn't compare. Different particles have two ways as well, so it's 4 compared with 2.", `${num(N)} / 4 = ${num(N / 4)}`)]),
          miss(N * product(1, k), "upside-down", "That makes it rarer. Bosons end up together more often, so the number after “1 in” has to be smaller.", `${num(N)} × ${product(1, k)} = ${num(N * product(1, k))}`),
        ],
        typed: { unit: "", hint: `How many ways are there to put ${k} particles into ${k} places, one in each?` },
        solution: [`Put ${k} particles into ${k} states that are close together, one in each. There are ${down(k)} = ${product(1, k)} ways to do it.`, `For bosons every one of these ways leads to the same end, so it's ${product(1, k)} times as likely as for different particles.`, `So it's 1 in ${num(N)} / ${product(1, k)}, or 1 in ${num(v)}.`],
        sense: "More likely means a smaller number after “1 in.”",
        proof: () => N / waysToShare(k),
      };
    }
    if (level === 2) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const n = r.pick([3, 8, 15, 24, 35, 48]), a = r.pick([0.001, 0.002, 0.003, 0.004, 0.005, 0.01, 0.02]), root = Math.sqrt(n + 1), v = root * a;
        return {
          question: `${capital(an(thing))} goes into a certain empty state with the amplitude ${num(a)}. What's the amplitude if ${n} ${things} are already in that state?`,
          right: { value: v, why: `The chance is ${n + 1} times as big, so the amplitude is √${n + 1} = ${root} times as big: ${num(v)}.` },
          wrong: [
            miss((n + 1) * a, "stopped-early", `${n + 1} is the factor for the chance. For the amplitude, take its square root.`, `${n + 1} × ${num(a)} = ${num((n + 1) * a)}`),
            miss(a, "like-strangers", "For different particles nothing would change. But for identical bosons there are more ways to the same end.", `Still ${num(a)}`),
            miss((n + 1) * a * a, "stopped-early", "That's the chance. The question asks for the amplitude, before you square it.", `${n + 1} × ${num(a)}² = ${num((n + 1) * a * a)}`),
          ],
          typed: { unit: "", hint: "How many times bigger is the chance? The chance is the square of the arrow, so what does that say about the arrow?" },
          solution: [`With ${n} there, the chance is ${n} + 1 = ${n + 1} times as big as for an empty state.`, "The chance is the square of the amplitude, so the amplitude grows by the square root of that factor.", `√${n + 1} = ${root}, and ${root} × ${num(a)} = ${num(v)}.`],
          sense: `You can check it: the square of ${num(v)} is ${n + 1} times the square of ${num(a)}.`,
          proof: () => solve((x) => (x * x) / (a * a) - (n <= 8 ? waysToShare(n + 1) / waysToShare(n) : product(2, n + 1) / product(2, n)), 0, 1),
        };
      }
      if (kind === 1) {
        const k = r.pick([3, 4]), one = r.pick([5, 10, 20]), chance = 1 / one ** k, v = 1e6 * product(1, k) * chance;
        return {
          question: `Each of ${k} atoms has a chance of 1 in ${one} to end up in one particular state if it's alone. In a million tries with ${k} identical bosons, how often will you find all ${k} there together? Assume the single amplitudes are equal.`,
          right: { value: v, why: `Different particles: 1 in ${one}^${k} = ${num(one ** k)}, or ${num(1e6 * chance)} times in a million. Bosons: ${down(k)} = ${product(1, k)} times as often, ${num(v)}.`.replace(/\^(\d)/, (_, d: string) => raised(Number(d))) },
          wrong: [
            miss(1e6 * chance, "like-strangers", "That's right for different particles. For identical bosons, all the ways to arrange them lead to one end.", `1,000,000 / ${num(one ** k)} = ${num(1e6 * chance)}`),
            miss(1e6 * k * chance, "grows-evenly", `The factor isn't ${k}. Count the ways to arrange ${k} particles: ${down(k)}.`, `${k} × ${num(1e6 * chance)} = ${num(1e6 * k * chance)}`),
            miss(1e6 * product(1, k) ** 2 * chance, "stopped-early", `The square ${product(1, k)}² is right for the bosons, but different particles have ${product(1, k)} ways too. Only the ratio counts.`, `${product(1, k)}² × ${num(1e6 * chance)} = ${num(1e6 * product(1, k) ** 2 * chance)}`),
          ],
          typed: { unit: "times", hint: "First find the chance for different particles, where every one of them has to go there. Then multiply by the factor for bosons." },
          solution: [`If they were different particles, each would go there with a chance of 1 in ${one}. All ${k} have to, so we multiply: 1 in ${num(one ** k)}.`, `In a million tries that's ${num(1e6 * chance)} times.`, `There are ${down(k)} = ${product(1, k)} ways to arrange ${k} bosons, and they all lead to the same end. So it happens ${product(1, k)} times as often.`, `${product(1, k)} × ${num(1e6 * chance)} = ${num(v)}.`],
          sense: "People have caught helium-4 atoms arriving in bunches like this. Helium-3 atoms, which are fermions, keep apart.",
          proof: () => { let ways = 0; for (let i = 0; i < k ** k; i++) if (new Set(Array.from({ length: k }, (_, j) => Math.floor(i / k ** j) % k)).size === k) ways++; return (1e6 * ways * ways * chance) / ways; },
        };
      }
      const n = r.int(2, 9), m = r.pick([12, 14, 19, 24, 29, 39, 49, 99]), base = r.pick([1, 2, 3, 4, 5, 6, 8]), P = (n + 1) * base, v = (m + 1) * base;
      return {
        question: `With ${n} ${things} in a state, another one joins them ${num(P)} times a second. How often does another one join when there are ${m}? Nothing else has changed.`,
        right: { value: v, why: `The rate is proportional to n + 1. Going from ${n + 1} to ${m + 1} multiplies it by ${num((m + 1) / (n + 1))}, and that makes ${num(v)} a second.` },
        wrong: [
          miss((P * m) / n, "lost-the-one", "You compared the numbers that are already there. The rate goes with one more than that.", `${num(P)} × ${m} / ${n} = ${num((P * m) / n)}`),
          miss(P, "like-strangers", "For different particles the rate wouldn't change. For bosons it grows with the crowd.", `Still ${num(P)}`),
          miss(P * ((m + 1) / (n + 1)) ** 2, "upside-down", "The square is already in the rule. The rate goes with n + 1 itself.", `${num(P)} × (${m + 1}/${n + 1})² = ${num(P * ((m + 1) / (n + 1)) ** 2)}`),
        ],
        typed: { unit: "times a second", hint: "How often would one join an empty state? With n there, the rate is (n + 1) times that." },
        solution: [`With ${n} there, the rate is ${n} + 1 = ${n + 1} times the rate for an empty state. So for an empty state it's ${num(P)} / ${n + 1} = ${base} a second.`, `With ${m} there, it's ${m} + 1 = ${m + 1} times that.`, `${m + 1} × ${base} = ${num(v)} a second.`],
        sense: "The bigger the crowd, the faster it grows. That's how a laser beam or a cloud of cold atoms builds up.",
        proof: () => { let rate = P; for (let k = n + 1; k <= m; k++) rate *= (k + 1) / k; return rate; },
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [a1, a2, b1, b2] = [r.int(2, 8), r.int(1, 7), r.int(1, 7), r.int(2, 8)].map((x) => x / 10), x = a1 * b2, y = a2 * b1, fermion = r.chance(0.4), v = fermion ? (x - y) ** 2 : (x + y) ** 2, other = fermion ? (x + y) ** 2 : (x - y) ** 2;
      if (!apartAtStart(a1, a2, b1, b2) || Math.abs(x - y) < 0.05 || y < 0.03) return null;
      const [who, seen] = fermion ? ["Two helium-3 atoms with equal spins", "Fermions click together less often, and that was seen with cold helium-3 in 2007"] : r.pick([["Two helium-4 atoms", "Bosons click together more often, and that was seen with cold helium-4"], ["Two photons with the same polarization", "Bosons click together more often. With light from a lamp, that was first seen in the 1950s"], ["Two rubidium-87 atoms in the same inner state", "Bosons click together more often"]] as const);
      return {
        question: `${who} fly from two different places toward two small detectors, 1 and 2. The first has an amplitude of ${num(a1)} for detector 1 and ${num(a2)} for detector 2. For the second it's ${num(b1)} and ${num(b2)}. What's the chance that both detectors click?`,
        right: { value: v, why: `The two ways are ${num(a1)} × ${num(b2)} = ${num(x)} and ${num(a2)} × ${num(b1)} = ${num(y)}. ${fermion ? "Fermions subtract" : "Bosons add"}: ${num(x)} ${fermion ? "−" : "+"} ${num(y)} = ${num(fermion ? x - y : x + y)}, and squared that's ${num(v)}.` },
        wrong: [
          miss(x * x + y * y, "like-strangers", "You squared each way by itself. But nobody can say which one is in which detector, so both ways lead to one end.", `${num(x)}² + ${num(y)}² = ${num(x * x + y * y)}`),
          miss(other, "wrong-family", fermion ? "You added the two ways. But a helium-3 atom is a fermion, so its arrows subtract." : "You subtracted the two ways. But these are bosons, so their arrows add.", `(${num(x)} ${fermion ? "+" : "−"} ${num(y)})² = ${num(other)}`),
          miss(x * x, "some-of-the-parts", "That's one of two ways. The first can also go to detector 2 while the second goes to detector 1.", `${num(a1)} × ${num(b2)} = ${num(x)}, squared ${num(x * x)}`),
          miss(Math.abs(fermion ? x - y : x + y), "stopped-early", "That's the arrow. The chance is its square.", `${num(x)} ${fermion ? "−" : "+"} ${num(y)} = ${num(fermion ? x - y : x + y)}`),
        ],
        typed: { unit: "", hint: "There are two ways to make both of them click. Find the arrow for each way by multiplying, because both things have to happen." },
        solution: [
          `In one way, the first goes to 1 and the second to 2. Both have to happen, so we multiply: ${num(a1)} × ${num(b2)} = ${num(x)}.`,
          `In the other way, the first goes to 2 and the second to 1: ${num(a2)} × ${num(b1)} = ${num(y)}.`,
          `Nobody can tell the two ways apart, so we combine the arrows. ${fermion ? "Helium-3 atoms are fermions, so we subtract" : "These are bosons, so we add"}: ${num(x)} ${fermion ? "−" : "+"} ${num(y)} = ${num(fermion ? x - y : x + y)}.`,
          `The chance is the square, ${num(v)}.`,
        ],
        sense: `Different particles would give ${num(x * x + y * y)}. ${seen}.`,
        proof: () => 2 * (x * x + y * y) - (fermion ? (x + y) * (x + y) : (x - y) * (x - y)),
      };
    }
    if (kind === 1) {
      const n = r.int(1, 7), k = r.int(2, 3), v = product(n + 1, n + k), chance = r.pick([10000, 20000, 50000, 100000]);
      const factors = Array.from({ length: k }, (_, i) => n + 1 + i).join(" × ");
      return {
        question: `${n === 1 ? "One of the" : n} ${things} ${n === 1 ? "is" : "are"} already in a state. How many times as likely is it that the next ${k === 2 ? "2 both" : `${k} all`} go there too, compared with ${k} different particles going to an empty state? The single amplitudes are the same.`,
        right: { value: v, why: `One after another, the factors are ${factors.replaceAll(" × ", ", then ")}. Together that's ${factors} = ${v}.` },
        wrong: [
          miss((n + 1) ** k, "some-of-the-parts", "The crowd grows along the way. Once the first one has joined, there's one more in the state.", `${Array(k).fill(n + 1).join(" × ")} = ${(n + 1) ** k}`),
          miss(product(1, k), "some-of-the-parts", `That's the factor for ${k} bosons going to an empty state. But ${n === 1 ? "one is" : `${n} are`} already there.`, `${down(k)} = ${product(1, k)}`),
          miss(product(n, n + k - 1), "lost-the-one", `With ${n} there, the factor is ${n + 1}, not ${n}.`, `${Array.from({ length: k }, (_, i) => n + i).join(" × ")} = ${product(n, n + k - 1)}`),
          miss(n + k, "grows-evenly", "The factors multiply, because they all have to join, one after another.", `${n} + ${k} = ${n + k}`),
        ],
        typed: { unit: "times", hint: "Let them join one at a time. Each one that joins makes the crowd bigger." },
        solution: [
          "Let them join one after another. They all have to join, so the factors multiply.",
          `The first one finds ${n} there, so it's ${n + 1} times as likely to join. The next one finds ${n + 1}, so its factor is ${n + 2}.${k === 3 ? ` The third finds ${n + 2}, and that gives ${n + 3}.` : ""}`,
          `Together that's ${factors} = ${v}.`,
        ],
        sense: `If different particles do it once in ${num(chance)} tries, these bosons do it about ${num(v)} times.`,
        proof: () => waysToShare(n + k) / waysToShare(n),
      };
    }
    const k = r.pick([3, 4, 5]), have = r.pick([2, 3]), p = r.pick([0.01, 0.02, 0.05, 0.1]);
    if (have >= k) return null;
    // Of k atoms each alone goes there with chance p. Compare "all k there" for bosons if one of them is a stranger.
    const same = k - 1, v = product(1, k), w = product(1, same), base = p ** k;
    return {
      question: `${k} atoms are sent toward one state. Each one alone would go there with a chance of ${p}. At first all ${k} are identical bosons. Then one of them is replaced by an atom of another kind with the same chance, and the other ${same} stay as they were. How many times as often did all ${k} arrive together in the first case?`,
      right: { value: v / w, why: `${k} identical bosons have the factor ${down(k)} = ${v}. With one different atom only ${same} are identical, and the factor is ${down(same)} = ${w}. The ratio is ${v / w}.` },
      wrong: [
        miss(v, "like-strangers", `You compared with ${k} different particles. But in the second case ${same} of them are still identical, and they still help each other.`, `${down(k)} = ${v}`),
        miss(v - w, "upside-down", "“How many times as often” asks for a ratio, not a difference.", `${v} − ${w} = ${v - w}`),
        miss(1, "some-of-the-parts", "One atom of another kind does change something, because it can't trade places with the others unnoticed.", `The same chance of ${p} for each`),
        miss(k / same, "grows-evenly", "The factors don't grow in proportion to the number of atoms. Count the ways.", `${k} / ${same} = ${num(k / same)}`),
      ],
      typed: { unit: "times", hint: "Find the factor for each case. How many ways are there to arrange the identical ones?" },
      solution: [
        `If they were all different, the chance would be ${p}${raised(k)} = ${num(base)} in both cases. So only the extra factors matter.`,
        `With all ${k} identical, ${down(k)} = ${v} ways lead to one end, so the factor is ${v}.`,
        `The atom of another kind can be told apart from the rest. Only the ${same} identical ones can trade places, and that gives ${down(same)} = ${w}.`,
        `${v} / ${w} = ${v / w} times as often.`,
      ],
      sense: `That's the same as saying that the last one joins ${same} others: ${same} + 1 = ${k}.`,
      proof: () => (waysToShare(k) ** 2 / waysToShare(k)) / (waysToShare(same) ** 2 / waysToShare(same)),
    };
  },
};

const lightFromLight: Idea = {
  id: "light-from-light", name: "Light brings out more light",
  spot: "Atoms emit or absorb light while there are already photons around. Think of lasers, lamps, and light that fades or grows as it passes through a material.",
  teach: [
    "Let's keep score with coins. Say the chance that an atom in the upper level emits a photon in the dark is worth 1 coin. Now put n photons in the state, and the chance is worth n + 1 coins. The photons that are there bring out n of those, and the last 1 comes all by itself. For an atom in the lower level, the chance to absorb a photon is worth n coins, and from an empty state it can't absorb anything.",
    "So when there's a lot of light, one atom up and one atom down nearly balance, and what matters is how many there are of each. Take 1,000 photons, 40 atoms up and 60 down. The upper ones give 40 × 1,001 = 40,040 and the lower ones take 60 × 1,000 = 60,000, so the light gets weaker. Ordinary matter always works like that, because heat alone leaves more atoms down than up.",
    "Now switch the numbers, with 60 up and 40 down. They give 60,060 and take 40,000, so the light grows. The more there is, the faster it grows, and every new photon is just like the ones that brought it out. That's a laser. The mirrors only help by keeping the photons in the same state for a long time.",
  ],
  see: {
    demo: { plot: "lasergain" },
    guess: "A beam goes through a material where 10% of the atoms are in the upper level, and it fades. What percent would it take for the beam to come out exactly as bright as it went in? Make a guess and then move the slider. After that, try 80%.",
    saw: "At 50% the beam stays equally bright, because the atoms give as much as they take. At 80% it comes out 3.32 times as bright, and at 20% only 0.30 times. Lower atoms take, upper atoms give, and the majority wins.",
  },
  plan: [
    "Find the chance for an empty state. That's the 1 in the rule.",
    "Emitting: (n + 1) times that chance, for each atom in the upper level.",
    "Absorbing: n times that chance, for each atom in the lower level.",
    "For the whole material, multiply each one by its number of atoms and compare.",
  ],
  say: {
    ask: "Why does a laser need more atoms up than down?",
    points: ["A photon passing an atom in the upper level can bring out another photon", "A photon passing an atom in the lower level can be absorbed, with the same chance", "With more atoms down, more photons are lost than gained", "With more atoms up, each photon turns into more than one"],
    model: "A photon can do two things in the material. It can get an atom in the upper level to emit another photon just like it, or an atom in the lower level can absorb it. For a single atom the chances are the same, so the majority decides. If more atoms are down, the light fades, as it does in ordinary glass or gas. If more are up, one photon becomes more than one, and those make even more. That's the avalanche in a laser.",
  },
  step: "Three processes, one number",
  make: (r, level): Made | null => {
    const n = r.pick([2, 3, 4, 5, 7, 9, 11, 14, 19, 24, 49]), A = r.pick([0.001, 0.002, 0.003, 0.004, 0.005]);
    if (level === 1) {
      const kind = r.int(0, 2), up = `An atom in the upper level emits a photon into a certain empty state with a chance of ${num(A)} in a second`;
      if (kind === 0) return {
        question: `${up}. Now there are ${n} photons in that state. What's the chance in a second that the atom adds another one?`,
        right: { value: (n + 1) * A, why: `The ${n} photons bring out light, and 1 comes by itself: (${n} + 1) × ${num(A)} = ${num((n + 1) * A)}.` },
        wrong: [
          miss(n * A, "lost-the-one", "That's only the part the photons bring out. The atom could also emit one all by itself.", `${n} × ${num(A)} = ${num(n * A)}`),
          miss(A, "like-strangers", "The photons that are there make it more likely, because the new one is another boson joining them.", `Still ${num(A)}`),
          miss(Math.sqrt(n + 1) * A, "upside-down", "The square root belongs to the amplitude. The chance grows with n + 1 itself.", `√${n + 1} × ${num(A)} = ${num(Math.sqrt(n + 1) * A)}`),
        ],
        typed: { unit: "", hint: "How many times as likely is another boson to join if n are already there?" },
        solution: [`Photons are bosons. With ${n} in the state, another one is ${n} + 1 = ${n + 1} times as likely to join.`, `So the chance is ${n + 1} × ${num(A)} = ${num((n + 1) * A)} in a second.`],
        sense: `In the dark it would be 1 × ${num(A)}. The light that's already there does the rest.`,
        proof: () => { let sum = A; for (let i = 0; i < n; i++) sum += A; return sum; },
      };
      if (kind === 1) return {
        question: `${up}. Now an atom in the lower level sits in that light, with ${n} photons in the state. What's the chance that it absorbs one in a second?`,
        right: { value: n * A, why: `Absorbing is emitting with the film run backwards, from ${many(n - 1, "photon")} to ${n}. So the factor is ${n}, and ${n} × ${num(A)} = ${num(n * A)}.` },
        wrong: [
          miss((n + 1) * A, "upside-down", `n + 1 is the factor for emitting. An atom that absorbs one takes the state from ${n} photons to ${n - 1}, and run backwards that's ${n - 1} + 1.`, `(${n} + 1) × ${num(A)} = ${num((n + 1) * A)}`),
          miss(A, "like-strangers", "More light means more gets absorbed. With twice as many photons it's twice as likely.", `Still ${num(A)}`),
          miss(n * n * A, "upside-down", "The chance is proportional to the light, not to its square. Twice as much light means twice as much absorbed.", `${n}² × ${num(A)} = ${num(n * n * A)}`),
        ],
        typed: { unit: "", hint: "Run the film backwards. The atom emits a photon into a state that has one fewer in it." },
        solution: [`Run the film backwards. Then the atom emits a photon into a state that holds ${n - 1}, and afterward there are ${n}.`, `The factor for that is ${n - 1} + 1 = ${n}, and forward and backward are equally likely.`, `So the chance is ${n} × ${num(A)} = ${num(n * A)} in a second.`],
        sense: "From an empty state there's nothing to absorb, and the rule gives 0 for that.",
        proof: () => solve((x) => x / A - ((n - 1) + 1), 0, 100),
      };
      if (kind === 2) {
        const m = r.pick([1, 3, 4, 9, 19, 24, 49, 99]);
        return {
          question: `There ${m === 1 ? "is" : "are"} ${many(m, "photon")} in a state, and atoms in the upper level emit more light into it. What percent of the new photons would have come even in the dark?`,
          right: { value: 100 / (m + 1), why: `Out of ${m + 1} parts, ${m} ${m === 1 ? "is" : "are"} brought out by the light and 1 comes by itself. 1 / ${m + 1} is ${num(100 / (m + 1))}%.` },
          wrong: [
            miss((100 * m) / (m + 1), "upside-down", "That's the share brought out by the light. The question asks for the rest.", `${m} / ${m + 1} = ${num((100 * m) / (m + 1))}%`),
            ...(m > 1 ? [miss(100 / m, "lost-the-one", "You compared it with the part the light brings out, not with the whole.", `1 / ${m} = ${num(100 / m)}%`)] : []),
            miss(0, "lost-the-one", "An atom can also emit light all by itself. If it couldn't, no light could ever get started.", "It takes light to make light."),
            miss(100, "like-strangers", "The photons that are there do bring out more. Without that there would be no lasers.", "Atoms don't care about the light."),
          ],
          typed: { unit: "%", hint: "Emitting goes with n + 1. Which part of that is there when n is zero?" },
          solution: [`With ${m} there, emitting goes with ${m} + 1 = ${m + 1}.`, `The 1 is there even in the dark, and the ${m} ${m === 1 ? "is" : "are"} brought out by the light.`, `So the share that comes by itself is 1 / ${m + 1} = ${num(100 / (m + 1))}%.`],
          sense: "The more light there is, the smaller this share gets. In a laser beam it's practically nothing.",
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
          question: `Out of 100 atoms, ${N2} are in the upper level and ${N1} in the lower one. There are ${n} photons in one state. In the dark, an upper atom emits a photon into this state with a chance of ${num(A)} in a second. By how many photons a second does the light in this state change now, on average? Use a minus sign if it's getting weaker.`,
          right: { value: net, why: `The upper atoms give ${N2} × ${n + 1} × ${num(A)} = ${num(gives)}. The lower ones take ${N1} × ${n} × ${num(A)} = ${num(takes)}. The difference is ${num(net)}.` },
          wrong: [
            miss(gives, "some-of-the-parts", "That's what the upper atoms give. The lower ones absorb some at the same time.", `${N2} × ${n + 1} × ${num(A)} = ${num(gives)}`),
            miss((N2 - N1) * n * A, "lost-the-one", "You left out the light that atoms emit by themselves.", `(${N2} − ${N1}) × ${n} × ${num(A)} = ${num((N2 - N1) * n * A)}`),
            miss(-net, "upside-down", `Upper atoms give and lower atoms take. Here ${net > 0 ? "they give more than they take" : "they take more than they give"}.`, `${num(takes)} − ${num(gives)} = ${num(-net)}`),
            miss((N2 - N1) * (n + 1) * A, "upside-down", "The n + 1 is only for emitting. Absorbing goes with n.", `(${N2} − ${N1}) × ${n + 1} × ${num(A)} = ${num((N2 - N1) * (n + 1) * A)}`),
          ],
          typed: { unit: "photons a second", hint: "Work out two things: what the upper atoms give, with n + 1, and what the lower atoms take, with n." },
          solution: [`Each upper atom emits with a chance of (${n} + 1) × ${num(A)}. All ${N2} together give ${N2} × ${n + 1} × ${num(A)} = ${many(gives, "photon")} a second.`, `Each lower atom absorbs with a chance of ${n} × ${num(A)}. All ${N1} together take ${N1} × ${n} × ${num(A)} = ${num(takes)} a second.`, `So the light changes by ${num(gives)} − ${num(takes)} = ${many(net, "photon")} a second.`],
          sense: N2 > N1 ? "More atoms are up than down, so the light grows, just as in a laser." : net > 0 ? "Fewer atoms are up than down, but there's so little light that what they emit by themselves still wins." : "More atoms are down than up, so the light fades, as it does in ordinary matter.",
          proof: () => { let sum = 0; for (let atom = 0; atom < 100; atom++) sum += atom < N2 ? A * n + A : -A * n; return sum; },
        };
      }
      const settle = N2 / (N1 - N2);
      if (N1 <= N2 || settle < 0.05 || settle > 60) return null;
      const extra = r.pick([1, 10, 100, 1000]);
      return {
        question: `In a closed box, ${num(N1 * extra)} atoms are kept in the lower level and ${num(N2 * extra)} in the upper one. They emit and absorb light until the number of photons in a state stops changing. How many photons does the state hold then, on average?`,
        right: { value: settle, why: `The atoms give as much as they take: ${num(N2 * extra)} (n + 1) = ${num(N1 * extra)} n. So n = ${num(N2 * extra)} / ${num((N1 - N2) * extra)} = ${num(settle)}.` },
        wrong: [
          miss(N2 / N1, "lost-the-one", "You left out the light that atoms emit by themselves. What you found is n/(n + 1), not n.", `${num(N2 * extra)} / ${num(N1 * extra)} = ${num(N2 / N1)}`),
          miss(N1 / (N1 - N2), "upside-down", "The lower atoms take light away, so having more of them has to mean less light.", `${num(N1 * extra)} / ${num((N1 - N2) * extra)} = ${num(N1 / (N1 - N2))}`),
          miss((N1 - N2) / N2, "upside-down", "The fraction is upside down. If nearly as many atoms are up as down, there has to be a lot of light.", `${num((N1 - N2) * extra)} / ${num(N2 * extra)} = ${num((N1 - N2) / N2)}`),
        ],
        typed: { unit: "photons", hint: "What the upper atoms give, with n + 1, has to equal what the lower ones take, with n." },
        solution: [`Upper atoms emit with n + 1 and lower ones absorb with n. The chance |a|² is the same for both, so it cancels.`, `When nothing changes anymore, ${num(N2 * extra)} × (n + 1) = ${num(N1 * extra)} × n.`, `So ${num(N2 * extra)} = (${num(N1 * extra)} − ${num(N2 * extra)}) × n = ${num((N1 - N2) * extra)} × n.`, `n = ${num(N2 * extra)} / ${num((N1 - N2) * extra)} = ${num(settle)}.`],
        sense: `You can check it: n/(n + 1) should be ${num(N2 * extra)}/${num(N1 * extra)} = ${num(N2 / N1)}, and ${num(settle)} / ${num(settle + 1)} is ${num(settle / (settle + 1))}.`,
        proof: () => { let m = 0; for (let i = 0; i < 40000; i++) m += 0.002 * (N2 * (m + 1) - N1 * m); return m; },
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const lost = r.pick([2, 3, 4, 5, 6, 8, 10]), a = r.pick([0.01, 0.02, 0.04, 0.05]), low = r.int(1, 9), more = lost / a / 100, v = low + more, e8 = " × 10⁸";
      return {
        question: `In a laser, the mirrors and the glass lose light. For each photon that's there, ${lost} million a second disappear. In the dark, an atom in the upper level would emit ${num(a)} photons a second into this state. ${low}${e8} atoms are in the lower level. How many have to be in the upper level so that the light, once it's strong, doesn't die out? Answer in units of 10⁸ atoms.`,
        right: { value: v, why: `Each upper atom beyond the number of lower ones adds ${num(a)} a second for each photon. To make up for ${lost} million, you need ${lost},000,000 / ${num(a)} = ${num(more)}${e8} extra. Together with the ${low}${e8} that match the lower ones, that's ${num(v)}${e8}.` },
        wrong: [
          miss(more, "stopped-early", "That's how many more have to be up than down. The question asks for all that are up.", `${lost},000,000 / ${num(a)} = ${num(more)}${e8}`),
          miss(low, "some-of-the-parts", "With as many up as down, the atoms give as much as they take. But the mirrors lose light too.", `As many up as down: ${low}${e8}`),
          miss(Math.abs(more - low), "upside-down", "You subtracted the lower atoms. But they absorb light, so the upper ones have to make up for them as well.", `${num(Math.max(more, low))} − ${num(Math.min(more, low))} = ${num(Math.abs(more - low))}`),
        ].filter((w) => w.value > 0),
        typed: { unit: "× 10⁸ atoms", hint: "With so many photons the 1 doesn't matter, so an upper atom gives as much as a lower one takes." },
        solution: [
          "Look at it for each photon that's there. With many photons, n + 1 is practically n, so each upper atom gives as much as each lower one takes.",
          `So for each photon the atoms add (up − down) × ${num(a)} a second, and the mirrors and the glass lose ${lost} million a second.`,
          `Those are equal when up − down = ${lost},000,000 / ${num(a)} = ${num(more)}${e8}.`,
          `${low}${e8} are down, so in units of 10⁸, ${low} + ${num(more)} = ${num(v)} have to be up.`,
        ],
        sense: "This is the threshold of a laser. Below it you have a lamp, and above it an avalanche.",
        proof: () => { const n = 1e9; return solve((up) => up * 1e8 * (n + 1) * a - low * 1e8 * n * a - n * lost * 1e6, 0, 1000); },
      };
    }
    if (kind === 1) {
      const G = r.int(2, 9), T = r.int(1, 9), K = r.int(1, 9), rest = T + K - G, v = G / rest;
      if (rest <= 0 || v < 0.2) return null;
      return {
        question: `One state of light sits between two mirrors. If it were empty, the atoms in the upper level would emit ${G} million photons a second into it altogether. For each photon that's there, the lower atoms absorb ${T} million a second and the mirrors lose ${K} million a second. How many photons are in the state once nothing changes anymore?`,
        right: { value: v, why: `Gains and losses have to be equal: ${G} (n + 1) = ${T} n + ${K} n. So ${G} = ${rest} n, and n = ${num(v)}.` },
        wrong: [
          miss(G / (T + K), "like-strangers", "You let the atoms emit only what they would in the dark. But the photons that are there bring out more.", `${G} = ${T + K} n`, `n = ${num(G / (T + K))}`),
          ...(T > G ? [miss(G / (T - G), "some-of-the-parts", "You left out the loss at the mirrors.", `${G} (n + 1) = ${T} n`, `n = ${num(G / (T - G))}`)] : []),
          ...(K > G ? [miss(G / (K - G), "some-of-the-parts", "You left out what the lower atoms absorb.", `${G} (n + 1) = ${K} n`, `n = ${num(G / (K - G))}`)] : []),
          miss(rest / G, "upside-down", "The fraction is upside down. If the atoms emit more light, there have to be more photons.", `${rest} / ${G} = ${num(rest / G)}`),
          miss((T + K) / rest, "upside-down", "The 1 ended up on the wrong side. The light that comes without any help is gained, not lost.", `${G} n = ${T + K} (n − 1)`, `n = ${T + K} / ${rest} = ${num((T + K) / rest)}`),
        ],
        typed: { unit: "photons", hint: "The upper atoms give with n + 1. The lower atoms and the mirrors take with n." },
        solution: [
          `With n photons there, the upper atoms give ${G} × (n + 1) million a second.`,
          `The lower atoms take ${T} × n and the mirrors lose ${K} × n, so together ${T + K} × n million a second.`,
          `When nothing changes, ${G} n + ${G} = ${T + K} n. Subtract ${G} n from both sides, and you have ${G} = ${rest} n.`,
          `n = ${G} / ${rest} = ${num(v)}, on average.`,
        ],
        sense: `If the upper atoms gave ${T + K} million or more, the light would never settle down. Then you'd have a laser.`,
        proof: () => { let n = 0; for (let i = 0; i < 60000; i++) n += 0.001 * (G * (n + 1) - T * n - K * n); return n; },
      };
    }
    const grow = r.pick([4, 5, 6, 8, 10, 12]), lose = r.pick([1, 2, 3, 4, 5]), trips = r.pick([50, 100, 150, 200, 300]), each = (1 + grow / 100) * (1 - lose / 100), v = each ** trips;
    if (each < 1.01 || v > 1e12) return null;
    return {
      question: `Light runs back and forth in a laser. On each trip, the atoms in the upper level turn every photon into ${num(1 + grow / 100)}, on average, and then the mirrors let ${lose}% of the light out. You start with one photon. How many are there after ${trips} trips, if the atoms are always raised to the upper level again?`,
      right: { value: v, why: `Each trip multiplies the number by ${num(1 + grow / 100)} × ${num(1 - lose / 100)} = ${num(each, 5)}. After ${trips} trips that's ${num(each, 5)}${raised(trips)} = ${num(v)}.` },
      wrong: [
        miss(1 + trips * (each - 1), "grows-evenly", "You added the gain from one trip over and over. But the new photons bring out more light too, so each trip multiplies.", `1 + ${trips} × ${num(each - 1)} = ${num(1 + trips * (each - 1))}`),
        miss((1 + grow / 100) ** trips, "some-of-the-parts", "You left out the loss at the mirrors, and it happens on every trip.", `${num(1 + grow / 100)}${raised(trips)} = ${num((1 + grow / 100) ** trips)}`),
        miss(each, "stopped-early", "That's the factor for one trip. It applies again on every trip.", `${num(1 + grow / 100)} × ${num(1 - lose / 100)} = ${num(each, 5)}`),
      ],
      typed: { unit: "photons", hint: "By what factor does the number change on one trip, with the gain and the loss together? Then apply that factor again and again." },
      solution: [`On one trip the atoms multiply the light by ${num(1 + grow / 100)}, and the mirrors keep ${num(1 - lose / 100)} of it. Together that's ${num(each, 5)}.`, "Every photon brings out others, including the new ones. So the next trip multiplies by the same factor again.", `After ${trips} trips: ${num(each, 5)}${raised(trips)} = ${num(v)}.`],
      sense: "It can't go on forever. In the end the light empties the upper level as fast as the atoms are raised, and the gain drops until it just covers the loss.",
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
const inKT = (z: number) => (z === 1 ? "exactly kT" : `${num(z)} times kT`);

const photonNumber: Idea = {
  id: "photon-number", name: "How many photons are there?",
  spot: "Light in a box or in the glow of something hot. You're given a temperature, a frequency or the power of e, and you're asked for photons, energy or brightness.",
  teach: [
    "Take a thousand identical boxes at the same temperature, and look at the same state of light in each. A photon costs energy, so every extra photon makes a box rarer, always by the same factor. Say the factor is ½. Then 500 boxes hold no photon, 250 hold one, 125 hold two, about 63 hold three, and so on.",
    "For the average, add up 250 × 1 + 125 × 2 + 63 × 3 and so on, and divide by 1,000. You get 1. The formula agrees: with a factor of ½ the power of e is 2, and 1/(2 − 1) = 1. Now make the photon more expensive, so that the factor is 1/10. Then 900 boxes are empty, 90 hold one and 9 hold two, and the average is 0.11. The formula says 1/(10 − 1), which is the same.",
    "So one number decides everything, the cost of a photon divided by kT. If it's small, there are many photons, about kT divided by the cost, and the energy comes out near kT. If it's big, the state is almost always empty.",
    "To get the brightness of one color, multiply three things: the number of states, which grows with f², the energy h f of one photon, and the average number n.",
  ],
  see: {
    demo: { plot: "photoncount" },
    guess: "Leave the temperature at 300 K, which is about room temperature. Set the frequency to 1, then 10, then 40. One photon costs 0.2, then 1.6, then 6.4 times kT. How many photons do you expect each time, and how well does the old theory do?",
    saw: "You get 5.8, then 0.3, then 0.002 photons. The old theory says 6.3, then 0.6, then 0.2. For cheap photons the two nearly agree, but for expensive ones the old theory gives far too many. At 40 it's off by a factor of about a hundred.",
  },
  plan: [
    "Find what one photon costs, measured in kT: h f divided by k T.",
    "Raise e to that number, subtract 1, and divide 1 by the result. That's n.",
    "If the question asks for energy, multiply n by the energy of one photon.",
    "If it asks for brightness, multiply by the number of states too, which goes with f².",
    "Compare with the old kT. The true energy always has to be smaller.",
  ],
  say: {
    ask: "Your walls are warm. Why don't they glow blue, if every kind of wave can carry heat energy?",
    points: ["Light comes in lumps of energy h f", "At room temperature one blue photon costs about a hundred times kT", "So a state like that is almost always empty", "Slow waves are cheap, so the walls do give off infrared"],
    model: "Every wave can carry energy, but only in lumps, and at room temperature a lump of blue light costs about a hundred times kT. The chance that heat collects that much in one place is practically zero, so those waves stay empty. Slower waves have cheaper lumps. That's why the walls do glow, only in infrared, which I can't see. If you heated them to a thousand degrees or so, they could afford lumps of red light.",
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
          right: { value: n, why: `Subtract 1 and divide 1 by what's left: 1 / (${num(E, 5)} − 1) = 1 / ${num(E - 1, 5)} = ${num(n)}.` },
          wrong: [
            miss(1 / E, "lost-the-one", "You forgot to subtract the 1. For slow waves, that's what makes the number so big.", `1 / ${num(E, 5)} = ${num(1 / E)}`),
            miss(E - 1, "upside-down", "That's only the bottom of the fraction. A big power of e means expensive photons, so it has to give only a few of them.", `${num(E, 5)} − 1 = ${num(E - 1, 5)}`),
            miss(1 / (E + 1), "upside-down", "You added the 1, but it has to be subtracted.", `1 / (${num(E, 5)} + 1) = ${num(1 / (E + 1))}`),
          ],
          typed: { unit: "photons", hint: "n = 1/(e^(h f/(k T)) − 1). Subtract 1, then divide 1 by what's left." },
          solution: [`Planck's rule: n = 1 / (e^(h f/(k T)) − 1).`, `${num(E, 5)} − 1 = ${num(E - 1, 5)}.`, `1 / ${num(E - 1, 5)} = ${many(n, "photon")}, on average.`],
          sense: `You can check it: n/(n + 1) = ${num(n)} / ${num(n + 1)} = ${num(n / (n + 1))}, and 1 / ${num(E, 5)} is the same.`,
          proof: () => countRungs(Math.log(E)),
        };
      }
      if (kind === 1) {
        const share = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8, 0.9, 0.95, 0.96, 0.98]), n = share / (1 - share);
        return {
          question: `In ${r.pick(["an iron oven", "a clay oven", "a hot closed box", "a furnace"])}, for every 100 atoms in the lower level there are ${num(100 * share)} in the upper one. The step between the two levels is exactly the energy of one photon of a certain light. How many photons are in one state of this light, on average?`,
          right: { value: n, why: `In balance n/(n + 1) = ${num(share)}. So n = ${num(share)} / (1 − ${num(share)}) = ${num(n)}.` },
          wrong: [
            miss(share, "lost-the-one", "That's n/(n + 1), not n. The atoms also emit light by themselves, and that's where the 1 comes from.", `${num(100 * share)} / 100 = ${num(share)}`),
            miss(1 / share, "upside-down", "The fraction is upside down, and the 1 is missing. More atoms in the upper level has to mean more light.", `100 / ${num(100 * share)} = ${num(1 / share)}`),
            miss((1 - share) / share, "upside-down", "That's 1/n. The top and bottom of the fraction are switched.", `(1 − ${num(share)}) / ${num(share)} = ${num((1 - share) / share)}`),
          ],
          typed: { unit: "photons", hint: "Just as many atoms go up as come down: N₁ n = N₂ (n + 1)." },
          solution: [`In balance, just as many atoms go up as come down: 100 × n = ${num(100 * share)} × (n + 1).`, `Subtract ${num(100 * share)} n from both sides: ${num(100 - 100 * share)} × n = ${num(100 * share)}.`, `n = ${num(100 * share)} / ${num(100 - 100 * share)} = ${num(n)}.`],
          sense: "The closer the two numbers of atoms are, the more light there is.",
          proof: () => solve((m) => m / (m + 1) - share, 0, 1000),
        };
      }
      const z = r.pick([0.05, 0.1, 0.2, 0.3, 0.4, 0.5, 0.7, 1, 1.5, 2, 2.5, 3, 4, 5]), E = Math.exp(z), v = inState(z);
      return {
        question: `For ${who}, one photon costs ${inKT(z)}. How many photons are in that state, on average?`,
        right: { value: v, why: `e raised to ${num(z)} is ${num(E, 5)}. Subtract 1, divide 1 by what's left, and you get ${num(v)}.` },
        wrong: [
          miss(1 / z, "every-wave-kt", "That gives the wave the energy kT, as in the old theory. It's only nearly right for very cheap photons.", `kT / (${num(z)} kT) = ${num(1 / z)}`),
          miss(1 / E, "lost-the-one", "You have to subtract the 1 before you divide.", `1 / ${num(E, 5)} = ${num(1 / E)}`),
          miss(E - 1, "upside-down", "That's only the bottom of the fraction. Divide 1 by it.", `${num(E, 5)} − 1 = ${num(less1(E), 5)}`),
        ],
        typed: { unit: "photons", hint: `First raise e to ${num(z)}. Then subtract 1, and divide 1 by what's left.` },
        solution: [`The cost of a photon, measured in kT, goes in the exponent: ${num(z)}.`, `e raised to ${num(z)} is ${num(E, 5)}, and ${num(E, 5)} − 1 = ${num(less1(E), 5)}.`, `n = 1 / ${num(less1(E), 5)} = ${num(v)}.`],
        sense: z < 0.5 ? "The photon is cheap, so there are several of them." : z > 2 ? "The photon costs much more than kT, so the state is empty most of the time." : "The photon costs about as much as heat can offer, so sometimes there is one and sometimes there isn't.",
        proof: () => countRungs(z),
      };
    }
    if (level === 2) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const z = r.pick([0.1, 0.2, 0.3, 0.5, 0.8, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8]), E = Math.exp(z), n = inState(z), v = z * n, asked = r.chance(0.5);
        if (asked) return {
          question: `In one state of light in ${r.pick(["a hot oven", "a furnace", "a cold box", "a star"])}, a photon costs ${inKT(z)}. How much energy does the state hold on average, measured in kT?`,
          right: { value: v, why: `n = 1/(${num(E, 5)} − 1) = ${num(n, 4)} ${n === 1 ? "photon" : "photons"}, and each one has ${num(z)} kT. That makes ${num(v)} kT.` },
          wrong: [
            miss(1, "every-wave-kt", "The old theory gives kT to every wave. That's only nearly right when a photon costs much less than kT.", "Every wave has kT"),
            miss(n, "stopped-early", "That's the number of photons. Each one brings its own energy.", `1 / (${num(E, 5)} − 1) = ${num(n)}`),
            miss(z / E, "lost-the-one", "You didn't subtract the 1, so the number of photons came out too small.", `${num(z)} / ${num(E, 5)} = ${num(z / E)}`),
          ],
          typed: { unit: "kT", hint: "Find the number of photons first. Then multiply by the energy of one." },
          solution: [`e raised to ${num(z)} is ${num(E, 5)}, so n = 1 / (${num(E, 5)} − 1) = ${num(n, 4)} photons.`, `Each photon has an energy of ${num(z)} kT.`, `Together that's ${num(z)} × ${num(n, 4)} = ${num(v)} kT.`],
          sense: v > 0.85 ? "That's nearly the kT of the old theory, because this photon is cheap." : "It's less than kT, as it has to be. The more expensive the photon, the farther below kT you get.",
          proof: () => z * countRungs(z),
        };
        return {
          question: `The old theory gives every wave the energy kT. If a wave's photons cost ${inKT(z)}, how many times too much is that?`,
          right: { value: 1 / v, why: `The wave holds ${num(z)} / (${num(E, 5)} − 1) = ${num(v, 4)} kT. The old theory says 1 kT, and 1 / ${num(v, 4)} = ${num(1 / v)}.` },
          wrong: [
            miss(E, "lost-the-one", "You used the power of e by itself. You have to subtract the 1 from it, and then count what each photon costs.", `e raised to ${num(z)} = ${num(E, 5)}`),
            miss(v, "upside-down", "That's the true energy in kT. The question asks how many times bigger the old value is.", `${num(z)} / (${num(E, 5)} − 1) = ${num(v)}`),
            miss(E - 1, "stopped-early", "That compares kT with the number of photons. You also have to count what each photon costs.", `${num(E, 5)} − 1 = ${num(less1(E), 5)}`),
          ],
          typed: { unit: "times", hint: "Find the true energy of the wave in kT, and compare 1 with it." },
          solution: [`The number of photons is 1 / (${num(E, 5)} − 1) = ${num(n, 4)}.`, `Their energy is ${num(n, 4)} × ${num(z)} kT = ${num(v, 4)} kT.`, `The old theory says 1 kT, and that's 1 / ${num(v, 4)} = ${num(1 / v)} times as much.`],
          sense: z < 0.6 ? "For cheap photons the old theory is nearly right." : "The more expensive the photons, the worse the old theory gets, and it happens fast.",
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
          miss(1 / z, "every-wave-kt", "That gives the wave the energy kT. The old theory only works when a photon costs much less than kT.", `kT / (h f) = ${num(1 / z)}`),
          miss(1 / E, "lost-the-one", "You have to subtract the 1 from the power of e.", `1 / e^${num(z, 4)} = ${num(1 / E)}`),
          miss(inState(1 / z), "upside-down", "The exponent is upside down. It's the cost of a photon divided by kT.", `(k T)/(h f) = ${num(1 / z)}`, `1/(e^${num(1 / z)} − 1) = ${num(inState(1 / z))}`),
          miss(z, "stopped-early", "That's the cost of a photon in kT. It goes in the exponent.", `h f/(k T) = ${num(z)}`),
        ].filter((w) => w.value < 1e9 && w.value > 1e-15),
        typed: { unit: "photons", hint: `Find h f and then k T, both in joules. Their ratio goes in the exponent.${z > 3 ? " Keep four digits there, because the power of e is sensitive to every one of them." : ""}` },
        solution: [`One photon has h f = 6.626 × 10⁻³⁴ × ${num(f * THz)} = ${num(price, 4)} J.`, `Heat offers k T = 1.381 × 10⁻²³ × ${num(T)} = ${num(heat, 4)} J.`, `So the photon costs ${num(price, 4)} / ${under(heat, 4)} = ${num(z, 4)} kT.`, `n = 1 / (e^${num(z, 4)} − 1) = ${num(n)}.`],
        sense: n > 5 ? "The photon is cheap at this temperature, so there are many. Radio engineers can treat waves like these as smooth." : n > 1 ? "The photon costs less than kT, so on average there is more than one." : n > 0.05 ? "The state is often empty, and now and then it holds a photon." : "The state is almost always empty. If light like this still looks bright, that's because there's such a huge number of states.",
        proof: () => countRungs(z),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const f = r.pick([20, 30, 50, 100, 200, 400, 500, 600]), n = r.pick([0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1]), price = PLANCK * f * THz, ln = Math.log(1 + 1 / n), T = price / (BOLTZMANN * ln);
      if (T < 200 || T > 9000) return null;
      return {
        question: `${T > 3000 ? r.pick(["Somebody measures the light at the surface of a star.", "The hot gas in an electric arc is measured by its light."]) : T > 500 ? r.pick(["A physicist measures the glow of a closed oven.", "A probe looks into a furnace through a small hole."]) : T > 330 ? r.pick(["An infrared camera looks at a hot plate.", "Somebody measures the glow of a hot engine."]) : T > 240 ? r.pick(["An infrared camera looks at a wall.", "A satellite measures the glow of the ground below it."]) : r.pick(["A space probe measures the glow of the ground on Mars at night.", "An infrared camera looks into a deep freezer in a laboratory."])} At the frequency ${num(f)} × 10¹² per second there ${n === 1 ? "is 1 photon" : `are ${num(n)} photons`} in each state, on average. What's the temperature? (h/k = 4.80 × 10⁻¹¹ K·s.)`,
        right: { value: T, why: `The power of e is 1 + 1/n = ${num(1 + 1 / n)}, so h f/(k T) is ln ${num(1 + 1 / n)} = ${num(ln)}. T is h f/k divided by that: ${num(price / BOLTZMANN)} / ${num(ln)} = ${num(T)} K.` },
        wrong: [
          miss((price / BOLTZMANN) * n, "every-wave-kt", "You set n h f equal to kT, as in the old theory. That only works when there are many photons in a state.", `${num(n)} × ${num(price / BOLTZMANN)} = ${num((price / BOLTZMANN) * n)} K`),
          miss(price / BOLTZMANN, "stopped-early", "That's the cost of one photon, turned into a temperature. It would only be right if h f were exactly kT.", `4.80 × 10⁻¹¹ × ${num(f * THz)} = ${num(price / BOLTZMANN)} K`),
          ...(n < 1 ? [miss(price / BOLTZMANN / Math.log(1 / n), "lost-the-one", "The power of e is 1 + 1/n. You left out the 1.", `ln ${num(1 / n)} = ${num(Math.log(1 / n))}`, `${num(price / BOLTZMANN)} / ${num(Math.log(1 / n))} = ${num(price / BOLTZMANN / Math.log(1 / n))} K`)] : []),
          miss((price / BOLTZMANN) * ln, "upside-down", "You multiplied, but you have to divide. The fewer photons there are at this frequency, the lower the temperature has to be.", `${num(price / BOLTZMANN)} × ${num(ln)} = ${num((price / BOLTZMANN) * ln)} K`),
        ],
        typed: { unit: "K", hint: "Solve the formula for the power of e, which gives e^(h f/(k T)) = 1 + 1/n. Then take the natural logarithm." },
        solution: [`Solving n = 1/(e^(h f/(k T)) − 1) for the power of e gives e^(h f/(k T)) = 1 + 1/n = 1 + ${num(1 / n)} = ${num(1 + 1 / n)}.`, `The exponent is the natural logarithm of that, so h f/(k T) = ${num(ln)}.`, `h f/k = 4.80 × 10⁻¹¹ × ${num(f * THz)} = ${num(price / BOLTZMANN)} K.`, `T = ${num(price / BOLTZMANN)} / ${num(ln)} = ${num(T)} K.`],
        sense: "This is how you can measure the temperature of a star or a furnace without touching it.",
        proof: () => solve((t) => countRungs(price / (BOLTZMANN * t)) - n, 50, 20000),
      };
    }
    if (kind === 1) {
      const z = r.pick([0.2, 0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 3.5, 4]), k = r.pick([2, 3]), E = Math.exp(z), F = Math.exp(k * z), v = (k ** 3 * (E - 1)) / (F - 1);
      return {
        question: `In an oven, a photon of frequency f costs ${inKT(z)}. Compare the glow at ${k === 2 ? "twice" : "three times"} this frequency with the glow at f, in strips of equal width. How many times as bright is it there?`,
        right: { value: v, why: `The number of states and the cost of a photon together grow by ${k}³ = ${k ** 3}. The number of photons in a state drops from 1/(${num(E, 5)} − 1) to 1/(${num(F, 5)} − 1). Together that gives ${num(v)}.` },
        wrong: [
          miss((k * k * (E - 1)) / (F - 1), "some-of-the-parts", `There are ${k * k} times as many states. But each photon also carries ${k} times the energy.`, `${k * k} × ${num((E - 1) / (F - 1))} = ${num((k * k * (E - 1)) / (F - 1))}`),
          miss((E - 1) / (F - 1), "some-of-the-parts", "That compares the photons in one state. But there are also more states there, and each photon has more energy.", `${num(less1(E), 5)} / ${num(less1(F), 5)} = ${num((E - 1) / (F - 1))}`),
          miss(k * k, "every-wave-kt", "If every wave had kT, only the number of states would count. But expensive photons are rare.", `${k}² = ${k * k}`),
          miss(k ** 3 / Math.exp((k - 1) * z), "lost-the-one", "You didn't subtract the 1 from the powers of e.", `${k ** 3} × ${num(E, 5)} / ${num(F, 5)} = ${num(k ** 3 / Math.exp((k - 1) * z))}`),
        ],
        typed: { unit: "times", hint: "Three things change: the number of states goes with f², the energy of a photon goes with f, and the number of photons in a state changes too." },
        solution: [
          `The number of states in a strip goes with f², so there are ${k * k} times as many.`,
          `Each photon costs ${k} times as much, so now it's ${num(k * z)} kT.`,
          `The number of photons in a state was 1/(${num(E, 5)} − 1) = ${num(inState(z))}. Now it's 1/(${num(F, 5)} − 1) = ${num(inState(k * z))}, which is ${num((E - 1) / (F - 1))} times as many.`,
          `Together that's ${k * k} × ${k} × ${num((E - 1) / (F - 1))} = ${num(v)}.`,
        ],
        sense: v > 1 ? "It's brighter, so the peak of the glow is somewhere above f." : "It's darker, even though there are more states, because the photons have become too expensive.",
        proof: () => (k * k * k * countRungs(k * z)) / countRungs(z),
      };
    }
    const f = r.pick([430, 460, 500, 550, 600, 650, 700]) * THz, wide = r.pick([1, 2, 5, 10]) * 1e9, side = r.pick([1, 2, 5, 10]), T = r.pick([0, 0, 2000, 2400, 2800, 3000, 3200]), V = (side / 100) ** 3;
    const states = (8 * Math.PI * f * f * wide * V) / LIGHT ** 3, z = (PLANCK * f) / (BOLTZMANN * (T || 1)), n = T ? inState(z) : 1, all = states * n, power = all < 1e4 ? 0 : 3 * Math.floor(Math.log10(all) / 3), v = all / 10 ** power, inU = (x: number) => num(x / 10 ** power), ofU = power ? `10${raised(power)} ` : "", say = (x: number) => (power ? `${inU(x)} × 10${raised(power)}` : num(x));
    const box = `a box with sides of ${side} cm`, ask = power ? ` Answer in units of 10${raised(power)}.` : "";
    return {
      question: T ? `${capital(box)} has walls at ${num(T)} K. How many photons does it hold with frequencies in a strip ${num(wide)} per second wide at ${num(f)} per second? (h/k = 4.80 × 10⁻¹¹ K·s, c = 2.998 × 10⁸ m/s.)${ask}` : `How many states of light are there in ${box}, in a strip of frequency ${num(wide)} per second wide at ${num(f)} per second? (c = 2.998 × 10⁸ m/s.)${ask}`,
      right: { value: v, why: `A strip has 8π f² Δf/c³ states in each cubic meter, and that makes ${T ? num(states) : say(states)} in this box.${T ? ` Each one holds 1/(e^${num(z, 4)} − 1) = ${many(n, "photon")} on average, so together there are ${say(all)}.` : ""}` },
      wrong: [
        miss(v / 2, "forgot-two-spins", "Light can vibrate in two directions, and each one counts as a separate state. That doubles the count.", `4π f² Δf/c³ × ${num(V)} m³ = ${num(states / 2)}${T ? " states" : ""}`),
        ...(T ? [miss(states / 10 ** power, "stopped-early", "That's the number of states. How many photons are in each one?", `8π f² Δf/c³ × ${num(V)} m³ = ${num(states)}`), miss(states / z / 10 ** power, "every-wave-kt", "You gave every state the energy kT. But for visible light one photon costs much more than that.", `${num(states)} × kT/(h f) = ${num(states / z)}`)] : [miss(states / V / 10 ** power, "stopped-early", `That's the number in a whole cubic meter. The box is only ${num(V)} of that.`, `8π f² Δf/c³ = ${num(states / V)}`), miss((states * f) / (3 * wide) / 10 ** power, "some-of-the-parts", "That's all the states up to this frequency. The strip holds only a thin layer of them.", `(8π/3) f³/c³ × ${num(V)} m³ = ${num((states * f) / (3 * wide))}`)]),
      ],
      typed: { unit: `${power ? `× ${ofU}` : ""}${T ? "photons" : "states"}`, hint: T ? "First find the number of states, 8π f² Δf/c³ times the volume. Then find the average number of photons in one. Keep four digits in the exponent." : "There are 8π f² Δf/c³ in each cubic meter. Then use the volume of the box." },
      solution: [
        `Each cubic meter has 8π f² Δf/c³ = 8π × (${num(f)})² × ${num(wide)} / (2.998 × 10⁸)³ = ${num(states / V)} states.`,
        `The box has a volume of ${num(side / 100)}³ = ${num(V)} m³, so it holds ${T ? num(states) : say(states)} states of this color.`,
        ...(T ? [`One photon costs h f/(k T) = 4.80 × 10⁻¹¹ × ${num(f)} / ${num(T)} = ${num(z, 4)} kT, so a state holds 1/(e^${num(z, 4)} − 1) = ${many(n, "photon")}.`, `Together that's ${num(states)} × ${num(n)} = ${say(all)} photons.`] : ["The 8π already includes the 2 for the two directions in which light can vibrate."]),
      ],
      sense: T ? "Almost every state is empty, and there's still light, because there are so many states." : "That's hundreds of millions of states or more, in a strip so narrow that no eye could tell its two ends apart. No wonder a lamp never fills any one of them.",
      proof: () => { const L = side / 100, ball = (R: number) => (4 * Math.PI * R ** 3) / 3, R1 = (2 * L * f) / LIGHT, dR = (2 * L * wide) / LIGHT; const dots = (2 * (ball(R1 * 1.001) - ball(R1 * 0.999))) / 8 / ((0.002 * R1) / dR); return (dots * (T ? countRungs(z) : 1)) / 10 ** power; },
    };
  },
};

/** The speed a stone must have, found from its own energy and momentum before and after, at a slant if need be. */
const speedToPay = (energy: number, p: number, slant = 0, mass = (1e5 * p * p) / energy) =>
  solve((v) => { const along = mass * v - p * Math.cos(slant), across = p * Math.sin(slant); return (mass * v * v) / 2 - (along * along + across * across) / (2 * mass) - energy; }, 0, (100 * energy) / p);

const noRubbing: Idea = {
  id: "no-rubbing", name: "Why a slow flow has no friction",
  spot: "Something moves through a liquid or a cold gas where many atoms share one state. You're given the energy and the momentum of what it could stir up, and you're asked for a speed.",
  teach: [
    "Imagine a strange store. Everything has a price and a weight, and there's a limit on what you can pay per kilogram, say 10 dollars. You can have a 15-dollar item that weighs 2 kg. You can't have a 60-dollar item that weighs 1 kg, no matter how rich you are. All that counts is the price per kilogram.",
    "A stone in a liquid shops like that. To make a ripple it has to hand over the energy ε and the momentum p, both at once. When a heavy stone with speed V gives up the momentum p, it loses the energy V p. So its speed is what it can pay for each unit of momentum. At 10 m/s, that's 10 joules for each kg·m/s.",
    "Now go along the shelves and work out ε divided by p for each item. If the smallest of these ratios is 59 m/s, a stone moving at 10 m/s can't buy anything at all. It loses no energy, and that means there's no friction.",
    "If the atoms don't push on each other, there's something cheap on the shelf, a single atom, nudged gently. It costs p²/(2m), so its ratio is p/(2m), and you can make that as small as you like. Then no stone is too slow. When the atoms do push on each other, a gentle nudge becomes sound, and that has one fixed ratio, the speed of sound.",
  ],
  plan: [
    "List what could be stirred up, each with its energy ε and its momentum p.",
    "Divide ε by p for each one. That's the speed at which something heavy can just barely make it.",
    "The smallest ratio is the limit. Below it nothing can be stirred up, so there's no friction.",
    "Is it a free atom? Then ε = p²/(2m), and the ratio goes down to zero for gentle nudges.",
  ],
  say: {
    ask: "All the atoms of a very cold gas share one state. Is that enough for it to flow without friction?",
    points: ["Friction means that something gets stirred up", "Whatever it is has to carry off both energy and momentum, in a certain ratio", "A free atom can be nudged for almost nothing", "If the atoms push on each other, every gentle nudge becomes sound, and a slow flow can't pay for that"],
    model: "No, the crowd is only half of it. Friction means that the flow stirs something up and has to pay for it with energy and momentum, in exactly the ratio that thing needs. If the atoms don't push on each other, you can nudge a single atom very gently, and that costs almost nothing, so even the slowest stone loses speed. If they do push on each other, a nudge becomes a sound wave, and a stone slower than sound can't pay for it. If there's nothing cheaper to stir up, the flow has no friction.",
  },
  step: "Going deeper: the smallest of all",
  before: { lesson: "momentum", what: "momentum is conserved, and kinetic energy is p²/(2m)" },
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
          question: `${what} has the energy ${num(e)} J and the momentum ${num(p)} kg·m/s. What's the slowest speed at which a heavy ${thing} can stir it up?${cold ? " Answer in millimeters a second." : ""}`,
          right: { value: v, why: `Giving up the momentum p costs the ${thing} the energy V p. That has to equal ε, so V = ε/p = ${num(v)} ${unit}.` },
          wrong: [
            miss(p / e, "upside-down", "The fraction is upside down. If something costs more energy, you need more speed, not less.", `p/ε = ${num(p)} / ${under(e)} = ${num(p / e)}`),
            miss(2 * v, "upside-down", "That's a rule for a free atom, turned around. Here you're given the energy and the momentum, and V p has to pay for ε.", `2 ε/p = ${num(2 * v)} ${unit}`),
            miss(v / 2, "upside-down", "The ½ belongs to a single free atom. Something heavy loses V p, without a ½.", `½ × ${num(v)} = ${num(v / 2)} ${unit}`),
          ],
          typed: { unit, hint: "When something heavy with speed V gives up the momentum p, it loses the energy V p." },
          solution: [`It has to hand over ${num(p)} kg·m/s and ${num(e)} J at the same time.`, "Something heavy that gives up p loses the energy V p, and that has to pay for ε.", `V = ε/p = ${num(e)} / ${under(p)}${plain} = ${num(v)} ${unit}.`],
          sense: !cold ? "Anything slower glides past and leaves no trace of this kind." : "That's only millimeters a second. These clouds are so cold and thin that even this is fast.",
          proof: () => k * speedToPay(e, p),
        };
      }
      if (kind === 1) {
        const cold = r.chance(0.5), c = cold ? r.pick([1.5, 2, 2.4, 3, 4, 5]) : r.pick([238, 238, 250, 270, 300, 330, 360]), L = cold ? r.pick([2, 3, 4, 5, 6, 8, 10]) : r.pick([5, 10, 20, 50, 100, 200]), f = round((c * (cold ? 1e3 : 1e9)) / L, 4), unit = cold ? "mm/s" : "m/s", small = cold ? "micrometers" : "nanometers";
        return {
          question: `${cold ? "In a cloud of very cold atoms" : c === 238 ? "In very cold helium" : "In very cold helium under pressure"}, a sound has a wavelength of ${L} ${small} and a frequency of ${num(f, 4)} per second. How fast does a heavy ${thing} have to be to make a lump of this sound?${cold ? " Answer in millimeters a second." : ""}`,
          right: { value: c, why: `The energy is h f and the momentum is h/λ. In the ratio h cancels, so V = f λ = ${num(c)} ${unit}, the speed of the sound.` },
          wrong: [
            miss(c / 2, "upside-down", "The ½ belongs to free atoms. For sound, the energy grows in proportion to the momentum.", `½ × ${num(c)} = ${num(c / 2)} ${unit}`),
            miss(f * L, "stopped-early", `That's the distance in ${small} for each second. You still have to convert it to ${cold ? "millimeters" : "meters"}.`, `${num(f, 4)} × ${L} = ${num(f * L)}`),
            miss(0, "crowd-is-enough", "A crowd in one state doesn't make sound free, and it doesn't make it impossible either. The cost is ε/p, and anything heavy that's fast enough can pay it.", "The crowd lets everything through."),
          ],
          typed: { unit, hint: "A lump of sound has the energy h f and the momentum h/λ. What's left when you divide them?" },
          solution: ["A lump of sound has the energy h f and the momentum h/λ.", "Divide them: h f ÷ (h/λ) = f λ. Planck's constant cancels.", `f λ = ${num(f, 4)} × ${L} ${small} = ${num(f * L)} ${small} a second, which is ${num(c)} ${unit}. That's just the speed of the sound itself.`],
          sense: "You'd get the same for any other wavelength of this sound. So anything slower than the sound can't make any of it.",
          proof: () => { const meters = L * (cold ? 1e-6 : 1e-9); return (cold ? 1000 : 1) * speedToPay(PLANCK * f, PLANCK / meters); },
        };
      }
      const V = r.pick([5, 10, 15, 20, 25, 30, 40, 50]), k = r.pick([1, 1.5, 2, 2.5, 3]), v = (V * k) / 10, atom = (k * k) / (2 * 0.6646);
      return {
        question: `A ${thing} moves through very cold helium at ${V} m/s and gives up the momentum ${num(k)} × 10⁻²⁴ kg·m/s, straight ahead. It's much heavier than an atom. How much energy does it lose, in units of 10⁻²³ J?`.replace("1 × 10⁻²⁴", "10⁻²⁴"),
        right: { value: v, why: `Something heavy that gives up p loses V p: ${V} × ${num(k)} × 10⁻²⁴ J, and that's ${num(v)} × 10⁻²³ J.` },
        wrong: [
          miss(v / 2, "upside-down", "½ m v² is all the energy of a moving object. The loss from a small change in momentum is V p, without a ½.", `½ × ${V} × ${num(k)} × 10⁻²⁴ = ${num(v / 2)} × 10⁻²³`),
          miss(atom * 10, "upside-down", "That's what a single helium atom at rest would gain from this momentum, with its own small mass in the formula. Here you want what the heavy object loses.", `p²/(2m) = ${num(atom * 10)} × 10⁻²³ J`),
          miss(v * 10, "stopped-early", "Watch the unit. The question counts in 10⁻²³ J, which is ten times as much as 10⁻²⁴ J.", `${V} × ${num(k)} = ${num(v * 10)}`),
        ],
        typed: { unit: "× 10⁻²³ J", hint: "Its energy is (momentum)²/(2M). What happens to that when the momentum drops a little? For something heavy, only V p is left." },
        solution: ["The kinetic energy is (M V)²/(2M). After giving up p, it's (M V − p)²/(2M).", "The difference is V p − p²/(2M), and for something heavy the last term is practically nothing.", `V p = ${V} × ${num(k)} × 10⁻²⁴ = ${num(v * 10)} × 10⁻²⁴ J, or ${num(v)} × 10⁻²³ J.`],
        sense: k === 2 && V < 55 ? "The cheapest lump with about this momentum costs 11.9 × 10⁻²³ J, so at this speed it can't be paid for." : "If nothing in the helium costs exactly this much with this momentum, nothing can be handed over.",
        proof: () => { const M = 1e12; let lost = 0; for (let i = 0, now = V; i < 100; i++) { lost += (now * k) / 100; now -= k / 100 / M; } return lost / 10; },
      };
    }
    if (level === 2) {
      const kind = r.int(0, 1);
      if (kind === 0) {
        const [atom, m, speeds] = r.pick([["helium-4", 6.646e-27, [2, 4, 6, 8, 10, 12, 20]], ["rubidium-87", 1.443e-25, [2, 4, 6, 10, 20]], ["sodium-23", 3.818e-26, [4, 6, 10, 20, 50]]] as const), u = r.pick(speeds), cold = atom !== "helium-4", unit = cold ? "mm/s" : "m/s", k = cold ? 1000 : 1, p = (m * u) / k, askSpeed = r.chance(0.5), inMm = cold ? " Answer in millimeters a second." : "";
        if (askSpeed) return {
          question: `Imagine a cold cloud of ${atom} atoms that don't push on each other. A heavy ${thing} knocks out a single atom with the momentum ${num(p)} kg·m/s, straight ahead. An atom has a mass of ${num(m)} kg. How fast does the ${thing} have to be?${inMm}`,
          right: { value: u / 2, why: `ε = p²/(2m), so ε/p = p/(2m) = ${num(p)} / (2 × ${num(m)}) = ${num(u / 2)} ${unit}.` },
          wrong: [
            miss(u, "upside-down", "That's the speed of the atom afterward. Its energy has a ½ in it, so whatever knocks it out needs only half of that speed.", `p/m = ${num(u)} ${unit}`),
            miss(0, "cheapest-energy", "Any speed is enough to knock out some atom if you're gentle enough. But this one carries a certain momentum, and that has its price.", "As slow as you like"),
            miss(2 * u, "upside-down", "The 2 ended up in the wrong place. It belongs on the bottom.", `2 p/m = ${num(2 * u)} ${unit}`),
          ],
          typed: { unit, hint: "The free atom has the energy p²/(2m). Divide that by p." },
          solution: [`The atom flies off with the energy p²/(2m) and the momentum p.`, `The ${thing} pays V p, so V = ε/p = p/(2m).`, `${num(p)} / (2 × ${num(m)}) = ${num(u / 2)} ${unit}.`],
          sense: "Half the momentum takes half the speed, and so on down to nothing. So no speed is too slow to knock something out.",
          proof: () => k * speedToPay((p * p) / (2 * m), p),
        };
        const V = u;
        return {
          question: `A heavy ${thing} moves at ${num(V)} ${unit} through a cold cloud of ${atom} atoms that are at rest and don't push on each other. If it knocks an atom straight ahead, how fast does the atom go?`,
          right: { value: 2 * V, why: `V = p/(2m), and p/m is the speed of the atom. So the atom moves at 2 V = ${num(2 * V)} ${unit}.` },
          wrong: [
            miss(V, "cheapest-energy", `Then the atom would have the energy ½ p V, but the ${thing} loses V p. Half of that would have nowhere to go. Only an atom that's twice as fast takes all of it.`, `The same speed: ${num(V)} ${unit}`),
            miss(V / 2, "upside-down", "You have it backwards. The atom flies off twice as fast as the thing that knocks it out.", `${num(V)} / 2 = ${num(V / 2)} ${unit}`),
            miss(0, "crowd-is-enough", "Sharing one state doesn't protect the atoms if they don't push on each other. A single atom can always be knocked out.", "Nothing can be stirred up."),
          ],
          typed: { unit, hint: "For a free atom ε = p²/(2m), and something heavy pays V p. What is p/m?" },
          solution: [`The ${thing} pays V p, and the atom gets p²/(2m).`, "Set those equal and divide by p: V = p/(2m).", `p/m is the speed of the atom, so it's 2 V = ${num(2 * V)} ${unit}.`],
          sense: "Imagine riding along. The atom comes toward you at V and bounces back at V. Seen from the cloud, that's 2 V.",
          proof: () => { const M = 1e6; return (2 * M * V) / (M + 1); },
        };
      }
      const c = r.pick([220, 230, 238, 250, 260]), pS = r.pick([0.2, 0.3, 0.4, 0.5]) * 1e-24, pR = r.pick([1.9, 2, 2.1, 2.2]) * 1e-24, eR = r.pick([0.9, 1, 1.1, 1.2, 1.3]) * 1e-22, pX = r.pick([1, 1.2, 1.4]) * 1e-24, eX = r.pick([1.7, 1.8, 1.9]) * 1e-22, eS = round(c * pS, 3), v = eR / pR;
      // The trap needs the sound to be the cheapest in energy, though not for each unit of momentum.
      if (eS > 0.92 * eR) return null;
      const lumps = r.shuffle([[eS, pS], [eR, pR], [eX, pX]]), name = (e: number) => "ABC"[lumps.findIndex((l) => l[0] === e)];
      return {
        question: `In a very cold liquid, three kinds of lumps can be stirred up. ${lumps.map(([e, p], n) => `${"ABC"[n]}: energy ${num(e)} J, momentum ${num(p)} kg·m/s.`).join(" ")} What's the fastest a heavy ${thing} can move without stirring up any of them?`,
        right: { value: v, why: `The ratios ε/p are ${lumps.map(([e, p]) => num(e / p)).join(", ").replace(/, ([^,]*)$/, " and $1")} m/s. The smallest decides: ${num(v)} m/s.` },
        wrong: [
          miss(eS / pS, "cheapest-energy", `${name(eS)} costs the least energy, but it also carries little momentum. Something heavy pays by momentum, so it's the ratio that counts.`, `${num(eS)} / ${under(pS)} = ${num(eS / pS)} m/s`),
          miss(eX / pX, "upside-down", `${name(eR)} has a smaller ratio than that, so ${name(eR)} can already be made at a lower speed.`, `${num(eX)} / ${under(pX)} = ${num(eX / pX)} m/s`),
          miss((eS / pS + v + eX / pX) / 3, "some-of-the-parts", "An average doesn't help. As soon as one kind can be made, there's friction.", `(${lumps.map(([e, p]) => num(e / p)).join(" + ")}) / 3 = ${num((eS / pS + v + eX / pX) / 3)} m/s`),
        ],
        typed: { unit: "m/s", hint: "Work out ε/p for all three. Which one becomes possible first as the speed goes up?" },
        solution: [...lumps.map(([e, p], n) => `${"ABC"[n]}: ${num(e)} / ${under(p)} = ${num(e / p)} m/s.`), `Below the smallest of these, ${num(v)} m/s, none of them can be made, so there's no friction.`],
        sense: "Real helium works the same way. Sound takes 238 m/s and a roton only 59 m/s, so the roton sets the limit.",
        proof: () => { let speed = 0; while (!lumps.some(([e, p]) => speed * p >= e)) speed += 0.01; return speed; },
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const limit = r.pick([46, 50, 55, 59]), angle = r.pick([20, 25, 30, 35, 40, 45, 50, 60, 70]), V = limit / Math.cos((angle * Math.PI) / 180), back = r.chance(0.5), shown = round(V, 4);
      if (back) return {
        question: `In very cold helium the cheapest lump has ε/p = ${limit} m/s. A heavy ${thing} flies through it at ${num(shown)} m/s and makes lumps like that. At what angle to its path do they fly off?`,
        right: { value: angle, why: `Only the part of p along the path takes energy: V p cos θ = ε. So cos θ = ${limit} / ${num(shown)} = ${num(limit / shown)}, and θ is ${angle}°.` },
        wrong: [
          miss((Math.asin(limit / shown) * 180) / Math.PI, "upside-down", "You used the sine. The part of an arrow along the path goes with the cosine of the angle.", `sin θ = ${num(limit / shown)}`, `θ = ${num((Math.asin(limit / shown) * 180) / Math.PI)}°`),
          miss((Math.atan(limit / shown) * 180) / Math.PI, "upside-down", "You used the tangent. But V p cos θ has to pay for ε, so the ratio is a cosine.", `tan θ = ${num(limit / shown)}`, `θ = ${num((Math.atan(limit / shown) * 180) / Math.PI)}°`),
          miss(0, "some-of-the-parts", `Straight ahead is only right at ${limit} m/s. At a higher speed it would pay too much, so the lump has to go off at an angle.`, "Straight ahead"),
        ],
        typed: { unit: "degrees", hint: "Which part of the momentum p counts for the energy that the moving object loses?" },
        solution: ["If the lump flies off at an angle θ, only the part p cos θ is along the path.", "Only that part takes energy from something heavy. It loses V p cos θ, and that has to equal ε.", `cos θ = (ε/p)/V = ${limit} / ${num(shown)} = ${num(limit / shown)}.`, `So θ = ${angle}°.`],
        sense: "The faster it flies, the farther to the side the lumps go. A jet that's faster than sound sends its sound off to the side by the same rule.",
        proof: () => { let a = 0; while (speedToPay(limit * 1e-24, 1e-24, (a * Math.PI) / 180) < shown) a += 0.05; return a; },
      };
      return {
        question: `In very cold helium the cheapest lump has ε/p = ${limit} m/s. How fast does a heavy ${thing} have to move to make a lump like that flying off at ${angle}° to its path?`,
        right: { value: V, why: `Only p cos ${angle}° is along the path, so V = ${limit} / cos ${angle}° = ${limit} / ${num(Math.cos((angle * Math.PI) / 180))} = ${num(V)} m/s.` },
        wrong: [
          miss(limit, "some-of-the-parts", `That's only enough for a lump that flies straight ahead. At an angle, part of p takes no energy from the ${thing}.`, `ε/p = ${limit} m/s`),
          miss(limit * Math.cos((angle * Math.PI) / 180), "upside-down", "At an angle it's harder to pay, so it has to be faster. Divide by the cosine.", `${limit} × ${num(Math.cos((angle * Math.PI) / 180))} = ${num(limit * Math.cos((angle * Math.PI) / 180))} m/s`),
          miss(limit / Math.sin((angle * Math.PI) / 180), "upside-down", "You used the part across the path. That part takes no energy from something heavy.", `${limit} / sin ${angle}° = ${num(limit / Math.sin((angle * Math.PI) / 180))} m/s`),
        ],
        typed: { unit: "m/s", hint: "How much of the momentum p is along the path? Only that part costs the moving object energy." },
        solution: [`At ${angle}°, only p cos ${angle}° is along the path.`, `Something heavy that gives that up loses V p cos ${angle}°. The part across the path only changes its direction a little and costs practically nothing.`, `That has to pay for ε: V = (ε/p) / cos ${angle}° = ${limit} / ${num(Math.cos((angle * Math.PI) / 180))} = ${num(V)} m/s.`],
        sense: `It's more than ${limit}, as it has to be, because straight ahead is the cheapest way.`,
        proof: () => speedToPay(limit * 1e-24, 1e-24, (angle * Math.PI) / 180),
      };
    }
    if (kind === 1) {
      const [who, M] = r.pick([["a xenon atom", 2.18e-25], ["a rubidium atom", 1.443e-25], ["a potassium atom", 6.49e-26], ["a silver atom", 1.79e-25], ["a cesium atom", 2.207e-25], ["a water molecule", 2.99e-26]] as const), e = r.pick([1, 1.1, 1.19, 1.3]) * 1e-22, p = r.pick([1.9, 2.02, 2.1, 2.2]) * 1e-24, plain = e / p, extra = p / (2 * M), v = plain + extra;
      if (extra / plain < 0.09) return null;
      return {
        question: `${capital(who)} flies through very cold helium. Its mass is ${num(M)} kg, only about ${num(M / 6.646e-27, 2)} times the mass of a helium atom. How fast does it have to be to make a lump with the energy ${num(e)} J and the momentum ${num(p)} kg·m/s, straight ahead?`,
        right: { value: v, why: `When it gives up p, it loses V p − p²/(2M). That has to equal ε, so V = ε/p + p/(2M) = ${num(plain)} + ${num(extra)} = ${num(v)} m/s.` },
        wrong: [
          miss(plain, "some-of-the-parts", "That works for something heavy. But this one is light, so you can't ignore the p²/(2M) term.", `ε/p = ${num(plain)} m/s`),
          miss(plain - extra, "upside-down", "The second term has the wrong sign. Something light loses less energy for the same momentum, so it has to be faster.", `${num(plain)} − ${num(extra)} = ${num(plain - extra)} m/s`),
          miss(plain + 2 * extra, "upside-down", "You lost the ½. Kinetic energy is the momentum squared divided by twice the mass.", `${num(plain)} + ${num(2 * extra)} = ${num(plain + 2 * extra)} m/s`),
        ],
        typed: { unit: "m/s", hint: "Write down its energy before and after, (M V)²/(2M) and (M V − p)²/(2M). Its mass is small, so keep the last term." },
        solution: [`Before: (M V)²/(2M). After: (M V − p)²/(2M).`, "The loss is V p − p²/(2M). For something heavy the last term wouldn't matter, but here it does.", "Set it equal to ε and divide by p: V = ε/p + p/(2M).", `ε/p = ${num(plain)} m/s, and p/(2M) = ${num(p)} / (2 × ${num(M)}) = ${num(extra)} m/s.`, `Together that's ${num(v)} m/s.`],
        sense: "Something light has to be faster than something heavy. The bigger the mass, the smaller the second term gets.",
        proof: () => speedToPay(e, p, 0, M),
      };
    }
    const [half, c, whole] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 6, 10], [6, 8, 10], [1.5, 2, 2.5], [2, 1.5, 2.5], [2.4, 3.2, 4], [3.2, 2.4, 4], [1.2, 0.9, 1.5], [0.9, 1.2, 1.5]] as const), [atom, m] = r.pick([["rubidium-87", 1.443e-25], ["sodium-23", 3.818e-26], ["potassium-41", 6.8e-26]] as const), p = (2 * m * half) / 1000;
    return {
      question: `In a cloud of cold ${atom} atoms that push on each other gently, sound has the speed c = ${num(c)} mm/s. A lump with momentum p costs the energy √((c p)² + (p²/(2m))²), so it's partly like sound and partly like a free atom. For one lump p/(2m) is ${num(half)} mm/s. How fast does a heavy ${thing} have to be to make it?`,
      right: { value: whole, why: `Divide the energy by p: V = √(c² + (p/(2m))²) = √(${num(c)}² + ${num(half)}²) = ${num(whole)} mm/s.` },
      wrong: [
        miss(c, "some-of-the-parts", "That's only right for very small p, where the lump is all sound. Here the free-atom part counts as well.", `V = c = ${num(c)} mm/s`),
        miss(half, "some-of-the-parts", "That's for a single free atom. But these atoms push on each other, so the sound part is there too.", `V = p/(2m) = ${num(half)} mm/s`),
        miss(c + half, "upside-down", "The two parts are squared under a square root, so you can't just add them.", `${num(c)} + ${num(half)} = ${num(c + half)} mm/s`),
      ],
      typed: { unit: "mm/s", hint: "V = ε/p. Bring the p under the square root and divide each part by it." },
      solution: ["The speed you need is ε/p.", "Everything under the square root contains p². Take it out: ε = p × √(c² + (p/(2m))²).", `So V = √(c² + (p/(2m))²) = √(${num(c)}² + ${num(half)}²) = √${num(whole * whole)} = ${num(whole)} mm/s.`],
      sense: `For gentler nudges the second part shrinks, and V drops toward c = ${num(c)} mm/s but never below it. That's the limit for flow without friction.`,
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
  id: "filling-up", name: "Fill the states from the bottom",
  spot: "Several electrons, or protons and neutrons, share one atom, one box or one nucleus. You want to know where they sit or how much energy that takes.",
  teach: [
    "Picture a tall apartment building where the rent goes up with every floor. Each floor has two beds, one for spin up and one for spin down, and everybody wants to live as low as possible. The first two take the ground floor. The third would like to live there too, but both beds are taken, so it has to go up a floor.",
    "Bosons would live in a different building, with endless beds on the ground floor, and they'd all stay down there. That's the whole difference, and nearly everything we can touch comes out of it.",
    "Now with numbers. In a box the waves cost 1, 4, 9, 16 and so on, in units of the lowest energy. Put in five electrons. Two pay 1 each, two pay 4 each, and the fifth pays 9, so the total is 2 + 8 + 9 = 19. Five bosons would pay only 5. The more particles you put in, the bigger the gap gets.",
    "In an atom the floors are shells. The first has one cloud, with room for 2. The second has four clouds of nearly the same energy, with room for 8. So lithium with 3 electrons and sodium with 11 both have one lonely electron on top, and that's why they behave so much alike.",
  ],
  see: {
    demo: { plot: "well" },
    guess: "This is the wave of one particle in a box, and state 1 costs 1 unit. Now put four electrons into the box. Which states do they fill, and what do they cost together? Work it out, then set the state to 1, 2 and 3 and read off the energies.",
    saw: "State 1 costs 1 and state 2 costs 4. Two electrons fit into each, so four of them cost 1 + 1 + 4 + 4 = 10. If you put all four into state 1, you got 4, and that would be right for bosons. State 3 costs 9 and stays empty.",
  },
  plan: [
    "Write down the levels from the bottom up, each with its energy.",
    "Put two electrons in each cloud or wave, with opposite spins. If all the spins are equal, put in only one.",
    "Fill from the bottom until every particle has a place. Protons and neutrons fill up separately.",
    "Add up the energies of all of them, not just the last one.",
  ],
  say: {
    ask: "Lithium has only one electron more than helium. Why does helium keep to itself while lithium reacts with so many things?",
    points: ["Two electrons fit into the lowest cloud if their spins are opposite", "Helium has exactly two, so its shell is full", "The third electron of lithium has to go to a higher state, far out", "Out there it's held loosely and easy to give away"],
    model: "The lowest cloud has two places, one for each direction of spin. Helium fills both, and both electrons sit close to the nucleus, so nothing is loose and nothing is missing. The third electron of lithium has no place there. It has to go to the next level, much farther out, where the two inner electrons hide most of the nucleus from it. It's held loosely, so lithium gives it away. If electrons were bosons, all three would sit at the bottom.",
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
          question: `${capital(an(ATOMS[Z - 1]))} atom has ${Z} electrons. The first shell has room for 2, the second for 8, and the third takes 8 before the next one starts. How many electrons are in the outermost shell?`,
          right: { value: v, why: `The inner ${inner === 2 ? "shell holds 2" : "shells hold 2 + 8 = 10"}, so ${Z} − ${inner} = ${v} ${v === 1 ? "is" : "are"} left for the outermost one.` },
          wrong: [
            miss(Z, "all-at-the-bottom", "That's all of them. They can't all sit in one shell, because each state takes only one electron.", `All ${Z} in one shell`),
            ...(Z > 10 ? [miss(Z - 2, "some-of-the-parts", "The second shell is full too, with 8.", `${Z} − 2 = ${Z - 2}`)] : [miss(8 - v, "upside-down", "That's how many places are still free in this shell.", `8 − ${v} = ${8 - v}`)]),
            miss(half, "forgot-two-spins", "You put one electron in each cloud. But each cloud takes two, one of each spin.", `Shells of 1, then 4 each: ${Z} − ${Z - half} = ${half}`),
          ].filter((w) => w.value > 0),
          typed: { unit: "in the outermost shell", hint: "Fill from the inside, first 2 and then 8. Whatever is left goes into the next shell." },
          solution: [`Fill from the bottom. The first shell takes 2 electrons${inner === 10 ? " and the second takes 8" : ""}.`, `That uses up ${full}, so ${Z} − ${inner} = ${v} ${v === 1 ? "is" : "are"} left for the outermost shell.`],
          sense: v === 1 ? "There's one loose electron on top, and an atom like that gives it away easily." : v === 7 ? "Only one place is free, and an atom like that takes an electron wherever it can." : "These outer electrons are the ones that do the chemistry.",
          proof: () => { let last = 0; for (let i = 0, room = 2; i < Z; i++) { if (last === room) { last = 0; room = 8; } last++; } return last; },
        };
      }
      const N = r.pick([2, 3, 4]);
      if (kind === 1) {
        const boson = r.chance(0.35), units = inUnits(N, 2), v = boson ? N * E1 : units * E1;
        return {
          question: `In a ${box}, the lowest state costs ${num(E1)} eV, the next one 4 times as much, and the one after that 9 times as much. ${boson ? `Suppose ${N} particles with these energies were bosons that don't push on each other. ` : `Now ${["two", "three", "four"][N - 2]} electrons go in. Ignore their electric push. `}What's the least energy they can have together?`,
          right: { value: v, why: boson ? `Bosons can all sit in the lowest state, so it's ${N} × ${num(E1)} = ${num(v)} eV.` : `Two fit into each level. That's ${spelled(N, 2)} = ${units} times ${num(E1)} eV, or ${num(v)} eV.` },
          wrong: [
            boson ? miss(inUnits(N, 1) * E1, "wrong-family", "You gave each particle its own state. Only fermions need that.", `${spelled(N, 1)} = ${inUnits(N, 1)}`, `${inUnits(N, 1)} × ${num(E1)} = ${num(inUnits(N, 1) * E1)} eV`) : N === 2 ? miss(E1, "some-of-the-parts", "That's just one electron. Both of them have this energy.", `Lowest state: ${num(E1)} eV`) : miss(N * E1, "all-at-the-bottom", "The lowest state only has room for two electrons, one of each spin. The others have to go higher.", `${N} × ${num(E1)} = ${num(N * E1)} eV`),
            boson ? miss(E1, "some-of-the-parts", "That's just one of them. Each one has this energy.", `Lowest state: ${num(E1)} eV`) : miss(inUnits(N, 1) * E1, "forgot-two-spins", "You put one electron in each level. Two fit if their spins are opposite.", `${spelled(N, 1)} = ${inUnits(N, 1)}`, `${inUnits(N, 1)} × ${num(E1)} = ${num(inUnits(N, 1) * E1)} eV`),
            ...(boson ? (N > 2 ? [miss(units * E1, "wrong-family", "That's right for electrons. But bosons can all share the lowest state.", `${spelled(N, 2)} = ${units}`, `${units} × ${num(E1)} = ${num(units * E1)} eV`)] : []) : N > 2 ? [miss(4 * E1, "stopped-early", "That's the energy of the highest one by itself. Add up all of them.", `4 × ${num(E1)} = ${num(4 * E1)} eV`)] : [miss(4 * E1, "forgot-two-spins", "That's one electron in the second state. But both fit into the first one.", `4 × ${num(E1)} = ${num(4 * E1)} eV`)]),
          ],
          typed: { unit: "eV", hint: boson ? "How many bosons can share one state?" : "Each wave has two places, one for spin up and one for spin down. Fill from the bottom." },
          solution: boson ? ["For bosons there's no limit, so they can all share the lowest state.", `${N} × ${num(E1)} = ${num(v)} eV.`] : ["Each wave takes two electrons with opposite spins.", `Fill from the bottom. In units of the lowest energy, that's ${spelled(N, 2)} = ${units}.`, `${units} × ${num(E1)} = ${num(v)} eV.`],
          sense: boson ? `Electrons would need ${N === 2 ? "just as much, because two of them still fit into the lowest state" : `${num(units * E1)} eV`}.` : N === 2 ? "A third one wouldn't fit there anymore." : `If they were bosons, ${num(N * E1)} eV would be enough.`,
          proof: () => (boson ? N * cheapest(1, 1) : cheapest(N, 2)) * E1,
        };
      }
      const e = r.int(5, 40), v = Math.ceil(e / 2);
      return {
        question: `${e} electrons go into a long narrow box and settle as low as they can. How many different waves of the box do they use?`,
        right: { value: v, why: `Two electrons share each wave, one of each spin: ${e % 2 ? `${e - 1} of them fill ${(e - 1) / 2}, and the last one needs one more` : `${e} / 2`}. That makes ${v} waves.` },
        wrong: [
          miss(e, "forgot-two-spins", "You gave each electron its own wave. Two can share one if their spins are opposite.", `${e} electrons, ${e} waves`),
          miss(1, "all-at-the-bottom", "Only two electrons fit into the lowest wave. All the others have to go higher.", "All in the lowest wave"),
          miss(2 * e, "upside-down", "You multiplied by the two spins. But having two spins means that one wave is enough for two electrons.", `2 × ${e} = ${2 * e}`),
        ],
        typed: { unit: "waves", hint: "How many electrons can share one wave?" },
        solution: ["A state is a wave together with a direction of spin, so each wave has two places.", `${e} electrons fill ${e % 2 ? `${(e - 1) / 2} waves completely, and the last one sits alone in the next: ${v} waves` : `${v} waves`}.`],
        sense: "Bosons would all sit in a single wave.",
        proof: () => { const places = new Map<number, number>(); let w = 1; for (let i = 0; i < e; i++) { if (places.get(w) === 2) w++; places.set(w, (places.get(w) ?? 0) + 1); } return places.size; },
      };
    }
    if (level === 2) {
      const kind = r.int(0, 3);
      if (kind === 0) {
        const N = r.int(5, 10), units = inUnits(N, 2), v = units * E1;
        return {
          question: `${N} electrons are in a ${box}. The lowest state costs ${num(E1)} eV, and state number m costs m² times as much. Ignore their electric push. What's the least energy they can have together?`,
          right: { value: v, why: `Put two in each state from the bottom up: ${spelled(N, 2)} = ${units}. Times ${num(E1)} eV, that's ${num(v)} eV.` },
          wrong: [
            miss(N * E1, "all-at-the-bottom", "Only two of them fit into the lowest state. This would be the answer for bosons.", `${N} × ${num(E1)} = ${num(N * E1)} eV`),
            miss(inUnits(N, 1) * E1, "forgot-two-spins", "You put one electron in each state of the box. Two fit, with opposite spins.", `1 + 4 + 9 and so on up to ${N}² = ${inUnits(N, 1)}`, `${inUnits(N, 1)} × ${num(E1)} = ${num(inUnits(N, 1) * E1)} eV`),
            miss(Math.ceil(N / 2) ** 2 * E1, "stopped-early", "That's the energy of the highest one by itself. Add up all of them.", `${Math.ceil(N / 2)}² × ${num(E1)} = ${num(Math.ceil(N / 2) ** 2 * E1)} eV`),
          ],
          typed: { unit: "eV", hint: "Fill from the bottom, two to a state: 1, 1, 4, 4, 9, 9 and so on. Then add." },
          solution: ["Each wave takes two electrons, one of each spin.", `So ${N} electrons fill the lowest ${Math.ceil(N / 2)} waves${N % 2 ? ", and the last one is only half full" : ""}.`, `In units of the lowest energy, that's ${spelled(N, 2)} = ${units}.`, `${units} × ${num(E1)} = ${num(v)} eV.`],
          sense: `Bosons would need only ${num(N * E1)} eV. The rest is the price of exclusion.`,
          proof: () => cheapest(N, 2) * E1,
        };
      }
      if (kind === 1) {
        const k = r.pick([2, 3, 4, 5]), N = r.pick([1, 2, 4, 6]), before = inUnits(N, 2) * E1, v = before * k * k - before, what = N === 1 ? "One electron sits" : `${N} electrons sit, as low as they can,`;
        return {
          question: `${what} in a ${box}, with ${num(before)} eV ${N === 1 ? "of energy" : "in all"}. You slowly squeeze the box to 1/${k} of its length, and ${N === 1 ? "the electron stays" : "the electrons stay"} as low as possible. How much energy do you have to supply?`,
          right: { value: v, why: `All the waves become 1/${k} as long, so each momentum is ${k} times as big and each energy ${k * k} times as big: ${num(before * k * k)} eV. You supply the difference, ${num(v)} eV.` },
          wrong: [
            miss(before * k * k, "stopped-early", "That's the energy afterward, and part of it was there before.", `${k * k} × ${num(before)} = ${num(before * k * k)} eV`),
            miss(before * (k - 1), "grows-evenly", `The momentum becomes ${k} times as big. But the energy goes with its square.`, `${k} × ${num(before)} − ${num(before)} = ${num(before * (k - 1))} eV`),
            miss(before * (1 - 1 / (k * k)), "upside-down", "You made the energy smaller. But a shorter wave has more momentum, so the energy goes up.", `${num(before)} − ${num(before)} / ${k * k} = ${num(before * (1 - 1 / (k * k)))} eV`),
          ],
          typed: { unit: "eV", hint: "What happens to the wavelength? Then what happens to the momentum p = h/λ, and to the energy p²/(2m)?" },
          solution: [`The box is 1/${k} as long, so each wave in it is 1/${k} as long.`, `p = h/λ, so each momentum is ${k} times as big. The energy goes with p², so it's ${k * k} times as big.`, `Afterward that's ${k * k} × ${num(before)} = ${num(before * k * k)} eV.`, `You supply ${num(before * k * k)} − ${num(before)} = ${num(v)} eV.`],
          sense: "This is what pushes back when you stand on the floor, and it took no electric push at all.",
          // Pushing against the force of the waves, in many short steps.
          proof: () => { let sum = 0; const steps = 4000, end = L / k, d = (L - end) / steps; for (let i = 0; i < steps; i++) { const at = L - (i + 0.5) * d; sum += ((2 * before * L * L) / at ** 3) * d; } return sum; },
        };
      }
      if (kind === 2) {
        const [a1, a2, b1, b2] = [r.int(2, 8), r.int(1, 7), r.int(1, 7), r.int(2, 8)].map((x) => x / 10), x = a1 * b2, y = a2 * b1, v = (x - y) ** 2;
        if (!apartAtStart(a1, a2, b1, b2) || Math.abs(x - y) < 0.05 || y < 0.03) return null;
        const who = r.pick(["electrons", "neutrons", "protons"]);
        return {
          question: `Two ${who} with the same spin can go to two states, 1 and 2. One of them has an amplitude of ${num(a1)} for state 1 and ${num(a2)} for state 2. For the other it's ${num(b1)} and ${num(b2)}. What's the chance of finding one of them in each state?`,
          right: { value: v, why: `The two ways are ${num(a1)} × ${num(b2)} = ${num(x)} and ${num(a2)} × ${num(b1)} = ${num(y)}. Fermions subtract them, which gives ${num(x - y)}, and squared that's ${num(v)}.` },
          wrong: [
            miss((x + y) ** 2, "wrong-family", "You added the two ways, as bosons do. But these are fermions, and a swap brings a minus sign.", `(${num(x)} + ${num(y)})² = ${num((x + y) ** 2)}`),
            miss(x * x + y * y, "like-strangers", "You squared each way by itself. But nobody can say which one is in which state.", `${num(x)}² + ${num(y)}² = ${num(x * x + y * y)}`),
            miss(Math.abs(x - y), "stopped-early", "That's the length of the arrow. The chance is its square.", `${num(x)} − ${num(y)} = ${num(x - y)}`),
          ],
          typed: { unit: "", hint: "The first can go to 1 and the second to 2, or the other way around. Find both products, subtract, and then square." },
          solution: [`First to 1, second to 2: ${num(a1)} × ${num(b2)} = ${num(x)}.`, `First to 2, second to 1: ${num(a2)} × ${num(b1)} = ${num(y)}.`, `They're the same kind with the same spin, so there's one end with two ways, and fermions subtract: ${num(x)} − ${num(y)} = ${num(x - y)}.`, `The chance is the square, ${num(v)}.`],
          sense: "The more alike the two states are, the closer the two products get, and the less is left. If it's the same state, you get zero.",
          proof: () => 2 * (x * x + y * y) - (x + y) * (x + y),
        };
      }
      const N = r.int(2, 6), up = inUnits(N, 1), both = inUnits(N, 2), v = (up - both) * E1;
      return {
        question: `${N} electrons are in a ${box}, as low as they can go. The lowest state costs ${num(E1)} eV, and state m costs m² times as much. Now a magnet makes their spins point the same way. How much more energy do they need, at the least? Ignore their energy in the magnet's field.`,
        right: { value: v, why: `Before, two share a state: ${spelled(N, 2)} = ${both}. With equal spins each one needs its own: ${spelled(N, 1)} = ${up}. The difference is ${up - both} × ${num(E1)} = ${num(v)} eV.` },
        wrong: [
          miss(up * E1, "stopped-early", "That's all their energy afterward. The question asks how much more it is.", `${up} × ${num(E1)} = ${num(up * E1)} eV`),
          miss(both * E1, "stopped-early", "That's their energy before the spins are turned.", `${both} × ${num(E1)} = ${num(both * E1)} eV`),
          miss(0, "forgot-two-spins", "Where they sit does depend on the spins. Two with equal spins can't share a wave anymore.", "Only the spins change."),
          miss((up - N) * E1, "all-at-the-bottom", "They weren't all in the lowest state before, because only two of them fit there.", `(${up} − ${N}) × ${num(E1)} = ${num((up - N) * E1)} eV`),
        ],
        typed: { unit: "eV", hint: "If their spins are equal, how many electrons can share a wave?" },
        solution: [`Before, there are two to a wave: ${spelled(N, 2)} = ${both} units.`, "With equal spins no two can share a wave, so each one needs its own.", `Afterward it's ${spelled(N, 1)} = ${up} units.`, `The difference is ${up - both} units of ${num(E1)} eV, or ${num(v)} eV.`],
        sense: "So lining up the spins isn't free. In iron it saves more electric energy than it costs, and that's why iron can be a magnet.",
        proof: () => (cheapest(N, 1) - cheapest(N, 2)) * E1,
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const N = r.pick([4, 6, 8, 10, 12, 14]), long = r.pick([0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.8, 2]), low = 0.376 / long ** 2, top = N / 2, jump = (2 * top + 1) * low, wave = 1239.84 / jump, askWave = r.chance(0.5);
      if (wave < 250 || wave > 1100) return null;
      const color = wave < 380 ? "That's ultraviolet, so the liquid looks clear." : wave < 480 ? "That's blue or violet light, and what's left looks yellow or orange." : wave < 580 ? "That's green light, and what's left looks red or purple." : wave < 750 ? "That's orange or red light, and what's left looks blue." : "That's infrared, which your eyes can't see.";
      return {
        question: `In each molecule of a dye, ${N} electrons run freely along a chain, like particles in a box ${many(long, "nanometer")} long. State m costs m² × ${num(low, 4)} eV. The molecule absorbs light by raising an electron from the highest filled state to the next one. ${askWave ? "What wavelength does that take, in nanometers? (A photon of 1 eV has a wavelength of 1,240 nanometers.)" : "How much energy does the photon need, at the least?"}`,
        right: { value: askWave ? wave : jump, why: `${N} electrons fill ${top} states. Going from ${top} to ${top + 1} costs (${(top + 1) ** 2} − ${top ** 2}) × ${num(low, 4)} = ${num(jump)} eV${askWave ? `, and 1,240 / ${num(jump)} = ${num(wave)} nanometers` : ""}.` },
        wrong: [
          miss(askWave ? 1239.84 / ((2 * N + 1) * low) : (2 * N + 1) * low, "forgot-two-spins", `You filled ${N} states with one electron each. Two fit into each state, so only ${top} are filled.`, `(${(N + 1) ** 2} − ${N ** 2}) × ${num(low, 4)} = ${num((2 * N + 1) * low)} eV`, ...(askWave ? [`1,240 / ${num((2 * N + 1) * low)} = ${num(1239.84 / ((2 * N + 1) * low))} nm`] : [])),
          miss(askWave ? 1239.84 / (3 * low) : 3 * low, "all-at-the-bottom", "You raised an electron out of the lowest state. But state 2 is already full, so there's no room for it.", `(4 − 1) × ${num(low, 4)} = ${num(3 * low)} eV`, ...(askWave ? [`1,240 / ${num(3 * low)} = ${num(1239.84 / (3 * low))} nm`] : [])),
          miss(askWave ? 1239.84 / ((top + 1) ** 2 * low) : (top + 1) ** 2 * low, "stopped-early", "That's the energy of the next state counted from zero. But the electron already has some energy.", `${(top + 1) ** 2} × ${num(low, 4)} = ${num((top + 1) ** 2 * low)} eV`, ...(askWave ? [`1,240 / ${num((top + 1) ** 2 * low)} = ${num(1239.84 / ((top + 1) ** 2 * low))} nm`] : [])),
          ...(askWave ? [miss(jump, "stopped-early", "That's the energy of the photon in eV. The question asks for the wavelength.", `${2 * top + 1} × ${num(low, 4)} = ${num(jump)}`)] : []),
        ],
        typed: { unit: askWave ? "nm" : "eV", hint: "How many states do the electrons fill, with two in each? Then find the step to the next one." },
        solution: [
          `Two electrons fit into each state, so ${N} electrons fill the states 1 ${top === 2 ? "and" : "to"} ${top}.`,
          `They're all full, so the easiest jump is from state ${top} to state ${top + 1}.`,
          `It costs (${top + 1}² − ${top}²) × ${num(low, 4)} = ${2 * top + 1} × ${num(low, 4)} = ${num(jump)} eV.`,
          ...(askWave ? [`A photon of 1 eV has a wavelength of 1,240 nanometers, and more energy means a shorter wave: 1,240 / ${num(jump)} = ${num(wave)} nanometers.`] : []),
        ],
        sense: askWave ? color : "Photons of visible light have about 1.7 to 3.1 eV. Exclusion decides which of them a dye absorbs.",
        proof: () => { const total = (extra: number) => (extra ? cheapest(N - 1, 2) + (top + 1) ** 2 : cheapest(N, 2)); const gap = (total(1) - total(0)) * low; return askWave ? 1239.84 / gap : gap; },
      };
    }
    if (kind === 1) {
      const A = r.pick([4, 6, 8, 10, 12]), Z = A / 2, unit = r.pick(A > 6 ? [1.5, 2, 2.5, 3] : [4, 5, 6, 8]), even = 2 * inUnits(Z, 2), only = inUnits(A, 2), v = (only - even) * unit, wrongAll = inUnits(A, 1);
      return {
        question: `As a rough model, think of a nucleus as a box where the lowest state costs ${unit} MeV and state m costs m² times as much. Compare ${A} neutrons with ${Z} protons and ${Z} neutrons, each group as low as possible. How much more energy do the ${A} neutrons need? Ignore all other pushes and pulls.`,
        right: { value: v, why: `Protons and neutrons are different, so they fill up separately: 2 × (${spelled(Z, 2)}) = ${even}. The ${A} neutrons by themselves need ${only}. The difference is ${only - even} × ${unit} = ${num(v)} MeV.` },
        wrong: [
          miss(0, "chemistry-decides", "Neutrons and protons weigh nearly the same, but that isn't what counts. A neutron and a proton can always share a wave, but two neutrons with the same spin can't.", `${A} particles of the same weight`),
          miss(only * unit, "stopped-early", `That's all the energy of the ${A} neutrons. The question asks how much more it is than for the mixed nucleus.`, `${only} × ${unit} = ${num(only * unit)} MeV`),
          miss((wrongAll - 2 * inUnits(Z, 1)) * unit, "forgot-two-spins", "You put one particle of each kind in a state. But each kind has two places there, spin up and spin down.", `${wrongAll} − 2 × ${inUnits(Z, 1)} = ${wrongAll - 2 * inUnits(Z, 1)}`, `${wrongAll - 2 * inUnits(Z, 1)} × ${unit} = ${num((wrongAll - 2 * inUnits(Z, 1)) * unit)} MeV`),
          miss((only - inUnits(Z, 2)) * unit, "some-of-the-parts", "The mixed nucleus has protons and neutrons, and both need energy. You subtracted only one kind.", `(${only} − ${inUnits(Z, 2)}) × ${unit} = ${num((only - inUnits(Z, 2)) * unit)} MeV`),
        ],
        typed: { unit: "MeV", hint: "How many places does each wave have for neutrons, and how many more for protons?" },
        solution: [
          "Each wave has two places for neutrons and two more for protons, because a proton and a neutron are different particles.",
          `With ${Z} protons and ${Z} neutrons, each kind needs ${spelled(Z, 2)} = ${inUnits(Z, 2)} units, so together it's ${even}.`,
          `The ${A} neutrons need ${spelled(A, 2)} = ${only} units.`,
          `The difference is ${only - even} units of ${unit} MeV, or ${num(v)} MeV.`,
        ],
        sense: "This is one reason why light nuclei tend to have equal numbers of both.",
        proof: () => (cheapest(A, 2) - cheapest(A, 4)) * unit,
      };
    }
    const N = r.pick([4, 6, 8, 10]), two = r.chance(0.5);
    if (two) {
      // Two boxes with N/2 electrons each are pushed together into one box of the same length.
      const each = N / 2, before = 2 * inUnits(each, 2) * E1, after = inUnits(N, 2) * E1, v = after - before;
      if (each % 2) return null;
      return {
        question: `Two ${box.replace("box", "boxes")} hold ${each} electrons each, as low as they can go. The lowest state costs ${num(E1)} eV, and state m costs m² times as much. Now you push the two boxes into each other until all ${N} electrons share one box of the same length. How much energy does that take, at the least? Ignore all electric pushes.`,
        right: { value: v, why: `Before: 2 × (${spelled(each, 2)}) = ${2 * inUnits(each, 2)}. After: ${spelled(N, 2)} = ${inUnits(N, 2)}. The difference is ${inUnits(N, 2) - 2 * inUnits(each, 2)} × ${num(E1)} = ${num(v)} eV.` },
        wrong: [
          miss(0, "all-at-the-bottom", "The lower states are already taken, so the electrons from the second box have to go to higher ones.", "Each electron keeps its energy."),
          miss(after, "stopped-early", "That's all the energy afterward, and part of it was there before.", `${inUnits(N, 2)} × ${num(E1)} = ${num(after)} eV`),
          miss(after - before / 2, "some-of-the-parts", "There were two boxes before, and both of them held energy.", `(${inUnits(N, 2)} − ${inUnits(each, 2)}) × ${num(E1)} = ${num(after - before / 2)} eV`),
          miss((inUnits(N, 1) - 2 * inUnits(each, 1)) * E1, "forgot-two-spins", "You put one electron in each state. Two fit, with opposite spins.", `${inUnits(N, 1)} − 2 × ${inUnits(each, 1)} = ${inUnits(N, 1) - 2 * inUnits(each, 1)}`),
        ],
        typed: { unit: "eV", hint: "Fill the boxes before and after, with two electrons in each state. What's the difference?" },
        solution: [`Before, each box holds ${spelled(each, 2)} = ${inUnits(each, 2)} units, so both together hold ${2 * inUnits(each, 2)}.`, `Afterward, with ${N} electrons in one box, it's ${spelled(N, 2)} = ${inUnits(N, 2)} units.`, `The difference is ${inUnits(N, 2) - 2 * inUnits(each, 2)} units of ${num(E1)} eV, or ${num(v)} eV.`],
        sense: "Two atoms that get pressed together have the same problem, and that's why you don't sink into the floor.",
        proof: () => (cheapest(N, 2) - cheapest(each, 2) - cheapest(each, 2)) * E1,
      };
    }
    const fermi = inUnits(N, 2) * E1, bose = N * E1, v = fermi / bose;
    return {
      question: `${N} electrons are in a ${box}, as low as they can go. Now suppose they were bosons with the same mass. How long is the box they could be squeezed into so that they have exactly the energy the electrons have now? The lowest state costs ${num(E1)} eV, and state m costs m² times as much. Ignore their electric push.`,
      right: { value: L / Math.sqrt(v), why: `Electrons need ${spelled(N, 2)} = ${inUnits(N, 2)} units and bosons only ${N}. So for bosons each energy can be ${num(v)} times as big, and we divide the length by √${num(v)} = ${num(Math.sqrt(v))}. That gives ${num(L / Math.sqrt(v))} nanometers.` },
      wrong: [
        miss(L / v, "grows-evenly", "The energy goes with the square of the momentum, so the length shrinks only by the square root.", `${num(L)} / ${num(v)} = ${num(L / v)} nm`),
        miss(L * Math.sqrt(v), "upside-down", "You made the box longer. Bosons have energy to spare, so their box can be shorter.", `${num(L)} × ${num(Math.sqrt(v))} = ${num(L * Math.sqrt(v))} nm`),
        miss(L, "wrong-family", "Bosons don't have to climb to higher states. In the same box they'd have much less energy.", `Same number, same length: ${num(L)} nm`),
        miss(L / Math.sqrt(inUnits(N, 1) / N), "forgot-two-spins", "You put one electron in each state. Two fit, with opposite spins.", `${inUnits(N, 1)} / ${N} = ${num(inUnits(N, 1) / N)}`, `${num(L)} / √${num(inUnits(N, 1) / N)} = ${num(L / Math.sqrt(inUnits(N, 1) / N))} nm`),
      ],
      typed: { unit: "nm", hint: `First compare the energies in the same box. Then remember that a box half as long means four times the energy.` },
      solution: [
        `Electrons fill from the bottom: ${spelled(N, 2)} = ${inUnits(N, 2)} units.`,
        `Bosons all sit in the lowest state, which takes ${N} units in the same box. So their energy can grow by a factor of ${inUnits(N, 2)} / ${N} = ${num(v)}.`,
        "If you make a box k times shorter, the waves are k times shorter, the momenta k times bigger and the energies k² times bigger.",
        `So k = √${num(v)} = ${num(Math.sqrt(v))}, and the length is ${num(L)} / ${num(Math.sqrt(v))} = ${num(L / Math.sqrt(v))} nanometers.`,
      ],
      sense: "With more electrons the difference keeps growing. If matter were made of bosons, it would pack tighter and tighter the more of it you put together.",
      proof: () => solve((len) => (N * cheapest(1, 1) * E1 * L * L) / (len * len) - cheapest(N, 2) * E1, L / 100, L),
    };
  },
};

const minusAtWork: Idea = {
  id: "minus-at-work", name: "The minus sign at work", concept: true,
  spot: "The question asks why matter behaves the way it does. Why is it solid, why do spins line up, why do some atoms or nuclei hold together while others don't?",
  teach: [
    "Exclusion is a rule about seats, and nobody pushes anybody. Think of numbered seats in a theater. If your seat is taken, no force throws you out. You just sit somewhere else, and that may cost you more. In nature the seats are states, and the ones farther out cost more energy.",
    "So whenever particles with spin one half get close, ask which seats are free. Opposite spins count as different seats in the same place, and so do different kinds, like a proton and a neutron. Equal spins of the same kind want the same seat, so one of the two has to go somewhere else.",
    "The rest depends on what that costs. If you press two atoms together and all the nearby seats are taken, somebody has to pay for more expensive ones, and that somebody is you. The table feels hard. Now take two protons and two electrons with opposite spins. The best place, between the protons, has two seats, one for each spin. Both electrons sit there and hold the protons together, and that's a bond.",
    "There's a second effect. You hardly ever find electrons with equal spins close together. That changes their electric energy, and by far more than two tiny magnets ever could. It's what lines up the spins in iron.",
  ],
  see: {
    demo: { plot: "takeone" },
    guess: "The graph shows how much energy it takes to pull one electron off an atom. Helium has 2 electrons and holds on to them with 24.6 eV. Lithium has 3, and its nucleus pulls harder. Will it hold its last one more tightly? Make a guess, then set the element to 2, 3, 10 and 11.",
    saw: "Helium takes 24.6 eV, but lithium only 5.4. Neon takes 21.6, but sodium only 5.1. After each full shell the next electron finds no seat close in, so it sits far out. If electrons were bosons, the curve would just keep climbing.",
  },
  plan: [
    "Name the particles, and for each one say its kind and its spin.",
    "Do any two of them match in both? Then they can't be in the same state.",
    "Ask where the next free state is and how much energy it costs.",
    "Compare that with what's gained. Nature goes for the lowest energy.",
  ],
  say: {
    ask: "The atoms in a table are nearly empty. Why doesn't your hand go through?",
    points: ["The electrons of your hand and the table would have to share the same space", "Electrons with equal spins can't share a state there", "So some of them would have to go to states with more energy", "That energy would have to come from your push"],
    model: "It doesn't matter that atoms are nearly empty. If my hand went into the table, the electrons of both would have to share the same space. The low states there are taken, and two electrons with equal spins never share one. So some would have to go to states with more energy, and I'd have to supply it. The harder I press, the more it costs, and that's what I feel as a hard table. It isn't mainly the electric push, because the nuclei pull on electrons about as much as the electrons push.",
  },
  step: "Why the floor holds you up",
  before: { lesson: "size-of-things", what: "why it costs energy to squeeze an electron into a small space" },
  make: fromCases({
    1: [
      (r) => {
        const [name, Z, low] = r.pick([["lithium", 3, "helium"], ["sodium", 11, "neon"]] as const);
        return {
          question: `The outermost electron of ${name} is held loosely, even though its nucleus has one more plus charge than the nucleus of ${low}. Why doesn't this electron move in closer to the others?`,
          right: ["All the states farther in are taken", `The ${Z - 1} inner electrons fill the inner ${Z === 3 ? "shell" : "shells"}, with both spins, so there's no state left for one more.`],
          wrong: [["The inner electrons push it away with their charge", "They do repel it. But they repel each other too, and they still sit close together. If there were a free state, it would go in.", "hidden-force"], ["Nothing keeps it out, and most of the time it's in there with them", `Then it would be held as tightly as they are. But it comes off with about a quarter of the energy that ${low} takes.`, "all-at-the-bottom"], ["It's too heavy for the inner clouds", "All electrons are the same, and that includes their mass.", "chemistry-decides"]],
          solution: [`The first ${Z - 1} electrons fill the inner states, two to a cloud.`, "Another electron would have to share a state with one of them, and that never happens.", "So it goes to the next level, much farther out. The inner electrons hide most of the nucleus from it, and that's why it's held loosely."],
          sense: `That's why ${name} gives this electron away so easily, to oxygen, to chlorine and even to water.`,
          because: "If you take away that one electron, the next one is held about ten times as tightly, or even more. So the inner states really are full and closed.",
        };
      },
      (r) => {
        const [who, where] = r.pick([["Two electrons with equal spins", "in one atom"], ["Two neutrons with equal spins", "in one nucleus"], ["Two protons with equal spins", "in one nucleus"], ["Two electrons with equal spins", "in a piece of metal"]] as const);
        return {
          question: `${who} move around ${where}. How often are they found in exactly the same place?`,
          right: ["Never", "With the same kind, the same spin and the same place, both would be in one and the same state, and the two arrows cancel."],
          wrong: [["As often as you'd expect by chance", "That's right for different particles. Here the two ways to be there have equal arrows, and they subtract.", "like-strangers"], ["More often than you'd expect by chance", "That's what bosons do. These have spin one half, so their arrows subtract.", "wrong-family"], ["Never, because their charges push them apart", "Neutrons have no charge, and they avoid each other in the same way. And electrons with opposite spins can be found in the same place, even though they repel just as much.", "hidden-force"]],
          solution: ["Ask for the amplitude that one of them is here and the other is here as well.", "There are two ways, this one first and that one second, or the other way around. In the same place the two arrows are equal.", "For fermions they subtract, so nothing is left. If the two are just close together, the arrows are nearly equal, and very little is left."],
          sense: "So around each electron, proton or neutron there's a small region where others with its spin are rare.",
          because: "If you flip one of the spins, you can tell the two apart, and then they can meet. Nothing has changed except the spin.",
        };
      },
      (r) => {
        const k = r.pick([1, 3, 4]);
        return {
          question: `An atom has ${k === 1 ? "one round cloud in its lowest shell" : `${k} clouds in a certain shell, all with nearly the same energy`}. How many electrons fit in there, and why?`,
          right: [`${2 * k}, since each cloud takes two with opposite spins`, "The spin can point two ways, and each way counts as a separate state."],
          wrong: [[`${k}, since no two electrons can share a cloud`, "They can share a cloud if their spins are opposite, because then their states are different. That's what happens in helium.", "forgot-two-spins"], ["Any number, as long as the nucleus pulls hard enough", "Then the shell would never be full, and there'd be no noble gases.", "all-at-the-bottom"], [`${3 * k}, for spin up, spin down and spin sideways`, "Sideways isn't a third kind. It's a mixture of up and down, as you'll see in the lesson on spin one half.", "side-story"]],
          solution: ["A state is everything there is to say about an electron, both its cloud and its spin.", "For each cloud there are two directions of spin.", `So there's room for ${k} × 2 = ${2 * k} electrons.`],
          sense: "Shells with room for 2 and for 8 are what makes the periodic table repeat.",
          because: "Helium, with two electrons in one cloud, holds on to its electrons more tightly than any other atom. Lithium, with a third one, is among the weakest.",
        };
      },
      (r) => {
        const who = r.pick(PEOPLE), what = r.pick(["a brick", "a glass of water", "a coin", "a wooden block"]);
        return {
          question: `${who} squeezes ${what} with both hands, and it hardly gets any smaller. What makes it so hard to squeeze?`,
          right: ["Its electrons would have to go to states with more energy", "In less space the waves are shorter, and electrons with equal spins can't share the low states. That energy has to come from outside."],
          wrong: [["The electrons repel each other, and that's the whole reason", "The nuclei pull on the electrons about as much as the electrons push. Dyson and Lenard showed that it takes exclusion to hold matter up.", "hidden-force"], ["Atoms are little hard balls that touch each other", "An atom is nearly empty, and it has no hard skin. Others are kept out because its states are taken.", "side-story"], ["The nuclei touch each other and can't get any closer", "They're far too small for that. You could fit ten thousand more in a row between two of them.", "side-story"]],
          solution: ["In less space each electron has a shorter wave, so it has more momentum and more energy.", "Most electrons can't even stay low, because each state takes only one of them.", "The hands have to supply all this energy, and that's what pushes back."],
          sense: "This isn't a new kind of force. It's the cost of shorter waves and higher states.",
          because: "If electrons were bosons, they could all stay in the lowest state, and matter would give way until it had shrunk to something far denser.",
        };
      },
      (r) => {
        const n = r.pick([100, 1000, 10000]);
        return {
          question: `One state holds one electron with spin up. Another state holds ${num(n)} identical photons. Somebody says, “The photons pull each other in, and the electron pushes others out.” What's wrong with that?`,
          right: ["Nothing pulls or pushes. It's only about whether the arrows add or subtract", "With a plus, the arrows of all the ways help each other. With a minus, they cancel."],
          wrong: [["Only the second half is right. Electrons push, but photons don't pull", "Electrons do repel each other, but that isn't what forbids a second one with spin up. Neutrons have no charge, and the same rule holds for them.", "hidden-force"], ["Nothing. That's exactly what happens", "Two beams of light go right through each other, so there's no pull.", "hidden-force"], ["Photons don't like company any more than electrons do", "They do like to share states, and that's what a laser is. But no force makes them do it.", "wrong-family"]],
          solution: ["Nobody can tell the particles apart. So several ways lead to one end, and their arrows combine.", "For photons they all add, so the more photons there are, the more likely it is that another one joins.", "For electrons they subtract. If two with equal spins were in one state, nothing would be left."],
          sense: "It looks like a pull or a push, but there's no field and no charge behind it.",
          because: "If the particles differ in anything at all, the effect is gone at once, even with every charge and every mass the same as before.",
        };
      },
    ],
    2: [
      (r) => {
        const [pair, other, charge] = r.pick([["Two neutrons", "neutrons", "They have no charge at all."], ["Two protons", "protons", "Their charges do repel, but much more weakly than the nuclear force pulls."]] as const);
        return {
          question: `A proton and a neutron hold together, but only with parallel spins, because the nuclear force is strongest that way. ${pair} don't hold together. What's the main reason?`,
          right: [`Two ${other} with parallel spins can't both be in the lowest state`, "The same kind with the same spin would be the same state. With opposite spins the pull is a little too weak."],
          wrong: [["Electric charge pushes them apart", `${charge} The same pull would hold them if their spins were allowed to line up.`, "hidden-force"], [`The nuclear force doesn't act between two ${other}`, "It does, and with opposite spins it's almost strong enough. In bigger nuclei it holds many of them.", "side-story"], [`${capital(other)} are bosons and would need many partners`, "A single proton or neutron has three quarks, an odd number, so both are fermions.", "wrong-family"]],
          solution: ["To hold together, both have to be in the lowest state of the pair, in the same place.", "The pull is only strong enough with parallel spins.", "A proton and a neutron are allowed to do that, because they're different kinds.", `Two ${other} with parallel spins would be the same in every way. So they have to take opposite spins, and then the pull just barely fails to hold them.`],
          sense: "It fails by very little. Add one particle of the other kind and it's enough, so hydrogen-3 and helium-3 do hold together.",
          because: "Even a proton and a neutron don't hold together when their spins are opposite, so that pull is too weak for any two of them.",
        };
      },
      (r) => {
        const [fifth, spins] = r.pick([["a neutron", "a neutron up and a neutron down"], ["a proton", "a proton up and a proton down"]] as const), who = r.pick(PEOPLE);
        return {
          question: `The nucleus of helium-4 has 2 protons and 2 neutrons in its lowest state, and it's very stable. ${who} wants to add ${fifth}. Why doesn't it stay?`,
          right: ["The lowest state is full, and in the next one the pull isn't enough to hold it", `There are already ${spins} in it, and there's no third direction of spin.`],
          wrong: [["Five is an odd number, and only even numbers of particles can hold together", "Helium-3 has three and holds together. Lithium-7 has seven and holds together. Odd or even decides the family, not whether something holds together.", "side-story"], ["Its charge pushes it out", "A neutron has no charge, and it doesn't stay either. Look for a free state.", "hidden-force"], ["It does stay, in the lowest state with the others", "Then two particles of the same kind with the same spin would be in one state.", "all-at-the-bottom"]],
          solution: ["The lowest state has four places: a proton up, a proton down, a neutron up and a neutron down.", "Helium-4 has filled all four.", "The fifth would have to go to a higher state, and there the nuclear force can't hold it."],
          sense: "No nucleus with five particles is stable. That's one reason why the young universe hardly got past helium.",
          because: "If you add a proton and a neutron together, they do stay, and you get lithium-6. So bigger nuclei are fine. It's only a single one above a full state that's held too weakly.",
        };
      },
      (r) => {
        const spins = r.chance(0.5) ? "equal" : "opposite", equal = spins === "equal";
        return {
          question: `Two hydrogen atoms meet, and their electrons have ${spins} spins. What happens in the space between the two protons?`,
          right: equal ? ["The electrons stay out of each other's way, and no bond forms", "They can't both be in the one good cloud between the protons, because they'd be in the same state."] : ["Both electrons gather there and hold the protons together", "Their spins make their states different, so both can be in the same cloud between the protons."],
          wrong: equal ? [["Both electrons gather there and make a chemical bond", "That takes opposite spins. With equal spins, two electrons would be in one state.", "all-at-the-bottom"], ["The spins repel like two small magnets, and that prevents the bond", "The magnetic force between them is thousands of times too weak to matter here.", "hidden-force"]] : [["No bond forms, because two electrons repel each other", "They do repel. But both protons pull on both of them there, and that saves more energy than the repulsion costs.", "hidden-force"], ["Only one of them can be there, and the other goes to a higher state", "That's right for equal spins. With opposite spins the cloud has room for two.", "forgot-two-spins"]],
          solution: equal ? ["The best place is between the protons, where both of them pull.", "There's one low cloud there, and it only takes two electrons if their spins are opposite.", "With equal spins, one of them would need a higher state, and that costs more than you gain. So the atoms push each other away."] : ["The best place is between the protons, where both of them pull.", "Opposite spins make two different states of the same cloud, so both electrons can be there.", "From there they pull the two protons toward each other, and that's a chemical bond."],
          sense: "When chemists draw a line between two letters, it stands for two electrons with opposite spins in a shared cloud.",
          because: "A third atom can't join in the same way, because its electron would find both places in the cloud taken.",
        };
      },
      (r) => {
        const metal = r.pick(["iron", "nickel", "cobalt"]);
        return {
          question: `In a piece of ${metal}, the electron spins across a whole region point the same way. What lines them up?`,
          right: ["It saves electric energy, because electrons with equal spins stay apart", "The minus sign changes where electrons with equal spins can be, and that changes the electric energy."],
          wrong: [["Each electron is a small magnet, and small magnets line each other up", "They do act on each other, but thousands of times too weakly. At room temperature, heat would shake up that kind of order right away.", "hidden-force"], ["Exclusion forces all the spins in a metal to be equal", "It's the other way around. Exclusion lets two with opposite spins sit together, and equal ones have to pay for higher states. It's the electric energy that makes that worthwhile.", "wrong-family"], ["Electrons are bosons in there and like to be in the same state", "Electrons are fermions everywhere. A particle never changes its family.", "wrong-family"]],
          solution: ["Two electrons with equal spins are never in the same place, and seldom close together.", "That changes the electric push and pull among all the charges, and often the energy comes out lower.", "So lining up the spins saves electric energy, and enough of it to survive the heat of the room."],
          sense: "If you heat iron above about 1,000 K, the heat wins after all, and the magnetism is gone.",
          because: "If it were the magnetic force between the spins, a degree or so above absolute zero would be enough to destroy the order.",
        };
      },
      (r) => {
        const [thing, why] = r.pick([["two helium atoms", "There are four electrons, but the shared cloud only has room for two."], ["two neon atoms", "All the shells are full, so the electrons of one atom find no free low place in the other."]] as const);
        return {
          question: `Two hydrogen atoms make a molecule, but ${thing} don't join up like that. Why not?`,
          right: ["There's no low place left for all the electrons", `${why} The others would have to go higher, and that costs more than it saves.`],
          wrong: [["Their nuclei have too much charge and push each other away", "Iodine nuclei have far more charge, and two iodine atoms still hold together as a molecule.", "hidden-force"], ["Their electrons are bosons", "All electrons are fermions, in every atom. The difference is how many there are.", "wrong-family"], ["They're too light to hold together", "Hydrogen is even lighter, so the weight doesn't decide it.", "chemistry-decides"]],
          solution: ["A bond is a cloud between two nuclei that holds two electrons with opposite spins.", `That doesn't work here. ${why}`, "The others have to go to a higher state, which pushes the nuclei apart. Overall nothing is saved, so no bond forms."],
          sense: "That's why helium and neon stay single atoms, even when they're cold enough to be liquid.",
          because: "If you take one electron away from a pair of helium atoms, the rest does hold together. So it really is the extra electron that spoils it.",
        };
      },
      (r) => {
        const [flow, mass] = r.pick([["helium-3", "lighter"], ["lithium-6", "lighter"]] as const), other = flow === "helium-3" ? "helium-4" : "lithium-7";
        return {
          question: `Atoms of ${flow} and of ${other} fall on a detector from equally cold clouds. One kind tends to arrive in bunches, and the other keeps apart. Which one keeps apart, and why?`,
          right: [`${capital(flow)}, since it has an odd number of fermions in it`, "Its atoms are fermions, so the two ways for a pair to arrive together cancel."],
          wrong: [[`${capital(flow)}, since it's the ${mass} one of the two`, "You picked the right kind, but not the right reason. The weight changes how fast they fly, not whether they bunch.", "chemistry-decides"], [`${capital(other)}, since bosons need more room`, "Bosons do the opposite. You find them together more often than different particles.", "wrong-family"], ["Neither, since both atoms are neutral and don't feel each other", "It doesn't take a force. What matters is whether the arrows of the two ways add or cancel.", "hidden-force"]],
          solution: [`Count the fermions. ${capital(flow)} has ${flow === "helium-3" ? "2 + 1 + 2 = 5" : "3 + 3 + 3 = 9"}, and ${other} has ${flow === "helium-3" ? "2 + 2 + 2 = 6" : "3 + 4 + 3 = 10"}.`, `Odd means fermion, so for ${flow} the two ways to arrive together subtract.`, `For ${other} they add, so its atoms come in bunches.`],
          sense: "This was seen with helium in 2007, with both kinds in the same apparatus.",
          because: "If they arrive far apart in time, both kinds come like raindrops. Only when two could arrive in the same state do they differ, with more pairs for one kind and fewer for the other.",
        };
      },
    ],
    3: [
      (r) => {
        const factor = r.pick(["½", "2", "0.9"]), who = r.pick(PEOPLE);
        return {
          question: `${who} imagines a new kind of particle. Whenever you swap two of them, their amplitude gets multiplied by ${factor}. Could a particle like that exist in our space?`,
          right: ["No, since two swaps put everything back, so the amplitude has to come back too", `Two swaps would multiply it by ${factor} × ${factor}, and that isn't 1.`],
          wrong: [["Yes, if its spin is neither a whole number nor a half, so that no family fits", "Spin comes in steps of one half, so there's nothing else. And the argument with two swaps doesn't even need spin.", "side-story"], ["Yes, but it would be neither a boson nor a fermion", "The numbers have to make sense first. After two swaps nothing has changed, and yet every chance would be different.", "side-story"], [`No, since a swap can never change the amplitude`, "It can. For fermions a swap flips the arrow. Only its length has to stay the same.", "wrong-family"]],
          solution: ["Swap two of them, and then swap them again. Every particle is back in its place.", "So the number s for one swap has to satisfy s × s = 1.", `With ${factor} that doesn't work. Even after one swap all the chances would be different, although nobody could see any change.`, "Only +1 and −1 are left."],
          sense: "In a flat layer, two swaps don't have to be the same as nothing. But even there the arrow only turns and never changes its length.",
          because: "Identical means that every chance is the same before and after a swap. A factor of any size other than 1 would change the chances right away.",
        };
      },
      (r) => {
        const what = r.pick(["all electrons and all nuclei", "all protons, neutrons and electrons", "all particles in the world"]);
        return {
          question: `Suppose ${what} turned into bosons overnight, with the same charges as before. What would happen to a table with a plate on it?`,
          right: ["Both would collapse into one small, dense lump and release a huge amount of energy", "Nothing would keep the electrons in high states anymore, and the more of them there are, the more tightly they'd pack."],
          wrong: [["Nothing, since it's the electric charges that hold matter up, and they'd be the same", "For bosons the charges alone aren't enough. Dyson showed that matter like that collapses, and the more there is, the tighter it packs.", "hidden-force"], ["Both would fly apart, since nothing would hold the electrons in the atoms anymore", "The nuclei would still pull. The electrons would sit closer than ever, not farther out.", "wrong-family"], ["Only the colors would change", "There would be no shells anymore, and so none of the bonds we know. Wood and china couldn't exist.", "some-of-the-parts"]],
          solution: ["Today most electrons are in high states because the low ones are taken. That's why atoms with many electrons are as big as they are.", "As bosons they'd all drop to the lowest state and release energy.", "Two pieces together could then pack even tighter than each one alone, so the plate and the table would collapse into one lump."],
          sense: "The minus sign keeps electrons out of the cozy low states, and what we get for it is a world with solid things in it.",
          because: "In a box of any length, ten bosons need only ten times the lowest energy, and ten electrons need 110 times. Without that extra energy, nothing stands up to the pull of the charges.",
        };
      },
      (r) => {
        const n = r.pick([3, 4]);
        return {
          question: `Can ${n} electrons sit in the same cloud of an atom if each one's spin points in its own direction?`,
          right: ["No, a cloud has room for two, whatever the directions", "Any direction of spin is made of up and down, so there are only two different states to fill."],
          wrong: [["Yes, since every direction is a different state", "The directions in between are mixtures of up and down. They aren't new places, just as northeast isn't a third direction besides north and east.", "side-story"], [`Yes, since ${n} different spins can always be told apart`, "You can't tell two slanted spins apart with certainty. That only works if they're opposite.", "side-story"], ["No, since the charges would push the third one out", "The charges push on the second one just as well, and it stays. The limit is the number of states.", "hidden-force"]],
          solution: ["To put several electrons in one cloud, each one needs its own state.", "Along any line, you find a spin either up or down and nothing else. All other directions are mixtures of these two.", `So a cloud has two states, and with ${n} electrons ${n === 3 ? "one is" : "two are"} too many.`],
          sense: "If slanted spins gave new places, lithium would be as small as helium.",
          because: "Chemistry answers it. Nobody has ever found a cloud with more than two electrons, in any atom or molecule.",
        };
      },
      (r) => {
        const star = r.pick(["The faint companion of Sirius is a white dwarf. It", "A white dwarf"]);
        return {
          question: `${star} is about as big as the Earth, with the mass of the Sun. Its fire has gone out, but it doesn't collapse under its own weight. What holds it up?`,
          right: ["Its electrons would have to go to higher states if it shrank", "In less space the waves are shorter, and each state is taken by only one electron. That costs more energy than gravity can pay."],
          wrong: [["The electrons repel each other with their charge", "The star is neutral. It has just as much plus charge as minus charge, so as a whole they don't push.", "hidden-force"], ["The heat that's still left inside it from before", "It cools for billions of years and doesn't get smaller. What holds it up would work at absolute zero too.", "side-story"], ["All its electrons sit in the lowest state, and that can't be squeezed", "Then they'd be bosons, and gravity would win easily. The star holds up because they aren't all down there.", "all-at-the-bottom"]],
          solution: ["The star is full of electrons, and they're fermions. At most two of them share a wave.", "So most of them are in very high states, with a lot of momentum.", "If the star got smaller, all the waves would get shorter and all the energies would go up.", "Gravity would gain less than that costs, so the star stays the way it is."],
          sense: "It's the same thing that holds up your floor, on a far bigger scale. Above about 1.4 times the mass of the Sun, even this isn't enough.",
          because: "It doesn't matter that the star gets cold. If heat were holding up the gas, it would shrink as it cools, and this one doesn't.",
        };
      },
      (r) => {
        const metal = r.pick(["copper", "silver", "aluminum", "gold"]);
        return {
          question: `A piece of ${metal} is full of electrons that move freely. In a gas, each particle takes its share of the heat. But when you warm the ${metal}, its free electrons take hardly any. Why?`,
          right: ["Most of them have no free state they could reach with so little energy", "The states just above them are all taken. Only the few near the top can move up."],
          wrong: [["They're too light to carry heat", "In a gas, a particle's share of the heat doesn't depend on its mass at all.", "chemistry-decides"], ["The electric push holds them in their places, so they can't take part", "They move freely, and that's why metals carry current so well.", "hidden-force"], ["They're all in the lowest state and stay there, like bosons", "Then a little heat could raise any of them, because all the higher states would be free.", "all-at-the-bottom"]],
          solution: ["The electrons fill the states from the bottom, two to a wave, up to a high level.", "Heat offers each of them only about kT, which is very little compared with that height.", "An electron deep down would have to land in a state just above it, and that one is taken.", "Only the ones within about kT of the top can take the offer. At room temperature that's roughly one in a hundred."],
          sense: "Around 1900 this was a big puzzle. The free electrons carried current but hardly any heat, and in 1928 exclusion explained why.",
          because: "If they did take their share like a gas, it would take at least half as much heat again to warm a metal by one degree.",
        };
      },
      (r) => {
        const who = r.pick(PEOPLE);
        return {
          question: `Raise one electron in a helium atom, and the atom has 0.8 eV less energy when the two spins are equal than when they're opposite. ${who} concludes that there's a strong force between spins. What's a better way to say it?`,
          right: ["The spins decide where the electrons can be, and that changes the electric energy", "With equal spins the two keep apart. So they hide less of the nucleus from each other, and it pulls them in closer."],
          wrong: [["The two spins are magnets, and magnetic forces of that size are normal in atoms", "The magnetic energy of the two spins is thousands of times smaller than 0.8 eV.", "hidden-force"], ["Equal spins are the same state, and one state costs less than two", "Two equal spins in one state would be forbidden. It's only allowed here because the two clouds are different.", "side-story"], ["Exclusion is a force that gives off 0.8 eV", "It isn't a force, and it has no energy of its own. It only says which arrows cancel.", "hidden-force"]],
          solution: ["There's no strong force between the spins themselves.", "With equal spins the arrows of the two electrons subtract, so you hardly ever find them close together.", "So each one hides less of the nucleus from the other, and the nucleus pulls them in closer.", "That lowers the electric energy by 0.8 eV, and it looks as if the spins had done it."],
          sense: "0.8 eV is a third of the energy of a photon of green light. That's a typical electric energy. Magnetic ones between two spins are a few ten-thousandths of an eV.",
          because: "If the spins turned each other by magnetism, the energy would depend on how they point compared with the line between the electrons. It doesn't. It only matters whether they're equal or opposite.",
        };
      },
      (r) => {
        const [x, y] = r.pick([["protons", "neutrons"], ["neutrons", "protons"]] as const);
        return {
          question: `Suppose a proton and a neutron were one and the same kind of particle. How many of them would fit in the lowest state of a nucleus, and what would that do to helium-4?`,
          right: ["Two, and helium-4 would no longer be so stable", `Today there's room for two ${x} and for two ${y} besides. With only one kind, just the two spins would be left.`],
          wrong: [["Four as before, since the nuclear force is the same for both", "It isn't about the force. Room in a state depends on what you can tell apart, and then only the spins would differ.", "hidden-force"], ["As many as you like, since nothing would tell them apart", "That's how bosons behave. For fermions it's the other way around, and being identical is exactly what forbids it.", "wrong-family"], ["One, since no two could ever share the state", "Two can still share it if their spins are opposite.", "forgot-two-spins"]],
          solution: ["Each place in a state is for one kind of particle with one direction of spin.", "Today there are two kinds and two directions, which makes four places, and helium-4 fills them all.", "With only one kind, just two places are left, and the other two particles would have to go to a higher state.", "They'd be held much more weakly there, and the nucleus would lose its great stability."],
          sense: "So the difference between a proton and a neutron, small as it is, doubles the room.",
          because: "Electrons show it. There's only one kind of them, so the lowest cloud in an atom is full with two and not with four.",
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
        { value: 80, why: "You kept the pairs with equal spins. But their arrows cancel at 90°, so those are the ones that never arrive.", mistake: "upside-down", work: ["80% of 100 = 80"] },
        { value: 100, why: "That treats every pair as different particles. Pairs with equal spins can't be told apart, and at 90° their two arrows cancel.", mistake: "like-strangers", work: ["All 100 arrive."] },
        { value: 180, why: "That's what bosons would give, with twice as many from the equal spins. Electrons have spin one half, so their arrows subtract.", mistake: "wrong-family", work: ["2 × 80 = 160", "160 + 20 = 180"] },
        { value: 10, why: "You took half of the pairs with opposite spins. But you can tell the two electrons apart in both up-down and down-up pairs, so all of them count in full.", mistake: "some-of-the-parts", work: ["20 / 2 = 10"] },
      ],
      solution: ["Sort the pairs into two groups.", "80 percent have equal spins. Nothing can tell those two electrons apart, so there's one end with two ways. At 90° the two arrows are equal, and for electrons they subtract, so nothing arrives.", "20 percent have opposite spins. The spin tells you which one is in the counter, so there are two ends, and the chances add just as they would for different particles.", "So out of the 100, only those 20 percent arrive, and that's 20 an hour."],
      sense: "With all the spins equal the counter would be silent, and with ordinary beams it would get 50. So 20 tells you that the spins are partly lined up.",
    },
    // Count protons, neutrons and electrons. Which of these whole atoms is a fermion?
    dvzte7: {
      idea: "odd-or-even", level: 1, options: [{ mistake: "some-of-the-parts", work: ["The nucleus alone has 1, which is odd."] }, { mistake: "chemistry-decides" }, null],
      solution: ["Protons, neutrons and electrons are all fermions. When you swap two atoms, each of them brings one minus sign.", "Hydrogen: 1 + 1 = 2. That's even, so the minus signs cancel.", "Helium-4: 2 + 2 + 2 = 6. That's even too.", "Helium-3: 2 + 1 + 2 = 5. That's odd, so one minus sign is left over, and the atom is a fermion."],
      sense: "A whole atom has as many protons as electrons, so the neutrons decide by themselves. Helium-3 has one, and that's odd.",
    },
    // Take three particles that do not care about each other.
    rlsvwd: {
      idea: "crowd", level: 1,
      typed: [
        { value: 3, why: "Three particles don't make it three times as likely. Count the ways to put them into three places, one in each: 3 × 2 × 1.", mistake: "grows-evenly", work: ["3 × 1 = 3"] },
        { value: 1, why: "That's the chance for different particles. For bosons all the ways lead to the same end, and their arrows add before you square.", mistake: "like-strangers", work: ["Still 1 in 1,000"] },
        { value: 36, why: "6² = 36 is right for the bosons if just one way counts as 1. But different particles have 6 ways too, so compare 36 with 6.", mistake: "stopped-early", work: ["(6 a b c)² = 36 |a b c|²"] },
        { value: 9, why: "You squared the number of particles. But it's the number of ways that gets squared, and that's 6. Then you compare it with the 6 for different particles.", mistake: "upside-down", work: ["3² = 9"] },
      ],
      solution: ["Think of three states that are close together, with one particle going to each.", "The first particle can take any of 3, the next has 2 left, and the last has only 1. That makes 3 × 2 × 1 = 6 ways.", "Different particles have 6 different ends, so 6 equal chances. Bosons have one end with 6 equal arrows, which gives 6² = 36.", "36 / 6 = 6 times as likely. So instead of 1 in 1,000 it's 6 in 1,000."],
      sense: "It has to be more than 1, because bosons like company, but it's still rare.",
    },
    // What makes a laser work?
    "171q394": {
      idea: "light-from-light", level: 1, options: [null, { mistake: "side-story" }, { mistake: "side-story" }],
      solution: ["Photons are bosons. If there are n of them in a state, an atom is (n + 1) times as likely to add the next one as it would be if the state were empty.", "So each photon makes atoms in the upper level more likely to emit another one, in the same direction, with the same color and in step.", "If more atoms are up than down, more photons are made than absorbed. The new ones bring out even more, and the light grows like an avalanche."],
      sense: "Mirrors help, because they keep the photons in the same state for longer. But mirrors alone never made a beam.",
    },
    // For some microwave in a very cold box, e^(h f/(k T)) is 1.25.
    ns4dgi: {
      idea: "photon-number", level: 1,
      typed: [
        { value: 0.8, why: "You divided 1 by 1.25 without subtracting the 1 first. That gives n/(n + 1), which is the number of upper atoms divided by the number of lower ones, not n.", mistake: "lost-the-one", work: ["1 / 1.25 = 0.8"] },
        { value: 0.25, why: "That's only the bottom of the fraction. Now divide 1 by it.", mistake: "upside-down", work: ["1.25 − 1 = 0.25"] },
        { value: 0.444, why: "You added the 1, but it has to be subtracted. With a plus, no state could ever hold more than half a photon on average, no matter how cheap photons are.", mistake: "upside-down", work: ["1 / (1.25 + 1) = 0.444"] },
        { value: 4.48, why: "You used the logarithm to find the cost of a photon, 0.223 kT, and then gave the wave the energy kT. That's the old theory, and it comes close but isn't exact.", mistake: "every-wave-kt", work: ["ln 1.25 = 0.223", "1 / 0.223 = 4.48"] },
      ],
      solution: ["Planck's rule gives the average number of photons in one state: n = 1 / (e^(h f/(k T)) − 1).", "Subtract 1: 1.25 − 1 = 0.25.", "Divide 1 by that: 1 / 0.25 = 4 photons.", "You can check it with the balance we started from, N₁ n = N₂ (n + 1). It says n/(n + 1) = 4/5 = 0.8, and N₂/N₁ = 1/1.25 = 0.8."],
      sense: "The photon is cheap here, less than a quarter of kT, so there are several of them, even in the cold.",
    },
    // At 1 degree above absolute zero, helium-4 flows without friction and helium-3 does not.
    fp0iap: {
      idea: "odd-or-even", level: 2, options: [null, { mistake: "chemistry-decides" }, { mistake: "chemistry-decides" }],
      solution: ["Count the fermions in a whole atom. Helium-4 has 2 protons, 2 neutrons and 2 electrons, which makes 6. Helium-3 has 2 + 1 + 2 = 5.", "Six is even, so helium-4 is a boson. A big crowd of its atoms can share one state, and that's what lets it flow without friction.", "Five is odd, so helium-3 is a fermion. No two of its atoms are ever in the same state, so there's no crowd.", "Only when it's far colder, at a few thousandths of a degree, do its atoms pair up. A pair holds ten fermions, an even number, and then helium-3 flows without friction too."],
      sense: "Weight can't be the reason. A lighter atom has a longer wave, and that would make it easier to share a state, not harder.",
    },
    // Think of a liquid of bosons that do not push on each other at all.
    kzma7o: {
      idea: "no-rubbing", level: 2, options: [{ mistake: "crowd-is-enough" }, null, { mistake: "side-story" }],
      solution: ["Friction means that the stone stirs something up and pays for it with energy and momentum. When it gives up the momentum p, it loses the energy V p.", "In this liquid the cheapest thing is a single atom. It costs ε = p²/(2m), so the stone needs the speed ε/p = p/(2m).", "For a gentle nudge p is small, and then you can make this speed as small as you like.", "So there's always an atom that even a slow stone can knock out, and that slows the stone down. The crowd alone doesn't prevent it."],
      sense: "In real helium the atoms push on each other. A gentle nudge becomes sound, with ε/p = 238 m/s no matter how gentle it is, and a slow stone can't pay that.",
    },
    // What would atoms be like if electrons were bosons?
    "1h88ok0": {
      idea: "filling-up", level: 1, options: [{ mistake: "some-of-the-parts" }, null, { mistake: "wrong-family" }],
      solution: ["Bosons can share a state, and they even like to. So nothing would keep the electrons out of the lowest one.", "They'd all sit in the smallest cloud, close to the nucleus.", "Then there'd be no shells and no loose outer electrons. But the outer electrons are what makes salt, water and wood.", "All the elements would be small, closed off and much alike, a little like helium."],
      sense: "Compare that with carbon, which has 6 electrons. Two are at the bottom and four are farther out, and everything alive is built with those four.",
    },
    // A proton and a neutron hold together, but only with their spins parallel.
    uahdm1: {
      idea: "minus-at-work", level: 2, options: [{ mistake: "hidden-force" }, { mistake: "hidden-force" }, null],
      solution: ["The nuclear force is strongest when the spins are parallel, and only then can it hold two particles together.", "A proton and a neutron can both be in the lowest state with parallel spins, because they're different kinds.", "Two neutrons with parallel spins would be the same in every way. Two fermions are never in the same state, so that's ruled out.", "They can only try it with opposite spins, and then the pull is a little too weak."],
      sense: "Charge has nothing to do with it. The neutron has none, and the nuclear force still holds it to the proton.",
    },
  },
};
