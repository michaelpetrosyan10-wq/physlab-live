/** Electricity in the sky: the field of fine weather, the current that leaks down, the storms that pump it back, and lightning. */
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, many, num, PEOPLE, round } from "../write";

/** ε₀, the charge of an ion and the area of the Earth, as the lesson writes them. */
const E0 = 8.85e-12, ION = 1.6e-19, EARTH = 5.1e14;

const mistakes: Mistake[] = [
  {
    id: "volts-are-enough", habit: "names", name: "Many volts, so much power",
    thinking: "A wall socket has less than 250 volts, and it runs lamps and can kill. So hundreds or thousands of volts sound like plenty of anything you might want.",
    why: [
      "Pull off a sweater on a dry day. The spark you hear had some 10,000 volts, and it only tickled. A car battery has 12 volts, and it turns a heavy engine. The difference is how much charge comes, and for how long.",
      "Volts say how much work each coulomb can do. If hardly any coulombs come, hardly any work is done. Through a square meter of fine-weather air it takes thousands of years for one coulomb to come down.",
    ],
    fix: "Always ask two questions: how many volts, and how many coulombs each second? Only the product of the two is power.",
    always: "Volts times amperes. One of them alone says nothing about power.",
  },
  {
    id: "post-voltage", habit: "picture", name: "Gave the post the voltage of the air",
    thinking: "The air up there is at hundreds or thousands of volts. The top of the post is up there too, so it seems to be at the same voltage.",
    why: [
      "In a metal post charges can run freely. If its top were at 500 volts and its foot at zero, charge would run along it at once, and it would not stop until both were equal. The Earth is so large that it hardly notices, so the post takes the zero of the ground.",
      "You can check it on yourself. When you stand up, your head moves into air that would be at some 170 volts. You feel nothing, because you carry the zero of the ground up with you.",
    ],
    fix: "Ask what is joined to the ground by something that conducts. All of that is at zero, however high it reaches. The air has to arrange itself around it.",
    always: "What conducts and stands on the ground is at zero, up to its tip.",
  },
  {
    id: "bad-air-weak-field", habit: "cause", name: "Bad air, weak field",
    thinking: "Fewer good carriers bring less current, and less of one thing seems to go with less of the other. For the very first moment it is even true: the current does drop.",
    why: [
      "Think of a road where three lanes become one. More cars arrive than can get through, so they pile up. The jam grows until as many leave as arrive. In the air plus ions pile up in the same way, and their pile pushes the ones below harder.",
      "Or think of a chain of people who pass buckets. If one of them is slow, that is where the buckets collect. The same current has to get through everywhere, so the worst stretch needs the strongest push.",
    ],
    fix: "Start from what is the same everywhere, the current. Then ask what push it needs in each layer. Half as good a conductor needs twice the field.",
    always: "Same current in every layer: the worst conductor gets the strongest field.",
  },
  {
    id: "far-is-weak", habit: "limits", name: "Farther away, so weaker",
    thinking: "Most things get weaker with distance: a lamp, a voice, the field around a small charged ball. So it seems natural here as well.",
    why: [
      "The charge on the ground is no small ball. It lies under you like a floor that reaches to the horizon. Go up 10 kilometers on an Earth of 6,400 kilometers radius, and by distance alone the field would lose about 0.3 percent.",
      "What is measured is quite different: at 10 kilometers only about a thirtieth is left. So something else must take the field away. It is the plus charge in the lower air, on which most of the field lines begin.",
    ],
    fix: "Ask how large the charge is, seen from where you are. If it is as wide as a floor, distance does not matter. Then look for charge in between.",
    always: "A wide floor of charge does not fade with height.",
  },
  {
    id: "handy-cause", habit: "cause", name: "Took what lay nearby for the cause",
    thinking: "It is really there, it has something to do with the sky, and it sounds reasonable. So it offered itself as the reason.",
    why: [
      "Two tests sort out most of these. First the size: gravity at 10 kilometers is 0.3 percent weaker, but the field is about thirty times weaker. So gravity cannot be the reason. Cosmic rays make a few ions, but bring far less energy than a storm uses.",
      "Then the timing: if the Sun over your head made the daily peak, it would come at the same hour of your day in Japan and in Brazil. Ships found that it comes at the same moment everywhere, whatever the Sun is doing there.",
    ],
    fix: "Before you believe a reason, ask: is it large enough? Does it come at the right time and place?",
    always: "Check the size and the timing of a cause before you believe it.",
  },
  {
    id: "field-sorts", habit: "cause", name: "Let the field pull the charges apart",
    thinking: "An electric field pushes plus one way and minus the other. So it looks as if the field in the cloud were the thing that sorts the charges.",
    why: [
      "Look which way it pushes. With plus on top and minus below, the field pushes plus down and minus up. That brings them back together. It undoes the work and never does it.",
      "Compare it with a ball on a hill. Gravity is all around it, but gravity did not carry it up. Somebody had to, and somebody has to go on carrying charge against the pull. Here it is falling ice and rising air.",
    ],
    fix: "Ask which way the field itself would move the charges. To pull opposite charges apart, something else must work against it.",
    always: "The field brings opposite charges together. Something else must part them.",
  },
  {
    id: "glow-is-charge", habit: "picture", name: "Took the glow for the thing that moves",
    thinking: "A flash is far too quick for the eye, and you know that charge comes down from the cloud. So it seems that the light must run the same way, or both ways at once.",
    why: [
      "Watch a line of cars when the light turns green. The first one drives off, then the second, then the third. Every car goes forward, but the place where cars begin to move runs backward along the line.",
      "In the channel the charge near the ground runs out first, then that above it. Every bit of it moves down. But the place where it begins to rush, and where the air lights up, climbs. Slow pictures from fast cameras show just that.",
    ],
    fix: "Ask two separate questions: which way do the charges go, and which way does the start of the motion travel?",
    always: "What moves and where the moving begins are two different things.",
  },
  {
    id: "only-where-it-strikes", habit: "everyday", name: "Thought only of where it strikes",
    thinking: "You know that lightning goes for high points, so you looked for something taller than you, or made yourself low. That is a good thought, but it stops at the moment of the strike.",
    why: [
      "The current does not end where it strikes. It has to get into the ground and spread out there. Close to the place the voltage in the ground falls by thousands of volts with every step, and cattle that stand near a struck tree are often killed by the current through their legs.",
      "Wood is also a bad wire. A person beside the trunk is a better one, so the current can jump over. Metal all around you is different: it takes the current on its outside and leads it past you.",
    ],
    fix: "Follow the current all the way: where does it strike, which way does it take to the ground, and are you part of that way?",
    always: "Ask where the current goes after the strike, and stay out of its way.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Answered a step on the way",
    thinking: "What you found is true, and it belongs to this problem. But it is not quite what was asked. After some work it is easy to take it for the answer.",
    why: [
      "Say you found that the risen air has −10 °C. If the question is how much warmer it is than its surroundings, you still need to know that these have −15.",
      "Units help as well. 250 is a number of seconds, and the question may want minutes. Coulombs are not amperes, and joules are not kilowatt-hours.",
    ],
    fix: "Say in words what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "prefix-slip", habit: "units", name: "Lost a power of ten",
    thinking: "The sky mixes very small and very large numbers, from billionths of an ampere to millions of volts, and squares with centimeters and kilometers. One of these steps got lost.",
    why: [
      "A square kilometer is 1,000 meters long and 1,000 wide, so it holds a million square meters and not a thousand. A cubic meter holds a million cubic centimeters.",
      "Without a check such a slip goes unnoticed, because the digits are right. So compare. The current through a square meter of air is far too small for any lamp. A flash has about as much energy as a home uses in some weeks. If your answer is wildly different, look for the power of ten.",
    ],
    fix: "Turn everything into meters, seconds, coulombs and volts before you begin, and turn the result back at the end.",
    always: "Write out each prefix as a power of ten before you calculate.",
  },
  {
    id: "steady-drain", habit: "change", name: "Let it run out at a steady rate",
    thinking: "You took the rate of the beginning and kept it to the end. That is how it is with most things that run out: so many liters a minute, so many minutes.",
    why: [
      "Think of a bucket with a hole near the bottom. When it is full, the water shoots out. When it is half empty, the push is weaker, and less comes out each second. The last part takes longest.",
      "The charge on the ground makes the field, and the field drives the current that eats the charge. With half the charge left the current is half as strong. So in equal times not equal amounts are lost, but equal shares.",
    ],
    fix: "Ask whether the thing that runs out also drives the flow. If it does, count in shares: the same factor for each equal stretch of time.",
    always: "If what is left drives the loss, equal times take equal shares.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One thing stood out, and you worked with that. The second one is easy to miss: the minus ions beside the plus ions, the other layer of air, the thickness beside the field.",
    why: [
      "In a street with two lanes you count the cars in both. Plus ions going down and minus ions going up both add to the current, because minus going up leaves the ground more plus, just as plus coming down does.",
      "The same with layers. The voltage between the ground and the high air is the sum over all layers, each with its own field and its own thickness. Leave one out, and the sum is short.",
    ],
    fix: "Make a list before you calculate: which kinds of carriers, which layers, which charges? Tick off each one.",
    always: "List all the parts first, then add them up.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Lost which way it points",
    thinking: "The size is right, but a sign or a direction got turned around. It happens easily here, because there are two kinds of charge, up and down, and warm and cold all at once.",
    why: [
      "Hold on to one picture. In fine weather the ground is minus and the high air is plus. The field goes from plus to minus, so it points down. Under a storm the minus side of the cloud hangs over the ground, and everything is turned around.",
      "Temperatures below zero are as tricky. Air at −10 °C is warmer than air at −15 °C, though 15 is the larger number.",
    ],
    fix: "Draw a small sketch with the plus and the minus charges, and an arrow from plus to minus. For temperatures draw a thermometer.",
    always: "Arrow from plus to minus, and a sign in front of every number.",
  },
  {
    id: "one-rate", habit: "limits", name: "Used a rule where another one holds",
    thinking: "You had a rule or a number that is good in one place or for a part of the way, and you used it where another one holds. One rule is simpler than two, and it often feels as if it were good everywhere.",
    why: [
      "Rising air loses 10 degrees in each kilometer as long as it is clear. From the height where cloud forms it loses only 6, because the vapor that condenses gives back heat. If you use 10 for all of 6 kilometers, you end 20 degrees too cold.",
      "The field is no better. It is 150 volts per meter at the ground and 42 one kilometer up. With 150 all the way you would get 150,000 volts there. Measured are about 69,000.",
    ],
    fix: "Ask of each rule where it holds. Mark on a sketch where it changes, work out each stretch with its own rate, and add.",
    always: "Look for the place where the rate changes, and count each stretch apart.",
  },
  {
    id: "local-clock", habit: "viewpoint", name: "Went by the clock on the wall",
    thinking: "In your own day everything is timed by your own clock: the Sun, the warmth, the storms of the afternoon. So the electric field should be too.",
    why: [
      "A football final that starts at 19:00 in London is on television at 16:00 in Brazil and at 4 in the morning in Japan. It is one event, seen everywhere at the same moment. The peak of the field is like that.",
      "If something came at 19:00 on every local clock, it would travel around the Earth with the Sun in 24 hours. The peak of the field does not travel. So it cannot belong to the hour of the place.",
    ],
    fix: "Turn every time into London time first. Then ask what is going on there and elsewhere at that one moment.",
    always: "One moment has many local times. Turn them all into London time first.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers, and they went together another way than they should: divided instead of multiplied, turned over, or with a square too many or too few. With amperes, coulombs and seconds that happens easily.",
    why: [
      "A quick test shows it. Twice the current must empty the ground in half the time. If in your way of doing it more current takes longer, it is turned over.",
      "The units say it too. An ampere is a coulomb in each second. So coulombs divided by amperes are seconds, and amperes times seconds are coulombs.",
    ],
    fix: "Say in words what should happen if one number gets larger. Then look whether your formula does that.",
    always: "Double one number in your mind. Does the answer move the right way?",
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
    spot: "The question gives a field in volts per meter and a height, or asks for the voltage of a post, a mast or a head, or for the charge on the ground.",
    teach: [
      "Lay a stack of soft foam mats on the floor, one on top of the other. Each mat is one meter of air, and each brings you 100 volts higher. So 7 mats up you are at 700 volts. That is all there is to the voltage of open air: field times height.",
      "Now push your fist up into the stack from below. The mats cannot go through your fist. They bend over it, and just above your knuckles they are squeezed thin. That is what a mast, a tree or a person does. All that conducts and stands on the ground is at zero volts, up to its tip. Above the tip many volts are packed into a short way, so the field is strong there.",
      "And how much charge does it take? The field lines end on minus charge in the ground, ε₀ E on each square meter. For 100 volts per meter that is less than a billionth of a coulomb. The volts are many, but there is almost nothing behind them. That is why no lamp will burn on them.",
    ],
    see: {
      demo: { plot: "skyfield" },
      guess: "At the ground the field is 150 volts per meter here. If it stayed like that, the air 1 km up would be at 150,000 volts. Set the height to 1 km. Will you read more or less than that?",
      saw: "Less than half: 69 thousand volts. The field has fallen to 42 volts per meter at that height, so the upper meters add much less than the lower ones. Field times height works for a few dozen meters. Farther up you have to add layer by layer.",
    },
    plan: [
      "Does the thing conduct, and is it joined to the ground? Then it is at zero volts, however high it is.",
      "For open air multiply field by height. If the field changes on the way, take each layer by itself and add.",
      "For the charge on the ground take ε₀ times the field for each square meter, then times the area.",
      "If it is about power, ask how much charge can come in each second.",
    ],
    say: {
      ask: "The air at the height of your head is at more than 150 volts, and your feet are at zero. Why does it not give you a shock?",
      points: ["You conduct, and you stand on the ground", "So your head is at zero volts as well", "The surfaces of equal voltage bend over you", "And the air could hardly give any current anyway"],
      model: "The 150 volts belong to open air with nobody in it. When I stand there, I conduct well enough to be at the voltage of the ground from my feet to my head. The air has to arrange itself around me, and the lines of equal voltage bend over my head. So there is no voltage between my head and my feet. And even if there were, the air lets so little charge through that I would not feel it.",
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
            question: `${sky} ${num(E)} volts per meter. ${capital(an(thing))}, joined to the ground, reaches up to ${h} m. What voltage does its top have, counted from the ground?`,
            right: { text: "0 volts", value: 0, why: "Metal lets charge run until every part of it has the same voltage. It is joined to the ground, so that is zero." },
            wrong: [
              { text: `${num(V)} volts`, value: V, why: "That is the voltage of the air at this height when nothing stands there. The metal carries the zero of the ground up with it.", mistake: "post-voltage", work: [`${num(E)} × ${h} = ${num(V)} V`] },
              { text: `${num(V / 2)} volts`, value: V / 2, why: "You let the voltage climb inside the metal, only less than outside. In a conductor at rest it does not climb at all.", mistake: "post-voltage", work: [`The middle between 0 and ${num(V)}`] },
              { text: `${num(-V)} volts`, value: -V, why: "The top does get minus charge, that is true. But this charge is there to keep the metal at zero, not to bring it below.", mistake: "lost-direction", work: ["Minus charge on top, so minus volts"] },
            ].slice(0, r.pick([2, 3])),
            solution: ["If the top had another voltage than the foot, charge would run through the metal.", "It would run until the difference is gone. That takes less than a millionth of a second.", "The foot is joined to the ground, and the ground is at zero. So the top is at zero as well."],
            sense: `The open air at the same height, far enough to the side, may well be at ${num(V)} volts. The surfaces of equal voltage bend up and over the top.`,
            proof: () => { let top = V, foot = 0; for (let i = 0; i < 200; i++) { const flow = (top - foot) / 2; top -= flow; foot += flow * 1e-12; } return Math.abs(top) < 1e-6 ? 0 : top; },
          };
        }
        if (kind === 1) return {
          question: `${sky} ${num(E)} volts per meter. At what height are there ${num(V)} volts between the open air and the ground?`,
          right: { value: h, why: `Each meter brings ${num(E)} volts, so it takes ${num(V)} / ${num(E)} = ${h} meters.` },
          wrong: [
            { value: V * E, why: "You multiplied. But a stronger field reaches the same voltage in fewer meters.", mistake: "upside-down", work: [`${num(V)} × ${num(E)} = ${num(V * E)}`] },
            { value: 1 / h, why: "You divided the wrong way around. Volts divided by volts per meter gives meters.", mistake: "upside-down", work: [`${num(E)} / ${num(V)} = ${num(1 / h)}`] },
          ],
          typed: { unit: "m", hint: "How many volts does one meter bring? How many such meters do you need?" },
          solution: [`The voltage goes up by ${num(E)} volts for each meter.`, `To reach ${num(V)} volts you need ${num(V)} / ${num(E)} = ${h} meters.`],
          sense: `Put it back in: ${h} × ${num(E)} = ${num(V)}.`,
          proof: () => solve((x) => area(() => E, 0, x, 50) - V, 0.1, 500),
        };
        return {
          question: `${sky} ${num(E)} volts per meter. How many volts are there between the ground and the open air ${h} m above it?`,
          right: { value: V, why: `Each meter brings ${num(E)} volts: ${num(E)} × ${h} = ${num(V)} V.` },
          wrong: [
            { value: E / h, why: "You divided. But the higher you go, the higher the voltage must be.", mistake: "upside-down", work: [`${num(E)} / ${h} = ${num(E / h)} V`] },
            { value: E, why: `That is what one meter brings. There are ${h} of them.`, mistake: "one-part-only", work: [`${num(E)} volts for each meter`] },
          ],
          typed: { unit: "V", hint: "Volts per meter, times meters." },
          solution: [`The field is ${num(E)} volts for each meter of height, and near the ground it hardly changes.`, `${h} meters bring ${num(E)} × ${h} = ${num(V)} V.`],
          sense: storm ? "Under most storms the field points up, so here the air is on the minus side and the ground on the plus side. The number of volts is the same." : "It sounds like a lot, but the air can hardly deliver any charge at this voltage.",
          proof: () => area(() => E, 0, h, 200),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const A = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 1, 2]), E = r.pick([80, 100, 120, 150, 200, 1000, 2000, 5000]), q = E0 * E * A * 1e12, back = r.chance(0.6);
          return back ? {
            question: `A metal plate of ${num(A)} m² lies flat on the ground, joined to it through a meter. When a grounded lid is put over it, ${fine(q)} pC flow off through the meter. (pC is 10⁻¹² C.) How strong is the field outside? Take ε₀ = 8.85 × 10⁻¹².`,
            right: { value: E, why: `Each square meter had ${fine(q)} / ${num(A)} = ${fine(q / A)} pC. Divided by ε₀ that is ${num(E)} volts per meter.` },
            wrong: [
              { value: E * A, why: `You left out the size of the plate. The charge has to be counted for one square meter.`, mistake: "one-part-only", work: [`${fine(q)} × 10⁻¹² / (8.85 × 10⁻¹²) = ${num(E * A)}`] },
              { value: E * A * A, why: "You multiplied by the area. The same charge on a larger plate means a weaker field.", mistake: "upside-down", work: [`${fine(q)} × ${num(A)} = ${num(q * A)}`, `Divided by 8.85: ${num(E * A * A)}`] },
              { value: q / A, why: "That is the charge on each square meter, in pC. Divide it by ε₀ to get the field.", mistake: "stopped-early", work: [`${fine(q)} / ${num(A)} = ${num(q / A)}`] },
            ],
            typed: { unit: "V/m", hint: "Charge on each square meter = ε₀ E. So first the charge for one square meter." },
            solution: ["Under the lid no field reaches the plate, so all the charge that the field had held there flows off.", `On each square meter there were ${fine(q)} / ${num(A)} = ${fine(q / A)} pC.`, `Just outside a conductor the charge on each square meter is ε₀ E. So E = ${fine(q / A)} × 10⁻¹² / (8.85 × 10⁻¹²) = ${num(E)} volts per meter.`],
            sense: E > 500 ? "That is far more than on a clear day. A storm must be near." : "In fair weather one expects around 100 volts per meter.",
            proof: () => solve((e) => area(() => E0 * e, 0, A, 100) * 1e12 - q, 0, 1e5),
          } : {
            question: `The field over open ground is ${num(E)} volts per meter. A metal plate of ${num(A)} m² lies flat on the ground, joined to it by a wire. How much charge sits on it? Give the size in pC, 10⁻¹² C, and take ε₀ = 8.85 × 10⁻¹².`,
            right: { value: q, why: `ε₀ E = 8.85 × ${num(E)} = ${num(8.85 * E)} pC on each square meter, times ${num(A)} m² is ${fine(q)} pC. ${E < 500 ? "It is minus charge, for on a fine day the field points down." : "So strong a field means a storm. There it mostly points up, and then this is plus charge."}` },
            wrong: [
              { value: 8.85 * E, why: `That is the charge on one whole square meter. The plate has ${num(A)}.`, mistake: "one-part-only", work: [`8.85 × ${num(E)} = ${num(8.85 * E)}`] },
              { value: (8.85 * E) / A, why: "You divided by the area. A larger plate holds more charge, not less.", mistake: "upside-down", work: [`${num(8.85 * E)} / ${num(A)} = ${num((8.85 * E) / A)}`] },
            ],
            typed: { unit: "pC", hint: "How much charge is on each square meter of the ground? The plate is a part of the ground." },
            solution: ["The plate is joined to the ground, so it is a piece of the ground.", `On each square meter sits ε₀ E = 8.85 × 10⁻¹² × ${num(E)} = ${num(8.85 * E)} × 10⁻¹² C.`, `The plate has ${num(A)} m²: ${num(8.85 * E)} × ${num(A)} = ${fine(q)} pC.`],
            sense: "A comb that has been through dry hair easily carries more than 10,000 pC. That is why such a meter has to be very sensitive.",
            proof: () => { let sum = 0; for (let i = 0; i < 400; i++) sum += (E0 * E * A) / 400; return sum * 1e12; },
          };
        }
        if (kind === 1) {
          const [place, km2] = r.pick([["a small island of", 2], ["a lake of", 5], ["a city of", 60], ["an island of", 40], ["a desert of", 500], ["a forest of", 25], ["a wide bay of", 100]] as const), E = r.pick([90, 100, 110, 120, 130]), Q = E0 * E * km2 * 1e6 * 1000;
          return {
            question: `On a clear day the field over ${place} ${km2} square kilometers is ${E} volts per meter. How much minus charge sits on its surface? Give the size in mC, thousandths of a coulomb, and take ε₀ = 8.85 × 10⁻¹².`,
            right: { value: Q, why: `ε₀ E = ${fine(E0 * E)} C on each square meter, and there are ${num(km2 * 1e6)} of them: ${num(Q)} mC.` },
            wrong: [
              { value: Q / 1000, why: "A square kilometer has a million square meters, not a thousand: 1,000 along and 1,000 across.", mistake: "prefix-slip", work: [`${fine(E0 * E)} × ${num(km2 * 1000)} = ${num(Q / 1e6)} C`] },
              { value: Q / E, why: "The field was left out. The charge on each square meter is ε₀ times the field.", mistake: "one-part-only", work: [`8.85 × 10⁻¹² × ${num(km2 * 1e6)} = ${num(E0 * km2 * 1e6)} C`] },
            ],
            typed: { unit: "mC", hint: "First the charge on one square meter, ε₀ E. Then count the square meters: 1 km² is 10⁶ m²." },
            solution: ["The field lines come down and end on minus charge in the ground, ε₀ E on each square meter.", `8.85 × 10⁻¹² × ${E} = ${fine(E0 * E)} C on each square meter.`, `${km2} square kilometers are ${num(km2 * 1e6)} square meters.`, `${fine(E0 * E)} × ${num(km2 * 1e6)} = ${fine(Q / 1000)} C, which is ${num(Q)} mC.`],
            sense: "The whole Earth has 510 million square kilometers and about 450,000 coulombs. That is just under 1 mC for each square kilometer.",
            proof: () => ((E0 * E * EARTH) / (EARTH / 1e6)) * km2 * 1000,
          };
        }
        const [E1, h1, E2, h2] = [r.pick([140, 160, 180, 200, 250, 300]), r.pick([100, 200, 300, 400]), r.pick([60, 70, 80, 90, 100]), r.pick([200, 300, 500, 600, 800])], V = E1 * h1 + E2 * h2, H = h1 + h2;
        return {
          question: `On a hazy day the field is ${E1} volts per meter in the lowest ${h1} m. In the clear air above that it is ${E2} volts per meter. What is the voltage of the air ${num(H)} m above the ground, in thousands of volts?`,
          right: { value: V / 1000, why: `The haze brings ${E1} × ${h1} = ${num(E1 * h1)} V, and the ${h2} m above it ${E2} × ${h2} = ${num(E2 * h2)} V.` },
          wrong: [
            { value: (E1 * H) / 1000, why: `You used the field at the ground all the way. Above ${h1} m it is weaker.`, mistake: "one-rate", work: [`${E1} × ${num(H)} = ${num(E1 * H)} V`] },
            { value: (((E1 + E2) / 2) * H) / 1000, why: "You took the middle of the two fields. That is right only if both layers are equally thick.", mistake: "one-rate", work: [`${num((E1 + E2) / 2)} × ${num(H)} = ${num(((E1 + E2) / 2) * H)} V`] },
            { value: (E2 * h2) / 1000, why: "The lower layer is missing. The voltage is counted from the ground, so its volts belong to the sum.", mistake: "one-part-only", work: [`${E2} × ${h2} = ${num(E2 * h2)} V`] },
            { value: (E1 * h1 + E2 * H) / 1000, why: `The second layer begins at ${h1} m. It is ${h2} m thick, not ${num(H)}.`, mistake: "one-rate", work: [`${num(E1 * h1)} + ${E2} × ${num(H)} = ${num(E1 * h1 + E2 * H)} V`] },
          ],
          typed: { unit: "thousand V", hint: `Take the two layers one by one. How thick is the upper one, up to ${num(H)} m?` },
          solution: [`The lowest ${h1} m bring ${E1} × ${h1} = ${num(E1 * h1)} V.`, `From there to ${num(H)} m it is ${h2} m more: ${E2} × ${h2} = ${num(E2 * h2)} V.`, `Together ${num(E1 * h1)} + ${num(E2 * h2)} = ${num(V)} V, or ${num(V / 1000)} thousand volts.`],
          sense: `It must lie between ${num((E2 * H) / 1000)} thousand volts, with the weak field all the way, and ${num((E1 * H) / 1000)} thousand with the strong one.`,
          proof: () => area((z) => (z < h1 ? E1 : E2), 0, H, H) / 1000,
        };
      }
      const E = r.pick([3000, 4000, 5000, 6000, 8000, 10000, 12000]), h = r.pick([5, 6, 8, 10, 12, 15, 20]), a = r.pick([1, 2, 3, 4, 5, 8, 10, 15, 20]), V = E * h, tip = V / (a / 100), M = 1e6;
      const ask = r.chance(0.5), least = (V / (3 * M)) * 100;
      if (tip < 0.2 * M || tip > 9 * M || h < a / 8) return null;
      if (ask) return {
        question: `Under a storm the field over open ground is ${num(E)} volts per meter. A thin grounded mast is ${h} m high and carries a round metal ball on its tip. Air breaks down at 3 million volts per meter. How large must the radius of the ball be at least, so that no sparks start from it? (Count the ball as a charged ball far from everything else.)`,
        right: { value: least, why: `The ball must hold enough charge to undo ${num(V)} volts. Then the field at its skin is ${num(V)} / a, and that stays below 3 million if a is at least ${num(least)} cm.` },
        wrong: [
          { value: (E / (3 * M)) * 100, why: "You used the field over open ground as if it were the voltage. What counts is the voltage of the air at the height of the ball.", mistake: "one-part-only", work: [`${num(E)} / 3,000,000 = ${num(E / (3 * M))} m`] },
          { value: least * 2, why: "That is how wide the ball must be from side to side. The question asks for the radius, which is half of it.", mistake: "stopped-early", work: [`2 × ${fine(least)} = ${num(2 * least)} cm`] },
          { value: least / 100, why: "That is the radius in meters. The question asks for centimeters.", mistake: "prefix-slip", work: [`${num(V)} / 3,000,000 = ${num(least / 100)} m`] },
        ],
        typed: { unit: "cm", hint: "How many volts would lie between the ground and the air at this height? The ball is at zero, so its charge must undo that. Around a ball the field at the skin is voltage over radius." },
        solution: [
          `Without the mast there would be ${num(E)} × ${h} = ${num(V)} volts between the ground and the air ${h} m up.`,
          `The ball is joined to the ground, so it is at zero. It must carry so much charge that this charge alone makes just as many volts at its skin, with the other sign.`,
          "Around a ball the voltage at the skin is q / (4π ε₀ a) and the field q / (4π ε₀ a²). So the field is the voltage divided by the radius.",
          `${num(V)} / a must not be more than 3,000,000, so a must be at least ${num(least / 100)} m, or ${num(least)} cm.`,
        ],
        sense: "The higher the mast, the larger the ball has to be. A sharp tip sparks almost always, and that is just what a lightning rod is for.",
        proof: () => solve((x) => { const q = (V * (x / 100)) / 9e9; return (9e9 * q) / (x / 100) ** 2 - 3 * M; }, 0.01, 1000),
      };
      return {
        question: `Under a storm the field over open ground is ${num(E)} volts per meter. A thin grounded mast is ${h} m high and has a round metal ball of ${a} cm radius on its tip. About how strong is the field right at the ball, in millions of volts per meter? (Count the ball as a charged ball far from everything else.)`,
        right: { value: tip / M, why: `The air there would differ by ${num(V)} volts from the ground, and the ball is at zero like the ground. The charge that does this makes a field of ${num(V)} / ${num(a / 100)} = ${num(tip)} volts per meter.` },
        wrong: [
          { value: E / M, why: "That is the field over open ground. Around the ball the surfaces of equal voltage are crowded together, so it is far stronger there.", mistake: "one-rate", work: [`${num(E)} volts per meter, as everywhere`] },
          { value: V / a / M, why: "The radius has to be in meters. You divided by centimeters.", mistake: "prefix-slip", work: [`${num(V)} / ${a} = ${num(V / a)}`] },
          { value: E / (a / 100) / M, why: `The height was left out. ${h} meters of air bring ${h} times as many volts as one meter.`, mistake: "one-part-only", work: [`${num(E)} / ${num(a / 100)} = ${num(E / (a / 100))}`] },
        ],
        typed: { unit: "million V/m", hint: "How many volts would the air have at this height? The ball holds just enough charge to undo them. For a ball the field at the skin is voltage over radius." },
        solution: [
          `Without the mast there would be ${num(E)} × ${h} = ${num(V)} volts between the ground and the air ${h} m up.`,
          `The ball is joined to the ground and must be at zero. So its own charge has to make just as many volts at its skin, with the other sign.`,
          "For a ball the field at the skin is the voltage that its charge makes, divided by the radius.",
          `${num(V)} / ${num(a / 100)} = ${num(tip)} volts per meter, or ${num(tip / M)} million.`,
        ],
        sense: tip > 3 * M ? "Air breaks down at 3 million volts per meter. So this ball would start sparks: that is how a rod offers itself to the leader." : `That is ${num(h / (a / 100))} times the field over open ground, but still below the 3 million at which air breaks down.`,
        proof: () => { const q = solve((x) => (9e9 * x) / (a / 100) - V, 0, 1); return (9e9 * q) / (a / 100) ** 2 / M; },
      };
    },
  },
  {
    id: "same-current", name: "One current through every layer",
    spot: "Air conducts well in one place and badly in another: high up and low down, clean and smoky. Or you are asked about the ions that carry the current and the mist of extra plus ions.",
    teach: [
      "Picture a line of people who pass buckets of water up a hill. Everybody must hand on as many buckets as arrive, or they pile up. A strong person does it with ease. A weak one has to push hard. So where the carriers are poor, the effort is largest, and the number of buckets is the same all along the line.",
      "The current that comes down through the air is that number of buckets. It is the same at every height. The effort is the field. High up there are many quick ions, so a weak field is enough. Near the ground, and above all in smoke, there are few, so the field must be strong. Half as good a conductor, twice the field.",
      "Nobody has to arrange this. If the lower air lets too little through, plus ions pile up above it. The pile pushes the ones below harder and holds back those above, until as many leave as arrive.",
      "That pile is always there. The field at the ground is stronger than higher up, and Gauss's law says how much plus charge must sit in between: ε₀ times the difference of the two fields, for each square meter.",
    ],
    see: {
      demo: { plot: "skyfield" },
      guess: "Read off the field at the ground, at height 0, and then at 10 km. The same current flows through both. How many times better must the air conduct up there?",
      saw: "150 volts per meter at the ground and 4.6 at 10 km. So the thin air up there needs only about a thirtieth of the push. It conducts about 33 times as well.",
    },
    plan: [
      "Write down what is the same in all layers: the current.",
      "Turn the conducting around to get the field: k times worse means k times the field.",
      "If the total voltage is given, add up field times thickness for all layers and set the sum equal to it.",
      "To count ions in a current: number in a cubic meter × charge × speed, for the plus ions and for the minus ions.",
      "To find extra charge between two heights: ε₀ times the field below minus the field above.",
    ],
    say: {
      ask: "Smoke makes the air conduct worse. Why does the field near the ground get stronger in smoke, and not weaker?",
      points: ["At first less current gets through the smoke", "The ions from above keep arriving", "They pile up on top of the smoke", "The pile makes the field in the smoke stronger until as much leaves as arrives"],
      model: "At the first moment the smoke does let less through. But from the clean air above, plus ions keep coming, as many as before. More arrive than leave, so they pile up on top of the smoke. This pile of plus charge pushes the ions in the smoke downward. The field there grows until the smoke passes on as much as arrives. Bad air needs a stronger push for the same current.",
    },
    step: "How the mist gathers",
    before: { lesson: "gauss-law", what: "how the lines that come out of a box count the charge inside it" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const k = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 20, 30]), top = r.pick([4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40]), low = top * k, where = k >= 8 ? r.pick(["10 km up", "8 km up"]) : k >= 4 ? r.pick(["4 km up", "5 km up", "3 km up"]) : r.pick(["1 km up", "600 m up", "just above the haze"]);
        if (low < 60 || low > 250) return null;
        const down = r.chance(0.5);
        return down ? {
          question: `Near the ground the field is ${low} volts per meter. The air ${where} conducts ${times(k)} as well. How strong is the field there, on a calm fine day?`,
          right: { value: top, why: `The same current flows through both. Where the air conducts ${times(k)} as well, 1/${k} of the push is enough: ${low} / ${k} = ${top}.` },
          wrong: [
            { value: low * k, why: "You gave the better conductor the stronger field. It needs less push for the same current, not more.", mistake: "bad-air-weak-field", work: [`${low} × ${k} = ${num(low * k)} V/m`] },
            { value: low, why: "You took the same field at every height. What is the same is the current. The field depends on how well the air conducts.", mistake: "one-rate", work: [`${low} V/m everywhere`] },
            { value: top / k, why: `You divided by ${k} twice. The field goes in step with what the current needs, not with the square.`, mistake: "upside-down", work: [`${low} / ${k}² = ${num(top / k)} V/m`] },
          ],
          typed: { unit: "V/m", hint: "What is the same at both heights? And which of the two needs the harder push for it?" },
          solution: ["On a calm fine day the same current comes down through every height.", "The current is how well the air conducts, times the field.", `${capital(times(k))} as good a conductor needs 1/${k} of the field: ${low} / ${k} = ${top} volts per meter.`],
          sense: "The field should be weaker higher up, and it is.",
          // Let charge pile up between the two layers until as much leaves as arrives.
          proof: () => { let f = low, n = 0; while (Math.abs(k * f - low) > 1e-6 && n++ < 1e5) f += (low - k * f) * 0.01; return f; },
        } : {
          question: `On a calm fine day the field is ${low} volts per meter near the ground and ${top} volts per meter ${where}. How many times as well does the air conduct up there?`,
          right: { value: k, why: `The same current needs ${low} volts per meter below and only ${top} above. So the upper air conducts ${low} / ${top} = ${times(k)} as well.` },
          wrong: [
            { value: 1 / k, why: "You turned it around. A weak field that drives the same current means a good conductor.", mistake: "bad-air-weak-field", work: [`${top} / ${low} = ${num(1 / k)}`] },
            { value: k * k, why: "You squared it. The current goes in step with the field, so a plain ratio is right.", mistake: "upside-down", work: [`${k}² = ${k * k}`] },
            { value: low - top, why: "You took the difference. The question asks how many times as well, so divide.", mistake: "upside-down", work: [`${low} − ${top} = ${low - top}`] },
          ],
          typed: { unit: "times", hint: "The current is the same at both heights. Which air needs less push for it?" },
          solution: ["The same current comes down through both heights.", "The current is how well the air conducts, times the field.", `If the field above is ${low} / ${top} = ${k} times weaker, the air there must conduct ${times(k)} as well.`],
          sense: "Up there more cosmic rays make ions, and in the thin air they fly farther between bumps. So it should conduct better.",
          proof: () => solve((c) => c * top - low, 0.01, 1000),
        };
      }
      if (level === 2) {
        const k = r.pick([2, 3, 4, 5, 10]);
        if (r.chance(0.55)) {
          const good = r.pick([10, 15, 20, 25, 30, 40, 50]), bad = good * k, d1 = r.pick([0.2, 0.5, 1, 1.5, 2]), d2 = r.pick([1, 2, 3, 4, 5]), V = bad * d1 + good * d2, askLow = r.chance(0.65), haze = r.pick(["smoke", "haze", "dusty air", "fog"]);
          if (bad > 400) return null;
          return {
            question: `A layer of ${haze}, ${num(d1)} km thick, lies on the ground. It conducts ${worse(k)} the clean layer of ${d2} km above it. The voltage over both layers together is ${num(V)} thousand volts. How strong is the field in the ${askLow ? haze : "clean air"}, once everything is steady?`,
            right: { value: askLow ? bad : good, why: `The ${haze} has ${times(k)} the field of the clean air. With E in the clean air, ${k} × ${num(d1)} E + ${d2} E = ${num(V)}, so E = ${good} volts per meter${askLow ? `, and in the ${haze} it is ${bad}` : ""}.` },
            wrong: [
              { value: (V * 1000) / ((d1 + d2) * 1000), why: "You shared the voltage out evenly. But the layer that conducts worse needs the stronger field.", mistake: "one-rate", work: [`${num(V)} / ${num(d1 + d2)} = ${num(V / (d1 + d2))} V/m`] },
              { value: askLow ? good : bad, why: `That is the field in the ${askLow ? "clean air" : haze}. The worse conductor has the stronger field.`, mistake: "bad-air-weak-field", work: [askLow ? `The ${haze} conducts worse, so ${good}` : `The clean air conducts better, so ${bad}`] },
              { value: askLow ? V / d1 : V / d2, why: "You put the whole voltage on this one layer. The other one takes its part too.", mistake: "one-part-only", work: [`${num(V)} / ${num(askLow ? d1 : d2)} = ${num(V / (askLow ? d1 : d2))} V/m`] },
            ],
            typed: { unit: "V/m", hint: `Call the field in the clean air E. What is it in the ${haze}? Then add up field times thickness for both. A thousand volts per km is 1 volt per meter.` },
            solution: [
              `The same current flows through both layers. The ${haze} conducts ${worse(k)} the clean air, so its field is ${times(k)} as strong.`,
              `Call the field in the clean air E. Then the ${haze} has ${k} E.`,
              `Field times thickness gives the voltage: ${k} E × ${num(d1)} + E × ${d2} = ${num(k * d1 + d2)} E = ${num(V)}, in thousands of volts and kilometers.`,
              `E = ${num(V)} / ${num(k * d1 + d2)} = ${good} volts per meter in the clean air${askLow ? `, and ${k} × ${good} = ${bad} in the ${haze}` : ""}.`,
            ],
            sense: `Check: ${bad} × ${num(d1)} + ${good} × ${d2} = ${num(V)}. It fits.`,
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
          question: `Two layers of air are equally thick. At 100 volts per meter the lower one lets ${c} ${c === 1 ? "unit" : "units"} of charge through each second, and the upper one ${k * c}. By now plus ions have piled up between them, and the field is ${high} volts per meter above the pile and ${low} below it. How many units does the pile gain in the next second?`,
          right: { value: net, why: `${num(k * c)} × ${num(high / 100)} = ${num(arrive)} arrive, and ${c} × ${num(low / 100)} = ${num(leave)} leave. The pile gains the difference, ${num(net)}.` },
          wrong: [
            { value: k * c - c, why: "That was so at the start, with 100 volts per meter on both sides. The pile has changed the fields since then.", mistake: "one-rate", work: [`${k * c} − ${c} = ${k * c - c}`] },
            { value: arrive, why: "That is what arrives from above. Some of it goes on downward at the same time.", mistake: "one-part-only", work: [`${num(k * c)} × ${num(high / 100)} = ${num(arrive)}`] },
            { value: arrive + leave, why: "You added what leaves. The pile loses that part.", mistake: "lost-direction", work: [`${num(arrive)} + ${num(leave)} = ${num(arrive + leave)}`] },
            { value: Math.abs((k * c * low) / 100 - (c * high) / 100), why: "You gave the strong field to the upper layer. The pile weakens the field above it and strengthens the one below.", mistake: "bad-air-weak-field", work: [`${num(k * c)} × ${num(low / 100)} − ${c} × ${num(high / 100)} = ${num((k * c * low) / 100 - (c * high) / 100)}`] },
          ],
          typed: { unit: "units", hint: "The current goes in step with the field. How much arrives through the upper layer now? How much leaves through the lower one?" },
          solution: [
            `Above, the field is ${num(high / 100)} of the 100 volts per meter: ${num(k * c)} × ${num(high / 100)} = ${num(arrive)} units arrive each second.`,
            `Below it is ${num(low / 100)} of it: ${c} × ${num(low / 100)} = ${num(leave)} units leave.`,
            `The pile gains ${num(arrive)} − ${num(leave)} = ${many(net, "unit")}.`,
          ],
          sense: `It keeps growing, but more slowly than the ${k * c - c} at the start. It stops when the field below is ${times(k)} the one above.`,
          proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += ((high * k * c) / 100 - ((200 - high) * c) / 100) / 1000; return sum; },
        };
      }
      if (r.chance(0.5)) {
        const low = r.pick([90, 100, 110, 120, 130, 150, 180, 200, 250]), top = round(low * r.pick([0.3, 0.4, 0.5, 0.6, 0.7]), 2), d = r.pick([100, 200, 300, 400, 500, 800, 1000]), n = (E0 * (low - top)) / (ION * d) / 1e6, sheet = E0 * (low - top);
        if (n < 0.4) return null;
        return {
          question: `The field is ${low} volts per meter at the ground and ${top} volts per meter ${num(d)} m up. How many more plus ions than minus ions are there in each cubic centimeter of the air between? Each ion has a charge of 1.6 × 10⁻¹⁹ C, and ε₀ = 8.85 × 10⁻¹².`,
          right: { value: n, why: `A column of 1 m² and ${num(d)} m holds ε₀ × (${low} − ${top}) = ${fine(sheet)} C. That is ${fine(sheet / ION)} ions in ${num(d * 1e6)} cubic centimeters, so ${num(n)} in each.` },
          wrong: [
            { value: (E0 * low) / (ION * d) / 1e6, why: `You counted all the lines that end on the ground. But ${top} of the ${low} come from higher up. Only the rest begins in this layer.`, mistake: "one-part-only", work: [`8.85 × 10⁻¹² × ${low} = ${fine(E0 * low)} C`, `${fine((E0 * low) / ION)} / ${num(d * 1e6)} = ${num((E0 * low) / (ION * d) / 1e6)}`] },
            { value: (E0 * (low + top)) / (ION * d) / 1e6, why: "You added the two fields. At the top the lines go into the box, at the bottom they come out. Take the difference.", mistake: "lost-direction", work: [`${low} + ${top} = ${num(low + top)}`, `8.85 × 10⁻¹² × ${num(low + top)} / (1.6 × 10⁻¹⁹ × ${num(d * 1e6)}) = ${num((E0 * (low + top)) / (ION * d) / 1e6)}`] },
            { value: n * 1e6, why: "That is the number in a cubic meter. A cubic meter holds a million cubic centimeters.", mistake: "prefix-slip", work: [`${fine(sheet / ION)} / ${num(d)} = ${num(n * 1e6)}`] },
          ],
          typed: { unit: "ions per cm³", hint: "Think of a tall box, 1 m² wide. What comes out at the bottom less what goes in at the top is the charge inside over ε₀. Then count the ions, and the cubic centimeters." },
          solution: [
            `Take a box that stands on the ground, 1 m² wide and ${num(d)} m high. The field points down: ${top} go in at the top and ${low} come out at the bottom. That is ${low - top} more.`,
            `By Gauss's law the charge inside is 8.85 × 10⁻¹² × ${low - top} = ${fine(sheet)} C, and it is plus.`,
            `Divided by 1.6 × 10⁻¹⁹ that is ${fine(sheet / ION)} ions.`,
            `The box holds ${num(d)} cubic meters of a million cubic centimeters each: ${num(d * 1e6)}.`,
            `${fine(sheet / ION)} / ${num(d * 1e6)} = ${num(n)} extra plus ions in each cubic centimeter.`,
          ],
          sense: n > 30 ? "That is a lot for so thin a layer. Such a pile is found where there is smoke or haze near the ground." : `Beside the hundreds of ions of both kinds that are there anyway this is very little. And yet it makes ${num(100 * (1 - top / low), 2)} percent of the field at the ground.`,
          // Go up through the layer and let the ions of each thin slice take their part of the field away.
          proof: () => solve((x) => { let e = low; for (let i = 0; i < 200; i++) e -= (x * 1e6 * ION * (d / 200)) / E0; return e - top; }, 0, 1e4),
        };
      }
      const n = r.pick([200, 300, 400, 500, 600, 800, 1000]), v = r.pick([0.5, 1, 1.2, 1.5, 2, 2.5, 3]), j = (2 * n * 1e6 * (v / 100) * ION) * 1e12, pass = n * 1e6 * (v / 100);
      return {
        question: `In each cubic centimeter of air there are about ${num(n)} plus ions and as many minus ions, each with a charge of 1.6 × 10⁻¹⁹ C. In the field both kinds drift at ${num(v)} cm a second, the plus ions down and the minus ions up. What current flows through a square meter? Give it in pA, 10⁻¹² A.`,
        right: { value: j, why: `In a second ${fine(pass)} plus ions come down through the square meter, which is ${fine(pass * ION * 1e12)} pA. The minus ions that go up add as much again.` },
        wrong: [
          { value: j / 2, why: "That is the plus ions alone. Minus charge that goes up makes the ground more plus, just as plus charge does that comes down.", mistake: "one-part-only", work: [`${fine(pass)} × 1.6 × 10⁻¹⁹ = ${num(pass * ION)} A`] },
          { value: j * 100, why: "The speed is in centimeters a second. In meters it is a hundred times smaller.", mistake: "prefix-slip", work: [`${num(n * 1e6)} × ${num(v)} × 1.6 × 10⁻¹⁹ × 2 = ${num(j * 100 * 1e-12)} A`] },
          { value: (j * 1e6) / 1e12, why: "The ions are counted for a cubic centimeter. A cubic meter holds a million times as many.", mistake: "prefix-slip", work: [`${num(n)} × ${num(v / 100)} × 1.6 × 10⁻¹⁹ × 2 = ${num((j * 1e6) / 1e24)} A`] },
        ],
        typed: { unit: "pA", hint: "Which ions get through the square meter in one second? Those that are closer than they can drift in it. Do the minus ions add to the current or take away from it?" },
        solution: [
          `In a cubic meter there are ${num(n)} × 10⁶ = ${num(n * 1e6)} plus ions.`,
          `In one second they drift ${num(v / 100)} m. So those in a flat box of 1 m² and this height come through: ${num(n * 1e6)} × ${num(v / 100)} = ${fine(pass)}.`,
          `Their charge is ${fine(pass)} × 1.6 × 10⁻¹⁹ = ${fine(pass * ION)} C, in one second.`,
          "Minus ions going up move the total in the same direction as plus ions going down, so they add as much again.",
          `Together ${num(j * 1e-12)} C each second, which is ${num(j)} pA.`,
        ],
        sense: `Averaged over the whole Earth it is about 3 or 4 pA for each square meter. ${j < 1.8 ? "This air has few or slow ions, so less comes down here." : j > 6 ? "This air has many quick ions, so more comes down here." : "The size is right."}`,
        // Put the ions one by one at even heights and see which of them get to the square meter within the second.
        proof: () => { const box = 0.1, each = (n * 1e6 * box) / 10000; let through = 0; for (let i = 0; i < 10000; i++) if (((i + 0.5) / 10000) * box < v / 100) through += each; return 2 * through * ION * 1e12; },
      };
    },
  },
  {
    id: "leaking-battery", name: "A battery that leaks",
    spot: "Amperes, coulombs and time are in play: how much current comes down on an area, how long the charge would last, or how much is left after some minutes.",
    teach: [
      "Think of a bucket with a hole. Coulombs are the liters in it, and an ampere is a liter in each second that runs out. Ten liters at half a liter a second would last 20 seconds. The Earth holds 450,000 coulombs and loses 1,800 each second. That would last 250 seconds, not even five minutes.",
      "But a bucket does not run out evenly. As it empties, the push at the hole gets weaker, and it flows more slowly. The charge on the ground does the same, because this charge itself makes the field that drives the current. With half of it left the current is half as strong.",
      "So in equal times you do not lose equal amounts, but equal shares. After 250 seconds 37 percent are left. After another 250 seconds it is 37 percent of that, 14 percent, and so on. For any time t the share is e^(−t / 250). It never quite reaches zero, but after half an hour it is less than a thousandth.",
      "That is why there must be a pump. A leak that would empty the battery in minutes has been running as long as anyone has measured.",
    ],
    see: {
      demo: { plot: "carbondate" },
      guess: "Carbon-14 fades by the same rule as the charge of the Earth: equal times take equal shares. If it went on at the rate of the beginning, all of it would be gone after 8,200 years. How much is really left then? And after twice that time?",
      saw: "36.9 percent, more than a third. After 16,400 years it is 13.6 percent, which is 37 percent of 37 percent. The Earth's charge does the same with 250 seconds in the place of 8,200 years.",
    },
    plan: [
      "Coulombs are what there is, amperes are how much goes each second. Time at a steady current is coulombs divided by amperes.",
      "For one square meter divide the whole current by the area of the Earth, 5.1 × 10¹⁴ m².",
      "If the current weakens along with the charge, use shares: what is left is e^(−t / τ), where τ is the time that a steady current would need.",
      "Turn seconds into minutes only at the end.",
    ],
    say: {
      ask: "At 1,800 amperes the charge of the Earth would be gone in 250 seconds. Why is more than a third still there after that time, if nothing refills it?",
      points: ["The charge on the ground makes the field", "The field drives the current", "With less charge the current gets weaker", "So each second takes the same share, not the same amount"],
      model: "The 250 seconds would be right if the current stayed at 1,800 amperes. But the charge on the ground makes the field, and the field drives the current. As the charge gets less, the field gets weaker, and so does the current. When half is gone, only half as much leaks away each second. So it slows down all the time, and after 250 seconds 37 percent are still there.",
    },
    step: "Going deeper: slower and slower",
    before: { lesson: "statistical-mechanics", what: "how the air gets thinner with height, by the same share for each step up" },
    make: (r, level): Made | null => {
      const Q = r.pick([400000, 450000, 500000, 600000]), I = r.pick([1000, 1200, 1500, 1600, 1800, 2000]), tau = Q / I;
      if (level === 1) {
        const kind = r.int(0, 3);
        if (kind === 0) return {
          question: `Suppose the ground holds ${num(Q)} coulombs of minus charge, and a steady current of ${num(I)} amperes comes down all over the Earth. After how many minutes would the charge be used up?`,
          right: { value: tau / 60, why: `${num(Q)} / ${num(I)} = ${fine(tau)} seconds, and that is ${num(tau / 60)} minutes.` },
          wrong: [
            { value: tau, why: "That is the number of seconds. The question asks for minutes.", mistake: "stopped-early", work: [`${num(Q)} / ${num(I)} = ${fine(tau)} s`] },
            { value: tau * 60, why: "A minute has 60 seconds, so there are fewer minutes than seconds. Divide by 60.", mistake: "upside-down", work: [`${num(tau)} × 60 = ${num(tau * 60)}`] },
            { value: I / Q, why: "You divided the wrong way around. More charge must last longer.", mistake: "upside-down", work: [`${num(I)} / ${num(Q)} = ${num(I / Q)}`] },
          ],
          typed: { unit: "min", hint: "An ampere is a coulomb in each second. How many seconds do the coulombs last?" },
          solution: [`${num(I)} amperes are ${num(I)} coulombs in each second.`, `${num(Q)} coulombs last ${num(Q)} / ${num(I)} = ${fine(tau)} seconds.`, `In minutes: ${fine(tau)} / 60 = ${num(tau / 60)}.`],
          sense: "Only minutes, and yet the field is always there. So something must refill it all the time.",
          proof: () => { let left = Q, t = 0; while (left > 0) { left -= I / 10; t += 0.1; } return t / 60; },
        };
        if (kind === 1) {
          const nC = r.pick([20, 30, 40, 50, 60, 80, 100]), pA = r.pick([50, 100, 200, 250, 400, 500]), t = (nC * 1000) / pA, thing = r.pick(["metal ball on a glass stand", "tin can on a dry thread", "metal bowl on a block of wax", "piece of foil on a plastic rod"]);
          if (t < 120) return null;
          return {
            question: `A ${thing} carries ${nC} nC. Ions in the air carry it off, at first with a current of ${pA} pA. (nC is 10⁻⁹ C, pA is 10⁻¹² A.) How many seconds would the charge last if the current stayed like that?`,
            right: { value: t, why: `${nC} nC are ${num(nC * 1000)} pC. At ${pA} pC in each second they last ${num(t)} seconds.` },
            wrong: [
              { value: nC / pA, why: "Nano is a thousand times larger than pico. Turn both into the same unit first.", mistake: "prefix-slip", work: [`${nC} / ${pA} = ${num(nC / pA)}`] },
              { value: nC * pA, why: "You multiplied. A stronger current must empty it sooner.", mistake: "upside-down", work: [`${nC} × ${pA} = ${num(nC * pA)}`] },
              { value: t / 60, why: "That is the time in minutes. The question asks for seconds.", mistake: "stopped-early", work: [`${num(t)} / 60 = ${num(t / 60)}`] },
            ],
            typed: { unit: "s", hint: "How many pC are there? How many of them go in each second?" },
            solution: [`${pA} pA are ${pA} pC in each second.`, `${nC} nC are ${nC} × 1,000 = ${num(nC * 1000)} pC.`, `${num(nC * 1000)} / ${pA} = ${num(t)} seconds.`],
            sense: "Some minutes: that is how long charged things really keep their charge in the open air.",
            proof: () => { let left = nC * 1000, s = 0; while (left > 1e-9) { left -= pA / 20; s += 0.05; } return s; },
          };
        }
        const j = round((I / EARTH) * 1e12, 6), all = r.chance(0.5), other = r.pick([1.5, 2, 2.4, 2.5, 3, 3.2, 3.5, 4]);
        return all ? {
          question: `On average ${num(other)} pA come down through each square meter of the Earth's surface. (pA is 10⁻¹² A.) The surface has 5.1 × 10¹⁴ m². How many amperes is that in all?`,
          right: { value: other * 510, why: `${num(other)} × 10⁻¹² × 5.1 × 10¹⁴ = ${num(other * 510)} A.` },
          wrong: [
            { value: other * 510e12, why: "The pico got lost. It is a millionth of a millionth.", mistake: "prefix-slip", work: [`${num(other)} × 5.1 × 10¹⁴ = ${num(other * 5.1e14)}`] },
            { value: other * 5.1, why: "A power of ten got lost. 10⁻¹² times 10¹⁴ is 100.", mistake: "prefix-slip", work: [`${num(other)} × 5.1 = ${num(other * 5.1)}`] },
          ],
          typed: { unit: "A", hint: "Current through one square meter, times the number of square meters. Add the powers of ten." },
          solution: ["Every square meter gets its share, so multiply by their number.", `${num(other)} × 10⁻¹² × 5.1 × 10¹⁴ = ${num(other * 5.1)} × 10² A.`, `That is ${num(other * 510)} amperes.`],
          sense: "Estimates for the whole Earth run from about 1,000 to 2,000 amperes.",
          proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += other * 1e-12 * (EARTH / 1000); return sum; },
        } : {
          question: `Take the whole current of fine weather as ${num(I)} amperes. A farm has ${num(other)} square kilometers of land. How many microamperes (10⁻⁶ A) come down on it on a fine day? The Earth's surface has 510 million square kilometers.`,
          right: { value: (I * other) / 510, why: `Each square kilometer gets ${num(I)} / 510 million = ${num(I / 510)} millionths of an ampere, and there are ${num(other)} of them.` },
          wrong: [
            { value: I / 510 / other, why: "You divided by the size of the farm. A larger farm catches more current.", mistake: "upside-down", work: [`${fine(I / 510)} / ${num(other)} = ${num(I / 510 / other)}`] },
            { value: I / 510, why: `That is what one square kilometer gets. This farm has ${num(other)}.`, mistake: "one-part-only", work: [`${num(I)} / 510 = ${num(I / 510)}`] },
            { value: (j * other) / 1000, why: "A square kilometer has a million square meters, not a thousand.", mistake: "prefix-slip", work: [`${num(j)} pA × ${num(other * 1000)} = ${num((j * other) / 1000)} × 10⁻⁶ A`] },
          ],
          typed: { unit: "µA", hint: "How much does one square kilometer get, when all 510 million share the current?" },
          solution: [`All 510 million square kilometers share ${num(I)} amperes. Each gets ${num(I)} / (510 × 10⁶) = ${fine(I / 510)} × 10⁻⁶ A.`, `For ${num(other)} square kilometers: ${fine(I / 510)} × ${num(other)} = ${num((I * other) / 510)} millionths of an ampere.`],
          sense: "Even a small lamp needs about 10,000 of them. Nobody can live on this current.",
          proof: () => j * 1e-12 * other * 1e6 * 1e6,
        };
      }
      if (level === 2) {
        if (r.chance(0.6)) {
          const T = r.pick([200, 250, 300, 400, 500]), t = T * r.pick([0.5, 1, 1.5, 2, 3]), left = 100 * Math.exp(-t / T), min = t / 60, ball = r.chance(0.4);
          const story = ball ? `A charged metal ball stands in the open air. At the current of the beginning its charge would be gone in ${T} seconds. But the current gets weaker as the charge does.` : `If all storms stopped, the charge of the Earth would leak away. At the current of the beginning it would be gone in ${T} seconds, but the current weakens along with the charge.`;
          return {
            question: `${story} What percent of the charge is left after ${Number.isInteger(min) ? `${min} ${min === 1 ? "minute" : "minutes"}` : `${num(t)} seconds`}?`,
            right: { value: left, why: `The share that is left is e^(−t / ${T}). Here t / ${T} = ${num(t / T)}, and that gives ${num(left)} percent.` },
            wrong: [
              { value: Math.max(0, 100 * (1 - t / T)), why: "You let it run out at the rate of the beginning. But the current gets weaker as the charge gets less, so more is left.", mistake: "steady-drain", work: [t < T ? `1 − ${num(t / T)} = ${num(1 - t / T)}` : `After ${T} seconds nothing is left`] },
              { value: 100 - left, why: "That is what has gone. The question asks for what is left.", mistake: "stopped-early", work: [`100 − ${num(left)} = ${num(100 - left)}`] },
              ...(t > T ? [{ value: (100 * T) / (Math.E * t), why: `You shared the 37 percent out over the time. But each stretch of ${T} seconds takes its share of what is left then, so the shares are multiplied.`, mistake: "upside-down", work: [`36.8 / ${num(t / T)} = ${num((36.8 * T) / t)}`] }] : []),
            ],
            typed: { unit: "%", hint: `In equal times equal shares are lost. After ${T} seconds the share 1/e = 0.368 is left. How many times ${T} seconds have passed?` },
            solution: [
              "The charge makes the field, and the field drives the current. So the current is always in step with the charge that is left.",
              `In each second the same share goes, 1/${T}. What is left after a time t is e^(−t / ${T}).`,
              `${num(t)} / ${T} = ${num(t / T)}, and e^(−${num(t / T)}) = ${num(left / 100)}.`,
              `So ${num(left)} percent are left.`,
            ],
            sense: t >= T ? "At a steady current nothing at all would be left by now." : `At a steady current only ${num(100 * (1 - t / T))} percent would be left. It must be more, and it is.`,
            proof: () => 100 * drain(t, T),
          };
        }
        const kV = r.pick([200, 250, 300, 350, 400]), P = (I * kV) / 1000, kind = r.chance(0.5);
        return {
          question: `About ${num(I)} amperes come down through the air of the whole Earth, driven by ${kV},000 volts between the high air and the ground. ${kind ? "How many million watts is that?" : "How many million joules does that take in one minute?"}`,
          right: { value: kind ? P : P * 60, why: `Each coulomb gives ${kV},000 joules, and ${num(I)} come down each second: ${num(P)} million joules a second.${kind ? "" : ` In 60 seconds that is ${num(P * 60)} million.`}` },
          wrong: [
            { value: (kV * 1000) / I, why: "You divided. That would be the resistance of the air, in ohms. Volts times amperes gives watts.", mistake: "upside-down", work: [`${kV},000 / ${num(I)} = ${num((kV * 1000) / I)}`] },
            kind ? { value: P * 1000, why: "A power of ten got lost. A thousand times a thousand is a million.", mistake: "prefix-slip", work: [`${num(I)} × ${kV},000 = ${num(P * 1e6)}`, `Divided by 1,000: ${num(P * 1000)}`] } : { value: P, why: "That is one second, so it is the power in million watts. A minute has 60 of them.", mistake: "stopped-early", work: [`${num(I)} × ${kV},000 = ${num(P * 1e6)}`] },
          ],
          typed: { unit: kind ? "million W" : "million J", hint: "Volts are joules for each coulomb, and amperes are coulombs in each second. What do you get when you multiply?" },
          solution: ["A volt is a joule for each coulomb, and an ampere is a coulomb in each second.", `So multiply: ${num(I)} × ${kV},000 = ${num(P * 1e6)} joules in each second.`, kind ? `Joules each second are watts: ${num(P)} million watts.` : `In one minute that is 60 times as much: ${num(P * 60)} million joules.`],
          sense: "That is about what a power station gives. Spread over the whole Earth it is a millionth of a watt on each square meter.",
          proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += (I / 1000) * kV * 1000; return (kind ? sum : sum * 60) / 1e6; },
        };
      }
      if (r.chance(0.5)) {
        const T = r.pick([200, 240, 250, 300, 360, 400]), n = r.pick([2, 4, 5, 10, 20, 50, 100]), t = (T * Math.log(n)) / 60;
        return {
          question: `Suppose all thunderstorms on Earth stopped at once. At the current of the first moment the charge on the ground would last ${T} seconds, but the current weakens along with the charge. After how many minutes would the fair-weather field be down to ${n === 2 ? "half" : `1/${n}`} of its strength?`,
          right: { value: t, why: `The field goes in step with the charge, and that is e^(−t / ${T}). It is 1/${n} when t = ${T} × ln ${n} = ${num(T * Math.log(n))} seconds.` },
          wrong: [
            { value: (T * (1 - 1 / n)) / 60, why: "You let the current stay as strong as at the start. It weakens with the charge, so it takes longer.", mistake: "steady-drain", work: [`${T} × ${num(1 - 1 / n)} = ${num(T * (1 - 1 / n))} s`] },
            { value: (T * n) / 60, why: `After ${T} seconds the share 1/e is left. Each further ${T} seconds take the same share again, so ${times(n)} that long is far too much.`, mistake: "upside-down", work: [`${T} × ${n} = ${num(T * n)} s`] },
            { value: T * Math.log(n), why: "That is the time in seconds.", mistake: "stopped-early", work: [`${T} × ln ${n} = ${num(T * Math.log(n))} s`] },
          ],
          typed: { unit: "min", hint: `The share that is left is e^(−t / ${T}). For which t is it 1/${n}? The ln of ${n} is the power of e that gives ${n}.` },
          solution: [
            "The field at the ground is the charge on each square meter over ε₀. So field, charge and current fade together.",
            `The share that is left is e^(−t / ${T}), with t in seconds.`,
            `It is 1/${n} when t / ${T} = ln ${n} = ${fine(Math.log(n))}.`,
            `t = ${T} × ${fine(Math.log(n))} = ${fine(T * Math.log(n))} seconds, and that is ${num(t)} minutes.`,
          ],
          sense: "For any share it is a matter of minutes. The storms can never take a long break.",
          proof: () => { let left = 1, s = 0; const dt = T / 20000; while (left > 1 / n) { left -= (left * dt) / T; s += dt; } return s / 60; },
        };
      }
      if (r.chance(0.5)) {
        const p = r.pick([50, 60, 70, 80, 90]), m = r.pick([2, 3, 4, 5, 6, 10]), k = r.pick([2, 3, 4]), left = 100 * (p / 100) ** k, thing = r.pick(["metal ball on a glass stand", "tin can on a dry silk thread", "metal bowl on a block of wax"]);
        return {
          question: `A ${thing} is charged and left alone. After ${m} minutes ${p} percent of the charge is still there. The leak gets weaker as the charge does. What percent is left after ${m * k} minutes?`,
          right: { value: left, why: `In each ${m} minutes the charge falls to ${num(p / 100)} of what it was. ${k} such times: ${num(p / 100)}${k === 2 ? "²" : k === 3 ? "³" : "⁴"} = ${num(left / 100)}.` },
          wrong: [
            { value: 100 - k * (100 - p), why: `You took away the same ${100 - p} percent of the beginning each time. But with less charge the leak is weaker.`, mistake: "steady-drain", work: [`100 − ${k} × ${100 - p} = ${num(100 - k * (100 - p))}`] },
            { value: p / k, why: "You divided the share by the number of times. Each stretch of time takes the same share of what is left, so multiply shares.", mistake: "upside-down", work: [`${p} / ${k} = ${num(p / k)}`] },
            { value: 100 - left, why: "That is what has gone. The question asks for what is left.", mistake: "stopped-early", work: [`100 − ${num(left)} = ${num(100 - left)}`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "%", hint: `After ${m} minutes the share is ${num(p / 100)}. What does the same time do to what is left then?` },
          solution: [
            "The charge drives its own leak, so equal times take equal shares.",
            `Every ${m} minutes leave ${num(p / 100)} of what was there at the beginning of them.`,
            `${m * k} minutes are ${k} such stretches: ${Array(k).fill(num(p / 100)).join(" × ")} = ${num(left / 100)}.`,
            `So ${num(left)} percent are left.`,
          ],
          sense: "A better glass stand hardly helps, for the charge goes through the air and not through the stand.",
          proof: () => { const tau = solve((x) => drain(m, x, 4000) - p / 100, m / 10, m * 100); return 100 * drain(m * k, tau, 4000); },
        };
      }
      const c = r.pick([10, 15, 20, 25, 30]), share = r.pick([0.25, 0.5, 0.6, 0.75, 1]), f = (I * share) / c;
      return {
        question: `The fine-weather current takes ${num(I)} coulombs of minus charge from the ground each second. A flash to the ground brings down ${c} coulombs on average. ${share === 1 ? "If flashes alone did the work" : `If flashes did ${num(share * 100)} percent of the work and quiet leaking below storms the rest`}, how many flashes to the ground would the whole Earth need each minute?`,
        right: { value: f * 60, why: `${share === 1 ? "" : `${num(share * 100)} percent of ${num(I)} is ${num(I * share)}. `}${num(I * share)} / ${c} = ${num(f)} flashes in each second, and ${num(f * 60)} in each minute.` },
        wrong: [
          { value: f, why: "That is for one second. The question asks for a minute.", mistake: "stopped-early", work: [`${num(I * share)} / ${c} = ${num(f)}`] },
          ...(share < 1 ? [{ value: (I / c) * 60, why: "You let the flashes do all of it. A part of the work is done by the current that leaks from leaves and grass.", mistake: "one-part-only", work: [`${num(I)} / ${c} × 60 = ${num((I / c) * 60)}`] }] : []),
          { value: f / 60, why: "A minute is longer than a second, so there must be more flashes in it.", mistake: "upside-down", work: [`${num(f)} / 60 = ${num(f / 60)}`] },
          { value: I * share * c * 60, why: "You multiplied by the charge of a flash. The more a flash brings, the fewer are needed.", mistake: "upside-down", work: [`${num(I * share)} × ${c} = ${num(I * share * c)}`] },
        ],
        typed: { unit: "flashes", hint: "How many coulombs must come back in each second? How many flashes is that?" },
        solution: [
          share === 1 ? `In each second ${num(I)} coulombs have to be brought back.` : `In each second the flashes have to bring back ${num(I)} × ${num(share)} = ${num(I * share)} coulombs.`,
          `One flash brings ${c}, so ${num(I * share)} / ${c} = ${fine(f)} flashes are needed in each second.`,
          `In a minute that is 60 times as many: ${num(f * 60)}.`,
        ],
        sense: `Satellites count about 45 flashes a second on the whole Earth, and most of them stay in the clouds. ${f > 45 ? "So this cannot be right for the real Earth: the quiet leaking must do a large part." : "Only some of these reach the ground, so the quiet leaking below storms must matter a lot."}`,
        proof: () => { let need = I * share * 60, n = 0; while (need > c) { need -= c; n++; } return n + need / c; },
      };
    },
  },
  {
    id: "storms-pump", name: "The storms are the pump", concept: true,
    spot: "The question is what keeps the Earth charged, why the field has its peak at one moment everywhere, or which way current flows in storms and in fine weather.",
    teach: [
      "Think of a fountain with a wide upper basin. All around its rim water trickles down, and in the middle a few pumps send it up again. You stand at the rim with a cup and measure how much trickles into it. When the pumps work harder, the upper basin fills, and a little more trickles down everywhere on the rim at the same moment. From the rim you cannot tell which pump it was. But you can tell when.",
      "The upper basin is the high air. It conducts so well that it has one voltage all around the Earth. The trickle is the fine-weather current, and the pumps are thunderstorms. If the field over every ocean is strongest at the same moment, the cause must sit in the basin and not at your place.",
      "The moment is 19:00 London time. That is the late afternoon in South America, when its great storms are at their strongest. Africa has its turn some hours before.",
      "How does a storm pump? It has plus on top and minus below. Plus goes up from its top, minus goes down from its bottom. Both are a current upward, against the one of the fine weather.",
    ],
    see: {
      demo: { plot: "earthclock" },
      guess: "Set your clock to 9 hours ahead of London, as in Japan. At what time on that clock will the field be strongest? Work it out before you move the slider. Then try −8, for California.",
      saw: "In Japan the peak comes at 4:00 in the morning, long before the Sun is up. In California it comes at 11:00. On London's clock it is 19:00 both times. No hour of the local day goes with it.",
    },
    plan: [
      "Turn local times into London time, and look whether the events fall together.",
      "Same moment everywhere: the cause works on the whole high air. Same local hour everywhere: the Sun or the local weather.",
      "For a current say which charge moves and which way. Plus up and minus down are the same current.",
      "Follow the circle: up in the storms, sideways high up, down in fine weather, back through the ground.",
    ],
    say: {
      ask: "Ships on all oceans find the field strongest at the same moment. What does that tell you, and what does it not tell you?",
      points: ["The high air conducts well and has one voltage all around", "Something raises this voltage, most strongly at 19:00 London time", "At that hour the storms of South America are at their peak", "The timing alone does not prove how the storms do it"],
      model: "If the Sun or the local weather made the peak, it would come at the same hour of each place, one after the other. But it comes everywhere at once. So it belongs to something that all places share, and that is the high air, which conducts so well that it has one voltage. Something pumps it up most strongly at 19:00 London time, and then the storms over South America are at their height. That points to the storms. How each one does it must be found out up close.",
    },
    step: "One voltage all the way around",
    make: fromCases({
      1: [
        (r) => {
          const [place, z] = r.pick([["Tokyo", 9], ["Lagos", 1], ["Karachi", 5], ["Buenos Aires", -3], ["Los Angeles", -8], ["Honolulu", -10], ["Sydney", 10], ["Bangkok", 7], ["New York", -5], ["Cairo", 2]] as const), here = clock(19 + z), who = r.pick(PEOPLE);
          const back = clock(19 - z);
          return {
            question: `The clocks in ${place} are ${Math.abs(z)} ${Math.abs(z) === 1 ? "hour" : "hours"} ${z > 0 ? "ahead of" : "behind"} London's. Near there, ${who} measures the fair-weather field over the sea on many days. At what local time will it be strongest?`,
            right: [`At ${here}`, `The peak comes at 19:00 London time, everywhere at once. ${who}'s clock then shows ${here}.`],
            wrong: [["At 19:00", `19:00 is the time on London's clock. At that moment ${who}'s clock shows something else.`, "local-clock"], [`At ${back}`, `You counted the hours the wrong way. ${z > 0 ? "Clocks that are ahead show a later time" : "Clocks that are behind show an earlier time"}.`, "lost-direction", [`19 ${z > 0 ? "−" : "+"} ${Math.abs(z)} = ${19 - z}`]], ["At noon, when the Sun is highest", "Then it would be a matter of the local Sun. Ships found the same moment on all oceans instead.", "handy-cause"]],
            solution: ["The high air has one voltage all around the Earth. When it rises, the field rises everywhere at once.", "The peak is at 19:00 London time.", `The clocks there are ${Math.abs(z)} ${Math.abs(z) === 1 ? "hour" : "hours"} ${z > 0 ? "ahead" : "behind"}, so they show 19 ${z > 0 ? "+" : "−"} ${Math.abs(z)}${19 + z >= 24 ? ` = ${19 + z}, which is ${here} of the next day` : `, so ${here}`}.`],
            sense: "At other places it is another hour of the day. It is still the same moment.",
            because: `Telephone someone in London at the moment of the strongest field, and ask for the time. The answer is always about 19:00, wherever ${who} calls from.`,
          };
        },
        (r) => {
          const what = r.pick(["The fair-weather current brings plus charge down to the ground day and night", "Every ion that lands takes a little of the ground's minus charge away", "The Earth and its high air lose their charge through the air between them"]);
          return {
            question: `${what}. Without a pump the field would be gone in half an hour. What pumps the charge back?`,
            right: ["Thunderstorms, somewhere on Earth, all the time", "They send plus charge up from their tops and minus charge down to the ground, against the current of the fine weather."],
            wrong: [["The Sun, which charges the air during the day", "Then the field would fade every night within half an hour. It does not.", "handy-cause"], ["Cosmic rays, which make plus and minus ions", "They make both kinds in equal numbers, and that lets the charge leak away. It does not bring it back.", "handy-cause"], ["Nothing, the leak is too small to matter", "It is tiny in each square meter, but there are 510 million million of them. In all about 1,800 coulombs go each second.", "one-part-only"]],
            solution: ["Something must carry plus up and minus down, all day and all night, somewhere on Earth.", "Thunderstorms do just this: plus on top, minus below.", "Around a thousand or more are at work at any moment, so there is never a break."],
            sense: "About 1,800 amperes shared by some 1,000 to 2,000 storms makes about one ampere for each. That is what one finds above them.",
            because: "Airplanes that fly over the tops of storms measure a current of about one ampere, and it flows upward.",
          };
        },
        (r) => {
          const [change, share] = r.pick([["a tenth", 10], ["a fifth", 20], ["5 percent", 5], ["15 percent", 15]] as const);
          const [here, there] = r.pick([["the Atlantic", "the Pacific"], ["the Indian Ocean", "the Atlantic"], ["the Arctic Sea", "the southern Pacific"]] as const);
          return {
            question: `The voltage of the high air rises by ${change}, because many storms are at work. What happens to the fair-weather field over ${here} and over ${there}?`,
            right: [`Both rise by ${share} percent, at the same time`, "The high air has one voltage all the way around. It is shared out over the same meters, so each meter gets that much more."],
            wrong: [["Only the one nearer to the storms rises", "Charge spreads around the whole high layer in no time, because it conducts so well. No ocean is favored.", "far-is-weak"], [`${capital(here)} first, and ${there} some hours later`, "That would be so if it went with the Sun, from place to place. It goes with the voltage of the whole layer.", "local-clock"]],
            solution: ["The high air conducts so well that it is practically all at one voltage.", "The field at the sea comes from this voltage, spread over the air between.", `If the voltage grows by ${change}, every part of it grows by ${change}, on both oceans.`],
            sense: "Pour water into one end of a bathtub, and the level rises at the other end too.",
            because: "If one ocean lagged behind, there would be a voltage between two places in the high air. A strong current would run at once and level it out.",
          };
        },
        (r) => {
          const place = r.pick(["a field of wheat", "a calm bay", "a snowy plain", "a desert"]);
          return {
            question: `It is a fine day over ${place}. Which way does the electric current through the air flow there, and what carries it?`,
            right: ["Down. Plus ions drift down and minus ions drift up", "The field points down. It pushes plus ions down and minus ions up, and both count as a current downward."],
            wrong: [["Nowhere. The two kinds of ions go opposite ways and cancel", "Opposite charges that go opposite ways do not cancel. Both make the ground more plus.", "lost-direction"], ["Up, because the minus ions go up", "Minus charge going up is a current down. The ground loses minus charge, and that is the same as gaining plus.", "lost-direction"]],
            solution: ["In fine weather the ground is minus and the high air plus, so the field points down.", "Plus ions are pushed down. They bring plus charge to the ground.", "Minus ions are pushed up. They take minus charge away from the ground, which also makes it more plus.", "So both belong to one current, and it flows down."],
            sense: "In a storm everything is the other way around, and that is how the circle is closed.",
            because: "Watch only the charge of the ground. It gets less minus all the time, whichever of the two ions you think of.",
          };
        },
      ],
      2: [
        (r) => {
          const [part, moves] = r.pick([["At the top of a storm plus charge leaks up into the high air", "plus charge moves up"], ["From the bottom of a storm a flash brings minus charge down to the ground", "minus charge moves down"], ["From the leaves of trees below a storm plus charge streams up toward the cloud", "plus charge moves up"]] as const);
          return {
            question: `${part}. Which way does the current flow there, compared with that of the fine weather?`,
            right: ["Up, against the fine-weather current", `Here ${moves}, and that is a current upward. In fine weather it flows down.`],
            wrong: [["Down, along with the fine-weather current", moves === "minus charge moves down" ? "The charge moves down, but it is minus. Minus going down is the same as plus going up." : "Plus going up is a current upward. Then it cannot go along with one that flows down.", "lost-direction"], ["There is no current, since only one kind of charge moves", "Any charge that moves is a current. In a wire, too, only one kind moves.", "one-part-only"]],
            solution: [`Say which charge moves: ${moves}.`, "The direction of a current is that of plus charge. Minus charge counts the other way around.", "So the current goes up. It makes the high air more plus and the ground more minus.", "In fine weather the current goes down and undoes this. The two together make a closed circle."],
            sense: "A pump has to work against the flow that it feeds. If both went down, the Earth would soon be flat.",
            because: "The high air stays plus and the ground stays minus although the fine weather takes this away all the time. Only an upward current elsewhere can keep it so.",
          };
        },
        (r) => {
          const [region, z, late] = r.pick([["Central Africa", 1, 17], ["East Africa", 3, 17], ["Indonesia", 7, 17], ["the Amazon", -4, 16], ["Central Africa", 2, 16], ["northern Australia", 9, 17], ["Central America", -6, 16]] as const), london = clock(late - z);
          return {
            question: `Suppose the storms over ${region} were the only ones on Earth. They are strongest at about ${late}:00 on the clocks there, which are ${Math.abs(z)} ${Math.abs(z) === 1 ? "hour" : "hours"} ${z > 0 ? "ahead of" : "behind"} London's. When would a ship in the middle of the Pacific find the strongest field, in London time?`,
            right: [`At ${london}`, `At that moment it is ${late}:00 in ${region}. The high air passes the pumping on to the whole Earth at once.`],
            wrong: [[`At ${late}:00`, `That is the time on the clocks there. London's clocks show ${london} at that moment.`, "local-clock"], [`At ${clock(late + z)}`, `You counted the hours the wrong way around. ${z > 0 ? `If it is ${late}:00 there, it is earlier in London` : `If it is ${late}:00 there, it is later in London`}.`, "lost-direction", [`${late} ${z > 0 ? "+" : "−"} ${Math.abs(z)} = ${late + z}`]], ["In the afternoon of the ship, whenever that is", "The ship measures what the whole high air does. Its own afternoon has no part in it.", "local-clock"]],
            solution: [`The pump works hardest at ${late}:00 on the clocks of ${region}.`, `These are ${Math.abs(z)} ${Math.abs(z) === 1 ? "hour" : "hours"} ${z > 0 ? "ahead" : "behind"}, so London's clocks then show ${late} ${z > 0 ? "−" : "+"} ${Math.abs(z)} = ${late - z}.`, "The voltage of the high air rises everywhere at once, so a ship on any ocean finds the peak at that moment."],
            sense: "The real peak is at 19:00 London time, which is the late afternoon in South America. So the storms there must be the strongest pump.",
            because: `Think of the ship and the storms joined by a very good wire, the high air. What one end does shows at the other end at once, so only the clock of ${region} counts.`,
          };
        },
        (r) => {
          const [name, found] = r.pick([["over the open sea", "a smooth curve, the same on every ocean"], ["near a large city", "a different curve from day to day, high in the morning smoke"]] as const), sea = name.includes("sea");
          return {
            question: `One measuring station stands ${name}. It finds ${found}. Why ${sea ? "is the curve so clean there" : "does it not find the clean daily curve of the oceans"}?`,
            right: sea ? ["The sea air is clean and always much the same, so only the voltage of the high air shows", "Over the sea hardly anything changes how well the air conducts. So the field follows the high air."] : ["Smoke and dust change how well the air there conducts", "The field at the ground depends on the voltage of the high air, but also on the local air. In smoke it grows."],
            wrong: sea ? [["Salt water conducts, so the sea makes its own field", "The sea is a conductor, and so is the wet land. Both only carry the minus charge at the end of the field lines.", "handy-cause"], ["Out there the storms are far away, so their work does not reach the ship", "It does reach the ship, through the high air. That is what the curve shows.", "far-is-weak"]] : [["The city uses electricity, and that adds to the field", "Power lines swing to and fro many times a second, so on average they add nothing. The smoke does it.", "handy-cause"], ["Storms are nearer to a city than to the sea", "A storm shows only when it is close. The smoke is there on fine days as well.", "handy-cause"]],
            solution: ["Two things decide the field at the ground: the voltage of the high air, and how well the air at the place conducts.", "The voltage of the high air is the same for all places on Earth.", sea ? "Over the sea the air is clean, day after day. So all that changes is the voltage above." : "Over a city smoke comes and goes. Bad air needs a stronger field, so the local changes hide the rhythm of the whole Earth."],
            sense: "That is why the rhythm was found on ships and not in towns.",
            because: "Old records near towns even tell how smoky the air once was. They could not do that if the field followed the high air alone.",
          };
        },
        (r) => {
          const [test, day] = r.pick([["it would come at the same hour on the ship's own clock on every ocean", "sunlight on the spot"], ["it would come one hour later in London time for each 15 degrees that the ship sails west", "the warmth of the local day"]] as const);
          return {
            question: `Someone claims that the daily peak of the field comes from ${day}. What would then have to be true, and what did the ships find?`,
            right: [`Then ${test}. They found one moment for all`, "A local cause follows the local clock. The measured peak follows London's clock on every ocean."],
            wrong: [["Then it would come at one moment everywhere. That is what they found", "It is the other way around. The Sun is over each place at another moment, so its work would also come at another moment.", "local-clock"], ["Nothing can be said, since the ships all had different clocks", "Clocks can be compared. Turn all times into London time, and you see at once whether the peaks fall together.", "local-clock"]],
            solution: ["Follow the claim to its end. The Sun is highest at one place after the other, once around in 24 hours.", "So a peak made by the local Sun would travel around the Earth too.", "The ships compared their times. The peak did not travel. It came at about 19:00 London time everywhere."],
            sense: "The best way to test an idea is to ask what would have to be true if it were right.",
            because: "In the polar night the Sun does not rise for weeks, and still the field there has its daily peak at the same moment.",
          };
        },
      ],
      3: [
        (r) => {
          const [what, effect, why] = r.pick([
            ["the high air conducted badly, like the air near the ground", "Each region would have its own rhythm, after its own storms", "The high air is what joins all places. If charge could not spread out there, the pumping of South America would not reach the other side of the Earth."],
            ["all thunderstorms on Earth had their peak at 16:00 of their own local time and were spread evenly around all longitudes", "The field would hardly change during the day", "Then at every moment some storms would be at their peak, and the pump would always run equally strongly."],
            ["the storms in South America stopped and all others went on", "The field would be weaker, and the peak would move to another hour", "The strongest pump of the evening would be missing. The storms of Africa or Asia would set the rhythm, some hours earlier."],
          ] as const);
          return {
            question: `Suppose ${what}. What would ships on all oceans find?`,
            right: [effect, why],
            wrong: [["The same as now, because the Sun still rises every day", "The field does not follow the Sun at the place of the ship. It follows the pumps and the layer that joins them.", "handy-cause"], ["No field at all, because the balance is broken", "There would still be storms that pump and air that leaks. The field would settle at another value and rhythm.", "one-part-only"]],
            solution: ["Three things make the daily curve: pumps that work at certain hours, a high layer that joins everything, and air that leaks.", "Change one of them, keep the others, and follow what happens.", why],
            sense: "Taking one part away in your mind is a good way to see what it does.",
            because: "The peak at 19:00 needs both: many storms at one hour on one side of the Earth, and a layer that carries the news to the other side.",
          };
        },
        (r) => {
          const n = r.pick([1000, 1200, 1500, 1800, 2000]), per = r.pick([0.5, 1, 1.5]), up = n * per, ratio = r.pick([0.5, 0.8, 1.25, 2]), down = up / ratio, more = ratio > 1;
          return {
            question: `Suppose ${num(n)} storms are at work on Earth at a time, and on average ${num(per)} ${per === 1 ? "ampere flows" : "amperes flow"} up from each. The fine-weather current down is ${num(down)} amperes at this moment. What will happen to the field of the Earth?`,
            right: more ? ["It gets stronger, until the leak is as large as the pumping", `Up go ${num(up)} amperes, down only ${num(down)}. The charge grows, and with it the field and the leak.`] : ["It gets weaker, until the leak is as small as the pumping", `Up go only ${num(up)} amperes, but ${num(down)} come down. The charge shrinks, and with it the field and the leak.`],
            wrong: [
              more ? ["It gets stronger without end", "With more charge the field grows, and a stronger field drives a stronger leak. So it stops where both are equal.", "steady-drain"] : ["It fades to nothing within half an hour", "It would without any pump. But with less charge the leak gets weaker too, and soon it takes no more than the storms bring.", "steady-drain"],
              ["It stays as it is, because one storm brings so little", `One storm brings little, but there are ${num(n)} of them. Compare all of them together with the whole leak.`, "one-part-only"],
            ],
            solution: [`The storms bring ${num(n)} × ${num(per)} = ${num(up)} amperes up.`, `The leak takes ${num(down)} amperes down, as long as the field is as it is now.`, `So the charge ${more ? "grows" : "shrinks"}, and the field and the leak go along with it.`, `The leak is ${num(up)} amperes when the field has ${num(100 * ratio)} percent of its present strength. There it stays.`],
            sense: "It is a bath with a tap and a drain: the level settles where as much runs out as runs in.",
            because: "The field follows within some minutes. So at every moment the leak has practically caught up with the pumping.",
          };
        },
        (r) => {
          const [start, first] = r.pick([["the ground under a storm", "up through the storm"], ["the top of a storm", "sideways through the high air"], ["the high air over a calm sea", "down through the fine weather"], ["a sunny meadow", "through the ground and the sea to a place under a storm"]] as const);
          const next: Record<string, string> = { "up through the storm": "then sideways through the high air, down in fine weather, and back through the ground", "sideways through the high air": "then down in fine weather, back through the ground, and up through a storm", "down through the fine weather": "then through the ground to a storm, up through it, and sideways high up", "through the ground and the sea to a place under a storm": "then up through the storm, sideways high up, and down in fine weather" };
          return {
            question: `Follow the current around the Earth as the way of plus charge. You begin at ${start}. How does it go on?`,
            right: [`${capital(first)}, ${next[first]}`, "It goes up only in storms, where it is driven, and down everywhere else."],
            wrong: [[`${capital(first)}, and there it ends, because the charge is used up`, "Charge is never used up. If it stopped anywhere, it would pile up there without end.", "one-part-only"], ["Up in fine weather and down in the storms", "It is the other way around. In fine weather the field points down and pushes plus charge down. Storms push it up.", "lost-direction"]],
            solution: ["In a storm plus charge is carried up, against the electric pull.", "High up the air conducts well, and the charge spreads around the whole Earth.", "In fine weather it comes down slowly, over a very large area.", "Ground and sea conduct, so it runs back to where the storms are. The circle is closed."],
            sense: "Up through a few narrow storms, down over nearly the whole Earth. That is why the current down is so weak in each square meter.",
            because: "As in every circuit, there is one stretch where something drives the current against the field, as inside a battery. Here that stretch is the storm.",
          };
        },
        (r) => {
          const [a, b] = r.pick([[19, 3], [19, 4]] as const), who = r.pick(PEOPLE), [land, z] = r.pick([["Brazil", -3], ["Japan", 9], ["Iceland", 0], ["New Zealand", 12], ["Mexico", -6]] as const);
          return {
            question: `The field over the oceans is strongest at ${a}:00 London time and weakest near ${b}:00. ${who} lives in ${land}, ${z === 0 ? "with the same time as London" : `${Math.abs(z)} hours ${z > 0 ? "ahead of" : "behind"} London`}. When is the field weakest there, on the clock on the wall, and why?`,
            right: [`Near ${clock(b + z)}, because then few great storms are at work on the Earth`, "At that moment it is night over South America and Africa, and the pump runs at its weakest."],
            wrong: [[`Near ${b}:00, because the ground is coldest before dawn`, `The local cold has no part in it. ${b}:00 is a time on London's clock${z === 0 ? ", and what counts are the storms far away" : `, and on this wall it is ${clock(b + z)} then`}.`, z === 0 ? "handy-cause" : "local-clock"], [`Near ${clock(a + z)}, because then the charge has been used up by the storms`, "Storms do not use up the charge. They bring it back, so at their peak the field is strongest.", "lost-direction"]],
            solution: [`The low comes near ${b}:00 London time, everywhere at once.`, z === 0 ? "The clocks here show London time." : `The clocks here are ${Math.abs(z)} hours ${z > 0 ? "ahead" : "behind"}, so they show ${clock(b + z)}.`, "What makes the low is a lack of storms. Around that time it is night where most of the great storms are."],
            sense: "Even at the low the field is only 15 or 20 percent under its average. Some storms are always at work.",
            because: "It is a matter of minutes until the field follows the pumping. So the weakest field shows the hour with the fewest storms.",
          };
        },
      ],
    }),
  },
  {
    id: "rising-air", name: "Air that rises and cools",
    spot: "A lump of air rises, with or without cloud, and you need its temperature, or whether it is warmer than the still air around it.",
    teach: [
      "Pump up a bicycle tire quickly, and the pump gets warm: air that is squeezed heats up. It works backward too. Let the air rush out of a full tire, and it comes out cold, for air that swells cools down. Rising air swells all the way, because there is less and less air above it to hold it together. It pushes its surroundings aside and pays with its own heat, 10 degrees for each kilometer.",
      "Then its vapor begins to turn to droplets. Think of how sweat cools you when it dries: water takes heat with it when it turns to vapor. When the vapor turns back to water, that heat comes back. So inside a cloud the air loses only about 6 degrees for each kilometer.",
      "Whether the air goes on rising depends on its neighbor, the still air at the same height. Warmer than the neighbor, it floats up like a cork. Colder, it sinks back. So always keep two columns, one for the rising air and one for the still air, and compare them height by height.",
      "A kilogram of air needs 1,000 joules for one degree, and a gram of vapor gives back 2,500 joules. So each gram that condenses saves the kilogram 2.5 degrees.",
    ],
    see: {
      demo: { plot: "cloudair" },
      guess: "Set the still air to 7 degrees for each kilometer and the cloud to begin at 1 km. The rising air is 3 degrees colder than its surroundings there. From then on it cools by only 6. At what height will it have caught up?",
      saw: "At 4.0 km. It makes up one degree in each kilometer and needs three of them, 1 + 3 = 4. Now let the cloud begin at 2 km. The air falls behind by 6 degrees and takes over only at 8.0 km. Dry air makes storms hard to start.",
    },
    plan: [
      "Mark the height where the cloud begins. Below it count 10 degrees for each kilometer, above it 6.",
      "Work out the temperature of the rising air at the height in question.",
      "Work out the still air at the same height, with its own rate.",
      "Compare. Warmer: it rises by itself. Colder: something has to push it.",
      "For the height where it takes over: how many degrees is it behind, and how many does it gain in each kilometer?",
    ],
    say: {
      ask: "Rising air cools all the way up. How can it end up warmer than the air around it?",
      points: ["The air around it also gets colder with height", "What counts is the difference at the same height", "In a cloud vapor condenses and gives back heat", "So the rising air cools more slowly than its surroundings change"],
      model: "It does get colder, but so does the air around it, for that is colder the higher you go. I have to compare the two at the same height. As long as no cloud forms, the rising air loses 10 degrees in each kilometer and falls behind. Once cloud forms, the vapor gives back heat, and it loses only 6. If the still air loses 7 or 8, the rising air catches up and then gets ahead.",
    },
    step: "Where does it take over?",
    before: { lesson: "gases", what: "the quick squeeze of a gas, and why it changes the temperature" },
    make: (r, level): Made | null => {
      const deg = (t: number) => `${num(t)} °C`, off = (n: number) => `${num(Math.abs(n))} ${Math.abs(n) === 1 ? "degree" : "degrees"}`;
      const T0 = r.pick([18, 20, 22, 24, 25, 26, 28, 30, 32, 34]), b = r.pick([0.5, 1, 1.5, 2, 2.5, 3]), up = r.pick([1, 1.5, 2, 3, 4, 5, 6, 7]), h = b + up, T = T0 - 10 * b - 6 * up;
      const lift = r.pick(["Warm air is pushed up a hillside", "Air over a hot field begins to rise", "A front pushes warm air upward", "Damp air from the sea rises over the land"]);
      if (level === 1) {
        if (r.chance(0.4)) {
          const Tc = r.pick([4, 6, 8, 10, 12, 14, 15, 16]), base = (T0 - Tc) / 10;
          if (base < 0.4 || base > 3) return null;
          return {
            question: `${lift}. It starts at ${T0} °C, and without cloud it cools by 10 degrees for each kilometer. Its vapor begins to turn to droplets at ${Tc} °C. How many meters above the start does the cloud begin?`,
            right: { value: base * 1000, why: `It has to cool by ${T0} − ${Tc} = ${T0 - Tc} degrees. At 10 degrees for each kilometer that takes ${num(base)} km.` },
            wrong: [
              { value: ((T0 - Tc) / 6) * 1000, why: "You used the 6 degrees. They hold inside a cloud, and there is none yet on this stretch.", mistake: "one-rate", work: [`${T0 - Tc} / 6 = ${num((T0 - Tc) / 6)} km`] },
              { value: T0 * 100, why: "You let it cool to zero. The cloud begins earlier, when the vapor turns to droplets.", mistake: "one-part-only", work: [`${T0} / 10 = ${num(T0 / 10)} km`] },
              { value: base, why: "That is the height in kilometers. The question asks for meters.", mistake: "stopped-early", work: [`${T0 - Tc} / 10 = ${num(base)}`] },
            ],
            typed: { unit: "m", hint: "How many degrees must it lose? How many does it lose in one kilometer, or in 100 meters?" },
            solution: [`From ${T0} to ${Tc} °C it has to cool by ${T0 - Tc} degrees.`, "Below the cloud it loses 10 degrees in each kilometer, so 1 degree in every 100 meters.", `${T0 - Tc} × 100 = ${num(base * 1000)} meters.`],
            sense: "This is why the undersides of fair-weather clouds are all at one height, as flat as a table.",
            proof: () => solve((z) => rise(T0, 1e9, z) - Tc, 0.01, 10) * 1000,
          };
        }
        if (T === 0) return null;
        return {
          question: `${lift}. It starts at ${T0} °C and cools by 10 degrees for each kilometer until cloud forms in it at ${num(b)} km. From there on it cools by 6 degrees for each kilometer. How warm is it at ${num(h)} km?`,
          right: { text: deg(T), value: T, why: `Below the cloud it loses ${num(10 * b)} degrees, and in the ${num(up)} km above ${num(6 * up)}: ${T0} − ${num(10 * b)} − ${num(6 * up)} = ${num(T)} °C.` },
          wrong: r.some([
            { text: deg(T0 - 10 * h), value: T0 - 10 * h, why: "You used 10 degrees all the way. Once cloud forms, the vapor gives back heat, and it loses only 6.", mistake: "one-rate", work: [`${T0} − 10 × ${num(h)} = ${num(T0 - 10 * h)} °C`] },
            { text: deg(T0 - 10 * b - 6 * h), value: T0 - 10 * b - 6 * h, why: `You counted the 6 degrees from the ground. They begin only at ${num(b)} km, so they hold for ${num(up)} km.`, mistake: "one-rate", work: [`${T0} − ${num(10 * b)} − 6 × ${num(h)} = ${num(T0 - 10 * b - 6 * h)} °C`] },
            { text: deg(T0 - 6 * h), value: T0 - 6 * h, why: "You used 6 degrees all the way. Below the cloud nothing condenses, and there it loses 10.", mistake: "one-rate", work: [`${T0} − 6 × ${num(h)} = ${num(T0 - 6 * h)} °C`] },
          ], r.pick([2, 3])),
          solution: [`Below ${num(b)} km there is no cloud. It loses 10 × ${num(b)} = ${num(10 * b)} degrees.`, `From ${num(b)} to ${num(h)} km it is in cloud for ${num(up)} km. It loses 6 × ${num(up)} = ${num(6 * up)} degrees.`, `${T0} − ${num(10 * b)} − ${num(6 * up)} = ${num(T)} °C.`],
          sense: `It must lie between ${num(T0 - 10 * h)} °C, for clear air all the way, and ${num(T0 - 6 * h)} °C, for cloud all the way.`,
          proof: () => rise(T0, b, h),
        };
      }
      if (level === 2) {
        const rate = r.pick([6.5, 7, 7.5, 8, 8.5, 9]), still = T0 - rate * h, diff = round(T - still, 8);
        if (r.chance(0.5)) {
          if (Math.abs(diff) < 0.4 || h > 10 || (rate > 8 && h > 7)) return null;
          const word = (n: number) => `${n > 0 ? "Warmer" : "Colder"} by ${off(n)}`, dry = T0 - 10 * h - still;
          return {
            question: `On this day the still air is ${T0} °C at the ground and gets ${num(rate)} degrees colder for each kilometer up. ${lift}, also from ${T0} °C. It cools by 10 degrees for each kilometer, and by 6 once cloud forms in it at ${num(b)} km. How does it compare with the still air at ${num(h)} km?`,
            right: { text: word(diff), value: diff, why: `The risen air is at ${num(T)} °C, the still air at ${num(still)} °C.` },
            wrong: [
              { text: word(-diff), value: -diff, why: "The numbers are right, and the comparison is turned around. Look at a thermometer: which of the two stands higher?", mistake: "lost-direction", work: [`${num(T)} °C and ${num(still)} °C`] },
              { text: word(dry), value: dry, why: "You let it cool by 10 degrees all the way. From the cloud on it is only 6.", mistake: "one-rate", work: [`${T0} − 10 × ${num(h)} = ${num(T0 - 10 * h)} °C`] },
              { text: word(-10 * b - 6 * up), value: -10 * b - 6 * up, why: "You compared it with the air at the ground. What counts is the still air at the same height.", mistake: "one-part-only", work: [`${num(T)} °C against ${T0} °C`] },
            ],
            solution: [`The rising air loses 10 × ${num(b)} = ${num(10 * b)} degrees up to the cloud, and 6 × ${num(up)} = ${num(6 * up)} in it. It arrives with ${num(T)} °C.`, `The still air at ${num(h)} km is at ${T0} − ${num(rate)} × ${num(h)} = ${num(still)} °C.`, `The difference is ${off(diff)}, and the risen air is the ${diff > 0 ? "warmer" : "colder"} one.`],
            sense: diff > 0 ? "So here it floats up by itself, and the cloud grows." : "So something must still push it. If the push ends, it sinks back.",
            proof: () => rise(T0, b, h) - (T0 - area(() => rate, 0, h, 100)),
          };
        }
        const gain = rate - 6, behind = b * (10 - rate), z = b + behind / gain;
        if (z > 10.8) return null;
        return {
          question: `The still air gets ${num(rate)} degrees colder for each kilometer up. Air that is pushed up from the ground, where both are equally warm, cools by 10 degrees for each kilometer. At ${num(b)} km cloud forms in it, and from there it cools by 6. At what height does it become warmer than the still air? Give it in kilometers.`,
          right: { value: z, why: `At ${num(b)} km it is ${many(behind, "degree")} behind. After that it gains ${many(gain, "degree")} in each kilometer, so it needs ${num(behind / gain)} km more.` },
          wrong: [
            { value: behind / gain, why: `That is how far it is from where the cloud begins. The ${num(b)} km below belong to the height too.`, mistake: "stopped-early", work: [`${num(behind)} / ${num(gain)} = ${num(behind / gain)} km`] },
            { value: b, why: "There the cloud begins, and the air begins to catch up. It is still colder at that point.", mistake: "stopped-early", work: [`${num(b)} km, where the vapor condenses`] },
            { value: b + behind, why: `You let it gain one degree in each kilometer. It gains ${num(rate)} − 6 = ${num(gain)}.`, mistake: "one-part-only", work: [`${num(b)} + ${num(behind)} = ${num(b + behind)} km`] },
          ],
          typed: { unit: "km", hint: "How many degrees is it behind where the cloud begins? How many does it make up in each kilometer after that?" },
          solution: [`Up to ${num(b)} km the rising air loses 10 degrees for each kilometer and the still air ${num(rate)}. So it falls behind by ${num(b)} × ${num(10 - rate)} = ${many(behind, "degree")}.`, `In the cloud it loses 6 and the still air ${num(rate)}. So it makes up ${num(gain)} ${gain === 1 ? "degree" : "degrees"} in each kilometer.`, `${num(behind)} / ${num(gain)} = ${num(behind / gain)} km more.`, `${num(b)} + ${num(behind / gain)} = ${num(z)} km.`],
          sense: z > 7 ? "That is high up. On such a day hardly anything can push the air so far, so there will be no storm." : "Up to there something has to lift it: a hillside, hot ground or cold air that pushes in below.",
          proof: () => { let height = 0, lag = 0; const dz = 0.0002; do { height += dz; lag += ((height < b ? 10 : 6) - rate) * dz; } while (lag > 0); return height; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const H = r.pick([2, 2.5, 3, 3.5, 4]), base = r.pick([0.5, 1, 1.5, 2]), T1 = r.pick([10, 12, 14, 15, 16, 18, 20, 22]), topT = T1 - 10 * base - 6 * (H - base), end = topT + 10 * H, down = r.chance(0.4) ? 1 : 0, valley = end - 10 * down;
        if (H - base < 0.5) return null;
        return {
          question: `Damp air blows from the sea, at height zero and ${T1} °C, over a mountain range ${num(H)} km high. It cools by 10 degrees for each kilometer. Cloud forms in it at ${num(base)} km, and from there it cools by 6. All the water that condenses falls as rain. On the other side the air sinks to ${down ? "a valley 1 km above the sea" : "the height of the sea"} and warms by 10 degrees for each kilometer. How warm does it arrive?`,
          right: { text: deg(valley), value: valley, why: `At the top it has ${num(topT)} °C. On the way down there is no cloud, so it gains 10 × ${num(H - down)} = ${num(10 * (H - down))} degrees.` },
          wrong: [
            { text: deg(T1 - 10 * down), value: T1 - 10 * down, why: "You let it come back just as it went. But on the way up the vapor gave it heat, and the water was left behind as rain.", mistake: "one-rate", work: [`Up and down cancel: ${num(T1 - 10 * down)} °C`] },
            ...r.some([
              { text: deg(T1 - 10 * down - 4 * (H - base)), value: T1 - 10 * down - 4 * (H - base), why: "The heat of the vapor went in with the wrong sign. It makes the air warmer, not colder.", mistake: "lost-direction", work: [`${num(T1 - 10 * down)} − 4 × ${num(H - base)} = ${num(T1 - 10 * down - 4 * (H - base))} °C`] },
              { text: deg(topT), value: topT, why: "That is the temperature at the top. On the way down it is pressed together and gets warmer.", mistake: "stopped-early", work: [`${T1} − ${num(10 * base)} − ${num(6 * (H - base))} = ${num(topT)} °C`] },
              { text: deg(T1 - 10 * down + 4 * H), value: T1 - 10 * down + 4 * H, why: `You let the vapor warm the air on the whole way up. Below ${num(base)} km there is no cloud yet, and nothing condenses.`, mistake: "one-rate", work: [`${num(T1 - 10 * down)} + 4 × ${num(H)} = ${num(T1 - 10 * down + 4 * H)} °C`] },
            ], r.pick([1, 2])),
          ],
          solution: [`Up to the cloud: ${T1} − 10 × ${num(base)} = ${num(T1 - 10 * base)} °C.`, `In the cloud: ${num(H - base)} km with 6 degrees each. At the top it has ${num(topT)} °C.`, `The rain is gone, so on the way down nothing can evaporate. It warms by 10 degrees for each of the ${num(H - down)} km: ${num(topT)} + ${num(10 * (H - down))} = ${num(valley)} °C.`],
          sense: `It is ${num(4 * (H - base))} degrees warmer than it would be without the rain. Such warm dry winds are well known: the Alps have the foehn, and the Rocky Mountains the chinook, which eats snow.`,
          proof: () => { let t = rise(T1, base, H); for (let i = 0; i < 1000; i++) t += (10 * (H - down)) / 1000; return t; },
        };
      }
      if (kind === 1) {
        const x = r.pick([0.4, 0.8, 1, 1.2, 1.6, 2, 2.4]), km = r.pick([1, 2, 3]), cool = (10 - 2.5 * x) * km, place = x > 1.8 ? "very warm, damp air" : x < 0.9 ? "cold air, high up," : "mild, damp air";
        return {
          question: `One kilogram of ${place} rises by ${km} km inside a cloud. ${km === 1 ? "On the way" : "In each kilometer"} ${many(x, "gram")} of its vapor ${x === 1 ? "turns" : "turn"} to water. Without that it would cool by 10 degrees for each kilometer. A gram of vapor gives back 2,500 joules, and it takes 1,000 joules to warm the kilogram by one degree. By how many degrees does it cool in all?`,
          right: { value: cool, why: `The vapor pays back ${num(x)} × 2.5 = ${many(2.5 * x, "degree")} in each kilometer. So it loses ${num(10 - 2.5 * x)} in each${km > 1 ? `, and ${num(cool)} in ${km}` : ""}.` },
          wrong: [
            { value: 2.5 * x * km, why: "That is what the vapor pays back. The air still loses the rest of the 10 degrees.", mistake: "stopped-early", work: [`${km > 1 ? `${km} × ` : ""}${num(x)} × 2,500 / 1,000 = ${num(2.5 * x * km)}`] },
            { value: 10 * km, why: "That would be clear air. Here vapor condenses, and its heat goes into the air.", mistake: "one-part-only", work: [`10 × ${km} = ${10 * km}`] },
            { value: (10 + 2.5 * x) * km, why: "The heat of the vapor went in with the wrong sign. Evaporating takes heat, condensing gives it back.", mistake: "lost-direction", work: [`10 + ${num(2.5 * x)} = ${num(10 + 2.5 * x)}`, ...(km > 1 ? [`${km} × ${num(10 + 2.5 * x)} = ${num((10 + 2.5 * x) * km)}`] : [])] },
          ],
          typed: { unit: "degrees", hint: "How many joules come back in one kilometer? By how many degrees do they warm the kilogram of air?" },
          solution: [`In one kilometer ${num(x)} g ${x === 1 ? "condenses and gives" : "condense and give"} back ${num(x)} × 2,500 = ${num(2500 * x)} joules.`, `That is enough for ${num(2500 * x)} / 1,000 = ${many(2.5 * x, "degree")}.`, `So the air loses 10 − ${num(2.5 * x)} = ${num(10 - 2.5 * x)} degrees in each kilometer.`, ...(km > 1 ? [`In ${km} km that is ${km} × ${num(10 - 2.5 * x)} = ${num(cool)} degrees.`] : [])],
          sense: x > 1.8 ? "Warm damp air holds much vapor, so it cools slowly and goes up fast. That is why the greatest storms are in the tropics." : x < 0.9 ? "Little vapor is left in the cold, so it cools almost like clear air." : "The middle value for clouds is about 6 degrees for each kilometer.",
          // Follow the heat in the kilogram of air, in joules, over many small steps.
          proof: () => { let heat = 0; for (let i = 0; i < 1000 * km; i++) heat += -10 + 2.5 * x; return -heat / 1000; },
        };
      }
      const rate = r.pick([7, 7.5, 8, 8.5]), base = r.pick([0.5, 1, 1.5, 2, 2.5]), top = (11 * rate - 4 * base) / 6;
      if (top < 11.3) return null;
      return {
        question: `On a hot day the still air gets ${num(rate)} degrees colder for each kilometer, up to 11 km. Above that it stays at the same temperature. Damp air rises from the ground, where both are equally warm. It cools by 10 degrees for each kilometer up to ${num(base)} km, and then, in the cloud, by 6. At what height is its lift gone, so that the cloud spreads out into a flat top? Give it in kilometers.`,
        right: { value: top, why: `At 11 km the still air is ${num(11 * rate)} degrees colder than the ground, and stays so. The rising air has lost as much when ${num(10 * base)} + 6 × (height − ${num(base)}) = ${num(11 * rate)}, at ${num(top)} km.` },
        wrong: [
          { value: 11, why: `At 11 km the rising air is still ${num(11 * rate - 10 * base - 6 * (11 - base))} degrees warmer. It goes on until it has lost that too.`, mistake: "stopped-early", work: ["Where the still air stops getting colder"] },
          { value: (11 * rate) / 6, why: `You let it cool by 6 degrees all the way. Below the cloud it loses 10.`, mistake: "one-rate", work: [`${num(11 * rate)} / 6 = ${num((11 * rate) / 6)} km`] },
          { value: (11 * rate - 10 * base) / 6, why: `That is the way inside the cloud. The ${num(base)} km below it belong to the height.`, mistake: "stopped-early", work: [`(${num(11 * rate)} − ${num(10 * base)}) / 6 = ${num((11 * rate - 10 * base) / 6)} km`] },
        ],
        typed: { unit: "km", hint: "How many degrees colder than the ground is the still air above 11 km? At what height has the rising air lost just as many?" },
        solution: [`Up to 11 km the still air loses ${num(rate)} × 11 = ${num(11 * rate)} degrees. Above that it stays like this.`, `The rising air loses 10 × ${num(base)} = ${num(10 * base)} degrees up to the cloud.`, `For the other ${num(11 * rate)} − ${num(10 * base)} = ${num(11 * rate - 10 * base)} degrees it needs ${num(11 * rate - 10 * base)} / 6 = ${num((11 * rate - 10 * base) / 6)} km more.`, `${num(base)} + ${num((11 * rate - 10 * base) / 6)} = ${num(top)} km. From there on it would be colder than its surroundings.`],
        sense: "Real storms reach 10 to 15 km and spread out there. From far off you can see the flat top.",
        proof: () => { let z = 11, warm = 0; const at = (x: number) => rise(0, base, x) + rate * Math.min(x, 11); do { z += 0.01; warm = at(z); } while (warm > 0); return z; },
      };
    },
  },
  {
    id: "charge-apart", name: "How a storm parts the charges", concept: true,
    spot: "The question is where plus and minus sit in a cloud, which way the field points under it, how the charges were pulled apart, or who pays for it.",
    teach: [
      "Two magnets cling together. If you find them at two ends of a room, you know that somebody carried them there. A thundercloud is the same. Plus sits on top and minus below, and all the time they pull toward each other. So something keeps carrying them apart, and it has to work.",
      "What can carry? Something heavy that falls and something light that rises. It is enough if the heavy thing goes down with minus and the light one goes up with plus. That is a test for every idea: look at what falls, and ask for the sign of its charge. If it is plus, the idea makes the cloud the wrong way around.",
      "Soft hail and ice crystals pass this test. They bump in the upward wind, and the hail keeps the minus. Bursting raindrops fail it, for the drops keep the plus and fall.",
      "Below the cloud the minus is nearer than the plus, so it wins. It pushes electrons in the ground away and leaves the ground plus. The field, which points down on a fine day, now points up. And who pays for it all? The falling ice and the rising air, so in the end the heat of the vapor that the Sun once raised.",
    ],
    see: {
      demo: { plot: "platecharge" },
      guess: "Think of the wide plate as the ground, and let 1 cm stand for 1 km. Set the height to 6, for the minus part of the cloud, and read off the field straight below. Then set 10, for an equally large plus part. Guess first: how much weaker will it be?",
      saw: "5.0 thousand volts per meter from height 6, and 1.8 from height 10. The charge is the same, and the nearer one counts 2.8 times as much, for (10/6)² is 2.8. The two work against each other, so 3.2 are left over for the minus. That is why the ground under a storm turns plus.",
    },
    plan: [
      "Sketch the cloud: plus on top, minus about 6 km up. Draw the ground.",
      "The nearer charge decides at the ground. Then draw the field from plus to minus.",
      "For an idea about charging ask: what falls, what rises, and which sign does each carry?",
      "For the energy ask: what works against the electric pull?",
    ],
    say: {
      ask: "A friend says: \"The electric field in the cloud pulls plus up and minus down, and so the cloud gets charged.\" What is wrong with that?",
      points: ["With plus on top and minus below the field points down", "It pushes plus down and minus up, back together", "So it works against the separation", "Falling hail and rising air have to carry the charges against it"],
      model: "Plus is on top and minus is below, so the field in between points down. It pushes plus down and minus up. That is the way back, not the way there. So the field does not charge the cloud, it holds it back. The work is done by hail that falls with minus charge and by crystals that the wind carries up with plus. Their energy comes from the heat of the vapor that condenses.",
    },
    step: "How is it pulled apart?",
    before: { lesson: "electric-energy", what: "why it takes work to pull opposite charges apart" },
    make: fromCases({
      1: [
        (r) => {
          const place = r.pick(["a village", "a lake", "a golf course", "a harbor", "a field of corn"]);
          return {
            question: `A big thundercloud hangs over ${place}. Its lower part is strongly negative, and its top is positive. Which way does the electric field at the ground point?`,
            right: ["Up, from the ground to the cloud", "The minus part of the cloud is the nearest. It leaves the ground plus, and a field points from plus to minus."],
            wrong: [["Down, as on a fine day", "On a fine day the ground is minus. Here the cloud has pushed its electrons away and turned everything around.", "lost-direction"], ["There is none, because plus and minus in the cloud cancel", "They would if they were at one place. The minus is much nearer to the ground, so it is felt about three times as strongly.", "one-part-only"]],
            solution: ["Look for the nearest large charge. That is the minus part, about 6 km up. The plus is higher, at about 10 km.", "Minus pushes electrons in the ground away. The ground under the cloud is left plus.", "The field goes from plus to minus: from the ground up to the cloud."],
            sense: "It can be a hundred times as strong as in fine weather. Sharp points begin to hiss, and hair stands up.",
            because: "Put a small plus charge just above the ground in your mind. The plus ground pushes it up and the minus cloud pulls it up. So the field points up.",
          };
        },
        (r) => {
          const [machine, work] = r.pick([["a spark machine, in which a belt carries charge up to a metal dome", "the motor"], ["a rubbed balloon that is pulled off a sweater", "your arm"], ["two charged plates that are pulled apart", "your hands"]] as const);
          return {
            question: `With ${machine}, it is ${work} that ${work === "your hands" ? "do" : "does"} the work of parting plus and minus. What does it in a thundercloud?`,
            right: ["Falling hail and rising air", "They carry charge against the electric pull, the heavy hail down with minus, the light crystals up with plus."],
            wrong: [["The electric field between the top and the bottom", "This field pulls the two back together. It is what has to be overcome.", "field-sorts"], ["Cosmic rays, which split molecules into ions", "They make some ions everywhere, but with far too little energy. And they do not carry plus and minus to different places.", "handy-cause"]],
            solution: ["Opposite charges pull on each other. To part them, something else must work against this pull.", "In the cloud that is gravity, which pulls the hail down, and the warm air, which rises and carries the crystals up.", "The air rises because vapor condenses and warms it. So the energy comes from the vapor, and in the end from the Sun."],
            sense: "A storm is a heat engine. A small part of its work goes into lightning.",
            because: "Stop the rising air, and the storm dies within an hour, with all its lightning. The field alone keeps nothing going.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} sends a balloon with a small instrument up through a thunderstorm. Which charges will it most likely meet on the way up?`,
            right: ["Sometimes a little plus at the very bottom, then strong minus, and plus at the top", "The main minus sits about 6 km up, where it is around −15 °C. The plus is above it."],
            wrong: [["Strong plus below and minus at the top", "That is upside down. The light crystals go up with the plus, and the heavy hail comes down with the minus.", "lost-direction"], ["Minus everywhere, because lightning brings down minus", "Lightning takes what is nearest, and that is the minus part. But every minus has left a plus somewhere, and that sits on top.", "one-part-only"]],
            solution: ["Charge is only pulled apart, never made. So a cloud has both kinds.", "The heavy hail carries minus down to the middle of the cloud. The light crystals carry plus up to the top.", "At the very bottom, where it is warmest, there is often a small patch of plus."],
            sense: "Most flashes to the ground bring down minus, because that part is nearer.",
            because: "The field at the ground points up under a storm. So the nearest large charge above must be minus.",
          };
        },
        (r) => {
          const [heavy, light] = r.pick([["soft hail", "small ice crystals"], ["lumps of wet ice as large as peas", "tiny splinters of ice"], ["graupel, which is soft hail,", "fine needles of ice"]] as const);
          return {
            question: `In a cloud ${heavy} and ${light} bump into each other in a strong upward wind. The ${heavy.split(",")[0].split(" as large")[0]} ${heavy.startsWith("lumps") ? "keep" : "keeps"} minus charge and the ${light} plus. Where do the charges go?`,
            right: ["Minus goes down and plus goes up", "What is heavy falls through the wind. What is light is carried up by it."],
            wrong: [["Minus goes up and plus goes down, because the field pulls them there", "There is hardly any field at the beginning, and later it pulls the other way than the ice moves. Weight and wind decide.", "field-sorts"], ["Both stay together, because opposite charges attract", "They do attract. But the wind and the weight are stronger than this pull, and that is how the work gets done.", "one-part-only"]],
            solution: ["Ask first which one falls: the heavy one. It carries minus, so minus goes down.", "The light one is swept up by the wind. It carries plus, so plus goes up.", "That makes a cloud with plus on top and minus below, just as balloons find it."],
            sense: "This is the best supported idea today. Why the hail keeps the minus is still being worked out.",
            because: "Imagine it the other way: if the heavy ice carried the plus, balloons would have to find plus below. They find minus.",
          };
        },
      ],
      2: [
        (r) => {
          const [idea, falls, sign, ok] = r.pick([
            ["Big raindrops burst in the wind. The pieces of the drops are left plus, and the air around them minus", "the drops", "plus", false],
            ["Snowflakes rub against each other. The large flakes keep plus, and fine ice dust carries minus up", "the large flakes", "plus", false],
            ["Soft hail bumps into ice crystals. The hail keeps minus, and the crystals carry plus", "the hail", "minus", true],
            ["Drops freeze from outside, and their shells crack. The light splinters carry plus, and the heavy core keeps minus", "the heavy core", "minus", true],
          ] as const);
          return {
            question: `Someone explains the charge of a storm like this: ${idea.charAt(0).toLowerCase()}${idea.slice(1)}. Does the sign fit a storm with plus on top and strong minus below?`,
            right: ok ? [`Yes, for ${falls} fall${falls === "the hail" || falls === "the heavy core" ? "s" : ""} and carr${falls === "the hail" || falls === "the heavy core" ? "ies" : "y"} minus`, "What falls must bring minus down, and what rises must take plus up. Here it is so."] : [`No, for ${falls} fall and would bring plus down`, "What falls must bring minus down. Here it brings plus, so the cloud would be the wrong way around."],
            wrong: ok ? [["No, because minus should be on top", "Balloons find the plus on top and the strong minus about 6 km up.", "lost-direction"], ["The sign does not matter, since the field sorts the charges later", "The field pulls opposite charges together. It never sorts them. So the sign has to be right from the start.", "field-sorts"]] : [["Yes, because plus and minus are pulled apart", "They are, but in the wrong direction. The heavy part carries plus, and it falls.", "one-part-only"], ["The sign does not matter, since the field sorts the charges later", "The field pulls opposite charges together. It never sorts them. So the sign has to be right from the start.", "field-sorts"]],
            solution: [`Ask what falls: ${falls}.`, `Ask for its charge: ${sign}.`, `So ${sign} would gather below and ${sign === "plus" ? "minus" : "plus"} on top.`, ok ? "That is how real storms look. The sign fits. Whether the effect is strong enough is another question." : "Real storms have minus below. So this cannot be the main cause."],
            sense: ok ? "A right sign is only the first test. The second is whether it works fast enough." : "It may still help to explain the small patch of plus that is often found at the very bottom.",
            because: "Turn the test around: from the plus on top we know that whatever rises carries plus. Then compare this with what rises in the story.",
          };
        },
        (r) => {
          const up = r.chance(0.5);
          return {
            question: `A raindrop without charge falls through air with slow ions. The electric field there points ${up ? "up" : "down"}. Which side of the drop is positive, and which ions does it pick up at its lower side?`,
            right: up ? ["The upper side is positive, and it picks up plus ions below", "The field pushes plus charge along its own direction, so up. The lower side is left minus, and that attracts plus ions."] : ["The lower side is positive, and it picks up minus ions", "The field pushes plus charge along its own direction, so down. The lower side meets the ions first and pulls in the minus ones."],
            wrong: up ? [["The lower side is positive, and it picks up minus ions", "That is for a field that points down. Here it points up, and plus charge goes along with it.", "lost-direction"], ["Neither side, because the drop has no charge", "In all it has none. But charge can shift in it, and then its two sides are different.", "one-part-only"]] : [["The upper side is positive, and it picks up plus ions below", "Plus charge goes along with the field, and that points down here.", "lost-direction"], ["Neither side, because the drop has no charge", "In all it has none. But charge can shift in it, and then its two sides are different.", "one-part-only"]],
            solution: [`Water conducts a little, so charge can shift in the drop. Plus goes with the field, ${up ? "up" : "down"}.`, `So the lower side becomes ${up ? "minus" : "plus"}.`, `The drop falls onto the ions below it. Its lower side pulls in the ${up ? "plus" : "minus"} ones and pushes the others away.`, `So the drop carries ${up ? "plus" : "minus"} charge down.`],
            sense: up ? "Then plus gathers below and minus is left above. That again makes a field that points up, so it helps itself along." : "Plus is left above and minus gathers below. That makes the field stronger, so it helps itself along.",
            because: "In both cases the drop takes along the charge that strengthens the field. That is what Wilson liked about the idea, though in real clouds it seems too slow.",
          };
        },
        (r) => {
          const [near, far] = r.pick([[5, 10], [6, 10], [6, 12], [4, 8], [5, 9]] as const), ratio = (far / near) ** 2;
          return {
            question: `A cloud has as much minus charge at ${near} km as it has plus charge at ${far} km. Straight below it on the ground, how many times as strongly is the minus felt as the plus?`,
            right: [`${num(ratio)} times`, `The push of a charge goes with one over the square of its distance: (${far}/${near})² = ${num(ratio)}.`],
            wrong: [[`${num(far / near)} times`, "You let it go with one over the distance. For the push it is one over the square.", "upside-down", [`${far} / ${near} = ${num(far / near)}`]], ["Both equally, because the charges are equal", "The charges are equal, but the distances are not. The nearer one is felt more strongly.", "one-part-only"]],
            solution: ["The two charges are equally large, so only the distances matter.", `Coulomb's law has the square of the distance: (${far}/${near})² = ${num(ratio)}.`, "So the minus wins, and the ground below is left plus."],
            sense: "That is why the field under a storm is turned around, though the cloud as a whole may have no charge left over.",
            because: `At ${near} km the lines of a charge spread over a certain area, and at ${far} km over one that is ${num(ratio)} times as large. So there are that many times fewer on each square meter.`,
          };
        },
        (r) => {
          const [warm, cold] = r.pick([["a warm piece of hail", "a cold crystal of ice"], ["the warm inside of a freezing drop", "its cold shell"]] as const);
          return {
            question: `In ice a few molecules are split into a plus and a minus part, more of them where it is warm. The plus parts travel faster. Now ${warm} is in touch with ${cold}. Which one ends up positive?`,
            right: ["The cold one", "More split molecules are on the warm side, so the parts wander over to the cold side. The plus parts are quicker, so more of them get there."],
            wrong: [["The warm one, because it has more plus parts", "It has more of both kinds, plus and minus alike. What makes the difference is which kind leaves faster.", "one-part-only"], ["Neither, because each molecule gives one plus and one minus part", "That is true at the start. But the plus parts run ahead, and so the two kinds do not stay in balance.", "one-part-only"]],
            solution: ["There are more split molecules on the warm side. So both kinds of parts wander toward the cold side, as ink spreads in water.", "The plus parts are quicker and arrive in greater numbers.", "So the cold side becomes plus, and the warm side keeps more minus."],
            sense: "Hail is the warmer partner, because droplets freeze onto it and give off heat. So the hail keeps the minus.",
            because: "Wait long enough, and the plus on the cold side holds back further plus. That could not happen if the cold side had become minus.",
          };
        },
      ],
      3: [
        (r) => {
          const place = r.pick(["a mountain meadow", "a football field", "a beach", "a parking lot"]);
          return {
            question: `Clouds gather over ${place}. An instrument at the ground shows the field: first 120 volts per meter downward, then zero, then 5,000 upward. What has happened?`,
            right: ["The minus part of a storm has come overhead and turned the field around", "Minus above pushes the electrons in the ground away. The ground turns from minus to plus, and the field with it."],
            wrong: [["The instrument is broken, for the field always points down", "It points down in fine weather. Under a storm it is the other way around, and much stronger.", "one-rate"], ["The high air has lost its plus charge", "The high air is one layer for the whole Earth. A single storm below it cannot use up its charge in minutes. What you feel is the cloud, for it is near.", "handy-cause"]],
            solution: ["On a fine day the ground is minus and the field points down.", "As the cloud comes near, its minus part pushes electrons in the ground away. At one moment the two effects are equal, and the field is zero.", "Then the cloud wins. The ground is plus now, and the field points up.", "5,000 volts per meter is about forty times the fine-weather value. That is a storm."],
            sense: "Such instruments are used to warn airports and golf courses before the first flash.",
            because: "The field at the ground tells the charge under your feet, ε₀ E. When it changes its direction, that charge has changed its sign.",
          };
        },
        (r) => {
          const [what, who] = r.pick([["The upward wind in a storm gets weaker, and no new warm air comes in", "the wind"], ["Dry cold air gets into a storm, and no more vapor condenses", "the heat of the vapor"], ["The rain drags so much cold air down that the wind blows downward in the whole lower part of a storm", "the rising air"]] as const);
          return {
            question: `${what}. What happens to the lightning after a while?`,
            right: ["It stops, because nothing works against the electric pull any more", `The charges were parted by falling ice and rising air. Without ${who} that engine stands still.`],
            wrong: [["It goes on, because the field keeps the charges apart", "The field pulls them together. It drives the flashes that use up the charge, but it cannot refill it.", "field-sorts"], ["It gets stronger, because no wind blows the charge away", "The wind did not take charge away. It carried it up, and that is what charged the cloud.", "lost-direction"]],
            solution: ["Ask what pays for the lightning. Every flash uses up energy that was stored when the charges were pulled apart.", "That work is done by hail that falls through air that rises.", `Without ${who} this comes to an end. What charge is left goes with the last flashes or leaks away.`],
            sense: "That is why a cell lives for about an hour only. Long storms are many cells, one after the other.",
            because: "Compare it with a charged capacitor and a lamp. If nobody turns the machine that charges it, the last spark is soon over.",
          };
        },
        (r) => {
          const minutes = r.pick([10, 20, 30]), per = r.pick([20, 25, 30]), I = 1, n = Math.round((minutes * 60 * I) / per);
          return {
            question: `Hail and crystals part about 1 coulomb each second in a storm cell. Each flash uses up ${per} coulombs. How long does it take until the cell is ready for the next flash, and what does that say about the machine inside?`,
            right: [`About ${per} seconds. The parting goes on all the time, like a pump`, `${per} coulombs at 1 coulomb a second take ${per} seconds. In ${minutes} minutes that is enough for about ${n} flashes.`],
            wrong: [["About an hour, for the cloud must first cool and freeze again", "The ice is there all the time. The cell lives only for about an hour, and it flashes many times in it.", "one-part-only"], ["No time at all, because the field parts the charges at once", "The field pulls them together. Ice and wind have to part them, bit by bit, and that takes time.", "field-sorts"]],
            solution: ["A coulomb each second is an ampere. So the machine in the cloud works like a battery of 1 ampere.", `To gather ${per} coulombs it needs ${per} seconds.`, "Between the flashes the charge builds up steadily. Then the air breaks down, and it starts again."],
            sense: "Watch a storm at night: often one place in the cloud flashes again and again, a few times each minute.",
            because: "One ampere is also what is measured above storms as the current that goes up. The two numbers fit.",
          };
        },
        (r) => {
          const [change, result, why] = r.pick([
            ["hail kept the plus and the crystals the minus", "Minus on top, plus below, and flashes would bring plus down", "The heavy hail would then carry plus down. The ground under the storm would turn minus."],
            ["hail and crystals were equally heavy", "Hardly any charge would be parted", "Both would move together with the wind. They might still trade charge, but nothing would carry it to different places."],
            ["the air in the cloud did not rise at all", "Hail and crystals would soon all lie on the ground, and no charge would be parted", "Without the wind upward nothing keeps the crystals up, and no new drops freeze onto the hail."],
          ] as const);
          return {
            question: `Suppose ${change}. How would the storm look?`,
            right: [result, why],
            wrong: [["The same, because the field always ends up pointing down in the cloud", "The field follows from where the charges are. If they go to other places or stay together, the field is different.", "field-sorts"], ["The same, because every cloud has as much plus as minus", "That is true and does not help. What matters is where the two are.", "one-part-only"]],
            solution: ["Go through the machine step by step: what trades charge, what falls, what rises.", why, "The field and the lightning follow from where the charges end up."],
            sense: "The real storm needs all of it: two kinds of ice, a fixed sign when they part, and a strong wind upward.",
            because: "Sorting needs two things at once: a difference in charge and a difference in the way they move. Take one away, and nothing is sorted.",
          };
        },
      ],
    }),
  },
  {
    id: "flash-numbers", name: "The numbers of a flash",
    spot: "You are given seconds until the thunder, coulombs and volts, thousands of amperes and millionths of a second, or the steps of the leader.",
    teach: [
      "A friend at the far end of a sports field claps two boards together. You see it at once, and a moment later you hear it. Lightning and thunder are the same clap. Light needs a hundred-thousandth of a second for 3 kilometers, sound needs 9 seconds. So the seconds you count belong to the sound alone: 340 meters each.",
      "For the energy think of water that falls from a height. The coulombs are the water, the volts are the height, and the product is the work in joules. 20 coulombs through 90 million volts are 1,800 million joules. Because that is hard to picture, turn it into kilowatt-hours, 3.6 million joules each: 500, what a home uses in some weeks.",
      "For the charge of one stroke multiply amperes by seconds. 30,000 amperes sound enormous, but they last only about 80 millionths of a second. That makes 2.4 coulombs. A lamp of 1 ampere takes as much in 2.4 seconds. Lightning is violent because it is so quick, not because it is so much.",
    ],
    see: {
      demo: { plot: "stroke" },
      guess: "Set the time to fade to 70 µs. With a peak of 30 thousand amperes the charge is 2.3 coulombs. You double the peak. What happens to the charge? And what if you go back and double the time instead, to 140?",
      saw: "Both ways it is about twice as much: 4.7 coulombs with twice the current, 4.5 with twice the time. The charge is the area under the curve, and it grows with its height and with its length. It is a little more than peak times fading time, because the short rise at the start counts too.",
    },
    plan: [
      "Decide which product you need: speed × time, charge × voltage, or current × time.",
      "Turn everything into plain units first: µs is 10⁻⁶ s, a million volts is 10⁶ V.",
      "Multiply, and say what came out: meters, joules or coulombs.",
      "Turn it into the unit that is asked for: 1,000 m in a km, 3.6 million J in a kWh.",
    ],
    say: {
      ask: "You see a flash and hear the thunder 6 seconds later. How far away was it, and why can you leave the light out?",
      points: ["Flash and thunder are made at the same moment", "Light covers such a distance in a few millionths of a second", "Sound goes 340 meters in each second", "6 × 340 is about 2 kilometers"],
      model: "The flash and the thunder start together. Light is so fast that it crosses a few kilometers in about a hundred-thousandth of a second, so I see the flash practically at the moment it happens. The sound goes 340 meters in a second. In 6 seconds that is 6 times 340, about 2,000 meters. So it was about 2 kilometers away, which is near enough to go inside.",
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
            question: `A flash strikes a tower that is ${num(d)} km away from ${who}. How many seconds after the light does the thunder arrive? Sound goes 340 meters in a second.`,
            right: { value: t, why: `${num(d)} km are ${num(d * 1000)} m, and ${num(d * 1000)} / 340 = ${t} seconds.` },
            wrong: [
              { value: d / 340, why: "The distance is in kilometers and the speed in meters. Turn the kilometers into meters first.", mistake: "prefix-slip", work: [`${num(d)} / 340 = ${num(d / 340)}`] },
              { value: d, why: "You counted one second for each kilometer. Sound needs about three.", mistake: "one-rate", work: [`${num(d)} km, ${num(d)} seconds`] },
              { value: 340 / (d * 1000), why: "You divided the wrong way around. A longer way must take longer.", mistake: "upside-down", work: [`340 / ${num(d * 1000)} = ${num(340 / (d * 1000))}`] },
            ],
            typed: { unit: "s", hint: "How many meters is that? How many of them does sound make in one second?" },
            solution: ["The light arrives practically at once.", `${num(d)} km are ${num(d * 1000)} meters.`, `At 340 meters a second the sound needs ${num(d * 1000)} / 340 = ${t} seconds.`],
            sense: "Three seconds for each kilometer is a good rule.",
            proof: () => { let x = 0, s = 0; while (x < d * 1000 - 1e-6) { x += 0.34; s += 0.001; } return s; },
          } : {
            question: `${who} sees a flash and hears the thunder ${t} seconds later. How many kilometers away was it? Sound goes 340 meters in a second, and the light arrives at once.`,
            right: { value: d, why: `340 × ${t} = ${num(340 * t)} m, which is ${num(d)} km.` },
            wrong: [
              { value: 340 * t, why: "That is the distance in meters. The question asks for kilometers.", mistake: "stopped-early", work: [`340 × ${t} = ${num(340 * t)}`] },
              { value: t, why: "You counted a kilometer for each second. Sound needs about three seconds for it.", mistake: "one-rate", work: [`${t} seconds, ${t} km`] },
              { value: d / 2, why: "You halved it, as for an echo. But this sound goes only one way, from the flash to the ear.", mistake: "upside-down", work: [`340 × ${t} / 2 = ${num(170 * t)} m`] },
            ],
            typed: { unit: "km", hint: "How far does the sound get in this time? Then turn meters into kilometers." },
            solution: ["Flash and thunder start together, and the light takes no time worth counting.", `In ${t} seconds the sound goes 340 × ${t} = ${num(340 * t)} meters.`, `That is ${num(d)} km.`],
            sense: `Seconds divided by three: about ${num(t / 3, 2)} km. It fits. If you hear thunder at all, go inside.`,
            proof: () => { let x = 0; for (let i = 0; i < t * 1000; i++) x += 0.34; return x / 1000; },
          };
        }
        if (kind === 1) {
          const kA = r.pick([10, 15, 20, 25, 30, 40, 50, 60, 80, 100]), us = r.pick([50, 60, 80, 100, 120, 150]), Q = (kA * us) / 1000;
          return {
            question: `A stroke of lightning brings as much charge as ${num(kA * 1000)} amperes would in ${us} millionths of a second. How many coulombs is that?`,
            right: { value: Q, why: `Amperes are coulombs in each second: ${num(kA * 1000)} × ${num(us * 1e-6)} = ${num(Q)} C.` },
            wrong: [
              { value: Q * 1000, why: "Millionths are 10⁻⁶. You took them for thousandths.", mistake: "prefix-slip", work: [`${num(kA * 1000)} × ${num(us / 1000)} = ${num(Q * 1000)}`] },
              { value: kA * 1000, why: "That is what one whole second of this current would bring. The stroke is over long before that.", mistake: "one-part-only", work: [`${num(kA * 1000)} coulombs each second`] },
              { value: kA / us, why: "You divided. A longer stroke must bring more charge.", mistake: "upside-down", work: [`${kA} / ${us} = ${num(kA / us)}`] },
            ],
            typed: { unit: "C", hint: "An ampere is a coulomb in each second. How many seconds are there?" },
            solution: [`${num(kA * 1000)} amperes are ${num(kA * 1000)} coulombs in each second.`, `${us} millionths of a second are ${num(us * 1e-6)} s.`, `${num(kA * 1000)} × ${num(us * 1e-6)} = ${many(Q, "coulomb")}.`],
            sense: `A lamp of 1 ampere takes as much in ${many(Q, "second")}. The lightning is only quicker.`,
            proof: () => area((t) => kA * 1000 * Math.exp(-t / (us * 1e-6)), 0, us * 1e-6 * 25, 4000),
          };
        }
        const q = r.pick([5, 10, 15, 20, 25, 30]), MV = r.pick([20, 30, 40, 50, 60, 80, 90, 100, 120, 150]);
        return {
          question: `A flash moves ${q} coulombs through ${MV} million volts. How many million joules of work is that?`,
          right: { value: q * MV, why: `A volt is a joule for each coulomb: ${q} × ${MV} million = ${num(q * MV)} million joules.` },
          wrong: [
            { value: MV / q, why: "You divided. More charge through the same voltage must be more work.", mistake: "upside-down", work: [`${MV} / ${q} = ${num(MV / q)}`] },
            { value: MV, why: `That is the work for one coulomb. There are ${q} of them.`, mistake: "volts-are-enough", work: [`${MV} million volts, ${MV} million joules`] },
            { value: (q * MV) / 3.6, why: "That is the energy in kilowatt-hours. The question asks for joules.", mistake: "stopped-early", work: [`${num(q * MV)} / 3.6 = ${num((q * MV) / 3.6)} kWh`] },
          ],
          typed: { unit: "million J", hint: "What does one coulomb give when it goes through one volt?" },
          solution: ["A volt is a joule of work for each coulomb.", `One coulomb through ${MV} million volts gives ${MV} million joules.`, `${q} coulombs give ${q} × ${MV} = ${num(q * MV)} million joules.`],
          sense: `A liter of gasoline holds about 30 million joules, so this is like ${num((q * MV) / 30, 2)} liters.`,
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
              { value: q * MV, why: "That is the energy in millions of joules. A kilowatt-hour has 3.6 of these.", mistake: "stopped-early", work: [`${q} × ${MV} = ${num(q * MV)}`] },
              { value: q * MV * 3.6, why: "You multiplied by 3.6. A kilowatt-hour is larger than a million joules, so there are fewer of them.", mistake: "upside-down", work: [`${num(q * MV)} × 3.6 = ${num(q * MV * 3.6)}`] },
              { value: MV / 3.6, why: `You left the ${q} coulombs out. Volts alone say only what one coulomb brings.`, mistake: "volts-are-enough", work: [`${MV} / 3.6 = ${num(MV / 3.6)}`] },
            ],
            typed: { unit: "kWh", hint: "Charge times voltage gives joules. How many times do 3.6 million joules go into that?" },
            solution: [`Charge times voltage: ${q} × ${MV} million = ${num(q * MV)} million joules.`, "A kilowatt-hour is 3.6 million joules.", `${num(q * MV)} / 3.6 = ${num(kWh)} kilowatt-hours.`],
            sense: `A home uses 10 to 30 kilowatt-hours a day, so this would last ${num(kWh / 30, 2)} to ${num(kWh / 10, 2)} days. But most of it heats the air along the way.`,
            proof: () => { let J = 0; for (let i = 0; i < 1000; i++) J += (q / 1000) * MV * 1e6; return J / (1000 * 3600); },
          };
        }
        if (kind === 1) {
          const km = r.pick([2, 3, 4, 5, 6, 8]), step = r.pick([40, 50, 60, 80, 100]), rest = r.pick([40, 50, 60, 80]), n = (km * 1000) / step, ms = (n * rest) / 1000;
          if (!Number.isInteger(n) || ms === 1) return null;
          return {
            question: `A leader comes down from ${km} km in steps of ${step} m. After each step it rests for ${rest} millionths of a second. The steps themselves are so quick that you may leave them out. How many thousandths of a second does it need?`,
            right: { value: ms, why: `${num(km * 1000)} / ${step} = ${n} steps, each with a rest of ${rest} millionths: ${num(n * rest)} millionths, or ${num(ms)} thousandths of a second.` },
            wrong: [
              { value: n * rest, why: "That is right in millionths of a second. The question asks for thousandths.", mistake: "stopped-early", work: [`${n} × ${rest} = ${num(n * rest)}`] },
              { value: rest / 1000, why: `That is one rest. There are ${n} of them on the way down.`, mistake: "one-part-only", work: [`${rest} millionths of a second`] },
              { value: ms * 10, why: "A power of ten got lost. A thousandth has a thousand millionths.", mistake: "prefix-slip", work: [`${num(n * rest)} / 100 = ${num(ms * 10)}`] },
              { value: (km * rest) / 1000, why: `You counted one rest for each kilometer. A kilometer has ${num(1000 / step)} steps.`, mistake: "one-part-only", work: [`${km} × ${rest} = ${km * rest}`] },
            ],
            typed: { unit: "thousandths of a second", hint: "How many steps are there? How long do all the rests take together?" },
            solution: [`${km} km are ${num(km * 1000)} m, so there are ${num(km * 1000)} / ${step} = ${n} steps.`, `The rests take ${n} × ${rest} = ${num(n * rest)} millionths of a second.`, `That is ${num(ms)} thousandths of a second.`],
            sense: "The return stroke covers the same way in less than a ten-thousandth of a second. So the leader is slow beside it, and yet too quick for the eye.",
            proof: () => { let z = km * 1000, t = 0; while (z > 1e-6) { z -= step; t += rest; } return t / 1000; },
          };
        }
        const c = r.pick([15, 20, 25, 30]), A = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), n = r.pick([5, 8, 10, 12, 20, 40]), min = (n * c) / A / 60;
        return {
          question: `Falling hail and rising air part charge in a storm at ${num(A)} ${A === 1 ? "ampere" : "amperes"}. Each flash uses up ${c} coulombs. How many minutes must the storm work for ${n} flashes?`,
          right: { value: min, why: `${n} flashes need ${n} × ${c} = ${num(n * c)} coulombs. At ${num(A)} ${A === 1 ? "coulomb" : "coulombs"} a second that takes ${num((n * c) / A)} seconds, or ${many(min, "minute")}.` },
          wrong: [
            { value: (n * c) / A, why: "That is the time in seconds.", mistake: "stopped-early", work: [`${num(n * c)} / ${num(A)} = ${num((n * c) / A)} s`] },
            { value: c / A / 60, why: `That is enough for one flash. The storm makes ${n}.`, mistake: "one-part-only", work: [`${c} / ${num(A)} = ${num(c / A)} s`] },
            { value: (n * c * A) / 60, why: "You multiplied by the current. A stronger current must be done sooner.", mistake: "upside-down", work: [`${num(n * c)} × ${num(A)} = ${num(n * c * A)}`] },
          ],
          typed: { unit: "min", hint: "How many coulombs are needed in all? An ampere is a coulomb in each second." },
          solution: [`${n} flashes use up ${n} × ${c} = ${num(n * c)} coulombs.`, `${num(A)} ${A === 1 ? "ampere brings 1 coulomb" : `amperes bring ${num(A)} coulombs`} in each second, so it takes ${num(n * c)} / ${num(A)} = ${num((n * c) / A)} seconds.`, `Divided by 60 that is ${many(min, "minute")}.`],
          sense: "A cell lives for about an hour. In that time it can make a hundred flashes or so.",
          proof: () => { let q = 0, s = 0; while (q < n * c - 1e-9) { q += A * 0.05; s += 0.05; } return s / 60; },
        };
      }
      if (r.chance(0.8)) {
        const t1 = r.pick([15, 18, 20, 21, 24, 27, 30]), t2 = r.pick([3, 6, 9, 10, 12]), min = r.pick([5, 6, 8, 10, 12, 15]), near = (0.34 * (t1 - t2)), v = near / (min / 60), eta = (0.34 * t2) / (near / min), ask = r.chance(0.5);
        if (v < 12 || v > 75 || t1 - t2 < 6) return null;
        return {
          question: `${who} counts ${t1} seconds between a flash and its thunder. ${min} minutes later it is only ${t2} seconds. Suppose the storm comes straight on and always flashes in its middle. ${ask ? "How fast does it move, in km/h?" : "In how many more minutes will it be overhead?"} Sound goes 340 meters in a second.`,
          right: ask ? { value: v, why: `It has come from ${num(0.34 * t1)} to ${num(0.34 * t2)} km, so ${num(near)} km in ${min} minutes. In an hour that is ${num(v)} km.` } : { value: eta, why: `In ${min} minutes it has come ${num(near)} km nearer. For the last ${num(0.34 * t2)} km it needs ${many(eta, "minute")}.` },
          wrong: ask ? [
            { value: (0.34 * t1) / (min / 60), why: `You used the whole first distance. In the ${min} minutes it has not come all the way. ${num(0.34 * t2)} km are left.`, mistake: "one-part-only", work: [`${num(0.34 * t1)} km in ${min} minutes`, `${num(0.34 * t1)} × ${num(60 / min)} = ${num((0.34 * t1) / (min / 60))} km/h`] },
            { value: near, why: "That is how far it has come, in kilometers. How far would it get in an hour?", mistake: "stopped-early", work: [`${num(0.34 * t1)} − ${num(0.34 * t2)} = ${num(near)} km`] },
            { value: near / min, why: "That is kilometers in each minute. An hour has 60 of them.", mistake: "stopped-early", work: [`${num(near)} / ${min} = ${num(near / min)}`] },
          ] : [
            { value: (0.34 * t2) / ((0.34 * t1) / min), why: `You used the whole first distance as the way of ${min} minutes. It has come only ${num(near)} km nearer.`, mistake: "one-part-only", work: [`${num(0.34 * t1)} km in ${min} minutes`, `${num(0.34 * t2)} / ${num(0.34 * t1)} × ${min} = ${num((0.34 * t2) / ((0.34 * t1) / min))}`] },
            { value: min, why: "That would be right if it had come exactly half of the way. Compare the way it has come with the way that is left.", mistake: "one-rate", work: [`Another ${min} minutes`] },
            { value: eta + min, why: "That is counted from the first flash. The question asks from the second one on.", mistake: "stopped-early", work: [`${num(eta)} + ${min} = ${num(eta + min)}`] },
          ],
          typed: { unit: ask ? "km/h" : "min", hint: "Turn both counts into kilometers. How much nearer has it come, and in what time?" },
          solution: [
            `First distance: 340 × ${t1} = ${num(340 * t1)} m, or ${num(0.34 * t1)} km. Second: 340 × ${t2} = ${num(340 * t2)} m, or ${num(0.34 * t2)} km.`,
            `It has come ${num(near)} km nearer in ${min} minutes.`,
            ask ? `An hour has ${num(60 / min)} times ${min} minutes: ${num(near)} × ${num(60 / min)} = ${num(v)} km/h.` : `That is ${fine(near / min)} km in each minute. For ${num(0.34 * t2)} km it needs ${num(0.34 * t2)} / ${fine(near / min)} = ${many(eta, "minute")}.`,
          ],
          sense: "Storms move at 20 to 60 km/h. But a flash can strike many kilometers from the middle of a storm, so go inside at the first thunder.",
          proof: () => { const at = (s: number) => t1 - ((t1 - t2) * s) / (min * 60); let s = min * 60; if (ask) return ((at(0) - at(3600)) * 340) / 1000; while (at(s) > 0) s += 0.1; return (s - min * 60) / 60; },
        };
      }
      const kg = r.pick([100, 200, 300, 400, 500]), n = r.pick([50, 100, 200, 300, 400]), q = r.pick([10, 15, 20, 30]), MV = r.pick([50, 60, 80, 90, 100]), heat = kg * 1e6 * 2.5e6, flash = q * MV * 1e6, share = (100 * n * flash) / heat;
      return {
        question: `In a storm cell ${kg} million kilograms of vapor condense. Each kilogram gives back 2.5 million joules. In the same time the cell makes ${n} flashes, each with ${q} coulombs through ${MV} million volts. What percent of the heat turns into lightning?`,
        right: { value: share, why: `The heat is ${num(heat)} J. The flashes use ${n} × ${num(flash)} = ${num(n * flash)} J. That is ${num(share)} percent.` },
        wrong: [
          { value: share / n, why: `That is a single flash. The cell makes ${n}.`, mistake: "one-part-only", work: [`${num(flash)} / ${num(heat)} × 100 = ${num(share / n)}`] },
          { value: share / 100, why: "That is the share as a fraction. In percent it is a hundred times that number.", mistake: "stopped-early", work: [`${num(n * flash)} / ${num(heat)} = ${num(share / 100)}`] },
          { value: (100 * n * MV * 1e6) / heat, why: `You left the ${q} coulombs out. Volts alone are not yet energy.`, mistake: "volts-are-enough", work: [`${n} × ${num(MV * 1e6)} = ${num(n * MV * 1e6)}`, `${num(n * MV * 1e6)} / ${num(heat)} × 100 = ${num((100 * n * MV * 1e6) / heat)}`] },
        ],
        typed: { unit: "%", hint: "Work out both energies in joules: kilograms times heat, and flashes times charge times voltage. Then divide." },
        solution: [
          `Heat: ${kg} × 10⁶ × 2.5 × 10⁶ = ${num(heat)} J.`,
          `One flash: ${q} × ${MV} × 10⁶ = ${num(flash)} J. All ${n}: ${num(n * flash)} J.`,
          `${num(n * flash)} / ${num(heat)} = ${num(share / 100)}, which is ${num(share)} percent.`,
        ],
        sense: "The storm is a huge heat engine, and lightning is only a by-product. Nearly all the rest goes into wind and into warming the air high up.",
        proof: () => { let J = 0; for (let i = 0; i < n; i++) J += q * MV * 1e6; const grams = kg * 1e9; return (100 * J) / (grams * 2500); },
      };
    },
  },
  {
    id: "high-points", name: "The way of a flash, and how to be safe", concept: true,
    spot: "The question is what comes first in a flash, which way the light runs, why it strikes high points, or where you are safe.",
    teach: [
      "Think of a crowded hall with one locked door at the bottom of the stairs. Somebody drills a way through to the door, slowly, a bit at a time: that is the leader, faint, coming down in steps and filled with minus charge. At the last moment someone outside opens the door from the other side: that is the spark that rises from the ground.",
      "Now the way is open. Those nearest to the door run out first, then those behind them, then those farther up. Everybody runs down and out. But the place where people begin to run moves up the stairs. The light of lightning sits where the charge begins to rush, so the bright return stroke climbs.",
      "Why does the rising spark start at high points? A mast or a tree carries the zero of the ground up with it, and above its tip many volts are packed into a short way. There the air gives way first.",
      "For your safety follow the current to its end. A good thick wire leads it into the earth. A tree does it badly, so the current jumps over to you or runs through the ground under your feet. In a car or a house it goes around you.",
    ],
    see: {
      demo: { plot: "sharpball" },
      guess: "Think of the ball as the tip of a rod that differs by 30,000 volts from the air around it. At which radius does the air start to break down? And if the voltage is 60,000?",
      saw: "Under 10 mm at 30,000 volts, under 20 mm at 60,000. The field at the tip is the voltage divided by the radius, so a thin tip gives way long before a broad one, and any tip gives way more easily when it reaches higher into the storm's voltage.",
    },
    plan: [
      "Tell it as a story in time: faint leader down in steps, spark up to meet it, bright stroke up.",
      "Keep apart what moves and where the moving starts: the charge goes down, the glow climbs.",
      "For where it strikes: which point is highest and joined to the ground?",
      "For your safety follow the current after the strike. Metal around you is good. Trees, open ground and long steps are bad.",
    ],
    say: {
      ask: "Why is a lightning rod joined to the ground by a thick wire? Would the rod alone not be enough?",
      points: ["The rod offers a high point where the flash can strike", "Then tens of thousands of amperes must get into the earth", "The thick wire gives them an easy way past the house", "Without it they would find their own way, through the walls"],
      model: "The rod only decides where the flash strikes. After that some thirty thousand amperes have to go somewhere, namely into the earth. If a thick wire leads there, they take it and pass the house on the outside. Without the wire they would jump through wood, brick and water pipes, and heat them so much that things burst and burn. Besides, a rod that is not joined to the ground would not even have the zero of the ground at its tip.",
    },
    step: "The return stroke",
    make: fromCases({
      1: [
        (r) => {
          const [place, good, bad] = r.pick([["on a golf course with a few tall trees and a parked car", "Into the car, with the windows shut", "Under the tallest tree"], ["on a farm road with a lone oak, a ditch and a truck with a closed cab", "Into the cab of the truck, with the windows shut", "Under the oak"], ["on a beach with a wooden sunshade and a brick house nearby", "Into the house", "Under the sunshade"], ["at a sports field with a tall flagpole and a bus", "Into the bus", "Beside the flagpole"]] as const);
          return {
            question: `A thunderstorm surprises you ${place}. Where do you go?`,
            right: [good, "There metal or walls lead the current around you into the ground."],
            wrong: [[bad, "It may well be struck, and then the current jumps over to you or reaches you through the ground.", "only-where-it-strikes"], ["Lie down flat in the open", "You are low then, but the current that spreads in the ground has your whole length to act along.", "only-where-it-strikes"]],
            solution: ["Do not only ask where lightning strikes. Ask where the current goes after that.", `${bad} the current would pass close to you. It can jump over, or reach you through the ground.`, `${good}: there the current stays outside.`],
            sense: "If nothing of the kind is near, keep away from single trees and poles, and crouch with your feet close together. But that is only the last resort. The real safety is to go inside at the first thunder.",
            because: "Cars are struck every year, and the people in them are nearly always unhurt. Under trees people die every year.",
          };
        },
        (r) => {
          const [frame, sees] = r.pick([["A very fast camera films a flash to the ground. After the faint leader has come down", "the bright light"], ["The film of a flash is played ten thousand times slower. The leader has just touched the ground", "the brightness"], ["In a slow film you see a dim line reach the ground in steps, and then", "the bright front"]] as const);
          return {
            question: `${frame}${frame.endsWith("then") ? "" : ","} ${sees} appears. Which way does it run?`,
            right: ["From the ground up to the cloud", "The charge at the bottom of the channel runs out first, then that above it. Where it begins to rush, the air lights up."],
            wrong: [["From the cloud down to the ground", "The leader did that before, slowly and faintly. The bright stroke begins at the bottom.", "glow-is-charge"], ["From both ends, to meet in the middle", "The way is open at the bottom only. The upper end does not know about it yet.", "glow-is-charge"]],
            solution: ["The channel is full of minus charge, like a pipe full of sand.", "It is opened at the bottom. There the charge begins to rush out.", "Then the charge above it follows, and so on. The bright front climbs, though the charge itself runs down."],
            sense: "It climbs at about a third of the speed of light. The whole way takes less than a ten-thousandth of a second.",
            because: "The news that the way is open can only travel from the place where it was opened. That is the ground.",
          };
        },
        (r) => {
          const [thing, tip] = r.pick([["a church tower with a metal cross", "the cross"], ["a sailing boat with a metal mast", "the top of the mast"], ["a crane on a building site", "the tip of its arm"], ["a lone tree on a hill", "its highest branches"], ["a wind turbine", "the tip of a blade"]] as const);
          return {
            question: `Lightning often strikes ${thing}. Why there?`,
            right: ["The field is strongest at a high tip that is joined to the ground", `${capital(tip)} ${tip.endsWith("s") && !tip.endsWith("ss") ? "carry" : "carries"} the zero of the ground up. Many volts are packed into a short way above, and there the spark starts that meets the leader.`],
            wrong: [["Metal and wood attract the charge of the cloud from far away", "The leader comes down without knowing what stands below. Only for the last hundred meters or so do the high points matter.", "handy-cause"], ["Up there the voltage is highest, since the voltage grows with height", "The air has a high voltage at that height. But the tip is joined to the ground and is at zero. That is just why the field above it is so strong.", "post-voltage"]],
            solution: ["The surfaces of equal voltage cannot go through a conductor that stands on the ground. They bend up over it.", "Above the tip they are crowded together, so the field is strong there.", "The air breaks down there first. A spark rises and meets the leader."],
            sense: "A lightning rod uses this. It offers the highest tip and a good way down.",
            because: "Put a much higher metal mast right beside it, and the mast is struck instead, though the old tip is still made of the same stuff. So the height decides, not the material.",
          };
        },
        (r) => {
          const first = r.chance(0.5);
          return {
            question: first ? "What is the very first part of an ordinary flash from cloud to ground?" : "What makes the thunder?",
            right: first ? ["A faint leader that comes down in steps of about 50 meters", "It splits the air into ions and fills the channel with minus charge. The bright part comes only when it meets the ground."] : ["The air in the channel gets so hot at once that it bursts outward", "It reaches some 30,000 degrees before it has time to swell. So the pressure jumps, and a strong push runs through the air."],
            wrong: first ? [["A bright stroke that shoots down from the cloud", "The bright stroke is the last part, and it climbs. Before that there must be a channel.", "glow-is-charge"], ["A spark that rises from a high point to the cloud", "Such a spark comes to meet the leader, but only for the last stretch. From very tall towers a flash can indeed begin this way, but that is rare.", "one-part-only"]] : [["Two clouds that bump into each other", "Clouds are mist. They pass into each other without a sound.", "handy-cause"], ["The light itself, which reaches the ear later than the eye", "Light makes no sound, and it arrives first. What comes later is the push of the air, at 340 meters a second.", "handy-cause"]],
            solution: first ? ["Air is an insulator, so first a way has to be made.", "The strong field at the tip of the leader breaks the air down, step after step.", "Near the ground a spark rises to meet it. Then the way is open, and the bright stroke follows."] : ["For a moment tens of thousands of amperes flow through a channel a few centimeters wide.", "The air gets hotter in some millionths of a second than it can move aside.", "So it bursts outward, and you hear that as thunder."],
            sense: first ? "It takes some thousandths of a second. The eye sees only the bright part." : "Near by it is a crack. From far away it rumbles.",
            because: first ? "The bright stroke needs charge that waits all along the channel. Something must have put it there before." : "Any quick heating does the same. A spark in a laboratory snaps in just this way.",
          };
        },
      ],
      2: [
        (r) => {
          const [animal, it, long] = r.pick([["A cow", "the cow", "a cow's front and hind legs are more than a meter apart"], ["A horse", "the horse", "a horse's front and hind legs are more than a meter apart"], ["A person with legs spread wide", "the one with the wide legs", "with the legs spread wide the feet are a meter apart"]] as const), who = r.pick(PEOPLE);
          return {
            question: `Lightning strikes a tree. ${animal} stands 10 m from it, and ${who} crouches at the same distance with both feet close together. Why is it more dangerous for ${it}?`,
            right: ["The voltage in the ground falls with distance, and wide feet catch more of it", `The current spreads out in the ground. Between two points of it there is a voltage, and ${long}.`],
            wrong: [["It stands higher, so it is struck as well", "The flash has struck the tree already. What comes now comes through the ground.", "only-where-it-strikes"], ["Both are in the same danger, since they are equally far away", "The distance is the same, but the voltage between the feet is not.", "one-part-only"]],
            solution: ["The current has to get into the earth. It runs out from the tree in all directions.", "Earth is a poor conductor, so it takes a strong field to drive this current. The voltage falls with every meter away from the tree.", `Someone whose feet are far apart joins two places of different voltage: ${long}. A current goes up one leg and down another.`],
            sense: "That is why the advice is to keep the feet together and not to lie down.",
            because: "Whoever stands on one leg joins no two places at all and gets nothing through the ground.",
          };
        },
        (r) => {
          const [thing, inside] = r.pick([["a car with a metal body", "the people in it"], ["an airplane", "the passengers"], ["a train car", "the travelers"], ["a metal cable car", "the skiers inside"]] as const);
          return {
            question: `Lightning strikes ${thing}, and ${inside} are unhurt. Why?`,
            right: ["The metal all around carries the current past them", "The current stays in the outer skin and leaves again on the other side. Inside a metal shell there is hardly any field."],
            wrong: [["The rubber or the air around it keeps the lightning off", "Lightning has just come through kilometers of air. A few centimeters of rubber do not stop it.", "handy-cause"], ["Lightning strikes only things that stand on the ground", "Airplanes are struck about once a year, high above the ground. The current goes in at one end and out at the other.", "one-rate"]],
            solution: ["Follow the current. It arrives at one point of the metal skin.", "Metal is by far the best way, so the current stays in it and runs around the space inside.", `It leaves at another point. ${capital(inside)} are not a part of its way.`],
            sense: "Keep the windows shut and do not touch the metal frame, and a car is one of the safest places outdoors.",
            because: "A convertible with a cloth roof has the same tires, and it is not safe at all. So it is the metal around you that counts.",
          };
        },
        (r) => {
          const [fault, end] = r.pick([["the wire from its lightning rod to the ground is broken halfway down", "The current jumps from the broken end into the house"], ["someone has cut off the wire of its lightning rod to paint the wall", "The current looks for its own way through the house"], ["its lightning rod stands on a block of glass and is joined to nothing", "The rod is no help, and the current goes through the house"]] as const);
          return {
            question: `A house has a rod on its roof, but ${fault}. What happens in a strike?`,
            right: [end, "The rod only chooses the place. What protects is the thick wire that leads the current into the earth."],
            wrong: [["The rod still protects, because it draws the charge out of the cloud", "A rod does not empty a cloud. It offers a place to strike, and then the current needs a way down.", "handy-cause"], ["Lightning will not strike there any more, because the way is not closed", "It has jumped through kilometers of air. A gap of some meters does not hold it off.", "one-part-only"]],
            solution: ["A rod does two jobs. Its tip offers the highest point, and its wire leads the current away.", "Here the second job is not done.", "Tens of thousands of amperes still have to get into the earth. They go through walls, pipes and wires, and heat them."],
            sense: "A bad lightning rod can be worse than none. That is why the wires are tested regularly.",
            because: "Where the current goes through damp wood or brick, the water in it boils in an instant and bursts it. That is what one finds in houses without a good wire.",
          };
        },
        (r) => {
          const [chain, start, they, one, all] = r.pick([["a long line of cars at a red light", "the light turns green", "The cars themselves", "one single car", "every car moves forward"], ["an upright pipe full of sand", "its lower end is opened", "The falling sand itself", "one grain of sand", "every grain moves down"], ["a line of people before a shop", "the door is opened", "The people themselves", "one person", "everyone in it moves forward"]] as const);
          return {
            question: `Compare the return stroke with ${chain}, at the moment when ${start}. What in this picture stands for the bright light that climbs?`,
            right: ["The place where the moving begins", `It runs back along the line, though ${all}.`],
            wrong: [[they, "That stands for the charge, which moves down and out. The light runs the other way.", "glow-is-charge"], ["Nothing. In the picture all move at the same moment", "They cannot. Each one has to wait until there is room before it.", "one-part-only"]],
            solution: ["The first in the line moves first, because the way is open there.", "Then the next one has room, and so on. So the start of the motion runs backward.", "In the lightning channel the air lights up where the charge starts to rush. So the light climbs while the charge flows down."],
            sense: "Each electron moves only a short way. The front climbs several kilometers.",
            because: `Watch ${one} only. It never moves backward, and yet the stir reaches the far end of the line.`,
          };
        },
        (r) => {
          const n = r.pick([3, 4, 5]);
          return {
            question: `In one flash you see the light flicker ${n} times within half a second. What happens there?`,
            right: ["New leaders run down the old channel, each followed by a new bright stroke", "The channel is still hot and full of ions. So the way is prepared, and charge from other parts of the cloud uses it again."],
            wrong: [["The same charge runs up and down several times", "Each stroke takes its charge from another part of the cloud and brings it down. It does not come back up.", "glow-is-charge"], [`It has struck ${n} different places, because lightning never strikes one place twice`, "Most flashes to the ground strike the same place several times. That is just what the flicker is.", "handy-cause"]],
            solution: ["After the first stroke the channel stays hot for a while, and there are still ions in it.", "A new leader runs down it, this time without steps, since the way is ready.", `Then another return stroke follows. ${n} times in all makes the flicker.`],
            sense: "Three or four strokes are usual. More than twenty have been counted.",
            because: "If you move a camera sideways during the flash, the strokes appear side by side, and all of them have the same crooked shape.",
          };
        },
      ],
      3: [
        (r) => {
          const [a, noun, b] = r.pick([[400, "skyscraper", "a skyscraper of 400 meters"], [500, "television tower", "a television tower of 500 meters"], [300, "iron tower", "an iron tower of 300 meters"], [350, "radio mast", "a radio mast of 350 meters"]] as const);
          return {
            question: `At the top of ${b} many flashes begin at the tip and go up into the cloud. A small house nearby is never the start of one. What makes the difference?`,
            right: [`The ${noun} carries the zero of the ground so high that the field at its tip breaks the air by itself`, `The higher the tip, the more volts it stands out from the air around it. A house of a few meters does not come near that.`],
            wrong: [[`The ${noun} has the high voltage of the clouds, and the house has not`, `Both are at zero, from the bottom to the top. The air around the top of the ${noun} is at a high voltage, and that is why the field is so strong there.`, "post-voltage"], ["A small house cannot carry the large current of a flash, so none begins there", "The current comes after the breakdown. First the field at the tip must be strong enough to start a leader.", "handy-cause"]],
            solution: [`Under a storm the field may be 10,000 volts per meter. At ${a} m the air alone would be at ${num(a / 100)} million volts.`, `The ${noun} is at zero up to its tip. So all these volts lie between the tip and the air close around it.`, "That is enough to start a leader from the tip, long before one from the cloud arrives.", "A house of 8 m stands out by only 80,000 volts. There the air holds."],
            sense: "Such flashes branch upward, so on a photograph you can tell them from the ordinary ones.",
            because: "Compare photographs: ordinary flashes are forked downward, like roots. Those from tall towers are forked upward, like a tree. The forks show which way the leader went.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), m = r.pick([2, 3, 4]);
          return {
            question: `${who} stands ${m} m from a tall tree and says: \"I am safe here. The tree will be struck, not I.\" What is right about this, and what is wrong?`,
            right: ["The tree is likely to be struck, but the current can jump over or come through the ground", "The first half is good thinking. It stops too early, for the current does not end in the trunk."],
            wrong: [["All of it is right, for a flash takes only one way", "It takes many at once, wherever it finds a way into the earth. A person near the trunk is one of them.", "only-where-it-strikes"], ["All of it is wrong, for trees do not conduct and are never struck", "They conduct badly, but they do, and they are struck very often. Many old trees have a long scar.", "one-part-only"]],
            solution: ["A tall tree is a high point, so a spark can start from it and meet the leader.", "Then the current runs down the trunk. Wood is a bad wire, so there is a high voltage along it.", `A person ${m} m away may be the easier way for the last stretch. And the voltage in the ground is largest close to the tree.`, "So being near something tall is just the wrong place."],
            sense: "Keep a distance of at least twice the height of a single tree, or better, go into a car or a house.",
            because: "Look at a struck tree: the bark is blown off along the trunk, because the sap boiled. So much heat shows how hard it is for the current to get down.",
          };
        },
        (r) => {
          const [far, near] = r.pick([["6 km", "2 km"], ["8 km", "3 km"], ["5 km", "1 km"]] as const);
          return {
            question: `A flash is ${far} long. Its upper end is ${far} away from you, and its lower end ${near}. The light is over in an instant, but the thunder rolls for many seconds. Why?`,
            right: ["The sound of the nearer parts arrives first, that of the farther parts later", "The whole channel bursts at practically the same moment. But the way to your ear is of different length for each part."],
            wrong: [["The flash itself goes on for so long, only too faint to see", "The strokes are over in less than a second. It is the sound that takes so long to arrive.", "handy-cause"], ["The bright stroke climbs, so the upper parts make their sound seconds later", "It does climb, but in less than a ten-thousandth of a second. That is far too short to make a difference to the ear.", "handy-cause"]],
            solution: ["All parts of the channel heat up at practically the same moment.", "Sound goes 340 meters in a second.", `From ${near} away it needs about ${num(parseInt(near) * 3)} seconds, from ${far} about ${num(parseInt(far) * 3)}. So it keeps arriving for about ${num((parseInt(far) - parseInt(near)) * 3)} seconds.`],
            sense: "From the length of the rumble you can even tell how long the flash was, at least along your line of sight.",
            because: "Close to a flash that stands upright you hear one hard crack, because then all of the lower part is about equally far away.",
          };
        },
        (r) => {
          const [what, not] = r.pick([["how a flash starts, since the fields measured in clouds are several times too weak to break down plain air", "Nobody has yet seen a field strong enough"], ["why the leader comes down in steps", "The steps are filmed, but no one can explain them fully"], ["why hail keeps the minus when it bumps into a crystal", "It is measured in cold rooms, but the reason is not settled"]] as const);
          return {
            question: `A book says: \"Science knows everything about lightning.\" You know that it is still an open question ${what}. What is the best way to put it?`,
            right: ["Much is well measured and understood, and some steps are still open", `${not}. That does not make the rest uncertain.`],
            wrong: [["Then nothing about lightning is certain", "The leader, the climbing stroke and the charges in the cloud have been measured many times. One open step does not undo that.", "one-part-only"], ["There must be an answer, so we may take the likeliest one as known", "A likely idea is not yet a tested one. Several ideas about this were given up when someone measured.", "handy-cause"]],
            solution: ["Sort what you know into three heaps: measured, explained, and open.", "The charges in the cloud, the leader in steps and the climbing stroke are measured.", `Still open is ${what}.`, "To say which is which is a part of knowing it."],
            sense: "Ball lightning is on the open heap too. Many people have told of it, and nobody can explain it.",
            because: "People built good lightning rods long before anyone knew how a flash starts. What is known can be used, with the open parts marked as open.",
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
      idea: "volts-in-air", level: 1, options: [{ mistake: "volts-are-enough", work: ["500 volts is more than a wall socket has", "So it is enough for a lamp"] }, { mistake: "volts-are-enough", work: ["In dry air the charge does not leak away", "So then the 500 volts are there to use"] }, null],
      solution: ["A lamp needs power, and power is volts times amperes. The volts are there. What about the amperes?", "All that can carry charge in the air are a few ions. Through each square meter they bring some millionths of a millionth of an ampere.", "As soon as you connect a wire, its charge would have to come from these ions, and they are far too few. The wire takes the voltage of the ground, and the 500 volts are gone.", "Dry or damp makes no difference that would help. Good insulation means even less current."],
      sense: "A small lamp needs about a hundredth of an ampere. To gather that from the air you would need thousands of square kilometers.",
    },
    // Fair-weather air has about 100 volts per meter. Over open ground, how many volts 30 m up?
    kjh2bt: {
      idea: "volts-in-air", level: 1,
      typed: [
        { value: 3.33, why: "You divided. But the higher you go, the higher the voltage must be.", mistake: "upside-down", work: ["100 / 30 = 3.33 V"] },
        { value: 100, why: "That is what one meter brings. There are 30 of them.", mistake: "one-part-only", work: ["100 volts for each meter"] },
        { value: 300, why: "A zero got lost on the way. 100 times 30 is 3,000.", mistake: "prefix-slip", work: ["100 × 30 was taken as 300"] },
      ],
      solution: ["100 volts per meter means that each meter of height adds 100 volts.", "Near the ground the field hardly changes over a few dozen meters, so all the meters bring the same.", "30 meters bring 30 × 100 = 3,000 volts."],
      sense: "It sounds dangerous. But a mast of 30 m that stands there would be at zero, and the air could hardly deliver any charge.",
    },
    // The same small current flows down through every level of the air. Why is the field weaker high up?
    "1tq7lmp": {
      idea: "same-current", level: 2, options: [null, { mistake: "far-is-weak", work: ["Farther from a charge the field is weaker", "The ground is farther away up there"] }, { mistake: "handy-cause" }],
      solution: ["Start from what is the same at every height: the current. If more came in than went out anywhere, charge would pile up there.", "The current is how well the air conducts, times the field.", "High up there are more ions, and in the thin air they fly farther between bumps. So the air conducts better.", "Then a weaker field is enough for the same current."],
      sense: "By distance alone the field would lose only 0.3 percent in 10 kilometers. It loses about 97 percent.",
    },
    // On a smoky morning the lowest layer of air conducts only half as well as usual.
    "1aj5m58": {
      idea: "same-current", level: 2, options: [{ mistake: "bad-air-weak-field", work: ["Half as many quick ions", "So half of everything"] }, null, { mistake: "one-rate", work: ["The voltage above has not changed", "So the field has not changed either"] }],
      solution: ["At the first moment only half of the current gets through the smoke.", "But from the clean air above, plus ions arrive as before. More come than leave, so they pile up on top of the smoke.", "The pile pushes the ions in the smoke down harder. The field there grows until as much leaves as arrives.", "The smoke conducts half as well, so it needs about twice the field."],
      sense: "It is about double and not exactly, because the clean layer above has to give up a little of its voltage. That layer is thick, so it hardly shows.",
    },
    // The Earth's surface is 5.1 × 10¹⁴ square meters. If 1,800 amperes come down all over it, how many picoamperes per square meter?
    "1oouyh": {
      idea: "leaking-battery", level: 1,
      typed: [
        { value: 0.283, why: "You divided the area by the current. More current must give more for each square meter, not less.", mistake: "upside-down", work: ["5.1 / 18 = 0.283"] },
        { value: 3530, why: "You counted in femtoamperes, thousandths of a pico. 10⁻¹² is a pico.", mistake: "prefix-slip", work: ["1,800 / (5.1 × 10¹⁴) = 3,530 × 10⁻¹⁵"] },
        { value: 9180, why: "You multiplied 1,800 by 5.1. Everybody shares the current, so divide.", mistake: "upside-down", work: ["1,800 × 5.1 = 9,180"] },
      ],
      solution: ["All the square meters share the 1,800 amperes, so divide.", "1,800 / (5.1 × 10¹⁴) = 353 × 10⁻¹⁴, which is 3.53 × 10⁻¹² A.", "10⁻¹² of an ampere is a picoampere, so it is 3.53 pA."],
      sense: "From the ions in the air the lesson counted 2.4 pA at one place. That is close, from a quite different side.",
    },
    // The ground holds 450,000 coulombs. At a steady 1,800 amperes, how many minutes until it is used up?
    "1qcila2": {
      idea: "leaking-battery", level: 1,
      typed: [
        { value: 250, why: "That is the time in seconds. The question asks for minutes.", mistake: "stopped-early", work: ["450,000 / 1,800 = 250 s"] },
        { value: 15000, why: "You multiplied by 60. A minute is longer than a second, so there are fewer minutes than seconds.", mistake: "upside-down", work: ["250 × 60 = 15,000"] },
        { value: 0.004, why: "You divided the wrong way around. Coulombs over amperes are seconds.", mistake: "upside-down", work: ["1,800 / 450,000 = 0.004"] },
      ],
      solution: ["1,800 amperes are 1,800 coulombs in each second.", "450,000 coulombs last 450,000 / 1,800 = 250 seconds.", "In minutes: 250 / 60 = 4.17."],
      sense: "In truth the current weakens as the charge gets less, so after this time 37 percent would still be there. But without a pump it would all be gone within the hour.",
    },
    // What does it tell us that the peak comes at one moment for the whole Earth?
    h1hadr: {
      idea: "storms-pump", level: 2, options: [{ mistake: "local-clock", work: ["Everything in a day goes with the Sun", "So does the field"] }, null, { mistake: "handy-cause", work: ["It is always 19:00 in London", "So it must come from London"] }],
      solution: ["If the local Sun or weather made the peak, it would come at the same hour of each place, one after the other around the Earth.", "It comes at the same moment on all oceans. So something raises the voltage that all of them share, that of the high air.", "It does so most strongly at 19:00 London time. Then it is late afternoon in South America, the hour of its great storms."],
      sense: "London has no part in it. Its clock is only a good way to give one time to the whole Earth.",
    },
    // Air starts from the ground at 30 °C. It cools by 10 degrees in the first kilometer, then by 6 in each of the next 5.
    "1sgdqb9": {
      idea: "rising-air", level: 2,
      typed: [
        { value: -15, why: "You let it cool by 10 degrees all the way. Once cloud forms, it loses only 6 in each kilometer.", mistake: "one-rate", work: ["30 − 10 × 6 = −30 °C", "−30 − (−15) = −15"] },
        { value: -10, why: "That is the temperature of the risen air. The question asks how much warmer it is than the air around it.", mistake: "stopped-early", work: ["30 − 10 − 30 = −10 °C"] },
        { value: 25, why: "A minus sign got lost. The two are −10 and −15 °C, both below zero, so they are only 5 degrees apart.", mistake: "lost-direction", work: ["10 + 15 = 25"] },
        { value: 9, why: "You used 6 degrees for all of the 6 kilometers. In the first one there is no cloud yet, and there it loses 10.", mistake: "one-rate", work: ["30 − 6 × 6 = −6 °C", "−6 − (−15) = 9"] },
      ],
      solution: ["In the first kilometer it loses 10 degrees: 30 − 10 = 20 °C.", "In the cloud it loses 5 × 6 = 30 degrees more: 20 − 30 = −10 °C.", "The still air at that height is at −15 °C.", "On a thermometer −10 stands 5 degrees above −15. So the risen air is 5 degrees warmer."],
      sense: "Warmer than its surroundings means lighter, so it goes on rising by itself. That is a storm in the making.",
    },
    // Opposite charges attract. What supplies the energy to pull them apart in the cloud?
    zk8x16: {
      idea: "charge-apart", level: 1, options: [{ mistake: "field-sorts", work: ["A field pushes plus one way and minus the other", "So it sorts them"] }, { mistake: "handy-cause" }, null],
      solution: ["Plus is on top and minus below. Between them the field points down, so it pushes plus down and minus up: back together.", "So something must work against this pull. Heavy hail falls with minus, and rising air carries light crystals up with plus.", "The air rises because vapor condenses in it and gives back heat. That heat once came from the Sun."],
      sense: "Cosmic rays make the ions that let the charge leak, but their energy is far too small for a storm.",
    },
    // Which way does the bright return stroke of an ordinary flash travel?
    ia0itg: {
      idea: "high-points", level: 1, options: [{ mistake: "glow-is-charge", work: ["The charge comes from the cloud", "So the light does too"] }, null, { mistake: "glow-is-charge" }],
      solution: ["First a faint leader comes down in steps and fills a channel with minus charge.", "Near the ground a spark rises to meet it. Now the channel is open at the bottom.", "The charge at the bottom rushes out first, then that above it, and so on. Where it begins to rush, the air lights up.", "So the bright front climbs from the ground to the cloud, while the charge itself flows down."],
      sense: "At a green light every car drives forward, and the start of the driving moves backward along the line.",
    },
    // A flash moves 20 coulombs through an average of 90 million volts. How many kilowatt-hours is that?
    "1j5pz6w": {
      idea: "flash-numbers", level: 2,
      typed: [
        { value: 1800, why: "That is the energy in millions of joules. A kilowatt-hour has 3.6 of these.", mistake: "stopped-early", work: ["20 × 90 = 1,800"] },
        { value: 25, why: "You left out the 20 coulombs. Volts alone say only what one coulomb brings.", mistake: "volts-are-enough", work: ["90 / 3.6 = 25"] },
        { value: 6480, why: "You multiplied by 3.6. A kilowatt-hour is larger than a million joules, so there are fewer of them.", mistake: "upside-down", work: ["1,800 × 3.6 = 6,480"] },
        { value: 0.5, why: "A power of ten got lost. A kilowatt-hour is 3.6 million joules, and here there are 1,800 million.", mistake: "prefix-slip", work: ["1,800 / 3,600 = 0.5"] },
      ],
      solution: ["A volt is a joule for each coulomb. So 20 coulombs through 90 million volts are 20 × 90 = 1,800 million joules.", "One kilowatt-hour is 3.6 million joules.", "1,800 / 3.6 = 500 kilowatt-hours."],
      sense: "A home uses that in some weeks. It cannot be harvested, for most of it goes into heating the air along the channel.",
    },
    // You see a flash, and hear the thunder 9 seconds later.
    dd6anj: {
      idea: "flash-numbers", level: 1,
      typed: [
        { value: 3060, why: "That is the distance in meters. The question asks for kilometers.", mistake: "stopped-early", work: ["340 × 9 = 3,060"] },
        { value: 9, why: "You counted a kilometer for each second. Sound needs about three seconds for one.", mistake: "one-rate", work: ["9 seconds, 9 km"] },
        { value: 1.53, why: "You halved it, as for an echo. But this sound goes only one way.", mistake: "upside-down", work: ["340 × 9 / 2 = 1,530 m"] },
        { value: 37.8, why: "You divided. In 9 seconds the sound goes farther than in one.", mistake: "upside-down", work: ["340 / 9 = 37.8"] },
      ],
      solution: ["Flash and thunder start at the same moment, and the light is here at once.", "The sound goes 340 meters in each second, so in 9 seconds 340 × 9 = 3,060 meters.", "That is 3.06 kilometers."],
      sense: "Three seconds for each kilometer: 9 / 3 = 3. The next flash can strike right here, so go inside.",
    },
    // A thunderstorm catches you in an open park with one tall tree and a parked car.
    m753yz: {
      idea: "high-points", level: 1, options: [null, { mistake: "only-where-it-strikes", work: ["Lightning strikes the highest point", "That is the tree, not I"] }, { mistake: "only-where-it-strikes", work: ["Lightning strikes the highest point", "So I make myself as low as I can"] }],
      solution: ["Follow the current, not only up to the strike but all the way into the ground.", "The tree is a bad wire. The current can jump from the trunk to you, or come through the ground, where the voltage falls with every step away from it.", "Lying flat makes a long way through your body between two places of different voltage.", "In the car the metal leads the current around you to the ground. So the car is the place to be."],
      sense: "It is the metal body that protects you, not the tires. Keep the windows shut and your hands off the frame.",
    },
  },
};
