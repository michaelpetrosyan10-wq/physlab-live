/** What stands behind the lesson "Waves and particles". See README.md in the folder above. */
import { fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { CHARGE, ELECTRON, HBAR, LIGHT, many, num, PEOPLE, PLANCK, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "went-together", habit: "scaling", name: "Let both go the same way",
    thinking: "More of one thing brings more of the other. That is how it goes with hours and pay, or with speed and distance, so you let the two numbers here rise and fall together as well.",
    why: [
      "The pairs in this lesson sit on a seesaw. Their product is fixed, or it cannot go below a limit. When one side goes up, the other has to come down.",
      "You can hear it. A long hum has a clear pitch. Clap your hands, and nobody can sing the note of the clap, because it is over too soon. The shorter the sound, the vaguer its pitch.",
      "Or look at a window. If a wider opening made light fan out more, sunlight would spread all over the room. It draws a sharp bright patch. Only very narrow openings fan it out.",
    ],
    fix: "Find the product that stays the same, such as λ × p = h. Make one factor ten times larger and see what the other one must do.",
    always: "Fixed product: one goes up only when the other comes down.",
  },
  {
    id: "misplaced-square", habit: "scaling", name: "Put the square in the wrong place",
    thinking: "There is a square somewhere in these rules, and it landed in the wrong place: left out where it belongs, or used where there is none. Both happen easily. Most rules of daily life have no square at all, and once you have met this one, it seems to belong everywhere.",
    why: [
      "Throw a ball up twice as fast and it climbs four times as high. Its energy of motion is ½ m v², and 2² = 4. Read it backward: four times the energy is only twice the speed, and only twice the momentum. So between energy and momentum there is a square.",
      "Between momentum and wavelength there is none. Twice the momentum, half the wave. An electron in half the space shows both at once: its momentum doubles, with no square, and its energy of motion becomes four times as large.",
    ],
    fix: "Write the rule down and look where the square stands. Only there you square the factor, or take its root on the way back.",
    always: "Before you pass a factor on, look in the rule: is there a square?",
  },
  {
    id: "not-the-momentum", habit: "names", name: "Took speed or energy for momentum",
    thinking: "Speed, energy and momentum all grow together, so it seems that any of them will do for finding the wavelength. As long as you compare electrons with electrons, nothing warns you.",
    why: [
      "A bus and a table tennis ball roll toward you at the same walking speed. You step aside for only one of them. What the bus has more of is momentum, mass times speed, and that is what p = h/λ asks for.",
      "A proton is 1,836 times heavier than an electron. At the same speed it has 1,836 times the momentum, so its wave is 1,836 times shorter. And a photon with the same wavelength as an electron has the same momentum, but a very different energy.",
    ],
    fix: "Work out m v first, for the thing that is really flying. Only then turn it into a wavelength. To get a speed from a momentum, divide by the mass.",
    always: "The wavelength asks for momentum: mass times speed.",
  },
  {
    id: "clumsy-tools", habit: "cause", name: "Blamed the tools",
    thinking: "A blurred photo gets sharp with a better camera, and every ruler can be replaced by a finer one. So when something cannot be known exactly, it seems that our tools, or the light we look with, are to blame.",
    why: [
      "Draw one single hump on paper and ask for its wavelength, the distance from crest to crest. There is no second crest. No ruler, however fine, can find a number that the drawing does not have.",
      "The amplitude of a particle is a wave. If it is short, it has no single wavelength, and so no single momentum. The slit in the lesson needed no light and no instrument, and the same limit came out.",
    ],
    fix: "Ask whether the thing itself has a sharp value. If its wave has none, no instrument can find one.",
    always: "First ask whether there is a sharp value at all. Then think about tools.",
  },
  {
    id: "lost-on-the-way", habit: "cause", name: "Thought the rest gets lost on the way",
    thinking: "Something is missing at the end, so it seems to have been swallowed on the way. Behind a curtain or a thick wall that is just what happens, and often it is a good guess.",
    why: [
      "Take away everything that could swallow something. A single atom, alone in empty space, still gives out only its own few colors. The others are missing because they were never made.",
      "For neutrons in graphite you can count. Put counters around the block, and the missing ones turn up at its sides. Graphite swallows hardly any of them. They were turned aside, as waves are by layers.",
    ],
    fix: "Ask two things: was the missing part ever made, and does it come out somewhere else?",
    always: "Before you say \"lost\", ask whether it was ever there.",
  },
  {
    id: "little-balls", habit: "picture", name: "Pictured a tiny ball",
    thinking: "You pictured the particle as a small hard ball: one that flies straight on, that is slowed down, that lies still, or that circles like a planet. Every small thing you have ever held behaves like that.",
    why: [
      "A charge that goes around in a circle is shaken all the time, and a shaken charge sends out waves, as every radio mast shows. It would lose its energy, and the atom would collapse in about 10⁻¹¹ seconds. Your chair has lasted longer.",
      "Shoot tiny balls at a crystal, and they bounce off every way. Electrons and neutrons come off in sharp beams, at a few exact angles. Only waves do that.",
    ],
    fix: "Small things arrive whole, like balls, but a wave decides where they go and what energies they can have. Ask how long that wave is and whether it fits.",
    always: "For electrons and neutrons, ask for the wave before you picture a ball.",
  },
  {
    id: "held-off", habit: "everyday", name: "Looked for a push outward",
    thinking: "The electron is pulled in and does not fall in, so something seems to push it away. A book on a table stays up because the table pushes, and the same should be true here.",
    why: [
      "The nucleus is positive and the electron is negative, so between them there is only a pull. If they pushed each other away, atoms would fly apart by themselves. In fact it takes 13.6 eV to tear a hydrogen atom apart.",
      "What keeps the electron out is a price, not a push. In half the space its momentum must spread twice as far, and that costs four times the energy of motion. The pull pays back only twice as much. Falling in is too expensive.",
    ],
    fix: "Add up the two energies for a smaller size. If the sum is higher, the atom does not go there by itself.",
    always: "Ask what a smaller size would cost, not what pushes back.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One piece of the sum stands out, and you worked with that. The other pieces are easy to overlook: the way out after the way in, the second energy, the order of a grating, a jump that skips a step.",
    why: [
      "Two children run to a wall and back. One of them starts a meter farther away. She has two more meters to run, one going and one coming. The second layer of a crystal has the same bad luck, so the extra way is twice d sin θ.",
      "An atom always has two energies at once. With the pull alone it would shrink to nothing. With the motion alone it would fly apart. Its size comes from both together.",
    ],
    fix: "Follow the thing from the very start to the very end, and write down every piece before you multiply or add.",
    always: "Way in and way out, motion and pull: list all the pieces first.",
  },
  {
    id: "step-for-jump", habit: "change", name: "Took the step for the jump",
    thinking: "Steps, jumps and photons are all given in eV, so one is easily taken for the other. The number of a step stands right there, and it looks like the energy of the light.",
    why: [
      "Stand on the tenth stair and hop down to the ninth. You land with the thud of one stair, not of ten. Light carries off only what the atom loses, and that is the difference between two steps.",
      "A hydrogen atom on its lowest step has an energy too, −13.6 eV, and it sends out no light at all. So the energy of one step cannot be the energy of the light.",
    ],
    fix: "Write down two energies, the one before and the one after. The light has the difference.",
    always: "Light is a difference: upper step minus lower step.",
  },
  {
    id: "other-angle", habit: "viewpoint", name: "Counted the angle from another line",
    thinking: "With mirrors and lenses angles are counted from the line that stands upright on the surface, and a detector shows how far the beam was turned. So one of those angles went into the formula.",
    why: [
      "In Bragg's law θ is the angle between the beam and the layers. Test it with a beam that only skims along the layers, θ = 0. The deeper layer adds no extra way, and sin 0° is 0. A beam that comes straight down goes 2 d farther, and sin 90° is 1. That fits only if you count from the layers.",
      "Now the turn. The beam comes in at θ on one side and leaves at θ on the other. So it has been turned by 2 θ from its old direction.",
    ],
    fix: "Sketch the layers as flat lines and draw the beam. Mark the angle between the beam and the lines. That is θ.",
    always: "θ is the angle to the layers, and the beam turns by twice that.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it. But it is a number from the middle of the way, and it feels like the answer because it took some work to get there.",
    why: [
      "The unit shows it. A momentum is in kg·m/s, a wavelength in meters, an energy in joules or eV. If the question wants a speed and you hold a momentum, one step is still missing.",
      "A factor is not an answer either. \"Three times as large\" becomes a number only when you say three times what.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "wrong-limit", habit: "limits", name: "Drew the limit in the wrong place",
    thinking: "The word \"uncertainty\" sounds as if nothing were certain any more, or as if it were an odd thing that concerns electrons only. So the rule is easily taken for more than it says, or for less.",
    why: [
      "It forbids one thing: a sharp place and a sharp momentum at the same time. One of them alone may be as sharp as you like. The colors of hydrogen are known to more than ten digits, and quantum mechanics predicts them.",
      "Chances are not guesses. A casino does not know the next number, and it still knows quite well what it will earn this year.",
      "And the rule holds for everything, for a football too. There the limit is about 10⁻³⁴ joule seconds, far below anything one could notice.",
    ],
    fix: "Say the rule in full: place and momentum of one thing, both sharp, at the same time. Everything else is allowed.",
    always: "Forbidden is only both sharp at once. Chances can still be known exactly.",
  },
  {
    id: "clockwork", habit: "names", name: "Took \"fixed\" for \"can be known\"",
    thinking: "The old laws run like a clock: know the present, and the future follows. So it seems that people could work out the future, if only they measured a little better or calculated a little longer.",
    why: [
      "Think of a lottery drum full of tumbling balls. Every bounce follows Newton's laws as closely as anyone can measure, and still nobody has ever worked out the winning numbers. The smallest difference at the start grows with every bounce.",
      "\"Fixed\" and \"can be known\" are two different things. To use the clockwork you would have to know the start perfectly, and nobody ever could. What quantum mechanics adds is that even a perfect start would give only chances.",
    ],
    fix: "Ask how fast a small error grows. If it grows by a factor at every step, better measuring buys only a few steps more.",
    always: "Fixed by the laws does not mean that anyone can work it out.",
  },
  {
    id: "someone-must-look", habit: "cause", name: "Thought it takes someone watching",
    thinking: "You have heard that watching changes what electrons do. So it seems that a person who looks, or who knows, is what makes the difference.",
    why: [
      "Lightning strikes a beach at night, and nobody is there. Years later the tubes of melted sand still lie in the ground. The sand kept the record, and it needed no eyes for that.",
      "In the laboratory a lamp, a counter or one atom knocked out of place makes the difference. Lock the door and send everybody home, and the counts in the morning are the same.",
    ],
    fix: "Replace the person by a machine that nobody reads. If the answer changes, the person had crept in by mistake.",
    always: "Marks count, not people: did anything in the world end up different?",
  },
  {
    id: "power-of-ten", habit: "units", name: "Lost a power of ten",
    thinking: "Nanometers, millimeters and numbers like 10⁻³⁴ stand side by side, and one step between them slipped away. The digits came out right, and that makes it hard to notice.",
    why: [
      "A nanometer is 10⁻⁹ m, so a million of them make a millimeter. Atoms are about 0.1 nm across, light waves about 500 nm, a hair about 80,000 nm. If your electron wave is as long as a hair is thick, a power of ten got lost.",
      "The factor is never small. One lost step from micrometers to nanometers makes an answer a thousand times too large or too small.",
    ],
    fix: "Turn every length into meters first, and count the powers of ten by themselves, apart from the digits.",
    always: "Digits first, powers of ten second, then compare with the size of an atom.",
  },
  {
    id: "h-or-hbar", habit: "names", name: "Mixed up h and ħ",
    thinking: "The two letters look alike, and both are called Planck's constant. So one was quickly taken for the other, or a 2π or a half got lost or was put where none belongs.",
    why: [
      "h belongs to whole waves: E = h f counts swings in a second, and p = h/λ has the length of one whole wave in it. ħ belongs to radians, and one whole turn has 2π of them, about 6.28. That is why ħ is h/2π.",
      "A wheel that turns 10 times a second turns through 62.8 radians a second. The wheel is the same, only the counting is different. Mix the two in one line, and the answer is off by a factor of 6.28.",
    ],
    fix: "Whole waves or swings: take h. Radians, and the limits Δx Δp ≥ ħ/2 and ΔE Δt about ħ: take ħ.",
    always: "Whole waves take h, radians take ħ.",
  },
];

/** Energy of motion of an electron spread over a nm is MOTION / a² eV, and the pull of a proton gives −PULL / a eV. */
const MOTION = (HBAR ** 2 / (2 * ELECTRON) / CHARGE) * 1e18, PULL = 1.44;
const SIZE = 0.0529, GROUND = 13.6;
/** The size of hydrogen as the questions give it, in nm. */
const NATURAL = 0.053;
/** The constants as the questions give them, so that every sum comes out as it is written. The proofs use the exact ones. */
const H = 6.6e-34, HB = 1.05e-34, ME = 9.1e-31, QE = 1.6e-19, HB_EV = 6.6e-16;
/** h over ħ, with the rounded constants: what a mix-up of the two makes of a number. */
const TURN = H / HB, TURN_EV = 4.14e-15 / HB_EV;
/** Four digits, for a number that is used again in the next line. */
const more = (x: number) => num(x, 4);
/** A number below a fraction line: with a power of ten it needs brackets. */
const under = (x: number, digits = 3) => { const text = num(x, digits); return text.includes("×") ? `(${text})` : text; };
/** Pushes a charge across 1 m of field in small steps and reads its speed. No energy is used. */
const pushed = (volts: number, mass: number): number => {
  const a = (CHARGE * volts) / mass;
  return moving({}, () => [a, 0], (b) => b.x >= 1, Math.sqrt(2 / a) / 4000).vx;
};
/** The place where the arrow of the amplitude has turned once around, for a momentum p. */
const oneTurn = (p: number): number => solve((x) => (p * x) / HBAR - 2 * Math.PI, 0, 1e-3);
/** Builds a short bunch of waves with a given spread in place, and finds the spread of its momentum in units of ħ from how steeply it runs. */
const momentumSpread = (place: number): number => {
  const wave = (x: number) => Math.exp(-((x / place) ** 2) / 4);
  let steep = 0, all = 0;
  for (let i = -400; i < 400; i++) { const x = ((i + 0.5) * place) / 50; steep += ((wave(x + place / 1000) - wave(x - place / 1000)) / (place / 500)) ** 2; all += wave(x) ** 2; }
  return Math.sqrt(steep / all);
};
/** Adds up 400 little waves from an opening and finds the first direction in which they cancel, as the sine of its angle. */
const firstDark = (width: number, wave: number): number => {
  const sum = (s: number) => { let t = 0; for (let i = 0; i < 400; i++) t += Math.cos((2 * Math.PI * ((i + 0.5) / 400 - 0.5) * width * s) / wave); return t; };
  let s = 0;
  const step = 0.05 * (wave / width);
  while (sum(s + step) > 0) s += step;
  return solve(sum, s, s + step);
};

const ideas: Idea[] = [
  {
    id: "momentum-and-wave", name: "More momentum, shorter wave",
    spot: "A particle, or a photon, and its wavelength: after a push by a voltage, at a given speed, or compared with a heavier particle.",
    teach: [
      "Think of two people who walk the same 6 meters. One takes long slow strides, the other many quick short steps. For matter waves the number of steps in a meter is the momentum. Many waves in a meter means short waves and a lot of momentum. That is all that p = h/λ says, and h only turns \"waves in a meter\" into kilograms times meters per second.",
      "Since p × λ is always the same h, the two sit on a seesaw. Three times the momentum, a third of the wavelength.",
      "A voltage gives energy, and there a square comes in. Energy of motion is p²/2m. Push an electron with 9 times the voltage: 9 times the energy, but only 3 times the momentum, because 3² = 9. So its wave gets 3 times shorter, and not 9 times.",
      "And do not forget who is flying. A heavy particle needs less speed for the same momentum. At the same speed its wave is much shorter.",
    ],
    see: {
      demo: { plot: "finestripes" },
      guess: "These stripes come from electrons that pass two slits, and the distance between stripes goes with the wavelength. Read it off at momentum 1. If you make the momentum 4 times as large, will the stripes move apart or together, and by how much?",
      saw: "The distance falls from 3.00 to 0.75, a quarter. At momentum 2 it is 1.50, a half. Momentum times stripe distance always gives 3, just as momentum times wavelength always gives h.",
    },
    plan: [
      "Ask what flies: its mass matters as much as its speed.",
      "Find the momentum. From a speed it is m v. From an energy of motion it is √(2 m × energy).",
      "Turn it over: λ = h/p. More momentum, shorter wave.",
      "If only a factor is asked, follow it: energy, then the root for momentum, then upside down for the wavelength.",
      "Compare the result with an atom, 0.1 nm.",
    ],
    say: {
      ask: "A friend says: \"Four times the voltage gives the electron four times the energy, so its wave is four times shorter.\" Where does the friend go wrong?",
      points: ["Four times the voltage does give four times the energy", "Energy goes with the square of the momentum", "So the momentum is only doubled", "The wavelength is h over the momentum, so it is halved"],
      model: "The first half is right: four times the voltage gives four times the energy. But the wavelength does not go with energy, it goes with momentum, and energy grows with the square of the momentum. For four times the energy the momentum has to be only twice as large. Twice the momentum means half the wavelength.",
    },
    step: "Work one through",
    before: { lesson: "quantum-behavior", what: "why electrons have a wavelength at all, and what the stripes behind two slits show" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 3);
        if (kind <= 1) {
          const [thing, waves] = r.pick([["An electron", [0.1, 0.12, 0.15, 0.2, 0.24, 0.3]], ["A neutron", [0.12, 0.15, 0.18, 0.3, 0.6]], ["A helium atom", [0.05, 0.06, 0.1, 0.12]], ["A photon of X-rays", [0.06, 0.12, 0.15, 0.3]], ["A proton", [0.02, 0.03, 0.06, 0.12]]] as const);
          const wave = r.pick(waves), k = r.pick([2, 3, 4, 5, 6, 10]), more = r.chance(0.65), next = more ? wave / k : wave * k;
          return {
            question: `${thing} has a wavelength of ${wave} nm. Then its momentum becomes ${k} times ${more ? "larger" : "smaller"}. What is the wavelength now?`,
            right: { value: next, why: `Momentum times wavelength is always h. A momentum ${k} times ${more ? "larger" : "smaller"} means a wave ${k} times ${more ? "shorter" : "longer"}: ${wave} ${more ? "/" : "×"} ${k} = ${num(next)} nm.` },
            wrong: [
              { value: more ? wave * k : wave / k, why: `You made the wave ${more ? "longer" : "shorter"} along with the ${more ? "larger" : "smaller"} momentum. But their product is fixed, so they go opposite ways.`, mistake: "went-together", work: [`${wave} ${more ? "×" : "/"} ${k} = ${num(more ? wave * k : wave / k)} nm`] },
              { value: more ? wave / k ** 2 : wave * k ** 2, why: "There is no square between momentum and wavelength. The square comes in only when the energy is given.", mistake: "misplaced-square", work: [`${k}² = ${k * k}`, `${wave} ${more ? "/" : "×"} ${k * k} = ${num(more ? wave / k ** 2 : wave * k ** 2)} nm`] },
            ],
            typed: { unit: "nm", hint: "p = h/λ, so p × λ is always the same number. One factor changes. What must the other do?" },
            solution: ["Momentum times wavelength is Planck's constant, and that never changes.", `The momentum is ${k} times ${more ? "larger" : "smaller"}, so the wavelength must be ${k} times ${more ? "smaller" : "larger"}.`, `${wave} ${more ? "/" : "×"} ${k} = ${num(next)} nm.`],
            sense: `${more ? "More" : "Less"} momentum packs ${more ? "more" : "fewer"} waves into each meter, so each one is ${more ? "shorter" : "longer"}.`,
            proof: () => oneTurn((oneTurn(1e-24) / (wave * 1e-9)) * 1e-24 * (more ? k : 1 / k)) * 1e9,
          };
        }
        if (kind === 2) {
          const [color, f] = r.pick([["red light", 4.3], ["red light", 4.5], ["orange light", 4.9], ["yellow light", 5.1], ["green light", 5.5], ["green light", 5.7], ["blue light", 6.3], ["blue light", 6.5], ["violet light", 7], ["violet light", 7.3], ["invisible heat light", 3], ["invisible ultraviolet light", 9], ["invisible ultraviolet light", 12]] as const), E = f * 0.66;
          return {
            question: `The waves of ${color} swing ${f} × 10¹⁴ times a second. How much energy does one of its photons carry, in units of 10⁻¹⁹ joules? Take h = 6.6 × 10⁻³⁴ joule seconds.`,
            right: { value: E, why: `E = h f = 6.6 × 10⁻³⁴ × ${f} × 10¹⁴, and that is ${num(E)} × 10⁻¹⁹ joules.` },
            wrong: [
              { value: E / TURN, why: "You used ħ, which is h/2π. It belongs to radians. For whole swings take h.", mistake: "h-or-hbar", work: [`1.05 × 10⁻³⁴ × ${f} × 10¹⁴ = ${num(E / TURN)} × 10⁻¹⁹ J`] },
              { value: E * 10, why: "The digits are right, and one power of ten slipped. 10⁻³⁴ × 10¹⁴ is 10⁻²⁰, and 6.6 × " + f + " is more than 10.", mistake: "power-of-ten", work: [`6.6 × ${f} = ${num(E * 10)}`, "Then taken as units of 10⁻¹⁹"] },
              { value: E / 10, why: "The digits are right, but one power of ten slipped. A number with 10⁻²⁰ gets 10 times smaller in units of 10⁻¹⁹, and not 100 times.", mistake: "power-of-ten", work: [`${num(6.6 * f, 4)} × 10⁻²⁰ taken as ${num(E / 10)} × 10⁻¹⁹`] },
            ],
            typed: { unit: "× 10⁻¹⁹ J", hint: "E = h f. Multiply the digits, add the powers of ten, then write it in units of 10⁻¹⁹." },
            solution: ["The dictionary says E = h f. Swings per second go with h, not with ħ.", `Digits: 6.6 × ${f} = ${num(6.6 * f, 4)}. Powers of ten: 10⁻³⁴ × 10¹⁴ = 10⁻²⁰.`, `So E = ${num(6.6 * f, 4)} × 10⁻²⁰ J, which is ${num(E)} × 10⁻¹⁹ J.`],
            sense: `One electron volt is 1.6 × 10⁻¹⁹ J, so this photon carries about ${num(E / 1.602, 2)} eV. Visible light has between 1.7 and 3.2 eV.`,
            proof: () => (HBAR * 2 * Math.PI * f * 1e14) / 1e-19,
          };
        }
        const [thing, p] = r.pick([["An electron in a television tube of the old kind", r.pick([50, 60, 70, 80])], ["An electron in an electron microscope", r.pick([170, 200, 250, 280])], ["A slow electron", r.pick([1.5, 2, 2.5, 3, 4, 5])], ["A neutron from a reactor", r.pick([2, 2.5, 3, 4, 5])], ["A helium atom in a cold beam", r.pick([5, 6, 8, 10])]] as const), wave = 0.66 / p;
        return {
          question: `${thing} has a momentum of ${p} × 10⁻²⁴ kg·m/s. How long is its wave, in nanometers? Take h = 6.6 × 10⁻³⁴ joule seconds. A nanometer is 10⁻⁹ m.`,
          right: { value: wave, why: `λ = h/p = 6.6 × 10⁻³⁴ / (${p} × 10⁻²⁴) = ${num(wave * 1e-9)} m, which is ${num(wave)} nm.` },
          wrong: [
            { value: wave / TURN, why: "You used ħ instead of h. A whole wave goes with h.", mistake: "h-or-hbar", work: [`1.05 × 10⁻³⁴ / (${p} × 10⁻²⁴) = ${num((wave / TURN) * 1e-9)} m`] },
            { value: wave * 10, why: "One power of ten slipped on the way from meters to nanometers.", mistake: "power-of-ten", work: [`6.6 × 10⁻³⁴ / (${p} × 10⁻²⁴) taken as ${num(wave * 1e-8)} m`] },
            { value: p / 0.66, why: "The fraction is upside down. More momentum must give a shorter wave.", mistake: "went-together", work: [`${p} / 0.66 = ${num(p / 0.66)}`] },
          ],
          typed: { unit: "nm", hint: "λ = h/p. Divide the digits, and subtract the powers of ten: −34 − (−24) = −10." },
          solution: ["Momentum is given, so one step is enough: λ = h/p.", `Digits: 6.6 / ${p} = ${num(6.6 / p)}. Powers of ten: 10⁻³⁴ / 10⁻²⁴ = 10⁻¹⁰.`, `So λ = ${num(6.6 / p)} × 10⁻¹⁰ m. A nanometer is 10⁻⁹ m, ten times more, so this is ${num(wave)} nm.`],
          sense: wave > 0.2 ? "An atom is about 0.1 nm across, so this wave is as long as a few atoms side by side." : wave > 0.05 ? "An atom is about 0.1 nm across, so this wave is about as long as an atom is wide." : "An atom is about 0.1 nm across. This wave is much shorter, so it could show details inside a crystal.",
          proof: () => oneTurn(p * 1e-24) * 1e9,
        };
      }
      if (level === 2) {
        const kind = r.int(0, 3), who = r.pick(["An electron", "An electron in a microscope", "An electron from a hot wire"]);
        const V1 = r.pick([25, 40, 50, 60, 75, 100, 120, 150, 200, 300, 400, 600, 1000]), k = r.pick([2, 3, 4, 5]), up = r.chance(0.7), V2 = up ? V1 * k * k : V1 / (k * k), wave = round(1.2264 / Math.sqrt(V1), 3), next = up ? wave / k : wave * k;
        if (V2 < 6 || V1 / k === 1 || V2 > 10000 || !Number.isInteger(V2 * 4)) return null;
        if (kind <= 1) return {
          question: `${who} is pushed by ${num(V1)} volts and then has a wavelength of ${num(wave)} nm. What would it be after a push of ${num(V2)} volts?`,
          right: { value: next, why: `${up ? `${k * k} times` : `1/${k * k} of`} the energy means ${up ? `${k} times` : `1/${k} of`} the momentum, because ${k}² = ${k * k}. So the wave is ${k} times ${up ? "shorter" : "longer"}: ${num(next)} nm.` },
          wrong: [
            { value: up ? wave / k ** 2 : wave * k ** 2, why: `You let the wave change as much as the voltage. The voltage gives energy, and energy goes with the square of the momentum.`, mistake: "misplaced-square", work: [`${num(V2)} / ${under(V1)} = ${num(V2 / V1)}`, `${num(wave)} / ${under(V2 / V1)} = ${num(up ? wave / k ** 2 : wave * k ** 2)} nm`] },
            { value: up ? wave * k : wave / k, why: `The factor ${k} is right, but it goes the other way. ${up ? "More" : "Less"} momentum means a ${up ? "shorter" : "longer"} wave.`, mistake: "went-together", work: [`${num(wave)} ${up ? "×" : "/"} ${k} = ${num(up ? wave * k : wave / k)} nm`] },
            { value: k, why: `${k} is the factor by which the momentum changes. Now apply it to the wavelength.`, mistake: "stopped-early", work: [`√${num(k * k)} = ${k}`] },
          ],
          typed: { unit: "nm", hint: "First: how many times the energy? Then: how many times the momentum? Last: what does the wavelength do?" },
          solution: [`The energy of motion is the charge times the voltage, so it changes by the same factor as the voltage: ${num(V2)} / ${under(V1)} = ${up ? k * k : `1/${k * k}`}.`, `Energy goes with the square of the momentum. The momentum changes by the root: ${up ? k : `1/${k}`}.`, `λ = h/p, so the wavelength changes the other way: ${num(wave)} ${up ? "/" : "×"} ${k} = ${num(next)} nm.`],
          sense: `${up ? "Faster" : "Slower"} electrons have ${up ? "shorter" : "longer"} waves. ${next < 0.05 ? "This wave is shorter than an atom is wide. Electron microscopes go much further still, with voltages above 100,000." : next > 0.25 ? "This wave is as long as a few atoms side by side." : "This is about the size of an atom."}`,
          proof: () => (PLANCK / (ELECTRON * pushed(V2, ELECTRON))) * 1e9,
        };
        if (kind === 2) return {
          question: `${who} is pushed by ${num(V1)} volts and has a wavelength of ${num(wave)} nm. Which voltage would make the wave ${k} times ${up ? "shorter" : "longer"}?`,
          right: { value: V2, why: `A wave ${k} times ${up ? "shorter" : "longer"} needs ${up ? `${k} times` : `1/${k} of`} the momentum. Energy goes with its square, so that takes ${up ? `${k * k} times` : `1/${k * k} of`} the energy: ${num(V2)} volts.` },
          wrong: [
            { value: up ? V1 * k : V1 / k, why: `That gives ${up ? `${k} times` : `1/${k} of`} the energy, but the momentum then changes only by √${k} = ${num(Math.sqrt(k))}.`, mistake: "misplaced-square", work: [`${num(V1)} ${up ? "×" : "/"} ${k} = ${num(up ? V1 * k : V1 / k)} volts`] },
            { value: up ? V1 / k ** 2 : V1 * k ** 2, why: `You went the wrong way. A ${up ? "shorter" : "longer"} wave needs ${up ? "more" : "less"} momentum, and so a ${up ? "stronger" : "weaker"} push.`, mistake: "went-together", work: [`${num(V1)} ${up ? "/" : "×"} ${k * k} = ${many(up ? V1 / k ** 2 : V1 * k ** 2, "volt")}`] },
            { value: up ? V1 / k : V1 * k, why: `Two things slipped: the direction, and the square between momentum and energy.`, mistake: "went-together", work: [`${num(V1)} ${up ? "/" : "×"} ${k} = ${num(up ? V1 / k : V1 * k)} volts`] },
          ],
          typed: { unit: "volts", hint: "Go backward: wavelength, momentum, energy, voltage. One of these steps has a square in it." },
          solution: [`λ = h/p, so a wave ${k} times ${up ? "shorter" : "longer"} means a momentum ${k} times ${up ? "larger" : "smaller"}.`, `The energy of motion is p²/2m. It changes by ${k}² = ${k * k}.`, `The energy is charge times voltage, so the voltage changes by the same factor: ${num(V1)} ${up ? "×" : "/"} ${k * k} = ${num(V2)} volts.`],
          sense: `The square makes ${up ? "short waves expensive: a little sharper costs a lot more voltage" : "long waves cheap: very slow electrons already have them"}.`,
          proof: () => solve((v) => pushed(v, ELECTRON) - (up ? k : 1 / k) * pushed(V1, ELECTRON), 0.5, 20000),
        };
        const V = r.pick([20, 30, 45, 54, 65, 80, 90, 110, 130, 180, 220, 250, 350, 500, 700, 800, 900, 1200, 2000]), E = QE * V, p = round(Math.sqrt(2 * ME * E), 4), now = (H / p) * 1e9;
        return {
          question: `Push an electron with ${num(V)} volts. How long is its wave, in nanometers? Its charge is 1.6 × 10⁻¹⁹ coulombs, its mass 9.1 × 10⁻³¹ kg, and h is 6.6 × 10⁻³⁴ joule seconds.`,
          right: { value: now, why: `The energy is ${num(E)} J, the momentum √(2 m × energy) = ${more(p)} kg·m/s, and h over that is ${num(now * 1e-9)} m, or ${num(now)} nm.` },
          wrong: [
            { value: now * Math.sqrt(2), why: "The 2 under the root is missing. The energy of motion is p²/2m, so p² is twice the mass times the energy.", mistake: "one-part-only", work: [`p = √(9.1 × 10⁻³¹ × ${num(E)}) = ${num(p / Math.sqrt(2))}`, `λ = ${num(now * Math.sqrt(2) * 1e-9)} m`] },
            { value: now / TURN, why: "You used ħ. A whole wavelength goes with h.", mistake: "h-or-hbar", work: [`1.05 × 10⁻³⁴ / ${under(p, 4)} = ${num((now * 1e-9) / TURN)} m`] },
            { value: now * 10, why: "The digits are right, but one power of ten got lost, perhaps when 10⁻¹⁰ m became nanometers.", mistake: "power-of-ten", work: [`${num(now * 1e-9)} m written as ${num(now * 10)} nm`] },
          ],
          typed: { unit: "nm", hint: "Three steps: energy = charge × voltage, then p = √(2 m × energy), then λ = h/p." },
          solution: [`The push gives the energy 1.6 × 10⁻¹⁹ × ${num(V)} = ${num(E)} joules.`, `The energy of motion is p²/2m, so p² = 2 × 9.1 × 10⁻³¹ × ${num(E)} = ${num(p * p)}.`, `The root is p = ${more(p)} kg·m/s.`, `λ = h/p = 6.6 × 10⁻³⁴ / ${under(p, 4)} = ${num(now * 1e-9)} m. That is ${num(now)} nm.`],
          sense: `Compare with the lesson: 150 volts gave 0.1 nm. ${V > 150 ? "More voltage, shorter wave" : "Less voltage, longer wave"}. That fits.`,
          proof: () => (PLANCK / (ELECTRON * pushed(V, ELECTRON))) * 1e9,
        };
      }
      const kind = r.int(0, 3);
      if (kind <= 1) {
        const [heavy, M] = r.pick([["proton", 1836], ["heavy hydrogen nucleus", 3670], ["helium atom with one electron missing", 7295], ["muon, a heavy relative of the electron,", 207]] as const), sameSpeed = kind === 0, wave = r.pick([0.1, 0.12, 0.15, 0.2, 0.25, 0.3]), f = sameSpeed ? M : Math.sqrt(M), unit = sameSpeed ? 1e6 : 1e3, next = (wave / f) * unit, V = round(1.504 / wave ** 2, 3);
        return {
          question: `${sameSpeed ? `An electron and a ${heavy} fly at the same speed` : `A voltage of ${num(V)} volts pushes an electron, and then the same voltage pushes a ${heavy.replace(/,$/, "")}. Both have the same size of charge`}. The electron's wave is ${wave} nm long. The other particle is ${num(M)} times heavier. How long is its wave, in ${sameSpeed ? "millionths" : "thousandths"} of a nanometer?`,
          right: { value: next, why: sameSpeed ? `Same speed and ${num(M)} times the mass is ${num(M)} times the momentum. So the wave is ${num(M)} times shorter.` : `Same voltage means same energy. And p = √(2 m × energy), so the momentum is √${num(M)} = ${num(f)} times larger, and the wave ${num(f)} times shorter.` },
          wrong: [
            { value: wave * unit, why: sameSpeed ? "The same speed is not the same momentum. The mass counts just as much." : "The same energy is not the same momentum. For the same energy a heavy particle has more momentum.", mistake: "not-the-momentum", work: [`Both waves are ${wave} nm long.`] },
            sameSpeed
              ? { value: (wave / Math.sqrt(M)) * unit, why: "You took a root. That is right for equal energies. Here the speeds are equal, and p = m v has no square in it.", mistake: "misplaced-square" as const, work: [`√${num(M)} = ${num(Math.sqrt(M))}`, `${wave} / ${under(Math.sqrt(M))} = ${num(wave / Math.sqrt(M))} nm, which is ${num((wave / Math.sqrt(M)) * unit)} millionths of a nm`] }
              : { value: (wave / M) * unit, why: "You divided by the mass ratio itself. That would be right at equal speeds. At equal energies the heavy one is slower, and only the root of the ratio is left.", mistake: "misplaced-square" as const, work: [`${wave} / ${under(M)} = ${num(wave / M)} nm, which is ${num((wave / M) * unit)} thousandths of a nm`] },
            { value: f, why: `${num(f)} is the factor between the two momenta. The question asks for the wavelength.`, mistake: "stopped-early", work: [sameSpeed ? `${num(M)} times the momentum` : `√${num(M)} = ${num(f)}`] },
          ],
          typed: { unit: `× 10${sameSpeed ? "⁻⁶" : "⁻³"} nm`, hint: sameSpeed ? "p = m v. The speeds are equal. How do the momenta compare?" : "The energies are equal, and p² is 2 m times the energy. How do the momenta compare?" },
          solution: sameSpeed
            ? ["The wavelength asks for momentum, and p = m v.", `The speeds are equal and the mass is ${num(M)} times larger, so the momentum is ${num(M)} times larger.`, `The wave is ${num(M)} times shorter: ${wave} / ${under(M)} = ${num(next * 1e-6)} nm, or ${num(next)} millionths of a nanometer.`]
            : ["The same voltage and the same size of charge give the same energy.", `p² = 2 m × energy. With ${num(M)} times the mass, p² is ${num(M)} times larger, and p is √${num(M)} = ${num(f)} times larger.`, `The wave is ${num(f)} times shorter: ${wave} / ${under(f)} = ${num(next * 1e-3)} nm, or ${num(next)} thousandths of a nanometer.`],
          sense: "Heavy things have short waves. That is why nobody has ever seen a football bend around a corner like a wave.",
          proof: () => {
            const v = pushed(V, ELECTRON);
            return (sameSpeed ? oneTurn(M * ELECTRON * v) : oneTurn(M * ELECTRON * pushed(V, M * ELECTRON))) * 1e9 * unit;
          },
        };
      }
      if (kind === 2) {
        const V = r.pick([40, 50, 60, 80, 100, 120, 150, 200, 250, 300, 400, 500, 600, 800, 1000]), wave = round(1.2264 / Math.sqrt(V), 3), photon = 1.242 / wave;
        return {
          question: `An electron pushed by ${num(V)} volts has an energy of ${num(V)} eV and a wavelength of ${num(wave)} nm. A photon of X-rays has the same wavelength. How much energy does the photon carry, in thousands of eV? Light goes 3 × 10⁸ m/s, and h is 4.14 × 10⁻¹⁵ eV seconds.`,
          right: { value: photon, why: `Its frequency is f = c/λ, so E = h c/λ. That is ${num(photon * 1000)} eV, far more than the electron has. Only the momentum of the two is the same.` },
          wrong: [
            { value: V / 1000, why: "The same wavelength means the same momentum, not the same energy. For an electron the energy is p²/2m, for a photon it is p c.", mistake: "not-the-momentum", work: [`Both have ${num(V)} eV.`] },
            { value: photon / 6.28, why: "You used ħ with the frequency. Swings per second go with h.", mistake: "h-or-hbar", work: [`${num(photon)} / 6.28 = ${num(photon / 6.28)}`] },
            { value: photon * 10, why: "A power of ten slipped. A nanometer is 10⁻⁹ m.", mistake: "power-of-ten", work: [`f = 3 × 10⁸ / (${num(wave)} × 10⁻⁹) = ${num(3e17 / wave)}, and then one zero too many`] },
          ],
          typed: { unit: "thousand eV", hint: "For light the frequency is f = c/λ. Then E = h f." },
          solution: ["The dictionary holds for both. The same λ gives the same p = h/λ. But the energies differ, so work out the photon's own.", `A wave that is ${num(wave)} nm long and moves at 3 × 10⁸ m/s swings f = 3 × 10⁸ / (${num(wave)} × 10⁻⁹) = ${more(3e17 / wave)} times a second.`, `E = h f = 4.14 × 10⁻¹⁵ × ${more(3e17 / wave)} = ${num(photon * 1000)} eV.`, `That is ${num(photon)} thousand eV.`],
          sense: `So to look at atoms you need X-rays from tens of thousands of volts, or electrons from a few hundred. The photon here carries ${num((photon * 1000) / V, 2)} times the electron's energy.`,
          // Another way: from the electron's momentum, found by pushing it step by step, and E = p c.
          proof: () => (ELECTRON * pushed(V, ELECTRON) * LIGHT) / CHARGE / 1000,
        };
      }
      const [name, m] = r.pick([["a molecule of 60 carbon atoms", 1.2], ["a molecule of 70 carbon atoms", 1.4], ["a large molecule of a blue dye", 0.85], ["a big molecule used to test quantum mechanics", 2.2], ["a molecule of green leaf color", 1.48]] as const), v = r.pick([100, 120, 150, 180, 200, 220, 250]), L = r.pick([1, 1.25, 1.5, 2]), wave = round((H / (m * 1e-24 * v)) * 1e12, 4), stripes = (wave * L) / 0.1;
      return {
        question: `In a laboratory ${name}, with a mass of ${m} × 10⁻²⁴ kg, flies at ${v} m/s through slits that are 100 nm apart. Behind them, at a distance L, the bright stripes are λ L/d apart, where d is the distance of the slits. With L = ${L} m, how far apart are the stripes, in micrometers? Take h = 6.6 × 10⁻³⁴ joule seconds.`,
        right: { value: stripes, why: `λ = h/(m v) = ${more(wave * 1e-12)} m. Then λ L/d = ${num(stripes * 1e-6)} m, or ${num(stripes)} micrometers.` },
        wrong: [
          { value: stripes / TURN, why: "You used ħ for the wavelength. A whole wave goes with h.", mistake: "h-or-hbar", work: [`λ = 1.05 × 10⁻³⁴ / (${m} × 10⁻²⁴ × ${v}) = ${more((wave * 1e-12) / TURN)} m`, `${more((wave * 1e-12) / TURN)} × ${L} / 10⁻⁷ = ${num((stripes / TURN) * 1e-6)} m`] },
          { value: stripes * 10, why: "A power of ten slipped. 100 nm is 10⁻⁷ m, and a micrometer is 10⁻⁶ m.", mistake: "power-of-ten", work: [`${more(wave * 1e-12)} × ${L} / 10⁻⁸ = ${num(stripes * 1e-5)} m`] },
          { value: wave, why: `That is the wavelength, in units of 10⁻¹² m. One step is left: from the wavelength to the stripes.`, mistake: "stopped-early", work: [`λ = ${more(wave * 1e-12)} m`] },
        ],
        typed: { unit: "micrometers", hint: "First the momentum m v, then λ = h/p, then λ L/d with everything in meters." },
        solution: [`The momentum is ${m} × 10⁻²⁴ × ${v} = ${more(m * 1e-24 * v)} kg·m/s.`, `λ = h/p = 6.6 × 10⁻³⁴ / ${under(m * 1e-24 * v, 4)} = ${more(wave * 1e-12)} m.`, `The slits are 100 nm = 10⁻⁷ m apart, so the stripes are ${more(wave * 1e-12)} × ${L} / 10⁻⁷ = ${num(stripes * 1e-6)} m apart.`, `A micrometer is 10⁻⁶ m, so that is ${num(stripes)} micrometers.`],
        sense: "The wave is more than a hundred times shorter than the molecule itself, and still the stripes can be seen. Experiments like this have been done since 1999.",
        // Another way: find the spot beside the middle where the second path is just one wave longer.
        proof: () => { const lam = oneTurn(m * 1e-24 * v), d = 1e-7; return solve((x) => Math.hypot(L, x + d / 2) - Math.hypot(L, x - d / 2) - lam, 0, 1e-2) * 1e6; },
      };
    },
  },
  {
    id: "squeezed-wave", name: "Short in space, wide in momentum",
    spot: "Something is kept in a small space, or passes a narrow slit, and the question is how much its momentum, speed or direction must spread.",
    teach: [
      "Write a wave on a strip of paper and cut the strip shorter and shorter. With a hundred crests on it you can say very well how long one wave is. With three crests you begin to guess. With a single hump the question has no answer. Nothing is wrong with your ruler. A short piece of wave has no one wavelength.",
      "For a particle the wavelength is the momentum. So a particle that is surely in a small place has no one momentum. It has a spread of them. The best that any wave can do is Δx Δp = ħ/2. Half the space, twice the spread.",
      "How fast does it fly about then? Divide the spread of momentum by the mass. For an electron in the space of an atom that is more than 500 kilometers a second. For a grain of sand it is nothing that anyone could ever notice.",
      "A slit does the same to a beam. It pins down the sideways place to the width w, and the beam pays with a sideways momentum of about h/w. So a narrower slit makes a wider fan.",
    ],
    see: {
      demo: { plot: "packet" },
      guess: "Set the length of the wave train to 6 and count the crests. Now guess what the smallest spread in momentum will be when you shorten it to 0.5. After that, look for a length at which both spreads are small.",
      saw: "At 6 the spread in momentum is 0.08. At 0.5 it is 1.00, twelve times as much, for a train twelve times shorter. The product stays at 0.50 for every length. There is no setting where both are small.",
    },
    plan: [
      "Ask which two belong together: place and momentum along the same direction.",
      "Their product is at least ħ/2. A factor on one is the opposite factor on the other.",
      "For a number: Δp = ħ / (2 Δx).",
      "If the speed is asked, divide by the mass. If the way it drifts is asked, multiply the speed by the time.",
      "For a slit: the fan has an angle of about λ/w.",
    ],
    say: {
      ask: "Why does a beam of electrons fan out more when you send it through a narrower slit?",
      points: ["Passing the slit fixes the sideways place to the width of the slit", "A narrower slit fixes it better", "Then the sideways momentum must be spread more widely", "More sideways momentum means a wider fan"],
      model: "An electron that gets through was in the slit, so I know its sideways place to within the width of the slit. A short piece of wave cannot have one exact momentum. So behind the slit the sideways momentum is spread out, by about h divided by the width. The narrower the slit, the larger that spread, and the more the electrons fly off to the sides.",
    },
    step: "A wave has to be somewhere",
    before: { lesson: "diffraction", what: "how waves spread behind a narrow opening" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [thing, place, sizes] = r.pick([["An electron", "in a speck of crystal", [2, 4, 5, 8, 10]], ["An atom", "in a trap made of light", [200, 300, 500, 800]], ["A neutron", "in a very thin layer", [10, 20, 40]], ["An electron", "in a long molecule", [0.5, 1, 2]]] as const);
        const k = r.pick([2, 3, 4, 5, 8, 10, 20]), dx = r.pick(sizes), tight = r.chance(0.6);
        if (r.chance(0.65)) return {
          question: `${thing} is kept ${place}, with a spread in place of ${dx} nm. Then the space is made ${k} times ${tight ? "smaller" : "larger"}. By what factor does the smallest possible spread of its momentum change?`,
          right: { text: `It gets ${k} times ${tight ? "larger" : "smaller"}`, value: tight ? k : 1 / k, why: `The product Δx Δp keeps its lower limit. One factor is ${k} times ${tight ? "smaller" : "larger"}, so the other must be ${k} times ${tight ? "larger" : "smaller"}.` },
          wrong: [
            { text: `It gets ${k} times ${tight ? "smaller" : "larger"}`, value: tight ? 1 / k : k, why: "You let both go the same way. Then the product would drop below the limit, or run away from it. They sit on a seesaw.", mistake: "went-together", work: [`Space ${k} times ${tight ? "smaller, momentum spread" : "larger, momentum spread"} ${k} times ${tight ? "smaller" : "larger"}`] },
            { text: `It gets ${k * k} times ${tight ? "larger" : "smaller"}`, value: tight ? k * k : 1 / (k * k), why: "There is no square in Δx Δp ≥ ħ/2. The energy of motion would change like this, but not the momentum.", mistake: "misplaced-square", work: [`${k}² = ${k * k}`] },
            { text: "It stays the same", value: 1, why: "It would, if the spread came from our tools. But it comes from the wave itself, and the wave has been changed.", mistake: "clumsy-tools" },
          ],
          solution: ["The best a wave can do is Δx Δp = ħ/2, and that number never changes.", `Δx becomes ${k} times ${tight ? "smaller" : "larger"}.`, `So the smallest Δp becomes ${k} times ${tight ? "larger" : "smaller"}.`],
          sense: tight ? "A shorter piece of wave has fewer crests to count, so its wavelength is vaguer." : "A longer piece of wave has more crests to count, so its wavelength is sharper.",
          proof: () => momentumSpread(tight ? dx / k : dx * k) / momentumSpread(dx),
        };
        const x = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1.25, 1.6, 2, 2.5, 4, 5]), p = 0.5 / x;
        return {
          question: `In units where ħ = 1, a wave train has a spread in place of ${x}, as in the graph “Squeeze the wave”. What is the smallest possible spread of its momentum?`,
          right: { value: p, why: `Δx Δp is at least ½, so Δp is at least 0.5 / ${x} = ${num(p)}.` },
          wrong: [
            { value: 1 / x, why: "The half is missing. The limit is ħ/2, not ħ.", mistake: "h-or-hbar", work: [`1 / ${x} = ${num(1 / x)}`] },
            { value: 0.5 * x, why: "You multiplied. But then a longer train would have a vaguer momentum, and it is the other way around.", mistake: "went-together", work: [`0.5 × ${x} = ${num(0.5 * x)}`] },
            { value: 0.5, why: "0.5 is the product of the two. Divide it by the spread in place.", mistake: "stopped-early", work: ["Δx Δp = 0.5"] },
          ].filter((w) => Math.abs(w.value - p) > 0.06 * p),
          typed: { unit: "", hint: "Δx × Δp = ½ at best, when ħ is 1." },
          solution: ["The limit is Δx Δp ≥ ħ/2. With ħ = 1 that is ½.", `Δp = 0.5 / ${x} = ${num(p)}.`],
          sense: `Check the product: ${x} × ${num(p)} = 0.5.`,
          proof: () => momentumSpread(x),
        };
      }
      if (level === 2) {
        if (r.chance(0.6)) {
          const [thing, m, mass, sizes, unit, scale] = r.pick([
            ["An electron", ME, "9.1 × 10⁻³¹", [0.1, 0.2, 0.25, 0.4, 0.5, 1, 2, 2.5, 4, 5, 10], "km/s", 1e-3], ["A proton", 1.67e-27, "1.67 × 10⁻²⁷", [0.01, 0.02, 0.05, 0.1, 0.2], "m/s", 1],
            ["A helium atom", 6.65e-27, "6.65 × 10⁻²⁷", [0.05, 0.1, 0.2, 0.4], "m/s", 1], ["A sodium atom", 3.82e-26, "3.82 × 10⁻²⁶", [50, 100, 200, 500], "mm/s", 1e3], ["A rubidium atom", 1.44e-25, "1.44 × 10⁻²⁵", [20, 50, 100, 200], "mm/s", 1e3],
          ] as const);
          const dx = r.pick(sizes), dp = HB / (2 * dx * 1e-9), v = (dp / m) * scale;
          return {
            question: `${thing} is held in a small space, with a spread in place of ${dx} nm. Its mass is ${mass} kg, and ħ is 1.05 × 10⁻³⁴ joule seconds. What is the smallest possible spread of its speed, in ${unit}?`,
            right: { value: v, why: `Δp = ħ/(2 Δx) = ${num(dp)} kg·m/s. Divided by the mass that is ${num(v)} ${unit}.` },
            wrong: [
              { value: 2 * v, why: "The half is missing. The limit is ħ/2.", mistake: "h-or-hbar", work: [`Δp = 1.05 × 10⁻³⁴ / (${dx} × 10⁻⁹) = ${num(2 * dp)}`] },
              { value: 2 * TURN * v, why: "You used h itself. The limit is ħ/2, and h is 4π times larger than that.", mistake: "h-or-hbar", work: [`Δp = 6.6 × 10⁻³⁴ / (${dx} × 10⁻⁹) = ${num(2 * TURN * dp)}`] },
              { value: v * 10, why: "The digits are right, but a power of ten got lost. A nanometer is 10⁻⁹ m.", mistake: "power-of-ten", work: [`${num(v * 10)} ${unit}`] },
            ],
            typed: { unit, hint: "First the spread of momentum, Δp = ħ/(2 Δx). Then divide by the mass, for p = m v." },
            solution: [`Turn the length into meters: ${dx} nm = ${num(dx * 1e-9)} m.`, `The smallest spread of momentum is ħ/(2 Δx) = 1.05 × 10⁻³⁴ / ${under(2e-9 * dx)} = ${more(dp)} kg·m/s.`, `Momentum is mass times speed, so divide by the mass: ${more(dp)} / (${mass}) = ${num(dp / m)} m/s.`, ...(scale === 1 ? [] : [`That is ${num(v)} ${unit}.`])],
            sense: m === ME ? "It sounds wild, but electrons in atoms really do move at about a thousand kilometers a second." : "Much slower than an electron in the same space would be, because the mass is so much larger.",
            proof: () => ((momentumSpread(dx * 1e-9) * HBAR) / m) * scale,
          };
        }
        const [beam, wave, widths, dists, shown] = r.pick([
          ["Green light", 0.55e-6, [0.02, 0.05, 0.1, 0.2], [1, 2, 3, 4], "0.55 thousandths of a millimeter"], ["Red light from a laser", 0.65e-6, [0.02, 0.05, 0.1, 0.2], [1, 2, 3, 5], "0.65 thousandths of a millimeter"],
          ["Infrared light", 1e-5, [0.5, 1, 0.4], [1, 2, 4], "a hundredth of a millimeter"], ["Violet light", 0.42e-6, [0.02, 0.03, 0.05, 0.1], [1, 2, 3, 4], "0.42 thousandths of a millimeter"],
        ] as const);
        const w = r.pick(widths), L = r.pick(dists), out = ((wave * L) / (w * 1e-3)) * 1e3;
        return {
          question: `${beam} has waves of ${shown}. It goes straight through a slit ${w} mm wide and falls on a screen ${L} m behind it. About how far to each side of the middle does the light spread there, in millimeters? The angle of the fan is about λ/w to each side.`,
          right: { value: out, why: `λ/w = ${num((wave * 1e3) / w)}. Over ${L} m that is ${num((wave * 1e3) / w)} × ${num(L * 1000)} = ${num(out)} mm to each side.` },
          wrong: [
            { value: w / 2, why: "That is the plain shadow of the slit, as little balls flying straight on would make it. A wave fans out, and much more than that.", mistake: "little-balls", work: [`Half of ${w} mm to each side`] },
            { value: out * 10, why: "A power of ten slipped on the way between micrometers, millimeters and meters.", mistake: "power-of-ten", work: [`${num(wave * 1e3)} mm / ${w} mm = ${num((wave * 1e3) / w)}, and then one zero too many`] },
            { value: out / 6.28, why: "There is no 2π here. The angle is λ/w with the whole wavelength on top.", mistake: "h-or-hbar", work: [`${num(out)} / 6.28 = ${num(out / 6.28)} mm`] },
          ],
          typed: { unit: "mm", hint: "Put both lengths of λ/w into millimeters first. Then multiply the angle by the distance to the screen, in millimeters." },
          solution: [`The wavelength is ${num(wave * 1e3)} mm and the slit is ${w} mm wide, so the angle is about ${num(wave * 1e3)} / ${w} = ${num((wave * 1e3) / w)}.`, `Such a small angle tells how far to the side the light goes for each meter forward: ${num((wave * 1e3) / w)} m, or ${num(((wave * 1e3) / w) * 1e3)} mm.`, `Over ${L} m that is ${num(((wave * 1e3) / w) * 1e3)} × ${L} = ${num(out)} mm to each side.`],
          sense: `The patch on the screen is about ${num((2 * out) / w, 2)} times as wide as the slit. Make the slit narrower, and the patch gets wider still.`,
          proof: () => firstDark(w * 1e-3, wave) * L * 1e3,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [thing, holder, sizes] = r.pick([["An electron", "a speck of crystal", [2, 3, 4, 5]], ["An electron", "a thin layer between two others", [1, 2, 3, 4]], ["An electron", "a long molecule", [0.6, 0.8, 1]]] as const), dx = r.pick(sizes), k = r.pick([2, 3, 4, 5]), tight = r.chance(0.7), E = round((MOTION / 4 / (dx * dx)) * 1000), next = tight ? E * k * k : E / (k * k);
        return {
          question: `${thing} is locked into ${holder}. Only because it is locked in, it has an energy of motion of at least ${num(E)} thousandths of an eV. How much would that be if the space were ${k} times ${tight ? "smaller" : "larger"}?`,
          right: { value: next, why: `The spread of momentum becomes ${k} times ${tight ? "larger" : "smaller"}, and energy goes with its square: ${k}² = ${k * k}. So ${num(E)} ${tight ? "×" : "/"} ${k * k} = ${num(next)}.` },
          wrong: [
            { value: tight ? E * k : E / k, why: `The momentum changes by ${k}. The energy of motion is p²/2m, so the factor has to be squared.`, mistake: "misplaced-square", work: [`${num(E)} ${tight ? "×" : "/"} ${k} = ${num(tight ? E * k : E / k)}`] },
            { value: tight ? E / (k * k) : E * k * k, why: `You went the wrong way. ${tight ? "Less" : "More"} room means a ${tight ? "wider" : "narrower"} spread of momentum.`, mistake: "went-together", work: [`${num(E)} ${tight ? "/" : "×"} ${k * k} = ${num(tight ? E / (k * k) : E * k * k)}`] },
            { value: k * k, why: `${k * k} is the factor. Apply it to the energy that was there before.`, mistake: "stopped-early", work: [`${k}² = ${k * k}`] },
          ],
          typed: { unit: "thousandths of an eV", hint: "Two steps: what does the momentum do when the space changes? And what does the energy p²/2m do then?" },
          solution: [`Δx Δp has a fixed lower limit. A space ${k} times ${tight ? "smaller" : "larger"} means a spread of momentum ${k} times ${tight ? "larger" : "smaller"}.`, "The energy of motion is p²/2m, so it goes with the square of the momentum.", `${k}² = ${k * k}, and ${num(E)} ${tight ? "×" : "/"} ${k * k} = ${num(next)} thousandths of an eV.`],
          sense: "Makers of screens use this. The same crystal in smaller specks holds its electrons at higher energies, and so it glows blue instead of red.",
          proof: () => { const cost = (d: number) => momentumSpread(d) ** 2; return (E * cost(tight ? dx / k : dx * k)) / cost(dx); },
        };
      }
      if (kind === 1) {
        const [thing, m, mass, dx, place, times, unit, scale, size] = r.pick([
          ["An electron", ME, "9.1 × 10⁻³¹", 1e-6, "a thousandth of a millimeter", [[1e-6, "a millionth of a second"], [2e-6, "2 millionths of a second"], [5e-6, "5 millionths of a second"], [1e-5, "10 millionths of a second"], [1e-3, "a thousandth of a second"], [2e-3, "2 thousandths of a second"]], "mm", 1e3, "electron"],
          ["A neutron", 1.67e-27, "1.67 × 10⁻²⁷", 1e-6, "a thousandth of a millimeter", [[0.01, "a hundredth of a second"], [0.1, "a tenth of a second"], [1, "1 second"], [2, "2 seconds"], [5, "5 seconds"]], "mm", 1e3, "neutron"],
          ["A sodium atom", 3.82e-26, "3.82 × 10⁻²⁶", 1e-6, "a thousandth of a millimeter", [[0.05, "a twentieth of a second"], [0.1, "a tenth of a second"], [0.5, "half a second"], [1, "1 second"], [2, "2 seconds"]], "mm", 1e3, "atom"],
          ["A rubidium atom", 1.44e-25, "1.44 × 10⁻²⁵", 1e-6, "a thousandth of a millimeter", [[0.1, "a tenth of a second"], [0.5, "half a second"], [1, "1 second"], [2, "2 seconds"], [3, "3 seconds"]], "mm", 1e3, "atom"],
          ["A grain of the finest dust", 1e-15, "10⁻¹⁵", 1e-9, "a millionth of a millimeter", [[3600, "an hour, 3,600 seconds"], [36000, "10 hours, 36,000 seconds"], [86400, "a day, 86,400 seconds"], [864000, "10 days, 864,000 seconds"]], "micrometers", 1e6, "grain"],
        ] as const);
        const [t, wait] = r.pick<readonly [number, string]>(times), v = round(HB / (2 * dx) / m, 4), wide = v * t * scale;
        if (v * t < 8 * dx) return null;
        return {
          question: `${thing} floats freely. Its place is known to within ${place} (Δx = ${num(dx)} m), and its wave is the best there can be, with Δx Δp = ħ/2. Its mass is ${mass} kg, and ħ is 1.05 × 10⁻³⁴ joule seconds. Nothing touches it. How large is the spread of its place after ${wait}, because its speed is not sharp? Give it in ${unit}.`,
          right: { value: wide, why: `The speed is unsure by Δv = ħ/(2 m Δx) = ${more(v)} m/s, and in that time this grows to ${num(v * t)} m.` },
          wrong: [
            { value: 2 * wide, why: "The half is missing. The smallest spread of momentum is ħ/(2 Δx).", mistake: "h-or-hbar", work: [`Δv = ħ/(m Δx) = ${more(2 * v)} m/s`, `× ${num(t)} s = ${num(2 * v * t)} m`] },
            { value: 2 * TURN * wide, why: "You used h instead of ħ/2.", mistake: "h-or-hbar", work: [`Δv = h/(m Δx) = ${more(2 * TURN * v)} m/s`, `× ${num(t)} s = ${num(2 * TURN * v * t)} m`] },
            { value: dx * scale, why: "That is the spread at the start. Such a sharp place comes with an unsharp speed, and so it does not stay sharp.", mistake: "one-part-only", work: ["Nothing touches it, so nothing changes."] },
          ],
          typed: { unit, hint: "Δp = ħ/(2 Δx). Divide by the mass to get the spread of speed. Then let it run for the given time." },
          solution: [`The smallest spread of momentum is ħ/(2 Δx) = 1.05 × 10⁻³⁴ / ${under(2 * dx)} = ${num(v * m)} kg·m/s.`, `Divide by the mass: Δv = ${more(v)} m/s. So the ${size} may be a little faster or slower than thought, by that much.`, `After ${num(t)} ${t === 1 ? "second" : "seconds"} this has become ${more(v)} × ${num(t)} = ${num(v * t)} m, far more than the ${num(dx)} m at the start.`, `In ${unit}: ${num(wide)}.`],
          sense: m < 1e-29 ? "An electron cannot be put down somewhere and found there again. That is why it never felt like a little ball." : m < 1e-20 ? "Neutrons and atoms are thousands of times heavier than electrons, so they spread thousands of times more slowly." : "Even such a grain spreads by a hair's breadth at most. For a stone it takes far longer than the age of the universe to notice anything.",
          // Another way: many copies, each with a speed from the spread, set free at the same moment. How far apart do they get?
          proof: () => { const s = (momentumSpread(dx) * HBAR) / m; let sum = 0, all = 0; for (let i = -300; i <= 300; i++) { const c = Math.exp(-((i / 60) ** 2) / 2); sum += c * ((s * i * t) / 60) ** 2; all += c; } return Math.sqrt(sum / all) * scale; },
        };
      }
      const X = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), q = r.pick([2, 3, 4]), s = r.pick([0.5, 1 / 3, 0.25, 2, 3, 4]), next = X / (q * s), tight = s < 1, factor = tight ? Math.round(1 / s) : s;
      return {
        question: `A beam of electrons goes through a narrow slit and spreads ${X} mm to each side on a screen far behind it. Now the voltage of the source is raised to ${q * q} times its value, and the slit is made ${factor} times ${tight ? "narrower" : "wider"}. How far to each side does the beam spread now, in mm?`,
        right: { value: next, why: `The waves get √${q * q} = ${q} times shorter and the slit ${factor} times ${tight ? "narrower" : "wider"}. With the angle λ/w that makes ${X} / ${q} ${tight ? "×" : "/"} ${factor} = ${num(next)} mm.` },
        wrong: [
          { value: X / (q * q * s), why: `You let the wave shrink by ${q * q}. The voltage gives energy, and energy goes with the square of the momentum, so the wave gets only ${q} times shorter.`, mistake: "misplaced-square", work: [`${X} / ${q * q} ${tight ? "×" : "/"} ${factor} = ${num(X / (q * q * s))} mm`] },
          { value: (X * s) / q, why: `The slit went in the wrong way. A ${tight ? "narrower" : "wider"} slit makes a ${tight ? "wider" : "narrower"} fan.`, mistake: "went-together", work: [`${X} / ${q} ${tight ? "/" : "×"} ${factor} = ${num((X * s) / q)} mm`] },
          { value: X / s, why: "You followed the slit and left the voltage out. The waves have become shorter as well.", mistake: "one-part-only", work: [`${X} ${tight ? "×" : "/"} ${factor} = ${num(X / s)} mm`] },
          { value: X / q, why: "You followed the voltage and left the slit out.", mistake: "one-part-only", work: [`${X} / ${q} = ${num(X / q)} mm`] },
        ],
        typed: { unit: "mm", hint: "The fan has an angle of about λ/w. What happens to λ, and what happens to w?" },
        solution: ["The fan has an angle of about λ/w, so follow the wavelength and the width one by one.", `${q * q} times the voltage is ${q * q} times the energy, so ${q} times the momentum. The wavelength is ${q} times shorter: ${X} / ${q} = ${more(X / q)} mm.`, `The slit is ${factor} times ${tight ? "narrower" : "wider"}, so the fan is ${factor} times ${tight ? "wider" : "narrower"}: ${more(X / q)} ${tight ? "×" : "/"} ${factor} = ${num(next)} mm.`],
        sense: Math.abs(q * s - 1) < 0.01 ? "Just as before! Shrink the waves and the opening alike, and the picture stays the same." : tight ? "The two changes work against each other. A shorter wave narrows the fan, a narrower slit widens it." : "Both changes narrow the fan: shorter waves, and a wider slit.",
        proof: () => (X * firstDark(1000 * s, 1 / q)) / firstDark(1000, 1),
      };
    },
  },
  {
    id: "long-train", name: "To know the wave, count many of them",
    spot: "A grating with so many lines and an order m, two colors that lie close together, or the length of a wave train or a flash of light.",
    teach: [
      "How would you find out how thick a sheet of paper is? You measure a stack of 500 and divide. If the ruler is off by half a millimeter, that error is shared by 500 sheets. Waves are the same. To know the wavelength well, you need a long row of waves.",
      "A grating builds such a row for you. Each line sends its wave m wavelengths behind the one from its neighbor. The last of N lines is m N wavelengths behind the first. So you compare the wave with itself across m N waves, and you can tell the wavelength to one part in about m N.",
      "There is a price. The wave from the last line has m N wavelengths farther to go, and it can help or cancel the one from the first line only if both are there at the same moment. So the train of waves must be at least m N wavelengths long: L = m N λ. In a shorter one the front lines have finished before the last ones arrive.",
      "In the language of particles: a momentum known to one part in m N belongs to a particle spread out over the length m N λ. It is the seesaw of place and momentum once more.",
    ],
    see: {
      demo: { plot: "sodium" },
      guess: "Sodium light has two yellow colors, 589.0 and 589.6 nm. With 300 lines in the first order they melt into one hill. How many lines will it take until you can see two? Then try to get there with half as many, by changing the order.",
      saw: "At about 1,000 lines the hill splits in two. In the second order 500 lines do the same. What counts is m times N, here 1,000: that is how many waves are compared.",
    },
    plan: [
      "Find the number of waves that are compared: m × N.",
      "The length of the train needed is that number times one wavelength.",
      "The smallest difference it can show is the wavelength divided by that number.",
      "Watch the units: 1 nm is a millionth of a millimeter.",
    ],
    say: {
      ask: "A very short flash of light can never have one pure color. Why not?",
      points: ["A short flash has only a few waves in it", "With few waves there is no exact wavelength", "That is no fault of the instrument", "A purer color needs a longer train of waves"],
      model: "A color is a wavelength, and a wavelength is something that repeats. In a very short flash the wave repeats only a few times and then it is over. So there is no single wavelength in it, but a whole range, and no better instrument can change that. The more waves there are in a row, the narrower that range, and only an endless wave would have one perfectly pure color.",
    },
    step: "Measuring the wavelength well",
    before: { lesson: "diffraction", what: "how a grating sorts light by its wavelength, and what the order m means" },
    make: (r, level): Made | null => {
      const COLORS = [["violet", 410], ["violet", 420], ["blue", 450], ["blue", 480], ["green", 510], ["green", 550], ["yellow", 580], ["orange", 600], ["red", 640], ["red", 680]] as const;
      /** Two waves that differ so much that the lines of the first half of the grating just cancel those of the second half. */
      const halves = (n: number, m: number, wave: number) => { const way = (n / 2) * m * wave; return solve((x) => way / wave - way / (wave + x) - 0.5, 0, wave / 2); };
      if (level === 1) {
        const [color, wave] = r.pick(COLORS), N = r.pick([500, 1000, 2000, 3000, 4000, 5000, 6000, 10000, 20000, 40000]), m = r.int(1, 4), L = m * N * wave * 1e-6;
        return {
          question: `A grating has ${num(N)} lines. It is used in order m = ${m} with ${color} light of ${wave} nm, which is ${num(wave * 1e-6)} mm. How long must the train of waves be so that all lines work together, in mm?`,
          right: { value: L, why: `L = m N λ = ${m} × ${num(N)} × ${num(wave * 1e-6)} mm = ${num(L)} mm.` },
          wrong: [
            { value: L / m, why: `The order is missing. In order ${m} each line is ${m} wavelengths behind its neighbor.`, mistake: "one-part-only", work: [`${num(N)} × ${num(wave * 1e-6)} = ${num(L / m)} mm`] },
            { value: L * 10, why: "A power of ten slipped. A nanometer is a millionth of a millimeter.", mistake: "power-of-ten", work: [`${wave} nm taken as ${num(wave * 1e-5)} mm`] },
            { value: m * N, why: "That is the number of waves in the train. Multiply it by the length of one of them.", mistake: "stopped-early", work: [`${m} × ${num(N)} = ${num(m * N)}`] },
          ],
          typed: { unit: "mm", hint: "How many wavelengths is the last line behind the first? Multiply that by one wavelength." },
          solution: [`Each line is ${m} ${m === 1 ? "wavelength" : "wavelengths"} behind its neighbor, so the last is ${m} × ${num(N)} = ${num(m * N)} wavelengths behind the first.`, `One wavelength is ${num(wave * 1e-6)} mm, so the train must be ${num(m * N)} × ${num(wave * 1e-6)} = ${num(L)} mm long.`],
          sense: `Light needs only ${num((L / 1000 / LIGHT) * 1e12, 2)} × 10⁻¹² seconds for that length.`,
          proof: () => { let way = 0; for (let line = 0; line < N; line++) way += m * wave; return way * 1e-6; },
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [lamp, a, b] = r.pick([["Sodium light has two yellow lines", 589, 589.6], ["Mercury light has two yellow lines", 577, 579.1], ["Potassium light has two deep red lines", 766.5, 769.9], ["Neon light has two red lines", 638.3, 640.2], ["Ordinary and heavy hydrogen each give a red line", 656.1, 656.28], ["Cesium light has two blue lines", 455.5, 459.3], ["Calcium in the Sun leaves two dark lines", 393.4, 396.8], ["Magnesium light has two green lines", 516.7, 517.3]] as const), m = r.int(2, 4);
          const gap = round(b - a, 3), middle = round((a + b) / 2, 4), exact = middle / (m * gap), N = Math.round(exact), length = r.chance(0.35);
          if (length) {
            const L = (middle * middle) / gap / 1e6;
            return {
              question: `${lamp}, at ${a} and ${b} nm. To see them as two with a grating, how long must each train of waves be at the least, in mm? Take ${num(middle, 4)} nm for the wavelength.`,
              right: { value: L, why: `One part in ${num(middle)} / ${under(gap)} = ${num(middle / gap)} is needed, so that many waves. Times ${num(middle, 4)} nm that is ${num(L)} mm.` },
              wrong: [
                { value: middle / gap, why: "That is how many waves are needed. Multiply by the length of one wave.", mistake: "stopped-early", work: [`${num(middle, 4)} / ${under(gap)} = ${num(middle / gap)}`] },
                { value: L * 10, why: "A power of ten slipped. There are a million nanometers in a millimeter.", mistake: "power-of-ten", work: [`${more(middle / gap)} × ${num(middle, 4)} = ${num((middle / gap) * middle)} nm, divided by 100,000`, `${num(L * 10)} mm`] },
                { value: gap * middle, why: "You multiplied by the difference. But a smaller difference needs a longer train, not a shorter one.", mistake: "went-together", work: [`${num(gap)} × ${num(middle, 4)} = ${num(gap * middle)}`] },
              ],
              typed: { unit: "mm", hint: "How many times does the difference fit into the wavelength? That many waves are needed." },
              solution: [`The two differ by ${num(gap)} nm, one part in ${num(middle, 4)} / ${under(gap)} = ${num(middle / gap)}.`, `To tell a wavelength that well, about ${num(middle / gap)} waves have to be compared.`, `Together they are ${more(middle / gap)} × ${num(middle, 4)} nm = ${num(L * 1e6)} nm long.`, `A millimeter has a million nanometers, so that is ${num(L)} mm.`],
              sense: "The lines that a grating has do not come into it. More lines in the first order, or fewer in a higher one, the train is equally long.",
              proof: () => (2 * solve((l) => l / (middle - gap / 2) - l / (middle + gap / 2) - 0.5, 0, 1e10)) / 1e6,
            };
          }
          if (Math.abs(N / exact - 1) > 0.006) return null;
          return {
            question: `${lamp}, at ${a} and ${b} nm. You look at them with a grating in order m = ${m}. About how many lines must it have, so that you see two?`,
            right: { value: N, why: `The difference is ${num(gap)} nm, one part in ${more(middle / gap)}. So m N must be about ${more(middle / gap)}, and N = ${more(middle / gap)} / ${m}, about ${num(N)}.` },
            wrong: [
              { value: exact * m, why: `That is m times N. In order ${m} each line counts ${m} times, so ${m} times fewer lines are enough.`, mistake: "one-part-only", work: [`${num(middle, 4)} / ${under(gap)} = ${num(exact * m)}`] },
              { value: exact * m * m, why: "You multiplied by the order. A higher order needs fewer lines, not more.", mistake: "went-together", work: [`${more(exact * m)} × ${m} = ${num(exact * m * m)}`] },
              { value: middle / m, why: "The difference between the two colors was left out. The closer they lie, the more lines you need.", mistake: "one-part-only", work: [`${num(middle, 4)} / ${m} = ${num(middle / m)}`] },
            ],
            typed: { unit: "lines", hint: "A grating can tell a wavelength to one part in m N." },
            solution: [`The two colors differ by ${b} − ${a} = ${num(gap)} nm.`, `That is one part in ${num(middle, 4)} / ${under(gap)} = ${more(middle / gap)}.`, `A grating tells a wavelength to one part in about m N, so m N must be about ${more(middle / gap)}.`, `With m = ${m} that takes ${more(middle / gap)} / ${m} = ${more(exact)}, so about ${num(N)} lines.`],
            sense: `A good grating has a few hundred lines in each millimeter, so this takes about ${num(N / 500, 1)} mm of it.`,
            // Another way: at which N do the two halves of the grating just cancel for the second color?
            proof: () => Math.round(2 * solve((half) => half * m - (half * m * a) / b - 0.5, 0, 1e7)),
          };
        }
        const [color, wave] = r.pick(COLORS), N = r.pick([400, 500, 800, 1000, 1500, 2000, 3000, 5000, 8000]), m = r.int(2, 4), least = wave / (m * N);
        return {
          question: `A grating with ${num(N)} lines is used in order m = ${m}, with ${color} light near ${wave} nm. What is the smallest difference in wavelength that it can show, in nm?`,
          right: { value: least, why: `It tells a wavelength to one part in m N = ${num(m * N)}. So ${wave} / ${under(m * N)} = ${num(least)} nm.` },
          wrong: [
            { value: least * m, why: `The order is missing. In order ${m} each step from line to line is ${m} wavelengths, and that makes the grating ${m} times sharper.`, mistake: "one-part-only", work: [`${wave} / ${under(N)} = ${num(least * m)} nm`] },
            { value: m * N, why: `That is the number of waves compared. Divide the wavelength by it.`, mistake: "stopped-early", work: [`${m} × ${num(N)} = ${num(m * N)}`] },
            { value: least * m * m, why: "A higher order shows finer differences, not coarser ones. So the order belongs below the line.", mistake: "went-together", work: [`${wave} × ${m} / ${under(N)} = ${num(least * m * m)} nm`] },
          ],
          typed: { unit: "nm", hint: "The wavelength can be told to one part in m N." },
          solution: [`From the first line to the last, ${m} × ${num(N)} = ${num(m * N)} waves are compared.`, `So the wavelength can be told to one part in ${num(m * N)}.`, `That share of ${wave} nm is ${wave} / ${under(m * N)} = ${num(least)} nm.`],
          sense: least < 0.6 ? "The two yellow lines of sodium are 0.6 nm apart. This grating could tell them apart." : "The two yellow lines of sodium are 0.6 nm apart. For this grating they would be one.",
          proof: () => halves(N, m, wave),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [laser, wave] = r.pick([["A titanium laser", 800], ["A green laser", 515], ["An infrared laser", 1030], ["A laser for glass fibers", 1550], ["A dye laser", 600]] as const), t = r.pick([20, 25, 30, 40, 50, 80, 100, 120, 150, 200]), L = 300 * t, n = L / wave, spread = wave / n;
        if (n < 5 || spread < 2) return null;
        return {
          question: `${laser} gives flashes that last only ${t} femtoseconds (${t} × 10⁻¹⁵ s). The waves are about ${num(wave)} nm long, and light goes 3 × 10⁸ m/s. By about how many nanometers must the wavelength be smeared out? Count waves, as the lesson does.`,
          right: { value: spread, why: `The flash is ${num(L)} nm long and holds ${num(L)} / ${under(wave)} = ${num(n)} waves. So its wavelength is vague by one part in ${num(n)}: ${num(spread)} nm.` },
          wrong: [
            { value: n, why: "That is the number of waves in the flash. The wavelength is vague by one part in that many.", mistake: "stopped-early", work: [`${num(L)} / ${under(wave)} = ${num(n)}`] },
            { value: spread / 6.28, why: "There is no 2π in counting waves. One wave too many or too few in the row is what makes the wavelength unsure.", mistake: "h-or-hbar", work: [`${num(spread)} / 6.28 = ${num(spread / 6.28)} nm`] },
            { value: spread * 10, why: "A power of ten slipped. In one femtosecond light goes 300 nm.", mistake: "power-of-ten", work: [`3 × 10⁸ × ${t} × 10⁻¹⁵ m taken as ${num(L / 10)} nm`] },
          ],
          typed: { unit: "nm", hint: "How long is the flash in space? How many waves fit into it? The wavelength is vague by one part in that number." },
          solution: [`The flash is a train of waves. Its length is 3 × 10⁸ × ${t} × 10⁻¹⁵ = ${num(L * 1e-9)} m, which is ${num(L)} nm.`, `It holds ${num(L)} / ${under(wave)} = ${num(n)} waves.`, `With so few waves the count is unsure by about one, so the wavelength is vague by about one part in ${num(n)}.`, `${num(wave)} / ${under(n)} = ${num(spread)} nm.`],
          sense: `An instrument that spreads out the colors of such a laser really shows a broad band around ${num(wave)} nm, and not one thin line. The shorter the flash, the broader the band.`,
          // Another way: the longest and the shortest wave that still agree with the train to within half a wave.
          proof: () => { const longest = solve((x) => n - 0.5 - L / x, wave, wave * 2), shortest = solve((x) => n + 0.5 - L / x, wave / 2, wave); return longest - shortest; },
        };
      }
      if (kind === 1) {
        const [color, wave] = r.pick(COLORS), m = r.int(2, 4), waves = r.pick([1200, 2000, 2400, 3000, 6000, 12000]), N = r.pick([5000, 10000, 20000, 30000, 50000]), use = waves / m, L = (waves * wave) / 1e6;
        if (use > N / 2 || waves % m) return null;
        return {
          question: `A lamp sends out short trains of ${color} light, each ${num(L)} mm long, with waves of ${wave} nm (${num(wave * 1e-6)} mm). They fall on a grating with ${num(N)} lines, used in order m = ${m}. How many of its lines can really work together?`,
          right: { value: use, why: `A train holds ${num(L)} / ${under(wave * 1e-6)} = ${num(waves)} waves. Each step to the next line takes up ${m} of them, so only ${num(use)} lines get the same train at the same time.` },
          wrong: [
            { value: N, why: `For that the train would have to be ${num((m * N * wave) / 1e6)} mm long. When its end has passed the first line, the last ones have not even begun.`, mistake: "one-part-only", work: [`All ${num(N)} lines are lit.`] },
            { value: waves, why: `That is the number of waves in the train. In order ${m} each line lags ${m} of them behind the next.`, mistake: "stopped-early", work: [`${num(L)} / ${under(wave * 1e-6)} = ${num(waves)}`] },
            { value: waves * m, why: "You multiplied by the order. A higher order uses up the train faster, so fewer lines can share it.", mistake: "went-together", work: [`${num(waves)} × ${m} = ${num(waves * m)}`] },
          ],
          typed: { unit: "lines", hint: "How many waves are there in one train? How many of them does each step from line to line use up?" },
          solution: [`One train holds ${num(L)} / ${under(wave * 1e-6)} = ${num(waves)} waves.`, `In order ${m} each line sends its wave ${m} wavelengths behind its neighbor's.`, `After ${num(waves)} / ${m} = ${num(use)} lines the whole train is used up. The lines beyond that get no part of the same train.`, `So only ${num(use)} of the ${num(N)} lines work together.`],
          sense: "Buying a larger grating would not help here. The light itself is not sharp enough in color.",
          proof: () => { let lag = 0, lines = 0; while (lag < waves * wave - 1e-6) { lag += m * wave; lines++; } return lines; },
        };
      }
      const [thing, wave] = r.pick([["electrons", r.pick([0.004, 0.005, 0.01, 0.05, 0.1])], ["neutrons", r.pick([0.1, 0.15, 0.2, 0.4, 0.5])], ["helium atoms", r.pick([0.05, 0.06, 0.1])]] as const), sharp = r.pick([200, 500, 1000, 2000, 5000, 10000, 20000, 50000]), L = wave * sharp;
      return {
        question: `In a beam of ${thing} with a wavelength of ${wave} nm, the momentum is the same for all to one part in ${num(sharp)}. Over about what length must each of them at least be spread out, in nm? Count crests, as the lesson does.`,
        right: { value: L, why: `Sharp to one part in ${num(sharp)} means about ${num(sharp)} waves in a row: ${num(sharp)} × ${wave} = ${num(L)} nm.` },
        wrong: [
          { value: wave / sharp, why: "You divided. That would make a sharper momentum go with a shorter wave train, and it is the other way around.", mistake: "went-together", work: [`${wave} / ${under(sharp)} = ${num(wave / sharp)} nm`] },
          { value: wave, why: "You pictured something as small as one wave. But with a single crest there is nothing to count, and the momentum would be completely vague.", mistake: "little-balls", work: [`Each is about ${wave} nm in size.`] },
          { value: L * 6.28, why: "There is no 2π when you count whole crests.", mistake: "h-or-hbar", work: [`6.28 × ${num(L)} = ${num(L * 6.28)} nm`] },
        ],
        typed: { unit: "nm", hint: "p = h/λ, so the wavelength is just as sharp as the momentum. How many waves must there be in a row for that?" },
        solution: ["Since p = h/λ, the wavelength is known to the same share as the momentum.", `One part in ${num(sharp)} means that about ${num(sharp)} crests can be counted, and the count is unsure by one.`, `${num(sharp)} waves of ${wave} nm are ${num(L)} nm long.`],
        sense: `That is ${num(L / 0.1, 2)} times the width of an atom. A particle with a sharp momentum is not a point.`,
        // Another way: Δp is about h/L. For which L is that the given share of p?
        proof: () => solve((l) => PLANCK / (wave * 1e-9) / sharp - PLANCK / (l * 1e-9), 1e-3, 1e9),
      };
    },
  },
  {
    id: "limit-of-nature", name: "A limit of nature, not of our tools", concept: true,
    spot: "Somebody says what can or cannot be known: with better instruments, with enough calculation, or because somebody looks.",
    teach: [
      "There are two very different reasons for not knowing something. The first is that we have not looked closely enough. How many grains of sand are in this bucket? There is a number, and with patience you could find it. The second is that there is nothing to find. What is the pitch of a single clap? Nobody knows, and no patience will help, because the clap has no single pitch.",
      "Place and momentum of an electron are of the second kind. The electron's amplitude is a wave. A short wave has no exact wavelength, a long one has no exact place. So a particle with both values sharp cannot be made at all. That is the whole rule. It does not forbid knowing one of them exactly.",
      "The same goes for chance. A throw of dice is hard to predict because we know the start too badly. That is the first kind. When an atom will decay, or where the next electron lands, is of the second kind: the same start can end in different ways, and only the chances are fixed.",
      "But do not think that before 1925 people could see into the future. Small errors grow with every bounce, so the old clockwork was never of much use for that either.",
    ],
    see: {
      demo: { plot: "chaos" },
      guess: "This rule has no chance in it. Start with a difference in the 4th decimal place and note the day on which the two curves part. How much later will they part with a difference a hundred times smaller, in the 6th place? A hundred times later?",
      saw: "They part on day 18, and with the 100 times better start on day 25, only a week later. In the 9th place it is day 35. Better measuring buys a few days at a time and never the whole future. That is ignorance of the first kind, and quantum mechanics has nothing to do with it.",
    },
    plan: [
      "Ask: is there a sharp value that we do not know, or is there none?",
      "Name exactly what the rule forbids: place and momentum of the same thing, both sharp, at the same time.",
      "For predictions, ask how fast a small error at the start would grow.",
      "Replace every person in the story by a machine that nobody reads. Does anything change?",
    ],
    say: {
      ask: "Your friend says: \"The uncertainty principle only means that we disturb the electron when we look at it.\" What do you answer?",
      points: ["Looking does disturb it, that part is true", "But the limit is there even when nobody looks", "The amplitude is a wave, and a short wave has no exact wavelength", "So an electron with both values sharp does not exist, and there is nothing to find"],
      model: "Looking does disturb it, but the limit is there even when nobody looks. The electron is described by a wave. If the wave is short, so that I know where the electron is, it has no exact wavelength, and the wavelength tells its momentum. So the electron does not have both values and hide them from me. No instrument could read off something that is not there.",
    },
    step: "What follows, and what does not",
    before: { lesson: "quantum-behavior", what: "what happens at two slits, and why quantum mechanics gives only chances" },
    make: fromCases({
      1: [
        (r) => {
          const [tool, thing] = r.pick([["microscope", "an electron"], ["camera", "an electron"], ["laser instrument", "a single atom"], ["detector", "a proton"], ["scanner", "a neutron"]] as const);
          return {
            question: `A company advertises a new ${tool}. It is so fine, they say, that it shows the exact place and the exact momentum of ${thing} at the same moment. What do you say?`,
            right: ["It cannot work, however fine it is", `There is no ${thing.split(" ").at(-1)} that has both values sharp. Its amplitude is a wave, and a wave with an exact place has no exact wavelength.`],
            wrong: [["Today's tools cannot do it, but one day they will", "The limit does not come from the tools. There is nothing sharp for them to find.", "clumsy-tools"], ["It cannot work, for not even one of the two can be known exactly", "One of them alone can be as sharp as you like. Only both at once are impossible.", "wrong-limit"]],
            solution: ["Ask whether there is something to be found. A sharp place means a very short wave.", "A very short wave has no single wavelength, so no single momentum, for p = h/λ.", "So nothing in the world has both values sharp, and no instrument can show them."],
            sense: "It is like an advertisement for a clock that shows the exact pitch of a single clap.",
            because: "If one such instrument worked, you could use it to find out which slit an electron takes and still have the stripes, and all of quantum mechanics would contradict itself.",
          };
        },
        (r) => {
          const [kind, a, b] = r.pick([["radium atoms", "after 2 minutes", "after 3,000 years"], ["uranium atoms", "tomorrow", "in a billion years"], ["carbon-14 atoms", "after an hour", "after 9,000 years"], ["cobalt-60 atoms", "within a second", "after 11 years"]] as const);
          return {
            question: `Two ${kind} are exactly alike. One decays ${a}, the other ${b}. How does quantum mechanics explain the difference?`,
            right: ["There is no difference beforehand. The same start can end at different times", "What is fixed is the chance to decay in each second, and that is the same for both."],
            wrong: [["One of them was different inside, and better instruments would show it", "People have looked hard for such hidden differences and found none. The atoms are alike, and still they end differently.", "clumsy-tools"], ["It does not explain anything, because it cannot say anything about such atoms", "It says a lot. How many out of a million decay in a year can be predicted very well.", "wrong-limit"]],
            solution: ["For a thing of daily life a different end has a reason in a different start.", "Here the start was the same. The rules give only a chance for each second.", "So one goes early and one goes late, just as with two people who throw dice until a six comes."],
            sense: "The age of old wood is found this way: nobody knows which atom will go, but the share that is left after so many years is very reliable.",
            because: "Atoms that have already waited for a thousand years are no more likely to go soon than fresh ones, and that shows that nothing inside them is counting down.",
          };
        },
        (r) => {
          const [where, mark] = r.pick([["A meteor falls into the sea of an empty planet", "waves run out from the place, and the ground below is hit"], ["Lightning strikes a dune in an empty desert", "it leaves a tube of melted sand"], ["A cosmic ray flies through a piece of rock deep in a mountain", "it leaves a tiny track in the crystal"], ["A tree falls in a forest far from every village", "the ground is dented and the air shakes"], ["At night a counter in a locked laboratory is hit by an electron", "the number on its display goes up by one"]] as const);
          return {
            question: `${where}. Nobody sees it, and nobody ever will. Does quantum mechanics say that it did not really happen?`,
            right: ["No. It leaves marks, whether or not anybody looks", `Here ${mark}. The world has ended up different, and that is what counts.`],
            wrong: [["Yes, nothing is real until somebody watches", "No person is needed. What counts is whether anything in the world records it.", "someone-must-look"], ["It happens only when somebody finds the marks later", "The marks are there from the first moment. Finding them changes what you know, not what happened.", "someone-must-look"]],
            solution: ["Ask what would be different in the world afterwards.", `Here ${mark}. That is a record, and nobody had to make it on purpose.`, "Quantum mechanics speaks of records in things, never of minds."],
            sense: "The Earth is full of marks older than any eye, and we can still read them.",
            because: "If people were needed, then atoms, stars and planets could not have formed before there were any people, and we would not be here to ask.",
          };
        },
        (r) => {
          const wave = r.pick(["a wave train with only two crests", "a single short pulse", "a bunch of waves with three crests"]), who = r.pick(PEOPLE);
          return {
            question: `${who} tries to measure the exact wavelength of ${wave}, and gets a slightly different number each time. What is the reason?`,
            right: ["So short a wave has no exact wavelength", "A wavelength is something that repeats, and here hardly anything repeats."],
            wrong: [[`The ruler that ${who} uses is too coarse`, "A finer ruler gives more decimals, but it cannot find a number that the wave does not have.", "clumsy-tools"], ["No wavelength can ever be measured exactly", "For a long train it can be done very exactly, by counting many crests. It is the shortness that spoils it.", "wrong-limit"]],
            solution: ["The wavelength is the distance after which everything repeats.", `In ${wave} the crests are not alike: the wave is already dying away at both ends.`, "So there is a range of wavelengths in it, and each way of measuring picks out another one."],
            sense: "With 1,000 crests in a row the same person would get the same answer to one part in a thousand.",
            because: "You can build such a short wave by adding up long waves, and you always need many different wavelengths for it, never only one.",
          };
        },
        (r) => {
          const [game, thing] = r.pick([["a lottery drum with 49 tumbling balls", "drawing"], ["a pinball machine", "ball"], ["a coin that spins high in the air", "toss"], ["dice shaken in a cup", "throw"]] as const);
          return {
            question: `Think of ${game}. In 1890 nobody knew of quantum mechanics, and people held that Newton's laws fix everything. Could they work out the next ${thing} beforehand?`,
            right: ["No, because small errors at the start grow quickly", "They grow with every bounce or turn. Fixed by the laws is one thing. To use that, you would have to know the start far better than anyone can."],
            wrong: [["Yes, in those days everything could be predicted", "Then every lottery would have been ruined. The laws were known, but the start never was, not well enough.", "clockwork"], ["Yes, if they had calculated long enough", "Longer calculating does not help when the start is not known well enough. The error comes in at the beginning.", "clockwork"]],
            solution: ["The old laws do say that the start fixes the end.", "But at each bounce a small error becomes larger, by some factor.", "After a few bounces the smallest unknown at the start decides the result. So nobody could work it out, long before quantum mechanics."],
            sense: "Games of chance are thousands of years old, and they never needed quantum mechanics.",
            because: "Two drawings that begin as equally as people can manage come out differently every time, so knowing the start as well as people can is not enough.",
          };
        },
      ],
      2: [
        (r) => {
          const thing = r.pick(["an electron", "a neutron", "an atom", "a proton"]);
          return {
            question: `Which of these does the uncertainty principle forbid for ${thing}?`,
            right: ["Making its place and its momentum sharp at once", "That is the whole rule. A wave cannot be short and have one exact wavelength."],
            wrong: [["Finding out where it is, as exactly as you like", "That is allowed. Only its momentum is then spread out widely.", "wrong-limit"], ["Giving it a momentum as exact as you like", "That is allowed too. Its wave is then very long, so it could be found almost anywhere along it.", "wrong-limit"]],
            solution: ["The rule is about a product: Δx Δp ≥ ħ/2.", "Δx alone may be as small as you like. Then Δp has to be large, and the other way around.", "What cannot be is both small at once."],
            sense: "The slit in the lesson fixes the place well and lets the momentum spread. A long wave train does the opposite.",
            because: "For any small Δx you choose, there is a wave that has it, so a rule against small Δx alone would be wrong. For both small, no wave can be drawn.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), light = r.pick(["light with a very long wavelength", "soft photons that hardly push", "radio waves, the gentlest light there is,"]);
          return {
            question: `${who} says: "The trouble is only that light kicks the electron. So I use ${light.replace(/,$/, "")}, and then I can know place and momentum both exactly." Why does that fail?`,
            right: ["The limit is in the electron's own wave, not in the kick", `The kick is one way in which the limit shows itself. With ${light.replace(/,$/, "")} you see the place only as a wide blur, and that is again the same limit.`],
            wrong: [["It does not fail. With light gentle enough both could be known", "Gentle light has long waves, and long waves show the place only as a wide blur. Nature gives nothing away.", "clumsy-tools"], ["Because light of any kind destroys the electron", "The electron is still there and as good as new. Only its momentum has changed a little.", "wrong-limit"]],
            solution: ["A photon that kicks weakly has little momentum, so its wave is long.", "A long wave cannot show a small place. What you win for the momentum you lose for the place.", "And a slit shows the same limit without any light. So the reason lies deeper: a short wave has no exact wavelength."],
            sense: "This is why no trick with the light has ever helped, in a hundred years of trying.",
            because: "Electrons that nobody shines on, going through a narrow slit in the dark, fan out exactly as the rule demands.",
          };
        },
        (r) => {
          const [ball, m] = r.pick([["football", "0.4 kg"], ["tennis ball", "0.06 kg"], ["marble", "5 gram"], ["golf ball", "0.05 kg"]] as const);
          return {
            question: `Nobody has ever noticed the uncertainty principle on a ${m} ${ball}. Why not?`,
            right: ["It holds there too, but the limit is far too small", "The product of the two spreads must be at least 5 × 10⁻³⁵ joule seconds. For a ball both can be tiny beyond all measuring and still obey."],
            wrong: [["It holds only for electrons and other small particles", "It holds for everything. The rule has no size in it, only ħ, and ħ is tiny.", "wrong-limit"], [`Because a ${ball} is not made ready by an instrument`, "Instruments have nothing to do with it. The rule is about the wave of the thing itself.", "clumsy-tools"]],
            solution: ["The rule Δx Δp ≥ ħ/2 does not ask what kind of thing it is.", `Let the ${ball} be known to within one atom's width, 10⁻¹⁰ m. Then Δp must be at least 5 × 10⁻²⁵ kg·m/s.`, `Divide by the mass, and the speed is unsure by about 10⁻²² m/s or less. Nobody could ever measure that.`],
            sense: "At such a speed it would take billions of years to move by the width of a hair.",
            because: "If large things were free from the rule, you could use a large thing to measure an electron's kick, and the rule would break down for electrons as well.",
          };
        },
        (r) => {
          const [lump, few] = r.pick([["a gram of radium", "within the next hour"], ["a gram of uranium", "within the next day"], ["a gram of cobalt-60", "within the next minute"]] as const);
          return {
            question: `What can quantum mechanics say about the atoms in ${lump}?`,
            right: [`About how many will decay ${few}, but not which ones`, "The number is known very closely, and the names not at all. Chances for one atom and near certainty for very many are no contradiction."],
            wrong: [["Nothing certain at all, since it deals only in chances", "Chances over huge numbers give very steady results. In a gram there are more than 10²¹ atoms.", "wrong-limit"], ["Which ones will decay, if only their state is measured well enough", "They are all in the same state. There is no difference that a measurement could find.", "clumsy-tools"]],
            solution: ["For each atom the rules give a chance to decay in a given time, and nothing more.", "But the lump has an enormous number of atoms, and over so many the share that decays hardly varies.", "So the number is known very well, and the names of the atoms are not known at all."],
            sense: "An insurance company does the same. It does not know who will have an accident, and it knows rather well how many.",
            because: "Count the clicks beside such a lump in two hours that follow each other: the two totals agree closely, though every single click comes at a random moment.",
          };
        },
        (r) => {
          const [what, step, grow] = r.pick([["the bounces of a ball on a pinball table", "bounce", 10], ["the paths of air molecules", "bounce", 10], ["the weather on a planet", "day", 2], ["a rule like the one in the graph of the lesson", "step", 2]] as const), k = grow === 10 ? r.pick([10, 100, 1000]) : r.pick([2, 4, 8]), more = Math.round(Math.log(k) / Math.log(grow));
          return {
            question: `In ${what}, an error at the start becomes about ${grow} times larger with every ${step}. You manage to measure the start ${num(k)} times better. How much longer can you predict?`,
            right: [`About ${more} ${step}${more === 1 ? "" : "s"} longer`, `After ${more} ${step}${more === 1 ? "" : "s"} your better start has grown just as bad as the old one was.`],
            wrong: [[`${num(k)} times as long`, `Better measuring does not stretch the time by a factor. Each ${step} eats up a factor of ${grow}, and ${num(k)} is used up quickly.`, "clockwork"], ["As long as you like, now that the start is so well known", "However small the error is, it goes on growing by a factor each time. It only takes a little longer.", "clockwork"]],
            solution: [`The error grows by a factor of ${grow} with each ${step}.`, `Being ${num(k)} times better at the start means being behind by a factor of ${num(k)}.`, `${more === 1 ? `One ${step} is enough` : `It takes ${more} ${step}s`} to make that up, because ${more === 1 ? `the factor is ${grow}` : `${Array(more).fill(grow).join(" × ")} = ${num(k)}`}. That is all you win.`],
            sense: "This is why weather forecasts have gained only about a day in every ten years, in spite of far better satellites and computers.",
            because: "Follow the error backward in time from the moment when the forecast fails, and each earlier step needs it smaller by the same factor.",
          };
        },
      ],
      3: [
        (r) => {
          const thing = r.pick(["An electron", "A neutron", "A helium atom"]), far = r.pick([5, 10, 20, 50]), noun = thing.split(" ").slice(1).join(" ");
          return {
            question: `${thing} passes a tiny slit and later hits a plate ${far} m away. From the two marks and the time in between you work out the momentum it had on the way, very exactly. And at the slit you knew its place very exactly. Does that break the uncertainty principle?`,
            right: ["No, because it only tells about the past", "It does not let you say where the next one will go. What is forbidden is a particle made ready with both values sharp, so that you could predict from them. After the plate it is stopped, and nothing can be predicted from that momentum."],
            wrong: [["Yes, for both values were known at once", "They were worked out afterwards. At the slit nobody could have said to which spot on the plate it would go.", "wrong-limit"], ["No, because marks can never be measured that well", "They can. With a large distance the momentum in between comes out as sharp as you please. That is not where the rule comes in.", "clumsy-tools"]],
            solution: ["Check what is really claimed. The two marks give a momentum for the time in between, looking back.", "The rule speaks of looking forward: no particle can be made ready so that both its place and its momentum are sharp.", `Behind the slit the next ${noun} will land somewhere else, and nobody can say where. So the rule is safe.`],
            sense: "It is a story about the past. Useful for a report, useless for a prediction.",
            because: "Send a thousand of them through the same slit and work out each one's sideways momentum in this way: the numbers are spread out by just about h over the width of the slit.",
          };
        },
        (r) => {
          const game = r.pick(["a throw of dice", "a coin that is tossed", "a ball in a roulette wheel", "a card drawn from a shuffled deck"]), quantum = r.pick(["where an electron lands behind two slits", "when a radioactive atom decays", "whether a photon goes through a half mirror or bounces off"]);
          return {
            question: `Compare ${game} with ${quantum}. Both are matters of chance. What is the difference?`,
            right: ["In the first more knowledge would help, in the second it would not", "In the first we do not know the start well enough. In the second even a perfect start would give only chances, and that belongs to the rules themselves."],
            wrong: [["There is none. In both there are hidden details that we do not know", "For the first that is right. For the second the hidden details have been looked for, and tests speak against any that travel along with the particle.", "clumsy-tools"], ["There is none. Everything in the world is equally random", "A machine that tosses a coin in exactly the same way gets the same side almost every time. Nobody can build such a machine for the second case.", "wrong-limit"]],
            solution: [`Ask what would happen if the start were exactly the same twice.`, `For ${game} the end would be the same too. The chance comes from the start we do not know.`, "For the second case the end can still be different. The same start fixes only the chances."],
            sense: "This is really the new thing that quantum mechanics brought. Being unable to predict in practice is much older.",
            because: "Improve the start again and again. In the first case the results come closer and closer together, in the second they keep on scattering just as widely as before.",
          };
        },
        (r) => {
          const [what, how] = r.pick([["A helium atom", "a small trap"], ["A sodium atom", "a trap made of light"], ["A hydrogen atom", "the gap between two crystal layers"], ["An electron", "a tiny speck of crystal"]] as const);
          return {
            question: `${what} is held in ${how} and cooled as far as nature allows. Will it end up lying perfectly still at one exact place?`,
            right: ["No. Then its place and its momentum would both be sharp", "Even at the lowest energy some motion is left, because the wave has to fit into the space it has."],
            wrong: [["Yes, at the lowest temperature all motion stops", "For a little ball that would be right. A wave cannot lie still at a point. That would need a momentum of exactly zero and a place that is exact as well.", "little-balls"], ["Yes in principle, only our refrigerators are not good enough", "Cooling does reach the lowest state for atoms in traps. The rest of the motion is still there.", "clumsy-tools"]],
            solution: ["Lying still means a momentum of exactly zero. Lying at one place means a place that is exact.", "Both together are what the uncertainty principle forbids.", "So it keeps moving a little. It cannot give this energy away, because there is no lower state to go to."],
            sense: "Helium shows it to the eye. Unless you press it hard, it stays liquid down to the lowest temperatures, because its light atoms never come to rest.",
            because: "Shrink the space it moves in, and the energy that is left goes up, though it is as cold as before. Something that lay still would not care about the walls.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), idea = r.pick(["the amplitude", "the turning arrow of an electron's wave", "the wave φ"]);
          return {
            question: `${who} says: "Nobody can measure ${idea} directly. A good theory should speak only about what we can measure, so quantum mechanics is a bad theory." What is the best answer?`,
            right: ["A theory may use it if what it predicts can be tested", "Out of the amplitudes come chances, energies and colors, and all of these can be checked."],
            wrong: [[`That is right, and ${idea} should be thrown out`, "Without it nobody could work out where the stripes are. What we learned is smaller: something that cannot be measured does not have to be kept.", "wrong-limit"], ["It becomes real as soon as a person looks at it", "Nobody ever sees it, whether they look or not. What can be seen is what follows from it.", "someone-must-look"]],
            solution: ["Look at what the theory gives you in the end: chances, energies, colors.", "These are measured, and they agree with the predictions to many digits.", `So ${idea} has earned its place as a tool, even if nobody can point at it.`, "It works the other way too. An exact place together with an exact momentum was an idea that could be dropped, because nothing we can measure needs it."],
            sense: "Nobody has ever seen a gravitational field either, only the things that fall in it.",
            because: "Try to state the rule for the two slits without amplitudes: the numbers of the single slits do not add up, and nothing else tells you what to do.",
          };
        },
        (r) => {
          const place = r.pick([15, 20, 25, 30]), extra = r.pick([5, 10, 15]), better = place + extra;
          return {
            question: `Each bounce of an air molecule makes an error in its direction about 10 times larger. If you know the start to the ${place}th decimal place, you know nothing after about ${place} bounces. A demon knows it to the ${better}th place. When is the demon lost?`,
            right: [`After about ${better} bounces, only ${extra} more`, `Each bounce eats one decimal place. ${extra} more places last for ${extra} more bounces.`],
            wrong: [["Never, for all practical purposes", `Even the ${better}th decimal place is reached after ${better} bounces, and in air that takes a few billionths of a second.`, "clockwork"], [`After about 10${extra === 5 ? "⁵" : extra === 10 ? "¹⁰" : "¹⁵"} times as many bounces`, "The start is better by that factor, but the time is not. The error grows by a factor with each bounce, so it catches up fast.", "clockwork"]],
            solution: ["One bounce makes the error 10 times larger, so the unsure digit moves up by one decimal place.", `From the ${better}th place it needs about ${better} bounces to reach the first place, and then the direction is unknown.`, `So the demon wins ${extra} bounces, a billionth of a second or two.`],
            sense: "A molecule in air bounces several billion times in a second. The clockwork of the old laws was real on paper only.",
            because: "Write the error as a decimal number and multiply by 10 again and again: the zeros behind the point are used up one by one, and there are only so many of them.",
          };
        },
        (r) => {
          const box = r.pick(["a molecule 1 nm long", "a speck of crystal 5 nm wide", "a thin layer 2 nm thick"]), who = r.pick(PEOPLE);
          return {
            question: `An electron is locked into ${box}. ${who} says: "It does have one exact momentum at each moment. We only cannot find it out." What is wrong with that?`,
            right: ["So short a wave has no single momentum to find", "The rule p = h/λ needs one λ. A wave this short is a mixture of many wavelengths."],
            wrong: [["Nothing is wrong, a better instrument would show it", "An instrument reads off what is there. A mixture of many wavelengths does not hide one true one.", "clumsy-tools"], ["It has no momentum at all, not even roughly", "It has a spread of momenta, and the size of that spread can be worked out: about ħ over the width of the space.", "wrong-limit"]],
            solution: ["The momentum is tied to the wavelength: p = h/λ.", "In so small a space only a short bunch of waves fits, and such a bunch is made of many wavelengths together.", "So there is a spread of momenta, about ħ divided by the width. Its size is well known, but there is no one value in it that is the true one."],
            sense: "Take a chord on a piano. Asking for its one true note is a mistake in the question, not a gap in what we know.",
            because: "If each electron had one exact momentum, it would come with one long regular wave, and that wave would stick out far beyond the walls that hold it.",
          };
        },
      ],
    }),
  },
  {
    id: "crystal-layers", name: "Layers in step",
    spot: "Waves, X-rays, electrons or neutrons, fall on a crystal, and an angle, a distance between layers or a wavelength is asked. Or something gets through because no angle works for it.",
    teach: [
      "Imagine a row of people who clap one after the other, and you want to hear one loud clap. That works only if the sounds reach you all together, or late by whole claps. The layers of a crystal are such a row. Each one throws back a little of the wave, and only where all these little waves arrive in step is there a strong beam.",
      "So how late is the second layer? Its wave has to go down to it and come up again. Each of these two ways is longer by d sin θ. Together that is 2 d sin θ, and it must be a whole number of wavelengths: 2 d sin θ = n λ.",
      "Read the rule as a measuring stick. A long wave needs a large angle, for only then is the extra way long enough. The longest extra way there is, for a beam that comes straight down, is 2 d. A wave longer than 2 d cannot be reflected at any angle. The crystal lets it through.",
      "The angle θ is the one between the beam and the layers. When the beam bounces off, it has been turned by twice that.",
    ],
    see: {
      demo: { plot: "bragg" },
      guess: "Set the wavelength equal to the distance between the layers and read off the first strong beam. Will it move to a larger or a smaller angle when you make the waves longer? And what will happen above 2 times the distance? Guess, then go there slowly.",
      saw: "At 1 it is at 30°, at 1.2 at 36.9°, and at 2 it has climbed to 90°. At 2.05 the readout says: no angle. A few layers still give some light near 90°, for they do not cancel well. Take 20 layers and go on to 2.2, and it is gone. Only the wave that skims along at 0° is left. With shorter waves, such as 0.5, the first beam sits at 14.5° and there are four of them.",
    },
    plan: [
      "Sketch the layers and mark θ between the beam and the layers. If you are given how far the beam turned, take half of it.",
      "Write 2 d sin θ = n λ. The 2 stands for the way in and the way out, n for the order.",
      "Put in what you know, with both lengths in the same unit.",
      "Solve for what is asked. A sin θ above 1 means: no such beam.",
      "Check: longer waves need larger angles.",
    ],
    say: {
      ask: "Why can you find out the distance between atoms with X-rays, but not with the light of a lamp?",
      points: ["The extra way between two layers is at most 2 d", "It must be a whole number of wavelengths for a strong beam", "Light waves are more than a thousand times longer than d", "X-rays have waves about as long as d, so there are angles that work"],
      model: "To get a strong beam, the wave from the next layer must come later by a whole wavelength. But the extra way it can have is at most twice the distance between the layers, well under a nanometer. The waves of visible light are about 500 nanometers long, so they can never be a whole wave behind. X-rays are about as long as the layers are far apart, so for them there is an angle that fits.",
    },
    step: "Crystals as measuring sticks",
    before: { lesson: "interference", what: "when two waves arrive in step and when they cancel" },
    make: (r, level): Made | null => {
      const CRYSTALS = [["table salt", 0.282], ["silicon", 0.314], ["graphite", 0.335], ["nickel", 0.203], ["copper", 0.209], ["gold", 0.236], ["aluminum", 0.234], ["iron", 0.203], ["calcite", 0.304], ["diamond", 0.206]] as const;
      const SINES = { 10: 0.174, 12: 0.208, 15: 0.259, 18: 0.309, 20: 0.342, 25: 0.423, 30: 0.5, 35: 0.574, 40: 0.643, 45: 0.707, 50: 0.766, 60: 0.866 } as const, ANGLES = [10, 12, 15, 18, 20, 25, 30, 35, 40, 45, 50, 60] as const;
      const rad = Math.PI / 180, crystal = r.pick(CRYSTALS), [stuff, d] = crystal;
      const show = (x: number) => num(round(x, 3)), fine = (x: number) => num(round(x, 4), 4);
      /** Crystals that swallow hardly any neutrons, with their widest layers. */
      const FILTERS = [["graphite", 0.335], ["beryllium", 0.198], ["silicon", 0.314], ["aluminum", 0.234], ["iron", 0.203], ["diamond", 0.206], ["lead", 0.286]] as const;
      /** The extra way by way of an atom in the next layer, wherever along that layer it sits, from the directions of the two beams. */
      const extra = (angle: number, gap: number, along = 0.137) => { const c = Math.cos(angle * rad), s = Math.sin(angle * rad), inward = along * c + gap * s, outward = along * c - gap * s; return inward - outward; };
      const cosine = (angle: number) => Math.cos(angle * rad);
      if (level === 1) {
        const angle = r.pick(ANGLES), sine = SINES[angle], wave = 2 * d * sine, given = round(wave, 3);
        if (r.chance(0.5)) return {
          question: `The layers in ${stuff} are ${d} nm apart. X-rays fall on them, and the first strong reflection comes at ${angle}° to the layers. How long are the waves, in nm? (sin ${angle}° = ${sine})`,
          right: { value: wave, why: `The first strong beam has n = 1, so λ = 2 d sin θ = 2 × ${d} × ${sine} = ${show(wave)} nm.` },
          wrong: [
            { value: wave / 2, why: "You counted the extra way only once. The wave goes down to the next layer and up again.", mistake: "one-part-only", work: [`${d} × ${sine} = ${show(wave / 2)} nm`] },
            { value: 2 * d * cosine(angle), why: "You counted the angle from the upright line. Here it is given to the layers, so take the sine.", mistake: "other-angle", work: [`2 × ${d} × cos ${angle}° = ${show(2 * d * cosine(angle))} nm`] },
            { value: 2 * d, why: "That is the longest wave that this crystal can reflect at all, straight back. At a smaller angle the extra way is shorter.", mistake: "one-part-only", work: [`2 × ${d} = ${show(2 * d)} nm`] },
          ],
          typed: { unit: "nm", hint: "The way down to the next layer and up again is longer by 2 d sin θ. For the first strong beam that is one wavelength." },
          solution: ["The wave from the second layer goes farther by d sin θ on the way in and again on the way out.", `In the first strong beam this is just one wavelength: λ = 2 × ${d} × ${sine} = ${show(wave)} nm.`],
          sense: `It is shorter than 2 × ${d} = ${show(2 * d)} nm, as it has to be for any angle to work.`,
          proof: () => extra(angle, d),
        };
        return {
          question: `The layers in ${stuff} are ${d} nm apart. X-rays with waves of ${show(given)} nm fall on them. At what angle to the layers is the first strong reflection, in degrees? (${r.pick([[10, 20, 30, 45, 60], [12, 25, 35, 50], [15, 18, 40, 60]]).filter((a) => a !== angle).slice(0, 2).concat(angle).sort((a, b) => a - b).map((a) => `sin ${a}° = ${SINES[a as keyof typeof SINES]}`).join(", ")})`,
          right: { value: angle, why: `sin θ = λ/(2 d) = ${show(given)} / ${show(2 * d)} = ${show(given / (2 * d))}, and that is the sine of ${angle}°.` },
          wrong: [
            { value: 90 - angle, why: "That is the angle to the upright line. In Bragg's law the angle is counted from the layers.", mistake: "other-angle", work: [`90 − ${angle} = ${90 - angle}`] },
            { value: 2 * angle, why: "That is how far the beam has been turned. The angle to the layers is half of it.", mistake: "other-angle", work: [`2 × ${angle} = ${2 * angle}`] },
            ...(given / d < 0.98 ? [{ value: Math.asin(given / d) / rad, why: "You left out the 2. The extra way counts going in and coming out.", mistake: "one-part-only", work: [`sin θ = ${show(given)} / ${d} = ${show(given / d)}`] }] : []),
          ],
          typed: { unit: "°", hint: "sin θ = λ / (2 d). Then look for the angle that has this sine." },
          solution: [`For the first strong beam 2 d sin θ = λ, so sin θ = ${show(given)} / (2 × ${d}) = ${show(given / (2 * d))}.`, `From the list, this is the sine of ${angle}°.`],
          sense: `At this angle the beam is turned by ${2 * angle}° from its old direction.`,
          proof: () => solve((a) => extra(a, d) - given, 0, 90),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const beams = r.pick([2, 3, 4, 5]), wave = round((2 * d) / (beams + r.pick([0.2, 0.35, 0.5, 0.65, 0.8])), 3), most = Math.floor((2 * d) / wave);
          if (most !== beams) return null;
          return {
            question: `The layers in ${stuff} are ${d} nm apart. Waves of ${show(wave)} nm fall on them, and you turn the crystal slowly from 0° to 90°. How many strong reflections do you meet?`,
            right: { text: `${beams} reflections`, value: beams, why: `The extra way is at most 2 d = ${show(2 * d)} nm. That has room for ${beams} whole waves of ${show(wave)} nm, but not for ${beams + 1}.` },
            wrong: [
              { text: `${beams + 1} reflections`, value: beams + 1, why: `${show(2 * d)} / ${show(wave)} = ${show((2 * d) / wave)} is right. One thought is left: a wave that fits only in part does not count. The ${beams + 1}${beams + 1 === 3 ? "rd" : "th"} would need an extra way of ${show((beams + 1) * wave)} nm, and there are only ${show(2 * d)} nm.`, mistake: "stopped-early", work: [`${show(2 * d)} / ${show(wave)} = ${show((2 * d) / wave)}, rounded up`] },
              ...(Math.floor(d / wave) >= 1 && Math.floor(d / wave) !== beams ? [{ text: `${Math.floor(d / wave)} ${Math.floor(d / wave) === 1 ? "reflection" : "reflections"}`, value: Math.floor(d / wave), why: "You counted how many waves fit into d. But the extra way can be 2 d, once in and once out.", mistake: "one-part-only", work: [`${d} / ${show(wave)} = ${show(d / wave)}`] }] : []),
              ...(beams > 1 ? [{ text: "1 reflection", value: 1, why: "The first is not the only one. The layers are in step again whenever the extra way is one more whole wave.", mistake: "one-part-only", work: ["Only n = 1 was counted."] }] : []),
            ],
            solution: ["All layers are in step when the extra way 2 d sin θ is 1, 2, 3 or more whole waves.", `sin θ is at most 1, so the extra way is at most 2 × ${d} = ${show(2 * d)} nm.`, `${show(2 * d)} / ${show(wave)} = ${show((2 * d) / wave)}. So n can be ${beams === 2 ? "1 or 2" : `1 to ${beams}`}, and there are ${beams} reflections.`],
            sense: "Shorter waves have more ways to fit, so they give more beams. Waves longer than 2 d give none.",
            proof: () => { let seen = 0; for (let a = 0.01, before = 0; a <= 90; a += 0.01) { const now = Math.floor(extra(a, d) / wave); if (now > before) seen++; before = now; } return seen; },
          };
        }
        if (kind === 1) {
          const n = r.pick([2, 3]), angle = r.pick(ANGLES.filter((a) => a >= (n === 2 ? 20 : 30))), sine = SINES[angle], wave = (2 * d * sine) / n;
          return {
            question: `X-rays fall on ${stuff}, whose layers are ${d} nm apart. As you raise the angle from zero, the ${n === 2 ? "second" : "third"} strong reflection comes at ${angle}° to the layers. How long are the waves, in nm? (sin ${angle}° = ${sine})`,
            right: { value: wave, why: `In the ${n === 2 ? "second" : "third"} beam the extra way is ${n} wavelengths: λ = 2 × ${d} × ${sine} / ${n} = ${show(wave)} nm.` },
            wrong: [
              { value: wave * n, why: `That is right for the first strong beam. In this one the next layer is ${n} whole waves behind.`, mistake: "one-part-only", work: [`2 × ${d} × ${sine} = ${show(wave * n)} nm`] },
              { value: wave / 2, why: "The 2 for the way in and the way out is missing.", mistake: "one-part-only", work: [`${d} × ${sine} / ${n} = ${show(wave / 2)} nm`] },
              { value: wave * n * n, why: `You multiplied by ${n}. But ${n} waves have to fit into the extra way, so each of them is shorter.`, mistake: "went-together", work: [`2 × ${d} × ${sine} × ${n} = ${show(wave * n * n)} nm`] },
            ],
            typed: { unit: "nm", hint: `Which n belongs to the ${n === 2 ? "second" : "third"} beam? Then 2 d sin θ = n λ.` },
            solution: [`The extra way is 2 d sin θ = 2 × ${d} × ${sine} = ${fine(2 * d * sine)} nm.`, `In the ${n === 2 ? "second" : "third"} strong beam it holds ${n} whole waves.`, `So λ = ${fine(2 * d * sine)} / ${n} = ${show(wave)} nm.`],
            sense: `The first strong beam must then come at a smaller angle, where the extra way is only one wave of ${show(wave)} nm.`,
            proof: () => solve((l) => extra(angle, d) - n * l, 0.001, 3),
          };
        }
        const [block, wide] = r.pick(FILTERS), speed = 396 / (2 * wide), who = r.pick(["Neutrons of many speeds", "Neutrons of all kinds of speeds", "Slow and fast neutrons, all mixed together,"]), place = r.pick(["a long block of", "a thick filter of", "a column of"]), slow = r.chance(0.5);
        if (slow) return {
          question: `${who} from a reactor enter ${place} tiny crystals of ${block}. The widest distance between layers in them is ${wide} nm. A neutron with a speed v, in m/s, has a wavelength of 396/v nm. Only neutrons slower than a certain speed come straight through. Which speed, in m/s?`,
          right: { value: speed, why: `Waves longer than 2 d = ${show(2 * wide)} nm fit no layers. That is 396 / v = ${show(2 * wide)}, so v = ${show(speed)} m/s.` },
          wrong: [
            { value: speed * 2, why: "You took d instead of 2 d. The wave goes down to the next layer and up again.", mistake: "one-part-only", work: [`396 / ${wide} = ${show(speed * 2)} m/s`] },
            { value: 396 * 2 * wide, why: "You multiplied. But a longer wave belongs to a slower neutron, so divide.", mistake: "went-together", work: [`396 × ${show(2 * wide)} = ${show(396 * 2 * wide)} m/s`] },
            { value: 2200, why: "That is the usual speed of neutrons at room temperature. The block does not slow them to that. It only throws out those whose waves fit its layers.", mistake: "little-balls" },
          ],
          typed: { unit: "m/s", hint: "Which wavelength is too long for every angle? And how fast is a neutron with that wavelength?" },
          solution: ["The tiny crystals point every way, so a neutron finds the right angle somewhere, if there is one, and is thrown aside.", `There is no angle for waves longer than 2 d = ${show(2 * wide)} nm, for the extra way can never be longer than that.`, `396 / v = ${show(2 * wide)} gives v = ${show(speed)} m/s. Slower neutrons have longer waves and go straight on.`],
          sense: "Neutrons at room temperature fly at about 2,200 m/s, so those that come through are the few very slow ones.",
          proof: () => PLANCK / (1.675e-27 * solve((l) => extra(89.999, wide) - l, 0, 20) * 1e-9),
        };
        const turn = r.pick([20, 24, 30, 36, 40, 50, 60, 70, 80, 90, 100, 120] as const), half = (turn / 2) as keyof typeof SINES, sine = SINES[half], wave = 2 * d * sine;
        return {
          question: `A beam of X-rays falls on ${stuff}, whose layers are ${d} nm apart. Behind the crystal a strong beam of the first order comes out, turned by ${turn}° away from the old direction. How long are the waves, in nm? (sin ${half}° = ${sine}${turn < 90 ? `, sin ${turn}° = ${show(Math.sin(turn * rad))}` : ""})`,
          right: { value: wave, why: `The beam comes in at θ and goes out at θ, so it is turned by 2 θ. Here θ = ${half}°, and λ = 2 × ${d} × ${sine} = ${show(wave)} nm.` },
          wrong: [
            { value: 2 * d * Math.sin(turn * rad), why: `You put the whole turn of ${turn}° into the rule. The angle to the layers is half of that.`, mistake: "other-angle", work: [`2 × ${d} × sin ${turn}° = ${show(2 * d * Math.sin(turn * rad))} nm`] },
            { value: wave / 2, why: "The 2 in front is missing: once in, once out.", mistake: "one-part-only", work: [`${d} × ${sine} = ${show(wave / 2)} nm`] },
            { value: 2 * d * cosine(turn / 2), why: "You counted from the upright line. The angle in the rule is the one to the layers.", mistake: "other-angle", work: [`2 × ${d} × cos ${half}° = ${show(2 * d * cosine(turn / 2))} nm`] },
          ],
          typed: { unit: "nm", hint: "Sketch it. The beam comes in at θ to the layers and leaves at θ on the other side. How far has it been turned?" },
          solution: ["The beam comes down at the angle θ to the layers and goes up at the same angle. So in all it is turned by 2 θ.", `${turn}° / 2 = ${half}°, and that is θ.`, `First order means one wavelength: λ = 2 d sin θ = 2 × ${d} × ${sine} = ${show(wave)} nm.`],
          sense: `The longest wave that could be reflected is ${show(2 * d)} nm, and it would come straight back, turned by 180°.`,
          proof: () => { const a = 0.4, o = a + turn * rad, into = [Math.cos(a), Math.sin(a)], out = [Math.cos(o), Math.sin(o)], change = [out[0] - into[0], out[1] - into[1]]; return d * Math.hypot(change[0], change[1]); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const angle = r.pick(ANGLES), sine = SINES[angle], wave = 2 * d * sine, V = 1.5 / (wave * wave);
        if (V < 25 || V > 900) return null;
        return {
          question: `Electrons are pushed by a voltage and sent at a crystal of ${stuff}, with layers ${d} nm apart. You raise the voltage until the first strong beam comes off at ${angle}° to the layers. Which voltage is it? (sin ${angle}° = ${sine}. Electrons pushed by 150 volts have waves of 0.1 nm.)`,
          right: { value: V, why: `λ = 2 d sin θ = ${fine(wave)} nm. That is ${fine(wave / 0.1)} times 0.1 nm, and the voltage goes with 1/λ²: 150 / ${fine(wave / 0.1)}² = ${show(V)} volts.` },
          wrong: [
            { value: 15 / wave, why: "You let the voltage change as the wavelength does. The voltage gives energy, and energy goes with the square of the momentum.", mistake: "misplaced-square", work: [`150 / ${fine(wave / 0.1)} = ${show(15 / wave)} volts`] },
            { value: V * 4, why: "In Bragg's law the 2 was left out, so the wavelength came out only half as long.", mistake: "one-part-only", work: [`${d} × ${sine} = ${fine(wave / 2)} nm`, `150 / ${fine(wave / 0.2)}² = ${show(V * 4)} volts`] },
            { value: 150 * (wave / 0.1) ** 2, why: "You went the wrong way. A longer wave needs a slower electron, so a smaller voltage.", mistake: "went-together", work: [`150 × ${fine(wave / 0.1)}² = ${show(150 * (wave / 0.1) ** 2)} volts`] },
          ],
          typed: { unit: "volts", hint: "First the wavelength from the crystal. Then compare it with 0.1 nm at 150 volts, and remember the square." },
          solution: [`The crystal tells the wavelength: λ = 2 × ${d} × ${sine} = ${fine(wave)} nm.`, `Compare it with 0.1 nm at 150 volts. The wave is ${fine(wave / 0.1)} times as long, so the momentum is 1/${fine(wave / 0.1)} of that.`, `Energy goes with the square of the momentum: 150 / ${fine(wave / 0.1)}² = 150 / ${fine((wave / 0.1) ** 2)} = ${show(V)}.`, `So the voltage is about ${show(V)} volts.`],
          sense: "In 1927 Davisson and Germer used 54 volts on nickel. Tens or hundreds of volts are just right for the spaces between atoms. (A real crystal pulls the electrons in and makes them a little faster, so a few volts less are enough.)",
          proof: () => solve((v) => PLANCK / (ELECTRON * pushed(v, ELECTRON)) - extra(angle, d) * 1e-9, 3, 5000),
        };
      }
      if (kind === 1) {
        const angle = r.pick(ANGLES), sine = SINES[angle], wave = 2 * d * sine, v = 396 / wave;
        if (v > 12000) return null;
        return {
          question: `A crystal of ${stuff}, with layers ${d} nm apart, stands in a beam of neutrons of many speeds. It is tilted so that the beam meets the layers at ${angle}°. Which speed do the neutrons of the strong beam have, in m/s, if it is the first order? (sin ${angle}° = ${sine}. A neutron with a speed v has a wavelength of 396/v nm, with v in m/s.)`,
          right: { value: v, why: `The crystal picks out λ = 2 × ${d} × ${sine} = ${fine(wave)} nm, and those neutrons fly at 396 / ${fine(wave)} = ${show(v)} m/s.` },
          wrong: [
            { value: 2 * v, why: "The 2 in Bragg's law is missing, so the wavelength came out too short and the speed too high.", mistake: "one-part-only", work: [`${d} × ${sine} = ${fine(wave / 2)} nm`, `396 / ${fine(wave / 2)} = ${show(2 * v)} m/s`] },
            { value: 396 / (2 * d * cosine(angle)), why: "You counted the angle from the upright line. It is the angle to the layers that counts.", mistake: "other-angle", work: [`2 × ${d} × cos ${angle}° = ${fine(2 * d * cosine(angle))} nm`, `396 / ${fine(2 * d * cosine(angle))} = ${show(396 / (2 * d * cosine(angle)))} m/s`] },
            { value: 396 * wave, why: "You multiplied. A longer wave belongs to a slower neutron.", mistake: "went-together", work: [`396 × ${fine(wave)} = ${show(396 * wave)} m/s`] },
          ],
          typed: { unit: "m/s", hint: "Two steps: which wavelength fits these layers at this angle? Which neutrons have it?" },
          solution: ["At this angle only one wavelength in the first order keeps all layers in step.", `λ = 2 d sin θ = 2 × ${d} × ${sine} = ${fine(wave)} nm.`, `λ = 396 / v, so v = 396 / ${fine(wave)} = ${show(v)} m/s.`],
          sense: "This is how neutrons of one speed are picked out of a mixed beam. Tilt the crystal, and you choose another speed.",
          proof: () => { const l = extra(angle, d) * 1e-9; return solve((s) => 1.675e-27 * s * l - PLANCK, 0, 1e5); },
        };
      }
      const [first, second] = r.some(ANGLES, 2), s1 = SINES[first], s2 = SINES[second], wave = 2 * d * s1, d2 = wave / (2 * s2), sample = r.pick(["a new medicine", "a protein", "a mineral that nobody knows", "a new magnet", "an old paint", "a meteorite"]);
      if (d2 < 0.13 || d2 > 1.4 || Math.abs(d2 / d - 1) < 0.1) return null;
      return {
        question: `With some X-rays ${stuff}, whose layers are ${d} nm apart, gives its first strong beam at ${first}° to the layers. The same X-rays then fall on a crystal of ${sample}. There the first strong beam comes at ${second}° to the layers. How far apart are the layers in it, in nm? (sin ${first}° = ${s1}, sin ${second}° = ${s2})`,
        right: { value: d2, why: `The wavelength is the same for both, so d sin θ is the same: ${d} × ${s1} / ${s2} = ${show(d2)} nm.` },
        wrong: [
          { value: (d * s2) / s1, why: `You let the distance grow with the angle. But d sin θ is fixed here, so the ${second > first ? "larger" : "smaller"} angle belongs to layers that are ${second > first ? "closer together" : "farther apart"}.`, mistake: "went-together", work: [`${d} × ${s2} / ${s1} = ${show((d * s2) / s1)} nm`] },
          { value: (d * cosine(first)) / cosine(second), why: "You counted both angles from the upright line. In Bragg's law they are counted from the layers.", mistake: "other-angle", work: [`${d} × cos ${first}° / cos ${second}° = ${show((d * cosine(first)) / cosine(second))} nm`] },
          { value: 2 * d2, why: "You used the 2 for the first crystal and forgot it for the second. In both the wave goes in and out again.", mistake: "one-part-only", work: [`2 × ${d} × ${s1} = ${fine(wave)} nm`, `${fine(wave)} / ${s2} = ${show(2 * d2)} nm`] },
        ],
        typed: { unit: "nm", hint: "The first crystal tells you the wavelength. With it, use Bragg's law again for the second." },
        solution: [`First crystal: λ = 2 × ${d} × ${s1} = ${fine(wave)} nm.`, `Second crystal: 2 × d × ${s2} must be the same ${fine(wave)} nm.`, `So d = ${fine(wave)} / (2 × ${s2}) = ${show(d2)} nm.`],
        sense: `The beam came at a ${second > first ? "larger" : "smaller"} angle than from ${stuff}, so the layers must be ${second > first ? "closer together" : "farther apart"}. They are.`,
        proof: () => solve((gap) => extra(second, gap) - extra(first, d), 0, 10),
      };
    },
  },
  {
    id: "size-of-atoms", name: "Why atoms do not shrink",
    spot: "An electron and a nucleus: why it does not fall in, what a smaller or larger size would cost, or how large another kind of atom is.",
    teach: [
      "Think of a shop. Moving closer to the nucleus brings the electron money: the electric energy goes down, as −e²/a. But every place has a rent: to stay within a small space it needs a wide spread of momentum, and that costs energy of motion, ħ²/(2 m a²).",
      "Halve the size. The gain doubles, but the rent becomes four times as high, because of the square. At a tenth of the size the gain is ten times as large and the rent a hundred times. So very close in the rent always wins, and far out there is hardly any gain. In between is the size where the sum is lowest. The atom settles there.",
      "For hydrogen the best size is 0.053 nm. The rent is 13.6 eV, the gain 27.2 eV, and the balance is −13.6 eV. The minus means that you must pay 13.6 eV to pull the electron out.",
      "The formula a = ħ²/(m e²) tells the rest. A heavier particle pays less rent, since m stands below, so its atom is smaller. A stronger pull draws the electron in as well.",
    ],
    see: {
      demo: { plot: "atomsize" },
      guess: "At 0.053 nm the total is −13.6 eV. Guess what happens to it if you squeeze the atom to about half, 0.027 nm. Does it go down, because the electron is closer to the nucleus, or up?",
      saw: "It goes up to about −1 eV. The electric energy has doubled to −53 eV, but the energy of motion has grown from 13.6 to 52 eV, nearly four times. Go the other way, to 0.106 nm, and the total also goes up, to −10.2 eV. The bottom is in between.",
    },
    plan: [
      "Write down two energies: motion, which goes as 1/a², and pull, which goes as −1/a.",
      "Follow each one by itself when the size changes. One gets a square, the other does not.",
      "Add them, with their signs.",
      "For another kind of atom use a = ħ²/(m e²): a larger mass or a stronger pull makes it smaller.",
    ],
    say: {
      ask: "The nucleus pulls the electron. Why doesn't it fall in?",
      points: ["Close to the nucleus the electron would be in a very small space", "A small space means a wide spread of momentum", "That costs energy of motion, and it grows with the square", "The pull gives back less than that, so a smaller atom has more energy, not less"],
      model: "If it fell in, it would be in a tiny space, and then its momentum would have to be spread out enormously. That means a huge energy of motion. The pull does give some energy back, but only twice as much for half the size, while the energy of motion becomes four times as large. So a smaller atom would cost energy, and nothing pays for it.",
    },
    step: "Why atoms have a size",
    before: { lesson: "atoms", what: "how large atoms are and what holds things together" },
    make: (r, level): Made | null => {
      /** The size with the lowest total energy, found by trying many, for a particle `mass` times as heavy as an electron and a pull `pull` times that of a proton. */
      const best = (mass: number, pull: number) => {
        const total = (a: number) => MOTION / mass / (a * a) - (PULL * pull) / a;
        let low = 1e-6, high = 1e4;
        for (let i = 0; i < 200; i++) { const x = low * (high / low) ** (1 / 3), y = low * (high / low) ** (2 / 3); if (total(x) < total(y)) high = y; else low = x; }
        const a = Math.sqrt(low * high);
        return { a, energy: total(a) };
      };
      const motion = (s: number) => GROUND / (s * s), pull = (s: number) => (-2 * GROUND) / s, cents = (x: number) => Math.round(x * 100) / 100;
      if (level === 1) {
        const k = r.pick([2, 3, 4, 5, 6, 8, 10]), tight = r.chance(0.6), s = tight ? 1 / k : k, kind = r.int(0, 2), way = tight ? "squeezed" : "stretched", who = r.pick(["A hydrogen atom", "An atom of hydrogen", "A single hydrogen atom", "A hydrogen atom in a thought experiment"]);
        if (kind === 0) return {
          question: `${who} has an energy of motion of 13.6 eV. It is ${way} to ${tight ? `1/${k} of` : `${k} times`} its size. How large is its energy of motion then, in eV?`,
          right: { value: motion(s), why: `The momentum gets ${k} times ${tight ? "larger" : "smaller"}, and the energy goes with its square: 13.6 ${tight ? "×" : "/"} ${k * k} = ${num(motion(s))} eV.` },
          wrong: [
            { value: tight ? GROUND * k : GROUND / k, why: `The momentum changes by ${k}. The energy of motion is p²/2m, so that factor has to be squared.`, mistake: "misplaced-square", work: [`13.6 ${tight ? "×" : "/"} ${k} = ${num(tight ? GROUND * k : GROUND / k)} eV`] },
            { value: tight ? GROUND / (k * k) : GROUND * k * k, why: `You went the wrong way. ${tight ? "Less" : "More"} space means ${tight ? "more" : "less"} momentum.`, mistake: "went-together", work: [`13.6 ${tight ? "/" : "×"} ${k * k} = ${num(tight ? GROUND / (k * k) : GROUND * k * k)} eV`] },
            { value: k * k, why: `${k * k} is the factor. Apply it to the 13.6 eV.`, mistake: "stopped-early", work: [`${k}² = ${k * k}`] },
          ],
          typed: { unit: "eV", hint: "First: what happens to the spread of momentum? Then: energy of motion is p²/2m." },
          solution: [`The space is ${k} times ${tight ? "smaller" : "larger"}, so the momentum is spread ${k} times ${tight ? "wider" : "less"}.`, `Energy of motion goes with the square of that: ${k}² = ${k * k}.`, `13.6 ${tight ? "×" : "/"} ${k * k} = ${num(motion(s))} eV.`],
          sense: tight ? "This is the rent for a smaller space, and it rises steeply." : "With more room the electron can be lazier.",
          proof: () => (GROUND * momentumSpread(s) ** 2) / momentumSpread(1) ** 2,
        };
        if (kind === 1) return {
          question: `${who} has an electric energy of −27.2 eV. It is ${way} to ${tight ? `1/${k} of` : `${k} times`} its size. What is its electric energy then, in eV?`,
          right: { value: pull(s), why: `The electric energy is −e²/a. When a is ${k} times ${tight ? "smaller" : "larger"}, it is −27.2 ${tight ? "×" : "/"} ${k} = ${num(pull(s))} eV.` },
          wrong: [
            { value: tight ? pull(1) * k * k : pull(1) / (k * k), why: "You used a square. It is the energy of motion that goes with 1/a². The electric energy goes with 1/a.", mistake: "misplaced-square", work: [`−27.2 ${tight ? "×" : "/"} ${k * k} = ${num(tight ? pull(1) * k * k : pull(1) / (k * k))} eV`] },
            { value: tight ? pull(1) / k : pull(1) * k, why: `You went the wrong way. ${tight ? "Closer to" : "Farther from"} the nucleus the electron is bound ${tight ? "more" : "less"} tightly by the pull.`, mistake: "went-together", work: [`−27.2 ${tight ? "/" : "×"} ${k} = ${num(tight ? pull(1) / k : pull(1) * k)} eV`] },
            { value: -pull(s), why: "The size is right, but the minus sign got lost. With a plus the nucleus would push the electron away. It pulls, so you would have to pay to get the electron out, and that is what the minus says.", mistake: "held-off", work: [`27.2 ${tight ? "×" : "/"} ${k} = ${num(-pull(s))} eV`] },
          ],
          typed: { unit: "eV", hint: "The electric energy is −e²/a. What happens to it when a changes?" },
          solution: ["The electric energy is −e²/a, with the size a once below the line, not squared.", `a is ${k} times ${tight ? "smaller" : "larger"}, so the energy is ${k} times ${tight ? "larger" : "smaller"} in size, and still below zero.`, `−27.2 ${tight ? "×" : "/"} ${k} = ${num(pull(s))} eV.`],
          sense: "The minus sign means bound. The electron would need that much energy to get away from the pull, if it had no motion.",
          // Another way: carry the electron in from far away in small steps, and add up what the pull does.
          proof: () => { let e = 0; for (let at = SIZE * s; at < SIZE * s * 1e4; at *= 1.001) e -= (PULL / (at * 1.0005) ** 2) * at * 0.001; return e; },
        };
        const total = motion(s) + pull(s), up = total > -GROUND, word = tight ? "smaller" : "larger";
        if (Math.abs(total) < 0.5) return null;
        return {
          question: `At its natural size hydrogen has a total energy of −13.6 eV. Suppose it is ${way} to ${tight ? `1/${k} of` : `${k} times`} that size. What happens to its total energy?`,
          right: { text: "It goes up, so somebody has to pay for it", value: "up", why: `The atom sits at the size with the lowest total. A ${word} one has ${num(motion(s))} eV of motion and ${num(pull(s))} eV from the pull, together ${num(total)} eV.` },
          wrong: [
            tight
              ? { text: "It goes down, because the electron is closer to the nucleus", value: "down", why: `The electric energy does go down. But the energy of motion rises more, by ${k * k} times against ${k} times.`, mistake: "one-part-only" as const, work: [`Pull: −27.2 × ${k} = ${num(pull(s))} eV`, "Motion was forgotten."] }
              : { text: "It goes down, because the electron moves more slowly", value: "down", why: "The energy of motion does go down. But much of the electric energy is lost as well, and that is more.", mistake: "one-part-only" as const, work: [`Motion: 13.6 / ${k * k} = ${num(motion(s))} eV`, "The pull was forgotten."] },
            { text: "It stays the same, because the two energies always balance", value: "same", why: "They do not balance. One goes with 1/a² and the other with 1/a, so their sum depends on the size.", mistake: "misplaced-square", work: [`Both change by ${k}.`] },
            { text: "It goes up, because the nucleus pushes the electron away", value: "push", why: `Between plus and minus there is only a pull. ${tight ? "What rises is the energy of motion, for a wave in a small space" : "What costs energy here is to bring the electron farther out, against that pull"}.`, mistake: "held-off" },
          ],
          solution: ["Follow the two energies one by one.", `Motion goes with 1/a²: 13.6 ${tight ? "×" : "/"} ${k * k} = ${num(motion(s))} eV.`, `The pull goes with 1/a: −27.2 ${tight ? "×" : "/"} ${k} = ${num(pull(s))} eV.`, `Together ${num(total)} eV. That is more than −13.6 eV.`],
          sense: "Left alone, an atom goes to the size with the least energy. Any other size must cost something, or it would have gone there already.",
          proof: () => { const e = (a: number) => MOTION / (a * a) - PULL / a, at = e(SIZE * s), before = e(SIZE); return at > before + 0.01 ? (up ? "up" : "?") : at < before - 0.01 ? "down" : "same"; },
        };
      }
      if (level === 2) {
        const parts = r.pick([[1, 4], [1, 3], [2, 5], [3, 5], [2, 3], [3, 4], [3, 2], [2, 1], [5, 2], [3, 1], [4, 1], [5, 1], [4, 5], [6, 5], [4, 3], [5, 4], [5, 3], [3, 10], [7, 10], [8, 1], [10, 1], [1, 5]] as const), s = parts[0] / parts[1], push = cents(motion(s)), hold = cents(-pull(s)), total = cents(push - hold), cost = cents(total + GROUND), askCost = r.chance(0.5);
        const say = parts[1] === 1 ? `${parts[0]} times` : s > 1 ? `${Number.isInteger(s * 20) ? num(s) : `${parts[0]}/${parts[1]}`} times` : `${parts[0]}/${parts[1]} of`, size = num(round(NATURAL * s)), of = Number.isInteger(s * 20) ? num(s) : `(${parts[0]}/${parts[1]})`;
        const scene = r.pick(["Suppose a hydrogen atom had", "Imagine a hydrogen atom that has been brought to", "Think of a hydrogen atom held at"]);
        if (Math.abs(total) < 1 || cost < 0.4) return null;
        const alone = askCost ? cents(2 * GROUND - hold) : -hold, slack = cents(GROUND / s), same = cents(slack - hold);
        return {
          question: askCost
            ? `${scene} ${say} its natural size of 0.053 nm. At the natural size the energy of motion is 13.6 eV and the electric energy −27.2 eV. How much energy, in eV, does it take to bring the atom from its natural size to this one?`
            : `${scene} ${say} its natural size of 0.053 nm. At the natural size the energy of motion is 13.6 eV and the electric energy −27.2 eV. What would its total energy be, in eV?`,
          right: { value: askCost ? cost : total, why: `Motion: 13.6 / ${of}² = ${more(push)} eV. Pull: −27.2 / ${of} = ${more(-hold)} eV. Together ${more(total)} eV${askCost ? `, which is ${more(cost)} eV above −13.6 eV` : ""}.` },
          wrong: [
            { value: askCost ? Math.abs(cents(same + GROUND)) : same, why: "You let both energies change alike. The energy of motion goes with the square of the momentum, so with 1/a².", mistake: "misplaced-square", work: [`13.6 / ${of} = ${more(slack)}`, `${more(slack)} − ${more(hold)} = ${more(same)} eV`, ...(askCost ? [`That is ${more(Math.abs(cents(same + GROUND)))} eV away from −13.6 eV`] : [])] },
            ...(Math.abs(alone) > 0.1 ? [{ value: askCost ? Math.abs(alone) : alone, why: "You followed the electric energy alone. The energy of motion changes too, and for a small atom it changes more.", mistake: "one-part-only", work: [`−27.2 / ${of} = ${more(-hold)} eV`, ...(askCost ? [`That is ${more(Math.abs(alone))} eV away from −27.2 eV`] : [])] }] : []),
            { value: cents(push + hold), why: "The electric energy is below zero, so it has to be taken away, not added. The nucleus pulls. It does not push.", mistake: "held-off", work: [`${more(push)} + ${more(hold)} = ${num(cents(push + hold), 5)} eV`] },
            { value: askCost ? total : cost, why: askCost ? "That is the total energy at the new size. The question asks how far it lies above the −13.6 eV of the natural size." : "That is how much energy it takes to get there. The total itself is counted from the free electron, so from zero.", mistake: "stopped-early", work: [askCost ? `${more(push)} − ${more(hold)} = ${more(total)} eV` : `${more(total)} + 13.6 = ${more(cost)} eV`] },
          ],
          typed: { unit: "eV", hint: `Motion goes with 1/a², the pull with 1/a. Here a is ${of.replace(/[()]/g, "")} times the natural size.` },
          solution: [`The size is ${of.replace(/[()]/g, "")} times the natural one, about ${size} nm.`, `Energy of motion, with 1/a²: 13.6 / ${of}² = ${more(push)} eV.`, `Electric energy, with 1/a: −27.2 / ${of} = ${more(-hold)} eV.`, `Total: ${more(push)} − ${more(hold)} = ${more(total)} eV.`, ...(askCost ? [`At the natural size it was −13.6 eV, so it takes ${more(total)} + 13.6 = ${more(cost)} eV.`] : [])],
          sense: total > 0 ? "Above zero the electron would not even be bound any more. Atoms resist being squeezed, and that is why the floor carries you." : "It is above −13.6 eV, as it must be. The natural size is the one with the lowest total.",
          proof: () => { const e = (a: number) => MOTION / (a * a) - PULL / a; return e(best(1, 1).a * s) - (askCost ? best(1, 1).energy : 0); },
        };
      }
      const [atom, mass, strength, tell] = r.pick([
        ["a helium nucleus with a single electron", 1, 2, "The nucleus pulls 2 times as hard as that of hydrogen."], ["a lithium nucleus with a single electron", 1, 3, "The nucleus pulls 3 times as hard as that of hydrogen."],
        ["a beryllium nucleus with a single electron", 1, 4, "The nucleus pulls 4 times as hard as that of hydrogen."], ["a carbon nucleus with a single electron", 1, 6, "The nucleus pulls 6 times as hard as that of hydrogen."],
        ["a boron nucleus with a single electron", 1, 5, "The nucleus pulls 5 times as hard as that of hydrogen."], ["a nitrogen nucleus with a single electron", 1, 7, "The nucleus pulls 7 times as hard as that of hydrogen."], ["a neon nucleus with a single electron", 1, 10, "The nucleus pulls 10 times as hard as that of hydrogen."],
        ["an oxygen nucleus with a single electron", 1, 8, "The nucleus pulls 8 times as hard as that of hydrogen."], ["an iron nucleus with a single electron, as in the glow around the Sun", 1, 26, "The nucleus pulls 26 times as hard as that of hydrogen."],
        ["a proton with a muon instead of the electron", 186, 1, "A muon is 207 times heavier than an electron. But then the proton is no longer so much heavier than its partner, and it moves a little too. Together that counts as a mass 186 times that of the electron."], ["a heavy hydrogen nucleus with a muon instead of the electron", 196, 1, "A muon is 207 times heavier than an electron. Since the nucleus moves a little too, that counts as a mass 196 times that of the electron."],
        ["a helium nucleus with one muon and no electron", 201, 2, "A muon is 207 times heavier than an electron. Since the nucleus moves a little too, that counts as a mass 201 times that of the electron. And the nucleus pulls 2 times as hard as that of hydrogen."],
        ["an electron and its antiparticle, the positron, bound to each other", 0.5, 1, "Both move around the point between them. That works out as if one of them had only half the mass of an electron."],
        ["an electron bound to a foreign atom inside a crystal of silicon", 0.26, 1 / 11.7, "In the crystal the electron moves as if it had 0.26 times its mass, and the pull is 11.7 times weaker."],
        ["an electron bound to a foreign atom inside a crystal of gallium arsenide", 0.067, 1 / 12.9, "In the crystal the electron moves as if it had 0.067 times its mass, and the pull is 12.9 times weaker."],
        ["an electron bound to a foreign atom inside a crystal of indium phosphide", 0.08, 1 / 12.5, "In the crystal the electron moves as if it had 0.08 times its mass, and the pull is 12.5 times weaker."],
        ["an electron bound to a foreign atom inside a crystal of germanium", 0.12, 1 / 16, "In the crystal the electron moves as if it had 0.12 times its mass, and the pull is 16 times weaker."],
      ] as const);
      const a = NATURAL / (mass * strength), E = GROUND * mass * strength * strength, weak = strength < 1, times = weak ? round(1 / strength, 3) : strength, both = mass !== 1 && strength !== 1;
      const lead = r.pick(["Think of", "Physicists study", "Here is a strange kind of atom:"]), inside = `${lead} ${atom}. ${tell}`;
      const milli = weak, unitE = milli ? "thousandths of an eV" : "eV", ue = milli ? 1000 : 1;
      if (r.chance(0.5)) {
        const down = a < 0.01, u = down ? 1000 : 1, unit = down ? "thousandths of a nm" : "nm", factor = round(mass * strength, 4), below = both ? `(${mass} × ${more(strength)})` : `${mass !== 1 ? mass : strength}`;
        return {
          question: `${inside} Hydrogen has a size of 0.053 nm, from a = ħ²/(m e²). How large is this one, in ${unit}? (The strength of the pull stands in e².)`,
          right: { value: a * u, why: `The mass and the pull both stand below the line: 0.053 / ${below} = ${num(a)} nm.` },
          wrong: [
            { value: NATURAL * mass * strength * u, why: "You multiplied. But a heavier particle or a stronger pull makes the atom smaller. Both stand below the line.", mistake: "went-together", work: [`0.053 × ${below.replace(/[()]/g, "")} = ${num(NATURAL * mass * strength)} nm`] },
            { value: (NATURAL / (mass * mass * strength * strength)) * u, why: "You squared the factor. In the size the mass and the pull come in once each. The square belongs to the energy.", mistake: "misplaced-square", work: [`${more(factor)}² = ${more(factor ** 2)}`, `0.053 / ${under(factor ** 2, 4)} = ${num(NATURAL / factor ** 2)} nm`] },
            ...(both ? [{ value: (NATURAL / mass) * u, why: `You used the mass and forgot the pull, which is ${weak ? `${times} times weaker` : `${times} times stronger`} here.`, mistake: "one-part-only", work: [`0.053 / ${mass} = ${num(NATURAL / mass)} nm`] }] : [{ value: NATURAL * u, why: "That is the size of hydrogen. Here the balance between motion and pull is another one.", mistake: "one-part-only", work: ["All atoms are 0.053 nm large."] }]),
          ],
          typed: { unit, hint: "In a = ħ²/(m e²), what happens when m changes? And what happens when the pull e² changes?" },
          solution: ["The size comes from the balance of motion and pull: a = ħ²/(m e²).", `The mass is ${mass === 1 ? "the same as in hydrogen" : `${mass} times that of the electron, so it divides the size by ${mass}`}.`, `The pull is ${strength === 1 ? "the same as in hydrogen" : weak ? `${times} times weaker, so it makes the size ${times} times larger` : `${times} times stronger, so it makes the size ${times} times smaller`}.`, `0.053 ${mass === 1 ? "" : `/ ${mass} `}${strength === 1 ? "" : weak ? `× ${times} ` : `/ ${times} `}= ${num(a)} nm${down ? `, or ${num(a * u)} thousandths of a nm` : ""}.`],
          sense: weak ? "Such an electron is spread over thousands of atoms of the crystal, or many more. It is a huge atom inside a crystal." : mass > 100 ? "The muon gets so close that it is used to measure how large the nucleus itself is." : mass < 1 ? "It lives for less than a millionth of a second. Then the two destroy each other in a flash." : "In a whole atom of this kind the innermost electrons sit about this close as well.",
          proof: () => best(mass, strength).a * u,
        };
      }
      return {
        question: `${inside} In hydrogen the lowest energy is −13.6 eV, and it is −e²/(2 a), with a = ħ²/(m e²). How much energy does it take to pull this one apart, in ${unitE}? (The strength of the pull stands in e².)`,
        right: { value: E * ue, why: `The energy goes with the mass once and with the pull squared, once for e² on top and once because the atom has another size: 13.6 × ${mass === 1 ? "" : `${mass} × `}${strength === 1 ? "1" : weak ? `1/${times}²` : `${times}²`} = ${num(E)} eV.`.replace(" × 1 =", " =") },
        wrong: [
          ...(strength !== 1 ? [{ value: GROUND * mass * strength * ue, why: `You used the pull once. But a ${weak ? "weaker" : "stronger"} pull also makes the atom ${weak ? "larger" : "smaller"}, and that counts once more. So it comes in squared.`, mistake: "misplaced-square", work: [`13.6 ${mass === 1 ? "" : `× ${mass} `}${weak ? "/" : "×"} ${times} = ${num(GROUND * mass * strength)} eV`] }] : [{ value: GROUND * mass * mass * ue, why: "You squared the mass. It comes in only once, through the size of the atom.", mistake: "misplaced-square", work: [`13.6 × ${mass}² = ${num(GROUND * mass * mass)} eV`] }]),
          { value: (GROUND / (mass * strength * strength)) * ue, why: `You let the energy go along with the size. But ${E > GROUND ? "a smaller atom is bound more tightly" : "a larger atom is bound more loosely"}.`, mistake: "went-together", work: [`13.6 divided instead of multiplied: ${num(GROUND / (mass * strength * strength))} eV`] },
          { value: GROUND * (mass === 1 ? 1 : strength === 1 ? 1 : strength * strength) * ue, why: mass === 1 || strength === 1 ? "That is the value for hydrogen. Here the size is another one, and so is the energy." : "You used the pull and forgot that the mass is different too.", mistake: "one-part-only", work: [mass === 1 || strength === 1 ? "13.6 eV as in hydrogen" : `13.6 ${weak ? `/ ${times}²` : `× ${times}²`} = ${num(GROUND * strength * strength)} eV`] },
        ],
        typed: { unit: unitE, hint: "Put a = ħ²/(m e²) into −e²/(2 a). How often does the pull come in, and how often the mass?" },
        solution: ["Put the size into the energy: e²/(2 a) with a = ħ²/(m e²) gives m (e²)²/(2 ħ²). So the mass comes in once and the pull squared.", `Mass: ${mass === 1 ? "as in hydrogen, nothing changes" : `a factor of ${mass}`}. Pull: ${strength === 1 ? "as in hydrogen, nothing changes" : weak ? `a factor of 1/${times}², which is 1/${num(times * times)}` : `a factor of ${times}² = ${times * times}`}.`, `13.6 ${mass === 1 ? "" : `× ${mass} `}${strength === 1 ? "" : weak ? `/ ${under(times * times)} ` : `× ${times * times} `}= ${num(E)} eV${milli ? `, or ${num(E * 1000)} thousandths of an eV` : ""}.`],
        sense: weak ? "At room temperature the jostling of the atoms is worth 26 thousandths of an eV. So such electrons come loose easily, and that is how computer chips get their free electrons." : E > 1000 ? "That is the energy of X-rays, and X-rays is what such atoms send out." : mass < 1 ? "Half as much as in hydrogen, and the pair is twice as large. Both fit a lighter particle." : "Much more than for hydrogen, as it should be for a stronger pull.",
        proof: () => -best(mass, strength).energy * ue,
      };
    },
  },
  {
    id: "energy-steps", name: "Light is the difference of two steps",
    spot: "An atom with certain energies, a jump from one to another, and the light that goes out or comes in.",
    teach: [
      "Think of a ladder that lies in a pit. The electron sits on one of the rungs, never between two of them. To climb it needs exactly the energy from its rung to a higher one. When it drops, it gives back exactly that much, as one photon. So the light tells you nothing about how high a rung is. It tells you the distance between two rungs.",
      "Because of that, the jumps fit together like stages of a trip. From rung 3 to 2 and then from 2 to 1 gives the same energy in all as straight from 3 to 1. In hydrogen that is 1.9 + 10.2 = 12.1 eV.",
      "Why are there rungs at all? An electron that is held in an atom is a wave in a small space, like the wave on a guitar string. Only certain shapes fit, and each shape has its own frequency. Since E = h f, each has its own energy.",
      "Hydrogen's rungs lie at −13.6/n² eV: −13.6, −3.4, −1.51, −0.85 and so on. They crowd together toward zero. At zero the pit ends and the electron is free.",
    ],
    see: {
      demo: { plot: "starlight" },
      guess: "Set the lamp to 1, hydrogen. It is hot and holds atoms on many different rungs. Will its light be a smooth rainbow or a few sharp lines? Then compare the lines with the dark ones in the light of the star above.",
      saw: "Hydrogen gives only a few lines here, among them red at 656 nm and blue-green at 486 nm. They are the falls from rung 3 to 2 and from 4 to 2. The star has dark lines at the very same places. Its cool outer gas takes out just the energies that lift hydrogen up from rung 2.",
    },
    plan: [
      "Draw the ladder: a line for each energy, the lowest at the bottom.",
      "Mark where the electron is before and where it is after.",
      "Subtract: the upper energy minus the lower one. Mind the minus signs.",
      "If several photons are possible, list every pair of rungs that a fall can join.",
      "If the wavelength is asked, use 1,240 divided by the energy in eV. That gives nanometers.",
    ],
    say: {
      ask: "Why does a glowing gas give sharp colored lines, and not a rainbow?",
      points: ["The electron in an atom is a trapped wave", "Only certain waves fit, so only certain energies are possible", "Light carries off the difference between two of these energies", "Only certain differences means only certain colors"],
      model: "In an atom the electron is a wave that is held in a small space, and only certain waves fit there, as on a guitar string. So the atom can have only certain energies. When it falls from one to a lower one, the light carries off just the difference. There are only so many differences, so there are only so many colors, and each one is sharp.",
    },
    step: "Only certain energies",
    before: { lesson: "atoms", what: "what atoms are made of, and how light tells which atoms are in a flame" },
    make: (r, level): Made | null => {
      const h = (n: number) => -GROUND / (n * n);
      /** Follows the electron down one rung at a time and adds up what it gives off. */
      const down = (from: number, to: number) => { let sum = 0; for (let n = from; n > to; n--) sum += h(n) - h(n - 1); return sum; };
      if (level === 1) {
        const [atom, pairs] = r.pick<readonly [string, (readonly [number, number])[]]>([
          ["hydrogen", [[-3.4, -13.6], [-1.51, -13.6], [-0.85, -13.6], [-1.51, -3.4], [-0.85, -3.4], [-0.54, -3.4], [-0.85, -1.51]]], ["singly charged helium", [[-13.6, -54.4], [-6.04, -54.4], [-6.04, -13.6], [-3.4, -6.04], [-2.18, -6.04]]],
          ["sodium", [[-3.03, -5.14], [-1.95, -3.03], [-1.52, -3.03]]], ["lithium", [[-3.54, -5.39], [-2.02, -3.54], [-1.51, -3.54], [-1.56, -5.39]]], ["mercury", [[-5.55, -10.44], [-3.74, -10.44], [-2.71, -5.55], [-2.71, -4.98]]],
          ["potassium", [[-2.73, -4.34], [-1.73, -2.73], [-1.28, -4.34]]], ["cesium", [[-2.5, -3.89], [-1.6, -2.5], [-1.19, -3.89]]],
        ]);
        const [up, low] = r.pick(pairs), E = up - low, takes = r.chance(0.4);
        if (E < 0.25) return null;
        return {
          question: `In ${atom}, one of the steps lies at ${num(up)} eV and a lower one at ${num(low)} eV. ${takes ? "An atom on the lower step takes in one photon and lands on the upper one. How much energy does the photon bring, in eV?" : "An atom falls from the upper step to the lower one and sends out one photon. How much energy does the photon carry, in eV?"}`,
          right: { value: E, why: `The photon has the difference: ${num(up)} − (${num(low)}) = ${num(E)} eV.` },
          wrong: [
            { value: Math.abs(low), why: takes ? `That is how deep the lower step lies. It would be right if the electron were torn out of the atom, up to zero. This one goes only up to ${num(up)} eV.` : `That is how deep the lower step lies. It would be right for an electron that comes from outside, from zero. This one comes from ${num(up)} eV.`, mistake: "step-for-jump", work: [`Lower step: ${num(low)} eV`] },
            { value: Math.abs(up), why: `That is how deep the upper step lies. It is what is missing to get the electron out of the atom, not what lies between the two steps.`, mistake: "step-for-jump", work: [`Upper step: ${num(up)} eV`] },
            { value: Math.abs(up + low), why: "You added the two. Both are counted downward from zero, so the distance between them is their difference.", mistake: "step-for-jump", work: [`${num(-up)} + ${num(-low)} = ${num(Math.abs(up + low))} eV`] },
          ],
          typed: { unit: "eV", hint: "Draw two lines, one at each energy. How far apart are they?" },
          solution: ["Both energies are counted from zero downward, where zero means a free electron.", `The distance between the steps is ${num(-low)} − ${num(-up)} = ${num(E)} eV.`, takes ? "To climb, the atom needs just this much. The photon must bring it, no more and no less." : "The atom has this much less energy after the fall, and the photon carries it off."],
          sense: E > 1.7 && E < 3.2 ? "Between 1.7 and 3.2 eV light is visible, so you could see this one." : E >= 3.2 ? "More than 3.2 eV is ultraviolet light, which eyes do not see." : "Less than 1.7 eV is infrared light, which eyes do not see.",
          proof: () => { let e = low, brought = 0; while (e < up - 1e-9) { const bit = Math.min(0.001, up - e); e += bit; brought += bit; } return brought; },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const from = r.int(2, 6), to = r.int(1, from - 1), E = h(from) - h(to), takes = r.chance(0.35);
          return {
            question: `The steps of hydrogen lie at −13.6/n² eV. A hydrogen atom ${takes ? `is lifted by light from step ${to} to step ${from}` : `falls from step ${from} to step ${to}`}. What is the energy of the photon, in eV?`,
            right: { value: E, why: `13.6 × (1/${to * to} − 1/${from * from}) = ${more(-h(to))} − ${more(-h(from))} = ${num(E)} eV.` },
            wrong: [
              { value: GROUND / to - GROUND / from, why: "The n has to be squared. The steps lie at −13.6/n², not at −13.6/n.", mistake: "misplaced-square", work: [`13.6/${to} − 13.6/${from} = ${num(GROUND / to - GROUND / from)} eV`] },
              { value: -h(from), why: `That is how deep step ${from} lies. The photon has only the difference between the two steps.`, mistake: "step-for-jump", work: [`13.6 / ${from * from} = ${num(-h(from))} eV`] },
              { value: -h(to), why: `That is how deep step ${to} lies. The electron comes from step ${from}, not from outside the atom.`, mistake: "step-for-jump", work: [`13.6 / ${to * to} = ${num(-h(to))} eV`] },
              { value: GROUND / (from - to) ** 2, why: `You took n = ${from} − ${to} = ${from - to}. Work out the two energies first, and then subtract them.`, mistake: "step-for-jump", work: [`13.6 / ${(from - to) ** 2} = ${num(GROUND / (from - to) ** 2)} eV`] },
            ],
            typed: { unit: "eV", hint: "Work out both steps from −13.6/n². The photon has their difference." },
            solution: [`Step ${to} lies at −13.6 / ${to * to} = ${more(h(to))} eV.`, `Step ${from} lies at −13.6 / ${from * from} = ${more(h(from))} eV.`, `The difference is ${more(-h(to))} − ${more(-h(from))} = ${num(E)} eV, and that is what the photon ${takes ? "brings" : "carries off"}.`],
            sense: to === 1 ? "Every jump that ends or begins on the lowest step has more than 10 eV. That is ultraviolet light." : to === 2 ? "Jumps to or from step 2 are the ones we can see, or nearly so. Red, blue-green and violet are among them." : "High up the steps lie close together, so such jumps give only infrared light.",
            proof: () => down(from, to),
          };
        }
        if (kind === 1) {
          const [top, stop, low] = r.pick([[3, 2, 1], [4, 2, 1], [4, 3, 1], [4, 3, 2], [5, 2, 1], [5, 3, 1], [5, 4, 1], [5, 3, 2], [5, 4, 2], [6, 3, 1], [6, 3, 2], [6, 4, 2], [6, 5, 2]] as const), helium = r.chance(0.4), z = helium ? 4 : 1;
          const b = round(z * (h(top) - h(stop)), 3), c = round(z * (h(stop) - h(low)), 3), a = b + c, atom = helium ? "Singly charged helium" : "Hydrogen", down2 = r.chance(0.5), who = r.pick(["An atom", "One atom", "One of the atoms"]);
          return {
            question: down2
              ? `${atom} gives out photons of ${num(a)} eV when an atom falls straight from a high step to a low one. ${who} takes two jumps for the same fall. The first photon has ${num(b)} eV. What energy has the second one, in eV?`
              : `${atom} is seen to make a certain fall in two jumps, first with a photon of ${num(b)} eV and then with one of ${num(c)} eV. ${who} makes the same fall in one jump. What energy has its photon, in eV?`,
            right: { value: down2 ? c : a, why: down2 ? `The two jumps together make the whole fall: ${num(a)} − ${num(b)} = ${num(c)} eV.` : `One jump or two, the fall is the same: ${num(b)} + ${num(c)} = ${num(a)} eV.` },
            wrong: [
              { value: down2 ? a + b : Math.abs(b - c), why: down2 ? "You added. The whole fall already contains the first jump, so take it away." : "You took one from the other. But both jumps go downward, so their energies add up.", mistake: "step-for-jump", work: [down2 ? `${num(a)} + ${num(b)} = ${num(a + b)} eV` : `The difference is ${num(Math.abs(b - c))} eV`] },
              { value: down2 ? a : Math.max(b, c), why: down2 ? "That is the whole fall. A part of it went out with the first photon." : "That is only one of the two jumps. The straight fall is the whole way.", mistake: "one-part-only", work: [down2 ? `The whole fall: ${num(a)} eV` : `The larger jump: ${num(Math.max(b, c))} eV`] },
              { value: down2 ? b : Math.min(b, c), why: down2 ? "That is the first photon once more. The second one has what is left of the whole fall." : "That is only the smaller of the two jumps. The straight fall is the whole way.", mistake: "one-part-only", work: [down2 ? `The first photon: ${num(b)} eV` : `The smaller jump: ${num(Math.min(b, c))} eV`] },
            ],
            typed: { unit: "eV", hint: "Draw the high step, the low step, and the one where the atom stops on the way." },
            solution: [`The atom begins on the same step and ends on the same step in both cases, so it loses the same energy, ${down2 ? `${num(a)} eV` : "whatever way it takes"}.`, down2 ? `With two jumps the photons share it: ${num(b)} eV went first.` : `In two jumps it lost ${num(b)} + ${num(c)} eV.`, `So the ${down2 ? "second" : "single"} photon has ${down2 ? `${num(a)} − ${num(b)} = ${num(c)}` : `${num(a)}`} eV.`],
            sense: "People saw such sums in the lines of gases long before anybody knew why.",
            proof: () => { const low = -20, high = low + a, middle = high - b; return down2 ? middle - low : high - middle + (middle - low); },
          };
        }
        const from = r.int(3, 9), all = (from * (from - 1)) / 2, who = r.pick(["A gas of hydrogen atoms", "A cloud of hydrogen in space", "A glass tube full of hydrogen"]);
        return {
          question: `${who} has been excited so that all atoms sit on step ${from}. They fall down again, some in one jump and some in several. How many different colors, counting those that no eye can see, can the gas send out?`,
          right: { value: all, why: `Every pair of steps up to ${from} gives one color: ${from} × ${from - 1} / 2 = ${all}.` },
          wrong: [
            { value: from - 1, why: `You counted only the jumps that start on step ${from}${from === 3 ? "" : ", or only those from each step to the next"}. An atom can stop on the way and jump on from there.`, mistake: "one-part-only", work: [`From step ${from} down to ${from - 1} lower steps`] },
            { value: from, why: "You counted the steps. Light belongs to pairs of steps, to a start and an end.", mistake: "step-for-jump", work: [`${from} steps, ${from} colors`] },
            { value: from * (from - 1), why: "You counted each pair twice, once as a fall and once as a climb. While the atoms come down, there are only falls.", mistake: "stopped-early", work: [`${from} × ${from - 1} = ${from * (from - 1)}`] },
          ],
          typed: { unit: "colors", hint: "List the falls: from the top step to each lower one, then from the next step to each lower one, and so on." },
          solution: [`From step ${from} there are ${from - 1} falls, to every lower step.`, from === 3 ? "An atom that has stopped on step 2 can only fall to step 1." : `An atom that has stopped on step ${from - 1} has ${from - 2} falls to choose from, and so on down to step 2 with a single one.`, `${Array.from({ length: from - 1 }, (_, i) => from - 1 - i).join(" + ")} = ${all} colors.`],
          sense: "In hydrogen no two of these pairs have the same distance, so each of them is a color of its own.",
          proof: () => { const seen = new Set<string>(); for (let n = 2; n <= from; n++) for (let m = 1; m < n; m++) seen.add((h(n) - h(m)).toFixed(6)); return seen.size; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const K = r.pick([10.4, 10.7, 11, 11.3, 11.6, 11.9, 12.3, 12.4, 12.6, 12.8, 12.9, 13]), top = Math.floor(Math.sqrt(GROUND / (GROUND - K))), all = (top * (top - 1)) / 2, lift = (n: number) => round(h(n) - h(1), 4), left = round(K - lift(top), 3), askLeft = r.chance(0.5);
        if (left < 0.03) return null;
        if (askLeft) return {
          question: `An electron with ${K} eV of energy of motion flies through a cold gas of single hydrogen atoms and hits one on its lowest step. It lifts the atom to the highest step it can reach. The steps lie at −13.6/n² eV. How much energy does the electron have afterwards, in eV?`,
          right: { value: left, why: `Step ${top} is ${more(lift(top))} eV up, step ${top + 1} would need ${more(lift(top + 1))} eV. So ${K} − ${more(lift(top))} = ${num(left)} eV are left.` },
          wrong: [
            { value: GROUND - K, why: "You compared with the 13.6 eV for tearing the atom apart. The atom was only lifted to a higher step.", mistake: "step-for-jump", work: [`13.6 − ${K} = ${num(GROUND - K)} eV`] },
            { value: K + h(top), why: `You took away ${more(-h(top))} eV, the depth of step ${top} below zero. What the electron pays is the way up from the lowest step.`, mistake: "step-for-jump", work: [`${K} − ${more(-h(top))} = ${num(K + h(top))} eV`] },
            ...(top === 2 ? [] : [{ value: K - 10.2, why: `The atom was lifted only to step 2 in your sum. The electron has enough for step ${top}.`, mistake: "one-part-only" as const, work: [`${K} − 10.2 = ${num(K - 10.2)} eV`] }]),
          ],
          typed: { unit: "eV", hint: "How much does it take to lift the atom from step 1 to step 2, 3, 4? Which of these can the electron pay?" },
          solution: [`From step 1 it takes 13.6 × (1 − 1/n²): 10.2 eV to step 2, 12.09 eV to step 3, 12.75 eV to step 4, 13.06 eV to step 5.`, `The electron has ${K} eV. That is enough for step ${top} and not for step ${top + 1}.`, `An atom takes the exact amount or nothing: ${more(lift(top))} eV.`, `The rest stays with the electron: ${K} − ${more(lift(top))} = ${num(left)} eV.`],
          sense: "In 1914 James Franck and Gustav Hertz saw this with mercury: the electrons always lost the same 4.9 eV at a time.",
          proof: () => { let n = 1, e = K; while (down(n + 1, 1) <= K) { n++; e = K - down(n, 1); } return e; },
        };
        return {
          question: `Electrons with ${K} eV of energy of motion are shot through a cold gas of single hydrogen atoms, which all sit on the lowest step. The steps lie at −13.6/n² eV. How many different colors can the gas send out afterwards, seen or unseen?`,
          right: { text: many(all, "color"), value: all, why: `${K} eV is enough to reach step ${top}, but not step ${top + 1}. From step ${top} down there ${all === 1 ? "is 1 possible jump" : `are ${all} possible jumps`}.` },
          wrong: [
            { text: many(((top + 1) * top) / 2, "color"), value: ((top + 1) * top) / 2, why: `${K} eV lead from −13.6 up to ${num(K - GROUND)} eV, that is right. But this lies between two steps, and an atom can only sit on a step. Step ${top + 1} would take ${more(lift(top + 1))} eV.`, mistake: "stopped-early", work: [`−13.6 + ${K} = ${num(K - GROUND)} eV`, `Taken for step ${top + 1}: ${top + 1} × ${top} / 2 = ${((top + 1) * top) / 2}`] },
            { text: many(top - 1 === all ? top : top - 1, "color"), value: top - 1 === all ? top : top - 1, why: top - 1 === all ? "You counted the steps. A color belongs to a pair of steps." : "You counted only the jumps from the highest step. An atom can stop on the way and jump on.", mistake: top - 1 === all ? "step-for-jump" : "one-part-only", work: [top - 1 === all ? `${top} steps, ${top} colors` : `From step ${top}: ${top - 1} jumps`] },
            { text: "Every color, a whole rainbow", value: "all", why: "Between the steps there is nothing. An atom gives out only the differences of its steps.", mistake: "little-balls" },
          ],
          solution: ["From the lowest step it takes 10.2 eV to step 2, 12.09 eV to step 3, 12.75 eV to step 4 and 13.06 eV to step 5.", `With ${K} eV the electrons can lift atoms up to step ${top}.`, `Coming down, an atom can jump between any two of these ${top} steps. That makes ${top} × ${top - 1} / 2 = ${all}.`],
          sense: "Raise the energy of the electrons slowly, and new lines appear in groups, each time another step comes within reach.",
          proof: () => { const seen = new Set<string>(); for (let n = 2; h(n) - h(1) <= K; n++) for (let m = 1; m < n; m++) seen.add((h(n) - h(m)).toFixed(6)); return seen.size; },
        };
      }
      if (kind === 1) {
        const from = r.int(3, 7), to = r.pick([1, 2, 3].filter((n) => n < from)), E = round(h(from) - h(to), 4), wave = 1240 / E;
        return {
          question: `The steps of hydrogen lie at −13.6/n² eV. An atom falls from step ${from} to step ${to}. How long are the waves of the light it sends out, in nm? (h c = 1,240 eV nm)`,
          right: { value: wave, why: `E = ${more(-h(to))} − ${more(-h(from))} = ${more(E)} eV, and λ = h c/E = 1,240 / ${under(E, 4)} = ${num(wave)} nm.` },
          wrong: [
            { value: 1240 / -h(to), why: `You used the depth of step ${to} alone. The light has the difference between the two steps.`, mistake: "step-for-jump", work: [`1,240 / ${under(-h(to), 4)} = ${num(1240 / -h(to))} nm`] },
            { value: 1240 / (GROUND / to - GROUND / from), why: "The n has to be squared in the energies of the steps.", mistake: "misplaced-square", work: [`13.6/${to} − 13.6/${from} = ${more(GROUND / to - GROUND / from)} eV`, `1,240 / ${under(GROUND / to - GROUND / from, 4)} = ${num(1240 / (GROUND / to - GROUND / from))} nm`] },
            { value: 1240 * E, why: "You multiplied. But more energy means a shorter wave.", mistake: "went-together", work: [`1,240 × ${more(E)} = ${num(1240 * E)}`] },
            { value: E, why: "That is the energy of the photon in eV. One step is left, to the wavelength.", mistake: "stopped-early", work: [`${more(-h(to))} − ${more(-h(from))} = ${more(E)} eV`] },
          ],
          typed: { unit: "nm", hint: "First the energy of the photon, a difference of two steps. Then E = h f and f = c/λ give λ = h c/E." },
          solution: [`Step ${to}: −13.6 / ${to * to} = ${more(h(to))} eV. Step ${from}: −13.6 / ${from * from} = ${more(h(from))} eV.`, `The photon carries off the difference, ${more(E)} eV.`, `E = h f, and f = c/λ, so λ = h c/E.`, `1,240 / ${under(E, 4)} = ${num(wave)} nm.`],
          sense: wave > 380 && wave < 700 ? "Between 380 and 700 nm lies visible light, so this is a line you can see in the glow of hydrogen." : wave < 380 ? "Shorter than 380 nm is ultraviolet, so your eyes would miss this line." : "Longer than 700 nm is infrared, so your eyes would miss this line.",
          proof: () => (PLANCK * LIGHT) / (down(from, to) * CHARGE) * 1e9,
        };
      }
      const [names, big] = [r.pick([["A", "B", "C"], ["P", "Q", "R"], ["X", "Y", "Z"]]), r.int(20, 80) / 10] as const, b = round(big * r.pick([0.25, 0.3, 0.4, 0.55, 0.6, 0.7]), 3), rest = big - b, ground = -round(big + r.int(15, 60) / 10, 3), top = ground + big, middle = ground + b, askFree = r.chance(0.5);
      if (Math.abs(top) < 0.6 || Math.abs(b - rest) < 0.15 * big || Math.abs(b - Math.abs(middle)) < 0.2) return null;
      return {
        question: `An unknown atom has its three lowest steps at ${names[0]}, ${names[1]} and ${names[2]}, from the bottom up. Jumps from ${names[2]} to ${names[0]} give photons of ${num(big)} eV, and jumps from ${names[1]} to ${names[0]} give ${num(b)} eV. It takes ${num(-ground)} eV to pull the electron out of an atom on ${names[0]}. ${askFree ? `How much does it take, in eV, for an atom on ${names[2]}?` : `At what energy does step ${names[1]} lie, in eV, if a free electron at rest has zero?`}`,
        right: { value: askFree ? -top : middle, why: askFree ? `${names[2]} lies ${num(big)} eV above ${names[0]}, so ${num(-ground)} − ${num(big)} = ${num(-top)} eV are still missing.` : `${names[0]} lies at ${num(ground)} eV, and ${names[1]} is ${num(b)} eV higher: ${num(middle)} eV.` },
        wrong: [
          { value: askFree ? -ground + big : ground - b, why: askFree ? `An atom on ${names[2]} is already part of the way out. It needs less, not more.` : `${names[1]} lies above ${names[0]}, so its energy is higher, nearer to zero.`, mistake: "step-for-jump", work: [askFree ? `${num(-ground)} + ${num(big)} = ${num(-ground + big)} eV` : `${num(ground)} − ${num(b)} = ${num(ground - b)} eV`] },
          { value: askFree ? big : b, why: askFree ? `That is the jump from ${names[2]} down to ${names[0]}. The question is about the way out.` : `That is the size of the jump. The step itself is counted from the free electron.`, mistake: "step-for-jump", work: [`${num(askFree ? big : b)} eV`] },
          { value: askFree ? -middle : top, why: askFree ? `That belongs to an atom on ${names[1]}. The question is about one on ${names[2]}, which is higher up.` : `That is where ${names[2]} lies. The question is about ${names[1]}, one step lower.`, mistake: "one-part-only", work: [askFree ? `${num(-ground)} − ${num(b)} = ${num(-middle)} eV` : `${num(ground)} + ${num(big)} = ${num(top)} eV`] },
          ...(askFree ? [{ value: -ground, why: `That is what it takes from ${names[0]}, the lowest step. An atom on ${names[2]} has a part of the way behind it already.`, mistake: "one-part-only", work: [`${num(-ground)} eV`] }] : []),
        ],
        typed: { unit: "eV", hint: "Draw the ladder with zero at the top, for the free electron. Mark every number that is given." },
        solution: [`Put the free electron at zero. Pulling it out from ${names[0]} takes ${num(-ground)} eV, so ${names[0]} lies at ${num(ground)} eV.`, askFree ? `A photon of ${num(big)} eV comes from the fall ${names[2]} to ${names[0]}, so ${names[2]} lies ${num(big)} eV higher.` : `A photon of ${num(b)} eV comes from the fall ${names[1]} to ${names[0]}, so ${names[1]} lies ${num(b)} eV higher.`, askFree ? `${num(ground)} + ${num(big)} = ${num(top)} eV. To reach zero it takes ${num(-top)} eV.` : `${num(ground)} + ${num(b)} = ${num(middle)} eV.`],
        sense: "The ladder of any atom can be drawn like this from the colors of its light and one number for the way out.",
        proof: () => { let e = 0; e += ground; e += askFree ? big : b; return askFree ? 0 - e : e; },
      };
    },
  },
  {
    id: "blurred-steps", name: "What does not last is blurred",
    spot: "Something lasts only for a certain time, a state of an atom, a particle, a flash, and the question is how sharp its energy or its color can be. Or the other way around.",
    teach: [
      "You are asked to find out how often a pendulum swings. If you may watch it for an hour, you count 3,600 swings and are off by one at most. That is very sharp. If you may watch it for two seconds, you can only say: about one a second, or a bit more, or a bit less. Counting needs time.",
      "The wave of a state swings with the frequency E/h, and the same is true for it. If it lasts only a short time, there are few swings, and the frequency is vague. A vague frequency is a vague energy. In numbers: ΔE is about ħ/Δt.",
      "So a long life goes with a sharp energy, and a short life with a blurred one. The lowest step lasts forever and is perfectly sharp. The upper steps of atoms last some billionths of a second and are blurred by some hundred-millionths of an eV. Some particles last only 10⁻²⁴ seconds, and their energies are blurred by hundreds of millions of eV.",
      "It is the partner of Δx Δp, with time in the place of length and energy in the place of momentum.",
    ],
    see: {
      demo: { plot: "resonance" },
      guess: "Damping makes a swing die out, so a large damping means a short life. Set it to 0.1 and look how narrow the hill is. That is how exactly this swing knows its own frequency. How will the hill change at a damping of 0.4?",
      saw: "The hill gets four times lower and about four times wider. A swing that dies out four times as fast answers to frequencies four times as far from its own. A step of an atom behaves in the same way: a shorter life, a broader line.",
    },
    plan: [
      "Find the time the state lasts, in seconds.",
      "The blur is ΔE = ħ/Δt. With ħ = 6.6 × 10⁻¹⁶ eV seconds it comes out in eV.",
      "For the frequency instead of the energy, divide by h = 4.14 × 10⁻¹⁵ eV seconds.",
      "For a share, compare the blur with the energy of the light itself.",
      "Check: a longer life must give a smaller blur.",
    ],
    say: {
      ask: "Why do the best clocks use a step in an atom that lasts very long?",
      points: ["A clock counts the swings of light that fits a jump in an atom", "If the step lasts only a short time, its energy is blurred", "Then the frequency of the light is not sharp, and the clock runs vaguely", "A step that lasts long has a sharp energy, so a sharp frequency"],
      model: "The clock counts the swings of light that belongs to a jump between two steps. That light can only be as sharp as the steps are. A step that lasts only a few billionths of a second is blurred, so the frequency is not well fixed. A step that lasts for seconds has hardly any blur, by ΔE about ħ over the time, and the clock ticks very evenly.",
    },
    step: "How sharp is a step?",
    make: (r, level): Made | null => {
      const HE = HBAR / CHARGE;
      /**
       * Lets a wave die out so that its brightness falls as e^(−t), cuts it up into pure swings, and measures how wide the band of
       * frequencies is at half its height, in radians for each lifetime. No formula for the width is used.
       */
      const width = (life: number) => {
        const strength = (w: number) => { let c = 0, s = 0; const dt = life / 80; for (let i = 0; i < 1200; i++) { const t = (i + 0.5) * dt, size = Math.exp(-t / (2 * life)); c += size * Math.cos(w * t) * dt; s += size * Math.sin(w * t) * dt; } return c * c + s * s; };
        const top = strength(0);
        return 2 * solve((w) => top / 2 - strength(w), 0, 3 / life);
      };
      if (level === 1) {
        const power = r.pick([-7, -8, -9]), front = r.pick([1.2, 1.5, 1.6, 2, 2.5, 3, 4, 5, 6, 8]), t = front * 10 ** power, dE = HB_EV / t, unit = 10 ** Math.floor(Math.log10(dE)), digits = dE / unit, upPower = Math.round(Math.log10(unit));
        const atoms = ["An upper step of an atom", "An excited state of an atom", "A state of a glowing atom"] as const, state = r.pick([...atoms, "A state of a molecule in a dye"]);
        const small = `10${raised(upPower)}`, time = `${front} × 10${raised(power)}`;
        if (r.chance(0.5)) return {
          question: `${state} lasts about ${time} seconds. By about how much is its energy blurred, in units of ${small} eV? (ħ = 6.6 × 10⁻¹⁶ eV seconds)`,
          right: { value: digits, why: `ΔE is about ħ/Δt = 6.6 × 10⁻¹⁶ / (${front} × 10${raised(power)}) = ${num(digits)} × ${small} eV.` },
          wrong: [
            { value: digits * TURN_EV, why: "You used h. For a state that fades away the blur is ħ divided by the time.", mistake: "h-or-hbar", work: [`4.14 × 10⁻¹⁵ / (${time}) = ${num(digits * TURN_EV)} × ${small} eV`] },
            { value: 6.6 * front, why: "You multiplied. But then a longer life would mean a larger blur, and it is the other way around.", mistake: "went-together", work: [`6.6 × ${front} = ${num(6.6 * front)}`] },
            { value: digits * 10, why: "The digits are right, but one power of ten slipped.", mistake: "power-of-ten", work: [`${num(digits * 10)} × ${small} eV`] },
            { value: digits / 10, why: "The digits are right, but one power of ten slipped.", mistake: "power-of-ten", work: [`${num(digits / 10)} × ${small} eV`] },
          ],
          typed: { unit: `× ${small} eV`, hint: "ΔE is about ħ/Δt. Divide the digits, and subtract the powers of ten." },
          solution: ["A state that lasts only a time Δt has an energy that is blurred by about ħ/Δt.", `Digits: 6.6 / ${front} = ${num(6.6 / front)}. Powers of ten: 10⁻¹⁶ / 10${raised(power)} = 10${raised(-16 - power)}.`, `So the blur is about ${num(digits)} × ${small} eV.`],
          sense: "The light has an energy of some eV, so the blur is less than a millionth of it. The line is still very sharp.",
          proof: () => (width(t) * HE) / unit,
        };
        const k = r.pick([2, 3, 4, 5, 6, 8, 10, 20]), longer = r.chance(0.5), before = r.pick([1.2, 2.4, 3, 4, 6, 8, 12]), next = longer ? before / k : before * k;
        const change = longer ? r.pick(["Another step lasts", "In the next atom the step lasts", "Kept away from other atoms, the same step lasts"]) : r.pick(["Another step lasts", "In the next atom the step lasts", "In a dense gas, where other atoms bump into it, the same step lasts"]);
        return {
          question: `${r.pick(atoms)} has an energy that is blurred by ${before} × 10⁻⁸ eV. ${change} ${longer ? `${k} times longer` : `only 1/${k} as long`}. By how much is the energy blurred then, in units of 10⁻⁸ eV?`,
          right: { value: next, why: `ΔE goes as 1/Δt. A life ${k} times ${longer ? "longer" : "shorter"} means a blur ${k} times ${longer ? "smaller" : "larger"}: ${num(next)}.` },
          wrong: [
            { value: longer ? before * k : before / k, why: "You let the blur grow with the time. More time lets the state swing more often, and that makes its frequency sharper.", mistake: "went-together", work: [`${before} ${longer ? "×" : "/"} ${k} = ${num(longer ? before * k : before / k)}`] },
            { value: longer ? before / (k * k) : before * k * k, why: "There is no square here. ΔE times Δt is about ħ, a plain product.", mistake: "misplaced-square", work: [`${before} ${longer ? "/" : "×"} ${k * k} = ${num(longer ? before / (k * k) : before * k * k)}`] },
          ],
          typed: { unit: "× 10⁻⁸ eV", hint: "ΔE × Δt is about ħ, always the same number." },
          solution: ["The blur times the life is about ħ, whatever the state.", `The life is ${k} times ${longer ? "longer" : "shorter"}, so the blur is ${k} times ${longer ? "smaller" : "larger"}.`, `${before} ${longer ? "/" : "×"} ${k} = ${num(next)}, in units of 10⁻⁸ eV.`],
          sense: longer ? "A longer hum has a clearer pitch." : "Short things are vague. That is also why the lines of a dense gas are broader than those of a thin one.",
          proof: () => (before * width(longer ? k : 1 / k)) / width(1),
        };
      }
      if (level === 2) {
        const some = r.pick([1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 12, 15, 18, 25, 35, 40, 60, 80]), plain = r.pick(["An upper step of an atom in a trap", "A glowing state of a dye", "An upper step of an ion in a trap", "A bright state of a tiny crystal"]);
        const [state, t, life] = r.chance(0.5) ? [plain, some * 1e-9, `${some} billionths of a second`] as const : r.pick([["The upper step of the yellow sodium line", 1.62e-8, "16.2 billionths of a second"], ["Step 2 of hydrogen", 1.6e-9, "1.6 billionths of a second"], ["The upper step of rubidium in a laser trap", 2.6e-8, "26 billionths of a second"], ["The upper step of a calcium atom", 4.6e-9, "4.6 billionths of a second"], ["The upper step of a cesium atom", 3.05e-8, "30.5 billionths of a second"], ["The upper step of the green mercury line", 8e-9, "8 billionths of a second"], ["The upper step of a red neon line", 2e-8, "20 billionths of a second"], ["A glowing state of a crystal", 2e-6, "2 millionths of a second"], ["A state of oxygen high in the air", 0.7, "0.7 seconds"]] as const);
        const blur = HB_EV / t;
        if (r.chance(0.5)) {
          const f = 1 / (6.28 * t), [name, u] = f > 1e6 ? ["million swings a second", 1e6] as const : f > 1e3 ? ["thousand swings a second", 1e3] as const : ["swings a second", 1] as const;
          return {
            question: `${state} lasts about ${life}. The light it sends out cannot have one exact frequency. By about how much is the frequency blurred, in ${u === 1 ? name : `${name.replace(" swings", "s of swings")}`}? (ΔE is about ħ/Δt, E = h f, and h = 2π ħ)`,
            right: { value: f / u, why: `Δf = ΔE/h = ħ/(h Δt) = 1/(2π Δt), and that is ${num(f / u)} ${name}.` },
            wrong: [
              { value: 1 / t / u, why: "That is the blur in radians a second, 1/Δt. For whole swings divide by 2π.", mistake: "h-or-hbar", work: [`1 / Δt = 1 / ${under(t)} = ${num(1 / t)}`] },
              { value: 6.28 / t / u, why: "You multiplied by 2π where you should divide. One swing has 2π radians, so there are fewer swings than radians.", mistake: "h-or-hbar", work: [`6.28 × ${more(1 / t)} = ${num(6.28 / t)}`] },
              { value: (f / u) * 10, why: "The digits are right, but a power of ten slipped.", mistake: "power-of-ten", work: [`${num((f / u) * 10)} ${name}`] },
            ],
            typed: { unit: name, hint: "First ΔE = ħ/Δt. Then turn the energy into a frequency with E = h f. The ħ and the h leave only 2π." },
            solution: ["The energy of the state is blurred by about ΔE = ħ/Δt.", "Light of energy E has the frequency E/h, so the frequency is blurred by Δf = ħ/(h Δt). Since h = 2π ħ, that is 1/(2π Δt).", `1 / (6.28 × ${num(t)}) = ${num(f)} swings a second${u === 1 ? "." : `, which is ${num(f / u)} ${name}.`}`],
            sense: "Visible light swings about 5 × 10¹⁴ times a second, so this blur is a tiny share of it.",
            proof: () => width(t) / (2 * Math.PI) / u,
          };
        }
        const power = Math.floor(Math.log10(blur)), digits = blur / 10 ** power, unitText = `10${raised(power)}`, given = round(digits, 2), back = HB_EV / (given * 10 ** power), [name, u] = back < 1e-7 ? ["billionths of a second", 1e-9] as const : back < 1e-4 ? ["millionths of a second", 1e-6] as const : ["seconds", 1] as const;
        return {
          question: `The light from ${state.charAt(0).toLowerCase()}${state.slice(1)} is found to be blurred by ${given} × ${unitText} eV, even when nothing moves and nothing bumps into it. How long does this state last, in ${name}? (ħ = 6.6 × 10⁻¹⁶ eV seconds)`,
          right: { value: back / u, why: `Δt is about ħ/ΔE = 6.6 × 10⁻¹⁶ / (${given} × ${unitText}) = ${num(back)} seconds.` },
          wrong: [
            { value: (back * TURN_EV) / u, why: "You used h instead of ħ.", mistake: "h-or-hbar", work: [`4.14 × 10⁻¹⁵ / (${given} × ${unitText}) = ${num(back * TURN_EV)} s`] },
            { value: back / u / 10, why: "The digits are right, but a power of ten slipped.", mistake: "power-of-ten", work: [`${num(back / 10)} s`] },
            { value: 6.6 * given, why: "You multiplied. But then a larger blur would mean a longer life, and it is the other way around.", mistake: "went-together", work: [`6.6 × ${given} = ${num(6.6 * given)}`] },
          ],
          typed: { unit: name, hint: "ΔE × Δt is about ħ. Solve it for the time." },
          solution: ["The blur and the life belong together: ΔE × Δt is about ħ.", `Δt = 6.6 × 10⁻¹⁶ / (${given} × ${unitText}) = ${num(back)} seconds.`, u === 1 ? "No other unit is needed here." : `That is ${num(back / u)} ${name}.`],
          sense: "Nobody has to hold a stopwatch for this. The width of the line tells how long the state lasts.",
          proof: () => { const one = width(1) * HE; return solve((x) => one / x - given * 10 ** power, 1e-13, 100) / u; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [name, MeV, tail] = r.pick([["the Z particle", 2495, "one of the carriers of the weak force"], ["the W particle", 2085, "one of the carriers of the weak force"], ["the top quark", 1420, "the heaviest particle known"], ["the ρ particle", 149, "a short-lived relative of the pion"], ["the Δ particle", 117, "an excited proton"], ["the K* particle", 50.8, "a short-lived relative of the kaon"], ["the ω particle", 8.7, "a relative of the ρ"], ["the φ particle", 4.25, "made of a strange quark and its antiparticle"], ["the Σ* particle", 36, "a heavy relative of the proton"]] as const);
        const t = round(HB_EV / (MeV * 1e6), 4), power = Math.floor(Math.log10(t)), digits = t / 10 ** power, far = r.chance(0.5), way = 3e8 * t * 1e15;
        return {
          question: `When the mass of ${name}, ${tail}, is measured again and again, the energies m c² are spread over about ${num(MeV)} million eV. ${far ? "How far does light get in the time that such a particle lasts, in units of 10⁻¹⁵ m? Light goes 3 × 10⁸ m/s." : `About how long does it live, in units of 10${raised(power)} seconds?`} (ħ = 6.6 × 10⁻¹⁶ eV seconds)`,
          right: { value: far ? way : digits, why: `Δt is about ħ/ΔE = ${more(t)} seconds${far ? `, and light goes ${num(way)} × 10⁻¹⁵ m in that time` : ""}.` },
          wrong: [
            { value: (far ? way : digits) * TURN_EV, why: "You used h. For something that fades away the spread is ħ over the lifetime.", mistake: "h-or-hbar", work: [`4.14 × 10⁻¹⁵ / ${under(MeV * 1e6, 4)} = ${num(t * TURN_EV)} s`, ...(far ? [`× 3 × 10⁸ m/s = ${num(way * TURN_EV * 1e-15)} m`] : [])] },
            { value: (far ? way : digits) * 10, why: "The digits are right, but a power of ten got lost. A million is 10⁶.", mistake: "power-of-ten", work: [`Δt taken as ${num(t * 10)} s`] },
            far
              ? { value: digits, why: `Those are the digits of the time, in units of 10${raised(power)} seconds. One step is left: how far does light get in that time?`, mistake: "stopped-early" as const, work: [`Δt = ${num(t)} s`] }
              : { value: MeV / 660, why: "The fraction is upside down. A wider spread means a shorter life.", mistake: "went-together" as const, work: [`${num(MeV)} / 660 = ${num(MeV / 660)}`] },
          ],
          typed: { unit: far ? "× 10⁻¹⁵ m" : `× 10${raised(power)} s`, hint: "The spread in energy tells the lifetime: Δt is about ħ/ΔE. Turn millions of eV into eV first." },
          solution: [`The spread is ΔE = ${num(MeV)} million eV = ${more(MeV * 1e6)} eV.`, `A state with such a spread lasts about Δt = ħ/ΔE = 6.6 × 10⁻¹⁶ / ${under(MeV * 1e6, 4)} = ${more(t)} seconds.`, far ? `In that time even light gets only 3 × 10⁸ × ${more(t)} = ${num(way * 1e-15)} m.` : `In units of 10${raised(power)} seconds that is ${num(digits)}.`],
          sense: far ? `A proton is about 1.7 × 10⁻¹⁵ m across. ${way < 5 ? "So this particle hardly gets out of the neighborhood where it was made, and leaves no track." : "So it falls apart very close to the place where it was made, and leaves no track."} A very fast one lasts longer, since its clock runs slow for us, but no detector sees the way it flies.` : "No clock can measure such a time directly. The spread in energy is the only way to know it.",
          proof: () => { const one = width(1) * HE, x = solve((l) => one / l - MeV * 1e6, 1e-27, 1e-20); return far ? x * LIGHT * 1e15 : x / 10 ** power; },
        };
      }
      if (kind === 1) {
        const t1 = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), t2 = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30]), both = HB_EV / (t1 * 1e-9) + HB_EV / (t2 * 1e-9), u = 1e-8;
        if (t1 === t2 || Math.max(t1, t2) / Math.min(t1, t2) > 8) return null;
        const only = (t: number) => HB_EV / (t * 1e-9) / u;
        return {
          question: `An atom falls from step 3 to step 2, and later from step 2 to step 1. Step 3 lasts ${t1} billionths of a second, and step 2 lasts ${t2} billionths. For lines of this kind the blurs of the two steps add. How much is the light of the first jump blurred, in units of 10⁻⁸ eV? (ħ = 6.6 × 10⁻¹⁶ eV seconds)`,
          right: { value: both / u, why: `Step 3 is blurred by ${num(only(t1))}, step 2 by ${num(only(t2))}. The light has the difference of the two, so both blurs are in it: ${num(both / u)}.` },
          wrong: [
            { value: only(t1), why: "You counted only the step where the jump begins. The step where it ends does not last forever either, so it is blurred too.", mistake: "one-part-only", work: [`6.6 × 10⁻¹⁶ / (${t1} × 10⁻⁹) = ${num(only(t1))} × 10⁻⁸ eV`] },
            { value: only(t2), why: "You counted only the step where the jump ends. The one where it begins is blurred as well, by its own short life.", mistake: "one-part-only", work: [`6.6 × 10⁻¹⁶ / (${t2} × 10⁻⁹) = ${num(only(t2))} × 10⁻⁸ eV`] },
            { value: (both / u) * 6.28, why: "You used h instead of ħ.", mistake: "h-or-hbar", work: [`6.28 × ${more(both / u)} = ${num((both / u) * 6.28)}`] },
          ],
          typed: { unit: "× 10⁻⁸ eV", hint: "Work out ħ/Δt for each of the two steps. The photon's energy depends on both of them." },
          solution: [`Step 3: 6.6 × 10⁻¹⁶ / (${t1} × 10⁻⁹) = ${more(only(t1))} × 10⁻⁸ eV.`, `Step 2: 6.6 × 10⁻¹⁶ / (${t2} × 10⁻⁹) = ${more(only(t2))} × 10⁻⁸ eV.`, "The energy of the light is the upper step minus the lower one. If either of them is unsure, so is the light.", `Together: ${more(only(t1))} + ${more(only(t2))} = ${num(both / u)}, in units of 10⁻⁸ eV.`],
          sense: "In the last jump, to step 1, only step 2 counts, because the lowest step lasts forever and is perfectly sharp.",
          // Another way: a wave that dies at both rates together. How long does it last, and how wide is its band?
          proof: () => { let left = 1, life = 0; const dt = Math.min(t1, t2) / 2000; while (left > 1e-7) { life += left * dt; left *= Math.exp(-dt / t1) * Math.exp(-dt / t2); } return (width(1) * HE) / ((life - dt / 2) * 1e-9) / u; },
        };
      }
      const [clock, t, life, f] = r.pick([["strontium", 120, "120 seconds", 4.29e14], ["ytterbium", 16, "16 seconds", 5.18e14], ["aluminum ions", 21, "21 seconds", 1.12e15], ["calcium ions", 1.2, "1.2 seconds", 4.11e14], ["mercury ions", 0.09, "0.09 seconds", 1.06e15], ["strontium ions", 0.39, "0.39 seconds", 4.45e14], ["barium ions", 30, "30 seconds", 1.7e14]] as const), share = f * 6.28 * t;
      const power = Math.floor(Math.log10(share)), digits = share / 10 ** power, df = round(1 / (6.28 * t), 4);
      return {
        question: `A clock counts the swings of light that fits a jump in ${clock}. The upper step lasts about ${life}, and the light swings ${num(f)} times a second. To one part in how many is this frequency sharp, in units of 10${raised(power)}? (Δf is about 1/(2π Δt).)`,
        right: { value: digits, why: `Δf = 1/(6.28 × ${num(t)}) = ${more(df)} swings a second. And ${num(f)} / ${under(df, 4)} = ${num(digits)} × 10${raised(power)}.` },
        wrong: [
          { value: digits / 6.28, why: "You used 1/Δt for the blur. That is in radians a second. For whole swings it is 2π times smaller.", mistake: "h-or-hbar", work: [`${num(f)} × ${num(t)} = ${num(f * t)}`] },
          { value: digits / 10, why: "The digits are right, but a power of ten slipped.", mistake: "power-of-ten", work: [`${num(share / 10)}`] },
          { value: (f / 10 ** Math.floor(Math.log10(f))), why: "That is how often the light swings in one second. How sharp it is depends also on how long the step lasts.", mistake: "one-part-only", work: [`${num(f)} swings, ${num(f)} parts`] },
        ],
        typed: { unit: `× 10${raised(power)}`, hint: "First the blur of the frequency, 1/(2π Δt). Then see how many times it fits into the frequency itself." },
        solution: ["A step that lasts a time Δt gives light whose frequency is blurred by about 1/(2π Δt).", `1 / (6.28 × ${num(t)}) = ${more(df)} swings a second.`, `The light swings ${num(f)} times a second. That is ${num(f)} / ${under(df, 4)} = ${num(share)} times the blur.`],
        sense: "The age of the universe is about 4 × 10¹⁷ seconds. A clock as sharp as the best of these steps would be off by only a second or two in all that time.",
        proof: () => { const band = width(t) / (2 * Math.PI); return f / band / 10 ** power; },
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "waves-and-particles", mistakes, ideas,
  questions: {
    // An electron pushed by 150 volts has a wavelength of 0.1 nm. What is it after a push of 600 volts?
    "1wloagx": {
      idea: "momentum-and-wave", level: 2,
      typed: [
        { value: 0.025, why: "You let the wave shrink as much as the voltage grew. But the voltage gives energy, and four times the energy is only twice the momentum.", mistake: "misplaced-square", work: ["600 / 150 = 4", "0.1 / 4 = 0.025 nm"] },
        { value: 0.2, why: "The factor 2 is right, but it goes the other way. A faster electron has a shorter wave.", mistake: "went-together", work: ["Twice the momentum", "0.1 × 2 = 0.2 nm"] },
        { value: 0.4, why: "Two things slipped. More momentum makes the wave shorter, not longer, and four times the energy is only twice the momentum.", mistake: "went-together", work: ["600 / 150 = 4", "0.1 × 4 = 0.4 nm"] },
        { value: 2, why: "2 is the factor by which the momentum grows. Now use it on the wavelength of 0.1 nm.", mistake: "stopped-early", work: ["√4 = 2"] },
      ],
      solution: ["The energy an electron gets is its charge times the voltage. 600 volts are 4 times 150 volts, so it gets 4 times the energy.", "Energy of motion is p²/2m, so it goes with the square of the momentum. Since 2² = 4, the momentum is only 2 times larger.", "The dictionary says λ = h/p. Twice the momentum means half the wavelength.", "0.1 / 2 = 0.05 nm."],
      sense: "Half the width of an atom. The full calculation, with the numbers for charge and mass, gives 0.05 nm as well.",
    },
    // Halve the space a particle may occupy. By what factor does the smallest spread in momentum grow?
    ar9bqq: {
      idea: "squeezed-wave", level: 1,
      typed: [
        { value: 0.5, why: "You let the spread of the momentum shrink along with the space. Then the product would fall to a quarter, below the limit.", mistake: "went-together", work: ["Half the space, half the spread"] },
        { value: 4, why: "You squared the factor. Place and momentum are tied by a plain product. It is the energy of motion that becomes 4 times as large.", mistake: "misplaced-square", work: ["2² = 4"] },
        { value: 1, why: "It would stay the same if the spread came from our instruments. It comes from the wave, and the wave has become shorter.", mistake: "clumsy-tools", work: ["Nothing was changed at the instruments."] },
      ],
      solution: ["The best that any wave can do is Δx Δp = ħ/2, and ħ never changes.", "Δx is cut in half. For the product to stay at ħ/2, Δp must double.", "So the smallest spread in momentum grows by a factor of 2."],
      sense: "Look at the graph: a spread in place of 2 goes with 0.25 in momentum, and a spread of 1 goes with 0.50.",
    },
    // A grating has 2000 lines. You use the third order. How long must the wave train be?
    "5qpd7q": {
      idea: "long-train", level: 1,
      typed: [
        { value: 1, why: "The order is missing. In the third order each line is 3 wavelengths behind its neighbor, not one.", mistake: "one-part-only", work: ["2,000 × 0.0005 = 1 mm"] },
        { value: 6000, why: "6,000 is how many wavelengths the last line is behind the first. Multiply that by the length of one wave.", mistake: "stopped-early", work: ["3 × 2,000 = 6,000"] },
        { value: 30, why: "A power of ten slipped. 6,000 × 0.0005 is 3, for 0.0005 is half of a thousandth.", mistake: "power-of-ten", work: ["6,000 × 0.005 = 30 mm"] },
      ],
      solution: ["In the third order the wave from each line is 3 wavelengths behind the one from its neighbor.", "Over 2,000 lines that adds up to 3 × 2,000 = 6,000 wavelengths between the first and the last.", "To work together, all lines must have the same train at the same time. So the train is at least 6,000 wavelengths long.", "6,000 × 0.0005 mm = 3 mm."],
      sense: "Light needs only a hundredth of a billionth of a second for 3 mm. Trains of that length are common in the light of a thin glowing gas.",
    },
    // Is the uncertainty caused by clumsy instruments?
    "19mf3fa": {
      idea: "limit-of-nature", level: 1, options: [{ mistake: "clumsy-tools" }, { mistake: "clumsy-tools" }, null],
      solution: ["Ask whether there is something for an instrument to find. The amplitude of a particle is a wave.", "If the particle is surely in a small place, the wave is short. A short wave has no exact wavelength.", "And the wavelength is the momentum, by p = h/λ. So such a particle has no exact momentum that could be measured.", "It is the same without any light: a slit alone already spreads the momentum by about h/w."],
      sense: "No one can sing the note of a hand clap either, and nobody blames the ear.",
    },
    // The layers of a crystal are 0.2 nm apart. The wavelength is also 0.2 nm. At what angle?
    "1rfou71": {
      idea: "crystal-layers", level: 1,
      typed: [
        { value: 90, why: "The 2 is missing, so sin θ came out as 1. The wave goes down to the next layer and up again, and both ways count.", mistake: "one-part-only", work: ["0.2 × sin θ = 0.2", "sin θ = 1, so θ = 90°"] },
        { value: 60, why: "That is the angle to the upright line, or the angle by which the beam is turned. The question wants the angle to the layers.", mistake: "other-angle", work: ["90 − 30 = 60, or 2 × 30 = 60"] },
        { value: 0.5, why: "0.5 is the sine of the angle. One step is left: which angle has this sine?", mistake: "stopped-early", work: ["0.2 / 0.4 = 0.5"] },
        { value: 15, why: "You halved the angle. The rule already counts the angle between the beam and the layers, so θ itself is the answer.", mistake: "other-angle", work: ["30 / 2 = 15"] },
      ],
      solution: ["The wave from the second layer goes farther by d sin θ on the way in and by the same again on the way out.", "In the first strong beam this extra way is one wavelength: 2 d sin θ = λ.", "Put in the numbers: 2 × 0.2 × sin θ = 0.2, so sin θ = 0.2 / 0.4 = 0.5.", "The angle with the sine 0.5 is 30°."],
      sense: "Set the wavelength to 1 in the graph “Find the right angle”: the first strong beam stands at 30°.",
    },
    // Neutrons of all speeds from a reactor enter a long block of graphite.
    "1b5rhkl": {
      idea: "crystal-layers", level: 3, options: [null, { mistake: "little-balls" }, { mistake: "lost-on-the-way" }],
      solution: ["Neutrons are waves with λ = h/p. Fast ones have short waves, slow ones long waves.", "The block is a heap of tiny crystals, tilted every way. If there is any angle that fits 2 d sin θ = λ, some crystal has it, and the neutron is thrown aside.", "But sin θ is at most 1, so waves longer than 2 d = 2 × 0.335 = 0.67 nm fit nowhere.", "These long waves belong to the slowest neutrons, below about 590 m/s. They go straight through, and all the others are lost at the sides."],
      sense: "It works like a sieve. A sieve does not make the grains smaller. It only keeps back the ones that do not fit.",
    },
    // What stops an electron from falling into the nucleus?
    "5vv7i7": {
      idea: "size-of-atoms", level: 1, options: [null, { mistake: "held-off" }, { mistake: "little-balls" }],
      solution: ["Suppose the electron did fall in. Then it would be in a very small place.", "A small place means a wide spread of momentum, Δp about ħ/a, and so a large energy of motion, ħ²/(2 m a²).", "Halve the size, and this becomes 4 times as large, while the pull gives back only 2 times as much.", "So below a certain size every step inward costs more than it brings. The electron stays where the total is lowest, at about 0.053 nm."],
      sense: "Try it in the graph: at half the size the total energy has gone up from −13.6 eV to about 0.",
    },
    // A hydrogen atom on the third step falls to the second and sends out red light of 1.9 eV.
    "19pog6r": {
      idea: "energy-steps", level: 2,
      typed: [
        { value: 8.3, why: "You took one from the other. But both jumps go down, one after the other, so their energies add up.", mistake: "step-for-jump", work: ["10.2 − 1.9 = 8.3 eV"] },
        { value: 10.2, why: "That is only the second jump, from step 2 to step 1. The straight fall also has the way from 3 to 2 in it.", mistake: "one-part-only", work: ["The larger one: 10.2 eV"] },
        { value: 13.6, why: "That is how deep step 1 lies. It would be right for an electron that comes from outside the atom, from zero. This one comes only from step 3.", mistake: "step-for-jump", work: ["13.6 / 1 = 13.6 eV"] },
        { value: 1.51, why: "That is how deep step 3 lies below zero. The photon has the distance between step 3 and step 1.", mistake: "step-for-jump", work: ["13.6 / 9 = 1.51 eV"] },
      ],
      solution: ["Both atoms begin on step 3 and end on step 1. So both lose the same energy.", "The first atom loses it in two parts, 1.9 eV and then 10.2 eV.", "The second loses it all at once, so its photon has 1.9 + 10.2 = 12.1 eV.", "Check with the formula: 13.6 × (1 − 1/9) = 12.1 eV."],
      sense: "You go down the same height, whether you take the stairs one by one or jump.",
    },
    // An atom gives out only certain colors. Why?
    "1gr1o8m": {
      idea: "energy-steps", level: 1, options: [{ mistake: "little-balls" }, null, { mistake: "lost-on-the-way" }],
      solution: ["The electron in the atom is a wave that is held in a small space.", "Only certain waves fit there, as on a guitar string. Each has its own frequency, and since E = h f, its own energy.", "When the atom falls from one energy to a lower one, the light carries off just the difference.", "Only certain energies means only certain differences, and so only certain colors."],
      sense: "The electron torn free from the atom is not held any more. It can have any energy, and then the light can have any color, as in the glow of a hot wire.",
    },
    // An atom stays on an upper step for about 10⁻⁸ seconds. How blurred is its energy?
    "1s19yay": {
      idea: "blurred-steps", level: 1,
      typed: [
        { value: 41.4, why: "You used h instead of ħ, and that makes it 6.28 times too large. For a state that fades away, take ħ.", mistake: "h-or-hbar", work: ["4.14 × 10⁻¹⁵ / 10⁻⁸ = 41.4 × 10⁻⁸ eV"] },
        { value: 0.66, why: "The digits are right, but one power of ten slipped. 10⁻¹⁶ divided by 10⁻⁸ is 10⁻⁸.", mistake: "power-of-ten", work: ["−16 + 8 taken as −9"] },
        { value: 66, why: "The digits are right, but one power of ten slipped. 10⁻¹⁶ divided by 10⁻⁸ is 10⁻⁸.", mistake: "power-of-ten", work: ["−16 + 8 taken as −7"] },
        { value: 3.3, why: "You halved it. The half belongs to Δx Δp. For a state that fades away the blur is about ħ/Δt.", mistake: "h-or-hbar", work: ["6.6 / 2 = 3.3"] },
      ],
      solution: ["A state that lasts only a time Δt has an energy that is blurred by about ΔE = ħ/Δt.", "Digits: 6.6 / 1 = 6.6. Powers of ten: 10⁻¹⁶ / 10⁻⁸ = 10⁻⁸.", "So ΔE is about 6.6 × 10⁻⁸ eV."],
      sense: "The light itself has about 2 eV, thirty million times more. The line is very sharp, and yet not perfectly.",
    },
    // What did quantum mechanics really change about predicting the future?
    "1mstgzc": {
      idea: "limit-of-nature", level: 2, options: [{ mistake: "clockwork" }, null, { mistake: "wrong-limit" }],
      solution: ["In the old laws the start fixes the end. But to use that, you must know the start perfectly, and errors grow with every bounce. So in practice nobody could ever predict everything.", "In quantum mechanics even a perfect start fixes only the chances. That is new, because the chance is now in the rules and not in our ignorance.", "But the chances themselves are known very exactly, and so are energies, sizes and colors. So a lot can be predicted, and better than ever before."],
      sense: "One number of hydrogen has been measured and calculated to about twelve digits, and the two agree.",
    },
  },
};
