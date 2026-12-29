/** The coach for "Energy on the move". */
import type { Random } from "../random";
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, G_EARTH as g, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "one-part-only", habit: "part", name: "Left one part out of the books",
    thinking: "What you used is right, and you do need it. But something else belongs in the answer too: another entry in the books, the other field, a share or a factor. It's easy to miss, because what you had already looked like a result.",
    why: [
      "Say you had 50 in your wallet this morning, you have 20 now, and you paid 25 at the store. Were 5 stolen? No, you also bought a coffee. Forget one entry and you get a mystery where there isn't one.",
      "The books of a field have three entries: what the field loses, what flows out, and the work it does on charges. And both fields hold energy, B as well as E. Leave any of these out and the sum can't come out right.",
    ],
    fix: "First write down the whole rule with all its letters. Then put a number under each letter, even if it's zero.",
    always: "Three entries: lost by the field, flowed out, work on charges.",
  },
  {
    id: "along-the-wire", habit: "picture", name: "Energy runs through wires like water in a pipe",
    thinking: "The current runs through the wire, and that's where the heat and the light show up. So it seems clear that the current carries the energy along inside the wire, the way a pipe carries water. Nearly everyone pictures it like this.",
    why: [
      "Follow one electron in a lamp cord. It creeps along more slowly than a snail, and it's no slower coming back than it was going out. If electrons had to deliver the energy like a parcel, you'd wait hours for the lamp. But it lights at once.",
      "The formula agrees. In a good conductor there's almost no E, so S is almost zero inside the copper. All the flow is in the space next to it.",
    ],
    fix: "Look for E and B outside the metal. The energy flows where both of them are, at a right angle to both.",
    always: "The wire guides the energy. The space beside it carries it.",
  },
  {
    id: "along-the-field", habit: "direction", name: "Let energy flow along the field lines",
    thinking: "Field lines are drawn with arrowheads, and they lead from plus to minus, or out of a magnet and back. So it looks as if something runs along them, and as if the part along the field were the one that counts.",
    why: [
      "Think of a charged balloon on a string. Its field lines point outward in every direction, day and night. If energy ran along them, the balloon would soon have none left. But it just hangs there and loses nothing.",
      "It takes both fields to make a flow, and S = ε₀ c² E × B is at a right angle to each of them. You can see it best in light, where E swings up and down, B swings from side to side, and the light goes forward.",
    ],
    fix: "Point your fingers along E, curl them toward B, and follow your thumb. If E and B lie along the same line, nothing flows.",
    always: "Fingers along E, curl to B, thumb is S. Never along the field.",
  },
  {
    id: "still-means-nothing", habit: "everyday", name: "Nothing moves, so nothing is there",
    thinking: "Everything is just sitting there, and nothing you can see is moving. When it all looks that quiet, it's natural to think that nothing can be flowing and that there's nothing in the field worth counting.",
    why: [
      "A stretched rubber band sits still too, and yet there's energy in it, as you find out when you let go. Looking quiet says nothing about what a thing holds.",
      "You can test this with a charge and a magnet. Hang a charged ring around a coil and switch the coil off. The ring starts to turn, although nothing you could see was turning before. That turning must have been there already, in the crossed fields.",
    ],
    fix: "Just ask whether E and B are both there and not along the same line. If so, ε₀ E × B isn't zero, no matter how still everything looks.",
    always: "Don't ask “does it move?” Ask “are E and B both here, and crossed?”",
  },
  {
    id: "magnet-does-work", habit: "names", name: "Let the magnetic field do work",
    thinking: "Magnets can pull very hard, so it seems that a magnetic field should be able to speed charges up, slow them down, or take energy from them.",
    why: [
      "Imagine leaning against the side of a moving train car, at a right angle to the direction it's going. Push as hard as you like, and the train won't get any faster or slower.",
      "The magnetic force goes as v × B, so it's always at a right angle to v and never has a part along the motion. That's why the books contain only E · j, with no B in it.",
    ],
    fix: "For the energy of charges, count only the electric push along their motion.",
    always: "Work on charges is E · j. There's no B in it.",
  },
  {
    id: "flow-or-content", habit: "names", name: "Mixed up what's there and what flows",
    thinking: "Energy in the field, energy coming in, energy per second: in everyday talk it's all just energy. So it's easy to take the strength of a flow for the amount in a place, or watts for joules.",
    why: [
      "Suppose a river brings 100 cubic meters of water every second. How much water is in one meter of the river? That depends on its speed. With the same flow, a slow river holds a lot of water and a fast one holds little.",
      "Light is the fastest river there is. 1,000 watts on each square meter means only 1,000 / 300,000,000 joules in each cubic meter. The units tell you which is which: watts per square meter for the flow, joules per cubic meter for the content.",
    ],
    fix: "Say the unit out loud. Then use flow = content × speed, which for light is S = u c.",
    always: "Watts flow, joules are there. The speed connects them.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Used the wrong power",
    thinking: "Twice as much of one thing, twice as much of the other. Lots of things work like that. But the energy in a field goes as the square, and with circles it's easy to lose track of whether the radius should be squared.",
    why: [
      "Suppose a radio transmitter turns up its power until the field at your house is twice as strong. Then E has doubled, and so has B. The flow is E times B, so it's four times as strong.",
      "Going backward is even more surprising. A lamp with a hundred times the power has a field only ten times as strong. So whenever you go from energy to field, you need a square root.",
    ],
    fix: "Check the power in the formula before you scale anything. From energy to field, take the root. From field to energy, square.",
    always: "Energy goes as the square of the field.",
  },
  {
    id: "wrong-surface", habit: "reading", name: "Took the wrong area or length",
    thinking: "A wire, a coil or a ring gives you several areas and lengths to choose from: the cross section, the skin, the distance around, the whole piece or one centimeter of it. You used one of them, and the question needs another.",
    why: [
      "Think of a carrot. When you bite through it, you see its cross section. When you peel it, you go over its skin. Those are two very different areas, and a longer carrot has more skin but the same cross section.",
      "The current goes through the cross section of a wire, π a². The energy comes in through its skin, 2π a L. And flux needs yet another area, just the part where there's a field.",
    ],
    fix: "Ask which surface the thing in the question goes through, and point at it in a sketch. Then work out that area and no other.",
    always: "Point at the surface before you calculate its area.",
  },
  {
    id: "forgot-the-way-back", habit: "direction", name: "Counted the light wrong at the mirror",
    thinking: "Light arrives with a certain momentum, and what the wall gets depends on what happens next. If the light is absorbed, that's once the momentum, and if it's reflected, it's twice. It's easy to use one case where the other belongs.",
    why: [
      "Stand on a skateboard and catch a heavy ball, and you roll back a little. Now catch it and throw it right back. You roll twice as fast, once for stopping the ball and once for sending it away.",
      "Reflected light has its momentum turned from plus to minus. That's a change of twice its size, just as going from +3 to −3 is a change of 6.",
    ],
    fix: "Write down the momentum before and after, with signs, and take the difference.",
    always: "Absorbed: once. Reflected: twice.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a direction or a sign",
    thinking: "You had the right ingredients, but a direction got turned around: in instead of out, gained instead of lost, or the thumb pointing the wrong way. In E × B the order of the arrows matters, so this happens easily.",
    why: [
      "Curl your hand from E toward B, and then from B toward E. Your thumb points in opposite directions. So the order decides whether energy goes into a wire or comes out of it.",
      "There's always a way to check. A resistor gets warm, so energy must go in. A battery feeds a circuit, so energy must come out. If your arrow says otherwise, one step got turned around.",
    ],
    fix: "Find the direction with your right hand first. Then ask who gives energy and who gets it.",
    always: "Who gives, and who gets? The arrow has to agree.",
  },
  {
    id: "upside-down", habit: "sums", name: "Combined the numbers the wrong way",
    thinking: "You had the right numbers, but then you multiplied where you should divide, or divided the wrong way around. When a formula has several letters above and below the line, that happens easily.",
    why: [
      "Make one number huge and ask what has to happen. More power must push harder. A longer wire shares the same power among more centimeters, so each one gets less. If your way says the opposite, it's upside down.",
      "The units help too. Watts divided by meters per second are newtons. Watts times meters per second aren't anything you'd have a name for.",
    ],
    fix: "Say in words what should grow when something else grows. Then check the units.",
    always: "Make one number huge. Does the answer move the right way?",
  },
  {
    id: "stopped-early", habit: "reading", name: "True, but not what was asked",
    thinking: "What you worked out is true, and you may well need it. But it's a number from the middle of the calculation, or the answer to the question next door. After some work, it's easy to feel that you're done.",
    why: [
      "A recipe tells you to weigh the flour and then divide it among four bowls. If you stop after weighing, you have a correct number and four empty bowls.",
      "There are lots of these halfway points here: the square of a field, the total power instead of the power for one centimeter, or the angular momentum instead of how fast the ring turns.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Name your number, then read the question again.",
  },
  {
    id: "circles-must-end", habit: "cause", name: "What flows must run out somewhere",
    thinking: "Rivers start at a spring and end in the sea, and somebody has to pay for every pump. So when something goes on and on, it seems that it must need a source, use something up, or end somewhere.",
    why: [
      "Stir a cup of tea, and imagine there's no friction. The tea just goes around and around. As much flows into every little spot as flows out of it, so nothing piles up and nothing runs dry.",
      "The books say it exactly. Where S runs in closed loops, its divergence is zero. If no charges are being pushed along, E · j is zero as well. So the field loses nothing, and the flow can go on forever.",
    ],
    fix: "Don't ask whether something flows. Ask whether more flows out of a place than into it.",
    always: "You only pay for what flows out and doesn't come back in.",
  },
  {
    id: "only-the-things", habit: "part", name: "Didn't take the field seriously",
    thinking: "You can touch charges, wires and magnets, but a field looks like a tool for calculating. So you looked for the answer in the things alone, or took the field's energy and momentum for something you don't have to count.",
    why: [
      "Sunlight pushes the fine dust of a comet away from the Sun, and that makes the broad, bright tail you see in pictures. Light is nothing but field. So a field can carry momentum across a hundred million kilometers of empty space.",
      "If you leave the field out, energy, momentum and angular momentum disappear in one place and turn up later in another. Count the field, and every one of those gaps closes exactly.",
    ],
    fix: "Put the field on the list, right next to the things. Then ask how much energy, momentum or angular momentum it holds before and after.",
    always: "The field is a partner in the books, not just a tool.",
  },
  {
    id: "may-jump", habit: "everyday", name: "It may jump if the total is right",
    thinking: "If one cup vanishes and an identical one appears, the total comes out right. So that seems good enough for a conservation law, and what happened in between doesn't seem to matter.",
    why: [
      "The trouble is that “at the same moment” isn't the same for everybody. Someone flying past sees one of the two happen first, and in between, the total is wrong for that person. So a law like that couldn't hold for everyone.",
      "Real conservation works more like handing over a coin. It goes from one hand to the next, and at every moment you can say where it is.",
    ],
    fix: "Draw a closed surface around the place. Whatever is missing inside must have gone out through that surface.",
    always: "Ask how it got there, not only whether the total is right.",
  },
];

/** A number in the middle of a calculation keeps one digit more, so that the next line comes out as it is written. */
const mid = (x: number) => num(x, 4);
/** The lesson's round numbers. */
const C = 3e8, EPS = 8.85e-12;
/** A number below the line. A power of ten needs brackets there. */
const below = (x: number) => { const t = mid(x); return t.includes("×") ? `(${t})` : t; };
/** A problem with a box turned into one with choices. */
const withChoices = ({ typed, ...made }: Made, wrong = made.wrong): Made => {
  const unit = typed?.unit ?? "", text = (value: Made["right"]["value"]) => `${num(value as number).replace(/^10(?=[⁻⁰¹²³⁴-⁹])/, "1 × 10")}${unit === "%" ? "" : " "}${unit}`;
  return { ...made, right: { ...made.right, text: text(made.right.value) }, wrong: wrong.map((w) => ({ ...w, text: text(w.value) })) };
};

function makeBooks(r: Random, level: Level): Made | null {
  if (level === 1) {
    // Fields that really hold so much and really get weaker. In a microwave oven the energy would be replaced all the time.
    const [place, things, before, units] = r.pick([["the space inside a large magnet that's being switched off, with a copper tube in it", "the copper tube", "the dying magnetic field has an electric field circling around it, which drives currents in the copper", ["J", "kJ"]], ["the iron core of a big electromagnet that's being switched off", "the iron", "the dying magnetic field has an electric field circling around it, which drives currents in the iron", ["J", "kJ"]], ["the gap of a large capacitor that's losing its charge, with damp paper in it", "the paper", "the electric field drives a small current through the damp paper", ["J"]], ["a metal box full of radio waves, just after the transmitter was switched off", "its walls", "the electric field of the waves drives currents in the walls", ["J"]], ["a cloud of hot gas in a magnetic field that's getting weaker", "the gas", "the dying magnetic field has an electric field circling around it, which pushes the free electrons in the gas", ["kJ"]]] as const);
    const out = 5 * r.int(2, 40), work = 5 * r.not(2, 40, [out / 5]), lost = out + work, k = r.pick(units), ask = r.pick(["work", "work", "out", "lost"] as const);
    const told = { work: `the field in it loses ${lost} ${k}, and ${out} ${k} of energy flows out through its surface. How much energy do the charges in ${things} take up in that second?`, out: `the field in it loses ${lost} ${k}, and the charges in ${things} take up ${work} ${k}. How much energy flows out through its surface in that second?`, lost: `${out} ${k} of energy flows out through its surface, and the charges in ${things} take up ${work} ${k}. How much energy does the field lose in that second?` }[ask];
    const right = { work, out, lost }[ask], a = ask === "lost" ? out : lost, b = ask === "work" ? out : work, sum = ask === "lost";
    const made: Made = {
      question: `Think of ${place}. In one second, ${told}`,
      right: { value: right, why: `What the field loses is what flows out plus the work on the charges. ${sum ? `${out} + ${work} = ${lost}` : `${a} − ${b} = ${right}`} ${k}.` },
      wrong: [
        { value: sum ? Math.abs(out - work) : a + b, why: sum ? "You subtracted one from the other. But both take energy away from the field, so they add up." : "You added them. But what the field loses is already the sum of the other two.", mistake: "lost-sign", work: [sum ? `${Math.max(out, work)} − ${Math.min(out, work)} = ${Math.abs(out - work)}` : `${a} + ${b} = ${a + b}`] },
        { value: sum ? out : a, why: sum ? "That's only what flows out. The charges get some as well." : `That's everything the field loses. Part of it goes ${ask === "work" ? "out through the surface" : "to the charges"}.`, mistake: "one-part-only", work: [sum ? `${out} ${k}` : `all ${a} ${k}`] },
        { value: sum ? work : b, why: "That's one of the two numbers you were given. We're after the third entry in the books.", mistake: "stopped-early" },
      ],
      typed: { unit: k, hint: "Lost by the field = flowed out + work on charges." },
      solution: ["The books have three entries: what the field loses, what flows out through the surface, and the work done on the charges inside.", `Lost = out + work. If we call the unknown one x, that's ${ask === "lost" ? "x" : lost} = ${ask === "out" ? "x" : out} + ${ask === "work" ? "x" : work}.`, `So x is ${right} ${k}.`],
      sense: `There's nowhere else for the energy to go. And how do the charges get their share? Here ${before}. That's the E · j term.`,
      proof: () => { let field = lost * 1000, passed = 0, given = 0; for (let i = 0; i < 1000; i++) { field -= lost; passed += out; given += work; } return (ask === "work" ? lost * 1000 - field - passed : ask === "out" ? lost * 1000 - field - given : passed + given) / 1000; },
    };
    return r.chance(0.35) ? withChoices(made) : made;
  }
  if (level === 2) {
    if (r.chance(0.5)) {
      const S0 = r.pick([200, 400, 500, 600, 800, 1000, 1200, 2000]), left = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.7, 0.75, 0.9]), [what, thick] = r.pick([["Sunlight passes straight through a slab of tinted glass", [0.4, 0.5, 0.8, 1, 2]], ["A radio wave passes straight through a wall", [10, 15, 20, 25]], ["A beam of infrared light passes straight through a sheet of plastic", [0.2, 0.5, 1, 2]], ["Light shines straight down through a layer of muddy water", [2, 4, 5, 8, 10, 20]]] as const), cm = r.pick(thick), S1 = S0 * left, ans = (S0 - S1) / (cm / 100);
      return {
        question: `${what} that's ${cm} cm thick. On each square meter, ${num(S0)} watts go in at the front and ${num(S1)} watts come out at the back. Everything is steady, and nothing is reflected. On average, how much work does the field do on the charges in each cubic meter in each second?`,
        right: { value: ans, why: `Each square meter keeps ${num(S0 - S1)} W, and there are only ${num(cm / 100)} cubic meters behind it. ${num(S0 - S1)} / ${num(cm / 100)} = ${num(ans)} W.` },
        wrong: [
          { value: S0 - S1, why: "That's what stays behind each square meter. The question asks about each cubic meter, and the layer is thin.", mistake: "stopped-early", work: [`${num(S0)} − ${num(S1)} = ${num(S0 - S1)} W`] },
          { value: S0 / (cm / 100), why: "You let all the light stay inside. But some of it comes out at the back.", mistake: "one-part-only", work: [`${num(S0)} / ${num(cm / 100)} = ${num(S0 / (cm / 100))} W`] },
          { value: (S0 - S1) * (cm / 100), why: "You multiplied by the thickness. But a thinner layer that keeps the same power has to take up more in each cubic meter.", mistake: "upside-down", work: [`${num(S0 - S1)} × ${num(cm / 100)} = ${num((S0 - S1) * (cm / 100))}`] },
        ],
        typed: { unit: "W/m³", hint: "Cut out a piece with a face of one square meter. What goes in, what comes out, and how big is its volume?" },
        solution: ["Everything is steady, so the field energy inside doesn't change. Whatever doesn't come out has gone to the charges.", `Take a piece with a face of 1 m². ${num(S0)} W go in and ${num(S1)} W come out, so ${num(S0 - S1)} W stay.`, `Its volume is 1 × ${num(cm / 100)} = ${num(cm / 100)} m³.`, `So each cubic meter gets ${num(S0 - S1)} / ${num(cm / 100)} = ${num(ans)} W. That's E · j, and it's also −∇ · S.`],
        sense: "The number is large only because a cubic meter is so much bigger than the piece we cut out. A cubic centimeter gets a millionth of it.",
        proof: () => { const k = -Math.log(left) / (cm / 100); return area((x) => k * S0 * Math.exp(-k * x), 0, cm / 100, 500) / (cm / 100); },
      };
    }
    const [what, volts, amps, lengths, cuts] = r.pick([["The heating wire in a toaster", [115, 230], [2, 3, 4], [300, 400, 500, 600], [0.1, 0.2, 0.25]], ["The wire in a hair dryer", [115, 230], [4, 5, 6], [400, 500, 600, 800], [0.2, 0.25, 0.4]], ["A heating wire in a pottery kiln", [230], [8, 10, 12], [1000, 1500, 2000], [1, 2, 3]], ["The heating wire in a car seat", [12], [2, 3, 4, 5], [100, 150, 200, 300], [0.1, 0.2, 0.25]], ["The heating wire in a small fish tank", [12, 24], [0.5, 1, 2], [40, 50, 60, 80], [0.1, 0.2, 0.25]]] as const);
    const V = r.pick(volts), I = r.pick(amps), cm = r.pick(lengths), mm2 = r.pick(cuts), E = V / (cm / 100), j = I / mm2, ans = (E * j) / 1000;
    // Above about 20 W on each square centimeter of its skin a wire would melt.
    if ((V * I) / (2 * Math.sqrt((Math.PI * mm2) / 100) * cm) > 20) return null;
    return {
      question: `${what} is ${cm >= 100 ? `${num(cm / 100)} m` : `${cm} cm`} long and has a cross section of ${num(mm2)} mm². The voltage along it is ${V} V, and the current is ${I} A. How many watts does the field give to the charges in each cubic millimeter of the wire?`,
      right: { value: ans, why: `E = ${mid(E)} V/m and j = ${mid(j)} A/mm². In a cubic millimeter E · j is ${mid(E / 1000)} V/mm × ${mid(j)} A/mm² = ${num(ans)} W.` },
      wrong: [
        { value: V * I, why: "That's for the whole wire. The question asks about one cubic millimeter of it.", mistake: "stopped-early", work: [`${V} × ${I} = ${num(V * I)} W`] },
        { value: (V * I) / (cm * 10), why: `That's for one millimeter of its length. The cross section is ${num(mm2)} mm², so that piece isn't one cubic millimeter.`, mistake: "wrong-surface", work: [`${num(V * I)} / ${num(cm * 10)} = ${num((V * I) / (cm * 10))} W`] },
        { value: (E * I * mm2) / 1000, why: "You multiplied the current by the cross section. The current density is the current divided by it.", mistake: "upside-down", work: [`j = ${I} × ${num(mm2)} = ${num(I * mm2)}`, `${mid(E / 1000)} × ${num(I * mm2)} = ${num((E * I * mm2) / 1000)} W`] },
      ],
      typed: { unit: "W", hint: "The work on the charges in each bit of volume is E · j. Use volts per millimeter and amperes per square millimeter." },
      solution: [`The field along the wire is the voltage divided by the length: ${V} V / ${num(cm * 10)} mm = ${mid(E / 1000)} V/mm.`, `The current density is the current divided by the cross section: ${I} / ${num(mm2)} = ${mid(j)} A/mm².`, `E and j point the same way, so E · j = ${mid(E / 1000)} × ${mid(j)} = ${num(ans)} W in each cubic millimeter.`],
      sense: `The whole wire has a volume of ${num(cm * 10)} × ${num(mm2)} = ${num(cm * 10 * mm2)} mm³, and ${num(cm * 10 * mm2)} times our answer is V I = ${num(V * I)} W.`,
      proof: () => (V * I) / (cm * 10 * mm2),
    };
  }
  if (r.chance(0.5)) {
    const V = r.pick([1.5, 3, 6, 9, 12, 24]), I = r.pick([0.5, 1, 2, 3, 4, 5]), ri = r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), made = V * I, heat = ri * I * I, ans = made - heat;
    if (heat > 0.45 * made || heat < 0.07 * made) return null;
    return {
      question: `In a battery, the chemistry drives a current of ${I} A uphill through ${V} V. The current also has to get through the battery's own resistance of ${num(ri)} Ω. Draw a closed surface around the battery. How much energy flows out through it in each second, in the space beside the wires?`,
      right: { value: ans, why: `The chemistry gives ${V} × ${I} = ${num(made)} W to the field, and ${num(heat)} W turn into heat inside the battery. That leaves ${num(made)} − ${num(heat)} = ${num(ans)} W to flow out.` },
      wrong: [
        { value: made, why: "That's what the chemistry gives to the field. Some of it never gets out and only warms the battery.", mistake: "one-part-only", work: [`${V} × ${I} = ${num(made)} W`] },
        { value: made + heat, why: "You added the heat. But the heat comes out of what the chemistry gives.", mistake: "lost-sign", work: [`${num(made)} + ${num(heat)} = ${num(made + heat)} W`] },
        { value: heat, why: "That's the heat inside, which doesn't leave as field energy.", mistake: "stopped-early", work: [`${num(ri)} × ${I}² = ${num(heat)} W`] },
        { value: made - ri * I, why: `You forgot to square the current. The battery's resistance takes a voltage of ${num(ri * I)} V, and that times the current is the heat.`, mistake: "wrong-power", work: [`${num(made)} − ${num(ri)} × ${I} = ${num(made - ri * I)} W`] },
      ],
      typed: { unit: "W", hint: "Do the books inside the surface. Who gives energy to the field, and who takes some?" },
      solution: ["Nothing piles up in the battery, so what flows out is what the charges give to the field minus what they take back.", `Where the chemistry works, E and j point in opposite directions, so E · j is negative and the field gains energy: ${V} × ${I} = ${num(made)} W.`, `In the battery's resistance, the field does work on the charges: ${num(ri)} × ${I} × ${I} = ${num(heat)} W. That's heat.`, `So ${num(made)} − ${num(heat)} = ${num(ans)} W go out through the surface.`],
      sense: `Between its poles you'd measure ${num(V)} − ${num(ri * I)} = ${num(V - ri * I)} V, and that times ${I} A gives the same ${num(ans)} W.`,
      proof: () => (V - ri * I) * I,
    };
  }
  const feed = r.int(20, 80), wall = r.int(4, 30), mv = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), ma = r.pick([2, 3, 4, 5, 6, 8]), beam = mv * ma, net = feed - wall - beam;
  if (Math.abs(net) < 2 || Math.abs(net) > 40) return null;
  return {
    question: `In an accelerator there's a metal box full of radio waves. A pipe feeds in ${feed} kW, and currents in the walls turn ${wall} kW into heat. A beam of electrons, ${ma} mA in all, runs through the middle, and each electron gains ${mv} MeV in the box. How fast does the field energy in the box change? Count growing as plus.`,
    right: { value: net, text: `${num(net)} kW`, why: `The beam takes ${mv} million volts × ${ma} mA = ${beam} kW. So ${feed} − ${wall} − ${beam} = ${num(net)} kW.` },
    wrong: [
      { value: feed - wall, text: `${num(feed - wall)} kW`, why: "The beam is missing. Its electrons are charges too, and the field does work on them.", mistake: "one-part-only", work: [`${feed} − ${wall} = ${num(feed - wall)} kW`] },
      { value: -net, text: `${num(-net)} kW`, why: `The size is right, but the sign isn't. More ${net > 0 ? "comes in than goes out" : "goes out than comes in"}, so the energy ${net > 0 ? "grows" : "drops"}.`, mistake: "lost-sign", work: [`${wall} + ${beam} − ${feed} = ${num(-net)} kW`] },
      { value: feed - beam, text: `${num(feed - beam)} kW`, why: "The walls are missing. The electric field drives currents in them, and they get warm.", mistake: "one-part-only", work: [`${feed} − ${beam} = ${num(feed - beam)} kW`] },
      { value: feed - wall + beam, text: `${num(feed - wall + beam)} kW`, why: "The beam doesn't bring energy into the field. It takes energy out, because the field speeds the electrons up.", mistake: "lost-sign", work: [`${feed} − ${wall} + ${beam} = ${num(feed - wall + beam)} kW`] },
    ],
    solution: ["The books say: growth of the field energy = what flows in − work on charges.", `${feed} kW come in through the pipe.`, `The charges in the walls take ${wall} kW. For the beam, ${ma} mA means ${ma} thousandths of a coulomb in each second, and each coulomb gains ${mv} million joules, so it takes ${beam} kW.`, `${feed} − ${wall} − ${beam} = ${num(net)} kW.`],
    sense: net > 0 ? `In a thousandth of a second the field gains ${num(net)} joules. As it gets stronger the walls take more, until everything balances.` : `In a thousandth of a second the field loses ${num(-net)} joules. To hold it steady, the box needs more power or fewer electrons.`,
    proof: () => { const perSecond = (ma * 1e-3) / 1.6e-19, each = mv * 1e6 * 1.6e-19; let field = 0; for (let i = 0; i < 100; i++) field += (feed * 1e3 - wall * 1e3 - perSecond * each) / 100; return field / 1e3; },
  };
}

type Arrow = readonly [number, number, number];
const cross = (a: Arrow, b: Arrow): Arrow => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: Arrow, b: Arrow) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const flip = (a: Arrow): Arrow => [-a[0], -a[1], -a[2]];
const WAYS: [name: string, way: Arrow, place: string][] = [["east", [1, 0, 0], "just east of"], ["north", [0, 1, 0], "just north of"], ["up", [0, 0, 1], "just above"], ["west", [-1, 0, 0], "just west of"], ["south", [0, -1, 0], "just south of"], ["down", [0, 0, -1], "just below"]];
const nameOf = (a: Arrow) => WAYS.find(([, w]) => dot(w, a) > 0.9)?.[0] ?? "nowhere";
/** Which way a wave with these two fields can run. Faraday's law, curl E = −∂B/∂t, is tried for all six ways, with c = 1. */
const waveRuns = (E: Arrow, B: Arrow): string => {
  const h = 1e-3, zero: Arrow = [0, 0, 0], step = (i: number, s: number): Arrow => [i === 0 ? s : 0, i === 1 ? s : 0, i === 2 ? s : 0];
  const fits = WAYS.filter(([, n]) => {
    const f = (at: Arrow, t: number) => Math.sin(dot(n, at) - t), d = (i: number, along: number) => (E[i] * (f(step(along, h), 0) - f(step(along, -h), 0))) / (2 * h);
    const curl = [d(2, 1) - d(1, 2), d(0, 2) - d(2, 0), d(1, 0) - d(0, 1)];
    return curl.every((c, i) => Math.abs(c + (B[i] * (f(zero, h) - f(zero, -h))) / (2 * h)) < 0.01);
  });
  return fits.length === 1 ? fits[0][0] : "nowhere";
};
const HANDS = "Point the fingers of your right hand along E, curl them toward B, and look at your thumb.";

function makeDirection(r: Random, level: Level): Made | null {
  if (level === 1 || (level === 2 && r.chance(0.4))) {
    const [eName, E] = r.pick(WAYS), parallel = level === 1 && r.chance(0.3), [bName, B] = r.pick(WAYS.filter(([, w]) => (dot(w, E) !== 0) === parallel)), S = cross(E, B), s = nameOf(S), back = nameOf(flip(S));
    const where = r.pick(["At one spot in a room", "In the space next to a machine", "At a point near an antenna", "Between two parts of an electrical device"]);
    if (level === 2) {
      const wave = r.pick(["A radio wave", "A beam of light", "A radar pulse"]);
      return {
        question: `${wave} is traveling ${s}. At one moment its electric field at your place points ${eName}. Which way does its magnetic field point there at that moment?`,
        right: { value: bName, text: capital(bName), why: `Point your fingers along E, ${eName}. Curl them ${bName}, and your thumb points ${s}, the way the wave travels.` },
        wrong: [
          { value: nameOf(flip(B)), text: capital(nameOf(flip(B))), why: `Then E × B would point ${back}, and the wave would be going the other way.`, mistake: "lost-sign" },
          { value: s, text: capital(s), why: "That's the way the wave travels. Both fields are at a right angle to it.", mistake: "along-the-field" },
          { value: eName, text: capital(eName), why: "Then E and B would lie along the same line, and nothing would flow. In a wave they're at a right angle.", mistake: "along-the-field" },
        ],
        solution: ["In a wave the energy travels along E × B, and E, B and that direction are all at right angles to each other.", `So B has to lie along the line that's left, which means ${bName} or ${nameOf(flip(B))}.`, `Try ${bName}. Point your fingers ${eName}, curl them ${bName}, and your thumb points ${s}. That fits.`],
        sense: "Half a swing later both fields have flipped, and your thumb still points the same way.",
        proof: () => WAYS.find(([, w]) => waveRuns(E, w) === s)![0],
      };
    }
    return {
      question: `${where}, the electric field points ${eName} and the magnetic field points ${bName}. Which way does the field energy flow?`,
      right: { value: s, text: parallel ? "It doesn't flow at all" : capital(s), why: parallel ? "The two lie along the same line, and then the cross product is zero." : `Point your fingers ${eName}, curl them ${bName}, and your thumb points ${s}.` },
      wrong: parallel ? [
        { value: eName, text: capital(eName), why: "Energy never flows along the electric field. S is at a right angle to it.", mistake: "along-the-field" },
        { value: "two", text: "Outward, in every direction", why: "For a flow, E and B have to be crossed. Here they lie along the same line, so there's energy in the field, but it stays put.", mistake: "along-the-field" },
        ...(bName === eName ? [] : [{ value: bName, text: capital(bName), why: "Energy never flows along the magnetic field either. S is at a right angle to it.", mistake: "along-the-field" }]),
      ] : [
        { value: back, text: capital(back), why: "Your thumb got turned around. The fingers start at E and curl toward B, not the other way.", mistake: "lost-sign" },
        { value: eName, text: capital(eName), why: "That's the direction of E. The flow is at a right angle to it.", mistake: "along-the-field" },
        { value: bName, text: capital(bName), why: "That's the direction of B. The flow is at a right angle to it.", mistake: "along-the-field" },
      ],
      solution: parallel ? ["The flow is S = ε₀ c² E × B.", `E points ${eName} and B points ${bName}, so they lie along the same line, and the sine of the angle is zero.`, "So S is zero. There's energy there, but it doesn't flow."] : ["The flow is S = ε₀ c² E × B, at a right angle to both.", HANDS, `Point your fingers ${eName} and curl them ${bName}. Your thumb points ${s}.`],
      sense: parallel ? "No light wave can look like this, because its two fields are always at a right angle." : `Light with these fields would be traveling ${s}.`,
      proof: () => waveRuns(E, B),
    };
  }
  if (level === 2) {
    const E = r.pick([100, 200, 300, 500, 800, 1000, 2000, 3000]), mt = r.pick([0.1, 0.2, 0.5, 1, 2, 5]), angle = r.pick([30, 45, 60, 90, 90, 120, 135, 150]), sine = Math.sin((angle * Math.PI) / 180), whole = 800 * E * mt * 1e-3, S = whole * sine;
    const made: Made = {
      question: `At one spot the electric field is ${num(E)} V/m and the magnetic field is ${mt} mT, with an angle of ${angle}° between them. How strong is the flow of energy there, in kilowatts per square meter? Take ε₀ c² = 800,000.`,
      right: { value: S, why: `S = ε₀ c² E B sin θ = 800,000 × ${num(E)} × ${num(mt / 1000)} × ${mid(sine)} = ${num(S * 1000)} W/m², or ${num(S)} kW/m².` },
      wrong: [
        ...(angle === 90 ? [{ value: 0, why: "They're at a right angle, and that's where the cross product is largest. It's zero when they lie along the same line.", mistake: "along-the-field" }] : [
          { value: whole, why: "The angle is missing. Only the part of B that's across E counts.", mistake: "one-part-only", work: [`800,000 × ${num(E)} × ${num(mt / 1000)} = ${num(whole * 1000)} W/m²`] },
          { value: whole * Math.abs(Math.cos((angle * Math.PI) / 180)), why: "You took the cosine, which gives the part of B along E. The flow comes from the part across E, and that's the sine.", mistake: "along-the-field", work: [`cos ${angle}° = ${num(Math.cos((angle * Math.PI) / 180))}`] },
        ]),
        { value: S / 2, why: "The ½ belongs to u, the energy in the field. There's no ½ in the flow S.", mistake: "flow-or-content", work: [`½ × ${mid(S)} = ${num(S / 2)}`] },
        { value: (S * mt) / 1000, why: "You squared B, as you would for the energy density. In the flow, each field appears just once.", mistake: "flow-or-content", work: [`800,000 × ${num(E)} × (${num(mt / 1000)})² × ${mid(sine)} = ${num(whole * sine * mt)} W/m²`] },
      ],
      typed: { unit: "kW/m²", hint: "S = ε₀ c² E B sin θ. Turn millitesla into tesla first, and watts into kilowatts at the end." },
      solution: ["The flow is S = ε₀ c² E × B. Its strength is ε₀ c² E B times the sine of the angle between them.", `The sine of ${angle}° is ${mid(sine)}.`, `800,000 × ${num(E)} × ${num(mt / 1000)} × ${mid(sine)} = ${num(S * 1000)} W/m².`, `That's ${num(S)} kW/m².`],
      sense: "Noon sunlight brings 1 kW/m². Ordinary fields in a machine can easily beat that if they're crossed.",
      proof: () => 0.8 * Math.hypot(...cross([E, 0, 0], [mt * Math.cos((angle * Math.PI) / 180), mt * Math.sin((angle * Math.PI) / 180), 0])),
    };
    return r.chance(0.3) ? withChoices(made) : made;
  }
  const kind = r.int(0, 3), [way, d] = r.pick(WAYS), [side, at, place] = r.pick(WAYS.filter(([, w]) => dot(w, d) === 0)), against = nameOf(flip(d)), round_ = cross(d, at), who = nameOf(flip(at));
  // At a place `at` beside a current along d, B runs along d × at.
  const [E, B, gives] = kind === 0 ? [d, round_, false] : kind === 1 ? [flip(d), round_, true] : kind === 2 ? (r.chance(0.5) ? [d, round_, false] : [d, flip(round_), true]) : [at, round_, false], S = cross(E, B), s = nameOf(S), growing = !gives;
  const story = [
    `A heating wire runs in a straight line, and its current goes ${way}. Take a point ${place} the wire, right at its surface.`,
    `Inside a long battery, the chemistry drives the current ${way}, against the electric field. Take a point ${place} the battery, right at its surface.`,
    `The electric field between two round plates points ${way}, and it's getting ${growing ? "stronger" : "weaker"}. Take a point at the open edge of the gap, ${place} the middle.`,
    `In an antenna cable, the current in the inner wire goes ${way}, toward a lamp at the far end, and comes back in the tube around it. The inner wire is plus. Take a point in the gap, ${place} the inner wire.`,
  ][kind];
  const toward = kind === 3 ? "along the cable, toward the lamp" : gives ? "outward" : "inward", eName = nameOf(E), bName = nameOf(B);
  return {
    question: `${story} Which way does the energy flow there?`,
    right: { value: s, text: capital(s), why: `At that point E points ${eName} and B points ${bName}, so E × B points ${s}. That's ${toward}.` },
    wrong: kind === 3 ? [
      { value: against, text: capital(against), why: "That would bring energy from the lamp back to the source. Start with your fingers along E, then curl them toward B.", mistake: "lost-sign" },
      { value: side, text: capital(side), why: "That's the direction of E, from the inner wire to the tube. The energy flows at a right angle to it.", mistake: "along-the-field" },
      { value: "nowhere", text: "Nowhere, because the energy is inside the copper", why: "Inside a good conductor E is almost zero, so nothing flows there. The gap is where both fields are.", mistake: "along-the-wire" },
    ] : [
      { value: gives ? who : side, text: capital(gives ? who : side), why: kind === 0 ? "That's outward. But the wire gets warm, so energy must be going in." : kind === 1 ? "That's inward. But a battery feeds the circuit, so energy must be coming out." : growing ? "That's outward. But the energy in the gap is growing, so it has to come in." : "That's inward. But the energy in the gap is dropping, so it has to come out.", mistake: "lost-sign" },
      { value: way, text: capital(way), why: kind === 2 ? "That's the direction of E, and energy never flows along the field." : "That's where the current goes, but the energy doesn't run along with it. E lies along this line, and S is at a right angle to E.", mistake: kind === 2 ? "along-the-field" : "along-the-wire" },
      { value: "nowhere", text: "It doesn't flow there", why: "E and B are both present at that point, and they're at a right angle. So there is a flow.", mistake: "one-part-only" },
    ],
    solution: [
      ["In a wire with resistance, E points the way the current goes.", "In the battery, E points against the current, because the chemistry pushes the current uphill.", `E points ${way}. ${growing ? "It's growing, so it makes a B just as a current in its own direction would." : "It's getting weaker, so it makes a B just as a current in the opposite direction would."}`, "The inner wire is plus, so E points away from it, toward the tube."][kind] + (kind === 2 ? "" : ` So here it points ${eName}.`),
      `B runs around ${kind === 2 ? "the axis" : "the current"}. ${gives && kind === 2 ? `Point your right thumb ${against}` : `Point your right thumb ${way}`}, and at this point your fingers go ${bName}.`,
      `Now for S, point your fingers ${eName}, curl them ${bName}, and your thumb points ${s}.`,
      `That's ${toward}.`,
    ],
    sense: ["The wire turns this energy into heat.", "A battery gives energy to the circuit, and it leaves through the sides into the space around.", growing ? "The field energy in the gap is growing, so some has to come in." : "The capacitor is being emptied, so its energy goes back out into space.", "If you turn the battery around, E and B both flip, and the energy still goes toward the lamp."][kind],
    proof: () => (kind === 3 ? way : gives ? side : who),
  };
}

/** Rooms and spaces with their volume in cubic meters. */
const SPACES = [["a classroom", 200], ["a greenhouse", 600], ["a gym", 5000], ["a small car", 3], ["a living room", 60], ["a big hall", 20000]] as const;
function makeContent(r: Random, level: Level): Made | null {
  if (level === 1) {
    if (r.chance(0.5)) {
      const [room, V] = r.pick(SPACES), S = r.pick([200, 300, 400, 500, 600, 750, 800, 900, 1000]), micro = V < 500, k = micro ? 1e6 : 1e3, J = (S * V) / C, unit = micro ? "µJ" : "mJ";
      return {
        question: `Sunlight fills ${room} with a volume of ${num(V)} m³ and brings ${num(S)} watts to each square meter that faces it. How much light energy is in the whole space at any moment, in ${micro ? "millionths" : "thousandths"} of a joule? Light travels at 3 × 10⁸ m/s.`,
        right: { value: J * k, why: `Each cubic meter holds u = S/c = ${num(S)} / (3 × 10⁸) = ${mid(S / C)} J. Multiply by ${num(V)} and you get ${num(J)} J.` },
        wrong: [
          { value: S * V * k, why: "You took the flow for the content. Watts tell you how much passes by in a second, not how much is there all at once.", mistake: "flow-or-content", work: [`${num(S)} × ${num(V)} = ${num(S * V)}`] },
          { value: (S / C) * k, why: `That's in one cubic meter. ${capital(room)} this size has ${num(V)} of them.`, mistake: "stopped-early", work: [`${num(S)} / (3 × 10⁸) = ${num(S / C)} J`] },
          { value: (J * k) / 2, why: "There's no half here. The electric half and the magnetic half together make the whole.", mistake: "one-part-only", work: [`½ × ${mid(J)} = ${num(J / 2)} J`] },
        ],
        typed: { unit, hint: "How much is in one cubic meter? For light, S = u c." },
        solution: ["For light, the flow is the content times the speed: S = u c.", `u = S/c = ${num(S)} / (3 × 10⁸) = ${mid(S / C)} joules in each cubic meter.`, `In ${num(V)} m³ that's ${mid(S / C)} × ${num(V)} = ${num(J)} J, or ${num(J * k)} ${unit}.`],
        sense: "That's very little, and yet sunlight warms the place, because the light in it gets replaced millions of times a second.",
        proof: () => { let sum = 0; const deep = 10, face = V / deep; for (let i = 0; i < 1000; i++) sum += S * face * (deep / 1000 / C); return sum * k; },
      };
    }
    const [beam, P, ways, unit, k] = r.pick([["A steel-cutting laser sends out a steady", [2000, 3000, 4000, 6000], [1, 2, 3, 5], "µJ", 1e6], ["A laser on Earth aimed at the Moon sends out a steady", [2, 3, 4, 5, 8, 10], [384000000], "J", 1], ["A radar sends out a narrow, steady beam of", [5000, 10000, 20000, 50000], [1000, 3000, 9000, 15000], "J", 1], ["A laser at a light show sends out a steady", [5, 10, 20, 30], [100, 150, 300, 500], "µJ", 1e6]] as const), p = r.pick(P), L = r.pick(ways), J = (p * L) / C;
    return {
      question: `${beam} ${num(p)} watts. How much energy is on its way in ${L > 1e8 ? "the 384,000,000 m" : `${num(L)} m`} of the beam, in ${unit === "J" ? "joules" : "millionths of a joule"}? Light travels at 3 × 10⁸ m/s.`,
      right: { value: J * k, why: `The light in that stretch was sent out during ${num(L)} / (3 × 10⁸) = ${mid(L / C)} s. In that time, ${num(p)} W deliver ${num(J)} J.` },
      wrong: [
        { value: p * L * k, why: "You multiplied watts by meters. First find the time the light needs to cover that distance.", mistake: "flow-or-content", work: [`${num(p)} × ${num(L)} = ${num(p * L)}`] },
        { value: p * k, why: "That's what leaves in exactly one second. The light in this stretch took a different time to send out.", mistake: "flow-or-content" },
        { value: ((p * C) / L) * k, why: "That's upside down. A longer beam must hold more, not less.", mistake: "upside-down", work: [`${num(p)} × 3 × 10⁸ / ${below(L)} = ${num((p * C) / L)}`] },
      ],
      typed: { unit, hint: "How long ago did the light at the far end leave the source? Everything sent out since then is in the beam." },
      solution: [`The light at the far end left ${num(L)} / (3 × 10⁸) = ${mid(L / C)} s ago.`, "Everything sent out since then is in the beam now.", `${num(p)} J in each second × ${mid(L / C)} s = ${num(J)} J${unit === "J" ? "" : `, or ${num(J * k)} µJ`}.`],
      sense: L > 1e8 ? "The light takes more than a second to get there, so more than a second's worth is out there." : "Light is so fast that very little of it is on the way at any one time.",
      proof: () => { const u = p / 1e-4 / C; return u * 1e-4 * L * k; },
    };
  }
  if (level === 2) {
    if (r.chance(0.5)) {
      const [what, S] = r.pick([["A desk lamp brings", r.pick([2, 4, 5, 8, 10])], ["Sunlight through thin clouds brings", r.pick([100, 200, 300, 400])], ["Noon sunlight brings", r.pick([800, 900, 1000])], ["Out in space near the Earth, sunlight brings", 1360], ["Sunlight on Mars brings", 590], ["A light on a movie set brings", r.pick([500, 1500, 2000, 3000])], ["A welding laser brings", r.pick([1e8, 4e8, 1e9])]] as const), k = EPS * C, E = Math.sqrt(S / k);
      return {
        question: `${what} ${num(S)} watts to each square meter facing it. How strong is the electric field in this light, averaged over the swings (the root of the average of E²)? In these units ε₀ c is 0.002655.`,
        right: { value: E, why: `S = ε₀ c E², so E² = ${num(S)} / 0.002655 = ${mid(S / k)}, and the root is ${num(E)} V/m.` },
        wrong: [
          { value: S / k, why: "That's E². You still have to take the root.", mistake: "wrong-power", work: [`${num(S)} / 0.002655 = ${num(S / k)}`] },
          { value: Math.sqrt((2 * S) / k), why: "You counted only the electric half of the energy. In light the magnetic half carries just as much, and together they give S = ε₀ c E².", mistake: "one-part-only", work: [`E² = 2 × ${num(S)} / 0.002655 = ${num((2 * S) / k)}`] },
          { value: Math.sqrt(S * k), why: "You multiplied by ε₀ c. Solve S = ε₀ c E² for E² first, and you'll see that you have to divide by it.", mistake: "upside-down", work: [`√(${num(S)} × 0.002655) = ${num(Math.sqrt(S * k))}`] },
        ],
        typed: { unit: "V/m", hint: "For light, S = ε₀ c E². Solve for E², then take the root." },
        solution: ["In light both fields hold equal shares of the energy, so u = ε₀ E², and the flow is u c.", `That gives S = ε₀ c E². So E² = S / (ε₀ c) = ${num(S)} / 0.002655 = ${mid(S / k)}.`, `E = √${below(S / k)} = ${num(E)} V/m.`],
        sense: "Noon sunlight has about 600 V/m. With a hundred times the power, the field is only ten times as strong.",
        proof: () => solve((q) => { const B = q / C; return (0.5 * EPS * q * q + 0.5 * EPS * C * C * B * B) * C - S; }, 0, 1e7),
      };
    }
    const magnet = r.chance(0.6);
    if (magnet) {
      const [what, B, V] = r.pick([["The tube of a hospital MRI scanner", r.pick([0.5, 1, 1.5, 3]), r.pick([0.6, 0.8, 1, 1.2])], ["The bore of a large research magnet", r.pick([2, 4, 5, 8]), r.pick([0.05, 0.1, 0.2, 0.5])], ["The gap of a laboratory magnet", r.pick([0.4, 0.5, 0.8, 1.2, 1.6]), r.pick([0.002, 0.004, 0.005, 0.01])]] as const), u = 4e5 * B * B, J = (u * V) / 1000;
      return {
        question: `${what} has a volume of ${num(V)} m³ and holds a uniform magnetic field of ${num(B)} T. How much energy is in this field, in kilojoules? Take ε₀ c² = 800,000.`,
        right: { value: J, why: `u = ½ × 800,000 × ${num(B)}² = ${num(u)} J in each cubic meter. Multiply by ${num(V)} m³ and you get ${num(J)} kJ.` },
        wrong: [
          { value: 2 * J, why: "The ½ is missing. While the field is being built up it starts out weaker, so the average is only half.", mistake: "one-part-only", work: [`800,000 × ${num(B)}² × ${num(V)} = ${num(2 * J * 1000)} J`] },
          { value: (4e5 * B * V) / 1000, why: "The energy goes as the square of the field, and you used the field itself.", mistake: "wrong-power", work: [`½ × 800,000 × ${num(B)} × ${num(V)} = ${num(4e5 * B * V)} J`] },
          { value: u / 1000, why: `That's the energy in one cubic meter. The volume here is ${num(V)} m³.`, mistake: "stopped-early", work: [`½ × 800,000 × ${num(B)}² = ${num(u)} J`] },
        ],
        typed: { unit: "kJ", hint: "The magnetic part of u is ½ ε₀ c² B². Then multiply by the volume." },
        solution: ["There's no electric field here, so u is just the magnetic part, ½ ε₀ c² B².", `½ × 800,000 × ${num(B)}² = 400,000 × ${num(B * B)} = ${num(u)} joules in each cubic meter.`, `In ${num(V)} m³: ${num(u)} × ${num(V)} = ${num(J * 1000)} J, or ${num(J)} kJ.`],
        sense: J > 100 ? `It takes about 330 kJ to bring a liter of water to a boil, so this would do for ${num(J / 330, 2)} liters. That's why such magnets have to be switched off carefully.` : `It takes about 0.33 kJ to bring a gram of water to a boil, so this would do for ${num(J / 0.33, 2)} grams.`,
        proof: () => area((b) => 8e5 * b, 0, B) * V / 1000,
      };
    }
    const E = r.pick([0.5, 1, 1.5, 2, 2.5, 3]), side = r.pick([10, 20, 30, 40]), gap = r.pick([1, 2, 3, 5]), V = (side / 100) ** 2 * (gap / 1000), u = 0.5 * EPS * E * E * 1e12, J = u * V * 1000, [thing] = r.some(["Two square metal plates", "Two square sheets of metal", "The two square plates of a capacitor"], 1);
    return {
      question: `${thing}, ${side} cm by ${side} cm, are ${gap} mm apart in air. Between them there's a uniform electric field of ${num(E)} million V/m. How much energy is in this field, in millijoules? ε₀ is 8.85 × 10⁻¹².`,
      right: { value: J, why: `u = ½ × 8.85 × 10⁻¹² × (${num(E * 1e6)})² = ${mid(u)} J/m³, and the gap has a volume of ${num(V)} m³. That makes ${num(J)} mJ.` },
      wrong: [
        { value: 2 * J, why: "The ½ is missing. The first charges were brought over when the field was still weak.", mistake: "one-part-only", work: [`ε₀ E² × ${num(V)} = ${num(2 * J / 1000)} J`] },
        { value: u * 1000, why: "That's what a whole cubic meter would hold. The gap is much smaller.", mistake: "stopped-early", work: [`${num(u)} J in 1 m³`] },
        { value: J / E, why: `You squared the million, but not the ${num(E)} in front of it.`, mistake: "wrong-power", work: [`½ ε₀ × ${num(E)} × 10¹² × ${num(V)} = ${num(J / E / 1000)} J`] },
      ],
      typed: { unit: "mJ", hint: "The electric part of u is ½ ε₀ E². Then multiply by the volume of the gap." },
      solution: [`In each cubic meter: u = ½ ε₀ E² = ½ × 8.85 × 10⁻¹² × ${num(E * E)} × 10¹² = ${mid(u)} J.`, `The gap: ${num(side / 100)} × ${num(side / 100)} × ${num(gap / 1000)} = ${num(V)} m³.`, `${mid(u)} × ${num(V)} = ${num(J / 1000)} J, or ${num(J)} mJ.`],
      sense: "Air breaks down at 3 million V/m, so an air gap can never hold more than about 40 joules per cubic meter.",
      proof: () => { const q = EPS * E * 1e6 * (side / 100) ** 2, U = E * 1e6 * (gap / 1000); return area((x) => (U * x) / q, 0, q) * 1000; },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const mJ = r.pick([0.1, 0.5, 1, 2, 5, 10, 20]), fs = r.pick([20, 30, 50, 100, 200]), side = r.pick([5, 10, 20, 30, 50, 100]), S = (mJ * 1e-3) / (fs * 1e-15) / (side * 1e-6) ** 2, E = Math.sqrt(S / (EPS * C)) / 1e9;
    return {
      question: `A laser pulse has an energy of ${num(mJ)} mJ and lasts ${fs} femtoseconds (10⁻¹⁵ s). A lens focuses it onto a spot ${side} µm by ${side} µm. How strong is its electric field there, in billions of V/m? Treat the pulse as uniform, and use ε₀ c = 0.002655.`,
      right: { value: E, why: `The flow is energy / time / area = ${num(S)} W/m², and E = √(S / (ε₀ c)) = ${num(E)} × 10⁹ V/m.` },
      wrong: [
        { value: Math.sqrt((mJ * 1e-3) / (fs * 1e-15) / (EPS * C)) / 1e9, why: "That's the power, not the flow yet. You still have to divide by the area of the spot.", mistake: "one-part-only", work: [`${num(mJ)} × 10⁻³ / (${fs} × 10⁻¹⁵) = ${num((mJ * 1e-3) / (fs * 1e-15))} W`] },
        { value: S / (EPS * C) / 1e9, why: "That's E². You still have to take the root.", mistake: "wrong-power", work: [`${mid(S)} / 0.002655 = ${num(S / (EPS * C))}`] },
        { value: E * Math.SQRT2, why: "You counted only the electric half of the energy. The magnetic half is in the same pulse, so S = ε₀ c E² without a ½.", mistake: "one-part-only", work: [`√(2 × ${mid(S)} / 0.002655) = ${num(E * Math.SQRT2 * 1e9)}`] },
      ],
      typed: { unit: "billion V/m", hint: "Go from energy to watts, then to watts per square meter. Then use S = ε₀ c E²." },
      solution: [`The power is ${num(mJ)} × 10⁻³ J in ${fs} × 10⁻¹⁵ s, or ${mid((mJ * 1e-3) / (fs * 1e-15))} W.`, `Spread over (${side} × 10⁻⁶)² = ${num((side * 1e-6) ** 2)} m², that's S = ${mid(S)} W/m².`, `E² = S / (ε₀ c) = ${mid(S)} / 0.002655 = ${mid(S / (EPS * C))}.`, `The root is ${num(E * 1e9)} V/m, or ${num(E)} billion.`],
      sense: `An electron in a hydrogen atom feels about 500 billion V/m from its nucleus. ${E > 50 ? "A tenth of that is already enough to pull it off, so this pulse tears atoms apart." : "This pulse is weaker, but it shakes atoms hard."}`,
      proof: () => { const long = fs * 1e-15 * C, V = long * (side * 1e-6) ** 2, u = (mJ * 1e-3) / V; return solve((q) => EPS * q * q - u, 0, 1e14) / 1e9; },
    };
  }
  if (kind === 1) {
    const kW = r.pick([1, 2, 5, 10, 20, 50, 100, 200]), km = r.pick([1, 2, 3, 5, 8, 10, 15, 20, 30]), S = (kW * 1000) / (4 * Math.PI * (km * 1000) ** 2), E = Math.sqrt(S / (EPS * C)), twice = r.chance(0.35);
    if (twice) return {
      question: `You're ${km} km from a ${kW} kW radio transmitter, and the electric field of its waves there is ${num(E * 1000)} mV/m. Then the transmitter goes up to ${kW * 4} kW, and you drive to a place ${km * 2} km away from it. How strong is the field there?`,
      right: { value: E * 1000, why: "Four times the power makes the field √4 = 2 times as strong. Twice the distance cuts the flow to a quarter, and so the field to a half. The two changes cancel." },
      wrong: [
        { value: E * 2000, why: "You made the field 4 times as strong, like the power. But energy goes as the square of the field, so four times the power gives only twice the field.", mistake: "wrong-power", work: [`${mid(E * 1000)} × 4 / 2 = ${num(E * 2000)}`] },
        { value: E * 500, why: "You let the field drop with the square of the distance. The flow does that. The field drops only with the distance itself.", mistake: "wrong-power", work: [`${mid(E * 1000)} × 2 / 4 = ${num(E * 500)}`] },
        { value: E * 4000, why: "You let the field grow like the power, and you forgot that you're farther away.", mistake: "one-part-only", work: [`${mid(E * 1000)} × 4 = ${num(E * 4000)}`] },
      ],
      typed: { unit: "mV/m", hint: "What does each of the two changes do to the flow S? The field goes as the root of it." },
      solution: ["Start with the flow. It's proportional to the power, and it drops with the square of the distance.", "Four times the power makes it 4 times as strong, and twice the distance cuts it to a quarter. So S is the same as before.", `Since S = ε₀ c E², E is the same as before too: ${num(E * 1000)} mV/m.`],
      sense: "That's a handy rule. To get the same field at twice the distance, a transmitter needs four times the power.",
      proof: () => { const s = (kW * 4000) / (4 * Math.PI * (km * 2000) ** 2); return Math.sqrt(s / (EPS * C)) * 1000; },
    };
    return {
      question: `A radio transmitter sends out ${kW} kW, and we'll say it goes evenly in all directions. How strong is the electric field of its waves ${km} km away, averaged over the swings (the root of the average of E²), in mV/m? ε₀ c is 0.002655.`,
      right: { value: E * 1000, why: `The power spreads over 4π r² = ${mid(4 * Math.PI * (km * 1000) ** 2)} m². So S = ${mid(S)} W/m², and E = √(S / 0.002655) = ${num(E)} V/m.` },
      wrong: [
        { value: Math.sqrt((kW * 1000) / (Math.PI * (km * 1000) ** 2) / (EPS * C)) * 1000, why: "You used the area of a flat disc, π r². But the waves spread over a whole sphere, 4π r².", mistake: "wrong-surface", work: [`π r² = ${num(Math.PI * (km * 1000) ** 2)} m²`] },
        { value: (S / (EPS * C)) * 1000, why: "That's E². You still have to take the root.", mistake: "wrong-power", work: [`${mid(S)} / 0.002655 = ${num(S / (EPS * C))}`] },
        { value: E * 1000 * Math.SQRT2, why: "You counted only the electric half of the energy. The magnetic half is just as large.", mistake: "one-part-only", work: [`√(2 × ${mid(S)} / 0.002655) = ${num(E * Math.SQRT2)} V/m`] },
      ],
      typed: { unit: "mV/m", hint: "What area is the power spread over at this distance? That gives you S. Then use S = ε₀ c E²." },
      solution: ["Draw any sphere around the transmitter. All the power goes out through it, however big it is.", `Its area is 4π × (${num(km * 1000)})² = ${mid(4 * Math.PI * (km * 1000) ** 2)} m², so S = ${num(kW * 1000)} / ${below(4 * Math.PI * (km * 1000) ** 2)} = ${mid(S)} W/m².`, `E² = S / (ε₀ c) = ${mid(S)} / 0.002655 = ${mid(S / (EPS * C))}.`, `E = ${num(E)} V/m, or ${num(E * 1000)} mV/m.`],
      sense: "A radio can work with a thousandth of a volt per meter, so this transmitter reaches a long way.",
      proof: () => { const face = 1e4, share = face / (4 * Math.PI * (km * 1000) ** 2), u = (kW * 1000 * share) / face / C; return solve((q) => EPS * q * q - u, 0, 100) * 1000; },
    };
  }
  const B = r.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.3, 0.5, 0.8, 1, 1.5, 2, 3]), E = C * B / 1e6, magnet = B < 0.15 ? "a refrigerator magnet" : B < 0.9 ? "a strong loudspeaker magnet" : B < 1.2 ? "a magnet in a motor" : "the coil of a hospital MRI scanner", to = r.chance(0.5);
  return {
    question: to ? `Close to ${magnet} the field may be ${num(B)} T. How strong would an electric field have to be to hold just as much energy in each cubic meter, in millions of V/m?` : `Suppose you want to store energy in an electric field of ${num(E)} million V/m in empty space. How strong would a magnetic field have to be to hold just as much in each cubic meter, in tesla?`,
    right: { value: to ? E : B, why: `½ ε₀ E² = ½ ε₀ c² B² means E = c B. ${to ? `3 × 10⁸ × ${num(B)} = ${num(E * 1e6)} V/m.` : `B = ${num(E * 1e6)} / (3 × 10⁸) = ${num(B)} T.`}` },
    wrong: [
      { value: to ? (C * C * B) / 1e6 : (E * 1e6) / (C * C), why: "In the formula, c² goes with B². When you take the root, only one c is left.", mistake: "wrong-power", work: [to ? `9 × 10¹⁶ × ${num(B)} = ${num(C * C * B)} V/m` : `${num(E * 1e6)} / (9 × 10¹⁶) = ${num((E * 1e6) / (C * C))} T`] },
      { value: to ? B : E, why: "The two fields don't have the same number. In u there's a c² next to B².", mistake: "one-part-only" },
      { value: to ? C / B / 1e6 : C / (E * 1e6), why: "That's upside down. A stronger magnetic field has to match a stronger electric field.", mistake: "upside-down" },
    ],
    typed: { unit: to ? "million V/m" : "T", hint: "Set ½ ε₀ E² equal to ½ ε₀ c² B². What cancels?" },
    solution: ["In each cubic meter the electric field holds ½ ε₀ E², and the magnetic field holds ½ ε₀ c² B².", "Set them equal, and ½ ε₀ cancels: E² = c² B².", `Take the root and you get E = c B. ${to ? `3 × 10⁸ × ${num(B)} = ${num(E * 1e6)} V/m, or ${num(E)} million.` : `So B = E/c = ${num(E * 1e6)} / (3 × 10⁸) = ${num(B)} T.`}`],
    sense: "Air breaks down at 3 million V/m, which matches only a hundredth of a tesla. That's why motors run on magnetic fields.",
    proof: () => (to ? solve((q) => 0.5 * EPS * (q * 1e6) ** 2 - 0.5 * EPS * C * C * B * B, 0, 1e4) : solve((q) => 0.5 * EPS * C * C * q * q - 0.5 * EPS * (E * 1e6) ** 2, 0, 100)),
  };
}

/** Things with a glowing or warm wire: volts, amperes and length in cm. */
const HEATERS = [["The heating wire in a toaster", [115, 230], [2, 3, 4], [200, 250, 300, 400]], ["A heating wire in a car seat", [12], [2, 3, 4, 5], [150, 200, 300]], ["The heating wire in a hair dryer", [115, 230], [4, 5, 6], [250, 300, 400, 500]], ["A heating wire in a fish tank", [12, 24], [0.5, 1, 2], [40, 50, 60, 80]], ["A heating wire in a car's rear window", [12], [0.5, 0.8, 1], [90, 100, 120]]] as const;
function makeSides(r: Random, level: Level): Made | null {
  const [wire, volts, amps, lengths] = r.pick(HEATERS), V = r.pick(volts), I = r.pick(amps), L = r.pick(lengths), P = V * I;
  /** Watts on each square centimeter of the skin. Above about 25 the wire would melt. */
  const load = (mm: number) => P / ((Math.PI * mm * L) / 10);
  if (level === 1) {
    const whole = r.chance(0.25), part = r.pick([5, 10, 20]), mm = r.pick([0.2, 0.3, 0.4, 0.5]), ans = whole ? P : (P / L) * (r.chance(0.5) ? 1 : part), cm = whole ? L : Math.round((ans / P) * L);
    if (load(mm) > 25) return null;
    const made: Made = {
      question: `${wire} is ${L} cm long and ${mm} mm thick. The voltage along it is ${V} V, and the current is ${I} A. How much energy comes in through ${whole ? "its whole surface" : cm === 1 ? "the surface of each centimeter" : `the surface of a piece ${cm} cm long`} in each second?`,
      right: { value: ans, why: `Add up S over the surface and you get voltage times current. That's ${V} × ${I} = ${num(P)} W for the whole wire${whole ? "" : `, and ${cm}/${L} of that is ${num(ans)} W`}.` },
      wrong: [
        { value: 0, why: "It's natural to think that all the energy comes along inside the wire. But S points into the wire from all around, and it has no part along it.", mistake: "along-the-wire" },
        whole ? { value: P / L, why: "That's for one centimeter of the wire. The question asks about the whole surface.", mistake: "wrong-surface", work: [`${num(P)} / ${L} = ${num(P / L)} W`] } : { value: P, why: `That's what comes in through the whole ${L} cm.`, mistake: "stopped-early", work: [`${V} × ${I} = ${num(P)} W`] },
        { value: ans * mm, why: `You multiplied by the thickness, but it doesn't matter. A thinner wire has a stronger B at its surface, but less surface.`, mistake: "wrong-surface", work: [`${mid(ans)} × ${mm} = ${num(ans * mm)}`] },
        { value: whole ? V / I : (V * cm) / L, why: whole ? "That's the resistance. Power is voltage times current." : "That's the voltage along this piece. You still have to multiply by the current.", mistake: whole ? "upside-down" : "stopped-early", work: [whole ? `${V} / ${I} = ${num(V / I)}` : `${V} × ${cm} / ${L} = ${num((V * cm) / L)} V`] },
      ],
      typed: { unit: "W", hint: "S at the surface, times the area of the surface, comes out as voltage times current. Share that among the centimeters." },
      solution: ["E runs along the wire and B runs around it, so S points straight into the wire from all sides.", `S times the area of the skin is E L × I, and that's voltage times current: ${V} × ${I} = ${num(P)} W.`, whole ? "That's for the whole surface, and the thickness has dropped out." : `The piece is ${cm} of the ${L} centimeters, so it gets ${num(P)} × ${cm} / ${L} = ${num(ans)} W. The thickness has dropped out.`],
      sense: "That's exactly the heat this wire gives off. What comes in as field energy goes out as heat and light.",
      proof: () => { const a = mm / 2000, E = V / (L / 100), B = (2e-7 * I) / a, S = (E * B) / (4e-7 * Math.PI); return S * 2 * Math.PI * a * (cm / 100); },
    };
    return r.chance(0.35) ? withChoices(made, r.pick([[0, 1], [1, 2], [1, 3], [0, 1, 2], [0, 2, 3]]).map((i) => made.wrong[i])) : made;
  }
  if (level === 2) {
    if (r.chance(0.55)) {
      const mm = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1]), skin = Math.PI * mm * L * 10, ans = P / (skin / 100);
      if (load(mm) > 25) return null;
      return {
        question: `${wire} is ${L} cm long and has a diameter of ${num(mm)} mm. The voltage along it is ${V} V, and the current is ${I} A. How strong is the flow of energy S at its surface, in watts per square centimeter?`,
        right: { value: ans, why: `${num(P)} W come in through the skin, which has an area of π × ${num(mm / 10)} cm × ${L} cm = ${mid(skin / 100)} cm². That makes ${num(ans)} W/cm².` },
        wrong: [
          { value: P / ((Math.PI * mm * mm) / 400), why: "You used the cross section of the wire. The energy comes in through the skin, not through the ends.", mistake: "wrong-surface", work: [`${num(P)} / (π × ${num(mm / 20)}²) = ${num(P / ((Math.PI * mm * mm) / 400))} W/cm²`] },
          { value: ans / 2, why: `The distance around is 2π times the radius, and the radius is only half of ${num(mm)} mm.`, mistake: "wrong-surface", work: [`2π × ${num(mm / 10)} × ${L} = ${num(skin / 50)} cm²`] },
          { value: P / L, why: "That's what comes into one centimeter of the length. The skin of that piece isn't exactly one square centimeter.", mistake: "stopped-early", work: [`${num(P)} / ${L} = ${num(P / L)} W`] },
        ],
        typed: { unit: "W/cm²", hint: "How much power comes in altogether? Now peel off the skin of the wire and lay it flat. How big is it?" },
        solution: [`The total coming in is voltage times current: ${V} × ${I} = ${num(P)} W.`, `Peel off the skin and lay it flat. Its width is the distance around the wire, π × ${num(mm / 10)} = ${mid((Math.PI * mm) / 10)} cm, and it's ${L} cm long.`, `So its area is ${mid(skin / 100)} cm².`, `S = ${num(P)} / ${mid(skin / 100)} = ${num(ans)} W/cm².`],
        sense: "Sunlight brings 0.1 W to a square centimeter. The wire has to give off everything that comes in, and to do that it has to get hot.",
        proof: () => { const a = mm / 2000, E = V / (L / 100), B = (2e-7 * I) / a; return (E * B) / (4e-7 * Math.PI) / 1e4; },
      };
    }
    const a = r.pick([2, 3, 4, 5, 6, 8, 10]), h = r.pick([0.5, 1, 2, 3, 4, 5]), U = r.pick([50, 100, 200, 300, 400, 500]), mA = r.pick([2, 3, 5, 10, 20, 50]), W = (U * mA) / 1000, edge = (2 * Math.PI * a * h) / 10, ans = (W * 1000) / edge;
    return {
      question: `Two round plates of radius ${a} cm are ${num(h)} mm apart and are being charged with a steady ${mA} mA. At this moment there are ${U} V between them. How strong is the flow of energy at the open edge of the gap, in milliwatts per square centimeter?`,
      right: { value: ans, why: `${U} V × ${mA} mA = ${num(W * 1000)} mW come in through the edge, a band with an area of 2π × ${a} × ${num(h / 10)} = ${mid(edge)} cm². That's ${num(ans)} mW/cm².` },
      wrong: [
        { value: (W * 1000) / (Math.PI * a * a), why: "That's the area of a plate. But nothing comes through the plates. It all slides in from the sides, through the open edge.", mistake: "wrong-surface", work: [`${num(W * 1000)} / (π × ${a}²) = ${num((W * 1000) / (Math.PI * a * a))} mW/cm²`] },
        { value: W * 1000, why: "That's the power through the whole edge. Divide it by the area of the band.", mistake: "stopped-early", work: [`${U} × ${mA} = ${num(W * 1000)} mW`] },
        { value: ans * 2, why: "The distance around a circle is 2π times the radius. You used half of it.", mistake: "wrong-surface", work: [`π × ${a} × ${num(h / 10)} = ${num(edge / 2)} cm²`] },
      ],
      typed: { unit: "mW/cm²", hint: "How fast does the energy in the gap grow? And which surface does it come in through?" },
      solution: [`Each second, ${mA} thousandths of a coulomb are moved across against ${U} V. So the energy in the gap grows by ${U} × ${mA} = ${num(W * 1000)} mW.`, "E runs from plate to plate, so S lies flat, parallel to the plates. All of it comes in through the open edge.", `The edge is a band 2π × ${a} cm long and ${num(h / 10)} cm high, which makes ${mid(edge)} cm².`, `S = ${num(W * 1000)} / ${mid(edge)} = ${num(ans)} mW/cm².`],
      sense: "As the voltage grows, the same current brings in more and more.",
      proof: () => { const A = Math.PI * (a / 100) ** 2, E = U / (h / 1000), grows = mA / 1000 / (EPS * A); return ((0.5 * EPS * (a / 100) * E * grows) / 1e4) * 1000; },
    };
  }
  if (r.chance(0.55)) {
    const a = r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5]), b = a * r.pick([3, 4, 5, 6, 8]), x = round(a * r.pick([1.25, 1.5, 2, 2.5, 3, 4]), 4), share = (100 * Math.log(x / a)) / Math.log(b / a), kw = r.chance(0.5);
    if (x > 0.85 * b) return null;
    return {
      question: `An antenna cable has an inner wire of radius ${num(a)} mm, and around it a metal tube with an inner radius of ${num(b)} mm. ${kw ? "A transmitter feeds power into it" : "It carries a signal"}. What percentage of the power flows within ${num(x)} mm of the center?`,
      right: { value: share, why: `Each thin ring carries I times its bit of the voltage. So the share of the power is the share of the voltage, ln(${num(x / a)}) / ln(${num(b / a)}) = ${num(share)}%.` },
      wrong: [
        { value: (100 * (x * x - a * a)) / (b * b - a * a), why: "You spread the power evenly over the area. But the flow is strongest right at the inner wire and drops with the square of the distance.", mistake: "wrong-power", work: [`(${num(x)}² − ${num(a)}²) / (${num(b)}² − ${num(a)}²) = ${num((100 * (x * x - a * a)) / (b * b - a * a))}%`] },
        { value: (100 * (x - a)) / (b - a), why: "You took the share of the distance from wire to tube. But the field is stronger near the wire, so more of the voltage is there.", mistake: "wrong-power", work: [`(${num(x)} − ${num(a)}) / (${num(b)} − ${num(a)}) = ${num((100 * (x - a)) / (b - a))}%`] },
        { value: 100 - share, why: `That's the share that flows farther out than ${num(x)} mm.`, mistake: "stopped-early", work: [`100 − ${mid(share)} = ${num(100 - share)}%`] },
      ],
      typed: { unit: "%", hint: "The power through each thin ring is I × E dr. So how much of the voltage lies between the wire and this distance? E drops as 1/r." },
      solution: ["In the gap E drops as 1/r, and so does B. So the flow S drops as 1/r².", "A thin ring has the area 2π r dr, so the power through it is I × E dr. That's the current times the bit of voltage across the ring.", "The current is the same for every ring. So the share of the power is the share of the voltage.", `A field like 1/r adds up to a logarithm: ln(${num(x)}/${num(a)}) / ln(${num(b)}/${num(a)}) = ${mid(Math.log(x / a))} / ${mid(Math.log(b / a))} = ${num(share / 100)}, or ${num(share)}%.`],
      sense: "That's more than its share of the space, because the power crowds around the inner wire. None of it runs inside the copper.",
      proof: () => (100 * area((q) => (2 * Math.PI * q) / (q * q), a, x)) / area((q) => (2 * Math.PI * q) / (q * q), a, b),
    };
  }
  const part = r.pick([[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5]] as const), q = part[0] / part[1], mW = r.pick([10, 20, 40, 50, 60, 80, 100, 200, 500]), wireCase = r.chance(0.45), ans = mW * q * q, unit = wireCase ? "W" : "mW";
  return {
    question: wireCase ? `A thick heating rod with an evenly spread current takes in ${mW} W through its surface. Now imagine a smaller cylinder inside the rod, around the same axis, with ${part[0]}/${part[1]} of its radius. How much energy goes in through the side of that cylinder in each second?` : `Two round plates are being charged, and at this moment ${mW} mW come in through the open edge of the gap. Now imagine a smaller cylinder inside the gap, around the same axis, with ${part[0]}/${part[1]} of the radius of the plates. How much energy comes in through the side of that cylinder in each second?`,
    right: { value: ans, why: `The cylinder has ${part[0]}/${part[1]} squared of the volume, and each cubic centimeter takes up the same amount. ${mW} × (${part[0]}/${part[1]})² = ${num(ans)} ${unit}.` },
    wrong: [
      { value: mW, why: `Some of the energy stays behind on the way in. The space farther out takes it up ${wireCase ? "as heat" : "in its growing field"}.`, mistake: "one-part-only" },
      { value: mW * q, why: "S itself does drop in step with the radius. But the surface shrinks by the same factor, so the power goes as the square.", mistake: "wrong-power", work: [`${mW} × ${part[0]} / ${part[1]} = ${num(mW * q)} ${unit}`] },
      { value: mW * (1 - q * q), why: `That's what stays in the space outside the smaller cylinder.`, mistake: "stopped-early", work: [`${mW} − ${num(ans)} = ${num(mW * (1 - q * q))} ${unit}`] },
      { value: 0, why: "The energy doesn't stop at the outer surface. It keeps going toward the middle, and there's less and less of it on the way.", mistake: "one-part-only" },
    ],
    typed: { unit, hint: "What goes in through the smaller cylinder has to feed the space inside it. How big is that space compared with the whole?" },
    solution: [`What comes in through a surface is what the space inside takes up, ${wireCase ? "as heat" : "as field energy"}.`, wireCase ? "The current is spread evenly, so E · j is the same everywhere in the rod." : "E is the same everywhere in the gap and grows at the same rate, so each cubic centimeter takes up the same amount.", `The space within ${part[0]}/${part[1]} of the radius is (${part[0]}/${part[1]})² = ${mid(q * q)} of the whole.`, `${mW} × ${mid(q * q)} = ${num(ans)} ${unit}.`],
    sense: "On the axis itself nothing arrives any more. S gets weaker toward the middle and is zero there.",
    // Another way: B inside goes with the distance from the axis, so S does too. Then S times the smaller surface.
    proof: () => { const flow = (x: number) => x, skin = (x: number) => 2 * Math.PI * x; return (mW * flow(q) * skin(q)) / (flow(1) * skin(1)); },
  };
}

function makePush(r: Random, level: Level): Made | null {
  if (level === 1) {
    const [what, powers, unit, k] = r.pick([["A steel-cutting laser sends", [1500, 2000, 3000, 4000, 6000, 9000], "µN", 1e6], ["A headlight sends", [12, 15, 30, 60], "nN", 1e9], ["A searchlight sends", [300, 600, 900, 1500], "nN", 1e9], ["A laboratory laser sends", [3, 6, 9, 15, 30], "nN", 1e9], ["A military laser sends", [30000, 60000, 90000, 150000], "µN", 1e6]] as const), P = r.pick(powers), back = r.chance(0.5), one = (P / C) * k, F = back ? 2 * one : one, wall = back ? r.pick(["a mirror that reflects all of it straight back", "a silver plate that reflects all of it straight back"]) : r.pick(["a black plate that absorbs all of it", "a sooty wall that absorbs all of it"]);
    const made: Made = {
      question: `${what} a steady beam of ${num(P)} W straight at ${wall}. How hard does the light push, in ${unit === "µN" ? "millionths" : "billionths"} of a newton?`,
      right: { value: F, why: `The arriving light pushes with P/c = ${num(one)} ${unit}${back ? ", and it leaves with just as much momentum the other way, so the push is twice that" : ". It gets absorbed, so that's all"}.` },
      wrong: [
        back ? { value: one, why: "That would be right if the light were absorbed. This light also gets sent back, and that takes just as much again.", mistake: "forgot-the-way-back", work: [`${num(P)} / (3 × 10⁸) = ${num(P / C)} N`] } : { value: 2 * one, why: "The factor 2 belongs to a mirror. Here the light stays, so it hands over its momentum just once.", mistake: "forgot-the-way-back", work: [`2 × ${num(P)} / (3 × 10⁸) = ${num((2 * P) / C)} N`] },
        { value: 0, why: "Light has no rest mass, but it does have momentum. If it didn't, sails in space wouldn't work.", mistake: "only-the-things" },
        { value: F / 2 / (back ? 2 : 1), why: "There's no half here. The electric and the magnetic field each hold half of the energy, and the momentum U/c counts both.", mistake: "one-part-only", work: [`½ × ${num(P)} / (3 × 10⁸) = ${num(P / C / 2)} N`] },
      ],
      typed: { unit, hint: "Watts divided by the speed of light is the momentum that arrives in each second. What happens to it then?" },
      solution: [`Light with energy U has momentum U/c. ${num(P)} J arrive in each second, so the momentum arriving each second is ${num(P)} / (3 × 10⁸) = ${num(P / C)} kg·m/s.`, back ? "It leaves with the same amount the other way, so its momentum changes by twice as much." : "The light is absorbed, so all of that is handed over once.", `Momentum per second is force, so the push is ${num(F / k)} N, or ${num(F)} ${unit}.`],
      sense: P > 20000 ? "Even this beam pushes less than a small coin weighs. Long before you felt the push, the heat would have done its work." : "That's far too little to feel. You'd notice the heat of the light long before its push.",
      proof: () => { const u = P / 1e-4 / C, one_ = (u / C) * 1e-4 * C, before = one_, after = back ? -one_ : 0; return (before - after) * k; },
    };
    return r.chance(0.35) ? withChoices(made) : made;
  }
  if (level === 2) {
    const side = r.pick([5, 10, 14, 20, 30, 40, 50, 100]), [place, S] = r.pick([["near the Earth", 1360], ["near Venus", 2600], ["near Mars", 590]] as const), R = r.pick([0.5, 0.6, 0.8, 0.9, 1]), N = (S * side * side) / C, F = N * (1 + R) * 1000, mass = r.pick([5, 10, 20, 50]), speed = r.chance(0.4), aMM = F / mass;
    const share = R === 1 ? "reflects all the light straight back" : `reflects ${num(R * 100)}% of the light straight back and absorbs the rest`;
    if (speed) return {
      question: `A space probe with a total mass of ${mass} kg has unfolded a sail of ${side} m by ${side} m ${place}, where sunlight brings ${num(S)} W to each square meter. The sail faces the Sun and ${share}. What acceleration does the light give the probe, in thousandths of a m/s²?`,
      right: { value: aMM, why: `The push is ${num(1 + R)} × ${num(S)} × ${num(side * side)} / (3 × 10⁸) = ${mid(F / 1000)} N. Divide by ${mass} kg and you get ${num(aMM / 1000)} m/s².` },
      wrong: [
        { value: (N * 1000) / mass, why: "You counted only the arriving light. The reflected light pushes a second time.", mistake: "forgot-the-way-back", work: [`${mid(N)} / ${mass} = ${num(N / mass)} m/s²`] },
        { value: F, why: "That's the push in thousandths of a newton. You still have to divide by the mass.", mistake: "stopped-early", work: [`${num(F / 1000)} N`] },
        ...(R < 1 ? [{ value: (2 * N * 1000) / mass, why: "Only part of the light is reflected and counts twice. The rest counts once.", mistake: "one-part-only", work: [`2 × ${mid(N)} / ${mass} = ${num((2 * N) / mass)} m/s²`] }] : [{ value: F * mass, why: "You multiplied by the mass. But a heavier probe has to speed up less.", mistake: "upside-down", work: [`${mid(F / 1000)} × ${mass} = ${num((F * mass) / 1000)}`] }]),
      ],
      typed: { unit: "mm/s²", hint: "First find the power on the sail, then the push. Divide the push by the mass to get the acceleration." },
      solution: [`The sail catches ${num(S)} × ${num(side * side)} = ${num(S * side * side)} W.`, `The arriving light pushes with ${num(S * side * side)} / (3 × 10⁸) = ${mid(N)} N.`, `${R === 1 ? "All of it is reflected and pushes again" : `${num(R * 100)}% of it is reflected and pushes again`}: ${num(1 + R)} × ${mid(N)} = ${mid(F / 1000)} N.`, `a = ${mid(F / 1000)} / ${mass} = ${num(aMM / 1000)} m/s², or ${num(aMM)} thousandths.`],
      sense: `In one day that adds up to ${num((aMM / 1000) * 86400, 2)} m/s. The push never stops, and it doesn't use any fuel.`,
      proof: () => { let p = 0; for (let i = 0; i < 1000; i++) { const U = (S * side * side) / 1000; p += U / C; p += (R * U) / C; } return (p / mass) * 1000; },
    };
    return {
      question: `A sail of ${side} m by ${side} m faces the Sun ${place}, where sunlight brings ${num(S)} W to each square meter. It ${share}. How hard does the light push on it, in thousandths of a newton?`,
      right: { value: F, why: `The arriving light pushes with ${num(S)} × ${num(side * side)} / (3 × 10⁸) = ${num(N)} N, and the reflected light adds ${R === 1 ? "just as much" : `${num(R)} times as much`}. Together that's ${num(F / 1000)} N.` },
      wrong: [
        { value: N * 1000, why: "You counted only the arriving light. The reflected light pushes a second time.", mistake: "forgot-the-way-back", work: [`${num(S * side * side)} / (3 × 10⁸) = ${num(N)} N`] },
        ...(R < 1 ? [{ value: 2 * N * 1000, why: "Only part of the light is reflected and counts twice. The rest counts once.", mistake: "one-part-only", work: [`2 × ${mid(N)} = ${num(2 * N)} N`] }] : []),
        { value: (F / side), why: `A square of ${side} m by ${side} m has ${num(side * side)} square meters, not ${side}.`, mistake: "wrong-surface", work: [`${num(S)} × ${side} / (3 × 10⁸) × ${num(1 + R)} = ${num(F / side / 1000)} N`] },
        { value: N * R * 1000, why: "That's only the push of the light on its way out. But all the light also pushed when it arrived, whether it was absorbed or reflected.", mistake: "one-part-only", work: [`${num(R)} × ${mid(N)} = ${num(R * N)} N`] },
      ],
      typed: { unit: "mN", hint: "All the light pushes once when it arrives. The reflected part pushes once more." },
      solution: [`The sail catches ${num(S)} × ${num(side * side)} = ${num(S * side * side)} W.`, `Divide by c, and the arriving light brings ${mid(N)} kg·m/s in each second. That's a push of ${mid(N)} N.`, `${R === 1 ? "All of it is reflected" : `${num(R * 100)}% of it is reflected`} and pushes once more, with ${mid(R * N)} N.`, `Together that's ${num(F / 1000)} N, or ${num(F)} mN.`],
      sense: `That's the weight of ${num((F / 1000 / g) * 1000)} g on Earth. But in space nothing works against the push, so it adds up.`,
      proof: () => { const photon = 4e-19, count = (S * side * side) / photon; return count * (photon / C) * (1 - R) * 1000 + count * R * ((2 * photon) / C) * 1000; },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const mg = r.pick([0.1, 0.2, 0.5, 1, 2, 5, 10, 20]), black = r.chance(0.4), P = (mg * 1e-6 * g * C) / (black ? 1 : 2), thing = black ? "black flake of soot" : "piece of mirror foil that reflects all the light straight back", kW = P / 1000;
    return {
      question: `A laser shines straight up, and floating in its beam is a ${num(mg)} mg ${thing}. How strong must the beam be, in kilowatts, if all of it hits the ${black ? "flake" : "foil"}?`,
      right: { value: kW, why: `The weight is ${num(mg * 1e-6 * g)} N. The push is ${black ? "P/c" : "2 P/c"}, so P = ${black ? "" : "½ × "}${num(mg * 1e-6 * g)} × 3 × 10⁸ = ${num(P)} W.` },
      wrong: [
        { value: black ? kW / 2 : kW * 2, why: black ? "Soot absorbs the light, so the push is P/c and not twice that." : "The light is reflected, so it pushes twice. Half the power is enough.", mistake: "forgot-the-way-back", work: [`${black ? "½ × " : ""}${num(mg * 1e-6 * g)} × 3 × 10⁸ = ${num(black ? P / 2 : P * 2)} W`] },
        { value: kW / g, why: "You used the mass where the weight belongs. Each kilogram weighs 9.8 N.", mistake: "one-part-only", work: [`${num(mg * 1e-6)} × 3 × 10⁸${black ? "" : " / 2"} = ${num(P / g)} W`] },
        { value: P / C, why: `You divided ${num(P)} W by c, or stopped at a force. The power has to be the force times c, and c is a huge number.`, mistake: "upside-down", work: [`${num(P)} / (3 × 10⁸) = ${num(P / C)}`] },
      ],
      typed: { unit: "kW", hint: "The push of the light has to equal the weight. How hard do P watts push on something like this?" },
      solution: [`It floats when the push of the light equals the weight: ${num(mg)} × 10⁻⁶ × 9.8 = ${num(mg * 1e-6 * g)} N.`, black ? "Absorbed light pushes with P/c." : "Light that's reflected straight back pushes with 2 P/c.", `So P = ${num(mg * 1e-6 * g)} × 3 × 10⁸${black ? "" : " / 2"} = ${num(P)} W, or ${num(kW)} kW.`],
      sense: black ? "In reality the soot would burn up at once. The push is weak, but the heat isn't." : "People really do hold tiny glass beads in the air with laser light, but those weigh less than a millionth of a gram.",
      proof: () => solve((p) => { let q = 0; for (let i = 0; i < 50; i++) q += (black ? 1 : 2) * ((p * 1000 * 0.02) / C); return q - mg * 1e-6 * g; }, 0, 1e6),
    };
  }
  if (kind === 1) {
    const [co, si, c] = r.pick([[4, 3, 5], [3, 4, 5], [12, 5, 13], [5, 12, 13], [15, 8, 17], [24, 7, 25]] as const), side = r.pick([10, 20, 30, 50]), S = 1360, straight = (2 * S * side * side * 1000) / C, F = straight * (co / c) ** 2, tilt = (Math.acos(co / c) * 180) / Math.PI;
    return {
      question: `A mirror sail of ${side} m by ${side} m near the Earth gets sunlight of 1,360 W/m². The crew turns it by ${num(tilt)}°, so the light comes in at a slant (the cosine is ${co}/${c}) and is reflected off to the side. The push is at a right angle to the sail. How hard does the light push, in thousandths of a newton?`,
      right: { value: F, why: `Turned by this angle, the sail catches ${co}/${c} of the light, and only ${co}/${c} of the momentum gets reversed. So the push is ${mid(straight)} × (${co}/${c})² = ${num(F)} mN.` },
      wrong: [
        { value: straight, why: "That's the push on a sail that faces the Sun. When it's turned, it catches less light, and the light isn't sent straight back.", mistake: "one-part-only", work: [`2 × 1,360 × ${num(side * side)} / (3 × 10⁸) = ${num(straight / 1000)} N`] },
        { value: (straight * co) / c, why: "The cosine comes in twice. The sail catches less light, and only the part of the momentum at a right angle to the sail gets reversed.", mistake: "wrong-power", work: [`${mid(straight)} × ${co} / ${c} = ${num((straight * co) / c)} mN`] },
        { value: straight * (si / c) ** 2, why: "You used the sine. But a sail that's hardly turned must feel almost the full push, so it has to be the cosine.", mistake: "lost-sign", work: [`${mid(straight)} × (${si}/${c})² = ${num(straight * (si / c) ** 2)} mN`] },
        { value: F / 2, why: "The light isn't absorbed. It's reflected, and that gives the second half of the push.", mistake: "forgot-the-way-back", work: [`½ × ${mid(F)} = ${num(F / 2)} mN`] },
      ],
      typed: { unit: "mN", hint: "How much light does the turned sail catch? And which part of the light's momentum changes?" },
      solution: [`Facing the Sun, the push would be 2 × 1,360 × ${num(side * side)} / (3 × 10⁸) = ${mid(straight / 1000)} N, or ${mid(straight)} mN.`, `Seen from the Sun, the turned sail looks narrower by the factor ${co}/${c}, so it catches that much less light.`, `Light that bounces off a slanted mirror keeps its momentum along the mirror. Only the part at a right angle to it gets reversed, and that's ${co}/${c} of the whole.`, `Both factors together: ${mid(straight)} × ${mid((co / c) ** 2)} = ${num(F)} mN.`],
      sense: "That's how a sail like this steers. The push no longer points straight away from the Sun, so it can speed the ship up along its path or slow it down.",
      proof: () => { const n: Arrow = [co / c, si / c, 0], come: Arrow = [1, 0, 0], along = dot(come, n), off: Arrow = [come[0] - 2 * along * n[0], come[1] - 2 * along * n[1], 0], each = ((S * side * side * along) / C) * 1000; return Math.hypot(come[0] - off[0], come[1] - off[1]) * each; },
    };
  }
  const M = r.pick([100, 200, 500, 1000, 2000]), L = r.pick([2, 3, 5, 6, 10, 12, 15]), MJ = r.pick([0.5, 1, 2, 3, 4, 5, 8]), far = (MJ * 1e6 * L) / (C * C * M), v = (MJ * 1e6) / (C * M), F15 = far * 1e15, mass = r.chance(0.4);
  if (mass) return {
    question: `A closed box floats at rest in space. It has a mass of ${num(M)} kg and is ${L} m long. A lamp at the back end sends a flash of ${num(MJ)} million joules to the front end, where it's absorbed. How much mass must the flash have brought to the front if the center of mass of the whole box stays put? Give trillionths of a kilogram (10⁻¹² kg).`,
    right: { value: ((MJ * 1e6) / (C * C)) * 1e12, why: `m L = M × (distance the box moves back), and that gives m = U/c² = ${num(MJ * 1e6)} / (9 × 10¹⁶) = ${num((MJ * 1e6) / (C * C))} kg. M and L drop out.` },
    wrong: [
      { value: ((MJ * 1e6) / C) * 1e12, why: "That's U/c, the momentum of the flash. To get its mass, divide by c once more.", mistake: "stopped-early", work: [`${num(MJ * 1e6)} / (3 × 10⁸) = ${num((MJ * 1e6) / C)}`] },
      { value: 0, why: "Then the box would have moved its own center of mass all by itself, and no closed box can do that.", mistake: "only-the-things" },
      { value: ((2 * MJ * 1e6) / (C * C)) * 1e12, why: "The factor 2 belongs to a mirror. Here the flash is absorbed at the front.", mistake: "forgot-the-way-back", work: [`2 × ${num(MJ * 1e6)} / (9 × 10¹⁶) = ${num((2 * MJ * 1e6) / (C * C))} kg`] },
    ],
    typed: { unit: "× 10⁻¹² kg", hint: "The box moves back a little while the flash is on its way. What has to go forward by the length L to balance that?" },
    solution: [`The flash has momentum U/c, so the box moves back with M v = U/c until the flash arrives.`, "That takes a time L/c, so the box moves back by U L/(c² M).", "For the center of mass to stay put, some mass m must have gone forward by L, with m L = M × U L/(c² M).", `M and L cancel: m = U/c² = ${num(MJ * 1e6)} / (9 × 10¹⁶) = ${num((MJ * 1e6) / (C * C))} kg.`],
    sense: "The length and the mass of the box don't matter. Energy has mass, whatever its form.",
    proof: () => { const back = v * (L / C); return ((M * back) / L) * 1e12; },
  };
  return {
    question: `A closed box floats at rest in space. It has a mass of ${num(M)} kg and is ${L} m long. A lamp at the back end sends a flash of ${num(MJ)} million joules to the front end, where it's absorbed. How far has the box moved when it's all over, in units of 10⁻¹⁵ m, about the size of an atomic nucleus?`,
    right: { value: F15, why: `While the flash is in flight, for a time L/c, the box moves back at U/(c M). That makes U L/(c² M) = ${num(far)} m.` },
    wrong: [
      { value: 2 * F15, why: "The factor 2 belongs to a mirror. Here the flash is absorbed, and the box stops at once.", mistake: "forgot-the-way-back", work: [`2 × ${mid(far)} = ${num(2 * far)} m`] },
      { value: 0, why: "The flash carries momentum, so the box has to move the other way while the flash is in flight. When it stops, it's no longer where it was.", mistake: "only-the-things" },
      { value: F15 / L, why: `You left out the length. The longer the flash is in flight, the farther the box goes.`, mistake: "one-part-only", work: [`${num(MJ * 1e6)} / (9 × 10¹⁶ × ${num(M)}) = ${num(far / L)}`] },
    ],
    typed: { unit: "× 10⁻¹⁵ m", hint: "How fast does the box move while the flash is in flight? And how long does the flight take?" },
    solution: [`The flash has momentum U/c = ${num(MJ * 1e6)} / (3 × 10⁸) = ${mid((MJ * 1e6) / C)} kg·m/s.`, `The box gets the same amount backward, so its speed is v = ${mid((MJ * 1e6) / C)} / ${num(M)} = ${mid(v)} m/s.`, `The flash takes ${L} / (3 × 10⁸) = ${mid(L / C)} s to get across, and then the box stops again.`, `So the box has moved ${mid(v)} × ${mid(L / C)} = ${num(far)} m.`],
    sense: "No instrument could detect it. But the argument doesn't care how small it is: the light must have carried mass forward.",
    proof: () => { const m = (MJ * 1e6) / (C * C); return ((m * L) / M) * 1e15; },
  };
}

function makeTurning(r: Random, level: Level): Made | null {
  /** More charge than about 2 µC would leak from the ring into the air as sparks. */
  // A flux Φ in mT·m² through a ring of radius `cm`: with more than about 1 T over the whole ring no coil can make it.
  const tooMuch = (flux: number, cm: number) => flux / 1000 > Math.PI * (cm / 100) ** 2;
  const Q = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.5, 2]), who = r.pick(PEOPLE);
  if (level === 1) {
    const F = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30]), rad = r.pick([5, 8, 10, 15, 20]), L = (Q * F) / (2 * Math.PI), ask = r.pick(["L", "L", "L", "Q", "F"] as const), right = { L, Q, F }[ask], unit = { L: "× 10⁻⁹ kg·m²/s", Q: "µC", F: "mT·m²" }[ask];
    if (tooMuch(F, rad)) return null;
    const told = { L: `The ring carries ${num(Q)} µC, and there's a flux of ${F} mT·m² through it. Then the current in the coil dies away. How much angular momentum does the ring get?`, Q: `There's a flux of ${F} mT·m² through the ring. The current in the coil dies away, and the ring gets an angular momentum of ${mid(L)} × 10⁻⁹ kg·m²/s. How big is its charge?`, F: `The ring carries ${num(Q)} µC. The current in the coil dies away, and the ring gets an angular momentum of ${mid(L)} × 10⁻⁹ kg·m²/s. How big was the flux through it?` }[ask];
    return {
      question: `${who} hangs up a light plastic ring of radius ${rad} cm so that it can turn freely, with a coil in the middle. ${told}`,
      right: { value: right, why: ask === "L" ? `It gets Q Φ/(2π) = ${num(Q)} × 10⁻⁶ × ${F} × 10⁻³ / 6.283 = ${num(L)} × 10⁻⁹.` : `L = Q Φ/(2π), so ${ask === "Q" ? "Q = 2π L/Φ" : "Φ = 2π L/Q"} = 6.283 × ${mid(L)} / ${ask === "Q" ? F : num(Q)} = ${num(right)}.` },
      wrong: ask === "L" ? [
        { value: Q * F, why: "The 2π is missing. It comes in because the electric field is spread along the whole distance around the ring, 2π r.", mistake: "one-part-only", work: [`${num(Q)} × ${F} = ${num(Q * F)}`] },
        { value: (L * rad) / 100, why: "You multiplied by the radius, but it drops out. A bigger ring has a weaker field at its rim, but a longer lever arm.", mistake: "wrong-surface", work: [`${mid(L)} × ${num(rad / 100)} = ${num((L * rad) / 100)}`] },
        { value: L / (rad / 100), why: "That's the momentum along the rim, the push added up over time. Multiply by the lever arm to get the angular momentum, and the radius drops out.", mistake: "stopped-early", work: [`${mid(L)} / ${num(rad / 100)} = ${num(L / (rad / 100))}`] },
        { value: 0, why: "Nothing you could see was turning before. But the crossed fields held this angular momentum, and the ring gets it.", mistake: "still-means-nothing" },
      ] : [
        { value: right / (2 * Math.PI), why: "The 2π is missing. In L = Q Φ/(2π) it's below the line, so here it goes on top.", mistake: "one-part-only", work: [`${mid(L)} / ${ask === "Q" ? F : num(Q)} = ${num(right / (2 * Math.PI))}`] },
        { value: right / (4 * Math.PI ** 2), why: "The 2π ended up on the wrong side of the line.", mistake: "upside-down", work: [`${mid(L)} / (6.283 × ${ask === "Q" ? F : num(Q)}) = ${num(right / (4 * Math.PI ** 2))}`] },
        { value: (right * rad) / 100, why: "You used the radius of the ring, but it drops out of the result.", mistake: "wrong-surface", work: [`${num(right)} × ${num(rad / 100)} = ${num((right * rad) / 100)}`] },
      ],
      typed: { unit, hint: "The ring gets Q Φ/(2π), whatever its size and however fast the current dies." },
      solution: ["While the flux falls, there's an electric field around the coil. E × 2π r along the ring is the rate at which the flux falls.", "The torque is Q E r, which is Q/(2π) times that rate. The radius has dropped out.", `Add that up until the flux is gone, and you get L = Q Φ/(2π).${ask === "L" ? "" : ` Solve for the unknown: ${ask === "Q" ? "Q = 2π L/Φ" : "Φ = 2π L/Q"}.`}`, ask === "L" ? `${num(Q)} × 10⁻⁶ × ${F} × 10⁻³ / 6.283 = ${num(L)} × 10⁻⁹ kg·m²/s.` : `6.283 × ${mid(L)} × 10⁻⁹ / (${ask === "Q" ? `${F} × 10⁻³` : `${num(Q)} × 10⁻⁶`}) = ${num(ask === "Q" ? Q * 1e-6 : F * 1e-3)}, so ${num(right)} ${unit}.`],
      sense: "That's a tiny amount. Even a light ring would take many hours or days to turn around once.",
      proof: () => { const R = rad / 100, gain = (q: number, f: number) => { let l = 0, flux = f; for (let i = 0; i < 2000; i++) { const next = f * Math.exp(-i / 100), E = (flux - next) / (2 * Math.PI * R); l += q * E * R; flux = next; } return l; }; return ask === "L" ? gain(Q, F) : ask === "Q" ? solve((q) => gain(q, F) - L, 0.001, 1000) : solve((f) => gain(Q, f) - L, 0.001, 1000); },
    };
  }
  const coil = r.pick([2, 3, 4, 5, 6]), ring = coil + r.pick([2, 3, 4, 5, 8, 10]), B = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.8, 1]), flux = B * Math.PI * (coil / 100) ** 2, L = (Q * 1e-6 * flux) / (2 * Math.PI), nano = L * 1e9;
  if (level === 2) {
    if (nano < 0.02) return null;
    if (r.chance(0.5)) return {
      question: `A long coil of radius ${coil} cm has a uniform field of ${num(B)} T inside and almost none outside. Around it hangs a plastic ring of radius ${ring} cm with a charge of ${num(Q)} µC on its rim. The current is switched off. How much angular momentum does the ring get, in 10⁻⁹ kg·m²/s?`,
      right: { value: nano, why: `The flux is B times the area of the coil: ${num(B)} × π × ${num(coil / 100)}² = ${mid(flux)} T·m². Then Q Φ/(2π) = ${num(nano)} × 10⁻⁹.` },
      wrong: [
        { value: nano * (ring / coil) ** 2, why: "You used the area of the ring. But the field fills only the coil, and there's none between the coil and the ring.", mistake: "wrong-surface", work: [`${num(B)} × π × ${num(ring / 100)}² = ${num(B * Math.PI * (ring / 100) ** 2)} T·m²`] },
        { value: nano * 2 * Math.PI, why: "You forgot to divide by 2π.", mistake: "one-part-only", work: [`${num(Q)} × 10⁻⁶ × ${mid(flux)} = ${num(L * 2 * Math.PI)}`] },
        { value: 0, why: "It's true that there's almost no magnetic field where the charge sits. But while the flux falls, there's an electric field all around the coil, and that pushes the charge.", mistake: "only-the-things" },
      ],
      typed: { unit: "× 10⁻⁹ kg·m²/s", hint: "Which area does the flux go through, the coil's or the ring's?" },
      solution: ["The flux through the ring is the field added up over its area, and only the part inside the coil has any field.", `Φ = B × π a² = ${num(B)} × π × (${num(coil / 100)})² = ${mid(flux)} T·m².`, `The ring gets Q Φ/(2π) = ${num(Q)} × 10⁻⁶ × ${mid(flux)} / 6.283 = ${num(L)} kg·m²/s.`, `That's ${num(nano)} × 10⁻⁹.`],
      sense: `The ring's radius of ${ring} cm doesn't matter, as long as the ring goes around the whole coil.`,
      proof: () => { const R = ring / 100, a = coil / 100, steps = 500; let l = 0; for (let i = 0; i < steps; i++) { const falls = area((x) => 2 * Math.PI * x * (x < a ? B / steps : 0), 0, a, 50); l += (Q * 1e-6 * falls * R) / (2 * Math.PI * R); } return l * 1e9; },
    };
    const F = r.pick([5, 10, 20, 30]), grams = r.pick([5, 8, 10, 20, 30]), rad = r.pick([8, 10, 12, 15, 20]), L2 = (Q * 1e-6 * F * 1e-3) / (2 * Math.PI), inertia = (grams / 1000) * (rad / 100) ** 2, T = (2 * Math.PI * inertia) / L2 / 3600;
    if (tooMuch(F, rad) || T < 5 || T > 400) return null;
    return {
      question: `A plastic ring of ${grams} g and radius ${rad} cm hangs so that it can turn freely. All its mass and a charge of ${num(Q)} µC are in the rim. A coil sends a flux of ${F} mT·m² through it, and then the current dies away. How many hours does the ring take to turn around once?`,
      right: { value: T, why: `It gets L = Q Φ/(2π) = ${mid(L2)} kg·m²/s, and L = m r² ω. So ω = ${mid(L2 / inertia)} radians per second, and a full turn takes ${num(T)} hours.` },
      wrong: [
        { value: T / (2 * Math.PI), why: "That's the time for one radian. A full turn is 2π radians.", mistake: "stopped-early", work: [`1 / ${below(L2 / inertia)} = ${num(inertia / L2)} s`] },
        { value: T / (rad / 100), why: "The radius is squared in m r², once for the speed of the rim and once for the lever arm.", mistake: "wrong-power", work: [`m r = ${num((grams / 1000) * (rad / 100))}`] },
        { value: T / 2, why: "You used only half of m r². ½ m r² is for a solid disc, where much of the mass sits closer to the center. Here it's all in the rim.", mistake: "one-part-only", work: [`½ m r² = ${num(inertia / 2)} kg·m²`] },
      ],
      typed: { unit: "h", hint: "First L = Q Φ/(2π). Then L = m r² ω, and one turn is 2π radians." },
      solution: [`It gets L = Q Φ/(2π) = ${num(Q)} × 10⁻⁶ × ${F} × 10⁻³ / 6.283 = ${mid(L2)} kg·m²/s.`, `All its mass is at the distance r, so L = m r² ω, with m r² = ${num(grams / 1000)} × ${num(rad / 100)}² = ${mid(inertia)} kg·m².`, `ω = ${mid(L2)} / ${below(inertia)} = ${mid(L2 / inertia)} radians per second.`, `One turn is 2π = 6.283 radians: 6.283 / ${below(L2 / inertia)} = ${num(T * 3600)} s, or ${num(T)} hours.`],
      sense: "That's so slow that nobody found this effect by accident. But it has been measured.",
      proof: () => { const speed = L2 / ((grams / 1000) * (rad / 100)); return (2 * Math.PI * (rad / 100)) / speed / 3600; },
    };
  }
  const kind = r.int(0, 2), F = r.pick([4, 5, 6, 8, 10, 12, 20]), one = (Q * F) / (2 * Math.PI);
  if (kind === 0) {
    const [end, factor, say] = r.pick([["The current isn't switched off but reversed, until it's as strong as before in the other direction", 2, "from Φ to −Φ"], ["The current drops to a quarter of what it was and stays there", 0.75, "from Φ to ¼ Φ"], ["The current drops to half and stays there", 0.5, "from Φ to ½ Φ"], ["The current is reversed and ends up at half its strength in the other direction", 1.5, "from Φ to −½ Φ"], ["The current goes up to three times its strength", 2, "from Φ to 3 Φ"], ["The current drops to a fifth of what it was and stays there", 0.8, "from Φ to 0.2 Φ"]] as const), ans = one * factor;
    return {
      question: `A ring with a charge of ${num(Q)} µC hangs at rest around a coil, and at the start there's a flux of ${F} mT·m² through it. ${end}. How much angular momentum does the ring have then, in 10⁻⁹ kg·m²/s?`,
      right: { value: ans, why: `The flux changes ${say}, and that's a change of ${num(factor)} Φ. So the ring gets ${num(factor)} × Q Φ/(2π) = ${num(ans)}.` },
      wrong: [
        { value: one, why: "That would be right if the flux went to zero. What counts is how much it changes.", mistake: "one-part-only", work: [`${num(Q)} × ${F} / 6.283 = ${num(one)}`] },
        { value: factor === 2 ? 0 : one * Math.abs(1 - factor), why: factor === 2 ? "What the ring gets along the way doesn't cancel. As long as the flux keeps changing in one direction, the electric field pushes the ring the same way." : "You used the flux that's left at the end. The ring gets its angular momentum from the change.", mistake: factor === 2 ? "lost-sign" : "one-part-only" },
        { value: ans * 2 * Math.PI, why: "You forgot to divide by 2π.", mistake: "one-part-only", work: [`${num(Q)} × ${num(F * factor)} = ${num(Q * F * factor)}`] },
      ],
      typed: { unit: "× 10⁻⁹ kg·m²/s", hint: "How much does the flux change in total? Only the change counts." },
      solution: ["The torque on the ring is Q/(2π) times the rate at which the flux changes.", "Add that up, and you get Q/(2π) times the total change of the flux.", `The flux goes ${say}. That's a change of ${num(factor)} × ${F} = ${num(F * factor)} mT·m².`, `${num(Q)} × 10⁻⁶ × ${num(F * factor)} × 10⁻³ / 6.283 = ${num(ans)} × 10⁻⁹.`],
      sense: "The field held some angular momentum at the start and holds a different amount at the end. The ring has the difference.",
      proof: () => { const last = say.includes("3 Φ") ? 3 : say.includes("−½") ? -0.5 : say.includes("−Φ") ? -1 : say.includes("¼") ? 0.25 : say.includes("½") ? 0.5 : 0.2; let l = 0; for (let i = 0; i < 1000; i++) { const f = (t: number) => F * (1 + (last - 1) * Math.sin((t * Math.PI) / 2)); l += (Q * (f((i + 1) / 1000) - f(i / 1000))) / (2 * Math.PI); } return Math.abs(l); },
    };
  }
  if (kind === 1) {
    const ms = r.pick([10, 20, 50, 100, 200, 500]), rad = r.pick([5, 8, 10, 15, 20]), push = ((Q * 1e-6 * F * 1e-3) / (2 * Math.PI * (rad / 100)) / (ms / 1000)) * 1e6;
    if (tooMuch(F, rad)) return null;
    return {
      question: `A ring of radius ${rad} cm with ${num(Q)} µC on its rim hangs around a coil that sends a flux of ${F} mT·m² through it. The current is brought down steadily to zero in ${ms} thousandths of a second. How hard is the ring pushed along its rim during this time, in millionths of a newton?`,
      right: { value: push, why: `E × 2π r = Φ / t, so E = ${num((F * 1e-3) / (ms / 1000) / (2 * Math.PI * (rad / 100)))} V/m, and Q E = ${num(push)} × 10⁻⁶ N.` },
      wrong: [
        { value: push * 2 * Math.PI * (rad / 100), why: `You took Φ / t for the field. But that's the voltage around the whole ring, so you have to divide it by the distance around.`, mistake: "one-part-only", work: [`${num(Q)} × ${num((F * 1e-3) / (ms / 1000))} = ${num(push * 2 * Math.PI * (rad / 100))}`] },
        { value: (push * rad) / 100, why: "That's the torque, the push times the lever arm. The question asks for the push.", mistake: "stopped-early", work: [`${mid(push)} × ${num(rad / 100)} = ${num((push * rad) / 100)}`] },
        { value: push * 2, why: "The distance around is 2π times the radius, not π times.", mistake: "wrong-surface", work: [`π × ${num(rad / 100)} = ${num((Math.PI * rad) / 100)} m`] },
      ],
      typed: { unit: "µN", hint: "Faraday's law says that E times the distance around the ring is the rate at which the flux falls." },
      solution: [`The flux falls by ${F} × 10⁻³ in ${num(ms / 1000)} s. That's ${num((F * 1e-3) / (ms / 1000))} V around the ring.`, `The distance around is 2π × ${num(rad / 100)} = ${mid((2 * Math.PI * rad) / 100)} m, so E = ${mid((F * 1e-3) / (ms / 1000) / (2 * Math.PI * (rad / 100)))} V/m along the rim.`, `All of the charge gets pushed along the rim: Q E = ${num(Q)} × 10⁻⁶ × ${mid((F * 1e-3) / (ms / 1000) / (2 * Math.PI * (rad / 100)))} = ${num(push * 1e-6)} N.`, `That's ${num(push)} millionths of a newton.`],
      sense: `Multiply it by the lever arm and the time and you get ${num(one)} × 10⁻⁹ kg·m²/s, which is Q Φ/(2π), as in the lesson.`,
      proof: () => (((one * 1e-9) / (rad / 100) / (ms / 1000)) * 1e6),
    };
  }
  const [p, q] = r.pick([[1, 2], [1, 3], [1, 4], [2, 3], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5]] as const), x = p / q, share = 100 * x * x;
  return {
    question: `A long charged tube surrounds a long coil, and a wire with the opposite charge runs along the axis. The fields in the coil hold ${num(one)} × 10⁻⁹ kg·m²/s of angular momentum. What percentage of it lies within ${p}/${q} of the coil's radius?`,
    right: { value: share, why: `Each cubic centimeter in the coil holds the same amount, because r drops out. So the answer is the share of the volume, (${p}/${q})² = ${num(share)}%.` },
    wrong: [
      { value: 100 * x, why: "Every cubic centimeter does hold the same amount. But the volume goes as the square of the radius.", mistake: "wrong-power", work: [`${p} / ${q} = ${num(100 * x)}%`] },
      { value: 100 * x ** 3, why: "You let the lever arm make the outer parts count more. But E is weaker out there by the same factor, so r drops out.", mistake: "one-part-only", work: [`(${p}/${q})³ = ${num(100 * x ** 3)}%`] },
      { value: 100 - share, why: "That's what lies farther out.", mistake: "stopped-early", work: [`100 − ${num(share)} = ${num(100 - share)}%`] },
    ],
    typed: { unit: "%", hint: "Each cubic centimeter holds the momentum ε₀ E B times the lever arm r. How does E depend on r?" },
    solution: ["In each cubic meter the fields hold the momentum ε₀ E B, which points around the axis.", "Its lever arm is r, so the angular momentum in each cubic meter is r × ε₀ E B.", "Around the wire in the middle, E drops as 1/r. So r × E is the same everywhere, and every cubic meter holds the same amount.", `Then only the volume counts, and that's (${p}/${q})² = ${num(x * x)}, or ${num(share)}%.`],
    sense: "Near the axis the momentum is strong but its lever arm is short. Farther out it's the other way around, and the two effects cancel.",
    proof: () => (100 * area((s) => s * (1 / s) * 2 * Math.PI * s, 0, x)) / area((s) => s * (1 / s) * 2 * Math.PI * s, 0, 1),
  };
}

const makePartner = fromCases({
  1: [
    (r) => {
      const thing = r.pick(["A cup of tea", "A gold coin", "A stone", "An apple"]), [here, there] = r.pick([["your table", "on a table across town"], ["a room in Paris", "in a room in Rome"], ["the Earth", "on the Moon"]] as const);
      return {
        question: `${thing} vanishes from ${here}, and at the same moment an identical one appears ${there}. Could a law of nature allow this and still say that nothing is ever lost?`,
        right: ["No, because for some travelers one comes first", "For someone flying from one place toward the other, the two don't happen together, so for a while there's one too many or one too few. A law of nature has to hold for everyone."],
        wrong: [["Yes, because the total is the same at every moment", "It is for you. But “at the same moment” isn't the same for everyone, so for other people the total does change.", "may-jump"], ["Yes, as long as the two are exactly alike", "Being alike doesn't help. For someone flying past, there are two of them for a while, or none.", "may-jump"]],
        solution: ["The total stays the same only if both things happen at the same moment.", "But whether they do depends on who's looking. Someone flying from one place toward the other finds a gap in time between them.", "During that gap the total is wrong for that person. So the law wouldn't hold for everyone, and it can't be a law of nature."],
        sense: "Here's what does hold for everyone: the thing gets there by passing through all the places in between.",
        because: "When you leave a room through its door, going out of the room and coming into the hall are one event, at one place and one moment, so nobody can see one without the other. A jump has no such door.",
      };
    },
    (r) => {
      const [from, to, time] = r.pick([["A laser on the Earth", "a mirror on the Moon", "a bit more than a second"], ["A transmitter on the Earth", "a probe near Mars", "several minutes"], ["The Sun", "a sail near the Earth", "eight minutes"]] as const), what = r.pick(["energy", "momentum"]);
      return {
        question: `${from} sends out a flash, and after ${time} it gives a push to ${to}. Where is the flash's ${what} while it's on the way?`,
        right: ["In the field, in the space in between", `The field holds ${what === "energy" ? "energy, ½ ε₀ E² + ½ ε₀ c² B²" : "momentum, ε₀ E × B"} in each cubic meter, and carries it along.`],
        wrong: [["Still in the source, until the flash arrives", "The source gave it away at the moment of sending. Even if the source broke down now, the flash would still arrive.", "only-the-things"], ["Nowhere, it just turns up again at the end", "Then the total would be wrong the whole time. If something is conserved, it has to be somewhere at every moment.", "may-jump"]],
        solution: [`The source has already given off the ${what}, and the target doesn't have it yet.`, "The only thing in between is the field.", `So the field has it and carries it along at the speed of light.`],
        sense: "You could catch it anywhere along the way. Hold a black sheet in the beam, and the sheet gets warm and feels a push.",
        because: `Put an obstacle in the way when the flash has gone half the distance. The obstacle gets the ${what}, and the target gets nothing. So it must have been right there, on its way.`,
      };
    },
    (r) => {
      const [charge, magnet] = r.pick([["A charged ball sits right above the upper pole of a bar magnet", "the magnet"], ["A charged balloon hangs right above the pole of a strong magnet", "the magnet"], ["A charged bead sits on the axis of a coil that carries a steady current", "the coil"]] as const);
      return {
        question: `${charge}. Nothing moves and nothing changes. What does the energy of the field do?`,
        right: ["It goes around the axis in closed circles", "E and B are both there, and in most places they're crossed, so S isn't zero. It points around the axis, and nothing gets used up."],
        wrong: [["Nothing, because nothing is moving there", "It doesn't matter whether anything moves. All S needs is an E and a B that are crossed.", "still-means-nothing"], [`It flows out of ${magnet}, which slowly gets weaker`, "In closed circles, as much flows into every place as out of it. Nothing gets taken from anywhere.", "circles-must-end"]],
        solution: ["The charge makes an E, and the magnet makes a B. In most places the two don't lie along the same line.", "Both lie in a flat sheet through the axis. So E × B sticks straight out of the sheet, which is the direction around the axis.", "So S runs in closed circles. Its divergence is zero, and the energy at each place stays the same."],
        sense: "That's hard to believe, but the momentum in these circles is just what we need when the magnet is switched off.",
        because: "In −∂u/∂t = ∇ · S + E · j, the left side is zero because nothing changes, and E · j is zero because the field does no work on any charge. So ∇ · S has to be zero too, and then S can only go around in loops.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["Two electrons", "electron"], ["Two protons", "proton"], ["A proton and an electron", "particle"]] as const), n = r.pick([1, 2, 3]);
      return {
        question: `${a} fly past each other. The push on one ${b} is ${n}% stronger than the push on the other. What happens to the total momentum of the two?`,
        right: ["It changes, and the field makes up the difference", "E × B around the moving charges keeps changing, by just as much the other way. Charges and field together keep the same total."],
        wrong: [["It stays the same, so the pushes must really be equal", "The pushes follow from laws that have been tested very well. Between two moving charges they don't have to be equal.", "only-the-things"], [`It changes by ${n}%, and that small part is lost`, "Nothing is lost, not even a small part. Look for it in the field.", "only-the-things"]],
        solution: ["Unequal pushes change the total momentum of the pair.", "Momentum as a whole can't change, so there must be a third partner that makes up the difference.", "That's the field, with ε₀ E × B in each cubic meter."],
        sense: "The old rule of action and reaction imagines pushes that jump across space instantly. But fields take time to get anywhere.",
        because: "Add up ε₀ E × B over all of space at two different moments. It has changed by just as much as the momentum of the two charges, but in the opposite direction.",
      };
    },
  ],
  2: [
    (r) => {
      const [disc, coil] = r.pick([["A plastic wheel with charged balls on its rim", "a coil"], ["A light charged ring", "an electromagnet"], ["A charged plastic tube", "a long coil"]] as const);
      return {
        question: `${disc} hangs at rest around ${coil}. The current in it is switched off, and the thing outside begins to turn. Where was this angular momentum before?`,
        right: ["In the crossed fields of the charge and the coil", "There, ε₀ E × B points around the axis, and momentum going around an axis is angular momentum."],
        wrong: [["In the electrons that were going around in the coil", "They do have a tiny bit, but they give it to the coil when they stop. And it has nothing to do with the charge outside.", "only-the-things"], ["Nowhere, because switching off the current created it", "Then angular momentum would have come from nothing, and nobody has ever seen that. The switching only released what the field held.", "only-the-things"], ["Nowhere, because everything was at rest", "Everything you could touch was at rest. But the fields were already there, and they were crossed.", "still-means-nothing"]],
        solution: ["At the end the thing is turning, so it has angular momentum.", "Angular momentum can't come from nothing, so it must have been there before.", "The things were at rest. But the fields E and B were there and crossed, with momentum going around the axis.", "Add it up over all of space and you get Q Φ/(2π), exactly what the thing outside ends up with."],
        sense: "It was measured in 1980, with crossed fields across an empty gap.",
        because: "Take away the charge, and nothing turns when the current dies. Take away the current instead, and nothing turns either. So it must belong to both fields together.",
      };
    },
    (r) => {
      const years = r.pick(["for a hundred years", "for a thousand years", "day and night, forever"]);
      return {
        question: `Around a charge and a magnet at rest, the energy flows in circles ${years}. Why doesn't anything get warm or run down?`,
        right: ["Because as much flows into every place as out of it", "The divergence of S is zero. E · j is zero too, because the field does no work on any charges. So the energy at each place stays the same."],
        wrong: [["Because the flow is much too weak for anyone to notice", "It is weak, but that's not the reason. Even a strong flow in closed circles wouldn't warm anything.", "circles-must-end"], ["Because a field at rest holds no energy", "It does hold energy, ½ ε₀ E² + ½ ε₀ c² B² in each cubic meter.", "still-means-nothing"]],
        solution: ["The books say −∂u/∂t = ∇ · S + E · j.", "In closed circles, as much flows into each box as out of it. So ∇ · S is zero.", "The field isn't pushing any charges along, so E · j is zero too.", "Then u doesn't change anywhere. Nothing gets used up, and nothing gets heated."],
        sense: "It's like a wheel spinning in empty space with no friction at all.",
        because: "To warm something, energy has to go from the field to charges, and then the field would have less. But the fields of the charge and the magnet stay exactly as they are.",
      };
    },
    (r) => {
      const what = r.pick(["a steady flow in a ring around a chair", "a flow that runs in closed loops through the whole room", "a flow that goes around a lamp in closed rings"]);
      return {
        question: `Just for fun, ${r.pick(PEOPLE)} takes the formula S = ε₀ c² E × B and adds ${what}. Will the energy books show that something is wrong?`,
        right: ["No, because in closed rings as much flows into every place as out", "Only the divergence of S appears in the books, and for a flow in closed rings that's zero."],
        wrong: [["Yes, because every flow has to be paid for somewhere along the line", "You only pay for what flows out and doesn't come back in. In a ring everything comes back.", "circles-must-end"], ["Yes, because S follows from Maxwell's equations and nothing may be added", "The equations only fix ∇ · S, so they leave some freedom. Physicists take the simplest choice, and it's only honest to say so.", "one-part-only"]],
        solution: ["The books are −∂u/∂t = ∇ · S + E · j, and S appears only in ∇ · S.", "∇ · S tells you how much more flows out of a tiny box than into it.", "For a flow in closed rings that's zero everywhere, so the books come out just the same."],
        sense: "Physicists take the simplest S. It fits best with relativity and gravity, and no experiment has disagreed with it so far.",
        because: "Take any box you like and count what crosses its walls. Every ring that goes in comes out again, so you get the same total with the rings as without them.",
      };
    },
    (r) => {
      const [what, kw] = r.pick([["A dish antenna", 20], ["A radar dish", 50], ["A strong searchlight", 5], ["A laser on a small spacecraft", 1]] as const);
      return {
        question: `${what} sends ${kw} kW of waves in one direction, out into empty space, where there's nothing to catch them. Does it feel a push?`,
        right: ["Yes, from the moment it starts sending", "The push is tiny and points backward. Waves with energy U carry momentum U/c forward, so the thing that sends them gets just as much backward."],
        wrong: [["No, because waves have no mass", "Whatever carries energy along has momentum too, with rest mass or without it. That's what pushes sails in space.", "only-the-things"], ["Only once the waves finally hit something", "Then momentum would be missing all that time. The field carries it away at once, so the push back comes at once too.", "may-jump"]],
        solution: ["Each second the waves carry off an energy P, and with it the momentum P/c.", "At first nothing had any momentum, so the total has to stay zero.", `So there's a push backward of P/c = ${num(kw * 1000)} / (3 × 10⁸) = ${num((kw * 1000) / C)} N.`],
        sense: "It's a rocket that runs on nothing but light. The push is no bigger than the weight of a few coarse grains of sand.",
        because: "Run the film backward. You'd see waves coming in and being absorbed, and that pushes back whatever absorbs them. The push while sending points the same way.",
      };
    },
    (r) => {
      const [box, U, it] = r.pick([["A box with mirrors inside", "light", "it has"], ["A hot oven", "heat rays", "they have"], ["A metal can", "radio waves", "they have"], ["A shiny steel bottle", "infrared light", "it has"]] as const), has = it === "it has";
      return {
        question: `${box} is full of ${U}. Now ${it} died away, and all the energy has leaked out as heat. Does the whole thing weigh less now?`,
        right: ["Yes, by that energy divided by c²", "Energy has mass, whatever its form, and the energy of a field counts just like any other."],
        wrong: [["No, because a field weighs nothing", "Think of Einstein's wagon. The flash carries the mass U/c² from one end to the other.", "only-the-things"], ["No, because no particles have left", "That's true, but particles aren't the only thing that has mass. Any energy that leaves takes some mass with it.", "only-the-things"]],
        solution: [`The ${U} inside ${has ? "holds" : "hold"} energy, u in each cubic meter.`, "Energy U has the mass U/c².", "When this energy leaves, its mass leaves with it."],
        sense: "For one joule that's about 10⁻¹⁷ kg, and no scale can show it. But you can see it in nuclei, where the energies are huge.",
        because: "Otherwise you could send energy across a closed wagon as light, bring it back in some heavy form, and move the wagon farther and farther with nothing pushing from outside.",
      };
    },
  ],
  3: [
    (r) => {
      const thing = r.pick(["charged ring", "charged wheel", "charged plastic tube"]), way = r.pick(["clockwise", "counterclockwise"]);
      return {
        question: `A ${thing} hangs at rest around a coil with no current in it, so there's no magnetic field at first. Now the current is switched on and stays on. The ${thing} begins to turn ${way}. Is angular momentum conserved?`,
        right: ["Yes, because the crossed fields now hold the opposite amount", `They hold just as much ${way === "clockwise" ? "counterclockwise" : "clockwise"}. There was none at the start, and now the ${thing} and the field have equal amounts in opposite directions.`],
        wrong: [["No, because nothing was turning at first and now something is", "You counted only what you can touch. Now there's a B as well, crossed with the E of the charge.", "only-the-things"], ["Yes, because the electrons in the coil go around the other way", "They have only a tiny bit, and it doesn't depend on the charge outside, so it can't balance this.", "only-the-things"], ["Yes, because the thing will come to rest again by itself", "Nothing stops it as long as the current stays on. It keeps turning.", "circles-must-end"]],
        solution: ["At first there was no B, so the field held no momentum, and nothing was turning. The total was zero.", "While B grew, there was an electric field circling around the coil, and it pushed the charge.", "Now B is there, crossed with E. So the field holds momentum that goes around the axis.", `Each of the two amounts is Q Φ/(2π), in opposite directions, so the total is still zero.`],
        sense: "Switch the current off again, and the thing comes to rest, because it gives back what it got.",
        because: "Run it backward. Switching off has to push the thing the other way by the same amount, and then nothing turns and there's no crossed field. So the two amounts must have canceled all along.",
      };
    },
    (r) => {
      const [who, first] = r.pick([["from the old place toward the new one", true], ["from the new place toward the old one", false]] as const), thing = r.pick(["A cup", "A stone", "A coin"]);
      return {
        question: `${thing} vanishes at one place, and for you an identical one appears far away at exactly the same moment. A pilot is flying at high speed ${who}. What does the pilot find?`,
        right: [first ? "The new one appears before the old one is gone, so for a while there are two" : "The old one is gone before the new one appears, so for a while there are none", `Think of a flash from the middle that starts both. For the pilot, the place that ${first ? "comes to meet the light is the new one" : "comes to meet the light is the old one"}, so the light gets there first.`],
        wrong: [[first ? "The old one is gone before the new one appears, so for a while there are none" : "The new one appears before the old one is gone, so for a while there are two", "That's what a pilot flying the other way would find. It's the place ahead that comes to meet the light.", "lost-sign"], ["Both things happen at exactly the same moment for the pilot too", "For two events in different places, “at the same moment” depends on who's looking. Everyone agrees only when they happen at the same spot.", "may-jump"]],
        solution: ["Let a flash from the exact middle start both events. For you, its light reaches both places together.", `For the pilot, it's the two places that are moving, toward the back of the plane. The ${first ? "new" : "old"} place is ahead, so it comes to meet the light, while the ${first ? "old" : "new"} one runs away from it.`, `Light travels at the same speed in both directions for the pilot too, so it gets to the ${first ? "new" : "old"} place first.`, first ? "So the new one is already there, and the old one isn't gone yet." : "So the old one is already gone, and the new one isn't there yet."],
        sense: "A law that lets things jump would be true for you and false for the pilot. So energy has to flow through the space in between.",
        because: `If two distant events happen together for someone at rest, a moving observer finds that the one up ahead came first. Here the ${first ? "new" : "old"} place is up ahead.`,
      };
    },
    (r) => {
      const place = r.pick(["between the wide poles of a magnet", "in the uniform field of a large magnet"]);
      return {
        question: `A charged capacitor stands ${place}, so that its E and the magnet's B are crossed. Everything is at rest. Now a wire from plate to plate empties it, and while the current runs, the magnetic field gives the wire a sideways kick. Where does this momentum come from?`,
        right: ["From the crossed fields in the gap between the plates", "They held it from the start, ε₀ E × B in each cubic meter. When E disappeared, that momentum went to the wire."],
        wrong: [["From nothing, because everything was at rest before", "Momentum doesn't come from nothing. The things were at rest, but the field held momentum.", "still-means-nothing"], ["From the energy of the magnet, which gets a little weaker", "The magnet stays as it was. And energy can't turn into momentum, because each has its own books.", "circles-must-end"]],
        solution: ["The kick on the wire is current × length × B, added up over time. That comes to Q h B, where Q is the charge and h is the gap.", "Before that, the gap held ε₀ E B in each cubic meter. With E = Q/(ε₀ A) and a volume of A h, that's Q h B as well.", "So the gap held exactly this much momentum, and the wire gets it when E is gone. (We've left out the weak fields around the edges and the push on the magnet itself.)"],
        sense: "A field at rest can be like a loaded spring, but for momentum. You only notice it when one of the two fields goes away.",
        because: "Flip B, and both the kick and E × B change direction. Take B away, and both are gone. So they belong together.",
      };
    },
    (r) => {
      const n = r.pick([1, 2, 5]);
      return {
        question: `Two moving charges push on each other with forces that differ by ${n}%. An engineer says, “Momentum is ${100 - n}% conserved, and that's good enough.” What's wrong with that?`,
        right: ["Nothing is missing once you count the field", "The law holds exactly. The small difference is in ε₀ E × B around the charges."],
        wrong: [[`Nothing, laws of nature are never better than that`, "Conservation of momentum has been tested far more precisely than that, and no gap has ever been found.", "only-the-things"], [`The missing ${n}% has turned into heat`, "Heat is energy, not momentum. And nothing gets warm here.", "circles-must-end"]],
        solution: ["It's true that the two charges together gain or lose a little momentum.", "But they aren't alone. Their fields fill the space around them, and E × B changes as they move.", "Add up ε₀ E × B over all of space, and it makes up for the difference exactly."],
        sense: "For charges near the speed of light the difference isn't small any more, and the law still holds.",
        because: "If a little got lost each time, a closed box full of moving charges would sooner or later start to drift by itself. No box does that.",
      };
    },
  ],
});

const ideas: Idea[] = [
  {
    id: "books", name: "The energy books of a field",
    spot: "Energy flows into or out of a place, the field there changes, or charges get faster or warm things up. Batteries, heaters and boxes full of waves belong here.",
    teach: [
      "In the evening, a farm shop has 100 fewer apples than in the morning. 70 went out through the gate in bags. What about the other 30? The people who work there ate them. An apple is either still there, gone out through the gate, or eaten, and there's no fourth possibility.",
      "It's the same with the energy of a field. Whatever the field in a place loses either flows out through the surface or gets “eaten” by the charges inside, which speed up or warm the material they're in. In symbols: −∂u/∂t = ∇ · S + E · j.",
      "E · j is how much the charges take up in each cubic meter in each second. Say E is 20 V/m along a wire and j is 10 million A/m². That makes 200 million watts per cubic meter, or 0.2 watts per cubic millimeter.",
      "E · j can be negative too. In a battery, the chemistry pushes the charges against E, so they aren't eating apples, they're bringing them in. The field gains energy, and it flows out through the sides. There's no B in this entry, because the magnetic push is always at a right angle to the motion of a charge and does no work.",
    ],
    see: {
      demo: { plot: "skin" },
      guess: "An alternating field of 50 Hz goes into copper. At a depth of 9.3 mm it's down to 0.37 of what it was. How much of the energy flow is left there? Is it also 0.37? And where did the rest go?",
      saw: "E and B are both down to 0.37, and the flow is their product. So only 0.37 × 0.37 = 0.14 is left, about a seventh. The rest didn't flow out anywhere. On the way in it went to the charges in the copper, as E · j, and warmed the copper.",
    },
    plan: [
      "Draw a closed surface around the place.",
      "Write the three entries: lost by the field, flowed out, work on charges.",
      "Give each one its number. If things are steady, the field loses nothing.",
      "For the charges, use E · j, or voltage times current for a whole piece. Where a battery's chemistry works, it's negative.",
      "Solve for the missing one, and say in words what it means.",
    ],
    say: {
      ask: "The field energy in a box goes down, but nothing comes out through the walls. Has energy been lost?",
      points: ["There's a third entry in the books", "The electric field can do work on charges in the box", "They speed up, or the material gets warmer", "The magnetic field does no work"],
      model: "No. What a field loses can go two ways, out through the surface or to charges inside. Nothing came out, so it went to the charges. The electric field pushed them along, and they sped up, or they bumped into atoms and warmed the material. The magnetic field had no part in that, because it only pushes at a right angle to the motion. If you add up what the charges gained, you'll find exactly the energy the field lost.",
    },
    step: "The rule for the field",
    before: { lesson: "maxwells-equations", what: "the same kind of bookkeeping for charge" },
    make: makeBooks,
  },
  {
    id: "direction", name: "Which way the energy flows",
    spot: "You're given the directions of two fields, or a wire, a battery, a capacitor or a cable, and you have to say where S points.",
    teach: [
      "Hold out your right hand as if to shake hands with somebody. Your straight fingers are E. Now curl them into your palm, and the way they curl is toward B. The thumb that sticks up is the flow of energy. So the flow is at a right angle to both fields and never runs along either of them.",
      "How strong is it? ε₀ c² times E times B, times the sine of the angle between them. It takes both fields. If there's only one, or if the two lie along the same line, they hold energy, but nothing flows.",
      "Now try your hand on things you know. In a hot wire, E points along the current and B runs around it, so your thumb points into the wire from every side. In a battery, E points against the current while B is the same as before, so your thumb points out. In a cable, E goes from the inner wire to the tube, and your thumb points along the cable.",
      "You can check it every time by asking who gives energy and who gets it.",
    ],
    see: {
      demo: { plot: "emwave" },
      guess: "At time 0, look at 2.2 m, where both fields are below zero. Does the energy flow backward there? Move the time from 0 to 2 ns and watch which way the pattern goes.",
      saw: "The pattern moves to the right everywhere, 0.6 m in 2 ns. Where both fields have flipped, E × B hasn't, because two minus signs make a plus. So the energy goes forward everywhere, in pulses, and it drops to zero for a moment where both fields are zero.",
    },
    plan: [
      "Find the direction of E. It's along the current in a wire, against it in a battery, and from plus to minus in a gap.",
      "Find the direction of B. Point your right thumb along the current, and your fingers go around the way B does.",
      "Now for S, point your fingers along E, curl them toward B, and read your thumb.",
      "If E and B lie along the same line, nothing flows.",
      "Check it: who gives energy, and who gets it?",
    ],
    say: {
      ask: "A battery and a heating wire carry the same current. Why does energy flow out through the sides of one and in through the sides of the other?",
      points: ["The current makes B circle the same way around both", "In the wire E points along the current", "In the battery E points against it", "So E × B points in for the wire and out for the battery"],
      model: "B circles the same way around both of them, because the current is the same. But E is different. In the wire it points along the current and pushes it. In the battery the chemistry drives the current against E. If you flip E, you flip E × B too. So energy comes out of the battery through its sides and goes into the wire through its sides.",
    },
    step: "What the two lines say",
    before: { lesson: "fields", what: "the cross product and the right-hand rule" },
    make: makeDirection,
  },
  {
    id: "content", name: "How much energy is there, and how much flows",
    spot: "Joules in a space, watts on each square meter, or the field in sunlight, in a laser beam, near a transmitter or in a magnet.",
    teach: [
      "Think of a conveyor belt in a bakery, with 60 loaves dropping off the end every minute. How many are lying on one meter of the belt? That depends on its speed. At 10 meters a minute there are 6 on each meter. At 1,000 meters a minute there's hardly ever one.",
      "Light is a belt that runs at 300,000,000 meters a second. The flow S is what comes off the end, in watts per square meter. The content u is what's lying on the belt, in joules per cubic meter. So S = u c. Full sunlight brings 1,000 watts, and yet there are only about 3 millionths of a joule in a cubic meter.",
      "What about the fields? The energy goes as the square of each one, ½ ε₀ E² and ½ ε₀ c² B². In light the two shares are equal, so u = ε₀ E² and S = ε₀ c E². To get from watts to the field, you divide by ε₀ c and then take the root. With a hundred times the light, the field is only ten times as strong.",
      "In a magnet or a capacitor at rest, there's only one of the two shares, and nothing flows. So use that one, times the volume.",
    ],
    see: {
      demo: { plot: "capacitor" },
      guess: "At 6 volts this capacitor holds 9 thousandths of a joule. If you double the voltage, the field in the gap gets twice as strong. How much energy does it hold then?",
      saw: "At 12 volts it's 36, four times as much, because the energy goes as the square of the field. That's also why the curve starts out so flat. A weak field holds almost nothing.",
    },
    plan: [
      "Which one is asked for, content (J, J/m³) or flow (W, W/m²)?",
      "The speed connects them. For light, S = u c.",
      "For the field in light, use S = ε₀ c E², and take the root at the end.",
      "For a field at rest, use only its own share, ½ ε₀ E² or ½ ε₀ c² B², times the volume.",
      "If a transmitter sends in all directions, spread its power over 4π r².",
    ],
    say: {
      ask: "Sunlight can heat a house, so why is there hardly any light energy in the air of a room at any one moment?",
      points: ["Heating depends on the flow, joules in each second", "What's in the room is the content", "Light crosses the room in a few billionths of a second", "So the content is the flow divided by the speed of light"],
      model: "Heating depends on how much energy arrives each second, and with sunlight that's a lot. But any bit of light is in the room for only a few billionths of a second before it hits a wall. So at any one moment, only a tiny fraction of a second's worth is on its way through the air. It's like a very fast conveyor belt with very little lying on it. To get the content, you divide the flow by the speed of light.",
    },
    step: "Test it on light",
    before: { lesson: "electric-energy", what: "the energy ½ ε₀ E² in each cubic meter of an electric field" },
    make: makeContent,
  },
  {
    id: "from-the-sides", name: "In from the sides",
    spot: "A wire with a current, a capacitor being charged, or a cable, and you have to say where and how the energy gets in or travels along.",
    teach: [
      "Picture a sponge lying in water. The water doesn't come in at one end and run through to the other. It soaks in through the whole surface. We expect a hot wire to get its energy from one end, but the fields say it's like the sponge. E runs along the wire, B runs around it, and S points straight in through the skin.",
      "The amount comes out right, too. Take a wire with 12 V and 3 A that's 50 cm long. E is 24 V/m. S at the skin, times the area of the skin, is E L × I = 12 × 3 = 36 W. That's the heat it gives off, 0.72 W for each centimeter. It doesn't matter how thick the wire is, because a thin one has a stronger B at its skin, but less skin.",
      "A capacitor being charged works the same way. Its energy slides in through the open edge and never through the plates. And in a cable, no power runs in the copper. It all travels in the gap, and the flow is strongest right next to the inner wire, because both fields are strongest there.",
    ],
    see: {
      demo: { plot: "cableflow" },
      guess: "The inner wire has a radius of 1 mm, and the tube begins at 5 mm, so halfway across the gap is 3 mm. How much of the power flows within those 3 mm? Is it half, less, or more? And within what distance does the first half flow?",
      saw: "Within 3 mm it's already 68%. The first half flows within 2.2 mm, because the flow drops with the square of the distance. At 2 mm it's only a quarter as strong as at the wire. Inside the copper it's zero.",
    },
    plan: [
      "Sketch E and B, and find which surface S goes through.",
      "Work out the total power, voltage times current.",
      "What's the area it goes through: the skin 2π a L, the open edge 2π a h, or a ring in the gap?",
      "Divide by that area to get S, or by the length to get the power for one centimeter.",
      "Inside a rod or a gap, what goes in through a smaller surface feeds only the space within it.",
    ],
    say: {
      ask: "If the energy doesn't run inside the wire, what's the wire for?",
      points: ["Charges on the wire make the E next to it", "Its current makes the B around it", "Both fields together carry the energy in the space next to the wire", "So the wire guides the energy to the right place"],
      model: "The wire makes the fields. Charges on its surface make the electric field next to it, and the current makes the magnetic field around it. Where both are present, energy flows, and it follows the outside of the wire. So the wire is like a guide rail. It shows the energy where to go without carrying it inside. If you cut the wire, the current stops, B disappears, and the flow stops too.",
    },
    step: "What goes in through the skin",
    before: { lesson: "magnetostatics", what: "the circles of B around a straight current" },
    make: makeSides,
  },
  {
    id: "light-push", name: "Light pushes",
    spot: "A beam or a flash hits something, like a sail in sunlight or the wall of a wagon. You're given watts or joules and asked for a force or a momentum.",
    teach: [
      "Throw tennis balls, one after another, at a door that's slightly open. Each ball brings momentum, and the door gets pushed. If the balls stick, the door gets their momentum once. If they bounce back at you, it's pushed about twice as hard, because it also has to send them back.",
      "Light does the same thing without any balls. A flash with energy U has momentum U/c. A beam of P watts brings P/c of momentum in each second, and momentum per second is a force. So light pushes with P/c if it's absorbed, and with 2 P/c if it's reflected straight back.",
      "Dividing by c makes it tiny. A beam of 3,000 W on black paint pushes with 3,000 / 300,000,000 = 0.00001 N, the weight of a milligram. But in space nothing works against it, and it never stops. So a big, light sail really does get going.",
      "This has a big consequence. If a flash carries momentum from one end of a closed box to the other, it must also carry mass, or else the box could move itself. The amount comes out as U/c².",
    ],
    see: {
      demo: { module: "collision", params: { mass1: 0.5, mass2: 2, bounciness: 0, velocity1: 5, velocity2: 0 }, sliders: ["bounciness", "velocity1"] },
      guess: "Let the small orange cart play the light and the green one the sail. With bounciness 0 the orange cart sticks, like light that black paint absorbs, and the green one rolls off at 1 m/s. Now set the bounciness to 1, so the orange cart gets thrown back. How fast will the green one go?",
      saw: "It goes at 2 m/s, exactly twice as fast, because it has to stop the orange cart and also send it back. With bounciness 0.8 it goes at 1.8 m/s. In the same way, a sail that reflects 80% of the light is pushed 1.8 times as hard as a black one.",
    },
    plan: [
      "How much energy arrives in each second? That's the watts on each square meter times the area facing the light.",
      "Divide by c to get the push of the arriving light.",
      "Is the light absorbed or reflected? Count the reflected part once more.",
      "If the light comes in at a slant, take only the part of the momentum that changes.",
      "To get the acceleration, divide by the mass, as with any other force.",
    ],
    say: {
      ask: "Why does light push harder on a mirror than on black paint?",
      points: ["Light has momentum U/c", "Black paint takes it up once", "The mirror stops the light and also sends it back", "So the momentum changes by twice as much"],
      model: "A flash brings the momentum U/c. If black paint absorbs it, that's what the paint gets. A mirror sends the light back, so afterward the light has the same momentum in the other direction. That's a change of twice U/c, and the mirror gets all of it. It's like the difference between catching a ball and catching it and throwing it back.",
    },
    step: "How hard does light push?",
    before: { lesson: "light-and-motion", what: "the push of light, worked out from the force on a charge that the light shakes" },
    make: makePush,
  },
  {
    id: "stored-turning", name: "Angular momentum stored in fields",
    spot: "A charged ring or tube, a coil whose current changes, a flux Φ and a charge Q, and you're asked for an angular momentum.",
    teach: [
      "Wind up a toy car and hold its wheels. Nothing moves, and yet there's something in it that will turn the wheels later. A charged ring around a coil with a current is wound up in much the same way, except that the spring is made of fields.",
      "How much is in it? Follow the ring while the current dies. The flux Φ falls, and an electric field appears around the coil. That field, added up all the way around the ring, equals the rate at which the flux falls. So the bigger the ring, the weaker the push. But a bigger ring also has a longer lever arm, by the same factor, so the radius drops out.",
      "And if the current dies slowly, the push is weaker but lasts longer, so the time drops out too. What's left is Q Φ/(2π). With 1 millionth of a coulomb and a flux of 0.02 T·m², that's 3.2 × 10⁻⁹ kg·m²/s.",
      "Be careful with the flux. It's the field times the area where there is a field. For a long coil that's the cross section of the coil, not the area of the ring. And if the flux doesn't go all the way to zero, only its change counts.",
    ],
    see: {
      demo: { plot: "magnetpass" },
      guess: "Look only at the time after 0. A magnet is flying away from a coil, so the flux dies away, as it does when a current is switched off. At 1.5 m/s the voltage around the coil rises to 0.086 V and falls again. Now double the speed, so the flux dies in half the time. What happens to the height of this hill, and what happens to its area?",
      saw: "The hill is twice as high, 0.172 V, and half as wide, so its area is the same. That area is the total change of the flux, 0.002 T·m², at every speed. A charged ring would get the same angular momentum both times, from a push twice as hard for half as long.",
    },
    plan: [
      "Find the flux at the start and at the end. It's B times the area that has a field in it.",
      "Take the change of the flux.",
      "Angular momentum = Q × change of the flux / (2π).",
      "To see how fast it turns, divide by m r², if all the mass is in the rim.",
      "Don't expect the radius or the time in the angular momentum. They drop out.",
    ],
    say: {
      ask: "Why doesn't it matter how big the ring is, or how quickly the current dies?",
      points: ["A bigger ring has a weaker electric field along its rim", "But its lever arm is longer by the same factor", "A slower change pushes more weakly", "But it lasts longer by the same factor"],
      model: "The electric field, added up all the way around the ring, depends only on how fast the flux falls. On a bigger ring it's spread over a longer distance, so the push is weaker. But the lever arm is longer by the same factor, so the torque is the same. Time works the same way. If the current dies slowly, the push is weaker, but it lasts longer. In the product, both of them drop out.",
    },
    step: "What the ring gets",
    before: { lesson: "induction", what: "the electric field that circles around a changing flux" },
    make: makeTurning,
  },
  {
    id: "partner", name: "The field is a partner in the books", concept: true,
    spot: "Something seems to jump, to be missing or to come from nothing. It may be energy, momentum or angular momentum, and there are fields between the things.",
    teach: [
      "Ana lends Ben 10 coins and sends them with a messenger. While the messenger is on the road, Ana no longer has them and Ben doesn't have them yet. If you count only Ana and Ben, 10 coins are missing. But nobody would say that money vanishes. You just have to ask the messenger.",
      "Between charges, the field is that messenger. A transmitter gives off energy now, and the receiver gets it later. Two moving charges push on each other with forces that don't match. A ring at rest starts to turn when a current is switched off. Each time something seems to be missing, and each time the field has it, with energy u and momentum ε₀ E × B in each cubic meter.",
      "The messenger has to pass through every place in between. Nothing may jump, not even if the total comes out right for you. “At the same moment” isn't the same for everyone, and someone flying past would count too much for a while, or too little.",
      "Even fields at rest can hold momentum that goes around in closed circles. It looks odd, but without it the books would fail when one of the fields is switched off.",
    ],
    see: {
      demo: { widget: "fastcharge" },
      guess: "Choose the sudden stop. The charge now sits still in the wall. Is anything still moving? Pause shortly after the hit, look at the ring with the bent lines, and then let it run on.",
      saw: "The ring keeps growing at the speed of light, although the charge has stopped for good. It carries energy and momentum with it. The charge doesn't have them any more, and nobody else has them yet. They're in the field.",
    },
    plan: [
      "List the partners: every thing, and the field.",
      "What does each of them hold before, and what does it hold after?",
      "If something is missing from the things, look for it in the field.",
      "Ask how it got there. It must have passed through the space in between.",
    ],
    say: {
      ask: "Nobody can touch a field. Why do physicists say that it really holds energy and momentum?",
      points: ["Things give off energy now, and others get it later", "In between it must be somewhere", "Without the field, the books for momentum and angular momentum wouldn't balance", "With ε₀ E × B they balance exactly"],
      model: "Because otherwise the books wouldn't balance. A lamp gives off energy now, and something far away gets it later, and in between there's only the field. Two moving charges push on each other unequally, and a charged ring starts to turn when a current dies. Each time something would get lost or come from nothing. But once you count the field, with its u and its ε₀ E × B, everything comes out exactly.",
    },
    step: "What the circles are good for",
    before: { lesson: "momentum", what: "why the total momentum of all the partners stays the same" },
    make: makePartner,
  },
];

export const coach: LessonCoach = {
  lesson: "field-energy", mistakes, ideas,
  questions: {
    // A region of space holds fields and some charges. Its field energy goes down, but no energy flows out.
    rtdrha: {
      idea: "books", level: 1, options: [{ mistake: "one-part-only" }, null, { mistake: "magnet-does-work" }],
      solution: ["The books have three entries: lost by the field = flowed out + work on charges.", "The field has lost some energy. Nothing flowed out, so that entry is zero.", "Then all of it must be in the third entry, E · j. The field has done work on the charges.", "They're moving faster now, or the material they're in has warmed up. Only the electric field can have done that."],
      sense: "A microwave oven works like this. The waves stay inside the metal box, and their energy ends up in the soup.",
    },
    // In a place where E points up and B points straight up as well, how does the energy flow?
    "5j3aym": {
      idea: "direction", level: 1, options: [{ mistake: "along-the-field" }, { mistake: "along-the-field" }, null],
      solution: ["The flow is S = ε₀ c² E × B, and its strength contains the sine of the angle between E and B.", "Both point up, so the angle is 0°, and the sine of that is 0.", "So S is zero. Try it with your hand. If your fingers already point along B, there's nothing to curl.", "There is energy in this place, ½ ε₀ E² + ½ ε₀ c² B² in each cubic meter, but it stays where it is."],
      sense: "If you tilt one of the two arrows a little, a sideways flow starts.",
    },
    // Sunlight brings 1,000 watts to each square meter. How many joules in one cubic kilometer of air?
    as75l8: {
      idea: "content", level: 2,
      typed: [
        { value: 1e12, why: "You multiplied the 1,000 watts by the volume. But watts per square meter are a flow. To get how much is there at one moment, you have to divide by the speed of light.", mistake: "flow-or-content", work: ["1,000 × 1,000,000,000 = 10¹²"] },
        { value: 1000, why: "That's what one square meter gets in one second, not what the air holds at one moment.", mistake: "flow-or-content" },
        { value: 1667, why: "There's no half here. The electric and the magnetic field each hold half of the energy, and S = u c already counts both.", mistake: "one-part-only", work: ["½ × 3,333 = 1,667"] },
        { value: 1e9, why: "That's the power on a whole square kilometer, in watts. But the light needs only 1,000 m / 300,000,000 m/s to get through the cubic kilometer, so far less than a second's worth is in it.", mistake: "stopped-early", work: ["1,000 × 1,000,000 = 10⁹ W"] },
      ],
      solution: ["For light, the flow is the content times the speed: S = u c.", "u = 1,000 / 300,000,000 = 3.333 × 10⁻⁶ joules in each cubic meter.", "A cubic kilometer is 1,000 × 1,000 × 1,000 = 1,000,000,000 cubic meters.", "3.333 × 10⁻⁶ × 10⁹ = 3,333 J."],
      sense: "You can check it another way. A square kilometer gets 10⁹ watts, and light takes 3.333 millionths of a second to cross a kilometer, so 3,333 J are on the way. A gram of sugar has five times as much.",
    },
    // A thin wire is glowing in a lamp. How did the energy enter it?
    "1bnqolq": {
      idea: "from-the-sides", level: 1, options: [{ mistake: "along-the-wire" }, { mistake: "only-the-things" }, null],
      solution: ["In the wire, E points along the current, because it has to push the electrons through.", "The current makes a B that runs around the wire.", "Point your fingers along E and curl them toward B. Your thumb points into the wire, on every side. So S goes in through the skin.", "Multiply S by the area of the skin and you get voltage times current, which is everything the wire gives off as light and heat."],
      sense: "The electrons are far too slow to bring it. And it doesn't take any air, because the fields are there in empty space too.",
    },
    // A heating wire 60 cm long carries 2 amperes at 12 V. Watts through the surface of each centimeter?
    "1ps1oxb": {
      idea: "from-the-sides", level: 2,
      typed: [
        { value: 24, why: "That's what comes in through the whole wire. It's 60 cm long, and the question asks about one centimeter.", mistake: "stopped-early", work: ["12 × 2 = 24 W"] },
        { value: 0.2, why: "That's the voltage along one centimeter. You still have to multiply it by the current of 2 amperes.", mistake: "one-part-only", work: ["12 / 60 = 0.2 V"] },
        { value: 2.5, why: "You divided the wrong way around. A longer wire has to leave less for each centimeter.", mistake: "upside-down", work: ["60 / 24 = 2.5"] },
        { value: 0, why: "It's natural to think that everything comes along inside the wire. But S points into it from the sides.", mistake: "along-the-wire" },
      ],
      solution: ["S goes in through the skin, and S times the skin of the whole wire is voltage times current: 12 × 2 = 24 W.", "The wire is the same all along, so each centimeter gets an equal share.", "24 / 60 = 0.4 W for each centimeter."],
      sense: "The question doesn't say how thick the wire is, and you don't need to know. A thinner wire has a stronger B at its skin, but less skin.",
    },
    // A mirror sail 100 m by 100 m faces the Sun, 1,360 watts on each square meter.
    "qjy2b9": {
      idea: "light-push", level: 2,
      typed: [
        { value: 0.0453, why: "That's the push of the arriving light. This sail reflects it, and that gives the same push once more.", mistake: "forgot-the-way-back", work: ["13,600,000 / 300,000,000 = 0.0453 N"] },
        { value: 0.000907, why: "You took 100 square meters. A square of 100 m by 100 m has 10,000.", mistake: "wrong-surface", work: ["2 × 1,360 × 100 / 300,000,000 = 0.000907"] },
        { value: 27200000, why: "That's twice the power, in watts. To get a force, divide it by the speed of light.", mistake: "stopped-early", work: ["2 × 13,600,000 = 27,200,000"] },
        { value: 9.07e-6, why: "That's the push on one square meter. The sail has 10,000 of them.", mistake: "one-part-only", work: ["2 × 1,360 / 300,000,000 = 9.07 × 10⁻⁶"] },
      ],
      solution: ["The sail has an area of 100 × 100 = 10,000 m², so 1,360 × 10,000 = 13,600,000 J arrive in each second.", "Light with energy U has momentum U/c. So 13,600,000 / 300,000,000 = 0.04533 kg·m/s arrive in each second, and that's a push of 0.04533 N.", "The light goes back with the same momentum the other way, so its momentum changes by twice as much.", "2 × 0.04533 = 0.0907 N."],
      sense: "With this sail, a 10 kg probe gains 0.009 m/s every second. That sounds like nothing, but in a day it adds up to nearly 800 m/s.",
    },
    // The ring carries 1 microcoulomb, and the flux through it is 0.01 T m².
    "1ushzdw": {
      idea: "stored-turning", level: 1,
      typed: [
        { value: 10, why: "The 2π is missing. The electric field is spread along the whole distance around the ring, 2π r.", mistake: "one-part-only", work: ["10⁻⁶ × 0.01 = 10 × 10⁻⁹"] },
        { value: 3.18, why: "You divided only by π. The distance around the ring is 2π times the radius.", mistake: "one-part-only", work: ["10 / 3.14 = 3.18"] },
        { value: 62.8, why: "You multiplied by 2π. But it goes below the line, because the voltage around the ring gets divided by the distance around, 2π r.", mistake: "upside-down", work: ["10 × 6.28 = 62.8"] },
        { value: 0, why: "Nothing seemed to be turning before. But the crossed fields of the ring and the coil held this angular momentum.", mistake: "still-means-nothing" },
      ],
      solution: ["While the flux falls, there's an E in circles around the coil. E × 2π r along the ring is the rate at which the flux falls.", "The torque is Q E r, or Q/(2π) times that rate. The radius drops out.", "Add that up until the flux is gone, and you get Q Φ/(2π).", "10⁻⁶ × 0.01 / 6.28 = 1.59 × 10⁻⁹, or 1.59 billionths of a kg m²/s."],
      sense: "A small 2-gram coin that takes nearly seven minutes to turn around once has about as much. No wonder nobody noticed.",
    },
    // Why take seriously a field that seems to have energy going around in circles?
    "1pik0gr": {
      idea: "partner", level: 2, options: [null, { mistake: "circles-must-end" }, { mistake: "only-the-things" }],
      solution: ["Where energy goes around in circles, momentum goes around too. That's angular momentum, held by fields at rest.", "Switch the magnet off, and a charged ring around it starts to turn. So the ring now has angular momentum.", "It must have been somewhere before, and nothing you could touch was turning.", "The circling field held exactly this amount. Without it, the ring's angular momentum would have come from nothing."],
      sense: "The circles don't use anything up, because as much flows into every place as out of it. So they can go on forever without warming anything.",
    },
    // Two moving charges pushed on each other with forces that were not equal and opposite. How is momentum saved?
    "1b6i03f": {
      idea: "partner", level: 2, options: [{ mistake: "only-the-things" }, null, { mistake: "only-the-things" }],
      solution: ["If the two pushes don't match, the total momentum of the two charges changes.", "But momentum as a whole can't change, so something else must make up the difference.", "Around the charges there's a field with the momentum ε₀ E × B in each cubic meter, and it changes as they move.", "Add that change up over all of space, and it makes up for the difference exactly."],
      sense: "It really is exact. If the law failed by a tiny bit each time, closed boxes could start to drift by themselves.",
    },
  },
};
