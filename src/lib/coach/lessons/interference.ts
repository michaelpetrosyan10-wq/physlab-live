/** The coach for "Interference". */
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "adds-energies", habit: "adding", name: "Added the energies, not the arrows",
    thinking: "Two lamps give twice the light of one. That is what you see every evening, so with two waves you added two amounts, the way it goes with lamps, apples and money.",
    why: [
      "Drop two stones into a still pond. Where the rings cross, there are spots where the water hardly moves, though both rings run through them. If amounts were all that counts, two rings could never make a quiet spot.",
      "What adds up at each moment is the height of the water, or the field, with its sign. Up and up makes more, up and down makes less. The energy comes afterwards, as the square of the sum.",
    ],
    fix: "Add the waves first, as arrows with their timing. Square at the very end. Add plain energies only when the timing keeps jumping about.",
    always: "First add the arrows, then square.",
  },
  {
    id: "heights-without-angle", habit: "adding", name: "Added heights without their angle",
    thinking: "The two heights stand there as plain numbers, so you added them, or took one from the other. That is right for waves exactly in step or exactly opposite, and those are the cases that one remembers.",
    why: [
      "Take two waves of height 1, a third of a turn apart. When the first is at its crest, the second stands at −0.5. The highest that both together ever reach is just 1. Not 2, and not 0.",
      "Draw it: lay two equal arrows tip to tail, the second one turned by 120° from the first. The sum is the arrow that closes the triangle, and all three sides are equal.",
    ],
    fix: "Look for the angle between the waves before you add. Then use R² = A² + B² + 2AB cos φ, or a sketch with two arrows.",
    always: "Two heights are worth nothing without the angle between them.",
  },
  {
    id: "height-for-energy", habit: "scaling", name: "Took the height for the energy",
    thinking: "A higher wave is a stronger wave, so height, field and energy seem to be the same thing in other words. Then a square is left out, or a root.",
    why: [
      "Push a swing twice as hard. In the same time it also goes twice as far while you push. Work is force times distance, so it takes in four times the energy.",
      "The spheres around a sender say the same. Twice as far out the field is half as strong. If the energy were half as well, four times the area would carry twice the energy, out of nothing.",
    ],
    fix: "Write down whether the question asks for a height, that is a field, or for an energy, also called strength. Between the two there is a square.",
    always: "Height or energy? One is the square of the other.",
  },
  {
    id: "one-place-only", habit: "part", name: "Took one place for the whole",
    thinking: "You looked at one direction, one side or one part of the whole, and what you found there is right. It is easy to go on as if it held everywhere, or to forget that there is something else to look at.",
    why: [
      "Stand in the bright beam of a lighthouse and say how much light it sends out. If you think that the beam goes in all directions, your number is far too large.",
      "With two senders it is the same. Four times the energy in one direction is true. All around them it is only twice, because other directions get less.",
    ],
    fix: "Walk once around the whole thing in your mind: the front, both sides, the back, and the sources in the middle. Then say what you know about each.",
    always: "Walk once all the way around before you say how much.",
  },
  {
    id: "one-delay", habit: "part", name: "Counted only one of the two delays",
    thinking: "A wave can be late because it was sent late, or because it has farther to go. You saw one of the two and worked with it correctly. The other one stands in another sentence of the question.",
    why: [
      "A train leaves 10 minutes late and is held up for another 20 on the way. Your friend at the station waits 30 minutes, whatever the timetable says about each of the two.",
      "Two masts at the same place that start half a cycle apart cancel in every direction. Move them half a wavelength apart, and along their line they add. Nobody touched the start. The way made the difference.",
    ],
    fix: "Make two short lines for each wave: late at the start by so much, late on the way by so much. Then add them.",
    always: "Late at the start, late on the way: write down both.",
  },
  {
    id: "wrong-side", habit: "direction", name: "Lost which way it counts",
    thinking: "All your sizes are right, and one of them went in with the wrong sign: a delay that has to be taken away and not added, or a cosine that is below zero. On paper a number looks the same whether it helps or holds back.",
    why: [
      "Two runners race to you. The one who starts 5 seconds late stands 5 seconds closer to you. They arrive together. Walk over to the other side, and the late one is also the far one. There it comes 10 seconds later.",
      "Nothing about the runners has changed, only your place. So the same two masts can be loud on one side and silent on the other.",
    ],
    fix: "Follow one wave. Starting late and going far both put it behind. Being nearer puts it ahead. And beyond 90° the cosine is below zero.",
    always: "Ask of every number: does it help, or does it hold back?",
  },
  {
    id: "phase-is-direction", habit: "names", name: "Took one angle for another",
    thinking: "There are several angles here. One says in which direction you look, counted from straight ahead or from the row. Another says how far one wave is behind the other, and in a sketch of arrows even half of it turns up. All of them are in degrees, so they change places easily.",
    why: [
      "Put the masts 100 wavelengths apart, stand straight ahead, and walk around them by one degree. The direction changes by 1°, but one path gets longer by nearly 2 wavelengths, so the waves slip by more than 600°.",
      "And test the sine at its ends. Straight ahead you are equally far from both, so there the extra path must be zero. The sine of 0° is 0. The cosine of 0° is 1, so it cannot be right for an angle counted from straight ahead.",
    ],
    fix: "Give the angles two names. θ is where you look, φ is how far one wave is behind. The way from θ to φ always goes through the extra path.",
    always: "θ is a direction, φ is a delay. Between them lies the extra path.",
  },
  {
    id: "even-angle", habit: "scaling", name: "Let the angle grow evenly",
    thinking: "If the first beam stands at some angle, the second should stand at twice that angle, and half of the sine should be half of a right angle. Up to about 10 degrees that is nearly so.",
    why: [
      "The sine of 30° is one half, and the sine of 90° is one. Twice the sine is three times the angle.",
      "Or look at the edge. With two sources 2 wavelengths apart, the beams stand at 0°, 30° and 90°. If they came evenly, there would be one at 60°, where in truth the extra path is 1.73 wavelengths.",
    ],
    fix: "Work with the sine to the very end. It is the sine that goes in even steps. Turn it into an angle only as the last step.",
    always: "Even steps belong to the sine, not to the angle.",
  },
  {
    id: "wrong-area", habit: "picture", name: "Spread it over the wrong shape",
    thinking: "On paper the waves are drawn as rings, so you spread the energy over a circle or a disk. The picture is flat. The real waves go up and down as well.",
    why: [
      "Imagine a balloon around a lamp. All the light has to pass through its skin, whatever the direction. The skin of a ball with radius r is 4π r², four times as much as a flat disk of that radius.",
      "Try it with an orange. Draw four circles as large as its cut face, and its peel just covers all four of them.",
    ],
    fix: "Ask which surface all the energy has to pass. For a source that sends in all directions it is a whole sphere, 4π r².",
    always: "In all directions means a whole sphere: 4π r².",
  },
  {
    id: "not-seen", habit: "viewpoint", name: "Not seen, so not happening",
    thinking: "There is no pattern on the wall, so it is natural to say that nothing of the kind is going on. For most things in daily life, what does not show up is not there.",
    why: [
      "Look at a fan that runs. You see a gray disk and no blades. The blades are there all the time, only too fast for your eye. A flash photograph shows them.",
      "The bands from two lamps are like that. At every instant there is a pattern, but it jumps at least a hundred million times a second. With steady lasers and fast detectors such bands have been caught.",
    ],
    fix: "Ask how long a pattern would have to hold still for you to see it, and how long it does.",
    always: "Ask how long the pattern holds still, not whether it is there.",
  },
  {
    id: "strength-not-timing", habit: "cause", name: "Looked at everything but the timing",
    thinking: "Bright or weak, red or blue, one lamp or two: these are the things that you notice first. So you looked there for the reason. The timing of the waves is what decides, and it cannot be seen.",
    why: [
      "Two people clap. If they clap together, you hear it. If each claps at random, you hear only a noise, however hard they clap. Clapping more softly does not bring them together.",
      "It is the same with waves. To cancel or to add, one must know when the other swings. A dimmer changes the size of the wave and not its timing.",
    ],
    fix: "For every question about bands, ask first: is there a fixed delay between the two waves? Only then ask how strong they are.",
    always: "First the timing. The strength comes second.",
  },
  {
    id: "whole-or-half", habit: "everyday", name: "Mixed up whole and half cycles",
    thinking: "Whole and half wavelengths stand close together in the text and change places easily. Besides, it is natural to think that a wave fits worse and worse the later it comes. With people who come to dinner it is like that.",
    why: [
      "Two clocks strike every hour. Set one of them back by a whole hour, and they strike together again. Set it back by half an hour, and they never do.",
      "A wave repeats too. One cycle late puts crest on crest again, and so do two or five. The worst fit is at a half, at one and a half, and so on.",
    ],
    fix: "Leave out the whole cycles before you judge. Only what is left over counts: nothing means in step, a half means opposite.",
    always: "Throw away whole cycles first, and look at the rest.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction over",
    thinking: "You had the right two numbers and divided them the other way around. With wavelengths and distances both ways give a number that looks possible.",
    why: [
      "Make one of them huge. The farther apart the sources are, the closer together the beams. If your way sends the beams apart, it is upside down.",
      "Or count. How many wavelengths of 2 m fit into 6 m? Three. If you get a third, you have asked how many times the 6 m fit into the wave.",
    ],
    fix: "Say the fraction in words: how many wavelengths fit into the extra path? Then the wavelength belongs below.",
    always: "Say in words what fits into what.",
  },
  {
    id: "lost-units", habit: "units", name: "Lost a unit or a power of ten",
    thinking: "Meters, millimeters and nanometers, degrees and radians, watts and microwatts all meet in one question. Your way was right, and one of them slipped through.",
    why: [
      "Light waves are about half a thousandth of a millimeter long. If yours come out as long as a grain of sand, a power of ten is missing.",
      "A calculator can stand on degrees or on radians. One radian is about 57 degrees. So a cosine taken in the wrong setting can come out as anything, even with the wrong sign.",
    ],
    fix: "Turn all lengths into meters before you start, and look at the setting of your calculator before every sine or cosine.",
    always: "Meters first, and look at the angle setting.",
  },
  {
    id: "left-out", habit: "part", name: "Left one factor out",
    thinking: "The way was right, and one piece of the formula did not make it onto the paper: a 2 in front, a 4π, one of the waves, a number from the question, or the limit that it sets.",
    why: [
      "Test the formula in a case that you know by heart. Two equal waves in step must give 4. If yours gives 2 or 3, a piece is missing.",
      "Such a test takes ten seconds. It works for every formula with a case in it that you can solve in your head.",
    ],
    fix: "Before you use a formula, try it on the easiest case: in step, straight ahead, or at a distance of 1.",
    always: "Try the formula on the easiest case first.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you found is right, and you need it. But it is a number from the middle of the way: a sine and not yet an angle, a square and not yet a height, a share and not yet a size.",
    why: [
      "The size gives it away. A sine is never larger than 1, so 0.5 is hardly a direction in degrees. It says where to look for it.",
      "The square of a height is no height. If two waves of 3 and 5 gave 49, the sum would be six times higher than both together.",
    ],
    fix: "Say what your number is. Then read the last sentence of the question once more.",
    always: "Name your number, then read the last sentence again.",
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
    spot: "Two places or two paths differ by some length, and the question asks by how much one wave lags behind the other. Or a wave is given as a formula.",
    teach: [
      "Two children sit on a turning merry-go-round, one a quarter of the way around behind the other. Whatever the first one does, the second does a moment later, always 90 degrees behind. A long row of children around the ring is a picture of a wave: everybody goes around in the same way, each one a little behind the one before.",
      "On the way of a wave the distance decides how far behind you are. One whole wavelength farther out is one full turn behind, 360°. Half a wavelength is 180°. So take the extra distance, ask what part of a wavelength it is, and take that part of 360°.",
      "Whole turns do not show. Someone who is 450° behind is 90° behind, for one full turn brings you back to the same place.",
      "In E = E₀ cos(ω t − k r) both are already counted in radians. ω says how much the wave turns in each second, k how much in each meter. Later puts it ahead, farther away puts it behind. One turn is 6.28 radians.",
    ],
    see: {
      demo: { plot: "emwave" },
      guess: "At 100 MHz the wave is 3 m long. The first crest stands at 0.75 m. What do you find at 1.5 m, 2.25 m and 3.75 m? Say it first in degrees behind the crest.",
      saw: "0.75 m farther is 90° behind, and there the field is zero. At 2.25 m it is 180° behind, a trough. At 3.75 m it is 360° behind, and that is a crest again.",
    },
    plan: [
      "Find the length of one wave. From a frequency: speed ÷ frequency.",
      "Divide the extra distance by the wavelength. That is the number of turns.",
      "Leave out whole turns if the question allows it.",
      "Multiply by 360° for degrees, or by 2π for radians.",
    ],
    say: {
      ask: "You stand 5 m farther from a radio mast than I do, and yet our waves are exactly in step. How can that be?",
      points: ["Your wave left the mast earlier than mine", "What counts is how many wavelengths the 5 m are", "If they are a whole number of wavelengths, you are whole turns behind", "Whole turns do not show, for each cycle is like the one before"],
      model: "My wave had 5 m farther to go, so I feel an older piece of the wave than you do. But the wave repeats itself after each wavelength. If the 5 m are exactly one wavelength, or five waves of 1 m, then I am a whole number of turns behind. The crest that reaches me now is an older one, but it is a crest, just like yours.",
    },
    step: "Ahead and behind",
    before: { lesson: "electromagnetic-radiation", what: "why the news of a shaking charge comes late, and what a wavelength is" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [what, lengths] = r.pick([["A radio wave is", [6, 8, 9, 12, 15, 18, 20, 24, 30, 36, 40, 60, 90, 120]], ["The waves on a lake are", [2, 3, 4, 6]], ["The waves of a low note are", [2, 2.4, 3, 4, 6]], ["The waves of a small sender are", [0.6, 1.2, 1.8, 2.4]]] as const), L = r.pick(lengths), turnPart = r.pick([1 / 12, 1 / 8, 1 / 6, 1 / 4, 1 / 3, 3 / 8, 1 / 2, 5 / 8, 2 / 3, 3 / 4, 5 / 6]), x = round(L * turnPart, 6), deg = 360 * turnPart, from = what.includes("lake") ? "the boat that makes them" : what.includes("note") ? "the loudspeaker" : "the sender";
        if (Math.abs(x * 1000 - Math.round(x * 1000)) > 1e-6) return null;
        if (r.chance(0.65)) return {
          question: `${what} ${num(L)} m long. Your place is ${num(x)} m farther from ${from} than your friend's. By how many degrees is your wave behind?`,
          right: { value: deg, why: `${num(x)} ÷ ${num(L)} = ${mid(turnPart)} of a wavelength, and that part of 360° is ${num(deg)}°.` },
          wrong: [
            { value: turnPart, why: "That is the part of a full turn. In degrees a full turn has 360.", mistake: "stopped-early", work: [`${num(x)} ÷ ${num(L)} = ${mid(turnPart)}`] },
            { value: 360 / turnPart, why: "The fraction is upside down. Ask how many wavelengths fit into the extra way, not the other way around.", mistake: "upside-down", work: [`${num(L)} ÷ ${num(x)} = ${mid(1 / turnPart)}`, `${mid(1 / turnPart)} × 360 = ${num(360 / turnPart)}`] },
            { value: 2 * Math.PI * turnPart, why: "That is in radians. The question asks for degrees.", mistake: "lost-units", work: [`${mid(turnPart)} × 6.28 = ${num(2 * Math.PI * turnPart)}`] },
            { value: 180 * turnPart, why: "You gave a whole wavelength only 180°. That is half a turn, from a crest to a trough.", mistake: "left-out", work: [`${mid(turnPart)} × 180 = ${num(180 * turnPart)}`] },
          ],
          typed: { unit: "°", hint: `One whole wavelength is a full turn. What part of ${num(L)} m is ${num(x)} m?` },
          solution: [`One wavelength farther means one full turn behind, 360°.`, `The extra way is ${num(x)} ÷ ${num(L)} = ${mid(turnPart)} of a wavelength.`, `${mid(turnPart)} × 360° = ${num(deg)}°.`],
          sense: deg === 180 ? "Half a turn behind: when your friend has a crest, you have a trough." : deg < 180 ? "Less than half a wavelength, so less than 180°." : "More than half a wavelength, so more than 180°.",
          proof: () => { let gone = 0, behind = 0; while (gone < x - 1e-9) { gone += L / 7200; behind += 0.05; } return behind; },
        };
        return {
          question: `${what} ${num(L)} m long. Your wave is ${num(deg)}° behind your friend's, less than one full turn. How many meters farther from ${from} are you?`,
          right: { value: x, why: `${num(deg)} of 360 degrees is ${mid(turnPart)} of a turn, and that part of ${num(L)} m is ${num(x)} m.` },
          wrong: [
            { value: turnPart, why: "That is the part of a wavelength. Now take this part of the length.", mistake: "stopped-early", work: [`${num(deg)} ÷ 360 = ${mid(turnPart)}`] },
            { value: L / turnPart, why: "The fraction is upside down. Less than a full turn must be less than a whole wavelength.", mistake: "upside-down", work: [`${num(L)} × 360 ÷ ${num(deg)} = ${num(L / turnPart)}`] },
            { value: 2 * x, why: "You divided by 180°. But from crest to crest it is a full turn, 360°.", mistake: "left-out", work: [`${num(L)} × ${num(deg)} ÷ 180 = ${num(2 * x)}`] },
          ],
          typed: { unit: "m", hint: "Which part of a full turn is it? The same part of the wavelength lies between you." },
          solution: ["A full turn of 360° belongs to a whole wavelength.", `${num(deg)}° is ${num(deg)} ÷ 360 = ${mid(turnPart)} of a turn.`, `So you are ${mid(turnPart)} × ${num(L)} = ${num(x)} m farther away.`],
          sense: `It must be less than one wavelength, ${num(L)} m, and it is.`,
          proof: () => { let behind = 0, gone = 0; while (behind < deg - 1e-9) { behind += 0.05; gone += L / 7200; } return gone; },
        };
      }
      if (level === 2) {
        const f = r.pick([20, 25, 30, 50, 60, 75, 100, 120, 150]), L = 300 / f;
        if (r.chance(0.5)) {
          const x = r.pick([0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3, 4, 5]), turns = x / L, deg = 360 * turns;
          if (turns > 0.95 || turns < 0.05) return null;
          return {
            question: `A sender makes ${f} million cycles a second. Two receivers stand in a line with it, one ${num(x)} m behind the other. By how many degrees is the wave at the farther one behind? Light goes 300 million m/s.`,
            right: { value: deg, why: `One wave is 300 ÷ ${f} = ${num(L)} m long. The extra ${num(x)} m is ${mid(turns)} of that, and ${mid(turns)} × 360° = ${num(deg)}°.` },
            wrong: [
              { value: turns, why: "That is the part of a full turn. In degrees a full turn has 360.", mistake: "stopped-early", work: [`${num(x)} ÷ ${num(L)} = ${mid(turns)}`] },
              { value: 360 * (L / x), why: "The fraction is upside down. Ask what part of a wavelength the extra way is.", mistake: "upside-down", work: [`${num(L)} ÷ ${num(x)} × 360 = ${num((360 * L) / x)}`] },
              { value: (360 * x * 300) / f, why: "You took the frequency divided by 300 for the wavelength. It is the other way around.", mistake: "upside-down", work: [`${f} ÷ 300 = ${mid(f / 300)} m`, `${num(x)} ÷ ${mid(f / 300)} × 360 = ${num((360 * x * 300) / f)}`] },
              { value: 2 * Math.PI * turns, why: "That is in radians. The question asks for degrees.", mistake: "lost-units", work: [`${mid(turns)} × 6.28 = ${num(2 * Math.PI * turns)}`] },
            ],
            typed: { unit: "°", hint: "First the length of one wave, speed divided by frequency. Then compare the extra way with it." },
            solution: [`The wavelength is the speed divided by the frequency: 300 ÷ ${f} = ${num(L)} m.`, `The extra way is ${num(x)} ÷ ${num(L)} = ${mid(turns)} wavelengths.`, `Each wavelength is a full turn, so ${mid(turns)} × 360° = ${num(deg)}°.`],
            sense: `Check it with the clock. One cycle takes ${num(1000 / f)} billionths of a second, and light needs ${num((x / 300) * 1000)} of them for the extra way. That is the same part of a turn.`,
            // Another way: by the clock. How long does the wave need for the extra way, and how far does it turn in that time?
            proof: () => { const late = x / 3e8, w = 360 * f * 1e6; return w * late; },
          };
        }
        const [what, len] = r.pick([["radio wave", 4], ["radio wave", 5], ["radio wave", 10], ["radio wave", 12], ["microwave", 0.12], ["microwave", 0.03]] as const), whole = r.pick([1, 2, 3, 4, 5]), rest = r.pick([0.25, 0.5, 0.75, 0.1, 0.2]), x = round(len * (whole + rest), 6), deg = 360 * rest;
        return {
          question: `A ${what} is ${num(len)} m long. On the way to you it takes two paths, and one of them is ${num(x)} m longer. By how many degrees is that wave behind the other? Leave out full turns.`,
          right: { value: deg, why: `${num(x)} ÷ ${num(len)} = ${num(whole + rest)} wavelengths. The ${whole === 1 ? "one whole turn does" : `${whole} whole turns do`} not show, and ${num(rest)} of a turn is ${num(deg)}°.` },
          wrong: [
            { value: 360 * (whole + rest), why: "That is the whole delay. The question wants it without the full turns.", mistake: "stopped-early", work: [`${num(whole + rest)} × 360 = ${num(360 * (whole + rest))}`] },
            { value: 360 * (1 - rest), why: "That is how much is missing to the next full turn. It would be right for being ahead, not behind.", mistake: "wrong-side", work: [`360 − ${num(deg)} = ${num(360 - deg)}`] },
            { value: rest, why: "That is the part of a turn. In degrees a full turn has 360.", mistake: "stopped-early", work: [`${num(whole + rest)} − ${whole} = ${num(rest)}`] },
          ],
          typed: { unit: "°", hint: "How many wavelengths is the longer path longer? Which part of this shows?" },
          solution: [`The extra path is ${num(x)} ÷ ${num(len)} = ${num(whole + rest)} wavelengths.`, `${whole === 1 ? "One whole wavelength is a full turn" : `${whole} whole wavelengths are ${whole} full turns`}, and after full turns the wave is where it was.`, `What is left is ${num(rest)} of a turn: ${num(rest)} × 360° = ${num(deg)}°.`],
          sense: rest === 0.5 ? "Half a turn is left, so crest meets trough, though the paths differ by much more than half a wave." : "The answer has to lie between 0° and 360°, and it does.",
          // Another way: walk along the extra path and start anew at every crest.
          proof: () => { let left = x; while (left > len + 1e-9) left -= len; return (left / len) * 360; },
        };
      }
      if (r.chance(0.55)) {
        const E = r.pick([2, 5, 10, 20, 40, 50]), k = r.pick([0.5, 1, 2, 3, 4]), w = k * 3e8, ns = r.pick([1, 2, 3, 4, 5, 10]), x = r.pick([0.2, 0.4, 0.5, 0.8, 1, 1.5, 2, 3]), phase = w * ns * 1e-9 - k * x, F = E * Math.cos(phase);
        if (Math.abs(F) < 0.12 * E || Math.abs(phase) < 0.4 || Math.abs(phase) > 9) return null;
        const plusSide = E * Math.cos(w * ns * 1e-9 + k * x);
        return {
          question: `A wave is written E = ${E} cos(ω t − k r), in mV/m, with ω = ${num(w)} radians per second and k = ${many(k, "radian")} per meter. How large is the field at r = ${num(x)} m at the time t = ${ns} ${ns === 1 ? "nanosecond" : "nanoseconds"}? Give it with its sign. (A nanosecond is 10⁻⁹ s.)`,
          right: { value: F, why: `ω t = ${num(w * ns * 1e-9)} and k r = ${num(k * x)}, so the bracket is ${num(phase)}, in radians. Its cosine is ${mid(Math.cos(phase))}, times ${E}.` },
          wrong: [
            { value: E * Math.cos(rad(phase)), why: `Your calculator took the ${num(phase)} for degrees. With ω and k in radians, the bracket is in radians.`, mistake: "lost-units", work: [`cos(${num(phase)}°) = ${mid(Math.cos(rad(phase)))}`, `${E} × ${mid(Math.cos(rad(phase)))} = ${num(E * Math.cos(rad(phase)))}`] },
            { value: plusSide, why: "You added k r. Farther away means behind, so it has to be taken away.", mistake: "wrong-side", work: [`${num(w * ns * 1e-9)} + ${num(k * x)} = ${num(w * ns * 1e-9 + k * x)}`, `${E} × ${factor(Math.cos(w * ns * 1e-9 + k * x))} = ${num(plusSide)}`] },
            { value: E * Math.cos(w * ns * 1e-9), why: "That is the field at the sender. You stand some way off and feel an older piece of the wave.", mistake: "one-delay", work: [`${E} × cos ${num(w * ns * 1e-9)} = ${num(E * Math.cos(w * ns * 1e-9))}`] },
            { value: E, why: `${E} mV/m is the greatest height. The cosine says how much of it is there just now.`, mistake: "left-out" },
          ],
          typed: { unit: "mV/m", hint: "Work out ω t and k r one by one, take the difference, and set your calculator to radians." },
          solution: [`Turned by the time: ω t = ${num(w)} × ${num(ns * 1e-9)} = ${num(w * ns * 1e-9)}, in radians.`, `Behind by the distance: k r = ${num(k)} × ${num(x)} = ${num(k * x)}, in radians.`, `The bracket is ${num(w * ns * 1e-9)} − ${num(k * x)} = ${num(phase)}.`, `cos(${num(phase)}) = ${mid(Math.cos(phase))}, and ${E} × ${factor(Math.cos(phase))} = ${num(F)} mV/m.`],
          sense: `It must lie between −${E} and ${E}. ${F < 0 ? "The minus sign says that the field points the other way at this moment." : "At a crest it would be the full size."}`,
          // Another way: what the sender did a time r/c ago, found by turning an arrow in tiny steps from the crest.
          proof: () => { const sent = ns * 1e-9 - x / 3e8, step = (w * sent) / 200000; let [a, b] = [1, 0]; const [c, s] = [Math.cos(step), Math.sin(step)]; for (let i = 0; i < 200000; i++) [a, b] = [a * c - b * s, a * s + b * c]; return E * a; },
        };
      }
      const k = r.pick([0.2, 0.25, 0.4, 0.5, 0.628, 0.8, 1, 1.26, 1.5, 2, 2.5, 3.14, 4, 5]), f = (k * 300) / (2 * Math.PI), ask = r.chance(0.5), L = (2 * Math.PI) / k;
      return {
        question: ask ? `A radio wave is written E = E₀ cos(ω t − ${num(k)} r), with r in meters. How many million cycles does its sender make in a second? Light goes 300 million m/s.` : `A radio wave is written E = E₀ cos(ω t − ${num(k)} r), with r in meters. Two receivers stand in a line with the sender. How far apart must they be at least, so that one shows a crest whenever the other shows a trough?`,
        right: ask ? { value: f, why: `One wave is 2π ÷ ${num(k)} = ${mid(L)} m long, and 300 ÷ ${mid(L)} = ${num(f)} million of them leave in a second.` } : { value: L / 2, why: `The wave turns ${many(k, "radian")} in each meter. Half a turn is 3.14 radians, and that takes ${num(L / 2)} m.` },
        wrong: ask
          ? [
            { value: 300 * k, why: "That is ω, in millions of radians a second. Each cycle has 2π radians.", mistake: "stopped-early", work: [`${num(k)} × 300 = ${num(300 * k)}`] },
            { value: 300 / (2 * Math.PI * k), why: `You took 2π × ${num(k)} for the wavelength. It is 2π ÷ ${num(k)}: the more radians in each meter, the shorter the wave.`, mistake: "upside-down", work: [`6.28 × ${num(k)} = ${mid(2 * Math.PI * k)} m`, `300 ÷ ${mid(2 * Math.PI * k)} = ${num(300 / (2 * Math.PI * k))}`] },
            { value: L, why: "That is the wavelength in meters. The question asks how often the sender swings.", mistake: "stopped-early", work: [`6.28 ÷ ${num(k)} = ${num(L)}`] },
          ]
          : [
            { value: L, why: "That is a whole wavelength. There both show a crest at the same time.", mistake: "whole-or-half", work: [`6.28 ÷ ${num(k)} = ${num(L)}`] },
            { value: 180 / k, why: `You divided 180 degrees by ${num(k)}. But the ${num(k)} counts radians, and half a turn has 3.14 of them.`, mistake: "lost-units", work: [`180 ÷ ${num(k)} = ${num(180 / k)}`] },
            { value: k / 2, why: `The ${num(k)} is not a length. It says how many radians the wave turns in each meter.`, mistake: "upside-down", work: [`${num(k)} ÷ 2 = ${num(k / 2)}`] },
          ],
        typed: { unit: ask ? "million" : "m", hint: `The ${num(k)} in front of r is k: so many radians in each meter. How many meters does a ${ask ? "full" : "half"} turn take?` },
        solution: ask
          ? [`The number in front of r is k = ${many(k, "radian")} in each meter.`, `A full turn is 6.28 radians, so one wave is 6.28 ÷ ${num(k)} = ${mid(L)} m long.`, `In a second the wave goes 300 million meters: 300 ÷ ${mid(L)} = ${num(f)} million waves.`]
          : [`The number in front of r is k = ${many(k, "radian")} in each meter.`, "From a crest to the next trough is half a turn, 3.14 radians.", `At ${many(k, "radian")} in each meter that takes 3.14 ÷ ${num(k)} = ${num(L / 2)} m.`],
        sense: ask ? "Short-wave stations send at about 3 to 30 million cycles a second, FM stations at about 100 million." : `Every ${num(L)} m farther it would work again.`,
        proof: () => { const half = solve((q) => Math.sin(k * q - Math.PI / 2), 0.01 / k, Math.PI / k) * 2; return ask ? 3e8 / (2 * half) / 1e6 : half; },
      };
    },
  },
  {
    id: "spread-energy", name: "Energy: the field squared, on a sphere",
    spot: "Watts, square meters, volts per meter: how much power arrives, how strong the field is, or how both change with the distance.",
    teach: [
      "Paint a balloon with one can of paint, then blow it up to twice its width. The skin has four times the area, so the paint on each square centimeter is a quarter as thick. No paint is lost. The power of a sender is the paint, and the balloon is any sphere around it. On each square meter there is P / (4π r²).",
      "Now the other way to see it. The field falls as 1/r. A field pushes a charge, and the charge moves the faster the stronger it is pushed. Push times speed is the energy taken in each second, so the energy goes with the square of the field. Half the field, a quarter of the energy: it fits the balloon exactly.",
      "The law that joins the two is S = ε₀ c E². In numbers, S is E² divided by 377, with S in watts on a square meter and E in volts per meter. Backward: E is the root of 377 S.",
      "This E is a kind of usual height, the root of the average square. The crests are 1.41 times as high.",
    ],
    see: {
      demo: { plot: "nearfar" },
      guess: "Look only at the radiation, and raise its share to 0.3. Read it off at the distances 1 and 3. How many times weaker is it at 3? And how many times weaker is the energy on each square meter?",
      saw: "It falls from 0.3 to 0.1, three times weaker. The energy goes with the square, so it is 9 times weaker. And a sphere 3 times as wide has 9 times the area, so the total is still the same.",
    },
    plan: [
      "What is asked: a power P, the power S on each square meter, or a field E?",
      "From P to S: divide by the sphere, 4π r², with r in meters.",
      "From S to E: multiply by 377 and take the root. From E to S: square and divide by 377.",
      "For comparisons only the factors count: n times as far, 1/n for the field, 1/n² for the energy.",
    ],
    say: {
      ask: "Why must the energy on each square meter fall with exactly the square of the distance?",
      points: ["The energy leaves the source for good, and empty space takes nothing", "So the same total passes through every sphere around it", "The area of a sphere grows with the square of its radius", "The same total on more area means less on each square meter"],
      model: "Put spheres of any size around the lamp. All the energy that leaves it must go through each of them, because nothing in between takes any away. A sphere twice as large has four times the area. So the same total is spread over four times as many square meters, and each gets a quarter. If it fell in any other way, energy would vanish or appear out of nothing.",
    },
    step: "How much on each square meter",
    before: { lesson: "electromagnetic-radiation", what: "why the radiation field fades as 1/r" },
    make: (r, level): Made | null => {
      // The area of a sphere, added up from thin rings, for the proofs.
      const sphere = (R: number) => area((q) => 2 * Math.PI * R * Math.sin(q) * R, 0, Math.PI, 4000);
      if (level === 1) {
        if (r.chance(0.3)) {
          const n = r.pick([2, 3, 4, 5, 10, 0.5]), S = r.pick([2, 3, 5, 6, 8, 20]), up = n > 1;
          return {
            question: `A wave brings ${S} watts to each square meter. Then its field is made ${n === 0.5 ? "half" : fold(n)} as strong. How many watts does it bring to each square meter now?`,
            right: { value: S * n * n, why: `The energy goes with the square of the field: ${num(n)} × ${num(n)} = ${num(n * n)}, and ${S} × ${num(n * n)} = ${num(S * n * n)} W.` },
            wrong: [
              { value: S * n, why: `${up ? "The push on a charge is that much stronger" : "The push on a charge is half as strong"}, but the charge also moves ${up ? "faster" : "more slowly"} by the same factor. Both count.`, mistake: "height-for-energy", work: [`${S} × ${num(n)} = ${num(S * n)}`] },
              { value: S / (n * n), why: "The factor went in the wrong way around. A stronger field brings more.", mistake: "upside-down", work: [`${S} ÷ ${num(n * n)} = ${num(S / (n * n))}`] },
              { value: S * n ** 4, why: "You squared the factor twice.", mistake: "height-for-energy", work: [`${num(n * n)} × ${num(n * n)} = ${num(n ** 4)}`, `${S} × ${num(n ** 4)} = ${num(S * n ** 4)}`] },
            ],
            typed: { unit: "W", hint: "Twice the field, twice the push, and twice the speed. What does that do to the power?" },
            solution: [`The field pushes a charge ${n === 0.5 ? "half" : fold(n)} as hard, so it also moves ${n === 0.5 ? "half" : fold(n)} as fast.`, `Power is push times speed: ${num(n)} × ${num(n)} = ${num(n * n)}.`, `${S} × ${num(n * n)} = ${num(S * n * n)} watts on each square meter.`],
            sense: `Full sunlight brings about 1,000 watts to a square meter. ${S * n * n >= 1000 ? "This is even more." : S * n * n >= 100 ? "This is a noticeable part of that." : "This is much weaker."}`,
            proof: () => (S * energy([[n, 0]])) / energy([[1, 0]]),
          };
        }
        const [what, powers, dist, unit, size, name] = r.pick([["A small lamp sends out", [2, 4, 5, 8, 10], [1, 2, 3, 4, 5], "mW", 1e3, "milliwatts, thousandths of a watt"], ["A radio sender sends out", [20, 50, 100, 200, 500], [500, 1000, 2000, 3000, 5000], "µW", 1e6, "microwatts, millionths of a watt"], ["A wireless router sends out", [0.05, 0.1, 0.2], [2, 3, 5, 10], "mW", 1e3, "milliwatts, thousandths of a watt"], ["A street lamp sends out", [20, 30, 40, 50], [5, 6, 8, 10, 12], "mW", 1e3, "milliwatts, thousandths of a watt"]] as const);
        const P = r.pick(powers), R = r.pick(dist), S = (P / (4 * Math.PI * R * R)) * size, sort = what.includes("lamp") ? "light" : "radio waves";
        return {
          question: `${what} ${num(P)} watts of ${sort}, equally in all directions. How much falls on each square meter ${num(R)} ${R === 1 ? "meter" : "meters"} away? Answer in ${name}.`,
          right: { value: S, why: `The ${num(P)} W are spread over a sphere of 4π × ${num(R)}² = ${mid(4 * Math.PI * R * R)} m². That leaves ${num(S)} ${unit} for each square meter.` },
          wrong: [
            { value: 4 * S, why: "You spread it over a flat disk, π r². But it goes up, down and to all sides, and a sphere has four times that area.", mistake: "wrong-area", work: [`π × ${num(R)}² = ${mid(Math.PI * R * R)} m²`, `${num(P)} ÷ ${under(Math.PI * R * R)} = ${num((4 * S) / size)} W, or ${num(4 * S)} ${unit}`] },
            { value: S * 4 * Math.PI, why: "You divided by r² and left out the 4π. The sphere is more than 12 times as large.", mistake: "left-out", work: [`${num(P)} ÷ ${num(R)}² = ${num((S * 4 * Math.PI) / size)} W, or ${num(S * 4 * Math.PI)} ${unit}`] },
            { value: S * R, why: "You divided by the distance once. The area of a sphere goes with the square of it.", mistake: "height-for-energy", work: [`${num(P)} ÷ (4π × ${num(R)}) = ${num((S * R) / size)} W, or ${num(S * R)} ${unit}`] },
            { value: S / size, why: `This is in watts. The question asks for ${name.split(",")[0]}.`, mistake: "lost-units", work: [`${num(P)} ÷ ${under(4 * Math.PI * R * R)} = ${num(S / size)} W`] },
          ],
          typed: { unit, hint: `Through how many square meters does all of it pass at this distance? A sphere has 4π r².` },
          solution: [`At this distance all of it passes through a sphere with a radius of ${num(R)} m.`, `Its area is 4π r² = 12.57 × ${under(R * R)} = ${mid(4 * Math.PI * R * R)} m².`, `${num(P)} W ÷ ${under(4 * Math.PI * R * R)} m² = ${num(S / size)} W on each square meter, or ${num(S)} ${unit}.`],
          sense: sort === "light" ? "Full sunlight brings a million milliwatts to a square meter. A lamp is very much weaker, and still you can read by it." : "That sounds like nothing. But a good receiver still works with a thousand times less.",
          proof: () => (P / sphere(R)) * size,
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [what, S] = r.pick([["Sunlight on Mars brings about 590 watts", 590], ["Sunlight outside the air brings about 1,360 watts", 1360], ["Sunlight on Venus, above the clouds, brings about 2,600 watts", 2600], ["Sunlight on a cloudy day brings about 200 watts", 200], ["The light in a bright room brings about 2 watts", 2], ["The radio waves in front of a strong aerial bring about 5 watts", 5], ["Sunlight at Jupiter brings about 50 watts", 50], ["A strong work lamp brings 80 watts", 80], ["The waves near a radio tower bring 0.5 watts", 0.5], ["Light from a flashlight brings 30 watts", 30]] as const), crest = r.chance(0.5), E = Math.sqrt(377 * S), ans = crest ? E * Math.SQRT2 : E;
          return {
            question: `${what} to each square meter. ${crest ? "How high are the crests of the electric field there? S = E² / 377 holds for the usual field, and the crests are √2 times as high." : "How strong is the electric field there? Use S = E² / 377, in watts on a square meter and volts per meter."}`,
            right: { value: ans, why: `E² = 377 × ${num(S)} = ${num(377 * S)}, and the root is ${crest ? mid(E) : num(E)} V/m.${crest ? ` The crests are 1.41 times as high: ${num(ans)} V/m.` : ""}` },
            wrong: [
              { value: 377 * S, why: "That is the square of the field. The root is still missing.", mistake: "height-for-energy", work: [`377 × ${num(S)} = ${num(377 * S)}`] },
              { value: Math.sqrt(S / 377), why: "You divided by the 377. The square of the field is 377 times the power on each square meter.", mistake: "upside-down", work: [`${num(S)} ÷ 377 = ${mid(S / 377)}`, `The root is ${num(Math.sqrt(S / 377))}`] },
              crest ? { value: E, why: "That is the usual field, the root of the average square. The crests are 1.41 times as high.", mistake: "stopped-early", work: [`√${num(377 * S)} = ${num(E)}`] } : { value: S / 377, why: "You divided by the 377 and stopped there. The law has E² divided by 377, so the 377 has to go to the other side.", mistake: "upside-down", work: [`${num(S)} ÷ 377 = ${num(S / 377)}`] },
            ],
            typed: { unit: "V/m", hint: "Turn the law around so that E² stands alone. Then take the root." },
            solution: [`S = E² / 377, so E² = 377 × ${num(S)} = ${num(377 * S)}.`, `The root is E = ${mid(E)} V/m.`, crest ? `That is the usual height. The crests are √2 = 1.41 times as high: ${num(ans)} V/m.` : `So each coulomb there is pushed with ${num(E)} N, now one way and now the other.`],
            sense: "In full sunlight, with 1,000 watts on each square meter, it is about 600 V/m, and the crests reach 870.",
            // Another way: let the wave swing through many moments and take the average of its square.
            proof: () => { const crestHigh = solve((A) => area((t) => (A * Math.cos(t)) ** 2, 0, 2 * Math.PI, 720) / (2 * Math.PI) / 377 - S, 0.1, 1e5); return crest ? crestHigh : crestHigh / Math.SQRT2; },
          };
        }
        if (kind === 1) {
          const [what, r1, unit] = r.pick([["a campfire", 2, "m"], ["a lamp", 3, "m"], ["a radio mast", 4, "km"], ["a radio mast", 10, "km"], ["a street lamp", 5, "m"]] as const), n = r.pick([2, 3, 4, 5, 6, 10]), field = r.chance(0.4), S = r.pick([18, 36, 72, 90, 180, 360, 900]);
          return {
            question: field ? `You stand ${num(r1)} ${unit} from ${what}. Then you go farther away, to a place where each square meter gets only 1/${n * n} of the energy. How far from ${what.replace("a ", "the ")} are you now?` : `At ${num(r1)} ${unit} from ${what} each square meter gets ${S} units of energy in a second. How many units does it get at ${num(r1 * n)} ${unit}?`,
            right: field ? { value: r1 * n, why: `1/${n * n} of the energy means ${n} times the distance, because the area of the sphere grows with the square: ${num(r1)} × ${n} = ${num(r1 * n)} ${unit}.` } : { value: S / (n * n), why: `${capital(fold(n))} as far out the sphere has ${n * n} times the area. ${S} ÷ ${n * n} = ${num(S / (n * n))}.` },
            wrong: field
              ? [
                { value: r1 * n * n, why: `You let the distance go evenly with the energy. At ${n * n} times the distance only 1/${num(n ** 4)} would be left.`, mistake: "height-for-energy", work: [`${num(r1)} × ${n * n} = ${num(r1 * n * n)}`] },
                { value: n, why: `That is how many times as far. You started at ${num(r1)} ${unit}.`, mistake: "stopped-early", work: [`√${n * n} = ${n}`] },
                { value: r1 / n, why: "That is closer. There each square meter gets more, not less.", mistake: "upside-down" },
              ]
              : [
                { value: S / n, why: "That is how the field goes, as 1/r. The energy goes with its square.", mistake: "height-for-energy", work: [`${S} ÷ ${n} = ${num(S / n)}`] },
                { value: S * n * n, why: "Farther away it must be less.", mistake: "upside-down", work: [`${S} × ${n * n} = ${num(S * n * n)}`] },
              ],
            typed: { unit: field ? unit : "units", hint: field ? "Which sphere has just so many times the area?" : "How many times the area has the larger sphere?" },
            solution: field
              ? ["The same energy goes through every sphere around the source.", `For 1/${n * n} on each square meter the sphere must have ${n * n} times the area.`, `The area goes with the square of the radius, so the radius is √${n * n} = ${n} times as large: ${num(r1 * n)} ${unit}.`]
              : ["The same energy goes through every sphere around the source.", `The larger sphere is ${fold(n)} as wide, so it has ${n} × ${n} = ${n * n} times the area.`, `Each square meter gets ${S} ÷ ${n * n} = ${many(S / (n * n), "unit")}.`],
            sense: `The field, on the other hand, is only ${n} times weaker there.`,
            proof: () => (field ? solve((R) => sphere(R) - n * n * sphere(r1), r1, r1 * 200) : (S * sphere(r1)) / sphere(r1 * n)),
          };
        }
        const E = r.pick([2, 3, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40]), A = r.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1.5, 2, 3]), S = (E * E) / 377, got = S * A * 1000;
        if (got < 0.5) return null;
        return {
          question: `The radio waves at some place have a usual field of ${E} V/m. How many milliwatts fall on a plate of ${num(A)} m² that faces them? Use S = E² / 377, in watts on a square meter.`,
          right: { value: got, why: `S = ${E}² / 377 = ${mid(S)} W on each square meter. On ${num(A)} m² that is ${mid(S * A)} W, or ${num(got)} milliwatts.` },
          wrong: [
            { value: (E / 377) * A * 1000, why: "You left out the square. The energy goes with E times E.", mistake: "height-for-energy", work: [`${E} ÷ 377 × ${num(A)} = ${num((E / 377) * A)} W, or ${num((E / 377) * A * 1000)} mW`] },
            { value: S * 1000, why: `That falls on a whole square meter. The plate has ${num(A)} m².`, mistake: "left-out", work: [`${E}² ÷ 377 = ${mid(S)} W, or ${num(S * 1000)} mW`] },
            { value: S * A, why: "That is in watts. A watt has 1,000 milliwatts.", mistake: "lost-units", work: [`${mid(S)} × ${num(A)} = ${mid(S * A)}`] },
          ],
          typed: { unit: "mW", hint: "First the power on a whole square meter. Then the part that the plate catches." },
          solution: [`On each square meter fall S = E² / 377 = ${num(E * E)} / 377 = ${mid(S)} W.`, `The plate has ${num(A)} m², so it catches ${mid(S)} × ${num(A)} = ${mid(S * A)} W.`, `In milliwatts that is ${num(got)}.`],
          sense: "Sunlight, at about 600 V/m, brings 1,000 W to a square meter. Radio waves in the places where we live stay far below that.",
          // Another way: let the crests come and go, and take the average of what falls on the plate.
          proof: () => (area((t) => ((E * Math.SQRT2 * Math.cos(t)) ** 2 / 377) * A * 1000, 0, 2 * Math.PI, 720) / (2 * Math.PI)),
        };
      }
      const watts = r.pick([1, 5, 10, 20, 50, 100, 500, 1000, 5000, 10000, 50000]), back = r.chance(0.4), R = r.pick(watts < 40 ? [10, 20, 50, 100, 200, 500] : [1000, 2000, 5000, 10000, 20000, 50000]), S = watts / (4 * Math.PI * R * R), E = Math.sqrt(377 * S), mv = E * 1000;
      if (mv < 0.5 || mv > 3000) return null;
      if (back && mv <= 60) {
        const need = round(mv, 2), P = ((need / 1000) ** 2 / 377) * 4 * Math.PI * R * R;
        return {
          question: `A receiver ${num(R)} m from a sender needs a usual field of ${num(need)} mV/m. With how many watts must the sender work, if it sends equally in all directions? Use S = E² / 377, in watts on a square meter and volts per meter.`,
          right: { value: P, why: `S = (${num(need / 1000)})² / 377 = ${mid((need / 1000) ** 2 / 377)} W on each square meter, and the sphere has ${mid(4 * Math.PI * R * R)} m². Together ${num(P)} W.` },
          wrong: [
            { value: P / 4, why: "You used a flat disk, π r². The sender feeds a whole sphere, and that has four times the area.", mistake: "wrong-area", work: [`π × ${num(R)}² = ${mid(Math.PI * R * R)} m²`, `${mid((need / 1000) ** 2 / 377)} × ${under(Math.PI * R * R)} = ${num(P / 4)} W`] },
            { value: P / R, why: "You took the distance once. The area of the sphere goes with its square.", mistake: "height-for-energy", work: [`4π × ${num(R)} = ${mid(4 * Math.PI * R)}`, `${mid((need / 1000) ** 2 / 377)} × ${under(4 * Math.PI * R)} = ${num(P / R)} W`] },
            { value: P * 1e6, why: "The field was in millivolts per meter, and the law wants volts. A thousand, squared, is a factor of a million.", mistake: "lost-units", work: [`${num(need)}² ÷ 377 = ${mid(need ** 2 / 377)}`, `${mid(need ** 2 / 377)} × ${under(4 * Math.PI * R * R)} = ${num(P * 1e6)}`] },
          ],
          typed: { unit: "W", hint: "From the field to the power on one square meter. Then all the square meters of the sphere." },
          solution: [`In volts the field is ${num(need / 1000)} V/m.`, `Each square meter gets S = E² / 377 = ${num((need / 1000) ** 2)} / 377 = ${mid((need / 1000) ** 2 / 377)} W.`, `At this distance the sphere has 4π × ${num(R)}² = ${mid(4 * Math.PI * R * R)} m².`, `All of them have to be fed: ${mid((need / 1000) ** 2 / 377)} × ${under(4 * Math.PI * R * R)} = ${num(P)} W.`],
          sense: "Real stations aim their waves along the ground with several aerials and need less.",
          proof: () => solve((q) => Math.sqrt((377 * q) / sphere(R)) - need / 1000, 0, 1e7),
        };
      }
      return {
        question: `A sender radiates ${num(watts)} ${watts === 1 ? "watt" : "watts"} equally in all directions. How strong is the usual field ${num(R)} m away, in millivolts per meter? Use S = E² / 377, in watts on a square meter and volts per meter.`,
        right: { value: mv, why: `Each square meter gets ${num(watts)} ÷ ${under(4 * Math.PI * R * R)} = ${mid(S)} W. Times 377, and then the root, is ${num(E)} V/m, or ${num(mv)} mV/m.` },
        wrong: [
          { value: 2 * mv, why: "You spread the power over a flat disk, π r². The sphere has four times that area, and that makes half the field.", mistake: "wrong-area", work: [`${num(watts)} ÷ ${under(Math.PI * R * R)} = ${mid(4 * S)}`, `√(377 × ${mid(4 * S)}) = ${num(2 * E)} V/m, or ${num(2 * mv)} mV/m`] },
          { value: 377 * S * 1000, why: "That is the square of the field. The root is missing.", mistake: "height-for-energy", work: [`377 × ${mid(S)} = ${num(377 * S)}`, `Taken for volts, that would be ${num(377 * S * 1000)} millivolts`] },
          { value: E, why: "That is in volts per meter. A volt has 1,000 millivolts.", mistake: "lost-units" },
        ],
        typed: { unit: "mV/m", hint: "Two steps: how much power on each square meter, and then what field that is." },
        solution: [`The sphere at this distance has 4π × ${num(R)}² = ${mid(4 * Math.PI * R * R)} m².`, `Each square meter gets S = ${num(watts)} ÷ ${under(4 * Math.PI * R * R)} = ${mid(S)} W.`, `E² = 377 S = ${mid(377 * S)}.`, `The root is ${mid(E)} V/m, which is ${num(mv)} mV/m.`],
        sense: `At twice the distance it would be half of that, ${mid(mv / 2)} mV/m. A good radio still works with less than 0.1 mV/m.`,
        proof: () => 1000 * solve((e) => (e * e * sphere(R)) / 377 - watts, 0, 1e4),
      };
    },
  },
  {
    id: "start-and-way", name: "Late at the start, late on the way",
    spot: "Two senders or a whole row, one of them started later than another, and the question asks about a certain side or direction.",
    teach: [
      "Two friends send you letters from two towns. When does each letter come? It depends on the day it was posted and on how long the mail takes. Someone who posts a day later but lives a day nearer is level again. For the timing at your place only the sum of both counts.",
      "Do the same for two waves. Give each delay in degrees of a cycle. Started late: so many degrees behind. Farther to go: 360° for each wavelength of extra way, behind as well. If the late one is the nearer one, the two work against each other, so take one away from the other.",
      "Try it with masts a quarter of a wavelength apart, the eastern one 90° late. In the east it is the nearer one: 90° behind at the start, 90° ahead on the way, together 0. They add. In the west it is late and far: 90° and 90° make 180°. Silence. The pair sends to one side.",
      "A long row steers its beam in the same way. Each aerial starts a little later than its neighbor, and the beam goes to that slanted direction where the shorter way makes up for the later start.",
    ],
    see: {
      demo: { plot: "masts" },
      guess: "Set the distance to 0.25 wavelengths and let mast 2 run 90° late. Work out first what comes at 90°, on the side of mast 2, and at 270°. Then set the delay to 270°, and guess again.",
      saw: "With 90° you get 4 on the side of mast 2 and nothing on the other side. With 270° it is the other way around: being 270° late is as good as being 90° early. Across the line it is 2 both times.",
    },
    plan: [
      "Choose one of the two waves and follow it.",
      "How late was it sent? Write it in degrees.",
      "Has it farther to go, or is it nearer? 360° for each wavelength, plus for farther, minus for nearer.",
      "Add both and leave out full turns.",
      "For equal masts 0° means in step, four times the energy. 180° means silence. 90° or 270° means twice.",
    ],
    say: {
      ask: "How can a flat dish that is screwed to a roof follow a satellite across the sky without moving?",
      points: ["The dish holds many small aerials in rows", "Each one is started a tiny bit later than its neighbor", "The waves agree in the direction where the shorter way makes up for the late start", "Changing the delays turns the beam"],
      model: "The dish is made of many small aerials. A computer lets each one swing a little later than its neighbor. Straight ahead the waves then do not agree any more. But in one slanted direction the late ones are nearer, by just as much as they are late, and there all of them arrive in step. If the delays are changed, that direction moves, and so the beam follows the satellite.",
    },
    step: "Why the directions swap",
    before: { lesson: "electromagnetic-radiation", what: "two senders in step, and what half a wavelength does" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const start = r.pick([30, 45, 60, 90, 120, 135, 150, 180, 210, 240, 270]), way = r.pick([1 / 12, 1 / 8, 1 / 6, 1 / 4, 1 / 3, 3 / 8, 1 / 2, 2 / 3, 3 / 4]), far = r.chance(0.5), L = r.pick([2, 3, 4, 6, 10, 12, 20, 24, 30]), total = far ? start + 360 * way : start - 360 * way, other = far ? start - 360 * way : start + 360 * way, x = round(L * way, 6), who = r.pick(["the northern one", "the southern one", "the left one", "the right one", "the second one"]);
        if (total < 15 || total > 345 || Math.abs(x * 100 - Math.round(x * 100)) > 1e-6) return null;
        return {
          question: `Of two aerials, ${who} always swings ${start}° later than the other. Its distance to you is ${num(x)} m ${far ? "longer" : "shorter"}, and the waves are ${L} m long. By how many degrees is its wave behind the other when both reach you?`,
          right: { value: total, why: `A way ${num(x)} m ${far ? "longer" : "shorter"} is ${mid(way)} of a wavelength, worth ${num(360 * way)}°. ${far ? `Late at the start and late on the way: ${start} + ${num(360 * way)}` : `Late at the start, but ahead on the way: ${start} − ${num(360 * way)}`} = ${num(total)}°.` },
          wrong: [
            { value: Math.abs(other), why: far ? "You took the way off the delay. But a longer way makes the wave later still." : "You added the way to the delay. But this aerial is nearer, so its wave gains on the way.", mistake: "wrong-side", work: [`${start} ${far ? "−" : "+"} ${num(360 * way)} = ${num(other)}`, ...(other < 0 ? [`Without its sign: ${num(-other)}`] : [])] },
            { value: start, why: "That is only the late start. The ways are not equally long either.", mistake: "one-delay" },
            { value: 360 * way, why: "That is only what the way does. One of them also started later.", mistake: "one-delay", work: [`${num(x)} ÷ ${L} × 360 = ${num(360 * way)}`] },
          ],
          typed: { unit: "°", hint: "Turn the difference of the ways into degrees. Does it put this wave farther behind, or does it help?" },
          solution: [`At the start this wave is ${start}° behind.`, `The way: ${num(x)} ÷ ${L} = ${mid(way)} of a wavelength, and that is ${mid(way)} × 360° = ${num(360 * way)}°.`, far ? `It has farther to go, so this comes on top: ${start} + ${num(360 * way)} = ${num(total)}°.` : `It has less far to go, so it catches up by that: ${start} − ${num(360 * way)} = ${num(total)}°.`],
          sense: Math.abs(total - 180) < 1 ? "Just half a turn. If both are equally strong, there is silence." : "At other places the ways are different, so there this number is different too.",
          // Another way: by the clock. When does the same crest leave each aerial, and when does it arrive?
          proof: () => { const cycle = L / 3e8, one = 1000 / 3e8, late = (start / 360) * cycle + (1000 + (far ? x : -x)) / 3e8; return ((late - one) / cycle) * 360; },
        };
      }
      if (level === 2) {
        const [d, l] = r.pick([[0.25, 90], [0.25, 270], [0.5, 180], [0.5, 0], [0.5, 90], [0.75, 90], [0.75, 270], [1, 0], [1, 180], [1, 90], [0.25, 180], [0.25, 0], [1.5, 180], [1.5, 0], [0.75, 0]] as const), L = r.pick([4, 8, 12, 20, 40]), side = r.pick(["east", "west", "north", "south"] as const), lateSide = l === 0 ? "" : r.pick(["eastern", "western"] as const);
        const across = side === "north" || side === "south", near = lateSide === `${side}ern`, wayDeg = 360 * d, total = l === 0 ? (across ? 0 : wayDeg) : across ? l : near ? l - wayDeg : l + wayDeg;
        const strength = Math.round(2 + 2 * cos(total)), names: Record<number, string> = { 0: "Nothing at all", 2: "Twice as strong as one mast", 4: "Four times as strong as one mast" }, flip = Math.round(2 + 2 * cos(across ? l + wayDeg : near ? l + wayDeg : l - wayDeg)), alone = Math.round(2 + 2 * cos(l)), rest = ((total % 360) + 360) % 360;
        const reasons: [number, string, string][] = [
          across ? [flip, `You counted the distance between the masts as extra way. But in the ${side} you are equally far from both.`, "one-place-only"] : [flip, `You took the way with the wrong sign. ${near ? "On this side the late mast is the nearer one, so its shorter way makes up for the late start." : "On this side the late mast is also the farther one, so both delays add up."}`, "wrong-side"],
          [alone, l === 0 ? "They do start together. But in this direction one of them has farther to go." : "That would be the strength if only the start counted. In this direction the ways differ too.", "one-delay"],
          [2, "Two masts, twice the energy: that holds on average, for masts far apart. In one direction it depends on the timing.", "adds-energies"],
          [4, "That is what you get when both waves come in step. Here they do not.", "one-place-only"],
          [0, "They would cancel only if one came exactly half a cycle after the other. Here it does not.", "heights-without-angle"],
        ];
        return {
          question: `Two equal upright masts stand on a line from west to east, ${num(d * L)} m apart. Their waves are ${L} m long. ${l === 0 ? "They run in step." : `The ${lateSide} mast runs ${l}° late, ${l === 90 ? "a quarter of a cycle" : l === 180 ? "half a cycle" : "three quarters of a cycle"}.`} How strong is the signal far away in the ${side}, counted as energy?`,
          right: { text: names[strength], value: names[strength], why: `${across ? "You are equally far from both, so only the start counts" : l === 0 ? `One mast is ${waves(d)} farther away, worth ${num(wayDeg)}°` : near ? `The late mast is the nearer one: ${l}° behind at the start, ${num(wayDeg)}° ahead on the way` : `The late mast is also the farther one: ${l}° and ${num(wayDeg)}°`}. That leaves ${rest === 0 ? "no delay that shows, so they are in step" : rest === 180 ? "180°, so the two cancel" : `${num(rest)}°, a quarter turn one way or the other, and there only the squares add: 1 + 1`}.` },
          wrong: reasons.filter(([v]) => v !== strength).map(([v, why, mistake]) => ({ text: names[v], value: names[v], why, mistake })),
          solution: [
            l === 0 ? "Both start together, so there is no delay at the start." : `The start: the ${lateSide} mast is ${l}° behind.`,
            across ? "The way: in this direction you are equally far from both, so it changes nothing." : `The way: the masts are ${num(d * L)} ÷ ${L} = ${waves(d)} apart, and that is worth ${num(wayDeg)}°.`,
            across ? `So the delay is ${l}°.` : l === 0 ? `The farther mast is ${num(wayDeg)}° behind${rest === wayDeg ? "" : rest === 0 ? ", and whole turns do not show" : `, which is as good as ${num(rest)}°`}.` : near ? `In the ${side} the late mast is nearer, so it wins this back: ${l} − ${num(wayDeg)} = ${num(l - wayDeg)}°${rest === l - wayDeg ? "" : `, which is as good as ${num(rest)}°`}.` : `In the ${side} the late mast is farther away as well: ${l} + ${num(wayDeg)} = ${num(l + wayDeg)}°${rest === l + wayDeg ? "" : `, which is as good as ${num(rest)}°`}.`,
            strength === 4 ? "In step the fields double, and the energy goes with the square: 4." : strength === 0 ? "Half a turn apart, equal waves cancel: 0." : `${rest === 270 ? "270° behind is as good as 90° ahead, so they are a" : "A"} quarter turn apart: 2 + 2 cos φ, and the cosine is 0. That leaves 2.`,
          ],
          sense: "Go around the masts in your mind, and check that the strong and the weak directions balance.",
          // Another way: put the masts at their places, start one late, and add the fields moment by moment.
          proof: () => { const q = { north: 0, east: 90, south: 180, west: 270 }[side]; return names[Math.round(inDirection(q, [[1, lateSide === "western" ? l : 0, -d / 2], [1, lateSide === "eastern" ? l : 0, d / 2]]))]; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const lag = r.pick([10, 15, 20, 30, 40, 45, 50, 60, 70, 75, 80, 90, 100, 110, 120, 135, 150]), n = r.pick([8, 10, 12, 16, 20, 40, 64]), s = lag / 180, q = turn(s);
        return {
          question: `A radar has ${n} small aerials in a row, half a wavelength apart. Each one swings ${lag}° later than the one before it. How many degrees away from straight ahead does the beam point?`,
          right: { value: q, why: `In the direction θ the way from one to the next is shorter by ½ wavelength × sin θ, worth 180° × sin θ. That must make up for ${lag}°, so sin θ = ${mid(s)} and θ = ${num(q)}°.` },
          wrong: [
            { value: 90 * s, why: `The sine is ${mid(s)}, that is right. But the angle does not go evenly with its sine.`, mistake: "even-angle", work: [`${mid(s)} × 90 = ${num(90 * s)}`] },
            { value: lag, why: `${lag}° is the delay between two neighbors, an angle in the cycle of the wave. It is not a direction.`, mistake: "phase-is-direction" },
            { value: turn(lag / 360), why: "You gave the way from one to the next a full 360°. But they are only half a wavelength apart, so it is worth at most 180°.", mistake: "left-out", work: [`${lag} ÷ 360 = ${mid(lag / 360)}`, `sin ${mid(turn(lag / 360))}° = ${mid(lag / 360)}`] },
            { value: 90 - q, why: "You used the cosine. That gives the angle from the row. The question counts from straight ahead.", mistake: "phase-is-direction", work: [`cos ${mid(90 - q)}° = ${mid(s)}`] },
          ],
          typed: { unit: "°", hint: "Where does the shorter way make up for the later start? The way is worth 180° × sin θ from one aerial to the next." },
          solution: [`At the start each wave is ${lag}° behind its neighbor.`, "In a direction θ, on the side of the late end, the way is shorter by d sin θ from each to the next. With d half a wavelength that is worth 180° × sin θ.", `They all agree where one makes up for the other: 180° × sin θ = ${lag}°.`, `sin θ = ${mid(s)}, so θ = ${num(q)}°.`],
          sense: `No delay gives 0°, and 180° would send the beam along the row. The number of aerials, ${n}, only decides how thin the beam is.`,
          // Another way: walk through all directions and look where the row is strongest.
          proof: () => { const row = Array.from({ length: 8 }, (_, i) => [1, i * lag, i / 2] as const); let [best, at] = [0, 0]; const scan = (from: number, to: number, step: number) => { best = 0; for (let v = from; v <= to; v += step) { const e = inDirection(v, row); if (e > best) [best, at] = [e, v]; } }; scan(0, 90, 1); scan(at - 1, at + 1, 0.05); return Math.abs(at - q) < 0.1 ? q : at; },
        };
      }
      if (kind === 1) {
        const [d, name] = r.pick([[1 / 4, "a quarter of a wavelength"], [1 / 6, "a sixth of a wavelength"], [1 / 5, "a fifth of a wavelength"], [1 / 3, "a third of a wavelength"], [3 / 8, "three eighths of a wavelength"], [1 / 8, "an eighth of a wavelength"], [2 / 5, "two fifths of a wavelength"], [0.3, "0.3 wavelengths"]] as const), wayDeg = 360 * d, ans = 180 - wayDeg, [quiet, mast] = r.pick([["west", "eastern"], ["east", "western"]] as const), why = r.pick(["there another station works on the same frequency", "there is only sea", "there an observatory listens to the stars"]);
        return {
          question: `Two equal masts stand on a line from west to east, ${name} apart. Nothing is to go to the ${quiet}, for ${why}. By how many degrees must the ${mast} mast run late? Take the smallest delay.`,
          right: { value: ans, why: `In the ${quiet} the ${mast} mast has ${num(wayDeg)}° farther to go. For silence it must be 180° behind in all, so ${num(ans)}° are left for the start.` },
          wrong: [
            { value: 180, why: `Half a cycle in all is right. But the way already gives ${num(wayDeg)}° of it.`, mistake: "one-delay", work: ["Silence needs 180°."] },
            { value: 180 + wayDeg, why: `You put the way on the wrong side. In the ${quiet} the ${mast} mast is the farther one, and that helps.`, mistake: "wrong-side", work: [`180 + ${num(wayDeg)} = ${num(180 + wayDeg)}`] },
            { value: wayDeg, why: "Such a delay makes up for the way on the other side, and there the signal gets strongest. Silence on this side is another condition.", mistake: "one-place-only", work: [`360 × ${mid(d)} = ${num(wayDeg)}`] },
          ],
          typed: { unit: "°", hint: `How far behind is the ${mast} mast in the ${quiet} from the way alone? How much is missing to 180°?` },
          solution: [`For silence the two waves must be half a turn apart, 180°.`, `In the ${quiet} the ${mast} mast is the farther one. Its extra way is worth ${mid(d)} × 360° = ${num(wayDeg)}°.`, `The rest must come from the start: 180 − ${num(wayDeg)} = ${num(ans)}°.`],
          sense: `On the other side the same delay leaves ${num(Math.abs(ans - wayDeg))}°, so there the strength is ${fold(2 + 2 * cos(ans - wayDeg))} that of one mast.`,
          proof: () => solve((a) => sin(a + wayDeg), 180 - wayDeg - 20, 180 - wayDeg + 25),
        };
      }
      const [set, d, unit, size] = r.pick([["A radar for ships", 1.5, "cm", 0.01], ["A radar in a car", 0.2, "cm", 0.01], ["A flat dish for satellites", 1.2, "cm", 0.01], ["An FM station", 1.5, "m", 1], ["A short-wave station", 10, "m", 1], ["An airport radar", 5, "cm", 0.01]] as const), [q, s] = r.pick([[30, 0.5], [20, 0.342], [40, 0.643], [45, 0.707], [50, 0.766], [60, 0.866], [10, 0.174]] as const), late = (d * size * s) / 3e8, small = size === 1 ? 1e9 : 1e12, ans = late * small, word = size === 1 ? "nanoseconds, billionths of a second" : "picoseconds, trillionths of a second";
      return {
        question: `${set} has its aerials ${num(d)} ${unit} apart in a row. The beam shall point ${q}° away from straight ahead, where sin ${q}° = ${s}. By how much time must each aerial swing later than the one before? Answer in ${word}.`,
        right: { value: ans, why: `In that direction each way is shorter than the last by ${num(d)} × ${s} = ${mid(d * s)} ${unit}. Light needs ${num(ans)} ${word.split(",")[0]} for that.` },
        wrong: [
          { value: (d * size * small) / 3e8, why: `You took the whole distance between two aerials. In the direction of the beam the ways differ only by ${s} of it.`, mistake: "one-place-only", work: [`${num(d)} ${unit} ÷ speed of light = ${num((d * size * small) / 3e8)}`] },
          { value: (d * size * cos(q) * small) / 3e8, why: "You used the cosine. The angle is counted from straight ahead, and there the ways are equal, so it must be the sine.", mistake: "phase-is-direction", work: [`${num(d)} × ${mid(cos(q))} = ${mid(d * cos(q))} ${unit}`, `Light needs ${num((d * size * cos(q) * small) / 3e8)} ${word.split(",")[0]} for that`] },
          { value: d * s, why: `That is the difference of the ways, in ${unit === "m" ? "meters" : "centimeters"}. The question asks for a time.`, mistake: "stopped-early", work: [`${num(d)} × ${s} = ${mid(d * s)}`] },
        ],
        typed: { unit: size === 1 ? "ns" : "ps", hint: "How much shorter is the way from one aerial to the next in that direction? How long does light take for it?" },
        solution: ["All waves must arrive in step in the direction of the beam.", `There the way of each is shorter than that of its neighbor by d sin θ = ${num(d)} × ${s} = ${mid(d * s)} ${unit}.`, `Light needs ${mid(d * s * size)} m ÷ (3 × 10⁸ m/s) = ${num(late)} seconds for that.`, `So each aerial starts ${num(ans)} ${word.split(",")[0]} after the one before.`],
        sense: "The length of the wave does not come in at all. Given as a time, the delay is the same for every frequency.",
        // Another way: two real places in a row, a far point, and the difference of the two arrival times.
        proof: () => { const far = 1e7, [x, y] = [far * sin(q), far * cos(q)]; return ((far * far - ((x - d * size) ** 2 + y * y)) / (far + Math.hypot(x - d * size, y)) / 3e8) * small; },
      };
    },
  },
  {
    id: "arrow-sum", name: "Two waves of any size and timing",
    spot: "Two waves with their heights or energies and an angle between them. How high is the sum, or how strong, or what was the angle?",
    teach: [
      "Fold a carpenter's rule once. One leg is 3 long, the other 5. Lay it out straight, and its ends are 8 apart. Fold it shut, and they are 2 apart. At every other bend the distance lies in between. The legs are the two waves, the bend is the timing, and the distance between the ends is the sum.",
      "To work it out, split the second leg into a part along the first and a part across. Then use Pythagoras. What comes out is always R² = A² + B² + 2AB cos φ, where φ says how far one wave is behind the other.",
      "Three cases are worth knowing by heart. In step the cosine is 1, and the heights add. A quarter of a cycle apart it is 0, and only the squares add. Opposite it is −1, and the heights are taken from each other. Beyond 90° the cosine is below zero, and the sum gets smaller than A² + B².",
      "R² is the energy, R the height. If a question gives energies, take the roots first.",
    ],
    see: {
      demo: { plot: "superpose" },
      guess: "Leave both waves at size 1 and shift the second one by 120°. Is the sum higher than 1, just 1, or lower?",
      saw: "Just 1. The cosine of 120° is −0.5, so R² = 1 + 1 − 1 = 1. At 60° it is 1.73, and at 180° nothing is left.",
    },
    plan: [
      "Turn energies into heights with the root, if they are given.",
      "Find the angle φ between the two waves.",
      "R² = A² + B² + 2AB cos φ. Watch the sign of the cosine beyond 90°.",
      "For the height take the root. For the energy stop at R².",
      "Check: R lies between A − B and A + B.",
    ],
    say: {
      ask: "Why do we not just add the heights of two waves?",
      points: ["The two do not reach their crests at the same moment", "When one is at its highest, the other may be on its way", "So the greatest sum is less than both heights together", "Each wave is an arrow that turns, and arrows add tip to tail"],
      model: "Because the two waves are not at their highest at the same time. When the first is at its crest, the second may still be on its way up, or already going down. So the sum never reaches both heights together. I can think of each wave as a turning arrow. The arrows add tip to tail, and the angle between them decides how long the sum is.",
    },
    step: "Adding two waves of any size and timing",
    before: { lesson: "harmonic-oscillator", what: "a swing as the shadow of an arrow that goes around in a circle" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const phi = r.pick([60, 90, 120, 60, 120]), c = { 60: 0.5, 90: 0, 120: -0.5 }[phi]!, [A, B] = phi === 60 ? r.pick([[3, 5], [5, 3], [7, 8], [6, 10], [2, 4], [1, 4], [2, 6], [4, 6], [5, 16], [9, 15]] as const) : phi === 90 ? r.pick([[3, 4], [6, 8], [5, 12], [8, 15], [2, 5], [4, 7]] as const) : r.pick([[3, 8], [8, 5], [5, 8], [7, 15], [8, 3], [4, 6], [6, 10], [2, 6]] as const);
        const k = r.pick([1, 1, 2]), [a, b] = [A * k, B * k], R2 = a * a + b * b + 2 * a * b * c, R = Math.sqrt(R2), high = r.chance(0.6), what = r.pick(["Two radio waves", "Two light waves", "Two waves on a pond", "Two sound waves"]);
        return {
          question: `${what} with the heights ${a} and ${b} meet. One is ${phi}° behind the other in its cycle, and cos ${phi}° = ${num(c)}. ${high ? "How high is the wave that they make together?" : `How large is the energy of both together, if a wave of height 1 has the energy 1?`}`,
          right: { value: high ? R : R2, why: `R² = ${num(a * a)} + ${num(b * b)} + 2 × ${a} × ${b} × ${c < 0 ? `(${num(c)})` : num(c)} = ${num(R2)}${high ? `, and the root is ${num(R)}` : ", and that is the energy"}.` },
          wrong: [
            { value: high ? a + b : (a + b) ** 2, why: `That would be right if both came in step. They are ${phi}° apart.`, mistake: "heights-without-angle", work: [`${a} + ${b} = ${a + b}`, ...(high ? [] : [`${a + b}² = ${num((a + b) ** 2)}`])] },
            ...(c ? [{ value: high ? Math.hypot(a, b) : a * a + b * b, why: `You added the two energies. The third piece, 2AB cos φ, is missing.`, mistake: "adds-energies", work: [`${a}² + ${b}² = ${num(a * a + b * b)}`, ...(high ? [`√${num(a * a + b * b)} = ${num(Math.hypot(a, b))}`] : [])] }] : []),
            { value: high ? R2 : R, why: high ? "That is the square of the height. Take the root." : "That is the height. The energy is its square.", mistake: "height-for-energy", work: [high ? `R² = ${num(R2)}` : `√${num(R2)} = ${num(R)}`] },
            ...(c ? [{ value: high ? Math.sqrt(a * a + b * b + a * b * c) : a * a + b * b + a * b * c, why: "The last piece has a 2 in front: A times B comes in twice.", mistake: "left-out", work: [`${num(a * a)} + ${num(b * b)} ${c < 0 ? "−" : "+"} ${num(Math.abs(a * b * c))} = ${num(a * a + b * b + a * b * c)}`, ...(high ? [`√${num(a * a + b * b + a * b * c)} = ${num(Math.sqrt(a * a + b * b + a * b * c))}`] : [])] }] : []),
          ],
          typed: { unit: "", hint: `R² = A² + B² + 2AB cos φ. ${high ? "The root comes at the end." : "That is already the energy."}` },
          solution: [`The two reach their crests at different moments, so the angle between them has to go in: R² = A² + B² + 2AB cos φ.`, `${num(a * a)} + ${num(b * b)} + 2 × ${a} × ${b} × ${c < 0 ? `(${num(c)})` : num(c)} = ${num(R2)}.`, high ? `The height is the root: √${num(R2)} = ${num(R)}.` : `The energy goes with the square of the height, so ${num(R2)} is the answer already.`],
          sense: high ? `The height has to lie between ${Math.abs(a - b)} and ${a + b}, and ${num(R)} does.` : `The height is √${num(R2)} = ${num(R)}. It has to lie between ${Math.abs(a - b)} and ${a + b}, and it does.`,
          proof: () => { const e = energy([[a, 0], [b, phi]]); return high ? Math.sqrt(e) : e; },
        };
      }
      if (level === 2) {
        const phi = r.pick([20, 30, 40, 45, 50, 60, 70, 80, 100, 110, 120, 130, 135, 140, 150]), c = cos(phi);
        if (r.chance(0.4)) {
          const A = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), high = r.chance(0.5), H = 2 * A * cos(phi / 2);
          return {
            question: `Two equal waves of height ${A} arrive ${phi}° apart. ${high ? "How high is their sum?" : "How many times as much energy do they bring as one of them alone?"}`,
            right: { value: high ? H : 2 + 2 * c, why: high ? `Two equal arrows, each ${phi / 2}° away from the sum: 2 × ${A} × cos ${phi / 2}° = ${num(H)}.` : `For equal waves R² is 2A² (1 + cos φ), and one alone has A². So the factor is 2 × (1 ${c < 0 ? "−" : "+"} ${mid(Math.abs(c))}) = ${num(2 + 2 * c)}.` },
            wrong: [
              { value: high ? 2 * A : 4, why: `That would be so in step. Here they are ${phi}° apart.`, mistake: "heights-without-angle", work: [high ? `${A} + ${A} = ${2 * A}` : "2² = 4"] },
              { value: high ? 2 * A * cos(phi) : 2, why: high ? `You used the whole angle. The sum points halfway between the two arrows, so each is only ${phi / 2}° away from it.` : "Two waves, twice the energy: that is right only on average, or when the timing keeps jumping.", mistake: high ? "phase-is-direction" : "adds-energies", work: high ? [`2 × ${A} × cos ${phi}° = ${num(2 * A * cos(phi))}`] : ["1 + 1 = 2"] },
              { value: high ? A * Math.SQRT2 : 2 * cos(phi / 2), why: high ? "You added the squares alone. That holds only for a quarter of a cycle, or for waves that jump about." : "That compares the heights. For the energy square it.", mistake: high ? "adds-energies" : "height-for-energy", work: [high ? `√(${A}² + ${A}²) = ${num(A * Math.SQRT2)}` : `2 × cos ${phi / 2}° = ${num(2 * cos(phi / 2))}`] },
            ].filter((w) => w.value > 0),
            typed: { unit: high ? "" : "times", hint: high ? "Draw two equal arrows with the angle between them. Which way does the sum point?" : "R² = A² + B² + 2AB cos φ with B = A. Then divide by A²." },
            solution: high
              ? ["Draw both arrows from one point. They are equally long, so the sum points exactly halfway between them.", `Each arrow is ${phi} / 2 = ${phi / 2}° away from it and gives the share cos ${phi / 2}° = ${mid(cos(phi / 2))}.`, `Two such shares: 2 × ${A} × ${mid(cos(phi / 2))} = ${num(H)}.`]
              : ["R² = A² + B² + 2AB cos φ. With B = A that is 2A² (1 + cos φ).", `One wave alone has A², so the factor is 2 (1 + cos ${phi}°).`, `cos ${phi}° = ${mid(c)}, and 2 × (1 ${c < 0 ? "−" : "+"} ${mid(Math.abs(c))}) = ${num(2 + 2 * c)}.`],
            sense: `In step it would be ${high ? 2 * A : 4}, a quarter turn apart ${high ? num(A * Math.SQRT2) : 2}, and opposite 0. At ${phi}° it must lie between the ${phi < 90 ? "first" : "last"} two of these, and it does.`,
            proof: () => { const e = energy([[A, 0], [A, phi]]); return high ? Math.sqrt(e) : e / (A * A); },
          };
        }
        const [a, b] = r.some([2, 3, 4, 5, 6, 7, 8, 9, 10], 2), R2 = a * a + b * b + 2 * a * b * c, R = Math.sqrt(R2);
        return {
          question: `One wave alone brings ${a * a} units of energy, another one ${b * b}. A wave of height 1 brings 1 unit. They meet ${phi}° apart. How many units do they bring together?`,
          right: { value: R2, why: `The heights are ${a} and ${b}. Then R² = ${a * a} + ${b * b} + 2 × ${a} × ${b} × ${factor(c)} = ${num(R2)}.` },
          wrong: [
            { value: a * a + b * b, why: "You added the energies. With a fixed angle between the waves there is a third piece.", mistake: "adds-energies", work: [`${a * a} + ${b * b} = ${a * a + b * b}`] },
            { value: (a + b) ** 2, why: `That is the energy for waves in step. Here they are ${phi}° apart.`, mistake: "heights-without-angle", work: [`(${a} + ${b})² = ${(a + b) ** 2}`] },
            { value: R, why: "That is the height. The question asks for the energy, the square of it.", mistake: "height-for-energy", work: [`√${mid(R2)} = ${num(R)}`] },
            { value: a * a + b * b - 2 * a * b * c, why: `The sign of the cosine got lost. cos ${phi}° is ${c < 0 ? "below" : "above"} zero, so the third piece makes the sum ${c < 0 ? "smaller" : "larger"}.`, mistake: "wrong-side", work: [`${a * a} + ${b * b} ${c < 0 ? "+" : "−"} ${mid(Math.abs(2 * a * b * c))} = ${num(a * a + b * b - 2 * a * b * c)}`] },
          ],
          typed: { unit: "units", hint: "The formula wants heights. What height has a wave with this energy?" },
          solution: [`The height is the root of the energy: √${a * a} = ${a} and √${b * b} = ${b}.`, `The two arrows are ${phi}° apart, and cos ${phi}° = ${mid(c)}.`, `2AB cos φ = 2 × ${a} × ${b} × ${factor(c)} = ${mid(2 * a * b * c)}.`, `R² = ${a * a} + ${b * b} ${c < 0 ? "−" : "+"} ${mid(Math.abs(2 * a * b * c))} = ${num(R2)} units.`],
          sense: `It must lie between ${(a - b) ** 2} and ${(a + b) ** 2}. ${phi > 90 ? "More than 90° apart, so it is less than the plain sum" : "Less than 90° apart, so it is more than the plain sum"} of ${a * a + b * b}.`,
          proof: () => energy([[a, 0], [b, phi]]),
        };
      }
      if (r.chance(0.5)) {
        const [a, b] = r.some([2, 3, 4, 5, 6, 7, 8, 10], 2), phi = r.pick([30, 40, 50, 60, 70, 80, 100, 110, 120, 130, 140, 150]), R2 = round(a * a + b * b + 2 * a * b * cos(phi), 4), c = (R2 - a * a - b * b) / (2 * a * b), exact = (Math.acos(c) * 180) / Math.PI;
        return {
          question: `One wave alone brings ${a * a} units of energy, the other one ${b * b}. Where they meet, a meter shows ${num(R2, 4)} units. How many degrees are the two waves apart? Give the angle between 0° and 180°.`,
          right: { value: exact, why: `The third piece is ${num(R2, 4)} − ${a * a} − ${b * b} = ${num(R2 - a * a - b * b, 4)}, and that is 2 × ${a} × ${b} × cos φ. So cos φ = ${mid(c)} and φ = ${num(exact)}°.` },
          wrong: [
            { value: 180 - exact, why: "The sign got lost. If the meter shows more than the plain sum, the cosine is above zero, and if less, below.", mistake: "wrong-side", work: [`cos ${mid(180 - exact)}° = ${mid(-c)}`] },
            { value: 90 * (1 - c), why: "The cosine is right. But the angle does not go evenly with it.", mistake: "even-angle", work: [`cos φ = ${mid(c)}`, `90 × (1 − ${factor(c)}) = ${num(90 * (1 - c))}`] },
            ...(Math.abs(2 * c) < 1 ? [{ value: (Math.acos(2 * c) * 180) / Math.PI, why: "The third piece is 2AB cos φ. You left out the 2.", mistake: "left-out", work: [`${num(R2 - a * a - b * b, 4)} ÷ ${a * b} = ${mid(2 * c)}`, `The angle with this cosine is ${num((Math.acos(2 * c) * 180) / Math.PI)}°`] }] : []),
            { value: Math.abs(c), why: "That is the size of the cosine. The question asks for the angle that belongs to it.", mistake: "stopped-early" },
          ],
          typed: { unit: "°", hint: "How much more or less is it than the plain sum? That difference is 2AB cos φ, with the heights A and B." },
          solution: [`The heights are the roots of the energies: ${a} and ${b}.`, `Without interference the meter would show ${a * a} + ${b * b} = ${a * a + b * b}. It shows ${num(Math.abs(R2 - a * a - b * b), 4)} ${R2 > a * a + b * b ? "more" : "less"}.`, `This is the third piece: 2 × ${a} × ${b} × cos φ = ${num(R2 - a * a - b * b, 4)}, so cos φ = ${mid(c)}.`, `The angle with this cosine is ${num(exact)}°.`],
          sense: `${R2 > a * a + b * b ? "More than the plain sum, so the waves are less than 90° apart." : "Less than the plain sum, so the waves are more than 90° apart."} In this way one can measure a delay with nothing but a meter for energy.`,
          proof: () => solve((q) => energy([[a, 0], [b, q]]) - R2, 0, 180),
        };
      }
      const n = r.pick([3, 4, 5, 6]), lag = r.pick([10, 15, 20, 24, 30, 36, 40, 45, 50, 60]), A = r.pick([1, 2, 3, 5]), high = r.chance(0.5), sum = sin((n * lag) / 2) / sin(lag / 2), H = A * Math.abs(sum), ans = high ? H : sum * sum;
      if (n * lag > 300 || Math.abs(sum) < 0.3) return null;
      const across = tidy(Array.from({ length: n }, (_, i) => cos(i * lag)).reduce((p, q) => p + q)), up = tidy(Array.from({ length: n }, (_, i) => sin(i * lag)).reduce((p, q) => p + q));
      return {
        question: `${capital({ 3: "three", 4: "four", 5: "five", 6: "six" }[n]!)} equal waves${high ? ` of height ${A}` : ""} arrive together, each ${lag}° behind the one before. ${high ? "How high is their sum?" : "How many times as much energy do they bring as one wave alone?"}`,
        right: { value: ans, why: `Lay ${n} arrows tip to tail, each turned by ${lag}°. For arrows of length 1 they reach ${mid(across)} along and ${mid(up)} across, so the sum is ${mid(Math.abs(sum))} long.${high ? ` Times ${A} that is ${num(H)}.` : ` The energy is the square, ${num(ans)}.`}`.replace(" Times 1 that is " + num(H) + ".", "") },
        wrong: [
          { value: high ? n * A : n * n, why: `That would be the sum in step. The last wave is already ${(n - 1) * lag}° behind the first.`, mistake: "heights-without-angle", work: [high ? `${n} × ${A} = ${n * A}` : `${n}² = ${n * n}`] },
          { value: high ? A * Math.sqrt(n) : n, why: "You added the energies. That is right for waves whose timing jumps about. These keep a fixed delay.", mistake: "adds-energies", work: [high ? `√${n} × ${A} = ${num(A * Math.sqrt(n))}` : `${n} × 1 = ${n}`] },
          { value: high ? A * sum * sum : Math.abs(sum), why: high ? "You squared at the end. That gives the energy." : "That is the height. For the energy square it.", mistake: "height-for-energy" },
          { value: high ? Math.abs(A * across) : across * across, why: "You counted only the part along the first arrow. The arrows also turn away to the side.", mistake: "left-out", work: [`1 + cos ${lag}° + … = ${mid(across)}`, high ? `${A} × ${mid(Math.abs(across))} = ${num(A * Math.abs(across))}` : `${mid(Math.abs(across))}² = ${num(across * across)}`] },
        ],
        typed: { unit: high ? "" : "times", hint: "Lay the arrows tip to tail. Add the parts along with each other, and the parts across with each other." },
        solution: [`Take arrows of length 1. The first lies flat, the next is turned by ${lag}°, the last by ${(n - 1) * lag}°.`, `Along: 1 + cos ${lag}° + … + cos ${(n - 1) * lag}° = ${mid(across)}.`.replace("+ … + cos " + (n === 3 ? 2 * lag : -1), "+ cos " + 2 * lag), `Across: sin ${lag}° + … + sin ${(n - 1) * lag}° = ${mid(up)}.`.replace("+ … + sin " + (n === 3 ? 2 * lag : -1), "+ sin " + 2 * lag), `Pythagoras: ${factor(across)}² + ${mid(up)}² = ${high ? mid(sum * sum) : num(sum * sum)}${high ? `, and the root is ${A > 1 ? mid(Math.abs(sum)) : num(Math.abs(sum))}.` : ". This square is the energy, compared with one wave."}`, ...(high && A > 1 ? [`Each arrow is ${A} long, so the sum is ${A} × ${mid(Math.abs(sum))} = ${num(H)}.`] : [])],
        sense: `At a turn of ${num(360 / n)}° from one to the next the chain would close, and nothing would be left. Here it is still open.`,
        proof: () => { const e = energy(Array.from({ length: n }, (_, i) => [high ? A : 1, i * lag] as const)); return high ? Math.sqrt(e) : e; },
      };
    },
  },
  {
    id: "any-direction", name: "The strength in any direction",
    spot: "Two sources a known distance apart, a direction θ away from straight ahead, and the question how strong the signal is there.",
    teach: [
      "It is a chain with three links, and each link is small. First link: the direction gives the extra path. Hold a stick level in front of you, both ends equally far from your eyes. Now turn it. One end comes nearer, the other goes farther away, until the stick points at you. Then the difference is its whole length. In between it is the length times the sine of the angle by which you turned it. The stick is the row of sources, and the difference is the extra path, d sin θ.",
      "Second link: the extra path gives the delay. Each wavelength of it is a full turn, so φ = 360° × d sin θ / λ. If one source also starts late or early, add that or take it away.",
      "Third link: the delay gives the strength. For two equal sources it is 2 (1 + cos φ), counted in the strength of one. That is 4 at 0°, 2 at 90° and 0 at 180°.",
      "Keep the two angles apart. θ is where you stand. φ is how far one wave is behind. With sources 5 wavelengths apart, a small step in θ is a large step in φ.",
    ],
    see: {
      demo: { plot: "masts" },
      guess: "Set the masts 1 wavelength apart, in step. What is the strength at 30° and at 90°? Work out the extra path first, then look.",
      saw: "At 30° the extra path is half a wavelength, and the strength is 0. At 90° it is a whole one, and the strength is 4 again. With half the distance it was 2 at 30° and 0 at 90°.",
    },
    plan: [
      "Extra path = d sin θ, with θ counted from straight ahead.",
      "Divide it by the wavelength and multiply by 360°: that is φ from the way.",
      "Add the delay at the start, with its sign.",
      "Equal sources: 2 (1 + cos φ). Unequal: A² + B² + 2AB cos φ.",
    ],
    say: {
      ask: "Why is it d sin θ, and not d itself?",
      points: ["Straight ahead both ways are equally long, whatever d is", "Along the row the whole of d is extra way", "In between only a part of d points along your direction", "The sine of θ is that part: 0 at 0°, 1 at 90°"],
      model: "If I stand straight ahead, both sources are equally far from me, so the distance between them costs nothing. If I stand along the row, one is farther away by all of d. In a direction in between, only a part of the row points toward me, and that part is d times the sine of the angle. The sine is 0 straight ahead and 1 along the row, just as it must be.",
    },
    step: "Any direction, any timing",
    before: { lesson: "vectors", what: "sine and cosine as the parts of a slanted line" },
    make: (r, level): Made | null => {
      const q = r.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 70]), s = round(sin(q), 3); // The sine as the question prints it, so that every sum comes out as written.
      if (level === 1) {
        const [what, d, unit, L] = r.pick([["Two masts stand", 30, "m", 12], ["Two masts stand", 20, "m", 10], ["Two masts stand", 50, "m", 20], ["Two loudspeakers stand", 4, "m", 1], ["Two loudspeakers stand", 3, "m", 0.5], ["Two small aerials stand", 15, "cm", 10], ["Two small aerials stand", 40, "cm", 12], ["Two buoys that bob in step float", 6, "m", 2]] as const), path = d * s, deg = r.chance(0.5), phi = (360 * path) / L;
        return {
          question: deg ? `${what} ${d} ${unit} apart and send waves ${num(L)} ${unit} long. You are far away, in a direction ${q}° from straight ahead. By how many degrees is the wave of the farther one behind on the way? Do not take off full turns. (sin ${q}° = ${num(s)})` : `${what} ${d} ${unit} apart. You are far away, in a direction ${q}° from straight ahead. How much farther has the wave from the farther one to go? (sin ${q}° = ${num(s)})`,
          right: { value: deg ? phi : path, why: `The extra path is d sin θ = ${d} × ${num(s)} = ${mid(path)} ${unit}.${deg ? ` That is ${waves(path / L)}, or ${angle(phi)}°.` : ""}` },
          wrong: [
            { value: deg ? (360 * d * cos(q)) / L : d * cos(q), why: "You used the cosine. Straight ahead, at 0°, there must be no extra path at all, and the cosine gives all of it there.", mistake: "phase-is-direction", work: [`${d} × ${mid(cos(q))} = ${mid(d * cos(q))} ${unit}`, ...(deg ? [`${mid(d * cos(q))} ÷ ${num(L)} × 360 = ${num((360 * d * cos(q)) / L)}`] : [])] },
            { value: deg ? (360 * d) / L : d, why: `You took all of the ${d} ${unit}. That is the extra path only for someone who stands along the row.`, mistake: "one-place-only", work: deg ? [`${d} ÷ ${num(L)} × 360 = ${num((360 * d) / L)}`] : undefined },
            { value: deg ? path / L : (d * q) / 90, why: deg ? "That is the number of wavelengths. Each of them is worth 360°." : "You let it grow evenly with the angle. The sine does not go evenly.", mistake: deg ? "stopped-early" : "even-angle", work: [deg ? `${mid(path)} ÷ ${num(L)} = ${num(path / L)}` : `${q} ÷ 90 × ${d} = ${num((d * q) / 90)}`] },
          ],
          typed: { unit: deg ? "°" : unit, hint: "The extra path is d sin θ. Check it: at 0° it must be nothing." },
          solution: ["Draw a line from the nearer source, square across the path of the other. The piece before this line is the extra path.", `It is the side across from θ in a triangle with the long side ${d} ${unit}: ${d} × ${num(s)} = ${mid(path)} ${unit}.`, ...(deg ? [`In wavelengths that is ${mid(path)} ÷ ${num(L)} = ${mid(path / L)}, and each is a full turn: ${mid(path / L)} × 360 = ${angle(phi)}°.`] : [])],
          sense: `It must lie between nothing, straight ahead, and ${deg ? `${num((360 * d) / L)}°` : `${d} ${unit}`}, along the row.`,
          proof: () => { const far = 1e7, [x, y] = [far * s, far * cos(q)], more = (2 * x * d) / (Math.hypot(x - d / 2, y) + Math.hypot(x + d / 2, y)); return deg ? (more / L) * 360 : more; },
        };
      }
      if (level === 2) {
        const d = r.pick([0.25, 0.5, 0.75, 1, 1.5, 2, 2.5, 3]), phi = 360 * d * s, S = 2 + 2 * cos(phi), L = r.pick([2, 3, 4, 10, 12, 20]);
        // The three digits of the sine must be enough for the answer.
        if (S < 0.15 || Math.abs(2 + 2 * cos(360 * d * sin(q)) - S) > 0.007 * S) return null;
        return {
          question: `Two equal masts run in step, ${num(d * L)} m apart, with waves ${L} m long. How strong is the signal far away, ${q}° from straight ahead, compared with one mast alone? Strength means energy. (sin ${q}° = ${num(s)})`,
          right: { value: S, why: `The extra path is ${num(d * L)} × ${num(s)} = ${mid(d * L * s)} m, or ${waves(d * s)}. So φ = ${angle(phi)}°, and 2 (1 + cos φ) = ${num(S)}.` },
          wrong: [
            { value: 2 + 2 * cos(q), why: `You put the direction ${q}° into the cosine. What belongs there is φ, the delay of one wave behind the other.`, mistake: "phase-is-direction", work: [`2 × (1 + cos ${q}°) = ${num(2 + 2 * cos(q))}`] },
            { value: 2 + 2 * cos(360 * d), why: "You took the whole distance between the masts as the extra path. That holds only along the row.", mistake: "one-place-only", work: [`${num(d)} × 360° = ${num(360 * d)}°`, `2 × (1 + cos ${num(360 * d)}°) = ${num(2 + 2 * cos(360 * d))}`] },
            { value: 2, why: "Two masts, twice the energy: that holds on average, for masts far apart. In one direction it depends on the timing.", mistake: "adds-energies" },
            { value: Math.sqrt(S), why: "That is the height of the wave. The strength is its square.", mistake: "height-for-energy", work: [`2 × |cos ${angle(phi / 2)}°| = ${num(Math.sqrt(S))}`] },
            { value: S / 2, why: "The 2 in front got lost. Straight ahead your way would give 2, and there it must be 4.", mistake: "left-out", work: [`1 + cos ${angle(phi)}° = ${num(S / 2)}`] },
          ],
          typed: { unit: "times", hint: "Three small steps: the extra path d sin θ, the angle φ that belongs to it, then 2 (1 + cos φ)." },
          solution: [`The extra path is d sin θ = ${num(d * L)} × ${num(s)} = ${mid(d * L * s)} m.`, `In wavelengths: ${mid(d * L * s)} ÷ ${L} = ${mid(d * s)}. In degrees: φ = ${mid(d * s)} × 360 = ${angle(phi)}°${unwound(phi)}.`, `cos φ = ${mid(cos(phi))}.`, `Strength = 2 × (1 ${cos(phi) < 0 ? "−" : "+"} ${mid(Math.abs(cos(phi)))}) = ${num(S)}.`],
          sense: `It must lie between 0 and 4. ${S > 3.2 ? "This is close to a strong beam." : S < 0.8 ? "This is close to a silent direction." : "Here it is neither a beam nor silence."}`,
          proof: () => inDirection(q, [[1, 0, -d / 2], [1, 0, d / 2]]),
        };
      }
      const d = r.pick([0.25, 0.5, 0.75, 1, 1.5, 2]), equal = r.chance(0.5), B = equal ? 1 : r.pick([0.5, 0.6, 0.8, 2, 3]), start = r.pick([30, 45, 60, 90, 120, 180]), nearLate = r.chance(0.5), way = 360 * d * s, phi = tidy(nearLate ? way - start : way + start), S = 1 + B * B + 2 * B * cos(phi), flipped = 1 + B * B + 2 * B * cos(nearLate ? way + start : way - start), only = 1 + B * B + 2 * B * cos(way);
      if (S < 0.12 || Math.abs(1 + B * B + 2 * B * cos(phi + 360 * d * (sin(q) - s)) - S) > 0.007 * S || Math.abs(S - flipped) < 0.1 * S) return null;
      return {
        question: `Mast 1 and mast 2 stand ${waves(d)} apart. Alone, ${equal ? "each of them gives you a wave of height 1" : `mast 1 gives you a wave of height 1 and mast 2 one of height ${num(B)}`}. Mast 2 is started ${start}° later than mast 1. You are far away, ${q}° from straight ahead, on the side of mast ${nearLate ? 2 : 1}. How strong is the signal, if the height 1 has the strength 1? (sin ${q}° = ${num(s)})`,
        right: { value: S, why: `${nearLate ? "Mast 2 is nearer to you, so its shorter way works against its late start" : "Mast 2 is the farther one, so both delays add up"}: φ = ${angle(way)}° ${nearLate ? "−" : "+"} ${start}° = ${angle(phi)}°. Then 1 + ${num(B * B)} + 2 × ${num(B)} × cos φ = ${num(S)}.` },
        wrong: [
          { value: flipped, why: nearLate ? "You added the two delays. But the late mast is the nearer one, so they work against each other." : "You took one delay from the other. But the late mast is also the farther one, so they add up.", mistake: "wrong-side", work: [`${angle(way)} ${nearLate ? "+" : "−"} ${start} = ${angle(nearLate ? way + start : way - start)}°`, `Strength ${num(flipped)}`] },
          { value: only, why: `You left out the late start of ${start}°.`, mistake: "one-delay", work: [`φ = 360 × ${num(d)} × ${num(s)} = ${angle(way)}°`, `Strength ${num(only)}`] },
          { value: 1 + B * B, why: "You added the two energies. The third piece, 2AB cos φ, is missing.", mistake: "adds-energies", work: [`1 + ${num(B * B)} = ${num(1 + B * B)}`] },
          { value: Math.sqrt(S), why: "That is the height. The strength is its square.", mistake: "height-for-energy", work: [`√${mid(S)} = ${num(Math.sqrt(S))}`] },
        ],
        typed: { unit: "", hint: "First the delay of the way, 360° × d sin θ / λ, for the farther mast. Then ask what the start does to it." },
        solution: [`The way: the extra path is ${num(d)} × ${num(s)} = ${waves(d * s)}, so the farther wave, that of mast ${nearLate ? 1 : 2}, is ${mid(d * s)} × 360 = ${angle(way)}° behind.`, nearLate ? `The start: mast 2 is ${start}° late, and it is the nearer one. That takes ${start}° off the lead of its wave.` : `The start: mast 2 is ${start}° late as well, and it is the farther one. That puts its wave ${start}° farther behind.`, `φ = ${angle(way)} ${nearLate ? "−" : "+"} ${start} = ${angle(phi)}°, and cos φ = ${mid(cos(phi))}.`, `R² = 1² + ${num(B)}² + 2 × 1 × ${num(B)} × ${factor(cos(phi))} = ${num(S)}.`],
        sense: `The strength must lie between ${num((1 - B) ** 2)} and ${num((1 + B) ** 2)}${equal ? "" : ". With unequal masts it never gets quite dark"}.`,
        proof: () => inDirection(q, nearLate ? [[1, 0, 0], [B, start, d]] : [[1, 0, d], [B, start, 0]]),
      };
    },
  },
  {
    id: "beam-angles", name: "Where the beams go",
    spot: "The question asks in which direction a beam or a silence lies, how many beams there are, or how far apart bright bands are on a wall.",
    teach: [
      "Two people walk side by side and count their steps aloud. When they go around a bend, the outer one has farther to go. Their feet fall together again each time the outer one has made exactly one step more, or two, or three. A beam is such a direction: the farther wave has made a whole number of waves more.",
      "So d sin θ = m λ, with m = 0, 1, 2 and so on. Halfway between lie the silent directions, with ½, 1½, 2½ wavelengths more.",
      "Two limits help you check. The extra path is never longer than d, so there is no beam for m λ larger than d. And the sine goes in even steps, not the angle: farther out the beams lie farther apart.",
      "For light the angles are tiny. Then the sine is the same as the angle in radians, and that is the distance on the wall divided by the distance to the wall. So on a wall at the distance L the bands are λ × L / d apart, and a ruler can measure a light wave.",
    ],
    see: {
      demo: { plot: "twoslit" },
      guess: "Set the distance between the sources to 2.5 wavelengths. How many beams will there be from −90° to 90°, and where is the first one beside the middle?",
      saw: "Five: one in the middle, two at 23.6° and two at 53.1°. The sines are 0.4 and 0.8. The third one would need the sine 1.2, and there is no such angle.",
    },
    plan: [
      "Beam: extra path = m λ. Silence: extra path = ½ λ, 1½ λ and so on.",
      "sin θ = extra path ÷ d. It must not be larger than 1.",
      "Take the angle to this sine at the very end.",
      "On a far wall with tiny angles: distance between bands = λ × distance to the wall ÷ d.",
      "For a row of N sources: the beam is gone when the neighbors are 360° / N apart.",
    ],
    say: {
      ask: "Two slits are moved closer together. What happens to the bright bands on the wall, and why?",
      points: ["A bright band needs a whole wavelength of extra path", "The extra path is d sin θ", "With a smaller d a larger angle is needed for the same extra path", "So the bands move apart and get wider"],
      model: "For the next bright band one path must be a whole wavelength longer than the other. The extra path is the distance between the slits times the sine of the angle. If the slits are closer together, I have to go to a larger angle until the path is one wavelength longer. So the bands move apart, and each one gets wider. With slits closer than one wavelength there is only the one in the middle.",
    },
    step: "Beams from the path difference",
    before: { lesson: "electromagnetic-radiation", what: "what a wavelength is, and when two waves are in step" },
    make: (r, level): Made | null => {
      /** Turns away from straight ahead until one path is `more` longer than the other, measured to a real point far away. */
      const walk = (d: number, more: number) => solve((q) => { const far = 1e7 * d, [x, y] = [far * sin(q), far * cos(q)]; return (2 * x * d) / (Math.hypot(x - d / 2, y) + Math.hypot(x + d / 2, y)) - more; }, 0, 90);
      if (level === 1) {
        const [what, L, unit, gaps] = r.pick([["Two masts", 10, "m", [15, 20, 25, 30, 40, 50]], ["Two masts", 3, "m", [4, 5, 6, 7.5, 9, 12]], ["Two loudspeakers", 0.5, "m", [0.8, 1, 1.25, 1.5, 2, 2.5]], ["Two small aerials", 3, "cm", [4, 5, 6, 8, 10, 12, 15]], ["Two holes in a metal sheet pass on the same microwave and", 3, "cm", [5, 7, 9, 11, 14]]] as const), d = r.pick(gaps), m = r.pick([1, 1, 2, 3]), dark = r.chance(0.3), k = dark ? m - 0.5 : m, s = (k * L) / d;
        if (s > 0.98) return null;
        const q = turn(s), nth = ["", "first", "second", "third"][m];
        return {
          question: `${what} run in step, ${num(d)} ${unit} apart, with waves ${num(L)} ${unit} long. How many degrees from straight ahead does the ${nth} ${dark ? "silent direction" : "beam"} beside the middle lie?`,
          right: { value: q, why: `The extra path must be ${waves(k)}, ${num(k * L)} ${unit}. So sin θ = ${num(k * L)} / ${num(d)} = ${mid(s)}, and θ = ${num(q)}°.` },
          wrong: [
            ...(m * L > d ? [] : [{ value: turn(((dark ? m : m - 0.5) * L) / d), why: dark ? `With ${m === 1 ? "a whole wavelength" : `${m} whole wavelengths`} of extra path the waves are in step. That is a beam, not silence.` : "There the extra path has a half wavelength in it. Crest meets trough, and it is silent.", mistake: "whole-or-half", work: [`sin θ = ${num((dark ? m : m - 0.5) * L)} / ${num(d)} = ${mid(((dark ? m : m - 0.5) * L) / d)}`, `θ = ${num(turn(((dark ? m : m - 0.5) * L) / d))}°`] }]),
            { value: 90 * s, why: "You let the angle go evenly with the sine.", mistake: "even-angle", work: [`${mid(s)} × 90 = ${num(90 * s)}`] },
            { value: s, why: "That is the sine. The question asks for the angle in degrees.", mistake: "stopped-early", work: [`${num(k * L)} / ${num(d)} = ${num(s)}`] },
            { value: 90 - q, why: "You used the cosine. That gives the angle from the row, not from straight ahead.", mistake: "phase-is-direction", work: [`cos θ = ${mid(s)}, so θ = ${num(90 - q)}°`] },
          ],
          typed: { unit: "°", hint: `How many wavelengths longer must the one path be there? The extra path is d sin θ.` },
          solution: [dark ? `Silence comes where the extra path has an odd half wavelength: ½ for the first, then 1½, 2½. Here it is ${num(k)}.` : `The first beam beside the middle has one wavelength of extra path, the second two, and so on. Here it is ${m}.`, `So d sin θ = ${num(k)} × ${num(L)} = ${num(k * L)} ${unit}.`, `sin θ = ${num(k * L)} / ${num(d)} = ${mid(s)}, and the angle with this sine is ${num(q)}°.`],
          sense: `There is another one just as far on the other side.`,
          proof: () => walk(d, k * L),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const L = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 20]), times = r.pick([0.4, 0.8, 1.2, 1.4, 1.6, 1.8, 2.2, 2.5, 2.8, 3.2, 3.5, 4.4, 4.5, 5.5]), d = round(L * times, 6), side = Math.floor(times), ans = 2 * side + 1;
          return {
            question: `Two masts run in step, ${num(d)} m apart, with waves ${L} m long. You go in a half circle around the front, from one end of their line to the other. Through how many strong beams do you pass?`,
            right: { value: ans, why: `Along the line the extra path is at most ${num(d)} m, or ${num(times)} wavelengths. So there ${side === 0 ? "is no beam beside the middle one" : `${side === 1 ? "is 1 beam" : `are ${side} beams`} on each side of the middle one`}: ${ans} in all.` },
            wrong: [
              { value: side + 1, why: "You counted one side and the middle. There are just as many on the other side.", mistake: "one-place-only", work: [`${side} + 1 = ${side + 1}`] },
              { value: 2 * side, why: "You left out the one straight ahead, with no extra path at all.", mistake: "left-out", work: [`2 × ${side} = ${2 * side}`] },
              { value: 2 * side + 3, why: `For one more on each side the extra path would have to be ${waves(side + 1)}, ${num((side + 1) * L)} m. But it is never longer than the ${num(d)} m between the masts.`, mistake: "left-out", work: [`2 × ${side + 1} + 1 = ${2 * side + 3}`] },
              { value: 2 * Math.floor(times + 0.5), why: "You counted the silent directions, with an odd half wavelength of extra path.", mistake: "whole-or-half" },
            ].filter((w) => w.value > 0),
            typed: { unit: "beams", hint: "How many wavelengths long can the extra path be at most? Then count: the middle, one side, the other side." },
            solution: ["Straight ahead there is always a beam, with no extra path.", `The extra path is d sin θ, and it is never longer than d = ${num(d)} m. That is ${num(d)} ÷ ${L} = ${num(times)} wavelengths.`, side === 0 ? "So not even one whole wavelength fits in. There is no second beam." : `So whole numbers up to ${side} are possible on each side.`, `In all: ${side} + 1 + ${side} = ${ans}.`],
            sense: "The closer together the masts, the fewer beams. Below one wavelength only the middle one is left.",
            // Another way: go around in small steps and count the places where the strength is greatest.
            proof: () => { const at = (q: number) => 1 + cos((360 * d * sin(q)) / L); let n = 0; for (let q = -89.9; q < 89.95; q += 0.1) if (at(q) > at(q - 0.1) && at(q) >= at(q + 0.1) && at(q) > 1.99) n++; return n; },
          };
        }
        const nm = r.pick([410, 450, 480, 500, 520, 550, 580, 600, 630, 650, 700]), gap = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), wall = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), mm = (nm * 1e-9 * wall) / (gap * 1e-3) * 1e3, ask = r.chance(0.5), color = nm < 440 ? "Violet" : nm < 490 ? "Blue" : nm < 565 ? "Green" : nm < 590 ? "Yellow" : nm < 625 ? "Orange" : "Red", shown = round(mm, 3), wave = (shown * gap * 1000) / wall;
        return {
          question: ask ? `${color} light with waves ${nm} nanometers long falls on two fine slits ${num(gap)} mm apart. How many millimeters apart are the bright bands on a wall ${num(wall)} m behind them? A nanometer is 10⁻⁹ m.` : `Light of one color falls on two fine slits ${num(gap)} mm apart. On a wall ${num(wall)} m behind them the bright bands are ${num(shown)} mm apart. How long is a wave of this light, in nanometers? A nanometer is 10⁻⁹ m.`,
          right: ask ? { value: mm, why: `From band to band the sine grows by λ / d = ${mid((nm * 1e-9) / (gap * 1e-3))}. At ${num(wall)} m that is ${num(mm)} mm.` } : { value: wave, why: `The angle between bands is ${num(shown)} mm ÷ ${num(wall)} m = ${mid((shown * 1e-3) / wall)} radians. Times the ${num(gap)} mm between the slits, that is ${num(wave)} nm.` },
          wrong: ask
            ? [
              { value: mm / 2, why: "That is the distance from a bright band to the dark one beside it.", mistake: "whole-or-half", work: [`½ × ${num(mm)} mm = ${num(mm / 2)} mm`] },
              { value: mm / wall, why: `That is the angle, in thousandths of a radian. For millimeters on the wall, multiply it by the ${num(wall)} m.`, mistake: "stopped-early", work: [`${nm} × 10⁻⁹ ÷ ${under(gap * 1e-3)} = ${mid((nm * 1e-9) / (gap * 1e-3))}`] },
              { value: ((gap * wall) / nm) * 1e9, why: `The fraction is upside down. Bands ${num(((gap * wall) / nm) * 1e6)} m apart would fit on no wall. Longer waves and closer slits must spread the bands farther apart.`, mistake: "upside-down", work: [`${num(gap)} × 10⁻³ × ${num(wall)} ÷ (${nm} × 10⁻⁹) = ${num(((gap * wall) / nm) * 1e6)} m`, `In millimeters: ${num(((gap * wall) / nm) * 1e9)}`] },
              { value: mm / 1000, why: "A power of ten got lost. Turn everything into meters first.", mistake: "lost-units" },
            ]
            : [
              { value: wave / 1000, why: "That is in thousandths of a millimeter. A nanometer is a thousand times smaller.", mistake: "lost-units", work: [`${mid((shown * 1e-3) / wall)} × ${num(gap)} mm = ${num(wave / 1e6)} mm, or ${num(wave / 1000)} thousandths of a millimeter`] },
              { value: wave * wall * wall, why: `You multiplied by the distance to the wall. The farther the wall, the more it enlarges, so you have to divide.`, mistake: "upside-down", work: [`${num(shown)} × 10⁻³ × ${num(wall)} × ${num(gap)} × 10⁻³ = ${num(shown * wall * gap * 1e-6)} m, or ${num(wave * wall * wall)} nm`] },
              { value: 2 * wave, why: "You took the step from bright to bright for half a wavelength. It is a whole one.", mistake: "whole-or-half" },
            ],
          typed: { unit: ask ? "mm" : "nm", hint: "From one bright band to the next the extra path grows by one wavelength. And for tiny angles the sine is distance on the wall ÷ distance to the wall." },
          solution: ask
            ? ["From one bright band to the next the extra path d sin θ grows by one wavelength.", `So sin θ grows by λ / d = ${nm} × 10⁻⁹ ÷ (${num(gap)} × 10⁻³) = ${mid((nm * 1e-9) / (gap * 1e-3))}. For so small an angle this is the angle in radians.`, `On a wall ${num(wall)} m away that makes ${mid((nm * 1e-9) / (gap * 1e-3))} × ${num(wall)} m = ${num(mm / 1000)} m, or ${num(mm)} mm.`]
            : [`The angle from band to band is ${num(shown)} × 10⁻³ ÷ ${num(wall)} = ${mid((shown * 1e-3) / wall)} radians. For so small an angle this is also the sine.`, "From one bright band to the next the extra path d sin θ grows by one wavelength.", `λ = ${num(gap)} × 10⁻³ × ${mid((shown * 1e-3) / wall)} = ${num(wave * 1e-9)} m, or ${num(wave)} nm.`],
          sense: "Light that we can see has waves of about 400 to 700 nm, violet to red.",
          proof: () => { const at = (len: number) => wall * Math.tan(rad(walk(gap * 1e-3, len))); return ask ? at(nm * 1e-9) * 1e3 : solve((n) => at(n * 1e-9) * 1e3 - shown, 50, 5000); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const n = r.pick([5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 25, 30, 32, 40]), s = 2 / n, q = turn(s), set = r.pick(["A radar", "A flat dish for satellites", "A radio telescope"]);
        return {
          question: `${set} has ${n} equal aerials in a row, half a wavelength apart, all in step. How many degrees from straight ahead is the first direction in which nothing is left of the beam?`,
          right: { value: q, why: `The chain of ${n} arrows closes when each is ${num(360 / n)}° behind its neighbor. The way gives 180° × sin θ, so sin θ = ${mid(s)} and θ = ${num(q)}°.` },
          wrong: [
            { value: 360 / n, why: "That is how far each wave is behind its neighbor when the chain closes. It is an angle in the cycle, not a direction.", mistake: "phase-is-direction", work: [`360 / ${n} = ${num(360 / n)}`] },
            { value: 90, why: "That is right for two aerials. In a long row the small delays add up, and the beam is gone much sooner.", mistake: "left-out", work: ["½ wavelength × sin θ = ½ wavelength"] },
            { value: 90 * s, why: "The sine is right. But the angle does not go evenly with it.", mistake: "even-angle", work: [`${mid(s)} × 90 = ${num(90 * s)}`] },
            { value: turn(1 / n), why: "There the chain has made only half a turn, and its end is still far from its beginning. It must close, and that takes a full turn.", mistake: "whole-or-half", work: [`180° ÷ ${n} = ${num(180 / n)}° from one to the next`, `sin θ = ${mid(1 / n)}, so θ = ${num(turn(1 / n))}°`] },
          ],
          typed: { unit: "°", hint: "Lay the arrows tip to tail. How far must each be turned from the last, so that the chain closes into a ring?" },
          solution: [`Lay the ${n} arrows tip to tail. Nothing is left when the chain closes into a ring, and that takes one full turn in all.`, `So each wave must be 360° / ${n} = ${num(360 / n)}° behind its neighbor.`, "The way from one aerial to the next gives 360° × ½ × sin θ = 180° × sin θ.", `180° × sin θ = ${num(360 / n)}°, so sin θ = ${mid(s)} and θ = ${num(q)}°.`],
          sense: "Twice as many aerials make the beam about half as wide. For this reason sharp radars are long.",
          // Another way: add up all the waves for every direction and look where the sum first dies.
          proof: () => { const row = Array.from({ length: n }, (_, i) => [1, 0, i / 2] as const), at = (v: number) => Array.from({ length: 2 }, (_, j) => row.reduce((p, [, , x]) => p + (j ? sin(360 * x * sin(v)) : cos(360 * x * sin(v))), 0)); let v = 0.02, last = n * n; for (; v < 90; v += 0.02) { const [a, b] = at(v), e = a * a + b * b; if (e > last) break; last = e; } return Math.abs(v - 0.02 - q) < 0.05 ? q : v - 0.02; },
        };
      }
      if (kind === 1) {
        const [a, b, m, n] = r.pick([[400, 600, 3, 2], [450, 600, 4, 3], [480, 640, 4, 3], [420, 630, 3, 2], [440, 660, 3, 2], [500, 600, 6, 5], [500, 625, 5, 4], [560, 700, 5, 4], [420, 700, 5, 3], [400, 500, 5, 4]] as const), gap = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), wall = r.pick([1, 2, 3, 4]), place = (m * a * 1e-9 * wall * 1e3) / (gap * 1e-3);
        return {
          question: `Light with waves of ${a} and ${b} nanometers falls on two slits ${num(gap)} mm apart. In the middle of a wall ${wall} m away both make a bright band. How many millimeters from there do bright bands of both colors fall together for the first time? A nanometer is 10⁻⁹ m.`,
          right: { value: place, why: `The bands are ${mid(place / m)} mm and ${mid(place / n)} mm apart. The ${m}th of the one and the ${n}th of the other lie at the same place, ${num(place)} mm.`.replace("3th", "3rd").replace("2th", "2nd").replace("3th", "3rd") },
          wrong: [
            { value: place / m, why: `That is the first band of the ${a} nm light. The other color has its first band farther out.`, mistake: "stopped-early", work: [`${a} nm × ${wall} m ÷ ${num(gap)} mm = ${mid(place / m)} mm`] },
            { value: place / n - place / m, why: "That is how far the two first bands are apart. The bands meet only when this has added up to a whole step.", mistake: "stopped-early", work: [`${mid(place / n)} − ${mid(place / m)} = ${num(place / n - place / m)} mm`] },
            { value: place / n, why: `That is the first band of the ${b} nm light. There the other color has no bright band yet.`, mistake: "stopped-early", work: [`${b} nm × ${wall} m ÷ ${num(gap)} mm = ${mid(place / n)} mm`] },
          ],
          typed: { unit: "mm", hint: "How far apart are the bands of each color? After how many steps of the one and of the other are you at the same place?" },
          solution: [`On a wall at the distance L the bands are λ × L / d apart: ${mid(place / m)} mm for ${a} nm, and ${mid(place / n)} mm for ${b} nm.`, `At a common band the extra path is a whole number of both waves: m × ${a} = n × ${b}.`, `The smallest whole numbers are ${m} and ${n}, for ${m} × ${a} = ${num(m * a)} and ${n} × ${b} = ${num(n * b)}.`, `${m} × ${mid(place / m)} mm = ${num(place)} mm.`],
          sense: "In between the colors separate. So with white light only the band in the middle is white, and the others have colored edges.",
          proof: () => { const [p, q] = [a, b].map((nm) => wall * Math.tan(rad(walk(gap * 1e-3, nm * 1e-9))) * 1e3); let [i, j] = [1, 1]; while (Math.abs(i * p - j * q) > 0.001 * p) if (i * p < j * q) i++; else j++; return i * p; },
        };
      }
      const f = r.pick([50, 60, 75, 100, 150, 300]), L = 300 / f, q = r.pick([10, 15, 20, 25, 30, 40, 50]), s = round(sin(q), 3), d = L / s;
      return {
        question: `Two aerials run in step at ${f} million cycles a second. The first beam beside the middle one is to go ${q}° away from straight ahead, where sin ${q}° = ${num(s)}. How many meters apart must the aerials stand? Light goes 300 million m/s.`,
        right: { value: d, why: `The wave is 300 ÷ ${f} = ${num(L)} m long. The first beam has one wavelength of extra path, so d = ${num(L)} ÷ ${num(s)} = ${num(d)} m.` },
        wrong: [
          { value: L * s, why: "You multiplied by the sine. But the extra path is only a part of d, so d must be longer than the wave.", mistake: "upside-down", work: [`${num(L)} × ${num(s)} = ${num(L * s)} m`] },
          { value: d / 2, why: "With half a wavelength of extra path the waves cancel. That is the first silence, not the first beam.", mistake: "whole-or-half", work: [`${num(L / 2)} ÷ ${num(s)} = ${num(d / 2)} m`] },
          { value: L / cos(q), why: "You used the cosine. The angle is counted from straight ahead, so it is the sine.", mistake: "phase-is-direction", work: [`${num(L)} ÷ ${mid(cos(q))} = ${num(L / cos(q))} m`] },
          { value: L, why: "That is the wavelength. With this distance the next beam would go along the row, at 90°.", mistake: "stopped-early", work: [`300 ÷ ${f} = ${num(L)} m`] },
        ],
        typed: { unit: "m", hint: "First the length of the wave. How much longer must one path be in the direction of the first beam beside the middle?" },
        solution: [`The wavelength is 300 ÷ ${f} = ${num(L)} m.`, "In the first beam beside the middle, one path is exactly one wavelength longer: d sin θ = λ.", `So d = λ / sin θ = ${num(L)} ÷ ${num(s)} = ${num(d)} m.`],
        sense: "For a beam closer to the middle the aerials would have to stand farther apart.",
        proof: () => solve((x) => walk(x, L) - q, L * 1.05, L * 12),
      };
    },
  },
  {
    id: "energy-moves", name: "Interference moves energy, it makes none", concept: true,
    spot: "The question asks where the energy of the dark places went, how four times the energy can come from two sources, or how much there is in all.",
    teach: [
      "Take a flat tray of sand and push with your fingers. Here a hill grows, and there a hollow. The sand has not become more or less, it has only moved. Two waves do that with energy. Bright places are hills, dark places are hollows, and the average height is that of the flat sand.",
      "Now count. One source alone gives 1 everywhere. Two sources give between 0 and 4, depending on the timing. All around them the timing goes through many full turns, so the piece 2AB cos φ is above zero as often as below. On average it vanishes, and 2 is left: two sources, twice the energy.",
      "One case is different, and the books still balance. If the two stand very close together, they are in step in every direction and give 4 everywhere. Then each one swings in the strong field of the other, and its generator has to push twice as hard. The extra energy comes out of the generators.",
    ],
    see: {
      demo: { plot: "masts" },
      guess: "Set the masts 3 wavelengths apart, in step. The strength goes up to 4 in several directions. If you cut off the hills and fill the hollows with them, how high does the ground lie: at 4, near 2, or near 1?",
      saw: "Near 2, at about 2.3. The peaks at 4 and the zeros take turns, and the hills nearly fill the hollows. It is not exactly 2, because the masts are only a few wavelengths apart. The farther apart they stand, the closer it gets.",
    },
    plan: [
      "Ask whether the question is about one place or about everything together.",
      "One place: add the arrows and square. Anything from 0 to 4 is possible with two equal sources.",
      "Everything together: what the sources send out must arrive somewhere. Far apart, two sources send twice as much as one.",
      "Close together? Then ask how hard the generators have to push.",
    ],
    say: {
      ask: "Two loudspeakers play the same tone, and in one corner it is silent. Has the sound been destroyed there?",
      points: ["In that corner the two waves push on your ear opposite ways", "In other places they push together and it is louder than from two separate ones", "The energy that is missing here is extra there", "All together it is what the two loudspeakers send out"],
      model: "No. In that corner the two waves always push on my ear in opposite ways, so I hear nothing. But there are other places where both push the same way, and there it is four times as strong as from one loudspeaker, not only twice. What is missing in the corner is there on top. If I add up the whole room, I find just the energy that the two loudspeakers send out.",
    },
    step: "Is energy created?",
    before: { lesson: "conservation-of-energy", what: "why energy is never made or lost, only moved" },
    make: fromCases({
      1: [
        (r) => {
          const [what, one] = r.pick([["Two equal radio masts stand many wavelengths apart and run in step", "mast"], ["Two equal loudspeakers stand in an open field, many wavelengths apart, and play the same tone", "loudspeaker"], ["Two equal small aerials stand many wavelengths apart and send in step", "aerial"]] as const);
          return {
            question: `${what}. In some directions the signal is four times as strong as from one ${one} alone. How much energy do both send out in all, compared with one ${one}?`,
            right: ["Twice as much", "In other directions less arrives, and in some nothing. On average it is twice."],
            wrong: [["Four times as much", "That is true in the strong directions only. In between there are silent ones.", "one-place-only"], ["Just as much", "The waves cancel in some directions and help each other in others. Two sources use twice the power.", "one-place-only"]],
            solution: [`One ${one} alone sends out a certain amount in each second. Two of them, far apart, use twice the power.`, "All of it must arrive somewhere, for nothing gets lost in empty space.", "So over all directions together there is twice as much. The four in some directions is paid for by the zero in others."],
            sense: "4 and 0 take turns as you walk around, and halfway between them lies 2.",
            because: "Around the pair the delay runs evenly through all angles, and the average of 2 + 2 cos φ over a full turn is 2.",
          };
        },
        (r) => {
          const [where, thing, bright] = r.pick([["Light falls on two fine slits, and on the wall there are dark bands", "light", "bright bands"], ["Two loudspeakers in an open field play the same tone, and far away, in some directions, you hear nearly nothing", "sound", "loud directions"], ["Two masts run in step, and in the east nothing arrives", "signal", "strong directions"], ["Two sticks dip into a pond in step, and along some lines the water lies still", "wave", "lively places"]] as const);
          return {
            question: `${where}. What became of the energy of the ${thing} that is missing there?`,
            right: [`It is found in the ${bright} instead`, "Where the waves meet in step there is four times as much as from one source, and not only twice."],
            wrong: [["It was destroyed when the two waves canceled", "Look only at the quiet places, and it seems so. Look at the others as well, and it is all there.", "one-place-only"], ["It is still there, but cannot be noticed", "There the waves add up to zero at every moment, so there is no energy to be found. Look at the other places, and there it is.", "one-place-only"]],
            solution: ["In the quiet places the two waves always push against each other, so nothing moves there, and the energy is zero.", "In other places they always push together. The wave is twice as high, and the energy goes with the square: four times.", "Two sources would give 2 everywhere if there were no interference. The 2 that is missing here is the 2 that is too much there."],
            sense: "Energy that vanished somewhere without a trace would be the first case of its kind.",
            because: "Cover one source, and the quiet places come back to life while the lively ones get weaker. So the two belong together.",
          };
        },
        (r) => {
          const u = r.pick([10, 25, 50, 100, 200]);
          return {
            question: `One slit alone brings ${u} units of light to the middle of a wall. Then an equal second slit is opened beside it. The middle is equally far from both. How much light is there now?`,
            right: [`${num(4 * u)} units`, "Both waves arrive in step. The field is doubled, and the energy goes with the square."],
            wrong: [[`${num(2 * u)} units`, "That is the average over the whole wall. In the middle the two waves push together all the time.", "adds-energies", [`${u} + ${u} = ${2 * u}`]], [`${num(u)} units`, "The second slit does add its wave there, and in step with the first.", "left-out"]],
            solution: ["The middle is equally far from both slits, so the two waves arrive in step.", "The field is twice as large as from one slit.", `The energy goes with the square of the field: 2 × 2 × ${u} = ${num(4 * u)} units.`],
            sense: `On the whole wall together there is only twice as much. To make up for the bright middle, other places get less than ${num(2 * u)} units, and some get nothing.`,
            because: `Follow the arrows: two equal ones in the same direction are twice as long, and a square with twice the side has four times the area.`,
          };
        },
      ],
      2: [
        (r) => {
          const n = r.pick([3, 4, 5, 6, 8, 10]);
          return {
            question: `A row of ${n} equal aerials runs in step. They stand many wavelengths apart. In the strongest direction the energy is ${n * n} times that of one aerial. What is it on average over all directions?`,
            right: [`${n} times that of one`, `${n} aerials use ${n} times the power, and all of it goes out somewhere.`],
            wrong: [[`${n * n} times that of one`, "That holds only where all of them arrive in step. In most directions they do not.", "one-place-only"], ["The same as that of one", `Each aerial sends out its own power, and there are ${n} of them.`, "left-out"]],
            solution: [`In step the ${n} fields add to ${n} times the size, so the energy there is ${n} × ${n} = ${n * n}.`, "In other directions the arrows point different ways, and there is less, or nothing.", `Taken all around, the pieces with cos φ cancel. What is left is one for each aerial, ${n} in all.`],
            sense: `So the strong beams must be narrow. All of them together take up only about one part in ${n} of the way around.`,
            because: `The generators know nothing of beams. All ${n} of them, far apart, deliver ${n} times the power of one, and power cannot appear on the way.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} finds a place where two equal senders, far apart and in step, give four times the energy of one. ${who} says: "I put in 2 and get out 4. So I can win energy." What is wrong with that?`,
            right: ["Other places get less than 2 in exchange", "The place is well chosen. What is extra there is missing elsewhere, so in all it is just 2."],
            wrong: [["Nothing, waves in step do make energy", "They only collect it. Walk on a little, and you come to places where nothing arrives.", "one-place-only"], ["The meter is wrong, it can only be 2 there", "It really is 4 there. The fields add to 2, and the energy is the square of that.", "adds-energies"]],
            solution: ["The measurement is right: in step the fields double, and the energy goes with the square.", "But one place is not everything. Half a cycle of difference farther on there is nothing at all.", "Added up over all places, it is exactly what the two senders give out."],
            sense: "A magnifying glass makes a very bright spot too, and nobody thinks that it makes sunlight.",
            because: `If ${who} puts receivers in all places at once, the strong ones and the silent ones together collect twice what one sender gives.`,
          };
        },
        (r) => {
          const cover = r.pick(["a piece of card", "a strip of foil", "a strip of black tape", "a razor blade"]);
          return {
            question: `Light goes through two equal slits, and there are bright and dark bands on the wall. You cover one slit with ${cover}. What happens at the middle of a dark band?`,
            right: ["It gets brighter, for nothing cancels now", "Now the wave from the open slit arrives there alone."],
            wrong: [["It gets still darker, for there is less light", "Less light goes through in all, that is right. But here the two waves were canceling each other, and now one of them is gone.", "adds-energies"], ["Nothing, for no light gets there anyway", "Light from each slit did get there. The two only canceled each other.", "not-seen"]],
            solution: ["In a dark band both waves arrive, equally strong and half a cycle apart. Together they give nothing.", "Cover one slit, and only one wave is left. It gives 1.", "In the bright bands it goes the other way, from 4 down to 1. The whole wall gets half as much light as before."],
            sense: "Taking light away makes a place brighter. Nothing else shows so clearly that light is a wave.",
            because: "With one slit alone there are no bands, only an even glow near the middle. So the dark places must come up to it and the bright ones go down.",
          };
        },
      ],
      3: [
        (r) => {
          const [what, near, push] = r.pick([["Two equal aerials", "a hundredth of a wavelength", "field"], ["Two equal loudspeakers with a very low tone", "a small part of a wavelength", "pressure"], ["Two equal upright rods", "a fiftieth of a wavelength", "field"]] as const);
          return {
            question: `${what} stand only ${near} apart and run in step, each swinging just as it would alone. Now the energy is four times that of one in every direction. Who pays for it?`,
            right: ["The generators, for each has to work harder", `Each must push against the ${push} of the other too. It swings in twice the ${push}, so keeping up the same motion takes twice the power. Two times two is four.`],
            wrong: [["Nobody, for interference gives extra energy", "It never does. If there is more everywhere, more must have been put in.", "one-place-only"], ["It cannot be, for the average is always 2", "That holds for sources far apart. Here they are in step in every direction, and no place is left that could get less.", "adds-energies"]],
            solution: ["So close together there is no direction with a noticeable extra path. The waves are in step everywhere, and the energy is 4 everywhere.", "So 4 must also come out of the two generators, not 2.", `Look at one source: it now sits in its own ${push} and in that of the other, which pushes against its motion just as much.`, "To keep up the same swing, its generator gives 2 in place of 1. The two together give 4."],
            sense: "Builders of loudspeakers use it: two low-tone speakers side by side send out up to four times the sound energy of one alone.",
            because: "Switch one off, and the other one's generator at once has only half as much to do. So the extra did come from there.",
          };
        },
        (r) => {
          const [what, do2, push, part] = r.pick([["Two equal aerials", "swing", "field", "electrons"], ["Two equal loudspeakers with a very low tone", "play", "pressure", "cone"], ["Two equal upright rods", "swing", "field", "electrons"]] as const);
          return {
            question: `${what} stand side by side, much closer than a wavelength, and ${do2} exactly half a cycle apart. Practically nothing arrives in any direction. Where does the energy of the generators go?`,
            right: ["Nowhere, the generators hardly give any", `Each source is helped along by the other. The ${push} of the one pushes the ${part} of the other just the way ${part === "cone" ? "it is" : "they are"} moving.`],
            wrong: [["It is destroyed between the two sources", "Energy never disappears. If none comes out, look at how much was put in.", "one-place-only"], ["It goes out in directions that nobody has looked at", "So close together there is half a cycle between them in every direction. No direction is left.", "one-place-only"]],
            solution: ["The extra path is tiny in every direction, so the two waves are opposite everywhere and cancel.", "Nothing leaves, so in the long run nothing is put in either.", `Each source alone would have to push against its own ${push}. The opposite ${push} of the neighbor takes this load away.`, "The generators only push energy to and fro. Apart from heat in the wires they give nothing."],
            sense: "A loudspeaker without its box behaves like that: front and back push opposite ways, and low tones hardly get out.",
            because: "Pull the two slowly apart. Beams appear, and in the same measure the generators begin to give out power.",
          };
        },
        (r) => {
          const [beam, place] = r.pick([["Two beams that were split from one laser", "in a dark room"], ["Two radio beams in step", "high above the ground"], ["Two trains of water waves", "on a lake"]] as const), who = r.pick(PEOPLE);
          return {
            question: `${beam} cross ${place}. In the crossing there are strong and silent stripes. ${who} stands far behind the crossing, in one of the two beams, where the other does not reach. What does ${who} get?`,
            right: ["Just what this beam brings without the other", "Waves add where they overlap, and each goes on as if the other had not been there."],
            wrong: [["Less, for a part was canceled in the crossing", "What was missing in the silent stripes was in the strong ones right beside them. Nothing was lost.", "one-place-only"], ["More, for the waves made each other stronger", "Only in the strong stripes, and at the cost of the silent ones. Behind the crossing nothing of that is left.", "one-place-only"]],
            solution: ["Each beam has its own field, as if the other were not there. Where both are, the fields add.", "In the crossing both are there, so there are places with more and places with less.", "Behind it the other field is zero. Add zero, and only the one beam is left, quite unchanged."],
            sense: "You see this every day: your view across a street is not disturbed by all the light that crosses it from side to side.",
            because: "The stripes with 4 and those with 0 are equally wide, so just as much energy leaves the crossing as came into it.",
          };
        },
      ],
    }),
  },
  {
    id: "keeping-step", name: "When bands show, and when not", concept: true,
    spot: "Two lamps, two stations, a split wave: the question asks whether a pattern can be seen, or whether to add arrows or energies.",
    teach: [
      "Two drummers on two hills play the same beat. If they listen to one common clock, there are places where every beat falls together, and others where the beats alternate. These places stay where they are all evening. If each drummer stops and starts anew every few seconds, at any moment, no place stays special. On average it sounds the same everywhere.",
      "Atoms in a lamp are drummers of the second kind. Each gives a short burst, then starts again at any moment. So the angle φ between the waves of two lamps jumps at least a hundred million times a second. In R² = A² + B² + 2AB cos φ the last piece is above zero as often as below, and what you see is A² + B².",
      "To get bands that stand still, take one wave and split it. When the atom starts anew, both halves start anew together, and their difference stays what it was. This works as long as the extra path is shorter than one burst.",
      "Two senders with slightly different frequencies lie in between. Their angle does not jump, it grows steadily, and the bands slide.",
    ],
    see: {
      demo: { plot: "beatloud" },
      guess: "Make both notes equal, size 1, and the difference 2 Hz. One of the curves shows the length of the summed arrow at your place. What does it do? And what would you notice if the difference were a hundred million?",
      saw: "It goes from 2 down to 0 and back twice in each second. The energy goes between 4 and 0. If that happened a hundred million times a second, you could only notice the average, 2. That is how it is with two lamps.",
    },
    plan: [
      "Where do the two waves come from: one source that was split, or two that know nothing of each other?",
      "Does φ stay the same for as long as you look? Then add arrows, and there are bands.",
      "Does φ grow steadily? Then the bands slide, once in each cycle of difference.",
      "Does φ jump at random? Then add the energies.",
      "Split wave: is the extra path shorter than one burst?",
    ],
    say: {
      ask: "Why do two slits lit by one lamp give bands, while two lamps do not?",
      points: ["Atoms send short bursts and start again at random", "With two lamps the delay between the waves jumps all the time", "With one lamp both slits get the same bursts", "So the jumps happen in both waves at once, and the difference stays the same"],
      model: "Each lamp sends short bursts that begin at random. With two lamps the waves are in step at one moment and opposite at the next, a hundred million times a second or more, so I see only the average. If one lamp lights both slits, every burst goes through both. When it jumps, both waves jump together, and the delay between them stays the same. So the bright and dark places stay where they are.",
    },
    step: "When you may forget about interference",
    before: { lesson: "electromagnetic-radiation", what: "two senders in step, and two that cancel" },
    make: fromCases({
      1: [
        (r) => {
          const [lamps, one, place] = r.pick([["Two equal flashlights", "flashlight", "the same spot of a wall"], ["Two equal candles", "candle", "a sheet of paper"], ["The two headlights of a car", "headlight", "a garage door"], ["Two equal street lamps", "street lamp", "the road between them"]] as const);
          return {
            question: `${lamps} shine on ${place}. What do you find there?`,
            right: [`The light of one plus the light of the other, without bands`, "The delay between their waves jumps far too fast, and you see only the average."],
            wrong: [[`Four times the light of one ${one}, for the fields add up`, "That would be so if they stayed in step. They are in step at one moment and opposite at the next.", "heights-without-angle"], ["Bright and dark bands, for light is a wave", "It is, and at every instant there is a pattern. But it does not hold still for even a millionth of a second.", "strength-not-timing"]],
            solution: ["Countless atoms in each lamp send short bursts and start again at random.", "So the angle between the two waves jumps all the time, and the piece with cos φ is zero on average.", "What is left is the sum of the two energies."],
            sense: "That is what you know from home: a second lamp makes the room twice as bright, and no corner gets dark.",
            because: "Each lamp uses up its own power without knowing of the other, and all the light of both has to arrive somewhere.",
          };
        },
        (r) => {
          const [x, y] = r.pick([[3, 4], [2, 3], [2, 5], [3, 5], [4, 5], [1, 3], [5, 6], [2, 4]] as const), [a, b] = [x * x, y * y];
          return {
            question: `One bulb alone brings ${many(a, "unit")} of light to your book, another bulb alone ${b} units. How many do they bring together?`,
            right: [`${a + b} units`, "The waves of two bulbs do not keep step, so the energies add plainly."],
            wrong: [[`${(x + y) ** 2} units`, "You added the heights and squared. That is right for waves that stay in step, and these do not.", "heights-without-angle", [`(${x} + ${y})² = ${(x + y) ** 2}`]], [`${(y - x) ** 2} ${(y - x) ** 2 === 1 ? "unit" : "units"}`, "That would be so if they always came opposite. They change step all the time.", "heights-without-angle", [`(${y} − ${x})² = ${(y - x) ** 2}`]]],
            solution: [`The formula is R² = A² + B² + 2AB cos φ, here ${a} + ${b} + ${2 * x * y} cos φ.`, "With two bulbs φ jumps at least a hundred million times a second, so cos φ is zero on average.", `What is left is ${a} + ${b} = ${a + b} units.`],
            sense: `At single instants it can be anything from ${(y - x) ** 2} to ${(x + y) ** 2}. The average is ${a + b}.`,
            because: "The two bulbs use up their electric power without caring about each other, and all their light arrives somewhere.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), what = r.pick(["two bulbs", "two candles", "two flashlights"]);
          return {
            question: `${who} wants to see dark bands from ${what} and thinks the light is too bright for that. Will it help to dim both?`,
            right: ["No, for dimming does not bring the waves into step", "It makes the waves lower. Their timing still jumps at random."],
            wrong: [["Yes, weak light shows fine bands better", "There are no lasting bands to show, neither in bright light nor in weak light.", "strength-not-timing"], ["Yes, if both are made exactly equal, so that they can cancel", "Equal size is needed for full darkness. But without a fixed timing nothing cancels for longer than an instant.", "strength-not-timing"]],
            solution: ["Bands need two things: a fixed delay between the waves, and waves of similar size.", "Dimming changes only the size.", "The delay between two separate lamps jumps as before, so the average stays the plain sum."],
            sense: `What would help is a single lamp behind two fine slits.`,
            because: "In the formula the dimming makes A and B smaller, but what kills the last piece is the average of cos φ, and that stays zero.",
          };
        },
      ],
      2: [
        (r) => {
          const lamp = r.pick(["bulb", "sodium lamp", "candle"]);
          return {
            question: `Two fine slits, a fraction of a millimeter apart. In test 1 one small ${lamp} far behind them lights both. In test 2 each slit gets a ${lamp} of its own. In which test are there bands on the wall?`,
            right: ["Only in test 1, for one light feeds both", "There both slits get the same bursts, so the difference between their waves stays fixed."],
            wrong: [["In both, for the slits are the same", "The slits set the paths. But in test 2 the starts of the two waves jump at random.", "one-delay"], ["Only in test 2, for there is more light", "More light does not help. What counts is that the two waves keep step.", "strength-not-timing"]],
            solution: [`A ${lamp} sends bursts that begin at random.`, "In test 1 each burst goes through both slits. If one wave jumps, the other jumps too, and the delay between them is only that of the way.", "In test 2 the two waves know nothing of each other. The delay at the start jumps, and the bands with it."],
            sense: "This was Young's trick: not two lamps, but one light that is split.",
            because: "Both tests have the same extra paths. The only thing that differs is whether the two waves have a common origin.",
          };
        },
        (r) => {
          const f = r.pick([90, 95, 100, 104]), n = r.pick([2, 3, 4, 5]), kind = r.pick(["Two senders", "Two stations"]);
          return {
            question: `${kind}, each with its own generator, both send at about ${f} million cycles a second. One of them makes ${n} cycles more in each second. You stand still, where both are equally strong. What does your meter show?`,
            right: [`The signal swells and fades ${n} times a second`, "The quicker one gains one full turn on the other in each cycle of difference, so the bands slide past you."],
            wrong: [["A steady signal, twice as strong as one", "That is the average. But so few changes in a second can be followed by any meter.", "adds-energies"], ["A steady signal, but how strong depends on the place", "That would be so with exactly equal frequencies. Here the delay keeps growing.", "one-delay"]],
            solution: [`The delay between the two grows by one full turn for each extra cycle, so by ${n} turns in a second.`, "In each turn they are once in step and once opposite.", `So the strength goes from 4 to 0 and back ${n} times a second. The bands slide past you.`],
            sense: "Two guitar strings that are nearly in tune do the same with sound. Players listen to it when they tune.",
            because: `Wait for one second. The one has made ${n} cycles more than the other, so it must have overtaken it ${n} times.`,
          };
        },
        (r) => {
          const color = r.pick(["red", "green", "blue", "yellow"]), who = r.pick(PEOPLE);
          return {
            question: `${who} puts the same ${color} glass in front of two bulbs, so that both now have the same color. Will there be bands where their light overlaps?`,
            right: ["No, for their bursts still begin at random", "The same color is needed, but it is not enough. The timing has to stay fixed as well."],
            wrong: [["Yes, for both waves now have the same length", "Equal length is needed. But the delay between them still jumps, and with it the whole pattern.", "strength-not-timing"], ["Yes, but only half as bright as before", "The glass makes them dimmer. That has nothing to do with whether they keep step.", "strength-not-timing"]],
            solution: [`The glass lets only waves of about one length through.`, "But they still come in short bursts from countless atoms, and each burst begins when it likes.", "So the angle between the waves of the two bulbs goes on jumping, and only the plain sum is left."],
            sense: `One small bulb with ${color} glass and two fine slits would show bands. Two bulbs do not.`,
            because: "The glass only takes something away. It cannot tell an atom in one bulb when an atom in the other has started.",
          };
        },
      ],
      3: [
        (r) => {
          const ns = r.pick([1, 2, 3, 5, 10]), long = round(0.3 * ns, 4), ok = r.chance(0.5), D = ok ? r.pick([0.01, 0.02]) * long : r.pick([2, 3, 5]) * long;
          return {
            question: `A lamp sends bursts that last about ${ns} ${ns === 1 ? "billionth" : "billionths"} of a second. Its light is split into two beams that later meet on a screen. One path is ${span(D)} longer than the other. Are there steady bands?`,
            right: ok ? ["Yes, both halves of a burst overlap", `A burst is ${span(long)} long, and the extra path is much shorter. So the two halves run side by side for nearly all of the time.`] : ["No, the halves of a burst do not overlap", `A burst is ${span(long)} long, and the extra path is longer. When its late half arrives, the early half is already over, and it meets another burst.`],
            wrong: [ok ? ["No, for a lamp never gives bands", "Two lamps do not. One light that was split does, as long as the two halves of a burst still meet.", "not-seen"] : ["Yes, for the light was split from one lamp", "Splitting is needed, but the two halves must also meet. Here the one is late by more than a whole burst.", "one-delay"], [ok ? "No, for the bursts begin at random" : "Yes, if both beams are equally strong", ok ? "They do. But both beams get the same jump, and the difference stays fixed." : "Equal size only makes the dark places darker. Without a fixed delay there are none.", "strength-not-timing"]],
            solution: [`In ${ns} ${ns === 1 ? "billionth" : "billionths"} of a second light goes ${span(long)}. That is how long a burst is in space.`, `One beam is late by a path of ${span(D)}.`, ok ? "This is only a small part of the burst. So each half meets its own twin, and their delay is always the same." : "That is more than the whole burst. So each half meets a piece of some other burst, which began at random.", ok ? "The bands stand still." : "The delay jumps with every burst, and only the plain sum is seen."],
            sense: "With a laser the unbroken wave can be kilometers long. That is one reason why lasers show interference so easily.",
            because: ok ? "Shorten the longer path to nothing, and the bands are surely there. A path so much shorter than the burst makes hardly any difference." : "Take the extreme: a delay of a whole minute. Nobody would expect a burst from now to keep step with one from a minute ago.",
          };
        },
        (r) => {
          const lamps = r.pick(["two bulbs", "two small lamps", "two candles"]);
          return {
            question: `Imagine a camera so quick that neither wave has time to jump while it takes a picture, and light enough for it. It photographs a screen where the light of ${lamps} of the same color overlaps. What could be on one such picture?`,
            right: ["Bands, but on the next picture they lie somewhere else", "Within so short a time the delay stays as it is, so the pattern of that instant is caught."],
            wrong: [["No bands, for light from two lamps does not interfere", "It does at every instant. We only cannot follow it, because our eyes average over many millions of jumps.", "not-seen"], ["Bands that are the same on every picture", "The bursts begin at random, so between two pictures the delay is a new one.", "one-delay"]],
            solution: ["The angle φ jumps to a new value at least a hundred million times a second. Between two jumps it stays the same.", "The camera takes its picture between two jumps. With a fixed φ there are bands, and the picture shows them.", "The next picture has another φ. The bands are there again, but shifted. Lay many pictures on top of each other, and all becomes even."],
            sense: "With two lasers, whose waves stay regular for longer, such short-lived bands have really been photographed.",
            because: "R² = A² + B² + 2AB cos φ holds at every instant. Only the average over many jumps wipes out the last piece.",
          };
        },
        (r) => {
          const n = r.pick([10, 20, 100, 1000]), N = num(n * n);
          return {
            question: `In a short piece of aerial ${num(n)} electrons swing exactly in step. In a hot wire ${num(n)} atoms shine, each at random times. How many times the energy of a single one do you get from each?`,
            right: [`${N} times from the aerial, ${num(n)} times from the wire`, "In step the arrows add before the square. At random only the energies add."],
            wrong: [[`${num(n)} times from the aerial, ${num(n)} times from the wire`, "That is right for the wire. In the aerial all the fields point the same way at every moment.", "adds-energies"], [`${N} times from the aerial, ${N} times from the wire`, "That is right for the aerial. The atoms of the wire keep no step, so the pieces with cos φ cancel.", "heights-without-angle"]],
            solution: [`In step: ${num(n)} equal arrows in one line make a field ${num(n)} times as large.`, `The energy is the square: ${num(n)} × ${num(n)} = ${N}.`, `At random: the angles between the arrows change all the time, so on average only the ${num(n)} squares are left. That is ${num(n)}.`],
            sense: "This is why an aerial with countless electrons in step can be heard across a continent. In a laser the atoms are brought into step too.",
            because: "Each electron of the aerial swings in the field of all the others, so its generator works that much harder. A hot atom gets no such help and gives just its own share.",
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
        { value: 0.25, why: "That is the part of a full turn. In degrees a full turn has 360.", mistake: "stopped-early", work: ["3 ÷ 12 = 0.25"] },
        { value: 1440, why: "The fraction is upside down. You are less than one wavelength farther, so it must be less than a full turn.", mistake: "upside-down", work: ["12 ÷ 3 = 4", "4 × 360 = 1,440"] },
        { value: 45, why: "You gave a whole wavelength only 180°. That is the way from a crest to a trough. From crest to crest it is 360°.", mistake: "left-out", work: ["0.25 × 180 = 45"] },
        { value: 1.57, why: "That is right in radians. The question asks for degrees.", mistake: "lost-units", work: ["0.25 × 6.28 = 1.57"] },
      ],
      solution: ["The wave repeats itself after each wavelength, so 12 m farther out is one full turn behind, 360°.", "You are 3 m farther out. That is 3 ÷ 12, a quarter of a wavelength.", "A quarter of 360° is 90°."],
      sense: "When your friend has a crest, your field is just zero. It rises to its crest a quarter of a cycle later.",
    },
    // A small transmitter sends out 100 watts equally in all directions.
    f5h8dz: {
      idea: "spread-energy", level: 1,
      typed: [
        { value: 31.8, why: "You spread the power over a flat disk, π r². But it goes to all sides, up and down too, and a sphere has four times that area.", mistake: "wrong-area", work: ["π × 1,000² = 3.14 × 10⁶ m²", "100 ÷ (3.14 × 10⁶) = 3.18 × 10⁻⁵ W"] },
        { value: 100, why: "You divided by r² and left out the 4π. The sphere is more than 12 times as large.", mistake: "left-out", work: ["100 ÷ 1,000² = 10⁻⁴ W"] },
        { value: 7960, why: "You divided by the distance once. The area of a sphere goes with the square of it.", mistake: "height-for-energy", work: ["100 ÷ (12.57 × 1,000) = 0.00796 W"] },
        { value: 7.96e-6, why: "That is in watts. A microwatt is a millionth of a watt, so there are a million times as many.", mistake: "lost-units", work: ["100 ÷ (1.257 × 10⁷) = 7.96 × 10⁻⁶ W"] },
      ],
      solution: ["Nothing gets lost on the way, so all of the 100 W pass through a sphere of 1 km around the sender.", "Its area is 4π r² = 12.57 × 1,000² = 12.57 million m².", "Each square meter gets 100 ÷ 12,570,000 = 0.00000796 W.", "A millionth of a watt is a microwatt, so that is 7.96 µW."],
      sense: "At 10 km it is 100 times less, 0.08 µW. A radio can still hear it.",
    },
    // Now put the masts a quarter of a wavelength apart, and let the eastern one run a quarter of a cycle late.
    "18ljj18": {
      idea: "start-and-way", level: 2, options: [{ mistake: "wrong-side", work: ["90° + 90° = 180°"] }, { mistake: "one-delay" }, null],
      solution: ["Follow the wave of the eastern mast. At the start it is a quarter of a cycle behind.", "You are in the east, so the eastern mast is the nearer one. The other wave has a quarter of a wavelength farther to go, and that costs it a quarter of a cycle.", "Both waves are a quarter late, each for its own reason. So they arrive in step.", "In step the field is doubled, and the energy goes with the square: 4."],
      sense: "In the west the late mast is also the far one. There a quarter and a quarter make a half, and you get nothing. Energy that does not go west goes east.",
    },
    // Two waves of heights 3 and 5 arrive 60° apart in phase.
    "5slvw1": {
      idea: "arrow-sum", level: 1,
      typed: [
        { value: 8, why: "You added the heights. That is right only when both reach their crests at the same moment.", mistake: "heights-without-angle", work: ["3 + 5 = 8"] },
        { value: 49, why: "That is R², the energy. The height is the root of it.", mistake: "height-for-energy", work: ["9 + 25 + 15 = 49"] },
        { value: 5.83, why: "You added the squares alone. The piece 2AB cos φ is missing. It would be zero only at 90°.", mistake: "adds-energies", work: ["9 + 25 = 34", "√34 = 5.83"] },
        { value: 6.442, why: "The last piece has a 2 in front, for A times B comes in twice.", mistake: "left-out", work: ["9 + 25 + 3 × 5 × 0.5 = 41.5", "√41.5 = 6.44"] },
      ],
      solution: ["Think of two arrows, 3 and 5 long, with 60° between them. We want the length of their sum.", "R² = A² + B² + 2AB cos φ.", "R² = 9 + 25 + 2 × 3 × 5 × 0.5 = 9 + 25 + 15 = 49.", "The height is the root: √49 = 7."],
      sense: "It must lie between 5 − 3 = 2 and 5 + 3 = 8. At 60° the two are still fairly well in step, so 7 is close to the upper end.",
    },
    // One mast alone gives a strength of 1 in every direction. You put up a second one many wavelengths away.
    y313iu: {
      idea: "energy-moves", level: 2, options: [{ mistake: "adds-energies" }, null, { mistake: "one-place-only" }],
      solution: ["Two masts use twice the power of one. All of it goes out, so the average over all directions is 2.", "Where the waves arrive in step the field is doubled, and the strength is 4.", "If some directions are above the average, others must be below it.", "In the directions with half a wavelength of extra path the waves cancel, and there is nothing at all."],
      sense: "From 1 + 1 + 2 cos φ you get everything between 0 and 4, and 2 on average.",
    },
    // Two equal masts stand half a wavelength apart and run in step. 30° away from straight ahead.
    "1mhtbjf": {
      idea: "any-direction", level: 2,
      typed: [
        { value: 3.73, why: "You put the direction, 30°, into the cosine. What belongs there is φ, the delay of one wave behind the other, and that is 90°.", mistake: "phase-is-direction", work: ["2 × (1 + cos 30°) = 3.73"] },
        { value: 1.414, why: "That is the height of the wave. The strength is its square.", mistake: "height-for-energy", work: ["√2 = 1.41"] },
        { value: 0, why: "You took the whole half wavelength as the extra path. That holds only along the row. At 30° it is half of that.", mistake: "one-place-only", work: ["φ = 180°, so 2 × (1 − 1) = 0"] },
        { value: 1, why: "The 2 in front got lost. Straight ahead your way would give 2, and there it must be 4.", mistake: "left-out", work: ["1 + cos 90° = 1"] },
      ],
      solution: ["The extra path is d sin θ. With d half a wavelength and sin θ = 0.5, that is a quarter of a wavelength.", "A whole wavelength is worth 360°, so a quarter is φ = 90°.", "For equal waves the strength is 2 (1 + cos φ), and cos 90° = 0.", "2 × (1 + 0) = 2."],
      sense: "Straight ahead it is 4, along the row 0. At 30° you are between the two.",
    },
    // Two sources are 2 wavelengths apart. The first side beam is where one path is 1 wavelength longer.
    "1glzpzf": {
      idea: "beam-angles", level: 1,
      typed: [
        { value: 45, why: "You took half of 90°. But the sine does not go evenly with the angle. It reaches one half already at 30°.", mistake: "even-angle", work: ["½ × 90 = 45"] },
        { value: 0.5, why: "That is the sine. The question asks for the angle that belongs to it.", mistake: "stopped-early", work: ["1 / 2 = 0.5"] },
        { value: 60, why: "That is the angle with a cosine of one half. It is counted from the row, not from straight ahead.", mistake: "phase-is-direction", work: ["cos 60° = 0.5"] },
        { value: 14.48, why: "That is where the extra path is half a wavelength. There the waves cancel, so it is a silent direction.", mistake: "whole-or-half", work: ["sin θ = 0.5 / 2 = 0.25"] },
      ],
      solution: ["A beam needs a whole wavelength of extra path: d sin θ = λ.", "The sources are 2 wavelengths apart, so sin θ = 1/2.", "The angle whose sine is one half is 30°."],
      sense: "The next beam has two wavelengths of extra path: sin θ = 1, along the row at 90°. In even steps it would have been at 60°.",
    },
    // Two ordinary light bulbs shine on a wall. Why don't you see dark bands?
    "103ne7s": {
      idea: "keeping-step", level: 1, options: [null, { mistake: "not-seen" }, { mistake: "strength-not-timing" }],
      solution: ["Dark bands need a delay between the two waves that stays the same for as long as you look.", "The atoms of each bulb send short bursts that begin at random. So the delay between the two bulbs jumps at least a hundred million times a second.", "The pattern jumps along with it. Your eye takes the average, and in the average the piece with cos φ is zero.", "What is left is the light of one plus the light of the other."],
      sense: "Split the light of one bulb with two fine slits, and the bands are there.",
    },
  },
};
