/** What the coach knows about the lesson on superconductivity. README.md in the folder above says how such a file is made. */
import { fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, num, PEOPLE, plus, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "law-switched-off", habit: "limits", name: "Thought the cold switches off a law",
    thinking: "A current that never stops seems to break the rules, so it looks as if some law must have been switched off, like the one that keeps electrons apart or the push between charges. And cold does stop a lot of things in daily life.",
    why: [
      "Look at what hasn't changed. Superconducting lead is as hard and heavy as before, and it doesn't collapse, because its electrons still exclude each other.",
      "The charge is still there too. The flux in a ring comes in steps of h/2e, and without a charge there would be no such steps, and no magnet would float.",
      "All the cold takes away is the heat that would shake the pairs apart. The laws go on as before, and it's those same laws that make the pairs.",
    ],
    fix: "Keep all the laws, and ask what they do when there's hardly any heat left to disturb things.",
    always: "Cold removes the shaking, never a law.",
  },
  {
    id: "needs-a-push", habit: "everyday", name: "Thought a current needs a push",
    thinking: "In every wire you've ever used, the current needs a voltage and stops when the battery is gone, and more current takes more voltage. That's Ohm's law, and in daily life it works very well.",
    why: [
      "An ordinary wire needs a battery because its electrons keep losing their motion at flaws and shaking atoms. It's like pedaling against the wind. Without any wind or friction, a bicycle on level ground would roll on by itself.",
      "In a ring of cold lead there's nothing like that wind. People have watched such currents for years, with no battery and no voltage. If there were a steady voltage, the pairs would just get faster and faster.",
    ],
    fix: "Ask what the voltage would have to make up for. If nothing holds the current back, a steady current needs no voltage at all.",
    always: "A voltage changes a supercurrent, but it isn't needed to keep one going.",
  },
  {
    id: "field-must-touch", habit: "cause", name: "Looked only for a field that touches",
    thinking: "A magnet can only push on a charge where its field is. So it makes sense to think that nothing happens where the magnetic field is zero, and that if something does happen, the field must have reached that place.",
    why: [
      "But switch on a long coil. Its magnetic field stays inside, and still a ring of wire around the outside gets a current, because there's an electric field out there while the magnetic field grows. That's how a transformer works.",
      "For waves, A matters even when nothing pushes. Send electrons past a hidden coil on both sides, and their stripes shift, although they never meet its magnetic field.",
    ],
    fix: "Ask how much flux goes through the loop, or how A changes. The field on the path itself is only part of the story.",
    always: "Ask about the flux through the loop, not just the field on the path.",
  },
  {
    id: "one-momentum", habit: "names", name: "Took the two momenta for one",
    thinking: "You've used mass times velocity for momentum since the first lessons, and the momentum of a wave comes from its wavelength. Without a magnet the two are the same number, so you never had a reason to tell them apart.",
    why: [
      "Put a charged particle at rest next to a coil and switch the coil on in an instant. The particle gets a kick and moves, so if you caught it, you'd feel it. But its wave had no time to change, so its phase is still the same everywhere.",
      "So one momentum has changed and the other hasn't, and the difference is qA. What you'd feel in your hand is mv. What the turning of the wave shows is mv + qA.",
    ],
    fix: "Say which momentum you mean: mv for the motion, or P = mv + qA for how fast the phase turns.",
    always: "P is the turning of the phase. Take away qA, and mv is left.",
  },
  {
    id: "resistance-is-all", habit: "names", name: "Took zero resistance for the whole story",
    thinking: "Zero resistance is what superconductors are famous for, so it's natural to expect that everything they do with a magnet follows from that one fact.",
    why: [
      "Let's see what zero resistance would do on its own. When a field changes, it starts currents that never die, and they hold off the change. So a field that's in the metal stays in, and a new one stays out. A steady field would never get pushed out.",
      "But if you cool lead in a steady field, the field does go out. Nothing changed that could have started a current, so something else must be driving it. It's the shared wave, whose current follows A itself.",
    ],
    fix: "Ask whether the field is changing. Zero resistance only responds to a change, but the shared wave responds to the field itself.",
    always: "Zero resistance keeps a field as it is. The shared wave pushes it out.",
  },
  {
    id: "steps-elsewhere", habit: "cause", name: "Looked for the steps in the wrong place",
    thinking: "The flux comes in steps, so you looked for the reason in something close at hand, like the small size of the ring, since small things such as atoms have steps, or the strengths that magnets come in.",
    why: [
      "Turn up the current in a coil slowly, and its field grows smoothly through every value. So the steps don't come from the magnet.",
      "They don't come from the size of the ring either. A ring as wide as your hand has steps exactly as big as those of the tiniest ring. The Earth's field alone sends about a hundred million of them through it, so nobody notices one more or one less.",
    ],
    fix: "Follow the phase once around the hole. It has to match when it gets back to the start, so only whole turns are possible.",
    always: "Steps come from a wave that has to fit onto itself.",
  },
  {
    id: "single-electrons", habit: "part", name: "Counted single electrons, not pairs",
    thinking: "It's electrons that carry the current, and you know their charge and mass well. So you put in the numbers for one of them.",
    why: [
      "The flux steps in a ring show what's really moving there. For single electrons they'd be h/e, but when two groups measured them in 1961, they were half as big. Half the step means twice the charge.",
      "It's the pair as a whole that shares the wave. So the charge that turns the phase is 2e, and the mass that moves is 2m.",
    ],
    fix: "Before you calculate, write down q = 2e = 3.2 × 10⁻¹⁹ C and m = 1.82 × 10⁻³⁰ kg.",
    always: "In a superconductor, think in pairs: twice the charge and twice the mass.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the formula around",
    thinking: "You had the right pieces, but one of them ended up on the wrong side of the fraction, or its partner took its place, like a cosine for a sine. That happens easily when the numbers are so tiny or huge that no result looks familiar.",
    why: [
      "Asking in words helps. Does a bigger hole need more field for one step, or less? The same flux spread over more area makes a weaker field, so the area goes in the denominator.",
      "Or take the charge. Twice the charge turns the phase twice as fast, so half the flux is enough for a full turn. That puts the charge in the denominator too.",
    ],
    fix: "Before you put in numbers, ask yourself: if I double this one, should the answer go up or down?",
    always: "Double one number in your head. Does the answer move the right way?",
  },
  {
    id: "lost-power", habit: "units", name: "Lost a power of ten",
    thinking: "This lesson mixes millimeters, nanometers, millionths of a volt and 10⁻¹⁵, so there are a lot of conversions. One of them got left out or done twice.",
    why: [
      "Areas are the worst. A millimeter is 10⁻³ m, but a square millimeter is 10⁻³ × 10⁻³ = 10⁻⁶ square meters. If you use 10⁻³ for it, your answer is off by a factor of a thousand.",
      "It helps to compare with something you know. One flux step through a 1 mm square is about 2 billionths of a tesla, far less than the Earth's field. If you get a whole tesla, a power of ten has slipped.",
    ],
    fix: "Write every number in meters, volts and teslas, with its power of ten. Work out the powers first and the digits after that.",
    always: "Go to meters first, and for an area, square the power of ten too.",
  },
  {
    id: "turn-or-radian", habit: "names", name: "Mixed up turns and radians",
    thinking: "h and ħ look almost the same and mean almost the same, and so do a full turn and its angle in radians. It's easy to pair one with the wrong partner.",
    why: [
      "A full turn is 2π radians, a bit more than 6. Since h = 2πħ, h goes with full turns and ħ goes with radians. If you count whole turns but use ħ, you're off by a factor of 6.28.",
      "Try it on the ring. If the phase makes one full turn, the step is h/q. In radians the turn is 2π, so the step is 2π × ħ/q, which is the same number.",
    ],
    fix: "Ask what's being counted. For whole turns, swings or wavelengths, use h. For an angle in radians, use ħ.",
    always: "Whole turns go with h, radians with ħ.",
  },
  {
    id: "changes-evenly", habit: "scaling", name: "Assumed it changes evenly",
    thinking: "Twice as much of one thing gives twice as much of the other, or every step takes away the same amount. That's how prices work and how a candle burns down, so it's a natural first guess.",
    why: [
      "Go into the metal layer by layer. Each layer lets through the same share of what reaches it: 37% is left after the first λ, 37% of that, or 14%, after the second, and 5% after the third. If the same amount went each time, the field would hit zero at some depth and then turn negative.",
      "Other rules here have squares and roots in them. The number of pairs goes with 1/λ², so a quarter of the pairs only makes λ twice as long. And a hole that's twice as wide has four times the area.",
    ],
    fix: "Write down the rule first, and see how the quantity enters it: in a power of e, as a square, or under a root.",
    always: "Before you scale anything, look for a power, a square or a root.",
  },
  {
    id: "rule-for-one", habit: "limits", name: "Used a rule outside its case",
    thinking: "You know a rule that works in one case, like a single electron, a thick piece of metal or two equal junctions, and you carried it over to this one. Often that works fine.",
    why: [
      "Think of the sign when two things swap places. An electron brings a minus. A pair brings two of them, which make a plus, and a group of three brings a minus again. So the rule for one part isn't the rule for the whole.",
      "Or take the rule that nothing gets through two equal junctions at half a flux quantum. If one junction is twice as strong as the other, the weaker one can only cancel half of it, and the other half still gets through.",
    ],
    fix: "Say what the rule was made for: how many electrons, which charge, one surface or two, equal junctions or not. Then check whether that's what you have here.",
    always: "Before you use a rule, say which case it was made for.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "Your number is right, and you did need it on the way. It took some work to get there, so it feels like the answer.",
    why: [
      "The unit gives it away. Flux steps are a count, a field is in teslas, and a depth is in nanometers. If the question asks for a depth and you have a number of λ's, there's one step left.",
      "Or put the number back into the story. Knowing that the phase has turned 3.8 times doesn't tell you the current yet, because the current depends on where the arrow points now.",
    ],
    fix: "Say what your number is, with its unit, and compare that with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "currents-as-numbers", habit: "adding", name: "Added currents without their phases",
    thinking: "There are two branches, and the junction in each one can carry a current. So it seems that together they should always carry twice as much, and if less gets through, something must be wrong with a junction.",
    why: [
      "In two ordinary pipes the amounts do add up like that. But here each current is J₀ times the sine of a phase, so it can also run backward, and the flux through the loop sets how far apart the two phases are.",
      "At half a flux quantum they're half a turn apart. If the first current goes as sin δ, the second goes as −sin δ. Both junctions work as well as ever, but all the pairs do is run around the loop.",
    ],
    fix: "Find the phase at each junction first. Then take the two sines, and add them at the very end.",
    always: "First the angle between the two paths, then the sum.",
  },
  {
    id: "tight-pair", habit: "picture", name: "Pictured a pair as a tiny molecule",
    thinking: "The word “pair” makes you think of two little balls holding on to each other, like the two atoms in an oxygen molecule. For molecules that's a good picture.",
    why: [
      "But in lead or tin, the two electrons of a pair are about a hundred to a thousand nanometers apart, and about a million other pairs have their centers in between. Think of a crowded dance floor where the partners dance far apart, but all to the same beat.",
      "Their attraction is also very weak. Alone in empty space, the two wouldn't stay together at all. It only works because other electrons fill up all the states below them.",
    ],
    fix: "Think of a pair as a state that two electrons share, moving in step, and not as a small object.",
    always: "A pair is wide and weak, and it needs the crowd around it.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a minus sign",
    thinking: "You had the right pieces, but a minus sign got lost. There are plenty of places for that here: the charge of the electron, E = −(rate of change of A), and v = (ħ × slope of θ − qA)/m.",
    why: [
      "That minus matters. The current in the skin runs against A, so its field works against the field from outside. With a plus the two would help each other, and the field would grow inside the metal instead of dying away.",
      "The kick has one too. When a coil is switched on, a positive charge next to it gets pushed against the direction of the coil's current.",
    ],
    fix: "Choose which direction is plus, and carry the signs of the charge and of A through every line.",
    always: "Write down the signs of q and A every time.",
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
    spot: "The question asks why electrons can share a state, what holds a pair together or breaks it, or what a crowd of pairs can do that single electrons can't.",
    teach: [
      "Put a coin on the table, heads up, and play a game: whenever two people swap places, you turn the coin over. After one swap it shows tails. Now let two couples swap places. Both partners move, so you turn the coin twice, and it's heads again. If heads is plus and tails is minus, that's the whole rule. Swapping two fermions gives a minus, swapping two pairs gives a plus, and all that matters is whether the number is even or odd.",
      "Things that swap with a plus are bosons, and bosons like company. The more of them there are in a state, the more likely the next one is to join. So in the cold, nearly all the pairs end up in one and the same state. That doesn't break the rule for single electrons, which still holds for every one of them.",
      "But what makes a pair? An electron runs by and pulls the heavy atoms a little toward its path. They're slow, so by the time they've moved, it's long gone, and the next electron finds a spot that's slightly more positive. That attraction is so weak that it only works in the cold, and only because the states below are already full.",
      "Once all the pairs are in one state, a flaw can't take the motion away from just one of them. It would have to break the pair, or change the motion of all of them at once. That's why nothing slows the current.",
    ],
    see: {
      demo: { plot: "crowd" },
      guess: "Five particles are already in a state. Compared with an empty state, how much more likely is the next one to join? Make a guess for bosons and one for electrons, then read it off at 5 and at 20.",
      saw: "With 5 already there, a boson is 6 times as likely to join, and with 20 it's 21 times. An electron can't join at all. Pairs act like bosons, and in cold lead there are already billions of billions of them in the state, so nearly all the rest get drawn in too.",
    },
    plan: [
      "Count the fermions. An even number acts like a boson, an odd number like a fermion.",
      "Ask what could break the pair, such as heat, a big enough portion of energy or a strong field.",
      "Ask whether the particles can lose their motion one at a time. Single electrons in a metal can, but pairs in the shared state can't.",
    ],
    say: {
      ask: "Two electrons can never be in the same state. So how can billions of them share one in cold lead?",
      points: ["The electrons form pairs", "Swapping two pairs swaps electrons twice, and minus times minus is plus", "So pairs act like bosons, and bosons crowd into one state", "The rule for single electrons still holds"],
      model: "They do it in pairs. When two electrons swap places, the amplitude changes sign, and that's why they exclude each other. When two pairs swap places, you've swapped electrons twice, so the sign changes twice and you're back where you started. That makes a pair act like a boson, and bosons love to gather in one state. The electrons inside the pairs still follow their old rule the whole time.",
    },
    step: "All in one state",
    before: { lesson: "identical-particles", what: "why some particles exclude each other and others like to be together" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, parts, n] = r.pick([["A helium-4 atom", "2 protons, 2 neutrons and 2 electrons", 6], ["A helium-3 atom", "2 protons, 1 neutron and 2 electrons", 5], ["A lithium-7 atom", "3 protons, 4 neutrons and 3 electrons", 10], ["A lithium-6 atom", "3 protons, 3 neutrons and 3 electrons", 9], ["An ordinary hydrogen atom", "1 proton and 1 electron", 2], ["An atom of heavy hydrogen", "1 proton, 1 neutron and 1 electron", 3], ["A sodium-23 atom", "11 protons, 12 neutrons and 11 electrons", 34], ["A nucleus of heavy hydrogen", "1 proton and 1 neutron", 2], ["A nucleus of helium-3", "2 protons and 1 neutron", 3], ["A rubidium-87 atom", "37 protons, 50 neutrons and 37 electrons", 124]] as const), even = n % 2 === 0;
          return {
            question: `${thing} is made of ${parts}, and all of these are fermions. Can lots of identical ones gather in one and the same state?`,
            right: [even ? `Yes, because ${n} is even` : `No, because ${n} is odd`, `Swapping two of them means ${n} swaps of fermions. Each one brings a minus sign, and ${n} minus signs make a ${even ? "plus" : "minus"}.`],
            wrong: [[even ? "No, because they're made of fermions" : "Yes, because so many parts together always act like a boson", even ? "What counts is the sign when two whole ones swap places, and an even number of minus signs makes a plus." : "The number of parts doesn't matter by itself, only whether it's even. Here one minus sign is left over.", "rule-for-one"], [even ? "Only if the cold switches off the rule for fermions" : "Yes, if it's cold enough to switch off the rule for fermions", "That rule never gets switched off. The question is only what it says about the whole thing.", "law-switched-off"]],
            solution: ["Let two of them swap places. Then each part of one swaps with its twin in the other.", `That's ${n} swaps of fermions, and each one brings a minus sign.`, `${n} minus signs make a ${even ? "plus, so the whole thing acts like a boson, and bosons can share a state." : "minus, so the whole thing acts like a fermion, and two of those can never share a state."}`],
            sense: "A pair of electrons is the simplest case: two swaps, two minus signs, and so a plus.",
            because: even ? `Group the parts two by two. Every couple gives a plus, and with ${n} parts nothing is left over.` : "Group the parts two by two. Every couple gives a plus, but one part is left on its own, and it brings a minus.",
          };
        },
        (r) => {
          const metal = r.pick(METALS), who = r.pick(PEOPLE);
          return {
            question: `${who} asks: “Electrons exclude each other. So how can billions of them share one state in cold ${metal}?” What do you say?`,
            right: ["They form pairs, and a pair acts like a boson", "Swapping two pairs gives two minus signs, and those make a plus."],
            wrong: [["The cold switches off the rule", "The rule holds for every electron at every temperature. Without it, the metal would collapse.", "law-switched-off"], ["They lose their charge, so nothing keeps them apart", "It isn't their charge that makes electrons exclude each other. And they still have it, because a pair carries 2e.", "law-switched-off"]],
            solution: ["For single electrons the rule stands, and no two of them can be in one state.", "In the cold they form pairs. When two pairs swap places, electrons are swapped twice, so the sign changes twice.", "That leaves a plus, just as for bosons, and bosons can share a state."],
            sense: "Meanwhile the same electrons still fill the levels of the metal two by two, as the rule demands.",
            because: "Light shows that things can crowd into one state when swapping them gives a plus. In a laser beam, billions of photons do just that.",
          };
        },
        (r) => {
          const [metal, limit] = r.pick([["Lead", 7.2], ["Tin", 3.7], ["Mercury", 4.2], ["Niobium", 9.3], ["Indium", 3.4]] as const), up = r.pick([15, 20, 25]);
          return {
            question: `${metal} has no resistance below ${limit} degrees above absolute zero. You warm a piece of it from 2 to ${up} degrees. What happens to the pairs?`,
            right: ["Heat breaks them up into single electrons", `Breaking a pair takes only one to three thousandths of an electronvolt, and at ${up} degrees there's plenty of heat to do that.`],
            wrong: [["They stay together but bump into the atoms more often", "If the pairs were still in their shared state, no bump could slow them down. It's the pairs themselves that are gone.", "tight-pair"], ["They become fermions because the rule is switched on again", "The rule was never off. The pairs come apart, and then each electron has to follow it on its own.", "law-switched-off"]],
            solution: ["A pair is held together very weakly, by one to three thousandths of an electronvolt.", "The warmer the metal is, the larger the portions of energy that the shaking hands out.", `Above ${limit} degrees there are no pairs left. Every electron is on its own, and the resistance is back.`],
            sense: "If you cool it again, the pairs come back. Nothing in the metal has been damaged.",
            because: "Light can do it too. Shine light with a little more than this energy on the cold metal, and pairs break. So it's the energy that matters.",
          };
        },
        (r) => {
          const metal = r.pick(["lead", "tin", "aluminum", "indium"]);
          return {
            question: `Think of one pair of electrons in cold ${metal}. What does it look like?`,
            right: ["Two electrons hundreds of atoms apart, with a million other pairs in between", "The attraction is weak, so the wave the two share is wide, and the pairs overlap."],
            wrong: [["Two electrons sitting side by side, a bit like the two atoms in a small molecule", "Holding them that close would take a strong attraction, and this one is very weak.", "tight-pair"], ["Two electrons that have merged into one new particle that doesn't have any charge", "Both electrons are still there with their charge, so a pair carries 2e.", "law-switched-off"]],
            solution: ["A small wave has to bend sharply, and that costs energy of motion.", "The attraction between the two electrons is far too weak to pay for a small wave.", "So the pair is wide, about a hundred to a thousand nanometers in simple metals. The atoms are only about 0.3 nanometers apart."],
            sense: "The pairs overlap so much that they have to move in step.",
            because: "Breaking a pair takes only about a thousandth of an electronvolt. A real molecule of two atoms takes thousands of times more, and that goes with its small size.",
          };
        },
      ],
      2: [
        (r) => {
          const [metal, light, heavy] = r.pick([["mercury", 198, 204], ["tin", 116, 124], ["lead", 204, 208]] as const);
          return {
            question: `Two pieces of ${metal} differ only in their atoms, which have the mass ${light} in one piece and ${heavy} in the other. The heavier piece has to be slightly colder to become superconducting. What does that show?`,
            right: ["The motion of the atoms helps to make the pairs", "The electrons are the same in both pieces. The only difference is that the heavier atoms move more slowly."],
            wrong: [["Every pair holds on to an atom, so it's heavier there", "A pair is just two electrons. All the atoms do is pass the attraction from one to the other.", "tight-pair"], ["Its electrons have less charge, so they attract less", "Electrons have the same charge everywhere. Only the nuclei differ, by a few neutrons.", "law-switched-off"]],
            solution: ["Atoms of one element with different masses still have the same number of protons and electrons.", "So everything that has to do with charge is the same, and the only difference is how fast the atoms can move.", "Still, the temperature is different. So the pairs need the moving atoms, which pass the attraction from one electron to the other."],
            sense: "The change in temperature is small, and so is the change in mass.",
            because: "If the electrons attracted each other without any help, the mass of the atoms wouldn't matter, and both pieces would need the same temperature.",
          };
        },
        (r) => {
          const metal = r.pick(METALS), flaw = r.pick(["a missing atom", "a foreign atom", "the boundary between two grains of the metal", "a scratch on the surface"]);
          return {
            question: `A current runs through cold superconducting ${metal} and meets ${flaw}. In warm metal, a flaw like that takes away some of the motion. Why doesn't it here?`,
            right: ["One pair can't lose motion unless all of them do", "A flaw pushes at one spot. It can't change the motion of billions of billions of pairs at once, and it doesn't have the energy to break one."],
            wrong: [["The pairs are so small that they slip past the flaw", "They're the opposite of small, because a pair is hundreds of atoms wide. They feel the flaw, but they can't lose motion to it one at a time.", "tight-pair"], ["In the cold, the flaw no longer pushes on electrons", "It pushes just as before. When the metal is a little too warm for pairs, the same flaw does cause resistance.", "law-switched-off"]],
            solution: ["In warm metal each electron is on its own. A flaw throws one of them off course, then the next, and the current gets worn down.", "In the shared state, a pair can only leave the crowd if it's broken, and the cold metal doesn't have the energy for that.", "The only other way is for all the pairs to change their motion at once, and no single flaw can do that."],
            sense: "Superconducting wire is even made with lots of flaws on purpose. They hold the threads of magnetic field in place.",
            because: "The current in a ring of this metal lasts for years, and every ring is full of flaws. So flaws can't be what stops it.",
          };
        },
        (r) => {
          const metal = r.pick(METALS), who = r.pick(PEOPLE);
          return {
            question: `${who} says: “Two electrons in empty space push each other away, so two of them in ${metal} can never attract each other.” What's missing?`,
            right: ["The atoms, which pass an attraction from one to the other", "The first electron pulls them together a little, and they then attract the second one. Since they're slow, the first electron is far away by then, and its push is hardly felt."],
            wrong: [["The cold, which turns the push between charges into a pull", "Charges follow the same law at every temperature. The attraction comes by a detour through the atoms.", "law-switched-off"], ["The magnetic pull, which joins charges that move side by side", "That pull is always weaker than their electric push. The help comes from the atoms.", "field-must-touch"]],
            solution: ["The first electron runs by and pulls the positive atoms a little toward its path.", "They're heavy and slow to respond, so by the time they've moved closer together, the electron is long gone.", "For a moment the spot is a little more positive, and that attracts the second electron."],
            sense: "It's like two people on a soft mattress. One of them makes a hollow, and the other one rolls toward it.",
            because: "If you make the same metal out of heavier atoms, it has to be slightly colder to become superconducting. That only makes sense if the atoms take part.",
          };
        },
        (r) => {
          const metal = r.pick(METALS), other = r.pick(["two electrons in an empty box", "two electrons between the stars", "two electrons in a glass tube without air"]);
          return {
            question: `The attraction between two electrons in ${metal} is very weak. It wouldn't be enough to make a pair out of ${other}. Why is it enough in the metal?`,
            right: ["The states below are filled, so pairing costs little", "The electrons at the top are moving fast anyway, so to form a pair they only have to mix in some empty states just above them."],
            wrong: [["The metal squeezes the two electrons close together", "They aren't close together at all. A pair is hundreds of atoms wide.", "tight-pair"], ["In the metal, the electrons don't have any charge", "They do, and it's even what pulls the atoms along.", "law-switched-off"]],
            solution: ["To stay together, two electrons need a wave that doesn't spread out forever. A wave like that is bent, and bending costs energy of motion.", "Two electrons on their own can't pay that price with such a weak attraction.", "In a metal the states are filled from the bottom up, two electrons in each. The ones at the top have that energy of motion whether they pair up or not, and mixing in the states just above costs almost nothing."],
            sense: "So a pair isn't a private matter. It needs a sea of other electrons underneath it.",
            because: "Cooper calculated it for two electrons on top of a filled sea, and any attraction gave a pair, however weak. Without the sea, a weak one gives none.",
          };
        },
      ],
      3: [
        (r) => {
          const [good, poor] = r.pick([["Copper", "lead"], ["Silver", "tin"], ["Gold", "lead"], ["Copper", "mercury"]] as const);
          return {
            question: `At room temperature, ${good.toLowerCase()} conducts much better than ${poor}. But it's ${poor} that becomes superconducting, and ${good.toLowerCase()} doesn't. How can that be?`,
            right: ["The link to the atoms that gives resistance when it's warm makes pairs when it's cold", `In ${good.toLowerCase()}, electrons and atoms hardly affect each other. That's good for a warm wire but bad for making pairs.`],
            wrong: [["The best conductor should become superconducting first, so someone must have measured it wrong", "Those are two different ways to conduct. One works best when the electrons are left alone, and the other one needs pairs.", "resistance-is-all"], [`The electrons in ${good.toLowerCase()} are a different kind that doesn't follow the rule for fermions`, "Electrons are the same everywhere. What differs is how strongly the atoms respond to them.", "law-switched-off"]],
            solution: ["In a warm metal, resistance comes from shaking atoms that throw electrons off course. The more strongly atoms and electrons affect each other, the more resistance there is.", "Pairs come from that same link: an electron pulls the atoms, and the atoms pull the next electron.", `So a strong link makes a poor wire when it's warm and good pairs when it's cold. ${capital(poor)} has a strong link, and ${good.toLowerCase()} has hardly any.`],
            sense: "The best superconductors are rather poor conductors at room temperature. The ceramics with copper and oxygen hardly look like metals at all.",
            because: "Go through the elements: silver, copper and gold are the three best conductors at room temperature, and nobody has seen any of them become superconducting at normal pressure.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), first = r.chance(0.5);
          return {
            question: first
              ? "Liquid helium-4 flows without friction below 2.2 degrees above absolute zero. Helium-3 has to be about a thousand times colder, although its atoms push and pull on each other in almost the same way. Why such a big difference?"
              : `${who} cools two bottles of helium. The helium-4 atoms have 2 neutrons, and the helium-3 atoms only 1. The first liquid flows without friction below 2.2 degrees, but the second only below 0.0025 degrees. What has to happen in the second one first?`,
            right: ["The atoms of helium-3 have to form pairs first", "Each atom has 5 fermions in it, an odd number, so only two of them together act like a boson."],
            wrong: [["The atoms of helium-3 have to lose a neutron first", "Atoms don't lose neutrons in the cold. They pair up just as they are.", "law-switched-off"], ["Helium-3 is lighter, so it shakes more when it's cold", "That makes a small difference, but not a factor of a thousand. What counts is even or odd.", "changes-evenly"]],
            solution: ["Count the fermions. Helium-4 has 2 + 2 + 2 = 6, an even number, so its atoms act like bosons and can share a state just as they are.", "Helium-3 has 2 + 1 + 2 = 5, an odd number, so its atoms exclude each other, just as electrons do.", "That's why they need pairs, like the electrons in a metal. The attraction that makes these pairs is very weak, so it has to be extremely cold."],
            sense: "It's the same story as in lead, with whole atoms instead of electrons.",
            because: "If only the mass mattered, the two temperatures would differ by about as much as 3 and 4 do.",
          };
        },
        (r) => {
          const [metal, gap] = r.pick([["lead", 2.7], ["tin", 1.15], ["aluminum", 0.35], ["niobium", 3], ["mercury", 1.65]] as const), above = r.chance(0.5), quantum = round(gap * (above ? r.pick([1.3, 1.6, 2, 3]) : r.pick([0.3, 0.5, 0.7])), 2);
          return {
            question: `Breaking one pair in very cold ${metal} takes ${gap} thousandths of an electronvolt. You shine very weak radiation on it, and each photon carries ${quantum === 1 ? "one thousandth" : `${num(quantum)} thousandths`}. Do the pairs absorb it?`,
            right: [above ? "Yes, each photon has enough energy to break a pair" : "No, one photon has too little energy to break a pair", above ? `${num(quantum)} is more than ${gap}, and what's left over goes into the motion of the two electrons.` : `${num(quantum)} is less than ${gap}, and there's no such thing as breaking a pair a little.`],
            wrong: [[above ? "No, because nothing at all can disturb the shared state" : "Yes, because two or three weak photons add up and break a pair", above ? "A flaw can't, but a big enough portion of energy can break a pair." : "You could shake two balls on a spring loose bit by bit. But a pair takes one whole portion or nothing, and in weak light the photons come one at a time.", above ? "rule-for-one" : "tight-pair"], [above ? "No, the cold keeps electrons from taking up any energy" : "Yes, because electrons in a metal take up energy of any size", above ? "Electrons take up energy at any temperature, as long as there's a state for them to go to." : "Single electrons in a warm metal do. Here they're in pairs, and there's a gap to get across.", above ? "law-switched-off" : "rule-for-one"]],
            solution: [`A pair is either whole or broken, and breaking it takes ${gap} thousandths of an electronvolt.`, `One photon brings ${num(quantum)}.`, above ? "That's enough, so the photon can be absorbed, and a pair comes apart." : "That isn't enough, so the photon can't do anything and is reflected."],
            sense: "This is how the gap was measured. As you raise the frequency of the radiation, the cold metal suddenly starts to absorb it.",
            because: above ? "Detectors for faint radiation from space work this way. They count the pairs that get broken." : "There are boxes of cold metal that make use of this. Microwaves of low energy bounce around in them billions of times before they're lost.",
          };
        },
        (r) => {
          const [one, crowd] = r.pick([["one electron in an atom", "the pairs in a lump of lead"], ["one electron that flies through two slits", "the pairs in a superconducting wire"], ["one photon", "the pairs in a ring of tin"]] as const);
          return {
            question: `For ${one}, |ψ|² is only a chance. For ${crowd}, it's a density that you could read off a meter. What makes the difference?`,
            right: ["So many pairs share one state that the chance becomes a real density", "The chance times that huge number of pairs is what's really there. One coin toss tells you nothing, but out of a billion tosses, almost exactly half are heads."],
            wrong: [["Pairs follow the laws of ordinary matter and no longer those of quantum mechanics", "It's the same law and the same ψ. Only the number has changed.", "law-switched-off"], ["Pairs are so large that you can see them", "Nobody can see a single pair. What you measure is the whole crowd.", "tight-pair"]],
            solution: [`With ${one}, you either find it here or you don't, and |ψ|² tells you how often you will.`, "Now put a huge number of things into the same state, so that each one has the same chance to be in a certain place.", "The number you find there is the chance times the number of things, and it hardly varies. So |ψ|² becomes a real density, and the slope of the phase becomes a real current."],
            sense: "Radio waves work the same way. The field that an antenna picks up is the amplitude of a huge number of photons.",
            because: "When you toss N coins, chance makes the count vary by only about √N. For 10²² pairs, that's one part in a hundred billion.",
          };
        },
      ],
    }),
  },
  {
    id: "two-momenta", name: "What the phase says about the motion",
    spot: "The phase of a wave turns along a wire, or a charge is somewhere with an A, and you're asked for a velocity, a momentum or a current.",
    teach: [
      "Imagine the wave as a rope with a painted stripe winding around it. How tightly the stripe winds is the momentum of the wave, P. If there's no magnet near the rope, a tight winding means fast motion, and one full turn in the length L gives a speed of h/(m L).",
      "Now bring in a magnet. The arrows of A wind the stripe a little all by themselves, by qA/ħ per meter, and that part has nothing to do with motion. So you have to take it away before you can read off the speed: m v = P − qA.",
      "It works the other way around too. Put a charge at rest next to a coil and switch the coil on in an instant. The stripe has no time to change, but now there's an A, and the winding that belongs to it is missing. So the charge must be moving, with m v = −qA. You get the same answer the old way, because switching on the coil makes an electric field, and that field gives the charge exactly this kick.",
    ],
    see: {
      demo: { plot: "coilpotential" },
      guess: "The coil has a radius of 2 cm. Go outside it, to 4 cm from its axis. How strong is the magnetic field B there? And is A gone out there too?",
      saw: "B is zero everywhere outside. But at 4 cm A still has half of its largest value, and at 10 cm it has 20%. A charge at rest out there gets the kick −qA when the coil is switched on, although it never meets B. That's the same A as in P = m v + qA.",
    },
    plan: [
      "Which charge and mass do you need? For pairs, q = 2e and m = 1.82 × 10⁻³⁰ kg. A single particle has its own.",
      "How fast does the phase turn along the path? N full turns in the length L give P = h N/L.",
      "Is there an A along the path? Then subtract q A from P.",
      "Divide by the mass to get the velocity. For a current, multiply pairs per volume × charge × speed × cross section.",
    ],
    say: {
      ask: "What's the difference between the momentum you feel and the momentum of the wave?",
      points: ["What you feel is mass times velocity", "The wave shows how fast its phase turns from place to place", "When there's an A, they differ by q A", "Without A they're the same"],
      model: "When something hits me, what I feel is its mass times its velocity. The momentum of the wave is ħ times how fast the phase turns from place to place. With no magnet around, the two are the same. But if there's an A, part of the turning comes from A and has nothing to do with motion. So to get the velocity, I subtract qA from the momentum of the wave and divide by the mass.",
    },
    step: "Side by side",
    before: { lesson: "vector-potential", what: "the arrows of A around a coil, and how they turn the phase of a charge" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const N = r.int(1, 12), mm = r.pick([0.2, 0.4, 0.5, 0.8, 1, 1.5, 2, 2.5, 3, 4, 5]), thing = r.pick(["thin superconducting wire", "thin strip of cold niobium", "thin thread of cold tin", "thin strip of cold aluminum"]), v = (H * N) / (M * mm * 1e-3);
        if (v > 12 || v < 0.05 || Math.abs(round(N / mm, 3) - N / mm) > 1e-9) return null;
        const turns = N === 1 ? "one full turn" : `${N} full turns`, back = r.chance(0.35), long = round(v, 2), one = (H / (M * long)) * 1000;
        if (back) return {
          question: `In ${an(thing)}, the pairs drift at ${num(long)} m/s. There's no magnet nearby. Over how many millimeters does the phase of the pairs make one full turn? (h = 6.63 × 10⁻³⁴, mass of a pair 1.82 × 10⁻³⁰ kg)`,
          right: { value: one, why: `One turn in the length L means m v = h/L. So L = 6.63 × 10⁻³⁴ / (1.82 × 10⁻³⁰ × ${num(long)}) = ${num(one / 1000)} m.` },
          wrong: [
            { value: 2 * one, why: "You used the mass of one electron. The wave belongs to pairs, and they have twice the mass.", mistake: "single-electrons", work: [`6.63 × 10⁻³⁴ / (9.1 × 10⁻³¹ × ${num(long)}) = ${num((2 * one) / 1000)} m`] },
            { value: one / (2 * Math.PI), why: "Over this length the phase turns by just one radian. A full turn is 2π radians.", mistake: "turn-or-radian", work: [`ħ / (m v) = ${num(one / 2000 / Math.PI)} m`] },
            { value: (H / M) * long * 1000, why: "You multiplied by the speed. But the faster the pairs go, the shorter the length for one turn.", mistake: "upside-down", work: [`6.63 × 10⁻³⁴ × ${num(long)} / (1.82 × 10⁻³⁰) = ${num((H / M) * long)} m`] },
          ],
          typed: { unit: "mm", hint: "This is de Broglie's rule: one full turn of the phase in the length L goes with m v = h/L." },
          solution: ["The length in which the phase makes one full turn is the wavelength, and it goes with m v = h/L.", `So L = h/(m v) = 6.63 × 10⁻³⁴ / (1.82 × 10⁻³⁰ × ${num(long)}) = ${num(one / 1000)} m, or ${num(one)} mm.`],
          sense: "In an atom, the wavelength of an electron is less than a nanometer. These pairs are so slow that their wavelength is long enough to see.",
          // Let the phase turn by m v / ħ for each meter, and see where it has gone around once.
          proof: () => solve((L) => (M * long * L * 1e-3) / (H / (2 * Math.PI)) - 2 * Math.PI, 0, 1e4),
        };
        return {
          question: `Along ${num(mm)} mm of ${an(thing)}, the phase of the pairs makes ${turns}. There's no magnet nearby. How fast do the pairs drift? (h = 6.63 × 10⁻³⁴, mass of a pair 1.82 × 10⁻³⁰ kg)`,
          right: { value: v, why: `${N === 1 ? "One turn" : `${N} turns`} in ${num(mm)} mm ${N === 1 ? "is" : "are"} ${num(N / mm)} per millimeter. So m v = 6.63 × 10⁻³⁴ × ${num((N / mm) * 1000)}, and v = ${num(v)} m/s.` },
          wrong: [
            { value: 2 * v, why: "You used the mass of one electron. Here a pair moves as one, with twice the mass.", mistake: "single-electrons", work: [`6.63 × 10⁻³⁴ × ${num((N / mm) * 1000)} / (9.1 × 10⁻³¹) = ${num(2 * v)}`] },
            { value: v / (2 * Math.PI), why: "ħ goes with radians. You counted full turns, and those go with h.", mistake: "turn-or-radian", work: [`1.05 × 10⁻³⁴ × ${num((N / mm) * 1000)} / (1.82 × 10⁻³⁰) = ${num(v / 2 / Math.PI)}`] },
            ...(N > 1 ? [{ value: v / N, why: `That's the speed for one turn in this length, but there are ${N}.`, mistake: "stopped-early", work: [`6.63 × 10⁻³⁴ / (1.82 × 10⁻³⁰ × ${num(mm / 1000)}) = ${num(v / N)}`] }] : []),
            { value: ((H / M) * mm * 1000) / N, why: "You divided the length by the turns. What counts is how many turns there are in each millimeter, so divide the other way around.", mistake: "upside-down", work: [`${num(mm)} / ${N} = ${num(mm / N)}, taken as turns per millimeter`, `6.63 × 10⁻³⁴ × ${num((mm / N) * 1000)} / (1.82 × 10⁻³⁰) = ${num(((H / M) * mm * 1000) / N)}`] },
          ],
          typed: { unit: "m/s", hint: "How many full turns are there in one meter? Multiply by h to get the momentum, then divide by the mass of a pair." },
          solution: [`Full turns per meter: ${N} / ${low(mm / 1000)} = ${num((N / mm) * 1000)}.`, `There's no A, so the momentum of the wave is just m v. For full turns it's h × turns per meter: 6.63 × 10⁻³⁴ × ${num((N / mm) * 1000)} = ${num(M * v)} kg·m/s.`, `v = ${num(M * v)} / (1.82 × 10⁻³⁰) = ${num(v)} m/s.`],
          sense: `${v < 3 ? "For comparison, a person walks at about 1.4 m/s. " : ""}The pairs aren't fast, but there are billions of billions of them in every cubic millimeter.`,
          // Walk along the wire in small pieces, turn the phase by m v dx / ħ in each, and see which speed closes the turns.
          proof: () => solve((u) => { let angle = 0; for (let i = 0; i < 500; i++) angle += (M * u * (mm * 1e-3)) / 500 / (H / (2 * Math.PI)); return angle - 2 * Math.PI * N; }, 0, 100),
        };
      }
      const [who, q, m, sq, sm] = r.pick([["proton", 1.6e-19, 1.67e-27, "1.6 × 10⁻¹⁹", "1.67 × 10⁻²⁷"], ["electron", -1.6e-19, 9.11e-31, "−1.6 × 10⁻¹⁹", "9.11 × 10⁻³¹"], ["helium ion with one electron missing", 1.6e-19, 6.65e-27, "1.6 × 10⁻¹⁹", "6.65 × 10⁻²⁷"], ["sodium ion with one electron missing", 1.6e-19, 3.82e-26, "1.6 × 10⁻¹⁹", "3.82 × 10⁻²⁶"], ["chlorine ion with one electron too many", -1.6e-19, 5.89e-26, "−1.6 × 10⁻¹⁹", "5.89 × 10⁻²⁶"]] as const);
      if (level === 2) {
        const a = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8]), A = a * 1e-6, v = (-q * A) / m, kick = -q * A * 1e25, askWave = r.chance(0.3), wave = r.chance(0.5), units = (x: number) => (x === 0 ? "Zero" : `${num(x)} units of 10⁻²⁵ kg·m/s`);
        const start = `${capital(an(who))} (charge ${sq} C, mass ${sm} kg) is at rest outside a long coil, where the magnetic field is zero. The coil is switched on in an instant, and after that A at the particle is ${num(a)} × 10⁻⁶ tesla-meters.`;
        if (askWave) return {
          question: `${start} ${wave ? "Right after the switch, what is the momentum that goes with the turning of its phase, P = (ħ/i) × slope?" : "Right after the switch, what is its mass times velocity, m v? Count the direction of A as plus."}`,
          right: wave
            ? { text: units(0), value: 0, why: "The wave had no time to change. Its phase was the same everywhere before, so it still is." }
            : { text: units(kick), value: kick, why: "P = m v + q A had no time to change, so it's still zero. That makes m v = −q A." },
          wrong: [
            wave
              ? { text: units(kick), value: kick, why: "That's m v, the kick the particle got. The momentum of the wave is m v + q A, and those two cancel.", mistake: "one-momentum", work: [`m v = −q A = ${num(kick)} × 10⁻²⁵`] }
              : { text: units(0), value: 0, why: "Zero is the momentum of the wave, m v + q A. The particle itself got a kick while A was growing.", mistake: "one-momentum", work: ["The wave hasn't changed, so nothing moves."] },
            { text: units(-kick), value: -kick, why: wave ? "That's q A, which is only one part of P. The other part, m v, is just as large the other way." : "That's q A. For P to be zero, m v has to be just as large the other way.", mistake: wave ? "stopped-early" : "lost-sign", work: [`q A = ${num(-kick)} × 10⁻²⁵`] },
          ],
          solution: ["Before the switch the particle was at rest and its phase was the same everywhere, so P was zero.", "How fast a wave changes depends on A and φ. Both stay finite, and a finite rate for no time gives no change.", "So P is still zero. But the particle is moving, because 0 = m v + q A gives m v = −q A."],
          sense: wave ? "So P can be zero even though the particle is moving. The two kinds of momentum are no longer the same." : "You would feel this momentum if the particle hit you, although its wave looks the same as before.",
          proof: () => { const b = moving({}, () => [(q * -A) / 1e-9 / m, 0], (s) => s.t > 0.99999e-9, 1e-12); return wave ? Math.round((m * b.vx + q * A) * 1e29) / 1e4 : m * b.vx * 1e25; },
        };
        return {
          question: `${start} How fast is it moving right after that? Count the direction of A as plus.`,
          right: { value: v, why: `The kick is −q A, so v = −q A/m = ${num(v)} m/s.` },
          wrong: [
            { value: -v, why: q > 0 ? "The size is right. But while A grows, the electric field points against it: E = −(rate of change of A)." : "The size is right. But the electric field points against A, and the charge is negative too, so the two minus signs make a plus.", mistake: "lost-sign", work: [`q A/m, without the minus${q < 0 ? " of the kick" : ""}: ${num(-v)} m/s`] },
            { value: 0, why: "It's true that the magnetic field is zero there. But while the coil is being switched on, there's an electric field outside, and that pushes the particle.", mistake: "field-must-touch", work: ["No field, no force, no motion."] },
            { value: v / 2, why: "You took half, as you would for a distance when something speeds up evenly. But the kick is force times time, and all of it goes into the speed.", mistake: "rule-for-one", work: [`½ × ${inside(v)} = ${num(v / 2)}`] },
          ],
          typed: { unit: "m/s", hint: "The wave has no time to change, so P = m v + q A is still zero. Watch the sign of the charge." },
          solution: ["Before the switch P was zero, and the wave has no time to change, so P is still zero right after.", "P = m v + q A, and if that's zero, then m v = −q A.", `v = −(${sq}) × ${num(a)} × 10⁻⁶ / (${sm}) = ${num(v)} m/s.`],
          sense: `The magnetic field never touched it. ${who === "electron" ? "Electrons are so light that even a tiny A makes them very fast." : `An electron in the same place would get a kick of the same size and end up ${num(m / 9.11e-31, 2)} times as fast.`}`,
          // The old way: an electric field −A/Δt that lasts for Δt, followed in small steps.
          proof: () => moving({}, () => [(q * (-A / 1e-9)) / m, 0], (b) => b.t > 0.9995e-9, 1e-12).vx,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const B = r.pick([1, 2, 3, 4, 5]), a = r.pick([1, 2, 3]), d = a * r.pick([1.5, 2, 2.5, 3, 4, 5]), A = (B * 1e-3 * (a * 0.01) ** 2) / (2 * d * 0.01), v = (Math.abs(q) * A) / m;
        return {
          question: `A long coil has a radius of ${a} cm. ${capital(an(who))} (charge ${sq} C, mass ${sm} kg) is at rest outside it, ${num(d)} cm from its axis. The coil is switched on in an instant, and its field is then ${B === 1 ? "one thousandth" : `${B} thousandths`} of a tesla inside and zero outside. How fast is the particle moving right after that?`,
          right: { value: v, why: `A times the length of the circle is the flux: A × 2π r = B × π a². So A = ${num(A)} T·m, and the size of v is |q| A/m = ${num(v)} m/s.` },
          wrong: [
            { value: 0, why: "It's true that there's no magnetic field there. But there is an A, and while it grows, there's an electric field that pushes.", mistake: "field-must-touch", work: ["No field outside, so no force."] },
            { value: v * (d / a) ** 2, why: "You used the area of the circle through the particle. But the field, and so the flux, is only inside the coil.", mistake: "rule-for-one", work: [`A = ${num(B * 1e-3)} × ${num(d / 100)} / 2 = ${num(A * (d / a) ** 2)}`, `v = ${num(v * (d / a) ** 2)} m/s`] },
            { value: 2 * Math.PI * v, why: "You divided the flux by the distance r. But A runs all the way around the circle, and that's a length of 2π r.", mistake: "turn-or-radian", work: [`A = ${num(B * 1e-3)} × π × ${num(a / 100)}² / ${num(d / 100)} = ${num(2 * Math.PI * A)}`, `v = ${num(2 * Math.PI * v)} m/s`] },
          ],
          typed: { unit: "m/s", hint: "Start with A at the particle: A times the length of the circle through it is the flux in the coil. Then the kick is −q A." },
          solution: ["The sum of A around the circle through the particle is the flux in the coil: A × 2π r = B × π a².", `So A = B a²/(2 r) = ${num(B * 1e-3)} × ${num(a / 100)}² / (2 × ${num(d / 100)}) = ${num(A)} T·m.`, "The wave has no time to change, so P = m v + q A stays zero, and the size of m v is |q| A.", `v = 1.6 × 10⁻¹⁹ × ${num(A)} / (${sm}) = ${num(v)} m/s.`],
          sense: `The particle was never in the magnetic field. ${v > 3e4 ? "Still, it's so light that it takes off at a tremendous speed." : "An ion is heavy, so the kick doesn't make it very fast."}`,
          // Faraday: the flux grows in a nanosecond, and the voltage around the circle pushes the particle along.
          proof: () => { const flux = B * 1e-3 * Math.PI * (a * 0.01) ** 2, E = flux / 1e-9 / (2 * Math.PI * d * 0.01); return moving({}, () => [(Math.abs(q) * E) / m, 0], (b) => b.t > 0.9995e-9, 1e-12).vx; },
        };
      }
      if (kind === 1) {
        const N = r.int(1, 5), a = r.pick([-3, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 3]), wave = (H * N * 1000) / M, field = (Q * a * 1e-12) / M, v = wave - field;
        if (Math.abs(v) < 0.05 || Math.abs(wave / (2 * Math.PI) - field) < 0.1 * Math.abs(field)) return null;
        return {
          question: `In a thin superconducting wire, the phase of the pairs makes ${N === 1 ? "one full turn" : `${N} full turns`} per millimeter. There's a magnet nearby, and along the wire A is ${num(a)} × 10⁻¹² tesla-meters. How fast do the pairs drift? Give the sign too. (h = 6.63 × 10⁻³⁴, q = 3.2 × 10⁻¹⁹ C, m = 1.82 × 10⁻³⁰ kg)`,
          right: { value: v, why: `The turning gives h × ${num(N * 1000)}/m = ${num(wave, 4)} m/s. Subtract q A/m = ${num(field, 4)}, and you get ${num(v, 4)} m/s.` },
          wrong: [
            { value: wave, why: "That would be right without the magnet. But part of the turning comes from A and has nothing to do with motion.", mistake: "one-momentum", work: [`v = P/m = ${num(wave, 4)} m/s`] },
            { value: wave + field, why: "The part with A has to be subtracted: m v = P − q A.", mistake: "lost-sign", work: [`${num(wave, 4)} ${plus(field, 4)} = ${num(wave + field, 4)}`] },
            { value: wave / (2 * Math.PI) - field, why: "ħ goes with radians. For full turns, use h.", mistake: "turn-or-radian", work: [`${num(wave / 2 / Math.PI, 4)} ${plus(-field, 4)} = ${num(wave / 2 / Math.PI - field, 4)}`] },
            { value: -field, why: "That would be right if the phase were the same everywhere. Here it turns, and that's motion too.", mistake: "stopped-early", work: [`−q A/m = ${num(-field, 4)}`] },
          ],
          typed: { unit: "m/s", hint: "v = (ħ × slope of θ − q A)/m. If you count full turns, ħ × slope of θ is h × turns per meter." },
          solution: [`P = h × turns per meter = 6.63 × 10⁻³⁴ × ${num(N * 1000)} = ${num(M * wave)} kg·m/s.`, `q A = 3.2 × 10⁻¹⁹ × ${inside(a)} × 10⁻¹² = ${num(Q * a * 1e-12)} kg·m/s.`, `m v = P − q A = ${num(M * v)} kg·m/s.`, `v = ${num(M * v)} / (1.82 × 10⁻³⁰) = ${num(v, 4)} m/s.`],
          sense: v < 0 ? "The pairs run against the direction in which the phase turns. That's only possible because of A." : a > 0 ? "It's less than without the magnet, because part of the turning comes from A." : "It's more than without the magnet. Here A would turn the phase the other way, and the pairs have to make up for that too.",
          // Test speeds: for each one add up how far the phase turns along a millimeter, by motion and by A.
          proof: () => solve((u) => { let angle = 0; for (let i = 0; i < 200; i++) angle += ((M * u + Q * a * 1e-12) * (1e-3 / 200)) / (H / (2 * Math.PI)); return angle / (2 * Math.PI) - N; }, -50, 50),
        };
      }
      const N = r.int(1, 8), w = r.pick([50, 100, 200, 300, 500]), t = r.pick([10, 20, 30, 50]), dens = r.pick([1, 2, 3, 4, 5, 6]), v = (H * N * 1000) / M, I = dens * 1e28 * Q * v * w * t * 1e-18 * 1e6;
      if (I < 0.5 || I > 3000) return null;
      return {
        question: `A superconducting strip is ${w} nm wide and ${t} nm thick, with ${dens} × 10²⁸ pairs per cubic meter. The phase makes ${N === 1 ? "one full turn" : `${N} full turns`} per millimeter, and there's no magnet nearby. How large is the current, in millionths of an ampere? (h = 6.63 × 10⁻³⁴, q = 3.2 × 10⁻¹⁹ C, m = 1.82 × 10⁻³⁰ kg)`,
        right: { value: I, why: `The pairs drift at ${num(v)} m/s, and pairs per volume × charge × speed × cross section = ${num(I)} × 10⁻⁶ A.` },
        wrong: [
          { value: I / 2, why: "Each pair is two electrons, so its charge is 3.2 × 10⁻¹⁹ C.", mistake: "single-electrons", work: [`With 1.6 × 10⁻¹⁹ C: ${num(I / 2)}`] },
          { value: I / (2 * Math.PI), why: "You counted full turns, and those go with h, not ħ.", mistake: "turn-or-radian", work: [`v = ${num(v / 2 / Math.PI)} m/s`, `Current: ${num(I / 2 / Math.PI)}`] },
          { value: I / t, why: `You left out the thickness. The cross section is ${w} nm × ${t} nm.`, mistake: "stopped-early", work: [`With ${w} nm alone: ${num(I / t)}`] },
        ],
        typed: { unit: "millionths of an ampere", hint: "Find the speed from the turning of the phase. Then work out how much charge passes through the cross section in one second." },
        solution: [`Speed: v = h × ${num(N * 1000)} / m = 6.63 × 10⁻³⁴ × ${num(N * 1000)} / (1.82 × 10⁻³⁰) = ${num(v)} m/s.`, `Charge per cubic meter: ${dens} × 10²⁸ × 3.2 × 10⁻¹⁹ = ${num(dens * 1e28 * Q)} C.`, `Cross section: ${w} × 10⁻⁹ × ${t} × 10⁻⁹ = ${num(w * t * 1e-18)} m².`, `In one second, a piece ${num(v)} m long passes by: ${num(dens * 1e28 * Q)} × ${num(v)} × ${num(w * t * 1e-18)} = ${num(I / 1e6)} A.`],
        sense: `The strip is more than a thousand times thinner than a hair, but per square millimeter this would be ${num(I / 1e6 / (w * t * 1e-12), 2)} amperes. A copper wire can take about 10.`,
        // Count the pairs that cross in a millionth of a second.
        proof: () => { const passed = dens * 1e28 * (w * 1e-9) * (t * 1e-9) * (((2 * Math.PI * N * 1000 * (H / (2 * Math.PI))) / M) * 1e-6); return ((passed * Q) / 1e-6) * 1e6; },
      };
    },
  },
  {
    id: "skin", name: "How deep the field gets",
    spot: "A field reaches into a superconductor, and you're asked how much is left at some depth, how deep you have to go for a certain share, or how long λ is.",
    teach: [
      "Shine light through a stack of gray glass plates. Say the first plate lets 37% through. The second lets 37% of that through, and so on, so you get 37, then 14, then 5, then 2. No plate takes away a fixed amount. Each one takes a share of whatever reaches it.",
      "The magnetic field gets into a superconductor in the same way, and a layer of thickness λ is one plate. The currents in it hold back a share of the field, so the next layer only has to deal with what's left. Count how many λ fit into the depth, and multiply by 0.37 that many times. As a formula, it's e^(−x/λ).",
      "Why is it the same share each time? At each depth, the current follows A at that depth, and this current is what weakens the field. A weaker field means a weaker current, which takes away less. Whenever something shrinks like that, you get a power of e.",
      "λ depends on how many pairs there are to carry the current. That number goes with 1/λ², so with a quarter of the pairs, the skin is twice as thick. That's why the field creeps in when the metal warms up.",
    ],
    see: {
      demo: { plot: "fieldinside" },
      guess: "At 1 degree the field in lead falls to 37% within 39 nm. If you warm the lead to 6 degrees, close to its limit of 7.2, will that depth hardly change, or will it grow many times?",
      saw: "At 6 degrees it's still only about 54 nm, although half of the pairs are gone. Their number goes with 1/λ², so the root keeps the change small. The big change comes late: 67 nm at 6.5 degrees, 119 nm at 7, and at the limit the field fills the metal.",
    },
    plan: [
      "How many times does λ fit into the depth? That's x/λ.",
      "The share that's left is e^(−x/λ), which means multiplying by 0.37 that many times.",
      "If you want the depth, use x = λ × ln(1/share).",
      "If you need λ first, use 1/λ² = μ₀ρq²/m, where ρ counts pairs, and don't forget the root.",
    ],
    say: {
      ask: "A superconductor pushes the field out, so why does the field inside never quite reach zero?",
      points: ["The current at each depth holds back a share of the field, not a fixed amount", "What's left drives a weaker current", "So each λ leaves 37% of what reached it", "After a few λ it's too small to matter"],
      model: "Currents in the skin hold the field back, and those currents are set by A itself. Where A is weaker, the current is weaker too, so it holds back less. That's why each layer takes away the same share of what reaches it. After one λ 37% is left, after three 5%, and after ten a few parts in a hundred thousand. It's never exactly zero, but deep inside nobody could measure it.",
    },
    step: "How thick is the skin?",
    before: { lesson: "transients", what: "things that fade by the same share in each stretch, and the number e" },
    make: (r, level): Made | null => {
      const [metal, lam, limit] = r.pick([["lead", 39, 70], ["tin", 51, 25], ["aluminum", 50, 9], ["niobium", 39, 150], ["indium", 64, 25]] as const), few = [0.5, 1, 1.5, 2, 2.5, 3, 4];
      if (level === 1) {
        const n = r.pick(few), x = lam * n, share = Math.exp(-n), B = r.chance(0.5) ? r.pick([5, 8, 10, 15, 20, 25, 30, 40, 50, 60, 80, 100, 120].filter((b) => b <= limit)) : 0, whole = B || 100, unit = B ? "mT" : "%";
        return {
          question: B ? `A thick piece of very cold ${metal} is in a magnetic field of ${B} millitesla. In ${metal}, λ is ${lam} nm. How strong is the field ${num(x)} nm below the surface, in millitesla?` : `In very cold ${metal}, λ is ${lam} nm. What share of the outside field is left ${num(x)} nm below the surface, in percent?`,
          right: { value: whole * share, why: `${num(x)} nm is ${num(n)} λ, and e^(−${num(n)}) = ${num(share)}. So ${num(whole * share)}${B ? " mT" : "%"} is left.` },
          wrong: [
            ...(n > 1 ? [{ value: whole / n, why: `You divided by ${num(n)}. But each λ leaves the same share of what reaches it, so you have to multiply the shares.`, mistake: "changes-evenly", work: [`${whole} / ${num(n)} = ${num(whole / n)}`] }] : []),
            ...(n < 1 ? [{ value: whole * (1 - n), why: "You let the field go down evenly, to zero at the depth λ. It really falls by the same share each time, not by the same amount.", mistake: "changes-evenly", work: [`${whole} × (1 − ${num(n)}) = ${num(whole * (1 - n))}`] }] : []),
            { value: whole * (1 - share), why: "That's how much was held back. The question asks what's left.", mistake: "stopped-early", work: [`${whole} × (1 − ${num(share)}) = ${num(whole * (1 - share))}`] },
            { value: whole * Math.exp(-1 / n), why: "You divided λ by the depth, but it's the other way around. The deeper you go, the more λ's fit in, and the less field is left.", mistake: "upside-down", work: [`e^(−${lam}/${num(x)}) = ${num(Math.exp(-1 / n))}`, `${whole} × ${num(Math.exp(-1 / n))} = ${num(whole * Math.exp(-1 / n))}`] },
            { value: whole * Math.exp(-1), why: `That's what's left at the depth λ, ${lam} nm. The question asks about ${num(x)} nm.`, mistake: "stopped-early", work: [`${whole} × 0.368 = ${num(whole * Math.exp(-1))}`] },
          ],
          typed: { unit, hint: `How many times does λ fit into ${num(x)} nm? Then use e^(−x/λ).` },
          solution: [`See how many times λ fits in: ${num(x)} / ${lam} = ${num(n)}.`, `Over each λ the field falls to 37% of what it was. For ${num(n)} λ, that's e^(−${num(n)}) = ${num(share)}.`, `${whole} × ${num(share)} = ${num(whole * share)}, in ${B ? "millitesla" : "percent"}.`],
          sense: n < 1 ? "We're less than one λ deep, so more than 37% has to be left." : n === 1 ? "We're exactly one λ deep, so this is the familiar 37%." : "We're more than one λ deep, so less than 37% has to be left.",
          // Go in through a thousand thin layers. Each holds back its small share.
          proof: () => { let left = whole; const steps = 20000; for (let i = 0; i < steps; i++) left *= 1 - n / steps; return left; },
        };
      }
      if (level === 2) {
        const p = r.pick([60, 50, 40, 30, 25, 20, 10, 5, 2, 1, 0.5, 0.1]), n = Math.log(100 / p), find = r.chance(0.45);
        if (find) {
          const [thing, sizes] = r.pick([["a new alloy", [80, 100, 120, 150, 200]], ["a ceramic with copper and oxygen", [130, 150, 180, 200]], ["a thin layer of niobium nitride", [200, 250, 300, 400]], ["an unknown superconductor", [40, 60, 80, 120, 250]], ["a mixture of niobium and titanium", [240, 270, 300]]] as const), x = round(r.pick(sizes) * n, 2), l = x / n;
          return {
            question: `In ${thing}, the field at a depth of ${num(x)} nm has fallen to ${num(p)}% of what it is outside. How long is λ, in nanometers?`,
            right: { value: l, why: `ln(100/${num(p)}) = ${num(n)}, so ${num(x)} nm is ${num(n)} times λ, and λ = ${num(l)} nm.` },
            wrong: [
              { value: x * n, why: "You multiplied. But this depth is a number of λ's, so you have to divide by that number.", mistake: "upside-down", work: [`${num(x)} × ${num(n)} = ${num(x * n)}`] },
              { value: (x * p) / 100, why: `You took ${num(p)}% of the depth. But the field doesn't fall evenly, so you have to undo the power of e first.`, mistake: "changes-evenly", work: [`${num(x)} × ${num(p / 100)} = ${num((x * p) / 100)}`] },
              { value: x / 0.3679, why: "You divided by 0.37, as if the field had fallen by the share of exactly one λ.", mistake: "stopped-early", work: [`${num(x)} / 0.368 = ${num(x / 0.3679)}`] },
              { value: x / (100 / p), why: "You divided by the factor itself. What you need is the power of e that gives this factor.", mistake: "changes-evenly", work: [`${num(x)} / ${num(100 / p)} = ${num((x * p) / 100)}`] },
            ],
            typed: { unit: "nm", hint: "Which power of e gives this share? That tells you how many times λ fits into the depth." },
            solution: [`The share that's left is e^(−x/λ) = ${num(p / 100)}.`, `Undo the power: x/λ = ln(1/${num(p / 100)}) = ${num(n)}.`, `So λ = ${num(x)} / ${num(n)} = ${num(l)} nm.`],
            sense: `At a depth of one λ, 37% would be left. Here it's ${num(p)}%, so λ has to be ${p > 37 ? "more" : "less"} than ${num(x)} nm.`,
            proof: () => solve((L) => { let left = 1; for (let i = 0; i < 5000; i++) left *= 1 - x / L / 5000; return left - p / 100; }, x / 50, x * 20),
          };
        }
        const x = lam * n;
        return {
          question: `In very cold ${metal}, λ is ${lam} nm. At what depth has the field fallen to ${num(p)}% of what it is outside, in nanometers?`,
          right: { value: x, why: `e^(−x/λ) = ${num(p / 100)} gives x/λ = ln(${num(100 / p)}) = ${num(n)}, and ${num(n)} × ${lam} nm = ${num(x)} nm.` },
          wrong: [
            { value: n, why: `${num(n)} is how many times λ fits into this depth. Multiply it by ${lam} nm.`, mistake: "stopped-early", work: [`ln(${num(100 / p)}) = ${num(n)}`] },
            { value: lam * (1 - p / 100), why: "You let the field fall evenly, to zero at the depth λ. But at one λ, 37% is still left.", mistake: "changes-evenly", work: [`${lam} × (1 − ${num(p / 100)}) = ${num(lam * (1 - p / 100))}`] },
            { value: (lam * 100) / p, why: `You went ${num(100 / p)} times as deep to get ${num(100 / p)} times less field. The field falls much faster than that.`, mistake: "changes-evenly", work: [`${lam} × ${num(100 / p)} = ${num((lam * 100) / p)}`] },
            { value: lam / n, why: "You divided λ by the number of times it fits into the depth. To get the depth, multiply.", mistake: "upside-down", work: [`${lam} / ${num(n)} = ${num(lam / n)}`] },
          ],
          typed: { unit: "nm", hint: "Which power of e gives this share? You can undo it with ln." },
          solution: [`The share that's left is e^(−x/λ) = ${num(p / 100)}.`, `Undo the power: x/λ = ln(1/${num(p / 100)}) = ${num(n)}.`, `So x = ${num(n)} × ${lam} nm = ${num(x)} nm.`],
          sense: `That's about ${num(x / 0.3, 1)} atoms deep. ${p <= 10 ? "A very thin layer is enough to get rid of nearly all of the field." : "The field really doesn't get past the skin."}`,
          // March in, nanometer by nanometer and finer, until so much is left.
          proof: () => { let left = 1, at = 0; const dx = lam / 20000; while (left > p / 100) { left *= 1 - dx / lam; at += dx; } return at; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const dens = r.pick([0.5, 0.8, 1, 1.5, 2, 2.5, 3, 4, 5, 6.6, 8, 9]), k = (MU * dens * 1e28 * Q * Q) / M, l = 1e9 / Math.sqrt(k), thing = r.pick(["A cold metal", "An alloy", "A thin layer of metal", "A new material"]);
        return {
          question: `${thing} has ${num(dens)} × 10²⁸ pairs per cubic meter. How thick is the skin that the field gets into? In other words, how long is λ, in nanometers? (μ₀ = 1.26 × 10⁻⁶, q = 3.2 × 10⁻¹⁹ C, m = 1.82 × 10⁻³⁰ kg. Treat the pairs as free.)`,
          right: { value: l, why: `1/λ² = μ₀ρq²/m = ${num(k)}. Turn that over and take the root: λ = ${num(l / 1e9)} m.` },
          wrong: [
            { value: l * Math.SQRT2, why: "You used the charge and mass of a single electron, but the density counts pairs.", mistake: "single-electrons", work: [`With 1.6 × 10⁻¹⁹ C and 9.1 × 10⁻³¹ kg: ${num(l * Math.SQRT2)} nm`] },
            { value: 2 * l, why: "You used the mass of a pair but the charge of one electron. A pair carries both charges.", mistake: "single-electrons", work: [`With 1.6 × 10⁻¹⁹ C: ${num(2 * l)} nm`] },
            { value: 2 * Math.PI * l, why: "λ here is the depth where 37% is left. It isn't a wavelength, so there's no 2π.", mistake: "turn-or-radian", work: [`2π × ${num(l)} = ${num(2 * Math.PI * l)}`] },
          ],
          typed: { unit: "nm", hint: "Work out 1/λ² = μ₀ρq²/m, turn it over, and take the root." },
          solution: [`1/λ² = μ₀ρq²/m = 1.26 × 10⁻⁶ × ${num(dens)} × 10²⁸ × (3.2 × 10⁻¹⁹)² / (1.82 × 10⁻³⁰).`, `That's ${num(k)}, in 1/m².`, `λ² = ${num(1 / k)} m², and λ = ${num(l / 1e9)} m, or ${num(l)} nm.`],
          sense: "It comes out in the tens of nanometers. In real metals it's two or three times more, partly because electrons in a crystal aren't quite free.",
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
          question: `In very cold ${metal}, λ is ${lam} nm. You warm it until only ${f === 4 ? "a quarter" : f === 9 ? "a ninth" : f === 16 ? "one sixteenth" : `${num(100 / f)}%`} of the pairs are left. What share of the outside field do you now find ${num(x)} nm below the surface, in percent?`,
          right: { value, why: `The number of pairs goes with 1/λ², so λ is √${num(f)} = ${num(root)} times as long, ${num(new_)} nm. And e^(−${num(x)}/${num(new_)}) = ${num(value / 100)}.` },
          wrong: [
            { value: 100 * Math.exp(-n / f), why: `You made λ ${num(f)} times as long. But the number of pairs goes with 1/λ², so you need the root.`, mistake: "changes-evenly", work: [`λ = ${num(lam * f)} nm`, `e^(−${num(x)}/${num(lam * f)}) = ${num(Math.exp(-n / f))}`] },
            { value: 100 * Math.exp(-n), why: "That's the share in the cold metal. With fewer pairs, the field gets in deeper.", mistake: "stopped-early", work: [`e^(−${n}) = ${num(Math.exp(-n))}`] },
            { value: 100 * Math.exp(-n * root), why: "You made λ shorter. But fewer pairs carry less current, so they hold back less of the field.", mistake: "upside-down", work: [`λ = ${num(lam / root)} nm`, `e^(−${num(n * root)}) = ${num(Math.exp(-n * root))}`] },
          ],
          typed: { unit: "%", hint: "Find the new λ first, using that the number of pairs goes with 1/λ². Then find the share that's left at this depth." },
          solution: [`The number of pairs goes with 1/λ². With ${num(f)} times fewer pairs, λ² is ${num(f)} times as large.`, `So λ is √${num(f)} = ${num(root)} times as long: ${num(new_)} nm.`, `The depth is ${num(x)} nm. Measured in the new λ, that's ${num(x)} / ${num(new_)} = ${num(n / root)}.`, `e^(−${num(n / root)}) = ${num(value / 100)}, or ${num(value)}%.`],
          sense: `In the cold metal only ${num(100 * Math.exp(-n))}% got this deep. Warm metal lets the field in farther, just as in the graph in the lesson.`,
          // Layer by layer, with a current in each layer that has f times fewer carriers. The share held back is set so that the bending comes out right.
          proof: () => { const bend = 1 / (lam * lam * f), dx = x / 40000; let left = 1; const rate = solve((s) => s * s - bend, 0, 1); for (let i = 0; i < 40000; i++) left *= 1 - rate * dx; return 100 * left; },
        };
      }
      const u = r.pick([0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3]), d = 2 * u * lam, value = 100 / Math.cosh(u);
      return {
        question: `A flat sheet of very cold ${metal} is ${num(d)} nm thick, with the same magnetic field along both of its sides. In ${metal}, λ is ${lam} nm. What share of the outside field is left in the middle of the sheet, in percent? (The field gets in from both sides.)`,
        right: { value, why: `The middle is ${num(d / 2)} nm, or ${num(u)} λ, from each side. The curve that fits both sides is a sum of e^(x/λ) and e^(−x/λ), and it leaves 2/(e^${num(u)} + e^(−${num(u)})) = ${num(value / 100)} in the middle.` },
        wrong: [
          { value: 100 * Math.exp(-u), why: "That's right for a thick piece with one side. Here the field comes in from the other side as well.", mistake: "rule-for-one", work: [`e^(−${num(u)}) = ${num(Math.exp(-u))}`] },
          ...(200 * Math.exp(-u) < 100 ? [{ value: 200 * Math.exp(-u), why: "You added the skins of two thick pieces. But then the field at each surface would be stronger than it is outside, because the other skin still reaches that far.", mistake: "rule-for-one", work: [`2 × e^(−${num(u)}) = ${num(2 * Math.exp(-u))}`] }] : []),
          { value: 100 * Math.exp(-2 * u), why: `You used the whole thickness, but the middle is only ${num(d / 2)} nm from either side.`, mistake: "rule-for-one", work: [`e^(−${num(2 * u)}) = ${num(Math.exp(-2 * u))}`] },
        ],
        typed: { unit: "%", hint: "In the sheet, the slope of the slope of the field is B/λ², and the field is the same on both sides of the middle. Try C × (e^(x/λ) + e^(−x/λ)), with x counted from the middle." },
        solution: [
          "Inside the sheet, the slope of the slope of B is B/λ². Both e^(x/λ) and e^(−x/λ) do that, and so does any sum of them.",
          "Count x from the middle. The two sides are alike, so both parts have the same strength: B = C × (e^(x/λ) + e^(−x/λ)).",
          `At the surface, x is ${num(d / 2)} nm, or ${num(u)} λ. B is the outside field there, so C × (${num(Math.exp(u))} + ${num(Math.exp(-u))}) = 1 and C = ${num(1 / (2 * Math.cosh(u)))}.`,
          `In the middle x = 0, so both parts are 1, and B = 2 C = ${num(value / 100)}, or ${num(value)}%.`,
        ],
        sense: u < 1 ? "The sheet is hardly thicker than λ, so most of the field gets through. That's why thin sheets stay superconducting in much stronger fields." : "Two skins meet in the middle, so there's more field left than at the same depth below a single surface.",
        // Draw the curve out from the middle, starting flat, and compare with the edge.
        proof: () => 100 / moving({ y: 1 }, (b) => [0, b.y / (lam * lam)], (b) => b.t > u * lam - lam / 4000, lam / 2000).y,
      };
    },
  },
  {
    id: "no-push", name: "A current without a push", concept: true,
    spot: "There's a current in a superconductor and you're asked about its voltage, or there's a magnetic field and you're asked whether it stays, goes out or comes in.",
    teach: [
      "Think of a skater on perfect ice. While she glides at a steady speed, nobody is pushing her. If you did keep pushing, she wouldn't glide steadily, she'd get faster and faster. It's the same with the pairs. A steady current needs no voltage, and a steady voltage would make the current grow without end.",
      "Now bring in a magnet. In any metal, a changing flux starts currents that work against the change. In copper they die in a moment. In a metal with zero resistance they'd last, so every change would be held off for good. A metal like that would keep whatever field it had when its resistance disappeared. If there was none, it would stay at none, and if you cooled it in a field, it would keep all of that field.",
      "Real superconductors do one more thing. Their current is tied to A itself, not to a change. So even in a steady field, the skin carries a current that keeps the field out, no matter what happened before. You can cool the metal first or put it into the field first, and either way it ends up with no field inside.",
      "Keeping the field out costs energy, B²/(2μ₀) per cubic meter. If the field is too strong, the metal gives up its pairs, or it lets the field in through thin threads.",
    ],
    see: {
      demo: { plot: "fieldinside" },
      guess: "Imagine this lead sitting in a steady field while you cool it, with nothing changing outside. Zero resistance alone would leave the field inside just as it is. Set 7.1 degrees and look 200 nm deep, then cool the lead to 1 degree. What will the field at that depth do?",
      saw: "At 7.1 degrees, about 30% of the field still gets 200 nm deep. At 1 degree it's less than 1%. Nobody touched the magnet, but the field has gone out, because more and more pairs join the shared wave, and their current in the skin holds the field off.",
    },
    plan: [
      "Does anything hold the current back? If not, a steady current needs no voltage.",
      "Is the field changing, or is it steady? Zero resistance only responds to a change.",
      "Is it a real superconductor? Then the shared wave drives a current in the skin that keeps the field out, whether the field or the cold came first.",
      "Is there a hole? The current around a hole holds the field in it, and that field can stay when the magnet is taken away.",
    ],
    say: {
      ask: "Is a superconductor just a metal with no resistance at all?",
      points: ["Zero resistance would only hold off changes in the field", "A field that's there before cooling would stay inside", "A real superconductor pushes it out", "That comes from the shared wave, whose current follows A"],
      model: "It's more than that. A metal with zero resistance and nothing else would keep its field just as it was, because every change would start a current that never dies. If I cooled it in a field, the field would stay inside. But when I cool lead in a field, it throws the field out, although nothing changed that could have started a current. That current comes from the shared wave of the pairs, which responds to A itself.",
    },
    step: "Floating",
    before: { lesson: "induction", what: "how a changing flux makes a current that works against the change" },
    make: fromCases({
      1: [
        (r) => {
          const metal = r.pick(METALS), amps = r.pick([2, 5, 10, 50, 100]), shape = r.pick(["a straight wire of even thickness", "a long ribbon of even thickness", "a coil of even wire"]);
          return {
            question: `A steady current of ${amps} amperes runs through ${shape}, made of superconducting ${metal}. You touch it at two places with a voltmeter. What does it show?`,
            right: ["Zero", "Nothing holds the pairs back, so nothing has to push them. The energy of a pair is the same at both places."],
            wrong: [["A small voltage, since something must keep the current going", "That's true in copper. Here a current keeps going by itself, like a skater on perfect ice.", "needs-a-push"], [`More than with ${amps === 2 ? 1 : amps / 2} ${amps === 2 ? "ampere" : "amperes"}, because voltage grows with current`, "That's Ohm's law, for electrons that keep losing their motion. Here none of it is lost.", "needs-a-push"]],
            solution: ["The current is steady, so the pairs neither speed up nor slow down between the two places.", "A voltage would mean an electric field along the wire, and that would make the pairs faster and faster.", "They aren't getting faster, so there's no voltage."],
            sense: "That's what “no resistance” means on a meter: there's a current, and it reads zero volts.",
            because: "If there were a voltage, voltage times current would turn into heat. The metal would warm up and lose its pairs, and nobody has seen that happen.",
          };
        },
        (r) => {
          const metal = r.pick(METALS), months = r.pick(["three months", "half a year", "a year", "two years"]);
          return {
            question: `Someone started a current in a ring of cold ${metal} and took the battery away. ${capital(months)} later you want to know whether it's still running, without touching the ring. What do you do?`,
            right: ["Hold a compass near the ring", "A current makes a magnetic field. If the needle turns as strongly as on the first day, the current is as strong as on the first day."],
            wrong: [["Nothing, because without a battery it stopped long ago", "In copper it would stop in a fraction of a second. Here nothing takes the motion away.", "needs-a-push"], ["Feel whether the ring is warm", "Heat comes from resistance, and there isn't any. A ring with a current stays as cold as a ring without one.", "needs-a-push"]],
            solution: ["Without resistance the current doesn't turn into heat, so it keeps going without a battery.", "There's always a magnetic field around a current.", "So you can check from outside with a compass, or with a more sensitive meter. If the field hasn't changed, the current hasn't either."],
            sense: "People have really done this. From the best measurements, a current like that would last more than 100,000 years.",
            because: "The ring holds a whole number of flux steps. A slightly weaker current would need a number in between, and there isn't one.",
          };
        },
        (r) => {
          const metal = r.pick(["lead", "tin", "mercury", "indium"]), who = r.pick(PEOPLE);
          return {
            question: `${who} puts a solid lump of ${metal} into a steady magnetic field that isn't too strong, and then cools it until it's superconducting. What happens to the field in the lump?`,
            right: ["It's pushed out, except in a thin skin", "The shared wave drives a current in the skin, and inside the lump the field of that current cancels the outside field."],
            wrong: [["It stays as it is, because nobody changed the field", "That's what a metal with zero resistance and nothing else would do. Real superconductors push the field out.", "resistance-is-all"], ["It gets stronger, because current flows so easily now", "The current in the skin runs the other way, so its field works against the one from outside.", "lost-sign"]],
            solution: ["Before cooling, the field goes through the lump almost as if it weren't there.", "Once the pairs share one wave, a current flows in the skin, set by A itself.", "Its field is opposite to the outside field, so the two cancel inside. Only a skin some tens of nanometers thick still has a field."],
            sense: "The field lines have to go around the lump, and they push on it. That's why a magnet floats above it.",
            because: "It ends up just like a lump that was cooled before the field came. With the same metal, temperature and field, you always get the same state.",
          };
        },
        (r) => {
          const [ring, cold] = r.pick([["copper", "lead"], ["silver", "tin"], ["aluminum at room temperature", "very cold aluminum"], ["gold", "niobium"]] as const);
          return {
            question: `You start the same current in a ring of ${ring} and in a ring of ${cold}, which is superconducting. Then you leave both alone, without a battery. What do you find an hour later?`,
            right: ["The first ring has no current left, and the second still has all of it", "In the first ring, the electrons lose their motion to flaws and shaking atoms. In the second, the pairs can't lose it one at a time."],
            wrong: [["Neither ring has any current left, because no battery is driving it", "A battery only makes up for what gets lost. In the superconductor nothing is lost.", "needs-a-push"], ["The current in the first ring is gone, and in the second about half of it is left", "Every current you know fades without a battery. But here there's nothing to make it fade, not in an hour and not in a year.", "needs-a-push"]],
            solution: ["Ask what takes the motion away.", "In an ordinary metal, each electron bumps into flaws and shaking atoms. Its motion turns into heat, and the current is gone almost at once.", "In a superconductor the pairs move as one. No single bump can slow them all down, so the current stays."],
            sense: "The first ring gets a tiny bit warmer while its current dies. The second stays as cold as it was.",
            because: "The energy of a current is in its magnetic field. In the first ring it turns into heat, but in the second there's nothing to take it away, so it has to stay.",
          };
        },
      ],
      2: [
        (r) => {
          const first = r.chance(0.5), name = r.pick(["zeronium", "slipperite", "glidium"]);
          return {
            question: first
              ? `Imagine a metal, let's call it ${name}, that loses all its resistance in the cold but has no shared wave. You cool it with a magnet next to it, and then you take the magnet away. What happens to the field inside the lump?`
              : `Imagine a metal, let's call it ${name}, that loses all its resistance in the cold but has no shared wave. You cool it far from any magnet, and then you bring a magnet near. What happens to the field inside the lump?`,
            right: first ? ["It stays as it was with the magnet there", "Any change starts currents that never die, and they hold on to the field that was there."] : ["It stays zero", "Any change starts currents that never die, and they hold off the new field."],
            wrong: first
              ? [["It was already pushed out when the metal was cooled", "For that, currents would have to start while the field was steady. Zero resistance alone gives them no reason to.", "resistance-is-all"], ["It goes away together with the magnet", "As the field starts to go, the flux changes, and that starts a current. Without resistance the current lasts, so it keeps the field there.", "needs-a-push"]]
              : [["It gets as strong as outside, because nothing in this metal pushes a field out", "The magnet changes the flux as it comes closer, and that starts currents right away. Without resistance they never die.", "needs-a-push"], ["It grows, because easy currents make a stronger field", "The currents work against the change, so they hold the field off.", "lost-sign"]],
            solution: ["Zero resistance means there can't be an electric field in the metal, or the current would grow without end.", "But a changing flux would make an electric field around it.", `So the flux in the metal can't change. ${first ? "It was there when the resistance disappeared, so it stays." : "There was none when the resistance disappeared, so there's none now."}`],
            sense: first ? "Real lead behaves differently. It throws the field out while it's being cooled, so there's nothing left to keep." : "Real lead looks just the same in this test. To tell the two apart, you have to cool them in the field.",
            because: "Follow a loop inside the metal. The voltage around it is the rate of change of its flux, and without resistance no voltage can last. So the flux through every loop has to stay the same.",
          };
        },
        (r) => {
          const metal = r.pick(METALS);
          return {
            question: `Suppose you manage to keep a steady voltage between the two ends of a superconducting wire of ${metal}. What does the current do?`,
            right: ["It grows and grows, until the pairs break", "The voltage pushes the pairs all the time and nothing holds them back, so they keep getting faster."],
            wrong: [["It settles down at a high but steady value", "It would in a wire with resistance, because there the bumps balance the push. Here nothing balances it.", "needs-a-push"], ["Nothing, because a superconductor doesn't let an electric field in", "It's true that a steady current needs no electric field. But if you really keep up a voltage, the pairs feel it.", "rule-for-one"]],
            solution: ["Mass times acceleration is charge times field, and a steady voltage means a steady field along the wire.", "So each pair gains the same amount of speed every second.", "The current grows without end, or really until the pairs have so much energy of motion that they break apart."],
            sense: "A real power supply can't keep that up. As soon as the wire is superconducting, the voltage drops to zero.",
            because: "You can also see it in the wave. The two ends have different energies, so their phases turn at different rates. The slope of the phase between them grows steadily, and the current grows with it.",
          };
        },
        (r) => {
          const metal = r.pick(["lead", "tin", "niobium", "indium"]), thick = r.pick(["1 mm", "3 mm", "1 cm"]);
          return {
            question: `A strong steady current runs through a rod of superconducting ${metal}, ${thick} thick. Where in the rod does it flow?`,
            right: ["In a thin skin just under the surface", "A current deep inside would have a magnetic field there, but deep inside there isn't any."],
            wrong: [["Evenly through the whole rod, since all of it conducts equally well", "That's how it is in copper. But here the current's own field has to stay out of the inside.", "resistance-is-all"], ["Anywhere it likes, because in the cold a current makes no magnetic field", "A current makes a field at any temperature. That field is exactly what keeps the current out of the inside.", "law-switched-off"]],
            solution: ["Every current has a magnetic field around it.", "Inside a superconductor there's no field, except in a skin some tens of nanometers thick.", "So the current can only flow in that skin, and the metal below it carries nothing."],
            sense: "So a rod that's twice as thick can carry only twice the current before it gives up, not four times as much. What counts is the distance around it.",
            because: "In the formula for the current density, −(ρq²/m) A, the A dies away toward the inside as e^(−x/λ). So the current dies away in the same skin.",
          };
        },
        (r) => {
          const metal = r.pick(["tin", "lead", "niobium"]), thing = r.pick(["ring", "short tube"]);
          return {
            question: `You put a thick ${thing} of ${metal} into a magnetic field and cool it until it's superconducting. Then you take the magnet away. What happens to the field in the hole?`,
            right: ["It stays, held by a current around the hole", "If the flux started to drop, there would be a voltage around the ring, and the current that starts then doesn't die."],
            wrong: [["It's pushed out of the hole when the metal is cooled", "The metal pushes the field out of itself. But the hole isn't metal, so the field can stay there.", "resistance-is-all"], ["It goes away together with the magnet that made it", "When the magnet leaves, a current takes over its job, and that needs no battery.", "needs-a-push"]],
            solution: ["During cooling, the field goes out of the metal but not out of the hole.", "When you take the magnet away, the flux in the hole would drop. That makes a voltage around the ring, which starts a current that works against the change.", "In a superconductor that current keeps going for good, so the flux stays."],
            sense: "So you can carry a piece of magnetic field around in a ring, as long as you keep it cold.",
            because: "The flux through the hole is a whole number of steps, tied to the turns of the phase around it. A whole number can't slowly fade away.",
          };
        },
        (r) => {
          const k = r.pick([2, 3, 4]), metal = r.pick(["lead", "tin", "mercury", "indium"]);
          return {
            question: `It takes energy to keep a magnetic field out of ${metal}. If the field becomes ${k} times as strong, how much energy does it take then?`,
            right: [`${k * k} times as much`, "The energy per cubic meter is B²/(2μ₀), so it goes with the square of the field."],
            wrong: [[`${k} times as much`, "The energy isn't proportional to the field. It goes with the square.", "changes-evenly"], ["The same, because without resistance nothing is lost", "It's true that nothing is lost. But the field has to be pushed aside once, and that takes energy.", "resistance-is-all"]],
            solution: ["To keep the field out, the metal has to push it aside. Per cubic meter, that takes as much energy as the field would have had there.", "This energy is B²/(2μ₀).", `With ${k} times the field, that's ${k} × ${k} = ${k * k} times as much.`],
            sense: "The energy that the metal gains by forming pairs is a fixed amount. So at some point it's cheaper to give up the pairs, and for lead that happens at about 0.08 tesla.",
            because: "Imagine pushing the field aside bit by bit. The pressure you push against also grows with the square of the field, so the work does too.",
          };
        },
      ],
      3: [
        (r) => {
          const hot = r.chance(0.5), metal = r.pick(["lead", "tin", "indium"]);
          return {
            question: `Two lumps of ${metal} end up in the same magnetic field, both superconducting. The first was cooled before the field came, and the second was cooled in the field. ${hot ? "What's different about them now?" : "Which of them has a field inside?"}`,
            right: [hot ? "Nothing, because neither one has a field inside" : "Neither one of them", "A superconductor in a given field always ends up in the same state, no matter what happened before."],
            wrong: [[hot ? "The second one still has its field inside" : "Only the second one, because it was cooled in the field", "That's what zero resistance alone would do. The shared wave pushes the field out in both cases.", "resistance-is-all"], [hot ? "The first one has no current in its skin, because it never had a field" : "Only the first one, because it was already cold when the field came", "Both need a current in the skin. In the first one it started when the field came, and in the second when the metal got cold.", "field-must-touch"]],
            solution: ["The first lump was cold when the field came, so currents in its skin hold the field off.", "The second lump had the field inside. When the pairs form, the shared wave drives the same current in its skin, and the field goes out.", "The current in the skin depends only on A and not on the history, so both end up the same."],
            sense: "That's why being superconducting counts as a state of matter, like ice. It doesn't matter how you got there.",
            because: "If they ended up different, you could go through a cycle of cooling and switching and gain energy every time around. With a true state of matter, that never happens.",
          };
        },
        (r) => {
          const [metal, use] = r.pick([["niobium and titanium", "the magnet of an MRI scanner in a hospital"], ["niobium and titanium", "the magnets of a big particle accelerator"], ["niobium and titanium", "the magnets of a floating train"], ["niobium and tin", "a very strong laboratory magnet"], ["niobium and tin", "the magnets that hold the hot gas in a fusion machine"]] as const);
          return {
            question: `The wire for ${use} is a mixture of ${metal}. The field there is so strong that it goes through the wire in thin threads. Why do people put tiny flaws into the wire on purpose?`,
            right: ["They hold the threads in place, because moving threads make a voltage and heat", "A moving thread is a changing field, which creates a voltage along the wire, and voltage times current is heat."],
            wrong: [["They slow the pairs down, so that the current in the wire can't get too strong", "Flaws don't slow the pairs at all. The strength of the current is set from outside.", "needs-a-push"], ["They keep the magnetic field out of the wire altogether", "In such a strong field that would take too much energy. The threads are there, and the point is that they mustn't move.", "resistance-is-all"]],
            solution: ["A strong field gets into this kind of wire in threads. The pairs run in a circle around each thread, and everything in between stays superconducting.", "The current pushes the threads sideways. If they moved, the flux at each place would change, and that would create a voltage along the wire.", "A thread that sits on a flaw stays there. So the voltage stays zero, and the magnet runs without any loss."],
            sense: "It's a rare case where a dirty material is better than a clean one.",
            because: "If you take the flaws out by heating the wire carefully for a long time, it carries far less current before it shows any resistance.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), metal = r.pick(["lead", "tin", "niobium"]);
          return {
            question: `${who} says: “No resistance can be exactly zero. The current in a ring of ${metal} must get a little weaker every day, just too little to notice.” What's wrong with that?`,
            right: ["The current goes in whole flux steps, so it can't shrink just a little", "The phase makes n full turns around the ring. A weaker current would have n − 1 turns, and there's nothing in between."],
            wrong: [["Nothing, because without a battery every current has to fade in the end", "That's our experience with ordinary metals. Here the number of turns would have to jump, and for that the wave would have to be torn.", "needs-a-push"], ["The magnetic field of the ring keeps pushing the pairs along", "The field of a steady current does no work on it. It only holds the flux that goes with it.", "field-must-touch"]],
            solution: ["The phase has to match when it gets back to the start, so it makes a whole number n of turns.", "The flux in the ring goes with n, and so does the current.", "To lose even a little, the ring would have to lose a whole turn. For that the wave would have to be torn all the way through the metal, and in a thick, cold ring that practically never happens."],
            sense: "In a very thin wire that's almost too warm to be superconducting, it does happen now and then, and there you can measure a little resistance.",
            because: "Wind a cord five times through a ring and tie its ends together. You can pull it and shift it all you like, but it stays at five until you cut it.",
          };
        },
        (r) => {
          const metal = r.pick(["lead", "niobium"]), magnet = r.pick(["A small magnet", "A light but strong magnet", "A magnet as small as a coin"]);
          return {
            question: `${magnet} floats above a dish of cold ${metal}. What holds it up, and where does the energy for that come from, hour after hour?`,
            right: ["Currents in the skin of the metal push it up, and that takes no energy at all", "The magnet doesn't move, so no work is done on it, and the currents lose nothing."],
            wrong: [["Currents in the skin push it up, and the cooling supplies the energy for them", "All the cooling does is keep out the heat of the room. The currents don't need a supply.", "needs-a-push"], ["Nothing has to hold it up, since a magnet near such a cold metal has no weight", "Gravity still pulls on it. What holds it up is the magnetic field, squeezed between the magnet and the metal.", "law-switched-off"]],
            solution: ["The magnet's field can't get into the metal, because currents in the skin make a field against it.", "So it's as if there were a second magnet below, turned the other way around, and the two push each other apart.", "Holding something still takes no work. A table doesn't do any either. And the currents run without any loss."],
            sense: "Come back the next day, and it's still floating at the same height, as long as someone has kept the dish cold.",
            because: "If the magnet sank a little, the field below it would be squeezed more and push harder. So there's a height where everything balances, and staying there costs nothing.",
          };
        },
        (r) => {
          const metal = r.pick(METALS), narrow = r.chance(0.5);
          return {
            question: `A steady current runs through a superconducting wire of ${metal} that starts out thick and then gets thin. For a pair, ½ m v² + qφ is the same all along the wire. ${narrow ? "Where is qφ, the electric energy of a pair, lower?" : "How does qφ, the electric energy of a pair, change from the thick part to the thin part?"}`,
            right: [narrow ? "In the thin part, where the pairs move faster" : "It gets lower, because the pairs move faster there", "The same current has to get through a smaller cross section, so v is larger and qφ has to be smaller."],
            wrong: [[narrow ? "Nowhere, because without resistance it's the same all along" : "It doesn't change, because there's no resistance", "That's true for a wire of even thickness. What stays the same everywhere is the sum of the two energies.", "resistance-is-all"], [narrow ? "In the thick part, where nothing has to push" : "It gets higher, because the pairs have to be pushed through the narrow part", "They only need a push to speed up, and they get it by moving to a lower qφ.", "needs-a-push"]],
            solution: ["The current is steady, so the same number of pairs passes every point each second. In the thin part they have to be faster.", "The phase turns at the same rate all along the wire, and ½ m v² + qφ sets that rate. So the sum is the same everywhere.", "Where ½ m v² is larger, qφ is smaller."],
            sense: "Water does the same thing in a pipe: where it moves faster, its pressure is lower. The differences here are far below a millionth of a volt.",
            because: "Follow one pair into the thin part. It speeds up, so a force must have pulled it forward, and a force points toward lower energy.",
          };
        },
      ],
    }),
  },
  {
    id: "flux-steps", name: "Flux in whole steps",
    spot: "A ring, a tube or a hole in a superconductor holds a magnetic field, and you're asked how many steps it holds, how strong the field of one step is, or which fields are possible.",
    teach: [
      "Wrap a patterned paper ribbon around your wrist and glue the ends together. You can twist it before you glue it, but the pattern only matches at the seam if you've twisted it a whole number of times. The phase around a hole is like that ribbon.",
      "A field through the hole twists the ribbon. The twist is q/ħ times the flux, and flux is field times area. Since the twists have to be whole, the flux can only be Φ = n h/q.",
      "For pairs the charge is q = 2e, so one step is h/2e = 2.07 × 10⁻¹⁵ tesla-square meters. That's the same for every ring, whatever its metal or size. In a small hole one step takes a strong field, and in a large hole a very weak one.",
      "That's why nobody notices the steps in a large ring, which holds many millions of them. You need a hole as thin as a hair, or a meter that can detect a single step.",
    ],
    see: {
      demo: { plot: "abshift" },
      guess: "Electrons pass a hidden coil on both sides and make stripes. The slider sets the flux in the coil, in units of h/q. At which flux will the stripes be exactly where they were with the coil off?",
      saw: "At 1 and at 2. A flux of h/q turns the phase by one whole turn, and a whole turn changes nothing. At 0.5 the bright stripes are where the dark ones were. In a ring, the pairs have to come back to the very same arrow, so only whole steps are allowed there, and for pairs q is 2e.",
    },
    plan: [
      "Find the area of the hole in square meters. Watch the powers of ten, and for a round hole use the radius.",
      "Multiply field times area to get the flux.",
      "Divide by 2.07 × 10⁻¹⁵ to get the number of steps.",
      "If the superconductor goes all the way around the hole, only whole numbers are possible, so take the nearest one.",
    ],
    say: {
      ask: "Why can't a superconducting ring hold just any amount of flux?",
      points: ["All the pairs share one wave", "Its phase has to match after one trip around the ring", "So it turns a whole number of times", "The flux goes with the number of turns"],
      model: "Because there's one wave all around the ring. If I follow its phase once around, I have to get back to the same arrow I started with, so it has turned a whole number of times. Deep in the metal the pairs aren't moving, so all of that turning comes from the flux. That means the flux can only be what one turn needs, or two, or three, and each of those is h/2e.",
    },
    step: "Once around the ring",
    before: { lesson: "vector-potential", what: "flux as the sum of A around a loop, and what it does to the phase" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.15)) {
          const k = r.pick([4, 6, 8]), value = 4.14 / k, where = r.pick(["a newly found metal", "a strange new crystal", "a material that somebody dreams up", "a thin layer of a new alloy"]);
          return {
            question: `Suppose that in ${where}, the wave is shared by groups of ${k} electrons instead of pairs. For one electron, h/e is 4.14 × 10⁻¹⁵ T m². How large would one step of flux in a ring be, in units of 10⁻¹⁵ T m²?`,
            right: { value, why: `The step is h/q, and here q = ${k} e, so it's 4.14 / ${k} = ${num(value)}.` },
            wrong: [
              { value: 2.07, why: `That's the step for pairs. Here ${k} electrons act as one.`, mistake: "rule-for-one", work: ["h/2e = 2.07"] },
              { value: 4.14 * k, why: "You multiplied. But a larger charge turns the phase faster, so it takes less flux to make a full turn.", mistake: "upside-down", work: [`4.14 × ${k} = ${num(4.14 * k)}`] },
              { value: value / 2, why: "You also divided by 2, as you would for pairs. But the whole group has already been counted.", mistake: "rule-for-one", work: [`4.14 / ${2 * k} = ${num(value / 2)}`] },
            ],
            typed: { unit: "× 10⁻¹⁵ T m²", hint: "The step is h/q, where q is the charge of whatever shares the wave." },
            solution: ["One full turn of the phase takes the flux h/q, where q is the charge of whatever shares the wave.", `Here q = ${k} e, so the step is 4.14 / ${k} = ${num(value)}, in units of 10⁻¹⁵ T m².`],
            sense: "You can also use this backward: the size of the step tells you what's moving there. In 1961 it was measured to be 2.07, and that gave the pairs away.",
            // Let the flux grow bit by bit until the phase has gone around once.
            proof: () => { let flux = 0, turned = 0; const bit = 1e-19, each = (k * 1.6e-19 * bit * 2 * Math.PI) / (4.14e-15 * 1.6e-19); while (turned < 2 * Math.PI) { turned += each; flux += bit; } return flux / 1e-15; },
          };
        }
        const [source, B] = r.pick([["The field of the Earth, 5 × 10⁻⁵ tesla,", 5e-5], ["The field of a beating heart, 5 × 10⁻¹¹ tesla,", 5e-11], ["The field near a power line, 10⁻⁶ tesla,", 1e-6], ["The field of a small coil, 2 × 10⁻⁶ tesla,", 2e-6], ["The field of a toy magnet half a meter away, 3 × 10⁻⁷ tesla,", 3e-7], ["The field in a well shielded box, 10⁻⁹ tesla,", 1e-9], ["The weak field between the planets, 5 × 10⁻⁹ tesla,", 5e-9]] as const), [say, side] = r.pick([["0.05 mm", 5e-5], ["0.1 mm", 1e-4], ["0.2 mm", 2e-4], ["0.5 mm", 5e-4], ["1 mm", 1e-3], ["2 mm", 2e-3], ["5 mm", 5e-3], ["1 cm", 1e-2]] as const);
        const n = (B * side * side) / STEP;
        if (n < 0.5 || n > 60000) return null;
        return {
          question: `${source} goes straight through a square loop of superconductor, ${say} by ${say}. How many steps of h/2e = 2.07 × 10⁻¹⁵ T m² is that? (Give the number just as it comes out, whole or not.)`,
          right: { value: n, why: `The area is ${squared(side)} = ${num(side * side)} m². Field times area is ${num(B * side * side)}, and dividing by 2.07 × 10⁻¹⁵ gives ${num(n)}.` },
          wrong: [
            { value: n / 2, why: "You divided by h/e, the step for single electrons. For pairs it's half of that.", mistake: "single-electrons", work: [`${num(B * side * side)} / (4.14 × 10⁻¹⁵) = ${num(n / 2)}`] },
            { value: n / side, why: "You multiplied by the side only once. For the area it has to be squared.", mistake: "changes-evenly", work: [`${num(B)} × ${num(side)} / (2.07 × 10⁻¹⁵) = ${num(n / side)}`] },
            { value: n * 1000, why: "A power of ten slipped in the area when you converted the side to meters.", mistake: "lost-power", work: [`Area ${num(side * side * 1000)} instead of ${num(side * side)}`] },
          ],
          typed: { unit: "steps", hint: "Work out the area in square meters and multiply by the field. Then see how many steps fit into that." },
          solution: [`Area: ${num(side)} m × ${num(side)} m = ${num(side * side)} m².`, `Flux: ${num(B)} × ${num(side * side)} = ${num(B * side * side)} T m².`, `Steps: ${num(B * side * side)} / (2.07 × 10⁻¹⁵) = ${num(n)}.`],
          sense: n > 1000 ? "One step more or less is a tiny part of this field, and that's why such a loop is such a sensitive meter." : n > 1 ? (B > 1e-5 ? "This field turns every compass, but so few steps of it fit into this tiny loop that you can count them one by one." : "Such a weak field would hardly turn a compass, but you can still count its steps one by one.") : "That's less than one step. But good electronics can read off a tiny part of a step, so even this can be detected.",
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
            { value: value / 4, why: `${d} thousandths of a millimeter is the width. The radius is half of that, and the area goes with the square of the radius.`, mistake: "changes-evenly", work: [`Area = π × (${d} × 10⁻⁶)² = ${num(area * 4)} m²`, `Field: ${num(value / 4)}`] },
            { value: 2 * value, why: "You used h/e, which is the step for single electrons. For pairs it's half of that.", mistake: "single-electrons", work: [`${k === 1 ? "" : `${k} × `}4.14 × 10⁻¹⁵ / ${low(area)} = ${num(2 * value * 1e-6)} T`] },
            ...(k > 1 ? [{ value: one, why: `That's the field of one step, but the hole holds ${k} of them.`, mistake: "stopped-early", work: [`2.07 × 10⁻¹⁵ / ${low(area)} = ${num(one * 1e-6)} T`] }] : [{ value: value * Math.PI, why: "That's the area of a square with side r. For a round hole you need the π as well.", mistake: "rule-for-one", work: [`Area = (${num(d / 2)} × 10⁻⁶)² = ${num(area / Math.PI)} m²`, `Field: ${num(value * Math.PI)}`] }]),
          ],
          typed: { unit: "millionths of a tesla", hint: "Flux is field times area, so the field is flux divided by area. The area of a round hole is π times the radius squared." },
          solution: [`Area: the radius is ${num(d / 2)} × 10⁻⁶ m, and π × (${num(d / 2)} × 10⁻⁶)² = ${num(area)} m².`, `Flux: ${k === 1 ? "one step, 2.07 × 10⁻¹⁵ T m²" : `${k} × 2.07 × 10⁻¹⁵ = ${num(k * STEP)} T m²`}.`, `Field = flux / area = ${num(k * STEP)} / ${low(area)} = ${num(value * 1e-6)} T.`],
          sense: `The Earth's field is about 50 of these units. ${value > 5 ? "So you can measure this if you work carefully." : "So this is very weak, and it's hard to see next to the Earth's field."}`,
          // Cut the hole into thin rings and add up the flux of a test field until it comes out right.
          proof: () => solve((b) => { let flux = 0; for (let i = 0; i < 1000; i++) { const rad = ((i + 0.5) * d) / 2000; flux += b * 1e-6 * 2 * Math.PI * rad * 1e-6 * (d / 2000) * 1e-6; } return flux - k * STEP; }, 0, 1e4),
        };
      }
      if (r.chance(0.5)) {
        const B = r.pick([0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12]), many = r.chance(0.5), gap = Math.sqrt(STEP / B) * 1e9, use = B <= 3 ? "a hospital magnet" : B <= 8 ? "a magnet in a particle accelerator" : "a strong laboratory magnet", wide = r.pick([10, 20, 30, 50]), count = ((wide * 1e-6) ** 2 * B) / STEP;
        const story = `In the wire of ${use}, a field of ${num(B)} tesla goes through the superconductor in thin threads, and each thread holds one step, 2.07 × 10⁻¹⁵ T m².`;
        if (many) return {
          question: `${story} How many thousand threads go through a square with sides of ${wide} thousandths of a millimeter?`,
          right: { value: count / 1000, why: `The flux through the square is ${num(B)} × (${wide} × 10⁻⁶)² = ${num(B * (wide * 1e-6) ** 2)}. That's ${num(count)} steps, and just as many threads.` },
          wrong: [
            { value: count / 2000, why: "You gave each thread h/e. It's pairs that circle around it, so it holds h/2e.", mistake: "single-electrons", work: [`${num(B * (wide * 1e-6) ** 2)} / (4.14 × 10⁻¹⁵) = ${num(count / 2)}`] },
            { value: wide / gap, why: "That's how many fit side by side along one edge. The square has just as many rows, so multiply once more.", mistake: "stopped-early", work: [`${num(wide * 1000)} nm / ${num(gap)} nm = ${num((wide * 1000) / gap)}`] },
            { value: (count * Math.PI) / 4000, why: "You used the area of a circle, but the question is about a square.", mistake: "rule-for-one", work: [`With π × (${wide / 2} × 10⁻⁶)²: ${num((count * Math.PI) / 4)}`] },
          ],
          typed: { unit: "thousand", hint: "How much flux goes through the square, and how many steps fit into that?" },
          solution: [`Area: (${wide} × 10⁻⁶)² = ${num((wide * 1e-6) ** 2)} m².`, `Flux: ${num(B)} × ${num((wide * 1e-6) ** 2)} = ${num(B * (wide * 1e-6) ** 2)} T m².`, `Threads: ${num(B * (wide * 1e-6) ** 2)} / (2.07 × 10⁻¹⁵) = ${num(count)}, or ${num(count / 1000)} thousand.`],
          sense: `They're only about ${num(gap, 2)} nm apart. In weaker fields, people have made patterns of threads like this visible with iron dust as fine as smoke.`,
          // Give each thread its own small square and see how many squares fill the large one.
          proof: () => ((wide * 1000) / solve((s) => B * (s * 1e-9) ** 2 - STEP, 0.1, 1e4)) ** 2 / 1000,
        };
        return {
          question: `${story} Imagine the threads in rows, like trees in an orchard, each in the middle of its own small square. How far is it from one thread to the next, in nanometers?`,
          right: { value: gap, why: `Each square holds one step: ${num(B)} × s² = 2.07 × 10⁻¹⁵. So s² = ${num(STEP / B)} and s = ${num(gap)} nm.` },
          wrong: [
            { value: gap * Math.SQRT2, why: "You gave each thread h/e. For pairs it's half of that.", mistake: "single-electrons", work: [`√(4.14 × 10⁻¹⁵ / ${num(B)}) = ${num(gap * Math.SQRT2 * 1e-9)} m`] },
            { value: (Math.sqrt(STEP) * 1e9) / B, why: "You took the root of the step but not of the field. The field belongs under the root too.", mistake: "changes-evenly", work: [`√(2.07 × 10⁻¹⁵) / ${num(B)} = ${num(Math.sqrt(STEP) / B)} m`] },
            { value: Math.sqrt(STEP * B) * 1e9, why: "You multiplied by the field. But in a stronger field the threads are closer together.", mistake: "upside-down", work: [`√(2.07 × 10⁻¹⁵ × ${num(B)}) = ${num(Math.sqrt(STEP * B))} m`] },
          ],
          typed: { unit: "nm", hint: "The small square around a thread holds exactly one step of flux. Find its area, then take the root." },
          solution: ["Give each thread its own small square with side s, so that one step of flux goes through it.", `Field × area = one step: ${num(B)} × s² = 2.07 × 10⁻¹⁵, so s² = ${num(STEP / B)} m².`, `s = ${num(gap * 1e-9)} m, or ${num(gap)} nm.`],
          sense: "Four times the field brings the threads twice as close. When they get so close that their middles touch, there's no superconductor left between them.",
          // Put a million threads into a large square, find its side, and see how far apart a thousand rows stand.
          proof: () => solve((side) => B * side * side - 1e6 * STEP, 0, 1) / 1000 * 1e9,
        };
      }
      const d = r.pick([8, 10, 12, 15, 20, 25]), area = Math.PI * (d / 2) ** 2 * 1e-12, one = (STEP / area) * 1e6, B = r.int(8, 120), exact = B / one, n = Math.round(exact), value = n * one, metal = r.pick(["tin", "lead", "niobium", "indium"]);
      // The field before must differ clearly from the one that stays.
      if (n < 1 || n > 6 || Math.abs(exact - n) < 0.075 * exact || Math.abs(exact - n) > 0.42) return null;
      const single = Math.round(exact / 2) * 2 * one;
      return {
        question: `A tiny tube of ${metal} with a round hole, ${d} thousandths of a millimeter wide, is cooled in a field of ${B} millionths of a tesla. It settles at the whole number of flux steps nearest to the flux of this field. Then the outside field is switched off. How strong is the field that stays in the hole, in millionths of a tesla? (h/2e = 2.07 × 10⁻¹⁵ T m²)`,
        right: { value, why: `One step in this hole is a field of ${num(one)}. The outside field would be ${num(exact)} steps, the nearest whole number is ${n}, and ${n} × ${num(one)} = ${num(value)}.` },
        wrong: [
          { value: B, why: "Zero resistance alone would keep exactly this field. But the wave has to fit onto itself, so only whole steps are allowed.", mistake: "resistance-is-all", work: [`${B}, as before`] },
          ...(single > 0 ? [{ value: single, why: "You used h/e for the step. Pairs carry this current, so the steps are half as large.", mistake: "single-electrons", work: [`One step: ${num(2 * one)}`, `Nearest: ${num(single)}`] }] : []),
          { value: n, why: "That's the number of steps. The question asks for the field.", mistake: "stopped-early", work: [`${num(exact)}, so ${n}`] },
        ],
        typed: { unit: "millionths of a tesla", hint: "Find the field of one step in this hole first. How many steps would the outside field be? Take the nearest whole number." },
        solution: [`Area of the hole: π × (${num(d / 2)} × 10⁻⁶)² = ${num(area)} m².`, `One step is a field of 2.07 × 10⁻¹⁵ / ${low(area)} = ${num(one * 1e-6)} T, or ${num(one)} millionths.`, `The outside field would be ${B} / ${num(one)} = ${num(exact)} steps. That isn't a whole number, so it settles at ${n}.`, `A current in the metal makes up the difference. When the outside field is gone, ${n} ${n === 1 ? "step stays" : "steps stay"}: ${n} × ${num(one)} = ${num(value)} millionths of a tesla.`],
        sense: `The outside field was ${B}, but the tube holds ${num(value)}. The experiments of 1961 were the first to see jumps to whole steps like these.`,
        // Compare the misfit of every whole number, by walking the phase around the hole.
        proof: () => { const want = B * 1e-6 * area; let best = 0; for (let k = 0; k <= 40; k++) if (Math.abs((want / STEP) * 2 * Math.PI - k * 2 * Math.PI) < Math.abs((want / STEP) * 2 * Math.PI - best * 2 * Math.PI)) best = k; return ((best * STEP) / area) * 1e6; },
      };
    },
  },
  {
    id: "one-junction", name: "Current and swings at a thin gap",
    spot: "Two superconductors nearly touch, and the question is about a phase difference, a voltage, microwaves or how often the current swings.",
    teach: [
      "Picture two clocks side by side, each with one hand. As long as they run at the same rate, the angle between the hands stays the same. Make one of them run a little faster, and the angle keeps growing, turn after turn. The two superconductors are like those clocks. The hands are their phases, and a voltage is what makes one run faster than the other.",
      "The current across the gap depends only on the angle between the hands: J₀ sin δ. With no voltage the angle stays put, so you get a steady current, and the angle decides how much. With a steady voltage the angle goes around and around, and the sine swings from plus to minus and back.",
      "How often does it swing? Each full turn takes 2.07 × 10⁻¹⁵ volts times seconds, so the number of swings per second is V divided by 2.07 × 10⁻¹⁵. That's the same number as for a step of flux. Even a millionth of a volt gives 483 million swings.",
      "Microwaves can lock onto these swings. Then a steady current appears again, but only when the voltage is a whole number times h f/2e. That's how laboratories make the standard volt.",
    ],
    see: {
      demo: { plot: "josephson" },
      guess: "Leave the voltage at 0 and set the phase difference to 90°. Will there be a current, although nothing is pushing? Then set the voltage to 0.1 thousandths of a volt. Will the current get stronger, or will it do something else?",
      saw: "At 90° with no voltage, the current holds steady at its largest value. With 0.1 thousandths of a volt it swings about 48 billion times a second, and on average nothing gets across. Twice the voltage makes it swing twice as fast, not twice as strongly.",
    },
    plan: [
      "Is there a voltage? If not, the current is steady: J₀ sin δ.",
      "With a voltage, the swings per second are V / (2.07 × 10⁻¹⁵), with V in volts.",
      "With microwaves, the steps are at V = n × 2.07 × 10⁻¹⁵ × f, with a whole number n.",
      "To get the phase at a later time, take δ at the start and add 360° for each full turn.",
    ],
    say: {
      ask: "Why doesn't a steady voltage across the gap give a steady current?",
      points: ["The current goes with the sine of the phase difference", "A voltage means a difference in energy, so the two phases turn at different rates", "The phase difference grows steadily, so its sine goes up and down", "The average is zero"],
      model: "The current across the gap depends only on the angle between the two phases. A voltage gives the pairs different energies on the two sides, and energy sets how fast a phase turns. So one phase runs ahead of the other, and the angle between them keeps growing. The sine of a growing angle swings between plus and minus, so the current runs back and forth billions of times a second, and on average nothing gets across.",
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
            question: `${pieces} are separated by a very thin layer of oxide. Without a voltage, at most ${J0} millionths of an ampere can cross. Right now there's no voltage, and the two phases differ by ${d}°. How large is the current, in millionths of an ampere? Give the sign too.`,
            right: { value, why: `J = J₀ sin δ = ${J0} × sin ${d}° = ${num(value)}, and it needs no voltage.` },
            wrong: [
              { value: 0, why: "A current without a voltage is exactly what you get here. All that matters is the phase difference.", mistake: "needs-a-push", work: ["No voltage, no current."] },
              { value: J0 * cosine(d), why: "You used the cosine, which belongs to the part that only turns the arrow. The part that makes it longer goes with the sine.", mistake: "upside-down", work: [`${J0} × cos ${d}° = ${num(J0 * cosine(d))}`] },
              { value: (J0 * d) / 90, why: "You let the current grow evenly with the angle. But it goes with the sine, which flattens out toward 90° and then comes back down.", mistake: "changes-evenly", work: [`${J0} × ${d} / 90 = ${num((J0 * d) / 90)}`] },
            ],
            typed: { unit: "millionths of an ampere", hint: "Use J = J₀ sin δ. Is your calculator set to degrees?" },
            solution: [`The current across a thin gap is J = J₀ sin δ.`, `sin ${d}° = ${num(sine(d))}, so J = ${J0} × ${inside(sine(d))} = ${num(value)} ${Math.abs(value) === 1 ? "millionth" : "millionths"} of an ampere.`],
            sense: d > 180 ? "Past half a turn the sine is negative, so the pairs cross the other way." : "It's no more than J₀, as it has to be.",
            // Follow the two arrows for a very short time: what leaks over makes the one longer.
            proof: () => { const K = 1e-6, re = 1 + K * Math.sin(degrees(d)), im = -K * Math.cos(degrees(d)); return (J0 * (re * re + im * im - 1)) / (2 * K); },
          };
        }
        const V = r.pick([0.5, 1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 25, 30, 40, 50, 80, 100, 200]), f = (V * 1e-6) / STEP / 1e9;
        if (kind === 1) return {
          question: `${pieces} are separated by a very thin layer of oxide, with a steady voltage of ${V === 1 ? "one millionth" : `${num(V)} millionths`} of a volt across it. How many billion times a second does the current swing? (h/2e = 2.07 × 10⁻¹⁵ volt-seconds)`,
          right: { value: f, why: `Swings per second = V / (2.07 × 10⁻¹⁵) = ${num(V)} × 10⁻⁶ / (2.07 × 10⁻¹⁵) = ${num(f * 1e9)}.` },
          wrong: [
            { value: f / 2, why: "You divided by h/e. But it's pairs that cross, with charge 2e, so the current swings twice as often.", mistake: "single-electrons", work: [`${num(V)} × 10⁻⁶ / (4.14 × 10⁻¹⁵) = ${num((f / 2) * 1e9)}`] },
            { value: f * 2 * Math.PI, why: "That's how many radians δ turns in a second. One swing is a full turn, 2π radians.", mistake: "turn-or-radian", work: [`q V/ħ = ${num(f * 2 * Math.PI * 1e9)}`] },
            { value: f * 1000, why: "A power of ten slipped. A millionth of a volt is 10⁻⁶, and a billion is 10⁹.", mistake: "lost-power", work: [`With ${num(V)} × 10⁻³ volts: ${num(f * 1e12)}`] },
          ],
          typed: { unit: "billion a second", hint: "One full turn of δ takes 2.07 × 10⁻¹⁵ volts times seconds. How many turns fit into one second?" },
          solution: ["The voltage makes the phase difference turn, and each full turn is one swing of the current.", `Swings per second: V / (h/2e) = ${num(V)} × 10⁻⁶ / (2.07 × 10⁻¹⁵) = ${num(f * 1e9)}.`, `That's ${num(f)} billion.`],
          sense: `${f < 3 ? "For comparison, the waves in a microwave oven swing 2.45 billion times a second." : f < 40 ? "Radar and satellites work in this range." : "That's far above any ordinary radio."}`,
          // Let the phase difference run for a millionth of a second, step by step, and count its turns.
          proof: () => { const rate = (Q * V * 1e-6) / ((Q * STEP) / (2 * Math.PI)); let angle = 0; for (let i = 0; i < 1000; i++) angle += rate * 1e-9; return angle / (2 * Math.PI) / 1e-6 / 1e9; },
        };
        const F = r.pick([0.5, 1, 2, 2.45, 5, 8, 9, 10, 12, 20, 24, 35, 50, 70, 90, 100]), U = F * 1e9 * STEP * 1e6;
        return {
          question: `The current between ${pieces.toLowerCase()} with a thin gap between them swings ${num(F)} billion times a second. What steady voltage is there across the gap, in millionths of a volt? (h/2e = 2.07 × 10⁻¹⁵ volt-seconds)`,
          right: { value: U, why: `V = swings per second × h/2e = ${num(F)} × 10⁹ × 2.07 × 10⁻¹⁵ = ${num(U * 1e-6)} V.` },
          wrong: [
            { value: 2 * U, why: "You used h/e. A pair has twice the charge, so half the voltage is enough.", mistake: "single-electrons", work: [`${num(F)} × 10⁹ × 4.14 × 10⁻¹⁵ = ${num(2 * U * 1e-6)}`] },
            { value: U / (2 * Math.PI), why: "You divided by 2π. But the swings are already counted in full turns, and h/2e goes with full turns.", mistake: "turn-or-radian", work: [`${num(U)} / 2π = ${num(U / 2 / Math.PI)}`] },
            { value: 1 / U, why: "You turned the fraction upside down. More swings take more voltage, not less.", mistake: "upside-down", work: [`1 / ${num(U)} = ${num(1 / U)}`] },
          ],
          typed: { unit: "millionths of a volt", hint: "Each full swing takes 2.07 × 10⁻¹⁵ volts times seconds." },
          solution: ["One swing is one full turn of the phase difference, and that takes 2.07 × 10⁻¹⁵ volts times seconds.", `So ${num(F)} billion swings in one second take ${num(F)} × 10⁹ × 2.07 × 10⁻¹⁵ = ${num(U * 1e-6)} volts.`, `That's ${num(U)} millionths of a volt.`],
          sense: "We can measure frequencies better than anything else, so this is a very precise way to measure a small voltage.",
          proof: () => solve((u) => ((Q * u * 1e-6) / ((Q * STEP) / (2 * Math.PI))) / (2 * Math.PI) - F * 1e9, 0, 1e6),
        };
      }
      const f = r.pick([9, 10, 15, 20, 24, 35, 50, 70, 75, 90, 94]), first = f * STEP * 1e15;
      if (level === 2) {
        const n = r.int(2, 9), V = n * first, kind = r.int(0, 2);
        if (kind === 0) return {
          question: `Microwaves with ${f} billion swings a second shine on a junction, and a steady current appears at certain voltages. What's the voltage of step number ${n}, in millionths of a volt? (h/2e = 2.07 × 10⁻¹⁵ volt-seconds)`,
          right: { value: V, why: `V = n h f/2e = ${n} × 2.07 × 10⁻¹⁵ × ${f} × 10⁹ = ${num(V * 1e-6)} V.` },
          wrong: [
            { value: 2 * V, why: "You used h/e, the number for single electrons.", mistake: "single-electrons", work: [`${n} × 4.14 × 10⁻¹⁵ × ${f} × 10⁹ = ${num(2 * V * 1e-6)}`] },
            { value: first, why: `That's the first step. Step number ${n} is ${n} times as high.`, mistake: "stopped-early", work: [`2.07 × 10⁻¹⁵ × ${f} × 10⁹ = ${num(first * 1e-6)}`] },
            { value: V / (2 * Math.PI), why: "h goes with full swings, and f already counts full swings, so you don't need 2π.", mistake: "turn-or-radian", work: [`${num(V)} / 2π = ${num(V / 2 / Math.PI)}`] },
          ],
          typed: { unit: "millionths of a volt", hint: "On step n, the current in the junction makes n swings during one swing of the microwaves." },
          solution: [`A steady current appears when the junction makes a whole number of swings during each swing of the microwaves. On step ${n} it makes ${n}.`, `So it swings ${n} × ${f} = ${n * f} billion times a second.`, `Every swing per second takes 2.07 × 10⁻¹⁵ volts: ${n * f} × 10⁹ × 2.07 × 10⁻¹⁵ = ${num(V * 1e-6)} V, or ${num(V)} millionths.`],
          sense: "The metal and the size of the junction don't matter. That's why laboratories anywhere in the world can make the same volt this way.",
          // Watch the junction for one swing of the microwaves. Which voltage makes n full turns of the phase in that time?
          proof: () => solve((u) => { let turns = 0; for (let i = 0; i < 100; i++) turns += (u * 1e-6 * (1 / (f * 1e9) / 100)) / STEP; return turns - n; }, 0, 1e5),
        };
        if (kind === 1) return {
          question: `Microwaves shine on a junction, and steady currents appear at voltages that are ${num(first, 4)} millionths of a volt apart. How many billion times a second do the microwaves swing? (h/2e = 2.07 × 10⁻¹⁵ volt-seconds)`,
          right: { value: f, why: `The steps are h f/2e apart, so f = ${num(first, 4)} × 10⁻⁶ / (2.07 × 10⁻¹⁵) = ${num(f * 1e9)}.` },
          wrong: [
            { value: f / 2, why: "You used h/e, but it's pairs that cross the junction.", mistake: "single-electrons", work: [`${num(first, 4)} × 10⁻⁶ / (4.14 × 10⁻¹⁵) = ${num((f / 2) * 1e9)}`] },
            { value: f * 2 * Math.PI, why: "That's the number of radians per second. The question asks for full swings.", mistake: "turn-or-radian", work: [`2π × ${f} = ${num(2 * Math.PI * f)}`] },
            { value: f / 1000, why: "A power of ten slipped on the way from volts to billions.", mistake: "lost-power", work: [`With ${num(first, 4)} × 10⁻⁹ volts: ${num(f * 1e6)}`] },
          ],
          typed: { unit: "billion a second", hint: "Neighboring steps are h f/2e apart." },
          solution: ["From one step to the next, the junction makes one more swing during each swing of the microwaves.", "One more swing per second takes 2.07 × 10⁻¹⁵ volts. So from step to step the voltage grows by 2.07 × 10⁻¹⁵ × f.", `f = ${num(first, 4)} × 10⁻⁶ / (2.07 × 10⁻¹⁵) = ${num(f * 1e9)}, or ${f} billion.`],
          sense: "So the steps work both ways. You can use them to make an exact voltage or to measure a frequency.",
          proof: () => solve((x) => 7 * x * 1e9 * STEP - 6 * x * 1e9 * STEP - first * 1e-6, 0, 1e5),
        };
        const time = r.pick([0.2, 0.5, 1, 2, 5, 10]), mV = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.8, 1]), turns = (mV * 1e-3 * time * 1e-9) / STEP;
        return {
          question: `For ${time === 1 ? "one billionth" : `${num(time)} billionths`} of a second, there's a voltage of ${mV === 1 ? "one thousandth" : `${num(mV)} thousandths`} of a volt across a junction, with none before or after. How many full turns does the phase difference make during that time? (h/2e = 2.07 × 10⁻¹⁵ volt-seconds)`,
          right: { value: turns, why: `Voltage times time is ${num(mV * time * 1e-12)} volt-seconds, and each turn takes 2.07 × 10⁻¹⁵ of them.` },
          wrong: [
            { value: turns / 2, why: "You used h/e. For pairs, a turn takes only half of that.", mistake: "single-electrons", work: [`${num(mV * time * 1e-12)} / (4.14 × 10⁻¹⁵) = ${num(turns / 2)}`] },
            { value: turns * 2 * Math.PI, why: "That's the angle in radians. The question asks for full turns.", mistake: "turn-or-radian", work: [`2π × ${num(turns)} = ${num(turns * 2 * Math.PI)}`] },
            { value: turns / time, why: "That would be right for one billionth of a second.", mistake: "stopped-early", work: [`${num(mV * 1e-12)} / (2.07 × 10⁻¹⁵) = ${num(turns / time)}`] },
          ],
          typed: { unit: "turns", hint: "One turn takes 2.07 × 10⁻¹⁵ volts times seconds. How many volts times seconds do you have?" },
          solution: ["The phase difference turns at the rate q V/ħ, which means one full turn for each h/2e of voltage times time.", `Voltage times time: ${num(mV)} × 10⁻³ × ${num(time)} × 10⁻⁹ = ${num(mV * time * 1e-12)} volt-seconds.`, `Turns: ${num(mV * time * 1e-12)} / (2.07 × 10⁻¹⁵) = ${num(turns)}.`],
          sense: "In some very fast circuits, a pulse of exactly one turn stands for a 1 and no pulse for a 0. It's one of the smallest and fastest signals there are.",
          proof: () => { let angle = 0; const dt = (time * 1e-9) / 2000; for (let i = 0; i < 2000; i++) angle += ((Q * mV * 1e-3) / ((Q * STEP) / (2 * Math.PI))) * dt; return angle / (2 * Math.PI); },
        };
      }
      if (r.chance(0.45)) {
        const n = r.pick([1, 1, 2, 3, 4, 5]), total = r.pick([0.5, 1, 1.5, 2, 5, 10]), each = n * first * 1e-6, N = total / each;
        if (N > 3e5) return null;
        return {
          question: `A laboratory makes ${num(total)} ${total === 1 ? "volt" : "volts"} from a long row of junctions, all in microwaves with ${f} billion swings a second. Each junction sits on step number ${n}. How many junctions does it take? (h/2e = 2.07 × 10⁻¹⁵ volt-seconds)`,
          right: { value: N, why: `Each one gives ${n === 1 ? "" : `${n} × `}2.07 × 10⁻¹⁵ × ${f} × 10⁹ = ${num(each)} V, and ${num(total)} / ${low(each)} = ${num(N)}.` },
          wrong: [
            { value: N / 2, why: "You used h/e, which makes it look as if each junction gives twice as much as it does.", mistake: "single-electrons", work: [`Each: ${num(2 * each)} V`, `${num(total)} / ${low(2 * each)} = ${num(N / 2)}`] },
            ...(n > 1 ? [{ value: N * n, why: `On step ${n} each junction gives ${n} times the voltage of the first step, so you need fewer of them.`, mistake: "stopped-early", work: [`${num(total)} / ${low(first * 1e-6)} = ${num(N * n)}`] }] : []),
            { value: N * 2 * Math.PI, why: "You used ħ instead of h. The microwaves are counted in full swings, and those go with h.", mistake: "turn-or-radian", work: [`Each: ${num(each / 2 / Math.PI)} V`, `${num(total)} / ${low(each / 2 / Math.PI)} = ${num(N * 2 * Math.PI)}`] },
          ],
          typed: { unit: "junctions", hint: "What voltage does one junction give on this step? In a row, the voltages add." },
          solution: [`On step ${n} one junction gives V = n h f/2e = ${n} × 2.07 × 10⁻¹⁵ × ${f} × 10⁹ = ${num(each)} V.`, "All the junctions are in a row, so their voltages add up.", `So it takes ${num(total)} / ${low(each)} = ${num(N)} junctions.`],
          sense: "Some chips have up to about 300,000 junctions on them. They don't even have to be alike, because the voltage doesn't depend on the junction.",
          // The phases of all junctions together: how many turns a second belong to this voltage, and how many does one junction make?
          proof: () => total / STEP / (n * f * 1e9),
        };
      }
      const d0 = r.pick([0, 0, 30, 45, 60, 90, 120]), V = r.pick([10, 20, 30, 40, 50, 60, 80, 100]), t = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), turns = (V * t * 1e-18) / STEP, d = d0 + 360 * turns, value = Math.sin(degrees(d));
      if (Math.abs(value) < 0.12 || turns > 1.6 || turns < 0.05) return null;
      return {
        question: `At the start, the phases on the two sides of a junction ${d0 === 0 ? "are equal" : `differ by ${d0}°`}. Then a steady voltage of ${V} millionths of a volt is switched on, and δ grows. What fraction of the largest possible current J₀ is flowing ${t} trillionths of a second later? Give the sign too. (h/2e = 2.07 × 10⁻¹⁵ volt-seconds, and a trillionth is 10⁻¹².)`,
        right: { value, why: `δ makes ${num(V * t * 1e-18)} / (2.07 × 10⁻¹⁵) = ${num(turns, 4)} turns, or ${num(360 * turns, 4)}°.${d0 ? ` With the ${d0}° from the start, that's ${num(d, 4)}°.` : ""} Its sine is ${num(value)}.` },
        wrong: [
          { value: Math.sin(degrees(d0 + 180 * turns)), why: "You used h/e for a full turn. With pairs, δ turns twice as fast.", mistake: "single-electrons", work: [`δ = ${num(d0 + 180 * turns, 4)}°`, `sin δ = ${num(Math.sin(degrees(d0 + 180 * turns)))}`] },
          ...(d0 ? [{ value: Math.sin(degrees(360 * turns)), why: `You left out the ${d0}° that was there at the start.`, mistake: "stopped-early", work: [`sin ${num(360 * turns, 4)}° = ${num(Math.sin(degrees(360 * turns)))}`] }, { value: Math.sin(degrees(d0)), why: "That was the current at the start. Since then, the voltage has turned the phase.", mistake: "stopped-early", work: [`sin ${d0}° = ${num(Math.sin(degrees(d0)))}`] }] : [{ value: turns, why: "That's the number of turns. The current depends on where the arrow points now, so take the sine of the angle.", mistake: "stopped-early", work: [`${num(turns, 4)} turns`] }]),
          { value: Math.sin(degrees(d0) + turns), why: "You counted a turn as one radian. A full turn is 360°, or 2π radians.", mistake: "turn-or-radian", work: [`sin(${d0 ? `${num(degrees(d0))} + ` : ""}${num(turns, 4)}) = ${num(Math.sin(degrees(d0) + turns))}`] },
        ],
        typed: { unit: "× J₀", hint: "How many turns does δ make in this time? Convert them to degrees, add the angle from the start, and take the sine." },
        solution: [`Voltage times time: ${V} × 10⁻⁶ × ${t} × 10⁻¹² = ${num(V * t * 1e-18)} volt-seconds.`, `Turns: ${num(V * t * 1e-18)} / (2.07 × 10⁻¹⁵) = ${num(turns, 4)}, which is ${num(360 * turns, 4)}°.`, d0 ? `δ = ${d0}° + ${num(360 * turns, 4)}° = ${num(d, 4)}°.` : `It started at zero, so δ is now ${num(d, 4)}°.`, `J/J₀ = sin ${num(d, 4)}° = ${num(value)}.`],
        sense: value < 0 ? "The minus sign means that the pairs are crossing the other way at this moment." : "A moment later it will be different, because the current keeps running back and forth.",
        // Follow δ in small steps.
        proof: () => Math.sin(moving({ x: degrees(d0), vx: (Q * V * 1e-6) / ((Q * STEP) / (2 * Math.PI)) / 1e12 }, () => [0, 0], (b) => b.t > t - t / 4000, t / 2000).x),
      };
    },
  },
  {
    id: "two-junctions", name: "Interference in a loop",
    spot: "A current can take two paths, each with a junction, and there's magnetic flux through the loop between them.",
    teach: [
      "Two friends are pushing a swing. If they push in step, their pushes help each other. If one of them always pushes half a swing later than the other, the pushes cancel, although both friends work as hard as before. What counts is the lag between them.",
      "The two branches of the loop are like those friends. Each one carries J₀ times the sine of its own phase, and the flux through the loop sets the lag between the phases: a full turn, 360°, for each flux quantum. With no flux or a whole number of quanta they're in step, and up to 2 J₀ gets through. With half a quantum the lag is 180°, and whatever one branch lets through, the other sends back.",
      "In between, put the two arrows tip to tail. For two equal arrows with the lag 360° × Φ/Φ₀, where Φ₀ is one flux quantum, the sum is 2 J₀ × |cos(half the lag)|, and that's 2 J₀ |cos(180° × Φ/Φ₀)|.",
      "The metal itself doesn't have to be in the field at all, as long as there's flux in the hole. And because one quantum is so tiny, a loop one millimeter wide can detect a change of a billionth of a tesla.",
    ],
    see: {
      demo: { plot: "squid" },
      guess: "At a whole flux quantum the full current gets through. Now move to half a quantum. Will half the current be left? And what about a quarter of the way, at 0.25?",
      saw: "At 0.5 nothing gets through at all, but at 0.25 there's still 71%. The curve is a cosine, flat at the top and steep near zero, and it starts over after each whole quantum.",
    },
    plan: [
      "Find the flux, which is field times the area of the loop. Divide by 2.07 × 10⁻¹⁵ to get the number of flux quanta.",
      "The lag between the two paths is 360° for each quantum.",
      "For two equal junctions, the most that gets through is 2 J₀ |cos(180° × number of quanta)|.",
      "If the junctions are different, or if you know one of the phases, add up the two arrows or the two sines yourself.",
    ],
    say: {
      ask: "At half a flux quantum no current gets through the loop. Are the junctions blocked?",
      points: ["Each junction works as before", "The flux makes the phases at the two junctions differ by half a turn", "So the two currents are equal and opposite, whatever the phase is", "It's like the dark stripe between two bright ones"],
      model: "No, each of them would still carry its current by itself. But the current at a junction goes with the sine of its phase, and the flux makes the two phases differ by half a turn. When you add half a turn to an angle, its sine changes sign. So whatever goes forward in one branch comes back in the other. It's like the dark stripe behind two slits, where both slits are open and still nothing arrives.",
    },
    step: "Add the two currents",
    before: { lesson: "quantum-behavior", what: "two slits, and how amplitudes from two paths add up or cancel" },
    make: (r, level): Made | null => {
      /** The most that can pass, found by trying out all phases. */
      const most = (a: number, b: number, quanta: number) => { let top = 0; for (let i = 0; i < 7200; i++) { const p = (Math.PI * i) / 3600; top = Math.max(top, a * Math.sin(p) + b * Math.sin(p + 2 * Math.PI * quanta)); } return top; };
      const share = (n: number) => Math.abs(cosine(180 * n)), field = r.pick(["the field of a small coil", "the field of the Earth", "the field of a passing car", "a field from outside"]);
      if (level === 1) {
        const whole = r.int(0, 3), part = r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 1 / 3, 0.35, 0.4, 0.45, 0.55, 0.6, 2 / 3, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95]), n = whole + part, value = 100 * share(n), J = r.chance(0.5) ? r.pick([2, 5, 10, 20, 50]) : 0, scale = J ? (2 * J) / 100 : 1, near = Math.abs(part - Math.round(part)), final = (x: number) => (J ? [`${2 * J} × ${num(x)} = ${num(2 * J * x)}`] : []);
        return {
          question: J
            ? `A loop has two equal junctions, and each can carry up to ${J} millionths of an ampere. Because of ${field}, there are ${quanta(n)} flux quanta in the loop. What's the largest current that can get through the loop without a voltage, in millionths of an ampere?`
            : `A superconducting loop has two equal junctions. Because of ${field}, there are ${quanta(n)} flux quanta in it. How much of the largest possible current can get through without a voltage, in percent?`,
          right: { value: value * scale, why: `|cos(180° × ${quanta(n)})| = ${num(value / 100)}${J ? `, and at most ${2 * J} can get through, so it's ${num(value * scale)}` : `, so it's ${num(value)}%`}.` },
          wrong: [
            { value: 100 * scale, why: "That's only true for a whole number of flux quanta. In between, the two currents are out of step.", mistake: "currents-as-numbers", work: [J ? `${J} + ${J} = ${2 * J}` : "Both junctions carry all they can: 100%"] },
            { value: 100 * (1 - 2 * near) * scale, why: "You let the current go down evenly from a whole quantum to a half. But it follows a cosine, which is flat at first and steep later.", mistake: "changes-evenly", work: [`${J ? 2 * J : 100} × (1 − 2 × ${quanta(near)}) = ${num(100 * (1 - 2 * near) * scale)}`] },
            { value: 100 * share(2 * n) * scale, why: "You used the whole lag between the two paths. The sum of two equal arrows goes with half the lag.", mistake: "stopped-early", work: [`|cos(360° × ${quanta(n)})| = ${num(share(2 * n))}`, ...final(share(2 * n))] },
            { value: 100 * Math.abs(sine(180 * n)) * scale, why: "You used the sine. But then nothing would get through without a field, and that's not what happens.", mistake: "upside-down", work: [`|sin(180° × ${quanta(n)})| = ${num(Math.abs(sine(180 * n)))}`, ...final(Math.abs(sine(180 * n)))] },
          ],
          typed: { unit: J ? "millionths of an ampere" : "%", hint: "Each flux quantum is a lag of 360° between the two paths. Two equal arrows with a lag add up to 2 J₀ times the cosine of half the lag." },
          solution: [`With ${quanta(n)} flux quanta, the lag between the two paths is 360° × ${quanta(n)} = ${num(360 * n)}°.`, `The sum of two equal arrows goes with the cosine of half the lag: |cos ${num(180 * n)}°| = ${num(value / 100)}.`, ...(J ? [`At most 2 × ${J} = ${2 * J} can get through, so here it's ${2 * J} × ${num(value / 100)} = ${num(value * scale)} millionths of an ampere.`] : [`So ${num(value)}% of the largest current can get through.`])],
          sense: near < 0.2 ? "We're close to a whole number of quanta, so most of the current gets through." : near > 0.38 ? "We're close to half a quantum, so most of the current cancels." : "We're between a whole number, where all of it gets through, and a half, where nothing does.",
          proof: () => (J ? most(J, J, n) : 50 * most(1, 1, n)),
        };
      }
      const [say, area] = r.pick([["0.1 mm by 0.1 mm", 1e-8], ["0.2 mm by 0.2 mm", 4e-8], ["0.5 mm by 0.5 mm", 2.5e-7], ["1 mm by 1 mm", 1e-6], ["2 mm by 2 mm", 4e-6]] as const), unit = area >= 2.5e-7 ? 1e-9 : 1e-6, name = unit === 1e-9 ? "billionths" : "millionths", one = STEP / area / unit, tens = unit === 1e-9 ? "10⁻⁹" : "10⁻⁶";
      if (level === 2) {
        if (r.chance(0.35)) return {
          question: `A loop with two equal junctions measures ${say}. You slowly raise the field through it, and the largest current that gets through rises and falls. How much does the field change from one maximum to the next, in ${name} of a tesla? (h/2e = 2.07 × 10⁻¹⁵ T m²)`,
          right: { value: one, why: `From one maximum to the next, the flux grows by one quantum. So the field grows by 2.07 × 10⁻¹⁵ / ${low(area)} = ${num(one * unit)} T.` },
          wrong: [
            { value: 2 * one, why: "You used h/e. Pairs have twice the charge, so half the flux makes a full turn.", mistake: "single-electrons", work: [`4.14 × 10⁻¹⁵ / ${low(area)} = ${num(2 * one * unit)} T`] },
            { value: one / 2, why: "Half a quantum takes you from a maximum to zero. It takes a whole one to get to the next maximum.", mistake: "stopped-early", work: [`Half of ${num(one)} = ${num(one / 2)}`] },
            { value: ((STEP / Math.sqrt(area)) * 1000) / unit, why: "The area is the side times the side, so you have to square the number in front as well, not only the unit.", mistake: "changes-evenly", work: [`Area ${num(Math.sqrt(area) / 1000)} instead of ${num(area)}`] },
          ],
          typed: { unit: `${name} of a tesla`, hint: "How much does the flux grow from one maximum to the next? Divide that by the area." },
          solution: ["The full current gets through whenever the flux is a whole number of quanta.", "So from one maximum to the next, the flux grows by 2.07 × 10⁻¹⁵ T m².", `The area is ${num(area)} m², so the field grows by 2.07 × 10⁻¹⁵ / ${low(area)} = ${num(one * unit)} T.`],
          sense: `The Earth's field is 50 millionths of a tesla, which is ${num(5e-5 / (one * unit), 2)} times as much. And good electronics can detect a tiny part of one quantum.`,
          // Raise the field in small steps past the first zero, and see where the two arrows line up again.
          proof: () => { let best = 0, at = 0; for (let k = 600; k <= 1400; k++) { const lag = (2 * Math.PI * k * 0.001 * one * unit * area) / STEP, long = Math.hypot(1 + Math.cos(lag), Math.sin(lag)); if (long > best) { best = long; at = k * 0.001 * one; } } return at; },
        };
        const n = r.int(1, 38) / 10, B = round(n * one, 5), real = B / one, value = 100 * share(real), J = r.pick([5, 10, 20, 50]), current = (2 * J * value) / 100;
        if (value < 3) return null;
        return {
          question: `A loop of ${say} has two equal junctions that can carry up to ${J} millionths of an ampere each. There's a field of ${num(B, 4)} ${name} of a tesla through it. What's the largest current that can get through without a voltage, in millionths of an ampere? (h/2e = 2.07 × 10⁻¹⁵ T m²)`,
          right: { value: current, why: `The flux is ${num(B, 4)} × ${tens} × ${num(area)} = ${num(B * unit * area, 4)}, or ${num(real, 4)} quanta. So the most is ${2 * J} × |cos(180° × ${num(real, 4)})| = ${num(current)}.` },
          wrong: [
            { value: 2 * J, why: "That would be right without a field, or with a whole number of quanta. Here the two paths are out of step.", mistake: "currents-as-numbers", work: [`${J} + ${J} = ${2 * J}`] },
            { value: 2 * J * share(real / 2), why: "You used h/e, so you found only half as many quanta as there are.", mistake: "single-electrons", work: [`${num(real / 2, 4)} quanta`, `${2 * J} × ${num(share(real / 2))} = ${num(2 * J * share(real / 2))}`] },
            { value: 2 * J * share(2 * real), why: "You used the cosine of the whole lag. For two equal arrows it's half the lag.", mistake: "stopped-early", work: [`${2 * J} × |cos(360° × ${num(real, 4)})| = ${num(2 * J * share(2 * real))}`] },
          ],
          typed: { unit: "millionths of an ampere", hint: "Find the number of flux quanta in the loop first. Then take 2 J₀ times the cosine of 180° times this number." },
          solution: [`Flux: ${num(B, 4)} × ${tens} T × ${num(area)} m² = ${num(B * unit * area, 4)} T m².`, `In quanta: ${num(B * unit * area, 4)} / (2.07 × 10⁻¹⁵) = ${num(real, 4)}.`, `Half the lag is 180° × ${num(real, 4)} = ${num(180 * real, 4)}°, and the size of its cosine is ${num(value / 100)}.`, `Largest current: 2 × ${J} × ${num(value / 100)} = ${num(current)} millionths of an ampere.`],
          sense: `One quantum in this loop is a field of only ${num(one)} ${name} of a tesla, so even a tiny change in the field changes the current a lot.`,
          proof: () => most(J, J, (B * unit * area) / STEP),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const p = r.pick([95, 90, 87, 80, 75, 70, 60, 50, 40, 30, 25, 20]), n = Math.acos(p / 100) / Math.PI, value = n * one;
        return {
          question: `A loop of ${say} with two equal junctions is letting the full current through. Then a small extra field comes on, and only ${p}% gets through. What's the smallest extra field that can do this, in ${name} of a tesla? (h/2e = 2.07 × 10⁻¹⁵ T m²)`,
          right: { value, why: `cos(180° × n) = ${num(p / 100)} gives n = ${num(180 * n)}° / 180° = ${num(n)} quanta. One quantum here is ${num(one)}, so the field is ${num(value)}.` },
          wrong: [
            { value: (one * (1 - p / 100)) / 2, why: "You let the current fall evenly from a whole quantum to a half. But it follows a cosine, which is flat at the top.", mistake: "changes-evenly", work: [`(1 − ${num(p / 100)}) / 2 = ${num((1 - p / 100) / 2)} quanta`, `${num((1 - p / 100) / 2)} × ${num(one)} = ${num((one * (1 - p / 100)) / 2)}`] },
            { value: 2 * value, why: "You used h/e for a quantum. For pairs it's h/2e, which is half as large.", mistake: "single-electrons", work: [`${num(n)} × ${num(2 * one)} = ${num(2 * value)}`] },
            { value: Math.acos(p / 100) * one, why: "That uses the angle in radians. One quantum goes with half a turn here, and that's π radians.", mistake: "turn-or-radian", work: [`${num(Math.acos(p / 100))} × ${num(one)} = ${num(Math.acos(p / 100) * one)}`] },
          ],
          typed: { unit: `${name} of a tesla`, hint: "Which angle has this cosine? One whole quantum goes with 180°. Then find the field that gives this much flux." },
          solution: [`The share that gets through is |cos(180° × n)| for n quanta, and here it's ${num(p / 100)}.`, `The smallest angle with this cosine is ${num(180 * n)}°, so n = ${num(180 * n)} / 180 = ${num(n)}.`, `One quantum in this loop is a field of 2.07 × 10⁻¹⁵ / ${low(area)} = ${num(one * unit)} T.`, `So the extra field is ${num(n)} × ${num(one)} = ${num(value)} ${name} of a tesla.`],
          sense: "We ask for the smallest field because more flux would bring the current back up, and it passes the same value again and again.",
          proof: () => { for (let k = 1; ; k++) { const m = k / 4000; if (Math.hypot(1 + Math.cos(2 * Math.PI * m), Math.sin(2 * Math.PI * m)) / 2 <= p / 100) return (m - 1 / 8000) * one; } },
        };
      }
      const n = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 1 / 3, 0.35, 0.4, 0.5, 0.6, 0.65, 2 / 3, 0.75, 0.8]) + r.int(0, 2), lag = 360 * n;
      if (kind === 1) {
        const a = r.int(2, 12), b = r.not(2, 12, [a]), value = Math.sqrt(a * a + b * b + 2 * a * b * cosine(lag)), along = b * cosine(lag), across = b * sine(lag);
        return {
          question: `The two junctions of a loop are different. One can carry up to ${a} millionths of an ampere, and the other up to ${b}. There are ${quanta(n)} flux quanta in the loop. What's the largest current that can get through without a voltage, in millionths of an ampere?`,
          right: { value, why: `The two arrows are ${a} and ${b} long, and the lag between them is ${num(lag)}°. √(${a}² + ${b}² + 2 × ${a} × ${b} × cos ${num(lag)}°) = ${num(value)}.` },
          wrong: [
            { value: a + b, why: "That's the most you can get with a whole number of quanta. Here the arrows don't point the same way.", mistake: "currents-as-numbers", work: [`${a} + ${b} = ${a + b}`] },
            { value: (a + b) * share(n), why: "This rule was made for two equal junctions. If they're different, the smaller arrow can never cancel the larger one.", mistake: "rule-for-one", work: [`${a + b} × ${num(share(n))} = ${num((a + b) * share(n))}`] },
            { value: Math.hypot(a, b), why: "Pythagoras only works for a right angle, which means a quarter or three quarters of a quantum.", mistake: "currents-as-numbers", work: [`√(${a}² + ${b}²) = ${num(Math.hypot(a, b))}`] },
          ],
          typed: { unit: "millionths of an ampere", hint: "Draw two arrows as long as the two largest currents. The angle between them is 360° for each quantum. How long is their sum?" },
          solution: [`The lag between the two paths is 360° × ${quanta(n)} = ${num(lag)}°.`, `Each branch carries its largest current times a sine, and the two sines are ${num(lag % 360)}° apart. Their sum is another sine, and its height is the length of the two arrows added together.`, `Along the first arrow, the second one gives ${b} × cos ${num(lag % 360)}° = ${num(along)}, and across it ${b} × sin ${num(lag % 360)}° = ${num(across)}.`, `√((${a} ${plus(along)})² + ${inside(across)}²) = ${num(value)}.`],
          sense: `It has to be between ${Math.abs(a - b)}, when the junctions work against each other, and ${a + b}, when they help each other. So a loop like this never goes completely dark.`,
          proof: () => most(a, b, n),
        };
      }
      const J = r.pick([5, 10, 20, 50]), d1 = r.pick([0, 15, 30, 45, 60, 90, 120, 135, 150]), d2 = d1 + lag, value = J * (sine(d1) + sine(d2));
      if (Math.abs(value) < 0.08 * J) return null;
      return {
        question: `The two junctions of a loop are equal, and each can carry up to ${J} millionths of an ampere. Right now the phase difference at the first one is ${d1}°. There are ${quanta(n)} flux quanta in the loop, and they put the second one ahead. How large is the total current through the loop, in millionths of an ampere? Give the sign too.`,
        right: { value, why: `The second phase is ${d1}° + 360° × ${quanta(n)} = ${num(d2)}°. So the total is ${J} × (sin ${d1}° + sin ${num(d2)}°) = ${num(value)}.` },
        wrong: [
          { value: 2 * J * share(n), why: "That's the most that could get through with this flux. How much really does depends on the phases.", mistake: "stopped-early", work: [`2 × ${J} × ${num(share(n))} = ${num(2 * J * share(n))}`] },
          { value: 2 * J * sine(d1), why: "You gave both junctions the same phase, but the flux puts them apart.", mistake: "field-must-touch", work: [`2 × ${J} × sin ${d1}° = ${num(2 * J * sine(d1))}`] },
          { value: J * (sine(d1) + sine(d1 + lag / 2)), why: "You used half a turn for each flux quantum, as if single electrons were crossing. For pairs it's a whole turn.", mistake: "single-electrons", work: [`Second phase ${num(d1 + lag / 2)}°`, `Sum: ${num(J * (sine(d1) + sine(d1 + lag / 2)))}`] },
          { value: J * sine(2 * d1 + lag), why: "You added the angles first and then took the sine. But each junction has its own sine, and it's the currents that add.", mistake: "currents-as-numbers", work: [`${J} × sin(${d1}° + ${num(d2)}°) = ${num(J * sine(d1 + d2))}`] },
        ],
        typed: { unit: "millionths of an ampere", hint: "Find the phase at the second junction, using 360° for each quantum. Then work out each current separately, and add them." },
        solution: [`The flux puts the two phases 360° × ${quanta(n)} = ${num(lag)}° apart, so δ₂ = ${num(d2)}°.`, `First junction: ${J} × sin ${d1}° = ${num(J * sine(d1), 4)}.`, `Second junction: ${J} × sin ${num(d2)}° = ${num(J * sine(d2), 4)}.`, `Together: ${num(J * sine(d1), 4)} ${plus(J * sine(d2), 4)} = ${num(value)} millionths of an ampere.`],
        sense: `With this flux, at most ${num(2 * J * share(n))} could get through.${value < 0 ? " The minus sign means that the current runs the other way." : ""}`,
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
      solution: ["Two electrons exclude each other because the amplitude changes sign when they swap places.", "In the cold, electrons form pairs. When two pairs swap places, electrons are swapped twice, so the sign changes twice, and minus times minus is plus.", "So as far as other pairs are concerned, a pair acts like a boson. Bosons can share a state, and they even like to."],
      sense: "The rule for single electrons is still at work. It keeps the metal from collapsing, and it fills up the states below, without which there would be no pairs.",
    },
    // The current in the coil is switched on in an instant.
    qgrqrz: {
      idea: "two-momenta", level: 2, options: [{ mistake: "field-must-touch" }, null, { mistake: "one-momentum" }],
      solution: ["While the current grows, A grows outside the coil, and a growing A means an electric field, E = −(rate of change of A).", "This field gives the particle the kick −qA, so its velocity jumps.", "How fast the wave changes depends on A and φ. Both stay finite, and a finite rate for no time changes nothing. So the slope of the phase is still zero.", "The two results fit together: P = m v + qA is zero before and after, because m v = −qA."],
      sense: "The kick doesn't depend on how fast you switch. Faster switching makes a stronger electric field, but for a shorter time.",
    },
    // The phase of the pairs makes one full turn for each millimeter of wire.
    "1haitek": {
      idea: "two-momenta", level: 1,
      typed: [
        { value: 0.729, why: "You used the mass of one electron. But it's pairs that share the wave, and a pair has twice the mass.", mistake: "single-electrons", work: ["6.63 × 10⁻³⁴ / (9.1 × 10⁻³¹ × 0.001) = 0.729"] },
        { value: 0.058, why: "You used ħ with a full turn. But ħ goes with radians, and a full turn has 2π of them.", mistake: "turn-or-radian", work: ["1.055 × 10⁻³⁴ / (1.82 × 10⁻³⁰ × 0.001) = 0.058"] },
        { value: 0.000364, why: "The millimeter didn't get converted to meters. One millimeter is 0.001 m, and you have to divide by it.", mistake: "lost-power", work: ["6.63 × 10⁻³⁴ / (1.82 × 10⁻³⁰) = 0.000364"] },
      ],
      solution: ["There's no magnet nearby, so the momentum of the wave is just m v.", "It's also ħ × slope of θ. One full turn is 2π in 0.001 m, so the slope is 2π / 0.001, and ħ × 2π is h.", "m v = 6.63 × 10⁻³⁴ / 0.001 = 6.63 × 10⁻³¹ kg·m/s.", "For a pair m = 1.82 × 10⁻³⁰ kg, so v = 6.63 × 10⁻³¹ / (1.82 × 10⁻³⁰) = 0.364 m/s."],
      sense: "A third of a meter per second is slower than a walk. But in a copper wire the electrons drift far more slowly still, less than a millimeter per second.",
    },
    // Take λ = 40 nm. What share of the outside field is left at a depth of 120 nm?
    "1w1a568": {
      idea: "skin", level: 1,
      typed: [
        { value: 33.3, why: "You divided by 3. But each λ leaves the same share of what reaches it, so you have to multiply the shares: 0.37 × 0.37 × 0.37.", mistake: "changes-evenly", work: ["100 / 3 = 33.3"] },
        { value: 95, why: "That's how much is held back. The question asks what's left.", mistake: "stopped-early", work: ["100 − 4.98 = 95.0"] },
        { value: 36.8, why: "That's what's left after one λ, at 40 nm. This depth is three times that.", mistake: "stopped-early", work: ["e^(−1) = 0.368"] },
      ],
      solution: ["See how many times λ fits into the depth: 120 / 40 = 3.", "Over each λ the field falls to 37% of what it was. After the first there's 37% left, after the second 13.5%, and after the third 5%.", "Exactly: e^(−3) = 0.0498, or 4.98%."],
      sense: "Three thin layers of 40 nm, together a few hundred atoms, are enough to hold back 95% of the field.",
    },
    // Imagine a metal that has zero resistance, but no shared wave. It sits in a magnetic field while it is cooled.
    t1jljj: {
      idea: "no-push", level: 2, options: [null, { mistake: "resistance-is-all" }, { mistake: "needs-a-push" }],
      solution: ["Zero resistance means that once a current has started, it goes on for good.", "Currents start when the flux changes, and they work against the change. Without resistance, they hold off every change completely.", "But while this metal is being cooled, the field doesn't change. So no current starts, and the field stays where it is.", "Lead does something else, because it throws the field out. So there must be more to it than zero resistance, and that's the shared wave."],
      sense: "This is what people learned in 1933, when they saw the field leave the metal. It showed that a superconductor is a state of its own and not just a perfect wire.",
    },
    // Why can the flux through a superconducting ring have only certain values?
    "11rv7cz": {
      idea: "flux-steps", level: 1, options: [null, { mistake: "steps-elsewhere" }, { mistake: "steps-elsewhere" }],
      solution: ["All the pairs in the ring share one wave. Let's follow its phase once around the hole.", "Back at the start you have to find the same arrow, so the phase has made a whole number of turns, n.", "Deep in the metal the pairs aren't moving, so all of this turning comes from the flux: n × 2π = qΦ/ħ.", "So Φ = n h/q. Nothing in between is possible, no matter how big the ring is."],
      sense: "The energy levels of an atom and the notes of a ringing wineglass come from the same rule. A wave that closes on itself only fits in certain ways.",
    },
    // The step for single electrons would be h/e = 4.14 × 10⁻¹⁵. What is it for pairs?
    s7qzgt: {
      idea: "flux-steps", level: 1,
      typed: [
        { value: 8.28, why: "You doubled it. But q is in the denominator. With twice the charge the phase turns twice as fast, so half the flux is enough.", mistake: "upside-down", work: ["4.14 × 2 = 8.28"] },
        { value: 4.14, why: "That's the step for single electrons. Pairs carry 2e.", mistake: "single-electrons", work: ["h/e = 4.14"] },
      ],
      solution: ["The step is h/q, where q is the charge of whatever shares the wave.", "For a pair q = 2e, so the step is h/2e, half of h/e.", "4.14 / 2 = 2.07, in units of 10⁻¹⁵ T m²."],
      sense: "This is the value people measured in 1961, and the missing factor of two showed that pairs were at work.",
    },
    // How many such steps does the Earth's field send through a tiny loop 0.1 mm by 0.1 mm?
    w3teih: {
      idea: "flux-steps", level: 2,
      typed: [
        { value: 120.8, why: "You divided by h/e, 4.14 × 10⁻¹⁵. For pairs the step is half of that.", mistake: "single-electrons", work: ["5 × 10⁻¹³ / (4.14 × 10⁻¹⁵) = 120.8"] },
        { value: 2415000, why: "You multiplied by the side only once. For the area it has to be squared.", mistake: "changes-evenly", work: ["0.00005 × 10⁻⁴ / (2.07 × 10⁻¹⁵) = 2,415,000"] },
        { value: 241500, why: "A power of ten slipped. 0.1 mm is 10⁻⁴ m, so the area is 10⁻⁸ m².", mistake: "lost-power", work: ["0.00005 × 10⁻⁵ / (2.07 × 10⁻¹⁵) = 241,500"] },
      ],
      solution: ["Start with the area in square meters: 10⁻⁴ × 10⁻⁴ = 10⁻⁸ m².", "Flux is field times area: 0.00005 × 10⁻⁸ = 5 × 10⁻¹³ T m².", "How many steps fit into that? 5 × 10⁻¹³ / (2.07 × 10⁻¹⁵) = 241.5. (With more digits of the step, 2.0678, it's 241.8. Both count as right.)"],
      sense: "So a loop smaller than a grain of salt divides the Earth's field into more than two hundred parts, and you can count every one of them.",
    },
    // A steady current runs through a superconducting wire of even thickness. What does a voltmeter show?
    z4oeji: {
      idea: "no-push", level: 1, options: [{ mistake: "needs-a-push" }, null, { mistake: "needs-a-push" }],
      solution: ["The current is steady, so the phase turns at the same rate all along the wire. Otherwise its slope would grow, and the current with it.", "This rate is set by ½ m v² + qφ, so that sum is the same at both points.", "The wire is equally thick everywhere, so v is the same at both points.", "Then φ has to be the same too, and the voltmeter shows zero."],
      sense: "In other words, nothing slows the pairs down, so nothing has to push them.",
    },
    // A junction has a voltage of 0.00002 volts across it.
    pv1wbg: {
      idea: "one-junction", level: 1,
      typed: [
        { value: 4.83, why: "You used h/e, 4.14 × 10⁻¹⁵. Pairs carry 2e, so the current swings twice as often.", mistake: "single-electrons", work: ["2 × 10⁻⁵ / (4.14 × 10⁻¹⁵) = 4.83 × 10⁹"] },
        { value: 60.7, why: "That's how many radians δ turns in a second, in billions. One swing is a full turn, 2π radians.", mistake: "turn-or-radian", work: ["9.66 × 2π = 60.7"] },
        { value: 0.1035, why: "You turned the fraction upside down. More voltage has to give more swings.", mistake: "upside-down", work: ["2.07 × 10⁻¹⁵ / (2 × 10⁻⁵) = 1.035 × 10⁻¹⁰"] },
      ],
      solution: ["A voltage makes the two phases turn at different rates, so the difference δ grows by qV/ħ every second.", "One swing is one full turn of δ. So the number of swings per second is qV/h, or V / (h/2e).", "0.00002 / (2.07 × 10⁻¹⁵) = 9.66 × 10⁹, or 9.66 billion. (With more digits, 2.0678, it's 9.67. Both count as right.)"],
      sense: "As a check, a millionth of a volt gives 0.483 billion. Here you have 20 of them, and 20 × 0.483 = 9.66.",
    },
    // The flux through a loop with two equal junctions is one half of a flux quantum.
    fofsaw: {
      idea: "two-junctions", level: 2, options: [{ mistake: "field-must-touch" }, { mistake: "currents-as-numbers" }, null],
      solution: ["Each junction carries J₀ times the sine of its own phase difference.", "The flux through the loop sets how far apart the two phases are, a full turn for each flux quantum. For half a quantum that's half a turn.", "sin(δ + 180°) = −sin δ. So whatever the first junction lets through, the second sends back.", "The sum is zero for every δ, so no steady current gets through without a voltage."],
      sense: "If you raise the flux to a whole quantum, the full current is back. A blocked junction wouldn't come back to life like that.",
    },
  },
};
