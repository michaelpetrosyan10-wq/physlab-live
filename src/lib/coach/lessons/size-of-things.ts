/** What stands behind the lesson "What waves tell us about size". See README.md in the folder above. */
import { area, type Case, fromCases, solve } from "../tools";
import type { Random } from "../random";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, capital, many, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "narrower-is-sharper", habit: "everyday", name: "Narrower must mean sharper",
    thinking: "Pinch a garden hose and you get a thin jet, and a narrow funnel pours more precisely than a wide one. So you'd expect a narrower gap to give a narrower beam, and while the gap is still wide, it does.",
    why: [
      "Stand in a room while people talk next door, with the door open a hand's width. Their voices don't come in as a thin beam. They fill the whole room, because most of the waves in a voice are longer than the gap is wide.",
      "Or think of a pinhole camera made from a shoebox. A 3 mm hole gives a blurry picture, and a hole a third of a millimeter wide gives a crisp one. But at 0.05 mm the picture gets blurry again, because the light from each point fans out behind the hole.",
    ],
    fix: "Keep track of two things: the width of the gap, and the fan behind it, which is λ/w times the distance. When the gap shrinks, the fan grows.",
    always: "Narrower gap, wider fan. Ask which of the two is bigger here.",
  },
  {
    id: "wrong-way", habit: "scaling", name: "Went the wrong way",
    thinking: "Most things grow together: work more hours and you get more pay. Here, though, one number goes down when the other goes up, and somewhere along the way yours moved in the wrong direction. Turning a fraction upside down does the same thing.",
    why: [
      "When one end of a seesaw goes down, the other end goes up. This lesson is full of pairs like that, because their product is fixed: wavelength times momentum is always h, and the width of a slit times the angle of its fan is always the wavelength.",
      "You can see it with small numbers. If a × b is always 12 and a goes from 2 to 4, then b has to drop from 6 to 3. If b doubled too, a × b would be 48.",
    ],
    fix: "Before you calculate, say which way the answer should move. Then check that your number did.",
    always: "Make one number ten times bigger and ask which way the answer goes.",
  },
  {
    id: "lost-square", habit: "scaling", name: "Lost or misplaced a square",
    thinking: "There's a square in the rule, or a square root on the way back, and it got lost or ended up in the wrong place. In everyday life, twice as much of one thing usually means twice as much of another, so a factor without a square feels right.",
    why: [
      "Throw a ball up twice as fast and it goes four times as high. That's because the height depends on the energy, and the energy goes with the square of the speed.",
      "It's the same here. If you keep an electron in half the space, its momentum doubles, but its energy of motion goes with p², so that becomes four times as big. And the steps in a box are at 1, 4 and 9, not at 1, 2 and 3.",
    ],
    fix: "Write down the rule, put your factor right next to the letter it belongs to, and square the two together.",
    always: "Put the factor in parentheses in the formula, and square the whole thing.",
  },
  {
    id: "power-of-ten", habit: "units", name: "Lost a power of ten",
    thinking: "Your digits are right, but the size is off. With nanometers, millimeters and numbers like 10⁻³⁴ all in one line, that happens to everyone who tries to keep track of the powers in their head.",
    why: [
      "There are a million nanometers in a millimeter and a thousand millimeters in a meter. Lose just three zeros somewhere, and an atom turns into a speck of smoke.",
      "The size of an answer can tell you that something went wrong. Slow neutrons, and electrons in atoms, have waves about as long as an atom is wide, 0.1 to 0.3 nm. If you're a thousand times off, you're describing something else entirely.",
    ],
    fix: "First turn everything into meters, kilograms and seconds. Then work out the powers of ten separately from the digits.",
    always: "Do the digits on one line and the powers of ten on another.",
  },
  {
    id: "not-the-momentum", habit: "names", name: "Used speed or energy instead of momentum",
    thinking: "Speed, energy and momentum all go up together, so any of them seems good enough for finding the wave. And light has such an easy rule for its energy that it's tempting to use it for everything.",
    why: [
      "Imagine a tennis ball and a bowling ball rolling toward your foot at the same speed. You know they won't feel the same. The difference is momentum, mass times speed, and that's what λ = h/p asks for.",
      "A neutron is about 1,800 times as heavy as an electron, so at the same speed its wave is 1,800 times shorter. And light follows a different rule: its energy is its momentum times the speed of light, not p²/2m.",
    ],
    fix: "Work out m v for the thing that's moving. If you have its energy of motion instead, get the momentum from E = p²/2m. Only then go on to the wavelength.",
    always: "First the momentum, with the mass in it. Then the wave.",
  },
  {
    id: "h-or-hbar", habit: "names", name: "Mixed up h, ħ and ħ/2",
    thinking: "The same constant comes in three sizes: h for a full turn, ħ for one radian, and ħ/2 as the lowest limit. They look alike, and the question doesn't tell you which one you need.",
    why: [
      "A full turn is 6.28 radians, so what goes with a full turn, h, is 6.28 times what goes with one radian, ħ. When you count whole waves or whole swings, use h. When you count radians, use ħ.",
      "The ½ comes from somewhere else. It shows up when you measure each spread as a typical distance from the middle and ask for the best possible lump. A bell curve gets down to ħ/2, and nothing gets below it.",
    ],
    fix: "Ask what you're counting. Whole waves and swings go with h, radians go with ħ, and the smallest possible spread goes with ħ/2.",
    always: "Waves with h, radians with ħ, the smallest spread with ħ/2.",
  },
  {
    id: "crest-is-lump", habit: "names", name: "Followed a crest instead of the lump",
    thinking: "When you watch a wave, what you see moving is its crests, so their speed, ω/k, looks like the speed of the whole thing. And for sound in air, or light in empty space, the two really are the same.",
    why: [
      "Throw a stone into a pond and keep your eye on a single crest in the ring. It appears at the back, runs forward through the ring and dies out at the front, while the ring itself moves only about half as fast. So one wave can have two speeds.",
      "With a particle it's the other way around. The crests move at half the speed and fall behind. But you find the particle where the arrows are long, and that's where the lump is.",
    ],
    fix: "To follow the thing itself, divide the changes: Δω/Δk, or ΔE/Δp. If you divide ω by k, you get the speed of a crest.",
    always: "Follow the lump, not a crest: Δω/Δk, not ω/k.",
  },
  {
    id: "bad-tools", habit: "cause", name: "Blamed the tools",
    thinking: "A better camera gives you a sharper photo, and with practice you can learn a gentler touch. So when something is vague or can't be seen, it's natural to blame the instruments and expect better ones to fix it.",
    why: [
      "Lay two combs with slightly different teeth on top of each other and hold them up to the light. You'll see bright patches where the teeth line up. How wide a patch is depends on the combs, and a better magnifying glass won't change it.",
      "A short lump of waves is like one of those patches. It's made of very different waves, so it has no single momentum for any tool to find. The vagueness is in the thing itself, not in how we look at it.",
    ],
    fix: "First ask whether there's a sharp value to find at all. The wave tells you that, so the tools come second.",
    always: "First ask what the wave has to show. Only then blame the tool.",
  },
  {
    id: "past-is-future", habit: "limits", name: "Took a finished flight for a forecast",
    thinking: "You know where it was and how fast it flew, so it feels as if you know everything about it. Then either a law of nature has been broken, or the numbers must be good for the next moment too.",
    why: [
      "Once a bird has flown from one tree to the next, you can say exactly how fast it flew. That doesn't tell you where it's going next.",
      "With a particle it goes even further. Catching it puts it in a small place, and from then on its momentum is wide open. Send a hundred more in the same way, and they'll land in a hundred different spots. What comes next is what the principle is about.",
    ],
    fix: "Ask what time each number is about. Numbers about the past can be as exact as you like. What you can't have is a sharp position and a sharp momentum from now on.",
    always: "Ask: does this number describe the past, or does it predict something?",
  },
  {
    id: "daily-picture", habit: "picture", name: "Trusted an everyday picture",
    thinking: "You pictured something familiar: hard little balls that push through, slow down, touch or lie still, or a wave filling a room like sound. Everything we've ever held or heard behaves that way, so the picture comes by itself.",
    why: [
      "If you throw balls at two slits, you don't get stripes. Electrons, neutrons and even whole atoms do make stripes, and crystals throw them out sideways only at certain angles. No ball cares about angles like that.",
      "And a picture with marbles doesn't explain why things are hard. It just leaves you asking why a marble is hard. Sooner or later the answer has to involve something that isn't a little marble.",
    ],
    fix: "Ask what the amplitude does: how long the wave is, how much room it has, and where its parts agree.",
    always: "When an everyday picture gives you an instant answer, ask what the wave says.",
  },
  {
    id: "only-half", habit: "part", name: "Counted one of two equal parts",
    thinking: "Something here comes in two equal parts: a trip down and back up, a bright band to the left and right, two half-waves in a whole one, or two electrons on a step. You counted one part where both belong, or both where only one does.",
    why: [
      "Shout at a cliff 170 meters away and the echo comes back after a full second, not half a second, because the sound has to go there and back, 340 meters in all. The deeper layer of a crystal works just like that cliff.",
      "Or take a jump rope swinging in a single arc. That's only half a wave, because a whole wave has a hill and a valley. So on a 3-meter rope, the lowest wave is 6 meters long.",
    ],
    fix: "Make a quick sketch and trace the whole path with your finger. Count every piece you pass.",
    always: "There and back, left and right, hill and valley: count both.",
  },
  {
    id: "one-side", habit: "part", name: "Followed only one of them",
    thinking: "More than one thing matters here. They work against each other or add up, and you followed just one of them. That's usually the one the question mentions first, while the others work quietly in the background.",
    why: [
      "A store that takes in 500 dollars a day sounds like a good business, until you hear that it costs 490 dollars a day to run. One number alone can't tell you how it's doing.",
      "In an atom, the pull gains energy and the motion costs energy. With only the pull, every atom would shrink to a point, and with only the motion, every atom would fly apart. Atoms do neither, so both have to be in the sum.",
    ],
    fix: "Before you say anything about the total, write down everything that counts, each with its sign.",
    always: "Write them all down side by side, and only then decide.",
  },
  {
    id: "step-for-jump", habit: "change", name: "Took the step for the jump",
    thinking: "The steps are the numbers in front of you, so it's natural to take one of them, or a sum, for the light. But a photon carries only what lies between two steps, the one where the electron starts and the one where it ends up.",
    why: [
      "When you jump from the third stair down to the second, your knees feel one stair, not three. It doesn't matter how high the third stair is above the basement.",
      "Light is what the electron gives away. If it had 9 units and keeps 4, it gives away 5. If the photon took all 9, the electron would have nothing left on its new step.",
    ],
    fix: "Write down both steps, the upper and the lower, and subtract.",
    always: "A photon is a difference. Write down two steps and subtract.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped at a number along the way",
    thinking: "What you worked out is right, and you do need it along the way. It took some work to get there, so it feels like the end. But the question is asking for something else.",
    why: [
      "Say your number out loud with its unit and you'll hear it. An angle of 0.005 isn't a distance on a wall yet, and a momentum isn't a wavelength.",
      "It's like getting off the bus a stop early because the street looks right. When you check the address again, you see that you have a little farther to go.",
    ],
    fix: "Say what your number is, with its unit, and compare that with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "unseen-is-unreal", habit: "cause", name: "Thought that what nobody sees isn't there",
    thinking: "Quantum physics is often told as if nothing happens until someone looks, and science as if it may only talk about what can be seen. Both sound strict and modern, so they're easy to believe.",
    why: [
      "Nobody has ever seen the wind. You see leaves and sails and a hat flying off, and from those you know how hard it's blowing and from where. An idea is good when something follows from it that you can check.",
      "And marks don't wait for an audience. Ferns that died 300 million years ago left their prints in rock when no one was around. It's the same in an experiment: what counts is the mark, in a film, a crystal or a grain of dust.",
    ],
    fix: "Ask two things. Does it leave a mark somewhere? And does anything follow from the idea that we can test?",
    always: "Look for the mark and the test, not for the spectator.",
  },
  {
    id: "push-from-outside", habit: "everyday", name: "Looked for one more force",
    thinking: "When something keeps its size, holds together or resists, we look for a force that does it: gravity, a wall, two charges that repel. In everyday life there almost always is one, so you named one.",
    why: [
      "With a stone, it's easy to test whether gravity does it. Gravity is so weak that two stones lying side by side don't even start rolling toward each other. And a stone in a spaceship is just as hard as one on Earth.",
      "In hydrogen there's only a pull, and nothing repels the electron. It still doesn't fall in, because keeping it in a small space costs energy of motion. That resistance doesn't need any extra force.",
    ],
    fix: "Ask what it would cost to squeeze the electrons into less room. That cost is what pushes back.",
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
        question: `Walk along the wave of ${thing}. Its arrows make one full turn every ${wave} nm. How many radians do they turn per nanometer? That number is k.`,
        right: { value: k, why: `One full turn is 2π = 6.283 radians, and it takes ${wave} nm. So k = 6.283 / ${wave} = ${num(k)} radians per nanometer.` },
        wrong: [
          { value: 1 / wave, why: `${num(1 / wave)} is the number of full turns per nanometer, and each of them is 6.283 radians.`, mistake: "h-or-hbar", work: [`1 / ${wave} = ${num(1 / wave)}`] },
          { value: TAU * wave, why: "You multiplied by the wavelength. That would make a longer wave turn faster as you walk, and it's the other way around.", mistake: "wrong-way", work: [`6.283 × ${wave} = ${num(TAU * wave)}`] },
          { value: 360 / wave, why: "That's in degrees. k counts radians, and a full turn has 6.283 of them.", mistake: "h-or-hbar", work: [`360 / ${wave} = ${num(360 / wave)}`] },
        ],
        typed: { unit: "radians per nm", hint: "How many radians are in one full turn? That turn is spread over one wavelength." },
        solution: ["k tells you how many radians the arrows turn per unit of length.", `Over one wavelength, ${wave} nm, they make one full turn, which is 2π = 6.283 radians.`, `So divide the turn by the length: 6.283 / ${wave} = ${num(k)} radians per nanometer.`],
        sense: `There are ${num(1 / wave)} waves in one nanometer${wave > 1 ? ", less than one full turn" : ""}. ${wave > 1 ? "So the number has to be below 6.283." : "So the number has to be above 6.283."}`,
        // A quarter of a wave from the start, the arrow stands straight up.
        proof: () => solve((q) => Math.cos((q * wave) / 4), 0, (3 * Math.PI) / wave),
      };
    }
    if (kind === 1) {
      const p = r.pick([0.5, 0.8, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 20]), wave = 0.663 / p, thing = r.pick(["An electron", "A neutron", "A proton", "A helium atom"]);
      return {
        question: `${thing} is moving with a momentum of ${p === 1 ? "" : `${p} × `}10⁻²⁴ kg·m/s. How long is its wave, in nanometers? (h = 6.63 × 10⁻³⁴ J s, and 1 nm is 10⁻⁹ m.)`,
        right: { value: wave, why: `λ = h/p. The digits give 6.63 / ${p} = ${num(6.63 / p)}, and 10⁻³⁴ divided by 10⁻²⁴ is 10⁻¹⁰. So λ is ${num(wave)} nm.` },
        wrong: [
          { value: wave / TAU, why: "You divided ħ by the momentum, which gives the distance over which the arrow turns by one radian. The wavelength is a full turn, so it goes with h.", mistake: "h-or-hbar", work: [`1.055 × 10⁻³⁴ / (${p} × 10⁻²⁴) = ${num(wave / TAU)} × 10⁻⁹`] },
          { value: wave * 10, why: "Your digits are right, but 10⁻¹⁰ m is a tenth of a nanometer.", mistake: "power-of-ten", work: [`6.63 / ${p} = ${num(6.63 / p)}`, `taken as ${num(6.63 / p)} nm`] },
          { value: 0.663 * p, why: "You multiplied by the momentum. But more momentum makes a wave shorter, not longer.", mistake: "wrong-way", work: [`6.63 × ${p} = ${num(6.63 * p)}, and then the powers of ten`] },
        ],
        typed: { unit: "nm", hint: "Divide h by the momentum. Do the digits first, then the powers of ten." },
        solution: ["Momentum and wavelength are tied together by λ = h/p.", `Digits: 6.63 / ${p} = ${mid(6.63 / p)}. Powers of ten: 10⁻³⁴ / 10⁻²⁴ = 10⁻¹⁰.`, `So λ = ${mid(6.63 / p)} × 10⁻¹⁰ m. A nanometer is 10⁻⁹ m, which makes it ${num(wave)} nm.`],
        sense: `An atom is about 0.1 to 0.3 nm wide. ${wave < 0.08 ? "This wave is shorter than that." : wave < 0.4 ? "This wave is about the same length." : "This wave stretches across several atoms."}`,
        // Walk along until the arrow, which turns by p/ħ in each meter, has gone around once.
        proof: () => { let x = 0, angle = 0; const step = wave / 3000; while (angle < TAU) { x += step; angle += (p * 1e-24 * step * 1e-9 * TAU) / h; } return x; },
      };
    }
    const f = r.pick([2, 2.5, 3, 4, 4.5, 5, 6, 8, 10, 12, 15, 20]), E = 0.414 * f, thing = r.pick(["a free electron", "an electron that flies through empty space", "a photon", "a slow electron in a vacuum tube"]);
    return {
      question: `At one place, the arrow of ${thing} makes ${f} × 10¹⁴ full turns per second. What energy goes with that, in eV? (h = 4.14 × 10⁻¹⁵ eV s.)`,
      right: { value: E, why: `Full turns per second go with h: E = h f = 4.14 × 10⁻¹⁵ × ${f} × 10¹⁴ = ${num(E)} eV.` },
      wrong: [
        { value: E / TAU, why: "You used ħ, but that goes with radians per second. Here we're counting full turns, and those go with h.", mistake: "h-or-hbar", work: [`4.14 / 6.283 = ${num(4.14 / TAU)}`, `${num(0.414 / TAU)} × ${f} = ${num(E / TAU)}`] },
        { value: E * TAU, why: "You changed the full turns into radians and then still used h. Use h with full turns, or ħ with radians.", mistake: "h-or-hbar", work: [`6.283 × ${f} = ${num(TAU * f)}`, `0.414 × ${num(TAU * f)} = ${num(E * TAU)}`] },
        { value: E * 10, why: `10⁻¹⁵ times 10¹⁴ is 10⁻¹, which is a tenth. That tenth got lost.`, mistake: "power-of-ten", work: [`4.14 × ${f} = ${num(4.14 * f)}`] },
      ],
      typed: { unit: "eV", hint: "You're counting full turns. Which constant goes with those, h or ħ?" },
      solution: ["Energy is how fast the arrow turns in time. With full turns per second, that's E = h f.", `Digits: 4.14 × ${f} = ${mid(4.14 * f)}. Powers of ten: 10⁻¹⁵ × 10¹⁴ = 10⁻¹.`, `So E = ${num(E)} eV.`],
      sense: `${E < 1.6 ? "For light that would be infrared, which nobody can see." : E < 3.2 ? "Photons of visible light carry between 1.6 and 3.2 eV, so this is in that range." : "Photons of visible light carry at most 3.2 eV. This is more, so for light it would be ultraviolet."}`,
      proof: () => { const small = 1e-18, turn = TAU * f * 1e14 * small; return ((6.582e-16 * turn) / small); },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2), [name, m, mass, speeds, where] = r.pick(FLYERS);
    if (kind === 0) {
      const v = r.pick(speeds), p = m * v, meters = h / p, wave = meters * 1e9, front = Number(p.toExponential(3).split("e")[0]);
      return {
        question: `${capital(an(name))} ${where} is moving at ${num(v)} m/s. Its mass is ${mass} kg. How long is its wave, in nanometers? (h = 6.63 × 10⁻³⁴ J s.)`,
        right: { value: wave, why: `The momentum is ${mass} × ${num(v)} = ${mid(p)} kg·m/s. Then 6.63 × 10⁻³⁴ / (${mid(p)}) = ${num(meters)} m, which is ${num(wave)} nm.` },
        wrong: [
          { value: wave / TAU, why: "You divided ħ by the momentum, which gives the distance for one radian. The wavelength is the distance for a full turn, so you need h.", mistake: "h-or-hbar", work: [`p = ${mid(p)}`, `1.055 × 10⁻³⁴ / (${mid(p)}) = ${num(meters / TAU)} m`] },
          { value: wave * 10, why: "Your digits are right, but the answer is ten times too big. Check the last step, from meters to nanometers.", mistake: "power-of-ten", work: [`λ = ${num(meters)} m`, `taken as ${num(wave * 10)} nm`] },
          { value: front, why: "Those are the digits of the momentum. You do need it, but the wavelength is h divided by it.", mistake: "stopped-early", work: [`${mass} × ${num(v)} = ${mid(p)}`] },
        ],
        typed: { unit: "nm", hint: "Start with the momentum, mass times speed. Then divide h by it and turn the meters into nanometers." },
        solution: ["The wavelength depends on the momentum, so we find that first.", `p = m v = ${mass} × ${num(v)} = ${mid(p)} kg·m/s.`, `λ = h/p = 6.63 × 10⁻³⁴ / (${mid(p)}) = ${mid(meters)} m.`, `A nanometer is 10⁻⁹ m, so λ = ${num(wave)} nm.`],
        sense: `Atoms in a solid are about 0.2 to 0.3 nm apart. ${wave > 0.6 ? "This wave is so long that it doesn't notice single atoms." : wave > 0.15 ? "This wave is about that long, so rows of atoms can turn it by large angles." : wave > 0.05 ? "This wave is a bit shorter, and rows of atoms still turn it well." : "This wave is a lot shorter, so rows of atoms turn it only by small angles."}`,
        proof: () => waveByCrests(m, v) * 1e9,
      };
    }
    if (kind === 1) {
      const heavy = name === "sodium atom", light = name === "electron", wave = heavy ? r.pick([0.02, 0.025, 0.04, 0.05]) : r.pick([0.1, 0.12, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), v = h / (m * wave * 1e-9), unit = light ? "km/s" : "m/s", per = light ? 1000 : 1, p = h / (wave * 1e-9), asLight = Math.sqrt((2 * h * 2.998e8) / (wave * 1e-9 * m));
      return {
        question: `For an experiment with ${heavy ? "a very fine grating" : "a crystal"}, you want ${name}s with a wavelength of ${wave} nm. Each one has a mass of ${mass} kg. How fast do they have to go, in ${unit}? (h = 6.63 × 10⁻³⁴ J s.)`,
        right: { value: v / per, why: `The momentum has to be h/λ = ${mid(p)} kg·m/s. Divide that by the mass and you get ${num(v)} m/s${light ? `, or ${num(v / 1000)} km/s` : ""}.` },
        wrong: [
          { value: v / per / TAU, why: "You used ħ instead of h. A whole wavelength is a full turn of the arrow, so it goes with h.", mistake: "h-or-hbar", work: [`1.055 × 10⁻³⁴ / (${mid(wave * 1e-9)}) = ${mid(hbar / (wave * 1e-9))}`, `${mid(hbar / (wave * 1e-9))} / (${mass}) = ${num(hbar / (wave * 1e-9) / m)} m/s`] },
          { value: asLight / per, why: "You took h c/λ as its energy, but that's the rule for light. For a particle with mass, h/λ gives the momentum, and p/m gives the speed.", mistake: "not-the-momentum", work: [`E = h c/λ = ${num((h * 2.998e8) / (wave * 1e-9))} J`, `v = √(2 E/m) = ${num(asLight)} m/s`] },
          { value: v / per / 10, why: `Your digits are right, but ${wave} nm is ${mid(wave * 1e-9)} m, and a power of ten got lost there.`, mistake: "power-of-ten", work: [`${wave} nm taken as ${mid(wave * 1e-8)} m`] },
        ],
        typed: { unit, hint: "Solve λ = h/p for the momentum. Then divide by the mass." },
        solution: [`Solving λ = h/p for the momentum gives p = h/λ. With λ = ${mid(wave * 1e-9)} m, that's ${mid(p)} kg·m/s.`, "Momentum is mass times speed, so the speed is p/m.", `v = ${mid(p)} / (${mass}) = ${num(v)} m/s${light ? `, which is ${num(v / 1000)} km/s` : ""}.`],
        sense: light ? "That sounds fast, but a push of about 150 volts or less is enough to get an electron there." : `This is a typical speed for ${name}s at about ${num((m * v * v) / 3 / 1.381e-23, 2)} K. A warm room is at 293 K.`,
        proof: () => solve((u) => waveByCrests(m, u) - wave * 1e-9, 1, 1e8) / per,
      };
    }
    const [other, times] = r.pick([["proton", 1836], ["neutron", 1839], ["muon", 207], ["helium nucleus", 7294]] as const), slow = r.pick([1, 2, 3, 5, 8, 10]), fast = slow * times, up = r.chance(0.5), right = up ? fast : slow;
    if (fast > 40000) return null; // Near the speed of light the momentum is more than m v.
    return {
      question: up
        ? `${capital(an(other))} is moving at ${slow} km/s, and you want an electron with a wave of exactly the same length. ${capital(an(other))} is ${num(times)} times as heavy as an electron. How fast does the electron have to go, in km/s?`
        : `An electron is moving at ${num(fast)} km/s. ${capital(an(other))}, which is ${num(times)} times as heavy, should have a wave of exactly the same length. How fast does it have to go, in km/s?`,
      right: { value: right, why: `Equal waves mean equal momenta, m v. The ${up ? `electron has 1/${num(times)} of the mass, so it needs ${num(times)} times the speed` : `${other} has ${num(times)} times the mass, so 1/${num(times)} of the speed is enough`}.` },
      wrong: [
        { value: up ? slow : fast, why: `At the same speed, the ${other} would have ${num(times)} times the momentum and a wave ${num(times)} times shorter. The mass counts too.`, mistake: "not-the-momentum", work: ["same wave, so same speed"] },
        { value: up ? slow * Math.sqrt(times) : fast / Math.sqrt(times), why: "At that speed they'd have the same energy of motion. But for equal waves they need the same momentum.", mistake: "not-the-momentum", work: [`√${num(times)} = ${num(Math.sqrt(times))}`, `${up ? `${slow} × ${num(Math.sqrt(times))}` : `${num(fast)} / ${num(Math.sqrt(times))}`} = ${num(up ? slow * Math.sqrt(times) : fast / Math.sqrt(times))}`] },
        { value: up ? slow / times : fast * times, why: "Your factor went the wrong way. The lighter one has to be the faster one.", mistake: "wrong-way", work: [up ? `${slow} / ${num(times)} = ${num(slow / times)}` : `${num(fast)} × ${num(times)} = ${num(fast * times)}`] },
      ],
      typed: { unit: "km/s", hint: "The wavelength is h/p. So what has to be the same for both?" },
      solution: ["λ = h/p, so if the two waves are equally long, the two momenta are equal.", `Momentum is mass times speed, and the ${other} has ${num(times)} times the mass of the electron.`, `So its speed has to be ${num(times)} times smaller than the electron's.`, up ? `The electron moves at ${slow} × ${num(times)} = ${num(fast)} km/s.` : `The ${other} moves at ${num(fast)} / ${num(times)} = ${slow} km/s.`],
      sense: "Something heavy needs very little speed to have the same momentum. A creeping truck can have as much of it as a racing bicycle.",
      proof: () => { const M = electron * times; return up ? solve((u) => waveByCrests(electron, u * 1000) - waveByCrests(M, slow * 1000), 0.01, 1e6) : solve((u) => waveByCrests(M, u * 1000) - waveByCrests(electron, fast * 1000), 0.001, 1e6); },
    };
  }
  if (r.chance(0.55)) {
    // Waves in different places have different rules for how ω goes with k. The lump always goes at Δω/Δk.
    const kind = r.int(0, 2), [k1, dk] = kind === 0 ? [r.pick([0.03, 0.04, 0.05, 0.06, 0.08, 0.1]), 0.004] : kind === 1 ? [r.pick([1500, 2000, 2500, 3000]), 100] : [r.pick([8, 10, 12, 15, 20, 25]), 0.5];
    const rate = kind === 0 ? (k: number) => Math.sqrt(9.8 * k) : kind === 1 ? (k: number) => Math.sqrt(9.8 * k + 7.3e-5 * k ** 3) : (k: number) => 0.0579 * k * k;
    const k2 = round(k1 + dk, 6), w1 = round(rate(k1), 4), w2 = round(rate(k2), 4), dw = round(w2 - w1, 6), step = round(k2 - k1, 6), size = kind === 2 ? 1000 : 1, v = (dw / step) * size, crest = (w1 / k1) * size;
    const [story, unitK, unitW] = ([
      ["A storm far out at sea sends a long group of swell toward the coast, made up of many waves of nearly the same length", "radians per meter", "radians per second"],
      ["An insect lands on a pond and sends out a small group of very fine ripples, all of nearly the same length", "radians per meter", "radians per second"],
      ["An electron is flying through empty space as a lump made of many waves, all of nearly the same length", "radians per nanometer", "radians per femtosecond"],
    ] as const)[kind];
    const unit = kind === 2 ? "km/s" : "m/s";
    return {
      question: `${story}. The ones with k = ${num(k1)} ${unitK} turn at ω = ${num(w1, 5)} ${unitW}, and the ones with k = ${num(k2)} at ω = ${num(w2, 5)}. How fast does the ${kind === 2 ? "lump" : "whole group"} move, in ${unit}?${kind === 2 ? " (1 nm per femtosecond is 1,000 km/s.)" : ""}`,
      right: { value: v, why: `The waves stay in step where Δk x = Δω t, and that place moves at Δω/Δk = ${num(dw, 5)} / ${num(step)} = ${num(dw / step)}${kind === 2 ? ` nm per femtosecond, or ${num(v)} km/s` : " m/s"}.` },
      wrong: [
        { value: crest, why: `That's ω/k, the speed of a single crest. ${kind === 0 ? "In deep water the crests run through the group about twice as fast." : kind === 1 ? "In ripples this fine, the crests are slower than the group." : "An electron's crests go only half as fast as the electron."}`, mistake: "crest-is-lump", work: [`${num(w1, 5)} / ${num(k1)} = ${num(w1 / k1)}${kind === 2 ? ", times 1,000" : ""}`] },
        { value: (step / dw) * size, why: "Your fraction is upside down. Speed is meters per second, so whatever is per meter has to be on the bottom.", mistake: "wrong-way", work: [`${num(step)} / ${num(dw, 5)} = ${num(step / dw)}${kind === 2 ? ", times 1,000" : ""}`] },
        { value: ((w1 + w2) / (k1 + k2)) * size * (kind === 0 ? 2 : 0.5), why: `You took the speed of a crest and ${kind === 0 ? "doubled" : "halved"} it. For ${kind === 0 ? "an electron" : "swell on deep water"} that would work, but the factor is different for different kinds of waves. Divide the changes instead.`, mistake: "crest-is-lump", work: [`ω/k is about ${num(((w1 + w2) / (k1 + k2)) * size)}`, `${kind === 0 ? "twice" : "half"} that is ${num(((w1 + w2) / (k1 + k2)) * size * (kind === 0 ? 2 : 0.5))}`] },
      ],
      typed: { unit, hint: "Where are two of these waves in step? Compare their angles, k x − ω t, and see how that place moves." },
      solution: ["The group is where its waves are in step, so we compare two of them.", `Their angles k x − ω t differ by Δk x − Δω t, where Δk = ${num(step)} and Δω = ${num(dw, 5)}.`, "When they're in step the difference is zero, so Δk x = Δω t. That place moves at Δω/Δk.", `${num(dw, 5)} / ${num(step)} = ${num(dw / step)}${kind === 2 ? ` nm per femtosecond, which is ${num(v)} km/s` : " m/s"}.`, `A single crest moves at ω/k = ${num(w1, 5)} / ${num(k1)} = ${num(w1 / k1)}${kind === 2 ? `, or ${num(crest)} km/s` : " m/s"}, and that's a different speed.`],
      sense: kind === 0 ? "Surfers and sailors know this: the swell from a storm arrives much later than the speed of its crests would suggest." : kind === 1 ? "For very fine ripples, the group moves about one and a half times as fast as a crest." : "The lump goes about twice as fast as a crest, and it's the lump that has the speed of the particle.",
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
  const p = h / (wave * 1e-9), joules = (p * p) / (2 * m), E = joules / eV / per, light = (h * 2.998e8) / (wave * 1e-9) / eV / per, what = r.pick(slow ? ["the layers of an ice crystal", "the structure of a protein", "the hydrogen in a new material"] : ["single atoms on a thin film", "the atoms on the surface of a metal", "the edge of a virus very sharply"]);
  return {
    question: slow
      ? `You want to study ${what} with neutrons whose waves are ${wave} nm long. How much energy of motion does each neutron need, in thousandths of an eV? (h = 6.63 × 10⁻³⁴ J s, the mass is 1.67 × 10⁻²⁷ kg, and 1 eV is 1.602 × 10⁻¹⁹ J.)`
      : `To see ${what}, you want electrons whose waves are ${wave} nm long. How many volts does it take to get them that fast? One volt gives an electron 1 eV. (h = 6.63 × 10⁻³⁴ J s, the mass is 9.11 × 10⁻³¹ kg, and 1 eV is 1.602 × 10⁻¹⁹ J.)`,
    right: { value: E, why: `p = h/λ = ${mid(p)}, and p²/2m = ${mid(joules)} J. Divided by 1.602 × 10⁻¹⁹, that's ${num(E * per)} eV${slow ? `, or ${num(E)} thousandths` : ""}.` },
    wrong: [
      { value: light, why: "That's h c/λ, the energy of a photon with this wavelength. For a particle with mass it's p²/2m.", mistake: "not-the-momentum", work: [`h c/λ = ${num((h * 2.998e8) / (wave * 1e-9))} J`, `that is ${num(light * per)} eV`] },
      { value: E * 2, why: "You took p times v, which is p²/m. The energy of motion is half of that.", mistake: "only-half", work: [`p²/m = ${mid(2 * joules)} J`, `that is ${num(2 * E * per)} eV`] },
      { value: E / TAU ** 2, why: "You used ħ/λ for the momentum. A whole wave is a full turn, so it's h/λ.", mistake: "h-or-hbar", work: [`p = ${mid(p / TAU)}`, `p²/2m gives ${num((E * per) / TAU ** 2)} eV`] },
    ],
    typed: { unit: slow ? "thousandths of an eV" : "volts", hint: "Go from the wave to the momentum, and then to the energy of motion, p²/2m." },
    solution: [`The wave tells us the momentum: p = h/λ = 6.63 × 10⁻³⁴ / (${mid(wave * 1e-9)}) = ${fine(p)} kg·m/s.`, `The energy of motion is p²/2m = (${fine(p)})² / (2 × ${slow ? "1.67 × 10⁻²⁷" : "9.11 × 10⁻³¹"}) = ${mid(joules)} J.`, `In electron volts: ${mid(joules)} / (1.602 × 10⁻¹⁹) = ${num(E * per)} eV.`, slow ? `That's ${num(E)} thousandths of an eV.` : `So you need ${num(E)} volts.`],
    sense: slow ? `At room temperature, a neutron has about 25 thousandths of an eV. ${E < 15 ? "These have less, so they first have to be cooled in something very cold, like liquid hydrogen." : E < 40 ? "So the warm water in a reactor makes neutrons like these all by itself." : "These have more, so they're among the faster ones that come out of the warm water in a reactor."}` : "Half the wavelength would take four times the voltage, because the momentum gets squared. Real microscopes use much higher voltages, for reasons that have to do with their lenses.",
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
        question: `Two waves of an electron point the same way at x = 0. One turns by ${k1} radians per nanometer and the other by ${num(k2)}. After how many nanometers ${opposite ? "do their arrows first point in opposite directions" : "is one arrow 1 radian ahead of the other"}?`,
        right: { value: x, why: `They drift apart by ${num(dk)} radians per nanometer. ${opposite ? "Pointing in opposite directions means half a turn, 3.142 radians, and that" : "One radian"} takes ${opposite ? "3.142" : "1"} / ${num(dk)} = ${num(x)} nm.` },
        wrong: [
          { value: turn / k1, why: `That's the distance one wave alone needs. What counts is how much faster the other one turns, ${num(dk)} radians per nanometer.`, mistake: "one-side", work: [`${opposite ? "3.142" : "1"} / ${k1} = ${num(turn / k1)}`] },
          opposite
            ? { value: 1 / dk, why: "By then they're only 1 radian apart, about 57 degrees. To point in opposite directions they need half a turn, 3.142 radians.", mistake: "stopped-early", work: [`1 / ${num(dk)} = ${num(1 / dk)}`] }
            : { value: dk, why: "You used the difference itself. But with a bigger difference they drift apart sooner, so it belongs on the bottom.", mistake: "wrong-way", work: [`${num(k2)} − ${k1} = ${num(dk)}`] },
          { value: TAU / dk, why: `By then they've drifted a full turn apart${opposite ? ", so they point the same way again" : ". One radian is much less than that"}.`, mistake: opposite ? "only-half" : "h-or-hbar", work: [`6.283 / ${num(dk)} = ${num(TAU / dk)}`] },
        ],
        typed: { unit: "nm", hint: "By how many radians do the two drift apart per nanometer?" },
        solution: [`In each nanometer, the second arrow turns ${num(k2)} − ${k1} = ${num(dk)} radians more than the first.`, opposite ? "They point in opposite directions once the difference has grown to half a turn, π = 3.142 radians." : "We want the place where the difference has grown to 1 radian.", `That takes ${opposite ? "3.142" : "1"} / ${num(dk)} = ${num(x)} nm.`],
        sense: `${opposite ? "That's where the two cancel each other." : "Up to about there, the two still help each other."} The more they differ, the sooner it happens and the shorter the lump.`,
        proof: () => { let at = 0, a = 0, b = 0; const s = 0.0002; while (b - a < turn) { at += s; a += k1 * s; b += k2 * s; } return at; },
      };
    }
    if (kind === 1) {
      const [thing, , , , sizes] = r.pick(HELD.slice(0, 5)), nm = r.chance(0.5) ? sizes[0] : r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1, 2, 4, 5]);
      if (nm > 6 || (thing === "A proton" && nm >= 1.5)) return null;
      const p = hbar / (2 * nm * 1e-9), unit = p >= 1e-25 ? 1e-25 : 1e-26, tens = Math.round(Math.log10(unit)), where = r.pick(["in a tiny space", "between two walls of atoms", "in a trap"]);
      return {
        question: `${thing} is held ${where}. The spread in its position is ${nm} nm. What's the smallest possible spread in its momentum, in units of 10${raised(tens)} kg·m/s? (ħ = 1.055 × 10⁻³⁴ J s.)`,
        right: { value: p / unit, why: `At best Δx Δp = ħ/2. So Δp = 1.055 × 10⁻³⁴ / (2 × ${mid(nm * 1e-9)}) = ${num(p)} kg·m/s.` },
        wrong: [
          { value: (2 * p) / unit, why: "You used the whole ħ. When each spread is a typical distance from the middle, the best lump gets down to half of ħ.", mistake: "h-or-hbar", work: [`1.055 × 10⁻³⁴ / (${mid(nm * 1e-9)}) = ${num(2 * p)}`] },
          { value: (TAU * p) / unit, why: "You used h/2. The limit is ħ/2, and ħ is 6.283 times smaller than h.", mistake: "h-or-hbar", work: [`6.63 × 10⁻³⁴ / (2 × ${mid(nm * 1e-9)}) = ${num(TAU * p)}`] },
          { value: ((hbar / 2) * 1e9 * nm) / unit, why: "You multiplied by the spread in position. But with more room, the spread in momentum can be smaller, not bigger.", mistake: "wrong-way", work: [`1.055 / 2 × ${nm} = ${num((1.055 / 2) * nm)}, and then the powers of ten`] },
        ],
        typed: { unit: `× 10${raised(tens)} kg·m/s`, hint: "The product of the two spreads can never be less than ħ/2." },
        solution: ["Position and momentum are on a seesaw: Δx Δp is at least ħ/2.", `ħ/2 = 1.055 × 10⁻³⁴ / 2 = 5.275 × 10⁻³⁵ J s, and Δx = ${mid(nm * 1e-9)} m.`, `Δp = 5.275 × 10⁻³⁵ / (${mid(nm * 1e-9)}) = ${num(p)} kg·m/s.`],
        sense: `Notice that we didn't need the mass. For an electron this momentum means a speed of ${num(p / electron / 1000, 2)} km/s, and for a proton only ${num(p / neutron, 2)} m/s.`,
        proof: () => bellMomentum(nm * 1e-9) / unit,
      };
    }
    const v = r.pick([5, 10, 20, 50, 60, 100, 200, 500]), [wait, t] = r.pick(WAITS.slice(1, 5)), d = v * 1000 * t, [unit, per] = lengthUnit(d), shown = d / per;
    return {
      question: `You've just found a free electron at a very exact place, so its speed is now uncertain by ${v} km/s. Nothing touches it. How far has its position spread after ${wait}, in ${unit === "m" ? "meters" : unit}?`,
      right: { value: shown, why: `Each of its possible speeds takes it to a different place. ${v} km/s is ${num(v * 1000)} m/s, and in ${wait} that makes ${num(d)} m${unit === "m" ? "" : `, or ${num(shown)} ${unit}`}.` },
      wrong: [
        { value: shown / 1000, why: `You used ${v} instead of ${num(v * 1000)}. There are a thousand meters in a kilometer.`, mistake: "power-of-ten", work: [`${v} × ${num(t)} = ${num(v * t)} m`] },
        { value: shown / 2, why: "The ½ belongs to ħ/2, and that was already used to find the spread in speed. From there it's just speed times time.", mistake: "h-or-hbar", work: [`${num(d)} / 2 = ${num(d / 2)} m`] },
        ...(t === 1 ? [{ value: shown * 60, why: "You let it run for a whole minute, but the question asks about one second.", mistake: "stopped-early", work: [`${num(d)} × 60 = ${num(d * 60)} m`] }] : [{ value: (v * 1000) / per, why: `That's how far it spreads in a whole second. It has only had ${wait}.`, mistake: "stopped-early", work: [`${num(v * 1000)} m in each second`] }]),
      ],
      typed: { unit, hint: "The spread in position is the spread in speed times the time." },
      solution: ["It may be faster or slower than average, by about the spread in its speed.", `${v} km/s = ${num(v * 1000)} m/s.`, `In ${t === 1 ? "one second" : `${wait}, ${num(t)} s,`} that makes ${num(v * 1000)} × ${num(t)} = ${num(d)} m${unit === "m" ? "" : `, which is ${num(shown)} ${unit}`}.`],
      sense: "It's like a crowd of runners starting from one line. What spreads them out isn't how fast they are but how different their speeds are.",
      proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += (v * 1000 * t) / 1000; return sum / per; },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [thing, m, mass, place, sizes, scale, sizeUnit, unit, per] = r.pick(HELD), size = r.pick(sizes), dx = size * scale, p = hbar / (2 * dx), v = p / m;
      return {
        question: `${thing} sits ${place}. Its position is spread over about ${size} ${sizeUnit}, and its mass is ${mass} kg. What's the smallest possible spread in its speed, in ${unit.startsWith("×") ? `units of ${unit.slice(2)}` : unit}? (ħ = 1.055 × 10⁻³⁴ J s.)`,
        right: { value: v / per, why: `Δp = ħ/(2 Δx) = ${mid(p)} kg·m/s, and dividing by the mass gives ${num(v)} m/s.` },
        wrong: [
          { value: (2 * v) / per, why: "You used the whole ħ. The lower limit for the two spreads is ħ/2.", mistake: "h-or-hbar", work: [`1.055 × 10⁻³⁴ / (${mid(dx)}) = ${mid(2 * p)}`, `divided by the mass: ${num(2 * v)} m/s`] },
          { value: (TAU * v) / per, why: "You used h instead of ħ, which makes the spread 6.283 times too big.", mistake: "h-or-hbar", work: [`6.63 × 10⁻³⁴ / (2 × ${mid(dx)}) = ${num(TAU * p)}`, `divided by the mass: ${num(TAU * v)} m/s`] },
          { value: v / per / 1000, why: "Your digits are right, but three zeros are missing. Go through the powers of ten once more, step by step.", mistake: "power-of-ten", work: [`${num(v / per / 1000)} ${unit}`] },
        ],
        typed: { unit, hint: "First find the spread in momentum, ħ/(2 Δx). Then divide by the mass." },
        solution: [`Δx = ${mid(dx)} m.`, `The momentum has a spread of at least ħ/(2 Δx) = 1.055 × 10⁻³⁴ / (2 × ${mid(dx)}) = ${mid(p)} kg·m/s.`, `Speed is momentum divided by mass: ${mid(p)} / (${mass}) = ${num(v)} m/s.`, ...(per === 1 ? [] : [`In the units of the question: ${num(v / per)} ${unit}.`])],
        sense: v > 1e6 ? "That's thousands of kilometers per second. In a space this small, nothing can lie still." : v > 1 ? "So it can never lie still there. No matter how cold it gets, some of this motion remains." : v > 1e-6 ? `That's ${num(v * 1000, 2)} mm per second, about as fast as an ant walks. With atoms this cold, speeds like that have really been measured.` : `In a whole year that adds up to ${num((v * 3.156e7) / 1e-6, 2)} thousandths of a millimeter, so nobody will ever notice.`,
        proof: () => bellMomentum(dx) / m / per,
      };
    }
    if (kind === 1) {
      const [name, m, mass] = r.pick(FREE), nm = r.pick([0.1, 0.5, 1, 2, 5, 10, 50, 100]), [wait, t] = r.pick(WAITS), dx = nm * 1e-9, v = hbar / (2 * m * dx), d = v * t, [unit, per] = lengthUnit(d);
      if (d < 300 * dx || d > 5e7) return null;
      return {
        question: `You know where a free ${name} is right now, with a spread of only ${nm} nm. Nothing touches it. What's the smallest possible spread in its position after ${wait}, in ${unit === "m" ? "meters" : unit}? (ħ = 1.055 × 10⁻³⁴ J s, and the mass is ${mass} kg.)`,
        right: { value: d / per, why: `Its speed has a spread of at least ħ/(2 m Δx) = ${mid(v)} m/s. In ${wait} that grows to ${num(d)} m.` },
        wrong: [
          { value: (2 * d) / per, why: "You used the whole ħ. For the best possible lump, the two spreads multiply to ħ/2.", mistake: "h-or-hbar", work: [`ħ/(m Δx) = ${mid(2 * v)} m/s`, `in ${wait}: ${num(2 * d)} m`] },
          { value: dx / per, why: "That's how well you knew its position at the start. A free particle doesn't stay that way, because its different speeds carry it apart.", mistake: "one-side", work: [`still ${nm} nm`] },
          { value: (hbar / (2 * m * dx * 10) * t) / per, why: `A power of ten got lost. ${nm} nm is ${mid(dx)} m.`, mistake: "power-of-ten", work: [`Δx taken as ${mid(dx * 10)} m`, `then ${num(v / 10)} m/s, and ${num(d / 10)} m`] },
          ...(t === 1 ? [] : [{ value: v / per, why: `That's what one second would give, but the question asks about ${wait}.`, mistake: "stopped-early", work: [`Δv = ${num(v)} m/s`] }]),
        ],
        typed: { unit, hint: "You know its position very well. How uncertain does that make its speed? Then let that speed run." },
        solution: ["A sharp position costs a wide spread in momentum: Δp is at least ħ/(2 Δx).", `Divide by the mass: Δv = 1.055 × 10⁻³⁴ / (2 × ${mass} × ${mid(dx)}) = ${mid(v)} m/s.`, `In ${t === 1 ? "one second" : `${wait}, ${num(t)} s,`} that spreads it out by ${mid(v)} × ${num(t)} = ${num(d)} m.`, `Next to that, the spread of ${nm} nm at the start doesn't matter.`],
        sense: `If you'd settled for ${num(nm * 10)} nm at the start, it would be only a tenth of that. The sharper the start, the blurrier the end.`,
        proof: () => runners(dx, m, t) / per,
      };
    }
    const k = r.pick([2, 3, 4, 5, 8, 10]), who = r.some(PEOPLE, 2), name = r.pick(["electron", "neutron", "helium atom"]), start = r.pick([1, 2, 5]), larger = `${who[0]}'s, ${k} times wider`;
    return {
      question: `${who[0]} finds a free ${name} and knows its position to within ${start} nm. ${who[1]} finds another one and knows its position only to within ${start * k} nm. Nothing touches either of them. Much later, both positions have spread out far more than that. Whose is wider now?`,
      right: { text: larger, value: larger, why: `${who[0]}'s start was ${k} times sharper, so the spread in speed is ${k} times as big. After a while only the speeds matter.` },
      wrong: [
        { text: `${who[1]}'s, ${k} times wider`, value: `${who[1]}'s, ${k} times wider`, why: "That was true at the start. But a wider start comes with a smaller range of speeds, so it stays together longer.", mistake: "one-side", work: [`${start * k} nm / ${start} nm = ${k}`] },
        { text: `${who[0]}'s, ${k * k} times wider`, value: `${who[0]}'s, ${k * k} times wider`, why: "The spread in speed goes with 1 over the spread in position, without a square. Squares only come in with energies.", mistake: "lost-square", work: [`${k}² = ${k * k}`] },
        { text: "Both are equally wide", value: "Both are equally wide", why: "They would be if both had the same spread in speed. But the sharper start comes with a wider one.", mistake: "one-side" },
      ],
      solution: [`At the start, ${who[0]}'s position is ${k} times sharper.`, `Δv is at least ħ/(2 m Δx), so ${who[0]}'s spread in speed is ${k} times as big.`, "Later, each position is spread by about Δv times the time, and the time is the same for both.", `So ${who[0]}'s is now ${k} times wider.`],
      sense: "In the graph “Let it run” you can watch one overtake the other. In the end, the one that started out narrow is always the wider one.",
      proof: () => { const ratio = runners(start * 1e-9, electron, 1) / runners(start * k * 1e-9, electron, 1); return ratio > 1 ? `${who[0]}'s, ${Math.round(ratio)} times wider` : `${who[1]}'s, ${Math.round(1 / ratio)} times wider`; },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [name, m, mass, times] = r.pick([["rubidium atom", 1.44e-25, "1.44 × 10⁻²⁵", [0.05, 0.1, 0.2, 0.5]], ["cesium atom", 2.21e-25, "2.21 × 10⁻²⁵", [0.1, 0.2, 0.5, 1]], ["neutron", neutron, "1.67 × 10⁻²⁷", [0.001, 0.002, 0.005, 0.01]], ["helium atom", 6.65e-27, "6.65 × 10⁻²⁷", [0.001, 0.002, 0.004, 0.01]], ["electron", electron, "9.11 × 10⁻³¹", [1e-9, 2e-9, 5e-9, 1e-8]]] as const), t = r.pick(times);
    const square = (hbar * t) / (2 * m), w = Math.sqrt(square), end = r.chance(0.35), right = (end ? Math.SQRT2 : 1) * w;
    const total = (s: number) => Math.hypot(s, (hbar * t) / (2 * m * s));
    return {
      question: `You let ${an(name)} fly freely, and you want to know as precisely as possible where it will be ${many(t, "second")} later. You get to choose how sharp its position is at the start. The spread at the end is √(Δx² + (Δv t)²), with Δv = ħ/(2 m Δx). ${end ? "How small can the spread at the end be" : "What's the best Δx to start with"}, in thousandths of a millimeter? (ħ = 1.055 × 10⁻³⁴ J s, m = ${mass} kg.)`,
      right: { value: right / 1e-6, why: `The spread at the end is smallest when both parts are equal: Δx = ħ t/(2 m Δx). So Δx = √(ħ t/2m) = ${num(w)} m${end ? `, and the spread at the end is √2 times that, ${num(right)} m` : ""}.` },
      wrong: [
        { value: (end ? w : Math.SQRT2 * w) / 1e-6, why: end ? "That's the best spread at the start. By the end, the speeds have added just as much to it." : "The 2 in ħ/(2 m Δx) got lost along the way. With it, the spread comes out smaller.", mistake: end ? "one-side" : "h-or-hbar", work: [`√(ħ t/${end ? "2" : ""}m) = ${num(end ? w : Math.SQRT2 * w)} m`] },
        { value: square / 1e-12, why: "That's Δx², in square units. You still have to take the square root.", mistake: "lost-square", work: [`ħ t/(2 m) = ${num(square)} m²`] },
        ...(end ? [{ value: (2 * w) / 1e-6, why: "You just added the two parts. They're independent of each other, so they add as squares under the root.", mistake: "lost-square", work: [`${num(w)} + ${num(w)} = ${num(2 * w)} m`] }] : [{ value: (Math.sqrt(TAU) * w) / 1e-6, why: "You used h. These spreads go with ħ, which is 6.283 times smaller.", mistake: "h-or-hbar", work: [`√(h t/2m) = ${num(Math.sqrt(TAU) * w)} m`] }]),
      ],
      typed: { unit: "thousandths of a mm", hint: "A start that's too sharp gives wild speeds, and one that's too wide is wide already. The best is in between, where both parts are equal." },
      solution: ["Two things blur the end: the spread at the start, and what the speeds add to it.", `Their product, Δx × Δv t = ħ t/2m = ${mid(square)} m², doesn't depend on Δx. If you make one smaller, the other gets bigger.`, "When the product is fixed, the sum of the squares is lowest when both are equal. (Try it with 4 × 4, 2 × 8 and 1 × 16.)", `So Δx² = ${mid(square)} m², and Δx = ${mid(w)} m.`, end ? `Both parts are now that big, so the end is √2 × ${mid(w)} = ${num(right)} m, which is ${num(right / 1e-6)} thousandths of a millimeter.` : `That's ${num(w / 1e-6)} thousandths of a millimeter.`],
      sense: `If you start ten times sharper, the spread at the end is about ${num(total(w / 10) / total(w), 2)} times wider than the best you can do. It doesn't pay to be greedy.`,
      proof: () => { const best = lowest(total, w / 50, w * 30); return (end ? total(best) : best) / 1e-6; },
    };
  }
  if (kind === 1) {
    const [thing, m, mass, spots] = r.pick([["A speck of dust", 1e-9, "10⁻⁹", [0.1, 1, 10]], ["A pollen grain", 2e-11, "2 × 10⁻¹¹", [0.1, 0.5, 1]], ["A tiny drop of fog", 5e-13, "5 × 10⁻¹³", [0.1, 0.2, 0.5]], ["A bacterium", 1e-15, "10⁻¹⁵", [0.1, 0.2, 0.5, 1]], ["A large virus", 1e-17, "10⁻¹⁷", [0.1, 0.2, 0.5]]] as const), micro = r.pick(spots), far = r.pick([1, 10, 100].filter((f) => f >= 5 * micro));
    const v = hbar / (2 * m * micro * 1e-6), seconds = (far * 1e-6) / v, long = seconds > 6e7, short = seconds < 2e5, [unit, per] = long ? ["years", 3.156e7] : short ? ["hours", 3600] : ["days", 86400], energy = hbar ** 2 / (8 * m * (micro * 1e-6) ** 2);
    if (seconds < 7200) return null;
    return {
      question: `${thing} with a mass of ${mass} kg is floating in empty space. You know its position to within ${micros(micro, "millimeter")}. How long does it take until its position is spread over ${micros(far, "millimeter")}, just because of the uncertainty principle? Answer in ${unit}. (ħ = 1.055 × 10⁻³⁴ J s${long ? ", and a year has 3.156 × 10⁷ s" : ""}.)`,
      right: { value: seconds / per, why: `Its speed has a spread of ħ/(2 m Δx) = ${mid(v)} m/s. At that speed, ${mid(far * 1e-6)} m takes ${mid(seconds)} s, which is ${num(seconds / per)} ${unit}.` },
      wrong: [
        { value: seconds / per / 2, why: "You used the whole ħ, which gives twice the spread in speed. The best lump has ħ/2.", mistake: "h-or-hbar", work: [`Δv = ${mid(2 * v)} m/s`, `${mid(far * 1e-6)} / (${mid(2 * v)}) = ${mid(seconds / 2)} s`] },
        { value: seconds, why: `That's in seconds, but the question asks for ${unit}.`, mistake: "stopped-early", work: [`${mid(far * 1e-6)} / (${mid(v)}) = ${num(seconds)} s`] },
        { value: seconds / per / TAU, why: "You used h instead of ħ. That makes the speeds 6.283 times too big and the time too short.", mistake: "h-or-hbar", work: [`Δv = ${mid(TAU * v)} m/s`] },
      ],
      typed: { unit, hint: "First find the spread in its speed. Then ask how long that speed takes to cover the distance." },
      solution: [`Δx = ${mid(micro * 1e-6)} m. So Δv = 1.055 × 10⁻³⁴ / (2 × ${mass} × ${mid(micro * 1e-6)}) = ${mid(v)} m/s.`, `The spread at the start is small compared with the one at the end, so we just need Δv times the time.`, `Time = ${mid(far * 1e-6)} / (${mid(v)}) = ${mid(seconds)} s.`, `Divide by ${long ? "3.156 × 10⁷" : num(per)} s in ${long ? "a year" : short ? "an hour" : "a day"}: ${num(seconds / per)} ${unit}.`],
      sense: long ? "So the principle holds for things we can see or touch too, but nobody will ever notice." : "Long before that, a single air molecule or a ray of light would have pushed it farther, and that's why nobody notices.",
      proof: () => { const speed = Math.sqrt((2 * energy) / m); return solve((q) => speed * q * per - far * 1e-6, 0, (1000 * seconds) / per); },
    };
  }
  const [a, b] = r.pick([[0.5, 1.5], [0.5, 2], [0.5, 2.5], [0.5, 3], [0.6, 1], [0.6, 1.5], [0.6, 2], [0.6, 2.5], [0.8, 1.5], [0.8, 2], [0.8, 2.5], [0.8, 3], [1, 1.5], [1, 2], [1, 2.5], [1, 3], [1.2, 2], [1.2, 2.5], [1.5, 2]] as const), t = 2 * a * b, who = r.some(PEOPLE, 2);
  const wide = (w: number, s: number) => Math.hypot(w, s / (2 * w));
  return {
    question: `In the units of the graph “Let it run,” the spread in speed is 1/(2w), where w is the width at the start. Later the width is √(w² + (t/2w)²). ${who[0]} starts a packet with w = ${a}, and ${who[1]} starts one with w = ${b}. At what time t are the two equally wide?`,
    right: { value: t, why: `Set the squares equal: ${a}² + (t/${num(2 * a)})² = ${b}² + (t/${num(2 * b)})². That gives t = 2 × ${a} × ${b} = ${num(t)}.` },
    wrong: [
      { value: t / 2, why: `That's ${a} × ${b}. The 2 from the spread in speed, 1/(2w), is missing.`, mistake: "h-or-hbar", work: [`${a} × ${b} = ${num(t / 2)}`] },
      { value: 2 * a * a, why: `At that time, ${who[0]}'s packet has gotten as much from its speeds as from its start. But the other packet has to come in too.`, mistake: "one-side", work: [`2 × ${a}² = ${num(2 * a * a)}`] },
      { value: 2 * a * Math.sqrt(b * b - a * a), why: `You let only ${who[0]}'s packet grow until it's ${b} wide. But the wide one grows too, just more slowly.`, mistake: "one-side", work: [`${a}² + (t/${num(2 * a)})² = ${b}²`, `t = ${num(2 * a * Math.sqrt(b * b - a * a))}`] },
    ],
    typed: { unit: "units of time", hint: "Set the squares of the two widths equal, and collect everything with t² on one side." },
    solution: [`If the widths are equal, so are their squares: ${a}² + (t/${num(2 * a)})² = ${b}² + (t/${num(2 * b)})².`, `Collect: t² × (1/${num(round(4 * a * a, 5))} − 1/${num(round(4 * b * b, 5))}) = ${num(b * b)} − ${num(a * a)} = ${num(round(b * b - a * a, 5))}.`, `The parentheses come to ${mid(1 / (4 * a * a) - 1 / (4 * b * b))}, so t² = ${mid(t * t)}.`, `That gives t = ${num(t)}, which is 2 × ${a} × ${b}, twice the product of the two widths.`],
    sense: `Both are ${num(wide(a, t))} wide at that moment. Before it ${who[1]}'s is wider, and after it ${who[0]}'s. You can check this in the graph.`,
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
        question: `${what} hits a slit head-on. The slit is ${n} wavelengths wide, and a screen stands ${L === 1 ? "1 meter" : `${L} meters`} behind it. How far from the middle of the bright band is the first place where nothing arrives, in cm?`,
        right: { value: x, why: `The first dark direction is at θ = λ/w = 1/${n} = ${num(1 / n)}. On a screen ${L} m away, that's ${num(1 / n)} × ${num(L * 100)} cm = ${num(x)} cm.` },
        wrong: [
          { value: 2 * x, why: "That's the full width of the bright band, from the dark place on the left to the one on the right. The question asks for the distance from the middle.", mistake: "only-half", work: [`2 × ${num(x)} = ${num(2 * x)} cm`] },
          { value: n / L, why: "That would grow when you widen the slit. But a wider slit makes a smaller fan.", mistake: "wrong-way", work: [`${n} / ${L} = ${num(n / L)}`] },
          { value: x / 100, why: "That's in meters, but the question asks for centimeters.", mistake: "power-of-ten", work: [`${num(1 / n)} × ${L} = ${num(L / n)}`] },
        ],
        typed: { unit: "cm", hint: "The angle, in radians, is the wavelength divided by the width of the slit. Then multiply by the distance." },
        solution: [`The slit is ${n} wavelengths wide, so λ/w = 1/${n} = ${num(1 / n)}. That's the angle of the first dark direction, in radians.`, `Multiply that angle by the distance to the screen to find how far to the side it is: ${num(1 / n)} × ${L} m = ${num(L / n)} m.`, `That's ${num(x)} cm.`],
        sense: `${num(1 / n)} radians is ${num(57.3 / n, 2)} degrees. ${n >= 100 ? "So the beam hardly spreads, and that's why light seems to travel in straight lines." : "So most of the beam still goes nearly straight ahead."}`,
        proof: () => 100 * L * firstDark(1, n),
      };
    }
    const x = r.pick([2, 3, 4, 5, 6, 8, 12, 15]), k = r.pick([2, 3, 4, 5]), kind = r.int(0, 3);
    const [change, factor, reason] = ([
      [`you make the slit ${k} times narrower`, k, `θ is λ/w, so a slit ${k} times narrower makes it ${k} times bigger`],
      [`you make the slit ${k} times wider`, 1 / k, `θ is λ/w, so a slit ${k} times wider makes it ${k} times smaller`],
      [`you make the particles ${k} times as fast`, 1 / k, `${k} times the speed is ${k} times the momentum, so λ is ${k} times smaller, and so is the angle λ/w`],
      [`you move the screen ${k} times as far away`, k, `The angle stays the same, but the distance to the side grows along with the distance to the screen`],
    ] as const)[kind], right = x * factor, what = r.pick(["electrons", "neutrons", "helium atoms"]);
    return {
      question: `A beam of ${what} goes through a narrow slit. On a screen far behind it, the first dark line is ${x} mm from the middle of the bright band. Now ${change}, and nothing else changes. How far from the middle is the first dark line now, in mm?`,
      right: { value: right, why: `${reason}. So ${x} mm becomes ${num(right)} mm.` },
      wrong: [
        { value: x / factor, why: `Your factor of ${k} is right, but it goes the other way. ${reason}.`, mistake: kind < 2 ? "narrower-is-sharper" : "wrong-way", work: [`${x} ${factor > 1 ? "/" : "×"} ${k} = ${num(x / factor)}`] },
        { value: x * factor * factor, why: `You used the factor twice. There's no square in θ = λ/w.`, mistake: "lost-square", work: [`${k} × ${k} = ${k * k}`, `${x} ${factor > 1 ? "×" : "/"} ${k * k} = ${num(x * factor * factor)}`] },
        { value: right * 2, why: "That's the full width of the bright band, from dark line to dark line. The question asks for the distance from the middle.", mistake: "only-half", work: [`2 × ${num(right)} = ${num(2 * right)}`] },
      ],
      typed: { unit: "mm", hint: "The distance to the side is λ/w times the distance to the screen. Which of the three changes, and which way?" },
      solution: ["The first dark line is at the angle λ/w. Multiply that by the distance to the screen, and you know how far to the side it is.", `${reason}.`, `${x} mm ${factor > 1 ? "×" : "/"} ${k} = ${num(right)} mm.`],
      sense: ["A narrower slit gives a wider fan. It feels wrong, but it's the heart of this lesson.", "With a wider slit, the beam goes straighter.", "Faster particles have shorter waves, so they act more like bullets.", "The fan gets wider the farther you go, like the beam of a flashlight."][kind],
      proof: () => { const w = kind === 0 ? 100 / k : kind === 1 ? 100 * k : 100, wave = kind === 2 ? 1 / k : 1, far = kind === 3 ? k : 1; return (x * far * firstDark(wave, w)) / firstDark(1, 100); },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2), [color, wave] = r.pick(COLORS), w = r.pick([0.05, 0.08, 0.1, 0.15, 0.2, 0.25, 0.4]), L = r.pick([1, 1.5, 2, 3, 4, 5]), x = (wave * 1e-6 * L * 1000) / w;
    if (kind === 0) return {
      question: `A ${color} laser with a wavelength of ${wave} nm shines straight at a slit ${w} mm wide. The wall behind it is ${L} m away. How far from the middle is the first dark line, in mm?`,
      right: { value: x, why: `The angle is λ/w = ${num(wave * 1e-6)} mm / ${w} mm = ${mid((wave * 1e-6) / w)}. Times ${num(L * 1000)} mm, that's ${num(x)} mm.` },
      wrong: [
        { value: 2 * x, why: "That's the full width of the bright band, from the dark line on the left to the one on the right. From the middle it's half as far.", mistake: "only-half", work: [`2 × ${mid(x)} = ${num(round(2 * x, 3))} mm`] },
        { value: x / 10, why: `${wave} nm is ${num(wave * 1e-6)} mm. An extra zero slipped in there.`, mistake: "power-of-ten", work: [`${wave} nm taken as ${num(wave * 1e-7)} mm`] },
        { value: (wave * 1e-6) / w, why: "That's the angle, in radians. The question asks how far to the side that is on the wall.", mistake: "stopped-early", work: [`${num(wave * 1e-6)} / ${w} = ${num((wave * 1e-6) / w)}`] },
      ],
      typed: { unit: "mm", hint: "Put the wavelength and the slit in the same unit. Their ratio is the angle. Then use the distance." },
      solution: [`Put every length in mm: λ = ${num(wave * 1e-6)} mm, w = ${w} mm, and the wall is ${num(L * 1000)} mm away.`, `The first dark direction is at λ/w = ${mid((wave * 1e-6) / w)} radians.`, `On the wall, that's ${mid((wave * 1e-6) / w)} × ${num(L * 1000)} mm = ${num(x)} mm to the side.`],
      sense: `The slit is only ${w} mm wide, and the band behind it is ${num(2 * x)} mm. That's how much the light has spread.`,
      proof: () => 1000 * L * firstDark(wave * 1e-6, w),
    };
    if (kind === 1) {
      const [thing, sizes] = r.pick([["a hair", [0.05, 0.06, 0.07, 0.08, 0.1]], ["a fiber of wool", [0.02, 0.025, 0.03]], ["a thread of spider silk", [0.004, 0.005, 0.006]], ["a fine copper wire", [0.05, 0.1, 0.15, 0.2]]] as const), size = r.pick(sizes), from = round((2 * wave * 1e-6 * L * 1000) / size, 3), found = (2 * wave * 1e-6 * L * 1000) / from;
      return {
        question: `You hold ${thing} in the beam of a ${color} laser, ${wave} nm. On a wall ${L} m behind it, the first dark spots on the left and right are ${num(from)} mm apart. They're in the same places as for a slit of the same width. How thick is it, in thousandths of a mm?`,
        right: { value: found * 1000, why: `From the middle to one dark spot is ${num(from / 2)} mm, so the angle is ${fine(from / 2 / (L * 1000))}. The width is λ divided by that, ${num(round(found, 3))} mm.` },
        wrong: [
          { value: found * 500, why: `You used the full ${num(from)} mm. The angle λ/w goes from the middle to one dark spot, which is half of that.`, mistake: "only-half", work: [`${num(from)} / ${num(L * 1000)} = ${fine(from / (L * 1000))}`, `${num(wave * 1e-6)} / ${fine(from / (L * 1000))} = ${num(round(found / 2, 3))} mm`] },
          { value: from / 2 / (L * 1000) / (wave * 1e-6), why: "Your fraction is upside down. That would make a thicker thread spread the dark spots farther, and it's the other way around.", mistake: "wrong-way", work: [`${mid(from / 2 / (L * 1000))} / ${under(wave * 1e-6)} = ${num(from / 2 / (L * 1000) / (wave * 1e-6))}`] },
          { value: found * 100, why: "A power of ten got lost between nanometers and millimeters. A nanometer is a millionth of a millimeter.", mistake: "power-of-ten", work: [`${num(found / 10)} mm`] },
        ],
        typed: { unit: "thousandths of a mm", hint: "The angle to one dark spot is half the distance between them, divided by the distance to the wall. And that angle is λ/w." },
        solution: [`From the middle to one dark spot is ${num(from)} / 2 = ${num(from / 2)} mm.`, `The angle is ${num(from / 2)} / ${num(L * 1000)} = ${fine(from / 2 / (L * 1000))} radians.`, `θ = λ/w, so w = λ/θ = ${num(wave * 1e-6)} mm / ${fine(from / 2 / (L * 1000))} = ${num(round(found, 3))} mm.`, `That's ${num(round(found * 1000, 3))} thousandths of a millimeter.`],
        sense: "You can try this at home with a laser pointer and one of your own hairs, as long as nobody looks into the beam. A hair is 50 to 100 thousandths of a millimeter thick.",
        proof: () => 1000 * solve((q) => firstDark(wave * 1e-6, q) * L * 2000 - from, found / 3, found * 3),
      };
    }
    const far = r.pick([1, 2, 4, 5, 10]), slit = r.pick([0.2, 0.3, 0.5, 0.8, 1, 2, 3, 4, 5, 8]), half = slit / 2, fan = (s: number) => (2 * wave * 1e-6 * far * 1000) / s, before = slit + fan(slit), after = half + fan(half), ratio = after / before;
    if (Math.abs(ratio - 1) < 0.12) return null;
    const choices = ["It gets wider", "It gets narrower", "It stays the same"] as const, right = ratio > 1 ? choices[0] : choices[1], other = ratio > 1 ? choices[1] : choices[0];
    return {
      question: `${capital(color)} light of ${wave} nm goes through a slit ${slit} mm wide and makes a bright spot on a wall ${far} m away. The spot is about as wide as the slit plus the fan on both sides, w + 2 λ L/w. Now you make the slit half as wide. What happens to the spot?`,
      right: { text: right, value: right, why: `It was ${num(slit)} + ${num(fan(slit))} = ${num(before)} mm wide before, and now it's ${num(half)} + ${num(fan(half))} = ${num(after)} mm.` },
      wrong: [
        ratio > 1
          ? { text: other, value: other, why: "The part from the slit does get narrower. But the fan gets twice as wide, and here it gains more than the slit loses.", mistake: "narrower-is-sharper", work: [`${num(slit)} mm becomes ${num(half)} mm`] }
          : { text: other, value: other, why: "The fan does get twice as wide. But with a slit this wide the fan is small, so it gains less than the slit loses.", mistake: "one-side", work: [`${num(fan(slit))} mm becomes ${num(fan(half))} mm`] },
        { text: choices[2], value: choices[2], why: "Both parts change by a factor of 2, but they aren't equally big, so the changes don't cancel.", mistake: "one-side" },
      ],
      solution: [`The wavelength is ${num(wave * 1e-6)} mm and the wall is ${num(far * 1000)} mm away.`, `With w = ${num(slit)} mm, the fan adds 2 × ${num(wave * 1e-6)} × ${num(far * 1000)} / ${num(slit)} = ${num(fan(slit))} mm, so it's ${num(before)} mm in all.`, `With w = ${num(half)} mm, the fan adds twice as much, ${num(fan(half))} mm, so it's ${num(after)} mm in all.`, `So the spot goes from ${num(before)} to ${num(after)} mm.`],
      sense: `The turning point is where the slit and the fan are equal, here at a slit of ${num(Math.sqrt(2 * wave * 1e-6 * far * 1000))} mm. Below that, every squeeze makes the spot wider.`,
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
      question: `A beam of ${name} flies at ${num(v)} m/s through a slit ${micros(w)} wide. Each one has a mass of ${mass} kg. On a screen ${L} m behind the slit, how far from the middle is the first place where none of them arrive, in thousandths of a mm? (h = 6.63 × 10⁻³⁴ J s.)`,
      right: { value: x / 1e-6, why: `λ = h/(m v) = ${mid(wave)} m, the angle is λ/w = ${mid(wave / (w * 1e-6))}, and times ${L} m that's ${num(x)} m.` },
      wrong: [
        { value: x / 1e-6 / TAU, why: "You used ħ to find the wavelength. A whole wave is a full turn, so you need h.", mistake: "h-or-hbar", work: [`1.055 × 10⁻³⁴ / (${mid(p)}) = ${num(wave / TAU)} m`, `then to the side ${num(x / TAU)} m`] },
        { value: (2 * x) / 1e-6, why: "That's the whole band, from one dark place to the other. From the middle it's half as far.", mistake: "only-half", work: [`2 × ${mid(x)} = ${num(round(2 * x, 3))} m`] },
        { value: x / 1e-6 / 1000, why: "Your digits are right. But a thousandth of a millimeter is 10⁻⁶ m, and three zeros got lost.", mistake: "power-of-ten", work: [`${num(x)} m taken as ${num(x / 1e-3)} thousandths of a mm`] },
      ],
      typed: { unit: "thousandths of a mm", hint: "Take three steps: from the speed to the wave, from the wave to the angle, and from the angle to the place on the screen." },
      solution: [`First the wave: p = ${mass} × ${num(v)} = ${mid(p)} kg·m/s, so λ = 6.63 × 10⁻³⁴ / (${mid(p)}) = ${mid(wave)} m.`, `Then the angle: the slit is ${mid(w * 1e-6)} m wide, so θ = λ/w = ${mid(wave / (w * 1e-6))} radians.`, `And last, the place on the screen: ${mid(wave / (w * 1e-6))} × ${L} m = ${num(x)} m.`, `That's ${num(x / 1e-6)} thousandths of a millimeter.`],
      sense: name.startsWith("mol") ? "This was really done in Vienna in 1999, with carbon molecules shaped like soccer balls. Even they fan out like waves." : `The slit is ${num((w * 1e-6) / wave, 2)} wavelengths wide, so the angle is small, just as we assumed.`,
      proof: () => (L * firstDark(waveByCrests(m, v), w * 1e-6)) / 1e-6,
    };
  }
  if (kind === 1) {
    const [story, goal, wave, waveText, lengths, unit, per] = r.pick([
      ...COLORS.map(([color, nm]) => [`You shine ${color} laser light of ${nm} nm through a slit`, "the wall", nm * 1e-9, `${num(nm * 1e-6)} mm`, [1, 2, 5, 10, 20], "mm", 1e-3] as const),
      ["You build a camera with no lens, just a small opening in the front, and point it at a distant street lamp. Use 550 nm for the wavelength", "the film", 550e-9, "0.00055 mm", [0.1, 0.15, 0.2, 0.3], "mm", 1e-3],
      ["A radar station sends waves of 3 cm through an opening", "the target", 0.03, "0.03 m", [200, 500, 1000, 3000], "m", 1],
    ] as const), L = r.pick(lengths), w = Math.sqrt(2 * wave * L), both = r.chance(0.3), right = both ? 2 * w : w, D = L / per, l = wave / per;
    return {
      question: `${story}. From the opening to ${goal} is ${num(L)} m. The spot there is about as wide as the opening plus the fan on both sides, w + 2 λ L/w. ${both ? "How wide is the smallest spot you can get" : "Which width w gives the smallest spot"}, in ${unit === "m" ? "meters" : unit}?`,
      right: { value: right / per, why: `The spot is smallest when both parts are equal: w = 2 λ L/w, so w = √(2 λ L) = ${num(w / per)} ${unit}.${both ? ` The spot is then twice that, ${num(right / per)} ${unit}.` : ""}` },
      wrong: [
        both
          ? { value: w / per, why: "That's the best width for the opening. The fan adds just as much again.", mistake: "one-side", work: [`√(2 × ${waveText} × ${num(D)} ${unit}) = ${num(w / per)} ${unit}`] }
          : { value: (2 * w) / per, why: "That's the width of the spot, the opening and the fan together. The question asks for the opening alone.", mistake: "stopped-early", work: [`${num(w / per)} + ${num(w / per)} = ${num((2 * w) / per)}`] },
        { value: (both ? 2 : 1) * Math.sqrt(l * D), why: "You counted the fan on one side only, but it spreads to the left and to the right.", mistake: "only-half", work: [`√(λ L) = ${num(Math.sqrt(l * D))}`, ...(both ? [`twice that is ${num(2 * Math.sqrt(l * D))}`] : [])] },
        { value: 2 * l * D, why: "That's w², in square units. You still have to take the square root.", mistake: "lost-square", work: [`2 × ${num(l)} × ${num(D)} = ${num(2 * l * D)}`] },
      ],
      typed: { unit, hint: "One part grows with w and the other shrinks. Where is their sum lowest? Look for the place where a small change in w changes nothing." },
      solution: [`There are two parts: w itself, and the fan, 2 λ L/w. A wide opening makes the first one big, and a narrow one makes the second one big.`, "Make w a little bigger, by dw. The first part grows by dw, and the second shrinks by 2 λ L/w² times dw.", "At the lowest point those two changes are equal: 2 λ L/w² = 1, so w² = 2 λ L.", `With λ = ${num(l)} ${unit} and L = ${num(D)} ${unit}: w² = ${mid(2 * l * D)}, and w = ${num(w / per)} ${unit}.`, both ? `Both parts are now ${num(w / per)} ${unit}, so the spot is ${num(right / per)} ${unit} wide.` : `The spot is then ${num((2 * w) / per)} ${unit} wide, half from the opening and half from the fan.`],
      sense: unit === "m" ? "That's why a radar that has to aim well needs a big dish." : goal === "the film" ? "People who build pinhole cameras really do use holes about this size. With smaller ones, the picture gets blurry again." : "Any other slit, narrower or wider, makes a bigger spot. That's the first question of this lesson, now with numbers.",
      proof: () => { const spot = (s: number) => s + (2 * l * D) / s, best = lowest(spot, w / per / 40, (w / per) * 40); return both ? spot(best) : best; },
    };
  }
  const [lamp, one, two] = r.pick([["A lamp with ordinary and heavy hydrogen gives off two red lines", 656.1, 656.28], ["A mercury lamp gives off two yellow lines", 577, 579.1], ["A sodium lamp gives off two yellow lines", 589, 589.6], ["A potassium flame gives off two deep red lines", 766.5, 769.9], ["A zinc lamp gives off two blue lines", 472.2, 481.1]] as const), order = r.pick([1, 2, 3]), middle = (one + two) / 2, part = middle / round(two - one, 4), lines = Math.round(part / order), train = part * middle * 1e-6, length = r.chance(0.5), sayPart = num(part, 4);
  if (lines < 30) return null;
  return {
    question: length
      ? `${lamp}, at ${one} and ${two} nm, and you want a grating to show them as two. About how long do the wave trains have to be for that, in mm? Use ${num(middle, 5)} nm for the wavelength.`
      : `${lamp}, at ${one} and ${two} nm. You look at the beam where each line of a grating runs ${many(order, "wavelength")} behind its neighbor. About how many lines does the grating need so that you can tell the two apart?`,
    right: { value: length ? train : lines, why: `They differ by one part in ${num(middle, 5)} / ${num(two - one)} = ${sayPart}. ${length ? `So the train has to be ${sayPart} waves long, which is ${num(train)} mm.` : `So the last line has to run ${sayPart} waves behind the first, and that takes ${num(lines)} lines.`}` },
    wrong: length
      ? [
        { value: part, why: `${sayPart} is the number of waves. The question asks how long they are all together.`, mistake: "stopped-early", work: [`${num(middle, 5)} / ${num(two - one)} = ${sayPart}`] },
        { value: middle / part, why: "You divided by the number of waves. But the train is made of all of them, one after another.", mistake: "wrong-way", work: [`${num(middle, 5)} / ${sayPart} = ${num(middle / part)}`] },
        { value: train / 2, why: "Half as long isn't enough. The arrows would go only halfway around, so they wouldn't cancel yet.", mistake: "only-half", work: [`${mid(train)} / 2 = ${num(train / 2)}`] },
      ]
      : [
        { value: order === 1 ? part / 2 : part, why: order === 1 ? "With half as many lines, the arrows slip by only half a turn. It takes a full turn for them to close into a ring." : `That's how many wavelengths the last line has to run behind the first. Each line gives you ${order} of them, so you need fewer lines.`, mistake: order === 1 ? "only-half" : "one-side", work: [order === 1 ? `${sayPart} / 2 = ${num(part / 2)}` : `${num(middle, 5)} / ${num(two - one)} = ${sayPart}`] },
        { value: order === 1 ? part * 2 : part * order, why: order === 1 ? "Twice as many would work too, but you don't need them. A slip of one full wave is enough." : `You multiplied by ${order}. But the farther each line runs behind, the fewer lines you need.`, mistake: order === 1 ? "only-half" : "wrong-way", work: [`${sayPart} × ${order === 1 ? 2 : order} = ${num(order === 1 ? part * 2 : part * order)}`] },
      ],
    typed: { unit: length ? "mm" : "lines", hint: "The two wavelengths differ by one part in how many? That's how many waves you have to compare." },
    solution: [`The two differ by ${num(round(two - one, 4))} nm out of ${num(middle, 5)} nm, which is one part in ${sayPart}.`, `After ${sayPart} waves of one, the other has slipped by just one wave. Then it cancels where the first one shines.`, length ? `So the grating has to compare waves that are ${sayPart} wavelengths apart, and the train has to be that long.` : `Each line runs ${many(order, "wavelength")} behind its neighbor, so N lines give ${order === 1 ? "N" : `${order} N`} wavelengths.`, length ? `${sayPart} × ${num(middle * 1e-6, 5)} mm = ${num(train)} mm.` : `${order === 1 ? "So N is" : `${order} N = ${sayPart}, so N is`} about ${num(lines)}.`],
    sense: length ? "A train like that has a fairly exact momentum, and the photon is somewhere along it. That's all you can say about its position." : "A good grating has a thousand lines or more per millimeter, so this is no problem in a lab.",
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
      const [story, d, unit] = r.pick([...CRYSTALS.map(([name, size]) => [`X-rays fall straight down on a crystal of ${name} whose layers are ${size} nm apart`, size as number, "nm"] as const), [`You clap in front of a long flight of stone steps, each ${steps} m deep, and the sound hits them head-on`, steps, "m"], [`Light falls straight on the shell of a beetle, whose thin layers are ${shell} nm apart`, shell, "nm"]] as const), one = unit === "m" ? "step" : "layer";
      return {
        question: `${story}. ${longest ? `What's the longest wave for which the echoes from all the ${one}s agree, in ${unit === "m" ? "meters" : unit}?` : `How much farther does the wave from the second ${one} travel than the wave from the first, in ${unit === "m" ? "meters" : unit}?`}`,
        right: { value: 2 * d, why: `The wave has to go to the next ${one} and back: 2 × ${d} = ${num(2 * d)} ${unit}.${longest ? " They all agree when that's one whole wave, so that's also the longest wave." : ""}` },
        wrong: [
          { value: d, why: "That's the distance there. The wave also has to come back.", mistake: "only-half", work: [`${longest ? "λ = " : ""}${d} ${unit}`] },
          { value: d / 2, why: longest ? "The rule is 2 d = λ, so you have to multiply by 2, not divide." : "The extra distance is twice the spacing, not half of it.", mistake: "wrong-way", work: [`${d} / 2 = ${num(d / 2)}`] },
          { value: 4 * d, why: longest ? "A wave that long comes back half a wave late, so neighbors cancel each other." : "You counted the round trip twice. The wave goes there once and comes back once.", mistake: "only-half", work: [`4 × ${d} = ${num(4 * d)}`] },
        ],
        typed: { unit, hint: `Follow the wave with your finger, to the next ${one} and back.` },
        solution: ["Compare two neighbors. Up to the first one, both waves travel the same distance.", `Then the second wave goes ${d} ${unit} farther and the same distance back: 2 × ${d} = ${num(2 * d)} ${unit}.`, ...(longest ? ["They agree when this extra distance is 1, 2, 3 or more whole waves. The longest wave is the one that fits in just once.", `So it is ${num(2 * d)} ${unit} long.`] : [])],
        sense: unit === "m" ? `That's a tone of about ${num(343 / (2 * d), 2)} swings per second. At some old temples with long stairs, you can really hear an echo like that.` : story.includes("beetle") ? `That's inside the shell. In air, the same light has waves about one and a half times as long${longest ? `, near ${num(3 * d, 2)} nm` : ""}. That's how a beetle can shine in color without any paint.` : "If a wave is longer than this, the layers can never get into step, and the crystal is like clear glass to it.",
        proof: () => extraWay(d, Math.PI / 2),
      };
    }
    const [stuff, d] = r.pick(CRYSTALS), s = r.pick([0.15, 0.2, 0.25, 0.3, 0.342, 0.4, 0.5]), angle = degrees(s), wave = 2 * d * s, way = kind === 1;
    return {
      question: `The layers in a crystal of ${stuff} are ${d} nm apart. A beam meets them at an angle of ${angle}° to the layers (sin ${angle}° = ${s}). ${way ? "How much farther does the wave from the second layer travel than the wave from the first, in nm?" : "This is the smallest angle that gives a strong beam. How long are the waves, in nm?"}`,
      right: { value: wave, why: `The extra distance is 2 d sin θ = 2 × ${d} × ${s} = ${num(wave)} nm.${way ? "" : " At the first strong beam, that's exactly one wave."}` },
      wrong: [
        { value: wave / 2, why: "That's only the way down. The wave from the deeper layer also has to come back up.", mistake: "only-half", work: [`${d} × ${s} = ${num(wave / 2)}`] },
        { value: 2 * d, why: "That would be right for a beam coming straight down. This one comes in at a slant, so the extra distance is shorter.", mistake: "one-side", work: [`2 × ${d} = ${num(2 * d)}`] },
        { value: (2 * d) / s, why: "You divided by the sine. That would give a nearly flat beam the longest extra distance, when really it has hardly any.", mistake: "wrong-way", work: [`2 × ${d} / ${s} = ${num((2 * d) / s)}`] },
      ],
      typed: { unit: "nm", hint: "The extra piece on the way down is d sin θ. What about the way up?" },
      solution: ["The wave from the second layer travels farther, once on the way down and once on the way up.", `Each of those pieces is d sin θ = ${d} × ${s} = ${mid(d * s)} nm.`, `Together that's ${num(wave)} nm.`, ...(way ? [] : ["At the first strong beam, the deeper wave is exactly one wavelength behind. So that's λ."])],
      sense: `It has to be less than 2 d = ${num(2 * d)} nm, the extra distance for a beam coming straight down.`,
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
        question: `${capital(rays)} with a wavelength of ${wave} nm hit an unknown crystal. You turn it slowly, starting with the layers parallel to the rays. The ${nth} strong beam comes when the layers are at ${angle}° to the rays (sin ${angle}° = ${s}). How far apart are the layers, in nm?`,
        right: { value: found, why: `2 d sin θ = ${n === 1 ? "λ" : `${n} λ`}, so d = ${n === 1 ? "" : `${n} × `}${wave} / (2 × ${s}) = ${num(found)} nm.` },
        wrong: [
          { value: 2 * found, why: "The extra distance is there and back, 2 d sin θ. You counted only one of the two.", mistake: "only-half", work: [`${n === 1 ? "" : `${n} × `}${wave} / ${s} = ${num(2 * found)}`] },
          ...(n > 1 ? [{ value: found / n, why: `For the ${nth} strong beam the extra distance is ${n} waves, not one.`, mistake: "one-side", work: [`${wave} / (2 × ${s}) = ${num(found / n)}`] }] : [{ value: wave / 2, why: "You left out the angle. That would be right for a beam coming straight down on the layers.", mistake: "one-side", work: [`${wave} / 2 = ${num(wave / 2)}`] }]),
          { value: (n * wave * s) / 2, why: "You multiplied by the sine. In 2 d sin θ = n λ, a smaller angle goes with a bigger spacing, so the sine belongs on the bottom.", mistake: "wrong-way", work: [`${n === 1 ? "" : `${n} × `}${wave} × ${s} / 2 = ${num((n * wave * s) / 2)}`] },
        ],
        typed: { unit: "nm", hint: `How many waves long is the extra distance at the ${nth} strong beam? Then solve 2 d sin θ = n λ for d.` },
        solution: ["The deeper wave travels an extra distance of 2 d sin θ.", `At the ${nth} strong beam, that's ${n === 1 ? "one wavelength" : `${n} wavelengths`}: 2 d sin θ = ${n === 1 ? wave : `${n} × ${wave} = ${num(n * wave)}`} nm.`, `Divide by 2 and by the sine: d = ${num(n * wave)} / (2 × ${s}) = ${num(found)} nm.`],
        sense: `Some of the layers in ${stuff} are this far apart. So you could look it up in a table of crystals and say what you have.`,
        proof: () => solve((q) => extraWay(q, Math.asin(s)) - n * wave, 0.001, 20),
      };
    }
    if (kind === 1) {
      const k = Math.floor((2 * d) / wave + 1e-9), room = (2 * d) / wave;
      if (k < 1 || Math.abs(room - Math.round(room)) < 0.03) return null;
      return {
        question: `The layers in ${stuff} are ${d} nm apart. A beam of ${rays} with a wavelength of ${wave} nm hits them. You turn the crystal from 0° up to 90° between the beam and the layers. How many strong beams do these layers give along the way?`,
        right: { value: k, why: `sin θ = n λ/(2 d) = n × ${num(wave / (2 * d))}. A sine can't be more than 1, so n can go up to ${k}.` },
        wrong: [
          { value: Math.floor(d / wave), why: "You compared the wave with d. But the extra distance can grow to 2 d, there and back.", mistake: "only-half", work: [`${d} / ${wave} = ${num(d / wave)}`] },
          { value: k + 1, why: `For n = ${k + 1}, the sine would have to be ${num((wave / (2 * d)) * (k + 1))}, and no angle has a sine above 1.`, mistake: "one-side", work: [`2 × ${d} / ${wave} = ${num(room)}, rounded up`] },
          { value: 2 * k, why: "You counted each beam twice. Between 0° and 90°, each n comes up just once.", mistake: "only-half", work: [`2 × ${k} = ${2 * k}`] },
          ...(k > 1 ? [{ value: 1, why: "The one with n = 1 is there. But an extra distance of two or more whole waves works too.", mistake: "one-side", work: ["2 d sin θ = λ has one answer"] }] : [{ value: 3, why: "For that, the extra distance would have to be three waves long. It's at most 2 d, which isn't enough.", mistake: "one-side" }]),
        ],
        typed: { unit: "", hint: "How long can the extra distance get? How many whole waves fit into that?" },
        solution: ["You get a strong beam whenever the extra distance 2 d sin θ is a whole number of waves.", `As you turn the crystal, the extra distance grows from 0 to 2 d = ${num(2 * d)} nm.`, `Into ${num(2 * d)} nm, a wave of ${wave} nm fits ${num(room)} times. So only n = ${k === 1 ? "1 is" : `1 to ${k} are`} possible: ${many(k, "beam")}.`],
        sense: "Shorter waves give more beams, and a wave longer than 2 d gives none at all.",
        // Turn the crystal in small steps and count each time another whole wave has come into the extra way.
        proof: () => { let count = 0; for (let i = 0; i < 9000; i++) if (Math.floor(extraWay(d, (i * Math.PI) / 18000) / wave) < Math.floor(extraWay(d, ((i + 1) * Math.PI) / 18000) / wave)) count++; return count; },
      };
    }
    const [block, widest] = r.pick([["graphite", 0.335], ["beryllium", 0.198], ["iron", 0.203], ["lead", 0.286], ["bismuth", 0.395]] as const), between = round(widest * r.pick([1.2, 1.4, 1.6, 1.8]), 2), above = round(widest * r.pick([2.2, 2.5, 3]), 2), swap = r.chance(0.5);
    const show = (first: number, second: number, what: string) => (swap ? what.replace("A", String(second)).replace("B", String(first)) : what.replace("A", String(first)).replace("B", String(second)));
    const right = `Only the ${above} nm waves`, fast = `Only the ${between} nm waves`, both = "Both kinds", none = "Neither kind";
    return {
      question: `A long block is made of countless tiny crystals of ${block}, turned every which way. The widest spacing between its layers is ${widest} nm. Neutrons with waves of ${show(between, above, "A nm and others with waves of B nm")} fly into it. Which of them come out straight ahead at the far end?`,
      right: { text: right, value: right, why: `The block can throw a wave out sideways only if it's shorter than 2 d = ${num(2 * widest)} nm. ${above} nm is longer, so those neutrons go straight through.` },
      wrong: [
        { text: fast, value: fast, why: `These are the faster ones, but pushing hard doesn't help. Their waves are shorter than ${num(2 * widest)} nm, so somewhere there's a grain at the right angle to throw them out sideways.`, mistake: "daily-picture" },
        { text: both, value: both, why: `It's true that both waves are longer than ${widest} nm. But the limit is 2 d, down and back up, and that's ${num(2 * widest)} nm.`, mistake: "only-half", work: [`${between} and ${above} are both more than ${widest}`] },
        { text: none, value: none, why: "To a neutron, a solid is mostly empty space. It takes many layers together to turn it aside, and they can agree only if the wave is short enough.", mistake: "daily-picture" },
      ],
      solution: ["Layers throw a wave out when 2 d sin θ = n λ, and the sine is at most 1.", `So the longest wave any layers here can throw out is 2 × ${widest} = ${num(2 * widest)} nm.`, `Waves of ${between} nm are shorter. With so many grains, there's always one at the right angle, so they get lost to the side.`, `Waves of ${above} nm are longer. No grain can turn them, so they come out the far end.`],
      sense: "Reactors use blocks like this as filters to get slow, cold neutrons.",
      proof: () => { const thrown = (wave: number) => { for (let i = 1; i <= 900; i++) if (extraWay(widest, (i * Math.PI) / 1800) >= wave) return true; return false; }; return thrown(between) ? (thrown(above) ? none : right) : thrown(above) ? fast : both; },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [block, d] = r.pick([["graphite", 0.335], ["beryllium", 0.198], ["iron", 0.203], ["lead", 0.286], ["bismuth", 0.395], ["magnesium oxide", 0.243], ["silicon", 0.314]] as const), speed = r.chance(0.5), wave = 2 * d, p = h / (wave * 1e-9), v = p / neutron, E = (p * p) / (2 * neutron) / eV / 1e-3, right = speed ? v : E;
    return {
      question: `You need slow neutrons, so you send a mixed beam into a block of tiny crystals of ${block}. The widest spacing between its layers is ${d} nm. Only neutrons that no layers can throw out come straight through. ${speed ? "What's the highest speed they can have, in m/s?" : "What's the highest energy of motion they can have, in thousandths of an eV?"} (h = 6.63 × 10⁻³⁴ J s, the mass is 1.67 × 10⁻²⁷ kg${speed ? "" : ", 1 eV = 1.602 × 10⁻¹⁹ J"}.)`,
      right: { value: right, why: `The wave has to be longer than 2 d = ${num(wave)} nm, so the momentum has to be below h/(2 d) = ${mid(p)} kg·m/s. ${speed ? `Divided by the mass, that's ${num(v)} m/s` : `Then p²/2m is ${num(E)} thousandths of an eV`}.` },
      wrong: [
        { value: speed ? 2 * v : 4 * E, why: "You took d as the longest wave that gets thrown out. It's 2 d, because the wave goes down and back up.", mistake: "only-half", work: [`λ = ${d} nm`, speed ? `v = h/(m λ) = ${num(2 * v)} m/s` : `p²/2m = ${num(4 * E)} thousandths of an eV`] },
        { value: speed ? v / TAU : E / TAU ** 2, why: "You used ħ with a whole wavelength. A whole wave goes with h.", mistake: "h-or-hbar", work: [`p = 1.055 × 10⁻³⁴ / (${mid(wave * 1e-9)}) = ${num(p / TAU)}`] },
        speed
          ? { value: Math.sqrt((2 * h * 2.998e8) / (wave * 1e-9 * neutron)), why: "You used h c/λ for the energy. That's the rule for light, not for neutrons.", mistake: "not-the-momentum", work: [`E = h c/λ = ${num((h * 2.998e8) / (wave * 1e-9))} J`, "v = √(2 E/m)"] }
          : { value: (h * 2.998e8) / (wave * 1e-9) / eV / 1e-3, why: "That's h c/λ, the energy of light with this wavelength. For a neutron it's p²/2m.", mistake: "not-the-momentum", work: [`h c/λ = ${num((h * 2.998e8) / (wave * 1e-9))} J`] },
      ],
      typed: { unit: speed ? "m/s" : "thousandths of an eV", hint: "Which wavelength is just too long for every layer? Then go from the wave to the momentum." },
      solution: [`The sine is at most 1, so the longest wave that gets thrown out is 2 d = 2 × ${d} = ${num(wave)} nm.`, "Whatever comes through has a longer wave than that, so it has less momentum.", `At the limit p = h/λ = 6.63 × 10⁻³⁴ / (${mid(wave * 1e-9)}) = ${fine(p)} kg·m/s.`, speed ? `v = p/m = ${fine(p)} / (1.67 × 10⁻²⁷) = ${num(v)} m/s.` : `E = p²/2m = (${fine(p)})² / (2 × 1.67 × 10⁻²⁷) = ${mid((p * p) / (2 * neutron))} J.`, ...(speed ? [] : [`In electron volts that's ${mid(E * 1e-3)}, or ${num(E)} thousandths.`])],
      sense: speed ? "At room temperature, neutrons fly at about 2,200 m/s, so these are cold ones." : "At room temperature, neutrons have about 25 thousandths of an eV, so these are cold ones.",
      proof: () => { const test = (u: number) => waveByCrests(neutron, u) * 1e9 - extraWay(d, Math.PI / 2), u = solve(test, 10, 1e5); return speed ? u : (0.5 * neutron * u * u) / eV / 1e-3; },
    };
  }
  if (kind === 1) {
    const [stuff, d] = r.pick([["graphite", 0.213], ["graphite", 0.123], ["aluminum", 0.234], ["aluminum", 0.202], ["gold", 0.235], ["gold", 0.204], ["silver", 0.236], ["table salt", 0.282], ["ice", 0.39]] as const), wave = r.pick([0.0037, 0.005, 0.0087, 0.01, 0.0122, 0.0137, 0.0173]), L = r.pick([0.135, 0.14, 0.2, 0.3, 0.5]), R = round((wave * L * 1000) / d, 3), found = (wave * L * 1000) / R;
    if (R < 3 || R / (L * 1000) > 0.1) return null;
    return {
      question: `Fast electrons with waves of ${wave} nm go through a thin film of powder. On a screen ${num(L * 1000)} mm straight behind it, you see a bright ring with a radius of ${num(R)} mm. It's the first strong beam from one set of layers. The angles are small, so you can use θ in place of sin θ. How far apart are the layers, in nm?`,
      right: { value: found, why: `The ray is turned by ${num(R)} / ${num(L * 1000)} = ${fine(R / (L * 1000))} radians, and that's 2 θ. So 2 d θ = λ gives d = ${wave} / ${fine(R / (L * 1000))} = ${num(round(found, 3))} nm.` },
      wrong: [
        { value: found / 2, why: "You took the angle on the screen for θ. But the ray meets the layers at θ and leaves them at θ, so it turns by 2 θ in all.", mistake: "only-half", work: [`θ = ${fine(R / (L * 1000))}`, `d = ${wave} / (2 × ${fine(R / (L * 1000))}) = ${num(round(found / 2, 3))}`] },
        { value: 2 * found, why: `You halved the angle, which is right, but then you left out the 2 in 2 d sin θ = λ.`, mistake: "only-half", work: [`θ = ${fine(R / (L * 2000))}`, `d = ${wave} / ${fine(R / (L * 2000))} = ${num(round(2 * found, 3))}`] },
        { value: (wave * R) / (L * 1000), why: "You multiplied instead of dividing. A bigger ring comes from layers that are closer together.", mistake: "wrong-way", work: [`${wave} × ${fine(R / (L * 1000))} = ${num(round((wave * R) / (L * 1000), 3))}`] },
      ],
      typed: { unit: "nm", hint: "By what angle is the ray turned away from straight ahead? And how is that related to θ?" },
      solution: [`The ray goes ${num(R)} mm to the side over a distance of ${num(L * 1000)} mm, so it's turned by ${fine(R / (L * 1000))} radians.`, `It meets the layers at θ and leaves them at θ on the other side. That's a turn of 2 θ, so θ = ${fine(R / (L * 2000))}.`, `Bragg's law for the first beam: 2 d θ = λ.`, `d = ${wave} / (2 × ${fine(R / (L * 2000))}) = ${num(round(found, 3))} nm.`],
      sense: `Some of the layers in ${stuff} are this far apart. You get a whole ring because the powder has grains turned every which way.`,
      proof: () => solve((q) => extraWay(q, Math.atan(R / (L * 1000)) / 2) - wave, 0.001, 50),
    };
  }
  const [stuff, d] = r.pick(PLAIN), wave = r.pick([0.12, 0.15, 0.18, 0.2, 0.24, 0.3, 0.36]), n = r.pick([2, 3]);
  if (wave / (2 * d) > 0.9) return null;
  const s = wave / (2 * d), angle = degrees(s), part = round(wave / n, 4), right = `Waves of ${num(part)} nm`, longer = `Waves of ${num(wave * n)} nm`, half = `Waves of ${num(wave * (n - 0.5) / n)} nm`, none = "No others";
  return {
    question: `From a beam of neutrons with all kinds of speeds, you want only the ones with waves of ${wave} nm. You take a crystal of ${stuff} with layers ${d} nm apart and turn it to ${angle}°, where 2 d sin θ is exactly ${wave} nm. Which unwanted neutrons come out in the same direction?`,
    right: { text: right, value: right, why: `An extra distance of ${wave} nm is one wave of ${wave} nm, but it's also exactly ${n} waves of ${num(part)} nm. So those agree too.` },
    wrong: [
      { text: longer, value: longer, why: `An extra distance of ${wave} nm is only ${n === 2 ? "half" : "a third"} of a wave like that, so the layers don't agree.`, mistake: "wrong-way", work: [`${n} × ${wave} = ${num(wave * n)}`] },
      { text: none, value: none, why: "You used the rule only with n = 1. The extra distance can be any whole number of waves, so shorter ones fit too.", mistake: "one-side", work: ["2 d sin θ = λ, and nothing else"] },
      { text: half, value: half, why: `A wave like that doesn't fit into ${wave} nm a whole number of times, so all those layers cancel it.`, mistake: "one-side", work: [`${wave} / ${num(wave * (n - 0.5) / n)} = ${num(n / (n - 0.5))}`] },
    ],
    solution: [`At this angle, the wave from each deeper layer travels ${wave} nm farther.`, "Every wave that fits into that a whole number of times arrives in step: 2 d sin θ = n λ.", `n = 1 gives ${wave} nm, the ones you want. n = ${n} gives ${wave} / ${n} = ${num(part)} nm.`, `So neutrons ${n === 2 ? "twice" : "three times"} as fast come out too, in exactly the same direction.`],
    sense: "Labs know this problem well. They put a filter in front, like a block of graphite, or they sort the neutrons by speed first.",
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
        question: `Suppose an electron stays within ${a} nm of a proton. In eV and nanometers, its energy is about 0.0381/a² − 1.44/a. ${want === "all" ? "What's its total energy" : want === "price" ? "What's its energy of motion, the price of being squeezed into so little room" : "What's its electric energy, the part that comes from the pull, with its sign"}, in eV?`,
        right: { value: right, why: want === "all" ? `The price is 0.0381 / ${plain(a * a)} = ${mid(price)}, and the gain is 1.44 / ${a} = ${num(gain)}. Together that's ${mid(price)} − ${num(gain)} = ${num(E)} eV.` : want === "price" ? `The first part is the price: 0.0381 / ${a}² = 0.0381 / ${plain(a * a)} = ${mid(price)} eV.` : `The second part is the pull: −1.44 / ${a} = ${num(-gain)} eV.` },
        wrong: want === "all"
          ? [
            { value: -gain, why: "That's only the gain from the pull. Being squeezed into so little room also costs energy of motion.", mistake: "one-side", work: [`−1.44 / ${a} = ${num(-gain)}`] },
            { value: PRICE / a - gain, why: "You divided 0.0381 by a instead of a². The price goes with the square.", mistake: "lost-square", work: [`0.0381 / ${a} = ${num(PRICE / a)}`, `${num(PRICE / a)} − ${num(gain)} = ${num(PRICE / a - gain)}`] },
            { value: price + gain, why: "The pull lowers the energy, so its part has to be subtracted. You added it.", mistake: "wrong-way", work: [`${mid(price)} + ${num(gain)} = ${num(price + gain)}`] },
          ]
          : want === "price"
            ? [
              { value: PRICE / a, why: "You divided by a only once. The momentum goes with 1/a, but the energy of motion goes with its square.", mistake: "lost-square", work: [`0.0381 / ${a} = ${num(PRICE / a)}`] },
              { value: gain, why: "That's the size of the gain from the pull. The price is the first part.", mistake: "stopped-early", work: [`1.44 / ${a} = ${num(gain)}`] },
              { value: PRICE * a * a, why: "You multiplied by a². But less room costs more, so a² belongs on the bottom.", mistake: "wrong-way", work: [`0.0381 × ${plain(a * a)} = ${num(PRICE * a * a)}`] },
            ]
            : [
              { value: gain, why: "You have the right size. But the pull lowers the energy, so it needs a minus sign.", mistake: "wrong-way", work: [`1.44 / ${a} = ${num(gain)}`] },
              { value: -GAIN / a ** 2, why: "The square belongs to the energy of motion. The electric energy goes with 1/a.", mistake: "lost-square", work: [`−1.44 / ${plain(a * a)} = ${num(-GAIN / a ** 2)}`] },
              { value: E, why: "That's both parts together. The question asks for the pull alone.", mistake: "stopped-early", work: [`${mid(price)} − ${num(gain)} = ${num(E)}`] },
            ],
        typed: { unit: "eV", hint: "The first part, with a², is the price of having little room. The second part is the gain from the pull." },
        solution: [`The price: 0.0381/a² = 0.0381 / ${plain(a * a)} = ${mid(price)} eV. That's the energy of motion.`, `The gain: −1.44/a = −1.44 / ${a} = ${num(-gain)} eV. That's the electric energy.`, ...(want === "all" ? [`Together: ${mid(price)} − ${num(gain)} = ${num(E)} eV.`] : [`The question asks for the ${want === "price" ? "first" : "second"} one: ${num(right)} eV.`])],
        sense: want !== "all" ? `Together with the other part, that makes ${num(E)} eV. The lowest possible is −13.6 eV, at 0.053 nm.` : E > 0 ? "The total is above zero, so the electron wouldn't stay there by itself. It would spring back." : a < 0.045 ? "That's higher than the −13.6 eV at the best size. If you let go, the atom would spring back." : a < 0.065 ? "That's very close to the lowest possible value, −13.6 eV." : "That's higher than the −13.6 eV at the best size. Left alone, the atom would shrink.",
        // The same with momentum and force: energy of motion from ħ/a in kilograms and meters, and the pull added up from far away.
        proof: () => { const p = hbar / (a * 1e-9), motion = (p * p) / (2 * electron) / eV, pull = area(() => 2.307e-28 / eV, 0, 1 / (a * 1e-9), 10); return want === "all" ? motion - pull : want === "price" ? motion : -pull; },
      };
    }
    const [who, times] = r.pick(HEAVIER), energy = r.chance(0.5), heavy = r.chance(0.5) ? times : r.pick([2, 3, 4, 5, 8, 10]), known = heavy === times, right = energy ? 13.6 * heavy : 53 / heavy, unit = energy ? "eV" : "thousandths of a nm";
    return {
      question: `${known ? `${capital(who)} is like a heavy electron, with ${num(times)} times the mass. Suppose it takes an electron's place near a proton` : `Suppose electrons were ${heavy === 2 ? "twice" : `${heavy} times`} as heavy as they are and everything else stayed the same`}. The best size is a = ħ²/(m e²), and the energy there is −e²/(2 a). For hydrogen, that's 53 thousandths of a nm and −13.6 eV. ${energy ? "How much energy would it take to pull this atom apart, in eV?" : "How big would this atom be, in thousandths of a nm?"}`,
      right: { value: right, why: energy ? `The mass is on the bottom in a, so the atom is ${num(heavy)} times smaller. At a distance ${num(heavy)} times smaller, the energy is ${num(heavy)} times bigger: ${num(heavy)} × 13.6 = ${num(right)} eV.` : `The mass is on the bottom, so ${num(heavy)} times the mass makes the atom ${num(heavy)} times smaller. 53 / ${num(heavy)} = ${num(right)}.` },
      wrong: [
        { value: energy ? 13.6 / heavy : 53 * heavy, why: energy ? "You divided. But a heavier particle gets closer to the nucleus, and there it's held more tightly." : "You multiplied. But m is on the bottom in a = ħ²/(m e²). A heavy particle pays less for little room, so it gets closer.", mistake: "wrong-way", work: [energy ? `13.6 / ${num(heavy)} = ${num(13.6 / heavy)}` : `53 × ${num(heavy)} = ${num(53 * heavy)}`] },
        { value: energy ? 13.6 * heavy * heavy : 53 / heavy ** 2, why: `You squared the ${num(heavy)}. In a = ħ²/(m e²), the mass isn't squared.`, mistake: "lost-square", work: [`${num(heavy)}² = ${num(heavy * heavy)}`] },
        { value: energy ? 13.6 : 53, why: "That would be true if the mass didn't matter. The pull is the same, but the price of motion, p²/2m, isn't.", mistake: "one-side", work: ["same charge, so the same atom"] },
      ],
      typed: { unit, hint: "Where is the mass in a = ħ²/(m e²), on the top or on the bottom?" },
      solution: ["With the same momentum, a heavy particle has less energy of motion, because the price is p²/2m.", `So it can get closer: a = ħ²/(m e²) is ${num(heavy)} times smaller, 53 / ${num(heavy)} = ${num(53 / heavy)} thousandths of a nm.`, ...(energy ? [`The energy is −e²/(2 a). When a is ${num(heavy)} times smaller, it's ${num(heavy)} times as big: ${num(heavy)} × 13.6 = ${num(right)} eV.`] : [])],
      sense: known ? `Atoms like that can be made for a moment. (We kept the proton still. Really it moves too, and that makes the actual atom about ${num(1 + times / 1836, 2)} times as big as we calculated.)` : "So the size of everything around us depends on the mass of the electron.",
      proof: () => { const best = lowest((a) => total(a, 1, 1 / heavy), 0.01 / heavy, 0.5 / heavy); return energy ? -total(best, 1, 1 / heavy) : best * 1000; },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [z, name] = r.pick(IONS.slice(1)), want = r.pick(["energy", "size", "motion"] as const), E = 13.6 * z * z, right = want === "size" ? 53 / z : E;
      return {
        question: `${capital(name)} nucleus has ${z} positive charges. Suppose it has only one electron left. The pull in the formula is then −${z} e²/a. For hydrogen, the best size is 53 thousandths of a nm, with −13.6 eV. ${want === "energy" ? "How much energy does it take to pull this last electron away, in eV?" : want === "size" ? "How big is this ion, in thousandths of a nm?" : "What's the electron's energy of motion there, in eV? (In hydrogen it's 13.6 eV.)"}`,
        right: { value: right, why: want === "size" ? `The pull is ${z} times as strong, and e² is on the bottom in a = ħ²/(m e²). So the ion is ${z} times smaller: 53 / ${z} = ${num(right)}.` : want === "motion" ? `The ion is ${z} times smaller, and the energy of motion goes with 1/a². So it's ${z}² = ${z * z} times as big: ${num(E, 6)} eV.` : `The pull is ${z} times as strong and acts at 1/${z} of the distance. So everything is ${z}² = ${z * z} times as big: ${num(E, 6)} eV.` },
        wrong: want === "size"
          ? [
            { value: 53 * z, why: "A stronger pull brings the electron closer, so the size has to go down.", mistake: "wrong-way", work: [`53 × ${z} = ${num(53 * z)}`] },
            { value: 53 / z ** 2, why: `The energy goes with the square of the charge. The size is just ${z} times smaller, without a square.`, mistake: "lost-square", work: [`53 / ${z * z} = ${num(53 / z ** 2)}`] },
            { value: 53, why: "That's the size of hydrogen. The pull is stronger here, so the best size is smaller.", mistake: "one-side", work: ["one electron, so the same size"] },
          ]
          : [
            { value: 13.6 * z, why: want === "motion" ? `The electron has ${z} times less room. That makes its momentum ${z} times as big, and the energy goes with the square.` : `You counted the stronger pull, but not that the ion is smaller too. Each of those gives a factor of ${z}.`, mistake: "lost-square", work: [`${z} × 13.6 = ${num(13.6 * z)}`] },
            { value: 2 * E, why: want === "motion" ? "That's the size of the electric energy. The energy of motion is half of that." : "That's the gain from the pull alone. Half of it goes into the energy of motion.", mistake: "one-side", work: [`${z * z} × 27.2 = ${num(2 * E, 6)}`] },
            { value: 13.6 / z, why: "You divided. But a stronger pull holds the electron closer and tighter.", mistake: "wrong-way", work: [`13.6 / ${z} = ${num(13.6 / z)}`] },
          ],
        typed: { unit: want === "size" ? "thousandths of a nm" : "eV", hint: want === "size" ? "Put the stronger pull in place of e² in a = ħ²/(m e²)." : "How much smaller is the ion? And what happens to the pull and the motion at that size?" },
        solution: [`The pull is ${z} times as strong. With ${z} e² in place of e², we get a = ħ²/(${z} m e²), so the ion is ${z} times smaller, ${num(53 / z)} thousandths of a nm.`, `The energy of motion goes with 1/a², so it's ${z * z} times as big: ${z * z} × 13.6 = ${num(E, 6)} eV.`, `The pull goes with ${z}/a, so it's also ${z} × ${z} = ${z * z} times as big: −${num(2 * E, 6)} eV.`, want === "size" ? "Both have grown by the same factor, so this is the best size again." : `Together ${num(E, 6)} − ${num(2 * E, 6)} = ${num(-E, 6)} eV.${want === "energy" ? ` So it takes ${num(E, 6)} eV to pull the electron away.` : " The question asks for the energy of motion alone."}`],
        sense: z < 11 ? "Ions like this really exist in very hot gas, like the gas around the Sun, and the rule fits them well." : "Energies like that belong to X-rays. When an electron drops into an empty place deep inside a heavy atom, X-rays come out.",
        proof: () => { const best = lowest((a) => total(a, z), 0.005 / z, 0.6 / z); return want === "size" ? best * 1000 : want === "motion" ? PRICE / best ** 2 : -total(best, z); },
      };
    }
    if (kind === 1) {
      const [z, name] = r.pick(IONS), E = 13.6 * z * z;
      return {
        question: `In the hot gas around a star, some atoms have lost all but one of their electrons. For one kind, it takes ${num(E)} eV to pull that last electron away. How many positive charges does the nucleus have? (For hydrogen it takes 13.6 eV.)`,
        right: { value: z, why: `The energy goes with the square of the charge. ${num(E)} / 13.6 = ${z * z}, and √${z * z} = ${z}.` },
        wrong: [
          { value: z * z, why: "That's how many times bigger the energy is. It goes with the square of the charge, so take the square root.", mistake: "lost-square", work: [`${num(E)} / 13.6 = ${z * z}`] },
          { value: (z * z) / 2, why: "You cut it in half. But the stronger pull and the smaller size are two factors that multiply, so you need a square root.", mistake: "lost-square", work: [`${z * z} / 2 = ${num((z * z) / 2)}`] },
          { value: z / Math.SQRT2, why: "You compared it with 27.2 eV. That's the pull alone in hydrogen, and half of it goes into the motion. Pulling the electron away takes 13.6 eV.", mistake: "one-side", work: [`${num(E)} / 27.2 = ${num((z * z) / 2)}`, `√${num((z * z) / 2)} = ${num(z / Math.SQRT2)}`] },
        ],
        typed: { unit: "charges", hint: "How many times as big is it as in hydrogen? And how does the energy grow with the charge?" },
        solution: [`Compare it with hydrogen: ${num(E)} / 13.6 = ${z * z}.`, "With Z charges, the pull is Z times as strong and the size is Z times smaller, so the energy is Z² times as big.", `Z² = ${z * z}, so Z = ${z}. That's ${name} nucleus.`],
        sense: "This is how astronomers find out which atoms are in a star and how hot it is.",
        proof: () => solve((q) => -total(lowest((a) => total(a, q), 0.002 / q, 0.6 / q), q) - E, 0.5, 60),
      };
    }
    const k = r.pick([0.4, 0.5, 0.6, 0.7, 0.75, 1.5, 2, 2.5, 3, 4]), motion = 13.6 / k ** 2, pull = 27.2 / k, E = motion - pull, cost = E + 13.6, tight = k < 1, who = r.pick(["A hydrogen atom", "The atom in the graph “Find the best size”", "An atom of heavy hydrogen, which is the same size as the ordinary kind,"]);
    return {
      question: `${who} has an energy of motion of 13.6 eV and an electric energy of −27.2 eV. How much energy does it take to ${tight ? "squeeze" : "stretch"} it to ${k} times its natural size, in eV?`,
      right: { value: cost, why: `At ${k} times the size, the motion costs 13.6 / ${num(round(k * k, 5))} = ${fine(motion)} eV and the pull gives −27.2 / ${k} = ${fine(-pull)} eV. That's ${num(E)} eV in all, and getting there from −13.6 eV takes ${num(cost)} eV.` },
      wrong: [
        { value: E, why: "That's the energy it ends up with. You have to supply the difference from the −13.6 eV it had before.", mistake: "stopped-early", work: [`${fine(motion)} − ${fine(pull)} = ${num(E)}`] },
        tight
          ? { value: motion - 13.6, why: "You counted only the price of the smaller room. But the electron also gets closer to the nucleus, and the pull gives you something back.", mistake: "one-side", work: [`${fine(motion)} − 13.6 = ${num(motion - 13.6)}`] }
          : { value: 27.2 - pull, why: "You counted only what it costs to pull the electron away from the nucleus. But with more room its motion costs less, and that gives you something back.", mistake: "one-side", work: [`27.2 − ${fine(pull)} = ${num(27.2 - pull)}`] },
        { value: 13.6 - 13.6 / k, why: "You let the energy of motion go with 1/a. It goes with 1/a², because the momentum gets squared.", mistake: "lost-square", work: [`13.6 / ${k} − 27.2 / ${k} = ${num(-13.6 / k)}`, `from −13.6 up to there: ${num(13.6 - 13.6 / k)}`] },
      ],
      typed: { unit: "eV", hint: "Find both parts at the new size. The energy of motion goes with 1/a², the electric energy with 1/a." },
      solution: [`The energy of motion goes with 1/a²: 13.6 / ${k}² = 13.6 / ${num(round(k * k, 5))} = ${fine(motion)} eV.`, `The electric energy goes with 1/a: −27.2 / ${k} = ${fine(-pull)} eV.`, `Together that's ${fine(motion)} − ${fine(pull)} = ${num(E)} eV.`, `It was −13.6 eV before, so you have to supply ${num(E)} − (−13.6) = ${num(cost)} eV.`],
      sense: "You have to pay whether you stretch the atom or squeeze it. That's what makes the natural size the best one.",
      proof: () => { const best = lowest((a) => total(a), 0.01, 0.4), steps = 4000; let work = 0; for (let i = 0; i < steps; i++) { const a = best * (1 + ((k - 1) * (i + 0.5)) / steps); work += ((-2 * PRICE) / a ** 3 + GAIN / a ** 2) * ((best * (k - 1)) / steps); } return work; },
    };
  }
  const kind = r.int(0, 3);
  if (kind <= 1) {
    const [name, m, mass] = r.pick([["neutron", neutron, "1.67 × 10⁻²⁷"], ["hydrogen atom", 1.67e-27, "1.67 × 10⁻²⁷"], ["helium atom", 6.65e-27, "6.65 × 10⁻²⁷"], ["lithium atom", 1.15e-26, "1.15 × 10⁻²⁶"], ["sodium atom", 3.82e-26, "3.82 × 10⁻²⁶"], ["rubidium atom", 1.44e-25, "1.44 × 10⁻²⁵"]] as const), [place, g] = r.pick([["on the Earth", 9.8], ["on the Moon", 1.62], ["on Mars", 3.71], ["on Titan, a moon of Saturn", 1.35], ["on Venus", 8.87]] as const);
    const cube = (hbar * hbar) / (m * m * g), z = Math.cbrt(cube), unit = 1e-6;
    return {
      question: `${capital(place)}, ${an(name)} is above a perfect mirror that always bounces it back. Gravity pulls it down, with g = ${g} m/s². Lying on the mirror would mean an exact position, and that costs energy of motion. If it stays within a height z, its energy is about ħ²/(2 m z²) + m g z. Which z is best, in thousandths of a mm? (ħ = 1.055 × 10⁻³⁴ J s, m = ${mass} kg.)`,
      right: { value: z / unit, why: `At the lowest point, the two slopes cancel: ħ²/(m z³) = m g. So z³ = ħ²/(m² g) = ${num(cube)} m³, and z = ${num(z)} m.` },
      wrong: [
        { value: Math.cbrt(cube / 2) / unit, why: "The slope of 1/z² is −2/z³. That 2 cancels the 2 in ħ²/2m, but in your work it stayed.", mistake: "lost-square", work: [`z³ = ħ²/(2 m² g) = ${num(cube / 2)} m³`, `z = ${num(Math.cbrt(cube / 2))} m`] },
        { value: (Math.cbrt(TAU * TAU) * z) / unit, why: "You used h. Staying within a height z goes with a momentum of about ħ/z.", mistake: "h-or-hbar", work: [`z³ = h²/(m² g) = ${num(cube * TAU * TAU)} m³`] },
      ],
      typed: { unit: "thousandths of a mm", hint: "Do what the lesson does with the atom, and find where the two slopes balance. The slope of 1/z² is −2/z³." },
      solution: ["Two things compete here: staying low costs energy of motion, and going high costs energy of height.", "The slope of ħ²/(2 m z²) is −ħ²/(m z³). The slope of m g z is m g.", "At the best height they cancel, so ħ²/(m z³) = m g, and z³ = ħ²/(m² g).", `z³ = (1.055 × 10⁻³⁴)² / ((${mass})² × ${g}) = ${mid(cube)} m³.`, `The cube root is ${mid(z)} m, which is ${num(z / unit)} thousandths of a millimeter.`],
      sense: name === "neutron" ? "This has been measured. Very slow neutrons above a mirror do stay at a height of about a hundredth of a millimeter, and none are found much lower." : "It's the size of an atom all over again, with gravity in place of the electric pull. And gravity is so weak that this “atom” is thousands of times bigger.",
      proof: () => lowest((q) => ((hbar / 1e-6) ** 2 / (2 * m * q * q) + m * g * q * 1e-6) * 1e30, z / unit / 30, (z / unit) * 30),
    };
  }
  if (kind === 2) {
    const [stuff, weak, light] = r.pick([["silicon", 11.7, 0.26], ["germanium", 16, 0.12], ["gallium arsenide", 12.9, 0.067], ["indium phosphide", 12.5, 0.08], ["zinc oxide", 8.5, 0.24], ["cadmium sulfide", 8.9, 0.2], ["cadmium selenide", 9.5, 0.13]] as const), size = r.chance(0.5), a = (0.053 * weak) / light, E = (13600 * light) / weak ** 2;
    return {
      question: `In a crystal of ${stuff}, a foreign atom with one electron too many holds on to it only loosely. The crystal in between makes the pull ${weak} times weaker, and the electron moves as if it had only ${light} of its mass. Use a = ħ²/(m e²) and E = −e²/(2 a), where hydrogen has 0.053 nm and 13.6 eV. ${size ? "How far out does this electron reach, in nm?" : "How much energy does it take to free it, in thousandths of an eV?"}`,
      right: { value: size ? a : E, why: size ? `e² is ${weak} times smaller, and m is ${light} of what it was. Both are on the bottom: 0.053 × ${weak} / ${light} = ${num(a)} nm.` : `In e²/(2 a), the pull e² is ${weak} times smaller and a is ${weak}/${light} times bigger. So it's 13.6 × ${light} / ${weak}² = ${num(E / 1000)} eV.` },
      wrong: size
        ? [
          { value: 0.053 * weak, why: "You used the weaker pull but left out the smaller mass. A light electron pays more for little room, so it stays farther out.", mistake: "one-side", work: [`0.053 × ${weak} = ${num(0.053 * weak)}`] },
          { value: 0.053 * weak * light, why: "The mass went the wrong way. m is on the bottom, so less mass makes the size bigger.", mistake: "wrong-way", work: [`0.053 × ${weak} × ${light} = ${num(0.053 * weak * light)}`] },
          { value: (0.053 * weak ** 2) / light, why: "The square of the pull belongs in the energy. In the size, e² isn't squared.", mistake: "lost-square", work: [`0.053 × ${weak}² / ${light} = ${num((0.053 * weak ** 2) / light)}`] },
        ]
        : [
          { value: 13600 / weak ** 2, why: "You left out the smaller mass. It makes the atom bigger and the electron easier to free.", mistake: "one-side", work: [`13.6 / ${weak}² = ${num(13.6 / weak ** 2)} eV`] },
          { value: (13600 * light) / weak, why: `You used the weaker pull only once. But it counts twice: directly, and because it makes the atom bigger.`, mistake: "lost-square", work: [`13.6 × ${light} / ${weak} = ${num((13.6 * light) / weak)} eV`] },
          { value: 13600 / weak ** 2 / light, why: "The mass went the wrong way. Less mass means a bigger atom and a weaker hold.", mistake: "wrong-way", work: [`13.6 / (${weak}² × ${light}) = ${num(13.6 / weak ** 2 / light)} eV`] },
        ],
      typed: { unit: size ? "nm" : "thousandths of an eV", hint: "Put the new pull and the new mass into a = ħ²/(m e²). By what factor does each one change the size?" },
      solution: [`Start with a = ħ²/(m e²). The pull e² is ${weak} times weaker, and it's on the bottom, so a grows ${weak} times.`, `The mass is ${light} of the usual one and it's on the bottom too, so a grows by another factor of 1/${light} = ${num(1 / light)}.`, `a = 0.053 × ${weak} / ${light} = ${num(a)} nm.`, ...(size ? [] : [`In E = e²/(2 a), e² is ${weak} times smaller and a is ${weak}/${light} times bigger. So the ${weak} comes in twice.`, `13.6 × ${light} / ${weak}² = ${num(E / 1000)} eV, which is ${num(E)} thousandths.`])],
      sense: size ? `The atoms in the crystal are about 0.25 nm apart, so this electron is spread over a great many of them.` : "At room temperature, each particle has about 25 thousandths of an eV, so most of these electrons are free. That's how a transistor gets its charges.",
      proof: () => { const best = lowest((q) => total(q, 1 / weak, 1 / light), (0.053 * weak) / 10, 0.053 * weak * 100); return size ? best : -total(best, 1 / weak, 1 / light) * 1000; },
    };
  }
  const [pair, times] = r.pick([["An electron and its opposite, a positron,", 1], ["A muon and its opposite, both 207 times as heavy as an electron,", 207], ["A proton and an antiproton, both 1,836 times as heavy as an electron,", 1836], ["A pion and its opposite, both 273 times as heavy as an electron,", 273]] as const), size = r.chance(0.5), nm = (2 * 53) / times, E = (6.8 * times) / (times > 1 ? 1000 : 1), right = size ? nm : E, unit = size ? "thousandths of a nm" : times > 1 ? "thousands of eV" : "eV";
  return {
    question: `${pair} can circle each other for a moment, like a tiny atom. They're equally heavy, so both of them move, and each has a momentum of about ħ/a, where a is the distance between them. ${size ? "What's the best distance, in thousandths of a nm?" : `How much energy does it take to pull them apart, in ${unit}?`} (Hydrogen, where only the electron moves, has 53 thousandths of a nm and 13.6 eV.)`,
    right: { value: right, why: `The price gets paid twice, once for each: ħ²/(m a²) instead of ħ²/(2 m a²). That doubles the best distance and halves the energy.${times > 1 ? ` The bigger mass then changes each of them by a factor of ${num(times)}.` : ""}` },
    wrong: [
      { value: size ? 53 / times : 2 * E, why: "You let only one of them move. Here both are equally heavy, so both have to pay for the little room.", mistake: "one-side", work: [`${times === 1 ? "just as in hydrogen" : size ? `53 / ${num(times)}` : `13.6 × ${num(times)}`}: ${num(size ? 53 / times : 13.6 * times)}${size ? "" : " eV"}`] },
      { value: size ? 53 / 2 / times : 4 * E, why: "With two partners moving, the price goes up, not the pull. A higher price keeps them farther apart.", mistake: "wrong-way", work: [size ? `53 / ${times === 1 ? "2" : `(2 × ${num(times)})`} = ${num(53 / 2 / times)}` : `2 × 13.6${times === 1 ? "" : ` × ${num(times)}`} = ${num(27.2 * times)} eV`] },
      { value: size ? (4 * 53) / times : E / 2, why: "The price has doubled, and in the best size it isn't squared. So the factor is 2, not 4.", mistake: "lost-square", work: [size ? `4 × 53${times === 1 ? "" : ` / ${num(times)}`} = ${num((4 * 53) / times)}` : `13.6${times === 1 ? "" : ` × ${num(times)}`} / 4 = ${num(3.4 * times)} eV`] },
    ],
    typed: { unit, hint: "Write the energy as in the lesson, but let both of them pay p²/2m. What changes in the formula?" },
    solution: ["Each of the two has a momentum of ħ/a, so each pays ħ²/(2 m a²). Together that's ħ²/(m a²).", "The gain is −e²/a, as before.", "That's the energy of hydrogen with twice the price, as if m were half as big. So the best distance is a = 2 ħ²/(m e²), twice as big.", `Distance: 2 × 53${times > 1 ? ` / ${num(times)}` : ""} = ${num(nm)} thousandths of a nm.`, `Energy: −e²/(2 a) is half that of hydrogen${times > 1 ? `, times ${num(times)} for the mass` : ""}: ${num(6.8 * times)} eV.`],
    sense: times === 1 ? "This atom really exists. It's called positronium, and it lasts less than a millionth of a second before the two destroy each other." : "Heavy partners sit close together, so it takes X-rays or more to pull them apart.",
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
        question: `An electron is trapped in a small box. On the lowest step it has an energy of ${e} eV. How much does it have on the ${nth(n)} step, in eV?`,
        right: { value: n * n * e, why: `${n} half-waves fit into the box instead of one. So the momentum is ${n} times as big, and the energy is ${n}² = ${n * n} times as big: ${n * n} × ${e} = ${num(n * n * e)} eV.` },
        wrong: [
          { value: n * e, why: `The momentum is ${n} times as big, but the energy of motion goes with its square.`, mistake: "lost-square", work: [`${n} × ${e} = ${num(n * e)}`] },
          { value: (n * n - 1) * e, why: `That's what it takes to lift the electron up from the lowest step. The question asks for the energy of the step itself.`, mistake: "step-for-jump", work: [`(${n * n} − 1) × ${e} = ${num((n * n - 1) * e)}`] },
          { value: 2 ** (n - 1) * e, why: "You doubled the energy from each step to the next. The steps go 1, 4, 9, 16, the squares of the numbers.", mistake: "lost-square", work: [`2${raised(n - 1)} × ${e} = ${num(2 ** (n - 1) * e)}`] },
        ],
        typed: { unit: "eV", hint: "How many half-waves are in the box? What does that do to the momentum, and then to the energy?" },
        solution: [`On step ${n} there are ${n} half-waves in the box, so the wave is ${n} times shorter than on the lowest step.`, `A wave ${n} times shorter means ${n} times the momentum, and ${n * n} times the energy p²/2m.`, `${n * n} × ${e} = ${num(n * n * e)} eV.`],
        sense: "The steps in a box get farther and farther apart as you climb: 1, 4, 9, 16, 25.",
        proof: () => { const L = Math.sqrt((PRICE * Math.PI ** 2) / e); return boxEnergy(n, L); },
      };
    }
    if (kind === 1) {
      const L = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 2.4, 3, 5]), n = r.pick([1, 2, 3, 4, 5]), wave = (2 * L) / n;
      return {
        question: `An electron is trapped in a box ${L} nm long, and its wave is zero at both walls. On the ${nth(n)} step there ${n === 1 ? "is 1 half-wave" : `are ${n} half-waves`} in the box. How long is a whole wave, in nm?`,
        right: { value: wave, why: `${n === 1 ? "Half a wave fills" : `${n} half-waves fill`} ${L} nm, so one half-wave is ${num(L / n)} nm long, and a whole wave is ${num(wave)} nm.` },
        wrong: [
          { value: L / n, why: "That's one half-wave. A whole wave has a hill and a valley, so it's twice as long.", mistake: "only-half", work: [n === 1 ? `the box is ${L} nm long` : `${L} / ${n} = ${num(L / n)}`] },
          { value: L * n * 2, why: "You multiplied by the number of half-waves. But the more of them fit in, the shorter each one is.", mistake: "wrong-way", work: [`2 × ${L} × ${n} = ${num(2 * L * n)}`] },
          { value: L / (2 * n), why: "You cut it in half once more. A whole wave is two half-waves, so you have to double it.", mistake: "only-half", work: [`${L} / ${2 * n} = ${num(L / (2 * n))}`] },
        ],
        typed: { unit: "nm", hint: "How long is one half-wave? How many of those make a whole wave?" },
        solution: [`The wave has to be zero at both walls, so only whole half-waves fit in. Here ${n === 1 ? "it's one" : `there are ${n}`}.`, `One half-wave is ${L} / ${n} = ${num(L / n)} nm long.`, `A whole wave is twice that: ${num(wave)} nm.`],
        sense: n === 1 ? "The lowest wave is longer than the box itself, and only half of it is inside." : `To check, ${n} times ${num(wave / 2)} nm makes ${L} nm again.`,
        // Walk through the box and count zeros: the wave whose next zeros fall on the wall after n arcs.
        proof: () => { const crossings = (w: number) => { let count = 0; for (let i = 1; i <= 4000; i++) if (Math.sin((TAU * L * (i - 0.5)) / 4000 / w) * Math.sin((TAU * L * (i + 0.5)) / 4000 / w) <= 0) count++; return count; }; let [a, b] = [L / (n + 1), 2 * L * 1.3]; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (crossings(m) >= n) a = m; else b = m; } return a; },
      };
    }
    const steps = r.pick([["a hydrogen atom", [-13.6, -3.4, -1.51, -0.85, -0.54]], ["a helium ion", [-54.4, -13.6, -6.04, -3.4]], ["a mercury atom", [-10.4, -5.5, -3.7, -1.6]], ["a sodium atom", [-5.1, -3.0, -1.9, -1.5]]] as const), [atom, list] = steps, low = r.int(0, list.length - 2), up = r.int(low + 1, list.length - 1), takes = r.chance(0.4), E = round(list[up] - list[low], 5);
    return {
      question: `In ${atom}, one step is at ${num(list[up])} eV and a lower one is at ${num(list[low])} eV. ${takes ? "The electron is on the lower step, and light lifts it to the upper one. How much energy did the photon have, in eV?" : "The electron drops from the upper step to the lower one. How much energy does the photon carry away, in eV?"}`,
      right: { value: E, why: `The photon is the difference between the two steps: ${num(list[up])} − (${num(list[low])}) = ${num(E)} eV.` },
      wrong: [
        { value: -list[low], why: `That's how far the lower step is below zero. The electron ${takes ? "doesn't go all the way up to zero, it stops at" : "doesn't come from zero, it starts at"} ${num(list[up])} eV.`, mistake: "step-for-jump", work: [`0 − (${num(list[low])}) = ${num(-list[low])}`] },
        { value: round(-list[up] - list[low], 5), why: "You added the two. Both are below zero, so the distance between them is their difference.", mistake: "step-for-jump", work: [`${num(-list[up])} + ${num(-list[low])} = ${num(round(-list[up] - list[low], 5))}`] },
        { value: -list[up], why: "That's how far the upper step is below zero. A photon never tells you about one step, only about the difference between two.", mistake: "step-for-jump", work: [`0 − (${num(list[up])}) = ${num(-list[up])}`] },
      ],
      typed: { unit: "eV", hint: "How far is it from one step to the other?" },
      solution: ["Energy doesn't get lost. What the electron gives away, the light carries off, and it works the other way around too.", `From ${num(list[low])} to ${num(list[up])} eV is ${num(-list[low])} − ${num(-list[up])} = ${num(E)} eV.`],
      sense: `${E > 3.2 ? "That's ultraviolet light, which no human eye can see." : E < 1.6 ? "That's infrared light, which no human eye can see." : "That's light you can see."}`,
      proof: () => { let climbed = 0, at: number = list[low]; const s = E / 1000; while (at < list[up] - s / 2) { at += s; climbed += s; } return climbed; },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 3);
    if (kind === 0) {
      const L = r.pick([0.8, 1, 1.5, 2, 2.5, 3]), e = round(LOWEST / L ** 2, 3), low = r.pick([1, 1, 2, 2, 3]), up = low + r.pick([1, 1, 2, 3]), takes = r.chance(0.4), units = up * up - low * low, E = units * e;
      return {
        question: `An electron is trapped in a box ${L} nm long. Its lowest energy is ${num(e)} eV, and step n has n² times as much. ${takes ? `Light lifts it from step ${low} to step ${up}` : `It drops from step ${up} to step ${low}`}. How many eV ${takes ? "did the photon have" : "does the photon carry"}?`,
        right: { value: E, why: `Step ${up} is at ${up * up} units and step ${low} is at ${low * low}. The difference is ${units} units, and ${units} × ${num(e)} = ${num(E)} eV.` },
        wrong: [
          { value: up * up * e, why: `That's the whole energy of step ${up}. But the light carries only the difference, and there's already ${low * low === 1 ? "one unit" : `an energy of ${low * low} units`} on step ${low}.`, mistake: "step-for-jump", work: [`${up * up} × ${num(e)} = ${num(up * up * e)}`] },
          { value: (up - low) ** 2 * e, why: `You subtracted first and squared afterward. The energies are the squares, so square first: ${up * up} − ${low * low}.`, mistake: "lost-square", work: [`(${up} − ${low})² × ${num(e)} = ${num((up - low) ** 2 * e)}`] },
          { value: (up + low) * e === E ? (up * up + low * low) * e : (up - low) * e, why: (up + low) * e === E ? "You added the two steps, but the light carries only the difference." : `You counted the steps as if they were evenly spaced. They're at 1, 4, 9 and 16 units.`, mistake: (up + low) * e === E ? "step-for-jump" : "lost-square", work: [(up + low) * e === E ? `(${up * up} + ${low * low}) × ${num(e)} = ${num((up * up + low * low) * e)}` : `(${up} − ${low}) × ${num(e)} = ${num((up - low) * e)}`] },
        ],
        typed: { unit: "eV", hint: `Count in units of the lowest energy. How many units is step ${up}, and how many is step ${low}?` },
        solution: [`Count in units of the lowest energy, ${num(e)} eV.`, `Step ${up} is at ${up}² = ${up * up}, and step ${low} is at ${low}² = ${low * low}.`, `The jump is ${up * up} − ${low * low} = ${units} units.`, `${units} × ${num(e)} = ${num(E)} eV.`],
        sense: `${E >= 1.6 && E <= 3.2 ? "That's light you can see." : E > 3.2 ? "That's ultraviolet light." : "That's infrared light."} In a smaller box, the same jump would give bluer light.`,
        proof: () => boxEnergy(up, L) - boxEnergy(low, L),
      };
    }
    if (kind === 1) {
      const L = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1.5, 2, 2.5, 3, 4, 5]), e = LOWEST / L ** 2;
      return {
        question: `In a box 1 nm long, the lowest energy of an electron is 0.376 eV. What is it in a box ${L} nm long, in eV?`,
        right: { value: e, why: `The energy goes with 1/L², so it's 0.376 / ${L}² = 0.376 / ${num(round(L * L, 5))} = ${num(e)} eV.` },
        wrong: [
          { value: LOWEST / L, why: "You divided by the length only once. The momentum goes with 1/L, but the energy goes with its square.", mistake: "lost-square", work: [`0.376 / ${L} = ${num(LOWEST / L)}`] },
          { value: LOWEST * L * L, why: "You multiplied. But in a smaller box the wave is shorter and the energy is higher.", mistake: "wrong-way", work: [`0.376 × ${num(round(L * L, 5))} = ${num(LOWEST * L * L)}`] },
          { value: LOWEST * L, why: "A bigger box doesn't mean more energy. It means a longer wave, so less momentum and less energy.", mistake: "wrong-way", work: [`0.376 × ${L} = ${num(LOWEST * L)}`] },
        ],
        typed: { unit: "eV", hint: "How does the wavelength change with the box? And what does that do to the momentum, and then to the energy?" },
        solution: [`The box is ${L < 1 ? "shorter" : "longer"}, ${L} nm instead of 1 nm. So the longest wave that fits is also ${L} times as long.`, `The momentum h/λ is then 1/${L} of what it was, and the energy p²/2m is 1/${L}² of what it was.`, `0.376 / ${num(round(L * L, 5))} = ${num(e)} eV.`],
        sense: L < 1 ? "Less room, more energy. It's the same price that keeps atoms from shrinking." : "More room, less energy. In a box the size of a room, the steps would be so close together that nobody could tell them apart.",
        proof: () => boxEnergy(1, L),
      };
    }
    if (kind === 2) {
      const [gas, a, b, unit] = r.pick([["hydrogen", 457, 2467, "THz"], ["a strange new material", 300, 420, "THz"], ["a dye", 390, 510, "THz"], ["an unknown element", 240, 560, "THz"], ["helium that has lost one electron", 1828, 9868, "THz"], ["a hot vapor", 350, 610, "THz"], ["a glowing crystal", 180, 430, "THz"]] as const), direct = r.chance(0.6), right = direct ? a + b : b;
      return {
        question: direct
          ? `In the light from ${gas}, there's a line at ${num(a)} ${unit} from the drop from step 3 to step 2, and one at ${num(b)} ${unit} from step 2 to step 1. What frequency does the light have for a drop straight from step 3 to step 1, in ${unit}?`
          : `In the light from ${gas}, there's a line at ${num(a + b)} ${unit} from the drop from step 3 to step 1, and one at ${num(a)} ${unit} from step 3 to step 2. What frequency does the light have for the drop from step 2 to step 1, in ${unit}?`,
        right: { value: right, why: direct ? `The energies add up: E₃ − E₂ and E₂ − E₁ together make E₃ − E₁. And energy is h times frequency, so ${num(a)} + ${num(b)} = ${num(a + b)}.` : `The long drop is the two short ones together, so the missing one is ${num(a + b)} − ${num(a)} = ${num(b)}.` },
        wrong: direct
          ? [
            { value: Math.abs(b - a), why: "You took the difference. But the direct drop is bigger than either of its two parts, so its light has the highest frequency.", mistake: "step-for-jump", work: [`${num(Math.max(a, b))} − ${num(Math.min(a, b))} = ${num(Math.abs(b - a))}`] },
            { value: (a + b) / 2, why: "That's the average. The two drops come one after the other, so their energies add up.", mistake: "only-half", work: [`(${num(a)} + ${num(b)}) / 2 = ${num((a + b) / 2)}`] },
            { value: b, why: "That's only the second part. The drop from 3 to 2 belongs to it too.", mistake: "one-side", work: [`from 2 to 1: ${num(b)}`] },
          ]
          : [
            { value: 2 * a + b, why: "You added the two. But the drop from 2 to 1 is part of the long one, so it has to give less than the long one.", mistake: "step-for-jump", work: [`${num(a + b)} + ${num(a)} = ${num(2 * a + b)}`] },
            { value: a + b, why: "That's the whole drop from 3 to 1. The question asks for its second part.", mistake: "stopped-early", work: [`from 3 to 1: ${num(a + b)}`] },
            { value: a, why: "That's the first part. The second part doesn't have to be the same size.", mistake: "one-side", work: [`from 3 to 2: ${num(a)}`] },
          ],
        typed: { unit, hint: "Think of stairs. Two drops, one after the other, end up where the direct drop does." },
        solution: ["Each photon carries the difference between two steps, h f.", "(E₃ − E₂) + (E₂ − E₁) = E₃ − E₁, because E₂ cancels.", direct ? `So the frequencies add up as well: ${num(a)} + ${num(b)} = ${num(a + b)} ${unit}.` : `So the missing one is the difference: ${num(a + b)} − ${num(a)} = ${num(b)} ${unit}.`],
        sense: "People noticed sums like this in the light of many gases long before anyone knew about the steps.",
        proof: () => { const ground = -7000, two = ground + b, three = two + a; return direct ? three - ground : two - ground; },
      };
    }
    const [name, t, words] = r.pick([["An excited atom", 1e-8, "10⁻⁸ seconds"], ["The upper step of a hydrogen atom", 1.6e-9, "1.6 × 10⁻⁹ seconds"], ["The upper step of a sodium atom", 1.6e-8, "1.6 × 10⁻⁸ seconds"], ["An excited molecule of a dye", 4e-9, "4 × 10⁻⁹ seconds"], ["An excited atom that keeps getting hit by others", 2e-11, "2 × 10⁻¹¹ seconds"], ["A state inside an excited atom", 5e-15, "5 × 10⁻¹⁵ seconds"], ["An excited electron in a grain of glowing paint", 2e-8, "2 × 10⁻⁸ seconds"], ["An excited nucleus", 1.4e-7, "1.4 × 10⁻⁷ seconds"], ["A short-lived step of an atom", 3e-12, "3 × 10⁻¹² seconds"]] as const), E = 6.58e-16 / t, tens = Math.floor(Math.log10(E) + 1e-9), unit = 10 ** tens;
    return {
      question: `${name} lasts only about ${words}. By about how much is its energy blurred, in units of 10${raised(tens)} eV? (ħ = 6.58 × 10⁻¹⁶ eV s.)`,
      right: { value: E / unit, why: `The blur is about ħ/Δt = 6.58 × 10⁻¹⁶ / (${words.replace(" seconds", "")}) = ${num(E)} eV.` },
      wrong: [
        { value: (TAU * E) / unit, why: "You used h. You can't tell two energies apart as long as their arrows are less than about one radian apart, and one radian goes with ħ.", mistake: "h-or-hbar", work: [`4.14 × 10⁻¹⁵ / Δt = ${num(TAU * E)} eV`] },
        { value: (6.58e-16 * t) / 10 ** Math.floor(Math.log10(6.58e-16 * t) + 1e-9), why: "You multiplied by the time. Then a step that lasts forever would be the blurriest, when really it's perfectly sharp.", mistake: "wrong-way", work: [`6.58 × 10⁻¹⁶ × ${words.replace(" seconds", "")} = ${num(6.58e-16 * t)}`] },
        { value: E / unit / 10, why: "Your digits are right, but a power of ten got lost in the division.", mistake: "power-of-ten", work: [`taken as ${num(E / 10)} eV`] },
      ],
      typed: { unit: `× 10${raised(tens)} eV`, hint: "It's the argument about the short lump again, with time instead of distance and energy instead of momentum." },
      solution: ["Energy is a rate of turning, ħ ω. To know a rate well, you have to watch it for a long time.", `After Δt, two arrows whose rates differ by Δω are Δω Δt radians apart. Below about 1 radian you can't tell them apart, so ω is blurred by about 1/Δt.`, `The energy is ħ ω, so it's blurred by about ħ/Δt = 6.58 × 10⁻¹⁶ / (${words.replace(" seconds", "")}) = ${num(E)} eV.`],
      sense: `The light itself carries ${name.includes("nucleus") ? "thousands of" : name.includes("inside") ? "hundreds of" : "a few"} eV, so the blur is small next to that.`,
      proof: () => solve((e) => (e / 6.58e-16) * t - 1, E / 100, E * 100) / unit,
    };
  }
  const kind = r.int(0, 3);
  if (kind === 0) {
    const [look, E] = r.pick([["red", 1.9], ["orange", 2.05], ["yellow", 2.12], ["green", 2.35], ["blue-green", 2.5], ["blue", 2.7], ["infrared", 0.8], ["infrared", 1.2]] as const), [up, low] = r.pick([[2, 1], [2, 1], [3, 2], [3, 1]] as const), units = up * up - low * low, L = Math.sqrt((units * LOWEST) / E);
    return {
      question: `Tiny grains of a single material glow in different colors, depending on their size. Treat a grain as a box for one electron. If the box were 1 nm long, the lowest energy would be 0.376 eV. How long is the box if the drop from step ${up} to step ${low} gives ${look} light of ${E} eV? Answer in nm.`,
      right: { value: L, why: `The jump is ${up * up} − ${low * low} = ${units} units, so one unit is ${E} / ${units} = ${num(E / units)} eV. That's 0.376/L², so L = √(0.376 / ${num(E / units)}) = ${num(L)} nm.` },
      wrong: [
        { value: Math.sqrt((up * up * LOWEST) / E), why: `You took the whole energy of step ${up} for the light. But the electron keeps ${low * low === 1 ? "one unit" : `${low * low} units`} on step ${low}.`, mistake: "step-for-jump", work: [`L = √(${up * up} × 0.376 / ${E}) = ${num(Math.sqrt((up * up * LOWEST) / E))}`] },
        { value: L * L, why: "That's L². The energy goes with 1/L², so take the square root at the end.", mistake: "lost-square", work: [`${units} × 0.376 / ${E} = ${num(L * L)}`] },
        { value: 1 / L, why: "Your fraction is upside down. A higher energy goes with a smaller box.", mistake: "wrong-way", work: [`√(${E} / (${units} × 0.376)) = ${num(1 / L)}`] },
      ],
      typed: { unit: "nm", hint: "How many units is the jump? That gives you the lowest energy in this box, and then its length." },
      solution: [`In units of the lowest energy the jump is ${up}² − ${low}² = ${units}.`, `So the lowest energy in this box is ${E} / ${units} = ${mid(E / units)} eV.`, "In a box of 1 nm it would be 0.376 eV, and it goes with 1/L².", `L² = 0.376 / ${mid(E / units)} = ${mid(L * L)}, and L = ${num(L)} nm.`],
      sense: `${E > 2.3 ? "Bluer light, smaller box." : "Redder light, larger box."} Real grains are a few nanometers wide, because the electron in them moves as if it were lighter, and because the material adds some energy of its own.`,
      proof: () => solve((q) => boxEnergy(up, q) - boxEnergy(low, q) - E, 0.1, 10),
    };
  }
  if (kind === 1) {
    const N = r.pick([4, 6, 8, 10, 12]), L = round(0.14 * (N + 1) + r.pick([0, 0.05, 0.1]), 2), e = LOWEST / L ** 2, half = N / 2, E = (N + 1) * e, wave = 1240 / E, color = r.chance(0.5);
    return {
      question: `In a long dye molecule, ${N} electrons move freely along a chain of atoms, as if in a box ${L} nm long. Each step has room for two of them, one for each direction of spin. The molecule is at its lowest energy. ${color ? "What's the smallest photon energy that can lift an electron to a free step, in eV?" : "What wavelength of light, in nm, is just enough to lift one of them to a free step?"} (One electron alone in a box of 1 nm has at least 0.376 eV${color ? "" : ", and λ = 1,240/E in nm and eV"}.)`,
      right: { value: color ? E : wave, why: `With two on each step, ${half} steps are full. The shortest way up is from step ${half} to step ${half + 1}: ${(half + 1) ** 2} − ${half ** 2} = ${N + 1} units of ${mid(e)} eV, or ${num(E)} eV.${color ? "" : ` That's light of ${num(wave)} nm.`}` },
      wrong: ([
        [3 * e, "You lifted an electron from step 1 to step 2. But step 2 is full, so there's no room for another one.", "one-side", `(4 − 1) × ${mid(e)} = ${num(3 * e)} eV`],
        [(2 * N + 1) * e, `You gave each electron its own step. With two directions of spin there's room for two, so only ${half} steps are full.`, "only-half", `${(N + 1) ** 2} − ${N * N} = ${2 * N + 1} units`],
        [(half + 1) ** 2 * e, `That's the whole energy of step ${half + 1}. The electron already had ${half ** 2} units on step ${half}.`, "step-for-jump", `${(half + 1) ** 2} × ${mid(e)} = ${num(round((half + 1) ** 2 * e, 3))} eV`],
      ] as const).map(([v, why, mistake, line]) => ({ value: color ? v : 1240 / v, why, mistake, work: [line, ...(color ? [] : [`1,240 / ${mid(v)} = ${num(round(1240 / v, 3))} nm`])] })),
      typed: { unit: color ? "eV" : "nm", hint: "Fill the steps from the bottom, two electrons on each. Which is the highest full step?" },
      solution: [`In a box of ${L} nm, the lowest energy is 0.376 / ${L}² = ${mid(e)} eV. The steps are at 1, 4, 9 and so on times that.`, `Fill them from the bottom, two on each step: ${N} electrons fill ${half} steps.`, `The nearest free step is number ${half + 1}. The jump is ${(half + 1) ** 2} − ${half ** 2} = ${N + 1} units.`, `${N + 1} × ${mid(e)} = ${mid(E)} eV.`, ...(color ? [] : [`λ = 1,240 / ${mid(E)} = ${num(round(wave, 3))} nm.`])],
      sense: wave > 387 && wave < 775 ? "That's light we can see. The dye takes it out of white light, and that's why it looks colored. Longer molecules absorb redder light." : wave >= 775 ? "That's infrared. A shorter molecule would absorb visible light, and then we'd see a color." : "That's ultraviolet, so this one looks colorless. Longer molecules absorb visible light, and those are the dyes.",
      proof: () => { const places: number[] = []; for (let n = 1; n <= N + 3; n++) places.push(boxEnergy(n, L), boxEnergy(n, L)); const jump = Math.min(...places.slice(N).map((q) => q - places[N - 1])); return color ? jump : 1240 / jump; },
    };
  }
  if (kind === 2) {
    const [who, times, L, unitText, unit] = r.pick([["a proton in a nucleus, 1,836 times as heavy as an electron,", 1836, r.pick([5, 6, 8, 10, 12]) * 1e-6, "million eV", 1e6], ["a neutron in a nucleus, 1,839 times as heavy as an electron,", 1839, r.pick([5, 7, 9, 10]) * 1e-6, "million eV", 1e6], ["a hydrogen atom in a tiny cage in a crystal, 1,837 times as heavy as an electron,", 1837, r.pick([0.05, 0.08, 0.1, 0.15]), "thousandths of an eV", 1e-3], ["a helium atom in a tiny cage in a crystal, 7,300 times as heavy as an electron,", 7300, r.pick([0.05, 0.08, 0.1]), "thousandths of an eV", 1e-3]] as const), E = LOWEST / times / L ** 2, jump = r.chance(0.4), right = ((jump ? 3 : 1) * E) / unit;
    return {
      question: `An electron in a box of 1 nm has a lowest energy of 0.376 eV. Now think of ${who} trapped in a box ${num(L)} nm long. ${jump ? "How much energy does it take to lift it from the first step to the second" : "What's its lowest energy"}, in ${unitText}? (The energy is n² h²/(8 m L²).)`,
      right: { value: right, why: `The mass makes the energy ${num(times)} times smaller, and the box makes it 1/(${num(L)})² = ${num(1 / L ** 2)} times ${L < 1 ? "larger" : "smaller"}. ${jump ? "The jump from 1 to 2 is 3 units. " : ""}That's ${num(right * unit)} eV in all.` },
      wrong: [
        { value: right * times, why: "You left out the mass. It's on the bottom, so a heavy particle pays less for little room.", mistake: "one-side", work: [`0.376 / (${num(L)})² = ${num(LOWEST / L ** 2)} eV`] },
        { value: right * L, why: "You divided by the length only once. The energy goes with 1/L².", mistake: "lost-square", work: [`0.376 / (${num(times)} × ${num(L)}) = ${num(LOWEST / times / L)} eV`] },
        { value: jump ? right / 3 : right * 4, why: jump ? "That's the lowest step. From there to the second step is 4 − 1 = 3 units." : "That's the second step. The question asks for the lowest one, with n = 1.", mistake: "stopped-early", work: [`${jump ? "1 unit" : "4 units"}: ${num(((jump ? right / 3 : right * 4) * unit))} eV`] },
      ],
      typed: { unit: unitText, hint: "Two things are different from the electron: the mass and the length. Which way does each one change the energy, and is it squared?" },
      solution: ["In n² h²/(8 m L²), both the mass and L² are on the bottom.", `The mass is ${num(times)} times as big, so in a box of 1 nm we'd have 0.376 / ${num(times)} = ${mid(LOWEST / times)} eV.`, `The box is ${num(L)} nm long, so divide by (${num(L)})² = ${num(L * L)}. That gives ${mid(E)} eV.`, ...(jump ? [`From the first step to the second is 4 − 1 = 3 units: ${num(3 * E)} eV.`] : []), `That's ${num(right)} ${unitText}.`],
      sense: unit === 1e6 ? "That's millions of eV, when electrons in atoms have only a few. It's why nuclei give off gamma rays, and why nuclear reactions release so much more energy than fire." : `At room temperature, a particle has about 25 thousandths of an eV. ${3 * E > 0.05 ? "The first jump, 3 units, is more than that, so even in a warm room the atom is mostly on its lowest step." : "The first jump, 3 units, isn't much more than that, or even less, so these steps show up clearly only in the cold."}`,
      proof: () => { const E1 = (6.626e-34 / (2 * L * 1e-9)) ** 2 / (2 * times * 9.109e-31) / eV; return ((jump ? 3 : 1) * E1) / unit; },
    };
  }
  const [gas, a, b] = r.pick([["hydrogen", 656, 122], ["a glowing gas", 600, 400], ["a glowing gas", 700, 300], ["a glowing vapor", 580, 420], ["a glowing vapor", 1200, 400], ["an unknown element", 500, 250], ["an unknown element", 800, 200], ["a new material", 650, 450]] as const), wave = 1 / (1 / a + 1 / b);
  return {
    question: `When atoms of ${gas} drop from step 3 to step 2, they give off light with a wavelength of ${num(a)} nm, and from step 2 to step 1 it's ${b} nm. What's the wavelength when an atom drops straight from step 3 to step 1, in nm? (A photon with a wavelength of λ nm carries 1,240/λ eV.)`,
    right: { value: wave, why: `You add the energies, not the wavelengths: 1,240/${num(a)} + 1,240/${b} = ${mid(1240 / a)} + ${mid(1240 / b)} = ${mid(1240 / wave)} eV. And 1,240 / ${mid(1240 / wave)} = ${num(wave)} nm.` },
    wrong: [
      { value: a + b, why: "You added the wavelengths. But the direct drop releases the most energy, and more energy means a shorter wave, not a longer one.", mistake: "wrong-way", work: [`${num(a)} + ${b} = ${num(a + b)}`] },
      { value: a - b, why: "Wavelengths don't subtract either. It's the energies that add up like stairs, and a long wave means a small energy.", mistake: "wrong-way", work: [`${num(a)} − ${b} = ${a - b}`] },
      { value: 1 / (1 / b - 1 / a), why: "You took the difference between the two energies. But the direct drop is both drops together.", mistake: "step-for-jump", work: [`${mid(1240 / b)} − ${mid(1240 / a)} = ${num(1240 / b - 1240 / a)} eV`, `1,240 / ${num(1240 / b - 1240 / a)} = ${num(round(1 / (1 / b - 1 / a), 3))} nm`] },
    ],
    typed: { unit: "nm", hint: "What adds up like stairs, the wavelengths or the energies?" },
    solution: ["Drops add up like stairs, and what adds up is the energy.", `From 3 to 2: 1,240 / ${num(a)} = ${mid(1240 / a)} eV. From 2 to 1: 1,240 / ${b} = ${mid(1240 / b)} eV.`, `From 3 to 1: ${mid(1240 / a)} + ${mid(1240 / b)} = ${mid(1240 / wave)} eV.`, `Back to a wavelength: 1,240 / ${mid(1240 / wave)} = ${num(wave)} nm.`],
    sense: `It's shorter than both ${num(a)} and ${b} nm, as it has to be for the biggest drop.`,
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
        right: ["Having a sharp position and a sharp momentum from now on", "A sharp position takes very different waves, and different waves are different momenta. Nothing you do can give you both."],
        wrong: [
          ["Measuring its position as exactly as you like", "That's allowed. The price is that its momentum is wide open afterward.", "one-side"],
          ["Working out afterward how fast it flew between two marks", "That's allowed, and as exactly as you like. A number like that describes a flight that's over.", "past-is-future"],
        ],
        solution: ["The principle ties two spreads together: Δx Δp is at least ħ/2.", "Either one can be as small as you like, as long as the other one is big.", "And it's about what comes next. A flight that's over isn't a prediction.", "So only one thing is forbidden: having both sharp from now on."],
        sense: "A crystal can pick out neutrons with a very exact momentum. But then nobody can say where along the beam each one is.",
        because: "You can't have a lump that's short and has only one wavelength, just as a hand clap can't have an exact pitch.",
      };
    },
    (r) => {
      const [trace, when] = r.pick([["A piece of mica holds a track that a fragment of a splitting uranium atom made 80 million years ago", "80 million years ago"], ["A meteorite has a tiny track from a particle that crossed it a billion years ago, far from any planet", "a billion years ago"], ["A forgotten photographic plate from 1930 is developed today and shows a dark line", "in 1930"]] as const);
      return {
        question: `${trace}. Nobody has seen it until now. When did the particle really pass through?`,
        right: [capital(when), "The particle left its mark at that moment, and a mark doesn't need a spectator."],
        wrong: [
          ["Today, when somebody looked at it for the first time", "Whoever looks finds a mark that was made long ago. The rules for calculating a chance never mention a person.", "unseen-is-unreal"],
          ["Never, because what nobody sees hasn't really happened", "The mark is there, and it was there yesterday. Craters on the far side of the Moon are just as real.", "unseen-is-unreal"],
        ],
        solution: ["Ask about the mark: when was it made?", `The particle changed the material ${when}, and the change has lasted.`, "Quantum mechanics cares about marks like that, not about minds."],
        sense: "Geologists even use tracks like these to find out how old a rock is. That couldn't work if looking made the tracks.",
        because: "Two people who look on different days find the same track, so neither of them can have made it.",
      };
    },
    (r) => {
      const [thing, shows] = r.pick([["an amplitude", "the size of atoms and the colors of their light"], ["an electric field", "how charges are pushed"], ["the energy of a hot stone", "how much water it can warm up"], ["a wave of matter", "at which angles a crystal throws a beam"]] as const);
      return {
        question: `Nobody has ever seen ${thing}. Why is it a good idea in physics anyway?`,
        right: ["It leads to things that can be checked", `From it you can work out ${shows}, and compare that with what's measured.`],
        wrong: [
          ["Someday a better microscope will show it", "It's not a question of size or tools. All we can ever see is what follows from it.", "bad-tools"],
          ["It isn't, because science may only talk about what can be seen", "Then the wind would have to go too, and most of physics with it. It's fine for an idea to be invisible, as long as what follows from it isn't.", "unseen-is-unreal"],
        ],
        solution: ["You're free to use any idea you like, even if nobody can see it.", `What counts is that something follows from it. Here that's ${shows}.`, "We can compare that with experiments. If the idea were wrong, we'd find out."],
        sense: "If nothing followed from an idea, it could never turn out to be wrong. But it wouldn't help anyone either.",
        because: "Suppose we threw it out. Then all those predictions that keep coming true would have no reason behind them.",
      };
    },
    {
      question: "Even in the old physics, measuring something disturbs it a little. What's new in quantum mechanics?",
      right: ["The disturbance has a smallest size, and no skill gets below it", "People used to think that with a gentle enough touch, you could make it as small as you liked."],
      wrong: [
        ["Nothing, because a good enough tool disturbs as little as you like", "That's exactly what turned out to be wrong. There's a limit that doesn't depend on the tool.", "bad-tools"],
        ["Only that somebody has to be watching", "A grain of dust or a crystal disturbs things just as much as a person with an instrument.", "unseen-is-unreal"],
      ],
      solution: ["A thermometer cools the soup a little. People always knew that.", "They thought that with a smaller thermometer, you could make the effect as small as you like.", "What's new is that there's a floor, set by ħ. No tool and no trick gets below it."],
      sense: "For soup the floor is so low that no cook will ever notice. For an electron it changes everything.",
      because: "If you could make the disturbance as small as you liked, you could follow an electron through two slits and still get stripes. Every attempt has failed.",
    },
    (r) => {
      const who = r.pick(PEOPLE), what = r.pick(["the position", "the momentum"]), other = what === "the position" ? "the momentum" : "the position";
      return {
        question: `${who} wants to know only ${what} of an electron, but very exactly, and doesn't care about ${other}. Is that allowed?`,
        right: [`Yes, and then ${other} is very uncertain`, "The limit is on the product of the two spreads. One can be tiny if the other is big."],
        wrong: [
          [`No, ${what} alone can never be sharper than ħ/2`, "ħ/2 is the limit for the two spreads multiplied together. One of them alone has no limit.", "one-side"],
          [`Yes, and it makes no difference to ${other}`, "The two are tied together. The sharper one is, the wider the other has to be.", "one-side"],
        ],
        solution: ["Δx Δp is at least ħ/2, and that's a rule about the product.", `So you can make the spread of ${what} as small as you like.`, `Then the spread of ${other} has to be big enough that the product doesn't drop below ħ/2.`],
        sense: "It's like a seesaw. You can push one end down as far as you like, and the other end goes up.",
        because: what === "the position" ? "You can build a very short lump of waves. It just takes a wide range of wavelengths." : "You can build a very long train of even waves. It has nearly a single wavelength, but it's spread over a long stretch.",
      };
    },
  ],
  2: [
    (r) => {
      const who = r.pick(PEOPLE), thing = r.pick(["A neutron", "An electron", "A helium atom"]), far = r.pick([5, 20, 50, 200]);
      return {
        question: `${thing} goes through a tiny hole and is caught by a small detector ${far} m away. From the distance and the time, ${who} works out its momentum to one part in a million. "Now I know its position and its momentum," says ${who}. What does that tell us about the next second?`,
        right: ["Very little, because the detector blurred its momentum", "The number is good, but it belongs to a flight that's over. Being caught in a small place costs a wide spread in momentum."],
        wrong: [
          ["It will go on with exactly the momentum that was worked out", "That was its momentum before the detector. Since then it has been caught in a small place, and that changes things.", "past-is-future"],
          ["Nothing, because the clock and the ruler weren't exact enough", "They could be perfect. The numbers are good, but they're about the past.", "bad-tools"],
        ],
        solution: ["Two marks and a time give you the momentum in between, as exactly as you like.", "But the second mark ended that flight. It put the particle in a small place.", "From then on its position is sharp, so its momentum is wide open."],
        sense: "Knowing exactly when a guest got to your door doesn't tell you when they'll leave.",
        because: "Do it with many particles. After the detector they fly off in all directions, even though each had an exactly known momentum before.",
      };
    },
    (r) => {
      const [event, mark] = r.pick([["Lightning strikes on the night side of Jupiter, with no spacecraft around", "a changed patch of gas"], ["A million years ago, a rock hit the far side of the Moon", "a crater"], ["Deep in the ocean, where nobody has ever been, a hot spring bursts open", "a new chimney of stone"], ["An atom decays inside a rock two miles underground", "a tiny flaw in the crystal"]] as const);
      return {
        question: `${event}. Somebody says, "According to quantum mechanics, it isn't decided whether that happened until somebody looks." What's the best answer?`,
        right: ["It leaves a mark, and marks don't wait for people", `There's ${mark}. The rules for calculating a chance ask about marks, never about a person.`],
        wrong: [
          ["That's right, because only a person can make it real", "The world got along without people for billions of years, and the rules of quantum mechanics don't mention them.", "unseen-is-unreal"],
          ["It's undecided until a good enough instrument is pointed at it", "The instrument would find a mark that was already there. What happened doesn't depend on our tools.", "bad-tools"],
        ],
        solution: ["Ask what it left behind.", `Here it's ${mark}, whether or not anybody ever finds it.`, "Two ways can add up like waves only if nothing at all tells them apart, and a mark does tell them apart."],
        sense: "People still argue about how one definite mark comes out of many possible ones. But there's no place for a spectator in the calculations.",
        because: "Put a camera in place of the person, or a rock in place of the camera, and the chances come out the same.",
      };
    },
    (r) => {
      const [n, two] = r.pick([[100, "10,000"], [50, "2,500"], [200, "40,000"], [1000, "1,000,000"], [20, "400"]] as const), what = r.pick(["electrons in a box", "helium atoms in a trap", "particles in a room"]), plain = n === 1000 ? "2,000" : String(2 * n);
      return {
        question: `You mark ${num(n)} places. One particle has one arrow at each place, so ${num(n)} arrows. How many arrows does it take to describe two ${what} together?`,
        right: [`${two}, one for each pair of places`, `There's an arrow for "the first is here and the second is there." For each of ${num(n)} places for the first, there are ${num(n)} for the second.`],
        wrong: [
          [`${plain}, one at each place for each particle`, "That would be two separate waves in the room. But each arrow depends on both places at once, so there are far more.", "daily-picture"],
          [`${num(n)}, one at each place for both together`, "That would be a single wave filling the room, like sound. It couldn't say where the second one is when the first one is here.", "daily-picture"],
        ],
        solution: ["Each arrow answers one question: how likely are you to find the first one here and the second one there?", `There are ${num(n)} places for the first, and for each of those there are ${num(n)} places for the second.`, `${num(n)} × ${num(n)} = ${two} arrows.`],
        sense: `With three particles there would be ${num(n)} times as many again. That's why even big computers can follow only a few electrons exactly.`,
        because: "Two particles can be linked, so that whenever the first is on the left, the second is on the right. A single wave in the room has no way to say that.",
      };
    },
    (r) => {
      const [ball, m] = r.pick([["a football", "half a kilogram"], ["a marble", "5 grams"], ["a car", "a ton"], ["a flying bee", "a tenth of a gram"]] as const);
      return {
        question: `Why does nobody notice the uncertainty principle with ${ball}?`,
        right: ["It holds there too, but the spread is far too small", `The spread in speed is ħ/(2 m Δx). With ${m} in place of an electron's mass, it's a tiny fraction of anything you could measure.`],
        wrong: [
          ["It holds only for very small things like electrons and atoms", "There's no borderline. The same rule holds for everything, but ħ is small and the mass is big.", "daily-picture"],
          ["Because people look at things like that all the time", "Looking has nothing to do with it. In the dark, the spread is just as small.", "unseen-is-unreal"],
        ],
        solution: ["The rule Δx Δp ≥ ħ/2 holds for everything.", "To get the speed you divide by the mass, and that's huge compared with an electron's.", "What's left is far less than what moving air or even light does to it."],
        sense: "For a speck of dust it comes to 5 × 10⁻²⁰ m/s. In the whole age of the universe, that would add up to about two centimeters.",
        because: "Make the thing lighter step by step, and the effect grows smoothly, from dust to viruses to atoms. There's no point where a new rule kicks in.",
      };
    },
    (r) => {
      const game = r.pick(["the balls in a lottery drum", "a pair of dice in a cup", "a ball on a pinball table"]);
      return {
        question: `Think of ${game}. Suppose Newton's laws were exactly right and there were no quantum mechanics. Could you work out the result ahead of time?`,
        right: ["In principle yes, in practice no, because tiny errors grow", "An error the size of an atom gets about ten times bigger with each knock. After nine or ten knocks it's at least as big as your hand."],
        wrong: [
          ["Yes, all you'd need is a good enough computer", "The computer would have to know the start to better than the size of an atom, and no measurement can give it that.", "bad-tools"],
          ["Yes, as soon as everything is measured with a good microscope", "Ten times better at the start buys you just one more knock. You can't win that race.", "bad-tools"],
        ],
        solution: ["In the old laws, the same start leads to the same end.", "But two starts that are almost the same soon lead to different ends, because each knock makes the difference about ten times bigger.", "After about ten knocks, there's nothing left of the prediction. So in practice, chance was there long before quantum mechanics."],
        sense: "What quantum mechanics adds is that even perfect knowledge of the start gives you only odds.",
        because: "People have been betting on games like this for ages, and nobody has ever managed to calculate the result ahead of time.",
      };
    },
  ],
  3: [
    (r) => {
      const n = r.pick([200, 500, 1000]), thing = r.pick(["electrons", "neutrons", "helium atoms"]);
      return {
        question: `One after another, ${num(n)} ${thing} go through the same pinhole and hit a plate far away. From the marks and the times, you work out each one's sideways momentum very exactly. What does your list of ${num(n)} numbers look like?`,
        right: ["Each number is exact, but they're very different", "The pinhole pins down the position, so the momenta behind it are spread at least as widely as the principle says. Each flight tells you which one it was that time."],
        wrong: [
          ["All the numbers are the same, because each one is exact", "Exact doesn't mean equal. You know each flight afterward, but nobody could have predicted it.", "past-is-future"],
          ["They differ only because the hole and the plate shake a little", "You can bolt everything down and the spread stays. The smaller the hole, the bigger it gets.", "bad-tools"],
        ],
        solution: ["In the pinhole, the sideways position is known to within the width w of the hole.", "So behind it the sideways momentum is spread by about h/w, much more than ħ/2 divided by w.", "Each flight is over when it reaches the plate, so you can know it exactly.", "The spread shows up when you compare many flights that were prepared the same way."],
        sense: "That's how you test the principle in a lab: not with one particle, but with a long list of them.",
        because: "The marks on the plate form a wide band. If all the momenta were equal, they'd all be at one point.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), thing = r.pick(["neutrons", "electrons"]);
      return {
        question: `${who} has a clever plan. First a perfect crystal picks out ${thing} with a very exact momentum. Then they go through a tiny pinhole, which fixes their position. "So behind the pinhole I have both," says ${who}. What's wrong with that?`,
        right: ["The pinhole gives them a new spread in momentum", "Fixing the position changes the wave, so the old momentum no longer holds. What the crystal prepared is gone behind the hole."],
        wrong: [
          ["Nothing, the crystal gives the momentum and the hole gives the position", "The momentum was exact before the hole. Once the wave has been squeezed through, that number is about the past.", "past-is-future"],
          ["Only that pinholes and crystals are never perfect", "Even with perfect ones, the narrower the hole, the wider the fan behind it. The wave does that all by itself.", "bad-tools"],
        ],
        solution: ["Behind the crystal the waves are long and even, so the momentum is sharp and the position is wide open.", "The pinhole cuts a small piece out of that long wave.", "A small piece of a wave is a lump, and a lump has many wavelengths. So the momentum is spread out again.", "Switch the order and it's the same problem: then the crystal would spoil the position."],
        sense: "You'd see it on a screen. Behind the hole the beam opens into a fan, and it didn't do that before.",
        because: "If the plan worked, the beam behind a tiny hole would stay as thin as the hole. People have tried it with light, electrons, neutrons and whole molecules, and the beam always fans out.",
      };
    },
    (r) => {
      const [detail, person] = r.pick([["the screen that should show its result is unplugged", "nobody in the building knows about it"], ["the notebook with its results is burned unread", "nobody ever learns what it found"], ["the lab is empty over the weekend", "nobody hears it click"]] as const);
      return {
        question: `Electrons go one by one through two slits. A detector at the slits records which way each one goes, but ${detail}, and ${person}. Are there stripes on the wall?`,
        right: ["No, because the marks tell the ways apart", "What counts is that each way left a trace somewhere, in an atom, a wire or a grain of dust. It makes no difference whether anyone reads it."],
        wrong: [
          ["Yes, because nobody knows which way they went", "Knowing isn't the point. The detector has changed, and that makes the two ways different endings.", "unseen-is-unreal"],
          ["Only as long as nobody looks at the wall", "The pattern is in the dots on the wall, and they don't wait for an audience either.", "unseen-is-unreal"],
        ],
        solution: ["Two ways can interfere only if nothing in the world tells them apart.", "Here the detector ends up in a different state for each way, so it tells them apart.", "So each way gives its own chance, and the chances add up without stripes. It makes no difference whether anyone reads the detector."],
        sense: "Even a single air molecule, hit by the electron at one of the slits, is enough to wash out the stripes.",
        because: "Somebody might read the detector next week or never. The dots are on the wall today, and they can't depend on what someone does next week.",
      };
    },
    {
      question: "You can't see either of these: an amplitude, or an electron with an exact position and an exact momentum at the same time. Physics kept one of these ideas and dropped the other. Which one was dropped, and why?",
      right: ["Exact position and momentum, because they don't fit what we find", "If something can't be measured and the idea doesn't fit, you're allowed to drop it. The amplitude does fit, and it leads to predictions."],
      wrong: [
        ["Both should have been dropped, because neither can be seen", "Being invisible isn't enough to throw an idea out. The amplitude gives us the size of atoms, and that can be checked.", "unseen-is-unreal"],
        ["Neither was, because better instruments will show both of them one day", "No instrument would ever show an amplitude, and a lump of waves has no single momentum to find.", "bad-tools"],
      ],
      solution: ["Not being able to see something is no reason to drop it. The question is what follows from it.", "Amplitudes lead to sizes, colors and angles, and those come out right.", "An exact position together with an exact momentum would mean, for example, that a narrow beam stays narrow behind a slit. That comes out wrong.", "So the second idea goes and the first one stays."],
      sense: "Physics has dropped other ideas the same way, like a substance filling all of space that was supposed to carry light.",
      because: "If an idea contradicts the fan behind a slit, you can't save it by saying that nobody looked closely enough. The fan is there for everyone to see.",
    },
    (r) => {
      const k = r.pick([10, 100]), who = r.some(PEOPLE, 2);
      return {
        question: `${who[0]} and ${who[1]} each have a free electron, and nothing touches either one. ${who[0]} measures the position ${k} times more exactly than ${who[1]} does. An hour later, who has the better idea of where their electron is?`,
        right: [`${who[1]}, who measured more roughly`, `A position ${k} times sharper means a range of speeds ${k} times wider. After an hour, the speeds decide.`],
        wrong: [
          [`${who[0]}, who measured more exactly`, "That's true at first. But the exact position was paid for with very different speeds, and after an hour those matter far more.", "one-side"],
          ["Both the same, because nature sets the same limit for everyone", "The limit is on the product of the two spreads. How it's split between position and momentum is up to whoever measures.", "one-side"],
        ],
        solution: [`${who[0]}'s spread in position is ${k} times smaller, so the spread in speed is ${k} times bigger.`, "In an hour, the position spreads by about the spread in speed times the time.", `For an electron that's far more than the small error at the start. So ${who[0]}'s prediction is about ${k} times worse.`],
        sense: "With a ball it's the other way around. There the speeds matter so little that the more exact measurement wins.",
        because: "In the graph “Let it run,” the packet that starts out narrow is the wider one in the end.",
      };
    },
  ],
};

const solid: Cases = {
  1: [
    (r) => {
      const [thing, action] = r.pick([["a table", "lean on"], ["a stone wall", "push against"], ["the floor", "stand on"], ["a steel door", "press against"], ["a block of ice", "sit on"]] as const);
      return {
        question: `You ${action} ${thing}, and it doesn't give way. What is pushing back, when you look closely enough?`,
        right: ["Its electrons, which resist being squeezed into less room", "Less room means shorter waves, more momentum and more energy. You'd have to supply that energy, and you feel that as a push."],
        wrong: [
          ["Its atoms, which touch each other like hard little marbles", "Then you'd have to ask why marbles are hard. An atom has no hard skin, only electrons that need room.", "daily-picture"],
          ["Gravity, which holds all its parts together in one piece", "Gravity between the parts of something this small is far too weak. In a spaceship it would be just as hard.", "push-from-outside"],
        ],
        solution: ["Where your body meets it, atoms get pushed closer together.", "Their electrons have less room now, so they have to move faster, and that costs energy.", "If pushing something costs you energy, then it's pushing back."],
        sense: "The resistance is so strong that each layer gives way by much less than the width of an atom, so you don't notice it.",
        because: "The harder you press, the closer the atoms get and the higher the price climbs. So at some point your push and the resistance are equal.",
      };
    },
    (r) => {
      const k = r.pick([2, 3, 4, 5, 10]), what = r.pick(["An electron", "An electron in a metal", "An electron between two atoms"]);
      return {
        question: `${what} gets less room, ${k === 2 ? "half as much" : `${k} times less`} in every direction. What happens to its energy of motion?`,
        right: [`It becomes about ${k * k} times as big`, `The spread in momentum becomes ${k} times as big, and the energy goes with its square.`],
        wrong: [
          [`It becomes about ${k} times as big`, "That's true for the momentum. The energy of motion is p²/2m, with a square.", "lost-square"],
          ["It goes down, because the electron can hardly move anymore", "A smaller room doesn't calm it down. A shorter wave has more momentum, not less.", "wrong-way"],
          ["It stays the same, because nothing touched it", "Nothing has to touch it. The wave that fits into the smaller room is shorter, and that's enough.", "one-side"],
        ],
        solution: [`Its room is ${k} times shorter in every direction, so the waves that fit are ${k} times shorter too.`, `The momentum goes with 1 over the wavelength, so it's ${k} times as big.`, `The energy of motion is p²/2m, so it's ${k} × ${k} = ${k * k} times as big.`],
        sense: "That's why solids resist more and more the further you squeeze them.",
        because: `In a box, the lowest energy goes with 1 over the square of the length, so a box ${k} times shorter gives ${k * k} times the energy.`,
      };
    },
    (r) => {
      const [name, count] = r.pick([["lithium", 3], ["beryllium", 4], ["sodium", 11]] as const);
      return {
        question: `An atom of ${name} has ${count} electrons. Two of them fill the lowest wave, one for each direction of spin. Where does the next one go?`,
        right: ["Into a higher state, farther out", "No two electrons can be in the same state, so it has to take the next free one, and that costs more energy."],
        wrong: [
          ["It joins the other two in the lowest wave", "That would be cheapest, but a rule of nature forbids it. Each electron needs its own state.", "one-side"],
          ["The nucleus pushes it away", "The nucleus pulls on it with all its charges. What keeps it out is that the lowest states are full.", "push-from-outside"],
        ],
        solution: ["A state is one of the waves an electron can have, together with the direction of its spin.", "Each state has room for one electron. The lowest wave gives two states, one for each direction of spin.", "Both are taken, so the next electron needs another wave, and that one reaches farther out."],
        sense: "Without that rule, all atoms would be small and alike, and there'd be no chemistry.",
        because: "You can see it in what it takes to remove an electron: 24.6 eV for helium, where both electrons are in the lowest wave, and only 5.4 eV for the outermost electron of lithium.",
      };
    },
    (r) => {
      const atom = r.pick(["iron", "carbon", "gold", "silicon"]);
      return {
        question: `In an atom of ${atom}, where is nearly all the weight, and what takes up nearly all the room?`,
        right: ["The nucleus has the weight, and the electrons take the room", "The nucleus is tens of thousands of times smaller across than the atom. The rest belongs to the electrons, and they're very light."],
        wrong: [
          ["The nucleus has the weight and takes up most of the room too", "The nucleus has the weight, but it's tiny. If the atom were a stadium, the nucleus would be a pea in the middle.", "one-side"],
          ["Both are spread evenly, like in a small ball", "Then fast particles would pass through every part of the atom the same way. Really, a few of them bounce straight back from a tiny, heavy center.", "daily-picture"],
        ],
        solution: ["A proton is about 1,800 times as heavy as an electron, so the weight is in the nucleus.", "The nucleus is held together in a tiny space.", "The electrons are light, so being squeezed costs them a lot of energy, and they take up a lot of room."],
        sense: "That's why a solid can be mostly empty to a neutron and still hard to your hand.",
        because: "In a = ħ²/(m e²), the mass is on the bottom, so a light electron needs a lot of room and a heavy particle doesn't.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} says, "An atom is nearly empty, so it should be easy to squeeze a stone together." What's missing here?`,
        right: ["The electrons need that room, and less of it costs energy", "“Empty” is the wrong word. The electron can be anywhere its wave reaches, and a shorter wave costs more."],
        wrong: [
          ["Nothing, with a strong enough hand it would work", "It would take enormous forces. Even at the center of the Earth, iron is less than twice as dense as it is here.", "daily-picture"],
          ["That gravity already holds the stone as tightly as it can", "Gravity between the parts of a stone is far too weak to affect its size at all.", "push-from-outside"],
        ],
        solution: ["It's true that the nucleus is tiny and the electrons weigh very little.", "But each electron is a wave that fills the atom. Squeeze it into less room, and the wave gets shorter.", "Shorter waves mean more energy, and you have to pay for that by pushing. So the “empty” room pushes back."],
        sense: "In dead stars, gravity is strong enough to squeeze matter into a millionth of its room. No hand or machine can do that.",
        because: "If the empty room cost nothing, the atom would have shrunk by itself long ago, because getting closer to the nucleus gains energy.",
      };
    },
  ],
  2: [
    (r) => {
      const [thing, place] = r.pick([["A pebble", "in a spacecraft on its way to Mars"], ["A diamond", "in a space station"], ["A hammer", "far away from every star"], ["A small rock", "between the planets"]] as const);
      return {
        question: `${thing} floats ${place}, where nothing weighs anything. How hard is it there?`,
        right: ["Just as hard as on Earth", "It's hard because of its electrons, which need room. Weight has nothing to do with it."],
        wrong: [
          ["Softer, because no weight presses it together", "On Earth its own weight presses it together only a tiny bit. That's not what makes it hard.", "push-from-outside"],
          ["It would fall apart, because gravity no longer holds it", "What holds its atoms together is electric attraction, and that comes along on the trip.", "push-from-outside"],
        ],
        solution: ["Ask what makes it hard: it costs energy to squeeze its electrons.", "That depends on ħ, on the electron's mass and charge, and on what kind of atoms it has.", "None of those change on the way into space, so it's as hard as ever."],
        sense: "Meteorites spend billions of years in space, and they're as hard as any rock in your backyard.",
        because: "Lay a stone on its side, and its weight presses in a different direction. But it's just as hard from every side.",
      };
    },
    (r) => {
      const [gas, liquid] = r.pick([["air", "water"], ["nitrogen gas", "oil"], ["oxygen gas", "alcohol"], ["air", "syrup"]] as const);
      return {
        question: `With a bicycle pump you can squeeze ${gas} into half the space. With ${liquid} you don't get anywhere. Why?`,
        right: [`There's free room between the molecules of ${gas}, but hardly any in ${liquid}`, "In a gas you only take away empty space. In a liquid, neighboring electrons already have little room, and taking away more of it costs energy."],
        wrong: [
          [`The atoms of ${liquid} are harder little marbles than the atoms of ${gas}`, "Hardness isn't a property of little balls. Whether something gives way depends on how much room its electrons have left.", "daily-picture"],
          [`${capital(liquid)} is heavier, so gravity has already pressed it together as far as it will go`, "In a glass, its weight hardly presses at all. The molecules sit close together because they attract each other.", "push-from-outside"],
        ],
        solution: ["Ask how much free room there is between the molecules.", `In ${gas} there's plenty, so squeezing it only brings the molecules closer together, and that costs little.`, `In ${liquid} the molecules already touch: their electrons are right at the edge of each other's room.`, "To go any further you have to squeeze the electrons, and that costs a lot."],
        sense: "Even at the bottom of the ocean, under a thousand times the pressure of the air, water is only about 5 percent denser.",
        because: "Squeeze the gas a thousand times harder, and its molecules sit close together too. Then it resists nearly like a liquid. So what matters is how much room is left, not what kind of stuff it is.",
      };
    },
    {
      question: "Suppose ħ were zero, but charges and masses stayed the same. What would happen to atoms?",
      right: ["They'd shrink to nothing, because little room would cost no energy", "The price of little room is ħ²/(2 m a²). Without it only the pull is left, and getting closer always gains energy."],
      wrong: [
        ["Nothing, because the charges keep the electrons away from the nucleus", "The electron and the nucleus attract each other. No charge keeps them apart, only the price of little room.", "push-from-outside"],
        ["They'd get bigger and bigger, because nothing would hold the electrons", "The pull holds them, and there's no ħ in it. What would be missing is the resistance.", "wrong-way"],
      ],
      solution: ["Write down the energy again: ħ²/(2 m a²) − e²/a.", "With ħ = 0, the first part is gone.", "Then every step inward gains energy, and nothing stops the electron.", "And in the formula a = ħ²/(m e²), the size becomes zero."],
      sense: "So things have a size only because ħ isn't zero. In the old physics, before anyone knew about ħ, solid matter was a mystery.",
      because: "Let ħ shrink step by step in the formula for a. At a tenth of ħ the atom is a hundred times smaller, and it just keeps going.",
    },
    (r) => {
      const what = r.pick(["a stone", "a piece of copper", "a planet's crust", "a wooden beam"]);
      return {
        question: `Suppose you could switch off the rule that each electron needs its own state, while everything else stayed the same. What would happen to ${what}?`,
        right: ["It would shrink, with all its electrons crowded into low states", "Little room would still have its price. But without the rule, many electrons could share the cheapest place."],
        wrong: [
          ["Nothing, because the uncertainty principle alone keeps matter this big", "It keeps a single atom from collapsing. For a big piece of matter, you need both.", "one-side"],
          ["It would fly apart, because nothing would hold the electrons together", "The rule doesn't hold anything together. It keeps electrons out of each other's states, so without it they'd come closer.", "wrong-way"],
        ],
        solution: ["Two things give matter its size: little room costs energy, and each electron needs its own state.", "Without the second, every electron could drop into the lowest state.", "Atoms would be smaller and would sink into each other, and big pieces of matter would shrink."],
        sense: "Helium shows what the rule does. Its two electrons fill the lowest wave, and that's why helium atoms leave each other alone.",
        because: "With the rule, twice as many electrons need about twice as much room. Without it, more electrons and nuclei would only add more pull, and everything would move closer.",
      };
    },
    (r) => {
      const [heavy, z1, light, z2] = r.pick([["lead", 82, "lithium", 3], ["gold", 79, "magnesium", 12], ["uranium", 92, "sodium", 11]] as const);
      return {
        question: `An atom of ${heavy} has ${z1} electrons, and an atom of ${light} has only ${z2}. Yet the two are nearly the same size. How can that be?`,
        right: [`The ${z1} charges of the nucleus pull the inner electrons much closer`, "That leaves room for the others. More electrons need more states, but a stronger pull makes every state smaller, and the two nearly balance."],
        wrong: [
          [`All ${z1} electrons sit in the same low state, so they need no more room than ${z2}`, "Then the atom would be tiny. Each electron needs its own state.", "one-side"],
          [`The electrons of ${heavy} are packed as closely as marbles can be`, "Electrons aren't marbles with a fixed size. Each one is a wave, and its room depends on the pull.", "daily-picture"],
        ],
        solution: [`The first electron near a nucleus with ${z1} charges has about ${z1} times less room than in hydrogen.`, "The next ones have to take higher states, and those reach farther out.", "The outermost ones feel only a small charge, because the inner electrons hide most of the nucleus.", `So from the outside, ${heavy} looks a lot like a light atom.`],
        sense: "All atoms are between about 0.1 and 0.5 nm wide, from the lightest to the heaviest.",
        because: "It shows in how much things weigh. A piece of lead has about as many atoms as a piece of a light metal the same size, but each of them is much heavier.",
      };
    },
  ],
  3: [
    (r) => {
      const star = r.pick(["Our Sun will one day burn out, shrink to the size of the Earth", "The small companion of the star Sirius has burned out and is about as big as the Earth", "A white dwarf is a burned-out star, about as heavy as the Sun and as small as the Earth"]);
      return {
        question: `${star}${star.startsWith("Our") ? ", and then stop shrinking" : ". Its fire is out, and gravity is pressing on it enormously hard"}. What stops it from shrinking further?`,
        right: ["Its electrons, which would need more energy in less room", "It's the same resistance you feel in a table. Each electron needs its own state, and less room makes every state more expensive."],
        wrong: [
          ["Its atoms, which touch each other like marbles in a full box", "At a pressure like that, there are no whole atoms anymore. The matter is about a million times denser than a stone.", "daily-picture"],
          ["The heat of its fire, which is still pushing from the inside", "That holds up a star like the Sun as long as it burns. Here the fire is out, and even stone cold it wouldn't shrink.", "push-from-outside"],
        ],
        solution: ["Gravity gains energy when the star shrinks.", "But the electrons get less room, so their momentum grows, and so does their energy of motion.", "At some size, shrinking further would cost as much as it gains. That's where the star stays.", "It's the bargain of the atom all over again, with gravity in place of the electric pull."],
        sense: "A spoonful of a star like that would weigh tons here on Earth, and the electrons still hold it up.",
        because: "A star like that keeps its size for billions of years while it cools. If heat were holding it up, the support would fade along with the heat.",
      };
    },
    {
      question: "White dwarfs are dead stars, held up against gravity by their electrons. Suppose one has a little more matter than another. Which of the two is bigger?",
      right: ["The lighter one, because the heavier one is squeezed more", "More matter means more gravity, so the electrons have to be squeezed further before they push back hard enough."],
      wrong: [
        ["The heavier one, because more matter needs more room", "That's how it is with stones, where gravity doesn't matter. Here gravity does the squeezing, and it grows with the matter.", "daily-picture"],
        ["Both are the same size, because electrons can't be squeezed at all", "They can be, it just costs energy. That's how they push back, and the more they're squeezed, the harder they push.", "daily-picture"],
      ],
      solution: ["Two things compete: gravity squeezes, and the electrons resist.", "With more matter, gravity is stronger.", "The electrons push harder only when they have less room.", "So the balance comes at a smaller size."],
      sense: "This has been measured: heavier white dwarfs are smaller. Above about 1.4 times the mass of the Sun, the electrons lose altogether.",
      because: "Imagine pouring matter onto a star like that. Each new layer presses on all the layers below it, and every one of them gives way a little.",
    },
    {
      question: "Every other substance freezes when it gets cold enough. Helium stays liquid all the way down to the lowest temperatures, unless you squeeze it hard. Its atoms are light and attract each other only weakly. Why doesn't helium freeze?",
      right: ["A fixed place would cost more energy than the weak pull gains", "A fixed place means little room, and for a light atom that's expensive. The pull between helium atoms can't pay for it."],
      wrong: [
        ["It hasn't been made cold enough yet, because in the end everything stands still", "Nothing with a definite place stands perfectly still. Some motion is always left, and in helium it's enough to keep it liquid.", "daily-picture"],
        ["A repelling force keeps its atoms apart", "They actually attract each other a little. It doesn't take an extra force, because the price of little room is enough.", "push-from-outside"],
      ],
      solution: ["Freezing means that every atom gets its own place and stays there.", "Staying within Δx costs a momentum of at least ħ/(2 Δx), and so energy of motion, p²/2m.", "Helium atoms are light, so that price is high. And they attract each other only weakly, so the gain is small.", "The bargain doesn't pay, so helium stays liquid."],
      sense: "Neon atoms are five times as heavy and attract each other more strongly, and neon freezes at 25 K, just as you'd expect.",
      because: "Squeeze it with about 25 times the pressure of the air, and helium does freeze. Then the atoms have so little room anyway that a fixed place costs hardly anything extra.",
    },
    (r) => {
      const [name, times, size, dense] = r.pick([["muons, which are 207 times as heavy", 207, "about 200 times", "millions of times"], ["particles 10 times as heavy", 10, "10 times", "about 1,000 times"], ["particles 100 times as heavy", 100, "100 times", "about a million times"]] as const);
      return {
        question: `Suppose you replaced all the electrons in a stone with ${name}, with the same charge and the same rules. What would happen to the stone?`,
        right: [`It would get ${size} smaller and ${dense} as dense`, `The mass is on the bottom in a = ħ²/(m e²), so every atom is ${times} times smaller in all three directions.`],
        wrong: [
          [`It would get ${size} bigger and ${dense} thinner`, "A heavier particle pays less for little room, because the price is p²/2m. So it gets closer to the nucleus, not farther away.", "wrong-way"],
          ["It would stay the same size, because all the charges are the same", "The pull is the same. But the price of little room depends on the mass, and the size comes from both.", "one-side"],
        ],
        solution: ["The size of an atom is a bargain between the pull and the price of little room.", `The price is ħ²/(2 m a²), so with ${times} times the mass it's ${times} times lower.`, `So the best size is ${times} times smaller: a = ħ²/(m e²).`, `Smaller in three directions means ${times} × ${times} × ${times} times less room, while the weight hardly changes.`],
        sense: "Single atoms with a muon have really been made. They're so small that two nuclei can get close enough to join.",
        because: "If you shrink an atom, the energy of the pull grows like 1/a and the energy of motion like 1/(m a²). The two stay in balance if m grows by the same factor that a shrinks.",
      };
    },
    (r) => {
      const story = r.pick(["In a laser, countless photons share one and the same wave, and the light can still get brighter", "A radio station puts countless photons into one and the same wave, and it can always add more", "In a microwave oven, countless photons share one and the same wave between the walls, and there's always room for more"]);
      return {
        question: `${story}. Electrons could never do that. What does this tell us about photons?`,
        right: ["They don't each need their own state, the way electrons do", "Any number of photons can be in the same state. Electrons can't, and that's one of the two reasons why matter takes up room."],
        wrong: [
          ["They're so small that a great many of them fit side by side", "Size isn't the point. One wave is one state for each direction of spin, and a full state takes no more electrons, no matter how small they are.", "daily-picture"],
          ["They have no charge, so there's nothing to push them apart", "Neutrons have no charge either, and still no two of them can share a state.", "push-from-outside"],
        ],
        solution: ["One wave, together with one direction of spin, is one state.", "Each electron needs its own state, so a wave is full with two electrons, one for each direction of spin.", "Here countless photons are in the same wave, so that rule doesn't hold for them."],
        sense: "That's why a beam of light can be as bright as you like, and why nobody can build a wall out of light.",
        because: "Put in a thousand times as many photons, and the wave is just as long and as wide as before. So the new ones didn't need any new states.",
      };
    },
  ],
};

const ideas: Idea[] = [
  {
    id: "turning-arrows", name: "Momentum is how fast the arrows turn",
    spot: "A free particle and its wave: finding the wavelength from mass and speed, the numbers k and ω, or how fast a lump and its crests move.",
    teach: [
      "Picture a long straight road with a clock on every fence post. All the clocks run at the same rate, but each one was set a little behind the one before it. If you drive along, the hands are farther and farther back from post to post. If you stop beside one post and wait, its hand goes around too. So there are two kinds of turning: from place to place, and from moment to moment.",
      "A free particle is like that road. The number of radians the hands differ by from one meter to the next is k, and that's the momentum: p = ħ k. The number of radians each hand turns per second is ω, and that's the energy: E = ħ ω. One full turn along the road is one wavelength, so k = 2π/λ and p = h/λ.",
      "Let's try small numbers. If the hands go around once in 0.5 nm, they go around twice in a nanometer, so k is 2 × 6.28 = 12.6 radians per nanometer. Make the particle twice as fast, and they go around once in 0.25 nm. More momentum, shorter wave.",
      "There's one trap. If you follow a hand that points straight up, from post to post, you're following a crest, and that moves at ω/k. But the particle is where the hands are long, in the lump, and that place moves at Δω/Δk. For an electron the lump moves at v, and a crest at only v/2.",
    ],
    see: {
      demo: { plot: "wavegroup" },
      guess: "In this graph you can set both speeds yourself. Give the lump 2 m/s and the ripples 1 m/s, which is how it goes for an electron. Keep your eye on the crest in the middle and let the time run to 5 seconds. Will that crest be ahead of the middle of the lump or behind it, and by how far?",
      saw: "The lump has reached 10 m, but your crest is only at 5 m. It has fallen 5 m behind, and it's only a fifth as high as it was at the start. New crests have appeared at the front. So the crest told you nothing about where the particle is.",
    },
    plan: [
      "First find the momentum: mass times speed, or √(2 m E) if you have the energy of motion.",
      "Turn it into a wave: λ = h/p for whole waves, k = p/ħ for radians.",
      "To go from a wave back to a speed, use p = h/λ and divide by the mass.",
      "For the speed of the thing itself, divide the changes, Δω/Δk. If you divide ω by k, you get a crest.",
    ],
    say: {
      ask: "What does it mean that an electron has a wavelength? Is something in it wiggling?",
      points: ["Nothing you could touch is wiggling", "There's an arrow at every place, and the arrows turn from place to place", "The wavelength is the distance for one full turn", "The faster they turn as you walk along, the bigger the momentum"],
      model: "Nothing in the electron wiggles. At every place there's an arrow that tells you how likely you are to find the electron there. As you walk along, these arrows turn, like clocks that are each set a little behind the one before. The wavelength is the distance over which they go around once. If that takes only a short distance, the electron has a lot of momentum. That's all λ = h/p says.",
    },
    step: "Momentum and energy are rates of turning",
    before: { lesson: "the-only-mystery", what: "arrows for the ways an electron can go, with one full turn for each wavelength" },
    make: turningArrows,
  },
  {
    id: "short-lump", name: "A short lump, and what becomes of it",
    spot: "You know something is in a small place, and you're asked about its momentum or speed, or where it might be later.",
    teach: [
      "Lay two combs on top of each other, one with slightly finer teeth. At one spot the teeth line up, and a little farther on they're out of step. The more the combs differ, the shorter the stretch where they agree. In the same way, you can build a short lump only from waves that are very different, and different waves are different momenta.",
      "In numbers, two waves that differ by Δk radians per nanometer are 1 radian apart after 1/Δk nanometers. So for half the distance, you need twice the difference. For the best possible lump, the two spreads multiply to Δx Δp = ħ/2, and nothing gets below that.",
      "Now let time run. Put a thousand runners on one starting line. If they're all nearly equally fast, they're still in a bunch after an hour. If some walk and some sprint, they're strung out over many kilometers. An electron with a very sharp position is like the second crowd, because its possible speeds are very different. There's only one electron, though. What gets strung out is the chance of finding it.",
      "So the sharper the start, the blurrier the end. The same is true for heavy things, but there you divide by the mass, and nothing noticeable is left.",
    ],
    see: {
      demo: { plot: "packetrun" },
      guess: "Start a packet with a width of 0.5 and read off how wide it is at times 3 and 6. Then do the same with a starting width of 3, six times as wide. Which of the two is wider at time 3? And at time 6?",
      saw: "At time 3 both are 3.0 wide, even though one started out six times narrower. At time 6 the narrow one has grown to 6.0, and the wide one only to 3.2. Below the graph you can see why: the spread in speed is 1.00 for the narrow one and 0.17 for the wide one.",
    },
    plan: [
      "Write down the spread in position, Δx, in meters.",
      "The smallest spread in momentum is Δp = ħ/(2 Δx). Cut Δx in half, and this doubles.",
      "For a speed, divide by the mass: Δv = Δp/m.",
      "For later, multiply Δv by the time. If that's much more than the spread at the start, the start no longer matters.",
    ],
    say: {
      ask: "Why can't anybody build an electron that sits at one exact place and stays there?",
      points: ["An exact position takes a very short lump", "A short lump is made of very different waves", "Different waves mean different momenta, and so different speeds", "Those speeds carry it apart right away"],
      model: "For the electron to be at an exact place, its wave has to be a very short lump. You can make a lump like that only from waves that are very different, and each of them is a different momentum. So the electron doesn't have one speed but a wide range of them, and a moment later that range has spread it over very different places. The sharper I make the start, the faster it spreads.",
    },
    step: "Where is it, then?",
    before: { lesson: "beats", what: "how two waves of slightly different lengths get in and out of step" },
    make: shortLump,
  },
  {
    id: "one-slit", name: "The fan behind a slit",
    spot: "Waves of any kind go through one narrow opening and spread out behind it, or a grating has to tell two wavelengths apart.",
    teach: [
      "Somebody is playing music in the next room, and the door is open a hand's width. The deep notes fill your room no matter where you stand, but you hear the sharp hiss of the cymbals well only when you're in line with the gap. The deep notes have waves of 3 meters, much longer than the gap is wide, and the hiss has waves of 3 centimeters, shorter than the gap. What counts is how many waves fit across the opening.",
      "The rule is that an opening N wavelengths wide makes a fan of about one part in N to each side, θ = λ/w. If it's ten wavelengths wide, that's about 1 m to each side on a wall 10 m away.",
      "Why right there? Look in the direction where the waves from the two edges differ by a whole wavelength. Then a point at one edge and a point in the middle differ by half a wavelength, so they cancel. So does every other point with its partner half an opening farther along. In that direction, nothing is left.",
      "So a narrow slit has its price. As it gets narrower, the fan gets wider. On a far wall, the spot is about as wide as the slit plus the fan on both sides, and below a certain width every squeeze makes it bigger. For a particle, this means that its position is known to within w, and its sideways momentum is spread by about h/w.",
    ],
    see: {
      demo: { plot: "opening" },
      guess: "Set the opening to 10 wavelengths and read off where the first dark direction is. Then guess where it will be at 5, at 2 and at 1 wavelength, and try each one.",
      saw: "At 10 wavelengths it's at 5.7°, and at 5 it's at 11.5°, about twice as much, as θ = λ/w says. At 2 wavelengths it's at 30°, and at 1 it's at 90°. For large angles, the exact rule is sin θ = λ/w. At 1 wavelength there's no dark direction left in front of you, and the light goes everywhere.",
    },
    plan: [
      "Is it a particle? Then first find its wavelength, λ = h/(m v).",
      "Put the wavelength and the slit in the same unit. The angle, in radians, is λ/w.",
      "Multiply by the distance to the wall. That takes you from the middle to the first dark line.",
      "Does the question ask for the whole band? Then double it, left and right.",
      "Check the direction: a narrower slit or a longer wave means a wider fan.",
    ],
    say: {
      ask: "Why can you hear someone around a corner but not see them?",
      points: ["Sound and light are both waves, and both spread out behind an opening", "What counts is the wavelength compared with the opening", "Voices have waves about as long as a door is wide, so they fan out", "Light has waves thousands of times shorter than any gap in a wall, so it goes nearly straight"],
      model: "Both are waves, and every wave spreads out behind an opening by about its wavelength divided by the width of the opening. The waves of a voice are about as long as a door is wide, so the sound fans out into the whole hallway. Light has waves of half a thousandth of a millimeter, so a door is more than a million wavelengths wide. The fan is far too narrow to notice, and the light goes straight on.",
    },
    step: "Put it to the test with a slit",
    before: { lesson: "diffraction", what: "how many small waves from one opening add up and cancel" },
    make: oneSlit,
  },
  {
    id: "what-is-forbidden", name: "What is forbidden, and what is not", concept: true,
    spot: "The question is about what can be known, whether somebody has to look, or whether something nobody can see belongs in physics.",
    teach: [
      "Compare a diary with a weather forecast. The diary can say to the minute when the rain started. There's no magic in that, because the rain is over. A forecast for next week is a different matter, and the uncertainty principle is a rule about forecasts. It says that you can't prepare anything so that its position and its momentum are both sharp from now on. What you write in the diary afterward can be as exact as you like.",
      "It's not about clumsy hands either. A finer ruler and a gentler touch help with many things, but not here, because a lump of waves doesn't have sharp values of both. What's new is that the disturbance has a smallest size, and no skill gets below it.",
      "And it's not about people. What counts is whether something has been left with a mark: a dark grain in a film, a scratch, a changed atom. The mark does its work whether or not anybody ever reads it.",
      "What about amplitudes? Nobody can see one. But they tell us how big an atom is, which colors it gives off, and at what angle a crystal throws a beam, and all of that has been checked. It's fine for an idea to be invisible, as long as what follows from it isn't.",
    ],
    see: {
      demo: { plot: "whichhole" },
      guess: "Here a lamp at the two holes can catch electrons on their way through. Nobody is sitting beside it. Look at the dark stripe next to the middle with the lamp off, at 0 percent. What will happen to it when the lamp catches every electron?",
      saw: "With the lamp off, hardly anything arrives there, 0.01. With the lamp at 100 percent it's 1.78, and the stripes are gone. The light has left a mark that tells the two holes apart, and that's enough. It doesn't take a person.",
    },
    plan: [
      "What time is the statement about, a flight that's over or what comes next?",
      "Is it about one spread or both? Only having both sharp from now on is forbidden.",
      "Does it talk about people looking? Ask instead what mark was left.",
      "Is something invisible? Ask what follows from it, and whether you can check that.",
    ],
    say: {
      ask: "A friend says, \"Uncertainty only means that our instruments disturb the electron too much.\" What do you answer?",
      points: ["Better instruments don't help", "A sharp position needs a short lump, and that has no single wavelength", "So there's no pair of sharp values for the tools to spoil", "The limit is about what comes next, not about flights that are over"],
      model: "It's true that every measurement disturbs things, but that's not the heart of it. An electron at a sharp position is a short lump of waves, and a short lump has no single wavelength. So it has no single momentum for our tools to spoil, and even perfect tools can't find what isn't there. The rule is also only about what comes next. Once a flight is over, I can know both very well.",
    },
    step: "What is forbidden, and what is not",
    before: { lesson: "the-only-mystery", what: "why a mark at one of the two slits takes the stripes away" },
    make: fromCases(forbidden),
  },
  {
    id: "layers", name: "Layers that answer together",
    spot: "Waves hit a crystal or something else made of equal layers, and you're asked about an angle, a wavelength or the distance between the layers.",
    teach: [
      "Stand in front of a long flight of stone steps and clap once. What comes back isn't a clap but a short chirp, almost a note. Each step sends back a small echo, and each one comes a moment after the last, because the sound has to go one step farther and back again. With steps 30 cm deep, that's 60 cm of extra distance each time. And echoes that follow each other every 60 cm make a note with waves 60 cm long.",
      "A crystal is a staircase like that, made of atoms. If the extra distance to the next layer and back is a whole number of wavelengths, all the echoes add up. If not, they cancel each other. For a wave coming straight at the layers, the extra distance is 2 d. At a slant it's shorter, 2 d sin θ, where θ is measured from the layers. So we get 2 d sin θ = n λ.",
      "The sine is never more than 1, so the longest wave a crystal can throw back is 2 d. A longer one never finds an angle that works, and it goes through as if the crystal were clear glass. That's how a block of graphite lets only slow neutrons through.",
      "Watch out for a second angle. The beam meets the layers at θ and leaves them at θ on the other side, so on a screen you see it turned by 2 θ from straight ahead.",
    ],
    see: {
      demo: { plot: "bragg" },
      guess: "Set 20 layers, and start with a wavelength of 1, the same as the distance between the layers. The first strong beam is at 30.0°, and there are 2 strong beams. Now cut the wavelength in half, to 0.5. Where will the first beam be, and how many will there be? Then try a wavelength of 2.2.",
      saw: "At 0.5 the first beam is at 14.5°, and there are 4 of them. Half the wavelength needs half the sine, and twice as many waves fit into the longest extra distance, 2 d. At 2.2 there's no beam at all, because the wave is longer than 2 d.",
    },
    plan: [
      "Follow the second wave with your finger, there and back. The extra distance is 2 d sin θ.",
      "Set it equal to n λ, with n = 1 for the first strong beam.",
      "Solve for what you need. If a sine comes out above 1, there's no such beam.",
      "Is the angle measured from the layers? The turn away from straight ahead is 2 θ.",
    ],
    say: {
      ask: "How can you measure the distance between atoms, when it's far smaller than anything an ordinary microscope can show?",
      points: ["Use waves about as long as that distance, like X-rays or neutrons", "Each layer of atoms sends back a little of the wave", "They all agree only when the extra distance is a whole number of waves", "From the angle of the strong beam and the wavelength, you work out the distance"],
      model: "I send waves about as long as the distance itself, X-rays or neutrons, at a crystal. Each layer of atoms throws back a little. The wave from a deeper layer has farther to go, and only at certain angles is that extra distance a whole number of wavelengths. Then all the layers add up to a strong beam. I measure the angle, I know the wavelength, and 2 d sin θ = λ gives me the distance between the layers.",
    },
    step: "Bragg's law",
    before: { lesson: "interference", what: "when waves that have traveled different distances help each other and when they cancel" },
    make: layers,
  },
  {
    id: "atom-bargain", name: "The bargain that sets the size of an atom",
    spot: "You're asked how big an atom is or how tightly it holds on, or something gets squeezed, or you put in a heavier particle or a stronger pull.",
    teach: [
      "Put a balloon in a net of rubber bands. The bands pull it together, and the smaller the balloon gets, the harder it pushes back. At some size the two are equal, and that's where it stays. An atom is like that. The attraction between the charges pulls the electron in, and the electron's wave is the balloon: less room means a shorter wave, more momentum and more energy of motion.",
      "The price of little room goes as 1/a², and the gain from the pull as 1/a. In eV and nanometers, the total is 0.0381/a² − 1.44/a. At the best size, 0.053 nm, that's 13.6 − 27.2 = −13.6 eV. At half that size the gain doubles to 54.4, but the price goes up four times, to 54.4 as well, so nothing is left. At twice the size the price is only 3.4, but the gain is only 13.6, and that leaves −10.2 eV. Either way, the atom is worse off.",
      "The best size is where a small change in a changes nothing: a = ħ²/(m e²). The mass and the pull are on the bottom, so a heavier particle makes a smaller atom, and so does a stronger pull. With two charges in the nucleus, the size is half and the energy is four times as big, because the pull is doubled and acts at half the distance.",
      "This works for anything that's a wave and is held by something. Write down the price of little room, write down the gain, and look for the lowest total.",
    ],
    see: {
      demo: { plot: "atomsize" },
      guess: "At 0.053 nm the energy of motion is 13.6 eV and the electric energy is −27.2 eV. Now double the size, to 0.106 nm. What happens to each of the two, and does the total go up or down?",
      saw: "The energy of motion has dropped to a quarter, 3.4 eV, and the electric energy to half, −13.6 eV. The total has gone up, from −13.6 to −10.2 eV. So it costs energy to stretch an atom too, not just to squeeze it.",
    },
    plan: [
      "Write down both parts: the energy of motion, which goes with 1/a², and the pull, which goes with 1/a.",
      "What has changed, the mass, the pull or the size? Put the factor where it belongs.",
      "For the best size, use a = ħ²/(m e²), or find where a small change in a changes nothing.",
      "Then work out both parts at the new size and add them.",
      "To check: at the best size the energy of motion is half as big as the pull, so the total is half of the pull, as in hydrogen.",
    ],
    say: {
      ask: "The nucleus attracts the electron. Why doesn't it fall in?",
      points: ["Getting closer gains electric energy", "But less room means a shorter wave and more momentum", "The price goes up four times when the gain only doubles", "So there's a size where the total is lowest, and the atom stays there"],
      model: "Getting closer does gain electric energy. But the electron is a wave, and with less room its wave is shorter, so it has more momentum and more energy of motion. At half the distance the gain doubles, but the price goes up four times. So below a certain size it no longer pays. The total is lowest at 0.053 nm, and there the electron has nothing to gain by moving in or out.",
    },
    step: "The size of hydrogen",
    before: { lesson: "electric-energy", what: "why the electric energy of two charges goes as one over the distance between them" },
    make: atomBargain,
  },
  {
    id: "solid-matter", name: "Why matter takes up room", concept: true,
    spot: "You're asked why something is hard, why it can't be squeezed, or what holds it up from the inside.",
    teach: [
      "Two rules make matter solid. The first is the one from the atom: less room means shorter waves, more momentum and more energy. The second is that each electron needs its own state, the way each person in a theater needs a seat. When the front row is full, the next ones have to climb to the rows behind it, and every row costs more climbing.",
      "Now make the theater smaller. Every seat gets more expensive at once, and someone has to pay. You pay with force times distance, and that's why the stone pushes back. Nothing in it has to touch like marbles, and it doesn't take any extra force.",
      "How strong is that? Squeeze an electron from 0.10 to 0.09 nm, and its energy of motion goes up from 3.8 to 4.7 eV. Nearly 1 eV over a hundredth of a nanometer is a force of about 10⁻⁸ newtons for a single atom. A square centimeter has about 10¹⁵ atoms side by side, and together that's more than the weight of a thousand tons.",
      "This goes far beyond stones. In a burned-out star nothing is burning anymore, and gravity would crush it to a point. What holds it up is the same resistance of electrons to being squeezed.",
    ],
    see: {
      demo: { plot: "takeone" },
      guess: "This graph shows how much energy it takes to pull the outermost electron out of each element, starting at lithium, number 3. Lithium has one more charge in its nucleus than helium, but it holds that electron with only 5.4 eV, while helium needs 24.6. Now go to neon, number 10, which needs 21.6 eV. Sodium, number 11, has one more charge again. Will it hold its outermost electron more strongly or more weakly?",
      saw: "Much more weakly, with 5.1 eV. In helium two electrons fill the first row, and in neon the second row is full too. The next electron has to go farther out, where it's easy to pull away. The same drop comes after argon. Whenever a row is full, the next electron has to go to the row behind it.",
    },
    plan: [
      "Ask whose room is getting smaller. It's nearly always the electrons'.",
      "Less room: shorter waves, more momentum, more energy. Who pays for it?",
      "Is there still a free state? If not, the next electron has to take a higher one.",
      "Only then ask whether gravity or a charge matters here. In a stone, gravity doesn't.",
    ],
    say: {
      ask: "An atom is nearly all empty space. Why don't you sink through your chair?",
      points: ["The electrons weigh little, but their waves fill the whole atom", "Pressing atoms together gives them less room", "That costs energy, so it pushes back", "And each electron needs its own state, so they can't all share the cheapest place"],
      model: "The atoms of my body and the chair would have to push into each other, and then their electrons would have less room. Their waves would get shorter, which means more momentum and more energy. They can't share the same states either, because each electron needs its own. Something would have to supply all that energy, and my weight is far too small for that. So the chair pushes back, and I stay on top.",
    },
    step: "Each electron needs its own room",
    before: { lesson: "atoms", what: "how closely atoms are packed in solids, liquids and gases" },
    make: fromCases(solid),
  },
  {
    id: "box-steps", name: "Only certain waves fit",
    spot: "Something is trapped in a small space and has steps of energy, or light comes from a drop between two steps.",
    teach: [
      "Two children are swinging a long jump rope. When they go slowly, it makes one big arc. Faster, and it splits into two arcs with a still point in the middle. Faster still, and there are three. Two and a half never works, because both ends are held. A wave between two walls is held at both ends in the same way, so 1, 2, 3 or more arcs fit, and nothing in between.",
      "Each arc is half a wave, so with n arcs in the length L, the whole wave is 2 L/n long. Twice as many arcs means half the wavelength, twice the momentum and four times the energy. That's why the steps are at 1, 4, 9 and 16. For an electron in a box of 1 nm, the lowest one is 0.376 eV. In a box half as long, every step is four times as high.",
      "When the electron drops, light carries the difference away. Count in units of the lowest step. From 3 to 2 is 9 − 4 = 5 units, and from 2 to 1 is 4 − 1 = 3 units. And 5 + 3 = 8 is the drop straight from 3 to 1. So in the light of an atom, some frequencies are the sum of two others.",
      "A step that doesn't last long isn't quite sharp, because to know a rate of turning you have to watch it for a while. In a short time Δt, the energy stays uncertain by about ħ/Δt.",
    ],
    see: {
      demo: { plot: "well" },
      guess: "In state 1 the wave in the box has one arc, and in state 3 it has three. How many times the lowest energy will state 3 have? And state 6?",
      saw: "State 3 has 9 times the lowest energy, and state 6 has 36 times. Twice as many arcs means four times the energy. In every state the wave is zero at both walls, and there's no setting between two whole numbers.",
    },
    plan: [
      "How many half-waves are in the box? That's n.",
      "The energy is n² times the lowest one, and the lowest one goes with 1/L² and with 1/m.",
      "For light, write down both steps and subtract: h f = E₂ − E₁.",
      "Several electrons? Fill the steps from the bottom, two on each.",
      "To check: a smaller box gives bigger steps and bluer light.",
    ],
    say: {
      ask: "Why does the light from a gas have only a few colors instead of all of them?",
      points: ["An electron in an atom is a wave in a small space", "Only certain waves fit, so only certain energies are possible", "Light carries the difference between two of these energies", "The frequency goes with that difference, so only a few frequencies come out"],
      model: "In an atom, the electron is a wave trapped in a small space. As on a guitar string, only certain waves fit, and each one has its own energy, with nothing in between. When the electron drops from one of these energies to a lower one, light carries the difference away. A few energies have only a few differences. And since the frequency goes with the energy, only a few colors come out.",
    },
    step: "Only certain energies",
    before: { lesson: "modes", what: "why a string held at both ends can swing only in certain ways" },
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
      idea: "one-slit", level: 1, options: [{ mistake: "narrower-is-sharper" }, { mistake: "daily-picture", work: ["Little balls fly straight on, no matter how wide the gap is."] }, null],
      solution: ["Two things make up the spot: the width of the slit itself, and the fan behind it.", "If you start with a wide slit and make it narrower, the first part shrinks. So at first the spot does get smaller.", "But the angle of the fan is λ/w, so with half the width, the fan is twice as wide.", "Below a certain width the fan is the bigger part, and from there on the spot gets wider."],
      sense: "For a particle, that means you know its sideways position better, so you have to know its sideways momentum less well.",
    },
    // A neutron of 1.67 × 10⁻²⁷ kg at 2000 m/s. What is its wavelength?
    "fn96mk": {
      idea: "turning-arrows", level: 2,
      typed: [
        { value: 1.98, why: "Your digits are right. But 1.98 × 10⁻¹⁰ m is 0.198 nm, because a nanometer is 10⁻⁹ m.", mistake: "power-of-ten", work: ["λ = 1.98 × 10⁻¹⁰ m", "taken as 1.98 nm"] },
        { value: 0.0316, why: "You divided ħ by the momentum, which gives the distance for one radian. A whole wave is a full turn, so it goes with h.", mistake: "h-or-hbar", work: ["1.055 × 10⁻³⁴ / (3.34 × 10⁻²⁴) = 3.16 × 10⁻¹¹ m"] },
        { value: 3.34, why: "Those are the digits of the momentum, 3.34 × 10⁻²⁴ kg·m/s. The wavelength is h divided by it.", mistake: "stopped-early", work: ["1.67 × 10⁻²⁷ × 2,000 = 3.34 × 10⁻²⁴"] },
        { value: 5.04, why: "You divided the momentum by h. It's the other way around, because more momentum makes a shorter wave.", mistake: "wrong-way", work: ["3.34 × 10⁻²⁴ / (6.63 × 10⁻³⁴) = 5.04 × 10⁹"] },
      ],
      solution: ["The wavelength depends on the momentum, so that comes first: p = m v.", "p = 1.67 × 10⁻²⁷ × 2,000 = 3.34 × 10⁻²⁴ kg·m/s.", "λ = h/p = 6.63 × 10⁻³⁴ / (3.34 × 10⁻²⁴) = 1.985 × 10⁻¹⁰ m.", "A nanometer is 10⁻⁹ m, so λ = 0.198 nm."],
      sense: "Atoms in a solid are 0.2 to 0.3 nm apart, so a crystal makes a good grating for these neutrons.",
    },
    // At noon you know very well where a free electron is.
    "1q01wke": {
      idea: "short-lump", level: 2, options: [null, { mistake: "bad-tools" }, { mistake: "daily-picture" }],
      solution: ["A sharp position needs a short lump, and a short lump is made of very different waves.", "Different waves are different momenta, so the electron has a wide range of speeds.", "Each of those speeds takes it to a different place, and after an hour the range is enormous.", "If you'd measured more roughly at noon, the range of speeds would have been smaller, and so would the range of places."],
      sense: "If it's pinned down to 0.1 nm, its speed is uncertain by about 600 km/s. In an hour that adds up to 2 million kilometers.",
    },
    // Light of 0.0005 mm through a slit of 0.1 mm onto a wall 2000 mm away.
    "18trm5q": {
      idea: "one-slit", level: 2,
      typed: [
        { value: 20, why: "That's the width of the whole band, from the dark line on the left to the one on the right. The question asks for the distance from the middle.", mistake: "only-half", work: ["2 × 10 = 20 mm"] },
        { value: 0.005, why: "That's the angle, in radians. You still have to multiply it by the 2,000 mm to the wall.", mistake: "stopped-early", work: ["0.0005 / 0.1 = 0.005"] },
        { value: 400000, why: "You divided the slit by the wavelength. That would make a wider slit give a wider fan, and it's the other way around.", mistake: "wrong-way", work: ["0.1 / 0.0005 = 200", "200 × 2,000 = 400,000"] },
        { value: 0.01, why: "That's in meters, but the question asks for millimeters.", mistake: "power-of-ten", work: ["0.005 × 2 m = 0.01 m"] },
      ],
      solution: ["All the lengths are in mm already. The slit is 0.1 / 0.0005 = 200 wavelengths wide.", "The first dark direction is at θ = λ/w = 0.0005 / 0.1 = 0.005 radians.", "On the wall, that's 0.005 × 2,000 mm = 10 mm to the side."],
      sense: "The slit is a tenth of a millimeter wide, and the bright band behind it is 20 mm, two hundred times as wide.",
    },
    // A particle passes a pinhole and is caught 100 m away. Has the principle been beaten?
    "1ctn5cy": {
      idea: "what-is-forbidden", level: 2, options: [{ mistake: "past-is-future" }, null, { mistake: "bad-tools" }],
      solution: ["From two places and a time, you get the momentum along the way, as exactly as you wish. That's allowed.", "But that number belongs to a flight that ended at the detector.", "The detector has caught the particle in a small place, so from now on its momentum is wide open.", "The principle forbids having both sharp from now on, so nothing has been beaten."],
      sense: "Send a second particle through in the same way. You couldn't have predicted where it lands, and that's what the principle is about.",
    },
    // X-rays of 0.12 nm, first strong beam at 20°. How far apart are the layers?
    "1ha66nu": {
      idea: "layers", level: 2,
      typed: [
        { value: 0.351, why: "You left out the 2. The wave goes down to the deeper layer and back up again.", mistake: "only-half", work: ["0.12 / 0.342 = 0.351"] },
        { value: 0.06, why: "You left out the angle. That would be right for a ray coming straight down on the layers.", mistake: "one-side", work: ["0.12 / 2 = 0.06"] },
        { value: 0.0205, why: "You multiplied by the sine. In 2 d sin θ = λ it multiplies d, so when you solve for d you have to divide by it.", mistake: "wrong-way", work: ["0.12 × 0.342 / 2 = 0.0205"] },
        { value: 0.0821, why: "You multiplied by the 2 and by the sine. In 2 d sin θ = λ both multiply d, so when you solve for d you have to divide by both.", mistake: "wrong-way", work: ["2 × 0.12 × 0.342 = 0.0821"] },
      ],
      solution: ["The wave from the second layer travels 2 d sin θ farther, there and back.", "At the first strong beam that's one wavelength: 2 d sin θ = λ.", "Divide by 2 sin θ: d = 0.12 / (2 × 0.342) = 0.12 / 0.684 = 0.175 nm."],
      sense: "To check, 2 × 0.175 × 0.342 = 0.12 nm, which is one wavelength. And a few tenths of a nanometer is what you'd expect between layers of atoms.",
    },
    // Neutrons of every speed go into a long block of graphite.
    "1sa1gsr": {
      idea: "layers", level: 2, options: [null, { mistake: "daily-picture" }, { mistake: "daily-picture" }],
      solution: ["Layers throw a wave out when 2 d sin θ = n λ, and the sine is never more than 1.", "So the longest wave that graphite can throw out is 2 × 0.335 = 0.67 nm.", "The block has countless grains, turned every which way. For a shorter wave, one of them is always at the right angle, and the neutron gets thrown out sideways.", "A wave longer than 0.67 nm never meets a grain like that, so it goes straight through. And long waves belong to slow neutrons."],
      sense: "For 0.67 nm, λ = h/(m v) gives about 590 m/s, so only neutrons slower than that come through.",
    },
    // A helium ion: two charges and one electron. How many eV to take it away?
    "1go5msm": {
      idea: "atom-bargain", level: 2,
      typed: [
        { value: 27.2, why: "You doubled the energy because the pull is doubled. But the electron is also at half the distance, and that doubles it again.", mistake: "lost-square", work: ["2 × 13.6 = 27.2"] },
        { value: 108.8, why: "That's the gain from the pull alone. Half of it goes into the energy of motion.", mistake: "one-side", work: ["4 × 27.2 = 108.8"] },
        { value: 13.6, why: "That's hydrogen. Here the pull is stronger and the electron is closer.", mistake: "one-side", work: ["one electron, so the same as hydrogen"] },
        { value: 3.4, why: "You divided by 4. But a stronger pull holds the electron more tightly, not less.", mistake: "wrong-way", work: ["13.6 / 4 = 3.4"] },
      ],
      solution: ["In hydrogen, the energy of motion is 13.6 eV and the pull gives −27.2 eV.", "At half the size, the energy of motion is 4 times as big: 54.4 eV.", "The pull is twice as strong and acts at half the distance, so it gives 2 × 2 = 4 times as much: −108.8 eV.", "Together that's 54.4 − 108.8 = −54.4 eV, so it takes 54.4 eV to pull the electron away."],
      sense: "In general, it goes with the square of the charge. With three charges it's 9 × 13.6 = 122 eV.",
    },
    // Why is a stone hard?
    "1gw17v": {
      idea: "solid-matter", level: 1, options: [null, { mistake: "daily-picture" }, { mistake: "push-from-outside" }],
      solution: ["To squeeze a stone you have to bring its atoms closer together, and then their electrons have less room.", "Less room means shorter waves, more momentum and more energy of motion.", "And they can't all share the cheapest state, because each electron needs its own.", "You'd have to supply that energy. So the stone pushes back, and that's what being hard means."],
      sense: "A stone far out in space, where nothing weighs anything, is just as hard. So it can't be gravity.",
    },
    // An electron in a box 1 nm long falls from step 3 to step 2.
    "105abtz": {
      idea: "box-steps", level: 2,
      typed: [
        { value: 3.384, why: "That's the whole energy of step 3. The electron keeps 4 units on step 2.", mistake: "step-for-jump", work: ["9 × 0.376 = 3.384"] },
        { value: 0.376, why: "You counted one step as one unit, or squared the difference 3 − 2. Square each number first, then subtract.", mistake: "lost-square", work: ["(3 − 2)² × 0.376 = 0.376"] },
        { value: 1.504, why: "That's the energy of step 2, where the electron lands. The photon carries the difference between step 3 and step 2.", mistake: "step-for-jump", work: ["4 × 0.376 = 1.504"] },
        { value: 4.888, why: "You added the two steps, but the light carries only the difference.", mistake: "step-for-jump", work: ["(9 + 4) × 0.376 = 4.888"] },
      ],
      solution: ["The steps are at 1, 4 and 9 units, and one unit is 0.376 eV.", "Step 3 is at 9 units and step 2 is at 4.", "The photon carries the difference, 9 − 4 = 5 units.", "5 × 0.376 = 1.88 eV."],
      sense: "Visible light is between 1.6 and 3.2 eV, and this is red.",
    },
    // Nobody has ever seen an amplitude. Should it be thrown out of physics?
    "1vs0si7": {
      idea: "what-is-forbidden", level: 1, options: [{ mistake: "unseen-is-unreal" }, { mistake: "bad-tools" }, null],
      solution: ["Not being able to see something is no reason to drop it. Nobody has seen a field or the wind either.", "Ask what follows from it. Amplitudes give us the size of atoms, the colors of light and the angles of the beams from a crystal.", "All of those can be measured, and they come out right. So the idea stays."],
      sense: "It would be different if nothing followed from it, or if what followed turned out to be wrong.",
    },
  },
};
