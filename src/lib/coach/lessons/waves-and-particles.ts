/** What stands behind the lesson "Waves and particles". See README.md in the folder above. */
import { fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { CHARGE, ELECTRON, HBAR, LIGHT, many, num, PEOPLE, PLANCK, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "went-together", habit: "scaling", name: "Let both go the same way",
    thinking: "More of one thing usually brings more of the other. That's how it goes with hours and pay, or speed and distance, so you let the two numbers here rise and fall together as well.",
    why: [
      "The pairs in this lesson sit on a seesaw. Their product is fixed, or can't drop below a limit, so when one side goes up, the other has to come down.",
      "You can hear it. A long hum has a clear pitch, but nobody can sing the note of a hand clap, because it's over too soon. The shorter the sound, the vaguer its pitch.",
      "Or look at a window. If a wider opening made light fan out more, sunlight would spread all over the room. Instead it makes a sharp, bright patch. Only very narrow openings fan it out.",
    ],
    fix: "Find the product that stays the same, such as λ × p = h. Then make one factor ten times bigger and see what the other one has to do.",
    always: "When the product is fixed, one goes up only if the other comes down.",
  },
  {
    id: "misplaced-square", habit: "scaling", name: "Put the square in the wrong place",
    thinking: "You knew there's a square somewhere in these rules, but it ended up in the wrong spot: left out where it belongs, or used where there isn't one. That happens easily, because most everyday rules have no square at all, and once you've met this one it seems to belong everywhere.",
    why: [
      "Throw a ball up twice as fast and it climbs four times as high, because its energy of motion is ½ m v², and 2² = 4. Read that backward: four times the energy means only twice the speed, and only twice the momentum. So there's a square between energy and momentum.",
      "Between momentum and wavelength there isn't one. Twice the momentum means half the wavelength. Squeeze an electron into half the space and you see both rules at once: its momentum doubles, with no square, and its energy of motion becomes four times as big.",
    ],
    fix: "Write the rule down and look for the square. That's the only place where you square the factor, or take its root if you're going backward.",
    always: "Before you pass a factor along, check the rule: is there a square in it?",
  },
  {
    id: "not-the-momentum", habit: "names", name: "Used speed or energy instead of momentum",
    thinking: "Speed, energy and momentum all grow together, so it seems that any of them should do for finding the wavelength. And as long as you only compare electrons with electrons, nothing warns you.",
    why: [
      "Suppose a bus and a ping-pong ball roll toward you at the same walking speed. You'd only step aside for one of them. What the bus has more of is momentum, mass times speed, and that's what p = h/λ is about.",
      "A proton is 1,836 times heavier than an electron, so at the same speed it has 1,836 times the momentum, and its wave is 1,836 times shorter. And a photon with the same wavelength as an electron has the same momentum, but a very different energy.",
    ],
    fix: "Work out m v first, for the particle that's actually flying, and only then turn it into a wavelength. To get a speed from a momentum, divide by the mass.",
    always: "Wavelength goes with momentum, which is mass times speed.",
  },
  {
    id: "clumsy-tools", habit: "cause", name: "Blamed the tools",
    thinking: "A better camera sharpens a blurry photo, and any ruler can be replaced by a finer one. So when something can't be known exactly, it's natural to blame our tools, or the light we look with.",
    why: [
      "Draw a single hump on paper and ask for its wavelength, the distance from crest to crest. There is no second crest. No ruler, however fine, can find a number that isn't in the drawing.",
      "The amplitude of a particle is a wave. If that wave is short, it has no single wavelength, and so no single momentum. The slit in the lesson needed no light and no instrument, and we still ran into the same limit.",
    ],
    fix: "Ask whether the thing itself has a sharp value. If its wave doesn't have one, no instrument can find it.",
    always: "First ask whether there's a sharp value at all. Then think about tools.",
  },
  {
    id: "lost-on-the-way", habit: "cause", name: "Thought the rest got lost along the way",
    thinking: "Something is missing at the end, so it looks as if it was absorbed along the way. That's exactly what happens behind a curtain or a thick wall, so it's often a good guess.",
    why: [
      "Take away everything that could absorb anything. A single atom, alone in empty space, still gives off only its own few colors. The others are missing because they were never made.",
      "With neutrons in graphite you can count. Put counters around the block, and the missing neutrons turn up at the sides. Graphite absorbs hardly any of them. The layers reflected them out, the way layers reflect waves.",
    ],
    fix: "Ask two things: was the missing part ever made, and does it come out somewhere else?",
    always: "Before you say \"lost\", ask whether it was ever there.",
  },
  {
    id: "little-balls", habit: "picture", name: "Pictured a tiny ball",
    thinking: "You pictured the particle as a tiny hard ball, one that flies straight on, slows down, lies still, or circles like a planet. Every small thing you've ever held behaves like that.",
    why: [
      "A charge going around in a circle is being shaken the whole time, and a shaken charge sends out waves, as every radio antenna shows. It would lose its energy, and the atom would collapse in about 10⁻¹¹ seconds. Your chair has lasted longer than that.",
      "If you shot tiny balls at a crystal, they'd bounce off in every direction. Electrons and neutrons come off in sharp beams, at a few exact angles, and only waves do that.",
    ],
    fix: "Small particles arrive whole, like balls, but a wave decides where they go and what energies they can have. Ask how long that wave is and whether it fits.",
    always: "With electrons and neutrons, ask about the wave before you picture a ball.",
  },
  {
    id: "held-off", habit: "everyday", name: "Looked for a push outward",
    thinking: "The electron is pulled in and yet it doesn't fall in, so it looks as if something is pushing it away. A book on a table stays up because the table pushes, and it's natural to expect the same here.",
    why: [
      "The nucleus is positive and the electron is negative, so between them there's only a pull. If they pushed each other away, atoms would fly apart on their own. In fact it takes 13.6 eV to pull a hydrogen atom apart.",
      "What keeps the electron out is a price, not a push. In half the space its momentum has to spread twice as far, and that costs four times the energy of motion, while the pull gives back only twice as much. Falling in is just too expensive.",
    ],
    fix: "Add up the two energies for a smaller size. If the total is higher, the atom won't go there on its own.",
    always: "Ask what a smaller size would cost, not what's pushing back.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One piece of the problem stood out, and you worked with that. The other pieces are easy to miss: the way out after the way in, the second energy, the order of a grating, or a jump that skips a level.",
    why: [
      "Two kids run to a wall and back, and one of them starts a meter farther away. She has to run two extra meters, one going and one coming back. The wave from a crystal's second layer has the same bad luck, so its extra distance is twice d sin θ.",
      "An atom always has two energies at once. With only the pull it would shrink to nothing, and with only the motion it would fly apart. Its size comes from the two together.",
    ],
    fix: "Follow the whole thing from start to finish, and write down every piece before you multiply or add.",
    always: "Way in and way out, motion and pull: list all the pieces first.",
  },
  {
    id: "step-for-jump", habit: "change", name: "Mixed up a level and a jump",
    thinking: "Levels, jumps and photons are all given in eV, so it's easy to take one for another. The number of a level is sitting right there, and it looks like it could be the energy of the light.",
    why: [
      "Stand on the tenth stair and hop down to the ninth. You land with the thud of one stair, not ten. Light carries off only what the atom loses, and that's the difference between two levels.",
      "A hydrogen atom in its lowest level has an energy too, −13.6 eV, and yet it gives off no light at all. So the energy of a level can't be the energy of the light.",
    ],
    fix: "Write down two energies, the one before and the one after. The light gets the difference.",
    always: "Light is a difference: upper level minus lower level.",
  },
  {
    id: "other-angle", habit: "viewpoint", name: "Measured the angle from the wrong line",
    thinking: "With mirrors and lenses you measure angles from the line that sticks straight out of the surface, and a detector shows how far the beam was turned. So it's easy for one of those angles to end up in the formula.",
    why: [
      "In Bragg's law θ is the angle between the beam and the layers. Test it with a beam that just skims along them, at θ = 0. The deeper layer adds no extra distance, and sin 0° is 0. A beam coming straight down goes 2 d farther, and sin 90° is 1. That only works if you measure from the layers.",
      "As for the turn, the beam comes in at θ on one side and leaves at θ on the other, so altogether it has been turned by 2 θ from its old direction.",
    ],
    fix: "Sketch the layers as flat lines and draw the beam. The angle between the beam and those lines is θ.",
    always: "θ is the angle to the layers, and the beam turns by twice that.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is right, and you do need it. But it's a number from the middle of the calculation, and it feels like the answer because it took some work to get there.",
    why: [
      "The unit gives it away. A momentum is in kg·m/s, a wavelength in meters, an energy in joules or eV. If the question asks for a speed and you have a momentum, there's still a step to go.",
      "A factor isn't an answer either. \"Three times as big\" only becomes a number when you say three times what.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "wrong-limit", habit: "limits", name: "Read too much or too little into it",
    thinking: "The word \"uncertainty\" sounds as if nothing were certain anymore, or as if this were some odd thing that only happens to electrons. So it's easy to think the rule says more than it does, or less.",
    why: [
      "It forbids one thing: a sharp position and a sharp momentum at the same time. Either one alone can be as sharp as you like. The colors of hydrogen are known to more than ten digits, and quantum mechanics predicts them.",
      "And chances aren't guesses. A casino doesn't know the next number, but it has a very good idea of what it will earn this year.",
      "The rule also holds for everything, even a football. But there the limit is about 10⁻³⁴ joule seconds, far below anything you could notice.",
    ],
    fix: "Say the whole rule: position and momentum of one thing, both sharp, at the same time. Everything else is allowed.",
    always: "Only both sharp at once is forbidden. Chances can still be known exactly.",
  },
  {
    id: "clockwork", habit: "names", name: "Took \"fixed\" to mean \"can be known\"",
    thinking: "The old laws run like a clock: if you know the present, the future follows. So it seems that people could work out the future, if only they measured a little better or calculated a little longer.",
    why: [
      "Think of a lottery drum full of tumbling balls. Every bounce follows Newton's laws as closely as anyone can measure, and still nobody has ever worked out the winning numbers, because the tiniest difference at the start grows with every bounce.",
      "So \"fixed\" and \"can be known\" are two different things. To use the clockwork you'd have to know the start perfectly, and nobody ever could. What quantum mechanics adds is that even a perfect start would give you only chances.",
    ],
    fix: "Ask how fast a small error grows. If it's multiplied at every step, measuring better only buys you a few more steps.",
    always: "Fixed by the laws doesn't mean that anyone can work it out.",
  },
  {
    id: "someone-must-look", habit: "cause", name: "Thought somebody has to be watching",
    thinking: "You've probably heard that watching changes what electrons do. So it sounds as if a person who looks, or who knows, is what makes the difference.",
    why: [
      "Lightning strikes a beach at night with nobody around. Years later the tubes of melted sand are still in the ground. The sand kept the record, and it didn't need anyone's eyes for that.",
      "In the lab, what makes the difference is a lamp, a counter, or a single atom knocked out of place. Lock the door and send everybody home, and in the morning the counts are the same.",
    ],
    fix: "Replace the person with a machine that nobody reads. If that changes your answer, the person got in by mistake.",
    always: "Marks count, not people: did anything in the world end up different?",
  },
  {
    id: "power-of-ten", habit: "units", name: "Lost a power of ten",
    thinking: "There are nanometers, millimeters and numbers like 10⁻³⁴ all in the same problem, and somewhere between them a factor of ten slipped away. The digits came out right, which makes it hard to notice.",
    why: [
      "A nanometer is 10⁻⁹ m, so it takes a million of them to make a millimeter. Atoms are about 0.1 nm across, light waves about 500 nm, and a hair about 80,000 nm. If your electron wave is as long as a hair is thick, you've lost some powers of ten.",
      "And the mistake is never a small one. If you mix up micrometers and nanometers, your answer is a thousand times too big or too small.",
    ],
    fix: "Turn every length into meters first, and keep track of the powers of ten separately from the digits.",
    always: "Digits first, powers of ten second, then compare with the size of an atom.",
  },
  {
    id: "h-or-hbar", habit: "names", name: "Mixed up h and ħ",
    thinking: "The two letters look alike, and both get called Planck's constant. So it's easy to take one for the other, or to lose a 2π or a half, or to put one in where it doesn't belong.",
    why: [
      "h goes with whole waves: in E = h f you count full swings per second, and in p = h/λ you use the length of one whole wave. ħ goes with radians, and there are 2π of them in a full turn, about 6.28. That's why ħ is h/2π.",
      "A wheel that turns 10 times a second turns through 62.8 radians a second. It's the same wheel, just counted differently. If you mix the two ways of counting, your answer is off by a factor of 6.28.",
    ],
    fix: "For whole waves or swings, use h. For radians, and for the limits Δx Δp ≥ ħ/2 and ΔE Δt about ħ, use ħ.",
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
    spot: "You have a particle or a photon and want its wavelength: after a push by a voltage, at a given speed, or compared with a heavier particle.",
    teach: [
      "Picture two people walking the same 6 meters. One takes long, slow strides and the other takes lots of short, quick steps. For matter waves, the number of steps in each meter is the momentum. Many waves in a meter means short waves and a lot of momentum. That's all p = h/λ says, and the h is only there to turn \"waves per meter\" into kilograms times meters per second.",
      "Since p × λ is always the same h, the two sit on a seesaw. Three times the momentum means a third of the wavelength.",
      "A voltage gives the particle energy, and that's where a square comes in, because energy of motion is p²/2m. Push an electron with 9 times the voltage and it gets 9 times the energy, but only 3 times the momentum, since 3² = 9. So its wave gets 3 times shorter, not 9 times.",
      "And don't forget which particle is flying. A heavy one needs less speed for the same momentum, so at the same speed its wave is much shorter.",
    ],
    see: {
      demo: { plot: "finestripes" },
      guess: "These stripes come from electrons passing through two slits, and the distance between them goes with the wavelength. Read it off at momentum 1. If you make the momentum 4 times as big, will the stripes move apart or closer together, and by how much?",
      saw: "The distance drops from 3.00 to 0.75, a quarter of what it was. At momentum 2 it's 1.50, which is half. Momentum times stripe distance always gives 3, just as momentum times wavelength always gives h.",
    },
    plan: [
      "Ask what's flying, because its mass matters as much as its speed.",
      "Find the momentum. From a speed it's m v, and from an energy of motion it's √(2 m × energy).",
      "Then λ = h/p. More momentum means a shorter wave.",
      "If you only need a factor, follow it along: energy, then the root for momentum, then one over that for the wavelength.",
      "Compare your result with an atom, which is about 0.1 nm across.",
    ],
    say: {
      ask: "A friend says: \"Four times the voltage gives the electron four times the energy, so its wave is four times shorter.\" Where does your friend go wrong?",
      points: ["Four times the voltage really does give four times the energy", "Energy goes with the square of the momentum", "So the momentum only doubles", "The wavelength is h over the momentum, so it's cut in half"],
      model: "The first half is right: four times the voltage gives four times the energy. But the wavelength goes with momentum, not with energy, and energy grows with the square of the momentum. So four times the energy takes only twice the momentum, and twice the momentum means half the wavelength.",
    },
    step: "Work one through",
    before: { lesson: "quantum-behavior", what: "why electrons have a wavelength at all, and what the stripes behind two slits show" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 3);
        if (kind <= 1) {
          const [thing, waves] = r.pick([["An electron", [0.1, 0.12, 0.15, 0.2, 0.24, 0.3]], ["A neutron", [0.12, 0.15, 0.18, 0.3, 0.6]], ["A helium atom", [0.05, 0.06, 0.1, 0.12]], ["An X-ray photon", [0.06, 0.12, 0.15, 0.3]], ["A proton", [0.02, 0.03, 0.06, 0.12]]] as const);
          const wave = r.pick(waves), k = r.pick([2, 3, 4, 5, 6, 10]), more = r.chance(0.65), next = more ? wave / k : wave * k;
          return {
            question: `${thing} has a wavelength of ${wave} nm. Then its momentum becomes ${k} times ${more ? "bigger" : "smaller"}. What's the wavelength now?`,
            right: { value: next, why: `Momentum times wavelength is always h. So if the momentum gets ${k} times ${more ? "bigger" : "smaller"}, the wave gets ${k} times ${more ? "shorter" : "longer"}: ${wave} ${more ? "/" : "×"} ${k} = ${num(next)} nm.` },
            wrong: [
              { value: more ? wave * k : wave / k, why: `You made the wave ${more ? "longer" : "shorter"} along with the ${more ? "bigger" : "smaller"} momentum. But their product is fixed, so they go opposite ways.`, mistake: "went-together", work: [`${wave} ${more ? "×" : "/"} ${k} = ${num(more ? wave * k : wave / k)} nm`] },
              { value: more ? wave / k ** 2 : wave * k ** 2, why: "There's no square between momentum and wavelength. You only need one when you're given the energy.", mistake: "misplaced-square", work: [`${k}² = ${k * k}`, `${wave} ${more ? "/" : "×"} ${k * k} = ${num(more ? wave / k ** 2 : wave * k ** 2)} nm`] },
            ],
            typed: { unit: "nm", hint: "p = h/λ, so p × λ never changes. If one factor changes, what does the other one have to do?" },
            solution: ["Momentum times wavelength is Planck's constant, and that never changes.", `The momentum is ${k} times ${more ? "bigger" : "smaller"}, so the wavelength has to be ${k} times ${more ? "smaller" : "bigger"}.`, `${wave} ${more ? "/" : "×"} ${k} = ${num(next)} nm.`],
            sense: `With ${more ? "more" : "less"} momentum there are ${more ? "more" : "fewer"} waves in each meter, so each one is ${more ? "shorter" : "longer"}.`,
            proof: () => oneTurn((oneTurn(1e-24) / (wave * 1e-9)) * 1e-24 * (more ? k : 1 / k)) * 1e9,
          };
        }
        if (kind === 2) {
          const [color, f] = r.pick([["red light", 4.3], ["red light", 4.5], ["orange light", 4.9], ["yellow light", 5.1], ["green light", 5.5], ["green light", 5.7], ["blue light", 6.3], ["blue light", 6.5], ["violet light", 7], ["violet light", 7.3], ["infrared light", 3], ["ultraviolet light", 9], ["ultraviolet light", 12]] as const), E = f * 0.66;
          return {
            question: `A beam of ${color} has a frequency of ${f} × 10¹⁴ per second. How much energy does one of its photons carry, in units of 10⁻¹⁹ joules? Use h = 6.6 × 10⁻³⁴ joule seconds.`,
            right: { value: E, why: `E = h f = 6.6 × 10⁻³⁴ × ${f} × 10¹⁴, which is ${num(E)} × 10⁻¹⁹ joules.` },
            wrong: [
              { value: E / TURN, why: "You used ħ, which is h/2π. That one goes with radians. For whole swings per second, use h.", mistake: "h-or-hbar", work: [`1.05 × 10⁻³⁴ × ${f} × 10¹⁴ = ${num(E / TURN)} × 10⁻¹⁹ J`] },
              { value: E * 10, why: "Your digits are right, but a power of ten slipped. 10⁻³⁴ × 10¹⁴ is 10⁻²⁰, and 6.6 × " + f + " is more than 10.", mistake: "power-of-ten", work: [`6.6 × ${f} = ${num(E * 10)}`, "Then read as units of 10⁻¹⁹"] },
              { value: E / 10, why: "Your digits are right, but a power of ten slipped. When you go from units of 10⁻²⁰ to units of 10⁻¹⁹, the number gets 10 times smaller, not 100 times.", mistake: "power-of-ten", work: [`${num(6.6 * f, 4)} × 10⁻²⁰ taken as ${num(E / 10)} × 10⁻¹⁹`] },
            ],
            typed: { unit: "× 10⁻¹⁹ J", hint: "E = h f. Multiply the digits, add the powers of ten, then write the result in units of 10⁻¹⁹." },
            solution: ["The dictionary says E = h f. A frequency in full swings per second goes with h, not with ħ.", `Digits: 6.6 × ${f} = ${num(6.6 * f, 4)}. Powers of ten: 10⁻³⁴ × 10¹⁴ = 10⁻²⁰.`, `So E = ${num(6.6 * f, 4)} × 10⁻²⁰ J, which is ${num(E)} × 10⁻¹⁹ J.`],
            sense: `One electron volt is 1.6 × 10⁻¹⁹ J, so this photon carries about ${num(E / 1.602, 2)} eV. Photons of visible light have between 1.7 and 3.2 eV.`,
            proof: () => (HBAR * 2 * Math.PI * f * 1e14) / 1e-19,
          };
        }
        const [thing, p] = r.pick([["An electron in an old television tube", r.pick([50, 60, 70, 80])], ["An electron in an electron microscope", r.pick([170, 200, 250, 280])], ["A slow electron", r.pick([1.5, 2, 2.5, 3, 4, 5])], ["A neutron from a reactor", r.pick([2, 2.5, 3, 4, 5])], ["A helium atom in a cold beam", r.pick([5, 6, 8, 10])]] as const), wave = 0.66 / p;
        return {
          question: `${thing} has a momentum of ${p} × 10⁻²⁴ kg·m/s. How long is its wave, in nanometers? Use h = 6.6 × 10⁻³⁴ joule seconds. A nanometer is 10⁻⁹ m.`,
          right: { value: wave, why: `λ = h/p = 6.6 × 10⁻³⁴ / (${p} × 10⁻²⁴) = ${num(wave * 1e-9)} m, which is ${num(wave)} nm.` },
          wrong: [
            { value: wave / TURN, why: "You used ħ instead of h. For the length of a whole wave you need h.", mistake: "h-or-hbar", work: [`1.05 × 10⁻³⁴ / (${p} × 10⁻²⁴) = ${num((wave / TURN) * 1e-9)} m`] },
            { value: wave * 10, why: "A power of ten slipped on the way from meters to nanometers.", mistake: "power-of-ten", work: [`6.6 × 10⁻³⁴ / (${p} × 10⁻²⁴) taken as ${num(wave * 1e-8)} m`] },
            { value: p / 0.66, why: "Your fraction is upside down. More momentum has to give a shorter wave.", mistake: "went-together", work: [`${p} / 0.66 = ${num(p / 0.66)}`] },
          ],
          typed: { unit: "nm", hint: "λ = h/p. Divide the digits, and subtract the powers of ten: −34 − (−24) = −10." },
          solution: ["We already have the momentum, so one step is enough: λ = h/p.", `Digits: 6.6 / ${p} = ${num(6.6 / p)}. Powers of ten: 10⁻³⁴ / 10⁻²⁴ = 10⁻¹⁰.`, `So λ = ${num(6.6 / p)} × 10⁻¹⁰ m. A nanometer is 10⁻⁹ m, ten times bigger, so this is ${num(wave)} nm.`],
          sense: wave > 0.2 ? "An atom is about 0.1 nm across, so this wave is as long as a few atoms side by side." : wave > 0.05 ? "An atom is about 0.1 nm across, so this wave is about as long as an atom is wide." : "An atom is about 0.1 nm across. This wave is much shorter than that, so it can show details inside a crystal.",
          proof: () => oneTurn(p * 1e-24) * 1e9,
        };
      }
      if (level === 2) {
        const kind = r.int(0, 3), who = r.pick(["An electron", "An electron in a microscope", "An electron from a hot wire"]);
        const V1 = r.pick([25, 40, 50, 60, 75, 100, 120, 150, 200, 300, 400, 600, 1000]), k = r.pick([2, 3, 4, 5]), up = r.chance(0.7), V2 = up ? V1 * k * k : V1 / (k * k), wave = round(1.2264 / Math.sqrt(V1), 3), next = up ? wave / k : wave * k;
        if (V2 < 6 || V1 / k === 1 || V2 > 10000 || !Number.isInteger(V2 * 4)) return null;
        if (kind <= 1) return {
          question: `${who} gets a push of ${num(V1)} volts and then has a wavelength of ${num(wave)} nm. What would the wavelength be after a push of ${num(V2)} volts?`,
          right: { value: next, why: `${up ? `${k * k} times` : `1/${k * k} of`} the energy means ${up ? `${k} times` : `1/${k} of`} the momentum, because ${k}² = ${k * k}. So the wave is ${k} times ${up ? "shorter" : "longer"}: ${num(next)} nm.` },
          wrong: [
            { value: up ? wave / k ** 2 : wave * k ** 2, why: `You changed the wave by as much as the voltage. But a voltage gives energy, and energy goes with the square of the momentum.`, mistake: "misplaced-square", work: [`${num(V2)} / ${under(V1)} = ${num(V2 / V1)}`, `${num(wave)} / ${under(V2 / V1)} = ${num(up ? wave / k ** 2 : wave * k ** 2)} nm`] },
            { value: up ? wave * k : wave / k, why: `The factor ${k} is right, but it goes the other way. ${up ? "More" : "Less"} momentum means a ${up ? "shorter" : "longer"} wave.`, mistake: "went-together", work: [`${num(wave)} ${up ? "×" : "/"} ${k} = ${num(up ? wave * k : wave / k)} nm`] },
            { value: k, why: `${k} is the factor by which the momentum changes. Now use it on the wavelength.`, mistake: "stopped-early", work: [`√${num(k * k)} = ${k}`] },
          ],
          typed: { unit: "nm", hint: "How many times the energy does it get? How many times the momentum is that? And what does that do to the wavelength?" },
          solution: [`The energy is the charge times the voltage, so it changes by the same factor as the voltage: ${num(V2)} / ${under(V1)} = ${up ? k * k : `1/${k * k}`}.`, `Energy goes with the square of the momentum, so the momentum changes by the root of that: ${up ? k : `1/${k}`}.`, `Since λ = h/p, the wavelength changes the other way: ${num(wave)} ${up ? "/" : "×"} ${k} = ${num(next)} nm.`],
          sense: `${up ? "Faster" : "Slower"} electrons have ${up ? "shorter" : "longer"} waves. ${next < 0.05 ? "This one is shorter than an atom is wide, and electron microscopes go much further, with voltages above 100,000." : next > 0.25 ? "This one is as long as a few atoms side by side." : "This one is about the size of an atom."}`,
          proof: () => (PLANCK / (ELECTRON * pushed(V2, ELECTRON))) * 1e9,
        };
        if (kind === 2) return {
          question: `${who} gets a push of ${num(V1)} volts and has a wavelength of ${num(wave)} nm. What voltage would make the wave ${k} times ${up ? "shorter" : "longer"}?`,
          right: { value: V2, why: `To make the wave ${k} times ${up ? "shorter" : "longer"} you need ${up ? `${k} times` : `1/${k} of`} the momentum. Energy goes with its square, so that takes ${up ? `${k * k} times` : `1/${k * k} of`} the energy: ${num(V2)} volts.` },
          wrong: [
            { value: up ? V1 * k : V1 / k, why: `That gives ${up ? `${k} times` : `1/${k} of`} the energy, but then the momentum changes only by a factor of √${k} = ${num(Math.sqrt(k))}.`, mistake: "misplaced-square", work: [`${num(V1)} ${up ? "×" : "/"} ${k} = ${num(up ? V1 * k : V1 / k)} volts`] },
            { value: up ? V1 / k ** 2 : V1 * k ** 2, why: `You went the wrong way. A ${up ? "shorter" : "longer"} wave needs ${up ? "more" : "less"} momentum, so a ${up ? "stronger" : "weaker"} push.`, mistake: "went-together", work: [`${num(V1)} ${up ? "/" : "×"} ${k * k} = ${many(up ? V1 / k ** 2 : V1 * k ** 2, "volt")}`] },
            { value: up ? V1 / k : V1 * k, why: `Two things slipped: the direction, and the square between momentum and energy.`, mistake: "went-together", work: [`${num(V1)} ${up ? "/" : "×"} ${k} = ${num(up ? V1 / k : V1 * k)} volts`] },
          ],
          typed: { unit: "volts", hint: "Work backward: wavelength, momentum, energy, voltage. One of these steps has a square in it." },
          solution: [`λ = h/p, so a wave ${k} times ${up ? "shorter" : "longer"} means a momentum ${k} times ${up ? "bigger" : "smaller"}.`, `The energy of motion is p²/2m, so it changes by a factor of ${k}² = ${k * k}.`, `That energy is charge times voltage, so the voltage changes by the same factor: ${num(V1)} ${up ? "×" : "/"} ${k * k} = ${num(V2)} volts.`],
          sense: `The square makes ${up ? "short waves expensive: a slightly shorter one already takes a lot more voltage" : "long waves cheap: all it takes is a very slow electron"}.`,
          proof: () => solve((v) => pushed(v, ELECTRON) - (up ? k : 1 / k) * pushed(V1, ELECTRON), 0.5, 20000),
        };
        const V = r.pick([20, 30, 45, 54, 65, 80, 90, 110, 130, 180, 220, 250, 350, 500, 700, 800, 900, 1200, 2000]), E = QE * V, p = round(Math.sqrt(2 * ME * E), 4), now = (H / p) * 1e9;
        return {
          question: `You push an electron with ${num(V)} volts. How long is its wave, in nanometers? Its charge is 1.6 × 10⁻¹⁹ coulombs, its mass is 9.1 × 10⁻³¹ kg, and h is 6.6 × 10⁻³⁴ joule seconds.`,
          right: { value: now, why: `The energy is ${num(E)} J, so the momentum is √(2 m × energy) = ${more(p)} kg·m/s. Dividing h by that gives ${num(now * 1e-9)} m, or ${num(now)} nm.` },
          wrong: [
            { value: now * Math.sqrt(2), why: "You lost the 2 under the root. The energy of motion is p²/2m, so p² is twice the mass times the energy.", mistake: "one-part-only", work: [`p = √(9.1 × 10⁻³¹ × ${num(E)}) = ${num(p / Math.sqrt(2))}`, `λ = ${num(now * Math.sqrt(2) * 1e-9)} m`] },
            { value: now / TURN, why: "You used ħ. For a whole wavelength you need h.", mistake: "h-or-hbar", work: [`1.05 × 10⁻³⁴ / ${under(p, 4)} = ${num((now * 1e-9) / TURN)} m`] },
            { value: now * 10, why: "Your digits are right, but a power of ten got lost, maybe when 10⁻¹⁰ m became nanometers.", mistake: "power-of-ten", work: [`${num(now * 1e-9)} m written as ${num(now * 10)} nm`] },
          ],
          typed: { unit: "nm", hint: "Three steps: energy = charge × voltage, then p = √(2 m × energy), then λ = h/p." },
          solution: [`The push gives it an energy of 1.6 × 10⁻¹⁹ × ${num(V)} = ${num(E)} joules.`, `The energy of motion is p²/2m, so p² = 2 × 9.1 × 10⁻³¹ × ${num(E)} = ${num(p * p)}.`, `Taking the root, p = ${more(p)} kg·m/s.`, `λ = h/p = 6.6 × 10⁻³⁴ / ${under(p, 4)} = ${num(now * 1e-9)} m, which is ${num(now)} nm.`],
          sense: `In the lesson, 150 volts gave 0.1 nm. Here ${V > 150 ? "the voltage is higher and the wave is shorter" : "the voltage is lower and the wave is longer"}, so that fits.`,
          proof: () => (PLANCK / (ELECTRON * pushed(V, ELECTRON))) * 1e9,
        };
      }
      const kind = r.int(0, 3);
      if (kind <= 1) {
        const [heavy, M] = r.pick([["proton", 1836], ["heavy hydrogen nucleus", 3670], ["helium atom missing one electron", 7295], ["muon, a heavy relative of the electron,", 207]] as const), sameSpeed = kind === 0, wave = r.pick([0.1, 0.12, 0.15, 0.2, 0.25, 0.3]), f = sameSpeed ? M : Math.sqrt(M), unit = sameSpeed ? 1e6 : 1e3, next = (wave / f) * unit, V = round(1.504 / wave ** 2, 3);
        return {
          question: `${sameSpeed ? `An electron and a ${heavy} fly at the same speed` : `You push an electron with ${num(V)} volts, and then a ${heavy} with the same voltage. Both have the same amount of charge`}. The electron's wave is ${wave} nm long. The other particle is ${num(M)} times heavier. How long is its wave, in ${sameSpeed ? "millionths" : "thousandths"} of a nanometer?`,
          right: { value: next, why: sameSpeed ? `At the same speed, ${num(M)} times the mass means ${num(M)} times the momentum. So the wave is ${num(M)} times shorter.` : `The same voltage gives the same energy. Since p = √(2 m × energy), the momentum is √${num(M)} = ${num(f)} times bigger, and the wave is ${num(f)} times shorter.` },
          wrong: [
            { value: wave * unit, why: sameSpeed ? "The same speed isn't the same momentum. The mass counts just as much." : "The same energy isn't the same momentum. With the same energy, a heavier particle has more momentum.", mistake: "not-the-momentum", work: [`Both waves are ${wave} nm long.`] },
            sameSpeed
              ? { value: (wave / Math.sqrt(M)) * unit, why: "You took a root. That's right when the energies are equal. Here the speeds are equal, and p = m v has no square in it.", mistake: "misplaced-square" as const, work: [`√${num(M)} = ${num(Math.sqrt(M))}`, `${wave} / ${under(Math.sqrt(M))} = ${num(wave / Math.sqrt(M))} nm, which is ${num((wave / Math.sqrt(M)) * unit)} millionths of a nm`] }
              : { value: (wave / M) * unit, why: "You divided by the full mass ratio, which would be right at equal speeds. At equal energies the heavy particle is slower, so only the root of the ratio is left.", mistake: "misplaced-square" as const, work: [`${wave} / ${under(M)} = ${num(wave / M)} nm, which is ${num((wave / M) * unit)} thousandths of a nm`] },
            { value: f, why: `${num(f)} is the ratio of the two momenta. The question asks for the wavelength.`, mistake: "stopped-early", work: [sameSpeed ? `${num(M)} times the momentum` : `√${num(M)} = ${num(f)}`] },
          ],
          typed: { unit: `× 10${sameSpeed ? "⁻⁶" : "⁻³"} nm`, hint: sameSpeed ? "p = m v, and the speeds are equal. So how do the momenta compare?" : "The energies are equal, and p² is 2 m times the energy. So how do the momenta compare?" },
          solution: sameSpeed
            ? ["The wavelength depends on the momentum, and p = m v.", `The speeds are equal and the mass is ${num(M)} times bigger, so the momentum is ${num(M)} times bigger.`, `That makes the wave ${num(M)} times shorter: ${wave} / ${under(M)} = ${num(next * 1e-6)} nm, or ${num(next)} millionths of a nanometer.`]
            : ["The voltage and the amount of charge are the same, so the energy is the same.", `p² = 2 m × energy. With ${num(M)} times the mass, p² is ${num(M)} times bigger, so p is √${num(M)} = ${num(f)} times bigger.`, `That makes the wave ${num(f)} times shorter: ${wave} / ${under(f)} = ${num(next * 1e-3)} nm, or ${num(next)} thousandths of a nanometer.`],
          sense: "Heavy things have short waves. That's why nobody has ever seen a football bend around a corner like a wave.",
          proof: () => {
            const v = pushed(V, ELECTRON);
            return (sameSpeed ? oneTurn(M * ELECTRON * v) : oneTurn(M * ELECTRON * pushed(V, M * ELECTRON))) * 1e9 * unit;
          },
        };
      }
      if (kind === 2) {
        const V = r.pick([40, 50, 60, 80, 100, 120, 150, 200, 250, 300, 400, 500, 600, 800, 1000]), wave = round(1.2264 / Math.sqrt(V), 3), photon = 1.242 / wave;
        return {
          question: `An electron pushed by ${num(V)} volts has an energy of ${num(V)} eV and a wavelength of ${num(wave)} nm. An X-ray photon has the same wavelength. How much energy does the photon carry, in thousands of eV? Light travels at 3 × 10⁸ m/s, and h is 4.14 × 10⁻¹⁵ eV seconds.`,
          right: { value: photon, why: `Its frequency is f = c/λ, so E = h c/λ. That's ${num(photon * 1000)} eV, far more than the electron has. The two have the same momentum, but not the same energy.` },
          wrong: [
            { value: V / 1000, why: "The same wavelength means the same momentum, not the same energy. For an electron the energy is p²/2m, but for a photon it's p c.", mistake: "not-the-momentum", work: [`Both have ${num(V)} eV.`] },
            { value: photon / 6.28, why: "You used ħ with the frequency. Full swings per second go with h.", mistake: "h-or-hbar", work: [`${num(photon)} / 6.28 = ${num(photon / 6.28)}`] },
            { value: photon * 10, why: "A power of ten slipped. A nanometer is 10⁻⁹ m.", mistake: "power-of-ten", work: [`f = 3 × 10⁸ / (${num(wave)} × 10⁻⁹) = ${num(3e17 / wave)}, and then one zero too many`] },
          ],
          typed: { unit: "thousand eV", hint: "For light the frequency is f = c/λ. Then E = h f." },
          solution: ["The dictionary works for both, so the same λ gives the same p = h/λ. But their energies differ, so we have to work out the photon's separately.", `A wave ${num(wave)} nm long that travels at 3 × 10⁸ m/s has a frequency of f = 3 × 10⁸ / (${num(wave)} × 10⁻⁹) = ${more(3e17 / wave)} per second.`, `E = h f = 4.14 × 10⁻¹⁵ × ${more(3e17 / wave)} = ${num(photon * 1000)} eV.`, `That's ${num(photon)} thousand eV.`],
          sense: `So to look at atoms you need X-rays made with tens of thousands of volts, or electrons with just a few hundred. This photon carries ${num((photon * 1000) / V, 2)} times the electron's energy.`,
          // Another way: from the electron's momentum, found by pushing it step by step, and E = p c.
          proof: () => (ELECTRON * pushed(V, ELECTRON) * LIGHT) / CHARGE / 1000,
        };
      }
      const [name, m] = r.pick([["a molecule of 60 carbon atoms", 1.2], ["a molecule of 70 carbon atoms", 1.4], ["a large blue dye molecule", 0.85], ["a big molecule used to test quantum mechanics", 2.2], ["a molecule of chlorophyll", 1.48]] as const), v = r.pick([100, 120, 150, 180, 200, 220, 250]), L = r.pick([1, 1.25, 1.5, 2]), wave = round((H / (m * 1e-24 * v)) * 1e12, 4), stripes = (wave * L) / 0.1;
      return {
        question: `In a lab, ${name}, with a mass of ${m} × 10⁻²⁴ kg, flies at ${v} m/s through slits that are 100 nm apart. At a distance L behind them, the bright stripes are λ L/d apart, where d is the spacing of the slits. With L = ${L} m, how far apart are the stripes, in micrometers? Use h = 6.6 × 10⁻³⁴ joule seconds.`,
        right: { value: stripes, why: `λ = h/(m v) = ${more(wave * 1e-12)} m. Then λ L/d = ${num(stripes * 1e-6)} m, or ${num(stripes)} micrometers.` },
        wrong: [
          { value: stripes / TURN, why: "You used ħ for the wavelength. For a whole wave you need h.", mistake: "h-or-hbar", work: [`λ = 1.05 × 10⁻³⁴ / (${m} × 10⁻²⁴ × ${v}) = ${more((wave * 1e-12) / TURN)} m`, `${more((wave * 1e-12) / TURN)} × ${L} / 10⁻⁷ = ${num((stripes / TURN) * 1e-6)} m`] },
          { value: stripes * 10, why: "A power of ten slipped. 100 nm is 10⁻⁷ m, and a micrometer is 10⁻⁶ m.", mistake: "power-of-ten", work: [`${more(wave * 1e-12)} × ${L} / 10⁻⁸ = ${num(stripes * 1e-5)} m`] },
          { value: wave, why: `That's the wavelength, in units of 10⁻¹² m. There's one step left, from the wavelength to the stripes.`, mistake: "stopped-early", work: [`λ = ${more(wave * 1e-12)} m`] },
        ],
        typed: { unit: "micrometers", hint: "Find the momentum m v first, then λ = h/p, then λ L/d with everything in meters." },
        solution: [`The momentum is ${m} × 10⁻²⁴ × ${v} = ${more(m * 1e-24 * v)} kg·m/s.`, `λ = h/p = 6.6 × 10⁻³⁴ / ${under(m * 1e-24 * v, 4)} = ${more(wave * 1e-12)} m.`, `The slits are 100 nm = 10⁻⁷ m apart, so the stripes are ${more(wave * 1e-12)} × ${L} / 10⁻⁷ = ${num(stripes * 1e-6)} m apart.`, `A micrometer is 10⁻⁶ m, so that's ${num(stripes)} micrometers.`],
        sense: "The wave is more than a hundred times shorter than the molecule itself, and you can still see the stripes. People have been doing experiments like this since 1999.",
        // Another way: find the spot beside the middle where the second path is just one wave longer.
        proof: () => { const lam = oneTurn(m * 1e-24 * v), d = 1e-7; return solve((x) => Math.hypot(L, x + d / 2) - Math.hypot(L, x - d / 2) - lam, 0, 1e-2) * 1e6; },
      };
    },
  },
  {
    id: "squeezed-wave", name: "Short in space, wide in momentum",
    spot: "Something is kept in a small space or passes through a narrow slit, and you want to know how much its momentum, speed or direction has to spread.",
    teach: [
      "Draw a wave on a strip of paper and keep cutting the strip shorter. With a hundred crests on it, you can say very precisely how long one wave is. With three crests you're starting to guess, and with a single hump the question has no answer. There's nothing wrong with your ruler. A short piece of wave just doesn't have one wavelength.",
      "For a particle, the wavelength tells you the momentum. So a particle that's definitely in a small space doesn't have one momentum, it has a spread of them. The best any wave can do is Δx Δp = ħ/2, so half the space means twice the spread.",
      "How fast is it moving around in there? Divide the spread in momentum by the mass. For an electron in a space the size of an atom, you get more than 500 kilometers a second. For a grain of sand, you get nothing anyone could ever notice.",
      "A slit does the same thing to a beam. It pins down the sideways position to its width w, and the beam pays for that with a sideways momentum of about h/w. That's why a narrower slit makes a wider fan.",
    ],
    see: {
      demo: { plot: "packet" },
      guess: "Set the length of the wave train to 6 and count the crests. Then guess what the smallest spread in momentum will be when you shorten the train to 0.5. After that, try to find a length where both spreads are small.",
      saw: "At 6 the spread in momentum is 0.08. At 0.5 it's 1.00, twelve times as much for a train twelve times shorter. The product stays at 0.50 for every length, so there's no setting where both are small.",
    },
    plan: [
      "Find the pair that belongs together: position and momentum along the same direction.",
      "Their product is at least ħ/2, so if one shrinks by some factor, the smallest the other can be grows by the same factor.",
      "If you need a number, use Δp = ħ / (2 Δx).",
      "For the speed, divide by the mass. For how far it drifts, multiply that speed by the time.",
      "For a slit, the fan has an angle of about λ/w.",
    ],
    say: {
      ask: "Why does a beam of electrons fan out more when you send it through a narrower slit?",
      points: ["Going through the slit pins down the sideways position to the width of the slit", "A narrower slit pins it down better", "Then the sideways momentum has to be spread more widely", "More sideways momentum means a wider fan"],
      model: "If an electron gets through, it was in the slit, so I know its sideways position to within the width of the slit. But a short piece of wave can't have one exact momentum. So behind the slit the sideways momentum is spread out, by about h divided by the width. The narrower the slit, the bigger that spread, and the more the electrons fly off to the sides.",
    },
    step: "A wave has to be somewhere",
    before: { lesson: "diffraction", what: "how waves spread out behind a narrow opening" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [thing, place, sizes] = r.pick([["An electron", "in a speck of crystal", [2, 4, 5, 8, 10]], ["An atom", "in a trap made of light", [200, 300, 500, 800]], ["A neutron", "in a very thin layer", [10, 20, 40]], ["An electron", "in a long molecule", [0.5, 1, 2]]] as const);
        const k = r.pick([2, 3, 4, 5, 8, 10, 20]), dx = r.pick(sizes), tight = r.chance(0.6);
        if (r.chance(0.65)) return {
          question: `${thing} is kept ${place}, with a spread in position of ${dx} nm. Then the space is made ${k} times ${tight ? "smaller" : "bigger"}. By what factor does the smallest possible spread in its momentum change?`,
          right: { text: `It gets ${k} times ${tight ? "bigger" : "smaller"}`, value: tight ? k : 1 / k, why: `The smallest possible Δx Δp is always the same. If one factor is ${k} times ${tight ? "smaller" : "bigger"}, the other has to be ${k} times ${tight ? "bigger" : "smaller"}.` },
          wrong: [
            { text: `It gets ${k} times ${tight ? "smaller" : "bigger"}`, value: tight ? 1 / k : k, why: "You let both go the same way. Then the product couldn't stay the same. They sit on a seesaw, so when one goes down, the other goes up.", mistake: "went-together", work: [`Space ${k} times ${tight ? "smaller" : "bigger"}, momentum spread ${k} times ${tight ? "smaller" : "bigger"}`] },
            { text: `It gets ${k * k} times ${tight ? "bigger" : "smaller"}`, value: tight ? k * k : 1 / (k * k), why: "There's no square in Δx Δp ≥ ħ/2. The energy of motion would change by this much, but not the momentum.", mistake: "misplaced-square", work: [`${k}² = ${k * k}`] },
            { text: "It stays the same", value: 1, why: "It would, if the spread came from our tools. But it comes from the wave itself, and the wave has changed.", mistake: "clumsy-tools" },
          ],
          solution: ["The best a wave can do is Δx Δp = ħ/2, and that number never changes.", `Δx gets ${k} times ${tight ? "smaller" : "bigger"}.`, `So the smallest Δp gets ${k} times ${tight ? "bigger" : "smaller"}.`],
          sense: tight ? "A shorter piece of wave has fewer crests to count, so its wavelength is vaguer." : "A longer piece of wave has more crests to count, so its wavelength is sharper.",
          proof: () => momentumSpread(tight ? dx / k : dx * k) / momentumSpread(dx),
        };
        const x = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1.25, 1.6, 2, 2.5, 4, 5]), p = 0.5 / x;
        return {
          question: `In units where ħ = 1, a wave train has a spread in position of ${x}, as in the graph “Squeeze the wave”. What's the smallest possible spread in its momentum?`,
          right: { value: p, why: `Δx Δp is at least ½, so Δp is at least 0.5 / ${x} = ${num(p)}.` },
          wrong: [
            { value: 1 / x, why: "You left out the half. The limit is ħ/2, not ħ.", mistake: "h-or-hbar", work: [`1 / ${x} = ${num(1 / x)}`] },
            { value: 0.5 * x, why: "You multiplied. But then a longer train would have a vaguer momentum, and it's the other way around.", mistake: "went-together", work: [`0.5 × ${x} = ${num(0.5 * x)}`] },
            { value: 0.5, why: "0.5 is the product of the two spreads. Divide it by the spread in position.", mistake: "stopped-early", work: ["Δx Δp = 0.5"] },
          ].filter((w) => Math.abs(w.value - p) > 0.06 * p),
          typed: { unit: "", hint: "At best, Δx × Δp = ½ when ħ is 1." },
          solution: ["The limit is Δx Δp ≥ ħ/2. With ħ = 1, that's ½.", `So Δp = 0.5 / ${x} = ${num(p)}.`],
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
            question: `${thing} is held in a small space, with a spread in position of ${dx} nm. Its mass is ${mass} kg, and ħ is 1.05 × 10⁻³⁴ joule seconds. What's the smallest possible spread in its speed, in ${unit}?`,
            right: { value: v, why: `Δp = ħ/(2 Δx) = ${num(dp)} kg·m/s. Dividing by the mass gives ${num(v)} ${unit}.` },
            wrong: [
              { value: 2 * v, why: "You left out the half. The limit is ħ/2.", mistake: "h-or-hbar", work: [`Δp = 1.05 × 10⁻³⁴ / (${dx} × 10⁻⁹) = ${num(2 * dp)}`] },
              { value: 2 * TURN * v, why: "You used h itself. The limit is ħ/2, and h is 4π times bigger than that.", mistake: "h-or-hbar", work: [`Δp = 6.6 × 10⁻³⁴ / (${dx} × 10⁻⁹) = ${num(2 * TURN * dp)}`] },
              { value: v * 10, why: "Your digits are right, but a power of ten got lost. A nanometer is 10⁻⁹ m.", mistake: "power-of-ten", work: [`${num(v * 10)} ${unit}`] },
            ],
            typed: { unit, hint: "Find the spread in momentum first, Δp = ħ/(2 Δx). Since p = m v, you then divide by the mass." },
            solution: [`First we turn the length into meters: ${dx} nm = ${num(dx * 1e-9)} m.`, `The smallest spread in momentum is ħ/(2 Δx) = 1.05 × 10⁻³⁴ / ${under(2e-9 * dx)} = ${more(dp)} kg·m/s.`, `Momentum is mass times speed, so we divide by the mass: ${more(dp)} / (${mass}) = ${num(dp / m)} m/s.`, ...(scale === 1 ? [] : [`That's ${num(v)} ${unit}.`])],
            sense: m === ME ? "If that sounds fast, electrons in atoms really do move at a thousand kilometers a second and more." : "That's much slower than an electron would be in the same space, because the mass is so much bigger.",
            proof: () => ((momentumSpread(dx * 1e-9) * HBAR) / m) * scale,
          };
        }
        const [beam, wave, widths, dists, shown] = r.pick([
          ["Green light", 0.55e-6, [0.02, 0.05, 0.1, 0.2], [1, 2, 3, 4], "0.55 thousandths of a millimeter"], ["Red light from a laser", 0.65e-6, [0.02, 0.05, 0.1, 0.2], [1, 2, 3, 5], "0.65 thousandths of a millimeter"],
          ["Infrared light", 1e-5, [0.5, 1, 0.4], [1, 2, 4], "a hundredth of a millimeter"], ["Violet light", 0.42e-6, [0.02, 0.03, 0.05, 0.1], [1, 2, 3, 4], "0.42 thousandths of a millimeter"],
        ] as const);
        const w = r.pick(widths), L = r.pick(dists), out = ((wave * L) / (w * 1e-3)) * 1e3;
        return {
          question: `${beam} has a wavelength of ${shown}. It goes straight through a slit ${w} mm wide and hits a screen ${L} m behind it. About how far does the light spread to each side of the middle, in millimeters? The fan has an angle of about λ/w to each side.`,
          right: { value: out, why: `λ/w = ${num((wave * 1e3) / w)}. Over ${L} m that's ${num((wave * 1e3) / w)} × ${num(L * 1000)} = ${num(out)} mm to each side.` },
          wrong: [
            { value: w / 2, why: "That's just the shadow of the slit, the patch you'd get from little balls flying straight on. A wave fans out, and much farther than that.", mistake: "little-balls", work: [`Half of ${w} mm to each side`] },
            { value: out * 10, why: "A power of ten slipped somewhere between micrometers, millimeters and meters.", mistake: "power-of-ten", work: [`${num(wave * 1e3)} mm / ${w} mm = ${num((wave * 1e3) / w)}, and then one zero too many`] },
            { value: out / 6.28, why: "There's no 2π here. The angle is λ/w, with the whole wavelength on top.", mistake: "h-or-hbar", work: [`${num(out)} / 6.28 = ${num(out / 6.28)} mm`] },
          ],
          typed: { unit: "mm", hint: "Put both λ and w into millimeters first. Then multiply the angle by the distance to the screen, in millimeters." },
          solution: [`The wavelength is ${num(wave * 1e3)} mm and the slit is ${w} mm wide, so the angle is about ${num(wave * 1e3)} / ${w} = ${num((wave * 1e3) / w)}.`, `For an angle this small, that's how far the light goes sideways for each meter forward: ${num((wave * 1e3) / w)} m, or ${num(((wave * 1e3) / w) * 1e3)} mm.`, `Over ${L} m that makes ${num(((wave * 1e3) / w) * 1e3)} × ${L} = ${num(out)} mm to each side.`],
          sense: `The patch on the screen is about ${num((2 * out) / w, 2)} times as wide as the slit. If you made the slit narrower, the patch would get even wider.`,
          proof: () => firstDark(w * 1e-3, wave) * L * 1e3,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [thing, holder, sizes] = r.pick([["An electron", "a speck of crystal", [2, 3, 4, 5]], ["An electron", "a thin layer between two others", [1, 2, 3, 4]], ["An electron", "a long molecule", [0.6, 0.8, 1]]] as const), dx = r.pick(sizes), k = r.pick([2, 3, 4, 5]), tight = r.chance(0.7), E = round((MOTION / 4 / (dx * dx)) * 1000), next = tight ? E * k * k : E / (k * k);
        return {
          question: `${thing} is locked into ${holder}. Just because it's locked in, it has an energy of motion of at least ${num(E)} thousandths of an eV. How much would that be if the space were ${k} times ${tight ? "smaller" : "bigger"}?`,
          right: { value: next, why: `The spread in momentum gets ${k} times ${tight ? "bigger" : "smaller"}, and energy goes with its square: ${k}² = ${k * k}. So ${num(E)} ${tight ? "×" : "/"} ${k * k} = ${num(next)}.` },
          wrong: [
            { value: tight ? E * k : E / k, why: `The momentum changes by a factor of ${k}. But the energy of motion is p²/2m, so you have to square that factor.`, mistake: "misplaced-square", work: [`${num(E)} ${tight ? "×" : "/"} ${k} = ${num(tight ? E * k : E / k)}`] },
            { value: tight ? E / (k * k) : E * k * k, why: `You went the wrong way. ${tight ? "Less" : "More"} room means a ${tight ? "wider" : "narrower"} spread in momentum.`, mistake: "went-together", work: [`${num(E)} ${tight ? "/" : "×"} ${k * k} = ${num(tight ? E / (k * k) : E * k * k)}`] },
            { value: k * k, why: `${k * k} is the factor. Now use it on the energy it had before.`, mistake: "stopped-early", work: [`${k}² = ${k * k}`] },
          ],
          typed: { unit: "thousandths of an eV", hint: "When the space changes, what happens to the momentum? And what does that do to the energy p²/2m?" },
          solution: [`Δx Δp has a fixed lower limit, so a space ${k} times ${tight ? "smaller" : "bigger"} means a spread in momentum ${k} times ${tight ? "bigger" : "smaller"}.`, "The energy of motion is p²/2m, so it goes with the square of the momentum.", `${k}² = ${k * k}, and ${num(E)} ${tight ? "×" : "/"} ${k * k} = ${num(next)} thousandths of an eV.`],
          sense: "Screen makers use this. In smaller specks of the same crystal the electrons have higher energies, so the specks glow blue instead of red.",
          proof: () => { const cost = (d: number) => momentumSpread(d) ** 2; return (E * cost(tight ? dx / k : dx * k)) / cost(dx); },
        };
      }
      if (kind === 1) {
        const [thing, m, mass, dx, place, times, unit, scale, size] = r.pick([
          ["An electron", ME, "9.1 × 10⁻³¹", 1e-6, "a thousandth of a millimeter", [[1e-6, "a millionth of a second"], [2e-6, "2 millionths of a second"], [5e-6, "5 millionths of a second"], [1e-5, "10 millionths of a second"], [1e-3, "a thousandth of a second"], [2e-3, "2 thousandths of a second"]], "mm", 1e3, "electron"],
          ["A neutron", 1.67e-27, "1.67 × 10⁻²⁷", 1e-6, "a thousandth of a millimeter", [[0.01, "a hundredth of a second"], [0.1, "a tenth of a second"], [1, "1 second"], [2, "2 seconds"], [5, "5 seconds"]], "mm", 1e3, "neutron"],
          ["A sodium atom", 3.82e-26, "3.82 × 10⁻²⁶", 1e-6, "a thousandth of a millimeter", [[0.05, "a twentieth of a second"], [0.1, "a tenth of a second"], [0.5, "half a second"], [1, "1 second"], [2, "2 seconds"]], "mm", 1e3, "atom"],
          ["A rubidium atom", 1.44e-25, "1.44 × 10⁻²⁵", 1e-6, "a thousandth of a millimeter", [[0.1, "a tenth of a second"], [0.5, "half a second"], [1, "1 second"], [2, "2 seconds"], [3, "3 seconds"]], "mm", 1e3, "atom"],
          ["A grain of very fine dust", 1e-15, "10⁻¹⁵", 1e-9, "a millionth of a millimeter", [[3600, "an hour, 3,600 seconds"], [36000, "10 hours, 36,000 seconds"], [86400, "a day, 86,400 seconds"], [864000, "10 days, 864,000 seconds"]], "micrometers", 1e6, "grain"],
        ] as const);
        const [t, wait] = r.pick<readonly [number, string]>(times), v = round(HB / (2 * dx) / m, 4), wide = v * t * scale;
        if (v * t < 8 * dx) return null;
        return {
          question: `${thing} floats freely. We know where it is to within ${place} (Δx = ${num(dx)} m), and its wave is the best there can be, with Δx Δp = ħ/2. Its mass is ${mass} kg, and ħ is 1.05 × 10⁻³⁴ joule seconds. Nothing touches it, but its speed isn't sharp. How big is the spread in its position after ${wait}, in ${unit}?`,
          right: { value: wide, why: `The speed is uncertain by Δv = ħ/(2 m Δx) = ${more(v)} m/s, and in that time this grows to ${num(v * t)} m.` },
          wrong: [
            { value: 2 * wide, why: "You left out the half. The smallest spread in momentum is ħ/(2 Δx).", mistake: "h-or-hbar", work: [`Δv = ħ/(m Δx) = ${more(2 * v)} m/s`, `× ${num(t)} s = ${num(2 * v * t)} m`] },
            { value: 2 * TURN * wide, why: "You used h instead of ħ/2.", mistake: "h-or-hbar", work: [`Δv = h/(m Δx) = ${more(2 * TURN * v)} m/s`, `× ${num(t)} s = ${num(2 * TURN * v * t)} m`] },
            { value: dx * scale, why: "That's the spread at the start. A position that sharp comes with an uncertain speed, so it doesn't stay sharp.", mistake: "one-part-only", work: ["Nothing touches it, so nothing changes."] },
          ],
          typed: { unit, hint: "Δp = ħ/(2 Δx). Divide by the mass to get the spread in speed, then multiply by the time." },
          solution: [`The smallest spread in momentum is ħ/(2 Δx) = 1.05 × 10⁻³⁴ / ${under(2 * dx)} = ${num(v * m)} kg·m/s.`, `Dividing by the mass gives Δv = ${more(v)} m/s, so the ${size} could be going that much faster or slower than we think.`, `After ${num(t)} ${t === 1 ? "second" : "seconds"} that adds up to ${more(v)} × ${num(t)} = ${num(v * t)} m, far more than the ${num(dx)} m at the start.`, `In ${unit}, that's ${num(wide)}.`],
          sense: m < 1e-29 ? "You can't put an electron down somewhere and expect to find it there later. It really isn't a little ball." : m < 1e-20 ? "Neutrons and atoms are thousands of times heavier than electrons, so they spread thousands of times more slowly." : "Even a tiny grain like this spreads by no more than the width of a hair. For a stone you'd wait far longer than the age of the universe to notice anything.",
          // Another way: many copies, each with a speed from the spread, set free at the same moment. How far apart do they get?
          proof: () => { const s = (momentumSpread(dx) * HBAR) / m; let sum = 0, all = 0; for (let i = -300; i <= 300; i++) { const c = Math.exp(-((i / 60) ** 2) / 2); sum += c * ((s * i * t) / 60) ** 2; all += c; } return Math.sqrt(sum / all) * scale; },
        };
      }
      const X = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), q = r.pick([2, 3, 4]), s = r.pick([0.5, 1 / 3, 0.25, 2, 3, 4]), next = X / (q * s), tight = s < 1, factor = tight ? Math.round(1 / s) : s;
      return {
        question: `A beam of electrons goes through a narrow slit and spreads ${X} mm to each side on a screen far behind it. Now you raise the voltage of the source to ${q * q} times its value and make the slit ${factor} times ${tight ? "narrower" : "wider"}. How far does the beam spread to each side now, in mm?`,
        right: { value: next, why: `The waves get √${q * q} = ${q} times shorter and the slit gets ${factor} times ${tight ? "narrower" : "wider"}. The angle is λ/w, so we get ${X} / ${q} ${tight ? "×" : "/"} ${factor} = ${num(next)} mm.` },
        wrong: [
          { value: X / (q * q * s), why: `You made the wave ${q * q} times shorter. But a voltage gives energy, and energy goes with the square of the momentum, so the wave gets only ${q} times shorter.`, mistake: "misplaced-square", work: [`${X} / ${q * q} ${tight ? "×" : "/"} ${factor} = ${num(X / (q * q * s))} mm`] },
          { value: (X * s) / q, why: `You turned the slit's effect around. A ${tight ? "narrower" : "wider"} slit makes a ${tight ? "wider" : "narrower"} fan.`, mistake: "went-together", work: [`${X} / ${q} ${tight ? "/" : "×"} ${factor} = ${num((X * s) / q)} mm`] },
          { value: X / s, why: "You took care of the slit and left out the voltage. The waves have become shorter as well.", mistake: "one-part-only", work: [`${X} ${tight ? "×" : "/"} ${factor} = ${num(X / s)} mm`] },
          { value: X / q, why: "You took care of the voltage and left out the slit.", mistake: "one-part-only", work: [`${X} / ${q} = ${num(X / q)} mm`] },
        ],
        typed: { unit: "mm", hint: "The fan has an angle of about λ/w. What happens to λ, and what happens to w?" },
        solution: ["The fan has an angle of about λ/w, so let's follow the wavelength and the width one at a time.", `${q * q} times the voltage means ${q * q} times the energy, so ${q} times the momentum. The wavelength gets ${q} times shorter: ${X} / ${q} = ${more(X / q)} mm.`, `The slit is ${factor} times ${tight ? "narrower" : "wider"}, so the fan is ${factor} times ${tight ? "wider" : "narrower"}: ${more(X / q)} ${tight ? "×" : "/"} ${factor} = ${num(next)} mm.`],
        sense: Math.abs(q * s - 1) < 0.01 ? "It's the same as before! If you shrink the waves and the opening by the same factor, the picture doesn't change." : tight ? "The two changes work against each other. A shorter wave narrows the fan, and a narrower slit widens it." : "Both changes narrow the fan: the waves are shorter, and the slit is wider.",
        proof: () => (X * firstDark(1000 * s, 1 / q)) / firstDark(1000, 1),
      };
    },
  },
  {
    id: "long-train", name: "To know the wave, count many of them",
    spot: "You have a grating with some number of lines and an order m, or two colors that lie close together, or you want the length of a wave train or a flash of light.",
    teach: [
      "How would you find out how thick a sheet of paper is? You'd measure a stack of 500 and divide. If your ruler is off by half a millimeter, that error is shared among 500 sheets. It's the same with waves. To know the wavelength well, you need a long row of them.",
      "A grating builds that row for you. The wave from each line is m wavelengths behind the one from the line next to it, so the last of N lines is about m N wavelengths behind the first. You're comparing the wave with itself across m N waves, and that tells you the wavelength to about one part in m N.",
      "There's a price for this. The wave from the last line has m N wavelengths farther to go, and it can only help or cancel the one from the first line if both are there at the same moment. So the wave train has to be at least m N wavelengths long: L = m N λ. If it's shorter, the wave from the first line is over before the one from the last line arrives.",
      "Now say it for a particle. If its momentum is known to one part in m N, the particle is spread out over a length of m N λ. It's the seesaw of position and momentum again.",
    ],
    see: {
      demo: { plot: "sodium" },
      guess: "Sodium light has two yellow colors, at 589.0 and 589.6 nm. With 300 lines in the first order they melt into one hill. How many lines will it take before you can see two? Then try to get there with half as many, by changing the order.",
      saw: "At about 1,000 lines the hill splits in two. In the second order, 500 lines do the same job. What counts is m times N, here 1,000, because that's how many waves you're comparing.",
    },
    plan: [
      "Find how many waves are being compared: m × N.",
      "The train has to be that number times one wavelength long.",
      "The smallest difference you can see is the wavelength divided by that number.",
      "Watch the units: 1 nm is a millionth of a millimeter.",
    ],
    say: {
      ask: "A very short flash of light can never have one pure color. Why not?",
      points: ["There are only a few waves in a short flash", "With so few waves there's no exact wavelength", "The instrument isn't to blame for that", "A purer color needs a longer wave train"],
      model: "A color is a wavelength, and a wavelength is about something that repeats. In a very short flash the wave repeats only a few times and then it's over. So it doesn't have a single wavelength, it has a whole range of them, and no better instrument can change that. The more waves there are in a row, the narrower the range gets, and only an endless wave would have one perfectly pure color.",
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
          question: `A grating has ${num(N)} lines. You use it in order m = ${m} with ${color} light of ${wave} nm, which is ${num(wave * 1e-6)} mm. How long does the wave train have to be for all the lines to work together, in mm?`,
          right: { value: L, why: `L = m N λ = ${m} × ${num(N)} × ${num(wave * 1e-6)} mm = ${num(L)} mm.` },
          wrong: [
            { value: L / m, why: `You left out the order. In order ${m}, each line is ${m} wavelengths behind the one next to it.`, mistake: "one-part-only", work: [`${num(N)} × ${num(wave * 1e-6)} = ${num(L / m)} mm`] },
            { value: L * 10, why: "A power of ten slipped. A nanometer is a millionth of a millimeter.", mistake: "power-of-ten", work: [`${wave} nm taken as ${num(wave * 1e-5)} mm`] },
            { value: m * N, why: "That's the number of waves in the train. Multiply it by the length of one of them.", mistake: "stopped-early", work: [`${m} × ${num(N)} = ${num(m * N)}`] },
          ],
          typed: { unit: "mm", hint: "How many wavelengths is the last line behind the first? Multiply that by one wavelength." },
          solution: [`Each line is ${m} ${m === 1 ? "wavelength" : "wavelengths"} behind the one next to it, so the last is about ${m} × ${num(N)} = ${num(m * N)} wavelengths behind the first.`, `One wavelength is ${num(wave * 1e-6)} mm, so the train has to be ${num(m * N)} × ${num(wave * 1e-6)} = ${num(L)} mm long.`],
          sense: `Light covers that length in only ${num((L / 1000 / LIGHT) * 1e12, 2)} × 10⁻¹² seconds.`,
          proof: () => { let way = 0; for (let line = 0; line < N; line++) way += m * wave; return way * 1e-6; },
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const [lamp, a, b] = r.pick([["Sodium light has two yellow lines", 589, 589.6], ["Mercury light has two yellow lines", 577, 579.1], ["Potassium light has two deep red lines", 766.5, 769.9], ["Neon light has two red lines", 638.3, 640.2], ["Ordinary and heavy hydrogen each have a red line", 656.1, 656.28], ["Cesium light has two blue lines", 455.5, 459.3], ["Calcium in the Sun makes two dark lines", 393.4, 396.8], ["Magnesium light has two green lines", 516.7, 517.3]] as const), m = r.int(2, 4);
          const gap = round(b - a, 3), middle = round((a + b) / 2, 4), exact = middle / (m * gap), N = Math.round(exact), length = r.chance(0.35);
          if (length) {
            const L = (middle * middle) / gap / 1e6;
            return {
              question: `${lamp}, at ${a} and ${b} nm. To see two separate lines with a grating, how long does each wave train have to be at least, in mm? Use ${num(middle, 4)} nm for the wavelength.`,
              right: { value: L, why: `You need to tell the wavelength to one part in ${num(middle)} / ${under(gap)} = ${num(middle / gap)}, so you need that many waves. Times ${num(middle, 4)} nm, that's ${num(L)} mm.` },
              wrong: [
                { value: middle / gap, why: "That's how many waves you need. Multiply it by the length of one wave.", mistake: "stopped-early", work: [`${num(middle, 4)} / ${under(gap)} = ${num(middle / gap)}`] },
                { value: L * 10, why: "A power of ten slipped. There are a million nanometers in a millimeter.", mistake: "power-of-ten", work: [`${more(middle / gap)} × ${num(middle, 4)} = ${num((middle / gap) * middle)} nm, divided by 100,000`, `${num(L * 10)} mm`] },
                { value: gap * middle, why: "You multiplied by the difference. But a smaller difference needs a longer train, not a shorter one.", mistake: "went-together", work: [`${num(gap)} × ${num(middle, 4)} = ${num(gap * middle)}`] },
              ],
              typed: { unit: "mm", hint: "How many times does the difference fit into the wavelength? That's how many waves you need." },
              solution: [`The two wavelengths differ by ${num(gap)} nm, which is one part in ${num(middle, 4)} / ${under(gap)} = ${num(middle / gap)}.`, `To know a wavelength that well, you have to compare about ${num(middle / gap)} waves.`, `Together they're ${more(middle / gap)} × ${num(middle, 4)} nm = ${num(L * 1e6)} nm long.`, `There are a million nanometers in a millimeter, so that's ${num(L)} mm.`],
              sense: "The number of lines in the grating doesn't matter here. Whether you use more lines in the first order or fewer in a higher one, the train has to be just as long.",
              proof: () => (2 * solve((l) => l / (middle - gap / 2) - l / (middle + gap / 2) - 0.5, 0, 1e10)) / 1e6,
            };
          }
          if (Math.abs(N / exact - 1) > 0.006) return null;
          return {
            question: `${lamp}, at ${a} and ${b} nm. You look at them with a grating in order m = ${m}. About how many lines does it need so that you can see two?`,
            right: { value: N, why: `The difference is ${num(gap)} nm, one part in ${more(middle / gap)}. So m N has to be about ${more(middle / gap)}, and N = ${more(middle / gap)} / ${m}, about ${num(N)}.` },
            wrong: [
              { value: exact * m, why: `That's m times N. In order ${m} each line counts ${m} times, so you need ${m} times fewer lines.`, mistake: "one-part-only", work: [`${num(middle, 4)} / ${under(gap)} = ${num(exact * m)}`] },
              { value: exact * m * m, why: "You multiplied by the order. But a higher order needs fewer lines, not more.", mistake: "went-together", work: [`${more(exact * m)} × ${m} = ${num(exact * m * m)}`] },
              { value: middle / m, why: "You left out the difference between the two colors. The closer together they are, the more lines you need.", mistake: "one-part-only", work: [`${num(middle, 4)} / ${m} = ${num(middle / m)}`] },
            ],
            typed: { unit: "lines", hint: "A grating can tell a wavelength to about one part in m N." },
            solution: [`The two colors differ by ${b} − ${a} = ${num(gap)} nm.`, `That's one part in ${num(middle, 4)} / ${under(gap)} = ${more(middle / gap)}.`, `A grating tells a wavelength to about one part in m N, so m N has to be about ${more(middle / gap)}.`, `With m = ${m}, that takes ${more(middle / gap)} / ${m} = ${more(exact)}, so about ${num(N)} lines.`],
            sense: `A good grating has a few hundred lines in each millimeter, so you'd need about ${num(N / 500, 1)} mm of it.`,
            // Another way: at which N do the two halves of the grating just cancel for the second color?
            proof: () => Math.round(2 * solve((half) => half * m - (half * m * a) / b - 0.5, 0, 1e7)),
          };
        }
        const [color, wave] = r.pick(COLORS), N = r.pick([400, 500, 800, 1000, 1500, 2000, 3000, 5000, 8000]), m = r.int(2, 4), least = wave / (m * N);
        return {
          question: `You use a grating with ${num(N)} lines in order m = ${m}, with ${color} light near ${wave} nm. What's the smallest difference in wavelength it can show, in nm?`,
          right: { value: least, why: `It tells a wavelength to one part in m N = ${num(m * N)}. So the smallest difference is ${wave} / ${under(m * N)} = ${num(least)} nm.` },
          wrong: [
            { value: least * m, why: `You left out the order. In order ${m}, each line is ${m} wavelengths behind the one next to it, and that makes the grating ${m} times sharper.`, mistake: "one-part-only", work: [`${wave} / ${under(N)} = ${num(least * m)} nm`] },
            { value: m * N, why: `That's the number of waves being compared. Divide the wavelength by it.`, mistake: "stopped-early", work: [`${m} × ${num(N)} = ${num(m * N)}`] },
            { value: least * m * m, why: "A higher order shows finer differences, not coarser ones, so the order belongs on the bottom of the fraction.", mistake: "went-together", work: [`${wave} × ${m} / ${under(N)} = ${num(least * m * m)} nm`] },
          ],
          typed: { unit: "nm", hint: "The grating tells the wavelength to one part in m N." },
          solution: [`From the first line to the last, we compare ${m} × ${num(N)} = ${num(m * N)} waves.`, `So we can tell the wavelength to one part in ${num(m * N)}.`, `For ${wave} nm, that's ${wave} / ${under(m * N)} = ${num(least)} nm.`],
          sense: least < 0.6 ? "Sodium's two yellow lines are 0.6 nm apart, so this grating could tell them apart." : "Sodium's two yellow lines are 0.6 nm apart, so this grating would show them as one.",
          proof: () => halves(N, m, wave),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [laser, wave] = r.pick([["A titanium-sapphire laser", 800], ["A green laser", 515], ["An infrared laser", 1030], ["A laser for optical fibers", 1550], ["A dye laser", 600]] as const), t = r.pick([20, 25, 30, 40, 50, 80, 100, 120, 150, 200]), L = 300 * t, n = L / wave, spread = wave / n;
        if (n < 5 || spread < 2) return null;
        return {
          question: `${laser} gives off flashes that last only ${t} femtoseconds (${t} × 10⁻¹⁵ s). The waves are about ${num(wave)} nm long, and light travels at 3 × 10⁸ m/s. By about how many nanometers does the wavelength have to be smeared out? Count waves, as the lesson does.`,
          right: { value: spread, why: `The flash is ${num(L)} nm long and holds ${num(L)} / ${under(wave)} = ${num(n)} waves. So its wavelength is uncertain by one part in ${num(n)}, which is ${num(spread)} nm.` },
          wrong: [
            { value: n, why: "That's the number of waves in the flash. The wavelength is uncertain by one part in that many.", mistake: "stopped-early", work: [`${num(L)} / ${under(wave)} = ${num(n)}`] },
            { value: spread / 6.28, why: "There's no 2π when you count waves. What makes the wavelength uncertain is one wave more or less in the row.", mistake: "h-or-hbar", work: [`${num(spread)} / 6.28 = ${num(spread / 6.28)} nm`] },
            { value: spread * 10, why: "A power of ten slipped. In one femtosecond, light goes 300 nm.", mistake: "power-of-ten", work: [`3 × 10⁸ × ${t} × 10⁻¹⁵ m taken as ${num(L / 10)} nm`] },
          ],
          typed: { unit: "nm", hint: "How long is the flash in space? How many waves fit into it? The wavelength is uncertain by one part in that number." },
          solution: [`The flash is a wave train. Its length is 3 × 10⁸ × ${t} × 10⁻¹⁵ = ${num(L * 1e-9)} m, which is ${num(L)} nm.`, `It holds ${num(L)} / ${under(wave)} = ${num(n)} waves.`, `The count is uncertain by about one, so the wavelength is uncertain by about one part in ${num(n)}.`, `${num(wave)} / ${under(n)} = ${num(spread)} nm.`],
          sense: `If you spread out the colors of a laser like this, you really do see a broad band around ${num(wave)} nm instead of one thin line. The shorter the flash, the broader the band.`,
          // Another way: the longest and the shortest wave that still agree with the train to within half a wave.
          proof: () => { const longest = solve((x) => n - 0.5 - L / x, wave, wave * 2), shortest = solve((x) => n + 0.5 - L / x, wave / 2, wave); return longest - shortest; },
        };
      }
      if (kind === 1) {
        const [color, wave] = r.pick(COLORS), m = r.int(2, 4), waves = r.pick([1200, 2000, 2400, 3000, 6000, 12000]), N = r.pick([5000, 10000, 20000, 30000, 50000]), use = waves / m, L = (waves * wave) / 1e6;
        if (use > N / 2 || waves % m) return null;
        return {
          question: `A lamp sends out short wave trains of ${color} light, each ${num(L)} mm long, with a wavelength of ${wave} nm (${num(wave * 1e-6)} mm). They fall on a grating with ${num(N)} lines, used in order m = ${m}. How many of its lines can really work together?`,
          right: { value: use, why: `A train holds ${num(L)} / ${under(wave * 1e-6)} = ${num(waves)} waves. Each line you add uses up ${m} of them, so only ${num(use)} lines can share the same train at the same time.` },
          wrong: [
            { value: N, why: `For that, the train would have to be ${num((m * N * wave) / 1e6)} mm long. Here the wave from the first line is over long before the one from the last line arrives.`, mistake: "one-part-only", work: [`All ${num(N)} lines get light.`] },
            { value: waves, why: `That's the number of waves in the train. In order ${m}, each line is ${m} of them behind the one next to it.`, mistake: "stopped-early", work: [`${num(L)} / ${under(wave * 1e-6)} = ${num(waves)}`] },
            { value: waves * m, why: "You multiplied by the order. But a higher order uses up the train faster, so fewer lines can share it.", mistake: "went-together", work: [`${num(waves)} × ${m} = ${num(waves * m)}`] },
          ],
          typed: { unit: "lines", hint: "How many waves are in one train? And how many of them does each step from line to line use up?" },
          solution: [`One train holds ${num(L)} / ${under(wave * 1e-6)} = ${num(waves)} waves.`, `In order ${m}, the wave from each line is ${m} wavelengths behind the one from the line next to it.`, `After ${num(waves)} / ${m} = ${num(use)} lines the whole train is used up. The waves from lines farther along come too late to meet the first one.`, `So only ${num(use)} of the ${num(N)} lines work together.`],
          sense: "A bigger grating wouldn't help here. The light itself doesn't have a sharp enough color.",
          proof: () => { let lag = 0, lines = 0; while (lag < waves * wave - 1e-6) { lag += m * wave; lines++; } return lines; },
        };
      }
      const [thing, wave] = r.pick([["electrons", r.pick([0.004, 0.005, 0.01, 0.05, 0.1])], ["neutrons", r.pick([0.1, 0.15, 0.2, 0.4, 0.5])], ["helium atoms", r.pick([0.05, 0.06, 0.1])]] as const), sharp = r.pick([200, 500, 1000, 2000, 5000, 10000, 20000, 50000]), L = wave * sharp;
      return {
        question: `In a beam of ${thing} with a wavelength of ${wave} nm, the momentum is sharp to one part in ${num(sharp)}. Over about what length does each of them have to be spread out, at least, in nm? Count crests, as the lesson does.`,
        right: { value: L, why: `Sharp to one part in ${num(sharp)} means about ${num(sharp)} waves in a row: ${num(sharp)} × ${wave} = ${num(L)} nm.` },
        wrong: [
          { value: wave / sharp, why: "You divided. Then a sharper momentum would go with a shorter wave train, and it's the other way around.", mistake: "went-together", work: [`${wave} / ${under(sharp)} = ${num(wave / sharp)} nm`] },
          { value: wave, why: "You pictured something as small as one wave. But with a single crest there's nothing to count, so the momentum would be completely uncertain.", mistake: "little-balls", work: [`Each is about ${wave} nm in size.`] },
          { value: L * 6.28, why: "There's no 2π when you count whole crests.", mistake: "h-or-hbar", work: [`6.28 × ${num(L)} = ${num(L * 6.28)} nm`] },
        ],
        typed: { unit: "nm", hint: "Since p = h/λ, the wavelength is just as sharp as the momentum. How many waves in a row does that take?" },
        solution: ["Since p = h/λ, we know the wavelength just as precisely as the momentum.", `One part in ${num(sharp)} means there are about ${num(sharp)} crests to count, with the count uncertain by one.`, `${num(sharp)} waves of ${wave} nm are ${num(L)} nm long.`],
        sense: `That's ${num(L / 0.1, 2)} times the width of an atom. A particle with a sharp momentum is anything but a point.`,
        // Another way: Δp is about h/L. For which L is that the given share of p?
        proof: () => solve((l) => PLANCK / (wave * 1e-9) / sharp - PLANCK / (l * 1e-9), 1e-3, 1e9),
      };
    },
  },
  {
    id: "limit-of-nature", name: "A limit of nature, not of our tools", concept: true,
    spot: "Somebody says what can or can't be known: with better instruments, with enough calculating, or because somebody is looking.",
    teach: [
      "There are two very different reasons for not knowing something. One is that you haven't looked closely enough. How many grains of sand are in this bucket? There's a number, and if you're patient you can find it. The other is that there's nothing to find. What's the pitch of a single clap? No amount of patience will help you there, because the clap doesn't have a single pitch.",
      "Position and momentum of an electron are the second kind. The electron's amplitude is a wave, and a short wave has no exact wavelength, while a long one has no exact position. So you can't make a particle with both values sharp. That's the whole rule, and it doesn't stop you from knowing one of them exactly.",
      "Chance comes in the same two kinds. A throw of dice is hard to predict because we don't know the start well enough, and that's the first kind. When an atom will decay, or where the next electron lands, is the second kind: the same start can end in different ways, and only the chances are fixed.",
      "But don't think that people could see into the future before 1925. Small errors grow with every bounce, so the old clockwork was never much use for that either.",
    ],
    see: {
      demo: { plot: "chaos" },
      guess: "There's no chance in this rule at all. Start with a difference in the 4th decimal place and note the day when the two curves part. Now make the difference a hundred times smaller, in the 6th place. How much later will they part? A hundred times later?",
      saw: "They part on day 18, and with a start 100 times better, on day 25, only a week later. In the 9th place it's day 35. Measuring better buys you a few days at a time and never the whole future. That's the first kind of not knowing, and it has nothing to do with quantum mechanics.",
    },
    plan: [
      "Ask whether there's a sharp value that we don't know, or no sharp value at all.",
      "Say exactly what the rule forbids: position and momentum of the same thing, both sharp, at the same time.",
      "For predictions, ask how fast a small error at the start would grow.",
      "Replace every person in the story with a machine that nobody reads. Does anything change?",
    ],
    say: {
      ask: "Your friend says: \"The uncertainty principle only means that we disturb the electron when we look at it.\" What do you answer?",
      points: ["Looking does disturb it, that part is true", "But the limit is there even when nobody looks", "The amplitude is a wave, and a short wave has no exact wavelength", "So there's no electron with both values sharp, and nothing to find"],
      model: "Looking does disturb it, but the limit is there even when nobody looks. The electron is described by a wave. If that wave is short, so that I know where the electron is, it has no exact wavelength, and the wavelength is what gives the momentum. So the electron doesn't have both values and hide them from me. No instrument can read off something that isn't there.",
    },
    step: "What follows, and what does not",
    before: { lesson: "quantum-behavior", what: "what happens at two slits, and why quantum mechanics gives only chances" },
    make: fromCases({
      1: [
        (r) => {
          const [tool, thing] = r.pick([["microscope", "an electron"], ["camera", "an electron"], ["laser instrument", "a single atom"], ["detector", "a proton"], ["scanner", "a neutron"]] as const);
          return {
            question: `A company advertises a new ${tool}. It's so precise, they say, that it shows the exact position and the exact momentum of ${thing} at the same moment. What do you say?`,
            right: ["It can't work, no matter how precise it is", `There's no such thing as ${thing} with both values sharp. Its amplitude is a wave, and a wave with an exact position has no exact wavelength.`],
            wrong: [["It can't work with today's tools, but one day it will", "The limit doesn't come from the tools. There's nothing sharp there for them to find.", "clumsy-tools"], ["It can't work, because not even one of the two can be known exactly", "Either one alone can be as sharp as you like. Only both at once are impossible.", "wrong-limit"]],
            solution: ["Ask whether there's anything to find. An exact position means a very short wave.", "A very short wave has no single wavelength, and since p = h/λ, no single momentum either.", "So nothing in the world has both values sharp, and no instrument can show them."],
            sense: "It's like advertising a device that shows the exact pitch of a single hand clap.",
            because: "If even one such instrument worked, you could use it to find out which slit an electron goes through and still keep the stripes, and all of quantum mechanics would contradict itself.",
          };
        },
        (r) => {
          const [kind, a, b] = r.pick([["radium atoms", "after 2 minutes", "after 3,000 years"], ["uranium atoms", "tomorrow", "in a billion years"], ["carbon-14 atoms", "after an hour", "after 9,000 years"], ["cobalt-60 atoms", "within a second", "after 11 years"]] as const);
          return {
            question: `Two ${kind} are exactly alike. One decays ${a}, the other ${b}. How does quantum mechanics explain the difference?`,
            right: ["There's no difference beforehand. The same start can end at different times", "What's fixed is the chance of decaying in each second, and that's the same for both."],
            wrong: [["One of them was different inside, and better instruments would show it", "People have looked hard for hidden differences like that and found none. The atoms are alike, and they still end differently.", "clumsy-tools"], ["It doesn't, because it can't say anything about atoms like these", "It says a lot. For a big sample, it predicts very well how many atoms will decay in a year.", "wrong-limit"]],
            solution: ["In everyday life, when two things end differently, it's because they started differently.", "Here the start was the same. The rules give only a chance for each second.", "So one goes early and one goes late, like two people throwing dice until they get a six."],
            sense: "This is how we find the age of old wood. Nobody knows which atom will go next, but the fraction that's left after so many years is very reliable.",
            because: "Atoms that have already waited a thousand years are no more likely to decay soon than fresh ones, so there can't be anything inside them counting down.",
          };
        },
        (r) => {
          const [where, mark] = r.pick([["A meteor falls into the sea of an empty planet", "waves spread out from the spot, and the sea floor takes a hit"], ["Lightning strikes a dune in an empty desert", "the lightning leaves a tube of melted sand"], ["A cosmic ray flies through a piece of rock deep in a mountain", "the ray leaves a tiny track in the crystal"], ["A tree falls in a forest far from every village", "the ground is dented and the air shakes"], ["At night a counter in a locked lab is hit by an electron", "the number on its display goes up by one"]] as const);
          return {
            question: `${where}. Nobody sees it, and nobody ever will. Does quantum mechanics say that it didn't really happen?`,
            right: ["No. It leaves marks, whether or not anybody looks", `Here ${mark}. The world has ended up different, and that's what counts.`],
            wrong: [["Yes, because nothing is real until somebody watches", "It doesn't take a person. What counts is whether anything in the world records it.", "someone-must-look"], ["It only happens when somebody finds the marks later", "The marks are there from the first moment. Finding them changes what you know, not what happened.", "someone-must-look"]],
            solution: ["Ask what would be different in the world afterward.", `Here ${mark}. That's a record, and nobody had to make it on purpose.`, "Quantum mechanics talks about records left in things, never about minds."],
            sense: "The Earth is full of marks that were made before there were any eyes, and we can still read them.",
            because: "If it took people, then atoms, stars and planets couldn't have formed before there were any, and we wouldn't be here to ask.",
          };
        },
        (r) => {
          const wave = r.pick(["a wave train with only two crests", "a single short pulse", "a wave packet with three crests"]), who = r.pick(PEOPLE);
          return {
            question: `${who} tries to measure the exact wavelength of ${wave}, and gets a slightly different number each time. Why?`,
            right: ["A wave this short has no exact wavelength", "A wavelength is about something that repeats, and here hardly anything repeats."],
            wrong: [[`The ruler that ${who} uses is too coarse`, "A finer ruler gives you more decimals, but it can't find a number that the wave doesn't have.", "clumsy-tools"], ["No wavelength can ever be measured exactly", "For a long train you can do it very precisely, by counting lots of crests. The trouble here is that the wave is so short.", "wrong-limit"]],
            solution: ["The wavelength is the distance after which everything repeats.", `In ${wave} that never quite happens, because the wave dies away at both ends.`, "So there's a range of wavelengths in it, and each way of measuring picks out a different one."],
            sense: "With 1,000 crests in a row, the same person would get the same answer to one part in a thousand.",
            because: "You can build a wave this short by adding up long waves, but it always takes many different wavelengths, never just one.",
          };
        },
        (r) => {
          const [game, thing] = r.pick([["a lottery drum with 49 tumbling balls", "drawing"], ["a pinball machine", "ball"], ["a coin spinning high in the air", "toss"], ["dice shaken in a cup", "throw"]] as const);
          return {
            question: `Think of ${game}. In 1890 nobody knew about quantum mechanics, and people believed that Newton's laws fixed everything. Could they work out in advance how the next ${thing} would turn out?`,
            right: ["No, because small errors at the start grow quickly", "They grow with every bounce or turn. Even if the laws fix the outcome, you'd have to know the start far better than anyone can."],
            wrong: [["Yes, in those days everything could be predicted", "Then every lottery would have gone broke. People knew the laws, but they never knew the start well enough.", "clockwork"], ["Yes, if they had calculated long enough", "Calculating longer doesn't help if you don't know the start well enough. The error is there from the beginning.", "clockwork"]],
            solution: ["The old laws do say that the start fixes the end.", "But every bounce or turn makes a small error bigger, by some factor.", "Before long, the tiniest thing you didn't know at the start decides the result. So nobody could work it out, long before quantum mechanics."],
            sense: "People have played games of chance for thousands of years, long before anyone thought of quantum mechanics.",
            because: "Start two games as nearly alike as you can, and they still come out differently. So knowing the start as well as people can isn't enough.",
          };
        },
      ],
      2: [
        (r) => {
          const thing = r.pick(["an electron", "a neutron", "an atom", "a proton"]);
          return {
            question: `Which of these does the uncertainty principle forbid for ${thing}?`,
            right: ["Making its position and momentum both sharp at once", "That's the whole rule. A wave can't be short and also have one exact wavelength."],
            wrong: [["Finding out where it is, as precisely as you like", "That's allowed. Its momentum is then spread out widely, that's all.", "wrong-limit"], ["Giving it a momentum that's as exact as you like", "That's allowed too. Its wave is then very long, so you could find it almost anywhere along it.", "wrong-limit"]],
            solution: ["The rule is about a product: Δx Δp ≥ ħ/2.", "Δx alone can be as small as you like, but then Δp has to be big. It works the other way around too.", "What you can't have is both of them small at once."],
            sense: "The slit in the lesson gives a sharp position and lets the momentum spread. A long wave train does the opposite.",
            because: "However small you want Δx to be, there's a wave that has it, so a rule against a small Δx alone would be wrong. But you can't draw a wave where both are small.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), light = r.pick(["light with a very long wavelength", "soft photons that hardly push", "radio waves, the gentlest light there is,"]);
          return {
            question: `${who} says: "The only trouble is that light kicks the electron. So I'll use ${light.replace(/,$/, "")}, and then I can know its position and momentum both exactly." Why doesn't that work?`,
            right: ["The limit is in the electron's own wave, not in the kick", `The kick is just one way the limit shows up. With ${light} you see the position only as a wide blur, and that's the same limit again.`],
            wrong: [["It does work. With light that's gentle enough, you could know both", "Gentle light has long waves, and long waves show you the position only as a wide blur. You don't get anything for free.", "clumsy-tools"], ["Because light of any kind destroys the electron", "The electron is still there, as good as new. Only its momentum has changed a little.", "wrong-limit"]],
            solution: ["A photon that kicks only weakly has little momentum, so its wave is long.", "A long wave can't show you a small position. What you gain in momentum, you lose in position.", "And a slit runs into the same limit without any light. So the reason lies deeper: a short wave has no exact wavelength."],
            sense: "That's why no clever trick with light has ever helped, in a hundred years of trying.",
            because: "Electrons going through a narrow slit in the dark, with no light on them at all, fan out exactly as the rule demands.",
          };
        },
        (r) => {
          const [ball, m] = r.pick([["football", "0.4 kg"], ["tennis ball", "0.06 kg"], ["marble", "5 gram"], ["golf ball", "0.05 kg"]] as const);
          return {
            question: `Nobody has ever noticed the uncertainty principle on a ${m} ${ball}. Why not?`,
            right: ["It holds there too, but the limit is far too small", "The product of the two spreads has to be at least 5 × 10⁻³⁵ joule seconds. For a ball, both can be far too tiny to measure and still obey that."],
            wrong: [["It holds only for electrons and other small particles", "It holds for everything. There's no size in the rule, only ħ, and ħ is tiny.", "wrong-limit"], [`It holds only for things we look at with instruments`, "Instruments have nothing to do with it. The rule is about the wave of the thing itself.", "clumsy-tools"]],
            solution: ["The rule Δx Δp ≥ ħ/2 doesn't ask what kind of thing it is.", `Say you know where the ${ball} is to within the width of an atom, 10⁻¹⁰ m. Then Δp has to be at least 5 × 10⁻²⁵ kg·m/s.`, `Divide by the mass, and the speed is uncertain by about 10⁻²² m/s or less. Nobody could ever measure that.`],
            sense: "At that speed it would take billions of years to move by the width of a hair.",
            because: "If big things didn't have to obey the rule, you could use one to measure an electron's kick, and the rule would break down for electrons as well.",
          };
        },
        (r) => {
          const [lump, few] = r.pick([["a gram of radium", "within the next hour"], ["a gram of uranium", "within the next day"], ["a gram of cobalt-60", "within the next minute"]] as const);
          return {
            question: `What can quantum mechanics say about the atoms in ${lump}?`,
            right: [`About how many will decay ${few}, but not which ones`, "For one atom there's only a chance, but for a huge number of atoms the total is almost certain. Those two facts don't contradict each other."],
            wrong: [["Nothing certain at all, since it deals only in chances", "Over huge numbers, chances give very steady results. There are more than 10²¹ atoms in a gram.", "wrong-limit"], ["Which ones will decay, if you measure their state well enough", "They're all in the same state. There's no difference for a measurement to find.", "clumsy-tools"]],
            solution: ["For each atom, the rules give a chance of decaying in a given time, and nothing more.", "But there's an enormous number of atoms in the lump, and with that many, the fraction that decays hardly varies.", "So we know very well how many will go, and nothing at all about which ones."],
            sense: "An insurance company works the same way. It doesn't know who will have an accident, but it has a good idea how many people will.",
            because: "Count the clicks next to a lump like this for an hour, and then for another hour. The two totals agree closely, even though every single click comes at a random moment.",
          };
        },
        (r) => {
          const [what, step, grow] = r.pick([["the bounces of a ball on a pinball table", "bounce", 10], ["the paths of air molecules", "bounce", 10], ["the weather on a planet", "day", 2], ["a rule like the one graphed in the lesson", "step", 2]] as const), k = grow === 10 ? r.pick([10, 100, 1000]) : r.pick([2, 4, 8]), more = Math.round(Math.log(k) / Math.log(grow));
          return {
            question: `In ${what}, an error at the start gets about ${grow} times bigger with every ${step}. You manage to measure the start ${num(k)} times better. How much longer can you predict?`,
            right: [`About ${more} ${step}${more === 1 ? "" : "s"} longer`, `After ${more} ${step}${more === 1 ? "" : "s"}, your better start is just as far off as the old one was.`],
            wrong: [[`${num(k)} times as long`, `Measuring better doesn't multiply the time. Each ${step} eats up a factor of ${grow}, so ${num(k)} doesn't last long.`, "clockwork"], ["As long as you like, now that you know the start so well", "However small the error is, it keeps getting multiplied. It just takes a little longer.", "clockwork"]],
            solution: [`The error gets ${grow} times bigger with each ${step}.`, `Your error starts out ${num(k)} times smaller, so it has a factor of ${num(k)} to catch up.`, `${more === 1 ? `One ${step} is enough` : `It takes ${more} ${step}s`} for that, because ${more === 1 ? `the factor is ${grow}` : `${Array(more).fill(grow).join(" × ")} = ${num(k)}`}. That's all you gain.`],
            sense: "That's why weather forecasts have gained only about a day every ten years, even with far better satellites and computers.",
            because: "Follow the error backward in time from the moment the prediction fails. With each step back it has to be smaller by the same factor.",
          };
        },
      ],
      3: [
        (r) => {
          const thing = r.pick(["An electron", "A neutron", "A helium atom"]), far = r.pick([5, 10, 20, 50]), noun = thing.split(" ").slice(1).join(" ");
          return {
            question: `${thing} passes through a tiny slit and later hits a plate ${far} m away. From the two points and the time in between, you work out very precisely what momentum it had on the way. And you knew its position at the slit very precisely. Does that break the uncertainty principle?`,
            right: ["No, because that only tells you about the past", "It doesn't let you say where the next one will go. What's forbidden is preparing a particle with both values sharp, so that you could predict from them. Hitting the plate changed its momentum, so your number predicts nothing."],
            wrong: [["Yes, because you knew both values at once", "You worked them out afterward. When it was at the slit, nobody could have said where on the plate it would land.", "wrong-limit"], ["No, because you can never measure the two points that well", "You can. With a long distance, the momentum in between comes out as sharp as you please. That isn't where the rule comes in.", "clumsy-tools"]],
            solution: ["Look at what's really being claimed. The two points give you the momentum in between, looking back.", "The rule is about looking forward: you can't prepare a particle so that its position and momentum are both sharp.", `The next ${noun} will leave the slit and land somewhere else, and nobody can say where. So the rule is safe.`],
            sense: "What you've worked out is history. You can write it in a report, but you can't predict anything from it.",
            because: "Send a thousand of them through the same slit and work out each one's sideways momentum this way. The numbers are spread out by just about h over the width of the slit.",
          };
        },
        (r) => {
          const game = r.pick(["a throw of dice", "a coin toss", "a spin of a roulette wheel", "a draw from a shuffled deck"]), quantum = r.pick(["where an electron lands behind two slits", "when a radioactive atom decays", "whether a photon goes through a half-silvered mirror or bounces off"]);
          return {
            question: `Here are two things nobody can tell you in advance: the outcome of ${game}, and ${quantum}. Both are matters of chance. What's the difference?`,
            right: ["In the first, knowing more would help. In the second it wouldn't", "In the first we just don't know the start well enough. In the second even a perfect start would give only chances, because chance is part of the laws."],
            wrong: [["There isn't one. In both there are hidden details that we don't know", "That's right for the first. For the second, people have looked for hidden details, and the tests speak against any that travel along with the particle.", "clumsy-tools"], ["There isn't one. Everything in the world is equally random", "A machine that tosses a coin the exact same way gets the same side almost every time. Nobody can build a machine like that for the second case.", "wrong-limit"]],
            solution: [`Ask what would happen if the start were exactly the same twice.`, `For ${game}, the end would be the same too. The chance comes from what we don't know about the start.`, "In the second case the end can still be different. The same start fixes only the chances."],
            sense: "This is what's really new in quantum mechanics. Not being able to predict things in practice is much older.",
            because: "Keep making the start more and more precise. In the first case the results get closer and closer together, and in the second they stay as scattered as before.",
          };
        },
        (r) => {
          const [what, how] = r.pick([["A helium atom", "a small trap"], ["A sodium atom", "a trap made of light"], ["A hydrogen atom", "the gap between two crystal layers"], ["An electron", "a tiny speck of crystal"]] as const);
          return {
            question: `${what} is held in ${how} and cooled as far as nature allows. Will it end up lying perfectly still at one exact place?`,
            right: ["No, because its position and momentum would both be sharp", "Even at the lowest energy some motion is left, because the wave has to fit into the space it has."],
            wrong: [["Yes, at the lowest temperature all motion stops", "For a little ball that would be right. But a wave can't lie still at a point, because that would take an exact position and a momentum of exactly zero.", "little-balls"], ["Yes in principle, only our refrigerators aren't good enough", "We can cool trapped atoms all the way to their lowest state, and there's still some motion left.", "clumsy-tools"]],
            solution: ["Lying still means a momentum of exactly zero, and lying at one place means an exact position.", "Those two together are what the uncertainty principle forbids.", "So it keeps moving a little. It can't give that energy away, because there's no lower state to go to."],
            sense: "You can see this in helium. Its atoms are so light, and pull on each other so weakly, that this leftover motion keeps it liquid down to the lowest temperatures unless you press hard on it.",
            because: "If you shrink the space it moves in, the energy that's left goes up, even though it's as cold as it can get. Something lying still wouldn't care about the walls.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), idea = r.pick(["the amplitude", "the turning arrow of an electron's wave", "the wave φ"]);
          return {
            question: `${who} says: "Nobody can measure ${idea} directly. A good theory should only talk about things we can measure, so quantum mechanics is a bad theory." What's the best answer?`,
            right: ["A theory may use it if what it predicts can be tested", "The amplitudes give us chances, energies and colors, and we can check all of those."],
            wrong: [[`That's right, and ${idea} should be thrown out`, "Without it nobody could work out where the stripes are. The lesson was more modest: if something can't be measured, you're allowed to give it up, but you don't have to.", "wrong-limit"], ["It becomes real as soon as a person looks at it", "Nobody ever sees it, whether they look or not. What you can see is what follows from it.", "someone-must-look"]],
            solution: ["Look at what the theory gives you in the end: chances, energies and colors.", "People measure those, and they agree with the predictions to many digits.", `So ${idea} has earned its place as a tool, even if nobody can point at it.`, "An exact position together with an exact momentum can't be measured either, but that idea we could drop, because nothing we measure needs it."],
            sense: "Nobody has ever seen a gravitational field either, only the things that fall in it.",
            because: "Try to state the rule for the two slits without amplitudes. The numbers for the single slits don't add up, and nothing else tells you what to do.",
          };
        },
        (r) => {
          const place = r.pick([15, 20, 25, 30]), extra = r.pick([5, 10, 15]), better = place + extra;
          return {
            question: `Each bounce of an air molecule makes an error in its direction about 10 times bigger. If you know the start to the ${place}th decimal place, you've lost track after about ${place} bounces. A demon knows it to the ${better}th place. When does the demon lose track?`,
            right: [`After about ${better} bounces, only ${extra} more`, `Each bounce eats up one decimal place, so ${extra} more places last for ${extra} more bounces.`],
            wrong: [["Never, for all practical purposes", `Even ${better} decimal places are used up after ${better} bounces, and in air that takes a few billionths of a second.`, "clockwork"], [`After about 10${extra === 5 ? "⁵" : extra === 10 ? "¹⁰" : "¹⁵"} times as many bounces`, "The start is better by that factor, but the time isn't. Each bounce multiplies the error, so it catches up fast.", "clockwork"]],
            solution: ["One bounce makes the error 10 times bigger, so you lose one decimal place.", `Starting at the ${better}th place, it takes about ${better} bounces to use them all up, and then you don't know the direction anymore.`, `So the demon gains ${extra} bounces, a billionth of a second or two.`],
            sense: "A molecule in air bounces several billion times a second. The clockwork of the old laws only ever worked on paper.",
            because: "Write the error as a decimal number and keep multiplying by 10. The zeros after the decimal point get used up one by one, and there are only so many of them.",
          };
        },
        (r) => {
          const box = r.pick(["a molecule 1 nm long", "a speck of crystal 5 nm wide", "a thin layer 2 nm thick"]), who = r.pick(PEOPLE);
          return {
            question: `An electron is locked into ${box}. ${who} says: "It does have one exact momentum at each moment. We just can't find out what it is." What's wrong with that?`,
            right: ["A wave this short has no single momentum to find", "The rule p = h/λ needs one λ, and a wave this short is a mix of many wavelengths."],
            wrong: [["Nothing is wrong, a better instrument would show it", "An instrument reads off what's there. There isn't one true wavelength hiding in a mix of many.", "clumsy-tools"], ["It has no momentum at all, not even roughly", "It has a spread of momenta, and we can work out how big that spread is: about ħ over the width of the space.", "wrong-limit"]],
            solution: ["The momentum is tied to the wavelength by p = h/λ.", "Only a short bunch of waves fits into such a small space, and a bunch like that is made of many wavelengths.", "So there's a spread of momenta, about ħ divided by the width. We know how big the spread is, but no single value in it is the true one."],
            sense: "Play a chord on a piano and ask for its one true note. The trouble is with the question, not with how much we know.",
            because: "If the electron had one exact momentum, it would have one long, regular wave, and that wave would stick out far beyond the walls that hold it.",
          };
        },
      ],
    }),
  },
  {
    id: "crystal-layers", name: "Layers in step",
    spot: "X-rays, electrons, neutrons or other waves fall on a crystal, and you want an angle, a wavelength or the spacing of the layers. Or something gets through because no angle works for it.",
    teach: [
      "Imagine a long row of people all clapping the same steady beat, and you want to hear one loud clap each time. That works if their claps reach you all together, or late by whole beats. The layers of a crystal are like that row. Each one reflects a little of the wave, and you only get a strong beam where all those little waves arrive in step.",
      "So how late is the wave from the second layer? It has to go down to that layer and come back up, and each of those trips is longer by d sin θ. Together that's 2 d sin θ, and it has to be a whole number of wavelengths: 2 d sin θ = n λ.",
      "You can read the rule as a measuring stick. A long wave needs a large angle, because only then is the extra distance long enough. The most it can ever be is 2 d, for a beam coming straight down. So a wave longer than 2 d can't be reflected strongly at any angle, and the crystal lets it through.",
      "The angle θ is the one between the beam and the layers. When the beam bounces off, it has been turned by twice that.",
    ],
    see: {
      demo: { plot: "bragg" },
      guess: "Set the wavelength equal to the spacing of the layers and read off the first strong beam. If you make the waves longer, will it move to a larger or a smaller angle? And what will happen above 2 times the spacing? Guess, then go there slowly.",
      saw: "At 1 it's at 30°, at 1.2 it's at 36.9°, and at 2 it has climbed to 90°. At 2.05 the readout says: no angle. A few layers still give some light near 90°, because they don't cancel completely, but take 20 layers and go on to 2.2, and it's gone. Only the wave skimming along at 0° is left. With shorter waves, such as 0.5, the first beam is at 14.5° and there are four of them.",
    },
    plan: [
      "Sketch the layers and mark θ between the beam and the layers. If you're told how far the beam turned, take half of that.",
      "Write 2 d sin θ = n λ. The 2 is for the way in and the way out, and n is the order.",
      "Put in what you know, with both lengths in the same unit.",
      "Solve for what you want. If sin θ comes out above 1, there's no such beam.",
      "Check that longer waves need larger angles.",
    ],
    say: {
      ask: "Why can you find the distance between atoms with X-rays, but not with the light of a lamp?",
      points: ["The extra distance between two layers is at most 2 d", "For a strong beam it has to be a whole number of wavelengths", "Light waves are more than a thousand times longer than d", "X-rays have waves about as long as d, so some angles work"],
      model: "To get a strong beam, the wave from the next layer has to come out a whole wavelength behind. But the extra distance it travels is at most twice the spacing of the layers, and that's well under a nanometer. Visible light has waves about 500 nanometers long, so it can never be a whole wave behind. The waves of X-rays are about as long as the spacing itself, so for them there's an angle that works.",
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
          question: `The layers in ${stuff} are ${d} nm apart. X-rays fall on them, and the first strong reflection comes at ${angle}° to the layers. What's the wavelength, in nm? (sin ${angle}° = ${sine})`,
          right: { value: wave, why: `For the first strong beam n = 1, so λ = 2 d sin θ = 2 × ${d} × ${sine} = ${show(wave)} nm.` },
          wrong: [
            { value: wave / 2, why: "You counted the extra distance only once. The wave goes down to the next layer and comes back up.", mistake: "one-part-only", work: [`${d} × ${sine} = ${show(wave / 2)} nm`] },
            { value: 2 * d * cosine(angle), why: "You measured the angle from the line straight out of the crystal. Here it's given from the layers, so you need the sine.", mistake: "other-angle", work: [`2 × ${d} × cos ${angle}° = ${show(2 * d * cosine(angle))} nm`] },
            { value: 2 * d, why: "That's the longest wave this crystal can reflect at all, straight back. At a smaller angle the extra distance is shorter.", mistake: "one-part-only", work: [`2 × ${d} = ${show(2 * d)} nm`] },
          ],
          typed: { unit: "nm", hint: "The trip down to the next layer and back up is longer by 2 d sin θ. For the first strong beam, that's one wavelength." },
          solution: ["The wave from the second layer goes farther by d sin θ on the way in, and by the same again on the way out.", `In the first strong beam that adds up to exactly one wavelength: λ = 2 × ${d} × ${sine} = ${show(wave)} nm.`],
          sense: `It's shorter than 2 × ${d} = ${show(2 * d)} nm, as it has to be for any angle to work.`,
          proof: () => extra(angle, d),
        };
        return {
          question: `The layers in ${stuff} are ${d} nm apart. X-rays with a wavelength of ${show(given)} nm fall on them. At what angle to the layers is the first strong reflection, in degrees? (${r.pick([[10, 20, 30, 45, 60], [12, 25, 35, 50], [15, 18, 40, 60]]).filter((a) => a !== angle).slice(0, 2).concat(angle).sort((a, b) => a - b).map((a) => `sin ${a}° = ${SINES[a as keyof typeof SINES]}`).join(", ")})`,
          right: { value: angle, why: `sin θ = λ/(2 d) = ${show(given)} / ${show(2 * d)} = ${show(given / (2 * d))}, and that's the sine of ${angle}°.` },
          wrong: [
            { value: 90 - angle, why: "That's the angle from the line straight out of the crystal. In Bragg's law you measure it from the layers.", mistake: "other-angle", work: [`90 − ${angle} = ${90 - angle}`] },
            { value: 2 * angle, why: "That's how far the beam has been turned. The angle to the layers is half of it.", mistake: "other-angle", work: [`2 × ${angle} = ${2 * angle}`] },
            ...(given / d < 0.98 ? [{ value: Math.asin(given / d) / rad, why: "You left out the 2. The extra distance counts both going in and coming out.", mistake: "one-part-only", work: [`sin θ = ${show(given)} / ${d} = ${show(given / d)}`] }] : []),
          ],
          typed: { unit: "°", hint: "sin θ = λ / (2 d). Then look for the angle with this sine." },
          solution: [`For the first strong beam 2 d sin θ = λ, so sin θ = ${show(given)} / (2 × ${d}) = ${show(given / (2 * d))}.`, `In the list, that's the sine of ${angle}°.`],
          sense: `At this angle the beam gets turned by ${2 * angle}° from its old direction.`,
          proof: () => solve((a) => extra(a, d) - given, 0, 90),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const beams = r.pick([2, 3, 4, 5]), wave = round((2 * d) / (beams + r.pick([0.2, 0.35, 0.5, 0.65, 0.8])), 3), most = Math.floor((2 * d) / wave);
          if (most !== beams) return null;
          return {
            question: `The layers in ${stuff} are ${d} nm apart. Waves of ${show(wave)} nm fall on them, and you slowly turn the crystal from 0° to 90°. How many strong reflections do you see?`,
            right: { text: `${beams} reflections`, value: beams, why: `The extra distance is at most 2 d = ${show(2 * d)} nm. That's enough for ${beams} whole waves of ${show(wave)} nm, but not for ${beams + 1}.` },
            wrong: [
              { text: `${beams + 1} reflections`, value: beams + 1, why: `${show(2 * d)} / ${show(wave)} = ${show((2 * d) / wave)} is right, but only whole waves count. The ${beams + 1}${beams + 1 === 3 ? "rd" : "th"} reflection would need an extra distance of ${show((beams + 1) * wave)} nm, and there are only ${show(2 * d)} nm.`, mistake: "stopped-early", work: [`${show(2 * d)} / ${show(wave)} = ${show((2 * d) / wave)}, rounded up`] },
              ...(Math.floor(d / wave) >= 1 && Math.floor(d / wave) !== beams ? [{ text: `${Math.floor(d / wave)} ${Math.floor(d / wave) === 1 ? "reflection" : "reflections"}`, value: Math.floor(d / wave), why: "You counted how many waves fit into d. But the extra distance can be 2 d, once going in and once coming out.", mistake: "one-part-only", work: [`${d} / ${show(wave)} = ${show(d / wave)}`] }] : []),
              ...(beams > 1 ? [{ text: "1 reflection", value: 1, why: "The first one isn't the only one. The layers are in step again every time the extra distance grows by one more whole wave.", mistake: "one-part-only", work: ["Counted only n = 1."] }] : []),
            ],
            solution: ["All the layers are in step when the extra distance 2 d sin θ is 1, 2, 3 or more whole waves.", `sin θ is at most 1, so the extra distance is at most 2 × ${d} = ${show(2 * d)} nm.`, `${show(2 * d)} / ${show(wave)} = ${show((2 * d) / wave)}. So n can be ${beams === 2 ? "1 or 2" : `1 to ${beams}`}, and you see ${beams} reflections.`],
            sense: "Shorter waves have more ways to fit, so they give more beams. Waves longer than 2 d give none.",
            proof: () => { let seen = 0; for (let a = 0.01, before = 0; a <= 90; a += 0.01) { const now = Math.floor(extra(a, d) / wave); if (now > before) seen++; before = now; } return seen; },
          };
        }
        if (kind === 1) {
          const n = r.pick([2, 3]), angle = r.pick(ANGLES.filter((a) => a >= (n === 2 ? 20 : 30))), sine = SINES[angle], wave = (2 * d * sine) / n;
          return {
            question: `X-rays fall on ${stuff}, whose layers are ${d} nm apart. As you raise the angle from zero, the ${n === 2 ? "second" : "third"} strong reflection comes at ${angle}° to the layers. What's the wavelength, in nm? (sin ${angle}° = ${sine})`,
            right: { value: wave, why: `In the ${n === 2 ? "second" : "third"} beam the extra distance is ${n} wavelengths, so λ = 2 × ${d} × ${sine} / ${n} = ${show(wave)} nm.` },
            wrong: [
              { value: wave * n, why: `That's right for the first strong beam. In this one, the wave from the next layer is ${n} whole wavelengths behind.`, mistake: "one-part-only", work: [`2 × ${d} × ${sine} = ${show(wave * n)} nm`] },
              { value: wave / 2, why: "You left out the 2 for the way in and the way out.", mistake: "one-part-only", work: [`${d} × ${sine} / ${n} = ${show(wave / 2)} nm`] },
              { value: wave * n * n, why: `You multiplied by ${n}. But ${n} waves have to fit into the extra distance, so each one is shorter.`, mistake: "went-together", work: [`2 × ${d} × ${sine} × ${n} = ${show(wave * n * n)} nm`] },
            ],
            typed: { unit: "nm", hint: `Which n goes with the ${n === 2 ? "second" : "third"} beam? Then use 2 d sin θ = n λ.` },
            solution: [`The extra distance is 2 d sin θ = 2 × ${d} × ${sine} = ${fine(2 * d * sine)} nm.`, `In the ${n === 2 ? "second" : "third"} strong beam, ${n} whole waves fit into that.`, `So λ = ${fine(2 * d * sine)} / ${n} = ${show(wave)} nm.`],
            sense: `The first strong beam comes at a smaller angle, where the extra distance is just one wave of ${show(wave)} nm.`,
            proof: () => solve((l) => extra(angle, d) - n * l, 0.001, 3),
          };
        }
        const [block, wide] = r.pick(FILTERS), speed = 396 / (2 * wide), who = r.pick(["Neutrons of many speeds", "Neutrons of all different speeds", "Slow and fast neutrons, all mixed together,"]), place = r.pick(["a long block of", "a thick filter of", "a column of"]), slow = r.chance(0.5);
        if (slow) return {
          question: `${who} from a reactor enter ${place} tiny crystals of ${block}. The widest spacing between layers in them is ${wide} nm. A neutron with a speed v, in m/s, has a wavelength of 396/v nm. Only neutrons slower than a certain speed go straight through. What speed is that, in m/s?`,
          right: { value: speed, why: `Waves longer than 2 d = ${show(2 * wide)} nm can't be reflected at any angle. Setting 396 / v = ${show(2 * wide)} gives v = ${show(speed)} m/s.` },
          wrong: [
            { value: speed * 2, why: "You used d instead of 2 d. The wave goes down to the next layer and comes back up.", mistake: "one-part-only", work: [`396 / ${wide} = ${show(speed * 2)} m/s`] },
            { value: 396 * 2 * wide, why: "You multiplied. But a longer wave means a slower neutron, so you have to divide.", mistake: "went-together", work: [`396 × ${show(2 * wide)} = ${show(396 * 2 * wide)} m/s`] },
            { value: 2200, why: "That's the usual speed of neutrons at room temperature. But the block doesn't slow them down to that. It just reflects out the ones whose waves fit its layers.", mistake: "little-balls" },
          ],
          typed: { unit: "m/s", hint: "What wavelength is too long for every angle? And how fast is a neutron with that wavelength?" },
          solution: ["The tiny crystals point in all directions, so if any angle works for a neutron, it sooner or later hits a crystal tilted that way and gets reflected out the side.", `For waves longer than 2 d = ${show(2 * wide)} nm there is no such angle, because the extra distance can never be longer than that.`, `396 / v = ${show(2 * wide)} gives v = ${show(speed)} m/s. Slower neutrons have longer waves, so they go straight through.`],
          sense: "At room temperature neutrons fly at about 2,200 m/s, so the ones that come through are the few very slow ones.",
          proof: () => PLANCK / (1.675e-27 * solve((l) => extra(89.999, wide) - l, 0, 20) * 1e-9),
        };
        const turn = r.pick([20, 24, 30, 36, 40, 50, 60, 70, 80, 90, 100, 120] as const), half = (turn / 2) as keyof typeof SINES, sine = SINES[half], wave = 2 * d * sine;
        return {
          question: `A beam of X-rays falls on ${stuff}, whose layers are ${d} nm apart. A strong beam of the first order comes out, turned by ${turn}° from the old direction. What's the wavelength, in nm? (sin ${half}° = ${sine}${turn < 90 ? `, sin ${turn}° = ${show(Math.sin(turn * rad))}` : ""})`,
          right: { value: wave, why: `The beam comes in at θ and goes out at θ, so it's turned by 2 θ. That makes θ = ${half}°, and λ = 2 × ${d} × ${sine} = ${show(wave)} nm.` },
          wrong: [
            { value: 2 * d * Math.sin(turn * rad), why: `You put the whole turn of ${turn}° into the formula. The angle to the layers is half of that.`, mistake: "other-angle", work: [`2 × ${d} × sin ${turn}° = ${show(2 * d * Math.sin(turn * rad))} nm`] },
            { value: wave / 2, why: "You left out the 2 in front: once going in, once coming out.", mistake: "one-part-only", work: [`${d} × ${sine} = ${show(wave / 2)} nm`] },
            { value: 2 * d * cosine(turn / 2), why: "You measured from the line straight out of the crystal. The angle in Bragg's law is the one to the layers.", mistake: "other-angle", work: [`2 × ${d} × cos ${half}° = ${show(2 * d * cosine(turn / 2))} nm`] },
          ],
          typed: { unit: "nm", hint: "Make a sketch. The beam comes in at θ to the layers and leaves at θ on the other side. How far has it been turned?" },
          solution: ["The beam comes down at the angle θ to the layers and goes back up at the same angle, so altogether it's turned by 2 θ.", `That makes θ = ${turn}° / 2 = ${half}°.`, `First order means one wavelength: λ = 2 d sin θ = 2 × ${d} × ${sine} = ${show(wave)} nm.`],
          sense: `The longest wave these layers could reflect is ${show(2 * d)} nm, and it would come straight back, turned by 180°.`,
          proof: () => { const a = 0.4, o = a + turn * rad, into = [Math.cos(a), Math.sin(a)], out = [Math.cos(o), Math.sin(o)], change = [out[0] - into[0], out[1] - into[1]]; return d * Math.hypot(change[0], change[1]); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const angle = r.pick(ANGLES), sine = SINES[angle], wave = 2 * d * sine, V = 1.5 / (wave * wave);
        if (V < 25 || V > 900) return null;
        return {
          question: `Electrons get a push from a voltage and then hit a crystal of ${stuff}, with layers ${d} nm apart. You raise the voltage until the first strong beam comes off at ${angle}° to the layers. What voltage is that? (sin ${angle}° = ${sine}. Electrons pushed by 150 volts have a wavelength of 0.1 nm.)`,
          right: { value: V, why: `λ = 2 d sin θ = ${fine(wave)} nm. That's ${fine(wave / 0.1)} times 0.1 nm, and the voltage goes as 1/λ²: 150 / ${fine(wave / 0.1)}² = ${show(V)} volts.` },
          wrong: [
            { value: 15 / wave, why: "You changed the voltage by the same factor as the wavelength. But a voltage gives energy, and energy goes with the square of the momentum.", mistake: "misplaced-square", work: [`150 / ${fine(wave / 0.1)} = ${show(15 / wave)} volts`] },
            { value: V * 4, why: "You left out the 2 in Bragg's law, so your wavelength came out only half as long.", mistake: "one-part-only", work: [`${d} × ${sine} = ${fine(wave / 2)} nm`, `150 / ${fine(wave / 0.2)}² = ${show(V * 4)} volts`] },
            { value: 150 * (wave / 0.1) ** 2, why: "You went the wrong way. A longer wave takes a slower electron, so a smaller voltage.", mistake: "went-together", work: [`150 × ${fine(wave / 0.1)}² = ${show(150 * (wave / 0.1) ** 2)} volts`] },
          ],
          typed: { unit: "volts", hint: "Get the wavelength from the crystal first. Then compare it with 0.1 nm at 150 volts, and remember the square." },
          solution: [`The crystal gives us the wavelength: λ = 2 × ${d} × ${sine} = ${fine(wave)} nm.`, `Compare that with 0.1 nm at 150 volts. The wave is ${fine(wave / 0.1)} times as long, so the momentum is 1/${fine(wave / 0.1)} of what it was there.`, `Energy goes with the square of the momentum: 150 / ${fine(wave / 0.1)}² = 150 / ${fine((wave / 0.1) ** 2)} = ${show(V)}.`, `So the voltage is about ${show(V)} volts.`],
          sense: "Davisson and Germer used 54 volts on nickel in 1927. Tens or hundreds of volts are just right for the spacing of atoms. (A real crystal pulls the electrons in and speeds them up a little, so you'd need a few volts less.)",
          proof: () => solve((v) => PLANCK / (ELECTRON * pushed(v, ELECTRON)) - extra(angle, d) * 1e-9, 3, 5000),
        };
      }
      if (kind === 1) {
        const angle = r.pick(ANGLES), sine = SINES[angle], wave = 2 * d * sine, v = 396 / wave;
        if (v > 12000) return null;
        return {
          question: `A crystal of ${stuff}, with layers ${d} nm apart, sits in a beam of neutrons of many speeds. It's tilted so that the beam meets the layers at ${angle}°. How fast are the neutrons in the strong beam of the first order, in m/s? (sin ${angle}° = ${sine}. A neutron with a speed v has a wavelength of 396/v nm, with v in m/s.)`,
          right: { value: v, why: `The crystal picks out λ = 2 × ${d} × ${sine} = ${fine(wave)} nm, and neutrons with that wavelength fly at 396 / ${fine(wave)} = ${show(v)} m/s.` },
          wrong: [
            { value: 2 * v, why: "You left out the 2 in Bragg's law, so your wavelength came out too short and your speed too high.", mistake: "one-part-only", work: [`${d} × ${sine} = ${fine(wave / 2)} nm`, `396 / ${fine(wave / 2)} = ${show(2 * v)} m/s`] },
            { value: 396 / (2 * d * cosine(angle)), why: "You measured the angle from the line straight out of the crystal. What counts is the angle to the layers.", mistake: "other-angle", work: [`2 × ${d} × cos ${angle}° = ${fine(2 * d * cosine(angle))} nm`, `396 / ${fine(2 * d * cosine(angle))} = ${show(396 / (2 * d * cosine(angle)))} m/s`] },
            { value: 396 * wave, why: "You multiplied. But a longer wave means a slower neutron.", mistake: "went-together", work: [`396 × ${fine(wave)} = ${show(396 * wave)} m/s`] },
          ],
          typed: { unit: "m/s", hint: "Two steps: what wavelength fits these layers at this angle, and how fast is a neutron with that wavelength?" },
          solution: ["At this angle, only one wavelength in the first order keeps all the layers in step.", `λ = 2 d sin θ = 2 × ${d} × ${sine} = ${fine(wave)} nm.`, `λ = 396 / v, so v = 396 / ${fine(wave)} = ${show(v)} m/s.`],
          sense: "This is how you pick neutrons of one speed out of a mixed beam. Tilt the crystal and you choose a different speed.",
          proof: () => { const l = extra(angle, d) * 1e-9; return solve((s) => 1.675e-27 * s * l - PLANCK, 0, 1e5); },
        };
      }
      const [first, second] = r.some(ANGLES, 2), s1 = SINES[first], s2 = SINES[second], wave = 2 * d * s1, d2 = wave / (2 * s2), sample = r.pick(["a new medicine", "a protein", "an unknown mineral", "a new magnet", "an old paint", "a meteorite"]);
      if (d2 < 0.13 || d2 > 1.4 || Math.abs(d2 / d - 1) < 0.1) return null;
      return {
        question: `${stuff[0].toUpperCase()}${stuff.slice(1)} has layers ${d} nm apart, and with certain X-rays it gives its first strong beam at ${first}° to the layers. Then the same X-rays fall on a crystal of ${sample}, and its first strong beam comes at ${second}° to the layers. How far apart are the layers in that crystal, in nm? (sin ${first}° = ${s1}, sin ${second}° = ${s2})`,
        right: { value: d2, why: `Both have the same wavelength, so d sin θ is the same: ${d} × ${s1} / ${s2} = ${show(d2)} nm.` },
        wrong: [
          { value: (d * s2) / s1, why: `You made the spacing grow with the angle. But d sin θ is fixed here, so the ${second > first ? "larger" : "smaller"} angle means layers that are ${second > first ? "closer together" : "farther apart"}.`, mistake: "went-together", work: [`${d} × ${s2} / ${s1} = ${show((d * s2) / s1)} nm`] },
          { value: (d * cosine(first)) / cosine(second), why: "You measured both angles from the line straight out of the crystal. In Bragg's law you measure them from the layers.", mistake: "other-angle", work: [`${d} × cos ${first}° / cos ${second}° = ${show((d * cosine(first)) / cosine(second))} nm`] },
          { value: 2 * d2, why: "You used the 2 for the first crystal and forgot it for the second. In both, the wave goes in and comes back out.", mistake: "one-part-only", work: [`2 × ${d} × ${s1} = ${fine(wave)} nm`, `${fine(wave)} / ${s2} = ${show(2 * d2)} nm`] },
        ],
        typed: { unit: "nm", hint: "The first crystal gives you the wavelength. Then use Bragg's law again, for the second one." },
        solution: [`For the first crystal, λ = 2 × ${d} × ${s1} = ${fine(wave)} nm.`, `For the second, 2 × d × ${s2} has to be the same ${fine(wave)} nm.`, `So d = ${fine(wave)} / (2 × ${s2}) = ${show(d2)} nm.`],
        sense: `The beam came at a ${second > first ? "larger" : "smaller"} angle than with ${stuff}, so the layers should be ${second > first ? "closer together" : "farther apart"}, and they are.`,
        proof: () => solve((gap) => extra(second, gap) - extra(first, d), 0, 10),
      };
    },
  },
  {
    id: "size-of-atoms", name: "Why atoms don't shrink",
    spot: "You have an electron and a nucleus, and the question is why it doesn't fall in, what a smaller or bigger size would cost, or how big some other kind of atom is.",
    teach: [
      "Think about renting an apartment. The closer you live to the center of town, the more you save on getting there, but the higher the rent. For the electron, being close to the nucleus saves electric energy, −e²/a. The rent is energy of motion, ħ²/(2 m a²), because staying in a small space takes a wide spread of momentum.",
      "Cut the size in half. The savings double, but the rent gets four times as high, because of the square. At a tenth of the size you save ten times as much and pay a hundred times the rent. So very close in, the rent always wins, and far out there's hardly anything to save. Somewhere in between the total is lowest, and that's where the atom settles.",
      "For hydrogen the best size is 0.053 nm. The rent is 13.6 eV, the savings are 27.2 eV, and that leaves −13.6 eV. The minus sign means you'd have to pay 13.6 eV to pull the electron out.",
      "The formula a = ħ²/(m e²) tells you the rest. A heavier particle pays less rent, because m is on the bottom, so its atom is smaller. A stronger pull makes the atom smaller too.",
    ],
    see: {
      demo: { plot: "atomsize" },
      guess: "At 0.053 nm the total is −13.6 eV. Suppose you squeeze the atom to about half that, 0.027 nm. Will the total go down, because the electron is closer to the nucleus, or will it go up?",
      saw: "It goes up, to about −1 eV. The electric energy has doubled to −53 eV, but the energy of motion has grown from 13.6 to 52 eV, nearly four times. Go the other way, to 0.106 nm, and the total goes up again, to −10.2 eV. The bottom is in between.",
    },
    plan: [
      "Write down two energies: motion, which goes as 1/a², and pull, which goes as −1/a.",
      "When the size changes, follow each one separately. One gets a square and the other doesn't.",
      "Add them, with their signs.",
      "For another kind of atom, use a = ħ²/(m e²). More mass or a stronger pull makes it smaller.",
    ],
    say: {
      ask: "The nucleus pulls the electron. Why doesn't it fall in?",
      points: ["Close to the nucleus the electron would be in a very small space", "A small space means a wide spread of momentum", "That costs energy of motion, which grows with the square", "The pull gives back less than that, so a smaller atom has more energy, not less"],
      model: "If it fell in, it would be in a tiny space, and then its momentum would have to be spread out enormously. That means a huge energy of motion. The pull does give some energy back, but at half the size it gives only twice as much, while the energy of motion becomes four times as big. So a smaller atom would cost energy, and there's nothing to pay for it.",
    },
    step: "Why atoms have a size",
    before: { lesson: "atoms", what: "how big atoms are and what holds things together" },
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
        const k = r.pick([2, 3, 4, 5, 6, 8, 10]), tight = r.chance(0.6), s = tight ? 1 / k : k, kind = r.int(0, 2), way = tight ? "squeezed" : "stretched", who = r.pick(["A hydrogen atom", "An atom of hydrogen", "A single hydrogen atom", "In a thought experiment, a hydrogen atom"]);
        if (kind === 0) return {
          question: `${who} has an energy of motion of 13.6 eV. Then it's ${way} to ${tight ? `1/${k} of` : `${k} times`} its size. What's its energy of motion now, in eV?`,
          right: { value: motion(s), why: `The momentum gets ${k} times ${tight ? "bigger" : "smaller"}, and the energy goes with its square: 13.6 ${tight ? "×" : "/"} ${k * k} = ${num(motion(s))} eV.` },
          wrong: [
            { value: tight ? GROUND * k : GROUND / k, why: `The momentum changes by a factor of ${k}. But the energy of motion is p²/2m, so you have to square that factor.`, mistake: "misplaced-square", work: [`13.6 ${tight ? "×" : "/"} ${k} = ${num(tight ? GROUND * k : GROUND / k)} eV`] },
            { value: tight ? GROUND / (k * k) : GROUND * k * k, why: `You went the wrong way. ${tight ? "Less" : "More"} space means ${tight ? "more" : "less"} momentum.`, mistake: "went-together", work: [`13.6 ${tight ? "/" : "×"} ${k * k} = ${num(tight ? GROUND / (k * k) : GROUND * k * k)} eV`] },
            { value: k * k, why: `${k * k} is the factor. Now use it on the 13.6 eV.`, mistake: "stopped-early", work: [`${k}² = ${k * k}`] },
          ],
          typed: { unit: "eV", hint: "What happens to the spread in momentum? Then use energy of motion = p²/2m." },
          solution: [`The space is ${k} times ${tight ? "smaller" : "bigger"}, so the spread in momentum is ${k} times ${tight ? "bigger" : "smaller"}.`, `Energy of motion goes with the square of that: ${k}² = ${k * k}.`, `13.6 ${tight ? "×" : "/"} ${k * k} = ${num(motion(s))} eV.`],
          sense: tight ? "This is the rent for a smaller space, and it climbs steeply." : "With more room, the electron can take it easy.",
          proof: () => (GROUND * momentumSpread(s) ** 2) / momentumSpread(1) ** 2,
        };
        if (kind === 1) return {
          question: `${who} has an electric energy of −27.2 eV. Then it's ${way} to ${tight ? `1/${k} of` : `${k} times`} its size. What's its electric energy now, in eV?`,
          right: { value: pull(s), why: `The electric energy is −e²/a. When a gets ${k} times ${tight ? "smaller" : "bigger"}, it becomes −27.2 ${tight ? "×" : "/"} ${k} = ${num(pull(s))} eV.` },
          wrong: [
            { value: tight ? pull(1) * k * k : pull(1) / (k * k), why: "You used a square. That's for the energy of motion, which goes as 1/a². The electric energy goes as 1/a.", mistake: "misplaced-square", work: [`−27.2 ${tight ? "×" : "/"} ${k * k} = ${num(tight ? pull(1) * k * k : pull(1) / (k * k))} eV`] },
            { value: tight ? pull(1) / k : pull(1) * k, why: `You went the wrong way. ${tight ? "Closer to" : "Farther from"} the nucleus, the pull holds the electron ${tight ? "more" : "less"} tightly.`, mistake: "went-together", work: [`−27.2 ${tight ? "/" : "×"} ${k} = ${num(tight ? pull(1) / k : pull(1) * k)} eV`] },
            { value: -pull(s), why: "The size is right, but the minus sign got lost. A plus would mean that the nucleus pushes the electron away. It pulls, so you'd have to pay to get the electron out, and that's what the minus says.", mistake: "held-off", work: [`27.2 ${tight ? "×" : "/"} ${k} = ${num(-pull(s))} eV`] },
          ],
          typed: { unit: "eV", hint: "The electric energy is −e²/a. What happens to it when a changes?" },
          solution: ["The electric energy is −e²/a, and there's no square on that a.", `The size a is ${k} times ${tight ? "smaller" : "bigger"}, so the energy is ${k} times ${tight ? "farther below" : "closer to"} zero.`, `−27.2 ${tight ? "×" : "/"} ${k} = ${num(pull(s))} eV.`],
          sense: "The minus sign means bound. If the electron weren't moving, that's how much energy it would need to get away from the pull.",
          // Another way: carry the electron in from far away in small steps, and add up what the pull does.
          proof: () => { let e = 0; for (let at = SIZE * s; at < SIZE * s * 1e4; at *= 1.001) e -= (PULL / (at * 1.0005) ** 2) * at * 0.001; return e; },
        };
        const total = motion(s) + pull(s), up = total > -GROUND, word = tight ? "smaller" : "bigger";
        if (Math.abs(total) < 0.5) return null;
        return {
          question: `At its natural size, hydrogen has a total energy of −13.6 eV. Suppose it's ${way} to ${tight ? `1/${k} of` : `${k} times`} that size. What happens to its total energy?`,
          right: { text: "It goes up, so something has to pay for it", value: "up", why: `The atom sits at the size with the lowest total. A ${word} one has ${num(motion(s))} eV of motion and ${num(pull(s))} eV from the pull, which adds up to ${num(total)} eV.` },
          wrong: [
            tight
              ? { text: "It goes down, because the electron is closer to the nucleus", value: "down", why: `The electric energy does go down. But the energy of motion rises more, by a factor of ${k * k} against ${k}.`, mistake: "one-part-only" as const, work: [`Pull: −27.2 × ${k} = ${num(pull(s))} eV`, "Left out the motion."] }
              : { text: "It goes down, because the electron moves more slowly", value: "down", why: "The energy of motion does go down. But you lose even more of the electric energy.", mistake: "one-part-only" as const, work: [`Motion: 13.6 / ${k * k} = ${num(motion(s))} eV`, "Left out the pull."] },
            { text: "It stays the same, because the two energies always balance", value: "same", why: "They don't balance. One goes as 1/a² and the other as 1/a, so their sum depends on the size.", mistake: "misplaced-square", work: [`Both change by a factor of ${k}.`] },
            { text: "It goes up, because the nucleus pushes the electron away", value: "push", why: `Between plus and minus there's only a pull. ${tight ? "What goes up is the energy of motion, because the wave is in a small space" : "What costs energy here is moving the electron farther out, against that pull"}.`, mistake: "held-off" },
          ],
          solution: ["Follow the two energies one at a time.", `Motion goes as 1/a²: 13.6 ${tight ? "×" : "/"} ${k * k} = ${num(motion(s))} eV.`, `The pull goes as 1/a: −27.2 ${tight ? "×" : "/"} ${k} = ${num(pull(s))} eV.`, `Together that's ${num(total)} eV, which is higher than −13.6 eV.`],
          sense: "Left alone, an atom goes to the size with the least energy. Any other size has to cost something, or the atom would already be there.",
          proof: () => { const e = (a: number) => MOTION / (a * a) - PULL / a, at = e(SIZE * s), before = e(SIZE); return at > before + 0.01 ? (up ? "up" : "?") : at < before - 0.01 ? "down" : "same"; },
        };
      }
      if (level === 2) {
        const parts = r.pick([[1, 4], [1, 3], [2, 5], [3, 5], [2, 3], [3, 4], [3, 2], [2, 1], [5, 2], [3, 1], [4, 1], [5, 1], [4, 5], [6, 5], [4, 3], [5, 4], [5, 3], [3, 10], [7, 10], [8, 1], [10, 1], [1, 5]] as const), s = parts[0] / parts[1], push = cents(motion(s)), hold = cents(-pull(s)), total = cents(push - hold), cost = cents(total + GROUND), askCost = r.chance(0.5);
        const say = parts[1] === 1 ? `${parts[0]} times` : s > 1 ? `${Number.isInteger(s * 20) ? num(s) : `${parts[0]}/${parts[1]}`} times` : `${parts[0]}/${parts[1]} of`, size = num(round(NATURAL * s)), of = Number.isInteger(s * 20) ? num(s) : `(${parts[0]}/${parts[1]})`;
        const scene = r.pick(["Suppose a hydrogen atom had", "Imagine a hydrogen atom that's been forced to", "Picture a hydrogen atom held at"]);
        if (Math.abs(total) < 1 || cost < 0.4) return null;
        const alone = askCost ? cents(2 * GROUND - hold) : -hold, slack = cents(GROUND / s), same = cents(slack - hold);
        return {
          question: askCost
            ? `${scene} ${say} its natural size of 0.053 nm. At the natural size the energy of motion is 13.6 eV and the electric energy is −27.2 eV. How much energy, in eV, does it take to bring the atom from its natural size to this one?`
            : `${scene} ${say} its natural size of 0.053 nm. At the natural size the energy of motion is 13.6 eV and the electric energy is −27.2 eV. What would its total energy be, in eV?`,
          right: { value: askCost ? cost : total, why: `Motion: 13.6 / ${of}² = ${more(push)} eV. Pull: −27.2 / ${of} = ${more(-hold)} eV. Together ${more(total)} eV${askCost ? `, which is ${more(cost)} eV above −13.6 eV` : ""}.` },
          wrong: [
            { value: askCost ? Math.abs(cents(same + GROUND)) : same, why: "You changed both energies by the same factor. But the energy of motion goes with the square of the momentum, so it goes as 1/a².", mistake: "misplaced-square", work: [`13.6 / ${of} = ${more(slack)}`, `${more(slack)} − ${more(hold)} = ${more(same)} eV`, ...(askCost ? [`That is ${more(Math.abs(cents(same + GROUND)))} eV away from −13.6 eV`] : [])] },
            ...(Math.abs(alone) > 0.1 ? [{ value: askCost ? Math.abs(alone) : alone, why: "You followed only the electric energy. The energy of motion changes too, and it goes as 1/a².", mistake: "one-part-only", work: [`−27.2 / ${of} = ${more(-hold)} eV`, ...(askCost ? [`That is ${more(Math.abs(alone))} eV away from −27.2 eV`] : [])] }] : []),
            { value: cents(push + hold), why: "The electric energy is below zero, so you have to subtract it, not add it. The nucleus pulls, it doesn't push.", mistake: "held-off", work: [`${more(push)} + ${more(hold)} = ${num(cents(push + hold), 5)} eV`] },
            { value: askCost ? total : cost, why: askCost ? "That's the total energy at the new size. The question asks how far it is above the −13.6 eV of the natural size." : "That's how much energy it takes to get there. The total itself is measured from zero, where the electron is free.", mistake: "stopped-early", work: [askCost ? `${more(push)} − ${more(hold)} = ${more(total)} eV` : `${more(total)} + 13.6 = ${more(cost)} eV`] },
          ],
          typed: { unit: "eV", hint: `Motion goes as 1/a² and the pull as 1/a. Here a is ${of.replace(/[()]/g, "")} times the natural size.` },
          solution: [`The size is ${of.replace(/[()]/g, "")} times the natural one, about ${size} nm.`, `Energy of motion goes as 1/a²: 13.6 / ${of}² = ${more(push)} eV.`, `Electric energy goes as 1/a: −27.2 / ${of} = ${more(-hold)} eV.`, `The total is ${more(push)} − ${more(hold)} = ${more(total)} eV.`, ...(askCost ? [`At the natural size it was −13.6 eV, so it takes ${more(total)} + 13.6 = ${more(cost)} eV.`] : [])],
          sense: total > 0 ? "Above zero, the electron wouldn't even be bound anymore. Atoms resist being squeezed, and that's a big part of why the floor holds you up." : "It's above −13.6 eV, as it has to be, because the natural size is the one with the lowest total.",
          proof: () => { const e = (a: number) => MOTION / (a * a) - PULL / a; return e(best(1, 1).a * s) - (askCost ? best(1, 1).energy : 0); },
        };
      }
      const [atom, mass, strength, tell] = r.pick([
        ["a helium nucleus with a single electron", 1, 2, "The nucleus pulls 2 times as hard as in hydrogen."], ["a lithium nucleus with a single electron", 1, 3, "The nucleus pulls 3 times as hard as in hydrogen."],
        ["a beryllium nucleus with a single electron", 1, 4, "The nucleus pulls 4 times as hard as in hydrogen."], ["a carbon nucleus with a single electron", 1, 6, "The nucleus pulls 6 times as hard as in hydrogen."],
        ["a boron nucleus with a single electron", 1, 5, "The nucleus pulls 5 times as hard as in hydrogen."], ["a nitrogen nucleus with a single electron", 1, 7, "The nucleus pulls 7 times as hard as in hydrogen."], ["a neon nucleus with a single electron", 1, 10, "The nucleus pulls 10 times as hard as in hydrogen."],
        ["an oxygen nucleus with a single electron", 1, 8, "The nucleus pulls 8 times as hard as in hydrogen."], ["an iron nucleus with a single electron, as in the glow around the Sun", 1, 26, "The nucleus pulls 26 times as hard as in hydrogen."],
        ["a proton with a muon instead of the electron", 186, 1, "A muon is 207 times heavier than an electron. But the proton isn't all that much heavier than a muon, so it moves a little too, and the muon acts as if it had 186 times the electron's mass."], ["a heavy hydrogen nucleus with a muon instead of the electron", 196, 1, "A muon is 207 times heavier than an electron. But the nucleus moves a little too, so the muon acts as if it had 196 times the electron's mass."],
        ["a helium nucleus with one muon and no electron", 201, 2, "A muon is 207 times heavier than an electron. But the nucleus moves a little too, so the muon acts as if it had 201 times the electron's mass. And the nucleus pulls 2 times as hard as in hydrogen."],
        ["an electron and its antiparticle, the positron, bound to each other", 0.5, 1, "Both of them move around the point halfway between. It works out as if only one of them moved, with half the mass of an electron."],
        ["an electron bound to an impurity atom in a silicon crystal", 0.26, 1 / 11.7, "In the crystal the electron acts as if it had 0.26 times its mass, and the pull is 11.7 times weaker."],
        ["an electron bound to an impurity atom in a gallium arsenide crystal", 0.067, 1 / 12.9, "In the crystal the electron acts as if it had 0.067 times its mass, and the pull is 12.9 times weaker."],
        ["an electron bound to an impurity atom in an indium phosphide crystal", 0.08, 1 / 12.5, "In the crystal the electron acts as if it had 0.08 times its mass, and the pull is 12.5 times weaker."],
        ["an electron bound to an impurity atom in a germanium crystal", 0.12, 1 / 16, "In the crystal the electron acts as if it had 0.12 times its mass, and the pull is 16 times weaker."],
      ] as const);
      const a = NATURAL / (mass * strength), E = GROUND * mass * strength * strength, weak = strength < 1, times = weak ? round(1 / strength, 3) : strength, both = mass !== 1 && strength !== 1;
      const lead = r.pick(["Think of", "Physicists study", "Here's a strange kind of atom:"]), inside = `${lead} ${atom}. ${tell}`;
      const milli = weak, unitE = milli ? "thousandths of an eV" : "eV", ue = milli ? 1000 : 1;
      if (r.chance(0.5)) {
        const down = a < 0.01, u = down ? 1000 : 1, unit = down ? "thousandths of a nm" : "nm", factor = round(mass * strength, 4), below = both ? `(${mass} × ${more(strength)})` : `${mass !== 1 ? mass : strength}`;
        return {
          question: `${inside} Hydrogen has a size of 0.053 nm, from a = ħ²/(m e²). How big is this one, in ${unit}? (The strength of the pull is in the e².)`,
          right: { value: a * u, why: `The mass and the pull are both on the bottom of the fraction, so a = 0.053 / ${below} = ${num(a)} nm.` },
          wrong: [
            { value: NATURAL * mass * strength * u, why: "You multiplied. But a heavier particle or a stronger pull makes the atom smaller, because both are on the bottom of the fraction.", mistake: "went-together", work: [`0.053 × ${below.replace(/[()]/g, "")} = ${num(NATURAL * mass * strength)} nm`] },
            { value: (NATURAL / (mass * mass * strength * strength)) * u, why: "You squared the factor. But in the size, the mass and the pull each come in just once. It's the energy that has a square.", mistake: "misplaced-square", work: [`${more(factor)}² = ${more(factor ** 2)}`, `0.053 / ${under(factor ** 2, 4)} = ${num(NATURAL / factor ** 2)} nm`] },
            ...(both ? [{ value: (NATURAL / mass) * u, why: `You used the mass and forgot the pull, which is ${weak ? `${times} times weaker` : `${times} times stronger`} here.`, mistake: "one-part-only", work: [`0.053 / ${mass} = ${num(NATURAL / mass)} nm`] }] : [{ value: NATURAL * u, why: "That's the size of hydrogen. Here the balance between motion and pull is different.", mistake: "one-part-only", work: ["All atoms are 0.053 nm in size."] }]),
          ],
          typed: { unit, hint: "In a = ħ²/(m e²), what happens when m changes? And what happens when the pull e² changes?" },
          solution: ["The size comes from the balance of motion and pull: a = ħ²/(m e²).", `The mass is ${mass === 1 ? "the same as in hydrogen" : `${mass} times the electron's, so we divide the size by ${mass}`}.`, `The pull is ${strength === 1 ? "the same as in hydrogen" : weak ? `${times} times weaker, so the size gets ${times} times bigger` : `${times} times stronger, so the size gets ${times} times smaller`}.`, `0.053 ${mass === 1 ? "" : `/ ${mass} `}${strength === 1 ? "" : weak ? `× ${times} ` : `/ ${times} `}= ${num(a)} nm${down ? `, or ${num(a * u)} thousandths of a nm` : ""}.`],
          sense: weak ? "An electron like this is spread out over thousands of the crystal's atoms or more. It's a huge atom living inside a crystal." : mass > 100 ? "The muon gets so close that people use it to measure how big the nucleus itself is." : mass < 1 ? "It lives for less than a millionth of a second. Then the two destroy each other in a flash." : "In an ordinary atom of this kind, the innermost electrons are about this close as well.",
          proof: () => best(mass, strength).a * u,
        };
      }
      return {
        question: `${inside} In hydrogen the lowest energy is −13.6 eV, and it's −e²/(2 a), with a = ħ²/(m e²). How much energy does it take to pull this one apart, in ${unitE}? (The strength of the pull is in the e².)`,
        right: { value: E * ue, why: `The mass comes in once. The pull comes in squared, once through the e² on top and once because it changes the size: 13.6 × ${mass === 1 ? "" : `${mass} × `}${strength === 1 ? "1" : weak ? `1/${times}²` : `${times}²`} = ${num(E)} eV.`.replace(" × 1 =", " =") },
        wrong: [
          ...(strength !== 1 ? [{ value: GROUND * mass * strength * ue, why: `You used the pull once. But a ${weak ? "weaker" : "stronger"} pull also makes the atom ${weak ? "bigger" : "smaller"}, and that counts a second time. So the pull comes in squared.`, mistake: "misplaced-square", work: [`13.6 ${mass === 1 ? "" : `× ${mass} `}${weak ? "/" : "×"} ${times} = ${num(GROUND * mass * strength)} eV`] }] : [{ value: GROUND * mass * mass * ue, why: "You squared the mass. It comes in only once, through the size of the atom.", mistake: "misplaced-square", work: [`13.6 × ${mass}² = ${num(GROUND * mass * mass)} eV`] }]),
          { value: (GROUND / (mass * strength * strength)) * ue, why: `You changed the energy in the same direction as the size. But ${E > GROUND ? "a smaller atom is bound more tightly" : "a bigger atom is bound more loosely"}.`, mistake: "went-together", work: [`13.6 divided instead of multiplied: ${num(GROUND / (mass * strength * strength))} eV`] },
          { value: GROUND * (mass === 1 ? 1 : strength === 1 ? 1 : strength * strength) * ue, why: mass === 1 || strength === 1 ? "That's the value for hydrogen. Here the size is different, and so is the energy." : "You used the pull and forgot that the mass is different too.", mistake: "one-part-only", work: [mass === 1 || strength === 1 ? "13.6 eV as in hydrogen" : `13.6 ${weak ? `/ ${times}²` : `× ${times}²`} = ${num(GROUND * strength * strength)} eV`] },
        ],
        typed: { unit: unitE, hint: "Put a = ħ²/(m e²) into −e²/(2 a). How many times does the pull come in, and how many times the mass?" },
        solution: ["We put the size into the energy. With a = ħ²/(m e²), e²/(2 a) becomes m (e²)²/(2 ħ²). So the mass comes in once and the pull squared.", `Mass: ${mass === 1 ? "the same as in hydrogen, so nothing changes" : `a factor of ${mass}`}. Pull: ${strength === 1 ? "the same as in hydrogen, so nothing changes" : weak ? `a factor of 1/${times}², which is 1/${num(times * times)}` : `a factor of ${times}² = ${times * times}`}.`, `13.6 ${mass === 1 ? "" : `× ${mass} `}${strength === 1 ? "" : weak ? `/ ${under(times * times)} ` : `× ${times * times} `}= ${num(E)} eV${milli ? `, or ${num(E * 1000)} thousandths of an eV` : ""}.`],
        sense: weak ? "At room temperature the jostling of the atoms is worth 26 thousandths of an eV. So electrons like this come loose easily, and that's how computer chips get their free electrons." : E > 1000 ? "That's as much energy as an X-ray photon has, and X-rays are what atoms like this send out." : mass < 1 ? "That's half as much as in hydrogen, and the pair is twice as big. Both fit a lighter particle." : "That's much more than for hydrogen, as it should be with a stronger pull.",
        proof: () => -best(mass, strength).energy * ue,
      };
    },
  },
  {
    id: "energy-steps", name: "Light is the difference of two levels",
    spot: "You have an atom with certain energy levels, a jump from one to another, and the light that goes out or comes in.",
    teach: [
      "Think of a ladder standing in a pit. The electron sits on one of the rungs, never between two of them. To climb, it needs exactly the energy between its rung and a higher one, and when it drops, it gives back exactly that much as one photon. So the light doesn't tell you how high a rung is. It tells you the distance between two rungs.",
      "That's why the jumps fit together like the legs of a trip. Going from level 3 to 2 and then from 2 to 1 gives off the same energy in all as going straight from 3 to 1. In hydrogen that's 1.9 + 10.2 = 12.1 eV.",
      "Why are there rungs at all? An electron held in an atom is a wave in a small space, like the wave on a guitar string. Only certain shapes fit, and each shape has its own frequency. Since E = h f, each has its own energy.",
      "Hydrogen's levels are at −13.6/n² eV, which gives −13.6, −3.4, −1.51, −0.85 and so on. They get closer and closer together toward zero. At zero you're out of the pit, and the electron is free.",
    ],
    see: {
      demo: { plot: "starlight" },
      guess: "Set the lamp to 1, hydrogen. It's hot, with atoms in many different levels. Will its light be a smooth rainbow or a few sharp lines? Then compare the lines with the dark ones in the light of the star above.",
      saw: "Hydrogen gives only a few lines here, among them red at 656 nm and blue-green at 486 nm. Those are the falls from level 3 to 2 and from 4 to 2. The star has dark lines in the very same places, because its cooler outer gas absorbs exactly the energies that lift hydrogen up from level 2.",
    },
    plan: [
      "Draw the ladder, with a line for each energy and the lowest at the bottom.",
      "Mark where the electron is before the jump and where it is after.",
      "Subtract: the upper energy minus the lower one. Watch the minus signs.",
      "If several photons are possible, list every pair of levels that a fall can connect.",
      "If you want the wavelength, divide 1,240 by the energy in eV. That gives you nanometers.",
    ],
    say: {
      ask: "Why does a glowing gas give off sharp colored lines instead of a rainbow?",
      points: ["The electron in an atom is a trapped wave", "Only certain waves fit, so only certain energies are possible", "Light carries off the difference between two of these energies", "Only certain differences means only certain colors"],
      model: "In an atom the electron is a wave held in a small space, and only certain waves fit there, as on a guitar string. So the atom can have only certain energies. When it falls from one to a lower one, the light carries off exactly the difference. There are only so many differences, so there are only so many colors, and each one is sharp.",
    },
    step: "Only certain energies",
    before: { lesson: "atoms", what: "what atoms are made of, and how light tells you which atoms are in a flame" },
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
          question: `In ${atom}, one of the energy levels is at ${num(up)} eV and a lower one is at ${num(low)} eV. ${takes ? "An atom in the lower level absorbs one photon and ends up in the upper one. How much energy does the photon bring, in eV?" : "An atom falls from the upper level to the lower one and gives off one photon. How much energy does the photon carry, in eV?"}`,
          right: { value: E, why: `The photon has the difference: ${num(up)} − (${num(low)}) = ${num(E)} eV.` },
          wrong: [
            { value: Math.abs(low), why: takes ? `That's how far the lower level is below zero. It would be right if the electron were pulled all the way out of the atom. This one only goes up to ${num(up)} eV.` : `That's how far the lower level is below zero. It would be right for a free electron falling in from outside. This one starts at ${num(up)} eV.`, mistake: "step-for-jump", work: [`Lower level: ${num(low)} eV`] },
            { value: Math.abs(up), why: `That's how far the upper level is below zero. It's what it would take to get the electron out of the atom from there, not the distance between the two levels.`, mistake: "step-for-jump", work: [`Upper level: ${num(up)} eV`] },
            { value: Math.abs(up + low), why: "You added the two. Both are measured down from zero, so the distance between them is their difference.", mistake: "step-for-jump", work: [`${num(-up)} + ${num(-low)} = ${num(Math.abs(up + low))} eV`] },
          ],
          typed: { unit: "eV", hint: "Draw two lines, one at each energy. How far apart are they?" },
          solution: ["Both energies are measured down from zero, where the electron would be free.", `The distance between the levels is ${num(-low)} − ${num(-up)} = ${num(E)} eV.`, takes ? "To climb, the atom needs exactly this much, so that's what the photon has to bring, no more and no less." : "The atom has this much less energy after the fall, and the photon carries it off."],
          sense: E > 1.7 && E < 3.2 ? "Light between 1.7 and 3.2 eV is visible, so you could see this one." : E >= 3.2 ? "Above 3.2 eV it's ultraviolet light, which our eyes can't see." : "Below 1.7 eV it's infrared light, which our eyes can't see.",
          proof: () => { let e = low, brought = 0; while (e < up - 1e-9) { const bit = Math.min(0.001, up - e); e += bit; brought += bit; } return brought; },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const from = r.int(2, 6), to = r.int(1, from - 1), E = h(from) - h(to), takes = r.chance(0.35);
          return {
            question: `The levels of hydrogen are at −13.6/n² eV. Light ${takes ? `lifts a hydrogen atom from level ${to} to level ${from}` : `comes out when a hydrogen atom falls from level ${from} to level ${to}`}. What's the energy of the photon, in eV?`,
            right: { value: E, why: `13.6 × (1/${to * to} − 1/${from * from}) = ${more(-h(to))} − ${more(-h(from))} = ${num(E)} eV.` },
            wrong: [
              { value: GROUND / to - GROUND / from, why: "You have to square the n. The levels are at −13.6/n², not at −13.6/n.", mistake: "misplaced-square", work: [`13.6/${to} − 13.6/${from} = ${num(GROUND / to - GROUND / from)} eV`] },
              { value: -h(from), why: `That's how far level ${from} is below zero. The photon has only the difference between the two levels.`, mistake: "step-for-jump", work: [`13.6 / ${from * from} = ${num(-h(from))} eV`] },
              { value: -h(to), why: `That's how far level ${to} is below zero. The other end of this jump is level ${from}, not outside the atom.`, mistake: "step-for-jump", work: [`13.6 / ${to * to} = ${num(-h(to))} eV`] },
              { value: GROUND / (from - to) ** 2, why: `You used n = ${from} − ${to} = ${from - to}. Work out the two energies first, and then subtract them.`, mistake: "step-for-jump", work: [`13.6 / ${(from - to) ** 2} = ${num(GROUND / (from - to) ** 2)} eV`] },
            ],
            typed: { unit: "eV", hint: "Work out both levels from −13.6/n². The photon has their difference." },
            solution: [`Level ${to} is at −13.6 / ${to * to} = ${more(h(to))} eV.`, `Level ${from} is at −13.6 / ${from * from} = ${more(h(from))} eV.`, `The difference is ${more(-h(to))} − ${more(-h(from))} = ${num(E)} eV, and that's what the photon ${takes ? "brings" : "carries off"}.`],
            sense: to === 1 ? "Every jump that ends or begins in the lowest level has more than 10 eV, so it's ultraviolet light." : to === 2 ? "Jumps to or from level 2 are the ones we can see, or nearly so. Red, blue-green and violet are among them." : "High up the levels are close together, so jumps like this give only infrared light.",
            proof: () => down(from, to),
          };
        }
        if (kind === 1) {
          const [top, stop, low] = r.pick([[3, 2, 1], [4, 2, 1], [4, 3, 1], [4, 3, 2], [5, 2, 1], [5, 3, 1], [5, 4, 1], [5, 3, 2], [5, 4, 2], [6, 3, 1], [6, 3, 2], [6, 4, 2], [6, 5, 2]] as const), helium = r.chance(0.4), z = helium ? 4 : 1;
          const b = round(z * (h(top) - h(stop)), 3), c = round(z * (h(stop) - h(low)), 3), a = b + c, atom = helium ? "Singly charged helium" : "Hydrogen", down2 = r.chance(0.5), who = r.pick(["An atom", "One atom", "One of its atoms"]);
          return {
            question: down2
              ? `${atom} gives off photons of ${num(a)} eV when an atom falls straight from a certain high level to a low one. ${who} makes the same fall in two jumps, and the first photon has ${num(b)} eV. What's the energy of the second one, in eV?`
              : `In ${atom.charAt(0).toLowerCase()}${atom.slice(1)}, an atom makes a certain fall in two jumps, first with a photon of ${num(b)} eV and then with one of ${num(c)} eV. Another atom makes the same fall in one jump. What's the energy of its photon, in eV?`,
            right: { value: down2 ? c : a, why: down2 ? `The two jumps together make the whole fall: ${num(a)} − ${num(b)} = ${num(c)} eV.` : `One jump or two, the fall is the same: ${num(b)} + ${num(c)} = ${num(a)} eV.` },
            wrong: [
              { value: down2 ? a + b : Math.abs(b - c), why: down2 ? "You added. But the first jump is already part of the whole fall, so you have to subtract it." : "You subtracted one from the other. But both jumps go down, so their energies add up.", mistake: "step-for-jump", work: [down2 ? `${num(a)} + ${num(b)} = ${num(a + b)} eV` : `The difference is ${num(Math.abs(b - c))} eV`] },
              { value: down2 ? a : Math.max(b, c), why: down2 ? "That's the whole fall. Part of it already went out with the first photon." : "That's only one of the two jumps. The straight fall covers both.", mistake: "one-part-only", work: [down2 ? `The whole fall: ${num(a)} eV` : `The larger jump: ${num(Math.max(b, c))} eV`] },
              { value: down2 ? b : Math.min(b, c), why: down2 ? "That's the first photon again. The second one gets what's left of the whole fall." : "That's only the smaller of the two jumps. The straight fall covers both.", mistake: "one-part-only", work: [down2 ? `The first photon: ${num(b)} eV` : `The smaller jump: ${num(Math.min(b, c))} eV`] },
            ],
            typed: { unit: "eV", hint: "Draw the high level, the low level, and the one where the atom stops along the way." },
            solution: [`The atom starts and ends in the same levels either way, so it loses the same energy${down2 ? `, ${num(a)} eV` : ""}.`, down2 ? `With two jumps the photons share it, and ${num(b)} eV went first.` : `In two jumps it lost ${num(b)} + ${num(c)} eV.`, `So the ${down2 ? "second" : "single"} photon has ${down2 ? `${num(a)} − ${num(b)} = ${num(c)}` : `${num(a)}`} eV.`],
            sense: "People noticed sums like this in the lines of gases long before anybody knew why.",
            proof: () => { const low = -20, high = low + a, middle = high - b; return down2 ? middle - low : high - middle + (middle - low); },
          };
        }
        const from = r.int(3, 9), all = (from * (from - 1)) / 2, who = r.pick(["A gas of hydrogen atoms", "A cloud of hydrogen in space", "The hydrogen in a glass tube"]);
        return {
          question: `${who} has been excited so that all the atoms are in level ${from}. They fall back down, some in one jump and some in several. How many different colors can the gas give off, counting the ones our eyes can't see?`,
          right: { value: all, why: `Every pair of levels up to ${from} gives one color: ${from} × ${from - 1} / 2 = ${all}.` },
          wrong: [
            { value: from - 1, why: `You counted only the jumps that start in level ${from}${from === 3 ? "" : ", or only the ones from each level to the next"}. An atom can stop along the way and jump on from there.`, mistake: "one-part-only", work: [`From level ${from} down to ${from - 1} lower levels`] },
            { value: from, why: "You counted the levels. But light comes from a pair of levels, a start and an end.", mistake: "step-for-jump", work: [`${from} levels, ${from} colors`] },
            { value: from * (from - 1), why: "You counted each pair twice, once as a fall and once as a climb. While the atoms come down, there are only falls.", mistake: "stopped-early", work: [`${from} × ${from - 1} = ${from * (from - 1)}`] },
          ],
          typed: { unit: "colors", hint: "List the falls: from the top level to each lower one, then from the next level to each lower one, and so on." },
          solution: [`From level ${from} there are ${from - 1} falls, one to each lower level.`, from === 3 ? "An atom that has stopped in level 2 can only fall to level 1." : `An atom that has stopped in level ${from - 1} has ${from - 2} falls to choose from, and so on down to level 2 with just one.`, `${Array.from({ length: from - 1 }, (_, i) => from - 1 - i).join(" + ")} = ${all} colors.`],
          sense: "In hydrogen, no two of these pairs are the same distance apart, so each one is a color of its own.",
          proof: () => { const seen = new Set<string>(); for (let n = 2; n <= from; n++) for (let m = 1; m < n; m++) seen.add((h(n) - h(m)).toFixed(6)); return seen.size; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const K = r.pick([10.4, 10.7, 11, 11.3, 11.6, 11.9, 12.3, 12.4, 12.6, 12.8, 12.9, 13]), top = Math.floor(Math.sqrt(GROUND / (GROUND - K))), all = (top * (top - 1)) / 2, lift = (n: number) => round(h(n) - h(1), 4), left = round(K - lift(top), 3), askLeft = r.chance(0.5);
        if (left < 0.03) return null;
        if (askLeft) return {
          question: `An electron with ${K} eV of energy of motion flies through a cold gas of single hydrogen atoms and hits one in its lowest level. It lifts the atom to the highest level it can. The levels are at −13.6/n² eV. How much energy does the electron have left, in eV?`,
          right: { value: left, why: `Level ${top} is ${more(lift(top))} eV up, and level ${top + 1} would take ${more(lift(top + 1))} eV. So ${K} − ${more(lift(top))} = ${num(left)} eV is left.` },
          wrong: [
            { value: GROUND - K, why: "You compared with the 13.6 eV it takes to pull the atom apart. But this atom was only lifted to a higher level.", mistake: "step-for-jump", work: [`13.6 − ${K} = ${num(GROUND - K)} eV`] },
            { value: K + h(top), why: `You subtracted ${more(-h(top))} eV, which is how far level ${top} is below zero. What the electron pays for is the climb from the lowest level.`, mistake: "step-for-jump", work: [`${K} − ${more(-h(top))} = ${num(K + h(top))} eV`] },
            ...(top === 2 ? [] : [{ value: K - 10.2, why: `You lifted the atom only to level 2. The electron has enough energy for level ${top}.`, mistake: "one-part-only" as const, work: [`${K} − 10.2 = ${num(K - 10.2)} eV`] }]),
          ],
          typed: { unit: "eV", hint: "How much does it take to lift the atom from level 1 to level 2, 3 or 4? Which of these can the electron afford?" },
          solution: [`From level 1 it takes 13.6 × (1 − 1/n²): 10.2 eV to level 2, 12.09 eV to level 3, 12.75 eV to level 4, and 13.06 eV to level 5.`, `The electron has ${K} eV, which is enough for level ${top} but not for level ${top + 1}.`, `The atom takes the exact amount and no more: ${more(lift(top))} eV.`, `The electron keeps the rest: ${K} − ${more(lift(top))} = ${num(left)} eV.`],
          sense: "James Franck and Gustav Hertz saw this with mercury in 1914. The electrons always lost the same 4.9 eV at a time.",
          proof: () => { let n = 1, e = K; while (down(n + 1, 1) <= K) { n++; e = K - down(n, 1); } return e; },
        };
        return {
          question: `Electrons with ${K} eV of energy of motion are shot through a cold gas of single hydrogen atoms, all in their lowest level. The levels are at −13.6/n² eV. How many different colors can the gas give off afterward, visible or not?`,
          right: { text: many(all, "color"), value: all, why: `${K} eV is enough to reach level ${top}, but not level ${top + 1}. From level ${top} down there ${all === 1 ? "is 1 possible jump" : `are ${all} possible jumps`}.` },
          wrong: [
            { text: many(((top + 1) * top) / 2, "color"), value: ((top + 1) * top) / 2, why: `You're right that ${K} eV gets you from −13.6 up to ${num(K - GROUND)} eV. But that's between two levels, and an atom can't be there. Level ${top + 1} would take ${more(lift(top + 1))} eV.`, mistake: "stopped-early", work: [`−13.6 + ${K} = ${num(K - GROUND)} eV`, `Taken for level ${top + 1}: ${top + 1} × ${top} / 2 = ${((top + 1) * top) / 2}`] },
            { text: many(top - 1 === all ? top : top - 1, "color"), value: top - 1 === all ? top : top - 1, why: top - 1 === all ? "You counted the levels. But a color comes from a pair of levels." : "You counted only the jumps from the highest level. An atom can stop along the way and jump on.", mistake: top - 1 === all ? "step-for-jump" : "one-part-only", work: [top - 1 === all ? `${top} levels, ${top} colors` : `From level ${top}: ${top - 1} jumps`] },
            { text: "Every color, a whole rainbow", value: "all", why: "There's nothing between the levels. An atom gives off only the differences between them.", mistake: "little-balls" },
          ],
          solution: ["From the lowest level it takes 10.2 eV to level 2, 12.09 eV to level 3, 12.75 eV to level 4 and 13.06 eV to level 5.", `With ${K} eV, the electrons can lift atoms up to level ${top}.`, `On the way down, an atom can jump between any two of these ${top} levels. That makes ${top} × ${top - 1} / 2 = ${all}.`],
          sense: "If you slowly raise the energy of the electrons, new lines appear in groups, every time another level comes within reach.",
          proof: () => { const seen = new Set<string>(); for (let n = 2; h(n) - h(1) <= K; n++) for (let m = 1; m < n; m++) seen.add((h(n) - h(m)).toFixed(6)); return seen.size; },
        };
      }
      if (kind === 1) {
        const from = r.int(3, 7), to = r.pick([1, 2, 3].filter((n) => n < from)), E = round(h(from) - h(to), 4), wave = 1240 / E;
        return {
          question: `The levels of hydrogen are at −13.6/n² eV. An atom falls from level ${from} to level ${to}. What's the wavelength of the light it gives off, in nm? (h c = 1,240 eV nm)`,
          right: { value: wave, why: `E = ${more(-h(to))} − ${more(-h(from))} = ${more(E)} eV, and λ = h c/E = 1,240 / ${under(E, 4)} = ${num(wave)} nm.` },
          wrong: [
            { value: 1240 / -h(to), why: `You used only how far level ${to} is below zero. The light gets the difference between the two levels.`, mistake: "step-for-jump", work: [`1,240 / ${under(-h(to), 4)} = ${num(1240 / -h(to))} nm`] },
            { value: 1240 / (GROUND / to - GROUND / from), why: "You have to square the n in the energies of the levels.", mistake: "misplaced-square", work: [`13.6/${to} − 13.6/${from} = ${more(GROUND / to - GROUND / from)} eV`, `1,240 / ${under(GROUND / to - GROUND / from, 4)} = ${num(1240 / (GROUND / to - GROUND / from))} nm`] },
            { value: 1240 * E, why: "You multiplied. But more energy means a shorter wave.", mistake: "went-together", work: [`1,240 × ${more(E)} = ${num(1240 * E)}`] },
            { value: E, why: "That's the energy of the photon in eV. There's one step left, to the wavelength.", mistake: "stopped-early", work: [`${more(-h(to))} − ${more(-h(from))} = ${more(E)} eV`] },
          ],
          typed: { unit: "nm", hint: "Find the energy of the photon first, as the difference of two levels. Then E = h f and f = c/λ give you λ = h c/E." },
          solution: [`Level ${to}: −13.6 / ${to * to} = ${more(h(to))} eV. Level ${from}: −13.6 / ${from * from} = ${more(h(from))} eV.`, `The photon carries off the difference, ${more(E)} eV.`, `E = h f and f = c/λ, so λ = h c/E.`, `1,240 / ${under(E, 4)} = ${num(wave)} nm.`],
          sense: wave > 380 && wave < 700 ? "Visible light is between 380 and 700 nm, so you can see this line in the glow of hydrogen." : wave < 380 ? "Below 380 nm it's ultraviolet, so your eyes would miss this line." : "Above 700 nm it's infrared, so your eyes would miss this line.",
          proof: () => (PLANCK * LIGHT) / (down(from, to) * CHARGE) * 1e9,
        };
      }
      const [names, big] = [r.pick([["A", "B", "C"], ["P", "Q", "R"], ["X", "Y", "Z"]]), r.int(20, 80) / 10] as const, b = round(big * r.pick([0.25, 0.3, 0.4, 0.55, 0.6, 0.7]), 3), rest = big - b, ground = -round(big + r.int(15, 60) / 10, 3), top = ground + big, middle = ground + b, askFree = r.chance(0.5);
      if (Math.abs(top) < 0.6 || Math.abs(b - rest) < 0.15 * big || Math.abs(b - Math.abs(middle)) < 0.2) return null;
      return {
        question: `An unknown atom has its three lowest levels at ${names[0]}, ${names[1]} and ${names[2]}, from the bottom up. Jumps from ${names[2]} to ${names[0]} give photons of ${num(big)} eV, and jumps from ${names[1]} to ${names[0]} give ${num(b)} eV. It takes ${num(-ground)} eV to pull the electron out of an atom in level ${names[0]}. ${askFree ? `How much does it take, in eV, for an atom in level ${names[2]}?` : `At what energy is level ${names[1]}, in eV, if zero means a free electron at rest?`}`,
        right: { value: askFree ? -top : middle, why: askFree ? `${names[2]} is ${num(big)} eV above ${names[0]}, so there's still ${num(-ground)} − ${num(big)} = ${num(-top)} eV to go.` : `${names[0]} is at ${num(ground)} eV, and ${names[1]} is ${num(b)} eV higher, at ${num(middle)} eV.` },
        wrong: [
          { value: askFree ? -ground + big : ground - b, why: askFree ? `An atom in level ${names[2]} is already part of the way out. It needs less, not more.` : `${names[1]} is above ${names[0]}, so its energy is higher, closer to zero.`, mistake: "step-for-jump", work: [askFree ? `${num(-ground)} + ${num(big)} = ${num(-ground + big)} eV` : `${num(ground)} − ${num(b)} = ${num(ground - b)} eV`] },
          { value: askFree ? big : b, why: askFree ? `That's the jump from ${names[2]} down to ${names[0]}. The question is about the way out.` : `That's the size of the jump. The level itself is measured from the free electron.`, mistake: "step-for-jump", work: [`${num(askFree ? big : b)} eV`] },
          { value: askFree ? -middle : top, why: askFree ? `That's for an atom in level ${names[1]}. The question is about level ${names[2]}, which is higher up.` : `That's where ${names[2]} is. The question is about ${names[1]}, one level lower.`, mistake: "one-part-only", work: [askFree ? `${num(-ground)} − ${num(b)} = ${num(-middle)} eV` : `${num(ground)} + ${num(big)} = ${num(top)} eV`] },
          ...(askFree ? [{ value: -ground, why: `That's what it takes from ${names[0]}, the lowest level. An atom in level ${names[2]} already has part of the climb behind it.`, mistake: "one-part-only", work: [`${num(-ground)} eV`] }] : []),
        ],
        typed: { unit: "eV", hint: "Draw the ladder with zero at the top, for the free electron. Mark every number you're given." },
        solution: [`Put the free electron at zero. Pulling it out from ${names[0]} takes ${num(-ground)} eV, so ${names[0]} is at ${num(ground)} eV.`, askFree ? `The fall from ${names[2]} to ${names[0]} gives a photon of ${num(big)} eV, so ${names[2]} is ${num(big)} eV higher.` : `The fall from ${names[1]} to ${names[0]} gives a photon of ${num(b)} eV, so ${names[1]} is ${num(b)} eV higher.`, askFree ? `${num(ground)} + ${num(big)} = ${num(top)} eV. Getting from there to zero takes ${num(-top)} eV.` : `${num(ground)} + ${num(b)} = ${num(middle)} eV.`],
        sense: "You can draw the ladder of any atom like this, from the colors of its light and one number for the way out.",
        proof: () => { let e = 0; e += ground; e += askFree ? big : b; return askFree ? 0 - e : e; },
      };
    },
  },
  {
    id: "blurred-steps", name: "What doesn't last is blurred",
    spot: "Something lasts only for a certain time, like a state of an atom, a particle or a flash, and you want to know how sharp its energy or its color can be. Or the other way around.",
    teach: [
      "Suppose you want to know how often a pendulum swings. If you can watch it for an hour, you count 3,600 swings and you're off by one at most, which is very precise. If you can watch it for only two seconds, all you can say is about one a second, maybe a bit more or a bit less. Counting takes time.",
      "The wave of a state swings with the frequency E/h, and the same goes for it. If it lasts only a short time, there are only a few swings, so the frequency is uncertain. And an uncertain frequency means an uncertain energy. In numbers, ΔE is about ħ/Δt.",
      "So a long life goes with a sharp energy, and a short life with a blurred one. The lowest level lasts forever and is perfectly sharp. The upper levels of atoms last some billionths of a second and are blurred by some hundred-millionths of an eV. Some particles last only 10⁻²⁴ seconds, and their energies are blurred by hundreds of millions of eV.",
      "This is the partner of Δx Δp, with time instead of position and energy instead of momentum.",
    ],
    see: {
      demo: { plot: "resonance" },
      guess: "Damping makes a swing die out, so a lot of damping means a short life. Set it to 0.1 and look how narrow the hill is. That's how precisely this swing knows its own frequency. What will happen to the hill at a damping of 0.4?",
      saw: "The hill gets four times lower and about four times wider. A swing that dies out four times as fast responds to frequencies four times as far from its own. A level of an atom does the same thing: a shorter life means a broader line.",
    },
    plan: [
      "Find the time the state lasts, in seconds.",
      "The blur is ΔE = ħ/Δt. With ħ = 6.6 × 10⁻¹⁶ eV seconds, it comes out in eV.",
      "If you want the frequency instead of the energy, divide by h = 4.14 × 10⁻¹⁵ eV seconds.",
      "To see how sharp the line is, compare the blur with the energy of the light itself.",
      "Check that a longer life gives a smaller blur.",
    ],
    say: {
      ask: "Why do the best clocks use a level in an atom that lasts very long?",
      points: ["A clock counts the swings of light that fits a jump in an atom", "If the level lasts only a short time, its energy is blurred", "Then the frequency of the light isn't sharp, and the clock isn't precise", "A level that lasts long has a sharp energy, so a sharp frequency"],
      model: "The clock counts the swings of light that goes with a jump between two levels, and that light can only be as sharp as the levels are. A level that lasts only a few billionths of a second is blurred, so its frequency isn't well defined. A level that lasts for seconds has hardly any blur, because ΔE is about ħ over the time, and so the clock ticks very evenly.",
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
        const atoms = ["An upper level of an atom", "An excited state of an atom", "A state of a glowing atom"] as const, state = r.pick([...atoms, "A state of a dye molecule"]);
        const small = `10${raised(upPower)}`, time = `${front} × 10${raised(power)}`;
        if (r.chance(0.5)) return {
          question: `${state} lasts about ${time} seconds. By about how much is its energy blurred, in units of ${small} eV? (ħ = 6.6 × 10⁻¹⁶ eV seconds)`,
          right: { value: digits, why: `ΔE is about ħ/Δt = 6.6 × 10⁻¹⁶ / (${front} × 10${raised(power)}) = ${num(digits)} × ${small} eV.` },
          wrong: [
            { value: digits * TURN_EV, why: "You used h. For a state that fades away, the blur is ħ divided by the time.", mistake: "h-or-hbar", work: [`4.14 × 10⁻¹⁵ / (${time}) = ${num(digits * TURN_EV)} × ${small} eV`] },
            { value: 6.6 * front, why: "You multiplied. But then a longer life would mean a bigger blur, and it's the other way around.", mistake: "went-together", work: [`6.6 × ${front} = ${num(6.6 * front)}`] },
            { value: digits * 10, why: "Your digits are right, but a power of ten slipped.", mistake: "power-of-ten", work: [`${num(digits * 10)} × ${small} eV`] },
            { value: digits / 10, why: "Your digits are right, but a power of ten slipped.", mistake: "power-of-ten", work: [`${num(digits / 10)} × ${small} eV`] },
          ],
          typed: { unit: `× ${small} eV`, hint: "ΔE is about ħ/Δt. Divide the digits, and subtract the powers of ten." },
          solution: ["If a state lasts only for a time Δt, its energy is blurred by about ħ/Δt.", `Digits: 6.6 / ${front} = ${num(6.6 / front)}. Powers of ten: 10⁻¹⁶ / 10${raised(power)} = 10${raised(-16 - power)}.`, `So the blur is about ${num(digits)} × ${small} eV.`],
          sense: "The light has an energy of a few eV, so the blur is less than a millionth of that. The line is still very sharp.",
          proof: () => (width(t) * HE) / unit,
        };
        const k = r.pick([2, 3, 4, 5, 6, 8, 10, 20]), longer = r.chance(0.5), before = r.pick([1.2, 2.4, 3, 4, 6, 8, 12]), next = longer ? before / k : before * k;
        const change = longer ? r.pick(["Another state lasts", "In a different atom the state lasts", "Kept away from other atoms, the same state lasts"]) : r.pick(["Another state lasts", "In a different atom the state lasts", "In a dense gas, where other atoms bump into it, the same state lasts"]);
        return {
          question: `${r.pick(atoms)} has an energy that's blurred by ${before} × 10⁻⁸ eV. ${change} ${longer ? `${k} times longer` : `only 1/${k} as long`}. How much is the energy blurred then, in units of 10⁻⁸ eV?`,
          right: { value: next, why: `ΔE goes as 1/Δt. A life ${k} times ${longer ? "longer" : "shorter"} means a blur ${k} times ${longer ? "smaller" : "bigger"}: ${num(next)}.` },
          wrong: [
            { value: longer ? before * k : before / k, why: "You made the blur grow along with the time. But with more time the state swings more often, and that makes its frequency sharper.", mistake: "went-together", work: [`${before} ${longer ? "×" : "/"} ${k} = ${num(longer ? before * k : before / k)}`] },
            { value: longer ? before / (k * k) : before * k * k, why: "There's no square here. ΔE times Δt is about ħ, just a plain product.", mistake: "misplaced-square", work: [`${before} ${longer ? "/" : "×"} ${k * k} = ${num(longer ? before / (k * k) : before * k * k)}`] },
          ],
          typed: { unit: "× 10⁻⁸ eV", hint: "ΔE × Δt is about ħ, always the same number." },
          solution: ["The blur times the life is about ħ, whatever the state.", `The life is ${k} times ${longer ? "longer" : "shorter"}, so the blur is ${k} times ${longer ? "smaller" : "bigger"}.`, `${before} ${longer ? "/" : "×"} ${k} = ${num(next)}, in units of 10⁻⁸ eV.`],
          sense: longer ? "It's like a sound: a longer hum has a clearer pitch." : "What's short is blurred. That's also why the lines of a dense gas are broader than those of a thin one.",
          proof: () => (before * width(longer ? k : 1 / k)) / width(1),
        };
      }
      if (level === 2) {
        const some = r.pick([1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 12, 15, 18, 25, 35, 40, 60, 80]), plain = r.pick(["An upper level of an atom in a trap", "A glowing state of a dye", "An upper level of an ion in a trap", "A bright state of a tiny crystal"]);
        const [state, t, life] = r.chance(0.5) ? [plain, some * 1e-9, `${some} billionths of a second`] as const : r.pick([["The upper level of the yellow sodium line", 1.62e-8, "16.2 billionths of a second"], ["Level 2 of hydrogen", 1.6e-9, "1.6 billionths of a second"], ["The upper level of rubidium in a laser trap", 2.6e-8, "26 billionths of a second"], ["The upper level of a calcium atom", 4.6e-9, "4.6 billionths of a second"], ["The upper level of a cesium atom", 3.05e-8, "30.5 billionths of a second"], ["The upper level of the green mercury line", 8e-9, "8 billionths of a second"], ["The upper level of a red neon line", 2e-8, "20 billionths of a second"], ["A glowing state of a crystal", 2e-6, "2 millionths of a second"], ["A state of oxygen high in the air", 0.7, "0.7 seconds"]] as const);
        const blur = HB_EV / t;
        if (r.chance(0.5)) {
          const f = 1 / (6.28 * t), [name, u] = f > 1e6 ? ["million swings a second", 1e6] as const : f > 1e3 ? ["thousand swings a second", 1e3] as const : ["swings a second", 1] as const;
          return {
            question: `${state} lasts about ${life}, so the light it gives off can't have one exact frequency. By about how much is the frequency blurred, in ${u === 1 ? name : `${name.replace(" swings", "s of swings")}`}? (ΔE is about ħ/Δt, E = h f, and h = 2π ħ)`,
            right: { value: f / u, why: `Δf = ΔE/h = ħ/(h Δt) = 1/(2π Δt), and that's ${num(f / u)} ${name}.` },
            wrong: [
              { value: 1 / t / u, why: "That's the blur in radians a second, 1/Δt. For whole swings, divide by 2π.", mistake: "h-or-hbar", work: [`1 / Δt = 1 / ${under(t)} = ${num(1 / t)}`] },
              { value: 6.28 / t / u, why: "You multiplied by 2π where you should divide. One swing is 2π radians, so there are fewer swings than radians.", mistake: "h-or-hbar", work: [`6.28 × ${more(1 / t)} = ${num(6.28 / t)}`] },
              { value: (f / u) * 10, why: "Your digits are right, but a power of ten slipped.", mistake: "power-of-ten", work: [`${num((f / u) * 10)} ${name}`] },
            ],
            typed: { unit: name, hint: "Start with ΔE = ħ/Δt. Then use E = h f to turn the energy into a frequency. Between the ħ and the h, only a 2π is left." },
            solution: ["The energy of the state is blurred by about ΔE = ħ/Δt.", "Light of energy E has the frequency E/h, so the frequency is blurred by Δf = ħ/(h Δt). Since h = 2π ħ, that's 1/(2π Δt).", `1 / (6.28 × ${num(t)}) = ${num(f)} swings a second${u === 1 ? "." : `, which is ${num(f / u)} ${name}.`}`],
            sense: "Visible light swings about 5 × 10¹⁴ times a second, so this blur is a tiny fraction of that.",
            proof: () => width(t) / (2 * Math.PI) / u,
          };
        }
        const power = Math.floor(Math.log10(blur)), digits = blur / 10 ** power, unitText = `10${raised(power)}`, given = round(digits, 2), back = HB_EV / (given * 10 ** power), [name, u] = back < 1e-7 ? ["billionths of a second", 1e-9] as const : back < 1e-4 ? ["millionths of a second", 1e-6] as const : ["seconds", 1] as const;
        return {
          question: `The light from ${state.charAt(0).toLowerCase()}${state.slice(1)} turns out to be blurred by ${given} × ${unitText} eV, even when nothing moves and nothing bumps into anything. How long does this state last, in ${name}? (ħ = 6.6 × 10⁻¹⁶ eV seconds)`,
          right: { value: back / u, why: `Δt is about ħ/ΔE = 6.6 × 10⁻¹⁶ / (${given} × ${unitText}) = ${num(back)} seconds.` },
          wrong: [
            { value: (back * TURN_EV) / u, why: "You used h instead of ħ.", mistake: "h-or-hbar", work: [`4.14 × 10⁻¹⁵ / (${given} × ${unitText}) = ${num(back * TURN_EV)} s`] },
            { value: back / u / 10, why: "Your digits are right, but a power of ten slipped.", mistake: "power-of-ten", work: [`${num(back / 10)} s`] },
            { value: 6.6 * given, why: "You multiplied. But then a bigger blur would mean a longer life, and it's the other way around.", mistake: "went-together", work: [`6.6 × ${given} = ${num(6.6 * given)}`] },
          ],
          typed: { unit: name, hint: "ΔE × Δt is about ħ. Solve that for the time." },
          solution: ["The blur and the life go together: ΔE × Δt is about ħ.", `So Δt = 6.6 × 10⁻¹⁶ / (${given} × ${unitText}) = ${num(back)} seconds.`, u === 1 ? "That's already in seconds, so we're done." : `That's ${num(back / u)} ${name}.`],
          sense: "Nobody needs a stopwatch for this. The width of the line tells you how long the state lasts.",
          proof: () => { const one = width(1) * HE; return solve((x) => one / x - given * 10 ** power, 1e-13, 100) / u; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [name, MeV, tail] = r.pick([["the Z particle", 2495, "one of the carriers of the weak force"], ["the W particle", 2085, "one of the carriers of the weak force"], ["the top quark", 1420, "the heaviest particle known"], ["the ρ particle", 149, "a short-lived relative of the pion"], ["the Δ particle", 117, "an excited proton"], ["the K* particle", 50.8, "a short-lived relative of the kaon"], ["the ω particle", 8.7, "a relative of the ρ"], ["the φ particle", 4.25, "made of a strange quark and its antiparticle"], ["the Σ* particle", 36, "a heavy relative of the proton"]] as const);
        const t = round(HB_EV / (MeV * 1e6), 4), power = Math.floor(Math.log10(t)), digits = t / 10 ** power, far = r.chance(0.5), way = 3e8 * t * 1e15;
        return {
          question: `When you measure the mass of ${name}, ${tail}, again and again, the energies m c² are spread over about ${num(MeV)} million eV. ${far ? "How far does light get in the time that such a particle lasts, in units of 10⁻¹⁵ m? Light travels at 3 × 10⁸ m/s." : `About how long does the particle live, in units of 10${raised(power)} seconds?`} (ħ = 6.6 × 10⁻¹⁶ eV seconds)`,
          right: { value: far ? way : digits, why: `Δt is about ħ/ΔE = ${more(t)} seconds${far ? `, and light goes ${num(way)} × 10⁻¹⁵ m in that time` : ""}.` },
          wrong: [
            { value: (far ? way : digits) * TURN_EV, why: "You used h. For something that fades away, the spread is ħ over the lifetime.", mistake: "h-or-hbar", work: [`4.14 × 10⁻¹⁵ / ${under(MeV * 1e6, 4)} = ${num(t * TURN_EV)} s`, ...(far ? [`× 3 × 10⁸ m/s = ${num(way * TURN_EV * 1e-15)} m`] : [])] },
            { value: (far ? way : digits) * 10, why: "Your digits are right, but a power of ten got lost. A million is 10⁶.", mistake: "power-of-ten", work: [`Δt taken as ${num(t * 10)} s`] },
            far
              ? { value: digits, why: `Those are the digits of the time, in units of 10${raised(power)} seconds. There's one step left: how far does light get in that time?`, mistake: "stopped-early" as const, work: [`Δt = ${num(t)} s`] }
              : { value: MeV / 660, why: "Your fraction is upside down. A wider spread means a shorter life.", mistake: "went-together" as const, work: [`${num(MeV)} / 660 = ${num(MeV / 660)}`] },
          ],
          typed: { unit: far ? "× 10⁻¹⁵ m" : `× 10${raised(power)} s`, hint: "The spread in energy gives you the lifetime: Δt is about ħ/ΔE. Turn millions of eV into eV first." },
          solution: [`The spread is ΔE = ${num(MeV)} million eV = ${more(MeV * 1e6)} eV.`, `With that spread, it lasts about Δt = ħ/ΔE = 6.6 × 10⁻¹⁶ / ${under(MeV * 1e6, 4)} = ${more(t)} seconds.`, far ? `In that time even light gets only 3 × 10⁸ × ${more(t)} = ${num(way * 1e-15)} m.` : `In units of 10${raised(power)} seconds, that's ${num(digits)}.`],
          sense: far ? `A proton is about 1.7 × 10⁻¹⁵ m across. ${way < 5 ? "So this particle hardly gets out of the neighborhood where it was made, and it leaves no track." : "So it falls apart very close to where it was made, and it leaves no track."} A very fast one lasts longer, because its clock runs slow for us, but no detector can see the path it flies.` : "No clock can measure a time like that directly. We know it from the spread in energy.",
          proof: () => { const one = width(1) * HE, x = solve((l) => one / l - MeV * 1e6, 1e-27, 1e-20); return far ? x * LIGHT * 1e15 : x / 10 ** power; },
        };
      }
      if (kind === 1) {
        const t1 = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), t2 = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30]), both = HB_EV / (t1 * 1e-9) + HB_EV / (t2 * 1e-9), u = 1e-8;
        if (t1 === t2 || Math.max(t1, t2) / Math.min(t1, t2) > 8) return null;
        const only = (t: number) => HB_EV / (t * 1e-9) / u;
        return {
          question: `An atom falls from level 3 to level 2, and later from level 2 to level 1. Level 3 lasts ${t1} billionths of a second, and level 2 lasts ${t2} billionths. For lines like this, the blurs of the two levels add up. How much is the light of the first jump blurred, in units of 10⁻⁸ eV? (ħ = 6.6 × 10⁻¹⁶ eV seconds)`,
          right: { value: both / u, why: `Level 3 is blurred by ${num(only(t1))}, level 2 by ${num(only(t2))}. The light gets the difference of the two levels, so it carries both blurs: ${num(both / u)}.` },
          wrong: [
            { value: only(t1), why: "You counted only the level where the jump starts. The one where it ends doesn't last forever either, so it's blurred too.", mistake: "one-part-only", work: [`6.6 × 10⁻¹⁶ / (${t1} × 10⁻⁹) = ${num(only(t1))} × 10⁻⁸ eV`] },
            { value: only(t2), why: "You counted only the level where the jump ends. The one where it starts is blurred as well, by its own short life.", mistake: "one-part-only", work: [`6.6 × 10⁻¹⁶ / (${t2} × 10⁻⁹) = ${num(only(t2))} × 10⁻⁸ eV`] },
            { value: (both / u) * 6.28, why: "You used h instead of ħ.", mistake: "h-or-hbar", work: [`6.28 × ${more(both / u)} = ${num((both / u) * 6.28)}`] },
          ],
          typed: { unit: "× 10⁻⁸ eV", hint: "Work out ħ/Δt for each of the two levels. The photon's energy depends on both of them." },
          solution: [`Level 3: 6.6 × 10⁻¹⁶ / (${t1} × 10⁻⁹) = ${more(only(t1))} × 10⁻⁸ eV.`, `Level 2: 6.6 × 10⁻¹⁶ / (${t2} × 10⁻⁹) = ${more(only(t2))} × 10⁻⁸ eV.`, "The light gets the upper energy minus the lower one, so if either of them is uncertain, so is the light.", `Together that's ${more(only(t1))} + ${more(only(t2))} = ${num(both / u)}, in units of 10⁻⁸ eV.`],
          sense: "In the last jump, to level 1, only level 2 counts, because the lowest level lasts forever and is perfectly sharp.",
          // Another way: a wave that dies at both rates together. How long does it last, and how wide is its band?
          proof: () => { let left = 1, life = 0; const dt = Math.min(t1, t2) / 2000; while (left > 1e-7) { life += left * dt; left *= Math.exp(-dt / t1) * Math.exp(-dt / t2); } return (width(1) * HE) / ((life - dt / 2) * 1e-9) / u; },
        };
      }
      const [clock, t, life, f] = r.pick([["strontium", 120, "120 seconds", 4.29e14], ["ytterbium", 16, "16 seconds", 5.18e14], ["aluminum ions", 21, "21 seconds", 1.12e15], ["calcium ions", 1.2, "1.2 seconds", 4.11e14], ["mercury ions", 0.09, "0.09 seconds", 1.06e15], ["strontium ions", 0.39, "0.39 seconds", 4.45e14], ["barium ions", 30, "30 seconds", 1.7e14]] as const), share = f * 6.28 * t;
      const power = Math.floor(Math.log10(share)), digits = share / 10 ** power, df = round(1 / (6.28 * t), 4);
      return {
        question: `A clock counts the swings of light that fits a jump in ${clock}. The upper level lasts about ${life}, and the light swings ${num(f)} times a second. This frequency is sharp to one part in how many, in units of 10${raised(power)}? (Δf is about 1/(2π Δt).)`,
        right: { value: digits, why: `Δf = 1/(6.28 × ${num(t)}) = ${more(df)} swings a second. And ${num(f)} / ${under(df, 4)} = ${num(digits)} × 10${raised(power)}.` },
        wrong: [
          { value: digits / 6.28, why: "You used 1/Δt for the blur. That's in radians a second. For whole swings it's 2π times smaller.", mistake: "h-or-hbar", work: [`${num(f)} × ${num(t)} = ${num(f * t)}`] },
          { value: digits / 10, why: "Your digits are right, but a power of ten slipped.", mistake: "power-of-ten", work: [`${num(share / 10)}`] },
          { value: (f / 10 ** Math.floor(Math.log10(f))), why: "That's how many times the light swings in one second. How sharp it is also depends on how long the level lasts.", mistake: "one-part-only", work: [`${num(f)} swings, ${num(f)} parts`] },
        ],
        typed: { unit: `× 10${raised(power)}`, hint: "Find the blur of the frequency first, 1/(2π Δt). Then see how many times it fits into the frequency itself." },
        solution: ["If a level lasts for a time Δt, the frequency of its light is blurred by about 1/(2π Δt).", `1 / (6.28 × ${num(t)}) = ${more(df)} swings a second.`, `The light swings ${num(f)} times a second. That's ${num(f)} / ${under(df, 4)} = ${num(share)} times the blur.`],
        sense: "The universe is about 4 × 10¹⁷ seconds old. A clock as sharp as the best of these levels would be off by only a second or two in all that time.",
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
        { value: 0.025, why: "You made the wave shrink by as much as the voltage grew. But a voltage gives energy, and four times the energy is only twice the momentum.", mistake: "misplaced-square", work: ["600 / 150 = 4", "0.1 / 4 = 0.025 nm"] },
        { value: 0.2, why: "The factor 2 is right, but it goes the other way. A faster electron has a shorter wave.", mistake: "went-together", work: ["Twice the momentum", "0.1 × 2 = 0.2 nm"] },
        { value: 0.4, why: "Two things slipped. More momentum makes the wave shorter, not longer, and four times the energy is only twice the momentum.", mistake: "went-together", work: ["600 / 150 = 4", "0.1 × 4 = 0.4 nm"] },
        { value: 2, why: "2 is the factor by which the momentum grows. Now use it on the wavelength of 0.1 nm.", mistake: "stopped-early", work: ["√4 = 2"] },
      ],
      solution: ["An electron's energy is its charge times the voltage. 600 volts is 4 times 150 volts, so it gets 4 times the energy.", "Energy of motion is p²/2m, so it goes with the square of the momentum. Since 2² = 4, the momentum is only 2 times bigger.", "The dictionary says λ = h/p, so twice the momentum means half the wavelength.", "0.1 / 2 = 0.05 nm."],
      sense: "That's half the width of an atom. If you do the full calculation, with the charge and the mass, you get 0.05 nm as well.",
    },
    // Halve the space a particle may occupy. By what factor does the smallest spread in momentum grow?
    ar9bqq: {
      idea: "squeezed-wave", level: 1,
      typed: [
        { value: 0.5, why: "You made the spread in momentum shrink along with the space. Then the product would drop to a quarter, below the limit.", mistake: "went-together", work: ["Half the space, half the spread"] },
        { value: 4, why: "You squared the factor. But position and momentum are tied together by a plain product. It's the energy of motion that becomes 4 times as big.", mistake: "misplaced-square", work: ["2² = 4"] },
        { value: 1, why: "It would stay the same if the spread came from our instruments. But it comes from the wave, and the wave has become shorter.", mistake: "clumsy-tools", work: ["Nothing about the instruments has changed."] },
      ],
      solution: ["The best any wave can do is Δx Δp = ħ/2, and ħ never changes.", "Δx is cut in half. For the product to stay at ħ/2, Δp has to double.", "So the smallest spread in momentum grows by a factor of 2."],
      sense: "You can see it in the graph: a spread in position of 2 goes with 0.25 in momentum, and a spread of 1 goes with 0.50.",
    },
    // A grating has 2000 lines. You use the third order. How long must the wave train be?
    "5qpd7q": {
      idea: "long-train", level: 1,
      typed: [
        { value: 1, why: "You left out the order. In the third order, each line is 3 wavelengths behind the one next to it, not one.", mistake: "one-part-only", work: ["2,000 × 0.0005 = 1 mm"] },
        { value: 6000, why: "6,000 is how many wavelengths the last line is behind the first. Now multiply that by the length of one wave.", mistake: "stopped-early", work: ["3 × 2,000 = 6,000"] },
        { value: 30, why: "A power of ten slipped. 6,000 × 0.0005 is 3, because 0.0005 is half of a thousandth.", mistake: "power-of-ten", work: ["6,000 × 0.005 = 30 mm"] },
      ],
      solution: ["In the third order, the wave from each line is 3 wavelengths behind the one from the line next to it.", "Over 2,000 lines that adds up to about 3 × 2,000 = 6,000 wavelengths between the first and the last.", "To work together, all the lines need the same train at the same time, so it has to be at least 6,000 wavelengths long.", "6,000 × 0.0005 mm = 3 mm."],
      sense: "Light covers 3 mm in only a hundredth of a billionth of a second. Wave trains that long are common in the light of a thin glowing gas.",
    },
    // Is the uncertainty caused by clumsy instruments?
    "19mf3fa": {
      idea: "limit-of-nature", level: 1, options: [{ mistake: "clumsy-tools" }, { mistake: "clumsy-tools" }, null],
      solution: ["Ask whether there's anything for an instrument to find. The amplitude of a particle is a wave.", "If the particle is definitely in a small place, the wave is short, and a short wave has no exact wavelength.", "The wavelength gives the momentum, by p = h/λ. So a particle like that has no exact momentum to measure.", "It's the same without any light. Just going through a slit spreads the momentum by about h/w."],
      sense: "Nobody can sing the note of a hand clap either, and nobody blames their ears for that.",
    },
    // The layers of a crystal are 0.2 nm apart. The wavelength is also 0.2 nm. At what angle?
    "1rfou71": {
      idea: "crystal-layers", level: 1,
      typed: [
        { value: 90, why: "You left out the 2, so sin θ came out as 1. The wave goes down to the next layer and comes back up, and both trips count.", mistake: "one-part-only", work: ["0.2 × sin θ = 0.2", "sin θ = 1, so θ = 90°"] },
        { value: 60, why: "That's the angle from the line straight out of the crystal, or the angle by which the beam is turned. The question asks for the angle to the layers.", mistake: "other-angle", work: ["90 − 30 = 60, or 2 × 30 = 60"] },
        { value: 0.5, why: "0.5 is the sine of the angle. There's one step left: which angle has this sine?", mistake: "stopped-early", work: ["0.2 / 0.4 = 0.5"] },
        { value: 15, why: "You cut the angle in half. But θ in Bragg's law is already the angle between the beam and the layers, so it's the answer as it stands.", mistake: "other-angle", work: ["30 / 2 = 15"] },
      ],
      solution: ["The wave from the second layer goes farther by d sin θ on the way in, and by the same again on the way out.", "In the first strong beam, this extra distance is one wavelength: 2 d sin θ = λ.", "With our numbers, 2 × 0.2 × sin θ = 0.2, so sin θ = 0.2 / 0.4 = 0.5.", "The angle with a sine of 0.5 is 30°."],
      sense: "Set the wavelength to 1 in the graph “Find the right angle”, and you'll see the first strong beam at 30°.",
    },
    // Neutrons of all speeds from a reactor enter a long block of graphite.
    "vxv5k3": {
      idea: "crystal-layers", level: 3, options: [null, { mistake: "little-balls" }, { mistake: "lost-on-the-way" }],
      solution: ["Neutrons are waves with λ = h/p. Fast ones have short waves, and slow ones have long waves.", "The block is a heap of tiny crystals pointing in all directions. If there's any angle that fits 2 d sin θ = λ, some crystal has it, and the neutron gets reflected out the side.", "But sin θ is at most 1, so for waves longer than 2 d = 2 × 0.335 = 0.67 nm no angle works.", "Waves that long belong to the slowest neutrons, below about 590 m/s. They go straight through, and almost all the others leave through the sides."],
      sense: "It works like a sieve. A sieve doesn't make the grains any smaller, it just sorts them.",
    },
    // What stops an electron from falling into the nucleus?
    "5vv7i7": {
      idea: "size-of-atoms", level: 1, options: [null, { mistake: "held-off" }, { mistake: "little-balls" }],
      solution: ["Suppose the electron did fall in. Then it would be in a very small space.", "A small space means a wide spread in momentum, with Δp about ħ/a, and so a lot of energy of motion, ħ²/(2 m a²).", "Cut the size in half, and that becomes 4 times as big, while the pull gives back only 2 times as much.", "So below a certain size, every step inward costs more than it brings. The electron settles where the total is lowest, at about 0.053 nm."],
      sense: "Try it in the graph: at half the size, the total energy has gone up from −13.6 eV to about 0.",
    },
    // A hydrogen atom on the third step falls to the second and sends out red light of 1.9 eV.
    "1cjq7l6": {
      idea: "energy-steps", level: 2,
      typed: [
        { value: 8.3, why: "You subtracted one from the other. But both jumps go down, one after the other, so their energies add up.", mistake: "step-for-jump", work: ["10.2 − 1.9 = 8.3 eV"] },
        { value: 10.2, why: "That's only the second jump, from level 2 to level 1. The straight fall also covers the way from 3 to 2.", mistake: "one-part-only", work: ["The larger one: 10.2 eV"] },
        { value: 13.6, why: "That's how far level 1 is below zero. It would be right for a free electron falling in from outside the atom. This one starts in level 3.", mistake: "step-for-jump", work: ["13.6 / 1 = 13.6 eV"] },
        { value: 1.51, why: "That's how far level 3 is below zero. The photon gets the distance between level 3 and level 1.", mistake: "step-for-jump", work: ["13.6 / 9 = 1.51 eV"] },
      ],
      solution: ["Both atoms start in level 3 and end in level 1, so both lose the same energy.", "The first atom loses it in two parts, 1.9 eV and then 10.2 eV.", "The second loses it all at once, so its photon has 1.9 + 10.2 = 12.1 eV.", "The formula agrees: 13.6 × (1 − 1/9) = 12.1 eV."],
      sense: "You come down the same height whether you take the stairs one at a time or jump.",
    },
    // An atom gives out only certain colors. Why?
    "1gr1o8m": {
      idea: "energy-steps", level: 1, options: [{ mistake: "little-balls" }, null, { mistake: "lost-on-the-way" }],
      solution: ["The electron in the atom is a wave held in a small space.", "Only certain waves fit there, as on a guitar string. Each has its own frequency, and since E = h f, its own energy.", "When the atom falls from one energy to a lower one, the light carries off exactly the difference.", "Only certain energies means only certain differences, and so only certain colors."],
      sense: "An electron that's been pulled free isn't trapped anymore. It can have any energy, and then the light can have any color, as in the glow of a hot wire.",
    },
    // An atom stays on an upper step for about 10⁻⁸ seconds. How blurred is its energy?
    "hvn24o": {
      idea: "blurred-steps", level: 1,
      typed: [
        { value: 41.4, why: "You used h instead of ħ, which makes it 6.28 times too big. For a state that fades away, use ħ.", mistake: "h-or-hbar", work: ["4.14 × 10⁻¹⁵ / 10⁻⁸ = 41.4 × 10⁻⁸ eV"] },
        { value: 0.66, why: "Your digits are right, but a power of ten slipped. 10⁻¹⁶ divided by 10⁻⁸ is 10⁻⁸.", mistake: "power-of-ten", work: ["−16 + 8 taken as −9"] },
        { value: 66, why: "Your digits are right, but a power of ten slipped. 10⁻¹⁶ divided by 10⁻⁸ is 10⁻⁸.", mistake: "power-of-ten", work: ["−16 + 8 taken as −7"] },
        { value: 3.3, why: "You cut it in half. The half belongs with Δx Δp. For a state that fades away, the blur is about ħ/Δt.", mistake: "h-or-hbar", work: ["6.6 / 2 = 3.3"] },
      ],
      solution: ["If a state lasts only for a time Δt, its energy is blurred by about ΔE = ħ/Δt.", "Digits: 6.6 / 1 = 6.6. Powers of ten: 10⁻¹⁶ / 10⁻⁸ = 10⁻⁸.", "So ΔE is about 6.6 × 10⁻⁸ eV."],
      sense: "The light itself has about 2 eV, thirty million times more. So the line is very sharp, but not perfectly sharp.",
    },
    // What did quantum mechanics really change about predicting the future?
    "1mstgzc": {
      idea: "limit-of-nature", level: 2, options: [{ mistake: "clockwork" }, null, { mistake: "wrong-limit" }],
      solution: ["In the old laws, the start fixes the end. But to use that you'd have to know the start perfectly, and errors grow with every bounce. So in practice nobody could ever predict everything.", "In quantum mechanics even a perfect start fixes only the chances. That's what's new: chance is now part of the laws, not just a sign that we don't know enough.", "But we know the chances themselves very precisely, and energies, sizes and colors too. So we can predict a lot, and better than ever before."],
      sense: "One number of hydrogen has been measured and calculated to about twelve digits, and the two agree.",
    },
  },
};
