/** The coach for "The field of a moving charge". */
import type { Random } from "../random";
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, num, PEOPLE, plus, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "at-once", habit: "everyday", name: "Some things are felt at once",
    thinking: "When you push a door it moves at the same moment, and the pull of the Earth is always there, day and night. Nothing in daily life shows a push or a pull that is on its way.",
    why: [
      "Across a room news needs only some billionths of a second, so nobody can notice it. Go farther away and it shows. When people on Earth spoke with astronauts on the Moon, each answer came more than two seconds late.",
      "If a pull were felt at once, you could send messages with it. Shake a charge here, watch another one jump on Mars, and you have a telegraph without delay. No one has ever found such a thing. For light, for the push of charges and for gravity, the speed limit has been measured.",
    ],
    fix: "For every effect ask how far away its cause is, and divide by c. Before that time is over nothing can have changed.",
    always: "No news, no change. News needs distance over c.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left one piece out",
    thinking: "What you used is right, and you need it. But one more piece belongs to the answer: the way back, a second source, a move or a turn in the meantime, or a last step. It is easy to pass over, because what you have already looks like a result.",
    why: [
      "A parcel was sent 2 days late and was 3 days on its way. Count only one of the two, and you wait at the door on the wrong day.",
      "In this lesson nearly everything has two parts: when something happened, and how long the news of it travels. Or how much nearer you are, and how much older the news is. Each of the parts is a sensible number, and only together do they answer the question.",
    ],
    fix: "Tell the story from its beginning, and point at each number in the question as you use it. Is there one left?",
    always: "Point at each number in the question. Did you use it?",
  },
  {
    id: "only-late", habit: "change", name: "Late means only later",
    thinking: "A radio program that comes a bit later is still the same program. So it seems that the delay does nothing else: take the old laws, put in the old charges, and everything is the same, only later.",
    why: [
      "Imagine a country where it is equally warm everywhere, and getting warmer by one degree each hour. Messengers on foot bring you reports from all the villages. A village one hour farther away sends older news, so its report is one degree lower. From your table you would swear that it gets colder with distance, though it does not.",
      "The delay is longer for places farther away. So it makes a slope where there was none. Slopes of φ and A are fields. This extra slope is the wave, and all the light there is comes from it.",
    ],
    fix: "Put the delay into φ and A first, and take the slopes afterwards. A step outward changes the distance and also the age of the news.",
    always: "One step farther is also one step older. Count both.",
  },
  {
    id: "when-or-how-strong", habit: "names", name: "Mixed up when and how strong",
    thinking: "A delay changes something, that is clear, and it is easy to look for the change in the wrong place: to think that late news must be weak news, or that a wrong strength comes from wrong timing.",
    why: [
      "Listen to thunder. How late it comes is a matter of distance and the speed of sound. How loud it is depends on the lightning and on how far the sound has spread. A letter that is a year old is not written in paler ink.",
      "The formula keeps the two apart. The delay sits inside, in the moment t − r/c. The weakening sits below the line, as 1/r. If nothing changes in time, the first one makes no difference at all, and the second one is still there.",
    ],
    fix: "Ask two questions, one after the other. Which moment do I feel now? How much has it been weakened on the way?",
    always: "t − r/c says when, 1/r says how strong.",
  },
  {
    id: "only-when-changing", habit: "limits", name: "One law for rest, another for change",
    thinking: "It is natural to sort the laws into two drawers: one for charges that sit still or are slow, and one for charges that change or are fast. Then each formula seems to hold only in its own drawer. And where the old law still works, it seems that nothing can be changing.",
    why: [
      "Look at a film of a stone that lies on the ground. The film works perfectly well. Each picture shows the same thing, so it makes no difference whether you see today's picture or yesterday's.",
      "Put a charge that never changes into q(t − r/c). At the earlier time it was the same as now, and out comes the old law. A good new law has the old one inside it, for the cases in which the old one was right.",
    ],
    fix: "Put the easy case into the general formula and see what is left. It should be the rule you knew before.",
    always: "A general law holds for the easy case too. Try it out.",
  },
  {
    id: "true-but-not-why", habit: "cause", name: "True, but it does not decide",
    thinking: "The sentence is right, and it belongs to the subject. That makes it feel like the reason.",
    why: [
      "Who took the last piece of cake? \"It was someone who lives in this house\" is true, but it is true of everybody here. It decides nothing. \"It was someone with cream on the sleeve\" picks out one person.",
      "A reason must leave out the other possibilities. That every round wave fades with distance is true for all shapes. So it cannot tell you which shape a source sends.",
    ],
    fix: "Test your reason. Would it also be true if the answer were another one? Then it is not the reason.",
    always: "A reason must rule out the other answers.",
  },
  {
    id: "same-for-everybody", habit: "viewpoint", name: "Left out where you stand",
    thinking: "The source does something strong: it brakes hard, it carries a current, or it sends with full power. Then it seems that everybody around it must notice the same.",
    why: [
      "Hold a pencil upright in front of you and move it up and down. A friend at the side sees all of the motion. Someone who looks from straight above sees only a dot, and hardly any motion at all.",
      "Light needs a motion that goes across your line of sight. The same charge that sends a bright flash to the side sends nothing along its own line. Its magnetic field also runs in rings around that line, and on the line itself it is zero.",
    ],
    fix: "Draw the source, the direction of its motion, and the line to you. Ask what you see of the motion from where you stand.",
    always: "First draw the line from the source to you.",
  },
  {
    id: "like-a-hose", habit: "picture", name: "An aerial sends where it points",
    thinking: "A garden hose, a flashlight and a finger all send or show the way they point. An aerial looks like a stick that points at something, so it should send that way.",
    why: [
      "Shake a rope that is tied to a post. Your hand goes up and down, and the wave runs away level, at a right angle to the motion of the hand. It does not run up into the sky, where the hand was pointing.",
      "In an aerial charges run up and down the rod. What counts is how much of this you see going sideways. From straight above you see them come and go along your line of sight, and that makes no wave.",
    ],
    fix: "Ask which way the charges move in the rod. The strongest wave goes out at a right angle to that.",
    always: "The wave goes out sideways from the motion.",
  },
  {
    id: "wrong-share", habit: "direction", name: "Took the wrong share of an arrow",
    thinking: "You knew that directions matter here, and that not everything counts in full. But then the whole arrow went in, or the part across in place of the part along the line, or two arrows were put together at the wrong angle.",
    why: [
      "Try the two extreme cases. For a charge that flies straight across your view, no part of its speed points at you, so the factor 1 − u/c must be exactly 1. For one that comes straight at you, all of it does.",
      "With the light of an aerial it is the other way around: there the part across counts. If your formula gives light straight above the rod, the two shares were exchanged.",
    ],
    fix: "Say first which part is needed. The gathering factor needs the part along the line to you. Light needs the part across it. If two arrows go together, look at their angle: opposite ones are subtracted, and a right angle calls for Pythagoras.",
    always: "Along the line for the factor, across it for light.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Let it go with the wrong power",
    thinking: "Three pieces, three powers of the distance, and energies that go with squares: it is easy to pick up one power and use it for something else.",
    why: [
      "Compare the pieces at twice the distance. The first is 8 times weaker, the second 4 times, the wave 2 times. So against the wave the first has lost a factor of 4, not of 8.",
      "Energy goes with the square of the field. Half the field brings a quarter of the energy, because half times half is a quarter. If you use one power for the field and its energy alike, one of them must be wrong.",
    ],
    fix: "Write down each thing with its power, such as 1/r³ and 1/r. Then divide the two, and only then put in numbers.",
    always: "Write the powers down first, then divide.",
  },
  {
    id: "factor-is-charge", habit: "cause", name: "Took the factor for more charge",
    thinking: "In the formula the factor stands right beside q. So either the charge has really grown, like the mass of something fast, or, since charge cannot grow, the factor must be a mere trick of the calculation.",
    why: [
      "Heat a piece of iron until it glows. Its electrons race about faster than before, and the nuclei hardly move. If charge grew with speed, hot iron would be strongly charged and would pull at your hair. It stays neutral.",
      "And yet the factor is real. When you overtake a convoy of trucks, you drive beside it over more meters of road than the convoy is long. The trucks have not grown. You stayed with them longer. In the same way the news that reaches you now has run along inside the moving charge.",
    ],
    fix: "Keep the charge as it is. The factor tells over how long a stretch its news was gathered, and it does change what you measure.",
    always: "The charge stays the same. The news is gathered for longer.",
  },
  {
    id: "plain-coulomb", habit: "limits", name: "Used the plain law for rest",
    thinking: "q/(4πε₀ r) has worked in so many lessons. With a moving charge it seems enough to take care of the distance, the old one or the present one, and to leave the law as it is.",
    why: [
      "The law was found with charges that sit still. Test it with a charge that comes straight at you at half the speed of light. With the old distance the voltage is half of what is measured. The news runs along with the charge and is gathered for twice as long.",
      "The present distance does work for this voltage straight ahead. But to the side it fails, and for the field it fails ahead as well as to the side. Next to a fast charge the field is stronger than Coulomb's, and ahead of it weaker.",
    ],
    fix: "Ask whether the charge moved when the news left it. If so, use r (1 − u/c) with the old distance, or for steady motion √(x² + (1 − v²/c²) s²) with the present place.",
    always: "Did it move when the news left? Then the plain law is not enough.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Mixed up coming and going, or earlier and later",
    thinking: "Toward you and away from you look the same in the numbers, and so do earlier and later. The size is the same, and only a sign tells the two apart.",
    why: [
      "On the highway a truck that you overtake stays beside you for a long time. One that comes toward you is past in a moment. If both took equally long, you would not have to look so carefully before you pass someone.",
      "A charge that comes at you runs along with its own news, so more is gathered and the voltage is higher. One that goes away meets the news head-on, and the voltage is lower. If your number says the opposite, the sign has slipped. With times it is the same: news from farther away took longer, so it must have set out earlier.",
    ],
    fix: "Before you calculate, say which way the answer must go. A charge that comes closer: more than at rest. One that goes away: less. News from farther away: sent earlier.",
    always: "Coming makes it more, going makes it less. Farther means sent earlier.",
  },
  {
    id: "motion-makes-light", habit: "change", name: "What moves, shines",
    thinking: "In lamps and aerials electrons move, and light comes out. So it seems that moving charges, or at least moving electrons, send out light all the time.",
    why: [
      "Ride along beside a charge that moves steadily. For you it lies still, and a charge at rest does not shine. Whether there is light cannot depend on who looks. So a charge in steady motion does not shine for anyone.",
      "In an aerial the electrons do not just move. They turn around, millions of times a second. In a lamp they are jolted by the hot atoms. Every change of speed or direction shakes a piece of field loose.",
    ],
    fix: "Do not ask whether it moves. Ask whether its speed or its direction changes.",
    always: "Not motion, but a change of motion, makes light.",
  },
  {
    id: "from-where-seen", habit: "picture", name: "The field points from the old place",
    thinking: "You see the charge where it was, because light comes from there. The field is old news as well, so it should point from the same place.",
    why: [
      "For a charge that moves steadily it would be odd. Someone riding along finds the field pointing straight from the charge, where it is. A small charge beside it is pushed straight away from it, not from some place it has left behind.",
      "The news holds more than a place. It says where the charge was and also how fast it was going. The second piece of the law adds the way it must have gone since. Light tells you about the past. The field tells you where the charge would be now.",
    ],
    fix: "Take the old place and the old speed, and let the charge run on steadily until now. From there the field points, whether the charge is really there or not.",
    always: "Old place plus old speed times the delay: from there it points.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned a rule upside down",
    thinking: "The right numbers were there, and then you multiplied where the rule divides, or the other way around. With such unusual sizes nothing warns you that it went wrong.",
    why: [
      "Take an extreme case. Something ten times farther away must send its news later, not sooner. And if a charge comes at you at nearly the speed of light, 1 − u/c is nearly zero, and dividing by it gives something huge, as it should.",
      "The units help as well. Meters divided by meters in a billionth of a second gives billionths of a second. Meters times that speed gives nothing you could name.",
    ],
    fix: "Say in words what must happen when one number gets very large. Then look at whether your formula does it.",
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
        question: `Mars is ${million} million km away today. ${both ? `The control room sends a question to ${who}, and the answer comes back without delay. After how many minutes does it arrive?` : `The control room sends an order to ${who}. After how many minutes does it get there?`} Radio waves go 300,000 km in a second.`,
        right: { value, why: `One way takes ${million} million / 300,000 = ${num(way * 60)} s, or ${way} minutes.${both ? ` There and back is ${value} minutes.` : ""}` },
        wrong: [
          { value: both ? way : 2 * way, why: both ? "That is one way only. The answer has to come back over the same distance." : "That counts the way back too. The order only has to get there.", mistake: "one-part-only", work: [both ? `${num(way * 60)} / 60 = ${way}` : `2 × ${way} = ${2 * way}`] },
          { value: value * 60, why: "That is the time in seconds. The question asks for minutes.", mistake: "one-part-only", work: [`${both ? "2 × " : ""}${million} million / 300,000 = ${num(value * 60)}`] },
          { value: 0, why: "Radio is fast, but Mars is very far. No news travels faster than light, and light needs minutes for this.", mistake: "at-once", work: ["Radio is there at once."] },
        ],
        typed: { unit: "minutes", hint: "Distance divided by the speed gives seconds. Then turn them into minutes." },
        solution: [`One way: ${million},000,000 km / 300,000 km/s = ${num(way * 60)} s.`, `That is ${num(way * 60)} / 60 = ${way} minutes.`, both ? `There and back: 2 × ${way} = ${value} minutes.` : "The order goes one way only, so that is the answer."],
        sense: "The distance to Mars changes from about 3 to 22 light-minutes. That is why rovers must find their way around a rock by themselves.",
        proof: () => { let gone = 0, t = 0; const goal = (both ? 2 : 1) * million * 1e6; while (gone < goal - 1) { gone += 3e5 * 6; t += 0.1; } return t; },
      };
    }
    if (kind === 1) {
      const km = r.pick([6, 9, 12, 15, 18, 24, 30, 36, 45, 60, 75, 90, 120]), t = (2 * km) / C, thing = r.pick(km > 30 ? ["an airplane", "a rain cloud"] : ["an airplane", "a rain cloud", "a ship", "a helicopter"]), back = r.chance(0.5);
      if (back) return {
        question: `A radar sends out a pulse and hears its echo from ${thing} ${num(t)} millionths of a second later. How far away is it, in kilometers? Radio waves go 0.3 km in a millionth of a second.`,
        right: { value: km, why: `The pulse went 0.3 × ${num(t)} = ${2 * km} km in all, there and back. So it is ${km} km away.` },
        wrong: [
          { value: 2 * km, why: "That is the whole way of the pulse, there and back. The distance is half of it.", mistake: "one-part-only", work: [`0.3 × ${num(t)} = ${2 * km} km`] },
          { value: t / C / 2, why: "You divided by the speed. In a longer time the pulse gets farther, so the time has to be multiplied.", mistake: "upside-down", work: [`${num(t)} / 0.3 = ${num(t / C)}`, `Half of it: ${num(t / C / 2)}`] },
        ],
        typed: { unit: "km", hint: "How far does the pulse run in that time? And which part of this is the way there?" },
        solution: [`In ${num(t)} millionths of a second the pulse runs 0.3 × ${num(t)} = ${2 * km} km.`, `That is there and back. So the distance is ${2 * km} / 2 = ${km} km.`],
        sense: `A millionth of a second of waiting means 150 m of distance. That is how a radar measures.`,
        proof: () => { let out = 0, clock = 0; while (clock < t / 2 - 1e-6) { out += C; clock += 1; } return out - C * (clock - t / 2); },
      };
      return {
        question: `A radar sends a pulse toward ${thing} ${km} km away. After how many millionths of a second does the echo come back? Radio waves go 0.3 km in a millionth of a second.`,
        right: { value: t, why: `There and back is ${2 * km} km, and ${2 * km} / 0.3 = ${num(t)}.` },
        wrong: [
          { value: t / 2, why: "Then the pulse has only just got there. The echo still has the whole way back.", mistake: "one-part-only", work: [`${km} / 0.3 = ${num(t / 2)}`] },
          { value: 2 * km * C, why: "You multiplied by the speed. A distance divided by a speed gives a time.", mistake: "upside-down", work: [`${2 * km} × 0.3 = ${num(2 * km * C)}`] },
        ],
        typed: { unit: "millionths of a second", hint: "The pulse has to go there and come back." },
        solution: [`The pulse goes ${km} km there and ${km} km back, ${2 * km} km in all.`, `${2 * km} / 0.3 = ${num(t)} millionths of a second.`],
        sense: "Less than a thousandth of a second. So a radar can send the next pulse soon after.",
        proof: () => { let gone = 0, clock = 0; while (gone < 2 * km - 1e-6) { gone += C / 10; clock += 0.1; } return clock; },
      };
    }
    const d = r.pick([0.9, 1.5, 1.8, 2.4, 3, 3.6, 4.5, 6, 7.5, 9, 12, 15, 18, 24, 30]), t = d / C, start = r.chance(0.5) ? 0 : 5 * r.int(1, 8), what = r.pick(["A charged ball", "A charge at the tip of an aerial", "A charged rod", "A small charge in a vacuum tube"]);
    return {
      question: `${what} is ${d} m away from your instrument and lies still. At time ${start} it is suddenly pulled aside. At what time, in ${NS}, does your instrument notice? Light goes 0.3 m in a billionth of a second.`,
      right: { value: start + t, why: `The news needs ${d} / 0.3 = ${num(t)} ${NS}.${start ? ` It set out at ${start}, so it arrives at ${num(start + t)}.` : ""}` },
      wrong: [
        ...(start ? [{ value: start, why: "That is when the ball is pulled. The push of a charge is news like any other, and it still has to get to you.", mistake: "at-once", work: ["The force is there at the same moment."] }, { value: t, why: `That is how long the news travels. It set out only at time ${start}.`, mistake: "one-part-only", work: [`${d} / 0.3 = ${num(t)}`] }] : [{ value: 0, why: "The push of a charge is news like any other. It needs its time to get to you.", mistake: "at-once", work: ["The force is there at the same moment."] }, { value: 2 * t, why: "That would be there and back. Nothing has to go back here.", mistake: "one-part-only", work: [`2 × ${num(t)} = ${num(2 * t)}`] }]),
        { value: start + d * C, why: "You multiplied the distance by the speed. A distance divided by a speed gives a time.", mistake: "upside-down", work: [`${d} × 0.3 = ${num(d * C)}`, ...(start ? [`${start} + ${num(d * C)} = ${num(start + d * C)}`] : [])] },
      ],
      typed: { unit: NS, hint: "How long does light need for the distance?" },
      solution: [`Until the news arrives, the instrument feels the charge where it was.`, `The news runs ${d} m at 0.3 m in a billionth of a second: ${d} / 0.3 = ${num(t)}.`, `It set out at time ${start}, so it arrives at time ${num(start + t)}.`],
      sense: "In a room these delays are far too short to feel. For a computer that counts in billionths of a second they matter.",
      proof: () => solve((clock) => C * (clock - start) - d, start, start + 1000),
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2), r1 = 1.5 * r.int(1, 8), r2 = r1 + 1.5 * r.int(1, 12), late = (r2 - r1) / C;
    if (kind === 0) {
      const opposite = r.chance(0.35), thing = r.pick(["two small charged balls", "two charged rods", "two little aerials"]);
      return {
        question: `You stand ${opposite ? "between" : "in line with"} ${thing}, one ${num(r1)} m away and the other ${num(r2)} m away${opposite ? " on the opposite side" : ""}. The voltage you measure now is made of old news of both. How much older is the news of the far one, in ${NS}? Light goes 0.3 m in a billionth of a second.`,
        right: { value: late, why: `The news of the far one has ${num(r2)} − ${num(r1)} = ${num(r2 - r1)} m more to go, and ${num(r2 - r1)} / 0.3 = ${num(late)}.` },
        wrong: [
          { value: r2 / C, why: "That is the age of the far one's news. The near one's news is not fresh either. Only the difference is asked.", mistake: "one-part-only", work: [`${num(r2)} / 0.3 = ${num(r2 / C)}`] },
          { value: (r1 + r2) / C, why: opposite ? "You added the distances because the two lie on opposite sides. But each piece of news comes straight to you, and only its own distance counts." : "You added the two distances. But the two pieces of news run side by side in time, not one after the other.", mistake: "one-part-only", work: [`${num(r1)} + ${num(r2)} = ${num(r1 + r2)} m`, `${num(r1 + r2)} / 0.3 = ${num((r1 + r2) / C)}`] },
          { value: (r2 - r1) * C, why: "You multiplied by the speed. A distance divided by a speed gives a time.", mistake: "upside-down", work: [`${num(r2 - r1)} × 0.3 = ${num((r2 - r1) * C)}`] },
        ],
        typed: { unit: NS, hint: "How old is each piece of news? Then take the difference." },
        solution: [`The near one's news is ${num(r1)} / 0.3 = ${num(r1 / C)} ${NS} old.`, `The far one's news is ${num(r2)} / 0.3 = ${num(r2 / C)} ${NS} old.`, `The difference is ${num(r2 / C)} − ${num(r1 / C)} = ${num(late)} ${NS}.`],
        sense: "So in one reading of your meter two different moments are mixed. With many charges it is a whole crowd of moments.",
        proof: () => { const left = (d: number) => solve((t) => d + C * t, -1e4, 0); return left(r1) - left(r2); },
      };
    }
    if (kind === 1) {
      const say = (which: string, n: number) => `The ${which} one, ${ns(n)} earlier`, thing = r.pick(["Two lamps", "Two sparks", "Two aerials"]);
      return {
        question: `${thing} are ${num(r1)} m and ${num(r2)} m away from you. You see both of them flash at exactly the same moment. Which one really flashed first? Light goes 0.3 m in a billionth of a second.`,
        right: { text: say("far", late), value: `far ${num(late)}`, why: `Its light had ${num(r2 - r1)} m more to go. To arrive together with the other it had to set out ${num(r2 - r1)} / 0.3 = ${num(late)} ${NS} earlier.` },
        wrong: [
          { text: "Neither, they flashed together", value: "together", why: "What you see together did not happen together. The light of the far one was longer on its way.", mistake: "at-once" },
          { text: say("near", late), value: `near ${num(late)}`, why: "The near one's light had the shorter way. If it had set out first, you would have seen it first.", mistake: "lost-sign" },
          { text: say("far", r2 / C), value: `far ${num(r2 / C)}`, why: "That is how long the light of the far one traveled. The light of the near one traveled for a while too.", mistake: "one-part-only", work: [`${num(r2)} / 0.3 = ${num(r2 / C)}`] },
        ],
        solution: ["Go back from the moment when you see them.", `The light of the near one set out ${num(r1)} / 0.3 = ${num(r1 / C)} ${NS} before.`, `The light of the far one set out ${num(r2)} / 0.3 = ${num(r2 / C)} ${NS} before.`, `So the far one flashed ${num(r2 / C)} − ${num(r1 / C)} = ${num(late)} ${NS} earlier.`],
        sense: "It is the same with the stars. Two of them side by side in the sky may show you news from quite different centuries.",
        proof: () => { const seen = 1000, a = solve((t) => t + r1 / C - seen, 0, seen), b = solve((t) => t + r2 / C - seen, 0, seen); return `${b < a ? "far" : "near"} ${num(round(Math.abs(a - b), 6))}`; },
      };
    }
    const wait = 5 * r.int(1, 12), farFirst = r.chance(0.5), a = farFirst ? r2 : r1, b = farFirst ? r1 : r2, value = wait + b / C - a / C;
    if (value < 3) return null;
    return {
      question: `Lamp A is ${num(a)} m away from you, lamp B ${num(b)} m. A flashes at time 0, and B flashes ${ns(wait)} later. How much later do you see the flash of B than that of A, in ${NS}? Light goes 0.3 m in a billionth of a second.`,
      right: { value, why: `You see A at ${num(a / C)} and B at ${wait} + ${num(b / C)} = ${num(wait + b / C)}. The difference is ${num(value)}.` },
      wrong: [
        { value: wait, why: "That is how much later B really flashed. The two flashes also have different ways to go.", mistake: "at-once", work: [`B comes ${wait} later than A.`] },
        ...(wait - b / C + a / C > 0 ? [{ value: wait - b / C + a / C, why: `The difference of the ways went in with the wrong sign. The light of B has the ${farFirst ? "shorter" : "longer"} way, so that ${farFirst ? "makes up for some of" : "comes on top of"} the ${wait} it was late.`, mistake: "lost-sign", work: [`${wait} − (${num(b / C)} − ${num(a / C)}) = ${num(wait - b / C + a / C)}`] }] : []),
        { value: wait + b / C, why: "That is when you see B. You see A at some time after 0 as well, so take the difference.", mistake: "one-part-only", work: [`${wait} + ${num(b / C)} = ${num(wait + b / C)}`] },
      ],
      typed: { unit: NS, hint: "Work out for each lamp when you see it: when it flashed, plus how long its light needs." },
      solution: [`A flashes at 0, and its light needs ${num(a)} / 0.3 = ${num(a / C)}. You see it at time ${num(a / C)}.`, `B flashes at ${wait}, and its light needs ${num(b)} / 0.3 = ${num(b / C)}. You see it at time ${num(wait + b / C)}.`, `So B comes ${num(wait + b / C)} − ${num(a / C)} = ${num(value)} ${NS} after A.`],
      sense: farFirst ? "The light of A had the longer way, so what you see is squeezed together." : "The light of B had the longer way as well, so what you see is stretched apart.",
      proof: () => { let clock = 0, seenA = -1, seenB = -1; while (seenB < 0 || seenA < 0) { clock += 0.05; if (seenA < 0 && C * clock >= a - 1e-9) seenA = clock; if (seenB < 0 && C * (clock - wait) >= b - 1e-9) seenB = clock; } return seenB - seenA; },
    };
  }
  if (r.chance(0.6)) {
    const spots = r.some([1.5, 3, 4.5, 9] as const, 2), before = [r.pick([1, 2, 3, 4]), r.pick([1, 2, 3, 4, 6])], after = [r.pick([-2, -1, 0, 5, 6, 8]), r.pick([-4, -2, 0, 5, 8, 10])], when = [5 * r.int(0, 4), 5 * r.int(0, 4)], delay = spots.map((d) => d / C), arrive = delay.map((d, i) => round(when[i] + d));
    const t = round(Math.min(...arrive) + r.pick([1, 2, 3, 4, 6]));
    if (t >= Math.max(...arrive) || t <= Math.max(...when)) return null;
    const known = arrive.map((a) => t > a), part = (i: number, now: boolean) => volts(now ? after[i] : before[i], spots[i]), value = part(0, known[0]) + part(1, known[1]), all = part(0, true) + part(1, true), none = part(0, false) + part(1, false), swapped = part(0, !known[0]) + part(1, !known[1]), say = (n: number) => `${num(n)} V`;
    return {
      question: `Ball A is ${spots[0]} m from you and ball B ${spots[1]} m. They carry ${before[0]} and ${before[1]} billionths of a coulomb. At time ${when[0]} the charge of A is changed to ${num(after[0])}, and at time ${when[1]} that of B to ${num(after[1])} billionths. What voltage do you find at time ${num(t)}? Times are in ${NS}, light goes 0.3 m in one of them, and a billionth of a coulomb makes 9 V at 1 m.`,
      right: { text: say(value), value, why: `The news of ${known[0] ? "A" : "B"} arrived at ${num(known[0] ? arrive[0] : arrive[1])}, that of ${known[0] ? "B" : "A"} comes only at ${num(known[0] ? arrive[1] : arrive[0])}. So you feel ${num(known[0] ? after[0] : before[0])} from A and ${num(known[1] ? after[1] : before[1])} from B: ${num(part(0, known[0]))} ${plus(part(1, known[1]))} = ${num(value)} V.` },
      wrong: [
        { text: say(all), value: all, why: "By then both balls have been changed, that is true. But the news of one of them has not reached you yet.", mistake: "at-once", work: [`${num(part(0, true))} ${plus(part(1, true))} = ${num(all)} V`] },
        { text: say(none), value: none, why: "You took the old charge for both. The news of one change has already arrived.", mistake: "one-part-only", work: [`${num(part(0, false))} ${plus(part(1, false))} = ${num(none)} V`] },
        { text: say(swapped), value: swapped, why: "The wrong one of the two was changed. Work out for each ball by itself when its news arrives.", mistake: "one-part-only", work: [`${num(part(0, !known[0]))} ${plus(part(1, !known[1]))} = ${num(swapped)} V`] },
      ],
      solution: [`News of A: changed at ${when[0]}, on its way for ${spots[0]} / 0.3 = ${num(delay[0])}, so it arrives at ${num(arrive[0])}.`, `News of B: changed at ${when[1]}, on its way for ${spots[1]} / 0.3 = ${num(delay[1])}, so it arrives at ${num(arrive[1])}.`, `At time ${num(t)} you know the ${known[0] ? "new" : "old"} charge of A and the ${known[1] ? "new" : "old"} charge of B.`, `A gives 9 × ${known[0] && after[0] < 0 ? `(${num(after[0])})` : num(known[0] ? after[0] : before[0])} / ${spots[0]} = ${num(part(0, known[0]))} V, and B gives 9 × ${known[1] && after[1] < 0 ? `(${num(after[1])})` : num(known[1] ? after[1] : before[1])} / ${spots[1]} = ${num(part(1, known[1]))} V.`, `Together that is ${num(part(0, known[0]))} ${plus(part(1, known[1]))} = ${num(value)} V.`],
      sense: `At time ${num(Math.max(...arrive))} the last news arrives, and the voltage jumps to ${num(all)} V.`,
      // Another way: each ball sends its charge outward on a wave, moment by moment. Look which piece of the wave is at your place now.
      proof: () => { let sum = 0; for (let i = 0; i < 2; i++) { let best = Infinity, q = 0; for (let sent = -50; sent <= t; sent += 0.25) { const at = C * (t - sent), off = Math.abs(at - spots[i]); if (off < best) { best = off; q = sent + 0.01 >= when[i] ? after[i] : before[i]; } } sum += (9 * q) / spots[i]; } return sum; },
    };
  }
  const f = r.pick([20, 25, 30, 40, 50, 60, 75, 100, 120, 150]), long = 300 / f, share = r.pick([1 / 12, 1 / 8, 1 / 6, 1 / 4, 1 / 3, 3 / 8, 5 / 12, 1 / 2, 2 / 3, 3 / 4]), gap = round(long * share, 5), r1 = round(r.pick([10, 20, 30, 40, 50]) + 0, 4), deg = 360 * share;
  if (Math.abs(gap - round(gap, 3)) > 1e-9) return null;
  return {
    question: `Two aerials shake exactly in step at ${f} MHz. One is ${r1} m from you, the other ${num(r1 + gap, 5)} m. By how many degrees of a cycle does the wave of the far one run behind when both reach you? Take c = 300 million m/s.`,
    right: { value: deg, why: `The waves are 300 / ${f} = ${num(long)} m long. The extra ${num(gap)} m are ${num(gap / long)} of a wave, and that times 360° is ${num(deg)}°.` },
    wrong: [
      { value: 0, why: "They shake in step, but their news is not equally old. The far one's news left earlier in the cycle.", mistake: "at-once", work: ["In step there, in step here."] },
      { value: (gap / long) * 100, why: "That is the share of a cycle in percent. A whole cycle has 360 degrees.", mistake: "one-part-only", work: [`${num(gap)} / ${num(long)} = ${num(gap / long)}, or ${num((gap / long) * 100)} in a hundred`] },
      { value: 360 - deg, why: "You counted the rest of the cycle. The far one's news is older by the extra way, and that is this share of a cycle and not the rest.", mistake: "lost-sign", work: [`360 − ${num(deg)} = ${num(360 - deg)}`] },
    ],
    typed: { unit: "°", hint: "How long is one wave? Which share of it is the extra distance?" },
    solution: [`One wave is 300 / ${f} = ${num(long)} m long.`, `The far aerial is ${num(gap)} m farther away, so its news is older by the time light needs for ${num(gap)} m.`, `Counted in waves that is ${num(gap)} / ${num(long)} = ${num(gap / long)} of a cycle.`, `A cycle is 360°, so ${num(gap / long)} × 360° = ${num(deg)}°.`],
    sense: deg === 180 ? "Half a cycle: one has its crest where the other has its trough, and they nearly cancel." : "Move a little, and the difference changes. That is how two aerials make strong and weak directions.",
    // Another way: follow the clock. How far did the source turn in the extra time?
    proof: () => { const early = gap / 3e8; let turn = 0; for (let i = 0; i < 1000; i++) turn += (early / 1000) * f * 1e6; return turn * 360; },
  };
}

/** The pieces that fall as 1/r³, 1/r² and 1/r. */
function pieces(r: Random, level: Level): Made | null {
  if (level === 1) {
    const [who, list] = r.pick([["An FM station", [88, 92, 95, 100, 104, 108]], ["A walkie-talkie", [27, 40, 145, 446]], ["A phone", [700, 800, 900, 1800, 2100]], ["A wireless router", [2400, 5000]], ["A short-wave station", [6, 7.5, 9.6, 12, 15]], ["A television mast", [200, 480, 600]], ["A garage door opener", [315, 433]], ["A payment card reader", [13.6]]] as const), f = r.pick(list), long = 300 / f, d = long / (2 * Math.PI), cm = d < 1, unit = cm ? "cm" : "m", k = cm ? 100 : 1;
    if (r.chance(0.65)) return {
      question: `${who} works at ${num(f)} MHz, so its waves are ${num(long * k)} ${unit} long. At what distance from a tiny aerial of this frequency are the three pieces of the electric field equally strong, in ${cm ? "centimeters" : "meters"}?`,
      right: { value: d * k, why: `They are equal at the wavelength divided by 2π: ${num(long * k)} / 6.283 = ${num(d * k)} ${unit}.` },
      wrong: [
        { value: long * k, why: "That is a whole wavelength. There the wave is already far stronger than the other two pieces. Divide by 2π.", mistake: "one-part-only", work: [`${num(long * k)} ${unit}, one wavelength`] },
        { value: long * 2 * Math.PI * k, why: "You multiplied by 2π. The place where the pieces are equal lies well within the first wavelength.", mistake: "upside-down", work: [`${num(long * k)} × 6.283 = ${num(long * 2 * Math.PI * k)}`] },
        { value: (long / 2) * k, why: "Half a wavelength is a good guess, but it is not the place. The number that comes out is the wavelength divided by 2π, about a sixth.", mistake: "one-part-only", work: [`${num(long * k)} / 2 = ${num((long / 2) * k)}`] },
      ],
      typed: { unit, hint: "The wavelength divided by 2π, so by about 6.28." },
      solution: ["From each piece to the next there comes a factor 2π r / wavelength.", "The three are equal where this factor is 1, so at r = wavelength / 2π.", `${num(long * k)} / 6.283 = ${num(d * k)} ${unit}.`],
      sense: d < 0.1 ? "So nearly everything you do with this aerial happens in its wave zone." : d < 5 ? "Within an arm's length or a few steps the ordinary dipole field rules, and beyond it the wave." : "So even a few steps from this aerial you are still in its near zone.",
      // Another way: write down the sizes for a charge that shakes at this frequency, and look for the place where the first equals the third.
      proof: () => { const w = 2 * Math.PI * f * 1e6; return k * solve((x) => (w * w) / (9e16 * x) - 1 / x ** 3, 1e-4, 1e4); },
    };
    const at = r.pick([2, 3, 4, 5, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60]), big = r.chance(0.4), word = big ? "m" : "cm";
    return {
      question: `You measure around a tiny aerial. The pieces that fall as 1/r³, as 1/r² and as 1/r are all equally strong at ${at} ${word}. How long are its waves, in ${big ? "meters" : "centimeters"}?`,
      right: { value: at * 2 * Math.PI, why: `This happens at the wavelength divided by 2π. So the wavelength is ${at} × 6.283 = ${num(at * 2 * Math.PI)} ${word}.` },
      wrong: [
        { value: at / (2 * Math.PI), why: "You divided by 2π. But the place lies within the first wavelength, so the wave must be longer than this distance.", mistake: "upside-down", work: [`${at} / 6.283 = ${num(at / (2 * Math.PI))}`] },
        { value: at, why: `${at} ${word} is where the pieces are equal. The wavelength is 2π times as long.`, mistake: "one-part-only", work: [`${at} ${word}`] },
        { value: 2 * at, why: "Half a wavelength would be a guess. The true factor is 2π, about 6.3.", mistake: "one-part-only", work: [`2 × ${at} = ${2 * at}`] },
      ],
      typed: { unit: word, hint: "The pieces are equal at the wavelength divided by 2π." },
      solution: ["The three pieces are equal at r = wavelength / 2π.", `So the wavelength is 2π r = 6.283 × ${at} = ${num(at * 2 * Math.PI)} ${word}.`],
      sense: `The frequency is then 300 million / ${num(big ? at * 2 * Math.PI : (at * 2 * Math.PI) / 100)} = ${num(300 / (big ? at * 2 * Math.PI : (at * 2 * Math.PI) / 100))} million a second.`,
      proof: () => solve((long) => ((2 * Math.PI * at) / long) ** 2 - 1, at, at * 100),
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2), k = r.pick([2, 3, 4, 5, 6, 8, 10, 20]);
    if (kind === 0) {
      const far = r.chance(0.5), d = r.pick([5, 10, 15, 20, 30, 50, 80]), at = far ? d * k : d / k;
      if (!far && Math.abs(round(at, 3) - at) > 1e-9) return null;
      return {
        question: `Around a tiny aerial the three pieces of the electric field are equal at ${d} cm. Now go to ${num(at)} cm. How many times stronger is the ${far ? "wave, which falls as 1/r, than the piece that falls as 1/r³" : "piece that falls as 1/r³ than the wave, which falls as 1/r"}?`,
        right: { value: k * k, why: `${far ? `You are ${times(k)} as far out` : `You are at 1/${k} of the distance`}. The two pieces differ by r², so their ratio changes by a factor of ${k}² = ${k * k}.` },
        wrong: [
          { value: k, why: `That is the ratio of two neighbors, such as the middle piece and the wave. From 1/r³ to 1/r there are two steps.`, mistake: "wrong-power", work: [`${num(far ? at : d)} / ${num(far ? d : at)} = ${k}`] },
          { value: k ** 3, why: `By that much the first piece itself changes. But the wave changes too, by ${k}. Only what is left between them counts.`, mistake: "wrong-power", work: [`${k}³ = ${num(k ** 3)}`] },
          { value: 1, why: `They are equal at ${d} cm only. At every other distance one of them wins.`, mistake: "one-part-only", work: ["They are equal."] },
        ],
        typed: { unit: "times", hint: "Divide 1/r by 1/r³. With which power of r does the ratio go?" },
        solution: ["Write the powers down: the first piece goes as 1/r³ and the wave as 1/r.", `Their ratio goes as r². At ${d} cm it is 1.`, far ? `${num(at)} cm is ${times(k)} as far, so the ratio is ${k}² = ${k * k} in favor of the wave.` : `${num(at)} cm is ${d} / ${k}, so the ratio is ${k}² = ${k * k} in favor of the first piece.`],
        sense: far ? "Out there you can forget the ordinary dipole field. What you receive is light." : "So close in it is hardly a wave at all. It is more like one coil of a transformer next to the other.",
        proof: () => { const first = (x: number) => (d / x) ** 3, wave = (x: number) => d / x; return far ? wave(at) / first(at) : first(at) / wave(at); },
      };
    }
    if (kind === 1) {
      const f = r.pick([5, 10, 15, 20, 30, 50, 60, 100, 150]), at = r.pick([0.3, 0.5, 1, 2, 3, 5, 6, 10, 15, 20]), long = 300 / f, x = (2 * Math.PI * at) / long, wave = x > 1, value = wave ? x : 1 / x;
      if (value < 1.3 || value > 60) return null;
      return {
        question: `A tiny aerial sends at ${f} MHz. You measure its magnetic field ${at} m away. It has two pieces, p′/r² and p″/(c r). How many times larger is the ${wave ? "second one, the wave," : "first one, the field of a plain current,"} than the other? Compare the largest values. In a steady swing p″ is 2π × frequency times p′. Take c = 300 million m/s.`,
        right: { value, why: `The ratio of the second to the first is 2π r / wavelength = 6.283 × ${at} / ${num(long)} = ${num(x)}.${wave ? "" : ` The first is larger, by 1 / ${num(x)} = ${num(value)}.`}` },
        wrong: [
          { value: value * value, why: "You went two steps. That is the ratio between the first and the third piece of the electric field. In B there is only one step.", mistake: "wrong-power", work: [`${num(value)}² = ${num(value * value)}`] },
          { value: wave ? at / long : long / at, why: "The 2π is missing. In a steady swing p″ is not frequency times p′, but 2π times that.", mistake: "one-part-only", work: [wave ? `${at} / ${num(long)} = ${num(at / long)}` : `${num(long)} / ${at} = ${num(long / at)}`] },
          { value: 1 / value, why: `The fraction is upside down. ${wave ? "Far out" : "Close in"} the ${wave ? "wave" : "first piece"} must win.`, mistake: "upside-down", work: [`${num(1 / value)}`] },
        ],
        typed: { unit: "times", hint: "Divide the second piece by the first. The p′ drops out, and 2π × frequency × r / c is left." },
        solution: ["Divide: [p″/(c r)] / [p′/r²] = (p″/p′) × r/c.", "In a steady swing p″/p′ = 2π × frequency, so the ratio is 2π × frequency × r/c, or 2π r / wavelength.", `The wave is 300 / ${f} = ${num(long)} m long: 6.283 × ${at} / ${num(long)} = ${num(x)}.`, wave ? `So the wave is ${num(value)} times as large.` : `So the first piece is 1 / ${num(x)} = ${num(value)} times as large.`],
        sense: `The two are equal at ${num(long / (2 * Math.PI))} m, and you are ${wave ? "farther out" : "closer in"}. So it must be the ${wave ? "wave" : "first piece"} that wins.`,
        // Another way: let p′ swing, and take the largest values of p′/r² and p″/(c r) with p″ as the slope of p′ in time.
        proof: () => { const swing = (t: number) => Math.sin(2 * Math.PI * f * t), one = 1 / at ** 2, two = slope(swing, 0, 1e-7) / (300 * at); return wave ? two / one : one / two; },
      };
    }
    const who = r.pick(PEOPLE), electric = r.chance(0.5);
    return {
      question: electric
        ? `${who} asks what would happen if news traveled ${times(k)} as fast, with the same rod shaking in the same way. At a fixed place, how many times weaker would the third piece of the electric field, p″/(c² r), become compared with the first, p/r³?`
        : `${who} asks what would happen if news traveled ${times(k)} as fast, with the same rod shaking in the same way. At a fixed place, how many times weaker would the second piece of the magnetic field, p″/(c r), become compared with the first, p′/r²?`,
      right: { value: electric ? k * k : k, why: electric ? `The third piece has c² below the line and the first has no c. So it gets ${k}² = ${k * k} times weaker.` : `The second piece has one more c below the line than the first. So it gets ${k} times weaker.` },
      wrong: [
        { value: 1, why: "The delay does more than shift everything to a later time. The wave piece is made by the delay. With less delay there is less wave.", mistake: "only-late", work: ["Everything only comes sooner."] },
        { value: electric ? k : k * k, why: electric ? "One c comes from the older news, and one more from the rate of change of A. Look again: there is c² below." : "Count the c in the bracket once more. In B there is only one between the two pieces.", mistake: "wrong-power", work: [electric ? `${k}` : `${k}² = ${k * k}`] },
        { value: 1 / (electric ? k * k : k), why: "That would make the wave stronger. But c stands below the line, so faster news means less wave.", mistake: "upside-down" },
      ],
      typed: { unit: "times", hint: "Where does c stand in the two pieces?" },
      solution: ["Neither p nor its rates of change depend on c, for the rod shakes as before. The distance is the same too.", electric ? "The first piece, p/r³, has no c. The third, p″/(c² r), has c² below the line." : "The first piece, p′/r², has no c in the bracket. The second, p″/(c r), has one c below the line.", `So with c ${times(k)} as large the ratio shrinks by a factor of ${electric ? `${k}² = ${k * k}` : `${k}`}.`],
      sense: "If news took no time at all, c would be endless and the wave would be gone. Light exists because news is slow.",
      proof: () => { const share = (c: number) => (electric ? 1 / (c * c) : 1 / c); return share(1) / share(k); },
    };
  }
  if (r.chance(0.65)) {
    const third = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20]), k = r.pick([0.5, 1, 2, 3, 4, 5]), second = third / k, first = third / (k * k), all = Math.hypot(first - third, second);
    if (Math.abs(round(first, 4) - first) > 1e-9 || first < 0.05) return null;
    return {
      question: `At your place beside a steadily shaking rod the three pieces of the electric field reach ${num(first)}, ${num(second)} and ${num(third)} V/m (the pieces with p, p′ and p″). In a steady swing p″ is always opposite to p, and p′ is a quarter of a cycle away from both. How strong does the whole field get?`,
      right: { value: all, why: `The first and the third work against each other: ${num(Math.abs(first - third))} V/m is left. The second is a quarter of a cycle away, so √(${num(Math.abs(first - third))}² + ${num(second)}²) = ${num(all)} V/m.` },
      wrong: [
        { value: first + second + third, why: "You added the three crests. But they do not come at the same moment, and the first and the third even point opposite ways.", mistake: "one-part-only", work: [`${num(first)} + ${num(second)} + ${num(third)} = ${num(first + second + third)} V/m`] },
        { value: Math.hypot(first, second, third), why: "You treated all three as a quarter of a cycle apart. The first and the third are half a cycle apart. They have to be subtracted first.", mistake: "wrong-share", work: [`√(${num(first)}² + ${num(second)}² + ${num(third)}²) = ${num(Math.hypot(first, second, third))} V/m`] },
        { value: Math.max(third, first), why: "That is only the strongest of the three. The others are there as well.", mistake: "one-part-only", work: [`The strongest: ${num(Math.max(third, first))} V/m`] },
        { value: Math.abs(first - third) + second, why: "The first step is right. But what is left and the middle piece are a quarter of a cycle apart, so they go together by Pythagoras.", mistake: "wrong-share", work: [`${num(Math.abs(first - third))} + ${num(second)} = ${num(Math.abs(first - third) + second)} V/m`] },
      ],
      typed: { unit: "V/m", hint: "Draw them as arrows that turn. Two of them point opposite ways, and one stands at a right angle to both." },
      solution: ["Draw each piece as an arrow that turns once in a cycle. Its shadow is the field at each moment.", `The arrows of p and p″ point opposite ways: ${num(first)} − ${num(third)} leaves ${num(Math.abs(first - third))} V/m.`, `The arrow of p′ stands at a right angle to them, with ${num(second)} V/m.`, `The whole arrow is √(${num(Math.abs(first - third))}² + ${num(second)}²) = ${num(all)} V/m long, and that is how strong the field gets.`],
      sense: k === 1 ? "This is the place where all three are equal. The first and the third cancel, and only the middle one is left." : k > 1 ? "You are far out, so the result is not far from the wave alone." : "You are close in, so the first piece leads, and the wave even takes something away from it.",
      // Another way: follow one whole cycle and note the largest value.
      proof: () => { let most = 0; for (let i = 0; i < 20000; i++) { const w = (2 * Math.PI * i) / 20000; most = Math.max(most, first * Math.sin(w) + second * Math.cos(w) - third * Math.sin(w)); } return most; },
    };
  }
  const n = r.pick([2, 3, 4, 5]), start = r.pick([2, 4, 5, 8, 10, 16, 20, 25, 36, 50, 100]), value = start / (n * n), flip = value < 1;
  if (Math.abs(value - 1) < 0.1) return null;
  return {
    question: `At a certain place near a shaking rod the piece with p, which falls as 1/r³, is ${times(start)} as strong as the wave. Now the rod shakes ${times(n)} as fast, just as far to each side. ${flip ? "How many times stronger is the wave than the first piece now, at the same place?" : "How many times stronger than the wave is the first piece now, at the same place?"}`,
    right: { value: flip ? 1 / value : value, why: `The first piece goes with p and stays the same. The wave goes with p″, which grows by ${n}² = ${n * n}. So ${flip ? `the wave now wins, by ${n * n} / ${start} = ${num(1 / value)}` : `the ratio is ${start} / ${n * n} = ${num(value)}`}.` },
    wrong: [
      { value: flip ? start / n > 1 ? start / n : n / start : start / n, why: `You let the wave grow by ${n}. But p″ is the rate of a rate, so the factor comes in twice.`, mistake: "wrong-power", work: [flip && start < n ? `${n} / ${start} = ${num(n / start)}` : `${start} / ${n} = ${num(start / n)}`] },
      { value: start, why: "The first piece stays the same, that is right. But the wave does not.", mistake: "one-part-only", work: ["The rod goes just as far, so nothing changes."] },
      { value: start * n * n, why: "You multiplied. Faster shaking helps the wave, not the first piece.", mistake: "upside-down", work: [`${start} × ${n * n} = ${num(start * n * n)}`] },
    ],
    typed: { unit: "times", hint: "How do p and p″ change when the rod shakes faster over the same distance?" },
    solution: ["The first piece goes with p, the charge times how far it moves. That stays the same.", `The wave goes with p″, which is q times the acceleration. ${capital(times(n))} as fast over the same distance means ${n}² = ${n * n} times the acceleration.`, `So the ratio changes by ${n * n}: ${flip ? `it was ${start} to 1 for the first piece, and is now ${n * n} to ${start} for the wave, or ${num(1 / value)}` : `${start} / ${n * n} = ${num(value)}`}.`],
    sense: "Faster shaking moves the edge of the near zone inward. That is why a small aerial sends well only at high frequencies.",
    // Another way: the edge of the near zone moves in by n. Compare the powers at the old distance.
    proof: () => { const edge = Math.sqrt(start) / n, ratio = edge ** 3 / edge; return flip ? 1 / ratio : ratio; },
  };
}

/** What an upright rod sends in each direction. */
function around(r: Random, level: Level): Made | null {
  if (level === 1) {
    const deg = r.pick([10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 65, 70]), energy = r.chance(0.45), full = energy ? r.pick([0.2, 0.4, 0.5, 0.8, 1, 2]) : r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1]), s = sine(deg), c = Math.abs(cosine(deg)), value = full * (energy ? s * s : s), unit = energy ? "mW/m²" : "V/m";
    return {
      question: `An upright rod is sending. Level with it, some kilometers away, ${energy ? `each square meter gets ${full} mW` : `the field of the wave is ${full} V/m`}. A balloon hangs at the same distance from the rod, but ${deg}° away from the direction straight above it. ${energy ? "How much does a square meter get there" : "How strong is the field there"}, in ${unit}?`,
      right: { value, why: energy ? `The field goes as sin θ and the energy as its square: ${full} × ${num(s)}² = ${num(value)} mW/m².` : `The field goes as sin θ, with θ counted from the rod: ${full} × sin ${deg}° = ${num(value)} V/m.` },
      wrong: [
        { value: full * (energy ? c * c : c), why: "You took the cosine. That would be largest straight above the rod, where in truth nothing arrives.", mistake: "wrong-share", work: [`${full} × ${energy ? `${num(c)}²` : num(c)} = ${num(full * (energy ? c * c : c))}`] },
        { value: full * (energy ? s : s * s), why: energy ? "That is how the field goes. The energy goes with the square of the field." : "That is how the energy goes. The field itself goes with sin θ, not with its square.", mistake: "wrong-power", work: [`${full} × ${energy ? num(s) : `${num(s)}²`} = ${num(full * (energy ? s : s * s))}`] },
        { value: full, why: "The distance is the same, but the direction is not. From there you see less of the motion in the rod.", mistake: "same-for-everybody", work: ["Same distance, same strength."] },
      ],
      typed: { unit, hint: `How much of the up-and-down motion do you see from ${deg}°? The sine tells.${energy ? " Then think of the energy." : ""}` },
      solution: ["Only the part of the motion across your line of sight makes a wave. For an angle θ from the rod that part is sin θ.", `sin ${deg}° = ${num(s)}.`, energy ? `The energy goes with the square of the field: ${full} × ${num(s)}² = ${num(value)} mW/m².` : `So the field is ${full} × ${num(s)} = ${num(value)} V/m.`],
      sense: `It must be less than level with the rod, where you see the whole motion. Straight above it would be nothing at all.`,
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
        right: { value, why: `${capital(times(k))} the distance makes it weaker by ${k}, and the direction gives sin ${deg}° = ${num(s)}: ${E} × ${num(s)} / ${k} = ${num(value)} V/m.` },
        wrong: [
          { value: E / k, why: "The distance is right. But from that direction you see less of the motion in the rod, and that takes another factor sin θ.", mistake: "same-for-everybody", work: [`${E} / ${k} = ${num(E / k)} V/m`] },
          { value: (E * s) / (k * k), why: "You let the field fall with the square of the distance. The wave falls only as 1/r. It is the energy that falls with the square.", mistake: "wrong-power", work: [`${E} × ${num(s)} / ${k}² = ${num((E * s) / (k * k))} V/m`] },
          { value: E * s, why: `That is the field in this direction at ${km} km. It is ${times(k)} as far, so it is weaker still.`, mistake: "one-part-only", work: [`${E} × ${num(s)} = ${num(E * s)} V/m`] },
          { value: (E * Math.abs(cosine(deg))) / k, why: "You took the cosine. The wave is strongest across the motion, so the sine belongs here.", mistake: "wrong-share", work: [`${E} × ${num(Math.abs(cosine(deg)))} / ${k} = ${num((E * Math.abs(cosine(deg))) / k)} V/m`] },
        ],
        typed: { unit: "V/m", hint: "Two things have changed, the distance and the direction. Each one brings its own factor." },
        solution: ["The field of the wave goes as sin θ / r.", `Distance: ${times(k)} as far, so divide by ${k}.`, `Direction: level with the rod sin θ is 1. Here it is sin ${deg}° = ${num(s)}.`, `${E} × ${num(s)} / ${k} = ${num(value)} V/m.`],
        sense: "Both changes make it weaker, so the result must be smaller than each of them alone would give.",
        proof: () => { const x = km * k * s, z = km * k * cosine(deg), R = Math.hypot(x, z), across = Math.hypot((x * z) / R ** 2, 1 - (z * z) / R ** 2); return (E * km * across) / R; },
      };
    }
    const P = r.pick([0.5, 1, 2, 5, 10, 20]), field = r.chance(0.4), value = field ? n * n : P * n ** 4;
    return {
      question: field ? `A charge shakes up and down in a short rod. Now it shakes ${times(n)} as fast, over the same distance. How many times stronger is the field of its wave far away?` : `A small charge shakes up and down in a short rod and sends out ${P} W. Now it shakes ${times(n)} as fast, over the same distance. How much does it send out, in watts?`,
      right: { value, why: field ? `The field goes with the acceleration, and that grows with the square of the frequency: ${n}² = ${n * n}.` : `The acceleration is ${n}² = ${n * n} times as large, and the energy goes with its square: ${n * n}² = ${n ** 4}. So ${P} × ${n ** 4} = ${num(value)} W.` },
      wrong: field ? [
        { value: n, why: `The speed is ${times(n)} as large. The acceleration takes this factor twice, because the speed also has to be turned around ${times(n)} as often.`, mistake: "wrong-power", work: [`${n}`] },
        { value: n ** 4, why: "That is the factor for the energy. The field itself goes with the acceleration.", mistake: "wrong-power", work: [`${n}⁴ = ${n ** 4}`] },
        { value: 1, why: "It moves just as far, but far more suddenly. The wave follows the acceleration, not the distance.", mistake: "one-part-only", work: ["The same distance, the same field."] },
      ] : [
        { value: P * n * n, why: "That is the factor for the field. The energy goes with the square of the field.", mistake: "wrong-power", work: [`${P} × ${n}² = ${num(P * n * n)} W`] },
        { value: P * n, why: `Twice as fast is not twice the energy. The acceleration grows with the square, and the energy with the square of that.`.replace("Twice as fast is not twice", `${capital(times(n))} as fast is not ${times(n)}`), mistake: "wrong-power", work: [`${P} × ${n} = ${num(P * n)} W`] },
        { value: P, why: "It moves just as far, but far more suddenly, and that is what makes light.", mistake: "one-part-only", work: ["The same distance, the same energy."] },
      ],
      typed: { unit: field ? "times" : "W", hint: "How does the acceleration of a swing change with its frequency? And how does the energy go with the field?" },
      solution: [`In a swing the acceleration is (2π × frequency)² times the distance. ${capital(times(n))} the frequency makes it ${n}² = ${n * n} times as large.`, "The field of the wave goes with the acceleration, so it grows by the same factor.", field ? `So the field is ${n * n} times as strong.` : `The energy goes with the square of the field: ${n * n}² = ${n ** 4}.`, ...(field ? [] : [`${P} × ${n ** 4} = ${num(value)} W.`])],
      sense: "This steep rule is why the sky is blue as well: the quick blue light shakes the electrons of the air into sending far more than the slow red light does.",
      proof: () => { const speedUp = (w: number) => Math.abs(slope((t) => slope((u) => Math.sin(w * u), t, 1e-3), Math.PI / 2 / w, 1e-3)), a = speedUp(n) / speedUp(1); return field ? a : P * a * a; },
    };
  }
  if (r.chance(0.5)) {
    const [h, d, R] = r.pick(TRIPLES), k = r.pick([10, 20, 50, 100]), E = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2]), value = (E * d * d) / (R * R), energy = r.chance(0.35), out = energy ? value * value / (E * E) : value;
    if (energy) return {
      question: `A friend stands ${num(d * k)} m from an upright rod, level with it. Another one floats in a balloon exactly ${num(h * k)} m above the first friend. What share of the energy that the first one gets on a square meter does the second one get, in percent? Both are far out in the wave zone.`,
      right: { value: 100 * out, why: `The distance is ${num(R * k)} m and sin θ = ${d}/${R}. The field is (${d}/${R}) × (${d}/${R}) = ${num(d * d / (R * R))} of the first one's, and the energy its square, ${num(100 * out)}%.` },
      wrong: [
        { value: 100 * (d / R) ** 2, why: "You counted only one of two effects. The balloon is farther away, and it also sees less of the motion in the rod.", mistake: "one-part-only", work: [`(${d}/${R})² = ${num((d / R) ** 2)}, or ${num(100 * (d / R) ** 2)}%`] },
        { value: 100 * ((h * d) / (R * R)) ** 2, why: `You took ${h}/${R} for the direction. That is the cosine. The angle is counted from the rod, so its sine is ${d}/${R}.`, mistake: "wrong-share", work: [`(${d}/${R} × ${h}/${R})² = ${num(((h * d) / (R * R)) ** 2)}, or ${num(100 * ((h * d) / (R * R)) ** 2)}%`] },
        { value: 100, why: "The one in the balloon is farther away and looks at the rod from above. Both make a difference.", mistake: "same-for-everybody" },
      ],
      typed: { unit: "%", hint: "The field goes as sin θ / r. Work out both factors from the triangle, then square." },
      solution: [`The balloon is √(${num(d * k)}² + ${num(h * k)}²) = ${num(R * k)} m from the rod.`, `Distance: the field is ${d}/${R} of that at ${num(d * k)} m.`, `Direction: θ is counted from the rod, which stands upright. The way across is ${num(d * k)} m of ${num(R * k)} m, so sin θ = ${d}/${R}.`, `Field: (${d}/${R})² = ${num((d / R) ** 2)}. Energy: the square of that, ${num(out)}, or ${num(100 * out)}%.`],
      sense: "Straight above the rod nothing would arrive at all. The higher the balloon, the closer it comes to that direction.",
      proof: () => { const at = (x: number, z: number) => { const q = Math.hypot(x, z), across = [-(z * x) / (q * q), 1 - (z * z) / (q * q)]; return Math.hypot(across[0], across[1]) / q; }; return 100 * (at(d, h) / at(d, 0)) ** 2; },
    };
    return {
      question: `${num(d * k)} m from an upright rod and level with it, the field of its wave is ${E} V/m. A balloon floats exactly ${num(h * k)} m above that place. How strong is the field at the balloon, in V/m? Both places are far out in the wave zone.`,
      right: { value, why: `The balloon is ${num(R * k)} m from the rod, and sin θ = ${d}/${R}. So ${E} × ${d}/${R} × ${d}/${R} = ${num(value)} V/m.` },
      wrong: [
        { value: (E * d) / R, why: "You counted one of two effects. The balloon is farther away, and it also sees less of the motion in the rod. Both give the factor.", mistake: "one-part-only", work: [`${E} × ${d}/${R} = ${num((E * d) / R)} V/m`] },
        { value: (E * d * h) / (R * R), why: `You took ${h}/${R} for the direction. That is the cosine. The angle is counted from the rod, so its sine is ${d}/${R}.`, mistake: "wrong-share", work: [`${E} × ${d}/${R} × ${h}/${R} = ${num((E * d * h) / (R * R))} V/m`] },
        { value: E, why: "The balloon is farther from the rod and looks at it from above. Both make the field weaker.", mistake: "same-for-everybody", work: ["Above the same place, so the same field."] },
      ],
      typed: { unit: "V/m", hint: "The field goes as sin θ / r. Draw the triangle: rod, place on the ground, balloon." },
      solution: [`The balloon is √(${num(d * k)}² + ${num(h * k)}²) = ${num(R * k)} m from the rod.`, `Distance: the field is weaker by the factor ${d}/${R}.`, `Direction: θ is counted from the upright rod. The balloon is ${num(d * k)} m to the side on a line of ${num(R * k)} m, so sin θ = ${d}/${R}.`, `${E} × ${d}/${R} × ${d}/${R} = ${num(value)} V/m.`],
      sense: "If the balloon climbs higher and higher, both factors get smaller. High above, hardly anything is left.",
      proof: () => { const at = (x: number, z: number) => { const q = Math.hypot(x, z), across = [-(z * x) / (q * q), 1 - (z * z) / (q * q)]; return Math.hypot(across[0], across[1]) / q; }; return (E * at(d, h)) / at(d, 0); },
    };
  }
  const deg = r.pick([15, 20, 25, 30, 35, 40, 45, 50, 60, 65, 70]), energy = r.chance(0.5), full = energy ? r.pick([1, 2, 4, 5, 8]) : r.pick([0.1, 0.2, 0.4, 0.5, 0.8]), part = round(full * (energy ? sine(deg) ** 2 : sine(deg))), share = round(part / full, 4), value = (Math.asin(energy ? Math.sqrt(share) : share) * 180) / Math.PI, back = (q: number) => (Math.asin(q) * 180) / Math.PI;
  return {
    question: `An airplane circles far away around an upright rod that sends, always at the same distance. Level with the rod it receives ${full} ${energy ? "mW on each square meter" : "V/m"}. As it climbs, this sinks to ${num(part)} ${energy ? "mW" : "V/m"}. How many degrees is it then away from the direction straight above the rod?`,
    right: { value, why: energy ? `The energy goes as sin²θ. So sin²θ = ${num(share)}, sin θ = ${num(Math.sqrt(share))}, and θ = ${num(value)}°.` : `The field goes as sin θ. So sin θ = ${num(part)} / ${full} = ${num(share)}, and θ = ${num(value)}°.` },
    wrong: [
      { value: 90 - value, why: "That is the angle above the ground. The question asks for the angle from straight up, and the sine in the rule is counted from there.", mistake: "wrong-share", work: [`90° − ${num(value)}° = ${num(90 - value)}°`] },
      energy
        ? { value: back(share), why: "You forgot the root. The energy goes with the square of the sine.", mistake: "wrong-power", work: [`sin θ = ${num(share)}`, `θ = ${num(back(share))}°`] }
        : { value: back(Math.sqrt(share)), why: "You took a root. That is needed for the energy. The field itself goes with sin θ.", mistake: "wrong-power", work: [`sin θ = √${num(share)} = ${num(Math.sqrt(share))}`, `θ = ${num(back(Math.sqrt(share)))}°`] },
      { value: 90 * share, why: "You let it go evenly with the angle. The sine does not grow evenly: near 90° it hardly changes.", mistake: "wrong-power", work: [`${num(share)} × 90° = ${num(90 * share)}°`] },
    ],
    typed: { unit: "°", hint: energy ? "First go from the energy to the field. Which angle has that sine?" : "Which angle has this share as its sine?" },
    solution: [`The share that is left is ${num(part)} / ${full} = ${num(share)}.`, energy ? `The energy goes with the square of the field, so the field is down to √${num(share)} = ${num(Math.sqrt(share))}.` : "The field of the wave goes as sin θ, and level with the rod the sine is 1.", `So sin θ = ${num(energy ? Math.sqrt(share) : share)}, and the angle is ${num(value)}°.`],
    sense: `Counted from the ground it is ${num(90 - value)}° high. At 45° half of the energy is left, and you can use that to check your answer.`,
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
      const [story, thing] = r.pick([["A piece of iron is heated until it glows. Its electrons race about faster than before.", "each of these electrons"], ["In a gold atom the inner electrons move at more than half of light speed. In a hydrogen atom the electron is slow.", "an electron"], ["In an accelerator a bunch of electrons gets faster and faster.", "each electron in the bunch"]] as const);
      return {
        question: `${story} What does the motion do to the charge of ${thing}?`,
        right: { text: "Nothing, only the voltage that it makes changes", value: "same", why: "Charge does not depend on speed. What changes is over how long a stretch its news is gathered, and so the voltage at your place." },
        wrong: [
          { text: "It makes the charge larger, by the factor 1/(1 − u/c)", value: "grows", why: "Then hot iron would become strongly charged, and atoms with fast electrons could not be neutral.", mistake: "factor-is-charge" },
          { text: "Nothing, so the factor 1/(1 − u/c) can be left out", value: "leave out", why: "The first half is right. But the factor is real. It comes from the news running along inside the moving charge.", mistake: "factor-is-charge" },
        ],
        solution: ["Think of a test. Every piece of matter is full of fast electrons and slow nuclei, and it is neutral to a very high precision.", "So charge does not change with speed.", "The factor in the voltage belongs to the way the news is gathered, not to the charge."],
        sense: "Count the field lines all around a fast charge: there are as many as around one at rest, only crowded to the sides.",
        // Another way: add up the outflow of the squeezed field over a whole ball. It must be that of the plain charge.
        proof: () => { const b = 0.8, all = area((a) => (0.5 * (1 - b * b) * Math.sin(a)) / (1 - (b * Math.sin(a)) ** 2) ** 1.5, 0, Math.PI, 20000); return Math.abs(all - 1) < 0.01 ? "same" : "grows"; },
      };
    }
    if (kind < 4) {
      const L = 10 * r.int(4, 18), you = r.pick([90, 100, 120]), them = r.pick([40, 50, 60, 70, 80]), passing = r.chance(0.6), gain = passing ? you - them : you + them, value = (L * you) / gain;
      if (gain < 10) return null;
      return {
        question: passing
          ? `A convoy of trucks, ${L} m long, drives at ${them} km/h. You overtake it at ${you} km/h. Over how many meters of road are you beside it, from its end to its front?`
          : `A convoy of trucks, ${L} m long, comes toward you at ${them} km/h. You drive at ${you} km/h. Over how many meters of road are you beside it?`,
        right: { value, why: `You ${passing ? "gain only" : "and the trucks together close"} ${gain} km/h${passing ? " on the trucks" : ""}, but you drive ${you} km/h. So for the ${L} m of the convoy you cover ${L} × ${you} / ${gain} = ${num(value)} m.` },
        wrong: [
          { value: L, why: `That is the length of the convoy. While you pass it, it moves ${passing ? "on in your direction, and you stay beside it longer" : "toward you, and you are past it sooner"}.`, mistake: "one-part-only", work: [`The convoy is ${L} m long.`] },
          { value: (L * you) / (passing ? you + them : you - them), why: passing ? "You added the speeds. That is right for trucks that come toward you." : "You subtracted the speeds. That is right for trucks that drive your way.", mistake: "lost-sign", work: [`${you} ${passing ? "+" : "−"} ${them} = ${passing ? you + them : you - them} km/h`, `${L} × ${you} / ${passing ? you + them : you - them} = ${num((L * you) / (passing ? you + them : you - them))} m`] },
          { value: (L * gain) / you, why: "The fraction is upside down. Ask whether the stretch must come out longer or shorter than the convoy.", mistake: "upside-down", work: [`${L} × ${gain} / ${you} = ${num((L * gain) / you)} m`] },
        ],
        typed: { unit: "m", hint: `How long does it take you to get past? And how far do you drive in that time?` },
        solution: [`${passing ? `You gain ${you} − ${them} = ${gain} km/h on the trucks` : `You and the trucks close in at ${you} + ${them} = ${gain} km/h`}.`, `So you need as long as for ${L} m at ${gain} km/h.`, `In that time you drive ${you}/${gain} times as far: ${L} × ${you} / ${gain} = ${num(value)} m.`],
        sense: "The wave that gathers the voltage of a moving charge is in the same position. That is where 1/(1 − u/c) comes from.",
        proof: () => { let mine = 0, front = L; const dt = 0.001; while (mine < front) { mine += (you / 3.6) * dt; front += ((passing ? them : -them) / 3.6) * dt; } return mine; },
      };
    }
    const q = r.pick([1, 2, 3, 4, 5]), d = r.pick([1, 1.5, 2, 3, 4.5, 6, 9]), b = r.pick(SPEEDS), coming = r.chance(0.55), rest = volts(q, d), below = coming ? 1 - b : 1 + b, value = rest / below, thing = r.pick(["A small charged ball", "A tiny charged bead", "A bunch of protons", "A charged grain"]);
    return {
      question: `${thing} carries ${NANO(q)} and flies straight ${coming ? "toward" : "away from"} you at ${b} of light speed. The news you get now left it when it was ${d} m away. What voltage does it make at your place? (At rest, a billionth of a coulomb makes 9 V at 1 m.)`,
      right: { value, why: `At rest it would be ${num(rest)} V. The news is gathered ${coming ? "for longer" : "for a shorter time"}, so divide by 1 ${coming ? "−" : "+"} ${b} = ${num(below)}: ${num(value)} V.` },
      wrong: [
        { value: rest, why: `That would be right for a charge at rest. But this one ${coming ? "runs along with its own news, and more is gathered" : "runs against the wave that gathers its news, and less is gathered"}.`, mistake: "plain-coulomb", work: [`9 × ${q} / ${d} = ${num(rest)} V`] },
        { value: rest / (coming ? 1 + b : 1 - b), why: `The sign is turned around. The charge ${coming ? "comes toward you, so the voltage must be higher" : "goes away from you, so the voltage must be lower"} than at rest.`, mistake: "lost-sign", work: [`${num(rest)} / ${num(coming ? 1 + b : 1 - b)} = ${num(rest / (coming ? 1 + b : 1 - b))} V`] },
        { value: rest * below, why: "You multiplied by the factor below the line. It has to divide.", mistake: "upside-down", work: [`${num(rest)} × ${num(below)} = ${num(rest * below)} V`] },
      ],
      typed: { unit: "V", hint: "First the voltage as if it were at rest at the old distance. Then divide by 1 − u/c, with u the speed toward you." },
      solution: [`At rest at ${d} m it would make 9 × ${q} / ${d} = ${num(rest)} V.`, `All of its speed points ${coming ? "toward you, so u/c = " : "away from you, so u/c = −"}${b}.`, `Divide by 1 ${coming ? "−" : "+"} ${b} = ${num(below)}: ${num(rest)} / ${num(below)} = ${num(value)} V.`],
      sense: coming ? `It is higher than ${num(rest)} V, as it must be for a charge that comes toward you.` : `It is lower than ${num(rest)} V, as it must be for a charge that goes away.`,
      // Another way: smear the charge over a small cloud and add up what a wave that closes in on you meets on its way.
      proof: () => { const u = coming ? b : -b, wide = 0.002 * d, cloud = (x: number) => Math.exp(-((x / wide) ** 2) / 2) / (wide * Math.sqrt(2 * Math.PI)); return 9 * q * area((s) => cloud(s - (d - u * (d - s))) / s, d - 0.1 * d, d + 0.1 * d, 4000); },
    };
  }
  if (level === 2) {
    if (r.chance(0.65)) {
      const q = r.pick([1, 2, 4, 5]), d = r.pick([1, 1.5, 2, 3, 6]), b = r.pick([0.4, 0.5, 0.6, 0.8, 0.9]), deg = r.pick([30, 45, 60, 90, 120, 135, 150]), u = b * cosine(deg), rest = volts(q, d), value = rest / (1 - u), other = b * sine(deg);
      return {
        question: `A charged ball with ${NANO(q)} flies at ${b} of light speed. When the news that reaches you now set out, the ball was ${d} m away, and its motion made an angle of ${deg}° with the line toward you. What voltage do you find? (At rest, a billionth of a coulomb makes 9 V at 1 m.)`,
        right: { value, why: deg === 90 ? `No part of the speed points toward you, so u = 0 and the voltage is that of a charge at rest, ${num(rest)} V.` : `Toward you points ${b} × cos ${deg}° = ${num(u)} of light speed. So ${num(rest)} / (1 ${u < 0 ? "+" : "−"} ${num(Math.abs(u))}) = ${num(value)} V.` },
        wrong: [
          { value: rest / (1 - b), why: `You put in the whole speed. Only the part along the line to you counts, and that is ${num(u)} of light speed.`, mistake: "wrong-share", work: [`${num(rest)} / (1 − ${b}) = ${num(rest / (1 - b))} V`] },
          { value: rest / (1 - other), why: "You took the part across your line of sight. That part makes no difference to how long the news stays inside the charge.", mistake: "wrong-share", work: [`${b} × sin ${deg}° = ${num(other)}`, `${num(rest)} / (1 − ${num(other)}) = ${num(rest / (1 - other))} V`] },
          { value: rest / (1 + u), why: `The sign is turned around. An angle of ${deg}° with the line toward you means that it is ${deg < 90 ? "coming closer" : "going away"}.`, mistake: "lost-sign", work: [`${num(rest)} / (1 ${u < 0 ? "−" : "+"} ${num(Math.abs(u))}) = ${num(rest / (1 + u))} V`] },
          { value: rest, why: "That would be right for a charge at rest, or one that flies straight across your view.", mistake: "plain-coulomb", work: [`9 × ${q} / ${d} = ${num(rest)} V`] },
        ],
        typed: { unit: "V", hint: "Which part of the speed points along the line to you? The cosine of the angle tells." },
        solution: [`At rest at ${d} m it would make 9 × ${q} / ${d} = ${num(rest)} V.`, `The part of the speed that points toward you is u/c = ${b} × cos ${deg}° = ${num(u)}.`, `Below the line stands 1 − u/c = ${num(1 - u)}.`, `${num(rest)} / ${num(1 - u)} = ${num(value)} V.`],
        sense: deg === 90 ? "At this moment it comes neither closer nor goes away, so the motion does not show in the voltage." : `It is ${u > 0 ? "coming closer, so more than" : "going away, so less than"} ${num(rest)} V. That fits.`,
        proof: () => heard(q, d, b, deg),
      };
    }
    const L = r.pick([0.3, 0.6, 0.9, 1.2, 1.5, 1.8, 2.4, 3, 4.5, 6]), b = r.pick(SPEEDS), coming = r.chance(0.6), below = coming ? 1 - b : 1 + b, seconds = r.chance(0.5), value = L / below / (seconds ? C : 1), unit = seconds ? NS : "m";
    return {
      question: `A bunch of charge is ${L} m long and flies straight ${coming ? "toward" : "away from"} you at ${b} of light speed. The wave that gathers its news runs toward you at light speed, 0.3 m in a billionth of a second. ${seconds ? "How long is this wave inside the bunch?" : "Over how long a stretch does this wave gather charge?"}`,
      right: { value, why: `${coming ? "The front of the bunch runs ahead of the wave, so the wave gains only" : "The bunch runs toward the wave, so the two close in at"} ${num(below)} of light speed. The stretch is ${L} / ${num(below)} = ${num(L / below)} m${seconds ? `, and that takes ${num(value)} ${NS}` : ""}.` },
      wrong: [
        { value: L / (seconds ? C : 1), why: "That holds for a bunch at rest. While the wave runs through it, this one moves on.", mistake: "plain-coulomb", work: [seconds ? `${L} / 0.3 = ${num(L / C)}` : `The bunch is ${L} m long.`] },
        { value: L / (coming ? 1 + b : 1 - b) / (seconds ? C : 1), why: coming ? "You added the speeds. But the bunch and the wave run the same way, so the wave gains only slowly." : "You subtracted the speeds. But the bunch and the wave run toward each other, so they are past each other quickly.", mistake: "lost-sign", work: [`${L} / ${num(coming ? 1 + b : 1 - b)} = ${num(L / (coming ? 1 + b : 1 - b))} m`, ...(seconds ? [`${num(L / (coming ? 1 + b : 1 - b))} / 0.3 = ${num(L / (coming ? 1 + b : 1 - b) / C)}`] : [])] },
        { value: (L * below) / (seconds ? C : 1), why: "You multiplied where you have to divide. Compare with overtaking a convoy of trucks.", mistake: "upside-down", work: [`${L} × ${num(below)} = ${num(L * below)} m`, ...(seconds ? [`${num(L * below)} / 0.3 = ${num((L * below) / C)}`] : [])] },
      ],
      typed: { unit, hint: "It is like passing a convoy. How fast does the wave get through the bunch, when the bunch moves too?" },
      solution: [coming ? `Both run toward you. The wave enters at the back and gains 1 − ${b} = ${num(below)} of light speed on the front.` : `The bunch flies against the wave. They close in at 1 + ${b} = ${num(below)} of light speed.`, `So it needs as long as for ${L} m at ${num(below)} of light speed.`, `In this time the wave runs ${L} / ${num(below)} = ${num(L / below)} m.`, ...(seconds ? [`At 0.3 m in a billionth of a second that takes ${num(L / below)} / 0.3 = ${num(value)} ${NS}.`] : [])],
      sense: `The density of charge is the same as ever. So the gathered sum is ${num(1 / below)} times as large, however short the bunch is.`,
      proof: () => { let wave = 0, exit = L, t = 0; const dt = L / C / 40000; while (wave < exit) { wave += C * dt; exit += (coming ? 1 : -1) * b * C * dt; t += dt; } return seconds ? t : wave; },
    };
  }
  const kind = r.int(0, 2), q = r.pick([1, 2, 4, 5]), b = r.pick([0.5, 0.6, 0.8, 0.9]);
  if (kind === 0) {
    const [x, y, d0] = r.pick(TRIPLES.slice(0, 8)), k = r.pick([0.1, 0.2, 0.5, 1]), d = round(d0 * k, 5), coming = r.chance(0.6), u = ((coming ? 1 : -1) * b * x) / d0, rest = volts(q, d), value = rest / (1 - u);
    return {
      question: `You sit at x = ${num(round(x * k, 5))} m, y = ${num(round(y * k, 5))} m. A ball with ${NANO(q)} was at x = 0, y = 0 when the news that reaches you now set out, and it was flying along x toward ${coming ? "plus" : "minus"} at ${b} of light speed. What voltage do you find? (At rest, a billionth of a coulomb makes 9 V at 1 m.)`,
      right: { value, why: `The distance was ${num(d)} m, and ${x}/${d0} of the speed points ${coming ? "toward" : "away from"} you. So u/c = ${num(u)}, and ${num(rest)} / ${num(1 - u)} = ${num(value)} V.` },
      wrong: [
        { value: rest / (1 - (coming ? b : -b)), why: `You used the whole speed. The line to you is slanted, and only ${x}/${d0} of the speed points along it.`, mistake: "wrong-share", work: [`${num(rest)} / ${num(1 - (coming ? b : -b))} = ${num(rest / (1 - (coming ? b : -b)))} V`] },
        { value: rest, why: "You used the plain law with the old distance. The ball was moving, and that changes how much of its news is gathered.", mistake: "plain-coulomb", work: [`9 × ${q} / ${num(d)} = ${num(rest)} V`] },
        { value: rest / (1 + u), why: `The sign is turned around. It was flying ${coming ? "partly toward you" : "partly away from you"}.`, mistake: "lost-sign", work: [`${num(rest)} / ${num(1 + u)} = ${num(rest / (1 + u))} V`] },
        { value: rest / (1 - (u * y) / x), why: `You took ${y}/${d0} of the speed. That is the part across the line. Along the line it is ${x}/${d0}.`, mistake: "wrong-share", work: [`${b} × ${y}/${d0} = ${num((b * y) / d0)}`, `${num(rest)} / (1 ${coming ? "−" : "+"} ${num((b * y) / d0)}) = ${num(rest / (1 - (u * y) / x))} V`] },
      ],
      typed: { unit: "V", hint: "Draw the line from the old place to you. How long is it, and which part of the speed points along it?" },
      solution: [`The old distance is √(${num(round(x * k, 5))}² + ${num(round(y * k, 5))}²) = ${num(d)} m. At rest that would give 9 × ${q} / ${num(d)} = ${num(rest)} V.`, `The line to you goes ${x} along x for every ${d0} of its length. So ${x}/${d0} of the speed lies along it: ${b} × ${x}/${d0} = ${num(Math.abs(u))} of light speed.`, `It points ${coming ? "toward you, so u/c is plus" : "away from you, so u/c is minus"}. Below the line stands ${num(1 - u)}.`, `${num(rest)} / ${num(1 - u)} = ${num(value)} V.`],
      sense: `The ball was ${coming ? "coming closer, so the voltage is higher" : "going away, so the voltage is lower"} than the ${num(rest)} V of a ball at rest there.`,
      proof: () => heard(q, d, b, (Math.atan2(y, x) * 180) / Math.PI + (coming ? 0 : 180 - (2 * Math.atan2(y, x) * 180) / Math.PI)),
    };
  }
  if (kind === 1) {
    const d = r.pick([1, 1.5, 3, 4.5, 6, 9]), coming = r.chance(0.6), rest = volts(q, d), part = rest / (coming ? 1 - b : 1 + b), value = part - rest, who = r.pick(["A tiny neutral grain comes apart", "A small neutral ball bursts", "A neutral cloud of plus and minus charges comes apart"]);
    return {
      question: `${who} ${d} m from you. A piece with ${NANO(q)} of plus charge flies straight ${coming ? "toward" : "away from"} you at ${b} of light speed, and a piece with just as much minus charge stays where it was. What voltage do you find when this news first reaches you? (At rest, a billionth of a coulomb makes 9 V at 1 m.)`,
      right: { value, why: `The minus piece gives −${num(rest)} V. The plus piece moves, so it gives ${num(rest)} / ${num(coming ? 1 - b : 1 + b)} = ${num(part)} V. Together that is ${num(value)} V.` },
      wrong: [
        { value: 0, why: "The charges are equal and opposite, and at the same distance. But one of them moves, and its news is gathered over another stretch.", mistake: "plain-coulomb", work: [`${num(rest)} − ${num(rest)} = 0`] },
        { value: part, why: "That is the plus piece alone. The minus piece is there as well.", mistake: "one-part-only", work: [`${num(rest)} / ${num(coming ? 1 - b : 1 + b)} = ${num(part)} V`] },
        { value: rest / (coming ? 1 + b : 1 - b) - rest, why: `The sign of the motion is turned around. The plus piece ${coming ? "comes toward you" : "goes away from you"}.`, mistake: "lost-sign", work: [`${num(rest)} / ${num(coming ? 1 + b : 1 - b)} − ${num(rest)} = ${num(rest / (coming ? 1 + b : 1 - b) - rest)} V`] },
      ],
      typed: { unit: "V", hint: "Work out each piece by itself. Only one of them moves." },
      solution: [`At this first moment both pieces are heard from the same place, ${d} m away.`, `The minus piece is at rest: −9 × ${q} / ${d} = −${num(rest)} V.`, `The plus piece moves ${coming ? "toward" : "away from"} you: ${num(rest)} / (1 ${coming ? "−" : "+"} ${b}) = ${num(part)} V.`, `Add them: ${num(part)} − ${num(rest)} = ${num(value)} V.`],
      sense: `Before the news arrived it was zero. So the voltage jumps, although no charge has been made or lost.`,
      proof: () => heard(q, d, b, coming ? 0 : 180) - volts(q, d),
    };
  }
  const m = r.pick([1.25, 1.5, 2, 2.5, 4, 5, 8, 10]), deg = r.pick([0, 0, 60]), speed = (1 - 1 / m) / cosine(deg);
  if (speed > 0.99) return null;
  const d = r.pick([1, 2, 3, 5]), rest = volts(q, d);
  return {
    question: `You know that a ball with ${NANO(q)} was ${d} m away when its news set out, and that it was flying ${deg ? `at an angle of ${deg}° to the line toward you` : "straight toward you"}. You measure ${num(rest * m)} V. How fast was it, as a share of light speed? (At rest, a billionth of a coulomb makes 9 V at 1 m.)`,
    right: { value: speed, why: `At rest it would be ${num(rest)} V, so the factor is ${num(m)}. Then 1 − u/c = 1/${num(m)} = ${num(1 / m)}, and u/c = ${num(1 - 1 / m)}.${deg ? ` That is only the part toward you, half of the speed. So the speed is ${num(speed)}.` : ""}` },
    wrong: [
      { value: 1 / m, why: "That is 1 − u/c, what is left below the line. The speed is what is missing from 1.", mistake: "one-part-only", work: [`${num(rest)} / ${num(rest * m)} = ${num(1 / m)}`] },
      ...(deg ? [{ value: 1 - 1 / m, why: "That is the part of the speed that points toward you. The whole speed is larger, because the ball flies at a slant.", mistake: "wrong-share", work: [`1 − ${num(1 / m)} = ${num(1 - 1 / m)}`] }] : [{ value: m - 1, why: "You took the factor for 1 + u/c. It is 1/(1 − u/c). No speed can be larger than that of light, and this way gives such speeds easily.", mistake: "upside-down", work: [`${num(m)} − 1 = ${num(m - 1)}`] }]),
      ...(deg ? [] : [{ value: Math.sqrt(1 - 1 / (m * m)), why: "You used the rule with the root, 1/√(1 − v²/c²). That is for a charge that is just beside you now and flies across your view.", mistake: "wrong-share", work: [`√(1 − 1/${num(m)}²) = ${num(Math.sqrt(1 - 1 / (m * m)))}`] }]),
    ],
    typed: { unit: "× light speed", hint: "How many times the voltage at rest is it? That is 1/(1 − u/c). Solve for u/c." },
    solution: [`At rest it would make 9 × ${q} / ${d} = ${num(rest)} V.`, `You find ${num(rest * m)} / ${num(rest)} = ${num(m)} times as much, so 1/(1 − u/c) = ${num(m)}.`, `Turn both sides over: 1 − u/c = ${num(1 / m)}, so u/c = ${num(1 - 1 / m)}.`, deg ? `u is the part toward you, the speed times cos ${deg}° = 0.5. So the speed is ${num(1 - 1 / m)} / 0.5 = ${num(speed)} of light speed.` : `All of the speed points toward you, so that is the speed itself: ${num(speed)} of light speed.`],
    sense: deg ? `Flying straight at you, the same ball would make more, ${num(rest / (1 - speed))} V. At a slant it gives away a part of that.` : "The nearer the speed comes to that of light, the more the voltage climbs. At light speed itself it would have no limit.",
    proof: () => solve((v) => heard(q, d, v, deg) - rest * m, 0, 0.995),
  };
}

/** A speed in light speeds, as it stands in a formula: 4 c, or only c. */
const lights = (x: number) => (round(x) === 1 ? "c" : `${num(x)} c`);
/** What is seen at the time t of a charge that is at the distance far − b T at its own time T, straight ahead of you. In light-seconds and seconds. */
const seenAt = (t: number, far: number, b: number) => { const T = solve((q) => q + (far - b * q) - t, -1e4, 1e4); return far - b * T; };

/** The film of the charge's life, and the field along its line. */
function film(r: Random, level: Level): Made | null {
  const b = r.pick(SPEEDS), coming = r.chance(0.6), u = coming ? b : -b, below = 1 - u, way = coming ? "toward" : "away from", sign = coming ? "−" : "+", who = r.pick(["A proton", "An electron", "A charged grain", "A bunch of ions"]), many = r.pick(["A charged ball", "A bunch of protons", "A charged grain", "A bunch of ions"]);
  if (level === 1) {
    const kind = r.int(0, 9);
    if (kind < 5) {
      const T = r.pick([1, 2, 3, 4, 5, 8, 10, 20, 30, 40, 50]), unit = r.pick([["seconds", "s"], ["millionths of a second", "millionths of a second"]] as const), value = T * below;
      return {
        question: `${who} flies straight ${way} you at ${b} of light speed. You receive the news of ${T} ${T === 1 ? unit[0].replace(/^(\w+?)s( |$)/, "$1$2") : unit[0]} of its flight. How long does it take, on your clock, for all of this news to arrive?`,
        right: { value, why: `At the end of that time it is ${coming ? "closer" : "farther away"}, so the last news has ${coming ? "less" : "more"} to travel than the first: ${T} × (1 ${sign} ${b}) = ${num(value)} ${unit[1]}.` },
        wrong: [
          { value: T, why: "That would be right if it stayed at the same distance. Here the last piece of news has another way to go than the first.", mistake: "only-late", work: ["All the news is late by the same time."] },
          { value: T * (1 + u), why: `The sign is turned around. The way of the news gets ${coming ? "shorter and shorter, so it comes in faster" : "longer and longer, so it comes in more slowly"}.`, mistake: "lost-sign", work: [`${T} × (1 ${coming ? "+" : "−"} ${b}) = ${num(T * (1 + u))}`] },
          { value: T / below, why: "You divided. That gives how much flight you see in this time, not how long you need to see the flight.", mistake: "upside-down", work: [`${T} / ${num(below)} = ${num(T / below)}`] },
        ],
        typed: { unit: unit[1], hint: `By how much does the way of the news change during the flight, counted in the time that light needs for it?` },
        solution: [`In that time it gets ${coming ? "closer" : "farther away"} by ${b} × ${T} = ${num(b * T)}, counted in light time.`, `So the last news has ${num(b * T)} ${coming ? "less" : "more"} to travel than the first.`, `It arrives ${T} ${sign} ${num(b * T)} = ${num(value)} ${unit[1]} after the first.`],
        sense: coming ? `The film runs too fast, ${num(1 / below)} times. The nearer to light speed, the more it hurries.` : `The film runs too slowly. Even at light speed it would only take twice as long as the flight.`,
        proof: () => { const far = 1000, arrives = (q: number) => q + Math.abs(far - u * q); return arrives(T) - arrives(0); },
      };
    }
    if (kind < 8) {
      const D = r.pick([5, 6, 8, 10, 12, 20, 30]), T = r.pick([1, 2, 3, 4, 5]), value = T + D - u * T;
      return {
        question: `At time 0 ${who.toLowerCase()} is ${D} light-seconds away from you and flies straight ${way} you at ${b} of light speed. At time ${T} s it suddenly turns aside. At what time do you see that, in seconds?`,
        right: { value, why: `At ${T} s it is ${D} ${sign} ${num(b * T)} = ${num(D - u * T)} light-seconds away. Its light needs that many seconds, so you see it at ${T} + ${num(D - u * T)} = ${num(value)} s.` },
        wrong: [
          { value: T + D, why: `You used the distance at time 0. Until it turns it gets ${coming ? "closer" : "farther away"} by ${num(b * T)} light-seconds.`, mistake: "one-part-only", work: [`${T} + ${D} = ${T + D}`] },
          { value: T, why: "That is when it turns. The light with this news still has to travel to you.", mistake: "at-once", work: [`It turns at ${T} s.`] },
          { value: D - u * T, why: `That is how long the light travels. It sets out only at ${T} s.`, mistake: "one-part-only", work: [`${D} ${sign} ${num(b * T)} = ${num(D - u * T)}`] },
        ],
        typed: { unit: "s", hint: `Where is it at ${T} s? How long does its light need from there?` },
        solution: [`In ${T} s it flies ${b} × ${T} = ${num(b * T)} light-seconds ${way} you.`, `So it is ${D} ${sign} ${num(b * T)} = ${num(D - u * T)} light-seconds away when it turns.`, `The light sets out at ${T} s and needs ${num(D - u * T)} s: ${T} + ${num(D - u * T)} = ${num(value)} s.`],
        sense: `The first news, from time 0, reached you at ${D} s. So ${T} s of flight ${T === 1 ? "takes" : "take"} ${num(value - D)} s to watch.`,
        proof: () => solve((t) => seenAt(t, D, u) - (D - u * T), D - 1 + 1e-6, 200),
      };
    }
    const place = r.pick(["exactly ahead, on its line", "exactly behind it, on its line", "off to the side of its line"]), side = place.startsWith("off"), act = r.pick(["brakes hard", "speeds up suddenly", "stops dead"]);
    return {
      question: `${who} flies along a straight line and ${act}, without leaving the line. An observer is ${place}, far away. What does the observer find when this news arrives?`,
      right: side ? { text: "A flash of light, because its speed changes", value: "flash", why: "From the side you see the motion go across your view. The change of this motion turns the arrow e with a jerk, and that is light." } : { text: "Only a changed electric field along the line", value: "none", why: "On the line the direction to the charge never changes. So e does not turn. Light and the magnetic field both need it to turn, so neither of them is there." },
      wrong: side ? [
        { text: "No light, because it stays on its line", value: "none", why: "The line lies across the view of this observer, so the change of speed goes across it too.", mistake: "same-for-everybody" },
        { text: "No light, because it does not turn aside", value: "none 2", why: "Every change of speed counts, faster and slower too, as long as it is seen from the side.", mistake: "one-part-only" },
      ] : [
        { text: "A flash of light, because its speed changes", value: "flash", why: "Its speed does change, and someone at the side gets the flash. But along the line there is nothing of it across the view.", mistake: "same-for-everybody" },
        { text: "A strong magnetic field, because it is a current", value: "field", why: "Its magnetic field runs in rings around the line. On the line itself, in the middle of the rings, it is zero.", mistake: "same-for-everybody" },
      ],
      solution: ["Draw the line from the charge to the observer, with the arrow e along it.", side ? "The charge moves across this line. So e turns, and when the speed changes, it turns at another rate." : "The charge moves along this line. So e keeps its direction, whatever the speed does.", side ? "The second rate of change of e is the third part of the law, the light." : "Then e′ and e″ are zero. There is no light, and no B, for c B = e × E and E lies along e.", ...(side ? [] : ["The first two parts of the law are still there: an electric field along the line, which changes with the new speed."])],
      sense: "It is like an aerial, which sends nothing along itself and most to its sides.",
      proof: () => { const eye = place.includes("ahead") ? [1e3, 0] : place.includes("behind") ? [-1e3, 0] : [0, 1e3], angle = (T: number) => Math.atan2(eye[1], eye[0] - (T < 0 ? 0.5 * T : 0)), bend = (angle(0.1) - 2 * angle(0) + angle(-0.1)) / 0.01; return Math.abs(bend) > 1e-9 && eye[0] === 0 ? "flash" : "none"; },
    };
  }
  if (level === 2) {
    const deg = r.pick([0, 0, 0, 60]), part = deg ? u / 2 : u, rate = part / (1 - part), value = Math.abs(rate);
    if (Math.abs(1 / (1 - part) - value) < 0.05) return null;
    return {
      question: `${who} flies at ${b} of light speed${deg ? `, at an angle of ${coming ? 60 : 120}° to the line toward you` : `, straight ${way} you`}. How fast do you see its distance ${coming ? "shrink" : "grow"} at this moment, on your own clock? Count in light speeds.`,
      right: { value, why: `The film runs at 1/(1 ${sign} ${num(Math.abs(part))}) = ${num(1 / (1 - part))} times its true speed. In it the distance ${coming ? "shrinks" : "grows"} by ${num(Math.abs(part))} in each second, so you see ${num(Math.abs(part))} × ${num(1 / (1 - part))} = ${num(value)}.` },
      wrong: [
        { value: Math.abs(part), why: `That is how fast it really ${coming ? "comes closer" : "goes away"}. But you see it in a film that runs too ${coming ? "fast" : "slowly"}.`, mistake: "only-late", work: ["What I see is only later, not faster or slower."] },
        { value: 1 / (1 - part), why: "That is how fast the film runs. Multiply it by what happens in the film each second.", mistake: "one-part-only", work: [`1 / (1 ${sign} ${num(Math.abs(part))}) = ${num(1 / (1 - part))}`] },
        { value: Math.abs(part) / (1 + part), why: `The sign is turned around. For a charge that ${coming ? "comes closer" : "goes away"} the film runs too ${coming ? "fast" : "slowly"}.`, mistake: "lost-sign", work: [`${num(Math.abs(part))} / (1 ${coming ? "+" : "−"} ${num(Math.abs(part))}) = ${num(Math.abs(part) / (1 + part))}`] },
        ...(deg ? [{ value: b / (1 - u), why: "You used the whole speed. Only the part along the line to you changes the distance.", mistake: "wrong-share", work: [`${b} / (1 ${sign} ${b}) = ${num(b / (1 - u))}`] }] : []),
      ],
      typed: { unit: "× light speed", hint: "First: how fast does the film run? Then: by how much does the distance change in each second of the film?" },
      solution: [...(deg ? [`Only the part of the speed along the line to you matters: ${b} × 0.5 = ${num(Math.abs(part))}.`] : []), `While the charge gains 1 second, its distance changes by ${num(Math.abs(part))} light-seconds.`, `This second of film reaches you within 1 ${sign} ${num(Math.abs(part))} = ${num(1 - part)} s.`, `So on your clock the distance ${coming ? "shrinks" : "grows"} by ${num(Math.abs(part))} / ${num(1 - part)} = ${num(value)} ${value === 1 ? "light-second" : "light-seconds"} in each second.`, ...(deg ? [] : [`In letters: r′ = ${coming ? "−" : "+"}${lights(value)}.`])],
      sense: value > 1 ? "Faster than light, and yet nothing breaks the rule. You see old news arriving in a hurry. The charge itself never goes faster than light." : coming ? "More than its true speed, because the news comes in too fast." : "Less than its true speed. However fast something goes away, you never see it go faster than half of light speed.",
      // Another way: watch where it is seen now and a moment later.
      proof: () => { const far = 100, ang = deg ? (coming ? 60 : 120) : coming ? 0 : 180, dist = (T: number) => Math.hypot(far - b * T * cosine(ang), b * T * sine(ang)), seen = (t: number) => dist(solve((T) => T + dist(T) - t, -50, 50)); return Math.abs(slope(seen, far, 1e-3)); },
    };
  }
  const factor = (1 + u) / (1 - u);
  if (r.chance(0.6)) {
    const q = r.pick([1, 2, 3, 5]), d = r.pick([1, 2, 3, 5, 6, 10]), plain = r.chance(0.4), rest = (9 * q) / (d * d), value = plain ? factor : factor * rest, unit = plain ? "times" : "V/m";
    return {
      question: plain
        ? `${who} flies straight ${way} you at a steady ${b} of light speed. The news you feel now left it at the distance r. How many times q/(4πε₀ r²) is its electric field at your place?`
        : `${many} with ${NANO(q)} flies straight ${way} you at a steady ${b} of light speed. The news you feel now left it when it was ${d} m away. How strong is its electric field at your place? (At rest, a billionth of a coulomb makes 9 V/m at 1 m.)`,
      right: { value, why: `The seen distance ${coming ? "shrinks" : "grows"} at ${lights(Math.abs(u) / (1 - u))}. So the second part of the law is ${coming ? "" : "−"}${num((2 * Math.abs(u)) / (1 - u))} times the first, and together they make ${num(factor)} times${plain ? "" : ` ${num(rest)} V/m, or ${num(value)} V/m`}.` },
      wrong: [
        { value: value / factor / (1 - u), why: "By this factor the voltage changes. The field also depends on how quickly the seen distance changes.", mistake: "one-part-only", work: [`1 / (1 ${sign} ${b}) = ${num(1 / (1 - u))}`, ...(plain ? [] : [`${num(1 / (1 - u))} × ${num(rest)} = ${num(rest / (1 - u))} V/m`])] },
        { value: value / factor / (1 - u) ** 2, why: "You put it at its present place and used Coulomb's law. But for a moving charge that law does not hold. Along its line the field is weaker, by 1 − v²/c².", mistake: "plain-coulomb", work: [`It is now at ${num(1 - u)} of the old distance.`, `1 / ${num(1 - u)}² = ${num(1 / (1 - u) ** 2)}`, ...(plain ? [] : [`${num(1 / (1 - u) ** 2)} × ${num(rest)} = ${num(rest / (1 - u) ** 2)} V/m`])] },
        { value: value / factor, why: "That is only the first part of the law, Coulomb's law with the old distance.", mistake: "plain-coulomb", work: [plain ? "The first part: 1" : `9 × ${q} / ${d}² = ${num(rest)} V/m`] },
        { value: value / factor / factor, why: `The sign is turned around. For a charge that ${coming ? "comes closer" : "goes away"}, the correction makes the field ${coming ? "stronger" : "weaker"}.`, mistake: "lost-sign", work: [plain ? `The factor for a charge that ${coming ? "goes away" : "comes closer"}: ${num(1 / factor)}` : `${num(1 / factor)} × ${num(rest)} = ${num(value / factor / factor)} V/m`] },
      ],
      typed: { unit, hint: "Find how fast the seen distance changes, r′. The second part of the law is then −2 r′/c times the first. The third part is zero on the line." },
      solution: ["It stays on your line of sight, so e does not turn and the third part of the law is zero.", `The film runs at 1/(1 ${sign} ${b}) = ${num(1 / (1 - u))}. In it the distance changes by ${b} c, so r′ = ${coming ? "−" : "+"}${lights(Math.abs(u) / (1 - u))}.`, `1/r² changes at −2 r′/r³. Times r/c, the second part is −2 r′/c = ${coming ? "" : "−"}${num((2 * Math.abs(u)) / (1 - u), 4)} times the first.`, `Together: 1 ${coming ? "+" : "−"} ${num((2 * Math.abs(u)) / (1 - u), 4)} = ${num(factor)} times the plain field.`, ...(plain ? [] : [`The plain field is 9 × ${q} / ${d}² = ${num(rest)} V/m, so the answer is ${num(value)} V/m.`])],
      sense: `Check it from the present place. It is now at ${num(1 - u)} r, where Coulomb gives ${num(1 / (1 - u) ** 2)} times as much, and along the line of motion the field is ${num(1 - b * b)} of that: ${num(factor)}.`,
      // Another way: from the place where it is now. While the news ran 100 parts of the way, the charge has moved on.
      proof: () => { const place = (100 - u * 100) / 100, coulomb = 1 / place ** 2; return (coulomb * (1 - b * b) * value) / factor; },
    };
  }
  const b2 = r.pick([0, 0.1, 0.2, 0.25, 0.4, 0.5, 0.6, 0.8]);
  if (b2 >= b) return null;
  const u2 = coming ? b2 : -b2, factor2 = (1 + u2) / (1 - u2), E1 = r.pick([10, 12, 20, 30, 45, 60, 90, 120]), value = (E1 * factor2) / factor;
  return {
    question: `${many} flies straight ${way} you at ${b} of light speed, and its electric field at your place is ${E1} V/m at this moment. Just now the news arrives that it suddenly ${b2 ? `slowed down to ${b2} of light speed` : "stopped"}. How strong is the electric field right after that?`,
    right: { value, why: `The distance in the news is the same before and after. Only the speed has changed. The field is (1 + u/c)/(1 − u/c) times the plain one. This factor goes from ${num(factor)} to ${num(factor2)}. So ${E1} × ${num(factor2)} / ${num(factor)} = ${num(value)} V/m.` },
    wrong: [
      { value: E1, why: "The distance in the news is still the same, that is true. But the second part of the law follows the speed, and that has changed at once.", mistake: "one-part-only", work: ["Same distance, same field."] },
      { value: (E1 * (1 - u)) / (1 - u2), why: "That is how the voltage changes. The field also has the change of the seen distance in it.", mistake: "one-part-only", work: [`${E1} × ${num(1 - u)} / ${num(1 - u2)} = ${num((E1 * (1 - u)) / (1 - u2))} V/m`] },
      { value: (E1 * factor) / factor2, why: `The fraction is upside down. The motion made the field ${coming ? "stronger" : "weaker"} than at rest. So with less motion it must come ${coming ? "down" : "up"}.`, mistake: "upside-down", work: [`${E1} × ${num(factor)} / ${num(factor2)} = ${num((E1 * factor) / factor2)} V/m`] },
    ],
    typed: { unit: "V/m", hint: "On the line the field is (1 + u/c)/(1 − u/c) times the plain one. Work out this factor before and after." },
    solution: ["On the line of motion the third part of the law is zero, and the first two together give (1 + u/c)/(1 − u/c) times q/(4πε₀ r²).", `Before, with u/c = ${num(u)}: ${num(1 + u)} / ${num(1 - u)} = ${num(factor)}.`, `After, with u/c = ${num(u2)}: ${num(1 + u2)} / ${num(1 - u2)} = ${num(factor2)}.`, `The old distance r is the same in both, so the field changes to ${E1} × ${num(factor2)} / ${num(factor)} = ${num(value)} V/m.`],
    sense: `The field jumps, and still there is no flash here on the line. The jump gets weaker with distance as 1/r², not as 1/r, so it is not light.`,
    // Another way: the slope of the seen distance before and after, put into the law with the parts.
    proof: () => { const law = (v: number) => { const seen = (t: number) => seenAt(t, 10, v); return 1 / seen(10) ** 2 + seen(10) * slope((t) => 1 / seen(t) ** 2, 10, 1e-4); }; return (E1 * law(u2)) / law(u); },
  };
}

/** Steady motion: the voltage from the place where the charge is now. */
function present(r: Random, level: Level): Made | null {
  const b = r.pick([0.28, 0.5, 0.6, 0.6, 0.8, 0.8, 0.9, 0.96]), left = 1 - b * b, root = Math.sqrt(left), q = r.pick([1, 2, 3, 4, 5, 6, 8]), thing = r.pick(["A charged ball", "A bunch of protons", "A charged grain", "A charged bead"]);
  if (level === 1) {
    const s = r.pick([0.5, 1, 1.5, 2, 3, 4, 5, 6]), side = r.chance(0.65), rest = volts(q, s), value = side ? rest / root : rest;
    return {
      question: `${thing} with ${NANO(q)} flies along a straight line at a steady ${b} of light speed. Right now it is ${side ? `exactly beside you, ${s} m from you` : `on a line that runs through your place, ${s} m short of you and coming straight at you`}. What voltage do you find? (At rest, a billionth of a coulomb makes 9 V at 1 m.)`,
      right: { value, why: side ? `Beside the line D = √(1 − ${b}²) × ${s} = ${num(root * s)} m. So the voltage is 9 × ${q} / ${num(root * s)} = ${num(value)} V.` : `Straight ahead s = 0 and D is just the present distance, ${s} m. So 9 × ${q} / ${s} = ${num(value)} V, as if it were at rest there.` },
      wrong: side ? [
        { value: rest, why: "That is the voltage of a charge at rest at this place. To the side of a moving one it is higher, by 1/√(1 − v²/c²).", mistake: "plain-coulomb", work: [`9 × ${q} / ${s} = ${num(rest)} V`] },
        { value: rest / left, why: "The root is missing. Below the line stands √(1 − v²/c²), not 1 − v²/c².", mistake: "one-part-only", work: [`${num(rest)} / ${num(left)} = ${num(rest / left)} V`] },
        { value: rest * root, why: "You multiplied by the root. It stands below the line, so the voltage gets higher.", mistake: "upside-down", work: [`${num(rest)} × ${num(root)} = ${num(rest * root)} V`] },
        { value: rest / (1 - b), why: "That factor belongs to the old distance and a charge that comes straight at you. This one is beside you, and you know its present place.", mistake: "wrong-share", work: [`${num(rest)} / ${num(1 - b)} = ${num(rest / (1 - b))} V`] },
      ] : [
        { value: rest / root, why: "The root belongs to the distance off to the side. Straight ahead there is none.", mistake: "wrong-share", work: [`${num(rest)} / ${num(root)} = ${num(rest / root)} V`] },
        { value: rest / (1 - b), why: `That factor goes with the old distance, where it was when the news left. ${s} m is where it is now.`, mistake: "one-part-only", work: [`${num(rest)} / ${num(1 - b)} = ${num(rest / (1 - b))} V`] },
        { value: rest * root, why: "The squeezing works along the motion, but this voltage does not feel it. Put s = 0 into the rule and see what is left.", mistake: "wrong-share", work: [`${num(rest)} × ${num(root)} = ${num(rest * root)} V`] },
      ],
      typed: { unit: "V", hint: "D = √(x² + (1 − v²/c²) s²), with x straight ahead and s off to the side. Which of the two is zero?" },
      solution: [`For steady motion the voltage is q/(4πε₀ D), with D = √(x² + (1 − v²/c²) s²) from the present place.`, side ? `Beside you means x = 0 and s = ${s} m. 1 − ${b}² = ${num(left, 4)}, and its root is ${num(root)}.` : `Straight ahead means x = ${s} m and s = 0. Then D is ${s} m, whatever the speed is.`, side ? `D = ${num(root)} × ${s} = ${num(root * s)} m, and 9 × ${q} / ${num(root * s)} = ${num(value)} V.` : `9 × ${q} / ${s} = ${num(value)} V.`],
      sense: side ? `Higher than the ${num(rest)} V of a charge at rest at the same place. The landscape is squeezed along the motion and raised at the sides.` : "The delay and the gathering cancel exactly here. That is a wonder of steady motion.",
      proof: () => old(q, b, side ? 0 : s, side ? s : 0),
    };
  }
  if (level === 2) {
    const x = r.pick([-6, -4, -3, -2, -1, 1, 2, 3, 4, 6]), s = r.pick([1, 2, 3, 4, 5, 6, 8]), D = Math.sqrt(x * x + left * s * s), value = volts(q, D), plainD = Math.hypot(x, s);
    return {
      question: `${thing} with ${NANO(q)} flies along a straight line at a steady ${b} of light speed. Right now you are ${Math.abs(x)} m ${x > 0 ? "ahead of" : "behind"} it, and ${s} m off to the side. What voltage do you find? (At rest, a billionth of a coulomb makes 9 V at 1 m.)`,
      right: { value, why: `D = √(${Math.abs(x)}² + ${num(left, 4)} × ${s}²) = ${num(D)} m, and 9 × ${q} / ${num(D)} = ${num(value)} V.` },
      wrong: [
        { value: volts(q, plainD), why: "That is the voltage of a charge at rest at this place. The way to the side counts for less when the charge moves.", mistake: "plain-coulomb", work: [`√(${Math.abs(x)}² + ${s}²) = ${num(plainD)} m`, `9 × ${q} / ${num(plainD)} = ${num(volts(q, plainD))} V`] },
        { value: volts(q, Math.sqrt(left * x * x + s * s)), why: "You shortened the wrong side. The factor belongs to the distance off to the side, not to the one along the motion.", mistake: "wrong-share", work: [`√(${num(left, 4)} × ${Math.abs(x)}² + ${s}²) = ${num(Math.sqrt(left * x * x + s * s))} m`, `9 × ${q} / ${num(Math.sqrt(left * x * x + s * s))} = ${num(volts(q, Math.sqrt(left * x * x + s * s)))} V`] },
        { value: volts(q, D * D), why: "The root is missing. x² + (1 − v²/c²) s² is the square of the distance D.", mistake: "one-part-only", work: [`${num(x * x)} + ${num(left * s * s)} = ${num(D * D)}`, `9 × ${q} / ${num(D * D)} = ${num(volts(q, D * D))} V`] },
        { value: volts(q, Math.sqrt(x * x + root * s * s)), why: "You put the root in once too often. Under the big root stands 1 − v²/c² itself.", mistake: "one-part-only", work: [`√(${num(x * x)} + ${num(root)} × ${s * s}) = ${num(Math.sqrt(x * x + root * s * s))} m`, `9 × ${q} / ${num(Math.sqrt(x * x + root * s * s))} = ${num(volts(q, Math.sqrt(x * x + root * s * s)))} V`] },
      ],
      typed: { unit: "V", hint: "D = √(x² + (1 − v²/c²) s²), counted from where the charge is now." },
      solution: [`Steady motion, so work from the present place: x = ${num(Math.abs(x))} m along the line and s = ${s} m to the side.`, `1 − v²/c² = 1 − ${b}² = ${num(left, 4)}.`, `D² = ${num(x * x)} + ${num(left, 4)} × ${s * s} = ${num(D * D, 4)}, so D = ${num(D)} m.`, `The voltage is 9 × ${q} / ${num(D)} = ${num(value)} V.`],
      sense: `It is ${num(100 * (value / volts(q, plainD) - 1), 2)}% higher than for a charge at rest at this place. Ahead of it or behind it makes no difference, although the news comes from quite different moments.`,
      proof: () => old(q, b, x, s),
    };
  }
  const kind = r.int(0, 2), s = r.pick([1.5, 2, 3, 4, 6, 8, 9, 12]);
  if (kind === 0) {
    const x = r.pick([0, 0, 0, 1, 2, 3, 4]), far = (b * x + Math.sqrt(x * x + left * s * s)) / left, time = r.chance(0.5), value = time ? far / C : b * far, plainD = Math.hypot(x, s);
    return {
      question: `${thing} flies along a straight line at a steady ${b} of light speed. Right now ${x ? `you are ${x} m ahead of it and ${s} m off to the side` : `it is exactly beside you, ${s} m away`}. ${time ? `How old is the news that you get from it now, in ${NS}? Light goes 0.3 m in a billionth of a second.` : "How many meters farther back was it when the news left that reaches you now?"}`,
      right: { value, why: `From the old place you were ${x ? `${x} + ` : ""}${b} r ahead and ${s} m to the side. r² = (${x ? `${x} + ` : ""}${b} r)² + ${s}² gives r = ${num(far)} m. ${time ? `Light needs ${num(far)} / 0.3 = ${num(value)} ${NS} for that.` : `In that time it flew ${b} × ${num(far)} = ${num(value)} m.`}` },
      wrong: [
        { value: time ? plainD / C : b * plainD, why: `You used the present distance, ${num(plainD, 4)} m. But the charge moved on in the meantime. The news comes from the old place, and that was farther away.`, mistake: "one-part-only", work: [time ? `${num(plainD, 4)} / 0.3 = ${num(plainD / C)}` : `${b} × ${num(plainD, 4)} = ${num(b * plainD)} m`] },
        { value: time ? (b * far) / C : far, why: time ? "That is the time light would need for the way the charge has flown. The news had to come from the old place to you." : `${num(far)} m is how far away the old place is from you. The charge itself flew only ${b} of that.`, mistake: "one-part-only", work: [time ? `${num(b * far)} / 0.3 = ${num((b * far) / C)}` : `r = ${num(far)} m`] },
        { value: time ? far * C : far / b, why: time ? "You multiplied by the speed. A distance divided by a speed gives a time." : "You divided by the share of light speed. The charge is slower than light, so in the same time it gets less far.", mistake: "upside-down", work: [time ? `${num(far)} × 0.3 = ${num(far * C)}` : `${num(far)} / ${b} = ${num(far / b)} m`] },
      ],
      typed: { unit: time ? NS : "m", hint: "Call the old distance r. While the news runs r, the charge flies v/c times r. Draw the triangle and use Pythagoras." },
      solution: [`Call the old distance r. While light runs r, the charge flies ${b} r.`, `So from the old place you are ${x ? `${x} + ` : ""}${b} r ahead and ${s} m to the side.`, `Pythagoras: r² = (${x ? `${x} + ` : ""}${b} r)² + ${s}².${x ? "" : ` So ${num(left, 4)} × r² = ${num(s * s)}.`}`, `This is true for r = ${num(far)} m. Check: ${num(far, 5)}² = ${num(far * far, 4)}, and ${num(x + b * far, 5)}² + ${s}² = ${num((x + b * far) ** 2 + s * s, 4)}.`, time ? `The news is ${num(far)} / 0.3 = ${num(value)} ${NS} old.` : `The charge flew ${b} × ${num(far)} = ${num(value)} m since then.`],
      sense: `The old place is ${num(far)} m from you, farther than the present ${num(plainD, 4)} m. The nearer to light speed, the farther back you look.`,
      proof: () => { let back = 0; const fine = far / 200000; while (Math.hypot(x + back, s) > back / b) back += b * fine; return time ? back / b / C : back; },
    };
  }
  if (kind === 1) {
    const k = r.pick([1.25, 1.5, 5 / 3, 2, 2.5, 3, 4]), rest = volts(q, s), value = Math.sqrt(1 - 1 / (k * k));
    if (Math.abs(rest * k - round(rest * k, 4)) > 1e-9) return null;
    return {
      question: `A ball with ${NANO(q)} flies past you at a steady speed. Just as it is exactly beside you, ${s} m away, the voltage at your place is ${num(rest * k, 4)} V. How fast is it, as a share of light speed? (At rest, a billionth of a coulomb makes 9 V at 1 m.)`,
      right: { value, why: `At rest it would be ${num(rest)} V, so the factor is ${num(k)}. Then √(1 − v²/c²) = 1/${num(k)}, and v/c = √(1 − 1/${num(k)}²) = ${num(value)}.` },
      wrong: [
        { value: 1 - 1 / k, why: "You used the factor 1/(1 − u/c). That goes with the old distance and a charge that comes straight at you. Beside you it is the root.", mistake: "wrong-share", work: [`1 − 1/${num(k)} = ${num(1 - 1 / k)}`] },
        { value: 1 - 1 / (k * k), why: "That is v²/c². The root is still missing.", mistake: "one-part-only", work: [`1 − 1/${num(k)}² = ${num(1 - 1 / (k * k))}`] },
        { value: 1 / k, why: "That is √(1 − v²/c²), what is left. The speed has to be found from it.", mistake: "one-part-only", work: [`${num(rest)} / ${num(rest * k, 4)} = ${num(1 / k)}`] },
      ],
      typed: { unit: "× light speed", hint: "How many times the voltage at rest is it? That is 1/√(1 − v²/c²)." },
      solution: [`At rest at ${s} m it would make 9 × ${q} / ${s} = ${num(rest)} V.`, `You find ${num(rest * k, 4)} / ${num(rest)} = ${num(k)} times as much. Beside the line this factor is 1/√(1 − v²/c²).`, `So 1 − v²/c² = 1/${num(k)}² = ${num(1 / (k * k))}, and v²/c² = ${num(1 - 1 / (k * k))}.`, `The root is ${num(value)} of light speed.`],
      sense: `Compare with the lesson: at 0.8 of light speed the voltage beside the charge is 1.67 times that of one at rest.`,
      proof: () => solve((v) => old(q, v, 0, s) - rest * k, 0, 0.9999),
    };
  }
  const a = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), ahead = r.chance(0.5), value = ahead ? a / root : a * root;
  return {
    question: ahead
      ? `${thing} flies at a steady ${b} of light speed. ${a} m straight ahead of its present place the voltage has a certain value. How far off to the side, level with the charge, do you find the same voltage, in meters?`
      : `${thing} flies at a steady ${b} of light speed. ${a} m off to the side, level with its present place, the voltage has a certain value. How far straight ahead do you find the same voltage, in meters?`,
    right: { value, why: `The voltage is the same where D is the same. Ahead D is x, to the side it is √(1 − ${b}²) s = ${num(root)} s. So ${ahead ? `s = ${a} / ${num(root)}` : `x = ${num(root)} × ${a}`} = ${num(value)} m.` },
    wrong: [
      { value: a, why: "That is so around a charge at rest. When it moves, the surfaces of equal voltage are flattened along the motion.", mistake: "plain-coulomb", work: [`The same distance: ${a} m`] },
      { value: ahead ? a * root : a / root, why: "The factor went the wrong way. The landscape is squeezed along the motion, so the same voltage lies closer in ahead and farther out at the sides.", mistake: "upside-down", work: [ahead ? `${a} × ${num(root)} = ${num(a * root)}` : `${a} / ${num(root)} = ${num(a / root)}`] },
      { value: ahead ? a / left : a * left, why: "The root is missing. Lengths are squeezed by √(1 − v²/c²).", mistake: "one-part-only", work: [ahead ? `${a} / ${num(left)} = ${num(a / left)}` : `${a} × ${num(left)} = ${num(a * left)}`] },
    ],
    typed: { unit: "m", hint: "The voltage depends only on D = √(x² + (1 − v²/c²) s²). Make D the same for both places." },
    solution: ["Two places have the same voltage when they have the same D.", `Straight ahead D = x. Level with the charge D = √(1 − ${b}²) × s = ${num(root)} s.`, ahead ? `So ${num(root)} s = ${a}, and s = ${a} / ${num(root)} = ${num(value)} m.` : `So x = ${num(root)} × ${a} = ${num(value)} m.`],
    sense: "The surfaces of equal voltage are balls that were pressed flat along the motion. At low speeds you would not notice.",
    proof: () => (ahead ? solve((w) => old(1, b, 0, w) - old(1, b, a, 0), 0.01, 1000) : solve((w) => old(1, b, w, 0) - old(1, b, 0, a), 0.01, 1000)),
  };
}
/** The same voltage from old news: goes back along the path until light from there arrives now, then uses r (1 − u/c). */
function old(q: number, b: number, x: number, s: number): number {
  const far = solve((d) => d - Math.hypot(x + b * d, s), 0, (2 * (Math.abs(x) + s)) / (1 - b)), u = (b * (x + b * far)) / far;
  return volts(q, far) / (1 - u);
}

const STEADY = ["glides straight ahead at 0.9 of light speed, always equally fast", "drifts along a straight line, slowly and evenly", "flies straight through empty space at a steady 1,000 km/s"] as const;
const SHAKEN = ["goes around a ring, always equally fast", "swings back and forth on a spring", "is braked hard in a block of metal", "gets faster and faster along a straight line", "is bent to the side by a magnet, without changing its speed", "runs to the end of a rod and back, again and again"] as const;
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
        const right = r.pick(STEADY), [w1, w2] = r.some(SHAKEN, 2), miss = (w: string) => ({ text: `It ${w}`, value: w, why: bends(w) ? "Its speed is steady, but its direction changes all the time. That is a change of motion too, and it makes light." : "It keeps to its line, but its speed changes. That is a change of motion too, and it makes light.", mistake: "one-part-only" });
        return {
          question: `${thing} can move in different ways. In which of these does it send out no light: it ${right}, it ${r.chance(0.5) ? `${w1}, or it ${w2}` : `${w2}, or it ${w1}`}?`,
          right: { text: `It ${right}`, value: right, why: "Neither its speed nor its direction changes. For someone riding along it lies still, and a charge at rest does not shine." },
          wrong: [miss(w1), miss(w2)],
          solution: ["Do not ask how fast it goes. Ask whether the motion changes.", `If it ${right}, both speed and direction stay the same. So there is no acceleration and no light.`, "In the two other cases the speed or the direction changes, so light goes out."],
          sense: "A fast charge can be perfectly dark, and a slow one that is shaken sends radio waves.",
          proof: () => [right, w1, w2].find((w) => !shakes(w))!,
        };
      }
      const right = r.pick(SHAKEN), [w1, w2] = r.some(STEADY, 2), miss = (w: string) => ({ text: `It ${w}`, value: w, why: "It moves, but nothing about its motion changes. For someone riding along it is at rest, and then it does not shine for anyone.", mistake: "motion-makes-light" });
      return {
        question: `${thing} can move in different ways. In which of these does it send out light: it ${w1}, it ${w2}, or it ${right}?`,
        right: { text: `It ${right}`, value: right, why: bends(right) ? "Its speed is steady, but its direction changes at every moment. That is acceleration, and it makes light." : "Its speed changes, and that is acceleration. It makes light." },
        wrong: [miss(w1), miss(w2)],
        solution: ["Light comes from a change of motion, not from motion.", "Two of the three run straight on and equally fast. Their fields go along with them, and nothing breaks away.", `If it ${right}, ${bends(right) ? "its direction changes" : "its speed changes"}. So this one shines.`],
        sense: "How fast it goes makes no difference to the question whether it shines. It only changes how strongly, once it is accelerated.",
        proof: () => [right, w1, w2].find(shakes)!,
      };
    }
    const b = r.pick(SPEEDS), d = r.pick([2, 3, 5, 6, 10, 12, 20]), value = b * d, straight = r.pick(["straight across your view", "along a straight line", "straight past you"]);
    return {
      question: `${thing} flies ${straight} at a steady ${b} of light speed. The news you get now left it when it was ${d} m away. How far ahead of that old place does its electric field at your place point from, in meters?`,
      right: { value, why: `While the news ran ${d} m to you, it flew on by ${b} × ${d} = ${num(value)} m. For steady motion the field points from where it is now.` },
      wrong: [
        { value: 0, why: "That is where you see it, because light comes from there. But the field has the speed in it as well and points from where the charge has got to.", mistake: "from-where-seen", work: ["Old news, old place."] },
        { value: d, why: `That is how far light has run. The charge is slower, only ${b} of light speed.`, mistake: "one-part-only", work: [`${d} m`] },
        { value: d / b, why: "You divided by the share of light speed. The charge is slower than light, so it gets less far.", mistake: "upside-down", work: [`${d} / ${b} = ${num(d / b)} m`] },
      ],
      typed: { unit: "m", hint: "How far does the charge fly while its news travels to you?" },
      solution: [`The news needs the time in which light runs ${d} m.`, `In the same time the charge flies ${b} times as far: ${b} × ${d} = ${num(value)} m.`, "In steady motion the field points from the present place. The second part of the law makes up for the delay."],
      sense: "You see it at the old place and feel it from the new one. If it moves steadily, the two do not agree, and that is all right.",
      proof: () => { let light = 0, charge = 0; while (light < d - 1e-9) { light += 0.001; charge += 0.001 * b; } return charge; },
    };
  }
  if (level === 2) {
    const R = r.pick([3, 6, 9, 12, 15, 30]), b = r.pick([0.1, 0.2, 0.4, 0.5, 0.6, 0.8]), full = R / C, t = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]) * full, gone = b * C * t, act = r.int(0, 2), who = r.pick(["A charge", "A proton", "A charged ball"]);
    const what = ["stops at once", "bounces straight back at the same speed", "is thrown straight up along the wall at the same speed"][act], T = solve((q) => q + Math.hypot(R, b * C * q) / C - t, -1e5, 0), back = -b * C * T;
    const say = (n: number) => `${num(n)} m beyond the wall`, now = ["At the wall, where it is now", `${num(gone)} m in front of the wall, where it is now`, `At the wall, but ${num(gone)} m up, where it is now`][act];
    if (gone < 0.1) return null;
    return {
      question: `${who} has been flying steadily at ${b} of light speed. At time 0 it hits a wall and ${what}. You stand ${R} m from that place, off to the side. Where does its electric field at your place point from at time ${ns(t)}? Light goes 0.3 m in a billionth of a second.`,
      right: { text: say(gone), value: `beyond ${num(gone)}`, why: `The news of the wall needs ${R} / 0.3 = ${num(full)} ${NS} to reach you. Until then your news says that it flies on steadily, and by now that would be ${b} × 0.3 × ${num(t)} = ${num(gone)} m beyond the wall.` },
      wrong: [
        { text: now, value: "now", why: `You cannot know that yet. The news of the wall is on its way until time ${num(full)}.`, mistake: "at-once" },
        { text: `${num(back)} m in front of the wall, where it was when your news left`, value: "old", why: "From there comes the light by which you see it. But the field has the speed in it too. It points to where steady flight would have taken it.", mistake: "from-where-seen", work: ["Old news, old place."] },
        { text: say(C * t), value: `beyond ${num(C * t)}`, why: `That is how far light runs in this time. The charge would have gone only ${b} times as far.`, mistake: "one-part-only", work: [`0.3 × ${num(t)} = ${num(C * t)} m`] },
      ],
      solution: [`First ask what you know. The news of the wall needs ${R} / 0.3 = ${num(full)} ${NS}. It is only time ${num(t)}, so you have not heard of it.`, "All your news is about steady flight. For steady flight the field points from where the charge would be now.", `Without the wall it would have flown ${b} × 0.3 × ${num(t)} = ${num(gone)} m further.`, `So the field points from a place ${num(gone)} m beyond the wall, although nothing is there.`],
      sense: `At time ${num(full)} the flash of the hit passes you. After that the field points from where the news then says it is.`,
      // Another way: find the moment when your news set out, take place and speed from it, and let the charge run on.
      proof: () => `beyond ${num(round(b * C * T + b * C * (t - T), 6))}`,
    };
  }
  if (r.chance(0.5)) {
    const b = r.pick([0.01, 0.02, 0.05, 0.1]), tau = r.pick([0.1, 0.2, 0.5, 1, 2]), R = r.pick([3, 6, 9, 15, 30, 60, 90, 150, 300]), value = (b * R) / (C * tau), who = r.pick(["An electron", "A bunch of electrons", "A proton"]);
    if (value < 1.5 || value > 5000) return null;
    return {
      question: `${who} flies at ${b} of light speed and is brought evenly to a stop within ${ns(tau)}. You are ${R} m away, at a right angle to its path. How many times stronger is the field of the flash than its ordinary field, q/(4πε₀ r²)? Use the rule for light, q × (sideways acceleration)/(4πε₀ c² r), and c = 0.3 m in a billionth of a second.`,
      right: { value, why: `Divide the two fields: acceleration × r / c². The acceleration is ${b} c / ${tau}, so the ratio is ${b} × ${R} / (0.3 × ${tau}) = ${num(value)}.` },
      wrong: [
        { value: R / (C * tau), why: `The speed is missing. The acceleration is the change of speed, ${b} c, divided by the time.`, mistake: "one-part-only", work: [`${R} / (0.3 × ${tau}) = ${num(R / (C * tau))}`] },
        { value: (b * R * tau) / C, why: "You multiplied by the time of braking. A quicker stop is a larger acceleration and a stronger flash.", mistake: "upside-down", work: [`${b} × ${R} × ${tau} / 0.3 = ${num((b * R * tau) / C)}`] },
        { value: b / (C * tau), why: "The distance does not drop out. The flash falls as 1/r and the ordinary field as 1/r², so their ratio grows with r.", mistake: "wrong-power", work: [`${b} / (0.3 × ${tau}) = ${num(b / (C * tau))}`] },
      ],
      typed: { unit: "times", hint: "Divide the one field by the other. q and 4πε₀ drop out, and what is left is the acceleration times r, divided by c²." },
      solution: ["From the side all of the acceleration goes across your view, so the whole of it counts.", "Ratio = [q a/(4πε₀ c² r)] / [q/(4πε₀ r²)] = a r/c².", `The speed ${b} c is lost within ${ns(tau)}, so a = ${b} c / ${tau}, and a r/c² = ${b} × r / (c × ${tau}).`, `${b} × ${R} / (0.3 × ${tau}) = ${num(value)}.`],
      sense: `The flash is a shell only 0.3 × ${tau} = ${num(C * tau)} m thick. It rushes past in ${ns(tau)}, but while it does, it is ${value > 20 ? "by far " : ""}the strongest field here.`,
      // Another way: the field lines. Outside the shell they point from where the charge would be, inside from where it stopped, and in the shell they must join up.
      proof: () => { const flown = b * C * (R / C), thick = C * tau; return flown / thick; },
    };
  }
  const run = r.pick([5, 10, 20, 30, 40, 50]), b = r.pick([0.4, 0.5, 0.6, 0.8, 0.9]), deg = r.pick([30, 45, 60, 90, 120, 135, 150]), u = b * cosine(deg), value = run * (1 - u);
  return {
    question: `A charge lies still. Suddenly it is shot off at ${b} of light speed, and after ${run} ${NS} it is stopped just as suddenly. You are far away, and its path makes an angle of ${deg}° with the line toward you. How long after the first flash does the second one reach you, in ${NS}?`,
    right: { value, why: deg === 90 ? `It flies across your view, so its distance from you hardly changes. The flashes come ${run} ${NS} apart, just as they were sent.` : `In ${run} ${NS} it gets ${u > 0 ? "closer" : "farther away"} by ${num(Math.abs(u))} × ${run} = ${num(Math.abs(u) * run, 4)}, in light time. So the second flash comes ${run} ${u > 0 ? "−" : "+"} ${num(Math.abs(u) * run, 4)} = ${num(value)} after the first.` },
    wrong: [
      { value: run, why: "That is the time between start and stop. The second flash sets out from another place, so it has another way to go.", mistake: "only-late", work: ["Both flashes are late by the same time."] },
      { value: run * (1 - b), why: `You used the whole speed. Only the part along the line to you changes the way of the light, and that is ${num(u)} of light speed.`, mistake: "wrong-share", work: [`${run} × (1 − ${b}) = ${num(run * (1 - b))}`] },
      { value: run * (1 + u), why: `The sign is turned around. An angle of ${deg}° means that it ${u > 0 ? "comes closer" : "goes away"}.`, mistake: "lost-sign", work: [`${run} × (1 ${u > 0 ? "+" : "−"} ${num(Math.abs(u))}) = ${num(run * (1 + u))}`] },
      { value: run / (1 - u), why: "You divided. The film of its flight is squeezed or stretched by the factor 1 − u/c, so the time has to be multiplied by it.", mistake: "upside-down", work: [`${run} / ${num(1 - u)} = ${num(run / (1 - u))}`] },
    ],
    typed: { unit: NS, hint: "Both changes of motion send a flash. How much shorter or longer is the way of the second one?" },
    solution: ["The start is a change of motion and sends out a flash. So does the stop. In between it flies steadily and is dark.", `Of its speed the part ${b} × cos ${deg}° = ${num(u)} points toward you.`, deg === 90 ? "That is zero, so both flashes have the same way to go." : `So at the stop it is ${u > 0 ? "closer" : "farther away"} by ${num(Math.abs(u))} × ${run} = ${num(Math.abs(u) * run)}, counted in billionths of a second of light time.`, `The second flash comes ${run} × (1 ${u < 0 ? "+" : "−"} ${num(Math.abs(u))}) = ${num(value)} ${NS} after the first.`],
    sense: u > 0.3 ? "The two flashes are pushed together. This is why light from very fast charges comes in such short, sharp bursts." : "Seen from the line of flight ahead they would be pushed together most, and from behind pulled apart most.",
    proof: () => { const far = 1e6, at = (T: number) => [b * C * T * cosine(deg), b * C * T * sine(deg)], arrives = (T: number) => { const [x, y] = at(T); return T + Math.hypot(far - x, y) / C; }; return arrives(run) - arrives(0); },
  };
}

const ideas: Idea[] = [
  {
    id: "old-news", name: "How old is the news?",
    spot: "Something changes at one place, and the question is when it is noticed at another, or which moments are mixed in one reading.",
    teach: [
      "You see lightning, and you count until the thunder comes. If you count 6 seconds, it struck 2 km away, because sound needs about 3 seconds for a kilometer. The thunder tells you about something that is already over. A storm may have moved on since then, and you would not hear it.",
      "With light and with fields it is the same, only about a million times faster: 0.3 m in a billionth of a second, or 300,000 km in a second. What you feel now set out a time r/c ago. For the Moon that is 1.3 seconds, for the Sun 8 minutes, across a table three billionths of a second.",
      "If several things act on you, each one has its own delay. Two friends clap at the same moment, one near and one far. You hear two claps. In the same way your meter adds old news of different ages. So work out for each source by itself when its news arrives, and only then add.",
    ],
    see: {
      demo: { plot: "kick" },
      guess: "A charge gets a kick at about 2 billionths of a second. You stand 3 m away. Move to 6 m. How much later does the answer of the field come, and by how much does it shrink?",
      saw: "At 3 m the news takes 10 billionths of a second and the field reaches 0.33. At 6 m it takes 20, and 0.17 is left. Twice as far means twice as late and half as strong. Before the news arrives the curve is perfectly flat, as if nothing had happened.",
    },
    plan: [
      "For each source write down when it changes and how far away it is.",
      "Travel time = distance / c. In billionths of a second: meters divided by 0.3.",
      "Arrival = time of the change + travel time. Until then you feel the old state.",
      "Several sources: do this for each one alone, and add at the end.",
    ],
    say: {
      ask: "A friend looks at the stars and says: \"That is what the sky looks like tonight.\" What is not quite right about that?",
      points: ["Light needs time to get here", "The distances of the stars are very different", "So the friend sees each star at another moment of the past", "Some may have changed since then, and nobody here could know"],
      model: "The friend sees what the light brings tonight, and this light set out at very different times. From a near star it is a few years old, from a far one thousands of years. So the picture is put together from many different moments. If one of those stars has changed since then, nobody on the Earth can know it yet.",
    },
    step: "Yesterday's news",
    before: { lesson: "waves-in-space", what: "a wave that slides along at speed c and keeps a record of its source" },
    make: oldNews,
  },
  {
    id: "delay-in-potentials", name: "The delay goes into φ and A", concept: true,
    spot: "The question is where the delay belongs, why the late potential has just this form, or what the formulas say when nothing changes.",
    teach: [
      "In a wide country it is equally warm everywhere, and each hour it gets one degree warmer. You sit in the capital, and messengers on foot bring you reports. From a village one hour away you hear 19 degrees, from one two hours away 18, while your own thermometer shows 20. On your map it gets colder with distance. This slope is not in the country. The delay has made it.",
      "The voltage around a changing charge is such a map: φ = q/(4πε₀ r), with q taken at the time t − r/c. Go one step outward, and two things change. You are farther away, so 1/r is smaller. And your news is older. Both make a slope, and slopes of φ and A are fields.",
      "So the order matters. First the delay goes into φ and A, then you take the slopes. If you take Coulomb's field and only make it late, the second kind of slope is lost, and with it all light.",
      "Why just this form? Very close to the charge there is no delay, and the old law must hold. That fixes the shape. And if nothing changes, old news is the same as fresh news, and the old laws come back by themselves.",
    ],
    see: {
      demo: { plot: "roundwave" },
      guess: "Here a source at the left end shakes at 100 MHz, once in 10 ns. At time 0 there is a crest at 3 m. When did it leave the source? Then stay at 3 m and let time run to 10 ns. What do you find there?",
      saw: "It left 10 ns before, because light runs 3 m in that time. At 10 ns there is a crest at 3 m again, the one that has set out since. So 3 m away you find what the source did 10 ns ago, only weaker by 1/r. That is what t − r/c and the r below the line say.",
    },
    plan: [
      "Ask for each bit of charge or current: how far away is it, and what was it at t − r/c?",
      "Add up φ and A with these old values. Each bit has its own delay.",
      "Only then take slopes and rates of change to get E and B.",
      "Test with the easy case: if nothing changes, the old laws must come out.",
    ],
    say: {
      ask: "Why not take Coulomb's law for the field and put in the charge as it was when its news left?",
      points: ["The field is a slope of the potentials", "One step farther out the news is older as well", "That makes an extra slope, which a late Coulomb field does not have", "This extra slope is the wave, so all light would be missing"],
      model: "Because the field comes from slopes, and the delay itself makes a slope. When I go one step farther out, the potential is smaller since I am farther away, but it is also older news. If the charge is changing, that makes a difference from place to place. A late Coulomb field only has the first of these. The second one is the light. So first comes the delay, in φ and A, and then the slopes.",
    },
    step: "Now add everything up",
    before: { lesson: "maxwells-equations", what: "how E and B come from the potentials φ and A, and the four equations of the same form" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, law, thinks] = r.pick([["A charged ball has been lying still for an hour", "the voltage of a charge at rest", "voltage"], ["A steady current has been running through a coil since yesterday", "the A of a steady current", "A"], ["A battery has kept two metal plates at the same charge for days", "the voltage of charges at rest", "voltage"], ["The same current has been flowing in a long straight wire all day", "the A of a steady current", "A"]] as const);
          return {
            question: `${thing}. You work out its field with the delayed potentials. What comes out?`,
            right: [`Exactly the old law, ${law}`, "At the earlier time everything was just as it is now. So the delay makes no difference."],
            wrong: [[`The old law, but a weaker ${thinks}, because the news is old`, "The age of the news does not weaken it. It only says which moment counts, and here all moments are alike.", "when-or-how-strong"], ["Nothing useful, since the delayed potentials are made for charges that change", "They hold for every case. This is the easiest one: the old value is the same as the new one.", "only-when-changing"]],
            solution: ["The formula takes each charge and current as it was at t − r/c.", "Here nothing has changed for a long time, much longer than any delay.", `So the old values are the present ones, and what is left is ${law}.`],
            sense: "A new law must give back the old one where the old one was right. This is the test.",
            because: "Take the rates of change in the wave equations as zero, and they turn into the old equations for charges at rest and steady currents.",
          };
        },
        (r) => {
          const q = r.pick(["a charge", "the charge at the tip of an aerial", "a charged spot"]), where = r.pick([3, 6, 15]);
          return {
            question: `For ${q} the voltage ${where} m away is q/(4πε₀ r), with q taken at the time t − r/c. What does this t − r/c mean in words?`,
            right: ["The moment when the news set out that reaches you now", "Light needs the time r/c for the way. So go back from now by just that."],
            wrong: [["The time that the news needs to reach you", "That is r/c alone. Taken away from the present time, it gives a moment in the past.", "one-part-only"], ["The moment when a change that happens now will reach you", "For that you would add r/c. What you feel now does not know about the present moment of the charge.", "lost-sign"]],
            solution: ["t is the time on your clock, now.", `r/c is how long the news has been on its way, here ${where} / 0.3 = ${where / 0.3} billionths of a second.`, "So t − r/c is that much earlier: the moment when it left the charge."],
            sense: "The farther away you are, the older the news. That is why r stands behind a minus sign.",
            because: "Try it with r = 0: right at the charge there is no delay, and t − r/c is just t.",
          };
        },
        (r) => {
          const thing = r.pick(["a long charged rod", "a cloud of moving charge", "a large sheet with a changing current", "a whole broadcasting mast"]);
          return {
            question: `You add up the voltage of ${thing}, bit by bit. For which moment do you have to take each bit?`,
            right: ["Each bit for its own earlier moment, depending on its distance from you", "What arrives now from a far bit had to set out earlier than what arrives now from a near one."],
            wrong: [["All bits for the same moment, or the sum would mix different times", "It does mix different times, and it has to. What reaches you together did not set out together.", "only-late"], ["All bits for the present moment, and then the sum is delayed", "There is no single delay for the whole thing. Its parts are at different distances.", "only-late"]],
            solution: ["You measure at one moment, now.", "From each bit there arrives now what left it a time r/c ago, with its own r.", "So the sum is made of old values from many different moments."],
            sense: "If the thing is much smaller than the wavelength, the delays hardly differ, and one of them will do for all.",
            because: "Think of thunder from a long bolt of lightning. It rolls for seconds, because the sound of the far end needs longer than that of the near end.",
          };
        },
        (r) => {
          const what = r.pick(["a tiny spot whose charge changes with time", "the tip of an aerial, where charge comes and goes", "a small ball that is charged and discharged again and again"]);
          return {
            question: `Which of these is the voltage around ${what}?`,
            right: ["q(t − r/c)/(4πε₀ r)", "Coulomb's voltage, with the charge as it was when the news set out."],
            wrong: [["q(t)/(4πε₀ r)", "That takes the charge as it is now. Far away nobody can know that yet.", "at-once"], ["q(t + r/c)/(4πε₀ r)", "That takes the charge as it will be. This solves the equations too, but the news would arrive before anything happened.", "lost-sign"], ["q(t − r/c)/(4πε₀), without the r", "The delay is right. But the news spreads over a larger and larger ball and has to get weaker.", "one-part-only"]],
            solution: ["Outside the spot there is empty space, so φ is a round wave f(t − r/c)/r.", "Very close in there is no delay, and the old law q/(4πε₀ r) must hold.", "So the shape f is the charge itself, and that gives q(t − r/c)/(4πε₀ r)."],
            sense: "Two effects of the distance, and each at its place: later inside the bracket, weaker below the line.",
            because: "At a small distance it turns into Coulomb's law, and at any distance it is a wave that runs outward. Nothing else does both.",
          };
        },
      ],
      2: [
        (r) => {
          const place = r.pick(["30 km from a radio mast", "20 m from a street lamp", "100 light-years from a star", "50 km from a radar", "5 km from a phone mast"]);
          return {
            question: `Someone works out the electric field ${place} with Coulomb's law and the charges as they were when their news set out. How does the result compare with what an instrument at that place shows?`,
            right: ["It is far too weak, because the wave is missing", "A late Coulomb field falls as 1/r². The wave falls as 1/r, and it comes from the slope that the delay makes."],
            wrong: [["It is right, because the delay is in it", "The delay is in it, but only as a lateness. That news gets older with each step outward makes a field too, and it is missing here.", "only-late"], ["It has the right strength, but comes at the wrong time", "The timing is right: each charge was taken at its old moment. The strength is wrong.", "when-or-how-strong"]],
            solution: ["The true field comes from slopes and rates of change of the late φ and A.", "A late Coulomb field is only the first of the three parts of the law. It falls as 1/r².", "The part that follows the acceleration falls as 1/r. Far away it is all that counts, and here it was left out."],
            sense: "With Coulomb's field alone, no star would ever have been seen.",
            because: "The light of the source carries energy to any distance. Fields that fall as 1/r² carry less and less through each larger ball, so they cannot be the light.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} says: "The voltage gets weaker with distance, as it must. That is why the wave around the charge has to have the shape of the charge itself." What is wrong with this reason?`,
            right: ["Any other shape would get weaker just as well", "Every shape fades as 1/r, so this does not pick out one of them. What decides is what happens close to the charge: there the old law must hold."],
            wrong: [["Nothing, because the voltage has to fade far away", "It does fade. But it would do so for any other shape too, so it decides nothing.", "true-but-not-why"], ["The voltage of a wave does not get weaker with distance", "It does, as 1/r. The sentence is true. It is only not a reason.", "when-or-how-strong"]],
            solution: ["Any f(t − r/c)/r is a good wave in empty space, and all of them fade as 1/r.", "So the fading leaves every shape possible.", "Only the place of the source can decide. Close in the delay vanishes, and the voltage must be q/(4πε₀ r).", "That makes f the charge itself."],
            sense: "A good reason must be false for the wrong answers. Test each one that way.",
            because: "Put in a wrong shape, for example twice the charge. It fades just as nicely, and yet it is wrong everywhere.",
          };
        },
        (r) => {
          const thing = r.pick(["the potentials", "φ and A"]);
          return {
            question: `Two ways to work: first put the delay into ${thing} and then take the slopes, or first take the slopes of the old laws and then put in the delay. Does the order matter?`,
            right: ["Yes, light comes out only if the delay goes in first", "Then the slope notices that news gets older with distance, and this extra slope is the light. In the other order it never appears."],
            wrong: [["No, the delay only shifts everything to a later time", "It shifts far places more than near ones. So it changes how the potential differs from place to place.", "only-late"], ["Yes, but only for charges near the speed of light", "Even slow charges send light when they shake. A radio needs no fast electrons.", "only-when-changing"]],
            solution: ["The slope compares two neighboring places.", "With the delay in φ and A these two places have news of different age.", "If the charge changes, that makes an extra difference: the rate of change divided by c.", "Take the slopes first, and this difference is not there."],
            sense: "The extra piece gets one power of r less, so it wins far away.",
            because: "Work out B of a small current both ways: with the delay first you get p′/r² + p″/(c r), and with the slope first only p′/r².",
          };
        },
        (r) => {
          const [name, k] = r.pick([["half", 2], ["a tenth of", 10], ["a third of", 3], ["a quarter of", 4]] as const);
          return {
            question: `Around a small charge that changes with time, the wave equation has two terms, one for place and one for time. You go in to ${name} the distance. Why may one of the two terms be forgotten close to the charge?`,
            right: ["The term for place grows far more than the term for time", `It grows ${num(k ** 3)} times, and the term for time only ${times(k)}. The bend of 1/r goes as 1/r³. The change in time has only the 1/r of φ itself in it. So close in the place wins.`],
            wrong: [["Close to the charge the voltage does not change with time", "The charge changes as before, and so does the voltage next to it. This term is only small beside the other one.", "only-when-changing"], ["Both terms grow alike, so it does not matter which one is kept", `They do not. Work it out for 1/r at ${name} the distance: the bend grows by ${k}³.`, "wrong-power"]],
            solution: ["Close in φ goes as 1/r.", `Its slope goes as 1/r², and the slope of the slope as 1/r³. At ${name} the distance that is ${k}³ = ${num(k ** 3)} times as much.`, `The change in time has the same 1/r as φ, so it is only ${times(k)} as large.`, "Go in far enough, and the term for time is nothing beside the other. What is left is the old law."],
            sense: "Put in another way: close in, the news is so fresh that there is no delay to speak of.",
            because: "At a millimeter light needs three trillionths of a second, and in that time no aerial changes its charge noticeably.",
          };
        },
      ],
      3: [
        (r) => {
          const ring = r.pick(["a ring of wire", "a ring of superconducting wire", "a coil that is closed in itself"]);
          return {
            question: `In ${ring} a perfectly steady current goes around. Each electron moves in a circle, so each one is accelerated all the time. Does this current send out light?`,
            right: ["No, because the current is the same at every moment", "Put the steady current into the delayed potentials: the old value is the present value. So φ and A do not change, and the waves of all the electrons cancel. Only the steady field is left."],
            wrong: [["Yes, because every accelerated charge sends out light", "One alone would. But the others are there too. They follow each other so evenly that nothing about the whole ever changes, and their waves cancel.", "one-part-only"], ["The delayed potentials do not hold here, because nothing changes", "They hold here as well. They say that a steady current makes a steady field.", "only-when-changing"]],
            solution: ["What makes the potentials is the current at each place, not the single electron.", "At every place of the ring the current is always the same. So its old value is its present value.", "φ and A do not change, and there is no wave.", "Seen one by one: each electron sends a wave, but the crests of all of them are spread evenly over the cycle and cancel."],
            sense: "Such currents have run in superconducting rings for years without getting weaker. If they sent out light, they would have to run down.",
            because: "In a superconducting ring the energy stays the same for years, and light would carry some of it away every second.",
          };
        },
        (r) => {
          const ball = r.pick(["A charged ball of gas", "A charged balloon", "A charged star"]);
          return {
            question: `${ball} swells and shrinks, again and again, always perfectly round. Its charge stays the same. What does an instrument outside find?`,
            right: ["A steady field, as if all the charge sat in the middle, and no light", "By Gauss the field outside depends only on the charge inside. That does not change, so nothing can wave."],
            wrong: [["Light in all directions, because its charges are accelerated", "Each bit is accelerated along your line of sight or in a way that is canceled by its partner on the other side. All together they send nothing.", "one-part-only"], ["A field that gets stronger whenever it shrinks, because the charge is denser then", "The charge is denser then, that is true. But its surface is also farther away from you. By Gauss the two cancel exactly.", "one-part-only"]],
            solution: ["By symmetry the field outside points straight out and is equally strong all around.", "Then its flux through a ball around it is 4π r² E, and this must be the charge divided by ε₀.", "The charge does not change. So E at your place is the same at all times.", "Light would have to point across the line to you, and a perfectly round thing has no such direction to choose."],
            sense: "For a star that throws out matter evenly it is the same. To shine like an aerial, a thing must shake to one side.",
            because: "A sideways field on a ball would have to lie flat everywhere, like combed hair, and there is no even way to do that.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), what = r.pick(["a charge that vanishes at noon", "a ball whose charge doubles by itself at noon", "a charge that suddenly appears at noon"]);
          return {
            question: `${who} puts ${what} into the formula for φ, with nothing else changing anywhere. The formula gives an answer. Why should ${who} not trust it?`,
            right: ["Charge has to flow in or out, and this current is missing", "Charge cannot come, go or grow by itself. The flow is a current, and it must go into A. Without it the choice that ties A to φ is broken, and the fields that come out do not obey Maxwell's laws."],
            wrong: [["The formula only holds for charges that do not change", "It holds for changing charges. But they change because charge flows in or out, and that must be put in as well.", "only-when-changing"], ["In the formula the voltage changes only later, and it ought to change at once", "That it changes later is quite right, because news takes time. What is missing is the current.", "at-once"]],
            solution: ["The two delayed sums solve the equations only if the outflow of A fits the change of φ.", "This is so when no charge is ever lost: what is missing at one place has flowed away to the next.", `In ${who}'s example charge changes without any current. So A is wrong, and with it E and B.`, "Put in the wire through which the charge comes or goes, and everything fits."],
            sense: "Maxwell's laws have the conservation of charge built in. Break it, and they contradict each other.",
            because: "Put a closed box around the spot. The flux of E through it would change without any current through the box, and the law for the circling of B would then give two different answers.",
          };
        },
        (r) => {
          const [step, cost] = r.pick([["1 m", "3.3 billionths of a second"], ["1.5 m", "5 billionths of a second"], ["60 cm", "2 billionths of a second"], ["30 cm", "one billionth of a second"]] as const);
          return {
            question: `You are 10 km from an aerial, where 1/r is practically the same everywhere around you. You take a step of ${step} farther away. Why does the potential still change noticeably?`,
            right: [`The news at the new place is ${cost} older`, "In that time the current in the aerial has changed. The slope far away comes nearly all from the delay. That is the wave."],
            wrong: [["It does not. If 1/r stays the same, the potential does too", "The distance also sits inside, in t − r/c. For a quickly changing source this makes all the difference.", "only-late"], ["The step weakens the wave, because fields fade with distance", `On 10 km a step of ${step} makes no difference to the strength. It makes a difference to the timing.`, "when-or-how-strong"]],
            solution: ["The potential is p′(t − r/c) divided by r. The distance comes in twice.", `Below the line a step of ${step} on 10 km changes almost nothing.`, `Inside the bracket it makes the news ${cost} older. An FM station goes through a whole cycle in 10 billionths of a second, so its current has clearly changed by then.`, "So the potential differs from place to place, and this slope makes B and E: light."],
            sense: "That is the whole secret of radio: the news gets older with every step, and so the field has a slope however far you go.",
            because: "Walk along with the wave at speed c, and the potential hardly changes at all. So it is the timing and not the distance that makes the difference.",
          };
        },
        (r) => {
          const n = r.pick([2, 3, 4]);
          return {
            question: `A current is switched on at the same moment everywhere in a very long straight wire. You stand ${3 * n} m away. What does A do at your place?`,
            right: [`Nothing for ${10 * n} billionths of a second, and then it grows and keeps growing`, "The nearest piece is heard first. The others are farther away and come later, one after the other. So the news keeps arriving from farther and farther parts of the wire."],
            wrong: [[`Nothing for ${10 * n} billionths of a second, and then it jumps to its final value at once`, "That would be so if the whole wire were at one distance. But each piece has its own distance and so its own delay.", "only-late"], ["It grows from the first moment on, because the current is on everywhere", "The current is on, but no news of it has reached you. Even the nearest piece is too far away at first.", "at-once"]],
            solution: [`The nearest piece is ${3 * n} m away. Its news needs ${3 * n} / 0.3 = ${10 * n} billionths of a second.`, "After that the news arrives from the two pieces a little farther along on both sides, then from the next ones.", "Each adds its part to A, but the far ones add less because of 1/r.", "So A sets in suddenly and then grows more and more slowly."],
            sense: "While A changes, there is an electric field, E = −(rate of change of A). It is strong at first and then dies away, and the steady magnetic field remains.",
            because: `After ${20 * n} billionths of a second you hear all pieces within ${6 * n} m of you, and no others yet, so the sum cannot be complete.`,
          };
        },
      ],
    }),
  },
  {
    id: "three-pieces", name: "Three pieces, near and far",
    spot: "The field of a small shaking rod is asked close in or far out, or two of its pieces with 1/r³, 1/r² and 1/r are compared.",
    teach: [
      "Three runners start side by side, but each loses strength in another way. At every doubling of the distance the first keeps an eighth, the second a quarter, the third half. Close to the start the first may be far ahead. After a few doublings only the third is left. These are the three pieces of the field, with p/r³, p′/(c r²) and p″/(c² r).",
      "From each piece to the next there comes the same factor, ω r/c, or 2π r divided by the wavelength. At one distance it is 1, and there all three are equal: at the wavelength divided by 2π, about a sixth of a wave. Twice as far out the wave is 2 times the middle piece and 4 times the first.",
      "What do they mean? The first is the field of a dipole, as if it stood still. The second mends the delay. The third is the light. It exists only because news gets older with every step. If c were ten times larger, it would be a hundred times weaker.",
      "You cannot just add the three numbers. In a steady swing p″ is always opposite to p, and p′ is a quarter of a cycle away from both. Draw them as turning arrows, two against each other and one across.",
    ],
    see: {
      demo: { plot: "zones" },
      guess: "At 30 MHz all three are equal at 1.59 m. Turn the frequency down to 15 MHz. Does this place move in or out, and how far? Then go to twice that distance. How large are the other two pieces, compared with the wave?",
      saw: "It moves out to 3.18 m, because the waves are twice as long. At twice that distance the middle piece is at 0.5 and the first at 0.25. So a low frequency has a wide near zone, and a high one hardly any.",
    },
    plan: [
      "Wavelength = c / frequency. Divide by 2π: there all pieces are equal.",
      "How many times farther out or closer in are you? Call it k.",
      "Neighboring pieces differ by k, the first and the third by k².",
      "To add them: first minus third, and the second at a right angle to that.",
    ],
    say: {
      ask: "Why does a payment card work only within a few centimeters, though radio waves reach around the world?",
      points: ["The reader works at a low frequency, so its waves are 22 m long", "Within some meters you are in the near zone, where the ordinary field rules", "That field falls as 1/r³, so it is gone after a short way", "The wave that is sent out is very weak at such a frequency from so small a coil"],
      model: "The card reader shakes its field only 13.6 million times a second, and such waves are 22 meters long. A few centimeters away you are deep in the near zone. There the ordinary field rules, the kind that two coils in a transformer share, and it falls with the third power of the distance. Twice as far, an eighth. The part that runs off as a wave is tiny for so small a thing.",
    },
    step: "Three pieces to read",
    before: { lesson: "electromagnetic-radiation", what: "the rule that light follows the sideways acceleration and falls as one over the distance" },
    make: pieces,
  },
  {
    id: "sideways-only", name: "An aerial sends to its sides",
    spot: "Who receives how much around a rod or a shaking charge? Directions, angles, and what faster shaking does to the energy.",
    teach: [
      "Hold a pencil upright at arm's length and move it up and down. You see the full motion. Now let a friend hold it above your head and move it the same way. You look at its tip, and it only comes closer and goes away. Of the motion across your view nothing is left.",
      "A receiver notices just this: how much of the motion goes across its line of sight. At an angle θ from the rod it is the share sin θ. Level with the rod θ is 90° and the share is 1. At 30° from the rod it is a half. Straight above it is zero.",
      "Then the distance: the field goes as 1/r. So write field = (something) × sin θ / r, and work with ratios. The energy goes with the square of that, so at 30° a quarter is left.",
      "And the speed of shaking. The same swing, twice as fast: the speeds are doubled, and they have to be turned around in half the time. That is 4 times the acceleration, 4 times the field, and 16 times the energy.",
    ],
    see: {
      demo: { plot: "aerial" },
      guess: "Read off the field and the energy at 45°. Then go to 30°. Will the energy drop by a third, as the angle does, or by more?",
      saw: "At 45° the field is 0.71 and the energy 0.50. At 30° the field is 0.50 and the energy 0.25. So the energy is halved, though the angle went down only by a third. At 0° and at 180°, above and below, there is nothing at all.",
    },
    plan: [
      "Find the angle between the rod and the line to the receiver.",
      "Direction: a factor sin θ. In a triangle: the way across divided by the slanted way.",
      "Distance: a factor 1/r.",
      "For the energy square the result. For n times the frequency the field gets n², the energy n⁴.",
    ],
    say: {
      ask: "On my old radio I must not point the rod at the station. Why not? Would pointing not help?",
      points: ["The field of the wave lies across the way it comes", "It pushes the electrons in the rod only if it points along the rod", "Pointing the rod at the station puts it along the way of the wave", "Then the field lies across the rod and drives no current along it"],
      model: "The wave comes from the station, and its electric field lies across that direction. To make a current, the field has to push electrons along the rod. If I point the rod at the station, the field goes across the thin rod and can push nothing along it. If I hold it at a right angle to the direction of the station, along the field, the push goes the full length. Sending works the same way.",
    },
    step: "A real antenna",
    make: around,
  },
  {
    id: "gathered-longer", name: "News that runs along with the charge",
    spot: "The voltage of a fast charge is asked from the place where its news left, or the question is what the factor 1/(1 − u/c) means.",
    teach: [
      "You overtake a truck on the highway. It is 20 m long and drives at 80 km/h, you drive at 100. You gain only 20 km/h, so you are beside it for a long time, over a full 100 m of road. A truck that comes toward you is past after 11 m. Neither truck has changed its length. What counts is how fast you move past it.",
      "The voltage at your place is gathered by a wave that closes in on you at speed c. It is you on the highway, and the charge is the truck. If the charge flies toward you, the wave stays inside it for longer and notes more. The factor is 1/(1 − u/c). At half of light speed it is 2. If the charge flies away, it is 1/1.5.",
      "Only motion along the line to you counts, because that is where the wave runs. If the charge flies at an angle θ to this line, take u = v cos θ. Straight across, u is zero and the factor is 1.",
      "The charge itself does not grow. In every atom electrons fly fast around a slow nucleus, and the atom is neutral all the same.",
    ],
    see: {
      demo: { plot: "passby" },
      guess: "At 0.8 of light speed compare two curves: the wrong one, with the old distance and no factor, and the true voltage. On which side is the wrong one too low, while the charge is coming or after it has gone by?",
      saw: "While it comes, at −2, the wrong guess gives 0.10 and the true voltage is 0.48. After it has gone by, at 2, the wrong one gives 0.74, which is too much. Coming, the factor is above 1, and going, it is below 1. With the factor the curve is even on both sides.",
    },
    plan: [
      "Where was the charge when the news left? That distance is r.",
      "Which part of its speed pointed at you then? u = v cos θ, minus if it went away.",
      "First the voltage at rest: q/(4πε₀ r).",
      "Divide by 1 − u/c. Coming must give more, going must give less.",
    ],
    say: {
      ask: "How can the voltage of a charge be twice as high only because it moves, if the charge itself has not grown?",
      points: ["The voltage is added up from news that arrives at one moment", "This news runs toward me at light speed", "A charge that comes toward me runs along with it, so the news stays inside for longer", "The density is the same, but it is gathered over a longer stretch"],
      model: "What I measure is gathered by news that arrives at one moment. It passes the back of the charge first and then the front. If the charge comes toward me, its front runs away from the news, so the news needs longer to get through and picks up more. It is like overtaking a truck. I am beside it for longer than it is long, and still the truck has not grown.",
    },
    step: "The potentials of any moving charge",
    make: gathering,
  },
  {
    id: "seen-film", name: "The film you see, and the field in it",
    spot: "The seen distance and its change r′, the speed of the film, or the electric field straight ahead of or behind a charge.",
    teach: [
      "A friend is on the way home and writes a card every day. Each card has a shorter way than the one before. So the cards arrive less than a day apart, though each was written a day after the last. When the friend travels away, they come more than a day apart. The news is squeezed or stretched by the motion.",
      "For a charge with the speed u toward you, one second of its flight arrives within 1 − u/c seconds. At 0.8 of light speed that is 0.2, so you see a film that runs 5 times too fast. In it the distance shrinks by 0.8 light-seconds in each second, 5 times too fast. You see r shrink at 4 c. Nothing really goes that fast.",
      "This is what the law with the three parts needs: how things look to you. On the line of motion the arrow e does not turn, so the third part is zero. The second part is −2 r′/c times the first. For the 0.8 it is 8 times, and together with the first 9.",
      "In general that is (1 + u/c)/(1 − u/c). And light? Light and B need the arrow e to turn. Along the line of the charge it never does, however hard the charge brakes.",
    ],
    see: {
      demo: { plot: "cusps" },
      guess: "A charge runs around a circle, and you look from the edge. At the top of the curve it comes straight at you. Set the speed to 0.5 and then to 0.8. By what factor is the time squeezed at the top?",
      saw: "2.0 times at 0.5 and 5.0 times at 0.8, just 1/(1 − v/c). The tops become sharp points, because the film races there. At the bottom, where the charge flies away, the film creeps and the curve is wide.",
    },
    plan: [
      "u is the speed toward you, minus if it goes away. The film runs at 1/(1 − u/c).",
      "The seen distance changes at r′ = −u/(1 − u/c).",
      "On the line of motion: field = plain field × (1 − 2 r′/c) = plain field × (1 + u/c)/(1 − u/c).",
      "Check from the present place: r (1 − u/c), Coulomb there, times 1 − v²/c².",
      "Does e turn at your place? If not, there is no light and no B.",
    ],
    say: {
      ask: "If something seems to come at me at four times the speed of light, does that not break the great rule?",
      points: ["What I see is old news", "Each new bit of news has a shorter way, so it comes in too fast", "The thing itself flies at 0.8 of light speed", "The rule is about how fast things and news go, not about how fast a film runs"],
      model: "No. The thing flies at 0.8 of light speed, slower than its own light. But it follows close behind its light. The news from the last second of its flight has a much shorter way to me than the news from the second before, so it comes in almost on top of it. I see a film that runs five times too fast. Only the film is that quick, not the thing.",
    },
    step: "Going deeper: a film that runs too fast",
    before: { lesson: "light-and-motion", what: "how the motion of a source changes the rhythm in which its light arrives" },
    make: film,
  },
  {
    id: "from-the-present", name: "Steady motion: count from where it is now",
    spot: "A charge flies steadily, and its present place is known. Asked is the voltage, the old place, or where the same voltage is found.",
    teach: [
      "Think of a heap of sand that is carried along on a flat cart. The top of the heap is always above the cart. It does not trail behind, however fast the cart goes. The voltage around a steadily moving charge is such a heap. It goes along with the charge, with its top at the charge, though every bit of it is made of old news.",
      "Only its shape is different from that of a charge at rest. It is squeezed along the motion. With x ahead and s to the side, use D = √(x² + (1 − v²/c²) s²) in place of the distance. At 0.6 of light speed 1 − 0.36 is 0.64, and the root is 0.8.",
      "So 4 m to the side counts like 3.2 m, and the voltage there is higher. 4 m straight ahead counts like 4 m. Someone who asks for equal voltages finds a ball that is pressed flat along the motion.",
      "The two ways agree. From the old place: r = 5 m, and r (1 − u/c) is 5 × 0.64 = 3.2 m. From the present one: 0.8 × 4 = 3.2 m. The delay has hidden itself completely. But this holds only as long as the motion is steady.",
    ],
    see: {
      demo: { plot: "passby" },
      guess: "Set the speed to 0.6. How high is the true voltage just when the charge is beside you, if a charge at rest there gives 1? Try 0.8, 1.0 or 1.25 as a guess. Then look far out, at 4 and at −4.",
      saw: "It is 1.25, which is 1 divided by 0.8. Far ahead and far behind the true curve and the one for rest nearly meet, at 0.245 and 0.243. The squeezing shows only at the sides. And the curve is the same on both sides of zero, so nothing trails behind.",
    },
    plan: [
      "Is the motion steady? Only then may you start from the present place.",
      "x is the way along the motion, s the way to the side.",
      "D = √(x² + (1 − v²/c²) s²). Straight ahead it is x, beside the charge √(1 − v²/c²) s.",
      "Voltage = q/(4πε₀ D).",
      "For the old place: while light runs r, the charge flies r v/c. Draw the triangle.",
    ],
    say: {
      ask: "The news of a charge is old. How can its voltage be exactly even around the place where it is now?",
      points: ["The old news says where it was and how fast it was going", "For steady motion that is enough to know where it is now", "The delay and the longer gathering together make up for the old place exactly", "If the charge has changed its motion since then, the field points to the wrong place"],
      model: "Because in steady motion the present follows from the past. The news tells where the charge was, and also how fast it was going. In the formula the old distance is too large, and the longer gathering makes up for it, exactly. So the voltage lies evenly around the present place, as if it had known. But it has only been a good guess. If the charge has hit a wall in the meantime, the guess is wrong.",
    },
    step: "Steady motion",
    make: present,
  },
  {
    id: "steady-or-flash", name: "Steady is dark, change is a flash",
    spot: "Does this charge send out light? Where does its field point from after it has suddenly stopped? How strong and how long is the flash?",
    teach: [
      "A ship sends one message each day: \"All is well, course north, 20 km an hour.\" On land they move a pin on the map by 480 km a day. The pin is right as long as the ship keeps its course. If it stops, the pin runs on, until the next message comes. Then it has to jump.",
      "The field of a charge is such a pin. It points from where steady flight would have taken the charge by now. If the charge has hit a wall, the field far away does not know it yet. It points to a place beyond the wall where nothing is.",
      "The news of the stop runs outward as a ball that grows at speed c. Inside, the lines come from the stopped charge. Outside, they still come from the pin. Field lines cannot end in empty space, so within a thin shell they must run sideways to join. This sideways piece is the flash. It is what we call light.",
      "So steady motion is dark, however fast. For the rider beside the charge it even lies still. Any change makes a shell: faster, slower, or only a new direction. The more sudden the change, the thinner the shell and the stronger the flash.",
    ],
    see: {
      demo: { widget: "fastcharge" },
      guess: "Choose the sudden stop at 90% of light speed, and set the time since the stop to 4 ns. How far has the news come by then? And where do the lines outside point from?",
      saw: "The news has gone 1.2 m. Inside that ball the lines come evenly from the charge at the wall. Outside they still point from a place 1.1 m beyond the wall, where the charge would be. Between the two they run along the shell. Let the time go on, and you see the shell race outward.",
    },
    plan: [
      "Does the speed or the direction change? If not, there is no light.",
      "What is the last news that has reached you? Compare the time with R/c.",
      "If it says steady flight, the field points from where that leads: v × time beyond.",
      "When the news of the change arrives, a flash passes, as long as the change took, seen from your side.",
      "Strength of the flash against the plain field: a r/c², with a the acceleration across your view.",
    ],
    say: {
      ask: "Why does a charge shine when it stops, but not when it races along at nearly the speed of light?",
      points: ["When it flies steadily, its field goes along with it unchanged", "Someone riding along sees it at rest, and then it cannot shine", "When it stops, the far field does not know it yet and still points to where it would be", "In the shell between old and new news the field lines have to run sideways, and that is the light"],
      model: "As long as it flies steadily, its whole field goes along with it, and nothing breaks loose. For someone who rides along it even lies still. When it stops, the field nearby knows it at once, but the field farther out still points to where the charge would have gone. The lines have to be joined in between, so in a thin shell they run sideways. This shell races outward, and that is the flash.",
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
      solution: ["What reaches us now, light or pull, left the Sun 8 minutes ago. It tells about the Sun as it was then.", "If the Sun is pulled aside now, all that has set out before is still on its way to us, and it is unchanged.", "The first news of the change needs 8 minutes, for the light and for the pull alike. Nothing that could tell us of it goes faster."],
      sense: "If the pull changed at once, you could signal with it across the whole sky without delay. In 2017 ripples of gravity and light from the same event arrived within two seconds of each other, after 130 million years on the way.",
    },
    // A signal goes to the Moon, 384,000 km away, and back at 300,000 km/s.
    "1umipsu": {
      idea: "old-news", level: 1,
      typed: [
        { value: 1.28, why: "That is one way. The signal also has to come back.", mistake: "one-part-only", work: ["384,000 / 300,000 = 1.28 s"] },
        { value: 0.391, why: "The fraction is upside down. Time is distance divided by speed.", mistake: "upside-down", work: ["300,000 / 768,000 = 0.391"] },
        { value: 0.78, why: "The fraction is upside down, and the way back is missing as well. Time is distance divided by speed, there and back.", mistake: "upside-down", work: ["300,000 / 384,000 = 0.78"] },
        { value: 0, why: "Radio is fast, but the Moon is far. Even light needs more than a second for one way.", mistake: "at-once", work: ["Radio is there at once."] },
      ],
      solution: ["There and back is 2 × 384,000 = 768,000 km.", "Time is distance divided by speed: 768,000 / 300,000 = 2.56 s."],
      sense: "Light goes seven and a half times around the Earth in a second. The Moon is about nine and a half times around the Earth away, so a bit more than a second for one way is right.",
    },
    // In empty space a round wave may have any shape f at all. How can we be sure that here the shape is the charge itself?
    "14i9c81": {
      idea: "delay-in-potentials", level: 2, options: [{ mistake: "true-but-not-why" }, { mistake: "true-but-not-why" }, null],
      solution: ["In empty space every f(t − r/c)/r is a solution. So empty space cannot tell which shape is there.", "Something else must decide, and that is the spot in the middle.", "Go very close to it. The delay r/c vanishes, and the bend of 1/r becomes so strong that the change in time does not matter any more. There the old law holds: φ = q/(4πε₀ r).", "Compare: f(t)/r = q(t)/(4πε₀ r). So f is the charge, apart from a fixed number. And what is right close in stays right farther out, only later and weaker."],
      sense: "A good reason must rule out the other answers. \"It fades with distance\" is true of every shape, so it rules out nothing.",
    },
    // You stand in line with two small charged balls, one 3 m away and one 9 m away.
    "1c413ch": {
      idea: "old-news", level: 2,
      typed: [
        { value: 30, why: "That is how old the news of the far ball is. The news of the near one is not fresh either, it is 10 billionths of a second old. Take the difference.", mistake: "one-part-only", work: ["9 / 0.3 = 30"] },
        { value: 40, why: "You added the two distances. But the two pieces of news come side by side, not one after the other.", mistake: "one-part-only", work: ["3 + 9 = 12 m", "12 / 0.3 = 40"] },
        { value: 10, why: "That is how old the news of the near ball is. The question asks how much older the other one is.", mistake: "one-part-only", work: ["3 / 0.3 = 10"] },
        { value: 1.8, why: "You multiplied the distance by the speed. A distance divided by a speed gives a time.", mistake: "upside-down", work: ["6 × 0.3 = 1.8"] },
      ],
      solution: ["The news of the near ball needs 3 / 0.3 = 10 billionths of a second to reach you.", "The news of the far ball needs 9 / 0.3 = 30 billionths of a second.", "Both arrive now. So the far one's news is 30 − 10 = 20 billionths of a second older."],
      sense: "20 billionths of a second is two whole cycles of an FM station. So for quick changes it matters a lot.",
    },
    // A friend wants to save work: "Forget the potentials. Take Coulomb's law for the field E ..."
    "4zgbq8": {
      idea: "delay-in-potentials", level: 2, options: [{ mistake: "only-late" }, null, { mistake: "when-or-how-strong" }],
      solution: ["The friend's sum has the right moments in it, but it is only the first of the three parts of the law.", "The fields come from slopes of φ and A. One step farther out the news is not only weaker, it is also older. This makes an extra slope.", "A late Coulomb field was made without that. The second and the third part of the law are missing.", "The third part is the one that falls as 1/r. It is the light, and far away it is nearly everything."],
      sense: "Test it on a star. A Coulomb field falls as 1/r², and over light-years nothing at all would be left. Yet you see the star.",
    },
    // With the delayed potentials, what happens if none of the charges and currents ever changes?
    biibej: {
      idea: "delay-in-potentials", level: 1, options: [{ mistake: "when-or-how-strong" }, { mistake: "only-when-changing" }, null],
      solution: ["The formula takes each charge as it was a time r/c ago.", "If nothing ever changes, it was then the same as now. So the delay makes no difference.", "What is left is q/(4πε₀ r) added up over all charges, and the same for steady currents: the old laws."],
      sense: "It has to be so. The old laws were found with charges at rest and steady currents, and there they were right.",
    },
    // Suppose news took no time at all to travel. What would be left of the magnetic field B of the little aerial?
    "k3beg0": {
      idea: "three-pieces", level: 2, options: [{ mistake: "only-late" }, null, { mistake: "wrong-power" }],
      solution: ["B comes from how A = p′/(4πε₀ c² r) changes when you step outward.", "First reason: 1/r gets smaller. This gives p′/r², with a delay or without one.", "Second reason: the news gets older by the step divided by c, so p′ is a little different. This gives p″/(c r).", "Without a delay the news is equally fresh everywhere. The second reason is gone, and only the piece with 1/r² is left."],
      sense: "Look at the c below the line in p″/(c r). If c were endless, this piece would be zero. No delay, no light.",
    },
    // An FM station sends at 100 MHz, so its waves are 3 m long.
    "10ohg36": {
      idea: "three-pieces", level: 1,
      typed: [
        { value: 300, why: "That is a whole wavelength. There the wave is already about 40 times as strong as the first piece. Divide by 2π.", mistake: "one-part-only", work: ["3 m = 300 cm"] },
        { value: 1885, why: "You multiplied by 2π. The place lies inside the first wavelength, so you have to divide.", mistake: "upside-down", work: ["300 × 6.283 = 1,885"] },
        { value: 150, why: "Half a wavelength is a good guess, but the number that comes out of the law is the wavelength divided by 2π.", mistake: "one-part-only", work: ["300 / 2 = 150"] },
        { value: 95.5, why: "You divided by π. The factor is 2π, one full turn.", mistake: "one-part-only", work: ["300 / 3.1416 = 95.5"] },
      ],
      solution: ["In a steady swing each rate of change brings a factor ω = 2π × frequency. So from one piece to the next there comes the factor ω r/c.", "All three are equal where this factor is 1: r = c/ω = wavelength / 2π.", "300 cm / 6.283 = 47.7 cm."],
      sense: "About a sixth of a wave. When you sit in a room with an FM radio, you are far out in the wave zone of the station, but next to your own small aerial you are not.",
    },
    // A short upright rod is sending. A friend flies a kite with a receiver straight above it.
    "6jfo8p": {
      idea: "sideways-only", level: 1, options: [{ mistake: "same-for-everybody" }, null, { mistake: "like-a-hose" }],
      solution: ["Draw the line from the rod to each friend. The charges in the rod go up and down.", "For the one at the side this motion goes straight across the line of sight. All of it counts, sin 90° = 1.", "For the one with the kite the motion goes along the line of sight. Nothing goes across, sin 0° = 0.", "So only the friend at the side receives the wave. A does go out evenly, but light needs the part of it across the line."],
      sense: "Radio masts stand upright for this reason. They send to the sides, where the people live, and hardly anything straight up.",
    },
    // A proton flies straight at you at 0.8 of light speed. How many times larger is its voltage?
    "1yscpha": {
      idea: "gathered-longer", level: 1,
      typed: [
        { value: 1.25, why: "You divided by 0.8. Below the line stands 1 − 0.8, how fast the news gains on the charge.", mistake: "upside-down", work: ["1 / 0.8 = 1.25"] },
        { value: 0.2, why: "That is 1 − u/c. It stands below the line, so the voltage gets larger, not smaller.", mistake: "upside-down", work: ["1 − 0.8 = 0.2"] },
        { value: 0.556, why: "You used the plus sign. That holds for a charge that flies away from you.", mistake: "lost-sign", work: ["1 / (1 + 0.8) = 0.556"] },
        { value: 1, why: "That would be right for a charge at rest. This one runs along with its own news.", mistake: "plain-coulomb", work: ["The old distance, the old law."] },
        { value: 1.667, why: "You used the root, 1/√(1 − v²/c²). That is for a charge which is just beside you, counted from its present place.", mistake: "wrong-share", work: ["1 / √(1 − 0.64) = 1.67"] },
      ],
      solution: ["The news that arrives now ran through the proton from back to front. The proton moved on at 0.8 c in the same direction.", "So the news gained only 0.2 c on it and stayed inside 1 / 0.2 = 5 times as long as in a proton at rest.", "In the formula: 1/(1 − u/c) with u/c = 0.8 is 1 / 0.2 = 5."],
      sense: "Coming must give more than 1. And at present the proton is at r/5, where a proton at rest would give just 5 times as much.",
    },
    // Does the factor 1/(1 − u/c) mean that a moving charge really becomes larger?
    "1xx2l12": {
      idea: "gathered-longer", level: 2, options: [null, { mistake: "factor-is-charge" }, { mistake: "factor-is-charge" }],
      solution: ["Test the first idea, that charge grows with speed. In every atom the electrons are much faster than the nucleus, and atoms are neutral. So charge does not depend on speed.", "Test the other idea, that the factor is a trick. Measure the voltage of a fast charge, and without the factor the number is wrong. So it is real.", "What is left: the charge is the same, but the news that arrives at one moment was gathered over a longer stretch, because the charge ran along with it."],
      sense: "It also works the other way. If the charge flies away from you, the factor is below 1, and nobody would say that the charge has shrunk.",
    },
    // For those who went deeper: another charge comes straight at you at half of light speed.
    "8lx4wb": {
      idea: "seen-film", level: 3,
      typed: [
        { value: 2, why: "That is the speed of the film, and the factor for the voltage. For the field you need both parts: 1, and −2 r′/c = 2 on top.", mistake: "one-part-only", work: ["1 / (1 − 0.5) = 2"] },
        { value: 4, why: "You put the charge at its present place, r/2, and used Coulomb's law. But straight ahead of a moving charge the field is weaker than that, by 1 − v²/c² = 0.75.", mistake: "plain-coulomb", work: ["(r/2)² = r²/4, so 4 times"] },
        { value: 1, why: "That is only the first part of the law, a late Coulomb field.", mistake: "plain-coulomb", work: ["The first part alone: 1"] },
        { value: 0.333, why: "The sign is turned around. That is the field of a charge that flies away from you.", mistake: "lost-sign", work: ["(1 − 0.5) / (1 + 0.5) = 0.333"] },
      ],
      solution: ["The charge stays on the line to you, so the arrow e does not turn. The third part is zero.", "The film runs at 1/(1 − 0.5) = 2, and this is 1 − r′/c. So r′ = −c: you see the distance shrink at light speed.", "1/r² has the slope −2/r³. So it changes at the rate −2 r′/r³ = 2 c/r³. Times r/c that is 2/r², which is 2 times the first part.", "Together: 1 + 2 = 3 times."],
      sense: "Check it from the present place. The charge is now at r/2, where Coulomb would give 4 times. Straight ahead of a moving charge there is only 1 − 0.25 = 0.75 of that, and 0.75 × 4 = 3.",
    },
    // For those who went deeper: a charge races straight at you and brakes hard, always on the same line.
    ohs646: {
      idea: "seen-film", level: 2, options: [{ mistake: "same-for-everybody" }, null, { mistake: "same-for-everybody" }],
      solution: ["Light is the third part of the law, the second rate of change of the arrow e.", "The charge stays on the line to you, so e always points the same way. It does not matter how hard the charge brakes. e′ and e″ are zero.", "B follows from c B = e × E. On the line E points along e, so B is zero as well.", "What is left are the first two parts: an electric field along the line, which changes as the seen speed changes."],
      sense: "Someone off to the side sees the braking go across the view and gets the flash. So a charge that brakes hard is dark straight ahead and bright around that.",
    },
    // A charge flies past at 0.6 of light speed. Right now it is exactly beside you, 4 m away.
    "1b7w4ya": {
      idea: "from-the-present", level: 2,
      typed: [
        { value: 5, why: "That is the old distance alone. The charge was moving when the news left, so 1 − u/c is needed as well.", mistake: "plain-coulomb", work: ["r = 5 m"] },
        { value: 4, why: "That is the present distance. It would be right for a charge at rest. To the side of a moving one the voltage is higher.", mistake: "plain-coulomb", work: ["s = 4 m"] },
        { value: 2, why: "You took the whole speed. Only 3/5 of it pointed at you when the news left.", mistake: "wrong-share", work: ["5 × (1 − 0.6) = 2"] },
        { value: 2.6, why: "You took 4/5 of the speed. That is the part across the line to you. Along the line it is 3/5.", mistake: "wrong-share", work: ["0.6 × 4/5 = 0.48", "5 × 0.52 = 2.6"] },
        { value: 6.8, why: "The sign is turned around. When the news left, the charge was still coming closer.", mistake: "lost-sign", work: ["5 × (1 + 0.36) = 6.8"] },
      ],
      solution: ["Draw the triangle: from the old place to you it is 5 m, of which 3 m go along the path and 4 m to the side.", "The part of the speed that points along the line to you is 3/5 of it: u/c = 0.6 × 3/5 = 0.36.", "D = r (1 − u/c) = 5 × 0.64 = 3.2 m.", "The other way, from the present place: x = 0 and s = 4, so D = √(1 − 0.36) × 4 = 0.8 × 4 = 3.2 m."],
      sense: "Both ways agree. Less than 4 m, so the voltage beside the charge is higher than that of a charge at rest there.",
    },
    // A charge moves in a straight line at a steady speed through empty space. Does it send out light?
    "1a7vsty": {
      idea: "steady-or-flash", level: 1, options: [{ mistake: "motion-makes-light" }, null, { mistake: "motion-makes-light" }],
      solution: ["Ride along beside it at the same speed. For you it lies still, and a charge at rest sends out nothing.", "Whether light goes out cannot depend on who looks. So it sends out none for anyone.", "In the law: only the part with the acceleration falls as 1/r and can carry energy away. Here the acceleration is zero.", "Its field goes along with it, squeezed along the motion, and nothing breaks away."],
      sense: "If it did shine, it would lose energy and slow down by itself in empty space. Nothing has ever been seen to do that.",
    },
    // A charge has been flying past at a steady speed, one light-second away from you. It hits a wall and stops at once.
    "1uw51sl": {
      idea: "steady-or-flash", level: 2, options: [{ mistake: "at-once" }, { mistake: "from-where-seen" }, null],
      solution: ["The news of the stop needs one second to reach you. After half a second you have not heard of it.", "All your news is still about steady flight. The field of a charge in steady flight points from where it would be now, because the second part of the law adds speed times delay.", "So it points from the place that the charge would have reached half a second after passing the wall.", "Half a second later the flash of the stop passes you, and from then on the field points from the wall."],
      sense: "It is like a pin on a map that is moved on by the last message. It keeps running until the next message comes.",
    },
  },
};
