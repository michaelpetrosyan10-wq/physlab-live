/** The coach for "Hydrogen and the table of elements". See README.md in the folder above. */
import type { Random } from "../random";
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, many, num, plus, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "counted-part", habit: "part", name: "Used only part of it",
    thinking: "You picked out one piece, like one level, one cloud or one of the two spins, and you worked it out well. Nothing about the number tells you that another piece is missing.",
    why: [
      "When a ball rolls from the third stair down to the second, it doesn't release all the energy it had up there. Only the difference between the two stairs counts. A jump in an atom is the same, so you always need both levels.",
      "It's the same with states. Level 2 has the 2s cloud and three 2p clouds, and each one holds a spin up and a spin down. Add the two electrons of the first shell and you get ten, which is exactly where neon is full.",
    ],
    fix: "Make the list first: both ends of a jump, every l, every m and both spins.",
    always: "Both ends of the jump, every cloud, both spins.",
  },
  {
    id: "evenly", habit: "scaling", name: "Missed a square",
    thinking: "Twice the number, twice the result, or maybe half of it. So many things work that way, and a square can slip right past you.",
    why: [
      "Check it on the red line of hydrogen. With 13.6 ÷ n, levels 2 and 3 would be 6.8 and 4.5 eV below zero, and the light would have 2.3 eV, which is green. With n² it comes out at 1.9 eV, and that's red.",
      "For the charge of the nucleus, there are two reasons for the square. Twice the charge pulls twice as hard, and it also shrinks the cloud to half the size, so the electron is twice as close. Two times two is four.",
    ],
    fix: "Energies go with the square of the charge and with 1/n². The size of a cloud goes with n² and with 1 over the charge.",
    always: "Square the n and square the charge, then divide.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned it around",
    thinking: "You had the right pieces, but they went together the wrong way around. When something goes on the bottom of a fraction or gets a minus sign, that's easy to do.",
    why: [
      "A photon of violet light has more energy than one of red light, and its wave is shorter: 3.1 eV and 400 nm, compared with 1.8 eV and 700 nm. So more energy means a shorter wave, and you have to divide 1240 by the energy.",
      "The units tell you too. If you divide eV × nm by eV, you're left with nm. If you multiply instead, you get something that isn't a length at all.",
    ],
    fix: "Before you calculate, say in words which way it has to go, like more of this means less of that. Then check that your number does it.",
    always: "More energy, shorter wave: divide 1240 by the energy.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is right, and you do need it. But it's a step along the way, and after all that work it feels like the answer.",
    why: [
      "The red line of hydrogen has two numbers, 1.89 and 656. The first is the energy of its photon in eV and the second is its wavelength in nm. Both are true, but a question asks for only one of them.",
      "If you write the unit behind your number, you'll catch it right away. An angle is in degrees, a distance is in nm or in units of 0.053 nm, and a wavelength is never in eV.",
    ],
    fix: "Before you answer, say what your number is and what unit it has. Then compare that with the last sentence of the question.",
    always: "Name your number and its unit, then read the question again.",
  },
  {
    id: "any-energy", habit: "names", name: "Mixed up the curve and the atom",
    thinking: "The equation is about the atom. So it seems natural that every curve it gives you is an electron in an atom, and that where there's no such electron, there's no curve either.",
    why: [
      "Swing a long rope with a friend. It moves no matter how fast you shake it, but it only settles into one steady bow, or two or three, at certain rates, because both ends are held. The wave in an atom is held at the far end too, since it has to die away out there.",
      "The light tells you the same thing. If every curve were an atom, glowing hydrogen would shine in every color, and it only shows a few sharp lines.",
    ],
    fix: "Expect a curve for every energy, and follow it outward. The energy belongs to an atom only if the curve dies away far from the nucleus.",
    always: "Every energy has a curve, but only a curve that dies away is an atom.",
  },
  {
    id: "planet", habit: "picture", name: "Pictured a planet in orbit",
    thinking: "You've seen the atom drawn as a tiny solar system on logos and in old schoolbooks. That picture even gives the right sizes, so it's hard to let go of.",
    why: [
      "A charge that runs in a circle gives off light the whole time and loses energy. The electron would spiral into the nucleus in much less than a billionth of a second, but atoms last for billions of years.",
      "Also, anything in orbit has angular momentum. In the lowest state there isn't any, because the cloud is round and looks the same however you turn it. A planet with no angular momentum would fall straight into the Sun.",
    ],
    fix: "Think of a wave that fills the space around the nucleus. Its square tells you how often you'll find the electron at each place.",
    always: "There are no orbits. Ask for the wave, then square it.",
  },
  {
    id: "box-or-shell", habit: "names", name: "Mixed up a box and a shell",
    thinking: "It seems that where a cloud is thickest, you should find the electron most often. For a pile of sand on a table, that kind of thinking works fine.",
    why: [
      "Think of an old dartboard. A small spot in the middle has more holes than a small spot farther out. But the middle is so small that most of the darts still landed some distance away from it.",
      "Compare the 1s cloud at the distances 0.1 and 1. The cloud is six times thinner at 1, but a thin shell there has 100 times as much room. So you find the electron at the distance 1 about 17 times as often.",
    ],
    fix: "For one small box, use |ψ|². For a distance, counting all directions together, use r² |ψ|², which is u².",
    always: "One box or a whole shell? A shell's room grows as r².",
  },
  {
    id: "amplitude-or-chance", habit: "names", name: "Mixed up amplitude and chance",
    thinking: "An amplitude and a chance are both plain numbers, and both belong to the same place. One is the square of the other, so it's easy to use one where you need the other.",
    why: [
      "A p cloud has the amplitude +1 straight up and −1 straight down. A chance below zero would make no sense. Square them and both are 1, and you do find the electron above and below equally often.",
      "At 60° from its axis, that cloud has the amplitude ½. What you count there is only a quarter of what you count on the axis.",
    ],
    fix: "Finish the amplitude first. Then square it, just once, and you have the chance.",
    always: "Waves have amplitudes. What you count is their square.",
  },
  {
    id: "wrong-shape", habit: "reading", name: "Answered for a different one",
    thinking: "There are several clouds, places or numbers side by side here, and they're easy to swap. What you found fits one of them, just not the one in the question.",
    why: [
      "The numbers tell you which cloud you have. With l = 0 it's round. With m = 0 it favors the axis. With the largest m it lies around the waist and leaves the axis empty.",
      "Think of a globe, where everything goes around except the poles. With m = 1, the amplitude has to turn like the hand of a clock as you walk around the axis. At a pole it would have to point every way at once, so it's zero there.",
    ],
    fix: "Read l first, then m, and only then picture the cloud. Next to each number, write which cloud and which place it belongs to.",
    always: "Which cloud, and which place? Say it, then answer.",
  },
  {
    id: "off-by-one", habit: "sums", name: "Counted one too many or too few",
    thinking: "When numbers run from one value to another, it's hard to see at a glance whether the ends count. Everybody ends up one off now and then.",
    why: [
      "Test it on the smallest cloud. 1s has n = 1 and l = 0, and it has no gap anywhere. So the number of gaps can't be n, and it can't be n − l either. It has to be n − l − 1.",
      "Then try the next one. 2s has one gap, at 2 units, which you get from 1 − r/2. The rule gives 2 − 0 − 1 = 1, so it works.",
    ],
    fix: "Whenever you count with n and l, try your rule on 1s and 2s first.",
    always: "Test your count on 1s: no gaps, one cloud, two electrons.",
  },
  {
    id: "limits-of-l", habit: "limits", name: "Let l or m go too far",
    thinking: "n, l and m are three whole numbers, and nothing about them tells you how far each can go. A 2d state sounds just as good as a 2p state.",
    why: [
      "Going around costs energy. Try l = 2 in level 2. What's left for moving in and out is −¼ + 2/r − 6/r², in units of 13.6 eV. Put in r = 3, 6 and 12 and you get −0.25, −0.08 and −0.125. It's below zero everywhere, so no wave can live there.",
      "And m is only the part of the angular momentum along one axis. A part can't be bigger than the whole, so m stops at l.",
    ],
    fix: "Write down the limits first: l goes from 0 to n − 1, and m goes from −l to l.",
    always: "l stops one below n, and m stops at l.",
  },
  {
    id: "full-charge", habit: "part", name: "Forgot the shielding",
    thinking: "The nucleus has a lot of charge, and it does pull on this electron. It's easy to miss that other electrons are in between and cancel part of the pull.",
    why: [
      "Take sodium. If its outer electron felt all 11 charges, it would take 183 eV to remove it, and sodium would never give it away. It really takes 5.1 eV, and a piece of sodium catches fire on water.",
      "Gauss's law tells you why. From outside, a round cloud of charge acts as if it were all at the center. So ten electrons farther in cancel ten of the eleven charges.",
    ],
    fix: "Ask how many electrons are closer in most of the time, and subtract them from the charge of the nucleus.",
    always: "Take the charge of the nucleus and subtract the electrons farther in.",
  },
  {
    id: "perfect-hiding", habit: "limits", name: "Made the shielding too good",
    thinking: "Other electrons shield the nucleus, so it seems that each of them should cancel one whole charge, all the time. As a first estimate, that's a good idea.",
    why: [
      "But then it would take 3.4 eV to remove the outer electron of lithium, and the measured value is 5.4. Now and then that electron dives through the inner cloud, and in there nothing shields the nucleus.",
      "Electrons in the same shell shield it badly. If they did it perfectly, every atom from lithium to neon would hold its last electron with the same 3.4 eV. In fact it goes from 5.4 up to 21.6.",
    ],
    fix: "Count the inner shells as shielding almost everything, and the electrons in the same shell as shielding only a little.",
    always: "Inner shells shield well. An electron's own shell shields badly.",
  },
  {
    id: "wrong-cause", habit: "cause", name: "Took a side fact for the reason",
    thinking: "What you named has something to do with this, and it may even be true, so it looks like the reason. It just isn't what causes the thing we asked about.",
    why: [
      "Test a reason on a case where the effect is missing. In hydrogen, 2s and 2p have the same energy. The s state holds two electrons and the p states hold six, in hydrogen just as in lithium. So that can't be what splits them apart.",
      "What's new in lithium is the inner cloud. An electron that dives through it gets pulled harder. That's a real reason, because it acts on this one electron, and only when the inner cloud is there.",
    ],
    fix: "Say how the reason acts on this one electron. What pulls it harder, or what keeps it out?",
    always: "If it's just as true where nothing happens, it isn't the reason.",
  },
  {
    id: "whole-atom", habit: "names", name: "Looked at the whole atom",
    thinking: "You'd expect things that behave alike to be alike all the way through, in their weight and in how many parts they have. For most things in daily life, that works.",
    why: [
      "Argon and potassium weigh nearly the same, 40 and 39, and they're neighbors in the table. But one is a gas that doesn't react with anything, and the other is a metal that catches fire on water.",
      "Sodium weighs only 23 and has 8 fewer electrons than potassium, but it does the same thing on water. When two atoms meet, their outsides touch, and out there both have one loose s electron.",
    ],
    fix: "Write down how the electrons fill the shells, and look only at the last ones.",
    always: "Chemistry happens on the outside, so look at the last electrons.",
  },
  {
    id: "crowding", habit: "everyday", name: "Blamed it on crowding",
    thinking: "A full bus can't take anyone else, because there's no room and people push. Electrons push each other too, so it seems that pushing or a lack of room must be behind this.",
    why: [
      "The push is real, but the nucleus of gold pulls with 79 charges, and that's stronger. If the push were all there was, all 79 electrons would crowd into one small ball, and every heavier atom would be smaller than the last.",
      "And there's plenty of room, because an atom is mostly empty. Photons show that room isn't the point, since billions of them share one state in a laser beam. For electrons it's the state that's taken, not the space.",
    ],
    fix: "Ask which states are already taken, not how much room there is.",
    always: "States get taken, not space. Two electrons to a cloud.",
  },
];

/** Energies in units of 13.6 eV and distances in units of 0.053 nm, as in the lesson. */
const RY = 13.6, BOHR = 0.053, LIGHT_EV = 1240;
const LETTERS = ["s", "p", "d", "f", "g"] as const;
const name = (n: number, l: number): string => `${n}${LETTERS[l]}`;
const called = ([n, l]: readonly [number, number]): string => name(n, l);
/** "a p electron" but "an s electron" and "an f wave": the letters are spoken by their names. */
const letterWith = (l: number, what: string): string => `${LETTERS[l] === "s" || LETTERS[l] === "f" ? "an" : "a"} ${LETTERS[l]} ${what}`;
const listed = (all: readonly string[]): string => (all.length < 2 ? all.join("") : `${all.slice(0, -1).join(", ")} and ${all[all.length - 1]}`);

/** "twice", "3 times". */
const times = (n: number): string => (n === 2 ? "twice" : `${num(n)} times`);

type Wrong = Made["wrong"][number];
const miss = (value: number, mistake: string, why: string, ...work: string[]): Wrong => ({ value, mistake, why, ...(work.length && { work }) });
const unitOf = (unit: string) => (unit === "" || unit === "%" || unit === "°" ? unit : ` ${unit}`);
/** The same problem, sometimes with a number to type and sometimes with choices. */
function either(r: Random, unit: string, hint: string, made: Omit<Made, "typed">, typed = 0.6): Made {
  if (r.chance(typed)) return { ...made, typed: { unit, hint } };
  const text = (value: number | string) => `${num(value as number)}${value === 1 ? unitOf(unit).replace(/s$/, "") : unitOf(unit)}`;
  return { ...made, right: { ...made.right, text: text(made.right.value) }, wrong: made.wrong.map((w) => ({ ...w, text: text(w.value) })) };
}
/** A choice between texts whose right answer a calculation can find again. */
const says = (text: string, why: string) => ({ text, value: text, why });

/** What the pencil of the lesson draws: u, distance times wave, step by step outward from the nucleus. */
interface Drawn { zeros: number[]; peaks: number[]; end: number }
/**
 * Follows the rule "bending of u = −(e + 2z/r − l(l + 1)/r²) u" in small steps.
 * It knows no 1/n², no recipe and no formula for a cloud, so it can test them all.
 */
function drawn(e: number, l = 0, z = 1, far = 60, each?: (r: number, u: number) => void): Drawn {
  let r = 1e-3 / z, u = r ** (l + 1) * (1 - (z * r) / (l + 1)), v = (l + 1) * r ** l - (z * (l + 2) * r ** (l + 1)) / (l + 1);
  const bend = (x: number, y: number) => -(e + (2 * z) / x - (l * (l + 1)) / (x * x)) * y, zeros: number[] = [], peaks: number[] = [];
  while (r < far) {
    const h = (0.03 * Math.sqrt(r * z)) / z + 1e-4, a = bend(r, u), b = bend(r + h / 2, u + (h / 2) * v), c = bend(r + h / 2, u + (h / 2) * v + ((h * h) / 4) * a), d = bend(r + h, u + h * v + ((h * h) / 2) * b);
    const next = u + h * v + ((h * h) / 6) * (a + b + c), slope = v + (h / 6) * (a + 2 * b + 2 * c + d);
    if (next * u < 0) zeros.push(r + (h * u) / (u - next));
    if (slope * v < 0) peaks.push(r + (h * v) / (v - slope));
    r += h; u = next; v = slope;
    each?.(r, u);
  }
  return { zeros, peaks, end: u };
}
/** How high the drawn curve is at one distance, between two of its small steps. */
function heightAt(e: number, l: number, z: number, at: number): number {
  let before: [number, number] = [0, 0], found = 0;
  drawn(e, l, z, at + 0.2, (r, u) => { if (before[0] < at && r >= at) found = before[1] + ((u - before[1]) * (at - before[0])) / (r - before[0]); before = [r, u]; });
  return found;
}
const known = new Map<string, number>();
/** The energy of a state, found by trying: too low and the curve runs off, too high and it crosses once more. */
function levelOf(n: number, l = 0, z = 1): number {
  const key = `${n} ${l} ${z}`, before = known.get(key);
  if (before !== undefined) return before;
  let low = -1.5 * z * z, high = -1e-4;
  for (let i = 0; i < 50; i++) { const middle = (low + high) / 2; if (drawn(middle, l, z, (2 * n * n + 12 * n) / z).zeros.length > n - l - 1) high = middle; else low = middle; }
  known.set(key, (low + high) / 2);
  return (low + high) / 2;
}
/** The chance for each distance, u² with everything together 1, by adding thin shells. */
const within = (n: number, l: number, inside: number, z = 1): number => {
  const e = -((z / n) ** 2), far = (2 * n * n + 9 * n) / z;
  let sum = 0, part = 0, last = 0, before = 0;
  drawn(e, l, z, far, (r, u) => { const piece = ((u * u + before) / 2) * (r - last); sum += piece; part += piece * Math.min(1, Math.max(0, (inside - last) / (r - last))); last = r; before = u * u; });
  return part / sum;
};
/**
 * Turns a thing with angular momentum l by many tiny tilts and gives its amplitude for m = 0 along the new axis.
 * That is the amplitude to find the electron in that direction. No formula for a shape is used.
 */
function toward(l: number, m: number, degrees: number): number {
  const twice = 2 * l, steps = 40 + 4 * twice, small = (degrees * Math.PI) / 180 / steps, link = (k: number) => Math.sqrt(k * (twice - k + 1)) / 2;
  const change = (a: number[]) => a.map((_, k) => (k > 0 ? -link(k) * a[k - 1] : 0) + (k < twice ? link(k + 1) * a[k + 1] : 0));
  let a: number[] = Array.from({ length: twice + 1 }, (_, k) => (k === l - m ? 1 : 0));
  const plusBy = (b: number[], by: number) => a.map((x, k) => x + b[k] * by);
  for (let i = 0; i < steps; i++) {
    const one = change(a), two = change(plusBy(one, small / 2)), three = change(plusBy(two, small / 2)), four = change(plusBy(three, small));
    a = a.map((x, k) => x + (small / 6) * (one[k] + 2 * two[k] + 2 * three[k] + four[k]));
  }
  return a[l];
}

/** Atoms and ions with one electron only: what they are called and the charge of the nucleus. */
const ONE_ELECTRON = [["a helium atom that has lost one of its two electrons", 2], ["a lithium atom that has lost two of its three electrons", 3], ["a beryllium atom that has lost three of its four electrons", 4], ["a carbon atom that has lost five of its six electrons", 6]] as const;
/** What color a wavelength in nm has for the eye. */
const color = (nm: number): string => (nm < 400 ? "ultraviolet, which your eye can't see" : nm < 450 ? "violet" : nm < 500 ? "blue or blue-green" : nm < 570 ? "green" : nm < 600 ? "yellow" : nm <= 700 ? "red" : "infrared, which your eye can't see");

const levelsAndLight: Idea = {
  id: "levels-and-light", name: "Levels and the light they give",
  spot: "An electron jumps from one level to another, or gets torn out of the atom. You're asked for an energy, a wavelength or the number of a level.",
  teach: [
    "Think of a deep well with ledges in its wall. The top edge is zero, and up there the electron is free. The first ledge is 13.6 eV down, the second only 3.4 and the third 1.5. The higher you go, the closer together the ledges are, because level n is 13.6 ÷ n² below the edge.",
    "When something falls from one ledge to another, only the difference is released. From the second ledge to the first, that's 13.6 − 3.4 = 10.2 eV, and all of it leaves as one photon.",
    "Now the wavelength. More energy means a higher frequency, and so a shorter wave. If you measure in eV and nm, energy times wavelength is always 1240. So you divide: 1240 ÷ 10.2 = 122 nm.",
    "Going up works the same way. A photon is absorbed only if it brings exactly the difference to another ledge. If it brings more than enough to reach the edge, the electron flies off with what's left.",
    "A nucleus with more charge makes the well deeper, by the square of the charge. For one electron around a charge of 2, every ledge is four times as deep.",
  ],
  see: {
    demo: { plot: "hydrogen" },
    guess: "Go from n = 1 to 2 and then to 3, and read the energy each time. The first step goes from −13.6 eV up to −3.4. How far up will the next one go: another 10 eV or so, a quarter of that, or even less? Pick a number first.",
    saw: "Level 3 is at −1.51 eV, so the second step is only 1.9 eV, less than a fifth of the first. That's the red light of hydrogen. The cloud grows at the same time: its outermost hill is at 1, then near 5, then near 13.",
  },
  plan: [
    "Work out both levels. Each is 13.6 ÷ n² below zero, times the square of the charge if it isn't hydrogen.",
    "Take the difference. If the electron is set free, the upper end is zero.",
    "If you need a wavelength, divide 1240 by the energy in eV.",
    "Check the size. In hydrogen, drops to level 1 are ultraviolet, a few drops to level 2 are visible, and drops to level 3 or higher are infrared.",
  ],
  say: {
    ask: "Why does glowing hydrogen show only four colored lines, when its electron has infinitely many levels?",
    points: ["Each line is a jump between two levels", "Drops to level 1 give off so much energy that the light is ultraviolet", "Drops to level 3 or higher give off so little that it's infrared", "You can only see drops to level 2, and from level 7 on they're past violet"],
    model: "Each line is a drop from one level to a lower one. There are far more than four, but my eyes miss most of them. A drop to level 1 gives off at least 10.2 eV, which is ultraviolet. A drop to level 3 or higher gives off at most 1.5 eV, which is infrared. Only the drops to level 2 are in between. The ones from 3, 4, 5 and 6 are red, blue-green and two violets, and from 7 on they're just past the violet end of what I can see.",
  },
  step: "Work one through: the light",
  before: { lesson: "wave-function", what: "Schrödinger's equation, and why a trapped electron has levels" },
  make: (r, level): Made | null => {
    const E = (n: number, z = 1) => (RY * z * z) / (n * n), low = r.int(1, 4), high = r.int(low + 1, 7), from = E(high), to = E(low), gap = to - from;
    const down = r.pick(["An electron in a hydrogen atom drops", "In a glowing cloud of hydrogen out in space, an electron drops", "In a glowing tube of hydrogen, an electron drops"]);
    if (level === 1) {
      if (r.chance(0.3)) {
        const n = r.int(2, 8), [story, end] = r.pick([["A hydrogen atom is in level", "How much energy does it take to tear its electron out?"], ["In a hot star, the electron of a hydrogen atom is in level", "What's the least energy a photon needs to set it free?"], ["The electron of a hydrogen atom has been lifted to level", "How far below zero is this level?"]] as const);
        return either(r, "eV", "Level n is 13.6 ÷ n² below zero.", {
          question: `${story} ${n}. ${end}`,
          right: { value: E(n), why: `Level ${n} is 13.6 / ${n * n} = ${num(E(n))} eV below zero, and at zero the electron is free.` },
          wrong: [
            miss(RY / n, "evenly", "You divided by n. The levels go with n².", `13.6 / ${n} = ${num(RY / n)}`),
            miss(RY - E(n), "counted-part", `That's how far it is from level 1 up to level ${n}. We want what's left from there up to zero.`, `13.6 − ${num(E(n))} = ${num(RY - E(n))}`),
            miss(RY, "counted-part", `That's level 1. Level ${n} is much closer to zero.`),
            miss(E(n - 1), "off-by-one", `That's level ${n - 1}. The lowest level counts as 1.`, `13.6 / ${(n - 1) ** 2} = ${num(E(n - 1))}`),
          ].filter((w, i) => i < 3 || n > 2),
          solution: [`Level n is at −13.6 ÷ n² eV. For n = ${n}, n² is ${n * n}.`, `13.6 / ${n * n} = ${num(E(n))}, so the level is ${num(E(n))} eV below zero.`, "At zero the electron is just barely free, so that's the energy it takes."],
          sense: "An electron in a higher level is held more loosely. In level 1 it would be 13.6 eV.",
          proof: () => -RY * levelOf(n),
        });
      }
      const up = r.chance(0.3), [a, b] = [E(low), E(high)];
      return either(r, "eV", "Work out both levels, each 13.6 ÷ n² below zero. Then take the difference.", {
        question: up ? `The electron of a hydrogen atom is in level ${low} and absorbs a photon that lifts it to level ${high}. How much energy did the photon have?` : `${down} from level ${high} to level ${low}. How much energy does the photon carry away?`,
        right: { value: gap, why: `The levels are ${num(a)} and ${num(b)} eV below zero, so the difference is ${num(gap)} eV.` },
        wrong: [
          miss(RY / low - RY / high, "evenly", "You divided by n. The levels go with n².", `13.6 / ${low} − 13.6 / ${high} = ${num(RY / low - RY / high)}`),
          miss(a, "counted-part", `That's only level ${low}. The electron ${up ? "doesn't go all the way up to zero, only to" : "didn't start at zero, but at"} level ${high}.`, `13.6 / ${low * low} = ${num(a)}`),
          miss(b, "counted-part", `That's only level ${high}. A jump has two ends.`, `13.6 / ${high * high} = ${num(b)}`),
          miss(E(high - low), "off-by-one", `You put the difference ${high} − ${low} = ${high - low} into the formula. You have to subtract the energies, not the level numbers.`, `13.6 / ${(high - low) ** 2} = ${num(E(high - low))}`),
        ],
        solution: [`Level ${low} is 13.6 / ${low * low} = ${num(a)} eV below zero.`, `Level ${high} is 13.6 / ${high * high} = ${num(b)} eV below zero.`, `The photon ${up ? "has to bring" : "carries away"} the difference: 13.6 × (1/${low * low} − 1/${high * high}) = ${num(gap)} eV.`],
        sense: low === 1 ? "Any jump between level 1 and another level is at least 10.2 eV, because the one to level 2 is the smallest." : "It has to be less than the full climb from the lower level up to zero.",
        proof: () => RY * (levelOf(high) - levelOf(low)),
      });
    }
    if (level === 2) {
      if (r.chance(0.35)) {
        const n = r.int(1, 5), most = E(n), photon = round(most * r.pick([1.1, 1.2, 1.5, 2, 2.5, 3, 4]) + r.pick([0.1, 0.2, 0.3]), 2), left = photon - most, lone = r.pick(["A flash of light", "The light of a hot star", "A laser"]);
        if (left < 0.1) return null;
        return either(r, "eV", "First the electron has to get up to zero. What's left is its energy of motion.", {
          question: `${lone} hits a hydrogen atom with its electron in level ${n}. The electron absorbs a photon of ${num(photon)} eV and flies off. How much energy of motion does it have once it's far from the nucleus?`,
          right: { value: left, why: `It takes ${num(most, 4)} eV to get from level ${n} up to zero, so ${num(photon)} − ${num(most, 4)} = ${num(left, 4)} eV is left.` },
          wrong: [
            miss(photon, "counted-part", `Some of the ${num(photon)} eV goes into tearing the electron out.`, "The whole photon"),
            miss(photon - RY / n, "evenly", "You divided by n. The levels go with n².", `${num(photon)} − 13.6 / ${n} = ${num(photon - RY / n, 4)}`),
            miss(Math.abs(photon - RY), "counted-part", `You subtracted 13.6 eV. That's for level 1, but this electron is in level ${n}.`, `${num(photon)} − 13.6 = ${num(photon - RY, 4)}`),
            miss(most, "stopped-early", "That's what it takes to set the electron free. How much of the photon is left after that?", `13.6 / ${n * n} = ${num(most, 4)}`),
          ].filter((w) => (w.value as number) > 0.02 && (n > 1 || w.mistake !== "evenly")),
          solution: [`Level ${n} is 13.6 / ${n * n} = ${num(most, 4)} eV below zero.`, `The photon brings ${num(photon)} eV, which is more than that, so the electron gets free.`, `What's left is its energy of motion: ${num(photon)} − ${num(most, 4)} = ${num(left, 4)} eV.`],
          sense: "Above zero every energy is allowed. So once a photon brings enough, its energy doesn't have to be an exact amount.",
          proof: () => photon + RY * levelOf(n),
        });
      }
      const nm = LIGHT_EV / gap, up = r.chance(0.25);
      return either(r, "nm", "First get the photon's energy from the two levels. Then divide 1240 by it.", {
        question: up ? `${low === 1 ? "Cold hydrogen has its electrons in level 1." : `In the hot gas of a star, some hydrogen atoms are in level ${low}.`} Light of one particular wavelength gets absorbed and lifts those electrons to level ${high}. What wavelength is it? (Light of 1 eV has 1240 nm.)` : `${down} from level ${high} to level ${low}. What is the wavelength of the light? (Light of 1 eV has 1240 nm.)`,
        right: { value: nm, why: `13.6 × (1/${low * low} − 1/${high * high}) = ${num(gap, 4)} eV, and 1240 / ${num(gap, 4)} = ${num(nm, 4)} nm.` },
        wrong: [
          miss(LIGHT_EV * gap, "upside-down", "You multiplied. More energy means a shorter wave, so divide 1240 by the energy.", `1240 × ${num(gap, 4)} = ${num(LIGHT_EV * gap, 4)}`),
          miss(LIGHT_EV / E(low), "counted-part", `You used only level ${low}. The photon has the difference between the two levels.`, `1240 / ${num(E(low), 4)} = ${num(LIGHT_EV / E(low), 4)}`),
          miss(LIGHT_EV / (RY / low - RY / high), "evenly", "You divided 13.6 by n. The levels go with n².", `13.6 / ${low} − 13.6 / ${high} = ${num(RY / low - RY / high)} eV`),
          miss(LIGHT_EV / E(high), "counted-part", `You used only level ${high}. The photon has the difference between the two levels.`, `1240 / ${num(E(high), 4)} = ${num(LIGHT_EV / E(high), 4)}`),
        ],
        solution: [`The two levels are 13.6 / ${low * low} = ${num(E(low), 4)} and 13.6 / ${high * high} = ${num(E(high), 4)} eV below zero.`, `The photon has the difference, ${num(gap, 4)} eV.`, `Energy times wavelength is 1240, so the wavelength is 1240 / ${num(gap, 4)} = ${num(nm, 4)} nm.`],
        sense: `This light is ${color(nm)}.`,
        proof: () => solve((w) => LIGHT_EV / w - RY * (levelOf(high) - levelOf(low)), 50, 40000),
      });
    }
    const which = r.int(0, 4);
    if (which === 0) {
      const nm = LIGHT_EV / gap, e = LIGHT_EV / nm;
      return either(r, "", "Turn the wavelength into an energy first. That's how far the upper level is above the lower one.", {
        question: `In the light from ${r.pick(["a distant cloud of hydrogen", "a hydrogen lamp", "a star"])} there's a line at ${num(nm, 4)} nm. You know it comes from electrons that drop to level ${low}. What level do they start from? (Light of 1 eV has 1240 nm.)`,
        right: { value: high, why: `1240 / ${num(nm, 4)} = ${num(e, 5)} eV. Level ${low} is ${num(E(low), 4)} eV below zero, so the upper one is ${num(E(low), 4)} − ${num(e, 5)} = ${num(E(high), 4)} eV below, and 13.6 / ${num(E(high), 4)} is ${high}².` },
        wrong: [
          miss(high * high, "evenly", "That's n². You still have to take the square root.", `13.6 / ${num(E(high), 4)} = ${high * high}`),
          miss(high - low, "off-by-one", `That's how many levels it drops. It ends on ${low}, so it started at ${high}.`, `${high} − ${low} = ${high - low}`),
          miss(round(Math.sqrt(RY / e), 3), "counted-part", `You used the photon's energy as the depth of the upper level. It's the difference between the two levels.`, `√(13.6 / ${num(e, 5)}) = ${num(Math.sqrt(RY / e), 4)}`),
          miss(high + 1, "off-by-one", `From level ${high + 1} the photon would have ${num(E(low) - E(high + 1))} eV.`),
        ],
        solution: [`The photon has 1240 / ${num(nm, 4)} = ${num(e, 5)} eV.`, `It ends on level ${low}, ${num(E(low), 4)} eV below zero.`, `So it started ${num(E(low), 4)} − ${num(e, 5)} = ${num(E(high), 4)} eV below zero.`, `13.6 / n² = ${num(E(high), 4)} gives n² = ${high * high}, so n = ${high}.`],
        sense: "It has to come out as a whole number. If it doesn't, the drop ends on some other level or the light comes from some other atom.",
        proof: () => { for (let n = low + 1; n < 12; n++) if (Math.abs(RY * (levelOf(n) - levelOf(low)) - e) < 0.002) return n; return -1; },
      });
    }
    if (which === 1) {
      const [ion, z] = r.pick(ONE_ELECTRON), ion_ = capital(ion), deep = gap * z * z, nm = LIGHT_EV / deep;
      return either(r, "nm", "With one electron and a larger charge, every level is deeper by the square of the charge.", {
        question: `${ion_} has a single electron left, which drops from level ${high} to level ${low}. What is the wavelength of the light? (Light of 1 eV has 1240 nm. The nucleus has the charge ${z}.)`,
        right: { value: nm, why: `Every level is ${z}² = ${z * z} times as deep as in hydrogen, so the photon has ${z * z} × ${num(gap, 4)} = ${num(deep, 4)} eV, and 1240 / ${num(deep, 4)} = ${num(nm, 4)} nm.` },
        wrong: [
          miss(LIGHT_EV / (gap * z), "evenly", `You made the levels ${z} times as deep. But more charge pulls harder and also brings the cloud closer in, so it counts twice: ${z} × ${z}.`, `${z} × ${num(gap, 4)} = ${num(z * gap, 4)} eV`),
          miss(LIGHT_EV / gap, "counted-part", `That's the light from hydrogen. You left out the charge of ${z}.`, `1240 / ${num(gap, 4)} = ${num(LIGHT_EV / gap, 4)}`),
          miss((LIGHT_EV / gap) * z * z, "upside-down", "A deeper well gives more energy, and that means a shorter wave, not a longer one.", `${num(LIGHT_EV / gap, 4)} × ${z * z} = ${num((LIGHT_EV / gap) * z * z, 4)}`),
        ],
        solution: [`In hydrogen, this drop gives off 13.6 × (1/${low * low} − 1/${high * high}) = ${num(gap, 4)} eV.`, `Here the nucleus pulls ${times(z)} as hard and the cloud is ${z} times smaller, so every energy is ${z} × ${z} = ${z * z} times as large.`, `The photon has ${num(deep, 4)} eV.`, `1240 / ${num(deep, 4)} = ${num(nm, 4)} nm.`],
        sense: `This light is ${color(nm)}. In hydrogen, the same drop gives ${num(LIGHT_EV / gap, 4)} nm.`,
        proof: () => LIGHT_EV / (RY * (levelOf(high, 0, z) - levelOf(low, 0, z))),
      });
    }
    if (which === 2) {
      const X = r.pick([10.3, 10.5, 11, 11.5, 11.9, 12.2, 12.3, 12.5, 12.6, 12.8, 12.9, 13, 13.1, 13.15, 13.2]), top = Math.floor(Math.sqrt(RY / (RY - X))), lines = (top * (top - 1)) / 2, ask = top > 2 && r.chance(0.6);
      const need = (k: number) => RY - E(k);
      return either(r, ask ? "lines" : "", ask ? "First find the highest level. Then count every drop, including the ones that stop on the way." : "How much energy does it take to go from level 1 to 2, to 3, to 4? Which of those can the beam afford?", {
        question: `In a thin, cold gas of separate hydrogen atoms, every electron is in level 1. You shoot a beam of electrons with ${num(X)} eV each through it, and each one can hand over any part of its energy. ${ask ? "How many different lines can the gas give off?" : "What's the highest level it can lift an electron of the gas to?"}`,
        right: { value: ask ? lines : top, why: ask ? `Level ${top} needs ${num(need(top))} eV and level ${top + 1} needs ${num(need(top + 1), 4)}. So level ${top} is the highest, and ${top} levels have ${lines} different drops between them.` : `Level ${top} takes 13.6 − ${num(E(top))} = ${num(need(top))} eV, and level ${top + 1} would take ${num(need(top + 1), 4)}. So ${top} is the highest.` },
        wrong: ask ? [
          miss(top - 1, "counted-part", `You counted only the drops from level ${top}. The electron can also stop on the way and drop again from there.`, `From ${top} to ${listed(Array.from({ length: top - 1 }, (_, i) => String(i + 1)))}`),
          miss((top * (top + 1)) / 2, "off-by-one", `You went one level too far. Level ${top + 1} would take ${num(need(top + 1), 4)} eV.`),
          miss(top, "off-by-one", "That's the number of levels. The lines are the drops between them."),
        ] : [
          miss(top + 1, "off-by-one", `Level ${top + 1} takes ${num(need(top + 1), 4)} eV, which is more than the beam has.`, `13.6 − 13.6 / ${(top + 1) ** 2} = ${num(need(top + 1), 4)}`),
          miss(Math.floor(RY / (RY - X)), "evenly", "You divided by n. The levels go with n², so they bunch up toward zero much sooner.", `13.6 / (13.6 − ${num(X)}) = ${num(RY / (RY - X))}`),
          miss(top - 1, "off-by-one", `The beam can reach level ${top} too. It takes ${num(need(top))} eV.`),
        ],
        solution: [`Going from level 1 to level n takes 13.6 − 13.6/n². For ${top > 2 ? `${top - 1}, ` : ""}${top} and ${top + 1} that is ${top > 2 ? `${num(need(top - 1))}, ` : ""}${num(need(top))} and ${num(need(top + 1), 4)} eV.`, `With ${num(X)} eV, the beam can reach level ${top} but not level ${top + 1}.`, ask ? `From there the electron falls, in one drop or in several. Each pair of levels gives one line: ${Array.from({ length: top - 1 }, (_, i) => top - 1 - i).join(" + ")} = ${lines}, for the drops from level ${top}, from level ${top - 1} and so on.` : `So the highest level is ${top}.`],
        sense: "In 1914 James Franck and Gustav Hertz sent electrons through mercury vapor this way. It was early proof that atoms take in energy only in steps.",
        proof: () => { let k = 1; while (RY * (levelOf(k + 1) - levelOf(1)) <= X) k++; let count = 0; for (let a = 1; a <= k; a++) for (let b = a + 1; b <= k; b++) count++; return ask ? count : k; },
      });
    }
    const nm = LIGHT_EV / gap;
    if (which === 3) {
      // Positronium: both partners have the mass of an electron, so both move alike.
      return either(r, "nm", "One moving electron has the energy of motion p²/2m. Here two equal partners move, each with the same momentum.", {
        question: `In positronium, an electron is bound to a positron, which has the same mass as an electron but a plus charge. In hydrogen, the drop from level ${high} to level ${low} gives light of ${num(nm, 4)} nm. What's the wavelength for the same drop in positronium?`,
        right: { value: 2 * nm, why: `Both partners move, so there's twice the energy of motion for the same momentum, as if the electron had half its mass. That halves every energy and makes every wave twice as long: ${num(2 * nm, 4)} nm.` },
        wrong: [
          miss(nm, "counted-part", "A proton hardly moves, but a positron is as light as an electron, so its motion counts just as much.", "Same charge, same light"),
          miss(nm / 2, "upside-down", "With half the mass, the levels are only half as deep. Less energy means a longer wave.", `${num(nm, 4)} / 2 = ${num(nm / 2)}`),
          miss(4 * nm, "evenly", "It's the charge that gets squared. The energies are proportional to the mass itself.", `${num(nm, 4)} × 4 = ${num(4 * nm)}`),
        ],
        solution: ["An electron and a positron pull on each other just like an electron and a proton, so at the same distance the electric energy is the same.", "They always have equal and opposite momentum p. Each has the energy of motion p²/2m, which makes p²/m together. A single electron with half the mass would have the same.", "The energies of the levels are proportional to the mass, so all of them are halved. The lowest one is at −6.8 eV.", `Half the energy means twice the wavelength: 2 × ${num(nm, 4)} = ${num(2 * nm, 4)} nm.`],
        sense: "The cloud is also twice as wide as in hydrogen. Positronium is big and loosely bound.",
        // The size at which the total energy is lowest, with the motion of one partner or of both.
        proof: () => { const depth = (movers: number) => { let best = 0; for (let a = 0.2; a < 8; a += 0.001) best = Math.min(best, movers / (a * a) - 2 / a); return -best; }; return (nm * depth(1)) / depth(2); },
      });
    }
    const [heavy, mass, story] = r.pick([["heavy hydrogen, with a neutron next to its proton", 2, "twice"], ["tritium, with two neutrons next to its proton", 3, "three times"]] as const), shift = (nm / 1836) * (1 - 1 / mass), way = r.pick(["shorter", "apart"] as const);
    if (nm > 5000) return null;
    return either(r, "nm", "Each nucleus sways a little, and that stretches the wave: by one part in 1836 for a proton, and by less for a heavier nucleus. How different are the two shifts?", {
      question: `When the electron of hydrogen drops from level ${high} to level ${low}, the line is at ${num(nm, 4)} nm. In ${heavy}, the nucleus is ${story} as heavy. ${way === "shorter" ? "How many nanometers shorter is the wavelength of its line?" : "How many nanometers apart are the two lines?"} (A proton is 1836 times as heavy as an electron.)`,
      right: { value: shift, why: `The swaying makes the wave longer by one part in 1836 for hydrogen, and by one part in ${num(1836 * mass)} here. ${num(nm / 1836, 4)} − ${num(nm / 1836 / mass, 4)} = ${num(shift, 4)} nm.` },
      wrong: [
        miss(nm / 1836, "counted-part", "That's how much the swaying proton shifts the line of ordinary hydrogen. The heavier nucleus sways too, just less.", `${num(nm, 4)} / 1836 = ${num(nm / 1836, 4)}`),
        miss(nm / 1836 / mass, "counted-part", "That's only the shift from the heavy nucleus. The line of ordinary hydrogen is shifted too, and by more.", `${num(nm, 4)} / ${num(1836 * mass)} = ${num(nm / 1836 / mass, 4)}`),
      ],
      solution: ["The nucleus has the same momentum as the electron, so its energy of motion is smaller by the ratio of the masses.", `In hydrogen, that raises all the levels by one part in 1836 and makes all the waves longer by the same fraction: ${num(nm, 4)} / 1836 = ${num(nm / 1836, 4)} nm.`, `The heavier nucleus sways ${mass === 2 ? "half" : "a third"} as much, so there the shift is ${num(nm / 1836 / mass, 4)} nm.`, `The difference is ${num(nm / 1836, 4)} − ${num(nm / 1836 / mass, 4)} = ${num(shift, 4)} nm.`],
      sense: "A good spectrometer can see a shift that small. That's how heavy hydrogen was discovered in 1931.",
      proof: () => { const factor = (m: number) => m / (1 + m), wave = (m: number) => LIGHT_EV / (RY * (1 / (low * low) - 1 / (high * high)) * factor(m)); return wave(1836) - wave(1836 * mass); },
    });
  },
};

/** 9 becomes "1/9", and 1 stays "1". */
const over = (n: number): string => (n === 1 ? "1" : `1/${n}`);

const waveThatStays: Idea = {
  id: "wave-that-stays", name: "The wave has to stay near the atom",
  spot: "You try an energy and draw the curve outward, step by step. Or you work out the numbers in front of the powers of r one after another and ask where the list stops.",
  teach: [
    "Roll a marble up a smooth hill so that it comes to rest right on top. A little too fast and it rolls over, a little too slow and it rolls back. The wave of the atom is just as touchy. With a little too much energy it runs off to one side far out, and with a little too little it runs off to the other.",
    "The equation tells you how the curve bends. At each distance, E + 2/r is what's left for motion, in units of 13.6 eV. Where that's positive, the curve bends back toward the axis and swings. Farther out it's negative, and there the curve bends away from the axis.",
    "With a pencil you can find all the good energies at once. Write u as a decaying exponential e^(−α r) times a sum of powers. Each number in the sum follows from the one before it: next a = a × 2(α k − 1)/(k (k + 1)). If the list never ends, the sum grows faster than the exponential decays.",
    "So the list has to stop, and it stops only if α k is exactly 1 for some k. That means α = 1/n, and the energy −α² is −1/n². Take α = ¼. You get numbers for k = 1, 2, 3 and 4, and the next one is zero. That's level 4.",
  ],
  see: {
    demo: { plot: "fitwave" },
    guess: "Try −14 eV, and then −13 eV. Both have to fail, since −13.6 is between them. Will the two curves run off to the same side? Decide first. Then do the same with −3.6 and −3.2 eV.",
    saw: "At −14 eV the curve runs off upward and never comes back to the axis. At −13 eV it crosses the axis once and runs off downward. So somewhere in between it does neither, and that's the level. Around −3.4 eV the same thing happens with one more crossing: first it runs off downward, then upward.",
  },
  plan: [
    "Count energies in units of 13.6 eV and distances in units of 0.053 nm. Then E = −1/n² and α = 1/n.",
    "For the curvature at some place, work out E + 2/r there, multiply by the height and flip the sign.",
    "For the list, start with 1 and use next a = a × 2(α k − 1)/(k (k + 1)) until α k is 1.",
    "For an energy between two levels, count the levels below it. That's how many times the curve crosses the axis before it runs off.",
  ],
  say: {
    ask: "The equation gives a curve for every energy. Why does hydrogen have only certain levels?",
    points: ["Far out, the curve is a mixture of a decaying part and a growing part", "With the growing part, the electron would almost certainly be infinitely far away", "The growing part is missing only at special energies", "At those energies the list of numbers stops, and that gives 1/n²"],
    model: "Having a curve isn't enough. It also has to describe an electron that belongs to the atom, so it has to die away far out. At almost every energy a bit of a growing curve is mixed in, and in the end that bit wins. Only at −13.6 eV, −3.4 eV and so on is it completely missing. With a pencil you see that as a list of numbers that has to stop, and it stops only for the energies −13.6 eV ÷ n². It's like a string held at both ends, which can only play certain notes no matter how you pluck it.",
  },
  step: "The list must stop",
  before: { lesson: "wave-function", what: "how to draw a trapped wave from its curvature, and why only some energies fit" },
  make: (r, level): Made | null => {
    const n = r.int(1, 6), E = -1 / (n * n), deep = `−${over(n * n)}`, inFull = n === 1 ? "−1" : `${deep} = ${num(E, 4)}`;
    if (level === 1) {
      const which = r.int(0, 3);
      if (which === 0) {
        const far = r.pick([0.5, 1, 2, 2.5, 4, 5, 8, 10, 16, 20, 25, 40, 50]), v = E + 2 / far;
        if (v < 0.01 || far > 2 * n * n) return null;
        return either(r, "units", "Subtract the electric energy from the total: E − (−2/r) = E + 2/r.", {
          question: `An electron is in level ${n} of hydrogen, so E = ${deep} in units of 13.6 eV. How much energy of motion does that leave at the distance r = ${num(far)}, in the same units?`,
          right: { value: v, why: `The electric energy there is −2 / ${num(far)} = ${num(-2 / far, 4)}. What's left for motion is ${num(E, 4)} + ${num(2 / far, 4)} = ${num(v, 4)}.` },
          wrong: [
            miss(2 / far, "counted-part", `That would be right if E were zero. But the total is ${deep}, so there's less left for motion.`, `2 / ${num(far)} = ${num(2 / far, 4)}`),
            miss(2 / far + 1 / (n * n), "upside-down", `The total E is below zero, so you have to subtract ${over(n * n)}, not add it.`, `${num(2 / far, 4)} + ${num(1 / (n * n), 4)} = ${num(2 / far + 1 / (n * n), 4)}`),
            miss(2 / far - 1 / n, "evenly", "You used 1/n for the level. It's 1/n².", `${num(2 / far, 4)} − ${num(1 / n, 4)} = ${num(2 / far - 1 / n, 4)}`),
            miss(E + 1 / far, "counted-part", "The electric energy is −2/r in these units, not −1/r. At a distance of 1 it's −27.2 eV.", `${num(E, 4)} + ${num(1 / far, 4)} = ${num(E + 1 / far, 4)}`),
          ].filter((w) => (w.value as number) > 0),
          solution: [`Total energy: E = ${inFull}.`, `Electric energy at r = ${num(far)}: −2 / ${num(far)} = ${num(-2 / far, 4)}.`, `What's left for motion is the total minus the electric part: ${num(E, 4)} + ${num(2 / far, 4)} = ${num(v, 4)} units, or ${num(v * RY)} eV.`],
          sense: "Closer in it would be more. Like a comet near the Sun, the electron has the most energy of motion close to the center.",
          // In electronvolts and nanometers, with e² = 1.44: the whole energy, less the electric energy.
          proof: () => (-RY / (n * n) + 1.44 / (far * 0.05292)) / RY,
        });
      }
      if (which === 1) {
        const nm = r.chance(0.4), v = 2 * n * n * (nm ? BOHR : 1);
        return either(r, nm ? "nm" : "units", "Where is the electric energy exactly equal to the total energy? Set 2/r = 1/n².", {
          question: `In level ${n} of hydrogen, how far from the nucleus does the energy of motion E + 2/r become zero? Beyond that, the wave can only die away. ${nm ? "Give it in nanometers (one unit is 0.053 nm)." : "Give it in units of 0.053 nm."}`,
          right: { value: v, why: `E + 2/r = 0 means 2/r = ${over(n * n)}, so r = 2 × ${n * n} = ${2 * n * n}${nm ? `, which is ${num(v)} nm` : ""}.` },
          wrong: [
            miss(v / 2, "counted-part", `That's n². The electric energy is −2/r, so there's a 2 in it as well.`, `r = ${n * n}`),
            miss((v / n) * (n === 1 ? 4 : 1), "evenly", n === 1 ? "You squared the 2. Only n is squared." : "You used 1/n for the level. It's 1/n².", n === 1 ? "(2 × 1)² = 4" : `r = 2 × ${n} = ${2 * n}`),
            ...(nm ? [miss(2 * n * n, "stopped-early", "That's in units of 0.053 nm. The question asks for nanometers.", `r = ${2 * n * n}`)] : [miss(v * BOHR, "stopped-early", "That's in nanometers. The question asks for units of 0.053 nm.", `${2 * n * n} × 0.053 = ${num(v * BOHR)}`)]),
          ],
          solution: [`Level ${n} has E = ${deep} in units of 13.6 eV.`, `The energy of motion is zero where 2/r = ${over(n * n)}.`, `So r = 2 × ${n * n} = ${2 * n * n} units${nm ? `, or ${2 * n * n} × 0.053 = ${num(v)} nm` : ""}.`],
          sense: "A ball could never get farther out than this. The wave does, but it dies away quickly there.",
          // Where the drawn curve stops bending toward the line and begins to bend away from it.
          proof: () => { const p: [number, number][] = []; drawn(-1 / (n * n), 0, 1, 2.4 * n * n, (x, u) => p.push([x, u])); const bend = p.slice(1, -1).map(([x, u], i) => [x, ((p[i + 2][1] - u) / (p[i + 2][0] - x) - (u - p[i][1]) / (x - p[i][0])) * Math.sign(u)]), k = bend.findLastIndex(([, b]) => b < 0), [a, b] = [bend[k], bend[k + 1]]; return (a[0] + ((b[0] - a[0]) * a[1]) / (a[1] - b[1])) * (nm ? BOHR : 1); },
        });
      }
      if (which === 2) {
        const u = r.pick([0.12, 0.18, 0.25, 0.3, 0.4, 0.5, 0.6]), slope = r.pick([0.8, 0.7, 0.6, 0.5, 0.4, -0.2, -0.3, -0.5]), h = r.pick([0.05, 0.1, 0.2]), next = u + slope * h;
        if (Math.abs(slope * h) < 0.08 * u) return null;
        return either(r, "", "New height = old height + slope × step.", {
          question: `You draw u for hydrogen by hand. At one place the height is ${num(u)} and the slope is ${num(slope)}. Your next step is ${num(h)} long. What's the height after it?`,
          right: { value: next, why: `In one step the height changes by ${num(slope)} × ${num(h)} = ${num(slope * h)}, so it becomes ${num(u)} ${plus(slope * h)} = ${num(next)}.` },
          wrong: [
            miss(Math.abs(slope * h), "counted-part", `That's only the change. The curve was already at ${num(u)}.`, `${num(Math.abs(slope))} × ${num(h)} = ${num(Math.abs(slope * h))}`),
            miss(u + slope, "stopped-early", `You went a whole unit, but the step is only ${num(h)} long.`, `${num(u)} ${plus(slope)} = ${num(u + slope)}`),
            miss(u - slope * h, "upside-down", `The slope is ${slope > 0 ? "above" : "below"} zero, so the curve goes ${slope > 0 ? "up" : "down"}.`, `${num(u)} ${plus(-slope * h)} = ${num(u - slope * h)}`),
          ],
          solution: [`The slope tells you how much the height changes for each unit of distance: ${num(slope)}.`, `The step is ${num(h)} units, so the change is ${num(slope)} × ${num(h)} = ${num(slope * h)}.`, `New height: ${num(u)} ${plus(slope * h)} = ${num(next)}.`],
          sense: "In a small step the height changes only a little. The smaller the steps, the better the drawing.",
          proof: () => { let y = u; for (let i = 0; i < 100; i++) y += (slope * h) / 100; return y; },
        });
      }
      const m = r.int(2, 9), askE = r.chance(0.6);
      return either(r, askE ? "eV" : "", askE ? "E = −α² in units of 13.6 eV." : "Going from number k to the next one brings in the factor α k − 1. When is that zero?", {
        question: `A bound state of hydrogen dies away as e^(−α r) with α = ${over(m)}, where r is in units of 0.053 nm. ${askE ? "How many eV below zero is it?" : "Its list of numbers a₁, a₂, a₃ and so on has to stop. Which one is the last that isn't zero? Give its k."}`,
        right: { value: askE ? RY / (m * m) : m, why: askE ? `E = −α² = −1/${m * m} in units of 13.6 eV, and 13.6 / ${m * m} = ${num(RY / (m * m))} eV.` : `Each next number has the factor α k − 1. That's zero for k = ${m}, so number ${m} is the last one.` },
        wrong: askE ? [
          miss(RY / m, "evenly", "You used α itself, but the energy goes with α².", `13.6 / ${m} = ${num(RY / m)}`),
          miss(1 / (m * m), "stopped-early", "That's in units of 13.6 eV. The question asks for eV.", `(${over(m)})² = ${num(1 / (m * m))}`),
          miss(RY * m, "upside-down", "In higher levels the wave dies away more slowly, and the electron is held more loosely.", `13.6 × ${m}`),
        ] : [
          miss(m + 1, "off-by-one", `Number ${m + 1} is already zero, because you get it from number ${m} with the factor α × ${m} − 1 = 0.`),
          miss(m - 1, "off-by-one", `With k = ${m - 1} the factor is ${over(m)} × ${m - 1} − 1, which isn't zero. So there's one more number.`),
          miss(m * m, "evenly", "You squared it. The square belongs to the energy, not to where the list stops.", `${m} × ${m} = ${m * m}`),
        ],
        solution: askE ? ["Far out only the energy matters. There the curvature of u is −E u, and e^(−α r) fits if α² = −E.", `So E = −(${over(m)})² = −1/${m * m} units.`, `One unit is 13.6 eV: 13.6 / ${m * m} = ${num(RY / (m * m))} eV below zero.`] : ["The recipe is: next a = a × 2(α k − 1)/(k (k + 1)).", `With α = ${over(m)} the bracket is zero when k = ${m}.`, `So number ${m} is the last one, and all the others after it are zero.`],
        sense: `This is level ${m}, and its energy is −13.6 eV / ${m}².`,
        proof: () => { if (askE) return -RY * levelOf(m); let a = 1, k = 1; while (Math.abs(a) > 1e-12 && k < 50) { a = (a * 2 * (k / m - 1)) / (k * (k + 1)); k++; } return k - 1; },
      });
    }
    if (level === 2) {
      const which = r.int(0, 2);
      if (which === 0) {
        const m = r.int(2, 7), k = r.int(1, m - 1), a = r.pick([1, 1, 2, -1, 0.5, -0.5]), factor = (2 * (k / m - 1)) / (k * (k + 1)), v = a * factor;
        const sub = (x: number) => [..."₀₁₂₃₄₅₆₇₈₉"][x], by = a === 1 ? "" : ` × ${a < 0 ? `(${num(a)})` : num(a)}`;
        return either(r, "", "Put your numbers into next a = a × 2(α k − 1)/(k (k + 1)).", {
          question: `For level ${m} of hydrogen α = ${over(m)}. For its round cloud, the number a${sub(k)} is ${num(a)}. What is a${sub(k + 1)}?`,
          right: { value: v, why: `With k = ${k}: 2 × (${k}/${m} − 1) / (${k} × ${k + 1}) = ${num(factor)}${a === 1 ? "" : `. Times ${num(a)}, that's ${num(v)}`}.` },
          wrong: [
            miss(v / 2, "counted-part", "You left out the 2 in front of the bracket.", `(${k}/${m} − 1) / ${k * (k + 1)}${by} = ${num(v / 2)}`),
            miss(-v, "upside-down", `${k}/${m} − 1 is below zero. You flipped the bracket.`, `(1 − ${k}/${m}) × 2 / ${k * (k + 1)}${by} = ${num(-v)}`),
            miss(k + 1 < m ? (a * 2 * ((k + 1) / m - 1)) / ((k + 1) * (k + 2)) : (a * 2 * (k / m - 1)) / (k * k), "off-by-one", k + 1 < m ? `You put in k = ${k + 1}, which gives the number after the next one. Here you start from a${sub(k)}, so k = ${k}.` : `The bottom is k (k + 1), not k × k.`),
            miss((a * 2 * (k / m - 1)) / ((k + 1) * (k + 2)), "off-by-one", `The bottom is k (k + 1) = ${k * (k + 1)}. You went one too far.`, `(${k} + 1)(${k} + 2) = ${(k + 1) * (k + 2)}`),
          ],
          solution: [`The recipe: next a = a × 2(α k − 1)/(k (k + 1)). Here k = ${k} and α = ${over(m)}.`, `α k − 1 = ${k}/${m} − 1 = ${num(k / m - 1)}. Double it to get ${num(2 * (k / m - 1))}.`, `Divide by ${k} × ${k + 1} = ${k * (k + 1)}: ${num(factor)}.${a === 1 ? "" : ` Times ${num(a)}, that's ${num(v)}.`}`],
          sense: "The sign flips from one number to the next. That's how the sum can pass through zero and leave gaps in the cloud.",
          // Demand that the equation holds: bending of g − 2α slope + (2/r) g has nothing at the power k − 1.
          proof: () => solve((x) => (k + 1) * k * x - (2 / m) * k * a + 2 * a, -20, 20),
        });
      }
      if (which === 1) {
        const m = r.int(0, 4), low = m === 0 ? 1.6 : 1 / (m * m), high = 1 / ((m + 1) * (m + 1)), t = r.pick([0.3, 0.4, 0.5, 0.6, 0.7]), e = round(RY * (low + (high - low) * t), 2), ends = m % 2 ? "downward" : "upward", turn = m % 2 ? "upward" : "downward", times = (k: number) => (k === 0 ? "never crosses the axis" : k === 1 ? "crosses the axis once" : k === 2 ? "crosses the axis twice" : `crosses the axis ${k} times`);
        const text = (k: number, w: string) => `It ${times(k)} and then runs off ${w}`;
        return {
          question: `You try the energy −${num(e)} eV for a round wave in hydrogen and draw u outward from the nucleus, starting upward. What does the curve do?`,
          right: says(text(m, ends), m ? `There ${m === 1 ? "is one level" : `are ${m} levels`} below −${num(e)} eV, so there ${m === 1 ? "is one crossing" : `are ${m} crossings`}. ${m === 1 ? "After that" : "After the last one"} the curve is ${m % 2 ? "below" : "above"} the axis, and it runs off on that side.` : "This is below even the lowest level. There's too little energy of motion to bring the curve back to the axis, so it runs off on the side where it started."),
          wrong: [
            { ...says("It dies away to zero, as for every energy below zero", "It dies away only at −13.6 eV, −3.4 eV, −1.51 eV and so on. This isn't one of them, so some of the growing curve gets mixed in."), mistake: "any-energy" },
            { ...says(text(m + 1, turn), `You get the next crossing only when the energy is above the level at ${num(-RY * high)} eV.`), mistake: "off-by-one" },
            m ? { ...says(text(m - 1, turn), `Level ${m} at ${num(-RY * low)} eV is below this energy, and it brings in one more crossing.`), mistake: "off-by-one" } : { ...says("There's no curve at all for this energy", "The equation gives a curve for every energy. The only trouble is what it does far out."), mistake: "any-energy" },
          ],
          solution: [`The levels are at −13.6, −3.4, −1.51, −0.85, −0.544 and so on. −${num(e)} eV ${m ? `is between ${num(-RY * low)} and ${num(-RY * high)} eV` : "is below all of them"}.`, "It isn't a level, so the curve doesn't die away. It has to run off.", `Each level below the energy you try brings one crossing. Here there ${m === 0 ? "are none" : m === 1 ? "is one" : `are ${m}`}.`, `${m ? `The curve starts above the axis. After ${many(m, "crossing")} it is ${m % 2 ? "below" : "above"} it` : "So the curve stays above the axis"}, and that's where it runs off: ${ends}.`],
          sense: "If you slowly raise the energy past a level, the far end of the curve swings from one side to the other.",
          proof: () => { const d = drawn(-e / RY, 0, 1, 60); return text(d.zeros.length, d.end > 0 ? "upward" : "downward"); },
        };
      }
      const far = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 1, 2, 4, 5, 8]), u = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), v = -(E + 2 / far) * u;
      if (Math.abs(v) < 0.003) return null;
      return either(r, "", "curvature of u = −(E + 2/r) × u, with E in units of 13.6 eV.", {
        question: `In level ${n} of hydrogen you draw u by hand. At r = ${num(far)} the curve has the height ${num(u)}. What's its curvature there, the rate at which its slope changes?`,
        right: { value: v, why: `E + 2/r = ${num(E, 4)} + ${num(2 / far, 4)} = ${num(E + 2 / far, 4)}. Multiply by ${num(u)} and flip the sign: ${num(v, 4)}.` },
        wrong: [
          miss(-v, "upside-down", `You left out the minus sign at the front. ${v < 0 ? "Where E + 2/r is positive, a curve above the axis bends down, back toward the axis." : "Where E + 2/r is negative, a curve above the axis bends up, away from it."}`, `${num(E + 2 / far, 4)} × ${num(u)} = ${num(-v, 4)}`),
          miss((-2 * u) / far, "counted-part", `You used only the pull. You need the energy of the level, ${deep}, as well.`, `−2 / ${num(far)} × ${num(u)} = ${num((-2 * u) / far, 4)}`),
          miss(-(E + 2 / far), "stopped-early", `That's for the height 1. Here the curve is only ${num(u)} high.`, `−(${num(E, 4)} + ${num(2 / far, 4)}) = ${num(-(E + 2 / far), 4)}`),
          miss(-(E + 1 / far) * u, "counted-part", "The pull is 2/r in these units, not 1/r.", `−(${num(E, 4)} + ${num(1 / far, 4)}) × ${num(u)} = ${num(-(E + 1 / far) * u, 4)}`),
        ],
        solution: [`E = ${inFull}, and 2/r = 2 / ${num(far)} = ${num(2 / far, 4)}.`, `Together that's ${num(E + 2 / far, 4)}, the energy of motion there.`, `curvature = −(E + 2/r) × u = −${E + 2 / far < 0 ? `(${num(E + 2 / far, 4)})` : num(E + 2 / far, 4)} × ${num(u)} = ${num(v, 4)}.`],
        sense: v < 0 ? "It's below zero, so the curve bends like a hill, back toward the axis." : "It's above zero, so the curve bends like a bowl, away from the axis.",
        // Energy with its parts one after the other: total, less electric energy, is what bends the wave.
        proof: () => { const total = -RY / (n * n), electric = (-1.44 / (far * 0.0529)); return ((electric - total) / RY) * u; },
      });
    }
    const which = r.int(0, 5);
    if (which < 2) {
      // Three numbers in the list, so two gaps: a square equation for the places.
      const l = r.int(0, 3), m = l + 3, outer = r.chance(0.5), nm = r.chance(0.4), one = -2 / (m * (l + 1)), two = -1 / (m * (2 * l + 3)), root = Math.sqrt(one * one - 4 * one * two), at = (side: number) => ((-one + side * root) / (2 * one * two)) * (nm ? BOHR : 1), v = at(outer ? 1 : -1), k = l + 1, first = `r${k > 1 ? raised(k) : ""}`;
      return either(r, nm ? "nm" : "units", "The list has three numbers. Take the lowest power out in front, and you're left with a quadratic equation.", {
        question: `For the ${name(m, l)} cloud of hydrogen α = ${over(m)}, and u is e^(−α r) times a sum that starts at ${first} and stops at r${raised(m)}. The recipe is next a = a × 2(α k − 1)/(k (k + 1)${l ? ` − ${l * (l + 1)}` : ""}). The cloud has two gaps. How far from the nucleus is the ${outer ? "outer" : "inner"} one? ${nm ? "Give it in nanometers (one unit is 0.053 nm)." : "Give it in units of 0.053 nm."}`,
        right: { value: v, why: `The numbers are 1, then ${num(one, 4)}, then ${num(one * two, 4)}. The bracket 1 ${plus(one, 4)} r + ${num(one * two, 4)} r² is zero at ${num(at(-1))} and ${num(at(1))}${nm ? " nm" : ""}.` },
        wrong: [
          miss(at(outer ? -1 : 1), "wrong-shape", `That's the ${outer ? "inner" : "outer"} gap. The quadratic equation has two answers, one for each sign of the square root.`),
          miss((nm ? BOHR : 1) / -one, "counted-part", "You stopped the list after two numbers. The third one shifts the gap and adds a second one.", `1 ${plus(one, 4)} r = 0`),
          miss((nm ? BOHR : 1) * m * m, "evenly", "That's n², where you'd most often find the electron with the largest l of this level.", `${m}² = ${m * m}`),
          nm ? miss(v / BOHR, "stopped-early", "That's in units of 0.053 nm. The question asks for nanometers.") : miss(v * BOHR, "stopped-early", "That's in nanometers. The question asks for units.", `${num(v, 4)} × 0.053 = ${num(v * BOHR)}`),
        ],
        solution: [
          `Start with 1. For k = ${k} the recipe gives 2 × (${k}/${m} − 1) / ${k * (k + 1) - l * (l + 1)} = ${num(one, 4)}.`,
          `For k = ${k + 1} the factor is 2 × (${k + 1}/${m} − 1) / ${(k + 1) * (k + 2) - l * (l + 1)} = ${num(two, 4)}. So the third number is ${num(one, 4)} × (${num(two, 4)}) = ${num(one * two, 4)}.`,
          `For k = ${m} the bracket is zero, so the list stops.`,
          `Take ${first} out in front, and the gaps are where 1 ${plus(one, 4)} r + ${num(one * two, 4)} r² = 0.`,
          `The quadratic equation gives r = ${num(at(-1) / (nm ? BOHR : 1))} and r = ${num(at(1) / (nm ? BOHR : 1))}. We want the ${outer ? "outer" : "inner"} one${nm ? `: ${num(v)} nm` : ""}.`,
        ],
        sense: `There are two gaps, just as n − l − 1 = ${m} − ${l} − 1 says. Between them is one of the shells where you do find the electron.`,
        proof: () => drawn(-1 / (m * m), l, 1, 2 * m * m + 8).zeros[outer ? 1 : 0] * (nm ? BOHR : 1),
      });
    }
    if (which === 2) {
      const l = r.int(0, 3), m = l + 2, v = m * (m - 1), nm = r.chance(0.4), k = l + 1;
      return either(r, nm ? "nm" : "units", "The whole list has just two numbers. Work out the second from the first. Then ask where the sum of the two powers is zero.", {
        question: `The ${name(m, l)} cloud of hydrogen has α = ${over(m)}. Its list starts at the power ${k} and stops at the power ${m}, and the recipe is next a = a × 2(α k − 1)/(k (k + 1) − l(l + 1)) with l = ${l}. At what distance is there a gap, where the electron is never found? ${nm ? "Give it in nanometers (one unit is 0.053 nm)." : "Give it in units of 0.053 nm."}`,
        right: { value: nm ? v * BOHR : v, why: `With k = ${k}, the next number is 2 × (${k}/${m} − 1) / (${k * (k + 1)} − ${l * (l + 1)}) = −1/${v}. So the sum is zero at r = ${v}${nm ? `, or ${num(v * BOHR)} nm` : ""}.` },
        wrong: [
          ...(l ? [miss((nm ? BOHR : 1) * v * ((k * (k + 1)) / (k * (k + 1) - l * (l + 1))), "counted-part", `You left out l(l + 1) = ${l * (l + 1)} on the bottom.`, `2 × (${k}/${m} − 1) / ${k * (k + 1)}`)] : []),
          miss((nm ? BOHR : 1) * m * m, "evenly", "That's n², where you'd most often find the electron with the largest l of this level. The gap is somewhere else.", `${m}² = ${m * m}`),
          miss((nm ? BOHR : 1) * m * (m + 1), "off-by-one", `You put in k = ${m}. The list starts at the power ${k}, so that's the k to use.`),
          ...(nm ? [miss(v, "stopped-early", "That's in units of 0.053 nm. The question asks for nanometers.", `r = ${v}`)] : [miss(v * BOHR, "stopped-early", "That's in nanometers. The question asks for units.", `${v} × 0.053 = ${num(v * BOHR)}`)]),
        ],
        solution: [`Start with 1 in front of r${k > 1 ? raised(k) : ""}. Then k = ${k}, and α k − 1 = ${k}/${m} − 1 = −1/${m}.`, `The bottom is ${k} × ${k + 1}${l ? ` − ${l * (l + 1)} = ${k * (k + 1) - l * (l + 1)}` : ` = ${k * (k + 1)}`}. Twice −1/${m}, divided by ${k * (k + 1) - l * (l + 1)}, is −1/${v}. That's the next number.`, `g = r${k > 1 ? raised(k) : ""} − r${raised(m)}/${v} = r${k > 1 ? raised(k) : ""} × (1 − r/${v}).`, `The bracket is zero at r = ${v} units${nm ? `, or ${v} × 0.053 = ${num(v * BOHR)} nm` : ""}.`],
        sense: "There's one gap, just as n − l − 1 says. You find the electron on both sides of it, but never right there.",
        proof: () => drawn(-1 / (m * m), l, 1, 2 * v).zeros[0] * (nm ? BOHR : 1),
      });
    }
    if (which < 5) {
      const e = r.pick([-1, -0.25, -0.5, -0.8, -1.2, -0.1, -0.4, -2]), h = r.pick([0.1, 0.2, 0.05]);
      const u1 = h, s1 = 1 - 2 * h, b1 = -(e + 2 / h) * u1, u2 = u1 + s1 * h, s2 = s1 + b1 * h, u3 = u2 + s2 * h;
      return either(r, "", "Do the same thing three times. The height grows by slope × step, and the slope changes by curvature × step.", {
        question: `Draw u for hydrogen by hand, with E = ${num(e)} in units of 13.6 eV. Start at r = 0 with the height 0 and the slope 1, where the curvature is −2. Take steps of ${num(h)}, always using the slope and the curvature from the start of the step. What's the height at r = ${num(3 * h)}?`,
        right: { value: u3, why: `The heights are ${num(u1)}, then ${num(u2, 4)}, then ${num(u2, 4)} + ${num(s2, 4)} × ${num(h)} = ${num(u3, 4)}.` },
        wrong: [
          miss(3 * h, "counted-part", "You kept the slope at 1. But the curve bends, so the slope drops from step to step.", `3 × ${num(h)} = ${num(3 * h)}`),
          miss(u2, "off-by-one", `That's the height at r = ${num(2 * h)}. You need one more step.`, `${num(u1)} + ${num(s1)} × ${num(h)} = ${num(u2, 4)}`),
          miss(h + (1 + 2 * h) * h + (1 + 2 * h - b1 * h) * h, "upside-down", "You let the slope grow. The curvature is below zero, so the slope drops.", `1 + 2 × ${num(h)} = ${num(1 + 2 * h)}`),
          miss(s2, "stopped-early", `That's the slope at r = ${num(2 * h)}, not a height.`, `${num(s1)} ${plus(b1 * h, 4)} = ${num(s2, 4)}`),
        ],
        solution: [
          `In the first step the height grows by 1 × ${num(h)} to ${num(u1)}. The slope changes by −2 × ${num(h)}, from 1 to ${num(s1)}.`,
          `At r = ${num(h)} the curvature is −(${num(e)} + ${num(2 / h)}) × ${num(u1)} = ${num(b1, 4)}.`,
          `In the second step the height becomes ${num(u1)} + ${num(s1)} × ${num(h)} = ${num(u2, 4)}, and the slope ${num(s1)} ${plus(b1 * h, 4)} = ${num(s2, 4)}.`,
          `The third step gives the height ${num(u2, 4)} + ${num(s2, 4)} × ${num(h)} = ${num(u3, 4)}.`,
        ],
        sense: `With tiny steps you'd get ${num(drawnAt(e, 3 * h))}. Big steps by hand leave you a little off.`,
        // Without any slopes: three heights in a row differ by bending × step².
        proof: () => { const y = [0, h]; y.push(2 * y[1] - y[0] - 2 * h * h); y.push(2 * y[2] - y[1] + -(e + 2 / h) * y[1] * h * h); return y[3]; },
      });
    }
    const l = r.int(1, 3), m = r.int(l + 2, l + 5), ask = r.pick(["terms", "power", "alpha"] as const), v = ask === "terms" ? m - l : ask === "power" ? l + 1 : 1 / m;
    return either(r, "", "The list starts at the power l + 1 and stops at the power n.", {
      question: `Look at the ${name(m, l)} cloud of hydrogen. Its u is e^(−α r) times a sum of powers of r. ${ask === "terms" ? "How many powers are in that sum?" : ask === "power" ? "What's the lowest power in that sum?" : "What's α, with r in units of 0.053 nm?"}`,
      right: { value: v, why: ask === "terms" ? `From the power l + 1 = ${l + 1} to the power n = ${m} there are ${m - l} of them.` : ask === "power" ? `For l = ${l}, the cost of going around means u can only start out as r${l ? raised(l + 1) : ""}.` : `The list has to stop at n = ${m}, so α = 1/${m}.` },
      wrong: ask === "terms" ? [
        miss(m - l - 1, "off-by-one", "That's the number of gaps in the cloud. The sum has one more power than that.", `${m} − ${l} − 1 = ${m - l - 1}`),
        miss(m, "counted-part", `That would be true for l = 0. Here the list doesn't start until the power ${l + 1}.`, `Powers 1 to ${m}`),
        miss(m + l, "upside-down", "A larger l makes the list shorter, not longer.", `${m} + ${l} = ${m + l}`),
        miss(m - l + 1, "off-by-one", `Count them: ${listed(Array.from({ length: m - l }, (_, i) => String(l + 1 + i)))}.`),
      ].filter((w) => (w.value as number) > 0) : ask === "power" ? [
        miss(l, "off-by-one", `That's how ψ starts out. Since u = r ψ, u has one more r.`, `r${raised(l)}`),
        miss(m, "stopped-early", "That's the highest power, where the list stops."),
        miss(l + 2, "off-by-one", "The first power is l + 1. Test it on 1s, where u = r e^(−r)."),
        miss(l * (l + 1), "stopped-early", "That's the number in the cost of going around. The power comes from k (k − 1) = l(l + 1).", `${l} × ${l + 1} = ${l * (l + 1)}`),
      ].filter((w) => (w.value as number) > 0) : [
        miss(1 / (m * m), "evenly", "That's α², the size of the energy. α is its square root.", `1/${m * m}`),
        miss(m, "upside-down", "Clouds of higher levels reach farther out, so they have to die away more slowly.", `α = ${m}`),
        miss(1 / (l + 1), "off-by-one", `You used the power where the list starts. α depends on where it stops, at n = ${m}.`, `1/${l + 1}`),
        miss(1 / (m - l), "counted-part", "l only decides where the list starts. It stops at n, whatever l is.", `1/(${m} − ${l})`),
      ],
      solution: [`${name(m, l)} means n = ${m} and l = ${l}, because the letter ${LETTERS[l]} stands for l = ${l}.`, `The list starts at the power l + 1 = ${l + 1}, because u starts out as r${l ? raised(l + 1) : ""}.`, `It stops at the power n = ${m}, because α = 1/${m}.`, ask === "terms" ? `So the powers are ${listed(Array.from({ length: m - l }, (_, i) => String(l + 1 + i)))}: ${m - l} of them.` : ask === "power" ? `The lowest power is ${l + 1}.` : `α = 1/${m} = ${num(1 / m)}.`],
      sense: ask === "alpha" ? `The energy is −α² = −1/${m * m}, the same as for every cloud of level ${m}.` : `The cloud has n − l − 1 = ${m - l - 1} ${m - l - 1 === 1 ? "gap" : "gaps"}.`,
      proof: () => {
        if (ask === "alpha") return Math.sqrt(-levelOf(m, l));
        if (ask === "terms") return drawn(-1 / (m * m), l, 1, 2 * m * m).zeros.length + 1;
        // Close to the nucleus: how many times higher is the curve at twice the distance?
        let near: [number, number] = [0, 0], out: [number, number] = [0, 0];
        drawn(-1 / (m * m), l, 1, 0.02, (x, u) => { if (x < 0.01) near = [x, u]; out = [x, u]; });
        return Math.round(Math.log(out[1] / near[1]) / Math.log(out[0] / near[0]));
      },
    });
  },
};
/** The height that very small steps give at the distance r. */
function drawnAt(e: number, r: number): number { let last = 0; drawn(e, 0, 1, r, (_, u) => { last = u; }); return last; }

const cloudDistance: Idea = {
  id: "cloud-distance", name: "How far out you find the electron",
  spot: "You're asked where a cloud is thickest, at what distance you find the electron most often, how large an atom is, or how two places or two shells compare.",
  teach: [
    "Look down on a city at night. The lights are closest together in the center. But ask people how far from the center they live, and hardly anyone says zero. The center is small, and all the way around at 3 km there's much more city than at 100 m.",
    "The 1s cloud is like that city. In a small box at the distance r the chance goes as |ψ|², which is e^(−2r), and that's largest right at the nucleus. But a shell at the distance r has room that goes as 4π r². So for a distance you need r² e^(−2r). At r = 0.1, 1 and 3 that's 0.008, 0.135 and 0.022.",
    "Where is the top of that hill? It's where the curve u is level. The power of r pushes the curve up, and the exponential pulls it down. For u = r^n e^(−r/n) they balance when n/r = 1/n, so at r = n². That's the cloud with the largest l in each level: 1, 4, 9 and so on, in units of 0.053 nm.",
    "More charge in the nucleus pulls everything closer in. With the charge Z, all distances are Z times smaller.",
  ],
  see: {
    demo: { plot: "hydrogen" },
    guess: "Look at level 1. The wave itself is e^(−r), which is highest at the nucleus. What will this graph show at r = 0, its highest point or nothing? And where will the top be?",
    saw: "At r = 0 the graph is zero, and the top is at r = 1. That's because the graph shows whole shells, and a shell right at the nucleus has no room at all. For the higher levels most of the chance is much farther out, and in between there are distances where you never find the electron.",
  },
  plan: [
    "Ask what you're comparing: one small box, or everything at one distance.",
    "For a box, use |ψ|². For a distance, use u² = r² |ψ|².",
    "To find the most likely distance, set the slope of u to zero. That's where the power pushes up as much as the exponential pulls down.",
    "For a nucleus with charge Z, divide all distances by Z. At the end, multiply units by 0.053 to get nanometers.",
  ],
  say: {
    ask: "The cloud of hydrogen is thickest at the nucleus. But people say the electron is mostly 0.053 nm away from it. How can both be true?",
    points: ["Thickest is about the chance in a small box of fixed size", "Most often is about a distance, counting all directions together", "A shell farther out has much more room in it", "Room times the thickness of the cloud is largest at 0.053 nm"],
    model: "They answer two different questions. If I ask where one tiny box would catch the electron most often, the answer is right at the nucleus. But if I ask how far away the electron is, I have to count all the boxes at that distance. Close to the nucleus there are hardly any, and farther out there are lots. The room grows as r², the cloud thins out as e^(−2r), and the product is largest at 0.053 nm.",
  },
  step: "Thick in the middle, yet seldom there",
  before: { lesson: "wave-function", what: "that the square of the wave tells you where you'll find a particle" },
  make: (r, level): Made | null => {
    const one = "(one unit is 0.053 nm)";
    if (level === 1) {
      if (r.chance(0.12)) {
        const [who, z] = r.pick([["hydrogen", 1], ["a helium atom that has lost one electron", 2], ["a lithium atom that has lost two electrons", 3]] as const), best = `At ${num(BOHR / z)} nm from the nucleus`, mid = "Right at the nucleus", box = r.chance(0.5);
        const right = box ? says(mid, "For a box of fixed size only |ψ|² matters, and the wave e^(−Zr) is highest at the center.") : says(best, "A shell farther out has more room. Room times the thickness of the cloud is largest there.");
        return {
          question: `The electron of ${who} is in its lowest state. ${box ? "You can put one tiny box anywhere you like. Where will it catch the electron most often?" : "You measure many times how far it is from the nucleus, in any direction. Which result do you get most often?"}`,
          right,
          wrong: [
            { ...(box ? says(best, "That's the most likely distance, counting all directions together. A single tiny box does best in the middle.") : says(mid, "The cloud is thickest there, but at the distance zero there's no room at all.")), mistake: "box-or-shell" },
            { ...says(`Anywhere on a circle of ${num(BOHR / z)} nm, and nowhere else`, "It doesn't run in a circle. You can find it closer in and farther out too, just less often."), mistake: "planet" },
          ],
          solution: [`The wave dies away from the center in the same way in every direction, as e^(−${z === 1 ? "" : z}r).`, box ? "A box has the same size wherever you put it, so only |ψ|² matters." : "At each distance there's a whole shell, and its room grows as r².", box ? "|ψ|² is largest at the center." : `r² |ψ|² is largest at r = ${z === 1 ? "1 unit" : `1/${z} of a unit`}, which is ${num(BOHR / z)} nm.`],
          sense: "Both are good questions. They're just not the same question.",
          proof: () => { const top = drawn(-z * z, 0, z, 3).peaks[0] * BOHR, high = [0.002, 0.3, 1].map((x) => heightAt(-z * z, 0, z, x / z) / (x / z)); return box ? (high[0] > high[1] && high[1] > high[2] ? mid : best) : `At ${num(round(top, 2))} nm from the nucleus`.replace(num(round(top, 2)), num(BOHR / z, Math.abs(top - BOHR / z) < 0.0005 ? 3 : 1)); },
        };
      }
      const which = r.int(0, 2);
      if (which === 0) {
        const n = r.int(2, 7), nm = r.chance(0.5), v = n * n * (nm ? BOHR : 1), l = n - 1, l_ = l < 5 ? `the ${name(n, l)} cloud, the one with the largest l` : `the cloud with the largest l, l = ${l}`;
        return either(r, nm ? "nm" : "units", "The slope of u is (power / r − α) × u. Where is that zero?", {
          question: `In level ${n} of hydrogen, take ${l_}. Its u is r${raised(n)} e^(−r/${n}). At what distance do you find the electron most often? ${nm ? `Give it in nanometers ${one}.` : "Give it in units of 0.053 nm."}`,
          right: { value: v, why: `The slope of u is (${n}/r − 1/${n}) × u. That's zero at r = ${n} × ${n} = ${n * n}${nm ? `, or ${num(v)} nm` : ""}.` },
          wrong: [
            miss(v / n, "evenly", `You set the power equal to the distance. But the exponential pulls down with only 1/${n}, so the balance is ${n} times farther out.`, `r = ${n}`),
            miss((v * (n - 1)) / n, "box-or-shell", `That's where ψ itself is largest, with the power ${n - 1}. For a distance the room in the shell counts too, so use u.`, `(${n} − 1)/r = 1/${n}`),
            nm ? miss(n * n, "stopped-early", "That's in units of 0.053 nm. The question asks for nanometers.", `r = ${n * n}`) : miss(v * BOHR, "stopped-early", "That's in nanometers. The question asks for units.", `${n * n} × 0.053 = ${num(v * BOHR)}`),
            miss(2 * v, "wrong-shape", "That's where the energy of motion runs out, E + 2/r = 0. The electron is seldom that far out.", `r = 2 × ${n}²`),
          ],
          solution: [`u² is largest where u has stopped rising and hasn't started to fall. The slope of u is zero there.`, `The power r${raised(n)} brings in ${n}/r and the exponential brings in −1/${n}: slope of u = (${n}/r − 1/${n}) × u.`, `${n}/r = 1/${n} gives r = ${n * n} units${nm ? `, or ${n * n} × 0.053 = ${num(v)} nm` : ""}.`],
          sense: `That's exactly the size Bohr had for orbit number ${n}. He was right about the size, but there's no orbit.`,
          proof: () => drawn(-1 / (n * n), n - 1, 1, 2 * n * n).peaks[0] * (nm ? BOHR : 1),
        });
      }
      if (which === 1) {
        const R = r.pick([0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3]), nm = r.chance(0.5), at = nm ? `${num(R * BOHR)} nm from the nucleus, which is r = ${num(R)}` : `the distance r = ${num(R)}`, v = 100 * Math.exp(-2 * R);
        return either(r, "%", "ψ goes as e^(−r). So how does the chance in a small box go?", {
          question: `You hold a tiny box in the cloud of hydrogen in its lowest state, first right at the nucleus and then at ${at}. How often do you find the electron in the box at the second place, as a percentage of the first?`,
          right: { value: v, why: `The wave falls to e^(−${num(R)}) = ${num(Math.exp(-R), 4)}. The chance is its square, ${num(v / 100, 4)}, or ${num(v, 4)}%.` },
          wrong: [
            miss(100 * Math.exp(-R), "amplitude-or-chance", "That's the wave. The chance goes with its square.", `e^(−${num(R)}) = ${num(Math.exp(-R), 4)}`),
            miss(100 * R * R * Math.exp(-2 * R), "box-or-shell", "You included the room in a whole shell. Here it's one box, the same size at both places.", `${num(R)}² × e^(−${num(2 * R)}) = ${num(R * R * Math.exp(-2 * R), 4)}`),
            miss(100 * Math.exp(-R * R), "evenly", "You squared the distance instead of the wave. e^(−r) times itself is e^(−2r).", `e^(−${num(R * R)}) = ${num(Math.exp(-R * R))}`),
            ...(R < 1.5 ? [miss(100 * (1 - 0.632 * R), "evenly", "You let the wave lose the same amount in every unit. It drops by the same factor each time, to 37 percent of what it was one unit before.", `1 − 0.632 × ${num(R)} = ${num(1 - 0.632 * R)}`)] : []),
          ],
          solution: [`In the lowest state ψ goes as e^(−r). At the nucleus that's 1, and at r = ${num(R)} it's ${num(Math.exp(-R), 4)}.`, "The chance of finding the electron in a box of fixed size goes as ψ².", `${num(Math.exp(-R), 4)}² = ${num(v / 100, 4)}, so it's ${num(v, 4)}% of what you get at the nucleus.`],
          sense: "The farther out you go, the less there is. For a small box, the nucleus is the best place of all.",
          proof: () => 100 * (heightAt(-1, 0, 1, R) / R / (heightAt(-1, 0, 1, 0.002) / 0.002)) ** 2,
        });
      }
      const n = r.int(1, 4), z = r.pick([2, 3, 4, 5, 6, 8, 10]), nm = r.chance(0.7), v = ((n * n) / z) * (nm ? BOHR : 1);
      return either(r, nm ? "nm" : "units", "Around a charge Z, everything is Z times closer in.", {
        question: `${capital(an(`${["helium", "lithium", "beryllium", "boron", "carbon", "oxygen", "neon"][[2, 3, 4, 5, 6, 8, 10].indexOf(z)]}`))} nucleus, with the charge ${z}, has a single electron. It's in ${n === 1 ? "the lowest state" : `level ${n}, in the cloud with the largest l`}. At what distance do you find it most often? ${nm ? `Give it in nanometers ${one}.` : "Give it in units of 0.053 nm."}`,
        right: { value: v, why: `Around a charge of 1 it would be ${n * n} ${n === 1 ? "unit" : "units"}. A charge of ${z} pulls ${times(z)} as hard, which makes the cloud ${z} times smaller: ${num((n * n) / z)}${nm ? `, or ${num(v)} nm` : ""}.` },
        wrong: [
          miss(v * z, "counted-part", `That's for a charge of 1. This nucleus pulls ${times(z)} as hard.`, `${n * n}${nm ? " × 0.053" : ""}`),
          miss(v / z, "evenly", "You divided by the charge twice. The energy does have the square of the charge, but the size only goes as 1/Z.", `${n * n} / ${z * z}`),
          miss(v * z * z, "upside-down", "More charge pulls the electron closer in, not farther out.", `${n * n} × ${z}`),
          ...(nm ? [miss((n * n) / z, "stopped-early", "That's in units of 0.053 nm. The question asks for nanometers.", `${n * n} / ${z} = ${num((n * n) / z)}`)] : []),
        ],
        solution: [`For a charge of 1 it's n² = ${n * n} ${n === 1 ? "unit" : "units"}.`, `The natural size is ħ²/(m e²), and one e in that e² is the charge of the nucleus. ${capital(times(z))} the charge makes it ${z} times smaller.`, `${n * n} / ${z} = ${num((n * n) / z)} units${nm ? `, and times 0.053 that's ${num(v)} nm` : ""}.`],
        sense: "The inner electrons of heavy atoms are in tiny clouds like this.",
        proof: () => drawn(-((z / n) ** 2), n - 1, z, (2 * n * n) / z + 2 / z).peaks[0] * (nm ? BOHR : 1),
      });
    }
    if (level === 2) {
      const which = r.int(0, 2);
      if (which === 0) {
        const [a, b] = r.some([0.1, 0.2, 0.25, 0.5, 1, 1.5, 2, 2.5, 3, 4], 2), f = (x: number) => x * x * Math.exp(-2 * x), [hi, lo] = f(a) > f(b) ? [a, b] : [b, a], v = f(hi) / f(lo);
        if (v < 1.2 || v > 200) return null;
        return either(r, "times", "Compare u² = r² e^(−2r) at the two distances.", {
          question: `Picture two thin shells of equal thickness around the nucleus of hydrogen in its lowest state, one at r = ${num(Math.min(a, b))} and one at r = ${num(Math.max(a, b))}, in units of 0.053 nm. You find the electron more often in the one at r = ${num(hi)}. How many times as often?`,
          right: { value: v, why: `u² is r² e^(−2r): ${num(f(hi), 4)} at r = ${num(hi)} and ${num(f(lo), 4)} at r = ${num(lo)}. The ratio is ${num(v, 4)}.` },
          wrong: [
            miss(Math.exp(2 * Math.abs(a - b)), "box-or-shell", "You compared the thickness of the cloud, as for two small boxes. But the shell farther out also has more room.", `e^(−${num(2 * Math.min(a, b))}) / e^(−${num(2 * Math.max(a, b))}) = ${num(Math.exp(2 * Math.abs(a - b)))}`),
            miss((Math.max(a, b) / Math.min(a, b)) ** 2, "box-or-shell", "You compared only the room in the shells. The cloud isn't equally thick at the two places either.", `(${num(Math.max(a, b))} / ${num(Math.min(a, b))})² = ${num((Math.max(a, b) / Math.min(a, b)) ** 2)}`),
            miss(Math.sqrt(v), "amplitude-or-chance", "You compared u instead of u². The chance goes with the square.", `√${num(v, 4)} = ${num(Math.sqrt(v), 4)}`),
            miss((hi * Math.exp(-2 * hi)) / (lo * Math.exp(-2 * lo)), "evenly", "The room in a shell goes with r², not with r."),
          ].filter((w) => (w.value as number) > 1.05),
          solution: ["A thin shell has the volume 4π r² for each bit of thickness, and the chance per volume goes as e^(−2r).", `At r = ${num(hi)}: ${num(hi)}² × e^(−${num(2 * hi)}) = ${num(f(hi), 4)}.`, `At r = ${num(lo)}: ${num(lo)}² × e^(−${num(2 * lo)}) = ${num(f(lo), 4)}.`, `The ratio is ${num(f(hi), 4)} / ${num(f(lo), 4)} = ${num(v, 4)}.`],
          sense: "The best distance of all is r = 1. Both farther in and farther out, you find the electron less and less often.",
          proof: () => (heightAt(-1, 0, 1, hi) / heightAt(-1, 0, 1, lo)) ** 2,
        });
      }
      if (which === 1) {
        const n = r.pick([10, 15, 20, 25, 30, 40, 50, 60, 70, 80, 100]), size = n * n * BOHR, back = r.chance(0.5);
        return either(r, back ? "" : "nm", "In the cloud with the largest l, you find the electron most often at n² units of 0.053 nm.", {
          question: back ? `In the lab, a hydrogen atom has been lifted to a very high level, in the state with the largest l. Its electron is found most often at ${num(size, 4)} nm from the nucleus. Which level is it?` : `In the lab, hydrogen atoms can be lifted to very high levels. One of them is in level ${n}, in the state with the largest l. How far from the nucleus do you find its electron most often, in nanometers?`,
          right: { value: back ? n : size, why: back ? `${num(size, 4)} / 0.053 = ${num(n * n)} units, which is ${n}².` : `n² = ${num(n * n)} units of 0.053 nm, which is ${num(size)} nm.` },
          wrong: back ? [
            miss(n * n, "stopped-early", "That's n². You still have to take the square root.", `${num(size, 4)} / 0.053 = ${num(n * n)}`),
            miss(round(Math.sqrt(size), 3), "stopped-early", "You took the square root of the nanometers. Convert to units of 0.053 nm first.", `√${num(size, 4)} = ${num(Math.sqrt(size))}`),
            miss(Math.round((n * n) / 2), "evenly", "The size isn't proportional to n. It goes with n²."),
          ] : [
            miss(n * BOHR, "evenly", "You multiplied by n. The size goes with n².", `${n} × 0.053 = ${num(n * BOHR)}`),
            miss(BOHR / n, "upside-down", "Higher levels are held more loosely, and their clouds are larger, not smaller.", `0.053 / ${num(n)}`),
            miss(n * n, "stopped-early", "That's in units of 0.053 nm. The question asks for nanometers.", `${n}² = ${num(n * n)}`),
          ],
          solution: ["For the largest l the cloud is one thick shell, and you find the electron most often at r = n² units.", back ? `${num(size, 4)} nm is ${num(size, 4)} / 0.053 = ${num(n * n)} units.` : `Here n² = ${num(n * n)}.`, back ? `The square root of ${num(n * n)} is ${n}.` : `One unit is 0.053 nm: ${num(n * n)} × 0.053 = ${num(size)} nm.`],
          sense: `${size > 90 ? "That's bigger than most viruses" : "That's far bigger than any ordinary atom"}, and it takes only ${num((RY / (n * n)) * 1000)} thousandths of an eV to remove the electron.`,
          // Bohr's planet: with n units of angular momentum, the energy of motion must be half of the electric energy.
          proof: () => { const far = solve((x) => (n / x) ** 2 - 1 / x, 50000, 1); return back ? Math.sqrt(far) : far * BOHR; },
        });
      }
      const l = r.int(1, 3), n = l + 1, z = r.pick([1, 1, 2, 3]), [p, q] = r.some([1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 16, 20], 2), f = (x: number) => (x ** n * Math.exp((-z * x) / n)) ** 2, [hi, lo] = f(p) > f(q) ? [p, q] : [q, p], v = f(hi) / f(lo);
      if (v < 1.2 || v > 500 || (z > 1 && l > 2) || Math.max(p, q) > (2.2 * n * n) / z + 2) return null;
      return either(r, "times", "Work out u at both distances, divide the two, and square the result.", {
        question: `The ${name(n, l)} electron ${z === 1 ? "of hydrogen" : `around a nucleus of charge ${z}, alone,`} has u = r${raised(n)} e^(−${z === 1 ? "" : `${z} `}r/${n}), with r in units of 0.053 nm. In shells of equal thickness, how many times as often do you find it at the distance ${hi} as at the distance ${lo}?`,
        right: { value: v, why: `u at ${hi} is ${num(Math.sqrt(v), 4)} times u at ${lo}. The chance goes as u², so it's ${num(v, 4)} times as large.` },
        wrong: [
          miss(Math.sqrt(v), "amplitude-or-chance", "That compares u. The chance goes with u².", `u(${hi}) / u(${lo}) = ${num(Math.sqrt(v), 4)}`),
          miss((v * lo * lo) / (hi * hi), "box-or-shell", "That compares one small box at each place. For a whole shell you need the factor r² for its room, which u already includes.", `${num(v, 4)} × (${lo}/${hi})² = ${num((v * lo * lo) / (hi * hi), 4)}`),
          miss((hi / lo) ** (2 * n), "counted-part", "You compared only the powers. The exponential changes too.", `(${hi}/${lo})${raised(2 * n)}`),
        ].filter((w) => (w.value as number) > 0.02),
        solution: [`The power gives (${hi}/${lo})${raised(n)} = ${num((hi / lo) ** n, 4)}.`, `The exponential gives e^(−${z === 1 ? "" : `${z} × `}(${hi} − ${lo})/${n}) = ${num(Math.exp((-z * (hi - lo)) / n), 4)}.`, `Together, u is ${num((hi / lo) ** n, 4)} × ${num(Math.exp((-z * (hi - lo)) / n), 4)} = ${num(Math.sqrt(v), 4)} times as large.`, `Square that to get ${num(v, 4)}.`],
        sense: `The best distance is ${num((n * n) / z)}. ${Math.abs(hi - (n * n) / z) < Math.abs(lo - (n * n) / z) ? "The one closer to it wins." : "The hill drops more slowly on the outside than on the inside, so the shell farther out can win even when it isn't closer to the top."}`,
        proof: () => (heightAt(-((z / n) ** 2), l, z, hi) / heightAt(-((z / n) ** 2), l, z, lo)) ** 2,
      });
    }
    const which = r.int(0, 2);
    if (which === 0) {
      const [atom, z, R] = r.pick([["carbon", 6, 2.7], ["oxygen", 8, 3], ["neon", 10, 3.3], ["silicon", 14, 3.6], ["calcium", 20, 4.1], ["iron", 26, 4.6], ["copper", 29, 4.8], ["krypton", 36, 5.3], ["zinc", 30, 4.8], ["silver", 47, 5.7]] as const), x = (z * R * 1e-6) / BOHR, part = 1e9 * (4 / 3) * x ** 3, rate = r.chance(0.5), v = part * (rate ? 3.6e-6 * 24 : 1);
      if (v < 0.01) return null;
      return either(r, rate ? "seconds" : "billionths", "The nucleus is a tiny box at the center. The chance is |ψ|² there times the volume of the box.", {
        question: `An inner 1s electron of ${atom} feels almost the whole charge ${z} of the nucleus. That makes |ψ|² at the center ${z}³/π, in units of 0.053 nm. The nucleus is a ball with a radius of ${num(R)} millionths of a nanometer. ${rate ? "How many seconds a day does the electron spend inside the nucleus?" : "How many billionths of its time does the electron spend inside the nucleus?"} (A ball has the volume 4/3 π R³.)`,
        right: { value: v, why: `In units of 0.053 nm the radius is R = ${num((R * 1e-6) / BOHR)}. The chance is ${z}³/π × 4/3 π R³ = 4/3 × (${z} R)³ = ${num(part * 1e-9)}${rate ? `, and a day has 86,400 seconds: ${num(v)}` : `, or ${num(part)} billionths`}.` },
        wrong: [
          miss(v / z ** 3, "counted-part", `That's for a charge of 1. Here the cloud is ${z} times smaller in every direction, so it's ${z}³ times as thick at the center.`, `4/3 R³ = ${num((part * 1e-9) / z ** 3)}`),
          miss(v / (z * z), "evenly", `You made the cloud only ${z} times as thick at the center. It's ${z} times smaller in all three directions, so ${z}³ times as thick.`, `4/3 × ${z} R³`),
          miss(v * 0.75, "counted-part", "You left out the 4/3 in the volume of a ball.", `(${z} R)³ = ${num(0.75 * part * 1e-9)}`),
        ],
        solution: [`In units of 0.053 nm, R = ${num(R)} × 10⁻⁶ / 0.053 = ${num((R * 1e-6) / BOHR)}.`, `In a box this small the wave is practically the same everywhere, so the chance is |ψ|² at the center times the volume.`, `${z}³/π × 4/3 π R³ = 4/3 × (${z} × R)³. Here ${z} × R = ${num(x)}.`, `4/3 × (${num(x)})³ = ${num(part * 1e-9)}.`, rate ? `Times 86,400 seconds, that's ${num(v)} seconds a day.` : `That's ${num(part)} billionths.`],
        sense: "It really happens. Some nuclei, such as beryllium-7, even swallow an electron like that, and it's one of the ways nuclei decay.",
        proof: () => 1e9 * area((q) => 4 * q * q * Math.exp(-2 * q), 0, x, 400) * (rate ? 3.6e-6 * 24 : 1),
      });
    }
    if (which === 1) {
      const [atom, z] = r.pick([["hydrogen", 1], ["helium", 2], ["lithium", 3], ["beryllium", 4], ["boron", 5], ["carbon", 6], ["nitrogen", 7], ["oxygen", 8], ["fluorine", 9], ["neon", 10]] as const), n = r.pick([1, 1, 2, 3]), v = (53000 * n * n) / (207 * z);
      return either(r, "millionths of a nm", "The natural size is ħ²/(m e²). Which of those letters have changed?", {
        question: `A muon is like an electron, but 207 times as heavy. A nucleus of ${atom}, with the charge ${z}, catches one, and it ends up in ${n === 1 ? "the lowest state" : `level ${n}, with the largest l`}. Assume the nucleus stands still. At what distance from it do you find the muon most often, in millionths of a nanometer? (For an electron in hydrogen it's 0.053 nm, or 53,000 of them.)`,
        right: { value: v, why: `The natural size is ħ²/(m e²), so it is 207 times smaller for the heavier mass${z > 1 ? ` and ${z} times smaller for the charge` : ""}. ${n > 1 ? `Level ${n} is ${n * n} times as large. ` : ""}53,000${n > 1 ? ` × ${n * n}` : ""} / ${z > 1 ? `(207 × ${z})` : "207"} = ${num(v)}.` },
        wrong: [
          miss((53000 * n * n) / z, "counted-part", "That's for an electron. The natural size has the mass in it too.", `53,000${n > 1 ? ` × ${n * n}` : ""}${z > 1 ? ` / ${z}` : ""}`),
          ...(z > 1 ? [miss((53000 * n * n) / (207 * z * z), "evenly", "You divided by the charge twice. The energy does have the square of the charge, but the size only goes as 1/Z.", `53,000${n > 1 ? ` × ${n * n}` : ""} / (207 × ${z * z})`), miss((53000 * n * n) / 207, "counted-part", `You left out the charge. This nucleus pulls ${times(z)} as hard as a proton.`)] : []),
          miss((53000 * n * n) / (z * Math.sqrt(207)), "evenly", "You took the square root of the mass. The size goes as 1 over the mass itself."),
          ...(n > 1 ? [miss((53000 * n) / (207 * z), "evenly", "The size goes with n², not with n.", `53,000 × ${n} / ${z > 1 ? `(207 × ${z})` : "207"}`)] : []),
        ],
        solution: ["The natural size of an atom is ħ²/(m e²). The mass is on the bottom, and one e in that e² is the charge of the nucleus.", `With 207 times the mass it's 207 times smaller: 53,000 / 207 = ${num(53000 / 207)}.`, ...(z > 1 ? [`${capital(times(z))} the charge makes it ${z} times smaller again: ${num(53000 / 207 / z)}.`] : []), ...(n > 1 ? [`In level ${n}, with the largest l, the best distance is n² = ${n * n} times as large: ${num(v)}.`] : ["In the lowest state, that's also where you find it most often."])],
        sense: `${z === 1 ? "A proton is only 9 times as heavy as a muon, so in reality it sways quite a bit, and that makes the cloud about a tenth wider. " : ""}The nucleus of ${atom} has a radius of about ${num({ 1: 0.84, 2: 1.7, 3: 2.4, 4: 2.5, 5: 2.4, 6: 2.5, 7: 2.6, 8: 2.7, 9: 2.9, 10: 3 }[z])} of those units. Muons get so close that physicists use them to measure the size of nuclei.`,
        // The size at which the total energy is lowest, tried out step by step. For higher levels Bohr's planet with n units of turning.
        proof: () => 53000 * solve((x) => (n * n) / (207 * x * x) - z / x, 20, 1e-5),
      });
    }
    const z = r.pick([1, 1, 2, 3]), R = r.pick([0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3]), x = z * R, out = Math.exp(-2 * x) * (1 + 2 * x + 2 * x * x), inside = r.chance(0.5), v = 100 * (inside ? 1 - out : out), N = 100;
    if (v < 0.5 || v > 99) return null;
    const plain = Math.exp(-2 * R) * (1 + 2 * R + 2 * R * R);
    return either(r, "%", z === 1 ? "The formula gives you the part outside. Does the question ask for the inside or the outside?" : `The cloud is ${z} times smaller. What distance in hydrogen does this one correspond to?`, {
      question: `For hydrogen in its lowest state, the chance of finding the electron farther out than r is e^(−2r) (1 + 2r + 2r²), with r in units of 0.053 nm. ${z === 1 ? "" : `Now take ${z === 2 ? "a helium nucleus with a single electron" : "a lithium nucleus with a single electron"}, charge ${z}. `}What percentage of the time do you find the electron ${inside ? "closer to the nucleus than" : "farther out than"} ${num(R)} ${R === 1 ? "unit" : "units"}?`,
      right: { value: v, why: `${z === 1 ? "" : `Everything is ${z} times smaller here, so ${num(R)} is like ${num(x)} in hydrogen. `}It's farther out ${num(100 * out, 5)}% of the time${inside ? `, so it's closer in ${num(v, 4)}% of the time` : ""}.` },
      wrong: [
        miss(100 - v, "wrong-shape", `That's the part ${inside ? "farther out" : "closer in"}.`, `100 − ${num(v, 4)} = ${num(100 - v, 4)}`),
        ...(z > 1 ? [miss(100 * (inside ? 1 - plain : plain), "counted-part", `That's for hydrogen. A charge of ${z} pulls the cloud in and makes it ${z} times smaller.`, `r = ${num(R)} instead of ${num(x)}`)] : []),
        miss(N * (inside ? 1 - Math.exp(-2 * x) : Math.exp(-2 * x)), "box-or-shell", "e^(−2r) compares small boxes. For everything beyond a distance you need the whole formula, which includes the room in the shells.", `e^(−${num(2 * x)}) = ${num(Math.exp(-2 * x), 4)}`),
        miss(N * (inside ? 1 - Math.exp(-x) : Math.exp(-x)), "amplitude-or-chance", "e^(−r) is the wave. You need the chance, added up over all shells."),
      ],
      solution: [z === 1 ? `Put r = ${num(R)} into the formula.` : `The charge ${z} makes the cloud ${z} times smaller, so the distance ${num(R)} is like ${z} × ${num(R)} = ${num(x)} in hydrogen.`, `e^(−${num(2 * x)}) = ${num(Math.exp(-2 * x), 4)}, and the bracket is 1 + ${num(2 * x)} + ${num(2 * x * x, 4)} = ${num(1 + 2 * x + 2 * x * x, 4)}.`, `Multiply them to get ${num(out, 4)}, so the electron is farther out ${num(100 * out, 5)}% of the time.`, ...(inside ? [`The rest of the time it's closer in: 100 − ${num(100 * out, 5)} = ${num(v, 4)}%.`] : [])],
      sense: "In hydrogen, the electron is closer in than 1 unit about a third of the time. The most likely distance isn't an edge.",
      proof: () => { const q = 100 * within(1, 0, R, z); return inside ? q : 100 - q; },
    });
  },
};

/** Angles whose cosines are easy to work with. */
const ANGLES = [[30, Math.sqrt(0.75)], [36.9, 0.8], [45, Math.SQRT1_2], [53.1, 0.6], [60, 0.5], [66.4, 0.4], [78.5, 0.2], [120, -0.5], [126.9, -0.6], [135, -Math.SQRT1_2], [143.1, -0.8]] as const;
const angleText = (deg: number, c: number): string => `${num(deg)}° (${[30, 45, 135].includes(deg) ? `cos² θ = ${num(round(c * c, 6))}` : `cos θ = ${num(c)}`})`;
const partOf = (m: number): string => (m > 0 ? `+${m}` : num(m));

const cloudShape: Idea = {
  id: "cloud-shape", name: "The shape of a cloud from l and m",
  spot: "You're given l and m and asked in which directions you can find the electron, how often, or where it never is.",
  teach: [
    "Spin a globe. Every town goes around, but the two poles stay where they are. Now imagine an arrow at every place that turns m times while you walk around the axis once. That can't work at a pole, because there you're at the same place the whole time, and an arrow can't point several ways at once. So at the poles the arrow has to have zero length. Only for m = 0, where it doesn't turn at all, can there be anything at a pole.",
    "So on the axis you can only have m = 0. For l = 1 that's the cloud cos θ, thick above and below and empty on the level. For m = +1 or −1 it's sin θ, empty on the axis and thickest on the level.",
    "The amplitude can be plus in one place and minus in another. In between it has to pass through zero, and you never find the electron there. A cloud has l − |m| directions like that between its two poles. For l = 2 and m = 0 they're at 54.7° and 125.3°.",
    "What you count is the square. At 60° the amplitude of cos θ is ½, so you find the electron there a quarter as often as on the axis. None of this uses the pull of the proton. It's true around any center that looks the same from all sides.",
  ],
  see: {
    demo: { plot: "cloudshape" },
    guess: "Set l to 3 and m to 0, then to 1, 2 and 3. Each time, count the directions between 0° and 180° where there's nothing, leaving out the two ends. Guess first what that number does. Does it go up, go down, or stay at 3?",
    saw: "It goes down: 3, 2, 1, 0. That's l − m. The more of the angular momentum is around the axis, the fewer gaps there are between the poles, and the closer the cloud stays to the waist. And there's something at the two ends only for m = 0.",
  },
  plan: [
    "Read off l and m. On the axis there's something only for m = 0.",
    "Find the amplitude for the direction: cos θ or sin θ for l = 1, (3 cos² θ − 1)/2 for l = 2 and m = 0, and so on.",
    "To compare how often, square it. To find the gaps, set it to zero.",
    "For other shapes, use the recipe: next a = −a (l − m − b)(l − m − b − 1)/((b + 2)(b + 2 + 2m)).",
  ],
  say: {
    ask: "Why can you never find an electron with m = 1 straight above the nucleus?",
    points: ["m = 1 means the amplitude turns once as you go around the axis", "A point on the axis doesn't move when you turn everything", "So the amplitude there would have to turn and also stay the same", "Only zero can do both"],
    model: "Say I turn the whole atom about the vertical axis. A point straight above the nucleus stays where it is, so its amplitude can't change. But a state with m = 1 gets its phase turned along with it, because that's what m means. After half a turn the amplitude would have to be minus itself. Only zero is minus itself, so you never find the electron there.",
  },
  step: "In every direction",
  before: { lesson: "angular-momentum", what: "what a state with some l and m looks like from a tilted axis" },
  make: (r, level): Made | null => {
    const [deg, c] = r.pick(ANGLES), c2 = round(c * c, 6), s2 = round(1 - c2, 6), where = angleText(deg, c), N = r.pick([200, 400, 500, 800, 1000, 1200, 2000, 4000]);
    if (level === 1) {
      if (r.chance(0.4)) {
        const l = r.int(1, 3), m = r.int(-l, l), axis = r.pick(["vertical axis", "line through its poles", "axis along which m is measured"]), no = "No, its amplitude there is always zero", most = "Yes, more often than in any other direction", even = "Yes, as often as in any other direction";
        return {
          question: `An electron in an atom has l = ${l}, and its part along the ${axis === "vertical axis" ? "vertical" : "axis"} is m = ${partOf(m)}. Can you find it exactly on the ${axis}?`,
          right: m === 0 ? says(most, "For m = 0 the amplitude doesn't turn as you go around the axis, so it doesn't have to be zero there. In fact that's where it's largest, for every l above 0.") : says(no, `Going around the axis turns the amplitude ${Math.abs(m) === 1 ? "once" : times(Math.abs(m))}. But a point on the axis stays where it is, so its amplitude can't turn. It has to be zero.`),
          wrong: [
            { ...(m === 0 ? says(no, "That's true when m isn't zero. With m = 0 nothing has to turn on the axis.") : says(most, "That's true for m = 0. Here m isn't zero, and that leaves the axis empty.")), mistake: "wrong-shape" },
            { ...says(even, "That's true only for l = 0. Only those clouds look the same in all directions."), mistake: "wrong-shape" },
            { ...says(m === 0 ? "Only half the time, because otherwise it's on the level" : "Yes, half the time above and half below", m === 0 ? "It's spread out over many directions, not just two. The axis is the best one." : "Above and below are alike, that's true. But the amplitude is zero at both."), mistake: "counted-part" },
          ],
          solution: ["Turn everything about the axis. A point on it stays where it is, so its amplitude can't change.", `A state with m = ${partOf(m)} gets multiplied by e^(i m × angle).`, m === 0 ? "With m = 0 that factor is 1, so there's no conflict and the amplitude can be anything." : "For most angles that factor isn't 1, and only zero can be multiplied by it and stay the same.", m === 0 ? "The shapes cos θ, (3 cos² θ − 1)/2 and so on are all largest on the axis, where cos θ is 1." : "So the amplitude on the axis is zero, above and below."],
          sense: m === 0 ? "A cloud like this has two lobes along the axis." : "A cloud like this keeps away from the axis and wraps around it.",
          proof: () => { const on = Math.abs(toward(l, m, 0)); return on < 1e-9 ? no : [15, 40, 60, 75, 90].every((d) => Math.abs(toward(l, m, d)) < on) ? most : even; },
        };
      }
      const zero = r.chance(0.5), v = N * (zero ? c2 : s2), m = r.pick([1, -1]);
      if (Math.abs(v - Math.round(v)) > 1e-6) return null;
      return either(r, "times", `The amplitude goes as ${zero ? "cos θ" : "sin θ"}. What do you actually count?`, {
        question: `A p electron, l = 1, has m = ${zero ? "0" : partOf(m)} along the vertical. In many trials it is found ${num(N)} times in a small box ${zero ? "straight above the nucleus" : "on the level of the nucleus, at 90° from the vertical"}. How many times would you find it in an equal box at the same distance, but at ${where} from the vertical?`,
        right: { value: v, why: `The amplitude goes as ${zero ? "cos θ" : "sin θ"}, so the chance goes as ${zero ? `cos² θ = ${num(c2)}` : `sin² θ = 1 − ${num(c2)} = ${num(s2)}`}. ${num(N)} × ${num(zero ? c2 : s2)} = ${num(v)}.` },
        wrong: [
          miss(N * (zero ? s2 : c2), "wrong-shape", `That's the cloud with m = ${zero ? "+1 or −1" : "0"}, which is ${zero ? "empty on the axis" : "empty on the level"}.`, `${num(N)} × ${num(zero ? s2 : c2)} = ${num(N * (zero ? s2 : c2))}`),
          miss(N * Math.sqrt(zero ? c2 : s2), "amplitude-or-chance", "That uses the amplitude. The number of times you find it goes with the square.", `${num(N)} × ${num(Math.sqrt(zero ? c2 : s2))} = ${num(N * Math.sqrt(zero ? c2 : s2))}`),
          miss(N, "wrong-shape", "That would be true for an s electron, whose cloud is round. This one isn't."),
          miss(N * (zero ? 1 - Math.min(deg, 180 - deg) / 90 : Math.min(deg, 180 - deg) / 90), "evenly", "You let it change in proportion to the angle. It goes with the square of the cosine or the sine."),
        ],
        solution: [`For l = 1 and m = ${zero ? "0 the amplitude goes as cos θ. Straight above, that's 1." : `${partOf(m)} the size of the amplitude goes as sin θ. On the level, that's 1.`}`, `The chance goes with the square: ${zero ? `cos² θ = ${num(c2)}` : `sin² θ = 1 − cos² θ = ${num(s2)}`}.`, `So ${num(N)} × ${num(zero ? c2 : s2)} = ${num(v)} times.`],
        sense: zero ? "On the level it would be 0, because cos θ is 0 there." : "Close to the vertical it would be almost 0.",
        proof: () => (N * toward(1, zero ? 0 : m, deg) ** 2) / toward(1, zero ? 0 : m, zero ? 0 : 90) ** 2,
      });
    }
    if (level === 2) {
      const which = r.int(0, 3);
      if (which === 0) {
        const l = r.int(1, 6), m = r.int(0, l), v = l - m, sign = r.pick([1, -1]);
        if (v === 0) return null;
        return either(r, "", "How many times does the shape pass through zero between the two poles? Test your rule on l = 1.", {
          question: `An electron has l = ${l} and m = ${partOf(m * sign)}. Go from straight above the nucleus, 0°, to straight below, 180°. At how many angles in between, not counting the two ends, do you never find it?`,
          right: { value: v, why: `The number is l − |m| = ${l} − ${m} = ${v}.` },
          wrong: [
            miss(l, m ? "counted-part" : "off-by-one", "That's true for m = 0. Here part of the angular momentum is around the axis, and that leaves fewer gaps between the poles.", `l = ${l}`),
            miss(v + 2, "off-by-one", m ? "You counted the two ends too. You never find the electron there either, but the question leaves them out." : "You counted the two ends too, but since m is 0, that's where you find the electron most often."),
            miss(v - 1, "off-by-one", "That's one too few. Test the rule on l = 1 and m = 0: cos θ has one zero, at 90°."),
            miss(2 * l + 1, "wrong-shape", "That's how many different m there are for this l.", `2 × ${l} + 1 = ${2 * l + 1}`),
          ].filter((w) => (w.value as number) > 0),
          solution: [`For l = ${l}, the shape is made of products with ${l} ${l === 1 ? "factor" : "factors"} of height or distance from the axis.`, `${m ? `${m} of them ${m === 1 ? "is" : "are"} used up for going around, (x ± iy)${m > 1 ? raised(m) : ""}. ` : "Going around doesn't use up any, since m = 0. "}That leaves ${v}, which ${v === 1 ? "gives one zero" : `give ${v} zeros`} between the poles.`, `So there ${v === 1 ? "is one angle" : `are ${v} angles`} where you never find the electron.`],
          sense: "For the largest m there's no angle like that at all. That cloud lies around the waist in one piece.",
          proof: () => { let zeros = 0, last = 0; for (let d = 11; d < 170; d += 2) { const now = Math.sign(toward(l, m, d)); if (last && now && now !== last) zeros++; if (now) last = now; } return zeros; },
        });
      }
      if (which === 1) {
        const l = r.int(1, 5), odd = l % 2 === 1, m = r.int(-l, l), flips = "It has the same size but the opposite sign", keeps = "It has the same size and the same sign", atom = r.pick(["An electron in an atom", "An electron around a nucleus", l < 5 ? capital(letterWith(l, "electron")) : "An electron in a cloud"]);
        return {
          question: `${atom} has l = ${l} and m = ${partOf(m)}. Pick a place where the amplitude isn't zero. What's the amplitude at the opposite place, straight through the nucleus and just as far out on the other side?`,
          right: says(odd ? flips : keeps, `Going through the center flips the signs of x, y and z. The shape has ${l === 1 ? "one factor like that, so it flips too" : `${l} factors like that, and ${l} minus signs make ${odd ? "a minus" : "a plus"}`}.`),
          wrong: [
            { ...says(odd ? keeps : flips, `That's true for ${odd ? "even" : "odd"} l. The chance is the same on both sides either way, but the amplitude keeps track of the sign.`), mistake: "wrong-shape" },
            { ...says("It's zero, because the electron is only on one side", "The cloud is always the same on both sides, because the sign disappears when you square it."), mistake: "planet" },
            { ...says("It depends on m", "m decides how the cloud lies around the axis. The sign on the other side depends only on l."), mistake: "wrong-cause" },
          ],
          solution: ["Going through the center turns x into −x, y into −y and z into −z.", `For l = ${l}, each term of the shape has ${l} ${l === 1 ? "factor" : "factors"} like that.`, `${l === 1 ? "One minus sign makes" : `${l} minus signs make`} ${odd ? "a minus" : "a plus"}. So the amplitude ${odd ? "changes its sign" : "stays as it is"}.`, "This is called the parity of the state, odd or even."],
          sense: "You can't see this by finding the electron, because the squares are equal. It matters when two amplitudes add, as they do in a molecule.",
          proof: () => { const d = 37, here = toward(l, m, d), there = toward(l, m, 180 - d) * (m % 2 ? -1 : 1); return here * there < 0 ? flips : keeps; },
        };
      }
      const kind = which === 2 ? 0 : r.pick([1, 2]), a = (kind === 0 ? (3 * c2 - 1) / 2 : kind === 1 ? Math.sqrt(s2 * c2) * 2 : s2), v = 100 * a * a;
      // sin θ cos θ is largest at 45° and 135°. Nothing is left to compare there.
      if (v < 0.3 || (kind === 1 && c2 === 0.5)) return null;
      const shape = ["(3 cos² θ − 1)/2", "sin θ cos θ", "sin² θ"][kind], best = ["on the vertical axis", "at 45°, where it is found most often", "on the level, at 90°"][kind];
      return either(r, "%", "Work out the amplitude at this angle and at the place you're comparing it with. Then square.", {
        question: `A d electron has l = 2 and m = ${["0", "+1", "+2"][kind]} along the vertical. Its amplitude goes as ${shape}. How often do you find it at ${where}, as a percentage of what you find at the same distance ${best}?`,
        right: { value: v, why: kind === 0 ? `(3 × ${num(c2)} − 1)/2 = ${num(a)}, and on the axis it's 1. Square it to get ${num(a * a)}.` : kind === 1 ? `sin² θ cos² θ = ${num(s2)} × ${num(c2)} = ${num(s2 * c2)}, and at 45° it's ½ × ½ = ¼. The ratio is ${num(a * a)}.` : `sin² θ = 1 − ${num(c2)} = ${num(s2)}, and on the level it's 1. The chance is the square, ${num(a * a)}.` },
        wrong: [
          miss(100 * Math.abs(a), "amplitude-or-chance", kind === 2 ? "sin² θ is already the amplitude here. The chance is its square." : "That compares the amplitudes. The chance goes with the square.", `${num(Math.abs(a))} instead of ${num(a * a)}`),
          miss(100 * c2, "wrong-shape", "cos² θ is the p cloud with m = 0. This one is a d cloud.", `cos² θ = ${num(c2)}`),
          miss(100 * s2, "wrong-shape", "sin² θ is the chance for a p cloud with m = 1. This one is a d cloud.", `sin² θ = ${num(s2)}`),
          ...(kind === 1 ? [miss(100 * s2 * c2, "counted-part", "You still have to compare. At 45° the same product is ¼, not 1.", `${num(s2)} × ${num(c2)} = ${num(s2 * c2)}`)] : []),
        ],
        solution: [`The amplitude goes as ${shape}.`, kind === 0 ? `At this angle it's (3 × ${num(c2)} − 1)/2 = ${num(a)}. On the axis cos θ is 1, so it's 1.` : kind === 1 ? `Its square here is sin² θ × cos² θ = ${num(s2)} × ${num(c2)} = ${num(s2 * c2)}. At 45° it's ½ × ½ = 0.25.` : `At this angle it's ${num(s2)}. On the level it's 1.`, kind === 1 ? `The ratio is ${num(s2 * c2)} / 0.25 = ${num(a * a)}, or ${num(v)}%.` : `The chance goes with the square: ${num(a * a)}, or ${num(v)}%.`],
        sense: kind === 0 ? "At 54.7° there would be nothing, and on the level it's a quarter." : kind === 1 ? "On the axis and on the level there would be nothing." : "This cloud stays closer to the level than the p cloud with m = 1, because the sine comes in twice.",
        proof: () => 100 * (toward(2, kind, deg) / toward(2, kind, [0, 45, 90][kind])) ** 2,
      });
    }
    const which = r.int(0, 3);
    if (which === 0) {
      const who = r.pick(["An atom", "An ion in a crystal", "A molecule"]), v = 100 * s2;
      return either(r, "%", "Add the chances for the two clouds. The one along x goes as (x/r)², the one along y as (y/r)².", {
        question: `${who} has one electron in the p cloud along x and one in the p cloud along y. The p cloud along z is empty. How often do you find an electron in a direction at ${where} from the z axis, as a percentage of what you find at the same distance in the plane of x and y?`,
        right: { value: v, why: `The two chances add up to (x² + y²)/r², which is sin² θ = 1 − ${num(c2)} = ${num(s2)}, no matter where you are around the axis.` },
        wrong: [
          miss(100 * c2, "wrong-shape", "That's the cloud along z, and that one is empty.", `cos² θ = ${num(c2)}`),
          miss(100 * Math.sqrt(s2), "amplitude-or-chance", "That's the amplitude. The chance goes with the square.", `sin θ = ${num(Math.sqrt(s2))}`),
          miss(50 * s2, "counted-part", "You counted only one of the electrons here, but both of them in the plane.", `½ × ${num(s2)}`),
          miss(100, "wrong-shape", "All three p clouds together would be round, but one of them is missing here."),
        ],
        solution: ["The cloud along x has the amplitude x/r times the part for the distance, and the one along y has y/r.", "These are two different electrons, so their chances add: (x² + y²)/r².", `x² + y² = r² − z², so this is 1 − cos² θ = ${num(s2)}.`, `In the plane it's 1, so the answer is ${num(v)}%.`],
        sense: "If you put a third electron into the cloud along z, the sum is (x² + y² + z²)/r². That's 1 in every direction, so the atom is round. Nitrogen is like that.",
        proof: () => { const ring = (d: number) => { let sum = 0; for (let k = 0; k < 24; k++) { const phi = (k * Math.PI) / 12, sin = Math.sin((d * Math.PI) / 180); sum += (sin * Math.cos(phi)) ** 2 + (sin * Math.sin(phi)) ** 2; } return sum; }; return (100 * ring((Math.acos(c) * 180) / Math.PI)) / ring(90); },
      });
    }
    const four = which === 3, m = r.int(0, 6), l = m + (which === 1 ? 2 : 3), a2 = -((l - m) * (l - m - 1)) / (2 * (2 + 2 * m)), askA = r.chance(0.15);
    if (four && r.chance(0.5)) {
      const M = r.int(0, 5), L = M + 4, p = -(4 * 3) / (2 * (2 + 2 * M)), q = -(p * 2) / (4 * (4 + 2 * M)), big = r.chance(0.5), root = Math.sqrt(p * p - 4 * q), sq = (-p + (big ? root : -root)) / (2 * q), ang = (Math.atan(Math.sqrt(sq)) * 180) / Math.PI, otherAng = (Math.atan(Math.sqrt((-p + (big ? -root : root)) / (2 * q))) * 180) / Math.PI, front = M ? `(x + iy)${M > 1 ? raised(M) : ""} × ` : "";
      return either(r, "°", "Work out two numbers with the recipe. That leaves you with a quadratic equation for (ρ/z)².", {
        question: `A cloud has l = ${L} and m = ${M}. Its shape is ${front}(z⁴ + a₂ z² ρ² + a₄ ρ⁴), where ρ is the distance from the axis. The recipe is next a = −a × (${L - M} − b)(${L - M - 1} − b)/((b + 2)(b + 2 + ${2 * M})), starting with b = 0. There are two gaps between the axis and 90°. At what angle from the axis is the ${big ? "one farther from" : "one closer to"} the axis?`,
        right: { value: ang, why: `a₂ = ${num(p, 4)} and a₄ = ${num(q, 4)}. With t = (ρ/z)² the bracket is 1 ${plus(p, 4)} t + ${num(q, 4)} t² = 0, so t = ${num(sq)}, and the tangent of the angle is ${num(Math.sqrt(sq))}.` },
        wrong: [
          miss(otherAng, "wrong-shape", "That's the other gap. The quadratic equation has two answers."),
          miss((Math.atan(sq) * 180) / Math.PI, "stopped-early", `${num(sq)} is the square of the tangent. Take the square root first.`, `tan θ = ${num(sq)}`),
          miss((Math.atan(Math.sqrt(-1 / p)) * 180) / Math.PI, "counted-part", "You stopped after a₂. The last term, the one with ρ⁴, belongs in there too.", `1 ${plus(p, 4)} t = 0`),
        ],
        solution: [`b = 0: a₂ = −(4 × 3)/(2 × ${2 + 2 * M}) = ${num(p, 4)}.`, `b = 2: a₄ = −a₂ × (2 × 1)/(4 × ${4 + 2 * M}) = ${num(q, 4)}. After that there's no z left.`, `Divide by z⁴ and call (ρ/z)² t: 1 ${plus(p, 4)} t + ${num(q, 4)} t² = 0.`, `The two answers are t = ${num((-p - root) / (2 * q))} and t = ${num((-p + root) / (2 * q))}. We want the ${big ? "larger" : "smaller"} one.`, `ρ/z = √${num(sq)} = ${num(Math.sqrt(sq))} is the tangent of ${num(ang)}°.`],
        sense: `There are two more gaps below the level, the mirror images of these. That makes ${L} − ${M} = 4 in all.`,
        proof: () => solve((d) => toward(L, M, d), big ? (ang + otherAng) / 2 : 2, big ? 89 : (ang + otherAng) / 2),
      });
    }
    const front = m ? `(x + iy)${m > 1 ? raised(m) : ""} × ` : "", poly = l - m === 2 ? "(z² + a₂ ρ²)" : "(z³ + a₂ z ρ²)", ang = (Math.atan(Math.sqrt(-1 / a2)) * 180) / Math.PI;
    return either(r, askA ? "" : "°", askA ? `Put l − m = ${l - m} and b = 0 into the recipe.` : `Find a₂ first. Then the bracket is zero when (ρ/z)² = −1/a₂, and ρ/z is the tangent of the angle.`, {
      question: `A cloud has l = ${l} and m = ${m}, so its shape is ${front}${poly}, where ρ is the distance from the axis. The recipe is next a = −a × (l − m − b)(l − m − b − 1)/((b + 2)(b + 2 + 2m)), starting with 1 at b = 0. ${askA ? "What's a₂?" : `At what angle from the axis, below 90°, do you never find the electron${l - m === 3 ? ", apart from the level itself" : ""}?`}`,
      right: { value: askA ? a2 : ang, why: `a₂ = −(${l - m} × ${l - m - 1})/(2 × ${2 + 2 * m}) = ${num(a2, 4)}.${askA ? "" : ` The bracket is zero when (ρ/z)² = ${num(-1 / a2, 4)}. So the tangent is ${num(Math.sqrt(-1 / a2), 4)} and the angle is ${num(ang)}°.`}` },
      wrong: askA ? [
        miss(-a2, "upside-down", "You left out the minus sign. The next term has to have the opposite curvature, so that the two cancel.", `(${l - m} × ${l - m - 1})/(2 × ${2 + 2 * m})`),
        miss(-((l * (l - 1)) / (2 * (2 + 2 * m))), m ? "counted-part" : "off-by-one", `You put in l = ${l}. But ${m === 1 ? "one" : m} of the factors ${m === 1 ? "is" : "are"} used up for going around, and ${l - m} are left.`, `−(${l} × ${l - 1})/(2 × ${2 + 2 * m})`),
        miss(-((l - m) * (l - m - 1)) / 4, m ? "counted-part" : "off-by-one", "You left out the 2m on the bottom. It's there because the factor for going around changes with ρ too.", `−(${l - m} × ${l - m - 1})/(2 × 2)`),
        miss(a2 * 2, "off-by-one", "There are two factors on the bottom, b + 2 and b + 2 + 2m. You used only one of them.", `−(${l - m} × ${l - m - 1})/${2 + 2 * m}`),
      ] : [
        miss((Math.atan(-1 / a2) * 180) / Math.PI, "stopped-early", `${num(-1 / a2, 4)} is the square of ρ/z. Take the square root before you look for the angle.`, `tan θ = ${num(-1 / a2, 4)}`),
        miss(90 - ang, "upside-down", "You used z/ρ for the tangent. The angle is measured from the axis, so ρ is on top.", `tan θ = ${num(Math.sqrt(-a2), 4)}`),
        ...(m ? [miss((Math.atan(Math.sqrt(4 / ((l - m) * (l - m - 1)))) * 180) / Math.PI, "counted-part", "You left out the 2m on the bottom. It's there because the factor for going around changes with ρ too.", `a₂ = −(${l - m} × ${l - m - 1})/4`)] : [miss(60, "evenly", "The gaps aren't spaced evenly over the angles.")]),
      ],
      solution: [`With b = 0, the recipe gives a₂ = −(${l - m} × ${l - m - 1})/(2 × (2 + ${2 * m})) = ${num(a2, 4)}.`, `The next number has a factor of zero, so the list stops here.`, ...(askA ? [`So the shape is ${front}(${l - m === 2 ? "z²" : "z³"} ${plus(a2)} ${l - m === 2 ? "" : "z "}ρ²).`] : [`${l - m === 3 ? "Divide by z. " : ""}The bracket is zero when z² = ${num(-a2, 4)} ρ², so (ρ/z)² = ${num(-1 / a2, 4)}.`, `ρ/z is the tangent of the angle: √${num(-1 / a2, 4)} = ${num(Math.sqrt(-1 / a2), 4)}, which gives ${num(ang)}°.`])],
      sense: m ? "The more of the angular momentum is around the axis, the closer this gap moves to the level." : `You've seen this shape before. It's the one from the hidden spin ${l}.`,
      proof: () => { const d = solve((x) => toward(l, m, x), m > 4 ? 25 : 8, l - m === 3 ? 86 : 89.5); return askA ? -1 / Math.tan((d * Math.PI) / 180) ** 2 : d; },
    });
  },
};

/** The clouds in the order in which they fill, with n and l. */
const ORDER = [[1, 0], [2, 0], [2, 1], [3, 0], [3, 1], [4, 0], [3, 2], [4, 1], [5, 0], [4, 2], [5, 1], [6, 0], [4, 3], [5, 2], [6, 1]] as const;
/** Atoms in which every cloud that has been begun is full. */
const FULL = [["beryllium", 4], ["neon", 10], ["magnesium", 12], ["argon", 18], ["calcium", 20], ["zinc", 30], ["krypton", 36], ["strontium", 38], ["cadmium", 48], ["xenon", 54], ["barium", 56], ["mercury", 80], ["radon", 86]] as const;
const filledUp = (z: number): (readonly [number, number])[] => { const out: (readonly [number, number])[] = []; let left = z; for (const [n, l] of ORDER) { if (left <= 0) break; out.push([n, l]); left -= 4 * l + 2; } return out; };
/** Every single electron of such an atom: n, l, m and the spin. */
const everyElectron = (z: number): { n: number; l: number; m: number; up: boolean }[] => filledUp(z).flatMap(([n, l]) => Array.from({ length: 2 * l + 1 }, (_, k) => k - l).flatMap((m) => [true, false].map((up) => ({ n, l, m, up }))));

const addresses: Idea = {
  id: "addresses", name: "n, l, m and the spin",
  spot: "You're asked which states exist, how many there are, how many electrons fit, or how many gaps a cloud has.",
  teach: [
    "Think of a tall hotel where every floor is wider than the one below. The floor is n. Each floor has corridors numbered l = 0, 1, 2 and so on, and floor n has exactly n of them, so the last one is number n − 1. Corridor l has 2l + 1 rooms, numbered m from −l to l. And every room has two beds, spin up and spin down.",
    "So floor 1 has one corridor with one room, which makes two beds. Floor 2 has corridor 0 with one room and corridor 1 with three, so it has four rooms and eight beds. Floor 3 has 1 + 3 + 5 = 9 rooms and 18 beds.",
    "The letters are just names for the corridors: s, p, d and f for 0, 1, 2 and 3. So 2d is a room that was never built, because floor 2 ends with corridor 1.",
    "You can also read the picture off an address. On the way out from the nucleus, the cloud has n − l − 1 gaps. The clouds with lobes, like the p clouds along x, y and z, also have l surfaces through the nucleus where you never find the electron. Together that always makes n − 1.",
  ],
  see: {
    demo: { plot: "nearcore" },
    guess: "Here are 3s, 3p and 3d together. In each curve, look for distances where it touches zero, not counting the nucleus. How many will each one have? Will it be the same number, since all of them have n = 3, or fewer and fewer?",
    saw: "There are two for 3s, near 2 and 7, one for 3p, at 6, and none for 3d. That's n − l − 1. The gaps that are missing in the distance have gone into the shape: a 3p cloud with two lobes has one empty surface through the nucleus, and a 3d cloud with lobes has two.",
  },
  plan: [
    "Turn the letter into l: s, p, d, f are 0, 1, 2, 3.",
    "Check the limits: l at most n − 1, and m from −l to l.",
    "Count the rooms: 2l + 1 for each l, and n² for a whole level.",
    "If the question is about electrons, count each room twice, for the spin.",
  ],
  say: {
    ask: "Why is there a 3d state but no 2d state?",
    points: ["d means l = 2", "Going around costs energy, so near the nucleus u can only start out as r³", "In level n the list of powers stops at r^n", "So n has to be at least l + 1 = 3"],
    model: "The letter d stands for l = 2, so the electron has a good amount of angular momentum. That keeps it away from the nucleus, and its curve u can only start with the third power of r. But in level 2 the list of powers has to stop at the second one, or the wave runs off. A list can't stop before it starts. So the first d state is in level 3.",
  },
  step: "An address for every electron",
  before: { lesson: "identical-particles", what: "that no two electrons can be in the same state" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const which = r.int(0, 3);
      if (which === 0) {
        const bad = r.pick([[1, 1], [1, 2], [2, 2], [3, 3], [2, 3], [1, 3]] as const), good = r.some([[1, 0], [2, 0], [2, 1], [3, 0], [3, 1], [3, 2], [4, 0], [4, 1], [4, 2], [4, 3], [5, 0], [5, 2], [5, 3], [6, 1], [6, 2]] as const, 3), why = (n: number, l: number) => `Here n is ${n} and l is ${l}. ${l === 0 ? "l = 0 exists in every level." : `In this level l can go up to ${n - 1}, so it exists.`}`;
        return {
          question: r.pick(["Which of these electron states doesn't exist?", "Somebody wrote down four kinds of clouds, but one of them is impossible. Which one?", "A list of electron states has one misprint in it. Which entry is impossible?"]),
          right: says(called(bad), `The letter ${LETTERS[bad[1]]} means l = ${bad[1]}, but in level ${bad[0]}, l only goes up to ${bad[0] - 1}.`),
          wrong: good.map(([n, l]) => ({ ...says(name(n, l), why(n, l)), mistake: "limits-of-l" })),
          solution: ["The letters s, p, d and f mean l = 0, 1, 2 and 3.", "l has to be smaller than n, because the list of powers starts at l + 1 and stops at n.", `In ${called(bad)}, l is ${bad[1]} and n is ${bad[0]}, so it can't exist.`],
          sense: `The first ${LETTERS[bad[1]]} state is ${name(bad[1] + 1, bad[1])}.`,
          proof: () => { for (const [n, l] of [bad, ...good]) { let found = false; for (let k = 0; k < n; k++) if (k === l) found = true; if (!found) return name(n, l); } return ""; },
        };
      }
      const n = r.int(1, 7), l = r.int(0, Math.min(3, n - 1)), room = 2 * l + 1;
      if (which === 1) return either(r, "electrons", "How many values of m are there for this l? Then count each cloud twice, for the spin.", {
        question: `How many electrons ${r.pick(["fit into", "can go into", "does it take to fill"])} the ${name(n, l)} states of an atom?`,
        right: { value: 2 * room, why: l ? `${LETTERS[l]} means l = ${l}. There are 2 × ${l} + 1 = ${room} clouds, with two electrons in each.` : "s means l = 0. There's one cloud, and it holds two electrons." },
        wrong: [
          miss(room, "counted-part", l ? "That's the number of clouds. Each one has room for two electrons, one for each spin." : "That's the number of clouds. The one cloud has room for two electrons, one for each spin.", `2 × ${l} + 1 = ${room}`),
          miss(2 * n * n, "wrong-shape", `That's the whole level ${n}, with every l in it.`, `2 × ${n}² = ${2 * n * n}`),
          l ? miss(4 * l, "off-by-one", "You used 2l for the number of clouds. It's 2l + 1. Test it on s, where there is one.") : miss(6, "wrong-shape", "Six electrons fit into p states, because those have three clouds. An s state has only one."),
          miss(2 * n, "wrong-shape", "This number doesn't depend on the level n. It depends on l."),
        ],
        solution: [`The letter ${LETTERS[l]} means l = ${l}.`, l ? `m runs from −${l} to ${l}, which makes 2 × ${l} + 1 = ${room} clouds.` : "m can only be 0, so there's one cloud.", `Each cloud has room for spin up and spin down: 2 × ${room} = ${2 * room} electrons.`],
        sense: "For s, p, d and f it's 2, 6, 10 and 14. Those are the widths of the blocks in the periodic table.",
        proof: () => { let count = 0; for (let m = -l; m <= l; m++) for (const _ of ["up", "down"]) count += _ ? 1 : 0; return count; },
      });
      const spin = which === 2, v = n * n * (spin ? 2 : 1);
      return either(r, spin ? "states" : "clouds", "l goes from 0 to n − 1, and each l has 2l + 1 different m.", {
        question: spin ? `How many different states does level ${n} of hydrogen have, counting both directions of the spin?` : `How many different clouds does level ${n} of hydrogen have? Ignore the spin.`,
        right: { value: v, why: `${Array.from({ length: n }, (_, k) => 2 * k + 1).join(" + ")} = ${n * n}${spin ? `, and twice that is ${v}` : ""}.` },
        wrong: [
          miss(spin ? n * n : 2 * n * n, spin ? "counted-part" : "wrong-shape", spin ? "That's the number of clouds. Each one comes with spin up and with spin down." : "That counts each cloud twice, for the two spins. Here we're ignoring the spin.", `${spin ? `${n}²` : `2 × ${n}²`}`),
          miss((2 * n - 1) * (spin ? 2 : 1), "counted-part", `That's only the largest l, which is ${n - 1}. The smaller values of l belong to the level too.`, `2 × ${n - 1} + 1 = ${2 * n - 1}`),
          miss(((n + 1) ** 2) * (spin ? 2 : 1), "limits-of-l", `You let l go up to ${n}. It stops at n − 1 = ${n - 1}.`),
          miss(n * (spin ? 2 : 1), "counted-part", "You counted one cloud for each l, but there are 2l + 1."),
        ],
        solution: [`l can be ${n === 1 ? "only 0" : listed(Array.from({ length: n }, (_, k) => String(k)))}.`, `Each l has 2l + 1 clouds: ${Array.from({ length: n }, (_, k) => 2 * k + 1).join(" + ")} = ${n * n}.`, spin ? `Each cloud comes with two spins: 2 × ${n * n} = ${v}.` : "That's always n²."],
        sense: "If you add up the odd numbers starting from 1, you always get a square.",
        proof: () => { let count = 0; for (let l = 0; l < n; l++) for (let m = -l; m <= l; m++) count += spin ? 2 : 1; return count; },
      });
    }
    if (level === 2) {
      const which = r.int(0, 3), n = r.int(2, 7), l = r.int(0, Math.min(4, n - 1));
      if (which === 0) {
        const v = n - l - 1;
        if (v === 0) return null;
        return either(r, "", "Test your rule on 1s, which has no gap, and on 2s, which has one.", {
          question: `At how many distances from the nucleus do you never find a ${name(n, l)} electron of hydrogen, in any direction? Don't count the nucleus itself.`,
          right: { value: v, why: `n − l − 1 = ${n} − ${l} − 1 = ${v}.` },
          wrong: [
            miss(n - l, "off-by-one", "That's one too many. If you count this way, 1s would have a gap, and it has none.", `${n} − ${l} = ${n - l}`),
            miss(n - 1, "counted-part", `That's true for l = 0. Here ${l} of those ${n - 1} ${l === 1 ? "is a surface" : "are surfaces"} through the nucleus.`, `${n} − 1 = ${n - 1}`),
            miss(n, "off-by-one", "That's the number of the level."),
            miss(l, "wrong-shape", "Those are the empty surfaces through the nucleus, which belong to the shape. The question asks for distances."),
          ].filter((w) => (w.value as number) > 0),
          solution: [`${name(n, l)} means n = ${n} and l = ${l}.`, `The powers in u go from l + 1 = ${l + 1} to n = ${n}. Take r${l ? raised(l + 1) : ""} out in front, and you're left with a sum whose highest power is ${v}.`, `That sum is zero at ${v} ${v === 1 ? "distance" : "distances"}.`],
          sense: `The gaps separate ${v + 1} shells where you do find the electron.`,
          proof: () => drawn(-1 / (n * n), l, 1, 2.5 * n * n + 4).zeros.length,
        });
      }
      if (which === 1) {
        const m = r.int(0, n - 1), sign = r.pick([1, -1]), v = 2 * (n - m), spinless = r.chance(0.3), out = spinless ? v / 2 : v;
        return either(r, "states", `Which values of l allow this m? l has to be at least ${m}.`, {
          question: `How many states of level ${n} have m = ${partOf(m * sign)}? ${spinless ? "Count only those with spin up." : "Count both directions of the spin."}`,
          right: { value: out, why: `l has to be at least ${m} and at most ${n - 1}. That makes ${n - m} ${n - m === 1 ? "cloud" : "clouds"}${spinless ? "" : `, with two spins each: ${v}`}.` },
          wrong: [
            miss(spinless ? v : v / 2, spinless ? "wrong-shape" : "counted-part", spinless ? "That counts both spins." : "Each of those clouds comes with two spins.", `${n - m}${spinless ? " × 2" : ""}`),
            miss(spinless ? n : 2 * n, "limits-of-l", `You let every l have this m. But m can't be larger than l, so l has to be at least ${m}.`, `l from 0 to ${n - 1}`),
            miss(out + (spinless ? 1 : 2), "off-by-one", `l stops at n − 1 = ${n - 1}.`),
            miss((spinless ? 1 : 2) * (2 * m + 1), "wrong-shape", "That's how many values of m one l has. Here m is given, and you count the values of l."),
          ],
          solution: [`In level ${n}, l goes from 0 to ${n - 1}.`, `m = ${partOf(m * sign)} is possible only if l is at least ${m}: ${listed(Array.from({ length: n - m }, (_, k) => `l = ${m + k}`))}.`, `That makes ${n - m} ${n - m === 1 ? "cloud" : "clouds"}${spinless ? "" : `, and with both spins ${v} states`}.`],
          sense: `If you add up both spins for every m from −${n - 1} to ${n - 1}, you get all ${2 * n * n} states of the level.`,
          proof: () => { let count = 0; for (let a = 0; a < n; a++) for (let b = -a; b <= a; b++) if (b === m * sign) count += spinless ? 1 : 2; return count; },
        });
      }
      if (which === 2) {
        const gaps = r.int(0, 4), L = r.int(0, 3), v = gaps + L + 1;
        return either(r, "", "Add the gaps in the distance and the empty surfaces through the nucleus. Together that's n − 1.", {
          question: `A cloud of hydrogen has the letter ${LETTERS[L]} and ${gaps === 0 ? "no gaps" : gaps === 1 ? "one gap" : `${gaps} gaps`} on the way out from the nucleus. (A gap is a distance where you never find the electron.) Which level n does it belong to?`,
          right: { value: v, why: `The gaps are n − l − 1 = ${gaps}, and ${LETTERS[L]} means l = ${L}. So n = ${gaps} + ${L} + 1 = ${v}.` },
          wrong: [
            miss(gaps + 1, L ? "counted-part" : "off-by-one", L ? `That would be true for an s cloud. Here you have to add l = ${L} as well.` : "Count again: 1s has no gap.", `${gaps} + 1 = ${gaps + 1}`),
            miss(gaps + L, "off-by-one", "That's one too few. Test it on 1s: no gaps and l = 0, but n = 1.", `${gaps} + ${L} = ${gaps + L}`),
            miss(gaps + L + 2, "off-by-one", "That's one too many. Test it on 1s: no gaps and l = 0, but n = 1."),
            miss(L + 1, "counted-part", "That's the lowest level that has this letter. Each gap moves you one level higher."),
          ].filter((w) => (w.value as number) > 0),
          solution: [`${LETTERS[L]} means l = ${L}.`, `The number of gaps is n − l − 1. So ${gaps} = n − ${L} − 1.`, `n = ${gaps} + ${L} + 1 = ${v}.`],
          sense: `So it's the ${name(v, L)} cloud.`,
          proof: () => { for (let k = L + 1; k < 12; k++) if (drawn(-1 / (k * k), L, 1, 2.5 * k * k + 4).zeros.length === gaps) return k; return -1; },
        });
      }
      const above = r.int(0, Math.min(3, n - 1)), v = 2 * (n * n - above * above);
      if (!above) return null;
      return either(r, "states", "Count the whole level. Then subtract the ones with a smaller l.", {
        question: `How many states of level ${n} have l = ${above} or more? Count both directions of the spin.`,
        right: { value: v, why: `The whole level has 2 × ${n * n} = ${2 * n * n}. The ones with a smaller l are 2 × ${above * above} = ${2 * above * above}. That leaves ${v}.` },
        wrong: [
          miss(v / 2, "counted-part", "That's the number of clouds. Each one comes with two spins.", `${n * n} − ${above * above} = ${v / 2}`),
          miss(2 * n * n - 2 * (above + 1) ** 2, "off-by-one", `You subtracted l = ${above} as well, but the question says “or more”.`),
          miss(2 * (2 * above + 1), "counted-part", `Those are only the ones with l = ${above}.`, `2 × (2 × ${above} + 1) = ${2 * (2 * above + 1)}`),
          miss(2 * n * n, "wrong-shape", "That's the whole level."),
        ].filter((w) => (w.value as number) > 0),
        solution: [`Level ${n} has n² = ${n * n} clouds in all.`, `With l below ${above} there ${above === 1 ? "is just 1" : `are ${Array.from({ length: above }, (_, k) => 2 * k + 1).join(" + ")} = ${above * above}`}.`, `That leaves ${n * n} − ${above * above} = ${v / 2} clouds, and with the spin ${v} states.`],
        sense: `For l = ${above} to ${n - 1} that's ${Array.from({ length: n - above }, (_, k) => 2 * (2 * (above + k) + 1)).join(" + ")}.`,
        proof: () => { let count = 0; for (let a = above; a < n; a++) for (let b = -a; b <= a; b++) count += 2; return count; },
      });
    }
    const which = r.int(0, 2), [atom, z] = r.pick(FULL), all = filledUp(z), text = all.map(([n, l]) => `${name(n, l)}${raised(4 * l + 2)}`).join(" ");
    if (which < 2) {
      const byL = which === 0, M = r.pick([0, 1, -1, 2, -2]), L = r.int(0, 2), fits = (e: { l: number; m: number }) => (byL ? e.l === L : e.m === M), v = everyElectron(z).filter(fits).length;
      if (!v) return null;
      const shells = all.filter(([, l]) => (byL ? l === L : l >= Math.abs(M))), names = shells.map(([n, l]) => name(n, l));
      return either(r, "electrons", byL ? `Which of these clouds have l = ${L}? All of them are full.` : `A full set of clouds has every m from −l to l, each with two spins. Which values of l allow m = ${partOf(M)}?`, {
        question: `${capital(atom)} has ${z} electrons, and every kind of cloud it has started is full: ${text}. How many of its electrons have ${byL ? `l = ${L}` : `m = ${partOf(M)}`}?`,
        right: { value: v, why: byL ? `l = ${L} means the ${LETTERS[L]} electrons: ${listed(names)}, with ${4 * L + 2} in each set. That makes ${v}.` : `Every full set with l at least ${Math.abs(M)} has two of them, one for each spin. Here that's ${listed(names)}: 2 × ${names.length} = ${v}.` },
        wrong: [
          miss(byL ? shells.length : v / 2, "counted-part", byL ? "That's how many sets like that there are. Each one holds more than one electron." : "Each of those clouds holds two electrons, one for each spin.", many(names.length, "set")),
          miss(byL ? shells.length * 2 : 2 * all.length, byL ? "counted-part" : "limits-of-l", byL ? `You counted one cloud for each set. For l = ${L} there are ${2 * L + 1}.` : `You counted every set, but an electron with l below ${Math.abs(M)} can't have m = ${partOf(M)}.`, byL ? `2 × ${shells.length}` : `2 × ${all.length} = ${2 * all.length}`),
          miss(byL ? 4 * L + 2 : 2, "counted-part", byL ? `That's only one set. There ${names.length === 1 ? "is" : "are"} ${names.length}.` : "That's only one set."),
          ...(byL ? [miss(everyElectron(z).filter((e) => e.l >= L).length, "wrong-shape", "You counted the larger values of l as well.")] : M ? [miss(2 * v, "wrong-shape", `You counted m = ${Math.abs(M)} and m = −${Math.abs(M)} together.`)] : []),
          miss(z, "wrong-shape", "That's all of its electrons."),
        ],
        solution: [`The clouds are ${text}.`, byL ? `l = ${L} is the letter ${LETTERS[L]}. So you want ${listed(names)}.` : `m = ${partOf(M)} needs an l of at least ${Math.abs(M)}. So you want ${listed(names)}.`, byL ? `Each set has 2 × ${2 * L + 1} = ${4 * L + 2} electrons.` : "Each full set has every m once, with two spins, so two of its electrons have this m.", `${names.length} × ${byL ? 4 * L + 2 : 2} = ${v}.`],
        sense: byL ? "If you add up the numbers for every l, you should get all the electrons of the atom." : `${M ? `Just as many have m = ${partOf(-M)}.` : "For every other m, there are as many electrons with plus as with minus."} So full sets of clouds have no angular momentum in total.`,
        // Give the electrons their places one by one, from the lowest cloud up, and look at each.
        proof: () => { let count = 0, left = z; for (const [, l] of ORDER) for (let m = -l; m <= l; m++) for (let spin = 0; spin < 2; spin++) if (left > 0) { left--; if (fits({ l, m })) count++; } return count; },
      });
    }
    const beds = r.pick([3, 4, 1]), n = r.int(1, 5), upto = r.chance(0.5), clouds = upto ? (n * (n + 1) * (2 * n + 1)) / 6 : n * n, v = beds * clouds;
    return either(r, "", "The clouds stay the same. Only the number of places in each one changes.", {
      question: `Suppose the spin of the electron had ${beds === 1 ? "only one position" : `${beds} positions`} instead of two, but the exclusion principle still held and the clouds were the same as before. How many electrons would ${upto && n > 1 ? `levels 1 to ${n} hold together` : `level ${n} hold`}?`,
      right: { value: v, why: `${upto && n > 1 ? `The levels have ${Array.from({ length: n }, (_, k) => (k + 1) ** 2).join(" + ")} = ${clouds} clouds` : `Level ${n} has ${n * n} ${n === 1 ? "cloud" : "clouds"}`}, and each would hold ${beds}. That makes ${v}.` },
      wrong: [
        miss(2 * clouds, "wrong-shape", "That's our world, with two electrons in each cloud.", `2 × ${clouds} = ${2 * clouds}`),
        miss(beds * (upto ? (n * (n + 1)) / 2 : n), "counted-part", "You counted one cloud for each l, but there are 2l + 1."),
        ...(beds > 1 ? [miss(clouds, "counted-part", `That's the number of clouds. Each would hold ${beds} electrons.`)] : []),
        ...(upto && n > 1 ? [miss(beds * n * n, "counted-part", `That's only level ${n}. The levels below it are full too.`, `${beds} × ${n * n} = ${beds * n * n}`)] : [miss(beds * (2 * n - 1), "counted-part", `That's only the clouds with the largest l.`)]),
        miss(beds * clouds * 2, "wrong-shape", "You also multiplied by our two spins, but they don't exist in this story."),
      ],
      solution: ["The clouds come from the pull of the proton and don't depend on the spin.", upto && n > 1 ? `Level k has k² clouds: ${Array.from({ length: n }, (_, k) => (k + 1) ** 2).join(" + ")} = ${clouds}.` : `Level ${n} has ${n}² = ${n * n} of them.`, `The exclusion principle allows one electron for each position of the spin, so there's room for ${beds} in each cloud: ${beds} × ${clouds} = ${v}.`],
      sense: beds === 1 ? "Then helium's second electron would have to go into level 2, and helium would react the way lithium does." : `The first element with a full shell would be number ${beds}, not helium.`,
      proof: () => { let count = 0; for (let k = upto ? 1 : n; k <= n; k++) for (let l = 0; l < k; l++) for (let m = -l; m <= l; m++) count += beds; return count; },
    });
  },
};

/** The outermost electron: atom, charge of the nucleus, level, letter, energy in eV that it takes to remove it. Measured values. */
const OUTER = [["lithium", 3, 2, "s", 5.39], ["beryllium", 4, 2, "s", 9.32], ["boron", 5, 2, "p", 8.3], ["carbon", 6, 2, "p", 11.26], ["nitrogen", 7, 2, "p", 14.53], ["oxygen", 8, 2, "p", 13.62], ["fluorine", 9, 2, "p", 17.42], ["neon", 10, 2, "p", 21.56], ["sodium", 11, 3, "s", 5.14], ["magnesium", 12, 3, "s", 7.65], ["aluminum", 13, 3, "p", 5.99], ["silicon", 14, 3, "p", 8.15], ["phosphorus", 15, 3, "p", 10.49], ["chlorine", 17, 3, "p", 12.97], ["argon", 18, 3, "p", 15.76], ["potassium", 19, 4, "s", 4.34], ["calcium", 20, 4, "s", 6.11], ["rubidium", 37, 5, "s", 4.18], ["cesium", 55, 6, "s", 3.89]] as const;
/** One electron outside full inner shells, in atoms and ions: charge, level, electrons further in, measured energy in eV. */
const ALONE = [["lithium", 3, 2, 2, 5.39], ["beryllium", 4, 2, 2, 18.2], ["boron", 5, 2, 2, 37.9], ["carbon", 6, 2, 2, 64.5], ["sodium", 11, 3, 10, 5.14], ["magnesium", 12, 3, 10, 15], ["aluminum", 13, 3, 10, 28.4], ["potassium", 19, 4, 18, 4.34], ["calcium", 20, 4, 18, 11.9], ["rubidium", 37, 5, 36, 4.18], ["strontium", 38, 5, 36, 11], ["cesium", 55, 6, 54, 3.89], ["barium", 56, 6, 54, 10]] as const;
/** Two electrons and nothing else: what it takes to remove the first of them. Measured, in eV. */
const PAIR = [["lithium", 3, 75.6], ["beryllium", 4, 153.9], ["boron", 5, 259.4], ["carbon", 6, 392.1], ["nitrogen", 7, 552.1], ["oxygen", 8, 739.3]] as const;
const HEAVY = [["aluminum", 13], ["calcium", 20], ["titanium", 22], ["chromium", 24], ["iron", 26], ["cobalt", 27], ["nickel", 28], ["copper", 29], ["zinc", 30], ["bromine", 35], ["zirconium", 40], ["molybdenum", 42], ["silver", 47], ["vanadium", 23], ["manganese", 25], ["gallium", 31], ["selenium", 34], ["strontium", 38]] as const;
const HEAVIER = [["molybdenum", 42], ["silver", 47], ["tin", 50], ["barium", 56], ["tungsten", 74], ["platinum", 78], ["gold", 79], ["lead", 82], ["uranium", 92]] as const;

const hiddenCharge: Idea = {
  id: "hidden-charge", name: "How much of the nucleus an electron feels",
  spot: "An atom has more than one electron, or a nucleus with more than one charge. You're asked how tightly an electron is held, or how much the others shield it from the nucleus.",
  teach: [
    "Stand in a crowd around a fire. The people between you and the fire keep the heat off you. The ones behind you make no difference, and the ones next to you hardly any. With the pull of a nucleus it's the same, and Gauss's law makes it exact: a round cloud of electrons farther in cancels its whole charge, and a cloud farther out cancels nothing.",
    "So first ask how much charge is left. A bare nucleus with the charge Z holds a single electron in level n with 13.6 × Z²/n². In sodium, the ten inner electrons shield ten of the eleven charges. That leaves 1, and in level 3 it would hold the electron with 13.6 ÷ 9 = 1.5 eV.",
    "But the measured value is 5.1 eV. So the electron feels more than one charge, about 1.8 on average, because now and then it dives inside, where the nucleus isn't shielded. You get that number by going backward: Z = n × √(5.1 ÷ 13.6).",
    "Electrons in the same shell are like people next to each other, so they shield very little. That's why electrons are held tighter and tighter from lithium to neon, even though the shell is the same.",
  ],
  see: {
    demo: { plot: "takeone" },
    guess: "Step from lithium, number 3, to neon, number 10. All these atoms are filling the same shell. Will the energy to remove one electron stay about the same, go down because they push on each other, or go up? And by how much?",
    saw: "It goes up, from 5.4 to 21.6 eV, with small dips at boron and oxygen. Each step adds one charge to the nucleus, and the new electron next to the others shields little of it. At sodium it falls back to 5.1, because there ten electrons are farther in.",
  },
  plan: [
    "How many electrons are farther in most of the time? Subtract them from the charge of the nucleus.",
    "The energy to remove an electron is 13.6 × Z²/n², where Z is the charge that's left.",
    "To go backward from a measured energy, use Z = n × √(energy ÷ 13.6).",
    "Compare with the real atom. Diving inside makes the electron more tightly held than the simple estimate says.",
  ],
  say: {
    ask: "Sodium has eleven charges in its nucleus. Why does it give away its last electron so easily?",
    points: ["Ten electrons are farther in and shield ten of the charges", "So most of the time the last one feels a single charge", "It's also in level 3, far out", "Now and then it dives in, so it's held a little more tightly than that"],
    model: "Because the last electron hardly ever gets to feel those eleven charges. Ten electrons are farther in, and from outside they cancel ten of the eleven. What's left is about the pull of one proton, and the electron is in the third level, far out. Now and then it dives through the inner cloud and gets pulled harder, but that isn't enough to change much. It only takes about 5 eV to pull it off.",
  },
  step: "Test it on helium",
  before: { lesson: "gauss-law", what: "that a round cloud of charge acts from its center on everything outside it, and does nothing to what's inside it" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const n = r.pick([1, 1, 2, 3, 4]);
      if (r.chance(0.4)) {
        const [atom, z, m, inner, real] = r.pick(ALONE), left = z - inner, v = (RY * left * left) / (m * m), all = `${inner + 1} electrons`, state = left === 1 ? `${capital(atom)} has ${all}.` : `${capital(an(atom))} atom has lost ${left === 2 ? "one electron" : `${left - 1} electrons`} and has ${all} left. Its nucleus has the charge ${z}.`;
        return either(r, "eV", `How much charge is left? Then use 13.6 ÷ n² with n = ${m}.`, {
          question: `${state} The last one is alone in level ${m}. Suppose the other ${inner} always shielded exactly ${inner} of the ${z} charges of the nucleus. How much energy would it take to remove that last one?`,
          right: { value: v, why: `${z} − ${inner} = ${left} ${left === 1 ? "charge is left, just like in hydrogen" : "charges are left"}. In level ${m} that gives 13.6 ${left > 1 ? `× ${left * left} ` : ""}/ ${m * m} = ${num(v)} eV.` },
          wrong: [
            miss((RY * z * z) / (m * m), "full-charge", `You used all ${z} charges, but ${inner} of them are shielded.`, `13.6 × ${z}² / ${m * m} = ${num((RY * z * z) / (m * m))}`),
            miss(RY * left * left, "counted-part", `That's for level 1. This electron is in level ${m}.`),
            miss((RY * left * left) / m, "evenly", "The energy goes as 1/n², not as 1/n.", `13.6 ${left > 1 ? `× ${left * left} ` : ""}/ ${m} = ${num((RY * left * left) / m)}`),
            ...(left > 1 ? [miss((RY * left) / (m * m), "evenly", "You have to square the charge that's left.", `13.6 × ${left} / ${m * m} = ${num((RY * left) / (m * m))}`)] : []),
          ],
          solution: [`The charge that's left is ${z} − ${inner} = ${left}.`, `So the electron is held with 13.6 ${left > 1 ? `× ${left}² ` : ""}÷ n² eV${left === 1 ? ", just like in hydrogen" : ""}.`, `For n = ${m} that's 13.6 ${left > 1 ? `× ${left * left} ` : ""}/ ${m * m} = ${num(v)} eV.`],
          sense: `The measured value is ${num(real)} eV. It's higher because the electron dives through the inner clouds now and then.`,
          proof: () => -RY * levelOf(m, 0, left),
        });
      }
      const [atom, z] = r.pick([["helium", 2], ["lithium", 3], ["beryllium", 4], ["boron", 5], ["carbon", 6], ["nitrogen", 7], ["oxygen", 8], ["fluorine", 9], ["neon", 10], ["magnesium", 12], ["silicon", 14], ["argon", 18], ["iron", 26]] as const), v = (RY * z * z) / (n * n);
      return either(r, "eV", "It's just one electron and the nucleus. The charge gets squared.", {
        question: `All the electrons but one have been torn off ${an(atom)} atom. The nucleus has the charge ${z}, and the last electron is in ${n === 1 ? "the lowest state" : `level ${n}`}. How much energy does it take to remove that one too?`,
        right: { value: v, why: `13.6 × ${z}² ${n > 1 ? `/ ${n}² ` : ""}= ${num(v)} eV. There's no other electron left to shield anything.` },
        wrong: [
          miss((RY * z) / (n * n), "evenly", `The charge counts twice: it pulls ${times(z)} as hard, and the cloud is ${z} times smaller.`, `13.6 × ${z}${n > 1 ? ` / ${n * n}` : ""} = ${num((RY * z) / (n * n))}`),
          miss(RY / (n * n), "counted-part", "That's for hydrogen, with a single charge.", `13.6${n > 1 ? ` / ${n * n}` : ""}`),
          miss((RY * (z - 1) ** 2) / (n * n), "perfect-hiding", "You subtracted one charge, but there's no other electron here to shield it.", `13.6 × ${z - 1}²${n > 1 ? ` / ${n * n}` : ""} = ${num((RY * (z - 1) ** 2) / (n * n))}`),
          ...(n > 1 ? [miss(RY * z * z, "counted-part", `That's for level 1. This electron is in level ${n}.`, `13.6 × ${z * z}`)] : []),
        ],
        solution: [`The pull is ${z} times that of a proton, so the cloud is ${z} times smaller.`, `The pull and the size together make every energy ${z} × ${z} = ${z * z} times as large as in hydrogen.`, `${n > 1 ? `Level ${n} of hydrogen is at 13.6 / ${n * n} = ${num(RY / (n * n))} eV below zero. ` : ""}So ${z * z} × ${num(RY / (n * n))} = ${num(v)} eV.`],
        sense: z > 9 ? "You find ions like this only in extremely hot gas, as in a flare on the Sun." : "In hydrogen, the same level takes far less, because the charge there is only 1.",
        proof: () => -RY * levelOf(n, 0, z),
      });
    }
    if (level === 2) {
      if (r.chance(0.6)) {
        const [atom, z, m, letter, real] = r.pick(OUTER), v = m * Math.sqrt(real / RY), gone = r.chance(0.35);
        return either(r, "", "13.6 × Z²/n² is the measured energy. Solve for Z.", {
          question: `It takes ${num(real)} eV to remove the outermost electron of ${atom}. It's a ${m}${letter} electron, and the nucleus has the charge ${z}. ${gone ? "How many charges do the other electrons shield from it, on average?" : "How much charge does it feel on average, as if it were alone with that charge in level " + m + "?"}`,
          right: { value: gone ? z - v : v, why: `Z² = ${num(real)} × ${m * m} / 13.6 = ${num(v * v)}, so Z = ${num(v)}.${gone ? ` The nucleus has ${z}, so ${num(z - v)} are shielded.` : ""}` },
          wrong: gone ? [
            miss(z - 1, "perfect-hiding", `That would be true if all ${z - 1} others were always farther in. But the electron dives, and any others in its own shell shield very little.`, `${z} − 1 = ${z - 1}`),
            miss(v, "stopped-early", "That's the charge it does feel. The question asks for the part that's shielded.", `${m} × √(${num(real)} / 13.6) = ${num(v)}`),
            miss(z - v / m, "counted-part", `You left out the level. An electron in level ${m} is held ${m * m} times more weakly by the same charge.`, `√(${num(real)} / 13.6) = ${num(v / m)}`),
          ] : [
            miss(1, "perfect-hiding", "That would be true if all the others were always farther in. Then it would be held more weakly than it really is."),
            miss(z, "full-charge", `If it felt all ${z} charges, it would take ${num((RY * z * z) / (m * m))} eV to remove it.`),
            miss(v / m, "counted-part", `You left out the level. An electron in level ${m} is held ${m * m} times more weakly by the same charge.`, `√(${num(real)} / 13.6) = ${num(v / m)}`),
            miss(v * v, "evenly", "That's Z². You still have to take the square root.", `${num(real)} × ${m * m} / 13.6 = ${num(v * v)}`),
          ],
          solution: [`An electron alone with the charge Z in level ${m} is held with 13.6 × Z²/${m * m} eV.`, `That has to equal ${num(real)}, so Z² = ${num(real)} × ${m * m} / 13.6 = ${num(v * v)}.`, `The square root gives Z = ${num(v)}.`, ...(gone ? [`So ${z} − ${num(v)} = ${num(z - v)} charges are shielded, by ${z - 1} other electrons.`] : [])],
          sense: letter === "s" && [3, 11, 19, 37, 55].includes(z) ? `The charge it feels is more than 1, but far less than ${z}. The inner electrons shield most of the nucleus, but now and then this one dives through them.` : "The charge it feels is clearly more than 1, because the partners in the same shell shield very little of the nucleus.",
          proof: () => { const felt = solve((q) => q * q * -RY * levelOf(m) - real, 0.3, z); return gone ? z - felt : felt; },
        });
      }
      const [atom, z, first] = r.pick(PAIR), alone = RY * z * z, v = alone - first, total = r.chance(0.3);
      return either(r, "eV", "The last electron is alone, so it takes the full 13.6 × Z² to remove it. What would it take for two that didn't push each other?", {
        question: `${capital(an(atom))} atom has lost all but two of its electrons. The nucleus has the charge ${z}. It takes ${num(first, 4)} eV to remove one of the two. ${total ? "How much energy does it take to remove both, one after the other?" : "By how many eV does the push between the two make that easier than if they didn't feel each other?"}`,
        right: { value: total ? first + alone : v, why: `An electron alone is held with 13.6 × ${z}² = ${num(alone, 4)} eV. ${total ? `So the second one takes that much: ${num(first, 4)} + ${num(alone, 4)} = ${num(first + alone, 4)} eV.` : `The first one takes only ${num(first, 4)}, which is ${num(v)} eV less.`}` },
        wrong: total ? [
          miss(2 * first, "counted-part", "Once the first one is gone, nothing pushes the second or shields it from the nucleus, so it's held more tightly.", `2 × ${num(first, 4)}`),
          miss(2 * alone, "full-charge", "The first one doesn't feel the whole nucleus, so it comes off more easily.", `2 × ${num(alone, 4)}`),
          miss(alone, "stopped-early", "That's only the second one.", `13.6 × ${z * z} = ${num(alone, 4)}`),
        ] : [
          miss(Math.abs(RY * (z - 1) ** 2 - first), "perfect-hiding", "You let the partner shield one whole charge. But it's just as far out, so it shields only part of one.", `13.6 × ${z - 1}² = ${num(RY * (z - 1) ** 2, 4)}`, `The difference from ${num(first, 4)} is ${num(Math.abs(RY * (z - 1) ** 2 - first))}`),
          miss(alone, "stopped-early", "That's what it takes for an electron alone. The question asks for the difference.", `13.6 × ${z * z} = ${num(alone, 4)}`),
          miss(first - RY * z, "evenly", "The energy goes with the square of the charge.", `${num(first, 4)} − 13.6 × ${z} = ${num(first - RY * z)}`),
        ].filter((w) => (w.value as number) > 0),
        solution: [`An electron alone with the charge ${z} is held with 13.6 × ${z}² = ${num(alone, 4)} eV.`, total ? `The first of the two takes ${num(first, 4)} eV, because its partner pushes it and shields part of the nucleus.` : `With its partner there, the first one takes only ${num(first, 4)} eV.`, total ? `Then the second one is alone and takes the full ${num(alone, 4)} eV.` : "The difference comes from the push between the two electrons.", total ? `Together that's ${num(first + alone, 4)} eV.` : `${num(alone, 4)} − ${num(first, 4)} = ${num(v)} eV.`],
        sense: total ? "For helium the two numbers are 24.6 and 54.4 eV, which makes 79 together." : "For helium it's 54.4 − 24.6 = 29.8 eV. With more charge the two sit closer together and push harder.",
        proof: () => { const lone = -RY * levelOf(1, 0, z); return total ? first + lone : 2 * lone - (first + lone); },
      });
    }
    // X-rays: a free place deep inside, in level 1 or in level 2.
    const deep = r.chance(0.6), [atom, z] = r.pick<readonly [string, number]>(deep ? HEAVY : HEAVIER), hid = deep ? 1 : 7.4, low = deep ? 1 : 2, drop = RY * (1 / low ** 2 - 1 / (low + 1) ** 2), felt = z - hid, energy = (drop * felt * felt) / 1000, which = r.int(0, 2), nm = LIGHT_EV / (energy * 1000), eV = num(energy * 1000, 5), squared = num(felt * felt, 5);
    const facts = `A fast electron has knocked ${deep ? "one of the two 1s electrons" : "an electron of level 2"} out of`, rule = deep ? "A 2p electron drops into the empty place. It feels the charge of the nucleus minus the one electron that's still in 1s." : "An electron from level 3 drops into the empty place. The electrons farther in shield 7.4 charges of the nucleus from it, on average.", other = deep ? "The electron that's still in 1s shields one of them." : "7.4 of them are shielded.";
    if (which < 2) return either(r, which ? "nm" : "keV", `First find the charge that's left. Then it's hydrogen's drop from ${low + 1} to ${low} with a stronger pull.`, {
      question: `${facts} ${an(atom)} atom, whose nucleus has the charge ${z}. ${rule} ${which ? "What's the wavelength of the light? (Light of 1 eV has 1240 nm.)" : "How much energy does the photon have, in keV? (1 keV is 1,000 eV.)"}`,
      right: { value: which ? nm : energy, why: `It feels the charge ${z} − ${num(hid)} = ${num(felt)}. In hydrogen this drop gives ${num(drop, 5)} eV, and here it's ${num(felt)}² times as much: ${num(energy, 4)} keV${which ? `. Then 1240 / ${eV} = ${num(nm)} nm` : ""}.` },
      wrong: [
        miss(which ? nm * felt : energy / felt, "evenly", "The energy goes with the square of the charge.", `${num(drop, 5)} × ${num(felt)} = ${num(drop * felt)} eV`),
        miss(which ? nm * (felt / z) ** 2 : energy * (z / felt) ** 2, "full-charge", `You used all ${z} charges. ${other}`, `${num(drop, 5)} × ${z}²`),
        miss(which ? (nm * drop * low * low) / RY : (energy * RY) / (drop * low * low), "counted-part", `That's the whole depth of level ${low}. But the electron comes from level ${low + 1}, not from outside.`, `13.6 × ${num(felt)}²${deep ? "" : " / 4"}`),
        deep ? miss(which ? nm * (felt / (z - 8)) ** 2 : energy * ((z - 8) / felt) ** 2, "perfect-hiding", "You let the seven other electrons of level 2 shield the nucleus as well. But they're next to this one, not farther in.", `${z} − 1 − 7 = ${z - 8}`) : miss(which ? nm * (felt / (z - 9)) ** 2 : energy * ((z - 9) / felt) ** 2, "perfect-hiding", "You let all nine electrons farther in shield one charge each. They don't shield it that well.", `${z} − 9 = ${z - 9}`),
      ],
      solution: [deep ? `The empty place is in 1s. Mostly there's just the one remaining 1s electron farther in than the 2p electron, so the charge is ${z} − 1 = ${felt}.` : `The charge that's left is ${z} − 7.4 = ${num(felt)}.`, `In hydrogen, the drop from ${low + 1} to ${low} gives 13.6 × (${deep ? "1 − ¼" : "¼ − 1/9"}) = ${num(drop, 5)} eV.`, `Here it's ${num(felt)}² = ${squared} times as much: ${eV} eV, or ${num(energy, 4)} keV.`, ...(which ? [`1240 / ${eV} = ${num(nm)} nm.`] : [])],
      sense: "These are X-rays. In 1913 Henry Moseley measured them for one element after another, and the charges of the nuclei came out in order, going up one at a time.",
      proof: () => { const e = RY * (levelOf(low + 1, low, felt) - levelOf(low, 0, felt)); return which ? LIGHT_EV / e : e / 1000; },
    });
    return either(r, "", `The photon has ${num(drop, 5)} eV times the square of the charge the electron feels. Work backward.`, {
      question: `${facts} an unknown atom. ${rule} The photon has ${num(energy, 4)} keV. What's the charge of the nucleus, which is also the number of the element?`,
      right: { value: z, why: `${eV} / ${num(drop, 5)} = ${squared}, and the square root of that is ${num(felt)}. Add the ${num(hid)} that ${deep ? "is" : "are"} shielded and you get ${z}, which is ${atom}.` },
      wrong: [
        miss(Math.sqrt((energy * 1000 * low * low) / RY) + hid, "counted-part", `You used the whole depth of level ${low}. The drop from level ${low + 1} gives only ${num(drop, 5)} eV in hydrogen.`, `√(${eV} / ${num(RY / (low * low))}) + ${num(hid)}`),
        miss(felt * felt, "stopped-early", "That's the square of the charge.", `${eV} / ${num(drop, 5)} = ${squared}`),
        miss(deep ? z - 1 : felt, "full-charge", `That's the charge the electron feels. ${deep ? "One more is shielded." : "7.4 more are shielded."}`, `√${squared} = ${num(felt)}`),
        miss(Math.sqrt(energy * 1000) + hid, "counted-part", `You didn't compare with hydrogen. Divide by ${num(drop, 5)} eV before you take the square root.`, `√${eV} = ${num(Math.sqrt(energy * 1000))}`),
      ],
      solution: [`In hydrogen, the drop from ${low + 1} to ${low} gives 13.6 × (${deep ? "1 − ¼" : "¼ − 1/9"}) = ${num(drop, 5)} eV.`, `Here it gives ${eV} eV, ${squared} times as much.`, `Energies go with the square of the charge, so the electron feels √${squared} = ${num(felt)}.`, `Add what's shielded: ${num(felt)} + ${num(hid)} = ${z}, which is ${atom}.`],
      sense: "So you can read the number of an element from a single line. In 1913 Henry Moseley put the periodic table in order this way.",
      proof: () => { let best = 0, off = Infinity; for (let q = 9; q < 100; q++) { const e = (RY * (levelOf(low + 1, low, q - hid) - levelOf(low, 0, q - hid))) / 1000; if (Math.abs(e - energy) < off) { off = Math.abs(e - energy); best = q; } } return best; },
    });
  },
};

const closeIn: Idea = {
  id: "close-in", name: "Who gets close to the nucleus",
  spot: "You compare clouds with different l near the nucleus, or the cost of going around, l(l + 1)/r², comes in. Or you're asked why 2s is below 2p in many atoms, or 4s below 3d.",
  teach: [
    "Swing a ball in a circle on a string and pull the string in. The ball goes faster and faster, and it takes more and more work to bring it closer. Anything that goes around resists getting close to the center. For the electron that cost is l(l + 1)/r², in units of 13.6 eV, so at half the distance it's four times as large.",
    "The pull gives back 2/r, which is only twice as much at half the distance. So close in, the cost always wins. For l = 1 the two are equal at r = 1, and for l = 2 at r = 3. Any closer than that, there's nothing left for moving in, and the wave fades.",
    "We can say exactly how fast it fades: near the nucleus ψ goes as r^l. Go ten times closer in and a p wave gets ten times weaker, and a d wave a hundred times. An s wave has no cost to pay, so it doesn't fade at all.",
    "In an atom with many electrons, this decides which state is lower. An s electron dives through the inner clouds and briefly feels the full charge of the nucleus. A p electron does that less, and a d electron hardly ever. So 2s ends up below 2p, and in potassium 4s even ends up below 3d.",
  ],
  see: {
    demo: { plot: "nearcore" },
    guess: "How much more often is a 3s electron inside the distance 1 than a 3d electron? Is it twice, a hundred times, or more than a thousand times? Set the slider to 1 and read the three numbers.",
    saw: "Inside 1 unit you find the 3s electron 0.987 percent of the time, the 3p electron 0.126 percent and the 3d electron only 0.001 percent. That's over a thousand times less. The smaller l is, the more often the electron gets close to the nucleus.",
  },
  plan: [
    "Read off l. The letters s, p, d and f are 0, 1, 2 and 3.",
    "The cost of going around is l(l + 1)/r², and the pull gives 2/r. What's left for moving in and out is E + 2/r − l(l + 1)/r².",
    "Close to the nucleus use ψ ~ r^l, and for the chance in a shell use r^(2l + 2).",
    "In a big atom, the smaller l is, the more the electron feels of the full nucleus and the lower its state is.",
  ],
  say: {
    ask: "In hydrogen 2s and 2p have the same energy. Why is 2s lower in lithium?",
    points: ["In lithium, two inner electrons shield the nucleus from any electron outside them", "The 2s cloud reaches right to the nucleus, but the 2p cloud is zero there", "Inside the inner cloud the pull is much stronger", "So on average the 2s electron is held more tightly"],
    model: "Lithium has an inner cloud of two electrons. Outside of it, a 2s and a 2p electron both feel about one charge. But 2s isn't zero at the nucleus. Now and then a 2s electron is inside the inner cloud, and there it feels up to three charges. A 2p electron has angular momentum, and that keeps it out. So on average 2s is pulled harder and ends up lower. Hydrogen has no inner cloud, so diving in doesn't gain anything extra.",
  },
  step: "Down the second row",
  before: { lesson: "rotation", what: "that something going around takes work to pull closer in" },
  make: (r, level): Made | null => {
    const l = r.int(1, 3), cost = l * (l + 1), letter = LETTERS[l];
    if (level === 1) {
      const which = r.int(0, 2);
      if (which === 0) {
        const far = r.pick([0.1, 0.2, 0.25, 0.5, 1, 2, 2.5, 4, 5, 10]), eV = r.chance(0.5), v = (cost / (far * far)) * (eV ? RY : 1);
        return either(r, eV ? "eV" : "units", "The cost of going around is l(l + 1)/r² in units of 13.6 eV.", {
          question: `How much energy does it cost ${letterWith(l, "electron")} to go around at the distance r = ${num(far)}, with r in units of 0.053 nm? ${eV ? "Give it in eV." : "Give it in units of 13.6 eV."}`,
          right: { value: v, why: `l(l + 1)/r² = ${cost} / ${num(far * far)} = ${num(cost / (far * far))}${eV ? `, and times 13.6 that's ${num(v)} eV` : ""}.` },
          wrong: [
            miss((v * l) / (l + 1), "off-by-one", `You used l². The square of the total angular momentum is l(l + 1).`, `${l * l} / ${num(far * far)}`),
            miss(v * far, "evenly", "The cost goes as 1/r², not as 1/r.", `${cost} / ${num(far)} = ${num(cost / far)}`),
            miss((2 / far) * (eV ? RY : 1), "wrong-shape", "That's the size of the electric energy at this distance.", `2 / ${num(far)} = ${num(2 / far)}`),
            ...(eV ? [miss(cost / (far * far), "stopped-early", "That's in units of 13.6 eV. The question asks for eV.")] : []),
          ],
          solution: [`${letter} means l = ${l}, so l(l + 1) = ${cost}.`, `At r = ${num(far)} the cost is ${cost} / ${num(far)}² = ${num(cost / (far * far))} units.`, eV ? `One unit is 13.6 eV, so that's ${num(v)} eV.` : "Those units are 13.6 eV each, which is what the question asks for."],
          sense: far < 1 ? "Close in, the cost gets huge. That's why this electron stays out." : "Far out, going around doesn't cost much.",
          // A planet with this angular momentum: h² = l(l + 1), energy of motion (h/r)² in these units.
          proof: () => { const h = Math.hypot(...Array.from({ length: cost }, () => 1)), speed = h / far; return speed * speed * (eV ? RY : 1); },
        });
      }
      if (which === 1) {
        const k = r.pick([2, 3, 4, 5, 10]), nearer = r.chance(0.7), L = r.int(0, 3), ell = nearer ? L || 1 : l, v = k ** ell;
        return either(r, "times", "Close to the nucleus ψ goes as r^l.", {
          question: `Compare ${letterWith(ell, "wave")} at two places very close to the nucleus. The second is ${k} times ${nearer ? "closer to" : "farther from"} the nucleus than the first. How many times ${nearer ? "weaker" : "stronger"} is the wave ψ at the second place?`,
          right: { value: v, why: `Close in, ψ goes as r${raised(ell)}, so it changes by a factor of ${k}${raised(ell)} = ${num(v)}.` },
          wrong: [
            miss(k ** (ell + 1), "box-or-shell", "That's u, the wave times the distance. The question asks for ψ itself.", `${k}${raised(ell + 1)} = ${num(k ** (ell + 1))}`),
            miss(v * v, "amplitude-or-chance", "That's for the chance, which is the square of the wave.", `${num(v)}² = ${num(v * v)}`),
            miss(k * ell, "evenly", `You multiplied by l, but l is a power here.`, `${k} × ${ell} = ${k * ell}`),
          ],
          solution: [`The letter ${LETTERS[ell]} means l = ${ell}.`, "Very close in only the cost of going around matters. It makes u start out as r^(l + 1), so ψ goes as r^l.", `If the distance changes by a factor of ${k}, r${raised(ell)} changes by a factor of ${k}${raised(ell)} = ${num(v)}.`],
          sense: "For an s wave the factor would be 1, because close in it's about as strong as at the nucleus itself.",
          // Try powers until the bending of r^p matches the cost of going around.
          proof: () => k ** (solve((p) => p * (p - 1) - ell * (ell + 1), 0.9, 9) - 1),
        });
      }
      const v = cost / 2, nm = r.chance(0.5);
      return either(r, nm ? "nm" : "units", "Set l(l + 1)/r² equal to 2/r.", {
        question: `At what distance from a proton does the cost of going around, l(l + 1)/r², exactly equal the pull, 2/r, for ${letterWith(l, "electron")}? ${nm ? "Give it in nanometers (one unit is 0.053 nm)." : "Give it in units of 0.053 nm."}`,
        right: { value: v * (nm ? BOHR : 1), why: `${cost}/r² = 2/r gives r = ${cost}/2 = ${v}${nm ? `, or ${num(v * BOHR)} nm` : ""}.` },
        wrong: [
          miss((l * l * (nm ? BOHR : 1)) / 2, "off-by-one", "You used l². The square of the total angular momentum is l(l + 1).", `${l * l}/2`),
          miss(cost * (nm ? BOHR : 1), "counted-part", "You left out the 2 in the pull.", `r = ${cost}`),
          miss(Math.sqrt(v) * (nm ? BOHR : 1), "evenly", "One r cancels. With r² on one side and r on the other, you're left with r, not r².", `√${num(v)}`),
          ...(nm ? [miss(v, "stopped-early", "That's in units of 0.053 nm. The question asks for nanometers.")] : []),
        ],
        solution: [`For l = ${l} the cost is ${cost}/r².`, `Set ${cost}/r² = 2/r and multiply by r² to get ${cost} = 2r.`, `r = ${v} ${v === 1 ? "unit" : "units"}${nm ? `, or ${num(v * BOHR)} nm` : ""}. Closer in, the cost wins.`],
        sense: "Farther out, the pull wins, because it falls off more slowly.",
        proof: () => solve((x) => 2 / x - cost / (x * x), 0.05, 40) * (nm ? BOHR : 1),
      });
    }
    if (level === 2) {
      const which = r.int(0, 3);
      if (which === 0) {
        const [atom, low, high, core] = r.pick([["lithium", "2s", "2p", 2], ["sodium", "3s", "3p", 10], ["potassium", "4s", "3d", 18], ["rubidium", "5s", "4d", 36], ["potassium", "4s", "4p", 18], ["aluminum", "3p", "3d", 10], ["cesium", "6s", "5d", 54], ["calcium", "4s", "3d", 18]] as const);
        const dives = `The ${low} electron dives inside the inner clouds more often, where the pull is stronger`;
        return {
          question: `In ${atom} the ${low} state is lower than the ${high} state. Why?`,
          right: says(dives, `The ${core} inner electrons shield the nucleus only from an electron that stays outside them. The one with the smaller l dives in more often.`),
          wrong: [
            { ...says(`The ${high} states have room for more electrons, so each one is held more loosely`, `It's true that ${high} has room for more, but empty places don't change the pull on this one electron. It's just as true in hydrogen, and it doesn't put ${high} above ${low} there.`), mistake: "wrong-cause" },
            { ...says(`The ${low} electron stays closer in all the time, on a smaller orbit around the nucleus`, "There are no orbits, and on average it may even be farther out. What matters is that part of its cloud reaches deep inside."), mistake: "planet" },
            { ...says(`The inner electrons push the ${low} electron down, closer to the nucleus`, "They push it outward, away from the nucleus. It's the nucleus that pulls it down, when it's less shielded."), mistake: "crowding" },
          ],
          solution: [`As long as both stay outside, the ${core} inner electrons shield ${core} charges of the nucleus from either one.`, `Close to the nucleus a wave goes as r^l. So you find the one with the smaller l, ${low}, there more often.`, "In there the nucleus is shielded less, so the pull is much stronger.", `That makes ${low} more tightly held on average, so it's lower.`],
          sense: "In hydrogen there are no inner electrons, and there all states of one level have the same energy.",
          proof: () => { const L = (t: string) => LETTERS.indexOf(t[1] as "s"), n = (t: string) => Number(t[0]); return within(n(low), L(low), 0.4) > within(n(high), L(high), 0.4) ? dives : ""; },
        };
      }
      const n = r.int(l + 1, l + 3), far = r.pick([0.5, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20]), E = -1 / (n * n), v = E + 2 / far - cost / (far * far);
      if (Math.abs(v) < 0.009) return null;
      return either(r, "units", "E + 2/r − l(l + 1)/r².", {
        question: `An electron of hydrogen is in the state ${name(n, l)}. How much energy is left for moving in and out at the distance r = ${num(far)}, in units of 13.6 eV? (Below zero means the curve u bends away from the axis there.)`,
        right: { value: v, why: `−${over(n * n)} + 2/${num(far)} − ${cost}/${num(far * far)} = ${num(E, 4)} + ${num(2 / far, 4)} − ${num(cost / (far * far), 4)} = ${num(v)}.` },
        wrong: [
          miss(E + 2 / far, "counted-part", `You left out the cost of going around, ${cost}/r².`, `${num(E, 4)} + ${num(2 / far, 4)} = ${num(E + 2 / far, 4)}`),
          miss(2 / far - cost / (far * far), "counted-part", `You left out the energy of the level, −${over(n * n)}.`, `${num(2 / far, 4)} − ${num(cost / (far * far), 4)} = ${num(2 / far - cost / (far * far), 4)}`),
          miss(E + 2 / far - (l * l) / (far * far), "off-by-one", "You used l². The square of the total angular momentum is l(l + 1).", `${num(E, 4)} + ${num(2 / far, 4)} − ${num((l * l) / (far * far), 4)}`),
          miss(E + 2 / far + cost / (far * far), "upside-down", "Going around costs energy, so you have to subtract it."),
        ],
        solution: [`${name(n, l)} means E = −1/${n * n} = ${num(E, 4)} and l(l + 1) = ${cost}.`, `The pull gives 2/r = ${num(2 / far, 4)}, and going around costs ${cost}/r² = ${num(cost / (far * far), 4)}.`, `That leaves ${num(E, 4)} + ${num(2 / far, 4)} − ${num(cost / (far * far), 4)} = ${num(v)}.`],
        sense: v > 0 ? "It's above zero, so the curve bends back toward the axis here." : far < cost ? "It's below zero because going around costs too much this close in." : "It's below zero because this is too far out for that energy.",
        proof: () => -(RY / (n * n) - 1.44 / (far * 0.05292) + (cost * 0.0381) / (far * 0.05292) ** 2) / RY,
      });
    }
    const n = r.int(l + 1, l + 4), root = Math.sqrt(1 - cost / (n * n)), inner = r.chance(0.5), v = n * n * (inner ? 1 - root : 1 + root);
    if (r.chance(0.45)) return either(r, "units", "Set E + 2/r − l(l + 1)/r² to zero and multiply by r². That gives you a quadratic equation.", {
      question: `For the ${name(n, l)} electron of hydrogen, there's energy left for moving in and out only between two distances. ${inner ? "What's the smaller one?" : "What's the larger one?"} Give it in units of 0.053 nm. (E = −1/${n * n}, and going around costs ${cost}/r².)`,
      right: { value: v, why: `−1/${n * n} + 2/r − ${cost}/r² = 0 gives r² − ${2 * n * n} r + ${cost * n * n} = 0, so r = ${n * n} ± ${num(n * n * root)}.` },
      wrong: [
        miss(2 * n * n, "counted-part", "You left out the cost of going around. That would be right only for an s electron.", `r = 2 × ${n * n}`),
        miss(n * n * (inner ? 1 + root : 1 - root), "wrong-shape", `That's the ${inner ? "outer" : "inner"} end.`),
        miss(n * n, "stopped-early", "That's halfway between the two. You still have to subtract or add the square root.", `${2 * n * n} / 2 = ${n * n}`),
        miss(cost / 2, "counted-part", "That's where the cost equals the pull. But the energy of the level is below zero, so the pull has to make up for that too.", `r = ${cost}/2`),
      ],
      solution: [`The energy for moving in and out is −1/${n * n} + 2/r − ${cost}/r².`, `Set it to zero and multiply by −${n * n} r²: r² − ${2 * n * n} r + ${cost * n * n} = 0.`, `r = ${n * n} ± √(${n * n}² − ${cost * n * n}) = ${n * n} ± ${num(n * n * root)}.`, `The ${inner ? "smaller" : "larger"} one is ${num(v)}.`],
      sense: "A comet would swing between exactly these two distances. The wave reaches a little past both of them and dies away there.",
      // In electronvolts and nanometers, with e² = 1.44 and ħ²/2m = 0.0381: where is nothing left?
      proof: () => { const left = (x: number) => 1.44 / (x * 0.05292) - RY / (n * n) - (cost * 0.0381) / (x * 0.05292) ** 2; return inner ? solve(left, 0.05, n * n) : solve(left, n * n, 3 * n * n); },
    });
    const R = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), [hi, lo] = r.pick([[[2, 0], [2, 1]], [[3, 0], [3, 1]], [[3, 1], [3, 2]], [[4, 0], [3, 2]], [[2, 1], [3, 2]]] as const), front: Record<string, [string, number]> = { "2 0": ["½", 0.5], "2 1": ["1/24", 1 / 24], "3 0": ["4/27", 4 / 27], "3 1": ["0.0146", 64 / 4374], "3 2": ["8.13 × 10⁻⁵", 16 / 196830], "4 0": ["1/16", 1 / 16] };
    const part = ([m, k]: readonly [number, number]) => (front[`${m} ${k}`][1] * R ** (2 * k + 3)) / (2 * k + 3), ratio = part(hi) / part(lo), show = ([m, k]: readonly [number, number]) => `${front[`${m} ${k}`][0]} × r${raised(2 * k + 2)}`;
    const gap = lo[1] - hi[1];
    return either(r, "times", "Close in, the chance for each bit of distance goes as r^(2l + 2). Added up from 0 to R, that gives R^(2l + 3)/(2l + 3).", {
      question: `Very close to the nucleus of hydrogen, the chance of finding the electron, for each bit of distance, is ${show(hi)} for ${called(hi)} and ${show(lo)} for ${called(lo)}, with r in units of 0.053 nm. Assume that holds up to r = ${num(R)}. How many times as often is the ${called(hi)} electron inside this distance as the ${called(lo)} electron?`,
      right: { value: ratio, why: `Added up from 0 to R, the chances are ${num(part(hi))} and ${num(part(lo))}, so the ratio is ${num(ratio)}.` },
      wrong: [
        miss((ratio * (2 * hi[1] + 3)) / (2 * lo[1] + 3), "counted-part", "You compared the two only at the distance R. You need all the shells from the nucleus up to R.", `At r = ${num(R)}: ${num((ratio * (2 * hi[1] + 3)) / (2 * lo[1] + 3))}`),
        miss(ratio * R ** (2 * gap), "counted-part", "You compared only the numbers in front, but the powers of r make a much bigger difference.", `Only the two numbers in front`),
        miss(ratio * R ** gap, "amplitude-or-chance", `The waves differ by the factor r${gap > 1 ? raised(gap) : ""}. The chance goes with the square of that.`),
      ],
      solution: [`For ${called(hi)}, add up r${raised(2 * hi[1] + 2)} from 0 to R to get R${raised(2 * hi[1] + 3)}/${2 * hi[1] + 3}. For ${called(lo)} you get R${raised(2 * lo[1] + 3)}/${2 * lo[1] + 3}.`, `With the numbers in front, that's ${num(part(hi))} for ${called(hi)} and ${num(part(lo))} for ${called(lo)}.`, `The ratio is ${num(ratio)}.`],
      sense: "The closer in you look, the bigger the ratio. In a big atom, it's this region that decides which state is lower.",
      proof: () => { const sum = ([m, k]: readonly [number, number]) => front[`${m} ${k}`][1] * area((x) => x ** (2 * k + 2), 0, R, 2000); return sum(hi) / sum(lo); },
    });
  },
};

/** What it takes to remove one electron after the other, in eV, up to the first great jump. Measured values. */
const ONE_BY_ONE = [["lithium", "second", [5.4, 75.6, 122]], ["beryllium", "second", [9.3, 18.2, 154, 218]], ["boron", "second", [8.3, 25.2, 37.9, 259]], ["carbon", "second", [11.3, 24.4, 47.9, 64.5, 392]], ["sodium", "third", [5.1, 47.3, 71.6]], ["magnesium", "third", [7.6, 15, 80.1, 109]], ["aluminum", "third", [6, 18.8, 28.4, 120]], ["silicon", "third", [8.2, 16.3, 33.5, 45.1, 167]]] as const;

const fillingUp: Idea = {
  id: "filling-up", name: "Fill the clouds, and the table appears", concept: true,
  spot: "These are questions about why elements are alike, why the rows have the lengths they do, why an electron is easy or hard to remove, or how atoms bind.",
  teach: [
    "Think of a theater filling up. The best seats go first, and each seat takes one person. Once the front rows are taken, the next person has to sit farther back, even though everybody wants to be in front. Electrons fill an atom like that. A cloud has two seats, one for each spin, and the next electron takes the lowest free one.",
    "Now look at who's sitting in the last row that has been started. With 3 electrons it's one alone in 2s. With 11 it's one alone in 3s, and with 19 it's one alone in 4s. The full rows in front are held tightly and don't take part in chemistry. So lithium, sodium and potassium do the same things, and they're in the same column.",
    "From left to right the nucleus gains one charge at each step, and the new electron next to the others shields little of it. So electrons are held tighter and tighter along a row, until the shell is full. The next electron has to start a new shell far outside, and it's loose again.",
    "There's one catch in the order. States with small l dive to the nucleus, so they're lower. That's why 4s fills before 3d, and why the rows have 2, 8, 8, 18, 18, 32 and 32 elements.",
  ],
  see: {
    demo: { plot: "takeone" },
    guess: "Go to neon, number 10, and then one step on to sodium. Sodium has one more charge in its nucleus. Will it hold its last electron more tightly than neon, or less? Then find the other places where the same thing happens.",
    saw: "The energy drops from 21.6 to 5.1 eV. Sodium's last electron has to start a new shell, and ten electrons shield it from the nucleus. You see the same drop right after helium and right after argon. Those are the ends of the rows.",
  },
  plan: [
    "Fill in the electrons: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, with 2, 6 and 10 places for s, p and d.",
    "Look only at the last shell. How many electrons are in it, and how many places are free?",
    "Compare the pull: the charge of the nucleus minus the full shells farther in.",
    "For bonds, a cloud with a single electron can share it, and the direction of the cloud sets the angle.",
  ],
  say: {
    ask: "Why does the periodic table have columns?",
    points: ["Electrons fill the clouds from the bottom, two in each", "When a shell is full, a new one starts farther out", "So the same kind of outside comes back again and again", "Atoms react with each other through their outermost electrons"],
    model: "Because the outside of the atoms repeats itself. Electrons fill the lowest free clouds, two in each. When a shell is full, the next electron has to start a new one. So every so often you get an atom with one loose s electron outside again, then one with two, and so on. Other atoms only run into that outside, so elements with the same outside behave alike, and we put them in the same column.",
  },
  step: "How long are the rows?",
  before: { lesson: "identical-particles", what: "the exclusion principle: no two electrons in the same state" },
  make: fromCases({
    1: [
      (r) => {
        const [a, b, last, tell, more] = r.pick([["lithium", "potassium", "a single s electron outside full shells", "2s¹ and 4s¹", 16], ["fluorine", "chlorine", "one free place in the outermost shell", "2p⁵ and 3p⁵", 8], ["magnesium", "calcium", "two s electrons outside full shells", "3s² and 4s²", 8], ["oxygen", "sulfur", "two free places in the outermost shell", "2p⁴ and 3p⁴", 8], ["neon", "argon", "an outermost shell that is full", "2p⁶ and 3p⁶", 8], ["carbon", "silicon", "four electrons in the outermost shell", "2s² 2p² and 3s² 3p²", 8]] as const);
        return {
          question: `${capital(a)} and ${b} are in the same column of the table, and they behave alike. Why?`,
          right: [`Both have ${last}`, `The outermost electrons are ${tell}. Those are the only ones other atoms run into.`],
          wrong: [["Their atoms weigh nearly the same, so they do the same things", `They don't, because ${b} is much heavier. And weight hardly matters for how atoms react with each other.`, "whole-atom"], ["They have the same number of electrons, just in different places", `${capital(b)} has ${more} more. The extra ones sit in full shells farther in, and those don't take part.`, "whole-atom"], ["Their nuclei have the same charge, so they pull on other atoms alike", `${capital(b)} has ${more} charges more in its nucleus. But the electrons farther in shield that difference from the outside.`, "whole-atom"]],
          solution: ["Fill the electrons in from the bottom, two to a cloud.", `The last ones are ${tell}.`, `So both have ${last}.`, "That outside is what decides how atoms react with each other."],
          sense: "The whole table is built on this. One column is one kind of outside.",
          because: `If you strip away the inner shells of ${b} in your mind, what's left looks like the outside of ${a}, just in a higher shell.`,
        };
      },
      (r) => {
        const [atom, z] = r.pick([["iron", 26], ["silver", 47], ["tin", 50], ["lead", 82], ["uranium", 92], ["copper", 29]] as const);
        return {
          question: `The 1s cloud is the lowest of all. Why don't all ${z} electrons of ${atom} drop into it?`,
          right: ["Each state can hold only one electron, and 1s has just two states", "There's one for each direction of the spin. All the other electrons have to take higher states."],
          wrong: [["They push each other out, because all electrons are negative", `They do push, but the pull of ${z} charges is stronger. The push alone wouldn't keep them out.`, "crowding"], ["There isn't enough room for that many electrons so close to the nucleus", "An atom is mostly empty. It's the state that's taken, not the space.", "crowding"], ["They orbit the nucleus too fast to drop into the lowest cloud", "Electrons don't move in orbits. And in 1s nothing goes around at all.", "planet"]],
          solution: ["You specify a state by n, l, m and the spin.", "For 1s there are just two: spin up and spin down.", "By the exclusion principle, each of those can be taken only once.", `So the other ${z - 2} electrons have to go into higher states.`],
          sense: "Without this rule every atom would be a tiny ball, and there would be no chemistry.",
          because: "Photons don't obey this rule, and billions of them do share one state in a laser beam. So what matters is the rule about states, not a lack of room.",
        };
      },
      (r) => {
        const [atom, last, inner, full, z] = r.pick([["sodium", "3s", "2p", 10, 11], ["magnesium", "3s", "2p", 10, 12], ["potassium", "4s", "3p", 18, 19], ["calcium", "4s", "3p", 18, 20], ["lithium", "2s", "1s", 2, 3]] as const);
        return {
          question: `When ${atom} meets another atom that wants an electron, which one does it give away?`,
          right: [`One from ${last}, in the outermost shell`, `It's the farthest out, and ${full} electrons farther in shield it from the nucleus.`],
          wrong: [[`None, because all ${z} charges of the nucleus hold on to every one of them`, `The last electron feels only a small part of those ${z} charges. The ${full} electrons farther in shield most of them, so a few eV is enough to remove it.`, "full-charge"], atom === "lithium" ? ["Any of the three, because all electrons are alike", "They are alike, that's true. But they're in different states, and what matters is how tightly each one is held.", "wrong-cause"] : [`One from ${inner}, because that's where most of them are`, "There are more of them there, that's true. But what matters is how tightly each one is held, and a full shell farther in is held very tightly.", "wrong-cause"]],
          solution: ["The easiest one to remove is the one that's held most loosely.", `That's in ${last}, because it's the farthest out and the ${full} electrons farther in shield most of the nucleus.`, `So it gives away an electron from ${last}.`],
          sense: "It takes only a few eV, and an ordinary chemical reaction can supply that.",
          because: "Measure the energy for removing one electron after another. It starts at a few eV, and as soon as you have to break into a full shell, the price goes up many times.",
        };
      },
      (r) => {
        const [atom, z, end, weight, other] = r.pick([["helium", 2, "1s", "light", "Hydrogen is lighter still"], ["neon", 10, "2p", "light", "Fluorine is just as light"], ["argon", 18, "3p", "heavy", "Potassium is just as heavy"], ["krypton", 36, "4p", "heavy", "Bromine is just as heavy"]] as const);
        return {
          question: `${capital(atom)} hardly reacts with anything. Why not?`,
          right: ["Its outermost shell is full, with no low place for another electron", `A full shell is held tightly. And with ${end} full, one more electron would have to start a new shell far outside.`],
          wrong: [[`Its atoms are too ${weight} to grab on to other atoms when they meet`, `Weight has nothing to do with it. ${other} and reacts with nearly everything.`, "whole-atom"], ["Its electrons don't feel the nucleus, because they shield each other from it", "Electrons in the same shell shield very little. They feel the nucleus strongly, and that's why none of them leaves.", "perfect-hiding"], [`It has an even number of electrons, ${z}, so none of them is left single`, "Oxygen has an even number too, 8, and it reacts with most things. What matters is whether the shell is full.", "wrong-cause"]],
          solution: [`Fill in the ${z} electrons. The last ones go into ${end}, and that makes it full.`, "Taking one away costs a lot, because the partners in the same shell shield very little of the nucleus.", "Adding one doesn't work either. It would have to go into a new shell, where almost all of the charge is shielded.", "So the atom doesn't give electrons away and doesn't take any."],
          sense: "That makes gases like this useful wherever nothing should react, as in lamps and around hot metal that's being welded.",
          because: `On the staircase of the elements, ${atom} is at a peak, and the next element after it is a metal that gives an electron away very easily.`,
        };
      },
    ],
    2: [
      (r) => {
        const [a, b, begin, before, real] = r.pick([["boron", "beryllium", "2p", "2s", "8.3"], ["aluminum", "magnesium", "3p", "3s", "6"], ["gallium", "zinc", "4p", "4s and 3d", "6"]] as const);
        return {
          question: `${capital(a)} has one charge more in its nucleus than ${b}, its neighbor on the left. But its last electron is easier to remove. Why?`,
          right: [`${capital(before)} ${before.includes("and") ? "are" : "is"} full, so the last electron has to start ${begin}, which is higher`, "A p electron stays away from the nucleus and feels less of its charge."],
          wrong: [["More electrons push harder, so each atom holds its last one more loosely than the atom before", "Then the energy would go down all along the row. In most steps it goes up, because the nucleus gains a charge each time.", "crowding"], ["The other electrons shield it completely, from all but a single charge of the nucleus", `Then removing it would take less than 4 eV. The measured value is ${real} eV, because electrons in the same shell shield only partly.`, "perfect-hiding"], [`${capital(a)} is heavier, and heavier atoms hold their electrons more loosely`, "The next elements in the row are heavier still, and they hold on more tightly.", "whole-atom"]],
          solution: [`In ${b} the loosest electron is in an s cloud, which reaches right to the nucleus.`, `That cloud has room for two, so now it's full.${before.includes("and") ? " 3d is full as well." : ""}`, `The next electron has to go into ${begin}. A p cloud is zero at the nucleus, so this electron dives less and its state is higher.`, "That costs more than the extra charge gains, so the electron comes off more easily."],
          sense: `After that the energy goes up again, because the next electrons join ${begin} while the nucleus gains charge.`,
          because: "You see the same drop in the second, the third and the fourth row, each time right at the first element with an electron in a p state.",
        };
      },
      (r) => {
        const [a, b, cloud] = r.pick([["oxygen", "nitrogen", "2p"], ["sulfur", "phosphorus", "3p"], ["selenium", "arsenic", "4p"]] as const);
        return {
          question: `From ${b} to ${a}, the energy to remove an electron drops a little, even though the nucleus gains a charge. What's new in ${a}?`,
          right: [`Its fourth ${cloud} electron has to share a cloud with a partner that pushes it`, `In ${b} the three ${cloud} electrons are in three different clouds.`],
          wrong: [[`The ${cloud} states are full, so the last electron has to start a new shell`, `They have room for six electrons, and ${a} has only four there.`, "off-by-one"], ["The new electron is shielded from the nucleus by all the others", "Electrons in the same shell shield very little. If that were the reason, the energy would drop at every step.", "perfect-hiding"], [`${capital(a)} has no room left for one more electron in this shell`, "Room isn't the point. The next element adds one more electron to the same shell, and it holds on more tightly again.", "crowding"]],
          solution: [`There are three ${cloud} clouds, along x, y and z.`, `In ${b}, three electrons take one each, which keeps them out of each other's way.`, `In ${a}, the fourth one has to join another in the same cloud.`, "Those two push each other harder than electrons in different clouds do, so one of them comes off a little more easily."],
          sense: "It's only a small dip. After it, the energy keeps rising to the end of the row.",
          because: "The dip comes in the second, the third and the fourth row, each time right after the p clouds are half full. So it has to do with sharing a cloud, not with the size or weight of the atom.",
        };
      },
      (r) => {
        const [from, to, n, clouds, wrong, level] = r.pick([["sodium", "argon", 8, "3s and 3p", 18, 3], ["potassium", "krypton", 18, "4s, 3d and 4p", 32, 4], ["rubidium", "xenon", 18, "5s, 4d and 5p", 50, 5], ["cesium", "radon", 32, "6s, 4f, 5d and 6p", 72, 6]] as const);
        return {
          question: `How many elements are there in the row from ${from} to ${to}, and why?`,
          right: [`${n}, because that row fills ${clouds}`, "An s state has 2 places, p has 6, d has 10 and f has 14."],
          wrong: [[`${wrong}, because level ${level} has ${wrong} places`, `Level ${level} does have that many. But its states with large l stay away from the nucleus, so they're higher than the s state of the next level and fill later.`, "wrong-cause"], [`${n === 8 ? 10 : n === 18 ? 8 : 18}, because ${n === 8 ? "each row is two longer than the last" : n === 18 ? "every row after the first has 8" : "the rows stay at 18 from the fourth on"}`, "Count the places in the clouds that get filled. The numbers go 2, 8, 8, 18, 18, 32, 32.", "off-by-one"]],
          solution: ["A row starts with a new s state and ends when the p states of the same shell are full.", `From ${from} to ${to}, that fills ${clouds}.`, `Their places add up: ${{ 8: "2 + 6 = 8", 18: "2 + 10 + 6 = 18", 32: "2 + 14 + 10 + 6 = 32" }[n]}.`],
          sense: "Every row is made of 2, 6, 10 and 14, which are twice the odd numbers 1, 3, 5 and 7.",
          because: `The next element after ${to} is another metal with a single loose s electron, so that's exactly where a new row has to start.`,
        };
      },
      (r) => {
        const [names, cloud, outer, next, first] = r.pick([["Iron, cobalt and nickel", "3d", "4s", "4p", "gallium"], ["Manganese, iron and cobalt", "3d", "4s", "4p", "gallium"], ["The fourteen metals from lanthanum on", "4f", "6s", "6p", "thallium"]] as const);
        return {
          question: `${names} are very much alike, even though each has one more electron than the one before. Where does that electron go?`,
          right: [`Into ${cloud}, inside the ${outer} cloud, so the outside stays the same`, "Other atoms only run into the outside, and that hardly changes."],
          wrong: [[`Into ${next}, because the p state comes right after ${outer} in the same shell`, `${next} is higher than ${cloud}. It starts to fill only from ${first} on, when ${cloud} is full.`, "wrong-shape"], ["Into the outermost shell, but one more or less doesn't matter in an atom that big", "On the outside, one electron matters a lot. Sodium and magnesium differ by one there, and they behave quite differently.", "whole-atom"]],
          solution: [`After ${outer}, the ${cloud} states are the next to fill.`, `They belong to a lower level, and their clouds are farther in than ${outer}.`, `So the new electrons fill up the inside, while the ${outer} electrons stay on the outside.`, "That outside is all the other atoms run into, so the elements behave alike."],
          sense: "Metals that are this much alike can be hard to tell apart and to separate in the lab.",
          because: "When a new electron does go on the outside, as it does from sodium to magnesium, the element behaves differently right away.",
        };
      },
      (r) => {
        const [metal, s, taker, free] = r.pick([["sodium", "3s", "chlorine", "3p"], ["potassium", "4s", "bromine", "4p"], ["lithium", "2s", "fluorine", "2p"], ["sodium", "3s", "fluorine", "2p"]] as const);
        return {
          question: `${capital(metal)} and ${taker} react with each other and make a salt. What do the electrons do?`,
          right: [`The loose ${s} electron of ${metal} moves over to the free place in ${taker}`, `Then both have full shells on the outside, and the two charged atoms attract each other.`],
          wrong: [[`One moves from ${taker} to ${metal}, because ${taker} has more of them to give`, `${capital(taker)} holds its electrons tightly. The partners in its shell shield very little of the nucleus.`, "perfect-hiding"], ["All outer electrons spread evenly over both atoms", "They go where the energy is lowest, and that's the free place where the nucleus pulls hard.", "crowding"], ["The two nuclei join, and all electrons are shared", "Nuclei stay as they are in chemistry. Only the outermost electrons move.", "whole-atom"]],
          solution: [`${capital(metal)} has a single ${s} electron outside full shells, and it takes only a few eV to remove it.`, `${capital(taker)} is missing one electron in ${free}, so it has a free place where the nucleus pulls hard.`, "So the electron moves over.", "Now one atom is plus and the other is minus, so they attract each other. That's the salt."],
          sense: "Table salt forms in just this way, from sodium, a metal that reacts violently with water, and chlorine, a poisonous gas.",
          because: "When the salt dissolves in water it comes apart into charged atoms, the metal with one plus charge and the other with one minus charge. So exactly one electron has moved over.",
        };
      },
      (r) => {
        const [a, b, shell] = r.pick([["lithium", "fluorine", "second"], ["sodium", "chlorine", "third"], ["beryllium", "oxygen", "second"], ["magnesium", "sulfur", "third"]] as const);
        return {
          question: `${capital(a)} and ${b} both have their outermost electrons in the ${shell} shell. ${capital(b)} has more electrons. Which atom is larger?`,
          right: [capital(a), `The nucleus of ${b} has more charge, and electrons in the same shell shield very little of it. So the whole shell gets pulled in.`],
          wrong: [[capital(b), "More electrons don't have to take up more space. They're in the same shell, and the nucleus pulls all of them harder.", "crowding"], ["They're the same size, because the shell is the same", "The shell has the same number, but the pull on it isn't the same.", "perfect-hiding"]],
          solution: [`Both are filling the ${shell} shell, and both have the same inner electrons.`, `${capital(b)} has more charge in its nucleus.`, "The extra electrons are next to each other in the same shell and shield very little of that charge.", `So each one is pulled harder and the cloud shrinks. That makes ${a} the larger one.`],
          sense: "Atoms get smaller along each row, and then the next row starts with a big one again.",
          because: `It takes more energy to pull an electron off ${b} than off ${a}, and in the same shell, an electron that's held more tightly is closer in.`,
        };
      },
    ],
    3: [
      (r) => {
        const at = r.int(0, ONE_BY_ONE.length - 1), [atom, row, list] = ONE_BY_ONE[at], row_ = ONE_BY_ONE.filter((x) => x[1] === row), others = r.some(row_.filter((x) => x[0] !== atom), 3), count = (name_: string) => row_.findIndex((x) => x[0] === name_) + 1;
        return {
          question: `You remove electrons one after another from an atom in the ${row} row, the one that starts with ${row === "second" ? "lithium" : "sodium"}. It takes ${listed(list.map((x) => `${num(x)}`))} eV. Which atom is it?`,
          right: [capital(atom), `The big jump comes after ${many(count(atom), "electron")}, so that's how many were in the outermost shell.`],
          wrong: others.map(([name_]) => [capital(name_), `${capital(name_)} has ${many(count(name_), "electron")} in its outermost shell, so the jump would come after ${count(name_) === 1 ? "the first one" : `${count(name_)}`}.`, Math.abs(count(name_) - count(atom)) === 1 ? "off-by-one" : "wrong-shape"]),
          solution: ["Each electron is harder to remove than the one before, because there are fewer left to shield the nucleus.", `But at one point the energy jumps way up. Here that's after ${count(atom) === 1 ? "the first electron" : `${count(atom)} electrons`}.`, "That's where the outermost shell is empty and you have to break into a full shell farther in.", `So the outermost shell had ${many(count(atom), "electron")}. In this row, that's ${atom}.`],
          sense: "Measurements like these were one of the ways people learned that electrons come in shells.",
          because: `After you remove ${many(count(atom), "electron")}, what's left has as many electrons as ${row === "second" ? "helium" : "neon"}, one of the hardest atoms to take an electron from.`,
        };
      },
      (r) => {
        const [low, top, far, thing, water, angle, between] = r.pick([["selenium", "oxygen", "two shells", "hydrogen selenide, H₂Se", "water, H₂O, with 104.5°", "91°", "hydrogen sulfide, H₂S, it is 92°"], ["tellurium", "oxygen", "three shells", "hydrogen telluride, H₂Te", "water, H₂O, with 104.5°", "90°", "hydrogen sulfide, H₂S, it is 92°"], ["phosphorus", "nitrogen", "one shell", "phosphine, PH₃", "ammonia, NH₃, with 107°", "93.5°", "arsine, AsH₃, with a still larger atom, it is 92°"], ["arsenic", "nitrogen", "two shells", "arsine, AsH₃", "ammonia, NH₃, with 107°", "92°", "phosphine, PH₃, it is 93.5°"]] as const);
        return {
          question: `${capital(low)} is in the same column as ${top}, so its outside is the same, just ${far} farther out. What angle do you expect between the bonds in ${thing}, compared with ${water}?`,
          right: ["Closer to 90°", "The hydrogens sit on clouds at right angles. The bigger atom keeps them farther apart, so they push each other less."],
          wrong: [["The same angle, because the outside is the same", "It's the same kind of clouds, that's right. But the hydrogens are farther apart here, so whatever widened the angle is weaker.", "wrong-cause"], ["A wider angle, because a heavier atom has more electrons that push", "The push that matters is between the hydrogens, and they're farther from each other here.", "crowding"], [top === "nitrogen" ? "120°, all in one plane, so that the hydrogens are as far apart as possible" : "180°, so that the hydrogens are as far apart as possible", "Each bond is at the end of its own cloud, and those clouds are at right angles. The push only widens the angle a little.", "crowding"]],
          solution: ["Each hydrogen shares an electron from its own p cloud, and p clouds are at right angles. That alone would give 90°.", "In the small atom the hydrogens are close together, and the push between them widens the angle. Some mixing with the s cloud widens it too.", "In a bigger atom, both effects are weaker.", `So the angle should be closer to 90°, and the measured value is ${angle}.`],
          sense: `In ${between}.`,
          because: `If you go down the column step by step, the measured angles get closer to 90° each time and never turn back.`,
        };
      },
      () => ({
        question: "Helium has two electrons in 1s, and beryllium has two on the outside in 2s. Beryllium is a metal that reacts, but helium reacts with nothing. Why are they so different?",
        right: ["There's a 2p state right above 2s, but level 1 has no p state", "So helium has a full shell, and its next free state is a whole level higher. Beryllium has free places just a little above its last two electrons."],
        wrong: [["Helium has only two electrons, and an atom that small has none to give away", "Hydrogen has only one, and it reacts with nearly everything. What matters is which free places are near the outermost electrons.", "whole-atom"], ["Helium is a gas, and gases don't react", "Oxygen and chlorine are gases too, and they react with nearly everything.", "wrong-cause"], ["The two electrons of helium shield each other completely from the nucleus", "They shield only part of it, because they're equally far out. That's why it takes 24.6 eV to remove one.", "perfect-hiding"]],
        solution: ["Look at what comes right after the two s electrons.", "Level 1 has only 1s, because l has to be smaller than n. So helium's shell is full, and the next state is 2s, far above.", "Level 2 also has 2p, only a few eV above 2s. With a little energy one electron can go up there, and that gives two single electrons for two bonds.", "So in the table helium is above neon, not above beryllium."],
        sense: "It isn't enough to count the outermost electrons. You also have to ask how many places the shell has.",
        because: "The energies tell you the same thing. It takes 24.6 eV to remove an electron from helium, more than from any other atom, but only 9.3 eV from beryllium.",
      }),
      (r) => {
        const ask = r.pick(["the first three elements that don't react with anything", "the first three elements with a full outermost shell"]);
        return {
          question: `Suppose the electron had no spin, so that each cloud held one electron instead of two. The clouds would still fill in the same order: 1s, 2s, 2p, 3s, 3p, 4s and so on. What numbers would ${ask} have?`,
          right: ["1, 5 and 9", "There's one place in 1s, then 1 + 3 = 4 more in 2s and 2p, then 4 more in 3s and 3p."],
          wrong: [["2, 10 and 18", "Those are helium, neon and argon in our world, with two electrons in each cloud.", "counted-part"], ["1, 5 and 14", "That would be true if 3d filled together with 3s and 3p. But 4s comes before 3d.", "limits-of-l"], ["1, 2 and 6", "2s alone isn't a full shell, because 2p is only a little higher.", "off-by-one"]],
          solution: ["Each s state has one cloud, each p state has three.", "The first shell is just 1s, so it has 1 element.", "The second shell is 2s and 2p, which adds 1 + 3 = 4. That makes 5.", "The third shell is 3s and 3p, which adds 4 more. That makes 9."],
          sense: "Each number is half of the one in our world, because each cloud holds half as many.",
          because: "Hydrogen would then be the first of them. Its only electron would fill the first shell, so hydrogen wouldn't react with anything.",
        };
      },
      () => ({
        question: "The rows have 2, 8, 8, 18, 18, 32 and 32 elements, and the last known one ends with number 118. In the next row, g states, with l = 4, would come in for the first time. If the pattern continues, which number ends that row?",
        right: ["168", "8s, 5g, 6f, 7d and 8p have 2 + 18 + 14 + 10 + 6 = 50 places, and 118 + 50 = 168."],
        wrong: [["150", "That adds another 32. But the g states bring 18 more places.", "counted-part"], ["159", "You counted 9 places for the g states. That's how many clouds there are, and each one holds two electrons.", "counted-part"], ["246", "That adds the 128 places of the whole level 8. But its states with a large l would fill much later.", "limits-of-l"]],
        solution: ["A state with l has 2l + 1 clouds and 2 × (2l + 1) places. For l = 4 that is 18.", "The row would fill 8s, 5g, 6f, 7d and 8p.", "That's 2 + 18 + 14 + 10 + 6 = 50 places.", "The row would end at 118 + 50 = 168."],
        sense: "Nobody has made elements like that. Nuclei with that much charge fall apart very quickly, and the electrons near them move so fast that the simple order may not hold.",
        because: "The lengths of the rows are twice the squares 1, 4, 9 and 16, and every one after the first is used twice. The next square is 25, and twice that is 50.",
      }),
      () => ({
        question: "Suppose electrons were like photons, so that any number of them could share a state. The pull and the push between charges stay the same. What would an atom with 50 electrons look like?",
        right: ["All 50 would be in the lowest cloud, one tiny ball", "Nothing would force them into higher states, and the strong nucleus pulls the cloud in tight."],
        wrong: [["Much like today, because the electrons push each other into shells", "The push makes the cloud a little wider, but it doesn't make shells. For that, states have to be taken.", "crowding"], ["Larger than today, because 50 electrons need more room", "The nucleus pulls with 50 charges, which is stronger than the push. The cloud would shrink.", "crowding"], ["The electrons would fall into the nucleus", "Not even then. Squeezing a wave costs energy of motion, so there's a lowest state, and it has a definite size.", "planet"]],
        solution: ["Every electron goes to the lowest state that's open to it. Without the exclusion principle, that's 1s for all of them.", "The nucleus has 50 charges, and the other electrons shield only part of that, because they're all equally far out.", "So the cloud is many times smaller than in hydrogen, and it takes well over a thousand eV to remove an electron.", "There's no loose electron on the outside, so there are no bonds and no columns."],
        sense: "Every heavier element would be smaller than the last and hold on to its electrons even tighter. There'd be no soft metals, no water and nobody to ask.",
        because: "Very cold helium atoms show what happens without this rule, because a huge number of them gather in the same lowest state.",
      }),
      (r) => {
        const [atom, thing, bonds] = r.pick([["Carbon", "methane, CH₄,", "four"], ["Silicon", "silane, SiH₄,", "four"], ["Carbon", "diamond", "four"]] as const);
        return {
          question: `${atom} has two s electrons and only two single p electrons on the outside. But in ${thing} it makes ${bonds} equal bonds, 109.5° apart. How does it do that?`,
          right: ["It lifts one s electron, and the s and the three p clouds mix into four equal ones", "They point to the corners of a tetrahedron, and making four bonds more than pays for the lifting."],
          wrong: [["Two bonds go to the p clouds and two to the s electrons, and the push makes them equal", "A full s cloud has no single electron to share. And two kinds of clouds wouldn't make four equal bonds.", "crowding"], ["Only the two p electrons make real bonds, and the other two neighbors are held loosely", "You counted the two single p electrons and stopped there. But measurements show that all four bonds are equally strong, so the s electrons have to take part.", "counted-part"], ["The four neighbors move around it and are 109.5° apart on average", "The directions are fixed. In a diamond, for example, every atom stays in its place.", "planet"]],
          solution: ["With s² p² there are only two single electrons, which would make two bonds.", "If one s electron moves up into the empty p cloud, there are four single electrons, one s and three p.", "You can mix clouds, like any base states. One s and three p give four clouds of the same shape, pointing as far from each other as possible.", "That's a tetrahedron, with 109.5° between them. Two extra bonds release more energy than the lifting costs."],
          sense: "Do the same with carbon at every corner, on and on, and you have a diamond.",
          because: "Measurements show that all four bonds are equally long and equally strong. Two bonds of one kind and two of another couldn't be like that.",
        };
      },
    ],
  }),
};

const ideas: Idea[] = [levelsAndLight, waveThatStays, cloudDistance, cloudShape, addresses, hiddenCharge, closeIn, fillingUp];

export const coach: LessonCoach = {
  lesson: "hydrogen-atom", mistakes, ideas,
  questions: {
    // What is wrong with an energy of −10 eV for hydrogen?
    "1o6gdlk": {
      idea: "wave-that-stays", level: 1, options: [{ mistake: "any-energy", work: ["Only the right energies have a curve at all."] }, null, { mistake: "planet", work: ["It doesn't have enough energy to stay up, so it falls in."] }],
      solution: ["The equation gives a curve for every energy, including −10 eV.", "Close in, the curve swings. Far out, it's a mixture of a decaying part and a growing part.", "−10 eV is between the levels −13.6 and −3.4, so some of the growing part gets mixed in, and it wins in the end.", "A wave like that says the electron is almost certainly infinitely far away, and that isn't an electron in an atom."],
      sense: "It's like a string held at both ends. You can pluck it any way you like, but it can only play certain notes.",
    },
    // An electron drops from level 3 to level 2. What is the wavelength of the light?
    "1lrfluc": {
      idea: "levels-and-light", level: 2,
      typed: [
        { value: 1.889, why: "That's the energy of the photon in eV. The wavelength is 1240 divided by it.", mistake: "stopped-early", work: ["13.6 × (1/4 − 1/9) = 1.889"] },
        { value: 2342, why: "You multiplied. More energy means a shorter wave, so divide 1240 by the energy.", mistake: "upside-down", work: ["1240 × 1.889 = 2,342"] },
        { value: 547, why: "You divided 13.6 by n. The levels go with n².", mistake: "evenly", work: ["13.6 / 2 − 13.6 / 3 = 2.267 eV", "1240 / 2.267 = 547"] },
        { value: 364.7, why: "That's only level 2. The electron doesn't come from zero, it comes from level 3.", mistake: "counted-part", work: ["1240 / 3.4 = 365"] },
        { value: 820.6, why: "That's only level 3. A jump has two ends.", mistake: "counted-part", work: ["1240 / 1.511 = 821"] },
      ],
      solution: ["Level 2 is 13.6 / 4 = 3.4 eV below zero, and level 3 is 13.6 / 9 = 1.511 eV below zero.", "The photon carries away the difference: 3.4 − 1.511 = 1.889 eV.", "Energy times wavelength is 1240, so the wavelength is 1240 / 1.889 = 656 nm."],
      sense: "Your eye sees from about 400 to 700 nm, and 656 is red. It's the color of the glowing hydrogen clouds in the sky.",
    },
    // Use the recipe for level 2. At which distance is u zero?
    "1no821b": {
      idea: "wave-that-stays", level: 2,
      typed: [
        { value: 0.5, why: "That's the size of a₂. The bracket 1 − r/2 is zero where r is 1 over that.", mistake: "upside-down", work: ["a₂ = −0.5"] },
        { value: 1, why: "You didn't divide by k (k + 1), which is 1 × 2 = 2. So a₂ is −½, not −1.", mistake: "counted-part", work: ["a₂ = 2 × (−½) = −1", "1 − r = 0"] },
        { value: 4, why: "You left out the 2 in front of the bracket. Or you used n², the distance where you find the 2p electron most often.", mistake: "counted-part", work: ["a₂ = (−½) / 2 = −¼", "1 − r/4 = 0"] },
        { value: 0.106, why: "That's in nanometers. The question asks for units of 0.053 nm.", mistake: "stopped-early", work: ["2 × 0.053 = 0.106"] },
      ],
      solution: ["Use the recipe with k = 1 and α = ½: a₂ = 1 × 2 × (½ × 1 − 1) / (1 × 2).", "The bracket is −½, so a₂ = 2 × (−½) / 2 = −½.", "With k = 2 the bracket is ½ × 2 − 1 = 0, so the list stops.", "That gives u = e^(−r/2) × (r − ½ r²) = e^(−r/2) × r × (1 − r/2).", "The exponential is never zero. So u is zero at r = 0 and where r/2 = 1, which is r = 2."],
      sense: "That's one gap for the round cloud of level 2, just as n − l − 1 = 2 − 0 − 1 says. You can see it in the graph of the clouds.",
    },
    // What does an electron in the lowest state of hydrogen look like?
    "1sbfeu0": {
      idea: "cloud-distance", level: 1, options: [{ mistake: "planet" }, { mistake: "planet", work: ["The lowest energy means nothing moves."] }, null],
      solution: ["The wave of the lowest state is e^(−r). It's largest at the nucleus and dies away the same in every direction.", "Nothing in it goes around, because l is 0. So it isn't a planet.", "It isn't at rest either. A wave squeezed into such a small space is sharply bent, and that means energy of motion, 13.6 eV on average.", "So it's a round cloud, thickest at the center."],
      sense: "A cloud like that looks the same from every side, and it never changes. That's why an atom left alone can last forever.",
    },
    // An electron has l = 2 and m = 1. Can you ever find it straight above the nucleus?
    "12tkyk4": {
      idea: "cloud-shape", level: 1, options: [{ mistake: "wrong-shape", work: ["A cloud is round, so every direction is the same."] }, null, { mistake: "wrong-shape", work: ["It has two lobes, one above and one below."] }],
      solution: ["Turn everything about the vertical axis. A point straight above the nucleus stays where it is.", "So the amplitude there can't change.", "But a state with m = 1 gets multiplied by e^(i × angle) when you turn it. After half a turn that's −1.", "Only zero is equal to its own opposite. So the amplitude there is zero, and you never find the electron there."],
      sense: "The same is true for every m that isn't 0, whatever l is, and it's true straight below as well.",
    },
    // l = 3 and m = 0: in which other direction is it never found?
    "1ulpxwp": {
      idea: "cloud-shape", level: 3,
      typed: [
        { value: 33.69, why: "2/3 is the square of ρ/z. Take the square root before you look for the angle.", mistake: "stopped-early", work: ["tan θ = 0.667"] },
        { value: 50.77, why: "You used z/ρ for the tangent. The angle is measured from the axis, so ρ is on top.", mistake: "upside-down", work: ["tan θ = √1.5 = 1.225"] },
        { value: 54.74, why: "That's the gap for l = 2, where the bracket is z² − ½ρ².", mistake: "wrong-shape", work: ["tan θ = √2 = 1.414"] },
        { value: 45, why: "You spaced the gaps evenly over the angles. Where they are depends on the shape.", mistake: "evenly" },
      ],
      solution: ["The shape is z³ − (3/2) z ρ² = z × (z² − (3/2) ρ²).", "It's zero on the level, where z = 0. The other gap is where the bracket is zero: z² = (3/2) ρ².", "So (ρ/z)² = 2/3, and ρ/z = √(2/3) = 0.816.", "ρ/z is the tangent of the angle from the axis, because ρ is the distance from the axis and z is the distance along it. The angle is 39.2°."],
      sense: "So l = 3 has three gaps: 39.2°, 90° and 140.8°. The same angles belong to a hidden spin 3.",
    },
    // Which of these electrons cannot exist?
    "1q19s7s": {
      idea: "addresses", level: 1, options: [{ mistake: "limits-of-l", work: ["3 and s don't go together."] }, null, { mistake: "limits-of-l", work: ["4 and p don't go together."] }],
      solution: ["Turn the letters into numbers: s is l = 0, p is l = 1, d is l = 2.", "The list of powers starts at l + 1 and stops at n, so l can be at most n − 1.", "3s has l = 0, and up to 2 is allowed. 4p has l = 1, and up to 3 is allowed. So both exist.", "2d has l = 2, but only up to 1 is allowed, so it can't exist."],
      sense: "The first d state is 3d, and it fills late. That's why the periodic table has d metals only from the fourth row on.",
    },
    // The 3d cloud. At what distance is the electron found most often?
    "1byb7mf": {
      idea: "cloud-distance", level: 2,
      typed: [
        { value: 3, why: "You set the distance equal to the power. But the exponential pulls down with only ⅓, so the balance is three times farther out.", mistake: "evenly", work: ["r = 3"] },
        { value: 6, why: "That's where ψ itself is largest, with the power 2. For a distance the room in the shell counts too, so use u.", mistake: "box-or-shell", work: ["2/r = ⅓"] },
        { value: 0.477, why: "That's in nanometers. The question asks for units of 0.053 nm.", mistake: "stopped-early", work: ["9 × 0.053 = 0.477"] },
        { value: 18, why: "That's where the energy of motion E + 2/r runs out. The electron is seldom that far out.", mistake: "wrong-shape", work: ["2/r = 1/9"] },
      ],
      solution: ["The list has only one power, r³. So u = r³ e^(−r/3).", "You find the electron most often where u² is largest, and the slope of u is zero there.", "The power brings in 3/r and the exponential brings in −⅓: slope of u = (3/r − ⅓) × u.", "3/r = ⅓ gives r = 9 units, or 0.48 nm."],
      sense: "It's 1 for 1s, 4 for 2p and 9 for 3d. For the largest l it's always n².",
    },
    // How many different states does level 3 have, with spin counted?
    jmrsk2: {
      idea: "addresses", level: 1,
      typed: [
        { value: 9, why: "That's the number of clouds. Each one comes with spin up and with spin down.", mistake: "counted-part", work: ["1 + 3 + 5 = 9"] },
        { value: 6, why: "You counted one cloud for each l, but there are 2l + 1.", mistake: "counted-part", work: ["3 × 2 = 6"] },
        { value: 10, why: "That's only the states with l = 2. The ones with l = 0 and l = 1 belong to level 3 as well.", mistake: "counted-part", work: ["5 × 2 = 10"] },
        { value: 32, why: "You let l go up to 3. It stops at n − 1 = 2.", mistake: "limits-of-l", work: ["1 + 3 + 5 + 7 = 16", "16 × 2 = 32"] },
      ],
      solution: ["In level 3, l can be 0, 1 or 2.", "Each l has 2l + 1 clouds: 1 + 3 + 5 = 9.", "Each cloud comes with two spins, so there are 9 × 2 = 18 states."],
      sense: "That's 3 × 3 clouds, counted twice. For any level it's 2 n².",
    },
    // If the two electrons of helium did not feel each other. How much energy does their pushing contribute?
    hk6z9p: {
      idea: "hidden-charge", level: 2,
      typed: [
        { value: 79, why: "That's the true cost of removing both. Compare it with what it would be if they didn't push each other.", mistake: "stopped-early", work: ["24.6 + 54.4 = 79.0"] },
        { value: 108.8, why: "That's the cost without any pushing. You still have to subtract the true cost.", mistake: "stopped-early", work: ["2 × 54.4 = 108.8"] },
        { value: 24.6, why: "That's what it takes to remove the first electron. The push is the difference between that and 54.4.", mistake: "stopped-early" },
        { value: 11, why: "You let each electron shield one whole charge from the other, but they shield only part of one.", mistake: "perfect-hiding", work: ["24.6 − 13.6 = 11.0"] },
      ],
      solution: ["Without the push, each electron would be held with 4 × 13.6 = 54.4 eV. Both together, that's 108.8 eV.", "In fact the first one takes 24.6 eV. Then the second is alone and takes 54.4, which makes 79.0 eV together.", "The difference is 108.8 − 79.0 = 29.8 eV.", "That's how much energy their push contributes."],
      sense: "That's a big part of the total. So you can't ignore the push, and you have to include at least its average.",
    },
    // Suppose the two inner electrons of lithium hid exactly two of the three charges.
    "1p9ks21": {
      idea: "hidden-charge", level: 1,
      typed: [
        { value: 30.6, why: "You used all three charges, but two of them are shielded.", mistake: "full-charge", work: ["13.6 × 9 / 4 = 30.6"] },
        { value: 13.6, why: "That's for level 1. This electron is in level 2.", mistake: "counted-part" },
        { value: 6.8, why: "The energy goes as 1/n², not as 1/n.", mistake: "evenly", work: ["13.6 / 2 = 6.8"] },
        { value: 5.4, why: "That's the measured value. The question asks for the simple estimate, with two charges shielded all the time.", mistake: "stopped-early" },
      ],
      solution: ["Three charges minus the two that are shielded leaves one, just like in hydrogen.", "The electron is in level 2, because two electrons already fill 1s.", "Level 2 of hydrogen is 13.6 / 2² = 13.6 / 4 = 3.4 eV below zero. So it would take 3.4 eV."],
      sense: "The measured value is 5.4 eV. The estimate is about the right size, and the difference tells you that the electron dives inside now and then.",
    },
    // In hydrogen the 2s and the 2p state have the same energy. Why is 2s lower in lithium?
    bl6qam: {
      idea: "close-in", level: 2, options: [null, { mistake: "wrong-cause" }, { mistake: "wrong-cause" }],
      solution: ["In lithium, the two inner electrons shield two of the three charges from any electron that stays outside them.", "The 2s cloud isn't zero at the nucleus, but the 2p cloud starts out as r, so it's zero there.", "So the 2s electron gets inside the inner cloud more often, and close to the nucleus it feels nearly the full charge.", "On average it's pulled harder, so it's lower. Hydrogen has no inner cloud, so diving in gains nothing there."],
      sense: "In bigger atoms this can matter even more. In potassium, the diving puts 4s below 3d.",
    },
    // Why are sodium and potassium so alike?
    cesj39: {
      idea: "filling-up", level: 1, options: [{ mistake: "whole-atom" }, { mistake: "whole-atom" }, null],
      solution: ["Sodium has 11 electrons: 1s² 2s² 2p⁶ 3s¹. Potassium has 19: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹.", "Both have a single s electron outside full shells.", "The full shells shield most of the nucleus from it, so it's held loosely, with 5.1 and 4.3 eV.", "Other atoms only run into that outside, so both do the same things."],
      sense: "Lithium, rubidium and cesium are in the same column, and they all react with water.",
    },
    // What stops all of the electrons in gold from going into the lowest state?
    swujiy: {
      idea: "filling-up", level: 1, options: [{ mistake: "crowding" }, null, { mistake: "crowding" }],
      solution: ["The nucleus of gold pulls with 79 charges. That's much stronger than the push between the electrons.", "So if the push were all there was, they'd all be in one small cloud.", "What stops them is the exclusion principle: no two electrons can be in the same state.", "The lowest cloud has two states, one for each spin. The other 77 electrons have to go higher."],
      sense: "That's why a gold atom is about as big as many much lighter atoms, and why it has an outside it can use to make bonds.",
    },
  },
};
