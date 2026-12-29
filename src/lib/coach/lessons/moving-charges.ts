/** The coach for "The field of a moving charge". */
import type { Random } from "../random";
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, num, PEOPLE, plus, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "at-once", habit: "everyday", name: "Felt right away",
    thinking: "Push a door and it moves right away. The Earth's pull is there day and night. Nothing in daily life ever shows you a push or a pull that's still on its way.",
    why: [
      "News crosses a room in mere billionths of a second, so you'd never notice the delay. Go farther away and it shows up. When people on Earth talked with the astronauts on the Moon, every answer came back more than two seconds late.",
      "If a pull were felt right away, you could send messages with it. Shake a charge here, watch another one jump on Mars, and you'd have a telegraph with no delay. Nobody has ever found anything like that. The speed limit has been measured for light, for electric forces and for gravity.",
    ],
    fix: "For every effect, ask how far away its cause is and divide by c. Until that much time has passed, nothing can have changed.",
    always: "Nothing changes until the news gets here, and that takes distance over c.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left out one part",
    thinking: "What you used is right, and you do need it. But something else belongs in the answer too: the trip back, a second source, a move or a turn in the meantime, or one last step. It's easy to miss, because what you already have looks like a result.",
    why: [
      "Say a package was shipped 2 days late and then spent 3 days on the road. If you count only one of those, you'll be waiting at the door on the wrong day.",
      "Nearly everything in this lesson has two parts like that. Something happens, and then the news of it has to travel. Or you step closer to a source, and your news also gets fresher. Each part gives a sensible number, but it takes both to answer the question.",
    ],
    fix: "Tell yourself the story from the beginning, and point to each number in the question as you use it. Is there one left over?",
    always: "Point to each number in the question. Did you use it?",
  },
  {
    id: "only-late", habit: "change", name: "Just the same, only later",
    thinking: "A radio show that reaches you a bit late is still the same show. So it seems a delay can't do anything else: take the old laws, put in the old charges, and everything is the same, only later.",
    why: [
      "Imagine a country where it's equally warm everywhere and gets one degree warmer every hour. Messengers bring you reports from the villages on foot. A village one hour farther away sends older news, so its report is one degree lower. Looking at your list, you'd swear it gets colder with distance, even though it doesn't.",
      "The delay is longer for places farther away, so it makes a slope where there wasn't one. And the slopes of φ and A are fields. That extra slope is the wave, and all the light there is comes from it.",
    ],
    fix: "Put the delay into φ and A first, and take the slopes afterward. A step outward changes your distance, but it also changes the age of your news.",
    always: "One step farther is also one step older. Count both.",
  },
  {
    id: "when-or-how-strong", habit: "names", name: "Mixed up when and how strong",
    thinking: "You know a delay has to change something, so you look for the change, and it's easy to look in the wrong place. Late news can seem like it should be weak news, or a wrong strength can look like bad timing.",
    why: [
      "Listen to thunder. How late it comes depends on the distance and the speed of sound. How loud it is depends on the lightning and on how far the sound has spread out. A letter that's a year old isn't written in paler ink.",
      "The formula keeps the two apart. The delay is inside, in the moment t − r/c, and the weakening is on the bottom, as 1/r. If nothing changes in time, the first one makes no difference at all, but the second is still there.",
    ],
    fix: "Ask two separate questions. Which moment am I feeling now? And how much did it weaken on the way here?",
    always: "t − r/c says when, 1/r says how strong.",
  },
  {
    id: "only-when-changing", habit: "limits", name: "One law for rest, another for change",
    thinking: "It's natural to sort the laws into two drawers, one for charges that sit still or move slowly and one for charges that change or move fast. Then each formula seems to work only in its own drawer, and wherever the old law still works, it seems nothing can be changing.",
    why: [
      "Think of a video of a stone lying on the ground. The video works perfectly well. Every frame shows the same thing, so it makes no difference whether you see today's frame or yesterday's.",
      "Now put a charge that never changes into q(t − r/c). At the earlier time it was the same as now, so you get the old law back. A good new law contains the old one, for all the cases where the old one was right.",
    ],
    fix: "Put the easy case into the general formula and see what's left. It should be the rule you already knew.",
    always: "A general law works for the easy case too. Try it.",
  },
  {
    id: "true-but-not-why", habit: "cause", name: "True, but not the reason",
    thinking: "What you picked is true, and it has to do with the subject. That makes it feel like the reason.",
    why: [
      "Who took the last piece of cake? \"Someone who lives in this house\" is true, but it's true of everybody here, so it doesn't settle anything. \"Someone with frosting on their sleeve\" points to one person.",
      "A reason has to rule out the other possibilities. Every round wave fades with distance, whatever its shape, so the fading can't tell you which shape a source sends out.",
    ],
    fix: "Test your reason by asking whether it would still be true if the answer were a different one. If it would, it isn't the reason.",
    always: "A reason has to rule out the other answers.",
  },
  {
    id: "same-for-everybody", habit: "viewpoint", name: "Forgot where you're standing",
    thinking: "The source does something dramatic. It brakes hard, it carries a current, or it's transmitting at full power. So it seems like everybody around it ought to notice the same thing.",
    why: [
      "Hold a pencil upright in front of you and move it up and down. A friend across from you sees all of the motion. Someone looking straight down from above sees only a dot that hardly moves at all.",
      "Light needs motion across your line of sight. The same charge that sends a bright flash out to the side sends nothing along its own line. Its magnetic field runs in rings around that line, so right on the line it's zero.",
    ],
    fix: "Draw the source, the direction it's moving, and the line to you. Then ask how much of the motion you can see from where you are.",
    always: "First draw the line from the source to you.",
  },
  {
    id: "like-a-hose", habit: "picture", name: "An antenna sends where it points",
    thinking: "A garden hose, a flashlight and a finger all send or show the way they point. An antenna looks like a stick pointing at something, so it feels like it should send that way.",
    why: [
      "Shake a rope that's tied to a post. Your hand goes up and down, but the wave runs off along the rope, at right angles to the motion of your hand. It doesn't go up into the sky.",
      "In an antenna, charges run up and down the rod, and what counts is how much of that you see as sideways motion. From straight above, they only come toward you and go away again, and that makes no wave.",
    ],
    fix: "Ask which way the charges move in the rod. The strongest wave goes out at right angles to that.",
    always: "The wave goes out to the sides of the motion.",
  },
  {
    id: "wrong-share", habit: "direction", name: "Took the wrong part of an arrow",
    thinking: "You knew that directions matter here and that not everything counts in full. But then the whole arrow went in, or the part across instead of the part along the line, or two arrows got combined at the wrong angle.",
    why: [
      "Try the two extreme cases. If a charge flies straight across your view, none of its speed points at you, so the factor 1 − u/c has to be exactly 1. If it comes straight at you, all of its speed counts.",
      "With the light from an antenna it's the other way around, because there the part across is what counts. If your formula gives light straight above the rod, you've swapped the two parts.",
    ],
    fix: "First say which part you need. The factor 1/(1 − u/c) needs the part along the line to you, and light needs the part across it. If you're combining two arrows, look at the angle between them: subtract opposite ones, and use Pythagoras for a right angle.",
    always: "Along the line for the factor, across it for light.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Used the wrong power",
    thinking: "There are three terms with three different powers of the distance, and energies that go as squares. It's easy to pick up one power and use it for something else.",
    why: [
      "Compare the terms at twice the distance. The first is 8 times weaker, the second 4 times, and the wave 2 times. So compared with the wave, the first has lost a factor of 4, not 8.",
      "Energy goes as the square of the field. Half the field brings a quarter of the energy, because half times half is a quarter. If you use the same power for the field and for its energy, one of them has to be wrong.",
    ],
    fix: "Write down each thing with its power, like 1/r³ and 1/r. Divide one by the other, and only then put in numbers.",
    always: "Write the powers down first, then divide.",
  },
  {
    id: "factor-is-charge", habit: "cause", name: "Thought the factor was extra charge",
    thinking: "In the formula, the factor sits right next to q. So it looks like the charge really has grown, the way mass is said to grow at high speed. Or, since charge can't grow, the factor must just be a trick of the calculation.",
    why: [
      "Heat a piece of iron until it glows. Its electrons race around faster than before, while the nuclei hardly move. If charge grew with speed, hot iron would be strongly charged and would make your hair stand up. But it stays neutral.",
      "And yet the factor is real. When you pass a convoy of trucks on the highway, you're beside it over more meters of road than the convoy is long. The trucks haven't grown, you just stayed next to them longer. In the same way, the news reaching you now traveled along inside the moving charge for a while.",
    ],
    fix: "Leave the charge as it is. The factor tells you over how long a stretch its news was gathered, and that really does change what you measure.",
    always: "Same charge, but its news is gathered over a longer or shorter stretch.",
  },
  {
    id: "plain-coulomb", habit: "limits", name: "Used the law for charges at rest",
    thinking: "q/(4πε₀ r) has worked in so many lessons. With a moving charge, it seems like you only have to get the distance right, the old one or the present one, and the law itself can stay as it is.",
    why: [
      "That law was found with charges sitting still. Try it on a charge coming straight at you at half the speed of light. With the old distance you get only half the voltage you'd measure, because the news runs along with the charge and is gathered for twice as long.",
      "The present distance does work for the voltage straight ahead. But it fails off to the side, and for the field it fails in both places. Beside a fast charge the field is stronger than Coulomb's, and straight ahead it's weaker.",
    ],
    fix: "Ask whether the charge was moving when the news left it. If it was, use r (1 − u/c) with the old distance, or for steady motion √(x² + (1 − v²/c²) s²) with the present place.",
    always: "If it was moving when the news left, the plain law isn't enough.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Mixed up coming and going, or earlier and later",
    thinking: "Toward you and away from you look the same in the numbers, and so do earlier and later. The size is the same either way, and only a sign tells them apart.",
    why: [
      "On the highway, a truck you're passing stays beside you for a long time, while one coming the other way is gone in a moment. If you mix up the two signs, you've swapped those trucks.",
      "A charge coming at you runs along with its own news, so more is gathered and the voltage is higher. One going away meets the news head-on, and the voltage is lower. If your number says the opposite, a sign slipped. It's the same with times: news from farther away took longer, so it must have left earlier.",
    ],
    fix: "Before you calculate, say which way the answer has to go. A charge coming closer gives more than one at rest, and one going away gives less. News from farther away left earlier.",
    always: "Coming means more, going means less, and farther means it left earlier.",
  },
  {
    id: "motion-makes-light", habit: "change", name: "Whatever moves, shines",
    thinking: "In lamps and antennas, electrons move and light comes out. So it seems that moving charges, or at least moving electrons, give off light all the time.",
    why: [
      "Imagine riding along beside a charge that's moving steadily. To you it's at rest, and a charge at rest doesn't shine. Whether there's light can't depend on who's looking, so a charge in steady motion doesn't shine for anyone.",
      "In an antenna the electrons don't just move. They turn around, millions of times a second. In a lamp they keep getting jolted by the hot atoms. Every change of speed or direction shakes a piece of the field loose.",
    ],
    fix: "Don't ask whether it moves. Ask whether its speed or its direction changes.",
    always: "Motion doesn't make light. A change of motion does.",
  },
  {
    id: "from-where-seen", habit: "picture", name: "The field points from the old place",
    thinking: "You see the charge where it was, because that's where its light comes from. The field is old news too, so it ought to point from the same place.",
    why: [
      "Think about a charge that's moving steadily. Someone riding along with it finds the field pointing straight away from the charge itself. A small charge next to it gets pushed straight away from it, not from some place it left behind.",
      "The news contains more than a place. It says where the charge was and also how fast it was going, and the second part of the law adds on the distance it should have gone since then. So light shows you the past, while the field points from where the charge should be by now.",
    ],
    fix: "Take the old place and the old speed, and let the charge keep going steadily until now. The field points from there, whether the charge is really there or not.",
    always: "The field points from the old place plus the old speed times the delay.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned a rule upside down",
    thinking: "You had the right numbers, but then you multiplied where the rule divides, or the other way around. The sizes here are so unfamiliar that nothing warns you when that happens.",
    why: [
      "An extreme case will warn you. News from ten times farther away has to leave earlier, not later. And if a charge comes at you at nearly the speed of light, 1 − u/c is nearly zero, so dividing by it gives something huge, as it should.",
      "Units help too. Meters divided by meters per billionth of a second gives you billionths of a second. If you multiply them instead, you get something nobody has a name for.",
    ],
    fix: "Say in words what has to happen when one of the numbers gets very large. Then check that your formula does it.",
    always: "Make one number huge and see if the answer moves the right way.",
  },
];

/** Light goes this many meters in a billionth of a second. */
const C = 0.3;
const NS = "billionths of a second";
const ns = (n: number) => `${num(n)} ${n === 1 ? "billionth" : "billionths"} of a second`;
const times = (k: number) => (k === 2 ? "twice" : `${num(k)} times`);
const cosine = (deg: number) => { const c = Math.cos((deg * Math.PI) / 180); return Math.abs(c) < 1e-12 ? 0 : c; };
const sine = (deg: number) => Math.sin((deg * Math.PI) / 180);
const TRIPLES = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [20, 21, 29]] as const;
/** The voltage of a charge at rest, in volts, for billionths of a coulomb and meters. */
const volts = (q: number, r: number) => (9 * q) / r;
const NANO = (q: number) => `${num(q)} ${q === 1 ? "billionth" : "billionths"} of a coulomb`;

/** What you feel now left its source some time ago. */
function oldNews(r: Random, level: Level): Made | null {
  if (level === 1) {
    const kind = r.int(0, 3);
    if (kind === 0) {
      const million = 18 * r.int(4, 21), both = r.chance(0.5), way = million / 18, value = both ? 2 * way : way, who = r.pick(["a rover on Mars", "a probe near Mars", "a station on Mars"]);
      return {
        question: `Mars is ${million} million km away today. ${both ? `The control room sends a question to ${who}, and the answer comes back immediately. After how many minutes does it arrive?` : `The control room sends a command to ${who}. After how many minutes does it get there?`} Radio waves travel 300,000 km in a second.`,
        right: { value, why: `One way takes ${million} million / 300,000 = ${num(way * 60)} s, or ${way} minutes.${both ? ` A round trip takes ${value} minutes.` : ""}` },
        wrong: [
          { value: both ? way : 2 * way, why: both ? "That's only one way. The answer has to come back over the same distance." : "That includes the trip back too, but the command only has to get there.", mistake: "one-part-only", work: [both ? `${num(way * 60)} / 60 = ${way}` : `2 × ${way} = ${2 * way}`] },
          { value: value * 60, why: "That's the time in seconds, and the question asks for minutes.", mistake: "one-part-only", work: [`${both ? "2 × " : ""}${million} million / 300,000 = ${num(value * 60)}`] },
          { value: 0, why: "Radio is fast, but Mars is very far away. No news travels faster than light, and light takes minutes to get there.", mistake: "at-once", work: ["Radio gets there instantly."] },
        ],
        typed: { unit: "minutes", hint: "Distance divided by speed gives you seconds. Then turn them into minutes." },
        solution: [`One way: ${million},000,000 km / 300,000 km/s = ${num(way * 60)} s.`, `That's ${num(way * 60)} / 60 = ${way} minutes.`, both ? `The round trip takes 2 × ${way} = ${value} minutes.` : "The command only goes one way, so that's the answer."],
        sense: "Mars is anywhere from about 3 to 22 light-minutes away. That's why a rover has to find its own way around a rock.",
        proof: () => { let gone = 0, t = 0; const goal = (both ? 2 : 1) * million * 1e6; while (gone < goal - 1) { gone += 3e5 * 6; t += 0.1; } return t; },
      };
    }
    if (kind === 1) {
      const km = r.pick([6, 9, 12, 15, 18, 24, 30, 36, 45, 60, 75, 90, 120]), t = (2 * km) / C, thing = r.pick(km > 30 ? ["an airplane", "a rain cloud"] : ["an airplane", "a rain cloud", "a ship", "a helicopter"]), back = r.chance(0.5);
      if (back) return {
        question: `A radar sends out a pulse and hears the echo from ${thing} ${num(t)} millionths of a second later. How far away is it, in kilometers? Radio waves travel 0.3 km in a millionth of a second.`,
        right: { value: km, why: `The pulse traveled 0.3 × ${num(t)} = ${2 * km} km in all, there and back. So it's ${km} km away.` },
        wrong: [
          { value: 2 * km, why: "That's the pulse's whole trip, there and back. The distance is half of it.", mistake: "one-part-only", work: [`0.3 × ${num(t)} = ${2 * km} km`] },
          { value: t / C / 2, why: "You divided by the speed. But the more time the pulse has, the farther it gets, so you need to multiply.", mistake: "upside-down", work: [`${num(t)} / 0.3 = ${num(t / C)}`, `Half of it: ${num(t / C / 2)}`] },
        ],
        typed: { unit: "km", hint: "How far does the pulse travel in that time? And how much of that is the trip out?" },
        solution: [`In ${num(t)} millionths of a second the pulse travels 0.3 × ${num(t)} = ${2 * km} km.`, `That's there and back, so the distance is ${2 * km} / 2 = ${km} km.`],
        sense: `Every millionth of a second of waiting means 150 m of distance. That's how radar measures.`,
        proof: () => { let out = 0, clock = 0; while (clock < t / 2 - 1e-6) { out += C; clock += 1; } return out - C * (clock - t / 2); },
      };
      return {
        question: `A radar sends a pulse toward ${thing} ${km} km away. After how many millionths of a second does the echo come back? Radio waves travel 0.3 km in a millionth of a second.`,
        right: { value: t, why: `The round trip is ${2 * km} km, and ${2 * km} / 0.3 = ${num(t)}.` },
        wrong: [
          { value: t / 2, why: "By then the pulse has only just gotten there. The echo still has the whole trip back.", mistake: "one-part-only", work: [`${km} / 0.3 = ${num(t / 2)}`] },
          { value: 2 * km * C, why: "You multiplied by the speed, but time is distance divided by speed.", mistake: "upside-down", work: [`${2 * km} × 0.3 = ${num(2 * km * C)}`] },
        ],
        typed: { unit: "millionths of a second", hint: "The pulse has to get there and come back." },
        solution: [`The pulse travels ${km} km out and ${km} km back, ${2 * km} km in all.`, `${2 * km} / 0.3 = ${num(t)} millionths of a second.`],
        sense: "That's less than a thousandth of a second, so the radar can send its next pulse right away.",
        proof: () => { let gone = 0, clock = 0; while (gone < 2 * km - 1e-6) { gone += C / 10; clock += 0.1; } return clock; },
      };
    }
    const d = r.pick([0.9, 1.5, 1.8, 2.4, 3, 3.6, 4.5, 6, 7.5, 9, 12, 15, 18, 24, 30]), t = d / C, start = r.chance(0.5) ? 0 : 5 * r.int(1, 8), what = r.pick(["A charged ball", "A charge at the tip of an antenna", "A charged rod", "A small charge in a vacuum tube"]);
    return {
      question: `${what} is sitting still, ${d} m away from your instrument. At time ${start} it's suddenly pulled aside. At what time, in ${NS}, does your instrument notice? Light travels 0.3 m in a billionth of a second.`,
      right: { value: start + t, why: `The news takes ${d} / 0.3 = ${num(t)} ${NS} to get to you.${start ? ` It left at ${start}, so it arrives at ${num(start + t)}.` : ""}` },
      wrong: [
        ...(start ? [{ value: start, why: "That's when the charge gets pulled. But its force is news like any other, and it still has to reach you.", mistake: "at-once", work: ["The force is there right away."] }, { value: t, why: `That's how long the news travels, but it only left at time ${start}.`, mistake: "one-part-only", work: [`${d} / 0.3 = ${num(t)}`] }] : [{ value: 0, why: "The force of a charge is news like any other. It takes time to get to you.", mistake: "at-once", work: ["The force is there right away."] }, { value: 2 * t, why: "That would be a round trip, but nothing has to go back here.", mistake: "one-part-only", work: [`2 × ${num(t)} = ${num(2 * t)}`] }]),
        { value: start + d * C, why: "You multiplied the distance by the speed, but time is distance divided by speed.", mistake: "upside-down", work: [`${d} × 0.3 = ${num(d * C)}`, ...(start ? [`${start} + ${num(d * C)} = ${num(start + d * C)}`] : [])] },
      ],
      typed: { unit: NS, hint: "How long does light take to cover that distance?" },
      solution: [`Until the news arrives, the instrument feels the charge where it was.`, `The news covers ${d} m at 0.3 m per billionth of a second: ${d} / 0.3 = ${num(t)}.`, `It left at time ${start}, so it arrives at time ${num(start + t)}.`],
      sense: "You could never feel a delay this short. But for a computer, which counts in billionths of a second, it matters.",
      proof: () => solve((clock) => C * (clock - start) - d, start, start + 1000),
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2), r1 = 1.5 * r.int(1, 8), r2 = r1 + 1.5 * r.int(1, 12), late = (r2 - r1) / C;
    if (kind === 0) {
      const opposite = r.chance(0.35), thing = r.pick(["two small charged balls", "two charged rods", "two little antennas"]);
      return {
        question: `You're standing ${opposite ? "between" : "in line with"} ${thing}, one ${num(r1)} m away and the other ${num(r2)} m away${opposite ? " on the opposite side" : ""}. The voltage you measure now is built from old news of both. How much older is the news from the far one, in ${NS}? Light travels 0.3 m in a billionth of a second.`,
        right: { value: late, why: `The news from the far one has ${num(r2)} − ${num(r1)} = ${num(r2 - r1)} m farther to go, and ${num(r2 - r1)} / 0.3 = ${num(late)}.` },
        wrong: [
          { value: r2 / C, why: "That's how old the far one's news is. But the near one's news isn't fresh either, and the question asks for the difference.", mistake: "one-part-only", work: [`${num(r2)} / 0.3 = ${num(r2 / C)}`] },
          { value: (r1 + r2) / C, why: opposite ? "You added the distances because the two are on opposite sides. But each piece of news comes straight to you, so only its own distance counts." : "You added the two distances. But the two pieces of news travel at the same time, not one after the other.", mistake: "one-part-only", work: [`${num(r1)} + ${num(r2)} = ${num(r1 + r2)} m`, `${num(r1 + r2)} / 0.3 = ${num((r1 + r2) / C)}`] },
          { value: (r2 - r1) * C, why: "You multiplied by the speed, but time is distance divided by speed.", mistake: "upside-down", work: [`${num(r2 - r1)} × 0.3 = ${num((r2 - r1) * C)}`] },
        ],
        typed: { unit: NS, hint: "How old is each piece of news? Then take the difference." },
        solution: [`The news from the near one is ${num(r1)} / 0.3 = ${num(r1 / C)} ${NS} old.`, `The news from the far one is ${num(r2)} / 0.3 = ${num(r2 / C)} ${NS} old.`, `The difference is ${num(r2 / C)} − ${num(r1 / C)} = ${num(late)} ${NS}.`],
        sense: "So a single reading of your meter mixes two different moments. With many charges, it mixes a whole crowd of them.",
        proof: () => { const left = (d: number) => solve((t) => d + C * t, -1e4, 0); return left(r1) - left(r2); },
      };
    }
    if (kind === 1) {
      const say = (which: string, n: number) => `The ${which} one, ${ns(n)} earlier`, thing = r.pick(["Two lamps", "Two spark plugs", "Two strobe lights"]);
      return {
        question: `${thing} are ${num(r1)} m and ${num(r2)} m away from you. You see both of them flash at exactly the same moment. Which one really flashed first? Light travels 0.3 m in a billionth of a second.`,
        right: { text: say("far", late), value: `far ${num(late)}`, why: `Its light had ${num(r2 - r1)} m farther to go. To arrive together with the other light, it had to leave ${num(r2 - r1)} / 0.3 = ${num(late)} ${NS} earlier.` },
        wrong: [
          { text: "Neither, they flashed together", value: "together", why: "Seeing two things together doesn't mean they happened together. The light from the far one took longer to get here.", mistake: "at-once" },
          { text: say("near", late), value: `near ${num(late)}`, why: "The near one's light had the shorter trip. If it had left first, you would have seen it first.", mistake: "lost-sign" },
          { text: say("far", r2 / C), value: `far ${num(r2 / C)}`, why: "That's how long the light from the far one traveled. But the light from the near one took some time too.", mistake: "one-part-only", work: [`${num(r2)} / 0.3 = ${num(r2 / C)}`] },
        ],
        solution: ["Start from the moment when you see them and work backward.", `The light from the near one left ${num(r1)} / 0.3 = ${num(r1 / C)} ${NS} before that.`, `The light from the far one left ${num(r2)} / 0.3 = ${num(r2 / C)} ${NS} before that.`, `So the far one flashed ${num(r2 / C)} − ${num(r1 / C)} = ${num(late)} ${NS} earlier.`],
        sense: "It's the same with stars. Two that sit side by side in the sky may be showing you news from completely different centuries.",
        proof: () => { const seen = 1000, a = solve((t) => t + r1 / C - seen, 0, seen), b = solve((t) => t + r2 / C - seen, 0, seen); return `${b < a ? "far" : "near"} ${num(round(Math.abs(a - b), 6))}`; },
      };
    }
    const wait = 5 * r.int(1, 12), farFirst = r.chance(0.5), a = farFirst ? r2 : r1, b = farFirst ? r1 : r2, value = wait + b / C - a / C;
    if (value < 3) return null;
    return {
      question: `Lamp A is ${num(a)} m away from you and lamp B is ${num(b)} m away. A flashes at time 0, and B flashes ${ns(wait)} later. How much later do you see B's flash than A's, in ${NS}? Light travels 0.3 m in a billionth of a second.`,
      right: { value, why: `You see A at ${num(a / C)} and B at ${wait} + ${num(b / C)} = ${num(wait + b / C)}. The difference is ${num(value)}.` },
      wrong: [
        { value: wait, why: "That's how much later B really flashed. But the two flashes also have different distances to travel.", mistake: "at-once", work: [`B comes ${wait} later than A.`] },
        ...(wait - b / C + a / C > 0 ? [{ value: wait - b / C + a / C, why: `The difference in travel times went in with the wrong sign. B's light has the ${farFirst ? "shorter" : "longer"} trip, so that ${farFirst ? "makes up for some of" : "comes on top of"} the ${wait} it was late.`, mistake: "lost-sign", work: [`${wait} − (${num(b / C)} − ${num(a / C)}) = ${num(wait - b / C + a / C)}`] }] : []),
        { value: wait + b / C, why: "That's when you see B. But you don't see A until some time after 0 either, so take the difference.", mistake: "one-part-only", work: [`${wait} + ${num(b / C)} = ${num(wait + b / C)}`] },
      ],
      typed: { unit: NS, hint: "For each lamp, work out when you see it: the time it flashed, plus the time its light takes." },
      solution: [`A flashes at 0, and its light takes ${num(a)} / 0.3 = ${num(a / C)}. So you see it at time ${num(a / C)}.`, `B flashes at ${wait}, and its light takes ${num(b)} / 0.3 = ${num(b / C)}. So you see it at time ${num(wait + b / C)}.`, `That puts B ${num(wait + b / C)} − ${num(a / C)} = ${num(value)} ${NS} after A.`],
      sense: farFirst ? "A's light had the longer trip, so you see the two flashes closer together than they really were." : "B's light had the longer trip too, so you see the two flashes farther apart than they really were.",
      proof: () => { let clock = 0, seenA = -1, seenB = -1; while (seenB < 0 || seenA < 0) { clock += 0.05; if (seenA < 0 && C * clock >= a - 1e-9) seenA = clock; if (seenB < 0 && C * (clock - wait) >= b - 1e-9) seenB = clock; } return seenB - seenA; },
    };
  }
  if (r.chance(0.6)) {
    const spots = r.some([1.5, 3, 4.5, 9] as const, 2), before = [r.pick([1, 2, 3, 4]), r.pick([1, 2, 3, 4, 6])], after = [r.pick([-2, -1, 0, 5, 6, 8]), r.pick([-4, -2, 0, 5, 8, 10])], when = [5 * r.int(0, 4), 5 * r.int(0, 4)], delay = spots.map((d) => d / C), arrive = delay.map((d, i) => round(when[i] + d));
    const t = round(Math.min(...arrive) + r.pick([1, 2, 3, 4, 6]));
    if (t >= Math.max(...arrive) || t <= Math.max(...when)) return null;
    const known = arrive.map((a) => t > a), part = (i: number, now: boolean) => volts(now ? after[i] : before[i], spots[i]), value = part(0, known[0]) + part(1, known[1]), all = part(0, true) + part(1, true), none = part(0, false) + part(1, false), swapped = part(0, !known[0]) + part(1, !known[1]), say = (n: number) => `${num(n)} V`;
    return {
      question: `Ball A is ${spots[0]} m from you and ball B is ${spots[1]} m away. They start with charges of ${before[0]} and ${before[1]}, in billionths of a coulomb. At time ${when[0]} the charge on A is changed to ${num(after[0])}, and at time ${when[1]} the charge on B to ${num(after[1])}. What voltage do you measure at time ${num(t)}? Times are in ${NS}, light travels 0.3 m in one of them, and a billionth of a coulomb makes 9 V at 1 m.`,
      right: { text: say(value), value, why: `The news from ${known[0] ? "A" : "B"} arrived at ${num(known[0] ? arrive[0] : arrive[1])}, but the news from ${known[0] ? "B" : "A"} won't get here until ${num(known[0] ? arrive[1] : arrive[0])}. So you feel ${num(known[0] ? after[0] : before[0])} from A and ${num(known[1] ? after[1] : before[1])} from B: ${num(part(0, known[0]))} ${plus(part(1, known[1]))} = ${num(value)} V.` },
      wrong: [
        { text: say(all), value: all, why: "It's true that both balls have been changed by then. But the news from one of them hasn't reached you yet.", mistake: "at-once", work: [`${num(part(0, true))} ${plus(part(1, true))} = ${num(all)} V`] },
        { text: say(none), value: none, why: "You used the old charge for both, but the news of one change has already arrived.", mistake: "one-part-only", work: [`${num(part(0, false))} ${plus(part(1, false))} = ${num(none)} V`] },
        { text: say(swapped), value: swapped, why: "You changed the wrong one. For each ball separately, work out when its news arrives.", mistake: "one-part-only", work: [`${num(part(0, !known[0]))} ${plus(part(1, !known[1]))} = ${num(swapped)} V`] },
      ],
      solution: [`News from A: it left at ${when[0]} and traveled for ${spots[0]} / 0.3 = ${num(delay[0])}, so it arrives at ${num(arrive[0])}.`, `News from B: it left at ${when[1]} and traveled for ${spots[1]} / 0.3 = ${num(delay[1])}, so it arrives at ${num(arrive[1])}.`, `So at time ${num(t)} you feel the ${known[0] ? "new" : "old"} charge of A and the ${known[1] ? "new" : "old"} charge of B.`, `A gives 9 × ${known[0] && after[0] < 0 ? `(${num(after[0])})` : num(known[0] ? after[0] : before[0])} / ${spots[0]} = ${num(part(0, known[0]))} V, and B gives 9 × ${known[1] && after[1] < 0 ? `(${num(after[1])})` : num(known[1] ? after[1] : before[1])} / ${spots[1]} = ${num(part(1, known[1]))} V.`, `Together that's ${num(part(0, known[0]))} ${plus(part(1, known[1]))} = ${num(value)} V.`],
      sense: `The last news arrives at time ${num(Math.max(...arrive))}, and then the voltage jumps to ${num(all)} V.`,
      // Another way: each ball sends its charge outward on a wave, moment by moment. Look which piece of the wave is at your place now.
      proof: () => { let sum = 0; for (let i = 0; i < 2; i++) { let best = Infinity, q = 0; for (let sent = -50; sent <= t; sent += 0.25) { const at = C * (t - sent), off = Math.abs(at - spots[i]); if (off < best) { best = off; q = sent + 0.01 >= when[i] ? after[i] : before[i]; } } sum += (9 * q) / spots[i]; } return sum; },
    };
  }
  const f = r.pick([20, 25, 30, 40, 50, 60, 75, 100, 120, 150]), long = 300 / f, share = r.pick([1 / 12, 1 / 8, 1 / 6, 1 / 4, 1 / 3, 3 / 8, 5 / 12, 1 / 2, 2 / 3, 3 / 4]), gap = round(long * share, 5), r1 = round(r.pick([10, 20, 30, 40, 50]) + 0, 4), deg = 360 * share;
  if (Math.abs(gap - round(gap, 3)) > 1e-9) return null;
  return {
    question: `Two antennas oscillate exactly in step at ${f} MHz. One is ${r1} m from you and the other ${num(r1 + gap, 5)} m. When both waves reach you, by how many degrees of a cycle does the far one lag behind? Use c = 300 million m/s.`,
    right: { value: deg, why: `The waves are 300 / ${f} = ${num(long)} m long. The extra ${num(gap)} m is ${num(gap / long)} of a wave, and that times 360° is ${num(deg)}°.` },
    wrong: [
      { value: 0, why: "They oscillate in step, but their news isn't equally old. The news from the far one left earlier in the cycle.", mistake: "at-once", work: ["In step there, so in step here."] },
      { value: (gap / long) * 100, why: "That's the fraction of a cycle in percent, but a whole cycle is 360 degrees.", mistake: "one-part-only", work: [`${num(gap)} / ${num(long)} = ${num(gap / long)}, or ${num((gap / long) * 100)} in a hundred`] },
      { value: 360 - deg, why: "You counted the rest of the cycle. The far one's news is older by the extra distance, and that's this fraction of a cycle, not what's left over.", mistake: "lost-sign", work: [`360 − ${num(deg)} = ${num(360 - deg)}`] },
    ],
    typed: { unit: "°", hint: "How long is one wave? What fraction of it is the extra distance?" },
    solution: [`One wave is 300 / ${f} = ${num(long)} m long.`, `The far antenna is ${num(gap)} m farther away, so its news is older by the time light takes to go ${num(gap)} m.`, `Counted in waves, that's ${num(gap)} / ${num(long)} = ${num(gap / long)} of a cycle.`, `A cycle is 360°, so ${num(gap / long)} × 360° = ${num(deg)}°.`],
    sense: deg === 180 ? "That's half a cycle, so one has its crest where the other has its trough, and they nearly cancel." : "Move a little and the difference changes. That's how a pair of antennas makes strong and weak directions.",
    // Another way: follow the clock. How far did the source turn in the extra time?
    proof: () => { const early = gap / 3e8; let turn = 0; for (let i = 0; i < 1000; i++) turn += (early / 1000) * f * 1e6; return turn * 360; },
  };
}

/** The pieces that fall as 1/r³, 1/r² and 1/r. */
function pieces(r: Random, level: Level): Made | null {
  if (level === 1) {
    const [who, list] = r.pick([["An FM station", [88, 92, 95, 100, 104, 108]], ["A walkie-talkie", [27, 40, 145, 446]], ["A phone", [700, 800, 900, 1800, 2100]], ["A wireless router", [2400, 5000]], ["A shortwave station", [6, 7.5, 9.6, 12, 15]], ["A television tower", [200, 480, 600]], ["A garage door opener", [315, 433]], ["A payment card reader", [13.6]]] as const), f = r.pick(list), long = 300 / f, d = long / (2 * Math.PI), cm = d < 1, unit = cm ? "cm" : "m", k = cm ? 100 : 1;
    if (r.chance(0.65)) return {
      question: `${who} works at ${num(f)} MHz, so its waves are ${num(long * k)} ${unit} long. At what distance from a tiny antenna of this frequency are the three terms of the electric field equally strong, in ${cm ? "centimeters" : "meters"}?`,
      right: { value: d * k, why: `They're equal at the wavelength divided by 2π: ${num(long * k)} / 6.283 = ${num(d * k)} ${unit}.` },
      wrong: [
        { value: long * k, why: "That's a whole wavelength. Out there the wave is already far stronger than the other two terms. Divide by 2π.", mistake: "one-part-only", work: [`${num(long * k)} ${unit}, one wavelength`] },
        { value: long * 2 * Math.PI * k, why: "You multiplied by 2π, but the terms are equal well within the first wavelength.", mistake: "upside-down", work: [`${num(long * k)} × 6.283 = ${num(long * 2 * Math.PI * k)}`] },
        { value: (long / 2) * k, why: "Half a wavelength is a good guess, but it isn't the place. It's the wavelength divided by 2π, which is about a sixth of it.", mistake: "one-part-only", work: [`${num(long * k)} / 2 = ${num((long / 2) * k)}`] },
      ],
      typed: { unit, hint: "Divide the wavelength by 2π, which is about 6.28." },
      solution: ["To go from each term to the next, you multiply by 2π r / wavelength.", "All three are equal where this factor is 1, so at r = wavelength / 2π.", `${num(long * k)} / 6.283 = ${num(d * k)} ${unit}.`],
      sense: d < 0.1 ? "So nearly everything you do with this antenna happens in its wave zone." : d < 5 ? "So the ordinary dipole field wins within an arm's length or a few steps, and beyond that the wave does." : "So even a few steps away from this antenna, you're still in its near zone.",
      // Another way: write down the sizes for a charge that shakes at this frequency, and look for the place where the first equals the third.
      proof: () => { const w = 2 * Math.PI * f * 1e6; return k * solve((x) => (w * w) / (9e16 * x) - 1 / x ** 3, 1e-4, 1e4); },
    };
    const at = r.pick([2, 3, 4, 5, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60]), big = r.chance(0.4), word = big ? "m" : "cm";
    return {
      question: `You're taking measurements around a tiny antenna. The terms that fall as 1/r³, 1/r² and 1/r are all equally strong at ${at} ${word}. How long are its waves, in ${big ? "meters" : "centimeters"}?`,
      right: { value: at * 2 * Math.PI, why: `This happens at the wavelength divided by 2π, so the wavelength is ${at} × 6.283 = ${num(at * 2 * Math.PI)} ${word}.` },
      wrong: [
        { value: at / (2 * Math.PI), why: "You divided by 2π. But this place is within the first wavelength, so the wave has to be longer than this distance.", mistake: "upside-down", work: [`${at} / 6.283 = ${num(at / (2 * Math.PI))}`] },
        { value: at, why: `${at} ${word} is where the terms are equal. The wavelength is 2π times as long.`, mistake: "one-part-only", work: [`${at} ${word}`] },
        { value: 2 * at, why: "That would be right if they were equal at half a wavelength. The real factor is 2π, about 6.3.", mistake: "one-part-only", work: [`2 × ${at} = ${2 * at}`] },
      ],
      typed: { unit: word, hint: "The terms are equal at the wavelength divided by 2π." },
      solution: ["The three terms are equal at r = wavelength / 2π.", `So the wavelength is 2π r = 6.283 × ${at} = ${num(at * 2 * Math.PI)} ${word}.`],
      sense: `That makes the frequency 300 million / ${num(big ? at * 2 * Math.PI : (at * 2 * Math.PI) / 100)} = ${num(300 / (big ? at * 2 * Math.PI : (at * 2 * Math.PI) / 100))} million cycles a second.`,
      proof: () => solve((long) => ((2 * Math.PI * at) / long) ** 2 - 1, at, at * 100),
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2), k = r.pick([2, 3, 4, 5, 6, 8, 10, 20]);
    if (kind === 0) {
      const far = r.chance(0.5), d = r.pick([5, 10, 15, 20, 30, 50, 80]), at = far ? d * k : d / k;
      if (!far && Math.abs(round(at, 3) - at) > 1e-9) return null;
      return {
        question: `Around a tiny antenna, the three terms of the electric field are equal at ${d} cm. Now go to ${num(at)} cm. How many times stronger is the ${far ? "wave, which falls as 1/r, than the term that falls as 1/r³" : "term that falls as 1/r³ than the wave, which falls as 1/r"}?`,
        right: { value: k * k, why: `${far ? `You're ${times(k)} as far out` : `You're at 1/${k} of the distance`}. The two terms differ by r², so their ratio changes by a factor of ${k}² = ${k * k}.` },
        wrong: [
          { value: k, why: `That's the ratio of two neighboring terms, like the middle one and the wave. But 1/r³ and 1/r are two steps apart.`, mistake: "wrong-power", work: [`${num(far ? at : d)} / ${num(far ? d : at)} = ${k}`] },
          { value: k ** 3, why: `That's how much the first term itself changes. But the wave changes too, by ${k}, and the question is how the two compare.`, mistake: "wrong-power", work: [`${k}³ = ${num(k ** 3)}`] },
          { value: 1, why: `They're only equal at ${d} cm. At any other distance, one of them wins.`, mistake: "one-part-only", work: ["They're equal."] },
        ],
        typed: { unit: "times", hint: "Divide 1/r by 1/r³. What power of r does the ratio go as?" },
        solution: ["Write down the powers: the first term goes as 1/r³ and the wave as 1/r.", `So their ratio goes as r², and at ${d} cm it's 1.`, far ? `${num(at)} cm is ${times(k)} as far, so the ratio is ${k}² = ${k * k} in favor of the wave.` : `${num(at)} cm is ${d} / ${k}, so the ratio is ${k}² = ${k * k} in favor of the first term.`],
        sense: far ? "Out here you can forget the ordinary dipole field. What you receive is light." : "This close in, there's hardly any wave at all. It's more like one coil of a transformer next to the other.",
        proof: () => { const first = (x: number) => (d / x) ** 3, wave = (x: number) => d / x; return far ? wave(at) / first(at) : first(at) / wave(at); },
      };
    }
    if (kind === 1) {
      const f = r.pick([5, 10, 15, 20, 30, 50, 60, 100, 150]), at = r.pick([0.3, 0.5, 1, 2, 3, 5, 6, 10, 15, 20]), long = 300 / f, x = (2 * Math.PI * at) / long, wave = x > 1, value = wave ? x : 1 / x;
      if (value < 1.3 || value > 60) return null;
      return {
        question: `A tiny antenna sends at ${f} MHz, and you measure its magnetic field ${at} m away. That field has two terms, p′/r² and p″/(c r). How many times larger is the ${wave ? "second one, the wave," : "first one, the field of a plain current,"} than the other? Compare the largest values. In a steady oscillation, p″ is 2π × frequency times p′. Use c = 300 million m/s.`,
        right: { value, why: `The second divided by the first is 2π r / wavelength = 6.283 × ${at} / ${num(long)} = ${num(x)}.${wave ? "" : ` So the first is larger, by 1 / ${num(x)} = ${num(value)}.`}` },
        wrong: [
          { value: value * value, why: "You took two steps. That's the ratio between the first and third terms of the electric field, but B only has two terms, one step apart.", mistake: "wrong-power", work: [`${num(value)}² = ${num(value * value)}`] },
          { value: wave ? at / long : long / at, why: "The 2π is missing. In a steady oscillation, p″ is 2π times the frequency times p′.", mistake: "one-part-only", work: [wave ? `${at} / ${num(long)} = ${num(at / long)}` : `${num(long)} / ${at} = ${num(long / at)}`] },
          { value: 1 / value, why: `The fraction is upside down. ${wave ? "Far out" : "Close in"}, the ${wave ? "wave" : "first term"} has to win.`, mistake: "upside-down", work: [`${num(1 / value)}`] },
        ],
        typed: { unit: "times", hint: "Divide the second term by the first. The p′ cancels, and you're left with 2π × frequency × r / c." },
        solution: ["Divide: [p″/(c r)] / [p′/r²] = (p″/p′) × r/c.", "In a steady oscillation p″/p′ = 2π × frequency, so the ratio is 2π × frequency × r/c, or 2π r / wavelength.", `The wavelength is 300 / ${f} = ${num(long)} m, so that's 6.283 × ${at} / ${num(long)} = ${num(x)}.`, wave ? `So the wave is ${num(value)} times as large.` : `So the first term is 1 / ${num(x)} = ${num(value)} times as large.`],
        sense: `The two are equal at ${num(long / (2 * Math.PI))} m, and you're ${wave ? "farther out" : "closer in"}, so the ${wave ? "wave" : "first term"} has to win.`,
        // Another way: let p′ swing, and take the largest values of p′/r² and p″/(c r) with p″ as the slope of p′ in time.
        proof: () => { const swing = (t: number) => Math.sin(2 * Math.PI * f * t), one = 1 / at ** 2, two = slope(swing, 0, 1e-7) / (300 * at); return wave ? two / one : one / two; },
      };
    }
    const who = r.pick(PEOPLE), electric = r.chance(0.5);
    return {
      question: electric
        ? `${who} wonders what would happen if news traveled ${times(k)} as fast, with the same rod oscillating the same way. At a fixed place, how many times weaker would the third term of the electric field, p″/(c² r), get compared with the first, p/r³?`
        : `${who} wonders what would happen if news traveled ${times(k)} as fast, with the same rod oscillating the same way. At a fixed place, how many times weaker would the second term of the magnetic field, p″/(c r), get compared with the first, p′/r²?`,
      right: { value: electric ? k * k : k, why: electric ? `The third term has c² on the bottom and the first has no c, so it gets ${k}² = ${k * k} times weaker.` : `The second term has one more c on the bottom than the first, so it gets ${k} times weaker.` },
      wrong: [
        { value: 1, why: "The delay does more than make everything late. It's what makes the wave in the first place, so with less delay there's less wave.", mistake: "only-late", work: ["Everything just comes sooner."] },
        { value: electric ? k : k * k, why: electric ? "One c comes from the older news, and a second one from the rate of change of A. Look again and you'll find c² on the bottom." : "Count the c's in the bracket again. In B, the two terms differ by only one.", mistake: "wrong-power", work: [electric ? `${k}` : `${k}² = ${k * k}`] },
        { value: 1 / (electric ? k * k : k), why: "That would make the wave stronger. But c is on the bottom, so faster news means less wave.", mistake: "upside-down" },
      ],
      typed: { unit: "times", hint: "Where does c appear in the two terms?" },
      solution: ["The rod moves the same way as before, so p and its rates of change don't depend on c. The distance is the same too.", electric ? "The first term, p/r³, has no c. The third, p″/(c² r), has c² on the bottom." : "The first term, p′/r², has no c in the bracket. The second, p″/(c r), has one c on the bottom.", `So with c ${times(k)} as large, the ratio shrinks by a factor of ${electric ? `${k}² = ${k * k}` : `${k}`}.`],
      sense: "If news took no time at all, c would be infinite and the wave would be gone. There's light only because news takes time.",
      proof: () => { const share = (c: number) => (electric ? 1 / (c * c) : 1 / c); return share(1) / share(k); },
    };
  }
  if (r.chance(0.65)) {
    const third = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20]), k = r.pick([0.5, 1, 2, 3, 4, 5]), second = third / k, first = third / (k * k), all = Math.hypot(first - third, second);
    if (Math.abs(round(first, 4) - first) > 1e-9 || first < 0.05) return null;
    return {
      question: `At your place beside a steadily oscillating rod, the three terms of the electric field (the ones with p, p′ and p″) reach at most ${num(first)}, ${num(second)} and ${num(third)} V/m. In a steady oscillation p″ is always opposite to p, and p′ is a quarter of a cycle away from both. How strong does the whole field get?`,
      right: { value: all, why: `The first and third work against each other, which leaves ${num(Math.abs(first - third))} V/m. The second is a quarter of a cycle away, so √(${num(Math.abs(first - third))}² + ${num(second)}²) = ${num(all)} V/m.` },
      wrong: [
        { value: first + second + third, why: "You added the three peaks. But they don't come at the same moment, and the first and third even point opposite ways.", mistake: "one-part-only", work: [`${num(first)} + ${num(second)} + ${num(third)} = ${num(first + second + third)} V/m`] },
        { value: Math.hypot(first, second, third), why: "You treated all three as a quarter of a cycle apart. But the first and third are half a cycle apart, so subtract those two first.", mistake: "wrong-share", work: [`√(${num(first)}² + ${num(second)}² + ${num(third)}²) = ${num(Math.hypot(first, second, third))} V/m`] },
        { value: Math.max(third, first), why: "That's only the strongest of the three, and the others are there too.", mistake: "one-part-only", work: [`The strongest: ${num(Math.max(third, first))} V/m`] },
        { value: Math.abs(first - third) + second, why: "Your first step is right. But what's left is a quarter of a cycle away from the middle term, so combine them with Pythagoras.", mistake: "wrong-share", work: [`${num(Math.abs(first - third))} + ${num(second)} = ${num(Math.abs(first - third) + second)} V/m`] },
      ],
      typed: { unit: "V/m", hint: "Draw them as rotating arrows. Two of them point opposite ways, and one is at right angles to both." },
      solution: ["Draw each term as an arrow that turns once per cycle. Its shadow is the field at each moment.", `The arrows for p and p″ point opposite ways, so ${num(first)} and ${num(third)} leave a difference of ${num(Math.abs(first - third))} V/m.`, `The arrow for p′ is at right angles to them, with ${num(second)} V/m.`, `So the whole arrow is √(${num(Math.abs(first - third))}² + ${num(second)}²) = ${num(all)} V/m long, and that's how strong the field gets.`],
      sense: k === 1 ? "This is the place where all three are equal. The first and third cancel, and only the middle one is left." : k > 1 ? "You're far out, so the result isn't far from the wave alone." : "You're close in, so the first term leads, and the wave even takes something away from it.",
      // Another way: follow one whole cycle and note the largest value.
      proof: () => { let most = 0; for (let i = 0; i < 20000; i++) { const w = (2 * Math.PI * i) / 20000; most = Math.max(most, first * Math.sin(w) + second * Math.cos(w) - third * Math.sin(w)); } return most; },
    };
  }
  const n = r.pick([2, 3, 4, 5]), start = r.pick([2, 4, 5, 8, 10, 16, 20, 25, 36, 50, 100]), value = start / (n * n), flip = value < 1;
  if (Math.abs(value - 1) < 0.1) return null;
  return {
    question: `At a certain place near an oscillating rod, the term with p, which falls as 1/r³, is ${times(start)} as strong as the wave. Now the rod oscillates ${times(n)} as fast over the same distance. ${flip ? "At the same place, how many times stronger than the first term is the wave now?" : "At the same place, how many times stronger than the wave is the first term now?"}`,
    right: { value: flip ? 1 / value : value, why: `The first term goes as p and stays the same. The wave goes as p″, which grows by ${n}² = ${n * n}. So ${flip ? `now the wave wins, by ${n * n} / ${start} = ${num(1 / value)}` : `the ratio is ${start} / ${n * n} = ${num(value)}`}.` },
    wrong: [
      { value: flip ? start / n > 1 ? start / n : n / start : start / n, why: `You let the wave grow by ${n}. But p″ is the rate of change of a rate of change, so the factor comes in twice.`, mistake: "wrong-power", work: [flip && start < n ? `${n} / ${start} = ${num(n / start)}` : `${start} / ${n} = ${num(start / n)}`] },
      { value: start, why: "You're right that the first term stays the same, but the wave doesn't.", mistake: "one-part-only", work: ["The rod moves just as far, so nothing changes."] },
      { value: start * n * n, why: "You multiplied. But faster oscillation helps the wave, not the first term.", mistake: "upside-down", work: [`${start} × ${n * n} = ${num(start * n * n)}`] },
    ],
    typed: { unit: "times", hint: "What happens to p and p″ when the rod oscillates faster over the same distance?" },
    solution: ["The first term goes as p, the charge times how far it moves, and that stays the same.", `The wave goes as p″, which is q times the acceleration. ${capital(times(n))} as fast over the same distance means ${n}² = ${n * n} times the acceleration.`, `So the ratio changes by ${n * n}: ${flip ? `it was ${start} to 1 for the first term, and now it's ${n * n} to ${start} for the wave, or ${num(1 / value)} to 1` : `${start} / ${n * n} = ${num(value)}`}.`],
    sense: "Oscillating faster moves the edge of the near zone inward. That's why a small antenna only sends well at high frequencies.",
    // Another way: the edge of the near zone moves in by n. Compare the powers at the old distance.
    proof: () => { const edge = Math.sqrt(start) / n, ratio = edge ** 3 / edge; return flip ? 1 / ratio : ratio; },
  };
}

/** What an upright rod sends in each direction. */
function around(r: Random, level: Level): Made | null {
  if (level === 1) {
    const deg = r.pick([10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 65, 70]), energy = r.chance(0.45), full = energy ? r.pick([0.2, 0.4, 0.5, 0.8, 1, 2]) : r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1]), s = sine(deg), c = Math.abs(cosine(deg)), value = full * (energy ? s * s : s), unit = energy ? "mW/m²" : "V/m";
    return {
      question: `An upright rod is transmitting. Level with it, some kilometers away, ${energy ? `each square meter receives ${full} mW` : `the field of the wave is ${full} V/m`}. A balloon floats at the same distance from the rod, but ${deg}° away from the direction straight above it. ${energy ? "How much does a square meter receive there" : "How strong is the field there"}, in ${unit}?`,
      right: { value, why: energy ? `The field goes as sin θ and the energy as its square: ${full} × ${num(s)}² = ${num(value)} mW/m².` : `The field goes as sin θ, with θ measured from the rod: ${full} × sin ${deg}° = ${num(value)} V/m.` },
      wrong: [
        { value: full * (energy ? c * c : c), why: "You used the cosine. That's largest straight above the rod, where nothing arrives at all.", mistake: "wrong-share", work: [`${full} × ${energy ? `${num(c)}²` : num(c)} = ${num(full * (energy ? c * c : c))}`] },
        { value: full * (energy ? s : s * s), why: energy ? "That's how the field goes. The energy goes as the square of the field." : "That's how the energy goes. The field itself goes as sin θ, not as its square.", mistake: "wrong-power", work: [`${full} × ${energy ? num(s) : `${num(s)}²`} = ${num(full * (energy ? s : s * s))}`] },
        { value: full, why: "The distance is the same, but the direction isn't. From up there you see less of the motion in the rod.", mistake: "same-for-everybody", work: ["Same distance, same strength."] },
      ],
      typed: { unit, hint: `How much of the up-and-down motion do you see from ${deg}°? The sine tells you.${energy ? " Then think about the energy." : ""}` },
      solution: ["Only the part of the motion across your line of sight makes a wave. At an angle θ from the rod, that part is sin θ.", `sin ${deg}° = ${num(s)}.`, energy ? `The energy goes as the square of the field: ${full} × ${num(s)}² = ${num(value)} mW/m².` : `So the field is ${full} × ${num(s)} = ${num(value)} V/m.`],
      sense: `It has to be less than level with the rod, where you see the whole motion. Straight above, it would be nothing at all.`,
      // Another way: tilt the arrow of the motion against the line of sight and measure the shadow that it throws across it.
      proof: () => { const line = [Math.sin((deg * Math.PI) / 180), Math.cos((deg * Math.PI) / 180)], along = line[1], across = Math.hypot(0 - along * line[0], 1 - along * line[1]); return full * (energy ? across ** 2 : across); },
    };
  }
  if (level === 2) {
    const deg = r.pick([20, 30, 40, 45, 50, 60, 70]), k = r.pick([2, 3, 4, 5, 10]), n = r.pick([2, 3, 4, 5]);
    if (r.chance(0.55)) {
      const km = r.pick([1, 2, 3, 5]), E = r.pick([0.1, 0.2, 0.3, 0.4, 0.6, 0.9, 1.2]), s = sine(deg), value = (E * s) / k;
      return {
        question: `${km} km from an upright rod and level with it, the field of its wave is ${E} V/m. How strong is it ${km * k} km from the rod, in a direction ${deg}° away from straight up?`,
        right: { value, why: `${capital(times(k))} the distance makes it ${k} times weaker, and the direction brings in sin ${deg}° = ${num(s)}: ${E} × ${num(s)} / ${k} = ${num(value)} V/m.` },
        wrong: [
          { value: E / k, why: "You got the distance right. But from that direction you see less of the motion in the rod, and that brings in another factor, sin θ.", mistake: "same-for-everybody", work: [`${E} / ${k} = ${num(E / k)} V/m`] },
          { value: (E * s) / (k * k), why: "You let the field fall as the square of the distance. But the wave only falls as 1/r. It's the energy that falls as the square.", mistake: "wrong-power", work: [`${E} × ${num(s)} / ${k}² = ${num((E * s) / (k * k))} V/m`] },
          { value: E * s, why: `That's the field in this direction at ${km} km. You're ${times(k)} as far away, so it's weaker still.`, mistake: "one-part-only", work: [`${E} × ${num(s)} = ${num(E * s)} V/m`] },
          { value: (E * Math.abs(cosine(deg))) / k, why: "You used the cosine. But the wave is strongest across the motion, so you need the sine here.", mistake: "wrong-share", work: [`${E} × ${num(Math.abs(cosine(deg)))} / ${k} = ${num((E * Math.abs(cosine(deg))) / k)} V/m`] },
        ],
        typed: { unit: "V/m", hint: "Two things have changed, the distance and the direction. Each one brings in its own factor." },
        solution: ["The field of the wave goes as sin θ / r.", `Distance: ${times(k)} as far, so divide by ${k}.`, `Direction: level with the rod, sin θ is 1. Here it's sin ${deg}° = ${num(s)}.`, `${E} × ${num(s)} / ${k} = ${num(value)} V/m.`],
        sense: "Both changes make it weaker, so the result has to be smaller than either one alone would give.",
        proof: () => { const x = km * k * s, z = km * k * cosine(deg), R = Math.hypot(x, z), across = Math.hypot((x * z) / R ** 2, 1 - (z * z) / R ** 2); return (E * km * across) / R; },
      };
    }
    const P = r.pick([0.5, 1, 2, 5, 10, 20]), field = r.chance(0.4), value = field ? n * n : P * n ** 4;
    return {
      question: field ? `A charge oscillates up and down in a short rod. Now it oscillates ${times(n)} as fast over the same distance. How many times stronger is the field of its wave far away?` : `A small charge oscillates up and down in a short rod and sends out ${P} W. Now it oscillates ${times(n)} as fast over the same distance. How much does it send out, in watts?`,
      right: { value, why: field ? `The field goes as the acceleration, and that grows as the square of the frequency: ${n}² = ${n * n}.` : `The acceleration is ${n}² = ${n * n} times as large, and the energy goes as its square: ${n * n}² = ${n ** 4}. So ${P} × ${n ** 4} = ${num(value)} W.` },
      wrong: field ? [
        { value: n, why: `The speed is ${times(n)} as large. But the acceleration takes this factor twice, because the speed also has to be turned around ${times(n)} as often.`, mistake: "wrong-power", work: [`${n}`] },
        { value: n ** 4, why: "That's the factor for the energy. The field itself goes as the acceleration.", mistake: "wrong-power", work: [`${n}⁴ = ${n ** 4}`] },
        { value: 1, why: "It moves just as far, but far more suddenly. The wave follows the acceleration, not the distance.", mistake: "one-part-only", work: ["Same distance, same field."] },
      ] : [
        { value: P * n * n, why: "That's the factor for the field. The energy goes as the square of the field.", mistake: "wrong-power", work: [`${P} × ${n}² = ${num(P * n * n)} W`] },
        { value: P * n, why: `Twice as fast is not twice the energy. The acceleration grows with the square, and the energy with the square of that.`.replace("Twice as fast is not twice", `${capital(times(n))} as fast is not ${times(n)}`), mistake: "wrong-power", work: [`${P} × ${n} = ${num(P * n)} W`] },
        { value: P, why: "It moves just as far, but far more suddenly, and that's what makes light.", mistake: "one-part-only", work: ["Same distance, same energy."] },
      ],
      typed: { unit: field ? "times" : "W", hint: "How does the acceleration in an oscillation change with its frequency? And how does the energy depend on the field?" },
      solution: [`In an oscillation the acceleration is (2π × frequency)² times the distance. ${capital(times(n))} the frequency makes it ${n}² = ${n * n} times as large.`, "The field of the wave goes as the acceleration, so it grows by the same factor.", field ? `So the field is ${n * n} times as strong.` : `The energy goes as the square of the field: ${n * n}² = ${n ** 4}.`, ...(field ? [] : [`${P} × ${n ** 4} = ${num(value)} W.`])],
      sense: "This is also why the sky is blue. Blue light oscillates faster than red, so it gets the electrons in the air to send out far more.",
      proof: () => { const speedUp = (w: number) => Math.abs(slope((t) => slope((u) => Math.sin(w * u), t, 1e-3), Math.PI / 2 / w, 1e-3)), a = speedUp(n) / speedUp(1); return field ? a : P * a * a; },
    };
  }
  if (r.chance(0.5)) {
    const [h, d, R] = r.pick(TRIPLES), k = r.pick([10, 20, 50, 100]), E = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2]), value = (E * d * d) / (R * R), energy = r.chance(0.35), out = energy ? value * value / (E * E) : value;
    if (energy) return {
      question: `A friend is standing ${num(d * k)} m from an upright transmitting rod, level with it. Another friend is floating in a balloon exactly ${num(h * k)} m above the first one. What fraction of the energy that reaches a square meter at the first friend reaches one at the balloon, in percent? Both are far out in the wave zone.`,
      right: { value: 100 * out, why: `The distance is ${num(R * k)} m and sin θ = ${d}/${R}. So the field is (${d}/${R}) × (${d}/${R}) = ${num(d * d / (R * R))} of what it is on the ground, and the energy goes as its square, ${num(100 * out)}%.` },
      wrong: [
        { value: 100 * (d / R) ** 2, why: "You counted only one of two effects. The balloon is farther away, and it also sees less of the motion in the rod.", mistake: "one-part-only", work: [`(${d}/${R})² = ${num((d / R) ** 2)}, or ${num(100 * (d / R) ** 2)}%`] },
        { value: 100 * ((h * d) / (R * R)) ** 2, why: `You used ${h}/${R} for the direction, but that's the cosine. The angle is measured from the rod, so its sine is ${d}/${R}.`, mistake: "wrong-share", work: [`(${d}/${R} × ${h}/${R})² = ${num(((h * d) / (R * R)) ** 2)}, or ${num(100 * ((h * d) / (R * R)) ** 2)}%`] },
        { value: 100, why: "The balloon is farther away, and it looks at the rod from above. Both make a difference.", mistake: "same-for-everybody" },
      ],
      typed: { unit: "%", hint: "The field goes as sin θ / r. Get both factors from the triangle, then square." },
      solution: [`The balloon is √(${num(d * k)}² + ${num(h * k)}²) = ${num(R * k)} m from the rod.`, `Distance: the field is ${d}/${R} of what it is at ${num(d * k)} m.`, `Direction: θ is measured from the rod, which is upright. The balloon is ${num(d * k)} m off to the side on a line ${num(R * k)} m long, so sin θ = ${d}/${R}.`, `Field: (${d}/${R})² = ${num((d / R) ** 2)}. Energy: the square of that, ${num(out)}, or ${num(100 * out)}%.`],
      sense: "Straight above the rod nothing would arrive at all, and the higher the balloon goes, the closer it gets to that direction.",
      proof: () => { const at = (x: number, z: number) => { const q = Math.hypot(x, z), across = [-(z * x) / (q * q), 1 - (z * z) / (q * q)]; return Math.hypot(across[0], across[1]) / q; }; return 100 * (at(d, h) / at(d, 0)) ** 2; },
    };
    return {
      question: `${num(d * k)} m from an upright rod and level with it, the field of its wave is ${E} V/m. A balloon floats exactly ${num(h * k)} m above that place. How strong is the field at the balloon, in V/m? Both places are far out in the wave zone.`,
      right: { value, why: `The balloon is ${num(R * k)} m from the rod, and sin θ = ${d}/${R}. So ${E} × ${d}/${R} × ${d}/${R} = ${num(value)} V/m.` },
      wrong: [
        { value: (E * d) / R, why: "You counted only one of two effects. The balloon is farther away, and it also sees less of the motion in the rod. Each one brings in this factor.", mistake: "one-part-only", work: [`${E} × ${d}/${R} = ${num((E * d) / R)} V/m`] },
        { value: (E * d * h) / (R * R), why: `You used ${h}/${R} for the direction, but that's the cosine. The angle is measured from the rod, so its sine is ${d}/${R}.`, mistake: "wrong-share", work: [`${E} × ${d}/${R} × ${h}/${R} = ${num((E * d * h) / (R * R))} V/m`] },
        { value: E, why: "The balloon is farther from the rod and looks at it from above. Both make the field weaker.", mistake: "same-for-everybody", work: ["Above the same place, so the same field."] },
      ],
      typed: { unit: "V/m", hint: "The field goes as sin θ / r. Draw the triangle: rod, place on the ground, balloon." },
      solution: [`The balloon is √(${num(d * k)}² + ${num(h * k)}²) = ${num(R * k)} m from the rod.`, `Distance: the field is weaker by the factor ${d}/${R}.`, `Direction: θ is measured from the upright rod. The balloon is ${num(d * k)} m off to the side on a line ${num(R * k)} m long, so sin θ = ${d}/${R}.`, `${E} × ${d}/${R} × ${d}/${R} = ${num(value)} V/m.`],
      sense: "As the balloon climbs, both factors get smaller, so very high up there's hardly anything left.",
      proof: () => { const at = (x: number, z: number) => { const q = Math.hypot(x, z), across = [-(z * x) / (q * q), 1 - (z * z) / (q * q)]; return Math.hypot(across[0], across[1]) / q; }; return (E * at(d, h)) / at(d, 0); },
    };
  }
  const deg = r.pick([15, 20, 25, 30, 35, 40, 45, 50, 60, 65, 70]), energy = r.chance(0.5), full = energy ? r.pick([1, 2, 4, 5, 8]) : r.pick([0.1, 0.2, 0.4, 0.5, 0.8]), part = round(full * (energy ? sine(deg) ** 2 : sine(deg))), share = round(part / full, 4), value = (Math.asin(energy ? Math.sqrt(share) : share) * 180) / Math.PI, back = (q: number) => (Math.asin(q) * 180) / Math.PI;
  return {
    question: `An airplane flies far out around an upright transmitting rod, always at the same distance from it. Level with the rod it receives ${full} ${energy ? "mW on each square meter" : "V/m"}, and as it climbs, this drops to ${num(part)} ${energy ? "mW" : "V/m"}. How many degrees away from the direction straight above the rod is it then?`,
    right: { value, why: energy ? `The energy goes as sin²θ. So sin²θ = ${num(share)}, sin θ = ${num(Math.sqrt(share))}, and θ = ${num(value)}°.` : `The field goes as sin θ. So sin θ = ${num(part)} / ${full} = ${num(share)}, and θ = ${num(value)}°.` },
    wrong: [
      { value: 90 - value, why: "That's the angle above the ground. The question asks for the angle from straight up, and that's also where the rule measures θ from.", mistake: "wrong-share", work: [`90° − ${num(value)}° = ${num(90 - value)}°`] },
      energy
        ? { value: back(share), why: "You forgot the square root. The energy goes as the square of the sine.", mistake: "wrong-power", work: [`sin θ = ${num(share)}`, `θ = ${num(back(share))}°`] }
        : { value: back(Math.sqrt(share)), why: "You took a square root. You'd need that for the energy, but the field itself goes as sin θ.", mistake: "wrong-power", work: [`sin θ = √${num(share)} = ${num(Math.sqrt(share))}`, `θ = ${num(back(Math.sqrt(share)))}°`] },
      { value: 90 * share, why: "You made it proportional to the angle. But the sine doesn't grow evenly, and near 90° it hardly changes at all.", mistake: "wrong-power", work: [`${num(share)} × 90° = ${num(90 * share)}°`] },
    ],
    typed: { unit: "°", hint: energy ? "First go from the energy to the field. Which angle has that sine?" : "Which angle has this fraction as its sine?" },
    solution: [`The fraction that's left is ${num(part)} / ${full} = ${num(share)}.`, energy ? `The energy goes as the square of the field, so the field is down to √${num(share)} = ${num(Math.sqrt(share))}.` : "The field of the wave goes as sin θ, and level with the rod the sine is 1.", `So sin θ = ${num(energy ? Math.sqrt(share) : share)}, and the angle is ${num(value)}°.`],
    sense: `Measured from the ground, it's ${num(90 - value)}° up. To check your answer, remember that half of the energy is left at 45°.`,
    proof: () => solve((a) => full * (energy ? 1 - cosine(a) ** 2 : Math.sqrt(1 - cosine(a) ** 2)) - part, 0.01, 90),
  };
}

const SPEEDS = [0.1, 0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8, 0.9] as const;
/**
 * The voltage of a moving charge from its news alone: how much of the charge's own time passes for each bit of yours. The charge is
 * at the distance r when the news leaves, and its motion makes the angle `deg` with the line toward you.
 */
const heard = (q: number, r: number, b: number, deg: number) => {
  const arrives = (T: number) => T + Math.hypot(r - b * T * cosine(deg), b * T * sine(deg));
  return volts(q, r) / slope(arrives, 0, 1e-5 * r);
};

/** The news runs along inside a moving charge. */
function gathering(r: Random, level: Level): Made | null {
  if (level === 1) {
    const kind = r.int(0, 9);
    if (kind < 1) {
      const [story, thing] = r.pick([["A piece of iron is heated until it glows. Its electrons race around faster than before.", "each of these electrons"], ["In a gold atom the inner electrons move at more than half of light speed. In a hydrogen atom the electron is much slower.", "an electron"], ["In an accelerator a bunch of electrons gets faster and faster.", "each electron in the bunch"]] as const);
      return {
        question: `${story} What does the motion do to the charge of ${thing}?`,
        right: { text: "Nothing. It only changes the voltage at your place", value: "same", why: "Charge doesn't depend on speed. What changes is how long a stretch its news is gathered over, and so the voltage at your place." },
        wrong: [
          { text: "It makes the charge larger, by the factor 1/(1 − u/c)", value: "grows", why: "Then hot iron would become strongly charged, and atoms with fast electrons couldn't be neutral.", mistake: "factor-is-charge" },
          { text: "Nothing, so you can leave out the factor 1/(1 − u/c)", value: "leave out", why: "The first half is right. But the factor is real, because the news travels along inside the moving charge.", mistake: "factor-is-charge" },
        ],
        solution: ["Think of a test. All matter is full of fast electrons and slow nuclei, and it's neutral to very high precision.", "So charge doesn't change with speed.", "The factor in the voltage comes from how the news is gathered, not from the charge."],
        sense: "If you count all the field lines around a fast charge, there are as many as around one at rest. They're only crowded toward the sides.",
        // Another way: add up the outflow of the squeezed field over a whole ball. It must be that of the plain charge.
        proof: () => { const b = 0.8, all = area((a) => (0.5 * (1 - b * b) * Math.sin(a)) / (1 - (b * Math.sin(a)) ** 2) ** 1.5, 0, Math.PI, 20000); return Math.abs(all - 1) < 0.01 ? "same" : "grows"; },
      };
    }
    if (kind < 4) {
      const L = 10 * r.int(4, 18), you = r.pick([90, 100, 120]), them = r.pick([40, 50, 60, 70, 80]), passing = r.chance(0.6), gain = passing ? you - them : you + them, value = (L * you) / gain;
      if (gain < 10) return null;
      return {
        question: passing
          ? `A convoy of trucks ${L} m long is driving at ${them} km/h. You pass it at ${you} km/h. For how many meters of road are you beside it, from its back to its front?`
          : `A convoy of trucks ${L} m long comes toward you at ${them} km/h. You're driving at ${you} km/h. For how many meters of road are you beside it?`,
        right: { value, why: `You ${passing ? "gain only" : "and the trucks approach each other at"} ${gain} km/h${passing ? " on the trucks" : ""}, but you're driving ${you} km/h. So for the ${L} m of the convoy you cover ${L} × ${you} / ${gain} = ${num(value)} m.` },
        wrong: [
          { value: L, why: `That's the length of the convoy. But while you pass it, it's moving too, ${passing ? "in your direction, so you stay beside it longer" : "toward you, so you're past it sooner"}.`, mistake: "one-part-only", work: [`The convoy is ${L} m long.`] },
          { value: (L * you) / (passing ? you + them : you - them), why: passing ? "You added the speeds. That's right for trucks coming toward you." : "You subtracted the speeds. That's right for trucks going your way.", mistake: "lost-sign", work: [`${you} ${passing ? "+" : "−"} ${them} = ${passing ? you + them : you - them} km/h`, `${L} × ${you} / ${passing ? you + them : you - them} = ${num((L * you) / (passing ? you + them : you - them))} m`] },
          { value: (L * gain) / you, why: "The fraction is upside down. Ask whether the stretch should come out longer or shorter than the convoy.", mistake: "upside-down", work: [`${L} × ${gain} / ${you} = ${num((L * gain) / you)} m`] },
        ],
        typed: { unit: "m", hint: `How long does it take you to get past? And how far do you drive in that time?` },
        solution: [`${passing ? `You gain ${you} − ${them} = ${gain} km/h on the trucks` : `You and the trucks approach each other at ${you} + ${them} = ${gain} km/h`}.`, `So getting past takes as long as driving ${L} m at ${gain} km/h.`, `In that time you drive ${you}/${gain} times that distance: ${L} × ${you} / ${gain} = ${num(value)} m.`],
        sense: "The wave that gathers the voltage of a moving charge is in the same position as you are here. That's where 1/(1 − u/c) comes from.",
        proof: () => { let mine = 0, front = L; const dt = 0.001; while (mine < front) { mine += (you / 3.6) * dt; front += ((passing ? them : -them) / 3.6) * dt; } return mine; },
      };
    }
    const q = r.pick([1, 2, 3, 4, 5]), d = r.pick([1, 1.5, 2, 3, 4.5, 6, 9]), b = r.pick(SPEEDS), coming = r.chance(0.55), rest = volts(q, d), below = coming ? 1 - b : 1 + b, value = rest / below, thing = r.pick(["A small charged ball", "A tiny charged bead", "A bunch of protons", "A charged speck of dust"]);
    return {
      question: `${thing} carries ${NANO(q)} and flies straight ${coming ? "toward" : "away from"} you at ${b} of light speed. The news you're getting now left it when it was ${d} m away. What voltage does it make at your place? (At rest, a billionth of a coulomb makes 9 V at 1 m.)`,
      right: { value, why: `At rest it would be ${num(rest)} V. The news is gathered ${coming ? "for longer" : "for a shorter time"}, so divide by 1 ${coming ? "−" : "+"} ${b} = ${num(below)}: ${num(value)} V.` },
      wrong: [
        { value: rest, why: `That's right for a charge at rest. But this one ${coming ? "runs along with its own news, so more gets gathered" : "runs against the wave that gathers its news, so less gets gathered"}.`, mistake: "plain-coulomb", work: [`9 × ${q} / ${d} = ${num(rest)} V`] },
        { value: rest / (coming ? 1 + b : 1 - b), why: `The sign is flipped. The charge ${coming ? "comes toward you, so the voltage has to be higher" : "goes away from you, so the voltage has to be lower"} than at rest.`, mistake: "lost-sign", work: [`${num(rest)} / ${num(coming ? 1 + b : 1 - b)} = ${num(rest / (coming ? 1 + b : 1 - b))} V`] },
        { value: rest * below, why: "You multiplied by 1 − u/c. It's on the bottom, so you have to divide by it.", mistake: "upside-down", work: [`${num(rest)} × ${num(below)} = ${num(rest * below)} V`] },
      ],
      typed: { unit: "V", hint: "First find the voltage as if it were at rest at the old distance. Then divide by 1 − u/c, where u is the speed toward you." },
      solution: [`At rest at ${d} m it would make 9 × ${q} / ${d} = ${num(rest)} V.`, `All of its speed points ${coming ? "toward you, so u/c = " : "away from you, so u/c = −"}${b}.`, `Divide by 1 ${coming ? "−" : "+"} ${b} = ${num(below)}: ${num(rest)} / ${num(below)} = ${num(value)} V.`],
      sense: coming ? `It's higher than ${num(rest)} V, as it should be for a charge coming toward you.` : `It's lower than ${num(rest)} V, as it should be for a charge going away.`,
      // Another way: smear the charge over a small cloud and add up what a wave that closes in on you meets on its way.
      proof: () => { const u = coming ? b : -b, wide = 0.002 * d, cloud = (x: number) => Math.exp(-((x / wide) ** 2) / 2) / (wide * Math.sqrt(2 * Math.PI)); return 9 * q * area((s) => cloud(s - (d - u * (d - s))) / s, d - 0.1 * d, d + 0.1 * d, 4000); },
    };
  }
  if (level === 2) {
    if (r.chance(0.65)) {
      const q = r.pick([1, 2, 4, 5]), d = r.pick([1, 1.5, 2, 3, 6]), b = r.pick([0.4, 0.5, 0.6, 0.8, 0.9]), deg = r.pick([30, 45, 60, 90, 120, 135, 150]), u = b * cosine(deg), rest = volts(q, d), value = rest / (1 - u), other = b * sine(deg);
      return {
        question: `A charged ball with ${NANO(q)} flies at ${b} of light speed. When the news reaching you now left it, the ball was ${d} m away and moving at an angle of ${deg}° to the line toward you. What voltage do you measure? (At rest, a billionth of a coulomb makes 9 V at 1 m.)`,
        right: { value, why: deg === 90 ? `None of the speed points toward you, so u = 0 and you get the voltage of a charge at rest, ${num(rest)} V.` : `The part of the speed toward you is ${b} × cos ${deg}° = ${num(u)} of light speed. So ${num(rest)} / (1 ${u < 0 ? "+" : "−"} ${num(Math.abs(u))}) = ${num(value)} V.` },
        wrong: [
          { value: rest / (1 - b), why: `You put in the whole speed. Only the part along the line to you counts, and that's ${num(u)} of light speed.`, mistake: "wrong-share", work: [`${num(rest)} / (1 − ${b}) = ${num(rest / (1 - b))} V`] },
          { value: rest / (1 - other), why: "You used the part across your line of sight. But that part doesn't change how long the news stays inside the charge.", mistake: "wrong-share", work: [`${b} × sin ${deg}° = ${num(other)}`, `${num(rest)} / (1 − ${num(other)}) = ${num(rest / (1 - other))} V`] },
          { value: rest / (1 + u), why: `The sign is flipped. At an angle of ${deg}° to the line toward you, it's ${deg < 90 ? "coming closer" : "going away"}.`, mistake: "lost-sign", work: [`${num(rest)} / (1 ${u < 0 ? "−" : "+"} ${num(Math.abs(u))}) = ${num(rest / (1 + u))} V`] },
          { value: rest, why: "That's right for a charge at rest, or for one flying straight across your view.", mistake: "plain-coulomb", work: [`9 × ${q} / ${d} = ${num(rest)} V`] },
        ],
        typed: { unit: "V", hint: "How much of the speed points along the line to you? The cosine of the angle tells you." },
        solution: [`At rest at ${d} m it would make 9 × ${q} / ${d} = ${num(rest)} V.`, `The part of the speed that points toward you is u/c = ${b} × cos ${deg}° = ${num(u)}.`, `So on the bottom we have 1 − u/c = ${num(1 - u)}.`, `${num(rest)} / ${num(1 - u)} = ${num(value)} V.`],
        sense: deg === 90 ? "At this moment it's neither coming closer nor going away, so the motion doesn't show up in the voltage." : `It's ${u > 0 ? "coming closer, so you get more than" : "going away, so you get less than"} ${num(rest)} V. That fits.`,
        proof: () => heard(q, d, b, deg),
      };
    }
    const L = r.pick([0.3, 0.6, 0.9, 1.2, 1.5, 1.8, 2.4, 3, 4.5, 6]), b = r.pick(SPEEDS), coming = r.chance(0.6), below = coming ? 1 - b : 1 + b, seconds = r.chance(0.5), value = L / below / (seconds ? C : 1), unit = seconds ? NS : "m";
    return {
      question: `A bunch of charge is ${L} m long and flies straight ${coming ? "toward" : "away from"} you at ${b} of light speed. The wave that gathers its news runs toward you at light speed, 0.3 m in a billionth of a second. ${seconds ? "How long is this wave inside the bunch?" : "Over how long a stretch does this wave gather charge?"}`,
      right: { value, why: `${coming ? "The front of the bunch is moving away from the wave, so the wave gains only" : "The bunch runs toward the wave, so the two approach each other at"} ${num(below)} of light speed. The stretch is ${L} / ${num(below)} = ${num(L / below)} m${seconds ? `, and that takes ${num(value)} ${NS}` : ""}.` },
      wrong: [
        { value: L / (seconds ? C : 1), why: "That's true for a bunch at rest. But this one keeps moving while the wave runs through it.", mistake: "plain-coulomb", work: [seconds ? `${L} / 0.3 = ${num(L / C)}` : `The bunch is ${L} m long.`] },
        { value: L / (coming ? 1 + b : 1 - b) / (seconds ? C : 1), why: coming ? "You added the speeds. But the bunch and the wave run the same way, so the wave gains only slowly." : "You subtracted the speeds. But the bunch and the wave run toward each other, so they get past each other quickly.", mistake: "lost-sign", work: [`${L} / ${num(coming ? 1 + b : 1 - b)} = ${num(L / (coming ? 1 + b : 1 - b))} m`, ...(seconds ? [`${num(L / (coming ? 1 + b : 1 - b))} / 0.3 = ${num(L / (coming ? 1 + b : 1 - b) / C)}`] : [])] },
        { value: (L * below) / (seconds ? C : 1), why: "You multiplied where you should divide. Compare it with passing a convoy of trucks.", mistake: "upside-down", work: [`${L} × ${num(below)} = ${num(L * below)} m`, ...(seconds ? [`${num(L * below)} / 0.3 = ${num((L * below) / C)}`] : [])] },
      ],
      typed: { unit, hint: "It's like passing a convoy. How fast does the wave get through the bunch if the bunch is moving too?" },
      solution: [coming ? `Both run toward you. The wave enters at the back and gains 1 − ${b} = ${num(below)} of light speed on the front.` : `The bunch flies against the wave, so they approach each other at 1 + ${b} = ${num(below)} of light speed.`, `So getting through takes as long as covering ${L} m at ${num(below)} of light speed.`, `In that time the wave runs ${L} / ${num(below)} = ${num(L / below)} m.`, ...(seconds ? [`At 0.3 m per billionth of a second, that takes ${num(L / below)} / 0.3 = ${num(value)} ${NS}.`] : [])],
      sense: `The charge is packed just as densely as ever. So the gathered sum is ${num(1 / below)} times as large, however short the bunch is.`,
      proof: () => { let wave = 0, exit = L, t = 0; const dt = L / C / 40000; while (wave < exit) { wave += C * dt; exit += (coming ? 1 : -1) * b * C * dt; t += dt; } return seconds ? t : wave; },
    };
  }
  const kind = r.int(0, 2), q = r.pick([1, 2, 4, 5]), b = r.pick([0.5, 0.6, 0.8, 0.9]);
  if (kind === 0) {
    const [x, y, d0] = r.pick(TRIPLES.slice(0, 8)), k = r.pick([0.1, 0.2, 0.5, 1]), d = round(d0 * k, 5), coming = r.chance(0.6), u = ((coming ? 1 : -1) * b * x) / d0, rest = volts(q, d), value = rest / (1 - u);
    return {
      question: `You're at x = ${num(round(x * k, 5))} m, y = ${num(round(y * k, 5))} m. A ball with ${NANO(q)} was at x = 0, y = 0 when the news reaching you now left it, and it was flying along x in the ${coming ? "plus" : "minus"} direction at ${b} of light speed. What voltage do you measure? (At rest, a billionth of a coulomb makes 9 V at 1 m.)`,
      right: { value, why: `The distance was ${num(d)} m, and ${x}/${d0} of the speed points ${coming ? "toward" : "away from"} you. So u/c = ${num(u)}, and ${num(rest)} / ${num(1 - u)} = ${num(value)} V.` },
      wrong: [
        { value: rest / (1 - (coming ? b : -b)), why: `You used the whole speed. But the line to you is slanted, so only ${x}/${d0} of the speed points along it.`, mistake: "wrong-share", work: [`${num(rest)} / ${num(1 - (coming ? b : -b))} = ${num(rest / (1 - (coming ? b : -b)))} V`] },
        { value: rest, why: "You used the plain law with the old distance. But the ball was moving, and that changes how much of its news gets gathered.", mistake: "plain-coulomb", work: [`9 × ${q} / ${num(d)} = ${num(rest)} V`] },
        { value: rest / (1 + u), why: `The sign is flipped. It was flying ${coming ? "partly toward you" : "partly away from you"}.`, mistake: "lost-sign", work: [`${num(rest)} / ${num(1 + u)} = ${num(rest / (1 + u))} V`] },
        { value: rest / (1 - (u * y) / x), why: `You used ${y}/${d0} of the speed, but that's the part across the line. Along the line it's ${x}/${d0}.`, mistake: "wrong-share", work: [`${b} × ${y}/${d0} = ${num((b * y) / d0)}`, `${num(rest)} / (1 ${coming ? "−" : "+"} ${num((b * y) / d0)}) = ${num(rest / (1 - (u * y) / x))} V`] },
      ],
      typed: { unit: "V", hint: "Draw the line from the old place to you. How long is it, and how much of the speed points along it?" },
      solution: [`The old distance is √(${num(round(x * k, 5))}² + ${num(round(y * k, 5))}²) = ${num(d)} m. A charge at rest there would give 9 × ${q} / ${num(d)} = ${num(rest)} V.`, `The line to you goes ${x} along x for every ${d0} of its length, so ${x}/${d0} of the speed is along it: ${b} × ${x}/${d0} = ${num(Math.abs(u))} of light speed.`, `It points ${coming ? "toward you, so u/c is positive" : "away from you, so u/c is negative"}, and 1 − u/c is ${num(1 - u)}.`, `${num(rest)} / ${num(1 - u)} = ${num(value)} V.`],
      sense: `The ball was ${coming ? "coming closer, so the voltage is higher" : "going away, so the voltage is lower"} than the ${num(rest)} V of a ball at rest there.`,
      proof: () => heard(q, d, b, (Math.atan2(y, x) * 180) / Math.PI + (coming ? 0 : 180 - (2 * Math.atan2(y, x) * 180) / Math.PI)),
    };
  }
  if (kind === 1) {
    const d = r.pick([1, 1.5, 3, 4.5, 6, 9]), coming = r.chance(0.6), rest = volts(q, d), part = rest / (coming ? 1 - b : 1 + b), value = part - rest, who = r.pick(["A tiny neutral speck of dust breaks apart", "A small neutral ball bursts", "A neutral clump of plus and minus charges breaks apart"]);
    return {
      question: `${who} ${d} m from you. A piece with a positive charge of ${NANO(q)} flies straight ${coming ? "toward" : "away from"} you at ${b} of light speed, and a piece with just as much negative charge stays where it was. What voltage do you measure when this news first reaches you? (At rest, a billionth of a coulomb makes 9 V at 1 m.)`,
      right: { value, why: `The negative piece gives −${num(rest)} V. The positive piece moves, so it gives ${num(rest)} / ${num(coming ? 1 - b : 1 + b)} = ${num(part)} V. Together that's ${num(value)} V.` },
      wrong: [
        { value: 0, why: "The charges are equal and opposite, and at the same distance. But one of them is moving, so its news is gathered over a different stretch.", mistake: "plain-coulomb", work: [`${num(rest)} − ${num(rest)} = 0`] },
        { value: part, why: "That's the positive piece alone, but the negative one is there too.", mistake: "one-part-only", work: [`${num(rest)} / ${num(coming ? 1 - b : 1 + b)} = ${num(part)} V`] },
        { value: rest / (coming ? 1 + b : 1 - b) - rest, why: `The sign of the motion is flipped. The positive piece ${coming ? "comes toward you" : "goes away from you"}.`, mistake: "lost-sign", work: [`${num(rest)} / ${num(coming ? 1 + b : 1 - b)} − ${num(rest)} = ${num(rest / (coming ? 1 + b : 1 - b) - rest)} V`] },
      ],
      typed: { unit: "V", hint: "Work out each piece separately. Only one of them is moving." },
      solution: [`At this first moment, the news from both pieces comes from the same place, ${d} m away.`, `The negative piece is at rest: −9 × ${q} / ${d} = −${num(rest)} V.`, `The positive piece is moving ${coming ? "toward" : "away from"} you: ${num(rest)} / (1 ${coming ? "−" : "+"} ${b}) = ${num(part)} V.`, `Add them: ${num(part)} − ${num(rest)} = ${num(value)} V.`],
      sense: `Before the news arrived, the voltage was zero. So it jumps, even though no charge was made or lost.`,
      proof: () => heard(q, d, b, coming ? 0 : 180) - volts(q, d),
    };
  }
  const m = r.pick([1.25, 1.5, 2, 2.5, 4, 5, 8, 10]), deg = r.pick([0, 0, 60]), speed = (1 - 1 / m) / cosine(deg);
  if (speed > 0.99) return null;
  const d = r.pick([1, 2, 3, 5]), rest = volts(q, d);
  return {
    question: `You know that a ball with ${NANO(q)} was ${d} m away when its news left, and that it was flying ${deg ? `at an angle of ${deg}° to the line toward you` : "straight toward you"}. You measure ${num(rest * m)} V. How fast was it, as a fraction of light speed? (At rest, a billionth of a coulomb makes 9 V at 1 m.)`,
    right: { value: speed, why: `At rest it would be ${num(rest)} V, so the factor is ${num(m)}. Then 1 − u/c = 1/${num(m)} = ${num(1 / m)}, and u/c = ${num(1 - 1 / m)}.${deg ? ` That's only the part toward you, half of the speed, so the speed is ${num(speed)}.` : ""}` },
    wrong: [
      { value: 1 / m, why: "That's 1 − u/c, the number on the bottom. The speed is how far that is below 1.", mistake: "one-part-only", work: [`${num(rest)} / ${num(rest * m)} = ${num(1 / m)}`] },
      ...(deg ? [{ value: 1 - 1 / m, why: "That's the part of the speed that points toward you. The whole speed is larger, because the ball flies at a slant.", mistake: "wrong-share", work: [`1 − ${num(1 / m)} = ${num(1 - 1 / m)}`] }] : [{ value: m - 1, why: "You treated the factor as 1 + u/c, but it's 1/(1 − u/c). Your way easily gives speeds faster than light.", mistake: "upside-down", work: [`${num(m)} − 1 = ${num(m - 1)}`] }]),
      ...(deg ? [] : [{ value: Math.sqrt(1 - 1 / (m * m)), why: "You used the factor with the square root, 1/√(1 − v²/c²). That's for a charge right beside you now, flying across your view.", mistake: "wrong-share", work: [`√(1 − 1/${num(m)}²) = ${num(Math.sqrt(1 - 1 / (m * m)))}`] }]),
    ],
    typed: { unit: "× light speed", hint: "How many times the voltage at rest is it? That's 1/(1 − u/c), so solve for u/c." },
    solution: [`At rest it would make 9 × ${q} / ${d} = ${num(rest)} V.`, `You measure ${num(rest * m)} / ${num(rest)} = ${num(m)} times as much, so 1/(1 − u/c) = ${num(m)}.`, `Flip both sides: 1 − u/c = ${num(1 / m)}, so u/c = ${num(1 - 1 / m)}.`, deg ? `u is the part toward you, the speed times cos ${deg}° = 0.5. So the speed is ${num(1 - 1 / m)} / 0.5 = ${num(speed)} of light speed.` : `All of the speed points toward you, so that's the speed itself: ${num(speed)} of light speed.`],
    sense: deg ? `Flying straight at you, the same ball would make more, ${num(rest / (1 - speed))} V. At a slant, only part of its speed counts.` : "The closer the speed gets to the speed of light, the higher the voltage climbs. At light speed itself there would be no limit.",
    proof: () => solve((v) => heard(q, d, v, deg) - rest * m, 0, 0.995),
  };
}

/** A speed in light speeds, as it stands in a formula: 4 c, or only c. */
const lights = (x: number) => (round(x) === 1 ? "c" : `${num(x)} c`);
/** What is seen at the time t of a charge that is at the distance far − b T at its own time T, straight ahead of you. In light-seconds and seconds. */
const seenAt = (t: number, far: number, b: number) => { const T = solve((q) => q + (far - b * q) - t, -1e4, 1e4); return far - b * T; };

/** The film of the charge's life, and the field along its line. */
function film(r: Random, level: Level): Made | null {
  const b = r.pick(SPEEDS), coming = r.chance(0.6), u = coming ? b : -b, below = 1 - u, way = coming ? "toward" : "away from", sign = coming ? "−" : "+", who = r.pick(["A proton", "An electron", "A charged speck of dust", "A bunch of ions"]), many = r.pick(["A charged ball", "A bunch of protons", "A charged speck of dust", "A bunch of ions"]);
  if (level === 1) {
    const kind = r.int(0, 9);
    if (kind < 5) {
      const T = r.pick([1, 2, 3, 4, 5, 8, 10, 20, 30, 40, 50]), unit = r.pick([["seconds", "s"], ["millionths of a second", "millionths of a second"]] as const), value = T * below;
      return {
        question: `${who} flies straight ${way} you at ${b} of light speed. You receive the news from ${T} ${T === 1 ? unit[0].replace(/^(\w+?)s( |$)/, "$1$2") : unit[0]} of its flight. How long does it take, on your clock, for all of this news to arrive?`,
        right: { value, why: `By the end of that time it's ${coming ? "closer" : "farther away"}, so the last news has ${coming ? "less" : "more"} distance to travel than the first: ${T} × (1 ${sign} ${b}) = ${num(value)} ${unit[1]}.` },
        wrong: [
          { value: T, why: "That would be right if it stayed at the same distance. But here the last piece of news has a different distance to go than the first.", mistake: "only-late", work: ["All the news is late by the same amount."] },
          { value: T * (1 + u), why: `The sign is flipped. The news has ${coming ? "less and less distance to travel, so it comes in faster" : "more and more distance to travel, so it comes in more slowly"}.`, mistake: "lost-sign", work: [`${T} × (1 ${coming ? "+" : "−"} ${b}) = ${num(T * (1 + u))}`] },
          { value: T / below, why: "You divided. That tells you how much of the flight you see in this time, not how long it takes to watch the flight.", mistake: "upside-down", work: [`${T} / ${num(below)} = ${num(T / below)}`] },
        ],
        typed: { unit: unit[1], hint: `How much does the distance the news has to travel change during the flight? Count it in the time light takes to cover it.` },
        solution: [`In that time it gets ${coming ? "closer" : "farther away"} by ${b} × ${T} = ${num(b * T)}, counted in light time.`, `So the last news has ${num(b * T)} ${coming ? "less" : "more"} to travel than the first.`, `It arrives ${T} ${sign} ${num(b * T)} = ${num(value)} ${unit[1]} after the first.`],
        sense: coming ? `The film runs ${num(1 / below)} times too fast. The closer to light speed, the more it rushes.` : `The film runs too slowly. But even at light speed, it would only take twice as long as the flight.`,
        proof: () => { const far = 1000, arrives = (q: number) => q + Math.abs(far - u * q); return arrives(T) - arrives(0); },
      };
    }
    if (kind < 8) {
      const D = r.pick([5, 6, 8, 10, 12, 20, 30]), T = r.pick([1, 2, 3, 4, 5]), value = T + D - u * T;
      return {
        question: `At time 0 ${who.toLowerCase()} is ${D} light-seconds away from you and flying straight ${way} you at ${b} of light speed. At time ${T} s it suddenly turns aside. At what time do you see that, in seconds?`,
        right: { value, why: `At ${T} s it's ${D} ${sign} ${num(b * T)} = ${num(D - u * T)} light-seconds away. Its light takes that many seconds, so you see it at ${T} + ${num(D - u * T)} = ${num(value)} s.` },
        wrong: [
          { value: T + D, why: `You used the distance at time 0. But by the time it turns, it's ${num(b * T)} light-seconds ${coming ? "closer" : "farther away"}.`, mistake: "one-part-only", work: [`${T} + ${D} = ${T + D}`] },
          { value: T, why: "That's when it turns. The light with this news still has to travel to you.", mistake: "at-once", work: [`It turns at ${T} s.`] },
          { value: D - u * T, why: `That's how long the light travels, but it only leaves at ${T} s.`, mistake: "one-part-only", work: [`${D} ${sign} ${num(b * T)} = ${num(D - u * T)}`] },
        ],
        typed: { unit: "s", hint: `Where is it at ${T} s? And how long does its light take from there?` },
        solution: [`In ${T} s it flies ${b} × ${T} = ${num(b * T)} light-seconds ${way} you.`, `So it's ${D} ${sign} ${num(b * T)} = ${num(D - u * T)} light-seconds away when it turns.`, `The light leaves at ${T} s and takes ${num(D - u * T)} s: ${T} + ${num(D - u * T)} = ${num(value)} s.`],
        sense: `The first news, from time 0, reached you at ${D} s. So ${T} s of flight ${T === 1 ? "takes" : "take"} you ${num(value - D)} s to watch.`,
        proof: () => solve((t) => seenAt(t, D, u) - (D - u * T), D - 1 + 1e-6, 200),
      };
    }
    const place = r.pick(["directly ahead, on its line", "directly behind it, on its line", "off to the side of its line"]), side = place.startsWith("off"), act = r.pick(["brakes hard", "speeds up suddenly", "stops dead"]);
    return {
      question: `${who} flies along a straight line and ${act}, without leaving the line. An observer is far away, ${place}. What does the observer find when this news arrives?`,
      right: side ? { text: "A flash of light, because its speed changes", value: "flash", why: "From the side you see it move across your view. When that motion suddenly changes, the arrow e gets a jerk, and that's light." } : { text: "Only a changed electric field along the line", value: "none", why: "From a place on the line, the direction to the charge never changes, so e doesn't turn. Light and the magnetic field both need it to turn, so you get neither." },
      wrong: side ? [
        { text: "No light, because it stays on its line", value: "none", why: "The line runs across this observer's view, so the change of speed is seen from the side too.", mistake: "same-for-everybody" },
        { text: "No light, because it doesn't turn aside", value: "none 2", why: "Every change of speed counts, whether it's faster or slower, as long as you see it from the side.", mistake: "one-part-only" },
      ] : [
        { text: "A flash of light, because its speed changes", value: "flash", why: "Its speed does change, and somebody off to the side gets the flash. But from a place on the line, you see no sideways motion at all.", mistake: "same-for-everybody" },
        { text: "A strong magnetic field, because it's a current", value: "field", why: "Its magnetic field runs in rings around the line. On the line itself, in the middle of the rings, it's zero.", mistake: "same-for-everybody" },
      ],
      solution: ["Draw the line from the charge to the observer, with the arrow e along it.", side ? "The charge moves across this line. So e turns, and when the speed changes, it starts turning at a different rate." : "The charge moves along this line. So e keeps its direction, whatever the speed does.", side ? "The second rate of change of e is the third part of the law, the light." : "That makes e′ and e″ zero. There's no light and no B, since c B = e × E and E points along e.", ...(side ? [] : ["The first two parts of the law are still there. They give an electric field along the line, and it changes with the new speed."])],
      sense: "It's like an antenna, which sends nothing along its own length and the most out to its sides.",
      proof: () => { const eye = place.includes("ahead") ? [1e3, 0] : place.includes("behind") ? [-1e3, 0] : [0, 1e3], angle = (T: number) => Math.atan2(eye[1], eye[0] - (T < 0 ? 0.5 * T : 0)), bend = (angle(0.1) - 2 * angle(0) + angle(-0.1)) / 0.01; return Math.abs(bend) > 1e-9 && eye[0] === 0 ? "flash" : "none"; },
    };
  }
  if (level === 2) {
    const deg = r.pick([0, 0, 0, 60]), part = deg ? u / 2 : u, rate = part / (1 - part), value = Math.abs(rate);
    if (Math.abs(1 / (1 - part) - value) < 0.05) return null;
    return {
      question: `${who} flies at ${b} of light speed${deg ? `, at an angle of ${coming ? 60 : 120}° to the line toward you` : `, straight ${way} you`}. How fast do you see its distance ${coming ? "shrink" : "grow"} at this moment, by your own clock? Count in light speeds.`,
      right: { value, why: `The film runs at 1/(1 ${sign} ${num(Math.abs(part))}) = ${num(1 / (1 - part))} times its true speed. In it the distance ${coming ? "shrinks" : "grows"} by ${num(Math.abs(part))} every second, so you see ${num(Math.abs(part))} × ${num(1 / (1 - part))} = ${num(value)}.` },
      wrong: [
        { value: Math.abs(part), why: `That's how fast it really ${coming ? "comes closer" : "goes away"}. But you're watching a film that runs too ${coming ? "fast" : "slowly"}.`, mistake: "only-late", work: ["What I see is just later, not faster or slower."] },
        { value: 1 / (1 - part), why: "That's how fast the film runs. Multiply it by how much the distance changes in each second of the film.", mistake: "one-part-only", work: [`1 / (1 ${sign} ${num(Math.abs(part))}) = ${num(1 / (1 - part))}`] },
        { value: Math.abs(part) / (1 + part), why: `The sign is flipped. For a charge that ${coming ? "comes closer" : "goes away"}, the film runs too ${coming ? "fast" : "slowly"}.`, mistake: "lost-sign", work: [`${num(Math.abs(part))} / (1 ${coming ? "+" : "−"} ${num(Math.abs(part))}) = ${num(Math.abs(part) / (1 + part))}`] },
        ...(deg ? [{ value: b / (1 - u), why: "You used the whole speed. But only the part along the line to you changes the distance.", mistake: "wrong-share", work: [`${b} / (1 ${sign} ${b}) = ${num(b / (1 - u))}`] }] : []),
      ],
      typed: { unit: "× light speed", hint: "First, how fast does the film run? Then, how much does the distance change in each second of the film?" },
      solution: [...(deg ? [`Only the part of the speed along the line to you matters: ${b} × 0.5 = ${num(Math.abs(part))}.`] : []), `During 1 second of the charge's flight, its distance changes by ${num(Math.abs(part))} light-seconds.`, `You get to see that second of film in 1 ${sign} ${num(Math.abs(part))} = ${num(1 - part)} s.`, `So by your clock the distance ${coming ? "shrinks" : "grows"} by ${num(Math.abs(part))} / ${num(1 - part)} = ${num(value)} ${value === 1 ? "light-second" : "light-seconds"} every second.`, ...(deg ? [] : [`In symbols, r′ = ${coming ? "−" : "+"}${lights(value)}.`])],
      sense: value > 1 ? "That's faster than light, and yet no rule is broken. You're seeing old news arrive in a rush, while the charge itself never goes faster than light." : coming ? "It's more than the true speed, because the news comes in too fast." : "It's less than the true speed. However fast something moves away, you never see it go faster than half of light speed.",
      // Another way: watch where it is seen now and a moment later.
      proof: () => { const far = 100, ang = deg ? (coming ? 60 : 120) : coming ? 0 : 180, dist = (T: number) => Math.hypot(far - b * T * cosine(ang), b * T * sine(ang)), seen = (t: number) => dist(solve((T) => T + dist(T) - t, -50, 50)); return Math.abs(slope(seen, far, 1e-3)); },
    };
  }
  const factor = (1 + u) / (1 - u);
  if (r.chance(0.6)) {
    const q = r.pick([1, 2, 3, 5]), d = r.pick([1, 2, 3, 5, 6, 10]), plain = r.chance(0.4), rest = (9 * q) / (d * d), value = plain ? factor : factor * rest, unit = plain ? "times" : "V/m";
    return {
      question: plain
        ? `${who} flies straight ${way} you at a steady ${b} of light speed. The news you feel now left it at the distance r. How many times stronger than q/(4πε₀ r²) is its electric field at your place?`
        : `${many} with ${NANO(q)} flies straight ${way} you at a steady ${b} of light speed. The news you feel now left it when it was ${d} m away. How strong is its electric field at your place? (At rest, a billionth of a coulomb makes 9 V/m at 1 m.)`,
      right: { value, why: `You see the distance ${coming ? "shrink" : "grow"} at ${lights(Math.abs(u) / (1 - u))}. So the second part of the law is ${coming ? "" : "−"}${num((2 * Math.abs(u)) / (1 - u))} times the first, and together they make ${num(factor)} times${plain ? " the plain field" : ` ${num(rest)} V/m, or ${num(value)} V/m`}.` },
      wrong: [
        { value: value / factor / (1 - u), why: "That's the factor for the voltage. The field also depends on how fast the distance you see is changing.", mistake: "one-part-only", work: [`1 / (1 ${sign} ${b}) = ${num(1 / (1 - u))}`, ...(plain ? [] : [`${num(1 / (1 - u))} × ${num(rest)} = ${num(rest / (1 - u))} V/m`])] },
        { value: value / factor / (1 - u) ** 2, why: "You used Coulomb's law from its present place. But that law doesn't hold for a moving charge. Along its line the field is weaker, by 1 − v²/c².", mistake: "plain-coulomb", work: [`It's now at ${num(1 - u)} of the old distance.`, `1 / ${num(1 - u)}² = ${num(1 / (1 - u) ** 2)}`, ...(plain ? [] : [`${num(1 / (1 - u) ** 2)} × ${num(rest)} = ${num(rest / (1 - u) ** 2)} V/m`])] },
        { value: value / factor, why: "That's only the first part of the law, Coulomb's law with the old distance.", mistake: "plain-coulomb", work: [plain ? "The first part: 1" : `9 × ${q} / ${d}² = ${num(rest)} V/m`] },
        { value: value / factor / factor, why: `The sign is flipped. For a charge that ${coming ? "comes closer" : "goes away"}, the correction makes the field ${coming ? "stronger" : "weaker"}.`, mistake: "lost-sign", work: [plain ? `The factor for a charge that ${coming ? "goes away" : "comes closer"}: ${num(1 / factor)}` : `${num(1 / factor)} × ${num(rest)} = ${num(value / factor / factor)} V/m`] },
      ],
      typed: { unit, hint: "Find r′, how fast you see the distance change. The second part of the law is then −2 r′/c times the first, and the third part is zero on the line." },
      solution: ["It stays on your line of sight, so e doesn't turn and the third part of the law is zero.", `The film runs at 1/(1 ${sign} ${b}) = ${num(1 / (1 - u))} times its true speed. In it the distance changes by ${b} c, so r′ = ${coming ? "−" : "+"}${lights(Math.abs(u) / (1 - u))}.`, `1/r² changes at the rate −2 r′/r³. Multiply that by r/c, and the second part is −2 r′/c = ${coming ? "" : "−"}${num((2 * Math.abs(u)) / (1 - u), 4)} times the first.`, `Together: 1 ${coming ? "+" : "−"} ${num((2 * Math.abs(u)) / (1 - u), 4)} = ${num(factor)} times the plain field.`, ...(plain ? [] : [`The plain field is 9 × ${q} / ${d}² = ${num(rest)} V/m, so the answer is ${num(value)} V/m.`])],
      sense: `You can check it from the present place. The charge is now at ${num(1 - u)} r, where Coulomb's law gives ${num(1 / (1 - u) ** 2)} times as much. Along the line of motion the field is ${num(1 - b * b)} of that, which is ${num(factor)}.`,
      // Another way: from the place where it is now. While the news ran 100 parts of the way, the charge has moved on.
      proof: () => { const place = (100 - u * 100) / 100, coulomb = 1 / place ** 2; return (coulomb * (1 - b * b) * value) / factor; },
    };
  }
  const b2 = r.pick([0, 0.1, 0.2, 0.25, 0.4, 0.5, 0.6, 0.8]);
  if (b2 >= b) return null;
  const u2 = coming ? b2 : -b2, factor2 = (1 + u2) / (1 - u2), E1 = r.pick([10, 12, 20, 30, 45, 60, 90, 120]), value = (E1 * factor2) / factor;
  return {
    question: `${many} flies straight ${way} you at ${b} of light speed, and right now its electric field at your place is ${E1} V/m. Then the news arrives that it suddenly ${b2 ? `slowed down to ${b2} of light speed` : "stopped"}. How strong is the electric field right after that?`,
    right: { value, why: `The distance in the news is the same before and after, and only the speed has changed. The field is (1 + u/c)/(1 − u/c) times the plain one, and this factor goes from ${num(factor)} to ${num(factor2)}. So ${E1} × ${num(factor2)} / ${num(factor)} = ${num(value)} V/m.` },
    wrong: [
      { value: E1, why: "It's true that the distance in the news is still the same. But the second part of the law follows the speed, and that changed all at once.", mistake: "one-part-only", work: ["Same distance, same field."] },
      { value: (E1 * (1 - u)) / (1 - u2), why: "That's how the voltage changes. The field also depends on how fast you see the distance change.", mistake: "one-part-only", work: [`${E1} × ${num(1 - u)} / ${num(1 - u2)} = ${num((E1 * (1 - u)) / (1 - u2))} V/m`] },
      { value: (E1 * factor) / factor2, why: `The fraction is upside down. The motion made the field ${coming ? "stronger" : "weaker"} than at rest, so with less motion it has to come ${coming ? "down" : "up"}.`, mistake: "upside-down", work: [`${E1} × ${num(factor)} / ${num(factor2)} = ${num((E1 * factor) / factor2)} V/m`] },
    ],
    typed: { unit: "V/m", hint: "On the line, the field is (1 + u/c)/(1 − u/c) times the plain one. Work out this factor before and after." },
    solution: ["On the line of motion the third part of the law is zero, and the first two together give (1 + u/c)/(1 − u/c) times q/(4πε₀ r²).", `Before, with u/c = ${num(u)}: ${num(1 + u)} / ${num(1 - u)} = ${num(factor)}.`, `After, with u/c = ${num(u2)}: ${num(1 + u2)} / ${num(1 - u2)} = ${num(factor2)}.`, `The old distance r is the same in both, so the field changes to ${E1} × ${num(factor2)} / ${num(factor)} = ${num(value)} V/m.`],
    sense: `The field jumps, and still there's no flash here on the line. The jump gets weaker with distance as 1/r², not as 1/r, so it isn't light.`,
    // Another way: the slope of the seen distance before and after, put into the law with the parts.
    proof: () => { const law = (v: number) => { const seen = (t: number) => seenAt(t, 10, v); return 1 / seen(10) ** 2 + seen(10) * slope((t) => 1 / seen(t) ** 2, 10, 1e-4); }; return (E1 * law(u2)) / law(u); },
  };
}

/** Steady motion: the voltage from the place where the charge is now. */
function present(r: Random, level: Level): Made | null {
  const b = r.pick([0.28, 0.5, 0.6, 0.6, 0.8, 0.8, 0.9, 0.96]), left = 1 - b * b, root = Math.sqrt(left), q = r.pick([1, 2, 3, 4, 5, 6, 8]), thing = r.pick(["A charged ball", "A bunch of protons", "A charged speck of dust", "A charged bead"]);
  if (level === 1) {
    const s = r.pick([0.5, 1, 1.5, 2, 3, 4, 5, 6]), side = r.chance(0.65), rest = volts(q, s), value = side ? rest / root : rest;
    return {
      question: `${thing} with ${NANO(q)} flies along a straight line at a steady ${b} of light speed. Right now it's ${side ? `exactly beside you, ${s} m away` : `on a line that runs through your place, ${s} m from you and coming straight at you`}. What voltage do you measure? (At rest, a billionth of a coulomb makes 9 V at 1 m.)`,
      right: { value, why: side ? `Beside the line D = √(1 − ${b}²) × ${s} = ${num(root * s)} m, so the voltage is 9 × ${q} / ${num(root * s)} = ${num(value)} V.` : `Straight ahead s = 0, and D is just the present distance, ${s} m. So you get 9 × ${q} / ${s} = ${num(value)} V, as if it were at rest there.` },
      wrong: side ? [
        { value: rest, why: "That's the voltage of a charge at rest there. Beside a moving one it's higher, by 1/√(1 − v²/c²).", mistake: "plain-coulomb", work: [`9 × ${q} / ${s} = ${num(rest)} V`] },
        { value: rest / left, why: "The square root is missing. You need √(1 − v²/c²) on the bottom, not 1 − v²/c².", mistake: "one-part-only", work: [`${num(rest)} / ${num(left)} = ${num(rest / left)} V`] },
        { value: rest * root, why: "You multiplied by the square root. But it's on the bottom, so the voltage gets higher.", mistake: "upside-down", work: [`${num(rest)} × ${num(root)} = ${num(rest * root)} V`] },
        { value: rest / (1 - b), why: "That factor goes with the old distance and a charge coming straight at you. This one is beside you, and what you know is its present place.", mistake: "wrong-share", work: [`${num(rest)} / ${num(1 - b)} = ${num(rest / (1 - b))} V`] },
      ] : [
        { value: rest / root, why: "The square root goes with the distance off to the side, and straight ahead there isn't any.", mistake: "wrong-share", work: [`${num(rest)} / ${num(root)} = ${num(rest / root)} V`] },
        { value: rest / (1 - b), why: `That factor goes with the old distance, the one it had when the news left. But ${s} m is where it is now.`, mistake: "one-part-only", work: [`${num(rest)} / ${num(1 - b)} = ${num(rest / (1 - b))} V`] },
        { value: rest * root, why: "The landscape is squeezed along the motion, but straight ahead the voltage at a given distance doesn't change. Put s = 0 into the rule and see what's left.", mistake: "wrong-share", work: [`${num(rest)} × ${num(root)} = ${num(rest * root)} V`] },
      ],
      typed: { unit: "V", hint: "Use D = √(x² + (1 − v²/c²) s²), with x straight ahead and s off to the side. Which of the two is zero?" },
      solution: [`For steady motion the voltage is q/(4πε₀ D), with D = √(x² + (1 − v²/c²) s²) measured from the present place.`, side ? `Beside you means x = 0 and s = ${s} m. 1 − ${b}² = ${num(left, 4)}, and its square root is ${num(root)}.` : `Straight ahead means x = ${s} m and s = 0. So D is ${s} m, whatever the speed is.`, side ? `D = ${num(root)} × ${s} = ${num(root * s)} m, and 9 × ${q} / ${num(root * s)} = ${num(value)} V.` : `9 × ${q} / ${s} = ${num(value)} V.`],
      sense: side ? `That's higher than the ${num(rest)} V of a charge at rest in the same place. The landscape is squeezed along the motion, and it's higher out to the sides.` : "Here the delay and the longer gathering cancel exactly, which only happens in steady motion.",
      proof: () => old(q, b, side ? 0 : s, side ? s : 0),
    };
  }
  if (level === 2) {
    const x = r.pick([-6, -4, -3, -2, -1, 1, 2, 3, 4, 6]), s = r.pick([1, 2, 3, 4, 5, 6, 8]), D = Math.sqrt(x * x + left * s * s), value = volts(q, D), plainD = Math.hypot(x, s);
    return {
      question: `${thing} with ${NANO(q)} flies along a straight line at a steady ${b} of light speed. Right now you're ${Math.abs(x)} m ${x > 0 ? "ahead of" : "behind"} it and ${s} m off to the side. What voltage do you measure? (At rest, a billionth of a coulomb makes 9 V at 1 m.)`,
      right: { value, why: `D = √(${Math.abs(x)}² + ${num(left, 4)} × ${s}²) = ${num(D)} m, and 9 × ${q} / ${num(D)} = ${num(value)} V.` },
      wrong: [
        { value: volts(q, plainD), why: "That's the voltage of a charge at rest there. When the charge is moving, the distance off to the side counts for less.", mistake: "plain-coulomb", work: [`√(${Math.abs(x)}² + ${s}²) = ${num(plainD)} m`, `9 × ${q} / ${num(plainD)} = ${num(volts(q, plainD))} V`] },
        { value: volts(q, Math.sqrt(left * x * x + s * s)), why: "You shortened the wrong side. The factor goes with the distance off to the side, not the one along the motion.", mistake: "wrong-share", work: [`√(${num(left, 4)} × ${Math.abs(x)}² + ${s}²) = ${num(Math.sqrt(left * x * x + s * s))} m`, `9 × ${q} / ${num(Math.sqrt(left * x * x + s * s))} = ${num(volts(q, Math.sqrt(left * x * x + s * s)))} V`] },
        { value: volts(q, D * D), why: "The square root is missing. x² + (1 − v²/c²) s² is the square of the distance D.", mistake: "one-part-only", work: [`${num(x * x)} + ${num(left * s * s)} = ${num(D * D)}`, `9 × ${q} / ${num(D * D)} = ${num(volts(q, D * D))} V`] },
        { value: volts(q, Math.sqrt(x * x + root * s * s)), why: "You took one square root too many. Under the big root, it's just 1 − v²/c².", mistake: "one-part-only", work: [`√(${num(x * x)} + ${num(root)} × ${s * s}) = ${num(Math.sqrt(x * x + root * s * s))} m`, `9 × ${q} / ${num(Math.sqrt(x * x + root * s * s))} = ${num(volts(q, Math.sqrt(x * x + root * s * s)))} V`] },
      ],
      typed: { unit: "V", hint: "Use D = √(x² + (1 − v²/c²) s²), measured from where the charge is now." },
      solution: [`The motion is steady, so work from the present place: x = ${num(Math.abs(x))} m along the line and s = ${s} m to the side.`, `1 − v²/c² = 1 − ${b}² = ${num(left, 4)}.`, `D² = ${num(x * x)} + ${num(left, 4)} × ${s * s} = ${num(D * D, 4)}, so D = ${num(D)} m.`, `The voltage is 9 × ${q} / ${num(D)} = ${num(value)} V.`],
      sense: `That's ${num(100 * (value / volts(q, plainD) - 1), 2)}% higher than for a charge at rest there. It makes no difference whether you're ahead of it or behind it, even though the news left at quite different moments.`,
      proof: () => old(q, b, x, s),
    };
  }
  const kind = r.int(0, 2), s = r.pick([1.5, 2, 3, 4, 6, 8, 9, 12]);
  if (kind === 0) {
    const x = r.pick([0, 0, 0, 1, 2, 3, 4]), far = (b * x + Math.sqrt(x * x + left * s * s)) / left, time = r.chance(0.5), value = time ? far / C : b * far, plainD = Math.hypot(x, s);
    return {
      question: `${thing} flies along a straight line at a steady ${b} of light speed. Right now ${x ? `you're ${x} m ahead of it and ${s} m off to the side` : `it's exactly beside you, ${s} m away`}. ${time ? `How old is the news you're getting from it now, in ${NS}? Light travels 0.3 m in a billionth of a second.` : "How many meters farther back was it when the news reaching you now left it?"}`,
      right: { value, why: `From the old place you were ${x ? `${x} + ` : ""}${b} r ahead and ${s} m to the side. So r² = (${x ? `${x} + ` : ""}${b} r)² + ${s}², which gives r = ${num(far)} m. ${time ? `Light takes ${num(far)} / 0.3 = ${num(value)} ${NS} for that.` : `In that time it flew ${b} × ${num(far)} = ${num(value)} m.`}` },
      wrong: [
        { value: time ? plainD / C : b * plainD, why: `You used the present distance, ${num(plainD, 4)} m. But the charge has moved on since then. The news comes from the old place, and that was farther away.`, mistake: "one-part-only", work: [time ? `${num(plainD, 4)} / 0.3 = ${num(plainD / C)}` : `${b} × ${num(plainD, 4)} = ${num(b * plainD)} m`] },
        { value: time ? (b * far) / C : far, why: time ? "That's the time light would take to cover the distance the charge flew. But the news had to come from the old place to you." : `${num(far)} m is how far the old place is from you. The charge itself only flew ${b} of that.`, mistake: "one-part-only", work: [time ? `${num(b * far)} / 0.3 = ${num((b * far) / C)}` : `r = ${num(far)} m`] },
        { value: time ? far * C : far / b, why: time ? "You multiplied by the speed, but time is distance divided by speed." : "You divided by the fraction of light speed. But the charge is slower than light, so it doesn't get as far in the same time.", mistake: "upside-down", work: [time ? `${num(far)} × 0.3 = ${num(far * C)}` : `${num(far)} / ${b} = ${num(far / b)} m`] },
      ],
      typed: { unit: time ? NS : "m", hint: "Call the old distance r. While the news travels r, the charge flies v/c times r. Draw the triangle and use Pythagoras." },
      solution: [`Call the old distance r. While light travels r, the charge flies ${b} r.`, `So from the old place you're ${x ? `${x} + ` : ""}${b} r ahead and ${s} m to the side.`, `Pythagoras: r² = (${x ? `${x} + ` : ""}${b} r)² + ${s}².${x ? "" : ` So ${num(left, 4)} × r² = ${num(s * s)}.`}`, `This gives r = ${num(far)} m. Check it: ${num(far, 5)}² = ${num(far * far, 4)}, and ${num(x + b * far, 5)}² + ${s}² = ${num((x + b * far) ** 2 + s * s, 4)}.`, time ? `The news is ${num(far)} / 0.3 = ${num(value)} ${NS} old.` : `Since then the charge has flown ${b} × ${num(far)} = ${num(value)} m.`],
      sense: `The old place is ${num(far)} m from you, farther than the present ${num(plainD, 4)} m. The closer the charge gets to light speed, the farther back you're looking.`,
      proof: () => { let back = 0; const fine = far / 200000; while (Math.hypot(x + back, s) > back / b) back += b * fine; return time ? back / b / C : back; },
    };
  }
  if (kind === 1) {
    const k = r.pick([1.25, 1.5, 5 / 3, 2, 2.5, 3, 4]), rest = volts(q, s), value = Math.sqrt(1 - 1 / (k * k));
    if (Math.abs(rest * k - round(rest * k, 4)) > 1e-9) return null;
    return {
      question: `A ball with ${NANO(q)} flies past you at a steady speed. Just as it's exactly beside you, ${s} m away, you measure ${num(rest * k, 4)} V. How fast is it, as a fraction of light speed? (At rest, a billionth of a coulomb makes 9 V at 1 m.)`,
      right: { value, why: `At rest it would be ${num(rest)} V, so the factor is ${num(k)}. That makes √(1 − v²/c²) = 1/${num(k)}, and v/c = √(1 − 1/${num(k)}²) = ${num(value)}.` },
      wrong: [
        { value: 1 - 1 / k, why: "You used the factor 1/(1 − u/c). That goes with the old distance and a charge coming straight at you. Beside you, it's the one with the square root.", mistake: "wrong-share", work: [`1 − 1/${num(k)} = ${num(1 - 1 / k)}`] },
        { value: 1 - 1 / (k * k), why: "That's v²/c², so you still have to take the square root.", mistake: "one-part-only", work: [`1 − 1/${num(k)}² = ${num(1 - 1 / (k * k))}`] },
        { value: 1 / k, why: "That's √(1 − v²/c²), not the speed. You still have to solve it for v/c.", mistake: "one-part-only", work: [`${num(rest)} / ${num(rest * k, 4)} = ${num(1 / k)}`] },
      ],
      typed: { unit: "× light speed", hint: "How many times the voltage at rest is it? That's 1/√(1 − v²/c²)." },
      solution: [`At rest at ${s} m it would make 9 × ${q} / ${s} = ${num(rest)} V.`, `You measure ${num(rest * k, 4)} / ${num(rest)} = ${num(k)} times as much. Beside the line, this factor is 1/√(1 − v²/c²).`, `So 1 − v²/c² = 1/${num(k)}² = ${num(1 / (k * k))}, and v²/c² = ${num(1 - 1 / (k * k))}.`, `The square root of that is ${num(value)}, so that's the fraction of light speed.`],
      sense: `For comparison, at 0.8 of light speed the voltage beside the charge is 1.67 times what it would be at rest.`,
      proof: () => solve((v) => old(q, v, 0, s) - rest * k, 0, 0.9999),
    };
  }
  const a = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), ahead = r.chance(0.5), value = ahead ? a / root : a * root;
  return {
    question: ahead
      ? `${thing} flies at a steady ${b} of light speed. ${a} m straight ahead of its present place you measure a certain voltage. How far off to the side, level with the charge, do you find the same voltage, in meters?`
      : `${thing} flies at a steady ${b} of light speed. ${a} m off to the side, level with its present place, you measure a certain voltage. How far straight ahead do you find the same voltage, in meters?`,
    right: { value, why: `The voltage is the same where D is the same. Straight ahead D is x, and to the side it's √(1 − ${b}²) s = ${num(root)} s. So ${ahead ? `s = ${a} / ${num(root)}` : `x = ${num(root)} × ${a}`} = ${num(value)} m.` },
    wrong: [
      { value: a, why: "That's true around a charge at rest. When it moves, the surfaces of equal voltage are flattened along the motion.", mistake: "plain-coulomb", work: [`Same distance: ${a} m`] },
      { value: ahead ? a * root : a / root, why: "The factor went the wrong way. The landscape is squeezed along the motion, so you find the same voltage closer in ahead and farther out at the sides.", mistake: "upside-down", work: [ahead ? `${a} × ${num(root)} = ${num(a * root)}` : `${a} / ${num(root)} = ${num(a / root)}`] },
      { value: ahead ? a / left : a * left, why: "The square root is missing. Lengths are squeezed by √(1 − v²/c²).", mistake: "one-part-only", work: [ahead ? `${a} / ${num(left)} = ${num(a / left)}` : `${a} × ${num(left)} = ${num(a * left)}`] },
    ],
    typed: { unit: "m", hint: "The voltage depends only on D = √(x² + (1 − v²/c²) s²), so make D the same for both places." },
    solution: ["Two places have the same voltage when they have the same D.", `Straight ahead, D = x. Level with the charge, D = √(1 − ${b}²) × s = ${num(root)} s.`, ahead ? `So ${num(root)} s = ${a}, and s = ${a} / ${num(root)} = ${num(value)} m.` : `So x = ${num(root)} × ${a} = ${num(value)} m.`],
    sense: "The surfaces of equal voltage are spheres that have been flattened along the motion. At low speeds you wouldn't notice.",
    proof: () => (ahead ? solve((w) => old(1, b, 0, w) - old(1, b, a, 0), 0.01, 1000) : solve((w) => old(1, b, w, 0) - old(1, b, 0, a), 0.01, 1000)),
  };
}
/** The same voltage from old news: goes back along the path until light from there arrives now, then uses r (1 − u/c). */
function old(q: number, b: number, x: number, s: number): number {
  const far = solve((d) => d - Math.hypot(x + b * d, s), 0, (2 * (Math.abs(x) + s)) / (1 - b)), u = (b * (x + b * far)) / far;
  return volts(q, far) / (1 - u);
}

const STEADY = ["flies straight ahead at a constant 0.9 of light speed", "drifts slowly along a straight line at a constant speed", "flies straight through empty space at a steady 1,000 km/s"] as const;
const SHAKEN = ["goes around a ring, always equally fast", "swings back and forth on a spring", "slams to a stop in a block of metal", "speeds up along a straight line", "gets bent to the side by a magnet, without changing its speed", "runs to the end of a rod and back, again and again"] as const;
/** The path of each of these, in any units: how it sits at the time t. */
const PATHS: Record<string, (t: number) => [number, number]> = {
  [STEADY[0]]: (t) => [0.9 * t, 0], [STEADY[1]]: (t) => [0.01 * t, 0], [STEADY[2]]: (t) => [0.1 * t, 0.2 * t],
  [SHAKEN[0]]: (t) => [Math.cos(t), Math.sin(t)], [SHAKEN[1]]: (t) => [Math.sin(t), 0], [SHAKEN[2]]: (t) => [t - 0.2 * t * t, 0], [SHAKEN[3]]: (t) => [0.1 * t * t, 0], [SHAKEN[4]]: (t) => [Math.sin(0.5 * t), Math.cos(0.5 * t)], [SHAKEN[5]]: (t) => [Math.sin(2 * t), 0],
};
const shakes = (what: string) => { const at = PATHS[what]; return [0.7, 1.1].some((t) => [0, 1].some((i) => Math.abs(at(t + 0.1)[i] - 2 * at(t)[i] + at(t - 0.1)[i]) > 1e-6)); };

/** Steady motion carries its field along. Every change sends out a flash. */
function flash(r: Random, level: Level): Made | null {
  if (level === 1) {
    const thing = r.pick(["An electron", "A proton", "An ion", "A charged particle"]);
    if (r.chance(0.6)) {
      const dark = r.chance(0.5), bends = (w: string) => w.includes("always equally fast") && w.includes("ring") || w.includes("magnet");
      if (dark) {
        const right = r.pick(STEADY), [w1, w2] = r.some(SHAKEN, 2), miss = (w: string) => ({ text: `It ${w}`, value: w, why: bends(w) ? "Its speed stays the same, but its direction keeps changing. That's a change of motion too, and it makes light." : "It stays on its line, but its speed changes. That's a change of motion too, and it makes light.", mistake: "one-part-only" });
        return {
          question: `${thing} can move in different ways. In which of these cases does it send out no light: it ${right}, it ${r.chance(0.5) ? `${w1}, or it ${w2}` : `${w2}, or it ${w1}`}?`,
          right: { text: `It ${right}`, value: right, why: "Neither its speed nor its direction changes. To someone riding along it's at rest, and a charge at rest doesn't shine." },
          wrong: [miss(w1), miss(w2)],
          solution: ["Don't ask how fast it goes. Ask whether its motion changes.", `If it ${right}, both its speed and its direction stay the same. So there's no acceleration and no light.`, "In the other two cases the speed or the direction changes, so light goes out."],
          sense: "A fast charge can be perfectly dark, while a slow one that's being shaken sends out radio waves.",
          proof: () => [right, w1, w2].find((w) => !shakes(w))!,
        };
      }
      const right = r.pick(SHAKEN), [w1, w2] = r.some(STEADY, 2), miss = (w: string) => ({ text: `It ${w}`, value: w, why: "It moves, but nothing about its motion changes. To someone riding along it's at rest, so it doesn't shine for anyone.", mistake: "motion-makes-light" });
      return {
        question: `${thing} can move in different ways. In which of these cases does it send out light: it ${w1}, it ${w2}, or it ${right}?`,
        right: { text: `It ${right}`, value: right, why: bends(right) ? "Its speed stays the same, but its direction changes at every moment. That's acceleration, and it makes light." : "Its speed changes. That's acceleration, and it makes light." },
        wrong: [miss(w1), miss(w2)],
        solution: ["Light comes from a change of motion, not from motion itself.", "In two of the three cases it keeps going straight at the same speed. Its field travels along with it, and nothing breaks away.", `If it ${right}, ${bends(right) ? "its direction changes" : "its speed changes"}. So that's when it shines.`],
        sense: "Its speed doesn't decide whether it shines. It only affects how brightly, once the charge is accelerating.",
        proof: () => [right, w1, w2].find(shakes)!,
      };
    }
    const b = r.pick(SPEEDS), d = r.pick([2, 3, 5, 6, 10, 12, 20]), value = b * d, straight = r.pick(["straight across your view", "along a straight line", "straight past you"]);
    return {
      question: `${thing} flies ${straight} at a steady ${b} of light speed. The news you're getting now left it when it was ${d} m away. How far ahead of that old place does its electric field at your place point from, in meters?`,
      right: { value, why: `While the news traveled ${d} m to you, it flew on by ${b} × ${d} = ${num(value)} m. In steady motion, the field points from where it is now.` },
      wrong: [
        { value: 0, why: "That's where you see it, because its light comes from there. But the field also has the speed in it, so it points from where the charge has gotten to.", mistake: "from-where-seen", work: ["Old news, old place."] },
        { value: d, why: `That's how far the light has traveled. The charge is slower, only ${b} of light speed.`, mistake: "one-part-only", work: [`${d} m`] },
        { value: d / b, why: "You divided by the fraction of light speed. But the charge is slower than light, so it doesn't get as far.", mistake: "upside-down", work: [`${d} / ${b} = ${num(d / b)} m`] },
      ],
      typed: { unit: "m", hint: "How far does the charge fly while its news is traveling to you?" },
      solution: [`The news takes as long as light takes to travel ${d} m.`, `In that time the charge flies ${b} times as far: ${b} × ${d} = ${num(value)} m.`, "In steady motion the field points from the present place, because the second part of the law makes up for the delay."],
      sense: "You see it at the old place and feel it from the new one. For a charge in steady motion those two don't agree, and that's all right.",
      proof: () => { let light = 0, charge = 0; while (light < d - 1e-9) { light += 0.001; charge += 0.001 * b; } return charge; },
    };
  }
  if (level === 2) {
    const R = r.pick([3, 6, 9, 12, 15, 30]), b = r.pick([0.1, 0.2, 0.4, 0.5, 0.6, 0.8]), full = R / C, t = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]) * full, gone = b * C * t, act = r.int(0, 2), who = r.pick(["A charge", "A proton", "A charged ball"]);
    const what = ["stops at once", "bounces straight back at the same speed", "flies straight up along the wall at the same speed"][act], T = solve((q) => q + Math.hypot(R, b * C * q) / C - t, -1e5, 0), back = -b * C * T;
    const say = (n: number) => `${num(n)} m beyond the wall`, now = ["At the wall, where it is now", `${num(gone)} m in front of the wall, where it is now`, `${num(gone)} m up the wall, where it is now`][act];
    if (gone < 0.1) return null;
    return {
      question: `${who} has been flying steadily at ${b} of light speed. At time 0 it hits a wall and ${what}. You're standing ${R} m from that place, off to the side. Where does its electric field at your place point from at time ${ns(t)}? Light travels 0.3 m in a billionth of a second.`,
      right: { text: say(gone), value: `beyond ${num(gone)}`, why: `The news from the wall takes ${R} / 0.3 = ${num(full)} ${NS} to reach you. Until then, all your news says it's flying on steadily, and by now that would put it ${b} × 0.3 × ${num(t)} = ${num(gone)} m beyond the wall.` },
      wrong: [
        { text: now, value: "now", why: `You can't know that yet. The news from the wall is still on its way until time ${num(full)}.`, mistake: "at-once" },
        { text: `${num(back)} m in front of the wall, where it was when your news left`, value: "old", why: "That's where the light you see it by comes from. But the field has the speed in it too, so it points from where steady flight would have taken it.", mistake: "from-where-seen", work: ["Old news, old place."] },
        { text: say(C * t), value: `beyond ${num(C * t)}`, why: `That's how far light travels in this time. The charge would only have gone ${b} times as far.`, mistake: "one-part-only", work: [`0.3 × ${num(t)} = ${num(C * t)} m`] },
      ],
      solution: [`First ask what you know. The news from the wall takes ${R} / 0.3 = ${num(full)} ${NS}. It's only time ${num(t)}, so you haven't heard about it.`, "All your news is about steady flight, and then the field points from where the charge would be now.", `Without the wall, it would have flown ${b} × 0.3 × ${num(t)} = ${num(gone)} m farther.`, `So the field points from a place ${num(gone)} m beyond the wall, even though nothing is there.`],
      sense: `At time ${num(full)} the flash from the impact passes you. After that, the field points from where the new news puts the charge.`,
      // Another way: find the moment when your news set out, take place and speed from it, and let the charge run on.
      proof: () => `beyond ${num(round(b * C * T + b * C * (t - T), 6))}`,
    };
  }
  if (r.chance(0.5)) {
    const b = r.pick([0.01, 0.02, 0.05, 0.1]), tau = r.pick([0.1, 0.2, 0.5, 1, 2]), R = r.pick([3, 6, 9, 15, 30, 60, 90, 150, 300]), value = (b * R) / (C * tau), who = r.pick(["An electron", "A bunch of electrons", "A proton"]);
    if (value < 1.5 || value > 5000) return null;
    return {
      question: `${who} flies at ${b} of light speed and is brought to a stop at a steady rate within ${ns(tau)}. You're ${R} m away, at a right angle to its path. How many times stronger is the field of the flash than its ordinary field, q/(4πε₀ r²)? Use the rule for light, q × (sideways acceleration)/(4πε₀ c² r), and c = 0.3 m in a billionth of a second.`,
      right: { value, why: `Divide the two fields, and you get acceleration × r / c². The acceleration is ${b} c / ${tau}, so the ratio is ${b} × ${R} / (0.3 × ${tau}) = ${num(value)}.` },
      wrong: [
        { value: R / (C * tau), why: `The speed is missing. The acceleration is the change in speed, ${b} c, divided by the time.`, mistake: "one-part-only", work: [`${R} / (0.3 × ${tau}) = ${num(R / (C * tau))}`] },
        { value: (b * R * tau) / C, why: "You multiplied by the braking time. But a quicker stop means a larger acceleration and a stronger flash.", mistake: "upside-down", work: [`${b} × ${R} × ${tau} / 0.3 = ${num((b * R * tau) / C)}`] },
        { value: b / (C * tau), why: "The distance doesn't cancel. The flash falls as 1/r and the ordinary field as 1/r², so their ratio grows with r.", mistake: "wrong-power", work: [`${b} / (0.3 × ${tau}) = ${num(b / (C * tau))}`] },
      ],
      typed: { unit: "times", hint: "Divide one field by the other. q and 4πε₀ cancel, and you're left with the acceleration times r, divided by c²." },
      solution: ["From the side, you see all of the acceleration going across your view, so all of it counts.", "Ratio = [q a/(4πε₀ c² r)] / [q/(4πε₀ r²)] = a r/c².", `The charge loses its speed of ${b} c within ${ns(tau)}, so a = ${b} c / ${tau}, and a r/c² = ${b} × r / (c × ${tau}).`, `${b} × ${R} / (0.3 × ${tau}) = ${num(value)}.`],
      sense: `The flash is a shell only 0.3 × ${tau} = ${num(C * tau)} m thick. It rushes past in ${ns(tau)}, but while it does, it's ${value > 20 ? "by far " : ""}the strongest field here.`,
      // Another way: the field lines. Outside the shell they point from where the charge would be, inside from where it stopped, and in the shell they must join up.
      proof: () => { const flown = b * C * (R / C), thick = C * tau; return flown / thick; },
    };
  }
  const run = r.pick([5, 10, 20, 30, 40, 50]), b = r.pick([0.4, 0.5, 0.6, 0.8, 0.9]), deg = r.pick([30, 45, 60, 90, 120, 135, 150]), u = b * cosine(deg), value = run * (1 - u);
  return {
    question: `A charge is sitting still. Suddenly it shoots off at ${b} of light speed, and after ${run} ${NS} it stops just as suddenly. You're far away, and its path makes an angle of ${deg}° with the line toward you. How long after the first flash does the second one reach you, in ${NS}?`,
    right: { value, why: deg === 90 ? `It flies across your view, so its distance from you hardly changes. The flashes arrive ${run} ${NS} apart, just as they left.` : `In ${run} ${NS} it gets ${u > 0 ? "closer" : "farther away"} by ${num(Math.abs(u))} × ${run} = ${num(Math.abs(u) * run, 4)}, in light time. So the second flash comes ${run} ${u > 0 ? "−" : "+"} ${num(Math.abs(u) * run, 4)} = ${num(value)} after the first.` },
    wrong: [
      { value: run, why: "That's the time between start and stop. But the second flash leaves from a different place, so it has a different distance to go.", mistake: "only-late", work: ["Both flashes are late by the same amount."] },
      { value: run * (1 - b), why: `You used the whole speed. But only the part along the line to you changes how far the light has to go, and that's ${num(u)} of light speed.`, mistake: "wrong-share", work: [`${run} × (1 − ${b}) = ${num(run * (1 - b))}`] },
      { value: run * (1 + u), why: `The sign is flipped. At an angle of ${deg}°, it ${u > 0 ? "comes closer" : "goes away"}.`, mistake: "lost-sign", work: [`${run} × (1 ${u > 0 ? "+" : "−"} ${num(Math.abs(u))}) = ${num(run * (1 + u))}`] },
      { value: run / (1 - u), why: "You divided. But the film of its flight takes 1 − u/c times as long as the flight itself, so you have to multiply.", mistake: "upside-down", work: [`${run} / ${num(1 - u)} = ${num(run / (1 - u))}`] },
    ],
    typed: { unit: NS, hint: "Both changes of motion send out a flash. How much less or more distance does the second one have to cover?" },
    solution: ["The start is a change of motion, so it sends out a flash, and so does the stop. In between, the charge flies steadily and is dark.", `The part of its speed that points toward you is ${b} × cos ${deg}° = ${num(u)}.`, deg === 90 ? "That's zero, so both flashes have the same distance to go." : `So when it stops it's ${u > 0 ? "closer" : "farther away"} by ${num(Math.abs(u))} × ${run} = ${num(Math.abs(u) * run)}, counted in billionths of a second of light time.`, `The second flash comes ${run} × (1 ${u < 0 ? "+" : "−"} ${num(Math.abs(u))}) = ${num(value)} ${NS} after the first.`],
    sense: u > 0.3 ? "The two flashes are squeezed together. That's why light from very fast charges comes in such short, sharp bursts." : "Someone straight ahead of the charge would see them squeezed together the most, and someone straight behind would see them stretched apart the most.",
    proof: () => { const far = 1e6, at = (T: number) => [b * C * T * cosine(deg), b * C * T * sine(deg)], arrives = (T: number) => { const [x, y] = at(T); return T + Math.hypot(far - x, y) / C; }; return arrives(run) - arrives(0); },
  };
}

const ideas: Idea[] = [
  {
    id: "old-news", name: "How old is the news?",
    spot: "Something changes in one place, and you want to know when it's noticed in another, or which moments are mixed in one reading.",
    teach: [
      "You see lightning, and you count until the thunder comes. If you get to 6 seconds, it struck 2 km away, because sound takes about 3 seconds for each kilometer. So the thunder tells you about something that's already over. The storm may have moved on since then, and you wouldn't hear it.",
      "It's the same with light and with fields, only about a million times faster: 0.3 m in a billionth of a second, or 300,000 km in a second. What you feel now left its source a time r/c ago. That's 1.3 seconds for the Moon, 8 minutes for the Sun, and three billionths of a second across a table.",
      "If several things act on you, each one has its own delay. When two friends clap at the same moment, one near you and one far away, you hear two claps. Your meter adds up old news of different ages in the same way. So for each source separately, work out when its news arrives, and only then add.",
    ],
    see: {
      demo: { plot: "kick" },
      guess: "A charge gets a kick at about 2 billionths of a second, and you're 3 m away. Now move to 6 m. How much later does the field respond, and how much weaker is it?",
      saw: "At 3 m the news takes 10 billionths of a second and the field reaches 0.33. At 6 m it takes 20, and the field only reaches 0.17. So twice as far means twice the delay and half the strength. Before the news arrives the curve is perfectly flat, as if nothing had happened.",
    },
    plan: [
      "For each source, write down when it changes and how far away it is.",
      "Travel time = distance / c. In billionths of a second, that's meters divided by 0.3.",
      "Arrival = time of the change + travel time. Until then you feel the old state.",
      "If there are several sources, do this for each one separately and add at the end.",
    ],
    say: {
      ask: "A friend looks at the stars and says, \"That's what the sky looks like tonight.\" What's not quite right about that?",
      points: ["Light takes time to get here", "The stars are at very different distances", "So your friend sees each star at a different moment in the past", "Some may have changed since then, and nobody here could know"],
      model: "What your friend sees is the light that arrives tonight, and it left at very different times. From a nearby star it's a few years old, and from a distant one thousands of years. So the picture is put together from many different moments. If one of those stars has changed since then, nobody on Earth can know it yet.",
    },
    step: "Yesterday's news",
    before: { lesson: "waves-in-space", what: "a wave that moves along at speed c and keeps a record of its source" },
    make: oldNews,
  },
  {
    id: "delay-in-potentials", name: "The delay goes into φ and A", concept: true,
    spot: "You want to know where the delay belongs, why the delayed potential has this form, or what the formulas say when nothing changes.",
    teach: [
      "Imagine a big country where it's equally warm everywhere and gets one degree warmer every hour. You're in the capital, and messengers bring you reports on foot. The village one hour away reports 19 degrees and the one two hours away 18, while your own thermometer says 20. On your map it gets colder with distance. But that slope isn't in the country. The delay made it.",
      "The voltage around a changing charge is a map like that: φ = q/(4πε₀ r), with q taken at the time t − r/c. When you take one step outward, two things change. You're farther away, so 1/r is smaller, and your news is older. Both make a slope, and the slopes of φ and A are fields.",
      "So the order matters. First the delay goes into φ and A, and then you take the slopes. If you start with Coulomb's field and just make it late, you lose the second kind of slope, and all light goes with it.",
      "Why does it have exactly this form? Very close to the charge there's practically no delay, so the old law has to hold there, and that fixes the shape. And if nothing ever changes, old news is the same as fresh news, and you get the old laws back.",
    ],
    see: {
      demo: { plot: "roundwave" },
      guess: "Here a source at the left end oscillates at 100 MHz, one cycle every 10 ns. At time 0 there's a crest at 3 m. When did it leave the source? Then stay at 3 m and let time run to 10 ns. What do you find there?",
      saw: "It left 10 ns earlier, because that's how long light takes to go 3 m. At 10 ns there's a crest at 3 m again, the one that has left since then. So at 3 m you find what the source did 10 ns ago, only weaker by 1/r. That's what the t − r/c and the r on the bottom are telling you.",
    },
    plan: [
      "For each bit of charge or current, ask how far away it is and what it was at t − r/c.",
      "Add up φ and A with these old values. Each bit has its own delay.",
      "Only then take slopes and rates of change to get E and B.",
      "Test it on the easy case. If nothing changes, you should get the old laws.",
    ],
    say: {
      ask: "Why can't I use Coulomb's law for the field and just put in the charge as it was when its news left?",
      points: ["The field is a slope of the potentials", "One step farther out, the news is older as well", "That makes an extra slope, which a late Coulomb field doesn't have", "This extra slope is the wave, so all light would be missing"],
      model: "Because the field comes from slopes, and the delay itself makes a slope. When I go one step farther out, the potential is smaller because I'm farther away, but it's also older news. If the charge is changing, that makes a difference from place to place. A late Coulomb field only has the first of those two, and the second one is the light. So first I put the delay into φ and A, and then I take the slopes.",
    },
    step: "Now add everything up",
    before: { lesson: "maxwells-equations", what: "how E and B come from the potentials φ and A, and the separate equations for them that all have the same form" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, law, thinks] = r.pick([["A charged ball has been sitting still for an hour", "the voltage of a charge at rest", "voltage"], ["A steady current has been flowing through a coil since yesterday", "the A of a steady current", "A"], ["A battery has kept the same charge on two metal plates for days", "the voltage of charges at rest", "voltage"], ["The same current has been flowing in a long straight wire all day", "the A of a steady current", "A"]] as const);
          return {
            question: `${thing}. You work out its field with the delayed potentials. What do you get?`,
            right: [`Exactly the old law, ${law}`, "At the earlier time everything was just as it is now, so the delay makes no difference."],
            wrong: [[`The old law, but a weaker ${thinks}, because the news is old`, "Being old doesn't make the news weaker. The delay only says which moment counts, and here all moments are the same.", "when-or-how-strong"], ["Nothing useful, since the delayed potentials are for charges that change", "They work in every case, and this is the easiest one, because the old value is the same as the new one.", "only-when-changing"]],
            solution: ["The formula takes each charge and current as it was at t − r/c.", "Here nothing has changed for a long time, much longer than any delay.", `So the old values are the present ones, and you're left with ${law}.`],
            sense: "A new law has to give back the old one wherever the old one was right, so this is a good test.",
            because: "If you set the rates of change in the wave equations to zero, they turn into the old equations for charges at rest and steady currents.",
          };
        },
        (r) => {
          const q = r.pick(["a charge", "the charge at the tip of an antenna", "a charged spot"]), where = r.pick([3, 6, 15]);
          return {
            question: `For ${q}, the voltage ${where} m away is q/(4πε₀ r), with q taken at the time t − r/c. What does this t − r/c mean in words?`,
            right: ["The moment when the news reaching you now left", "Light takes the time r/c to get to you, so you go back from now by exactly that much."],
            wrong: [["The time the news takes to reach you", "That's r/c alone. Subtract it from the present time and you get a moment in the past.", "one-part-only"], ["The moment when a change that happens now will reach you", "For that you'd add r/c. What you feel now knows nothing about what the charge is doing at this moment.", "lost-sign"]],
            solution: ["t is the time on your clock, now.", `r/c is how long the news has been traveling, here ${where} / 0.3 = ${where / 0.3} billionths of a second.`, "So t − r/c is that much earlier, the moment when the news left the charge."],
            sense: "The farther away you are, the older your news is. That's why r comes with a minus sign.",
            because: "Try it with r = 0. Right at the charge there's no delay, and t − r/c is just t.",
          };
        },
        (r) => {
          const thing = r.pick(["a long charged rod", "a cloud of moving charge", "a large sheet with a changing current", "a whole radio tower"]);
          return {
            question: `You add up the voltage of ${thing}, bit by bit. At what moment do you have to take each bit?`,
            right: ["Each bit at its own earlier moment, depending on its distance from you", "For news from a far bit to arrive now, it had to leave earlier than news from a near one."],
            wrong: [["All bits at the same moment, or the sum would mix different times", "It does mix different times, and it has to. News that reaches you together didn't leave together.", "only-late"], ["All bits at the present moment, and then the whole sum gets delayed", "There's no single delay for the whole thing, because its parts are at different distances.", "only-late"]],
            solution: ["You measure at one moment, now.", "What arrives now from each bit left it a time r/c ago, and each bit has its own r.", "So the sum is made of old values from many different moments."],
            sense: "If the thing is much smaller than the wavelength, the delays hardly differ, and you can use one delay for all of it.",
            because: "Think of thunder from a long bolt of lightning. It rolls for seconds, because the sound from the far end takes longer to reach you than the sound from the near end.",
          };
        },
        (r) => {
          const what = r.pick(["a tiny spot whose charge changes with time", "the tip of an antenna, where charge comes and goes", "a small ball that is charged and discharged again and again"]);
          return {
            question: `Which of these is the voltage around ${what}?`,
            right: ["q(t − r/c)/(4πε₀ r)", "It's Coulomb's voltage, with the charge as it was when the news left."],
            wrong: [["q(t)/(4πε₀ r)", "That uses the charge as it is now, but nobody far away can know that yet.", "at-once"], ["q(t + r/c)/(4πε₀ r)", "That uses the charge as it will be. It solves the equations too, but the news would arrive before anything happened.", "lost-sign"], ["q(t − r/c)/(4πε₀), without the r", "The delay is right. But the news spreads out over a larger and larger sphere, so it has to get weaker.", "one-part-only"]],
            solution: ["Outside the spot there's empty space, so φ is a round wave f(t − r/c)/r.", "Very close in there's no delay to speak of, and the old law q/(4πε₀ r) has to hold.", "So the shape f is the charge itself, apart from a fixed number, and that gives q(t − r/c)/(4πε₀ r)."],
            sense: "Distance does two things, and each has its own place: later goes inside the brackets, weaker goes on the bottom.",
            because: "At a small distance it turns into Coulomb's law, and at any distance it's a wave traveling outward. Nothing else does both.",
          };
        },
      ],
      2: [
        (r) => {
          const place = r.pick(["30 km from a radio tower", "20 m from a street lamp", "100 light-years from a star", "50 km from a radar", "5 km from a cell tower"]);
          return {
            question: `Someone works out the electric field ${place} with Coulomb's law, using the charges as they were when their news left. How does the result compare with what an instrument there shows?`,
            right: ["It's far too weak, because the wave is missing", "A late Coulomb field falls as 1/r². The wave falls as 1/r, and it comes from the slope that the delay makes."],
            wrong: [["It's right, because the delay has been included", "The delay is in there, but only as lateness. News also gets older with each step outward, and that makes a field too, which is missing here.", "only-late"], ["It has the right strength, but it comes at the wrong time", "The timing is right, because each charge was taken at its old moment. It's the strength that's wrong.", "when-or-how-strong"]],
            solution: ["The true field comes from slopes and rates of change of the delayed φ and A.", "A late Coulomb field is only the first of the three parts of the law, and it falls as 1/r².", "The part that follows the acceleration falls as 1/r. Far away it's all that counts, and here it was left out."],
            sense: "If Coulomb's field were all there was, nobody would ever have seen a star.",
            because: "Light carries energy to any distance. Fields that fall as 1/r² carry less and less energy through each larger sphere, so they can't be the light.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} says, "The voltage gets weaker with distance, as it should. That's why the wave around the charge has to have the shape of the charge itself." What's wrong with this reason?`,
            right: ["Any other shape would get weaker just as well", "Every shape fades as 1/r, so this doesn't pick out one of them. What decides is what happens close to the charge, where the old law has to hold."],
            wrong: [["Nothing, because the voltage has to fade far away", "It does fade. But so would any other shape, so this doesn't settle anything.", "true-but-not-why"], ["The voltage of a wave doesn't get weaker with distance", "It does, as 1/r. The statement is true, it's just not a reason.", "when-or-how-strong"]],
            solution: ["Any f(t − r/c)/r is a perfectly good wave in empty space, and all of them fade as 1/r.", "So the fading still allows every shape.", "Only the place where the source is can decide. Close in the delay vanishes, and the voltage has to be q/(4πε₀ r).", "That makes f the charge itself, apart from a fixed number."],
            sense: "A good reason has to fail for the wrong answers. You can test any reason that way.",
            because: "Put in a wrong shape, like twice the charge. It fades just as nicely, and yet it's wrong everywhere.",
          };
        },
        (r) => {
          const thing = r.pick(["the potentials", "φ and A"]);
          return {
            question: `You could put the delay into ${thing} first and then take the slopes. Or you could take the slopes of the old laws first and then put in the delay. Does the order matter?`,
            right: ["Yes, you only get light if the delay goes in first", "Then the slopes include the fact that news gets older with distance, and this extra slope is the light. In the other order it never shows up."],
            wrong: [["No, the delay only shifts everything to a later time", "It shifts far places more than near ones, so it changes how the potential differs from place to place.", "only-late"], ["Yes, but only for charges near the speed of light", "Even slow charges send out light when they shake. A radio doesn't need fast electrons.", "only-when-changing"]],
            solution: ["The slope compares two neighboring places.", "With the delay in φ and A, the news at these two places has a different age.", "If the charge is changing, that makes an extra difference, the rate of change divided by c.", "If you take the slopes first, this difference isn't there."],
            sense: "The extra term has one r less on the bottom, so it wins far away.",
            because: "Work out B for a small current both ways. With the delay first you get p′/r² + p″/(c r), and with the slope first only p′/r².",
          };
        },
        (r) => {
          const [name, k] = r.pick([["half", 2], ["a tenth of", 10], ["a third of", 3], ["a quarter of", 4]] as const);
          return {
            question: `Around a small charge that changes with time, the wave equation has two terms, one for space and one for time. You move in to ${name} the distance. Why can you ignore one of the terms close to the charge?`,
            right: ["The space term grows far more than the time term", `It gets ${num(k ** 3)} times as large, and the time term only ${times(k)} as large. The bend of 1/r goes as 1/r³, while the change in time only has the 1/r of φ itself. So close in, space wins.`],
            wrong: [["Close to the charge, the voltage doesn't change with time", "The charge changes as before, and so does the voltage next to it. The time term is only small compared with the other one.", "only-when-changing"], ["Both terms grow equally, so it doesn't matter which you keep", `They don't. Work it out for 1/r at ${name} the distance, and the bend grows by a factor of ${k}³.`, "wrong-power"]],
            solution: ["Close in, φ goes as 1/r.", `Its slope goes as 1/r², and the slope of that slope as 1/r³. At ${name} the distance, that's ${k}³ = ${num(k ** 3)} times as much.`, `The change in time has the same 1/r as φ, so it's only ${times(k)} as large.`, "Go in far enough, and the time term is nothing next to the other one. What's left is the old law."],
            sense: "You can also think of it this way: close in, the news is so fresh that there's no delay to speak of.",
            because: "Light takes about three trillionths of a second to go a millimeter, and in that time no antenna's charge changes noticeably.",
          };
        },
      ],
      3: [
        (r) => {
          const ring = r.pick(["a ring of wire", "a ring of superconducting wire", "a coil whose ends are joined"]);
          return {
            question: `A perfectly steady current flows around ${ring}. Each electron moves in a circle, so each one is accelerating all the time. Does this current send out light?`,
            right: ["No, because the current is the same at every moment", "Put the steady current into the delayed potentials, and the old value is the present value. So φ and A don't change, and the waves from all the electrons cancel. Only the steady field is left."],
            wrong: [["Yes, because every accelerating charge sends out light", "One by itself would. But the others follow it so evenly that nothing about the whole current ever changes, and their waves cancel.", "one-part-only"], ["You can't tell, because the delayed potentials don't work here", "They work here too. They say that a steady current makes a steady field.", "only-when-changing"]],
            solution: ["What makes the potentials is the current at each place, not the single electron.", "At every place on the ring the current is always the same, so its old value is its present value.", "φ and A don't change, so there's no wave.", "You can also see it one electron at a time. Each one sends out a wave, but their crests are spread evenly over the cycle, so they cancel."],
            sense: "Currents like this have flowed in superconducting rings for years without getting weaker. If they sent out light, they'd have to run down.",
            because: "In a superconducting ring the energy stays the same for years, but light would carry some of it away every second.",
          };
        },
        (r) => {
          const ball = r.pick(["A charged ball of gas", "A charged balloon", "A charged star"]);
          return {
            question: `${ball} swells and shrinks, again and again, and always stays perfectly round. Its charge stays the same. What does an instrument outside find?`,
            right: ["A steady field, as if all the charge were at the center, and no light", "By Gauss's law, the field outside depends only on the charge inside. That doesn't change, so there's nothing to make a wave."],
            wrong: [["Light in all directions, because its charges are accelerating", "Each bit either accelerates along your line of sight, or its effect is canceled by a partner on the other side. All together they send nothing.", "one-part-only"], ["A field that gets stronger whenever it shrinks, because the charge is denser then", "It's true that the charge is denser then. But its surface is also farther away from you, and by Gauss's law the two cancel exactly.", "one-part-only"]],
            solution: ["By symmetry, the field outside points straight out and is equally strong all around.", "So its flux through a sphere around the ball is 4π r² E, and that has to be the charge divided by ε₀.", "The charge doesn't change, so E at your place is the same at all times.", "Light would have to point across the line to you, and a perfectly round thing has no sideways direction to prefer."],
            sense: "It's the same for a star that throws off matter evenly on all sides. To shine like an antenna, something has to shake to one side.",
            because: "A sideways field on a sphere would have to lie flat everywhere, like combed hair, and there's no even way to do that.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), what = r.pick(["a charge that vanishes at noon", "a ball whose charge doubles by itself at noon", "a charge that suddenly appears at noon"]);
          return {
            question: `${who} puts ${what} into the formula for φ, with nothing else changing anywhere. The formula gives an answer. Why shouldn't ${who} trust it?`,
            right: ["Charge has to flow in or out, and this current is missing", "Charge can't appear, vanish or grow by itself. It has to flow, and that flow is a current that belongs in A. Without it Lorenz's choice, which ties A to φ, is broken, and the fields you get don't obey Maxwell's equations."],
            wrong: [["The formula only works for charges that don't change", "It does work for changing charges. But they change because charge flows in or out, and that has to go in as well.", "only-when-changing"], ["The formula makes the voltage change later, when it should change right away", "It's right that it changes later, because news takes time. What's missing is the current.", "at-once"]],
            solution: ["The two delayed sums only solve Maxwell's equations if the outflow of A fits the change in φ.", "That works when charge is never lost, so whatever is missing in one place has flowed to the next.", `In ${who}'s example the charge changes without any current. So A is wrong, and with it E and B.`, "Put in the wire that carries the charge in or out, and everything fits."],
            sense: "The conservation of charge is built into Maxwell's equations. If you break it, they contradict each other.",
            because: "Put a closed box around the spot. The flux of E through it would change with no current through the box, and the law for the circulation of B would then give two different answers.",
          };
        },
        (r) => {
          const [step, cost] = r.pick([["1 m", "3.3 billionths of a second"], ["1.5 m", "5 billionths of a second"], ["60 cm", "2 billionths of a second"], ["30 cm", "one billionth of a second"]] as const);
          return {
            question: `You're 10 km from an antenna, where 1/r is practically the same everywhere around you. You step ${step} farther away. Why does the potential still change noticeably?`,
            right: [`The news at the new place is ${cost} older`, "In that time the current in the antenna has changed. Far away, nearly all of the slope comes from the delay, and that's the wave."],
            wrong: [["It doesn't. If 1/r stays the same, the potential does too", "The distance is also inside t − r/c, and for a source that changes quickly, that makes all the difference.", "only-late"], ["The step weakens the wave, because fields fade with distance", `At 10 km a step of ${step} makes no difference to the strength. It makes a difference to the timing.`, "when-or-how-strong"]],
            solution: ["The potential goes as p′(t − r/c) divided by r, so the distance comes in twice.", `On the bottom, a step of ${step} at 10 km changes almost nothing.`, `Inside the brackets, it makes the news ${cost} older. An FM station goes through a whole cycle in 10 billionths of a second, so by then its current has clearly changed.`, "So the potential differs from place to place, and that slope makes B and E, which is light."],
            sense: "This is why radio works at all. The news gets older with every step, so there's still a slope no matter how far out you go.",
            because: "If you could move along with the wave at speed c, the potential would hardly change at all. So the difference comes from the timing and not from the distance.",
          };
        },
        (r) => {
          const n = r.pick([2, 3, 4]);
          return {
            question: `A current is switched on at the same moment everywhere in a very long straight wire. You're standing ${3 * n} m away. What does A do at your place?`,
            right: [`Nothing for ${10 * n} billionths of a second, and then it grows and keeps growing`, "You hear from the nearest piece first. The others are farther away, so their news comes in one after another, from farther and farther along the wire."],
            wrong: [[`Nothing for ${10 * n} billionths of a second, and then it jumps straight to its final value`, "That would be right if the whole wire were at one distance. But each piece has its own distance, so it has its own delay.", "only-late"], ["It grows from the very first moment, because the current is on everywhere", "The current is on, but no news of it has reached you. At first, even the nearest piece is too far away.", "at-once"]],
            solution: [`The nearest piece is ${3 * n} m away, so its news takes ${3 * n} / 0.3 = ${10 * n} billionths of a second.`, "Then you hear from the pieces a little farther along on both sides, and after them from the next ones.", "Each one adds its part to A, but the far ones add less because of 1/r.", "So A starts suddenly and then grows more and more slowly."],
            sense: "While A is changing there's an electric field, E = −(rate of change of A). It's strong at first and then dies away, and the steady magnetic field is what stays.",
            because: `After ${20 * n} billionths of a second you've heard from every piece within ${6 * n} m of you and from no others, so the sum can't be complete yet.`,
          };
        },
      ],
    }),
  },
  {
    id: "three-pieces", name: "Three terms, near and far",
    spot: "You need the field of a small oscillating rod close in or far out, or you're comparing its terms with 1/r³, 1/r² and 1/r.",
    teach: [
      "Imagine three runners who start together but tire differently. Every time the distance doubles, the first keeps an eighth of its strength, the second a quarter, and the third a half. The first may start out far stronger, but after a few doublings only the third has anything left. The three terms of the field, p/r³, p′/(c r²) and p″/(c² r), behave like that.",
      "To get from each term to the next, you always multiply by the same factor, ω r/c, or 2π r divided by the wavelength. Where that factor is 1, all three are equal, and that's at the wavelength divided by 2π, about a sixth of a wave. Twice as far out, the wave is 2 times the middle term and 4 times the first.",
      "What do they mean? The first is the field of a dipole, as if it were standing still. The second corrects for the delay. The third is the light, and it's there only because news gets older with every step. If c were ten times larger, the light would be a hundred times weaker.",
      "You can't just add the three numbers. In a steady oscillation p″ is always opposite to p, and p′ is a quarter of a cycle away from both. So draw them as rotating arrows, two pointing opposite ways and one at right angles to them.",
    ],
    see: {
      demo: { plot: "zones" },
      guess: "At 30 MHz all three are equal at 1.59 m. Turn the frequency down to 15 MHz. Does this place move in or out, and how far? Then go to twice that distance. How large are the other two terms compared with the wave?",
      saw: "It moves out to 3.18 m, because the waves are twice as long. At twice that distance the middle term is at 0.5 and the first at 0.25. So a low frequency has a wide near zone, and a high one has hardly any.",
    },
    plan: [
      "Wavelength = c / frequency. Divide it by 2π, and that's where all three terms are equal.",
      "How many times farther out or closer in are you? Call that k.",
      "Neighboring terms differ by k, and the first and third by k².",
      "To add them, take the first minus the third, and put the second at right angles to that.",
    ],
    say: {
      ask: "Why does a contactless payment card only work within a few centimeters, when radio waves can reach around the world?",
      points: ["The reader works at a low frequency, so its waves are 22 m long", "Within a few meters you're in the near zone, where the ordinary field wins", "That field falls as 1/r³, so it's soon gone", "Such a small coil sends out only a very weak wave at this frequency"],
      model: "The card reader's field only oscillates 13.6 million times a second, and waves like that are 22 meters long. So a few centimeters away you're deep in the near zone. The ordinary field wins there, the kind that links two coils in a transformer, and it falls as the cube of the distance. Twice as far away, you get an eighth. And a coil that small sends out only a tiny wave.",
    },
    step: "Three pieces to read",
    before: { lesson: "electromagnetic-radiation", what: "the rule that light follows the sideways acceleration and falls as one over the distance" },
    make: pieces,
  },
  {
    id: "sideways-only", name: "An antenna sends to its sides",
    spot: "You want to know who receives how much around a rod or an oscillating charge: directions, angles, and what faster oscillation does to the energy.",
    teach: [
      "Hold a pencil upright at arm's length and move it up and down. You see all of the motion. Now have a friend hold it above your head and move it the same way. You're looking at its end, and it only comes closer and goes away again. None of the motion goes across your view anymore.",
      "That's all a receiver notices, how much of the motion goes across its line of sight. At an angle θ from the rod, it's the fraction sin θ. Level with the rod θ is 90°, so the fraction is 1. At 30° from the rod it's a half, and straight above it's zero.",
      "Distance matters too, because the field goes as 1/r. So the field is some fixed number times sin θ / r, and you can work with ratios. The energy goes as the square of that, so at 30° only a quarter is left.",
      "Then there's how fast the charge oscillates. Take the same path twice as fast. The speeds double, and they have to be turned around in half the time. That's 4 times the acceleration, 4 times the field, and 16 times the energy.",
    ],
    see: {
      demo: { plot: "aerial" },
      guess: "Read off the field and the energy at 45°, then go to 30°. The angle drops by a third. Will the energy drop by a third too, or by more?",
      saw: "At 45° the field is 0.71 and the energy 0.50. At 30° the field is 0.50 and the energy 0.25. So the energy is cut in half, even though the angle only went down by a third. At 0° and 180°, above and below, there's nothing at all.",
    },
    plan: [
      "Find the angle between the rod and the line to the receiver.",
      "Direction: a factor sin θ. In a triangle, that's the sideways distance divided by the slanted one.",
      "Distance: a factor 1/r.",
      "For the energy, square the result. For n times the frequency, the field gets n² and the energy n⁴.",
    ],
    say: {
      ask: "They say I shouldn't point the antenna of my old radio at the station. Why not? Wouldn't pointing help?",
      points: ["The field of the wave points across the direction it's traveling", "It drives the electrons in the rod only if it points along the rod", "If you point the rod at the station, it lies along the path of the wave", "Then the field goes across the rod and drives no current along it"],
      model: "The wave comes from the station, and its electric field points across that direction. To make a current, the field has to push electrons along the rod. If I point the rod at the station, the field goes across the thin rod and can't push anything along it. If I turn it at right angles to that direction, lined up with the field, the electrons get pushed along its whole length. Sending works the same way.",
    },
    step: "A real antenna",
    make: around,
  },
  {
    id: "gathered-longer", name: "News that runs along with the charge",
    spot: "You need the voltage of a fast charge from the place where its news left, or you want to know what the factor 1/(1 − u/c) means.",
    teach: [
      "You pass a truck on the highway. It's 20 m long and going 80 km/h, and you're going 100. You only gain 20 km/h on it, so you're beside it for a long time, for a full 100 m of road. A truck coming toward you is past after 11 m. Neither truck has changed its length. What counts is how fast you move past it.",
      "The voltage at your place is gathered by a wave that closes in on you at speed c. That wave is your car, and the charge is the truck. If the charge flies toward you, the wave stays inside it longer and gathers more. The factor is 1/(1 − u/c), which is 2 at half the speed of light. If the charge flies away at that speed, it's 1/1.5.",
      "Only motion along the line to you counts, because that's the line the wave runs along. If the charge flies at an angle θ to this line, use u = v cos θ. If it flies straight across, u is zero and the factor is 1.",
      "The charge itself doesn't grow. In every atom, electrons move fast around a slow nucleus, and the atom is still neutral.",
    ],
    see: {
      demo: { plot: "passby" },
      guess: "At 0.8 of light speed, compare the wrong curve, which has the old distance and no factor, with the true voltage. Is the wrong one too low while the charge is coming, or after it has gone by?",
      saw: "While it's coming, at −2, the wrong curve gives 0.10 and the true voltage is 0.48. After it has gone by, at 2, the wrong one gives 0.74, which is too much. The factor is above 1 while the charge is coming and below 1 while it's going away. Once you put it in, the curve is the same on both sides.",
    },
    plan: [
      "Where was the charge when the news left? That distance is r.",
      "How much of its speed pointed at you then? u = v cos θ, negative if it was going away.",
      "First find the voltage at rest: q/(4πε₀ r).",
      "Divide by 1 − u/c. Coming should give more, and going should give less.",
    ],
    say: {
      ask: "How can the voltage of a charge be twice as high just because it's moving, if the charge itself hasn't grown?",
      points: ["The voltage is added up from news that arrives at one moment", "This news travels toward me at light speed", "A charge coming toward me runs along with it, so the news stays inside longer", "The density is the same, but it's gathered over a longer stretch"],
      model: "What I measure is gathered by news that arrives at one moment. That news passes the back of the charge first and then the front. If the charge is coming toward me, its front is moving away from the news, so the news takes longer to get through and picks up more. It's like passing a truck on the highway. I'm beside it for more road than it is long, and still the truck hasn't grown.",
    },
    step: "The potentials of any moving charge",
    make: gathering,
  },
  {
    id: "seen-film", name: "The film you see, and the field in it",
    spot: "You're working with the distance you see and its rate of change r′, the speed of the film, or the electric field straight ahead of or behind a charge.",
    teach: [
      "A friend is on the way home to you and mails a postcard every day. Each card has a shorter trip than the one before, so the cards arrive less than a day apart, even though they were written a day apart. When your friend is traveling away, they arrive more than a day apart. The motion squeezes or stretches the news.",
      "If a charge has the speed u toward you, one second of its flight arrives within 1 − u/c seconds. At 0.8 of light speed that's 0.2, so you see a film that runs 5 times too fast. The distance really shrinks by 0.8 light-seconds every second, and you see that 5 times too fast, so r shrinks at 4 c. Nothing is really going that fast.",
      "That's exactly what the law with the three parts asks about: how things look to you. On the line of motion the arrow e doesn't turn, so the third part is zero. The second part is −2 r′/c times the first. For the 0.8 that's 8 times, and together with the first part it makes 9.",
      "In general you get (1 + u/c)/(1 − u/c). What about light? Light and B both need the arrow e to turn, and along the charge's own line it never does, however hard the charge brakes.",
    ],
    see: {
      demo: { plot: "cusps" },
      guess: "A charge runs around a circle, and you're looking at the circle edge-on. At the top of the curve it comes straight at you. Set the speed to 0.5 and then to 0.8. By what factor is the time squeezed at the top?",
      saw: "It's 2.0 times at 0.5 and 5.0 times at 0.8, exactly 1/(1 − v/c). The tops turn into sharp points, because the film is racing there. At the bottom, where the charge flies away, the film crawls and the curve is wide.",
    },
    plan: [
      "u is the speed toward you, negative if it's going away. The film runs at 1/(1 − u/c).",
      "The distance you see changes at r′ = −u/(1 − u/c).",
      "On the line of motion: field = plain field × (1 − 2 r′/c) = plain field × (1 + u/c)/(1 − u/c).",
      "Check it from the present place, r (1 − u/c): Coulomb's field there, times 1 − v²/c².",
      "Does e turn at your place? If not, there's no light and no B.",
    ],
    say: {
      ask: "If something seems to come at me at four times the speed of light, doesn't that break the rule that nothing is faster?",
      points: ["What I see is old news", "Each new bit of news has a shorter trip, so it comes in too fast", "The thing itself flies at 0.8 of light speed", "The rule is about how fast things and news travel, not about how fast a film runs"],
      model: "No. The thing flies at 0.8 of light speed, slower than its own light, but it follows close behind that light. The news from the last second of its flight has a much shorter trip to me than the news from the second before, so it comes in right behind it. I see a film that runs five times too fast. The film is that quick, but the thing isn't.",
    },
    step: "Going deeper: a film that runs too fast",
    before: { lesson: "light-and-motion", what: "how the motion of a source changes the rhythm in which its light arrives" },
    make: film,
  },
  {
    id: "from-the-present", name: "Steady motion: start from where it is now",
    spot: "A charge flies steadily and you know its present place. You need the voltage, the old place, or where you'd find the same voltage.",
    teach: [
      "Think of a pile of sand on a flat cart. The top of the pile always stays above the same spot on the cart. It doesn't trail behind, however fast the cart goes. The voltage around a steadily moving charge is like that. It travels along with its peak right at the charge, even though every bit of it is made of old news.",
      "Only its shape is different from the one around a charge at rest, because it's squeezed along the motion. With x ahead and s to the side, use D = √(x² + (1 − v²/c²) s²) instead of the distance. At 0.6 of light speed, 1 − 0.36 is 0.64, and its square root is 0.8.",
      "So 4 m to the side counts as 3.2 m, and the voltage there is higher. But 4 m straight ahead still counts as 4 m. If you mark all the places with the same voltage, you get a sphere that's been flattened along the motion.",
      "Both ways of getting there agree. From the old place, r is 5 m, and r (1 − u/c) is 5 × 0.64 = 3.2 m. From the present one, it's 0.8 × 4 = 3.2 m. The delay has disappeared completely, but only as long as the motion is steady.",
    ],
    see: {
      demo: { plot: "passby" },
      guess: "Set the speed to 0.6. A charge at rest beside you would give 1. How high is the true voltage when the moving charge is right beside you: 0.8, 1.0 or 1.25? Then look far out, at 4 and at −4.",
      saw: "It's 1.25, which is 1 divided by 0.8. Far ahead and far behind, the true curve and the one for a charge at rest nearly meet, at 0.245 and 0.243. So the squeezing only shows up at the sides. And the curve is the same on both sides of zero, so nothing trails behind.",
    },
    plan: [
      "Is the motion steady? Only then can you start from the present place.",
      "x is the distance along the motion, and s is the distance to the side.",
      "D = √(x² + (1 − v²/c²) s²). Straight ahead that's x, and beside the charge it's √(1 − v²/c²) s.",
      "Voltage = q/(4πε₀ D).",
      "For the old place: while light travels r, the charge flies r v/c. Draw the triangle.",
    ],
    say: {
      ask: "The news from a charge is old. So how can its voltage be perfectly even around the place where the charge is now?",
      points: ["The old news says where it was and how fast it was going", "In steady motion that's enough to tell where it is now", "The delay and the change in gathering together make up for the old place exactly", "If the charge has changed its motion since then, the field points from the wrong place"],
      model: "Because in steady motion, the past tells you the present. The news says where the charge was and also how fast it was going. The formula starts from the old distance, and the factor 1 − u/c corrects it exactly. So the voltage is even around the present place, as if it knew where the charge was. But really it's just a good guess. If the charge has hit a wall in the meantime, the guess is wrong.",
    },
    step: "Steady motion",
    make: present,
  },
  {
    id: "steady-or-flash", name: "Steady is dark, a change is a flash",
    spot: "Does this charge send out light? Where does its field point from after a sudden stop? How strong is the flash, and how long does it last?",
    teach: [
      "A ship sends one message a day: \"All is well, heading north at 20 km an hour.\" On land, someone keeps moving a pin on the map by 480 km a day. The pin is right as long as the ship keeps its course. If the ship stops, the pin keeps going until the next message comes, and then it has to jump.",
      "The field of a charge is like that pin. It points from where steady flight would have taken the charge by now. If the charge has hit a wall, the field far away doesn't know that yet, so it points from a place beyond the wall where there's nothing at all.",
      "The news of the stop spreads outward as a sphere that grows at speed c. Inside it, the field lines come from the stopped charge. Outside, they still come from the pin. But field lines can't end in empty space, so within a thin shell they have to run sideways to connect. That sideways piece is the flash, and it's what we call light.",
      "So steady motion is dark, however fast it is. To someone riding along, the charge isn't even moving. But any change makes a shell, whether the charge speeds up, slows down or only turns. The more sudden the change, the thinner the shell and the stronger the flash.",
    ],
    see: {
      demo: { widget: "fastcharge" },
      guess: "Choose the sudden stop at 90% of light speed, and set the time since the stop to 4 ns. How far has the news gotten by then? And where do the lines outside point from?",
      saw: "The news has gone 1.2 m. Inside that sphere the lines spread evenly from the charge at the wall. Outside, they still point from a place 1.1 m beyond the wall, where the charge would be. In between, they run along the shell. Let the time go on, and you see the shell race outward.",
    },
    plan: [
      "Does the speed or the direction change? If not, there's no light.",
      "What's the latest news that has reached you? Compare the time with R/c.",
      "If it says steady flight, the field points from where that leads, v × time beyond.",
      "When the news of the change arrives, a flash passes. It lasts as long as the change seems to take from where you are.",
      "Strength of the flash compared with the plain field: a r/c², where a is the acceleration across your view.",
    ],
    say: {
      ask: "Why does a charge shine when it stops, but not when it's racing along at nearly the speed of light?",
      points: ["When it flies steadily, its field travels along with it unchanged", "Someone riding along sees it at rest, so it can't be shining", "When it stops, the far field doesn't know yet and still points from where it would be", "In the shell between old and new news the field lines have to run sideways, and that's the light"],
      model: "As long as it flies steadily, its whole field travels along with it, and nothing breaks loose. To someone riding along, it isn't even moving. When it stops, the field nearby soon knows about it, but the field farther out still points from where the charge would have gone. The lines have to connect in between, so in a thin shell they run sideways. That shell races outward, and that's the flash.",
    },
    step: "Steady motion",
    before: { lesson: "electromagnetic-radiation", what: "why only acceleration makes light" },
    make: flash,
  },
];

export const coach: LessonCoach = {
  lesson: "moving-charges", mistakes, ideas,
  questions: {
    // The Sun is 8 light-minutes away. If it were suddenly pulled aside, when would its light and its pull change for us?
    "1nf92j": {
      idea: "old-news", level: 1, options: [null, { mistake: "at-once" }, { mistake: "at-once" }],
      solution: ["What reaches us now, light or pull, left the Sun 8 minutes ago. It tells us about the Sun as it was then.", "If the Sun is pulled aside now, everything that left before that is still on its way to us, and it hasn't changed.", "The first news of the change takes 8 minutes, for the light and the pull alike. Nothing that could tell us about it goes faster."],
      sense: "If the pull changed right away, you could use it to send signals across the whole sky with no delay. In 2017, ripples in gravity and light from the same event arrived within two seconds of each other, after traveling for 130 million years.",
    },
    // A signal goes to the Moon, 384,000 km away, and back at 300,000 km/s.
    "1umipsu": {
      idea: "old-news", level: 1,
      typed: [
        { value: 1.28, why: "That's one way. The signal also has to come back.", mistake: "one-part-only", work: ["384,000 / 300,000 = 1.28 s"] },
        { value: 0.391, why: "The fraction is upside down, because time is distance divided by speed.", mistake: "upside-down", work: ["300,000 / 768,000 = 0.391"] },
        { value: 0.78, why: "The fraction is upside down, and the trip back is missing too. Time is distance divided by speed, there and back.", mistake: "upside-down", work: ["300,000 / 384,000 = 0.78"] },
        { value: 0, why: "Radio is fast, but the Moon is far away. Even light takes more than a second for one way.", mistake: "at-once", work: ["Radio gets there instantly."] },
      ],
      solution: ["The round trip is 2 × 384,000 = 768,000 km.", "Time is distance divided by speed: 768,000 / 300,000 = 2.56 s."],
      sense: "In one second, light could go around the Earth seven and a half times. The distance to the Moon is about nine and a half trips around the Earth, so a bit more than a second for one way makes sense.",
    },
    // In empty space a round wave may have any shape f at all. How can we be sure that here the shape is the charge itself?
    "14i9c81": {
      idea: "delay-in-potentials", level: 2, options: [{ mistake: "true-but-not-why" }, { mistake: "true-but-not-why" }, null],
      solution: ["In empty space every f(t − r/c)/r is a solution. So empty space can't tell us which shape is there.", "Something else has to decide, and that's the spot in the middle.", "Go very close to it. The delay r/c vanishes, and the bend of 1/r gets so strong that the change in time no longer matters. There the old law holds: φ = q/(4πε₀ r).", "Now compare: f(t)/r = q(t)/(4πε₀ r). So f is the charge, apart from a fixed number. And a shape that's right close in stays right farther out, only later and weaker."],
      sense: "A good reason has to rule out the other answers. \"It fades with distance\" is true of every shape, so it rules out nothing.",
    },
    // You stand in line with two small charged balls, one 3 m away and one 9 m away.
    "1c413ch": {
      idea: "old-news", level: 2,
      typed: [
        { value: 30, why: "That's how old the news from the far ball is. But the news from the near one isn't fresh either, it's 10 billionths of a second old. Take the difference.", mistake: "one-part-only", work: ["9 / 0.3 = 30"] },
        { value: 40, why: "You added the two distances. But the two pieces of news travel at the same time, not one after the other.", mistake: "one-part-only", work: ["3 + 9 = 12 m", "12 / 0.3 = 40"] },
        { value: 10, why: "That's how old the news from the near ball is. The question asks how much older the other one is.", mistake: "one-part-only", work: ["3 / 0.3 = 10"] },
        { value: 1.8, why: "You multiplied the distance by the speed, but time is distance divided by speed.", mistake: "upside-down", work: ["6 × 0.3 = 1.8"] },
      ],
      solution: ["The news from the near ball takes 3 / 0.3 = 10 billionths of a second to reach you.", "The news from the far ball takes 9 / 0.3 = 30 billionths of a second.", "Both arrive now, so the news from the far one is 30 − 10 = 20 billionths of a second older."],
      sense: "20 billionths of a second is two whole cycles of an FM station, so for things that change quickly it matters a lot.",
    },
    // A friend wants to save work: "Forget the potentials. Take Coulomb's law for the field E ..."
    "4zgbq8": {
      idea: "delay-in-potentials", level: 2, options: [{ mistake: "only-late" }, null, { mistake: "when-or-how-strong" }],
      solution: ["Your friend's sum uses the right moments, but it's only the first of the three parts of the law.", "The fields come from the slopes of φ and A. One step farther out, the news isn't only weaker, it's also older, and that makes an extra slope.", "A late Coulomb field leaves that out, so the second and third parts of the law are missing.", "The third part is the one that falls as 1/r. That's the light, and far away it's nearly everything."],
      sense: "Test it on a star. A Coulomb field falls as 1/r², so over light-years there'd be practically nothing left. Yet you see the star.",
    },
    // With the delayed potentials, what happens if none of the charges and currents ever changes?
    biibej: {
      idea: "delay-in-potentials", level: 1, options: [{ mistake: "when-or-how-strong" }, { mistake: "only-when-changing" }, null],
      solution: ["The formula takes each charge as it was a time r/c ago.", "If nothing ever changes, it was the same then as now, so the delay makes no difference.", "You're left with q/(4πε₀ r) added up over all the charges, and the same kind of sum for steady currents. Those are the old laws."],
      sense: "It has to come out this way. The old laws were found with charges at rest and steady currents, and there they were right.",
    },
    // Suppose news took no time at all to travel. What would be left of the magnetic field B of the little antenna?
    "k3beg0": {
      idea: "three-pieces", level: 2, options: [{ mistake: "only-late" }, null, { mistake: "wrong-power" }],
      solution: ["B comes from how A = p′/(4πε₀ c² r) changes when you step outward.", "The first reason is that 1/r gets smaller. This gives p′/r², with or without a delay.", "The second is that the news gets older by the step divided by c, so p′ is a little different. This gives p″/(c r).", "Without a delay the news is equally fresh everywhere. So the second reason is gone, and only the term with 1/r² is left."],
      sense: "Look at the c on the bottom of p″/(c r). If c were infinite, this term would be zero. Without the delay there's no light.",
    },
    // An FM station sends at 100 MHz, so its waves are 3 m long.
    "10ohg36": {
      idea: "three-pieces", level: 1,
      typed: [
        { value: 300, why: "That's a whole wavelength. Out there the wave is already about 40 times as strong as the first term. Divide by 2π.", mistake: "one-part-only", work: ["3 m = 300 cm"] },
        { value: 1885, why: "You multiplied by 2π. But the place is within the first wavelength, so you have to divide.", mistake: "upside-down", work: ["300 × 6.283 = 1,885"] },
        { value: 150, why: "Half a wavelength is a good guess, but what comes out of the law is the wavelength divided by 2π.", mistake: "one-part-only", work: ["300 / 2 = 150"] },
        { value: 95.5, why: "You divided by π. The factor is 2π, one full turn.", mistake: "one-part-only", work: ["300 / 3.1416 = 95.5"] },
      ],
      solution: ["In a steady oscillation, each rate of change brings in a factor ω = 2π × frequency. So to go from one term to the next, you multiply by ω r/c.", "All three are equal where this factor is 1: r = c/ω = wavelength / 2π.", "300 cm / 6.283 = 47.7 cm."],
      sense: "That's about a sixth of a wave. At home you're far out in the station's wave zone, but anything within half a meter of your radio's own little antenna is in the near zone of that antenna.",
    },
    // A short upright rod is sending. A friend flies a kite with a receiver straight above it.
    "6jfo8p": {
      idea: "sideways-only", level: 1, options: [{ mistake: "same-for-everybody" }, null, { mistake: "like-a-hose" }],
      solution: ["Draw the line from the rod to each friend. The charges in the rod go up and down.", "For the friend at the side, this motion goes straight across the line of sight. All of it counts, since sin 90° = 1.", "For the friend with the kite, the motion goes along the line of sight. None of it goes across, since sin 0° = 0.", "So only the friend at the side receives the wave. A does spread out evenly, but light needs the part of it across the line."],
      sense: "This is why radio masts stand upright. They send out to the sides, where people live, and hardly anything straight up.",
    },
    // A proton flies straight at you at 0.8 of light speed. How many times larger is its voltage?
    "1yscpha": {
      idea: "gathered-longer", level: 1,
      typed: [
        { value: 1.25, why: "You divided by 0.8. But the bottom is 1 − 0.8, which is how fast the news gains on the charge.", mistake: "upside-down", work: ["1 / 0.8 = 1.25"] },
        { value: 0.2, why: "That's 1 − u/c. It goes on the bottom, so the voltage gets larger, not smaller.", mistake: "upside-down", work: ["1 − 0.8 = 0.2"] },
        { value: 0.556, why: "You used the plus sign. That's for a charge flying away from you.", mistake: "lost-sign", work: ["1 / (1 + 0.8) = 0.556"] },
        { value: 1, why: "That would be right for a charge at rest. This one runs along with its own news.", mistake: "plain-coulomb", work: ["Old distance, old law."] },
        { value: 1.667, why: "You used the factor with the square root, 1/√(1 − v²/c²). That's for a charge right beside you, measured from its present place.", mistake: "wrong-share", work: ["1 / √(1 − 0.64) = 1.67"] },
      ],
      solution: ["The news arriving now ran through the proton from back to front, while the proton moved on in the same direction at 0.8 c.", "So the news only gained 0.2 c on it, and it stayed inside 1 / 0.2 = 5 times as long as in a proton at rest.", "In the formula, 1/(1 − u/c) with u/c = 0.8 is 1 / 0.2 = 5."],
      sense: "A charge coming toward you should give more than 1. And the proton is now at r/5, where a proton at rest would give exactly 5 times as much.",
    },
    // Does the factor 1/(1 − u/c) mean that a moving charge really becomes larger?
    "1xx2l12": {
      idea: "gathered-longer", level: 2, options: [null, { mistake: "factor-is-charge" }, { mistake: "factor-is-charge" }],
      solution: ["Test the first idea, that charge grows with speed. In every atom the electrons move much faster than the nucleus, and atoms are neutral. So charge doesn't depend on speed.", "Now test the other idea, that the factor is a trick. If you measure the voltage of a fast charge, you get the wrong number without the factor. So it's real.", "That leaves one explanation. The charge is the same, but the news arriving at one moment was gathered over a longer stretch, because the charge ran along with it."],
      sense: "It works the other way too. If the charge flies away from you, the factor is below 1, and nobody would say that the charge has shrunk.",
    },
    // For those who went deeper: another charge comes straight at you at half of light speed.
    "8lx4wb": {
      idea: "seen-film", level: 3,
      typed: [
        { value: 2, why: "That's how fast the film runs, and it's the factor for the voltage. For the field you need both parts, 1 and then −2 r′/c = 2 on top of it.", mistake: "one-part-only", work: ["1 / (1 − 0.5) = 2"] },
        { value: 4, why: "You put the charge at its present place, r/2, and used Coulomb's law. But straight ahead of a moving charge, the field is weaker than that, by 1 − v²/c² = 0.75.", mistake: "plain-coulomb", work: ["(r/2)² = r²/4, so 4 times"] },
        { value: 1, why: "That's only the first part of the law, a late Coulomb field.", mistake: "plain-coulomb", work: ["The first part alone: 1"] },
        { value: 0.333, why: "The sign is flipped. That's the field of a charge flying away from you.", mistake: "lost-sign", work: ["(1 − 0.5) / (1 + 0.5) = 0.333"] },
      ],
      solution: ["The charge stays on the line to you, so the arrow e doesn't turn, and the third part is zero.", "The film runs at 1/(1 − 0.5) = 2, and this is 1 − r′/c. So r′ = −c, which means you see the distance shrink at light speed.", "The slope of 1/r² is −2/r³, so it changes at the rate −2 r′/r³ = 2 c/r³. Times r/c that's 2/r², which is 2 times the first part.", "Together: 1 + 2 = 3 times."],
      sense: "You can check it from the present place. The charge is now at r/2, where Coulomb's law would give 4 times. Straight ahead of a moving charge you only get 1 − 0.25 = 0.75 of that, and 0.75 × 4 = 3.",
    },
    // For those who went deeper: a charge races straight at you and brakes hard, always on the same line.
    ohs646: {
      idea: "seen-film", level: 2, options: [{ mistake: "same-for-everybody" }, null, { mistake: "same-for-everybody" }],
      solution: ["Light is the third part of the law, the second rate of change of the arrow e.", "The charge stays on the line to you, so e always points the same way, no matter how hard the charge brakes. That makes e′ and e″ zero.", "B comes from c B = e × E. On the line E points along e, so B is zero as well.", "That leaves the first two parts, an electric field along the line, which changes as the speed you see changes."],
      sense: "Someone off to the side sees the braking go across their view and gets the flash. So a charge that brakes hard is dark straight ahead and bright all around that direction.",
    },
    // A charge flies past at 0.6 of light speed. Right now it is exactly beside you, 4 m away.
    "1b7w4ya": {
      idea: "from-the-present", level: 2,
      typed: [
        { value: 5, why: "That's just the old distance. The charge was moving when the news left, so you need the factor 1 − u/c as well.", mistake: "plain-coulomb", work: ["r = 5 m"] },
        { value: 4, why: "That's the present distance, which would be right for a charge at rest. Beside a moving one the voltage is higher.", mistake: "plain-coulomb", work: ["s = 4 m"] },
        { value: 2, why: "You used the whole speed. But only 3/5 of it pointed at you when the news left.", mistake: "wrong-share", work: ["5 × (1 − 0.6) = 2"] },
        { value: 2.6, why: "You used 4/5 of the speed. That's the part across the line to you, and along the line it's 3/5.", mistake: "wrong-share", work: ["0.6 × 4/5 = 0.48", "5 × 0.52 = 2.6"] },
        { value: 6.8, why: "The sign is flipped. When the news left, the charge was still coming closer.", mistake: "lost-sign", work: ["5 × (1 + 0.36) = 6.8"] },
      ],
      solution: ["Draw the triangle. From the old place to you it's 5 m, which takes you 3 m along the path and 4 m to the side.", "So the part of the speed that points along the line to you is 3/5 of it: u/c = 0.6 × 3/5 = 0.36.", "D = r (1 − u/c) = 5 × 0.64 = 3.2 m.", "You can also start from the present place. With x = 0 and s = 4, D = √(1 − 0.36) × 4 = 0.8 × 4 = 3.2 m."],
      sense: "Both ways agree. And 3.2 m is less than 4 m, so the voltage beside the charge is higher than for a charge at rest there.",
    },
    // A charge moves in a straight line at a steady speed through empty space. Does it send out light?
    "1a7vsty": {
      idea: "steady-or-flash", level: 1, options: [{ mistake: "motion-makes-light" }, null, { mistake: "motion-makes-light" }],
      solution: ["Imagine riding along beside it at the same speed. To you it's at rest, and a charge at rest sends out nothing.", "Whether light goes out can't depend on who's looking, so it sends out none for anyone.", "The law says the same. Only the part with the acceleration falls as 1/r and can carry energy away, and here the acceleration is zero.", "Its field travels along with it, squeezed along the motion, and nothing breaks away."],
      sense: "If it did shine, it would lose energy and slow down all by itself in empty space. Nobody has ever seen anything do that.",
    },
    // A charge has been flying past at a steady speed, one light-second away from you. It hits a wall and stops at once.
    "1uw51sl": {
      idea: "steady-or-flash", level: 2, options: [{ mistake: "at-once" }, { mistake: "from-where-seen" }, null],
      solution: ["The news of the stop takes one second to reach you, so after half a second you haven't heard about it.", "All your news is still about steady flight. In steady flight the field points from where the charge would be now, because the second part of the law makes up for the delay.", "So it points from the place the charge would have reached half a second after passing the wall.", "Half a second later the flash from the stop passes you, and from then on the field points from the wall."],
      sense: "It's like a pin on a map that someone keeps moving according to the last message. It keeps going until the next message comes.",
    },
  },
};
