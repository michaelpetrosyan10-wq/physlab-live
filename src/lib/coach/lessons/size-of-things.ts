/** What stands behind the lesson "What waves tell us about size". See README.md in the folder above. */
import { area, type Case, fromCases, solve } from "../tools";
import type { Random } from "../random";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, capital, many, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "narrower-is-sharper", habit: "everyday", name: "Narrower must mean sharper",
    thinking: "Pinch a garden hose and the jet gets thin. A narrow funnel pours more exactly than a wide one. So a narrower gap should give a narrower beam, and close behind a wide gap that is even true.",
    why: [
      "Stand in a room with the door a hand's width open while people talk next door. Their voices do not come in as a thin beam. They fill your whole room, because a voice has waves about as long as the gap is wide, or longer.",
      "Or build a pinhole camera from a shoe box. A hole of 3 mm gives a blurred picture, and one of a third of a millimeter a crisp one. Now try a hole of 0.05 mm. The picture is blurred again, for each point of light fans out behind the hole.",
    ],
    fix: "Count two things: the width of the gap itself, and the fan behind it, which is λ/w times the distance. When the gap shrinks, the fan grows.",
    always: "Narrower gap, wider fan. Ask which of the two is larger here.",
  },
  {
    id: "wrong-way", habit: "scaling", name: "Let it go the wrong way",
    thinking: "Most things grow together: more hours, more pay. Here one number goes down when another one goes up, and somewhere in your work it moved the wrong way. A fraction that stands on its head does the same.",
    why: [
      "Press down one end of a seesaw and the other end rises. The pairs of this lesson sit on such seesaws, because a product is fixed: the wavelength times the momentum is h, and the width of a slit times the angle of its fan is the wavelength.",
      "Try it with small numbers. If a × b is always 12 and a goes from 2 to 4, then b goes from 6 to 3. Let b double as well, and a × b would be 48.",
    ],
    fix: "Before you calculate, say which way the answer has to move. Then check that your number moved that way.",
    always: "Make one number ten times larger and ask which way the answer goes.",
  },
  {
    id: "lost-square", habit: "scaling", name: "Lost or misplaced a square",
    thinking: "There is a square in the rule, or a root on the way back, and it went missing or landed in the wrong place. In daily life twice as much of one thing nearly always means twice as much of another, so a factor without a square feels right.",
    why: [
      "Throw a ball up twice as fast and it climbs four times as high. You can see it in any yard. The height goes with the energy, and the energy goes with the square.",
      "It is the same here. Keep an electron in half the space and its momentum doubles. Its energy of motion goes with p², so that becomes four times as large. And the steps in a box stand at 1, 4 and 9, not at 1, 2 and 3.",
    ],
    fix: "Write the rule down, put the factor in place of the letter, and square it together with the letter.",
    always: "Put the factor into the formula in brackets, and square the whole bracket.",
  },
  {
    id: "power-of-ten", habit: "units", name: "Lost a power of ten",
    thinking: "The digits are right, and the size slipped. With nanometers, millimeters and a number like 10⁻³⁴ in the same line that happens to everybody who carries the powers along in the head.",
    why: [
      "Think of a ruler. A million nanometers fit into one millimeter, and a thousand millimeters into one meter. One missed step of three zeros turns an atom into a grain of smoke.",
      "The size of the answer gives it away. The waves of slow neutrons and of electrons in atoms are about as long as an atom is wide, 0.1 to 0.3 nm. An answer a thousand times off belongs to some other thing.",
    ],
    fix: "Turn everything into meters, kilograms and seconds first. Then add up the powers of ten by themselves, apart from the digits.",
    always: "Work out the digits in one line and the powers of ten in another.",
  },
  {
    id: "not-the-momentum", habit: "names", name: "Took speed or energy for momentum",
    thinking: "Speed, energy and momentum all rise together, so any of them seems good enough to find a wave. And light has an easy rule for its energy that is tempting to use for everything.",
    why: [
      "Let a tennis ball and a bowling ball roll toward your foot at the same speed. Your foot will tell you that something about them is not the same. That something is momentum, mass times speed, and it is what λ = h/p asks for.",
      "A neutron is about 1,800 times heavier than an electron. At the same speed its wave is 1,800 times shorter. And light follows another rule altogether: its energy is the momentum times the speed of light, not p²/2m.",
    ],
    fix: "Work out m v for the thing that is flying. If you have its energy of motion, use E = p²/2m. Only then go on to the wavelength.",
    always: "First the momentum, with the mass in it. Then the wave.",
  },
  {
    id: "h-or-hbar", habit: "names", name: "Mixed up h, ħ and half of ħ",
    thinking: "The same constant comes in several sizes: h for a full turn, ħ for one radian, and ħ/2 as the lowest limit. They look alike, and nothing in a question says loudly which of them belongs there.",
    why: [
      "A full turn is 6.28 radians. So what a full turn is worth, h, is 6.28 times what one radian is worth, ħ. When you count whole waves or whole swings, h belongs there. When you count radians, ħ does.",
      "The half is another matter. It comes out when you ask for the best of all lumps and count each spread as a typical distance from the middle. A bell reaches ħ/2, and nothing gets below.",
    ],
    fix: "Ask what is being counted. Waves and swings go with h, radians go with ħ, and the smallest possible spread goes with ħ/2.",
    always: "Waves with h, radians with ħ, the smallest spread with ħ/2.",
  },
  {
    id: "crest-is-lump", habit: "names", name: "Took the crest for the thing",
    thinking: "What you see moving in a wave are its crests, so their speed, ω/k, looks like the speed of the whole. For sound in air, and for light in empty space, the two are even the same.",
    why: [
      "Throw a stone into a pond and keep your eyes on one single crest of the ring. It appears at the back edge, runs forward through the ring and dies out at the front. The ring as a whole goes only about half as fast. So one wave has two speeds.",
      "For a particle it is the other way around. The crests go at half the speed and fall behind. The particle is found where the arrows are long, and that is where the lump is.",
    ],
    fix: "For the thing itself, divide the changes: Δω/Δk, or ΔE/Δp. Dividing ω by k gives you a crest.",
    always: "The thing is where the lump is. Use Δω/Δk, not ω/k.",
  },
  {
    id: "bad-tools", habit: "cause", name: "Blamed the tools",
    thinking: "A blurred photo gets sharp with a better camera, and a rough hand can learn to be gentle. So when something stays vague or unseen, it seems that our instruments are to blame and that better ones will put it right.",
    why: [
      "Lay two combs with slightly different teeth on top of each other and hold them against the light. Bright patches appear where the teeth agree. How wide a patch is comes from the combs. A better magnifying glass does not change it.",
      "A short lump of waves is like such a patch. It is built from very different waves, so it has no single momentum that a tool could find. The vagueness is in the thing, not in the looking.",
    ],
    fix: "Ask whether there is a sharp value at all. The wave tells you. The tools come second.",
    always: "Ask first what the wave has to show. Only then blame the tool.",
  },
  {
    id: "past-is-future", habit: "limits", name: "Took a finished flight for a forecast",
    thinking: "You know where it was and how fast it flew, so it seems that you know everything about it. Then either a law of nature has been broken, or the numbers must be good for the next moment as well.",
    why: [
      "When a bird has landed on the second tree, you can say exactly how fast it flew from the first one. That tells you nothing about where it flies next.",
      "For a particle the second mark does even more. It presses the particle into a small place, and from then on its momentum is wide open. Send a hundred more in the same way and they strike in a hundred different places. The principle speaks about that: about what comes next.",
    ],
    fix: "Ask which time each number speaks about. Numbers about the past may be as exact as you like. What cannot be had is a sharp place and a sharp momentum from now on.",
    always: "Ask: does this number describe the past, or does it foretell something?",
  },
  {
    id: "daily-picture", habit: "picture", name: "Trusted a picture from daily life",
    thinking: "You pictured something you know: small hard balls that push through, slow down, touch or lie still, or a wave that fills the room like sound. Everything we have ever held or heard behaves that way, so the picture comes by itself.",
    why: [
      "A ball goes through one of two slits and makes no stripes. Electrons, neutrons and whole atoms do make stripes, and crystals throw them to the side only at certain angles. No ball knows about such angles.",
      "And a picture with marbles explains nothing about hardness. It only passes the question on: why is a marble hard? In the end the answer has to be about something that is not a small marble.",
    ],
    fix: "Ask what its amplitude does: how long the wave is, how much room it has, and which ways agree.",
    always: "When a picture from daily life answers at once, ask what the wave says.",
  },
  {
    id: "only-half", habit: "part", name: "Counted one of two equal parts",
    thinking: "Something here comes in two equal parts: a way down and up again, a band to the left and to the right, two half-waves in a whole one, two electrons on a step. You and the question counted it differently, one part where both belong or both where one belongs.",
    why: [
      "Shout at a cliff that is 170 meters away. The echo is back after one second, not after half a second, because the sound goes there and back, 340 meters. The deeper layer of a crystal is such a cliff.",
      "A swinging rope with a single arc holds only half a wave. A whole wave has a hill and a valley. So on a rope of 3 meters the lowest wave is 6 meters long.",
    ],
    fix: "Make a small sketch and run your finger along the whole way. Count every piece that the finger passes.",
    always: "There and back, left and right, hill and valley: count both.",
  },
  {
    id: "one-side", habit: "part", name: "Followed only one of them",
    thinking: "More than one thing counts here. They work against each other, or they add up, and you followed one of them. It is usually the one that the question names first, while the others work quietly.",
    why: [
      "A shop that takes in 500 dollars a day sounds rich, until you hear that its costs are 490. One number alone never says how the shop is doing.",
      "In an atom the pull gains energy and the motion costs energy. With the pull alone every atom would shrink to a point. With the motion alone every atom would fly apart. Atoms do neither, so both must be in the sum.",
    ],
    fix: "Write down side by side everything that counts, each with its sign, before you say anything about the total.",
    always: "Write all of them side by side first, and only then decide.",
  },
  {
    id: "step-for-jump", habit: "change", name: "Took the step for the jump",
    thinking: "The energy of a step is a number you worked out, so it looks like the energy of the light. But the electron does not fall to zero. It starts on one step and lands on another.",
    why: [
      "Jump down from the third stair to the second, and your knees feel one stair, not three. How high the third stair is above the cellar makes no difference.",
      "Light is what the electron gives away. If it had 9 units and keeps 4, it gives away 5. If the photon took all 9, the electron would have nothing left on its new step.",
    ],
    fix: "Write down both steps, the upper one and the lower one, and subtract.",
    always: "A photon is a difference. Write two steps and subtract.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped at a number on the way",
    thinking: "What you worked out is right, and it is needed on the way. It took some work to get there, so it feels like the end. But the question asks for something else.",
    why: [
      "Say your number together with its unit, and you can hear it. An angle of 0.005 is not yet a distance on a wall. A momentum is not a wavelength.",
      "On a long walk every corner looks like the last one. Read the final sentence of the question again there, and you notice that the door is one house farther on.",
    ],
    fix: "Say what your number is, with its unit, and compare that with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "unseen-is-unreal", habit: "cause", name: "What nobody sees is not there",
    thinking: "Quantum physics is often told as if a person had to look before anything happens, and science as if it might speak only of what can be seen. Both sound strict and modern, so they are easy to believe.",
    why: [
      "Nobody has ever seen the wind. You see leaves and sails and a hat that flies away, and from them you know how hard it blows and from where. An idea is good when something follows from it that can be checked.",
      "And marks do not wait for an audience. Ferns that died 300 million years ago left their prints in the rock, and no one was there. In an experiment, too, it is the mark that counts, in a film, a crystal or a grain of dust.",
    ],
    fix: "Ask two things. Is a mark left somewhere? And does something follow from the idea that can be tested?",
    always: "Ask for the mark and for the test, not for the spectator.",
  },
  {
    id: "push-from-outside", habit: "everyday", name: "Looked for one more force",
    thinking: "When something keeps its size, holds together or resists, we look for a force that does it: gravity, a wall, two charges that repel. In daily life there nearly always is one, so you named it.",
    why: [
      "For a stone gravity is easy to test. Its parts attract each other so weakly that two stones side by side do not even begin to roll together. And a stone in a spaceship is as hard as one on the Earth.",
      "In hydrogen there is only a pull. Nothing repels the electron. Still it does not fall in, because being kept in a small place costs energy of motion. That resistance needs no extra force.",
    ],
    fix: "Ask what it would cost to press the electrons into less room. That cost is what pushes back.",
    always: "Before you name a force, ask what less room would cost.",
  },
];

/** Constants as the questions give them, in meters, kilograms and seconds. */
const h = 6.63e-34, hbar = 1.055e-34, electron = 9.11e-31, neutron = 1.67e-27, eV = 1.602e-19;
/** The price and the gain of an electron near a proton, in eV and nanometers. */
const PRICE = 0.0381, GAIN = 1.44;
const TAU = 2 * Math.PI;
/** A number from the middle of a way, with one digit more, so that the next line comes out right as it is written. */
const mid = (x: number) => num(x, 4);
/** Two digits more, for a number that is squared in the next line. */
const fine = (x: number) => num(x, 5);
/** The same below a fraction bar, where a power of ten needs brackets. */
const under = (x: number) => (/×|10/.test(num(x)) && Math.abs(x) < 1e-3 ? `(${num(x)})` : num(x));
/** A small number written out, 0.0004 and not 4 × 10⁻⁴, so that it can stand below a fraction bar. */
const plain = (x: number) => String(round(x, 5));
/** "a thousandth of a mm", "5 thousandths of a mm". */
const micros = (n: number, unit = "mm") => (n === 1 ? `a thousandth of a ${unit}` : `${n} thousandths of a ${unit}`);

/** The lowest place of a curve that has only one valley, by cutting the range down. */
const lowest = (f: (x: number) => number, low: number, high: number): number => {
  let [a, b] = [low, high];
  for (let i = 0; i < 120; i++) { const c = a + (b - a) / 3, d = b - (b - a) / 3; if (f(c) < f(d)) b = d; else a = c; }
  return (a + b) / 2;
};
/** Wavelength by another road: energy gives the swings per second, a crest goes at half the speed, and in one swing it moves on by one wave. */
const waveByCrests = (mass: number, speed: number) => (speed / 2) / ((0.5 * mass * speed ** 2) / h);
/** Adds up little waves from all over a slit and turns away from straight ahead until nothing is left. The angle in radians. */
const firstDark = (wave: number, wide: number) => {
  const left = (angle: number) => { let sum = 0; for (let i = 0; i < 30; i++) sum += Math.cos((TAU * ((i + 0.5) / 30 - 0.5) * wide * angle) / wave); return sum; };
  let angle = 1e-9;
  while (left(angle * 1.5) > 0) angle *= 1.5;
  return solve(left, angle, angle * 1.5);
};
/** Extra way of the wave from the layer below, from the two directions as arrows. It does not matter which atom of that layer you take. */
const extraWay = (d: number, angle: number) => { const across = 7.3 * d, into = [Math.cos(angle), -Math.sin(angle)], out = [Math.cos(angle), Math.sin(angle)]; return (into[0] - out[0]) * across + (into[1] - out[1]) * -d; };
/** Smallest spread in momentum for a spread in place: adds up the squared slope of a bell, strip by strip. */
const bellMomentum = (dx: number) => {
  const bell = (u: number) => Math.exp((-u * u) / 4), tilt = (u: number) => (-u / 2) * bell(u);
  return (hbar / dx) * Math.sqrt(area((u) => tilt(u) ** 2, -9, 9, 400) / area((u) => bell(u) ** 2, -9, 9, 400));
};
/** Energy of an electron in a box from the slopes of its wave, in eV, for a length in nm. */
const boxEnergy = (n: number, L: number) => (PRICE * area((x) => ((n * Math.PI) / L) ** 2 * Math.cos((n * Math.PI * x) / L) ** 2, 0, L, 400)) / area((x) => Math.sin((n * Math.PI * x) / L) ** 2, 0, L, 400);

// ---------- Arrows that turn ----------

const FLYERS = [
  ["neutron", neutron, "1.67 × 10⁻²⁷", [800, 1000, 1500, 2200, 2500, 3000, 4000], "from a reactor"],
  ["electron", electron, "9.11 × 10⁻³¹", [5e5, 8e5, 1.5e6, 2e6, 3e6, 4e6, 5e6], "in a vacuum tube"],
  ["helium atom", 6.65e-27, "6.65 × 10⁻²⁷", [300, 500, 800, 1000, 1200, 1800], "in a beam from a nozzle"],
  ["hydrogen molecule", 3.35e-27, "3.35 × 10⁻²⁷", [500, 1000, 1500, 2000, 2500], "in a beam from a nozzle"],
  ["sodium atom", 3.82e-26, "3.82 × 10⁻²⁶", [400, 500, 600, 800, 1000], "in a beam from an oven"],
] as const;

const turningArrows = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const wave = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1.25, 1.5, 2, 2.5]), k = TAU / wave, thing = r.pick(["a free electron", "a neutron on its way", "a helium atom in a beam", "a proton in empty space"]);
      return {
        question: `Walk along the wave of ${thing}. Its arrows have gone around once after every ${wave} nm. By how many radians do they turn in each nanometer? That is k.`,
        right: { value: k, why: `One turn is 2π = 6.283 radians, and it takes ${wave} nm. So k = 6.283 / ${wave} = ${num(k)} radians in each nanometer.` },
        wrong: [
          { value: 1 / wave, why: `${num(1 / wave)} is how many whole turns there are in a nanometer. Each of them is 6.283 radians.`, mistake: "h-or-hbar", work: [`1 / ${wave} = ${num(1 / wave)}`] },
          { value: TAU * wave, why: "You multiplied by the wavelength. Then a longer wave would turn faster along the way, and it is the other way around.", mistake: "wrong-way", work: [`6.283 × ${wave} = ${num(TAU * wave)}`] },
          { value: 360 / wave, why: "That is in degrees. k counts radians, and a full turn has 6.283 of them.", mistake: "h-or-hbar", work: [`360 / ${wave} = ${num(360 / wave)}`] },
        ],
        typed: { unit: "radians per nm", hint: "How many radians are there in one full turn? That turn is spread over one wavelength." },
        solution: ["k says how many radians the arrows turn in each unit of length.", `Over one wavelength, ${wave} nm, they go around once. That is 2π = 6.283 radians.`, `Divide the turning by the length: 6.283 / ${wave} = ${num(k)} radians per nanometer.`],
        sense: `In one nanometer there are ${num(1 / wave)} waves${wave > 1 ? ", so less than one full turn" : ""}. ${wave > 1 ? "The number has to be below 6.283." : "The number has to be above 6.283."}`,
        // A quarter of a wave from the start, the arrow stands straight up.
        proof: () => solve((q) => Math.cos((q * wave) / 4), 0, (3 * Math.PI) / wave),
      };
    }
    if (kind === 1) {
      const p = r.pick([0.5, 0.8, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 20]), wave = 0.663 / p, thing = r.pick(["An electron", "A neutron", "A proton", "A helium atom"]);
      return {
        question: `${thing} flies with a momentum of ${p === 1 ? "" : `${p} × `}10⁻²⁴ kg·m/s. How long is its wave, in nanometers? (h = 6.63 × 10⁻³⁴ J s, and 1 nm is 10⁻⁹ m.)`,
        right: { value: wave, why: `λ = h/p. The digits give 6.63 / ${p} = ${num(6.63 / p)}, and 10⁻³⁴ divided by 10⁻²⁴ is 10⁻¹⁰. So λ is ${num(wave)} nm.` },
        wrong: [
          { value: wave / TAU, why: "You divided ħ by the momentum. That is the length in which the arrow turns by one radian. The wavelength belongs to the full turn, and to h.", mistake: "h-or-hbar", work: [`1.055 × 10⁻³⁴ / (${p} × 10⁻²⁴) = ${num(wave / TAU)} × 10⁻⁹`] },
          { value: wave * 10, why: "The digits are right, but 10⁻¹⁰ m is a tenth of a nanometer.", mistake: "power-of-ten", work: [`6.63 / ${p} = ${num(6.63 / p)}`, `taken as ${num(6.63 / p)} nm`] },
          { value: 0.663 * p, why: "You multiplied by the momentum. But more momentum makes the wave shorter.", mistake: "wrong-way", work: [`6.63 × ${p} = ${num(6.63 * p)}, and then the powers of ten`] },
        ],
        typed: { unit: "nm", hint: "Divide h by the momentum. Do the digits first and the powers of ten afterwards." },
        solution: ["The momentum and the wavelength belong together: λ = h/p.", `Digits: 6.63 / ${p} = ${mid(6.63 / p)}. Powers of ten: 10⁻³⁴ / 10⁻²⁴ = 10⁻¹⁰.`, `So λ = ${mid(6.63 / p)} × 10⁻¹⁰ m. A nanometer is 10⁻⁹ m, so that is ${num(wave)} nm.`],
        sense: `An atom is about 0.1 to 0.3 nm wide. ${wave < 0.08 ? "This wave is shorter than an atom." : wave < 0.4 ? "This wave is about as long as an atom is wide." : "This wave reaches over several atoms."}`,
        // Walk along until the arrow, which turns by p/ħ in each meter, has gone around once.
        proof: () => { let x = 0, angle = 0; const step = wave / 3000; while (angle < TAU) { x += step; angle += (p * 1e-24 * step * 1e-9 * TAU) / h; } return x; },
      };
    }
    const f = r.pick([2, 2.5, 3, 4, 4.5, 5, 6, 8, 10, 12, 15, 20]), E = 0.414 * f, thing = r.pick(["a free electron", "an electron that flies through empty space", "a photon", "a slow electron in a vacuum tube"]);
    return {
      question: `At one place the arrow of ${thing} goes around ${f} × 10¹⁴ times in each second. How large is the energy that belongs to it, in eV? (h = 4.14 × 10⁻¹⁵ eV s.)`,
      right: { value: E, why: `Whole turns per second go with h: E = h f = 4.14 × 10⁻¹⁵ × ${f} × 10¹⁴ = ${num(E)} eV.` },
      wrong: [
        { value: E / TAU, why: "You used ħ, but ħ goes with radians per second. Here whole turns are counted, and each is worth h.", mistake: "h-or-hbar", work: [`4.14 / 6.283 = ${num(4.14 / TAU)}`, `${num(0.414 / TAU)} × ${f} = ${num(E / TAU)}`] },
        { value: E * TAU, why: "You turned the swings into radians and then still used h. Either h with turns, or ħ with radians.", mistake: "h-or-hbar", work: [`6.283 × ${f} = ${num(TAU * f)}`, `0.414 × ${num(TAU * f)} = ${num(E * TAU)}`] },
        { value: E * 10, why: `10⁻¹⁵ times 10¹⁴ is 10⁻¹, a tenth. That tenth is missing.`, mistake: "power-of-ten", work: [`4.14 × ${f} = ${num(4.14 * f)}`] },
      ],
      typed: { unit: "eV", hint: "Whole turns are counted here. Which constant goes with whole turns, h or ħ?" },
      solution: ["The turning with time is the energy. Counted in whole turns per second it is E = h f.", `Digits: 4.14 × ${f} = ${mid(4.14 * f)}. Powers of ten: 10⁻¹⁵ × 10¹⁴ = 10⁻¹.`, `So E = ${num(E)} eV.`],
      sense: `${E < 1.6 ? "For light that would be infrared, which nobody can see." : E < 3.2 ? "Photons of light that we can see carry between 1.6 and 3.2 eV, and this is one of them." : "Photons of light that we can see carry at most 3.2 eV. This is more, and belongs to ultraviolet light."}`,
      proof: () => { const small = 1e-18, turn = TAU * f * 1e14 * small; return ((6.582e-16 * turn) / small); },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2), [name, m, mass, speeds, where] = r.pick(FLYERS);
    if (kind === 0) {
      const v = r.pick(speeds), p = m * v, meters = h / p, wave = meters * 1e9, front = Number(p.toExponential(3).split("e")[0]);
      return {
        question: `${capital(an(name))} ${where} flies at ${num(v)} m/s. Its mass is ${mass} kg. How long is its wave, in nanometers? (h = 6.63 × 10⁻³⁴ J s.)`,
        right: { value: wave, why: `The momentum is ${mass} × ${num(v)} = ${mid(p)} kg·m/s. Then 6.63 × 10⁻³⁴ / (${mid(p)}) = ${num(meters)} m, or ${num(wave)} nm.` },
        wrong: [
          { value: wave / TAU, why: "You divided ħ by the momentum. That gives the length for one radian. The wavelength is the length for a full turn, so h belongs there.", mistake: "h-or-hbar", work: [`p = ${mid(p)}`, `1.055 × 10⁻³⁴ / (${mid(p)}) = ${num(meters / TAU)} m`] },
          { value: wave * 10, why: "The digits are right and the size is ten times too large. Look at the last step, from meters to nanometers.", mistake: "power-of-ten", work: [`λ = ${num(meters)} m`, `taken as ${num(wave * 10)} nm`] },
          { value: front, why: "Those are the digits of the momentum. You need it, but the wavelength is h divided by it.", mistake: "stopped-early", work: [`${mass} × ${num(v)} = ${mid(p)}`] },
        ],
        typed: { unit: "nm", hint: "First the momentum, mass times speed. Then divide h by it, and turn meters into nanometers." },
        solution: ["The wavelength goes with the momentum, so find that first.", `p = m v = ${mass} × ${num(v)} = ${mid(p)} kg·m/s.`, `λ = h/p = 6.63 × 10⁻³⁴ / (${mid(p)}) = ${mid(meters)} m.`, `A nanometer is 10⁻⁹ m, so λ = ${num(wave)} nm.`],
        sense: `Atoms in a solid sit about 0.2 to 0.3 nm apart. ${wave > 0.6 ? "This wave is so long that it does not notice single atoms." : wave > 0.15 ? "This wave is about as long, so rows of atoms turn it by large angles." : wave > 0.05 ? "This wave is a little shorter, and rows of atoms still turn it well." : "This wave is a good deal shorter, so rows of atoms turn it only by small angles."}`,
        proof: () => waveByCrests(m, v) * 1e9,
      };
    }
    if (kind === 1) {
      const heavy = name === "sodium atom", light = name === "electron", wave = heavy ? r.pick([0.02, 0.025, 0.04, 0.05]) : r.pick([0.1, 0.12, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), v = h / (m * wave * 1e-9), unit = light ? "km/s" : "m/s", per = light ? 1000 : 1, p = h / (wave * 1e-9), asLight = Math.sqrt((2 * h * 2.998e8) / (wave * 1e-9 * m));
      return {
        question: `For an experiment with ${heavy ? "a very fine grating" : "a crystal"} you want ${name}s with a wavelength of ${wave} nm. The mass of one is ${mass} kg. How fast must they fly, in ${unit}? (h = 6.63 × 10⁻³⁴ J s.)`,
        right: { value: v / per, why: `The momentum must be h/λ = ${mid(p)} kg·m/s. Divided by the mass that is ${num(v)} m/s${light ? `, or ${num(v / 1000)} km/s` : ""}.` },
        wrong: [
          { value: v / per / TAU, why: "You used ħ in place of h. A whole wavelength is a full turn of the arrow, and that goes with h.", mistake: "h-or-hbar", work: [`1.055 × 10⁻³⁴ / (${mid(wave * 1e-9)}) = ${mid(hbar / (wave * 1e-9))}`, `${mid(hbar / (wave * 1e-9))} / (${mass}) = ${num(hbar / (wave * 1e-9) / m)} m/s`] },
          { value: asLight / per, why: "You took h c/λ for its energy. That is the rule for light. A particle with mass has its momentum from h/λ, and its speed is p/m.", mistake: "not-the-momentum", work: [`E = h c/λ = ${num((h * 2.998e8) / (wave * 1e-9))} J`, `v = √(2 E/m) = ${num(asLight)} m/s`] },
          { value: v / per / 10, why: `The digits are right. ${wave} nm is ${mid(wave * 1e-9)} m, and one power of ten got lost there.`, mistake: "power-of-ten", work: [`${wave} nm taken as ${mid(wave * 1e-8)} m`] },
        ],
        typed: { unit, hint: "Turn λ = h/p around to get the momentum. Then divide by the mass." },
        solution: [`From λ = h/p follows p = h/λ. With λ = ${mid(wave * 1e-9)} m that is ${mid(p)} kg·m/s.`, "Momentum is mass times speed, so the speed is p/m.", `v = ${mid(p)} / (${mass}) = ${num(v)} m/s${light ? `, which is ${num(v / 1000)} km/s` : ""}.`],
        sense: light ? "That sounds fast, and yet a push of about 150 volts or less is enough for it." : `At about ${num((m * v * v) / 3 / 1.381e-23, 2)} K this is the usual speed of ${name}s. A warm room has 293 K.`,
        proof: () => solve((u) => waveByCrests(m, u) - wave * 1e-9, 1, 1e8) / per,
      };
    }
    const [other, times] = r.pick([["proton", 1836], ["neutron", 1839], ["muon", 207], ["helium nucleus", 7294]] as const), slow = r.pick([1, 2, 3, 5, 8, 10]), fast = slow * times, up = r.chance(0.5), right = up ? fast : slow;
    if (fast > 40000) return null; // Near the speed of light the momentum is more than m v.
    return {
      question: up
        ? `${capital(an(other))} flies at ${slow} km/s. An electron is to have a wave of just the same length. ${capital(an(other))} is ${num(times)} times heavier than an electron. How fast must the electron fly, in km/s?`
        : `An electron flies at ${num(fast)} km/s. ${capital(an(other))}, which is ${num(times)} times heavier, is to have a wave of just the same length. How fast must it fly, in km/s?`,
      right: { value: right, why: `Equal waves mean equal momenta, m v. The ${up ? `electron has ${num(times)} times less mass, so it needs ${num(times)} times the speed` : `${other} has ${num(times)} times the mass, so ${num(times)} times less speed is enough`}.` },
      wrong: [
        { value: up ? slow : fast, why: `At the same speed the ${other} would have ${num(times)} times the momentum, and a wave ${num(times)} times shorter. The mass counts as well.`, mistake: "not-the-momentum", work: ["same wave, so same speed"] },
        { value: up ? slow * Math.sqrt(times) : fast / Math.sqrt(times), why: "That speed gives both the same energy of motion. But the wavelength asks for the same momentum.", mistake: "not-the-momentum", work: [`√${num(times)} = ${num(Math.sqrt(times))}`, `${up ? `${slow} × ${num(Math.sqrt(times))}` : `${num(fast)} / ${num(Math.sqrt(times))}`} = ${num(up ? slow * Math.sqrt(times) : fast / Math.sqrt(times))}`] },
        { value: up ? slow / times : fast * times, why: "The factor went the wrong way. The lighter one has to be the faster one.", mistake: "wrong-way", work: [up ? `${slow} / ${num(times)} = ${num(slow / times)}` : `${num(fast)} × ${num(times)} = ${num(fast * times)}`] },
      ],
      typed: { unit: "km/s", hint: "The wavelength is h/p. So which quantity must be the same for both?" },
      solution: ["λ = h/p. If the two waves are equally long, the two momenta are equal.", `Momentum is mass times speed. The ${other} has ${num(times)} times the mass of the electron.`, `So its speed is ${num(times)} times smaller than the electron's.`, up ? `The electron flies at ${slow} × ${num(times)} = ${num(fast)} km/s.` : `The ${other} flies at ${num(fast)} / ${num(times)} = ${slow} km/s.`],
      sense: "A heavy thing needs little speed for the same momentum. A truck that creeps can have as much of it as a bicycle that races.",
      proof: () => { const M = electron * times; return up ? solve((u) => waveByCrests(electron, u * 1000) - waveByCrests(M, slow * 1000), 0.01, 1e6) : solve((u) => waveByCrests(M, u * 1000) - waveByCrests(electron, fast * 1000), 0.001, 1e6); },
    };
  }
  if (r.chance(0.55)) {
    // Waves in different places have different rules for how ω goes with k. The lump always goes at Δω/Δk.
    const kind = r.int(0, 2), [k1, dk] = kind === 0 ? [r.pick([0.03, 0.04, 0.05, 0.06, 0.08, 0.1]), 0.004] : kind === 1 ? [r.pick([1500, 2000, 2500, 3000]), 100] : [r.pick([8, 10, 12, 15, 20, 25]), 0.5];
    const rate = kind === 0 ? (k: number) => Math.sqrt(9.8 * k) : kind === 1 ? (k: number) => Math.sqrt(9.8 * k + 7.3e-5 * k ** 3) : (k: number) => 0.0579 * k * k;
    const k2 = round(k1 + dk, 6), w1 = round(rate(k1), 4), w2 = round(rate(k2), 4), dw = round(w2 - w1, 6), step = round(k2 - k1, 6), size = kind === 2 ? 1000 : 1, v = (dw / step) * size, crest = (w1 / k1) * size;
    const [story, unitK, unitW] = ([
      ["A storm far out at sea sends a long group of swell toward the coast. It is built from many waves of nearly the same length", "radians per meter", "radians per second"],
      ["An insect lands on a pond, and a small group of very fine ripples runs off. It is built from many ripples of nearly the same length", "radians per meter", "radians per second"],
      ["An electron flies through empty space as a lump of waves. The lump is built from many waves of nearly the same length", "radians per nanometer", "radians per femtosecond"],
    ] as const)[kind];
    const unit = kind === 2 ? "km/s" : "m/s";
    return {
      question: `${story}. Those with k = ${num(k1)} ${unitK} turn at ω = ${num(w1, 5)} ${unitW}, and those with k = ${num(k2)} at ω = ${num(w2, 5)}. How fast does the ${kind === 2 ? "lump" : "whole group"} move, in ${unit}?${kind === 2 ? " (1 nm per femtosecond is 1,000 km/s.)" : ""}`,
      right: { value: v, why: `The waves stay in step where Δk x = Δω t. That place moves at Δω/Δk = ${num(dw, 5)} / ${num(step)} = ${num(dw / step)}${kind === 2 ? ` nm per femtosecond, or ${num(v)} km/s` : " m/s"}.` },
      wrong: [
        { value: crest, why: `That is ω/k, the speed of a single crest. ${kind === 0 ? "On deep water the crests run through the group, about twice as fast." : kind === 1 ? "In such fine ripples the crests are slower than the group." : "The crests of an electron go only half as fast as the electron."}`, mistake: "crest-is-lump", work: [`${num(w1, 5)} / ${num(k1)} = ${num(w1 / k1)}${kind === 2 ? ", times 1,000" : ""}`] },
        { value: (step / dw) * size, why: "The fraction stands on its head. A speed is meters per second, so what is per meter must stand below.", mistake: "wrong-way", work: [`${num(step)} / ${num(dw, 5)} = ${num(step / dw)}${kind === 2 ? ", times 1,000" : ""}`] },
        { value: ((w1 + w2) / (k1 + k2)) * size * (kind === 0 ? 2 : 0.5), why: `You took a crest and then ${kind === 0 ? "doubled" : "halved"} its speed. For ${kind === 0 ? "an electron" : "swell on deep water"} that would work, but the factor is not the same for every kind of wave. Divide the changes.`, mistake: "crest-is-lump", work: [`ω/k is about ${num(((w1 + w2) / (k1 + k2)) * size)}`, `${kind === 0 ? "twice" : "half"} of it is ${num(((w1 + w2) / (k1 + k2)) * size * (kind === 0 ? 2 : 0.5))}`] },
      ],
      typed: { unit, hint: "Where are two such waves in step? Compare their angles, k x − ω t, and see how that place moves on." },
      solution: ["The group is where its waves are in step. So compare two of them.", `Their angles k x − ω t differ by Δk x − Δω t, with Δk = ${num(step)} and Δω = ${num(dw, 5)}.`, "In step means no difference: Δk x = Δω t. So the place x moves at Δω/Δk.", `${num(dw, 5)} / ${num(step)} = ${num(dw / step)}${kind === 2 ? ` nm per femtosecond, which is ${num(v)} km/s` : " m/s"}.`, `A single crest goes at ω/k = ${num(w1, 5)} / ${num(k1)} = ${num(w1 / k1)}${kind === 2 ? `, or ${num(crest)} km/s` : " m/s"}, which is something else.`],
      sense: kind === 0 ? "Surfers and sailors know it: a storm's swell arrives much later than the speed of its crests would tell." : kind === 1 ? "For very fine ripples the group is about one and a half times as fast as a crest." : "The lump is about twice as fast as a crest. The lump has the speed of the particle.",
      // Pile up eleven of the waves and look where the pile is highest a little later.
      proof: () => {
        const t = 1 / dw, height = (x: number) => { let c = 0, s = 0; for (let i = 0; i <= 10; i++) { const a = (k1 + (step * i) / 10) * x - (w1 + (dw * i) / 10) * t; c += Math.cos(a); s += Math.sin(a); } return -(c * c + s * s); };
        let best = 0;
        for (let i = -300; i <= 300; i++) { const x = i / (100 * step); if (height(x) < height(best)) best = x; }
        return (lowest(height, best - 0.02 / step, best + 0.02 / step) / t) * size;
      },
    };
  }
  const slow = r.chance(0.4), wave = slow ? r.pick([0.1, 0.12, 0.15, 0.18, 0.2, 0.25, 0.3, 0.4, 0.5]) : r.pick([0.02, 0.03, 0.04, 0.05, 0.06, 0.08, 0.1, 0.12, 0.15, 0.2]), m = slow ? neutron : electron, per = slow ? 1e-3 : 1;
  const p = h / (wave * 1e-9), joules = (p * p) / (2 * m), E = joules / eV / per, light = (h * 2.998e8) / (wave * 1e-9) / eV / per, what = r.pick(slow ? ["the layers of a crystal of ice", "the parts of a protein", "the hydrogen in a new material"] : ["single atoms on a thin film", "the atoms at the surface of a metal", "the edge of a virus very sharply"]);
  return {
    question: slow
      ? `You want to study ${what} with neutrons whose waves are ${wave} nm long. How much energy of motion must each neutron have, in thousandths of an eV? (h = 6.63 × 10⁻³⁴ J s, the mass is 1.67 × 10⁻²⁷ kg, and 1 eV is 1.602 × 10⁻¹⁹ J.)`
      : `To see ${what}, you want electrons whose waves are ${wave} nm long. Through how many volts must you send them? One volt gives an electron 1 eV. (h = 6.63 × 10⁻³⁴ J s, the mass is 9.11 × 10⁻³¹ kg, and 1 eV is 1.602 × 10⁻¹⁹ J.)`,
    right: { value: E, why: `p = h/λ = ${mid(p)}, and p²/2m = ${mid(joules)} J. Divided by 1.602 × 10⁻¹⁹ that is ${num(E * per)} eV${slow ? `, or ${num(E)} thousandths` : ""}.` },
    wrong: [
      { value: light, why: "That is h c/λ, the energy of a photon with this wavelength. A particle with mass has p²/2m.", mistake: "not-the-momentum", work: [`h c/λ = ${num((h * 2.998e8) / (wave * 1e-9))} J`, `that is ${num(light * per)} eV`] },
      { value: E * 2, why: "You took p times v, or p²/m. The energy of motion is half of that.", mistake: "only-half", work: [`p²/m = ${mid(2 * joules)} J`, `that is ${num(2 * E * per)} eV`] },
      { value: E / TAU ** 2, why: "You took ħ/λ for the momentum. A whole wave is a full turn, so it is h/λ.", mistake: "h-or-hbar", work: [`p = ${mid(p / TAU)}`, `p²/2m gives ${num((E * per) / TAU ** 2)} eV`] },
    ],
    typed: { unit: slow ? "thousandths of an eV" : "volts", hint: "Go from the wave to the momentum, and from the momentum to the energy of motion, p²/2m." },
    solution: [`The wave tells the momentum: p = h/λ = 6.63 × 10⁻³⁴ / (${mid(wave * 1e-9)}) = ${fine(p)} kg·m/s.`, `The energy of motion is p²/2m = (${fine(p)})² / (2 × ${slow ? "1.67 × 10⁻²⁷" : "9.11 × 10⁻³¹"}) = ${mid(joules)} J.`, `In electron volts: ${mid(joules)} / (1.602 × 10⁻¹⁹) = ${num(E * per)} eV.`, slow ? `That is ${num(E)} thousandths of an eV.` : `So you need ${num(E)} volts.`],
    sense: slow ? `The warmth of a room gives a neutron about 25 thousandths of an eV. ${E < 15 ? "These have less, so they must first be cooled in something very cold, such as liquid hydrogen." : E < 40 ? "So the warm water in a reactor makes neutrons like these by itself." : "These have more. They are the faster ones that come out of the warm water in a reactor."}` : "Half the wavelength would need four times the voltage, because the momentum is squared. Real microscopes use far higher voltages, for reasons that lie in their lenses.",
    proof: () => solve((e) => waveByCrests(m, Math.sqrt((2 * e * eV * per) / m)) - wave * 1e-9, light * 1e-6, light * 10),
  };
};

// ---------- A short lump, and what becomes of it ----------

const HELD = [
  ["An electron", electron, "9.11 × 10⁻³¹", "in a single atom", [0.05, 0.06, 0.08, 0.1], 1e-9, "nm", "km/s", 1e3],
  ["An electron", electron, "9.11 × 10⁻³¹", "in a tiny grain of glowing paint", [1, 1.5, 2, 3], 1e-9, "nm", "km/s", 1e3],
  ["A proton", neutron, "1.67 × 10⁻²⁷", "in the nucleus of an atom", [1.5, 2, 2.5, 3], 1e-15, "× 10⁻¹⁵ m", "km/s", 1e3],
  ["A hydrogen atom", neutron, "1.67 × 10⁻²⁷", "at its place in a crystal", [0.01, 0.015, 0.02, 0.03], 1e-9, "nm", "m/s", 1],
  ["A helium atom", 6.65e-27, "6.65 × 10⁻²⁷", "among its neighbors in liquid helium", [0.03, 0.04, 0.05, 0.06], 1e-9, "nm", "m/s", 1],
  ["A rubidium atom", 1.44e-25, "1.44 × 10⁻²⁵", "between crossed laser beams", [20, 30, 50, 80], 1e-9, "nm", "m/s", 1],
  ["A bacterium", 1e-15, "10⁻¹⁵", "on a glass plate, seen through a very good microscope", [100, 200, 300, 500], 1e-9, "nm", "× 10⁻¹³ m/s", 1e-13],
] as const;
const FREE = [["electron", electron, "9.11 × 10⁻³¹"], ["proton", neutron, "1.67 × 10⁻²⁷"], ["helium atom", 6.65e-27, "6.65 × 10⁻²⁷"]] as const;
const WAITS = [["a billionth of a second", 1e-9], ["a millionth of a second", 1e-6], ["a thousandth of a second", 1e-3], ["a tenth of a second", 0.1], ["1 second", 1], ["1 minute", 60]] as const;
/** A length in the unit a person would use for it. */
const lengthUnit = (x: number): [string, number] => (x < 1e-6 ? ["nm", 1e-9] : x < 1e-3 ? ["thousandths of a mm", 1e-6] : x < 1 ? ["mm", 1e-3] : x < 1000 ? ["m", 1] : ["km", 1000]);
/** Lets a thousand runners start at one place, with the speeds of a bell-shaped lump, and measures how far they are spread. */
const runners = (dx: number, m: number, t: number) => { const p = bellMomentum(dx); let sum = 0, all = 0; for (let i = -500; i <= 500; i++) { const u = i / 100, share = Math.exp((-u * u) / 2), x = (u * p * t) / m; sum += share * x * x; all += share; } return Math.sqrt(sum / all); };

const shortLump = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const k1 = r.pick([8, 10, 12, 15, 20, 24, 30, 40]), dk = r.pick([0.2, 0.25, 0.4, 0.5, 0.8, 1.25, 2, 2.5, 4, 5]), k2 = round(k1 + dk, 5), opposite = r.chance(0.5), turn = opposite ? Math.PI : 1, x = turn / dk;
      return {
        question: `Two waves of an electron point the same way at x = 0. One turns by ${k1} radians in each nanometer, the other by ${num(k2)}. After how many nanometers ${opposite ? "do their arrows point exactly opposite ways for the first time" : "is the one arrow ahead of the other by 1 radian"}?`,
        right: { value: x, why: `They part by ${num(dk)} radians in each nanometer. ${opposite ? "Opposite means half a turn, 3.142 radians, and that" : "One radian"} is reached after ${opposite ? "3.142" : "1"} / ${num(dk)} = ${num(x)} nm.` },
        wrong: [
          { value: turn / k1, why: `That is how far one wave alone needs for it. What counts is how much faster the other one turns, ${num(dk)} radians in each nanometer.`, mistake: "one-side", work: [`${opposite ? "3.142" : "1"} / ${k1} = ${num(turn / k1)}`] },
          opposite
            ? { value: 1 / dk, why: "Then they are 1 radian apart, about 57 degrees. For opposite arrows it takes half a turn, 3.142 radians.", mistake: "stopped-early", work: [`1 / ${num(dk)} = ${num(1 / dk)}`] }
            : { value: dk, why: "You took the difference itself. But a larger difference makes them part sooner, so it must stand below.", mistake: "wrong-way", work: [`${num(k2)} − ${k1} = ${num(dk)}`] },
          { value: TAU / dk, why: `After that way they have parted by a full turn${opposite ? ", so they point the same way again" : ". One radian is much less than a turn"}.`, mistake: opposite ? "only-half" : "h-or-hbar", work: [`6.283 / ${num(dk)} = ${num(TAU / dk)}`] },
        ],
        typed: { unit: "nm", hint: "By how many radians do the two part in each nanometer?" },
        solution: [`In each nanometer the second arrow turns by ${num(k2)} − ${k1} = ${num(dk)} radians more than the first.`, opposite ? "They point opposite ways when the difference has grown to half a turn, π = 3.142 radians." : "We look for the place where the difference has grown to 1 radian.", `That takes ${opposite ? "3.142" : "1"} / ${num(dk)} = ${num(x)} nm.`],
        sense: `${opposite ? "At that place the two cancel each other." : "Up to about there the two still help each other."} The more they differ, the sooner it happens, and the shorter the lump.`,
        proof: () => { let at = 0, a = 0, b = 0; const s = 0.0002; while (b - a < turn) { at += s; a += k1 * s; b += k2 * s; } return at; },
      };
    }
    if (kind === 1) {
      const [thing, , , , sizes] = r.pick(HELD.slice(0, 5)), nm = r.chance(0.5) ? sizes[0] : r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1, 2, 4, 5]);
      if (nm > 6 || (thing === "A proton" && nm >= 1.5)) return null;
      const p = hbar / (2 * nm * 1e-9), unit = p >= 1e-25 ? 1e-25 : 1e-26, tens = Math.round(Math.log10(unit)), where = r.pick(["in a tiny space", "between two walls of atoms", "in a trap"]);
      return {
        question: `${thing} is held ${where}. The spread of its place is ${nm} nm. What is the smallest possible spread of its momentum, in units of 10${raised(tens)} kg·m/s? (ħ = 1.055 × 10⁻³⁴ J s.)`,
        right: { value: p / unit, why: `At best Δx Δp = ħ/2. So Δp = 1.055 × 10⁻³⁴ / (2 × ${mid(nm * 1e-9)}) = ${num(p)} kg·m/s.` },
        wrong: [
          { value: (2 * p) / unit, why: "You divided the whole ħ. When each spread is a typical distance from the middle, the best lump reaches half of ħ.", mistake: "h-or-hbar", work: [`1.055 × 10⁻³⁴ / (${mid(nm * 1e-9)}) = ${num(2 * p)}`] },
          { value: (TAU * p) / unit, why: "You put in h/2. The limit is ħ/2, and ħ is 6.283 times smaller than h.", mistake: "h-or-hbar", work: [`6.63 × 10⁻³⁴ / (2 × ${mid(nm * 1e-9)}) = ${num(TAU * p)}`] },
          { value: ((hbar / 2) * 1e9 * nm) / unit, why: "You multiplied by the spread in place. But more room allows a smaller spread in momentum.", mistake: "wrong-way", work: [`1.055 / 2 × ${nm} = ${num((1.055 / 2) * nm)}, and then the powers of ten`] },
        ],
        typed: { unit: `× 10${raised(tens)} kg·m/s`, hint: "The product of the two spreads is never less than ħ/2." },
        solution: ["Place and momentum are on a seesaw: Δx Δp is at least ħ/2.", `ħ/2 = 1.055 × 10⁻³⁴ / 2 = 5.275 × 10⁻³⁵ J s, and Δx = ${mid(nm * 1e-9)} m.`, `Δp = 5.275 × 10⁻³⁵ / (${mid(nm * 1e-9)}) = ${num(p)} kg·m/s.`],
        sense: `The mass was not needed. For an electron this momentum is a speed of ${num(p / electron / 1000, 2)} km/s, for a proton only ${num(p / neutron, 2)} m/s.`,
        proof: () => bellMomentum(nm * 1e-9) / unit,
      };
    }
    const v = r.pick([5, 10, 20, 50, 60, 100, 200, 500]), [wait, t] = r.pick(WAITS.slice(1, 5)), d = v * 1000 * t, [unit, per] = lengthUnit(d), shown = d / per;
    return {
      question: `A free electron has just been found at a very exact place. Because of that, its speed is now uncertain by ${v} km/s. Nothing touches it. How far is its place spread after ${wait}, in ${unit === "m" ? "meters" : unit}?`,
      right: { value: shown, why: `Each of its possible speeds carries it to another place. ${v} km/s are ${num(v * 1000)} m/s, and in ${wait} that is ${num(d)} m${unit === "m" ? "" : `, or ${num(shown)} ${unit}`}.` },
      wrong: [
        { value: shown / 1000, why: `You worked with ${v} in place of ${num(v * 1000)}. A kilometer has a thousand meters.`, mistake: "power-of-ten", work: [`${v} × ${num(t)} = ${num(v * t)} m`] },
        { value: shown / 2, why: "The half belongs to ħ/2, and that has already been used to find the spread of the speed. From here on it is speed times time.", mistake: "h-or-hbar", work: [`${num(d)} / 2 = ${num(d / 2)} m`] },
        ...(t === 1 ? [{ value: shown * 60, why: "You let it run for a minute. The question asks for one second.", mistake: "stopped-early", work: [`${num(d)} × 60 = ${num(d * 60)} m`] }] : [{ value: (v * 1000) / per, why: `That is how far it is spread after a whole second. It has only had ${wait}.`, mistake: "stopped-early", work: [`${num(v * 1000)} m in each second`] }]),
      ],
      typed: { unit, hint: "The spread in speed, times the time, is the spread in place." },
      solution: ["It may be faster or slower than the average, by about the spread of its speed.", `${v} km/s = ${num(v * 1000)} m/s.`, `In ${t === 1 ? "one second" : `${wait}, ${num(t)} s,`} that makes ${num(v * 1000)} × ${num(t)} = ${num(d)} m${unit === "m" ? "" : `, which is ${num(shown)} ${unit}`}.`],
      sense: "It is like a crowd of runners that starts from one line. What pulls it apart is not how fast they are but how different their speeds are.",
      proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += (v * 1000 * t) / 1000; return sum / per; },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [thing, m, mass, place, sizes, scale, sizeUnit, unit, per] = r.pick(HELD), size = r.pick(sizes), dx = size * scale, p = hbar / (2 * dx), v = p / m;
      return {
        question: `${thing} sits ${place}. Its place is spread over about ${size} ${sizeUnit}, and its mass is ${mass} kg. What is the smallest possible spread of its speed, in ${unit.startsWith("×") ? `units of ${unit.slice(2)}` : unit}? (ħ = 1.055 × 10⁻³⁴ J s.)`,
        right: { value: v / per, why: `Δp = ħ/(2 Δx) = ${mid(p)} kg·m/s. Divided by the mass that is ${num(v)} m/s.` },
        wrong: [
          { value: (2 * v) / per, why: "You used the whole ħ. The lowest limit for the two spreads is ħ/2.", mistake: "h-or-hbar", work: [`1.055 × 10⁻³⁴ / (${mid(dx)}) = ${mid(2 * p)}`, `divided by the mass: ${num(2 * v)} m/s`] },
          { value: (TAU * v) / per, why: "You put h in the place of ħ. That makes the spread 6.283 times too large.", mistake: "h-or-hbar", work: [`6.63 × 10⁻³⁴ / (2 × ${mid(dx)}) = ${num(TAU * p)}`, `divided by the mass: ${num(TAU * v)} m/s`] },
          { value: v / per / 1000, why: "The digits are right and three zeros are missing. Follow the powers of ten once more, step by step.", mistake: "power-of-ten", work: [`${num(v / per / 1000)} ${unit}`] },
        ],
        typed: { unit, hint: "First the spread of the momentum, ħ/(2 Δx). Then divide by the mass." },
        solution: [`Δx = ${mid(dx)} m.`, `The momentum is spread by at least ħ/(2 Δx) = 1.055 × 10⁻³⁴ / (2 × ${mid(dx)}) = ${mid(p)} kg·m/s.`, `Speed is momentum divided by mass: ${mid(p)} / (${mass}) = ${num(v)} m/s.`, ...(per === 1 ? [] : [`In the unit that is asked: ${num(v / per)} ${unit}.`])],
        sense: v > 1e6 ? "That is a large speed, thousands of kilometers in a second. In so small a space nothing can lie still." : v > 1 ? "So it can never lie still there. However cold it gets, some of this motion stays." : v > 1e-6 ? `That is ${num(v * 1000, 2)} mm in each second, about the pace of an ant. With atoms as cold as these such speeds are really measured.` : `In a whole year that adds up to ${num((v * 3.156e7) / 1e-6, 2)} thousandths of a millimeter. Nobody will ever notice it.`,
        proof: () => bellMomentum(dx) / m / per,
      };
    }
    if (kind === 1) {
      const [name, m, mass] = r.pick(FREE), nm = r.pick([0.1, 0.5, 1, 2, 5, 10, 50, 100]), [wait, t] = r.pick(WAITS), dx = nm * 1e-9, v = hbar / (2 * m * dx), d = v * t, [unit, per] = lengthUnit(d);
      if (d < 300 * dx || d > 5e7) return null;
      return {
        question: `Right now a free ${name} is known to be at one place, with a spread of only ${nm} nm. Nothing touches it. How far is its place spread at least after ${wait}, in ${unit === "m" ? "meters" : unit}? (ħ = 1.055 × 10⁻³⁴ J s, and the mass is ${mass} kg.)`,
        right: { value: d / per, why: `Its speed is spread by at least ħ/(2 m Δx) = ${mid(v)} m/s. In ${wait} that grows to ${num(d)} m.` },
        wrong: [
          { value: (2 * d) / per, why: "You used the whole ħ. For the best lump there is, the two spreads make ħ/2.", mistake: "h-or-hbar", work: [`ħ/(m Δx) = ${mid(2 * v)} m/s`, `in ${wait}: ${num(2 * d)} m`] },
          { value: dx / per, why: "That is how well its place was known at the start. A free particle does not keep that. Its speeds carry it apart.", mistake: "one-side", work: [`still ${nm} nm`] },
          { value: (hbar / (2 * m * dx * 10) * t) / per, why: `A power of ten slipped away. ${nm} nm is ${mid(dx)} m.`, mistake: "power-of-ten", work: [`Δx taken as ${mid(dx * 10)} m`, `then ${num(v / 10)} m/s, and ${num(d / 10)} m`] },
          ...(t === 1 ? [] : [{ value: v / per, why: `That is what one second would give. The question asks about ${wait}.`, mistake: "stopped-early", work: [`Δv = ${num(v)} m/s`] }]),
        ],
        typed: { unit, hint: "How uncertain is its speed, because its place is so well known? Then let that speed run." },
        solution: ["A sharp place costs a wide spread of momentum: Δp is at least ħ/(2 Δx).", `Divide by the mass: Δv = 1.055 × 10⁻³⁴ / (2 × ${mass} × ${mid(dx)}) = ${mid(v)} m/s.`, `In ${t === 1 ? "one second" : `${wait}, ${num(t)} s,`} this carries it apart by ${mid(v)} × ${num(t)} = ${num(d)} m.`, `The ${nm} nm of the start are nothing beside that.`],
        sense: `Had you been content with ${num(nm * 10)} nm at the start, it would be only a tenth of that. The sharper the start, the vaguer the end.`,
        proof: () => runners(dx, m, t) / per,
      };
    }
    const k = r.pick([2, 3, 4, 5, 8, 10]), who = r.some(PEOPLE, 2), name = r.pick(["electron", "neutron", "helium atom"]), start = r.pick([1, 2, 5]), larger = `${who[0]}'s, ${k} times wider`;
    return {
      question: `${who[0]} finds a free ${name} and knows its place to ${start} nm. ${who[1]} finds another one and knows its place only to ${start * k} nm. Both let theirs fly on, and nothing touches them. A good while later, when both places have spread far more than that, whose is spread wider?`,
      right: { text: larger, value: larger, why: `${who[0]}'s start was ${k} times sharper, so the spread of speeds is ${k} times as large. After a while only the speeds matter.` },
      wrong: [
        { text: `${who[1]}'s, ${k} times wider`, value: `${who[1]}'s, ${k} times wider`, why: "That was so at the start. But a wider start needs fewer different speeds, so it stays together longer.", mistake: "one-side", work: [`${start * k} nm / ${start} nm = ${k}`] },
        { text: `${who[0]}'s, ${k * k} times wider`, value: `${who[0]}'s, ${k * k} times wider`, why: "The spread of speed goes with 1 over the spread of place, without a square. The square comes in only with energies.", mistake: "lost-square", work: [`${k}² = ${k * k}`] },
        { text: "Both are equally wide", value: "Both are equally wide", why: "They would be if both had the same spread of speeds. But the sharper start costs a wider spread.", mistake: "one-side" },
      ],
      solution: [`At the start ${who[0]}'s place is ${k} times sharper.`, `Δv is at least ħ/(2 m Δx), so ${who[0]}'s spread of speeds is ${k} times as large.`, "Later the places are spread by about Δv times the time, for both the same time.", `So ${who[0]}'s is now ${k} times wider.`],
      sense: "In the graph “Let it run” you can see one overtake the other. The narrow one always wins in the end.",
      proof: () => { const ratio = runners(start * 1e-9, electron, 1) / runners(start * k * 1e-9, electron, 1); return ratio > 1 ? `${who[0]}'s, ${Math.round(ratio)} times wider` : `${who[1]}'s, ${Math.round(1 / ratio)} times wider`; },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [name, m, mass, times] = r.pick([["rubidium atom", 1.44e-25, "1.44 × 10⁻²⁵", [0.05, 0.1, 0.2, 0.5]], ["cesium atom", 2.21e-25, "2.21 × 10⁻²⁵", [0.1, 0.2, 0.5, 1]], ["neutron", neutron, "1.67 × 10⁻²⁷", [0.001, 0.002, 0.005, 0.01]], ["helium atom", 6.65e-27, "6.65 × 10⁻²⁷", [0.001, 0.002, 0.004, 0.01]], ["electron", electron, "9.11 × 10⁻³¹", [1e-9, 2e-9, 5e-9, 1e-8]]] as const), t = r.pick(times);
    const square = (hbar * t) / (2 * m), w = Math.sqrt(square), end = r.chance(0.35), right = (end ? Math.SQRT2 : 1) * w;
    const total = (s: number) => Math.hypot(s, (hbar * t) / (2 * m * s));
    return {
      question: `You let ${an(name)} fly freely and want to know as well as possible where it is ${many(t, "second")} later. You may choose how sharp its place is at the start. The spread at the end is √(Δx² + (Δv t)²), with Δv = ħ/(2 m Δx). ${end ? "How small can the spread at the end be" : "Which Δx at the start is the best choice"}, in thousandths of a millimeter? (ħ = 1.055 × 10⁻³⁴ J s, m = ${mass} kg.)`,
      right: { value: right / 1e-6, why: `The end is best when both parts are equal: Δx = ħ t/(2 m Δx). So Δx = √(ħ t/2m) = ${num(w)} m${end ? `, and the spread at the end is √2 times that, ${num(right)} m` : ""}.` },
      wrong: [
        { value: (end ? w : Math.SQRT2 * w) / 1e-6, why: end ? "That is the best spread at the start. By the end the speeds have added just as much to it." : "The 2 in ħ/(2 m Δx) got lost on the way. With it the place comes out smaller.", mistake: end ? "one-side" : "h-or-hbar", work: [`√(ħ t/${end ? "2" : ""}m) = ${num(end ? w : Math.SQRT2 * w)} m`] },
        { value: square / 1e-12, why: "That is Δx², in square units. The root is still missing.", mistake: "lost-square", work: [`ħ t/(2 m) = ${num(square)} m²`] },
        ...(end ? [{ value: (2 * w) / 1e-6, why: "You added the two parts plainly. They are independent of each other, so they add as squares under the root.", mistake: "lost-square", work: [`${num(w)} + ${num(w)} = ${num(2 * w)} m`] }] : [{ value: (Math.sqrt(TAU) * w) / 1e-6, why: "You used h. In the spreads it is ħ, which is 6.283 times smaller.", mistake: "h-or-hbar", work: [`√(h t/2m) = ${num(Math.sqrt(TAU) * w)} m`] }]),
      ],
      typed: { unit: "thousandths of a mm", hint: "Too sharp a start gives wild speeds, too wide a start is wide already. In between both parts are equal." },
      solution: ["Two things make the end vague: the spread at the start, and what the speeds add to it.", `Their product, Δx × Δv t = ħ t/2m = ${mid(square)} m², does not depend on Δx. Make one smaller, and the other grows.`, "With a fixed product, the sum of two squares is lowest when both are equal. (Try it with 4 × 4, 2 × 8 and 1 × 16.)", `So Δx² = ${mid(square)} m², and Δx = ${mid(w)} m.`, end ? `Both parts are now that large: √2 × ${mid(w)} = ${num(right)} m, which is ${num(right / 1e-6)} thousandths of a millimeter.` : `That is ${num(w / 1e-6)} thousandths of a millimeter.`],
      sense: `Start ten times sharper, and at the end it is spread about ${num(total(w / 10) / total(w), 2)} times wider than at best. Nature punishes greed.`,
      proof: () => { const best = lowest(total, w / 50, w * 30); return (end ? total(best) : best) / 1e-6; },
    };
  }
  if (kind === 1) {
    const [thing, m, mass, spots] = r.pick([["A speck of dust", 1e-9, "10⁻⁹", [0.1, 1, 10]], ["A pollen grain", 2e-11, "2 × 10⁻¹¹", [0.1, 0.5, 1]], ["A tiny drop of fog", 5e-13, "5 × 10⁻¹³", [0.1, 0.2, 0.5]], ["A bacterium", 1e-15, "10⁻¹⁵", [0.1, 0.2, 0.5, 1]], ["A large virus", 1e-17, "10⁻¹⁷", [0.1, 0.2, 0.5]]] as const), micro = r.pick(spots), far = r.pick([1, 10, 100].filter((f) => f >= 5 * micro));
    const v = hbar / (2 * m * micro * 1e-6), seconds = (far * 1e-6) / v, long = seconds > 6e7, short = seconds < 2e5, [unit, per] = long ? ["years", 3.156e7] : short ? ["hours", 3600] : ["days", 86400], energy = hbar ** 2 / (8 * m * (micro * 1e-6) ** 2);
    if (seconds < 7200) return null;
    return {
      question: `${thing} of ${mass} kg floats in empty space. Its place is known to ${micros(micro, "millimeter")}. How long does it take until its place is spread over ${micros(far, "millimeter")}, only because of the uncertainty principle? Answer in ${unit}. (ħ = 1.055 × 10⁻³⁴ J s${long ? ", and a year has 3.156 × 10⁷ s" : ""}.)`,
      right: { value: seconds / per, why: `Its speed is spread by ħ/(2 m Δx) = ${mid(v)} m/s. For ${mid(far * 1e-6)} m it needs ${mid(seconds)} s, and that is ${num(seconds / per)} ${unit}.` },
      wrong: [
        { value: seconds / per / 2, why: "You used the whole ħ, and so twice the spread of speed. The best lump has ħ/2.", mistake: "h-or-hbar", work: [`Δv = ${mid(2 * v)} m/s`, `${mid(far * 1e-6)} / (${mid(2 * v)}) = ${mid(seconds / 2)} s`] },
        { value: seconds, why: `That is in seconds. The question asks for ${unit}.`, mistake: "stopped-early", work: [`${mid(far * 1e-6)} / (${mid(v)}) = ${num(seconds)} s`] },
        { value: seconds / per / TAU, why: "You used h in the place of ħ. That makes the speeds 6.283 times too large and the time too short.", mistake: "h-or-hbar", work: [`Δv = ${mid(TAU * v)} m/s`] },
      ],
      typed: { unit, hint: "Find the spread of its speed first. Then ask how long that speed needs for the distance." },
      solution: [`Δx = ${mid(micro * 1e-6)} m. So Δv = 1.055 × 10⁻³⁴ / (2 × ${mass} × ${mid(micro * 1e-6)}) = ${mid(v)} m/s.`, `Compared with the end the start is small, so the spread is about Δv times the time.`, `Time = ${mid(far * 1e-6)} / (${mid(v)}) = ${mid(seconds)} s.`, `Divide by ${long ? "3.156 × 10⁷" : num(per)} s in ${long ? "a year" : short ? "an hour" : "a day"}: ${num(seconds / per)} ${unit}.`],
      sense: long ? "So for things that we can see or touch the principle holds as well, and nobody will ever notice." : "Long before that, a single molecule of air or a ray of light would have pushed it farther. That is why nobody notices.",
      proof: () => { const speed = Math.sqrt((2 * energy) / m); return solve((q) => speed * q * per - far * 1e-6, 0, (1000 * seconds) / per); },
    };
  }
  const [a, b] = r.pick([[0.5, 1.5], [0.5, 2], [0.5, 2.5], [0.5, 3], [0.6, 1], [0.6, 1.5], [0.6, 2], [0.6, 2.5], [0.8, 1.5], [0.8, 2], [0.8, 2.5], [0.8, 3], [1, 1.5], [1, 2], [1, 2.5], [1, 3], [1.2, 2], [1.2, 2.5], [1.5, 2]] as const), t = 2 * a * b, who = r.some(PEOPLE, 2);
  const wide = (w: number, s: number) => Math.hypot(w, s / (2 * w));
  return {
    question: `In the units of the graph “Let it run” the spread of speed is 1/(2w), where w is the width at the start. The width later is √(w² + (t/2w)²). ${who[0]} starts a packet with w = ${a}, and ${who[1]} one with w = ${b}. At what time t are the two equally wide?`,
    right: { value: t, why: `Set the squares equal: ${a}² + (t/${num(2 * a)})² = ${b}² + (t/${num(2 * b)})². It works out at t = 2 × ${a} × ${b} = ${num(t)}.` },
    wrong: [
      { value: t / 2, why: `That is ${a} × ${b}. The 2 from the spread of speed, 1/(2w), is missing.`, mistake: "h-or-hbar", work: [`${a} × ${b} = ${num(t / 2)}`] },
      { value: 2 * a * a, why: `At that time ${who[0]}'s packet has as much from its speeds as from its start. The other packet has to come in as well.`, mistake: "one-side", work: [`2 × ${a}² = ${num(2 * a * a)}`] },
      { value: 2 * a * Math.sqrt(b * b - a * a), why: `You let only ${who[0]}'s packet grow until it is ${b} wide. But the wide one grows too, only more slowly.`, mistake: "one-side", work: [`${a}² + (t/${num(2 * a)})² = ${b}²`, `t = ${num(2 * a * Math.sqrt(b * b - a * a))}`] },
    ],
    typed: { unit: "units of time", hint: "Set the squares of the two widths equal, and collect what has t² in it on one side." },
    solution: [`Equal widths mean equal squares: ${a}² + (t/${num(2 * a)})² = ${b}² + (t/${num(2 * b)})².`, `Collect: t² × (1/${num(round(4 * a * a, 5))} − 1/${num(round(4 * b * b, 5))}) = ${num(b * b)} − ${num(a * a)} = ${num(round(b * b - a * a, 5))}.`, `The bracket is ${mid(1 / (4 * a * a) - 1 / (4 * b * b))}, so t² = ${mid(t * t)}.`, `t = ${num(t)}. In letters: t = 2 × ${a} × ${b}, twice the product of the two widths.`],
    sense: `Both are ${num(wide(a, t))} wide then. Before that time ${who[1]}'s is wider, and after it ${who[0]}'s. You can check it in the graph.`,
    proof: () => solve((s) => wide(a, s) - wide(b, s), 0.01, 60),
  };
};

// ---------- The fan behind a slit ----------

const COLORS = [["violet", 405], ["blue", 450], ["green", 532], ["yellow", 589], ["red", 650]] as const;

const oneSlit = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    if (r.chance(0.5)) {
      const n = r.pick([20, 25, 40, 50, 80, 100, 200, 400]), L = r.pick([1, 1.5, 2, 3, 4, 5, 8]), x = (100 * L) / n, what = r.pick(["A beam of light", "A beam of electrons", "A beam of slow neutrons", "A beam of helium atoms"]);
      return {
        question: `${what} goes straight at a slit that is ${n} wavelengths wide. A screen stands ${L === 1 ? "1 meter" : `${L} meters`} behind it. How far from the middle of the bright band is the first place where nothing arrives, in cm?`,
        right: { value: x, why: `The first dark direction is at θ = λ/w = 1/${n} = ${num(1 / n)}. On a screen at ${L} m that is ${num(1 / n)} × ${num(L * 100)} cm = ${num(x)} cm.` },
        wrong: [
          { value: 2 * x, why: "That is the whole width of the bright band, from the dark place on the left to the one on the right. The question counts from the middle.", mistake: "only-half", work: [`2 × ${num(x)} = ${num(2 * x)} cm`] },
          { value: n / L, why: "That would grow with the width of the slit. But a wider slit makes a smaller fan.", mistake: "wrong-way", work: [`${n} / ${L} = ${num(n / L)}`] },
          { value: x / 100, why: "That is in meters. The question asks for centimeters.", mistake: "power-of-ten", work: [`${num(1 / n)} × ${L} = ${num(L / n)}`] },
        ],
        typed: { unit: "cm", hint: "The angle, in radians, is one wavelength divided by the width of the slit. Then multiply by the distance." },
        solution: [`The slit is ${n} wavelengths wide, so λ/w = 1/${n} = ${num(1 / n)}. That is the angle to the first dark direction, in radians.`, `A small angle times the distance is the way to the side: ${num(1 / n)} × ${L} m = ${num(L / n)} m.`, `That is ${num(x)} cm.`],
        sense: `${num(1 / n)} radians are ${num(57.3 / n, 2)} degrees. ${n >= 100 ? "So the beam hardly spreads. That is why light seems to go in straight lines." : "So most of the beam still goes nearly straight on."}`,
        proof: () => 100 * L * firstDark(1, n),
      };
    }
    const x = r.pick([2, 3, 4, 5, 6, 8, 12, 15]), k = r.pick([2, 3, 4, 5]), kind = r.int(0, 3);
    const [change, factor, reason] = ([
      [`the slit is made ${k} times narrower`, k, `θ is λ/w. With a slit ${k} times narrower it is ${k} times larger`],
      [`the slit is made ${k} times wider`, 1 / k, `θ is λ/w. With a slit ${k} times wider it is ${k} times smaller`],
      [`the particles are made ${k} times as fast`, 1 / k, `${k} times the speed is ${k} times the momentum, so the wave is ${k} times shorter, and so is the angle λ/w`],
      [`the screen is moved ${k} times as far away`, k, `The angle stays as it is, and the way to the side grows with the distance`],
    ] as const)[kind], right = x * factor, what = r.pick(["electrons", "neutrons", "helium atoms"]);
    return {
      question: `A beam of ${what} goes through a narrow slit. On a screen far behind it, the first dark place is ${x} mm from the middle of the bright band. Now ${change}, and nothing else changes. How far from the middle is the first dark place now, in mm?`,
      right: { value: right, why: `${reason}. So ${x} mm become ${num(right)} mm.` },
      wrong: [
        { value: x / factor, why: `The factor ${k} is right, but it goes the other way here. ${reason}.`, mistake: kind < 2 ? "narrower-is-sharper" : "wrong-way", work: [`${x} ${factor > 1 ? "/" : "×"} ${k} = ${num(x / factor)}`] },
        { value: x * factor * factor, why: `You used the factor twice. In θ = λ/w nothing is squared.`, mistake: "lost-square", work: [`${k} × ${k} = ${k * k}`, `${x} ${factor > 1 ? "×" : "/"} ${k * k} = ${num(x * factor * factor)}`] },
        { value: right * 2, why: "That is the whole width of the bright band, counted from dark to dark. The question counts from the middle.", mistake: "only-half", work: [`2 × ${num(right)} = ${num(2 * right)}`] },
      ],
      typed: { unit: "mm", hint: "The way to the side is λ/w times the distance. Which of the three changes, and which way?" },
      solution: ["The first dark place lies at the angle λ/w, and to the side by λ/w times the distance.", `${reason}.`, `${x} mm ${factor > 1 ? "×" : "/"} ${k} = ${num(right)} mm.`],
      sense: ["A narrower slit gives a wider fan. It feels wrong, and it is the heart of this lesson.", "A wider slit lets the beam go straighter.", "Faster particles have shorter waves, so they behave more like bullets.", "A fan gets wider the farther you go, like the light of a flashlight."][kind],
      proof: () => { const w = kind === 0 ? 100 / k : kind === 1 ? 100 * k : 100, wave = kind === 2 ? 1 / k : 1, far = kind === 3 ? k : 1; return (x * far * firstDark(wave, w)) / firstDark(1, 100); },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2), [color, wave] = r.pick(COLORS), w = r.pick([0.05, 0.08, 0.1, 0.15, 0.2, 0.25, 0.4]), L = r.pick([1, 1.5, 2, 3, 4, 5]), x = (wave * 1e-6 * L * 1000) / w;
    if (kind === 0) return {
      question: `A ${color} laser with a wavelength of ${wave} nm shines straight at a slit ${w} mm wide. A wall stands ${L} m behind it. How far from the middle is the first dark line, in mm?`,
      right: { value: x, why: `The angle is λ/w = ${num(wave * 1e-6)} mm / ${w} mm = ${mid((wave * 1e-6) / w)}. Times ${num(L * 1000)} mm that is ${num(x)} mm.` },
      wrong: [
        { value: 2 * x, why: "That is the width of the whole bright band, from the dark line on the left to the one on the right. From the middle it is half of it.", mistake: "only-half", work: [`2 × ${mid(x)} = ${num(round(2 * x, 3))} mm`] },
        { value: x / 10, why: `${wave} nm are ${num(wave * 1e-6)} mm. One zero too many came in there.`, mistake: "power-of-ten", work: [`${wave} nm taken as ${num(wave * 1e-7)} mm`] },
        { value: (wave * 1e-6) / w, why: "That is the angle, in radians. The question asks how far to the side that is on the wall.", mistake: "stopped-early", work: [`${num(wave * 1e-6)} / ${w} = ${num((wave * 1e-6) / w)}`] },
      ],
      typed: { unit: "mm", hint: "Put the wavelength and the slit into the same unit. Their ratio is the angle. Then use the distance." },
      solution: [`Put all lengths into mm: λ = ${num(wave * 1e-6)} mm, w = ${w} mm, and the wall is ${num(L * 1000)} mm away.`, `The first dark direction is at λ/w = ${mid((wave * 1e-6) / w)} radians.`, `On the wall that is ${mid((wave * 1e-6) / w)} × ${num(L * 1000)} mm = ${num(x)} mm to the side.`],
      sense: `The slit itself is only ${w} mm wide, and the band behind it is ${num(2 * x)} mm. So the light has spread a great deal.`,
      proof: () => 1000 * L * firstDark(wave * 1e-6, w),
    };
    if (kind === 1) {
      const [thing, sizes] = r.pick([["a hair", [0.05, 0.06, 0.07, 0.08, 0.1]], ["a fiber of wool", [0.02, 0.025, 0.03]], ["a thread of spider silk", [0.004, 0.005, 0.006]], ["a fine copper wire", [0.05, 0.1, 0.15, 0.2]]] as const), size = r.pick(sizes), from = round((2 * wave * 1e-6 * L * 1000) / size, 3), found = (2 * wave * 1e-6 * L * 1000) / from;
      return {
        question: `You hold ${thing} into the beam of a ${color} laser, ${wave} nm. On a wall ${L} m behind it, the first dark spot on the left and the first on the right are ${num(from)} mm apart. The dark spots are the same as for a slit of that width. How thick is it, in thousandths of a mm?`,
        right: { value: found * 1000, why: `From the middle to one dark spot it is ${num(from / 2)} mm, so the angle is ${fine(from / 2 / (L * 1000))}. The width is λ divided by that, ${num(round(found, 3))} mm.` },
        wrong: [
          { value: found * 500, why: `You used the full ${num(from)} mm. The angle λ/w goes from the middle to one dark spot, and that is half of it.`, mistake: "only-half", work: [`${num(from)} / ${num(L * 1000)} = ${fine(from / (L * 1000))}`, `${num(wave * 1e-6)} / ${fine(from / (L * 1000))} = ${num(round(found / 2, 3))} mm`] },
          { value: from / 2 / (L * 1000) / (wave * 1e-6), why: "The fraction stands on its head. Then a thicker thread would spread the dark spots farther, and it is the other way around.", mistake: "wrong-way", work: [`${mid(from / 2 / (L * 1000))} / ${under(wave * 1e-6)} = ${num(from / 2 / (L * 1000) / (wave * 1e-6))}`] },
          { value: found * 100, why: "A power of ten got lost when the nanometers became millimeters. A nanometer is a millionth of a millimeter.", mistake: "power-of-ten", work: [`${num(found / 10)} mm`] },
        ],
        typed: { unit: "thousandths of a mm", hint: "The angle to one dark spot is half their distance, divided by the distance of the wall. And that angle is λ/w." },
        solution: [`From the middle to one dark spot it is ${num(from)} / 2 = ${num(from / 2)} mm.`, `The angle is ${num(from / 2)} / ${num(L * 1000)} = ${fine(from / 2 / (L * 1000))} radians.`, `θ = λ/w, so w = λ/θ = ${num(wave * 1e-6)} mm / ${fine(from / 2 / (L * 1000))} = ${num(round(found, 3))} mm.`, `That is ${num(round(found * 1000, 3))} thousandths of a millimeter.`],
        sense: "You can do this at home with a laser pointer and one of your own hairs, as long as nobody looks into the beam. A hair is 50 to 100 thousandths of a millimeter thick.",
        proof: () => 1000 * solve((q) => firstDark(wave * 1e-6, q) * L * 2000 - from, found / 3, found * 3),
      };
    }
    const far = r.pick([1, 2, 4, 5, 10]), slit = r.pick([0.2, 0.3, 0.5, 0.8, 1, 2, 3, 4, 5, 8]), half = slit / 2, fan = (s: number) => (2 * wave * 1e-6 * far * 1000) / s, before = slit + fan(slit), after = half + fan(half), ratio = after / before;
    if (Math.abs(ratio - 1) < 0.12) return null;
    const choices = ["It gets wider", "It gets narrower", "It stays the same"] as const, right = ratio > 1 ? choices[0] : choices[1], other = ratio > 1 ? choices[1] : choices[0];
    return {
      question: `${capital(color)} light of ${wave} nm goes through a slit ${slit} mm wide and makes a bright spot on a wall ${far} m away. The spot is about as wide as the slit plus the fan on both sides, w + 2 λ L/w. Now you make the slit half as wide. What happens to the spot?`,
      right: { text: right, value: right, why: `Before, it was ${num(slit)} + ${num(fan(slit))} = ${num(before)} mm wide. Afterwards it is ${num(half)} + ${num(fan(half))} = ${num(after)} mm.` },
      wrong: [
        ratio > 1
          ? { text: other, value: other, why: "The part from the slit does get narrower. But the fan becomes twice as wide, and here the fan gains more than the slit loses.", mistake: "narrower-is-sharper", work: [`${num(slit)} mm becomes ${num(half)} mm`] }
          : { text: other, value: other, why: "The fan does become twice as wide. But for so wide a slit the fan is small, and it gains less than the slit loses.", mistake: "one-side", work: [`${num(fan(slit))} mm becomes ${num(fan(half))} mm`] },
        { text: choices[2], value: choices[2], why: "Both parts change by a factor of 2, but they are not equally large, so the changes do not cancel.", mistake: "one-side" },
      ],
      solution: [`The wavelength is ${num(wave * 1e-6)} mm and the wall is ${num(far * 1000)} mm away.`, `With w = ${num(slit)} mm: the fan adds 2 × ${num(wave * 1e-6)} × ${num(far * 1000)} / ${num(slit)} = ${num(fan(slit))} mm. In all ${num(before)} mm.`, `With w = ${num(half)} mm the fan adds twice as much, ${num(fan(half))} mm. In all ${num(after)} mm.`, `So the spot goes from ${num(before)} to ${num(after)} mm.`],
      sense: `The turning point is where slit and fan are equal, here at a slit of ${num(Math.sqrt(2 * wave * 1e-6 * far * 1000))} mm. Below that, every squeeze makes the spot wider.`,
      proof: () => { const spot = (s: number) => s + 2000 * far * firstDark(wave * 1e-6, s); return spot(half) > spot(slit) ? choices[0] : choices[1]; },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [name, m, mass, speeds, slits, lengths] = r.pick([
      ["electrons", electron, "9.11 × 10⁻³¹", [2e6, 5e6, 8e6, 1e7, 2e7], [0.2, 0.3, 0.5, 1], [0.5, 1, 2]],
      ["very slow neutrons", neutron, "1.67 × 10⁻²⁷", [150, 200, 250, 400], [20, 30, 50, 100], [2, 5, 10]],
      ["helium atoms", 6.65e-27, "6.65 × 10⁻²⁷", [300, 500, 1000, 1500], [0.5, 1, 2], [0.5, 1, 2]],
      ["molecules of 60 carbon atoms", 1.2e-24, "1.2 × 10⁻²⁴", [100, 150, 200], [0.05, 0.1], [1, 1.25, 2]],
    ] as const), v = r.pick(speeds), w = r.pick(slits), L = r.pick(lengths), p = m * v, wave = h / p, x = (wave * L) / (w * 1e-6);
    return {
      question: `A beam of ${name} flies at ${num(v)} m/s through a slit ${micros(w)} wide. The mass of each is ${mass} kg. On a screen ${L} m behind the slit, how far from the middle is the first place where none arrive, in thousandths of a mm? (h = 6.63 × 10⁻³⁴ J s.)`,
      right: { value: x / 1e-6, why: `λ = h/(m v) = ${mid(wave)} m, the angle is λ/w = ${mid(wave / (w * 1e-6))}, and times ${L} m that is ${num(x)} m.` },
      wrong: [
        { value: x / 1e-6 / TAU, why: "You used ħ to find the wavelength. A whole wave is a full turn, so h belongs there.", mistake: "h-or-hbar", work: [`1.055 × 10⁻³⁴ / (${mid(p)}) = ${num(wave / TAU)} m`, `then to the side ${num(x / TAU)} m`] },
        { value: (2 * x) / 1e-6, why: "That is the whole band, from one dark place to the other. From the middle it is half as far.", mistake: "only-half", work: [`2 × ${mid(x)} = ${num(round(2 * x, 3))} m`] },
        { value: x / 1e-6 / 1000, why: "The digits are right. A thousandth of a millimeter is 10⁻⁶ m, and three zeros got lost.", mistake: "power-of-ten", work: [`${num(x)} m taken as ${num(x / 1e-3)} thousandths of a mm`] },
      ],
      typed: { unit: "thousandths of a mm", hint: "Three steps: from the speed to the wave, from the wave to the angle, from the angle to the place." },
      solution: [`First the wave. p = ${mass} × ${num(v)} = ${mid(p)} kg·m/s, so λ = 6.63 × 10⁻³⁴ / (${mid(p)}) = ${mid(wave)} m.`, `Then the angle. The slit is ${mid(w * 1e-6)} m wide, so θ = λ/w = ${mid(wave / (w * 1e-6))} radians.`, `Last the place on the screen: ${mid(wave / (w * 1e-6))} × ${L} m = ${num(x)} m.`, `That is ${num(x / 1e-6)} thousandths of a millimeter.`],
      sense: name.startsWith("mol") ? "This has really been done, with football-shaped molecules of carbon, in Vienna in 1999. Even they fan out like waves." : `The slit is ${num((w * 1e-6) / wave, 2)} wavelengths wide, so the angle is small, as we assumed.`,
      proof: () => (L * firstDark(waveByCrests(m, v), w * 1e-6)) / 1e-6,
    };
  }
  if (kind === 1) {
    const [story, goal, wave, waveText, lengths, unit, per] = r.pick([
      ...COLORS.map(([color, nm]) => [`You shine ${color} laser light of ${nm} nm through a slit`, "the wall", nm * 1e-9, `${num(nm * 1e-6)} mm`, [1, 2, 5, 10, 20], "mm", 1e-3] as const),
      ["You build a camera without a lens, with only a small opening in the front, and point it at a distant street lamp. Take 550 nm for the waves", "the film", 550e-9, "0.00055 mm", [0.1, 0.15, 0.2, 0.3], "mm", 1e-3],
      ["A radar station sends waves of 3 cm through an opening", "the target", 0.03, "0.03 m", [200, 500, 1000, 3000], "m", 1],
    ] as const), L = r.pick(lengths), w = Math.sqrt(2 * wave * L), both = r.chance(0.3), right = both ? 2 * w : w, D = L / per, l = wave / per;
    return {
      question: `${story}. From the opening to ${goal} it is ${num(L)} m. The spot there is about as wide as the opening plus the fan on both sides, w + 2 λ L/w. ${both ? "How wide is the smallest spot that you can get that way" : "Which width w gives the smallest spot"}, in ${unit === "m" ? "meters" : unit}?`,
      right: { value: right / per, why: `The spot is smallest when both parts are equal: w = 2 λ L/w, so w = √(2 λ L) = ${num(w / per)} ${unit}.${both ? ` Then the spot is twice that, ${num(right / per)} ${unit}.` : ""}` },
      wrong: [
        both
          ? { value: w / per, why: "That is the best width of the opening. The fan adds just as much again.", mistake: "one-side", work: [`√(2 × ${waveText} × ${num(D)} ${unit}) = ${num(w / per)} ${unit}`] }
          : { value: (2 * w) / per, why: "That is the width of the spot, the opening and the fan together. The question asks for the opening.", mistake: "stopped-early", work: [`${num(w / per)} + ${num(w / per)} = ${num((2 * w) / per)}`] },
        { value: (both ? 2 : 1) * Math.sqrt(l * D), why: "You counted the fan on one side only. It spreads to the left and to the right.", mistake: "only-half", work: [`√(λ L) = ${num(Math.sqrt(l * D))}`, ...(both ? [`twice that is ${num(2 * Math.sqrt(l * D))}`] : [])] },
        { value: 2 * l * D, why: "That is w², in square units. The root is still missing.", mistake: "lost-square", work: [`2 × ${num(l)} × ${num(D)} = ${num(2 * l * D)}`] },
      ],
      typed: { unit, hint: "One part grows with w, the other shrinks. Where is their sum lowest? Think of a small change of w that changes nothing." },
      solution: [`Two parts: w itself, and the fan 2 λ L/w. A wide opening makes the first large, a narrow one the second.`, "Make w a little larger, by dw. The first part grows by dw, and the second shrinks by 2 λ L/w² times dw.", "At the lowest point these are equal: 2 λ L/w² = 1, so w² = 2 λ L.", `With λ = ${num(l)} ${unit} and L = ${num(D)} ${unit}: w² = ${mid(2 * l * D)}, and w = ${num(w / per)} ${unit}.`, both ? `Both parts are now ${num(w / per)} ${unit}, so the spot is ${num(right / per)} ${unit} wide.` : `The spot is then ${num((2 * w) / per)} ${unit} wide, half from the opening and half from the fan.`],
      sense: unit === "m" ? "That is why a radar that must aim well needs a large dish." : goal === "the film" ? "Builders of pinhole cameras really use holes of about this size. Smaller ones make the picture blurred again." : "Any other slit, narrower or wider, makes a larger spot there. That is the first question of this lesson, with numbers.",
      proof: () => { const spot = (s: number) => s + (2 * l * D) / s, best = lowest(spot, w / per / 40, (w / per) * 40); return both ? spot(best) : best; },
    };
  }
  const [lamp, one, two] = r.pick([["A lamp with ordinary and heavy hydrogen sends out two red lines", 656.1, 656.28], ["A mercury lamp sends out two yellow lines", 577, 579.1], ["A sodium lamp sends out two yellow lines", 589, 589.6], ["A potassium flame sends out two deep red lines", 766.5, 769.9], ["A zinc lamp sends out two blue lines", 472.2, 481.1]] as const), order = r.pick([1, 2, 3]), middle = (one + two) / 2, part = middle / round(two - one, 4), lines = Math.round(part / order), train = part * middle * 1e-6, length = r.chance(0.5), sayPart = num(part, 4);
  if (lines < 30) return null;
  return {
    question: length
      ? `${lamp}, at ${one} and ${two} nm. A grating is to show them as two, by comparing each wave with itself. About how long must the wave trains be at least, in mm? Take ${num(middle, 5)} nm for the wavelength.`
      : `${lamp}, at ${one} and ${two} nm. You look at the beam in which each line of a grating runs ${many(order, "wavelength")} behind its neighbor. About how many lines must the grating have, so that you can tell the two apart?`,
    right: { value: length ? train : lines, why: `They differ by one part in ${num(middle, 5)} / ${num(two - one)} = ${sayPart}. ${length ? `So the train must be ${sayPart} waves long: ${num(train)} mm.` : `So the last line must run ${sayPart} waves behind the first, and that takes ${num(lines)} lines.`}` },
    wrong: length
      ? [
        { value: part, why: `${sayPart} is the number of waves. The question asks how long they are together.`, mistake: "stopped-early", work: [`${num(middle, 5)} / ${num(two - one)} = ${sayPart}`] },
        { value: middle / part, why: "You divided by the number of waves. But the train is made of all of them, one after the other.", mistake: "wrong-way", work: [`${num(middle, 5)} / ${sayPart} = ${num(middle / part)}`] },
        { value: train / 2, why: "Half as long is not enough. Then the arrows go only half around, and they do not cancel yet.", mistake: "only-half", work: [`${mid(train)} / 2 = ${num(train / 2)}`] },
      ]
      : [
        { value: order === 1 ? part / 2 : part, why: order === 1 ? "With half as many the last line is half a wave ahead or behind. Only a full wave makes the arrows close into a ring." : `That is how many wavelengths the last line must run behind the first. Each line gives ${order} of them, so fewer lines are enough.`, mistake: order === 1 ? "only-half" : "one-side", work: [order === 1 ? `${sayPart} / 2 = ${num(part / 2)}` : `${num(middle, 5)} / ${num(two - one)} = ${sayPart}`] },
        { value: order === 1 ? part * 2 : part * order, why: order === 1 ? "Twice as many would work as well, but it is not needed. One full wave of difference is enough." : `You multiplied by ${order}. But the farther each line runs behind, the fewer lines are needed.`, mistake: order === 1 ? "only-half" : "wrong-way", work: [`${sayPart} × ${order === 1 ? 2 : order} = ${num(order === 1 ? part * 2 : part * order)}`] },
      ],
    typed: { unit: length ? "mm" : "lines", hint: "By one part in how many do the two wavelengths differ? So many waves have to be compared." },
    solution: [`The two differ by ${num(round(two - one, 4))} nm out of ${num(middle, 5)} nm. That is one part in ${sayPart}.`, `Along ${sayPart} waves of the one, the other gets out of step by just one wave. Then it cancels where the first one shines.`, length ? `So the grating has to compare waves that are ${sayPart} wavelengths apart, and the train must be that long.` : `Each line runs ${many(order, "wavelength")} behind its neighbor, so N lines give ${order === 1 ? "N" : `${order} N`} wavelengths.`, length ? `${sayPart} × ${num(middle * 1e-6, 5)} mm = ${num(train)} mm.` : `${order === 1 ? "So N is" : `${order} N = ${sayPart}, so N is`} about ${num(lines)}.`],
    sense: length ? "Such a train has a rather exact momentum, and somewhere along its length is the photon. More cannot be said about its place." : "A good grating has a thousand lines or more in each millimeter, so this is no problem in the laboratory.",
    // Lay the arrows of the second wave tip to tail, one for each line, until they close into a ring.
    proof: () => { const slip = (TAU * order * round(two - one, 4)) / middle; let n = 0, turned = 0; while (turned < TAU) { turned += slip; n++; } return length ? n * order * middle * 1e-6 : turned > 0 ? (n * TAU) / turned : 0; },
  };
};

// ---------- Layers that answer together ----------

/** Real crystals: the distance of some of their layers in nanometers. */
const CRYSTALS = [["rock salt", 0.282], ["silicon", 0.314], ["graphite", 0.335], ["ice", 0.39], ["quartz", 0.334], ["calcite", 0.304], ["lithium fluoride", 0.201], ["copper", 0.209], ["iron", 0.203], ["diamond", 0.206], ["lead", 0.286], ["gold", 0.236]] as const;
/** In silicon and diamond every second beam of these layers is missing: another sheet of atoms between them cancels it. */
const PLAIN = CRYSTALS.filter(([name]) => name !== "silicon" && name !== "diamond");
const RAYS = [["X-rays", 0.154], ["X-rays", 0.071], ["X-rays", 0.12], ["neutrons", 0.18], ["neutrons", 0.1], ["electrons", 0.12], ["electrons", 0.167]] as const;
const degrees = (s: number) => round((Math.asin(s) * 180) / Math.PI, 3);

const layers = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const steps = r.pick([0.25, 0.3, 0.35, 0.4]), shell = r.pick([150, 160, 180, 200, 210]), longest = r.chance(0.5);
      const [story, d, unit] = r.pick([...CRYSTALS.map(([name, size]) => [`X-rays fall straight down on a crystal of ${name}, whose layers are ${size} nm apart`, size as number, "nm"] as const), [`Someone claps in front of a long flight of stone steps, each ${steps} m deep, and the sound comes straight at them`, steps, "m"], [`Light falls straight on the shell of a beetle, whose thin layers are ${shell} nm apart`, shell, "nm"]] as const), one = unit === "m" ? "step" : "layer";
      return {
        question: `${story}. ${longest ? `What is the longest wave for which the echoes from all the ${one}s agree, in ${unit === "m" ? "meters" : unit}?` : `How much farther does the wave from the second ${one} have to go than the wave from the first, in ${unit === "m" ? "meters" : unit}?`}`,
        right: { value: 2 * d, why: `The wave has to go on to the next ${one} and back again: 2 × ${d} = ${num(2 * d)} ${unit}.${longest ? " All agree when that is one whole wave, so the longest wave is just as long." : ""}` },
        wrong: [
          { value: d, why: "That is the way there. The wave also has to come back.", mistake: "only-half", work: [`${longest ? "λ = " : ""}${d} ${unit}`] },
          { value: d / 2, why: longest ? "The rule is 2 d = λ. You divided by 2 where you have to multiply." : "The extra way is twice the distance, not half of it.", mistake: "wrong-way", work: [`${d} / 2 = ${num(d / 2)}`] },
          { value: 4 * d, why: longest ? "A wave of that length comes back half a wave late, and then two neighbors cancel each other." : "You counted the way there and back twice. The wave goes there once and back once.", mistake: "only-half", work: [`4 × ${d} = ${num(4 * d)}`] },
        ],
        typed: { unit, hint: `Follow the wave with your finger: to the next ${one}, and back again.` },
        solution: ["Compare two neighbors. Up to the first one, both waves have the same way.", `Then the second wave goes ${d} ${unit} farther, and the same way back: 2 × ${d} = ${num(2 * d)} ${unit}.`, ...(longest ? ["They agree when this extra way is 1, 2, 3 or more whole waves. The longest wave is the one that fits just once.", `So it is ${num(2 * d)} ${unit} long.`] : [])],
        sense: unit === "m" ? `That is a tone of about ${num(343 / (2 * d), 2)} swings in a second. At some old temples with long stairs you can hear such an echo.` : story.includes("beetle") ? `That counts inside the shell. In air the same light has waves about one and a half times as long${longest ? `, near ${num(3 * d, 2)} nm` : ""}. So a beetle can shine in one color without any paint.` : "A wave longer than this can never bring all the layers into step. For such a wave the crystal is like clear glass.",
        proof: () => extraWay(d, Math.PI / 2),
      };
    }
    const [stuff, d] = r.pick(CRYSTALS), s = r.pick([0.15, 0.2, 0.25, 0.3, 0.342, 0.4, 0.5]), angle = degrees(s), wave = 2 * d * s, way = kind === 1;
    return {
      question: `The layers in a crystal of ${stuff} are ${d} nm apart. A beam meets them at an angle of ${angle}° to the layers (sin ${angle}° = ${s}). ${way ? "How much farther does the wave from the second layer go than the wave from the first, in nm?" : "This is the smallest angle with a strong beam. How long are the waves, in nm?"}`,
      right: { value: wave, why: `The extra way is 2 d sin θ = 2 × ${d} × ${s} = ${num(wave)} nm.${way ? "" : " At the first strong beam that is just one wave."}` },
      wrong: [
        { value: wave / 2, why: "That is the way down only. The wave from the deeper layer also has to come up again.", mistake: "only-half", work: [`${d} × ${s} = ${num(wave / 2)}`] },
        { value: 2 * d, why: "That would be right for a beam that comes straight down. This one comes in at a slant, and then the extra way is shorter.", mistake: "one-side", work: [`2 × ${d} = ${num(2 * d)}`] },
        { value: (2 * d) / s, why: "You divided by the sine. Then a flat beam would have the longest extra way, and in truth it has hardly any.", mistake: "wrong-way", work: [`2 × ${d} / ${s} = ${num((2 * d) / s)}`] },
      ],
      typed: { unit: "nm", hint: "The way down is d sin θ. What about the way up?" },
      solution: ["The wave from the second layer goes farther, once on the way down and once on the way up.", `Each of the two is d sin θ = ${d} × ${s} = ${mid(d * s)} nm.`, `Together that is ${num(wave)} nm.`, ...(way ? [] : ["At the first strong beam the deeper wave comes just one wavelength later. So λ is the same number."])],
      sense: `It has to be less than 2 d = ${num(2 * d)} nm, the extra way for a beam that comes straight down.`,
      proof: () => extraWay(d, Math.asin(s)),
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2), n = r.pick([1, 1, 2, 3]), [stuff, d] = r.pick(kind === 0 && n === 1 ? CRYSTALS : PLAIN), [rays, wave] = r.pick(RAYS);
    if (kind === 0) {
      const s = round((n * wave) / (2 * d), 3);
      if (s > 0.9 || s < 0.1) return null;
      const angle = degrees(s), found = (n * wave) / (2 * s), nth = ["", "first", "second", "third"][n];
      return {
        question: `${capital(rays)} with a wavelength of ${wave} nm fall on an unknown crystal. You turn it slowly, beginning with the layers along the ray. The ${nth} strong beam comes when the layers are at ${angle}° to the ray (sin ${angle}° = ${s}). How far apart are the layers, in nm?`,
        right: { value: found, why: `2 d sin θ = ${n === 1 ? "λ" : `${n} λ`}, so d = ${n === 1 ? "" : `${n} × `}${wave} / (2 × ${s}) = ${num(found)} nm.` },
        wrong: [
          { value: 2 * found, why: "The extra way is there and back, 2 d sin θ. You counted only one of the two.", mistake: "only-half", work: [`${n === 1 ? "" : `${n} × `}${wave} / ${s} = ${num(2 * found)}`] },
          ...(n > 1 ? [{ value: found / n, why: `For the ${nth} beam the extra way is ${n} waves, not one.`, mistake: "one-side", work: [`${wave} / (2 × ${s}) = ${num(found / n)}`] }] : [{ value: wave / 2, why: "You left out the angle. That would be right for a beam that comes straight down on the layers.", mistake: "one-side", work: [`${wave} / 2 = ${num(wave / 2)}`] }]),
          { value: (n * wave * s) / 2, why: "You multiplied by the sine. In 2 d sin θ = n λ a smaller angle belongs to a larger distance, so the sine must stand below.", mistake: "wrong-way", work: [`${n === 1 ? "" : `${n} × `}${wave} × ${s} / 2 = ${num((n * wave * s) / 2)}`] },
        ],
        typed: { unit: "nm", hint: `How many waves is the extra way at the ${nth} strong beam? Then solve 2 d sin θ = n λ for d.` },
        solution: ["The deeper wave has an extra way of 2 d sin θ.", `At the ${nth} strong beam this is ${n === 1 ? "one wavelength" : `${n} wavelengths`}: 2 d sin θ = ${n === 1 ? wave : `${n} × ${wave} = ${num(n * wave)}`} nm.`, `Divide by 2 and by the sine: d = ${num(n * wave)} / (2 × ${s}) = ${num(found)} nm.`],
        sense: `That is the distance of some layers in ${stuff}. In tables of crystals you could look it up and say what lies before you.`,
        proof: () => solve((q) => extraWay(q, Math.asin(s)) - n * wave, 0.001, 20),
      };
    }
    if (kind === 1) {
      const k = Math.floor((2 * d) / wave + 1e-9), room = (2 * d) / wave;
      if (k < 1 || Math.abs(room - Math.round(room)) < 0.03) return null;
      return {
        question: `The layers in ${stuff} are ${d} nm apart. A beam of ${rays} with a wavelength of ${wave} nm falls on them. You turn the crystal from 0° up to 90° between ray and layers. How many strong beams do these layers give on the way?`,
        right: { value: k, why: `sin θ = n λ/(2 d) = n × ${num(wave / (2 * d))}. It must not be more than 1, so n can go up to ${k}.` },
        wrong: [
          { value: Math.floor(d / wave), why: "You compared the wave with d. But the extra way grows up to 2 d, there and back.", mistake: "only-half", work: [`${d} / ${wave} = ${num(d / wave)}`] },
          { value: k + 1, why: `For n = ${k + 1} the sine would have to be ${num((wave / (2 * d)) * (k + 1))}. No angle has a sine above 1.`, mistake: "one-side", work: [`2 × ${d} / ${wave} = ${num(room)}, rounded up`] },
          { value: 2 * k, why: "You counted each beam twice. From 0° to 90° each n comes just once.", mistake: "only-half", work: [`2 × ${k} = ${2 * k}`] },
          ...(k > 1 ? [{ value: 1, why: "The first is there, with n = 1. But an extra way of two or more whole waves works as well.", mistake: "one-side", work: ["2 d sin θ = λ has one answer"] }] : [{ value: 3, why: "Then the extra way would have to be three waves long. It is at most 2 d, and that is not enough for it.", mistake: "one-side" }]),
        ],
        typed: { unit: "", hint: "How long is the longest extra way there is? How many whole waves fit into it?" },
        solution: ["A strong beam comes whenever the extra way 2 d sin θ is a whole number of waves.", `As you turn the crystal, the extra way grows from 0 to 2 d = ${num(2 * d)} nm.`, `Into ${num(2 * d)} nm the wave of ${wave} nm fits ${num(room)} times. So only n = ${k === 1 ? "1 is" : `1 to ${k} are`} possible: ${many(k, "beam")}.`],
        sense: "Shorter waves give more beams. A wave longer than 2 d gives none at all.",
        // Turn the crystal in small steps and count each time another whole wave has come into the extra way.
        proof: () => { let count = 0; for (let i = 0; i < 9000; i++) if (Math.floor(extraWay(d, (i * Math.PI) / 18000) / wave) < Math.floor(extraWay(d, ((i + 1) * Math.PI) / 18000) / wave)) count++; return count; },
      };
    }
    const [block, widest] = r.pick([["graphite", 0.335], ["beryllium", 0.198], ["iron", 0.203], ["lead", 0.286], ["bismuth", 0.395]] as const), between = round(widest * r.pick([1.2, 1.4, 1.6, 1.8]), 2), above = round(widest * r.pick([2.2, 2.5, 3]), 2), swap = r.chance(0.5);
    const show = (first: number, second: number, what: string) => (swap ? what.replace("A", String(second)).replace("B", String(first)) : what.replace("A", String(first)).replace("B", String(second)));
    const right = `Only those of ${above} nm`, fast = `Only those of ${between} nm`, both = "Both kinds", none = "Neither kind";
    return {
      question: `A long block is made of countless tiny crystals of ${block}, turned every way. The layers that lie farthest apart in it are ${widest} nm apart. Neutrons with waves of ${show(between, above, "A nm and others with waves of B nm")} fly into it. Which of them come out straight ahead at the far end?`,
      right: { text: right, value: right, why: `A wave can be thrown aside only if it is shorter than 2 d = ${num(2 * widest)} nm. ${above} nm is longer, so these neutrons go straight through.` },
      wrong: [
        { text: fast, value: fast, why: `These are the faster ones, but pushing hard does not help. Their waves are shorter than ${num(2 * widest)} nm, and somewhere a grain lies at the right angle and throws them aside.`, mistake: "daily-picture" },
        { text: both, value: both, why: `Both waves are longer than ${widest} nm, that is true. But the limit is 2 d, down and up again, and that is ${num(2 * widest)} nm.`, mistake: "only-half", work: [`${between} and ${above} are both more than ${widest}`] },
        { text: none, value: none, why: "To a neutron a solid is mostly empty space. Only many layers together can turn it aside, and they agree only for waves that are short enough.", mistake: "daily-picture" },
      ],
      solution: ["A layer throws a wave aside when 2 d sin θ = n λ. The sine is at most 1.", `So the longest wave that any layers here can throw aside is 2 × ${widest} = ${num(2 * widest)} nm.`, `Waves of ${between} nm are shorter. Among so many grains one always lies at the right angle, and they are lost to the side.`, `Waves of ${above} nm are longer. No grain can turn them, so they come out in front.`],
      sense: "Reactors use such blocks as filters to get slow, cold neutrons.",
      proof: () => { const thrown = (wave: number) => { for (let i = 1; i <= 900; i++) if (extraWay(widest, (i * Math.PI) / 1800) >= wave) return true; return false; }; return thrown(between) ? (thrown(above) ? none : right) : thrown(above) ? fast : both; },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [block, d] = r.pick([["graphite", 0.335], ["beryllium", 0.198], ["iron", 0.203], ["lead", 0.286], ["bismuth", 0.395], ["magnesium oxide", 0.243], ["silicon", 0.314]] as const), speed = r.chance(0.5), wave = 2 * d, p = h / (wave * 1e-9), v = p / neutron, E = (p * p) / (2 * neutron) / eV / 1e-3, right = speed ? v : E;
    return {
      question: `You need slow neutrons and send a mixed beam into a block of tiny crystals of ${block}. Its widest layers are ${d} nm apart. Only neutrons that no layer can throw aside come straight through. ${speed ? "What is the highest speed they can have, in m/s?" : "What is the highest energy of motion they can have, in thousandths of an eV?"} (h = 6.63 × 10⁻³⁴ J s, the mass is 1.67 × 10⁻²⁷ kg${speed ? "" : ", 1 eV = 1.602 × 10⁻¹⁹ J"}.)`,
      right: { value: right, why: `The wave must be longer than 2 d = ${num(wave)} nm, so the momentum must be below h/(2 d) = ${mid(p)}. ${speed ? `Divided by the mass that is ${num(v)} m/s` : `Then p²/2m is ${num(E)} thousandths of an eV`}.` },
      wrong: [
        { value: speed ? 2 * v : 4 * E, why: "You took d as the longest wave that is thrown aside. It is 2 d, because the wave goes down and up again.", mistake: "only-half", work: [`λ = ${d} nm`, speed ? `v = h/(m λ) = ${num(2 * v)} m/s` : `p²/2m = ${num(4 * E)} thousandths of an eV`] },
        { value: speed ? v / TAU : E / TAU ** 2, why: "You used ħ with a whole wavelength. A whole wave goes with h.", mistake: "h-or-hbar", work: [`p = 1.055 × 10⁻³⁴ / (${mid(wave * 1e-9)}) = ${num(p / TAU)}`] },
        speed
          ? { value: Math.sqrt((2 * h * 2.998e8) / (wave * 1e-9 * neutron)), why: "You took h c/λ for the energy. That is the rule for light, not for neutrons.", mistake: "not-the-momentum", work: [`E = h c/λ = ${num((h * 2.998e8) / (wave * 1e-9))} J`, "v = √(2 E/m)"] }
          : { value: (h * 2.998e8) / (wave * 1e-9) / eV / 1e-3, why: "That is h c/λ, the energy of light with this wavelength. A neutron has p²/2m.", mistake: "not-the-momentum", work: [`h c/λ = ${num((h * 2.998e8) / (wave * 1e-9))} J`] },
      ],
      typed: { unit: speed ? "m/s" : "thousandths of an eV", hint: "Which wavelength is just too long for every layer? Then go from the wave to the momentum." },
      solution: [`The sine is at most 1, so the longest wave that is thrown aside is 2 d = 2 × ${d} = ${num(wave)} nm.`, "What comes through has a longer wave, so a smaller momentum.", `At the limit p = h/λ = 6.63 × 10⁻³⁴ / (${mid(wave * 1e-9)}) = ${fine(p)} kg·m/s.`, speed ? `v = p/m = ${fine(p)} / (1.67 × 10⁻²⁷) = ${num(v)} m/s.` : `E = p²/2m = (${fine(p)})² / (2 × 1.67 × 10⁻²⁷) = ${mid((p * p) / (2 * neutron))} J.`, ...(speed ? [] : [`In electron volts that is ${mid(E * 1e-3)}, or ${num(E)} thousandths.`])],
      sense: speed ? "Neutrons with the warmth of a room fly at about 2,200 m/s. So these are cold ones." : "Neutrons with the warmth of a room have about 25 thousandths of an eV. So these are cold ones.",
      proof: () => { const test = (u: number) => waveByCrests(neutron, u) * 1e9 - extraWay(d, Math.PI / 2), u = solve(test, 10, 1e5); return speed ? u : (0.5 * neutron * u * u) / eV / 1e-3; },
    };
  }
  if (kind === 1) {
    const [stuff, d] = r.pick([["graphite", 0.213], ["graphite", 0.123], ["aluminum", 0.234], ["aluminum", 0.202], ["gold", 0.235], ["gold", 0.204], ["silver", 0.236], ["table salt", 0.282], ["ice", 0.39]] as const), wave = r.pick([0.0037, 0.005, 0.0087, 0.01, 0.0122, 0.0137, 0.0173]), L = r.pick([0.135, 0.14, 0.2, 0.3, 0.5]), R = round((wave * L * 1000) / d, 3), found = (wave * L * 1000) / R;
    if (R < 3 || R / (L * 1000) > 0.1) return null;
    return {
      question: `Fast electrons with waves of ${wave} nm pass through a thin film of powder. Straight ahead, ${num(L * 1000)} mm behind it, is a screen, and on it a bright ring with a radius of ${num(R)} mm. It is the first beam of one set of layers. The angles are small, so sin θ is as good as θ. How far apart are the layers, in nm?`,
      right: { value: found, why: `The ray is turned by ${num(R)} / ${num(L * 1000)} = ${fine(R / (L * 1000))} radians, and that is 2 θ. So 2 d θ = λ gives d = ${wave} / ${fine(R / (L * 1000))} = ${num(round(found, 3))} nm.` },
      wrong: [
        { value: found / 2, why: "You took the angle on the screen for θ. But the ray meets the layer at θ and leaves it at θ, so it is turned by 2 θ.", mistake: "only-half", work: [`θ = ${fine(R / (L * 1000))}`, `d = ${wave} / (2 × ${fine(R / (L * 1000))}) = ${num(round(found / 2, 3))}`] },
        { value: 2 * found, why: `You halved the angle, which is right, and then left out the 2 in 2 d sin θ = λ.`, mistake: "only-half", work: [`θ = ${fine(R / (L * 2000))}`, `d = ${wave} / ${fine(R / (L * 2000))} = ${num(round(2 * found, 3))}`] },
        { value: (wave * R) / (L * 1000), why: "You multiplied where you should divide. A larger ring belongs to layers that are closer together.", mistake: "wrong-way", work: [`${wave} × ${fine(R / (L * 1000))} = ${num(round((wave * R) / (L * 1000), 3))}`] },
      ],
      typed: { unit: "nm", hint: "By which angle is the ray turned away from straight ahead? How is that angle related to θ?" },
      solution: [`The ray goes ${num(R)} mm to the side on ${num(L * 1000)} mm. So it is turned by ${fine(R / (L * 1000))} radians.`, `It meets the layers at θ and leaves them at θ on the other side. Together it is turned by 2 θ, so θ = ${fine(R / (L * 2000))}.`, `Bragg's law for the first beam: 2 d θ = λ.`, `d = ${wave} / (2 × ${fine(R / (L * 2000))}) = ${num(round(found, 3))} nm.`],
      sense: `Among the layers in ${stuff} there are some at this distance. The ring comes about because the powder has grains turned every way.`,
      proof: () => solve((q) => extraWay(q, Math.atan(R / (L * 1000)) / 2) - wave, 0.001, 50),
    };
  }
  const [stuff, d] = r.pick(PLAIN), wave = r.pick([0.12, 0.15, 0.18, 0.2, 0.24, 0.3, 0.36]), n = r.pick([2, 3]);
  if (wave / (2 * d) > 0.9) return null;
  const s = wave / (2 * d), angle = degrees(s), part = round(wave / n, 4), right = `Waves of ${num(part)} nm`, longer = `Waves of ${num(wave * n)} nm`, half = `Waves of ${num(wave * (n - 0.5) / n)} nm`, none = "No others";
  return {
    question: `Out of a beam of neutrons with all speeds you want only those with waves of ${wave} nm. You use a crystal of ${stuff}, with layers ${d} nm apart, and turn it to ${angle}°, where 2 d sin θ is just ${wave} nm. Which unwanted neutrons come out in the same direction?`,
    right: { text: right, value: right, why: `The extra way of ${wave} nm is one wave of ${wave} nm, and it is also just ${n} waves of ${num(part)} nm. So these agree as well.` },
    wrong: [
      { text: longer, value: longer, why: `An extra way of ${wave} nm is only ${n === 2 ? "half" : "a third"} of such a wave. The layers do not agree then.`, mistake: "wrong-way", work: [`${n} × ${wave} = ${num(wave * n)}`] },
      { text: none, value: none, why: "You used the rule with n = 1 only. The extra way may be any whole number of waves, so shorter ones fit too.", mistake: "one-side", work: ["2 d sin θ = λ, and nothing else"] },
      { text: half, value: half, why: `Into ${wave} nm such a wave does not fit a whole number of times, so the many layers cancel it.`, mistake: "one-side", work: [`${wave} / ${num(wave * (n - 0.5) / n)} = ${num(n / (n - 0.5))}`] },
    ],
    solution: [`At this angle the wave from each deeper layer has ${wave} nm farther to go.`, "All waves that fit into this a whole number of times arrive in step: 2 d sin θ = n λ.", `n = 1 gives ${wave} nm, the wanted ones. n = ${n} gives ${wave} / ${n} = ${num(part)} nm.`, `So neutrons that are ${n === 2 ? "twice" : "three times"} as fast come out as well, in the very same direction.`],
    sense: "Laboratories know this trouble well. They put a filter in front, such as a block of graphite, or they sort the neutrons by speed first.",
    proof: () => { const way = extraWay(d, Math.asin(s)), agree = (w: number) => { let c = 0, q = 0; for (let i = 0; i < 40; i++) { c += Math.cos((TAU * way * i) / w); q += Math.sin((TAU * way * i) / w); } return Math.hypot(c, q) > 30; }; return agree(wave * n) ? longer : agree(wave * (n - 0.5) / n) ? half : agree(part) ? right : none; },
  };
};

// ---------- The bargain that sets the size of an atom ----------

const total = (a: number, pull = 1, light = 1) => (PRICE * light) / a ** 2 - (GAIN * pull) / a;
const IONS = [[2, "a helium"], [3, "a lithium"], [4, "a beryllium"], [5, "a boron"], [6, "a carbon"], [7, "a nitrogen"], [8, "an oxygen"], [10, "a neon"], [12, "a magnesium"], [13, "an aluminum"], [18, "an argon"], [20, "a calcium"], [26, "an iron"]] as const;
const HEAVIER = [["a muon", 207], ["a pion", 273], ["a kaon", 966], ["an antiproton", 1836]] as const;

const atomBargain = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    if (r.chance(0.65)) {
      const a = r.pick([0.02, 0.03, 0.04, 0.06, 0.07, 0.08, 0.12, 0.15, 0.2, 0.25, 0.3, 0.4]), price = PRICE / a ** 2, gain = GAIN / a, E = price - gain, want = r.pick(["all", "all", "price", "gain"] as const);
      const right = want === "all" ? E : want === "price" ? price : -gain;
      return {
        question: `Suppose an electron keeps within ${a} nm of a proton. In eV and nanometers its energy is about 0.0381/a² − 1.44/a. ${want === "all" ? "How large is it in all" : want === "price" ? "How large is its energy of motion, the price of being held in so little room" : "How large is its electric energy, the part that comes from the pull, with its sign"}, in eV?`,
        right: { value: right, why: want === "all" ? `The price is 0.0381 / ${plain(a * a)} = ${mid(price)}, the gain is 1.44 / ${a} = ${num(gain)}. Together ${mid(price)} − ${num(gain)} = ${num(E)} eV.` : want === "price" ? `The first part is the price: 0.0381 / ${a}² = 0.0381 / ${plain(a * a)} = ${mid(price)} eV.` : `The second part is the pull: −1.44 / ${a} = ${num(-gain)} eV.` },
        wrong: want === "all"
          ? [
            { value: -gain, why: "That is only the gain from the pull. Being held in so little room costs energy of motion as well.", mistake: "one-side", work: [`−1.44 / ${a} = ${num(-gain)}`] },
            { value: PRICE / a - gain, why: "You divided 0.0381 by a, and not by a². The price goes with the square.", mistake: "lost-square", work: [`0.0381 / ${a} = ${num(PRICE / a)}`, `${num(PRICE / a)} − ${num(gain)} = ${num(PRICE / a - gain)}`] },
            { value: price + gain, why: "The pull lowers the energy, so its part has to be taken away. You added it.", mistake: "wrong-way", work: [`${mid(price)} + ${num(gain)} = ${num(price + gain)}`] },
          ]
          : want === "price"
            ? [
              { value: PRICE / a, why: "You divided by a only once. The momentum goes with 1/a, and the energy of motion with its square.", mistake: "lost-square", work: [`0.0381 / ${a} = ${num(PRICE / a)}`] },
              { value: gain, why: "That is the size of the gain from the pull. The price is the first part.", mistake: "stopped-early", work: [`1.44 / ${a} = ${num(gain)}`] },
              { value: PRICE * a * a, why: "You multiplied by a². But less room costs more, so a² must stand below.", mistake: "wrong-way", work: [`0.0381 × ${plain(a * a)} = ${num(PRICE * a * a)}`] },
            ]
            : [
              { value: gain, why: "The size is right. The pull lowers the energy, so it needs a minus sign.", mistake: "wrong-way", work: [`1.44 / ${a} = ${num(gain)}`] },
              { value: -GAIN / a ** 2, why: "The square belongs to the energy of motion. The electric energy goes with 1/a.", mistake: "lost-square", work: [`−1.44 / ${plain(a * a)} = ${num(-GAIN / a ** 2)}`] },
              { value: E, why: "That is both parts together. The question asks for the pull alone.", mistake: "stopped-early", work: [`${mid(price)} − ${num(gain)} = ${num(E)}`] },
            ],
        typed: { unit: "eV", hint: "The first part, with a², is the price of being held in little room. The second part is the gain from the pull." },
        solution: [`The price: 0.0381/a² = 0.0381 / ${plain(a * a)} = ${mid(price)} eV. It is the energy of motion.`, `The gain: −1.44/a = −1.44 / ${a} = ${num(-gain)} eV. It is the energy of the pull.`, ...(want === "all" ? [`Together: ${mid(price)} − ${num(gain)} = ${num(E)} eV.`] : [`The question asks for the ${want === "price" ? "first" : "second"} one: ${num(right)} eV.`])],
        sense: want !== "all" ? `Together with the other part it makes ${num(E)} eV. The lowest that is possible is −13.6 eV, at 0.053 nm.` : E > 0 ? "In all it is above zero. The electron would not stay there by itself. It would spring back." : a < 0.045 ? "That is higher than the −13.6 eV at the best size. The atom would spring back if you let go." : a < 0.065 ? "That is very near the lowest value there is, −13.6 eV." : "That is higher than the −13.6 eV at the best size. Left alone, the atom would draw together.",
        // The same with momentum and force: energy of motion from ħ/a in kilograms and meters, and the pull added up from far away.
        proof: () => { const p = hbar / (a * 1e-9), motion = (p * p) / (2 * electron) / eV, pull = area(() => 2.307e-28 / eV, 0, 1 / (a * 1e-9), 10); return want === "all" ? motion - pull : want === "price" ? motion : -pull; },
      };
    }
    const [who, times] = r.pick(HEAVIER), energy = r.chance(0.5), heavy = r.chance(0.5) ? times : r.pick([2, 3, 4, 5, 8, 10]), known = heavy === times, right = energy ? 13.6 * heavy : 53 / heavy, unit = energy ? "eV" : "thousandths of a nm";
    return {
      question: `${known ? `${capital(who)} is like a heavy electron, with ${num(times)} times the mass. Suppose it takes the electron's place near a proton` : `Suppose electrons were ${heavy === 2 ? "twice" : `${heavy} times`} as heavy as they are, and everything else stayed the same`}. The best size is a = ħ²/(m e²), and the energy there is −e²/(2 a). For hydrogen that is 53 thousandths of a nm and −13.6 eV. ${energy ? "How much energy would it take to pull this atom apart, in eV?" : "How large would this atom be, in thousandths of a nm?"}`,
      right: { value: right, why: energy ? `The mass stands below in a, so the atom is ${num(heavy)} times smaller. At a distance ${num(heavy)} times smaller the energy is ${num(heavy)} times larger: ${num(heavy)} × 13.6 = ${num(right)} eV.` : `The mass stands below: ${num(heavy)} times the mass makes the atom ${num(heavy)} times smaller. 53 / ${num(heavy)} = ${num(right)}.` },
      wrong: [
        { value: energy ? 13.6 / heavy : 53 * heavy, why: energy ? "You divided. But a heavier particle comes closer to the nucleus, and there it is held more strongly." : "You multiplied. But m stands below in a = ħ²/(m e²). A heavy particle pays less for little room, so it comes closer.", mistake: "wrong-way", work: [energy ? `13.6 / ${num(heavy)} = ${num(13.6 / heavy)}` : `53 × ${num(heavy)} = ${num(53 * heavy)}`] },
        { value: energy ? 13.6 * heavy * heavy : 53 / heavy ** 2, why: `You squared the ${num(heavy)}. In a = ħ²/(m e²) the mass stands without a square.`, mistake: "lost-square", work: [`${num(heavy)}² = ${num(heavy * heavy)}`] },
        { value: energy ? 13.6 : 53, why: "That would be so if the mass did not matter. The pull is the same, but the price of motion, p²/2m, is not.", mistake: "one-side", work: ["same charge, so the same atom"] },
      ],
      typed: { unit, hint: "Where does the mass stand in a = ħ²/(m e²), above or below?" },
      solution: ["The same momentum costs a heavy particle less energy of motion, because the price is p²/2m.", `So it can come closer: a = ħ²/(m e²) is ${num(heavy)} times smaller, 53 / ${num(heavy)} = ${num(53 / heavy)} thousandths of a nm.`, ...(energy ? [`The energy is −e²/(2 a). With a ${num(heavy)} times smaller it is ${num(heavy)} times as large: ${num(heavy)} × 13.6 = ${num(right)} eV.`] : [])],
      sense: known ? `Such atoms can be made for a moment. (We kept the proton still. In truth it moves as well, and that makes the real atom about ${num(1 + times / 1836, 2)} times as large as this sum says.)` : "So the whole size of our world hangs on the mass of the electron.",
      proof: () => { const best = lowest((a) => total(a, 1, 1 / heavy), 0.01 / heavy, 0.5 / heavy); return energy ? -total(best, 1, 1 / heavy) : best * 1000; },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [z, name] = r.pick(IONS.slice(1)), want = r.pick(["energy", "size", "motion"] as const), E = 13.6 * z * z, right = want === "size" ? 53 / z : E;
      return {
        question: `${capital(name)} nucleus has ${z} positive charges. Suppose it has kept only a single electron. In the formula the pull is then −${z} e²/a, and for hydrogen the best size is 53 thousandths of a nm, with −13.6 eV. ${want === "energy" ? "How much energy does it take to pull this last electron away, in eV?" : want === "size" ? "How large is this ion, in thousandths of a nm?" : "How large is the electron's energy of motion there, in eV? (In hydrogen it is 13.6 eV.)"}`,
        right: { value: right, why: want === "size" ? `The pull is ${z} times as strong, and e² stands below in a = ħ²/(m e²). So the ion is ${z} times smaller: 53 / ${z} = ${num(right)}.` : want === "motion" ? `The ion is ${z} times smaller, and the energy of motion goes with 1/a². So it is ${z}² = ${z * z} times as large: ${num(E, 6)} eV.` : `The pull is ${z} times as strong and acts at 1/${z} of the distance. So everything is ${z}² = ${z * z} times as large: ${num(E, 6)} eV.` },
        wrong: want === "size"
          ? [
            { value: 53 * z, why: "A stronger pull draws the electron closer. The size must go down.", mistake: "wrong-way", work: [`53 × ${z} = ${num(53 * z)}`] },
            { value: 53 / z ** 2, why: `The energy goes with the square of the charge. The size goes with ${z}, without a square.`, mistake: "lost-square", work: [`53 / ${z * z} = ${num(53 / z ** 2)}`] },
            { value: 53, why: "That is the size of hydrogen. The pull is stronger here, so the best place moves inward.", mistake: "one-side", work: ["one electron, so the same size"] },
          ]
          : [
            { value: 13.6 * z, why: want === "motion" ? `The room is ${z} times smaller. That makes the momentum ${z} times as large, and the energy goes with its square.` : `You counted the stronger pull, but not that the ion is smaller too. Both give a factor of ${z}.`, mistake: "lost-square", work: [`${z} × 13.6 = ${num(13.6 * z)}`] },
            { value: 2 * E, why: want === "motion" ? "That is the size of the electric energy. The energy of motion is half of it." : "That is the gain from the pull alone. Half of it goes into the energy of motion.", mistake: "one-side", work: [`${z * z} × 27.2 = ${num(2 * E, 6)}`] },
            { value: 13.6 / z, why: "You divided. But a stronger pull holds the electron closer and more tightly.", mistake: "wrong-way", work: [`13.6 / ${z} = ${num(13.6 / z)}`] },
          ],
        typed: { unit: want === "size" ? "thousandths of a nm" : "eV", hint: want === "size" ? "Put the stronger pull in the place of e² in a = ħ²/(m e²)." : "How much smaller is the ion? And what do the pull and the motion become at that size?" },
        solution: [`The pull is ${z} times as strong. Put ${z} e² in the place of e²: a = ħ²/(${z} m e²), so the ion is ${z} times smaller, ${num(53 / z)} thousandths of a nm.`, `Energy of motion goes with 1/a²: ${z * z} times as large, ${z * z} × 13.6 = ${num(E, 6)} eV.`, `The pull goes with ${z}/a: ${z} × ${z} = ${z * z} times as large as well, −${num(2 * E, 6)} eV.`, want === "size" ? "Both have grown by the same factor, so this is again the best size." : `Together ${num(E, 6)} − ${num(2 * E, 6)} = ${num(-E, 6)} eV.${want === "energy" ? ` So it takes ${num(E, 6)} eV to pull the electron away.` : " The question asks for the energy of motion alone."}`],
        sense: z < 11 ? "In very hot gas, as around the Sun, such ions really exist, and the rule fits them well." : "Energies like that belong to X-rays. When an inner electron of a heavy atom is replaced, X-rays come out.",
        proof: () => { const best = lowest((a) => total(a, z), 0.005 / z, 0.6 / z); return want === "size" ? best * 1000 : want === "motion" ? PRICE / best ** 2 : -total(best, z); },
      };
    }
    if (kind === 1) {
      const [z, name] = r.pick(IONS), E = 13.6 * z * z;
      return {
        question: `In the hot gas around a star there are atoms that have lost all their electrons but one. For one kind you find that it takes ${num(E)} eV to pull this last electron away. How many positive charges does the nucleus have? (For hydrogen it is 13.6 eV.)`,
        right: { value: z, why: `The energy goes with the square of the charge. ${num(E)} / 13.6 = ${z * z}, and √${z * z} = ${z}.` },
        wrong: [
          { value: z * z, why: "That is how many times larger the energy is. It goes with the square of the charge, so take the root.", mistake: "lost-square", work: [`${num(E)} / 13.6 = ${z * z}`] },
          { value: (z * z) / 2, why: "You halved it. The two factors, stronger pull and smaller size, multiply, so it is a root and not a half.", mistake: "lost-square", work: [`${z * z} / 2 = ${num((z * z) / 2)}`] },
          { value: z / Math.SQRT2, why: "You compared with 27.2 eV. That is the pull alone in hydrogen, and half of it is paid back as energy of motion. It takes 13.6 eV to pull the electron away.", mistake: "one-side", work: [`${num(E)} / 27.2 = ${num((z * z) / 2)}`, `√${num((z * z) / 2)} = ${num(z / Math.SQRT2)}`] },
        ],
        typed: { unit: "charges", hint: "How many times as large as in hydrogen is it? And how does the energy grow with the charge?" },
        solution: [`Compare with hydrogen: ${num(E)} / 13.6 = ${z * z}.`, "With Z charges the pull is Z times as strong, and the size is Z times smaller. So the energy is Z² times as large.", `Z² = ${z * z}, so Z = ${z}. That is ${name} nucleus.`],
        sense: "Astronomers find out in this way which atoms there are in a star, and how hot it is.",
        proof: () => solve((q) => -total(lowest((a) => total(a, q), 0.002 / q, 0.6 / q), q) - E, 0.5, 60),
      };
    }
    const k = r.pick([0.4, 0.5, 0.6, 0.7, 0.75, 1.5, 2, 2.5, 3, 4]), motion = 13.6 / k ** 2, pull = 27.2 / k, E = motion - pull, cost = E + 13.6, tight = k < 1, who = r.pick(["A hydrogen atom", "The atom in the graph “Find the best size”", "An atom of heavy hydrogen, which has the same size as the ordinary one,"]);
    return {
      question: `${who} has an energy of motion of 13.6 eV and an electric energy of −27.2 eV. How much energy must you supply to ${tight ? "squeeze" : "stretch"} it to ${k} times its natural size, in eV?`,
      right: { value: cost, why: `At ${k} times the size the motion costs 13.6 / ${num(round(k * k, 5))} = ${fine(motion)} eV and the pull gives −27.2 / ${k} = ${fine(-pull)} eV. In all ${num(E)} eV, and from −13.6 eV up to there it is ${num(cost)} eV.` },
      wrong: [
        { value: E, why: "That is the energy it has afterwards. You must supply the difference to the −13.6 eV before.", mistake: "stopped-early", work: [`${fine(motion)} − ${fine(pull)} = ${num(E)}`] },
        tight
          ? { value: motion - 13.6, why: "You counted only the price of the smaller room. The electron also comes closer to the nucleus, and the pull gives something back.", mistake: "one-side", work: [`${fine(motion)} − 13.6 = ${num(motion - 13.6)}`] }
          : { value: 27.2 - pull, why: "You counted only what it costs to pull the electron away from the nucleus. With more room its motion costs less, and that gives something back.", mistake: "one-side", work: [`27.2 − ${fine(pull)} = ${num(27.2 - pull)}`] },
        { value: 13.6 - 13.6 / k, why: "You let the energy of motion go with 1/a. It goes with 1/a², because the momentum is squared.", mistake: "lost-square", work: [`13.6 / ${k} − 27.2 / ${k} = ${num(-13.6 / k)}`, `from −13.6 up to there: ${num(13.6 - 13.6 / k)}`] },
      ],
      typed: { unit: "eV", hint: "Find both parts at the new size. The energy of motion goes with 1/a², the electric energy with 1/a." },
      solution: [`Energy of motion: it goes with 1/a². 13.6 / ${k}² = 13.6 / ${num(round(k * k, 5))} = ${fine(motion)} eV.`, `Electric energy: it goes with 1/a. −27.2 / ${k} = ${fine(-pull)} eV.`, `Together ${fine(motion)} − ${fine(pull)} = ${num(E)} eV.`, `Before, it was −13.6 eV. So you supply ${num(E)} − (−13.6) = ${num(cost)} eV.`],
      sense: "You have to pay whichever way you change the size. That is what it means that the natural size is the best one.",
      proof: () => { const best = lowest((a) => total(a), 0.01, 0.4), steps = 4000; let work = 0; for (let i = 0; i < steps; i++) { const a = best * (1 + ((k - 1) * (i + 0.5)) / steps); work += ((-2 * PRICE) / a ** 3 + GAIN / a ** 2) * ((best * (k - 1)) / steps); } return work; },
    };
  }
  const kind = r.int(0, 3);
  if (kind <= 1) {
    const [name, m, mass] = r.pick([["neutron", neutron, "1.67 × 10⁻²⁷"], ["hydrogen atom", 1.67e-27, "1.67 × 10⁻²⁷"], ["helium atom", 6.65e-27, "6.65 × 10⁻²⁷"], ["lithium atom", 1.15e-26, "1.15 × 10⁻²⁶"], ["sodium atom", 3.82e-26, "3.82 × 10⁻²⁶"], ["rubidium atom", 1.44e-25, "1.44 × 10⁻²⁵"]] as const), [place, g] = r.pick([["on the Earth", 9.8], ["on the Moon", 1.62], ["on Mars", 3.71], ["on Titan, a moon of Saturn", 1.35], ["on Venus", 8.87]] as const);
    const cube = (hbar * hbar) / (m * m * g), z = Math.cbrt(cube), unit = 1e-6;
    return {
      question: `${capital(place)}, ${an(name)} is above a perfect mirror that throws it back every time. Gravity pulls it down, with g = ${g} m/s². Lying on the mirror would mean an exact place, and that costs energy of motion. If it keeps within a height z, its energy is about ħ²/(2 m z²) + m g z. Which z is best, in thousandths of a mm? (ħ = 1.055 × 10⁻³⁴ J s, m = ${mass} kg.)`,
      right: { value: z / unit, why: `At the lowest point the two slopes cancel: ħ²/(m z³) = m g. So z³ = ħ²/(m² g) = ${num(cube)} m³, and z = ${num(z)} m.` },
      wrong: [
        { value: Math.cbrt(cube / 2) / unit, why: "The slope of 1/z² is −2/z³. That 2 cancels the 2 in ħ²/2m, and in your line it stayed.", mistake: "lost-square", work: [`z³ = ħ²/(2 m² g) = ${num(cube / 2)} m³`, `z = ${num(Math.cbrt(cube / 2))} m`] },
        { value: (Math.cbrt(TAU * TAU) * z) / unit, why: "You used h. A place known to z goes with a momentum of about ħ/z.", mistake: "h-or-hbar", work: [`z³ = h²/(m² g) = ${num(cube * TAU * TAU)} m³`] },
      ],
      typed: { unit: "thousandths of a mm", hint: "Do what the lesson does with the atom: find where a small change of z changes nothing. The slope of 1/z² is −2/z³." },
      solution: ["Two things pull in opposite ways: little height costs energy of motion, and much height costs energy of height.", "The slope of ħ²/(2 m z²) is −ħ²/(m z³). The slope of m g z is m g.", "At the best height they cancel: ħ²/(m z³) = m g, so z³ = ħ²/(m² g).", `z³ = (1.055 × 10⁻³⁴)² / ((${mass})² × ${g}) = ${mid(cube)} m³.`, `The cube root is ${mid(z)} m, which is ${num(z / unit)} thousandths of a millimeter.`],
      sense: name === "neutron" ? "This has been measured. Very slow neutrons over a mirror do keep a height of about a hundredth of a millimeter, and none are found much lower." : "It is the size of an atom once more, only that gravity takes the place of the electric pull. And gravity is so weak that this “atom” is thousands of times larger.",
      proof: () => lowest((q) => ((hbar / 1e-6) ** 2 / (2 * m * q * q) + m * g * q * 1e-6) * 1e30, z / unit / 30, (z / unit) * 30),
    };
  }
  if (kind === 2) {
    const [stuff, weak, light] = r.pick([["silicon", 11.7, 0.26], ["germanium", 16, 0.12], ["gallium arsenide", 12.9, 0.067], ["indium phosphide", 12.5, 0.08], ["zinc oxide", 8.5, 0.24], ["cadmium sulfide", 8.9, 0.2], ["cadmium selenide", 9.5, 0.13]] as const), size = r.chance(0.5), a = (0.053 * weak) / light, E = (13600 * light) / weak ** 2;
    return {
      question: `In a crystal of ${stuff} a foreign atom with one electron too many holds this electron only loosely. The crystal between the atom and the electron makes the pull ${weak} times weaker, and the electron moves through it as if it had only ${light} of its mass. Use a = ħ²/(m e²) and E = −e²/(2 a), where hydrogen has 0.053 nm and 13.6 eV. ${size ? "How far does this electron reach out, in nm?" : "How much energy frees it, in thousandths of an eV?"}`,
      right: { value: size ? a : E, why: size ? `e² is ${weak} times smaller and m is ${light} of what it was. Both stand below: 0.053 × ${weak} / ${light} = ${num(a)} nm.` : `In e²/(2 a) the pull e² is ${weak} times smaller, and a is ${weak}/${light} times larger. So 13.6 × ${light} / ${weak}² = ${num(E / 1000)} eV.` },
      wrong: size
        ? [
          { value: 0.053 * weak, why: "You used the weaker pull but left out the smaller mass. A light electron pays more for little room, so it stays farther out.", mistake: "one-side", work: [`0.053 × ${weak} = ${num(0.053 * weak)}`] },
          { value: 0.053 * weak * light, why: "The mass went the wrong way. m stands below, so less mass makes a larger size.", mistake: "wrong-way", work: [`0.053 × ${weak} × ${light} = ${num(0.053 * weak * light)}`] },
          { value: (0.053 * weak ** 2) / light, why: "The square of the pull belongs to the energy. In the size e² stands once.", mistake: "lost-square", work: [`0.053 × ${weak}² / ${light} = ${num((0.053 * weak ** 2) / light)}`] },
        ]
        : [
          { value: 13600 / weak ** 2, why: "You left out the smaller mass. It makes the atom larger, and the electron easier to free.", mistake: "one-side", work: [`13.6 / ${weak}² = ${num(13.6 / weak ** 2)} eV`] },
          { value: (13600 * light) / weak, why: `You used the weaker pull once. But it comes in twice: directly, and because the size has grown.`, mistake: "lost-square", work: [`13.6 × ${light} / ${weak} = ${num((13.6 * light) / weak)} eV`] },
          { value: 13600 / weak ** 2 / light, why: "The mass went the wrong way. Less mass means a larger size, and a weaker hold.", mistake: "wrong-way", work: [`13.6 / (${weak}² × ${light}) = ${num(13.6 / weak ** 2 / light)} eV`] },
        ],
      typed: { unit: size ? "nm" : "thousandths of an eV", hint: "Put the new pull and the new mass into a = ħ²/(m e²). By what factor does each of them change the size?" },
      solution: [`Start from a = ħ²/(m e²). The pull e² is ${weak} times weaker, and it stands below, so a grows ${weak} times.`, `The mass is ${light} of the usual one, and it stands below too, so a grows by another 1/${light} = ${num(1 / light)}.`, `a = 0.053 × ${weak} / ${light} = ${num(a)} nm.`, ...(size ? [] : [`E = e²/(2 a): e² is ${weak} times smaller, and a is ${weak}/${light} times larger. So ${weak} comes in twice.`, `13.6 × ${light} / ${weak}² = ${num(E / 1000)} eV, which is ${num(E)} thousandths.`])],
      sense: size ? `The atoms of the crystal are about 0.25 nm apart, so this electron spreads out over a great many of them.` : "The warmth of a room is about 25 thousandths of an eV for each particle. So most of these electrons are free, and that is how a transistor gets its charges.",
      proof: () => { const best = lowest((q) => total(q, 1 / weak, 1 / light), (0.053 * weak) / 10, 0.053 * weak * 100); return size ? best : -total(best, 1 / weak, 1 / light) * 1000; },
    };
  }
  const [pair, times] = r.pick([["An electron and its opposite, a positron,", 1], ["A muon and its opposite, both 207 times as heavy as an electron,", 207], ["A proton and an antiproton, both 1,836 times as heavy as an electron,", 1836], ["A pion and its opposite, both 273 times as heavy as an electron,", 273]] as const), size = r.chance(0.5), nm = (2 * 53) / times, E = (6.8 * times) / (times > 1 ? 1000 : 1), right = size ? nm : E, unit = size ? "thousandths of a nm" : times > 1 ? "thousands of eV" : "eV";
  return {
    question: `${pair} can circle each other for a moment, like a tiny atom. Both are equally heavy, so both move, and each has a momentum of about ħ/a, where a is their distance. ${size ? "What is the best distance, in thousandths of a nm?" : `How much energy does it take to pull them apart, in ${unit}?`} (Hydrogen, where only the electron moves, has 53 thousandths of a nm and 13.6 eV.)`,
    right: { value: right, why: `The price is paid twice, once for each: ħ²/(m a²) in place of ħ²/(2 m a²). That doubles the best distance and halves the energy.${times > 1 ? ` The larger mass then changes both by the factor ${num(times)}.` : ""}` },
    wrong: [
      { value: size ? 53 / times : 2 * E, why: "You let only one of them move. Here both are equally heavy, so both pay for the little room.", mistake: "one-side", work: [`${times === 1 ? "just as in hydrogen" : size ? `53 / ${num(times)}` : `13.6 × ${num(times)}`}: ${num(size ? 53 / times : 13.6 * times)}${size ? "" : " eV"}`] },
      { value: size ? 53 / 2 / times : 4 * E, why: "Two moving partners make the price higher, not the pull. A higher price keeps them farther apart.", mistake: "wrong-way", work: [size ? `53 / ${times === 1 ? "2" : `(2 × ${num(times)})`} = ${num(53 / 2 / times)}` : `2 × 13.6${times === 1 ? "" : ` × ${num(times)}`} = ${num(27.2 * times)} eV`] },
      { value: size ? (4 * 53) / times : E / 2, why: "The price has doubled, and in the best size the price stands without a square. So the factor is 2, not 4.", mistake: "lost-square", work: [size ? `4 × 53${times === 1 ? "" : ` / ${num(times)}`} = ${num((4 * 53) / times)}` : `13.6${times === 1 ? "" : ` × ${num(times)}`} / 4 = ${num(3.4 * times)} eV`] },
    ],
    typed: { unit, hint: "Write the energy as in the lesson, but let both of them pay p²/2m. What has changed in the formula?" },
    solution: ["Each of the two has the momentum ħ/a, so each pays ħ²/(2 m a²). Together that is ħ²/(m a²).", "The gain is −e²/a, as before.", "That is the energy of hydrogen with a price twice as high, as if m were half as large. So the best distance is a = 2 ħ²/(m e²), twice as large.", `Distance: 2 × 53${times > 1 ? ` / ${num(times)}` : ""} = ${num(nm)} thousandths of a nm.`, `Energy: −e²/(2 a) is half that of hydrogen${times > 1 ? `, times ${num(times)} for the mass` : ""}: ${num(6.8 * times)} eV.`],
    sense: times === 1 ? "This atom exists. It is called positronium, and it lives for less than a millionth of a second before the two destroy each other." : "The heavy partners are close together, and it takes X-rays or more to part them.",
    proof: () => { const f = (a: number) => (2 * PRICE) / (times * a * a) - GAIN / a, best = lowest(f, 0.02 / times, 1 / times); return size ? best * 1000 : -f(best) / (times > 1 ? 1000 : 1); },
  };
};

// ---------- Only certain waves fit ----------

const LOWEST = 0.376;
const boxSteps = (r: Random, level: Level): Made | null => {
  const nth = (n: number) => ["", "first", "second", "third", "fourth", "fifth", "sixth"][n];
  if (level === 1) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const e = r.pick([0.2, 0.25, 0.3, 0.376, 0.5, 0.6, 0.8, 1.2, 1.5, 2]), n = r.pick([2, 3, 4, 5, 6]);
      return {
        question: `An electron is shut in a small box. On its lowest step it has an energy of ${e} eV. How much does it have on the ${nth(n)} step, in eV?`,
        right: { value: n * n * e, why: `${n} half-waves fit into the box in place of one. So the momentum is ${n} times as large, and the energy ${n}² = ${n * n} times: ${n * n} × ${e} = ${num(n * n * e)} eV.` },
        wrong: [
          { value: n * e, why: `The momentum is ${n} times as large. The energy of motion goes with its square.`, mistake: "lost-square", work: [`${n} × ${e} = ${num(n * e)}`] },
          { value: (n * n - 1) * e, why: `That is what it takes to lift the electron from the lowest step to this one. The question asks for the energy of the step itself.`, mistake: "step-for-jump", work: [`(${n * n} − 1) × ${e} = ${num((n * n - 1) * e)}`] },
          { value: 2 ** (n - 1) * e, why: "You doubled the energy from each step to the next. The steps go as 1, 4, 9, 16, the squares of the numbers.", mistake: "lost-square", work: [`2${raised(n - 1)} × ${e} = ${num(2 ** (n - 1) * e)}`] },
        ],
        typed: { unit: "eV", hint: "How many half-waves are there in the box? What does that do to the momentum, and then to the energy?" },
        solution: [`On step ${n} there are ${n} half-waves in the box, so the wave is ${n} times shorter than on the lowest step.`, `A wave ${n} times shorter means ${n} times the momentum, and ${n * n} times the energy p²/2m.`, `${n * n} × ${e} = ${num(n * n * e)} eV.`],
        sense: "The steps of a box get farther and farther apart as you climb: 1, 4, 9, 16, 25.",
        proof: () => { const L = Math.sqrt((PRICE * Math.PI ** 2) / e); return boxEnergy(n, L); },
      };
    }
    if (kind === 1) {
      const L = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 2.4, 3, 5]), n = r.pick([1, 2, 3, 4, 5]), wave = (2 * L) / n;
      return {
        question: `An electron is shut in a box ${L} nm long. Its wave is zero at both walls. On the ${nth(n)} step there ${n === 1 ? "is 1 half-wave" : `are ${n} half-waves`} in the box. How long is a whole wave, in nm?`,
        right: { value: wave, why: `${n === 1 ? "Half a wave fills" : `${n} half-waves fill`} ${L} nm, so one half-wave is ${num(L / n)} nm long, and a whole one ${num(wave)} nm.` },
        wrong: [
          { value: L / n, why: "That is one half-wave. A whole wave has a hill and a valley and is twice as long.", mistake: "only-half", work: [n === 1 ? `the box is ${L} nm long` : `${L} / ${n} = ${num(L / n)}`] },
          { value: L * n * 2, why: "You multiplied by the number of half-waves. The more of them fit in, the shorter each one is.", mistake: "wrong-way", work: [`2 × ${L} × ${n} = ${num(2 * L * n)}`] },
          { value: L / (2 * n), why: "You halved once more. From a half-wave to a whole one it is twice as much.", mistake: "only-half", work: [`${L} / ${2 * n} = ${num(L / (2 * n))}`] },
        ],
        typed: { unit: "nm", hint: "How long is one half-wave? How many of those make a whole wave?" },
        solution: [`The wave must be zero at both walls, so whole half-waves fit in. Here ${n === 1 ? "it is one" : `there are ${n}`}.`, `One half-wave is ${L} / ${n} = ${num(L / n)} nm long.`, `A whole wave is twice that: ${num(wave)} nm.`],
        sense: n === 1 ? "The lowest wave is longer than the box itself. Only half of it is inside." : `Check it: ${n} times ${num(wave / 2)} nm makes ${L} nm again.`,
        // Walk through the box and count zeros: the wave whose next zeros fall on the wall after n arcs.
        proof: () => { const crossings = (w: number) => { let count = 0; for (let i = 1; i <= 4000; i++) if (Math.sin((TAU * L * (i - 0.5)) / 4000 / w) * Math.sin((TAU * L * (i + 0.5)) / 4000 / w) <= 0) count++; return count; }; let [a, b] = [L / (n + 1), 2 * L * 1.3]; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (crossings(m) >= n) a = m; else b = m; } return a; },
      };
    }
    const steps = r.pick([["a hydrogen atom", [-13.6, -3.4, -1.51, -0.85, -0.54]], ["a helium ion", [-54.4, -13.6, -6.04, -3.4]], ["a mercury atom", [-10.4, -5.5, -3.7, -1.6]], ["a sodium atom", [-5.1, -3.0, -1.9, -1.5]]] as const), [atom, list] = steps, low = r.int(0, list.length - 2), up = r.int(low + 1, list.length - 1), takes = r.chance(0.4), E = round(list[up] - list[low], 5);
    return {
      question: `In ${atom} one step lies at ${num(list[up])} eV and a lower one at ${num(list[low])} eV. ${takes ? "The electron is on the lower step, and light lifts it to the upper one. How much energy did the photon bring, in eV?" : "The electron falls from the upper to the lower one. How much energy does the photon carry away, in eV?"}`,
      right: { value: E, why: `The photon is the difference of the two steps: ${num(list[up])} − (${num(list[low])}) = ${num(E)} eV.` },
      wrong: [
        { value: -list[low], why: `That is how far the lower step lies below zero. The electron ${takes ? "does not go up to zero, it stops at" : "does not come from zero, it starts at"} ${num(list[up])} eV.`, mistake: "step-for-jump", work: [`0 − (${num(list[low])}) = ${num(-list[low])}`] },
        { value: round(-list[up] - list[low], 5), why: "You added the two. Both lie below zero, and the way between them is their difference.", mistake: "step-for-jump", work: [`${num(-list[up])} + ${num(-list[low])} = ${num(round(-list[up] - list[low], 5))}`] },
        { value: -list[up], why: "That is how far the upper step lies below zero. A photon tells you nothing about a single step, only about the way between two.", mistake: "step-for-jump", work: [`0 − (${num(list[up])}) = ${num(-list[up])}`] },
      ],
      typed: { unit: "eV", hint: "How far is it from the one step to the other?" },
      solution: ["Energy does not get lost. What the electron gives away, the light has, and the other way around.", `From ${num(list[low])} to ${num(list[up])} eV it is ${num(-list[low])} − ${num(-list[up])} = ${num(E)} eV.`],
      sense: `${E > 3.2 ? "That is ultraviolet light. No eye can see it." : E < 1.6 ? "That is infrared light. No eye can see it." : "That is light that you can see."}`,
      proof: () => { let climbed = 0, at: number = list[low]; const s = E / 1000; while (at < list[up] - s / 2) { at += s; climbed += s; } return climbed; },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 3);
    if (kind === 0) {
      const L = r.pick([0.8, 1, 1.5, 2, 2.5, 3]), e = round(LOWEST / L ** 2, 3), low = r.pick([1, 1, 2, 2, 3]), up = low + r.pick([1, 1, 2, 3]), takes = r.chance(0.4), units = up * up - low * low, E = units * e;
      return {
        question: `An electron is shut in a box ${L} nm long. Its lowest energy is ${num(e)} eV, and step n has n² times as much. ${takes ? `Light lifts it from step ${low} to step ${up}` : `It falls from step ${up} to step ${low}`}. How many eV ${takes ? "did the photon bring" : "does the photon carry"}?`,
        right: { value: E, why: `Step ${up} has ${up * up} units and step ${low} has ${low * low}. The difference is ${units} units, and ${units} × ${num(e)} = ${num(E)} eV.` },
        wrong: [
          { value: up * up * e, why: `That is the whole energy of step ${up}. But the electron has something on step ${low} as well, ${low * low === 1 ? "one unit" : `${low * low} units`}.`, mistake: "step-for-jump", work: [`${up * up} × ${num(e)} = ${num(up * up * e)}`] },
          { value: (up - low) ** 2 * e, why: `You subtracted first and squared afterwards. The energies are the squares, so square first: ${up * up} − ${low * low}.`, mistake: "lost-square", work: [`(${up} − ${low})² × ${num(e)} = ${num((up - low) ** 2 * e)}`] },
          { value: (up + low) * e === E ? (up * up + low * low) * e : (up - low) * e, why: (up + low) * e === E ? "You added the two steps. The light carries only the difference." : `You counted steps as if they were equally high. They stand at 1, 4, 9 and 16 units.`, mistake: (up + low) * e === E ? "step-for-jump" : "lost-square", work: [(up + low) * e === E ? `(${up * up} + ${low * low}) × ${num(e)} = ${num((up * up + low * low) * e)}` : `(${up} − ${low}) × ${num(e)} = ${num((up - low) * e)}`] },
        ],
        typed: { unit: "eV", hint: `Count in units of the lowest energy. How many units has step ${up}, and how many has step ${low}?` },
        solution: [`Count in units of the lowest energy, ${num(e)} eV.`, `Step ${up} stands at ${up}² = ${up * up}, step ${low} at ${low}² = ${low * low}.`, `The jump is ${up * up} − ${low * low} = ${units} units.`, `${units} × ${num(e)} = ${num(E)} eV.`],
        sense: `${E >= 1.6 && E <= 3.2 ? "That is light which you can see." : E > 3.2 ? "That is ultraviolet light." : "That is infrared light."} In a smaller box the same jump would give bluer light.`,
        proof: () => boxEnergy(up, L) - boxEnergy(low, L),
      };
    }
    if (kind === 1) {
      const L = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1.5, 2, 2.5, 3, 4, 5]), e = LOWEST / L ** 2;
      return {
        question: `In a box 1 nm long the lowest energy of an electron is 0.376 eV. How much is it in a box ${L} nm long, in eV?`,
        right: { value: e, why: `The energy goes with 1/L². So it is 0.376 / ${L}² = 0.376 / ${num(round(L * L, 5))} = ${num(e)} eV.` },
        wrong: [
          { value: LOWEST / L, why: "You divided by the length only once. The momentum goes with 1/L, and the energy with its square.", mistake: "lost-square", work: [`0.376 / ${L} = ${num(LOWEST / L)}`] },
          { value: LOWEST * L * L, why: "You multiplied. But in a smaller box the wave is shorter, and the energy is larger.", mistake: "wrong-way", work: [`0.376 × ${num(round(L * L, 5))} = ${num(LOWEST * L * L)}`] },
          { value: LOWEST * L, why: "A larger box does not mean more energy. It means a longer wave, less momentum and less energy.", mistake: "wrong-way", work: [`0.376 × ${L} = ${num(LOWEST * L)}`] },
        ],
        typed: { unit: "eV", hint: "How does the wavelength change with the box? Then the momentum, then the energy." },
        solution: [`The box is ${L < 1 ? "shorter" : "longer"}: ${L} times 1 nm. The longest wave that fits is also ${L} times as long.`, `The momentum h/λ is then 1/${L} of what it was, and the energy p²/2m is 1/${L}² of it.`, `0.376 / ${num(round(L * L, 5))} = ${num(e)} eV.`],
        sense: L < 1 ? "Less room, more energy. It is the same price that keeps atoms from shrinking." : "More room, less energy. In a box as large as a room the steps would be so close that nobody could tell them apart.",
        proof: () => boxEnergy(1, L),
      };
    }
    if (kind === 2) {
      const [gas, a, b, unit] = r.pick([["hydrogen", 457, 2467, "THz"], ["a strange new material", 300, 420, "THz"], ["a dye", 390, 510, "THz"], ["an unknown element", 240, 560, "THz"], ["helium that has lost one electron", 1828, 9868, "THz"], ["a hot vapor", 350, 610, "THz"], ["a glowing crystal", 180, 430, "THz"]] as const), direct = r.chance(0.6), right = direct ? a + b : b;
      return {
        question: direct
          ? `In the light of ${gas} there is a line at ${num(a)} ${unit} from the fall from step 3 to step 2, and one at ${num(b)} ${unit} from step 2 to step 1. Which frequency has the light of a direct fall from step 3 to step 1, in ${unit}?`
          : `In the light of ${gas} there is a line at ${num(a + b)} ${unit} from the fall from step 3 to step 1, and one at ${num(a)} ${unit} from step 3 to step 2. Which frequency has the light of the fall from step 2 to step 1, in ${unit}?`,
        right: { value: right, why: direct ? `The energies add up: E₃ − E₂ and E₂ − E₁ make E₃ − E₁. And energy is h times frequency, so ${num(a)} + ${num(b)} = ${num(a + b)}.` : `The long fall is the two short ones together. So what is missing is ${num(a + b)} − ${num(a)} = ${num(b)}.` },
        wrong: direct
          ? [
            { value: Math.abs(b - a), why: "You took the difference. But the direct fall is deeper than each of the two parts, so its light has the highest frequency.", mistake: "step-for-jump", work: [`${num(Math.max(a, b))} − ${num(Math.min(a, b))} = ${num(Math.abs(b - a))}`] },
            { value: (a + b) / 2, why: "That is the average. The two falls come one after the other, so their energies add up.", mistake: "only-half", work: [`(${num(a)} + ${num(b)}) / 2 = ${num((a + b) / 2)}`] },
            { value: b, why: "That is only the second part of the way. The fall from 3 to 2 belongs to it as well.", mistake: "one-side", work: [`from 2 to 1: ${num(b)}`] },
          ]
          : [
            { value: 2 * a + b, why: "You added the two. But the fall from 2 to 1 is a part of the long one, so it must give less than the long one.", mistake: "step-for-jump", work: [`${num(a + b)} + ${num(a)} = ${num(2 * a + b)}`] },
            { value: a + b, why: "That is the whole fall from 3 to 1. The question asks for its second part.", mistake: "stopped-early", work: [`from 3 to 1: ${num(a + b)}`] },
            { value: a, why: "That is the first part of the way. The second part need not be equally large.", mistake: "one-side", work: [`from 3 to 2: ${num(a)}`] },
          ],
        typed: { unit, hint: "Think of stairs. Two falls, one after the other, end where the direct fall ends." },
        solution: ["Each photon carries the difference of two steps, h f.", "(E₃ − E₂) + (E₂ − E₁) = E₃ − E₁, for E₂ drops out.", direct ? `So the frequencies add up as well: ${num(a)} + ${num(b)} = ${num(a + b)} ${unit}.` : `So the missing one is the difference: ${num(a + b)} − ${num(a)} = ${num(b)} ${unit}.`],
        sense: "People found such sums in the light of many gases long before anybody knew about steps.",
        proof: () => { const ground = -7000, two = ground + b, three = two + a; return direct ? three - ground : two - ground; },
      };
    }
    const [name, t, words] = r.pick([["An excited atom", 1e-8, "10⁻⁸ seconds"], ["The upper step of a hydrogen atom", 1.6e-9, "1.6 × 10⁻⁹ seconds"], ["The upper step of a sodium atom", 1.6e-8, "1.6 × 10⁻⁸ seconds"], ["An excited molecule of a dye", 4e-9, "4 × 10⁻⁹ seconds"], ["An atom that is struck again and again by others", 2e-11, "2 × 10⁻¹¹ seconds"], ["A state inside an excited atom", 5e-15, "5 × 10⁻¹⁵ seconds"], ["An excited electron in a grain of glowing paint", 2e-8, "2 × 10⁻⁸ seconds"], ["An excited nucleus", 1.4e-7, "1.4 × 10⁻⁷ seconds"], ["A short-lived step of an atom", 3e-12, "3 × 10⁻¹² seconds"]] as const), E = 6.58e-16 / t, tens = Math.floor(Math.log10(E) + 1e-9), unit = 10 ** tens;
    return {
      question: `${name} lasts only about ${words}. By about how much is the energy of this step blurred, in units of 10${raised(tens)} eV? (ħ = 6.58 × 10⁻¹⁶ eV s.)`,
      right: { value: E / unit, why: `The blur is about ħ/Δt = 6.58 × 10⁻¹⁶ / (${words.replace(" seconds", "")}) = ${num(E)} eV.` },
      wrong: [
        { value: (TAU * E) / unit, why: "You used h. As long as the arrows are less than about one radian apart, nobody can tell the energies apart, and one radian goes with ħ.", mistake: "h-or-hbar", work: [`4.14 × 10⁻¹⁵ / Δt = ${num(TAU * E)} eV`] },
        { value: (6.58e-16 * t) / 10 ** Math.floor(Math.log10(6.58e-16 * t) + 1e-9), why: "You multiplied by the time. Then a step that lasts forever would be the most blurred one, and in truth it is perfectly sharp.", mistake: "wrong-way", work: [`6.58 × 10⁻¹⁶ × ${words.replace(" seconds", "")} = ${num(6.58e-16 * t)}`] },
        { value: E / unit / 10, why: "The digits are right, but a power of ten got lost in the division.", mistake: "power-of-ten", work: [`taken as ${num(E / 10)} eV`] },
      ],
      typed: { unit: `× 10${raised(tens)} eV`, hint: "It is the argument of the short lump, with time in place of length and energy in place of momentum." },
      solution: ["An energy is a rate of turning, ħ ω. To know a rate well, you have to watch for a long time.", `After Δt, two arrows whose rates differ by Δω are Δω Δt radians apart. Below about 1 radian nobody can tell them apart, so ω is blurred by about 1/Δt.`, `The energy is ħ ω, so it is blurred by about ħ/Δt = 6.58 × 10⁻¹⁶ / (${words.replace(" seconds", "")}) = ${num(E)} eV.`],
      sense: `The light itself carries ${name.includes("nucleus") ? "thousands of" : name.includes("inside") ? "hundreds of" : "a few"} eV, so the blur is small beside it.`,
      proof: () => solve((e) => (e / 6.58e-16) * t - 1, E / 100, E * 100) / unit,
    };
  }
  const kind = r.int(0, 3);
  if (kind === 0) {
    const [look, E] = r.pick([["red", 1.9], ["orange", 2.05], ["yellow", 2.12], ["green", 2.35], ["blue-green", 2.5], ["blue", 2.7], ["infrared", 0.8], ["infrared", 1.2]] as const), [up, low] = r.pick([[2, 1], [2, 1], [3, 2], [3, 1]] as const), units = up * up - low * low, L = Math.sqrt((units * LOWEST) / E);
    return {
      question: `Tiny grains of one and the same material glow in different colors, according to their size. Treat a grain as a box for one electron: 1 nm long, its lowest energy would be 0.376 eV. How long is the box if the fall from step ${up} to step ${low} gives ${look} light of ${E} eV? Answer in nm.`,
      right: { value: L, why: `The jump is ${up * up} − ${low * low} = ${units} units, so the unit is ${E} / ${units} = ${num(E / units)} eV. That is 0.376/L², so L = √(0.376 / ${num(E / units)}) = ${num(L)} nm.` },
      wrong: [
        { value: Math.sqrt((up * up * LOWEST) / E), why: `You took the whole energy of step ${up} for the light. The electron keeps ${low * low === 1 ? "one unit" : `${low * low} units`} on step ${low}.`, mistake: "step-for-jump", work: [`L = √(${up * up} × 0.376 / ${E}) = ${num(Math.sqrt((up * up * LOWEST) / E))}`] },
        { value: L * L, why: "That is L². The energy goes with 1/L², so take the root at the end.", mistake: "lost-square", work: [`${units} × 0.376 / ${E} = ${num(L * L)}`] },
        { value: 1 / L, why: "The fraction stands on its head. A larger energy belongs to a smaller box.", mistake: "wrong-way", work: [`√(${E} / (${units} × 0.376)) = ${num(1 / L)}`] },
      ],
      typed: { unit: "nm", hint: "How many units is the jump? From that you get the lowest energy in this box, and then its length." },
      solution: [`In units of the lowest energy the jump is ${up}² − ${low}² = ${units}.`, `So the lowest energy in this box is ${E} / ${units} = ${mid(E / units)} eV.`, "It is 0.376 eV in a box of 1 nm and goes with 1/L².", `L² = 0.376 / ${mid(E / units)} = ${mid(L * L)}, and L = ${num(L)} nm.`],
      sense: `${E > 2.3 ? "Bluer light, smaller box." : "Redder light, larger box."} Real grains are a few nanometers wide, for in them the electron moves as if it were lighter, and the material has a gap of its own.`,
      proof: () => solve((q) => boxEnergy(up, q) - boxEnergy(low, q) - E, 0.1, 10),
    };
  }
  if (kind === 1) {
    const N = r.pick([4, 6, 8, 10, 12]), L = round(0.14 * (N + 1) + r.pick([0, 0.05, 0.1]), 2), e = LOWEST / L ** 2, half = N / 2, E = (N + 1) * e, wave = 1240 / E, color = r.chance(0.5);
    return {
      question: `In a long dye molecule ${N} electrons run freely along a chain of atoms, as in a box ${L} nm long. Each step has room for two of them, one for each direction of the spin. The molecule is at its lowest energy. ${color ? "What is the smallest photon energy that can lift an electron to a free step, in eV?" : "Light of which wavelength, in nm, just lifts one of them to a free step?"} (One electron alone in a box of 1 nm has at least 0.376 eV${color ? "" : ", and λ = 1,240/E in nm and eV"}.)`,
      right: { value: color ? E : wave, why: `Two on each step fill ${half} steps. The shortest way up is from step ${half} to step ${half + 1}: ${(half + 1) ** 2} − ${half ** 2} = ${N + 1} units of ${mid(e)} eV, or ${num(E)} eV.${color ? "" : ` That is light of ${num(wave)} nm.`}` },
      wrong: ([
        [3 * e, "You lifted an electron from step 1 to step 2. But step 2 is full, and the third one of a kind has no room there.", "one-side", `(4 − 1) × ${mid(e)} = ${num(3 * e)} eV`],
        [(2 * N + 1) * e, `You gave each electron a step of its own. With two directions of spin there is room for two, so only ${half} steps are full.`, "only-half", `${(N + 1) ** 2} − ${N * N} = ${2 * N + 1} units`],
        [(half + 1) ** 2 * e, `That is the whole energy of step ${half + 1}. The electron had ${half ** 2} units already, on step ${half}.`, "step-for-jump", `${(half + 1) ** 2} × ${mid(e)} = ${num(round((half + 1) ** 2 * e, 3))} eV`],
      ] as const).map(([v, why, mistake, line]) => ({ value: color ? v : 1240 / v, why, mistake, work: [line, ...(color ? [] : [`1,240 / ${mid(v)} = ${num(round(1240 / v, 3))} nm`])] })),
      typed: { unit: color ? "eV" : "nm", hint: "Fill the steps from below, two electrons on each. Which one is the highest full step?" },
      solution: [`A box of ${L} nm has a lowest energy of 0.376 / ${L}² = ${mid(e)} eV. The steps stand at 1, 4, 9 and so on times that.`, `Fill them from below with two on each step: ${N} electrons fill ${half} steps.`, `The nearest free step is number ${half + 1}. The jump is ${(half + 1) ** 2} − ${half ** 2} = ${N + 1} units.`, `${N + 1} × ${mid(e)} = ${mid(E)} eV.`, ...(color ? [] : [`λ = 1,240 / ${mid(E)} = ${num(round(wave, 3))} nm.`])],
      sense: wave > 387 && wave < 775 ? "That is light which we can see. The dye takes it out of white light, and so it looks colored. Longer molecules take redder light." : wave >= 775 ? "That is infrared. A shorter molecule would take visible light, and then we would see a color." : "That is ultraviolet, so this one looks colorless. Longer molecules reach visible light, and those are the dyes.",
      proof: () => { const places: number[] = []; for (let n = 1; n <= N + 3; n++) places.push(boxEnergy(n, L), boxEnergy(n, L)); const jump = Math.min(...places.slice(N).map((q) => q - places[N - 1])); return color ? jump : 1240 / jump; },
    };
  }
  if (kind === 2) {
    const [who, times, L, unitText, unit] = r.pick([["a proton in a nucleus, 1,836 times as heavy as an electron,", 1836, r.pick([5, 6, 8, 10, 12]) * 1e-6, "million eV", 1e6], ["a neutron in a nucleus, 1,839 times as heavy as an electron,", 1839, r.pick([5, 7, 9, 10]) * 1e-6, "million eV", 1e6], ["a hydrogen atom in a tiny cage of a crystal, 1,837 times as heavy as an electron,", 1837, r.pick([0.05, 0.08, 0.1, 0.15]), "thousandths of an eV", 1e-3], ["a helium atom in a tiny cage of a crystal, 7,300 times as heavy as an electron,", 7300, r.pick([0.05, 0.08, 0.1]), "thousandths of an eV", 1e-3]] as const), E = LOWEST / times / L ** 2, jump = r.chance(0.4), right = ((jump ? 3 : 1) * E) / unit;
    return {
      question: `An electron in a box of 1 nm has a lowest energy of 0.376 eV. Now think of ${who} shut in a box ${num(L)} nm long. ${jump ? "How much energy lifts it from the first to the second step" : "What is its lowest energy"}, in ${unitText}? (The energy is n² h²/(8 m L²).)`,
      right: { value: right, why: `The mass makes it ${num(times)} times smaller, and the box makes it 1/(${num(L)})² = ${num(1 / L ** 2)} times ${L < 1 ? "larger" : "smaller"}. ${jump ? "The jump from 1 to 2 is 3 units. " : ""}In all ${num(right * unit)} eV.` },
      wrong: [
        { value: right * times, why: "You left out the mass. A heavy particle pays less for little room, for m stands below.", mistake: "one-side", work: [`0.376 / (${num(L)})² = ${num(LOWEST / L ** 2)} eV`] },
        { value: right * L, why: "You divided by the length only once. The energy goes with 1/L².", mistake: "lost-square", work: [`0.376 / (${num(times)} × ${num(L)}) = ${num(LOWEST / times / L)} eV`] },
        { value: jump ? right / 3 : right * 4, why: jump ? "That is the lowest step. From there to the second step it is 4 − 1 = 3 units." : "That is the second step. The question asks for the lowest one, with n = 1.", mistake: "stopped-early", work: [`${jump ? "1 unit" : "4 units"}: ${num(((jump ? right / 3 : right * 4) * unit))} eV`] },
      ],
      typed: { unit: unitText, hint: "Two things differ from the electron: the mass and the length. Which way, and with which power, does each of them change the energy?" },
      solution: ["In n² h²/(8 m L²) both the mass and L² stand below.", `The mass is ${num(times)} times as large: 0.376 / ${num(times)} = ${mid(LOWEST / times)} eV, if the box were 1 nm.`, `The box is ${num(L)} nm long: divide by (${num(L)})² = ${num(L * L)}. That gives ${mid(E)} eV.`, ...(jump ? [`From the first to the second step it is 4 − 1 = 3 units: ${num(3 * E)} eV.`] : []), `That is ${num(right)} ${unitText}.`],
      sense: unit === 1e6 ? "Millions of eV, where atoms have only a few. That is why nuclei send out gamma rays, and why nuclear reactions give so much more energy than fire." : `The warmth of a room gives about 25 thousandths of an eV. ${3 * E > 0.05 ? "The first jump, 3 units, is more than that, so even in a warm room the atom is mostly on its lowest step." : "The first jump, 3 units, is not much more or even less than that, so these steps show clearly only in the cold."}`,
      proof: () => { const E1 = (6.626e-34 / (2 * L * 1e-9)) ** 2 / (2 * times * 9.109e-31) / eV; return ((jump ? 3 : 1) * E1) / unit; },
    };
  }
  const [gas, a, b] = r.pick([["hydrogen", 656, 122], ["a glowing gas", 600, 400], ["a glowing gas", 700, 300], ["a glowing vapor", 580, 420], ["a glowing vapor", 1200, 400], ["an unknown element", 500, 250], ["an unknown element", 800, 200], ["a new material", 650, 450]] as const), wave = 1 / (1 / a + 1 / b);
  return {
    question: `When atoms of ${gas} fall from step 3 to step 2, they send out light with waves of ${num(a)} nm, and from step 2 to step 1 waves of ${b} nm. How long are the waves when an atom falls from step 3 straight to step 1, in nm? (A photon with waves of λ nm carries 1,240/λ eV.)`,
    right: { value: wave, why: `The energies add, not the wavelengths: 1,240/${num(a)} + 1,240/${b} = ${mid(1240 / a)} + ${mid(1240 / b)} = ${mid(1240 / wave)} eV. And 1,240 / ${mid(1240 / wave)} = ${num(wave)} nm.` },
    wrong: [
      { value: a + b, why: "You added the wavelengths. But the direct fall frees the most energy, and more energy means shorter waves, not longer ones.", mistake: "wrong-way", work: [`${num(a)} + ${b} = ${num(a + b)}`] },
      { value: a - b, why: "Wavelengths do not subtract either. The energies are what fits together like stairs, and a long wave stands for a small energy.", mistake: "wrong-way", work: [`${num(a)} − ${b} = ${a - b}`] },
      { value: 1 / (1 / b - 1 / a), why: "You took the difference of the two energies. But the direct fall is both falls together.", mistake: "step-for-jump", work: [`${mid(1240 / b)} − ${mid(1240 / a)} = ${num(1240 / b - 1240 / a)} eV`, `1,240 / ${num(1240 / b - 1240 / a)} = ${num(round(1 / (1 / b - 1 / a), 3))} nm`] },
    ],
    typed: { unit: "nm", hint: "What fits together like stairs, the wavelengths or the energies?" },
    solution: ["Falls add up like stairs, and what adds up is the energy.", `From 3 to 2: 1,240 / ${num(a)} = ${mid(1240 / a)} eV. From 2 to 1: 1,240 / ${b} = ${mid(1240 / b)} eV.`, `From 3 to 1: ${mid(1240 / a)} + ${mid(1240 / b)} = ${mid(1240 / wave)} eV.`, `Back to a wavelength: 1,240 / ${mid(1240 / wave)} = ${num(wave)} nm.`],
    sense: `It is shorter than both, ${num(a)} and ${b} nm, as it must be for the deepest fall.`,
    proof: () => { const swings = 2.998e17 / a + 2.998e17 / b; return 2.998e17 / swings; },
  };
};

// ---------- Situations without calculations ----------

const PARTICLES = ["an electron", "a neutron", "a proton", "a helium atom"] as const;
type Cases = Record<Level, (Case | ((r: Random) => Case))[]>;

const forbidden: Cases = {
  1: [
    (r) => {
      const thing = r.pick(PARTICLES);
      return {
        question: `Which of these does the uncertainty principle forbid for ${thing}?`,
        right: ["That its place and its momentum are both sharp from now on", "A sharp place needs very different waves, and different waves are different momenta. No preparation can give both."],
        wrong: [
          ["That you measure its place as exactly as you like", "That is allowed. The price is that its momentum is wide open afterwards.", "one-side"],
          ["That you work out afterwards how fast it flew between two marks", "That is allowed, and as exactly as you like. Such a number describes a flight that is over.", "past-is-future"],
        ],
        solution: ["The principle joins two spreads: Δx Δp is at least ħ/2.", "One of them alone may be as small as you like, if the other one is large.", "It speaks about what comes next. A flight that is over is no forecast.", "So only one thing is forbidden: both sharp, from now on."],
        sense: "A crystal can sort out neutrons with a very exact momentum. Nobody can say where along the beam each of them is.",
        because: "A lump that is short and has only one wavelength does not exist, just as no clap of the hands has an exact pitch.",
      };
    },
    (r) => {
      const [trace, when] = r.pick([["A piece of mica holds a track that a bit of a splitting uranium atom scratched into it 80 million years ago", "80 million years ago"], ["A meteorite carries the tiny track of a particle that crossed it a billion years ago, far from any planet", "a billion years ago"], ["A forgotten photographic plate from 1930 is developed today and shows a dark line", "in 1930"]] as const);
      return {
        question: `${trace}. Nobody has seen it until now. When did it happen that the particle was there?`,
        right: [capital(when), "The particle left its mark at that moment. A mark needs no spectator."],
        wrong: [
          ["Today, when somebody looked at it for the first time", "The one who looks finds a mark that was made long ago. The rules for the chances never mention a person.", "unseen-is-unreal"],
          ["At no time, for what nobody sees has not really happened", "The mark is there, and it was there yesterday. Craters on the far side of the Moon are just as real.", "unseen-is-unreal"],
        ],
        solution: ["Ask for the mark: when was it made?", `The particle changed the material ${when}, and the change has stayed.`, "Quantum mechanics cares about such marks, not about minds."],
        sense: "Geologists even use such tracks to find out how old a stone is. They could not, if tracks came about by looking.",
        because: "Two people who look on different days find the same track, so it cannot have been made by either of them.",
      };
    },
    (r) => {
      const [thing, shows] = r.pick([["an amplitude", "the size of atoms and the colors of their light"], ["an electric field", "how charges are pushed"], ["the energy of a hot stone", "how much water it can warm up"], ["a wave of matter", "at which angles a crystal throws a beam"]] as const);
      return {
        question: `Nobody has ever seen ${thing}. What makes it a good idea in physics all the same?`,
        right: ["Things follow from it that can be checked", `From it you can work out ${shows}, and compare that with what is measured.`],
        wrong: [
          ["Some day a better microscope will show it", "It is not a matter of size or of tools. What can be seen are only its consequences.", "bad-tools"],
          ["Nothing does, for science may speak only of what can be seen", "Then the wind would have to go as well, and most of physics with it. An idea may be invisible if what follows from it is not.", "unseen-is-unreal"],
        ],
        solution: ["Ideas are free. Nobody has to be able to see them.", `What counts is that something follows. Here it is ${shows}.`, "That can be compared with experiments. If it were wrong, we would find out."],
        sense: "An idea from which nothing follows could never turn out wrong. Such an idea does not help anybody.",
        because: "Suppose it were thrown out. Then all those predictions, which come true again and again, would hang in the air without a reason.",
      };
    },
    {
      question: "In the old physics, too, one disturbs a thing a little by measuring it. What is new in quantum mechanics?",
      right: ["The disturbance has a smallest size, and no skill gets below it", "Before, one thought that a gentler hand could make it as small as one liked."],
      wrong: [
        ["Nothing is new, for a good enough tool disturbs as little as you like", "Just that has turned out to be wrong. There is a limit that does not depend on the tool.", "bad-tools"],
        ["Only that somebody has to be watching", "A grain of dust or a crystal disturbs just as much as a person with an instrument.", "unseen-is-unreal"],
      ],
      solution: ["A thermometer cools the soup a little. That was always known.", "The old idea was: with a smaller thermometer the effect gets as small as you like.", "The new thing is a floor, set by ħ. Below that, no tool and no trick can get."],
      sense: "For soup the floor is so low that no cook will ever notice it. For an electron it is everything.",
      because: "If the disturbance could be made as small as one liked, one could follow an electron through two slits and still have stripes. Every attempt has failed.",
    },
    (r) => {
      const who = r.pick(PEOPLE), what = r.pick(["the place", "the momentum"]), other = what === "the place" ? "the momentum" : "the place";
      return {
        question: `${who} wants to know only ${what} of an electron, but very exactly, and does not care about ${other}. Is that allowed?`,
        right: [`Yes, and then ${other} is very uncertain`, "The limit is for the product of the two spreads. One may be tiny if the other is large."],
        wrong: [
          [`No, ${what} alone can never be sharper than ħ/2`, "ħ/2 is the limit for the two spreads multiplied. One of them alone has no limit.", "one-side"],
          [`Yes, and ${other} is not touched by that`, "The two hang together. The sharper the one, the wider the other must be.", "one-side"],
        ],
        solution: ["Δx Δp is at least ħ/2. That is a rule for the product.", `Make the spread of ${what} as small as you like.`, `Then the spread of ${other} must be large enough to keep the product above ħ/2.`],
        sense: "It is like a seesaw: you may push down one end as far as you like, and the other end goes up.",
        because: what === "the place" ? "A very short lump of waves can be built. It only takes waves with a wide range of wavelengths." : "A very long train of even waves can be built. It has nearly one wavelength, and it is spread out over a long stretch.",
      };
    },
  ],
  2: [
    (r) => {
      const who = r.pick(PEOPLE), thing = r.pick(["A neutron", "An electron", "A helium atom"]), far = r.pick([5, 20, 50, 200]);
      return {
        question: `${thing} passes a tiny hole and is caught by a small detector ${far} m away. From the way and the time ${who} works out its momentum to one part in a million. "Now I know its place and its momentum", says ${who}. What can be said about the next second?`,
        right: ["Hardly anything, for the detector has made its momentum uncertain again", "The number is right, but it belongs to a flight that is over. Being caught in a small place costs a wide spread of momentum."],
        wrong: [
          ["It will go on with exactly the momentum that was worked out", "That momentum was the one before the detector. Since then something has happened: it was caught in a small place.", "past-is-future"],
          ["Nothing, because the clock and the ruler were not exact enough", "They may be perfect. The numbers are good, but they are about the past.", "bad-tools"],
        ],
        solution: ["Two marks and a time give the momentum on the way between them. There is no limit to that.", "But the second mark has ended that flight. It pressed the particle into a small place.", "From then on its place is sharp, so its momentum is wide open."],
        sense: "Knowing exactly how fast a guest came to your door does not tell you when the guest will leave.",
        because: "Do it again with many particles. After the detector they fly off in all directions, though each had an exactly known momentum before it.",
      };
    },
    (r) => {
      const [event, mark] = r.pick([["Lightning strikes on the night side of Jupiter, and no spacecraft is near", "a changed patch of gas"], ["A million years ago a stone hit the far side of the Moon", "a crater"], ["Deep in the sea a hot spring bursts open, where no one has ever been", "a new chimney of stone"], ["An atom decays inside a rock, two miles under the ground", "a tiny flaw in the crystal"]] as const);
      return {
        question: `${event}. Somebody claims: "According to quantum mechanics it is not decided whether it happened, as long as nobody looks." What is the best answer?`,
        right: ["It leaves a mark, and marks do not wait for people", `There is ${mark}. The rules for working out a chance ask about marks, and never about a person.`],
        wrong: [
          ["That is right, for only a person can make it real", "The world got along without people for billions of years. The rules of quantum mechanics do not mention them.", "unseen-is-unreal"],
          ["It is undecided until a good enough instrument is pointed at it", "The instrument would find a mark that was already there. What happened does not depend on our tools.", "bad-tools"],
        ],
        solution: ["Ask what is left behind.", `Here it is ${mark}, whether or not anybody ever finds it.`, "Two ways can add up like waves only as long as nothing at all tells them apart. A mark tells them apart."],
        sense: "People still argue about how one definite mark comes out of many possible ones. But nobody finds a place for a spectator in the calculations.",
        because: "Put a camera in place of a person, or a stone in place of a camera: the chances come out the same.",
      };
    },
    (r) => {
      const [n, two] = r.pick([[100, "10,000"], [50, "2,500"], [200, "40,000"], [1000, "1,000,000"], [20, "400"]] as const), what = r.pick(["electrons in a box", "helium atoms in a trap", "particles in a room"]), plain = n === 1000 ? "2,000" : String(2 * n);
      return {
        question: `You mark ${num(n)} places. For one particle there is one arrow at each place, so ${num(n)} arrows. How many arrows describe two ${what} together?`,
        right: [`${two}, one for each pair of places`, `There is an arrow for "the first here and the second there". For each of ${num(n)} places of the first there are ${num(n)} for the second.`],
        wrong: [
          [`${plain}, one at each place for each particle`, "That would be two separate waves in the room. But the arrow depends on both places at once, so there are far more.", "daily-picture"],
          [`${num(n)}, one at each place for both together`, "That would be one wave filling the room, like sound. Then it could not say where the second one is when the first one is here.", "daily-picture"],
        ],
        solution: ["The question an arrow answers is: how likely is it to find the first one here and the second one there?", `For the first there are ${num(n)} places. For each of these there are ${num(n)} places for the second.`, `${num(n)} × ${num(n)} = ${two} arrows.`],
        sense: `With three particles there would be ${num(n)} times as many again. This is why even large computers can follow only a few electrons exactly.`,
        because: "Two particles may be linked: whenever the first is on the left, the second is on the right. A single wave in the room has no way to say that.",
      };
    },
    (r) => {
      const [ball, m] = r.pick([["a football", "half a kilogram"], ["a marble", "5 grams"], ["a car", "a ton"], ["a flying bee", "a tenth of a gram"]] as const);
      return {
        question: `Why does nobody notice the uncertainty principle on ${ball}?`,
        right: ["It holds there too, but the spread is far too small to notice", `The spread of speed is ħ/(2 m Δx). With ${m} in the place of an electron's mass, it is a tiny fraction of anything one could measure.`],
        wrong: [
          ["It holds only for very small things such as electrons and atoms", "There is no border line. The same rule holds for everything, but ħ is small and the mass is large.", "daily-picture"],
          ["Because people look at such things all the time", "Looking has nothing to do with it. In the dark it is just as small.", "unseen-is-unreal"],
        ],
        solution: ["The rule Δx Δp ≥ ħ/2 holds for everything.", "For the speed you divide by the mass, and that is huge compared with an electron's.", "What is left is far below anything that shaking air or light does to it."],
        sense: "For a speck of dust it comes to 5 × 10⁻²⁰ m/s. In the whole age of the universe that would add up to about two centimeters.",
        because: "Make the thing lighter, step by step, and the effect grows evenly, from dust over viruses to atoms. Nowhere does a new rule begin.",
      };
    },
    (r) => {
      const game = r.pick(["the balls in a lottery drum", "a pair of dice in a cup", "a ball on a pinball table"]);
      return {
        question: `Think of ${game}. Suppose Newton's laws were exactly right and there were no quantum mechanics. Could the outcome be worked out beforehand?`,
        right: ["In principle yes, in practice never, for tiny errors grow", "An error the size of an atom becomes ten times larger at each knock. After nine or ten knocks it is as large as the ball."],
        wrong: [
          ["Yes, one would need only a good computer", "The computer would have to know the start better than the size of an atom. No measurement of a ball can give it that.", "bad-tools"],
          ["Yes, as soon as every ball is measured with a good microscope", "Ten times better at the start buys you just one more knock. That race cannot be won.", "bad-tools"],
        ],
        solution: ["In the old laws the same start leads to the same end.", "But two starts that are almost the same soon lead to different ends, for each knock makes the difference about ten times larger.", "After about ten knocks nothing is left of the forecast. So chance ruled there long before quantum mechanics."],
        sense: "What quantum mechanics has added: now even perfect knowledge of the start gives only odds.",
        because: "The same drum has been filled and watched for decades, and nobody has ever been able to foretell a draw.",
      };
    },
  ],
  3: [
    (r) => {
      const n = r.pick([200, 500, 1000]), thing = r.pick(["electrons", "neutrons", "helium atoms"]);
      return {
        question: `One after the other, ${num(n)} ${thing} go through the same pinhole and hit a plate far away. From the marks and the times the sideways momentum of each one on its way is worked out, very exactly. What does the list of ${num(n)} numbers look like?`,
        right: ["Each number is exact, but they differ widely", "The pinhole fixes the place, so the momenta after it are spread, at least as widely as the principle asks. Each flight tells which one it was in this case."],
        wrong: [
          ["All the numbers are the same, because each one is exact", "Exact does not mean equal. Each flight is known afterwards, and no one could have foretold it.", "past-is-future"],
          ["They differ only because the hole and the plate shake a little", "You may bolt everything down. The spread stays, and it is the larger the smaller the hole is.", "bad-tools"],
        ],
        solution: ["In the pinhole the sideways place is known to the width w of the hole.", "So the sideways momentum behind it is spread by about h/w, much more than ħ/2 divided by w.", "Each single flight is over when it reaches the plate, and may be known exactly.", "The spread shows itself when you compare many flights that were prepared in the same way."],
        sense: "That is how the principle is tested in a laboratory: not with one particle, but with the list of many.",
        because: "The marks on the plate form a wide band. If all the momenta were equal, they would lie on one point.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), thing = r.pick(["neutrons", "electrons"]);
      return {
        question: `${who} has a clever plan. First a perfect crystal picks out ${thing} with a very exact momentum. Then they go through a tiny pinhole, which fixes their place. "So behind the pinhole I have both", says ${who}. What is wrong?`,
        right: ["The pinhole gives them a new spread of momentum", "Fixing the place changes the wave, so the old value no longer holds. What the crystal had prepared is gone behind the hole."],
        wrong: [
          ["Nothing, the crystal gives the momentum and the hole gives the place", "The momentum was exact before the hole. It is a number about the past once the wave has been squeezed through.", "past-is-future"],
          ["Only that pinholes and crystals are never perfect", "Take perfect ones. The narrower the hole, the wider the fan behind it, and that is the wave's own doing.", "bad-tools"],
        ],
        solution: ["Behind the crystal the waves are long and even. The momentum is sharp, and the place is wide open.", "The pinhole cuts a small piece out of this long wave.", "A small piece of a wave is a lump, and it has many wavelengths. So the momentum is spread again.", "Turn the order around, and it is the same: the crystal would then spoil the place."],
        sense: "You would see it on a screen. Behind the hole the beam opens into a fan, and it did not do so before.",
        because: "If the plan worked, the beam behind a tiny hole would stay as thin as the hole. It has been tried with light, electrons, neutrons and whole molecules, and it always fans out.",
      };
    },
    (r) => {
      const [detail, person] = r.pick([["the screen that should show its result is unplugged", "nobody in the building knows about it"], ["the notebook in which it writes is burnt unread", "nobody ever learns what it found"], ["the laboratory is empty over the weekend", "nobody hears it click"]] as const);
      return {
        question: `Electrons go one by one through two slits. A detector at the slits marks each one that passes, but ${detail}, and ${person}. Are there stripes on the wall?`,
        right: ["No, for the marks tell the ways apart", "What counts is that the way has left a trace somewhere, in an atom, a wire or a grain of dust. Whether anyone reads it makes no difference."],
        wrong: [
          ["Yes, because nobody knows which way they went", "Knowing is not the point. The detector has changed, and that makes the two ways different endings.", "unseen-is-unreal"],
          ["Only as long as nobody looks at the wall", "The pattern is in the dots on the wall. It does not wait for an audience either.", "unseen-is-unreal"],
        ],
        solution: ["Two ways can interfere only if nothing in the world tells them apart.", "Here the detector was left in a different state for each way. That tells them apart.", "So each way gives its own chance, and the chances add up without stripes. A reader makes no difference."],
        sense: "Even a single molecule of air, struck by the electron at one of the slits, is enough to wash out the stripes.",
        because: "The detector could be read next week or never. The dots on the wall are there today, and they cannot depend on what someone will do next week.",
      };
    },
    {
      question: "Neither of these two can be seen: an amplitude, and an electron that has an exact place and an exact momentum at the same time. Physics keeps one of these ideas and has dropped the other. Which one was dropped, and why?",
      right: ["Exact place and momentum, for they do not fit what we find", "A thing that cannot be measured may be dropped when the idea does not fit. The amplitude fits, and predictions follow from it."],
      wrong: [
        ["Both should go, for neither can be seen", "Being invisible is not enough to throw an idea out. The amplitude tells the size of atoms, and that can be checked.", "unseen-is-unreal"],
        ["Neither was, for better instruments will show both of them one day", "An amplitude would not show itself in any instrument, and a lump of waves has no single momentum that one could find.", "bad-tools"],
      ],
      solution: ["That nobody can see a thing is no reason to drop it. The question is what follows from it.", "From amplitudes follow sizes, colors and angles, and they come out right.", "From an exact place together with an exact momentum follows, for example, that a narrow beam stays narrow behind a slit. That comes out wrong.", "So the second idea goes, and the first one stays."],
      sense: "Physics has dropped other ideas in the same way, such as a stuff that fills all of space and carries the light.",
      because: "An idea that contradicts the fan behind a slit cannot be saved by saying that nobody looked closely enough. The fan is there for everyone to see.",
    },
    (r) => {
      const k = r.pick([10, 100]), who = r.some(PEOPLE, 2);
      return {
        question: `${who[0]} and ${who[1]} each have an electron that flies freely, and nothing touches it. ${who[0]} measures the place of the one ${k} times more exactly than ${who[1]} does with the other. Who can say better, an hour later, where that electron is then?`,
        right: [`${who[1]}, who measured more roughly`, `A place ${k} times sharper means a range of speeds ${k} times wider. After an hour the speeds decide.`],
        wrong: [
          [`${who[0]}, who measured more exactly`, "That is true for the first moment. But the exact place was paid for with very different speeds, and they carry it far apart.", "one-side"],
          ["Both equally well, for nature sets the limit for everybody", "The limit is for the product of the two spreads. How it is shared between place and momentum is up to the one who measures.", "one-side"],
        ],
        solution: [`${who[0]}'s spread of place is ${k} times smaller, so the spread of speed is ${k} times larger.`, "During an hour the place spreads by about the spread of speed times the time.", `For an electron that is far more than the small error at the start. So ${who[0]}'s forecast is about ${k} times worse.`],
        sense: "With a ball it is the other way around. There the speeds matter so little that the more exact measurement wins.",
        because: "In the graph “Let it run” the packet that starts narrow is the wider one in the end.",
      };
    },
  ],
};

const solid: Cases = {
  1: [
    (r) => {
      const [thing, action] = r.pick([["a table", "lean on"], ["a stone wall", "push against"], ["the floor", "stand on"], ["a steel door", "press against"], ["a block of ice", "sit on"]] as const);
      return {
        question: `You ${action} ${thing}, and it does not give way. What pushes back, when you look closely enough?`,
        right: ["Its electrons, which resist being squeezed into less room", "Less room means shorter waves, more momentum and more energy. You would have to supply that energy, and you feel it as a push."],
        wrong: [
          ["Its atoms, which touch each other like hard little marbles", "Then you would have to ask why marbles are hard. An atom has no hard skin, only electrons that need room.", "daily-picture"],
          ["Gravity, which holds all its parts together in one piece", "Gravity between the parts of such a small thing is far too weak. In a spaceship it would be just as hard.", "push-from-outside"],
        ],
        solution: ["Where your body and the thing meet, atoms come closer together.", "Their electrons have less room now, so they must move faster. That costs energy.", "Something that costs energy when you push is something that pushes back."],
        sense: "The resistance is so strong that each layer gives way by far less than the width of an atom. That is why you do not notice it.",
        because: "The harder you press, the closer the atoms come and the higher the price climbs, so at some depth your push and the resistance are always equal.",
      };
    },
    (r) => {
      const k = r.pick([2, 3, 4, 5, 10]), what = r.pick(["An electron", "An electron in a metal", "An electron between two atoms"]);
      return {
        question: `${what} is given less room, ${k === 2 ? "half as much" : `${k} times less`} in every direction. What happens to its energy of motion?`,
        right: [`It becomes about ${k * k} times as large`, `The spread of momentum becomes ${k} times as large, and the energy goes with its square.`],
        wrong: [
          [`It becomes about ${k} times as large`, "That is true for the momentum. The energy of motion is p²/2m, with a square.", "lost-square"],
          ["It gets smaller, because the electron can hardly move any more", "A smaller room does not calm it down. A short wave has more momentum, not less.", "wrong-way"],
          ["It stays the same, because nothing has touched it", "Nothing has to touch it. The wave that fits into the smaller room is shorter, and that is enough.", "one-side"],
        ],
        solution: [`The room is ${k} times smaller, so the waves that fit are ${k} times shorter.`, `The momentum goes with 1 over the wavelength: ${k} times as large.`, `The energy of motion is p²/2m: ${k} × ${k} = ${k * k} times as large.`],
        sense: "This is why solids resist more and more, the farther you squeeze them.",
        because: `In a box the lowest energy goes with 1 over the square of the length, and with ${k} in the place of the length factor you get ${k * k}.`,
      };
    },
    (r) => {
      const [name, count] = r.pick([["lithium", 3], ["beryllium", 4], ["sodium", 11]] as const);
      return {
        question: `An atom of ${name} has ${count} electrons. Two of them fill the lowest state, one for each direction of the spin. Where does the next one go?`,
        right: ["Into a higher state, farther out", "No two electrons may be in the same state, so it has to take the next free one, and that one costs more energy."],
        wrong: [
          ["It joins the other two in the lowest state", "That would be cheapest, and a rule of nature forbids it. Each electron needs its own state.", "one-side"],
          ["The nucleus pushes it away", "The nucleus pulls it, and with all its charges. What keeps it out is that the low state is full.", "push-from-outside"],
        ],
        solution: ["A state is one of the waves an electron can have, together with a direction of its spin.", "Each state has room for one electron. The lowest wave has two states, one for each direction of the spin.", "Both are taken. So the next electron needs another wave, and that one reaches farther out."],
        sense: "Without that rule all atoms would be small and alike, and there would be no chemistry.",
        because: "It is seen in what it takes to remove an electron: 24.6 eV for helium, whose lowest state is full, and only 5.4 eV for the outermost electron of lithium.",
      };
    },
    (r) => {
      const atom = r.pick(["iron", "carbon", "gold", "silicon"]);
      return {
        question: `In an atom of ${atom}: where is nearly all the weight, and what takes up nearly all the room?`,
        right: ["The weight is in the nucleus, and the electrons take up the room", "The nucleus is tens of thousands of times smaller across than the atom. The rest belongs to a few very light electrons."],
        wrong: [
          ["Both weight and room belong to the nucleus", "The nucleus has the weight, but it is tiny. If the atom were a stadium, it would be a pea in the middle.", "one-side"],
          ["Both are spread evenly, as in a small ball", "Then fast particles would pass every part of the atom alike. In truth a few of them bounce straight back from a tiny heavy center.", "daily-picture"],
        ],
        solution: ["A proton is about 1,800 times heavier than an electron, so the weight sits in the nucleus.", "The nucleus is held together in a tiny space.", "The electrons are light. Being kept in little room costs them much energy, so they take a lot of room."],
        sense: "That is why a solid can be mostly empty for a neutron and yet hard for your hand.",
        because: "In a = ħ²/(m e²) the mass stands below, so the light electron needs room and a heavy particle does not.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} says: "An atom is nearly empty, so it should be easy to press a stone together." What has been left out?`,
        right: ["The electrons need that room, and giving them less costs energy", "Empty is the wrong word. Wherever the electron's wave reaches, the electron can be, and a shorter wave costs more."],
        wrong: [
          ["Nothing, with a strong enough hand it would work", "It would take enormous forces. Even at the center of the Earth, iron is less than twice as dense as here.", "daily-picture"],
          ["That gravity already holds the stone as tight as it goes", "Gravity between the parts of a stone is far too weak to do anything at all to its size.", "push-from-outside"],
        ],
        solution: ["It is true that the nucleus is tiny and the electrons weigh little.", "But each electron is a wave that fills the atom. Pressed into less room, it gets shorter.", "Shorter waves mean more energy, and you have to pay it with force. So the “empty” room pushes back."],
        sense: "In dead stars gravity is strong enough to press matter into a millionth of its room. No hand and no machine can.",
        because: "If the empty room cost nothing, the atom would have shrunk by itself long ago, for the pull of the nucleus would gain energy by it.",
      };
    },
  ],
  2: [
    (r) => {
      const [thing, place] = r.pick([["A pebble", "in a spacecraft on its way to Mars"], ["A diamond", "in a space station"], ["A hammer", "far away from every star"], ["A small rock", "between the planets"]] as const);
      return {
        question: `${thing} floats ${place}, where nothing weighs anything. How hard is it there?`,
        right: ["Just as hard as on the Earth", "Its hardness comes from its electrons, which need room. Weight has no part in it."],
        wrong: [
          ["Softer, because no weight presses it together", "On the Earth its own weight presses it together only a tiny bit. That is not what makes it hard.", "push-from-outside"],
          ["It would fall apart, for gravity no longer holds it", "What holds its atoms together is electric attraction, and that goes along on the trip.", "push-from-outside"],
        ],
        solution: ["Ask what makes it hard: squeezing its electrons costs energy.", "That depends on ħ, on the electron's mass and charge, and on the kind of atoms.", "None of these changes on the way to space. So it is as hard as ever."],
        sense: "Meteorites that have never been on a planet are as hard as any stone from the garden.",
        because: "Lay a stone on its side, and its weight presses in another direction. Yet it is equally hard from every side.",
      };
    },
    (r) => {
      const [gas, liquid] = r.pick([["air", "water"], ["nitrogen gas", "oil"], ["oxygen gas", "alcohol"], ["air", "syrup"]] as const);
      return {
        question: `With a bicycle pump you can press ${gas} into half of its room. With ${liquid} you do not get anywhere. Why?`,
        right: [`Between the molecules of ${gas} there is free room, in ${liquid} hardly any`, "In a gas you only take away empty space. In a liquid the electrons of neighbors already share little room, and every bit of it has to be paid for with energy."],
        wrong: [
          [`The atoms of ${liquid} are harder marbles than those of ${gas}`, "The hardness is not a property of small balls. Whether something gives way depends on how much room its electrons have left.", "daily-picture"],
          [`${capital(liquid)} is heavier, so gravity has already pressed it together as far as it goes`, "In a glass the weight presses hardly at all. The molecules sit close because they attract each other.", "push-from-outside"],
        ],
        solution: ["Ask how much free room there is between the molecules.", `In ${gas} there is plenty, so pressing it only brings the molecules closer, and that costs little.`, `In ${liquid} the molecules already touch: their electrons are at the edge of each other's room.`, "To press further, the electrons must be squeezed, and that costs a lot."],
        sense: "Even at the bottom of the sea, under a thousand times the pressure of air, water is only about 5 percent denser.",
        because: "Press the gas a thousand times harder, and its molecules sit close together as well. Then it resists nearly like a liquid. So it is not the kind of stuff that matters, but the room that is left.",
      };
    },
    {
      question: "Suppose ħ were zero, and charges and masses were as they are. What would happen to atoms?",
      right: ["They would shrink to nothing, for little room would cost no energy", "The price of little room is ħ²/(2 m a²). Without it only the pull is left, and it always gains by coming closer."],
      wrong: [
        ["Nothing, for the charges keep the electrons away from the nucleus", "The electron and the nucleus attract. No charge keeps them apart. Only the price of little room does.", "push-from-outside"],
        ["They would get larger and larger, since nothing would hold the electrons", "The pull holds them, and it does not contain ħ. What would be missing is the resistance against it.", "wrong-way"],
      ],
      solution: ["Write the energy again: ħ²/(2 m a²) − e²/a.", "With ħ = 0 the first part is gone.", "Then every step inward gains energy, and nothing stops the electron.", "In the formula a = ħ²/(m e²) the size becomes zero."],
      sense: "So the world has a size only because ħ is not zero. In the old physics, where nobody knew ħ, solid matter was a riddle.",
      because: "Let ħ shrink step by step in the formula for a. At a tenth of ħ the atom is a hundred times smaller, and it goes on like that without an end.",
    },
    (r) => {
      const what = r.pick(["a stone", "a piece of copper", "a planet's crust", "a wooden beam"]);
      return {
        question: `Suppose the rule that each electron needs its own state were switched off, while everything else stayed as it is. What would become of ${what}?`,
        right: ["It would shrink, for all electrons would crowd into the low states", "The price of little room would still be there. But without the rule many electrons could share the cheapest place."],
        wrong: [
          ["Nothing, for the uncertainty principle alone keeps matter as large as it is", "It keeps a single atom from collapsing. For a big piece of matter both are needed.", "one-side"],
          ["It would fly apart, since nothing would hold the electrons together", "The rule does not hold anything together. It keeps electrons out of each other's state, so without it they come closer.", "wrong-way"],
        ],
        solution: ["Two things give matter its room: little room costs energy, and each electron needs its own state.", "Without the second, every electron could go down into the lowest state.", "Atoms would be smaller, and they would sink into each other. Big pieces of matter would shrink together."],
        sense: "Helium shows what a full state does. Its two electrons fill the lowest one, and so helium atoms leave each other alone.",
        because: "With the rule, twice as many electrons need about twice as much room. Without it, more electrons and nuclei would only bring more pull, and everything would move closer.",
      };
    },
    (r) => {
      const [heavy, z1, light, z2] = r.pick([["lead", 82, "lithium", 3], ["gold", 79, "magnesium", 12], ["uranium", 92, "sodium", 11]] as const);
      return {
        question: `An atom of ${heavy} has ${z1} electrons, an atom of ${light} only ${z2}. Yet the two are nearly equally large. How can that be?`,
        right: [`The ${z1} charges of the nucleus pull the inner electrons much closer`, "That makes room for the others. More electrons need more states, and a stronger pull makes every state smaller. The two nearly balance."],
        wrong: [
          [`All ${z1} electrons sit in the same low state, so they need no more room than ${z2}`, "Then the atom would be tiny. Each electron needs a state of its own.", "one-side"],
          [`The electrons of ${heavy} are packed as closely as marbles can be`, "Electrons are not marbles with a size. Each of them is a wave, and its room depends on the pull.", "daily-picture"],
        ],
        solution: [`Take the first electron near a nucleus with ${z1} charges. Its room is about ${z1} times smaller than in hydrogen.`, "The next ones have to take higher states, and these reach farther out.", "The outermost ones feel only a small charge, since the inner electrons hide most of the nucleus.", `So the outside of ${heavy} looks much like the outside of a light atom.`],
        sense: "All atoms are between about 0.1 and 0.5 nm wide, from the lightest to the heaviest.",
        because: "It shows in how densely they weigh. A piece of lead has about as many atoms as an equally large piece of a light metal, but each of them is much heavier.",
      };
    },
  ],
  3: [
    (r) => {
      const star = r.pick(["Our Sun will one day burn out, shrink to the size of the Earth", "The small companion of the star Sirius has burnt out and is about as large as the Earth", "A white dwarf is a burnt-out star, about as heavy as the Sun and as small as the Earth"]);
      return {
        question: `${star}${star.startsWith("Our") ? ", and then shrink no more" : ". Its fire is out, and gravity presses on it enormously"}. What stops it from shrinking further?`,
        right: ["Its electrons, which would need more energy in less room", "It is the same resistance that you feel in a table. Each electron needs its own state, and less room makes every state more expensive."],
        wrong: [
          ["Its atoms, which touch each other like marbles in a full box", "At such a pressure there are no whole atoms any more. The matter is a million times denser than a stone.", "daily-picture"],
          ["The heat of its fire, which still pushes from the inside", "That holds up a star like the Sun as long as it burns. Here the fire is out, and even stone cold it would not shrink.", "push-from-outside"],
        ],
        solution: ["Gravity gains energy when the star shrinks.", "But the electrons get less room. Their momentum grows, and with it their energy of motion.", "At some size the price for shrinking further is as high as the gain. There the star stays.", "It is the bargain of the atom once more, with gravity in the place of the electric pull."],
        sense: "A spoonful of such a star would weigh tons here. The electrons hold even that.",
        because: "Such a star keeps its size for billions of years while it cools. A support that came from heat would fade with the heat, and this one does not.",
      };
    },
    {
      question: "White dwarfs are dead stars that are held up by their electrons against gravity. Take one with a little more matter than another. Which of the two is larger?",
      right: ["The lighter one, because the heavier one is pressed together more", "More matter means more gravity. The electrons must be squeezed further before they push back hard enough."],
      wrong: [
        ["The heavier one, because more matter needs more room", "So it is with stones, where gravity does not count. Here gravity does the pressing, and it grows with the matter.", "daily-picture"],
        ["Both are equally large, because electrons cannot be squeezed at all", "They can, it only costs energy. That is just how they push back: the more they are squeezed, the harder.", "daily-picture"],
      ],
      solution: ["Two things meet: gravity presses, and the squeezed electrons resist.", "With more matter gravity is stronger.", "The electrons push harder only when they have less room.", "So the balance is reached at a smaller size."],
      sense: "It has been measured: heavier white dwarfs are smaller. Above about 1.4 times the mass of the Sun the electrons lose altogether.",
      because: "Pour matter onto such a star in your mind. Each new layer adds weight on all the layers below, and every one of them gives way a little.",
    },
    {
      question: "Every other substance freezes when it gets cold enough. Helium stays liquid down to the very lowest temperatures, unless you press on it hard. Helium atoms are light and attract each other only weakly. Why does helium not freeze?",
      right: ["A fixed place would cost more energy of motion than the weak pull gains", "A fixed place means a small room, and for a light atom that is expensive. The pull between helium atoms cannot pay for it."],
      wrong: [
        ["Nobody has made it cold enough yet, for at the lowest temperature everything stands still", "Nothing that has a definite place stands perfectly still. Some motion is always left, and in helium it is enough to keep it liquid.", "daily-picture"],
        ["A repelling force keeps its atoms apart", "They attract each other a little. No extra force is needed. The price of a small room is enough.", "push-from-outside"],
      ],
      solution: ["To freeze means that every atom gets a place of its own and stays there.", "A place kept within Δx costs a momentum of at least ħ/(2 Δx), and so energy of motion, p²/2m.", "Helium atoms are light, so this price is high. And their pull on each other is weak, so the gain is low.", "The bargain does not pay, and the liquid is cheaper."],
      sense: "Neon atoms are five times as heavy and attract each other more strongly. Neon freezes at 25 K, as one would expect.",
      because: "Press on it with about 25 times the pressure of air, and helium does freeze. Then the atoms have so little room anyway that a fixed place costs hardly anything more.",
    },
    (r) => {
      const [name, times, size, dense] = r.pick([["muons, which are 207 times as heavy", 207, "about 200 times", "millions of times"], ["particles 10 times as heavy", 10, "10 times", "about 1,000 times"], ["particles 100 times as heavy", 100, "100 times", "about a million times"]] as const);
      return {
        question: `Suppose all the electrons in a stone were replaced by ${name}, with the same charge and the same rules. What would become of the stone?`,
        right: [`It would shrink to a size ${size} smaller, and be ${dense} as dense`, `The mass stands below in a = ħ²/(m e²), so every atom is ${times} times smaller, in all three directions.`],
        wrong: [
          [`It would swell to a size ${size} larger, and be ${dense} thinner`, "A heavier particle pays less for a small room, since the price is p²/2m. So it comes closer to the nucleus, not farther out.", "wrong-way"],
          ["Its size would stay the same, since all the charges are the same", "The pull is the same. But the price of little room contains the mass, and the size comes from both.", "one-side"],
        ],
        solution: ["The size of an atom is a bargain between the pull and the price of little room.", `The price is ħ²/(2 m a²). With ${times} times the mass it is ${times} times lower.`, `So the best size is ${times} times smaller: a = ħ²/(m e²).`, `Smaller in three directions means less room by ${times} × ${times} × ${times}, while the weight hardly changes.`],
        sense: "Single atoms with a muon have really been made. They are so small that two nuclei can come close enough to join.",
        because: "Shrink the picture of an ordinary atom as a whole, and the pull energy grows like 1/a and the motion like 1/(m a²). Both fit again when a and m change by opposite factors.",
      };
    },
    (r) => {
      const story = r.pick(["In a laser countless photons swing in one and the same wave, and the light may still get brighter", "A radio station puts countless photons into one and the same wave, and it can always add more", "In a microwave oven countless photons share one and the same wave between the walls, and there is always room for more"]);
      return {
        question: `${story}. With electrons that would be impossible. What does it tell us about photons?`,
        right: ["They do not follow the rule that each needs a state of its own", "Any number of photons may be in the same state. Electrons may not, and that is one of the two reasons why matter takes up room."],
        wrong: [
          ["They are so small that a great many fit side by side", "Size is not the point. One wave is one state for each direction of the spin, and a full state takes no further electron, however small electrons may be.", "daily-picture"],
          ["They have no charge, so there is nothing that could push them apart", "Neutrons have no charge either, and yet no two of them may share a state.", "push-from-outside"],
        ],
        solution: ["One wave, together with one direction of the spin, is one state.", "Each electron needs a state of its own. So a wave is full with two electrons, one for each direction of the spin.", "Here countless photons are in one and the same wave. So that rule does not hold for them."],
        sense: "That is why a beam of light may be as bright as you like, and why nobody can build a wall out of light.",
        because: "Make the beam a thousand times brighter, and its waves are just as long and as wide as before. So the new photons did not need any new states.",
      };
    },
  ],
};

const ideas: Idea[] = [
  {
    id: "turning-arrows", name: "Momentum is how fast the arrows turn",
    spot: "A free particle and its wave: the wavelength from mass and speed, the numbers k and ω, or how fast a lump and its crests move.",
    teach: [
      "Picture a long straight road with a clock on every fence post. All the clocks run equally fast, but each was set a little behind the one before it. Drive along, and from post to post the hands stand farther and farther back. Stop and wait beside one post, and its hand goes around as well. So there are two kinds of turning: from place to place, and from moment to moment.",
      "A free particle is such a road. By how many radians the hands differ from one meter to the next is k, and that is the momentum: p = ħ k. By how many radians each hand turns in a second is ω, and that is the energy: E = ħ ω. One full turn along the road is one wavelength, so k = 2π/λ, and p = h/λ.",
      "Now small numbers. If the hands go around once in 0.5 nm, they go around twice in a nanometer, and k is 2 × 6.28 = 12.6 radians. Make the particle twice as fast, and they go around once in 0.25 nm. More momentum, shorter wave.",
      "One trap is left. If you follow a hand that points up, from post to post, you follow a crest, at the speed ω/k. But the particle is where the hands are long, in the lump, and that place moves at Δω/Δk. For an electron the lump goes at v, and a crest only at v/2.",
    ],
    see: {
      demo: { plot: "wavegroup" },
      guess: "In this graph you can set both speeds yourself. Give the lump 2 m/s and the ripples 1 m/s, which is how it goes for an electron. Keep your eye on the crest in the middle and let the time run to 5 seconds. Will that crest be ahead of the middle of the lump or behind it, and by how far?",
      saw: "The lump has come to 10 m, and your crest only to 5 m. It has fallen 5 m behind, and it is only a fifth as high as at the start. New crests have come up at the front. The crest told you nothing about where the particle is.",
    },
    plan: [
      "Find the momentum first: mass times speed, or √(2 m E) from an energy of motion.",
      "Turn it into a wave: λ = h/p for whole waves, k = p/ħ for radians.",
      "From a wave back to a speed: p = h/λ, then divide by the mass.",
      "For the speed of the thing itself divide changes, Δω/Δk. Dividing ω by k gives a crest.",
    ],
    say: {
      ask: "What does it mean that an electron has a wavelength? Is something in it wiggling?",
      points: ["Nothing you could touch is wiggling", "There is an arrow for every place, and the arrows turn from place to place", "The wavelength is the way for one full turn", "The faster they turn along the way, the larger the momentum"],
      model: "Nothing in the electron wiggles. For every place there is an arrow, and it tells how likely the electron is to be found there. Along the way these arrows turn, like clocks that are each set a little behind the one before. The wavelength is the stretch in which they go around once. If they go around quickly, in a short stretch, the electron has a large momentum. That is all that λ = h/p says.",
    },
    step: "Momentum and energy are rates of turning",
    before: { lesson: "the-only-mystery", what: "arrows for the ways of an electron, and one full turn for each wavelength" },
    make: turningArrows,
  },
  {
    id: "short-lump", name: "A short lump, and what becomes of it",
    spot: "Something is known to be in a small place, and you are asked for its momentum or speed, or for where it may be later.",
    teach: [
      "Lay two combs on top of each other, one with slightly finer teeth. At one spot the teeth line up. A little farther on they are out of step. The more the combs differ, the shorter the stretch where they agree. In the same way, a short lump can be built only from waves that differ a lot. And different waves are different momenta.",
      "In numbers: two waves that differ by Δk radians in each nanometer are 1 radian apart after 1/Δk nanometers. Half the stretch takes twice the difference. For the best of all lumps the two spreads make Δx Δp = ħ/2, and nothing gets below that.",
      "Now let time run. Put a thousand runners on one starting line. If all are nearly equally fast, they are still a bunch after an hour. If some walk and some sprint, they are strung out over many kilometers. An electron with a very sharp place is like the second crowd: its possible speeds differ widely. It is only one electron, and what gets strung out is the chance of finding it.",
      "So the sharper the start, the vaguer the end. For heavy things all of this is there too, but you divide by the mass, and then nothing noticeable is left.",
    ],
    see: {
      demo: { plot: "packetrun" },
      guess: "Start a packet with a width of 0.5 and read off how wide it is at the times 3 and 6. Then do the same with a start width of 3, six times as wide. Which of the two is wider at time 3? And at time 6?",
      saw: "At time 3 both are 3.0 wide, though one began six times narrower. At time 6 the narrow one has grown to 6.0 and the wide one only to 3.2. Below the graph you see why: the spread in speed is 1.00 for the narrow one and 0.17 for the wide one.",
    },
    plan: [
      "Write down the spread of the place, Δx, in meters.",
      "The smallest spread of the momentum is Δp = ħ/(2 Δx). Half the place, twice this.",
      "For a speed divide by the mass: Δv = Δp/m.",
      "For later: the speeds carry it apart by Δv times the time. If that is much more than the start, the start no longer matters.",
    ],
    say: {
      ask: "Why can nobody build an electron that sits at one exact place and stays there?",
      points: ["An exact place needs a very short lump", "A short lump is made of very different waves", "Different waves mean different momenta, and so different speeds", "The speeds carry it apart at once"],
      model: "To have it at an exact place, its wave must be a very short lump. Such a lump can only be made from waves that differ a lot, and each of them stands for another momentum. So the electron has no single speed but a wide range of them. A moment later that range has carried it to very different places. The sharper I make the start, the faster it spreads.",
    },
    step: "Where is it, then?",
    before: { lesson: "beats", what: "how two waves of slightly different length get in and out of step" },
    make: shortLump,
  },
  {
    id: "one-slit", name: "The fan behind a slit",
    spot: "Waves of any kind go through one narrow opening and spread out behind it, or a grating is to tell two wavelengths apart.",
    teach: [
      "Somebody plays music in the next room, and the door is open by a hand's width. The deep notes fill your room, wherever you stand. The sharp hiss of the cymbals you hear well only in line with the gap. The deep notes have waves of 3 meters, much longer than the gap is wide. The hiss has waves of 3 centimeters, shorter than the gap. What counts is how many waves fit across the opening.",
      "The rule: an opening N wavelengths wide makes a fan of about one part in N to each side, θ = λ/w. Ten wavelengths wide, and on a wall 10 m away that is about 1 m to each side.",
      "Why just there? Look in the direction in which the waves from the two edges differ by a whole wavelength. Then a point at one edge and a point in the middle differ by half a wavelength, and they cancel. So does every other point with its partner half an opening farther on. In that direction nothing is left.",
      "So a slit costs something. As it gets narrower, the fan gets wider. On a far wall the spot is about the slit plus the fan on both sides, and below a certain width every squeeze makes it larger. For a particle this says: the place is known to w, and the sideways momentum is spread by about h/w.",
    ],
    see: {
      demo: { plot: "opening" },
      guess: "Set the opening to 10 wavelengths and read off where the first darkness is. Then guess where it will be at 5, at 2 and at 1 wavelength, and try each of them.",
      saw: "It is at 5.7°, and then at 11.5°, about twice as much. That is θ = λ/w. At 2 wavelengths it is at 30° and at 1 it is at 90°. For large angles the exact rule is sin θ = λ/w. At 1 wavelength there is no dark direction left in front of you, and the light goes everywhere.",
    },
    plan: [
      "Is it a particle? Then find its wavelength first, λ = h/(m v).",
      "Put wavelength and slit into the same unit. The angle, in radians, is λ/w.",
      "Multiply by the distance of the wall: that is from the middle to the first dark place.",
      "Is the whole band asked for? Then take it twice, left and right.",
      "Check the direction: narrower slit or longer wave, wider fan.",
    ],
    say: {
      ask: "Why can you hear someone around a corner but not see them?",
      points: ["Sound and light are both waves and both spread behind an opening", "What counts is the wavelength compared with the opening", "Voices have waves about as long as a door is wide, so they fan out", "Light has waves thousands of times shorter than any gap in a wall, so it goes nearly straight"],
      model: "Both are waves, and behind an opening every wave spreads out by about its wavelength divided by the width of the opening. The waves of a voice are about as long as a door is wide, so the sound fans out into the whole hall. Light has waves of half a thousandth of a millimeter. For light the door is more than a million wavelengths wide, so the fan is far too narrow to notice, and the light goes straight on.",
    },
    step: "Put it to the test with a slit",
    before: { lesson: "diffraction", what: "how many small waves from one opening add up and cancel" },
    make: oneSlit,
  },
  {
    id: "what-is-forbidden", name: "What is forbidden, and what is not", concept: true,
    spot: "The question asks what can be known, whether somebody has to look, or whether a thing that nobody can see belongs in physics.",
    teach: [
      "Compare a diary with a weather forecast. The diary may say to the minute when the rain began. There is no magic in it, for that rain is over. A forecast for next week is another matter. The uncertainty principle is a rule about forecasts. It says: nothing can be prepared so that its place and its momentum are both sharp from now on. What you write into the diary afterwards may be as exact as you like.",
      "It is also not about clumsy hands. A finer ruler and a gentler touch help with many things. Here they do not, because a lump of waves has no sharp value of both. What is new is that the disturbance has a smallest size, and no skill gets below it.",
      "Nor is it about people. What counts is whether something has been left with a mark: a dark grain in a film, a scratch, a changed atom. The mark does its work whether or not anybody ever reads it.",
      "And amplitudes? Nobody can see one. But they tell how large an atom is, which colors it sends out, and at which angle a crystal throws a beam. All of that is checked. An idea may be invisible, if what follows from it is not.",
    ],
    see: {
      demo: { plot: "whichhole" },
      guess: "Here a lamp at the two holes can catch electrons on their way. Nobody sits beside it. Look at the dark stripe next to the middle with the lamp off, at 0 percent. What will become of it when the lamp catches every electron?",
      saw: "With the lamp off hardly anything arrives there, 0.01. With the lamp at 100 percent it is 1.78, and the stripes are gone. The light has left a mark that tells the holes apart. That is enough. No person is needed.",
    },
    plan: [
      "Which time does the statement speak about, a flight that is over or what comes next?",
      "One spread alone, or both? Only both sharp together, from now on, is forbidden.",
      "Is something said about people who look? Ask instead for the mark that is left.",
      "Is something invisible? Ask what follows from it, and whether that can be checked.",
    ],
    say: {
      ask: "A friend says: \"Uncertainty only means that our instruments disturb the electron too much.\" What do you answer?",
      points: ["Better instruments do not help", "A sharp place needs a short lump, and that has no single wavelength", "So there is no pair of sharp values that the tools could spoil", "The limit is about what comes next, not about flights that are over"],
      model: "It is true that every measurement disturbs. But that is not the heart of it. An electron at a sharp place is a short lump of waves, and a short lump has no single wavelength. So it has no single momentum that our tools could spoil. Even perfect tools cannot find what is not there. And the rule speaks only about what comes next. Of a flight that is over I may know both very well.",
    },
    step: "What is forbidden, and what is not",
    before: { lesson: "the-only-mystery", what: "why a mark at one of the two slits takes the stripes away" },
    make: fromCases(forbidden),
  },
  {
    id: "layers", name: "Layers that answer together",
    spot: "Waves meet a crystal or something else made of equal layers, and the question is about an angle, a wavelength or the distance of the layers.",
    teach: [
      "Stand in front of a long flight of stone steps and clap once. What comes back is not a clap but a short chirp, nearly a note. Each step sends back a small echo. The next one comes a moment later, because the sound has to go one step farther and back again. With steps 30 cm deep that is 60 cm of extra way each time. Echoes that follow each other every 60 cm make a note with waves 60 cm long.",
      "A crystal is such a staircase, made of atoms. If the extra way to the next layer is a whole number of wavelengths, all the echoes add up. If not, they cancel each other. For a wave that comes straight at the layers the extra way is 2 d. At a slant it is shorter, 2 d sin θ, with the angle θ counted from the layers. So: 2 d sin θ = n λ.",
      "The sine is never more than 1. So the longest wave that a crystal can throw back is 2 d. A longer one finds no angle that suits it and goes through as if the crystal were clear glass. That is how a block of graphite lets only slow neutrons pass.",
      "Watch out for a second angle. The beam meets the layers at θ and leaves them at θ on the other side. So on a screen you see it turned by 2 θ from straight ahead.",
    ],
    see: {
      demo: { plot: "bragg" },
      guess: "Set 20 layers, and start with a wavelength of 1, as long as the distance between the layers. The first strong beam is at 30.0°, and there are 2 strong beams. Now halve the wavelength to 0.5. Where will the first beam be, and how many will there be? Then try a wavelength of 2.2.",
      saw: "At 0.5 the first beam is at 14.5°, and there are 4. Half the wave needs half the sine, and twice as many fit into the longest extra way, 2 d. At 2.2 there is no beam at all. The wave is longer than 2 d.",
    },
    plan: [
      "Follow the second wave with your finger, there and back: the extra way is 2 d sin θ.",
      "Set it equal to n λ, with n = 1 for the first strong beam.",
      "Solve for what is asked. A sine above 1 means that there is no such beam.",
      "Is the angle counted from the layers? The turn away from straight ahead is 2 θ.",
    ],
    say: {
      ask: "How can you measure the distance between atoms, which is far smaller than anything a microscope with light can show?",
      points: ["Use waves about as long as that distance, such as X-rays or neutrons", "Each layer of atoms sends back a little of the wave", "All agree only when the extra way is a whole number of waves", "From the angle of the strong beam and the wavelength you work out the distance"],
      model: "I send waves about as long as the distance itself, X-rays or neutrons, at a crystal. Each layer of atoms throws back a little. The wave from a deeper layer has farther to go, and only at certain angles is that extra way a whole number of wavelengths. There all the layers add up to a strong beam. I measure the angle, I know the wavelength, and 2 d sin θ = λ gives me the distance of the layers.",
    },
    step: "Bragg's law",
    before: { lesson: "interference", what: "when waves that have gone different ways help each other and when they cancel" },
    make: layers,
  },
  {
    id: "atom-bargain", name: "The bargain that sets the size of an atom",
    spot: "The question is about how large an atom is or how tightly it holds, or something is squeezed, or a heavier particle or a stronger pull is put in.",
    teach: [
      "Put a balloon into a net of rubber bands. The bands pull it together. The balloon pushes back, the harder the smaller it gets. At some size the two are equal, and there it stays. An atom is like that. The attraction of the charges pulls the electron in. The electron's wave is the balloon: less room means a shorter wave, more momentum and more energy of motion.",
      "The price of little room goes as 1/a², and the gain from the pull as 1/a. In eV and nanometers the sum is 0.0381/a² − 1.44/a. At the best size, 0.053 nm, it is 13.6 − 27.2 = −13.6 eV. At half that size the gain doubles to 54.4, but the price goes up four times, to 54.4 as well. Nothing is left. At twice the size the price is only 3.4, but the gain is only 13.6, and that leaves −10.2 eV. Both ways the atom is worse off.",
      "Where a small change of a changes nothing, there is the best size: a = ħ²/(m e²). The mass and the pull stand below. A heavier particle makes a smaller atom, and so does a stronger pull. With two charges in the nucleus the size is half and the energy four times as large, because the pull is doubled and acts at half the distance.",
      "This way of thinking works for everything that is a wave and is held by something. Write down the price of little room, write down the gain, and look for the lowest sum.",
    ],
    see: {
      demo: { plot: "atomsize" },
      guess: "At 0.053 nm the energy of motion is 13.6 eV and the electric energy −27.2 eV. Now double the size, to 0.106 nm. What becomes of each of the two, and does the total go up or down?",
      saw: "The energy of motion has fallen to a quarter, 3.4 eV, and the electric energy to a half, −13.6 eV. The total has gone up, from −13.6 to −10.2 eV. So stretching an atom costs energy too, not only squeezing it.",
    },
    plan: [
      "Write down both parts: the energy of motion with 1/a² and the pull with 1/a.",
      "What has changed, the mass, the pull or the size? Put the factor where it belongs.",
      "For the best size use a = ħ²/(m e²), or find where a small change of a changes nothing.",
      "Then both parts again at the new size, and the sum.",
      "Check at the best size: the energy of motion is half as large as the pull, so the total is half of the pull, as in hydrogen.",
    ],
    say: {
      ask: "The electron is attracted by the nucleus. Why does it not fall in?",
      points: ["Closer means more electric energy gained", "But less room means a shorter wave and more momentum", "The price goes up four times when the gain only doubles", "So there is a size where the sum is lowest, and the atom stays there"],
      model: "Falling closer does gain electric energy. But the electron is a wave, and in less room its wave is shorter, so it has more momentum and more energy of motion. At half the distance the gain doubles, and this price goes up four times. So below a certain size it no longer pays. At 0.053 nm the sum is lowest, and there the electron has nothing to gain by moving in or out.",
    },
    step: "The size of hydrogen",
    before: { lesson: "electric-energy", what: "why the electric energy of two charges goes as one over their distance" },
    make: atomBargain,
  },
  {
    id: "solid-matter", name: "Why matter takes up room", concept: true,
    spot: "The question asks why something is hard, why it cannot be pressed together, or what holds a thing up from the inside.",
    teach: [
      "Two rules make matter solid. The first is the one from the atom: less room means shorter waves, more momentum and more energy. The second is that each electron needs a state of its own, as each visitor of a theater needs a seat. When the front row is full, the next ones have to climb to the rows behind, and every row costs more climbing.",
      "Now make the theater smaller. Every seat gets more expensive, all at once, and someone has to pay. You pay with force times distance. So the stone pushes back. Nothing in it has to touch like marbles, and no extra force is needed.",
      "How strong is that? Squeeze an electron from 0.10 to 0.09 nm. Its energy of motion goes up from 3.8 to 4.7 eV. Nearly 1 eV over a hundredth of a nanometer is a force of about 10⁻⁸ newton for one single atom. In a square centimeter there are about 10¹⁵ atoms side by side. Together that is more than the weight of a thousand tons.",
      "It works far beyond stones. In a burnt-out star nothing burns any more, and gravity would crush it to a point. What holds it up is the same resistance of electrons against less room.",
    ],
    see: {
      demo: { plot: "takeone" },
      guess: "This graph shows how much energy it takes to pull the outermost electron out of each element. It starts at lithium, number 3. Lithium has one charge more in its nucleus than helium, and still it holds that electron with only 5.4 eV, while helium needs 24.6. Now go to neon, number 10. It needs 21.6 eV. Sodium, number 11, again has one charge more. Will it hold its outermost electron more strongly or more weakly?",
      saw: "Much more weakly, with 5.1 eV. In helium two electrons fill the first row, and in neon the second row is full as well. The next electron has to take a place farther out, where it is easy to pull away. The same drop comes after argon. Whenever a row is full, the next one must go to the row behind.",
    },
    plan: [
      "Ask whose room gets smaller. It is nearly always the electrons'.",
      "Less room: shorter waves, more momentum, more energy. Who pays for it?",
      "Is there still a free state? If not, the next electron must take a higher one.",
      "Only then ask whether gravity or a charge matters here. In a stone, gravity does not.",
    ],
    say: {
      ask: "An atom is nearly all empty room. Why do you not sink through your chair?",
      points: ["The electrons weigh little, and their waves fill the whole room of the atom", "Pressing atoms together gives them less room", "That costs energy, so it pushes back", "And each electron needs its own state, so they cannot all share the cheapest place"],
      model: "The atoms of my body and of the chair would have to push into each other. Then their electrons would have less room. Their waves would get shorter, and that means more momentum and more energy. They also cannot share the same states, for each electron needs its own. Somebody would have to supply all that energy, and my weight is far too small for it. So the chair pushes back, and I stay on top.",
    },
    step: "Each electron needs its own room",
    before: { lesson: "atoms", what: "how closely atoms sit in solids, liquids and gases" },
    make: fromCases(solid),
  },
  {
    id: "box-steps", name: "Only certain waves fit",
    spot: "Something is shut in a small space and has steps of energy, or light comes from a fall between two steps.",
    teach: [
      "Two children swing a long jump rope. Slowly, and it makes one big arc. Faster, and it splits into two arcs with a quiet point in the middle. Faster still, and there are three. Two and a half never work, because both ends are held. A wave between two walls is held at both ends in the same way. So 1, 2, 3 or more arcs fit, and nothing in between.",
      "Each arc is half a wave. With n arcs in the length L the whole wave is 2 L/n long. Twice as many arcs means half the wavelength, twice the momentum and four times the energy. That is why the steps stand at 1, 4, 9 and 16. For an electron in a box of 1 nm the lowest one is 0.376 eV. In a box half as long every step is four times as high.",
      "When the electron falls, light carries the difference away. Count in units of the lowest step. From 3 to 2 that is 9 − 4 = 5 units, from 2 to 1 it is 4 − 1 = 3 units. And 5 + 3 = 8 is the fall from 3 straight to 1. So in the light of an atom some frequencies are the sum of two others.",
      "A step that does not last long is not quite sharp. To know a rate of turning you must watch for a while. In a short time Δt the energy stays vague by about ħ/Δt.",
    ],
    see: {
      demo: { plot: "well" },
      guess: "In state 1 the wave in the box has one arc. In state 3 it has three. How many times the lowest energy will state 3 have? And state 6?",
      saw: "State 3 has 9 times the lowest energy, and state 6 has 36 times. Twice as many arcs, four times the energy. In every state the wave is zero at both walls, and there is no setting between two whole numbers.",
    },
    plan: [
      "How many half-waves are in the box? That is n.",
      "The energy is n² times the lowest one. The lowest one goes with 1/L² and with 1/m.",
      "For light write down both steps and subtract: h f = E₂ − E₁.",
      "Several electrons? Fill the steps from below, two on each.",
      "Check: a smaller box gives larger steps and bluer light.",
    ],
    say: {
      ask: "Why does the light of a gas have only a few colors, and not all of them?",
      points: ["An electron in an atom is a wave in a small space", "Only certain waves fit, so only certain energies are possible", "Light carries the difference of two of these energies", "Its frequency goes with that difference, so only a few frequencies come out"],
      model: "In an atom the electron is a wave that is held in a small space. As on a guitar string, only certain waves fit, and each of them has its own energy. There is nothing in between. When the electron falls from one of these energies to a lower one, light carries the difference away. A few energies have only a few differences. And since the frequency goes with the energy, only a few colors come out.",
    },
    step: "Only certain energies",
    before: { lesson: "modes", what: "why a string that is held at both ends has only certain ways to swing" },
    make: boxSteps,
  },
];

export const coach: LessonCoach = {
  lesson: "size-of-things",
  mistakes,
  ideas,
  questions: {
    // You make a slit narrower to aim a beam of electrons more exactly.
    "1tsp8o1": {
      idea: "one-slit", level: 1, options: [{ mistake: "narrower-is-sharper" }, { mistake: "daily-picture", work: ["Little balls fly straight on, however wide the gap is."] }, null],
      solution: ["Two things make up the spot: the width of the slit itself, and the fan behind it.", "Make a wide slit narrower, and the first part shrinks. At first the spot does get smaller.", "But the angle of the fan is λ/w. With half the width the fan is twice as wide.", "Below a certain width the fan is the larger part, and from there on the spot gets wider."],
      sense: "In the language of particles: the sideways place is known better, so the sideways momentum must be known worse.",
    },
    // A neutron of 1.67 × 10⁻²⁷ kg at 2000 m/s. What is its wavelength?
    "fn96mk": {
      idea: "turning-arrows", level: 2,
      typed: [
        { value: 1.98, why: "The digits are right. But 1.98 × 10⁻¹⁰ m is 0.198 nm, because a nanometer is 10⁻⁹ m.", mistake: "power-of-ten", work: ["λ = 1.98 × 10⁻¹⁰ m", "taken as 1.98 nm"] },
        { value: 0.0316, why: "You divided ħ by the momentum. That is the way for one radian. A whole wave is a full turn, and that goes with h.", mistake: "h-or-hbar", work: ["1.055 × 10⁻³⁴ / (3.34 × 10⁻²⁴) = 3.16 × 10⁻¹¹ m"] },
        { value: 3.34, why: "Those are the digits of the momentum, 3.34 × 10⁻²⁴ kg·m/s. The wavelength is h divided by it.", mistake: "stopped-early", work: ["1.67 × 10⁻²⁷ × 2,000 = 3.34 × 10⁻²⁴"] },
        { value: 5.04, why: "You divided the momentum by h. It is the other way around, for more momentum makes a shorter wave.", mistake: "wrong-way", work: ["3.34 × 10⁻²⁴ / (6.63 × 10⁻³⁴) = 5.04 × 10⁹"] },
      ],
      solution: ["The wavelength goes with the momentum, so that comes first: p = m v.", "p = 1.67 × 10⁻²⁷ × 2,000 = 3.34 × 10⁻²⁴ kg·m/s.", "λ = h/p = 6.63 × 10⁻³⁴ / (3.34 × 10⁻²⁴) = 1.985 × 10⁻¹⁰ m.", "A nanometer is 10⁻⁹ m, so λ = 0.198 nm."],
      sense: "Atoms in a solid sit 0.2 to 0.3 nm apart. So a crystal is a good grating for such neutrons.",
    },
    // At noon you know very well where a free electron is.
    "1q01wke": {
      idea: "short-lump", level: 2, options: [null, { mistake: "bad-tools" }, { mistake: "daily-picture" }],
      solution: ["A sharp place needs a short lump, and a short lump is built from very different waves.", "Different waves are different momenta, so the electron has a wide range of speeds.", "Each of these speeds carries it to another place. After an hour the range is enormous.", "With a rougher place at noon the speeds would have differed less, and the electron would have stayed closer together."],
      sense: "Pinned to 0.1 nm, its speed is uncertain by about 600 km/s. In an hour that makes 2 million kilometers.",
    },
    // Light of 0.0005 mm through a slit of 0.1 mm onto a wall 2000 mm away.
    "18trm5q": {
      idea: "one-slit", level: 2,
      typed: [
        { value: 20, why: "That is the width of the whole band, from the dark line on the left to the one on the right. The question asks from the middle.", mistake: "only-half", work: ["2 × 10 = 20 mm"] },
        { value: 0.005, why: "That is the angle, in radians. Multiply it by the 2,000 mm to the wall.", mistake: "stopped-early", work: ["0.0005 / 0.1 = 0.005"] },
        { value: 400000, why: "You divided the slit by the wavelength. Then a wider slit would make a wider fan, and it is the other way around.", mistake: "wrong-way", work: ["0.1 / 0.0005 = 200", "200 × 2,000 = 400,000"] },
        { value: 0.01, why: "That is in meters. The question asks for millimeters.", mistake: "power-of-ten", work: ["0.005 × 2 m = 0.01 m"] },
      ],
      solution: ["All lengths are in mm already. The slit is 0.1 / 0.0005 = 200 wavelengths wide.", "The first dark direction is at θ = λ/w = 0.0005 / 0.1 = 0.005 radians.", "On the wall that is 0.005 × 2,000 mm = 10 mm to the side."],
      sense: "The slit is a tenth of a millimeter wide, and the bright band behind it is 20 mm. The light has spread two hundredfold.",
    },
    // A particle passes a pinhole and is caught 100 m away. Has the principle been beaten?
    "1ctn5cy": {
      idea: "what-is-forbidden", level: 2, options: [{ mistake: "past-is-future" }, null, { mistake: "bad-tools" }],
      solution: ["From two places and a time you get the momentum on the way, as exactly as you wish. That is allowed.", "But this number belongs to a flight that ended at the detector.", "The detector has pressed the particle into a small place. From now on its momentum is wide open.", "The principle forbids both to be sharp from now on. So nothing has been beaten."],
      sense: "Send a second particle in the same way. You could not have foretold where it lands, and that is what the principle says.",
    },
    // X-rays of 0.12 nm, first strong beam at 20°. How far apart are the layers?
    "1ha66nu": {
      idea: "layers", level: 2,
      typed: [
        { value: 0.351, why: "You left out the 2. The wave goes down to the deeper layer and up again.", mistake: "only-half", work: ["0.12 / 0.342 = 0.351"] },
        { value: 0.06, why: "You left out the angle. That would be right for a ray that comes straight down on the layers.", mistake: "one-side", work: ["0.12 / 2 = 0.06"] },
        { value: 0.0205, why: "You multiplied by the sine. In 2 d sin θ = λ it stands beside d, so on the other side it must stand below.", mistake: "wrong-way", work: ["0.12 × 0.342 / 2 = 0.0205"] },
        { value: 0.0821, why: "You multiplied by the 2 and by the sine. In 2 d sin θ = λ both stand beside d, so on the other side both must stand below.", mistake: "wrong-way", work: ["2 × 0.12 × 0.342 = 0.0821"] },
      ],
      solution: ["The wave from the second layer goes farther by 2 d sin θ, there and back.", "At the first strong beam this is one wavelength: 2 d sin θ = λ.", "Divide by 2 sin θ: d = 0.12 / (2 × 0.342) = 0.12 / 0.684 = 0.175 nm."],
      sense: "Check it: 2 × 0.175 × 0.342 = 0.12 nm, one wavelength. And a few tenths of a nanometer is what one expects between layers of atoms.",
    },
    // Neutrons of every speed go into a long block of graphite.
    "1sa1gsr": {
      idea: "layers", level: 2, options: [null, { mistake: "daily-picture" }, { mistake: "daily-picture" }],
      solution: ["A layer throws a wave aside when 2 d sin θ = n λ. The sine is never more than 1.", "So the longest wave that graphite can throw aside is 2 × 0.335 = 0.67 nm.", "The block has countless grains, turned every way. For a shorter wave one of them always lies at the right angle, and the neutron is lost to the side.", "A wave longer than 0.67 nm finds no such grain and goes straight through. Long waves belong to slow neutrons."],
      sense: "λ = h/(m v) with 0.67 nm gives about 590 m/s. Only neutrons slower than that come through.",
    },
    // A helium ion: two charges and one electron. How many eV to take it away?
    "1go5msm": {
      idea: "atom-bargain", level: 2,
      typed: [
        { value: 27.2, why: "You doubled the energy because the pull is doubled. But the electron also sits at half the distance, and that doubles it once more.", mistake: "lost-square", work: ["2 × 13.6 = 27.2"] },
        { value: 108.8, why: "That is the gain from the pull alone. Half of it goes into the energy of motion.", mistake: "one-side", work: ["4 × 27.2 = 108.8"] },
        { value: 13.6, why: "That is hydrogen. Here the pull is stronger, and the electron sits closer.", mistake: "one-side", work: ["one electron, so the same as hydrogen"] },
        { value: 3.4, why: "You divided by 4. But a stronger pull holds the electron more tightly, not less.", mistake: "wrong-way", work: ["13.6 / 4 = 3.4"] },
      ],
      solution: ["Hydrogen has 13.6 eV of motion and −27.2 eV from the pull.", "At half the size the energy of motion is 4 times as large: 54.4 eV.", "The pull is twice as strong and acts at half the distance, so it gives 2 × 2 = 4 times as much: −108.8 eV.", "Together that is 54.4 − 108.8 = −54.4 eV. So 54.4 eV are needed to take the electron away."],
      sense: "In general it goes with the square of the charge. With three charges it is 9 × 13.6 = 122 eV.",
    },
    // Why is a stone hard?
    "1gw17v": {
      idea: "solid-matter", level: 1, options: [null, { mistake: "daily-picture" }, { mistake: "push-from-outside" }],
      solution: ["To press a stone together you must bring its atoms closer, and then their electrons have less room.", "Less room means shorter waves, more momentum and more energy of motion.", "And they cannot all share the cheapest state, for each electron needs its own.", "You would have to supply that energy. So the stone pushes back, and that is what hard means."],
      sense: "A stone far out in space, where nothing weighs anything, is just as hard. So gravity cannot be the reason.",
    },
    // An electron in a box 1 nm long falls from step 3 to step 2.
    "105abtz": {
      idea: "box-steps", level: 2,
      typed: [
        { value: 3.384, why: "That is the whole energy of step 3. The electron keeps 4 units on step 2.", mistake: "step-for-jump", work: ["9 × 0.376 = 3.384"] },
        { value: 0.376, why: "You counted one step as one unit, or squared the difference 3 − 2. Square each number first, then subtract.", mistake: "lost-square", work: ["(3 − 2)² × 0.376 = 0.376"] },
        { value: 1.504, why: "That is the energy of step 2, where the electron lands. The photon carries what lies between step 3 and step 2.", mistake: "step-for-jump", work: ["4 × 0.376 = 1.504"] },
        { value: 4.888, why: "You added the two steps. The light carries only the difference.", mistake: "step-for-jump", work: ["(9 + 4) × 0.376 = 4.888"] },
      ],
      solution: ["The steps stand at 1, 4 and 9 units, and one unit is 0.376 eV.", "Step 3 has 9 units and step 2 has 4.", "The photon carries the difference, 9 − 4 = 5 units.", "5 × 0.376 = 1.88 eV."],
      sense: "Light that we can see lies between 1.6 and 3.2 eV. This one is red.",
    },
    // Nobody has ever seen an amplitude. Should it be thrown out of physics?
    "1vs0si7": {
      idea: "what-is-forbidden", level: 1, options: [{ mistake: "unseen-is-unreal" }, { mistake: "bad-tools" }, null],
      solution: ["That nobody can see a thing is no reason to drop it. Nobody has seen a field or the wind either.", "Ask what follows from it. From amplitudes follow the size of atoms, the colors of light and the angles at crystals.", "All of these can be measured, and they come out right. So the idea stays."],
      sense: "It would be different if nothing followed from it, or if something false did.",
    },
  },
};
