/** The coach for "Shaking charges make light". */
import { fromCases, moving, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "instant-news", habit: "everyday", name: "Took old news for the present",
    thinking: "When you look at something, it seems to be there right at that moment. Across a room or a street the delay is far too short to notice, so nothing in daily life tells you that seeing takes time. That makes it easy to allow too little time for the news, or none.",
    why: [
      "You see the lightning flash, and seconds later you hear the thunder. By then it's old news, three seconds old for every kilometer. Light has a delay too. It's just about a million times shorter.",
      "When people on Earth asked the astronauts on the Moon something by radio, even the quickest answer took more than two and a half seconds to come back. Nobody was thinking slowly. The question had 384,000 km to go, and so did the answer.",
    ],
    fix: "Ask how old the news is, which is the distance divided by the speed of light. What you feel now was sent out that long ago.",
    always: "First find the age of the news: distance over the speed of light.",
  },
  {
    id: "speed-makes-light", habit: "change", name: "Speed itself makes light",
    thinking: "Fast things seem full of energy. A meteor glows, and sparks fly off a grinding wheel. So it seems that a very fast charge ought to shine too, and that changes in its velocity are only a detail.",
    why: [
      "Put a charge on the table of a smoothly running train. To you on the train it's at rest and gives off nothing. To someone on the platform the same charge is racing by at 50 m/s. If speed made light, one of you would see a glow and the other wouldn't.",
      "You know the difference from your own body. With your eyes closed you can't feel a steady 300 km/h, but you feel every start, every stop and every curve. Those are exactly the moments when a charge sends out waves.",
    ],
    fix: "Don't ask how fast it's going. Ask whether its velocity is changing right now, in size or in direction.",
    always: "What counts isn't how fast it goes, but how sharply that changes.",
  },
  {
    id: "field-or-wave", habit: "names", name: "Took the resting field for light",
    thinking: "Every charge has a field around it, and light is a field too. So it's natural to think that a charge sends something out all the time, and that this is what reaches us from far away.",
    why: [
      "Rub a balloon and hang it up in a dark room. In dry air it can attract hair and bits of paper for a long time, but it doesn't glow, and no radio picks it up. Its field stays around it and carries nothing away.",
      "You can tell the two apart by distance. From 1 m to 1 km, the resting field gets a million times weaker, and radiation only a thousand times. So whatever still reaches us from a star has to be the second kind.",
    ],
    fix: "Ask whether the field stays with its charge or leaves it. Only an acceleration sends a field on its way.",
    always: "A resting field stays home. Only shaking sends something out.",
  },
  {
    id: "wrong-fading", habit: "scaling", name: "Let it fade with the wrong power",
    thinking: "Three things fade here at once: the ordinary field, the radiation field and the energy of the radiation. Each has its own power of the distance, and one of them got the wrong one, or didn't fade at all. The square comes to mind first, because gravity and the brightness of a lamp both work that way.",
    why: [
      "Follow your line of sight. When a charge 100 m away moves sideways by 1 cm, the arrow that points at it turns by 1 part in 10,000. From 200 m it turns by half of that. Radiation copies this turning, so it drops to half, and not to a quarter.",
      "The energy says the same. Twice as far out, the sphere has four times the area. With half the field, each square meter gets a quarter of the energy, so the total stays the same. With a quarter of the field, most of the energy would be missing, and empty space has nothing that could take it.",
    ],
    fix: "Say what you're following. The radiation field goes as 1/r, the ordinary field as 1/r², and the energy of the radiation on each square meter as 1/r².",
    always: "The field that travels fades as 1/r, and its energy as 1/r².",
  },
  {
    id: "field-for-energy", habit: "scaling", name: "Took the field for its energy",
    thinking: "Stronger is stronger, so the field and the energy it brings sound like two words for the same thing. That's how a square gets lost, or turns up where it doesn't belong.",
    why: [
      "Let a field push on an electron in your receiver. If the field is three times as strong, it pushes three times as hard, and in the same time the electron also gets three times as far. Work is force times distance, so that's nine times the energy.",
      "Or take two equal senders in step. Their fields add up to twice the field of one, but a meter for energy shows four times what one sender gives.",
    ],
    fix: "Check which of the two the question asks for. From field to energy you square, and from energy to field you take the root.",
    always: "Field or energy? There's always a square between them.",
  },
  {
    id: "rhythm-once", habit: "scaling", name: "Counted the frequency once, or not at all",
    thinking: "The charge swings just as far as before, so it's easy to think nothing important has changed. Or you noticed that the frequency is different, and counted that once, for the speed. Both are true of the motion, but the field copies the acceleration.",
    why: [
      "Fill a cup with water, almost to the brim, and move it back and forth by 10 cm, once every two seconds. Nothing spills. Now cover the same 10 cm twice a second, and the water is all over the table. The distance is the same, but the acceleration is 16 times as large.",
      "Here's why. At twice the frequency the charge covers the same distance in half the time, so it's twice as fast. But it also has only half the time to gain and lose that speed. Twice the change in half the time makes four times the acceleration.",
    ],
    fix: "Use a = ω² x. The size of the swing counts once, and the frequency counts twice.",
    always: "In a swing, the size counts once and the frequency gets squared.",
  },
  {
    id: "every-direction", habit: "direction", name: "Forgot where you stand",
    thinking: "A wave spreads out, and a field is there for everybody. So it seems that it shouldn't matter where you stand, or how you hold your receiver. For a light bulb that's nearly true.",
    why: [
      "Have a friend walk back and forth in front of you, from left to right. Your head turns to follow. Now have them walk straight toward you and back, and your head stays still. The field copies how your line of sight turns, so in the second case there's nothing to copy.",
      "Your receiver matters just as much. The field is an arrow that pushes electrons in one direction, and if a thin rod lies across that arrow, they have no room to run.",
    ],
    fix: "Ask two questions. How much of the motion is sideways for me, and does my rod lie along the field?",
    always: "Where do I stand, and which way does my rod point?",
  },
  {
    id: "wrong-share", habit: "direction", name: "Took the wrong share of the arrow",
    thinking: "You knew that only part of a slanted arrow counts, and that's the main idea. But the share you took belongs to a different angle, or you let it shrink evenly with the angle, as if half the angle left half the arrow.",
    why: [
      "Test your rule at the two ends. If you look at the rod straight from the side, all of the motion counts, and if you look at it from the end, none of it does. A rule that says the opposite has the cosine where the sine belongs.",
      "And in between it doesn't go evenly. Tilt a ruler by only 10 degrees and its shadow hardly gets shorter, because 98 percent of it is left. But 10 degrees before the shadow vanishes, there's still 17 percent, and all of that goes in the last bit.",
    ],
    fix: "Say which line the angle is measured from. Then test the share at 0° and at 90° before you use it.",
    always: "Try the share at 0° and at 90° first.",
  },
  {
    id: "sizes-only", habit: "adding", name: "Added the sizes and forgot the timing",
    thinking: "There's more than one wave here, so you put them together the way you would with buckets of water, where more always makes more. The timing or the direction is somewhere else in the question, and it's easy to miss.",
    why: [
      "Push a child on a swing. If a friend pushes at the same moments, the swing goes higher. If your friend pushes against you just when you push, it doesn't move at all. You're both pushing as hard as before, and only the timing is different.",
      "Fields are pushes too. At each moment they add with their directions, so 5 up and 3 down make 2 up.",
    ],
    fix: "Before you add, ask which way each wave is pushing at that moment. Then add the arrows.",
    always: "First the timing and the direction, and then the sum.",
  },
  {
    id: "half-always-kills", habit: "limits", name: "Thought a late wave always cancels",
    thinking: "In the lesson, a wave that came late made silence. So being late and canceling start to feel like the same thing, and it's easy to forget what else it took: exactly half a cycle, two equal sizes, and fields along the same line.",
    why: [
      "In a tug of war the two sides pull opposite ways, and still the rope moves if one side is stronger. In the same way, 5 up and 3 down leave 2 up. And a wave that's a whole cycle late fits again, because its crest falls on the next crest.",
      "The two also have to lie along the same line. If you walk 3 m north, you can't get back to the start by walking east or west, no matter how far you go. So an upright field and a level one can never cancel.",
    ],
    fix: "Leave out whole cycles and see whether half a cycle is left. Then check the sizes and the directions. If any of the three doesn't fit, something remains.",
    always: "Silence takes opposite timing, equal sizes and the same line.",
  },
  {
    id: "silent-meter", habit: "viewpoint", name: "Nothing on the meter, so nothing there",
    thinking: "The meter is all you have to tell you about the wave. So when it shows nothing, or can be made to show nothing, it's natural to say that nothing is there.",
    why: [
      "Close your eyes, and the lamp still shines. A meter only tells you what's happening in its own rod, and it can't detect a field that lies across the rod.",
      "You can prove that the field is there. Turn the rod by 90 degrees without touching the sender, and the needle jumps back up.",
    ],
    fix: "Before you say that nothing is there, ask what this instrument can't detect. Turn it, or take it somewhere else.",
    always: "Turn the rod before you say the field is gone.",
  },
  {
    id: "own-kind", habit: "names", name: "Gave each kind its own rules",
    thinking: "Radio comes from a mast, light from a lamp, X-rays from a machine in a hospital, and the pull of a rubbed balloon seems like something else again. When things have such different names, you'd expect each to have rules of its own.",
    why: [
      "In March 2008 telescopes saw a star explode very far away. Its gamma rays and its light had been on their way for about 7.5 billion years, and they arrived within the same minute. If one kind were faster by even a billionth, it would have been here years earlier.",
      "And they all push on charges by the same law, F = q E. That's how every receiver works, including your eye.",
    ],
    fix: "Treat them all alike: one field, one law, one speed in empty space. The only difference is the frequency.",
    always: "It's all one kind of thing, and only the frequency differs.",
  },
  {
    id: "lost-units", habit: "units", name: "Lost a unit or a power of ten",
    thinking: "The numbers here are huge or tiny, and they come in kilometers, nanometers, megahertz and microseconds. Your method can be perfectly right while one of those little prefixes gets lost along the way.",
    why: [
      "Say the size out loud and compare it with something you know. The waves of an FM station are about as long as a car. If you get 3 km, which is a long walk, then three zeros too many have slipped in.",
      "Kilo is a thousand, mega a million, giga a billion. Milli, micro and nano are a thousandth, a millionth and a billionth. Each step is a factor of 1,000, so a slip here is never a small one.",
    ],
    fix: "Write everything in meters and seconds first, and put the prefixes back at the very end.",
    always: "Meters and seconds first, prefixes last.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had numbers that belong in the problem, but put them together the wrong way: a fraction turned over, multiplying instead of dividing, or adding where the difference counts. When the quantities are unfamiliar, nothing warns you right away.",
    why: [
      "Try an extreme case. Light from twice as far away has to take longer, not less. A higher frequency has to make shorter waves, because the next crest leaves before the last one has gotten far.",
      "The units can tell you too. Kilometers divided by kilometers per second give seconds. The other way around, you get something that isn't a time at all.",
    ],
    fix: "Before you trust a fraction, make one number much larger and ask which way the answer has to go.",
    always: "Make one number huge and see which way the answer goes.",
  },
  {
    id: "left-out", habit: "part", name: "Left one piece out",
    thinking: "One thing in the question did most of the work, and you built your answer on it. Something else was sitting quietly beside it: a second trip, a starting distance, a factor in the formula, or the direction of a motion. What you used does matter, but it wasn't everything.",
    why: [
      "Say you phone a friend on the Moon. Your question takes 1.3 seconds to get there, and that's right. But then the answer has to come back, so you wait 2.6 seconds.",
      "Or suppose someone tells you a field is 8 mV/m but doesn't say where. You couldn't calculate anything from that, because the place where it was measured is half of the information.",
    ],
    fix: "Go through the question once more and point at every number and every change in it. Did you use each one?",
    always: "Point at every number in the question. Did you use it?",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is a real part of the problem. But it's a number from halfway through, and it feels like the answer because it took some work to get there.",
    why: [
      "The unit often gives it away. If a question asks how far away an airplane is and your number is in microseconds, there's still a step to go.",
      "It can also be a matter of half and whole. When the echo of a radar pulse comes back after 200 microseconds, light has gone 60 km in that time. But the airplane isn't 60 km away, because the pulse went out and came back.",
    ],
    fix: "Say what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question again.",
  },
];

/** The speed of light, the strength of electricity 1/(4πε₀), and an electron, rounded as in the lesson. */
const C = 3e8, STRONG = 9e9, ONE = 1.6e-19;
const rad = (degrees: number) => (degrees * Math.PI) / 180;
/** All the digits with commas, for dividing two large numbers by eye: 446,000,000. */
const plain = (n: number) => Math.round(n).toLocaleString("en-US");
/** With one digit more, for a number that is used again in the next sum. Then that sum comes out as it is written. */
const mid = (x: number) => num(x, 4);
/** Below a fraction line a power of ten goes into brackets. */
const under = (x: number) => (num(x).includes("×") ? `(${num(x)})` : num(x));
/** "twice", "3 times", and "half" for a half. */
const fold = (n: number) => (n === 2 ? "twice" : n === 0.5 ? "half" : `${num(n)} times`);

/** How fast the rate of turning of the sight line changes, for a charge at the sideways place x(t), seen from the distance r. */
const turning = (x: (t: number) => number, r: number, t: number, h: number) => {
  const tip = (at: number) => x(at) / Math.hypot(r, x(at));
  return (tip(t + h) - 2 * tip(t) + tip(t - h)) / (h * h);
};

type Spot = readonly [along: number, across: number];
/** The field of one moving charge by the long law with all three parts, its rates of change taken from small steps. Light goes 1 in 1. */
function longLaw(path: (t: number) => Spot, you: Spot, now: number): Spot {
  const look = (t: number) => {
    let sent = t;
    for (let i = 0; i < 400; i++) { const [x, y] = path(sent); sent = t - Math.hypot(x - you[0], y - you[1]); }
    const [x, y] = path(sent), r = Math.hypot(x - you[0], y - you[1]);
    return { e: [(x - you[0]) / r, (y - you[1]) / r], r };
  };
  const h = 0.002, [a, b, c] = [look(now - h), look(now), look(now + h)];
  const part = (i: 0 | 1) => -(b.e[i] / b.r ** 2 + (b.r * (c.e[i] / c.r ** 2 - a.e[i] / a.r ** 2)) / (2 * h) + (c.e[i] - 2 * b.e[i] + a.e[i]) / (h * h));
  return [part(0), part(1)];
}

const PLANETS = [["Mars", [60, 75, 90, 120, 180, 210, 240, 300, 360], "A dust storm"], ["Venus", [45, 60, 90, 120, 180, 240], "A gap in the clouds"], ["Jupiter", [630, 720, 780, 840, 900], "A new storm"], ["Saturn", [1260, 1350, 1440, 1530], "A bright spot"], ["Mercury", [90, 120, 150, 180], "A flash"]] as const;
/** Whole numbers for the sides of a right triangle: across, up, and the long side. */
const TRIPLES = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 6, 10], [6, 8, 10], [8, 15, 17], [15, 8, 17], [12, 9, 15], [9, 12, 15], [24, 7, 25], [20, 21, 29], [21, 20, 29]] as const;

const ideas: Idea[] = [
  {
    id: "late-news", name: "News at the speed of light",
    spot: "Something happens far away, and the question asks when you notice, how far away it is, or where you see it.",
    teach: [
      "A friend sails around the world and mails you a postcard every day. Each card takes four days to arrive, so today you're reading what the sea was like four days ago. If the ship turned back yesterday, you'll go on reading about the old course for three more days. Nothing is wrong with the cards. They're just old.",
      "Every field sends cards like that, and they travel 300,000 km in a second, or 30 cm in a nanosecond (a billionth of a second). So you see a lamp 3 m away as it was 10 nanoseconds ago, the Moon as it was 1.3 seconds ago, and the Sun as it was 8 minutes ago. The age is always the distance divided by the speed of light.",
      "If you're waiting for an answer from over there, count the trip twice, because your question has to get there and the answer has to come back.",
      "A charge that glides steadily has a surprise for you. If it's a plus charge, its field where you are points away from where the charge is now, even though the news is old, because the law adds the change that should have happened in the meantime. And if the charge has been stopped, the field keeps pointing away from where it would have been by now, until news of the stop arrives.",
    ],
    see: {
      demo: { widget: "fastcharge" },
      guess: "Choose the sudden stop at 90% of light speed, and stop the clock 4 nanoseconds after it. Look at the field lines far outside. Do they point away from the wall, where the charge is now, or from somewhere else?",
      saw: "Far outside, they point away from a place more than 1 m behind the wall, where the charge would be if nothing had stopped it. News of the stop has only gotten 1.2 m so far. Inside a ball of that size the lines are already right, and it grows by 30 cm every nanosecond.",
    },
    plan: [
      "Which way does the news go, and is it one trip, or there and back?",
      "Divide the whole distance by the speed of light. Watch the units.",
      "What does the thing do in that time? If it's moving, it keeps moving.",
      "Is it about a steady charge that suddenly changes? Then compare the time since the change with the time the news needs.",
    ],
    say: {
      ask: "If the Sun vanished this very moment, what would we notice, and when?",
      points: ["Nothing at all for about 8 minutes", "The light that's already on its way still arrives", "No field of any kind, not even gravity, could tell us sooner", "After 500 seconds it's all over at once"],
      model: "For a little over 8 minutes we wouldn't notice anything. The light that left earlier is still on its way, and it keeps arriving as if nothing had happened. No field could tip us off, not even gravity, because no news travels faster than light. After 500 seconds the last of the light has gone by, and only then does it get dark.",
    },
    step: "News takes time",
    before: { lesson: "special-relativity", what: "why nothing carries news faster than light" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [planet, far, event] = r.pick(PLANETS), D = r.pick(far), T = D / 18;
          return {
            question: `Today ${planet} is ${num(D)} million km away, and light goes 300,000 km each second. ${event} appears there. How many minutes pass before a telescope on Earth can see it?`,
            right: { value: T, why: `To cover ${num(D)} million km, light needs ${num(D)},000,000 ÷ 300,000 = ${num(D / 0.3)} seconds, and that's ${num(T)} minutes.` },
            wrong: [
              { value: D / 0.3, why: `${num(D / 0.3)} is the time in seconds, and the question asks for minutes.`, mistake: "stopped-early", work: [`${num(D)},000,000 ÷ 300,000 = ${num(D / 0.3)}`] },
              { value: T / 1000, why: "You took the distance in kilometers and the speed in meters, so your time came out a thousand times too short.", mistake: "lost-units", work: [`${num(D)},000,000 ÷ 300,000,000 = ${num(D / 300)} s`, `${num(D / 300)} ÷ 60 = ${num(T / 1000)}`] },
              { value: 0.3 / D, why: "You divided the speed by the distance. That way, we'd see something sooner if it were farther away.", mistake: "upside-down", work: [`300,000 ÷ ${num(D)},000,000 = ${num(0.3 / D)}`] },
            ],
            typed: { unit: "min", hint: "Distance divided by speed gives you the time in seconds. Then turn it into minutes." },
            solution: [`The light has to cover ${num(D)} million km, at 300,000 km each second.`, `${num(D)},000,000 ÷ 300,000 = ${num(D / 0.3)} seconds.`, `There are 60 seconds in a minute, so that's ${num(D / 0.3)} ÷ 60 = ${num(T)} minutes.`],
            sense: `The Sun is 150 million km away, and its light takes a little over 8 minutes. ${D > 150 ? "This is farther, so it takes longer." : D < 150 ? "This is nearer, so it takes less." : "This is just as far."}`,
            // Another way: walk along with the light, minute by minute, and see where it gets.
            proof: () => { let gone = 0, n = 0; while (gone < D - 1e-9) { gone += 0.018; n++; } return n / 1000; },
          };
        }
        if (kind === 1) {
          const [thing, times] = r.pick([["space probe", [10, 12, 15, 20, 25, 30, 40, 50, 60, 75, 90]], ["spacecraft on its way to Jupiter", [5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 45]], ["probe near a comet", [5, 6, 8, 10, 12, 15, 20, 25]]] as const), T = r.pick(times);
          return {
            question: `The radio signal of a ${thing} takes ${T} minutes to reach the Earth. Radio waves go 300,000 km each second. How many million kilometers away is it?`,
            right: { value: 18 * T, why: `${T} minutes is ${num(60 * T)} seconds, and ${num(60 * T)} × 300,000 km is ${num(18 * T)} million km.` },
            wrong: [
              { value: 0.3 * T, why: `You multiplied by ${T} as if that were seconds. It's minutes, so there are 60 times as many seconds.`, mistake: "lost-units", work: [`${T} × 0.3 million km = ${num(0.3 * T)} million km`] },
              { value: 60 * T, why: `${num(60 * T)} is the time in seconds. In each of them the signal goes 300,000 km.`, mistake: "stopped-early", work: [`${T} × 60 = ${num(60 * T)}`] },
              { value: (60 * T) / 3e5, why: "You divided by the speed. A signal that travels longer comes from farther away, so multiply.", mistake: "upside-down", work: [`${num(60 * T)} ÷ 300,000 = ${num((60 * T) / 3e5)}`] },
            ],
            typed: { unit: "million km", hint: "Turn the minutes into seconds. How far does the signal get in each one?" },
            solution: [`${T} minutes is ${T} × 60 = ${num(60 * T)} seconds.`, "In each second the signal goes 300,000 km, which is 0.3 million km.", `${num(60 * T)} × 0.3 = ${num(18 * T)} million km.`],
            sense: `The Sun is 150 million km away, so this is ${num((18 * T) / 150, 2)} times as far as the Sun.`,
            proof: () => { let km = 0; for (let s = 0; s < 60 * T; s++) km += 3e5; return km / 1e6; },
          };
        }
        const d = r.pick([1.5, 3, 4.5, 6, 9, 12, 15, 18, 24, 30, 36, 45, 60, 75, 90]), T = d / 0.3;
        return {
          question: `Lightning strikes ${num(d)} km away, and a radio crackles because of the wave it sends out. How many microseconds (millionths of a second) does the wave take to reach the radio? Light goes 300,000 km each second.`,
          right: { value: T, why: `In a millionth of a second the wave goes 0.3 km, and ${num(d)} ÷ 0.3 = ${num(T)}.` },
          wrong: [
            { value: d * 0.3, why: "You multiplied. But the wave only covers 0.3 km in each microsecond, so it needs more microseconds than there are kilometers.", mistake: "upside-down", work: [`${num(d)} × 0.3 = ${num(d * 0.3)}`] },
            { value: T / 1000, why: "That's the time in milliseconds, or thousandths of a second. A microsecond is a thousand times shorter.", mistake: "lost-units", work: [`${num(d)} ÷ 300 = ${num(T / 1000)}`] },
          ],
          typed: { unit: "µs", hint: "How far does light get in one millionth of a second?" },
          solution: ["In one second the wave goes 300,000 km, so in a millionth of a second it goes a millionth of that, 0.3 km.", `It has ${num(d)} km to cover, so it needs ${num(d)} ÷ 0.3 = ${num(T)} microseconds.`],
          sense: `${d > 15 ? "Sound, if it got that far, would need" : "The thunder needs"} about ${num(d * 3, 2)} seconds to cover that distance. The radio wave gets there practically at once.`,
          proof: () => { let km = 0, n = 0; while (km < d - 1e-9) { km += 0.003; n++; } return n / 100; },
        };
      }
      if (level === 2) {
        if (r.chance(0.55)) {
          const v = r.pick([2, 3, 4]), D = r.pick([60, 75, 90, 120, 150, 180, 210, 240, 300, 360]), one = D / 0.3, far = (v / 100) * 2 * one, trouble = r.pick(["a deep hole ahead", "a steep slope ahead", "a field of sharp rocks ahead", "soft sand ahead"]);
          return {
            question: `A rover rolls across Mars at ${v} cm/s, and Mars is ${D} million km away. The camera shows ${trouble}, and the driver on Earth radios "stop" the moment the picture arrives. How many meters does the rover roll between taking the picture and getting the command?`,
            right: { value: far, why: `The picture takes ${num(one)} seconds to get here, and the command takes ${num(one)} seconds to get there. In ${num(2 * one)} seconds the rover rolls ${num(2 * one)} × ${v / 100} = ${num(far)} m.` },
            wrong: [
              { value: far / 2, why: "You counted one trip. But the picture is already old when it arrives, and then the command needs just as long again.", mistake: "left-out", work: [`${num(one)} s × ${v / 100} m/s = ${num(far / 2)} m`] },
              { value: 2 * one, why: `${num(2 * one)} is the time in seconds. The question asks how far the rover gets in that time.`, mistake: "stopped-early", work: [`2 × ${num(one)} = ${num(2 * one)}`] },
              { value: far * 100, why: "The speed is in centimeters per second, so this is the distance in centimeters.", mistake: "lost-units", work: [`${num(2 * one)} × ${v} = ${num(far * 100)}`] },
            ],
            typed: { unit: "m", hint: "How long does the picture take to get here? And how long does the command take to get there?" },
            solution: [`One trip is ${D} million km, and ${D},000,000 ÷ 300,000 = ${num(one)} seconds.`, "The picture has to come here and the command has to go there, so that's two trips.", `That means ${num(2 * one)} seconds go by on the rover between the two.`, `At ${v} cm/s, which is ${v / 100} m/s, it rolls ${num(2 * one)} × ${v / 100} = ${num(far)} m.`],
            sense: `The delay is ${num((2 * one) / 60)} minutes. That's why these rovers have to watch out for themselves.`,
            // Another way: let the two signals crawl along second by second, and move the rover with them.
            proof: () => { let at = 0; for (const trip of [D * 1e6, D * 1e6]) for (let left = trip; left > 1e-3; left -= 3e5) at += v / 100; return at; },
          };
        }
        const [thing, times] = r.pick([["an airplane", [80, 120, 160, 240, 300, 400, 500, 600, 800]], ["a ship", [20, 40, 60, 90, 100, 140, 200]], ["a rain cloud", [100, 180, 260, 360, 440, 520, 640]], ["the space station overhead", [2700, 2760, 2800, 2900, 3000]], ["a satellite", [4000, 4800, 5200, 5600]]] as const), t = r.pick(times), d = 0.15 * t;
        return {
          question: `A radar sends out a short pulse. The echo from ${thing} comes back ${num(t)} microseconds (millionths of a second) later. How many kilometers away is it? Light goes 0.3 km in a microsecond.`,
          right: { value: d, why: `In ${num(t)} microseconds the pulse goes ${num(t)} × 0.3 = ${num(2 * d)} km. That's there and back, so ${thing.replace(/^an? /, "the ")} is ${num(d)} km away.` },
          wrong: [
            { value: 2 * d, why: "That's the whole trip of the pulse, out and back again.", mistake: "stopped-early", work: [`${num(t)} × 0.3 = ${num(2 * d)} km`] },
            { value: t / 0.6, why: "You divided by the 0.3 km. The pulse goes 0.3 km in each microsecond, so multiply.", mistake: "upside-down", work: [`${num(t)} ÷ 0.3 = ${mid(t / 0.3)}`, `${mid(t / 0.3)} ÷ 2 = ${num(t / 0.6)}`] },
            { value: d / 1000, why: "A factor of a thousand got lost. In a microsecond the pulse goes 0.3 km, not 0.3 m.", mistake: "lost-units", work: [`${num(d / 1000)} km would be only ${num(d)} m`] },
          ],
          typed: { unit: "km", hint: "How far does the pulse go in this time? And how much of that is the distance?" },
          solution: [`In ${num(t)} microseconds the pulse covers ${num(t)} × 0.3 = ${num(2 * d)} km.`, `It had to go out to ${thing.replace(/^an? /, "the ")} and come back, so this is twice the distance.`, `${num(2 * d)} ÷ 2 = ${num(d)} km.`],
          sense: thing === "an airplane" ? "Airports watch the sky this way out to about 100 km, and long-range radars see much farther." : thing.includes("sat") || thing.includes("station") ? "Low satellites fly at a few hundred kilometers, so that fits." : "Ships and clouds show up on a radar within a hundred kilometers or so, and that fits.",
          // Another way: send the pulse on its way in small steps, turn it around at the place claimed, and look at the clock.
          proof: () => solve((at) => { let x = 0, way = 1, time = 0; do { x += (way * at) / 500; time += at / 500 / 0.3; if (x > 0.999 * at) way = -1; } while (x > 0.001 * at); return time - t; }, 1, 2000),
        };
      }
      const percent = r.pick([20, 30, 40, 50, 60, 70, 80, 90]), b = percent / 100;
      if (r.chance(0.5)) {
        const d = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30]), light = d / Math.sqrt(1 - b * b), back = b * light;
        return {
          question: `A charge flies along a straight line at ${percent}% of the speed of light. Right now it's exactly beside you, ${d} m away, but you see it farther back on its line. How many meters farther back?`,
          right: { value: back, why: `The light reaching you now came a slanted distance of ${mid(light)} m. Meanwhile the charge went ${b} times as far, ${num(back)} m.` },
          wrong: [
            { value: b * d, why: `You let the light come straight across, ${d} m. But it set out before the charge was beside you, so its path is slanted and longer.`, mistake: "left-out", work: [`${b} × ${d} = ${num(b * d)} m`] },
            { value: light, why: "That's how far the light came. The question is how far the charge went in the meantime.", mistake: "stopped-early", work: [`√(${d * d} ÷ ${num(1 - b * b, 4)}) = ${mid(light)} m`] },
            { value: (b * d) / Math.sqrt(1 + b * b), why: `You took the ${d} m for the slanted side. But the slanted side is the path of the light, and it's the longest of the three.`, mistake: "upside-down", work: [`${num(1 + b * b, 4)} r² = ${d * d}`, `r = ${mid(d / Math.sqrt(1 + b * b))} m, and ${b} r = ${num((b * d) / Math.sqrt(1 + b * b))} m`] },
          ],
          typed: { unit: "m", hint: `Call the distance the light came r. In the same time the charge goes ${b} r. Those two and the ${d} m make a right triangle.` },
          solution: [
            "The light left the charge earlier, before it was beside you. Call the distance this light came r.",
            `In the same time the charge went ${b} r along its line.`,
            `The ${d} m across, the ${b} r along the line and the slanted r form a right triangle: r² = ${d}² + (${b} r)².`,
            `So ${num(1 - b * b, 4)} r² = ${d * d}, and r = √(${d * d} ÷ ${num(1 - b * b, 4)}) = ${mid(light)} m.`,
            `The charge went ${b} × ${mid(light)} = ${num(back)} m, so that's how far back you see it.`,
          ],
          sense: "The faster the charge, the farther back you see it. At a small speed the two places are almost the same.",
          // Another way: try moments of the past until the light sent then would arrive just now.
          proof: () => b * solve((ago) => ago - Math.hypot(d, b * ago), 0, 200),
        };
      }
      const R = r.pick([3, 4.5, 6, 7.5, 9, 12, 15]), need = R / 0.3, since = r.pick([4, 5, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60]), late = since > need, beyond = b * 0.3 * since;
      if (Math.abs(since / need - 1) < 0.2 || since > 2.5 * need) return null;
      const guess = `Away from a point ${num(beyond)} m beyond P`, there = "Away from P, where it stopped", seen = "Away from a point before P, where it was a little earlier";
      return {
        question: `A proton flies along a straight line at ${percent}% of the speed of light, until a small block at the point P stops it all at once. You stand ${num(R)} m from P, off to the side. It's now ${since} nanoseconds after the stop, and light goes 0.3 m in a nanosecond. Which way does the proton's field point where you are?`,
        right: late
          ? { text: there, value: there, why: `News of the stop needs ${num(R)} ÷ 0.3 = ${num(need)} nanoseconds to reach you, and ${since} have passed. So it's here, and the field is that of a charge at rest at P.` }
          : { text: guess, value: guess, why: `News of the stop needs ${num(need)} nanoseconds, and only ${since} have passed. So your field still belongs to a proton that flies on, and by now it would be ${b} × 0.3 × ${since} = ${num(beyond)} m beyond P.` },
        wrong: [
          late
            ? { text: guess, value: guess, why: `That was true until the news came. But that took ${num(need)} nanoseconds, and now it's ${since}.`, mistake: "left-out", work: [`${b} × 0.3 × ${since} = ${num(beyond)} m`] }
            : { text: there, value: there, why: `You can't know about the stop yet. The news needs ${num(need)} nanoseconds, and only ${since} have passed.`, mistake: "instant-news" },
          { text: seen, value: seen, why: late ? "What the proton sent before the stop has already gone past you." : "Your eye would still see it there. But for a steady charge, the other parts of the law bring the old direction up to date.", mistake: "left-out" },
        ],
        solution: [
          `First find the age of the news. It has to cover ${num(R)} m, and ${num(R)} ÷ 0.3 = ${num(need)} nanoseconds.`,
          `It's been ${since} nanoseconds since the stop, so news of it ${late ? "has reached you" : "hasn't reached you yet"}.`,
          ...(late
            ? ["What you feel now was sent by a proton at rest, so only the ordinary field is left.", "That points straight away from the proton, so away from P."]
            : ["Your field still comes from the steady flight. For a steady charge, it points away from where the charge would be now.", `Without the block, that's ${b} × 0.3 m × ${since} = ${num(beyond)} m beyond P.`]),
        ],
        sense: "In between there's a short moment when the field jerks from one direction to the other. That jerk is the radiation.",
        // Another way: the long law with all three parts, worked out in small steps. Follow its arrow back to the line.
        proof: () => {
          const you = [0, need] as const, [ex, ey] = longLaw((t) => [t < 0 ? b * t : 0, 0], you, since), from = you[0] - (ex / ey) * you[1];
          return Math.abs(from * 0.3) < 0.02 * beyond ? there : Math.abs(from * 0.3 - beyond) < 0.02 * beyond ? guess : seen;
        },
      };
    },
  },
  {
    id: "what-radiates", name: "Only a change of velocity sends waves", concept: true,
    spot: "The question asks which charge gives off light, when it does, or why something doesn't.",
    teach: [
      "Imagine gliding across the ice with a rope tied to your belt, trailing straight behind you. As long as you glide steadily, the rope follows quietly. But start, stop or swerve, and a wiggle runs along it. The rope is there all the time, and the wiggle is the news of a change.",
      "The field of a charge is like many ropes, one in every direction. If the charge is at rest, the field stays with it, and if the charge glides, the field glides along. Only when the velocity changes does the field far out have to be corrected, and that correction runs outward at the speed of light. That's radiation.",
      "Velocity has a size and a direction, so there are three ways to change it: go faster, go slower, or go around a curve. All three make waves.",
      "Finally, look at all the charges together. If plus and minus shake together, or if for each charge that turns there's another that makes up for it, the waves cancel and nothing leaves.",
    ],
    see: {
      demo: { plot: "kick" },
      guess: "The charge is jerked sideways. It speeds up until 2 billionths of a second, and then it slows down, so at 2 it's moving fastest. Does the field that belongs to this moment have its peak, or is it zero? You're 3 m away, so it reaches you at 12.",
      saw: "At 12 the field crosses zero. The charge sends nothing at its fastest moment, because just then its velocity isn't changing. The two peaks belong to the start and the stop.",
    },
    plan: [
      "Name the charges. Is there more of one kind, or do plus and minus move together?",
      "Is the velocity changing, in size or in direction? If it's at rest or steady, there are no waves.",
      "If there are many charges, ask whether the whole picture changes, or whether each one just takes the place of another.",
      "Where are you? Motion straight toward you doesn't turn your line of sight.",
    ],
    say: {
      ask: "Why does a radio crackle when you switch a lamp on or off, but not while the lamp is running on its battery?",
      points: ["While it's on, the electrons drift along steadily", "Steady motion sends out no waves", "Switching starts or stops them suddenly", "A sudden change of velocity sends a pulse, and the radio picks it up"],
      model: "While the lamp is running on its battery, the electrons drift along at a steady rate, and steady motion sends nothing out. When I flip the switch, they start or stop all at once. That's a big change of velocity in a very short time, so a pulse of radiation goes out in all directions, and the radio picks it up as a crackle.",
    },
    step: "What the simple law tells us",
    before: { lesson: "kinds-of-force", what: "what an electric field is, and the field of a charge at rest" },
    make: fromCases({
      1: [
        (r) => {
          const thing = r.pick(["A charged balloon sticks to a wall", "A metal ball with a large charge sits on a glass stand", "A rubbed comb lies on the table, attracting bits of paper", "A charged speck of dust floats at rest in a sealed jar"]);
          return {
            question: `${thing}. Does its charge give off radiation, such as light or radio waves?`,
            right: ["No, because nothing about it changes", "The field stays around the charge. Only a change of velocity would send something out."],
            wrong: [["Yes, because a charge sends out its field", "Being charged gives it a field. But that field stays where it is and carries nothing away.", "field-or-wave"], ["Yes, but too little for us to notice", "Not even a little. If it sent out energy day after day, where would that energy come from?", "field-or-wave"]],
            solution: ["The charge is at rest, and it stays at rest.", "So the direction and the distance to it never change, and only the first part of the law is left, the ordinary field.", "That field pushes and pulls on things nearby, but nothing leaves."],
            sense: "Anything that glows needs a supply of energy, and a charge at rest has none.",
            because: "Come back tomorrow and everything looks exactly the same, so no energy can have left in the meantime.",
          };
        },
        (r) => {
          const [who, v] = r.pick([["An electron", "2,000 km/s"], ["An electron", "half the speed of light"], ["A proton", "20,000 km/s"], ["A bare iron nucleus", "nine tenths of the speed of light"], ["A charged grain of dust", "30 km/s"]] as const);
          return {
            question: `${who} coasts in a straight line through empty space, far from everything. Its speed stays at ${v}. What does it give off?`,
            right: ["Nothing, because its velocity is steady", "There's no start, no stop and no curve, so nothing shakes its field loose."],
            wrong: [["Light, because it's moving so fast", "Speed alone does nothing. To someone flying along beside it, it's at rest.", "speed-makes-light"], ["Light, because a charge always gives off some", "The charge gives it a field, and that field travels along with it. Nothing breaks loose.", "field-or-wave"]],
            solution: ["There's only one thing to ask: is the velocity changing?", "It goes straight ahead at a steady speed, so neither the size nor the direction changes.", "Without a change of velocity there's no radiation. It could coast like this for a billion years."],
            sense: "If it did give off light, it would lose energy and slow down without anything pushing against it.",
            because: `Fly along beside it at ${v}. To you it's at rest, and a charge at rest doesn't shine. Whether there's light can't depend on who's looking.`,
          };
        },
        (r) => {
          const yes = r.pick(["An electron stopped by a metal plate", "An electron swinging up and down in a wire", "An electron that a magnet bends into a curve", "A proton being pushed to a higher speed"]);
          const steady = r.pick(["An electron gliding along at a steady half of light speed", "A proton flying straight ahead at a steady 10,000 km/s", "A fast ion coasting straight ahead between the stars"]), rest = r.pick(["A highly charged ball on a glass stand", "A charged balloon hanging still", "An electron floating at rest in a trap"]);
          return {
            question: "Which of these gives off radiation?",
            right: [yes, "Its velocity is changing, and that's all it takes."],
            wrong: [[steady, "It's fast, but nothing about its motion changes.", "speed-makes-light"], [rest, "It has a field, but the field stays where it is.", "field-or-wave"]],
            solution: ["Go through the three, and each time ask whether the velocity is changing.", "The one that glides keeps its speed and direction, and the one at rest stays at rest.", `That leaves this one: ${yes.charAt(0).toLowerCase()}${yes.slice(1)}. Whether it speeds up, slows down or goes around a curve, that's an acceleration.`],
            sense: "It doesn't matter here how large the charge is or how fast it goes. Only the change counts.",
            because: "The other two look the same from one second to the next, apart from where they are. Only here does something happen to the motion, so only here does the field have anything new to tell.",
          };
        },
        (r) => {
          const s = r.pick([3, 5, 10, 60]), who = r.pick(["A charged ball", "An electron", "A proton"]);
          return {
            question: `${who} is at rest. It gets a short push, coasts for ${s} seconds at a steady speed, and is stopped again. When does it send out waves?`,
            right: ["Twice: during the push and during the stop", "Those are the two times when its velocity changes."],
            wrong: [[`During all of the ${s} seconds, as long as it moves`, "While it coasts, its velocity doesn't change, so it sends nothing.", "speed-makes-light"], ["Only during the stop", "The stop does count. But getting it up to speed changes its velocity too.", "left-out"]],
            solution: ["Split the story into three parts: the push, the coasting and the stop.", "During the push the velocity grows, and during the stop it goes back to zero. Both are accelerations.", "In between, the velocity is steady and nothing is sent."],
            sense: "Someone far away would receive two short pulses with silence in between, and could tell from the gap how long it coasted.",
            because: "Play the film backward. The stop turns into the push and the push into the stop, so if one of them makes waves, both have to.",
          };
        },
      ],
      2: [
        (r) => {
          const kv = r.pick([30, 50, 80, 100]);
          return {
            question: `In an X-ray tube, ${kv},000 volts pull electrons across a gap, and at the end they slam into a metal plate. Where do the X-rays come from?`,
            right: ["From the plate, where the electrons are stopped", "They lose all their speed there within about a hundredth of a millimeter, and that's a huge acceleration."],
            wrong: [["From the end of the gap, where they are fastest", "Being fast makes no waves. The big change only comes when they hit the metal.", "speed-makes-light"], ["From the whole gap, because they are always charged", "They're always charged, but strong radiation takes a sharp change of velocity.", "field-or-wave"]],
            solution: ["Look for the place where the velocity changes most sharply.", "In the gap the electrons speed up over a few centimeters. In the metal they stop within about a hundredth of a millimeter.", "They lose the same speed over a distance that's thousands of times shorter, so the acceleration there is thousands of times larger.", "The field copies the acceleration, so the X-rays come from the plate."],
            sense: "The tube is built with this in mind. The plate is tilted, so that the rays can get out at the side.",
            because: "Take the plate away and let the electrons fly on, and the X-rays are gone, even though the electrons are just as fast.",
          };
        },
        (r) => {
          const thing = r.pick(["A flashlight", "A small lamp on a car battery", "A toy light with two batteries"]);
          return {
            question: `${thing} runs on a steady current, and an AM radio is sitting beside it. When can the wires of the lamp make the radio crackle?`,
            right: ["When the lamp is switched on or off", "That's when the electrons start or stop suddenly. In between they drift along steadily."],
            wrong: [["All the time while the current flows", "The electrons do move, but on average they drift steadily, and steady motion sends out nothing.", "speed-makes-light"], ["Never, because a battery makes no waves", "A steady battery current doesn't. But switching it is a sudden change, and that's enough.", "left-out"]],
            solution: ["While the lamp is on, the current is steady, and the electrons drift along at the same rate all the time.", "A steady current has a steady field around it, and nothing leaves.", "Switching on or off changes the current in a tiny moment, and that's a sharp acceleration of all these electrons together.", "It sends out a short pulse, which the radio turns into a crackle."],
            sense: "Lightning does the same thing on a large scale. You hear it on the radio long before the thunder.",
            because: "If a steady current sent out waves, every wire on a battery would be a radio station, and no receiver could hear anything else.",
          };
        },
        (r) => {
          const [ring, km] = r.pick([["storage ring", 0.3], ["storage ring", 0.8], ["circular tunnel", 2], ["vacuum pipe bent into a circle", 0.5]] as const);
          return {
            question: `Bunches of electrons race at a steady speed through a ${ring}, ${km} km around. Magnets hold them on the curve. Do they give off radiation?`,
            right: ["Yes, because their direction keeps changing", "Going around a curve is an acceleration, even at a steady speed."],
            wrong: [["No, because their speed is steady", "The speed is steady, but the velocity isn't. Its direction changes at every moment.", "left-out"], ["Yes, because they are nearly as fast as light", "On a straight line they'd give off nothing at that speed. It's the curve that does it.", "speed-makes-light"]],
            solution: ["Velocity has a size and a direction.", "The size stays the same here, but the magnets keep turning the direction.", "That's an acceleration toward the middle of the ring, so the electrons radiate. The energy they lose has to be given back to them on every trip around."],
            sense: "Laboratories build rings like this on purpose. They're among the brightest X-ray sources there are.",
            because: "Seen from the side, in the plane of the ring, an electron on a circle swings back and forth just like the electrons in an antenna, and those certainly send.",
          };
        },
        (r) => {
          const thing = r.pick(["wooden spoon", "stone", "bottle of water", "rubber ball", "book"]);
          return {
            question: `You shake a ${thing} as fast as you can. It's full of charges, billions of billions of them. Why doesn't that make any radiation, not even very weak radiation?`,
            right: ["Because the fields of plus and minus cancel", "Both kinds shake together. Each plus sends its wave, and each minus sends the same wave upside down, so the sum is zero."],
            wrong: [["Because a hand is far too slow to make radiation", "Slow shaking makes long, weak waves, but it does make them, by the same law. A stone with a charge on it would send some. Here there's nothing at all.", "own-kind"], ["Because only electrons can send out waves", "A plus charge radiates by the same law. It's just that here everything cancels.", "own-kind"]],
            solution: ["Every charge in it is accelerated, so each one sends out a wave.", "The field is proportional to the charge q, so for a minus charge it's upside down.", "Every small piece has as much plus as minus, and it all moves the same way.", "So the waves cancel in pairs, and nothing is left."],
            sense: "Take away one electron in a trillion and shake again, and you'd get a wave, though a very weak one at such a low frequency.",
            because: "Far away, the total field is the field of the total charge that's moving, and that total is zero.",
          };
        },
        (r) => {
          const what = r.pick(["antenna of a radio station", "short antenna of a walkie-talkie", "antenna on a ship"]);
          return {
            question: `In the ${what}, the electrons swing up and down. They're fastest in the middle of the swing, and at each end they stop for a moment. Which part of the swing sends the strongest field?`,
            right: ["The ends, where they turn around", "That's where the velocity changes most quickly, from up to down. In the middle it hardly changes for a moment."],
            wrong: [["The middle, where they are fastest", "In the middle they've just stopped speeding up and haven't started to slow down, so the acceleration is zero.", "speed-makes-light"], ["All parts alike, since they are always charged", "The charge stays the same, but the field copies the acceleration, and that comes and goes.", "field-or-wave"]],
            solution: ["The field copies the acceleration, not the velocity.", "In a swing the acceleration is ω² times the distance from the middle, and it points back toward the middle.", "So it's largest at the two ends and zero in the middle.", "The strongest field, up or down, is sent when the electrons turn around."],
            sense: "Shake your hand quickly back and forth with a loose ring on your finger. You feel the ring most at the two ends, where your hand turns around.",
            because: "Draw a graph of the speed over time. Where the curve is highest it's level, so right there the speed isn't changing.",
          };
        },
      ],
      3: [
        (r) => {
          const thing = r.pick(["A ring that's evenly charged all the way around spins steadily like a wheel", "A round, evenly charged disk turns steadily on its axis", "A steady current flows around and around in a circular coil with no resistance"]);
          return {
            question: `${thing}. Every bit of charge goes in a circle, so every bit is accelerated. Does the whole thing send out waves?`,
            right: ["No, because each bit is replaced by the next one", "The picture of all the charges together never changes, and their waves cancel exactly."],
            wrong: [["Yes, since each bit radiates and the waves add up", "Each bit does send a wave. But they come from different points of the circle, and as arrows they add up to nothing.", "sizes-only"], ["No, because going around steadily is no acceleration", "It is one, because the direction changes. A single electron on a circle does radiate.", "left-out"]],
            solution: ["Take one bit alone. It's going around a curve, so it sends out a wave.", "The bit on the opposite side does the same, but its acceleration points the other way at every moment.", "Go through all the bits of an even ring, and for each push there are others that make up for it.", "Seen as a whole, nothing changes. There's always the same charge at every place, and a steady current has a steady field."],
            sense: "The strong magnets in hospitals carry a current like this for years and lose hardly any of it.",
            because: "Take two photographs at different times. If the charge is even, nobody can tell them apart, so the field can't either.",
          };
        },
        (r) => {
          const thing = r.pick(["A round balloon with an even charge on its skin", "A ball-shaped cloud of electrons", "A charged soap bubble"]);
          return {
            question: `${thing} swells and shrinks quickly, evenly on all sides, so all its charges rush out and in. Does it send out waves?`,
            right: ["No, every sideways motion has an opposite one", "Draw your line of sight to its center. What moves up on one side of it is matched by what moves down on the other."],
            wrong: [["Yes, because all its charges are accelerated", "They are. But the sideways parts come in pairs that point opposite ways, and those fields cancel.", "sizes-only"], ["Yes, since the field outside gets stronger and weaker", "Outside, a round ball of charge has the same field as if all of it sat at the center, whatever its size. So nothing changes there.", "field-or-wave"]],
            solution: ["Only sideways motion counts for you, so split each motion into a part along your line of sight and a part across it.", "The parts along the line do nothing.", "The parts across come in equal pairs, up on the upper side and down on the lower side.", "They're opposite at every moment, so they cancel. Nothing leaves, even though every single charge is being shaken."],
            sense: "To send a wave, the charge as a whole has to move to one side, like the electrons in a rod.",
            because: "Which way would the field of such a wave point? The ball looks the same from all sides, so no sideways direction is better than any other.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), v = r.pick(["30 km/s", "a tenth of the speed of light", "half the speed of light"]), [thing, short] = r.pick([["charged ball", "ball"], ["charged dust grain", "dust grain"], ["trapped proton", "proton"]] as const);
          return {
            question: `A ${thing} is at rest in space. ${who} flies past it in a spaceship, in a straight line and always at ${v}. Seen from the ship, the charge rushes by at this speed. Does ${who} receive radiation from it?`,
            right: ["No, because its velocity stays the same", "Seen from the ship, it moves fast but steadily. Steady motion gives no radiation, no matter who's looking or how fast it is."],
            wrong: [["Yes, because seen from the ship the charge moves", "It moves, but its velocity stays the same, and motion alone sends nothing.", "speed-makes-light"], ["Yes, because every charge gives off some light", "It has a field, and the ship can feel it. But this field stays with the charge.", "field-or-wave"]],
            solution: ["Seen from the ship, the charge glides past in a straight line at a steady speed.", "Its velocity doesn't change, so there's no radiation field.", "As the ship passes, the ordinary field grows and fades again, but no energy leaves the charge for good."],
            sense: `If ${who} fires the engines, the ship's own charges are accelerated, but the ${short} still sends nothing.`,
            because: "Someone sitting beside the charge sees it at rest and knows that it's losing no energy. And a charge that loses nothing can't shine for anybody else.",
          };
        },
        (r) => {
          const atom = r.pick(["a hydrogen atom", "an atom"]);
          return {
            question: `Picture ${atom} as a tiny solar system, with an electron in a circular orbit at a steady speed. What would the law of radiation say about it?`,
            right: ["It would radiate and soon fall into the nucleus", "A circle is an acceleration, and the waves would carry off its energy in far less than a second. So atoms can't work like this."],
            wrong: [["Nothing special, because its speed is steady", "The speed is steady, but the direction changes all the time, and very quickly.", "left-out"], ["It would shine forever and stay just as it is", "A resting field costs nothing, but a wave takes energy with it, and that has to come from the electron's motion.", "field-or-wave"]],
            solution: ["Going around a curve is an acceleration, so by the law the electron has to radiate.", "Radiation carries energy away for good, so the electron would lose energy.", "It would spiral closer and closer to the nucleus. If you calculate it, that takes about a hundredth of a billionth of a second.", "Real atoms last, so something in this picture is wrong. That was one of the reasons for quantum mechanics."],
            sense: "The atoms in your hand have been around since long before the Earth was made, so the little solar system has to be wrong.",
            because: "In the big rings at laboratories, electrons on a circle really do lose energy like this, and machines have to make up for it.",
          };
        },
        (r) => {
          const [a, b, c] = r.shuffle(PEOPLE), way = r.pick(["back and forth along a line that points at", "in a rod that points straight at"]);
          return {
            question: `Far from everything, an electron swings ${way} ${a}. ${b} watches from the side, equally far away, and ${c} from the opposite side, twice as far. Who receives a wave?`,
            right: [`${b} and ${c}, but not ${a}`, `Seen by ${a}, the electron never moves sideways, so the direction to it never turns.`],
            wrong: [["All three, because the electron is accelerated", `It is accelerated. But only sideways motion counts, and ${a} sees none.`, "every-direction"], [`Only ${a}, because it swings that way`, "It's the other way around. Motion straight toward you leaves your line of sight where it is.", "wrong-share"]],
            solution: ["For each of them, ask how the arrow that points at the electron moves.", `For ${a} the electron only gets a little nearer and farther. The arrow doesn't turn, so there's no radiation.`, `For ${b} the arrow turns back and forth with every swing. For ${c} it does the same, but only half as much, because of the distance.`],
            sense: `${c} gets half the field that ${b} gets, because the angle is half as large.`,
            because: `Which way would the field at ${a}'s place point? It has to lie across the line of sight, but every sideways direction is as good as any other, so it has to be zero.`,
          };
        },
        (r) => {
          const f = r.pick(["100 million", "a billion", "a trillion"]);
          return {
            question: `Two tiny balls of the same mass are shaken in the same way, ${f} times a second. One is charged and the other isn't. Which one takes more work to keep going?`,
            right: ["The charged one, because it sends out waves", "The waves carry energy away, and that energy has to come from whoever is doing the shaking."],
            wrong: [["Neither one, because both have the same mass", "The mass isn't all that counts. The charged one is also sending something out, all the time.", "left-out"], ["Neither one, because a field costs nothing", "A field that stays with its charge costs nothing. But a wave leaves, and it takes energy with it.", "field-or-wave"]],
            solution: ["Without friction, shaking a neutral ball costs nothing on average, because whatever you put in, you get back in the other half of the swing.", "The charged ball is accelerated, so it sends out waves, and they never come back.", "Their energy has to come from somewhere, and there's nobody else around. The hand that does the shaking has to work harder."],
            sense: "A radio station pays for this every month. Its generator has to push against the field that the antenna itself makes.",
            because: "Stop pushing, and a neutral ball on a perfect spring would swing forever, while the charged one would slowly come to rest.",
          };
        },
      ],
    }),
  },
  {
    id: "copy-of-acceleration", name: "The field copies the acceleration",
    spot: "The question tells you how a charge is shaken or stopped (how far, how often, how suddenly) and asks how strong its radiation is.",
    teach: [
      "Put a finger on a table and move it back and forth by the width of your hand. Slowly, it's easy. Now cover the same distance ten times as often. Your arm has to work very hard, even though your finger gets no farther than before. What you feel in your arm is the acceleration, and that's what the field copies.",
      "Now with numbers. Say a charge swings by 1 cm. At twice the frequency it covers the same distance in half the time, so it's twice as fast. And it reaches that doubled speed in half the time. So the acceleration is 2 × 2 = 4 times as large, and at ten times the frequency it's 100 times. As a formula, a = ω² x, where ω is 2π times the number of swings in a second.",
      "The size of the swing counts only once. If a charge swings twice as far at the same frequency, everything doubles: the speed, the acceleration and the field.",
      "Put it all together and you get E = q a / (4πε₀ c² r). In numbers, that's 9 × 10⁹ times the charge, times the acceleration, divided by 9 × 10¹⁶ and by the distance. A charge that stops very suddenly has a huge a, and that's how X-rays are made.",
    ],
    see: {
      demo: { plot: "shmrates" },
      guess: "At ω = 1 the greatest acceleration is 1. Raise ω to 1.5 and leave the size of the swing alone. Does the acceleration go up to 1.5, or higher?",
      saw: "The position still goes from −1 to 1. The velocity reaches 1.5, and the acceleration 2.25, which is 1.5 × 1.5. The field of a charge that swings like this copies the third curve.",
    },
    plan: [
      "First find the sideways acceleration. For a swing it's ω² x, with ω = 2π × swings per second.",
      "For a stop or a start, it's the change of speed divided by the time it takes.",
      "Then E = q a / (4πε₀ c² r). If you're comparing, you only need the factors that change.",
      "Is the question about the field or the energy? For the energy, square at the end.",
    ],
    say: {
      ask: "Two electrons swing equally far, one of them three times as often. Why is its field nine times as strong, and not three times?",
      points: ["The field copies the acceleration, not the distance", "Three times the frequency means three times the speed", "It also gains that speed in a third of the time", "Three times three makes nine"],
      model: "The field doesn't care how far the electron goes, because it copies the acceleration. The quick one covers the same distance in a third of the time, so it's three times as fast. It also gains and loses that speed in a third of the time. Three times the change in a third of the time is nine times the acceleration, and so nine times the field.",
    },
    step: "Where the simple law comes from",
    before: { lesson: "harmonic-oscillator", what: "why the largest acceleration of a swing is ω² times its size" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [who, base, unit] = r.pick([["The electrons in an antenna swing", [1, 2, 3, 5, 10, 20, 50], "million times a second"], ["An electron in a gas swings", [200, 300, 400, 500], "trillion times a second"], ["The electrons in a wire swing", [50000, 60000, 100000, 200000], "times a second"]] as const), f = r.pick(base), kind = r.int(0, 2);
        if (kind < 2) {
          const n = r.pick([2, 3, 4, 5, 10]), slower = kind === 1, w = slower ? 1 / n : n;
          if (slower && n > 5) return null;
          const [f1, f2] = slower ? [f * n, f] : [f, f * n];
          return {
            question: `${who} back and forth ${num(f1)} ${unit}. Then the frequency is changed to ${num(f2)} ${unit}, and ${who.startsWith("An") ? "it swings" : "they swing"} just as far as before. How many times as strong as before is the radiation field you receive?`,
            right: { value: w * w, why: `${capital(slower ? (n === 2 ? "half the frequency" : `a frequency ${n} times lower`) : `${fold(n)} the frequency`)} makes the acceleration ${n} × ${n} = ${n * n} times ${slower ? "smaller" : "larger"}, and the field copies it.` },
            wrong: [
              { value: w, why: `One factor of ${n} is right, for the speed. But the charge also gains this speed in ${slower ? `${fold(n)} the time` : n === 2 ? "half the time" : `1/${n} of the time`}.`, mistake: "rhythm-once", work: [slower ? `1 / ${n} = ${num(w)}` : `${capital(fold(n))} the frequency, ${fold(n)} the field`] },
              { value: 1, why: "The distance is the same, but the field doesn't copy the distance. It copies the acceleration.", mistake: "rhythm-once" },
              { value: w ** 4, why: "That's how the energy changes. The field itself goes as the square of the frequency.", mistake: "field-for-energy", work: [`${num(w * w)} × ${num(w * w)} = ${num(w ** 4)}`] },
              { value: 1 / (w * w), why: "The fraction is upside down. Faster shaking makes a stronger field, and slower shaking a weaker one.", mistake: "upside-down" },
            ],
            typed: { unit: "times", hint: "It's the same distance at a new frequency. How many times as fast is the charge now, and how long does it have to gain that speed?" },
            solution: [`The frequency changes by the factor ${num(f2)} / ${num(f1)} = ${num(w)}.`, `The distance stays the same, so the speed changes by the same factor ${num(w)}. The charge gains it in ${slower ? "a longer" : "a shorter"} time, and that brings the factor in once more.`, `The field copies the acceleration: ${num(w)} × ${num(w)} = ${num(w * w)}.`],
            sense: slower ? "Slow shaking hardly radiates at all. That's why the wires in your walls, at 50 or 60 swings a second, are such poor senders." : "That's why a high frequency counts for so much, and why radio began with very quick sparks.",
            proof: () => slope((t) => slope((u) => Math.cos(w * u), t, 1e-3), 0, 1e-3) / slope((t) => slope((u) => Math.cos(u), t, 1e-3), 0, 1e-3),
          };
        }
        const n = r.pick([2, 3, 4, 5, 6, 8]), more = r.chance(0.5);
        return {
          question: more ? `${who} back and forth ${num(f)} ${unit}. Now ${who.startsWith("An") ? `there are ${n} such electrons side by side, and they all swing` : `there are ${fold(n)} as many of them, and they all swing`} in step, just as far and just as often. How many times as strong is the field you receive?` : `${who} back and forth ${num(f)} ${unit}. The frequency stays the same, but now ${who.startsWith("An") ? "it swings" : "they swing"} ${fold(n)} as far. How many times as strong is the field you receive?`,
          right: { value: n, why: more ? "Each one makes its own field, they all push the same way at the same time, and fields add." : `The acceleration ω² x is proportional to the size x of the swing, so it's ${fold(n)} as large.` },
          wrong: [
            { value: n * n, why: more ? "That's what happens to the energy. The fields themselves just add." : "It's the frequency that gets squared. The size of the swing counts only once.", mistake: "field-for-energy", work: [`${n} × ${n} = ${n * n}`] },
            { value: 1, why: more ? "The frequency is the same, but there are more charges, and each one adds its own field." : "The frequency is the same, but the electrons now have to cover more distance in the same time, so they're accelerated more.", mistake: "left-out" },
            { value: 1 / n, why: "The fraction is upside down. The field gets stronger here, not weaker.", mistake: "upside-down" },
          ],
          typed: { unit: "times", hint: more ? "Each electron makes its own field, as if the others weren't there. Then the fields add." : "Use a = ω² x. Which part of it has changed?" },
          solution: more ? ["The field of each electron is the same as before.", `They swing in step, so at every moment all these fields point the same way, and ${n} equal arrows in a line add up to ${n} times the length.`] : ["The largest acceleration of a swing is ω² x.", `ω hasn't changed, and x is ${fold(n)} as large. So the acceleration is ${fold(n)} as large, and so is the field.`],
          sense: `The energy that arrives goes as the square, so it's ${n * n} times as much.`,
          proof: () => { const x = (size: number) => (t: number) => size * Math.cos(t); return more ? Array.from({ length: n }, () => turning(x(1), 1e6, 0, 1e-3)).reduce((a, b) => a + b) / turning(x(1), 1e6, 0, 1e-3) : turning(x(n), 1e6, 0, 1e-3) / turning(x(1), 1e6, 0, 1e-3); },
        };
      }
      if (level === 2) {
        const d = r.pick([0.5, 1, 2, 4, 5, 10]);
        if (r.chance(0.5)) {
          const f = r.pick([3, 4, 5, 6, 7, 8]), x = r.pick([1, 2, 3, 5]), w = 2 * Math.PI * f * 1e14, a = w * w * x * 1e-13, ratio = (a * d) / C ** 2, plain = ((f * 1e14) ** 2 * x * 1e-13 * d) / C ** 2;
          return {
            question: `An electron swings sideways by ${num(x * 1e-13)} m, ${num(f * 1e14)} times a second. That makes light. If you're ${num(d)} m away, how many times as strong as its ordinary field is its radiation field there, at its greatest?`,
            right: { value: ratio, why: `The acceleration is a = ω² x = ${mid(a)} m/s², and the ratio of the two fields is a r / c² = ${num(ratio)}.` },
            wrong: [
              { value: plain, why: `You put in the ${f} × 10¹⁴ swings directly. In a = ω² x each swing counts as 2π radians, and that comes in twice.`, mistake: "left-out", work: [`(${num(f * 1e14)})² × ${num(x * 1e-13)} = ${mid(a / (4 * Math.PI ** 2))}`, `× ${num(d)} ÷ (9 × 10¹⁶) = ${num(plain)}`] },
              { value: ratio / (d * d), why: "You divided by the distance. But the ordinary field fades faster, so the radiation's lead grows with the distance.", mistake: "wrong-fading", work: [`${mid(a)} ÷ (9 × 10¹⁶ × ${num(d)}) = ${num(ratio / (d * d))}`] },
              { value: ratio * d, why: "You multiplied by the distance twice. The radiation has r on the bottom and the ordinary field r², so only one r is left on top.", mistake: "wrong-fading", work: [`${mid(a)} × ${num(d)}² ÷ (9 × 10¹⁶) = ${num(ratio * d)}`] },
              { value: 1 / ratio, why: "The fraction is upside down. It compares the ordinary field with the radiation.", mistake: "upside-down", work: [`9 × 10¹⁶ ÷ (${mid(a)} × ${num(d)}) = ${num(1 / ratio)}`] },
            ],
            typed: { unit: "times", hint: "One field has a / (c² r) where the other has 1 / r². And a = ω² x, with ω = 2π times the number of swings." },
            solution: [
              `Each swing counts as 2π radians, so ω = 2π × ${num(f * 1e14)} = ${mid(w)} radians per second.`,
              `The largest acceleration is ω² x = (${mid(w)})² × ${num(x * 1e-13)} = ${mid(a)} m/s².`,
              "The radiation has a / (c² r) where the ordinary field has 1 / r². Divide the two, and you're left with a r / c².",
              `${mid(a)} × ${num(d)} ÷ (9 × 10¹⁶) = ${num(ratio)}.`,
            ],
            sense: `The electron moves by less than a hundredth of an atom's width, and still its light is ${ratio > 10 ? "far ahead" : "ahead already"}. That's because the frequency is so high.`,
            // Another way: watch how the sight line turns, and compare the third part of the law with the first.
            proof: () => Math.abs(turning((t) => x * 1e-13 * Math.cos(w * t), d, 0, 1e-3 / w)) / C ** 2 / (1 / d ** 2),
          };
        }
        const a = r.pick([1, 2, 3, 4, 5, 8]) * r.pick([1e18, 1e19, 1e20]), E = (STRONG * ONE * a) / (C * C * d), nano = E * 1e9, [who, what] = r.pick([["electron", "is shaken in a glowing gas"], ["electron", "hits a metal plate"], ["proton", "is deflected by the nucleus of an atom"], ["electron", "swings in an atom in a lamp"]] as const);
        if (nano < 5 || nano > 90000 || d === 1) return null;
        return {
          question: `An ${who} ${what}. Its acceleration is ${num(a)} m/s², sideways for you, and you're ${num(d)} m away. How strong is its radiation field where you are, in nanovolts per meter? (The charge is 1.6 × 10⁻¹⁹ C, and 1/(4πε₀) is 9 × 10⁹.)`.replace("An proton", "A proton"),
          right: { value: nano, why: `E = 9 × 10⁹ × 1.6 × 10⁻¹⁹ × ${num(a)} ÷ (9 × 10¹⁶ × ${num(d)}) = ${num(E)} V/m, and that's ${num(nano)} nanovolts per meter.` },
          wrong: [
            { value: nano / d, why: "You divided by the square of the distance. That belongs to the ordinary field. Radiation has only r on the bottom.", mistake: "wrong-fading", work: [`9 × 10⁹ × 1.6 × 10⁻¹⁹ × ${num(a)} ÷ (9 × 10¹⁶ × ${num(d)}²) = ${num(E / d)} V/m, or ${num(nano / d)} nV/m`] },
            { value: nano * d, why: `That's the field at 1 m. You're ${num(d)} m away.`, mistake: "left-out", work: [`9 × 10⁹ × 1.6 × 10⁻¹⁹ × ${num(a)} ÷ (9 × 10¹⁶) = ${num(E * d)} V/m, or ${num(nano * d)} nV/m`] },
            { value: nano * C, why: "You divided by c once. In the law it's squared.", mistake: "left-out", work: [`On the bottom: 3 × 10⁸ × ${num(d)} instead of 9 × 10¹⁶ × ${num(d)}`, `That gives ${num(E * C)} V/m, or ${num(nano * C)} nV/m`] },
            { value: nano / 1000, why: "This is in microvolts. A nanovolt is a thousand times smaller, so there are a thousand times as many.", mistake: "lost-units", work: [`${num(E)} × 10⁶ = ${num(nano / 1000)}`] },
          ],
          typed: { unit: "nV/m", hint: "E = q a / (4πε₀ c² r). Here c² is 9 × 10¹⁶, and nano means a billionth." },
          solution: [
            "The law of radiation is E = q a / (4πε₀ c² r), and we know everything in it.",
            `On top: 9 × 10⁹ × 1.6 × 10⁻¹⁹ × ${num(a)} = ${num(STRONG * ONE * a)}.`,
            `On the bottom: c² r = 9 × 10¹⁶ × ${num(d)} = ${num(C * C * d)}.`,
            `Dividing gives ${num(E)} V/m. A nanovolt is 10⁻⁹ V, so that's ${num(nano)} nV/m.`,
          ],
          sense: "A single charge makes only a tiny field. What you see and hear comes from billions of billions of them at once.",
          // Another way: let the charge move with this acceleration for a moment and see how the direction to it turns.
          proof: () => { const h = 1e-6 / Math.sqrt(a); return ((STRONG * ONE) / C ** 2) * Math.abs(turning((t) => (a * t * t) / 2, d, 0, h)) * 1e9; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const share = r.pick([5, 10, 15, 20]), v = (share / 100) * C, s = r.pick([0.2, 0.3, 0.5, 0.8, 1, 2]), d = r.pick([0.4, 0.5, 0.8, 1.5, 2, 3]), a = v ** 2 / (2 * s * 1e-6), E = (STRONG * ONE * a) / (C * C * d), micro = E * 1e6;
        if (micro < 0.5 || micro > 900) return null;
        return {
          question: `An electron flies into a metal at ${share}% of the speed of light and is stopped evenly within ${s === 1 ? "a thousandth" : `${num(s)} thousandths`} of a millimeter. You're watching from the side, ${num(d)} m away. How strong is the pulse of radiation there, in microvolts per meter? (The charge is 1.6 × 10⁻¹⁹ C, and 1/(4πε₀) is 9 × 10⁹.)`,
          right: { value: micro, why: `For the stop, a = v² / (2 s) = ${mid(a)} m/s², and E = q a / (4πε₀ c² r) gives ${num(E)} V/m.` },
          wrong: [
            { value: 2 * micro, why: "You let it go at full speed until the end. But while it slows down, its average speed is half of that, so the stop takes twice as long.", mistake: "left-out", work: [`t = s / v = ${mid((s * 1e-6) / v)} s`, `a = v / t = ${mid(2 * a)} m/s²`, `The field from that: ${num(2 * micro)} µV/m`] },
            { value: micro / d, why: "You divided by the square of the distance. Radiation has only r on the bottom.", mistake: "wrong-fading", work: [`9 × 10⁹ × 1.6 × 10⁻¹⁹ × ${mid(a)} ÷ (9 × 10¹⁶ × ${num(d)}²) = ${num(E / d)} V/m, or ${num(micro / d)} µV/m`] },
            { value: micro / 1000, why: "A thousandth of a millimeter is 10⁻⁶ m. You put in thousandths of a meter, and over a distance that much longer, the stop is a thousand times gentler.", mistake: "lost-units", work: [`s = ${num(s)} × 10⁻³ m instead of ${num(s)} × 10⁻⁶ m`, `a = v² / (2 s) = ${mid(a / 1000)} m/s²`, `The field from that: ${num(micro / 1000)} µV/m`] },
          ],
          typed: { unit: "µV/m", hint: "Start with the acceleration. At half the speed on average, how long does the stop take? Then use the law of radiation." },
          solution: [
            `The speed is ${num(v)} m/s, and during an even stop the average is half of that, ${num(v / 2)} m/s.`,
            `So it takes ${mid((2 * s * 1e-6) / v)} seconds to cover the ${num(s)} × 10⁻⁶ m.`,
            `It loses all its speed in this time: a = ${num(v)} ÷ (${mid((2 * s * 1e-6) / v)}) = ${mid(a)} m/s².`,
            `E = 9 × 10⁹ × 1.6 × 10⁻¹⁹ × ${mid(a)} ÷ (9 × 10¹⁶ × ${num(d)}) = ${num(E)} V/m, or ${num(micro)} microvolts per meter.`,
          ],
          sense: "This acceleration is at least a billion billion times that of a falling stone. No wonder that just stopping makes X-rays.",
          // Another way: find by trial which steady pull stops it on this way, step by step, then watch the sight line turn.
          proof: () => {
            const way = (pull: number) => moving({ vx: v }, () => [-pull, 0], (b) => b.vx <= 0, v / pull / 4000).x, pull = solve((q) => way(q) - s * 1e-6, a / 10, a * 10), h = v / pull / 100;
            return ((STRONG * ONE) / C ** 2) * Math.abs(turning((t) => v * t - (pull * t * t) / 2, d, 0, h)) * 1e6;
          },
        };
      }
      if (kind === 1) {
        const field = r.pick([50, 100, 200, 300, 600, 900, 1200]), cm = r.pick([2, 3, 4, 5, 6, 8, 10]), d = cm / 100, m = 9.1e-31, a = (ONE * field) / m, E = (STRONG * ONE * a) / (C * C * d), pico = E * 1e12;
        return {
          question: `A light wave with a field of ${num(field)} V/m passes over a free electron and shakes it, so the electron sends out a wave of its own. How strong is this new wave ${cm} cm away, straight out to the side of the shaking, in trillionths of a volt per meter? (Charge 1.6 × 10⁻¹⁹ C, mass 9.1 × 10⁻³¹ kg, 1/(4πε₀) = 9 × 10⁹.)`,
          right: { value: pico, why: `The field pushes with q E, so a = ${mid(a)} m/s². The law of radiation turns that into ${num(E)} V/m.` },
          wrong: [
            { value: pico / d, why: "You divided by the square of the distance. Radiation has only r on the bottom.", mistake: "wrong-fading", work: [`On the bottom: 9 × 10¹⁶ × ${d}² instead of 9 × 10¹⁶ × ${d}`, `That gives ${num(pico / d)} trillionths of a volt per meter`] },
            { value: pico * d, why: `That's the field at 1 m. The question is about ${cm} cm.`, mistake: "left-out" },
            { value: pico / 100, why: `You put in the ${cm} as meters, but they're centimeters.`, mistake: "lost-units", work: [`On the bottom: 9 × 10¹⁶ × ${cm} instead of 9 × 10¹⁶ × ${d}`, `That gives ${num(pico / 100)} trillionths of a volt per meter`] },
          ],
          typed: { unit: "× 10⁻¹² V/m", hint: "Take three small steps: the push q E on the electron, its acceleration, and then what an accelerated charge sends out." },
          solution: [
            `The wave pushes the electron with q E = 1.6 × 10⁻¹⁹ × ${num(field)} = ${mid(ONE * field)} N.`,
            `Its acceleration is the push divided by the mass: ${mid(ONE * field)} ÷ (9.1 × 10⁻³¹) = ${mid(a)} m/s².`,
            `An accelerated charge radiates: E = 9 × 10⁹ × 1.6 × 10⁻¹⁹ × ${mid(a)} ÷ (9 × 10¹⁶ × ${d}).`,
            `That's ${num(E)} V/m, or ${num(pico)} trillionths of a volt per meter.`,
          ],
          sense: "One electron sends out very little. But this is how glass bends light and how the sky gets its color, as the next lessons will show.",
          proof: () => { const h = 1e-6 / Math.sqrt(a), x = (t: number) => (t === 0 ? 0 : moving({}, () => [(ONE * field) / m, 0], (b) => b.t > Math.abs(t) * 0.9995, Math.abs(t) / 1000).x); return ((STRONG * ONE) / C ** 2) * Math.abs(turning(x, d, 0, h)) * 1e12; },
        };
      }
      const size = r.pick([1, 2, 3, 0.5]), w = r.pick([2, 3, 0.5]), away = r.pick([2, 3, 4, 5]), energy = r.chance(0.6), F = (size * w * w) / away, ans = energy ? F * F : F;
      if (Math.abs(ans - 1) < 0.1) return null;
      const how = [size === 1 ? "just as far" : `${fold(size)} as far`, `${fold(w)} as often`], thing = r.pick(["The electrons in an antenna swing", "An electron swings in the light of a lamp", "The charges in a small sender swing"]), one = thing.startsWith("An");
      return {
        question: `${thing}. Now ${one ? "it swings" : "they swing"} ${how[0]} and ${how[1]}, and you move ${fold(away)} as far away. How many times ${energy ? "as much energy as before does each square meter get where you are" : "as strong as before is the radiation field where you are"}?`,
        right: { value: ans, why: `The field changes by ${num(size)} × ${num(w)}² ÷ ${away} = ${mid(F)}${energy ? `, and the energy by the square of that, ${num(ans)}` : ""}.` },
        wrong: [
          { value: energy ? F : F * F, why: energy ? "That's the factor for the field. The energy goes as its square." : "That's the factor for the energy. The field itself doesn't get squared at the end.", mistake: "field-for-energy", work: [`${num(size)} × ${num(w)}² ÷ ${away} = ${mid(F)}`, ...(energy ? [] : [`${mid(F)}² = ${num(F * F)}`])] },
          { value: energy ? (F / w) ** 2 : F / w, why: "You counted the frequency once. In the acceleration ω² x it comes in twice.", mistake: "rhythm-once", work: [`${num(size)} × ${num(w)} ÷ ${away} = ${mid(F / w)}`, ...(energy ? [`${mid(F / w)}² = ${num((F / w) ** 2)}`] : [])] },
          { value: energy ? (F / away) ** 2 : F / away, why: `You let the field fade with the square of the distance. But ${fold(away)} as far away, it's only ${away} times weaker, not ${away * away} times.`, mistake: "wrong-fading", work: [`${num(size)} × ${num(w)}² ÷ ${away}² = ${mid(F / away)}`, ...(energy ? [`${mid(F / away)}² = ${num((F / away) ** 2)}`] : [])] },
          { value: energy ? (F * away) ** 2 : F * away, why: "You left out that you've moved.", mistake: "left-out", work: [`${num(size)} × ${num(w)}² = ${num(F * away)}`, ...(energy ? [`${num(F * away)}² = ${num((F * away) ** 2)}`] : [])] },
        ],
        typed: { unit: "times", hint: `Collect the factors for the field first: size once, frequency squared, divided by the distance.${energy ? " Then turn the field into energy." : ""}` },
        solution: [
          "The field goes as the acceleration ω² x, divided by the distance.",
          `The size of the swing gives a factor of ${num(size)}, the frequency ${num(w)} × ${num(w)} = ${num(w * w)}, and the distance 1/${away}.`,
          `Together: ${num(size)} × ${num(w * w)} ÷ ${away} = ${mid(F)} for the field.`,
          ...(energy ? [`The energy goes as the square of the field: ${mid(F)} × ${mid(F)} = ${num(ans)}.`] : []),
        ],
        sense: energy ? "For the energy, the size and the distance come in twice each, and the frequency four times." : "The size and the distance come in once each, and the frequency twice.",
        proof: () => { const e = (x: number, o: number, dist: number) => turning((t) => x * Math.cos(o * t), dist * 1e6, 0, 1e-3), q = e(size, w, away) / e(1, 1, 1); return energy ? q ** 2 : q; },
      };
    },
  },
  {
    id: "fading", name: "One over r, and one over r squared",
    spot: "You know a field or its energy at one distance and need it at another. Or the question asks how far out the radiation starts to win.",
    teach: [
      "Two people leave a village with money. Each time the distance doubles, one loses three quarters of what's left and the other only half. The first one may start out ten times richer, but after a few doublings he's the poorer of the two, and farther on he has next to nothing left. The ordinary field is the first person, and the radiation is the second.",
      "Why does radiation lose only half? Because it comes from the turning of your line of sight. If someone far away waves a lantern back and forth, your eyes turn to follow it. From twice as far, the same waving turns them through half the angle. That's all there is to 1/r.",
      "The energy goes as the square of the field, so on each square meter it falls as 1/r². That's just what it takes for nothing to get lost. At twice the distance the sphere around the source has four times the area, with a quarter of the energy on each part, so the total is the same.",
      "And how far is far enough? One wavelength from an antenna, what's left of the ordinary field is still λ/(2πr) = 16% of the radiation. At ten wavelengths it's 1.6%.",
    ],
    see: {
      demo: { plot: "nearfar" },
      guess: "With a share of 0.1, the ordinary field starts out 9 times as strong as the radiation at distance 1. How far out do you have to go until they're equally strong? Then set the share to 0.02.",
      saw: "They're equal at distance 9, because the radiation gains one factor of r. With a share of 0.02 the ordinary field starts 49 times as strong, so they cross at 49, far outside the graph. But there's always a crossing.",
    },
    plan: [
      "Say what's asked: the radiation field, the ordinary field, or the energy on each square meter.",
      "How many times as far is the new place? Divide the two distances.",
      "Radiation field: divide by this factor. Ordinary field and energy: divide by its square.",
      "If you're comparing the two fields, the radiation gains one factor of r on the ordinary field.",
    ],
    say: {
      ask: "The Sun is full of charges. Why do we see its light but never feel its ordinary electric field?",
      points: ["The ordinary field fades as 1/r², and radiation as 1/r", "Over a distance like that, it makes an enormous difference", "The Sun has as many minus as plus charges, so its ordinary field cancels anyway", "Radiation carries energy away for good, and the ordinary field doesn't"],
      model: "The ordinary field gets weaker with the square of the distance, and radiation only with the distance. Over 150 million kilometers there's almost nothing left of the first, while the light still arrives. Besides, the Sun has as much plus as minus charge, so its ordinary fields cancel. Only what the shaking charges send out leaves for good, and that's what warms us.",
    },
    step: "Why we can see the stars",
    before: { lesson: "gravity", what: "how gravity's pull fades with the square of the distance" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const n = r.pick([2, 3, 4, 5, 10, 0.5]), kind = r.int(0, 2), p = kind === 0 ? 1 : 2;
        const [place, starts, unit, what, how, shown] = kind === 0
          ? r.pick([["a radio mast", [2, 3, 4, 5, 8, 10, 20], "km", [6, 9, 12, 18, 20, 24, 30, 36, 60], "the radiation field is", "mV/m"], ["a cell phone tower", [20, 30, 40, 50, 60, 100], "m", [200, 300, 400, 500, 600, 900], "the radiation field is", "mV/m"]] as const)
          : kind === 1
            ? r.pick([["the center of a small charged ball", [10, 20, 30, 40, 50], "cm", [900, 1200, 1800, 3600, 7200], "its ordinary field is", "V/m"], ["the center of a large charged ball", [2, 3, 4, 5], "m", [1800, 3600, 7200, 9000], "its ordinary field is", "V/m"]] as const)
            : r.pick([["a radio mast", [2, 3, 4, 5, 10, 20], "km", [36, 72, 90, 180, 360, 720], "the waves bring", "µW"], ["a street lamp", [4, 5, 6, 8, 10], "m", [36, 45, 72, 90, 144], "the light brings", "mW"]] as const);
        const r1 = r.pick(starts), r2 = r1 * n, E = r.pick(what), ans = E / n ** p, nearer = n < 1;
        if (!Number.isInteger(r2) || ans < 0.05 || (shown === "µW" && r1 * r1 * E > 40_000)) return null;
        const names = ["the radiation field", "the ordinary field", "the energy on each square meter"][kind], times = nearer ? 2 : n;
        return {
          question: `At ${num(r1)} ${unit} from ${place}, ${how} ${num(E)} ${shown}${kind === 2 ? " to each square meter" : ""}. How much is it at ${num(r2)} ${unit}?`,
          right: { value: ans, why: `${num(r2)} ${unit} is ${fold(n)} as far, and ${names} ${p === 1 ? "goes as 1/r" : "goes as 1/r²"}. So it's ${num(E)} ${nearer ? "×" : "÷"} ${times ** p} = ${num(ans)} ${shown}.` },
          wrong: [
            { value: E / n ** (3 - p), why: p === 1 ? "You used the square of the distance. That belongs to the ordinary field, or to the energy." : kind === 1 ? "You used 1/r, but that's how radiation fades. The field of a charge at rest goes as 1/r²." : "That's how the field fades. The energy goes as its square.", mistake: kind === 2 ? "field-for-energy" : "wrong-fading", work: [`${num(E)} ${nearer ? "×" : "÷"} ${times ** (3 - p)} = ${num(E / n ** (3 - p))}`] },
            { value: E * n ** p, why: `The fraction is upside down. ${nearer ? "Closer to the source it has to be stronger" : "Farther from the source it has to be weaker"}.`, mistake: "upside-down", work: [`${num(E)} ${nearer ? "÷" : "×"} ${times ** p} = ${num(E * n ** p)}`] },
            { value: E / r2 ** p, why: `You divided by the new distance itself. But the ${num(E)} ${shown} was measured at ${num(r1)} ${unit}, and that has to go in too.`, mistake: "left-out", work: [`${num(E)} ÷ ${num(r2)}${p === 2 ? "²" : ""} = ${num(E / r2 ** p)}`] },
          ],
          typed: { unit: shown, hint: `How many times as far is it? And how does ${names} depend on the distance?` },
          solution: [`Compare the distances: ${num(r2)} / ${num(r1)} = ${num(n)}.`, p === 1 ? "The radiation field goes as 1/r, because the turning of your line of sight does too." : kind === 1 ? "The ordinary field of a charge goes as 1/r²." : "The energy is spread over a sphere whose area grows with the square of the distance, so the energy on each square meter goes as 1/r².", `${num(E)} ÷ ${p === 2 ? `${num(n)}² = ${num(E)} ÷ ${num(n * n)}` : num(n)} = ${num(ans)} ${shown}.`],
          sense: nearer ? "Closer means stronger, so it makes sense that the number is larger." : `The other power would have given ${num(E / n ** (3 - p))}, so it pays to say first what's asked.`,
          // Another way: let the sight line turn, spread flux over a sphere, or share out the total.
          proof: () => kind === 0 ? (E * Math.atan(1e-6 / r2)) / Math.atan(1e-6 / r1) : (E * 4 * Math.PI * r1 * r1) / solve((A) => Math.sqrt(A / (4 * Math.PI)) - r2, 0, 1e9),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const k = r.pick([4, 5, 8, 9, 10, 12, 15, 20, 25, 30, 40, 50]), r1 = r.pick([2, 3, 5, 10, 20]), B = r.pick([2, 3, 4, 5, 6, 8]), where = r.pick(["a small sender", "a short antenna", "a shaken charge"]);
          return {
            question: `At ${r1} m from ${where}, the ordinary field is ${num(k * B)} mV/m and the radiation field is ${B} mV/m. At what distance are the two equally strong? Count only these two parts, 1/r² and 1/r.`,
            right: { value: r1 * k, why: `The ordinary field leads by ${num(k * B)} / ${B} = ${k}. When you go n times as far, the radiation gains a factor of n on it, so they're equal ${k} times as far out.` },
            wrong: [
              { value: k, why: `${k} is how many times as far you have to go. You start at ${r1} m.`, mistake: "stopped-early", work: [`${num(k * B)} / ${B} = ${k}`] },
              { value: r1 * Math.sqrt(k), why: "You let the ordinary field fade while the radiation stayed the same. But the radiation fades too, so it takes longer to catch up.", mistake: "wrong-fading", work: [`√${k} = ${mid(Math.sqrt(k))}`, `${r1} × ${mid(Math.sqrt(k))} = ${num(r1 * Math.sqrt(k))} m`] },
              { value: r1 / k, why: "That's closer to the source, where the ordinary field leads by even more.", mistake: "upside-down", work: [`${r1} / ${k} = ${num(r1 / k)}`] },
            ],
            typed: { unit: "m", hint: "Go n times as far. What happens to each of the two fields?" },
            solution: [`Go n times as far. The ordinary field becomes ${num(k * B)} / n², and the radiation ${B} / n.`, `Set them equal: ${num(k * B)} / n² = ${B} / n. Multiply both sides by n²: ${num(k * B)} = ${B} n.`, `So n = ${k}, and the distance is ${k} × ${r1} = ${num(k * r1)} m.`],
            sense: `Both are ${num(B / k)} mV/m there, and farther out the radiation leads by more and more.`,
            proof: () => { let at = r1; while ((k * B * r1 * r1) / (at * at) > (B * r1) / at) at += r1 / 1000; return at; },
          };
        }
        if (kind === 1) {
          const E1 = r.pick([20, 30, 40, 50, 60, 80, 100]), r1 = r.pick([2, 4, 5, 6, 8, 10]), n = r.pick([4, 5, 8, 10, 16, 20, 25, 40]), least = E1 / n, set = least >= 4 ? "An old crystal radio without a battery" : r.pick(["A car radio", "A small radio", "An emergency receiver on a boat"]);
          return {
            question: `${set} needs a radiation field of at least ${num(least)} mV/m. At ${r1} km from the mast the field is ${E1} mV/m. How far from the mast can you go before the radio goes silent? Ignore hills, houses and the curve of the Earth.`,
            right: { value: r1 * n, why: `The field can drop by a factor of ${num(E1)} / ${num(least)} = ${n}. It goes as 1/r, so you can go ${n} times as far, ${num(r1 * n)} km.` },
            wrong: [
              { value: r1 * Math.sqrt(n), why: "You let the field fade with the square of the distance. The radiation field goes as 1/r, so it reaches much farther.", mistake: "wrong-fading", work: [`√${n} = ${mid(Math.sqrt(n))}`, `${r1} × ${mid(Math.sqrt(n))} = ${num(r1 * Math.sqrt(n))} km`] },
              { value: n, why: `${n} is how many times as far you can go. You start at ${r1} km.`, mistake: "stopped-early", work: [`${num(E1)} / ${num(least)} = ${n}`] },
              { value: r1 * n * n, why: "You squared the factor. That would only be right for a field that fades more slowly than this one does.", mistake: "field-for-energy", work: [`${n}² = ${n * n}`, `${r1} × ${n * n} = ${num(r1 * n * n)} km`] },
            ],
            typed: { unit: "km", hint: "By what factor can the field drop? And how does it depend on the distance?" },
            solution: [`The field can drop from ${E1} to ${num(least)} mV/m, which is a factor of ${n}.`, "The radiation field goes as 1/r, so it's that many times weaker when you're that many times as far away.", `${n} × ${r1} km = ${num(r1 * n)} km.`],
            sense: `The energy there is ${num(n * n)} times less than at ${r1} km. Radios can work with very little.`,
            proof: () => { let at = r1; const turn = (x: number) => Math.atan(1e-6 / x); while ((E1 * turn(at)) / turn(r1) > least) at += r1 / 500; return at; },
          };
        }
        const b = r.pick([2, 5, 10, 20, 50, 100, 160]), m = r.pick([2, 3, 4, 5, 10, 20, 100]), r1 = r.pick([1, 2, 5, 10]);
        return {
          question: `At ${r1} m from a shaking charge, its radiation field is ${b} times as strong as its ordinary field. How many times as strong as the ordinary field is it at ${num(r1 * m)} m?`,
          right: { value: b * m, why: `${capital(fold(m))} as far away, the ordinary field is ${num(m * m)} times weaker and the radiation only ${m} times. So the lead grows by a factor of ${m}: ${b} × ${m} = ${num(b * m)}.` },
          wrong: [
            { value: b * m * m, why: `You let only the ordinary field fade. The radiation gets weaker too, by a factor of ${m}.`, mistake: "wrong-fading", work: [`${b} × ${m}² = ${num(b * m * m)}`] },
            { value: b, why: "That would mean they both fade the same way. But the ordinary field has r² on the bottom, and the radiation only r.", mistake: "wrong-fading" },
            { value: b / m, why: "The lead gets larger with distance, not smaller, because the ordinary field is the one that fades faster.", mistake: "upside-down", work: [`${b} / ${m} = ${num(b / m)}`] },
          ],
          typed: { unit: "times", hint: "How much weaker does each of the two get on the way out?" },
          solution: [`${num(r1 * m)} m is ${fold(m)} as far as ${r1} m.`, `The ordinary field goes as 1/r², so it's ${num(m * m)} times weaker. The radiation goes as 1/r, so it's ${m} times weaker.`, `The lead grows by ${num(m * m)} / ${m} = ${m}, from ${b} to ${num(b * m)}.`],
          sense: "The radiation's lead grows in step with the distance and never stops growing. That's why it's all that matters far away.",
          // Another way: walk out in tiny steps, and let each field lose its share at every step.
          proof: () => { let rest = 1, light = b; const step = Math.log(m) / 20000; for (let i = 0; i < 20000; i++) { rest -= 2 * rest * step; light -= light * step; } return light / rest; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [set, mega] = r.pick([["An AM station", 1], ["An AM station", 0.6], ["A long-wave station", 0.2], ["A short-wave station", 6], ["A short-wave station", 15], ["A ship's radio", 3], ["An FM station", 100], ["A walkie-talkie", 30], ["A submarine radio", 0.02]] as const), p = r.pick([1, 2, 4, 5, 8, 10]), lambda = 300 / mega, d = lambda / (2 * Math.PI * (p / 100));
        return {
          question: `${set} works at ${plain(mega * 1e6)} cycles a second. What's left of the ordinary field is a share λ/(2πr) of the radiation. Beyond what distance is this share below ${p}%?`,
          right: { value: d, why: `The wave is 300,000,000 ÷ ${plain(mega * 1e6)} = ${num(lambda)} m long, and λ/(2πr) = ${p / 100} gives r = ${num(lambda)} ÷ (6.28 × ${p / 100}) = ${num(d)} m.` },
          wrong: [
            { value: lambda / (p / 100), why: "You left out the 2π. It makes the zone where the ordinary field still matters about six times smaller.", mistake: "left-out", work: [`${num(lambda)} ÷ ${p / 100} = ${num(lambda / (p / 100))} m`] },
            { value: lambda, why: "That's one wavelength, and there the share is still 16%.", mistake: "stopped-early", work: [`300,000,000 ÷ ${plain(mega * 1e6)} = ${num(lambda)} m`] },
            { value: lambda / (2 * Math.PI), why: `At this distance the share is 100%, as large as the radiation. For ${p}% you have to go much farther.`, mistake: "left-out", work: [`${num(lambda)} ÷ 6.28 = ${num(lambda / (2 * Math.PI))} m`] },
          ],
          typed: { unit: "m", hint: "First find the wavelength, speed divided by frequency. Then set λ/(2πr) equal to the share." },
          solution: [`The wavelength is the speed divided by the frequency: 300,000,000 ÷ ${plain(mega * 1e6)} = ${num(lambda)} m.`, `The share has to be ${p}%, so λ/(2πr) = ${p / 100}.`, `Solve for r: r = λ ÷ (2π × ${p / 100}) = ${num(lambda)} ÷ ${num((2 * Math.PI * p) / 100, 4)} = ${num(d)} m.`],
          sense: `That's about ${num(d / lambda, 2)} wavelengths. ${lambda > 1000 ? "With waves this long, you have to go far away before you have the radiation alone." : "Closer in, the simple law of radiation doesn't work as well."}`,
          // Another way: compare the second and the third part of the law for a real swing, step by step.
          proof: () => { const w = 2 * Math.PI * mega * 1e6, x = (t: number) => Math.cos(w * t), h = 1e-4 / w, v = Math.abs((x(Math.PI / 2 / w + h) - x(Math.PI / 2 / w - h)) / (2 * h)), a = Math.abs((x(h) - 2 * x(0) + x(-h)) / (h * h)); return solve((at) => v / (C * at * at) / (a / (C * C * at)) - p / 100, 0.001, 1e8); },
        };
      }
      if (kind === 1) {
        const k = r.pick([2, 3, 4, 5]), R = r.pick([20, 30, 40, 50, 60, 80, 90]), up = r.chance(0.7), N = k * k, ans = up ? k * R : R / k;
        return {
          question: up ? `A radio station can just barely be heard ${R} km away. It raises the power it sends out to ${N} times as much. How far away can it be heard now, with the same receivers?` : `A radio station can just barely be heard ${R} km away. To save money, it cuts the power it sends out to 1/${N}. How far away can it be heard now, with the same receivers?`,
          right: { value: ans, why: `${up ? `${N} times the power means ${fold(k)}` : `1/${N} of the power means 1/${k} of`} the field. The field goes as 1/r, so the edge is ${up ? `${fold(k)} as far out` : `at 1/${k} of the distance`}.` },
          wrong: [
            { value: up ? N * R : R / N, why: "You changed the field by the same factor as the power. But the power goes as the square of the field.", mistake: "field-for-energy", work: [up ? `${N} × ${R} = ${num(N * R)} km` : `${R} / ${N} = ${num(R / N)} km`] },
            { value: up ? Math.sqrt(k) * R : R / Math.sqrt(k), why: `The field ${up ? "grows" : "drops"} by a factor of ${k}, and that's right. But then you let it fade with the square of the distance.`, mistake: "wrong-fading", work: [`√${k} = ${mid(Math.sqrt(k))}`, up ? `${mid(Math.sqrt(k))} × ${R} = ${num(Math.sqrt(k) * R)} km` : `${R} / ${mid(Math.sqrt(k))} = ${num(R / Math.sqrt(k))} km`] },
            { value: up ? R / k : R * k, why: "It goes the other way. More power reaches farther, and less power not as far.", mistake: "upside-down" },
          ],
          typed: { unit: "km", hint: "What does the change in power do to the field? And how does the field depend on the distance?" },
          solution: [`The energy goes as the square of the field. So ${up ? `${N} times the power` : `1/${N} of the power`} makes ${up ? `${fold(k)} the field` : `1/${k} of the field`} at every place, because √${N} = ${k}.`, "At the edge the field has to be the same as before, just enough for the receivers.", `The field goes as 1/r, so the edge moves to ${up ? `${k} × ${R}` : `${R} / ${k}`} = ${num(ans)} km.`],
          sense: up ? `Reaching ${fold(k)} as far costs ${N} times the power, so very powerful stations are rare.` : `Saving ${num(100 - 100 / N)}% of the power costs only ${num(100 - 100 / k)}% of the range.`,
          proof: () => { const share = up ? N : 1 / N, need = 1 / (R * R); let at = R; while (share / (at * at) > need) at += R / 1000; while (share / (at * at) < need) at -= R / 1000; return at; },
        };
      }
      const k = r.pick([2, 3, 4, 5]), near = r.pick([5, 10, 15, 20]), n = r.pick([2, 3, 4, 5, 6]), energy = r.chance(0.5), f = k / n, ans = energy ? f * f : f;
      if (k === n) return null;
      return {
        question: `Mast A is ${num(near * n)} km from you and sends out ${k * k} times the power of mast B, which is ${near} km from you. Compare the two where you are. How many times ${energy ? "as much energy does each square meter get from A as from B" : "as strong is the radiation field of A as that of B"}?`,
        right: { value: ans, why: `${k * k} times the power is ${fold(k)} the field, and being ${fold(n)} as far away divides it by ${n}, so ${k} / ${n} = ${mid(f)}${energy ? `. The energy is the square of that, ${num(ans)}` : ""}.` },
        wrong: [
          { value: energy ? f : f * f, why: energy ? "That compares the fields. The energy goes as the square." : "That compares the energies. For the fields, take the root.", mistake: "field-for-energy", work: [`${k} / ${n} = ${mid(f)}`, ...(energy ? [] : [`${mid(f)}² = ${num(f * f)}`])] },
          { value: (k * k) / n, why: `You combined ${k * k} for the power with a single factor of ${n} for the distance. If you follow the field, use ${k} and ${n}. If you follow the energy, use ${k * k} and ${n * n}.`, mistake: "wrong-fading", work: [`${k * k} / ${n} = ${num((k * k) / n)}`] },
          { value: energy ? k * k : k, why: "You left out that A is farther away.", mistake: "left-out" },
          { value: 1 / ans, why: "This compares B with A. The question asks for the opposite.", mistake: "upside-down" },
        ],
        typed: { unit: "times", hint: "There are two factors, one from the power and one from the distance. First decide whether you're following the field or the energy." },
        solution: [`At equal distances A would give you ${k * k} times the energy of B. That's ${fold(k)} the field, because √${k * k} = ${k}.`, `But A is ${fold(n)} as far away, and the field goes as 1/r. That divides it by ${n}.`, `For the fields: ${k} / ${n} = ${mid(f)}.`, ...(energy ? [`For the energy, take the square: ${mid(f)} × ${mid(f)} = ${num(ans)}.`] : [])],
        sense: f > 1 ? "A wins even though it's farther away, because its extra power more than makes up for the distance." : "B wins even though it's weaker, because being close counts for more here.",
        proof: () => { const on = (P: number, at: number) => P / (4 * Math.PI * at * at), q = on(k * k, near * n) / on(1, near); return energy ? q : Math.sqrt(q); },
      };
    },
  },
  {
    id: "sideways-part", name: "Only the sideways part counts",
    spot: "There's an angle in the question: where you stand around the sending rod, or how you hold the receiving rod.",
    teach: [
      "A slant can cost you something in two places, and both times you can think of a shadow. The first question is how much of the electrons' motion looks sideways to you. Hold a stick in the light of a lamp. At a right angle to the rays it throws its full shadow, and pointed along the rays it throws only a dot. In between, the shadow is the length times the sine of the angle between the stick and the rays.",
      "Here the rays are your line of sight, and the stick is the sending rod. So measure the angle from the rod: at 90° you get everything, at 30° half, and at 0° nothing.",
      "The second question is how much of the arriving field lies along your own rod. For an upright sender the field is an arrow that points up and down. If your rod leans away from it, only the cosine of that angle pushes electrons along the rod. That's 1 when the rod is upright, a half at 60°, and 0 when it lies flat.",
      "Both of these are shares of the field. The energy goes as the square, so half the field means a quarter of the energy.",
    ],
    see: {
      demo: { plot: "aerial" },
      guess: "Straight out from the side, at 90°, you get all of the field. At what angle from the rod is just half of it left: at 45°, at more, or at less? Guess first. Then move the reading until the field shows 0.50, and look at the energy there too.",
      saw: "The field is only down to one half at 30° from the end of the rod, and there the energy is a quarter. (150° is the same, measured from the other end.) At 45° the field is still 0.71. It's the energy that's one half there, because 0.71 × 0.71 = 0.5.",
    },
    plan: [
      "Draw the rod and your line of sight. Which line is the angle measured from?",
      "For your direction around the sender, the share is sin θ, with θ measured from the rod.",
      "For a leaning receiver, the share is the cos of the angle between the field and your rod.",
      "Test the share at 0° and at 90°. Then multiply the field by it.",
      "Is the question about energy? Then square the share.",
    ],
    say: {
      ask: "Why can't you hear a station well from straight above its upright antenna, even though you're quite close?",
      points: ["The electrons run up and down along the antenna", "From straight above, this motion only comes toward you and goes away", "The direction to the electrons doesn't change", "The field copies only sideways motion, so there's nothing to copy"],
      model: "The electrons in the antenna run up and down. If I'm straight above it, they only come toward me and go away again, so the arrow that points from me to them doesn't turn at all. Radiation copies just this turning, so no wave reaches me, no matter how close I am. Someone far away to the side sees the whole motion as sideways and gets the full field.",
    },
    step: "How much of the motion do you see?",
    before: { lesson: "vectors", what: "how an arrow is split into its parts with sine and cosine" },
    make: (r, level): Made | null => {
      const deg = (q: number) => Math.sin(rad(q)), sender = r.pick(["A short sending rod", "The short antenna of a small station", "A short transmitting wire"]);
      if (level === 1) {
        const q = r.pick([10, 20, 30, 40, 45, 50, 60, 70, 80]), full = r.pick([4, 6, 8, 10, 12, 20, 30, 40, 50, 60, 80]), around = r.chance(0.5), share = around ? deg(q) : Math.cos(rad(q)), other = around ? Math.cos(rad(q)) : deg(q), even = around ? q / 90 : 1 - q / 90, unit = around ? "mV/m" : "µA";
        return {
          question: around ? `${sender} stands upright. Straight out from its side you measure a radiation field of ${full} mV/m. How large is it at the same distance, in a direction ${q}° from the line of the rod?` : `The field of an upright sender points up and down. Your receiving rod is upright and its meter shows ${full} µA. Now you lean the rod over to the side by ${q}°, across the line to the sender. What does the meter show?`,
          right: { value: full * share, why: around ? `The part of the motion you see as sideways is sin ${q}° = ${mid(share)}, so ${full} × ${mid(share)} = ${num(full * share)} mV/m.` : `Only the part of the field along the rod counts. That's cos ${q}° = ${mid(share)}, so ${full} × ${mid(share)} = ${num(full * share)} µA.` },
          wrong: [
            { value: full * other, why: around ? `You took cos ${q}°. That's the part of the motion along your line of sight, and it does nothing.` : `You took sin ${q}°. That's the part of the field that points across the rod, and it can't push electrons along it.`, mistake: "wrong-share", work: [`${full} × ${mid(other)} = ${num(full * other)}`] },
            { value: full, why: around ? "That would be true if every direction were the same. But from there the electrons' motion looks shorter." : "The wave still arrives at full strength, but a leaning rod feels only part of its push.", mistake: "every-direction" },
            { value: full * even, why: `You let it shrink evenly with the angle, but a shadow doesn't work like that. At ${around ? "30° the sine" : "60° the cosine"} is ${around ? "already" : "still"} a half, not a third.`, mistake: "wrong-share", work: [around ? `${q} / 90 = ${mid(even)}` : `${90 - q} / 90 = ${mid(even)}`, `${full} × ${mid(even)} = ${num(full * even)}`] },
            { value: full * share * share, why: "You squared the share, which gives the energy. The question is about the field, or the current that it drives.", mistake: "field-for-energy", work: [`${mid(share)}² = ${mid(share * share)}`, `${full} × ${mid(share * share)} = ${num(full * share * share)}`] },
          ],
          typed: { unit, hint: around ? "The angle is measured from the rod. How long does the rod look from there?" : "The field is an arrow that points up. How much of it lies along the leaning rod?" },
          solution: around ? [`The electrons run along the rod, and you're looking at them at an angle of ${q}° to it.`, `The share that's sideways for you is sin ${q}° = ${mid(share)}.`, `The field copies it: ${full} × ${mid(share)} = ${num(full * share)} mV/m.`] : [`The field is an arrow that points up and down, and the rod makes an angle of ${q}° with it.`, `The share along the rod is cos ${q}° = ${mid(share)}.`, `So the meter shows ${full} × ${mid(share)} = ${num(full * share)} µA.`],
          sense: around ? `At 90° it would be all of the ${full}, and at 0° nothing. ${q}° is in between.` : `At 0° it would be all of the ${full}, and at 90° nothing. ${q}° is in between.`,
          // Another way: Pythagoras. What does not lie across is what is left of the whole.
          proof: () => full * Math.sqrt(1 - other * other),
        };
      }
      if (level === 2) {
        if (r.chance(0.4)) {
          const [q, share] = r.pick([[60, 0.5], [30, 0.866], [45, 0.707], [70, 0.342], [20, 0.94], [40, 0.766], [50, 0.643]] as const), full = r.pick([10, 20, 40, 50, 60, 80]), who = r.pick(PEOPLE), current = full * share;
          return {
            question: `${who} holds a receiving rod upright, and the meter shows ${full} µA from an upright sender. ${who} leans the rod over to the side, across the line to the sender, until the meter shows ${num(current)} µA. By how many degrees does the rod lean?`,
            right: { value: q, why: `The share is ${num(current)} / ${full} = ${mid(share)}, and the angle whose cosine is ${mid(share)} is ${q}°.` },
            wrong: [
              { value: 90 - q, why: `That's the angle whose sine is ${mid(share)}. It's measured from the ground, not from upright.`, mistake: "wrong-share", work: [`sin ${90 - q}° = ${mid(share)}`] },
              { value: 90 * (1 - share), why: "You let it shrink evenly with the angle. But a shadow gets shorter slowly at first, and quickly at the end.", mistake: "wrong-share", work: [`90 × (1 − ${mid(share)}) = ${num(90 * (1 - share))}`] },
              { value: (Math.acos(Math.sqrt(share)) * 180) / Math.PI, why: "You treated the numbers as energies. The current goes as the field itself, not as its square.", mistake: "field-for-energy", work: [`√${mid(share)} = ${num(Math.sqrt(share))}`, `cos ${num((Math.acos(Math.sqrt(share)) * 180) / Math.PI)}° = ${num(Math.sqrt(share))}`] },
            ],
            typed: { unit: "°", hint: `What share of the ${full} µA is left? The share is the cosine of the angle between the field and the rod.` },
            solution: [`There's ${num(current)} / ${full} = ${mid(share)} of the current left.`, "The current follows the part of the field along the rod, and that's the cosine of the angle from upright.", `cos ${q}° = ${mid(share)}, so the rod leans by ${q}°.`],
            sense: share === 0.5 ? "Getting down to half the field takes 60°, not 45°. That surprises most people." : `At 60° there would be half left. Here there's ${share > 0.5 ? "more, so the rod has to lean by less" : "less, so the rod has to lean by more"} than 60°.`,
            proof: () => { let lean = 0; while (Math.cos(rad(lean)) > share) lean += 0.005; return lean; },
          };
        }
        const q = r.pick([10, 20, 30, 40, 45, 50, 60, 70, 80]), full = r.pick([8, 12, 16, 20, 40, 60, 80, 100, 200]), around = r.chance(0.5), share = around ? deg(q) : Math.cos(rad(q)), other = around ? Math.cos(rad(q)) : deg(q);
        return {
          question: around ? `${sender} delivers ${full} µW to each square meter straight out from its side. How much does it deliver at the same distance, in a direction ${q}° from the line of the rod?` : `A receiving rod that points along the field takes in ${full} µW. How much does it take in when it leans ${q}° away from the field, across the line to the sender?`,
          right: { value: full * share * share, why: `The share of the field is ${around ? "sin" : "cos"} ${q}° = ${mid(share)}. The energy goes as its square: ${full} × ${mid(share * share)} = ${num(full * share * share)} µW.` },
          wrong: [
            { value: full * share, why: "That's the share of the field. The energy goes as its square.", mistake: "field-for-energy", work: [`${full} × ${mid(share)} = ${num(full * share)}`] },
            { value: full * other * other, why: `You took the ${around ? "cosine" : "sine"}. That belongs to the part that ${around ? "points along your line of sight" : "lies across your rod"}.`, mistake: "wrong-share", work: [`${full} × ${mid(other)}² = ${num(full * other * other)}`] },
            { value: full, why: around ? "The rod doesn't send equally in all directions. From there its motion looks shorter." : "The wave is the same, but the leaning rod feels only part of it.", mistake: "every-direction" },
          ],
          typed: { unit: "µW", hint: "Start with the share of the field. What does that do to the energy?" },
          solution: [`The angle is measured from ${around ? "the rod, so the share of the motion that's sideways for you is the sine" : "the field, so the share that lies along the rod is the cosine"}: ${mid(share)}.`, `That leaves ${mid(share)} of the field.`, `The energy goes as the square: ${mid(share)}² = ${mid(share * share)}, and ${full} × ${mid(share * share)} = ${num(full * share * share)} µW.`],
          sense: `As a check, the two shares of the energy, ${mid(share * share)} here and ${mid(other * other)} for the other part, add up to 1.`,
          proof: () => (full * (1 + (around ? -1 : 1) * Math.cos(rad(2 * q)))) / 2,
        };
      }
      if (r.chance(0.55)) {
        const [x, h, c] = r.pick(TRIPLES), k = c > 12 ? 1 : r.pick([1, 2]), E = r.pick([10, 20, 25, 30, 40, 50, 60, 80, 100]), s = x / c, ans = E * s * s, unit = c * k > 20 ? "m" : "km", what = unit === "m" ? r.pick(h > 10 ? ["A balloon", "A helicopter"] : ["A drone", "A balloon", "A helicopter"]) : h * k > 4 ? "A weather balloon" : r.pick(["A hot-air balloon", "A helicopter"]);
        const far = unit === "m" ? 100 : 1, [X, H] = [x * k * far, h * k * far];
        return {
          question: `A short upright antenna stands on the ground. On the ground, ${num(X)} ${unit} away, its radiation field is ${E} mV/m. ${what} hovers ${num(H)} ${unit} straight above that spot. How strong is the field up there? Ignore what the ground reflects.`,
          right: { value: ans, why: `The distance is ${num(c * k * far)} ${unit}, so the field is ${x}/${c} of ${E}. And only ${x}/${c} of the motion looks sideways from there, so ${E} × ${x}/${c} × ${x}/${c} = ${num(ans)} mV/m.` },
          wrong: [
            { value: E * s, why: "You counted the longer distance. But from up there the electrons' motion also looks shorter, and that costs the same share once more.", mistake: "every-direction", work: [`${E} × ${x}/${c} = ${num(E * s)}`] },
            { value: E * s * (h / c), why: `You have the distance right. But ${h}/${c} is the part of the motion along your line of sight. The sideways part is ${x}/${c}.`, mistake: "wrong-share", work: [`${E} × ${x}/${c} × ${h}/${c} = ${num(E * s * (h / c))}`] },
            { value: E * s ** 3, why: "You let the field fade with the square of the distance. The radiation field goes as 1/r.", mistake: "wrong-fading", work: [`${E} × (${x}/${c})² × ${x}/${c} = ${num(E * s ** 3)}`] },
          ],
          typed: { unit: "mV/m", hint: "Two things change: the distance to the antenna, and the angle you see it at." },
          solution: [
            `The distance to the antenna is now the long side of a triangle: √(${num(X)}² + ${num(H)}²) = ${num(c * k * far)} ${unit}.`,
            `The field goes as 1/r, so the longer distance leaves ${num(X)}/${num(c * k * far)} = ${mid(s)} of it.`,
            `The electrons move up and down. Seen from up there, the sideways part of that is the sine of the angle at the antenna, and in the triangle that's also ${x}/${c} = ${mid(s)}.`,
            `Together: ${E} × ${mid(s)} × ${mid(s)} = ${num(ans)} mV/m.`,
          ],
          sense: "Straight above the antenna there would be nothing at all, so the field should get weaker on the way up, and it does.",
          // Another way: move a charge up a little and compare how far the sight line turns from both places.
          proof: () => { const turned = (y: number) => Math.atan2(h, x) - Math.atan2(h - y, x), flat = (y: number) => Math.atan2(y, x); return (E * turned(1e-5)) / flat(1e-5); },
        };
      }
      const q = r.pick([30, 40, 45, 50, 60, 70]), lean = r.pick([20, 30, 40, 50, 60, 70]), full = r.pick([20, 40, 50, 60, 80, 100]), energy = r.chance(0.4), s1 = deg(q), s2 = Math.cos(rad(lean)), f = s1 * s2, ans = full * (energy ? f * f : f), unit = energy ? "µW" : "µA";
      return {
        question: `A short sending rod and a receiving rod are both upright, level with each other and far apart. The receiver ${energy ? "takes in" : "shows"} ${full} ${unit}. Now the sender is tipped toward the receiver, until its rod makes ${q}° with the line between the two. Then the receiver is leaned ${lean}° to the side, across that line. How much does it ${energy ? "take in" : "show"} now?`,
        right: { value: ans, why: `Of the tipped sender's motion you see sin ${q}° = ${mid(s1)}, and the leaning receiver feels cos ${lean}° = ${mid(s2)} of the field. Together that's ${mid(f)}${energy ? `, and squared for the energy ${mid(f * f)}` : ""}.` },
        wrong: [
          { value: full * (energy ? f : f * f), why: energy ? "That's the share of the field. The energy goes as its square." : "You squared the share. The current goes as the field itself.", mistake: "field-for-energy", work: [`${mid(s1)} × ${mid(s2)} = ${mid(f)}`, energy ? `${full} × ${mid(f)} = ${num(full * f)}` : `${full} × ${mid(f)}² = ${num(full * f * f)}`] },
          { value: full * (energy ? s1 ** 2 : s1), why: "You counted the sender but forgot that the receiver leans too.", mistake: "left-out", work: [`${full} × ${mid(energy ? s1 ** 2 : s1)} = ${num(full * (energy ? s1 ** 2 : s1))}`] },
          { value: full * (s1 * deg(lean)) ** (energy ? 2 : 1), why: `The receiver leans ${lean}° away from the field, so its share is the cosine. The sine gives the part across the rod.`, mistake: "wrong-share", work: [`${mid(s1)} × ${mid(deg(lean))} = ${mid(s1 * deg(lean))}`, `${full} × ${mid(s1 * deg(lean))}${energy ? "²" : ""} = ${num(full * (s1 * deg(lean)) ** (energy ? 2 : 1))}`] },
        ],
        typed: { unit, hint: "There are two shares, one after the other. Which line is each of the two angles measured from?" },
        solution: [
          `The sender's rod makes ${q}° with the line of sight, so sin ${q}° = ${mid(s1)} of its motion is sideways.`,
          "The field that arrives still points up and down. Tipping the rod toward the receiver only makes it weaker.",
          `The receiver leans ${lean}° away from this field, so the share along its rod is cos ${lean}° = ${mid(s2)}.`,
          `Together: ${mid(s1)} × ${mid(s2)} = ${mid(f)} of the field.${energy ? ` The energy is ${mid(f)}² = ${mid(f * f)} of the full amount.` : ""}`,
          `${full} × ${mid(energy ? f * f : f)} = ${num(ans)} ${unit}.`,
        ],
        sense: `With the sender at 90° and the receiver at 0° it would be the full ${full}. Every tilt costs something.`,
        // Another way: write the two rods as arrows in space, take away what points along the line, and multiply part by part.
        proof: () => { const rod = [Math.cos(rad(q)), 0, deg(q)], mine = [0, deg(lean), Math.cos(rad(lean))], seen = [0, rod[1], rod[2]], dot = seen.reduce((sum, v, i) => sum + v * mine[i], 0); return full * (energy ? dot * dot : dot); },
      };
    },
  },
  {
    id: "two-senders", name: "Two waves in step or out of step",
    spot: "Two senders or two waves reach one place, and one of them may be late, farther away, weaker, or turned.",
    teach: [
      "Two people push on a heavy swinging gate. If both push forward at the same moment, the pushes add. If one pushes forward while the other pulls back just as hard, the gate doesn't feel a thing. Fields are pushes on the electrons in your receiver, so they work the same way. At each moment, add the two with their directions.",
      "It all depends on the timing. A wave that's a whole cycle late fits again, because its crest falls on the next crest. Half a cycle late, crest meets trough. A longer distance makes a wave late too: one extra wavelength is one cycle, and half a wavelength is half a cycle.",
      "Next come the sizes. Pushes of 5 and 3 give 8 in step and 2 when they're opposite. The energy goes as the square, so that's 64 against 4. No energy is lost, though. What's missing in one place turns up in another.",
      "And then there's the direction. If one field points up and the other sideways, they can never cancel. In step they make a slanted arrow, and by Pythagoras 3 and 4 give 5. Half a cycle apart, the arrow slants the other way and is just as long.",
    ],
    see: {
      demo: { plot: "superpose" },
      guess: "Make the second wave 0.6 as large and shift it by 180°. Will you get silence? Then try 90°, and guess the height first: 1.6, 0.4, or something in between?",
      saw: "At 180° a wave of 0.4 is left, because the smaller one can't cancel the larger one. At 90° the height is 1.17, the root of 1 + 0.36.",
    },
    plan: [
      "How late is one wave? Turn any extra distance into cycles by dividing by the wavelength.",
      "Leave out whole cycles. If the waves are in step the fields add, and if they're half a cycle apart you take the difference.",
      "Use Pythagoras if they're a quarter of a cycle apart along the same line, or if the fields are at right angles and in step or opposite.",
      "Is the question about energy? Square the total field, at the very end.",
    ],
    say: {
      ask: "How can switching off one of two senders make the radio louder?",
      points: ["Where you were, one wave came half a cycle after the other", "One pushed up while the other pushed down, so they canceled", "Without the second sender, nothing cancels the first", "The energy you were missing had gone to other places"],
      model: "Where I was standing, one of the waves came half a cycle late. Whenever the first one pushed the electrons in my radio up, the second pushed them down just as hard, so nothing happened. With the second sender off, nothing cancels the first one anymore, and I hear it. No energy had been lost before. It had gone to places where the two waves arrive in step.",
    },
    step: "Two senders at once",
    before: { lesson: "vectors", what: "how to add arrows, tip to tail" },
    make: (r, level): Made | null => {
      const top = (A: number, B: number, lag: number) => { let most = 0; for (let i = 0; i < 3600; i++) { const t = (i * Math.PI) / 1800; most = Math.max(most, Math.abs(A * Math.cos(t) + B * Math.cos(t - 2 * Math.PI * lag))); } return most; };
      if (level === 1) {
        const [A, B] = r.some([2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15], 2), lag = r.pick([0.5, 1, 1.5, 2, 2.5, 0.5, 1.5]), far = r.chance(0.5), same = Number.isInteger(lag), words = { 0.5: "half a", 1: "one whole", 1.5: "one and a half", 2: "two whole", 2.5: "two and a half" }[lag]!, some = lag > 1 ? "s" : "", ans = same ? A + B : Math.abs(A - B);
        return {
          question: far ? `Two upright antennas run in step. Where you are, very far away, they would give you fields of ${A} mV/m and ${B} mV/m on their own. The second one is ${words} wavelength${some} farther away than the first. How strong is the field you get from both?` : `Two radio waves arrive at your antenna, with fields of ${A} mV/m and ${B} mV/m that both point up and down. The second comes ${words} cycle${some} after the first. How strong is the field of both together?`,
          right: { value: ans, why: same ? `${capital(words)} ${far ? "wavelength" : "cycle"}${some} apart, crest falls on crest again. So the two push together: ${A} + ${B} = ${ans} mV/m.` : `${lag > 1 ? "Leave out the whole cycles, and half a cycle is left." : "Half a cycle later, the second pushes down when the first pushes up."} So they work against each other: ${Math.max(A, B)} − ${Math.min(A, B)} = ${ans} mV/m.` },
          wrong: [
            { value: same ? Math.abs(A - B) : A + B, why: same ? "You treated them as opposite. But after a whole cycle the wave is back at the same point of its swing." : "You added the sizes. But at every moment one is pushing against the other.", mistake: same ? "half-always-kills" : "sizes-only", work: [same ? `${Math.max(A, B)} − ${Math.min(A, B)} = ${Math.abs(A - B)}` : `${A} + ${B} = ${A + B}`] },
            ...(same ? [] : [{ value: 0, why: "They do work against each other. But they aren't equally strong, so the stronger one doesn't cancel completely.", mistake: "half-always-kills" }]),
            { value: Math.max(A, B), why: "That's only the stronger of the two. The other one is there as well.", mistake: "left-out" },
            { value: ans * ans, why: "That's the square, which belongs to the energy. The question is about the field.", mistake: "field-for-energy", work: [`${ans}² = ${ans * ans}`] },
          ],
          typed: { unit: "mV/m", hint: "How late is the second wave, if you leave out whole cycles? Do the two push the same way then, or opposite ways?" },
          solution: [far ? `Each extra wavelength of distance costs one cycle, so the second wave comes ${words} cycle${some} late.` : `The second wave comes ${words} cycle${some} late.`, same ? "After whole cycles a swing is back where it was, so the two are in step." : "After half a cycle a swing is doing the opposite, so one pushes up when the other pushes down.", same ? `In step the fields add: ${A} + ${B} = ${ans} mV/m.` : `What's left is the difference of the sizes: ${Math.max(A, B)} − ${Math.min(A, B)} = ${ans} mV/m.`],
          sense: `Whatever the timing, the total has to be between ${Math.abs(A - B)} and ${A + B}.`,
          proof: () => top(A, B, lag),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const f = r.pick([50, 60, 75, 100, 120, 150, 200, 250, 300, 500, 600]), half = 150 / f;
          return {
            question: `Two equal antennas run in step at ${f} million cycles a second. You're far away, equally far from both, and your meter shows a strong signal. How many meters straight back do you have to move one of them before the meter first drops to zero?`,
            right: { value: half, why: `One wave is 300 ÷ ${f} = ${num(2 * half)} m long. Half of that, ${num(half)} m, makes its field arrive half a cycle late.` },
            wrong: [
              { value: 2 * half, why: "That's a whole wavelength. Its crests then fall on the next crests of the other wave, and the signal is strong again.", mistake: "stopped-early", work: [`300 ÷ ${f} = ${num(2 * half)} m`] },
              { value: half / 2, why: "That's a quarter of a wavelength. The signal is weaker there, but it doesn't vanish.", mistake: "half-always-kills", work: [`${num(2 * half)} ÷ 4 = ${num(half / 2)} m`] },
              { value: f / 600, why: "The fraction is upside down. A higher frequency makes shorter waves, so you'd have to move it less.", mistake: "upside-down", work: [`${f} ÷ 300 ÷ 2 = ${num(f / 600)}`] },
            ],
            typed: { unit: "m", hint: "How long is one wave? And how much of that makes a wave come half a cycle late?" },
            solution: [`The wavelength is the speed divided by the frequency: 300,000,000 ÷ ${f},000,000 = ${num(2 * half)} m.`, "For silence, one wave has to come half a cycle late, so that it pushes down when the other pushes up.", `In half a cycle a wave goes half a wavelength, and ${num(2 * half)} ÷ 2 = ${num(half)} m.`],
            sense: "When you're far away, this little extra distance hardly makes its field any weaker, so the two cancel almost completely.",
            proof: () => { let back = 0; const step = half / 2000, wave = 3e8 / (f * 1e6); while (Math.cos((2 * Math.PI * back) / wave) > -0.999999) back += step; return back; },
          };
        }
        if (kind === 1) {
          const wave = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 3, 4, 6, 10]), m = r.pick([0.5, 1, 1.5, 2, 2.5, 3]), same = Number.isInteger(m), more = wave * m, t4 = "4 times as much", t2 = "Twice as much", t0 = "Nothing at all", ans = same ? t4 : t0;
          return {
            question: `Two equal senders run in step, with waves ${num(wave)} m long. You're far away, and one of them is ${num(more)} m farther from you than the other. How much energy does your receiver get, compared with one sender alone?`,
            right: { text: ans, value: ans, why: same ? `In wavelengths, the extra distance is ${num(m)}. That's a whole number, so the waves are in step, and twice the field is four times the energy.` : `In wavelengths, the extra distance is ${num(m)}. That leaves half a cycle, so they're opposite, and equal fields cancel.` },
            wrong: [
              { text: t2, value: t2, why: "Two senders, twice the energy: that's right on average over all directions, if they stand well apart. In any one place it depends on the timing.", mistake: "sizes-only" },
              same ? { text: t0, value: t0, why: "One is late, but by whole cycles, so crest falls on crest again.", mistake: "half-always-kills" } : { text: t4, value: t4, why: "That's what you'd get if they were in step. Here one is late by half a cycle.", mistake: "left-out" },
              { text: "The same amount", value: "same", why: "That would be true if only one of them reached you. But both do, and what counts is how their pushes fit together.", mistake: "left-out" },
            ],
            solution: [`Turn the extra distance into wavelengths: ${num(more)} ÷ ${num(wave)} = ${num(m)}.`, same ? "That's a whole number of cycles, so the second wave fits exactly on the first." : "Leave out any whole ones, and a half is left. So one pushes up when the other pushes down.", same ? "The fields add up to twice the size, and the energy goes as the square: 2 × 2 = 4." : "The two fields are the same size, so nothing is left, and no energy either."],
            sense: "In other places it's different. Over all directions together, two senders that stand well apart send out twice the energy of one.",
            proof: () => { const e = top(1, 1, more / wave) ** 2; return e > 3.9 ? t4 : e < 0.1 ? t0 : t2; },
          };
        }
        const A = r.pick([4, 5, 6, 8, 10, 12, 20]), B = round(A * r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8]), 4), s = (A - B) / A;
        if (!Number.isInteger(B * 10)) return null;
        return {
          question: `Sender 1 alone gives you a field of ${A} mV/m. A second wave, whose field alone would be ${num(B)} mV/m, arrives half a cycle later, along the same line. With both on, what share of sender 1's energy do you get? Answer with a number between 0 and 1.`,
          right: { value: s * s, why: `The field that's left is ${A} − ${num(B)} = ${num(A - B)} mV/m, a share of ${num(s)}. The energy goes as the square: ${num(s * s)}.` },
          wrong: [
            { value: s, why: "That's the share of the field. For the energy, square it.", mistake: "field-for-energy", work: [`${num(A - B)} / ${A} = ${num(s)}`] },
            { value: 1 - (B / A) ** 2, why: "You subtracted one energy from the other. But it's the fields that add and cancel, and only after that do you square.", mistake: "sizes-only", work: [`1 − ${num(B / A)}² = ${num(1 - (B / A) ** 2)}`] },
            { value: ((A + B) / A) ** 2, why: "You added the fields. But half a cycle apart, they push against each other.", mistake: "sizes-only", work: [`(${A} + ${num(B)}) / ${A} = ${num((A + B) / A)}`, `${num((A + B) / A)}² = ${num(((A + B) / A) ** 2)}`] },
            { value: 0, why: "They'd cancel completely only if they were equally strong.", mistake: "half-always-kills" },
          ],
          typed: { unit: "", hint: "First find the field that's left. Then compare the energies, which go as the square." },
          solution: ["Half a cycle apart, the two fields push against each other at every moment.", `What's left is ${A} − ${num(B)} = ${num(A - B)} mV/m.`, `That's ${num(A - B)} / ${A} = ${num(s)} of sender 1's field.`, `The energy goes as the square: ${num(s)}² = ${num(s * s)}.`],
          sense: "Adding a sender made your signal weaker. That can only happen because fields add as arrows.",
          proof: () => (top(A, B, 0.5) / top(A, 0, 0)) ** 2,
        };
      }
      if (r.chance(0.6)) {
        const [a, b, c] = r.pick(TRIPLES), k = c > 12 ? 1 : r.pick([1, 2, 3]), crossed = r.chance(0.55), half = r.chance(0.5), [A, B] = [a * k, b * k], R = c * k;
        const wave = r.pick([2, 3, 4, 6, 8, 12]), whole = r.pick([0, 1, 2]);
        return {
          question: crossed
            ? `One sending rod is upright, and a second one lies flat, across your line of sight. On their own they give you fields of ${A} mV/m and ${B} mV/m. ${half ? "The second wave arrives half a cycle after the first." : "Both waves arrive in step."} How large is the total field at its greatest?`
            : `Two upright antennas run in step with waves ${wave} m long. Far away, they would give you ${A} mV/m and ${B} mV/m on their own. One of them is ${num(wave * (whole + 0.25))} m farther from you than the other. How large is the total field at its greatest?`,
          right: { value: R, why: crossed ? `One field points up and down, the other sideways. They're two arrows at a right angle, so √(${A}² + ${B}²) = ${R} mV/m, ${half ? "and the half cycle only makes the sum slant the other way" : "along a slanted line"}.` : `In wavelengths, the extra distance is ${num(whole + 0.25)}, so one wave is a quarter of a cycle late. That makes the greatest sum √(${A}² + ${B}²) = ${R} mV/m.` },
          wrong: [
            { value: Math.abs(A - B), why: crossed ? "You treated them as if they were on the same line. But an upright push and a level one never work against each other." : "That's the sum for half a cycle. Here it's a quarter.", mistake: "half-always-kills", work: [`${Math.max(A, B)} − ${Math.min(A, B)} = ${Math.abs(A - B)}`] },
            { value: A + B, why: crossed ? "You added two arrows at a right angle as if they pointed the same way." : "That's the sum in step. A quarter of a cycle apart, the two crests never come together.", mistake: "sizes-only", work: [`${A} + ${B} = ${A + B}`] },
            { value: R * R, why: "That's the square of the field. You still have to take the root.", mistake: "stopped-early", work: [`${A}² + ${B}² = ${num(R * R)}`] },
            { value: Math.max(A, B), why: "That's the stronger one alone. The other one adds something, though not its full size.", mistake: "left-out" },
          ],
          typed: { unit: "mV/m", hint: crossed ? "Draw the two fields as arrows at one moment. How long is their sum?" : "What part of a cycle is one wave late? Think of how 1 and 1 gave 1.41." },
          solution: crossed
            ? ["The field of the upright rod is an arrow pointing up and down, and the field of the flat rod is an arrow pointing left and right.", half ? "Half a cycle apart, both are still at their greatest at the same moments. Up just goes with the opposite side now." : "They're in step, so both are at their greatest at the same moment.", `For two arrows at a right angle, ${A}² + ${B}² = ${num(R * R)}, and the root is ${R} mV/m.`, "No timing can make them cancel, because they don't lie along the same line."]
            : [`${num(wave * (whole + 0.25))} ÷ ${wave} = ${num(whole + 0.25)} wavelengths. ${whole ? "Leave out the whole ones, and a quarter is left." : "That's a quarter of a cycle."}`, "When one wave is at its crest, the other is just passing through zero.", `Think of each swing as the shadow of a turning arrow. A quarter of a cycle apart, the two arrows are at a right angle, so ${A}² + ${B}² = ${num(R * R)}.`, `The root is ${R} mV/m, the greatest height of the sum.`],
          sense: `It's more than the larger one alone, ${Math.max(A, B)}, and less than the two sizes added, ${A + B}. With 1 and 1 it would be 1.41.`,
          proof: () => { if (!crossed) return top(A, B, whole + 0.25); let most = 0; for (let i = 0; i < 3600; i++) { const t = (i * Math.PI) / 1800; most = Math.max(most, Math.hypot(A * Math.cos(t), B * Math.cos(t + (half ? Math.PI : 0)))); } return most; },
        };
      }
      const [hi, lo] = r.some([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14], 2).sort((p, q) => q - p), sum = 2 * hi, gap = 2 * lo, strong = r.chance(0.5), big = hi + lo, small = hi - lo, ans = strong ? big : small;
      if (small < 1 || big > 20) return null;
      return {
        question: `Two antennas far away send to you in step. One of them is slowly moved back, away from you, and the energy you receive swings between ${num(sum * sum)} and ${num(gap * gap)} units, where a field of 1 mV/m brings 1 unit. How large is the field of the ${strong ? "stronger" : "weaker"} antenna alone, in mV/m?`,
        right: { value: ans, why: `The roots are ${sum} and ${gap}. One is the sum of the two fields and the other is their difference, so the fields are ${big} and ${small} mV/m.` },
        wrong: [
          { value: strong ? small : big, why: `That's the ${strong ? "weaker" : "stronger"} one of the two. The question asks for the other.`, mistake: "stopped-early", work: [`(${sum} ${strong ? "−" : "+"} ${gap}) / 2 = ${strong ? small : big}`] },
          { value: strong ? sum : gap, why: `${strong ? sum : gap} mV/m is the total field at its ${strong ? "strongest" : "weakest"}, from both antennas together.`, mistake: "left-out", work: [`√${num((strong ? sum : gap) ** 2)} = ${strong ? sum : gap}`] },
          { value: (sum * sum + (strong ? 1 : -1) * gap * gap) / 2, why: "You worked with the energies. But it's the fields that add and subtract, so take the roots first.", mistake: "field-for-energy", work: [`(${num(sum * sum)} ${strong ? "+" : "−"} ${num(gap * gap)}) / 2 = ${num((sum * sum + (strong ? 1 : -1) * gap * gap) / 2)}`] },
        ],
        typed: { unit: "mV/m", hint: "Turn both energies into fields. How do these two numbers come from the fields of the two antennas?" },
        solution: [
          `The energy goes as the square of the field, so take the roots. At its strongest the total field is ${sum} mV/m, and at its weakest ${gap} mV/m.`,
          `In step the two fields add: large + small = ${sum}.`,
          `Half a wavelength farther back they're opposite: large − small = ${gap}.`,
          `Add the two lines, and twice the large one is ${sum + gap}. So it's ${big} mV/m, and the small one is ${sum} − ${big} = ${small} mV/m.`,
        ],
        sense: `To check, ${big} + ${small} = ${sum} and ${big} − ${small} = ${gap}. The energy never falls to zero, because the two aren't equally strong.`,
        proof: () => { const x = solve((q) => top(q, sum - q, 0.5) - gap, sum / 2, sum); return strong ? x : sum - x; },
      };
    },
  },
  {
    id: "wavelength", name: "How long a wave is",
    spot: "The question links a frequency with a wavelength, or asks how many waves fit somewhere.",
    teach: [
      "A machine makes paper streamers. The paper comes out at a steady speed, and a knob sets how often a red dot gets stamped on it. If you stamp twice as often, the dots end up twice as close together, but the paper doesn't move any faster. The dots are the crests of a wave, and this paper always moves at the speed of light.",
      "With numbers: a wave goes 300 million meters in a second. If 100 million crests leave during that second, they're spread over 300 million meters, so they're 3 m apart. The wavelength is the speed divided by the frequency.",
      "The same idea answers two more questions. If you know the wavelength, the frequency is speed ÷ wavelength. And to find how many waves fit into some distance, divide it by the length of one wave.",
      "Here's a handy version for radio: divide 300 by the frequency in millions of cycles a second, and you get meters.",
    ],
    see: {
      demo: { plot: "emwave" },
      guess: "At 100 MHz, which is 100 million cycles a second, one wave is 3 m long. Go up to 200 MHz. Does the wave get longer or shorter, or does it move faster? Then follow one crest while you move the time ahead to 10 nanoseconds.",
      saw: "It gets shorter, 1.5 m. In 10 nanoseconds every crest moves ahead by 3 m, whether it's 100 MHz or 200 MHz. The frequency changes how close together the crests are, and never how fast they go.",
    },
    plan: [
      "Write the frequency as a plain number of cycles in one second.",
      "Wavelength = speed ÷ frequency. Frequency = speed ÷ wavelength.",
      "To find how many waves fit into a distance: distance ÷ wavelength.",
      "Test it: a higher frequency has to give shorter waves.",
    ],
    say: {
      ask: "Do X-rays travel faster than radio waves, since they have so much more energy?",
      points: ["No, in empty space both go at the speed of light", "They're the same kind of thing, traveling fields", "X-rays have a very much higher frequency", "So their crests are very much closer together"],
      model: "No. Both are the same thing, fields sent out by accelerated charges, and in empty space both go at the speed of light. The difference is the frequency. For X-rays it's billions of times higher, so the crests are billions of times closer together. Each X-ray photon also carries more energy, but it doesn't arrive any sooner.",
    },
    step: "How long is a wave?",
    before: { lesson: "describing-motion", what: "distance, speed and time" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [set, list, word, size] = r.pick([["An FM station sends", [88, 90, 92, 96, 98, 100, 102, 104, 106], "million", 1e6], ["A long-wave station sends", [150, 160, 180, 198, 216, 240, 252], "thousand", 1e3], ["An AM station sends", [540, 600, 720, 750, 900, 1200, 1500], "thousand", 1e3], ["A short-wave station sends", [6, 7.5, 10, 12, 15, 18, 20], "million", 1e6], ["A wireless network sends", [2.4, 5, 6], "billion", 1e9], ["A cell phone sends", [0.8, 0.9, 1.8, 2.1, 3.5], "billion", 1e9], ["A weather radar sends", [3, 5.6, 9.4, 10], "billion", 1e9], ["A small walkie-talkie sends", [27, 150, 446], "million", 1e6]] as const);
        const f = r.pick(list), hz = f * size, L = C / hz;
        return {
          question: `${set} ${num(f)} ${word} waves a second. At 300,000,000 m/s, how long is each wave?`,
          right: { value: L, why: `The waves sent in one second fill 300,000,000 m, so each is 300,000,000 ÷ ${plain(hz)} = ${num(L)} m long.` },
          wrong: [
            { value: 1 / L, why: "You divided the frequency by the speed. That way, a higher frequency would make longer waves.", mistake: "upside-down", work: [`${plain(hz)} ÷ 300,000,000 = ${num(1 / L)}`] },
            { value: L * 1000, why: `A factor of a thousand got lost. A ${word} is ${plain(size)}.`, mistake: "lost-units", work: [`${num(L * 1000)} m would be a thousand times too long.`] },
            { value: C / f, why: `You divided by ${num(f)} and left out the word ${word}.`, mistake: "left-out", work: [`300,000,000 ÷ ${num(f)} = ${num(C / f)}`] },
          ],
          typed: { unit: "m", hint: "In one second the first wave gets 300,000,000 m away. How many waves fill that distance?" },
          solution: ["In one second the first crest gets 300,000,000 m away.", `Behind it are all the waves sent during that second, ${plain(hz)} of them.`, `So each one is 300,000,000 ÷ ${plain(hz)} = ${num(L)} m long.`],
          sense: L > 1000 ? "That's longer than a kilometer. Waves like these follow the ground far beyond the horizon." : L > 100 ? "That's as long as several football fields. Stations like this need very tall masts." : L > 10 ? "That's about as long as a row of houses." : L > 1 ? "That's about as long as a room or a car, and the antennas for these waves are around that size too." : "You could hold one wave in your hands. Antennas for waves like these are small enough to fit into a phone.",
          // Another way: count the time for one shake, and let the wave run for just that long.
          proof: () => { const one = 1 / hz; let far = 0; for (let i = 0; i < 1000; i++) far += (C * one) / 1000; return far; },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const nm = r.pick([400, 420, 450, 480, 500, 520, 540, 550, 580, 600, 620, 650, 680, 700, 300, 1000, 1500]), t = 300000 / nm, what = nm < 400 ? "Ultraviolet light" : nm > 700 ? "Infrared light from a laser" : `${nm < 450 ? "Violet" : nm < 490 ? "Blue" : nm < 560 ? "Green" : nm < 590 ? "Yellow" : nm < 630 ? "Orange" : "Red"} light`;
          return {
            question: `${what} has waves ${num(nm)} nanometers long. A nanometer is a billionth of a meter. How many trillion waves arrive in one second? (A trillion is a million million, and light goes 3 × 10⁸ m/s.)`,
            right: { value: t, why: `3 × 10⁸ ÷ (${num(nm)} × 10⁻⁹) = ${num(t * 1e12)} waves in a second, and that's ${num(t)} trillion.` },
            wrong: [
              { value: t / 1000, why: "A factor of a thousand got lost. A trillion is 10¹².", mistake: "lost-units", work: [`${num(t / 1000)} trillion is ${num(t * 1e9)}`] },
              { value: nm / 3, why: "You turned the fraction over. Longer waves mean fewer of them in a second.", mistake: "upside-down", work: [`${num(nm)} ÷ 3 = ${num(nm / 3)}`] },
              { value: 0.3 * nm, why: "You multiplied the speed by the length. The number of waves in a second is the speed divided by the length.", mistake: "upside-down", work: [`3 × 10⁸ × ${num(nm)} × 10⁻⁹ = ${num(0.3 * nm)}`] },
            ],
            typed: { unit: "trillion", hint: "All the waves on a stretch of 3 × 10⁸ m arrive in one second. How many fit on it?" },
            solution: ["In one second, a stretch of light 3 × 10⁸ m long arrives.", `Each wave takes up ${num(nm)} × 10⁻⁹ m = ${num(nm * 1e-9)} m of it.`, `3 × 10⁸ ÷ (${num(nm * 1e-9)}) = ${num(t * 1e12)}.`, `A trillion is 10¹², so that's ${num(t)} trillion.`],
            sense: "Visible light goes from about 430 to 750 trillion. Red has the lowest frequency and violet the highest.",
            proof: () => solve((n) => n * nm * 1e-9 * 1e12 - C, 1, 1e4),
          };
        }
        if (kind === 1) {
          const nm = r.pick([400, 450, 500, 550, 600, 650, 700]), [thing, mm] = r.pick([["the thickness of a hair, 0.07 mm", 0.07], ["the thickness of a sheet of paper, 0.1 mm", 0.1], ["the thickness of plastic film, 0.02 mm", 0.02], ["the width of a pencil line, 0.5 mm", 0.5], ["one millimeter", 1], ["the thickness of a coin, 2 mm", 2]] as const), n = (mm * 1e6) / nm;
          return {
            question: `How many waves of light with a wavelength of ${nm} nanometers, laid end to end, fit into ${thing}? A nanometer is a millionth of a millimeter.`,
            right: { value: n, why: `In nanometers the whole length is ${num(mm * 1e6)}, and ${under(mm * 1e6)} ÷ ${nm} = ${num(n)}.` },
            wrong: [
              { value: n / 1000, why: "You counted a thousand nanometers in a millimeter, but there are a million.", mistake: "lost-units", work: [`${num(mm * 1000)} ÷ ${nm} = ${num(n / 1000)}`] },
              { value: 1 / n, why: "You divided the wrong way around. That tells you what fraction of one wave would be as long as the whole thing.", mistake: "upside-down", work: [`${nm} ÷ ${under(mm * 1e6)} = ${num(1 / n)}`] },
              { value: mm * 1e6, why: "That's the length in nanometers. Each wave takes up many of them.", mistake: "stopped-early", work: [`${num(mm)} × 1,000,000 = ${num(mm * 1e6)}`] },
            ],
            typed: { unit: "waves", hint: "Turn the length into nanometers first. Then divide by the length of one wave." },
            solution: [`A millimeter is a million nanometers, so the whole length is ${num(mm)} × 1,000,000 = ${num(mm * 1e6)} nanometers.`, `Each wave takes up ${nm} of them.`, `${num(mm * 1e6)} ÷ ${nm} = ${num(n)} waves.`],
            sense: "Light waves are short compared with everything you can touch. That's why you never notice in daily life that light is a wave.",
            proof: () => { let gone = 0, count = 0; while (gone < mm * 1e6) { gone += nm / 20; count += 0.05; } return count - (gone - mm * 1e6) / nm; },
          };
        }
        const L = r.pick([0.6, 0.75, 1, 1.2, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 7.5, 10, 12, 15, 20]), f = 150 / L;
        return {
          question: `An antenna works best when its rods together are half a wavelength long. What frequency is an antenna of ${num(L)} m made for, in millions of cycles a second?`,
          right: { value: f, why: `The whole wave is 2 × ${num(L)} = ${num(2 * L)} m long, and 300 ÷ ${num(2 * L)} = ${num(f)} million cycles a second.` },
          wrong: [
            { value: 2 * f, why: `You took the ${num(L)} m for the whole wave, but it's only half of one.`, mistake: "left-out", work: [`300 ÷ ${num(L)} = ${num(2 * f)}`] },
            { value: f / 2, why: `You took the ${num(L)} m for one rod alone, which would be a quarter of a wave. But the ${num(L)} m is both rods together, and that's half a wave.`, mistake: "left-out", work: [`4 × ${num(L)} = ${num(4 * L)} m`, `300 ÷ ${num(4 * L)} = ${num(f / 2)}`] },
            { value: 2 * L, why: `${num(2 * L)} m is the wavelength. The question asks for the frequency.`, mistake: "stopped-early", work: [`2 × ${num(L)} = ${num(2 * L)}`] },
          ],
          typed: { unit: "million", hint: "How long is the whole wave? In one second, 300 million meters of waves like that go out." },
          solution: [`The antenna is half a wave long, so the whole wave is 2 × ${num(L)} = ${num(2 * L)} m.`, "In one second, 300 million meters of the wave go out.", `300 million ÷ ${num(2 * L)} = ${num(f)} million waves in each second.`],
          sense: f > 80 && f < 110 ? "That's in the FM band." : f >= 200 ? "Small antennas go with high frequencies. That's why a phone doesn't need a long rod." : "Large antennas go with low frequencies, and small ones with high frequencies.",
          // Another way: the time a wave needs for one aerial length is half a cycle.
          proof: () => 1 / (2 * (L / C)) / 1e6,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const gap = r.pick([1, 2, 2.5, 3, 5, 6, 10]), k = r.pick([6, 8, 10, 15, 20, 25, 30]), f1 = gap * k, f2 = f1 + gap, d = 300 / gap;
        return {
          question: `One antenna sends out two waves at once, one with ${num(f1)} and one with ${num(f2)} million cycles a second. Right now, a crest of each is leaving the antenna. Freeze both waves at this moment. How many meters from the antenna is the first place where their crests line up again?`,
          right: { value: d, why: `At that place, exactly one more of the shorter waves has to fit in. Over 300 million meters there are ${num(gap)} million more of them, so that's one more every ${num(d)} m.` },
          wrong: [
            { value: 300 / f1, why: "That's the length of one of the longer waves. A little more than one of the shorter waves fits into it, so the crests don't line up there.", mistake: "left-out", work: [`300 ÷ ${num(f1)} = ${num(300 / f1)} m`] },
            { value: 300 / f1 - 300 / f2, why: "That's how much longer one wave is than the other. This small difference has to add up to a whole wave.", mistake: "stopped-early", work: [`${num(300 / f1, 5)} − ${num(300 / f2, 5)} = ${num(300 / f1 - 300 / f2)} m`] },
            { value: 300 / (f1 + f2), why: "You added the frequencies. What counts is how many more waves of one kind there are, and that's the difference.", mistake: "upside-down", work: [`300 ÷ ${num(f1 + f2)} = ${num(300 / (f1 + f2))} m`] },
          ],
          typed: { unit: "m", hint: "How many waves of each kind fit into 300 million meters? How many more of one than of the other?" },
          solution: [
            `In 300 million meters there are ${num(f1)} million waves of one kind and ${num(f2)} million of the other.`,
            `So over this stretch, there are ${num(gap)} million more of the shorter waves.`,
            "The crests line up again where there's exactly one more.",
            `That takes 300 ÷ ${num(gap)} = ${num(d)} m. Up to there you have ${num(k)} waves of one kind and ${num(k + 1)} of the other.`,
          ],
          sense: "The closer the two frequencies are, the farther you have to go until there's a whole wave more of one kind.",
          // Another way: go out crest by crest of the slower wave, until a crest of the quicker one is there too.
          proof: () => { const [a, b] = [300 / f1, 300 / f2]; let n = 1; while (Math.abs((n * a) / b - Math.round((n * a) / b)) > 1e-6) n++; return n * a; },
        };
      }
      if (kind === 1) {
        const [w1, L1] = r.pick([["a dental X-ray 0.03 nanometers long", 0.03], ["an X-ray 0.1 nanometers long", 0.1], ["an ultraviolet wave of 250 nanometers", 250], ["a gamma ray 0.002 nanometers long", 0.002]] as const), [w2, L2] = r.pick([["green light of 500 nanometers", 500], ["violet light of 400 nanometers", 400], ["red light of 700 nanometers", 700], ["yellow light of 600 nanometers", 600], ["infrared light of 1,500 nanometers", 1500]] as const), n = L2 / L1;
        return {
          question: `The energy of one photon is proportional to the frequency. Take two waves: ${w1}, and ${w2}. How many times as much energy does a photon of the first kind carry?`,
          right: { value: n, why: `Both go at the same speed, so the wave that's ${num(n)} times shorter has ${num(n)} times the frequency.` },
          wrong: [
            { value: 1 / n, why: "You divided the lengths the wrong way around. The shorter wave has the higher frequency, and so more energy.", mistake: "upside-down", work: [`${num(L1)} ÷ ${num(L2)} = ${num(1 / n)}`] },
            { value: n * n, why: "You squared it. That belongs to the energy of a field. The energy of one photon is just proportional to the frequency.", mistake: "field-for-energy", work: [`${mid(n)}² = ${num(n * n)}`] },
          ],
          typed: { unit: "times", hint: "Which of the two has the higher frequency, and by how many times? Both go at the same speed." },
          solution: ["Both waves go at the speed of light, so frequency = speed ÷ wavelength.", `The ratio of the wavelengths is ${num(L2)} / ${num(L1)} = ${num(n)}.`, `So the first one has ${num(n)} times the frequency.`, `The energy of a photon is proportional to that, so it's ${num(n)} times as much.`],
          sense: n > 1000 ? "That's why X-rays can knock electrons out of the atoms in your body, and visible light can't." : "That's why ultraviolet light gives you a sunburn, and longer waves don't.",
          proof: () => { const f = (nm: number) => { let one = 0; for (let i = 0; i < 100; i++) one += (nm * 1e-9) / C / 100; return 1 / one; }; return f(L1) / f(L2); },
        };
      }
      const f = r.pick([1, 3, 5, 9, 10]), T = r.pick([0.1, 0.2, 0.5, 1, 1.5, 2]), many = f * 1000 * T, long = 300 * T, waves = r.chance(0.5);
      return {
        question: `A radar shakes its charges ${f === 1 ? "a billion" : `${f} billion`} times a second, but only for ${T === 1 ? "a millionth" : `${num(T)} millionths`} of a second. Then it listens. ${waves ? "How many waves are there in this one pulse" : "How many meters long is the pulse, from its first wave to its last, as it travels"}?`,
        right: waves ? { value: many, why: `${num(f * 1e9)} waves a second for ${num(T * 1e-6)} seconds makes ${num(many)} waves.` } : { value: long, why: `When the last wave leaves, the first has already gone 3 × 10⁸ × ${num(T * 1e-6)} = ${num(long)} m.` },
        wrong: [
          waves ? { value: long, why: "That's the length of the pulse in meters. The question asks for the number of waves.", mistake: "stopped-early", work: [`3 × 10⁸ × ${num(T * 1e-6)} = ${num(long)} m`] } : { value: 0.3 / f, why: "That's the length of a single wave, and the pulse has many of them.", mistake: "stopped-early", work: [`0.3 ÷ ${f} = ${num(0.3 / f)} m`] },
          { value: (waves ? many : long) * 1000, why: "A millionth of a second is 10⁻⁶, not 10⁻³.", mistake: "lost-units", work: [waves ? `${num(f * 1e9)} × ${num(T * 1e-3)} = ${num(many * 1000)}` : `3 × 10⁸ × ${num(T * 1e-3)} = ${num(long * 1000)}`] },
          waves ? { value: long * (0.3 / f), why: "You multiplied the length of the pulse by the length of one wave. To see how many fit, divide.", mistake: "upside-down", work: [`${num(long)} × ${num(0.3 / f)} = ${num(long * (0.3 / f))}`] } : { value: many, why: "That's the number of waves in the pulse. The question asks how long they are together.", mistake: "stopped-early", work: [`${num(f * 1e9)} × ${num(T * 1e-6)} = ${num(many)}`] },
        ],
        typed: { unit: waves ? "waves" : "m", hint: waves ? "How many shakes are there in this short time?" : "How far has the first wave gone when the last one leaves?" },
        solution: waves
          ? [`Each shake makes one wave, and there are ${num(f * 1e9)} shakes in a second.`, `The sender is on for ${num(T * 1e-6)} seconds.`, `${num(f * 1e9)} × ${num(T * 1e-6)} = ${num(many)} waves.`, `You can check it with the lengths. The pulse is ${num(long)} m long, one wave is ${num(0.3 / f)} m, and ${num(long)} ÷ ${num(0.3 / f)} is ${num(many)} as well.`]
          : ["The first wave leaves at the start and travels at 3 × 10⁸ m/s.", `The last one leaves ${num(T * 1e-6)} seconds later.`, `By then the first has gone 3 × 10⁸ × ${num(T * 1e-6)} = ${num(long)} m, and that's the length of the pulse.`, "The frequency doesn't matter for this. It only tells you how many waves are packed into that length."],
        sense: "The shorter the pulse, the better a radar can tell apart two airplanes that fly close to each other.",
        proof: () => { const one = C / (f * 1e9), stretch = C * T * 1e-6; return waves ? stretch / one : one * Math.round(f * 1e9 * T * 1e-6); },
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "electromagnetic-radiation", mistakes, ideas,
  questions: {
    // The Sun is 150 million km away and light goes 300,000 km each second.
    cshjw3: {
      idea: "late-news", level: 1,
      typed: [
        { value: 8.33, why: "That's the time in minutes. The question asks for seconds.", mistake: "lost-units", work: ["500 ÷ 60 = 8.33"] },
        { value: 0.002, why: "You divided the speed by the distance. That way, we'd see a Sun twice as far away sooner.", mistake: "upside-down", work: ["300,000 ÷ 150,000,000 = 0.002"] },
        { value: 0.5, why: "You took the distance in kilometers and the speed in meters, so your time came out a thousand times too short.", mistake: "lost-units", work: ["150,000,000 ÷ 300,000,000 = 0.5"] },
      ],
      solution: ["No news travels faster than light, and light goes 300,000 km in each second.", "The distance is 150 million km. How many times does 300,000 km fit into it?", "150,000,000 ÷ 300,000 = 500, so 500 seconds pass."],
      sense: "That's a little over 8 minutes. Moonlight takes 1.3 seconds to cover 384,000 km, and the Sun is about 400 times as far away.",
    },
    // A charge wiggles sideways. You move twice as far away. Why half, and not a quarter?
    "1r40xxv": {
      idea: "fading", level: 2, options: [null, { mistake: "field-for-energy" }, { mistake: "own-kind" }],
      solution: ["Radiation comes from the third part of the law, which watches the arrow e that points at the charge and copies how sharply its turning changes.", "If the charge moves sideways by x, the tip of this arrow moves by x/r.", "From twice as far away, the same x turns the arrow through half the angle. So everything about its turning is halved, and the field with it.", "The energy on each square meter goes as the square of the field, so it drops to a quarter. That fits the growing sphere, but it's a result and not the reason."],
      sense: "Watch a friend wave at you from 10 m and then from 20 m. The same waving looks half as large.",
    },
    // You shake the same electron just as far, but only half as many times a second.
    vd58h1: {
      idea: "copy-of-acceleration", level: 1, options: [{ mistake: "rhythm-once" }, { mistake: "rhythm-once" }, null],
      solution: ["The field copies the acceleration, so let's see what happens to that.", "The electron covers the same distance in twice the time, so it reaches only half the speed.", "It also takes twice as long to gain that half speed. Half as much in twice the time is a quarter of the acceleration.", "The formula a = ω² x says the same. If ω is halved and x stays the same, a is a quarter."],
      sense: "At a tenth of the frequency you'd have only a hundredth of the field. Slow shaking hardly radiates.",
    },
    // At 10 km from a radio mast the radiation field is 8 millivolts per meter.
    ytwl46: {
      idea: "fading", level: 1,
      typed: [
        { value: 0.5, why: "You used the square of the distance. That's how the ordinary field fades, and the energy too. The radiation field goes as 1/r.", mistake: "wrong-fading", work: ["40 / 10 = 4", "8 ÷ 4² = 0.5"] },
        { value: 32, why: "You multiplied. But farther away, the field has to be weaker.", mistake: "upside-down", work: ["8 × 4 = 32"] },
        { value: 0.2, why: "You divided by the 40 km itself. But the 8 mV/m was measured at 10 km, and that has to go in too.", mistake: "left-out", work: ["8 ÷ 40 = 0.2"] },
        { value: 4, why: "You took a root, as if you were going from an energy to a field. But the field itself goes as 1/r, so four times as far means four times weaker.", mistake: "field-for-energy", work: ["√4 = 2", "8 ÷ 2 = 4"] },
      ],
      solution: ["Compare the two distances: 40 / 10 = 4, so you are four times as far away.", "The radiation field goes as 1/r, so four times as far means four times weaker.", "8 ÷ 4 = 2 mV/m."],
      sense: "The energy on each square meter is 16 times less, because it goes as the square of the field. A radio can still pick it up easily.",
    },
    // What makes a charge give off light?
    "1mcg5uk": {
      idea: "what-radiates", level: 1, options: [{ mistake: "field-or-wave" }, null, { mistake: "speed-makes-light" }],
      solution: ["Go through the choices with the law. A charge at rest has only the ordinary field, and that stays with it.", "A charge that glides steadily takes its field along. Someone flying beside it sees it at rest, so it can't shine.", "Only when the velocity changes does the field far out have to be corrected. This correction runs outward, and that's the light."],
      sense: "This fits every source you know: hot atoms jostling each other, electrons swinging in an antenna, electrons crashing into metal.",
    },
    // The sending rod stands upright. You turn your receiving rod until it lies flat.
    "1valkdi": {
      idea: "sideways-part", level: 1, options: [{ mistake: "every-direction" }, { mistake: "wrong-share" }, null],
      solution: ["The electrons in the sender move up and down, so the field that reaches you also points up and down.", "Your rod lies flat, so the field pushes its electrons across the thin rod, where they have no room to go.", "The share of the field along the rod is cos 90° = 0, so no current flows and the meter shows nothing."],
      sense: "Turn the rod upright again and the full signal is back. The wave was there all the time.",
    },
    // One sending rod is upright, the other lies flat. Can shifting one by half a cycle make silence?
    "1dvgx0q": {
      idea: "two-senders", level: 3, options: [null, { mistake: "half-always-kills" }, { mistake: "silent-meter" }],
      solution: ["Draw the two fields as arrows. One points up and down, the other left and right.", "In step they're largest at the same moment. The sum is an arrow along a slanted line, 1.41 times as long as each one.", "Shift one by half a cycle, and up goes with left instead of right. The sum slants the other way and is just as long.", "To cancel, two arrows of the same size have to point exactly opposite ways, and these two never do."],
      sense: "It's like walking 1 m north and then 1 m east or west. You end up in different places, but never back where you started.",
    },
    // A radio station sends 100 million waves a second.
    u1g0c1: {
      idea: "wavelength", level: 1,
      typed: [
        { value: 1 / 3, why: "You divided the frequency by the speed. That way, a higher frequency would make longer waves.", mistake: "upside-down", work: ["100,000,000 ÷ 300,000,000 = 0.333"] },
        { value: 3e6, why: "You divided by 100 and left out the word million.", mistake: "left-out", work: ["300,000,000 ÷ 100 = 3,000,000"] },
        { value: 3e16, why: "You multiplied. But all the waves of one second have to share the 300,000,000 m, so divide.", mistake: "upside-down", work: ["300,000,000 × 100,000,000 = 3 × 10¹⁶"] },
        { value: 0.003, why: "You took the speed in kilometers a second, so your answer is in kilometers too, and 0.003 km is 3 m.", mistake: "lost-units", work: ["300,000 ÷ 100,000,000 = 0.003"] },
      ],
      solution: ["In one second the first crest gets 300,000,000 m away.", "Behind it are the 100,000,000 waves sent during that second.", "Each one takes up 300,000,000 ÷ 100,000,000 = 3 m."],
      sense: "That's an FM station, and its waves are about as long as a small car.",
    },
    // When you look at the Andromeda galaxy, what is reaching your eye?
    "1prqj2g": {
      idea: "late-news", level: 2, options: [{ mistake: "field-or-wave" }, { mistake: "instant-news" }, null],
      solution: ["The ordinary field fades as 1/r², and the plus and minus charges in a galaxy cancel anyway, so it brings us nothing from there.", "What does arrive is the field sent out by accelerated charges, because it fades only as 1/r.", "Andromeda is about 2.5 million light-years away, so this news is 2.5 million years old.", "The field pushes on charges in your eye, and that's how you see it."],
      sense: "When this light set out, there were no people like us on Earth yet.",
    },
  },
};
