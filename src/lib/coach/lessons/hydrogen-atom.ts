/** The coach for "Hydrogen and the table of elements". See README.md in the folder above. */
import type { Random } from "../random";
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, many, num, plus, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "counted-part", habit: "part", name: "Counted only a part",
    thinking: "One piece stood out, such as one level, one cloud or one of the two spins, and you worked it out well. Nothing in the number shows that another piece is missing.",
    why: [
      "A ball that rolls from the third stair down to the second does not set free all the energy of the third stair. What counts is the difference between the two. So a jump always needs both its levels.",
      "With states it is the same. Level 2 has the 2s cloud and three 2p clouds, and each has room for spin up and spin down. That makes ten electrons together with the first shell, and neon is full with just ten.",
    ],
    fix: "Write the list first: both ends of a jump, every l, every m and both spins.",
    always: "Both ends of the jump, every cloud, both spins.",
  },
  {
    id: "evenly", habit: "scaling", name: "Lost a square",
    thinking: "Twice the number, twice the result, or half of it. That is true for so many things that a square slips by unseen.",
    why: [
      "Check it on the red line of hydrogen. With 13.6 ÷ n the levels 2 and 3 would lie at 6.8 and 4.5 eV, and the light of the jump would have 2.3 eV. That is green. With n² it is 1.9 eV, and that is red.",
      "With the charge of the nucleus the square has two reasons. Twice the charge pulls twice as hard, and the cloud shrinks to half the size, so the electron is also twice as near. Two times two is four.",
    ],
    fix: "Energies go with the square of the charge and with 1/n². The size of the cloud goes with n² and with 1 over the charge.",
    always: "Square the n and square the charge, then divide.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the division over",
    thinking: "You had the right numbers, and they went together the wrong way around. In a formula with a fraction it is easy to lose which one stands below.",
    why: [
      "Violet light has more energy in each photon than red light, and its waves are shorter: 3.1 eV and 400 nm against 1.8 eV and 700 nm. So more energy means a shorter wave. The number that stays the same is 1240, and you divide it by the energy.",
      "The units tell as well. eV × nm divided by eV leaves nm. If you multiply instead, you get something that is no length at all.",
    ],
    fix: "First say in words which way it must go: more of this gives less of that. Then see whether your number does so.",
    always: "More energy, shorter wave: divide 1240 by the energy.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it. But it is a number from the middle of the way, and it feels like the answer because it took some work to get there.",
    why: [
      "The red line of hydrogen has the number 1.89 and also the number 656. The first is the energy of its photon in eV, the second the length of its wave in nm. Both are true, and only one of them was asked.",
      "Put the unit behind your number, and you see it at once. An angle is in degrees, a distance in units of 0.053 nm or in nm, and a wavelength is never in eV.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "any-energy", habit: "names", name: "Took the curve for the atom",
    thinking: "The equation is about the atom. So every curve that it draws should be an electron in an atom, and where there is no such electron there should be no curve either. It is natural to take the two for one thing.",
    why: [
      "Swing a long rope with a friend. It moves at any rate at which you shake it. But it stands in one steady bow, or in two or three, only at certain rates, because both ends are held. Here the far end is held too: out there the wave must die away.",
      "And look at the light. If every curve were an atom, glowing hydrogen would shine in all colors. It shows a few sharp lines.",
    ],
    fix: "Expect a curve for every energy. Then follow it outward. Only if it dies away far from the nucleus does this energy belong to an atom.",
    always: "Every energy has a curve. Only a curve that dies away is an atom.",
  },
  {
    id: "planet", habit: "picture", name: "Pictured a planet on its path",
    thinking: "The atom as a small solar system is on stamps, logos and in old schoolbooks. It even gives the right sizes, so it is hard to let go of.",
    why: [
      "A charge that runs in a circle sends out light all the time and loses energy. The electron would fall into the nucleus in much less than a billionth of a second. Atoms last for billions of years.",
      "And going around means angular momentum. In the lowest state there is none, for the cloud is round and looks the same however you turn it. A planet without any would fall straight into the Sun.",
    ],
    fix: "Think of a wave that fills the room around the nucleus. Its square says how often you find the electron at each place.",
    always: "No paths. Ask for the wave and its square.",
  },
  {
    id: "box-or-shell", habit: "names", name: "Mixed up thickest and most often",
    thinking: "Where a cloud is thickest, the electron should be found most often. With a heap of sand on a table that would be right.",
    why: [
      "Think of an old dartboard. A small spot in the middle has more holes than a small spot further out. But there is so little middle that most darts have still landed some way out from it.",
      "Compare the 1s cloud at the distances 0.1 and 1. A shell at 1 has 100 times as much room as an equally thin one at 0.1. The cloud is six times thinner there. So all in all the electron is found at the distance 1 about 17 times as often.",
    ],
    fix: "For one small box take |ψ|². For a distance, all directions together, take r² |ψ|², which is u².",
    always: "One box or a whole shell? Shells have r² times the room.",
  },
  {
    id: "amplitude-or-chance", habit: "names", name: "Mixed up amplitude and chance",
    thinking: "An amplitude and a chance are both plain numbers, and both belong to the same place. One is the square of the other, and here the one stands where the other belongs.",
    why: [
      "A p cloud has the amplitude +1 straight up and −1 straight down. A chance below zero makes no sense. Squared they are both 1, and in fact the electron is found above and below equally often.",
      "At 60° from its axis this cloud has the amplitude ½, and what is counted there is one quarter of what is counted on the axis.",
    ],
    fix: "Finish the amplitude first. Then square it, once, and speak of chances.",
    always: "Waves have amplitudes. Counting shows their squares.",
  },
  {
    id: "wrong-shape", habit: "reading", name: "Answered for another one",
    thinking: "Several clouds, places or directions stand side by side here, each with its own picture and its own number. What you found fits one of them, only not the one that was asked about.",
    why: [
      "The numbers tell which it is. With l = 0 a cloud is round. With m = 0 it favors the axis. With the largest m it lies around the waist and leaves the axis empty.",
      "Think of a globe. Everything goes around, only the poles stay where they are. The amplitude of a state with m = 1 has to turn like the hand of a clock as you walk around. At a pole it would have to point every way at once, so it is zero there.",
    ],
    fix: "Read l first, then m, and only then draw the picture. Write beside each number which cloud and which place it belongs to.",
    always: "Which cloud, which place? Name it, then answer.",
  },
  {
    id: "off-by-one", habit: "sums", name: "Counted one too many or too few",
    thinking: "The numbers run from one place to another, and it is hard to see at a glance whether the ends count. A shift by one happens to everybody.",
    why: [
      "Test it on the smallest cloud. 1s has n = 1 and l = 0, and it has no gap anywhere. So the number of gaps cannot be n, and not n − l either. It must be n − l − 1.",
      "Then on the next one. 2s has one gap, at 2 units, and you have worked it out from 1 − r/2. The rule gives 2 − 0 − 1 = 1.",
    ],
    fix: "Whenever you count with n and l, try your rule on 1s and 2s first.",
    always: "Test the count on 1s: no gap, one cloud, two electrons.",
  },
  {
    id: "limits-of-l", habit: "limits", name: "Let l or m go too far",
    thinking: "n, l and m are three whole numbers, and nothing on them says how far each may go. A 2d state sounds just as good as a 2p state.",
    why: [
      "Going around costs energy. Try l = 2 in level 2. For moving in and out −¼ + 2/r − 6/r² would be left, in units of 13.6 eV. Put in r = 3, 6 and 12: −0.25, −0.08 and −0.125. It is below zero everywhere, so no wave can live there.",
      "And m is only the part of the turning along one line. A part cannot be more than the whole, so it ends at l.",
    ],
    fix: "Write down the limits first: l from 0 to n − 1, and m from −l to l.",
    always: "l stops one below n, and m stops at l.",
  },
  {
    id: "full-charge", habit: "part", name: "Let it feel the whole nucleus",
    thinking: "The nucleus has many charges, and it pulls this electron. That the other electrons get in between and undo a part of the pull is easy to miss.",
    why: [
      "Take sodium. If its outer electron felt all 11 charges, it would be held with 183 eV, and sodium would never give it away. In truth 5.1 eV are enough, and a piece of sodium catches fire on water.",
      "You know the reason from Gauss's law. Seen from outside, a round cloud of charge acts as if it all sat at the center. So ten electrons further in take away ten of the eleven charges.",
    ],
    fix: "Ask how many electrons are closer in most of the time, and take them off the charge of the nucleus.",
    always: "Charge of the nucleus, less the electrons further in.",
  },
  {
    id: "perfect-hiding", habit: "limits", name: "Hid the nucleus too well",
    thinking: "Other electrons hide the nucleus, so each of them takes away one charge, fully and always. As a first estimate that is quite good.",
    why: [
      "Then the outer electron of lithium would be held with 3.4 eV. Measured are 5.4. Now and then it dives through the inner cloud, and there nothing hides the nucleus.",
      "Electrons in the same shell hide it badly. If they did it perfectly, all atoms from lithium to neon would hold their last electron with the same 3.4 eV. In truth it goes from 5.4 up to 21.6.",
    ],
    fix: "Count the inner shells as hiding nearly everything, and the electrons of the same shell as hiding little.",
    always: "Inner shells hide well, the own shell hides badly.",
  },
  {
    id: "wrong-cause", habit: "cause", name: "Took a side fact for the reason",
    thinking: "What you named belongs to the matter, and it may even be true. So it looks like the reason. But it does not do what was asked about.",
    why: [
      "Test a reason on a case where the effect is missing. In hydrogen 2s and 2p have the same energy. The s state holds two electrons and the p states six, in hydrogen just as in lithium. So this cannot be what sets them apart.",
      "What is new in lithium is the inner cloud. An electron that dives through it is pulled harder. That is a reason that acts on this one electron, and only there.",
    ],
    fix: "Say how the reason acts on this one electron: what pulls it harder, or what keeps it out?",
    always: "Is it just as true where nothing happens? Then it is not the reason.",
  },
  {
    id: "whole-atom", habit: "names", name: "Looked at the whole atom",
    thinking: "Things that behave alike should be alike all through, in weight and in the number of their parts. For most things of daily life that holds.",
    why: [
      "Argon and potassium weigh nearly the same, 40 and 39, and they are neighbors in the table. One is a gas that reacts with nothing, the other a metal that catches fire on water.",
      "Sodium weighs only 23 and has 8 electrons fewer than potassium. Yet it does the same on water. Two atoms that meet touch with their outsides, and there both have one loose s electron.",
    ],
    fix: "Write down how the electrons fill the shells, and look only at the last ones.",
    always: "Chemistry happens on the outside. Look at the last electrons.",
  },
  {
    id: "crowding", habit: "everyday", name: "Blamed it on crowding",
    thinking: "A full bus takes nobody in, because there is no room and people push. Electrons push each other too, so it seems that they keep each other out in the same way.",
    why: [
      "The push is there, but the nucleus of gold pulls with 79 charges, and that is stronger. With the push alone all 79 electrons would crowd into one small ball, and every heavier atom would be smaller than the last.",
      "And there is plenty of room, for an atom is mostly empty. Photons show that room is not the point. Billions of them share one state in a laser beam. For electrons it is the state that is taken, not the place.",
    ],
    fix: "Ask which states are taken already, not how much room there is.",
    always: "States are taken, not room. Two electrons to a cloud.",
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
const color = (nm: number): string => (nm < 400 ? "ultraviolet, and the eye does not see it" : nm < 450 ? "violet" : nm < 500 ? "blue or blue-green" : nm < 570 ? "green" : nm < 600 ? "yellow" : nm <= 700 ? "red" : "infrared, and the eye does not see it");

const levelsAndLight: Idea = {
  id: "levels-and-light", name: "Levels, and the light between them",
  spot: "An electron jumps from one level to another, or is torn out of the atom. You are asked for an energy, a wavelength or the number of a level.",
  teach: [
    "Think of a deep well with ledges in its wall. The top edge is zero, and there the electron is free. The first ledge is 13.6 eV down, the second only 3.4, the third 1.5. The higher you come, the closer the ledges lie together: 13.6 ÷ n² below the edge.",
    "When something falls from one ledge to another, only the difference is set free. From the second to the first ledge that is 13.6 − 3.4 = 10.2 eV. The whole of it leaves as one photon.",
    "Then the wavelength. More energy means a faster shaking and so a shorter wave. Energy times wavelength is always 1240, if you count in eV and nm. So divide: 1240 ÷ 10.2 = 122 nm.",
    "The way up is the same way. A photon is swallowed only if it brings just the difference to another ledge. If it brings more than it takes to reach the edge, the electron flies off with what is left.",
    "A nucleus with more charge makes the well deeper, by the square of the charge. With one electron around a charge of 2 every ledge lies four times as deep.",
  ],
  see: {
    demo: { plot: "hydrogen" },
    guess: "Go from n = 1 to 2 and then to 3, and read the energy each time. From −13.6 eV it goes to −3.4. How far up will the next step go: again by about 10 eV, by a quarter of that, or by even less? Say a number first.",
    saw: "Level 3 lies at −1.51 eV, so the second step is only 1.9 eV, less than a fifth of the first. That is the red light of hydrogen. And the cloud grows at the same time. Its outermost hill lies at 1, then near 5, then near 13.",
  },
  plan: [
    "Work out both levels: 13.6 ÷ n² below zero, times the square of the charge if it is not hydrogen.",
    "Take the difference. For an electron that is set free, the upper end is zero.",
    "If a wavelength is asked, divide 1240 by the energy in eV.",
    "Look at the size: drops to level 1 are ultraviolet, some to level 2 can be seen, the rest is infrared.",
  ],
  say: {
    ask: "Why does glowing hydrogen show only four colored lines, when its electron has endlessly many levels?",
    points: ["Each line is a jump between two levels", "Drops to level 1 give so much energy that the light is ultraviolet", "Drops to level 3 or higher give so little that it is infrared", "Only drops to level 2 can be seen, and from level 7 on they are too violet"],
    model: "Each line is a drop from one level to a lower one. There are far more than four, but my eyes miss most of them. A drop to level 1 gives at least 10.2 eV, and that is ultraviolet. A drop to level 3 or higher gives at most 1.5 eV, and that is infrared. Only the drops to level 2 lie in between. The ones from 3, 4, 5 and 6 are red, blue-green and two violets, and from 7 on they lie just past the violet end.",
  },
  step: "Work one through: the light",
  before: { lesson: "wave-function", what: "Schrödinger's equation, and why an electron in a trap has levels" },
  make: (r, level): Made | null => {
    const E = (n: number, z = 1) => (RY * z * z) / (n * n), low = r.int(1, 4), high = r.int(low + 1, 7), from = E(high), to = E(low), gap = to - from;
    const down = r.pick(["An electron in a hydrogen atom drops", "In a glowing cloud of hydrogen in space an electron drops", "In a tube with glowing hydrogen an electron drops"]);
    if (level === 1) {
      if (r.chance(0.3)) {
        const n = r.int(2, 8), [story, end] = r.pick([["A hydrogen atom is in level", "How much energy does it take to tear its electron out?"], ["In a hot star the electron of a hydrogen atom sits in level", "How much energy must a photon have at least to set it free?"], ["The electron of a hydrogen atom has been lifted to level", "How far below zero does this level lie?"]] as const);
        return either(r, "eV", "Level n lies 13.6 ÷ n² below zero.", {
          question: `${story} ${n}. ${end}`,
          right: { value: E(n), why: `Level ${n} lies 13.6 / ${n * n} = ${num(E(n))} eV below zero, and at zero the electron is free.` },
          wrong: [
            miss(RY / n, "evenly", "You divided by n. The levels go with n².", `13.6 / ${n} = ${num(RY / n)}`),
            miss(RY - E(n), "counted-part", `That is the way from level 1 up to level ${n}. What is asked is the way that is left, up to zero.`, `13.6 − ${num(E(n))} = ${num(RY - E(n))}`),
            miss(RY, "counted-part", `That is for level 1. Level ${n} lies much closer to zero.`),
            miss(E(n - 1), "off-by-one", `That is level ${n - 1}. The counting begins with 1 for the lowest level.`, `13.6 / ${(n - 1) ** 2} = ${num(E(n - 1))}`),
          ].filter((w, i) => i < 3 || n > 2),
          solution: [`Level n lies at −13.6 ÷ n² eV. For n = ${n}, n² is ${n * n}.`, `13.6 / ${n * n} = ${num(E(n))}, so the level lies ${num(E(n))} eV below zero.`, "At zero the electron is just free. So this is what is needed."],
          sense: "Higher levels are held more loosely. In level 1 it would be 13.6 eV.",
          proof: () => -RY * levelOf(n),
        });
      }
      const up = r.chance(0.3), [a, b] = [E(low), E(high)];
      return either(r, "eV", "Work out both levels, 13.6 ÷ n² each. Then take the difference.", {
        question: up ? `The electron of a hydrogen atom is in level ${low} and swallows a photon that lifts it to level ${high}. How much energy did the photon have?` : `${down} from level ${high} to level ${low}. How much energy does the photon carry off?`,
        right: { value: gap, why: `The levels lie ${num(a)} and ${num(b)} eV below zero. The difference is ${num(gap)} eV.` },
        wrong: [
          miss(RY / low - RY / high, "evenly", "You divided by n. The levels go with n².", `13.6 / ${low} − 13.6 / ${high} = ${num(RY / low - RY / high)}`),
          miss(a, "counted-part", `That is level ${low} alone. The electron ${up ? "does not go all the way up to zero, only to" : "did not come from zero, but from"} level ${high}.`, `13.6 / ${low * low} = ${num(a)}`),
          miss(b, "counted-part", `That is level ${high} alone. A jump needs both ends.`, `13.6 / ${high * high} = ${num(b)}`),
          miss(E(high - low), "off-by-one", `You put the difference ${high} − ${low} = ${high - low} into the formula. It is the energies that have to be taken from each other, not the numbers.`, `13.6 / ${(high - low) ** 2} = ${num(E(high - low))}`),
        ],
        solution: [`Level ${low} lies 13.6 / ${low * low} = ${num(a)} eV below zero.`, `Level ${high} lies 13.6 / ${high * high} = ${num(b)} eV below zero.`, `The photon ${up ? "must bring" : "carries off"} the difference: 13.6 × (1/${low * low} − 1/${high * high}) = ${num(gap)} eV.`],
        sense: low === 1 ? "Every jump to or from level 1 takes at least 10.2 eV, for that is the smallest one." : "It must be less than the way from the lower level up to zero.",
        proof: () => RY * (levelOf(high) - levelOf(low)),
      });
    }
    if (level === 2) {
      if (r.chance(0.35)) {
        const n = r.int(1, 5), most = E(n), photon = round(most * r.pick([1.1, 1.2, 1.5, 2, 2.5, 3, 4]) + r.pick([0.1, 0.2, 0.3]), 2), left = photon - most, lone = r.pick(["A flash of ultraviolet light", "The light of a hot star", "A laser"]);
        if (left < 0.1) return null;
        return either(r, "eV", "First the electron must get up to zero. What is left is its energy of motion.", {
          question: `${lone} hits hydrogen whose electron is in level ${n}. The electron swallows a photon of ${num(photon)} eV and flies off. How much energy of motion does it have far away from the nucleus?`,
          right: { value: left, why: `${num(most, 4)} eV are needed to get from level ${n} up to zero. ${num(photon)} − ${num(most, 4)} = ${num(left, 4)} eV are left.` },
          wrong: [
            miss(photon, "counted-part", `A part of the ${num(photon)} eV goes into tearing the electron out.`, "All of the photon"),
            miss(photon - RY / n, "evenly", "You divided by n. The levels go with n².", `${num(photon)} − 13.6 / ${n} = ${num(photon - RY / n, 4)}`),
            miss(Math.abs(photon - RY), "counted-part", `You took away 13.6 eV. That is for level 1, and this electron is in level ${n}.`, `${num(photon)} − 13.6 = ${num(photon - RY, 4)}`),
            miss(most, "stopped-early", "That is what it takes to set the electron free. What is left of the photon?", `13.6 / ${n * n} = ${num(most, 4)}`),
          ].filter((w) => (w.value as number) > 0.02 && (n > 1 || w.mistake !== "evenly")),
          solution: [`Level ${n} lies 13.6 / ${n * n} = ${num(most, 4)} eV below zero.`, `The photon brings ${num(photon)} eV, more than that. So the electron comes free.`, `What is left is energy of motion: ${num(photon)} − ${num(most, 4)} = ${num(left, 4)} eV.`],
          sense: "Above zero every energy is allowed. So a photon that brings enough need not have an exact energy.",
          proof: () => photon + RY * levelOf(n),
        });
      }
      const nm = LIGHT_EV / gap, up = r.chance(0.25);
      return either(r, "nm", "First the energy of the photon, from both levels. Then divide 1240 by it.", {
        question: up ? `${low === 1 ? "Cold hydrogen has its electrons in level 1." : `In the hot gas of a star some hydrogen atoms are in level ${low}.`} Light of one wavelength is swallowed and lifts such electrons to level ${high}. Which wavelength is it? (Light of 1 eV has 1240 nm.)` : `${down} from level ${high} to level ${low}. What is the wavelength of the light? (Light of 1 eV has 1240 nm.)`,
        right: { value: nm, why: `13.6 × (1/${low * low} − 1/${high * high}) = ${num(gap, 4)} eV, and 1240 / ${num(gap, 4)} = ${num(nm, 4)} nm.` },
        wrong: [
          miss(LIGHT_EV * gap, "upside-down", "You multiplied. More energy means a shorter wave, so divide 1240 by the energy.", `1240 × ${num(gap, 4)} = ${num(LIGHT_EV * gap, 4)}`),
          miss(LIGHT_EV / E(low), "counted-part", `You used level ${low} alone. The photon has the difference of the two levels.`, `1240 / ${num(E(low), 4)} = ${num(LIGHT_EV / E(low), 4)}`),
          miss(LIGHT_EV / (RY / low - RY / high), "evenly", "You divided 13.6 by n. The levels go with n².", `13.6 / ${low} − 13.6 / ${high} = ${num(RY / low - RY / high)} eV`),
          miss(LIGHT_EV / E(high), "counted-part", `You used level ${high} alone. The photon has the difference of the two levels.`, `1240 / ${num(E(high), 4)} = ${num(LIGHT_EV / E(high), 4)}`),
        ],
        solution: [`The two levels lie 13.6 / ${low * low} = ${num(E(low), 4)} and 13.6 / ${high * high} = ${num(E(high), 4)} eV below zero.`, `The photon has the difference, ${num(gap, 4)} eV.`, `Energy times wavelength is 1240. So the wavelength is 1240 / ${num(gap, 4)} = ${num(nm, 4)} nm.`],
        sense: `This light is ${color(nm)}.`,
        proof: () => solve((w) => LIGHT_EV / w - RY * (levelOf(high) - levelOf(low)), 50, 40000),
      });
    }
    const which = r.int(0, 4);
    if (which === 0) {
      const nm = LIGHT_EV / gap, e = LIGHT_EV / nm;
      return either(r, "", "Turn the wavelength into an energy first. That is how far the upper level lies above the lower one.", {
        question: `In the light of ${r.pick(["a distant cloud of hydrogen", "a hydrogen lamp", "a star"])} a line is found at ${num(nm, 4)} nm. You know that it comes from drops that end on level ${low}. From which level do the electrons come? (Light of 1 eV has 1240 nm.)`,
        right: { value: high, why: `1240 / ${num(nm, 4)} = ${num(e, 5)} eV. Level ${low} lies ${num(E(low), 4)} eV below zero, so the upper one lies ${num(E(low), 4)} − ${num(e, 5)} = ${num(E(high), 4)} eV below, and 13.6 / ${num(E(high), 4)} is ${high}².` },
        wrong: [
          miss(high * high, "evenly", "That is n². The root is still missing.", `13.6 / ${num(E(high), 4)} = ${high * high}`),
          miss(high - low, "off-by-one", `That is by how many levels it drops. It ends on ${low}, so it began at ${high}.`, `${high} − ${low} = ${high - low}`),
          miss(round(Math.sqrt(RY / e), 3), "counted-part", `You took the energy of the photon as the depth of the upper level. It is the difference between the two levels.`, `√(13.6 / ${num(e, 5)}) = ${num(Math.sqrt(RY / e), 4)}`),
          miss(high + 1, "off-by-one", `From level ${high + 1} the photon would have ${num(E(low) - E(high + 1))} eV.`),
        ],
        solution: [`The photon has 1240 / ${num(nm, 4)} = ${num(e, 5)} eV.`, `It ends on level ${low}, ${num(E(low), 4)} eV below zero.`, `So it began ${num(E(low), 4)} − ${num(e, 5)} = ${num(E(high), 4)} eV below zero.`, `13.6 / n² = ${num(E(high), 4)} gives n² = ${high * high}, and n = ${high}.`],
        sense: "The result must be a whole number. If it is not, the line ends on another level or comes from another atom.",
        proof: () => { for (let n = low + 1; n < 12; n++) if (Math.abs(RY * (levelOf(n) - levelOf(low)) - e) < 0.002) return n; return -1; },
      });
    }
    if (which === 1) {
      const [ion, z] = r.pick(ONE_ELECTRON), ion_ = capital(ion), deep = gap * z * z, nm = LIGHT_EV / deep;
      return either(r, "nm", "One electron and a larger charge: every level lies deeper by the square of the charge.", {
        question: `${ion_} has a single electron left. This electron drops from level ${high} to level ${low}. What is the wavelength of the light? (Light of 1 eV has 1240 nm. The nucleus has the charge ${z}.)`,
        right: { value: nm, why: `All levels lie ${z}² = ${z * z} times as deep as in hydrogen. So the photon has ${z * z} × ${num(gap, 4)} = ${num(deep, 4)} eV, and 1240 / ${num(deep, 4)} = ${num(nm, 4)} nm.` },
        wrong: [
          miss(LIGHT_EV / (gap * z), "evenly", `You made the levels ${z} times as deep. The charge pulls harder and also brings the cloud closer, so it counts twice: ${z} × ${z}.`, `${z} × ${num(gap, 4)} = ${num(z * gap, 4)} eV`),
          miss(LIGHT_EV / gap, "counted-part", `That is the light of hydrogen. The charge of ${z} was left out.`, `1240 / ${num(gap, 4)} = ${num(LIGHT_EV / gap, 4)}`),
          miss((LIGHT_EV / gap) * z * z, "upside-down", "A deeper well gives more energy, and that means a shorter wave, not a longer one.", `${num(LIGHT_EV / gap, 4)} × ${z * z} = ${num((LIGHT_EV / gap) * z * z, 4)}`),
        ],
        solution: [`In hydrogen this drop gives 13.6 × (1/${low * low} − 1/${high * high}) = ${num(gap, 4)} eV.`, `Here the nucleus pulls ${times(z)} as hard, and the cloud is ${z} times smaller. So every energy is ${z} × ${z} = ${z * z} times as large.`, `The photon has ${num(deep, 4)} eV.`, `1240 / ${num(deep, 4)} = ${num(nm, 4)} nm.`],
        sense: `This light is ${color(nm)}. In hydrogen the same drop gives ${num(LIGHT_EV / gap, 4)} nm.`,
        proof: () => LIGHT_EV / (RY * (levelOf(high, 0, z) - levelOf(low, 0, z))),
      });
    }
    if (which === 2) {
      const X = r.pick([10.3, 10.5, 11, 11.5, 11.9, 12.2, 12.3, 12.5, 12.6, 12.8, 12.9, 13, 13.1, 13.15, 13.2]), top = Math.floor(Math.sqrt(RY / (RY - X))), lines = (top * (top - 1)) / 2, ask = top > 2 && r.chance(0.6);
      const need = (k: number) => RY - E(k);
      return either(r, ask ? "lines" : "", ask ? "First find the highest level. Then count all drops, also those that stop on the way." : "How much energy does it take from level 1 to level 2, to 3, to 4? Which of them can be paid?", {
        question: `In a thin, cold gas of single hydrogen atoms all electrons are in level 1. A beam of electrons with ${num(X)} eV each is shot through it, and each of them can hand over any part of its energy. ${ask ? "How many different lines can the gas send out?" : "What is the highest level to which it can lift an electron of the gas?"}`,
        right: { value: ask ? lines : top, why: ask ? `Level ${top} needs ${num(need(top))} eV and level ${top + 1} needs ${num(need(top + 1), 4)}. So level ${top} is the highest, and between ${top} levels there are ${lines} different drops.` : `Level ${top} takes 13.6 − ${num(E(top))} = ${num(need(top))} eV, and level ${top + 1} would take ${num(need(top + 1), 4)}. So ${top} is the highest.` },
        wrong: ask ? [
          miss(top - 1, "counted-part", `You counted only the drops from level ${top}. The electron can also stop on the way and go on from there.`, `From ${top} to ${listed(Array.from({ length: top - 1 }, (_, i) => String(i + 1)))}`),
          miss((top * (top + 1)) / 2, "off-by-one", `You went one level too far. Level ${top + 1} takes ${num(need(top + 1), 4)} eV.`),
          miss(top, "off-by-one", "That is the number of levels. The lines are the drops between them."),
        ] : [
          miss(top + 1, "off-by-one", `Level ${top + 1} takes ${num(need(top + 1), 4)} eV, more than there is.`, `13.6 − 13.6 / ${(top + 1) ** 2} = ${num(need(top + 1), 4)}`),
          miss(Math.floor(RY / (RY - X)), "evenly", "You divided by n. The levels go with n², so they crowd together much sooner.", `13.6 / (13.6 − ${num(X)}) = ${num(RY / (RY - X))}`),
          miss(top - 1, "off-by-one", `Level ${top} can be reached too. It takes ${num(need(top))} eV.`),
        ],
        solution: [`From level 1 to level n it takes 13.6 − 13.6/n². For ${top > 2 ? `${top - 1}, ` : ""}${top} and ${top + 1} that is ${top > 2 ? `${num(need(top - 1))}, ` : ""}${num(need(top))} and ${num(need(top + 1), 4)} eV.`, `With ${num(X)} eV level ${top} can be reached and level ${top + 1} cannot.`, ask ? `From there the electron falls, in one drop or in several. Each pair of levels gives one line: ${Array.from({ length: top - 1 }, (_, i) => top - 1 - i).join(" + ")} = ${lines}, for the drops from level ${top}, from level ${top - 1} and so on.` : `So the highest level is ${top}.`],
        sense: "In 1914 James Franck and Gustav Hertz sent electrons through mercury vapor in this way. It was an early proof that atoms take energy only in steps.",
        proof: () => { let k = 1; while (RY * (levelOf(k + 1) - levelOf(1)) <= X) k++; let count = 0; for (let a = 1; a <= k; a++) for (let b = a + 1; b <= k; b++) count++; return ask ? count : k; },
      });
    }
    const nm = LIGHT_EV / gap;
    if (which === 3) {
      // Positronium: both partners have the mass of an electron, so both move alike.
      return either(r, "nm", "The electron alone has p²/2m of motion. Here two equal partners move, with the same momentum each.", {
        question: `In positronium an electron and a positron, which has just the mass of an electron and one plus charge, move around each other. In hydrogen the drop from level ${high} to level ${low} gives light of ${num(nm, 4)} nm. What wavelength does the same drop give in positronium?`,
        right: { value: 2 * nm, why: `Both partners move alike, so there is twice the energy of motion for the same momentum. That is as if the electron had half its mass. All energies are halved, and all waves twice as long: ${num(2 * nm, 4)} nm.` },
        wrong: [
          miss(nm, "counted-part", "The proton hardly moves, but a positron is as light as an electron. Its motion counts just as much.", "The same charge, the same light"),
          miss(nm / 2, "upside-down", "With half the mass the levels lie half as deep. Less energy means a longer wave.", `${num(nm, 4)} / 2 = ${num(nm / 2)}`),
          miss(4 * nm, "evenly", "It is the charge that counts with its square. The energies go evenly with the mass.", `${num(nm, 4)} × 4 = ${num(4 * nm)}`),
        ],
        solution: ["Electron and positron pull each other as electron and proton do. So the electric energy is the same at the same distance.", "They always have equal and opposite momentum p. Each has p²/2m of motion, together p²/m. That is what a single electron of half the mass would have.", "The energies of the levels go with the mass. So all of them are halved, and the lowest one lies at −6.8 eV.", `Half the energy means twice the wavelength: 2 × ${num(nm, 4)} = ${num(2 * nm, 4)} nm.`],
        sense: "The cloud is also twice as wide as in hydrogen. Positronium is a large and loose thing.",
        // The size at which the total energy is lowest, with the motion of one partner or of both.
        proof: () => { const depth = (movers: number) => { let best = 0; for (let a = 0.2; a < 8; a += 0.001) best = Math.min(best, movers / (a * a) - 2 / a); return -best; }; return (nm * depth(1)) / depth(2); },
      });
    }
    const [heavy, mass, story] = r.pick([["heavy hydrogen, with one neutron beside the proton", 2, "twice"], ["tritium, with two neutrons beside the proton", 3, "three times"]] as const), shift = (nm / 1836) * (1 - 1 / mass), way = r.pick(["shorter", "apart"] as const);
    if (nm > 5000) return null;
    return either(r, "nm", "Each nucleus sways a little, by one part in 1836 times its mass in protons. By how much do the two differ?", {
      question: `The electron of hydrogen drops from level ${high} to level ${low}, and the line lies at ${num(nm, 4)} nm. In ${heavy}, the nucleus is ${story} as heavy. ${way === "shorter" ? "By how many nanometers is its line shorter?" : "How many nanometers do the two lines lie apart?"} (A proton is 1836 times as heavy as an electron.)`,
      right: { value: shift, why: `The swaying makes the waves longer by one part in 1836 for hydrogen, and by one part in ${num(1836 * mass)} here. ${num(nm / 1836, 4)} − ${num(nm / 1836 / mass, 4)} = ${num(shift, 4)} nm.` },
      wrong: [
        miss(nm / 1836, "counted-part", "That is how much the swaying proton of ordinary hydrogen shifts the line. The heavier nucleus sways too, only less.", `${num(nm, 4)} / 1836 = ${num(nm / 1836, 4)}`),
        miss(nm / 1836 / mass, "counted-part", "That is the shift by the heavy nucleus alone. The light one is shifted as well, and more.", `${num(nm, 4)} / ${num(1836 * mass)} = ${num(nm / 1836 / mass, 4)}`),
      ],
      solution: ["The nucleus has the same momentum as the electron, so its energy of motion is smaller by the ratio of the masses.", `In hydrogen all levels are raised by one part in 1836, and all waves are longer by this part: ${num(nm, 4)} / 1836 = ${num(nm / 1836, 4)} nm.`, `The heavier nucleus sways ${mass === 2 ? "half" : "a third"} as much, so there it is ${num(nm / 1836 / mass, 4)} nm.`, `The difference is ${num(nm / 1836, 4)} − ${num(nm / 1836 / mass, 4)} = ${num(shift, 4)} nm.`],
      sense: "So small a shift can be seen with a good spectrometer. This is how heavy hydrogen was discovered in 1931.",
      proof: () => { const factor = (m: number) => m / (1 + m), wave = (m: number) => LIGHT_EV / (RY * (1 / (low * low) - 1 / (high * high)) * factor(m)); return wave(1836) - wave(1836 * mass); },
    });
  },
};

/** 9 becomes "1/9", and 1 stays "1". */
const over = (n: number): string => (n === 1 ? "1" : `1/${n}`);

const waveThatStays: Idea = {
  id: "wave-that-stays", name: "The wave must stay near the atom",
  spot: "An energy is tried and the curve is drawn outward, step by step. Or the numbers in front of the powers of r are worked out one after the other, and you ask where the list stops.",
  teach: [
    "Roll a marble up a smooth hill so that it comes to rest exactly on the top. A little too fast, and it runs over. A little too slow, and it runs back. Only one speed in between leaves it on the top. The wave of the atom is just as touchy: a little too much energy, and far out it runs off to one side, a little too little, and it runs off to the other.",
    "The rule says how it bends. At each distance E + 2/r is what is left for motion, in units of 13.6 eV. Where it is above zero, the curve bends back to the line and swings. Farther out it is below zero, and there the curve bends away from the line.",
    "The pencil finds the good energies all at once. Write u as a dying curve e^(−α r) times a sum of powers. Each number in the sum follows from the one before: next a = a × 2(α k − 1)/(k (k + 1)). If the list never ends, the sum grows faster than the curve dies.",
    "So the list has to stop, and it stops only if α k is exactly 1 for some k. That is α = 1/n, and the energy −α² is −1/n². Take α = ¼: the numbers come for k = 1, 2, 3, and the step after k = 4 gives zero. That is level 4.",
  ],
  see: {
    demo: { plot: "fitwave" },
    guess: "Try −14 eV, and then −13 eV. Both must fail, since −13.6 lies between them. Will the two curves run off to the same side? Say so first. Then do the same with −3.6 and −3.2 eV.",
    saw: "At −14 eV the curve runs off upward and never comes back to the line. At −13 eV it crosses the line once and runs off downward. So somewhere between it does neither, and that is the level. Around −3.4 eV it is the same game with one crossing more: first down, then up.",
  },
  plan: [
    "Count energies in units of 13.6 eV and distances in units of 0.053 nm. Then E = −1/n² and α = 1/n.",
    "For the bending at some place, work out E + 2/r there, times the height, and turn the sign around.",
    "For the list, begin with 1 and use next a = a × 2(α k − 1)/(k (k + 1)), until α k is 1.",
    "For an energy between two levels, count the levels below it. So often the curve crosses the line before it runs off.",
  ],
  say: {
    ask: "The equation gives a curve for every energy. Why does hydrogen have only certain levels?",
    points: ["Far out the curve is a mixture of a dying part and a growing part", "With the growing part the electron would almost surely be endlessly far away", "Only at special energies is the growing part missing", "Then the list of numbers stops, and that gives 1/n²"],
    model: "A curve alone is not enough. It must also describe an electron that belongs to the atom, so far away it has to die out. For nearly every energy a bit of a growing curve is mixed in, and that bit wins in the end. Only at −13.6 eV, −3.4 eV and so on is it missing altogether. With the pencil you see it in a list of numbers. It has to stop, and it stops only for the energies −13.6 eV ÷ n². It is like a string held at both ends: it can hum only certain tones, though you may pluck it any way you like.",
  },
  step: "The list must stop",
  before: { lesson: "wave-function", what: "how a wave in a trap is drawn from its bending, and why only some energies fit" },
  make: (r, level): Made | null => {
    const n = r.int(1, 6), E = -1 / (n * n), deep = `−${over(n * n)}`, inFull = n === 1 ? "−1" : `${deep} = ${num(E, 4)}`;
    if (level === 1) {
      const which = r.int(0, 3);
      if (which === 0) {
        const far = r.pick([0.5, 1, 2, 2.5, 4, 5, 8, 10, 16, 20, 25, 40, 50]), v = E + 2 / far;
        if (v < 0.01 || far > 2 * n * n) return null;
        return either(r, "units", "Take the electric energy away from the whole: E − (−2/r) = E + 2/r.", {
          question: `An electron is in level ${n} of hydrogen, so E = ${deep} in units of 13.6 eV. How much energy of motion belongs to it at the distance r = ${num(far)}, in the same units?`,
          right: { value: v, why: `The electric energy there is −2 / ${num(far)} = ${num(-2 / far, 4)}. What is left for motion is ${num(E, 4)} + ${num(2 / far, 4)} = ${num(v, 4)}.` },
          wrong: [
            miss(2 / far, "counted-part", `That would be the whole motion if E were zero. The total is ${deep}, so less is left.`, `2 / ${num(far)} = ${num(2 / far, 4)}`),
            miss(2 / far + 1 / (n * n), "upside-down", `The total E is below zero. So ${over(n * n)} has to be taken away, not added.`, `${num(2 / far, 4)} + ${num(1 / (n * n), 4)} = ${num(2 / far + 1 / (n * n), 4)}`),
            miss(2 / far - 1 / n, "evenly", "You used 1/n for the level. It is 1/n².", `${num(2 / far, 4)} − ${num(1 / n, 4)} = ${num(2 / far - 1 / n, 4)}`),
            miss(E + 1 / far, "counted-part", "The electric energy is −2/r in these units, not −1/r. At a distance of 1 it is −27.2 eV.", `${num(E, 4)} + ${num(1 / far, 4)} = ${num(E + 1 / far, 4)}`),
          ].filter((w) => (w.value as number) > 0),
          solution: [`Total energy: E = ${inFull}.`, `Electric energy at r = ${num(far)}: −2 / ${num(far)} = ${num(-2 / far, 4)}.`, `Motion is the total less the electric part: ${num(E, 4)} + ${num(2 / far, 4)} = ${num(v, 4)} units. That is ${num(v * RY)} eV.`],
          sense: "Closer in it would be more. Like a comet, the electron has the most motion close to the center.",
          // In electronvolts and nanometers, with e² = 1.44: the whole energy, less the electric energy.
          proof: () => (-RY / (n * n) + 1.44 / (far * 0.05292)) / RY,
        });
      }
      if (which === 1) {
        const nm = r.chance(0.4), v = 2 * n * n * (nm ? BOHR : 1);
        return either(r, nm ? "nm" : "units", "Where has the electric energy just the size of the whole energy? Set 2/r = 1/n².", {
          question: `In level ${n} of hydrogen, how far from the nucleus does the energy of motion E + 2/r become zero? Beyond that the curve can only die away. ${nm ? "Give it in nanometers (one unit is 0.053 nm)." : "Give it in units of 0.053 nm."}`,
          right: { value: v, why: `E + 2/r = 0 means 2/r = ${over(n * n)}, so r = 2 × ${n * n} = ${2 * n * n}${nm ? `, and that is ${num(v)} nm` : ""}.` },
          wrong: [
            miss(v / 2, "counted-part", `That is n². The electric energy is −2/r, so the 2 comes in as well.`, `r = ${n * n}`),
            miss((v / n) * (n === 1 ? 4 : 1), "evenly", n === 1 ? "You squared the 2. Only n is squared." : "You used 1/n for the level. It is 1/n².", n === 1 ? "(2 × 1)² = 4" : `r = 2 × ${n} = ${2 * n}`),
            ...(nm ? [miss(2 * n * n, "stopped-early", "That is in units of 0.053 nm. The question asks for nanometers.", `r = ${2 * n * n}`)] : [miss(v * BOHR, "stopped-early", "That is in nanometers. The question asks for units of 0.053 nm.", `${2 * n * n} × 0.053 = ${num(v * BOHR)}`)]),
          ],
          solution: [`Level ${n} has E = ${deep} in units of 13.6 eV.`, `The motion is zero where 2/r = ${over(n * n)}.`, `So r = 2 × ${n * n} = ${2 * n * n} units${nm ? `, or ${2 * n * n} × 0.053 = ${num(v)} nm` : ""}.`],
          sense: "A ball could never get farther out. The wave does, but there it dies away quickly.",
          // Where the drawn curve stops bending toward the line and begins to bend away from it.
          proof: () => { const p: [number, number][] = []; drawn(-1 / (n * n), 0, 1, 2.4 * n * n, (x, u) => p.push([x, u])); const bend = p.slice(1, -1).map(([x, u], i) => [x, ((p[i + 2][1] - u) / (p[i + 2][0] - x) - (u - p[i][1]) / (x - p[i][0])) * Math.sign(u)]), k = bend.findLastIndex(([, b]) => b < 0), [a, b] = [bend[k], bend[k + 1]]; return (a[0] + ((b[0] - a[0]) * a[1]) / (a[1] - b[1])) * (nm ? BOHR : 1); },
        });
      }
      if (which === 2) {
        const u = r.pick([0.12, 0.18, 0.25, 0.3, 0.4, 0.5, 0.6]), slope = r.pick([0.8, 0.7, 0.6, 0.5, 0.4, -0.2, -0.3, -0.5]), h = r.pick([0.05, 0.1, 0.2]), next = u + slope * h;
        if (Math.abs(slope * h) < 0.08 * u) return null;
        return either(r, "", "New height = old height + slope × step.", {
          question: `You draw u for hydrogen by hand. At some place the height is ${num(u)} and the slope is ${num(slope)}. One step is ${num(h)} long. What is the height after this step?`,
          right: { value: next, why: `In one step the height changes by ${num(slope)} × ${num(h)} = ${num(slope * h)}. So it is ${num(u)} ${plus(slope * h)} = ${num(next)}.` },
          wrong: [
            miss(Math.abs(slope * h), "counted-part", `That is only the change. The curve was at ${num(u)} before.`, `${num(Math.abs(slope))} × ${num(h)} = ${num(Math.abs(slope * h))}`),
            miss(u + slope, "stopped-early", `You went a whole unit. The step is only ${num(h)} long.`, `${num(u)} ${plus(slope)} = ${num(u + slope)}`),
            miss(u - slope * h, "upside-down", `The slope is ${slope > 0 ? "above" : "below"} zero, so the curve goes ${slope > 0 ? "up" : "down"}.`, `${num(u)} ${plus(-slope * h)} = ${num(u - slope * h)}`),
          ],
          solution: [`The slope says how much the height changes for each unit of distance: ${num(slope)}.`, `The step is ${num(h)} units, so the change is ${num(slope)} × ${num(h)} = ${num(slope * h)}.`, `New height: ${num(u)} ${plus(slope * h)} = ${num(next)}.`],
          sense: "In a small step the height changes only a little. That is why the drawing gets better with smaller steps.",
          proof: () => { let y = u; for (let i = 0; i < 100; i++) y += (slope * h) / 100; return y; },
        });
      }
      const m = r.int(2, 9), askE = r.chance(0.6);
      return either(r, askE ? "eV" : "", askE ? "E = −α² in units of 13.6 eV." : "The step from k to k + 1 brings α k − 1. When is that zero?", {
        question: `A bound state of hydrogen dies away as e^(−α r) with α = ${over(m)}, where r is counted in units of 0.053 nm. ${askE ? "How many eV below zero does it lie?" : "Its list of numbers a₁, a₂, a₃ and so on must stop. Which is the last one that is not zero? Give its number k."}`,
        right: { value: askE ? RY / (m * m) : m, why: askE ? `E = −α² = −1/${m * m} in units of 13.6 eV, and 13.6 / ${m * m} = ${num(RY / (m * m))} eV.` : `The next number has the factor α k − 1. It is zero for k = ${m}, so a with the number ${m} is the last.` },
        wrong: askE ? [
          miss(RY / m, "evenly", "You used α itself. The energy goes with α².", `13.6 / ${m} = ${num(RY / m)}`),
          miss(1 / (m * m), "stopped-early", "That is in units of 13.6 eV. The question asks for eV.", `(${over(m)})² = ${num(1 / (m * m))}`),
          miss(RY * m, "upside-down", "A curve that dies slowly belongs to an electron that is held loosely.", `13.6 × ${m}`),
        ] : [
          miss(m + 1, "off-by-one", `The number ${m + 1} is already zero. It is made from number ${m} with the factor α × ${m} − 1 = 0.`),
          miss(m - 1, "off-by-one", `With k = ${m - 1} the factor is ${over(m)} × ${m - 1} − 1, and that is not zero. So one more number follows.`),
          miss(m * m, "evenly", "You squared. The square belongs to the energy, not to the place where the list stops.", `${m} × ${m} = ${m * m}`),
        ],
        solution: askE ? ["Far out only the energy counts: the bending of u is −E u, and e^(−α r) fits if α² = −E.", `So E = −(${over(m)})² = −1/${m * m} units.`, `One unit is 13.6 eV: 13.6 / ${m * m} = ${num(RY / (m * m))} eV below zero.`] : ["The recipe is: next a = a × 2(α k − 1)/(k (k + 1)).", `With α = ${over(m)} the bracket is zero when k = ${m}.`, `So the number with k = ${m} is the last one, and all after it are zero.`],
        sense: `This is level ${m}, and its energy is −13.6 eV / ${m}².`,
        proof: () => { if (askE) return -RY * levelOf(m); let a = 1, k = 1; while (Math.abs(a) > 1e-12 && k < 50) { a = (a * 2 * (k / m - 1)) / (k * (k + 1)); k++; } return k - 1; },
      });
    }
    if (level === 2) {
      const which = r.int(0, 2);
      if (which === 0) {
        const m = r.int(2, 7), k = r.int(1, m - 1), a = r.pick([1, 1, 2, -1, 0.5, -0.5]), factor = (2 * (k / m - 1)) / (k * (k + 1)), v = a * factor;
        const sub = (x: number) => [..."₀₁₂₃₄₅₆₇₈₉"][x], by = a === 1 ? "" : ` × ${a < 0 ? `(${num(a)})` : num(a)}`;
        return either(r, "", "Put the numbers into next a = a × 2(α k − 1)/(k (k + 1)).", {
          question: `For level ${m} of hydrogen α = ${over(m)}. In its round cloud the number a${sub(k)} is ${num(a)}. What is a${sub(k + 1)}?`,
          right: { value: v, why: `With k = ${k}: 2 × (${k}/${m} − 1) / (${k} × ${k + 1}) = ${num(factor)}${a === 1 ? "" : `, and times ${num(a)} that is ${num(v)}`}.` },
          wrong: [
            miss(v / 2, "counted-part", "The 2 in front of the bracket is missing. It comes from the pull, 2/r.", `(${k}/${m} − 1) / ${k * (k + 1)}${by} = ${num(v / 2)}`),
            miss(-v, "upside-down", `${k}/${m} − 1 is below zero. You turned the bracket around.`, `(1 − ${k}/${m}) × 2 / ${k * (k + 1)}${by} = ${num(-v)}`),
            miss(k + 1 < m ? (a * 2 * ((k + 1) / m - 1)) / ((k + 1) * (k + 2)) : (a * 2 * (k / m - 1)) / (k * k), "off-by-one", k + 1 < m ? `You put in k = ${k + 1}. That is the step to the number after the next. Here you start from a${sub(k)}, so k = ${k}.` : `Below stands k (k + 1), and not k × k.`),
            miss((a * 2 * (k / m - 1)) / ((k + 1) * (k + 2)), "off-by-one", `Below stands k (k + 1) = ${k * (k + 1)}. You went one too far.`, `(${k} + 1)(${k} + 2) = ${(k + 1) * (k + 2)}`),
          ],
          solution: [`The recipe: next a = a × 2(α k − 1)/(k (k + 1)). Here k = ${k} and α = ${over(m)}.`, `α k − 1 = ${k}/${m} − 1 = ${num(k / m - 1)}. Twice that is ${num(2 * (k / m - 1))}.`, `Divide by ${k} × ${k + 1} = ${k * (k + 1)}: ${num(factor)}.${a === 1 ? "" : ` Times ${num(a)}, and you have ${num(v)}.`}`],
          sense: "The signs change from one number to the next. That is how the sum can pass through zero and make gaps in the cloud.",
          // Demand that the equation holds: bending of g − 2α slope + (2/r) g has nothing at the power k − 1.
          proof: () => solve((x) => (k + 1) * k * x - (2 / m) * k * a + 2 * a, -20, 20),
        });
      }
      if (which === 1) {
        const m = r.int(0, 4), low = m === 0 ? 1.6 : 1 / (m * m), high = 1 / ((m + 1) * (m + 1)), t = r.pick([0.3, 0.4, 0.5, 0.6, 0.7]), e = round(RY * (low + (high - low) * t), 2), ends = m % 2 ? "downward" : "upward", turn = m % 2 ? "upward" : "downward", times = (k: number) => (k === 0 ? "never crosses the line" : k === 1 ? "crosses the line once" : k === 2 ? "crosses the line twice" : `crosses the line ${k} times`);
        const text = (k: number, w: string) => `It ${times(k)} and then runs off ${w}`;
        return {
          question: `You try the energy −${num(e)} eV for the round wave of hydrogen and draw u from the nucleus outward, beginning upward. What does the curve do?`,
          right: says(text(m, ends), m ? `Below −${num(e)} eV lie ${m === 1 ? "one level" : `${m} levels`}, so there ${m === 1 ? "is one crossing" : `are ${m} crossings`}. ${m === 1 ? "After it" : "After the last one"} the curve is ${m % 2 ? "below" : "above"} the line, and it runs off on that side.` : "This lies even below the lowest level. The curve has too little motion to come back to the line, so it runs off on the side where it began."),
          wrong: [
            { ...says("It dies away to zero, as for every energy below zero", "It dies away only at −13.6 eV, −3.4 eV, −1.51 eV and so on. This is none of them, so some of the growing curve is mixed in."), mistake: "any-energy" },
            { ...says(text(m + 1, turn), `The next crossing comes only when the energy is above the level ${num(-RY * high)} eV.`), mistake: "off-by-one" },
            m ? { ...says(text(m - 1, turn), `Level ${m} at ${num(-RY * low)} eV lies below this energy, and with it one crossing more has come in.`), mistake: "off-by-one" } : { ...says("There is no curve at all for this energy", "The rule for drawing gives a curve for every energy. The trouble is only what it does far out."), mistake: "any-energy" },
          ],
          solution: [`The levels lie at −13.6, −3.4, −1.51, −0.85, −0.544 and so on. −${num(e)} eV ${m ? `lies between ${num(-RY * low)} and ${num(-RY * high)} eV` : "lies below all of them"}.`, "It is no level, so the curve does not die away. It has to run off.", `Each level that lies below the energy you try brings one crossing. Here ${m === 0 ? "there is none" : m === 1 ? "it is one" : `there are ${m}`}.`, `${m ? `The curve begins above the line. After ${many(m, "crossing")} it is ${m % 2 ? "below" : "above"} it` : "So the curve stays above the line"}, and there it runs off: ${ends}.`],
          sense: "Raise the energy slowly through a level, and the far end of the curve swings from one side to the other.",
          proof: () => { const d = drawn(-e / RY, 0, 1, 60); return text(d.zeros.length, d.end > 0 ? "upward" : "downward"); },
        };
      }
      const far = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 1, 2, 4, 5, 8]), u = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), v = -(E + 2 / far) * u;
      if (Math.abs(v) < 0.003) return null;
      return either(r, "", "bending = −(E + 2/r) × u, with E in units of 13.6 eV.", {
        question: `In level ${n} of hydrogen you draw u by hand. At r = ${num(far)} the curve has the height ${num(u)}. What is its bending there, the rate of change of its slope?`,
        right: { value: v, why: `E + 2/r = ${num(E, 4)} + ${num(2 / far, 4)} = ${num(E + 2 / far, 4)}. Times ${num(u)}, with the sign turned around: ${num(v, 4)}.` },
        wrong: [
          miss(-v, "upside-down", `The minus sign in front of the rule is missing. ${v < 0 ? "Where there is motion the curve above the line bends down, back toward the line." : "Where no motion is left the curve above the line bends away from it, up."}`, `${num(E + 2 / far, 4)} × ${num(u)} = ${num(-v, 4)}`),
          miss((-2 * u) / far, "counted-part", `You used only the pull. The energy of the level, ${deep}, belongs to it as well.`, `−2 / ${num(far)} × ${num(u)} = ${num((-2 * u) / far, 4)}`),
          miss(-(E + 2 / far), "stopped-early", `That is for the height 1. Here the curve is only ${num(u)} high.`, `−(${num(E, 4)} + ${num(2 / far, 4)}) = ${num(-(E + 2 / far), 4)}`),
          miss(-(E + 1 / far) * u, "counted-part", "The pull is 2/r in these units, not 1/r.", `−(${num(E, 4)} + ${num(1 / far, 4)}) × ${num(u)} = ${num(-(E + 1 / far) * u, 4)}`),
        ],
        solution: [`E = ${inFull}, and 2/r = 2 / ${num(far)} = ${num(2 / far, 4)}.`, `Together ${num(E + 2 / far, 4)}. This is the energy of motion there.`, `bending = −(E + 2/r) × u = −${E + 2 / far < 0 ? `(${num(E + 2 / far, 4)})` : num(E + 2 / far, 4)} × ${num(u)} = ${num(v, 4)}.`],
        sense: v < 0 ? "Below zero: the curve is bent like a hill, so it is on its way back to the line." : "Above zero: the curve is bent like a bowl, so it turns away from the line.",
        // Energy with its parts one after the other: total, less electric energy, is what bends the wave.
        proof: () => { const total = -RY / (n * n), electric = (-1.44 / (far * 0.0529)); return ((electric - total) / RY) * u; },
      });
    }
    const which = r.int(0, 5);
    if (which < 2) {
      // Three numbers in the list, so two gaps: a square equation for the places.
      const l = r.int(0, 3), m = l + 3, outer = r.chance(0.5), nm = r.chance(0.4), one = -2 / (m * (l + 1)), two = -1 / (m * (2 * l + 3)), root = Math.sqrt(one * one - 4 * one * two), at = (side: number) => ((-one + side * root) / (2 * one * two)) * (nm ? BOHR : 1), v = at(outer ? 1 : -1), k = l + 1, first = `r${k > 1 ? raised(k) : ""}`;
      return either(r, nm ? "nm" : "units", "Three numbers make the list. Take the lowest power out in front, and a square equation is left.", {
        question: `Take the ${name(m, l)} cloud of hydrogen. Here α = ${over(m)}, and u is e^(−α r) times a sum that begins at ${first} and stops at r${raised(m)}. The recipe is next a = a × 2(α k − 1)/(k (k + 1)${l ? ` − ${l * (l + 1)}` : ""}). The cloud has two gaps. How far from the nucleus is the ${outer ? "outer" : "inner"} one? ${nm ? "Give it in nanometers (one unit is 0.053 nm)." : "Give it in units of 0.053 nm."}`,
        right: { value: v, why: `The numbers are 1, then ${num(one, 4)}, then ${num(one * two, 4)}. The bracket 1 ${plus(one, 4)} r + ${num(one * two, 4)} r² is zero at ${num(at(-1))} and ${num(at(1))}${nm ? " nm" : ""}.` },
        wrong: [
          miss(at(outer ? -1 : 1), "wrong-shape", `That is the ${outer ? "inner" : "outer"} gap. The square equation has two answers, one for each sign of the root.`),
          miss((nm ? BOHR : 1) / -one, "counted-part", "You stopped the list after two numbers. The third one shifts the gap and brings a second one.", `1 ${plus(one, 4)} r = 0`),
          miss((nm ? BOHR : 1) * m * m, "evenly", "That is n², where the electron with the largest l of this level is found most often.", `${m}² = ${m * m}`),
          nm ? miss(v / BOHR, "stopped-early", "That is in units of 0.053 nm. The question asks for nanometers.") : miss(v * BOHR, "stopped-early", "That is in nanometers. The question asks for units.", `${num(v, 4)} × 0.053 = ${num(v * BOHR)}`),
        ],
        solution: [
          `Begin with 1. For k = ${k} the recipe gives 2 × (${k}/${m} − 1) / ${k * (k + 1) - l * (l + 1)} = ${num(one, 4)}.`,
          `For k = ${k + 1} the factor is 2 × (${k + 1}/${m} − 1) / ${(k + 1) * (k + 2) - l * (l + 1)} = ${num(two, 4)}. So the third number is ${num(one, 4)} × (${num(two, 4)}) = ${num(one * two, 4)}.`,
          `For k = ${m} the bracket is zero, and the list stops.`,
          `Take ${first} out in front: 1 ${plus(one, 4)} r + ${num(one * two, 4)} r² = 0.`,
          `The square equation gives r = ${num(at(-1) / (nm ? BOHR : 1))} and r = ${num(at(1) / (nm ? BOHR : 1))}. The ${outer ? "outer" : "inner"} one is asked${nm ? `: ${num(v)} nm` : ""}.`,
        ],
        sense: `Two gaps, as n − l − 1 = ${m} − ${l} − 1 says. Between them lies one of the shells in which you do find the electron.`,
        proof: () => drawn(-1 / (m * m), l, 1, 2 * m * m + 8).zeros[outer ? 1 : 0] * (nm ? BOHR : 1),
      });
    }
    if (which === 2) {
      const l = r.int(0, 3), m = l + 2, v = m * (m - 1), nm = r.chance(0.4), k = l + 1;
      return either(r, nm ? "nm" : "units", "Two numbers make the whole list. Work out the second from the first. Then ask when the sum of the two powers is zero.", {
        question: `Take the ${name(m, l)} cloud of hydrogen, with α = ${over(m)}. Its list begins at the power ${k} and stops at the power ${m}, and the recipe is next a = a × 2(α k − 1)/(k (k + 1) − l(l + 1)) with l = ${l}. At which distance is there a gap where the electron is never found? ${nm ? "Give it in nanometers (one unit is 0.053 nm)." : "Give it in units of 0.053 nm."}`,
        right: { value: nm ? v * BOHR : v, why: `With k = ${k} the next number is 2 × (${k}/${m} − 1) / (${k * (k + 1)} − ${l * (l + 1)}) = −1/${v}. So the sum is zero at r = ${v}${nm ? `, or ${num(v * BOHR)} nm` : ""}.` },
        wrong: [
          ...(l ? [miss((nm ? BOHR : 1) * v * ((k * (k + 1)) / (k * (k + 1) - l * (l + 1))), "counted-part", `You left out l(l + 1) = ${l * (l + 1)} below the line.`, `2 × (${k}/${m} − 1) / ${k * (k + 1)}`)] : []),
          miss((nm ? BOHR : 1) * m * m, "evenly", "That is n², where the electron with the largest l of this level is found most often. The gap lies elsewhere.", `${m}² = ${m * m}`),
          miss((nm ? BOHR : 1) * m * (m + 1), "off-by-one", `You put in k = ${m}. The list begins at the power ${k}, and that is the k to start from.`),
          ...(nm ? [miss(v, "stopped-early", "That is in units of 0.053 nm.", `r = ${v}`)] : [miss(v * BOHR, "stopped-early", "That is in nanometers. The question asks for units.", `${v} × 0.053 = ${num(v * BOHR)}`)]),
        ],
        solution: [`Begin with 1 in front of r${k > 1 ? raised(k) : ""}. Then k = ${k}, and α k − 1 = ${k}/${m} − 1 = −1/${m}.`, `Below the line stands ${k} × ${k + 1}${l ? ` − ${l * (l + 1)} = ${k * (k + 1) - l * (l + 1)}` : ` = ${k * (k + 1)}`}. Twice −1/${m}, divided by ${k * (k + 1) - l * (l + 1)}, is −1/${v}. That is the next number.`, `g = r${k > 1 ? raised(k) : ""} − r${raised(m)}/${v} = r${k > 1 ? raised(k) : ""} × (1 − r/${v}).`, `The bracket is zero at r = ${v} units${nm ? `, or ${v} × 0.053 = ${num(v * BOHR)} nm` : ""}.`],
        sense: "One gap, as n − l − 1 says. The electron is found on both sides of it, and never there.",
        proof: () => drawn(-1 / (m * m), l, 1, 2 * v).zeros[0] * (nm ? BOHR : 1),
      });
    }
    if (which < 5) {
      const e = r.pick([-1, -0.25, -0.5, -0.8, -1.2, -0.1, -0.4, -2]), h = r.pick([0.1, 0.2, 0.05]);
      const u1 = h, s1 = 1 - 2 * h, b1 = -(e + 2 / h) * u1, u2 = u1 + s1 * h, s2 = s1 + b1 * h, u3 = u2 + s2 * h;
      return either(r, "", "Three times the same: the height grows by slope × step, and the slope changes by bending × step.", {
        question: `Draw u for hydrogen by hand, with E = ${num(e)} in units of 13.6 eV. Begin at r = 0 with the height 0 and the slope 1, where the bending is −2. Take steps of ${num(h)}, always with the slope and the bending from the beginning of the step. What is the height at r = ${num(3 * h)}?`,
        right: { value: u3, why: `The heights are ${num(u1)}, then ${num(u2, 4)}, then ${num(u2, 4)} + ${num(s2, 4)} × ${num(h)} = ${num(u3, 4)}.` },
        wrong: [
          miss(3 * h, "counted-part", "You let the slope stay at 1. But the curve bends, and the slope falls from step to step.", `3 × ${num(h)} = ${num(3 * h)}`),
          miss(u2, "off-by-one", `That is the height at r = ${num(2 * h)}. One step more is needed.`, `${num(u1)} + ${num(s1)} × ${num(h)} = ${num(u2, 4)}`),
          miss(h + (1 + 2 * h) * h + (1 + 2 * h - b1 * h) * h, "upside-down", "You let the slope grow. The bending is below zero, so the slope falls.", `1 + 2 × ${num(h)} = ${num(1 + 2 * h)}`),
          miss(s2, "stopped-early", `That is the slope at r = ${num(2 * h)}, and not a height.`, `${num(s1)} ${plus(b1 * h, 4)} = ${num(s2, 4)}`),
        ],
        solution: [
          `First step: the height grows by 1 × ${num(h)} to ${num(u1)}. The slope changes by −2 × ${num(h)}, from 1 to ${num(s1)}.`,
          `At r = ${num(h)} the bending is −(${num(e)} + ${num(2 / h)}) × ${num(u1)} = ${num(b1, 4)}.`,
          `Second step: the height becomes ${num(u1)} + ${num(s1)} × ${num(h)} = ${num(u2, 4)}, and the slope ${num(s1)} ${plus(b1 * h, 4)} = ${num(s2, 4)}.`,
          `Third step: ${num(u2, 4)} + ${num(s2, 4)} × ${num(h)} = ${num(u3, 4)}.`,
        ],
        sense: `With tiny steps you would get ${num(drawnAt(e, 3 * h))}. By hand with large steps one is a little off.`,
        // Without any slopes: three heights in a row differ by bending × step².
        proof: () => { const y = [0, h]; y.push(2 * y[1] - y[0] - 2 * h * h); y.push(2 * y[2] - y[1] + -(e + 2 / h) * y[1] * h * h); return y[3]; },
      });
    }
    const l = r.int(1, 3), m = r.int(l + 2, l + 5), ask = r.pick(["terms", "power", "alpha"] as const), v = ask === "terms" ? m - l : ask === "power" ? l + 1 : 1 / m;
    return either(r, "", "The list begins at the power l + 1 and stops at the power n.", {
      question: `Look at the ${name(m, l)} cloud of hydrogen. Its u is e^(−α r) times a sum of powers of r. ${ask === "terms" ? "How many powers are in this sum?" : ask === "power" ? "Which is the lowest power in this sum?" : "What is α, with r in units of 0.053 nm?"}`,
      right: { value: v, why: ask === "terms" ? `From the power l + 1 = ${l + 1} to the power n = ${m} there are ${m - l}.` : ask === "power" ? `For l = ${l} the cost of going around lets u begin only as r${l ? raised(l + 1) : ""}.` : `The list must stop at n = ${m}, so α = 1/${m}.` },
      wrong: ask === "terms" ? [
        miss(m - l - 1, "off-by-one", "That is the number of gaps in the cloud. A sum with so many zeros has one power more.", `${m} − ${l} − 1 = ${m - l - 1}`),
        miss(m, "counted-part", `That would be so for l = 0. Here the list begins only at the power ${l + 1}.`, `Powers 1 to ${m}`),
        miss(m + l, "upside-down", "A larger l makes the list shorter, not longer.", `${m} + ${l} = ${m + l}`),
        miss(m - l + 1, "off-by-one", `Count them: ${listed(Array.from({ length: m - l }, (_, i) => String(l + 1 + i)))}.`),
      ].filter((w) => (w.value as number) > 0) : ask === "power" ? [
        miss(l, "off-by-one", `That is how ψ begins. For u there is one more r, since u = r ψ.`, `r${raised(l)}`),
        miss(m, "stopped-early", "That is the highest power, where the list stops."),
        miss(l + 2, "off-by-one", "The first power is l + 1. Test it on 1s, where u = r e^(−r)."),
        miss(l * (l + 1), "stopped-early", "That is the number in the cost of going around. The power comes from k (k − 1) = l(l + 1).", `${l} × ${l + 1} = ${l * (l + 1)}`),
      ].filter((w) => (w.value as number) > 0) : [
        miss(1 / (m * m), "evenly", "That is α², the size of the energy. α is its root.", `1/${m * m}`),
        miss(m, "upside-down", "The clouds of higher levels reach farther out, so they must die more slowly.", `α = ${m}`),
        miss(1 / (l + 1), "off-by-one", `You used the place where the list begins. α is fixed by where it stops, at n = ${m}.`, `1/${l + 1}`),
        miss(1 / (m - l), "counted-part", "l decides only where the list begins. It stops at n, whatever l is.", `1/(${m} − ${l})`),
      ],
      solution: [`${name(m, l)} means n = ${m} and l = ${l}, for the letter ${LETTERS[l]} stands for l = ${l}.`, `The list begins at the power l + 1 = ${l + 1}, because u starts out as r${l ? raised(l + 1) : ""}.`, `It stops at the power n = ${m}, because α = 1/${m}.`, ask === "terms" ? `So the powers are ${listed(Array.from({ length: m - l }, (_, i) => String(l + 1 + i)))}: ${m - l} of them.` : ask === "power" ? `The lowest power is ${l + 1}.` : `α = 1/${m} = ${num(1 / m)}.`],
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
  id: "cloud-distance", name: "At which distance you find the electron",
  spot: "You are asked where a cloud is thickest, at which distance the electron is found most often, how large an atom is, or how two places or two shells compare.",
  teach: [
    "Look at a city from above at night. In the center the lights stand closest together. But ask people how far from the center they live, and hardly anyone says zero. The center is small, and there is far more city at 3 km, all around, than at 100 m.",
    "The 1s cloud is such a city. In every small box at the distance r the chance is |ψ|², and that goes as e^(−2r). It is largest right at the nucleus. But a shell at the distance r has room 4π r². So for the distance you must take r² e^(−2r). At r = 0.1, 1 and 3 that is 0.008, 0.135 and 0.022.",
    "Where is the top of this hill? There the curve u is level. One factor pulls it up, the power of r, and one pulls it down, the dying curve. For u = r^n e^(−r/n) the two are equal when n/r = 1/n, so at r = n². That is the cloud with the largest l of each level: 1, 4, 9 and so on, in units of 0.053 nm.",
    "More charge in the nucleus pulls everything in. With the charge Z all distances are Z times smaller.",
  ],
  see: {
    demo: { plot: "hydrogen" },
    guess: "Look at level 1. The wave itself is e^(−r), highest at the nucleus. What will this graph show at r = 0: its highest point, or nothing? And where will the top be?",
    saw: "At r = 0 the graph is zero, and the top lies at r = 1. The graph shows whole shells, and a shell at the nucleus has no room at all. For the higher levels most of the chance lies much farther out, and in between there are distances with nothing.",
  },
  plan: [
    "Ask what is compared: one small box, or everything at one distance.",
    "Box: |ψ|². Distance: u² = r² |ψ|².",
    "For the distance where it is found most often, set the slope of u to zero: the power pulls up as much as the dying curve pulls down.",
    "With a nucleus of charge Z, divide all distances by Z. At the end turn units into nanometers with 0.053.",
  ],
  say: {
    ask: "The cloud of hydrogen is thickest at the nucleus. Yet people say that the electron is mostly 0.053 nm away from it. How can both be true?",
    points: ["Thickest means the chance in a small box of fixed size", "Most often means at which distance, all directions together", "A shell farther out has much more room", "Room times thickness is largest at 0.053 nm"],
    model: "They answer two different questions. If I take one tiny box and ask where it would catch the electron most often, it is right at the nucleus. But if I ask how far away the electron is, I must count all boxes at that distance. Close to the nucleus there are hardly any, and farther out there are many. Room grows with r², the cloud thins out as e^(−2r), and the product is largest at 0.053 nm.",
  },
  step: "Thick in the middle, yet seldom there",
  before: { lesson: "wave-function", what: "that the square of the wave tells where a particle is found" },
  make: (r, level): Made | null => {
    const one = "(one unit is 0.053 nm)";
    if (level === 1) {
      if (r.chance(0.12)) {
        const [who, z] = r.pick([["hydrogen", 1], ["a helium atom that has lost one electron", 2], ["a lithium atom that has lost two electrons", 3]] as const), best = `At ${num(BOHR / z)} nm from the nucleus`, mid = "Right at the nucleus", box = r.chance(0.5);
        const right = box ? says(mid, "In a box of fixed size |ψ|² counts, and the wave e^(−Zr) is highest at the center.") : says(best, "A shell farther out has more room. Room times thickness of the cloud is largest there.");
        return {
          question: `The electron of ${who} is in the lowest state. ${box ? "You may put one tiny box anywhere. Where does it catch the electron most often?" : "You measure many times how far away from the nucleus it is, whatever the direction. Which result comes most often?"}`,
          right,
          wrong: [
            { ...(box ? says(best, "That is the distance at which it is found most often, all directions together. A single tiny box does best in the middle.") : says(mid, "There the cloud is thickest. But at the distance zero there is no room at all.")), mistake: "box-or-shell" },
            { ...says(`Anywhere on a circle of ${num(BOHR / z)} nm, and nowhere else`, "It does not run on a circle. It can be found closer in and farther out, only less often."), mistake: "planet" },
          ],
          solution: [`The wave dies away evenly in all directions from the center, as e^(−${z === 1 ? "" : z}r).`, box ? "A box has the same size wherever you put it. So only |ψ|² counts." : "At a given distance there is a whole shell, and its room grows with r².", box ? "|ψ|² is largest at the center." : `r² |ψ|² is largest at r = ${z === 1 ? "1 unit" : `1/${z} of a unit`}, and that is ${num(BOHR / z)} nm.`],
          sense: "Both questions are good ones. They only ask for different things.",
          proof: () => { const top = drawn(-z * z, 0, z, 3).peaks[0] * BOHR, high = [0.002, 0.3, 1].map((x) => heightAt(-z * z, 0, z, x / z) / (x / z)); return box ? (high[0] > high[1] && high[1] > high[2] ? mid : best) : `At ${num(round(top, 2))} nm from the nucleus`.replace(num(round(top, 2)), num(BOHR / z, Math.abs(top - BOHR / z) < 0.0005 ? 3 : 1)); },
        };
      }
      const which = r.int(0, 2);
      if (which === 0) {
        const n = r.int(2, 7), nm = r.chance(0.5), v = n * n * (nm ? BOHR : 1), l = n - 1, l_ = l < 5 ? `the ${name(n, l)} cloud, the one with the largest l` : `the cloud with the largest l, l = ${l}`;
        return either(r, nm ? "nm" : "units", "The slope of u is (power / r − α) × u. Where is it zero?", {
          question: `In level ${n} of hydrogen take ${l_}. Its u is r${raised(n)} e^(−r/${n}). At which distance is the electron found most often? ${nm ? `Give it in nanometers ${one}.` : "Give it in units of 0.053 nm."}`,
          right: { value: v, why: `The slope of u is (${n}/r − 1/${n}) × u. It is zero at r = ${n} × ${n} = ${n * n}${nm ? `, or ${num(v)} nm` : ""}.` },
          wrong: [
            miss(v / n, "evenly", `You set the power equal to the distance. But the dying curve pulls down only with 1/${n}, so it takes ${n} times as far.`, `r = ${n}`),
            miss((v * (n - 1)) / n, "box-or-shell", `That is where ψ itself is largest, with the power ${n - 1}. For a distance the room in the shell counts too, so take u.`, `(${n} − 1)/r = 1/${n}`),
            nm ? miss(n * n, "stopped-early", "That is in units of 0.053 nm. The question asks for nanometers.", `r = ${n * n}`) : miss(v * BOHR, "stopped-early", "That is in nanometers. The question asks for units.", `${n * n} × 0.053 = ${num(v * BOHR)}`),
            miss(2 * v, "wrong-shape", "That is where the energy of motion is used up, E + 2/r = 0. The electron is seldom so far out.", `r = 2 × ${n}²`),
          ],
          solution: [`u² is largest where u has stopped rising and does not fall yet. There its slope is zero.`, `The power r${raised(n)} brings ${n}/r, and the dying curve brings −1/${n}: slope of u = (${n}/r − 1/${n}) × u.`, `${n}/r = 1/${n} gives r = ${n * n} units${nm ? `, or ${n * n} × 0.053 = ${num(v)} nm` : ""}.`],
          sense: `This is where Bohr had drawn his orbit number ${n}. He was right about the size.`,
          proof: () => drawn(-1 / (n * n), n - 1, 1, 2 * n * n).peaks[0] * (nm ? BOHR : 1),
        });
      }
      if (which === 1) {
        const R = r.pick([0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3]), nm = r.chance(0.5), at = nm ? `${num(R * BOHR)} nm from the nucleus, that is at r = ${num(R)}` : `the distance r = ${num(R)}`, v = 100 * Math.exp(-2 * R);
        return either(r, "%", "ψ goes as e^(−r). What does the chance in a small box go with?", {
          question: `A tiny box is held into the cloud of hydrogen in its lowest state, first right at the nucleus, then at ${at}. How often is the electron in the box at the second place, in percent of the first?`,
          right: { value: v, why: `The wave falls to e^(−${num(R)}) = ${num(Math.exp(-R), 4)}. The chance is its square, ${num(v / 100, 4)}, or ${num(v, 4)}%.` },
          wrong: [
            miss(100 * Math.exp(-R), "amplitude-or-chance", "That is the wave. The chance goes with its square.", `e^(−${num(R)}) = ${num(Math.exp(-R), 4)}`),
            miss(100 * R * R * Math.exp(-2 * R), "box-or-shell", "You counted the room in a whole shell. Here it is one box of the same size at both places.", `${num(R)}² × e^(−${num(2 * R)}) = ${num(R * R * Math.exp(-2 * R), 4)}`),
            miss(100 * Math.exp(-R * R), "evenly", "You squared the distance and not the wave. e^(−r) times itself is e^(−2r).", `e^(−${num(R * R)}) = ${num(Math.exp(-R * R))}`),
            ...(R < 1.5 ? [miss(100 * (1 - 0.632 * R), "evenly", "You let the wave lose the same 63 percent of the start in every unit. It falls by the same factor each time, to 37 percent of what it was just before.", `1 − 0.632 × ${num(R)} = ${num(1 - 0.632 * R)}`)] : []),
          ],
          solution: [`In the lowest state ψ goes as e^(−r). At the nucleus that is 1, at r = ${num(R)} it is ${num(Math.exp(-R), 4)}.`, "A box of fixed size catches the electron with a chance that goes as ψ².", `${num(Math.exp(-R), 4)}² = ${num(v / 100, 4)}, so ${num(v, 4)}% of the number at the nucleus.`],
          sense: "It gets less and less outward. For boxes the nucleus is the best place of all.",
          proof: () => 100 * (heightAt(-1, 0, 1, R) / R / (heightAt(-1, 0, 1, 0.002) / 0.002)) ** 2,
        });
      }
      const n = r.int(1, 4), z = r.pick([2, 3, 4, 5, 6, 8, 10]), nm = r.chance(0.7), v = ((n * n) / z) * (nm ? BOHR : 1);
      return either(r, nm ? "nm" : "units", "Around a charge Z everything is Z times closer in.", {
        question: `${capital(an(`${["helium", "lithium", "beryllium", "boron", "carbon", "oxygen", "neon"][[2, 3, 4, 5, 6, 8, 10].indexOf(z)]}`))} nucleus, with the charge ${z}, has a single electron. It is in ${n === 1 ? "the lowest state" : `level ${n}, in the cloud with the largest l`}. At which distance is it found most often? ${nm ? `Give it in nanometers ${one}.` : "Give it in units of 0.053 nm."}`,
        right: { value: v, why: `Around one charge it would be ${n * n} ${n === 1 ? "unit" : "units"}. ${z} charges pull ${times(z)} as hard, and the cloud is ${z} times smaller: ${num((n * n) / z)}${nm ? `, or ${num(v)} nm` : ""}.` },
        wrong: [
          miss(v * z, "counted-part", `That is for a charge of 1. This nucleus pulls ${times(z)} as hard.`, `${n * n}${nm ? " × 0.053" : ""}`),
          miss(v / z, "evenly", "You divided by the charge twice. That is right for the energy. The size goes with 1/Z once.", `${n * n} / ${z * z}`),
          miss(v * z * z, "upside-down", "More charge pulls the electron closer in, not farther out.", `${n * n} × ${z}`),
          ...(nm ? [miss((n * n) / z, "stopped-early", "That is in units of 0.053 nm.", `${n * n} / ${z} = ${num((n * n) / z)}`)] : []),
        ],
        solution: [`For the charge 1 it is n² = ${n * n} ${n === 1 ? "unit" : "units"}.`, `The natural size is ħ²/(m e²), and one e² in it comes from the pull. ${capital(times(z))} the pull makes it ${z} times smaller.`, `${n * n} / ${z} = ${num((n * n) / z)} units${nm ? `, times 0.053 is ${num(v)} nm` : ""}.`],
        sense: "The inner electrons of heavy atoms sit in such tiny clouds.",
        proof: () => drawn(-((z / n) ** 2), n - 1, z, (2 * n * n) / z + 2 / z).peaks[0] * (nm ? BOHR : 1),
      });
    }
    if (level === 2) {
      const which = r.int(0, 2);
      if (which === 0) {
        const [a, b] = r.some([0.1, 0.2, 0.25, 0.5, 1, 1.5, 2, 2.5, 3, 4], 2), f = (x: number) => x * x * Math.exp(-2 * x), [hi, lo] = f(a) > f(b) ? [a, b] : [b, a], v = f(hi) / f(lo);
        if (v < 1.2 || v > 200) return null;
        return either(r, "times", "Compare u² = r² e^(−2r) at the two distances.", {
          question: `Two thin shells of the same thickness lie around the nucleus of hydrogen in its lowest state, one at r = ${num(Math.min(a, b))} and one at r = ${num(Math.max(a, b))}, in units of 0.053 nm. The electron is found more often in the one at r = ${num(hi)}. How many times as often?`,
          right: { value: v, why: `u² is r² e^(−2r): ${num(f(hi), 4)} at r = ${num(hi)} and ${num(f(lo), 4)} at r = ${num(lo)}. The ratio is ${num(v, 4)}.` },
          wrong: [
            miss(Math.exp(2 * Math.abs(a - b)), "box-or-shell", "You compared the thickness of the cloud, as for two small boxes. The shell farther out also has more room.", `e^(−${num(2 * Math.min(a, b))}) / e^(−${num(2 * Math.max(a, b))}) = ${num(Math.exp(2 * Math.abs(a - b)))}`),
            miss((Math.max(a, b) / Math.min(a, b)) ** 2, "box-or-shell", "You compared only the room in the shells. The cloud also has another thickness there.", `(${num(Math.max(a, b))} / ${num(Math.min(a, b))})² = ${num((Math.max(a, b) / Math.min(a, b)) ** 2)}`),
            miss(Math.sqrt(v), "amplitude-or-chance", "You compared u and not u². The chance goes with the square.", `√${num(v, 4)} = ${num(Math.sqrt(v), 4)}`),
            miss((hi * Math.exp(-2 * hi)) / (lo * Math.exp(-2 * lo)), "evenly", "The room in a shell goes with r², not with r."),
          ].filter((w) => (w.value as number) > 1.05),
          solution: ["A thin shell has the room 4π r² for each bit of thickness, and in it the chance per volume is e^(−2r).", `At r = ${num(hi)}: ${num(hi)}² × e^(−${num(2 * hi)}) = ${num(f(hi), 4)}.`, `At r = ${num(lo)}: ${num(lo)}² × e^(−${num(2 * lo)}) = ${num(f(lo), 4)}.`, `The ratio is ${num(f(hi), 4)} / ${num(f(lo), 4)} = ${num(v, 4)}.`],
          sense: "The best distance of all is r = 1. The closer a shell lies to it, the more often the electron is there.",
          proof: () => (heightAt(-1, 0, 1, hi) / heightAt(-1, 0, 1, lo)) ** 2,
        });
      }
      if (which === 1) {
        const n = r.pick([10, 15, 20, 25, 30, 40, 50, 60, 70, 80, 100]), size = n * n * BOHR, back = r.chance(0.5);
        return either(r, back ? "" : "nm", "In the cloud with the largest l the electron is found most often at n² units of 0.053 nm.", {
          question: back ? `In the laboratory an atom of hydrogen has been lifted to a very high level, to the state with the largest l. Its electron is found most often at ${num(size, 4)} nm from the nucleus. Which level is it?` : `In the laboratory hydrogen atoms can be lifted to very high levels. One of them is in level ${n}, in the state with the largest l. At which distance from the nucleus is its electron found most often, in nanometers?`,
          right: { value: back ? n : size, why: back ? `${num(size, 4)} / 0.053 = ${num(n * n)} units, and that is ${n}².` : `n² = ${num(n * n)} units of 0.053 nm, and that is ${num(size)} nm.` },
          wrong: back ? [
            miss(n * n, "stopped-early", "That is n². The root is still missing.", `${num(size, 4)} / 0.053 = ${num(n * n)}`),
            miss(round(Math.sqrt(size), 3), "stopped-early", "You took the root of the nanometers. First count in units of 0.053 nm.", `√${num(size, 4)} = ${num(Math.sqrt(size))}`),
            miss(Math.round((n * n) / 2), "evenly", "The size does not grow evenly with n. It goes with n²."),
          ] : [
            miss(n * BOHR, "evenly", "You multiplied by n. The size goes with n².", `${n} × 0.053 = ${num(n * BOHR)}`),
            miss(BOHR / n, "upside-down", "Higher levels are held more loosely, and their clouds are larger, not smaller.", `0.053 / ${num(n)}`),
            miss(n * n, "stopped-early", "That is in units of 0.053 nm. The question asks for nanometers.", `${n}² = ${num(n * n)}`),
          ],
          solution: ["For the largest l the cloud is one thick shell, and the electron is found most often at r = n² units.", back ? `${num(size, 4)} nm are ${num(size, 4)} / 0.053 = ${num(n * n)} units.` : `Here n² = ${num(n * n)}.`, back ? `The root of ${num(n * n)} is ${n}.` : `One unit is 0.053 nm: ${num(n * n)} × 0.053 = ${num(size)} nm.`],
          sense: `${size > 90 ? "That is as large as a virus" : "That is far larger than any ordinary atom"}, and the electron is held with only ${num((RY / (n * n)) * 1000)} thousandths of an eV.`,
          // Bohr's planet: with n units of angular momentum, the energy of motion must be half of the electric energy.
          proof: () => { const far = solve((x) => (n / x) ** 2 - 1 / x, 50000, 1); return back ? Math.sqrt(far) : far * BOHR; },
        });
      }
      const l = r.int(1, 3), n = l + 1, z = r.pick([1, 1, 2, 3]), [p, q] = r.some([1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 16, 20], 2), f = (x: number) => (x ** n * Math.exp((-z * x) / n)) ** 2, [hi, lo] = f(p) > f(q) ? [p, q] : [q, p], v = f(hi) / f(lo);
      if (v < 1.2 || v > 500 || (z > 1 && l > 2) || Math.max(p, q) > (2.2 * n * n) / z + 2) return null;
      return either(r, "times", "Work out u at both distances, divide, and square.", {
        question: `The ${name(n, l)} electron ${z === 1 ? "of hydrogen" : `around a nucleus of charge ${z}, alone,`} has u = r${raised(n)} e^(−${z === 1 ? "" : `${z} `}r/${n}), with r in units of 0.053 nm. How many times as often is it found at the distance ${hi} as at the distance ${lo}, in shells of equal thickness?`,
        right: { value: v, why: `u at ${hi} is ${num(Math.sqrt(v), 4)} times u at ${lo}. The chance goes as u², so ${num(v, 4)} times.` },
        wrong: [
          miss(Math.sqrt(v), "amplitude-or-chance", "That compares u. The chance goes with u².", `u(${hi}) / u(${lo}) = ${num(Math.sqrt(v), 4)}`),
          miss((v * lo * lo) / (hi * hi), "box-or-shell", "That compares one small box at each place. A whole shell has the room r² on top of it. It is in u already.", `${num(v, 4)} × (${lo}/${hi})² = ${num((v * lo * lo) / (hi * hi), 4)}`),
          miss((hi / lo) ** (2 * n), "counted-part", "You compared the powers only. The dying curve has changed as well.", `(${hi}/${lo})${raised(2 * n)}`),
        ].filter((w) => (w.value as number) > 0.02),
        solution: [`The power: (${hi}/${lo})${raised(n)} = ${num((hi / lo) ** n, 4)}.`, `The dying curve: e^(−${z === 1 ? "" : `${z} × `}(${hi} − ${lo})/${n}) = ${num(Math.exp((-z * (hi - lo)) / n), 4)}.`, `Together u is ${num((hi / lo) ** n, 4)} × ${num(Math.exp((-z * (hi - lo)) / n), 4)} = ${num(Math.sqrt(v), 4)} times as large.`, `Square it: ${num(v, 4)}.`],
        sense: `The best distance is ${num((n * n) / z)}. ${Math.abs(hi - (n * n) / z) < Math.abs(lo - (n * n) / z) ? "The one that is closer to it wins." : "Outward the hill falls more slowly than inward, so the one farther out can win even if it is not closer to the top."}`,
        proof: () => (heightAt(-((z / n) ** 2), l, z, hi) / heightAt(-((z / n) ** 2), l, z, lo)) ** 2,
      });
    }
    const which = r.int(0, 2);
    if (which === 0) {
      const [atom, z, R] = r.pick([["carbon", 6, 2.7], ["oxygen", 8, 3], ["neon", 10, 3.3], ["silicon", 14, 3.6], ["calcium", 20, 4.1], ["iron", 26, 4.6], ["copper", 29, 4.8], ["krypton", 36, 5.3], ["zinc", 30, 4.8], ["silver", 47, 5.7]] as const), x = (z * R * 1e-6) / BOHR, part = 1e9 * (4 / 3) * x ** 3, rate = r.chance(0.5), v = part * (rate ? 3.6e-6 * 24 : 1);
      if (v < 0.01) return null;
      return either(r, rate ? "seconds" : "billionths", "The nucleus is a tiny box at the center. Chance = |ψ|² there times the room in the box.", {
        question: `An inner 1s electron of ${atom} feels nearly the whole charge ${z} of the nucleus. In units of 0.053 nm, |ψ|² at the center is then ${z}³/π. The nucleus is a ball with a radius of ${num(R)} millionths of a nanometer. ${rate ? "How many seconds of a day is the electron inside the nucleus?" : "How many billionths of its time is the electron inside the nucleus?"} (A ball has the room 4/3 π R³.)`,
        right: { value: v, why: `In units of 0.053 nm the radius is R = ${num((R * 1e-6) / BOHR)}. The chance is ${z}³/π × 4/3 π R³ = 4/3 × (${z} R)³ = ${num(part * 1e-9)}${rate ? `, and a day has 86,400 seconds: ${num(v)}` : `, or ${num(part)} billionths`}.` },
        wrong: [
          miss(v / z ** 3, "counted-part", `That is for a charge of 1. Here the cloud is ${z} times smaller in every direction, and so ${z}³ times as thick at the center.`, `4/3 R³ = ${num((part * 1e-9) / z ** 3)}`),
          miss(v / (z * z), "evenly", `You made the cloud only ${z} times as thick at the center. It is ${z} times smaller in all three directions, so ${z}³ times as thick.`, `4/3 × ${z} R³`),
          miss(v * 0.75, "counted-part", "You left out the 4/3 in the room of a ball.", `(${z} R)³ = ${num(0.75 * part * 1e-9)}`),
        ],
        solution: [`Count in units of 0.053 nm: R = ${num(R)} × 10⁻⁶ / 0.053 = ${num((R * 1e-6) / BOHR)}.`, `In so small a box the wave is the same everywhere. So the chance is |ψ|² at the center times the room.`, `${z}³/π × 4/3 π R³ = 4/3 × (${z} × R)³. Here ${z} × R = ${num(x)}.`, `4/3 × (${num(x)})³ = ${num(part * 1e-9)}.`, rate ? `Times 86,400 seconds: ${num(v)} seconds of a day.` : `That is ${num(part)} billionths.`],
        sense: "It happens. Some nuclei, such as beryllium-7, even swallow such an electron, and that is one way in which they decay.",
        proof: () => 1e9 * area((q) => 4 * q * q * Math.exp(-2 * q), 0, x, 400) * (rate ? 3.6e-6 * 24 : 1),
      });
    }
    if (which === 1) {
      const [atom, z] = r.pick([["hydrogen", 1], ["helium", 2], ["lithium", 3], ["beryllium", 4], ["boron", 5], ["carbon", 6], ["nitrogen", 7], ["oxygen", 8], ["fluorine", 9], ["neon", 10]] as const), n = r.pick([1, 1, 2, 3]), v = (53000 * n * n) / (207 * z);
      return either(r, "millionths of a nm", "The natural size is ħ²/(m e²). Which of its letters have changed?", {
        question: `A muon is like an electron, but 207 times as heavy. One of them is caught by a nucleus of ${atom}, with the charge ${z}, and ends in ${n === 1 ? "the lowest state" : `level ${n}, with the largest l`}. Let the nucleus stand still. At which distance from it is the muon found most often? Give it in millionths of a nanometer. (For an electron in hydrogen it is 0.053 nm, or 53,000 of them.)`,
        right: { value: v, why: `The natural size is ħ²/(m e²), so it is 207 times smaller for the heavier mass${z > 1 ? ` and ${z} times smaller for the charge` : ""}. ${n > 1 ? `Level ${n} is ${n * n} times as large. ` : ""}53,000${n > 1 ? ` × ${n * n}` : ""} / ${z > 1 ? `(207 × ${z})` : "207"} = ${num(v)}.` },
        wrong: [
          miss((53000 * n * n) / z, "counted-part", "That is for an electron. The mass stands in the natural size as well.", `53,000${n > 1 ? ` × ${n * n}` : ""}${z > 1 ? ` / ${z}` : ""}`),
          ...(z > 1 ? [miss((53000 * n * n) / (207 * z * z), "evenly", "You divided by the charge twice. That is right for the energy. The size goes with 1/Z once.", `53,000${n > 1 ? ` × ${n * n}` : ""} / (207 × ${z * z})`), miss((53000 * n * n) / 207, "counted-part", `You left out the charge. This nucleus pulls ${times(z)} as hard as a proton.`)] : []),
          miss((53000 * n * n) / (z * Math.sqrt(207)), "evenly", "You took the root of the mass. A heavier particle has a shorter wave in direct proportion."),
          ...(n > 1 ? [miss((53000 * n) / (207 * z), "evenly", "The size goes with n², not with n.", `53,000 × ${n} / ${z > 1 ? `(207 × ${z})` : "207"}`)] : []),
        ],
        solution: ["The natural size of an atom is ħ²/(m e²). The mass stands below the line, and one e² comes from the pull.", `207 times the mass makes it 207 times smaller: 53,000 / 207 = ${num(53000 / 207)}.`, ...(z > 1 ? [`${capital(times(z))} the charge makes it ${z} times smaller again: ${num(53000 / 207 / z)}.`] : []), ...(n > 1 ? [`In level ${n} with the largest l the best distance is n² = ${n * n} times as large: ${num(v)}.`] : ["In the lowest state this is also where it is found most often."])],
        sense: `${z === 1 ? "A proton is only 9 times as heavy as a muon, so it sways a good deal, and the true cloud is about a tenth wider. " : ""}The nucleus of ${atom} has a radius of about ${num({ 1: 0.84, 2: 1.7, 3: 2.4, 4: 2.5, 5: 2.4, 6: 2.5, 7: 2.6, 8: 2.7, 9: 2.9, 10: 3 }[z])} such units. Muons come so close that physicists use them to measure how large nuclei are.`,
        // The size at which the total energy is lowest, tried out step by step. For higher levels Bohr's planet with n units of turning.
        proof: () => 53000 * solve((x) => (n * n) / (207 * x * x) - z / x, 20, 1e-5),
      });
    }
    const z = r.pick([1, 1, 2, 3]), R = r.pick([0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3]), x = z * R, out = Math.exp(-2 * x) * (1 + 2 * x + 2 * x * x), inside = r.chance(0.5), v = 100 * (inside ? 1 - out : out), N = 100;
    if (v < 0.5 || v > 99) return null;
    const plain = Math.exp(-2 * R) * (1 + 2 * R + 2 * R * R);
    return either(r, "%", z === 1 ? "The formula gives the part outside. Is the inside or the outside asked?" : `The cloud is ${z} times smaller. Which distance in hydrogen does this one correspond to?`, {
      question: `For hydrogen in its lowest state the chance to find the electron farther out than r is e^(−2r) (1 + 2r + 2r²), with r in units of 0.053 nm. ${z === 1 ? "" : `Now take ${z === 2 ? "a helium nucleus with a single electron" : "a lithium nucleus with a single electron"}, charge ${z}. `}In how many percent of the cases is the electron found ${inside ? "closer to the nucleus than" : "farther out than"} ${num(R)} ${R === 1 ? "unit" : "units"}?`,
      right: { value: v, why: `${z === 1 ? "" : `Everything is ${z} times smaller here, so ${num(R)} counts like ${num(x)} in hydrogen. `}Farther out are ${num(100 * out, 5)}%${inside ? `, so closer in are ${num(v, 4)}%` : ""}.` },
      wrong: [
        miss(100 - v, "wrong-shape", `That is the part ${inside ? "farther out" : "closer in"}.`, `100 − ${num(v, 4)} = ${num(100 - v, 4)}`),
        ...(z > 1 ? [miss(100 * (inside ? 1 - plain : plain), "counted-part", `That is for hydrogen. A charge of ${z} pulls the cloud in, and it is ${z} times smaller.`, `r = ${num(R)} instead of ${num(x)}`)] : []),
        miss(N * (inside ? 1 - Math.exp(-2 * x) : Math.exp(-2 * x)), "box-or-shell", "e^(−2r) compares small boxes. For all places beyond a distance you need the whole formula, with the room in the shells.", `e^(−${num(2 * x)}) = ${num(Math.exp(-2 * x), 4)}`),
        miss(N * (inside ? 1 - Math.exp(-x) : Math.exp(-x)), "amplitude-or-chance", "e^(−r) is the wave. You need the chance, added up over all shells."),
      ],
      solution: [z === 1 ? `Put r = ${num(R)} into the formula.` : `The charge ${z} makes the cloud ${z} times smaller. So the distance ${num(R)} is like ${z} × ${num(R)} = ${num(x)} in hydrogen.`, `e^(−${num(2 * x)}) = ${num(Math.exp(-2 * x), 4)}, and the bracket is 1 + ${num(2 * x)} + ${num(2 * x * x, 4)} = ${num(1 + 2 * x + 2 * x * x, 4)}.`, `Together ${num(out, 4)}, so ${num(100 * out, 5)}% are farther out.`, ...(inside ? [`Closer in is the rest: 100 − ${num(100 * out, 5)} = ${num(v, 4)}%.`] : [])],
      sense: "In hydrogen about a third of the time the electron is closer in than 1 unit. The best distance is not a border.",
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
  spot: "You are given l and m and asked in which directions the electron can be found, how often, or where it never is.",
  teach: [
    "Turn a globe. Every town goes around, only the two poles stay where they are. Now let every place carry an arrow that turns m times while you walk once around. At the poles that cannot work, for there you are at the same place all the time, and an arrow cannot point in several ways at once. So the arrow must have the length zero there. Only for m = 0, when it does not turn at all, may anything be at a pole.",
    "So on the axis there is only m = 0. With l = 1 this is the cloud cos θ, thick above and below, nothing on the level. For m = +1 or −1 it is sin θ, nothing on the axis and most on the level.",
    "The amplitude can be plus here and minus there. Between the two it must pass through zero, and there the electron is never found. A cloud has l − |m| such directions between its two poles. For l = 2 and m = 0 these are 54.7° and 125.3°.",
    "What you count is the square. At 60° the amplitude of the first cloud is ½, and the electron is found there one quarter as often as on the axis. None of this needs the pull of the proton. It holds around any center that looks the same from all sides.",
  ],
  see: {
    demo: { plot: "cloudshape" },
    guess: "Set l to 3 and m to 0, then to 1, 2 and 3. Each time, count the directions with nothing between 0° and 180°, without the two ends. Guess first how the number goes: up, down, or always 3?",
    saw: "It goes down: 3, 2, 1, 0. That is l − m. The more of the turning goes around the axis, the fewer gaps are left between the poles, and the closer the cloud keeps to the waist. And at the two ends there is something only for m = 0.",
  },
  plan: [
    "Read off l and m. On the axis there is something only for m = 0.",
    "Take the amplitude for the direction: cos θ or sin θ for l = 1, (3 cos² θ − 1)/2 for l = 2 and m = 0, and so on.",
    "Square it to compare how often. Set it to zero to find the gaps.",
    "For other shapes use the recipe: next a = −a (l − m − b)(l − m − b − 1)/((b + 2)(b + 2 + 2m)).",
  ],
  say: {
    ask: "Why can an electron with m = 1 never be found straight above the nucleus?",
    points: ["m = 1 means that the amplitude turns once when you go around the axis", "A point on the axis does not move when everything is turned", "So its amplitude would have to turn and also stay the same", "Only zero does both"],
    model: "I turn the whole atom about the vertical axis. A point straight above the nucleus stays where it is, so its amplitude cannot change. But a state with m = 1 gets its phase turned along with it, for that is what m means. After half a turn the amplitude would have to be minus itself. Only zero is minus itself, so the electron is never there.",
  },
  step: "In every direction",
  before: { lesson: "angular-momentum", what: "how a state with some l and m looks from a tilted axis" },
  make: (r, level): Made | null => {
    const [deg, c] = r.pick(ANGLES), c2 = round(c * c, 6), s2 = round(1 - c2, 6), where = angleText(deg, c), N = r.pick([200, 400, 500, 800, 1000, 1200, 2000, 4000]);
    if (level === 1) {
      if (r.chance(0.4)) {
        const l = r.int(1, 3), m = r.int(-l, l), axis = r.pick(["vertical axis", "line through its poles", "axis along which m is measured"]), no = "No, there its amplitude is always zero", most = "Yes, more often than in any other direction", even = "Yes, as often as in any other direction";
        return {
          question: `An electron in an atom has l = ${l}, and its part along the ${axis === "vertical axis" ? "vertical" : "axis"} is m = ${partOf(m)}. Can you find it exactly on the ${axis}?`,
          right: m === 0 ? says(most, "For m = 0 the amplitude does not turn when you go around the axis, so it may be there. For every l it is even largest there.") : says(no, `Going around the axis turns the amplitude ${Math.abs(m) === 1 ? "once" : times(Math.abs(m))}. A point on the axis stays where it is, so its amplitude cannot turn. It must be zero.`),
          wrong: [
            { ...(m === 0 ? says(no, "That is so when m is not zero. With m = 0 nothing has to turn on the axis.") : says(most, "That is so for m = 0. This cloud turns about the axis and leaves it empty.")), mistake: "wrong-shape" },
            { ...says(even, "That is so for l = 0 alone. Only those clouds look the same in all directions."), mistake: "wrong-shape" },
            { ...says(m === 0 ? "Only half of the time, for otherwise it is on the level" : "Yes, half of the time above and half below", m === 0 ? "It is spread out over all directions, not only over two. The axis is the best one." : "Above and below are alike, that is true. But at both the amplitude is zero."), mistake: "counted-part" },
          ],
          solution: ["Turn everything about the axis. A point on it stays where it is, so its amplitude cannot change.", `A state with m = ${partOf(m)} is multiplied by e^(i m × angle).`, m === 0 ? "With m = 0 this factor is 1, and there is no contradiction. The amplitude may be there." : "That factor is not 1 for most angles. Only zero can be multiplied by it and stay the same.", m === 0 ? "The shapes cos θ, (3 cos² θ − 1)/2 and so on are all largest on the axis, where cos θ is 1." : "So the amplitude on the axis is zero, above and below."],
          sense: m === 0 ? "This is the cloud with two lobes along the axis." : "Such a cloud lies around the waist, like a tire.",
          proof: () => { const on = Math.abs(toward(l, m, 0)); return on < 1e-9 ? no : [15, 40, 60, 75, 90].every((d) => Math.abs(toward(l, m, d)) < on) ? most : even; },
        };
      }
      const zero = r.chance(0.5), v = N * (zero ? c2 : s2), m = r.pick([1, -1]);
      if (Math.abs(v - Math.round(v)) > 1e-6) return null;
      return either(r, "times", `The amplitude goes as ${zero ? "cos θ" : "sin θ"}. What is counted?`, {
        question: `A p electron, l = 1, has m = ${zero ? "0" : partOf(m)} along the vertical. In many trials it is found ${num(N)} times in a small box ${zero ? "straight above the nucleus" : "on the level of the nucleus, at 90° from the vertical"}. How often is it found in an equal box at the same distance, but at ${where} from the vertical?`,
        right: { value: v, why: `The amplitude goes as ${zero ? "cos θ" : "sin θ"}, so the chance as ${zero ? `cos² θ = ${num(c2)}` : `sin² θ = 1 − ${num(c2)} = ${num(s2)}`}. ${num(N)} × ${num(zero ? c2 : s2)} = ${num(v)}.` },
        wrong: [
          miss(N * (zero ? s2 : c2), "wrong-shape", `That is the cloud with m = ${zero ? "+1 or −1" : "0"}, which is ${zero ? "empty on the axis" : "empty on the level"}.`, `${num(N)} × ${num(zero ? s2 : c2)} = ${num(N * (zero ? s2 : c2))}`),
          miss(N * Math.sqrt(zero ? c2 : s2), "amplitude-or-chance", "That is with the amplitude. The number of finds goes with its square.", `${num(N)} × ${num(Math.sqrt(zero ? c2 : s2))} = ${num(N * Math.sqrt(zero ? c2 : s2))}`),
          miss(N, "wrong-shape", "That would be so for an s electron. Its cloud is round, and this one is not."),
          miss(N * (zero ? 1 - Math.min(deg, 180 - deg) / 90 : Math.min(deg, 180 - deg) / 90), "evenly", "You let it change evenly with the angle. It goes with the square of the cosine or the sine."),
        ],
        solution: [`For l = 1 and m = ${zero ? "0 the amplitude goes as cos θ. Straight above that is 1." : `${partOf(m)} the size of the amplitude goes as sin θ. On the level that is 1.`}`, `The chance goes with the square: ${zero ? `cos² θ = ${num(c2)}` : `sin² θ = 1 − cos² θ = ${num(s2)}`}.`, `So ${num(N)} × ${num(zero ? c2 : s2)} = ${num(v)} times.`],
        sense: zero ? "On the level it would be 0, for there cos θ is 0." : "Close to the vertical it would be nearly 0.",
        proof: () => (N * toward(1, zero ? 0 : m, deg) ** 2) / toward(1, zero ? 0 : m, zero ? 0 : 90) ** 2,
      });
    }
    if (level === 2) {
      const which = r.int(0, 3);
      if (which === 0) {
        const l = r.int(1, 6), m = r.int(0, l), v = l - m, sign = r.pick([1, -1]);
        if (v === 0) return null;
        return either(r, "", "How many zeros does the shape have between the two poles? Test your rule on l = 1.", {
          question: `An electron has l = ${l} and m = ${partOf(m * sign)}. Go from straight above the nucleus, 0°, to straight below, 180°. At how many angles in between, not counting the two ends, is it never found?`,
          right: { value: v, why: `There are l − |m| = ${l} − ${m} = ${v} of them.` },
          wrong: [
            miss(l, m ? "counted-part" : "off-by-one", "That is so for m = 0. A part of the turning goes around the axis here, and for it there are fewer gaps between the poles.", `l = ${l}`),
            miss(v + 2, "off-by-one", m ? "You counted the two ends as well. There the electron is never found either, but the question leaves them out." : "At the two ends the electron is found most often, for m is 0."),
            miss(v - 1, "off-by-one", "That is one too few. Test the rule on l = 1 and m = 0: cos θ has one zero, at 90°."),
            miss(2 * l + 1, "wrong-shape", "That is how many different m there are for this l.", `2 × ${l} + 1 = ${2 * l + 1}`),
          ].filter((w) => (w.value as number) > 0),
          solution: [`For l = ${l} the shape is a product with ${l} factors, made of heights and of distances from the axis.`, `${m ? `${m} of them ${m === 1 ? "is" : "are"} used up by going around, (x ± iy)${m > 1 ? raised(m) : ""}. ` : "None is needed for going around, since m = 0. "}In the other ${v} the angle can bring a zero.`, `So there ${v === 1 ? "is one angle" : `are ${v} angles`} where the electron is never found.`],
          sense: "For the largest m there is no such angle at all. That cloud lies around the waist in one piece.",
          proof: () => { let zeros = 0, last = 0; for (let d = 11; d < 170; d += 2) { const now = Math.sign(toward(l, m, d)); if (last && now && now !== last) zeros++; if (now) last = now; } return zeros; },
        });
      }
      if (which === 1) {
        const l = r.int(1, 5), odd = l % 2 === 1, m = r.int(-l, l), flips = "It has the same size and the opposite sign", keeps = "It has the same size and the same sign", atom = r.pick(["An electron in an atom", "An electron around a nucleus", l < 5 ? capital(letterWith(l, "electron")) : "An electron in a cloud"]);
        return {
          question: `${atom} has l = ${l} and m = ${partOf(m)}. At some place the amplitude has a certain value. What is it at the opposite place, straight through the nucleus and just as far on the other side?`,
          right: says(odd ? flips : keeps, `Through the center x, y and z all turn their signs. The shape is a product with ${l} such factors, and ${l} minus signs make ${odd ? "a minus" : "a plus"}.`),
          wrong: [
            { ...says(odd ? keeps : flips, `That is so for ${odd ? "even" : "odd"} l. The chance is the same on both sides, but the amplitude counts the signs.`), mistake: "wrong-shape" },
            { ...says("It is zero, for the electron is only on one side", "The cloud always lies on both sides alike. In the square the sign goes away."), mistake: "planet" },
            { ...says("It depends on m", "m decides how the cloud lies around the axis. The sign on the other side goes only by l."), mistake: "wrong-cause" },
          ],
          solution: ["Going through the center turns x into −x, y into −y and z into −z.", `For l = ${l} each piece of the shape is a product of ${l} ${l === 1 ? "such factor" : "such factors"}.`, `${l === 1 ? "One minus sign is" : `${l} minus signs make`} ${odd ? "a minus" : "a plus"}. So the amplitude ${odd ? "changes its sign" : "stays as it is"}.`, "This is the parity of the state, odd or even."],
          sense: "You cannot see it by finding the electron, for the squares are equal. It shows when two amplitudes are added, as in a molecule.",
          proof: () => { const d = 37, here = toward(l, m, d), there = toward(l, m, 180 - d) * (m % 2 ? -1 : 1); return here * there < 0 ? flips : keeps; },
        };
      }
      const kind = which === 2 ? 0 : r.pick([1, 2]), a = (kind === 0 ? (3 * c2 - 1) / 2 : kind === 1 ? Math.sqrt(s2 * c2) * 2 : s2), v = 100 * a * a;
      // sin θ cos θ is largest at 45° and 135°. Nothing is left to compare there.
      if (v < 0.3 || (kind === 1 && c2 === 0.5)) return null;
      const shape = ["(3 cos² θ − 1)/2", "sin θ cos θ", "sin² θ"][kind], best = ["on the vertical axis", "at 45°, where it is found most often", "on the level, at 90°"][kind];
      return either(r, "%", "Work out the amplitude at this angle and at the place that it is compared with. Then square.", {
        question: `A d electron has l = 2 and m = ${["0", "+1", "+2"][kind]} along the vertical. Its amplitude goes as ${shape}. How often is it found at ${where}, in percent of what is found at the same distance ${best}?`,
        right: { value: v, why: kind === 0 ? `(3 × ${num(c2)} − 1)/2 = ${num(a)}, and on the axis it is 1. Squared that is ${num(a * a)}.` : kind === 1 ? `sin² θ cos² θ = ${num(s2)} × ${num(c2)} = ${num(s2 * c2)}, and at 45° it is ½ × ½ = ¼. The ratio is ${num(a * a)}.` : `sin² θ = 1 − ${num(c2)} = ${num(s2)}, and on the level it is 1. The chance is the square of that, ${num(a * a)}.` },
        wrong: [
          miss(100 * Math.abs(a), "amplitude-or-chance", kind === 2 ? "sin² θ is already the amplitude here. The chance is its square." : "That compares the amplitudes. The chance goes with the square.", `${num(Math.abs(a))} instead of ${num(a * a)}`),
          miss(100 * c2, "wrong-shape", "cos² θ is the p cloud with m = 0. This is a d cloud.", `cos² θ = ${num(c2)}`),
          miss(100 * s2, "wrong-shape", "sin² θ is the chance for a p cloud with m = 1. This is a d cloud.", `sin² θ = ${num(s2)}`),
          ...(kind === 1 ? [miss(100 * s2 * c2, "counted-part", "You did not compare. At 45° the same product is ¼, not 1.", `${num(s2)} × ${num(c2)} = ${num(s2 * c2)}`)] : []),
        ],
        solution: [`The amplitude goes as ${shape}.`, kind === 0 ? `At this angle it is (3 × ${num(c2)} − 1)/2 = ${num(a)}. On the axis cos θ is 1, and it is 1.` : kind === 1 ? `Its square here is sin² θ × cos² θ = ${num(s2)} × ${num(c2)} = ${num(s2 * c2)}. At 45° it is ½ × ½ = 0.25.` : `At this angle it is ${num(s2)}. On the level it is 1.`, kind === 1 ? `The ratio is ${num(s2 * c2)} / 0.25 = ${num(a * a)}, or ${num(v)}%.` : `The chance goes with the square: ${num(a * a)}, or ${num(v)}%.`],
        sense: kind === 0 ? "At 54.7° it would be nothing, and on the level it is a quarter." : kind === 1 ? "On the axis and on the level it would be nothing." : "The cloud keeps closer to the level than the p cloud with m = 1 does, since the sine comes in twice.",
        proof: () => 100 * (toward(2, kind, deg) / toward(2, kind, [0, 45, 90][kind])) ** 2,
      });
    }
    const which = r.int(0, 3);
    if (which === 0) {
      const who = r.pick(["An atom", "An ion in a crystal", "A molecule"]), v = 100 * s2;
      return either(r, "%", "Add the chances of both clouds. The one along x goes as (x/r)², the one along y as (y/r)².", {
        question: `${who} has one electron in the p cloud along x and one in the p cloud along y. The p cloud along z is empty. How often is an electron found in a direction at ${where} from the z axis, in percent of what is found at the same distance on the level of x and y?`,
        right: { value: v, why: `The two chances add up to (x² + y²)/r², and that is sin² θ = 1 − ${num(c2)} = ${num(s2)}, whatever the direction around the axis.` },
        wrong: [
          miss(100 * c2, "wrong-shape", "That is the cloud along z, and this one is empty.", `cos² θ = ${num(c2)}`),
          miss(100 * Math.sqrt(s2), "amplitude-or-chance", "That is the amplitude. The chance goes with the square.", `sin θ = ${num(Math.sqrt(s2))}`),
          miss(50 * s2, "counted-part", "You counted one of the two electrons at this place but both on the level.", `½ × ${num(s2)}`),
          miss(100, "wrong-shape", "All three p clouds together would be round. Here one of them is missing."),
        ],
        solution: ["The cloud along x has the amplitude x/r times the part for the distance, the one along y has y/r.", "They are two different electrons, so the chances add: (x² + y²)/r².", `x² + y² = r² − z², so this is 1 − cos² θ = ${num(s2)}.`, `On the level it is 1. So ${num(v)}%.`],
        sense: "Put a third electron into the cloud along z, and the sum is x² + y² + z² over r². That is 1 in every direction: a round atom, as nitrogen is.",
        proof: () => { const ring = (d: number) => { let sum = 0; for (let k = 0; k < 24; k++) { const phi = (k * Math.PI) / 12, sin = Math.sin((d * Math.PI) / 180); sum += (sin * Math.cos(phi)) ** 2 + (sin * Math.sin(phi)) ** 2; } return sum; }; return (100 * ring((Math.acos(c) * 180) / Math.PI)) / ring(90); },
      });
    }
    const four = which === 3, m = r.int(0, 6), l = m + (which === 1 ? 2 : 3), a2 = -((l - m) * (l - m - 1)) / (2 * (2 + 2 * m)), askA = r.chance(0.15);
    if (four && r.chance(0.5)) {
      const M = r.int(0, 5), L = M + 4, p = -(4 * 3) / (2 * (2 + 2 * M)), q = -(p * 2) / (4 * (4 + 2 * M)), big = r.chance(0.5), root = Math.sqrt(p * p - 4 * q), sq = (-p + (big ? root : -root)) / (2 * q), ang = (Math.atan(Math.sqrt(sq)) * 180) / Math.PI, otherAng = (Math.atan(Math.sqrt((-p + (big ? -root : root)) / (2 * q))) * 180) / Math.PI, front = M ? `(x + iy)${M > 1 ? raised(M) : ""} × ` : "";
      return either(r, "°", "Work out two numbers with the recipe. Then a square equation for (ρ/z)² is left.", {
        question: `A cloud has l = ${L} and m = ${M}. Its shape is ${front}(z⁴ + a₂ z² ρ² + a₄ ρ⁴), where ρ is the distance from the axis. The recipe is next a = −a × (${L - M} − b)(${L - M - 1} − b)/((b + 2)(b + 2 + ${2 * M})), beginning with b = 0. At which angle from the axis, below 90°, is the ${big ? "gap farther from" : "gap closer to"} the axis?`,
        right: { value: ang, why: `a₂ = ${num(p, 4)} and a₄ = ${num(q, 4)}. With t = (ρ/z)² the bracket is 1 ${plus(p, 4)} t + ${num(q, 4)} t² = 0, so t = ${num(sq)}, and the tangent is ${num(Math.sqrt(sq))}.` },
        wrong: [
          miss(otherAng, "wrong-shape", "That is the other gap. The square equation has two answers."),
          miss((Math.atan(sq) * 180) / Math.PI, "stopped-early", `${num(sq)} is the square of the tangent. Take the root first.`, `tan θ = ${num(sq)}`),
          miss((Math.atan(Math.sqrt(-1 / p)) * 180) / Math.PI, "counted-part", "You stopped after a₂. The last piece with ρ⁴ belongs to it as well.", `1 ${plus(p, 4)} t = 0`),
        ],
        solution: [`b = 0: a₂ = −(4 × 3)/(2 × ${2 + 2 * M}) = ${num(p, 4)}.`, `b = 2: a₄ = −a₂ × (2 × 1)/(4 × ${4 + 2 * M}) = ${num(q, 4)}. Then no z is left.`, `Divide by z⁴ and call (ρ/z)² t: 1 ${plus(p, 4)} t + ${num(q, 4)} t² = 0.`, `The two answers are t = ${num((-p - root) / (2 * q))} and t = ${num((-p + root) / (2 * q))}. The ${big ? "larger" : "smaller"} one is asked.`, `ρ/z = √${num(sq)} = ${num(Math.sqrt(sq))} is the tangent of ${num(ang)}°.`],
        sense: `There are two more gaps below the level, the mirror images of these. That makes ${L} − ${M} = 4.`,
        proof: () => solve((d) => toward(L, M, d), big ? (ang + otherAng) / 2 : 2, big ? 89 : (ang + otherAng) / 2),
      });
    }
    const front = m ? `(x + iy)${m > 1 ? raised(m) : ""} × ` : "", poly = l - m === 2 ? "(z² + a₂ ρ²)" : "(z³ + a₂ z ρ²)", ang = (Math.atan(Math.sqrt(-1 / a2)) * 180) / Math.PI;
    return either(r, askA ? "" : "°", askA ? `Put l − m = ${l - m} and b = 0 into the recipe.` : `Find a₂ first. Then the bracket is zero when (ρ/z)² = −1/a₂, and ρ/z is the tangent of the angle.`, {
      question: `A cloud has l = ${l} and m = ${m}, so its shape is ${front}${poly}, where ρ is the distance from the axis. The recipe is next a = −a × (l − m − b)(l − m − b − 1)/((b + 2)(b + 2 + 2m)), beginning with 1 at b = 0. ${askA ? "What is a₂?" : `At which angle from the axis, below 90°, is the electron never found${l - m === 3 ? ", apart from the level itself" : ""}?`}`,
      right: { value: askA ? a2 : ang, why: `a₂ = −(${l - m} × ${l - m - 1})/(2 × ${2 + 2 * m}) = ${num(a2, 4)}.${askA ? "" : ` The bracket is zero when (ρ/z)² = ${num(-1 / a2, 4)}. So the tangent is ${num(Math.sqrt(-1 / a2), 4)}, and the angle ${num(ang)}°.`}` },
      wrong: askA ? [
        miss(-a2, "upside-down", "The minus sign is missing. The next piece has to bend the other way, so that the two cancel.", `(${l - m} × ${l - m - 1})/(2 × ${2 + 2 * m})`),
        miss(-((l * (l - 1)) / (2 * (2 + 2 * m))), m ? "counted-part" : "off-by-one", `You put in l = ${l}. But ${m === 1 ? "one" : m} of the factors ${m === 1 ? "is" : "are"} used up for going around, and ${l - m} are left.`, `−(${l} × ${l - 1})/(2 × ${2 + 2 * m})`),
        miss(-((l - m) * (l - m - 1)) / 4, m ? "counted-part" : "off-by-one", "You left out the 2m below the line. The factor for going around changes outward too.", `−(${l - m} × ${l - m - 1})/(2 × 2)`),
        miss(a2 * 2, "off-by-one", "Below the line stand two factors, b + 2 and b + 2 + 2m. You used only one of them.", `−(${l - m} × ${l - m - 1})/${2 + 2 * m}`),
      ] : [
        miss((Math.atan(-1 / a2) * 180) / Math.PI, "stopped-early", `${num(-1 / a2, 4)} is the square of ρ/z. Take the root before you look for the angle.`, `tan θ = ${num(-1 / a2, 4)}`),
        miss(90 - ang, "upside-down", "You took z/ρ for the tangent. The angle is counted from the axis, so ρ is on top.", `tan θ = ${num(Math.sqrt(-a2), 4)}`),
        ...(m ? [miss((Math.atan(Math.sqrt(4 / ((l - m) * (l - m - 1)))) * 180) / Math.PI, "counted-part", "You left out the 2m below the line. The factor for going around changes outward too.", `a₂ = −(${l - m} × ${l - m - 1})/4`)] : [miss(60, "evenly", "The gaps are not shared out evenly over the angle.")]),
      ],
      solution: [`With b = 0 the recipe gives a₂ = −(${l - m} × ${l - m - 1})/(2 × (2 + ${2 * m})) = ${num(a2, 4)}.`, `The next number has a factor zero, so the list stops here.`, ...(askA ? [`So the shape is ${front}(${l - m === 2 ? "z²" : "z³"} ${plus(a2)} ${l - m === 2 ? "" : "z "}ρ²).`] : [`${l - m === 3 ? "Divide by z. " : ""}The bracket is zero when z² = ${num(-a2, 4)} ρ², so (ρ/z)² = ${num(-1 / a2, 4)}.`, `ρ/z is the tangent of the angle: √${num(-1 / a2, 4)} = ${num(Math.sqrt(-1 / a2), 4)}, and that is ${num(ang)}°.`])],
      sense: m ? "The more of the turning goes around the axis, the closer the gap moves to the level." : `You know this shape: it is the one of the hidden spin ${l}.`,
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
  spot: "You are asked which states exist, how many there are, how many electrons fit, or how many empty shells a cloud has.",
  teach: [
    "Think of a tall hotel in which every floor is wider than the one below. The floor is n. On each floor there are corridors, numbered l = 0, 1, 2 and so on, and floor n has just n of them, the last with the number n − 1. Corridor l has 2l + 1 rooms, numbered m from −l to l. And every room has two beds, spin up and spin down.",
    "So floor 1 has one corridor with one room: two beds. Floor 2 has corridor 0 with one room and corridor 1 with three: four rooms, eight beds. Floor 3 has 1 + 3 + 5 = 9 rooms and 18 beds.",
    "The letters are only names for the corridors: s, p, d and f for 0, 1, 2 and 3. So 2d is a room that has never been built, for floor 2 ends with corridor 1.",
    "And you can read the picture off an address. The curve for the distance has n − l − 1 gaps. The clouds with lobes, such as the p clouds along x, y and z, also have l surfaces through the nucleus where nothing is found. Together that is always n − 1.",
  ],
  see: {
    demo: { plot: "nearcore" },
    guess: "Here are 3s, 3p and 3d together. In each curve look for distances where it touches zero, not counting the nucleus. How many will there be for each: the same number, since all have n = 3, or fewer and fewer?",
    saw: "Two for 3s, near 2 and 7, one for 3p, at 6, and none for 3d. That is n − l − 1. What is missing in the distance has gone into the shape: a 3p cloud with two lobes has one surface through the nucleus with nothing, and a 3d cloud with lobes has two.",
  },
  plan: [
    "Turn the letter into l: s, p, d, f are 0, 1, 2, 3.",
    "Check the limits: l at most n − 1, and m from −l to l.",
    "Count rooms: 2l + 1 for each l, and n² for a whole level.",
    "If electrons are asked, count each room twice, for the spin.",
  ],
  say: {
    ask: "Why is there a 3d state but no 2d state?",
    points: ["d means l = 2", "Going around costs energy, and near the nucleus the wave can begin only as r³", "In level n the list of powers stops at r^n", "So n must be at least l + 1 = 3"],
    model: "The letter d stands for l = 2, so the electron has a good deal of going around. That keeps it away from the nucleus, and its curve can begin only with the third power of r. But in level 2 the list of powers must stop at the second one, or the wave runs off. A list cannot stop before it has begun. So d starts with level 3.",
  },
  step: "An address for every electron",
  before: { lesson: "identical-particles", what: "that no two electrons can be in the same state" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const which = r.int(0, 3);
      if (which === 0) {
        const bad = r.pick([[1, 1], [1, 2], [2, 2], [3, 3], [2, 3], [1, 3]] as const), good = r.some([[1, 0], [2, 0], [2, 1], [3, 0], [3, 1], [3, 2], [4, 0], [4, 1], [4, 2], [4, 3], [5, 0], [5, 2], [5, 3], [6, 1], [6, 2]] as const, 3), why = (n: number, l: number) => `Here n is ${n} and l is ${l}. ${l === 0 ? "l = 0 exists in every level." : `l can go up to ${n - 1} in this level, so it exists.`}`;
        return {
          question: r.pick(["Which of these states of an electron does not exist?", "Somebody has written down four kinds of clouds. One of them cannot be. Which one?", "In a list of electron states there is one misprint. Which entry is impossible?"]),
          right: says(called(bad), `The letter ${LETTERS[bad[1]]} means l = ${bad[1]}, and in level ${bad[0]} l goes only up to ${bad[0] - 1}.`),
          wrong: good.map(([n, l]) => ({ ...says(name(n, l), why(n, l)), mistake: "limits-of-l" })),
          solution: ["The letters s, p, d and f mean l = 0, 1, 2 and 3.", "l must be smaller than n, for the list of powers begins at l + 1 and stops at n.", `In ${called(bad)} l is ${bad[1]} and n is ${bad[0]}. So it cannot be.`],
          sense: `The first ${LETTERS[bad[1]]} state is ${name(bad[1] + 1, bad[1])}.`,
          proof: () => { for (const [n, l] of [bad, ...good]) { let found = false; for (let k = 0; k < n; k++) if (k === l) found = true; if (!found) return name(n, l); } return ""; },
        };
      }
      const n = r.int(1, 7), l = r.int(0, Math.min(3, n - 1)), room = 2 * l + 1;
      if (which === 1) return either(r, "electrons", "How many m are there for this l? Then count each cloud twice, for the spin.", {
        question: `How many electrons ${r.pick(["fit into", "have room in", "fill"])} the ${name(n, l)} states of an atom?`,
        right: { value: 2 * room, why: l ? `${LETTERS[l]} means l = ${l}. There are 2 × ${l} + 1 = ${room} clouds, with two electrons in each.` : "s means l = 0. There is one cloud, and it holds two electrons." },
        wrong: [
          miss(room, "counted-part", l ? "Those are the clouds. Each has room for two electrons, one for each spin." : "That is the number of clouds. The one cloud has room for two electrons, one for each spin.", `2 × ${l} + 1 = ${room}`),
          miss(2 * n * n, "wrong-shape", `That is the whole level ${n}, with all its l.`, `2 × ${n}² = ${2 * n * n}`),
          l ? miss(4 * l, "off-by-one", "You took 2l for the number of clouds. It is 2l + 1. Test it on s, where there is one.") : miss(6, "wrong-shape", "Six fit into p states, for they have three clouds. An s state has only one."),
          miss(2 * n, "wrong-shape", "The level n does not matter for this number. It goes by l."),
        ],
        solution: [`The letter ${LETTERS[l]} means l = ${l}.`, l ? `m runs from −${l} to ${l}, and that makes 2 × ${l} + 1 = ${room} clouds.` : "m can only be 0, and that makes one cloud.", `Each has room for spin up and spin down: 2 × ${room} = ${2 * room} electrons.`],
        sense: "2, 6, 10 and 14 for s, p, d and f. These are the widths of the blocks in the table of elements.",
        proof: () => { let count = 0; for (let m = -l; m <= l; m++) for (const _ of ["up", "down"]) count += _ ? 1 : 0; return count; },
      });
      const spin = which === 2, v = n * n * (spin ? 2 : 1);
      return either(r, spin ? "states" : "clouds", "l goes from 0 to n − 1, and each l has 2l + 1 different m.", {
        question: spin ? `How many different states does level ${n} of hydrogen have, with both directions of the spin counted?` : `How many different clouds does level ${n} of hydrogen have? Leave the spin aside.`,
        right: { value: v, why: `${Array.from({ length: n }, (_, k) => 2 * k + 1).join(" + ")} = ${n * n}${spin ? `, and twice that is ${v}` : ""}.` },
        wrong: [
          miss(spin ? n * n : 2 * n * n, spin ? "counted-part" : "wrong-shape", spin ? "Those are the clouds. Each comes with spin up and with spin down." : "That counts each cloud twice, for the two spins. Here the spin is left aside.", `${spin ? `${n}²` : `2 × ${n}²`}`),
          miss((2 * n - 1) * (spin ? 2 : 1), "counted-part", `Those are only the states with the largest l, l = ${n - 1}. The smaller l belong to the level as well.`, `2 × ${n - 1} + 1 = ${2 * n - 1}`),
          miss(((n + 1) ** 2) * (spin ? 2 : 1), "limits-of-l", `You let l go up to ${n}. It stops at n − 1 = ${n - 1}.`),
          miss(n * (spin ? 2 : 1), "counted-part", "You counted one cloud for each l. There are 2l + 1."),
        ],
        solution: [`l can be ${n === 1 ? "0 only" : listed(Array.from({ length: n }, (_, k) => String(k)))}.`, `Each l has 2l + 1 clouds: ${Array.from({ length: n }, (_, k) => 2 * k + 1).join(" + ")} = ${n * n}.`, spin ? `Each cloud comes with two spins: 2 × ${n * n} = ${v}.` : "So there are n² of them."],
        sense: "Odd numbers added up from 1 always make a square.",
        proof: () => { let count = 0; for (let l = 0; l < n; l++) for (let m = -l; m <= l; m++) count += spin ? 2 : 1; return count; },
      });
    }
    if (level === 2) {
      const which = r.int(0, 3), n = r.int(2, 7), l = r.int(0, Math.min(4, n - 1));
      if (which === 0) {
        const v = n - l - 1;
        if (v === 0) return null;
        return either(r, "", "Test your rule on 1s, which has no gap, and on 2s, which has one.", {
          question: `At how many distances from the nucleus is a ${name(n, l)} electron of hydrogen never found, whatever the direction? Do not count the nucleus itself.`,
          right: { value: v, why: `n − l − 1 = ${n} − ${l} − 1 = ${v}.` },
          wrong: [
            miss(n - l, "off-by-one", "One too many. By this count 1s would have a gap, and it has none.", `${n} − ${l} = ${n - l}`),
            miss(n - 1, "counted-part", `That is so for l = 0. Here ${l} of the ${n - 1} gaps ${l === 1 ? "is a surface" : "are surfaces"} through the nucleus.`, `${n} − 1 = ${n - 1}`),
            miss(n, "off-by-one", "That is the number of the level."),
            miss(l, "wrong-shape", "Those are the surfaces through the nucleus, which belong to the shape. The question asks for distances."),
          ].filter((w) => (w.value as number) > 0),
          solution: [`${name(n, l)} means n = ${n} and l = ${l}.`, `The powers in u go from l + 1 = ${l + 1} to n = ${n}. Take r${l ? raised(l + 1) : ""} out in front, and a sum with the highest power ${v} is left.`, `Such a sum is zero at ${v} ${v === 1 ? "distance" : "distances"}.`],
          sense: `Between the gaps lie shells in which you do find it, ${v + 1} in all.`,
          proof: () => drawn(-1 / (n * n), l, 1, 2.5 * n * n + 4).zeros.length,
        });
      }
      if (which === 1) {
        const m = r.int(0, n - 1), sign = r.pick([1, -1]), v = 2 * (n - m), spinless = r.chance(0.3), out = spinless ? v / 2 : v;
        return either(r, "states", `Which l can have this m? It must be at least ${m}.`, {
          question: `How many states of level ${n} have m = ${partOf(m * sign)}? ${spinless ? "Count only those with spin up." : "Count both directions of the spin."}`,
          right: { value: out, why: `l must be at least ${m} and at most ${n - 1}. That makes ${n - m} ${n - m === 1 ? "cloud" : "clouds"}${spinless ? "" : `, with two spins each: ${v}`}.` },
          wrong: [
            miss(spinless ? v : v / 2, spinless ? "wrong-shape" : "counted-part", spinless ? "That counts both spins." : "Each of these clouds comes with two spins.", `${n - m}${spinless ? " × 2" : ""}`),
            miss(spinless ? n : 2 * n, "limits-of-l", `You let every l have this m. But m cannot be larger than l, so l must be at least ${m}.`, `l from 0 to ${n - 1}`),
            miss(out + (spinless ? 1 : 2), "off-by-one", `l stops at n − 1 = ${n - 1}.`),
            miss((spinless ? 1 : 2) * (2 * m + 1), "wrong-shape", "That is how many m one l has. Here m is given, and the l are counted."),
          ],
          solution: [`In level ${n} l goes from 0 to ${n - 1}.`, `m = ${partOf(m * sign)} is possible only if l is at least ${m}: ${listed(Array.from({ length: n - m }, (_, k) => `l = ${m + k}`))}.`, `That makes ${n - m} ${n - m === 1 ? "cloud" : "clouds"}${spinless ? "" : `, and with both spins ${v} states`}.`],
          sense: `Add up over all m from −${n - 1} to ${n - 1}, and you get the ${2 * n * n} states of the level.`,
          proof: () => { let count = 0; for (let a = 0; a < n; a++) for (let b = -a; b <= a; b++) if (b === m * sign) count += spinless ? 1 : 2; return count; },
        });
      }
      if (which === 2) {
        const gaps = r.int(0, 4), L = r.int(0, 3), v = gaps + L + 1;
        return either(r, "", "Count the gaps in the distance and the surfaces through the nucleus. Together they are n − 1.", {
          question: `A cloud of hydrogen has the letter ${LETTERS[L]}, and there ${gaps === 0 ? "is no distance" : gaps === 1 ? "is one distance" : `are ${gaps} distances`} from the nucleus at which the electron is never found. Which level n does it belong to?`,
          right: { value: v, why: `The gaps are n − l − 1 = ${gaps}, and ${LETTERS[L]} means l = ${L}. So n = ${gaps} + ${L} + 1 = ${v}.` },
          wrong: [
            miss(gaps + 1, L ? "counted-part" : "off-by-one", L ? `That would be so for an s cloud. Here l = ${L} comes on top.` : "Count again: 1s has no gap.", `${gaps} + 1 = ${gaps + 1}`),
            miss(gaps + L, "off-by-one", "One is missing. Test it on 1s: no gap, l = 0, and still n = 1.", `${gaps} + ${L} = ${gaps + L}`),
            miss(gaps + L + 2, "off-by-one", "One too many. Test it on 1s: no gap, l = 0 and n = 1."),
            miss(L + 1, "counted-part", "That is the lowest level in which this letter exists. The gaps lift it higher."),
          ].filter((w) => (w.value as number) > 0),
          solution: [`${LETTERS[L]} means l = ${L}.`, `The number of gaps is n − l − 1. So ${gaps} = n − ${L} − 1.`, `n = ${gaps} + ${L} + 1 = ${v}.`],
          sense: `It is the ${name(v, L)} cloud.`,
          proof: () => { for (let k = L + 1; k < 12; k++) if (drawn(-1 / (k * k), L, 1, 2.5 * k * k + 4).zeros.length === gaps) return k; return -1; },
        });
      }
      const above = r.int(0, Math.min(3, n - 1)), v = 2 * (n * n - above * above);
      if (!above) return null;
      return either(r, "states", "Count the whole level. Then take away the ones with a smaller l.", {
        question: `How many states of level ${n} have l = ${above} or more? Count both directions of the spin.`,
        right: { value: v, why: `The whole level has 2 × ${n * n} = ${2 * n * n}. The ones with a smaller l are 2 × ${above * above} = ${2 * above * above}. The rest is ${v}.` },
        wrong: [
          miss(v / 2, "counted-part", "Each cloud comes with two spins.", `${n * n} − ${above * above} = ${v / 2}`),
          miss(2 * n * n - 2 * (above + 1) ** 2, "off-by-one", `You took away l = ${above} as well. The question says “or more”.`),
          miss(2 * (2 * above + 1), "counted-part", `Those are only the ones with l = ${above}.`, `2 × (2 × ${above} + 1) = ${2 * (2 * above + 1)}`),
          miss(2 * n * n, "wrong-shape", "That is the whole level."),
        ].filter((w) => (w.value as number) > 0),
        solution: [`Level ${n} has n² = ${n * n} clouds in all.`, `Those with l below ${above} are ${Array.from({ length: above }, (_, k) => 2 * k + 1).join(" + ")} = ${above * above}.`, `Left are ${n * n} − ${above * above} = ${v / 2} clouds, and with the spin ${v} states.`],
        sense: `For l = ${above} to ${n - 1} that is ${Array.from({ length: n - above }, (_, k) => 2 * (2 * (above + k) + 1)).join(" + ")}.`,
        proof: () => { let count = 0; for (let a = above; a < n; a++) for (let b = -a; b <= a; b++) count += 2; return count; },
      });
    }
    const which = r.int(0, 2), [atom, z] = r.pick(FULL), all = filledUp(z), text = all.map(([n, l]) => `${name(n, l)}${raised(4 * l + 2)}`).join(" ");
    if (which < 2) {
      const byL = which === 0, M = r.pick([0, 1, -1, 2, -2]), L = r.int(0, 2), fits = (e: { l: number; m: number }) => (byL ? e.l === L : e.m === M), v = everyElectron(z).filter(fits).length;
      if (!v) return null;
      const shells = all.filter(([, l]) => (byL ? l === L : l >= Math.abs(M))), names = shells.map(([n, l]) => name(n, l));
      return either(r, "electrons", byL ? `Which of these clouds have l = ${L}? Each of them is full.` : `A full cloud with l has one m of each kind, with two spins. Which l can have m = ${partOf(M)}?`, {
        question: `${capital(atom)} has ${z} electrons, and all its clouds that have been begun are full: ${text}. How many of its electrons have ${byL ? `l = ${L}` : `m = ${partOf(M)}`}?`,
        right: { value: v, why: byL ? `l = ${L} are the ${LETTERS[L]} electrons: ${listed(names)}, with ${4 * L + 2} each. That makes ${v}.` : `Every full set with l at least ${Math.abs(M)} has two of them, one for each spin. These are ${listed(names)}: 2 × ${names.length} = ${v}.` },
        wrong: [
          miss(byL ? shells.length : v / 2, "counted-part", byL ? "That is how many such sets there are. Each holds several electrons." : "Each such cloud holds two electrons, one for each spin.", many(names.length, "set")),
          miss(byL ? shells.length * 2 : 2 * all.length, byL ? "counted-part" : "limits-of-l", byL ? `You counted one cloud for each set. For l = ${L} there are ${2 * L + 1}.` : `You counted every set. But an electron with l below ${Math.abs(M)} cannot have m = ${partOf(M)}.`, byL ? `2 × ${shells.length}` : `2 × ${all.length} = ${2 * all.length}`),
          miss(byL ? 4 * L + 2 : 2, "counted-part", byL ? `Those are the electrons of one set only. There ${names.length === 1 ? "is" : "are"} ${names.length}.` : "Those are the electrons of one set only."),
          ...(byL ? [miss(everyElectron(z).filter((e) => e.l >= L).length, "wrong-shape", "You counted the larger l as well.")] : M ? [miss(2 * v, "wrong-shape", `You counted m = ${Math.abs(M)} and m = −${Math.abs(M)} together.`)] : []),
          miss(z, "wrong-shape", "That is the number of all its electrons."),
        ],
        solution: [`The clouds are ${text}.`, byL ? `l = ${L} is the letter ${LETTERS[L]}. So look for ${listed(names)}.` : `m = ${partOf(M)} needs an l of at least ${Math.abs(M)}. So look at ${listed(names)}.`, byL ? `Each set has 2 × ${2 * L + 1} = ${4 * L + 2} electrons.` : "Each full set has every m once, with two spins. So two of its electrons have this m.", `${names.length} × ${byL ? 4 * L + 2 : 2} = ${v}.`],
        sense: byL ? "Add up the numbers for all l, and you must get all electrons of the atom." : `${M ? `As many have m = ${partOf(-M)}.` : "For every other m there are as many with plus as with minus."} So full clouds together have no turning at all.`,
        // Give the electrons their places one by one, from the lowest cloud up, and look at each.
        proof: () => { let count = 0, left = z; for (const [, l] of ORDER) for (let m = -l; m <= l; m++) for (let spin = 0; spin < 2; spin++) if (left > 0) { left--; if (fits({ l, m })) count++; } return count; },
      });
    }
    const beds = r.pick([3, 4, 1]), n = r.int(1, 5), upto = r.chance(0.5), clouds = upto ? (n * (n + 1) * (2 * n + 1)) / 6 : n * n, v = beds * clouds;
    return either(r, "", "The clouds stay as they are. Only the number of places in each of them changes.", {
      question: `Suppose the spin of the electron had ${beds === 1 ? "only one position" : `${beds} positions`} instead of two, and the exclusion principle still held. The clouds of hydrogen are the same as before. How many electrons would ${upto && n > 1 ? `the levels 1 to ${n} hold together` : `level ${n} hold`}?`,
      right: { value: v, why: `${upto && n > 1 ? `The levels have ${Array.from({ length: n }, (_, k) => (k + 1) ** 2).join(" + ")} = ${clouds} clouds` : `Level ${n} has ${n * n} ${n === 1 ? "cloud" : "clouds"}`}, and each would hold ${beds}. That makes ${v}.` },
      wrong: [
        miss(2 * clouds, "wrong-shape", "That is our world, with two electrons in each cloud.", `2 × ${clouds} = ${2 * clouds}`),
        miss(beds * (upto ? (n * (n + 1)) / 2 : n), "counted-part", "You counted one cloud for each l. There are 2l + 1."),
        ...(beds > 1 ? [miss(clouds, "counted-part", `Those are the clouds. Each would hold ${beds} electrons.`)] : []),
        ...(upto && n > 1 ? [miss(beds * n * n, "counted-part", `That is level ${n} alone. The levels below it are full too.`, `${beds} × ${n * n} = ${beds * n * n}`)] : [miss(beds * (2 * n - 1), "counted-part", `Those are only the clouds with the largest l.`)]),
        miss(beds * clouds * 2, "wrong-shape", "You counted the two positions of the spin on top. They are replaced by the new ones."),
      ],
      solution: ["The clouds come from the pull of the proton and have nothing to do with the spin.", upto && n > 1 ? `Level k has k² clouds: ${Array.from({ length: n }, (_, k) => (k + 1) ** 2).join(" + ")} = ${clouds}.` : `Level ${n} has ${n}² = ${n * n} of them.`, `Exclusion allows one electron for each position of the spin, so ${beds} in each cloud: ${beds} × ${clouds} = ${v}.`],
      sense: beds === 1 ? "Then helium would have to put its second electron into level 2, and it would react like lithium." : `The first element with a full shell would be number ${beds}, and not helium.`,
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
  spot: "An atom has more than one electron, or a nucleus with more than one charge. You are asked how strongly an electron is held, or what the others take away from the pull.",
  teach: [
    "Stand in a crowd around a fire. The people between you and the fire keep the warmth off you. The ones behind you make no difference, and the ones beside you hardly any. With the pull of a nucleus it is the same, and by Gauss's law it can be made exact: a round cloud of electrons further in takes its whole charge off the pull, a cloud further out nothing.",
    "So first ask what is left of the charge. A bare nucleus with the charge Z holds a single electron in level n with 13.6 × Z²/n². For sodium, ten of the eleven charges are hidden by the ten inner electrons. That leaves 1, and in level 3 this would be 13.6 ÷ 9 = 1.5 eV.",
    "Measured are 5.1 eV. So the electron feels more than one charge, about 1.8 on average. It dives inside now and then, and there the nucleus is bare. You get this number by going backward: Z = n × √(5.1 ÷ 13.6).",
    "Electrons of the same shell stand beside each other. They hide little. That is why the hold gets tighter from lithium to neon, though the shell stays the same.",
  ],
  see: {
    demo: { plot: "takeone" },
    guess: "Step from lithium, number 3, to neon, number 10. All these atoms fill the same shell. Will the energy to take one electron away stay about the same, go down because they push each other, or go up? And by how much?",
    saw: "It goes up, from 5.4 to 21.6 eV, with small dips at boron and oxygen. Each step adds one charge to the nucleus, and the new electron beside the others hides little of it. At sodium it falls back to 5.1. There ten electrons are further in.",
  },
  plan: [
    "How many electrons are further in most of the time? Take them off the charge of the nucleus.",
    "Energy to remove an electron: 13.6 × Z²/n², with the charge Z that is left.",
    "Backward, from a measured energy: Z = n × √(energy ÷ 13.6).",
    "Compare with the truth: diving inside makes the hold stronger than the simple estimate.",
  ],
  say: {
    ask: "Sodium has eleven charges in its nucleus. Why does it give its last electron away so easily?",
    points: ["Ten electrons are further in and hide ten charges", "So most of the time the last one feels a single charge", "It is also in level 3, far out", "Now and then it dives in, so it is held a little more strongly than that"],
    model: "Because the last electron hardly gets to see those eleven charges. Ten electrons sit further in, and seen from outside they take away ten of the eleven. What is left is about the pull of one proton, and the electron is in the third level, far out. Now and then it dives through the inner cloud and is pulled harder, but that is not enough to change much. It takes only 5 eV to pull it off.",
  },
  step: "Test it on helium",
  before: { lesson: "gauss-law", what: "that a round cloud of charge pulls from its center on everything outside and not at all on what is inside" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const n = r.pick([1, 1, 2, 3, 4]);
      if (r.chance(0.4)) {
        const [atom, z, m, inner, real] = r.pick(ALONE), left = z - inner, v = (RY * left * left) / (m * m), all = `${inner + 1} electrons`, state = left === 1 ? `${capital(atom)} has ${all}.` : `${capital(an(atom))} atom has lost ${left === 2 ? "one electron" : `${left - 1} electrons`} and has ${all} left. Its nucleus has the charge ${z}.`;
        return either(r, "eV", `Which charge is left? Then use 13.6 ÷ n² with n = ${m}.`, {
          question: `${state} The last one is alone in level ${m}. Suppose the other ${inner} always hid exactly ${inner} of the ${z} charges of the nucleus. How much energy would it take to remove the last one?`,
          right: { value: v, why: `${z} − ${inner} = ${left} ${left === 1 ? "charge is left, as in hydrogen" : "charges are left"}. In level ${m} that is 13.6 ${left > 1 ? `× ${left * left} ` : ""}/ ${m * m} = ${num(v)} eV.` },
          wrong: [
            miss((RY * z * z) / (m * m), "full-charge", `You used all ${z} charges. ${inner} of them are hidden.`, `13.6 × ${z}² / ${m * m} = ${num((RY * z * z) / (m * m))}`),
            miss(RY * left * left, "counted-part", `That is for level 1. This electron is in level ${m}.`),
            miss((RY * left * left) / m, "evenly", "The energy goes with 1/n², not with 1/n.", `13.6 ${left > 1 ? `× ${left * left} ` : ""}/ ${m} = ${num((RY * left * left) / m)}`),
            ...(left > 1 ? [miss((RY * left) / (m * m), "evenly", "The charge that is left comes in with its square.", `13.6 × ${left} / ${m * m} = ${num((RY * left) / (m * m))}`)] : []),
          ],
          solution: [`Charge that is left: ${z} − ${inner} = ${left}.`, `So the electron is held with 13.6 ${left > 1 ? `× ${left}² ` : ""}÷ n² eV${left === 1 ? ", as in hydrogen" : ""}.`, `n = ${m}: 13.6 ${left > 1 ? `× ${left * left} ` : ""}/ ${m * m} = ${num(v)} eV.`],
          sense: `Measured are ${num(real)} eV. It is more, because the electron dives through the inner clouds now and then.`,
          proof: () => -RY * levelOf(m, 0, left),
        });
      }
      const [atom, z] = r.pick([["helium", 2], ["lithium", 3], ["beryllium", 4], ["boron", 5], ["carbon", 6], ["nitrogen", 7], ["oxygen", 8], ["fluorine", 9], ["neon", 10], ["magnesium", 12], ["silicon", 14], ["argon", 18], ["iron", 26]] as const), v = (RY * z * z) / (n * n);
      return either(r, "eV", "One electron alone with the nucleus. The charge comes in with its square.", {
        question: `All electrons but one have been torn from ${an(atom)} atom. The nucleus has the charge ${z}, and the last electron is in ${n === 1 ? "the lowest state" : `level ${n}`}. How much energy does it take to remove it too?`,
        right: { value: v, why: `13.6 × ${z}² ${n > 1 ? `/ ${n}² ` : ""}= ${num(v)} eV. Nobody is left who could hide anything.` },
        wrong: [
          miss((RY * z) / (n * n), "evenly", `The charge counts twice: it pulls ${times(z)} as hard, and the cloud is ${z} times smaller.`, `13.6 × ${z}${n > 1 ? ` / ${n * n}` : ""} = ${num((RY * z) / (n * n))}`),
          miss(RY / (n * n), "counted-part", "That is for hydrogen, with a single charge.", `13.6${n > 1 ? ` / ${n * n}` : ""}`),
          miss((RY * (z - 1) ** 2) / (n * n), "perfect-hiding", "You took one charge off. But there is no other electron here that could hide it.", `13.6 × ${z - 1}²${n > 1 ? ` / ${n * n}` : ""} = ${num((RY * (z - 1) ** 2) / (n * n))}`),
          ...(n > 1 ? [miss(RY * z * z, "counted-part", `That is for level 1. This electron is in level ${n}.`, `13.6 × ${z * z}`)] : []),
        ],
        solution: [`The pull is ${z} times that of a proton, so the cloud is ${z} times smaller.`, `Pull and size together make every energy ${z} × ${z} = ${z * z} times as large as in hydrogen.`, `${n > 1 ? `Level ${n} of hydrogen lies at 13.6 / ${n * n} = ${num(RY / (n * n))} eV. ` : ""}So ${z * z} × ${num(RY / (n * n))} = ${num(v)} eV.`],
        sense: z > 9 ? "Such ions exist in very hot gas, as in the outermost air of the Sun." : "That is far more than any atom needs for its first electron.",
        proof: () => -RY * levelOf(n, 0, z),
      });
    }
    if (level === 2) {
      if (r.chance(0.6)) {
        const [atom, z, m, letter, real] = r.pick(OUTER), v = m * Math.sqrt(real / RY), gone = r.chance(0.35);
        return either(r, "", "13.6 × Z²/n² is the measured energy. Solve for Z.", {
          question: `It takes ${num(real)} eV to remove the outermost electron of ${atom}. It is a ${m}${letter} electron, and the nucleus has the charge ${z}. ${gone ? "How many charges do the other electrons hide from it on average?" : "How large a charge does it feel on average, as if it were alone with it in level " + m + "?"}`,
          right: { value: gone ? z - v : v, why: `Z² = ${num(real)} × ${m * m} / 13.6 = ${num(v * v)}, so Z = ${num(v)}.${gone ? ` The nucleus has ${z}, so ${num(z - v)} are hidden.` : ""}` },
          wrong: gone ? [
            miss(z - 1, "perfect-hiding", `That would be so if all ${z - 1} others were always further in. The electron dives, and those of the same shell hide little.`, `${z} − 1 = ${z - 1}`),
            miss(v, "stopped-early", "That is the charge that it does feel. The question asks for the hidden part.", `${m} × √(${num(real)} / 13.6) = ${num(v)}`),
            miss(z - v / m, "counted-part", `You left out the level. An electron in level ${m} is held ${m * m} times more weakly by the same charge.`, `√(${num(real)} / 13.6) = ${num(v / m)}`),
          ] : [
            miss(1, "perfect-hiding", "That would be so if all others were always further in. Then it would be held more weakly than it is."),
            miss(z, "full-charge", `With all ${z} charges it would be held with ${num((RY * z * z) / (m * m))} eV.`),
            miss(v / m, "counted-part", `You left out the level. An electron in level ${m} is held ${m * m} times more weakly by the same charge.`, `√(${num(real)} / 13.6) = ${num(v / m)}`),
            miss(v * v, "evenly", "That is Z². The root is missing.", `${num(real)} × ${m * m} / 13.6 = ${num(v * v)}`),
          ],
          solution: [`An electron alone with the charge Z in level ${m} is held with 13.6 × Z²/${m * m} eV.`, `That must be ${num(real)}: Z² = ${num(real)} × ${m * m} / 13.6 = ${num(v * v)}.`, `Z = ${num(v)}.`, ...(gone ? [`Hidden are ${z} − ${num(v)} = ${num(z - v)} charges, and there are ${z - 1} other electrons.`] : [])],
          sense: letter === "s" && [3, 11, 19, 37, 55].includes(z) ? `More than 1, but far less than ${z}. The inner electrons hide most of the nucleus, and now and then this one dives through them.` : "Clearly more than 1. The partners in the same shell hide little of the nucleus.",
          proof: () => { const felt = solve((q) => q * q * -RY * levelOf(m) - real, 0.3, z); return gone ? z - felt : felt; },
        });
      }
      const [atom, z, first] = r.pick(PAIR), alone = RY * z * z, v = alone - first, total = r.chance(0.3);
      return either(r, "eV", "The last electron is alone and needs the full 13.6 × Z². What would two of them need without pushing?", {
        question: `${capital(an(atom))} atom has lost all but two of its electrons. The nucleus has the charge ${z}. It takes ${num(first, 4)} eV to remove one of the two. ${total ? "How much energy does it take to remove both, one after the other?" : "By how many eV does the pushing of the two make this easier than it would be if they did not feel each other?"}`,
        right: { value: total ? first + alone : v, why: `Alone, an electron is held with 13.6 × ${z}² = ${num(alone, 4)} eV. ${total ? `So the second one takes that much: ${num(first, 4)} + ${num(alone, 4)} = ${num(first + alone, 4)} eV.` : `The first one needs only ${num(first, 4)}, and that is ${num(v)} eV less.`}` },
        wrong: total ? [
          miss(2 * first, "counted-part", "When the first one has gone, nobody pushes the second or hides the nucleus from it. It is held more strongly.", `2 × ${num(first, 4)}`),
          miss(2 * alone, "full-charge", "The first one does not feel the whole nucleus. That is why it comes off more easily.", `2 × ${num(alone, 4)}`),
          miss(alone, "stopped-early", "That is the second one alone.", `13.6 × ${z * z} = ${num(alone, 4)}`),
        ] : [
          miss(Math.abs(RY * (z - 1) ** 2 - first), "perfect-hiding", "You let the partner hide one whole charge. It is just as far out, so it hides only a part.", `13.6 × ${z - 1}² = ${num(RY * (z - 1) ** 2, 4)}`, `The difference to ${num(first, 4)} is ${num(Math.abs(RY * (z - 1) ** 2 - first))}`),
          miss(alone, "stopped-early", "That is what an electron alone needs. The question asks for the difference.", `13.6 × ${z * z} = ${num(alone, 4)}`),
          miss(first - RY * z, "evenly", "The hold goes with the square of the charge.", `${num(first, 4)} − 13.6 × ${z} = ${num(first - RY * z)}`),
        ].filter((w) => (w.value as number) > 0),
        solution: [`An electron alone with the charge ${z} is held with 13.6 × ${z}² = ${num(alone, 4)} eV.`, total ? `The first of the two needs ${num(first, 4)} eV, for its partner pushes it and hides a part of the nucleus.` : `With its partner there, the first one needs only ${num(first, 4)} eV.`, total ? `The second is then alone and needs all ${num(alone, 4)} eV.` : "What is missing comes from the pushing of the two electrons.", total ? `Together ${num(first + alone, 4)} eV.` : `${num(alone, 4)} − ${num(first, 4)} = ${num(v)} eV.`],
        sense: total ? "For helium the two numbers are 24.6 and 54.4 eV, together 79." : "For helium it is 54.4 − 24.6 = 29.8 eV. With more charge the two sit closer together and push harder.",
        proof: () => { const lone = -RY * levelOf(1, 0, z); return total ? first + lone : 2 * lone - (first + lone); },
      });
    }
    // X-rays: a free place deep inside, in level 1 or in level 2.
    const deep = r.chance(0.6), [atom, z] = r.pick<readonly [string, number]>(deep ? HEAVY : HEAVIER), hid = deep ? 1 : 7.4, low = deep ? 1 : 2, drop = RY * (1 / low ** 2 - 1 / (low + 1) ** 2), felt = z - hid, energy = (drop * felt * felt) / 1000, which = r.int(0, 2), nm = LIGHT_EV / (energy * 1000), eV = num(energy * 1000, 5), squared = num(felt * felt, 5);
    const facts = `A fast electron has knocked ${deep ? "one of the two 1s electrons" : "an electron of level 2"} out of`, rule = deep ? "A 2p electron drops into the free place. It feels the nucleus, less the one electron that is still in 1s." : "An electron from level 3 drops into the free place. The electrons further in hide 7.4 charges of the nucleus from it, on average.", other = deep ? "One charge is hidden by the electron that is still in 1s." : "7.4 of them are hidden.";
    if (which < 2) return either(r, which ? "nm" : "keV", `First the charge that is left. Then it is the drop from ${low + 1} to ${low} in a stronger atom.`, {
      question: `${facts} ${an(atom)} atom, whose nucleus has the charge ${z}. ${rule} ${which ? "What is the wavelength of the light? (Light of 1 eV has 1240 nm.)" : "How much energy does the photon have, in keV? (1 keV is 1,000 eV.)"}`,
      right: { value: which ? nm : energy, why: `The charge that it feels is ${z} − ${num(hid)} = ${num(felt)}. In hydrogen the drop gives ${num(drop, 5)} eV, and here ${num(felt)}² times as much: ${num(energy, 4)} keV${which ? `, and 1240 / ${eV} = ${num(nm)} nm` : ""}.` },
      wrong: [
        miss(which ? nm * felt : energy / felt, "evenly", "The energy goes with the square of the charge.", `${num(drop, 5)} × ${num(felt)} = ${num(drop * felt)} eV`),
        miss(which ? nm * (felt / z) ** 2 : energy * (z / felt) ** 2, "full-charge", `You used all ${z} charges. ${other}`, `${num(drop, 5)} × ${z}²`),
        miss(which ? (nm * drop * low * low) / RY : (energy * RY) / (drop * low * low), "counted-part", `That is the whole depth of level ${low}. The electron comes from level ${low + 1} and not from outside.`, `13.6 × ${num(felt)}²${deep ? "" : " / 4"}`),
        deep ? miss(which ? nm * (felt / (z - 8)) ** 2 : energy * ((z - 8) / felt) ** 2, "perfect-hiding", "You let the seven other electrons of level 2 hide the nucleus as well. They are beside this one, not further in.", `${z} − 1 − 7 = ${z - 8}`) : miss(which ? nm * (felt / (z - 9)) ** 2 : energy * ((z - 9) / felt) ** 2, "perfect-hiding", "You let all nine electrons further in hide one charge each. They do not hide the nucleus completely.", `${z} − 9 = ${z - 9}`),
      ],
      solution: [deep ? `The free place is in 1s. Further in than the 2p electron there is mostly just the one 1s electron that is left. So the charge is ${z} − 1 = ${felt}.` : `Charge that is left: ${z} − 7.4 = ${num(felt)}.`, `In hydrogen the drop from ${low + 1} to ${low} gives 13.6 × (${deep ? "1 − ¼" : "¼ − 1/9"}) = ${num(drop, 5)} eV.`, `Here it is ${num(felt)}² = ${squared} times as much: ${eV} eV, or ${num(energy, 4)} keV.`, ...(which ? [`1240 / ${eV} = ${num(nm)} nm.`] : [])],
      sense: "These are X-rays. In 1913 Henry Moseley measured them for one element after the other, and the row of charges came out in order, one by one.",
      proof: () => { const e = RY * (levelOf(low + 1, low, felt) - levelOf(low, 0, felt)); return which ? LIGHT_EV / e : e / 1000; },
    });
    return either(r, "", `The photon has ${num(drop, 5)} eV times the square of the charge that is felt. Go backward.`, {
      question: `${facts} an unknown atom. ${rule} The photon has ${num(energy, 4)} keV. What is the charge of the nucleus, and so the number of the element?`,
      right: { value: z, why: `${eV} / ${num(drop, 5)} = ${squared}, and the root of that is ${num(felt)}. Add the ${num(hid)} that ${deep ? "is" : "are"} hidden, and the nucleus has ${z}. It is ${atom}.` },
      wrong: [
        miss(Math.sqrt((energy * 1000 * low * low) / RY) + hid, "counted-part", `You used the whole depth of level ${low}. The drop from level ${low + 1} gives only ${num(drop, 5)} eV in hydrogen.`, `√(${eV} / ${num(RY / (low * low))}) + ${num(hid)}`),
        miss(felt * felt, "stopped-early", "That is the square of the charge.", `${eV} / ${num(drop, 5)} = ${squared}`),
        miss(deep ? z - 1 : felt, "full-charge", `That is the charge that the electron feels. ${deep ? "One more is hidden." : "7.4 more are hidden."}`, `√${squared} = ${num(felt)}`),
        miss(Math.sqrt(energy * 1000) + hid, "counted-part", `You did not compare with hydrogen. Divide by ${num(drop, 5)} eV before you take the root.`, `√${eV} = ${num(Math.sqrt(energy * 1000))}`),
      ],
      solution: [`In hydrogen the drop from ${low + 1} to ${low} gives 13.6 × (${deep ? "1 − ¼" : "¼ − 1/9"}) = ${num(drop, 5)} eV.`, `Here it gives ${eV} eV, ${squared} times as much.`, `Energies go with the square of the charge. So the charge that is felt is √${squared} = ${num(felt)}.`, `Add what is hidden: ${num(felt)} + ${num(hid)} = ${z}, and that is ${atom}.`],
      sense: "So one can read the number of an element from a single line. In 1913 Henry Moseley put the whole table in order in this way.",
      proof: () => { let best = 0, off = Infinity; for (let q = 9; q < 100; q++) { const e = (RY * (levelOf(low + 1, low, q - hid) - levelOf(low, 0, q - hid))) / 1000; if (Math.abs(e - energy) < off) { off = Math.abs(e - energy); best = q; } } return best; },
    });
  },
};

const closeIn: Idea = {
  id: "close-in", name: "Who comes close to the nucleus",
  spot: "Clouds with different l are compared near the nucleus, or the cost of going around, l(l + 1)/r², comes in. Or you are asked why 2s lies below 2p, and 4s below 3d.",
  teach: [
    "Tie a ball to a string and let it circle. Pull the string in, and the ball goes faster and faster. It takes more and more work to bring it closer. Anything that goes around fights against coming near the center. For the electron this cost is l(l + 1)/r² in units of 13.6 eV. At half the distance it is four times as large.",
    "The pull offers 2/r, only twice as much at half the distance. So close in the cost always wins. For l = 1 the two are equal at r = 1, for l = 2 at r = 3. Closer than that the wave has nothing left for moving in, and it fades.",
    "How fast it fades can be said exactly: near the nucleus ψ goes as r^l. Go ten times closer in, and a p wave is ten times weaker, a d wave a hundred times. An s wave does not mind at all.",
    "In an atom with many electrons this decides who lies lower. An s electron dives through the inner clouds and feels the bare nucleus for a moment. A p electron does so less, a d electron hardly ever. So 2s lies below 2p, and 4s even gets below 3d.",
  ],
  see: {
    demo: { plot: "nearcore" },
    guess: "How much more often is a 3s electron inside the distance 1 than a 3d electron: twice, a hundred times, or more than a thousand times? Set the slider to 1 and read the three numbers.",
    saw: "Inside 1 unit you find the 3s electron with 0.987 percent, the 3p electron with 0.126 percent and the 3d electron with only 0.001 percent. That is over a thousand times less. A small l is a ticket to the nucleus.",
  },
  plan: [
    "Read off l. The letters s, p, d and f are 0, 1, 2 and 3.",
    "Cost of going around: l(l + 1)/r². Pull: 2/r. What is left for moving in and out is E + 2/r − l(l + 1)/r².",
    "Close to the nucleus use ψ ~ r^l, and for the chance in a shell r^(2l + 2).",
    "In a big atom: the smaller l, the more it feels of the bare nucleus, and the lower it lies.",
  ],
  say: {
    ask: "In hydrogen 2s and 2p lie equally high. Why is 2s lower in lithium?",
    points: ["In lithium two inner electrons hide the nucleus from anyone outside", "The 2s cloud reaches right to the nucleus, the 2p cloud is zero there", "Inside the inner cloud the pull is much stronger", "So the 2s electron is held more tightly on average"],
    model: "In lithium there is an inner cloud of two electrons. Outside of it both electrons feel about one charge. But 2s is not zero at the nucleus. Now and then it is found inside the inner cloud, and there it feels up to three charges. 2p goes around the nucleus, and that keeps it out. So on average 2s is pulled harder and lies lower. In hydrogen there is no inner cloud, so diving in brings nothing extra.",
  },
  step: "Down the second row",
  before: { lesson: "rotation", what: "that something that goes around needs work to be pulled closer in" },
  make: (r, level): Made | null => {
    const l = r.int(1, 3), cost = l * (l + 1), letter = LETTERS[l];
    if (level === 1) {
      const which = r.int(0, 2);
      if (which === 0) {
        const far = r.pick([0.1, 0.2, 0.25, 0.5, 1, 2, 2.5, 4, 5, 10]), eV = r.chance(0.5), v = (cost / (far * far)) * (eV ? RY : 1);
        return either(r, eV ? "eV" : "units", "The cost of going around is l(l + 1)/r² in units of 13.6 eV.", {
          question: `How much energy does going around cost ${letterWith(l, "electron")} at the distance r = ${num(far)}, in units of 0.053 nm? ${eV ? "Give it in eV." : "Give it in units of 13.6 eV."}`,
          right: { value: v, why: `l(l + 1)/r² = ${cost} / ${num(far * far)} = ${num(cost / (far * far))}${eV ? `, times 13.6 is ${num(v)} eV` : ""}.` },
          wrong: [
            miss((v * l) / (l + 1), "off-by-one", `You used l². The square of the whole turning is l(l + 1), not l².`, `${l * l} / ${num(far * far)}`),
            miss(v * far, "evenly", "The cost goes with 1/r², not with 1/r.", `${cost} / ${num(far)} = ${num(cost / far)}`),
            miss((2 / far) * (eV ? RY : 1), "wrong-shape", "That is the size of the electric energy at this distance.", `2 / ${num(far)} = ${num(2 / far)}`),
            ...(eV ? [miss(cost / (far * far), "stopped-early", "That is in units of 13.6 eV.")] : []),
          ],
          solution: [`${letter} means l = ${l}, so l(l + 1) = ${cost}.`, `At r = ${num(far)}: ${cost} / ${num(far)}² = ${num(cost / (far * far))} units.`, eV ? `One unit is 13.6 eV: ${num(v)} eV.` : "That is in units of 13.6 eV."],
          sense: far < 1 ? "Close in the cost is enormous. That is why this electron stays out." : "Far out it costs little.",
          // A planet with this angular momentum: h² = l(l + 1), energy of motion (h/r)² in these units.
          proof: () => { const h = Math.hypot(...Array.from({ length: cost }, () => 1)), speed = h / far; return speed * speed * (eV ? RY : 1); },
        });
      }
      if (which === 1) {
        const k = r.pick([2, 3, 4, 5, 10]), nearer = r.chance(0.7), L = r.int(0, 3), ell = nearer ? L || 1 : l, v = k ** ell;
        return either(r, "times", "Close to the nucleus ψ goes as r^l.", {
          question: `Very close to the nucleus, ${letterWith(ell, "wave")} is looked at in two places. The second is ${k} times ${nearer ? "closer to" : "farther from"} the nucleus than the first. How many times ${nearer ? "weaker" : "stronger"} is the wave ψ there?`,
          right: { value: v, why: `ψ goes as r${raised(ell)} close in, so by ${k}${raised(ell)} = ${num(v)}.` },
          wrong: [
            miss(k ** (ell + 1), "box-or-shell", "That is u, the wave times the distance. The question asks for ψ itself.", `${k}${raised(ell + 1)} = ${num(k ** (ell + 1))}`),
            miss(v * v, "amplitude-or-chance", "That is for the chance, the square of the wave.", `${num(v)}² = ${num(v * v)}`),
            miss(k * ell, "evenly", `You multiplied by l. l stands above, as a power.`, `${k} × ${ell} = ${k * ell}`),
          ],
          solution: [`The letter ${LETTERS[ell]} means l = ${ell}.`, "Very close in only the cost of going around counts, and it lets u begin as r^(l + 1), so ψ as r^l.", `${k} times the distance changes r${raised(ell)} by ${k}${raised(ell)} = ${num(v)}.`],
          sense: "For an s wave it would be 1: it is as strong close by as at the nucleus itself.",
          // Try powers until the bending of r^p matches the cost of going around.
          proof: () => k ** (solve((p) => p * (p - 1) - ell * (ell + 1), 0.9, 9) - 1),
        });
      }
      const v = cost / 2, nm = r.chance(0.5);
      return either(r, nm ? "nm" : "units", "Set l(l + 1)/r² equal to 2/r.", {
        question: `At which distance from a proton is the cost of going around, l(l + 1)/r², just as large as the pull, 2/r, for ${letterWith(l, "electron")}? ${nm ? "Give it in nanometers (one unit is 0.053 nm)." : "Give it in units of 0.053 nm."}`,
        right: { value: v * (nm ? BOHR : 1), why: `${cost}/r² = 2/r gives r = ${cost}/2 = ${v}${nm ? `, or ${num(v * BOHR)} nm` : ""}.` },
        wrong: [
          miss((l * l * (nm ? BOHR : 1)) / 2, "off-by-one", "You used l². The square of the whole turning is l(l + 1).", `${l * l}/2`),
          miss(cost * (nm ? BOHR : 1), "counted-part", "The 2 of the pull is missing.", `r = ${cost}`),
          miss(Math.sqrt(v) * (nm ? BOHR : 1), "evenly", "One r cancels: r² on one side and r on the other leave r, not r².", `√${num(v)}`),
          ...(nm ? [miss(v, "stopped-early", "That is in units of 0.053 nm.")] : []),
        ],
        solution: [`For l = ${l} the cost is ${cost}/r².`, `${cost}/r² = 2/r. Multiply by r²: ${cost} = 2r.`, `r = ${v} ${v === 1 ? "unit" : "units"}${nm ? `, or ${num(v * BOHR)} nm` : ""}. Closer in the cost wins.`],
        sense: "Farther out the pull wins, because it falls off more slowly.",
        proof: () => solve((x) => 2 / x - cost / (x * x), 0.05, 40) * (nm ? BOHR : 1),
      });
    }
    if (level === 2) {
      const which = r.int(0, 3);
      if (which === 0) {
        const [atom, low, high, core] = r.pick([["lithium", "2s", "2p", 2], ["sodium", "3s", "3p", 10], ["potassium", "4s", "3d", 18], ["rubidium", "5s", "4d", 36], ["potassium", "4s", "4p", 18], ["aluminum", "3p", "3d", 10], ["cesium", "6s", "5d", 54], ["calcium", "4s", "3d", 18]] as const);
        const dives = `The ${low} electron dives into the inner clouds more often, where the pull is stronger`;
        return {
          question: `In ${atom} the ${low} state lies lower than the ${high} state. What is the reason?`,
          right: says(dives, `The ${core} inner electrons hide the nucleus only from those who stay outside. The smaller l dives in more often.`),
          wrong: [
            { ...says(`The ${high} states have room for more electrons, so each is held more loosely`, `It is true that ${high} holds more. But empty places do not change the pull on this one electron. In hydrogen it is just as true, and there it does not lift ${high} above ${low}.`), mistake: "wrong-cause" },
            { ...says(`The ${low} electron stays closer in all the time, on a smaller path around the nucleus`, "There are no paths. On average it may even lie farther out. What counts is that a part of its cloud reaches deep inside."), mistake: "planet" },
            { ...says(`The inner electrons push the ${low} electron down, closer to the nucleus`, "They push it outward, away from the nucleus. What pulls it down is the nucleus, when it is less hidden."), mistake: "crowding" },
          ],
          solution: [`As long as they stay outside, the ${core} inner electrons hide ${core} charges of the nucleus from both alike.`, `Close to the nucleus a wave goes as r^l. So the one with the smaller l, ${low}, is found there more often.`, "In there the nucleus is hidden less, and the pull is much stronger.", `So on average ${low} is held more tightly, and it lies lower.`],
          sense: "In hydrogen there are no inner electrons, and there states of one level lie equally high.",
          proof: () => { const L = (t: string) => LETTERS.indexOf(t[1] as "s"), n = (t: string) => Number(t[0]); return within(n(low), L(low), 0.4) > within(n(high), L(high), 0.4) ? dives : ""; },
        };
      }
      const n = r.int(l + 1, l + 3), far = r.pick([0.5, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20]), E = -1 / (n * n), v = E + 2 / far - cost / (far * far);
      if (Math.abs(v) < 0.009) return null;
      return either(r, "units", "E + 2/r − l(l + 1)/r².", {
        question: `An electron of hydrogen is in the state ${name(n, l)}. How much energy is left for moving in and out at the distance r = ${num(far)}, in units of 13.6 eV? (Below zero means that the wave can only die away there.)`,
        right: { value: v, why: `−${over(n * n)} + 2/${num(far)} − ${cost}/${num(far * far)} = ${num(E, 4)} + ${num(2 / far, 4)} − ${num(cost / (far * far), 4)} = ${num(v)}.` },
        wrong: [
          miss(E + 2 / far, "counted-part", `You left out the cost of going around, ${cost}/r².`, `${num(E, 4)} + ${num(2 / far, 4)} = ${num(E + 2 / far, 4)}`),
          miss(2 / far - cost / (far * far), "counted-part", `You left out the energy of the level, −${over(n * n)}.`, `${num(2 / far, 4)} − ${num(cost / (far * far), 4)} = ${num(2 / far - cost / (far * far), 4)}`),
          miss(E + 2 / far - (l * l) / (far * far), "off-by-one", "You used l². The square of the whole turning is l(l + 1).", `${num(E, 4)} + ${num(2 / far, 4)} − ${num((l * l) / (far * far), 4)}`),
          miss(E + 2 / far + cost / (far * far), "upside-down", "Going around costs energy. It has to come off."),
        ],
        solution: [`${name(n, l)} means E = −1/${n * n} = ${num(E, 4)} and l(l + 1) = ${cost}.`, `The pull brings 2/r = ${num(2 / far, 4)}, and going around costs ${cost}/r² = ${num(cost / (far * far), 4)}.`, `Left are ${num(E, 4)} + ${num(2 / far, 4)} − ${num(cost / (far * far), 4)} = ${num(v)}.`],
        sense: v > 0 ? "Above zero: here the wave swings, and the electron is often found." : far < cost ? "Below zero, because going around costs too much so close in." : "Below zero, because it is too far out for this energy.",
        proof: () => -(RY / (n * n) - 1.44 / (far * 0.05292) + (cost * 0.0381) / (far * 0.05292) ** 2) / RY,
      });
    }
    const n = r.int(l + 1, l + 4), root = Math.sqrt(1 - cost / (n * n)), inner = r.chance(0.5), v = n * n * (inner ? 1 - root : 1 + root);
    if (r.chance(0.45)) return either(r, "units", "Set E + 2/r − l(l + 1)/r² to zero and multiply by r². That is a square equation.", {
      question: `For the ${name(n, l)} electron of hydrogen something is left for moving in and out only between two distances. ${inner ? "What is the smaller one?" : "What is the larger one?"} Give it in units of 0.053 nm. (E = −1/${n * n}, and going around costs ${cost}/r².)`,
      right: { value: v, why: `−1/${n * n} + 2/r − ${cost}/r² = 0 gives r² − ${2 * n * n} r + ${cost * n * n} = 0, so r = ${n * n} ± ${num(n * n * root)}.` },
      wrong: [
        miss(2 * n * n, "counted-part", "You left out the cost of going around. That is right only for an s electron.", `r = 2 × ${n * n}`),
        miss(n * n * (inner ? 1 + root : 1 - root), "wrong-shape", `That is the ${inner ? "outer" : "inner"} end.`),
        miss(n * n, "stopped-early", "That lies in the middle between the two. The root has to be taken off or added.", `${2 * n * n} / 2 = ${n * n}`),
        miss(cost / 2, "counted-part", "There the cost is as large as the pull. But the energy of the level is below zero, so some of the pull is needed for that.", `r = ${cost}/2`),
      ],
      solution: [`The motion in and out has −1/${n * n} + 2/r − ${cost}/r².`, `Set it to zero and multiply by −${n * n} r²: r² − ${2 * n * n} r + ${cost * n * n} = 0.`, `r = ${n * n} ± √(${n * n}² − ${cost * n * n}) = ${n * n} ± ${num(n * n * root)}.`, `The ${inner ? "smaller" : "larger"} one is ${num(v)}.`],
      sense: "A comet would swing between just these two distances. The wave reaches a little beyond both, and dies away there.",
      // In electronvolts and nanometers, with e² = 1.44 and ħ²/2m = 0.0381: where is nothing left?
      proof: () => { const left = (x: number) => 1.44 / (x * 0.05292) - RY / (n * n) - (cost * 0.0381) / (x * 0.05292) ** 2; return inner ? solve(left, 0.05, n * n) : solve(left, n * n, 3 * n * n); },
    });
    const R = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), [hi, lo] = r.pick([[[2, 0], [2, 1]], [[3, 0], [3, 1]], [[3, 1], [3, 2]], [[4, 0], [3, 2]], [[2, 1], [3, 2]]] as const), front: Record<string, [string, number]> = { "2 0": ["½", 0.5], "2 1": ["1/24", 1 / 24], "3 0": ["4/27", 4 / 27], "3 1": ["0.0146", 64 / 4374], "3 2": ["8.13 × 10⁻⁵", 16 / 196830], "4 0": ["1/16", 1 / 16] };
    const part = ([m, k]: readonly [number, number]) => (front[`${m} ${k}`][1] * R ** (2 * k + 3)) / (2 * k + 3), ratio = part(hi) / part(lo), show = ([m, k]: readonly [number, number]) => `${front[`${m} ${k}`][0]} × r${raised(2 * k + 2)}`;
    const gap = lo[1] - hi[1];
    return either(r, "times", "Close in the chance for each bit of distance goes as r^(2l + 2). Added up from 0 to R it is R^(2l + 3)/(2l + 3).", {
      question: `Very close to the nucleus of hydrogen the chance to find the electron, for each bit of distance, is ${show(hi)} for ${called(hi)} and ${show(lo)} for ${called(lo)}, with r in units of 0.053 nm. Take these as good up to r = ${num(R)}. How many times as often is the ${called(hi)} electron inside this distance as the ${called(lo)} electron?`,
      right: { value: ratio, why: `Added up to R the chances are ${num(part(hi))} and ${num(part(lo))}. The ratio is ${num(ratio)}.` },
      wrong: [
        miss((ratio * (2 * hi[1] + 3)) / (2 * lo[1] + 3), "counted-part", "You compared the two at the distance R only. All shells from the nucleus up to R belong to it.", `at r = ${num(R)}: ${num((ratio * (2 * hi[1] + 3)) / (2 * lo[1] + 3))}`),
        miss(ratio * R ** (2 * gap), "counted-part", "You compared only the numbers in front. The powers of r make a much greater difference.", `the two numbers in front`),
        miss(ratio * R ** gap, "amplitude-or-chance", `The waves differ by the factor r${gap > 1 ? raised(gap) : ""}. The chance goes with the square.`),
      ],
      solution: [`For ${called(hi)} add up r${raised(2 * hi[1] + 2)} from 0 to R: R${raised(2 * hi[1] + 3)}/${2 * hi[1] + 3}. For ${called(lo)}: R${raised(2 * lo[1] + 3)}/${2 * lo[1] + 3}.`, `${called(hi)}: ${num(part(hi))}. ${called(lo)}: ${num(part(lo))}.`, `The ratio is ${num(ratio)}.`],
      sense: "The closer in you look, the greater the ratio. In a big atom just this region decides which state lies lower.",
      proof: () => { const sum = ([m, k]: readonly [number, number]) => front[`${m} ${k}`][1] * area((x) => x ** (2 * k + 2), 0, R, 2000); return sum(hi) / sum(lo); },
    });
  },
};

/** What it takes to remove one electron after the other, in eV, up to the first great jump. Measured values. */
const ONE_BY_ONE = [["lithium", "second", [5.4, 75.6, 122]], ["beryllium", "second", [9.3, 18.2, 154, 218]], ["boron", "second", [8.3, 25.2, 37.9, 259]], ["carbon", "second", [11.3, 24.4, 47.9, 64.5, 392]], ["sodium", "third", [5.1, 47.3, 71.6]], ["magnesium", "third", [7.6, 15, 80.1, 109]], ["aluminum", "third", [6, 18.8, 28.4, 120]], ["silicon", "third", [8.2, 16.3, 33.5, 45.1, 167]]] as const;

const fillingUp: Idea = {
  id: "filling-up", name: "Fill the clouds, and the table appears", concept: true,
  spot: "Questions about why elements are alike, why the rows have their lengths, why an electron is easy or hard to take away, or how atoms bind.",
  teach: [
    "Fill a theater. The best seats go first, and each seat takes one person. When the front rows are taken, the next one has to sit farther back, though everybody would like to be in front. Electrons are such an audience. A cloud has two seats, one for each spin, and the lowest free one is taken next.",
    "Now look at who sits in the last row that has been begun. With 3 electrons it is one alone in 2s. With 11 it is one alone in 3s, with 19 one alone in 4s. The full rows in front are far below and take no part in anything. So lithium, sodium and potassium do the same things, and stand in one column.",
    "From left to right the nucleus gets one charge more each time, and the new electron beside the others hides little of it. So the hold gets tighter along a row, until the shell is full. The next electron must begin a new shell far outside, and it is loose again.",
    "The order has one trap. States with small l dive to the nucleus and lie lower. So 4s comes before 3d, and the rows get the lengths 2, 8, 8, 18, 18, 32 and 32.",
  ],
  see: {
    demo: { plot: "takeone" },
    guess: "Go to neon, number 10, and then one step on to sodium. Sodium has one charge more in its nucleus. Will it hold its last electron more strongly than neon or less? Then find the other places where this happens.",
    saw: "The energy falls from 21.6 to 5.1 eV. The last electron of sodium has to begin a new shell, and ten electrons stand between it and the nucleus. The same fall comes after helium and after argon. These are the ends of the rows.",
  },
  plan: [
    "Fill the electrons in: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, with 2, 6 and 10 places for s, p and d.",
    "Look at the last shell only. How many electrons are in it, and how many places are free?",
    "Compare the pull: the charge of the nucleus, less the full shells further in.",
    "For bonds: a cloud with a single electron can share it, and its direction gives the angle.",
  ],
  say: {
    ask: "Why does the table of elements have columns?",
    points: ["Electrons fill the clouds from the bottom, two in each", "When a shell is full, a new one begins farther out", "So the same outermost electrons come back again and again", "Atoms deal with each other by their outermost electrons"],
    model: "Because the outside of the atoms repeats itself. Electrons fill the lowest free clouds, two in each. When a shell is full, the next electron has to begin a new one. So after some elements there is again an atom with one loose s electron outside, then one with two, and so on. Other atoms meet only this outside. So the elements with the same outside behave alike, and we write them below each other.",
  },
  step: "How long are the rows?",
  before: { lesson: "identical-particles", what: "the exclusion principle: no two electrons in the same state" },
  make: fromCases({
    1: [
      (r) => {
        const [a, b, last, tell, more] = r.pick([["lithium", "potassium", "a single s electron outside full shells", "2s¹ and 4s¹", 16], ["fluorine", "chlorine", "one free place in the outermost shell", "2p⁵ and 3p⁵", 8], ["magnesium", "calcium", "two s electrons outside full shells", "3s² and 4s²", 8], ["oxygen", "sulfur", "two free places in the outermost shell", "2p⁴ and 3p⁴", 8], ["neon", "argon", "an outermost shell that is full", "2p⁶ and 3p⁶", 8], ["carbon", "silicon", "four electrons in the outermost shell", "2s² 2p² and 3s² 3p²", 8]] as const);
        return {
          question: `${capital(a)} and ${b} stand below each other in the table, and they behave alike. What is the reason?`,
          right: [`Both have ${last}`, `The outermost electrons are ${tell}. Other atoms meet only these.`],
          wrong: [["Their atoms weigh nearly the same, so they do the same things", `They do not. ${capital(b)} is much heavier. And weight plays hardly any part in what atoms do with each other.`, "whole-atom"], ["They have the same number of electrons, only in other places", `${capital(b)} has ${more} more. They fill the shells further in, and these take no part.`, "whole-atom"], ["Their nuclei have the same charge and pull on other atoms alike", `${capital(b)} has ${more} charges more in its nucleus. But the full shells further in hide the difference from the outside.`, "whole-atom"]],
          solution: ["Fill the electrons in from the bottom, two to a cloud.", `The last ones are ${tell}.`, `So both have ${last}.`, "What atoms do with each other is decided there, on the outside."],
          sense: "The whole table is built on this: one column, one kind of outside.",
          because: `Take away the full inner shells of ${b} in your mind, and what is left looks like the outside of ${a}, only one shell farther out.`,
        };
      },
      (r) => {
        const [atom, z] = r.pick([["iron", 26], ["silver", 47], ["tin", 50], ["lead", 82], ["uranium", 92], ["copper", 29]] as const);
        return {
          question: `The 1s cloud is the lowest of all. Why do the ${z} electrons of ${atom} not all fall into it?`,
          right: ["Each state can hold only one electron, and 1s has just two", "One for each direction of the spin. All others must take higher states."],
          wrong: [["They push each other out, since all electrons are negative", `They do push, but the pull of ${z} charges is stronger. The push alone would not keep them out.`, "crowding"], ["There is no room for so many of them so close to the nucleus", "An atom is mostly empty. It is the state that is taken, not the place.", "crowding"], ["They circle the nucleus too fast to fall into the lowest cloud", "They do not circle on paths. And in 1s nothing goes around at all.", "planet"]],
          solution: ["A state is fixed by n, l, m and the spin.", "For 1s there are just two: spin up and spin down.", "By the exclusion principle each of them can be taken once.", `So the other ${z - 2} electrons must go into higher states.`],
          sense: "Without this rule every atom would be a tiny ball, and there would be no chemistry.",
          because: "Photons do not obey this rule, and billions of them do share one state in a laser beam. So neither push nor room is what decides.",
        };
      },
      (r) => {
        const [atom, last, inner, full, z] = r.pick([["sodium", "3s", "2p", 10, 11], ["magnesium", "3s", "2p", 10, 12], ["potassium", "4s", "3p", 18, 19], ["calcium", "4s", "3p", 18, 20], ["lithium", "2s", "1s", 2, 3]] as const);
        return {
          question: `When ${atom} meets another atom that wants an electron, which one does it give away?`,
          right: [`One from ${last}, the outermost shell`, `It is farthest out, and ${full} electrons further in hide the nucleus from it.`],
          wrong: [[`None, for all ${z} charges of the nucleus hold every one of them fast`, `The last electron hardly feels these ${z} charges. The ${full} electrons further in hide most of them, and a few eV are enough to take it.`, "full-charge"], atom === "lithium" ? ["Any of the three, for all electrons are alike", "They are alike, that is true. But they sit in different states, and what counts is how strongly each one is held.", "wrong-cause"] : [`One from ${inner}, because there are so many of them there`, "It is true that there are more of them. What counts is how strongly each one is held, and a full shell further in is held tightly.", "wrong-cause"]],
          solution: ["The easiest one to take is the one that is held most weakly.", `The electrons in ${last} are farthest out, and the ${full} others further in hide most of the nucleus.`, `So it is an electron from ${last}.`],
          sense: "It takes only a few eV. An ordinary chemical reaction can pay that.",
          because: "Measure the energy for one electron after the other. The first ones cost a few eV, and as soon as a full shell has to be opened, the price goes up many times.",
        };
      },
      (r) => {
        const [atom, z, end, weight, other] = r.pick([["helium", 2, "1s", "light", "Hydrogen is lighter still"], ["neon", 10, "2p", "light", "Fluorine is as light"], ["argon", 18, "3p", "heavy", "Potassium is as heavy"], ["krypton", 36, "4p", "heavy", "Bromine is as heavy"]] as const);
        return {
          question: `${capital(atom)} hardly reacts with anything. Why?`,
          right: ["Its outermost shell is full, and it has no low place for another electron", `A full shell is held tightly. And with ${end} full, one more electron would have to begin a new shell far outside.`],
          wrong: [[`Its atoms are too ${weight} to take hold of others when they meet`, `Weight has nothing to do with it. ${other} and reacts with nearly everything.`, "whole-atom"], ["Its electrons do not feel the nucleus, because they hide it from each other", "Electrons of the same shell hide little. They feel the nucleus strongly, and that is why none of them leaves.", "perfect-hiding"], [`It has an even number of electrons, ${z}, so none of them is single`, "Oxygen has an even number too, 8, and yet it reacts with most things. What counts is whether the shell is full.", "wrong-cause"]],
          solution: [`Fill in the ${z} electrons. The last cloud to be filled is ${end}, and it is full.`, "To take one away costs much, for the partners in the same shell hide little of the nucleus.", "To add one is of no use, for it would have to go into a new shell, where nearly the whole charge is hidden.", "So the atom neither gives nor takes."],
          sense: "Such gases are used where nothing should happen, as in lamps and around hot metal that is being welded.",
          because: `Look at the staircase of the elements: ${atom} stands on a peak, and the next element after it is a metal that gives an electron away at once.`,
        };
      },
    ],
    2: [
      (r) => {
        const [a, b, begin, before, real] = r.pick([["boron", "beryllium", "2p", "2s", "8.3"], ["aluminum", "magnesium", "3p", "3s", "6"], ["gallium", "zinc", "4p", "4s and 3d", "6"]] as const);
        return {
          question: `${capital(a)} has one charge more in its nucleus than ${b}, its neighbor on the left. Yet its last electron is easier to take away. Why?`,
          right: [`${capital(before)} ${before.includes("and") ? "are" : "is"} full, and the last electron has to begin ${begin}, which lies higher`, "A p electron is kept away from the nucleus and feels less of it."],
          wrong: [["With more electrons the push grows, so each atom holds its last one more weakly than the one before", "Then the hold would go down all along the row. It goes up in most steps, for the nucleus gains a charge each time.", "crowding"], ["The other electrons hide the nucleus from it completely, all but a single charge", `Then it would be held with less than 4 eV. Measured are ${real} eV, for the electrons of the same shell hide only a part.`, "perfect-hiding"], [`${capital(a)} is heavier, and heavy atoms are looser`, "The next elements in the row are heavier still, and they hold on more tightly.", "whole-atom"]],
          solution: [`In ${b} the loosest electron sits in an s cloud, which reaches right to the nucleus.`, `Two fit in, and then it is full.${before.includes("and") ? " 3d is full as well." : ""}`, `The next electron must go into ${begin}. A p cloud is zero at the nucleus, so it dives less and lies higher.`, "That costs more than the extra charge brings. So it comes off more easily."],
          sense: `From there on the hold grows again, because the next electrons join ${begin} while the nucleus gains charge.`,
          because: "The same drop comes in the second, the third and the fourth row, each time just at the first element with an electron in a p state.",
        };
      },
      (r) => {
        const [a, b, cloud] = r.pick([["oxygen", "nitrogen", "2p"], ["sulfur", "phosphorus", "3p"], ["selenium", "arsenic", "4p"]] as const);
        return {
          question: `From ${b} to ${a} the energy to take an electron away falls a little, though the nucleus gains a charge. What is new in ${a}?`,
          right: [`Its fourth ${cloud} electron must share a cloud with a partner that pushes it`, `In ${b} the three ${cloud} electrons sit in three different clouds.`],
          wrong: [[`The ${cloud} states are full, and a new shell begins`, `They hold six electrons. In ${a} there are four.`, "off-by-one"], ["The new electron is hidden from the nucleus by all the others", "Electrons of the same shell hide little. If that were it, the hold would fall in every step.", "perfect-hiding"], [`${capital(a)} has no room left for one more electron in this shell`, "Room is not the point. The next element adds one more, and it holds on more tightly again.", "crowding"]],
          solution: [`There are three ${cloud} clouds, along x, y and z.`, `Three electrons take one each, and so they keep out of each other's way. That is ${b}.`, `In ${a} the fourth one has to join another in the same cloud.`, "The two push each other more than electrons in different clouds do. So one of them comes off a little more easily."],
          sense: "It is only a small dip. After it the energy goes on rising to the end of the row.",
          because: "The dip comes in the second, the third and the fourth row, each time just after the p clouds are half full. So it has to do with sharing a cloud, and not with the size or weight of the atom.",
        };
      },
      (r) => {
        const [from, to, n, clouds, wrong, level] = r.pick([["sodium", "argon", 8, "3s and 3p", 18, 3], ["potassium", "krypton", 18, "4s, 3d and 4p", 32, 4], ["rubidium", "xenon", 18, "5s, 4d and 5p", 50, 5], ["cesium", "radon", 32, "6s, 4f, 5d and 6p", 72, 6]] as const);
        return {
          question: `How many elements are there in the row from ${from} to ${to}, and why?`,
          right: [`${n}, because ${clouds} are filled in it`, "s has 2 places, p has 6, d has 10 and f has 14."],
          wrong: [[`${wrong}, because level ${level} has ${wrong} places`, `Level ${level} does have so many. But its states with large l are kept away from the nucleus and lie higher than the s state of the next level. So they are filled later.`, "wrong-cause"], [`${n === 8 ? 10 : n === 18 ? 8 : 18}, because ${n === 8 ? "each row is two longer than the one before" : n === 18 ? "every row after the first has 8" : "the rows stay at 18 from the fourth on"}`, "Count the places of the clouds that are filled. The numbers go 2, 8, 8, 18, 18, 32, 32.", "off-by-one"]],
          solution: ["A row begins when a new s state is started and ends when the p states of the same shell are full.", `Between ${from} and ${to} these are filled: ${clouds}.`, `Their places add up: ${{ 8: "2 + 6 = 8", 18: "2 + 10 + 6 = 18", 32: "2 + 14 + 10 + 6 = 32" }[n]}.`],
          sense: "Every number is made of 2, 6, 10 and 14, twice the odd numbers 1, 3, 5 and 7.",
          because: `The next atom after ${to} is again a soft metal with a single loose s electron, so just there a new row must begin.`,
        };
      },
      (r) => {
        const [names, cloud, outer, next, first] = r.pick([["Iron, cobalt and nickel", "3d", "4s", "4p", "gallium"], ["Manganese, iron and cobalt", "3d", "4s", "4p", "gallium"], ["The fourteen metals from lanthanum on", "4f", "6s", "6p", "thallium"]] as const);
        return {
          question: `${names} are very much alike, although each has one electron more than the one before. Where does this electron go?`,
          right: [`Into ${cloud}, inside the ${outer} cloud, so the outside stays the same`, "Other atoms meet only the outside, and it hardly changes."],
          wrong: [[`Into ${next}, for the p state comes right after ${outer} in the same shell`, `${next} lies higher than ${cloud}. It is filled only when ${cloud} is full, from ${first} on.`, "wrong-shape"], ["Into the outermost shell, but one more or less does not matter in so large an atom", "On the outside one electron matters very much. Sodium and magnesium differ by one there, and they are quite different.", "whole-atom"]],
          solution: [`After ${outer} has been filled, the ${cloud} states come next.`, `They have a large l and lie farther in than ${outer}.`, `So the new electrons fill up the inside, and outside there are still the ${outer} electrons.`, "That is what the other atoms see. So the elements behave alike."],
          sense: "It takes much patience to separate such elements in the laboratory.",
          because: "Where a new electron does go to the outside, as from sodium to magnesium, the element changes its character at once.",
        };
      },
      (r) => {
        const [metal, s, taker, free] = r.pick([["sodium", "3s", "chlorine", "3p"], ["potassium", "4s", "bromine", "4p"], ["lithium", "2s", "fluorine", "2p"], ["sodium", "3s", "fluorine", "2p"]] as const);
        return {
          question: `${capital(metal)} and ${taker} react with each other and make a salt. What happens to the electrons?`,
          right: [`The loose ${s} electron of ${metal} goes over to the free place in ${taker}`, `Then both have full shells outside, and the two charged atoms pull each other.`],
          wrong: [[`One of ${taker} goes over to ${metal}, because ${taker} has more to give in its shell`, `${capital(taker)} holds its electrons tightly. The partners in the shell hide little of the nucleus.`, "perfect-hiding"], ["All outer electrons spread evenly over both atoms", "They go where the state is lowest, and that is the free place that the nucleus pulls strongly.", "crowding"], ["The two nuclei join, and all electrons are shared", "Nuclei stay as they are in chemistry. Only the outermost electrons change their places.", "whole-atom"]],
          solution: [`${capital(metal)} has a single ${s} electron outside full shells. It is held with only a few eV.`, `${capital(taker)} lacks one electron in ${free}. A place is free there at which the nucleus pulls strongly.`, "So the electron goes over.", "Now one atom is plus and the other minus, and they pull each other. That is the salt."],
          sense: "Kitchen salt forms in just this way, out of sodium, a metal that burns on water, and chlorine, a poisonous gas.",
          because: "In water the salt comes apart into charged atoms, the metal with one plus charge and the other with one minus charge. So one electron has gone over.",
        };
      },
      (r) => {
        const [a, b, shell] = r.pick([["lithium", "fluorine", "second"], ["sodium", "chlorine", "third"], ["beryllium", "oxygen", "second"], ["magnesium", "sulfur", "third"]] as const);
        return {
          question: `${capital(a)} and ${b} both have their outermost electrons in the ${shell} shell. ${capital(b)} has more electrons. Which atom is larger?`,
          right: [capital(a), `The nucleus of ${b} has more charge, and electrons of the same shell hide little of it. So its whole shell is pulled in.`],
          wrong: [[capital(b), "More electrons need not mean more room. They sit in the same shell, and the nucleus pulls all of them harder.", "crowding"], ["Both are equally large, since the shell is the same", "The shell has the same number, but the pull on it is not the same.", "perfect-hiding"]],
          solution: [`Both fill the ${shell} shell, and the inner electrons are the same for both.`, `${capital(b)} has more charge in its nucleus.`, "The electrons that come along stand beside each other in the same shell and hide little of this charge.", `So each is pulled harder and the cloud shrinks. ${capital(a)} is larger.`],
          sense: "Along each row the atoms get smaller, and with the next row they start large again.",
          because: `It takes more energy to pull an electron from ${b} than from ${a}. What is held more tightly is closer in.`,
        };
      },
    ],
    3: [
      (r) => {
        const at = r.int(0, ONE_BY_ONE.length - 1), [atom, row, list] = ONE_BY_ONE[at], row_ = ONE_BY_ONE.filter((x) => x[1] === row), others = r.some(row_.filter((x) => x[0] !== atom), 3), count = (name_: string) => row_.findIndex((x) => x[0] === name_) + 1;
        return {
          question: `From an atom of the ${row} row, the one that begins with ${row === "second" ? "lithium" : "sodium"}, the electrons are taken away one after the other. It takes ${listed(list.map((x) => `${num(x)}`))} eV. Which atom is it?`,
          right: [capital(atom), `The great jump comes after ${many(count(atom), "electron")}. That many were in the outermost shell.`],
          wrong: others.map(([name_]) => [capital(name_), `${capital(name_)} has ${many(count(name_), "electron")} in its outermost shell, so the jump would come after ${count(name_) === 1 ? "the first one" : `${count(name_)}`}.`, Math.abs(count(name_) - count(atom)) === 1 ? "off-by-one" : "wrong-shape"]),
          solution: ["Each electron is harder to take than the one before, for fewer are left to hide the nucleus.", `But at one place the price leaps up. Here that is after ${count(atom) === 1 ? "the first electron" : `${count(atom)} electrons`}.`, "There the outermost shell is empty, and a full shell further in has to be opened.", `So the outermost shell had ${many(count(atom), "electron")}. In this row that is ${atom}.`],
          sense: "This was one of the ways in which people saw that electrons stand in shells.",
          because: `Take ${many(count(atom), "electron")} away, and what is left has as many electrons as ${row === "second" ? "helium" : "neon"}, one of the most unwilling atoms of all.`,
        };
      },
      (r) => {
        const [low, top, far, thing, water, angle, between] = r.pick([["selenium", "oxygen", "two shells", "hydrogen selenide, H₂Se", "water, H₂O, with 104.5°", "91°", "hydrogen sulfide, H₂S, it is 92°"], ["tellurium", "oxygen", "three shells", "hydrogen telluride, H₂Te", "water, H₂O, with 104.5°", "90°", "hydrogen sulfide, H₂S, it is 92°"], ["phosphorus", "nitrogen", "one shell", "phosphine, PH₃", "ammonia, NH₃, with 107°", "93.5°", "arsine, AsH₃, with a still larger atom, it is 92°"], ["arsenic", "nitrogen", "two shells", "arsine, AsH₃", "ammonia, NH₃, with 107°", "92°", "phosphine, PH₃, it is 93.5°"]] as const);
        return {
          question: `${capital(low)} stands in the same column as ${top}, and its outside is the same, only ${far} farther out. What angle do you expect between the bonds in ${thing}, compared with ${water}?`,
          right: ["Closer to 90°", "The hydrogens sit on clouds at right angles. The larger atom keeps them farther apart, so they push each other less."],
          wrong: [["The same angle, since the outside is the same", "The clouds are the same kind, that is right. But the hydrogens are farther apart here, and what widened the angle is weaker.", "wrong-cause"], ["A wider angle, since a heavier atom has more electrons that push", "The push that counts is the one between the hydrogens, and they are farther from each other.", "crowding"], [top === "nitrogen" ? "120°, all in one plane, so that the hydrogens are as far apart as possible" : "180°, so that the hydrogens are as far apart as possible", "Each bond sits at the end of its own cloud, and these clouds stand at right angles. The push only widens the angle a little.", "crowding"]],
          solution: ["Each hydrogen shares an electron from a p cloud of its own, and p clouds stand at right angles. That alone would give 90°.", "In the small atom the hydrogens come close to each other, and the push between them widens the angle. Some mixing with the s cloud helps.", "In a larger atom both are weaker.", `So the angle comes closer to 90°. Measured are ${angle}.`],
          sense: `In ${between}.`,
          because: `Go down the column step by step: the measured angles come closer to 90° each time and do not turn around.`,
        };
      },
      () => ({
        question: "Helium has two electrons in 1s, and beryllium has two in 2s outside. Beryllium is a metal that reacts, helium reacts with nothing. Why are they so different?",
        right: ["Right above 2s there is 2p, but level 1 has no p state", "So helium has a full shell, and its next free state is a whole level higher. Beryllium has free places only a little above its last two electrons."],
        wrong: [["Helium has only two electrons in all, and so small an atom has none to give away", "Hydrogen has only one, and it reacts with nearly everything. What counts is what is free next to the outermost electrons.", "whole-atom"], ["Helium is a gas, and gases do not react", "Oxygen and chlorine are gases as well, and they react with nearly everything.", "wrong-cause"], ["The electrons of helium hide the nucleus from each other completely", "They hide little of it, for they are equally far out. That is why it takes 24.6 eV to remove one.", "perfect-hiding"]],
        solution: ["Look at what comes after the two s electrons.", "In level 1 there is only 1s, for l must be smaller than n. So for helium the shell is full, and the next state is 2s, far above.", "In level 2 there is 2p as well, only a few eV above 2s. With a little energy one electron can go there, and then there are two single electrons for two bonds.", "So helium stands above neon in the table, and not above beryllium."],
        sense: "Counting the outermost electrons is not enough. One must also ask how many places the shell has.",
        because: "The energies say the same. It takes 24.6 eV to remove an electron from helium, more than from any other atom, and 9.3 eV from beryllium.",
      }),
      (r) => {
        const ask = r.pick(["the first three elements that react with nothing", "the first three elements with a full outermost shell"]);
        return {
          question: `Suppose the electron had no spin, so that each cloud held one electron instead of two. The clouds would fill in the same order: 1s, 2s, 2p, 3s, 3p, 4s and so on. Which numbers would ${ask} have?`,
          right: ["1, 5 and 9", "One place in 1s, then 1 + 3 = 4 more in 2s and 2p, then 4 more in 3s and 3p."],
          wrong: [["2, 10 and 18", "Those are helium, neon and argon in our world, with two electrons in each cloud.", "counted-part"], ["1, 5 and 14", "That would be so if 3d were filled together with 3s and 3p. But 4s comes before 3d.", "limits-of-l"], ["1, 2 and 6", "2s alone is no full shell, for 2p lies only a little higher.", "off-by-one"]],
          solution: ["Each s state has one cloud, each p state has three.", "First shell: 1s, so 1 element.", "Second shell: 2s and 2p, 1 + 3 = 4 more. That makes 5.", "Third shell: 3s and 3p, 4 more. That makes 9."],
          sense: "Each number is half of the one in our world, for each cloud holds half as many.",
          because: "Hydrogen would then be the first of them: its only electron would fill the first shell, and hydrogen would react with nothing.",
        };
      },
      () => ({
        question: "The rows have 2, 8, 8, 18, 18, 32 and 32 elements, and the last known one ends with number 118. In the next row g states, with l = 4, would come in for the first time. If the pattern goes on, which number ends that row?",
        right: ["168", "8s, 5g, 6f, 7d and 8p have 2 + 18 + 14 + 10 + 6 = 50 places, and 118 + 50 = 168."],
        wrong: [["150", "That adds another 32. But with the g states there are 18 places more.", "counted-part"], ["159", "You counted 9 places for the g states. Those are the clouds, and each holds two electrons.", "counted-part"], ["246", "That adds the 128 places of the whole level 8. But its states with a large l are filled much later.", "limits-of-l"]],
        solution: ["A state with l has 2l + 1 clouds and 2 × (2l + 1) places. For l = 4 that is 18.", "The row would fill 8s, 5g, 6f, 7d and 8p.", "Places: 2 + 18 + 14 + 10 + 6 = 50.", "118 + 50 = 168."],
        sense: "Nobody has made such elements. Nuclei with so much charge fall apart very quickly, and the electrons near them move so fast that the simple order may fail.",
        because: "The lengths of the rows are twice the squares 1, 4, 9 and 16, each after the first one used twice. The next square is 25, and twice that is 50.",
      }),
      () => ({
        question: "Suppose electrons were like photons, so that any number could share a state. The pull and the push between charges stay as they are. What would an atom with 50 electrons look like?",
        right: ["All 50 would sit in the lowest cloud, one tiny ball", "Nothing would send them into higher states, and the strong nucleus pulls the cloud in tightly."],
        wrong: [["Much like today, for the electrons push each other into shells", "The push makes the cloud a little wider. It makes no shells, for that needs states that are taken.", "crowding"], ["Larger than today, since 50 electrons need more room", "The nucleus pulls with 50 charges, and that is stronger than the push. The cloud would shrink.", "crowding"], ["The electrons would fall into the nucleus", "Not even then. Squeezing a wave costs energy of motion, and so there is a lowest state with a certain size.", "planet"]],
        solution: ["Every electron goes to the lowest state that is open to it. Without exclusion that is 1s for all of them.", "The nucleus has 50 charges, and the others hide only a part, for they are equally far out.", "So the cloud is many times smaller than in hydrogen, and each electron is held with well over a thousand eV.", "No loose electron on the outside, so no bonds and no columns."],
        sense: "Every heavier element would be smaller and harder than the last. There would be no soft metals, no water and nobody to ask.",
        because: "Helium atoms in the cold show what happens to things without this rule: a great many of them gather in the same lowest state.",
      }),
      (r) => {
        const [atom, thing, bonds] = r.pick([["Carbon", "methane, CH₄,", "four"], ["Silicon", "silane, SiH₄,", "four"], ["Carbon", "diamond", "four"]] as const);
        return {
          question: `${atom} has two s electrons and only two single p electrons on the outside. Yet in ${thing} it makes ${bonds} equal bonds, at 109.5° from each other. How does that come about?`,
          right: ["It lifts one s electron, and the s and the three p clouds mix into four equal ones", "They point to the corners of a tetrahedron. Four bonds pay for the lifting."],
          wrong: [["Two bonds go to the p clouds and two to the s electrons, and the push makes them equal", "A full s cloud has no single electron to share. And clouds of two kinds would not make four equal bonds.", "crowding"], ["Only the two p electrons make real bonds, and the other two neighbors are held loosely", "You counted the two single p electrons and stopped there. But all four bonds are measured to be equally strong, so the s electrons take part.", "counted-part"], ["The four neighbors run around it and are 109.5° apart on average", "The directions are fixed. In a diamond every atom stays at its place.", "planet"]],
          solution: ["With s² p² there are only two single electrons, and that would make two bonds.", "If one s electron goes up into the empty p cloud, there are four single electrons: one s and three p.", "Clouds can be mixed, like any base states. One s and three p give four clouds of the same shape, as far from each other as possible.", "That is a tetrahedron with 109.5°. Two bonds more bring in more energy than the lifting costs."],
          sense: "Four such corners at every atom, without end: that is a diamond.",
          because: "All four bonds are measured to be equally long and equally strong. Two bonds of one kind and two of another could not be so.",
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
      idea: "wave-that-stays", level: 1, options: [{ mistake: "any-energy", work: ["Only the good energies have a curve at all."] }, null, { mistake: "planet", work: ["Not enough energy to stay up, so down it goes."] }],
      solution: ["The rule for drawing gives a curve for every energy, for −10 eV too.", "Close in the curve swings. Far out it is a mixture of a dying part and a growing part.", "−10 eV lies between the levels −13.6 and −3.4. There some of the growing part is left, and it wins in the end.", "Such a wave says that the electron is almost surely endlessly far away. That is no electron in an atom."],
      sense: "It is like a string held at both ends. You may pluck it as you like, but it hums only certain tones.",
    },
    // An electron drops from level 3 to level 2. What is the wavelength of the light?
    "1lrfluc": {
      idea: "levels-and-light", level: 2,
      typed: [
        { value: 1.889, why: "That is the energy of the photon in eV. The wavelength is 1240 divided by it.", mistake: "stopped-early", work: ["13.6 × (1/4 − 1/9) = 1.889"] },
        { value: 2342, why: "You multiplied. More energy means a shorter wave, so divide 1240 by the energy.", mistake: "upside-down", work: ["1240 × 1.889 = 2,342"] },
        { value: 547, why: "You divided 13.6 by n. The levels go with n².", mistake: "evenly", work: ["13.6 / 2 − 13.6 / 3 = 2.267 eV", "1240 / 2.267 = 547"] },
        { value: 364.7, why: "That is level 2 alone. The electron does not come from zero, but from level 3.", mistake: "counted-part", work: ["1240 / 3.4 = 365"] },
        { value: 820.6, why: "That is level 3 alone. A jump needs both ends.", mistake: "counted-part", work: ["1240 / 1.511 = 821"] },
      ],
      solution: ["Level 2 lies 13.6 / 4 = 3.4 eV below zero, and level 3 lies 13.6 / 9 = 1.511 eV below zero.", "The photon carries off the difference: 3.4 − 1.511 = 1.889 eV.", "Energy times wavelength is 1240. So the wavelength is 1240 / 1.889 = 656 nm."],
      sense: "The eye sees from about 400 to 700 nm, and 656 is red. It is the color of hydrogen clouds in the sky.",
    },
    // Use the recipe for level 2. At which distance is u zero?
    "1no821b": {
      idea: "wave-that-stays", level: 2,
      typed: [
        { value: 0.5, why: "That is the size of a₂. The bracket 1 − r/2 is zero where r is 1 over it.", mistake: "upside-down", work: ["a₂ = −0.5"] },
        { value: 1, why: "You did not divide by k (k + 1), which is 1 × 2 = 2. So a₂ is −½, and not −1.", mistake: "counted-part", work: ["a₂ = 2 × (−½) = −1", "1 − r = 0"] },
        { value: 4, why: "You left out the 2 in front of the bracket. Or you gave n², the distance at which the 2p electron is found most often.", mistake: "counted-part", work: ["a₂ = (−½) / 2 = −¼", "1 − r/4 = 0"] },
        { value: 0.106, why: "That is in nanometers. The question asks for units of 0.053 nm.", mistake: "stopped-early", work: ["2 × 0.053 = 0.106"] },
      ],
      solution: ["The recipe with k = 1 and α = ½: a₂ = 1 × 2 × (½ × 1 − 1) / (1 × 2).", "The bracket is −½. So a₂ = 2 × (−½) / 2 = −½.", "With k = 2 the bracket is ½ × 2 − 1 = 0, and the list stops.", "u = e^(−r/2) × (r − ½ r²) = e^(−r/2) × r × (1 − r/2).", "The dying curve is never zero. So u is zero at r = 0 and where r/2 = 1, at r = 2."],
      sense: "One gap for level 2, as n − l − 1 = 2 − 0 − 1 says. You see it in the graph of the clouds.",
    },
    // What does an electron in the lowest state of hydrogen look like?
    "1sbfeu0": {
      idea: "cloud-distance", level: 1, options: [{ mistake: "planet" }, { mistake: "planet", work: ["The lowest energy means that nothing moves."] }, null],
      solution: ["The wave of the lowest state is e^(−r). It is largest at the nucleus and falls evenly in all directions.", "Nothing in it goes around, for l is 0. So it is no planet.", "And it is not at rest. A wave squeezed into so small a place is strongly bent, and that means energy of motion, 13.6 eV on average.", "It is a round cloud, thickest at the center."],
      sense: "Such a cloud looks the same from all sides, and it never changes. That is why atoms can last forever.",
    },
    // An electron has l = 2 and m = 1. Can you ever find it straight above the nucleus?
    "12tkyk4": {
      idea: "cloud-shape", level: 1, options: [{ mistake: "wrong-shape", work: ["A cloud is round, so all directions are alike."] }, null, { mistake: "wrong-shape", work: ["Two lobes, one above and one below"] }],
      solution: ["Turn everything about the vertical axis. A point straight above the nucleus stays where it is.", "So the amplitude there cannot change.", "But a state with m = 1 is multiplied by e^(i × angle) when you turn it. After half a turn that is −1.", "Only zero is equal to its own opposite. So the amplitude there is zero, and you never find it."],
      sense: "The same holds for every m that is not 0, whatever l is, and straight below as well.",
    },
    // l = 3 and m = 0: in which other direction is it never found?
    "1ulpxwp": {
      idea: "cloud-shape", level: 3,
      typed: [
        { value: 33.69, why: "2/3 is the square of ρ/z. Take the root before you look for the angle.", mistake: "stopped-early", work: ["tan θ = 0.667"] },
        { value: 50.77, why: "You took z/ρ for the tangent. The angle is counted from the axis, so ρ is on top.", mistake: "upside-down", work: ["tan θ = √1.5 = 1.225"] },
        { value: 54.74, why: "That is the gap for l = 2, where the bracket is z² − ½ρ².", mistake: "wrong-shape", work: ["tan θ = √2 = 1.414"] },
        { value: 45, why: "You let the gaps share out the angle evenly. They follow the shape.", mistake: "evenly" },
      ],
      solution: ["The shape is z³ − (3/2) z ρ² = z × (z² − (3/2) ρ²).", "It is zero on the level, where z = 0. The other gap is where the bracket is zero: z² = (3/2) ρ².", "So (ρ/z)² = 2/3, and ρ/z = √(2/3) = 0.816.", "ρ/z is the tangent of the angle from the axis, because ρ lies across the axis and z along it. The angle is 39.2°."],
      sense: "Three gaps for l = 3: 39.2°, 90° and 140.8°. The same angles belong to a hidden spin 3.",
    },
    // Which of these electrons cannot exist?
    "1q19s7s": {
      idea: "addresses", level: 1, options: [{ mistake: "limits-of-l", work: ["3 and s do not go together."] }, null, { mistake: "limits-of-l", work: ["4 and p do not go together."] }],
      solution: ["Turn the letters into numbers: s is l = 0, p is l = 1, d is l = 2.", "The list of powers begins at l + 1 and stops at n. So l can be at most n − 1.", "3s: l = 0, and up to 2 is allowed. 4p: l = 1, and up to 3 is allowed. Both exist.", "2d: l = 2, but only up to 1 is allowed. It cannot exist."],
      sense: "The first d state is 3d. That is why the table has its d metals only from the fourth row on.",
    },
    // The 3d cloud. At what distance is the electron found most often?
    "1byb7mf": {
      idea: "cloud-distance", level: 2,
      typed: [
        { value: 3, why: "You set the distance equal to the power. But the dying curve pulls down only with ⅓, so it takes three times as far.", mistake: "evenly", work: ["r = 3"] },
        { value: 6, why: "That is where ψ itself is largest, with the power 2. For a distance the room in the shell counts too, so take u.", mistake: "box-or-shell", work: ["2/r = ⅓"] },
        { value: 0.477, why: "That is in nanometers. The question asks for units of 0.053 nm.", mistake: "stopped-early", work: ["9 × 0.053 = 0.477"] },
        { value: 18, why: "That is where the energy of motion E + 2/r is used up. The electron is seldom so far out.", mistake: "wrong-shape", work: ["2/r = 1/9"] },
      ],
      solution: ["The list has only one power, r³. So u = r³ e^(−r/3).", "The electron is found most often where u² is largest, and there the slope of u is zero.", "The power brings 3/r and the dying curve −⅓: slope of u = (3/r − ⅓) × u.", "3/r = ⅓ gives r = 9 units, or 0.48 nm."],
      sense: "1 for 1s, 4 for 2p, 9 for 3d: always n² for the largest l.",
    },
    // How many different states does level 3 have, with spin counted?
    jmrsk2: {
      idea: "addresses", level: 1,
      typed: [
        { value: 9, why: "Those are the clouds. Each comes with spin up and with spin down.", mistake: "counted-part", work: ["1 + 3 + 5 = 9"] },
        { value: 6, why: "You counted one cloud for each l. There are 2l + 1.", mistake: "counted-part", work: ["3 × 2 = 6"] },
        { value: 10, why: "Those are the states with l = 2 alone. l = 0 and l = 1 belong to level 3 as well.", mistake: "counted-part", work: ["5 × 2 = 10"] },
        { value: 32, why: "You let l go up to 3. It stops at n − 1 = 2.", mistake: "limits-of-l", work: ["1 + 3 + 5 + 7 = 16", "16 × 2 = 32"] },
      ],
      solution: ["In level 3 l can be 0, 1 or 2.", "Each l has 2l + 1 clouds: 1 + 3 + 5 = 9.", "Each cloud comes with two spins: 9 × 2 = 18."],
      sense: "3 × 3 clouds, twice. For any level it is 2 n².",
    },
    // If the two electrons of helium did not feel each other. How much energy does their pushing contribute?
    hk6z9p: {
      idea: "hidden-charge", level: 2,
      typed: [
        { value: 79, why: "That is the true cost of taking both away. Compare it with what it would be without the pushing.", mistake: "stopped-early", work: ["24.6 + 54.4 = 79.0"] },
        { value: 108.8, why: "That is the cost without any pushing. The true cost has to be taken from it.", mistake: "stopped-early", work: ["2 × 54.4 = 108.8"] },
        { value: 24.6, why: "That is what the first electron needs. The pushing is what is missing to 54.4.", mistake: "stopped-early" },
        { value: 11, why: "You let each electron hide one whole charge from the other. They hide only a part.", mistake: "perfect-hiding", work: ["24.6 − 13.6 = 11.0"] },
      ],
      solution: ["Without pushing each electron would be held with 4 × 13.6 = 54.4 eV. Both together: 108.8 eV.", "In truth the first needs 24.6 eV, and then the second is alone and needs 54.4. Together 79.0 eV.", "The electrons are held less strongly by the difference: 108.8 − 79.0 = 29.8 eV.", "This is what their pushing brings."],
      sense: "It is a large part of the whole. So one cannot leave it out, and must work at least with an average.",
    },
    // Suppose the two inner electrons of lithium hid exactly two of the three charges.
    "1p9ks21": {
      idea: "hidden-charge", level: 1,
      typed: [
        { value: 30.6, why: "You used all three charges. Two of them are hidden.", mistake: "full-charge", work: ["13.6 × 9 / 4 = 30.6"] },
        { value: 13.6, why: "That is for level 1. This electron is in level 2.", mistake: "counted-part" },
        { value: 6.8, why: "The energy goes with 1/n², not with 1/n.", mistake: "evenly", work: ["13.6 / 2 = 6.8"] },
        { value: 5.4, why: "That is what is measured. The question asks for the simple estimate, with two charges always hidden.", mistake: "stopped-early" },
      ],
      solution: ["Three charges less two hidden ones leave one, as in hydrogen.", "The electron is in level 2, for 1s is full with two.", "Level 2 of hydrogen lies 13.6 / 2² = 13.6 / 4 = 3.4 eV below zero. So 3.4 eV would do."],
      sense: "Measured are 5.4 eV. The estimate has the right size, and what is missing tells that the electron dives inside now and then.",
    },
    // In hydrogen the 2s and the 2p state have the same energy. Why is 2s lower in lithium?
    bl6qam: {
      idea: "close-in", level: 2, options: [null, { mistake: "wrong-cause" }, { mistake: "wrong-cause" }],
      solution: ["In lithium two inner electrons hide two of the three charges from anyone who stays outside.", "The 2s cloud is not zero at the nucleus. The 2p cloud goes as r and is zero there.", "So the 2s electron is found inside the inner cloud more often, and there it feels nearly the whole nucleus.", "On average it is pulled harder, and it lies lower. In hydrogen there is no inner cloud, so diving in changes nothing."],
      sense: "The larger the atom, the more it matters. In potassium the diving even brings 4s below 3d.",
    },
    // Why are sodium and potassium so alike?
    cesj39: {
      idea: "filling-up", level: 1, options: [{ mistake: "whole-atom" }, { mistake: "whole-atom" }, null],
      solution: ["Sodium has 11 electrons: 1s² 2s² 2p⁶ 3s¹. Potassium has 19: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹.", "In both there is a single s electron outside full shells.", "The full shells hide nearly the whole nucleus from it, so it is held loosely, with 5.1 and 4.3 eV.", "Other atoms meet only this outside. So both do the same."],
      sense: "Lithium, rubidium and cesium stand in the same column, and all of them react with water.",
    },
    // What stops all of the electrons in gold from going into the lowest state?
    swujiy: {
      idea: "filling-up", level: 1, options: [{ mistake: "crowding" }, null, { mistake: "crowding" }],
      solution: ["The nucleus of gold pulls with 79 charges. That is much more than the electrons push each other.", "So the push alone would leave them all in one small cloud.", "What stops them is the exclusion principle: no two electrons can be in the same state.", "The lowest cloud has two states, one for each spin. The other 77 electrons must go up."],
      sense: "That is why a gold atom is about as large as a much lighter one, and why it has an outside with which it can bind.",
    },
  },
};
