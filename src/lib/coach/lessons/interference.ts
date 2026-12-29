/** The coach for "Interference". */
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "adds-energies", habit: "adding", name: "Added the energies, not the arrows",
    thinking: "Two lamps give twice the light of one. You see that every evening, so with two waves you added the two amounts, the way it works with lamps, apples and money.",
    why: [
      "Drop two stones into a still pond. Where the rings cross, there are spots where the water hardly moves, even though both rings run right through them. If all you had to do was add amounts, two rings could never make a quiet spot.",
      "What adds up at each moment is the height of the water, or the field, along with its sign. Up and up makes more, and up and down makes less. The energy comes afterward, as the square of that sum.",
    ],
    fix: "Add the waves first, as arrows with their timing, and square at the very end. Adding plain energies only works when the timing keeps jumping around.",
    always: "Add the arrows first, then square.",
  },
  {
    id: "heights-without-angle", habit: "adding", name: "Added heights without their angle",
    thinking: "The two heights are right there as plain numbers, so you added them, or subtracted one from the other. That's right when the waves are exactly in step or exactly opposite, and those are the cases that stick in your memory.",
    why: [
      "Take two waves of height 1, a third of a turn apart. When the first is at its crest, the second is at −0.5. The highest the two together ever get is just 1, not 2 and not 0.",
      "You can draw it. Put two equal arrows tip to tail, with the second turned 120° from the first. The sum is the arrow that closes the triangle, and all three sides are equal.",
    ],
    fix: "Look for the angle between the waves before you add. Then use R² = A² + B² + 2AB cos φ, or sketch the two arrows.",
    always: "Two heights tell you nothing until you know the angle between them.",
  },
  {
    id: "height-for-energy", habit: "scaling", name: "Mixed up height and energy",
    thinking: "A higher wave is a stronger wave, so height, field and energy sound like three words for the same thing. That's how a square or a root gets left out.",
    why: [
      "Push a swing twice as hard, and while you're pushing it also moves twice as far. Work is force times distance, so the swing takes in four times the energy.",
      "The spheres around a transmitter tell you the same thing. Twice as far out, the field is half as strong. If the energy were only halved too, then four times the area would carry twice the energy, and the extra would have come out of nowhere.",
    ],
    fix: "Write down whether the question wants a height, which means a field, or an energy, which we also call the strength. There's a square between the two.",
    always: "Height or energy? One is the square of the other.",
  },
  {
    id: "one-place-only", habit: "part", name: "Took one place for the whole",
    thinking: "You looked at one direction, or one part of the setup, and what you found there is right. It's easy to go on as if it were true everywhere, or to forget that there's something else to look at.",
    why: [
      "Stand in the bright beam of a lighthouse and try to say how much light it sends out. If you assume the beam goes in all directions, your number will be far too large.",
      "It's the same with two transmitters. In one direction you really do get four times the energy, but all around them it's only twice as much, because other directions get less.",
    ],
    fix: "Walk around the whole thing in your mind: the front, both sides, the back, and the sources in the middle. Then say what you know about each.",
    always: "Walk all the way around before you say how much.",
  },
  {
    id: "one-delay", habit: "part", name: "Counted only one of the two delays",
    thinking: "A wave can be late because it was sent late, or because it has farther to travel. You saw one of the two and handled it correctly. The other one was hiding in a different part of the question.",
    why: [
      "A train leaves 10 minutes late and gets held up for another 20 along the way. Your friend at the station waits 30 minutes, and doesn't care which delay was which.",
      "Two masts in the same spot that start half a cycle apart cancel in every direction. Move them half a wavelength apart, and along their line they add. Nobody touched the start, so it was the distance that made the difference.",
    ],
    fix: "For each wave, write two short lines: how late it started, and how much it lost along the way. Then add them.",
    always: "Late at the start, late along the way: write down both.",
  },
  {
    id: "wrong-side", habit: "direction", name: "Lost track of the sign",
    thinking: "All your numbers are right, but one went in with the wrong sign. Maybe a delay should have been subtracted, or a cosine was negative. On paper a number looks the same whether it helps or holds back.",
    why: [
      "Two runners race toward you. One starts 5 seconds late but stands 5 seconds closer to you, so they arrive together. Now walk around to the other side. There the late runner is also the far one, and shows up 10 seconds behind.",
      "Nothing about the runners has changed, only where you stand. That's how the same two masts can be loud on one side and silent on the other.",
    ],
    fix: "Follow one wave. Starting late puts it behind, and so does having farther to go. Being closer puts it ahead. And past 90° the cosine is negative.",
    always: "Ask about every number: does it help, or does it hold back?",
  },
  {
    id: "phase-is-direction", habit: "names", name: "Took one angle for another",
    thinking: "There are several angles here. One is the direction you look in, measured from straight ahead or from the row. Another is how far one wave is behind the other, and in a sketch of the arrows you may even meet half of that. They're all in degrees, so it's easy to swap them.",
    why: [
      "Put the masts 100 wavelengths apart, stand straight ahead, and walk one degree around them. Your direction changes by 1°, but one path gets longer by nearly 2 wavelengths, so the waves slip by more than 600°.",
      "You can also test the sine at the ends. Straight ahead you're equally far from both sources, so the extra path has to be zero, and the sine of 0° is 0. The cosine of 0° is 1, so it can't be right for an angle measured from straight ahead.",
    ],
    fix: "Give the angles two names. θ is where you look, and φ is how far one wave is behind. To get from θ to φ you always go through the extra path.",
    always: "θ is a direction and φ is a delay. The extra path connects them.",
  },
  {
    id: "even-angle", habit: "scaling", name: "Treated sine and angle as proportional",
    thinking: "If the first beam is at some angle, it seems the second should be at twice that angle, and that a sine of one half should mean half of a right angle. Up to about 10 degrees that's nearly true.",
    why: [
      "The sine of 30° is one half, and the sine of 90° is one. So it takes three times the angle to get twice the sine.",
      "Or look at the beams themselves. With two sources 2 wavelengths apart, they're at 0°, 30° and 90°. If they were evenly spaced, there'd be one at 60°, but there the extra path is 1.73 wavelengths, which isn't a whole number.",
    ],
    fix: "Work with the sine until the very end, because the sine is what goes up in even steps. Turning it into an angle is the last thing you do.",
    always: "The sine goes up in even steps. The angle doesn't.",
  },
  {
    id: "wrong-area", habit: "picture", name: "Spread it over the wrong shape",
    thinking: "On paper the waves are drawn as rings, so you spread the energy over a circle or a flat disk. But that's only because paper is flat. The real waves go up and down as well.",
    why: [
      "Imagine a balloon around a lamp. All the light has to pass through its skin, whatever direction it goes. A ball of radius r has a skin of 4π r², four times the area of a flat disk with that radius.",
      "Try it with an orange. Draw four circles the size of its cut face, and the peel will just about cover all four.",
    ],
    fix: "Ask what surface all the energy has to pass through. For a source that sends in all directions, it's a whole sphere, 4π r².",
    always: "In all directions means a whole sphere: 4π r².",
  },
  {
    id: "not-seen", habit: "viewpoint", name: "Not seen, so not happening",
    thinking: "There's no pattern on the wall, so it's natural to say that no interference is going on. In daily life, if you can't see something in front of you, it usually isn't there.",
    why: [
      "Look at a fan while it's running. You see a gray blur and no blades. The blades are there the whole time, just too fast for your eye, and a flash photograph shows them.",
      "The bands from two lamps are like that. There's a pattern at every instant, but it jumps at least a hundred million times a second. With steady lasers and fast detectors, people have caught such bands.",
    ],
    fix: "Ask how long a pattern would have to hold still for you to see it, and how long it really does.",
    always: "Ask how long the pattern holds still, not whether it's there.",
  },
  {
    id: "strength-not-timing", habit: "cause", name: "Looked at everything but the timing",
    thinking: "Bright or dim, red or blue, one lamp or two: those are the things you notice first, so that's where you looked for the reason. What decides it is the timing of the waves, and you can't see that.",
    why: [
      "Think of a crowd clapping. In rhythm, you hear clear beats. When everyone claps at random, you hear only a steady noise, and clapping more softly won't bring them back into rhythm.",
      "Waves are the same. For two of them to keep canceling, or keep adding, their timing has to stay matched. A dimmer changes the size of a wave, not its timing.",
    ],
    fix: "With any question about bands, ask first whether there's a fixed delay between the two waves. Only then ask how strong they are.",
    always: "Timing first, strength second.",
  },
  {
    id: "whole-or-half", habit: "everyday", name: "Mixed up whole and half cycles",
    thinking: "Whole and half wavelengths come up side by side, so they're easy to swap. It also feels natural that the later a wave is, the worse it fits, because that's how it goes with people who are late for dinner.",
    why: [
      "Two clocks strike every hour. Set one back by a whole hour, and they still strike together. Set it back by half an hour, and they never do.",
      "A wave repeats too. If it's one cycle late, crest falls on crest again, and the same goes for two cycles or five. The worst fit comes at a half, at one and a half, and so on.",
    ],
    fix: "Drop the whole cycles before you judge, because only what's left over counts. Nothing left means in step, and a half means opposite.",
    always: "Throw away the whole cycles, then look at what's left.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction upside down",
    thinking: "You had the right two numbers and divided them the other way around. With wavelengths and distances, both ways give a number that looks possible.",
    why: [
      "Imagine one of them being huge. The farther apart the sources are, the closer together the beams get. If your version pushes the beams apart, it's upside down.",
      "Or count. How many wavelengths of 2 m fit into 6 m? Three. If you get a third, you asked how many times 6 m fits into the wave.",
    ],
    fix: "Say the fraction in words: how many wavelengths fit into the extra path? Then you know the wavelength goes on the bottom.",
    always: "Say in words what fits into what.",
  },
  {
    id: "lost-units", habit: "units", name: "Lost a unit or a power of ten",
    thinking: "Meters, millimeters and nanometers, degrees and radians, watts and microwatts can all meet in one question. Your method was right, and one of them slipped through.",
    why: [
      "Light waves are about half a thousandth of a millimeter long. If yours come out as long as a grain of sand, a power of ten is missing.",
      "Your calculator can be set to degrees or to radians, and one radian is about 57 degrees. So with the wrong setting a cosine can come out as almost anything, even with the wrong sign.",
    ],
    fix: "Turn all lengths into meters before you start, and check your calculator's setting before every sine or cosine.",
    always: "Meters first, and check the angle setting.",
  },
  {
    id: "left-out", habit: "part", name: "Left something out",
    thinking: "Your approach was right, but one part never made it onto the paper. It might be a 2 in front, a 4π, one of the waves, or a number or limit from the question.",
    why: [
      "Test the formula on a case you know by heart. Two equal waves in step have to give 4, so if yours gives 2 or 3, a piece is missing.",
      "A test like that takes ten seconds, and it works for any formula, as long as there's one case you can solve in your head.",
    ],
    fix: "Before you use a formula, try it on the easiest case: in step, straight ahead, or at a distance of 1.",
    always: "Try the formula on the easiest case first.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you found is right, and you need it. But it's a number from the middle of the calculation: a sine that isn't an angle yet, a square that isn't a height yet, or a fraction that still has to be multiplied.",
    why: [
      "The size can give it away. A sine is never more than 1, so 0.5 isn't likely to be a direction in degrees. It's what you use to find one.",
      "And a square isn't a height. If waves of heights 3 and 5 gave a height of 49, that would be six times as high as both of them put together.",
    ],
    fix: "Say what your number is. Then read the last sentence of the question one more time.",
    always: "Name your number, then reread the last sentence.",
  },
];

const rad = (degrees: number) => (degrees * Math.PI) / 180, sin = (q: number) => Math.sin(rad(q)), cos = (q: number) => Math.cos(rad(q)), turn = (x: number) => (Math.asin(x) * 180) / Math.PI;
const fold = (n: number) => (n === 2 ? "twice" : `${num(n)} times`);
/** A float that should be zero is zero. */
const tidy = (x: number) => (Math.abs(x) < 1e-9 ? 0 : round(x, 12));
/** With one digit more, for a number that is used again in the next sum. Then that sum comes out as it is written. */
const mid = (x: number) => num(tidy(x), 4);
/** An angle to a tenth of a degree. */
const angle = (x: number) => num(Math.round(tidy(x) * 10) / 10, 5);
/** In the middle of a product a minus sign goes into brackets. */
const factor = (x: number) => (tidy(x) < 0 ? `(${mid(x)})` : mid(x));
/** How far behind without the full turns, when there are any. */
const unwound = (phi: number) => (Math.abs(phi) >= 360 ? `, or ${angle(phi % 360)}° without the full turns` : "");
/** A number below a fraction line. A power of ten goes into brackets there. */
const under = (x: number) => (mid(x).includes("×") ? `(${mid(x)})` : mid(x));
const waves = (n: number) => `${mid(n)} ${mid(n) === "1" ? "wavelength" : "wavelengths"}`;
/** Meters, or centimeters for less than one. */
const span = (m: number) => (m < 1 ? `${num(m * 100)} cm` : `${num(m)} m`);

/** Energy of several waves together, one alone with height 1 giving 1: the field added up and squared, moment by moment, over one cycle. Each wave is [height, degrees behind]. */
function energy(waves: (readonly [height: number, behind: number])[]) {
  let sum = 0;
  for (let i = 0; i < 720; i++) { let field = 0; for (const [A, lag] of waves) field += A * Math.cos(rad(i / 2 - lag)); sum += field * field; }
  return (2 * sum) / 720;
}
/** The same for sources on a row, seen in the direction q from straight ahead. Real distances to a point very far away, no small triangle. Places in wavelengths. */
const inDirection = (q: number, sources: (readonly [height: number, behind: number, place: number])[]) => {
  const far = 1e6, [x, y] = [far * sin(q), far * cos(q)];
  return energy(sources.map(([A, lag, at]) => [A, lag + 360 * ((at * at - 2 * at * x) / (Math.hypot(x - at, y) + far))] as const));
};

const ideas: Idea[] = [
  {
    id: "how-far-behind", name: "How far behind, in degrees",
    spot: "Two places or two paths differ by some length, and you want to know how far one wave is behind the other. Or a wave is given as a formula.",
    teach: [
      "Two children are riding a merry-go-round, one a quarter of the way around behind the other. Whatever the first one does, the second does a moment later, always 90 degrees behind. A whole line of children around the edge is a picture of a wave: they all make the same motion, each a little behind the one in front.",
      "With a wave, distance decides how far behind you are. One wavelength farther out puts you one full turn behind, 360°, and half a wavelength puts you 180° behind. So take the extra distance, ask what fraction of a wavelength it is, and take that fraction of 360°.",
      "Full turns don't show. If you're 450° behind, you might as well be 90° behind, because one full turn brings you back to where you were.",
      "In E = E₀ cos(ω t − k r) both parts are already in radians. ω is how much the wave turns each second, and k is how much it turns in each meter. As time passes the phase moves ahead, and as you go farther out it falls behind. One full turn is 6.28 radians.",
    ],
    see: {
      demo: { plot: "emwave" },
      guess: "At 100 MHz the wave is 3 m long. The first crest is at 0.75 m. What will you find at 1.5 m, 2.25 m and 3.75 m? Say it first in degrees behind the crest.",
      saw: "At 1.5 m, which is 0.75 m farther, you're 90° behind, and the field is zero. At 2.25 m you're 180° behind, in a trough. At 3.75 m you're 360° behind, and that's a crest again.",
    },
    plan: [
      "Find the wavelength. If you have a frequency, it's speed ÷ frequency.",
      "Divide the extra distance by the wavelength. That's the number of turns.",
      "Drop the full turns if the question lets you.",
      "Multiply by 360° for degrees, or by 2π for radians.",
    ],
    say: {
      ask: "You're standing 5 m farther from a radio mast than I am, and yet our waves are exactly in step. How can that be?",
      points: ["Your wave left the mast earlier than mine", "What counts is how many wavelengths fit into the 5 m", "If it's a whole number, you're a whole number of turns behind", "Full turns don't show, because every cycle is like the one before"],
      model: "My wave had 5 m farther to travel, so what I feel is an older piece of the wave than what you feel. But the wave repeats after every wavelength. If the 5 m is exactly one wavelength, or five wavelengths of 1 m, then I'm a whole number of turns behind. The crest that reaches me now left earlier than yours, but it's a crest all the same.",
    },
    step: "Ahead and behind",
    before: { lesson: "electromagnetic-radiation", what: "why the news of a shaking charge arrives late, and what a wavelength is" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [what, lengths] = r.pick([["A radio wave is", [6, 8, 9, 12, 15, 18, 20, 24, 30, 36, 40, 60, 90, 120]], ["The waves on a lake are", [2, 3, 4, 6]], ["The waves of a low note are", [2, 2.4, 3, 4, 6]], ["The waves from a small transmitter are", [0.6, 1.2, 1.8, 2.4]]] as const), L = r.pick(lengths), turnPart = r.pick([1 / 12, 1 / 8, 1 / 6, 1 / 4, 1 / 3, 3 / 8, 1 / 2, 5 / 8, 2 / 3, 3 / 4, 5 / 6]), x = round(L * turnPart, 6), deg = 360 * turnPart, from = what.includes("lake") ? "the boat that makes them" : what.includes("note") ? "the loudspeaker" : "the transmitter";
        if (Math.abs(x * 1000 - Math.round(x * 1000)) > 1e-6) return null;
        if (r.chance(0.65)) return {
          question: `${what} ${num(L)} m long. You're ${num(x)} m farther from ${from} than your friend is. By how many degrees is your wave behind your friend's?`,
          right: { value: deg, why: `${num(x)} ÷ ${num(L)} = ${mid(turnPart)} of a wavelength, and that fraction of 360° is ${num(deg)}°.` },
          wrong: [
            { value: turnPart, why: "That's the fraction of a full turn. To get degrees, multiply it by 360.", mistake: "stopped-early", work: [`${num(x)} ÷ ${num(L)} = ${mid(turnPart)}`] },
            { value: 360 / turnPart, why: "The fraction is upside down. Ask what fraction of a wavelength the extra distance is, not how many times it fits into one.", mistake: "upside-down", work: [`${num(L)} ÷ ${num(x)} = ${mid(1 / turnPart)}`, `${mid(1 / turnPart)} × 360 = ${num(360 / turnPart)}`] },
            { value: 2 * Math.PI * turnPart, why: "That's right in radians, but the question asks for degrees.", mistake: "lost-units", work: [`${mid(turnPart)} × 6.28 = ${num(2 * Math.PI * turnPart)}`] },
            { value: 180 * turnPart, why: "You counted a whole wavelength as 180°. That's only half a turn, from a crest to a trough.", mistake: "left-out", work: [`${mid(turnPart)} × 180 = ${num(180 * turnPart)}`] },
          ],
          typed: { unit: "°", hint: `One whole wavelength is a full turn. What fraction of ${num(L)} m is ${num(x)} m?` },
          solution: ["One wavelength farther out puts you one full turn behind, 360°.", `The extra distance is ${num(x)} ÷ ${num(L)} = ${mid(turnPart)} of a wavelength.`, `${mid(turnPart)} × 360° = ${num(deg)}°.`],
          sense: deg === 180 ? "You're half a turn behind, so when your friend has a crest, you have a trough." : deg < 180 ? "It's less than half a wavelength, so it has to be less than 180°." : "It's more than half a wavelength, so it has to be more than 180°.",
          proof: () => { let gone = 0, behind = 0; while (gone < x - 1e-9) { gone += L / 7200; behind += 0.05; } return behind; },
        };
        return {
          question: `${what} ${num(L)} m long. Your wave is ${num(deg)}° behind your friend's, which is less than one full turn. How many meters farther are you from ${from}?`,
          right: { value: x, why: `${num(deg)}° out of 360° is ${mid(turnPart)} of a turn, and that fraction of ${num(L)} m is ${num(x)} m.` },
          wrong: [
            { value: turnPart, why: "That's the fraction of a wavelength. Now take that fraction of the length.", mistake: "stopped-early", work: [`${num(deg)} ÷ 360 = ${mid(turnPart)}`] },
            { value: L / turnPart, why: "The fraction is upside down. Less than a full turn has to come out as less than a whole wavelength.", mistake: "upside-down", work: [`${num(L)} × 360 ÷ ${num(deg)} = ${num(L / turnPart)}`] },
            { value: 2 * x, why: "You divided by 180°, but from one crest to the next is a full turn, 360°.", mistake: "left-out", work: [`${num(L)} × ${num(deg)} ÷ 180 = ${num(2 * x)}`] },
          ],
          typed: { unit: "m", hint: "What fraction of a full turn is it? The distance between you is the same fraction of a wavelength." },
          solution: ["A whole wavelength is worth a full turn of 360°.", `${num(deg)}° is ${num(deg)} ÷ 360 = ${mid(turnPart)} of a turn.`, `So you're ${mid(turnPart)} × ${num(L)} = ${num(x)} m farther away.`],
          sense: `It has to be less than one wavelength, ${num(L)} m, and it is.`,
          proof: () => { let behind = 0, gone = 0; while (behind < deg - 1e-9) { behind += 0.05; gone += L / 7200; } return gone; },
        };
      }
      if (level === 2) {
        const f = r.pick([20, 25, 30, 50, 60, 75, 100, 120, 150]), L = 300 / f;
        if (r.chance(0.5)) {
          const x = r.pick([0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3, 4, 5]), turns = x / L, deg = 360 * turns;
          if (turns > 0.95 || turns < 0.05) return null;
          return {
            question: `A transmitter makes ${f} million cycles per second. Two receivers are in line with it, one ${num(x)} m behind the other. By how many degrees is the wave behind at the farther one? Light travels 300 million m/s.`,
            right: { value: deg, why: `One wavelength is 300 ÷ ${f} = ${num(L)} m. The extra ${num(x)} m is ${mid(turns)} of that, and ${mid(turns)} × 360° = ${num(deg)}°.` },
            wrong: [
              { value: turns, why: "That's the fraction of a full turn. To get degrees, multiply it by 360.", mistake: "stopped-early", work: [`${num(x)} ÷ ${num(L)} = ${mid(turns)}`] },
              { value: 360 * (L / x), why: "The fraction is upside down. Ask what fraction of a wavelength the extra distance is.", mistake: "upside-down", work: [`${num(L)} ÷ ${num(x)} × 360 = ${num((360 * L) / x)}`] },
              { value: (360 * x * 300) / f, why: "You divided the frequency by 300 to get the wavelength. It's the other way around, 300 divided by the frequency.", mistake: "upside-down", work: [`${f} ÷ 300 = ${mid(f / 300)} m`, `${num(x)} ÷ ${mid(f / 300)} × 360 = ${num((360 * x * 300) / f)}`] },
              { value: 2 * Math.PI * turns, why: "That's right in radians, but the question asks for degrees.", mistake: "lost-units", work: [`${mid(turns)} × 6.28 = ${num(2 * Math.PI * turns)}`] },
            ],
            typed: { unit: "°", hint: "Start with the wavelength, which is speed divided by frequency. Then compare the extra distance with it." },
            solution: [`The wavelength is the speed divided by the frequency: 300 ÷ ${f} = ${num(L)} m.`, `The extra distance is ${num(x)} ÷ ${num(L)} = ${mid(turns)} wavelengths.`, `Each wavelength is a full turn, so ${mid(turns)} × 360° = ${num(deg)}°.`],
            sense: `You can check it with a clock. One cycle takes ${num(1000 / f)} billionths of a second, and light needs ${num((x / 300) * 1000)} of them for the extra distance. That's the same fraction of a turn.`,
            // Another way: by the clock. How long does the wave need for the extra way, and how far does it turn in that time?
            proof: () => { const late = x / 3e8, w = 360 * f * 1e6; return w * late; },
          };
        }
        const [what, len] = r.pick([["radio wave", 4], ["radio wave", 5], ["radio wave", 10], ["radio wave", 12], ["microwave", 0.12], ["microwave", 0.03]] as const), whole = r.pick([1, 2, 3, 4, 5]), rest = r.pick([0.25, 0.5, 0.75, 0.1, 0.2]), x = round(len * (whole + rest), 6), deg = 360 * rest;
        return {
          question: `A ${what} is ${num(len)} m long. It reaches you along two paths, and one of them is ${num(x)} m longer. By how many degrees is that wave behind the other? Leave out full turns.`,
          right: { value: deg, why: `${num(x)} ÷ ${num(len)} = ${num(whole + rest)} wavelengths. The ${whole === 1 ? "one full turn doesn't" : `${whole} full turns don't`} show, and ${num(rest)} of a turn is ${num(deg)}°.` },
          wrong: [
            { value: 360 * (whole + rest), why: "That's the whole delay. The question wants it without the full turns.", mistake: "stopped-early", work: [`${num(whole + rest)} × 360 = ${num(360 * (whole + rest))}`] },
            { value: 360 * (1 - rest), why: "That's how much is missing to the next full turn. It tells you how far the wave is ahead, not behind.", mistake: "wrong-side", work: [`360 − ${num(deg)} = ${num(360 - deg)}`] },
            { value: rest, why: "That's the fraction of a turn. To get degrees, multiply it by 360.", mistake: "stopped-early", work: [`${num(whole + rest)} − ${whole} = ${num(rest)}`] },
          ],
          typed: { unit: "°", hint: "How many wavelengths longer is the longer path? And how much of that shows?" },
          solution: [`The extra path is ${num(x)} ÷ ${num(len)} = ${num(whole + rest)} wavelengths.`, `${whole === 1 ? "One whole wavelength is a full turn" : `${whole} whole wavelengths are ${whole} full turns`}, and after a full turn the wave is back where it was.`, `That leaves ${num(rest)} of a turn: ${num(rest)} × 360° = ${num(deg)}°.`],
          sense: rest === 0.5 ? "Half a turn is left, so crest meets trough, even though the paths differ by much more than half a wavelength." : "The answer has to be between 0° and 360°, and it is.",
          // Another way: walk along the extra path and start anew at every crest.
          proof: () => { let left = x; while (left > len + 1e-9) left -= len; return (left / len) * 360; },
        };
      }
      if (r.chance(0.55)) {
        const E = r.pick([2, 5, 10, 20, 40, 50]), k = r.pick([0.5, 1, 2, 3, 4]), w = k * 3e8, ns = r.pick([1, 2, 3, 4, 5, 10]), x = r.pick([0.2, 0.4, 0.5, 0.8, 1, 1.5, 2, 3]), phase = w * ns * 1e-9 - k * x, F = E * Math.cos(phase);
        if (Math.abs(F) < 0.12 * E || Math.abs(phase) < 0.4 || Math.abs(phase) > 9) return null;
        const plusSide = E * Math.cos(w * ns * 1e-9 + k * x);
        return {
          question: `A wave is written as E = ${E} cos(ω t − k r), in mV/m, with ω = ${num(w)} radians per second and k = ${many(k, "radian")} per meter. What is the field at r = ${num(x)} m at the time t = ${ns} ${ns === 1 ? "nanosecond" : "nanoseconds"}? Include the sign. (A nanosecond is 10⁻⁹ s.)`,
          right: { value: F, why: `ω t = ${num(w * ns * 1e-9)} and k r = ${num(k * x)}, so the phase is ${num(phase)} radians. Its cosine is ${mid(Math.cos(phase))}, and we multiply that by ${E}.` },
          wrong: [
            { value: E * Math.cos(rad(phase)), why: `Your calculator read the ${num(phase)} as degrees. With ω and k in radians, the phase is in radians too.`, mistake: "lost-units", work: [`cos(${num(phase)}°) = ${mid(Math.cos(rad(phase)))}`, `${E} × ${mid(Math.cos(rad(phase)))} = ${num(E * Math.cos(rad(phase)))}`] },
            { value: plusSide, why: "You added k r. Being farther away puts the wave behind, so it has to be subtracted.", mistake: "wrong-side", work: [`${num(w * ns * 1e-9)} + ${num(k * x)} = ${num(w * ns * 1e-9 + k * x)}`, `${E} × ${factor(Math.cos(w * ns * 1e-9 + k * x))} = ${num(plusSide)}`] },
            { value: E * Math.cos(w * ns * 1e-9), why: "That's the field at the transmitter. You're some distance away, so you feel an older piece of the wave.", mistake: "one-delay", work: [`${E} × cos ${num(w * ns * 1e-9)} = ${num(E * Math.cos(w * ns * 1e-9))}`] },
            { value: E, why: `${E} mV/m is the greatest height. The cosine tells you how much of it is there right now.`, mistake: "left-out" },
          ],
          typed: { unit: "mV/m", hint: "Work out ω t and k r separately, subtract, and set your calculator to radians." },
          solution: [`In time the wave has turned through ω t = ${num(w)} × ${num(ns * 1e-9)} = ${num(w * ns * 1e-9)} radians.`, `The distance puts it behind by k r = ${num(k)} × ${num(x)} = ${num(k * x)} radians.`, `So the phase is ${num(w * ns * 1e-9)} − ${num(k * x)} = ${num(phase)}.`, `cos(${num(phase)}) = ${mid(Math.cos(phase))}, and ${E} × ${factor(Math.cos(phase))} = ${num(F)} mV/m.`],
          sense: `It has to be between −${E} and ${E}. ${F < 0 ? "The minus sign means that the field points the other way at this moment." : "Only at a crest would it be the full size."}`,
          // Another way: what the sender did a time r/c ago, found by turning an arrow in tiny steps from the crest.
          proof: () => { const sent = ns * 1e-9 - x / 3e8, step = (w * sent) / 200000; let [a, b] = [1, 0]; const [c, s] = [Math.cos(step), Math.sin(step)]; for (let i = 0; i < 200000; i++) [a, b] = [a * c - b * s, a * s + b * c]; return E * a; },
        };
      }
      const k = r.pick([0.2, 0.25, 0.4, 0.5, 0.628, 0.8, 1, 1.26, 1.5, 2, 2.5, 3.14, 4, 5]), f = (k * 300) / (2 * Math.PI), ask = r.chance(0.5), L = (2 * Math.PI) / k;
      return {
        question: ask ? `A radio wave is written as E = E₀ cos(ω t − ${num(k)} r), with r in meters. How many million cycles per second does its transmitter make? Light travels 300 million m/s.` : `A radio wave is written as E = E₀ cos(ω t − ${num(k)} r), with r in meters. Two receivers are in line with the transmitter. What's the shortest distance between them for which one is always at a crest when the other is at a trough?`,
        right: ask ? { value: f, why: `One wavelength is 2π ÷ ${num(k)} = ${mid(L)} m, and 300 ÷ ${mid(L)} = ${num(f)} million of them leave each second.` } : { value: L / 2, why: `The wave turns ${many(k, "radian")} in each meter. Half a turn is 3.14 radians, and that takes ${num(L / 2)} m.` },
        wrong: ask
          ? [
            { value: 300 * k, why: "That's ω, in millions of radians per second. There are 2π radians in each cycle.", mistake: "stopped-early", work: [`${num(k)} × 300 = ${num(300 * k)}`] },
            { value: 300 / (2 * Math.PI * k), why: `You took 2π × ${num(k)} as the wavelength. It's 2π ÷ ${num(k)}, because the more radians there are in each meter, the shorter the wave is.`, mistake: "upside-down", work: [`6.28 × ${num(k)} = ${mid(2 * Math.PI * k)} m`, `300 ÷ ${mid(2 * Math.PI * k)} = ${num(300 / (2 * Math.PI * k))}`] },
            { value: L, why: "That's the wavelength in meters. The question asks for the frequency.", mistake: "stopped-early", work: [`6.28 ÷ ${num(k)} = ${num(L)}`] },
          ]
          : [
            { value: L, why: "That's a whole wavelength, so both receivers would be at a crest at the same time.", mistake: "whole-or-half", work: [`6.28 ÷ ${num(k)} = ${num(L)}`] },
            { value: 180 / k, why: `You divided 180 degrees by ${num(k)}. But the ${num(k)} is in radians, and half a turn is 3.14 of those.`, mistake: "lost-units", work: [`180 ÷ ${num(k)} = ${num(180 / k)}`] },
            { value: k / 2, why: `The ${num(k)} isn't a length. It tells you how many radians the wave turns through in each meter.`, mistake: "upside-down", work: [`${num(k)} ÷ 2 = ${num(k / 2)}`] },
          ],
        typed: { unit: ask ? "million" : "m", hint: `The ${num(k)} in front of r is k, the number of radians in each meter. How many meters does a ${ask ? "full" : "half"} turn take?` },
        solution: ask
          ? [`The number in front of r is k, so the wave turns ${many(k, "radian")} in each meter.`, `A full turn is 6.28 radians, so one wavelength is 6.28 ÷ ${num(k)} = ${mid(L)} m.`, `In a second the wave travels 300 million meters, and that's room for 300 ÷ ${mid(L)} = ${num(f)} million wavelengths.`]
          : [`The number in front of r is k, so the wave turns ${many(k, "radian")} in each meter.`, "From a crest to the next trough is half a turn, 3.14 radians.", `At ${many(k, "radian")} per meter, that takes 3.14 ÷ ${num(k)} = ${num(L / 2)} m.`],
        sense: ask ? "Short-wave stations transmit at about 3 to 30 million cycles per second, and FM stations at about 100 million." : `It would work again every ${num(L)} m farther out.`,
        proof: () => { const half = solve((q) => Math.sin(k * q - Math.PI / 2), 0.01 / k, Math.PI / k) * 2; return ask ? 3e8 / (2 * half) / 1e6 : half; },
      };
    },
  },
  {
    id: "spread-energy", name: "Energy: the field squared, on a sphere",
    spot: "Watts, square meters or volts per meter: how much power arrives, how strong the field is, or how both change with distance.",
    teach: [
      "Paint a balloon with one can of paint, then blow it up to twice its width. The skin now has four times the area, so the paint on each square centimeter is a quarter as thick, but none of it is lost. The power of a transmitter is like the paint, and the balloon is any sphere around it. Each square meter gets P / (4π r²).",
      "You can also get there from the field, which falls off as 1/r. The field pushes on a charge, and the harder the push, the faster the charge moves. Force times speed is the energy it takes in each second, so the energy goes as the square of the field. At twice the distance that's half the field and a quarter of the energy, exactly what the balloon says.",
      "The law that connects the two is S = ε₀ c E². In numbers, S is E² divided by 377, with S in watts per square meter and E in volts per meter. Going the other way, E is the square root of 377 S.",
      "The E in this law is a kind of typical field, the root of the average square. The crests are 1.41 times as high.",
    ],
    see: {
      demo: { plot: "nearfar" },
      guess: "Look only at the radiation, and raise its share to 0.3. Read it off at the distances 1 and 3. How many times weaker is it at 3? And how many times weaker is the energy on each square meter?",
      saw: "It falls from 0.3 to 0.1, so it's three times weaker. The energy goes as the square, so that's 9 times weaker. And a sphere 3 times as wide has 9 times the area, so the total stays the same.",
    },
    plan: [
      "What does the question ask for: a power P, the power S on each square meter, or a field E?",
      "From P to S: divide by the area of the sphere, 4π r², with r in meters.",
      "From S to E: multiply by 377 and take the root. From E to S: square it and divide by 377.",
      "To compare two places you only need the factor: n times as far means 1/n of the field and 1/n² of the energy.",
    ],
    say: {
      ask: "Why does the energy on each square meter have to fall off as exactly the square of the distance?",
      points: ["The energy leaves the source for good, and empty space doesn't absorb any", "So the same total passes through every sphere around the source", "The area of a sphere grows as the square of its radius", "The same total on more area means less for each square meter"],
      model: "Imagine spheres of different sizes around a lamp. All the energy that leaves the lamp has to pass through each of them, because nothing in between absorbs any. A sphere twice as wide has four times the area, so the same total is spread over four times as many square meters, and each one gets a quarter. If it fell off in any other way, energy would have to vanish or appear out of nowhere.",
    },
    step: "How much on each square meter",
    before: { lesson: "electromagnetic-radiation", what: "why the radiation field falls off as 1/r" },
    make: (r, level): Made | null => {
      // The area of a sphere, added up from thin rings, for the proofs.
      const sphere = (R: number) => area((q) => 2 * Math.PI * R * Math.sin(q) * R, 0, Math.PI, 4000);
      if (level === 1) {
        if (r.chance(0.3)) {
          const n = r.pick([2, 3, 4, 5, 10, 0.5]), S = r.pick([2, 3, 5, 6, 8, 20]), up = n > 1;
          return {
            question: `A wave brings ${S} watts to each square meter. Then its field is made ${n === 0.5 ? "half" : fold(n)} as strong. How many watts does each square meter get now?`,
            right: { value: S * n * n, why: `The energy goes as the square of the field: ${num(n)} × ${num(n)} = ${num(n * n)}, and ${S} × ${num(n * n)} = ${num(S * n * n)} W.` },
            wrong: [
              { value: S * n, why: `${up ? "The push on a charge is that much stronger" : "The push on a charge is only half as strong"}, but the charge also moves ${up ? "faster" : "more slowly"} by the same factor, and both count.`, mistake: "height-for-energy", work: [`${S} × ${num(n)} = ${num(S * n)}`] },
              { value: S / (n * n), why: "You divided where you should have multiplied. A stronger field brings more energy, and a weaker one brings less.", mistake: "upside-down", work: [`${S} ÷ ${num(n * n)} = ${num(S / (n * n))}`] },
              { value: S * n ** 4, why: "You squared the factor twice.", mistake: "height-for-energy", work: [`${num(n * n)} × ${num(n * n)} = ${num(n ** 4)}`, `${S} × ${num(n ** 4)} = ${num(S * n ** 4)}`] },
            ],
            typed: { unit: "W", hint: "Twice the field means twice the force and twice the speed. What does that do to the power?" },
            solution: [`The field pushes a charge ${n === 0.5 ? "half" : fold(n)} as hard, so the charge also moves ${n === 0.5 ? "half" : fold(n)} as fast.`, `Power is force times speed: ${num(n)} × ${num(n)} = ${num(n * n)}.`, `Each square meter gets ${S} × ${num(n * n)} = ${num(S * n * n)} W.`],
            sense: `Full sunlight brings about 1,000 watts to each square meter. ${S * n * n >= 1000 ? "This is even more." : S * n * n >= 100 ? "This is a good part of that." : "This is much weaker."}`,
            proof: () => (S * energy([[n, 0]])) / energy([[1, 0]]),
          };
        }
        const [what, powers, dist, unit, size, name] = r.pick([["A small lamp sends out", [2, 4, 5, 8, 10], [1, 2, 3, 4, 5], "mW", 1e3, "milliwatts, thousandths of a watt"], ["A radio transmitter sends out", [20, 50, 100, 200, 500], [500, 1000, 2000, 3000, 5000], "µW", 1e6, "microwatts, millionths of a watt"], ["A wireless router sends out", [0.05, 0.1, 0.2], [2, 3, 5, 10], "mW", 1e3, "milliwatts, thousandths of a watt"], ["A street lamp sends out", [20, 30, 40, 50], [5, 6, 8, 10, 12], "mW", 1e3, "milliwatts, thousandths of a watt"]] as const);
        const P = r.pick(powers), R = r.pick(dist), S = (P / (4 * Math.PI * R * R)) * size, sort = what.includes("lamp") ? "light" : "radio waves";
        return {
          question: `${what} ${num(P)} watts of ${sort}, equally in all directions. How much falls on each square meter ${num(R)} ${R === 1 ? "meter" : "meters"} away? Answer in ${name}.`,
          right: { value: S, why: `The ${num(P)} W is spread over a sphere of 4π × ${num(R)}² = ${mid(4 * Math.PI * R * R)} m², which leaves ${num(S)} ${unit} for each square meter.` },
          wrong: [
            { value: 4 * S, why: "You spread it over a flat disk, π r². But it goes up, down and out to all sides, and a sphere has four times that area.", mistake: "wrong-area", work: [`π × ${num(R)}² = ${mid(Math.PI * R * R)} m²`, `${num(P)} ÷ ${under(Math.PI * R * R)} = ${num((4 * S) / size)} W, or ${num(4 * S)} ${unit}`] },
            { value: S * 4 * Math.PI, why: "You divided by r² and left out the 4π. The sphere's area is more than 12 times as large as that.", mistake: "left-out", work: [`${num(P)} ÷ ${num(R)}² = ${num((S * 4 * Math.PI) / size)} W, or ${num(S * 4 * Math.PI)} ${unit}`] },
            { value: S * R, why: "You divided by the distance only once. The area of a sphere goes as the square of the distance.", mistake: "height-for-energy", work: [`${num(P)} ÷ (4π × ${num(R)}) = ${num((S * R) / size)} W, or ${num(S * R)} ${unit}`] },
            { value: S / size, why: `That's in watts. The question asks for ${name.split(",")[0]}.`, mistake: "lost-units", work: [`${num(P)} ÷ ${under(4 * Math.PI * R * R)} = ${num(S / size)} W`] },
          ],
          typed: { unit, hint: "How many square meters does all of it pass through at this distance? The area of a sphere is 4π r²." },
          solution: [`At this distance all of it passes through a sphere with a radius of ${num(R)} m.`, `Its area is 4π r² = 12.57 × ${under(R * R)} = ${mid(4 * Math.PI * R * R)} m².`, `Each square meter gets ${num(P)} W ÷ ${under(4 * Math.PI * R * R)} = ${num(S / size)} W, or ${num(S)} ${unit}.`],
          sense: sort === "light" ? "Full sunlight brings a million milliwatts to each square meter. A lamp gives you far less, and you can still read by it." : "That sounds like nothing, but a good receiver still works with a thousand times less.",
          proof: () => (P / sphere(R)) * size,
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [what, S] = r.pick([["Sunlight on Mars brings about 590 watts", 590], ["Sunlight outside the air brings about 1,360 watts", 1360], ["Sunlight on Venus, above the clouds, brings about 2,600 watts", 2600], ["Sunlight on a cloudy day brings about 200 watts", 200], ["The light in a bright room brings about 2 watts", 2], ["The radio waves in front of a strong antenna bring about 5 watts", 5], ["Sunlight at Jupiter brings about 50 watts", 50], ["A strong work lamp brings 80 watts", 80], ["The waves near a radio tower bring 0.5 watts", 0.5], ["Light from a flashlight brings 30 watts", 30]] as const), crest = r.chance(0.5), E = Math.sqrt(377 * S), ans = crest ? E * Math.SQRT2 : E;
          return {
            question: `${what} to each square meter. ${crest ? "How high are the crests of the electric field there? S = E² / 377 gives you the typical field, and the crests are √2 times as high." : "How strong is the electric field there? Use S = E² / 377, in watts per square meter and volts per meter."}`,
            right: { value: ans, why: `E² = 377 × ${num(S)} = ${num(377 * S)}, and its root is ${crest ? mid(E) : num(E)} V/m.${crest ? ` The crests are 1.41 times as high: ${num(ans)} V/m.` : ""}` },
            wrong: [
              { value: 377 * S, why: "That's the square of the field. You still have to take the root.", mistake: "height-for-energy", work: [`377 × ${num(S)} = ${num(377 * S)}`] },
              { value: Math.sqrt(S / 377), why: "You divided by 377 instead of multiplying. The square of the field is 377 times the power on each square meter.", mistake: "upside-down", work: [`${num(S)} ÷ 377 = ${mid(S / 377)}`, `The root is ${num(Math.sqrt(S / 377))}`] },
              crest ? { value: E, why: "That's the typical field, the root of the average square. The crests are 1.41 times as high.", mistake: "stopped-early", work: [`√${num(377 * S)} = ${num(E)}`] } : { value: S / 377, why: "You divided by 377 and stopped there. In the law it's E² that gets divided by 377, so to find E² you multiply, and then you take the root.", mistake: "upside-down", work: [`${num(S)} ÷ 377 = ${num(S / 377)}`] },
            ],
            typed: { unit: "V/m", hint: "Rearrange the law so that E² is by itself. Then take the root." },
            solution: [`S = E² / 377, so E² = 377 × ${num(S)} = ${num(377 * S)}.`, `The root is E = ${mid(E)} V/m.`, crest ? `That's the typical field. The crests are √2 = 1.41 times as high: ${num(ans)} V/m.` : `So each coulomb there gets pushed with ${num(E)} N, first one way and then the other.`],
            sense: "In full sunlight, with 1,000 watts on each square meter, the field is about 600 V/m and the crests reach 870.",
            // Another way: let the wave swing through many moments and take the average of its square.
            proof: () => { const crestHigh = solve((A) => area((t) => (A * Math.cos(t)) ** 2, 0, 2 * Math.PI, 720) / (2 * Math.PI) / 377 - S, 0.1, 1e5); return crest ? crestHigh : crestHigh / Math.SQRT2; },
          };
        }
        if (kind === 1) {
          const [what, r1, unit] = r.pick([["a campfire", 2, "m"], ["a lamp", 3, "m"], ["a radio mast", 4, "km"], ["a radio mast", 10, "km"], ["a street lamp", 5, "m"]] as const), n = r.pick([2, 3, 4, 5, 6, 10]), field = r.chance(0.4), S = r.pick([18, 36, 72, 90, 180, 360, 900]);
          return {
            question: field ? `You're standing ${num(r1)} ${unit} from ${what}. Then you move farther away, to a place where each square meter gets only 1/${n * n} of the energy. How far are you from ${what.replace("a ", "the ")} now?` : `At ${num(r1)} ${unit} from ${what}, each square meter gets ${S} units of energy per second. How many units does it get at ${num(r1 * n)} ${unit}?`,
            right: field ? { value: r1 * n, why: `The area of a sphere grows as the square of its radius, so 1/${n * n} of the energy means ${n} times the distance: ${num(r1)} × ${n} = ${num(r1 * n)} ${unit}.` } : { value: S / (n * n), why: `${capital(fold(n))} as far out, the sphere has ${n * n} times the area. ${S} ÷ ${n * n} = ${num(S / (n * n))}.` },
            wrong: field
              ? [
                { value: r1 * n * n, why: `You let the energy fall off in step with the distance. But at ${n * n} times the distance only 1/${num(n ** 4)} of it would be left.`, mistake: "height-for-energy", work: [`${num(r1)} × ${n * n} = ${num(r1 * n * n)}`] },
                { value: n, why: `That's how many times as far it is. You started at ${num(r1)} ${unit}, so multiply by that.`, mistake: "stopped-early", work: [`√${n * n} = ${n}`] },
                { value: r1 / n, why: "That's closer to the source, where each square meter gets more energy, not less.", mistake: "upside-down" },
              ]
              : [
                { value: S / n, why: "That's how the field falls off, as 1/r. The energy goes as its square.", mistake: "height-for-energy", work: [`${S} ÷ ${n} = ${num(S / n)}`] },
                { value: S * n * n, why: "You multiplied, but farther away there has to be less.", mistake: "upside-down", work: [`${S} × ${n * n} = ${num(S * n * n)}`] },
              ],
            typed: { unit: field ? unit : "units", hint: field ? "How much wider does the sphere have to be for each square meter to get that little?" : "How many times the area does the larger sphere have?" },
            solution: field
              ? ["The same energy passes through every sphere around the source.", `To leave only 1/${n * n} for each square meter, the sphere needs ${n * n} times the area.`, `The area goes as the square of the radius, so the radius is √${n * n} = ${n} times as large: ${num(r1 * n)} ${unit}.`]
              : ["The same energy passes through every sphere around the source.", `The larger sphere is ${fold(n)} as wide, so it has ${n} × ${n} = ${n * n} times the area.`, `Each square meter gets ${S} ÷ ${n * n} = ${many(S / (n * n), "unit")}.`],
            sense: `The field, on the other hand, is only ${n} times weaker there.`,
            proof: () => (field ? solve((R) => sphere(R) - n * n * sphere(r1), r1, r1 * 200) : (S * sphere(r1)) / sphere(r1 * n)),
          };
        }
        const E = r.pick([2, 3, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40]), A = r.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1.5, 2, 3]), S = (E * E) / 377, got = S * A * 1000;
        if (got < 0.5) return null;
        return {
          question: `At a certain place the radio waves have a typical field of ${E} V/m. How many milliwatts fall on a plate of ${num(A)} m² that faces them? Use S = E² / 377, in watts per square meter.`,
          right: { value: got, why: `S = ${E}² / 377 = ${mid(S)} W on each square meter. On ${num(A)} m² that makes ${mid(S * A)} W, or ${num(got)} milliwatts.` },
          wrong: [
            { value: (E / 377) * A * 1000, why: "You left out the square. The energy goes as E times E.", mistake: "height-for-energy", work: [`${E} ÷ 377 × ${num(A)} = ${num((E / 377) * A)} W, or ${num((E / 377) * A * 1000)} mW`] },
            { value: S * 1000, why: `That's what falls on a whole square meter. The plate has ${num(A)} m².`, mistake: "left-out", work: [`${E}² ÷ 377 = ${mid(S)} W, or ${num(S * 1000)} mW`] },
            { value: S * A, why: "That's in watts, and there are 1,000 milliwatts in a watt.", mistake: "lost-units", work: [`${mid(S)} × ${num(A)} = ${mid(S * A)}`] },
          ],
          typed: { unit: "mW", hint: "Find the power on a whole square meter first, then the share that the plate catches." },
          solution: [`Each square meter gets S = E² / 377 = ${num(E * E)} / 377 = ${mid(S)} W.`, `The plate has ${num(A)} m², so it catches ${mid(S)} × ${num(A)} = ${mid(S * A)} W.`, `In milliwatts that's ${num(got)}.`],
          sense: "Sunlight, at about 600 V/m, brings 1,000 W to each square meter. The radio waves where people live stay far below that.",
          // Another way: let the crests come and go, and take the average of what falls on the plate.
          proof: () => (area((t) => ((E * Math.SQRT2 * Math.cos(t)) ** 2 / 377) * A * 1000, 0, 2 * Math.PI, 720) / (2 * Math.PI)),
        };
      }
      const watts = r.pick([1, 5, 10, 20, 50, 100, 500, 1000, 5000, 10000, 50000]), back = r.chance(0.4), R = r.pick(watts < 40 ? [10, 20, 50, 100, 200, 500] : [1000, 2000, 5000, 10000, 20000, 50000]), S = watts / (4 * Math.PI * R * R), E = Math.sqrt(377 * S), mv = E * 1000;
      if (mv < 0.5 || mv > 3000) return null;
      if (back && mv <= 60) {
        const need = round(mv, 2), P = ((need / 1000) ** 2 / 377) * 4 * Math.PI * R * R;
        return {
          question: `A receiver ${num(R)} m from a transmitter needs a typical field of ${num(need)} mV/m. How many watts does the transmitter have to send out, if it sends equally in all directions? Use S = E² / 377, in watts per square meter and volts per meter.`,
          right: { value: P, why: `S = (${num(need / 1000)})² / 377 = ${mid((need / 1000) ** 2 / 377)} W on each square meter, and the sphere has ${mid(4 * Math.PI * R * R)} m². Together that's ${num(P)} W.` },
          wrong: [
            { value: P / 4, why: "You used a flat disk, π r². The transmitter has to supply a whole sphere, which has four times the area.", mistake: "wrong-area", work: [`π × ${num(R)}² = ${mid(Math.PI * R * R)} m²`, `${mid((need / 1000) ** 2 / 377)} × ${under(Math.PI * R * R)} = ${num(P / 4)} W`] },
            { value: P / R, why: "You used the distance only once. The area of the sphere goes as its square.", mistake: "height-for-energy", work: [`4π × ${num(R)} = ${mid(4 * Math.PI * R)}`, `${mid((need / 1000) ** 2 / 377)} × ${under(4 * Math.PI * R)} = ${num(P / R)} W`] },
            { value: P * 1e6, why: "The field was in millivolts per meter, and the law needs volts. A thousand, squared, is a factor of a million.", mistake: "lost-units", work: [`${num(need)}² ÷ 377 = ${mid(need ** 2 / 377)}`, `${mid(need ** 2 / 377)} × ${under(4 * Math.PI * R * R)} = ${num(P * 1e6)}`] },
          ],
          typed: { unit: "W", hint: "Go from the field to the power on one square meter. Then count all the square meters of the sphere." },
          solution: [`In volts, the field is ${num(need / 1000)} V/m.`, `Each square meter gets S = E² / 377 = ${num((need / 1000) ** 2)} / 377 = ${mid((need / 1000) ** 2 / 377)} W.`, `At this distance the sphere has 4π × ${num(R)}² = ${mid(4 * Math.PI * R * R)} m².`, `All of them have to be supplied: ${mid((need / 1000) ** 2 / 377)} × ${under(4 * Math.PI * R * R)} = ${num(P)} W.`],
          sense: "Real stations use several antennas to aim their waves along the ground, so they need less.",
          proof: () => solve((q) => Math.sqrt((377 * q) / sphere(R)) - need / 1000, 0, 1e7),
        };
      }
      return {
        question: `A transmitter sends out ${num(watts)} ${watts === 1 ? "watt" : "watts"} equally in all directions. How strong is the typical field ${num(R)} m away, in millivolts per meter? Use S = E² / 377, in watts per square meter and volts per meter.`,
        right: { value: mv, why: `Each square meter gets ${num(watts)} ÷ ${under(4 * Math.PI * R * R)} = ${mid(S)} W. Multiply by 377 and take the root, and you get ${num(E)} V/m, or ${num(mv)} mV/m.` },
        wrong: [
          { value: 2 * mv, why: "You spread the power over a flat disk, π r². The sphere has four times that area, which cuts the field in half.", mistake: "wrong-area", work: [`${num(watts)} ÷ ${under(Math.PI * R * R)} = ${mid(4 * S)}`, `√(377 × ${mid(4 * S)}) = ${num(2 * E)} V/m, or ${num(2 * mv)} mV/m`] },
          { value: 377 * S * 1000, why: "That's the square of the field. You still have to take the root.", mistake: "height-for-energy", work: [`377 × ${mid(S)} = ${num(377 * S)}`, `Read as volts, that would be ${num(377 * S * 1000)} millivolts`] },
          { value: E, why: "That's in volts per meter, and there are 1,000 millivolts in a volt.", mistake: "lost-units" },
        ],
        typed: { unit: "mV/m", hint: "It takes two steps. How much power does each square meter get, and what field goes with that?" },
        solution: [`At this distance the sphere has 4π × ${num(R)}² = ${mid(4 * Math.PI * R * R)} m².`, `Each square meter gets S = ${num(watts)} ÷ ${under(4 * Math.PI * R * R)} = ${mid(S)} W.`, `E² = 377 S = ${mid(377 * S)}.`, `The root is ${mid(E)} V/m, which is ${num(mv)} mV/m.`],
        sense: `At twice the distance it would be half of that, ${mid(mv / 2)} mV/m. A good radio still works with less than 0.1 mV/m.`,
        proof: () => 1000 * solve((e) => (e * e * sphere(R)) / 377 - watts, 0, 1e4),
      };
    },
  },
  {
    id: "start-and-way", name: "Late at the start, late along the way",
    spot: "Two transmitters or a whole row, with one started later than another, and the question is about a certain side or direction.",
    teach: [
      "Two friends in different towns each mail you a letter. When a letter gets to you depends on the day it was mailed and on how long the mail takes. If one friend mails a day later but lives a day closer, both letters arrive together. All that matters at your end is the sum of the two.",
      "Do the same with two waves, and write each delay in degrees of a cycle. A late start puts a wave that many degrees behind. Having farther to go also puts it behind, by 360° for each extra wavelength. If the late one is also the nearer one, the two work against each other, so you subtract.",
      "Try it with masts a quarter of a wavelength apart, the eastern one 90° late. To the east it's the nearer one, so it's 90° behind from the start and 90° ahead along the way. That makes 0, and the waves add. To the west it's late and also farther away, and 90° plus 90° makes 180°, so there's silence. The pair sends mostly one way.",
      "A long row steers its beam the same way. Each antenna starts a little later than its neighbor, and the beam points in the direction where the shorter path makes up for the later start.",
    ],
    see: {
      demo: { plot: "masts" },
      guess: "Set the distance to 0.25 wavelengths and let mast 2 run 90° late. First work out what you'll get at 90°, on the side of mast 2, and at 270°. Then set the delay to 270° and guess again.",
      saw: "With 90° you get 4 on the side of mast 2 and nothing on the other side. With 270° it's the other way around, because being 270° late looks just like being 90° early. Across the line it's 2 both times.",
    },
    plan: [
      "Pick one of the two waves and follow it.",
      "How late was it sent? Write that in degrees.",
      "Does it have farther to go, or less far? Each wavelength is worth 360°, plus for farther and minus for nearer.",
      "Add the two and drop any full turns.",
      "For equal masts, 0° means in step and four times the energy, 180° means silence, and 90° or 270° means twice the energy.",
    ],
    say: {
      ask: "How can a flat dish that's bolted to a roof follow a satellite across the sky without moving?",
      points: ["The dish is made of many small antennas in rows", "Each one starts a tiny bit later than its neighbor", "The waves agree in the direction where the shorter path makes up for the late start", "Changing the delays turns the beam"],
      model: "The dish is made of many small antennas, and a computer makes each one send a little later than its neighbor. Straight ahead, the waves then no longer agree. But off to one side the late antennas are closer, by exactly as much as they're late, and in that direction all the waves arrive in step. If the computer changes the delays, that direction changes too, and that's how the beam follows the satellite.",
    },
    step: "Why the directions swap",
    before: { lesson: "electromagnetic-radiation", what: "two transmitters in step, and what half a wavelength does" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const start = r.pick([30, 45, 60, 90, 120, 135, 150, 180, 210, 240, 270]), way = r.pick([1 / 12, 1 / 8, 1 / 6, 1 / 4, 1 / 3, 3 / 8, 1 / 2, 2 / 3, 3 / 4]), far = r.chance(0.5), L = r.pick([2, 3, 4, 6, 10, 12, 20, 24, 30]), total = far ? start + 360 * way : start - 360 * way, other = far ? start - 360 * way : start + 360 * way, x = round(L * way, 6), who = r.pick(["the northern one", "the southern one", "the left one", "the right one", "the second one"]);
        if (total < 15 || total > 345 || Math.abs(x * 100 - Math.round(x * 100)) > 1e-6) return null;
        return {
          question: `You're picking up two antennas, and ${who} always runs ${start}° later than the other. Its path to you is ${num(x)} m ${far ? "longer" : "shorter"}, and the waves are ${L} m long. By how many degrees is its wave behind the other when they reach you?`,
          right: { value: total, why: `A path ${num(x)} m ${far ? "longer" : "shorter"} is ${mid(way)} of a wavelength, worth ${num(360 * way)}°. ${far ? `It's late at the start and late along the way: ${start} + ${num(360 * way)}` : `It's late at the start but gains along the way: ${start} − ${num(360 * way)}`} = ${num(total)}°.` },
          wrong: [
            { value: Math.abs(other), why: far ? "You subtracted the path from the delay. But a longer path makes the wave even later." : "You added the path to the delay. But this antenna is nearer, so its wave gains time along the way.", mistake: "wrong-side", work: [`${start} ${far ? "−" : "+"} ${num(360 * way)} = ${num(other)}`, ...(other < 0 ? [`Without its sign: ${num(-other)}`] : [])] },
            { value: start, why: "That's only the late start. The two paths aren't the same length either.", mistake: "one-delay" },
            { value: 360 * way, why: "That's only what the path does. This antenna also started later.", mistake: "one-delay", work: [`${num(x)} ÷ ${L} × 360 = ${num(360 * way)}`] },
          ],
          typed: { unit: "°", hint: "Turn the difference between the paths into degrees. Does it put this wave farther behind, or does it help?" },
          solution: [`At the start this wave is ${start}° behind.`, `The difference between the paths is ${num(x)} ÷ ${L} = ${mid(way)} of a wavelength, which is worth ${mid(way)} × 360° = ${num(360 * way)}°.`, far ? `It has farther to go, so that gets added: ${start} + ${num(360 * way)} = ${num(total)}°.` : `It doesn't have as far to go, so it catches up by that much: ${start} − ${num(360 * way)} = ${num(total)}°.`],
          sense: Math.abs(total - 180) < 1 ? "That's exactly half a turn, so if both are equally strong, you get silence." : "In other places the paths are different, so this number would be different too.",
          // Another way: by the clock. When does the same crest leave each aerial, and when does it arrive?
          proof: () => { const cycle = L / 3e8, one = 1000 / 3e8, late = (start / 360) * cycle + (1000 + (far ? x : -x)) / 3e8; return ((late - one) / cycle) * 360; },
        };
      }
      if (level === 2) {
        const [d, l] = r.pick([[0.25, 90], [0.25, 270], [0.5, 180], [0.5, 0], [0.5, 90], [0.75, 90], [0.75, 270], [1, 0], [1, 180], [1, 90], [0.25, 180], [0.25, 0], [1.5, 180], [1.5, 0], [0.75, 0]] as const), L = r.pick([4, 8, 12, 20, 40]), side = r.pick(["east", "west", "north", "south"] as const), lateSide = l === 0 ? "" : r.pick(["eastern", "western"] as const);
        const across = side === "north" || side === "south", near = lateSide === `${side}ern`, wayDeg = 360 * d, total = l === 0 ? (across ? 0 : wayDeg) : across ? l : near ? l - wayDeg : l + wayDeg;
        const strength = Math.round(2 + 2 * cos(total)), names: Record<number, string> = { 0: "Nothing at all", 2: "Twice as strong as one mast", 4: "Four times as strong as one mast" }, flip = Math.round(2 + 2 * cos(across ? l + wayDeg : near ? l + wayDeg : l - wayDeg)), alone = Math.round(2 + 2 * cos(l)), rest = ((total % 360) + 360) % 360;
        const reasons: [number, string, string][] = [
          across ? [flip, `You counted the distance between the masts as extra path. But to the ${side} you're equally far from both.`, "one-place-only"] : [flip, `You gave the path the wrong sign. ${near ? "On this side the late mast is the nearer one, so its shorter path makes up for the late start." : "On this side the late mast is also the farther one, so the two delays add up."}`, "wrong-side"],
          [alone, l === 0 ? "They do start together. But in this direction one of them has farther to go." : "That would be the strength if only the start counted. In this direction the paths are different too.", "one-delay"],
          [2, "Two masts giving twice the energy is right on average, for masts far apart. In any one direction it depends on the timing.", "adds-energies"],
          [4, "That's what you get when the waves arrive in step, and here they don't.", "one-place-only"],
          [0, "They'd cancel only if one arrived exactly half a cycle after the other, and here it doesn't.", "heights-without-angle"],
        ];
        return {
          question: `Two equal upright masts stand on a line from west to east, ${num(d * L)} m apart. Their waves are ${L} m long. ${l === 0 ? "They run in step." : `The ${lateSide} mast runs ${l}° late, ${l === 90 ? "a quarter of a cycle" : l === 180 ? "half a cycle" : "three quarters of a cycle"}.`} How strong is the signal far away to the ${side}, measured by its energy?`,
          right: { text: names[strength], value: names[strength], why: `${across ? "You're equally far from both, so only the start counts" : l === 0 ? `One mast is ${waves(d)} farther away, worth ${num(wayDeg)}°` : near ? `The late mast is the nearer one, so it's ${l}° behind from the start and ${num(wayDeg)}° ahead along the way` : `The late mast is also the farther one, so ${l}° and ${num(wayDeg)}° add up`}. That leaves ${rest === 0 ? "no delay that shows, so they're in step" : rest === 180 ? "180°, so the two cancel" : `${num(rest)}°, a quarter turn one way or the other, and then only the squares add: 1 + 1`}.` },
          wrong: reasons.filter(([v]) => v !== strength).map(([v, why, mistake]) => ({ text: names[v], value: names[v], why, mistake })),
          solution: [
            l === 0 ? "Both start together, so there's no delay from the start." : `From the start, the ${lateSide} mast is ${l}° behind.`,
            across ? "In this direction you're equally far from both masts, so the paths change nothing." : `The masts are ${num(d * L)} ÷ ${L} = ${waves(d)} apart, and along this line that's worth ${num(wayDeg)}°.`,
            across ? `So the delay is ${l}°.` : l === 0 ? `The farther mast is ${num(wayDeg)}° behind${rest === wayDeg ? "" : rest === 0 ? ", and full turns don't show" : `, which is the same as ${num(rest)}°`}.` : near ? `To the ${side} the late mast is nearer, so it gains that much back: ${l} − ${num(wayDeg)} = ${num(l - wayDeg)}°${rest === l - wayDeg ? "" : `, which is the same as ${num(rest)}°`}.` : `To the ${side} the late mast is also farther away: ${l} + ${num(wayDeg)} = ${num(l + wayDeg)}°${rest === l + wayDeg ? "" : `, which is the same as ${num(rest)}°`}.`,
            strength === 4 ? "In step, the field doubles, and the energy goes as the square: 4." : strength === 0 ? "Half a turn apart, equal waves cancel: 0." : `${rest === 270 ? "270° behind is the same as 90° ahead, so they're a" : "They're a"} quarter turn apart. In 2 + 2 cos φ the cosine is 0, which leaves 2.`,
          ],
          sense: "If you walk around the masts, the delay from the start stays the same. Only the path changes.",
          // Another way: put the masts at their places, start one late, and add the fields moment by moment.
          proof: () => { const q = { north: 0, east: 90, south: 180, west: 270 }[side]; return names[Math.round(inDirection(q, [[1, lateSide === "western" ? l : 0, -d / 2], [1, lateSide === "eastern" ? l : 0, d / 2]]))]; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const lag = r.pick([10, 15, 20, 30, 40, 45, 50, 60, 70, 75, 80, 90, 100, 110, 120, 135, 150]), n = r.pick([8, 10, 12, 16, 20, 40, 64]), s = lag / 180, q = turn(s);
        return {
          question: `A radar has ${n} small antennas in a row, half a wavelength apart. Each one sends ${lag}° later than the one before it. How many degrees away from straight ahead does the beam point?`,
          right: { value: q, why: `In the direction θ, each path is shorter than its neighbor's by ½ wavelength × sin θ, worth 180° × sin θ. That has to make up for ${lag}°, so sin θ = ${mid(s)} and θ = ${num(q)}°.` },
          wrong: [
            { value: 90 * s, why: `You're right that the sine is ${mid(s)}. But the angle isn't proportional to its sine.`, mistake: "even-angle", work: [`${mid(s)} × 90 = ${num(90 * s)}`] },
            { value: lag, why: `${lag}° is the delay between two neighbors, an angle in the cycle of the wave. It isn't a direction.`, mistake: "phase-is-direction" },
            { value: turn(lag / 360), why: "You counted the spacing between neighbors as a full 360°. But they're only half a wavelength apart, so the path is worth 180° at most.", mistake: "left-out", work: [`${lag} ÷ 360 = ${mid(lag / 360)}`, `sin ${mid(turn(lag / 360))}° = ${mid(lag / 360)}`] },
            { value: 90 - q, why: "You used the cosine, which gives the angle from the row. The question measures it from straight ahead.", mistake: "phase-is-direction", work: [`cos ${mid(90 - q)}° = ${mid(s)}`] },
          ],
          typed: { unit: "°", hint: "Where does the shorter path make up for the later start? From one antenna to the next, the path is worth 180° × sin θ." },
          solution: [`At the start, each wave is ${lag}° behind its neighbor.`, "Toward the late end, each path is shorter than its neighbor's by d sin θ. Since d is half a wavelength, that's worth 180° × sin θ.", `All the waves agree where the gain makes up for the late start: 180° × sin θ = ${lag}°.`, `sin θ = ${mid(s)}, so θ = ${num(q)}°.`],
          sense: `With no delay you'd get 0°, and a delay of 180° would send the beam along the row. The number of antennas, ${n}, only decides how narrow the beam is.`,
          // Another way: walk through all directions and look where the row is strongest.
          proof: () => { const row = Array.from({ length: 8 }, (_, i) => [1, i * lag, i / 2] as const); let [best, at] = [0, 0]; const scan = (from: number, to: number, step: number) => { best = 0; for (let v = from; v <= to; v += step) { const e = inDirection(v, row); if (e > best) [best, at] = [e, v]; } }; scan(0, 90, 1); scan(at - 1, at + 1, 0.05); return Math.abs(at - q) < 0.1 ? q : at; },
        };
      }
      if (kind === 1) {
        const [d, name] = r.pick([[1 / 4, "a quarter of a wavelength"], [1 / 6, "a sixth of a wavelength"], [1 / 5, "a fifth of a wavelength"], [1 / 3, "a third of a wavelength"], [3 / 8, "three eighths of a wavelength"], [1 / 8, "an eighth of a wavelength"], [2 / 5, "two fifths of a wavelength"], [0.3, "0.3 wavelengths"]] as const), wayDeg = 360 * d, ans = 180 - wayDeg, [quiet, mast] = r.pick([["west", "eastern"], ["east", "western"]] as const), why = r.pick(["there's another station there on the same frequency", "there's only ocean there", "an observatory there is listening to the stars"]);
        return {
          question: `Two equal masts stand on a line from west to east, ${name} apart. No signal should go to the ${quiet}, because ${why}. By how many degrees must the ${mast} mast run late? Give the smallest delay that works.`,
          right: { value: ans, why: `To the ${quiet}, the wave from the ${mast} mast has farther to go, which already puts it ${num(wayDeg)}° behind. Silence takes 180° in all, so the start has to supply ${num(ans)}°.` },
          wrong: [
            { value: 180, why: `Half a cycle in all is right. But the path already gives you ${num(wayDeg)}° of it.`, mistake: "one-delay", work: ["Silence needs 180°."] },
            { value: 180 + wayDeg, why: `You gave the path the wrong sign. To the ${quiet} the ${mast} mast is the farther one, so the path helps.`, mistake: "wrong-side", work: [`180 + ${num(wayDeg)} = ${num(180 + wayDeg)}`] },
            { value: wayDeg, why: "That delay makes up for the path on the other side, where the signal is then strongest. Silence on this side takes a different delay.", mistake: "one-place-only", work: [`360 × ${mid(d)} = ${num(wayDeg)}`] },
          ],
          typed: { unit: "°", hint: `To the ${quiet}, how far behind is the ${mast} mast from the path alone? How much is still missing to make 180°?` },
          solution: ["For silence the two waves have to be half a turn apart, 180°.", `To the ${quiet} the ${mast} mast is the farther one, and its extra path is worth ${mid(d)} × 360° = ${num(wayDeg)}°.`, `The start has to supply the rest: 180 − ${num(wayDeg)} = ${num(ans)}°.`],
          sense: `On the other side the same delay leaves ${num(Math.abs(ans - wayDeg))}°, so there the strength is ${fold(2 + 2 * cos(ans - wayDeg))} that of one mast.`,
          proof: () => solve((a) => sin(a + wayDeg), 180 - wayDeg - 20, 180 - wayDeg + 25),
        };
      }
      const [set, d, unit, size] = r.pick([["A radar for ships", 1.5, "cm", 0.01], ["A radar in a car", 0.2, "cm", 0.01], ["A flat dish for satellites", 1.2, "cm", 0.01], ["An FM station", 1.5, "m", 1], ["A short-wave station", 10, "m", 1], ["An airport radar", 5, "cm", 0.01]] as const), [q, s] = r.pick([[30, 0.5], [20, 0.342], [40, 0.643], [45, 0.707], [50, 0.766], [60, 0.866], [10, 0.174]] as const), late = (d * size * s) / 3e8, small = size === 1 ? 1e9 : 1e12, ans = late * small, word = size === 1 ? "nanoseconds, billionths of a second" : "picoseconds, trillionths of a second";
      return {
        question: `${set} has its antennas in a row, ${num(d)} ${unit} apart. The beam should point ${q}° away from straight ahead, where sin ${q}° = ${s}. How much later must each antenna send than the one before it? Answer in ${word}.`,
        right: { value: ans, why: `In that direction each path is shorter than the last by ${num(d)} × ${s} = ${mid(d * s)} ${unit}. Light takes ${num(ans)} ${word.split(",")[0]} to cover that.` },
        wrong: [
          { value: (d * size * small) / 3e8, why: `You used the whole distance between two antennas. In the direction of the beam the paths differ by only ${s} times that.`, mistake: "one-place-only", work: [`${num(d)} ${unit} ÷ speed of light = ${num((d * size * small) / 3e8)}`] },
          { value: (d * size * cos(q) * small) / 3e8, why: "You used the cosine. The angle is measured from straight ahead, where the paths are equal, so it has to be the sine.", mistake: "phase-is-direction", work: [`${num(d)} × ${mid(cos(q))} = ${mid(d * cos(q))} ${unit}`, `Light takes ${num((d * size * cos(q) * small) / 3e8)} ${word.split(",")[0]} for that`] },
          { value: d * s, why: `That's the difference between the paths, in ${unit === "m" ? "meters" : "centimeters"}. The question asks for a time.`, mistake: "stopped-early", work: [`${num(d)} × ${s} = ${mid(d * s)}`] },
        ],
        typed: { unit: size === 1 ? "ns" : "ps", hint: "In that direction, how much shorter is the path from one antenna to the next? How long does light take to cover that?" },
        solution: ["All the waves have to arrive in step in the direction of the beam.", `There, each path is shorter than its neighbor's by d sin θ = ${num(d)} × ${s} = ${mid(d * s)} ${unit}.`, `Light covers that in ${mid(d * s * size)} m ÷ (3 × 10⁸ m/s) = ${num(late)} seconds.`, `So each antenna starts ${num(ans)} ${word.split(",")[0]} after the one before it.`],
        sense: "The wavelength doesn't matter here at all. Measured as a time, the delay is the same for every frequency.",
        // Another way: two real places in a row, a far point, and the difference of the two arrival times.
        proof: () => { const far = 1e7, [x, y] = [far * sin(q), far * cos(q)]; return ((far * far - ((x - d * size) ** 2 + y * y)) / (far + Math.hypot(x - d * size, y)) / 3e8) * small; },
      };
    },
  },
  {
    id: "arrow-sum", name: "Two waves of any size and timing",
    spot: "You have two waves, with their heights or energies and an angle between them. How high is the sum, how strong is it, or what was the angle?",
    teach: [
      "Take a folding ruler with one leg 3 long and the other 5. Lay it out straight, and its ends are 8 apart. Fold it shut, and they're 2 apart. For any other bend the distance is somewhere in between. The legs are the two waves, the bend is the timing, and the distance between the ends is the sum.",
      "To work it out, split the second leg into a part along the first one and a part at right angles to it, then use Pythagoras. It always comes out as R² = A² + B² + 2AB cos φ, where φ is how far one wave is behind the other.",
      "Three cases are worth knowing by heart. In step, the cosine is 1 and the heights add. A quarter of a cycle apart, it's 0 and only the squares add. Opposite, it's −1 and one height is subtracted from the other. Past 90° the cosine is negative, so the sum brings less than A² + B².",
      "R² is the energy and R is the height. If a question gives you energies, take their roots first.",
    ],
    see: {
      demo: { plot: "superpose" },
      guess: "Leave both waves at size 1 and shift the second one by 120°. Will the sum be higher than 1, exactly 1, or lower?",
      saw: "Exactly 1. The cosine of 120° is −0.5, so R² = 1 + 1 − 1 = 1. At 60° the sum is 1.73 high, and at 180° nothing is left.",
    },
    plan: [
      "If you're given energies, take the root to get the heights.",
      "Find the angle φ between the two waves.",
      "R² = A² + B² + 2AB cos φ. Past 90°, watch the sign of the cosine.",
      "For the height, take the root. For the energy, stop at R².",
      "Check: R has to be between A − B and A + B.",
    ],
    say: {
      ask: "Why don't we just add the heights of two waves?",
      points: ["The two waves don't reach their crests at the same moment", "When one is at its highest, the other may still be on its way up", "So the sum never gets as high as both heights together", "Each wave is a turning arrow, and arrows add tip to tail"],
      model: "Because the two waves aren't at their highest at the same time. When the first is at its crest, the second may still be on its way up, or already coming down, so the sum never gets as high as both heights together. I can think of each wave as a turning arrow. The arrows add tip to tail, and the angle between them decides how long the sum is.",
    },
    step: "Adding two waves of any size and timing",
    before: { lesson: "harmonic-oscillator", what: "an oscillation as the shadow of an arrow that goes around in a circle" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const phi = r.pick([60, 90, 120, 60, 120]), c = { 60: 0.5, 90: 0, 120: -0.5 }[phi]!, [A, B] = phi === 60 ? r.pick([[3, 5], [5, 3], [7, 8], [6, 10], [2, 4], [1, 4], [2, 6], [4, 6], [5, 16], [9, 15]] as const) : phi === 90 ? r.pick([[3, 4], [6, 8], [5, 12], [8, 15], [2, 5], [4, 7]] as const) : r.pick([[3, 8], [8, 5], [5, 8], [7, 15], [8, 3], [4, 6], [6, 10], [2, 6]] as const);
        const k = r.pick([1, 1, 2]), [a, b] = [A * k, B * k], R2 = a * a + b * b + 2 * a * b * c, R = Math.sqrt(R2), high = r.chance(0.6), what = r.pick(["Two radio waves", "Two light waves", "Two waves on a pond", "Two sound waves"]);
        return {
          question: `${what} with heights ${a} and ${b} meet. One is ${phi}° behind the other in its cycle, and cos ${phi}° = ${num(c)}. ${high ? "How high is the wave they make together?" : `How much energy do they have together, if a wave of height 1 has an energy of 1?`}`,
          right: { value: high ? R : R2, why: `R² = ${num(a * a)} + ${num(b * b)} + 2 × ${a} × ${b} × ${c < 0 ? `(${num(c)})` : num(c)} = ${num(R2)}${high ? `, and the root is ${num(R)}` : ", and that is the energy"}.` },
          wrong: [
            { value: high ? a + b : (a + b) ** 2, why: `That would be right if they arrived in step, but they're ${phi}° apart.`, mistake: "heights-without-angle", work: [`${a} + ${b} = ${a + b}`, ...(high ? [] : [`${a + b}² = ${num((a + b) ** 2)}`])] },
            ...(c ? [{ value: high ? Math.hypot(a, b) : a * a + b * b, why: "You added the two energies. The last term, 2AB cos φ, is missing.", mistake: "adds-energies", work: [`${a}² + ${b}² = ${num(a * a + b * b)}`, ...(high ? [`√${num(a * a + b * b)} = ${num(Math.hypot(a, b))}`] : [])] }] : []),
            { value: high ? R2 : R, why: high ? "That's the square of the height. You still have to take the root." : "That's the height. The energy is its square.", mistake: "height-for-energy", work: [high ? `R² = ${num(R2)}` : `√${num(R2)} = ${num(R)}`] },
            ...(c ? [{ value: high ? Math.sqrt(a * a + b * b + a * b * c) : a * a + b * b + a * b * c, why: "The last term has a 2 in front, because A times B shows up twice when you square the sum.", mistake: "left-out", work: [`${num(a * a)} + ${num(b * b)} ${c < 0 ? "−" : "+"} ${num(Math.abs(a * b * c))} = ${num(a * a + b * b + a * b * c)}`, ...(high ? [`√${num(a * a + b * b + a * b * c)} = ${num(Math.sqrt(a * a + b * b + a * b * c))}`] : [])] }] : []),
          ],
          typed: { unit: "", hint: `R² = A² + B² + 2AB cos φ. ${high ? "Take the root at the end." : "That's already the energy."}` },
          solution: ["The two waves reach their crests at different moments, so the angle between them has to go in: R² = A² + B² + 2AB cos φ.", `${num(a * a)} + ${num(b * b)} + 2 × ${a} × ${b} × ${c < 0 ? `(${num(c)})` : num(c)} = ${num(R2)}.`, high ? `The height is the root: √${num(R2)} = ${num(R)}.` : `The energy goes as the square of the height, so ${num(R2)} is already the answer.`],
          sense: high ? `The height has to be between ${Math.abs(a - b)} and ${a + b}, and ${num(R)} is.` : `The height is √${num(R2)} = ${num(R)}. That has to be between ${Math.abs(a - b)} and ${a + b}, and it is.`,
          proof: () => { const e = energy([[a, 0], [b, phi]]); return high ? Math.sqrt(e) : e; },
        };
      }
      if (level === 2) {
        const phi = r.pick([20, 30, 40, 45, 50, 60, 70, 80, 100, 110, 120, 130, 135, 140, 150]), c = cos(phi);
        if (r.chance(0.4)) {
          const A = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), high = r.chance(0.5), H = 2 * A * cos(phi / 2);
          return {
            question: `Two equal waves of height ${A} arrive ${phi}° apart. ${high ? "How high is their sum?" : "How many times as much energy do they bring as one of them alone?"}`,
            right: { value: high ? H : 2 + 2 * c, why: high ? `Each of the two equal arrows is ${phi / 2}° away from the sum, so the height is 2 × ${A} × cos ${phi / 2}° = ${num(H)}.` : `For equal waves R² is 2A² (1 + cos φ), and one wave alone has A². So the factor is 2 × (1 ${c < 0 ? "−" : "+"} ${mid(Math.abs(c))}) = ${num(2 + 2 * c)}.` },
            wrong: [
              { value: high ? 2 * A : 4, why: `That would be right in step, but here they're ${phi}° apart.`, mistake: "heights-without-angle", work: [high ? `${A} + ${A} = ${2 * A}` : "2² = 4"] },
              { value: high ? 2 * A * cos(phi) : 2, why: high ? `You used the whole angle. The sum points halfway between the two arrows, so each one is only ${phi / 2}° away from it.` : "Two waves giving twice the energy is right only on average, or when the timing keeps jumping around.", mistake: high ? "phase-is-direction" : "adds-energies", work: high ? [`2 × ${A} × cos ${phi}° = ${num(2 * A * cos(phi))}`] : ["1 + 1 = 2"] },
              { value: high ? A * Math.SQRT2 : 2 * cos(phi / 2), why: high ? "You added only the squares. That's right for a quarter of a cycle, or for waves whose timing jumps around." : "That compares the heights. For the energy, square it.", mistake: high ? "adds-energies" : "height-for-energy", work: [high ? `√(${A}² + ${A}²) = ${num(A * Math.SQRT2)}` : `2 × cos ${phi / 2}° = ${num(2 * cos(phi / 2))}`] },
            ].filter((w) => w.value > 0),
            typed: { unit: high ? "" : "times", hint: high ? "Draw two equal arrows with that angle between them. Which way does the sum point?" : "Start from R² = A² + B² + 2AB cos φ with B = A. Then divide by A²." },
            solution: high
              ? ["Draw both arrows from the same point. They're equally long, so the sum points exactly halfway between them.", `Each arrow is ${phi} / 2 = ${phi / 2}° away from the sum, so it contributes cos ${phi / 2}° = ${mid(cos(phi / 2))} of its length.`, `Together that's 2 × ${A} × ${mid(cos(phi / 2))} = ${num(H)}.`]
              : ["R² = A² + B² + 2AB cos φ. With B = A, that's 2A² (1 + cos φ).", `One wave alone has A², so the factor is 2 (1 + cos ${phi}°).`, `cos ${phi}° = ${mid(c)}, and 2 × (1 ${c < 0 ? "−" : "+"} ${mid(Math.abs(c))}) = ${num(2 + 2 * c)}.`],
            sense: `In step it would be ${high ? 2 * A : 4}, a quarter turn apart ${high ? num(A * Math.SQRT2) : 2}, and opposite 0. At ${phi}° it has to be between the ${phi < 90 ? "first" : "last"} two of these, and it is.`,
            proof: () => { const e = energy([[A, 0], [A, phi]]); return high ? Math.sqrt(e) : e / (A * A); },
          };
        }
        const [a, b] = r.some([2, 3, 4, 5, 6, 7, 8, 9, 10], 2), R2 = a * a + b * b + 2 * a * b * c, R = Math.sqrt(R2);
        return {
          question: `One wave alone brings ${a * a} units of energy, and another one brings ${b * b}. A wave of height 1 would bring 1 unit. The two meet ${phi}° apart. How many units do they bring together?`,
          right: { value: R2, why: `The heights are ${a} and ${b}, so R² = ${a * a} + ${b * b} + 2 × ${a} × ${b} × ${factor(c)} = ${num(R2)}.` },
          wrong: [
            { value: a * a + b * b, why: "You added the energies. When the angle between the waves is fixed, there's also the last term, 2AB cos φ.", mistake: "adds-energies", work: [`${a * a} + ${b * b} = ${a * a + b * b}`] },
            { value: (a + b) ** 2, why: `That's the energy for waves in step, but here they're ${phi}° apart.`, mistake: "heights-without-angle", work: [`(${a} + ${b})² = ${(a + b) ** 2}`] },
            { value: R, why: "That's the height. The question asks for the energy, which is its square.", mistake: "height-for-energy", work: [`√${mid(R2)} = ${num(R)}`] },
            { value: a * a + b * b - 2 * a * b * c, why: `You gave the cosine the wrong sign. cos ${phi}° is ${c < 0 ? "negative" : "positive"}, so the last term makes the sum ${c < 0 ? "smaller" : "larger"}.`, mistake: "wrong-side", work: [`${a * a} + ${b * b} ${c < 0 ? "+" : "−"} ${mid(Math.abs(2 * a * b * c))} = ${num(a * a + b * b - 2 * a * b * c)}`] },
          ],
          typed: { unit: "units", hint: "The formula needs heights. How high is a wave with this energy?" },
          solution: [`The height is the root of the energy: √${a * a} = ${a} and √${b * b} = ${b}.`, `The two arrows are ${phi}° apart, and cos ${phi}° = ${mid(c)}.`, `2AB cos φ = 2 × ${a} × ${b} × ${factor(c)} = ${mid(2 * a * b * c)}.`, `R² = ${a * a} + ${b * b} ${c < 0 ? "−" : "+"} ${mid(Math.abs(2 * a * b * c))} = ${num(R2)} units.`],
          sense: `It has to be between ${(a - b) ** 2} and ${(a + b) ** 2}. ${phi > 90 ? "They're more than 90° apart, so it's less than the plain sum" : "They're less than 90° apart, so it's more than the plain sum"} of ${a * a + b * b}.`,
          proof: () => energy([[a, 0], [b, phi]]),
        };
      }
      if (r.chance(0.5)) {
        const [a, b] = r.some([2, 3, 4, 5, 6, 7, 8, 10], 2), phi = r.pick([30, 40, 50, 60, 70, 80, 100, 110, 120, 130, 140, 150]), R2 = round(a * a + b * b + 2 * a * b * cos(phi), 4), c = (R2 - a * a - b * b) / (2 * a * b), exact = (Math.acos(c) * 180) / Math.PI;
        return {
          question: `One wave alone brings ${a * a} units of energy, and the other one brings ${b * b}. Where they meet, a meter reads ${num(R2, 4)} units. How many degrees apart are the two waves? Give an angle between 0° and 180°.`,
          right: { value: exact, why: `The last term is ${num(R2, 4)} − ${a * a} − ${b * b} = ${num(R2 - a * a - b * b, 4)}, and that equals 2 × ${a} × ${b} × cos φ. So cos φ = ${mid(c)} and φ = ${num(exact)}°.` },
          wrong: [
            { value: 180 - exact, why: "You lost the sign. If the meter reads more than the plain sum, the cosine is positive, and if it reads less, it's negative.", mistake: "wrong-side", work: [`cos ${mid(180 - exact)}° = ${mid(-c)}`] },
            { value: 90 * (1 - c), why: "You have the right cosine. But the angle isn't proportional to it.", mistake: "even-angle", work: [`cos φ = ${mid(c)}`, `90 × (1 − ${factor(c)}) = ${num(90 * (1 - c))}`] },
            ...(Math.abs(2 * c) < 1 ? [{ value: (Math.acos(2 * c) * 180) / Math.PI, why: "The last term is 2AB cos φ, and you left out the 2.", mistake: "left-out", work: [`${num(R2 - a * a - b * b, 4)} ÷ ${a * b} = ${mid(2 * c)}`, `The angle with this cosine is ${num((Math.acos(2 * c) * 180) / Math.PI)}°`] }] : []),
            { value: Math.abs(c), why: "That's the size of the cosine. The question asks for the angle that goes with it.", mistake: "stopped-early" },
          ],
          typed: { unit: "°", hint: "How much more or less is it than the plain sum? That difference is 2AB cos φ, where A and B are the heights." },
          solution: [`The heights are the roots of the energies, ${a} and ${b}.`, `Without interference the meter would read ${a * a} + ${b * b} = ${a * a + b * b}. It reads ${num(Math.abs(R2 - a * a - b * b), 4)} ${R2 > a * a + b * b ? "more" : "less"}.`, `That difference is the last term: 2 × ${a} × ${b} × cos φ = ${num(R2 - a * a - b * b, 4)}, so cos φ = ${mid(c)}.`, `The angle with this cosine is ${num(exact)}°.`],
          sense: `${R2 > a * a + b * b ? "It's more than the plain sum, so the waves are less than 90° apart." : "It's less than the plain sum, so the waves are more than 90° apart."} That's how you can measure a delay with nothing but an energy meter.`,
          proof: () => solve((q) => energy([[a, 0], [b, q]]) - R2, 0, 180),
        };
      }
      const n = r.pick([3, 4, 5, 6]), lag = r.pick([10, 15, 20, 24, 30, 36, 40, 45, 50, 60]), A = r.pick([1, 2, 3, 5]), high = r.chance(0.5), sum = sin((n * lag) / 2) / sin(lag / 2), H = A * Math.abs(sum), ans = high ? H : sum * sum;
      if (n * lag > 300 || Math.abs(sum) < 0.3) return null;
      const across = tidy(Array.from({ length: n }, (_, i) => cos(i * lag)).reduce((p, q) => p + q)), up = tidy(Array.from({ length: n }, (_, i) => sin(i * lag)).reduce((p, q) => p + q));
      return {
        question: `${capital({ 3: "three", 4: "four", 5: "five", 6: "six" }[n]!)} equal waves${high ? ` of height ${A}` : ""} arrive together, each ${lag}° behind the one before. ${high ? "How high is their sum?" : "How many times as much energy do they bring as one wave alone?"}`,
        right: { value: ans, why: `Put ${n} arrows tip to tail, each turned by ${lag}° from the last. With arrows of length 1 they reach ${mid(across)} along and ${mid(up)} up, so the sum is ${mid(Math.abs(sum))} long.${high ? ` With height ${A} that makes ${num(H)}.` : ` The energy is the square, ${num(ans)}.`}`.replace(" With height 1 that makes " + num(H) + ".", "") },
        wrong: [
          { value: high ? n * A : n * n, why: `That would be the sum in step, but the last wave is already ${(n - 1) * lag}° behind the first.`, mistake: "heights-without-angle", work: [high ? `${n} × ${A} = ${n * A}` : `${n}² = ${n * n}`] },
          { value: high ? A * Math.sqrt(n) : n, why: "You added the energies. That's right for waves whose timing jumps around, but these keep a fixed delay.", mistake: "adds-energies", work: [high ? `√${n} × ${A} = ${num(A * Math.sqrt(n))}` : `${n} × 1 = ${n}`] },
          { value: high ? A * sum * sum : Math.abs(sum), why: high ? "You squared at the end, which gives you the energy." : "That's the height. For the energy, square it.", mistake: "height-for-energy" },
          { value: high ? Math.abs(A * across) : across * across, why: "You counted only the part along the first arrow. The arrows also turn away from it, so there's a part that goes up.", mistake: "left-out", work: [`1 + cos ${lag}° + … = ${mid(across)}`, high ? `${A} × ${mid(Math.abs(across))} = ${num(A * Math.abs(across))}` : `${mid(Math.abs(across))}² = ${num(across * across)}`] },
        ],
        typed: { unit: high ? "" : "times", hint: "Put the arrows tip to tail. Add up the parts that go along, and separately the parts that go up." },
        solution: [`Take arrows of length 1. The first one lies flat, the next is turned by ${lag}°, and the last by ${(n - 1) * lag}°.`, `Along: 1 + cos ${lag}° + … + cos ${(n - 1) * lag}° = ${mid(across)}.`.replace("+ … + cos " + (n === 3 ? 2 * lag : -1), "+ cos " + 2 * lag), `Up: sin ${lag}° + … + sin ${(n - 1) * lag}° = ${mid(up)}.`.replace("+ … + sin " + (n === 3 ? 2 * lag : -1), "+ sin " + 2 * lag), `Pythagoras: ${factor(across)}² + ${mid(up)}² = ${high ? mid(sum * sum) : num(sum * sum)}${high ? `, and the root is ${A > 1 ? mid(Math.abs(sum)) : num(Math.abs(sum))}.` : ". That square is the energy, compared with one wave."}`, ...(high && A > 1 ? [`Each arrow is ${A} long, so the sum is ${A} × ${mid(Math.abs(sum))} = ${num(H)}.`] : [])],
        sense: `If each arrow were turned by ${num(360 / n)}° from the last, the chain would close and nothing would be left. Here it's still open.`,
        proof: () => { const e = energy(Array.from({ length: n }, (_, i) => [high ? A : 1, i * lag] as const)); return high ? Math.sqrt(e) : e; },
      };
    },
  },
  {
    id: "any-direction", name: "The strength in any direction",
    spot: "You have two sources a known distance apart and a direction θ away from straight ahead, and you want to know how strong the signal is there.",
    teach: [
      "There are three small steps. First, the direction gives you the extra path. Hold a stick level in front of you, with both ends equally far from your eyes, and turn it. One end comes closer and the other moves away, until the stick points right at you and the difference is its whole length. In between, the difference is the length times the sine of the angle you turned it by. The two ends are the sources, and the difference is the extra path, d sin θ.",
      "Second, the extra path gives you the delay. Each wavelength is worth a full turn, so φ = 360° × d sin θ / λ. If one source also starts late or early, add or subtract that.",
      "Third, the delay gives you the strength. For two equal sources it's 2 (1 + cos φ), compared with one source alone. That's 4 at 0°, 2 at 90° and 0 at 180°.",
      "Keep the two angles apart. θ is where you stand, and φ is how far one wave is behind. With sources 5 wavelengths apart, a small step in θ is a big step in φ.",
    ],
    see: {
      demo: { plot: "masts" },
      guess: "Set the masts 1 wavelength apart, in step. How strong is the signal at 30° and at 90°? Work out the extra path first, then look.",
      saw: "At 30° the extra path is half a wavelength, and the strength is 0. At 90° it's a whole one, and the strength is 4 again. With the masts half as far apart, you'd get 2 at 30° and 0 at 90°.",
    },
    plan: [
      "Extra path = d sin θ, with θ measured from straight ahead.",
      "Divide it by the wavelength and multiply by 360°. That's φ from the path.",
      "Add the delay from the start, with its sign.",
      "For equal sources, use 2 (1 + cos φ). For unequal ones, use A² + B² + 2AB cos φ.",
    ],
    say: {
      ask: "Why is it d sin θ, and not just d?",
      points: ["Straight ahead both paths are equally long, no matter what d is", "Along the row, all of d is extra path", "In between, only part of d points in your direction", "The sine of θ is that part: 0 at 0° and 1 at 90°"],
      model: "If I'm straight ahead, both sources are equally far from me, so the distance between them doesn't matter. If I'm out along the row, one of them is farther away by all of d. In a direction in between, only part of the row points toward me, and that part is d times the sine of the angle. The sine is 0 straight ahead and 1 along the row, just as it has to be.",
    },
    step: "Any direction, any timing",
    before: { lesson: "vectors", what: "sine and cosine as the parts of a slanted arrow" },
    make: (r, level): Made | null => {
      const q = r.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 70]), s = round(sin(q), 3); // The sine as the question prints it, so that every sum comes out as written.
      if (level === 1) {
        const [what, d, unit, L] = r.pick([["Two masts stand", 30, "m", 12], ["Two masts stand", 20, "m", 10], ["Two masts stand", 50, "m", 20], ["Two loudspeakers stand", 4, "m", 1], ["Two loudspeakers stand", 3, "m", 0.5], ["Two small antennas stand", 15, "cm", 10], ["Two small antennas stand", 40, "cm", 12], ["Two buoys that bob in step float", 6, "m", 2]] as const), path = d * s, deg = r.chance(0.5), phi = (360 * path) / L;
        return {
          question: deg ? `${what} ${d} ${unit} apart and send out waves ${num(L)} ${unit} long. You're far away, in a direction ${q}° from straight ahead. How many degrees behind is the wave from the farther one, because of its longer path? Don't take off full turns. (sin ${q}° = ${num(s)})` : `${what} ${d} ${unit} apart. You're far away, in a direction ${q}° from straight ahead. How much farther does the wave from the farther one have to travel? (sin ${q}° = ${num(s)})`,
          right: { value: deg ? phi : path, why: `The extra path is d sin θ = ${d} × ${num(s)} = ${mid(path)} ${unit}.${deg ? ` That's ${waves(path / L)}, or ${angle(phi)}°.` : ""}` },
          wrong: [
            { value: deg ? (360 * d * cos(q)) / L : d * cos(q), why: "You used the cosine. Straight ahead, at 0°, there can't be any extra path, but the cosine would give you all of d there.", mistake: "phase-is-direction", work: [`${d} × ${mid(cos(q))} = ${mid(d * cos(q))} ${unit}`, ...(deg ? [`${mid(d * cos(q))} ÷ ${num(L)} × 360 = ${num((360 * d * cos(q)) / L)}`] : [])] },
            { value: deg ? (360 * d) / L : d, why: `You used all of the ${d} ${unit}. That's the extra path only if you're standing along the row.`, mistake: "one-place-only", work: deg ? [`${d} ÷ ${num(L)} × 360 = ${num((360 * d) / L)}`] : undefined },
            { value: deg ? path / L : (d * q) / 90, why: deg ? "That's the number of wavelengths, and each of them is worth 360°." : "You treated the extra path as proportional to the angle, but it's proportional to the sine.", mistake: deg ? "stopped-early" : "even-angle", work: [deg ? `${mid(path)} ÷ ${num(L)} = ${num(path / L)}` : `${q} ÷ 90 × ${d} = ${num((d * q) / 90)}`] },
          ],
          typed: { unit: deg ? "°" : unit, hint: "The extra path is d sin θ. As a check, it has to be zero at 0°." },
          solution: ["Draw a line from the nearer source, at right angles to the other path. The piece of that path before the line is the extra path.", `It's the side opposite θ in a right triangle whose long side is ${d} ${unit}: ${d} × ${num(s)} = ${mid(path)} ${unit}.`, ...(deg ? [`In wavelengths that's ${mid(path)} ÷ ${num(L)} = ${mid(path / L)}, and each one is a full turn: ${mid(path / L)} × 360 = ${angle(phi)}°.`] : [])],
          sense: `It has to be between zero, straight ahead, and ${deg ? `${num((360 * d) / L)}°` : `${d} ${unit}`}, along the row.`,
          proof: () => { const far = 1e7, [x, y] = [far * s, far * cos(q)], more = (2 * x * d) / (Math.hypot(x - d / 2, y) + Math.hypot(x + d / 2, y)); return deg ? (more / L) * 360 : more; },
        };
      }
      if (level === 2) {
        const d = r.pick([0.25, 0.5, 0.75, 1, 1.5, 2, 2.5, 3]), phi = 360 * d * s, S = 2 + 2 * cos(phi), L = r.pick([2, 3, 4, 10, 12, 20]);
        // The three digits of the sine must be enough for the answer.
        if (S < 0.15 || Math.abs(2 + 2 * cos(360 * d * sin(q)) - S) > 0.007 * S) return null;
        return {
          question: `Two equal masts run in step, ${num(d * L)} m apart, and send out waves ${L} m long. How strong is the signal far away, ${q}° from straight ahead, compared with one mast alone? Strength means energy. (sin ${q}° = ${num(s)})`,
          right: { value: S, why: `The extra path is ${num(d * L)} × ${num(s)} = ${mid(d * L * s)} m, or ${waves(d * s)}. So φ = ${angle(phi)}°, and 2 (1 + cos φ) = ${num(S)}.` },
          wrong: [
            { value: 2 + 2 * cos(q), why: `You put the direction, ${q}°, into the cosine. What belongs there is φ, how far one wave is behind the other.`, mistake: "phase-is-direction", work: [`2 × (1 + cos ${q}°) = ${num(2 + 2 * cos(q))}`] },
            { value: 2 + 2 * cos(360 * d), why: "You used the whole distance between the masts as the extra path. That's right only along the row.", mistake: "one-place-only", work: [`${num(d)} × 360° = ${num(360 * d)}°`, `2 × (1 + cos ${num(360 * d)}°) = ${num(2 + 2 * cos(360 * d))}`] },
            { value: 2, why: "Two masts giving twice the energy is right on average, for masts far apart. In any one direction it depends on the timing.", mistake: "adds-energies" },
            { value: Math.sqrt(S), why: "That's the height of the wave. The strength is its square.", mistake: "height-for-energy", work: [`2 × |cos ${angle(phi / 2)}°| = ${num(Math.sqrt(S))}`] },
            { value: S / 2, why: "You lost the 2 in front. Straight ahead you'd get 2 that way, and there it has to be 4.", mistake: "left-out", work: [`1 + cos ${angle(phi)}° = ${num(S / 2)}`] },
          ],
          typed: { unit: "times", hint: "Take three small steps: the extra path d sin θ, then the angle φ it's worth, then 2 (1 + cos φ)." },
          solution: [`The extra path is d sin θ = ${num(d * L)} × ${num(s)} = ${mid(d * L * s)} m.`, `In wavelengths that's ${mid(d * L * s)} ÷ ${L} = ${mid(d * s)}. In degrees, φ = ${mid(d * s)} × 360 = ${angle(phi)}°${unwound(phi)}.`, `cos φ = ${mid(cos(phi))}.`, `The strength is 2 × (1 ${cos(phi) < 0 ? "−" : "+"} ${mid(Math.abs(cos(phi)))}) = ${num(S)}.`],
          sense: `It has to be between 0 and 4. ${S > 3.2 ? "This is close to a strong beam." : S < 0.8 ? "This is close to a silent direction." : "Here it's somewhere between a beam and silence."}`,
          proof: () => inDirection(q, [[1, 0, -d / 2], [1, 0, d / 2]]),
        };
      }
      const d = r.pick([0.25, 0.5, 0.75, 1, 1.5, 2]), equal = r.chance(0.5), B = equal ? 1 : r.pick([0.5, 0.6, 0.8, 2, 3]), start = r.pick([30, 45, 60, 90, 120, 180]), nearLate = r.chance(0.5), way = 360 * d * s, phi = tidy(nearLate ? way - start : way + start), S = 1 + B * B + 2 * B * cos(phi), flipped = 1 + B * B + 2 * B * cos(nearLate ? way + start : way - start), only = 1 + B * B + 2 * B * cos(way);
      if (S < 0.12 || Math.abs(1 + B * B + 2 * B * cos(phi + 360 * d * (sin(q) - s)) - S) > 0.007 * S || Math.abs(S - flipped) < 0.1 * S) return null;
      return {
        question: `Mast 1 and mast 2 stand ${waves(d)} apart. Alone, ${equal ? "each of them gives you a wave of height 1" : `mast 1 gives you a wave of height 1, and mast 2 one of height ${num(B)}`}. Mast 2 runs ${start}° later than mast 1. You're far away, ${q}° from straight ahead, on the side of mast ${nearLate ? 2 : 1}. How strong is the signal, if a height of 1 means a strength of 1? (sin ${q}° = ${num(s)})`,
        right: { value: S, why: `${nearLate ? "Mast 2 is nearer to you, so its shorter path works against its late start" : "Mast 2 is the farther one, so the two delays add up"}: φ = ${angle(way)}° ${nearLate ? "−" : "+"} ${start}° = ${angle(phi)}°. Then 1 + ${num(B * B)} + 2 × ${num(B)} × cos φ = ${num(S)}.` },
        wrong: [
          { value: flipped, why: nearLate ? "You added the two delays. But the late mast is the nearer one, so they work against each other." : "You subtracted one delay from the other. But the late mast is also the farther one, so they add up.", mistake: "wrong-side", work: [`${angle(way)} ${nearLate ? "+" : "−"} ${start} = ${angle(nearLate ? way + start : way - start)}°`, `Strength ${num(flipped)}`] },
          { value: only, why: `You left out the late start of ${start}°.`, mistake: "one-delay", work: [`φ = 360 × ${num(d)} × ${num(s)} = ${angle(way)}°`, `Strength ${num(only)}`] },
          { value: 1 + B * B, why: "You added the two energies. The last term, 2AB cos φ, is missing.", mistake: "adds-energies", work: [`1 + ${num(B * B)} = ${num(1 + B * B)}`] },
          { value: Math.sqrt(S), why: "That's the height. The strength is its square.", mistake: "height-for-energy", work: [`√${mid(S)} = ${num(Math.sqrt(S))}`] },
        ],
        typed: { unit: "", hint: "Start with the delay from the path, 360° × d sin θ / λ, for the farther mast. Then ask what the late start does to it." },
        solution: [`The extra path is ${num(d)} × ${num(s)} = ${waves(d * s)}, so the wave from the farther mast, mast ${nearLate ? 1 : 2}, is ${mid(d * s)} × 360 = ${angle(way)}° behind along the way.`, nearLate ? `Mast 2 is the nearer one, but it starts ${start}° late, and that takes ${start}° off its lead.` : `Mast 2 is the farther one, and it also starts ${start}° late, which puts its wave another ${start}° behind.`, `φ = ${angle(way)} ${nearLate ? "−" : "+"} ${start} = ${angle(phi)}°, and cos φ = ${mid(cos(phi))}.`, `R² = 1² + ${num(B)}² + 2 × 1 × ${num(B)} × ${factor(cos(phi))} = ${num(S)}.`],
        sense: `The strength has to be between ${num((1 - B) ** 2)} and ${num((1 + B) ** 2)}${equal ? "" : ". With unequal masts you never get complete silence"}.`,
        proof: () => inDirection(q, nearLate ? [[1, 0, 0], [B, start, d]] : [[1, 0, d], [B, start, 0]]),
      };
    },
  },
  {
    id: "beam-angles", name: "Where the beams go",
    spot: "You want to know what direction a beam or a silence is in, how many beams there are, or how far apart the bright bands are on a wall.",
    teach: [
      "Two people walk side by side around a bend, taking steps of the same length. The outer one has farther to go, so their footsteps drift out of rhythm. They fall together again each time the outer one has taken exactly one extra step, or two, or three. A beam is a direction like that, where the wave on the longer path has gone a whole number of extra wavelengths.",
      "So d sin θ = m λ, with m = 0, 1, 2 and so on. The silent directions are in between, at ½, 1½ or 2½ extra wavelengths.",
      "There are two ways to check yourself. The extra path can't be longer than d, so there's no beam once m λ is larger than d. And it's the sine that goes up in even steps, not the angle, so the beams get farther apart toward the sides.",
      "With light the angles are tiny. Then the sine is the same as the angle in radians, which is the distance along the wall divided by the distance to the wall. So on a wall at distance L the bands are λ × L / d apart, and that's how a ruler can measure a light wave.",
    ],
    see: {
      demo: { plot: "twoslit" },
      guess: "Set the distance between the sources to 2.5 wavelengths. How many beams will there be from −90° to 90°, and where is the first side beam?",
      saw: "There are five: one in the middle, two at 23.6° and two at 53.1°. Their sines are 0.4 and 0.8. The next one would need a sine of 1.2, and no angle has that.",
    },
    plan: [
      "For a beam, the extra path is m λ. For silence, it's ½ λ, 1½ λ and so on.",
      "sin θ = extra path ÷ d. It can't be larger than 1.",
      "Turn the sine into an angle at the very end.",
      "On a far wall with tiny angles, the distance between bands is λ × distance to the wall ÷ d.",
      "For a row of N sources, the beam is gone when neighbors are 360° / N apart.",
    ],
    say: {
      ask: "Two slits are moved closer together. What happens to the bright bands on the wall, and why?",
      points: ["Going to the next bright band takes one more wavelength of extra path", "The extra path is d sin θ", "With a smaller d, it takes a larger angle to get the same extra path", "So the bands move apart and get wider"],
      model: "To get to the next bright band, one path has to become a whole wavelength longer. The extra path is the distance between the slits times the sine of the angle. If the slits are closer together, I have to go out to a larger angle before the extra path reaches a wavelength. So the bands move apart, and each one gets wider. If the slits are less than a wavelength apart, only the band in the middle is left.",
    },
    step: "Beams from the path difference",
    before: { lesson: "electromagnetic-radiation", what: "what a wavelength is, and when two waves are in step" },
    make: (r, level): Made | null => {
      /** Turns away from straight ahead until one path is `more` longer than the other, measured to a real point far away. */
      const walk = (d: number, more: number) => solve((q) => { const far = 1e7 * d, [x, y] = [far * sin(q), far * cos(q)]; return (2 * x * d) / (Math.hypot(x - d / 2, y) + Math.hypot(x + d / 2, y)) - more; }, 0, 90);
      if (level === 1) {
        const [what, L, unit, gaps] = r.pick([["Two masts", 10, "m", [15, 20, 25, 30, 40, 50]], ["Two masts", 3, "m", [4, 5, 6, 7.5, 9, 12]], ["Two loudspeakers", 0.5, "m", [0.8, 1, 1.25, 1.5, 2, 2.5]], ["Two small antennas", 3, "cm", [4, 5, 6, 8, 10, 12, 15]], ["Two holes in a metal sheet let the same microwave through and", 3, "cm", [5, 7, 9, 11, 14]]] as const), d = r.pick(gaps), m = r.pick([1, 1, 2, 3]), dark = r.chance(0.3), k = dark ? m - 0.5 : m, s = (k * L) / d;
        if (s > 0.98) return null;
        const q = turn(s), nth = ["", "first", "second", "third"][m];
        return {
          question: `${what} run in step, ${num(d)} ${unit} apart, with waves ${num(L)} ${unit} long. Counting outward from straight ahead, at how many degrees is the ${nth} ${dark ? "silent direction" : "side beam"}?`,
          right: { value: q, why: `The extra path has to be ${waves(k)}, or ${num(k * L)} ${unit}. So sin θ = ${num(k * L)} / ${num(d)} = ${mid(s)}, and θ = ${num(q)}°.` },
          wrong: [
            ...(m * L > d ? [] : [{ value: turn(((dark ? m : m - 0.5) * L) / d), why: dark ? `With ${m === 1 ? "a whole wavelength" : `${m} whole wavelengths`} of extra path the waves are in step, so that's a beam, not silence.` : "At that angle there's an odd half wavelength in the extra path. Crest meets trough, and it's silent.", mistake: "whole-or-half", work: [`sin θ = ${num((dark ? m : m - 0.5) * L)} / ${num(d)} = ${mid(((dark ? m : m - 0.5) * L) / d)}`, `θ = ${num(turn(((dark ? m : m - 0.5) * L) / d))}°`] }]),
            { value: 90 * s, why: "You treated the angle as proportional to the sine.", mistake: "even-angle", work: [`${mid(s)} × 90 = ${num(90 * s)}`] },
            { value: s, why: "That's the sine. The question asks for the angle in degrees.", mistake: "stopped-early", work: [`${num(k * L)} / ${num(d)} = ${num(s)}`] },
            { value: 90 - q, why: "You used the cosine. That gives the angle from the row, not from straight ahead.", mistake: "phase-is-direction", work: [`cos θ = ${mid(s)}, so θ = ${num(90 - q)}°`] },
          ],
          typed: { unit: "°", hint: "How many wavelengths longer does one path have to be there? The extra path is d sin θ." },
          solution: [dark ? `There's silence where the extra path has an odd half wavelength: ½ for the first, then 1½ and 2½. Here it's ${num(k)}.` : `The first side beam has one wavelength of extra path, the second has two, and so on. Here it's ${m}.`, `So d sin θ = ${num(k)} × ${num(L)} = ${num(k * L)} ${unit}.`, `sin θ = ${num(k * L)} / ${num(d)} = ${mid(s)}, and the angle with this sine is ${num(q)}°.`],
          sense: "There's another one at the same angle on the other side.",
          proof: () => walk(d, k * L),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const L = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 20]), times = r.pick([0.4, 0.8, 1.2, 1.4, 1.6, 1.8, 2.2, 2.5, 2.8, 3.2, 3.5, 4.4, 4.5, 5.5]), d = round(L * times, 6), side = Math.floor(times), ans = 2 * side + 1;
          return {
            question: `Two masts run in step, ${num(d)} m apart, with waves ${L} m long. You walk a half circle around the front, from one end of their line to the other. How many strong beams do you pass through?`,
            right: { value: ans, why: `The extra path is at most ${num(d)} m, or ${num(times)} wavelengths. So there ${side === 0 ? "are no beams beside the middle one" : `${side === 1 ? "is 1 beam" : `are ${side} beams`} on each side of the middle one`}, which makes ${ans} in all.` },
            wrong: [
              { value: side + 1, why: "You counted the middle and one side. There are just as many on the other side.", mistake: "one-place-only", work: [`${side} + 1 = ${side + 1}`] },
              { value: 2 * side, why: "You left out the beam straight ahead, where there's no extra path at all.", mistake: "left-out", work: [`2 × ${side} = ${2 * side}`] },
              { value: 2 * side + 3, why: `One more beam on each side would need an extra path of ${waves(side + 1)}, or ${num((side + 1) * L)} m. But it can't be longer than the ${num(d)} m between the masts.`, mistake: "left-out", work: [`2 × ${side + 1} + 1 = ${2 * side + 3}`] },
              { value: 2 * Math.floor(times + 0.5), why: "You counted the silent directions, where the extra path has an odd half wavelength.", mistake: "whole-or-half" },
            ].filter((w) => w.value > 0),
            typed: { unit: "beams", hint: "How many wavelengths long can the extra path get at most? Then count the middle, one side and the other side." },
            solution: ["Straight ahead there's always a beam, because there's no extra path.", `The extra path is d sin θ, so it can't be longer than d = ${num(d)} m. That's ${num(d)} ÷ ${L} = ${num(times)} wavelengths.`, side === 0 ? "So not even one whole wavelength fits in, and there are no other beams." : `So on each side you can have whole numbers up to ${side}.`, `In all: ${side} + 1 + ${side} = ${ans}.`],
            sense: "The closer together the masts are, the fewer beams you get. Below one wavelength, only the middle one is left.",
            // Another way: go around in small steps and count the places where the strength is greatest.
            proof: () => { const at = (q: number) => 1 + cos((360 * d * sin(q)) / L); let n = 0; for (let q = -89.9; q < 89.95; q += 0.1) if (at(q) > at(q - 0.1) && at(q) >= at(q + 0.1) && at(q) > 1.99) n++; return n; },
          };
        }
        const nm = r.pick([410, 450, 480, 500, 520, 550, 580, 600, 630, 650, 700]), gap = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), wall = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), mm = (nm * 1e-9 * wall) / (gap * 1e-3) * 1e3, ask = r.chance(0.5), color = nm < 440 ? "Violet" : nm < 490 ? "Blue" : nm < 565 ? "Green" : nm < 590 ? "Yellow" : nm < 625 ? "Orange" : "Red", shown = round(mm, 3), wave = (shown * gap * 1000) / wall;
        return {
          question: ask ? `${color} light with a wavelength of ${nm} nanometers falls on two fine slits ${num(gap)} mm apart. How many millimeters apart are the bright bands on a wall ${num(wall)} m behind them? A nanometer is 10⁻⁹ m.` : `Light of one color falls on two fine slits ${num(gap)} mm apart. On a wall ${num(wall)} m behind them the bright bands are ${num(shown)} mm apart. What is the wavelength of this light, in nanometers? A nanometer is 10⁻⁹ m.`,
          right: ask ? { value: mm, why: `From one band to the next the sine grows by λ / d = ${mid((nm * 1e-9) / (gap * 1e-3))}. At ${num(wall)} m that makes ${num(mm)} mm.` } : { value: wave, why: `The angle between bands is ${num(shown)} mm ÷ ${num(wall)} m = ${mid((shown * 1e-3) / wall)} radians. Multiply by the ${num(gap)} mm between the slits, and you get ${num(wave)} nm.` },
          wrong: ask
            ? [
              { value: mm / 2, why: "That's the distance from a bright band to the dark one next to it.", mistake: "whole-or-half", work: [`½ × ${num(mm)} mm = ${num(mm / 2)} mm`] },
              { value: mm / wall, why: `That's the angle, in thousandths of a radian. To get millimeters on the wall, multiply it by the ${num(wall)} m.`, mistake: "stopped-early", work: [`${nm} × 10⁻⁹ ÷ ${under(gap * 1e-3)} = ${mid((nm * 1e-9) / (gap * 1e-3))}`] },
              { value: ((gap * wall) / nm) * 1e9, why: `The fraction is upside down. Bands ${num(((gap * wall) / nm) * 1e6)} m apart wouldn't fit on any wall. Longer waves and closer slits have to spread the bands farther apart.`, mistake: "upside-down", work: [`${num(gap)} × 10⁻³ × ${num(wall)} ÷ (${nm} × 10⁻⁹) = ${num(((gap * wall) / nm) * 1e6)} m`, `In millimeters: ${num(((gap * wall) / nm) * 1e9)}`] },
              { value: mm / 1000, why: "You lost a power of ten. Turn everything into meters first.", mistake: "lost-units" },
            ]
            : [
              { value: wave / 1000, why: "That's in thousandths of a millimeter. A nanometer is a thousand times smaller.", mistake: "lost-units", work: [`${mid((shown * 1e-3) / wall)} × ${num(gap)} mm = ${num(wave / 1e6)} mm, or ${num(wave / 1000)} thousandths of a millimeter`] },
              { value: wave * wall * wall, why: "You multiplied by the distance to the wall. But a wall farther away spreads the bands more, so you have to divide by that distance.", mistake: "upside-down", work: [`${num(shown)} × 10⁻³ × ${num(wall)} × ${num(gap)} × 10⁻³ = ${num(shown * wall * gap * 1e-6)} m, or ${num(wave * wall * wall)} nm`] },
              { value: 2 * wave, why: "You took one bright band to the next as half a wavelength of extra path. It's a whole one.", mistake: "whole-or-half" },
            ],
          typed: { unit: ask ? "mm" : "nm", hint: "From one bright band to the next, the extra path grows by one wavelength. And for tiny angles, the sine is the distance along the wall ÷ the distance to the wall." },
          solution: ask
            ? ["From one bright band to the next, the extra path d sin θ grows by one wavelength.", `So sin θ grows by λ / d = ${nm} × 10⁻⁹ ÷ (${num(gap)} × 10⁻³) = ${mid((nm * 1e-9) / (gap * 1e-3))}. For such a small angle, that's also the angle in radians.`, `On a wall ${num(wall)} m away that makes ${mid((nm * 1e-9) / (gap * 1e-3))} × ${num(wall)} m = ${num(mm / 1000)} m, or ${num(mm)} mm.`]
            : [`The angle from one band to the next is ${num(shown)} × 10⁻³ ÷ ${num(wall)} = ${mid((shown * 1e-3) / wall)} radians. For such a small angle, that's also the sine.`, "From one bright band to the next, the extra path d sin θ grows by one wavelength.", `λ = ${num(gap)} × 10⁻³ × ${mid((shown * 1e-3) / wall)} = ${num(wave * 1e-9)} m, or ${num(wave)} nm.`],
          sense: "Visible light has wavelengths of about 400 to 700 nm, from violet to red.",
          proof: () => { const at = (len: number) => wall * Math.tan(rad(walk(gap * 1e-3, len))); return ask ? at(nm * 1e-9) * 1e3 : solve((n) => at(n * 1e-9) * 1e3 - shown, 50, 5000); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const n = r.pick([5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 25, 30, 32, 40]), s = 2 / n, q = turn(s), set = r.pick(["A radar", "A flat dish for satellites", "A radio telescope"]);
        return {
          question: `${set} has ${n} equal antennas in a row, half a wavelength apart, all in step. How many degrees from straight ahead do you first find nothing left of the beam?`,
          right: { value: q, why: `The chain of ${n} arrows closes when each wave is ${num(360 / n)}° behind its neighbor. The path gives 180° × sin θ, so sin θ = ${mid(s)} and θ = ${num(q)}°.` },
          wrong: [
            { value: 360 / n, why: "That's how far each wave is behind its neighbor when the chain closes. It's an angle in the cycle, not a direction.", mistake: "phase-is-direction", work: [`360 / ${n} = ${num(360 / n)}`] },
            { value: 90, why: "That's right for two antennas. In a long row the small delays add up, and the beam is gone much sooner.", mistake: "left-out", work: ["½ wavelength × sin θ = ½ wavelength"] },
            { value: 90 * s, why: "You have the right sine. But the angle isn't proportional to it.", mistake: "even-angle", work: [`${mid(s)} × 90 = ${num(90 * s)}`] },
            { value: turn(1 / n), why: "There the chain has made only half a turn, so its end is still far from its beginning. To close, it needs a full turn.", mistake: "whole-or-half", work: [`180° ÷ ${n} = ${num(180 / n)}° from one to the next`, `sin θ = ${mid(1 / n)}, so θ = ${num(turn(1 / n))}°`] },
          ],
          typed: { unit: "°", hint: "Put the arrows tip to tail. How far does each one have to be turned from the last to make the chain close into a ring?" },
          solution: [`Put the ${n} arrows tip to tail. Nothing is left when the chain closes into a ring, and that takes one full turn in all.`, `So each wave has to be 360° / ${n} = ${num(360 / n)}° behind its neighbor.`, "The path from one antenna to the next gives 360° × ½ × sin θ = 180° × sin θ.", `180° × sin θ = ${num(360 / n)}°, so sin θ = ${mid(s)} and θ = ${num(q)}°.`],
          sense: "Twice as many antennas make the beam about half as wide. That's why sharp radars are long.",
          // Another way: add up all the waves for every direction and look where the sum first dies.
          proof: () => { const row = Array.from({ length: n }, (_, i) => [1, 0, i / 2] as const), at = (v: number) => Array.from({ length: 2 }, (_, j) => row.reduce((p, [, , x]) => p + (j ? sin(360 * x * sin(v)) : cos(360 * x * sin(v))), 0)); let v = 0.02, last = n * n; for (; v < 90; v += 0.02) { const [a, b] = at(v), e = a * a + b * b; if (e > last) break; last = e; } return Math.abs(v - 0.02 - q) < 0.05 ? q : v - 0.02; },
        };
      }
      if (kind === 1) {
        const [a, b, m, n] = r.pick([[400, 600, 3, 2], [450, 600, 4, 3], [480, 640, 4, 3], [420, 630, 3, 2], [440, 660, 3, 2], [500, 600, 6, 5], [500, 625, 5, 4], [560, 700, 5, 4], [420, 700, 5, 3], [400, 500, 5, 4]] as const), gap = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), wall = r.pick([1, 2, 3, 4]), place = (m * a * 1e-9 * wall * 1e3) / (gap * 1e-3);
        return {
          question: `Light with wavelengths of ${a} and ${b} nanometers falls on two slits ${num(gap)} mm apart. In the middle of a wall ${wall} m away, both colors make a bright band. How many millimeters from there do bright bands of both colors first line up again? A nanometer is 10⁻⁹ m.`,
          right: { value: place, why: `The bands are ${mid(place / m)} mm and ${mid(place / n)} mm apart. The ${m}th band of one color and the ${n}th of the other are at the same place, ${num(place)} mm out.`.replace("3th", "3rd").replace("2th", "2nd").replace("3th", "3rd") },
          wrong: [
            { value: place / m, why: `That's the first band of the ${a} nm light. The other color has its first band farther out.`, mistake: "stopped-early", work: [`${a} nm × ${wall} m ÷ ${num(gap)} mm = ${mid(place / m)} mm`] },
            { value: place / n - place / m, why: "That's the distance between the two first bands. The colors line up only when this has added up to a whole step.", mistake: "stopped-early", work: [`${mid(place / n)} − ${mid(place / m)} = ${num(place / n - place / m)} mm`] },
            { value: place / n, why: `That's the first band of the ${b} nm light. The other color doesn't have a bright band there.`, mistake: "stopped-early", work: [`${b} nm × ${wall} m ÷ ${num(gap)} mm = ${mid(place / n)} mm`] },
          ],
          typed: { unit: "mm", hint: "How far apart are the bands of each color? How many steps of each does it take to reach the same place?" },
          solution: [`On a wall at distance L the bands are λ × L / d apart: ${mid(place / m)} mm for ${a} nm, and ${mid(place / n)} mm for ${b} nm.`, `Where bands line up, the extra path is a whole number of both wavelengths: m × ${a} = n × ${b}.`, `The smallest whole numbers that work are ${m} and ${n}, because ${m} × ${a} = ${num(m * a)} and ${n} × ${b} = ${num(n * b)}.`, `${m} × ${mid(place / m)} mm = ${num(place)} mm.`],
          sense: "In between, the colors separate. That's why with white light only the middle band is white, and the others have colored edges.",
          proof: () => { const [p, q] = [a, b].map((nm) => wall * Math.tan(rad(walk(gap * 1e-3, nm * 1e-9))) * 1e3); let [i, j] = [1, 1]; while (Math.abs(i * p - j * q) > 0.001 * p) if (i * p < j * q) i++; else j++; return i * p; },
        };
      }
      const f = r.pick([50, 60, 75, 100, 150, 300]), L = 300 / f, q = r.pick([10, 15, 20, 25, 30, 40, 50]), s = round(sin(q), 3), d = L / s;
      return {
        question: `Two antennas run in step at ${f} million cycles per second. The first side beam should point ${q}° away from straight ahead, where sin ${q}° = ${num(s)}. How many meters apart do the antennas have to be? Light travels 300 million m/s.`,
        right: { value: d, why: `One wavelength is 300 ÷ ${f} = ${num(L)} m. The first side beam has one wavelength of extra path, so d = ${num(L)} ÷ ${num(s)} = ${num(d)} m.` },
        wrong: [
          { value: L * s, why: "You multiplied by the sine. But the extra path is only part of d, so d has to be longer than the wavelength.", mistake: "upside-down", work: [`${num(L)} × ${num(s)} = ${num(L * s)} m`] },
          { value: d / 2, why: "With half a wavelength of extra path the waves cancel. That's the first silence, not the first side beam.", mistake: "whole-or-half", work: [`${num(L / 2)} ÷ ${num(s)} = ${num(d / 2)} m`] },
          { value: L / cos(q), why: "You used the cosine. The angle is measured from straight ahead, so it has to be the sine.", mistake: "phase-is-direction", work: [`${num(L)} ÷ ${mid(cos(q))} = ${num(L / cos(q))} m`] },
          { value: L, why: "That's the wavelength. With the antennas that far apart, the first side beam would point along the row, at 90°.", mistake: "stopped-early", work: [`300 ÷ ${f} = ${num(L)} m`] },
        ],
        typed: { unit: "m", hint: "Find the wavelength first. In the direction of the first side beam, how much longer does one path have to be?" },
        solution: [`The wavelength is 300 ÷ ${f} = ${num(L)} m.`, "In the first side beam, one path is exactly one wavelength longer: d sin θ = λ.", `So d = λ / sin θ = ${num(L)} ÷ ${num(s)} = ${num(d)} m.`],
        sense: "To bring the side beam closer to the middle, you'd have to move the antennas farther apart.",
        proof: () => solve((x) => walk(x, L) - q, L * 1.05, L * 12),
      };
    },
  },
  {
    id: "energy-moves", name: "Interference moves energy but never makes any", concept: true,
    spot: "You're asked where the energy from the dark places went, how two sources can give four times the energy, or how much there is in all.",
    teach: [
      "Push your fingers around in a flat tray of sand. A hill grows in one place and a hollow in another, but there's no more and no less sand than before. It has only moved. Two waves do the same with energy. The bright places are the hills, the dark places are the hollows, and the average is the height of the flat sand.",
      "Now let's count. One source alone gives 1 everywhere. Two sources give anything from 0 to 4, depending on the timing. As you go around them the timing goes through many full turns, so the last term, 2AB cos φ, is positive as often as negative. On average it vanishes and leaves 2, so two sources give twice the energy.",
      "One case is different, but the energy still balances. If the two sources are very close together, they're in step in every direction and give 4 everywhere. But then each one is working against the strong field of the other, and its generator has to push twice as hard. That's where the extra energy comes from.",
    ],
    see: {
      demo: { plot: "masts" },
      guess: "Set the masts 3 wavelengths apart, in step. The strength goes up to 4 in several directions. If you cut off the hills and filled the hollows with them, how high would the ground be: 4, about 2, or about 1?",
      saw: "It's about 2.3, so not far from 2. The peaks at 4 and the zeros take turns, and the hills nearly fill the hollows. It isn't exactly 2 because the masts are only a few wavelengths apart. The farther apart they are, the closer it gets.",
    },
    plan: [
      "Is the question about one place, or about everything together?",
      "For one place, add the arrows and square. With two equal sources you can get anything from 0 to 4.",
      "For everything together, whatever the sources send out has to arrive somewhere. Far apart, two sources send out twice as much as one.",
      "If they're close together, ask how hard the generators have to push.",
    ],
    say: {
      ask: "Two loudspeakers play the same tone, and in one corner it's silent. Was the sound destroyed there?",
      points: ["In that corner the two waves push on your ear in opposite ways", "In other places they push together, and it's louder than you'd expect from two", "The energy that's missing here is extra there", "Added up, it's exactly what the two loudspeakers send out"],
      model: "No. In that corner the two waves always push on my ear in opposite ways, so I hear nothing. But in other places they both push the same way, and there it's four times as strong as one loudspeaker, not just twice. What's missing in the corner is extra over there. If I add up the whole room, I get exactly the energy the two loudspeakers send out.",
    },
    step: "Is energy created?",
    before: { lesson: "conservation-of-energy", what: "why energy is never created or lost, only moved" },
    make: fromCases({
      1: [
        (r) => {
          const [what, one] = r.pick([["Two equal radio masts stand many wavelengths apart and run in step", "mast"], ["Two equal loudspeakers stand in an open field, many wavelengths apart, and play the same tone", "loudspeaker"], ["Two equal small antennas stand many wavelengths apart and send in step", "antenna"]] as const);
          return {
            question: `${what}. In some directions the signal is four times as strong as from one ${one} alone. How much energy do the two send out in all, compared with one ${one}?`,
            right: ["Twice as much", "In other directions less arrives, and in some nothing at all, so on average it's twice as much."],
            wrong: [["Four times as much", "That's true only in the strong directions. In between there are silent ones.", "one-place-only"], ["Just as much", "The waves cancel in some directions, but they help each other in others. And two sources use twice the power.", "one-place-only"]],
            solution: [`Two of them, far apart, use twice the power of one ${one} alone.`, "All of that energy has to arrive somewhere, because nothing gets lost in empty space.", "So over all directions together there's twice as much. The 4 in some directions is paid for by the 0 in others."],
            sense: "As you walk around them, 4 and 0 take turns, and 2 is halfway between.",
            because: "Around the pair the delay runs evenly through all angles, and the average of 2 + 2 cos φ over a full turn is 2.",
          };
        },
        (r) => {
          const [where, thing, bright] = r.pick([["Light falls on two fine slits, and there are dark bands on the wall", "light", "bright bands"], ["Two loudspeakers in an open field play the same tone, and far away there are directions where you hear almost nothing", "sound", "loud directions"], ["Two masts run in step, and nothing arrives in the east", "signal", "strong directions"], ["Two sticks dip into a pond in step, and along some lines the water stays still", "wave", "lively places"]] as const);
          return {
            question: `${where}. What happened to the energy of the ${thing} that's missing there?`,
            right: [`It shows up in the ${bright} instead`, "Where the waves meet in step, there's four times as much as from one source, not just twice."],
            wrong: [["It was destroyed when the two waves canceled", "It seems that way if you look only at the quiet places. Look at the others too, and it's all there.", "one-place-only"], ["It's still there, but you can't notice it", "In the quiet places the waves add up to zero at every moment, so there's no energy there to find. It's in the other places.", "one-place-only"]],
            solution: ["In the quiet places the two waves always push against each other, so nothing moves and the energy is zero.", "In other places they always push together. The wave is twice as high, and since the energy goes as the square, there's four times as much.", "Without interference, two sources would give 2 everywhere. The 2 that's missing here is the extra 2 over there."],
            sense: "If energy ever did vanish without a trace, it would be the first time anyone has seen it.",
            because: "If you cover one source, the quiet places come back to life and the lively ones get weaker, so the two belong together.",
          };
        },
        (r) => {
          const u = r.pick([10, 25, 50, 100, 200]);
          return {
            question: `One slit alone brings ${u} units of light to the middle of a wall. Then an equal second slit is opened next to it. The middle is equally far from both. How much light is there now?`,
            right: [`${num(4 * u)} units`, "Both waves arrive in step, so the field is doubled, and the energy goes as the square."],
            wrong: [[`${num(2 * u)} units`, "That's the average over the whole wall. In the middle the two waves always push together.", "adds-energies", [`${u} + ${u} = ${2 * u}`]], [`${num(u)} units`, "The second slit adds its wave there too, and it's in step with the first.", "left-out"]],
            solution: ["The middle is equally far from both slits, so the two waves arrive in step.", "That makes the field twice as large as from one slit.", `The energy goes as the square of the field: 2 × 2 × ${u} = ${num(4 * u)} units.`],
            sense: `Over the whole wall there's only twice as much light. To make up for the bright middle, other places get less than ${num(2 * u)} units, and some get none.`,
            because: "Think of the arrows. Two equal ones pointing the same way are twice as long, and a square with twice the side has four times the area.",
          };
        },
      ],
      2: [
        (r) => {
          const n = r.pick([3, 4, 5, 6, 8, 10]);
          return {
            question: `A row has ${n} equal antennas, many wavelengths apart and running in step. In the strongest direction the energy is ${n * n} times that of one antenna. What is it on average over all directions?`,
            right: [`${n} times that of one`, `Together, ${n} antennas use ${n} times the power, and all of it goes out somewhere.`],
            wrong: [[`${n * n} times that of one`, "That's true only where all the waves arrive in step, and in most directions they don't.", "one-place-only"], ["The same as that of one", `Each antenna sends out its own power, and there are ${n} of them.`, "left-out"]],
            solution: [`In step, the ${n} fields add up to ${n} times the size, so the energy there is ${n} × ${n} = ${n * n}.`, "In other directions the arrows point different ways, and there's less energy, or none.", `Averaged all the way around, the terms with cos φ cancel. That leaves one for each antenna, ${n} in all.`],
            sense: `So the strong beams have to be narrow. All together they take up only about one part in ${n} of the full circle.`,
            because: `The generators know nothing about beams. Far apart, ${n} of them deliver ${n} times the power of one, and no power can appear along the way.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} finds a place where two equal transmitters, far apart and in step, give four times the energy of one. ${who} says: "I put in 2 and get out 4, so I'm gaining energy." What's wrong with that?`,
            right: ["Other places get less than 2 in exchange", "It's a well-chosen place. What's extra there is missing somewhere else, so in all it's still just 2."],
            wrong: [["Nothing, waves in step do make energy", "They only collect it. Walk a little farther, and you'll find places where nothing arrives.", "one-place-only"], ["The meter is wrong, it can only be 2 there", "It really is 4 there. The fields add up to 2, and the energy is the square of that.", "adds-energies"]],
            solution: ["The measurement is right, because in step the field doubles and the energy goes as the square.", "But one place isn't everything. Where the waves arrive half a cycle apart, there's nothing at all.", "Add up all the places, and you get exactly what the two transmitters send out."],
            sense: "A magnifying glass makes a very bright spot too, and nobody thinks it creates sunlight.",
            because: `If ${who} put receivers everywhere at once, the strong ones and the silent ones together would collect twice what one transmitter sends out.`,
          };
        },
        (r) => {
          const cover = r.pick(["a piece of card", "a strip of foil", "a strip of black tape", "a razor blade"]);
          return {
            question: `Light goes through two equal slits, and there are bright and dark bands on the wall. You cover one slit with ${cover}. What happens in the middle of a dark band?`,
            right: ["It gets brighter, since nothing cancels now", "Now the wave from the open slit arrives there alone."],
            wrong: [["It gets even darker, since there's less light", "You're right that less light goes through in all. But here the two waves were canceling each other, and now one of them is gone.", "adds-energies"], ["Nothing, since no light gets there anyway", "Light from each slit did get there. The two waves were just canceling each other.", "not-seen"]],
            solution: ["In a dark band both waves arrive, equally strong and half a cycle apart, so together they give nothing.", "When you cover one slit, only one wave is left, and it gives 1.", "In the bright bands it goes the other way, from 4 down to 1. The whole wall gets half as much light as before."],
            sense: "You take light away, and a place gets brighter. It's hard to explain that unless light is a wave.",
            because: "With one slit alone there are no bands, just an even glow near the middle. So the dark places have to come up to it and the bright ones have to go down.",
          };
        },
      ],
      3: [
        (r) => {
          const [what, near, push] = r.pick([["Two equal antennas", "a hundredth of a wavelength", "field"], ["Two equal loudspeakers with a very low tone", "a small fraction of a wavelength", "pressure"], ["Two equal upright rods", "a fiftieth of a wavelength", "field"]] as const);
          return {
            question: `${what} stand only ${near} apart and run in step, each moving just as it would alone. Now the energy is four times that of one in every direction. Who pays for it?`,
            right: ["The generators, since each has to work harder", `Each one also has to push against the ${push} of the other. With twice the ${push} to push against, keeping up the same motion takes twice the power, and two times two is four.`],
            wrong: [["Nobody, since interference gives extra energy", "It never does. If more comes out everywhere, more must have been put in.", "one-place-only"], ["It can't be, since the average is always 2", "That's true for sources far apart. Here they're in step in every direction, so no place is left that could get less.", "adds-energies"]],
            solution: ["This close together, no direction has a noticeable extra path. The waves are in step everywhere, so the energy is 4 everywhere.", "That means the two generators have to supply 4 as well, not 2.", `Look at one source. Besides its own ${push} it now feels that of the other, which pushes against its motion just as hard.`, "To keep up the same motion, its generator supplies 2 instead of 1. The two together supply 4."],
            sense: "Loudspeaker builders use this. Two low-tone speakers side by side send out up to four times the sound energy of one alone.",
            because: "Switch one off, and right away the other one's generator has only half as much to do. So that's where the extra energy came from.",
          };
        },
        (r) => {
          const [what, do2, push, part] = r.pick([["Two equal antennas", "run", "field", "electrons"], ["Two equal loudspeakers with a very low tone", "play", "pressure", "cone"], ["Two equal upright rods", "run", "field", "electrons"]] as const);
          return {
            question: `${what} stand side by side, much closer than a wavelength, and ${do2} exactly half a cycle apart. Practically nothing arrives in any direction. Where does the energy from the generators go?`,
            right: ["Nowhere, the generators supply hardly any", `Each source gets help from the other. The ${push} of one pushes the ${part} of the other just the way ${part === "cone" ? "it's" : "they're"} already moving.`],
            wrong: [["It's destroyed between the two sources", "Energy never disappears. If none comes out, look at how much was put in.", "one-place-only"], ["It goes out in directions nobody has checked", "This close together, the waves are half a cycle apart in every direction, so there's no direction left.", "one-place-only"]],
            solution: ["The extra path is tiny in every direction, so the two waves are opposite everywhere and cancel.", "Nothing gets out, so in the long run nothing is put in either.", `Alone, each source would have to push against its own ${push}. The opposite ${push} of its neighbor takes that load away.`, "The generators just push energy back and forth. Apart from some heat, they supply nothing."],
            sense: "A loudspeaker without its box acts like that. Its front and back push opposite ways, and the low tones hardly get out.",
            because: "If you slowly pull the two apart, beams appear, and the generators start to supply just as much power as the beams carry away.",
          };
        },
        (r) => {
          const [beam, place] = r.pick([["Two beams that were split from one laser", "in a dark room"], ["Two radio beams in step", "high above the ground"], ["Two trains of water waves", "on a lake"]] as const), who = r.pick(PEOPLE);
          return {
            question: `${beam} cross ${place}. Where they cross there are strong and silent stripes. ${who} stands far beyond the crossing, in one of the two beams, where the other doesn't reach. What does ${who} get?`,
            right: ["Just what this beam brings without the other", "Waves add where they overlap, and then each goes on as if the other had never been there."],
            wrong: [["Less, since part was canceled in the crossing", "What was missing in the silent stripes was in the strong ones right next to them. Nothing was lost.", "one-place-only"], ["More, since the waves made each other stronger", "Only in the strong stripes, and at the expense of the silent ones. Beyond the crossing none of that is left.", "one-place-only"]],
            solution: ["Each beam keeps its own wave, as if the other weren't there. Where both are present, the waves add.", "In the crossing both are present, so some places get more and others get less.", "Beyond it the other wave is zero. Adding zero changes nothing, so there's only the one beam, just as it was."],
            sense: "You see this every day. All the light crossing the street from side to side doesn't disturb your view across it.",
            because: "The strong stripes and the silent ones are equally wide, so just as much energy leaves the crossing as went into it.",
          };
        },
      ],
    }),
  },
  {
    id: "keeping-step", name: "When you see bands and when you don't", concept: true,
    spot: "You have two lamps, two stations or a split wave, and you're asked whether you can see a pattern, or whether to add arrows or energies.",
    teach: [
      "Two drummers on two hills play the same beat. If they both follow one clock, there are places where their beats fall together and others where they alternate, and those places stay put all evening. But if each drummer stops every few seconds and starts again at some random moment, no place stays special. On average it sounds the same everywhere.",
      "The atoms in a lamp are drummers of the second kind. Each one gives a short burst and then starts over at some random moment. So the angle φ between the waves of two lamps jumps at least a hundred million times a second. In R² = A² + B² + 2AB cos φ the last term is positive as often as negative, and what you see is A² + B².",
      "To get bands that stand still, take one wave and split it. When the atom starts over, both halves start over together, and the difference between them stays what it was. That works as long as the extra path is shorter than one burst.",
      "Two transmitters with slightly different frequencies are a case in between. The angle between them doesn't jump but grows steadily, so the bands slide.",
    ],
    see: {
      demo: { plot: "beatloud" },
      guess: "Give both notes the same size, 1, and set the difference to 2 Hz. One of the curves shows the length of the sum arrow where you are. What does it do? And what would you notice if the difference were a hundred million?",
      saw: "It goes from 2 down to 0 and back twice each second, so the energy goes between 4 and 0. If that happened a hundred million times a second, all you could notice is the average, 2. That's how it is with two lamps.",
    },
    plan: [
      "Where do the two waves come from? One source that was split, or two that have nothing to do with each other?",
      "Does φ stay the same for as long as you look? Then add arrows, and there are bands.",
      "Does φ grow steadily? Then the bands slide, by one band for each cycle of difference.",
      "Does φ jump at random? Then add the energies.",
      "With a split wave, is the extra path shorter than one burst?",
    ],
    say: {
      ask: "Why do two slits lit by one lamp give bands, but two lamps don't?",
      points: ["Atoms send out short bursts and start over at random", "With two lamps the delay between the waves keeps jumping", "With one lamp both slits get the same bursts", "So both waves jump at once, and the difference stays the same"],
      model: "Each lamp sends out short bursts that begin at random. With two lamps the waves are in step at one moment and opposite at the next, and that changes a hundred million times a second or more, so I see only the average. If one lamp lights both slits, every burst goes through both. When it jumps, both waves jump together, and the delay between them stays the same. So the bright and dark places stay where they are.",
    },
    step: "When you may forget about interference",
    before: { lesson: "electromagnetic-radiation", what: "two transmitters in step, and two that cancel" },
    make: fromCases({
      1: [
        (r) => {
          const [lamps, one, place] = r.pick([["Two equal flashlights", "flashlight", "the same spot on a wall"], ["Two equal candles", "candle", "a sheet of paper"], ["The two headlights of a car", "headlight", "a garage door"], ["Two equal street lamps", "street lamp", "the road between them"]] as const);
          return {
            question: `${lamps} shine on ${place}. What do you see there?`,
            right: ["The light of one plus the light of the other, without bands", "The delay between their waves jumps far too fast to see, so all you get is the average."],
            wrong: [[`Four times the light of one ${one}, because the fields add up`, "That would be right if they stayed in step. But they're in step at one moment and opposite at the next.", "heights-without-angle"], ["Bright and dark bands, because light is a wave", "It is, and at every instant there is a pattern. But it doesn't hold still for even a millionth of a second.", "strength-not-timing"]],
            solution: ["Countless atoms in each lamp send out short bursts and start over at random.", "So the angle between the two waves keeps jumping, and the term with cos φ is zero on average.", "What's left is the sum of the two energies."],
            sense: "You know this from home. A second lamp gives a room twice as much light, and no corner goes dark.",
            because: "Each lamp uses its own power and knows nothing about the other, and all the light from both has to arrive somewhere.",
          };
        },
        (r) => {
          const [x, y] = r.pick([[3, 4], [2, 3], [2, 5], [3, 5], [4, 5], [1, 3], [5, 6], [2, 4]] as const), [a, b] = [x * x, y * y];
          return {
            question: `One bulb alone brings ${many(a, "unit")} of light to your book, and another bulb alone brings ${b} units. How many do they bring together?`,
            right: [`${a + b} units`, "The waves of two bulbs don't stay in step, so you add the energies."],
            wrong: [[`${(x + y) ** 2} units`, "You added the heights and squared. That's right for waves that stay in step, but these don't.", "heights-without-angle", [`(${x} + ${y})² = ${(x + y) ** 2}`]], [`${(y - x) ** 2} ${(y - x) ** 2 === 1 ? "unit" : "units"}`, "That would be right if they always arrived opposite, but their timing changes constantly.", "heights-without-angle", [`(${y} − ${x})² = ${(y - x) ** 2}`]]],
            solution: [`The formula is R² = A² + B² + 2AB cos φ, here ${a} + ${b} + ${2 * x * y} cos φ.`, "With two bulbs, φ jumps at least a hundred million times a second, so cos φ is zero on average.", `That leaves ${a} + ${b} = ${a + b} units.`],
            sense: `At any one instant it can be anything from ${(y - x) ** 2} to ${(x + y) ** 2}. The average is ${a + b}.`,
            because: "Each bulb uses its own electric power and knows nothing about the other, and all their light arrives somewhere.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), what = r.pick(["two bulbs", "two candles", "two flashlights"]);
          return {
            question: `${who} wants to see dark bands from ${what} and thinks the light is too bright for that. Would it help to dim both?`,
            right: ["No, dimming doesn't bring the waves into step", "It makes the waves lower, but their timing still jumps at random."],
            wrong: [["Yes, weak light shows fine bands better", "There aren't any lasting bands to show, in bright light or in weak light.", "strength-not-timing"], ["Yes, if both are made exactly equal, so that they can cancel", "You need equal size for complete darkness. But without a fixed timing, nothing cancels for longer than an instant.", "strength-not-timing"]],
            solution: ["For bands you need two things, a fixed delay between the waves and waves of similar size.", "Dimming changes only the size.", "The delay between two separate lights still jumps, so the average is still the plain sum."],
            sense: "What would help is a single small light behind two fine slits.",
            because: "In the formula, dimming makes A and B smaller. But the last term disappears because cos φ averages out to zero, and dimming doesn't change that.",
          };
        },
      ],
      2: [
        (r) => {
          const lamp = r.pick(["bulb", "sodium lamp", "candle"]);
          return {
            question: `Two fine slits are a fraction of a millimeter apart. In test 1, one small ${lamp} far behind them lights both. In test 2, each slit gets a ${lamp} of its own. In which test are there bands on the wall?`,
            right: ["Only in test 1, since one light feeds both", "Both slits get the same bursts there, so the difference between their waves stays fixed."],
            wrong: [["In both, since the slits are the same", "The slits do set the paths. But in test 2 the two waves start at random moments, so the delay jumps.", "one-delay"], ["Only in test 2, since there's more light there", "More light doesn't help. What counts is that the two waves stay in step.", "strength-not-timing"]],
            solution: [`A ${lamp} sends out bursts that begin at random.`, "In test 1 each burst goes through both slits. If one wave jumps, the other jumps too, so the only delay between them is the one from the paths.", "In test 2 the two waves have nothing to do with each other. The delay from the start jumps, and the bands jump with it."],
            sense: "This was Young's trick. He didn't use two lights, but one light split in two.",
            because: "The extra paths are the same in both tests. The only thing that differs is whether the two waves come from the same source.",
          };
        },
        (r) => {
          const f = r.pick([90, 95, 100, 104]), n = r.pick([2, 3, 4, 5]), kind = r.pick(["Two transmitters", "Two stations"]);
          return {
            question: `${kind}, each with its own generator, both send at about ${f} million cycles per second, but one of them makes ${n} more cycles each second than the other. You stand still where both are equally strong. What does your meter show?`,
            right: [`The signal swells and fades ${n} times a second`, "The faster one gains one full turn on the other for each cycle of difference, so the bands slide past you."],
            wrong: [["A steady signal, twice as strong as one", "That's the average. But a few changes per second are slow enough for any meter to follow.", "adds-energies"], ["A steady signal, but how strong depends on the place", "That would be right if the frequencies were exactly equal. Here the delay keeps growing.", "one-delay"]],
            solution: [`The delay between the two grows by one full turn for each extra cycle, so by ${n} turns per second.`, "In each turn they're in step once and opposite once.", `So the strength goes from 4 to 0 and back ${n} times a second, as the bands slide past you.`],
            sense: "Two guitar strings that are nearly in tune do the same thing with sound, and players listen for it when they tune.",
            because: `Wait one second. By then one has made ${n} more cycles than the other, so it must have lapped it ${n} times.`,
          };
        },
        (r) => {
          const color = r.pick(["red", "green", "blue", "yellow"]), who = r.pick(PEOPLE);
          return {
            question: `${who} puts the same ${color} glass in front of two bulbs, so that both now give light of the same color. Will there be bands where their light overlaps?`,
            right: ["No, their bursts still begin at random", "They do need the same color, but that isn't enough. The timing has to stay fixed as well."],
            wrong: [["Yes, both waves now have the same length", "They do need the same length. But the delay between them still jumps, and the whole pattern jumps with it.", "strength-not-timing"], ["Yes, but only half as bright as before", "The glass makes them dimmer, but that has nothing to do with whether they stay in step.", "strength-not-timing"]],
            solution: ["The glass lets through only waves of about one length.", "But they still come in short bursts from countless atoms, and each burst begins at a random moment.", "So the angle between the waves of the two bulbs keeps jumping, and only the plain sum is left."],
            sense: `One small bulb with ${color} glass and two fine slits would show bands. Two bulbs don't.`,
            because: "The glass only takes something away. It can't tell an atom in one bulb when an atom in the other has started.",
          };
        },
      ],
      3: [
        (r) => {
          const ns = r.pick([1, 2, 3, 5, 10]), long = round(0.3 * ns, 4), ok = r.chance(0.5), D = ok ? r.pick([0.01, 0.02]) * long : r.pick([2, 3, 5]) * long;
          return {
            question: `A lamp sends out bursts that last about ${ns} ${ns === 1 ? "billionth" : "billionths"} of a second. Its light is split into two beams that meet again on a screen. One path is ${span(D)} longer than the other. Are there steady bands?`,
            right: ok ? ["Yes, both halves of a burst overlap", `A burst is ${span(long)} long, and the extra path is much shorter. So the two halves run side by side nearly all of the time.`] : ["No, the halves of a burst don't overlap", `A burst is ${span(long)} long, and the extra path is longer. When the late half arrives, the early half is already over, so it meets a different burst.`],
            wrong: [ok ? ["No, a lamp can never give any bands", "Two lamps can't. But one light that was split can, as long as the two halves of a burst still meet.", "not-seen"] : ["Yes, the light was split from one lamp", "Splitting is needed, but the two halves also have to meet. Here one is late by more than a whole burst.", "one-delay"], [ok ? "No, the bursts begin at random" : "Yes, if both beams are equally strong", ok ? "They do. But both beams make the same jump, so the difference stays fixed." : "Equal size only makes the dark places darker. Without a fixed delay there aren't any.", "strength-not-timing"]],
            solution: [`In ${ns} ${ns === 1 ? "billionth" : "billionths"} of a second light travels ${span(long)}, so that's how long a burst is in space.`, `The longer path makes one beam arrive ${span(D)} behind the other.`, ok ? "That's only a small part of the burst. So each half meets its own twin, and the delay between them is always the same." : "That's more than the whole burst. So each half meets part of some other burst, which began at random.", ok ? "The bands stand still." : "The delay jumps with every burst, and all you see is the plain sum."],
            sense: "With a laser, the unbroken wave can be kilometers long. That's one reason lasers show interference so easily.",
            because: ok ? "Shorten the longer path until the two are equal, and there have to be bands. A path difference so much shorter than the burst hardly changes that." : "Take an extreme case, a delay of a whole minute. Nobody would expect a burst from now to stay in step with one from a minute ago.",
          };
        },
        (r) => {
          const lamps = r.pick(["two bulbs", "two small lamps", "two candles"]);
          return {
            question: `Imagine a camera so fast that neither wave has time to jump while it takes a picture, and enough light for it. It photographs a screen where the light of ${lamps} of the same color overlaps. What could one of these pictures show?`,
            right: ["Bands, but on the next picture they're somewhere else", "In such a short time the delay doesn't change, so the camera catches the pattern of that instant."],
            wrong: [["No bands, because light from two lamps doesn't interfere", "It does, at every instant. We just can't follow it, because our eyes average over millions of jumps.", "not-seen"], ["Bands that are the same on every picture", "The bursts begin at random, so by the next picture the delay is a new one.", "one-delay"]],
            solution: ["The angle φ jumps to a new value at least a hundred million times a second, but between two jumps it stays the same.", "The camera takes its picture between two jumps. With a fixed φ there are bands, and the picture shows them.", "The next picture has a different φ, so the bands are there again, but shifted. If you put many pictures on top of each other, it all evens out."],
            sense: "With two lasers, whose waves stay regular for longer, people really have photographed short-lived bands like these.",
            because: "R² = A² + B² + 2AB cos φ is true at every instant. Only the average over many jumps wipes out the last term.",
          };
        },
        (r) => {
          const n = r.pick([10, 20, 100, 1000]), N = num(n * n);
          return {
            question: `In a short piece of antenna, ${num(n)} electrons move exactly in step. In a hot wire, ${num(n)} atoms shine, each at random times. How many times the energy of a single one do you get from each?`,
            right: [`${N} times from the antenna, ${num(n)} times from the wire`, "In step, the arrows add before you square. At random, only the energies add."],
            wrong: [[`${num(n)} times from the antenna, ${num(n)} times from the wire`, "You're right about the wire. But in the antenna all the fields point the same way at every moment.", "adds-energies"], [`${N} times from the antenna, ${N} times from the wire`, "You're right about the antenna. But the atoms in the wire aren't in step, so the terms with cos φ cancel.", "heights-without-angle"]],
            solution: [`In step, ${num(n)} equal arrows in one line make a field ${num(n)} times as large.`, `The energy is the square: ${num(n)} × ${num(n)} = ${N}.`, `At random, the angles between the arrows keep changing, so on average only the ${num(n)} squares are left. That makes ${num(n)}.`],
            sense: "That's why an antenna, with countless electrons in step, can be heard across a continent. In a laser the atoms are brought into step too.",
            because: "Each electron in the antenna moves in the field of all the others, so the generator has to work that much harder. Nothing does that for a hot atom, so it gives only its own share.",
          };
        },
      ],
    }),
  },
];

export const coach: LessonCoach = {
  lesson: "interference", mistakes, ideas,
  questions: {
    // A radio wave is 12 m long. You stand 3 m farther from the mast than a friend does.
    ls5d9g: {
      idea: "how-far-behind", level: 1,
      typed: [
        { value: 0.25, why: "That's the fraction of a full turn. To get degrees, multiply it by 360.", mistake: "stopped-early", work: ["3 ÷ 12 = 0.25"] },
        { value: 1440, why: "The fraction is upside down. You're less than one wavelength farther out, so it has to be less than a full turn.", mistake: "upside-down", work: ["12 ÷ 3 = 4", "4 × 360 = 1,440"] },
        { value: 45, why: "You counted a whole wavelength as 180°. That only takes you from a crest to a trough. From crest to crest it's 360°.", mistake: "left-out", work: ["0.25 × 180 = 45"] },
        { value: 1.57, why: "That's right in radians, but the question asks for degrees.", mistake: "lost-units", work: ["0.25 × 6.28 = 1.57"] },
      ],
      solution: ["The wave repeats after every wavelength, so 12 m farther out puts you one full turn behind, 360°.", "You're 3 m farther out, which is 3 ÷ 12, a quarter of a wavelength.", "A quarter of 360° is 90°."],
      sense: "When your friend has a crest, the field where you are is exactly zero. Your crest comes a quarter of a cycle later.",
    },
    // A small transmitter sends out 100 watts equally in all directions.
    f5h8dz: {
      idea: "spread-energy", level: 1,
      typed: [
        { value: 31.8, why: "You spread the power over a flat disk, π r². But it goes out to all sides, up and down too, and a sphere has four times that area.", mistake: "wrong-area", work: ["π × 1,000² = 3.14 × 10⁶ m²", "100 ÷ (3.14 × 10⁶) = 3.18 × 10⁻⁵ W"] },
        { value: 100, why: "You divided by r² and left out the 4π. The sphere's area is more than 12 times as large as that.", mistake: "left-out", work: ["100 ÷ 1,000² = 10⁻⁴ W"] },
        { value: 7960, why: "You divided by the distance only once. The area of a sphere goes as the square of the distance.", mistake: "height-for-energy", work: ["100 ÷ (12.57 × 1,000) = 0.00796 W"] },
        { value: 7.96e-6, why: "That's in watts. A microwatt is a millionth of a watt, so you need a million times as many.", mistake: "lost-units", work: ["100 ÷ (1.257 × 10⁷) = 7.96 × 10⁻⁶ W"] },
      ],
      solution: ["Nothing gets lost along the way, so all of the 100 W passes through a sphere with a radius of 1 km around the transmitter.", "Its area is 4π r² = 12.57 × 1,000² = 12.57 million m².", "Each square meter gets 100 ÷ 12,570,000 = 0.00000796 W.", "A millionth of a watt is a microwatt, so that's 7.96 µW."],
      sense: "At 10 km it's 100 times less, 0.08 µW, and a radio can still pick it up.",
    },
    // Now put the masts a quarter of a wavelength apart, and let the eastern one run a quarter of a cycle late.
    "18ljj18": {
      idea: "start-and-way", level: 2, options: [{ mistake: "wrong-side", work: ["90° + 90° = 180°"] }, { mistake: "one-delay" }, null],
      solution: ["Follow the wave from the eastern mast. At the start it's a quarter of a cycle behind.", "You're to the east, so the eastern mast is the nearer one. The other wave has a quarter of a wavelength farther to go, and that costs it a quarter of a cycle.", "So both waves are a quarter of a cycle late, each for its own reason, and they arrive in step.", "In step, the field is doubled, and the energy goes as the square: 4."],
      sense: "To the west the late mast is also the far one. There a quarter and a quarter make a half, and you get nothing. The energy that doesn't go west goes east.",
    },
    // Two waves of heights 3 and 5 arrive 60° apart in phase.
    "5slvw1": {
      idea: "arrow-sum", level: 1,
      typed: [
        { value: 8, why: "You added the heights. That's right only when both waves reach their crests at the same moment.", mistake: "heights-without-angle", work: ["3 + 5 = 8"] },
        { value: 49, why: "That's R², the energy. The height is its square root.", mistake: "height-for-energy", work: ["9 + 25 + 15 = 49"] },
        { value: 5.83, why: "You added only the squares. The last term, 2AB cos φ, is missing, and it would be zero only at 90°.", mistake: "adds-energies", work: ["9 + 25 = 34", "√34 = 5.83"] },
        { value: 6.442, why: "The last term has a 2 in front, because A times B shows up twice when you square the sum.", mistake: "left-out", work: ["9 + 25 + 3 × 5 × 0.5 = 41.5", "√41.5 = 6.44"] },
      ],
      solution: ["Think of two arrows, 3 and 5 long, with 60° between them. We want the length of their sum.", "The formula for that is R² = A² + B² + 2AB cos φ.", "R² = 9 + 25 + 2 × 3 × 5 × 0.5 = 9 + 25 + 15 = 49.", "The height is the root: √49 = 7."],
      sense: "It has to be between 5 − 3 = 2 and 5 + 3 = 8. At 60° the two are still fairly well in step, so 7 is close to the top.",
    },
    // One mast alone gives a strength of 1 in every direction. You put up a second one many wavelengths away.
    y313iu: {
      idea: "energy-moves", level: 2, options: [{ mistake: "adds-energies" }, null, { mistake: "one-place-only" }],
      solution: ["Two masts use twice the power of one, and all of it goes out, so the average over all directions is 2.", "Where the waves arrive in step the field is doubled, and the strength is 4.", "If some directions are above the average, others have to be below it.", "Where the extra path is half a wavelength, the waves cancel, and there's nothing at all."],
      sense: "In 1 + 1 + 2 cos φ you can get anything from 0 to 4, and the average is 2.",
    },
    // Two equal masts stand half a wavelength apart and run in step. 30° away from straight ahead.
    "1mhtbjf": {
      idea: "any-direction", level: 2,
      typed: [
        { value: 3.73, why: "You put the direction, 30°, into the cosine. What belongs there is φ, how far one wave is behind the other, and that's 90°.", mistake: "phase-is-direction", work: ["2 × (1 + cos 30°) = 3.73"] },
        { value: 1.414, why: "That's the height of the wave. The strength is its square.", mistake: "height-for-energy", work: ["√2 = 1.41"] },
        { value: 0, why: "You used the whole half wavelength as the extra path. That's right only along the row. At 30° it's half of that.", mistake: "one-place-only", work: ["φ = 180°, so 2 × (1 − 1) = 0"] },
        { value: 1, why: "You lost the 2 in front. Straight ahead you'd get 2 that way, and there it has to be 4.", mistake: "left-out", work: ["1 + cos 90° = 1"] },
      ],
      solution: ["The extra path is d sin θ. Since d is half a wavelength and sin θ = 0.5, that's a quarter of a wavelength.", "A whole wavelength is worth 360°, so a quarter makes φ = 90°.", "For equal waves the strength is 2 (1 + cos φ), and cos 90° = 0.", "2 × (1 + 0) = 2."],
      sense: "Straight ahead it's 4, and along the row it's 0. At 30° you're in between.",
    },
    // Two sources are 2 wavelengths apart. The first side beam is where one path is 1 wavelength longer.
    "1glzpzf": {
      idea: "beam-angles", level: 1,
      typed: [
        { value: 45, why: "You took half of 90°. But the angle isn't proportional to the sine, which already reaches one half at 30°.", mistake: "even-angle", work: ["½ × 90 = 45"] },
        { value: 0.5, why: "That's the sine. The question asks for the angle that goes with it.", mistake: "stopped-early", work: ["1 / 2 = 0.5"] },
        { value: 60, why: "That's the angle with a cosine of one half. It's measured from the row, not from straight ahead.", mistake: "phase-is-direction", work: ["cos 60° = 0.5"] },
        { value: 14.48, why: "That's where the extra path is half a wavelength. The waves cancel there, so it's a silent direction.", mistake: "whole-or-half", work: ["sin θ = 0.5 / 2 = 0.25"] },
      ],
      solution: ["A beam needs a whole wavelength of extra path, so d sin θ = λ.", "The sources are 2 wavelengths apart, which makes sin θ = 1/2.", "The angle with a sine of one half is 30°."],
      sense: "The next beam has two wavelengths of extra path, so sin θ = 1 and it points along the row, at 90°. In even steps it would have been at 60°.",
    },
    // Two ordinary light bulbs shine on a wall. Why don't you see dark bands?
    "103ne7s": {
      idea: "keeping-step", level: 1, options: [null, { mistake: "not-seen" }, { mistake: "strength-not-timing" }],
      solution: ["For dark bands, the delay between the two waves has to stay the same for as long as you look.", "The atoms in each bulb send out short bursts that begin at random. So the delay between the two bulbs jumps at least a hundred million times a second.", "The pattern jumps along with it. Your eye takes the average, and there the term with cos φ is zero.", "What's left is the light of one bulb plus the light of the other."],
      sense: "Split the light of one small bulb with two fine slits, and you'll see bands.",
    },
  },
};
