/** What the coach knows about the lesson on superconductivity. README.md in the folder above says how such a file is made. */
import { fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, num, PEOPLE, plus, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "law-switched-off", habit: "limits", name: "Thought the cold switches a law off",
    thinking: "Something so strange happens that it seems a law must have been switched off: the rule that keeps electrons apart, or their charge, or the push between them. In daily life cold does stop many things.",
    why: [
      "Look at what stays the same. Superconducting lead is as hard and as heavy as before, and it does not collapse. It keeps its size because its electrons still exclude each other.",
      "And the charge is still there. The flux steps in a ring have the size h/2e. If the carriers had lost their charge, there would be no such steps, and a magnet would not float.",
      "What the cold changes is only the warmth that would shake the pairs apart. All the laws go on as before, and pairs follow from them.",
    ],
    fix: "Ask what the same laws do when hardly any warmth is left to disturb them.",
    always: "Cold removes the shaking, never a law.",
  },
  {
    id: "needs-a-push", habit: "everyday", name: "Thought a current needs a push",
    thinking: "In every wire that you know, a current needs a voltage, and it stops as soon as the battery is gone. More current needs more voltage. That is Ohm's law, and it serves well in daily life.",
    why: [
      "A battery is needed there because electrons keep losing their motion at flaws and at the shaking atoms, as you must keep pedaling against the wind. Take the wind away, and a bicycle on level ground rolls on by itself.",
      "In a ring of cold lead a current has no wind against it. Such currents have been watched for years, with no battery and no voltage. If a steady voltage were there, the pairs would get faster and faster.",
    ],
    fix: "Ask what the voltage would have to make up for. Where nothing holds the current back, a steady current goes with no voltage at all.",
    always: "Voltage changes a supercurrent. It is not needed to keep it.",
  },
  {
    id: "field-must-touch", habit: "cause", name: "Looked only for a field that touches",
    thinking: "Magnets act on charges by pushing them, and they can push only where their field is. So where the magnetic field is zero, nothing should happen, and where something happens, the field must have pushed.",
    why: [
      "Switch on a long coil. Its magnetic field stays inside, and yet a ring of wire around the outside gets a current. Every transformer works in this way. While the field grows, there is an electric field around it.",
      "And for waves the arrows of A count, even where nothing pushes. Electrons that pass a hidden coil on two sides shift their stripes, though they never meet its field.",
    ],
    fix: "Ask how much flux is inside the loop, or how A changes, and not only what the field is on the path.",
    always: "Ask for the flux through the loop, not only for the field on the path.",
  },
  {
    id: "one-momentum", habit: "names", name: "Took the two momenta for one",
    thinking: "Momentum is mass times velocity, you have used that since the first lessons, and the momentum of a wave comes from its wavelength. Without a magnet the two are the same number, so there was never a reason to tell them apart.",
    why: [
      "A charged particle rests beside a coil, and the coil is switched on in an instant. The particle gets a kick and moves: you could catch it with your hand. Its wave had no time to change, so its phase is as even as before.",
      "So one momentum has changed and the other has not. The difference is qA. What you feel in your hand is mv. What the wave shows by its turning is mv + qA.",
    ],
    fix: "Name the momentum you mean: mv for the motion, or P = mv + qA for the turning of the phase.",
    always: "P is the turning of the phase. Take qA away, and mv is left.",
  },
  {
    id: "resistance-is-all", habit: "names", name: "Took zero resistance for the whole story",
    thinking: "Zero resistance is what the thing is famous for, so whatever a superconductor does with a magnet should follow from that one fact.",
    why: [
      "Work out what zero resistance alone would do. A changing field starts currents, and they never die, so every change is held off. That keeps the field in the metal just as it is, in or out. It never throws a field out that is standing still.",
      "Cool lead in a steady field, and the field goes out all the same. Nothing changed that could have started a current. So something else must tell the current to flow, and that is the shared wave: its current follows A itself.",
    ],
    fix: "Ask whether the field changes. Zero resistance answers only to changes. The shared wave answers to the field itself.",
    always: "No resistance keeps a field as it is. The shared wave pushes it out.",
  },
  {
    id: "steps-elsewhere", habit: "cause", name: "Looked for the steps in the wrong place",
    thinking: "Something comes in steps, and you looked for the reason in what lies nearest at hand: that the ring is small, as an atom is, or that magnets have only certain strengths.",
    why: [
      "Turn the knob of a coil slowly. Its field grows evenly, through every value. So the steps are not in the magnet.",
      "Nor are they a matter of size. A ring as wide as your hand has steps too, exactly as large as those of the tiniest ring. The field of the Earth alone sends about a hundred million of them through it, so one more or less goes unnoticed.",
    ],
    fix: "Follow the phase once around the hole. It must fit onto itself, and that allows only whole turns.",
    always: "Steps come from a wave that must close on itself.",
  },
  {
    id: "single-electrons", habit: "part", name: "Counted single electrons, not pairs",
    thinking: "Electrons carry the current, and you know their charge and mass by heart. So you put in e, or the mass of one.",
    why: [
      "The steps of flux in a ring told what is running there. They were expected to be h/e, for one electron. In 1961 two groups measured them, and they were half as large. Half the step means twice the charge.",
      "It is the pair that shares the wave, as one thing. So the wave turns with the charge 2e and moves with the mass 2m.",
    ],
    fix: "Write q = 2e = 3.2 × 10⁻¹⁹ C and m = 1.82 × 10⁻³⁰ kg at the top, before you calculate.",
    always: "In a superconductor everything counts in pairs: 2e and twice the mass.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction over",
    thinking: "You had the right numbers and put one of them on the wrong side of the line, or took the partner of what was needed, such as the cosine for the sine. With such tiny and huge numbers a formula turns over easily, and nothing about the result looks familiar.",
    why: [
      "A question in words shows it. Does a larger hole need more field or less for one step? The same step spread over more area is a weaker field. So the area belongs below the line.",
      "Or take the charge. A thing with twice the charge turns its phase twice as fast. So half the flux is enough for one full turn, and the charge belongs below the line as well.",
    ],
    fix: "Before you put in numbers, ask: if I double this one, does the answer grow or shrink?",
    always: "Double one number in your head. Does the answer move the right way?",
  },
  {
    id: "lost-power", habit: "units", name: "Lost a power of ten",
    thinking: "Here millimeters, nanometers, millionths of a volt and 10⁻¹⁵ stand side by side. One step from one unit to another was left out or done twice.",
    why: [
      "Areas are the worst. A millimeter is 10⁻³ m, but a square millimeter is 10⁻³ × 10⁻³ = 10⁻⁶ square meters. If you take 10⁻³ for it, your answer is a thousand times off.",
      "Compare with something known. One flux step through a square of 1 mm is about 2 billionths of a tesla, far less than the field of the Earth. If you get a whole tesla, a power has slipped.",
    ],
    fix: "Write every number with its power of ten, in meters, volts and teslas. Collect the powers first, and then the digits.",
    always: "Meters first. For an area, square the power of ten as well.",
  },
  {
    id: "turn-or-radian", habit: "names", name: "Mixed up a turn and a radian",
    thinking: "h and ħ stand for nearly the same thing, and so do a full turn and an angle. It is easy to take the one that goes with the other.",
    why: [
      "A full turn is 2π radians, a bit more than 6. ħ goes with radians, h with full turns: h = 2πħ. If you count whole turns and use ħ, you lose a factor of 6.28.",
      "Test it with the ring. The phase makes one full turn, and the step is h/q. In radians it is 2π, and the step is 2π × ħ/q. That is the same number, as it must be.",
    ],
    fix: "Ask what was counted. For whole turns, swings or wavelengths take h. For an angle in radians take ħ.",
    always: "Whole turns go with h, radians with ħ.",
  },
  {
    id: "changes-evenly", habit: "scaling", name: "Let it change evenly",
    thinking: "The same amount off for each piece of the way, or twice as much of one thing for twice the other. That is how a candle burns down and how prices work, and it is the first thing one tries.",
    why: [
      "Go into the metal layer by layer. Each layer holds back the same share of what still reaches it. After the first λ 37% is left, after the second 37% of that, which is 14%, and after the third 5%. If the same amount went each time, the field would be gone at some depth and turn around below it.",
      "Squares and roots hide in the other rules. The number of pairs stands in 1/λ², so a quarter of the pairs makes λ only twice as long. And a hole of twice the width has four times the area.",
    ],
    fix: "Write down the rule first and see how the thing stands in it: in a power of e, in a square, or under a root.",
    always: "Look for the power or the square before you scale.",
  },
  {
    id: "rule-for-one", habit: "limits", name: "Used a rule beyond its case",
    thinking: "You know the rule for one case, such as a single electron, a pair, a thick piece of metal or two equal junctions. So you used it for the next case as well. Often that goes well.",
    why: [
      "Take the sign when two things trade places. One electron brings a minus. A pair brings two, and that is a plus. Three of them bring a minus again. So the rule for the part is not the rule for the whole.",
      "Or take the rule for two equal junctions, by which nothing gets through at half a flux quantum. Make one junction twice as strong as the other. Now the weaker one can cancel only half of the stronger, and half of it still gets through.",
    ],
    fix: "Say what the rule was made for: how many electrons, which charge, one surface or two, equal or unequal parts. Then check whether that is so here.",
    always: "Before you use a rule, say for which case it was made.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "Your number is right and you needed it on the way. It took some work, so it feels like the answer.",
    why: [
      "Look at the unit. Steps of flux are a count, a field is in teslas, a depth in nanometers. If the question asks for a depth and you hold a count of λ, one step is left.",
      "Or put it back into the story. If the phase has turned 3.8 times, that tells you nothing yet about the current. The current asks where the arrow points now.",
    ],
    fix: "Say what your number is, with its unit, and compare with the last sentence of the question.",
    always: "Name your number and its unit. Then read the question once more.",
  },
  {
    id: "currents-as-numbers", habit: "adding", name: "Added currents without their phases",
    thinking: "Two branches, each with a junction that can carry a current. So two of them should carry twice as much, whatever the field does. If less gets through, something must be wrong with a junction.",
    why: [
      "In two ordinary pipes the amounts add. Here each current is J₀ times the sine of a phase, so it can also run backward. The flux through the loop sets how far the two phases lie apart.",
      "At half a flux quantum they lie half a turn apart. Whatever the first one is, sin δ, the second is −sin δ. Both junctions work as well as before, and the pairs only run around the loop.",
    ],
    fix: "Find the phase at each junction first. Take the two sines, and only then add.",
    always: "First the angle between the two ways, then the sum.",
  },
  {
    id: "tight-pair", habit: "picture", name: "Pictured a pair as a tiny molecule",
    thinking: "The word “pair” makes you see two small balls that hold on to each other, like the two atoms in a molecule of oxygen. For molecules that picture serves well.",
    why: [
      "In lead or tin the two electrons of a pair are about a hundred to a thousand nanometers apart. In between lie the middles of a million other pairs. Think of a crowded dance floor on which partners dance far apart, all to the same beat.",
      "And the pull between them is so weak that alone in empty space the two would not stay together at all. It works only because the states below are filled with other electrons.",
    ],
    fix: "Think of a pair as a shared state of two electrons that move in step, and not as a thing with a small size.",
    always: "A pair is wide and weak, and it needs the crowd around it.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a minus sign",
    thinking: "You had the right size, and one minus went missing. Here it hides easily: in the charge of the electron, in E = −(rate of change of A), and in v = (ħ × slope of θ − qA)/m.",
    why: [
      "Nature needs that minus. The current in the skin runs against A, so that its field works against the field from outside. With a plus the two would help each other, and the field inside would grow instead of dying away.",
      "It is the same with the kick. A coil that switches on pushes a positive charge against the way its own current runs.",
    ],
    fix: "Choose a direction for plus, and carry the sign of the charge and of A through every line.",
    always: "Write the sign of q and of A in front, every time.",
  },
];

/** Constants as the lesson uses them, for pairs: charge 2e and mass 2m. */
const H = 6.63e-34, Q = 3.2e-19, M = 1.82e-30, STEP = 2.07e-15, MU = 1.26e-6;
const METALS = ["lead", "tin", "aluminum", "niobium", "mercury", "indium"] as const;
/** A number below zero gets brackets in the middle of a sum. */
const inside = (n: number, digits = 3): string => (n < 0 ? `(${num(n, digits)})` : num(n, digits));
/** Brackets for a number with a power of ten that is divided by or squared. */
const low = (n: number, digits = 3): string => (num(n, digits).includes("×") ? `(${num(n, digits)})` : num(n, digits));
const squared = (n: number): string => (/[×⁻]/.test(num(n)) ? `(${num(n)})²` : `${num(n)}²`);
const degrees = (a: number): number => (a * Math.PI) / 180;
/** Sine and cosine of an angle in degrees, with a clean zero at 180° and 90°. */
const sine = (a: number): number => Math.round(Math.sin(degrees(a)) * 1e12) / 1e12, cosine = (a: number): number => sine(a + 90);
/** Numbers of flux quanta. Thirds are written as thirds, so that a sum such as 360° × 1⅓ comes out. */
const quanta = (n: number, digits = 3): string => {
  const whole = Math.floor(n + 1e-9), third = Math.round((n - whole) * 3);
  return third > 0 && Math.abs(n - whole - third / 3) < 1e-9 ? `${whole || ""}${third === 1 ? "⅓" : "⅔"}` : num(n, digits);
};
/** Draws again when a likely slip lands so near the right number that it would be taken for right. */
const fair = (idea: Idea): Idea => ({
  ...idea,
  make: (r, level) => {
    const made = idea.make(r, level), key = made?.right.value;
    if (!made?.typed || typeof key !== "number") return made;
    return made.wrong.some(({ value }) => { const off = Math.abs(Number(value) - key) / Math.abs(key); return off > 1e-9 && off < 0.032; }) ? null : made;
  },
});

const ideas: Idea[] = [
  {
    id: "pairs", name: "Pairs that share one state", concept: true,
    spot: "The question asks why electrons can share a state, what holds a pair together or breaks it, or what the crowd of pairs can do that single electrons cannot.",
    teach: [
      "Lay a coin on the table, heads up. The rule of the game: whenever two people trade places, the coin is turned over. One trade, and it shows tails. Now let two couples trade places. Both partners change, so the coin is turned over twice, and it shows heads again. Read heads as plus and tails as minus, and you have it: trading two fermions brings a minus, trading two pairs brings a plus. Only the number counts, even or odd.",
      "What trades with a plus is a boson, and bosons like company. The more of them there are in a state, the more likely the next one joins. So in the cold nearly all pairs end up in one and the same state. The rule for single electrons is not broken by this. It still holds for each of them.",
      "What makes the pair? One electron runs by and pulls the heavy atoms a little toward its path. They are slow. When they have moved, it is long gone, and the next electron finds a spot that is a little more positive. The pull is so weak that it works only in the cold, and only because the states below are already full.",
      "Once all pairs are in one state, no flaw can take the motion away from one of them alone. It would have to break the pair, or change the motion of all of them at once. That is why nothing slows the current.",
    ],
    see: {
      demo: { plot: "crowd" },
      guess: "Five particles are in a state already. How much more likely is the next one to join than if the state did not matter? Guess for bosons and for electrons, then read it off at 5 and at 20.",
      saw: "With 5 there, a boson is 6 times as likely to join, and with 20 it is 21 times. For an electron the answer is: not at all. A pair stands on the side of the bosons. In cold lead billions of billions of pairs are in the state already, so nearly every other pair is drawn in.",
    },
    plan: [
      "Count the fermions in the thing: an even number acts as a boson, an odd one as a fermion.",
      "Ask what could break the pair: warmth, a lump of energy that is large enough, or a strong field.",
      "Ask whether the crowd can lose motion one by one. In a metal with single electrons it can. In the shared state it cannot.",
    ],
    say: {
      ask: "Two electrons can never be in the same state. So how can billions of them share one in cold lead?",
      points: ["The electrons form pairs", "Trading two pairs trades two electrons at once: minus times minus is plus", "So pairs act like bosons, and bosons crowd into one state", "The rule for the single electrons still holds"],
      model: "They do it in pairs. If two electrons trade places, the amplitude turns its sign, and that is why they exclude each other. If two pairs trade places, two electrons are traded, and the sign turns twice, so nothing changes. That makes a pair act like a boson. Bosons gather in one state, the more the better. The electrons inside keep their old rule all the time.",
    },
    step: "All in one state",
    before: { lesson: "identical-particles", what: "why some particles exclude each other and others like to be together" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, parts, n] = r.pick([["A helium-4 atom", "2 protons, 2 neutrons and 2 electrons", 6], ["A helium-3 atom", "2 protons, 1 neutron and 2 electrons", 5], ["A lithium-7 atom", "3 protons, 4 neutrons and 3 electrons", 10], ["A lithium-6 atom", "3 protons, 3 neutrons and 3 electrons", 9], ["An ordinary hydrogen atom", "1 proton and 1 electron", 2], ["An atom of heavy hydrogen", "1 proton, 1 neutron and 1 electron", 3], ["A sodium-23 atom", "11 protons, 12 neutrons and 11 electrons", 34], ["A nucleus of heavy hydrogen", "1 proton and 1 neutron", 2], ["A nucleus of helium-3", "2 protons and 1 neutron", 3], ["A rubidium-87 atom", "37 protons, 50 neutrons and 37 electrons", 124]] as const), even = n % 2 === 0;
          return {
            question: `${thing} is made of ${parts}. All of these are fermions. Can many such things, all alike, gather in one and the same state?`,
            right: [even ? `Yes, because ${n} is even` : `No, because ${n} is odd`, `Trading two of them means ${n} trades of fermions. Each brings a minus sign, and ${n} minus signs make a ${even ? "plus" : "minus"}.`],
            wrong: [[even ? "No, because they are made of fermions" : "Yes, because so many parts together always act as a boson", even ? "What counts is the sign when two whole things trade places. An even number of minus signs makes a plus." : "It is not the number of parts that counts but whether it is even. Here one minus sign is left over.", "rule-for-one"], [even ? "Only if the cold switches off the rule for fermions" : "Yes, if it is cold enough to switch off the rule for fermions", "The rule is never switched off. The question is only what it says for the whole thing.", "law-switched-off"]],
            solution: ["Let two of these things trade places. Then each part of the one trades with its twin in the other.", `That makes ${n} trades of fermions, and each brings a minus sign.`, `${n} minus signs make a ${even ? "plus, so the whole thing acts like a boson. Bosons can share a state." : "minus, so the whole thing acts like a fermion. Two of them can never share a state."}`],
            sense: "A pair of electrons is the simplest case: two trades, two minus signs, a plus.",
            because: even ? `Join the parts two by two. Every couple brings a plus, and with ${n} parts nothing is left over.` : `Join the parts two by two. Every couple brings a plus, but one part stays alone, and it brings its minus.`,
          };
        },
        (r) => {
          const metal = r.pick(METALS), who = r.pick(PEOPLE);
          return {
            question: `${who} asks: “Electrons exclude each other. So how can billions of them share one state in cold ${metal}?” What do you answer?`,
            right: ["They form pairs, and a pair acts like a boson", "Trading two pairs brings two minus signs, and those make a plus."],
            wrong: [["The cold switches the rule off", "The rule holds for each electron at every temperature. Otherwise the metal would collapse.", "law-switched-off"], ["They get rid of their charge, so nothing keeps them apart", "It is not the charge that makes electrons exclude each other. And they keep it: the pairs carry 2e.", "law-switched-off"]],
            solution: ["For single electrons the rule stands: no two in one state.", "In the cold they form pairs. If two pairs trade places, two electrons are traded, and the sign turns twice.", "So for pairs there is a plus, as for bosons, and bosons may share a state."],
            sense: "The same electrons still fill the levels of the metal two by two, as the rule wants.",
            because: "Light shows that a crowd in one state is possible when trading makes a plus. A laser is billions of photons in one state.",
          };
        },
        (r) => {
          const [metal, limit] = r.pick([["Lead", 7.2], ["Tin", 3.7], ["Mercury", 4.2], ["Niobium", 9.3], ["Indium", 3.4]] as const), up = r.pick([15, 20, 25]);
          return {
            question: `${metal} has no resistance below ${limit} degrees above absolute zero. A piece of it is warmed from 2 to ${up} degrees. What happens to the pairs?`,
            right: ["The warmth breaks them up, and single electrons are left", `It takes only one to three thousandths of an electronvolt to break a pair. At ${up} degrees the warmth hands out enough of that all the time.`],
            wrong: [["They stay together, but they bump into the atoms more often", "If the pairs were still there in their shared state, no bump could slow them. It is the pairs themselves that are gone.", "tight-pair"], ["They turn back into fermions because the rule is switched on again", "The rule was never off. The pairs come apart, and then it is felt by each electron.", "law-switched-off"]],
            solution: ["A pair is held together very weakly, by one to three thousandths of an electronvolt.", "The warmer the metal, the larger the lumps of energy that the shaking hands around.", `Above ${limit} degrees no pairs are left. Then every electron is on its own, and the resistance is back.`],
            sense: "Cool it again, and the pairs come back. Nothing in the metal has been damaged.",
            because: "Shine light with a little more than this energy on the cold metal, and it breaks pairs as well. It is the energy that matters.",
          };
        },
        (r) => {
          const metal = r.pick(["lead", "tin", "aluminum", "indium"]);
          return {
            question: `Think of one pair of electrons in cold ${metal}. What does it look like?`,
            right: ["Its two electrons are hundreds of atoms apart, with the middles of a million other pairs between them", "The pull is weak, so the shared wave of the two is wide. The pairs lie all through each other."],
            wrong: [["Two electrons that sit side by side, like the atoms in a small molecule", "To hold them so close would take a strong pull, and there is only a very weak one.", "tight-pair"], ["Two electrons that have become one new particle without a charge", "Both are still there, with their charge. A pair carries 2e.", "law-switched-off"]],
            solution: ["A small wave is strongly bent, and that costs energy of motion.", "The pull between the two is far too weak to pay for a small wave.", "So the pair is wide: about a hundred to a thousand nanometers in simple metals. An atom has room in 0.3."],
            sense: "Because the pairs overlap so much, they have to move in step.",
            because: "Breaking a pair costs only a thousandth of an electronvolt. For a real molecule of two atoms it is thousands of times more, and that goes with a small size.",
          };
        },
      ],
      2: [
        (r) => {
          const [metal, light, heavy] = r.pick([["mercury", 198, 204], ["tin", 116, 124], ["lead", 204, 208]] as const);
          return {
            question: `Two pieces of ${metal} differ only in their atoms: one is made of atoms with the mass ${light}, the other with ${heavy}. The heavier one needs a slightly lower temperature to become superconducting. What does that show?`,
            right: ["The motion of the atoms has a part in making the pairs", "The electrons are the same in both pieces. Only the atoms move more slowly in the heavier one."],
            wrong: [["Every pair holds on to an atom, and so it is heavier in that piece", "A pair is made of two electrons and nothing else. The atoms only carry the pull from one to the other.", "tight-pair"], ["The electrons in that piece have less charge, so they pull less", "An electron has the same charge everywhere. Only the nuclei differ, by a few neutrons.", "law-switched-off"]],
            solution: ["Atoms of one element with different masses have the same number of protons and electrons.", "So everything that has to do with charge is the same. The only difference is how fast the atoms can move.", "Yet the temperature is different. So pairs need the moving atoms: they are what carries the pull from one electron to the other."],
            sense: "The change is small, just as the change of mass is small.",
            because: "If the electrons attracted each other without any help, the atoms could be as heavy as they liked, and the temperature would be the same.",
          };
        },
        (r) => {
          const metal = r.pick(METALS), flaw = r.pick(["a missing atom", "a foreign atom", "the border between two grains of the metal", "a scratch on the surface"]);
          return {
            question: `A current runs in cold superconducting ${metal}. On its way it meets ${flaw}. In a warm metal such a flaw takes away some of the motion. Why not here?`,
            right: ["One pair cannot lose motion unless all of them do", "One flaw pushes at one spot. It cannot change the motion of billions of billions of pairs at once, and it has not the energy to break one."],
            wrong: [["The pairs are so small that they slip past the flaw", "They are the opposite of small: as wide as a hundred atoms and more. They feel the flaw, but cannot lose motion to it one by one.", "tight-pair"], ["In the cold the flaw no longer pushes on electrons", "It pushes as before. Just above the critical temperature the same flaw does cause resistance.", "law-switched-off"]],
            solution: ["In a warm metal each electron is on its own. A flaw can turn one of them aside, then the next, and the current wears down.", "In the shared state a pair that wants to leave the crowd must be broken, and that costs energy that the cold metal does not have.", "The other way would be that all pairs change their motion at once. No single flaw can do that."],
            sense: "Superconducting wire is even full of flaws on purpose. They hold the threads of the magnetic field fast.",
            because: "A current in a ring of such metal lasts for years, although every ring is full of flaws. So flaws cannot be what counts here.",
          };
        },
        (r) => {
          const metal = r.pick(METALS), who = r.pick(PEOPLE);
          return {
            question: `${who} says: “Two electrons in empty space push each other away. So two of them in ${metal} can never attract each other.” What is missing?`,
            right: ["The atoms, which pass on a pull from one to the other", "They are pulled toward the first electron, and later they attract the second one. They are slow. When they have moved, the first electron is far away, so its push is hardly felt any more."],
            wrong: [["The cold, which turns the push between charges into a pull", "The law for charges is the same at every temperature. The pull comes by a detour through the atoms.", "law-switched-off"], ["The magnetic pull, which joins charges that move side by side", "That pull is always weaker than their electric push. The help comes from the atoms.", "field-must-touch"]],
            solution: ["The first electron runs by and pulls the positive atoms a little toward its path.", "They are heavy and move late. When they have come together, the electron is long gone.", "The place is left a little more positive, and that attracts the second electron."],
            sense: "It is like two people on a soft mattress. The hollow that one of them makes lets the other one roll toward it.",
            because: "Metals with heavier atoms of the same kind become superconducting a bit later. That fits only if the atoms take part.",
          };
        },
        (r) => {
          const metal = r.pick(METALS), other = r.pick(["two electrons in an empty box", "two electrons between the stars", "two electrons in a glass tube without air"]);
          return {
            question: `The pull between two electrons in ${metal} is very weak. For ${other} such a weak pull would not make a pair. Why does it in the metal?`,
            right: ["The states below are filled, so pairing costs little", "The other electrons fill them, and the topmost ones run fast anyway. To make a pair they only mix in some empty states that lie just above them."],
            wrong: [["The metal presses the two electrons close together", "They are not close together at all. A pair is as wide as a hundred atoms and more.", "tight-pair"], ["In the metal the electrons have no charge", "They have it. It is even what pulls the atoms along.", "law-switched-off"]],
            solution: ["To stay together, two electrons need a wave that is not spread out without end. Such a wave is bent, and that costs energy of motion.", "For two electrons alone the weak pull cannot pay this price.", "In a metal the states are filled from below, two in each. The topmost electrons have their energy of motion already, paired or not. A little mixing with the states just above is nearly free."],
            sense: "So the pair is a matter for the whole crowd. It needs a sea of other electrons under it.",
            because: "Cooper's sum for two electrons on top of a filled sea gives a pair for any pull, however weak. Without the sea it gives none.",
          };
        },
      ],
      3: [
        (r) => {
          const [good, poor] = r.pick([["Copper", "lead"], ["Silver", "tin"], ["Gold", "lead"], ["Copper", "mercury"]] as const);
          return {
            question: `In a warm room ${good.toLowerCase()} conducts much better than ${poor}. Yet it is ${poor} that becomes superconducting, and ${good.toLowerCase()} does not. How does that fit together?`,
            right: ["The link to the atoms that hinders a current in the warmth makes pairs in the cold", `In ${good.toLowerCase()} electrons and atoms hardly notice each other. That is good for a warm wire and bad for making pairs.`],
            wrong: [["The best conductor ought to be first, so it must be a mistake in the measurement", "The two kinds of conducting have different reasons. One needs electrons that are left alone, the other needs pairs.", "resistance-is-all"], [`The electrons in ${good.toLowerCase()} are of another kind and do not follow the rule for fermions`, "Electrons are the same everywhere. What differs is how strongly the atoms answer to them.", "law-switched-off"]],
            solution: ["Resistance in the warmth comes from atoms that shake and throw electrons off their way. The more strongly the two act on each other, the more resistance.", "Pairs come from the same action: an electron pulls the atoms, and the atoms pull the next electron.", `So a strong link makes a poor wire in the warmth and good pairs in the cold. ${capital(poor)} has it, and ${good.toLowerCase()} has hardly any.`],
            sense: "The best superconductors are rather poor metals at room temperature. The ceramics with copper and oxygen hardly look like metals at all.",
            because: "Go through a list of elements: silver, copper and gold, the best three in the warmth, have never been seen to do it at normal pressure.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), first = r.chance(0.5);
          return {
            question: first
              ? "Liquid helium-4 flows without any friction below 2.2 degrees above absolute zero. With helium-3 it takes about a thousand times colder. The atoms push and pull each other almost alike. Why this difference?"
              : `${who} cools two bottles of helium. In helium-4 the atoms have 2 neutrons, in helium-3 only 1. The first flows without friction below 2.2 degrees, the second only below 0.0025 degrees. What must happen in the second one first?`,
            right: ["The atoms of helium-3 have to form pairs first", "Such an atom has 5 fermions in it, an odd number. Only two of them together act like a boson."],
            wrong: [["The atoms of helium-3 have to lose a neutron first", "Atoms do not lose neutrons in the cold. They pair up as they are.", "law-switched-off"], ["Helium-3 is lighter, so it shakes more at the same temperature", "That makes a small difference, and not one of a thousand times. What counts is even or odd.", "changes-evenly"]],
            solution: ["Count the fermions. Helium-4 has 2 + 2 + 2 = 6, an even number. Its atoms act like bosons and can share a state as they are.", "Helium-3 has 2 + 1 + 2 = 5, an odd number. Its atoms exclude each other like electrons.", "So they need pairs, just like electrons in a metal. The pull that makes these pairs is very weak, so it has to be extremely cold."],
            sense: "It is the same story as in lead, told with whole atoms instead of electrons.",
            because: "If it were only a matter of mass, the two temperatures would be in the ratio of about 3 to 4.",
          };
        },
        (r) => {
          const [metal, gap] = r.pick([["lead", 2.7], ["tin", 1.15], ["aluminum", 0.35], ["niobium", 3], ["mercury", 1.65]] as const), above = r.chance(0.5), quantum = round(gap * (above ? r.pick([1.3, 1.6, 2, 3]) : r.pick([0.3, 0.5, 0.7])), 2);
          return {
            question: `To break one pair in very cold ${metal} costs ${gap} thousandths of an electronvolt. You shine very weak radiation on it whose photons carry ${quantum === 1 ? "one thousandth" : `${num(quantum)} thousandths`} each. Are they swallowed by the pairs?`,
            right: [above ? "Yes, each photon has enough energy to break a pair" : "No, a photon has too little energy to break a pair", above ? `${num(quantum)} is more than ${gap}. The rest goes into the motion of the two electrons.` : `${num(quantum)} is less than ${gap}, and a pair cannot be broken a little.`],
            wrong: [[above ? "No, because nothing can disturb the shared state" : "Yes, two or three weak ones together break a pair", above ? "A flaw cannot, but a lump of energy that is large enough can break a pair." : "Two balls on a spring could be shaken loose bit by bit. A pair takes one whole lump or nothing, and in weak light the photons come one at a time.", above ? "rule-for-one" : "tight-pair"], [above ? "No, the cold keeps electrons from taking up energy" : "Yes, since the electrons in a metal take up energy of any size", above ? "Electrons take up energy at any temperature, if there is a state to go to." : "Single electrons in a warm metal do. Here they are in pairs, and there is a gap that must be jumped.", above ? "law-switched-off" : "rule-for-one"]],
            solution: [`A pair is either whole or broken. To break it costs ${gap} thousandths of an electronvolt.`, `One photon brings ${num(quantum)}.`, above ? "That is enough, so the photon can be swallowed, and a pair comes apart." : "That is not enough, so the photon finds nothing to do and is thrown back."],
            sense: "This is how the gap was measured: the cold metal begins to swallow radiation at a sharp color.",
            because: above ? "Just this happens in detectors for the faint radiation from space. Every broken pair is counted." : "Boxes of cold metal make use of it. Microwaves of low energy bounce around in them billions of times before they are lost.",
          };
        },
        (r) => {
          const [one, crowd] = r.pick([["one electron in an atom", "the pairs in a lump of lead"], ["one electron that flies through two slits", "the pairs in a superconducting wire"], ["one photon", "the pairs in a ring of tin"]] as const);
          return {
            question: `For ${one}, |ψ|² is only a chance. For ${crowd} it is a density that you could read off a meter. What makes the difference?`,
            right: ["So many pairs share one state that the chance becomes a real density", "The chance times the huge number of pairs is what is really there. It is as with coins: one toss tells you nothing, and of a billion tosses half are heads, almost exactly."],
            wrong: [["The laws for pairs are those of ordinary matter and no longer quantum mechanics", "It is the same law and the same ψ. Only the number has changed.", "law-switched-off"], ["Pairs are so large that you can see them", "Nobody sees a single pair. What you can measure is the whole crowd.", "tight-pair"]],
            solution: [`For ${one} you find it here or you do not. |ψ|² says how often.`, "Now put a huge number of things into the same state. Each has the same chance to be in a certain place.", "The number found there is the chance times the number of things, and it hardly varies. So |ψ|² becomes a real density, and the turning of its phase a real current."],
            sense: "With radio waves it is the same. The field that an antenna feels is the amplitude of a huge number of photons.",
            because: "For N tosses the luck of the draw grows only as √N. With 10²² pairs that is one part in a hundred billion.",
          };
        },
      ],
    }),
  },
  {
    id: "two-momenta", name: "What the phase says about the motion",
    spot: "The phase of the wave turns along a wire, or there is an A at the place of a charge, and you are asked for a velocity, a momentum or a current.",
    teach: [
      "Picture the wave as a rope with a stripe of paint that winds around it. How fast the stripe winds along the rope is the momentum of the wave, P. In a rope without any magnet near, a fine winding means fast motion: one full turn in the length L is a speed of h/(m L).",
      "A magnet nearby changes the rope, not the motion. The arrows of A wind the stripe a little by themselves, by qA/ħ for each meter. That part of the winding means no motion. So take it away before you read off the speed: m v = P − qA.",
      "It also works the other way around. Let a charge rest beside a coil, and switch the coil on in an instant. The stripe has no time to change. But now there is an A, and the empty winding that belongs to it is missing. So the charge must be moving, with m v = −qA. The old way says the same: while the coil is switched on, there is an electric field, and it gives this kick.",
    ],
    see: {
      demo: { plot: "coilpotential" },
      guess: "The coil has a radius of 2 cm. Go outside, to 4 cm from its axis. How strong is the magnetic field B there? And will A be gone out there as well?",
      saw: "B is zero everywhere outside. But at 4 cm A still has half of its largest value, and at 10 cm 20% of it. A charge that rests out there gets the kick −qA when the coil is switched on, though it never meets B. And it is this A that stands in P = m v + qA.",
    },
    plan: [
      "Which charge and mass? For pairs q = 2e and m = 1.82 × 10⁻³⁰ kg. For a single particle take its own.",
      "How fast does the phase turn along the way? N full turns in the length L give P = h N/L.",
      "Is there an A along the way? Take q A away from P.",
      "Divide by the mass. For a current go on with pairs per volume × charge × speed × cross section.",
    ],
    say: {
      ask: "What is the difference between the momentum that you feel and the momentum of the wave?",
      points: ["What you feel is mass times velocity", "The wave shows how fast its phase turns from place to place", "With a magnet near, they differ by q A", "Without A they are the same"],
      model: "What I feel when something hits me is its mass times its velocity. The momentum of the wave is how fast the phase turns along the way, times ħ. As long as no magnet is near, the two agree. With an A around, part of the turning comes from A and means no motion. So the velocity is the turning less qA, divided by the mass.",
    },
    step: "Side by side",
    before: { lesson: "vector-potential", what: "the arrows of A around a coil, and how they turn the phase of a charge" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const N = r.int(1, 12), mm = r.pick([0.2, 0.4, 0.5, 0.8, 1, 1.5, 2, 2.5, 3, 4, 5]), thing = r.pick(["thin superconducting wire", "thin strip of cold niobium", "thin thread of cold tin", "thin strip of cold aluminum"]), v = (H * N) / (M * mm * 1e-3);
        if (v > 12 || v < 0.05 || Math.abs(round(N / mm, 3) - N / mm) > 1e-9) return null;
        const turns = N === 1 ? "one full turn" : `${N} full turns`, back = r.chance(0.35), long = round(v, 2), one = (H / (M * long)) * 1000;
        if (back) return {
          question: `In ${an(thing)} the pairs drift at ${num(long)} m/s. No magnet is near. On how many millimeters of wire does the phase of the pairs make one full turn? (h = 6.63 × 10⁻³⁴, mass of a pair 1.82 × 10⁻³⁰ kg)`,
          right: { value: one, why: `One turn in the length L means m v = h/L. So L = 6.63 × 10⁻³⁴ / (1.82 × 10⁻³⁰ × ${num(long)}) = ${num(one / 1000)} m.` },
          wrong: [
            { value: 2 * one, why: "You used the mass of one electron. The wave belongs to pairs, and they have twice the mass.", mistake: "single-electrons", work: [`6.63 × 10⁻³⁴ / (9.1 × 10⁻³¹ × ${num(long)}) = ${num((2 * one) / 1000)} m`] },
            { value: one / (2 * Math.PI), why: "On this length the phase turns by one radian. A full turn is 2π radians.", mistake: "turn-or-radian", work: [`ħ / (m v) = ${num(one / 2000 / Math.PI)} m`] },
            { value: (H / M) * long * 1000, why: "You multiplied by the speed. But the faster the pairs go, the shorter is the way for one turn.", mistake: "upside-down", work: [`6.63 × 10⁻³⁴ × ${num(long)} / (1.82 × 10⁻³⁰) = ${num((H / M) * long)} m`] },
          ],
          typed: { unit: "mm", hint: "De Broglie's old rule: one full turn of the phase in the length L goes with m v = h/L." },
          solution: ["One full turn of the phase in the length L is a wavelength, and it goes with m v = h/L.", `So L = h/(m v) = 6.63 × 10⁻³⁴ / (1.82 × 10⁻³⁰ × ${num(long)}) = ${num(one / 1000)} m, or ${num(one)} mm.`],
          sense: "Electrons in an atom have wavelengths of a tenth of a nanometer. These pairs are so slow that you could see the length of their wave.",
          // Let the phase turn by m v / ħ for each meter, and see where it has gone around once.
          proof: () => solve((L) => (M * long * L * 1e-3) / (H / (2 * Math.PI)) - 2 * Math.PI, 0, 1e4),
        };
        return {
          question: `Along ${num(mm)} mm of ${an(thing)} the phase of the pairs makes ${turns}. No magnet is near. How fast do the pairs drift? (h = 6.63 × 10⁻³⁴, mass of a pair 1.82 × 10⁻³⁰ kg)`,
          right: { value: v, why: `${N === 1 ? "One turn" : `${N} turns`} in ${num(mm)} mm ${N === 1 ? "is" : "are"} ${num(N / mm)} in each millimeter. So m v = 6.63 × 10⁻³⁴ × ${num((N / mm) * 1000)}, and v = ${num(v)} m/s.` },
          wrong: [
            { value: 2 * v, why: "You used the mass of one electron. Here pairs move as one, with twice the mass.", mistake: "single-electrons", work: [`6.63 × 10⁻³⁴ × ${num((N / mm) * 1000)} / (9.1 × 10⁻³¹) = ${num(2 * v)}`] },
            { value: v / (2 * Math.PI), why: "ħ goes with radians. You counted full turns, and for those take h.", mistake: "turn-or-radian", work: [`1.05 × 10⁻³⁴ × ${num((N / mm) * 1000)} / (1.82 × 10⁻³⁰) = ${num(v / 2 / Math.PI)}`] },
            ...(N > 1 ? [{ value: v / N, why: `That is the speed for one turn in this length. There are ${N}.`, mistake: "stopped-early", work: [`6.63 × 10⁻³⁴ / (1.82 × 10⁻³⁰ × ${num(mm / 1000)}) = ${num(v / N)}`] }] : []),
            { value: ((H / M) * mm * 1000) / N, why: "You divided the length by the turns. What counts is the other way around: how many turns there are in each millimeter.", mistake: "upside-down", work: [`${num(mm)} / ${N} = ${num(mm / N)}, taken as turns in each millimeter`, `6.63 × 10⁻³⁴ × ${num((mm / N) * 1000)} / (1.82 × 10⁻³⁰) = ${num(((H / M) * mm * 1000) / N)}`] },
          ],
          typed: { unit: "m/s", hint: "How many full turns are there in one meter? Times h, that is the momentum. Then divide by the mass of a pair." },
          solution: [`Full turns for each meter: ${N} / ${low(mm / 1000)} = ${num((N / mm) * 1000)}.`, `No A is there, so the momentum of the wave is m v. For full turns it is h × turns for each meter: 6.63 × 10⁻³⁴ × ${num((N / mm) * 1000)} = ${num(M * v)} kg·m/s.`, `v = ${num(M * v)} / (1.82 × 10⁻³⁰) = ${num(v)} m/s.`],
          sense: `${v < 3 ? "A person walks at about 1.4 m/s. " : ""}The pairs are not fast. But there are billions of billions of them in each cubic millimeter.`,
          // Walk along the wire in small pieces, turn the phase by m v dx / ħ in each, and see which speed closes the turns.
          proof: () => solve((u) => { let angle = 0; for (let i = 0; i < 500; i++) angle += (M * u * (mm * 1e-3)) / 500 / (H / (2 * Math.PI)); return angle - 2 * Math.PI * N; }, 0, 100),
        };
      }
      const [who, q, m, sq, sm] = r.pick([["proton", 1.6e-19, 1.67e-27, "1.6 × 10⁻¹⁹", "1.67 × 10⁻²⁷"], ["electron", -1.6e-19, 9.11e-31, "−1.6 × 10⁻¹⁹", "9.11 × 10⁻³¹"], ["helium ion with one electron missing", 1.6e-19, 6.65e-27, "1.6 × 10⁻¹⁹", "6.65 × 10⁻²⁷"], ["sodium ion with one electron missing", 1.6e-19, 3.82e-26, "1.6 × 10⁻¹⁹", "3.82 × 10⁻²⁶"], ["chlorine ion with one electron too many", -1.6e-19, 5.89e-26, "−1.6 × 10⁻¹⁹", "5.89 × 10⁻²⁶"]] as const);
      if (level === 2) {
        const a = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8]), A = a * 1e-6, v = (-q * A) / m, kick = -q * A * 1e25, askWave = r.chance(0.3), wave = r.chance(0.5), units = (x: number) => (x === 0 ? "Zero" : `${num(x)} units of 10⁻²⁵ kg·m/s`);
        const start = `${capital(an(who))} (charge ${sq} C, mass ${sm} kg) rests outside a long coil, where the magnetic field is zero. The coil is switched on in an instant. After that A at its place is ${num(a)} × 10⁻⁶ tesla-meters.`;
        if (askWave) return {
          question: `${start} ${wave ? "Right after the switch, what is the momentum that belongs to the turning of its phase, P = (ħ/i) × slope?" : "Right after the switch, what is its mass times velocity, m v? Count the direction of A as plus."}`,
          right: wave
            ? { text: units(0), value: 0, why: "The wave had no time to change. Its phase was even before, so it is even now." }
            : { text: units(kick), value: kick, why: "P = m v + q A had no time to change and is still zero. So m v = −q A." },
          wrong: [
            wave
              ? { text: units(kick), value: kick, why: "That is m v, the kick that it got. The momentum of the wave is m v + q A, and the two parts cancel.", mistake: "one-momentum", work: [`m v = −q A = ${num(kick)} × 10⁻²⁵`] }
              : { text: units(0), value: 0, why: "Zero is the momentum of the wave, m v + q A. The particle itself got a kick while A was growing.", mistake: "one-momentum", work: ["The wave has not changed, so nothing moves."] },
            { text: units(-kick), value: -kick, why: wave ? "That is q A. It is one part of P. The other part is m v, and it is just as large the other way." : "That is q A. To make P zero, m v must be just as large the other way.", mistake: wave ? "stopped-early" : "lost-sign", work: [`q A = ${num(-kick)} × 10⁻²⁵`] },
          ],
          solution: ["Before the switch the particle was at rest and its phase was the same everywhere, so P was zero.", "How fast a wave changes depends on A and φ. Both are finite, and a finite rate for no time gives no change.", "So P is still zero. But the particle moves: 0 = m v + q A gives m v = −q A."],
          sense: wave ? "So a zero here does not mean that the particle rests. The two kinds of momentum have come apart." : "The momentum that you would feel is not zero, though the wave looks the same as before.",
          proof: () => { const b = moving({}, () => [(q * -A) / 1e-9 / m, 0], (s) => s.t > 0.99999e-9, 1e-12); return wave ? Math.round((m * b.vx + q * A) * 1e29) / 1e4 : m * b.vx * 1e25; },
        };
        return {
          question: `${start} How fast does it move right after that? Count the direction of A as plus.`,
          right: { value: v, why: `The kick is −q A, so v = −q A/m = ${num(v)} m/s.` },
          wrong: [
            { value: -v, why: q > 0 ? "The size is right. While A grows, the electric field points against it: E = −(rate of change of A)." : "The size is right. The electric field points against A, and the charge is below zero. Two minus signs make a plus.", mistake: "lost-sign", work: [`q A/m, without the minus${q < 0 ? " of the kick" : ""}: ${num(-v)} m/s`] },
            { value: 0, why: "The magnetic field is zero there, that is true. But while the coil is switched on, there is an electric field outside, and it pushes.", mistake: "field-must-touch", work: ["No field, no force, no motion."] },
            { value: v / 2, why: "You halved it, as for something that speeds up evenly over a distance. The kick is force times time, and all of it goes into the speed.", mistake: "rule-for-one", work: [`½ × ${inside(v)} = ${num(v / 2)}`] },
          ],
          typed: { unit: "m/s", hint: "The wave has no time to change, so P = m v + q A is still zero. Mind the sign of the charge." },
          solution: ["Before the switch P was zero, and the wave has no time to change. So P is still zero right after.", "P = m v + q A. If this is zero, then m v = −q A.", `v = −(${sq}) × ${num(a)} × 10⁻⁶ / (${sm}) = ${num(v)} m/s.`],
          sense: `The magnetic field never touched it. ${who === "electron" ? "Electrons are so light that a tiny A makes them very fast." : `An electron at the same place would get a kick of the same size, and be ${num(m / 9.11e-31, 2)} times as fast.`}`,
          // The old way: an electric field −A/Δt that lasts for Δt, followed in small steps.
          proof: () => moving({}, () => [(q * (-A / 1e-9)) / m, 0], (b) => b.t > 0.9995e-9, 1e-12).vx,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const B = r.pick([1, 2, 3, 4, 5]), a = r.pick([1, 2, 3]), d = a * r.pick([1.5, 2, 2.5, 3, 4, 5]), A = (B * 1e-3 * (a * 0.01) ** 2) / (2 * d * 0.01), v = (Math.abs(q) * A) / m;
        return {
          question: `A long coil has a radius of ${a} cm. ${capital(an(who))} (charge ${sq} C, mass ${sm} kg) rests ${num(d)} cm from its axis, outside. The coil is switched on in an instant and has then a field of ${B === 1 ? "one thousandth" : `${B} thousandths`} of a tesla inside and none outside. How fast is the particle right after that?`,
          right: { value: v, why: `A once around the circle makes the flux: A × 2π r = B × π a². So A = ${num(A)} T·m, and the size of v is |q| A/m = ${num(v)} m/s.` },
          wrong: [
            { value: 0, why: "Its place has no magnetic field, that is true. But A is there, and while it grows, there is an electric field that pushes.", mistake: "field-must-touch", work: ["No field outside, so no force."] },
            { value: v * (d / a) ** 2, why: "You took the circle around the particle for the area of the field. The flux goes only through the coil.", mistake: "rule-for-one", work: [`A = ${num(B * 1e-3)} × ${num(d / 100)} / 2 = ${num(A * (d / a) ** 2)}`, `v = ${num(v * (d / a) ** 2)} m/s`] },
            { value: 2 * Math.PI * v, why: "You shared the flux out over the distance r. But A goes all the way around the circle, and that way is 2π r long.", mistake: "turn-or-radian", work: [`A = ${num(B * 1e-3)} × π × ${num(a / 100)}² / ${num(d / 100)} = ${num(2 * Math.PI * A)}`, `v = ${num(2 * Math.PI * v)} m/s`] },
          ],
          typed: { unit: "m/s", hint: "First find A at the particle: A times the way around the circle is the flux in the coil. Then the kick is −q A." },
          solution: [`The sum of A around the circle through the particle is the flux in the coil: A × 2π r = B × π a².`, `So A = B a²/(2 r) = ${num(B * 1e-3)} × ${num(a / 100)}² / (2 × ${num(d / 100)}) = ${num(A)} T·m.`, "The wave has no time to change, so P = m v + q A stays zero, and the size of m v is |q| A.", `v = 1.6 × 10⁻¹⁹ × ${num(A)} / (${sm}) = ${num(v)} m/s.`],
          sense: `It never was in the magnetic field. ${v > 3e4 ? "And yet it is off at a great speed, as light as it is." : "An ion is heavy, so the kick does not make it very fast."}`,
          // Faraday: the flux grows in a nanosecond, and the voltage around the circle pushes the particle along.
          proof: () => { const flux = B * 1e-3 * Math.PI * (a * 0.01) ** 2, E = flux / 1e-9 / (2 * Math.PI * d * 0.01); return moving({}, () => [(Math.abs(q) * E) / m, 0], (b) => b.t > 0.9995e-9, 1e-12).vx; },
        };
      }
      if (kind === 1) {
        const N = r.int(1, 5), a = r.pick([-3, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 3]), wave = (H * N * 1000) / M, field = (Q * a * 1e-12) / M, v = wave - field;
        if (Math.abs(v) < 0.05 || Math.abs(wave / (2 * Math.PI) - field) < 0.1 * Math.abs(field)) return null;
        return {
          question: `In a thin superconducting wire the phase of the pairs makes ${N === 1 ? "one full turn" : `${N} full turns`} for each millimeter. A magnet is near, and along the wire A is ${num(a)} × 10⁻¹² tesla-meters. How fast do the pairs drift, with a sign? (h = 6.63 × 10⁻³⁴, q = 3.2 × 10⁻¹⁹ C, m = 1.82 × 10⁻³⁰ kg)`,
          right: { value: v, why: `The turning gives h × ${num(N * 1000)}/m = ${num(wave, 4)} m/s, and A takes q A/m = ${num(field, 4)} away: ${num(v, 4)} m/s.` },
          wrong: [
            { value: wave, why: "That would be right without the magnet. A part of the turning comes from A and means no motion.", mistake: "one-momentum", work: [`v = P/m = ${num(wave, 4)} m/s`] },
            { value: wave + field, why: "The part with A has to be taken away: m v = P − q A.", mistake: "lost-sign", work: [`${num(wave, 4)} ${plus(field, 4)} = ${num(wave + field, 4)}`] },
            { value: wave / (2 * Math.PI) - field, why: "ħ goes with radians. For full turns take h.", mistake: "turn-or-radian", work: [`${num(wave / 2 / Math.PI, 4)} ${plus(-field, 4)} = ${num(wave / 2 / Math.PI - field, 4)}`] },
            { value: -field, why: "That would be right if the phase were even. Here it turns, and that is motion too.", mistake: "stopped-early", work: [`−q A/m = ${num(-field, 4)}`] },
          ],
          typed: { unit: "m/s", hint: "v = (ħ × slope of θ − q A)/m. With full turns, ħ × slope of θ is h × turns for each meter." },
          solution: [`P = h × turns for each meter = 6.63 × 10⁻³⁴ × ${num(N * 1000)} = ${num(M * wave)} kg·m/s.`, `q A = 3.2 × 10⁻¹⁹ × ${inside(a)} × 10⁻¹² = ${num(Q * a * 1e-12)} kg·m/s.`, `m v = P − q A = ${num(M * v)} kg·m/s.`, `v = ${num(M * v)} / (1.82 × 10⁻³⁰) = ${num(v, 4)} m/s.`],
          sense: v < 0 ? "The pairs run against the way in which the phase turns. That is possible only because of A." : a > 0 ? "It is less than without the magnet, because a part of the turning belongs to A." : "It is more than without the magnet, because here A would turn the phase the other way, and the wave makes up for that too.",
          // Test speeds: for each one add up how far the phase turns along a millimeter, by motion and by A.
          proof: () => solve((u) => { let angle = 0; for (let i = 0; i < 200; i++) angle += ((M * u + Q * a * 1e-12) * (1e-3 / 200)) / (H / (2 * Math.PI)); return angle / (2 * Math.PI) - N; }, -50, 50),
        };
      }
      const N = r.int(1, 8), w = r.pick([50, 100, 200, 300, 500]), t = r.pick([10, 20, 30, 50]), dens = r.pick([1, 2, 3, 4, 5, 6]), v = (H * N * 1000) / M, I = dens * 1e28 * Q * v * w * t * 1e-18 * 1e6;
      if (I < 0.5 || I > 3000) return null;
      return {
        question: `A superconducting strip is ${w} nm wide and ${t} nm thick, with ${dens} × 10²⁸ pairs in a cubic meter. The phase makes ${N === 1 ? "one full turn" : `${N} full turns`} for each millimeter, and no magnet is near. How large is the current, in millionths of an ampere? (h = 6.63 × 10⁻³⁴, q = 3.2 × 10⁻¹⁹ C, m = 1.82 × 10⁻³⁰ kg)`,
        right: { value: I, why: `The pairs drift at ${num(v)} m/s. Pairs per volume × charge × speed × cross section = ${num(I)} × 10⁻⁶ A.` },
        wrong: [
          { value: I / 2, why: "Each pair carries two electrons, so its charge is 3.2 × 10⁻¹⁹ C.", mistake: "single-electrons", work: [`With 1.6 × 10⁻¹⁹ C: ${num(I / 2)}`] },
          { value: I / (2 * Math.PI), why: "The phase makes full turns, so take h and not ħ.", mistake: "turn-or-radian", work: [`v = ${num(v / 2 / Math.PI)} m/s`, `Current: ${num(I / 2 / Math.PI)}`] },
          { value: I / t, why: `You left out the thickness. The cross section is ${w} nm × ${t} nm.`, mistake: "stopped-early", work: [`With ${w} nm alone: ${num(I / t)}`] },
        ],
        typed: { unit: "millionths of an ampere", hint: "First the speed from the turning of the phase. Then count the charge that passes through the cross section in one second." },
        solution: [`Speed: v = h × ${num(N * 1000)} / m = 6.63 × 10⁻³⁴ × ${num(N * 1000)} / (1.82 × 10⁻³⁰) = ${num(v)} m/s.`, `Charge in a cubic meter: ${dens} × 10²⁸ × 3.2 × 10⁻¹⁹ = ${num(dens * 1e28 * Q)} C.`, `Cross section: ${w} × 10⁻⁹ × ${t} × 10⁻⁹ = ${num(w * t * 1e-18)} m².`, `In one second a piece of ${num(v)} m passes by: ${num(dens * 1e28 * Q)} × ${num(v)} × ${num(w * t * 1e-18)} = ${num(I / 1e6)} A.`],
        sense: `The strip is more than a thousand times thinner than a hair. For each square millimeter this would be ${num(I / 1e6 / (w * t * 1e-12), 2)} amperes. A copper wire takes about 10.`,
        // Count the pairs that cross in a millionth of a second.
        proof: () => { const passed = dens * 1e28 * (w * 1e-9) * (t * 1e-9) * (((2 * Math.PI * N * 1000 * (H / (2 * Math.PI))) / M) * 1e-6); return ((passed * Q) / 1e-6) * 1e6; },
      };
    },
  },
  {
    id: "skin", name: "How deep the field gets",
    spot: "A field reaches into a superconductor, and you are asked how much is left at a depth, at which depth so much is left, or how long λ is.",
    teach: [
      "Send light through a stack of gray glass plates. If the first plate lets 37 parts of a hundred through, the second lets 37 of a hundred of those through, and so on: 37, then 14, then 5, then 2. Never does a plate take away a fixed amount. Each one takes a share of what arrives.",
      "The field in a superconductor goes in like that. A layer with the thickness λ is one plate. The currents in it hold back a share of the field, and the next layer meets only what is left. So count how many λ fit into the depth, and multiply by 0.37 as many times. Written as a formula: e^(−x/λ).",
      "Why such a share each time? The current at each depth is set by A at that depth, and this current is what weakens the field. A weaker field drives a weaker current, which takes less away. That is the mark of a power of e.",
      "λ depends on how many pairs there are to carry the current. The number of pairs stands in 1/λ². With a quarter of the pairs the skin is twice as thick. That is why the field creeps in when the metal gets warm.",
    ],
    see: {
      demo: { plot: "fieldinside" },
      guess: "At 1 degree the field in lead falls to 37% within 39 nm. If you warm it to 6 degrees, close to the limit of 7.2, will that depth hardly change, or grow many times?",
      saw: "At 6 degrees it is only about 54 nm, though half of the pairs are gone by then. They stand in 1/λ², so the root makes the change small. It comes late: 67 nm at 6.5 degrees, 119 nm at 7, and at the limit the field fills the metal.",
    },
    plan: [
      "How many times does λ fit into the depth? That is x/λ.",
      "Share that is left: e^(−x/λ), or 0.37 as many times.",
      "If the depth is asked: x = λ × ln(1/share).",
      "If λ has to be found first: 1/λ² = μ₀ρq²/m, with ρ in pairs, and mind the root.",
    ],
    say: {
      ask: "Why does the field in a superconductor never quite reach zero, though it is pushed out?",
      points: ["The current at each depth holds back a share of the field, not a fixed amount", "What is left drives a weaker current", "So each λ leaves 37% of what came in", "After a few λ it is too small to matter"],
      model: "The field is held back by currents in the skin, and these currents are set by A itself. Where A is weaker, the current is weaker too, and it holds back less. So each layer takes away the same share of what arrives. After one λ 37% is left, after three 5%, after ten a few parts in a hundred thousand. It is never exactly zero, but deep inside nobody could measure it.",
    },
    step: "How thick is the skin?",
    before: { lesson: "transients", what: "things that fade by the same share in each stretch, and the number e" },
    make: (r, level): Made | null => {
      const [metal, lam, limit] = r.pick([["lead", 39, 70], ["tin", 51, 25], ["aluminum", 50, 9], ["niobium", 39, 150], ["indium", 64, 25]] as const), few = [0.5, 1, 1.5, 2, 2.5, 3, 4];
      if (level === 1) {
        const n = r.pick(few), x = lam * n, share = Math.exp(-n), B = r.chance(0.5) ? r.pick([5, 8, 10, 15, 20, 25, 30, 40, 50, 60, 80, 100, 120].filter((b) => b <= limit)) : 0, whole = B || 100, unit = B ? "mT" : "%";
        return {
          question: B ? `A thick piece of very cold ${metal} lies in a magnetic field of ${B} millitesla. In ${metal} λ is ${lam} nm. How strong is the field ${num(x)} nm below the surface, in millitesla?` : `In very cold ${metal} λ is ${lam} nm. What share of the outside field is left ${num(x)} nm below the surface, in percent?`,
          right: { value: whole * share, why: `${num(x)} nm is ${num(n)} times λ, and e^(−${num(n)}) = ${num(share)}. So ${num(whole * share)}${B ? " mT" : "%"} is left.` },
          wrong: [
            ...(n > 1 ? [{ value: whole / n, why: `You divided by ${num(n)}. But each λ leaves the same share of what reaches it, so the shares multiply.`, mistake: "changes-evenly", work: [`${whole} / ${num(n)} = ${num(whole / n)}`] }] : []),
            ...(n < 1 ? [{ value: whole * (1 - n), why: "You let the field go down evenly, to zero at the depth λ. It falls by the same share, not by the same amount.", mistake: "changes-evenly", work: [`${whole} × (1 − ${num(n)}) = ${num(whole * (1 - n))}`] }] : []),
            { value: whole * (1 - share), why: "That is what has been held back. The question is what is left.", mistake: "stopped-early", work: [`${whole} × (1 − ${num(share)}) = ${num(whole * (1 - share))}`] },
            { value: whole * Math.exp(-1 / n), why: "You divided λ by the depth. It has to be the other way around: deeper means more λ, and less field.", mistake: "upside-down", work: [`e^(−${lam}/${num(x)}) = ${num(Math.exp(-1 / n))}`, `${whole} × ${num(Math.exp(-1 / n))} = ${num(whole * Math.exp(-1 / n))}`] },
            { value: whole * Math.exp(-1), why: `That is what is left at the depth λ, ${lam} nm. The question is about ${num(x)} nm.`, mistake: "stopped-early", work: [`${whole} × 0.368 = ${num(whole * Math.exp(-1))}`] },
          ],
          typed: { unit, hint: `How many times does λ fit into ${num(x)} nm? Then use e^(−x/λ).` },
          solution: [`Count the λ: ${num(x)} / ${lam} = ${num(n)}.`, `In each λ the field falls to 37% of what it was. For ${num(n)} of them that is e^(−${num(n)}) = ${num(share)}.`, `${whole} × ${num(share)} = ${num(whole * share)}, in ${B ? "millitesla" : "percent"}.`],
          sense: n < 1 ? "Less than one λ deep, more than 37% must be left." : n === 1 ? "Just one λ deep: the famous 37%." : "More than one λ deep, less than 37% must be left.",
          // Go in through a thousand thin layers. Each holds back its small share.
          proof: () => { let left = whole; const steps = 20000; for (let i = 0; i < steps; i++) left *= 1 - n / steps; return left; },
        };
      }
      if (level === 2) {
        const p = r.pick([60, 50, 40, 30, 25, 20, 10, 5, 2, 1, 0.5, 0.1]), n = Math.log(100 / p), find = r.chance(0.45);
        if (find) {
          const [thing, sizes] = r.pick([["a new alloy", [80, 100, 120, 150, 200]], ["a ceramic with copper and oxygen", [130, 150, 180, 200]], ["a thin layer of niobium nitride", [200, 250, 300, 400]], ["an unknown superconductor", [40, 60, 80, 120, 250]], ["a mixture of niobium and titanium", [240, 270, 300]]] as const), x = round(r.pick(sizes) * n, 2), l = x / n;
          return {
            question: `In ${thing} the field at a depth of ${num(x)} nm has fallen to ${num(p)}% of what it is outside. How long is λ, in nanometers?`,
            right: { value: l, why: `ln(100/${num(p)}) = ${num(n)}, so ${num(x)} nm are ${num(n)} times λ, and λ = ${num(l)} nm.` },
            wrong: [
              { value: x * n, why: "You multiplied. But λ has to fit several times into this depth, or part of it, so divide.", mistake: "upside-down", work: [`${num(x)} × ${num(n)} = ${num(x * n)}`] },
              { value: (x * p) / 100, why: `You took ${num(p)}% of the depth. But the field does not fall evenly. The power of e has to be undone first.`, mistake: "changes-evenly", work: [`${num(x)} × ${num(p / 100)} = ${num((x * p) / 100)}`] },
              { value: x / 0.3679, why: "You divided by 0.37, as if the field had fallen by the share of just one λ.", mistake: "stopped-early", work: [`${num(x)} / 0.368 = ${num(x / 0.3679)}`] },
              { value: x / (100 / p), why: "You divided by the factor itself. Count how many times e fits into it as a power.", mistake: "changes-evenly", work: [`${num(x)} / ${num(100 / p)} = ${num((x * p) / 100)}`] },
            ],
            typed: { unit: "nm", hint: "Which power of e gives this share? It says how many times λ fits into the depth." },
            solution: [`The share that is left is e^(−x/λ) = ${num(p / 100)}.`, `Undo the power: x/λ = ln(1/${num(p / 100)}) = ${num(n)}.`, `So λ = ${num(x)} / ${num(n)} = ${num(l)} nm.`],
            sense: `At one λ 37% would be left. Here it is ${num(p)}%, so λ must be ${p > 37 ? "more" : "less"} than ${num(x)} nm.`,
            proof: () => solve((L) => { let left = 1; for (let i = 0; i < 5000; i++) left *= 1 - x / L / 5000; return left - p / 100; }, x / 50, x * 20),
          };
        }
        const x = lam * n;
        return {
          question: `In very cold ${metal} λ is ${lam} nm. At what depth has the field fallen to ${num(p)}% of what it is outside, in nanometers?`,
          right: { value: x, why: `e^(−x/λ) = ${num(p / 100)} gives x/λ = ln(${num(100 / p)}) = ${num(n)}, and ${num(n)} × ${lam} nm = ${num(x)} nm.` },
          wrong: [
            { value: n, why: `${num(n)} is how many times λ fits into this depth. Multiply by ${lam} nm.`, mistake: "stopped-early", work: [`ln(${num(100 / p)}) = ${num(n)}`] },
            { value: lam * (1 - p / 100), why: "You let the field fall evenly, to zero at the depth λ. At λ 37% is still left.", mistake: "changes-evenly", work: [`${lam} × (1 − ${num(p / 100)}) = ${num(lam * (1 - p / 100))}`] },
            { value: (lam * 100) / p, why: `You took ${num(100 / p)} times the depth for ${num(100 / p)} times less field. The field falls much faster than that.`, mistake: "changes-evenly", work: [`${lam} × ${num(100 / p)} = ${num((lam * 100) / p)}`] },
            { value: lam / n, why: "You divided λ by the count. If λ fits so many times into the depth, multiply.", mistake: "upside-down", work: [`${lam} / ${num(n)} = ${num(lam / n)}`] },
          ],
          typed: { unit: "nm", hint: "Which power of e gives this share? ln undoes it." },
          solution: [`The share that is left is e^(−x/λ) = ${num(p / 100)}.`, `Undo the power: x/λ = ln(1/${num(p / 100)}) = ${num(n)}.`, `So x = ${num(n)} × ${lam} nm = ${num(x)} nm.`],
          sense: `That is about ${num(x / 0.3, 1)} atoms deep. ${p <= 10 ? "To get rid of nearly all of the field takes only a very thin layer." : "The field really is a matter of the skin."}`,
          // March in, nanometer by nanometer and finer, until so much is left.
          proof: () => { let left = 1, at = 0; const dx = lam / 20000; while (left > p / 100) { left *= 1 - dx / lam; at += dx; } return at; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const dens = r.pick([0.5, 0.8, 1, 1.5, 2, 2.5, 3, 4, 5, 6.6, 8, 9]), k = (MU * dens * 1e28 * Q * Q) / M, l = 1e9 / Math.sqrt(k), thing = r.pick(["A cold metal", "An alloy", "A thin layer of metal", "A new material"]);
        return {
          question: `${thing} has ${num(dens)} × 10²⁸ pairs in a cubic meter. How thick is the skin that lets the field in, that is, how long is λ, in nanometers? (μ₀ = 1.26 × 10⁻⁶, q = 3.2 × 10⁻¹⁹ C, m = 1.82 × 10⁻³⁰ kg, and take the pairs as free.)`,
          right: { value: l, why: `1/λ² = μ₀ρq²/m = ${num(k)}. Turn it over and take the root: λ = ${num(l / 1e9)} m.` },
          wrong: [
            { value: l * Math.SQRT2, why: "You put in the charge and the mass of a single electron, but counted pairs.", mistake: "single-electrons", work: [`With 1.6 × 10⁻¹⁹ C and 9.1 × 10⁻³¹ kg: ${num(l * Math.SQRT2)} nm`] },
            { value: 2 * l, why: "You put in the mass of a pair, but the charge of one electron. A pair carries both charges.", mistake: "single-electrons", work: [`With 1.6 × 10⁻¹⁹ C: ${num(2 * l)} nm`] },
            { value: 2 * Math.PI * l, why: "λ here is the depth where 37% is left. It is no wavelength, and no 2π belongs to it.", mistake: "turn-or-radian", work: [`2π × ${num(l)} = ${num(2 * Math.PI * l)}`] },
          ],
          typed: { unit: "nm", hint: "1/λ² = μ₀ρq²/m. Work it out, turn it over, take the root." },
          solution: [`1/λ² = μ₀ρq²/m = 1.26 × 10⁻⁶ × ${num(dens)} × 10²⁸ × (3.2 × 10⁻¹⁹)² / (1.82 × 10⁻³⁰).`, `That is ${num(k)}, in 1/m².`, `λ² = ${num(1 / k)} m², and λ = ${num(l / 1e9)} m, or ${num(l)} nm.`],
          sense: "It comes out in the tens of nanometers. In real metals it is two or three times more, because electrons in a crystal are not quite free.",
          // Draw the curve from its law: slope of the slope = k × A. Try starts until it neither runs off up nor down, then read off 37%.
          proof: () => {
            const kn = k * 1e-18, run = (s: number, stop: (y: number, x: number) => boolean) => moving({ y: 1, vy: s }, (b) => [0, kn * b.y], (b) => stop(b.y, b.t), 0.05), far = 450 / Math.sqrt(dens);
            const start = solve((s) => run(-s, (y, x) => y < -0.5 || y > 1.5 || x > far).y > 0 ? -1 : 1, 0.001, 1);
            return run(-start, (y) => y < Math.exp(-1)).t;
          },
        };
      }
      if (kind === 1) {
        const f = r.pick([4, 9, 16, 2.25, 6.25]), root = Math.sqrt(f), n = r.pick([1, 2, 3, 4]), x = lam * n, new_ = lam * root, value = 100 * Math.exp(-x / new_);
        return {
          question: `In very cold ${metal} λ is ${lam} nm. You warm it until only ${f === 4 ? "a quarter" : f === 9 ? "a ninth" : f === 16 ? "one sixteenth" : `${num(100 / f)}%`} of the pairs are left. What share of the outside field is now found ${num(x)} nm below the surface, in percent?`,
          right: { value, why: `The number of pairs stands in 1/λ², so λ is √${num(f)} = ${num(root)} times as long, ${num(new_)} nm. And e^(−${num(x)}/${num(new_)}) = ${num(value / 100)}.` },
          wrong: [
            { value: 100 * Math.exp(-n / f), why: `You made λ ${num(f)} times as long. The number of pairs stands in 1/λ², so there is a root.`, mistake: "changes-evenly", work: [`λ = ${num(lam * f)} nm`, `e^(−${num(x)}/${num(lam * f)}) = ${num(Math.exp(-n / f))}`] },
            { value: 100 * Math.exp(-n), why: "That is the share for the cold metal. With fewer pairs the field gets in deeper.", mistake: "stopped-early", work: [`e^(−${n}) = ${num(Math.exp(-n))}`] },
            { value: 100 * Math.exp(-n * root), why: "You made λ shorter. Fewer pairs carry less current, so the field is held back less.", mistake: "upside-down", work: [`λ = ${num(lam / root)} nm`, `e^(−${num(n * root)}) = ${num(Math.exp(-n * root))}`] },
          ],
          typed: { unit: "%", hint: "First the new λ: the number of pairs stands in 1/λ². Then the share that is left at this depth." },
          solution: [`The number of pairs stands in 1/λ². With ${num(f)} times fewer pairs, λ² is ${num(f)} times as large.`, `So λ is √${num(f)} = ${num(root)} times as long: ${num(new_)} nm.`, `The depth is ${num(x)} nm, and ${num(x)} / ${num(new_)} = ${num(n / root)}. So many of this new λ fit in.`, `e^(−${num(n / root)}) = ${num(value / 100)}, or ${num(value)}%.`],
          sense: `In the cold only ${num(100 * Math.exp(-n))}% got there. Warm metal lets the field in deeper, as in the graph of the lesson.`,
          // Layer by layer, with a current in each layer that has f times fewer carriers. The share held back is set so that the bending comes out right.
          proof: () => { const bend = 1 / (lam * lam * f), dx = x / 40000; let left = 1; const rate = solve((s) => s * s - bend, 0, 1); for (let i = 0; i < 40000; i++) left *= 1 - rate * dx; return 100 * left; },
        };
      }
      const u = r.pick([0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3]), d = 2 * u * lam, value = 100 / Math.cosh(u);
      return {
        question: `A flat sheet of very cold ${metal} is ${num(d)} nm thick, and the same magnetic field lies along both of its sides. In ${metal} λ is ${lam} nm. What share of the outside field is left in the middle of the sheet, in percent? (The field gets in from both sides.)`,
        right: { value, why: `The middle is ${num(d / 2)} nm, or ${num(u)} λ, from each side. The curve that fits both sides alike is made of e^(x/λ) and e^(−x/λ), and in the middle 2/(e^${num(u)} + e^(−${num(u)})) = ${num(value / 100)} is left.` },
        wrong: [
          { value: 100 * Math.exp(-u), why: "That is right for a thick piece with one side. Here the field comes in from the other side as well.", mistake: "rule-for-one", work: [`e^(−${num(u)}) = ${num(Math.exp(-u))}`] },
          ...(200 * Math.exp(-u) < 100 ? [{ value: 200 * Math.exp(-u), why: "You added the skins of two thick pieces. But then the field at each surface would come out larger than it is outside, because the other skin still reaches there.", mistake: "rule-for-one", work: [`2 × e^(−${num(u)}) = ${num(2 * Math.exp(-u))}`] }] : []),
          { value: 100 * Math.exp(-2 * u), why: `You used the whole thickness. The middle is only ${num(d / 2)} nm from the nearest side.`, mistake: "rule-for-one", work: [`e^(−${num(2 * u)}) = ${num(Math.exp(-2 * u))}`] },
        ],
        typed: { unit: "%", hint: "The field in the sheet bends as B/λ² and is the same on both sides of the middle. Try C × (e^(x/λ) + e^(−x/λ)), with x counted from the middle." },
        solution: [
          "Inside, the slope of the slope of B is B/λ². Both e^(x/λ) and e^(−x/λ) do that, and any sum of them.",
          "Count x from the middle. The two sides are alike, so both parts come in with the same strength: B = C × (e^(x/λ) + e^(−x/λ)).",
          `At the surface x is ${num(d / 2)} nm, or ${num(u)} λ. There B is the outside field: C × (${num(Math.exp(u))} + ${num(Math.exp(-u))}) = 1, so C = ${num(1 / (2 * Math.cosh(u)))}.`,
          `In the middle x = 0 and both parts are 1: B = 2 C = ${num(value / 100)}, or ${num(value)}%.`,
        ],
        sense: u < 1 ? "The sheet is hardly thicker than λ, so most of the field gets through. Thin sheets stay superconducting in much stronger fields for this reason." : "Two skins meet in the middle, so there is more than below one surface alone.",
        // Draw the curve out from the middle, starting flat, and compare with the edge.
        proof: () => 100 / moving({ y: 1 }, (b) => [0, b.y / (lam * lam)], (b) => b.t > u * lam - lam / 4000, lam / 2000).y,
      };
    },
  },
  {
    id: "no-push", name: "A current without a push", concept: true,
    spot: "A current runs in a superconductor and you are asked about its voltage, or a field is there and you are asked whether it stays, goes out or comes in.",
    teach: [
      "Think of a skater on perfect ice. While she glides at a steady speed, nobody pushes her. Push her, and she does not glide steadily, she gets faster and faster. It is the same with the pairs. A steady current goes with no voltage. A steady voltage would make the current grow without end.",
      "Now bring in a magnet. In any metal a changing flux makes currents that work against the change. In copper they die in a moment. In a metal with zero resistance they would last, so every change would be held off for good. Such a metal would keep whatever field it had when its resistance vanished: none, if there was none, and all of it, if it was cooled in a field.",
      "Real superconductors do one thing more. In them the current is tied to A itself, not to a change. So in a steady field the skin carries a current that keeps the field out, whatever happened before. Cooled first or put into the field first, the end is the same: no field inside.",
      "That costs energy, B²/(2μ₀) for each cubic meter. If the field is too strong, the metal gives up its pairs, or lets the field in through thin threads.",
    ],
    see: {
      demo: { plot: "fieldinside" },
      guess: "Think of this lead as sitting in a steady field while you cool it. Nothing outside changes. Zero resistance alone would leave the field inside just as it is. Set 7.1 degrees and look 200 nm deep, then cool to 1 degree. What will the field there do?",
      saw: "At 7.1 degrees about 30% of the field still reaches 200 nm deep. At 1 degree it is less than 1%. Nobody touched the magnet, and yet the field has gone out. More and more pairs join the shared wave, and their current in the skin holds the field off.",
    },
    plan: [
      "Does anything hold the current back? If not, a steady current needs no voltage.",
      "Does the field change, or does it stand still? Zero resistance answers only to a change.",
      "Is it a real superconductor? Then the shared wave drives a current in the skin that keeps the field out, however it came there.",
      "Is there a hole? Then the field in the hole is held by the current around it, and it can stay when the magnet is taken away.",
    ],
    say: {
      ask: "Is a superconductor just a metal with no resistance at all?",
      points: ["Zero resistance would only hold off every change of the field", "A field that is there before cooling would stay inside", "A real superconductor pushes it out", "That comes from the shared wave, whose current follows A"],
      model: "It is more than that. A metal that had only zero resistance would keep the field in it just as it was, because every change would start a current that never dies. If I cooled it in a field, the field would stay. But lead throws the field out when it is cooled. Nothing changed that could have started that current. It comes from the shared wave of the pairs, which answers to A itself.",
    },
    step: "Floating",
    before: { lesson: "induction", what: "how a changing flux makes a current that works against the change" },
    make: fromCases({
      1: [
        (r) => {
          const metal = r.pick(METALS), amps = r.pick([2, 5, 10, 50, 100]), shape = r.pick(["a straight wire of even thickness", "a long ribbon of even thickness", "a coil of even wire"]);
          return {
            question: `A steady current of ${amps} amperes runs through ${shape} made of superconducting ${metal}. A voltmeter touches it at two places. What does it show?`,
            right: ["Zero", "Nothing holds the pairs back, so nothing has to push them. The energy of a pair is the same at both places."],
            wrong: [["A small voltage, since something must keep the current going", "In copper that is so. Here a current goes on by itself, like a skater on perfect ice.", "needs-a-push"], [`More than with ${amps === 2 ? 1 : amps / 2} ${amps === 2 ? "ampere" : "amperes"}, because voltage grows with current`, "That is Ohm's law, and it is about electrons that keep losing their motion. Here none is lost.", "needs-a-push"]],
            solution: ["The current is steady, so the pairs neither speed up nor slow down between the two places.", "A voltage would mean an electric field along the wire, and that would make the pairs faster and faster.", "They are not getting faster. So there is no voltage."],
            sense: "That is what “no resistance” means on a meter: a current, and zero volts.",
            because: "If there were a voltage, voltage times current would come out as heat. The metal would warm up and lose its pairs, and that is not what one sees.",
          };
        },
        (r) => {
          const metal = r.pick(METALS), months = r.pick(["three months", "half a year", "a year", "two years"]);
          return {
            question: `A current was started in a ring of cold ${metal}, and the battery was taken away. ${capital(months)} later you want to know if it still runs, without touching the ring. What do you do?`,
            right: ["Hold a compass near the ring", "A current has a magnetic field. If the needle turns as strongly as on the first day, the current is as strong as on the first day."],
            wrong: [["Nothing is needed. Without a battery it has long stopped", "In copper it would stop in a fraction of a second. Here nothing takes the motion away.", "needs-a-push"], ["Feel whether the ring is warm", "Heat comes from resistance, and there is none. A ring that carries a current stays as cold as one that does not.", "needs-a-push"]],
            solution: ["Without resistance the current does not turn into heat, so it goes on without a battery.", "A current always has a magnetic field around it.", "A compass, or a finer meter for the field, shows it from outside. If the field has not changed, the current has not changed."],
            sense: "Just this was done. From the best measurements such a current would last for more than 100,000 years.",
            because: "The ring holds a whole number of flux steps. A current that got a little weaker would need a number in between, and there is none.",
          };
        },
        (r) => {
          const metal = r.pick(["lead", "tin", "mercury", "indium"]), who = r.pick(PEOPLE);
          return {
            question: `${who} puts a solid lump of ${metal} into a steady magnetic field, not too strong, and then cools it until it is superconducting. What happens to the field in the lump?`,
            right: ["It is pushed out, all but a thin skin", "The shared wave drives a current in the skin, and its field cancels the outside field in the inside."],
            wrong: [["It stays as it is, because nothing about the field was changed", "A metal with nothing but zero resistance would do that. Real superconductors push the field out.", "resistance-is-all"], ["It gets stronger, because the current runs so easily now", "The current in the skin runs the other way. Its field works against the one from outside.", "lost-sign"]],
            solution: ["Before cooling, the field goes through the lump almost as if it were not there.", "When the pairs share one wave, a current flows in the skin, set by A itself.", "Its field is against the outside field. Inside the two cancel, and only a skin of some tens of nanometers still has a field."],
            sense: "The field lines have to go around the lump, and they push on it. That is why a magnet floats above it.",
            because: "The lump would need a reason to end up differently from one that was cooled first. For the same metal, cold and field the state is always the same one.",
          };
        },
        (r) => {
          const [ring, cold] = r.pick([["copper", "lead"], ["silver", "tin"], ["aluminum at room temperature", "very cold aluminum"], ["gold", "niobium"]] as const);
          return {
            question: `In a ring of ${ring} and in a ring of ${cold}, which is superconducting, the same current is started. Then both are left alone, without a battery. What do you find one hour later?`,
            right: [`The first ring has no current any more, the second has the same as before`, "In the first one the electrons lose their motion to flaws and shaking atoms. In the second the pairs cannot lose it one by one."],
            wrong: [["Neither has a current, because no battery drives it", "A battery only makes up for what is lost. In the superconductor nothing is lost.", "needs-a-push"], ["Neither has the current it had: in the first it is gone, and in the second about half of it is left", "Every current that you know fades without a battery. This one has nothing to fade by, neither in an hour nor in a year.", "needs-a-push"]],
            solution: ["Ask what takes the motion away.", "In an ordinary metal each electron bumps into flaws and shaking atoms. Its motion turns into heat, and the current is gone at once.", "In a superconductor the pairs move as one. No single bump can slow all of them, so the current stays."],
            sense: "The first ring gets a tiny bit warmer in that moment. The second one stays as cold as it was.",
            because: "The energy of a current sits in its field. In the first ring it goes into heat. In the second there is nothing that could take it, so it must stay.",
          };
        },
      ],
      2: [
        (r) => {
          const first = r.chance(0.5), name = r.pick(["zeronium", "slipperite", "glidium"]);
          return {
            question: first
              ? `Imagine a metal, let us call it ${name}, that loses all its resistance in the cold and has no shared wave. It is cooled while a magnet stands beside it. Then the magnet is taken away. What about the field inside the lump?`
              : `Imagine a metal, let us call it ${name}, that loses all its resistance in the cold and has no shared wave. It is cooled far from any magnet. Then a magnet is brought near. What about the field inside the lump?`,
            right: first ? ["It stays as it was with the magnet there", "Any change starts currents that never die. They hold the field that was there."] : ["It stays zero", "Any change starts currents that never die. They hold off the new field."],
            wrong: first
              ? [["It was pushed out already when the metal was cooled", "For that, currents would have to start while the field stood still. Zero resistance alone gives them no reason.", "resistance-is-all"], ["It goes away together with the magnet", "When it begins to go, the flux changes, and that starts a current. Without resistance this current stays and keeps the field.", "needs-a-push"]]
              : [["It grows to the value outside, since nothing pushes a field out of such a metal", "The coming magnet changes the flux, and that starts currents at once. Without resistance they never die.", "needs-a-push"], ["It grows, because easy currents make a stronger field", "The currents run so that they work against the change. That is why they hold the field off.", "lost-sign"]],
            solution: ["Zero resistance means that there can be no electric field in the metal, or the current would grow without end.", "But a changing flux would make an electric field around it.", `So the flux in the metal cannot change. ${first ? "It was there when the resistance vanished, so it stays." : "There was none when the resistance vanished, so there is none now."}`],
            sense: first ? "Real lead behaves differently: it throws the field out while it is being cooled, and nothing is left to be kept." : "Real lead looks just the same in this test. To tell the two apart, you must cool them in the field.",
            because: "Follow a loop inside the metal. The voltage around it is the rate of change of its flux, and without resistance no voltage can last. So the flux in every loop stands still.",
          };
        },
        (r) => {
          const metal = r.pick(METALS);
          return {
            question: `Somebody manages to keep a steady voltage between the two ends of a superconducting wire of ${metal}. What does the current do?`,
            right: ["It grows and grows, until the pairs break", "The voltage pushes the pairs all the time, and nothing holds them back. So they get faster every moment."],
            wrong: [["It settles at a high steady value", "In a wire with resistance it would: there the bumps balance the push. Here nothing balances it.", "needs-a-push"], ["Nothing, because a superconductor does not let an electric field in", "A steady current goes without a field, that is true. But if a voltage is really kept up, the pairs feel it.", "rule-for-one"]],
            solution: ["Mass times acceleration is charge times field. A steady voltage is a steady field along the wire.", "So each pair gains the same speed in every second.", "The current grows without end, or rather until the pairs have so much energy of motion that they break apart."],
            sense: "Real supplies cannot keep the voltage up. As soon as the wire is superconducting, the voltage falls to zero.",
            because: "In the language of the wave: the two ends have different energies, so their phases turn at different rates. The slope of the phase between them grows evenly, and the current with it.",
          };
        },
        (r) => {
          const metal = r.pick(["lead", "tin", "niobium", "indium"]), thick = r.pick(["1 mm", "3 mm", "1 cm"]);
          return {
            question: `A strong steady current runs through a rod of superconducting ${metal}, ${thick} thick. Where in the rod does it flow?`,
            right: ["In a thin skin just under the surface", "A current deep inside would have a magnetic field there. But deep inside there is none."],
            wrong: [["Evenly through the whole rod, since every place conducts equally well", "In copper it does. Here the field of the current itself has to stay out of the inside.", "resistance-is-all"], ["Anywhere it likes, because in the cold a current makes no magnetic field any more", "A current makes its field at any temperature. That field is just what keeps the current out of the inside.", "law-switched-off"]],
            solution: ["Every current has a magnetic field around it.", "Inside a superconductor there is no field, except in a skin of some tens of nanometers.", "So the current can flow only in that skin. The metal below it carries nothing."],
            sense: "So a rod of twice the thickness carries only twice the current before it gives up, and not four times as much. What counts is its edge.",
            because: "In the formula for the current density, −(ρq²/m) A, the A dies away inward as e^(−x/λ). So the current dies away in the same skin.",
          };
        },
        (r) => {
          const metal = r.pick(["tin", "lead", "niobium"]), thing = r.pick(["ring", "short tube"]);
          return {
            question: `A thick ${thing} of ${metal} is put into a magnetic field, then cooled until it is superconducting. Then the magnet is taken away. What about the field in the hole?`,
            right: ["It stays, held by a current around the hole", "If the flux began to fall, there would be a voltage around the ring. The current that this starts does not die."],
            wrong: [["It is pushed out of the hole when the metal is cooled", "The metal pushes the field out of itself. The hole is no metal, and there the field may stay.", "resistance-is-all"], ["It goes away with the magnet that made it", "The magnet is gone, and a current takes over its job. It needs no battery for that.", "needs-a-push"]],
            solution: ["On cooling, the field goes out of the metal, but not out of the hole.", "When the magnet leaves, the flux in the hole would fall. That makes a voltage around the ring, and a current starts that works against the change.", "In a superconductor it goes on for good, and so the flux stays."],
            sense: "So you can carry a piece of magnetic field around in a ring, as long as you keep it cold.",
            because: "The flux through the hole is a whole number of steps, tied to the turns of the phase around it. That number cannot fade away.",
          };
        },
        (r) => {
          const k = r.pick([2, 3, 4]), metal = r.pick(["lead", "tin", "mercury", "indium"]);
          return {
            question: `It costs energy to keep a magnetic field out of ${metal}. Compared with a weak field, how much more does it cost for a field that is ${k} times as strong?`,
            right: [`${k * k} times as much`, "The energy for each cubic meter is B²/(2μ₀), so the field comes in with its square."],
            wrong: [[`${k} times as much`, "The energy does not go evenly with the field. It goes with the square.", "changes-evenly"], ["The same, because without resistance nothing is lost", "Nothing is lost, that is true. But the field has to be pushed aside, and that takes energy once.", "resistance-is-all"]],
            solution: ["To keep the field out, it has to be pushed aside. For each cubic meter that takes as much energy as the field would have there.", "This energy is B²/(2μ₀).", `With ${k} times the field that is ${k} × ${k} = ${k * k} times as much.`],
            sense: "What the metal gains by making pairs is a fixed amount. So at some field it is cheaper to give the pairs up. For lead that is at about 0.08 tesla.",
            because: "Push the field aside bit by bit. The pressure of the field you push against also grows with the square, so the work does too.",
          };
        },
      ],
      3: [
        (r) => {
          const hot = r.chance(0.5), metal = r.pick(["lead", "tin", "indium"]);
          return {
            question: `Two lumps of ${metal} end up in the same magnetic field, both superconducting. The first was cooled before the field came, the second was cooled in the field. ${hot ? "What is different about them now?" : "Which of them has a field inside?"}`,
            right: [hot ? "Nothing, neither has a field inside" : "Neither of them", "A superconductor in a given field is always in the same state, whatever happened before."],
            wrong: [[hot ? "The second one still has its field inside" : "Only the second one, because it was cooled with the field in it", "That is what zero resistance alone would do. The shared wave pushes the field out in both cases.", "resistance-is-all"], [hot ? "The first one has no current in its skin, because it never had a field" : "Only the first one, because the field came when it was cold", "Both need a current in the skin. In the first one it began when the field came, in the second one when the metal got cold.", "field-must-touch"]],
            solution: ["First lump: it was cold when the field came. Currents in the skin hold it off.", "Second lump: the field was inside. When the pairs form, the shared wave drives the same current in the skin, and the field goes out.", "The current in the skin depends on A alone, and not on the history. So both end up the same."],
            sense: "Because of this, superconducting is a state of matter, like ice. It does not matter by which road you get there.",
            because: "If the two ended differently, you could go around in a circle of cooling and switching and gain energy each time. That never happens with a true state of matter.",
          };
        },
        (r) => {
          const [metal, use] = r.pick([["niobium with titanium", "a magnet that looks inside people in a hospital"], ["niobium with titanium", "the magnets of a large machine for fast particles"], ["niobium with titanium", "a magnet for a train that floats"], ["niobium with tin", "a very strong laboratory magnet"], ["niobium with tin", "the magnets that hold a hot gas in a fusion machine"]] as const);
          return {
            question: `The wire for ${use} is a mixture of ${metal}. In its strong field the magnetic field goes through the wire in thin threads. Why are tiny flaws put into the wire on purpose?`,
            right: ["They hold the threads fast. Threads that move would make a voltage and heat", "A moving thread is a changing field. That gives a voltage along the wire, and voltage times current is heat."],
            wrong: [["They slow the pairs down, so that the current does not get too strong", "Flaws do not slow the pairs at all. The strength of the current is set from outside.", "needs-a-push"], ["They keep the field out of the wire altogether", "In so strong a field that would cost too much energy. The threads are there. They only must not move.", "resistance-is-all"]],
            solution: ["A strong field gets into such a wire in threads. Around each thread the pairs run in a ring, and in between the metal stays superconducting.", "The current pushes on the threads, sideways. If they moved, the flux at each place would change, and there would be a voltage along the wire.", "A thread that sits on a flaw stays there. So the voltage stays zero, and the magnet runs without loss."],
            sense: "It is a rare case in which a dirty material is better than a clean one.",
            because: "Take the flaws out by long careful heating, and such a wire carries far less current before it shows a resistance.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), metal = r.pick(["lead", "tin", "niobium"]);
          return {
            question: `${who} says: “No resistance can be exactly zero. The current in a ring of ${metal} surely gets a little weaker each day, only too little to notice.” What speaks against that?`,
            right: ["The current holds a whole number of flux steps, and a whole number cannot get a little smaller", "The phase makes n full turns around the ring. A weaker current would need n − 1 turns, and nothing lies in between."],
            wrong: [["Nothing, every current must fade in the end without a battery", "That is the experience with ordinary metals. Here the number of turns would have to jump, and for that the wave would have to be torn.", "needs-a-push"], ["The magnetic field of the ring pushes the pairs along", "The field of a steady current does no work on it. It only holds the flux that goes with it.", "field-must-touch"]],
            solution: ["The phase must fit onto itself after one round, so it makes a whole number n of turns.", "The flux in the ring, and with it the current, goes with n.", "To lose even a little, the ring would have to lose a whole turn. For that the wave must be torn right through the metal, and in a thick cold ring that practically never happens."],
            sense: "In a very thin wire close to the limit it does happen now and then, and there a small resistance can be measured.",
            because: "Take a cord that goes five times through a ring, with its ends tied together. You can pull and shift it as you like, and it stays five, until you cut it.",
          };
        },
        (r) => {
          const metal = r.pick(["lead", "niobium"]), magnet = r.pick(["A small magnet", "A light but strong magnet", "A magnet as small as a coin"]);
          return {
            question: `${magnet} floats above a dish of cold ${metal}. What carries its weight, and where does the energy for this come from, hour after hour?`,
            right: ["The currents in the skin of the metal push it up, and that takes no energy at all", "The magnet does not move, so no work is done on it. And the currents lose nothing."],
            wrong: [["The currents in the skin push it up, and the cooling supplies the energy for them", "The cooling only keeps the warmth of the room out. The currents need no supply.", "needs-a-push"], ["Nothing has to carry it, since near such a cold metal a magnet has no weight", "Gravity pulls on it as before. It is the magnetic field, pressed together between magnet and metal, that carries it.", "law-switched-off"]],
            solution: ["The field of the magnet cannot get into the metal. Currents in the skin make a field against it.", "So below the magnet stands something like a second magnet turned the other way around, and the two push each other apart.", "Holding something at rest takes no work, just as a table does none. And the currents run without a loss."],
            sense: "Come back the next day, and it floats at the same height, if somebody has kept the dish cold.",
            because: "If the magnet sank a little, the field below it would be pressed together more and push harder. So there is one height at which it is in balance, with nothing to pay.",
          };
        },
        (r) => {
          const metal = r.pick(METALS), narrow = r.chance(0.5);
          return {
            question: `A steady current runs through a superconducting wire of ${metal} that is thick at first and then thin. For a pair, ½ m v² + qφ is the same all along the wire. ${narrow ? "Where is qφ, the electric energy of a pair, lower?" : "How does the electric energy qφ of a pair change from the thick part to the thin one?"}`,
            right: [narrow ? "In the thin part, where the pairs run faster" : "It gets lower, because the pairs run faster there", "The same current has to get through a smaller cross section, so v is larger, and qφ must be smaller."],
            wrong: [[narrow ? "Nowhere, without resistance it is the same all along" : "It does not change, for there is no resistance", "That holds for a wire of even thickness. What is the same everywhere is the sum of the two energies.", "resistance-is-all"], [narrow ? "In the thick part, where nothing has to push" : "It gets higher, since the pairs have to be pushed through the narrow place", "A push is needed only to speed them up, and they get it by running down to a lower qφ.", "needs-a-push"]],
            solution: ["The current is steady, so the same number of pairs passes everywhere in each second. In the thin part they must be faster.", "The phase turns at the same rate all along the wire, and this rate is ½ m v² + qφ. So the sum is the same.", "Where ½ m v² is larger, qφ is smaller."],
            sense: "Water does just this in a pipe: where it runs faster, the pressure is lower. The differences here are far below a millionth of a volt.",
            because: "Follow one pair on its way into the thin part. It gets faster, so a force must have pulled it forward, and a force points toward lower energy.",
          };
        },
      ],
    }),
  },
  {
    id: "flux-steps", name: "Flux in whole steps",
    spot: "A ring, a tube or a hole in a superconductor holds a magnetic field, and you are asked for a number of steps, for the field of one step, or which fields are possible.",
    teach: [
      "Put a paper ribbon around your wrist and glue the ends together. Before you glue it, you may twist it. But the pattern on it fits together only if you have twisted it a whole number of times. In between there would be a break at the seam. The phase around a hole is such a ribbon.",
      "A field through the hole twists the ribbon. The twist is q/ħ times the flux, and flux is field times area. So the flux must be just as large as whole twists need: Φ = n h/q.",
      "With the charge of a pair, q = 2e, one step is h/2e = 2.07 × 10⁻¹⁵ tesla-square meters. That is the same for every ring, metal and size. A small hole needs a strong field for one step, and a large hole a very weak one.",
      "So with a large ring nobody notices the steps, for it holds many millions of them. You need a hole as thin as a hair, or a meter that can feel a single step.",
    ],
    see: {
      demo: { plot: "abshift" },
      guess: "Electrons pass a hidden coil on two sides and make stripes. The slider is the flux in the coil, in units of h/q. At which flux will the stripes lie just where they lay with the coil off?",
      saw: "At 1 and at 2. A flux of a whole h/q turns the phase by whole turns, and a whole turn is as good as none. At 0.5 the bright stripes lie where the dark ones were. In a ring the pairs must come back to the very same arrow. So there only the whole steps are allowed, and for pairs q is 2e.",
    },
    plan: [
      "Find the area of the hole in square meters. Mind the powers of ten, and for a round hole use the radius.",
      "Flux is field times area.",
      "Divide by 2.07 × 10⁻¹⁵. That is the number of steps.",
      "If the ring is superconducting all around, only whole numbers are possible. Go to the nearest one.",
    ],
    say: {
      ask: "Why can a superconducting ring not hold just any amount of flux?",
      points: ["All pairs share one wave", "Once around the ring its phase must fit onto itself", "So it turns a whole number of times", "The flux goes with the number of turns"],
      model: "Because there is one wave all around the ring. If I follow its phase once around, I must get the same arrow that I began with, so it has turned a whole number of times. Deep in the metal no pairs move, and there the turning is due to the flux alone. So the flux can only be what one turn needs, or two, or three. That is h/2e for each.",
    },
    step: "Once around the ring",
    before: { lesson: "vector-potential", what: "flux as the sum of A around a loop, and what it does to the phase" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.15)) {
          const k = r.pick([4, 6, 8]), value = 4.14 / k, where = r.pick(["a newly found metal", "a strange new crystal", "a material that somebody dreams up", "a thin layer of a new alloy"]);
          return {
            question: `Suppose that in ${where} not pairs but groups of ${k} electrons share the wave. For one electron h/e is 4.14 × 10⁻¹⁵ T m². How large would one step of flux in a ring be, in units of 10⁻¹⁵ T m²?`,
            right: { value, why: `The step is h/q, and here q = ${k} e: 4.14 / ${k} = ${num(value)}.` },
            wrong: [
              { value: 2.07, why: `That is the step for pairs. Here ${k} electrons act as one.`, mistake: "rule-for-one", work: ["h/2e = 2.07"] },
              { value: 4.14 * k, why: "You multiplied. But a larger charge turns the phase faster, so less flux is enough for a full turn.", mistake: "upside-down", work: [`4.14 × ${k} = ${num(4.14 * k)}`] },
              { value: value / 2, why: "You divided by 2 as well, as for pairs. The whole group is already counted.", mistake: "rule-for-one", work: [`4.14 / ${2 * k} = ${num(value / 2)}`] },
            ],
            typed: { unit: "× 10⁻¹⁵ T m²", hint: "The step is h/q, with the charge q of whatever shares the wave." },
            solution: ["One full turn of the phase needs the flux h/q, where q is the charge of what shares the wave.", `Here q = ${k} e, so the step is 4.14 / ${k} = ${num(value)}, in units of 10⁻¹⁵ T m².`],
            sense: "Turned around, the size of the step tells what is running there. In 1961 it was found to be 2.07, and that gave the pairs away.",
            // Let the flux grow bit by bit until the phase has gone around once.
            proof: () => { let flux = 0, turned = 0; const bit = 1e-19, each = (k * 1.6e-19 * bit * 2 * Math.PI) / (4.14e-15 * 1.6e-19); while (turned < 2 * Math.PI) { turned += each; flux += bit; } return flux / 1e-15; },
          };
        }
        const [source, B] = r.pick([["The field of the Earth, 5 × 10⁻⁵ tesla,", 5e-5], ["The field of a beating heart, 5 × 10⁻¹¹ tesla,", 5e-11], ["The field near a power line, 10⁻⁶ tesla,", 1e-6], ["The field of a small coil, 2 × 10⁻⁶ tesla,", 2e-6], ["The field of a toy magnet half a meter away, 3 × 10⁻⁷ tesla,", 3e-7], ["The field in a well shielded box, 10⁻⁹ tesla,", 1e-9], ["The weak field between the planets, 5 × 10⁻⁹ tesla,", 5e-9]] as const), [say, side] = r.pick([["0.05 mm", 5e-5], ["0.1 mm", 1e-4], ["0.2 mm", 2e-4], ["0.5 mm", 5e-4], ["1 mm", 1e-3], ["2 mm", 2e-3], ["5 mm", 5e-3], ["1 cm", 1e-2]] as const);
        const n = (B * side * side) / STEP;
        if (n < 0.5 || n > 60000) return null;
        return {
          question: `${source} goes straight through a square loop of superconductor, ${say} by ${say}. How many steps of h/2e = 2.07 × 10⁻¹⁵ T m² is that? (Give the number as it comes out, whole or not.)`,
          right: { value: n, why: `The area is ${squared(side)} = ${num(side * side)} m². Field times area is ${num(B * side * side)}, and divided by 2.07 × 10⁻¹⁵ that is ${num(n)}.` },
          wrong: [
            { value: n / 2, why: "You divided by h/e, the step for single electrons. For pairs it is half of that.", mistake: "single-electrons", work: [`${num(B * side * side)} / (4.14 × 10⁻¹⁵) = ${num(n / 2)}`] },
            { value: n / side, why: "The side has to be squared. You took it once.", mistake: "changes-evenly", work: [`${num(B)} × ${num(side)} / (2.07 × 10⁻¹⁵) = ${num(n / side)}`] },
            { value: n * 1000, why: "In turning the side into meters a power of ten slipped in the area.", mistake: "lost-power", work: [`Area ${num(side * side * 1000)} instead of ${num(side * side)}`] },
          ],
          typed: { unit: "steps", hint: "Area in square meters, times the field. Then see how often one step fits in." },
          solution: [`Area: ${num(side)} m × ${num(side)} m = ${num(side * side)} m².`, `Flux: ${num(B)} × ${num(side * side)} = ${num(B * side * side)} T m².`, `Steps: ${num(B * side * side)} / (2.07 × 10⁻¹⁵) = ${num(n)}.`],
          sense: n > 1000 ? "One step more or less is a tiny part of this field. That is why such a loop is such a fine meter." : n > 1 ? (B > 1e-5 ? "This field turns every compass, and still so few steps of it fit into this tiny loop. Each of them can be counted." : "Such a weak field would hardly turn a compass, and yet its steps can be counted one by one.") : "Less than one step. Good electronics can read off a tiny part of a step, so even this can be felt.",
          // Another way: the field that one step needs in this loop, and how often it fits into the field that is there.
          proof: () => { const one = solve((b) => b * side * side - STEP, 0, 1); return B / one; },
        };
      }
      if (level === 2) {
        const d = r.pick([4, 5, 6, 8, 10, 12, 13, 15, 16, 20, 25, 30, 40, 50]), area = Math.PI * (d / 2) ** 2 * 1e-12, one = (STEP / area) * 1e6, k = r.pick([1, 1, 1, 2, 3, 4, 5]), metal = r.pick(["tin", "lead", "niobium", "indium"]), value = k * one;
        return {
          question: `A tiny tube of superconducting ${metal} has a round hole, ${d} thousandths of a millimeter wide. How strong is the field in the hole when it holds ${k === 1 ? "just one step" : `${k} steps`} of flux, in millionths of a tesla? (h/2e = 2.07 × 10⁻¹⁵ T m²)`,
          right: { value, why: `The radius is ${num(d / 2)} × 10⁻⁶ m, so the area is ${num(area)} m². The field is ${k === 1 ? "" : `${k} × `}2.07 × 10⁻¹⁵ / ${low(area)} = ${num(value * 1e-6)} T.` },
          wrong: [
            { value: value / 4, why: `${d} thousandths of a millimeter is the width. The radius is half of that, and the area goes with its square.`, mistake: "changes-evenly", work: [`Area = π × (${d} × 10⁻⁶)² = ${num(area * 4)} m²`, `Field: ${num(value / 4)}`] },
            { value: 2 * value, why: "You took h/e for the step. It is the step for single electrons, and pairs have half of it.", mistake: "single-electrons", work: [`${k === 1 ? "" : `${k} × `}4.14 × 10⁻¹⁵ / ${low(area)} = ${num(2 * value * 1e-6)} T`] },
            ...(k > 1 ? [{ value: one, why: `That is the field of one step. The hole holds ${k} of them.`, mistake: "stopped-early", work: [`2.07 × 10⁻¹⁵ / ${low(area)} = ${num(one * 1e-6)} T`] }] : [{ value: value * Math.PI, why: "That is the area of a square with the side r. For a round hole there is a π as well.", mistake: "rule-for-one", work: [`Area = (${num(d / 2)} × 10⁻⁶)² = ${num(area / Math.PI)} m²`, `Field: ${num(value * Math.PI)}`] }]),
          ],
          typed: { unit: "millionths of a tesla", hint: "Flux is field times area, so the field is flux divided by area. The area of a round hole is π times the radius squared." },
          solution: [`Area: the radius is ${num(d / 2)} × 10⁻⁶ m, and π × (${num(d / 2)} × 10⁻⁶)² = ${num(area)} m².`, `Flux: ${k === 1 ? "one step, 2.07 × 10⁻¹⁵ T m²" : `${k} × 2.07 × 10⁻¹⁵ = ${num(k * STEP)} T m²`}.`, `Field = flux / area = ${num(k * STEP)} / ${low(area)} = ${num(value * 1e-6)} T.`],
          sense: `The field of the Earth is about 50 of these units. ${value > 5 ? "So this can be measured, if you work carefully." : "So this is very weak, and hard to see beside it."}`,
          // Cut the hole into thin rings and add up the flux of a test field until it comes out right.
          proof: () => solve((b) => { let flux = 0; for (let i = 0; i < 1000; i++) { const rad = ((i + 0.5) * d) / 2000; flux += b * 1e-6 * 2 * Math.PI * rad * 1e-6 * (d / 2000) * 1e-6; } return flux - k * STEP; }, 0, 1e4),
        };
      }
      if (r.chance(0.5)) {
        const B = r.pick([0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12]), many = r.chance(0.5), gap = Math.sqrt(STEP / B) * 1e9, use = B <= 3 ? "a hospital magnet" : B <= 8 ? "a magnet that bends fast particles" : "a strong laboratory magnet", wide = r.pick([10, 20, 30, 50]), count = ((wide * 1e-6) ** 2 * B) / STEP;
        const story = `In the wire of ${use} a field of ${num(B)} tesla goes through the superconductor in thin threads, and each thread holds one step, 2.07 × 10⁻¹⁵ T m².`;
        if (many) return {
          question: `${story} How many thousand threads pass through a square with sides of ${wide} thousandths of a millimeter?`,
          right: { value: count / 1000, why: `The flux through the square is ${num(B)} × (${wide} × 10⁻⁶)² = ${num(B * (wide * 1e-6) ** 2)}. That holds ${num(count)} steps, so as many threads.` },
          wrong: [
            { value: count / 2000, why: "You gave each thread h/e. The pairs that run around it make it h/2e.", mistake: "single-electrons", work: [`${num(B * (wide * 1e-6) ** 2)} / (4.14 × 10⁻¹⁵) = ${num(count / 2)}`] },
            { value: wide / gap, why: "That is how many stand side by side along one edge. The square is filled by as many rows.", mistake: "stopped-early", work: [`${num(wide * 1000)} nm / ${num(gap)} nm = ${num((wide * 1000) / gap)}`] },
            { value: (count * Math.PI) / 4000, why: "You took the area of a circle. The question is about a square.", mistake: "rule-for-one", work: [`With π × (${wide / 2} × 10⁻⁶)²: ${num((count * Math.PI) / 4)}`] },
          ],
          typed: { unit: "thousand", hint: "How much flux goes through the square? How often does one step fit into it?" },
          solution: [`Area: (${wide} × 10⁻⁶)² = ${num((wide * 1e-6) ** 2)} m².`, `Flux: ${num(B)} × ${num((wide * 1e-6) ** 2)} = ${num(B * (wide * 1e-6) ** 2)} T m².`, `Threads: ${num(B * (wide * 1e-6) ** 2)} / (2.07 × 10⁻¹⁵) = ${num(count)}, or ${num(count / 1000)} thousand.`],
          sense: `They stand only about ${num(gap, 2)} nm apart. In weaker fields such patterns of threads have been made visible with iron dust as fine as smoke.`,
          // Give each thread its own small square and see how many squares fill the large one.
          proof: () => ((wide * 1000) / solve((s) => B * (s * 1e-9) ** 2 - STEP, 0.1, 1e4)) ** 2 / 1000,
        };
        return {
          question: `${story} Picture the threads in rows, like trees in an orchard, each in the middle of its own small square. How far is it from one thread to the next, in nanometers?`,
          right: { value: gap, why: `Each square holds one step: ${num(B)} × s² = 2.07 × 10⁻¹⁵. So s² = ${num(STEP / B)} and s = ${num(gap)} nm.` },
          wrong: [
            { value: gap * Math.SQRT2, why: "You gave each thread h/e. With pairs it is half of that.", mistake: "single-electrons", work: [`√(4.14 × 10⁻¹⁵ / ${num(B)}) = ${num(gap * Math.SQRT2 * 1e-9)} m`] },
            { value: (Math.sqrt(STEP) * 1e9) / B, why: "The field belongs under the root as well.", mistake: "changes-evenly", work: [`√(2.07 × 10⁻¹⁵) / ${num(B)} = ${num(Math.sqrt(STEP) / B)} m`] },
            { value: Math.sqrt(STEP * B) * 1e9, why: "You multiplied by the field. But in a stronger field the threads stand closer together.", mistake: "upside-down", work: [`√(2.07 × 10⁻¹⁵ × ${num(B)}) = ${num(Math.sqrt(STEP * B))} m`] },
          ],
          typed: { unit: "nm", hint: "The small square around one thread holds just one step of flux. How large is its area? Then take the root." },
          solution: ["Give each thread its own small square with the side s. Through it goes one step of flux.", `Field × area = one step: ${num(B)} × s² = 2.07 × 10⁻¹⁵, so s² = ${num(STEP / B)} m².`, `s = ${num(gap * 1e-9)} m, or ${num(gap)} nm.`],
          sense: "Four times the field brings the threads twice as close. When they are so close that their middles touch, no superconductor is left between them.",
          // Put a million threads into a large square, find its side, and see how far apart a thousand rows stand.
          proof: () => solve((side) => B * side * side - 1e6 * STEP, 0, 1) / 1000 * 1e9,
        };
      }
      const d = r.pick([8, 10, 12, 15, 20, 25]), area = Math.PI * (d / 2) ** 2 * 1e-12, one = (STEP / area) * 1e6, B = r.int(8, 120), exact = B / one, n = Math.round(exact), value = n * one, metal = r.pick(["tin", "lead", "niobium", "indium"]);
      // The field before must differ clearly from the one that stays.
      if (n < 1 || n > 6 || Math.abs(exact - n) < 0.075 * exact || Math.abs(exact - n) > 0.42) return null;
      const single = Math.round(exact / 2) * 2 * one;
      return {
        question: `A tiny tube of ${metal} with a round hole, ${d} thousandths of a millimeter wide, is cooled in a field of ${B} millionths of a tesla. It settles with the whole number of flux steps that is nearest to the flux of this field. Then the outside field is switched off. How strong is the field that stays in the hole, in millionths of a tesla? (h/2e = 2.07 × 10⁻¹⁵ T m²)`,
        right: { value, why: `One step in this hole is a field of ${num(one)}. The outside field would be ${num(exact)} steps. The nearest whole number is ${n}, and ${n} × ${num(one)} = ${num(value)}.` },
        wrong: [
          { value: B, why: "Zero resistance alone would keep just this field. But the wave must close on itself, and that allows only whole steps.", mistake: "resistance-is-all", work: [`${B}, as before`] },
          ...(single > 0 ? [{ value: single, why: "You used h/e for the step. The carriers are pairs, so the steps are half as large.", mistake: "single-electrons", work: [`One step: ${num(2 * one)}`, `Nearest: ${num(single)}`] }] : []),
          { value: n, why: "That is the number of steps. The question is about the field.", mistake: "stopped-early", work: [`${num(exact)}, so ${n}`] },
        ],
        typed: { unit: "millionths of a tesla", hint: "First find the field of one step in this hole. How many steps would the outside field be? Take the nearest whole number." },
        solution: [`Area of the hole: π × (${num(d / 2)} × 10⁻⁶)² = ${num(area)} m².`, `One step is a field of 2.07 × 10⁻¹⁵ / ${low(area)} = ${num(one * 1e-6)} T, or ${num(one)} millionths.`, `The outside field would be ${B} / ${num(one)} = ${num(exact)} steps. That is not a whole number, so it settles at ${n}.`, `A current in the metal makes up the difference. When the outside field is gone, ${n} ${n === 1 ? "step stays" : "steps stay"}: ${n} × ${num(one)} = ${num(value)} millionths of a tesla.`],
        sense: `The outside field was ${B}, and yet the ring holds ${num(value)}. Such jumps to whole steps are what was seen for the first time in 1961.`,
        // Compare the misfit of every whole number, by walking the phase around the hole.
        proof: () => { const want = B * 1e-6 * area; let best = 0; for (let k = 0; k <= 40; k++) if (Math.abs((want / STEP) * 2 * Math.PI - k * 2 * Math.PI) < Math.abs((want / STEP) * 2 * Math.PI - best * 2 * Math.PI)) best = k; return ((best * STEP) / area) * 1e6; },
      };
    },
  },
  {
    id: "one-junction", name: "Current and swings at a thin gap",
    spot: "Two superconductors nearly touch, and there is a phase difference, a voltage, microwaves, or a rhythm of swings.",
    teach: [
      "Two clocks hang side by side. Each has one hand. As long as they run at the same pace, the angle between the hands stays as it is. Lift one of the clocks so that it runs a bit faster, and the angle grows, evenly, turn after turn. The two superconductors are such clocks, the hands are their phases, and a voltage is what makes one of them run faster.",
      "The current across the gap asks only for the angle between the hands: J₀ sin δ. No voltage, and the angle stands still. Then there is a steady current, whatever the angle gives. With a steady voltage the angle goes around and around, and the sine swings from plus to minus and back.",
      "How often? One full turn for each 2.07 × 10⁻¹⁵ volts times seconds. So the number of swings in a second is V divided by 2.07 × 10⁻¹⁵, the same number as for a step of flux. A millionth of a volt gives 483 million swings.",
      "Microwaves with their own rhythm can lock these swings. Then a steady current appears again, but only when the voltage is a whole number of times h f/2e. That is how the standard volt is made.",
    ],
    see: {
      demo: { plot: "josephson" },
      guess: "Leave the voltage at 0 and set the phase difference to 90°. Will there be a current, though nothing pushes? Then set the voltage to 0.1 thousandths of a volt. Will the current get stronger, or do something else?",
      saw: "At 90° with no voltage the current stands still at its largest value. With 0.1 thousandths of a volt it swings, about 48 billion times a second, and on the average nothing gets across. Twice the voltage makes it swing twice as fast, not twice as strong.",
    },
    plan: [
      "Is there a voltage? If not, the current is steady: J₀ sin δ.",
      "With a voltage: swings in a second = V / (2.07 × 10⁻¹⁵), with V in volts.",
      "With microwaves: V = n × 2.07 × 10⁻¹⁵ × f, with a whole number n.",
      "For the phase at a later time: δ at the start plus 360° for each full turn.",
    ],
    say: {
      ask: "Why does a steady voltage across the gap give no steady current?",
      points: ["The current depends on the phase difference, as its sine", "A voltage means a difference in energy, so the two phases turn at different rates", "The difference grows evenly, and its sine goes up and down", "The average is zero"],
      model: "The current across the gap asks only for the angle between the two phases. A voltage gives the pairs different energies on the two sides, and energy is the pace at which a phase turns. So one phase runs ahead of the other, and the angle grows and grows. The sine of a growing angle swings between plus and minus. So the current runs to and fro, billions of times a second, and nothing is left on the average.",
    },
    step: "What a voltage does",
    before: { lesson: "two-states", what: "two states that feed each other, and phases that turn with their energy" },
    make: (r, level): Made | null => {
      const pieces = r.pick(["Two pieces of niobium", "Two pieces of lead", "Two films of tin", "Two films of aluminum"]);
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const J0 = r.pick([2, 4, 5, 10, 20, 50, 100]), d = r.pick([10, 15, 20, 30, 37, 45, 60, 75, 120, 150, 200, 210, 240, 300, 330]), value = J0 * sine(d);
          return {
            question: `${pieces} are separated by a very thin layer of oxide. At most ${J0} millionths of an ampere can cross without a voltage. There is no voltage now, and the two phases differ by ${d}°. How large is the current, in millionths of an ampere, with a sign?`,
            right: { value, why: `J = J₀ sin δ = ${J0} × sin ${d}° = ${num(value)}. No voltage is needed for that.` },
            wrong: [
              { value: 0, why: "A current without a voltage is just what happens here. The phase difference alone decides.", mistake: "needs-a-push", work: ["No voltage, no current."] },
              { value: J0 * cosine(d), why: "The cosine belongs to the arrow that only gets turned. What is gained along the arrow goes with the sine.", mistake: "upside-down", work: [`${J0} × cos ${d}° = ${num(J0 * cosine(d))}`] },
              { value: (J0 * d) / 90, why: "You let the current grow evenly with the angle. It goes with the sine, which gets flatter toward 90° and turns around after it.", mistake: "changes-evenly", work: [`${J0} × ${d} / 90 = ${num((J0 * d) / 90)}`] },
            ],
            typed: { unit: "millionths of an ampere", hint: "J = J₀ sin δ. Is your calculator set to degrees?" },
            solution: [`The current across a thin gap is J = J₀ sin δ.`, `sin ${d}° = ${num(sine(d))}, so J = ${J0} × ${inside(sine(d))} = ${num(value)} ${Math.abs(value) === 1 ? "millionth" : "millionths"} of an ampere.`],
            sense: d > 180 ? "Past half a turn the sine is below zero, so the pairs cross the other way." : "It is no more than J₀, as it must be.",
            // Follow the two arrows for a very short time: what leaks over makes the one longer.
            proof: () => { const K = 1e-6, re = 1 + K * Math.sin(degrees(d)), im = -K * Math.cos(degrees(d)); return (J0 * (re * re + im * im - 1)) / (2 * K); },
          };
        }
        const V = r.pick([0.5, 1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 25, 30, 40, 50, 80, 100, 200]), f = (V * 1e-6) / STEP / 1e9;
        if (kind === 1) return {
          question: `${pieces} are separated by a very thin layer of oxide, with a steady voltage of ${V === 1 ? "one millionth" : `${num(V)} millionths`} of a volt across it. How many billion times a second does the current swing? (h/2e = 2.07 × 10⁻¹⁵ volt-seconds)`,
          right: { value: f, why: `Swings in a second = V / (2.07 × 10⁻¹⁵) = ${num(V)} × 10⁻⁶ / (2.07 × 10⁻¹⁵) = ${num(f * 1e9)}.` },
          wrong: [
            { value: f / 2, why: "You divided by h/e. The carriers are pairs, with 2e, so the current swings twice as often.", mistake: "single-electrons", work: [`${num(V)} × 10⁻⁶ / (4.14 × 10⁻¹⁵) = ${num((f / 2) * 1e9)}`] },
            { value: f * 2 * Math.PI, why: "That is how many radians δ turns in a second. One swing is a full turn, 2π radians.", mistake: "turn-or-radian", work: [`q V/ħ = ${num(f * 2 * Math.PI * 1e9)}`] },
            { value: f * 1000, why: "A power of ten slipped. A millionth of a volt is 10⁻⁶, and a billion is 10⁹.", mistake: "lost-power", work: [`With ${num(V)} × 10⁻³ volts: ${num(f * 1e12)}`] },
          ],
          typed: { unit: "billion a second", hint: "One full turn of δ takes 2.07 × 10⁻¹⁵ volts times seconds. How many turns fit into one second?" },
          solution: ["The voltage makes the phase difference turn, and each full turn is one swing of the current.", `Swings in a second: V / (h/2e) = ${num(V)} × 10⁻⁶ / (2.07 × 10⁻¹⁵) = ${num(f * 1e9)}.`, `That is ${num(f)} billion.`],
          sense: `${f < 3 ? "A microwave oven swings 2.45 billion times a second." : f < 40 ? "Radar and satellites work in this range." : "That is far above any ordinary radio."}`,
          // Let the phase difference run for a millionth of a second, step by step, and count its turns.
          proof: () => { const rate = (Q * V * 1e-6) / ((Q * STEP) / (2 * Math.PI)); let angle = 0; for (let i = 0; i < 1000; i++) angle += rate * 1e-9; return angle / (2 * Math.PI) / 1e-6 / 1e9; },
        };
        const F = r.pick([0.5, 1, 2, 2.45, 5, 8, 9, 10, 12, 20, 24, 35, 50, 70, 90, 100]), U = F * 1e9 * STEP * 1e6;
        return {
          question: `The current between ${pieces.toLowerCase()} with a thin gap between them is found to swing ${num(F)} billion times a second. What steady voltage lies across the gap, in millionths of a volt? (h/2e = 2.07 × 10⁻¹⁵ volt-seconds)`,
          right: { value: U, why: `V = swings in a second × h/2e = ${num(F)} × 10⁹ × 2.07 × 10⁻¹⁵ = ${num(U * 1e-6)} V.` },
          wrong: [
            { value: 2 * U, why: "You used h/e. A pair has twice the charge, so half the voltage is enough.", mistake: "single-electrons", work: [`${num(F)} × 10⁹ × 4.14 × 10⁻¹⁵ = ${num(2 * U * 1e-6)}`] },
            { value: U / (2 * Math.PI), why: "You divided by 2π. The swings are counted in full turns already, and h/2e goes with full turns.", mistake: "turn-or-radian", work: [`${num(U)} / 2π = ${num(U / 2 / Math.PI)}`] },
            { value: 1 / U, why: "You turned the fraction over. More swings need more voltage, not less.", mistake: "upside-down", work: [`1 / ${num(U)} = ${num(1 / U)}`] },
          ],
          typed: { unit: "millionths of a volt", hint: "Each full swing needs 2.07 × 10⁻¹⁵ volts times seconds." },
          solution: ["One swing is one full turn of the phase difference, and that takes 2.07 × 10⁻¹⁵ volts times seconds.", `${num(F)} billion swings in one second take ${num(F)} × 10⁹ × 2.07 × 10⁻¹⁵ = ${num(U * 1e-6)} volts.`, `That is ${num(U)} millionths of a volt.`],
          sense: "Frequencies can be measured better than anything else, so this is a very exact way to measure a small voltage.",
          proof: () => solve((u) => ((Q * u * 1e-6) / ((Q * STEP) / (2 * Math.PI))) / (2 * Math.PI) - F * 1e9, 0, 1e6),
        };
      }
      const f = r.pick([9, 10, 15, 20, 24, 35, 50, 70, 75, 90, 94]), first = f * STEP * 1e15;
      if (level === 2) {
        const n = r.int(2, 9), V = n * first, kind = r.int(0, 2);
        if (kind === 0) return {
          question: `Microwaves with ${f} billion swings a second shine on a junction, and a steady current appears at certain voltages. At which voltage is step number ${n}, in millionths of a volt? (h/2e = 2.07 × 10⁻¹⁵ volt-seconds)`,
          right: { value: V, why: `V = n h f/2e = ${n} × 2.07 × 10⁻¹⁵ × ${f} × 10⁹ = ${num(V * 1e-6)} V.` },
          wrong: [
            { value: 2 * V, why: "You used h/e, the number for single electrons.", mistake: "single-electrons", work: [`${n} × 4.14 × 10⁻¹⁵ × ${f} × 10⁹ = ${num(2 * V * 1e-6)}`] },
            { value: first, why: `That is the first step. Number ${n} lies ${n} times as high.`, mistake: "stopped-early", work: [`2.07 × 10⁻¹⁵ × ${f} × 10⁹ = ${num(first * 1e-6)}`] },
            { value: V / (2 * Math.PI), why: "h goes with full swings, and f counts full swings. No 2π is needed.", mistake: "turn-or-radian", work: [`${num(V)} / 2π = ${num(V / 2 / Math.PI)}`] },
          ],
          typed: { unit: "millionths of a volt", hint: "On step n the current of the junction makes n swings in the time of one microwave swing." },
          solution: [`A steady current appears when the junction makes a whole number of swings for each swing of the microwaves. On step ${n} it makes ${n}.`, `So it swings ${n} × ${f} = ${n * f} billion times a second.`, `Each swing in a second takes 2.07 × 10⁻¹⁵ volts: ${n * f} × 10⁹ × 2.07 × 10⁻¹⁵ = ${num(V * 1e-6)} V, or ${num(V)} millionths.`],
          sense: "Neither the metal nor the size of the junction comes in. That is why the volt can be made in this way anywhere in the world.",
          // Watch the junction for one swing of the microwaves. Which voltage makes n full turns of the phase in that time?
          proof: () => solve((u) => { let turns = 0; for (let i = 0; i < 100; i++) turns += (u * 1e-6 * (1 / (f * 1e9) / 100)) / STEP; return turns - n; }, 0, 1e5),
        };
        if (kind === 1) return {
          question: `Microwaves shine on a junction, and steady currents appear at voltages ${num(first, 4)} millionths of a volt apart. How many billion times a second do the microwaves swing? (h/2e = 2.07 × 10⁻¹⁵ volt-seconds)`,
          right: { value: f, why: `The steps are h f/2e apart, so f = ${num(first, 4)} × 10⁻⁶ / (2.07 × 10⁻¹⁵) = ${num(f * 1e9)}.` },
          wrong: [
            { value: f / 2, why: "You used h/e. The junction works with pairs.", mistake: "single-electrons", work: [`${num(first, 4)} × 10⁻⁶ / (4.14 × 10⁻¹⁵) = ${num((f / 2) * 1e9)}`] },
            { value: f * 2 * Math.PI, why: "That is the number of radians in a second. The question asks for full swings.", mistake: "turn-or-radian", work: [`2π × ${f} = ${num(2 * Math.PI * f)}`] },
            { value: f / 1000, why: "A power of ten slipped on the way from volts to billions.", mistake: "lost-power", work: [`With ${num(first, 4)} × 10⁻⁹ volts: ${num(f * 1e6)}`] },
          ],
          typed: { unit: "billion a second", hint: "The distance between two steps is h f/2e." },
          solution: ["On each step the junction makes one more swing for each swing of the microwaves.", "One more swing in a second takes 2.07 × 10⁻¹⁵ volts. So from step to step the voltage grows by 2.07 × 10⁻¹⁵ × f.", `f = ${num(first, 4)} × 10⁻⁶ / (2.07 × 10⁻¹⁵) = ${num(f * 1e9)}, or ${f} billion.`],
          sense: "So the steps can be used both ways: to make an exact voltage, or to measure a rhythm.",
          proof: () => solve((x) => 7 * x * 1e9 * STEP - 6 * x * 1e9 * STEP - first * 1e-6, 0, 1e5),
        };
        const time = r.pick([0.2, 0.5, 1, 2, 5, 10]), mV = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.8, 1]), turns = (mV * 1e-3 * time * 1e-9) / STEP;
        return {
          question: `For ${time === 1 ? "one billionth" : `${num(time)} billionths`} of a second there is a voltage of ${mV === 1 ? "one thousandth" : `${num(mV)} thousandths`} of a volt across a junction, and none before or after. How many full turns does the phase difference make meanwhile? (h/2e = 2.07 × 10⁻¹⁵ volt-seconds)`,
          right: { value: turns, why: `Voltage times time is ${num(mV * time * 1e-12)} volt-seconds, and each turn takes 2.07 × 10⁻¹⁵ of them.` },
          wrong: [
            { value: turns / 2, why: "You used h/e. For pairs a turn takes half of that.", mistake: "single-electrons", work: [`${num(mV * time * 1e-12)} / (4.14 × 10⁻¹⁵) = ${num(turns / 2)}`] },
            { value: turns * 2 * Math.PI, why: "That is the angle in radians. The question asks for full turns.", mistake: "turn-or-radian", work: [`2π × ${num(turns)} = ${num(turns * 2 * Math.PI)}`] },
            { value: turns / time, why: "That would be right for one billionth of a second.", mistake: "stopped-early", work: [`${num(mV * 1e-12)} / (2.07 × 10⁻¹⁵) = ${num(turns / time)}`] },
          ],
          typed: { unit: "turns", hint: "One turn takes 2.07 × 10⁻¹⁵ volts times seconds. How many volts times seconds are there?" },
          solution: ["The phase difference turns at the rate q V/ħ. That is one full turn for each h/2e of voltage times time.", `Voltage times time: ${num(mV)} × 10⁻³ × ${num(time)} × 10⁻⁹ = ${num(mV * time * 1e-12)} volt-seconds.`, `Turns: ${num(mV * time * 1e-12)} / (2.07 × 10⁻¹⁵) = ${num(turns)}.`],
          sense: "In fast circuits a pulse with just one turn stands for a 1 and no pulse for a 0. It is the smallest and one of the fastest signals there is.",
          proof: () => { let angle = 0; const dt = (time * 1e-9) / 2000; for (let i = 0; i < 2000; i++) angle += ((Q * mV * 1e-3) / ((Q * STEP) / (2 * Math.PI))) * dt; return angle / (2 * Math.PI); },
        };
      }
      if (r.chance(0.45)) {
        const n = r.pick([1, 1, 2, 3, 4, 5]), total = r.pick([0.5, 1, 1.5, 2, 5, 10]), each = n * first * 1e-6, N = total / each;
        if (N > 3e5) return null;
        return {
          question: `A laboratory makes a voltage of ${num(total)} ${total === 1 ? "volt" : "volts"} from many junctions in a row, all in microwaves with ${f} billion swings a second. Each junction works on step number ${n}. How many junctions does it need? (h/2e = 2.07 × 10⁻¹⁵ volt-seconds)`,
          right: { value: N, why: `Each one gives ${n === 1 ? "" : `${n} × `}2.07 × 10⁻¹⁵ × ${f} × 10⁹ = ${num(each)} V, and ${num(total)} / ${low(each)} = ${num(N)}.` },
          wrong: [
            { value: N / 2, why: "You used h/e, so each junction seemed to give twice as much as it does.", mistake: "single-electrons", work: [`Each: ${num(2 * each)} V`, `${num(total)} / ${low(2 * each)} = ${num(N / 2)}`] },
            ...(n > 1 ? [{ value: N * n, why: `On step ${n} each junction gives ${n} times the voltage of the first step, so fewer are enough.`, mistake: "stopped-early", work: [`${num(total)} / ${low(first * 1e-6)} = ${num(N * n)}`] }] : []),
            { value: N * 2 * Math.PI, why: "You took ħ for h. The microwaves are counted in full swings, and h goes with those.", mistake: "turn-or-radian", work: [`Each: ${num(each / 2 / Math.PI)} V`, `${num(total)} / ${low(each / 2 / Math.PI)} = ${num(N * 2 * Math.PI)}`] },
          ],
          typed: { unit: "junctions", hint: "What voltage does one junction give on this step? In a row the voltages add." },
          solution: [`On step ${n} one junction gives V = n h f/2e = ${n} × 2.07 × 10⁻¹⁵ × ${f} × 10⁹ = ${num(each)} V.`, "In a row the same current goes through all of them, and the voltages add up.", `So it takes ${num(total)} / ${low(each)} = ${num(N)} junctions.`],
          sense: "There are chips with up to about 300,000 junctions on them. They need not even be alike, since the voltage does not depend on the junction.",
          // The phases of all junctions together: how many turns a second belong to this voltage, and how many does one junction make?
          proof: () => total / STEP / (n * f * 1e9),
        };
      }
      const d0 = r.pick([0, 0, 30, 45, 60, 90, 120]), V = r.pick([10, 20, 30, 40, 50, 60, 80, 100]), t = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), turns = (V * t * 1e-18) / STEP, d = d0 + 360 * turns, value = Math.sin(degrees(d));
      if (Math.abs(value) < 0.12 || turns > 1.6 || turns < 0.05) return null;
      return {
        question: `At the start the phases on the two sides of a junction ${d0 === 0 ? "are equal" : `differ by ${d0}°`}. Then a steady voltage of ${V} millionths of a volt is switched on, and δ grows. What part of the largest possible current J₀ flows ${t} trillionths of a second later, with its sign? (h/2e = 2.07 × 10⁻¹⁵ volt-seconds, and a trillionth is 10⁻¹².)`,
        right: { value, why: `δ makes ${num(V * t * 1e-18)} / (2.07 × 10⁻¹⁵) = ${num(turns, 4)} turns, or ${num(360 * turns, 4)}°.${d0 ? ` With the ${d0}° from the start that is ${num(d, 4)}°.` : ""} Its sine is ${num(value)}.` },
        wrong: [
          { value: Math.sin(degrees(d0 + 180 * turns)), why: "You used h/e for a full turn. With pairs δ turns twice as fast.", mistake: "single-electrons", work: [`δ = ${num(d0 + 180 * turns, 4)}°`, `sin δ = ${num(Math.sin(degrees(d0 + 180 * turns)))}`] },
          ...(d0 ? [{ value: Math.sin(degrees(360 * turns)), why: `You left out the ${d0}° that were there at the start.`, mistake: "stopped-early", work: [`sin ${num(360 * turns, 4)}° = ${num(Math.sin(degrees(360 * turns)))}`] }, { value: Math.sin(degrees(d0)), why: "That was the current at the start. The voltage has turned the phase since then.", mistake: "stopped-early", work: [`sin ${d0}° = ${num(Math.sin(degrees(d0)))}`] }] : [{ value: turns, why: "That is the number of turns. The current asks where the arrow points now: take the sine of the angle.", mistake: "stopped-early", work: [`${num(turns, 4)} turns`] }]),
          { value: Math.sin(degrees(d0) + turns), why: "You counted a turn as one radian. A full turn is 360°, or 2π radians.", mistake: "turn-or-radian", work: [`sin(${d0 ? `${num(degrees(d0))} + ` : ""}${num(turns, 4)}) = ${num(Math.sin(degrees(d0) + turns))}`] },
        ],
        typed: { unit: "× J₀", hint: "How many turns does δ make in this time? Turn them into degrees, add the start, and take the sine." },
        solution: [`Voltage times time: ${V} × 10⁻⁶ × ${t} × 10⁻¹² = ${num(V * t * 1e-18)} volt-seconds.`, `Turns: ${num(V * t * 1e-18)} / (2.07 × 10⁻¹⁵) = ${num(turns, 4)}, and that is ${num(360 * turns, 4)}°.`, d0 ? `δ = ${d0}° + ${num(360 * turns, 4)}° = ${num(d, 4)}°.` : `It began at zero, so δ is now ${num(d, 4)}°.`, `J/J₀ = sin ${num(d, 4)}° = ${num(value)}.`],
        sense: value < 0 ? "The minus sign means that the pairs cross the other way at this moment." : "A moment later it will be different. The current runs to and fro all the time.",
        // Follow δ in small steps.
        proof: () => Math.sin(moving({ x: degrees(d0), vx: (Q * V * 1e-6) / ((Q * STEP) / (2 * Math.PI)) / 1e12 }, () => [0, 0], (b) => b.t > t - t / 4000, t / 2000).x),
      };
    },
  },
  {
    id: "two-junctions", name: "Interference in a loop",
    spot: "A current can take two ways, each with a junction, and there is magnetic flux through the loop between them.",
    teach: [
      "Two friends push a swing. If they push in step, the two pushes help each other. If one always pushes half a swing later than the other, their pushes cancel, though each works as hard as before. What counts is the lag between them.",
      "The two branches of the loop are the friends. Each carries J₀ times the sine of its own phase. The flux through the loop sets the lag: a full turn, 360°, for each flux quantum. With no flux or a whole number of quanta they are in step, and up to 2 J₀ gets through. With half a quantum the lag is 180°, and whatever the one lets through, the other sends back.",
      "In between, put the two arrows tip to tail. With a lag of the angle 360° × Φ/Φ₀ between two equal arrows, the sum is 2 J₀ × |cos(half the lag)|. That is 2 J₀ |cos(180° × Φ/Φ₀)|.",
      "The metal itself need not be in the field at all. It is enough that there is flux in the hole. And since one quantum is so tiny, a loop of a millimeter feels a change of a billionth of a tesla.",
    ],
    see: {
      demo: { plot: "squid" },
      guess: "At a whole flux quantum the full current gets through. Move to half a quantum. Will half the current be left? And a quarter of the way, at 0.25?",
      saw: "At 0.5 nothing gets through at all, and at 0.25 there is still 71%. The curve is a cosine: flat at the top and steep near zero. After each whole quantum it begins again.",
    },
    plan: [
      "Find the flux: field times area of the loop. Divide by 2.07 × 10⁻¹⁵, and you have the number of flux quanta.",
      "The lag between the two ways is 360° for each quantum.",
      "Two equal junctions: the most that gets through is 2 J₀ |cos(180° × number of quanta)|.",
      "If the junctions differ, or a phase is given, add the two arrows or the two sines one by one.",
    ],
    say: {
      ask: "At half a flux quantum no current gets through the loop. Are the junctions blocked?",
      points: ["Each junction works as before", "The flux makes the phases at the two junctions differ by half a turn", "So the two currents are equal and opposite, whatever the phase is", "It is the dark stripe between two bright ones"],
      model: "No, each of them would still carry its current. But the current at a junction is the sine of its phase, and the flux makes the two phases differ by half a turn. The sine of an angle and the sine of the same angle plus half a turn are equal and opposite. So what goes forward in one branch goes back in the other. It is like the dark stripe behind two slits: both slits are open, and still nothing arrives.",
    },
    step: "Add the two currents",
    before: { lesson: "quantum-behavior", what: "two slits, and how amplitudes from two ways add up or cancel" },
    make: (r, level): Made | null => {
      /** The most that can pass, found by trying out all phases. */
      const most = (a: number, b: number, quanta: number) => { let top = 0; for (let i = 0; i < 7200; i++) { const p = (Math.PI * i) / 3600; top = Math.max(top, a * Math.sin(p) + b * Math.sin(p + 2 * Math.PI * quanta)); } return top; };
      const share = (n: number) => Math.abs(cosine(180 * n)), field = r.pick(["the field of a small coil", "the field of the Earth", "the field of a passing car", "a field from outside"]);
      if (level === 1) {
        const whole = r.int(0, 3), part = r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 1 / 3, 0.35, 0.4, 0.45, 0.55, 0.6, 2 / 3, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95]), n = whole + part, value = 100 * share(n), J = r.chance(0.5) ? r.pick([2, 5, 10, 20, 50]) : 0, scale = J ? (2 * J) / 100 : 1, near = Math.abs(part - Math.round(part)), final = (x: number) => (J ? [`${2 * J} × ${num(x)} = ${num(2 * J * x)}`] : []);
        return {
          question: J
            ? `Each of the two equal junctions in a loop can carry up to ${J} millionths of an ampere. Because of ${field} there are ${quanta(n)} flux quanta in the loop. What is the largest current that can pass through the loop without a voltage, in millionths of an ampere?`
            : `A superconducting loop has two equal junctions. Because of ${field} there are ${quanta(n)} flux quanta in it. How much of the largest possible current can pass without a voltage, in percent?`,
          right: { value: value * scale, why: `|cos(180° × ${quanta(n)})| = ${num(value / 100)}${J ? `, and at most ${2 * J} can pass: ${num(value * scale)}` : `, so ${num(value)}%`}.` },
          wrong: [
            { value: 100 * scale, why: "That holds only for a whole number of flux quanta. In between the two currents are out of step.", mistake: "currents-as-numbers", work: [J ? `${J} + ${J} = ${2 * J}` : "Both junctions carry all they can: 100%"] },
            { value: 100 * (1 - 2 * near) * scale, why: "You let the current go down evenly from a whole quantum to a half one. It follows a cosine, which is flat at first and steep later.", mistake: "changes-evenly", work: [`${J ? 2 * J : 100} × (1 − 2 × ${quanta(near)}) = ${num(100 * (1 - 2 * near) * scale)}`] },
            { value: 100 * share(2 * n) * scale, why: "You took the whole lag between the two ways. For the sum of two equal arrows it is half the lag.", mistake: "stopped-early", work: [`|cos(360° × ${quanta(n)})| = ${num(share(2 * n))}`, ...final(share(2 * n))] },
            { value: 100 * Math.abs(sine(180 * n)) * scale, why: "With the sine nothing would get through without a field, and that is not so.", mistake: "upside-down", work: [`|sin(180° × ${quanta(n)})| = ${num(Math.abs(sine(180 * n)))}`, ...final(Math.abs(sine(180 * n)))] },
          ],
          typed: { unit: J ? "millionths of an ampere" : "%", hint: "Each flux quantum is a lag of 360° between the two ways. Two equal arrows with a lag add up to 2 J₀ times the cosine of half the lag." },
          solution: [`${quanta(n)} flux quanta make a lag of 360° × ${quanta(n)} = ${num(360 * n)}° between the two ways.`, `The sum of two equal arrows goes with the cosine of half of it: |cos ${num(180 * n)}°| = ${num(value / 100)}.`, ...(J ? [`At most 2 × ${J} = ${2 * J} can pass, so here it is ${2 * J} × ${num(value / 100)} = ${num(value * scale)} millionths of an ampere.`] : [`So ${num(value)}% of the largest current can pass.`])],
          sense: near < 0.2 ? "That is close to a whole number of quanta, so most of it gets through." : near > 0.38 ? "That is close to half a quantum, so most of it cancels." : "It lies between the full current at a whole number and nothing at a half.",
          proof: () => (J ? most(J, J, n) : 50 * most(1, 1, n)),
        };
      }
      const [say, area] = r.pick([["0.1 mm by 0.1 mm", 1e-8], ["0.2 mm by 0.2 mm", 4e-8], ["0.5 mm by 0.5 mm", 2.5e-7], ["1 mm by 1 mm", 1e-6], ["2 mm by 2 mm", 4e-6]] as const), unit = area >= 2.5e-7 ? 1e-9 : 1e-6, name = unit === 1e-9 ? "billionths" : "millionths", one = STEP / area / unit, tens = unit === 1e-9 ? "10⁻⁹" : "10⁻⁶";
      if (level === 2) {
        if (r.chance(0.35)) return {
          question: `A loop with two equal junctions measures ${say}. You slowly raise the field through it, and the largest current that gets through rises and falls. By how many ${name} of a tesla does the field change from one maximum to the next? (h/2e = 2.07 × 10⁻¹⁵ T m²)`,
          right: { value: one, why: `From one maximum to the next the flux grows by one quantum. So the field grows by 2.07 × 10⁻¹⁵ / ${low(area)} = ${num(one * unit)} T.` },
          wrong: [
            { value: 2 * one, why: "You used h/e. The pairs have twice the charge, so half the flux makes a full turn.", mistake: "single-electrons", work: [`4.14 × 10⁻¹⁵ / ${low(area)} = ${num(2 * one * unit)} T`] },
            { value: one / 2, why: "Half a quantum brings you from a maximum to zero. To the next maximum it is a whole one.", mistake: "stopped-early", work: [`Half of ${num(one)} = ${num(one / 2)}`] },
            { value: ((STEP / Math.sqrt(area)) * 1000) / unit, why: "The area is the side times the side. The number in front has to be squared as well, not only the unit.", mistake: "changes-evenly", work: [`Area ${num(Math.sqrt(area) / 1000)} instead of ${num(area)}`] },
          ],
          typed: { unit: `${name} of a tesla`, hint: "By how much does the flux grow from one maximum to the next? Divide by the area." },
          solution: ["The full current gets through whenever the flux is a whole number of quanta.", `So from one maximum to the next the flux grows by 2.07 × 10⁻¹⁵ T m².`, `The area is ${num(area)} m², so the field grows by 2.07 × 10⁻¹⁵ / ${low(area)} = ${num(one * unit)} T.`],
          sense: `The field of the Earth is 50 millionths of a tesla, ${num(5e-5 / (one * unit), 2)} times as much. And good electronics can read off a small part of one rise.`,
          // Raise the field in small steps past the first zero, and see where the two arrows line up again.
          proof: () => { let best = 0, at = 0; for (let k = 600; k <= 1400; k++) { const lag = (2 * Math.PI * k * 0.001 * one * unit * area) / STEP, long = Math.hypot(1 + Math.cos(lag), Math.sin(lag)); if (long > best) { best = long; at = k * 0.001 * one; } } return at; },
        };
        const n = r.int(1, 38) / 10, B = round(n * one, 5), real = B / one, value = 100 * share(real), J = r.pick([5, 10, 20, 50]), current = (2 * J * value) / 100;
        if (value < 3) return null;
        return {
          question: `A loop of ${say} has two equal junctions that carry up to ${J} millionths of an ampere each. A field of ${num(B, 4)} ${name} of a tesla goes through it. What is the largest current that can pass without a voltage, in millionths of an ampere? (h/2e = 2.07 × 10⁻¹⁵ T m²)`,
          right: { value: current, why: `The flux is ${num(B, 4)} × ${tens} × ${num(area)} = ${num(B * unit * area, 4)}, or ${num(real, 4)} quanta. And ${2 * J} × |cos(180° × ${num(real, 4)})| = ${num(current)}.` },
          wrong: [
            { value: 2 * J, why: "That would be so without a field, or with a whole number of quanta. Here the two ways are out of step.", mistake: "currents-as-numbers", work: [`${J} + ${J} = ${2 * J}`] },
            { value: 2 * J * share(real / 2), why: "You used h/e, and so found half as many quanta as there are.", mistake: "single-electrons", work: [`${num(real / 2, 4)} quanta`, `${2 * J} × ${num(share(real / 2))} = ${num(2 * J * share(real / 2))}`] },
            { value: 2 * J * share(2 * real), why: "You took the cosine of the whole lag. For two equal arrows it is half the lag.", mistake: "stopped-early", work: [`${2 * J} × |cos(360° × ${num(real, 4)})| = ${num(2 * J * share(2 * real))}`] },
          ],
          typed: { unit: "millionths of an ampere", hint: "First the number of flux quanta in the loop. Then 2 J₀ times the cosine of 180° times this number." },
          solution: [`Flux: ${num(B, 4)} × ${tens} T × ${num(area)} m² = ${num(B * unit * area, 4)} T m².`, `In quanta: ${num(B * unit * area, 4)} / (2.07 × 10⁻¹⁵) = ${num(real, 4)}.`, `Half the lag is 180° × ${num(real, 4)} = ${num(180 * real, 4)}°, and |cos| of that is ${num(value / 100)}.`, `Largest current: 2 × ${J} × ${num(value / 100)} = ${num(current)} millionths of an ampere.`],
          sense: `One quantum in this loop is a field of only ${num(one)} ${name} of a tesla. So a tiny change of the field changes the current a lot.`,
          proof: () => most(J, J, (B * unit * area) / STEP),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const p = r.pick([95, 90, 87, 80, 75, 70, 60, 50, 40, 30, 25, 20]), n = Math.acos(p / 100) / Math.PI, value = n * one;
        return {
          question: `A loop of ${say} with two equal junctions lets the full current through. Then a small extra field comes on, and only ${p}% gets through. How strong is the extra field at least, in ${name} of a tesla? (h/2e = 2.07 × 10⁻¹⁵ T m²)`,
          right: { value, why: `cos(180° × n) = ${num(p / 100)} gives n = ${num(180 * n)}° / 180° = ${num(n)} quanta. One quantum is ${num(one)} here, so ${num(value)}.` },
          wrong: [
            { value: (one * (1 - p / 100)) / 2, why: "You let the current fall evenly from a whole quantum to a half one. It follows a cosine, which is flat at the top.", mistake: "changes-evenly", work: [`(1 − ${num(p / 100)}) / 2 = ${num((1 - p / 100) / 2)} quanta`, `${num((1 - p / 100) / 2)} × ${num(one)} = ${num((one * (1 - p / 100)) / 2)}`] },
            { value: 2 * value, why: "You used h/e for a quantum. For pairs it is h/2e, half as large.", mistake: "single-electrons", work: [`${num(n)} × ${num(2 * one)} = ${num(2 * value)}`] },
            { value: Math.acos(p / 100) * one, why: "That is the angle in radians. Half a turn, π radians, belongs to one quantum.", mistake: "turn-or-radian", work: [`${num(Math.acos(p / 100))} × ${num(one)} = ${num(Math.acos(p / 100) * one)}`] },
          ],
          typed: { unit: `${name} of a tesla`, hint: "Which angle has this cosine? 180° belongs to one whole quantum. Then find the field of that much flux." },
          solution: [`The share that gets through is |cos(180° × n)|, with n quanta. It is ${num(p / 100)}.`, `The smallest angle with this cosine is ${num(180 * n)}°, so n = ${num(180 * n)} / 180 = ${num(n)}.`, `One quantum in this loop is a field of 2.07 × 10⁻¹⁵ / ${low(area)} = ${num(one * unit)} T.`, `So the extra field is ${num(n)} × ${num(one)} = ${num(value)} ${name} of a tesla.`],
          sense: "“At least”, because more flux would bring the current back up, and it passes the same value again and again.",
          proof: () => { for (let k = 1; ; k++) { const m = k / 4000; if (Math.hypot(1 + Math.cos(2 * Math.PI * m), Math.sin(2 * Math.PI * m)) / 2 <= p / 100) return (m - 1 / 8000) * one; } },
        };
      }
      const n = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 1 / 3, 0.35, 0.4, 0.5, 0.6, 0.65, 2 / 3, 0.75, 0.8]) + r.int(0, 2), lag = 360 * n;
      if (kind === 1) {
        const a = r.int(2, 12), b = r.not(2, 12, [a]), value = Math.sqrt(a * a + b * b + 2 * a * b * cosine(lag)), along = b * cosine(lag), across = b * sine(lag);
        return {
          question: `The two junctions of a loop are not alike. One can carry up to ${a} millionths of an ampere, the other up to ${b}. There are ${quanta(n)} flux quanta in the loop. What is the largest current that can pass without a voltage, in millionths of an ampere?`,
          right: { value, why: `The two arrows are ${a} and ${b} long, with ${num(lag)}° between them. √(${a}² + ${b}² + 2 × ${a} × ${b} × cos ${num(lag)}°) = ${num(value)}.` },
          wrong: [
            { value: a + b, why: "That is the most for a whole number of quanta. Here the arrows do not point the same way.", mistake: "currents-as-numbers", work: [`${a} + ${b} = ${a + b}`] },
            { value: (a + b) * share(n), why: "This rule was made for two equal junctions. With unequal ones the smaller arrow can never cancel the larger one.", mistake: "rule-for-one", work: [`${a + b} × ${num(share(n))} = ${num((a + b) * share(n))}`] },
            { value: Math.hypot(a, b), why: "Pythagoras works for a right angle only, that is, for a quarter of a quantum or three quarters.", mistake: "currents-as-numbers", work: [`√(${a}² + ${b}²) = ${num(Math.hypot(a, b))}`] },
          ],
          typed: { unit: "millionths of an ampere", hint: "Draw two arrows with the lengths of the two largest currents. The angle between them is 360° for each quantum. How long is their sum?" },
          solution: [`The lag between the two ways is 360° × ${quanta(n)} = ${num(lag)}°.`, `Each branch carries its largest current times a sine, and the two sines are ${num(lag % 360)}° apart. Such a sum is again a sine, as high as the sum of the two arrows is long.`, `Along the first arrow and across it, the second one gives ${b} × cos ${num(lag % 360)}° = ${num(along)} and ${b} × sin ${num(lag % 360)}° = ${num(across)}.`, `√((${a} ${plus(along)})² + ${inside(across)}²) = ${num(value)}.`],
          sense: `It must lie between ${Math.abs(a - b)}, when they work against each other, and ${a + b}, when they help. So such a loop never gets quite dark.`,
          proof: () => most(a, b, n),
        };
      }
      const J = r.pick([5, 10, 20, 50]), d1 = r.pick([0, 15, 30, 45, 60, 90, 120, 135, 150]), d2 = d1 + lag, value = J * (sine(d1) + sine(d2));
      if (Math.abs(value) < 0.08 * J) return null;
      return {
        question: `Each of the two equal junctions of a loop can carry up to ${J} millionths of an ampere. At the first one the phase difference is ${d1}° just now, and there are ${quanta(n)} flux quanta in the loop, which put the second one ahead. How large is the whole current through the loop, with a sign, in millionths of an ampere?`,
        right: { value, why: `The second phase is ${d1}° + 360° × ${quanta(n)} = ${num(d2)}°. So ${J} × (sin ${d1}° + sin ${num(d2)}°) = ${num(value)}.` },
        wrong: [
          { value: 2 * J * share(n), why: "That is the most that could pass with this flux. How much passes now depends on the phases.", mistake: "stopped-early", work: [`2 × ${J} × ${num(share(n))} = ${num(2 * J * share(n))}`] },
          { value: 2 * J * sine(d1), why: "You gave both junctions the same phase. The flux puts them apart.", mistake: "field-must-touch", work: [`2 × ${J} × sin ${d1}° = ${num(2 * J * sine(d1))}`] },
          { value: J * (sine(d1) + sine(d1 + lag / 2)), why: "You gave a flux quantum half a turn, as for single electrons. For pairs it is a whole one.", mistake: "single-electrons", work: [`Second phase ${num(d1 + lag / 2)}°`, `Sum: ${num(J * (sine(d1) + sine(d1 + lag / 2)))}`] },
          { value: J * sine(2 * d1 + lag), why: "You added the angles first and then took the sine. Each junction has its own sine, and the currents add.", mistake: "currents-as-numbers", work: [`${J} × sin(${d1}° + ${num(d2)}°) = ${num(J * sine(d1 + d2))}`] },
        ],
        typed: { unit: "millionths of an ampere", hint: "Find the phase at the second junction: 360° for each quantum. Then each current by itself, and add." },
        solution: [`The flux puts the two phases ${quanta(n)} turns apart: 360° × ${quanta(n)} = ${num(lag)}°. So δ₂ = ${num(d2)}°.`, `First junction: ${J} × sin ${d1}° = ${num(J * sine(d1), 4)}.`, `Second junction: ${J} × sin ${num(d2)}° = ${num(J * sine(d2), 4)}.`, `Together: ${num(J * sine(d1), 4)} ${plus(J * sine(d2), 4)} = ${num(value)} millionths of an ampere.`],
        sense: `With this flux at most ${num(2 * J * share(n))} could pass.${value < 0 ? " The minus sign means that it runs the other way." : ""}`,
        proof: () => { const steps = 1000; let phase = degrees(d1); for (let i = 0; i < steps; i++) phase += (2 * Math.PI * n) / steps; return J * 2 * Math.sin((degrees(d1) + phase) / 2) * Math.cos((phase - degrees(d1)) / 2); },
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "superconductivity", mistakes, ideas: ideas.map(fair),
  questions: {
    // How can electrons, which exclude each other, share one state in a superconductor?
    dt1tk7: {
      idea: "pairs", level: 1, options: [{ mistake: "law-switched-off" }, { mistake: "law-switched-off" }, null],
      solution: ["Two electrons exclude each other because the amplitude turns its sign when they trade places.", "In the cold, electrons form pairs. If two pairs trade places, two electrons are traded, and the sign turns twice. Minus times minus is plus.", "So as far as other pairs are concerned, a pair acts like a boson. And bosons may share a state. They even like to."],
      sense: "The rule for single electrons is still at work. It keeps the metal from collapsing, and it fills the states below, without which there would be no pairs.",
    },
    // The current in the coil is switched on in an instant.
    qgrqrz: {
      idea: "two-momenta", level: 2, options: [{ mistake: "field-must-touch" }, null, { mistake: "one-momentum" }],
      solution: ["While the current grows, A grows outside the coil, and a growing A is an electric field, E = −(rate of change of A).", "This field gives the particle the kick −qA. So its velocity jumps.", "The wave changes at a rate that depends on A and φ. Both are finite, and a finite rate for no time changes nothing. So the slope of the phase is still zero.", "Both fit together: P = m v + qA is zero before and after, with m v = −qA."],
      sense: "The kick does not depend on how fast you switch. A faster switch makes a stronger field for a shorter time.",
    },
    // The phase of the pairs makes one full turn for each millimeter of wire.
    "1haitek": {
      idea: "two-momenta", level: 1,
      typed: [
        { value: 0.729, why: "You used the mass of one electron. Here pairs share the wave, and a pair has twice the mass.", mistake: "single-electrons", work: ["6.63 × 10⁻³⁴ / (9.1 × 10⁻³¹ × 0.001) = 0.729"] },
        { value: 0.058, why: "You used ħ with a full turn. ħ goes with radians, and a full turn has 2π of them.", mistake: "turn-or-radian", work: ["1.055 × 10⁻³⁴ / (1.82 × 10⁻³⁰ × 0.001) = 0.058"] },
        { value: 0.000364, why: "The millimeter was not turned into meters. One millimeter is 0.001 m, and it stands below the line.", mistake: "lost-power", work: ["6.63 × 10⁻³⁴ / (1.82 × 10⁻³⁰) = 0.000364"] },
      ],
      solution: ["No magnet is near, so the momentum of the wave is just m v.", "It is ħ × slope of θ. One full turn is 2π in 0.001 m, so the slope is 2π / 0.001, and ħ × 2π is h.", "m v = 6.63 × 10⁻³⁴ / 0.001 = 6.63 × 10⁻³¹ kg·m/s.", "For a pair m = 1.82 × 10⁻³⁰ kg, so v = 6.63 × 10⁻³¹ / (1.82 × 10⁻³⁰) = 0.364 m/s."],
      sense: "A third of a meter a second is a slow walk. In a copper wire the electrons drift far more slowly still, less than a millimeter in a second.",
    },
    // Take λ = 40 nm. What share of the outside field is left at a depth of 120 nm?
    "1w1a568": {
      idea: "skin", level: 1,
      typed: [
        { value: 33.3, why: "You divided by 3. But each λ leaves the same share of what reaches it, so the shares multiply: 0.37 × 0.37 × 0.37.", mistake: "changes-evenly", work: ["100 / 3 = 33.3"] },
        { value: 95, why: "That is what is held back. The question is what is left.", mistake: "stopped-early", work: ["100 − 4.98 = 95.0"] },
        { value: 36.8, why: "That is what is left after one λ, at 40 nm. The depth here is three of them.", mistake: "stopped-early", work: ["e^(−1) = 0.368"] },
      ],
      solution: ["Count how many λ fit into the depth: 120 / 40 = 3.", "In each λ the field falls to 37% of what it was. After the first 37% is left, after the second 13.5%, after the third 5%.", "Exactly: e^(−3) = 0.0498, or 4.98%."],
      sense: "Three thin layers of 40 nm, together a few hundred atoms, hold back 95% of the field.",
    },
    // Imagine a metal that has zero resistance, but no shared wave. It sits in a magnetic field while it is cooled.
    t1jljj: {
      idea: "no-push", level: 2, options: [null, { mistake: "resistance-is-all" }, { mistake: "needs-a-push" }],
      solution: ["Zero resistance means that any current goes on for good, once it has started.", "Currents start when the flux changes, and they work against the change. Without resistance they hold off every change completely.", "While this metal is cooled, the field does not change. So no current starts, and the field stays where it is.", "Lead does something else: it throws the field out. So there must be more to it than zero resistance, and that is the shared wave."],
      sense: "It was this experiment, in 1933, that showed that a superconductor is a state of its own and not just a perfect wire.",
    },
    // Why can the flux through a superconducting ring have only certain values?
    "11rv7cz": {
      idea: "flux-steps", level: 1, options: [null, { mistake: "steps-elsewhere" }, { mistake: "steps-elsewhere" }],
      solution: ["All the pairs in the ring share one wave. Follow its phase once around the hole.", "Back at the start you must find the same arrow. So the phase has turned a whole number of times, n.", "Deep in the metal no pairs move, so all of this turning is due to the flux: n × 2π = qΦ/ħ.", "So Φ = n h/q. In between nothing is possible, whatever the size of the ring."],
      sense: "The same rule gives the levels of an atom and the notes of a wineglass that rings: a wave that closes on itself fits only in certain ways.",
    },
    // The step for single electrons would be h/e = 4.14 × 10⁻¹⁵. What is it for pairs?
    s7qzgt: {
      idea: "flux-steps", level: 1,
      typed: [
        { value: 8.28, why: "You doubled it. But q stands below the line: with twice the charge the phase turns twice as fast, and half the flux is enough.", mistake: "upside-down", work: ["4.14 × 2 = 8.28"] },
        { value: 4.14, why: "That is the step for single electrons. The pairs carry 2e.", mistake: "single-electrons", work: ["h/e = 4.14"] },
      ],
      solution: ["The step is h/q, where q is the charge of the things that share the wave.", "For a pair q = 2e, so the step is h/2e, half of h/e.", "4.14 / 2 = 2.07, in units of 10⁻¹⁵ T m²."],
      sense: "Just this half was found in 1961, and it was the proof that pairs are at work.",
    },
    // How many such steps does the Earth's field send through a tiny loop 0.1 mm by 0.1 mm?
    w3teih: {
      idea: "flux-steps", level: 2,
      typed: [
        { value: 120.8, why: "You divided by h/e, 4.14 × 10⁻¹⁵. For pairs the step is half of that.", mistake: "single-electrons", work: ["5 × 10⁻¹³ / (4.14 × 10⁻¹⁵) = 120.8"] },
        { value: 2415000, why: "The side has to be squared for the area. You took it once.", mistake: "changes-evenly", work: ["0.00005 × 10⁻⁴ / (2.07 × 10⁻¹⁵) = 2,415,000"] },
        { value: 241500, why: "A power of ten slipped. 0.1 mm is 10⁻⁴ m, and the area is 10⁻⁸ m².", mistake: "lost-power", work: ["0.00005 × 10⁻⁵ / (2.07 × 10⁻¹⁵) = 241,500"] },
      ],
      solution: ["Area first, in square meters: 10⁻⁴ × 10⁻⁴ = 10⁻⁸ m².", "Flux is field times area: 0.00005 × 10⁻⁸ = 5 × 10⁻¹³ T m².", "How often does one step fit in? 5 × 10⁻¹³ / (2.07 × 10⁻¹⁵) = 241.5. (With more digits of the step, 2.0678, it is 241.8. Both count as right.)"],
      sense: "So a loop smaller than a grain of salt divides the field of the Earth into more than two hundred parts, and each one can be counted.",
    },
    // A steady current runs through a superconducting wire of even thickness. What does a voltmeter show?
    z4oeji: {
      idea: "no-push", level: 1, options: [{ mistake: "needs-a-push" }, null, { mistake: "needs-a-push" }],
      solution: ["The current is steady, so the phase turns at the same rate all along the wire. Otherwise its slope would grow, and the current with it.", "This rate is ½ m v² + qφ. So that sum is the same at both points.", "The wire is evenly thick, so v is the same at both points.", "Then φ is the same too, and the voltmeter shows zero."],
      sense: "In plain words: nothing slows the pairs, so nothing has to push them.",
    },
    // A junction has a voltage of 0.00002 volts across it.
    pv1wbg: {
      idea: "one-junction", level: 1,
      typed: [
        { value: 4.83, why: "You used h/e, 4.14 × 10⁻¹⁵. Pairs carry 2e, so the current swings twice as often.", mistake: "single-electrons", work: ["2 × 10⁻⁵ / (4.14 × 10⁻¹⁵) = 4.83 × 10⁹"] },
        { value: 60.7, why: "That is the angle in radians that δ turns in a second. One swing is a full turn, 2π radians.", mistake: "turn-or-radian", work: ["9.66 × 2π = 60.7"] },
        { value: 0.1035, why: "The fraction is turned over. More voltage must give more swings.", mistake: "upside-down", work: ["2.07 × 10⁻¹⁵ / (2 × 10⁻⁵) = 1.035 × 10⁻¹⁰"] },
      ],
      solution: ["A voltage makes the two phases turn at different rates. The difference δ grows by qV/ħ in each second.", "One swing is one full turn of δ. So the number of swings in a second is qV/h, or V / (h/2e).", "0.00002 / (2.07 × 10⁻¹⁵) = 9.66 × 10⁹, or 9.66 billion. (With more digits, 2.0678, it is 9.67. Both count as right.)"],
      sense: "Compare: a millionth of a volt gives 0.483 billion. Here there are 20 of them, and 20 × 0.483 = 9.66.",
    },
    // The flux through a loop with two equal junctions is one half of a flux quantum.
    fofsaw: {
      idea: "two-junctions", level: 2, options: [{ mistake: "field-must-touch" }, { mistake: "currents-as-numbers" }, null],
      solution: ["Each junction carries J₀ times the sine of its own phase difference.", "The flux through the loop sets how far the two phases lie apart: a full turn for each flux quantum. For half a quantum that is half a turn.", "sin(δ + 180°) = −sin δ. So whatever the first junction lets through, the second sends back.", "The sum is zero for every δ. So no steady current passes unless a voltage drives the phases around."],
      sense: "Raise the flux to a whole quantum, and the full current is back. A blocked junction would not come back to life like this.",
    },
  },
};
