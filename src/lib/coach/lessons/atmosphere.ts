/** Electricity in the sky: the field of fine weather, the current that leaks down, the storms that pump it back, and lightning. */
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, many, num, PEOPLE, round } from "../write";

/** ε₀, the charge of an ion and the area of the Earth, as the lesson writes them. */
const E0 = 8.85e-12, ION = 1.6e-19, EARTH = 5.1e14;

const mistakes: Mistake[] = [
  {
    id: "volts-are-enough", habit: "names", name: "Lots of volts, so lots of power",
    thinking: "A wall socket has less than 250 volts, and it can run a lamp or even kill you. So hundreds or thousands of volts sound like plenty for anything you might want.",
    why: [
      "Pull off a sweater on a dry day. The spark you hear had something like 10,000 volts behind it, and it only tickled. A car battery has 12 volts and turns over a heavy engine. The difference is how much charge comes, and for how long.",
      "Volts tell you how much work each coulomb can do. If hardly any coulombs come, hardly any work gets done. And through a square meter of fair-weather air, it takes thousands of years for a single coulomb to come down.",
    ],
    fix: "Always ask two questions. How many volts are there, and how many coulombs come each second? Only the two multiplied together give you the power.",
    always: "Power is volts times amperes. One of them alone tells you nothing.",
  },
  {
    id: "post-voltage", habit: "picture", name: "Gave the post the voltage of the air",
    thinking: "The air up there is at hundreds or thousands of volts, and the top of the post is up there too. So it seems natural that they'd be at the same voltage.",
    why: [
      "In a metal post, charge is free to move. If the top were at 500 volts and the foot at zero, charge would run along the post right away and wouldn't stop until the two were equal. The Earth is so big that it hardly notices, so the whole post ends up at the zero of the ground.",
      "You can check this on yourself. When you stand up, your head moves into air that would otherwise be at about 170 volts. You don't feel a thing, because you carry the zero of the ground up with you.",
    ],
    fix: "Ask what's connected to the ground by something that conducts. All of that is at zero, however high it reaches, and the air has to arrange itself around it.",
    always: "If it conducts and stands on the ground, it's at zero all the way to its tip.",
  },
  {
    id: "bad-air-weak-field", habit: "cause", name: "Bad air, weak field",
    thinking: "Dirty air has fewer good carriers, so less current gets through, and it feels like the field should shrink along with it. For the very first moment you're even right, because the current does drop.",
    why: [
      "Think of a road where three lanes merge into one. More cars arrive than can get through, so they pile up, and the jam grows until as many leave as arrive. Plus ions in the air pile up the same way, and the pile pushes harder on the ones below it.",
      "Or picture a line of people passing buckets. If one of them is slow, that's where the buckets collect. The same current has to get through everywhere, so the worst stretch needs the strongest push.",
    ],
    fix: "Start with what's the same everywhere, which is the current. Then ask how much push it needs in each layer. Air that conducts half as well needs twice the field.",
    always: "Same current in every layer, so the worst conductor gets the strongest field.",
  },
  {
    id: "far-is-weak", habit: "limits", name: "Farther away, so weaker",
    thinking: "Most things do get weaker with distance, like a lamp, a voice, or the field around a small charged ball. So it seems natural to expect it here too.",
    why: [
      "The charge on the ground isn't a small ball, though. It lies under you like a floor that reaches to the horizon. The Earth's radius is 6,400 kilometers, so if you go up 10 kilometers, distance alone would weaken the field by only about 0.3 percent.",
      "What we measure is very different. At 10 kilometers, only about a thirtieth of the field is left, so something else must be taking it away. It's the plus charge in the lower air, where most of the field lines begin.",
    ],
    fix: "Ask how big the charge looks from where you are. If it's as wide as a floor, distance doesn't matter, so look for other charge in between.",
    always: "The field of a wide floor of charge doesn't fade with height.",
  },
  {
    id: "handy-cause", habit: "cause", name: "Blamed whatever was nearby",
    thinking: "What you picked is real, it has something to do with the sky, and it sounds reasonable. So it's easy to take it for the reason.",
    why: [
      "Two tests catch most of these. The first is size. Gravity at 10 kilometers is 0.3 percent weaker, but the field is about thirty times weaker, so gravity can't be the reason. Cosmic rays do make a few ions, but they bring far less energy than a storm uses.",
      "The second is timing. If the Sun over your head caused the daily peak, it would come at the same local time in Japan and in Brazil. Ships found that it comes at the same moment everywhere, whatever the Sun is doing there.",
    ],
    fix: "Before you believe a cause, ask whether it's big enough and whether it comes at the right time and place.",
    always: "Check the size and the timing of a cause before you believe it.",
  },
  {
    id: "field-sorts", habit: "cause", name: "Let the field pull the charges apart",
    thinking: "An electric field pushes plus one way and minus the other. So it looks like the field in the cloud could be what sorts the charges.",
    why: [
      "Look at which way it pushes. With plus on top and minus below, the field pushes plus down and minus up, and that brings them back together. It undoes the work instead of doing it.",
      "It's like a ball on a hill. Gravity acts on it the whole time, but gravity didn't carry it up there. Somebody had to, and in a storm something has to keep carrying charge against the pull. That's the job of falling ice and rising air.",
    ],
    fix: "Ask which way the field itself would move the charges. If opposite charges are being pulled apart, something else must be working against it.",
    always: "The field pulls opposite charges together, so something else has to separate them.",
  },
  {
    id: "glow-is-charge", habit: "picture", name: "Mixed up the glow and the charge",
    thinking: "A flash is far too quick for your eye, and you know that charge comes down from the cloud. So it seems that the light must come down too, or at least run both ways at once.",
    why: [
      "Watch a line of cars when the light turns green. The first one drives off, then the second, then the third. Every car goes forward, but the place where cars are starting to move travels backward along the line.",
      "In the channel, the charge near the ground runs out first, and then the charge above it. All of it moves down. But the place where it starts to rush, which is where the air lights up, climbs. High-speed cameras show exactly that.",
    ],
    fix: "Ask two separate questions. Which way does the charge go, and which way does the start of the motion travel?",
    always: "What moves, and where the moving starts, are two different things.",
  },
  {
    id: "only-where-it-strikes", habit: "everyday", name: "Thought only about where it strikes",
    thinking: "You know that lightning goes for high points, so you looked for something taller than you, or you made yourself low. That's a good thought, but it stops at the moment of the strike.",
    why: [
      "The current doesn't end where it strikes. It still has to get into the ground and spread out there. Close to the strike, the voltage in the ground can change by thousands of volts with every step. Cattle standing near a struck tree are often killed by the current through their legs.",
      "Wood is also a poor conductor. A person next to the trunk is a better one, so the current can jump over. Metal all around you is different, because it carries the current on its outside and leads it past you.",
    ],
    fix: "Follow the current all the way. Where does it strike, how does it get to the ground, and are you part of that path?",
    always: "Ask where the current goes after the strike, and stay out of its path.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Answered a step along the way",
    thinking: "What you found is true, and you need it for this problem. It just isn't quite what the question asked. After some work, it's easy to take a step along the way for the answer.",
    why: [
      "Say you found that the risen air is at −10 °C. If the question is how much warmer it is than its surroundings, you still need to compare it with their −15.",
      "Units can warn you too. You may have 250 seconds when the question wants minutes. Coulombs aren't amperes, and joules aren't kilowatt-hours.",
    ],
    fix: "Say in words what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "prefix-slip", habit: "units", name: "Lost a power of ten",
    thinking: "This topic mixes tiny numbers with huge ones, from billionths of an ampere to millions of volts, and it throws in centimeters and kilometers as well. Somewhere in there, a factor of ten or a thousand got lost.",
    why: [
      "A square kilometer is 1,000 meters long and 1,000 meters wide, so it holds a million square meters, not a thousand. And a cubic meter holds a million cubic centimeters.",
      "A slip like this is easy to miss because the digits still look right, so compare your answer with something you know. The current through a square meter of air is far too small for any lamp. A flash has about as much energy as a home uses in a few weeks. If you're wildly off, look for the power of ten.",
    ],
    fix: "Turn everything into meters, seconds, coulombs and volts before you begin, and convert the result at the end.",
    always: "Write out each prefix as a power of ten before you calculate.",
  },
  {
    id: "steady-drain", habit: "change", name: "Let it run out at a steady rate",
    thinking: "You took the rate at the start and kept it to the end. That works for a lot of things that run out: so many liters a minute, so many minutes.",
    why: [
      "Think of a bucket with a hole near the bottom. When it's full, the water shoots out. When it's half empty there's less push, so less comes out each second, and the last bit takes the longest.",
      "The charge on the ground makes the field, and the field drives the current that uses up the charge. With half the charge left, the current is half as strong. So equal times don't take equal amounts. They take equal fractions of what's left.",
    ],
    fix: "Ask whether the thing that's running out also drives the flow. If it does, count in fractions: the same factor for each equal stretch of time.",
    always: "If what's left drives the loss, equal times take equal fractions.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One thing stood out, and you worked with that. The other one is easy to miss, like the minus ions next to the plus ions, a second layer of air, or the thickness that goes with the field.",
    why: [
      "To count the traffic on a two-way street, you count the cars in both lanes. Plus ions going down and minus ions going up both add to the current, because minus charge leaving the ground makes it more positive, just as plus charge arriving does.",
      "Layers work the same way. The voltage between the ground and the high air is the sum over all the layers, each with its own field and its own thickness. If you leave one out, the total comes out too small.",
    ],
    fix: "Make a list before you calculate. Which kinds of carriers, which layers, which charges? Check off each one.",
    always: "List all the parts first, then add them up.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Lost track of the direction",
    thinking: "Your size may well be right, but a sign or a direction got turned around. That happens easily here, with two kinds of charge, up and down, and warm and cold all in play at once.",
    why: [
      "Hold on to one picture. In fair weather the ground is minus and the high air is plus. The field goes from plus to minus, so it points down. Under a storm, the minus part of the cloud hangs over the ground, and everything is reversed.",
      "Temperatures below zero are just as tricky. Air at −10 °C is warmer than air at −15 °C, even though 15 is the bigger number.",
    ],
    fix: "Make a small sketch with the plus and minus charges and an arrow from plus to minus. For temperatures, draw a thermometer.",
    always: "Arrow from plus to minus, and a sign in front of every number.",
  },
  {
    id: "one-rate", habit: "limits", name: "Used a rule where it doesn't hold",
    thinking: "You had a rule or a number that's good in one place, or for part of the way, and you used it where a different one holds. One rule is simpler than two, so it's tempting to use it everywhere.",
    why: [
      "Rising air cools by 10 degrees per kilometer as long as it's clear. Once a cloud forms it cools by only 6, because the condensing vapor gives back heat. If you use 10 for a whole climb of 6 kilometers with 5 of them in cloud, you end up 20 degrees too cold.",
      "The field changes along the way too. In the lesson's graph it's 150 volts per meter at the ground and 42 one kilometer up. If it stayed at 150, you'd get 150,000 volts up there, but it's really about 69,000.",
    ],
    fix: "For each rule, ask where it holds. Mark on a sketch where it changes, work out each stretch with its own rate, and add them up.",
    always: "Find where the rate changes, and work out each stretch separately.",
  },
  {
    id: "local-clock", habit: "viewpoint", name: "Went by the clock on the wall",
    thinking: "In your own day, everything follows your own clock: the Sun, the warmth, the afternoon storms. So it seems the electric field should too.",
    why: [
      "A soccer final that starts at 19:00 in London is on TV at 16:00 in Brazil and at 4 in the morning in Japan. It's one event that everyone sees at the same moment, and the peak of the field is like that.",
      "If something came at 19:00 on every local clock, it would travel around the Earth with the Sun, once in 24 hours. The peak of the field doesn't travel, so it can't depend on the local time.",
    ],
    fix: "Convert every time to London time first. Then ask what's happening there and elsewhere at that one moment.",
    always: "One moment has many local times, so convert them all to London time first.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers, but they got combined in the wrong way: divided instead of multiplied, flipped upside down, or with a square too many or too few. That's easy to do with amperes, coulombs and seconds.",
    why: [
      "A quick test shows it. Twice the current has to empty the ground in half the time. If your version says more current takes longer, it's upside down.",
      "The units tell you too. An ampere is a coulomb per second, so coulombs divided by amperes gives seconds, and amperes times seconds gives coulombs.",
    ],
    fix: "Say in words what should happen if one of the numbers gets bigger. Then check whether your formula does that.",
    always: "Double one number in your head. Does the answer move the right way?",
  },
];

/** Numbers from the middle of a calculation keep one digit more, so that the sums come out as they are written. */
const fine = (n: number) => num(n, 4);
/** What is left of something that loses its share second by second, counted in many small steps. */
const drain = (time: number, tau: number, steps = 20000) => { let left = 1; for (let i = 0; i < steps; i++) left -= (left * time) / steps / tau; return left; };
/** Lets a lump of air rise in small steps, and gives its temperature. */
const rise = (from: number, base: number, to: number, wet = 6) => { let t = from; const dz = to / 4000; for (let i = 0; i < 4000; i++) t -= ((i + 0.5) * dz < base ? 10 : wet) * dz; return t; };
/** "twice" and "3 times", and how much worse something conducts. */
const times = (k: number) => (k === 2 ? "twice" : `${num(k)} times`);
const worse = (k: number) => (k === 2 ? "only half as well as" : `${k} times worse than`);
const clock = (h: number) => `${((h % 24) + 24) % 24}:00`;

const ideas: Idea[] = [
  {
    id: "volts-in-air", name: "The volts in the open air",
    spot: "The question gives a field in volts per meter and a height, or asks for the voltage of a post, a mast or your head, or for the charge on the ground.",
    teach: [
      "Stack some soft foam mats on the floor. Each mat is one meter of air, and each one takes you 100 volts higher, so 7 mats up you're at 700 volts. That's all there is to the voltage of open air: field times height.",
      "Now push your fist up into the stack from below. The mats can't go through it, so they bend over it, and just above your knuckles they're squeezed thin. A mast, a tree or a person does the same thing. Whatever conducts and stands on the ground is at zero volts all the way to its tip. Just above the tip, a lot of volts are packed into a short distance, so the field there is strong.",
      "How much charge does it take? The field lines end on minus charge in the ground, ε₀ E on each square meter. At 100 volts per meter that's less than a billionth of a coulomb. So there are plenty of volts but almost no charge behind them, and that's why you can't run a lamp on them.",
    ],
    see: {
      demo: { plot: "skyfield" },
      guess: "In this graph the field at the ground is 150 volts per meter. If it stayed that strong, the air 1 km up would be at 150,000 volts. Set the height to 1 km. Will you read more or less than that?",
      saw: "Less than half: 69 thousand volts. The field has dropped to 42 volts per meter by then, so the upper meters add much less than the lower ones. Field times height works for a few dozen meters. Beyond that you have to add it up layer by layer.",
    },
    plan: [
      "Does the thing conduct, and is it connected to the ground? Then it's at zero volts, however high it reaches.",
      "For open air, multiply field by height. If the field changes along the way, take each layer separately and add.",
      "For the charge on the ground, ε₀ times the field gives you one square meter. Then multiply by the area.",
      "If the question is about power, ask how much charge can come in each second.",
    ],
    say: {
      ask: "The air at the height of your head is at more than 150 volts, and your feet are at zero. Why don't you get a shock?",
      points: ["You conduct, and you're standing on the ground", "So your head is at zero volts too", "The surfaces of equal voltage bend over you", "And the air could supply hardly any current anyway"],
      model: "The 150 volts belong to open air with nobody in it. When I stand there, I conduct well enough to be at the voltage of the ground from my feet to my head. The air has to arrange itself around me, so the surfaces of equal voltage bend over my head. That means there's no voltage between my head and my feet. And even if there were, the air lets so little charge through that I wouldn't feel it.",
    },
    step: "The zero goes up with the post",
    before: { lesson: "gauss-law", what: "why the field just outside a conductor is the charge on each square meter over ε₀" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 3), storm = kind > 0 && r.chance(0.35), E = storm ? r.pick([2000, 3000, 5000, 8000, 10000]) : r.pick([80, 90, 100, 110, 120, 130, 150]), h = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50]), V = E * h;
        const sky = storm ? "Under a thundercloud the field over open ground is" : r.pick(["On a clear day the field over open ground is", "Over a calm sea the field is", "Over a wide meadow the field is"]);
        if (kind === 0) {
          const thing = h < 5 ? r.pick(["iron fence post", "metal ladder"]) : h <= 12 ? r.pick(["iron lamp post", "metal flagpole", "steel mast"]) : r.pick(["metal mast", "steel crane", "steel tower"]);
          return {
            question: `${sky} ${num(E)} volts per meter. ${capital(an(thing))} connected to the ground reaches up to ${h} m. What voltage does its top have, counting from the ground?`,
            right: { text: "0 volts", value: 0, why: "Charge runs through the metal until every part of it has the same voltage. It's connected to the ground, so that voltage is zero." },
            wrong: [
              { text: `${num(V)} volts`, value: V, why: "That's the voltage of the air at this height when nothing is standing there. The metal carries the zero of the ground up with it.", mistake: "post-voltage", work: [`${num(E)} × ${h} = ${num(V)} V`] },
              { text: `${num(V / 2)} volts`, value: V / 2, why: "You let the voltage climb inside the metal, just less than outside. In a conductor where nothing is flowing, it doesn't climb at all.", mistake: "post-voltage", work: [`Halfway between 0 and ${num(V)}`] },
              { text: `${num(-V)} volts`, value: -V, why: "You're right that charge gathers at the top. But it's there to keep the metal at zero, not to push it below.", mistake: "lost-direction", work: ["Minus charge on top, so minus volts"] },
            ].slice(0, r.pick([2, 3])),
            solution: ["If the top and the foot had different voltages, charge would run through the metal.", "It would keep running until the difference was gone, which takes less than a millionth of a second.", "The foot is connected to the ground, and the ground is at zero, so the top is at zero too."],
            sense: `The open air at the same height, far enough off to the side, may well be at ${num(V)} volts. The surfaces of equal voltage bend up and over the top.`,
            proof: () => { let top = V, foot = 0; for (let i = 0; i < 200; i++) { const flow = (top - foot) / 2; top -= flow; foot += flow * 1e-12; } return Math.abs(top) < 1e-6 ? 0 : top; },
          };
        }
        if (kind === 1) return {
          question: `${sky} ${num(E)} volts per meter. At what height is there a voltage of ${num(V)} volts between the open air and the ground?`,
          right: { value: h, why: `Each meter adds ${num(E)} volts, so it takes ${num(V)} / ${num(E)} = ${h} meters.` },
          wrong: [
            { value: V * E, why: "You multiplied. But a stronger field gets to the same voltage in fewer meters.", mistake: "upside-down", work: [`${num(V)} × ${num(E)} = ${num(V * E)}`] },
            { value: 1 / h, why: "You divided the wrong way around. Volts divided by volts per meter gives meters.", mistake: "upside-down", work: [`${num(E)} / ${num(V)} = ${num(1 / h)}`] },
          ],
          typed: { unit: "m", hint: "How many volts does one meter add? How many of those meters do you need?" },
          solution: [`The voltage goes up by ${num(E)} volts for each meter.`, `To reach ${num(V)} volts, you need ${num(V)} / ${num(E)} = ${h} meters.`],
          sense: `Check by putting it back in: ${h} × ${num(E)} = ${num(V)}.`,
          proof: () => solve((x) => area(() => E, 0, x, 50) - V, 0.1, 500),
        };
        return {
          question: `${sky} ${num(E)} volts per meter. How many volts are there between the ground and the open air ${h} m above it?`,
          right: { value: V, why: `Each meter adds ${num(E)} volts: ${num(E)} × ${h} = ${num(V)} V.` },
          wrong: [
            { value: E / h, why: "You divided. But the higher you go, the higher the voltage has to be.", mistake: "upside-down", work: [`${num(E)} / ${h} = ${num(E / h)} V`] },
            { value: E, why: `That's what one meter adds, and there are ${h} of them.`, mistake: "one-part-only", work: [`${num(E)} volts for each meter`] },
          ],
          typed: { unit: "V", hint: "Volts per meter, times meters." },
          solution: [`The field is ${num(E)} volts for each meter of height, and near the ground it hardly changes.`, `So ${h} meters add ${num(E)} × ${h} = ${num(V)} V.`],
          sense: storm ? "Under most storms the field points up, so here the air is on the minus side and the ground on the plus side. The number of volts comes out the same." : "It sounds like a lot, but the air can supply hardly any charge at this voltage.",
          proof: () => area(() => E, 0, h, 200),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const A = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 1, 2]), E = r.pick([80, 100, 120, 150, 200, 1000, 2000, 5000]), q = E0 * E * A * 1e12, back = r.chance(0.6);
          return back ? {
            question: `A metal plate of ${num(A)} m² lies flat on the ground, connected to it through a meter. When you put a grounded lid over it, ${fine(q)} pC flows off through the meter. (pC is 10⁻¹² C.) How strong is the field outside? Take ε₀ = 8.85 × 10⁻¹².`,
            right: { value: E, why: `Each square meter held ${fine(q)} / ${num(A)} = ${fine(q / A)} pC. Divide that by ε₀ and you get ${num(E)} volts per meter.` },
            wrong: [
              { value: E * A, why: "You left out the size of the plate. The rule needs the charge on one square meter.", mistake: "one-part-only", work: [`${fine(q)} × 10⁻¹² / (8.85 × 10⁻¹²) = ${num(E * A)}`] },
              { value: E * A * A, why: "You multiplied by the area. But the same charge spread over a larger plate means a weaker field.", mistake: "upside-down", work: [`${fine(q)} × ${num(A)} = ${num(q * A)}`, `Divided by 8.85: ${num(E * A * A)}`] },
              { value: q / A, why: "That's the charge on each square meter, in pC. Divide it by ε₀ to get the field.", mistake: "stopped-early", work: [`${fine(q)} / ${num(A)} = ${num(q / A)}`] },
            ],
            typed: { unit: "V/m", hint: "The charge on each square meter is ε₀ E, so find the charge for one square meter first." },
            solution: ["Under the lid no field reaches the plate, so all the charge that the field was holding there flows off.", `Each square meter held ${fine(q)} / ${num(A)} = ${fine(q / A)} pC.`, `Just outside a conductor, the charge on each square meter is ε₀ E. So E = ${fine(q / A)} × 10⁻¹² / (8.85 × 10⁻¹²) = ${num(E)} volts per meter.`],
            sense: E > 500 ? "That's far more than on a clear day, so there must be a storm nearby." : "In fair weather you'd expect around 100 volts per meter.",
            proof: () => solve((e) => area(() => E0 * e, 0, A, 100) * 1e12 - q, 0, 1e5),
          } : {
            question: `The field over open ground is ${num(E)} volts per meter. A metal plate of ${num(A)} m² lies flat on the ground, connected to it by a wire. How much charge is on it? Give the size in pC, 10⁻¹² C, and take ε₀ = 8.85 × 10⁻¹².`,
            right: { value: q, why: `ε₀ E = 8.85 × ${num(E)} = ${num(8.85 * E)} pC on each square meter, times ${num(A)} m² is ${fine(q)} pC. ${E < 500 ? "It's minus charge, because on a fine day the field points down." : "A field this strong means a storm. There it mostly points up, and then this is plus charge."}` },
            wrong: [
              { value: 8.85 * E, why: `That's the charge on one whole square meter. The plate has ${num(A)} m².`, mistake: "one-part-only", work: [`8.85 × ${num(E)} = ${num(8.85 * E)}`] },
              { value: (8.85 * E) / A, why: "You divided by the area. But a larger plate holds more charge, not less.", mistake: "upside-down", work: [`${num(8.85 * E)} / ${num(A)} = ${num((8.85 * E) / A)}`] },
            ],
            typed: { unit: "pC", hint: "How much charge is on each square meter of the ground? The plate is part of the ground." },
            solution: ["The plate is connected to the ground, so it acts like a piece of the ground.", `Each square meter holds ε₀ E = 8.85 × 10⁻¹² × ${num(E)} = ${num(8.85 * E)} × 10⁻¹² C.`, `The plate has ${num(A)} m²: ${num(8.85 * E)} × ${num(A)} = ${fine(q)} pC.`],
            sense: "A comb you've run through dry hair can easily carry more than 10,000 pC, so the meter has to be very sensitive.",
            proof: () => { let sum = 0; for (let i = 0; i < 400; i++) sum += (E0 * E * A) / 400; return sum * 1e12; },
          };
        }
        if (kind === 1) {
          const [place, km2] = r.pick([["a small island of", 2], ["a lake of", 5], ["a city of", 60], ["an island of", 40], ["a desert of", 500], ["a forest of", 25], ["a wide bay of", 100]] as const), E = r.pick([90, 100, 110, 120, 130]), Q = E0 * E * km2 * 1e6 * 1000;
          return {
            question: `On a clear day the field over ${place} ${km2} square kilometers is ${E} volts per meter. How much minus charge is on its surface? Give the size in mC, thousandths of a coulomb, and take ε₀ = 8.85 × 10⁻¹².`,
            right: { value: Q, why: `ε₀ E = ${fine(E0 * E)} C on each square meter, and there are ${num(km2 * 1e6)} of them: ${num(Q)} mC.` },
            wrong: [
              { value: Q / 1000, why: "A square kilometer has a million square meters, not a thousand. It's 1,000 along and 1,000 across.", mistake: "prefix-slip", work: [`${fine(E0 * E)} × ${num(km2 * 1000)} = ${num(Q / 1e6)} C`] },
              { value: Q / E, why: "You left out the field. The charge on each square meter is ε₀ times the field.", mistake: "one-part-only", work: [`8.85 × 10⁻¹² × ${num(km2 * 1e6)} = ${num(E0 * km2 * 1e6)} C`] },
            ],
            typed: { unit: "mC", hint: "Find the charge on one square meter first, ε₀ E. Then count the square meters: 1 km² is 10⁶ m²." },
            solution: ["The field lines come down and end on minus charge in the ground, ε₀ E on each square meter.", `That's 8.85 × 10⁻¹² × ${E} = ${fine(E0 * E)} C on each square meter.`, `${km2} square kilometers is ${num(km2 * 1e6)} square meters.`, `${fine(E0 * E)} × ${num(km2 * 1e6)} = ${fine(Q / 1000)} C, which is ${num(Q)} mC.`],
            sense: "The whole Earth has 510 million square kilometers and about 450,000 coulombs. That's just under 1 mC for each square kilometer.",
            proof: () => ((E0 * E * EARTH) / (EARTH / 1e6)) * km2 * 1000,
          };
        }
        const [E1, h1, E2, h2] = [r.pick([140, 160, 180, 200, 250, 300]), r.pick([100, 200, 300, 400]), r.pick([60, 70, 80, 90, 100]), r.pick([200, 300, 500, 600, 800])], V = E1 * h1 + E2 * h2, H = h1 + h2;
        return {
          question: `On a hazy day the field is ${E1} volts per meter in the lowest ${h1} m. In the clear air above that it's ${E2} volts per meter. What's the voltage of the air ${num(H)} m above the ground, in thousands of volts?`,
          right: { value: V / 1000, why: `The haze adds ${E1} × ${h1} = ${num(E1 * h1)} V, and the ${h2} m above it add ${E2} × ${h2} = ${num(E2 * h2)} V.` },
          wrong: [
            { value: (E1 * H) / 1000, why: `You used the field at the ground all the way up. Above ${h1} m it's weaker.`, mistake: "one-rate", work: [`${E1} × ${num(H)} = ${num(E1 * H)} V`] },
            { value: (((E1 + E2) / 2) * H) / 1000, why: "You averaged the two fields. That only works if both layers are equally thick.", mistake: "one-rate", work: [`${num((E1 + E2) / 2)} × ${num(H)} = ${num(((E1 + E2) / 2) * H)} V`] },
            { value: (E2 * h2) / 1000, why: "The lower layer is missing. We count the voltage from the ground, so its volts belong in the sum.", mistake: "one-part-only", work: [`${E2} × ${h2} = ${num(E2 * h2)} V`] },
            { value: (E1 * h1 + E2 * H) / 1000, why: `The second layer starts at ${h1} m, so it's ${h2} m thick, not ${num(H)}.`, mistake: "one-rate", work: [`${num(E1 * h1)} + ${E2} × ${num(H)} = ${num(E1 * h1 + E2 * H)} V`] },
          ],
          typed: { unit: "thousand V", hint: `Take the two layers one at a time. How thick is the upper one, up to ${num(H)} m?` },
          solution: [`The lowest ${h1} m add ${E1} × ${h1} = ${num(E1 * h1)} V.`, `From there to ${num(H)} m it's another ${h2} m: ${E2} × ${h2} = ${num(E2 * h2)} V.`, `Together that's ${num(E1 * h1)} + ${num(E2 * h2)} = ${num(V)} V, or ${num(V / 1000)} thousand volts.`],
          sense: `It has to be between ${num((E2 * H) / 1000)} thousand volts, with the weak field all the way, and ${num((E1 * H) / 1000)} thousand, with the strong one.`,
          proof: () => area((z) => (z < h1 ? E1 : E2), 0, H, H) / 1000,
        };
      }
      const E = r.pick([3000, 4000, 5000, 6000, 8000, 10000, 12000]), h = r.pick([5, 6, 8, 10, 12, 15, 20]), a = r.pick([1, 2, 3, 4, 5, 8, 10, 15, 20]), V = E * h, tip = V / (a / 100), M = 1e6;
      const ask = r.chance(0.5), least = (V / (3 * M)) * 100;
      if (tip < 0.2 * M || tip > 9 * M || h < a / 8) return null;
      if (ask) return {
        question: `Under a storm the field over open ground is ${num(E)} volts per meter. A thin grounded mast is ${h} m high and has a round metal ball on its tip. Air breaks down at 3 million volts per meter. What's the smallest radius the ball can have without giving off sparks? (Treat it as a charged ball far from everything else.)`,
        right: { value: least, why: `The ball has to hold enough charge to cancel ${num(V)} volts. Then the field at its surface is ${num(V)} / a, and that stays below 3 million if a is at least ${num(least)} cm.` },
        wrong: [
          { value: (E / (3 * M)) * 100, why: "You used the field over open ground as if it were the voltage. What counts is the voltage the air would have at the height of the ball.", mistake: "one-part-only", work: [`${num(E)} / 3,000,000 = ${num(E / (3 * M))} m`] },
          { value: least * 2, why: "That's how wide the ball has to be from side to side. The question asks for the radius, which is half of that.", mistake: "stopped-early", work: [`2 × ${fine(least)} = ${num(2 * least)} cm`] },
          { value: least / 100, why: "That's the radius in meters. The question asks for centimeters.", mistake: "prefix-slip", work: [`${num(V)} / 3,000,000 = ${num(least / 100)} m`] },
        ],
        typed: { unit: "cm", hint: "How many volts would there be between the ground and the air at this height? The ball is at zero, so its charge has to cancel them. Around a ball, the field at the surface is voltage over radius." },
        solution: [
          `Without the mast there would be ${num(E)} × ${h} = ${num(V)} volts between the ground and the air ${h} m up.`,
          "The ball is connected to the ground, so it's at zero. It has to carry enough charge to make just as many volts at its surface, with the opposite sign.",
          "For a ball, the voltage at the surface is q / (4π ε₀ a) and the field is q / (4π ε₀ a²). So the field is the voltage divided by the radius.",
          `${num(V)} / a can't be more than 3,000,000, so a must be at least ${num(least / 100)} m, or ${num(least)} cm.`,
        ],
        sense: "The higher the mast, the bigger the ball has to be. A sharp tip sparks very easily, and that's just what you want from a lightning rod.",
        proof: () => solve((x) => { const q = (V * (x / 100)) / 9e9; return (9e9 * q) / (x / 100) ** 2 - 3 * M; }, 0.01, 1000),
      };
      return {
        question: `Under a storm the field over open ground is ${num(E)} volts per meter. A thin grounded mast is ${h} m high and has a round metal ball of ${a} cm radius on its tip. About how strong is the field right at the ball, in millions of volts per meter? (Treat it as a charged ball far from everything else.)`,
        right: { value: tip / M, why: `The open air up there would differ from the ground by ${num(V)} volts, but the ball is at zero like the ground. The charge that does this makes a field of ${num(V)} / ${num(a / 100)} = ${num(tip)} volts per meter.` },
        wrong: [
          { value: E / M, why: "That's the field over open ground. Around the ball the surfaces of equal voltage are crowded together, so the field is far stronger there.", mistake: "one-rate", work: [`${num(E)} volts per meter, same as everywhere`] },
          { value: V / a / M, why: "The radius has to be in meters, and you divided by centimeters.", mistake: "prefix-slip", work: [`${num(V)} / ${a} = ${num(V / a)}`] },
          { value: E / (a / 100) / M, why: `You left out the height. ${h} meters of air add ${h} times as many volts as one meter.`, mistake: "one-part-only", work: [`${num(E)} / ${num(a / 100)} = ${num(E / (a / 100))}`] },
        ],
        typed: { unit: "million V/m", hint: "How many volts would the air have at this height? The ball holds just enough charge to cancel them. For a ball, the field at the surface is voltage over radius." },
        solution: [
          `Without the mast there would be ${num(E)} × ${h} = ${num(V)} volts between the ground and the air ${h} m up.`,
          "The ball is connected to the ground, so it has to be at zero. That means its own charge must make just as many volts at its surface, with the opposite sign.",
          "For a ball, the field at the surface is the voltage its charge makes, divided by the radius.",
          `${num(V)} / ${num(a / 100)} = ${num(tip)} volts per meter, or ${num(tip / M)} million.`,
        ],
        sense: tip > 3 * M ? "Air breaks down at 3 million volts per meter, so sparks would start from this ball. That's how a rod gets the leader to connect to it." : `That's ${num(h / (a / 100))} times the field over open ground, but still below the 3 million where air breaks down.`,
        proof: () => { const q = solve((x) => (9e9 * x) / (a / 100) - V, 0, 1); return (9e9 * q) / (a / 100) ** 2 / M; },
      };
    },
  },
  {
    id: "same-current", name: "One current through every layer",
    spot: "Air conducts well in one place and badly in another, high up and low down, or clean and smoky. Or you're asked about the ions that carry the current and the thin mist of extra plus ions.",
    teach: [
      "Picture a line of people passing buckets of water up a hill. Everyone has to hand on as many buckets as they get, or the buckets pile up. A strong person does it with ease, and a weak one has to push hard. So the number of buckets is the same all along the line, but the effort is greatest where the carriers are weakest.",
      "The current coming down through the air is that number of buckets, the same at every height. The effort is the field. High up there are lots of quick ions, so a weak field is enough. Near the ground, and especially in smoke, there are few, so the field has to be strong. If the air conducts half as well, it takes twice the field.",
      "Nobody has to arrange this. If the lower air lets too little through, plus ions pile up above it. The pile pushes harder on the ions below and holds back the ones above, until as many leave as arrive.",
      "That pile is always there. The field is stronger at the ground than higher up, and Gauss's law tells us how much plus charge must sit in between: ε₀ times the difference between the two fields, for each square meter.",
    ],
    see: {
      demo: { plot: "skyfield" },
      guess: "Read off the field at the ground, at height 0, and then at 10 km. The same current flows through both. How many times better must the air conduct up there?",
      saw: "It's 150 volts per meter at the ground and 4.6 at 10 km. So the thin air up there needs only about a thirtieth of the push, which means it conducts about 33 times as well.",
    },
    plan: [
      "Write down what's the same in every layer: the current.",
      "Flip the conducting around to get the field. If a layer conducts k times worse, it has k times the field.",
      "If you know the total voltage, add up field times thickness over all the layers and set the sum equal to it.",
      "To get a current from ions, multiply the number in a cubic meter by the charge and the speed. Do it for the plus ions and for the minus ions.",
      "To find the extra charge between two heights, take ε₀ times the field below minus the field above.",
    ],
    say: {
      ask: "Smoke makes the air conduct worse. So why does the field near the ground get stronger in smoke, not weaker?",
      points: ["At first less current gets through the smoke", "Ions keep arriving from above", "They pile up on top of the smoke", "The pile strengthens the field in the smoke until as much leaves as arrives"],
      model: "At first the smoke really does let less through. But plus ions keep coming down from the clean air above, just as many as before. More arrive than leave, so they pile up on top of the smoke. That pile of plus charge pushes the ions in the smoke downward, and the field there grows until the smoke passes on as much as it gets. Bad air needs a stronger push for the same current.",
    },
    step: "How the mist gathers",
    before: { lesson: "gauss-law", what: "how the field lines coming out of a box tell you the charge inside it" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const k = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 20, 30]), top = r.pick([4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40]), low = top * k, where = k >= 8 ? r.pick(["10 km up", "8 km up"]) : k >= 4 ? r.pick(["4 km up", "5 km up", "3 km up"]) : r.pick(["1 km up", "600 m up", "just above the haze"]);
        if (low < 60 || low > 250) return null;
        const down = r.chance(0.5);
        return down ? {
          question: `Near the ground the field is ${low} volts per meter. The air ${where} conducts ${times(k)} as well. How strong is the field up there on a calm, fair day?`,
          right: { value: top, why: `The same current flows through both. Where the air conducts ${times(k)} as well, 1/${k} of the push is enough: ${low} / ${k} = ${top}.` },
          wrong: [
            { value: low * k, why: "You gave the better conductor the stronger field. But it needs less push for the same current, not more.", mistake: "bad-air-weak-field", work: [`${low} × ${k} = ${num(low * k)} V/m`] },
            { value: low, why: "You used the same field at every height. It's the current that stays the same, and the field depends on how well the air conducts.", mistake: "one-rate", work: [`${low} V/m everywhere`] },
            { value: top / k, why: `You divided by ${k} twice. The current is proportional to the field, not to its square, so once is enough.`, mistake: "upside-down", work: [`${low} / ${k}² = ${num(top / k)} V/m`] },
          ],
          typed: { unit: "V/m", hint: "What's the same at both heights? And which of the two needs the harder push to get it through?" },
          solution: ["On a calm, fair day the same current comes down through every height.", "The current is how well the air conducts, times the field.", `Air that conducts ${times(k)} as well needs only 1/${k} of the field: ${low} / ${k} = ${top} volts per meter.`],
          sense: "We expect the field to be weaker higher up, and it is.",
          // Let charge pile up between the two layers until as much leaves as arrives.
          proof: () => { let f = low, n = 0; while (Math.abs(k * f - low) > 1e-6 && n++ < 1e5) f += (low - k * f) * 0.01; return f; },
        } : {
          question: `On a calm, fair day the field is ${low} volts per meter near the ground and ${top} volts per meter ${where}. By what factor does the air conduct better up there?`,
          right: { value: k, why: `The same current needs ${low} volts per meter below and only ${top} above. So the upper air conducts ${times(k)} as well: ${low} / ${top} = ${k}.` },
          wrong: [
            { value: 1 / k, why: "You flipped it. If a weak field drives the same current, the air must be a good conductor.", mistake: "bad-air-weak-field", work: [`${top} / ${low} = ${num(1 / k)}`] },
            { value: k * k, why: "You squared it. The current is proportional to the field, so a plain ratio is all you need.", mistake: "upside-down", work: [`${k}² = ${k * k}`] },
            { value: low - top, why: "You took the difference. The question asks for a factor, so divide.", mistake: "upside-down", work: [`${low} − ${top} = ${low - top}`] },
          ],
          typed: { unit: "times", hint: "The current is the same at both heights. Which air needs less push for it?" },
          solution: ["The same current comes down through both heights.", "The current is how well the air conducts, times the field.", `The field above is ${low} / ${top} = ${k} times weaker, so the air there must conduct ${times(k)} as well.`],
          sense: "Up there more cosmic rays make ions, and in the thin air the ions fly farther between collisions. So we'd expect it to conduct better.",
          proof: () => solve((c) => c * top - low, 0.01, 1000),
        };
      }
      if (level === 2) {
        const k = r.pick([2, 3, 4, 5, 10]);
        if (r.chance(0.55)) {
          const good = r.pick([10, 15, 20, 25, 30, 40, 50]), bad = good * k, d1 = r.pick([0.2, 0.5, 1, 1.5, 2]), d2 = r.pick([1, 2, 3, 4, 5]), V = bad * d1 + good * d2, askLow = r.chance(0.65), haze = r.pick(["smoke", "haze", "dusty air", "fog"]);
          if (bad > 400) return null;
          return {
            question: `A layer of ${haze}, ${num(d1)} km thick, lies on the ground. It conducts ${worse(k)} the ${d2} km of clean air above it. The voltage across both layers together is ${num(V)} thousand volts. How strong is the field in the ${askLow ? haze : "clean air"} once everything is steady?`,
            right: { value: askLow ? bad : good, why: `The ${haze} has ${times(k)} the field of the clean air. With E in the clean air, ${k} × ${num(d1)} E + ${d2} E = ${num(V)}, so E = ${good} volts per meter${askLow ? `, and in the ${haze} it's ${bad}` : ""}.` },
            wrong: [
              { value: (V * 1000) / ((d1 + d2) * 1000), why: "You shared the voltage out evenly. But the layer that conducts worse needs the stronger field.", mistake: "one-rate", work: [`${num(V)} / ${num(d1 + d2)} = ${num(V / (d1 + d2))} V/m`] },
              { value: askLow ? good : bad, why: `That's the field in the ${askLow ? "clean air" : haze}. The worse conductor has the stronger field.`, mistake: "bad-air-weak-field", work: [askLow ? `The ${haze} conducts worse, so ${good}` : `The clean air conducts better, so ${bad}`] },
              { value: askLow ? V / d1 : V / d2, why: "You put the whole voltage across this one layer. The other one takes its share too.", mistake: "one-part-only", work: [`${num(V)} / ${num(askLow ? d1 : d2)} = ${num(V / (askLow ? d1 : d2))} V/m`] },
            ],
            typed: { unit: "V/m", hint: `Call the field in the clean air E. What is it in the ${haze}? Then add up field times thickness for both. A thousand volts per km is 1 volt per meter.` },
            solution: [
              `The same current flows through both layers. The ${haze} conducts ${worse(k)} the clean air, so its field is ${times(k)} as strong.`,
              `Call the field in the clean air E. Then the field in the ${haze} is ${k} E.`,
              `Field times thickness gives the voltage. In thousands of volts and kilometers, that's ${k} E × ${num(d1)} + E × ${d2} = ${num(k * d1 + d2)} E = ${num(V)}.`,
              `E = ${num(V)} / ${num(k * d1 + d2)} = ${good} volts per meter in the clean air${askLow ? `, and ${k} × ${good} = ${bad} in the ${haze}` : ""}.`,
            ],
            sense: `Check the total: ${bad} × ${num(d1)} + ${good} × ${d2} = ${num(V)}. It fits.`,
            proof: () => {
              // Start with an even field and let charge pile up between the layers.
              let low = V / (d1 + d2);
              for (let i = 0; i < 20000; i++) { const high = (V - low * d1) / d2; low += (k * high - low) * 0.01; }
              return askLow ? low : (V - low * d1) / d2;
            },
          };
        }
        const c = r.pick([1, 2, 3, 5]), high = r.pick([90, 80, 75, 60, 50, 40, 30]), low = 200 - high, arrive = (k * c * high) / 100, leave = (c * low) / 100, net = arrive - leave;
        if (net < 0.15 * arrive) return null;
        return {
          question: `Two layers of air are equally thick. At 100 volts per meter the lower one lets ${c} ${c === 1 ? "unit" : "units"} of charge through each second, and the upper one ${k * c}. Plus ions have already piled up between them, so the field is now ${high} volts per meter above the pile and ${low} below it. How many units does the pile gain in the next second?`,
          right: { value: net, why: `${num(k * c)} × ${num(high / 100)} = ${num(arrive)} arrive, and ${c} × ${num(low / 100)} = ${num(leave)} leave. The pile gains the difference, ${num(net)}.` },
          wrong: [
            { value: k * c - c, why: "That was true at the start, with 100 volts per meter on both sides. The pile has changed the fields since then.", mistake: "one-rate", work: [`${k * c} − ${c} = ${k * c - c}`] },
            { value: arrive, why: "That's what arrives from above. But some charge also leaves through the lower layer at the same time.", mistake: "one-part-only", work: [`${num(k * c)} × ${num(high / 100)} = ${num(arrive)}`] },
            { value: arrive + leave, why: "You added what leaves. The pile loses that part, so subtract it.", mistake: "lost-direction", work: [`${num(arrive)} + ${num(leave)} = ${num(arrive + leave)}`] },
            { value: Math.abs((k * c * low) / 100 - (c * high) / 100), why: "You gave the strong field to the upper layer. The pile weakens the field above it and strengthens the one below.", mistake: "bad-air-weak-field", work: [`${num(k * c)} × ${num(low / 100)} − ${c} × ${num(high / 100)} = ${num((k * c * low) / 100 - (c * high) / 100)}`] },
          ],
          typed: { unit: "units", hint: "The current is proportional to the field. How much arrives through the upper layer now? How much leaves through the lower one?" },
          solution: [
            `Above the pile, the field is ${num(high / 100)} of the original 100 volts per meter, so ${num(k * c)} × ${num(high / 100)} = ${num(arrive)} units arrive each second.`,
            `Below the pile it's ${num(low / 100)} of the original, so ${c} × ${num(low / 100)} = ${num(leave)} units leave.`,
            `The pile gains ${num(arrive)} − ${num(leave)} = ${many(net, "unit")}.`,
          ],
          sense: `It's still growing, but more slowly than the ${k * c - c} at the start. It stops when the field below is ${times(k)} the one above.`,
          proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += ((high * k * c) / 100 - ((200 - high) * c) / 100) / 1000; return sum; },
        };
      }
      if (r.chance(0.5)) {
        const low = r.pick([90, 100, 110, 120, 130, 150, 180, 200, 250]), top = round(low * r.pick([0.3, 0.4, 0.5, 0.6, 0.7]), 2), d = r.pick([100, 200, 300, 400, 500, 800, 1000]), n = (E0 * (low - top)) / (ION * d) / 1e6, sheet = E0 * (low - top);
        if (n < 0.4) return null;
        return {
          question: `The field is ${low} volts per meter at the ground and ${top} volts per meter ${num(d)} m up. How many more plus ions than minus ions are there in each cubic centimeter of the air in between? Each ion has a charge of 1.6 × 10⁻¹⁹ C, and ε₀ = 8.85 × 10⁻¹².`,
          right: { value: n, why: `A column 1 m² wide and ${num(d)} m tall holds ε₀ × (${low} − ${top}) = ${fine(sheet)} C. That's ${fine(sheet / ION)} ions in ${num(d * 1e6)} cubic centimeters, so ${num(n)} in each.` },
          wrong: [
            { value: (E0 * low) / (ION * d) / 1e6, why: `You counted all the lines that end on the ground. But ${top} of the ${low} come from higher up, and only the rest start in this layer.`, mistake: "one-part-only", work: [`8.85 × 10⁻¹² × ${low} = ${fine(E0 * low)} C`, `${fine((E0 * low) / ION)} / ${num(d * 1e6)} = ${num((E0 * low) / (ION * d) / 1e6)}`] },
            { value: (E0 * (low + top)) / (ION * d) / 1e6, why: "You added the two fields. But the lines go into the box at the top and come out at the bottom, so you need the difference.", mistake: "lost-direction", work: [`${low} + ${top} = ${num(low + top)}`, `8.85 × 10⁻¹² × ${num(low + top)} / (1.6 × 10⁻¹⁹ × ${num(d * 1e6)}) = ${num((E0 * (low + top)) / (ION * d) / 1e6)}`] },
            { value: n * 1e6, why: "That's the number in a cubic meter. A cubic meter holds a million cubic centimeters.", mistake: "prefix-slip", work: [`${fine(sheet / ION)} / ${num(d)} = ${num(n * 1e6)}`] },
          ],
          typed: { unit: "ions per cm³", hint: "Think of a tall box, 1 m² wide. What comes out at the bottom minus what goes in at the top is the charge inside over ε₀. Then count the ions and the cubic centimeters." },
          solution: [
            `Take a box that stands on the ground, 1 m² wide and ${num(d)} m tall. The field points down, so ${top} goes in at the top and ${low} comes out at the bottom. That's ${low - top} more coming out.`,
            `By Gauss's law the charge inside is 8.85 × 10⁻¹² × ${low - top} = ${fine(sheet)} C, and it's plus.`,
            `Dividing by 1.6 × 10⁻¹⁹ gives ${fine(sheet / ION)} ions.`,
            `The box holds ${num(d)} cubic meters, each with a million cubic centimeters. That makes ${num(d * 1e6)}.`,
            `${fine(sheet / ION)} / ${num(d * 1e6)} = ${num(n)} extra plus ions in each cubic centimeter.`,
          ],
          sense: n > 30 ? "That's a lot for such a thin layer. You find a pile like this where there's smoke or haze near the ground." : `There are hundreds of ions of both kinds around anyway, so this is a tiny excess. And yet it makes ${num(100 * (1 - top / low), 2)} percent of the field at the ground.`,
          // Go up through the layer and let the ions of each thin slice take their part of the field away.
          proof: () => solve((x) => { let e = low; for (let i = 0; i < 200; i++) e -= (x * 1e6 * ION * (d / 200)) / E0; return e - top; }, 0, 1e4),
        };
      }
      const n = r.pick([200, 300, 400, 500, 600, 800, 1000]), v = r.pick([0.5, 1, 1.2, 1.5, 2, 2.5, 3]), j = (2 * n * 1e6 * (v / 100) * ION) * 1e12, pass = n * 1e6 * (v / 100);
      return {
        question: `Each cubic centimeter of air has about ${num(n)} plus ions and just as many minus ions, each with a charge of 1.6 × 10⁻¹⁹ C. In the field, both kinds drift at ${num(v)} cm a second, the plus ions down and the minus ions up. What current flows through a square meter? Give it in pA, 10⁻¹² A.`,
        right: { value: j, why: `In one second ${fine(pass)} plus ions come down through the square meter, which is ${fine(pass * ION * 1e12)} pA. The minus ions going up add just as much again.` },
        wrong: [
          { value: j / 2, why: "That's only the plus ions. Minus charge going up makes the ground more positive, just as plus charge coming down does.", mistake: "one-part-only", work: [`${fine(pass)} × 1.6 × 10⁻¹⁹ = ${num(pass * ION)} A`] },
          { value: j * 100, why: "The speed is in centimeters a second. In meters it's a hundred times smaller.", mistake: "prefix-slip", work: [`${num(n * 1e6)} × ${num(v)} × 1.6 × 10⁻¹⁹ × 2 = ${num(j * 100 * 1e-12)} A`] },
          { value: (j * 1e6) / 1e12, why: "The ions are counted per cubic centimeter. A cubic meter holds a million times as many.", mistake: "prefix-slip", work: [`${num(n)} × ${num(v / 100)} × 1.6 × 10⁻¹⁹ × 2 = ${num((j * 1e6) / 1e24)} A`] },
        ],
        typed: { unit: "pA", hint: "Which ions get through the square meter in one second? The ones close enough to drift there in time. And do the minus ions add to the current or take away from it?" },
        solution: [
          `A cubic meter holds ${num(n)} × 10⁶ = ${num(n * 1e6)} plus ions.`,
          `In one second they drift ${num(v / 100)} m. So the ones that get through are those in a flat box of 1 m² and that height: ${num(n * 1e6)} × ${num(v / 100)} = ${fine(pass)}.`,
          `Their charge is ${fine(pass)} × 1.6 × 10⁻¹⁹ = ${fine(pass * ION)} C in one second.`,
          "Minus ions going up count as a current in the same direction as plus ions going down, so they add just as much again.",
          `Together that's ${num(j * 1e-12)} C each second, which is ${num(j)} pA.`,
        ],
        sense: `Averaged over the whole Earth, it's about 3 or 4 pA for each square meter. ${j < 1.8 ? "This air has few ions or slow ones, so less comes down here." : j > 6 ? "This air has lots of quick ions, so more comes down here." : "So the size makes sense."}`,
        // Put the ions one by one at even heights and see which of them get to the square meter within the second.
        proof: () => { const box = 0.1, each = (n * 1e6 * box) / 10000; let through = 0; for (let i = 0; i < 10000; i++) if (((i + 0.5) / 10000) * box < v / 100) through += each; return 2 * through * ION * 1e12; },
      };
    },
  },
  {
    id: "leaking-battery", name: "A battery that leaks",
    spot: "The question involves amperes, coulombs and time: how much current comes down on an area, how long the charge would last, or how much is left after some minutes.",
    teach: [
      "Think of a bucket with a hole in it. Coulombs are like the liters in the bucket, and an ampere is like a liter running out each second. Ten liters, at half a liter a second, would last 20 seconds. The Earth holds 450,000 coulombs and loses 1,800 each second, so that would last 250 seconds, not even five minutes.",
      "But a bucket doesn't drain evenly. As it empties, there's less push at the hole, and the water runs out more slowly. The charge on the ground does the same, because this very charge makes the field that drives the current. With half of it left, the current is half as strong.",
      "So equal times don't take equal amounts, they take equal fractions. After 250 seconds, 37 percent is left. After another 250 seconds it's 37 percent of that, or 14 percent, and so on. For any time t, the fraction left is e^(−t / 250). It never quite reaches zero, but after half an hour it's less than a thousandth.",
      "That's why there has to be a pump. A leak that could empty the battery in minutes has been running for as long as anyone has measured.",
    ],
    see: {
      demo: { plot: "carbondate" },
      guess: "Carbon-14 fades by the same rule as the Earth's charge, with equal times taking equal fractions. At the rate it starts with, all of it would be gone after 8,200 years. How much is really left then? And after twice that time?",
      saw: "There's 36.9 percent left, more than a third. After 16,400 years it's 13.6 percent, which is 37 percent of 37 percent. The Earth's charge does the same thing, just with 250 seconds instead of 8,200 years.",
    },
    plan: [
      "Coulombs tell you how much charge there is, and amperes tell you how much goes each second. At a steady current, the time is coulombs divided by amperes.",
      "For one square meter, divide the whole current by the area of the Earth, 5.1 × 10¹⁴ m².",
      "If the current weakens along with the charge, work with fractions. What's left is e^(−t / τ), where τ is how long a steady current would take.",
      "Convert seconds to minutes only at the end.",
    ],
    say: {
      ask: "At 1,800 amperes, the Earth's charge would be gone in 250 seconds. So why is more than a third of it still there after that time, even if nothing refills it?",
      points: ["The charge on the ground makes the field", "The field drives the current", "With less charge, the current gets weaker", "So each second takes the same fraction, not the same amount"],
      model: "The 250 seconds would be right if the current stayed at 1,800 amperes. But the charge on the ground makes the field, and the field drives the current. As the charge drains away, the field gets weaker, and so does the current. When half of the charge is gone, only half as much leaks away each second. So the draining keeps slowing down, and after 250 seconds 37 percent is still there.",
    },
    step: "Going deeper: slower and slower",
    before: { lesson: "statistical-mechanics", what: "how the air gets thinner with height, by the same fraction for each step up" },
    make: (r, level): Made | null => {
      const Q = r.pick([400000, 450000, 500000, 600000]), I = r.pick([1000, 1200, 1500, 1600, 1800, 2000]), tau = Q / I;
      if (level === 1) {
        const kind = r.int(0, 3);
        if (kind === 0) return {
          question: `Suppose the ground holds ${num(Q)} coulombs of minus charge, and a steady current of ${num(I)} amperes comes down all over the Earth. After how many minutes would the charge be used up?`,
          right: { value: tau / 60, why: `${num(Q)} / ${num(I)} = ${fine(tau)} seconds, and that's ${num(tau / 60)} minutes.` },
          wrong: [
            { value: tau, why: "That's the number of seconds. The question asks for minutes.", mistake: "stopped-early", work: [`${num(Q)} / ${num(I)} = ${fine(tau)} s`] },
            { value: tau * 60, why: "A minute has 60 seconds, so there are fewer minutes than seconds. Divide by 60.", mistake: "upside-down", work: [`${num(tau)} × 60 = ${num(tau * 60)}`] },
            { value: I / Q, why: "You divided the wrong way around. More charge has to last longer.", mistake: "upside-down", work: [`${num(I)} / ${num(Q)} = ${num(I / Q)}`] },
          ],
          typed: { unit: "min", hint: "An ampere is a coulomb per second. How many seconds do the coulombs last?" },
          solution: [`A current of ${num(I)} amperes means ${num(I)} coulombs each second.`, `So ${num(Q)} coulombs last ${num(Q)} / ${num(I)} = ${fine(tau)} seconds.`, `In minutes: ${fine(tau)} / 60 = ${num(tau / 60)}.`],
          sense: "That's only minutes, and yet the field is always there. So something must keep refilling it.",
          proof: () => { let left = Q, t = 0; while (left > 0) { left -= I / 10; t += 0.1; } return t / 60; },
        };
        if (kind === 1) {
          const nC = r.pick([20, 30, 40, 50, 60, 80, 100]), pA = r.pick([50, 100, 200, 250, 400, 500]), t = (nC * 1000) / pA, thing = r.pick(["metal ball on a glass stand", "tin can on a dry thread", "metal bowl on a block of wax", "piece of foil on a plastic rod"]);
          if (t < 120) return null;
          return {
            question: `A ${thing} carries ${nC} nC. Ions in the air carry the charge away, at first with a current of ${pA} pA. (nC is 10⁻⁹ C, pA is 10⁻¹² A.) How many seconds would the charge last if the current stayed the same?`,
            right: { value: t, why: `${nC} nC is ${num(nC * 1000)} pC. At ${pA} pC each second, that lasts ${num(t)} seconds.` },
            wrong: [
              { value: nC / pA, why: "Nano is a thousand times bigger than pico. Convert both to the same unit first.", mistake: "prefix-slip", work: [`${nC} / ${pA} = ${num(nC / pA)}`] },
              { value: nC * pA, why: "You multiplied. But a stronger current has to empty it sooner.", mistake: "upside-down", work: [`${nC} × ${pA} = ${num(nC * pA)}`] },
              { value: t / 60, why: "That's the time in minutes. The question asks for seconds.", mistake: "stopped-early", work: [`${num(t)} / 60 = ${num(t / 60)}`] },
            ],
            typed: { unit: "s", hint: "How many pC are there? How many of them go each second?" },
            solution: [`A current of ${pA} pA means ${pA} pC each second.`, `${nC} nC is ${nC} × 1,000 = ${num(nC * 1000)} pC.`, `${num(nC * 1000)} / ${pA} = ${num(t)} seconds.`],
            sense: "A few minutes really is about how long charged things keep their charge in the open air.",
            proof: () => { let left = nC * 1000, s = 0; while (left > 1e-9) { left -= pA / 20; s += 0.05; } return s; },
          };
        }
        const j = round((I / EARTH) * 1e12, 6), all = r.chance(0.5), other = r.pick([1.5, 2, 2.4, 2.5, 3, 3.2, 3.5, 4]);
        return all ? {
          question: `On average ${num(other)} pA comes down through each square meter of the Earth's surface. (pA is 10⁻¹² A.) The surface has 5.1 × 10¹⁴ m². How many amperes is that in all?`,
          right: { value: other * 510, why: `${num(other)} × 10⁻¹² × 5.1 × 10¹⁴ = ${num(other * 510)} A.` },
          wrong: [
            { value: other * 510e12, why: "The pico got lost. It means a millionth of a millionth.", mistake: "prefix-slip", work: [`${num(other)} × 5.1 × 10¹⁴ = ${num(other * 5.1e14)}`] },
            { value: other * 5.1, why: "A power of ten got lost. 10⁻¹² times 10¹⁴ is 100.", mistake: "prefix-slip", work: [`${num(other)} × 5.1 = ${num(other * 5.1)}`] },
          ],
          typed: { unit: "A", hint: "Multiply the current through one square meter by the number of square meters. Add the powers of ten." },
          solution: ["Every square meter gets the same current on average, so multiply by the number of square meters.", `${num(other)} × 10⁻¹² × 5.1 × 10¹⁴ = ${num(other * 5.1)} × 10² A.`, `That's ${num(other * 510)} amperes.`],
          sense: "Estimates for the whole Earth run from about 1,000 to 2,000 amperes.",
          proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += other * 1e-12 * (EARTH / 1000); return sum; },
        } : {
          question: `Say the whole fair-weather current is ${num(I)} amperes. A farm has ${num(other)} square kilometers of land. How many microamperes (10⁻⁶ A) come down on it on a clear day? The Earth's surface has 510 million square kilometers.`,
          right: { value: (I * other) / 510, why: `Each square kilometer gets ${num(I)} / 510 million = ${num(I / 510)} millionths of an ampere, and the farm has ${num(other)} of them.` },
          wrong: [
            { value: I / 510 / other, why: "You divided by the size of the farm. But a larger farm catches more current.", mistake: "upside-down", work: [`${fine(I / 510)} / ${num(other)} = ${num(I / 510 / other)}`] },
            { value: I / 510, why: `That's what one square kilometer gets. This farm has ${num(other)}.`, mistake: "one-part-only", work: [`${num(I)} / 510 = ${num(I / 510)}`] },
            { value: (j * other) / 1000, why: "A square kilometer has a million square meters, not a thousand.", mistake: "prefix-slip", work: [`${num(j)} pA × ${num(other * 1000)} = ${num((j * other) / 1000)} × 10⁻⁶ A`] },
          ],
          typed: { unit: "µA", hint: "How much does one square kilometer get if all 510 million share the current?" },
          solution: [`All 510 million square kilometers share ${num(I)} amperes. Each gets ${num(I)} / (510 × 10⁶) = ${fine(I / 510)} × 10⁻⁶ A.`, `For ${num(other)} square kilometers, that's ${fine(I / 510)} × ${num(other)} = ${num((I * other) / 510)} millionths of an ampere.`],
          sense: "Even a small lamp needs about 10,000 of these, so nobody can live off this current.",
          proof: () => j * 1e-12 * other * 1e6 * 1e6,
        };
      }
      if (level === 2) {
        if (r.chance(0.6)) {
          const T = r.pick([200, 250, 300, 400, 500]), t = T * r.pick([0.5, 1, 1.5, 2, 3]), left = 100 * Math.exp(-t / T), min = t / 60, ball = r.chance(0.4);
          const story = ball ? `A charged metal ball stands in the open air. At its starting current, the charge would be gone in ${T} seconds. But the current gets weaker as the charge does.` : `If all storms stopped, the Earth's charge would leak away. At the starting current it would be gone in ${T} seconds, but the current weakens along with the charge.`;
          return {
            question: `${story} What percent of the charge is left after ${Number.isInteger(min) ? `${min} ${min === 1 ? "minute" : "minutes"}` : `${num(t)} seconds`}?`,
            right: { value: left, why: `The fraction left is e^(−t / ${T}). Here t / ${T} = ${num(t / T)}, and that gives ${num(left)} percent.` },
            wrong: [
              { value: Math.max(0, 100 * (1 - t / T)), why: "You let it run out at the starting rate. But the current gets weaker as the charge drains, so more is left.", mistake: "steady-drain", work: [t < T ? `1 − ${num(t / T)} = ${num(1 - t / T)}` : `After ${T} seconds nothing is left`] },
              { value: 100 - left, why: "That's how much is gone. The question asks for what's left.", mistake: "stopped-early", work: [`100 − ${num(left)} = ${num(100 - left)}`] },
              ...(t > T ? [{ value: (100 * T) / (Math.E * t), why: `You divided the 37 percent by the time. But each stretch of ${T} seconds takes its fraction of whatever is left then, so the fractions multiply.`, mistake: "upside-down", work: [`36.8 / ${num(t / T)} = ${num((36.8 * T) / t)}`] }] : []),
            ],
            typed: { unit: "%", hint: `Equal times take equal fractions. After ${T} seconds the fraction 1/e = 0.368 is left. How many times ${T} seconds have passed?` },
            solution: [
              "The charge makes the field, and the field drives the current. So the current is always proportional to the charge that's left.",
              `Each second takes the same fraction, 1/${T} of what's there. So after a time t, the fraction left is e^(−t / ${T}).`,
              `${num(t)} / ${T} = ${num(t / T)}, and e^(−${num(t / T)}) = ${num(left / 100)}.`,
              `So ${num(left)} percent is left.`,
            ],
            sense: t >= T ? "At a steady current nothing at all would be left by now." : `At a steady current only ${num(100 * (1 - t / T))} percent would be left. It should be more than that, and it is.`,
            proof: () => 100 * drain(t, T),
          };
        }
        const kV = r.pick([200, 250, 300, 350, 400]), P = (I * kV) / 1000, kind = r.chance(0.5);
        return {
          question: `About ${num(I)} amperes come down through the air of the whole Earth, driven by ${kV},000 volts between the high air and the ground. ${kind ? "How many million watts is that?" : "How many million joules does that release in one minute?"}`,
          right: { value: kind ? P : P * 60, why: `Each coulomb releases ${kV},000 joules, and ${num(I)} come down each second: ${num(P)} million joules a second.${kind ? "" : ` In 60 seconds that's ${num(P * 60)} million.`}` },
          wrong: [
            { value: (kV * 1000) / I, why: "You divided. That would be the resistance of the air, in ohms. Volts times amperes gives watts.", mistake: "upside-down", work: [`${kV},000 / ${num(I)} = ${num((kV * 1000) / I)}`] },
            kind ? { value: P * 1000, why: "A power of ten got lost. A thousand times a thousand is a million.", mistake: "prefix-slip", work: [`${num(I)} × ${kV},000 = ${num(P * 1e6)}`, `Divided by 1,000: ${num(P * 1000)}`] } : { value: P, why: "That's one second's worth, the power in million watts. A minute has 60 seconds.", mistake: "stopped-early", work: [`${num(I)} × ${kV},000 = ${num(P * 1e6)}`] },
          ],
          typed: { unit: kind ? "million W" : "million J", hint: "Volts are joules per coulomb, and amperes are coulombs per second. What do you get when you multiply them?" },
          solution: ["A volt is a joule per coulomb, and an ampere is a coulomb per second.", `So multiply: ${num(I)} × ${kV},000 = ${num(P * 1e6)} joules each second.`, kind ? `Joules per second are watts, so that's ${num(P)} million watts.` : `One minute releases 60 times as much: ${num(P * 60)} million joules.`],
          sense: "That's about the power of one power station. Spread over the whole Earth, it's a millionth of a watt on each square meter.",
          proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += (I / 1000) * kV * 1000; return (kind ? sum : sum * 60) / 1e6; },
        };
      }
      if (r.chance(0.5)) {
        const T = r.pick([200, 240, 250, 300, 360, 400]), n = r.pick([2, 4, 5, 10, 20, 50, 100]), t = (T * Math.log(n)) / 60;
        return {
          question: `Suppose all the thunderstorms on Earth stopped at once. At the starting current, the charge on the ground would last ${T} seconds, but the current weakens along with the charge. After how many minutes would the fair-weather field be down to ${n === 2 ? "half" : `1/${n}`} of its strength?`,
          right: { value: t, why: `The field is proportional to the charge, so the fraction left is e^(−t / ${T}). It's 1/${n} when t = ${T} × ln ${n} = ${num(T * Math.log(n))} seconds.` },
          wrong: [
            { value: (T * (1 - 1 / n)) / 60, why: "You kept the current as strong as at the start. It weakens with the charge, so it takes longer.", mistake: "steady-drain", work: [`${T} × ${num(1 - 1 / n)} = ${num(T * (1 - 1 / n))} s`] },
            { value: (T * n) / 60, why: `After ${T} seconds the fraction 1/e is left, and every further ${T} seconds takes the same fraction again. So ${times(n)} that long is too much.`, mistake: "upside-down", work: [`${T} × ${n} = ${num(T * n)} s`] },
            { value: T * Math.log(n), why: "That's the time in seconds. The question asks for minutes.", mistake: "stopped-early", work: [`${T} × ln ${n} = ${num(T * Math.log(n))} s`] },
          ],
          typed: { unit: "min", hint: `The fraction left is e^(−t / ${T}). For which t is it 1/${n}? The ln of ${n} is the power of e that gives ${n}.` },
          solution: [
            "The field at the ground is the charge on each square meter over ε₀. So field, charge and current all fade together.",
            `The fraction left is e^(−t / ${T}), with t in seconds.`,
            `It's 1/${n} when t / ${T} = ln ${n} = ${fine(Math.log(n))}.`,
            `t = ${T} × ${fine(Math.log(n))} = ${fine(T * Math.log(n))} seconds, and that's ${num(t)} minutes.`,
          ],
          sense: "Whatever fraction you pick, it's a matter of minutes. So the storms can never take a long break.",
          proof: () => { let left = 1, s = 0; const dt = T / 20000; while (left > 1 / n) { left -= (left * dt) / T; s += dt; } return s / 60; },
        };
      }
      if (r.chance(0.5)) {
        const p = r.pick([50, 60, 70, 80, 90]), m = r.pick([2, 3, 4, 5, 6, 10]), k = r.pick([2, 3, 4]), left = 100 * (p / 100) ** k, thing = r.pick(["metal ball on a glass stand", "tin can on a dry silk thread", "metal bowl on a block of wax"]);
        return {
          question: `A ${thing} is charged and left alone. After ${m} minutes, ${p} percent of the charge is still there. The leak gets weaker as the charge does. What percent is left after ${m * k} minutes?`,
          right: { value: left, why: `Every ${m} minutes the charge falls to ${num(p / 100)} of what it was. That happens ${k === 2 ? "twice" : `${k} times`}: ${num(p / 100)}${k === 2 ? "²" : k === 3 ? "³" : "⁴"} = ${num(left / 100)}.` },
          wrong: [
            { value: 100 - k * (100 - p), why: `You took away the same ${100 - p} percent of the starting charge each time. But with less charge, the leak is weaker.`, mistake: "steady-drain", work: [`100 − ${k} × ${100 - p} = ${num(100 - k * (100 - p))}`] },
            { value: p / k, why: "You divided the percentage by the number of stretches. Each stretch takes the same fraction of what's left, so multiply the fractions.", mistake: "upside-down", work: [`${p} / ${k} = ${num(p / k)}`] },
            { value: 100 - left, why: "That's how much is gone. The question asks for what's left.", mistake: "stopped-early", work: [`100 − ${num(left)} = ${num(100 - left)}`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "%", hint: `After ${m} minutes the fraction left is ${num(p / 100)}. What does the next stretch of the same length do to that?` },
          solution: [
            "The charge drives its own leak, so equal times take equal fractions.",
            `Every ${m} minutes leave ${num(p / 100)} of whatever was there when they began.`,
            `There are ${k} of these stretches in ${m * k} minutes: ${Array(k).fill(num(p / 100)).join(" × ")} = ${num(left / 100)}.`,
            `So ${num(left)} percent is left.`,
          ],
          sense: "A better stand hardly helps, because the charge leaks away through the air and not through the stand.",
          proof: () => { const tau = solve((x) => drain(m, x, 4000) - p / 100, m / 10, m * 100); return 100 * drain(m * k, tau, 4000); },
        };
      }
      const c = r.pick([10, 15, 20, 25, 30]), share = r.pick([0.25, 0.5, 0.6, 0.75, 1]), f = (I * share) / c;
      return {
        question: `The fair-weather current takes ${num(I)} coulombs of minus charge from the ground each second. A flash to the ground brings down ${c} coulombs on average. ${share === 1 ? "If flashes did all the work of replacing it" : `If flashes did ${num(share * 100)} percent of the work of replacing it, and quiet leaking below storms did the rest`}, how many flashes to the ground would the whole Earth need each minute?`,
        right: { value: f * 60, why: `${share === 1 ? "" : `${num(share * 100)} percent of ${num(I)} is ${num(I * share)}. `}${num(I * share)} / ${c} = ${num(f)} flashes each second, and ${num(f * 60)} each minute.` },
        wrong: [
          { value: f, why: "That's for one second. The question asks for a minute.", mistake: "stopped-early", work: [`${num(I * share)} / ${c} = ${num(f)}`] },
          ...(share < 1 ? [{ value: (I / c) * 60, why: "You let the flashes do all of it. Part of the work is done by current leaking from leaves and grass.", mistake: "one-part-only", work: [`${num(I)} / ${c} × 60 = ${num((I / c) * 60)}`] }] : []),
          { value: f / 60, why: "A minute is longer than a second, so it needs more flashes, not fewer.", mistake: "upside-down", work: [`${num(f)} / 60 = ${num(f / 60)}`] },
          { value: I * share * c * 60, why: "You multiplied by the charge of a flash. But the more each flash brings, the fewer you need.", mistake: "upside-down", work: [`${num(I * share)} × ${c} = ${num(I * share * c)}`] },
        ],
        typed: { unit: "flashes", hint: "How many coulombs do the flashes have to bring back each second? How many flashes is that?" },
        solution: [
          share === 1 ? `Each second, ${num(I)} coulombs have to be brought back.` : `Each second, the flashes have to bring back ${num(I)} × ${num(share)} = ${num(I * share)} coulombs.`,
          `One flash brings ${c}, so it takes ${num(I * share)} / ${c} = ${fine(f)} flashes each second.`,
          `A minute needs 60 times as many: ${num(f * 60)}.`,
        ],
        sense: `Satellites count about 45 flashes a second over the whole Earth, and most of them stay in the clouds. ${f > 45 ? "So this can't be right for the real Earth, and the quiet leaking must do a large part." : "Only some of them reach the ground, so the quiet leaking below storms must matter a lot."}`,
        proof: () => { let need = I * share * 60, n = 0; while (need > c) { need -= c; n++; } return n + need / c; },
      };
    },
  },
  {
    id: "storms-pump", name: "The storms are the pump", concept: true,
    spot: "The question is what keeps the Earth charged, why the field peaks at the same moment everywhere, or which way current flows in storms and in fair weather.",
    teach: [
      "Think of a fountain with a wide upper basin. Water trickles down all around its rim, and a few pumps in the middle send it back up. You stand at the rim with a cup and measure the trickle. When the pumps work harder, the upper basin fills a bit, and a little more trickles down everywhere along the rim at the same moment. From where you stand you can't tell which pump did it, but you can tell when.",
      "The upper basin is the high air, which conducts so well that it has one voltage all around the Earth. The trickle is the fair-weather current, and the pumps are thunderstorms. If the field over every ocean is strongest at the same moment, the cause must be in the basin, not in the place where you're measuring.",
      "That moment is 19:00 London time, which is late afternoon in South America, when its great storms are at their strongest. Africa has its turn a few hours earlier.",
      "How does a storm pump? It has plus on top and minus below. Plus charge goes up from its top, and minus charge goes down from its bottom. Both count as a current going up, opposite to the fair-weather current.",
    ],
    see: {
      demo: { plot: "earthclock" },
      guess: "Set your clock 9 hours ahead of London, as in Japan. What time will that clock show when the field is strongest? Work it out before you move the slider. Then try −8, for California.",
      saw: "In Japan the peak comes at 4:00 in the morning, long before sunrise. In California it comes at 11:00. On London's clock it's 19:00 both times, so the peak doesn't belong to any particular hour of the local day.",
    },
    plan: [
      "Convert local times to London time, and see whether the events fall together.",
      "If something happens at the same moment everywhere, the cause works on the whole high air. If it happens at the same local hour everywhere, it's the Sun or the local weather.",
      "For a current, say which charge moves and which way. Plus going up and minus going down are the same current.",
      "Follow the circuit: up in the storms, sideways high up, down in fair weather, and back through the ground.",
    ],
    say: {
      ask: "Ships on every ocean find the field strongest at the same moment. What does that tell you, and what doesn't it tell you?",
      points: ["The high air conducts well and has one voltage all the way around", "Something raises this voltage, most strongly at 19:00 London time", "That's when the storms of South America are at their peak", "The timing alone doesn't prove how the storms do it"],
      model: "If the Sun or the local weather made the peak, it would come at the same local hour everywhere, so it would reach one place after another. But it comes everywhere at once. So it must belong to something all these places share, and that's the high air, which conducts so well that it has one voltage. Something pumps it up most strongly at 19:00 London time, just when the storms over South America are at their height. That points to the storms. To find out how a storm does it, you have to study one up close.",
    },
    step: "One voltage all the way around",
    make: fromCases({
      1: [
        (r) => {
          const [place, z] = r.pick([["Tokyo", 9], ["Lagos", 1], ["Karachi", 5], ["Buenos Aires", -3], ["Los Angeles", -8], ["Honolulu", -10], ["Sydney", 10], ["Bangkok", 7], ["New York", -5], ["Cairo", 2]] as const), here = clock(19 + z), who = r.pick(PEOPLE);
          const back = clock(19 - z);
          return {
            question: `The clocks in ${place} are ${Math.abs(z)} ${Math.abs(z) === 1 ? "hour" : "hours"} ${z > 0 ? "ahead of" : "behind"} London's. ${who} measures the fair-weather field over the sea near there on many days. At what local time will it be strongest?`,
            right: [`At ${here}`, `The peak comes at 19:00 London time, everywhere at once. ${who}'s clock shows ${here} at that moment.`],
            wrong: [["At 19:00", `19:00 is the time on London's clock. At that moment ${who}'s clock shows a different time.`, "local-clock"], [`At ${back}`, `You counted the hours the wrong way. ${z > 0 ? "Clocks that are ahead show a later time" : "Clocks that are behind show an earlier time"}.`, "lost-direction", [`19 ${z > 0 ? "−" : "+"} ${Math.abs(z)} = ${19 - z}`]], ["At noon, when the Sun is highest", "Then it would depend on the local Sun. But ships found the same moment on every ocean.", "handy-cause"]],
            solution: ["The high air has one voltage all around the Earth. When it rises, the field gets stronger everywhere at once.", "The peak is at 19:00 London time.", `The clocks there are ${Math.abs(z)} ${Math.abs(z) === 1 ? "hour" : "hours"} ${z > 0 ? "ahead" : "behind"}, so they show 19 ${z > 0 ? "+" : "−"} ${Math.abs(z)}${19 + z >= 24 ? ` = ${19 + z}, which is ${here} the next day` : `, so ${here}`}.`],
            sense: "In other places it comes at a different hour of the day, but it's still the same moment.",
            because: `Call someone in London when the field is strongest and ask what time it is. The answer is always about 19:00, wherever ${who} calls from.`,
          };
        },
        (r) => {
          const what = r.pick(["The fair-weather current brings plus charge down to the ground day and night", "Every ion that lands cancels a little of the ground's minus charge", "The Earth and its high air lose their charge through the air in between"]);
          return {
            question: `${what}. Without a pump the field would be gone in half an hour. What pumps the charge back?`,
            right: ["Thunderstorms, somewhere on Earth, all the time", "They send plus charge up from their tops and minus charge down to the ground, the opposite of the fair-weather current."],
            wrong: [["The Sun, which charges the air during the day", "Then the field would fade within half an hour every night, and it doesn't.", "handy-cause"], ["Cosmic rays, which make plus and minus ions", "They make equal numbers of both, and that lets the charge leak away. It doesn't bring any back.", "handy-cause"], ["Nothing, because the leak is too small to matter", "It's tiny in each square meter, but there are 510 million million of them. In all, about 1,800 coulombs go each second.", "one-part-only"]],
            solution: ["Something has to carry plus up and minus down, day and night, somewhere on Earth.", "Thunderstorms do exactly this, with plus on top and minus below.", "A thousand or more are going on at any moment, so there's never a break."],
            sense: "If 1,000 to 2,000 storms share about 1,800 amperes, that's roughly one ampere each. That's about what people measure above them.",
            because: "Airplanes flying over the tops of storms measure a current of about one ampere, and it flows upward.",
          };
        },
        (r) => {
          const [change, share] = r.pick([["a tenth", 10], ["a fifth", 20], ["5 percent", 5], ["15 percent", 15]] as const);
          const [here, there] = r.pick([["the Atlantic", "the Pacific"], ["the Indian Ocean", "the Atlantic"], ["the Arctic Sea", "the southern Pacific"]] as const);
          return {
            question: `The voltage of the high air rises by ${change} because so many storms are going on. What happens to the fair-weather field over ${here} and over ${there}?`,
            right: [`Both get stronger by ${share} percent, at the same time`, "The high air has one voltage all the way around. It's divided up over the same number of meters, so each meter gets that much more."],
            wrong: [["Only the one closer to the storms gets stronger", "The high air conducts so well that charge spreads all the way around it in almost no time. No ocean gets special treatment.", "far-is-weak"], [`${capital(here)} first, and ${there} some hours later`, "That would be true if it followed the Sun from place to place. But it follows the voltage of the whole high layer.", "local-clock"]],
            solution: ["The high air conducts so well that it's practically all at one voltage.", "The field at the sea comes from this voltage, divided up over the air in between.", `If the voltage goes up by ${change}, the field goes up by ${change} too, over both oceans.`],
            sense: "Pour water into one end of a bathtub, and the level rises at the other end too.",
            because: "If one ocean lagged behind, there would be a voltage between two places in the high air. A strong current would flow right away and even it out.",
          };
        },
        (r) => {
          const place = r.pick(["a field of wheat", "a calm bay", "a snowy plain", "a desert"]);
          return {
            question: `It's a fair day over ${place}. Which way does the electric current flow through the air there, and what carries it?`,
            right: ["Down. Plus ions drift down and minus ions drift up", "The field points down, so it pushes plus ions down and minus ions up. Both count as a current going down."],
            wrong: [["Nowhere. The two kinds of ions go opposite ways and cancel", "Opposite charges going opposite ways don't cancel. Both of them make the ground more positive.", "lost-direction"], ["Up, because the minus ions go up", "Minus charge going up is a current down. When the ground loses minus charge, that's the same as gaining plus.", "lost-direction"]],
            solution: ["In fair weather the ground is minus and the high air is plus, so the field points down.", "Plus ions are pushed down, and they bring plus charge to the ground.", "Minus ions are pushed up. They carry minus charge away from the ground, which also makes it more positive.", "So both are part of one current, and it flows down."],
            sense: "Under a storm it's all the other way around, and that's what closes the circuit.",
            because: "Just watch the charge on the ground. It keeps getting less negative, whichever of the two ions you think about.",
          };
        },
      ],
      2: [
        (r) => {
          const [part, moves] = r.pick([["At the top of a storm, plus charge leaks up into the high air", "plus charge moves up"], ["From the bottom of a storm, a flash brings minus charge down to the ground", "minus charge moves down"], ["From the leaves of trees below a storm, plus charge streams up toward the cloud", "plus charge moves up"]] as const);
          return {
            question: `${part}. Which way does the current flow there, compared with the fair-weather current?`,
            right: ["Up, against the fair-weather current", `Here ${moves}, and that's a current going up. In fair weather it flows down.`],
            wrong: [["Down, along with the fair-weather current", moves === "minus charge moves down" ? "The charge does move down, but it's minus. Minus going down is the same as plus going up." : "Plus going up is a current going up, and the fair-weather current flows down.", "lost-direction"], ["There's no current, since only one kind of charge moves", "Any moving charge is a current. In a wire, too, only one kind moves.", "one-part-only"]],
            solution: [`Say which charge moves. Here ${moves}.`, "The direction of a current is the way plus charge moves. Minus charge counts the other way around.", "So the current goes up. It makes the high air more positive and the ground more negative.", "In fair weather the current goes down and undoes this. Together the two make a closed circuit."],
            sense: "A pump has to work against the flow that it feeds. If both currents went down, the Earth's battery would soon be dead.",
            because: "The high air stays plus and the ground stays minus, even though the fair-weather current keeps draining both. Only an upward current somewhere else can keep it that way.",
          };
        },
        (r) => {
          const [region, z, late] = r.pick([["Central Africa", 1, 17], ["East Africa", 3, 17], ["Indonesia", 7, 17], ["the Amazon", -4, 16], ["Central Africa", 2, 16], ["northern Australia", 9, 17], ["Central America", -6, 16]] as const), london = clock(late - z);
          return {
            question: `Suppose the storms over ${region} were the only ones on Earth. They're strongest at about ${late}:00 on the clocks there, which are ${Math.abs(z)} ${Math.abs(z) === 1 ? "hour" : "hours"} ${z > 0 ? "ahead of" : "behind"} London's. When would a ship in the middle of the Pacific find the strongest field, in London time?`,
            right: [`At ${london}`, `At that moment it's ${late}:00 in ${region}, and the high air shares the effect with the whole Earth at once.`],
            wrong: [[`At ${late}:00`, `That's the time on the clocks there. London's clocks show ${london} at that moment.`, "local-clock"], [`At ${clock(late + z)}`, `You counted the hours the wrong way. ${z > 0 ? `If it's ${late}:00 there, it's earlier in London` : `If it's ${late}:00 there, it's later in London`}.`, "lost-direction", [`${late} ${z > 0 ? "+" : "−"} ${Math.abs(z)} = ${late + z}`]], ["In the ship's own afternoon, whenever that is", "The ship measures what the whole high air is doing. Its own afternoon has nothing to do with it.", "local-clock"]],
            solution: [`The pump works hardest at ${late}:00 on the clocks of ${region}.`, `Those clocks are ${Math.abs(z)} ${Math.abs(z) === 1 ? "hour" : "hours"} ${z > 0 ? "ahead" : "behind"}, so London's show ${late} ${z > 0 ? "−" : "+"} ${Math.abs(z)} = ${late - z} at that moment.`, "The voltage of the high air rises everywhere at once, so a ship on any ocean sees the peak right then."],
            sense: "The real peak is at 19:00 London time, which is late afternoon in South America. So the storms there must be the strongest pump.",
            because: `Think of the ship and the storms as connected by a very good wire, the high air. Whatever one end does shows up at the other end at once, so only the clock of ${region} matters.`,
          };
        },
        (r) => {
          const [name, found] = r.pick([["on a ship out at sea", "a smooth curve, the same on every ocean"], ["near a large city", "a curve that changes from day to day and is high in the morning smoke"]] as const), sea = name.includes("sea");
          return {
            question: `A measuring station is ${name}. It finds ${found}. Why ${sea ? "is the curve so clean there" : "doesn't it find the clean daily curve of the oceans"}?`,
            right: sea ? ["The sea air is always about equally clean, so only the voltage of the high air shows", "Over the sea, hardly anything changes how well the air conducts. So the field follows the high air."] : ["Smoke and dust change how well the air there conducts", "The field at the ground depends on the voltage of the high air, but also on the local air. In smoke it gets stronger."],
            wrong: sea ? [["Salt water conducts, so the sea makes its own field", "The sea is a conductor, but so is damp land. Both just hold the minus charge at the end of the field lines.", "handy-cause"], ["Out there the storms are far away, so what they do doesn't reach the ship", "It does reach the ship, through the high air. That's exactly what the curve shows.", "far-is-weak"]] : [["The city uses electricity, and that adds to the field", "The voltage in power lines switches back and forth many times a second, so on average it adds nothing. It's the smoke that does it.", "handy-cause"], ["Storms are closer to a city than to the sea", "A storm only shows when it's close. The smoke is there on fair days as well.", "handy-cause"]],
            solution: ["Two things decide the field at the ground: the voltage of the high air, and how well the local air conducts.", "The voltage of the high air is the same for every place on Earth.", sea ? "Over the sea the air is clean, day after day. So the only thing that changes is the voltage above." : "Over a city, smoke comes and goes. Bad air needs a stronger field, so these local changes hide the rhythm of the whole Earth."],
            sense: "That's why the rhythm was found on ships and not in towns.",
            because: "Old records from near towns even tell us how smoky the air once was. They couldn't do that if the field followed only the high air.",
          };
        },
        (r) => {
          const [test, day] = r.pick([["it would come at the same hour on the ship's own clock on every ocean", "sunlight on the spot"], ["it would come one hour later in London time for every 15 degrees the ship sails west", "the warmth of the local day"]] as const);
          return {
            question: `Someone claims that the daily peak of the field comes from ${day}. What would have to be true then, and what did the ships find?`,
            right: [`Then ${test}. But the ships found one moment for all`, "A local cause follows the local clock. The measured peak follows London's clock on every ocean."],
            wrong: [["Then it would come at one moment everywhere, and that's what they found", "It's the other way around. The Sun reaches each place at a different moment, so its effect would come at different moments too.", "local-clock"], ["Nothing can be said, since the ships all had different clocks", "You can compare clocks. Convert all the times to London time, and you see right away whether the peaks fall together.", "local-clock"]],
            solution: ["Follow the claim to its end. The Sun is highest over one place after another, once around in 24 hours.", "So a peak made by the local Sun would travel around the Earth too.", "The ships compared their times, and the peak didn't travel. It came at about 19:00 London time everywhere."],
            sense: "A good way to test an idea is to ask what else would have to be true if it were right.",
            because: "In the polar night the Sun doesn't rise for weeks, and the field there still has its daily peak at the same moment.",
          };
        },
      ],
      3: [
        (r) => {
          const [what, effect, why] = r.pick([
            ["the high air conducted as badly as the air near the ground", "Each region would have a rhythm set by its own storms", "The high air is what connects all these places. If charge couldn't spread out there, the pumping of South America would never reach the other side of the Earth."],
            ["all the thunderstorms on Earth peaked at 16:00 local time and were spread evenly around all longitudes", "The field would hardly change during the day", "Some storms would be at their peak at every moment, so the pump would always run at the same strength."],
            ["the storms in South America stopped and all the others went on", "The field would be weaker, and the peak would move to another hour", "The strongest pump of the day would be missing. The storms of Africa or Asia would set the rhythm, some hours earlier."],
          ] as const);
          return {
            question: `Suppose ${what}. What would ships on all the oceans find?`,
            right: [effect, why],
            wrong: [["The same as now, because the Sun still rises every day", "The field doesn't follow the Sun over the ship. It follows the pumps and the layer that connects them.", "handy-cause"], ["No field at all, because the balance is broken", "There would still be storms that pump and air that leaks. The field would settle at a different strength and rhythm.", "one-part-only"]],
            solution: ["Three things make the daily curve: pumps that work hardest at certain hours, a high layer that connects everything, and air that leaks.", "Change one of them, keep the others, and follow what happens.", why],
            sense: "Taking one part away in your mind is a good way to see what it does.",
            because: "The peak at 19:00 needs both: lots of storms at the same hour on one side of the Earth, and a layer that passes their effect on to the other side.",
          };
        },
        (r) => {
          const n = r.pick([1000, 1200, 1500, 1800, 2000]), per = r.pick([0.5, 1, 1.5]), up = n * per, ratio = r.pick([0.5, 0.8, 1.25, 2]), down = up / ratio, more = ratio > 1;
          return {
            question: `Suppose ${num(n)} storms are going on around the Earth, and on average ${num(per)} ${per === 1 ? "ampere flows" : "amperes flow"} up from each. The fair-weather current down is ${num(down)} amperes at this moment. What will happen to the Earth's field?`,
            right: more ? ["It gets stronger, until the leak matches the pumping", `${num(up)} amperes go up and only ${num(down)} come down. The charge grows, and the field and the leak grow with it.`] : ["It gets weaker, until the leak matches the pumping", `Only ${num(up)} amperes go up, but ${num(down)} come down. The charge shrinks, and the field and the leak shrink with it.`],
            wrong: [
              more ? ["It keeps getting stronger without end", "With more charge the field grows, and a stronger field drives a stronger leak. So it stops where the two are equal.", "steady-drain"] : ["It fades to nothing within half an hour", "It would if there were no pump at all. But with less charge the leak gets weaker too, and soon it takes no more than the storms bring.", "steady-drain"],
              ["It stays as it is, because one storm brings so little", `One storm brings only a little, but there are ${num(n)} of them. Compare all of them together with the whole leak.`, "one-part-only"],
            ],
            solution: [`The storms send ${num(n)} × ${num(per)} = ${num(up)} amperes up.`, `The leak takes ${num(down)} amperes down, as long as the field stays the way it is now.`, `So the charge ${more ? "grows" : "shrinks"}, and the field and the leak go along with it.`, `The leak is ${num(up)} amperes when the field is at ${num(100 * ratio)} percent of its present strength, and that's where it stays.`],
            sense: "It's like a bathtub with the tap on and the drain open. The level settles where as much runs out as runs in.",
            because: "The field catches up within minutes. So at every moment, the leak practically matches the pumping.",
          };
        },
        (r) => {
          const [start, first] = r.pick([["the ground under a storm", "up through the storm"], ["the top of a storm", "sideways through the high air"], ["the high air over a calm sea", "down through the fair weather"], ["a sunny meadow", "through the ground and the sea to a place under a storm"]] as const);
          const next: Record<string, string> = { "up through the storm": "then sideways through the high air, down in fair weather, and back through the ground", "sideways through the high air": "then down in fair weather, back through the ground, and up through a storm", "down through the fair weather": "then through the ground to a storm, up through it, and sideways high up", "through the ground and the sea to a place under a storm": "then up through the storm, sideways high up, and down in fair weather" };
          return {
            question: `Follow the current around the Earth, the way plus charge would go. You start at ${start}. Where does it go from there?`,
            right: [`${capital(first)}, ${next[first]}`, "It goes up only in storms, where something drives it, and down everywhere else."],
            wrong: [[`${capital(first)}, and there it ends, because the charge is used up`, "Charge never gets used up. If it stopped anywhere, it would pile up there without end.", "one-part-only"], ["Up in fair weather and down in the storms", "It's the other way around. In fair weather the field points down and pushes plus charge down. Storms push it up.", "lost-direction"]],
            solution: ["In a storm, plus charge is carried up against the electric pull.", "High up the air conducts well, so the charge spreads around the whole Earth.", "In fair weather it comes down slowly, over a huge area.", "The ground and the sea conduct, so it flows back to where the storms are, and the circuit is closed."],
            sense: "It goes up through a few narrow storms and down over nearly the whole Earth. That's why the current down is so weak in each square meter.",
            because: "Every circuit has one stretch where something drives the current against the field, like the inside of a battery. Here that stretch is the storm.",
          };
        },
        (r) => {
          const [a, b] = r.pick([[19, 3], [19, 4]] as const), who = r.pick(PEOPLE), [land, z] = r.pick([["Brazil", -3], ["Japan", 9], ["Iceland", 0], ["New Zealand", 12], ["Mexico", -6]] as const);
          return {
            question: `The field over the oceans is strongest at ${a}:00 London time and weakest near ${b}:00. ${who} lives in ${land}, ${z === 0 ? "which has the same time as London" : `${Math.abs(z)} hours ${z > 0 ? "ahead of" : "behind"} London`}. When is the field weakest there, by the local clock, and why?`,
            right: [`Near ${clock(b + z)}, because the fewest great storms are active around then`, "At that moment it's night over South America and Africa, and the pump runs at its weakest."],
            wrong: [[`Near ${b}:00, because the ground is coldest before dawn`, `The local cold has nothing to do with it. ${b}:00 is a time on London's clock${z === 0 ? ", and what counts is the storms far away" : `, and the local clock shows ${clock(b + z)} at that moment`}.`, z === 0 ? "handy-cause" : "local-clock"], [`Near ${clock(a + z)}, because the storms have used up the charge by then`, "Storms don't use up the charge. They bring it back, so the field is strongest when they peak.", "lost-direction"]],
            solution: [`The low point comes near ${b}:00 London time, everywhere at once.`, z === 0 ? "The local clocks show London time." : `The local clocks are ${Math.abs(z)} hours ${z > 0 ? "ahead" : "behind"}, so they show ${clock(b + z)}.`, "What causes the low is a lack of storms. Around that time it's night in most of the places with great storms."],
            sense: "Even at its low point, the field is only 15 or 20 percent below its average, because some storms are always going on.",
            because: "The field follows the pumping within minutes. So the weakest field marks the hour with the fewest storms.",
          };
        },
      ],
    }),
  },
  {
    id: "rising-air", name: "Air that rises and cools",
    spot: "A lump of air rises, with or without a cloud forming, and you need its temperature, or whether it's warmer than the still air around it.",
    teach: [
      "Pump up a bicycle tire quickly and the pump gets warm, because squeezing air heats it up. It works in reverse too. Let the air rush out of a full tire and it comes out cold, because expanding air cools down. Rising air expands all the way up, since there's less and less air above it to press on it. It has to push its surroundings aside, and it pays for that with its own heat, 10 degrees for each kilometer.",
      "At some point its vapor starts turning into droplets. You know how sweat cools you as it dries: water takes heat with it when it turns to vapor. When the vapor turns back into water, that heat comes back. So inside a cloud the air cools by only about 6 degrees per kilometer.",
      "Whether the air keeps rising depends on its neighbor, the still air at the same height. If it's warmer than its neighbor, it floats up like a cork. If it's colder, it sinks back. So always keep two columns, one for the rising air and one for the still air, and compare them height by height.",
      "It takes 1,000 joules to warm a kilogram of air by one degree, and a gram of vapor gives back 2,500 joules. So each gram that condenses saves the kilogram 2.5 degrees.",
    ],
    see: {
      demo: { plot: "cloudair" },
      guess: "Set the still air to 7 degrees per kilometer, and let the cloud begin at 1 km. At that height the rising air is 3 degrees colder than its surroundings, but from then on it cools by only 6. At what height will it have caught up?",
      saw: "At 4.0 km. It makes up one degree in each kilometer and needs three of them, and 1 + 3 = 4. Now let the cloud begin at 2 km. The air falls 6 degrees behind and doesn't catch up until 8.0 km. That's why dry air makes it hard for a storm to start.",
    },
    plan: [
      "Mark the height where the cloud begins. Below it, count 10 degrees for each kilometer, and above it 6.",
      "Work out the temperature of the rising air at the height you need.",
      "Work out the still air at the same height, using its own rate.",
      "Compare the two. If the rising air is warmer, it rises by itself. If it's colder, something has to push it.",
      "To find the height where it takes over, ask how many degrees it's behind and how many it gains in each kilometer.",
    ],
    say: {
      ask: "Rising air cools all the way up. So how can it end up warmer than the air around it?",
      points: ["The air around it also gets colder with height", "What counts is the difference at the same height", "In a cloud, vapor condenses and gives back heat", "So the rising air cools more slowly than the air around it does with height"],
      model: "It does get colder, but the air around it is also colder the higher you go, so I have to compare the two at the same height. As long as no cloud forms, the rising air loses 10 degrees per kilometer and falls behind. Once a cloud forms, the vapor gives back heat, and the air loses only 6. If the still air gets 7 or 8 degrees colder per kilometer, the rising air catches up and then gets ahead.",
    },
    step: "Where does it take over?",
    before: { lesson: "gases", what: "what happens when you squeeze a gas quickly, and why that changes its temperature" },
    make: (r, level): Made | null => {
      const deg = (t: number) => `${num(t)} °C`, off = (n: number) => `${num(Math.abs(n))} ${Math.abs(n) === 1 ? "degree" : "degrees"}`;
      const T0 = r.pick([18, 20, 22, 24, 25, 26, 28, 30, 32, 34]), b = r.pick([0.5, 1, 1.5, 2, 2.5, 3]), up = r.pick([1, 1.5, 2, 3, 4, 5, 6, 7]), h = b + up, T = T0 - 10 * b - 6 * up;
      const lift = r.pick(["Warm air is pushed up a hillside", "Air over a hot field begins to rise", "A front pushes warm air upward", "Damp air from the sea rises over the land"]);
      if (level === 1) {
        if (r.chance(0.4)) {
          const Tc = r.pick([4, 6, 8, 10, 12, 14, 15, 16]), base = (T0 - Tc) / 10;
          if (base < 0.4 || base > 3) return null;
          return {
            question: `${lift}. It starts at ${T0} °C, and until a cloud forms it cools by 10 degrees per kilometer. Its vapor starts turning into droplets at ${Tc} °C. How many meters above the start does the cloud begin?`,
            right: { value: base * 1000, why: `It has to cool by ${T0} − ${Tc} = ${T0 - Tc} degrees. At 10 degrees per kilometer, that takes ${num(base)} km.` },
            wrong: [
              { value: ((T0 - Tc) / 6) * 1000, why: "You used the 6 degrees. That rate holds inside a cloud, and there isn't one yet on this stretch.", mistake: "one-rate", work: [`${T0 - Tc} / 6 = ${num((T0 - Tc) / 6)} km`] },
              { value: T0 * 100, why: "You let it cool all the way to zero. The cloud begins earlier, when the vapor starts turning into droplets.", mistake: "one-part-only", work: [`${T0} / 10 = ${num(T0 / 10)} km`] },
              { value: base, why: "That's the height in kilometers. The question asks for meters.", mistake: "stopped-early", work: [`${T0 - Tc} / 10 = ${num(base)}`] },
            ],
            typed: { unit: "m", hint: "How many degrees does it have to lose? How many does it lose in one kilometer, or in 100 meters?" },
            solution: [`To get from ${T0} to ${Tc} °C, it has to cool by ${T0 - Tc} degrees.`, "Below the cloud it loses 10 degrees per kilometer, which is 1 degree every 100 meters.", `${T0 - Tc} × 100 = ${num(base * 1000)} meters.`],
            sense: "Nearby air reaches this temperature at about the same height, and that's why fair-weather clouds have flat undersides, all at one level.",
            proof: () => solve((z) => rise(T0, 1e9, z) - Tc, 0.01, 10) * 1000,
          };
        }
        if (T === 0) return null;
        return {
          question: `${lift}. It starts at ${T0} °C and cools by 10 degrees per kilometer until a cloud forms in it at ${num(b)} km. From there on it cools by 6 degrees per kilometer. What's its temperature at ${num(h)} km?`,
          right: { text: deg(T), value: T, why: `Below the cloud it loses ${num(10 * b)} degrees, and in the ${num(up)} km above that it loses ${num(6 * up)}. So ${T0} − ${num(10 * b)} − ${num(6 * up)} = ${num(T)} °C.` },
          wrong: r.some([
            { text: deg(T0 - 10 * h), value: T0 - 10 * h, why: "You used 10 degrees all the way. Once a cloud forms, the vapor gives back heat, and the air loses only 6.", mistake: "one-rate", work: [`${T0} − 10 × ${num(h)} = ${num(T0 - 10 * h)} °C`] },
            { text: deg(T0 - 10 * b - 6 * h), value: T0 - 10 * b - 6 * h, why: `You counted the 6 degrees from the ground. That rate starts at ${num(b)} km, so it only covers ${num(up)} km.`, mistake: "one-rate", work: [`${T0} − ${num(10 * b)} − 6 × ${num(h)} = ${num(T0 - 10 * b - 6 * h)} °C`] },
            { text: deg(T0 - 6 * h), value: T0 - 6 * h, why: "You used 6 degrees all the way. Below the cloud nothing condenses, so there it loses 10.", mistake: "one-rate", work: [`${T0} − 6 × ${num(h)} = ${num(T0 - 6 * h)} °C`] },
          ], r.pick([2, 3])),
          solution: [`Below ${num(b)} km there's no cloud, so it loses 10 × ${num(b)} = ${num(10 * b)} degrees.`, `From ${num(b)} to ${num(h)} km it's in cloud for ${num(up)} km, so it loses 6 × ${num(up)} = ${num(6 * up)} degrees.`, `${T0} − ${num(10 * b)} − ${num(6 * up)} = ${num(T)} °C.`],
          sense: `It has to be between ${num(T0 - 10 * h)} °C, for clear air all the way, and ${num(T0 - 6 * h)} °C, for cloud all the way.`,
          proof: () => rise(T0, b, h),
        };
      }
      if (level === 2) {
        const rate = r.pick([6.5, 7, 7.5, 8, 8.5, 9]), still = T0 - rate * h, diff = round(T - still, 8);
        if (r.chance(0.5)) {
          if (Math.abs(diff) < 0.4 || h > 10 || (rate > 8 && h > 7)) return null;
          const word = (n: number) => `${n > 0 ? "Warmer" : "Colder"} by ${off(n)}`, dry = T0 - 10 * h - still;
          return {
            question: `On this day the still air is ${T0} °C at the ground and gets ${num(rate)} degrees colder per kilometer. ${lift}, and it's ${T0} °C at first too. It cools by 10 degrees per kilometer, and by 6 once a cloud forms in it at ${num(b)} km. How does it compare with the still air at ${num(h)} km?`,
            right: { text: word(diff), value: diff, why: `The risen air is at ${num(T)} °C, and the still air is at ${num(still)} °C.` },
            wrong: [
              { text: word(-diff), value: -diff, why: "Your numbers are right, but the comparison is backward. Picture a thermometer. Which of the two is higher up on it?", mistake: "lost-direction", work: [`${num(T)} °C and ${num(still)} °C`] },
              { text: word(dry), value: dry, why: "You let it cool by 10 degrees all the way. Once it's in the cloud, it's only 6.", mistake: "one-rate", work: [`${T0} − 10 × ${num(h)} = ${num(T0 - 10 * h)} °C`] },
              { text: word(-10 * b - 6 * up), value: -10 * b - 6 * up, why: "You compared it with the air at the ground. What counts is the still air at the same height.", mistake: "one-part-only", work: [`${num(T)} °C compared with ${T0} °C`] },
            ],
            solution: [`The rising air loses 10 × ${num(b)} = ${num(10 * b)} degrees up to the cloud and 6 × ${num(up)} = ${num(6 * up)} in it. It arrives at ${num(T)} °C.`, `The still air at ${num(h)} km is at ${T0} − ${num(rate)} × ${num(h)} = ${num(still)} °C.`, `The difference is ${off(diff)}, and the risen air is the ${diff > 0 ? "warmer" : "colder"} one.`],
            sense: diff > 0 ? "So here it floats up by itself, and the cloud grows." : "So something still has to push it. If the push stops, it sinks back.",
            proof: () => rise(T0, b, h) - (T0 - area(() => rate, 0, h, 100)),
          };
        }
        const gain = rate - 6, behind = b * (10 - rate), z = b + behind / gain;
        if (z > 10.8) return null;
        return {
          question: `The still air gets ${num(rate)} degrees colder per kilometer. Some air is pushed up from the ground, where both are at the same temperature, and it cools by 10 degrees per kilometer. At ${num(b)} km a cloud forms in it, and from there it cools by 6. At what height does it become warmer than the still air? Answer in kilometers.`,
          right: { value: z, why: `At ${num(b)} km it's ${many(behind, "degree")} behind. After that it gains ${many(gain, "degree")} per kilometer, so it needs another ${num(behind / gain)} km.` },
          wrong: [
            { value: behind / gain, why: `That's the distance above where the cloud begins. The height also includes the ${num(b)} km below that.`, mistake: "stopped-early", work: [`${num(behind)} / ${num(gain)} = ${num(behind / gain)} km`] },
            { value: b, why: "That's where the cloud begins and the air starts to catch up. It's still colder at that point.", mistake: "stopped-early", work: [`${num(b)} km, where the vapor condenses`] },
            { value: b + behind, why: `You let it gain one degree per kilometer. It really gains ${num(rate)} − 6 = ${num(gain)}.`, mistake: "one-part-only", work: [`${num(b)} + ${num(behind)} = ${num(b + behind)} km`] },
          ],
          typed: { unit: "km", hint: "How many degrees behind is it where the cloud begins? How many does it make up in each kilometer after that?" },
          solution: [`Up to ${num(b)} km, the rising air loses 10 degrees per kilometer and the still air ${num(rate)}. So it falls behind by ${num(b)} × ${num(10 - rate)} = ${many(behind, "degree")}.`, `In the cloud it loses 6 while the still air loses ${num(rate)}. So it makes up ${num(gain)} ${gain === 1 ? "degree" : "degrees"} per kilometer.`, `That takes ${num(behind)} / ${num(gain)} = ${num(behind / gain)} km more.`, `${num(b)} + ${num(behind / gain)} = ${num(z)} km.`],
          sense: z > 7 ? "That's high up. On a day like this hardly anything can push the air that far, so there won't be a storm." : "Up to there something has to lift it, like a hillside, hot ground, or cold air pushing in underneath.",
          proof: () => { let height = 0, lag = 0; const dz = 0.0002; do { height += dz; lag += ((height < b ? 10 : 6) - rate) * dz; } while (lag > 0); return height; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const H = r.pick([2, 2.5, 3, 3.5, 4]), base = r.pick([0.5, 1, 1.5, 2]), T1 = r.pick([10, 12, 14, 15, 16, 18, 20, 22]), topT = T1 - 10 * base - 6 * (H - base), end = topT + 10 * H, down = r.chance(0.4) ? 1 : 0, valley = end - 10 * down;
        if (H - base < 0.5) return null;
        return {
          question: `Damp air blows in from the sea, at height zero and ${T1} °C, over a mountain range ${num(H)} km high. It cools by 10 degrees per kilometer until a cloud forms in it at ${num(base)} km, and by 6 after that. All the water that condenses falls as rain. On the other side the air sinks to ${down ? "a valley 1 km above the sea" : "sea level"} and warms by 10 degrees per kilometer. What's its temperature when it arrives?`,
          right: { text: deg(valley), value: valley, why: `At the top it's at ${num(topT)} °C. On the way down there's no cloud, so it gains 10 × ${num(H - down)} = ${num(10 * (H - down))} degrees.` },
          wrong: [
            { text: deg(T1 - 10 * down), value: T1 - 10 * down, why: "You let it come back just as it went up. But on the way up the vapor gave it heat, and the water stayed behind as rain.", mistake: "one-rate", work: [`Up and down cancel: ${num(T1 - 10 * down)} °C`] },
            ...r.some([
              { text: deg(T1 - 10 * down - 4 * (H - base)), value: T1 - 10 * down - 4 * (H - base), why: "The vapor's heat went in with the wrong sign. It makes the air warmer, not colder.", mistake: "lost-direction", work: [`${num(T1 - 10 * down)} − 4 × ${num(H - base)} = ${num(T1 - 10 * down - 4 * (H - base))} °C`] },
              { text: deg(topT), value: topT, why: "That's the temperature at the top. On the way down the air gets squeezed and warms up.", mistake: "stopped-early", work: [`${T1} − ${num(10 * base)} − ${num(6 * (H - base))} = ${num(topT)} °C`] },
              { text: deg(T1 - 10 * down + 4 * H), value: T1 - 10 * down + 4 * H, why: `You let the vapor warm the air the whole way up. Below ${num(base)} km there's no cloud yet, so nothing condenses.`, mistake: "one-rate", work: [`${num(T1 - 10 * down)} + 4 × ${num(H)} = ${num(T1 - 10 * down + 4 * H)} °C`] },
            ], r.pick([1, 2])),
          ],
          solution: [`Up to the cloud: ${T1} − 10 × ${num(base)} = ${num(T1 - 10 * base)} °C.`, `In the cloud it loses 6 degrees per kilometer for ${num(H - base)} km, so it reaches the top at ${num(topT)} °C.`, `The rain is gone, so on the way down there's nothing to evaporate. It warms by 10 degrees per kilometer for ${num(H - down)} km: ${num(topT)} + ${num(10 * (H - down))} = ${num(valley)} °C.`],
          sense: `It's ${num(4 * (H - base))} degrees warmer than it would be without the rain. Warm, dry winds like this are well known. The Alps have the foehn, and the Rocky Mountains have the chinook, which can melt snow in a hurry.`,
          proof: () => { let t = rise(T1, base, H); for (let i = 0; i < 1000; i++) t += (10 * (H - down)) / 1000; return t; },
        };
      }
      if (kind === 1) {
        const x = r.pick([0.4, 0.8, 1, 1.2, 1.6, 2, 2.4]), km = r.pick([1, 2, 3]), cool = (10 - 2.5 * x) * km, place = x > 1.8 ? "very warm, damp air" : x < 0.9 ? "cold air high up" : "mild, damp air";
        return {
          question: `One kilogram of ${place} rises ${km} km inside a cloud. ${km === 1 ? "On the way" : "In each kilometer"}, ${many(x, "gram")} of its vapor ${x === 1 ? "turns" : "turn"} to water. Without that, it would cool by 10 degrees per kilometer. A gram of vapor gives back 2,500 joules, and it takes 1,000 joules to warm the kilogram by one degree. By how many degrees does it cool in all?`,
          right: { value: cool, why: `The vapor pays back ${num(x)} × 2.5 = ${many(2.5 * x, "degree")} per kilometer. So the air loses ${num(10 - 2.5 * x)} per kilometer${km > 1 ? `, and ${num(cool)} over ${km} km` : ""}.` },
          wrong: [
            { value: 2.5 * x * km, why: "That's what the vapor pays back. The air still loses the rest of the 10 degrees.", mistake: "stopped-early", work: [`${km > 1 ? `${km} × ` : ""}${num(x)} × 2,500 / 1,000 = ${num(2.5 * x * km)}`] },
            { value: 10 * km, why: "That would be clear air. Here vapor condenses, and its heat goes into the air.", mistake: "one-part-only", work: [`10 × ${km} = ${10 * km}`] },
            { value: (10 + 2.5 * x) * km, why: "The vapor's heat went in with the wrong sign. Evaporating takes heat, and condensing gives it back.", mistake: "lost-direction", work: [`10 + ${num(2.5 * x)} = ${num(10 + 2.5 * x)}`, ...(km > 1 ? [`${km} × ${num(10 + 2.5 * x)} = ${num((10 + 2.5 * x) * km)}`] : [])] },
          ],
          typed: { unit: "degrees", hint: "How many joules come back in one kilometer? By how many degrees would they warm the kilogram of air?" },
          solution: [`In one kilometer ${num(x)} g ${x === 1 ? "condenses and gives" : "condense and give"} back ${num(x)} × 2,500 = ${num(2500 * x)} joules.`, `That's enough to warm the air by ${num(2500 * x)} / 1,000 = ${many(2.5 * x, "degree")}.`, `So the air loses 10 − ${num(2.5 * x)} = ${num(10 - 2.5 * x)} degrees per kilometer.`, ...(km > 1 ? [`Over ${km} km that's ${km} × ${num(10 - 2.5 * x)} = ${num(cool)} degrees.`] : [])],
          sense: x > 1.8 ? "Warm, damp air holds a lot of vapor, so it cools slowly and shoots up fast. That's one reason the tropics get such great storms." : x < 0.9 ? "There's little vapor left in the cold, so it cools almost like clear air." : "A typical value inside clouds is about 6 degrees per kilometer.",
          // Follow the heat in the kilogram of air, in joules, over many small steps.
          proof: () => { let heat = 0; for (let i = 0; i < 1000 * km; i++) heat += -10 + 2.5 * x; return -heat / 1000; },
        };
      }
      const rate = r.pick([7, 7.5, 8, 8.5]), base = r.pick([0.5, 1, 1.5, 2, 2.5]), top = (11 * rate - 4 * base) / 6;
      if (top < 11.3) return null;
      return {
        question: `On a hot day the still air gets ${num(rate)} degrees colder per kilometer, up to 11 km. Above that its temperature stays the same. Damp air rises from the ground, where both are at the same temperature. It cools by 10 degrees per kilometer up to ${num(base)} km, and then, in the cloud, by 6. At what height is its lift gone, so that the cloud spreads out into a flat top? Answer in kilometers.`,
        right: { value: top, why: `From 11 km up, the still air is ${num(11 * rate)} degrees colder than the ground. The rising air has lost that much when ${num(10 * base)} + 6 × (height − ${num(base)}) = ${num(11 * rate)}, which happens at ${num(top)} km.` },
        wrong: [
          { value: 11, why: `At 11 km the rising air is still ${num(11 * rate - 10 * base - 6 * (11 - base))} degrees warmer. It keeps going until it has lost that too.`, mistake: "stopped-early", work: ["Where the still air stops getting colder"] },
          { value: (11 * rate) / 6, why: "You let it cool by 6 degrees all the way. Below the cloud it loses 10.", mistake: "one-rate", work: [`${num(11 * rate)} / 6 = ${num((11 * rate) / 6)} km`] },
          { value: (11 * rate - 10 * base) / 6, why: `That's the climb inside the cloud. The height also includes the ${num(base)} km below it.`, mistake: "stopped-early", work: [`(${num(11 * rate)} − ${num(10 * base)}) / 6 = ${num((11 * rate - 10 * base) / 6)} km`] },
        ],
        typed: { unit: "km", hint: "How many degrees colder than the ground is the still air above 11 km? At what height has the rising air lost just as many?" },
        solution: [`Up to 11 km the still air loses ${num(rate)} × 11 = ${num(11 * rate)} degrees, and above that it stays the same.`, `The rising air loses 10 × ${num(base)} = ${num(10 * base)} degrees up to the cloud.`, `It still has ${num(11 * rate)} − ${num(10 * base)} = ${num(11 * rate - 10 * base)} degrees to lose, and that takes ${num(11 * rate - 10 * base)} / 6 = ${num((11 * rate - 10 * base) / 6)} km more.`, `${num(base)} + ${num((11 * rate - 10 * base) / 6)} = ${num(top)} km. Any higher, it would be colder than its surroundings.`],
        sense: "Real storms reach 10 to 15 km and spread out there. You can see the flat top from far away.",
        proof: () => { let z = 11, warm = 0; const at = (x: number) => rise(0, base, x) + rate * Math.min(x, 11); do { z += 0.01; warm = at(z); } while (warm > 0); return z; },
      };
    },
  },
  {
    id: "charge-apart", name: "How a storm separates the charges", concept: true,
    spot: "The question is where plus and minus sit in a cloud, which way the field points under it, how the charges got pulled apart, or what supplies the energy.",
    teach: [
      "Two magnets cling together. If you find them at opposite ends of a room, you know that somebody carried them there. A thundercloud is like that. Plus sits on top and minus sits below, and they pull toward each other the whole time. So something keeps carrying them apart, and that takes work.",
      "What can do the carrying? Something heavy that falls and something light that rises. All it takes is for the heavy thing to go down with minus and the light one to go up with plus. That gives you a test for any idea: look at what falls, and ask for the sign of its charge. If it's plus, the cloud would end up the wrong way around.",
      "Soft hail and ice crystals pass this test. They bump into each other in the rising air, and the hail comes away with minus. Raindrops that break up fail it, because the drops keep the plus charge and fall.",
      "At the ground, the minus part of the cloud wins because it's closer than the plus part. It pushes electrons in the ground away and leaves the ground positive. So the field, which points down on a fair day, now points up. And where does the energy come from? From the falling ice and the rising air, so in the end from the heat of vapor that the Sun once evaporated.",
    ],
    see: {
      demo: { plot: "platecharge" },
      guess: "Think of the wide plate as the ground, and let 1 cm stand for 1 km. Set the height to 6 for the minus part of the cloud, and read off the field straight below. Then set it to 10 for an equally large plus part. How much weaker do you think it will be?",
      saw: "It's 5.0 thousand volts per meter from height 6 and 1.8 from height 10. The charge is the same, but the closer one counts 2.8 times as much, because (10/6)² is 2.8. The two work against each other, so 3.2 is left over in favor of the minus. That's why the ground under a storm becomes positive.",
    },
    plan: [
      "Sketch the cloud, with plus on top and minus about 6 km up. Draw the ground.",
      "The closer charge decides what happens at the ground. Then draw the field from plus to minus.",
      "To test an idea about charging, ask what falls, what rises, and which sign each one carries.",
      "For the energy, ask what works against the electric pull.",
    ],
    say: {
      ask: "A friend says: \"The electric field in the cloud pulls plus up and minus down, and that's how the cloud gets charged.\" What's wrong with that?",
      points: ["With plus on top and minus below, the field points down", "It pushes plus down and minus up, back together", "So it works against the separation", "Falling hail and rising air have to carry the charges against it"],
      model: "Plus is on top and minus is below, so the field in between points down. It pushes plus down and minus up, which would bring them back together. So the field doesn't charge the cloud, it works against it. The work is done by hail that falls with minus charge and by crystals that the rising air carries up with plus. Their energy comes from the heat of the condensing vapor.",
    },
    step: "How is it pulled apart?",
    before: { lesson: "electric-energy", what: "why it takes work to pull opposite charges apart" },
    make: fromCases({
      1: [
        (r) => {
          const place = r.pick(["a village", "a lake", "a golf course", "a harbor", "a field of corn"]);
          return {
            question: `A big thundercloud hangs over ${place}. Its lower part is strongly negative, and its top is positive. Which way does the electric field at the ground point?`,
            right: ["Up, from the ground to the cloud", "The minus part of the cloud is the closest. It leaves the ground positive, and a field points from plus to minus."],
            wrong: [["Down, as on a fair day", "On a fair day the ground is negative. Here the cloud has pushed electrons away and reversed everything.", "lost-direction"], ["There is none, because plus and minus in the cloud cancel", "They would if they were in the same place. But the minus is much closer to the ground, so it's felt about three times as strongly.", "one-part-only"]],
            solution: ["Look for the closest large charge. That's the minus part, about 6 km up. The plus is higher, at about 10 km.", "Minus pushes electrons in the ground away, so the ground under the cloud is left positive.", "The field goes from plus to minus, so it goes from the ground up to the cloud."],
            sense: "It can be a hundred times as strong as in fair weather. Sharp points start to hiss, and your hair can stand on end.",
            because: "Picture a small plus charge just above the ground. The positive ground pushes it up and the negative cloud pulls it up, so the field points up.",
          };
        },
        (r) => {
          const [machine, work] = r.pick([["a spark machine, in which a belt carries charge up to a metal dome", "the motor"], ["a rubbed balloon that you pull off a sweater", "your arm"], ["two charged plates that you pull apart", "your hands"]] as const);
          return {
            question: `With ${machine}, it's ${work} that ${work === "your hands" ? "do" : "does"} the work of separating plus and minus. What does that job in a thundercloud?`,
            right: ["Falling hail and rising air", "They carry charge against the electric pull. The heavy hail goes down with minus, and the light crystals go up with plus."],
            wrong: [["The electric field between the top and the bottom", "This field pulls the two back together. It's what has to be overcome.", "field-sorts"], ["Cosmic rays, which split molecules into ions", "They make some ions everywhere, but with far too little energy. And they don't carry plus and minus to different places.", "handy-cause"]],
            solution: ["Opposite charges pull on each other. To separate them, something else has to work against this pull.", "In the cloud, gravity pulls the hail down, and the warm air rises and carries the crystals up.", "The air rises because condensing vapor warms it. So the energy comes from the vapor, and in the end from the Sun."],
            sense: "A storm is a heat engine, and a small part of its work goes into lightning.",
            because: "If the air stops rising, the storm dies within an hour, and so does its lightning. The field alone doesn't keep anything going.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} sends a balloon with a small instrument up through a thunderstorm. Which charges will it most likely run into on the way up?`,
            right: ["Maybe a little plus first, then strong minus, and plus at the top", "The main minus charge sits about 6 km up, where it's around −15 °C. The plus is above it."],
            wrong: [["Strong plus below and minus at the top", "That's upside down. The light crystals go up with the plus, and the heavy hail comes down with the minus.", "lost-direction"], ["Minus everywhere, because lightning brings down minus", "Lightning mostly takes what's closest, and that's the minus part. But every minus charge has left a plus charge somewhere, and that sits on top.", "one-part-only"]],
            solution: ["Charge only gets pulled apart, never made. So a cloud has both kinds.", "The heavy hail carries minus down to the lower part of the cloud, and the light crystals carry plus up to the top.", "At the very bottom, where it's warmest, there's often a small patch of plus."],
            sense: "Most flashes to the ground bring down minus, because that part is closer.",
            because: "The field at the ground points up under a storm, so the closest large charge above must be minus.",
          };
        },
        (r) => {
          const [heavy, light] = r.pick([["soft hail", "small ice crystals"], ["lumps of wet ice as large as peas", "tiny splinters of ice"], ["graupel, which is soft hail,", "fine needles of ice"]] as const);
          return {
            question: `In a cloud, ${heavy} and ${light} bump into each other in a strong updraft, a wind that blows upward. The ${heavy.split(",")[0].split(" as large")[0]} ${heavy.startsWith("lumps") ? "keep" : "keeps"} minus charge and the ${light} plus. Where do the charges go?`,
            right: ["Minus goes down and plus goes up", "Heavy things fall through the rising air, and light things get carried up by it."],
            wrong: [["Minus goes up and plus goes down, because the field pulls them there", "There's hardly any field at the beginning, and later it pulls the opposite way from how the ice moves. Weight and wind decide.", "field-sorts"], ["Both stay together, because opposite charges attract", "They do attract. But the wind and the weight are stronger than this pull, and that's how the work gets done.", "one-part-only"]],
            solution: ["First ask which one falls. It's the heavy one, and it carries minus, so minus goes down.", "The light one is swept up by the wind. It carries plus, so plus goes up.", "That makes a cloud with plus on top and minus below, just as balloons find it."],
            sense: "This is the idea with the best evidence today. Why the hail keeps the minus is still being worked out.",
            because: "Imagine it the other way. If the heavy ice carried the plus, balloons would find plus below, but they find minus.",
          };
        },
      ],
      2: [
        (r) => {
          const [idea, falls, sign, ok] = r.pick([
            ["Big raindrops break up in the wind. The pieces of the drops are left with plus, and the air around them with minus", "the drops", "plus", false],
            ["Snowflakes rub against each other. The large flakes keep plus, and fine ice dust carries minus up", "the large flakes", "plus", false],
            ["Soft hail bumps into ice crystals. The hail keeps minus, and the crystals carry plus away", "the hail", "minus", true],
            ["Drops freeze from the outside in, and their shells crack. The light splinters carry plus, and the heavy core keeps minus", "the heavy core", "minus", true],
          ] as const);
          return {
            question: `Someone explains the charge of a storm like this: ${idea.charAt(0).toLowerCase()}${idea.slice(1)}. Does the sign fit a storm with plus on top and strong minus below?`,
            right: ok ? [`Yes, because ${falls} fall${falls === "the hail" || falls === "the heavy core" ? "s" : ""} and carr${falls === "the hail" || falls === "the heavy core" ? "ies" : "y"} minus`, "What falls has to bring minus down, and what rises has to take plus up. That's what happens here."] : [`No, because ${falls} fall and would bring plus down`, "What falls has to bring minus down. Here it brings plus, so the cloud would be the wrong way around."],
            wrong: ok ? [["No, because minus should be on top", "Balloons find the plus on top and the strong minus about 6 km up.", "lost-direction"], ["The sign doesn't matter, since the field sorts the charges later", "The field pulls opposite charges together and never sorts them. So the sign has to be right from the start.", "field-sorts"]] : [["Yes, because plus and minus are pulled apart", "They are, but in the wrong direction. The heavy part carries plus, and it falls.", "one-part-only"], ["The sign doesn't matter, since the field sorts the charges later", "The field pulls opposite charges together and never sorts them. So the sign has to be right from the start.", "field-sorts"]],
            solution: [`Ask what falls. Here it's ${falls}.`, `Ask for its charge. It's ${sign}.`, `So ${sign} would collect below and ${sign === "plus" ? "minus" : "plus"} on top.`, ok ? "That's how real storms look, so the sign fits. Whether the effect is strong enough is another question." : "Real storms have minus below, so this can't be the main cause."],
            sense: ok ? "Getting the sign right is only the first test. The second is whether it works fast enough." : "It may still help explain the small patch of plus that's often found at the very bottom.",
            because: "Turn the test around. Since there's plus on top, whatever rises must carry plus. Then compare that with what rises in this explanation.",
          };
        },
        (r) => {
          const up = r.chance(0.5);
          return {
            question: `A raindrop with no charge falls through air with slow ions. The electric field there points ${up ? "up" : "down"}. Which side of the drop is positive, and which ions does it pick up on its lower side?`,
            right: up ? ["The upper side is positive, and it picks up plus ions below", "The field pushes plus charge the way it points, so up. The lower side is left negative, and that attracts plus ions."] : ["The lower side is positive, and it picks up minus ions", "The field pushes plus charge the way it points, so down. The lower side meets the ions first and pulls in the minus ones."],
            wrong: up ? [["The lower side is positive, and it picks up minus ions", "That's for a field that points down. Here it points up, and plus charge goes along with it.", "lost-direction"], ["Neither side, because the drop has no charge", "The drop as a whole has none. But charge can shift inside it, and then its two sides are different.", "one-part-only"]] : [["The upper side is positive, and it picks up plus ions below", "Plus charge goes along with the field, and here the field points down.", "lost-direction"], ["Neither side, because the drop has no charge", "The drop as a whole has none. But charge can shift inside it, and then its two sides are different.", "one-part-only"]],
            solution: [`Water conducts a little, so charge can shift inside the drop. Plus goes with the field, ${up ? "up" : "down"}.`, `So the lower side becomes ${up ? "negative" : "positive"}.`, `The drop falls onto the ions below it. Its lower side pulls in the ${up ? "plus" : "minus"} ones and pushes the others away.`, `So the drop carries ${up ? "plus" : "minus"} charge down.`],
            sense: up ? "Then plus collects below and minus is left above. That makes a field that points up again, so the effect builds on itself." : "Plus is left above and minus collects below. That makes the field stronger, so the effect builds on itself.",
            because: "Either way, the drop picks up the charge that strengthens the field. That's what makes Wilson's idea so nice, though in real clouds it seems to be too slow.",
          };
        },
        (r) => {
          const [near, far] = r.pick([[5, 10], [6, 10], [6, 12], [4, 8], [5, 9]] as const), ratio = (far / near) ** 2;
          return {
            question: `A cloud has as much minus charge at ${near} km as it has plus charge at ${far} km. On the ground straight below, how many times as strongly do you feel the minus as the plus?`,
            right: [`${num(ratio)} times`, `The push of a charge falls off as the square of the distance: (${far}/${near})² = ${num(ratio)}.`],
            wrong: [[`${num(far / near)} times`, "You used one over the distance. The push of a charge goes as one over the square of the distance.", "upside-down", [`${far} / ${near} = ${num(far / near)}`]], ["Both equally, because the charges are equal", "The charges are equal, but the distances aren't. The closer one is felt more strongly.", "one-part-only"]],
            solution: ["The two charges are the same size, so only the distances matter.", `Coulomb's law has the square of the distance: (${far}/${near})² = ${num(ratio)}.`, "So the minus wins, and the ground below is left positive."],
            sense: "That's why the field under a storm is reversed, even though the cloud as a whole may have no charge left over.",
            because: `By ${far} km, the field lines of a charge have spread over ${num(ratio)} times the area they cover at ${near} km. So there are that many times fewer on each square meter.`,
          };
        },
        (r) => {
          const [warm, cold] = r.pick([["a warm piece of hail", "a cold ice crystal"], ["the warm inside of a freezing drop", "its cold shell"]] as const);
          return {
            question: `In ice, a few molecules are split into a plus part and a minus part, more of them where it's warm. The plus parts move faster. Now ${warm} touches ${cold}. Which one ends up positive?`,
            right: ["The cold one", "There are more split molecules on the warm side, so both parts wander over to the cold side. The plus parts are quicker, so more of them get there."],
            wrong: [["The warm one, because it has more plus parts", "It has more of both kinds, plus and minus alike. What makes the difference is which kind leaves faster.", "one-part-only"], ["Neither, because each molecule gives one plus and one minus part", "That's true at the start. But the plus parts run ahead, so the two kinds don't stay in balance.", "one-part-only"]],
            solution: ["There are more split molecules on the warm side. So both kinds of parts wander toward the cold side, the way ink spreads in water.", "The plus parts are quicker, so more of them make it across.", "So the cold side becomes positive, and the warm side is left with extra minus."],
            sense: "Hail is the warmer partner, because droplets freeze onto it and give off heat. So the hail keeps the minus.",
            because: "If you wait long enough, the plus on the cold side holds back any more plus. That couldn't happen if the cold side had become negative.",
          };
        },
      ],
      3: [
        (r) => {
          const place = r.pick(["a mountain meadow", "a football field", "a beach", "a parking lot"]);
          return {
            question: `Clouds gather over ${place}. An instrument on the ground tracks the field. First it reads 120 volts per meter downward, then zero, then 5,000 upward. What has happened?`,
            right: ["The minus part of a storm has moved overhead and reversed the field", "Minus above pushes electrons in the ground away. The ground goes from negative to positive, and the field reverses with it."],
            wrong: [["The instrument is broken, since the field always points down", "It points down in fair weather. Under a storm it's the other way around, and much stronger.", "one-rate"], ["The high air has lost its plus charge", "The high air is one layer for the whole Earth, and a single storm can't use up its charge in minutes. What shows up here is the cloud, because it's close.", "handy-cause"]],
            solution: ["On a fair day the ground is negative and the field points down.", "As the cloud comes closer, its minus part pushes electrons in the ground away. At one moment the two effects are equal, and the field is zero.", "Then the cloud wins. Now the ground is positive, and the field points up.", "5,000 volts per meter is about forty times the fair-weather value, and that means a storm."],
            sense: "Airports and golf courses use instruments like this to get a warning before the first flash.",
            because: "The field at the ground tells you the charge under your feet, ε₀ E. When it reverses direction, that charge has changed its sign.",
          };
        },
        (r) => {
          const [what, who] = r.pick([["The updraft in a storm gets weaker, and no new warm air comes in", "the wind"], ["Dry, cold air gets into a storm, and no more vapor condenses", "the heat of the vapor"], ["The rain drags so much cold air down with it that the wind blows downward in the whole lower part of a storm", "the rising air"]] as const);
          return {
            question: `${what}. What happens to the lightning after a while?`,
            right: ["It stops, because nothing works against the electric pull anymore", `Falling ice and rising air separated the charges. Without ${who}, that engine stops.`],
            wrong: [["It goes on, because the field keeps the charges apart", "The field pulls them together. It drives the flashes that use up the charge, but it can't replace that charge.", "field-sorts"], ["It gets stronger, because no wind blows the charge away", "The wind wasn't taking charge away. It carried charge up, and that's what charged the cloud.", "lost-direction"]],
            solution: ["Ask what supplies the energy for the lightning. Every flash uses up energy that was stored when the charges were pulled apart.", "That work is done by hail falling through rising air.", `Without ${who}, this comes to an end. Whatever charge is left goes into the last flashes or leaks away.`],
            sense: "That's why a cell lives for only about an hour. Long storms are many cells, one after another.",
            because: "Compare it with a charged capacitor. If nobody runs the machine that charges it, it soon gives its last spark.",
          };
        },
        (r) => {
          const minutes = r.pick([10, 20, 30]), per = r.pick([20, 25, 30]), I = 1, n = Math.round((minutes * 60 * I) / per);
          return {
            question: `Hail and crystals separate about 1 coulomb each second in a storm cell, and each flash uses up ${per} coulombs. How long does it take until the cell is ready for the next flash, and what does that tell you about the machine inside?`,
            right: [`About ${per} seconds. It keeps separating charge the whole time, like a pump`, `At 1 coulomb a second, ${per} coulombs take ${per} seconds. In ${minutes} minutes that's enough for about ${n} flashes.`],
            wrong: [["About an hour, because the cloud has to cool and freeze again first", "The ice is there the whole time. The cell itself only lives for about an hour, and it flashes many times.", "one-part-only"], ["No time at all, because the field separates the charges at once", "The field pulls them together. Ice and wind have to separate them bit by bit, and that takes time.", "field-sorts"]],
            solution: ["A coulomb per second is an ampere. So the machine in the cloud works like a battery that supplies 1 ampere.", `To collect ${per} coulombs it needs ${per} seconds.`, "Between flashes the charge builds up steadily. Then the air breaks down, and it starts all over."],
            sense: "Watch a storm at night, and you'll often see one place in the cloud flash again and again, a few times a minute.",
            because: "One ampere is also about the current people measure going up above storms, so the two numbers fit.",
          };
        },
        (r) => {
          const [change, result, why] = r.pick([
            ["hail kept the plus and the crystals the minus", "Minus on top, plus below, and flashes would bring plus down", "The heavy hail would then carry plus down, and the ground under the storm would become negative."],
            ["hail and crystals were equally heavy", "Hardly any charge would be separated", "Both would move together with the wind. They might still trade charge, but nothing would carry it to different places."],
            ["the air in the cloud didn't rise at all", "Hail and crystals would soon fall out of the cloud, and no charge would be separated", "Without the updraft nothing holds the crystals up, and no new drops freeze onto the hail."],
          ] as const);
          return {
            question: `Suppose ${change}. What would the storm look like?`,
            right: [result, why],
            wrong: [["The same, because the field always ends up pointing down in the cloud", "The field depends on where the charges are. If they go somewhere else or stay together, the field is different.", "field-sorts"], ["The same, because every cloud has as much plus as minus", "That's true, but it doesn't help. What matters is where the two are.", "one-part-only"]],
            solution: ["Go through the machine step by step. What trades charge, what falls, and what rises?", why, "The field and the lightning depend on where the charges end up."],
            sense: "The real storm needs all of it: two kinds of ice, a sign that comes out the same way each time they separate, and a strong updraft.",
            because: "Sorting needs two things at once, a difference in charge and a difference in how the pieces move. Take one away, and nothing gets sorted.",
          };
        },
      ],
    }),
  },
  {
    id: "flash-numbers", name: "The numbers of a flash",
    spot: "You're given seconds until the thunder, coulombs and volts, thousands of amperes and millionths of a second, or the steps of the leader.",
    teach: [
      "A friend at the far end of a sports field claps two boards together. You see it right away, and you hear it a moment later. Lightning and thunder are one event too. To cover 3 kilometers, light needs a hundred-thousandth of a second and sound needs 9 seconds. So the seconds you count belong to the sound alone, and each one is worth 340 meters.",
      "For the energy, think of water falling from a height. The coulombs are the water, the volts are the height, and multiplying them gives the work in joules. 20 coulombs through 90 million volts is 1,800 million joules. That's hard to picture, so turn it into kilowatt-hours, 3.6 million joules each. You get 500, which is what a home uses in a few weeks.",
      "For the charge in one stroke, multiply amperes by seconds. 30,000 amperes sounds enormous, but it lasts only about 80 millionths of a second, so it brings 2.4 coulombs. A lamp drawing 1 ampere uses that much in 2.4 seconds. Lightning is violent because it's so quick, not because there's so much charge.",
    ],
    see: {
      demo: { plot: "stroke" },
      guess: "Set the fading time to 70 µs. With a peak of 30 thousand amperes, the charge is 2.3 coulombs. What happens to the charge if you double the peak? And what if you go back and double the time instead, to 140?",
      saw: "Either way it's about twice as much: 4.7 coulombs with twice the current, 4.5 with twice the time. The charge is the area under the curve, so it grows with the height and with the length. It's a little more than peak times fading time, because the short rise at the start counts too.",
    },
    plan: [
      "Decide which product you need: speed × time, charge × voltage, or current × time.",
      "Convert everything to basic units first. A µs is 10⁻⁶ s, and a million volts is 10⁶ V.",
      "Multiply, and say what you got: meters, joules or coulombs.",
      "Convert it to the unit the question asks for. There are 1,000 m in a km and 3.6 million J in a kWh.",
    ],
    say: {
      ask: "You see a flash and hear the thunder 6 seconds later. How far away was it, and why can you ignore the light's travel time?",
      points: ["Flash and thunder are made at the same moment", "Light covers this distance in a few millionths of a second", "Sound goes 340 meters each second", "6 × 340 is about 2 kilometers"],
      model: "The flash and the thunder start together. Light is so fast that it crosses a few kilometers in about a hundred-thousandth of a second, so I see the flash at practically the moment it happens. Sound goes 340 meters in a second, so in 6 seconds it goes 6 times 340, about 2,000 meters. The lightning was about 2 kilometers away, and that's close enough that I should go inside.",
    },
    step: "The return stroke",
    before: { lesson: "electric-energy", what: "charge times voltage, the work of moving a charge" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const t = r.pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 18, 20]), d = 0.34 * t, back = r.chance(0.35);
          return back ? {
            question: `Lightning strikes a tower ${num(d)} km away from ${who}. How many seconds after the light does the thunder arrive? Sound goes 340 meters in a second.`,
            right: { value: t, why: `${num(d)} km is ${num(d * 1000)} m, and ${num(d * 1000)} / 340 = ${t} seconds.` },
            wrong: [
              { value: d / 340, why: "The distance is in kilometers, but the speed is in meters. Convert the kilometers to meters first.", mistake: "prefix-slip", work: [`${num(d)} / 340 = ${num(d / 340)}`] },
              { value: d, why: "You counted one second for each kilometer. Sound needs about three.", mistake: "one-rate", work: [`${num(d)} km, ${num(d)} seconds`] },
              { value: 340 / (d * 1000), why: "You divided the wrong way around. A longer distance has to take longer.", mistake: "upside-down", work: [`340 / ${num(d * 1000)} = ${num(340 / (d * 1000))}`] },
            ],
            typed: { unit: "s", hint: "How many meters is that? How many of them does sound cover in one second?" },
            solution: ["The light arrives practically at once.", `${num(d)} km is ${num(d * 1000)} meters.`, `At 340 meters a second, the sound needs ${num(d * 1000)} / 340 = ${t} seconds.`],
            sense: "Three seconds for each kilometer is a good rule of thumb.",
            proof: () => { let x = 0, s = 0; while (x < d * 1000 - 1e-6) { x += 0.34; s += 0.001; } return s; },
          } : {
            question: `${who} sees a flash and hears the thunder ${t} seconds later. How many kilometers away was it? Sound goes 340 meters in a second, and the light arrives at once.`,
            right: { value: d, why: `340 × ${t} = ${num(340 * t)} m, which is ${num(d)} km.` },
            wrong: [
              { value: 340 * t, why: "That's the distance in meters. The question asks for kilometers.", mistake: "stopped-early", work: [`340 × ${t} = ${num(340 * t)}`] },
              { value: t, why: "You counted a kilometer for each second. Sound needs about three seconds to go that far.", mistake: "one-rate", work: [`${t} seconds, ${t} km`] },
              { value: d / 2, why: "You halved it, as you would for an echo. But this sound goes only one way, from the flash to the ear.", mistake: "upside-down", work: [`340 × ${t} / 2 = ${num(170 * t)} m`] },
            ],
            typed: { unit: "km", hint: "How far does the sound get in this time? Then convert meters to kilometers." },
            solution: ["Flash and thunder start together, and the light takes practically no time.", `In ${t} seconds the sound goes 340 × ${t} = ${num(340 * t)} meters.`, `That's ${num(d)} km.`],
            sense: `Seconds divided by three gives about ${num(t / 3, 2)} km, so it fits. If you can hear thunder at all, go inside.`,
            proof: () => { let x = 0; for (let i = 0; i < t * 1000; i++) x += 0.34; return x / 1000; },
          };
        }
        if (kind === 1) {
          const kA = r.pick([10, 15, 20, 25, 30, 40, 50, 60, 80, 100]), us = r.pick([50, 60, 80, 100, 120, 150]), Q = (kA * us) / 1000;
          return {
            question: `A stroke of lightning brings as much charge as ${num(kA * 1000)} amperes would in ${us} millionths of a second. How many coulombs is that?`,
            right: { value: Q, why: `Amperes are coulombs per second, so ${num(kA * 1000)} × ${num(us * 1e-6)} = ${num(Q)} C.` },
            wrong: [
              { value: Q * 1000, why: "Millionths are 10⁻⁶. You used thousandths instead.", mistake: "prefix-slip", work: [`${num(kA * 1000)} × ${num(us / 1000)} = ${num(Q * 1000)}`] },
              { value: kA * 1000, why: "That's what one whole second of this current would bring. The stroke is over long before that.", mistake: "one-part-only", work: [`${num(kA * 1000)} coulombs each second`] },
              { value: kA / us, why: "You divided. But a longer stroke has to bring more charge.", mistake: "upside-down", work: [`${kA} / ${us} = ${num(kA / us)}`] },
            ],
            typed: { unit: "C", hint: "An ampere is a coulomb per second. How many seconds does the current last?" },
            solution: [`A current of ${num(kA * 1000)} amperes means ${num(kA * 1000)} coulombs per second.`, `${us} millionths of a second is ${num(us * 1e-6)} s.`, `${num(kA * 1000)} × ${num(us * 1e-6)} = ${many(Q, "coulomb")}.`],
            sense: `A lamp drawing 1 ampere uses that much in ${many(Q, "second")}. Lightning just does it much faster.`,
            proof: () => area((t) => kA * 1000 * Math.exp(-t / (us * 1e-6)), 0, us * 1e-6 * 25, 4000),
          };
        }
        const q = r.pick([5, 10, 15, 20, 25, 30]), MV = r.pick([20, 30, 40, 50, 60, 80, 90, 100, 120, 150]);
        return {
          question: `A flash moves ${q} coulombs through ${MV} million volts. How many million joules of work is that?`,
          right: { value: q * MV, why: `A volt is a joule per coulomb, so ${q} × ${MV} million = ${num(q * MV)} million joules.` },
          wrong: [
            { value: MV / q, why: "You divided. But more charge through the same voltage has to mean more work.", mistake: "upside-down", work: [`${MV} / ${q} = ${num(MV / q)}`] },
            { value: MV, why: `That's the work for one coulomb, and there are ${q} of them.`, mistake: "volts-are-enough", work: [`${MV} million volts, ${MV} million joules`] },
            { value: (q * MV) / 3.6, why: "That's the energy in kilowatt-hours. The question asks for joules.", mistake: "stopped-early", work: [`${num(q * MV)} / 3.6 = ${num((q * MV) / 3.6)} kWh`] },
          ],
          typed: { unit: "million J", hint: "How much work does one coulomb do when it goes through one volt?" },
          solution: ["A volt is a joule of work for each coulomb.", `One coulomb through ${MV} million volts does ${MV} million joules of work.`, `${q} coulombs do ${q} × ${MV} = ${num(q * MV)} million joules.`],
          sense: `A liter of gasoline holds about 30 million joules, so this is like ${num((q * MV) / 30, 2)} liters of it.`,
          proof: () => area(() => q, 0, MV, 100),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const q = r.pick([5, 10, 12, 15, 18, 20, 25, 30, 40]), MV = r.pick([30, 45, 50, 60, 72, 80, 90, 100, 120, 150, 180]), kWh = (q * MV) / 3.6;
          return {
            question: `A flash moves ${q} coulombs through an average of ${MV} million volts. How many kilowatt-hours of energy is that? One kilowatt-hour is 3.6 million joules.`,
            right: { value: kWh, why: `${q} × ${MV} million = ${num(q * MV)} million joules, and ${num(q * MV)} / 3.6 = ${num(kWh)} kWh.` },
            wrong: [
              { value: q * MV, why: "That's the energy in millions of joules. A kilowatt-hour is 3.6 of those.", mistake: "stopped-early", work: [`${q} × ${MV} = ${num(q * MV)}`] },
              { value: q * MV * 3.6, why: "You multiplied by 3.6. A kilowatt-hour is bigger than a million joules, so there are fewer of them.", mistake: "upside-down", work: [`${num(q * MV)} × 3.6 = ${num(q * MV * 3.6)}`] },
              { value: MV / 3.6, why: `You left out the ${q} coulombs. Volts alone tell you only what one coulomb brings.`, mistake: "volts-are-enough", work: [`${MV} / 3.6 = ${num(MV / 3.6)}`] },
            ],
            typed: { unit: "kWh", hint: "Charge times voltage gives joules. How many times does 3.6 million joules go into that?" },
            solution: [`Charge times voltage: ${q} × ${MV} million = ${num(q * MV)} million joules.`, "A kilowatt-hour is 3.6 million joules.", `${num(q * MV)} / 3.6 = ${num(kWh)} kilowatt-hours.`],
            sense: `A home uses 10 to 30 kilowatt-hours a day, so this would last ${num(kWh / 30, 2)} to ${num(kWh / 10, 2)} days. But most of it just heats the air along the channel.`,
            proof: () => { let J = 0; for (let i = 0; i < 1000; i++) J += (q / 1000) * MV * 1e6; return J / (1000 * 3600); },
          };
        }
        if (kind === 1) {
          const km = r.pick([2, 3, 4, 5, 6, 8]), step = r.pick([40, 50, 60, 80, 100]), rest = r.pick([40, 50, 60, 80]), n = (km * 1000) / step, ms = (n * rest) / 1000;
          if (!Number.isInteger(n) || ms === 1) return null;
          return {
            question: `A leader comes down from ${km} km in steps of ${step} m. After each step it rests for ${rest} millionths of a second. The steps themselves are so quick that you can ignore the time they take. How many thousandths of a second does the whole trip take?`,
            right: { value: ms, why: `${num(km * 1000)} / ${step} = ${n} steps, each with a rest of ${rest} millionths. That makes ${num(n * rest)} millionths, or ${num(ms)} thousandths of a second.` },
            wrong: [
              { value: n * rest, why: "That's right in millionths of a second. The question asks for thousandths.", mistake: "stopped-early", work: [`${n} × ${rest} = ${num(n * rest)}`] },
              { value: rest / 1000, why: `That's one rest. There are ${n} of them on the way down.`, mistake: "one-part-only", work: [`${rest} millionths of a second`] },
              { value: ms * 10, why: "A power of ten got lost. A thousandth is a thousand millionths.", mistake: "prefix-slip", work: [`${num(n * rest)} / 100 = ${num(ms * 10)}`] },
              { value: (km * rest) / 1000, why: `You counted one rest for each kilometer. A kilometer has ${num(1000 / step)} steps.`, mistake: "one-part-only", work: [`${km} × ${rest} = ${km * rest}`] },
            ],
            typed: { unit: "thousandths of a second", hint: "How many steps are there? How long do all the rests take together?" },
            solution: [`${km} km is ${num(km * 1000)} m, so there are ${num(km * 1000)} / ${step} = ${n} steps.`, `The rests take ${n} × ${rest} = ${num(n * rest)} millionths of a second.`, `That's ${num(ms)} thousandths of a second.`],
            sense: "The return stroke covers the same distance in less than a ten-thousandth of a second. So the leader is slow by comparison, and still too quick for your eyes.",
            proof: () => { let z = km * 1000, t = 0; while (z > 1e-6) { z -= step; t += rest; } return t / 1000; },
          };
        }
        const c = r.pick([15, 20, 25, 30]), A = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), n = r.pick([5, 8, 10, 12, 20, 40]), min = (n * c) / A / 60;
        return {
          question: `Falling hail and rising air separate charge in a storm at ${num(A)} ${A === 1 ? "ampere" : "amperes"}. Each flash uses up ${c} coulombs. How many minutes does the storm need for ${n} flashes?`,
          right: { value: min, why: `${n} flashes need ${n} × ${c} = ${num(n * c)} coulombs. At ${num(A)} ${A === 1 ? "coulomb" : "coulombs"} a second that takes ${num((n * c) / A)} seconds, or ${many(min, "minute")}.` },
          wrong: [
            { value: (n * c) / A, why: "That's the time in seconds. The question asks for minutes.", mistake: "stopped-early", work: [`${num(n * c)} / ${num(A)} = ${num((n * c) / A)} s`] },
            { value: c / A / 60, why: `That's enough for one flash. The storm makes ${n}.`, mistake: "one-part-only", work: [`${c} / ${num(A)} = ${num(c / A)} s`] },
            { value: (n * c * A) / 60, why: "You multiplied by the current. But a stronger current gets it done sooner.", mistake: "upside-down", work: [`${num(n * c)} × ${num(A)} = ${num(n * c * A)}`] },
          ],
          typed: { unit: "min", hint: "How many coulombs does it take in all? An ampere is a coulomb per second." },
          solution: [`${n} flashes use up ${n} × ${c} = ${num(n * c)} coulombs.`, `${num(A)} ${A === 1 ? "ampere brings 1 coulomb" : `amperes bring ${num(A)} coulombs`} each second, so it takes ${num(n * c)} / ${num(A)} = ${num((n * c) / A)} seconds.`, `Divided by 60, that's ${many(min, "minute")}.`],
          sense: "A cell lives for about an hour. In that time it can make a hundred flashes or so.",
          proof: () => { let q = 0, s = 0; while (q < n * c - 1e-9) { q += A * 0.05; s += 0.05; } return s / 60; },
        };
      }
      if (r.chance(0.8)) {
        const t1 = r.pick([15, 18, 20, 21, 24, 27, 30]), t2 = r.pick([3, 6, 9, 10, 12]), min = r.pick([5, 6, 8, 10, 12, 15]), near = (0.34 * (t1 - t2)), v = near / (min / 60), eta = (0.34 * t2) / (near / min), ask = r.chance(0.5);
        if (v < 12 || v > 75 || t1 - t2 < 6) return null;
        return {
          question: `${who} counts ${t1} seconds between a flash and its thunder. ${min} minutes later it's only ${t2} seconds. Suppose the storm is coming straight on and always flashes in its middle. ${ask ? "How fast is it moving, in km/h?" : "In how many more minutes will it be overhead?"} Sound goes 340 meters in a second.`,
          right: ask ? { value: v, why: `It has come from ${num(0.34 * t1)} to ${num(0.34 * t2)} km, so it moved ${num(near)} km in ${min} minutes. In an hour that would be ${num(v)} km.` } : { value: eta, why: `In ${min} minutes it has come ${num(near)} km closer. For the last ${num(0.34 * t2)} km it needs ${many(eta, "minute")}.` },
          wrong: ask ? [
            { value: (0.34 * t1) / (min / 60), why: `You used the whole first distance. In those ${min} minutes it hasn't come all the way, because there are still ${num(0.34 * t2)} km left.`, mistake: "one-part-only", work: [`${num(0.34 * t1)} km in ${min} minutes`, `${num(0.34 * t1)} × ${num(60 / min)} = ${num((0.34 * t1) / (min / 60))} km/h`] },
            { value: near, why: "That's how far it has come, in kilometers. How far would it get in an hour?", mistake: "stopped-early", work: [`${num(0.34 * t1)} − ${num(0.34 * t2)} = ${num(near)} km`] },
            { value: near / min, why: "That's kilometers per minute. An hour has 60 minutes.", mistake: "stopped-early", work: [`${num(near)} / ${min} = ${num(near / min)}`] },
          ] : [
            { value: (0.34 * t2) / ((0.34 * t1) / min), why: `You used the whole first distance for those ${min} minutes. It has come only ${num(near)} km closer.`, mistake: "one-part-only", work: [`${num(0.34 * t1)} km in ${min} minutes`, `${num(0.34 * t2)} / ${num(0.34 * t1)} × ${min} = ${num((0.34 * t2) / ((0.34 * t1) / min))}`] },
            { value: min, why: "That would be right if it had come exactly halfway. Compare how far it has come with how far it still has to go.", mistake: "one-rate", work: [`Another ${min} minutes`] },
            { value: eta + min, why: "That's counted from the first flash. The question asks how long from the second one on.", mistake: "stopped-early", work: [`${num(eta)} + ${min} = ${num(eta + min)}`] },
          ],
          typed: { unit: ask ? "km/h" : "min", hint: "Convert both counts to kilometers. How much closer has it come, and in what time?" },
          solution: [
            `The first distance is 340 × ${t1} = ${num(340 * t1)} m, or ${num(0.34 * t1)} km. The second is 340 × ${t2} = ${num(340 * t2)} m, or ${num(0.34 * t2)} km.`,
            `It has come ${num(near)} km closer in ${min} minutes.`,
            ask ? `An hour is ${num(60 / min)} times ${min} minutes, so ${num(near)} × ${num(60 / min)} = ${num(v)} km/h.` : `That's ${fine(near / min)} km per minute. For ${num(0.34 * t2)} km it needs ${num(0.34 * t2)} / ${fine(near / min)} = ${many(eta, "minute")}.`,
          ],
          sense: "Storms often move at 20 to 60 km/h. But lightning can strike many kilometers from the middle of a storm, so go inside at the first thunder.",
          proof: () => { const at = (s: number) => t1 - ((t1 - t2) * s) / (min * 60); let s = min * 60; if (ask) return ((at(0) - at(3600)) * 340) / 1000; while (at(s) > 0) s += 0.1; return (s - min * 60) / 60; },
        };
      }
      const kg = r.pick([100, 200, 300, 400, 500]), n = r.pick([50, 100, 200, 300, 400]), q = r.pick([10, 15, 20, 30]), MV = r.pick([50, 60, 80, 90, 100]), heat = kg * 1e6 * 2.5e6, flash = q * MV * 1e6, share = (100 * n * flash) / heat;
      return {
        question: `In a storm cell, ${kg} million kilograms of vapor condense. Each kilogram gives back 2.5 million joules. In the same time the cell makes ${n} flashes, each with ${q} coulombs through ${MV} million volts. What percent of the heat turns into lightning?`,
        right: { value: share, why: `The heat is ${num(heat)} J. The flashes use ${n} × ${num(flash)} = ${num(n * flash)} J. That's ${num(share)} percent.` },
        wrong: [
          { value: share / n, why: `That's a single flash. The cell makes ${n}.`, mistake: "one-part-only", work: [`${num(flash)} / ${num(heat)} × 100 = ${num(share / n)}`] },
          { value: share / 100, why: "That's the fraction. As a percentage it's a hundred times that number.", mistake: "stopped-early", work: [`${num(n * flash)} / ${num(heat)} = ${num(share / 100)}`] },
          { value: (100 * n * MV * 1e6) / heat, why: `You left out the ${q} coulombs. Volts alone aren't energy yet.`, mistake: "volts-are-enough", work: [`${n} × ${num(MV * 1e6)} = ${num(n * MV * 1e6)}`, `${num(n * MV * 1e6)} / ${num(heat)} × 100 = ${num((100 * n * MV * 1e6) / heat)}`] },
        ],
        typed: { unit: "%", hint: "Work out both energies in joules. One is kilograms times heat, the other is flashes times charge times voltage. Then divide." },
        solution: [
          `Heat: ${kg} × 10⁶ × 2.5 × 10⁶ = ${num(heat)} J.`,
          `One flash is ${q} × ${MV} × 10⁶ = ${num(flash)} J. All ${n} together are ${num(n * flash)} J.`,
          `${num(n * flash)} / ${num(heat)} = ${num(share / 100)}, which is ${num(share)} percent.`,
        ],
        sense: "The storm is a huge heat engine, and lightning is only a by-product. Nearly all the rest goes into wind and into warming the air high up.",
        proof: () => { let J = 0; for (let i = 0; i < n; i++) J += q * MV * 1e6; const grams = kg * 1e9; return (100 * J) / (grams * 2500); },
      };
    },
  },
  {
    id: "high-points", name: "The path of a flash, and how to stay safe", concept: true,
    spot: "The question is what comes first in a flash, which way the light runs, why it strikes high points, or where you're safe.",
    teach: [
      "Think of a crowded stairwell with a locked door at the bottom. Somebody slowly drills a way through toward the door, a bit at a time. That's the leader, faint, coming down in steps and filled with minus charge. At the last moment someone outside opens the door from the other side. That's the spark that rises from the ground.",
      "Now the way is open. The people closest to the door run out first, then the ones behind them, then the ones farther up. Everybody runs down and out, but the place where people start to run moves up the stairs. The light of lightning is where the charge starts to rush, so the bright return stroke climbs.",
      "Why does the rising spark start at high points? A mast or a tree carries the zero of the ground up with it, and just above its tip a lot of volts are packed into a short distance. That's where the air breaks down first.",
      "To stay safe, follow the current to its end. A good thick wire leads it into the ground. A tree conducts badly, so the current can jump over to you or run through the ground under your feet. In a car or a house, it goes around you.",
    ],
    see: {
      demo: { plot: "sharpball" },
      guess: "Think of the ball as the tip of a rod that differs by 30,000 volts from the air around it. At what radius does the air start to break down? And what if the voltage is 60,000?",
      saw: "Under 10 mm at 30,000 volts, and under 20 mm at 60,000. The field at the tip is the voltage divided by the radius. So the air breaks down at a thin tip long before it does at a broad one, and it breaks down more easily at any tip that reaches higher into the storm's voltage.",
    },
    plan: [
      "Tell it as a story in order: a faint leader down in steps, a spark up to meet it, then the bright stroke up.",
      "Keep what moves apart from where the moving starts. The charge goes down, and the glow climbs.",
      "To see where it strikes, ask which point is highest and connected to the ground.",
      "To stay safe, follow the current after the strike. Metal around you is good. Trees, open ground and feet far apart are bad.",
    ],
    say: {
      ask: "Why is a lightning rod connected to the ground by a thick wire? Wouldn't the rod alone be enough?",
      points: ["The rod offers a high point where lightning can strike", "Then tens of thousands of amperes have to get into the ground", "The thick wire gives them an easy path past the house", "Without it they'd find their own path, through the walls"],
      model: "The rod only decides where the lightning strikes. After that, something like thirty thousand amperes have to get into the ground. If there's a thick wire, they take it and pass the house on the outside. Without the wire they'd jump through wood, brick and water pipes, and heat them so much that things burst and burn. Besides, a rod that isn't connected to the ground wouldn't even have the zero of the ground at its tip.",
    },
    step: "The return stroke",
    make: fromCases({
      1: [
        (r) => {
          const [place, good, bad] = r.pick([["on a golf course with a few tall trees and a parked car", "Into the car, with the windows shut", "Under the tallest tree"], ["on a farm road with a lone oak, a ditch and a truck with a closed cab", "Into the cab of the truck, with the windows shut", "Under the oak"], ["on a beach with an open wooden shelter and a brick house nearby", "Into the house", "Under the shelter"], ["at a sports field with a tall flagpole and a bus", "Into the bus", "Beside the flagpole"]] as const);
          return {
            question: `A thunderstorm surprises you ${place}. Where do you go?`,
            right: [good, "In there, metal or walls lead the current around you into the ground."],
            wrong: [[bad, "It may well be struck, and then the current can jump over to you or reach you through the ground.", "only-where-it-strikes"], ["Lie flat in the open", "You're low then, but the current spreading through the ground has the whole length of your body to act along.", "only-where-it-strikes"]],
            solution: ["Don't just ask where lightning strikes. Ask where the current goes after that.", `${bad}, the current would pass close to you. It could jump over, or reach you through the ground.`, `${good}. That's where the current goes around you.`],
            sense: "If there's nothing like that nearby, stay away from single trees and poles, and crouch with your feet close together. That's only a last resort, though. Real safety means going inside at the first thunder.",
            because: "Cars get struck every year, and the people in them are nearly always unhurt. Under trees, people die every year.",
          };
        },
        (r) => {
          const [frame, sees] = r.pick([["A very fast camera films a flash to the ground. After the faint leader has come down", "the bright light"], ["The film of a flash is played ten thousand times slower. Once the leader has touched the ground", "a brilliant glow"], ["In a slowed-down film you see a dim line reach the ground in steps, and then", "the bright front"]] as const);
          return {
            question: `${frame}${frame.endsWith("then") ? "" : ","} ${sees} appears. Which way does it run?`,
            right: ["From the ground up to the cloud", "The charge at the bottom of the channel runs out first, then the charge above it. Where it starts to rush, the air lights up."],
            wrong: [["From the cloud down to the ground", "That was the leader, faint and in steps. The bright stroke starts at the bottom.", "glow-is-charge"], ["From both ends, to meet in the middle", "The way is open only at the bottom. The upper end doesn't know about it yet.", "glow-is-charge"]],
            solution: ["The channel is full of minus charge, like a pipe full of sand.", "It gets opened at the bottom, so that's where the charge starts to rush out.", "Then the charge above it follows, and so on. The bright front climbs, even though the charge itself runs down."],
            sense: "It climbs at about a third of the speed of light, so the whole trip takes less than a ten-thousandth of a second.",
            because: "The news that the way is open can only travel from the place where it was opened, and that's the ground.",
          };
        },
        (r) => {
          const [thing, tip] = r.pick([["a church tower with a metal cross", "the cross"], ["a sailboat with a metal mast", "the top of the mast"], ["a crane on a construction site", "the tip of its arm"], ["a lone tree on a hill", "its highest branches"], ["a wind turbine", "the tip of a blade"]] as const);
          return {
            question: `Lightning often strikes ${thing}. Why there?`,
            right: ["The field is strongest at a high tip that's connected to the ground", `${capital(tip)} ${tip.endsWith("s") && !tip.endsWith("ss") ? "carry" : "carries"} the zero of the ground up. A lot of volts are packed into the short distance above, and that's where the spark starts that meets the leader.`],
            wrong: [["Metal and wood attract the charge of the cloud from far away", "The leader comes down without knowing what's standing below. High points matter only for the last hundred meters or so.", "handy-cause"], ["The voltage is highest up there, since voltage grows with height", "The air does have a high voltage at that height. But the tip is connected to the ground, so it's at zero, and that's exactly why the field above it is so strong.", "post-voltage"]],
            solution: ["The surfaces of equal voltage can't pass through a conductor that stands on the ground, so they bend up over it.", "Above the tip they're crowded together, so the field is strong there.", "That's where the air breaks down first. A spark rises and meets the leader."],
            sense: "A lightning rod uses exactly this. It offers the highest tip and a good way down.",
            because: "Put a much higher metal mast right next to it, and lightning strikes the mast instead, even though the old tip is still made of the same stuff. So it's the height that decides, not the material.",
          };
        },
        (r) => {
          const first = r.chance(0.5);
          return {
            question: first ? "What's the very first part of an ordinary flash from cloud to ground?" : "What makes the thunder?",
            right: first ? ["A faint leader that comes down in steps of about 50 meters", "It splits the air into ions and fills the channel with minus charge. The bright part comes only when it connects with the ground."] : ["The air in the channel suddenly gets so hot that it bursts outward", "It reaches about 30,000 degrees before it has time to expand. So the pressure shoots up, and a strong push runs through the air."],
            wrong: first ? [["A bright stroke that shoots down from the cloud", "The bright stroke comes last, and it climbs. Before that there has to be a channel.", "glow-is-charge"], ["A spark that rises from a high point to the cloud", "A spark like that comes up to meet the leader, but only for the last stretch. A flash can start this way from a very tall tower, but that's rare.", "one-part-only"]] : [["Two clouds bumping into each other", "Clouds are mist, so they pass into each other without a sound.", "handy-cause"], ["The light itself, which reaches the ear later than the eye", "Light makes no sound, and it arrives first. What comes later is the push of the air, at 340 meters a second.", "handy-cause"]],
            solution: first ? ["Air is an insulator, so first something has to make a path through it.", "The strong field at the tip of the leader breaks down the air, step after step.", "Near the ground a spark rises to meet it. Then the path is complete, and the bright stroke follows."] : ["For a moment, tens of thousands of amperes flow through a channel a few centimeters wide.", "The air heats up within millionths of a second, much faster than it can move aside.", "So it bursts outward, and you hear that as thunder."],
            sense: first ? "It takes some thousandths of a second. Your eye catches only the bright part." : "From close by it's a crack. From far away it's a rumble.",
            because: first ? "The bright stroke needs charge waiting all along the channel. Something must have put it there first." : "Any sudden heating does the same. A spark in a laboratory snaps for just this reason.",
          };
        },
      ],
      2: [
        (r) => {
          const [animal, it, long] = r.pick([["A cow", "the cow", "a cow's front and hind legs are more than a meter apart"], ["A horse", "the horse", "a horse's front and hind legs are more than a meter apart"], ["A person with feet spread wide", "the one with the wide stance", "with a wide stance the feet are a meter apart"]] as const), who = r.pick(PEOPLE);
          return {
            question: `Lightning strikes a tree. ${animal} stands 10 m from it, and ${who} crouches at the same distance with both feet close together. Why is it more dangerous for ${it}?`,
            right: ["The voltage in the ground changes with distance, and feet far apart catch more of it", `The current spreads out through the ground, so there's a voltage between any two points at different distances from the tree, and ${long}.`],
            wrong: [["It stands higher, so it gets struck as well", "The lightning has already struck the tree. What comes now comes through the ground.", "only-where-it-strikes"], ["Both are in the same danger, since they're equally far away", "The distance is the same, but the voltage between the feet isn't.", "one-part-only"]],
            solution: ["The current has to get into the ground, so it runs out from the tree in all directions.", "The ground is a poor conductor, so it takes a strong field to drive this current. That means the voltage changes with every meter you go away from the tree.", `Feet that are far apart touch two places at different voltages, and ${long}. So a current goes up one leg and down another.`],
            sense: "That's why the advice is to keep your feet together and not lie down.",
            because: "If you stood on one leg, you wouldn't connect two places at all, so hardly anything would come up through the ground.",
          };
        },
        (r) => {
          const [thing, inside] = r.pick([["a car with a metal body", "the people in it"], ["an airplane", "the passengers"], ["a train car", "the travelers"], ["a metal cable car", "the skiers inside"]] as const);
          return {
            question: `Lightning strikes ${thing}, and ${inside} are unhurt. Why?`,
            right: ["The metal all around carries the current past them", "The current stays in the outer skin and leaves again on the other side. Inside a metal shell there's hardly any field."],
            wrong: [["The rubber or the air around it keeps the lightning off", "The lightning has just come through kilometers of air. A few centimeters of rubber won't stop it.", "handy-cause"], ["Lightning only strikes things that stand on the ground", "An airplane gets struck about once a year, high above the ground. The current goes in at one end and out at the other.", "one-rate"]],
            solution: ["Follow the current. It arrives at one point of the metal skin.", "Metal is by far the easiest path, so the current stays in it and runs around the space inside.", `It leaves at another point, so ${inside} are never part of its path.`],
            sense: "Keep the windows shut and your hands off the metal frame, and a car is one of the safest places to be outdoors.",
            because: "A convertible with a cloth roof has the same tires, and it isn't safe at all. So it's the metal around you that counts.",
          };
        },
        (r) => {
          const [fault, end] = r.pick([["the wire from the rod to the ground is broken halfway down", "The current jumps from the broken end into the house"], ["someone has cut the wire to the ground to paint the wall", "The current finds its own path through the house"], ["the rod stands on a block of glass and isn't connected to anything", "The rod doesn't help, and the current goes through the house"]] as const);
          return {
            question: `A house has a lightning rod on its roof, but ${fault}. What happens when lightning strikes?`,
            right: [end, "The rod only offers a place to strike. What protects the house is the thick wire that leads the current into the ground."],
            wrong: [["The rod still protects it, because it draws the charge out of the cloud", "A rod doesn't empty a cloud. It offers a place to strike, and after that the current needs a way down.", "handy-cause"], ["Lightning won't strike there anymore, because the circuit isn't closed", "It has jumped through kilometers of air. A gap of a few meters won't hold it off.", "one-part-only"]],
            solution: ["A rod does two jobs. Its tip offers the highest point, and its wire leads the current away.", "Here the second job isn't getting done.", "Tens of thousands of amperes still have to get into the ground. They go through walls, pipes and wires, and heat them up."],
            sense: "A bad lightning rod can be worse than none, so the wires get tested regularly.",
            because: "Where the current goes through damp wood or brick, the water inside boils in an instant and bursts it apart. That's what people find in houses without a good wire.",
          };
        },
        (r) => {
          const [chain, start, they, one, all] = r.pick([["a long line of cars at a red light", "the light turns green", "The cars themselves", "one single car", "every car moves forward"], ["an upright pipe full of sand", "its lower end is opened", "The falling sand itself", "one grain of sand", "every grain moves down"], ["a line of people outside a store", "the door is opened", "The people themselves", "one person", "everyone in it moves forward"]] as const);
          return {
            question: `Compare the return stroke with ${chain}, at the moment when ${start}. What in this picture stands for the bright light that climbs?`,
            right: ["The place where the moving starts", `It travels back along the line, even though ${all}.`],
            wrong: [[they, "That stands for the charge, which moves down and out. The light runs the other way.", "glow-is-charge"], ["Nothing. In the picture they all move at the same moment", "They can't. Each one has to wait until there's room in front.", "one-part-only"]],
            solution: ["The first in line moves first, because the way is open there.", "Then there's room for the next one, and so on. So the start of the motion travels backward.", "In the lightning channel, the air lights up where the charge starts to rush. So the light climbs while the charge flows down."],
            sense: "Each electron moves only a short distance, but the front climbs several kilometers.",
            because: `Watch just ${one}. It never moves backward, and yet the start of the motion travels all the way back.`,
          };
        },
        (r) => {
          const n = r.pick([3, 4, 5]);
          return {
            question: `In one flash you see the light flicker ${n} times within half a second. What's going on?`,
            right: ["New leaders run down the old channel, each followed by a new bright stroke", "The channel is still hot and full of ions, so the path is ready. Charge from other parts of the cloud uses it again."],
            wrong: [["The same charge runs up and down the channel several times", "Each stroke takes its charge from another part of the cloud and brings it down. That charge doesn't come back up.", "glow-is-charge"], [`It has struck ${n} different places, because lightning never strikes one place twice`, "Most flashes to the ground strike the same place several times, and that's just what the flicker is.", "handy-cause"]],
            solution: ["After the first stroke the channel stays hot for a while, and there are still ions in it.", "A new leader runs down it, this time without steps, because the path is already there.", `Then another return stroke follows. When that has happened ${n} times in all, you've seen the flicker.`],
            sense: "Three or four strokes are typical, and more than twenty have been counted.",
            because: "If you move a camera sideways during the flash, the strokes show up side by side, all with the same crooked shape.",
          };
        },
      ],
      3: [
        (r) => {
          const [a, noun, b] = r.pick([[400, "skyscraper", "a skyscraper of 400 meters"], [500, "television tower", "a television tower of 500 meters"], [300, "iron tower", "an iron tower of 300 meters"], [350, "radio mast", "a radio mast of 350 meters"]] as const);
          return {
            question: `At the top of ${b}, many flashes start at the tip and go up into the cloud. That never happens at a small house nearby. What makes the difference?`,
            right: [`The ${noun} carries the zero of the ground so high that the air at its tip breaks down`, "The higher the tip, the bigger the voltage between it and the air around it. A house a few meters tall doesn't come close to that."],
            wrong: [[`The ${noun} is at the high voltage of the clouds, and the house isn't`, `Both are at zero from bottom to top. It's the air around the top of the ${noun} that's at a high voltage, and that's why the field there is so strong.`, "post-voltage"], ["A small house can't carry the large current of a flash, so a flash can't start there", "The current comes after the breakdown. First the field at the tip has to be strong enough to start a leader.", "handy-cause"]],
            solution: [`Under a storm the field may be 10,000 volts per meter. At ${a} m, the open air would be at ${num(a / 100)} million volts.`, `The ${noun} is at zero all the way to its tip. So all those volts lie between the tip and the air close around it.`, "That's enough to start a leader from the tip, long before one from the cloud arrives.", "Between an 8 m house and the air around its roof there are only 80,000 volts, and there the air holds."],
            sense: "These flashes branch upward, so you can tell them from ordinary ones in a photograph.",
            because: "Compare photographs. Ordinary flashes fork downward, like roots, and flashes from tall towers fork upward, like a tree. The forks show which way the leader went.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), m = r.pick([2, 3, 4]);
          return {
            question: `${who} stands ${m} m from a tall tree and says: "I'm safe here. The tree will get struck, not me." What's right about this, and what's wrong?`,
            right: [`The tree may well be struck, but the current can still get to ${who}`, "It can jump over from the trunk or come through the ground. The first half is good thinking, but it stops at the strike, and the current doesn't end in the trunk."],
            wrong: [["All of it is right, because a flash only ever takes one path", "It takes many at once, wherever it finds a way into the ground. A person near the trunk is one of them.", "only-where-it-strikes"], ["All of it is wrong, because trees don't conduct and never get struck", "They conduct badly, but they do conduct, and they get struck very often. Many old trees have a long scar.", "one-part-only"]],
            solution: ["A tall tree is a high point, so a spark can start from it and meet the leader.", "Then the current runs down the trunk. Wood is a poor conductor, so there's a high voltage along it.", `A person ${m} m away may be the easier path for the last stretch. And the voltage in the ground changes fastest close to the tree.`, "So right next to something tall is exactly the wrong place to be."],
            sense: "Stay at least twice the height of a single tree away from it, or better, get into a car or a house.",
            because: "Look at a struck tree. The bark is blown off along the trunk because the sap boiled. That much heat shows how hard it is for the current to get down.",
          };
        },
        (r) => {
          const [far, near] = r.pick([["6 km", "2 km"], ["8 km", "3 km"], ["5 km", "1 km"]] as const);
          return {
            question: `A flash is ${far} long. Its upper end is ${far} away from you, and its lower end is ${near} away. The light is over in an instant, but the thunder rolls for many seconds. Why?`,
            right: ["The sound of the closer parts arrives first, and the rest arrives later", "The whole channel bursts at practically the same moment. But each part is at a different distance from your ear."],
            wrong: [["The flash itself goes on that long, but it's too faint to see", "The strokes are over in less than a second. It's the sound that takes so long to arrive.", "handy-cause"], ["The bright stroke climbs, so the upper parts make their sound seconds later", "It does climb, but in less than a ten-thousandth of a second. Your ear could never notice that.", "handy-cause"]],
            solution: ["All parts of the channel heat up at practically the same moment.", "Sound goes 340 meters in a second.", `From ${near} away it needs about ${num(parseInt(near) * 3)} seconds, and from ${far} about ${num(parseInt(far) * 3)}. So it keeps arriving for about ${num((parseInt(far) - parseInt(near)) * 3)} seconds.`],
            sense: "The length of the rumble even tells you roughly how long the flash was, at least along your line of sight.",
            because: "Close to a flash that stands upright you hear one hard crack, because the whole lower part is about equally far away.",
          };
        },
        (r) => {
          const [what, not] = r.pick([["how a flash starts, since the fields measured in clouds are several times too weak to break down plain air", "Nobody has seen a strong enough field yet"], ["why the leader comes down in steps", "The steps have been filmed, but no one can fully explain them"], ["why hail keeps the minus when it bumps into a crystal", "It has been measured in cold rooms, but the reason isn't settled"]] as const);
          return {
            question: `A book says: "Science knows everything about lightning." You know that it's still an open question ${what}. What's the best way to put it?`,
            right: ["Much is well measured and understood, and some steps are still open", `${not}. That doesn't make the rest uncertain.`],
            wrong: [["Then nothing about lightning is certain", "The leader, the climbing stroke and the charges in the cloud have been measured many times. One open step doesn't undo that.", "one-part-only"], ["There must be an answer, so we can treat the likeliest one as known", "A likely idea isn't a tested one yet. Several ideas about lightning were given up once someone measured.", "handy-cause"]],
            solution: ["Sort what you know into three piles: measured, explained, and open.", "The charges in the cloud, the leader's steps and the climbing stroke are all measured.", `What's still open is ${what}.`, "Knowing a subject includes knowing which pile each thing belongs in."],
            sense: "Ball lightning is in the open pile too. Many people have described it, and nobody can explain it.",
            because: "People built good lightning rods long before anyone knew how a flash works. You can use what's known, as long as you mark the open parts as open.",
          };
        },
      ],
    }),
  },
];

export const coach: LessonCoach = {
  lesson: "atmosphere", mistakes, ideas,
  questions: {
    // Could you run a small lamp from the 500 volts between the ground and the air 5 meters up?
    dn1f9h: {
      idea: "volts-in-air", level: 1, options: [{ mistake: "volts-are-enough", work: ["500 volts is more than a wall socket has", "So it's enough for a lamp"] }, { mistake: "volts-are-enough", work: ["In dry air the charge doesn't leak away", "So the 500 volts are there to use"] }, null],
      solution: ["A lamp needs power, and power is volts times amperes. We have the volts, but what about the amperes?", "The only things in the air that can carry charge are a few ions. Through each square meter they bring a few millionths of a millionth of an ampere.", "As soon as you connect a wire, its charge would have to come from these ions, and there are far too few of them. The wire takes on the voltage of the ground, and the 500 volts are gone.", "It doesn't help if the air is dry. Better insulation just means even less current."],
      sense: "A small lamp needs about a hundredth of an ampere. To collect that from the air, you'd need thousands of square kilometers.",
    },
    // Fair-weather air has about 100 volts per meter. Over open ground, how many volts 30 m up?
    kjh2bt: {
      idea: "volts-in-air", level: 1,
      typed: [
        { value: 3.33, why: "You divided. But the higher you go, the higher the voltage has to be.", mistake: "upside-down", work: ["100 / 30 = 3.33 V"] },
        { value: 100, why: "That's what one meter adds, and there are 30 of them.", mistake: "one-part-only", work: ["100 volts for each meter"] },
        { value: 300, why: "You lost a zero along the way. 100 times 30 is 3,000.", mistake: "prefix-slip", work: ["Took 100 × 30 as 300"] },
      ],
      solution: ["100 volts per meter means that each meter of height adds 100 volts.", "Near the ground the field hardly changes over a few dozen meters, so every meter adds the same.", "So 30 meters add 30 × 100 = 3,000 volts."],
      sense: "It sounds dangerous. But a 30 m mast standing there would be at zero, and the air could supply hardly any charge.",
    },
    // The same small current flows down through every level of the air. Why is the field weaker high up?
    "1tq7lmp": {
      idea: "same-current", level: 2, options: [null, { mistake: "far-is-weak", work: ["The field gets weaker farther from a charge", "The ground is farther away up there"] }, { mistake: "handy-cause" }],
      solution: ["Start with what's the same at every height, which is the current. If more came in than went out anywhere, charge would pile up there.", "The current is how well the air conducts, times the field.", "High up there are more ions, and in the thin air they fly farther between collisions. So the air conducts better.", "That means a weaker field is enough for the same current."],
      sense: "Distance alone would weaken the field by only 0.3 percent in 10 kilometers. It really drops by about 97 percent.",
    },
    // On a smoky morning the lowest layer of air conducts only half as well as usual.
    "1aj5m58": {
      idea: "same-current", level: 2, options: [{ mistake: "bad-air-weak-field", work: ["There are half as many quick ions", "So everything is cut in half"] }, null, { mistake: "one-rate", work: ["The voltage above hasn't changed", "So the field hasn't changed either"] }],
      solution: ["At first, only half of the current gets through the smoke.", "But plus ions keep arriving from the clean air above, just as before. More come than leave, so they pile up on top of the smoke.", "The pile pushes harder on the ions in the smoke. The field there grows until as much leaves as arrives.", "The smoke conducts half as well, so it needs about twice the field."],
      sense: "It's about double and not exactly double, because the clean layer above has to give up a little of its voltage. That layer is so thick that you hardly notice.",
    },
    // The Earth's surface is 5.1 × 10¹⁴ square meters. If 1,800 amperes come down all over it, how many picoamperes per square meter?
    "1oouyh": {
      idea: "leaking-battery", level: 1,
      typed: [
        { value: 0.283, why: "You divided the area by the current. But more current has to mean more for each square meter, not less.", mistake: "upside-down", work: ["5.1 / 18 = 0.283"] },
        { value: 3530, why: "You counted in femtoamperes, which are thousandths of a pico. A pico is 10⁻¹².", mistake: "prefix-slip", work: ["1,800 / (5.1 × 10¹⁴) = 3,530 × 10⁻¹⁵"] },
        { value: 9180, why: "You multiplied 1,800 by 5.1. All the square meters share the current, so divide.", mistake: "upside-down", work: ["1,800 × 5.1 = 9,180"] },
      ],
      solution: ["All the square meters share the 1,800 amperes, so divide.", "1,800 / (5.1 × 10¹⁴) = 353 × 10⁻¹⁴, which is 3.53 × 10⁻¹² A.", "A picoampere is 10⁻¹² of an ampere, so that's 3.53 pA."],
      sense: "When we counted the ions in the lesson, we got 2.4 pA at one place. That's close, considering that we got there in a completely different way.",
    },
    // The ground holds 450,000 coulombs. At a steady 1,800 amperes, how many minutes until it is used up?
    "1qcila2": {
      idea: "leaking-battery", level: 1,
      typed: [
        { value: 250, why: "That's the time in seconds. The question asks for minutes.", mistake: "stopped-early", work: ["450,000 / 1,800 = 250 s"] },
        { value: 15000, why: "You multiplied by 60. A minute is longer than a second, so there are fewer minutes than seconds.", mistake: "upside-down", work: ["250 × 60 = 15,000"] },
        { value: 0.004, why: "You divided the wrong way around. Coulombs over amperes gives seconds.", mistake: "upside-down", work: ["1,800 / 450,000 = 0.004"] },
      ],
      solution: ["1,800 amperes means 1,800 coulombs per second.", "So 450,000 coulombs last 450,000 / 1,800 = 250 seconds.", "In minutes: 250 / 60 = 4.17."],
      sense: "In reality the current weakens as the charge drains, so 37 percent would still be there after this time. But without a pump, practically all of it would be gone within the hour.",
    },
    // What does it tell us that the peak comes at one moment for the whole Earth?
    h1hadr: {
      idea: "storms-pump", level: 2, options: [{ mistake: "local-clock", work: ["Everything in a day follows the Sun", "So the field does too"] }, null, { mistake: "handy-cause", work: ["The peak always comes at 19:00 in London", "So it must come from London"] }],
      solution: ["If the local Sun or weather made the peak, it would come at the same local hour everywhere, so one place after another around the Earth.", "But it comes at the same moment on every ocean. So something must be raising the voltage they all share, the voltage of the high air.", "It does that most strongly at 19:00 London time. That's late afternoon in South America, when its great storms are at their peak."],
      sense: "London has nothing to do with it. Its clock is just a handy way to give the whole Earth one time.",
    },
    // Air starts from the ground at 30 °C. It cools by 10 degrees in the first kilometer, then by 6 in each of the next 5.
    "1dh62ym": {
      idea: "rising-air", level: 2,
      typed: [
        { value: -15, why: "You let it cool by 10 degrees all the way. Once a cloud forms, it loses only 6 per kilometer.", mistake: "one-rate", work: ["30 − 10 × 6 = −30 °C", "−30 − (−15) = −15"] },
        { value: -10, why: "That's the temperature of the risen air. The question asks how much warmer it is than the air around it.", mistake: "stopped-early", work: ["30 − 10 − 30 = −10 °C"] },
        { value: 25, why: "A minus sign got lost. The two are at −10 and −15 °C, both below zero, so they're only 5 degrees apart.", mistake: "lost-direction", work: ["10 + 15 = 25"] },
        { value: 9, why: "You used 6 degrees for all 6 kilometers. In the first one there's no cloud yet, so there it loses 10.", mistake: "one-rate", work: ["30 − 6 × 6 = −6 °C", "−6 − (−15) = 9"] },
      ],
      solution: ["In the first kilometer it loses 10 degrees: 30 − 10 = 20 °C.", "In the cloud it loses another 5 × 6 = 30 degrees: 20 − 30 = −10 °C.", "The still air at that height is at −15 °C.", "On a thermometer, −10 is 5 degrees above −15. So the risen air is 5 degrees warmer."],
      sense: "Warmer than its surroundings means lighter, so it keeps rising by itself. That's a storm in the making.",
    },
    // Opposite charges attract. What supplies the energy to pull them apart in the cloud?
    zk8x16: {
      idea: "charge-apart", level: 1, options: [{ mistake: "field-sorts", work: ["A field pushes plus one way and minus the other", "So it sorts them"] }, { mistake: "handy-cause" }, null],
      solution: ["Plus is on top and minus is below. Between them the field points down, so it pushes plus down and minus up, back together.", "So something has to work against this pull. Heavy hail falls with minus, and rising air carries light crystals up with plus.", "The air rises because vapor condenses in it and gives back heat. That heat originally came from the Sun."],
      sense: "Cosmic rays make the ions that let the charge leak away, but their energy is far too small to run a storm.",
    },
    // Which way does the bright return stroke of an ordinary flash travel?
    ia0itg: {
      idea: "high-points", level: 1, options: [{ mistake: "glow-is-charge", work: ["The charge comes from the cloud", "So the light does too"] }, null, { mistake: "glow-is-charge" }],
      solution: ["First a faint leader comes down in steps and fills a channel with minus charge.", "Near the ground a spark rises to meet it, and now the channel is open at the bottom.", "The charge at the bottom rushes out first, then the charge above it, and so on. Wherever it starts to rush, the air lights up.", "So the bright front climbs from the ground to the cloud, while the charge itself flows down."],
      sense: "It's like a green light, where every car drives forward but the place where cars start moving travels backward along the line.",
    },
    // A flash moves 20 coulombs through an average of 90 million volts. How many kilowatt-hours is that?
    "1j5pz6w": {
      idea: "flash-numbers", level: 2,
      typed: [
        { value: 1800, why: "That's the energy in millions of joules. A kilowatt-hour is 3.6 of those.", mistake: "stopped-early", work: ["20 × 90 = 1,800"] },
        { value: 25, why: "You left out the 20 coulombs. Volts alone tell you only what one coulomb brings.", mistake: "volts-are-enough", work: ["90 / 3.6 = 25"] },
        { value: 6480, why: "You multiplied by 3.6. A kilowatt-hour is bigger than a million joules, so there are fewer of them.", mistake: "upside-down", work: ["1,800 × 3.6 = 6,480"] },
        { value: 0.5, why: "A power of ten got lost. A kilowatt-hour is 3.6 million joules, and here you have 1,800 million.", mistake: "prefix-slip", work: ["1,800 / 3,600 = 0.5"] },
      ],
      solution: ["A volt is a joule per coulomb. So 20 coulombs through 90 million volts is 20 × 90 = 1,800 million joules.", "One kilowatt-hour is 3.6 million joules.", "1,800 / 3.6 = 500 kilowatt-hours."],
      sense: "A home uses that much in a few weeks. We can't harvest it, though, because most of it goes into heating the air along the channel.",
    },
    // You see a flash, and hear the thunder 9 seconds later.
    dd6anj: {
      idea: "flash-numbers", level: 1,
      typed: [
        { value: 3060, why: "That's the distance in meters. The question asks for kilometers.", mistake: "stopped-early", work: ["340 × 9 = 3,060"] },
        { value: 9, why: "You counted a kilometer for each second. Sound needs about three seconds to go that far.", mistake: "one-rate", work: ["9 seconds, 9 km"] },
        { value: 1.53, why: "You halved it, as you would for an echo. But this sound goes only one way.", mistake: "upside-down", work: ["340 × 9 / 2 = 1,530 m"] },
        { value: 37.8, why: "You divided. But in 9 seconds the sound goes farther than in one.", mistake: "upside-down", work: ["340 / 9 = 37.8"] },
      ],
      solution: ["Flash and thunder start at the same moment, and the light gets here at once.", "The sound goes 340 meters each second, so in 9 seconds it goes 340 × 9 = 3,060 meters.", "That's 3.06 kilometers."],
      sense: "Three seconds for each kilometer gives 9 / 3 = 3, so it fits. The next flash could strike right where you are, so go inside.",
    },
    // A thunderstorm catches you in an open park with one tall tree and a parked car.
    m753yz: {
      idea: "high-points", level: 1, options: [null, { mistake: "only-where-it-strikes", work: ["Lightning strikes the highest point", "That's the tree, not me"] }, { mistake: "only-where-it-strikes", work: ["Lightning strikes the highest point", "So I make myself as low as I can"] }],
      solution: ["Follow the current, not just up to the strike but all the way into the ground.", "The tree is a poor conductor. The current can jump from the trunk to you, or come through the ground, where the voltage changes with every step away from the tree.", "If you lie flat, your body stretches across the ground between two places with different voltages.", "In the car, the metal leads the current around you to the ground. So the car is the place to be."],
      sense: "It's the metal body that protects you, not the tires. Keep the windows shut and your hands off the frame.",
    },
  },
};
