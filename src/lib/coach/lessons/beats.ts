/** Beats: what the coach knows about the lesson. See README.md in the folder above. */
import { slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, ELECTRON, many, num, PEOPLE, PLANCK, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "average-for-beats", habit: "names", name: "Mixed up the pitch and the beats",
    thinking: "Two notes together give you two numbers: how high the sound is, and how often it swells. Both come from the same two frequencies, so it's easy to grab one when you wanted the other.",
    why: [
      "Hum a steady note into a microphone while a friend turns the volume up and down twice a second. Your humming might be 150 vibrations a second, and the knob goes at 2 a second. You can change either one without touching the other.",
      "Notes of 440 and 444 Hz give a note of 442 Hz that swells 4 times a second. If it swelled 442 times a second, no ear could follow it.",
    ],
    fix: "If you want to know how high the note sounds, take the average. If you want to know how often it swells, take the difference.",
    always: "The pitch is the average, and the beats are the difference.",
  },
  {
    id: "lost-half", habit: "part", name: "Lost or doubled a half",
    thinking: "This subject is full of halves. A beat fades and then swells again, and the slow factor is loud on its plus side and on its minus side. It's easy to leave one half out, or to count one twice.",
    why: [
      "Take two notes that are 1 vibration a second apart, and start them in step. After half a second one is half a vibration ahead, so they cancel and it's quiet. After a whole second it's a whole vibration ahead, and it's loud again. So going from loud to quiet takes half as long as going from loud to loud.",
      "The slow factor swings from +1 through 0 to −1 and back. At −1 the wave is upside down, but that sounds just as loud, so one full swing of the factor gives you two loud moments.",
    ],
    fix: "Say exactly what the question asks for, loud to loud or loud to quiet. Then count the halves.",
    always: "Loud to loud takes one whole vibration gained, and loud to quiet takes half of one.",
  },
  {
    id: "wrong-side", habit: "direction", name: "Went to the wrong side",
    thinking: "You had the right size of step, but you took it in the wrong direction, adding where you had to subtract or the reverse. That happens easily, because the size alone doesn't tell you which way to go.",
    why: [
      "Tune two guitar strings to the same note, then loosen one a little, and they beat. Now tighten it until it's a little too high, and they beat again in exactly the same way. Your ear hears how far apart they are, not which one is higher. But if tightening a string makes the beats slower, you know it was too low and is getting closer to the right note.",
      "So the size of a step never tells you its direction, and you need something else to decide. Often a simple case will do. Say a crest moves at 4 m/s through a group that moves at 2 m/s. After one second the crest is 2 m ahead, not 6.",
    ],
    fix: "Get the size of the step from the numbers and its direction from the words. Then check that your result is on the side the question describes.",
    always: "The numbers give the size, and the words give the direction.",
  },
  {
    id: "add-then-square", habit: "adding", name: "Mixed up adding and squaring",
    thinking: "There are two steps here. The waves add, and then the energy goes as the square of the sum. It's easy to skip one of them, or to do them in the wrong order.",
    why: [
      "Take two equal waves of size 1, in step. Each one alone has energy 1, so you'd expect 2 for both. But the air really swings twice as far, and it's also pushed twice as hard. Twice the force over twice the distance is 4.",
      "Half a beat later nothing moves, and the energy is 0. Halfway between 4 and 0 is 2. So adding the energies does tell you something. It gives you the average over a whole beat, just not the value at the loud moment.",
    ],
    fix: "For a single moment, add the sizes with their signs and then square. For the average over whole beats, square each size and then add.",
    always: "At one moment, add and then square. On average, square and then add.",
  },
  {
    id: "one-side-only", habit: "part", name: "Counted only one of the parts",
    thinking: "You found one part and worked it out well. But there's a second part that goes with it, and nothing about the first one reminds you of that.",
    why: [
      "Test the rule for a product, cos u × cos d, with u = 90° and d = 90°. The product is 0. If you take only the half with the sum, ½ cos 180°, you get −½, which can't be right. The half with the difference is ½ cos 0° = +½, and you need both to get 0. So a wave of changing strength always has one companion above it and one below.",
      "The echo from a moving car works the same way. The car runs into more waves than you sent, and then it follows the waves it sends back and crowds them again. For only one of those to count, the car would have to stand still during the other.",
    ],
    fix: "When you've found one part, look for its partner: above and below, there and back, one wave and the other.",
    always: "Once you've found one part, look for its partner before you answer.",
  },
  {
    id: "exact-and-placed", habit: "picture", name: "One exact frequency, and yet a change",
    thinking: "When you draw a wave on paper it has a beginning, an end and crests you can point to, and it still has one neat wavelength. So it seems a wave could have one exact frequency and still change, or be in one place.",
    why: [
      "Let a computer play three steady notes together, 438, 440 and 442 Hz, all in step at the start and the outer two softly. You hear one 440 Hz note that swells and fades twice a second. Nobody can tell it from a single note with a hand on the volume knob, so a note that changes in strength must contain the other two.",
      "Now turn it around. A wave with one exact frequency is the same today as tomorrow, and the same here as a mile away. Every crest is as high as the next, so nothing in it marks a moment or a place.",
    ],
    fix: "Ask whether anything about the wave changes: its strength, its rhythm, a beginning, an end, a place where it's strong. If so, it's a mixture of several frequencies.",
    always: "Only a wave that never changes and never ends has a single frequency.",
  },
  {
    id: "short-is-small", habit: "everyday", name: "Short things need little",
    thinking: "A short click is a small thing, so you'd expect it to need only a few notes close together, and a long note to need many. With most things in life, less does cost less.",
    why: [
      "If you can get to a piano, hold down the right pedal and clap your hands once. Many strings answer, low ones and high ones, because the short clap had something for all of them. Now sing one long note instead, and only a few strings answer.",
      "Or think of runners who start together on a round track. If they're almost equally fast, they stay in a bunch for many laps. If you want the bunch to fall apart quickly, they have to run at very different speeds.",
    ],
    fix: "Use spread × time = about 1. When the time gets shorter, the spread gets wider by the same factor.",
    always: "The shorter it is in time, the wider it is in frequency.",
  },
  {
    id: "ripples-for-lump", habit: "names", name: "Mixed up the ripples and the lump",
    thinking: "A wave like this has two speeds, and for both of them you divide an ω by a k. One is the speed of the crests and the other is the speed of the lump, so it's easy to swap them.",
    why: [
      "Throw a stone into a pond and keep your eye on the ring of waves. Small crests appear at the inner edge of the ring, run forward through it and die out at the outer edge. If the ring and the crests moved at the same speed, no crest could ever get through.",
      "Now with numbers. Take ω = 12 and 13 with k = 4 and 5. By themselves the waves move at 3 and 2.6 m/s. But the place where they're in step moves at (13 − 12) / (5 − 4) = 1 m/s, which isn't the speed of either wave.",
    ],
    fix: "Ask what you're following, one crest or the place where the waves agree. For a crest, divide ω by k. For the lump, divide the change in ω by the change in k.",
    always: "A crest moves at ω over k, and a lump at the difference in ω over the difference in k.",
  },
  {
    id: "crest-is-news", habit: "picture", name: "Thought a crest could carry a message",
    thinking: "You can point at a crest and follow it with your finger, and here it moves faster than light. So it seems like it could carry a message.",
    why: [
      "Point a laser at the left edge of the Moon and flick your wrist so the spot jumps to the right edge. A quick flick takes half a hundredth of a second, and light would need more than twice as long to cross the Moon. So the spot is faster than light, but nobody at the left edge can use it to send anything to the right. All of its light comes from your hand.",
      "A crest of a steady wave is like that spot. It's only the place where the sum happens to be large. The wave was already there before it, so the crest doesn't tell anyone anything new.",
    ],
    fix: "Look for what changes: a beginning, an end, a swell. That's where the message is, and no change gets anywhere faster than light in empty space.",
    always: "Ask what has changed, because only a change can tell you something.",
  },
  {
    id: "first-and-main", habit: "names", name: "Mixed up the first trace and the main part",
    thinking: "A signal has a faint beginning and a main part, and in a material they arrive at different times. It's easy to answer with one when the question asks for the other, or to think that the material slows down both.",
    why: [
      "When a marching band comes around the corner, you see the first player before the middle of the band reaches you. Both times are real, and the question decides which one you need.",
      "The wave in a material is the sum of the lamp's own field and the fields of the electrons it shakes. Every one of those moves at c, so the first trace arrives after distance / c, whatever the material is. The full strength comes later, once the electrons have settled into a steady rhythm.",
    ],
    fix: "See whether the question asks for the earliest moment or for the main part. The earliest trace always moves at c, and the main part moves at the speed of the lump.",
    always: "The first trace always moves at c, and the main part moves with the lump.",
  },
  {
    id: "ripples-with-particle", habit: "scaling", name: "Tied the ripples to the particle",
    thinking: "The ripples belong to the particle's wave, so it seems the two speeds must go together in some simple way. Maybe they're equal, or they grow together, or the ripples are as far above the speed of light as the particle is below it.",
    why: [
      "Think of a particle that hardly moves. Its momentum is almost zero, so its k is almost zero too, and its crests are miles apart. But it still has the energy of its mass, so the wave vibrates very fast. The whole wave goes up and down nearly at once over all those miles, which makes the crests race. So the slowest particle has the fastest ripples.",
      "The two speeds aren't equally far from the speed of light, either. When the particle goes at half the speed of light, the ripples go at 2 c, not 1.5 c. At a tenth of the speed of light they go at 10 c. The particle is where the lump is, and the lump moves at v.",
    ],
    fix: "Multiply the two speeds: ripples × particle = c². When one gets smaller, the other gets larger.",
    always: "The speed of the ripples times the speed of the particle is c².",
  },
  {
    id: "parts-as-numbers", habit: "adding", name: "Added the components like plain numbers",
    thinking: "There's a whole arrow here and there are its components. You added the components, or used one of these numbers where another was needed. If they were prices, adding them would be just right.",
    why: [
      "Say a room is 4 m long and 3 m wide. If you stretch a string from corner to corner, it's 5 m long, not 7 and not 4.",
      "Here's another test. Turn your x, y and z directions until one of them points along the wave. It's still the same wave with the same note, but now one component is the whole k and the others are zero. The plain sum of the components has changed, just because you turned your axes. The root of the sum of the squares hasn't.",
    ],
    fix: "Square each component, add the squares and take the root. Only then use the rule for the frequency.",
    always: "Square the components, add them, then take the root.",
  },
  {
    id: "turns-as-radians", habit: "units", name: "Mixed up turns and radians",
    thinking: "Both f and ω tell you how fast a wave vibrates, and both λ and k tell you how close together its crests are. They differ only by a 2π, and a bare number doesn't show whether it's counting turns or radians.",
    why: [
      "Look at the second hand of a clock. It makes 1 turn in a minute, and that's 6.28 radians in a minute. It's the same motion, counted in two different units.",
      "A wave with crests half a meter apart makes 2 full turns in each meter. So its k is 2 × 6.28 = 12.6 radians per meter, not 2.",
    ],
    fix: "Write the unit next to each number, vibrations or radians. One vibration is 2π radians.",
    always: "ω and k count radians, and every full turn is 2π of them.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Scaled it by the wrong factor",
    thinking: "You knew that one thing changes with the other, and that's right. How much it changes depends on the power in the rule, which could be the thing itself, its square, or 1 over its square. A different power slipped in, most often the plain one, because “twice this, twice that” is what everybody tries first.",
    why: [
      "Try 1/ω² with small numbers. At ω = 1 it's 1, at ω = 2 it's 1/4, and at ω = 3 it's 1/9. So if you double the frequency, a quarter is left, not half.",
      "In deep water, ω² is proportional to k. Go from k = 100 to k = 101, one percent more, and √k goes from 10 to 10.05, only half a percent more. That's why a group of water waves moves only half as fast as its crests.",
    ],
    fix: "Find the power in the rule before you scale anything: square, square root, or 1 over a square. Then put the factor into that power.",
    always: "Ask which power it is before you double anything.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "You did the harder part and got a number that's true. It's a step along the way, but after that much work it feels like the end.",
    why: [
      "Take two waves of sizes 3 and 1. Then 4 is the size at the loudest moment, 16 is the energy at that moment, and 4 is also how many times larger that is than the quietest energy. All three are right, but each one answers a different question.",
      "The unit often tells them apart. Beats are counted per second, a frequency on the dial is in kilohertz, and a ratio has no unit at all.",
    ],
    fix: "Say in words what your number is. Then read the last sentence of the question again and see if they match.",
    always: "Name your number in words, then read the last sentence again.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned a relation upside down",
    thinking: "You had the right two numbers but divided them the other way around, or multiplied where you had to divide. When they have names like ω and k, nothing warns you.",
    why: [
      "Let the units decide. ω is in radians per second and k is in radians per meter, so ω / k is in meters per second, which is a speed. k / ω is in seconds per meter, and that isn't a speed.",
      "Or try an extreme case. Two notes that are almost equal take very long to get out of step. So a tiny difference has to give a long time, and that means the time is 1 / difference.",
    ],
    fix: "Before you trust a fraction, make one of its numbers huge and ask what should happen to the answer.",
    always: "Check the unit, then try an extreme case.",
  },
];

/** Planck's constant as the problems give it, so that every sum comes out as written. */
const H = 6.63e-34;
const TAU = 2 * Math.PI, { sqrt, cos, sin, hypot } = Math;
type Wave = readonly [size: number, rate: number];
type Wrong = Made["wrong"][number];

/** A wrong number and how it comes about. */
const off = (value: number, mistake: string, why: string, ...work: string[]): Wrong => ({ value, why, mistake, ...(work.length && { work }) });
/** A wrong choice in words. Numbers that lie close together are given this way too, since the text itself is the answer. */
const not = (text: string, mistake: string, why: string, ...work: string[]): Wrong => ({ text, value: text, why, mistake, ...(work.length && { work }) });
/** A number to stand below a line: 4 × 10⁻⁷ and −3 need brackets there. */
const below = (x: number, digits = 3) => (/[×⁰-⁹⁻−]|¹|²|³/.test(num(x, digits)) ? `(${num(x, digits)})` : num(x, digits));
/** Leaves out wrong numbers that nobody would give, zero and below. */
const above = (w: Wrong) => Number(w.value) > 0;
const yes = (text: string, why: string): Made["right"] => ({ text, value: text, why });

/** How long the sum of some waves is at the time t: each wave is an arrow that turns `rate` times a second. */
const total = (waves: readonly Wave[], t: number) => hypot(waves.reduce((s, [a, f]) => s + a * cos(TAU * f * t), 0), waves.reduce((s, [a, f]) => s + a * sin(TAU * f * t), 0));
/** The first moment at which the sum stops shrinking, found by watching it in small steps. */
const firstQuiet = (waves: readonly Wave[], step: number) => {
  let t = 0, now = total(waves, 0);
  for (let i = 0; i < 1e6; i++) { const next = total(waves, t + step); if (next >= now) break; now = next; t += step; }
  return t;
};
/** Beats a second, read off the sum itself. The two start in step, and from loud to quiet is half a beat. */
const beatsOf = (f1: number, f2: number, step = 4e-5) => 1 / (2 * firstQuiet([[1, f1], [1, f2]], step));
/** The energy of the sum at many moments of one beat: the largest, the smallest and the average. */
const energies = (a: number, b: number) => {
  const all = Array.from({ length: 720 }, (_, i) => total([[a, 50], [b, 51]], i / 720) ** 2);
  return { most: Math.max(...all), least: Math.min(...all), mean: all.reduce((s, e) => s + e) / 720 };
};
/** How much of the steady wave with this rate is hidden in a wave: multiply the two and average over the time. */
const hidden = (wave: (t: number) => number, rate: number, time: number, n = 2000) => {
  let across = 0, up = 0;
  for (let i = 0; i < n; i++) { const t = ((i + 0.5) * time) / n, y = wave(t); across += y * cos(TAU * rate * t); up += y * sin(TAU * rate * t); }
  return (2 * hypot(across, up)) / n;
};
const radio = (carrier: number, sound: number, q: number) => (t: number) => (1 + q * cos(TAU * sound * t)) * cos(TAU * carrier * t);
/** Follows the place where two waves agree, climbing to the top of the lump after each small step of time, and gives its speed. */
const lumpSpeed = (w1: number, k1: number, w2: number, k2: number) => {
  const strong = (x: number, t: number) => cos(((w1 - w2) * t - (k1 - k2) * x) / 2) ** 2, T = 1 / Math.abs(w1 - w2);
  let x = 0;
  for (let i = 1; i <= 20; i++) for (let h = 0.1 / Math.abs(k1 - k2); h > 1e-6 / Math.abs(k1 - k2); h /= 2) {
    while (strong(x + h, (T * i) / 20) > strong(x, (T * i) / 20)) x += h;
    while (strong(x - h, (T * i) / 20) > strong(x, (T * i) / 20)) x -= h;
  }
  return x / T;
};

/**
 * Many notes, spread evenly over a band, start in step: after which time have they fallen completely out of step?
 * Only band × time stands in the sum. So with a time put in, it gives the band that is needed.
 */
const fade = (band: number) => firstQuiet(Array.from({ length: 120 }, (_, i): Wave => [1, (band * i) / 120]), 1 / (band * 200));

const ideas: Idea[] = [
  {
    id: "beat-rate", name: "Beats count the difference",
    spot: "Two rhythms are almost the same: two strings, a string and a fork, an echo and the outgoing wave, or two linked pendulums. You have to find how often they beat, how long a beat takes, or what one of the two frequencies is.",
    teach: [
      "Next time you're at a red light, watch the turn signals of the two cars in front of you. For a while they blink together. Then one gets ahead and they take turns, and a bit later they're together again. Nobody planned that. One of them is just a little faster.",
      "Let's count. One blinks 80 times a minute and the other 85 times, so in a minute the fast one gains 5 blinks. Each time it has gained a whole blink, they're together again, so that happens 5 times a minute, once every 12 seconds. After only 6 seconds it has gained half a blink, and they take turns.",
      "Sound works the same way, only faster. Blinking together is like being loud, and taking turns is like being quiet. A 440 Hz string and a 446 Hz string swell 6 times a second, and the note you hear is halfway between them, at 443.",
      "The rule cos a + cos b = 2 cos u cos d says so too. The factor cos d swings 3 times a second, which is half the difference. But it's loud at +1 and again at −1, so you hear 6 swells.",
    ],
    see: {
      demo: { plot: "beats" },
      guess: "Leave the first note at 20 Hz, set the second to 22 Hz, and count the quiet places in the two seconds. Now guess how many there will be with 23 Hz. And how many with 18 Hz, below the first note?",
      saw: "With 22 Hz there are 4 quiet places in two seconds, so that's 2 beats a second. With 23 Hz there are 6. With 18 Hz there are 4 again, just as with 22. So the beats tell you how far apart the notes are, but not which one is higher.",
    },
    plan: [
      "Write down the two frequencies, both per second. Their difference is the number of beats a second.",
      "If you need a time, loud to loud takes 1 / difference, and loud to quiet takes half as long.",
      "If you need one of the frequencies, go up or down by the number of beats. The words tell you which way.",
      "If you're given the slow factor cos d, there are two beats for each of its swings.",
      "Check that notes closer together would beat more slowly.",
    ],
    say: {
      ask: "A friend is tuning a guitar string to a tuning fork. She hears 5 beats a second and says, \"Now I know the frequency of my string.\" Does she?",
      points: ["The string and the fork are 5 vibrations a second apart", "The string could be 5 above or 5 below", "If she tightens the string and the beats slow down, it was too low", "When the beats stop, the two agree"],
      model: "Not quite. She knows the string is 5 vibrations a second away from the fork, but not whether it's above or below. She should tighten it a little. If the beats get slower, the string was too low and is getting closer to the fork. If they get faster, it was too high. When the beating stops, the two are equal.",
    },
    step: "Count the beats",
    before: { lesson: "interference", what: "how two waves add up when they are in step and cancel when they are half a wave apart" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 4);
        if (kind === 0) {
          const [what, doing, slow] = r.pick([["The turn signals of two cars at a red light", "blinks", r.pick([72, 75, 80, 84, 88, 90])], ["Two metronomes on one table", "ticks", r.pick([60, 72, 80, 96, 120])], ["The windshield wipers of two buses side by side", "strokes", r.pick([40, 45, 50, 55])], ["Two dripping faucets", "drops", r.pick([50, 60, 75, 90])], ["Two people jogging side by side", "steps", r.pick([150, 156, 160, 164])]] as const);
          // Blinks and drops are single events. They fall on the same moment only if each of the two has made a whole number of them by then.
          const gain = r.pick([2, 3, 4, 5, 6, 10].filter((g) => slow % g === 0)), T = 60 / gain, mean = 60 / (slow + gain / 2), one = doing.slice(0, -1);
          return {
            question: `${what} make ${slow} and ${slow + gain} ${doing} a minute. Right now they're together. How many seconds will it take until they're together again?`,
            right: { value: T, why: `The fast one gains ${gain} ${doing} a minute. To be together again it has to gain one whole ${one}, which takes 60 / ${gain} = ${num(T)} seconds.` },
            wrong: [
              off(gain, "upside-down", `That's how many times a minute they come together. The question asks how long it takes until the next time.`, `${slow + gain} − ${slow} = ${gain}`),
              off(T / 2, "lost-half", `By then the fast one has gained only half a ${one}, so they're taking turns.`, `60 / ${gain} / 2 = ${num(T / 2)} s`),
              off(mean, "average-for-beats", `That's about the time from one ${one} to the next. It takes many of them to come together again.`, `60 / ${num(slow + gain / 2)} = ${num(mean)} s`),
            ],
            typed: { unit: "s", hint: `How many ${doing} does the fast one gain in a minute? It needs to gain exactly one.` },
            solution: [`In a minute the fast one gains ${slow + gain} − ${slow} = ${gain} ${doing}.`, `Each time it has gained one whole ${one}, they're together again. That happens ${gain} times in 60 seconds.`, `So it takes 60 / ${gain} = ${num(T)} seconds.`],
            sense: `In ${num(T)} seconds the slow one makes ${num((slow * T) / 60)} ${doing} and the fast one ${num(((slow + gain) * T) / 60)}, which is exactly one more.`,
            proof: () => 2 * firstQuiet([[1, slow / 60], [1, (slow + gain) / 60]], 1e-3),
          };
        }
        const [what, notes] = r.pick([["Two guitar strings", [110, 147, 196, 247, 330]], ["Two violin strings", [196, 294, 440, 659]], ["Two organ pipes", [131, 165, 196, 262, 330, 392]], ["Two tuning forks", [256, 320, 384, 440, 512]], ["Two flutes", [440, 494, 523, 587, 659]], ["Two car horns", [400, 420, 500]]] as const);
        const f = r.pick(notes), d = r.pick(kind === 1 ? [2, 4, 5, 8, 10] : [2, 3, 4, 5, 6, 7, 8, 9, 10]), g = f + d, mean = f + d / 2;
        if (kind === 1) return {
          question: `${what} sound together. One vibrates ${f} times a second and the other ${g} times. How many seconds pass from one loud moment to the next?`,
          right: { value: 1 / d, why: `There are ${g} − ${f} = ${d} beats a second, so each one lasts 1/${d} = ${num(1 / d)} s.` },
          wrong: [
            off(d, "upside-down", `That's how many beats there are in a second. The question asks how long one of them takes.`, `${g} − ${f} = ${d}`),
            off(1 / (2 * d), "lost-half", "That's the time from loud to quiet. It takes just as long again to get back to loud.", `1 / (2 × ${d}) = ${num(1 / (2 * d))} s`),
            off(2 / d, "lost-half", "That's enough time for two beats. From loud to loud, one note only has to gain one vibration.", `2 / ${d} = ${num(2 / d)} s`),
          ],
          typed: { unit: "s", hint: "How many beats are there in a second? Divide the second among them." },
          solution: [`In one second the higher one gains ${g} − ${f} = ${d} vibrations, so there are ${d} beats a second.`, `Each beat, from loud to loud, takes 1 / ${d} = ${num(1 / d)} seconds.`],
          sense: `And ${d} times ${num(1 / d)} s makes one second again.`,
          proof: () => 2 * firstQuiet([[1, f], [1, g]], 4e-5),
        };
        if (kind === 2) {
          const s = r.pick([2, 3, 4, 5, 10]);
          return {
            question: `${what} are slightly out of tune, one at ${f} Hz and one at ${g} Hz. How many times does the sound swell in ${s} seconds?`,
            right: { value: d * s, why: `It swells ${g} − ${f} = ${d} times a second, and ${d} × ${s} = ${d * s}.` },
            wrong: [
              off(d, "stopped-early", `That's how many you hear in one second, but you're listening for ${s} seconds.`, `${g} − ${f} = ${d}`),
              off((d * s) / 2, "lost-half", "You counted the swings of the slow factor, but it's loud twice in each swing.", `${num(d / 2)} × ${s} = ${num((d * s) / 2)}`),
              off(mean * s, "average-for-beats", "Those are the vibrations of the note itself, and they're far too fast to hear one by one.", `${num(mean)} × ${s} = ${num(mean * s)}`),
            ],
            typed: { unit: "times", hint: "How many vibrations does one gain on the other in a second?" },
            solution: [`Every second the higher one gains ${g} − ${f} = ${d} vibrations on the lower one.`, "Each vibration it gains makes one swell.", `In ${s} seconds that makes ${d} × ${s} = ${d * s}.`],
            sense: `You can still count ${d} swells a second, or at least feel them. If there were ${num(mean)} a second, you'd just hear a steady tone.`,
            proof: () => { let count = 0, before = total([[1, f], [1, g]], 0), falling = true; for (let t = 1e-3; t < s; t += 1e-3) { const now = total([[1, f], [1, g]], t); if (falling && now > before) { count++; falling = false; } else if (now < before) falling = true; before = now; } return count; },
          };
        }
        if (kind === 3) return {
          question: `${what} sound together, equally loud, at ${f} and ${g} Hz. What do you hear?`,
          right: yes(`One ${num(mean)} Hz note that swells ${d} times a second`, "The pitch is the average of the two, and the number of beats is their difference."),
          wrong: [
            not(`One ${num(mean)} Hz note that swells ${num(d / 2)} ${d === 2 ? "time" : "times"} a second`, "lost-half", `The slow factor does swing ${num(d / 2)} ${d === 2 ? "time" : "times"} a second. But it's loud at +1 and again at −1, so you hear twice as many swells.`),
            not(`A very low note at ${d} Hz`, "average-for-beats", "No wave in the air vibrates that slowly. The beats are the note getting louder and softer, not a note of their own."),
            not(`One ${f + g} Hz note, twice as loud`, "average-for-beats", "Frequencies don't add up like that. The note you hear is between the two."),
          ],
          solution: ["The sum of the two waves is a wave at the average frequency, multiplied by a slow factor.", `The average of ${f} and ${g} is ${num(mean)}, and that's how high the note sounds.`, `The difference is ${d}, and that's how many times a second it swells.`],
          sense: "Imagine bringing the two notes closer together. The pitch you hear hardly moves, but the swelling gets slower and slower until it stops.",
          proof: () => `One ${num((f + g) / 2)} Hz note that swells ${Math.round(beatsOf(f, g))} times a second`,
        };
        return {
          question: `${what} sound together, one at ${f} Hz and the other at ${g} Hz. How many beats a second do you hear?`,
          right: { value: d, why: `Every second the higher one gains ${g} − ${f} = ${d} vibrations, and each one it gains is a beat.` },
          wrong: [
            off(mean, "average-for-beats", "That's the note you hear. The beats are how often it swells.", `(${f} + ${g}) / 2 = ${num(mean)}`),
            off(d / 2, "lost-half", "Half the difference is how often the slow factor swings, and it's loud twice in each swing.", `(${g} − ${f}) / 2 = ${num(d / 2)}`),
            off(f + g, "average-for-beats", "Adding the frequencies doesn't tell you anything here. What counts is how much one gains on the other.", `${f} + ${g} = ${num(f + g)}`),
          ],
          typed: { unit: "beats a second", hint: "How many vibrations does one gain on the other in a second?" },
          solution: [`After one second, one has made ${f} vibrations and the other ${g}.`, `So the higher one has gained ${g} − ${f} = ${d}, and each time it gains a whole one, they're back in step.`, `That makes ${d} beats a second.`],
          sense: "Two equal notes would give 0 beats, and that's what a piano tuner listens for.",
          proof: () => beatsOf(f, g),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 3), who = r.pick(PEOPLE);
        if (kind === 0) {
          const F = r.pick([256, 288, 320, 384, 440, 512]), low = r.chance(0.5), tighten = r.chance(0.5), toward = low === tighten, near = r.int(1, 4), far = near + r.int(1, 4);
          const [b1, b2] = toward ? [far, near] : [near, far], side = low ? -1 : 1, now = F + side * b2;
          return {
            question: `${who} compares a string with a ${F} Hz tuning fork and hears ${b1} ${b1 === 1 ? "beat" : "beats"} a second. Then ${who} slowly ${tighten ? "tightens" : "loosens"} the string, and the beats get ${toward ? "slower and slower, down" : "faster and faster, up"} to ${b2} a second. What's the frequency of the string now?`,
            right: yes(`${num(now)} Hz`, `${tighten ? "Tightening" : "Loosening"} makes the note ${tighten ? "higher" : "lower"}, and that moved it ${toward ? "closer to" : "farther from"} the fork. So the string is ${b2} Hz ${low ? "below" : "above"} the fork.`),
            wrong: [
              not(`${num(F - side * b2)} Hz`, "wrong-side", `If the string were there, ${tighten ? "tightening" : "loosening"} it would have made the beats ${toward ? "faster" : "slower"}.`, `${F} ${low ? "+" : "−"} ${b2} = ${num(F - side * b2)}`),
              not(`${num(F + side * b1)} Hz`, "stopped-early", "That's where the string was before. The beats have changed since then, and so has the string.", `${F} ${low ? "−" : "+"} ${b1} = ${num(F + side * b1)}`),
              not(`${num(F - side * b1)} Hz`, "wrong-side", `That's on the wrong side of the fork, and it uses the beats from before.`, `${F} ${low ? "+" : "−"} ${b1} = ${num(F - side * b1)}`),
            ],
            solution: [
              `The string is now ${b2} ${b2 === 1 ? "vibration" : "vibrations"} a second away from the fork, so it's at ${F - b2} or ${F + b2} Hz.`,
              `A ${tighten ? "tighter string sounds higher" : "looser string sounds lower"}, so it moved ${tighten ? "up" : "down"}.`,
              `The beats got ${toward ? "slower" : "faster"}, so moving ${tighten ? "up" : "down"} brought it ${toward ? "closer to" : "farther from"} the fork. That means it's ${low ? "below" : "above"} the fork.`,
              `${F} ${low ? "−" : "+"} ${b2} = ${num(now)} Hz.`,
            ],
            sense: "That's how you tune by ear: turn a little, and listen for whether the beats slow down.",
            proof: () => { const found = [F - b2, F + b2].filter((f) => { const before = f + (tighten ? -1 : 1) * Math.abs(b1 - b2); return Math.round(beatsOf(before, F)) === b1; }); return found.length === 1 ? `${num(found[0])} Hz` : "?"; },
          };
        }
        if (kind === 1) {
          const u = r.pick([200, 260, 300, 350, 400, 442, 500]), d = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), beats = r.chance(0.5);
          if (beats) return {
            question: `Two equally loud notes sound together. Written as a product, their sum is 2 × cos u × cos d. The factor cos u swings ${u} times a second and the factor cos d swings ${d} ${d === 1 ? "time" : "times"} a second. How many beats a second do you hear?`,
            right: { value: 2 * d, why: `In each swing cos d is strongest twice, once at +1 and once at −1. That makes 2 × ${d} = ${2 * d} beats a second.` },
            wrong: [off(d, "lost-half", "You counted only the plus side of the slow factor. At −1 the wave is upside down, but it's just as loud.", "one beat for each swing of cos d"), off(u, "average-for-beats", "That's how high the note sounds, not how often it swells."), off(u - d, "one-side-only", `${num(u - d)} Hz is one of the two notes. The beats are the difference between them.`, `${u} − ${d} = ${num(u - d)}`)],
            typed: { unit: "beats a second", hint: "How often is the slow factor large in one swing, counting plus and minus?" },
            solution: [`The slow factor cos d is like a hand on the volume knob. It swings ${d} ${d === 1 ? "time" : "times"} a second.`, "In each swing it reaches +1 and −1. Both are loud, because an upside-down wave sounds the same.", `So the sound swells 2 × ${d} = ${2 * d} times a second.`],
            sense: `The two notes are ${num(u - d)} and ${num(u + d)} Hz, and their difference is ${2 * d}.`,
            proof: () => beatsOf(u - d, u + d),
          };
          return {
            question: `The sum of two equally loud notes can be written as 2 × cos u × cos d. The factor cos u swings ${u} times a second and cos d swings ${d} ${d === 1 ? "time" : "times"} a second. What are the two notes?`,
            right: yes(`${num(u - d)} and ${num(u + d)} Hz`, "u is their average and d is half their difference. So the notes are u − d and u + d."),
            wrong: [not(`${num(u - d / 2)} and ${num(u + d / 2)} Hz`, "lost-half", "Those are only one d apart, but d is already half the difference.", `${u} ± ${num(d / 2)}`), not(`${u} and ${num(u + 2 * d)} Hz`, "one-side-only", `The difference is right, but the average isn't ${u}. One note has to be above it and one below.`, `${u} + 2 × ${d} = ${num(u + 2 * d)}`), not(`${d} and ${u} Hz`, "average-for-beats", "Neither factor is one of the notes. They're the average and half the difference.")],
            solution: ["In the rule cos a + cos b = 2 cos u cos d, u is the average of a and b, and d is half their difference.", `So the higher note is u + d = ${u} + ${d} = ${num(u + d)} Hz.`, `The lower one is u − d = ${u} − ${d} = ${num(u - d)} Hz.`],
            sense: `Their average is ${u} again, and they beat ${2 * d} times a second.`,
            proof: () => { const wave = (t: number) => 2 * cos(TAU * u * t) * cos(TAU * d * t), found = [-2, -1, -0.5, 0, 0.5, 1, 2].map((s) => u + s * d).filter((f) => hidden(wave, f, 4, 9001) > 0.5); return found.map((f) => num(f)).join(" and ") + " Hz"; },
          };
        }
        if (kind === 2) {
          const F = r.pick([220, 256, 330, 440]), s = r.pick([4, 5, 10]), n = r.pick([6, 7, 9, 11, 12, 13, 14, 16, 17, 18, 22]), b = n / s, high = r.chance(0.5), side = high ? 1 : -1, f = F + side * b;
          if (n % s === 0 || b < 0.8) return null;
          return {
            question: `A piano string is a little too ${high ? "high" : "low"}. Next to a ${F} Hz tuning fork it beats ${n} times in ${s} seconds. What is its frequency?`,
            right: yes(`${num(f, 5)} Hz`, `${n} beats in ${s} seconds are ${num(b)} a second. The string is ${high ? "above" : "below"} the fork, so it's at ${F} ${high ? "+" : "−"} ${num(b)} = ${num(f, 5)} Hz.`),
            wrong: [not(`${num(F + side * n)} Hz`, "stopped-early", `You used all ${n} beats, but they took ${s} seconds. A frequency counts just one second.`, `${F} ${high ? "+" : "−"} ${n} = ${num(F + side * n)}`), not(`${num(F - side * b, 5)} Hz`, "wrong-side", `The size of the step is right, but the string is too ${high ? "high" : "low"}, so it has to be ${high ? "above" : "below"} the fork.`, `${F} ${high ? "−" : "+"} ${num(b)} = ${num(F - side * b, 5)}`), not(`${num(F + side * (b / 2), 5)} Hz`, "lost-half", "You took half the beats, but the number of beats a second is already the whole difference.", `${num(b)} / 2 = ${num(b / 2)}`)],
            solution: [`First find the beats in one second: ${n} / ${s} = ${num(b)} beats a second.`, `So the string and the fork are ${num(b)} Hz apart.`, `The string is too ${high ? "high, so add" : "low, so subtract"}: ${F} ${high ? "+" : "−"} ${num(b)} = ${num(f, 5)} Hz.`],
            sense: `That's off by only ${num((100 * b) / F, 2)} percent. Hardly anyone could hear that from the pitch alone, but the beats make it plain.`,
            proof: () => { const x = solve((q) => 1 / (2 * firstQuiet([[1, F], [1, F + side * q]], 2e-4)) - b, 0.3, 8); return `${num(round(F + side * round(x, 3), 5), 5)} Hz`; },
          };
        }
        const [what, tones] = r.pick([["Two organ pipes", [131, 165, 196, 262]], ["Two flutes", [440, 523, 587]], ["Two loudspeakers", [100, 200, 300, 400]], ["Two sirens", [600, 700, 750]], ["Two guitar strings", [110, 147, 196, 247]]] as const), f = r.pick(tones), d = r.pick([0.5, 1, 1.25, 2, 2.5, 4, 5, 8, 10]), T = 1 / (2 * d);
        return {
          question: `${what} at ${f} and ${num(f + d, 5)} Hz start exactly in step, equally loud. How many seconds until the first moment of silence?`,
          right: { value: T, why: `The faster one gains ${d} ${d === 1 ? "vibration" : "vibrations"} a second. To cancel, it only has to gain half a vibration, which takes 0.5 / ${d} = ${num(T)} s.` },
          wrong: [
            off(1 / d, "lost-half", "By then one has gained a whole vibration, and it's loud again.", `1 / ${d} = ${num(1 / d)} s`),
            off(1 / (4 * d), "lost-half", "By then one is only a quarter of a vibration ahead, so they don't cancel yet.", `1 / (4 × ${d}) = ${num(1 / (4 * d))} s`),
            off(d / 2, "upside-down", "A larger difference should bring the silence sooner, but your formula makes it come later.", `${d} / 2 = ${num(d / 2)}`),
          ],
          typed: { unit: "s", hint: "How far ahead does one have to be for its crest to meet the other's trough?" },
          solution: [`Every second one gains ${num(f + d, 5)} − ${f} = ${d} ${d === 1 ? "vibration" : "vibrations"} on the other.`, "It's silent when a crest of one meets a trough of the other, so one has to be half a vibration ahead.", `That takes 0.5 / ${d} = ${num(T)} s.`],
          sense: `After ${num(1 / d)} s, twice as long, it's loud again.`,
          proof: () => firstQuiet([[1, f], [1, f + d]], T / 2000),
        };
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const F1 = r.pick([256, 320, 384, 440, 512]), F2 = F1 + r.pick([2, 3, 4, 5, 6, 7]), f = F1 + r.int(-6, 12), b1 = Math.abs(f - F1), b2 = Math.abs(f - F2);
        const other1 = 2 * F1 - f, other2 = 2 * F2 - f;
        if (b1 === 0 || b2 === 0 || b1 === b2 || other1 === F2 || other2 === F1) return null;
        const times = (b: number) => (b === 1 ? "once" : `${b} times`);
        return {
          question: `A string beats ${times(b1)} a second with a ${F1} Hz fork and ${times(b2)} a second with a ${F2} Hz fork. What is the frequency of the string?`,
          right: yes(`${f} Hz`, `It has to be ${b1} away from ${F1} and ${b2} away from ${F2}, and only ${f} fits both.`),
          wrong: [
            not(`${other1} Hz`, "wrong-side", `That's ${b1} away from ${F1}, but it would beat ${times(Math.abs(other1 - F2))} a second with the other fork.`, `${F1} ${other1 > F1 ? "+" : "−"} ${b1} = ${other1}`),
            not(`${other2} Hz`, "wrong-side", `That's ${b2} away from ${F2}, but it would beat ${times(Math.abs(other2 - F1))} a second with the first fork.`, `${F2} ${other2 > F2 ? "+" : "−"} ${b2} = ${other2}`),
            not(`${num((F1 + F2) / 2)} Hz`, "average-for-beats", "The average of the forks ignores the beats, and they're what tells you how far the string is from each fork."),
          ],
          solution: [`From the first fork you know the string is ${b1} away from ${F1}, so it's at ${F1 - b1} or ${F1 + b1} Hz.`, `From the second you know it's ${b2} away from ${F2}, so it's at ${F2 - b2} or ${F2 + b2} Hz.`, `Only one number is on both lists, ${f} Hz.`],
          sense: "One fork leaves two possibilities, and a second fork decides between them.",
          proof: () => { const found: number[] = []; for (let q = F1 - 14; q <= F1 + 14; q++) if (q !== F1 && q !== F2 && Math.round(beatsOf(q, F1, 2e-4)) === b1 && Math.round(beatsOf(q, F2, 2e-4)) === b2) found.push(q); return found.length === 1 ? `${found[0]} Hz` : "?"; },
        };
      }
      if (kind === 1) {
        const f1 = r.pick([0.4, 0.5, 0.6, 0.7, 0.8]), d = r.pick([0.01, 0.02, 0.025, 0.04, 0.05, 0.1]), f2 = round(f1 + d, 4), back = r.chance(0.5), T = back ? 1 / d : 1 / (2 * d);
        if (d > f1 / 8) return null;
        const [what, one] = r.pick([["Two equal pendulums are joined by a weak spring", "pendulum"], ["Two equal swings are joined by a thin rubber band between the seats", "swing"], ["Two equal lamps on cords are joined by a rubber band", "lamp"], ["Two equal bells are joined by a light spring", "bell"]] as const);
        return {
          question: `${what}. Side by side they swing ${num(f1)} times a second, and against each other ${num(f2)} times. You pull only the first ${one} aside and let go. How many seconds until ${back ? "it first has all its motion back" : "the other one first has all the motion"}?`,
          right: { value: T, why: `You start both steady motions in equal amounts, and one gains ${num(d)} swings a second on the other. ${back ? "Once it's a whole swing ahead, everything is back where it started" : `Once it's half a swing ahead, they cancel in the first ${one}`}, and that takes ${back ? 1 : 0.5} / ${num(d)} = ${num(T)} s.` },
          wrong: [
            off(back ? T / 2 : 2 * T, "lost-half", back ? `By then one motion is half a swing ahead, so the first ${one} is at rest and the other one has all the motion.` : `By then one motion is a whole swing ahead, so the first ${one} has everything back.`, `${back ? 0.5 : 1} / ${num(d)} = ${num(back ? T / 2 : 2 * T)} s`),
            off(1 / f1, "average-for-beats", "That's how long a single swing takes. Trading the motion takes many swings.", `1 / ${num(f1)} = ${num(1 / f1)} s`),
            off(d, "upside-down", `That's how much of a swing one motion gains on the other in a second. You need the time to gain ${back ? "a whole swing" : "half a swing"}.`, `${num(f2)} − ${num(f1)} = ${num(d)}`),
          ],
          typed: { unit: "s", hint: `The motion is a mixture of two steady ones. How far ahead does one have to get?` },
          solution: [
            `When you pull one ${one} aside, you start a mixture: half of the side-by-side motion and half of the motion against each other. On the second ${one} the two halves cancel.`,
            `Each motion keeps its own rhythm. Every second the faster one gains ${num(f2)} − ${num(f1)} = ${num(d)} of a swing.`,
            back ? `When it has gained a whole swing, both motions are back where they started, and the first ${one} has it all again.` : `When it has gained half a swing, the two halves cancel in the first ${one} and add in the other.`,
            `That takes ${back ? 1 : 0.5} / ${num(d)} = ${num(T)} seconds.`,
          ],
          sense: `In that time it goes back and forth about ${num(T * f1, 2)} times, so the trade is slow and easy to watch.`,
          proof: () => (back ? 2 : 1) * firstQuiet([[0.5, f1], [0.5, f2]], T / 4000),
        };
      }
      if (kind === 2) {
        const f = r.pick([10.5, 24, 34]), v = r.pick([10, 12, 15, 20, 25, 30, 35, 40]), thing = v > 35 ? r.pick(["car", "motorcycle"]) : r.pick(["car", "truck", "motorcycle", "van"]), beats = (2 * f * 1e9 * v) / 3e8, speed = r.chance(0.5);
        /** Two crests, one second apart: when does each come back? */
        const extra = (u: number) => { const at = (n: number) => { const sent = n / (f * 1e9), meets = (300 + 3e8 * sent) / (3e8 + u); return meets + (300 - u * meets) / 3e8; }, N = f * 1e9; return N / (at(N) - at(0)) - N; };
        if (speed) return {
          question: `A police radar sends out ${f} thousand million vibrations a second. The echo from ${an(thing)} driving straight toward it makes ${num(beats, 4)} beats a second with the outgoing wave. How fast is the ${thing}? Radio waves travel at 300 million m/s.`,
          right: { value: v, why: `Half of the beats, ${num(beats / 2, 4)}, come from the trip out. That's ${num(beats / 2, 4)} / (${num(f * 1e9)}) of the wave's frequency, and the same fraction of its speed is ${v} m/s.` },
          wrong: [
            off(2 * v, "one-side-only", `The ${thing} crowds the waves twice, once when it runs into them and again when it sends them back. You gave all the beats to the first one.`, `${num(beats, 4)} / (${num(f * 1e9)}) × 300,000,000 = ${2 * v}`),
            off(v / 2, "lost-half", "You halved once too often. There are only two shifts, one going out and one coming back.", `${v} / 2 = ${num(v / 2)}`),
            off(beats / 2, "stopped-early", `That's how many extra waves the ${thing} meets in a second. Now compare it with all the waves that were sent.`, `${num(beats, 4)} / 2 = ${num(beats / 2, 4)}`),
          ],
          typed: { unit: "m/s", hint: "The echo is shifted twice. Take half the beats and ask what fraction of the wave's frequency that is." },
          solution: [`The ${thing} runs into the waves, so it meets more of them. Then it follows its own echo and crowds it by the same number. So each of these gives ${num(beats, 4)} / 2 = ${num(beats / 2, 4)}.`, `As a fraction of the wave's frequency that's ${num(beats / 2, 4)} / (${num(f * 1e9)}) = ${num(beats / 2 / (f * 1e9), 4)}.`, `The ${thing} moves at the same fraction of the wave's speed: ${num(beats / 2 / (f * 1e9), 4)} × 300,000,000 = ${v} m/s.`],
          sense: `${v} m/s is ${num(v * 3.6)} km/h.`,
          proof: () => solve((u) => extra(u) - beats, 1, 200),
        };
        return {
          question: `A radar sends out ${f} thousand million vibrations a second, traveling at 300 million m/s. ${capital(an(thing))} drives straight toward it at ${v} m/s. How many beats a second does the echo make with the outgoing wave?`,
          right: { value: beats, why: `The ${thing} meets ${num(beats / 2, 4)} more waves a second than were sent, and the echo gains just as many again on the way back. That makes ${num(beats, 4)}.` },
          wrong: [
            off(beats / 2, "one-side-only", `That's only the first gain. The ${thing} also follows the echo that it sends back.`, `${v} / 300,000,000 × ${num(f * 1e9)} = ${num(beats / 2, 4)}`),
            off(2 * beats, "lost-half", "You doubled once too often. There are only two shifts, one going out and one coming back.", `4 × ${num(beats / 2, 4)} = ${num(2 * beats, 4)}`),
            off(f * v, "stopped-early", "You left out the thousand million, and the speed still has to be compared with the speed of the wave.", `${f} × ${v} = ${num(f * v)}`),
          ],
          typed: { unit: "beats a second", hint: `What fraction of the wave's speed is the ${thing}'s speed? And how many times does that fraction come in?` },
          solution: [`Compare the ${thing}'s speed with the wave's: ${v} / 300,000,000 = ${num(v / 3e8, 4)}.`, `It drives into the waves, so it meets that fraction more: ${num(f * 1e9)} × ${num(v / 3e8, 4)} = ${num(beats / 2, 4)} a second.`, "It sends them back while it's still moving forward, so the echo gets crowded once more by the same number.", `So the echo gains 2 × ${num(beats / 2, 4)} = ${num(beats, 4)} vibrations a second, and those are the beats.`],
          sense: "That's a sound you could hear, made from waves far too fast for any ear.",
          proof: () => extra(v),
        };
      }
      const E = r.pick([0.8, 1, 1.2, 1.6, 2, 2.5, 3, 4, 5]), T = H / (2 * E * 1e-23) / 1e-12, where = r.pick([["The nitrogen atom of a molecule like ammonia can sit above or below the other three", "above", "below"], ["A particle can be in the left or in the right one of two equal wells, and it's hard but not impossible to get across", "in the left well", "in the right one"], ["An electron can be at either of two equal atoms, and it's hard but not impossible to get across", "at the first atom", "at the second"]] as const);
      return {
        question: `${where[0]}. The two steady states of this system differ in energy by ${E} × 10⁻²³ J. It starts ${where[1]}. After how many trillionths of a second (10⁻¹² s) is it first certain to be ${where[2]}? (h = 6.63 × 10⁻³⁴ J·s)`,
        right: { value: T, why: `The two frequencies differ by ${num(E * 1e-23)} / h = ${num((E * 1e-23) / H)} a second. Once one state is half a vibration ahead, it's on the other side. That takes ${num(T)} trillionths of a second.` },
        wrong: [
          off(2 * T, "lost-half", "In that time one state has gained a whole vibration on the other, so it's back where it started.", `6.63 × 10⁻³⁴ / (${num(E * 1e-23)}) = ${num(2 * T * 1e-12)} s`),
          off(T / TAU, "turns-as-radians", "You used ħ, which goes with radians. Half a vibration is π radians, not ½.", `1.055 × 10⁻³⁴ / (2 × ${num(E * 1e-23)}) = ${num((T / TAU) * 1e-12)} s`),
          off(((E * 1e-23) / H) * 1e-9, "stopped-early", "That's the number of beats, in thousand millions a second. You still need the time for half of one.", `${num(E * 1e-23)} / (6.63 × 10⁻³⁴) = ${num((E * 1e-23) / H)} a second`),
        ],
        typed: { unit: "trillionths of a second", hint: "Each state vibrates with its own frequency E / h. How long until one is half a vibration ahead?" },
        solution: [
          `Starting ${where[1]} means starting with an equal mixture of the two steady states. Each vibrates at its own frequency E / h, so they differ a little.`,
          `The difference is ${num(E * 1e-23)} / (6.63 × 10⁻³⁴) = ${num((E * 1e-23) / H)} a second, and that's how often it goes over and back.`,
          "It's entirely on the other side when one state is half a vibration ahead of the other.",
          `That takes 0.5 / (${num((E * 1e-23) / H)}) = ${num(T * 1e-12)} s, or ${num(T)} trillionths of a second.`,
        ],
        sense: "In ammonia the nitrogen atom goes over and back about 24 thousand million times a second, which is in the same range.",
        proof: () => { const slow = (6 * E * 1e-23) / PLANCK, fast = (7 * E * 1e-23) / PLANCK; return firstQuiet([[1, slow], [1, fast]], 1e-15 * T) / 1e-12; },
      };
    },
  },
  {
    id: "loud-and-quiet", name: "Loud, quiet and on average",
    spot: "Two waves of different size beat with each other. You have to find how large the sum or its energy is at the loudest moment, at the quietest or on average, or work back from there to the two sizes.",
    teach: [
      "Two children are sitting in a bathtub making waves. One makes waves 3 cm high and the other 2 cm. Watch the water at one place. When both crests arrive together it rises 5 cm, and when a crest meets a trough it's only 1 cm. If the children keep slightly different time, the waves there slowly go from 5 to 1 and back again.",
      "Now the energy. To swing something twice as far, you push twice as hard over twice the distance. That takes four times the energy, so energy goes as the square of the size. At the best moment it's 5 × 5 = 25, and at the weakest it's 1 × 1 = 1.",
      "Alone, the children's waves would carry 9 and 4, which makes 13. The best moment has 12 more than that, and the weakest has 12 less. That 12 is the mixed term, 2 × 3 × 2. It's plus as often as it's minus, so on average it cancels and you're left with 13. Beating doesn't create any energy. It just spreads it unevenly.",
    ],
    see: {
      demo: { plot: "beatloud" },
      guess: "The first note has size 1. Set the second to 0.5 and read off the energy in step and opposite. Now guess: if you make the second note weaker, 0.2, will the quiet moments get quieter or louder?",
      saw: "With 0.5 the energies are 2.25 and 0.25, nine to one. With 0.2 they're 1.44 and 0.64. The quiet moments got louder, because a weak note can only cancel a little. It takes two equal notes to reach silence.",
    },
    plan: [
      "Write down the two sizes. If you're given energies or powers, take their roots first.",
      "At the loudest the size is A + B, and at the quietest it's A − B. In between, the energy is A² + B² + 2 A B cos(angle).",
      "If you need the energy, square the size of the sum, and not any earlier.",
      "On average over whole beats, the energy is A² + B².",
      "Check that the average is halfway between the loudest and the quietest energy.",
    ],
    say: {
      ask: "Two equal lamps give twice the light of one. But two equal notes in step carry four times the energy of one. Where does the extra energy come from?",
      points: ["In step the sizes add, so the wave is twice as large", "Energy goes as the square, so it's four times as much", "Half a beat later the waves cancel and there's none", "On average you get just two, one for each note"],
      model: "It isn't really extra, because it's not there all the time. In step, the wave is twice as large, so its energy is four times that of one note. Half a beat later the two cancel and there's none. Averaged over a beat you get two, one for each note. The beats just move energy from the quiet moments to the loud ones.",
    },
    step: "Loud, quiet, and on average",
    before: { lesson: "interference", what: "adding waves as arrows, and why the energy goes as the square of the arrow" },
    make: (r, level): Made | null => {
      const scene = r.pick(["Two flutes are almost in tune", "Two violin strings are almost in tune", "Two humming engines run at almost the same rate", "Two loudspeakers play almost the same note", "Two buoys bob at almost the same rate and send waves across a pond", "Two radio waves of almost the same frequency reach one antenna"]);
      if (level === 1) {
        const A = r.int(3, 9), B = r.int(1, A - 1), kind = r.int(0, 3), plus = A + B, less = A - B, sum = A * A + B * B;
        const told = `${scene}. Where they meet, one wave has size ${A} and the other has size ${B}.`;
        if (kind === 0) return {
          question: `${told} The energy goes as the square of the size. What is the energy at the strongest moment?`,
          right: { value: plus ** 2, why: `In step, the sizes add to ${plus}, and ${plus}² = ${plus ** 2}.` },
          wrong: [off(sum, "add-then-square", "You squared first and then added. That gives the average over a beat, not the strongest moment.", `${A}² + ${B}² = ${sum}`), off(plus, "stopped-early", "That's the size of the wave. The energy is its square.", `${A} + ${B} = ${plus}`), off(A * A, "one-side-only", "That's the energy of the larger wave alone, but the other one adds to it at this moment.", `${A}² = ${A * A}`)],
          typed: { unit: "", hint: "How large is the wave when crest meets crest? Then square that." },
          solution: ["At the strongest moment the two waves are in step, so crest meets crest.", `The sizes add: ${A} + ${B} = ${plus}.`, `The energy goes as the square: ${plus}² = ${plus ** 2}.`],
          sense: `That's more than the two energies together, ${sum}. Half a beat later there's less than that, so nothing is gained.`,
          proof: () => energies(A, B).most,
        };
        if (kind === 1) return {
          question: `${told} The energy goes as the square of the size. What is the energy at the weakest moment?`,
          right: { value: less ** 2, why: `Crest meets trough, which leaves ${A} − ${B} = ${less}, and ${less}² = ${less ** 2}.` },
          wrong: [off(A * A - B * B, "add-then-square", "You squared first and then subtracted. But it's the waves that work against each other, not the energies.", `${A}² − ${B}² = ${A * A - B * B}`), off(sum, "add-then-square", "That's the average over a beat. At the weakest moment there's less.", `${A}² + ${B}² = ${sum}`), off(less, "stopped-early", "That's the size of the wave that's left. The energy is its square.", `${A} − ${B} = ${less}`), off(plus ** 2, "wrong-side", "That's the strongest moment. At the weakest, the waves work against each other.", `(${A} + ${B})² = ${plus ** 2}`)],
          typed: { unit: "", hint: "How much of the larger wave is left when the smaller one works against it? Then square that." },
          solution: ["At the weakest moment a crest of one meets a trough of the other.", `The smaller wave cancels part of the larger one: ${A} − ${B} = ${less}.`, `The energy goes as the square: ${less}² = ${less ** 2}.`],
          sense: "It isn't zero, because only two equal waves can cancel completely.",
          proof: () => energies(A, B).least,
        };
        if (kind === 2) return {
          question: `${told} The energy goes as the square of the size. What is the energy on average over many beats?`,
          right: { value: sum, why: `The mixed term is plus as often as minus, so it cancels. That leaves ${A}² + ${B}² = ${sum}.` },
          wrong: [off(plus ** 2, "add-then-square", "That's only the strongest moment. Half a beat later there's much less.", `(${A} + ${B})² = ${plus ** 2}`), off(A * A, "one-side-only", "That's the larger wave alone, but the other one brings energy too.", `${A}² = ${A * A}`), off(plus, "stopped-early", "You added the sizes. The energies are their squares.", `${A} + ${B} = ${plus}`)],
          typed: { unit: "", hint: "What does the mixed term 2 A B cos(angle) come to over a whole beat?" },
          solution: [`At any moment the energy is ${A}² + ${B}² + 2 × ${A} × ${B} × cos(angle).`, "The angle makes a full turn in each beat, so the cosine is plus as often as minus. On average the last term is zero.", `That leaves ${A * A} + ${B * B} = ${sum}.`],
          sense: `It's halfway between the strongest, ${plus ** 2}, and the weakest, ${less ** 2}.`,
          proof: () => energies(A, B).mean,
        };
        return {
          question: `${told} How large is the wave itself, not its energy, at the ${B % 2 ? "weakest" : "strongest"} moment?`,
          right: { value: B % 2 ? less : plus, why: B % 2 ? `Crest meets trough, which leaves ${A} − ${B} = ${less}.` : `Crest meets crest, so the sizes add: ${A} + ${B} = ${plus}.` },
          wrong: [
            off(B % 2 ? plus : less, "wrong-side", B % 2 ? "That's the strongest moment, when the two are in step." : "That's the weakest moment, when they work against each other.", `${A} ${B % 2 ? "+" : "−"} ${B} = ${B % 2 ? plus : less}`),
            off(sqrt(sum), "add-then-square", "That goes with the average energy. At this one moment, add or subtract the sizes themselves.", `√(${A * A} + ${B * B}) = ${num(sqrt(sum))}`),
            off((B % 2 ? less : plus) ** 2, "add-then-square", "That's the energy. The question asks for the size of the wave.", `${B % 2 ? less : plus}² = ${(B % 2 ? less : plus) ** 2}`),
          ],
          typed: { unit: "", hint: "Does crest meet crest at that moment, or trough?" },
          solution: [`At the ${B % 2 ? "weakest" : "strongest"} moment ${B % 2 ? "a crest of one meets a trough of the other" : "the crests come together"}.`, `So the sizes ${B % 2 ? "work against each other" : "add"}: ${A} ${B % 2 ? "−" : "+"} ${B} = ${B % 2 ? less : plus}.`],
          sense: `Over a beat, the size goes back and forth between ${less} and ${plus}.`,
          proof: () => sqrt(B % 2 ? energies(A, B).least : energies(A, B).most),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2), A = r.int(3, 12), B = r.int(1, A - 1), plus = A + B, less = A - B, sum = A * A + B * B;
        if (kind === 0) {
          const ratio = (plus / less) ** 2;
          return {
            question: `${scene}. One wave has size ${A} and the other has size ${B}. How many times larger is the energy at the strongest moment than at the weakest?`,
            right: { value: ratio, why: `The sum has size ${plus}, then ${less}. The squares are ${plus ** 2} and ${less ** 2}, and ${plus ** 2} / ${less ** 2} = ${num(ratio)}.` },
            wrong: [off(plus / less, "stopped-early", "That compares the sizes. The energies are their squares.", `${plus} / ${less} = ${num(plus / less)}`), off((A / B) ** 2, "add-then-square", "You compared the two waves with each other, but the question is about their sum at two moments.", `${A}² / ${B}² = ${num((A / B) ** 2)}`), off(plus ** 2, "stopped-early", "That's the energy at the strongest moment. Now compare it with the weakest.", `${plus}² = ${plus ** 2}`)],
            typed: { unit: "times", hint: "Find the size of the sum at each moment, square both, then compare." },
            solution: [`Strongest: ${A} + ${B} = ${plus}. Weakest: ${A} − ${B} = ${less}.`, `The energies go as the squares: ${plus ** 2} and ${less ** 2}.`, `${plus ** 2} / ${less ** 2} = ${num(ratio)}.`],
            sense: "Two nearly equal waves give a huge ratio, because the weakest moment is almost silent.",
            proof: () => { const e = energies(A, B); return e.most / e.least; },
          };
        }
        if (kind === 1) {
          const big = r.chance(0.5), ans = big ? A : B;
          return {
            question: `${scene}. The size of their sum goes slowly back and forth between ${plus} and ${less}. How large is the ${big ? "larger" : "smaller"} of the two waves?`,
            right: { value: ans, why: `A + B = ${plus} and A − B = ${less}. ${big ? "Adding" : "Subtracting"} them gives 2 ${big ? "A" : "B"} = ${2 * ans}, so it's ${ans}.` },
            wrong: [
              off(plus - less, big ? "wrong-side" : "lost-half", big ? "The difference between the extremes is twice the smaller wave." : "The difference between the extremes counts the smaller wave twice, once added and once subtracted.", `${plus} − ${less} = ${plus - less}`),
              off(big ? B : A, "wrong-side", `That's the other wave.`, `(${plus} ${big ? "−" : "+"} ${less}) / 2 = ${big ? B : A}`),
              off(big ? plus : less, "one-side-only", `That's the sum at its ${big ? "strongest" : "weakest"}, with both waves in it.`),
            ],
            typed: { unit: "", hint: "Call the sizes A and B. What are A + B and A − B?" },
            solution: [`When the waves are in step, A + B = ${plus}. When they're opposite, A − B = ${less}.`, `${big ? `Add the two lines: 2 A = ${plus} + ${less} = ${2 * A}` : `Subtract the second from the first: 2 B = ${plus} − ${less} = ${2 * B}`}.`, `So the ${big ? "larger" : "smaller"} wave has size ${ans}, and the other has size ${big ? B : A}.`],
            sense: `Check: ${A} + ${B} = ${plus} and ${A} − ${B} = ${less}.`,
            // Try every pair of sizes and see which one swells between these two.
            proof: () => { for (let a = 1; a <= 12; a++) for (let b = 1; b < a; b++) if (Math.abs(sqrt(energies(a, b).most) - plus) < 0.01 && Math.abs(sqrt(energies(a, b).least) - less) < 0.05) return big ? a : b; return 0; },
          };
        }
        return {
          question: `${scene}. The size of their sum goes back and forth between ${plus} and ${less}. The energy goes as the square of the size. What is the energy on average over many beats?`,
          right: { value: sum, why: `The waves have sizes ${A} and ${B}, and on average their energies add: ${A * A} + ${B * B} = ${sum}. That's also halfway between ${plus ** 2} and ${less ** 2}.` },
          wrong: [
            off(((plus + less) / 2) ** 2, "add-then-square", "You averaged the sizes and squared that. But the energy is a square, so the loud moments count for more.", `(${plus} + ${less}) / 2 = ${A}`, `${A}² = ${A * A}`),
            off(plus ** 2 + less ** 2, "lost-half", "That's the strongest plus the weakest. To get the average you still have to halve it.", `${plus ** 2} + ${less ** 2} = ${plus ** 2 + less ** 2}`),
            off(plus ** 2, "add-then-square", "That's only the strongest moment.", `${plus}² = ${plus ** 2}`),
          ],
          typed: { unit: "", hint: "Find the two sizes first. You know their sum and their difference." },
          solution: [`In step, A + B = ${plus}. Opposite, A − B = ${less}. So A = ${A} and B = ${B}.`, "On average the mixed term 2 A B cos(angle) is zero, because the cosine is plus as often as minus.", `That leaves ${A}² + ${B}² = ${sum}.`],
          sense: `The strongest energy is ${plus ** 2}, the weakest is ${less ** 2}, and ${sum} is exactly in the middle.`,
          proof: () => energies((plus + less) / 2, (plus - less) / 2).mean,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const a = r.pick([2, 3, 4, 5, 6, 7, 8]), b = r.int(1, a - 1), P = a * a, Q = b * b, weak = r.chance(0.35), ans = weak ? (a - b) ** 2 : (a + b) ** 2;
        const [things, unit] = r.pick([["Two laser beams of slightly different color hit the same fast detector", "milliwatts"], ["Two radio waves of slightly different frequency reach the same antenna", "microwatts"], ["Two microwave beams of slightly different frequency hit one detector", "milliwatts"]] as const), units = ans === 1 ? unit.slice(0, -1) : unit;
        return {
          question: `${things}. Alone, the first gives ${P} ${unit} and the second ${Q}. Together, the power swells and fades. How many ${unit} is it at the ${weak ? "weakest" : "strongest"} moment?`,
          right: { value: ans, why: `Power goes as the square of the size, so the sizes are ${a} and ${b}. ${weak ? "Opposite" : "In step"}, they make ${weak ? a - b : a + b}, and the square of that is ${ans}.` },
          wrong: [
            off(P + Q, "add-then-square", `Adding the powers gives the average over a beat. At any one moment it's the waves that add, not the powers.`, `${P} + ${Q} = ${P + Q}`),
            weak ? off(P - Q, "add-then-square", "You subtracted the powers, but it's the waves that work against each other.", `${P} − ${Q} = ${P - Q}`) : off(P, "one-side-only", "That's the first one alone, but the second one adds to it at this moment."),
            off(weak ? a - b : a + b, "stopped-early", "That's the size of the wave. The power is its square.", `√${P} ${weak ? "−" : "+"} √${Q} = ${weak ? a - b : a + b}`),
            off((a + b) ** 2 === ans ? (a - b) ** 2 : (a + b) ** 2, "wrong-side", `That's the ${weak ? "strongest" : "weakest"} moment.`),
          ],
          typed: { unit: units, hint: "At a single moment the waves add, not the powers. How large is each wave?" },
          solution: [`The power goes as the square of the size, so take the sizes as √${P} = ${a} and √${Q} = ${b}.`, `At the ${weak ? "weakest" : "strongest"} moment they ${weak ? "work against each other" : "are in step"}: ${a} ${weak ? "−" : "+"} ${b} = ${weak ? a - b : a + b}.`, `Square that to get back to power: ${weak ? a - b : a + b}² = ${ans} ${units}.`],
          sense: `The average is ${P + Q}, halfway between ${(a + b) ** 2} and ${(a - b) ** 2}. So energy only gets moved around.`,
          proof: () => (weak ? energies(a, b).least : energies(a, b).most),
        };
      }
      if (kind === 1) {
        const A = r.int(2, 9), B = r.int(1, 9), [part, turn, c] = r.pick([["a sixth", 1 / 6, 0.5], ["a quarter", 0.25, 0], ["a third", 1 / 3, -0.5], ["two thirds", 2 / 3, -0.5], ["three quarters", 0.75, 0], ["five sixths", 5 / 6, 0.5]] as const);
        const mixed = 2 * A * B * c, E = A * A + B * B + mixed, degrees = Math.round(360 * turn);
        if (A === B && c === 0) return null;
        return {
          question: `${scene}. One wave has size ${A} and the other has size ${B}. The energy goes as the square of the size of the sum. What is the energy ${part} of a beat after the strongest moment?`,
          right: { value: E, why: `One arrow has turned ${degrees}° ahead, and the cosine of that is ${num(c)}. So ${A * A} + ${B * B} ${c === 0 ? "+ 0" : `${c > 0 ? "+" : "−"} ${Math.abs(mixed)}`} = ${E}.` },
          wrong: [
            off((A + B) ** 2, "add-then-square", "That's the strongest moment itself. Since then one wave has gotten ahead of the other.", `(${A} + ${B})² = ${(A + B) ** 2}`),
            c === 0 ? off(Math.abs(A - B) ** 2, "lost-half", "That's half a beat after the strongest moment, when the waves are opposite.", `(${A} − ${B})² = ${(A - B) ** 2}`) : off(A * A + B * B - mixed, "wrong-side", `The mixed term has the other sign. The cosine of ${degrees}° is ${num(c)}.`, `${A * A} + ${B * B} ${c > 0 ? "−" : "+"} ${Math.abs(mixed)} = ${A * A + B * B - mixed}`),
            c === 0 ? off(A + B, "stopped-early", "You added the sizes as if they were in step, and didn't square.", `${A} + ${B} = ${A + B}`) : off(A * A + B * B, "add-then-square", "The energies alone aren't enough. At this moment the mixed term isn't zero.", `${A * A} + ${B * B} = ${A * A + B * B}`),
            off(A * A + B * B + 2 * mixed, "lost-half", "Your mixed term is twice too large. The cosine has to go in too.", `${A * A} + ${B * B} ${c < 0 ? "−" : "+"} ${Math.abs(2 * mixed)} = ${A * A + B * B + 2 * mixed}`),
          ].filter(above),
          typed: { unit: "", hint: "In a whole beat one arrow turns 360° relative to the other. How far has it turned now?" },
          solution: [`In one beat the second arrow makes a full turn relative to the first, so ${part} of a beat is ${degrees}°.`, `The energy is A² + B² + 2 A B cos(angle), and cos ${degrees}° = ${num(c)}.`, `The mixed term is 2 × ${A} × ${B} × ${c < 0 ? `(${num(c)})` : num(c)} = ${num(mixed)}.`, `${A * A} + ${B * B} ${mixed < 0 ? "−" : "+"} ${Math.abs(mixed)} = ${E}.`],
          sense: `It's between the weakest, ${(A - B) ** 2}, and the strongest, ${(A + B) ** 2}.`,
          proof: () => total([[A, 50], [B, 51]], turn) ** 2,
        };
      }
      const k = r.pick([2, 3, 4, 5, 7, 9]), unit = (k + 1) / (k % 2 ? 2 : 1), A = unit * r.pick(k % 2 ? [1, 2, 3, 4] : [1, 2, 3]), B = (A * (k - 1)) / (k + 1), weaker = r.chance(0.6), given = weaker ? A : B, ans = weaker ? B : A;
      return {
        question: `${scene}. The energy at the strongest moment is ${k * k} times that at the weakest. The ${weaker ? "stronger" : "weaker"} wave has size ${given}. How large is the ${weaker ? "weaker" : "stronger"} one?`,
        right: { value: ans, why: `At the strongest moment the sum is √${k * k} = ${k} times as large as at the weakest. So A + B = ${k} × (A − B), and with ${weaker ? "A" : "B"} = ${given} that gives ${ans}.` },
        wrong: [
          off(weaker ? given / k : given * k, "stopped-early", `You used ${k} as the ratio of the two waves, but it's the ratio of their sum to their difference.`, `${given} ${weaker ? "/" : "×"} ${k} = ${num(weaker ? given / k : given * k)}`),
          off(weaker ? (given * (k * k - 1)) / (k * k + 1) : (given * (k * k + 1)) / (k * k - 1), "add-then-square", `You used ${k * k} as if it compared sizes. It compares energies, so take the root first.`, `A + B = ${k * k} × (A − B)`, `${weaker ? "B" : "A"} = ${weaker ? k * k - 1 : k * k + 1} × ${given} / ${weaker ? k * k + 1 : k * k - 1} = ${num(weaker ? (given * (k * k - 1)) / (k * k + 1) : (given * (k * k + 1)) / (k * k - 1))}`),
          off(weaker ? given / (k * k) : given * k * k, "add-then-square", `The ${k * k} compares the energy of the sum at two moments, not the two waves.`, `${given} ${weaker ? "/" : "×"} ${k * k} = ${num(weaker ? given / (k * k) : given * k * k)}`),
        ],
        typed: { unit: "", hint: "Energies go as squares. So how does the size of the sum compare at the two moments?" },
        solution: [`Energy goes as the square, so the size at the strongest moment is √${k * k} = ${k} times that at the weakest.`, `At the strongest moment the size is A + B, and at the weakest it's A − B. So A + B = ${k} A − ${k} B.`, `Collect the terms: ${k + 1} B = ${k === 2 ? "" : `${k - 1} `}A.`, weaker ? `B = ${k === 2 ? "" : `${k - 1} × `}${given} / ${k + 1} = ${ans}.` : `A = ${k + 1} × ${given}${k === 2 ? "" : ` / ${k - 1}`} = ${ans}.`],
        sense: `Check: ${num(A)} + ${num(B)} = ${num(A + B)} and ${num(A)} − ${num(B)} = ${num(A - B)}. The first is ${k} times the second.`,
        proof: () => solve((x) => { const e = weaker ? energies(given, x) : energies(x, given); return sqrt(e.most) - k * sqrt(e.least); }, weaker ? 0 : given * 1.0001, weaker ? given * 0.9999 : given * 5),
      };
    },
  },
  {
    id: "side-bands", name: "A changing wave is a mixture",
    spot: "A steady wave is changed in strength by a sound or a signal, as in radio. You have to find which frequencies leave the antenna, how strong they are, or how wide a band they need.",
    teach: [
      "Take beats and read them backward. Play three steady notes at once, 438, 440 and 442 Hz, all in step at the start and the outer two softly. What you hear is one 440 Hz note that swells and fades twice a second. You could make exactly the same sound with one note and a hand on the volume knob, and a friend in the next room couldn't tell which way you did it. So turning a knob twice a second creates two new notes, 2 above and 2 below.",
      "A radio station does just that. Its carrier is a fast steady wave, say at 1,000 kHz, and the sound turns the knob. A 2 kHz note gives 998 and 1,002 next to the 1,000, and a 5 kHz note gives 995 and 1,005. The higher the note, the farther out they are.",
      "If the strength goes up and down by a fraction q, each of these side bands has size q/2. That's because a product of two cosines is half the one with the sum plus half the one with the difference.",
      "So a station that sends every note up to 5 kHz fills everything from 995 to 1,005. A message needs room on the dial, and the more you want to say each second, the more room it takes.",
    ],
    see: {
      demo: { plot: "radio" },
      guess: "The strength is 0.6 and the sound is 1 Hz. Read off the three steady waves. Now guess: if you raise the sound to 3 Hz, do the two side bands get stronger, or do they move?",
      saw: "At first they're at 19 and 21 Hz with size 0.30. With a 3 Hz sound they're at 17 and 23 Hz, still with size 0.30. So the frequency of the sound decides where they are, and its strength decides how large they are. With strength 1, each has size 0.50.",
    },
    plan: [
      "Write down the carrier C and the sound S in the same unit.",
      "The waves that leave are C − S, C and C + S. If nothing changes, there's only C.",
      "The carrier has size 1 and each side band has size q/2. For energies, square them.",
      "A station needs a band twice as wide as its highest sound.",
      "Check that you counted both sides.",
    ],
    say: {
      ask: "\"The dial says 1,000 kHz, so the station sends on 1,000 kHz and nowhere else.\" What would you say to that?",
      points: ["That's true only while the station is silent", "A wave that changes in strength is a sum of several steady waves", "Each note gives a pair of side bands, one above and one below", "The station fills a band, twice as wide as its highest note"],
      model: "That's only true when it's silent. As soon as the sound changes the strength of the wave, it isn't one steady wave anymore. It's the carrier plus a pair of side bands for each note, as far above and below as the note's own frequency. With sounds up to 5 kHz, the station fills everything from 995 to 1,005 kHz.",
    },
    step: "Take the wave apart",
    before: { lesson: "algebra", what: "the rule for the cosine of a sum, which comes from multiplying two turning arrows" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const C = r.pick([560, 640, 720, 810, 900, 1000, 1080, 1200, 1350, 1500]), S = r.pick([0.5, 1, 1.5, 2, 3, 4]), what = r.pick(["a pure whistle", "the steady tone of a flute, nearly a pure note,", "a pure test tone", "a pure time signal"]);
          return {
            question: `A radio station has a carrier at ${num(C)} kHz. It sends ${what} of ${S} kHz by changing the strength of the carrier. Which steady waves leave the antenna?`,
            right: yes(`${num(C - S)}, ${num(C)} and ${num(C + S)} kHz`, "The carrier stays, and the note adds a side band above and one below, each as far away as the note's own frequency."),
            wrong: [
              not(`${num(C)} and ${num(C + S)} kHz`, "one-side-only", "A product of two cosines gives both the sum and the difference, so the side band below is missing."),
              not(`Only ${num(C)} kHz, sometimes stronger and sometimes weaker`, "exact-and-placed", "A wave that gets stronger and weaker isn't one steady wave. A sharp receiver would find the side bands too."),
              not(`${num(C)} kHz and a separate wave at ${S} kHz`, "exact-and-placed", "The sound isn't sent as a wave of its own. It's in the changing strength, and that puts it right next to the carrier."),
              not(`${num(C - S / 2)}, ${num(C)} and ${num(C + S / 2)} kHz`, "lost-half", "The half belongs to the size of the side bands, not to their distance from the carrier."),
            ],
            solution: ["The station sends (1 + q cos St) × cos Ct. Multiplied out, the first part is the carrier itself.", "The second part is a product of two cosines. That's half the cosine of the sum plus half the cosine of the difference.", `So next to ${num(C)} kHz there are ${num(C)} + ${S} = ${num(C + S)} and ${num(C)} − ${S} = ${num(C - S)} kHz.`],
            sense: "All three are close together, so one antenna can send them and one receiver can catch them.",
            // Where the companions lie does not depend on the carrier, so a slower one will do.
            proof: () => { const wave = radio(20, S, 0.6), found = [-S, -S / 2, 0, S / 2, S].filter((d) => hidden(wave, 20 + d, 4) > 0.1).map((d) => num(C + d)); return `${found[0]}, ${found[1]} and ${found[2]} kHz`; },
          };
        }
        const [who, tops, places] = r.pick([["A music station", [4.5, 5, 6, 7.5], [600, 810, 1080, 1350]], ["An airport tower", [2.5, 2.7, 3], [118700, 121500, 127300]], ["A ship's radio", [2.5, 3, 3.4], [2182, 4125, 6215]], ["A news station", [4, 4.5, 5], [720, 900, 1200, 1500]], ["A radio amateur", [2.4, 2.6, 3], [1850, 3650, 7100]]] as const), S = r.pick(tops), C = r.pick(places);
        if (kind === 1) return {
          question: `${who} sends sounds of up to ${S} kHz by changing the strength of its ${num(C)} kHz carrier. How wide is the band of frequencies that it fills, in kHz?`,
          right: { value: 2 * S, why: `It reaches ${S} kHz above the carrier and ${S} kHz below it, so it's 2 × ${S} = ${num(2 * S)} kHz wide.` },
          wrong: [off(S, "one-side-only", "That's the upper half. There's just as much below the carrier.", `from ${num(C)} to ${num(C + S)}`), off(C + S, "stopped-early", "That's the upper edge of the band. The width is the distance from the lower edge to the upper one.", `${num(C)} + ${S} = ${num(C + S)}`), off(4 * S, "lost-half", "You doubled twice, but there's just one side above and one below.", `4 × ${S} = ${num(4 * S)}`)],
          typed: { unit: "kHz", hint: "How far above the carrier does it reach, and how far below?" },
          solution: [`The highest sound, ${S} kHz, makes side bands at ${num(C + S)} and ${num(C - S)} kHz. Lower sounds stay closer to the carrier.`, `So the band goes from ${num(C - S)} to ${num(C + S)}, which is 2 × ${S} = ${num(2 * S)} kHz wide.`],
          sense: "The width doesn't depend on the carrier, only on the sounds it sends.",
          proof: () => { const wave = radio(10 * S, S, 0.6), found = Array.from({ length: 13 }, (_, i) => (4 + i) * S).filter((f) => hidden(wave, f, 2 / S) > 0.1); return Math.max(...found) - Math.min(...found); },
        };
        const W = r.pick([5, 6, 8, 9, 10, 12, 15, 20]);
        return {
          question: `${who} is allowed a band ${W} kHz wide around its carrier at ${num(C)} kHz. It changes the strength of the carrier with the sound. What's the highest sound it can send, in kHz?`,
          right: { value: W / 2, why: `Each sound reaches as far below the carrier as above it. So the sound gets only half of the ${W} kHz: ${num(W / 2)} kHz.` },
          wrong: [off(W, "one-side-only", `That sound would reach ${W} kHz up and ${W} kHz down, which makes the band twice as wide as allowed.`), off(2 * W, "one-side-only", "You doubled, but the band is twice the sound, so the sound is half the band.", `2 × ${W} = ${2 * W}`), off(W / 4, "lost-half", "You halved twice, but there are only two sides.", `${W} / 4 = ${num(W / 4)}`)],
          typed: { unit: "kHz", hint: "A sound of S kHz makes side bands S above and S below the carrier." },
          solution: [`A sound of S kHz fills the band from S below the carrier to S above it, which is 2 × S.`, `2 × S = ${W}, so S = ${num(W / 2)} kHz.`],
          sense: W / 2 < 3 ? "That's enough to understand speech, but music would sound dull." : "Speech needs about 3 kHz. Your ear can hear up to 15 or 20 kHz, so the highest tones of music are lost.",
          proof: () => solve((s) => { const found = Array.from({ length: 5 }, (_, i) => (18 + i) * s).filter((f) => hidden(radio(20 * s, s, 0.6), f, 2 / s, 400) > 0.1); return Math.max(...found) - Math.min(...found) - W; }, 0.1, 50),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const C = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), q = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 0.9, 1]), high = round(C * (1 + q), 5), low = round(C * (1 - q), 5), side = (C * q) / 2, S = r.pick([0.5, 1, 1.5, 2, 3]), f0 = r.pick([720, 900, 1000, 1200, 1400]);
          return {
            question: `A station sends a pure ${S} kHz note on a ${num(f0)} kHz carrier. On a screen, the tips of its fast wave go back and forth between ${many(high, "volt")} and ${many(low, "volt")}. How large, in volts, is the steady wave at ${num(f0 + S)} kHz that's hidden in it?`,
            right: { value: side, why: `The tips go up and down by ${many(C * q, "volt")} around ${C}. Two side bands share that swing, so each has ${many(side, "volt")}.` },
            wrong: [
              off(C * q, "one-side-only", "That's what both side bands reach together when they're in step. Each one has half of it.", `(${num(high)} − ${num(low)}) / 2 = ${num(C * q)}`),
              off(high - low, "lost-half", "That's the full distance from the lowest tips to the highest. The swing around the middle is half of it, and two waves share that.", `${num(high)} − ${num(low)} = ${num(high - low)}`),
              off(C, "stopped-early", "That's the carrier, the middle strength.", `(${num(high)} + ${num(low)}) / 2 = ${C}`),
            ],
            typed: { unit: "volts", hint: "How far do the tips go above their middle? It takes two waves together to do that." },
            solution: [`The middle strength is (${num(high)} + ${num(low)}) / 2 = ${C} volts. That's the carrier.`, `The tips go ${num(high)} − ${C} = ${many(C * q, "volt")} above it and as far below.`, "This swing times the fast wave is a product of two cosines. It splits into two steady waves of half the size, one at the sum and one at the difference.", `So the wave at ${num(f0 + S)} kHz has ${num(C * q)} / 2 = ${many(side, "volt")}, and so does the one at ${num(f0 - S)} kHz.`],
            sense: `When all three are in step they make ${C} + ${num(side)} + ${num(side)} = ${num(high)} volts, the highest tips.`,
            proof: () => C * hidden(radio(20, 1, q), 21, 1),
          };
        }
        if (kind === 1) {
          const [band, from, to] = r.pick([["The AM band", 540, 1600], ["A short wave band", 5900, 6200], ["A short wave band", 9400, 9900], ["A short wave band", 11600, 12100], ["A short wave band", 7200, 7450], ["The long wave band", 150, 280]] as const), S = r.pick([2.5, 3, 4, 4.5, 5]), n = (to - from) / (2 * S);
          if (!Number.isInteger(round(n, 6))) return null;
          return {
            question: `${band} goes from ${num(from)} to ${num(to)} kHz. Each station sends sounds of up to ${S} kHz by changing the strength of its carrier. How many stations fit side by side without overlapping?`,
            right: { value: n, why: `Each station needs 2 × ${S} = ${2 * S} kHz, and ${num(to - from)} / ${2 * S} = ${num(n)}.` },
            wrong: [
              off(2 * n, "one-side-only", `You gave each station only ${S} kHz, but it needs that much above its carrier and just as much below.`, `${num(to - from)} / ${S} = ${num(2 * n)}`),
              off(to - from, "exact-and-placed", "That leaves only 1 kHz for each station. A wave that carries a message needs more room than that.", `${num(to)} − ${num(from)} = ${num(to - from)}`),
              off(n / 2, "lost-half", `You gave each station ${4 * S} kHz. Two sides of ${S} kHz each are enough.`, `${num(to - from)} / ${4 * S} = ${num(n / 2)}`),
            ],
            typed: { unit: "stations", hint: "How much room does one station need on the dial?" },
            solution: [`The band is ${num(to)} − ${num(from)} = ${num(to - from)} kHz wide.`, `One station reaches ${S} kHz to each side of its carrier, so it needs ${2 * S} kHz.`, `${num(to - from)} / ${2 * S} = ${num(n)} stations.`],
            sense: "At night, when distant stations come in too, the band gets crowded. That's why countries have to agree on who sends where.",
            proof: () => { let count = 0; for (let carrier = from + S; carrier + S <= to + 1e-9; carrier += 2 * S) count++; return count; },
          };
        }
        const C = r.pick([600, 750, 900, 1100, 1300]), low = r.pick([0.2, 0.3, 0.4, 0.5]), high = r.pick([1, 1.5, 2, 3, 4]), notes = r.pick(["two pure notes", "a chord of two pure notes", "two whistles, both pure notes,"]);
        return {
          question: `A station with a ${num(C)} kHz carrier sends ${notes} of ${low} and ${high} kHz at the same time. You slowly turn a very sharp receiver across the dial. Where does it find a wave?`,
          right: yes(`At 5 places from ${num(C - high, 5)} to ${num(C + high, 5)} kHz`, "There's the carrier, plus a pair for each note, one above and one below. That's 1 + 2 + 2."),
          wrong: [
            not(`At 3 places from ${num(C)} to ${num(C + high, 5)} kHz`, "one-side-only", "Each note has a side band below the carrier as well as one above it."),
            not(`At 1 place, ${num(C)} kHz`, "exact-and-placed", "The strength of the wave keeps changing, so it's a mixture. Only a silent station has one frequency."),
            not(`At 3 places from ${num(C - high, 5)} to ${num(C + high, 5)} kHz`, "one-side-only", `You counted the carrier and the pair for the higher note. The ${low} kHz note has a pair too, closer to the carrier.`),
          ],
          solution: [`The carrier is always there, at ${num(C)} kHz.`, `The ${low} kHz note gives ${num(C - low, 5)} and ${num(C + low, 5)} kHz.`, `The ${high} kHz note gives ${num(C - high, 5)} and ${num(C + high, 5)} kHz.`, "That's 1 + 2 + 2 = 5 waves. The outermost ones belong to the higher note."],
          sense: "A whole orchestra makes so many pairs that they fill the band without a gap.",
          proof: () => { const wave = (t: number) => (1 + 0.4 * cos(TAU * low * 10 * t) + 0.4 * cos(TAU * high * 10 * t)) * cos(TAU * 100 * t), found = [-high, -low, -high / 2 - 0.05, 0, low, high / 2 + 0.05, high].filter((d) => hidden(wave, 100 + 10 * d, 2, 3001) > 0.1); return `At ${found.length} places from ${num(C + Math.min(...found), 5)} to ${num(C + Math.max(...found), 5)} kHz`; },
        };
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const P = r.pick([1, 5, 10, 20, 25, 50, 100]), q = r.pick([0.4, 0.5, 0.6, 0.8, 0.9, 1]), one = (P * q * q) / 4, all = P * (1 + (q * q) / 2), whole = r.chance(0.4);
        return {
          question: `The carrier of an AM station carries ${P} ${P === 1 ? "kilowatt" : "kilowatts"}. A pure note makes the size of the wave go up and down by a fraction q = ${q}. ${whole ? "How many kilowatts does the station send out in all, on average?" : "How many kilowatts go into one of the two side bands?"}`,
          right: { value: whole ? all : one, why: whole ? `Each side band has ${num(q / 2)} of the carrier's size, so ${num((q * q) / 4)} of its power. The carrier and both side bands make ${num(all)} kW.` : `A side band has size ${q} / 2 = ${num(q / 2)}. Power goes as the square: ${num((q * q) / 4)} × ${P} = ${num(one)} kW.` },
          wrong: [
            off(whole ? P * (1 + q) : (P * q) / 2, "add-then-square", `The size of a side band is ${num(q / 2)}, but its power goes as the square of that.`, whole ? `${P} × (1 + ${num(q / 2)} + ${num(q / 2)}) = ${num(P * (1 + q))}` : `${P} × ${num(q / 2)} = ${num((P * q) / 2)}`),
            off(whole ? P * (1 + (q * q) / 4) : (P * q * q) / 2, whole ? "one-side-only" : "stopped-early", whole ? "That's the carrier with one side band, but there are two." : "That's both side bands together.", whole ? `${P} × (1 + ${num((q * q) / 4)}) = ${num(P * (1 + (q * q) / 4))}` : `2 × ${num(one)} = ${num((P * q * q) / 2)}`),
            off(P * q * q + (whole ? P : 0), "lost-half", "Each side band has only half the swing, so its power is a quarter of the swing squared.", whole ? `${P} + ${num(q * q)} × ${P} = ${num(P * (1 + q * q))}` : `${num(q * q)} × ${P} = ${num(P * q * q)}`),
          ],
          typed: { unit: "kW", hint: "First find the size of a side band compared with the carrier. Then remember how power goes with size." },
          solution: [`Take the carrier's size as 1. Two side bands share the swing of ${q}, so each has size ${num(q / 2)}.`, `Power goes as the square of the size: ${num(q / 2)}² = ${num((q * q) / 4)}.`, `One side band has ${num((q * q) / 4)} × ${P} = ${num(one)} kW.`, ...(whole ? [`All together that's ${P} + ${num(one)} + ${num(one)} = ${num(all)} kW.`] : [])],
          sense: `The carrier takes ${num((100 * P) / all, 2)} percent of the power and tells you nothing. That's why ships and radio amateurs leave it out.`,
          proof: () => { const wave = radio(20, 1, q); if (!whole) return P * hidden(wave, 21, 1) ** 2; let sum = 0; for (let i = 0; i < 4000; i++) sum += wave((i + 0.5) / 4000) ** 2; return (P * 2 * sum) / 4000; },
        };
      }
      if (kind === 1) {
        const [name, lines, pictures, dots] = r.pick([["An old British television system", 405, 25, r.pick([400, 440, 480, 500])], ["The European color television system", 625, 25, r.pick([640, 700, 720, 768])], ["The first American television system", 441, 30, r.pick([400, 420, 450])], ["A sharp French television system from 1950", 819, 25, r.pick([800, 900, 1000])], ["A slow weather camera", 240, 5, r.pick([240, 320, 360])], ["A security camera", 288, 25, r.pick([320, 352, 384])]] as const);
        const rate = lines * dots * pictures, top = rate / 2 / 1e6;
        return {
          question: `${name} sends ${pictures} pictures a second, each with ${lines} lines and ${num(dots)} dots along a line. The finest pattern is light, dark, light, dark. How high a frequency does the signal need, in millions a second?`,
          right: { value: top, why: `That's ${num(round(rate / 1e6, 3))} million dots a second. One vibration covers a light dot and a dark one, so it takes half as many, ${num(round(top, 3))} million.` },
          wrong: [
            off(2 * top, "lost-half", "That's the number of dots. One vibration covers two of them, a light one and a dark one.", `${lines} × ${num(dots)} × ${pictures} = ${num(round(rate / 1e6, 3))} million`),
            off(4 * top, "upside-down", "You doubled where you had to halve. One vibration covers two dots, so there are fewer vibrations than dots.", `2 × ${num(rate / 1e6, 4)} = ${num((2 * rate) / 1e6, 4)} million`),
            off((lines * dots) / 2 / 1e6, "stopped-early", `That's for one picture, and there are ${pictures} of them in a second.`, `${lines} × ${num(dots)} / 2 = ${num((lines * dots) / 2)}`),
          ],
          typed: { unit: "million a second", hint: "How many dots go out in a second? And how many does one vibration cover?" },
          solution: [`One picture has ${lines} × ${num(dots)} = ${num(lines * dots)} dots.`, `In a second that makes ${num(lines * dots)} × ${pictures}, or ${num(round(rate / 1e6, 3))} million dots.`, "Light, dark is one full vibration, so each vibration covers 2 dots.", `Half as many vibrations as dots is ${num(round(top, 3))} million a second.`],
          sense: `Speech needs about 3,000 a second. This picture needs ${num((top * 1e6) / 3000, 2)} times as much.`,
          proof: () => { let waves = 0; for (let p = 0; p < pictures; p++) for (let l = 0; l < lines; l++) waves += dots / 2; return waves / 1e6; },
        };
      }
      if (kind === 2) {
        const C = r.pick([700, 800, 1000, 1200, 1500]), S = r.pick([1, 1.5, 2, 2.5, 3]), a = r.pick([4, 5, 6, 8, 10]), b = r.int(1, Math.floor(a / 2)), most = r.chance(0.5), ans = most ? a + 2 * b : a - 2 * b;
        if (ans === 0) return null;
        return {
          question: `A sharp receiver finds three steady waves from one station: ${num(C - S)} kHz with size ${b}, ${num(C)} kHz with size ${a}, and ${num(C + S)} kHz with size ${b}. At some moments all three are in step. How large is the whole wave when it's ${most ? "largest" : "smallest"}?`,
          right: { value: ans, why: most ? `All three are in step, so the sizes add: ${a} + ${b} + ${b} = ${ans}.` : `Half a swing of the sound later, both side bands work against the carrier: ${a} − ${b} − ${b} = ${ans}.` },
          wrong: [
            off(most ? a + b : a - b, "one-side-only", `You used one side band. There are two, and at this moment both ${most ? "add to" : "work against"} the carrier.`, `${a} ${most ? "+" : "−"} ${b} = ${most ? a + b : a - b}`),
            off(sqrt(a * a + 2 * b * b), "add-then-square", "You added the energies, which gives an average. At one moment the waves themselves add.", `√(${a * a} + ${b * b} + ${b * b}) = ${num(sqrt(a * a + 2 * b * b))}`),
            off(most ? a - 2 * b : a + 2 * b, "wrong-side", `That's the wave at its ${most ? "smallest" : "largest"}.`),
            off(a, "exact-and-placed", "That's the carrier alone. With the two side bands added, the wave doesn't stay the same size."),
          ].filter(above),
          typed: { unit: "", hint: `One side band gets ahead of the carrier while the other falls behind by the same angle. When do both point ${most ? "the same way as" : "against"} the carrier?` },
          solution: ["Ride along with the carrier's arrow. From there, one side band turns slowly forward and the other turns backward by the same angle.", "Their sideways parts always cancel. Only the parts along the carrier count, and those are equal.", most ? `When both point along the carrier, the size is ${a} + ${b} + ${b} = ${ans}.` : `When both point against the carrier, the size is ${a} − ${b} − ${b} = ${ans}.`],
          sense: `So the strength swings between ${a - 2 * b} and ${a + 2 * b}, ${num(S * 1000)} times a second. That's the sound.`,
          proof: () => { const sizes = Array.from({ length: 720 }, (_, i) => total([[b, 19], [a, 20], [b, 21]], i / 720)); return most ? Math.max(...sizes) : Math.min(...sizes); },
        };
      }
      const S = r.pick([4.5, 5, 6, 7.5]), apart = r.pick([8, 9, 10, 12, 15]), f1 = r.pick([594, 648, 774, 909, 1053, 1206]), f2 = f1 + apart, overlap = 2 * S - apart;
      const clear = overlap <= 0, touch = overlap === 0;
      return {
        question: `Two stations have carriers at ${num(f1)} and ${num(f2)} kHz. Both send sounds of up to ${S} kHz by changing the strength of the wave. A receiver tuned to the first one also picks up a little of the second carrier. What is true?`,
        right: yes(clear ? `Their bands ${touch ? "just touch" : "don't overlap"}, and the two carriers beat at ${apart} kHz` : `Their bands overlap by ${num(overlap)} kHz, and the two carriers beat at ${apart} kHz`, `Each band reaches ${S} kHz to each side of its carrier. And two steady waves beat at their difference, here ${apart} kHz, which is a high whistle.`),
        wrong: [
          clear ? not(`Their bands overlap, and the two carriers beat at ${apart} kHz`, "lost-half", `The first reaches up to ${num(f1 + S)} and the second down to ${num(f2 - S)}, so ${touch ? "they meet there without overlapping" : "there's a gap between them"}.`) : not(`Their bands don't overlap, and the two carriers beat at ${apart} kHz`, "one-side-only", `The first reaches up to ${num(f1 + S)}, but the second also reaches down, to ${num(f2 - S)}.`),
          not("Their bands don't overlap, because each station sends only on its own frequency", "exact-and-placed", "A station that sends sound doesn't have just one frequency. It fills a band on both sides of its carrier."),
          not(`The two carriers beat at ${num(f1 + apart / 2)} kHz, far too fast to hear`, "average-for-beats", `That's the average. The beats come at the difference, ${apart} kHz, and young ears can hear that.`),
        ],
        solution: [`The first station fills ${num(f1 - S)} to ${num(f1 + S)} kHz.`, `The second fills ${num(f2 - S)} to ${num(f2 + S)} kHz.`, clear ? `${num(f1 + S)} is ${touch ? "the same as" : "below"} ${num(f2 - S)}, so the bands ${touch ? "just touch" : "don't overlap"}.` : `They overlap from ${num(f2 - S)} to ${num(f1 + S)}, by ${num(overlap)} kHz.`, `The two carriers are steady waves ${num(f2)} − ${num(f1)} = ${apart} kHz apart, so they beat ${num(apart * 1000)} times a second.`],
        sense: "At night, when distant stations come in, you can really hear this whistle on an old radio.",
        proof: () => { const top = f1 + S, bottom = f2 - S, beat = Math.round(beatsOf(100, 100 + apart)); return top > bottom ? `Their bands overlap by ${num(top - bottom)} kHz, and the two carriers beat at ${beat} kHz` : `Their bands ${top === bottom ? "just touch" : "don't overlap"}, and the two carriers beat at ${beat} kHz`; },
      };
    },
  },
  {
    id: "short-and-spread", name: "Short things need a wide mixture",
    spot: "Something lasts only a short time or is in a small place: a click, a pulse, a particle that's roughly here. You have to find how wide its spread of frequencies or wave numbers is, or work back from the spread.",
    teach: [
      "Eleven runners line up at the start of a round track. The slowest runs 10 laps an hour, the fastest 11, and the others are in between. They start together. When will they be spread evenly all around the track? When the fastest is one whole lap ahead of the slowest, and that takes an hour, because it gains one lap an hour.",
      "Now let the fastest one run 20 laps an hour. It gains 10 laps an hour, so after a tenth of an hour they're spread all around. The bigger the difference in speed, the sooner the bunch falls apart. In both cases time × spread = 1.",
      "Steady waves are like those runners, with a vibration for a lap. A click is the short moment when they're all together. Before and after it they're spread evenly around the circle, and their arrows add up to zero. For a click of a thousandth of a second, the notes have to cover a range of about 1,000 vibrations a second.",
      "What about one runner alone? There's never a bunch, so there's no moment when it falls apart. In the same way, a single steady wave doesn't mark any moment or any place. That's why a particle with one exact wave number, which means one exact momentum, could be anywhere.",
    ],
    see: {
      demo: { plot: "packet" },
      guess: "Here a short train of waves sits in one place. Its length is 2, and the smallest spread in momentum is 0.25. What do you think the spread will be if you shorten the train to 0.5?",
      saw: "The length went down to a quarter and the spread went up to four times as much, 1.00. With a long train of 6 it's only 0.08. The product always stays the same. (Here both widths are measured close around the middle, so it's 0.50 and not the rough 2π of our rule. What counts is that it doesn't change.) For no spread at all, the train would have to be endless.",
    },
    plan: [
      "Ask what is short, a time or a length.",
      "In time, the spread of frequencies is about 1 / T. In space, the spread of k is about 2π / length, and the spread of momentum is about h / length.",
      "With only two waves, the first silence comes when one is half a vibration ahead, and then the sound comes back.",
      "Check the direction: shorter has to come out wider, and longer has to come out narrower.",
    ],
    say: {
      ask: "Why can't anybody make a click of a thousandth of a second out of notes between 440 and 450 Hz?",
      points: ["At the click all the notes are in step", "To end the click, they have to fall out of step", "Notes only 10 a second apart need a tenth of a second for that", "For a thousandth of a second they have to be spread over about 1,000 a second"],
      model: "At the click, all the notes push together, and for it to end they have to fall out of step. But the highest of these notes gains only 10 vibrations a second on the lowest, so it takes them about a tenth of a second to spread out. The sound can't end any sooner. For a thousandth of a second, I'd need notes spread over about 1,000 a second.",
    },
    step: "How to make a short sound",
    before: { lesson: "waves-and-particles", what: "how a short train of waves has no exact wavelength, and what that means for place and momentum" },
    make: (r, level): Made | null => {
      const about = "Use the rule that spread × time is about 1.";
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [what, times, unit, per] = r.pick([["A drummer's tap lasts", [5, 8, 10, 20, 25], "thousandths of a second", 1e-3], ["The click of a camera lasts", [2, 4, 5, 8, 10], "thousandths of a second", 1e-3], ["The snap of two fingers lasts", [4, 5, 8, 10], "thousandths of a second", 1e-3], ["A dolphin's click lasts", [40, 50, 80, 100], "millionths of a second", 1e-6], ["A radar pulse lasts", [0.5, 1, 2, 4, 5], "millionths of a second", 1e-6], ["A short beep of a timer lasts", [50, 100, 125, 200], "thousandths of a second", 1e-3]] as const);
          const n = r.pick(times), T = n * per, B = 1 / T, big = B >= 1e5, scale = big ? 1e6 : 1;
          return {
            question: `${what} ${num(n)} ${n === 1 ? unit.replace(/^thousandths/, "thousandth").replace(/^millionths/, "millionth") : unit}. About how wide is its spread of frequencies, in ${big ? "millions of " : ""}vibrations a second? ${about}`,
            right: { value: B / scale, why: `The spread is about 1 / ${below(T)} = ${num(B)} a second.` },
            wrong: [
              off(B / (TAU * scale), "turns-as-radians", "You divided by 2π. The rule counts whole vibrations, so there's nothing to convert.", `1 / (2π × ${num(T)}) = ${num(B / TAU)}`),
              off(n, "short-is-small", "That's the number for the time. The spread goes the other way, so the shorter the sound, the wider it is."),
              off(B / (2 * scale), "lost-half", "That's enough for two notes to go silent once. For a single sound with silence after it, the outermost notes have to get a whole vibration apart.", `1 / (2 × ${num(T)}) = ${num(B / 2)}`),
            ],
            typed: { unit: big ? "million a second" : "a second", hint: "Turn the time into seconds first. Then divide 1 by it." },
            solution: [`The time is ${num(T)} seconds.`, "For the sound to be over by then, its highest note has to get about one whole vibration ahead of its lowest.", `So they differ by about 1 / ${below(T)} = ${num(B)} vibrations a second${big ? `, or ${num(B / 1e6)} million` : ""}.`],
            sense: "A sound half as long would need twice the spread.",
            proof: () => fade(T) / scale,
          };
        }
        if (kind === 1) {
          const B = r.pick([20, 25, 40, 50, 80, 100, 125, 200, 250, 400, 500, 800, 1000, 2000, 2500, 4000, 5000]), T = 1000 / B, from = r.pick([200, 300, 400, 500, 1000]);
          const what = r.pick(["You mix all the notes", "A computer mixes all the notes", "A synthesizer mixes all the notes"]);
          return {
            question: `${what} from ${num(from)} to ${num(from + B)} Hz, all in step at one moment. That makes one short sound. About how long is it, in thousandths of a second? ${about}`,
            right: { value: T, why: `The notes cover a range of ${num(B)} Hz, so they're out of step after about 1 / ${num(B)} s, and that's ${num(T)} thousandths.` },
            wrong: [
              off(1000 / from, "average-for-beats", "That's how long a single vibration takes. The length of the sound depends on how far apart the notes are.", `1 / ${num(from)} = ${num(1 / from)} s`),
              off(1000 / (from + B), "average-for-beats", "You used only the highest note. What counts is how much it gains on the lowest.", `1 / ${num(from + B)} = ${num(1 / (from + B))} s`),
              off(T / 2, "lost-half", "By then the outermost notes are only half a vibration apart, so the rest haven't canceled yet. That takes a whole one.", `1 / (2 × ${num(B)}) = ${num(T / 2000)} s`),
            ],
            typed: { unit: "thousandths of a second", hint: "How far apart are the highest and the lowest note? Divide 1 by that." },
            solution: [`The highest note gains ${num(from + B)} − ${num(from)} = ${num(B)} vibrations a second on the lowest.`, "When it's one whole vibration ahead, the arrows of all the notes point in every direction and add up to zero.", `That takes 1 / ${num(B)} = ${num(1 / B)} s, or ${num(T)} thousandths of a second.`, "The sound swells up beforehand in the same way. But it's weak toward both ends, so its strong part lasts about this long."],
            sense: `It doesn't matter where the band is, only that it's ${num(B)} Hz wide.`,
            proof: () => 1000 * fade(B),
          };
        }
        const [quick, slow] = r.pick([["a hand clap", "a hummed note that goes on for ten seconds"], ["the crack of a spark", "the hum of a refrigerator"], ["a tap on a drum", "a long note on a flute"], ["the snap of a dry twig", "the steady whistle of a kettle"], ["the click of a camera", "a long note on a violin"]] as const);
        const wide = r.chance(0.5);
        return {
          question: `Compare ${quick} with ${slow}. Which one has the ${wide ? "wider" : "narrower"} spread of frequencies?`,
          right: yes(capital(wide ? quick : slow), wide ? "It's over in a moment, so its notes have to fall out of step quickly, and for that they have to be far apart." : "It goes on for a long time, so its notes have to stay in step that long, and for that they have to be close together."),
          wrong: [
            not(capital(wide ? slow : quick), "short-is-small", wide ? "A long steady sound is close to a single note. It's the short one that needs many." : "It is short, but that's exactly why it needs many notes that are far apart."),
            not("Both the same, if they're equally loud", "exact-and-placed", "It doesn't matter how loud a sound is. What matters is how long it lasts, because spread × time is about 1."),
          ],
          solution: ["A sound is loud while its notes are in step, and it's over when they're out of step.", "Notes that are far apart fall out of step quickly, and notes that are close together do it slowly.", `So the short sound has the wide spread and the long one has the narrow spread. The answer is ${wide ? quick : slow}.`],
          sense: "Hold down the right pedal of a piano and make a short, sharp sound next to it, and many strings answer softly. A long steady note gets only a few of them going.",
          proof: () => capital(fade(0.01) > fade(10) === wide ? quick : slow),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 3);
        if (kind === 0) {
          const [what, notes] = r.pick([["A flute", [400, 500, 800, 1000]], ["A violin", [200, 250, 400, 500, 800]], ["A trumpet", [250, 400, 500]], ["A bird", [2000, 2500, 4000]], ["A singer", [200, 250, 400]]] as const), f = r.pick(notes), n = r.pick([4, 5, 8, 10, 20, 25, 40, 50]), T = n / f, share = 100 / n;
          if (T > 0.3 || (T < 0.02 && what !== "A bird")) return null;
          return {
            question: `${what} makes one very short ${num(f)} Hz note that lasts only ${num(T)} seconds. How wide is its spread of frequencies, as a percentage of the ${num(f)} Hz? ${about}`,
            right: { value: share, why: `The spread is about 1 / ${num(T)} = ${num(1 / T)} Hz, and that's ${num(share)} percent of ${num(f)}. It's also 1 over the ${n} vibrations in the note.` },
            wrong: [
              off(1 / T, "stopped-early", "That's the spread in Hz. The question asks how large it is compared with the note.", `1 / ${num(T)} = ${num(1 / T)}`),
              off(n, "upside-down", `There are ${n} vibrations in the note. The spread is 1 out of ${n}, not ${n} out of a hundred.`, `${num(f)} × ${num(T)} = ${n}`),
              off(share / TAU, "turns-as-radians", "You divided by 2π. The rule counts whole vibrations.", `${num(share)} / 6.28 = ${num(share / TAU)}`),
            ],
            typed: { unit: "percent", hint: "First find the spread in Hz, then compare it with the note." },
            solution: [`The spread is about 1 / ${num(T)} = ${num(1 / T)} vibrations a second.`, `Compared with the note, that's ${num(1 / T)} / ${num(f)} = ${num(1 / n)}.`, `So it's ${num(share)} percent.`],
            sense: share > 6 ? "On a piano, the next key is 6 percent higher. So nobody can say exactly which note this was." : "On a piano, the next key is 6 percent higher, so you can still tell which note this was.",
            proof: () => (100 * fade(T)) / f,
          };
        }
        if (kind === 1) {
          const d = r.pick([2, 4, 5, 8, 10, 20, 25, 40, 50]), again = r.chance(0.5), T = again ? 1 / d : 1 / (2 * d), f = r.pick([300, 400, 500, 600]), what = r.pick(["one short sound", "a single short beep", "one short tone"]);
          return {
            question: `Someone wants to make ${what} from only two steady notes, ${f} and ${f + d} Hz, in step at time 0. ${again ? "The sound does die away, but after how many seconds is it back at full strength?" : "After how many seconds is it silent for the first time?"}`,
            right: { value: T, why: again ? `After 1/${d} s one note has gained a whole vibration, and the two are in step again. Two notes can never give a single sound.` : `One note gains ${d} vibrations a second. Half a vibration takes 0.5 / ${d} = ${num(T)} s.` },
            wrong: [
              off(again ? T / 2 : 2 * T, "lost-half", again ? "By then one note is half a vibration ahead, and it's silent." : "By then one note is a whole vibration ahead, and it's loud again.", `${again ? 0.5 : 1} / ${d} = ${num(again ? T / 2 : 2 * T)} s`),
              off(d, "upside-down", `That's how many vibrations one note gains in a second. Ask how long ${again ? "one" : "half a"} vibration takes.`, `${f + d} − ${f} = ${d}`),
              off(1 / f, "average-for-beats", "That's how long one vibration of the note takes. It takes many of them to get out of step.", `1 / ${f} = ${num(1 / f)} s`),
            ],
            typed: { unit: "s", hint: "How many vibrations does one note gain on the other in a second? How many does it need for this?" },
            solution: [`The second note gains ${f + d} − ${f} = ${d} vibrations a second on the first.`, again ? "They're fully in step again when it has gained one whole vibration." : "They cancel when it has gained half a vibration, because crest meets trough.", `That takes ${again ? 1 : 0.5} / ${d} = ${num(T)} s.`],
            sense: again ? "To keep the sound from coming back, you'd need all the notes in between as well." : "It doesn't stay silent. After the same time again, it's loud once more.",
            proof: () => (again ? 2 : 1) * firstQuiet([[1, f], [1, f + d]], T / 2000),
          };
        }
        if (kind === 2) {
          const k = r.pick([2, 3, 4, 5, 10]), shorter = r.chance(0.5), what = r.pick(["A radar sends short pulses", "A laser gives short flashes", "A sound machine makes short clicks", "A bat makes very short calls at one pitch", "A radio link sends its message in short pulses"]);
          const right = shorter ? `It gets ${k} times as wide` : `It shrinks to 1/${k}`, back = shorter ? `It shrinks to 1/${k}` : `It gets ${k} times as wide`;
          return {
            question: `${what}. Now each one is made ${k} times ${shorter ? "shorter" : "longer"}. What happens to its spread of frequencies?`,
            right: yes(right, `Spread × time stays about 1. So with ${shorter ? `1/${k} of the time, the spread is ${k} times as large` : `${k} times the time, the spread is 1/${k} as large`}.`),
            wrong: [
              not(back, "short-is-small", `It goes the other way. ${shorter ? "To be over sooner, the notes have to fall out of step sooner, so they have to be farther apart" : "To last longer, the notes have to stay in step longer, so they have to be closer together"}.`),
              not("It stays the same, because the note is the same", "exact-and-placed", "The middle of the band stays where it is, but its width depends on how long the pulse lasts."),
              not(shorter ? `It gets ${k * k} times as wide` : `It shrinks to 1/${k * k}`, "grows-evenly", "There's no square here. Spread times time is fixed, so one goes up by the same factor as the other goes down."),
            ],
            solution: ["A pulse is over when its highest note has gotten about one vibration ahead of its lowest.", `Now that has to happen ${k} times as ${shorter ? "quickly" : "slowly"}.`, `So the notes have to be ${k} times ${shorter ? "as far apart" : "closer together"}. For the spread that means ${right.charAt(0).toLowerCase()}${right.slice(1)}.`],
            sense: shorter ? "That's why fast connections need a wide band." : "A pulse that never ended would have a single frequency.",
            proof: () => { const factor = fade(shorter ? 0.01 / k : 0.01 * k) / fade(0.01); return factor > 1 ? `It gets ${Math.round(factor)} times as wide` : `It shrinks to 1/${Math.round(1 / factor)}`; },
          };
        }
        const [state, right, why] = r.pick([
          ["the wave of an electron is one perfectly steady wave with a single wave number", "Its momentum exactly, and nothing about where it is", "One wave number means one momentum. But a wave like that is equally strong everywhere."],
          ["the wave of a neutron is a short lump, only a few crests long", "Roughly where it is, and roughly its momentum", "A short lump is a mixture of many wave numbers, so it has many possible momenta."],
          ["the wave of an atom in a beam is a train of thousands of crests", "Its momentum quite well, but not where in the train it is", "A long train needs only a narrow spread of wave numbers. But then the atom could be anywhere in it."],
        ] as const);
        const all = ["Its momentum exactly, and nothing about where it is", "Roughly where it is, and roughly its momentum", "Its momentum quite well, but not where in the train it is"], who = r.pick(PEOPLE);
        return {
          question: `${who} knows that ${state}. What does ${who} know about this particle?`,
          right: yes(right, why),
          wrong: [
            not("Both its position and its momentum exactly", "exact-and-placed", "No wave can give you both. A wave with one wave number goes on forever, and a wave in one place is a mixture."),
            not("Its position exactly, because it's at the highest crest", "exact-and-placed", "The crests keep moving, so every place gets its turn. The particle could be anywhere the wave is strong."),
            not(all[(all.indexOf(right) + 1) % 3], "short-is-small", "Look at how long the wave is. The longer it is, the narrower the spread of momentum, and the less you know about the position."),
          ],
          solution: ["You're likely to find the particle where the wave is strong. So the length of the wave tells you how well you know the position.", "Each wave number in the mixture is one possible momentum, p = ħ k. A long wave needs only a narrow range of them, and a short one needs a wide range.", `So here ${who} knows ${right.charAt(0).toLowerCase()}${right.slice(1)}.`],
          sense: "The spread in position times the spread in momentum can't go below a fixed size. So if you know one of them better, you know the other less well.",
          proof: () => { const crests = state.includes("perfectly") ? Infinity : state.includes("few") ? 4 : 5000, spread = 1 / crests; return spread === 0 ? all[0] : spread > 0.05 ? all[1] : all[2]; },
        };
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const L = r.pick([0.1, 0.15, 0.2, 0.3, 0.4, 0.5, 1, 2, 5]), p = H / (L * 1e-9), v = p / 9.11e-31 / 1e6, [where, tail] = r.pick([L < 0.8 ? ["An electron is held in a space", "about the size of an atom or a small molecule"] : ["An electron is trapped in a tiny crystal", "so small that you could count the atoms along one side"], ["The wave of an electron is a lump", "with almost nothing outside it"]]);
        return {
          question: `${where} ${num(L)} nm long, ${tail}. About how wide is the spread of its speed, in millions of meters per second? Use h / length for the spread of momentum, with h = 6.63 × 10⁻³⁴ J·s. The electron's mass is 9.11 × 10⁻³¹ kg.`,
          right: { value: v, why: `h / (${num(L * 1e-9)} m) = ${num(p)} kg·m/s. Divided by the mass, that's ${num(v * 1e6)} m/s, or ${num(v)} million.` },
          wrong: [
            off(v / TAU, "turns-as-radians", "You used ħ, which goes with radians. The rule here uses h.", `1.055 × 10⁻³⁴ / (${num(L * 1e-9)}) / (9.11 × 10⁻³¹) = ${num((v / TAU) * 1e6)} m/s`),
            off(p * 1e24, "stopped-early", "That's the spread of momentum. Speed is momentum divided by mass.", `6.63 × 10⁻³⁴ / (${num(L * 1e-9)}) = ${num(p)} kg·m/s`),
            off(v * L * L, "short-is-small", "You multiplied by the length. But a smaller space makes the spread wider, so you have to divide by it.", `h × ${num(L)} in place of h / ${num(L)}`),
          ],
          typed: { unit: "million m/s", hint: "First find the momentum, h divided by the length in meters. Then divide by the mass." },
          solution: [`A lump of length L needs wave numbers spread over about 2π / L. Since p = ħ k, the momentum is spread over about h / L.`, `h / L = 6.63 × 10⁻³⁴ / (${num(L * 1e-9)}) = ${num(p)} kg·m/s.`, `Divide by the mass: ${num(p)} / (9.11 × 10⁻³¹) = ${num(v * 1e6)} m/s, or ${num(v)} million meters per second.`],
          sense: L < 0.6 ? "In atoms electrons really do move at about a million meters per second or more. Nobody can hold one still in such a small space." : "This is a lot of space for an electron, so the spread is smaller than in an atom. It's still a huge speed by everyday standards.",
          proof: () => (1.0546e-34 * TAU * fade(L * 1e-9)) / ELECTRON / 1e6,
        };
      }
      if (kind === 1) {
        const [who, what, speed, gap, unit, per] = r.pick([["A dolphin wants to tell apart two fish, one behind the other", "water", 1500, r.pick([5, 6, 7.5, 10, 15, 20]), "cm", 0.01], ["A bat wants to tell apart two moths, one behind the other", "air", 340, r.pick([2, 3.4, 5, 6.8, 8.5, 10]), "cm", 0.01], ["A radar has to tell apart two airplanes, one behind the other", "air", 3e8, r.pick([30, 50, 60, 75, 100, 150]), "m", 1]] as const);
        const T = (2 * gap * per) / speed, B = 1 / T, big = B > 5e5, scale = big ? 1e6 : 1000, wave = big ? "Radio waves travel" : "Sound travels";
        return {
          question: `${who} and ${num(gap)} ${unit} apart. Its pulse has to be so short that the second echo begins only when the first is over. ${wave} at ${big ? "300 million" : num(speed)} m/s${big ? "" : ` in ${what}`}. About how wide does the pulse's spread of frequencies have to be, in ${big ? "millions" : "thousands"} a second?`,
          right: { value: B / scale, why: `The second echo travels 2 × ${num(gap)} ${unit} farther and comes ${num(T, 4)} s later. A pulse this short needs a spread of 1 / ${below(T, 4)} = ${num(B)} a second.` },
          wrong: [
            off((2 * B) / scale, "one-side-only", "The pulse goes there and back, so the second echo travels twice the gap farther.", `${num(gap * per)} / ${below(speed)} = ${num(T / 2, 4)} s`, `1 / ${below(T / 2, 4)} = ${num(2 * B)}`),
            off(B / (TAU * scale), "turns-as-radians", "You divided by 2π. The rule spread × time = 1 counts whole vibrations.", `1 / (6.28 × ${num(T, 4)}) = ${num(B / TAU)}`),
            off(T * (big ? 1e6 : 1000), "stopped-early", `That's the time between the echoes in ${big ? "millionths" : "thousandths"} of a second. The spread is 1 over that time.`, `2 × ${num(gap * per)} / ${below(speed)} = ${num(T)} s`),
          ],
          typed: { unit: big ? "million a second" : "thousand a second", hint: "How much later does the second echo come? Remember that it goes there and back. The pulse can last only that long." },
          solution: [`The second echo goes ${num(gap)} ${unit} farther on the way out and again on the way back, which makes ${num(2 * gap * per)} m.`, `That takes ${num(2 * gap * per)} / ${below(speed)} = ${num(T, 4)} s. The pulse can't last any longer than that.`, `So the spread has to be about 1 / ${below(T, 4)} = ${num(B)} a second, or ${num(B / scale)} ${big ? "million" : "thousand"}.`],
          sense: big ? "Real aircraft radars do use bands of about a million a second or more." : `The calls of ${what === "water" ? "dolphins" : "bats"} really do cover many thousands of vibrations a second.`,
          proof: () => { const near = 10, far = near + gap * per, late = (far + far - near - near) / speed; return fade(late) / scale; },
        };
      }
      if (kind === 2) {
        const k0 = r.pick([20, 50, 60, 100, 120, 200]), dk = r.pick([1, 2, 4, 5, 8, 10]), L = TAU / dk;
        return {
          question: `Waves with all wave numbers from ${k0} to ${k0 + dk} radians per meter travel together. At one place they're all in step and make a lump. About how long is this lump, in meters? Use the length over which the last wave gains one whole turn on the first.`,
          right: { value: L, why: `Over one meter the last wave turns ${dk} ${dk === 1 ? "radian" : "radians"} more than the first. A whole turn is 6.28 radians, so it takes 6.28 / ${dk} = ${num(L)} m.` },
          wrong: [
            off(1 / dk, "turns-as-radians", "Wave numbers count radians, and a whole turn is 2π of them, not 1.", `1 / ${dk} = ${num(1 / dk)} m`),
            off(TAU / k0, "average-for-beats", "That's the distance from one crest to the next. The lump depends on the spread, not on the middle.", `6.28 / ${k0} = ${num(TAU / k0)} m`),
            off(dk / TAU, "upside-down", "A wider spread should make the lump shorter, but your formula makes it longer.", `${dk} / 6.28 = ${num(dk / TAU)}`),
          ],
          typed: { unit: "m", hint: "How many extra radians does the last wave turn in one meter? And how many make a whole turn?" },
          solution: [`The spread of wave numbers is ${k0 + dk} − ${k0} = ${dk} ${dk === 1 ? "radian" : "radians"} per meter.`, `After one meter, the last wave has turned ${dk} ${dk === 1 ? "radian" : "radians"} more than the first.`, `They're a whole turn, or 6.28 radians, apart after 6.28 / ${dk} = ${num(L)} m. That far from the middle, the arrows of all the waves point in every direction and cancel.`],
          sense: `The lump holds about ${num(L / (TAU / k0), 2)} crests. For more crests you'd need a narrower spread.`,
          proof: () => fade(dk / TAU),
        };
      }
      const f = r.pick([440, 523, 659, 880]), cents = r.pick([0.2, 0.25, 0.5, 1, 2, 4]), other = f + cents, who = r.pick(PEOPLE), T = 1 / cents, brief = T * r.pick([0.1, 0.2]);
      return {
        question: `Two steady notes of ${f} and ${num(other, 5)} Hz sound together for ${many(brief, "second")}. ${who} gives the recording to a machine that sorts a sound by frequency. Does it show two separate notes?`,
        right: yes(`No, the sound would have to last about ${many(T, "second")}`, `In ${num(brief)} s the second note gains only ${num(brief * cents)} of a vibration on the first. They stay almost in step, so the recording is nearly the same as for a single note.`),
        wrong: [
          not("Yes, if the machine is accurate enough", "exact-and-placed", "The machine isn't the problem. In such a short time the two notes hardly get out of step, and a sound this short has no exact frequency."),
          not(`No, it shows only their average, ${num(f + cents / 2, 6)} Hz, however long the sound lasts`, "average-for-beats", "That's how it looks in a short recording. In a long one the sound swells and fades, and that gives away the two notes."),
          not(`Yes, because so many vibrations fit into ${many(brief, "second")}`, "short-is-small", `There are about ${num(f * brief, 2)} of them. But what counts is how far one note gets ahead of the other, and a whole vibration takes ${many(T, "second")}.`),
        ],
        solution: [`Together, the two sound like one note that swells and fades. One beat takes 1 / ${cents} = ${many(T, "second")}.`, "They only show up as two after about one whole beat, when one note has gained a whole vibration on the other.", `In ${num(brief)} s the second gains only ${num(brief)} × ${cents} = ${num(brief * cents)} of a vibration.`, `You can also say it like this: a sound of ${num(brief)} s has a spread of about 1 / ${num(brief)} = ${num(1 / brief)} Hz, much more than the ${cents} Hz between the notes.`],
        sense: "To tell apart two close notes, or two close colors, you need a long stretch of the wave.",
        proof: () => { const need = 2 * firstQuiet([[1, f], [1, other]], T / 2000); return need > brief ? `No, the sound would have to last about ${many(round(need, 2), "second")}` : "Yes"; },
      };
    },
  },
  {
    id: "ripples-and-lumps", name: "Ripples and lumps have two speeds",
    spot: "Waves with slightly different ω and k travel along together, or a group of waves crosses the sea. You have to find how fast the crests go, or how fast the lump, the beats or the group goes.",
    teach: [
      "Lay two combs on top of each other, one with 10 teeth in a centimeter and one with 11. Where the teeth line up you can see through, and where a tooth covers a gap it's dark, so you get one bright patch in each centimeter. Now slide the finer comb by just one tooth, less than a millimeter, and the bright patch moves a whole centimeter. The place where two patterns agree has a speed of its own.",
      "Two waves are like those combs, except that both are moving. How fast the place where they agree moves depends only on the differences. From one wave to the next, ω changes by a bit and k changes by a bit, so divide the first by the second. With ω = 12 and 13 and k = 4 and 5, that's 1 / 1 = 1 m/s, while the crests move at 3 and 2.6.",
      "With many waves close together, this becomes the slope of the curve of ω against k. The crests go with the line from zero to the point, ω / k. The lump goes with the steepness of the curve at that point.",
      "The two are equal only if the curve is a straight line through zero, as it is for sound. In deep water it bends over, and the lump goes half as fast as its crests.",
    ],
    see: {
      demo: { plot: "wavegroup" },
      guess: "The ripples move at 2 m/s and the lump at 1 m/s. At time 0 there's a crest right in the middle of the lump. Guess where that crest will be, compared with the lump, after 4 seconds. Then move the time and check.",
      saw: "After 4 seconds the middle of the lump is at 4 m and the crest is at 8 m. It has run ahead inside the lump, and it's only about a third as high as before. A little later it dies out at the front, while new crests appear at the back.",
    },
    plan: [
      "Ask what you're following, one crest or the place where the waves agree.",
      "For a crest, use ω / k of that wave.",
      "For a lump, divide the difference in ω by the difference in k, or use the slope of the curve.",
      "If you're given a power, such as ω² proportional to k, make k one percent larger and see by how many percent ω grows.",
      "Check the unit: radians per second over radians per meter gives meters per second.",
    ],
    say: {
      ask: "You're watching a group of waves on a lake. Why do single crests seem to come out of nowhere at the back and vanish at the front?",
      points: ["The group is the place where the waves agree and add up", "It has its own speed, the slope of ω against k", "In deep water the crests go twice as fast as the group", "So each crest runs through the group from back to front"],
      model: "The group is only the place where many waves are in step. That place moves at its own speed, and in deep water it's half the speed of the crests. So each crest comes up from behind, grows as it moves through the middle, and shrinks again as it gets to the front, where the waves no longer agree.",
    },
    step: "Follow the outline",
    before: { lesson: "sound", what: "what a wave with ω and k is, and why it moves at ω / k" },
    make: (r, level): Made | null => {
      const place = r.pick(["on a long strip of rubber", "along a row of pendulums linked by springs", "through a block of jelly", "along a chain of small magnets", "along a stretched net"]);
      if (level === 1) {
        const k1 = r.int(3, 12), dk = r.pick([1, 1, 2, 0.5]), g = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6]), w1 = r.int(2 * k1, 6 * k1), dw = g * dk, k2 = k1 + dk, w2 = w1 + dw, crest = w1 / k1, kind = r.int(0, 2);
        if (Math.abs(crest / g - 1) < 0.12 || !Number.isInteger(dw * 2)) return null;
        const told = `Two waves travel together ${place}. One has ω = ${w1} and k = ${k1}, the other has ω = ${num(w2)} and k = ${num(k2)}, in radians per second and radians per meter.`;
        if (kind === 0) return {
          question: `${told} How fast do the crests of the first wave move?`,
          right: { value: crest, why: `A crest stays where ω t = k x, so it moves at ω / k = ${w1} / ${k1} = ${num(crest)} m/s.` },
          wrong: [off(g, "ripples-for-lump", "That's the speed of the lumps the two make together. The question is about the crests of one wave.", `(${num(w2)} − ${w1}) / (${num(k2)} − ${k1}) = ${num(g)}`), off(k1 / w1, "upside-down", "That's in seconds per meter, the time for one meter. A speed is in meters per second.", `${k1} / ${w1} = ${num(k1 / w1)}`), off(crest / TAU, "turns-as-radians", "Both ω and k count radians, so the 2π is in both of them and cancels.", `${w1} / 6.28 / ${k1} = ${num(crest / TAU)}`)],
          typed: { unit: "m/s", hint: "Follow one crest of this wave. Where is it at the time t?" },
          solution: ["A crest is where the angle ω t − k x is zero, so k x = ω t.", `So x = (ω / k) t, and the crest moves at ω / k = ${w1} / ${k1} = ${num(crest)} m/s.`],
          sense: `The crests of the second wave move at ${num(w2)} / ${num(k2)} = ${num(w2 / k2)} m/s, and the lumps move at ${num(g)} m/s.`,
          proof: () => solve((x) => sin(w1 * 1e-3 - k1 * x), -0.2 / k1, 1.2 / k1) / 1e-3,
        };
        return {
          question: `${told} ${kind === 1 ? "Where they agree the wave is strong, and in between it's weak. How fast do the strong places move?" : "How fast do their beats travel?"}`,
          right: { value: g, why: `It's the difference in ω over the difference in k: ${num(dw)} / ${num(dk)} = ${num(g)} m/s.` },
          wrong: [
            off(crest, "ripples-for-lump", "That's how fast the crests of the first wave go. The strong places have a speed of their own.", `${w1} / ${k1} = ${num(crest)}`),
            off((w1 + w2) / (k1 + k2), "ripples-for-lump", "You used the averages. That gives the speed of the crests inside the lump.", `${num(w1 + w2)} / ${num(k1 + k2)} = ${num((w1 + w2) / (k1 + k2))}`),
            off(dk / dw, "upside-down", "You divided k by ω. That gives seconds per meter, which isn't a speed.", `${num(dk)} / ${num(dw)} = ${num(dk / dw)}`),
            off(dw, "stopped-early", `That's only the difference in ω, which tells you about the beats at one place. How far apart the strong places are depends on the difference in k.`, `${num(w2)} − ${w1} = ${num(dw)}`),
          ],
          typed: { unit: "m/s", hint: "What matters is how much the two waves differ in ω and in k." },
          solution: [`The two agree where their angles are equal: (${num(w2)} − ${w1}) t = (${num(k2)} − ${k1}) x.`, `So that place moves at (difference in ω) / (difference in k) = ${num(dw)} / ${num(dk)} = ${num(g)} m/s.`],
          sense: `The crests move at about ${num(crest)} m/s, so they ${crest > g ? "overtake the lumps" : "fall behind the lumps"}.`,
          proof: () => lumpSpeed(w1, k1, w2, k2),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const v = r.pick([14, 16, 18, 20, 22, 24, 25]), D = r.pick([300, 500, 600, 800, 1000, 1200, 1500, 2000, 3000]), hours = (D * 1000) / (v / 2) / 3600, what = r.pick(["A storm far out at sea makes long waves", "A hurricane sends out long waves", "Strong winds in the middle of the ocean raise long waves"]);
          return {
            question: `${what} whose crests move at ${v} m/s. In deep water ω² is proportional to k. How many hours does it take the waves to reach a beach ${num(D)} km away?`,
            right: { value: hours, why: `The group goes at half the speed of the crests, ${num(v / 2)} m/s. For ${num(D)} km it takes ${num((D * 1000) / (v / 2), 4)} s, or ${num(hours)} hours.` },
            wrong: [
              off(hours / 2, "ripples-for-lump", "You let the waves travel with their crests, but crests die out at the front of the group. The waves arrive when the group does.", `${num(D * 1000)} / ${v} = ${num((D * 1000) / v, 4)} s`, `That's ${num(hours / 2)} hours.`),
              off(hours / 4, "grows-evenly", "You made the group twice as fast as the crests. But it's ω² that is proportional to k, so ω grows more slowly and the group is slower.", `${num(D * 1000)} / ${2 * v} = ${num((D * 1000) / (2 * v), 4)} s`, `That's ${num(hours / 4)} hours.`),
              off(hours * 3600, "stopped-early", "That's the time in seconds. The question asks for hours.", `${num(D * 1000)} / ${num(v / 2)} = ${num(hours * 3600, 4)} s`),
            ],
            typed: { unit: "hours", hint: "Make k one percent larger. By how many percent does ω grow? What does that say about the group and the crests?" },
            solution: ["When k grows by one percent, ω² grows by one percent, so ω grows by only half a percent.", `So the slope of ω against k is half of ω / k. The group moves at ${v} / 2 = ${num(v / 2)} m/s.`, `${num(D)} km is ${num(D * 1000)} m, and ${num(D * 1000)} / ${num(v / 2)} = ${num((D * 1000) / (v / 2), 4)} s.`, `Divided by 3,600, that's ${num(hours)} hours.`],
            sense: "The wind out there can be long over by the time its waves arrive. Surfers use this to plan ahead.",
            proof: () => { const k = 9.8 / v ** 2; return (D * 1000) / slope((q) => sqrt(9.8 * q), k, k * 1e-4) / 3600; },
          };
        }
        if (kind === 1) {
          const [l1, n1, l2, n2] = r.pick([[0.5, 2, 0.4, 2.5], [0.5, 2, 0.25, 4], [1, 1, 0.8, 1.25], [0.4, 2.5, 0.25, 4], [0.25, 4, 0.2, 5], [2, 0.5, 1, 1], [0.2, 5, 0.125, 8], [0.8, 1.25, 0.5, 2]] as const), f1 = r.pick([1, 1.5, 2, 2.5, 3, 4, 5, 6]), df = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8]), f2 = round(f1 + df, 4), g = df / (n2 - n1), crest = f1 * l1;
          if (g < 0.05 || Math.abs(g / crest - 1) < 0.12) return null;
          return {
            question: `Two waves travel together ${place}. One makes ${many(f1, "vibration")} a second and its crests are ${l1} m apart. The other makes ${num(f2)} a second, with crests ${l2} m apart. Where the two agree, you get lumps. How fast do these lumps move?`,
            right: { value: g, why: `One meter holds ${n1} of the first waves and ${n2} of the second. So the lumps move at (${num(f2)} − ${num(f1)}) / (${n2} − ${n1}) = ${num(g)} m/s.` },
            wrong: [
              off(crest, "ripples-for-lump", "That's how fast the crests of the first wave move.", `${num(f1)} × ${l1} = ${num(crest)} m/s`),
              off(df / (l1 - l2), "upside-down", "You divided by the difference between the wavelengths. You need the difference in waves per meter, and that's 1 over the wavelength for each.", `${num(df)} / (${l1} − ${l2}) = ${num(df / (l1 - l2))}`),
              off(g / TAU, "turns-as-radians", "You counted ω in vibrations and k in radians. Use the same unit for both, and the 2π cancels.", `${num(df)} / (6.28 × ${num(n2 - n1)}) = ${num(g / TAU)}`),
              off(df, "stopped-early", "That's how many lumps pass by in a second. You still need to know how far apart they are.", `${num(f2)} − ${num(f1)} = ${num(df)}`),
            ],
            typed: { unit: "m/s", hint: "How many waves of each kind fit into one meter? You can count vibrations instead of radians, as long as you do it for both." },
            solution: [`Waves in one meter: 1 / ${l1} = ${n1} and 1 / ${l2} = ${n2}. (k is 2π times that.)`, `The second gains ${num(f2)} − ${num(f1)} = ${num(df)} vibrations in a second, and ${many(n2 - n1, "wave")} in a meter.`, "The lump's speed is the difference in ω over the difference in k. The 2π is in both, so it cancels.", `${num(df)} / ${num(n2 - n1)} = ${num(g)} m/s.`],
            sense: `The lumps are ${num(1 / (n2 - n1))} m apart, and each one moves ${num(g)} m in a second.`,
            proof: () => lumpSpeed(TAU * f1, TAU * n1, TAU * f2, TAU * n2),
          };
        }
        const k0 = r.pick([2, 4, 5, 8, 10, 20]), v = r.pick([2, 3, 4, 5, 6]), ratio = r.pick([0.25, 0.4, 0.5, 0.75, 1.5, 2]), g = v * ratio, step = k0 / 20, w0 = v * k0, lo = round(w0 - g * step, 6), hi = round(w0 + g * step, 6), askCrest = r.chance(0.35);
        return {
          question: `Someone has drawn ω against k for waves ${place}. At k = ${num(k0 - step)} the curve is at ω = ${num(lo, 5)}, at k = ${k0} it's at ${num(w0)}, and at k = ${num(k0 + step)} it's at ${num(hi, 5)}. For waves near k = ${k0}, how fast ${askCrest ? "do the crests move" : "does a lump move"}?`,
          right: { value: askCrest ? v : g, why: askCrest ? `A crest goes with the line from zero to the point: ${num(w0)} / ${k0} = ${v} m/s.` : `The lump goes with the steepness of the curve here: (${num(hi, 5)} − ${num(lo, 5)}) / (${num(k0 + step)} − ${num(k0 - step)}) = ${num(g)} m/s.` },
          wrong: [
            off(askCrest ? g : v, "ripples-for-lump", askCrest ? "That's the steepness of the curve, the speed of a lump." : "That's the line from zero to the point, and it gives you the crests.", askCrest ? `${num(hi - lo)} / ${num(2 * step)} = ${num(g)}` : `${num(w0)} / ${k0} = ${v}`),
            off(askCrest ? 1 / v : 1 / g, "upside-down", "You divided k by ω, which gives seconds per meter.", askCrest ? `${k0} / ${num(w0)} = ${num(1 / v)}` : `${num(2 * step)} / ${num(hi - lo)} = ${num(1 / g)}`),
            off(askCrest ? w0 : 2 * g, askCrest ? "stopped-early" : "lost-half", askCrest ? "That's ω. The speed is ω divided by k." : `From the first point to the last, k grows by ${num(2 * step)}, not by ${num(step)}.`, askCrest ? `ω = ${num(w0)}` : `${num(hi - lo)} / ${num(step)} = ${num(2 * g)}`),
          ],
          typed: { unit: "m/s", hint: askCrest ? "For a crest you need only one point. Draw a line from zero to it." : "How much does ω rise when k grows a little?" },
          solution: askCrest ? ["The crests of a steady wave move at ω / k.", `At k = ${k0} the curve gives ω = ${num(w0)}.`, `${num(w0)} / ${k0} = ${v} m/s. You'd need the other two points only for a lump.`] : ["A lump moves at the steepness of the curve, the rise in ω over the step in k.", `ω rises by ${num(hi, 5)} − ${num(lo, 5)} = ${num(hi - lo)} while k grows by ${num(2 * step)}.`, `${num(hi - lo)} / ${num(2 * step)} = ${num(g)} m/s.`],
          sense: ratio < 1 ? "Here the curve is flatter than the line from zero, so the lump is slower than its crests." : "Here the curve is steeper than the line from zero, so the lump is faster than its crests.",
          proof: () => (askCrest ? solve((x) => sin(w0 * 1e-3 - k0 * x), -0.2 / k0, 1.2 / k0) / 1e-3 : lumpSpeed(lo, k0 - step, hi, k0 + step)),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [what, rule, up, down, speeds] = r.pick([
          ["In water ripples shorter than a centimeter, surface tension does the work", "ω² goes as k³", 3, 2, [0.25, 0.3, 0.32, 0.36, 0.4, 0.5]], ["Waves bend a long thin steel bar up and down", "ω goes as k²", 2, 1, [100, 120, 150, 200, 250, 300, 400]], ["Waves bend a thin wooden ruler up and down", "ω goes as k²", 2, 1, [20, 30, 40, 50, 60]], ["Long waves travel across the deep sea", "ω² goes as k", 1, 2, [10, 12, 15, 18, 20, 24]], ["Waves travel through the tiny magnets inside a piece of iron", "ω goes as k²", 2, 1, [30, 40, 50, 80, 100]],
        ] as const);
        const v = r.pick(speeds), p = up / down, g = v * p, askCrest = r.chance(0.3);
        const given = askCrest ? g : v, ans = askCrest ? v : g;
        return {
          question: `${what}. For these waves ${rule}. ${askCrest ? `A lump of them moves at ${num(g)} m/s. How fast do its crests move?` : `Their crests move at ${num(v)} m/s. How fast does a lump of them move?`}`,
          right: { value: ans, why: `When k grows by one percent, ω grows by ${num(p)} percent. So the lump goes ${num(p)} times as fast as the crests${askCrest ? `: ${num(g)} / ${num(p)}` : `: ${num(p)} × ${num(v)}`} = ${num(ans)} m/s.` },
          wrong: [
            off(given, "ripples-for-lump", "The two would be equal only if ω were proportional to k, as it is for sound."),
            off(askCrest ? given * p : given / p, "wrong-side", `You used the factor the wrong way around. ω grows ${p > 1 ? "faster" : "more slowly"} than k, so the lump is the ${p > 1 ? "faster" : "slower"} one.`, `${num(given)} ${askCrest ? "×" : "/"} ${num(p)} = ${num(askCrest ? given * p : given / p)}`),
            off(askCrest ? given / up : given * up, down === 2 ? "grows-evenly" : "stopped-early", down === 2 ? "It's the square of ω that grows this way. ω itself grows by only half as many percent." : "The factor is right, but that isn't what the question asks for."),
            off(askCrest ? given / (p * p) : given * p * p, "grows-evenly", "You used the factor twice, but there's only one step between the crests and the lump.", `${num(given)} ${askCrest ? "/" : "×"} ${num(p)} ${askCrest ? "/" : "×"} ${num(p)} = ${num(askCrest ? given / (p * p) : given * p * p)}`),
          ],
          typed: { unit: "m/s", hint: "Make k one percent larger. By how many percent does ω grow? Compare that with one percent." },
          solution: [`Let k grow by one percent. ${down === 2 ? `Then ω² grows by ${up} percent, and ω by half of that, ${num(p)} percent` : `Then ω grows by ${up} percent, because k² is k times k`}.`, "If ω grew by one percent too, the slope would be ω / k, the speed of the crests.", `So here the slope is ${num(p)} times ω / k, and the lump is ${num(p)} times as fast as the crests.`, `${askCrest ? `${num(g)} / ${num(p)}` : `${num(p)} × ${num(v)}`} = ${num(ans)} m/s.`],
          sense: p > 1 ? "Here the lump overtakes its own crests. They appear at the front and die out at the back." : "The crests overtake the lump. They appear at the back and die out at the front.",
          proof: () => { const k = 3, a = v / k ** (p - 1), lump = slope((q) => a * q ** p, k); return askCrest ? (g / lump) * v : lump; },
        };
      }
      if (kind === 1) {
        // From crest to crest it is 2π v² / g in deep water. A group has several crests in it.
        const lump = r.pick([1, 1.5, 2, 2.5, 3, 4, 5, 6]), v = 2 * lump, gap = (TAU * v * v) / 9.8, L = r.pick([12, 15, 20, 25, 30, 40, 50, 60, 80, 100, 120, 150, 200, 250, 300, 400, 500, 600]), T = L / (v - lump), far = r.chance(0.4), what = lump > 3 ? "A group of waves on the open sea" : r.pick(["A group of waves on a deep lake", "A group of waves on the open sea", "The group of waves behind a boat"]);
        if (L < 3 * gap || L > 12 * gap) return null;
        return {
          question: `${what} is ${L} m long and moves at ${lump} m/s. Its crests move at ${v} m/s. A new crest appears at the back of the group. ${far ? "How many meters does it travel over the water before it dies out at the front?" : "How many seconds does it last before it dies out at the front?"}`,
          right: { value: far ? v * T : T, why: `The crest gains only ${v} − ${lump} = ${v - lump} m/s on the group, so it needs ${L} / ${v - lump} = ${num(T)} s${far ? `. In that time it goes ${v} × ${num(T, 4)} = ${num(v * T)} m` : ""}.` },
          wrong: far ? [
            off(L, "ripples-for-lump", "That's the length of the group. But the group keeps moving while the crest runs through it."),
            off(lump * T, "ripples-for-lump", "That's how far the group moves in that time. The crest is faster.", `${lump} × ${num(T)} = ${num(lump * T)} m`),
            off(T, "stopped-early", "That's the time in seconds. Now find how far the crest gets.", `${L} / ${v - lump} = ${num(T)}`),
            off((v * L) / (v + lump), "wrong-side", "You added the speeds. Both move the same way, so you need the difference.", `${L} / ${v + lump} = ${num(L / (v + lump))} s`, `${v} × ${num(L / (v + lump))} = ${num((v * L) / (v + lump))} m`),
          ] : [
            off(L / v, "ripples-for-lump", "That would be right if the group stood still, but it keeps moving while the crest crosses it.", `${L} / ${v} = ${num(L / v)} s`),
            off(L / (v + lump), "wrong-side", "You added the speeds. Both move the same way, so the crest gains only the difference.", `${L} / ${v + lump} = ${num(L / (v + lump))} s`),
            off(L * (v - lump), "upside-down", "You multiplied, but a faster crest should need less time.", `${L} × ${v - lump} = ${num(L * (v - lump))}`),
          ],
          typed: { unit: far ? "m" : "s", hint: "How much does the crest gain on the group every second?" },
          solution: [`Every second the crest goes ${v} m and the group ${lump} m, so the crest gains ${v - lump} m on it.`, `To get from the back to the front it has to gain the whole length, ${L} m.`, `That takes ${L} / ${v - lump} = ${num(T)} s.`, ...(far ? [`In that time it travels ${v} × ${num(T, 4)} = ${num(v * T)} m over the water.`] : [])],
          sense: `In the same time the group moves ${num(lump * T)} m, so the crest has gone exactly ${L} m farther.`,
          proof: () => { let crest = 0, front = L, t = 0; const dt = T / 4000; while (crest < front) { crest += v * dt; front += lump * dt; t += dt; } return far ? crest : t; },
        };
      }
      const s = r.pick([1, 2, 3, 4]), k = r.int(2, 6), b = r.pick([4, 6, 10, 12, 16, 20, 24, 30]), w = b + s * k * k, g = 2 * s * k;
      return {
        question: `Someone finds the rule ω = ${b} + ${s === 1 ? "" : `${s} `}k² for waves ${place}, in radians per second and radians per meter. How fast does a lump made of waves near k = ${k} move?`,
        right: { value: g, why: `The ${b} is the same for all the waves, so it doesn't change the slope. The slope of ${s === 1 ? "" : `${s} `}k² is ${2 * s} k, and at k = ${k} that's ${g} m/s.` },
        wrong: [
          off(w / k, "ripples-for-lump", "That's ω / k, the speed of the crests.", `ω = ${b} + ${s} × ${k * k} = ${w}`, `${w} / ${k} = ${num(w / k)} m/s`),
          off(b + g, "stopped-early", `The ${b} doesn't belong in the slope. It lifts the whole curve without making it steeper.`, `${b} + ${2 * s} × ${k} = ${b + g}`),
          off(s * k, "grows-evenly", `You divided ${s === 1 ? "" : `${s} `}k² by k. The slope of k² is 2 k, which is twice as much.`, `${s} × ${k} = ${s * k}`),
          off(g / w, "upside-down", "A slope is a change of ω over a change of k. You divided by ω itself on top of that.", `${g} / ${w} = ${num(g / w)}`),
        ],
        typed: { unit: "m/s", hint: "How much does ω grow when k grows by a little bit? Does the fixed number make any difference?" },
        solution: ["A lump moves at the slope of ω against k.", `The ${b} is the same at every k, so it adds nothing to the slope.`, `When k grows by a small bit, k² grows by 2 k times that bit. So the slope is ${2 * s} k.`, `At k = ${k} that's ${2 * s} × ${k} = ${g} m/s.`],
        sense: `You can test it. At k = ${k}.1 the rule gives ${num(b + s * (k + 0.1) ** 2, 5)}, which is ${num(s * ((k + 0.1) ** 2 - k * k))} more than ${w}. Divided by 0.1, that's close to ${g}.`,
        proof: () => { const rule = (q: number) => b + s * q * q; return lumpSpeed(rule(k - 0.05), k - 0.05, rule(k + 0.05), k + 0.05); },
      };
    },
  },
  {
    id: "news", name: "No signal beats light",
    spot: "Crests, spots or patterns move faster than light, or a signal goes through a material. You have to find what can carry a message, when the first trace arrives, or when the main part does.",
    teach: [
      "Put a thousand people in a row, one every kilometer, each with a lamp and a good watch. They agree ahead of time that the first will light up at noon, the next a millionth of a second later, and so on. At noon a flash runs down the row at a million kilometers per second, more than three times as fast as light. But did anything actually travel? No, everybody just stuck to the plan. Even if the first person oversleeps, the flash runs just the same.",
      "The crests of a steady wave are like that flash. Every place already goes up and down in its own steady rhythm, and a crest only shows you whose turn it is.",
      "If the first person wants to tell the last one something new, a messenger has to go, and the fastest messenger is light. It's the same in a material. The lamp's own field moves at c, and so does the field of every electron it shakes. So nothing can get there before distance / c.",
      "But that first trace is faint. The full strength comes with the lump, once the electrons have settled into a steady rhythm. With n = 1 − a/ω² the lump moves at c / (1 + a/ω²), so it's always a little late.",
    ],
    see: {
      demo: { plot: "guide" },
      guess: "This graph is about radio waves in a hollow metal pipe. Their crests move faster than light too, and here you see both speeds at once. The pipe is 3 cm wide. Look at 10 GHz, where the crests move at about 1.15 times the speed of light, and guess how fast the signal goes there. Then go down toward 5 GHz, where the crests get faster and faster. What will the signal do?",
      saw: "At 10 GHz the signal moves at about 0.87 times the speed of light. Close to 5 GHz the crests race off the scale and the signal almost stands still. The faster the crests, the slower the signal, and it never gets above 1 at any frequency. In a gas of free electrons the two speeds behave the same way.",
    },
    plan: [
      "Ask what you need: a crest, the first trace, or the main part.",
      "For the first trace, divide the distance by c, whatever the material is. Light takes a billionth of a second for 0.3 m.",
      "For the main part, divide the distance by the speed of the lump.",
      "With n = 1 − a/ω², read off a/ω². The lump moves at c / (1 + a/ω²).",
      "A crest carries no message, so never use c / n for one.",
    ],
    say: {
      ask: "In a gas of free electrons, the crests of a radio wave move faster than light. Why can't you use them to send a message?",
      points: ["A steady wave is always the same, so its crests tell you nothing new", "To say something, you have to change the wave", "The change goes with the lump, and that's slower than light", "Even the first trace of the change moves at c, because every field in the sum does"],
      model: "A steady wave has been there all along, and its crests come just when everybody expects them. To say something I have to change it, by switching it on or making it stronger. That change is a lump, and lumps move slower than light there. Even the very first trace of it only comes at the speed of light, because every single field that adds up to the wave moves at that speed.",
    },
    step: "Going deeper: a race into the glass",
    before: { lesson: "refractive-index", what: "how the lamp's field and the fields of the shaken electrons add up to one wave with a new speed" },
    make: (r, level): Made | null => {
      /** The first field to arrive over all electrons, deep ones and ones off to the side: from the lamp to the electron, and from there to the receiver. 0.3 m in a billionth of a second, or 0.3 km in a millionth. */
      const race = (z: number) => { let best = Infinity; for (let i = -10; i <= 30; i++) for (let j = 0; j <= 10; j++) { const y = (i * z) / 20, side = (j * z) / 10; best = Math.min(best, (hypot(y, side) + hypot(z - y, side)) / 0.3); } return best; };
      /** Speed of a lump as a share of c, from the steepness of the curve, for n = 1 − a/ω² with this share a/ω². */
      const lumpShare = (share: number) => 1 / slope((w) => w * (1 - share / (w * w)), 1);
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [what, wave, n, sizes, unit, time] = r.pick([
            ["a tube with a gas of free electrons", "a radio wave", r.pick([0.85, 0.88, 0.9]), [1.5, 3, 4.5, 6, 9, 12], "m", "billionths"], ["a layer high in the air where sunlight has knocked electrons loose", "a radio wave", r.pick([0.85, 0.88, 0.9]), [15, 30, 45, 60, 90, 120], "km", "millionths"],
            ["a long glass rod", "light", 1.5, [0.6, 0.9, 1.2, 1.5, 3], "m", "billionths"], ["an aquarium full of water", "light", 1.33, [0.6, 0.9, 1.2, 1.5, 2.4], "m", "billionths"], ["the clear water of a lake", "light", 1.33, [3, 6, 12, 15, 30], "m", "billionths"], ["a glass fiber", "light", 1.47, [3, 6, 15, 30, 60, 90], "km", "millionths"],
          ] as const);
          const d = r.pick(sizes), t = d / 0.3, crest = t * n;
          return {
            question: `You switch on ${wave} at one end of ${what}. The index of refraction there is ${n}, and it's ${num(d)} ${unit} to the other end. How many ${time} of a second does it take, at the earliest, before someone there can notice anything? Light in empty space goes 0.3 ${unit} in one ${time.slice(0, -1)} of a second.`,
            right: { value: t, why: `Every field in the sum moves at c, so the first trace takes ${num(d)} / 0.3 = ${num(t)}. The index makes no difference to it.` },
            wrong: [
              off(crest, n < 1 ? "crest-is-news" : "first-and-main", n < 1 ? "That's the time for a crest of a steady wave. But when you've just switched on, there's no steady wave yet." : "That's how long the crests of the steady wave take. Before the electrons settle down, a faint first trace gets through at the full speed of light.", `${num(d)} × ${n} / 0.3 = ${num(crest)}`),
              n < 1 ? off(t * (2 - n), "first-and-main", "That's when the main part arrives. A faint trace comes before it.", `${num(d)} × ${num(2 - n)} / 0.3 = ${num(t * (2 - n))}`) : off(t / n, "upside-down", "You divided by the index, and that makes your light faster than in empty space. Nothing gets there before distance / c.", `${num(d)} / (0.3 × ${n}) = ${num(t / n)}`),
              off(d * 0.3, "upside-down", "You multiplied, but a time is distance divided by speed.", `${num(d)} × 0.3 = ${num(d * 0.3)}`),
            ],
            typed: { unit: `${time} of a second`, hint: "Which of all the fields gets through fastest? And how fast does it move?" },
            solution: ["The wave in the material is the field of the source plus the fields of the electrons it shakes. Each of them moves at c.", "An electron deeper inside doesn't help, because it has to wait for its push.", `So the first trace comes after ${num(d)} / 0.3 = ${num(t)} ${time} of a second.`],
            sense: "That's the same time as through empty space. The material only changes what comes after.",
            proof: () => race(d),
          };
        }
        if (kind === 1) {
          const [who, d, quick] = r.pick([["A laser spot sweeps across the Moon", 3000, 5], ["A laser spot sweeps across the Moon", 2700, 4], ["A laser spot sweeps across the Moon", 1800, 3], ["A laser spot sweeps across the Moon", 3300, 5], ["Signal lamps along a railroad line light up one after another, each at a time fixed in advance", 600, 1], ["Signal lamps along a railroad line light up one after another, each at a time fixed in advance", 900, 2], ["Lamps along a coast flash one after another, each at a time fixed in advance", 1200, 2.5]] as const), k = who.includes("Moon") ? 1 : r.pick([1, 1.5, 2]), D = d * k, T = quick * k, t = D / 300;
          const where = who.startsWith("Lamps") || who.startsWith("Signal") ? "at the last lamp" : "at the other end";
          return {
            question: `${who}. The light covers ${num(D)} km in ${num(T)} thousandths of a second, which is faster than light. Someone at the place where it starts sees something odd and wants to warn a friend ${where}. How many thousandths of a second does the warning take at least? Light goes 300 km in one of them.`,
            right: { value: t, why: `The warning is a message, and no message is faster than light: ${num(D)} / 300 = ${num(t)} thousandths of a second.` },
            wrong: [
              off(T, "crest-is-news", "The spot or flash does get there in that time. But it doesn't bring anything from where it started. The light you see at the end was never at the start."),
              off(T + t, "crest-is-news", "You had the warning wait until the moving light arrived. But it doesn't need that light, so it can leave right away.", `${num(T)} + ${num(t)} = ${num(T + t)}`),
              off(2 * t, "lost-half", "That would be there and back, but the warning only has to go one way.", `2 × ${num(D)} / 300 = ${num(2 * t)}`),
            ],
            typed: { unit: "thousandths of a second", hint: "Does the moving light bring anything from the first place to the last one?" },
            solution: ["The moving light is a series of separate events. Each one would happen whether or not the one before it did.", "So it can't carry the warning. The warning has to travel by itself, at the speed of light at most.", `${num(D)} km / 300 km = ${num(t)} thousandths of a second.`],
            sense: `The light moves at ${num((D / T) * 1000)} km/s. That breaks no law, because nothing travels along with it.`,
            proof: () => race(D / 1000),
          };
        }
        const [thing, right, why, wrong] = r.pick([
          ["a radio wave that has been the same for hours and stays the same", "Nothing in it can", "Everyone along the way already knows how it goes on. Without a change there's nothing new to learn.", [["Each crest, because it arrives at a certain time", "crest-is-news", "The receiver knew ahead of time when it would come, so it tells them nothing new."], ["Its frequency, because it can be measured", "exact-and-placed", "The frequency has been known for a long time and never changes. A message has to be something you didn't know."]]],
          ["a radio wave that is made stronger for one second", "The swell, which moves with the lump", "The swell is a change, and only a change can tell you something. It moves at the speed of the lump.", [["The crests, because they are the fastest", "crest-is-news", "The crests run through the swell, but they don't bring it along."], ["The steady wave before the swell", "exact-and-placed", "Nothing changes there. Until the swell comes, the receiver learns nothing."]]],
          ["a radio wave that is switched on at noon", "Its beginning, which is never faster than light", "Before it there's nothing and after it there's something, so that's a change. And every field in it moves at c.", [["The first crest, which is faster than light", "crest-is-news", "The fast crests exist only once the wave has become steady. The beginning isn't faster than light."], ["Only the main part, not the beginning", "first-and-main", "The beginning is faint, but a good receiver notices it. And even that comes no faster than light."]]],
        ] as const);
        const where = r.pick(["a layer of free electrons high in the air", "a tube with a gas of free electrons", "a cloud of free electrons in space"]), n = r.pick([0.85, 0.88, 0.9, 0.95]);
        return {
          question: `In ${where} the index of refraction is ${n}, so crests move faster than light. Now ${thing} goes through it. What part of this wave can tell someone on the other side anything new?`,
          right: yes(right, why), wrong: wrong.map(([text, mistake, reason]) => not(text, mistake, reason)),
          solution: ["A message is something the other side didn't know before. So look for what changes.", why],
          sense: `The crests move at ${num(1 / n)} times the speed of light. Any change in the wave is slower than that.`,
          proof: () => { const before = thing.includes("stronger") ? 1 : thing.includes("switched on") ? 0 : 1, after = thing.includes("stronger") ? 2 : 1; return before === after ? "Nothing in it can" : before === 0 ? "Its beginning, which is never faster than light" : "The swell, which moves with the lump"; },
        };
      }
      const small = r.chance(0.5), unit = small ? "m" : "km", time = small ? "billionths" : "millionths", gas = small ? "a tube with a gas of free electrons" : "a layer of free electrons high in the air";
      if (level === 2) {
        const kind = r.int(0, 2), share = r.pick([0.08, 0.1, 0.12, 0.15]), n = round(1 - share, 3), d = r.pick(small ? [3, 6, 9, 12, 15, 18, 24, 30] : [30, 45, 60, 90, 120, 150, 180]), front = d / 0.3, main = front * (1 + share);
        if (kind === 0) return {
          question: `A radio signal goes ${d} ${unit} through ${gas}, where n = 1 − a/ω² = ${n}. How many ${time} of a second does it take until the main part of the signal arrives? Light in empty space goes 0.3 ${unit} in one ${time.slice(0, -1)} of a second.`,
          right: { value: main, why: `a/ω² is ${share}, so the lump moves at c / ${num(1 + share)}. It takes ${num(front)} × ${num(1 + share)} = ${num(main)}.` },
          wrong: [
            off(front * n, "ripples-for-lump", `That's the time for a crest at c / ${n}. The main part goes with the lump.`, `${num(front)} × ${n} = ${num(front * n)}`),
            off(front, "first-and-main", "That's the very first trace, at the speed of light. The main part comes later.", `${d} / 0.3 = ${num(front)}`),
            off(front * (1 + 2 * share), "grows-evenly", `You counted the ${share} twice. The lump moves at c / (1 + a/ω²).`, `${num(front)} × ${num(1 + 2 * share)} = ${num(front * (1 + 2 * share))}`),
          ],
          typed: { unit: `${time} of a second`, hint: "Read off a/ω² from n. The lump moves at c / (1 + a/ω²)." },
          solution: [`Since n = 1 − a/ω² = ${n}, a/ω² is ${share}.`, `The slope of ω against k gives the speed of the lump, c / (1 + a/ω²) = c / ${num(1 + share)}.`, `At c the trip takes ${d} / 0.3 = ${num(front)}. The lump takes ${num(1 + share)} times as long: ${num(main)} ${time} of a second.`],
          sense: `The crests of a steady wave take only ${num(front * n)}. The signal comes last, even after light itself.`,
          proof: () => d / (0.3 * lumpShare(share)),
        };
        if (kind === 1) return {
          question: `A radio signal goes ${d} ${unit} through ${gas}, where n = 1 − a/ω² = ${n}. How many ${time} of a second after the very first trace does the main part arrive? Light in empty space goes 0.3 ${unit} in one ${time.slice(0, -1)} of a second.`,
          right: { value: front * share, why: `The first trace takes ${num(front)}, and the main part takes ${num(1 + share)} times as long. The difference is ${share} × ${num(front)} = ${num(front * share)}.` },
          wrong: [
            off(main, "stopped-early", "That's when the main part arrives. The question asks how much later that is than the first trace.", `${num(front)} × ${num(1 + share)} = ${num(main)}`),
            off(2 * front * share, "ripples-for-lump", `You compared the lump with a crest at c / ${n}. The first trace moves at c.`, `${num(main)} − ${num(front * n)} = ${num(2 * front * share)}`),
            off(front, "first-and-main", "That's the first trace itself. The main part is still to come.", `${d} / 0.3 = ${num(front)}`),
          ],
          typed: { unit: `${time} of a second`, hint: "Work out both times. The first trace moves at c, and the main part at c / (1 + a/ω²)." },
          solution: [`The first trace takes ${d} / 0.3 = ${num(front)} ${time} of a second.`, `a/ω² = 1 − ${n} = ${share}, so the lump moves at c / ${num(1 + share)} and takes ${num(front)} × ${num(1 + share)} = ${num(main)}.`, `The difference is ${num(main)} − ${num(front)} = ${num(front * share)}.`],
          sense: `The delay is the fraction a/ω² of the time that light takes. Without the electrons there would be none.`,
          proof: () => d / (0.3 * lumpShare(share)) - race(d),
        };
        const [stuff, index, group] = r.pick([["glass", 1.5, 0.65], ["water", 1.33, 0.74], ["heavy flint glass", 1.7, 0.56], ["clear ice", 1.31, 0.75], ["diamond", 2.42, 0.4]] as const), D = stuff === "diamond" ? r.pick([0.003, 0.006, 0.009, 0.012]) : r.pick([0.3, 0.6, 0.9, 1.2, 1.5, 3]), t1 = D / 0.3, t2 = t1 / group, t3 = t1 * index, u = stuff === "diamond" ? 100 : 1, per = stuff === "diamond" ? "hundredths of a billionth" : "billionths";
        const say = (a: string, b: string) => `A first trace after ${a}, the main part after ${b}`;
        return {
          question: `You switch on a lamp in front of ${num(D * (stuff === "diamond" ? 100 : 1))} ${stuff === "diamond" ? "cm" : "m"} of ${stuff}. In there its crests move at c / ${index}, and a lump of its light at ${group} c. What does a very sensitive detector on the other side notice? Times are in ${per} of a second.`,
          right: yes(say(num(t1 * u), num(t2 * u)), `The first trace moves at c and takes ${num(t1 * u)}. The main part goes with the lump and takes ${num(t2 * u)}.`),
          wrong: [
            not(say(num(t2 * u), num(t2 * u)), "first-and-main", "Then nothing at all would come before the lump. But the lamp's own field and the fields of the electrons move at c."),
            not(say(num(t3 * u), num(t2 * u)), "crest-is-news", "Crests belong to the finished steady wave. The first trace doesn't go with them, it moves at c."),
            not(say(num(t1 * u), num(t3 * u)), "ripples-for-lump", "The first trace is right, but the main part goes with the lump, not with the crests."),
          ],
          solution: [`Every field in the ${stuff} moves at c, so the first trace takes ${num(D)} / 0.3 = ${num(t1)} billionths of a second.`, `The main part is a lump at ${group} c. It takes ${num(t1)} / ${group} = ${num(t2)}.`, ...(u > 1 ? [`In ${per} that's ${num(t1 * u)} and ${num(t2 * u)}.`] : ["A crest's time is in between, but the crests don't tell you anything by themselves."])],
          sense: "The first trace is very faint, so an ordinary detector notices only the main part.",
          proof: () => say(num(round(race(D) * u, 9)), num(round((race(D) / group) * u, 9))),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const m = r.pick([1.5, 2, 2.5, 3, 4]), f1 = r.pick([100, 150, 200, 300, 400]), f2 = f1 * m, late1 = r.pick([0.36, 0.72, 0.9, 1.44, 1.8, 2.25, 3.6, 4.5, 7.2]), late2 = late1 / (m * m), both = r.chance(0.5), gap = late1 - late2;
        if (both) return {
          question: `A dead star sends out short radio flashes, and free electrons between the stars delay them on the way. A flash at ${num(f1)} million vibrations a second arrives ${many(gap, "second")} later than the same flash at ${num(f2)} million. How far a flash falls behind light goes as 1/ω². How many seconds behind light is the one at ${num(f2)} million?`,
          right: { value: late2, why: `The lower frequency has ${num(m)}² = ${num(m * m)} times the delay of the higher one. The difference is ${num(m * m - 1)} times the smaller delay: ${num(gap)} / ${num(m * m - 1)} = ${num(late2)} s.` },
          wrong: [
            off(gap / (m * m), "stopped-early", `${num(gap)} s is the difference between the two delays, not the delay of the slower flash.`, `${num(gap)} / ${num(m * m)} = ${num(gap / (m * m))} s`),
            off(gap / (m - 1), "grows-evenly", "You let the delay go as 1/ω. It goes as 1/ω², so you have to square the factor.", `${num(gap)} / (${num(m)} − 1) = ${num(gap / (m - 1))} s`),
            off(late1, "wrong-side", "That's the delay at the lower frequency. The higher one is delayed less.", `${num(gap)} × ${num(m * m)} / ${num(m * m - 1)} = ${num(late1)} s`),
          ],
          typed: { unit: "s", hint: "Call the smaller delay D. How many times D is the larger one? And what's the difference?" },
          solution: [`${num(f2)} is ${num(m)} times ${num(f1)}. The delay goes as 1/ω², so the lower frequency has ${num(m)}² = ${num(m * m)} times the delay D of the higher one.`, `The difference is ${num(m * m)} D − D = ${num(m * m - 1)} D, and that's ${num(gap)} s.`, `D = ${num(gap)} / ${num(m * m - 1)} = ${num(late2)} s.`],
          sense: "Astronomers use this delay to estimate how far away the star is.",
          proof: () => solve((D) => D * m * m - D - gap, 0, 10),
        };
        return {
          question: `A dead star sends out short radio flashes. On the way they go through thin clouds of free electrons, where n = 1 − a/ω². At ${num(f1)} million vibrations a second, a flash comes ${many(late1, "second")} later than light would in empty space. How many seconds late is it at ${num(f2)} million?`,
          right: { value: late2, why: `The lump takes (1 + a/ω²) times as long as light, so the delay goes as 1/ω². At ${num(m)} times the frequency it's ${num(late1)} / ${num(m * m)} = ${num(late2)} s.` },
          wrong: [
            off(late1 / m, "grows-evenly", "You let the delay go as 1/ω. But the rule has ω squared.", `${num(late1)} / ${num(m)} = ${num(late1 / m)} s`),
            off(late1 * m * m, "upside-down", "It goes the other way. The faster the wave vibrates, the less the electrons can follow it, and the smaller the delay.", `${num(late1)} × ${num(m * m)} = ${num(late1 * m * m)} s`),
          ],
          typed: { unit: "s", hint: "The lump moves at c / (1 + a/ω²). How much longer than light does it take, and how does that change with ω?" },
          solution: ["The lump moves at c / (1 + a/ω²). So it takes (1 + a/ω²) times as long as light, and the delay is the fraction a/ω² of light's time.", `The frequency is now ${num(f2)} / ${num(f1)} = ${num(m)} times as high, so ω² is ${num(m * m)} times as large.`, `The delay is ${num(late1)} / ${num(m * m)} = ${num(late2)} s.`],
          sense: "Radio telescopes really see this. Each flash arrives first at the high frequencies and last at the low ones.",
          proof: () => { const share = 1e-6, delay = (w: number) => 1 / (1 / slope((q) => q * (1 - (share * 1) / (q * q)), w)) - 1; return (late1 * delay(m)) / delay(1); },
        };
      }
      if (kind === 1) {
        const share = r.pick([0.06, 0.08, 0.1, 0.12, 0.15]), n = 1 - share, crest = 300000 / n, lump = 300000 / (1 + share), m = r.pick([1, 1, 2]), what = r.pick(["a radio wave in a gas of free electrons", "a radio wave in a layer of free electrons high in the air", "a wave in a cloud of free electrons in space"]);
        const later = share / (m * m), ans = 300000 / (1 + later);
        if (m === 1) return {
          question: `The crests of ${what} move at ${num(round(crest, 4))} km/s, while light in empty space goes at 300,000. The index has the form n = 1 − a/ω². How fast does the main part of a signal move there, in km/s?`,
          right: { value: lump, why: `n = 300,000 / ${num(round(crest, 4))} = ${num(n)}, so a/ω² = ${num(share)}. The lump moves at 300,000 / ${num(1 + share)} = ${num(lump)} km/s.` },
          wrong: [
            off(crest, "crest-is-news", "That's the speed of the crests. A signal is a change in the wave, and it goes with the lump."),
            off(300000, "first-and-main", "Only the faint first trace moves at the speed of light. The main part of the signal comes later."),
            off(300000 * (1 - 2 * share), "grows-evenly", "You subtracted a/ω² twice. The lump moves at c / (1 + a/ω²).", `300,000 × (1 − ${num(2 * share)}) = ${num(300000 * (1 - 2 * share))}`),
          ],
          typed: { unit: "km/s", hint: "The crests give you n, and n gives you a/ω². Then the lump moves at c / (1 + a/ω²)." },
          solution: [`The crests move at c / n, so n = 300,000 / ${num(round(crest, 4))} = ${num(n)}.`, `Then a/ω² = 1 − ${num(n)} = ${num(share)}.`, `The slope of ω against k is c / (1 + a/ω²) = 300,000 / ${num(1 + share)} = ${num(lump)} km/s.`],
          sense: "The faster the crests, the slower the signal. The two are always on opposite sides of the speed of light.",
          proof: () => 300000 * lumpShare(1 - 300000 / round(crest, 6)),
        };
        return {
          question: `For ${what} the index is n = 1 − a/ω² = ${num(n)}. Now you double the frequency. By how many percent is the main part of a signal then slower than light?`,
          right: { value: 100 * (1 - 1 / (1 + later)), why: `a/ω² falls to a quarter, ${num(later)}. So the lump moves at c / ${num(1 + later)}, which is ${num(100 * (1 - 1 / (1 + later)))} percent less than c.` },
          wrong: [
            off(100 * (1 - 1 / (1 + share)), "stopped-early", "That's the answer from before the frequency was doubled.", `1 / ${num(1 + share)} = ${num(1 / (1 + share))}`),
            off(100 * (1 - 1 / (1 + share / 2)), "grows-evenly", "You halved a/ω². But the rule has ω squared, so twice the frequency leaves a quarter.", `${num(share)} / 2 = ${num(share / 2)}`),
            off(100 * (1 - 1 / (1 + share * 4)), "upside-down", "You made the effect four times as large. But a faster vibration gives the electrons less time to follow, so it gets smaller.", `${num(share)} × 4 = ${num(share * 4)}`),
          ],
          typed: { unit: "percent", hint: "What happens to a/ω² when ω doubles? Then use c / (1 + a/ω²)." },
          solution: [`At first a/ω² = 1 − ${num(n)} = ${num(share)}.`, `With twice the ω it's ${num(share)} / 4 = ${num(later)}.`, `The lump moves at c / ${num(1 + later)} = ${num(ans / 300000)} c, so it's ${num(100 * (1 - 1 / (1 + later)))} percent slower than light.`],
          sense: "For very fast waves, such as X-rays, the electrons hardly matter, and both speeds get close to c.",
          proof: () => 100 * (1 - 1 / slope((w) => w * (1 - share / (w * w)), 2)),
        };
      }
      const share = r.pick([0.08, 0.1, 0.12, 0.15]), late = r.pick([1.5, 1.8, 2, 2.4, 3, 4, 5, 6]), first = late / share, d = first * 0.3;
      return {
        question: `You send a sudden signal through ${gas}, where n = 1 − a/ω² = ${num(1 - share)}. A sensitive receiver on the other side notices a first trace, and ${num(late)} ${time} of a second later the main part. How far did the signal go through the gas, in ${unit === "m" ? "meters" : "kilometers"}? Light in empty space goes 0.3 ${unit} in one ${time.slice(0, -1)} of a second.`,
        right: { value: d, why: `The delay is a fraction a/ω² = ${share} of the time light takes. So light takes ${num(late)} / ${share} = ${num(first)}, and that makes ${num(d)} ${unit}.` },
        wrong: [
          off(late * 0.3, "first-and-main", "That's how far light gets during the delay. But the first trace and the main part both had to cross the whole gas.", `${num(late)} × 0.3 = ${num(late * 0.3)}`),
          off(d / 2, "ripples-for-lump", `You compared the lump with a crest at c / ${num(1 - share)}. The first trace moves at c.`, `${num(late)} / ${num(2 * share)} × 0.3 = ${num(d / 2)}`),
          off(first, "stopped-early", `That's the time light takes, in ${time} of a second. Now turn it into a distance.`, `${num(late)} / ${share} = ${num(first)}`),
        ],
        typed: { unit, hint: "How much longer than light does the lump take? What fraction of light's time is that?" },
        solution: [`The first trace moves at c, and the lump at c / (1 + a/ω²) with a/ω² = ${share}.`, `So the extra time is ${share} of the time light takes, and you know that it's ${num(late)}.`, `Light takes ${num(late)} / ${share} = ${num(first)} ${time} of a second.`, `In that time it goes ${num(first)} × 0.3 = ${num(d)} ${unit}.`],
        sense: `The first trace arrives after ${num(first)}, and the main part after ${num(first + late)}.`,
        proof: () => solve((z) => z / (0.3 * lumpShare(share)) - race(z) - late, d / 10, d * 10),
      };
    },
  },
  {
    id: "particle-wave", name: "A particle is a lump of ripples",
    spot: "This is about a particle's wave. You're given the speed of its ripples, the speed of the particle, or its energy and momentum, and you have to find another one of these.",
    teach: [
      "Start with a particle at rest. It has the energy of its mass, so its wave vibrates, and very fast. But it has no momentum, so k is zero, and the wave is the same from place to place. It goes up and down everywhere at once, like a crowd that stands up and sits down to the beat of one clock.",
      "Now let the particle creep along. Then k is tiny, so a place a mile away is only a little behind. A crest gets from here to there in almost no time, which means its speed is enormous. The faster the particle goes, the larger k gets and the slower the crests move. They come down toward c but never get below it.",
      "The rule is short: ripples × particle = c². A particle at c/2 has ripples at 2 c, and one at c/3 has them at 3 c.",
      "The particle itself is the lump, and the lump goes with the slope. Take c = 1, a mass of 4 and a momentum of 3. Then E = √(16 + 9) = 5. The crests move at 5 / 3. The slope is 3 / 5 = 0.6, and that's the speed of the particle. Multiply the two and you get 1.",
    ],
    see: {
      demo: { plot: "ripplespeed" },
      guess: "With mass 1 and momentum 1, the ripples go at 1.41 and the lump at 0.71 times the speed of light. Guess what happens to each when you bring the momentum down to 0.2, so that the particle almost stands still.",
      saw: "The lump slows down to 0.20, but the ripples race at 5.10. Multiply the two and you get 1 again. With mass 0, both are 1.00 at every momentum. Only then do the ripples and the lump go together, at the speed of light.",
    },
    plan: [
      "Ask which speed you know and which you need, the ripples or the particle, which is the lump.",
      "Use ripples × particle = c². If you measure speeds in units of c, one is 1 over the other.",
      "If you know energy and momentum, the ripples go at E / p and the particle at p c² / E.",
      "Check that the particle comes out slower than light and the ripples faster.",
    ],
    say: {
      ask: "\"The wave of an electron moves faster than light. So the electron does too, or it would lose its wave.\" What's wrong with that?",
      points: ["It's true that the crests move faster than light", "The electron is where the lump is, not at a crest", "The lump moves at the slope of energy against momentum", "That slope is exactly the speed of the electron, less than c"],
      model: "Only the crests move faster than light. The electron is where the wave is strong, and that's the lump. The lump moves at the slope of energy against momentum, which comes out as exactly the speed of the electron, always less than c. The crests run through the lump from back to front, and new ones appear behind them. So the electron never loses its wave.",
    },
    step: "The slope saves it",
    before: { lesson: "relativistic-energy", what: "how energy, momentum and mass are connected: E² = p² c² + m² c⁴" },
    make: (r, level): Made | null => {
      /** The rule for a particle with c = 1 and the speed of its lump, as the steepness at this momentum. */
      const rule = (m: number) => (p: number) => hypot(p, m), particle = r.pick(["electron", "proton", "neutron", "muon"]);
      if (level === 1) {
        const kind = r.int(0, 3);
        if (kind <= 1) {
          const v = r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.625, 0.7, 0.75, 0.8]), u = 1 / v, toRipple = kind === 0;
          return toRipple ? {
            question: `${capital(an(particle))} flies at ${v} times the speed of light. How fast do the ripples of its wave move, in units of the speed of light?`,
            right: { value: u, why: `Ripples × particle = c², so the ripples move at 1 / ${v} = ${num(u)} times c.` },
            wrong: [off(v, "ripples-with-particle", "That's the lump. The ripples don't stay with the particle, they run through the lump."), off(1, "ripples-with-particle", "The ripples move at exactly c only for light, which has no mass."), off(1 + v, "ripples-with-particle", "You added the two speeds, but it's their product that's fixed.", `1 + ${v} = ${num(1 + v)}`)],
            typed: { unit: "× light speed", hint: "Multiply the two speeds and you get c²." },
            solution: ["The ripples move at ω / k = E / p. With E = M c² and p = M v, that's c² / v.", `So in units of c they move at 1 / ${v} = ${num(u)}.`],
            sense: "If a particle has mass, its ripples are always faster than light. The slower the particle, the faster they are.",
            proof: () => { const m = 1, p = solve((q) => slope(rule(m), q) - v, 0, 50); return rule(m)(p) / p; },
          } : {
            question: `The ripples of ${an(particle)}'s wave move at ${num(u)} times the speed of light. How fast does the ${particle} itself go, in units of the speed of light?`,
            right: { value: 1 / round(u, 5), why: `Ripples × particle = c², so the particle goes at 1 / ${num(u)} = ${num(1 / u)} times c.` },
            wrong: [off(u, "ripples-with-particle", "Nothing with mass goes faster than light. The particle is the lump, and the ripples run through it."), off(u - 1, "ripples-with-particle", "You subtracted, but it's the product of the two speeds that's fixed.", `${num(u)} − 1 = ${num(round(u, 3) - 1)}`), off(1, "ripples-with-particle", "Only light goes at c. A particle with mass is slower.")],
            typed: { unit: "× light speed", hint: "Multiply the two speeds and you get c²." },
            solution: ["The ripples move at c² / v, where v is the speed of the particle.", `Solve that for v: v = c² / ripples = c / ${num(u)} = ${num(1 / u)} c.`],
            sense: "It comes out slower than light, as it has to for something with mass.",
            proof: () => { const p = solve((q) => u - rule(1)(q) / q, 0.01, 50); return slope(rule(1), p); },
          };
        }
        if (kind === 2) {
          const [who, v] = r.pick([["A person walks", 1.5], ["A snail creeps", 0.001], ["A cyclist rides", 6], ["A car drives", 30], ["An airplane flies", 250], ["The space station flies around the Earth", 7700], ["A bullet flies", 750], ["The Earth goes around the Sun", 30000]] as const), u = 9e16 / v;
          return {
            question: `${who} at ${num(v)} m/s. Roughly how fast do the ripples of the matching quantum wave move? (c² = 9 × 10¹⁶ in meters and seconds)`,
            right: yes(`${num(u)} m/s`, `c² / v = 9 × 10¹⁶ / ${num(v)} = ${num(u)} m/s.`),
            wrong: [
              not(`${num(v)} m/s, the same speed`, "ripples-with-particle", "That's the lump, which goes along with the thing itself. The ripples have their own speed, c² / v."),
              not("3 × 10⁸ m/s, the speed of light", "ripples-with-particle", "Only things without mass have waves that move at c."),
              not(`${num(v / 9e16)} m/s`, "upside-down", "You divided v by c². But the slower something moves, the faster its ripples, so you have to divide by v.", `${num(v)} / (9 × 10¹⁶) = ${num(v / 9e16)}`),
            ],
            solution: ["The ripples move at ω / k = E / p = c² / v.", `9 × 10¹⁶ / ${num(v)} = ${num(u)} m/s.`],
            sense: `That's ${num(u / 3e8, 2)} times the speed of light. Nobody can ever see it, and it carries no signal.`,
            proof: () => { const M = 80, dt = 1e-3; return `${num((M * 9e16 * dt) / (M * v * dt))} m/s`; },
          };
        }
        const v = r.pick([60000, 75000, 100000, 120000, 150000, 180000, 200000, 240000]), u = 9e10 / v;
        return {
          question: `${capital(an(particle))} leaves an accelerator at ${num(v)} km/s. Light goes at 300,000 km/s. How fast do the ripples of its wave move, in km/s?`,
          right: { value: u, why: `c² / v = 300,000 × 300,000 / ${num(v)} = ${num(u)} km/s.` },
          wrong: [off(v, "ripples-with-particle", "That's the speed of the lump. The ripples are faster than light."), off(600000 - v, "ripples-with-particle", "You went as far above c as the particle is below it. But it's the product of the two that's fixed, not their sum.", `300,000 + ${num(300000 - v)} = ${num(600000 - v)}`), off(300000, "ripples-with-particle", "Ripples move at c only if there's no mass."), off((v * v) / 300000, "upside-down", "It's c that gets squared, and then you divide by v.", `${num(v)}² / 300,000 = ${num((v * v) / 300000)}`)],
          typed: { unit: "km/s", hint: `How many times slower than light is the ${particle}? The ripples are faster by the same factor.` },
          solution: [`The ${particle} goes at ${num(v)} / 300,000 = ${num(v / 300000)} of the speed of light.`, `Its ripples move at c² / v, which is 1 / ${num(v / 300000)} = ${num(300000 / v)} times the speed of light.`, `${num(300000 / v)} × 300,000 = ${num(u)} km/s.`],
          sense: "The two speeds are on opposite sides of c, and their product is c².",
          proof: () => { const p = solve((q) => slope(rule(1), q) - v / 3e5, 0, 50); return (3e5 * rule(1)(p)) / p; },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2), [m, p, E] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [20, 21, 29], [21, 20, 29]] as const), k = r.pick([1, 2, 3, 0.1, 0.5]);
        if (kind === 0) {
          const unit = r.pick(["GeV", "MeV"]), wantLump = r.chance(0.65);
          return {
            question: `A particle has rest energy m c² = ${num(m * k)} ${unit} and momentum p c = ${num(p * k)} ${unit}. ${wantLump ? "How fast does it go" : "How fast do the ripples of its wave move"}, in units of the speed of light?`,
            right: { value: wantLump ? p / E : E / p, why: `E = √(${num(p * k)}² + ${num(m * k)}²) = ${num(E * k)} ${unit}. ${wantLump ? `The lump goes at p c / E = ${num(p * k)} / ${num(E * k)} = ${num(p / E)}` : `The ripples go at E / (p c) = ${num(E * k)} / ${num(p * k)} = ${num(E / p)}`}.` },
            wrong: [
              off(wantLump ? E / p : p / E, "ripples-for-lump", wantLump ? "That's E / p, the ripples. The particle goes with the lump." : "That's the lump, the speed of the particle. The ripples go at E / p.", wantLump ? `${num(E * k)} / ${num(p * k)} = ${num(E / p)}` : `${num(p * k)} / ${num(E * k)} = ${num(p / E)}`),
              off(wantLump ? p / m : m / p, "stopped-early", "You used the rest energy as the whole energy E. That works only for slow particles.", wantLump ? `${num(p * k)} / ${num(m * k)} = ${num(p / m)}` : `${num(m * k)} / ${num(p * k)} = ${num(m / p)}`),
              off(wantLump ? p / (p + m) : (p + m) / p, "parts-as-numbers", "You added momentum and mass like plain numbers. In E² = p² c² + m² c⁴ it's the squares that add.", `E = ${num(p * k)} + ${num(m * k)} = ${num((p + m) * k)}`),
            ],
            typed: { unit: "× light speed", hint: "First find the energy from E² = p² c² + m² c⁴. Then do you need the slope of E against p, or E divided by p?" },
            solution: [`E² = ${num(p * k)}² + ${num(m * k)}² = ${num((E * k) ** 2, 5)}, so E = ${num(E * k)} ${unit}.`, wantLump ? "The particle is the lump, and the lump goes at the slope of E against p, which is p c² / E." : "The ripples go at ω / k = E / p.", wantLump ? `In units of c: ${num(p * k)} / ${num(E * k)} = ${num(p / E)}.` : `In units of c: ${num(E * k)} / ${num(p * k)} = ${num(E / p)}.`],
            sense: wantLump ? `It's below 1, as it has to be. The ripples go at ${num(E / p)}.` : `It's above 1, as it always is for ripples. The particle goes at ${num(p / E)}.`,
            proof: () => (wantLump ? slope(rule(m * k), p * k) : 1 / slope(rule(m * k), p * k)),
          };
        }
        if (kind === 1) {
          const [what, speeds] = r.pick([["A slow neutron from a reactor", [2200, 1800, 2000, 2600]], ["A cold atom", [10, 20, 50, 80]], ["A slow electron", [100000, 200000, 400000, 500000]], ["A hydrogen atom in warm gas", [2400, 2700, 3000]], ["A ball of 60 carbon atoms", [120, 160, 200, 220]]] as const), v = r.pick(speeds), lump = r.chance(0.35);
          return {
            question: `${what} goes at ${num(v)} m/s. Someone leaves out the energy of its mass and writes just E = p² / (2 m). By this rule, how fast does ${lump ? "the lump" : "a ripple"} of its wave move, in m/s?`,
            right: { value: lump ? v : v / 2, why: lump ? "The slope of p² / (2 m) is p / m, the speed of the particle. Leaving out a fixed energy doesn't change the slope." : `E / p = p / (2 m) = v / 2 = ${num(v / 2)} m/s.` },
            wrong: [
              off(lump ? v / 2 : v, "ripples-for-lump", lump ? "That's E / p, the speed of the ripples." : "That's the slope, the speed of the lump. The ripples go at E / p.", lump ? `p / (2 m) = ${num(v / 2)}` : `p / m = ${num(v)}`),
              off(2 * v, "upside-down", "You multiplied by the 2, but in p² / (2 m) you divide by it.", `2 × ${num(v)} = ${num(2 * v)}`),
            ],
            typed: { unit: "m/s", hint: lump ? "A lump goes at the slope of E against p. What is the slope of p²?" : "A ripple goes at E / p. Put in the rule and cancel one p." },
            solution: lump ? ["A lump moves at the slope of E against p.", "The slope of p² is 2 p, so the slope of p² / (2 m) is 2 p / (2 m) = p / m.", `That's the ordinary speed, ${num(v)} m/s.`] : ["The ripples move at ω / k = E / p.", "(p² / (2 m)) / p = p / (2 m), and p / m is the speed v.", `So they move at v / 2 = ${num(v / 2)} m/s.`],
            sense: lump ? "The lump always goes with the particle, whichever rule you use." : "If you include the energy of the mass, they come out faster than light. Only the lump is the same both ways, and only the lump can be watched.",
            proof: () => { const mass = 3, q = mass * v, E0 = (x: number) => (x * x) / (2 * mass); /* Follow one crest, where E t = p x, for a second. */ return lump ? slope(E0, q) : solve((x) => E0(q) - q * x, 0, 10 * v); },
          };
        }
        const v = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), D = r.pick([3, 6, 9, 12, 15, 24, 30]), far = D / (v * v);
        return {
          question: `${capital(an(particle))} at ${v} times the speed of light flies ${D} m from a source to a detector. How many meters does a crest of its wave travel in the same time?`,
          right: { value: far, why: `The crest is c² / v² = 1 / ${v}² = ${num(1 / (v * v), 4)} times as fast. So it goes ${num(1 / (v * v), 4)} × ${D} = ${num(far)} m.` },
          wrong: [
            off(D, "ripples-with-particle", "The crests don't stay with the particle. They run ahead through the lump."),
            off(D / v, "stopped-early", "That's how far light gets in that time. The crests are faster still, by the same factor again.", `${D} / ${v} = ${num(D / v)} m`),
            off(D * v * v, "upside-down", "That would make the crests slower than the particle, but they're faster than light.", `${D} × ${v}² = ${num(D * v * v)} m`),
          ],
          typed: { unit: "m", hint: "How many times faster than the particle are the crests?" },
          solution: [`The crests move at c² / v = c / ${v} = ${num(1 / v, 4)} c.`, `The ${particle} moves at ${v} c. So the crests are ${num(1 / v, 4)} / ${v} = ${num(1 / (v * v), 4)} times as fast.`, `In the same time they go ${num(1 / (v * v), 4)} × ${D} = ${num(far)} m.`],
          sense: "The crest that started with the particle died out long ago at the front of the lump. The detector clicks when the lump gets there.",
          proof: () => { const q = solve((x) => slope(rule(1), x) - v, 0, 50), time = D / slope(rule(1), q); return (rule(1)(q) / q) * time; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [m, p, E] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [20, 21, 29], [21, 20, 29], [40, 9, 41]] as const), v = p / E, askRipple = r.chance(0.5), gamma = E / m;
        return askRipple ? {
          question: `The total energy of ${an(particle)} is ${num(gamma, 5)} times its rest energy. How fast do the ripples of its wave move, in units of the speed of light?`,
          right: { value: 1 / v, why: `p c is √(${num(gamma, 5)}² − 1) = ${num(p / m, 5)} rest energies. The ripples move at E / (p c) = ${num(gamma, 5)} / ${num(p / m, 5)} = ${num(1 / v)}.` },
          wrong: [
            off(v, "ripples-for-lump", "That's the particle itself, the lump. The ripples move at 1 over that.", `${num(p / m, 5)} / ${num(gamma, 5)} = ${num(v)}`),
            off(gamma, "stopped-early", "That's the energy, counted in rest energies, and not a speed yet. Divide it by the momentum.", `E / (m c²) = ${num(gamma, 5)}`),
            off(gamma / (gamma - 1), "parts-as-numbers", "You took p c = E − m c². But it's the squares that you subtract: p² c² = E² − m² c⁴.", `${num(gamma, 5)} / (${num(gamma, 5)} − 1) = ${num(gamma / (gamma - 1))}`),
          ],
          typed: { unit: "× light speed", hint: "Count everything in rest energies. What does E² = p² c² + m² c⁴ give you for p c?" },
          solution: [`Count in rest energies, so m c² = 1 and E = ${num(gamma, 5)}.`, `p² c² = E² − 1 = ${num(gamma * gamma, 5)} − 1 = ${num(round(gamma * gamma, 5) - 1, 4)}, so p c = ${num(p / m, 5)}.`, `The ripples move at E / p, which is ${num(gamma, 5)} / ${num(p / m, 5)} = ${num(1 / v)} times c.`],
          sense: `The ${particle} itself goes at 1 / ${num(1 / v, 4)} = ${num(v)} times c.`,
          proof: () => { const speed = solve((x) => 1 / sqrt(1 - x * x) - gamma, 0, 0.99999); return 1 / speed; },
        } : {
          question: `The ripples of ${an(particle)}'s wave move at ${num(1 / v, 5)} times the speed of light. How many times its rest energy is its total energy?`,
          right: { value: gamma, why: `It goes at v = ${num(v, 4)} c, and E / (m c²) = 1 / √(1 − ${num(v, 4)}²) = ${num(gamma, 5)}.` },
          wrong: [
            off(1 / v, "stopped-early", "That's E / (p c), the energy compared with the momentum. The question compares it with the rest energy."),
            off(1 / (1 - v), "parts-as-numbers", "The squares are missing. It should be 1 / √(1 − v²/c²).", `1 / (1 − ${num(v, 4)}) = ${num(1 / (1 - v))}`),
            off(gamma * gamma, "stopped-early", "You still have to take the root at the end.", `1 / (1 − ${num(v, 4)}²) = ${num(gamma * gamma, 4)}`),
          ],
          typed: { unit: "times", hint: "First find the speed of the particle, then the factor 1 / √(1 − v²/c²)." },
          solution: [`Ripples × particle = c², so the ${particle} goes at 1 / ${num(1 / v, 5)} = ${num(v, 4)} times c.`, `Its total energy is m c² / √(1 − v²/c²).`, `1 − ${num(v, 4)}² = ${num(1 - v * v, 4)}, the root of that is ${num(sqrt(1 - v * v), 4)}, and 1 over that is ${num(gamma, 5)}.`],
          sense: gamma > 3 ? "If the ripples are hardly faster than light, the particle is almost as fast as light and has a large energy." : "The closer the ripples get to c, the larger this number is.",
          proof: () => { const q = solve((x) => 1 / v - rule(1)(x) / x, 0.01, 100); return rule(1)(q); },
        };
      }
      if (kind === 1) {
        const [m, p, E] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]] as const), U = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), lump = r.chance(0.5), lifted = (E + U) / p;
        return {
          question: `Use units where c = 1 and ħ = 1. A particle with mass ${m} and momentum ${p} has energy ${E}. Now it enters a region where ${U} is added to every particle's energy, whatever its momentum. While its momentum is still ${p}, how fast ${lump ? "does its lump move" : "do its ripples move"} there?`,
          right: { value: lump ? p / E : lifted, why: lump ? `The ${U} is the same at every momentum, so the slope doesn't change: ${p} / ${E} = ${num(p / E)}.` : `The ripples go with the whole energy: (${E} + ${U}) / ${p} = ${num(lifted)}.` },
          wrong: [
            off(lump ? p / (E + U) : E / p, lump ? "ripples-for-lump" : "stopped-early", lump ? `You put the new energy into p / E. But a fixed ${U} makes no difference to the slope of E against p.` : `That leaves out the ${U}, but the frequency goes with the whole energy.`, lump ? `${p} / ${E + U} = ${num(p / (E + U))}` : `${E} / ${p} = ${num(E / p)}`),
            off(lump ? lifted : p / E, "ripples-for-lump", lump ? "That's E / p, the speed of the ripples." : "That's the lump. It's the ripples that change here.", lump ? `${E + U} / ${p} = ${num(lifted)}` : `${p} / ${E} = ${num(p / E)}`),
            off(lump ? E / p : p / (E + U), lump ? "ripples-for-lump" : "upside-down", lump ? "That's the speed the ripples had before." : "The ripples go at energy over momentum, not the other way around.", lump ? `${E} / ${p} = ${num(E / p)}` : `${p} / ${E + U} = ${num(p / (E + U))}`),
          ],
          typed: { unit: "× light speed", hint: "Think of a hill when all the land around it is raised too. What happens to its steepness, and to its height above the sea?" },
          solution: [`The whole curve of energy against momentum is lifted by ${U}.`, lump ? "The lump goes with the steepness of this curve, and lifting a curve doesn't make it steeper." : "The ripples go with the line from zero to the point on the curve, the whole energy over the momentum.", lump ? `The steepness is p / E without the ${U}: ${p} / ${E} = ${num(p / E)}.` : `(${E} + ${U}) / ${p} = ${num(lifted)}.`],
          sense: lump ? `The ripples do change, from ${num(E / p)} to ${num(lifted)}. Nobody can see that. The lump, which we can watch, goes on as before.` : `Before, it was ${num(E / p)}. The lump still goes at ${num(p / E)}, and only the lump can be watched.`,
          proof: () => (lump ? slope((q) => hypot(q, m) + U, p) : solve((x) => sin((hypot(p, m) + U) * 1e-3 - p * x), -1e-3, 0.5 / p) / 1e-3),
        };
      }
      const v = r.pick([0.5, 0.6, 0.7, 0.75, 0.8, 0.9]), u = 1 / v, k = r.pick([2, 3, 4]), later = sqrt(1 + k * k * (u * u - 1)), wantLump = r.chance(0.5);
      return {
        question: `The ripples of ${an(particle)}'s wave move at ${num(u, 4)} times the speed of light. Then the ${particle} is slowed down until it has ${k === 2 ? "half" : k === 3 ? "a third" : "a quarter"} of the momentum it had. ${wantLump ? "How fast does it go now" : "How fast do the ripples move now"}, in units of the speed of light?`,
        right: { value: wantLump ? 1 / later : later, why: `The ripple speed squared is 1 + (m c / p)². The second part is ${num(u * u - 1, 4)} at first and ${k * k} times as much afterward. So the ripples move at √(1 + ${num(k * k * (u * u - 1), 4)}) = ${num(later, 4)}${wantLump ? `, and the particle at 1 / ${num(later, 4)} = ${num(1 / later)}` : ""}.` },
        wrong: [
          off(wantLump ? v / k : u * k, "grows-evenly", wantLump ? `You divided the speed by ${k}, like the momentum. But the speed is p c² / E, and the energy E gets smaller too, so the speed drops by less.` : `You multiplied the ripple speed by ${k}. But it's E / p, and the energy E gets smaller too when the momentum does.`, wantLump ? `${num(v)} / ${k} = ${num(v / k)}` : `${num(u, 4)} × ${k} = ${num(u * k)}`),
          off(wantLump ? later : 1 / later, "ripples-for-lump", wantLump ? "That's the speed of the ripples." : "That's the particle itself, the lump."),
          off(wantLump ? v : u, "stopped-early", "That's the speed from before it was slowed down."),
          ...(wantLump ? [] : [off(u / k, "ripples-with-particle", "You made the ripples slow down with the particle, but they get faster.")]),
        ],
        typed: { unit: "× light speed", hint: "Count the old momentum as 1, with c = 1. Then the old E equals the ripple speed. What is the mass?" },
        solution: [`Let the old momentum be 1, with c = 1. The ripples move at E / p, so the old energy is ${num(u, 4)}.`, `You get the mass from E² = p² + m²: m² = ${num(u * u, 4)} − 1 = ${num(round(u * u, 4) - 1, 4)}.`, `Now p = 1/${k}, so E² = ${num(1 / (k * k), 4)} + ${num(round(u * u, 4) - 1, 4)} = ${num(1 / (k * k) + u * u - 1, 4)}, and E = ${num(sqrt(1 / (k * k) + u * u - 1), 4)}.`, wantLump ? `The particle goes at p / E = ${num(1 / k, 4)} / ${num(sqrt(1 / (k * k) + u * u - 1), 4)} = ${num(1 / later)} times c.` : `The ripples move at E / p = ${num(sqrt(1 / (k * k) + u * u - 1), 4)} × ${k} = ${num(later)} times c.`],
        sense: wantLump ? `It was ${num(v)} before. It's slower now, but it still has more than 1/${k} of its old speed.` : `They were at ${num(u)} before. The particle got slower, and its ripples got faster.`,
        proof: () => { const q = solve((x) => slope(rule(1), x) - v, 0, 50) / k, lump = slope(rule(1), q); return wantLump ? lump : 1 / lump; },
      };
    },
  },
  {
    id: "waves-in-space", name: "A wave at a slant, and its equation",
    spot: "A wave crosses a room at a slant and you know its components kx, ky and kz. Or you have to turn a rule for ω and k into an equation with bends, or the other way around.",
    teach: [
      "Walk across a plowed field. If you go straight across the furrows, you step over a lot of them in each meter. At a slant you cross fewer, and along a furrow you cross none. The field has one arrow k, pointing straight across the furrows, and the number you count as you walk is the component of that arrow in your direction.",
      "Now turn it around. Say you count 3 radians per meter going east and 4 going north. Then straight across there are 5, because 9 + 16 = 25. It isn't 7, because there's no direction across the field with that many. If there's a third direction, up and down, you add its square in the same way.",
      "The note depends only on the whole k. Sound with k = 5 has ω = 340 × 5, no matter which way it goes.",
      "Why the squares? The wave equation adds bends, and a bend is the slope of a slope. For a steady wave each slope brings out a factor k, so a bend brings it out twice, which makes k², with a minus sign. Each direction gives its own square, and the time gives −ω². So when the equation adds the bends, it adds the squares. A particle has one more fixed term next to them, and it comes from its mass.",
    ],
    see: {
      demo: { plot: "ripplespeed" },
      guess: "Look only at the curve with the rule for the particle. With mass 0 it's a straight line, ω = k, as it is for sound and light. Now set the mass to 1, so that ω² = k² + 1. Guess where the curve begins, at k = 0, and how high it is at k = 3.",
      saw: "It begins at 1, because the root of 0 + 1 is 1. At k = 1 it's at 1.41, the root of 2. At k = 3 it's at 3.16, the root of 10, hardly above the straight line. Because it's the squares that add, the fixed term counts a lot where k is small and hardly at all where k is large.",
    },
    plan: [
      "Square the components, add them, and take the root. That's k.",
      "For sound, light and anything else with a single speed, ω = c k. To get vibrations a second, divide by 2π.",
      "If one component is missing, subtract the squares you know from k².",
      "Between the rule and the equation, −k² is the three bends together, −ω² is the acceleration in time, and a fixed number stays a number.",
      "Check that k is larger than each of its components and smaller than their sum.",
    ],
    say: {
      ask: "Why do the squares of kx, ky and kz add up, and not the numbers themselves?",
      points: ["The wave equation adds the bends along the three directions", "Each bend is the slope of a slope, so it brings out the factor twice", "That gives kx², ky² and kz²", "It's also just Pythagoras, because k is the length of an arrow"],
      model: "There are two ways to see it. k is an arrow, and kx, ky and kz are its components at right angles, so you get its length from Pythagoras. And the wave equation adds the bends along the three directions. A bend is the slope of a slope, and each slope of a steady wave brings out a factor. So kx comes out twice, as kx², and it's the same for the others.",
    },
    step: "One bend for each direction",
    before: { lesson: "sound", what: "the wave equation with one bend, and why a moving shape obeys it" },
    make: (r, level): Made | null => {
      const QUADS = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11], [4, 4, 7, 9], [6, 6, 7, 11], [2, 4, 4, 6], [3, 4, 12, 13], [2, 5, 14, 15], [2, 10, 11, 15], [3, 4, 0, 5], [6, 8, 0, 10], [5, 12, 0, 13], [8, 15, 0, 17]] as const;
      const [q1, q2, q3, whole] = r.pick(QUADS), size = r.pick([1, 1, 0.5, 2]), flat = q3 === 0, parts = (flat ? [q1, q2] : r.shuffle([q1, q2, q3])).map((q) => q * size), k = whole * size, plain = parts.reduce((s, q) => s + q);
      const names = ["kx", "ky", "kz"], list = parts.map((q, i) => `${names[i]} = ${num(q)}`), given = `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}`, squares = parts.map((q) => `${num(q)}²`).join(" + "), biggest = Math.max(...parts);
      const [what, speed, medium] = r.pick([["A sound crosses a room", 340, "Sound goes at 340 m/s in air"], ["The call of a whale crosses the sea", 1500, "Sound goes at 1,500 m/s in water"], ["The hum of a fan crosses a hall", 340, "Sound goes at 340 m/s in air"], ["A sound crosses a church", 340, "Sound goes at 340 m/s in air"], ["A sonar signal crosses a lake", 1450, "Sound goes at 1,450 m/s in this cold water"]] as const);
      /** How strongly a function bends at a place, from three points. */
      const bend = (f: (x: number) => number, x: number, h = 0.004) => (f(x + h) - 2 * f(x) + f(x - h)) / (h * h);
      const at = [0.11, 0.07, 0.05], phase = parts.reduce((s, q, i) => s + q * at[i], 0);
      /** All bends together, divided by the wave itself. */
      const bends = parts.reduce((s, q, i) => s + bend((x) => cos(phase + q * (x - at[i]) - 0.3), at[i]), 0) / cos(phase - 0.3);
      if (Math.abs(cos(phase - 0.3)) < 0.05) return null;
      if (level === 1) {
        if (r.chance(0.5)) return {
          question: `${what} at a slant. Its components are ${given}, in radians per meter. How large is the whole wave number k?`,
          right: { value: k, why: `k² = ${squares} = ${num(k * k)}, so k = ${num(k)}.` },
          wrong: [off(plain, "parts-as-numbers", "You added the components like prices. They belong to an arrow, so it's their squares that add.", `${parts.map((q) => num(q)).join(" + ")} = ${num(plain)}`), off(k * k, "stopped-early", "That's k². You still have to take the root.", `${squares} = ${num(k * k)}`), off(biggest, "parts-as-numbers", "You used only the largest component, but the others make k longer.")],
          typed: { unit: "radians per meter", hint: "k is an arrow, and these are its components at right angles." },
          solution: ["The components are at right angles, so Pythagoras gives you the length of the arrow.", `k² = ${squares} = ${num(k * k)}.`, `The root is ${num(k)} radians per meter.`],
          sense: `That's more than the largest component, ${num(biggest)}, and less than all of them added, ${num(plain)}.`,
          proof: () => sqrt(-bends),
        };
        return {
          question: `${what} at a slant, with ${given}, in radians per meter. ${medium}. How large is its ω, in radians per second?`,
          right: { value: speed * k, why: `k = √${num(k * k)} = ${num(k)}, and ω = c k = ${num(speed)} × ${num(k)} = ${num(speed * k)}.` },
          wrong: [off(speed * plain, "parts-as-numbers", "You added the components like plain numbers. The length of an arrow comes from their squares.", `${num(speed)} × ${num(plain)} = ${num(speed * plain)}`), off(speed * k * k, "stopped-early", "You used k² instead of k. Take the root first.", `${num(speed)} × ${num(k * k)} = ${num(speed * k * k)}`), off(k, "stopped-early", "That's k, in radians per meter. To get radians per second you still need the speed."), off(speed * biggest, "parts-as-numbers", "You used only the largest component.", `${num(speed)} × ${num(biggest)} = ${num(speed * biggest)}`)],
          typed: { unit: "rad/s", hint: "First find the whole k by Pythagoras. Then ω = c k." },
          solution: [`k² = ${squares} = ${num(k * k)}, so k = ${num(k)} radians per meter.`, `The wave goes ${num(speed)} meters a second, and each meter holds ${num(k)} radians.`, `ω = ${num(speed)} × ${num(k)} = ${num(speed * k)} radians per second.`],
          sense: `That's ${num((speed * k) / TAU)} vibrations a second.`,
          proof: () => speed * sqrt(-bends),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const f = (speed * k) / TAU;
          return {
            question: `${what} at a slant, with ${given}, in radians per meter. ${medium}. How many vibrations does it make in a second?`,
            right: { value: f, why: `k = ${num(k)}, ω = ${num(speed)} × ${num(k)} = ${num(speed * k)}, and ω / 2π = ${num(f, 4)} vibrations a second.` },
            wrong: [off(speed * k, "turns-as-radians", "That's ω, which counts radians. A vibration is 2π radians.", `${num(speed)} × ${num(k)} = ${num(speed * k)}`), off((speed * plain) / TAU, "parts-as-numbers", "You added the components like plain numbers. Square them, add, and take the root.", `k = ${parts.map((q) => num(q)).join(" + ")} = ${num(plain)}`), off(speed * k * TAU, "turns-as-radians", "You multiplied by 2π. There are fewer vibrations than radians, so divide.", `${num(speed * k)} × 6.28 = ${num(speed * k * TAU, 4)}`)],
            typed: { unit: "Hz", hint: "Find k by Pythagoras, then ω = c k, then go from radians to vibrations." },
            solution: [`k² = ${squares} = ${num(k * k)}, so k = ${num(k)} radians per meter.`, `ω = c k = ${num(speed)} × ${num(k)} = ${num(speed * k)} radians per second.`, `One vibration is 6.28 radians: ${num(speed * k)} / 6.28 = ${num(f, 4)} vibrations a second.`],
            sense: f < 60 ? "That's a very deep hum." : f < 300 ? "That's a low note, one a man could sing." : f < 1100 ? "That's a note near the middle of a piano." : "That's a fairly high note.",
            proof: () => speed / (TAU / sqrt(-bends)),
          };
        }
        if (kind === 1) {
          const lost = parts[parts.length - 1], known = parts.slice(0, -1), last = names[parts.length - 1], w = speed * k, left = k * k - lost * lost;
          return {
            question: `${what} at a slant${flat ? ", level with the floor" : ""}. Its ω is ${num(w)} radians per second, and it has ${known.map((q, i) => `${names[i]} = ${num(q)}`).join(" and ")}, in radians per meter. ${medium}. How large is ${last}?`,
            right: { value: lost, why: `k = ω / c = ${num(k)}. Then ${last}² = ${num(k * k)} − ${num(left)} = ${num(lost * lost)}, so ${last} = ${num(lost)}.` },
            wrong: [
              off(k - known.reduce((s, q) => s + q), "parts-as-numbers", "You subtracted the components like plain numbers. It's their squares that add up to k².", `${num(k)} − ${known.map((q) => num(q)).join(" − ")} = ${num(k - known.reduce((s, q) => s + q))}`),
              off(k, "stopped-early", "That's the whole k. The components you know are still in it.", `${num(w)} / ${num(speed)} = ${num(k)}`),
              off(lost * lost, "stopped-early", "That's the square. Take the root.", `${num(k * k)} − ${num(left)} = ${num(lost * lost)}`),
              off(sqrt(k * k + left), "wrong-side", "You added the known squares to k². They're already part of it, so subtract them.", `√(${num(k * k)} + ${num(left)}) = ${num(sqrt(k * k + left))}`),
            ].filter(above),
            typed: { unit: "radians per meter", hint: "Get the whole k from ω. Then use Pythagoras backward." },
            solution: [`From ω = c k: k = ${num(w)} / ${num(speed)} = ${num(k)} radians per meter.`, `k² = ${num(k * k)} is the sum of all the squares. The known ones make ${known.map((q) => `${num(q)}²`).join(" + ")} = ${num(left)}.`, `So ${last}² = ${num(k * k)} − ${num(left)} = ${num(lost * lost)}, and ${last} = ${num(lost)}.`],
            sense: `Check: ${squares} = ${num(k * k)}.`,
            proof: () => solve((q) => speed * hypot(...known, q) - w, 0, 100),
          };
        }
        const i = r.int(0, parts.length - 1), q = parts[i], gap = TAU / q, wall = ["along x", "along y", "straight up"][i];
        if (q / k > 0.94) return null;
        return {
          question: `${what} at a slant, with ${given}, in radians per meter${flat ? "" : " (z points up)"}. At one moment you go ${wall} from one crest to the next. How many meters is that?`,
          right: { value: gap, why: `In this direction the angle turns ${many(q, "radian")} in each meter. From crest to crest it has to turn 6.28, so that's ${num(gap)} m.` },
          wrong: [off(TAU / k, "parts-as-numbers", "That's the wavelength, straight across the crests. If you go at a slant, the crests are farther apart.", `6.28 / ${num(k)} = ${num(TAU / k)} m`), off(1 / q, "turns-as-radians", "From crest to crest is a full turn, and that's 2π radians.", `1 / ${num(q)} = ${num(1 / q)} m`), off(q, "upside-down", "That's radians per meter. You need the meters for a whole turn."), off((TAU * q) / (k * k), "wrong-side", "You made the distance shorter than the wavelength, but at a slant it can only be longer.", `${num(TAU / k, 4)} × ${num(q)} / ${num(k)} = ${num((TAU * q) / (k * k))} m`)],
          typed: { unit: "m", hint: "How many radians does the wave turn in one meter in this direction? And how many from crest to crest?" },
          solution: [`Going ${wall}, only ${names[i]} counts, so the angle turns ${many(q, "radian")} in each meter.`, "From one crest to the next the angle makes a full turn, 6.28 radians.", `That takes 6.28 / ${num(q)} = ${num(gap)} m.`],
          sense: `Straight across the crests it's only 6.28 / ${num(k)} = ${num(TAU / k)} m. In any other direction it's longer.`,
          proof: () => { let x = 1e-4; const f = (s: number) => cos(q * s), h = gap / 5000; while (f(x + h) < f(x)) x += h; while (f(x + h) > f(x)) x += h; return x; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [p1, p2, p3, kk, m, w] = r.pick([[1, 2, 2, 3, 4, 5], [2, 4, 4, 6, 8, 10], [1, 4, 8, 9, 12, 15], [4, 4, 7, 9, 12, 15], [2, 3, 6, 7, 24, 25], [2, 5, 14, 15, 8, 17], [2, 10, 11, 15, 20, 25], [3, 4, 12, 13, 84, 85], [2, 6, 9, 11, 60, 61], [1, 2, 2, 3, 2, sqrt(13)], [2, 3, 6, 7, 7, sqrt(98)]] as const), [x, y, z] = r.shuffle([p1, p2, p3]), ask = r.pick(["w", "w", "v", "m"] as const);
        const ans = ask === "w" ? w : ask === "v" ? kk / w : m, told = `kx = ${x}, ky = ${y} and kz = ${z}`;
        if (ask === "m" && !Number.isInteger(w)) return null;
        const goal = ask === "w" ? "What is its ω?" : ask === "v" ? "How fast does the particle go, in units of the speed of light?" : "What is its mass m?";
        return {
          question: `Use units where c = 1 and ħ = 1. A particle's wave has ${told}, and ${ask === "m" ? `its ω is ${w}` : `the particle has mass ${m}`}. ${goal}`,
          right: { value: ans, why: ask === "w" ? `k² = ${kk * kk}, and the equation adds m² = ${num(m * m)}: ω² = ${num(w * w)}, so ω = ${num(w)}.` : ask === "v" ? `k = ${kk} and ω = √(${kk * kk} + ${num(m * m)}) = ${num(w)}. The lump goes at k / ω = ${num(kk / w)}.` : `ω² − k² = ${num(w * w)} − ${kk * kk} = ${num(m * m)}, so m = ${m}.` },
          wrong: ask === "w" ? [
            off(kk, "one-side-only", "That's the rule for a particle without mass. This one has one more term, the one with its mass.", `ω = k = ${kk}`), off(kk + m, "parts-as-numbers", "You added k and m like plain numbers. The rule is ω² = k² + m².", `${kk} + ${m} = ${kk + m}`), off(x + y + z + m, "parts-as-numbers", "You added all four numbers as they are, but you have to square every one of them first.", `${x} + ${y} + ${z} + ${m} = ${x + y + z + m}`), off(w * w, "stopped-early", "That's ω². Take the root.", `${kk * kk} + ${num(m * m)} = ${num(w * w)}`),
          ] : ask === "v" ? [
            off(w / kk, "ripples-for-lump", "That's ω / k, the speed of the ripples. It's always more than 1.", `${num(w)} / ${kk} = ${num(w / kk)}`), off(kk / m, "stopped-early", "The energy isn't just the mass. The motion is part of it too.", `${kk} / ${m} = ${num(kk / m)}`), off(kk / (kk + m), "parts-as-numbers", "You added k and m like plain numbers. It's the squares that add.", `${kk} / (${kk} + ${m}) = ${num(kk / (kk + m))}`),
          ] : [
            off(w - kk, "parts-as-numbers", "You subtracted k from ω directly. The rule is m² = ω² − k².", `${w} − ${kk} = ${w - kk}`), off(m * m, "stopped-early", "That's m². Take the root.", `${num(w * w)} − ${kk * kk} = ${num(m * m)}`), off(sqrt(w * w + kk * kk), "wrong-side", "You added the squares. But ω² already contains k², so subtract it.", `√(${num(w * w)} + ${kk * kk}) = ${num(sqrt(w * w + kk * kk))}`),
          ],
          typed: { unit: ask === "v" ? "× light speed" : "", hint: "The rule for a particle is ω² = k² + m² in these units. First find k²." },
          solution: [`k² = ${x}² + ${y}² + ${z}² = ${kk * kk}, so k = ${kk}.`, "The equation for a particle's wave has one more term than the one for sound. For a steady wave it says ω² = k² + m².", ...(ask === "m" ? [`m² = ${num(w * w)} − ${kk * kk} = ${num(m * m)}, so m = ${m}.`] : [`ω² = ${kk * kk} + ${num(m * m)} = ${num(w * w)}, so ω = ${num(w)}.`]), ...(ask === "v" ? [`The particle is the lump, and it goes at k / ω = ${kk} / ${num(w)} = ${num(kk / w)}.`] : [])],
          sense: ask === "v" ? "It's less than 1, so it's slower than light, as a particle with mass has to be." : `Without any mass, ω would be ${kk}. The mass can only make it larger.`,
          proof: () => {
            const wave = (X: number, Y: number, Z: number) => cos(x * X + y * Y + z * Z + 0.4), sum = (bend((q) => wave(q, 0, 0), 0) + bend((q) => wave(0, q, 0), 0) + bend((q) => wave(0, 0, q), 0)) / wave(0, 0, 0);
            return ask === "w" ? sqrt(m * m - sum) : ask === "m" ? sqrt(w * w + sum) : slope((q) => hypot(q, m), sqrt(-sum));
          },
        };
      }
      if (kind === 1) {
        const P = r.pick([0.1, 0.2, 0.3, 0.4, 0.5]) * r.sign(), i = r.int(0, parts.length - 1), q = parts[i], all = r.chance(0.5), part = all ? k : q, ans = -part * part * P, letter = "xyz"[i];
        if (part === 1 || (!all && flat && q === k)) return null;
        return {
          question: `${what}, with ${given}, in radians per meter. At one place the extra pressure P is ${num(P)} pascals right now. What ${all ? "do the bends of P in all directions add up to there" : `is the bend of P along ${letter} there, ∂²P/∂${letter}²`}, in pascals per square meter?`,
          right: { text: num(ans, 4), value: ans, why: `${all ? "Together the bends are" : "The bend along this direction is"} −${all ? "k" : names[i]}² times the wave: −${num(part * part)} × ${P < 0 ? `(${num(P)})` : num(P)} = ${num(ans, 4)}.` },
          wrong: [
            { text: num(-ans, 4), value: -ans, why: P > 0 ? "The minus sign is missing. Where the wave is high, it bends downward." : "The minus sign is missing. Where the wave is low, it bends upward.", mistake: "wrong-side", work: [`${num(part * part)} × ${P < 0 ? `(${num(P)})` : num(P)} = ${num(-ans, 4)}`] },
            { text: num(-part * P, 4), value: -part * P, why: `You used the factor ${all ? "k" : names[i]} only once. A bend is the slope of a slope, so it comes out twice.`, mistake: "stopped-early", work: [`−${num(part)} × ${P < 0 ? `(${num(P)})` : num(P)} = ${num(-part * P, 4)}`] },
            all ? { text: num(-plain * plain * P, 4), value: -plain * plain * P, why: "You added the components first and then squared. Each direction has its own square.", mistake: "parts-as-numbers", work: [`(${parts.map((n) => num(n)).join(" + ")})² = ${num(plain * plain)}`] } : { text: num(-k * k * P, 4), value: -k * k * P, why: `That's all directions together. The question is about ${letter} alone.`, mistake: "one-side-only", work: [`k² = ${squares} = ${num(k * k)}`] },
          ],
          solution: [`The slope of a steady wave along ${all ? "a direction" : letter} brings out the factor ${all ? "of that direction" : names[i]}, and turns the cosine into a sine.`, `The slope of that brings it out again and turns the sine back into a cosine, with a minus sign. So the bend is −${all ? "(that component)²" : `${names[i]}²`} times the wave.`, all ? `Together: −(${squares}) = −${num(k * k)} times the wave.` : `−${num(q)}² = −${num(q * q)} times the wave.`, `−${num(part * part)} × ${P < 0 ? `(${num(P)})` : num(P)} = ${num(ans, 4)} pascals per square meter.`],
          sense: P > 0 ? "P is above zero here, and where a wave is high it bends downward. That's the minus." : "P is below zero here, and where a wave is low it bends upward. That's the plus.",
          proof: () => { const start = Math.acos(P / 0.8), along = (n: number) => bend((s) => 0.8 * cos(start + n * s), 0); return all ? parts.reduce((s, n) => s + along(n), 0) : along(q); },
        };
      }
      const b = r.pick([2, 3, 4, 5]), c = r.pick([2, 3, 4, 10]), n = r.int(0, 3);
      const FORMS = [`${c * c} times its bend`, `${c * c} times its bend, minus ${b * b} times itself`, `${c * c} times its bend, plus ${b * b} times itself`, `minus ${c * c} times the bend of its bend`];
      const rules = [`ω² = ${c * c} k²`, `ω² = ${c * c} k² + ${b * b}`, `ω² = ${c * c} k² − ${b * b}`, `ω² = ${c * c} k⁴`], [thing, letter] = r.pick([["Waves on a strange net", "s"], ["Waves in a new material", "s"], ["Waves along a row of linked pendulums", "s"], ["The wave of some unknown particle", "φ"]] as const);
      const why = ["−ω² is the acceleration in time and −k² is the bend. There's nothing else in the rule.", `Flip all the signs: −ω² = −${c * c} k² − ${b * b}. The −k² is the bend, and the fixed number keeps its minus.`, `Flip all the signs: −ω² = −${c * c} k² + ${b * b}. The −k² is the bend, and the fixed number gets a plus.`, `Taking the bend twice gives (−k²) × (−k²) = k⁴. And −ω² = −${c * c} k⁴, so there's a minus in front.`];
      const bad = (i: number) => (n === 3 ? "The rule has k⁴ in it, so you need the bend of the bend." : i === 3 ? "The bend of a bend gives k⁴, but the rule has only k²." : n === 0 ? "A fixed number in the equation would give a fixed number in the rule, and there isn't one." : i === 0 ? `The fixed number ${b * b} in the rule got lost.` : "The fixed number has the wrong sign. Put in a steady wave and compare all the signs.");
      const kindOf = (i: number) => (i === 3 ? "grows-evenly" : n === 3 ? "stopped-early" : i === 0 ? "one-side-only" : "wrong-side");
      return {
        question: `${thing} obey the rule ${rules[n]}, along one line and in some fixed units. Call the wave ${letter}. Which equation gives this rule? The acceleration of ${letter} in time is`.replace("The wave of some unknown particle obey ", "The wave of some unknown particle obeys "),
        right: yes(FORMS[n], why[n]),
        wrong: [0, 1, 2, 3].filter((i) => i !== n).map((i) => not(FORMS[i], kindOf(i), bad(i))),
        solution: ["For a steady wave the acceleration in time is −ω² times the wave.", "Its bend is −k² times the wave, and the bend of its bend is k⁴ times the wave.", why[n], `So the acceleration is ${FORMS[n]}.`],
        sense: n === 1 ? "This has the form of the equation for a particle with mass. The extra term plays the part of m² c⁴/ħ²." : n === 0 ? `This is the plain wave equation, with speed ${c}.` : n === 3 ? "Waves that bend a bar obey an equation like this. Short ones travel faster than long ones." : `For small k this rule gives an ω² below zero. A wave like that wouldn't swing, it would grow, like a pencil falling off its tip.`,
        proof: () => {
          const K = 1.7, f = (x: number) => cos(K * x), B = (x: number) => bend(f, x), w2 = [c * c * K * K, c * c * K * K + b * b, c * c * K * K - b * b, c * c * K ** 4][n], speedUp = -w2 * f(0.2);
          const tries = [c * c * B(0.2), c * c * B(0.2) - b * b * f(0.2), c * c * B(0.2) + b * b * f(0.2), -c * c * bend(B, 0.2, 0.02)];
          return FORMS[tries.findIndex((y) => Math.abs(y - speedUp) < 1e-3 * Math.abs(speedUp))];
        },
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "beats",
  mistakes,
  ideas,
  questions: {
    // A tuning fork of 440, 3 beats a second, the string is too low.
    "1g8ta3a": {
      idea: "beat-rate", level: 1,
      solution: ["Each beat is one vibration gained, so every second the fork and the string get 3 whole vibrations apart.", "That means they differ by 3 Hz.", "The string is too low, so it's below the fork.", "440 − 3 = 437 Hz."],
      sense: "A string at 443 Hz would also beat 3 times a second. Only the words \"too low\" decide between the two.",
      typed: [
        { value: 443, why: "The size of the step is right, but the string is too low, so it has to be below the fork.", mistake: "wrong-side", work: ["440 + 3 = 443"] },
        { value: 440, why: "That's the fork itself. If the string had the same frequency, there wouldn't be any beats.", mistake: "stopped-early", work: ["the fork: 440 Hz"] },
        { value: 3, why: "That's how far the string is from the fork. The question asks for the string's own frequency.", mistake: "stopped-early", work: ["3 beats a second"] },
        { value: 1320, why: "You multiplied, but beats are the difference between two frequencies, so you add or subtract them.", mistake: "upside-down", work: ["440 × 3 = 1,320"] },
        { value: 146.67, why: "You divided by the beats. They don't tell you how many times lower the string is, but by how many vibrations.", mistake: "upside-down", work: ["440 / 3 = 147"] },
      ],
    },
    // 440 and 444, the slow factor swings 2 times a second.
    rm07kf: {
      idea: "beat-rate", level: 2,
      solution: ["The slow factor cos d sets the size of the note. It swings from +1 through 0 to −1 and back, 2 times a second.", "At +1 the note is loud. At −1 it's upside down, but it's just as loud, and your ear can't tell the difference.", "At 0 it's silent, and that happens twice in each swing.", "So each swing has 2 swells, and 2 × 2 = 4 a second. That's also 444 − 440."],
      sense: "You can also count directly. The higher note gains 4 vibrations every second, so the two come into step 4 times.",
      options: [{ mistake: "lost-half", work: ["one beat for each swing of cos d"] }, { mistake: "average-for-beats", work: ["(440 + 444) / 2 = 442"] }, null],
    },
    // Sizes 3 and 1: energy at the loudest compared with the quietest.
    "18f9n78": {
      idea: "loud-and-quiet", level: 2,
      solution: ["At the loudest moment crest meets crest, and the size is 3 + 1 = 4.", "At the quietest moment a crest meets a trough, which leaves 3 − 1 = 2.", "The energy goes as the square of the size, so it's 16 and 4.", "16 / 4 = 4, so the loudest moment has 4 times the energy."],
      sense: "The average is 3² + 1² = 10, halfway between 16 and 4. So no energy is gained, it only gets moved around.",
      typed: [
        { value: 2, why: "That compares the sizes, 4 and 2. The energies are their squares.", mistake: "stopped-early", work: ["4 / 2 = 2"] },
        { value: 9, why: "You compared the two waves with each other, but the question compares their sum at two moments.", mistake: "add-then-square", work: ["3² / 1² = 9"] },
        { value: 16, why: "That's the energy at the loudest moment. Now compare it with the quietest, where it's 4 and not 1.", mistake: "stopped-early", work: ["(3 + 1)² = 16"] },
        { value: 3, why: "That's how the two waves compare. Their sum goes back and forth between 4 and 2.", mistake: "one-side-only", work: ["3 / 1 = 3"] },
      ],
    },
    // Why can't a radio station send speech on one exact frequency?
    rjtkry: {
      idea: "side-bands", level: 2,
      solution: ["Speech changes the strength of the wave from moment to moment.", "A wave with one exact frequency never changes. It's the same in every second.", "So a wave that carries speech can't be one steady wave. It's the carrier plus a pair of side bands for each note in the voice.", "Together they fill a band, and the higher the notes are, the wider it gets."],
      sense: "It's beats read backward. Several steady waves add up to one that swells and fades, so a wave that swells and fades is made of several steady ones.",
      options: [{ mistake: "exact-and-placed", work: ["one pure note = one frequency"] }, null, { mistake: "exact-and-placed", work: ["a perfect transmitter would send one frequency"] }],
    },
    // An AM station with sounds up to 5 kHz: how wide a band?
    pzc4kb: {
      idea: "side-bands", level: 1,
      solution: ["A 5 kHz note makes one side band 5 kHz above the carrier and one 5 kHz below it.", "Lower notes make side bands closer to the carrier, so they fall in between.", "The band goes from 5 below to 5 above, which makes 2 × 5 = 10 kHz."],
      sense: "It doesn't matter where the carrier is. Only the sounds decide how wide the band gets.",
      typed: [
        { value: 5, why: "That's one side of the carrier. Every note has a side band on the other side too.", mistake: "one-side-only", work: ["from the carrier up to 5 kHz above it"] },
        { value: 20, why: "You doubled twice, but there's just one side above and one below, each 5 kHz wide.", mistake: "lost-half", work: ["4 × 5 = 20"] },
        { value: 2.5, why: "The ½ in the rule belongs to the size of the side bands, not to their distance from the carrier.", mistake: "lost-half", work: ["5 / 2 = 2.5"] },
      ],
    },
    // ω = 30, k = 10 and ω = 32, k = 11: how fast do the beats travel?
    wynys8: {
      idea: "ripples-and-lumps", level: 1,
      solution: ["The beats are the places where the two waves agree, and only the differences between the waves matter for that.", "The difference in ω is 32 − 30 = 2 radians per second.", "The difference in k is 11 − 10 = 1 radian per meter.", "So the beats travel at 2 / 1 = 2 m/s."],
      sense: "The crests go at 3 and 2.9 m/s, so they overtake the beats, just as in deep water.",
      typed: [
        { value: 3, why: "That's ω / k for the first wave, the speed of its crests. The beats have a speed of their own.", mistake: "ripples-for-lump", work: ["30 / 10 = 3"] },
        { value: 0.5, why: "You divided the difference in k by the difference in ω, which gives seconds per meter.", mistake: "upside-down", work: ["1 / 2 = 0.5"] },
        { value: 0.318, why: "You divided by 2π, but ω and k both count radians, so it cancels.", mistake: "turns-as-radians", work: ["2 / 6.28 = 0.318"] },
      ],
    },
    // Free electrons with n = 0.9, 3 m: when is the first news there?
    "1auubmk": {
      idea: "news", level: 2,
      solution: ["The wave in the gas is the sum of the transmitter's field and the fields of all the electrons. Every one of them moves at c.", "An electron deeper in the gas doesn't give you a head start, because a field moving at c has to reach it first.", "So nothing can get there before 3 m / c.", "Light goes 0.3 m in a billionth of a second, so that's 3 / 0.3 = 10 billionths."],
      sense: "A crest of a steady wave would cross in 9, but there's no steady wave yet. The main part comes after about 11.",
      typed: [
        { value: 9, why: "That's how long a crest of a steady wave takes. When you've just switched on there's no steady wave yet, and a crest can't carry a signal anyway.", mistake: "crest-is-news", work: ["3 m / 333,000 km/s = 9 billionths"] },
        { value: 11.1, why: "That's when the main part arrives, with the lump. A faint first trace comes before it.", mistake: "first-and-main", work: ["3 m / 270,000 km/s = 11 billionths"] },
        { value: 0.9, why: "You multiplied, but the time is the distance divided by the speed.", mistake: "upside-down", work: ["3 × 0.3 = 0.9"] },
      ],
    },
    // Ripples of an X-ray faster than light: does this break relativity?
    ipr0xs: {
      idea: "news", level: 1,
      solution: ["Relativity says that no signal can travel faster than light in empty space.", "A steady ripple carries no signal, because everyone along the way already knows how it goes on.", "To say something you have to change the wave. The change moves with the lump, and that's slower than light.", "So the fast ripples don't break any law."],
      sense: "A laser spot sweeping across the Moon can also move faster than light, and nothing travels along with it.",
      options: [null, { mistake: "crest-is-news", work: ["ripples faster than light = message faster than light"] }, { mistake: "crest-is-news", work: ["the limit holds only in empty space, so in glass signals may be faster"] }],
    },
    // One perfectly steady wave: where is the particle?
    "1b9cx94": {
      idea: "short-and-spread", level: 2,
      solution: ["You're likely to find the particle where its wave is strong.", "A perfectly steady wave is equally strong everywhere. It has no beginning, no end and no highest crest.", "So no place is more likely than another, and the particle could be anywhere.", "To make the wave strong in one place, you have to mix in other wave numbers. Then the momentum isn't exact anymore."],
      sense: "It's like a single note that sounds forever. You can't say at which moment it happens.",
      options: [{ mistake: "exact-and-placed", work: ["highest wave = most likely place"] }, { mistake: "exact-and-placed", work: ["the wave starts somewhere, so the particle is there"] }, null],
    },
    // Ripples at 1.25 c: how fast is the particle?
    "27w7po": {
      idea: "particle-wave", level: 1,
      solution: ["The ripples move at E / p = M c² / (M v) = c² / v.", "Solve that for v and you get v = c² / (ripple speed).", "In units of the speed of light that's 1 / 1.25 = 0.8."],
      sense: "A particle with mass has to be slower than light, and 0.8 is. Its ripples are always faster.",
      typed: [
        { value: 1.25, why: "That's the speed of the ripples. The particle is the lump, and no particle with mass goes faster than light.", mistake: "ripples-with-particle", work: ["particle speed = ripple speed"] },
        { value: 0.25, why: "You subtracted 1, but it's the product of the two speeds that's fixed, not their difference.", mistake: "ripples-with-particle", work: ["1.25 − 1 = 0.25"] },
        { value: 0.75, why: "You went as far below 1 as the ripples are above it. But the rule is a product, and 0.75 × 1.25 isn't 1.", mistake: "ripples-with-particle", work: ["1 − 0.25 = 0.75"] },
      ],
    },
    // Sound with kx = 2, ky = 3, kz = 6: how large is ω?
    o5b1mc: {
      idea: "waves-in-space", level: 2,
      solution: ["k is an arrow with these three components at right angles, so Pythagoras gives you its length.", "k² = 2² + 3² + 6² = 4 + 9 + 36 = 49, so k = 7 radians per meter.", "For sound, ω = c k.", "ω = 340 × 7 = 2,380 radians per second."],
      sense: "Divide by 6.28 and you get 379 vibrations a second, a note near the middle of the piano.",
      typed: [
        { value: 3740, why: "You added the components like plain numbers. They belong to an arrow, so it's their squares that add.", mistake: "parts-as-numbers", work: ["2 + 3 + 6 = 11", "340 × 11 = 3,740"] },
        { value: 16660, why: "You used k² instead of k. You still have to take the root of 49.", mistake: "stopped-early", work: ["340 × 49 = 16,660"] },
        { value: 379, why: "That's in vibrations a second. The question asks for radians a second, which is 2π times as many.", mistake: "turns-as-radians", work: ["2,380 / 6.28 = 379"] },
        { value: 2040, why: "You used only the largest component, but the other two make k longer.", mistake: "parts-as-numbers", work: ["340 × 6 = 2,040"] },
      ],
    },
  },
};
