/** The coach for "Energy on the move". */
import type { Random } from "../random";
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, G_EARTH as g, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "one-part-only", habit: "part", name: "Left one part out of the books",
    thinking: "What you used is right, and you need it. But one more part belongs to the answer: another entry in the books, the second field, a share or a factor. It is quiet, and what you had already looked like a result.",
    why: [
      "Your purse held 50 this morning and holds 20 now. In the shop you paid 25. Were 5 stolen? No, you also bought a coffee. Whoever forgets one entry finds a riddle where there is none.",
      "The books of a field have three entries: what the field loses, what flows out, and what it does on charges. And both fields hold energy, E and B. If one of them is left out, the sum cannot come out right.",
    ],
    fix: "Write down the whole rule with all its letters first. Then put a number under each letter, even if it is zero.",
    always: "Three entries: lost by the field, flowed out, work on charges.",
  },
  {
    id: "along-the-wire", habit: "picture", name: "Energy runs through wires like water in a pipe",
    thinking: "The current runs through the wire, and the lamp glows where the wire ends. So it seems plain that the current carries the energy along inside the wire, as a pipe carries water. Nearly everyone sees it like this.",
    why: [
      "Follow one electron in the cord to a lamp. It creeps along more slowly than a snail, and on the way back it is just as fast as before. If it were a messenger with a parcel, the lamp would light up hours later. But it lights at once.",
      "And the formula tells the same story. In a good conductor there is nearly no E, so S is as good as zero inside the copper. All the flow is in the space beside it.",
    ],
    fix: "Look for E and B outside the metal. The energy flows where both of them are, at a right angle to both.",
    always: "The wire guides. The space beside it carries.",
  },
  {
    id: "along-the-field", habit: "direction", name: "Let energy flow along the field lines",
    thinking: "Field lines are drawn with arrow heads, and they lead from plus to minus or out of a magnet and back. So it looks as if something runs along them, and as if what lies along a field were the part that counts.",
    why: [
      "Hang up a charged balloon. Its field lines go out to all sides, day and night. If energy ran along them, the balloon would be empty after a while. But it hangs there and loses nothing.",
      "It takes both fields to make a flow, and S = ε₀ c² E × B is at a right angle to each of them. In light you see it best: E goes up and down, B from side to side, and the light goes forward.",
    ],
    fix: "Put your fingers along E, curl them toward B, and follow your thumb. If E and B lie along one line, there is no flow.",
    always: "Fingers E, curl to B, thumb S. Never along the field.",
  },
  {
    id: "still-means-nothing", habit: "everyday", name: "Nothing moves, so there is nothing",
    thinking: "A charge and a magnet lie still on the table. No battery, no current that changes, no motion. So it seems that nothing can flow there, and that there cannot be any momentum either.",
    why: [
      "A stretched rubber band lies still as well, and yet there is energy in it. You see it when you let go. That something looks quiet says nothing about what it holds.",
      "For the charge and the magnet you can make the test. Hang up a charged ring around a coil and switch the coil off. The ring starts to turn, though before nothing turned that one could see. It must have been there, in the crossed fields.",
    ],
    fix: "Ask only whether E and B are both there and not along one line. If so, ε₀ E × B is not zero, however still it all looks.",
    always: "Not \"does it move?\" but \"are E and B both here, and crossed?\"",
  },
  {
    id: "magnet-does-work", habit: "names", name: "Let the magnetic field do work",
    thinking: "Magnets push hard, so it seems that a magnetic field can speed charges up, slow them down, or take energy from them.",
    why: [
      "Lean against the side of a moving train car, at a right angle to the way it goes. You can push as hard as you like. The train gets neither faster nor slower.",
      "The magnetic force is v × B, always at a right angle to v. So its share along the motion is zero at every moment. In the books only E · j appears, with no B in it.",
    ],
    fix: "For the energy of charges count only the electric push along their way.",
    always: "Work on charges is E · j. No B in it.",
  },
  {
    id: "flow-or-content", habit: "names", name: "Mixed up what is there and what flows",
    thinking: "Energy in the field, energy coming in, energy in each second: in daily talk that is all just energy. So it is easy to take the strength of a flow for the amount in a place, or watts for joules.",
    why: [
      "A river may bring 100 cubic meters of water each second. How much water is in one meter of the river? That depends on how fast it goes. A slow river holds much, and a fast one holds little, with the same flow.",
      "Light is the fastest river there is. 1,000 watts on each square meter means only 1,000 / 300,000,000 joules in each cubic meter. The units tell the two apart: watts per square meter for the flow, joules per cubic meter for the content.",
    ],
    fix: "Say the unit out loud. Then use flow = content × speed, which for light is S = u c.",
    always: "Watts flow, joules are there. Between them stands the speed.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Let it grow with the wrong power",
    thinking: "Twice as much of one thing, twice as much of the other. For many things that is so. But energy in a field goes with the square, and a circle or a cross section brings in a radius squared or not squared.",
    why: [
      "Let a radio sender turn up its power until its field is twice as strong at your place. Then E is doubled, and B is doubled as well. The flow is E times B, so it is four times as strong.",
      "The other way around it surprises even more. A lamp with a hundred times the power has a field only ten times as strong. So whenever you go from energy to field, a root has to come in.",
    ],
    fix: "Look up the power in the formula before you scale. Energy to field: take the root. Field to energy: square.",
    always: "Energy goes with the square of the field.",
  },
  {
    id: "wrong-surface", habit: "reading", name: "Took the wrong surface or length",
    thinking: "The numbers of a wire, a coil or a ring offer several areas and lengths: the cut through it, its skin, the way around, the whole piece or one centimeter of it. You took one of them, and the question needs another.",
    why: [
      "Think of a carrot. To eat it you bite through the cut. To peel it you go over the skin. Two quite different areas of one carrot, and peeling a longer one takes longer, though the cut is the same.",
      "The current goes through the cut of a wire, π a². The energy comes in through its skin, 2π a L. For flux it is again another area: only the part where there is a field.",
    ],
    fix: "Ask through which surface the thing in the question goes, and point at it in a sketch. Then work out just this area.",
    always: "Point at the surface before you calculate its area.",
  },
  {
    id: "forgot-the-way-back", habit: "direction", name: "Counted light that bounces only once",
    thinking: "The light arrives with a certain momentum, and it seems natural that the mirror gets just that. For something that swallows the light it is right.",
    why: [
      "Stand on a skateboard and catch a heavy ball. You roll back a little. Now catch it and throw it back where it came from. You roll twice as fast, once for stopping it and once for sending it away.",
      "The momentum of the light goes from plus to minus. That is a change of twice its size, as from +3 to −3 it is 6.",
    ],
    fix: "Write the momentum before and after with their signs, and take the difference.",
    always: "Swallowed: once. Thrown back: twice.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a direction or a sign",
    thinking: "The sizes were right, and a direction got turned around: in instead of out, gained instead of lost, or the thumb the wrong way. In E × B it matters which arrow comes first, so this happens easily.",
    why: [
      "Turn your hand once for E toward B, and once for B toward E. The thumb points opposite ways. So the order decides whether energy goes into a wire or comes out of it.",
      "There is always a check. A resistor gets warm, so energy must go in. A battery feeds a circuit, so energy must come out. If your arrow says otherwise, one step was turned around.",
    ],
    fix: "Fix the direction with your right hand first, and then ask who gives energy and who gets it.",
    always: "Who gives, who gets? The arrow must agree with it.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers, and then multiplied where you should divide, or divided the wrong way around. When a formula has several letters above and below the line, it turns over easily.",
    why: [
      "Make one number huge and ask what must happen. Twice the power must push twice as hard. A wire twice as long shares the same power among more centimeters, so each gets less. If your way says the opposite, it is turned over.",
      "The units help too. Watts divided by meters per second are newtons. Watts times meters per second are nothing that anybody could name.",
    ],
    fix: "Say in words what should grow when something else grows. Then check the units.",
    always: "Make one number huge. Does the answer move the right way?",
  },
  {
    id: "stopped-early", habit: "reading", name: "True, but not what was asked",
    thinking: "What you worked out is true, and you may need it. But it is a number from the middle of the way, or it answers the question next door. It took some work, so it feels like the end.",
    why: [
      "A recipe says: weigh the flour, then divide it among four bowls. Whoever stops after weighing has a true number and three empty bowls.",
      "Here there are many such middle stations: the square of a field, the total power instead of the power of one centimeter, the angular momentum instead of how fast the ring turns.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question once more.",
    always: "Name your number, then read the question again.",
  },
  {
    id: "circles-must-end", habit: "cause", name: "What flows must run out somewhere",
    thinking: "Water that flows comes from a spring and ends in the sea, and somebody has to pay for every pump. So a flow of energy that never stops seems to need a source, and it seems that it must warm something or use something up.",
    why: [
      "Stir a cup of tea, and imagine it without any rubbing. The tea goes around and around. Into each spoonful of space as much flows as flows out. Nothing piles up and nothing runs dry.",
      "The books say it exactly. Where S runs in closed rings, its divergence is zero. With no charges in motion, E · j is zero as well. So the field loses nothing, and it can go on forever.",
    ],
    fix: "Do not ask whether something flows. Ask whether more flows out of a place than in.",
    always: "Only what flows out and not in again must be paid for.",
  },
  {
    id: "only-the-things", habit: "part", name: "Did not take the field seriously",
    thinking: "Charges, wires and magnets can be touched. A field looks like a tool for calculating. So you looked for the answer in the things alone, or took the energy and the momentum of the field for something that one need not count.",
    why: [
      "Sunlight pushes the fine dust of a comet away from the Sun. The broad, bright tail in every picture of a comet is made in this way. Light is nothing but field. So a field can carry momentum over a hundred million kilometers of empty space.",
      "Leave the field out, and energy, momentum and turning would vanish at one place and turn up later at another. Nobody has ever found such a gap. Whenever the field is counted, the books balance to the last digit.",
    ],
    fix: "Put the field on the list, beside the things. Then look how much energy, momentum or turning it holds before and after.",
    always: "The field is a partner in the books, not a tool.",
  },
  {
    id: "may-jump", habit: "everyday", name: "It may jump if the total is right",
    thinking: "If one cup vanishes and an equal one appears, nothing is lost in the total. So it seems that this must be good enough for a conservation law, and that one need not ask what happened in between.",
    why: [
      "\"At the same moment\" is not the same for everybody. For someone who flies past, the one happens first and the other later. In between, for that person, the total is wrong. So such a law could not hold for everyone.",
      "Money in a bank works the other way: each coin that leaves your account goes through somebody's hands. At every moment, and for everyone, you can say where it is.",
    ],
    fix: "Draw a closed surface around the place. What is missing inside must have gone out through this surface.",
    always: "Ask for the way it took, not only for the total.",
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
    const [place, things, before, units] = r.pick([["the space in a large magnet, with a copper tube in it, while the magnet is being switched off", "the copper tube", "an electric field circles around the dying magnetic field and drives currents in the copper", ["J", "kJ"]], ["the iron core of a big electromagnet that is being switched off", "the iron", "an electric field circles around the dying magnetic field and drives currents in the iron", ["J", "kJ"]], ["the gap of a large capacitor that is losing its charge, with damp paper in it", "the paper", "the electric field drives a small current through the damp paper", ["J"]], ["a metal box full of radio waves, just after the sender was switched off", "its walls", "the electric field of the waves drives currents in the walls", ["J"]], ["a cloud of hot gas in a magnetic field that is getting weaker", "the gas", "an electric field circles around the dying magnetic field and pushes the free electrons in the gas", ["kJ"]]] as const);
    const out = 5 * r.int(2, 40), work = 5 * r.not(2, 40, [out / 5]), lost = out + work, k = r.pick(units), ask = r.pick(["work", "work", "out", "lost"] as const);
    const told = { work: `the field in it loses ${lost} ${k}, and ${out} ${k} of energy flow out through its surface. How much energy do the charges in ${things} take up in this second?`, out: `the field in it loses ${lost} ${k}, and the charges in ${things} take up ${work} ${k}. How much energy flows out through its surface in this second?`, lost: `${out} ${k} of energy flow out through its surface, and the charges in ${things} take up ${work} ${k}. How much energy does the field lose in this second?` }[ask];
    const right = { work, out, lost }[ask], a = ask === "lost" ? out : lost, b = ask === "work" ? out : work, sum = ask === "lost";
    const made: Made = {
      question: `Look at ${place}. In one second ${told}`,
      right: { value: right, why: `What the field loses is what flows out plus the work on charges. ${sum ? `${out} + ${work} = ${lost}` : `${a} − ${b} = ${right}`} ${k}.` },
      wrong: [
        { value: sum ? Math.abs(out - work) : a + b, why: sum ? "You took the two from each other. Both take energy away from the field, so they add." : "You added them. But the loss of the field is already the sum of the other two.", mistake: "lost-sign", work: [sum ? `${Math.max(out, work)} − ${Math.min(out, work)} = ${Math.abs(out - work)}` : `${a} + ${b} = ${a + b}`] },
        { value: sum ? out : a, why: sum ? "That is only what flows out. The charges get a part as well." : `The field loses that much in all. A part of it goes ${ask === "work" ? "out through the surface" : "to the charges"}.`, mistake: "one-part-only", work: [sum ? `${out} ${k}` : `all ${a} ${k}`] },
        { value: sum ? work : b, why: "That is one of the two numbers that you were given. The third entry of the books is asked.", mistake: "stopped-early" },
      ],
      typed: { unit: k, hint: "Lost by the field = flowed out + work on charges." },
      solution: ["The books have three entries: what the field loses, what flows out through the surface, and the work on the charges inside.", `Lost = out + work. Call the unknown one x: ${ask === "lost" ? "x" : lost} = ${ask === "out" ? "x" : out} + ${ask === "work" ? "x" : work}.`, `So x is ${right} ${k}.`],
      sense: `There is no third place to which the energy could go. And how do the charges take some of it up? Here ${before}. That is the part E · j.`,
      proof: () => { let field = lost * 1000, passed = 0, given = 0; for (let i = 0; i < 1000; i++) { field -= lost; passed += out; given += work; } return (ask === "work" ? lost * 1000 - field - passed : ask === "out" ? lost * 1000 - field - given : passed + given) / 1000; },
    };
    return r.chance(0.35) ? withChoices(made) : made;
  }
  if (level === 2) {
    if (r.chance(0.5)) {
      const S0 = r.pick([200, 400, 500, 600, 800, 1000, 1200, 2000]), left = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.7, 0.75, 0.9]), [what, thick] = r.pick([["Sunlight goes straight through a slab of tinted glass", [0.4, 0.5, 0.8, 1, 2]], ["A radio wave goes straight through a wall", [10, 15, 20, 25]], ["A beam of infrared light goes straight through a sheet of plastic", [0.2, 0.5, 1, 2]], ["Light goes straight down into a layer of muddy water", [2, 4, 5, 8, 10, 20]]] as const), cm = r.pick(thick), S1 = S0 * left, ans = (S0 - S1) / (cm / 100);
      return {
        question: `${what}, ${cm} cm thick. ${num(S0)} watts go into each square meter in front, and ${num(S1)} watts come out of each square meter at the back. Everything is steady, and nothing is thrown back. How much work does the field do on the charges in each cubic meter in each second, on average?`,
        right: { value: ans, why: `Each square meter of the slab keeps ${num(S0 - S1)} W, and behind it there are only ${num(cm / 100)} cubic meters. ${num(S0 - S1)} / ${num(cm / 100)} = ${num(ans)} W.` },
        wrong: [
          { value: S0 - S1, why: "That much stays behind each square meter. Asked is each cubic meter, and the slab is thin.", mistake: "stopped-early", work: [`${num(S0)} − ${num(S1)} = ${num(S0 - S1)} W`] },
          { value: S0 / (cm / 100), why: "You let all the light stay in the slab. A part of it comes out at the back.", mistake: "one-part-only", work: [`${num(S0)} / ${num(cm / 100)} = ${num(S0 / (cm / 100))} W`] },
          { value: (S0 - S1) * (cm / 100), why: "You multiplied by the thickness. A thinner slab that keeps the same power must take up more in each cubic meter.", mistake: "upside-down", work: [`${num(S0 - S1)} × ${num(cm / 100)} = ${num((S0 - S1) * (cm / 100))}`] },
        ],
        typed: { unit: "W/m³", hint: "Cut out a piece of the slab with a face of one square meter. What goes in, what comes out, and how large is its volume?" },
        solution: ["Everything is steady, so the energy of the field in the slab does not change. What does not come out has gone to the charges.", `Take a piece with a face of 1 m². In come ${num(S0)} W and out go ${num(S1)} W. So ${num(S0 - S1)} W stay.`, `Its volume is 1 × ${num(cm / 100)} = ${num(cm / 100)} m³.`, `In each cubic meter: ${num(S0 - S1)} / ${num(cm / 100)} = ${num(ans)} W. That is E · j, and it is also −∇ · S.`],
        sense: "The number for a cubic meter is large because the slab is thin. Each cubic centimeter gets a millionth of it.",
        proof: () => { const k = -Math.log(left) / (cm / 100); return area((x) => k * S0 * Math.exp(-k * x), 0, cm / 100, 500) / (cm / 100); },
      };
    }
    const [what, volts, amps, lengths, cuts] = r.pick([["The heating wire of a toaster", [115, 230], [2, 3, 4], [300, 400, 500, 600], [0.1, 0.2, 0.25]], ["The wire in a hair dryer", [115, 230], [4, 5, 6], [400, 500, 600, 800], [0.2, 0.25, 0.4]], ["A heating wire in a pottery kiln", [230], [8, 10, 12], [1000, 1500, 2000], [1, 2, 3]], ["The heating wire in a car seat", [12], [2, 3, 4, 5], [100, 150, 200, 300], [0.1, 0.2, 0.25]], ["The wire of a small heater for a fish tank", [12, 24], [0.5, 1, 2], [40, 50, 60, 80], [0.1, 0.2, 0.25]]] as const);
    const V = r.pick(volts), I = r.pick(amps), cm = r.pick(lengths), mm2 = r.pick(cuts), E = V / (cm / 100), j = I / mm2, ans = (E * j) / 1000;
    // Above about 20 W on each square centimeter of its skin a wire would melt.
    if ((V * I) / (2 * Math.sqrt((Math.PI * mm2) / 100) * cm) > 20) return null;
    return {
      question: `${what} is ${cm >= 100 ? `${num(cm / 100)} m` : `${cm} cm`} long and has a cross section of ${num(mm2)} mm². The voltage along it is ${V} V, and the current is ${I} A. How many watts does the field give to the charges in each cubic millimeter of the wire?`,
      right: { value: ans, why: `E = ${mid(E)} V/m and j = ${mid(j)} A/mm². In a cubic millimeter E · j is ${mid(E / 1000)} V/mm × ${mid(j)} A/mm² = ${num(ans)} W.` },
      wrong: [
        { value: V * I, why: "That is the whole wire. The question asks for one cubic millimeter of it.", mistake: "stopped-early", work: [`${V} × ${I} = ${num(V * I)} W`] },
        { value: (V * I) / (cm * 10), why: `That is one millimeter of its length. Its cross section is ${num(mm2)} mm², so this piece is not just one cubic millimeter.`, mistake: "wrong-surface", work: [`${num(V * I)} / ${num(cm * 10)} = ${num((V * I) / (cm * 10))} W`] },
        { value: (E * I * mm2) / 1000, why: "You multiplied the current by the cross section. The current density is the current divided by it.", mistake: "upside-down", work: [`j = ${I} × ${num(mm2)} = ${num(I * mm2)}`, `${mid(E / 1000)} × ${num(I * mm2)} = ${num((E * I * mm2) / 1000)} W`] },
      ],
      typed: { unit: "W", hint: "The work on the charges in each volume is E · j. Work with volts per millimeter and amperes per square millimeter." },
      solution: [`The field along the wire is the voltage divided by the length: ${V} V / ${num(cm * 10)} mm = ${mid(E / 1000)} V/mm.`, `The current density is the current divided by the cross section: ${I} / ${num(mm2)} = ${mid(j)} A/mm².`, `E and j point the same way, so E · j = ${mid(E / 1000)} × ${mid(j)} = ${num(ans)} W in each cubic millimeter.`],
      sense: `The whole wire has ${num(cm * 10)} × ${num(mm2)} = ${num(cm * 10 * mm2)} mm³, and ${num(cm * 10 * mm2)} times that is V I = ${num(V * I)} W.`,
      proof: () => (V * I) / (cm * 10 * mm2),
    };
  }
  if (r.chance(0.5)) {
    const V = r.pick([1.5, 3, 6, 9, 12, 24]), I = r.pick([0.5, 1, 2, 3, 4, 5]), ri = r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), made = V * I, heat = ri * I * I, ans = made - heat;
    if (heat > 0.45 * made || heat < 0.07 * made) return null;
    return {
      question: `In a battery the chemistry drives a current of ${I} A uphill through ${V} V. On the way the current also has to get through the inner resistance of ${num(ri)} Ω. Draw a closed surface around the battery. How much energy flows out through it, through the space beside the wires, in each second?`,
      right: { value: ans, why: `The chemistry gives ${V} × ${I} = ${num(made)} W to the field, and ${num(heat)} W go into heat inside the battery. ${num(made)} − ${num(heat)} = ${num(ans)} W are left to flow out.` },
      wrong: [
        { value: made, why: "That is what the chemistry gives to the field. A part of it is used up inside the battery and only warms it.", mistake: "one-part-only", work: [`${V} × ${I} = ${num(made)} W`] },
        { value: made + heat, why: "You added the heat. But the heat is taken from what the chemistry gives.", mistake: "lost-sign", work: [`${num(made)} + ${num(heat)} = ${num(made + heat)} W`] },
        { value: heat, why: "That is the heat inside. It does not leave as field energy.", mistake: "stopped-early", work: [`${num(ri)} × ${I}² = ${num(heat)} W`] },
        { value: made - ri * I, why: `You forgot to square the current. The inner resistance takes a voltage of ${num(ri * I)} V, and that times the current is the heat.`, mistake: "wrong-power", work: [`${num(made)} − ${num(ri)} × ${I} = ${num(made - ri * I)} W`] },
      ],
      typed: { unit: "W", hint: "Do the books inside the surface. Who gives energy to the field, and who takes some?" },
      solution: ["Nothing piles up in the battery, so what flows out is what the charges give to the field, less what they take back.", `Where the chemistry works, E and j point opposite ways, and E · j is below zero. There the field gains ${V} × ${I} = ${num(made)} W.`, `In the inner resistance the field does work on the charges: ${num(ri)} × ${I} × ${I} = ${num(heat)} W. That is heat.`, `Out through the surface go ${num(made)} − ${num(heat)} = ${num(ans)} W.`],
      sense: `Between its poles you measure ${num(V)} − ${num(ri * I)} = ${num(V - ri * I)} V, and that times ${I} A is the same ${num(ans)} W.`,
      proof: () => (V - ri * I) * I,
    };
  }
  const feed = r.int(20, 80), wall = r.int(4, 30), mv = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), ma = r.pick([2, 3, 4, 5, 6, 8]), beam = mv * ma, net = feed - wall - beam;
  if (Math.abs(net) < 2 || Math.abs(net) > 40) return null;
  return {
    question: `In an accelerator there is a metal box full of radio waves. A pipe feeds in ${feed} kW. The currents in the walls turn ${wall} kW into heat. Through the middle runs a beam of ${ma} mA of electrons, and each electron gains ${mv} MeV in the box. How fast does the energy of the field in the box change? Growing counts as plus.`,
    right: { value: net, text: `${num(net)} kW`, why: `The beam takes ${mv} million volts × ${ma} mA = ${beam} kW. So ${feed} − ${wall} − ${beam} = ${num(net)} kW.` },
    wrong: [
      { value: feed - wall, text: `${num(feed - wall)} kW`, why: "The beam is missing. Its electrons are charges too, and the field does work on them.", mistake: "one-part-only", work: [`${feed} − ${wall} = ${num(feed - wall)} kW`] },
      { value: -net, text: `${num(-net)} kW`, why: `The size is right, but the sign is not. More comes ${net > 0 ? "in than goes out" : "out than goes in"}, so the energy ${net > 0 ? "grows" : "goes down"}.`, mistake: "lost-sign", work: [`${wall} + ${beam} − ${feed} = ${num(-net)} kW`] },
      { value: feed - beam, text: `${num(feed - beam)} kW`, why: "The walls are missing. The electric field drives currents in them, and they get warm.", mistake: "one-part-only", work: [`${feed} − ${beam} = ${num(feed - beam)} kW`] },
      { value: feed - wall + beam, text: `${num(feed - wall + beam)} kW`, why: "The beam does not bring energy into the field. It takes energy out, since the electrons are sped up.", mistake: "lost-sign", work: [`${feed} − ${wall} + ${beam} = ${num(feed - wall + beam)} kW`] },
    ],
    solution: ["The books: growth of the field energy = what flows in − work on charges.", `In through the pipe: ${feed} kW.`, `Work on the charges in the walls: ${wall} kW. Work on the beam: ${ma} mA are ${ma} thousandths of a coulomb in each second, and each coulomb gains ${mv} million joules. That is ${beam} kW.`, `${feed} − ${wall} − ${beam} = ${num(net)} kW.`],
    sense: net > 0 ? `In a thousandth of a second the field gains ${num(net)} joules. As it gets stronger the walls take more, until all is in balance.` : `In a thousandth of a second the field loses ${num(-net)} joules. The box needs more power, or fewer electrons.`,
    proof: () => { const perSecond = (ma * 1e-3) / 1.6e-19, each = mv * 1e6 * 1.6e-19; let field = 0; for (let i = 0; i < 100; i++) field += (feed * 1e3 - wall * 1e3 - perSecond * each) / 100; return field / 1e3; },
  };
}

type Arrow = readonly [number, number, number];
const cross = (a: Arrow, b: Arrow): Arrow => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: Arrow, b: Arrow) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const flip = (a: Arrow): Arrow => [-a[0], -a[1], -a[2]];
const WAYS: [name: string, way: Arrow, place: string][] = [["east", [1, 0, 0], "just to the east of"], ["north", [0, 1, 0], "just to the north of"], ["up", [0, 0, 1], "just above"], ["west", [-1, 0, 0], "just to the west of"], ["south", [0, -1, 0], "just to the south of"], ["down", [0, 0, -1], "just below"]];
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
    const where = r.pick(["At one place in a room", "In the space beside a machine", "At a point near an antenna", "Between the parts of an electric device"]);
    if (level === 2) {
      const wave = r.pick(["A radio wave", "A beam of light", "A radar pulse"]);
      return {
        question: `${wave} runs ${s}. At one moment its electric field at your place points ${eName}. Which way does its magnetic field point there at this moment?`,
        right: { value: bName, text: capital(bName), why: `Fingers along E, ${eName}. Curl them toward ${bName}, and the thumb points ${s}, the way the wave runs.` },
        wrong: [
          { value: nameOf(flip(B)), text: capital(nameOf(flip(B))), why: `With that, E × B would point ${back}, and the wave would run backward.`, mistake: "lost-sign" },
          { value: s, text: capital(s), why: "That is the way the wave runs. Both fields are at a right angle to it.", mistake: "along-the-field" },
          { value: eName, text: capital(eName), why: "Then E and B would lie along one line, and nothing would flow. In a wave they are at a right angle.", mistake: "along-the-field" },
        ],
        solution: ["In a wave the energy runs the way of E × B, and E, B and this way are all at right angles.", `So B lies along the line that is left, ${bName} or ${nameOf(flip(B))}.`, `Try ${bName}: fingers ${eName}, curl them toward ${bName}, and the thumb points ${s}. That fits.`],
        sense: "Half a swing later both fields have turned around, and the thumb still points the same way.",
        proof: () => WAYS.find(([, w]) => waveRuns(E, w) === s)![0],
      };
    }
    return {
      question: `${where} the electric field points ${eName} and the magnetic field points ${bName}. Which way does the energy of the field flow?`,
      right: { value: s, text: parallel ? "It does not flow at all" : capital(s), why: parallel ? "The two lie along one line, and the cross product of such arrows is zero." : `Fingers ${eName}, curl them toward ${bName}, and the thumb points ${s}.` },
      wrong: parallel ? [
        { value: eName, text: capital(eName), why: "Energy never flows along the electric field. S is at a right angle to it.", mistake: "along-the-field" },
        { value: "two", text: "To all sides, away from the place", why: "For a flow E and B have to be crossed. Here they lie along one line, and there is energy in the field, but it stays.", mistake: "along-the-field" },
        ...(bName === eName ? [] : [{ value: bName, text: capital(bName), why: "Energy never flows along the magnetic field either. S is at a right angle to it.", mistake: "along-the-field" }]),
      ] : [
        { value: back, text: capital(back), why: "Your thumb was turned around. The fingers begin at E and curl toward B, not the other way.", mistake: "lost-sign" },
        { value: eName, text: capital(eName), why: "That is the way of E. The flow is at a right angle to it.", mistake: "along-the-field" },
        { value: bName, text: capital(bName), why: "That is the way of B. The flow is at a right angle to it.", mistake: "along-the-field" },
      ],
      solution: parallel ? ["The flow is S = ε₀ c² E × B.", `E points ${eName} and B points ${bName}, so both lie along one line. The sine of the angle is zero.`, "S is zero. The energy is there, but it does not flow."] : ["The flow is S = ε₀ c² E × B, at a right angle to both.", HANDS, `Fingers ${eName}, curled toward ${bName}: the thumb points ${s}.`],
      sense: parallel ? "No wave can look like this. In light the two are always at a right angle." : `Light with such fields would travel ${s}.`,
      proof: () => waveRuns(E, B),
    };
  }
  if (level === 2) {
    const E = r.pick([100, 200, 300, 500, 800, 1000, 2000, 3000]), mt = r.pick([0.1, 0.2, 0.5, 1, 2, 5]), angle = r.pick([30, 45, 60, 90, 90, 120, 135, 150]), sine = Math.sin((angle * Math.PI) / 180), whole = 800 * E * mt * 1e-3, S = whole * sine;
    const made: Made = {
      question: `At one place the electric field is ${num(E)} V/m and the magnetic field ${mt} mT, with an angle of ${angle}° between them. How strong is the flow of energy there, in kilowatts for each square meter? Take ε₀ c² = 800,000.`,
      right: { value: S, why: `S = ε₀ c² E B sin θ = 800,000 × ${num(E)} × ${num(mt / 1000)} × ${mid(sine)} = ${num(S * 1000)} W/m², or ${num(S)} kW/m².` },
      wrong: [
        ...(angle === 90 ? [{ value: 0, why: "They are at a right angle, and just there the cross product is largest. It is zero when they lie along one line.", mistake: "along-the-field" }] : [
          { value: whole, why: "The angle is missing. Only the part of B across E counts.", mistake: "one-part-only", work: [`800,000 × ${num(E)} × ${num(mt / 1000)} = ${num(whole * 1000)} W/m²`] },
          { value: whole * Math.abs(Math.cos((angle * Math.PI) / 180)), why: "You took the cosine, the part of B along E. The part across E makes the flow, and that is the sine.", mistake: "along-the-field", work: [`cos ${angle}° = ${num(Math.cos((angle * Math.PI) / 180))}`] },
        ]),
        { value: S / 2, why: "The ½ belongs to the energy in the field, u. In the flow S there is none.", mistake: "flow-or-content", work: [`½ × ${mid(S)} = ${num(S / 2)}`] },
        { value: (S * mt) / 1000, why: "You squared B, as in the energy density. In the flow each field stands once.", mistake: "flow-or-content", work: [`800,000 × ${num(E)} × (${num(mt / 1000)})² × ${mid(sine)} = ${num(whole * sine * mt)} W/m²`] },
      ],
      typed: { unit: "kW/m²", hint: "S = ε₀ c² E B sin θ. Turn millitesla into tesla, and at the end watts into kilowatts." },
      solution: ["The flow is S = ε₀ c² E × B. Its strength is ε₀ c² E B times the sine of the angle between them.", `The sine of ${angle}° is ${mid(sine)}.`, `800,000 × ${num(E)} × ${num(mt / 1000)} × ${mid(sine)} = ${num(S * 1000)} W/m².`, `That is ${num(S)} kW/m².`],
      sense: "Noon sunlight brings 1 kW/m². Ordinary fields in a machine easily beat that, if they are crossed.",
      proof: () => 0.8 * Math.hypot(...cross([E, 0, 0], [mt * Math.cos((angle * Math.PI) / 180), mt * Math.sin((angle * Math.PI) / 180), 0])),
    };
    return r.chance(0.3) ? withChoices(made) : made;
  }
  const kind = r.int(0, 3), [way, d] = r.pick(WAYS), [side, at, place] = r.pick(WAYS.filter(([, w]) => dot(w, d) === 0)), against = nameOf(flip(d)), round_ = cross(d, at), who = nameOf(flip(at));
  // At a place `at` beside a current along d, B runs along d × at.
  const [E, B, gives] = kind === 0 ? [d, round_, false] : kind === 1 ? [flip(d), round_, true] : kind === 2 ? (r.chance(0.5) ? [d, round_, false] : [d, flip(round_), true]) : [at, round_, false], S = cross(E, B), s = nameOf(S), growing = !gives;
  const story = [
    `A heating wire runs in a straight line, and its current goes ${way}. Think of a point ${place} the wire, at its surface.`,
    `Inside a long battery the chemistry drives the current ${way}, against the electric field. Think of a point ${place} the battery, at its surface.`,
    `The electric field between two round plates points ${way}, and it is getting ${growing ? "stronger" : "weaker"}. Think of a point at the open edge of the gap, ${place} the middle.`,
    `In an antenna cable the current in the inner wire goes ${way}, toward the lamp at the far end, and in the tube around it comes back. The inner wire is plus. Think of a point in the gap, ${place} the inner wire.`,
  ][kind];
  const toward = kind === 3 ? "along the cable, toward the lamp" : gives ? "outward" : "inward", eName = nameOf(E), bName = nameOf(B);
  return {
    question: `${story} Which way does the energy flow there?`,
    right: { value: s, text: capital(s), why: `There E points ${eName} and B points ${bName}, so E × B points ${s}. That is ${toward}.` },
    wrong: kind === 3 ? [
      { value: against, text: capital(against), why: "That would bring energy from the lamp back to the source. Fingers along E first, then curl them toward B.", mistake: "lost-sign" },
      { value: side, text: capital(side), why: "That is the way of E, from the inner wire to the tube. The energy flows at a right angle to it.", mistake: "along-the-field" },
      { value: "nowhere", text: "Nowhere, since the energy is inside the copper", why: "Inside a good conductor E is nearly zero, so nothing flows there. The gap has both fields.", mistake: "along-the-wire" },
    ] : [
      { value: gives ? who : side, text: capital(gives ? who : side), why: kind === 0 ? "That is outward. But the wire gets warm, so it must get energy, not give it." : kind === 1 ? "That is inward. But a battery feeds the circuit, so energy has to come out of it." : growing ? "That is outward. But the energy in the gap grows, so it has to come in." : "That is inward. But the energy in the gap goes down, so it has to come out.", mistake: "lost-sign" },
      { value: way, text: capital(way), why: kind === 2 ? "That is the way of E. The energy never flows along the field." : "That is the way the current goes. The energy does not run along with it, since S is at a right angle to E, and E lies along this line.", mistake: kind === 2 ? "along-the-field" : "along-the-wire" },
      { value: "nowhere", text: "It does not flow there", why: "There E and B are both there, and at a right angle. So there is a flow.", mistake: "one-part-only" },
    ],
    solution: [
      ["In a wire with resistance E points the way the current goes.", "In the battery E points against the current, for the chemistry pushes it uphill.", `E points ${way}. ${growing ? "It grows, and makes a B just as a current in its own direction would." : "It gets weaker, and makes a B just as a current in the opposite direction would."}`, "The inner wire is plus, so E points away from it, out to the tube."][kind] + (kind === 2 ? "" : ` So here it points ${eName}.`),
      `B runs around ${kind === 2 ? "the axis" : "the current"}. ${gives && kind === 2 ? `Thumb ${against}` : `Thumb ${way}`}, and at this point your fingers go ${bName}.`,
      `Now S: fingers ${eName}, curl them toward ${bName}, and the thumb points ${s}.`,
      `That is ${toward}.`,
    ],
    sense: ["The wire turns this energy into heat.", "A battery gives energy to the circuit, and it leaves through the sides into the space around.", growing ? "The energy of the field in the gap grows, so some has to come in." : "The capacitor is being emptied, so its energy goes back out into the space.", "Turn the battery around, and E and B both turn around. The energy still goes toward the lamp."][kind],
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
        question: `Sunlight fills ${room} of ${num(V)} m³ and brings ${num(S)} watts to each square meter across its way. How much light energy is in the whole space at any moment, in ${micro ? "millionths" : "thousandths"} of a joule? Light goes 3 × 10⁸ m in a second.`,
        right: { value: J * k, why: `Each cubic meter holds u = S/c = ${num(S)} / (3 × 10⁸) = ${mid(S / C)} J. Times ${num(V)} that is ${num(J)} J.` },
        wrong: [
          { value: S * V * k, why: "You took the flow for the content. 1,000 W means that so much comes by in a second, not that it is there all at once.", mistake: "flow-or-content", work: [`${num(S)} × ${num(V)} = ${num(S * V)}`] },
          { value: (S / C) * k, why: `That is in one cubic meter. ${capital(room)} has ${num(V)} of them.`, mistake: "stopped-early", work: [`${num(S)} / (3 × 10⁸) = ${num(S / C)} J`] },
          { value: (J * k) / 2, why: "There is no half here. The ½ in the electric and the ½ in the magnetic part together make a whole.", mistake: "one-part-only", work: [`½ × ${mid(J)} = ${num(J / 2)} J`] },
        ],
        typed: { unit, hint: "How much is in one cubic meter? For light S = u c." },
        solution: ["In light the flow is the content times the speed: S = u c.", `u = S/c = ${num(S)} / (3 × 10⁸) = ${mid(S / C)} joules in each cubic meter.`, `In ${num(V)} m³ that is ${mid(S / C)} × ${num(V)} = ${num(J)} J, or ${num(J * k)} ${unit}.`],
        sense: "So little, and yet it can warm the place, for the light in it is replaced millions of times in each second.",
        proof: () => { let sum = 0; const deep = 10, face = V / deep; for (let i = 0; i < 1000; i++) sum += S * face * (deep / 1000 / C); return sum * k; },
      };
    }
    const [beam, P, ways, unit, k] = r.pick([["A laser that cuts steel sends out", [2000, 3000, 4000, 6000], [1, 2, 3, 5], "µJ", 1e6], ["A laser beam from the Earth to the Moon has", [2, 3, 4, 5, 8, 10], [384000000], "J", 1], ["A radar sends a narrow beam of", [5000, 10000, 20000, 50000], [1000, 3000, 9000, 15000], "J", 1], ["A laser show sends a beam of", [5, 10, 20, 30], [100, 150, 300, 500], "µJ", 1e6]] as const), p = r.pick(P), L = r.pick(ways), J = (p * L) / C;
    return {
      question: `${beam} ${num(p)} watts, steadily. How much energy is on its way in ${L > 1e8 ? "the 384,000,000 m" : `${num(L)} m`} of the beam, in ${unit === "J" ? "joules" : "millionths of a joule"}? Light goes 3 × 10⁸ m in a second.`,
      right: { value: J * k, why: `The light in the beam was sent out during ${num(L)} / (3 × 10⁸) = ${mid(L / C)} s. In that time ${num(p)} W are ${num(J)} J.` },
      wrong: [
        { value: p * L * k, why: "You multiplied watts by meters. First find the time that the light needs for this way.", mistake: "flow-or-content", work: [`${num(p)} × ${num(L)} = ${num(p * L)}`] },
        { value: p * k, why: "That much leaves in a whole second. The light in the beam is younger than that, or older.", mistake: "flow-or-content" },
        { value: ((p * C) / L) * k, why: "Turned over. A longer beam must hold more, not less.", mistake: "upside-down", work: [`${num(p)} × 3 × 10⁸ / ${below(L)} = ${num((p * C) / L)}`] },
      ],
      typed: { unit, hint: "How long ago did the light at the far end leave the source? What was sent out since then is in the beam." },
      solution: [`The light at the end of this stretch left ${num(L)} / (3 × 10⁸) = ${mid(L / C)} s before.`, "All that was sent out in this time is in the beam now.", `${num(p)} J in each second × ${mid(L / C)} s = ${num(J)} J${unit === "J" ? "" : `, or ${num(J * k)} µJ`}.`],
      sense: L > 1e8 ? "The light is more than a second on its way, so more than a second's worth is out there." : "Light is so fast that very little of it is on the way at any one time.",
      proof: () => { const u = p / 1e-4 / C; return u * 1e-4 * L * k; },
    };
  }
  if (level === 2) {
    if (r.chance(0.5)) {
      const [what, S] = r.pick([["A desk lamp brings", r.pick([2, 4, 5, 8, 10])], ["Sunlight through thin clouds brings", r.pick([100, 200, 300, 400])], ["Noon sunlight brings", r.pick([800, 900, 1000])], ["Sunlight near the Earth, out in space, brings", 1360], ["Sunlight on Mars brings", 590], ["A light for a film scene brings", r.pick([500, 1500, 2000, 3000])], ["A laser for welding brings", r.pick([1e8, 4e8, 1e9])]] as const), k = EPS * C, E = Math.sqrt(S / k);
      return {
        question: `${what} ${num(S)} watts to each square meter across its way. How strong is its electric field, on average (root of the average square)? ε₀ c is 0.002655 in these units.`,
        right: { value: E, why: `S = ε₀ c E², so E² = ${num(S)} / 0.002655 = ${mid(S / k)}, and the root is ${num(E)} V/m.` },
        wrong: [
          { value: S / k, why: "That is E². The root is still missing.", mistake: "wrong-power", work: [`${num(S)} / 0.002655 = ${num(S / k)}`] },
          { value: Math.sqrt((2 * S) / k), why: "You counted only the electric half of the energy. In light the magnetic half carries just as much, and together they give S = ε₀ c E².", mistake: "one-part-only", work: [`E² = 2 × ${num(S)} / 0.002655 = ${num((2 * S) / k)}`] },
          { value: Math.sqrt(S * k), why: "You multiplied by ε₀ c. Solve S = ε₀ c E² for E² first, and it goes below the line.", mistake: "upside-down", work: [`√(${num(S)} × 0.002655) = ${num(Math.sqrt(S * k))}`] },
        ],
        typed: { unit: "V/m", hint: "For light S = ε₀ c E². Solve for E², then take the root." },
        solution: ["In light both fields hold equal energy, so u = ε₀ E², and the flow is u c.", `S = ε₀ c E². So E² = S / (ε₀ c) = ${num(S)} / 0.002655 = ${mid(S / k)}.`, `E = √${below(S / k)} = ${num(E)} V/m.`],
        sense: "Noon sunlight has about 600 V/m. A hundred times the power means only ten times the field.",
        proof: () => solve((q) => { const B = q / C; return (0.5 * EPS * q * q + 0.5 * EPS * C * C * B * B) * C - S; }, 0, 1e7),
      };
    }
    const magnet = r.chance(0.6);
    if (magnet) {
      const [what, B, V] = r.pick([["The tube of a hospital scanner", r.pick([0.5, 1, 1.5, 3]), r.pick([0.6, 0.8, 1, 1.2])], ["The bore of a large research magnet", r.pick([2, 4, 5, 8]), r.pick([0.05, 0.1, 0.2, 0.5])], ["The gap of a magnet in a laboratory", r.pick([0.4, 0.5, 0.8, 1.2, 1.6]), r.pick([0.002, 0.004, 0.005, 0.01])]] as const), u = 4e5 * B * B, J = (u * V) / 1000;
      return {
        question: `${what} has a volume of ${num(V)} m³ and holds an even magnetic field of ${num(B)} T. How much energy is in this field, in kilojoules? Take ε₀ c² = 800,000.`,
        right: { value: J, why: `u = ½ × 800,000 × ${num(B)}² = ${num(u)} J in each cubic meter. Times ${num(V)} m³ that is ${num(J)} kJ.` },
        wrong: [
          { value: 2 * J, why: "The ½ is missing. While the field is built up it is weaker at first, so the average is only half.", mistake: "one-part-only", work: [`800,000 × ${num(B)}² × ${num(V)} = ${num(2 * J * 1000)} J`] },
          { value: (4e5 * B * V) / 1000, why: "The field goes in with its square.", mistake: "wrong-power", work: [`½ × 800,000 × ${num(B)} × ${num(V)} = ${num(4e5 * B * V)} J`] },
          { value: u / 1000, why: `That is the energy in one cubic meter. The volume here is ${num(V)} m³.`, mistake: "stopped-early", work: [`½ × 800,000 × ${num(B)}² = ${num(u)} J`] },
        ],
        typed: { unit: "kJ", hint: "The magnetic part of u is ½ ε₀ c² B². Then multiply by the volume." },
        solution: ["There is no electric field here, so u is only the magnetic part, ½ ε₀ c² B².", `½ × 800,000 × ${num(B)}² = 400,000 × ${num(B * B)} = ${num(u)} joules in each cubic meter.`, `In ${num(V)} m³: ${num(u)} × ${num(V)} = ${num(J * 1000)} J, or ${num(J)} kJ.`],
        sense: J > 100 ? `It takes about 330 kJ to bring a liter of water to the boil, so this would do for ${num(J / 330, 2)} liters. Such magnets must be switched off with care.` : `It takes about 0.33 kJ to bring a gram of water to the boil, so this would do for ${num(J / 0.33, 2)} grams.`,
        proof: () => area((b) => 8e5 * b, 0, B) * V / 1000,
      };
    }
    const E = r.pick([0.5, 1, 1.5, 2, 2.5, 3]), side = r.pick([10, 20, 30, 40]), gap = r.pick([1, 2, 3, 5]), V = (side / 100) ** 2 * (gap / 1000), u = 0.5 * EPS * E * E * 1e12, J = u * V * 1000, [thing] = r.some(["Two square metal plates", "Two square sheets of metal", "The two square plates of a capacitor"], 1);
    return {
      question: `${thing}, ${side} cm by ${side} cm, stand ${gap} mm apart in air. Between them is an even electric field of ${num(E)} million V/m. How much energy is in this field, in millijoules? ε₀ is 8.85 × 10⁻¹².`,
      right: { value: J, why: `u = ½ × 8.85 × 10⁻¹² × (${num(E * 1e6)})² = ${mid(u)} J/m³, and the gap has ${num(V)} m³. That makes ${num(J)} mJ.` },
      wrong: [
        { value: 2 * J, why: "The ½ is missing. The charges were brought over against a field that was weaker at first.", mistake: "one-part-only", work: [`ε₀ E² × ${num(V)} = ${num(2 * J / 1000)} J`] },
        { value: u * 1000, why: "That is what a whole cubic meter would hold. The gap is much smaller.", mistake: "stopped-early", work: [`${num(u)} J in 1 m³`] },
        { value: J / E, why: `You squared the million, but not the ${num(E)} in front of it.`, mistake: "wrong-power", work: [`½ ε₀ × ${num(E)} × 10¹² × ${num(V)} = ${num(J / E / 1000)} J`] },
      ],
      typed: { unit: "mJ", hint: "The electric part of u is ½ ε₀ E². Then multiply by the volume of the gap." },
      solution: [`In each cubic meter: u = ½ ε₀ E² = ½ × 8.85 × 10⁻¹² × ${num(E * E)} × 10¹² = ${mid(u)} J.`, `The gap: ${num(side / 100)} × ${num(side / 100)} × ${num(gap / 1000)} = ${num(V)} m³.`, `${mid(u)} × ${num(V)} = ${num(J / 1000)} J, or ${num(J)} mJ.`],
      sense: "At 3 million V/m air breaks down, so an air gap can never hold more than 40 joules in a cubic meter.",
      proof: () => { const q = EPS * E * 1e6 * (side / 100) ** 2, U = E * 1e6 * (gap / 1000); return area((x) => (U * x) / q, 0, q) * 1000; },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const mJ = r.pick([0.1, 0.5, 1, 2, 5, 10, 20]), fs = r.pick([20, 30, 50, 100, 200]), side = r.pick([5, 10, 20, 30, 50, 100]), S = (mJ * 1e-3) / (fs * 1e-15) / (side * 1e-6) ** 2, E = Math.sqrt(S / (EPS * C)) / 1e9;
    return {
      question: `A laser pulse has an energy of ${num(mJ)} mJ and lasts ${fs} femtoseconds (10⁻¹⁵ s). A lens squeezes it onto a spot of ${side} µm by ${side} µm. How strong is its electric field there, in billions of V/m? Take the pulse as even, and ε₀ c = 0.002655.`,
      right: { value: E, why: `The flow is energy / time / area = ${num(S)} W/m², and E = √(S / (ε₀ c)) = ${num(E)} × 10⁹ V/m.` },
      wrong: [
        { value: Math.sqrt((mJ * 1e-3) / (fs * 1e-15) / (EPS * C)) / 1e9, why: "That is the power, not yet the flow. Share it over the area of the spot.", mistake: "one-part-only", work: [`${num(mJ)} × 10⁻³ / (${fs} × 10⁻¹⁵) = ${num((mJ * 1e-3) / (fs * 1e-15))} W`] },
        { value: S / (EPS * C) / 1e9, why: "That is E². Take the root.", mistake: "wrong-power", work: [`${mid(S)} / 0.002655 = ${num(S / (EPS * C))}`] },
        { value: E * Math.SQRT2, why: "You counted only the electric half of the energy. The magnetic half belongs to the same pulse, so S = ε₀ c E² without a ½.", mistake: "one-part-only", work: [`√(2 × ${mid(S)} / 0.002655) = ${num(E * Math.SQRT2 * 1e9)}`] },
      ],
      typed: { unit: "billion V/m", hint: "Energy, then watts, then watts for each square meter. Then S = ε₀ c E²." },
      solution: [`Power: ${num(mJ)} × 10⁻³ J in ${fs} × 10⁻¹⁵ s is ${mid((mJ * 1e-3) / (fs * 1e-15))} W.`, `Spread over (${side} × 10⁻⁶)² = ${num((side * 1e-6) ** 2)} m² that is S = ${mid(S)} W/m².`, `E² = S / (ε₀ c) = ${mid(S)} / 0.002655 = ${mid(S / (EPS * C))}.`, `The root is ${num(E * 1e9)} V/m, or ${num(E)} billion.`],
      sense: `An electron in a hydrogen atom feels about 500 billion V/m from its nucleus. ${E > 50 ? "A tenth of that is already enough to pull it off, so such a pulse tears atoms apart." : "Such a pulse is weaker, but it shakes atoms hard."}`,
      proof: () => { const long = fs * 1e-15 * C, V = long * (side * 1e-6) ** 2, u = (mJ * 1e-3) / V; return solve((q) => EPS * q * q - u, 0, 1e14) / 1e9; },
    };
  }
  if (kind === 1) {
    const kW = r.pick([1, 2, 5, 10, 20, 50, 100, 200]), km = r.pick([1, 2, 3, 5, 8, 10, 15, 20, 30]), S = (kW * 1000) / (4 * Math.PI * (km * 1000) ** 2), E = Math.sqrt(S / (EPS * C)), twice = r.chance(0.35);
    if (twice) return {
      question: `At your place, ${km} km from a radio sender of ${kW} kW, the electric field of its waves is ${num(E * 1000)} mV/m. The sender goes up to ${kW * 4} kW, and you drive to ${km * 2} km. How strong is the field there?`,
      right: { value: E * 1000, why: "Four times the power makes the field √4 = 2 times as strong. Twice the distance makes the flow a quarter, and so the field a half. Together nothing changes." },
      wrong: [
        { value: E * 2000, why: "You let the field grow like the power, 4 times. But energy goes with the square of the field, so four times the power is only twice the field.", mistake: "wrong-power", work: [`${mid(E * 1000)} × 4 / 2 = ${num(E * 2000)}`] },
        { value: E * 500, why: "You let the field fall with the square of the distance. The flow does that. The field falls only with the distance.", mistake: "wrong-power", work: [`${mid(E * 1000)} × 2 / 4 = ${num(E * 500)}`] },
        { value: E * 4000, why: "You let the field grow like the power, and forgot that you are farther away.", mistake: "one-part-only", work: [`${mid(E * 1000)} × 4 = ${num(E * 4000)}`] },
      ],
      typed: { unit: "mV/m", hint: "What happens to the flow S in each of the two changes? The field goes with its root." },
      solution: ["Look at the flow first. It goes with the power and falls with the square of the distance.", "Four times the power: 4 times. Twice the distance: a quarter. So S is just as before.", `S = ε₀ c E², so E is also as before: ${num(E * 1000)} mV/m.`],
      sense: "It is a handy rule: for the same field at twice the distance a sender needs four times the power.",
      proof: () => { const s = (kW * 4000) / (4 * Math.PI * (km * 2000) ** 2); return Math.sqrt(s / (EPS * C)) * 1000; },
    };
    return {
      question: `A radio sender gives off ${kW} kW, let us say evenly in all directions. How strong is the electric field of its waves ${km} km away, on average (root of the average square), in mV/m? ε₀ c is 0.002655.`,
      right: { value: E * 1000, why: `The power spreads over 4π r² = ${mid(4 * Math.PI * (km * 1000) ** 2)} m². So S = ${mid(S)} W/m², and E = √(S / 0.002655) = ${num(E)} V/m.` },
      wrong: [
        { value: Math.sqrt((kW * 1000) / (Math.PI * (km * 1000) ** 2) / (EPS * C)) * 1000, why: "You used the area of a flat disc, π r². The waves go out through a whole sphere, 4π r².", mistake: "wrong-surface", work: [`π r² = ${num(Math.PI * (km * 1000) ** 2)} m²`] },
        { value: (S / (EPS * C)) * 1000, why: "That is E². Take the root.", mistake: "wrong-power", work: [`${mid(S)} / 0.002655 = ${num(S / (EPS * C))}`] },
        { value: E * 1000 * Math.SQRT2, why: "You counted only the electric half of the energy. The magnetic half is just as large.", mistake: "one-part-only", work: [`√(2 × ${mid(S)} / 0.002655) = ${num(E * Math.SQRT2)} V/m`] },
      ],
      typed: { unit: "mV/m", hint: "Over which area is the power spread at this distance? That gives S. Then S = ε₀ c E²." },
      solution: ["All the power goes out through a sphere around the sender, whatever its size.", `Its area is 4π × (${num(km * 1000)})² = ${mid(4 * Math.PI * (km * 1000) ** 2)} m², so S = ${num(kW * 1000)} / ${below(4 * Math.PI * (km * 1000) ** 2)} = ${mid(S)} W/m².`, `E² = S / (ε₀ c) = ${mid(S)} / 0.002655 = ${mid(S / (EPS * C))}.`, `E = ${num(E)} V/m, or ${num(E * 1000)} mV/m.`],
      sense: "A radio is happy with a thousandth of a volt per meter, so this sender can be heard far away.",
      proof: () => { const face = 1e4, share = face / (4 * Math.PI * (km * 1000) ** 2), u = (kW * 1000 * share) / face / C; return solve((q) => EPS * q * q - u, 0, 100) * 1000; },
    };
  }
  const B = r.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.3, 0.5, 0.8, 1, 1.5, 2, 3]), E = C * B / 1e6, magnet = B < 0.15 ? "a magnet on a kitchen door" : B < 0.9 ? "a strong loudspeaker magnet" : B < 1.2 ? "a magnet in a motor" : "the coil of a hospital scanner", to = r.chance(0.5);
  return {
    question: to ? `Close to ${magnet} the field may be ${num(B)} T. How strong would an electric field have to be to hold just as much energy in each cubic meter, in millions of V/m?` : `Somebody wants to store energy in an electric field of ${num(E)} million V/m, in empty space. How strong would a magnetic field have to be to hold just as much in each cubic meter, in tesla?`,
    right: { value: to ? E : B, why: `½ ε₀ E² = ½ ε₀ c² B² means E = c B. ${to ? `3 × 10⁸ × ${num(B)} = ${num(E * 1e6)} V/m.` : `B = ${num(E * 1e6)} / (3 × 10⁸) = ${num(B)} T.`}` },
    wrong: [
      { value: to ? (C * C * B) / 1e6 : (E * 1e6) / (C * C), why: "c² stands beside B² in the formula. When you take the root, one c is left.", mistake: "wrong-power", work: [to ? `9 × 10¹⁶ × ${num(B)} = ${num(C * C * B)} V/m` : `${num(E * 1e6)} / (9 × 10¹⁶) = ${num((E * 1e6) / (C * C))} T`] },
      { value: to ? B : E, why: "The two are not equal in number. In u there is a c² beside B².", mistake: "one-part-only" },
      { value: to ? C / B / 1e6 : C / (E * 1e6), why: "Turned over. A stronger magnet must match a stronger electric field.", mistake: "upside-down" },
    ],
    typed: { unit: to ? "million V/m" : "T", hint: "Set ½ ε₀ E² equal to ½ ε₀ c² B². What cancels?" },
    solution: ["The electric field holds ½ ε₀ E² in each cubic meter, and the magnetic one ½ ε₀ c² B².", "Set them equal. ½ ε₀ cancels: E² = c² B².", `The root: E = c B. ${to ? `3 × 10⁸ × ${num(B)} = ${num(E * 1e6)} V/m, or ${num(E)} million.` : `So B = E/c = ${num(E * 1e6)} / (3 × 10⁸) = ${num(B)} T.`}`],
    sense: "Air gives up at 3 million V/m, which matches only a hundredth of a tesla. That is why motors are built with magnets.",
    proof: () => (to ? solve((q) => 0.5 * EPS * (q * 1e6) ** 2 - 0.5 * EPS * C * C * B * B, 0, 1e4) : solve((q) => 0.5 * EPS * C * C * q * q - 0.5 * EPS * (E * 1e6) ** 2, 0, 100)),
  };
}

/** Things with a glowing or warm wire: volts, amperes and length in cm. */
const HEATERS = [["The wire of a toaster", [115, 230], [2, 3, 4], [200, 250, 300, 400]], ["A heating wire in a car seat", [12], [2, 3, 4, 5], [150, 200, 300]], ["The wire of a hair dryer", [115, 230], [4, 5, 6], [250, 300, 400, 500]], ["A heating wire for a fish tank", [12, 24], [0.5, 1, 2], [40, 50, 60, 80]], ["The wire on a rear window", [12], [0.5, 0.8, 1], [90, 100, 120]]] as const;
function makeSides(r: Random, level: Level): Made | null {
  const [wire, volts, amps, lengths] = r.pick(HEATERS), V = r.pick(volts), I = r.pick(amps), L = r.pick(lengths), P = V * I;
  /** Watts on each square centimeter of the skin. Above about 25 the wire would melt. */
  const load = (mm: number) => P / ((Math.PI * mm * L) / 10);
  if (level === 1) {
    const whole = r.chance(0.25), part = r.pick([5, 10, 20]), mm = r.pick([0.2, 0.3, 0.4, 0.5]), ans = whole ? P : (P / L) * (r.chance(0.5) ? 1 : part), cm = whole ? L : Math.round((ans / P) * L);
    if (load(mm) > 25) return null;
    const made: Made = {
      question: `${wire} is ${L} cm long and ${mm} mm thick. The voltage along it is ${V} V, and the current is ${I} A. How much energy comes in through ${whole ? "its whole surface" : cm === 1 ? "the surface of each centimeter" : `the surface of a piece ${cm} cm long`} in each second?`,
      right: { value: ans, why: `Added up over the surface S gives voltage times current: ${V} × ${I} = ${num(P)} W for the whole wire${whole ? "" : `, and ${cm}/${L} of that is ${num(ans)} W`}.` },
      wrong: [
        { value: 0, why: "It is natural to think that all energy comes along inside the wire. But S points into the wire from all around, and it has no part along it.", mistake: "along-the-wire" },
        whole ? { value: P / L, why: "That is one centimeter of the wire. Asked was the whole surface.", mistake: "wrong-surface", work: [`${num(P)} / ${L} = ${num(P / L)} W`] } : { value: P, why: `That comes in through the whole ${L} cm.`, mistake: "stopped-early", work: [`${V} × ${I} = ${num(P)} W`] },
        { value: ans * mm, why: `You multiplied by the thickness. It does not matter: a thinner wire has a stronger B at its surface, but less surface.`, mistake: "wrong-surface", work: [`${mid(ans)} × ${mm} = ${num(ans * mm)}`] },
        { value: whole ? V / I : (V * cm) / L, why: whole ? "That is the resistance. Power is voltage times current." : "That is the voltage along this piece. Multiply it by the current.", mistake: whole ? "upside-down" : "stopped-early", work: [whole ? `${V} / ${I} = ${num(V / I)}` : `${V} × ${cm} / ${L} = ${num((V * cm) / L)} V`] },
      ],
      typed: { unit: "W", hint: "S at the surface, times the surface, comes out as voltage times current. Share it among the centimeters." },
      solution: ["E lies along the wire and B runs around it, so S points straight into the wire from all sides.", `S times the area of the skin is E L × I, and that is voltage times current: ${V} × ${I} = ${num(P)} W.`, whole ? "That is for the whole surface, and the thickness drops out." : `The piece is ${cm} of ${L} centimeters: ${num(P)} × ${cm} / ${L} = ${num(ans)} W. The thickness drops out.`],
      sense: "It is just the heat that this wire gives off. What comes in as field goes out as heat and light.",
      proof: () => { const a = mm / 2000, E = V / (L / 100), B = (2e-7 * I) / a, S = (E * B) / (4e-7 * Math.PI); return S * 2 * Math.PI * a * (cm / 100); },
    };
    return r.chance(0.35) ? withChoices(made, r.pick([[0, 1], [1, 2], [1, 3], [0, 1, 2], [0, 2, 3]]).map((i) => made.wrong[i])) : made;
  }
  if (level === 2) {
    if (r.chance(0.55)) {
      const mm = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1]), skin = Math.PI * mm * L * 10, ans = P / (skin / 100);
      if (load(mm) > 25) return null;
      return {
        question: `${wire} is ${L} cm long and ${num(mm)} mm thick from side to side. The voltage along it is ${V} V, and the current is ${I} A. How strong is the flow of energy S at its surface, in watts for each square centimeter?`,
        right: { value: ans, why: `${num(P)} W come in through the skin, which is π × ${num(mm / 10)} cm × ${L} cm = ${mid(skin / 100)} cm². That makes ${num(ans)} W/cm².` },
        wrong: [
          { value: P / ((Math.PI * mm * mm) / 400), why: "You used the cut through the wire. The energy comes in through the skin, not through the ends.", mistake: "wrong-surface", work: [`${num(P)} / (π × ${num(mm / 20)}²) = ${num(P / ((Math.PI * mm * mm) / 400))} W/cm²`] },
          { value: ans / 2, why: `The way around is 2π times the radius, and the radius is half of ${num(mm)} mm.`, mistake: "wrong-surface", work: [`2π × ${num(mm / 10)} × ${L} = ${num(skin / 50)} cm²`] },
          { value: P / L, why: "That is what comes into one centimeter of the length. The skin of this piece is not just one square centimeter.", mistake: "stopped-early", work: [`${num(P)} / ${L} = ${num(P / L)} W`] },
        ],
        typed: { unit: "W/cm²", hint: "How much power comes in altogether? Peel off the skin of the wire and lay it flat. How large is it?" },
        solution: [`In all, voltage times current comes in: ${V} × ${I} = ${num(P)} W.`, `Peel off the skin and lay it flat. It is as wide as the way around, π × ${num(mm / 10)} = ${mid((Math.PI * mm) / 10)} cm, and ${L} cm long.`, `Its area is ${mid(skin / 100)} cm².`, `S = ${num(P)} / ${mid(skin / 100)} = ${num(ans)} W/cm².`],
        sense: "Sunlight brings 0.1 W to a square centimeter. The wire must give off all that comes in, and so it gets hot.",
        proof: () => { const a = mm / 2000, E = V / (L / 100), B = (2e-7 * I) / a; return (E * B) / (4e-7 * Math.PI) / 1e4; },
      };
    }
    const a = r.pick([2, 3, 4, 5, 6, 8, 10]), h = r.pick([0.5, 1, 2, 3, 4, 5]), U = r.pick([50, 100, 200, 300, 400, 500]), mA = r.pick([2, 3, 5, 10, 20, 50]), W = (U * mA) / 1000, edge = (2 * Math.PI * a * h) / 10, ans = (W * 1000) / edge;
    return {
      question: `Two round plates of radius ${a} cm stand ${num(h)} mm apart and are being charged with a steady ${mA} mA. At this moment there are ${U} V between them. How strong is the flow of energy at the open edge of the gap, in milliwatts for each square centimeter?`,
      right: { value: ans, why: `${U} V × ${mA} mA = ${num(W * 1000)} mW come in through the edge, a band of 2π × ${a} × ${num(h / 10)} = ${mid(edge)} cm². That is ${num(ans)} mW/cm².` },
      wrong: [
        { value: (W * 1000) / (Math.PI * a * a), why: "That is the area of a plate. Nothing comes through the plates. It all slides in from the sides, through the open edge.", mistake: "wrong-surface", work: [`${num(W * 1000)} / (π × ${a}²) = ${num((W * 1000) / (Math.PI * a * a))} mW/cm²`] },
        { value: W * 1000, why: "That is the power through the whole edge. Share it over the area of the band.", mistake: "stopped-early", work: [`${U} × ${mA} = ${num(W * 1000)} mW`] },
        { value: ans * 2, why: "The way around a circle is 2π times the radius. You used half of it.", mistake: "wrong-surface", work: [`π × ${a} × ${num(h / 10)} = ${num(edge / 2)} cm²`] },
      ],
      typed: { unit: "mW/cm²", hint: "How fast does the energy in the gap grow? And through which surface does it come in?" },
      solution: [`Each second ${mA} thousandths of a coulomb are brought over against ${U} V. So the energy in the gap grows by ${U} × ${mA} = ${num(W * 1000)} mW.`, "E runs from plate to plate, so S lies level with the plates. All of it comes in through the open edge.", `The edge is a band, 2π × ${a} cm long and ${num(h / 10)} cm high: ${mid(edge)} cm².`, `S = ${num(W * 1000)} / ${mid(edge)} = ${num(ans)} mW/cm².`],
      sense: "As the voltage grows, more and more comes in with the same current.",
      proof: () => { const A = Math.PI * (a / 100) ** 2, E = U / (h / 1000), grows = mA / 1000 / (EPS * A); return ((0.5 * EPS * (a / 100) * E * grows) / 1e4) * 1000; },
    };
  }
  if (r.chance(0.55)) {
    const a = r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5]), b = a * r.pick([3, 4, 5, 6, 8]), x = round(a * r.pick([1.25, 1.5, 2, 2.5, 3, 4]), 4), share = (100 * Math.log(x / a)) / Math.log(b / a), kw = r.chance(0.5);
    if (x > 0.85 * b) return null;
    return {
      question: `An antenna cable has an inner wire of radius ${num(a)} mm and around it a metal tube with an inner radius of ${num(b)} mm. ${kw ? "A sender feeds power into it" : "It carries a signal"}. Which share of all the power runs within ${num(x)} mm of the middle, in percent?`,
      right: { value: share, why: `Each ring takes I times its bit of voltage. So the share is the share of the voltage, ln(${num(x / a)}) / ln(${num(b / a)}) = ${num(share)}%.` },
      wrong: [
        { value: (100 * (x * x - a * a)) / (b * b - a * a), why: "You let the power be spread evenly over the area. But the flow is strongest right at the inner wire and falls with the square of the distance.", mistake: "wrong-power", work: [`(${num(x)}² − ${num(a)}²) / (${num(b)}² − ${num(a)}²) = ${num((100 * (x * x - a * a)) / (b * b - a * a))}%`] },
        { value: (100 * (x - a)) / (b - a), why: "You took the share of the way from wire to tube. The field is stronger near the wire, so more of the voltage is there.", mistake: "wrong-power", work: [`(${num(x)} − ${num(a)}) / (${num(b)} − ${num(a)}) = ${num((100 * (x - a)) / (b - a))}%`] },
        { value: 100 - share, why: `That is the share that runs farther out than ${num(x)} mm.`, mistake: "stopped-early", work: [`100 − ${mid(share)} = ${num(100 - share)}%`] },
      ],
      typed: { unit: "%", hint: "The power through each thin ring is I × E dr. So how much of the voltage lies between the wire and this distance? E falls like 1/r." },
      solution: ["In the gap E falls like 1/r, and so does B. The flow S falls like 1/r².", "A thin ring has the area 2π r dr. So the power through it is I × E dr: the current times the bit of voltage across the ring.", "The current is the same for all rings. So the share of the power is the share of the voltage.", `A field like 1/r adds up to a logarithm: ln(${num(x)}/${num(a)}) / ln(${num(b)}/${num(a)}) = ${mid(Math.log(x / a))} / ${mid(Math.log(b / a))} = ${num(share / 100)}, or ${num(share)}%.`],
      sense: "More than its share of the space: the power crowds around the inner wire, and none of it runs inside the copper.",
      proof: () => (100 * area((q) => (2 * Math.PI * q) / (q * q), a, x)) / area((q) => (2 * Math.PI * q) / (q * q), a, b),
    };
  }
  const part = r.pick([[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5]] as const), q = part[0] / part[1], mW = r.pick([10, 20, 40, 50, 60, 80, 100, 200, 500]), wireCase = r.chance(0.45), ans = mW * q * q, unit = wireCase ? "W" : "mW";
  return {
    question: wireCase ? `A thick heating rod with an even current in it takes in ${mW} W through its surface. Now think of a smaller round surface inside the rod, around the same axis, with ${part[0]}/${part[1]} of its radius. How much energy goes in through that surface in each second?` : `Two round plates are being charged, and at this moment ${mW} mW come in through the open edge of the gap. Now think of a smaller round surface inside the gap, around the same axis, with ${part[0]}/${part[1]} of the radius of the plates. How much energy comes in through that surface in each second?`,
    right: { value: ans, why: `Inside it is ${part[0]}/${part[1]} squared of the volume, and each cubic centimeter takes up the same. ${mW} × (${part[0]}/${part[1]})² = ${num(ans)} ${unit}.` },
    wrong: [
      { value: mW, why: `A part of the energy stays on the way in. It is taken up ${wireCase ? "as heat" : "by the growing field"} in the space farther out.`, mistake: "one-part-only" },
      { value: mW * q, why: "S itself does fall evenly toward the middle. But the surface gets smaller by the same factor, so the power falls with the square.", mistake: "wrong-power", work: [`${mW} × ${part[0]} / ${part[1]} = ${num(mW * q)} ${unit}`] },
      { value: mW * (1 - q * q), why: `That is what stays in the space outside the smaller surface.`, mistake: "stopped-early", work: [`${mW} − ${num(ans)} = ${num(mW * (1 - q * q))} ${unit}`] },
      { value: 0, why: "The energy does not stop at the surface. It goes on toward the middle, and on its way it gets less and less.", mistake: "one-part-only" },
    ],
    typed: { unit, hint: "What goes in through the smaller surface has to feed the space inside it. How large is that space, compared with the whole?" },
    solution: [`What comes in through a surface is what the space inside it takes up, ${wireCase ? "as heat" : "as field energy"}.`, wireCase ? "The current is even, so E · j is the same everywhere in the rod." : "E is even in the gap and grows evenly, so each cubic centimeter takes up the same.", `The space within ${part[0]}/${part[1]} of the radius is (${part[0]}/${part[1]})² = ${mid(q * q)} of the whole.`, `${mW} × ${mid(q * q)} = ${num(ans)} ${unit}.`],
    sense: "On the axis itself nothing arrives any more. S gets weaker toward the middle and is zero there.",
    // Another way: B inside goes with the distance from the axis, so S does too. Then S times the smaller surface.
    proof: () => { const flow = (x: number) => x, skin = (x: number) => 2 * Math.PI * x; return (mW * flow(q) * skin(q)) / (flow(1) * skin(1)); },
  };
}

function makePush(r: Random, level: Level): Made | null {
  if (level === 1) {
    const [what, powers, unit, k] = r.pick([["A laser that cuts steel sends", [1500, 2000, 3000, 4000, 6000, 9000], "µN", 1e6], ["A headlight sends", [12, 15, 30, 60], "nN", 1e9], ["A searchlight sends", [300, 600, 900, 1500], "nN", 1e9], ["A laser in a laboratory sends", [3, 6, 9, 15, 30], "nN", 1e9], ["A military laser sends", [30000, 60000, 90000, 150000], "µN", 1e6]] as const), P = r.pick(powers), back = r.chance(0.5), one = (P / C) * k, F = back ? 2 * one : one, wall = back ? r.pick(["a mirror that throws all of it straight back", "a silver plate that throws all of it straight back"]) : r.pick(["a black plate that swallows all of it", "a sooty wall that swallows all of it"]);
    const made: Made = {
      question: `${what} a steady beam of ${num(P)} W straight at ${wall}. How hard does the light push, in ${unit === "µN" ? "millionths" : "billionths"} of a newton?`,
      right: { value: F, why: `In each second the light brings the momentum P/c = ${num(one)} ${unit}${back ? ", and it goes back with just as much, so the push is twice that" : ", and it stays there"}.` },
      wrong: [
        back ? { value: one, why: "That would do if the light were swallowed. This light also has to be sent back, and that takes just as much again.", mistake: "forgot-the-way-back", work: [`${num(P)} / (3 × 10⁸) = ${num(P / C)} N`] } : { value: 2 * one, why: "The factor 2 belongs to a mirror. Here the light stays, and hands over its momentum once.", mistake: "forgot-the-way-back", work: [`2 × ${num(P)} / (3 × 10⁸) = ${num((2 * P) / C)} N`] },
        { value: 0, why: "Light has no mass at rest, but it has momentum. If it had none, sails in space would not work.", mistake: "only-the-things" },
        { value: F / 2 / (back ? 2 : 1), why: "There is no half here. The electric and the magnetic field each hold a half of the energy, and the momentum goes with both together, U/c.", mistake: "one-part-only", work: [`½ × ${num(P)} / (3 × 10⁸) = ${num(P / C / 2)} N`] },
      ],
      typed: { unit, hint: "Watts divided by the speed of light is the momentum that arrives in each second. What happens to it?" },
      solution: [`Light with the energy U has the momentum U/c. In each second ${num(P)} J arrive, so the momentum of one second is ${num(P)} / (3 × 10⁸) = ${num(P / C)} kg·m/s.`, back ? "It goes back with the same amount the other way. That is a change of twice as much." : "It is swallowed, so all of it is handed over once.", `Momentum in each second is force: ${num(F / k)} N, or ${num(F)} ${unit}.`],
      sense: P > 20000 ? "Even this beam pushes less than the weight of a small coin. Before you feel the push, the heat has long done its work." : "Far too little to feel. The heat of the light is noticed long before its push.",
      proof: () => { const u = P / 1e-4 / C, one_ = (u / C) * 1e-4 * C, before = one_, after = back ? -one_ : 0; return (before - after) * k; },
    };
    return r.chance(0.35) ? withChoices(made) : made;
  }
  if (level === 2) {
    const side = r.pick([5, 10, 14, 20, 30, 40, 50, 100]), [place, S] = r.pick([["near the Earth", 1360], ["near Venus", 2600], ["near Mars", 590]] as const), R = r.pick([0.5, 0.6, 0.8, 0.9, 1]), N = (S * side * side) / C, F = N * (1 + R) * 1000, mass = r.pick([5, 10, 20, 50]), speed = r.chance(0.4), aMM = F / mass;
    const share = R === 1 ? "throws all the light straight back" : `throws ${num(R * 100)}% of the light straight back and swallows the rest`;
    if (speed) return {
      question: `A space probe of ${mass} kg in all has spread a sail of ${side} m by ${side} m ${place}, where sunlight brings ${num(S)} W to each square meter. The sail faces the Sun and ${share}. How fast does the light speed it up, in thousandths of a m/s²?`,
      right: { value: aMM, why: `The push is ${num(1 + R)} × ${num(S)} × ${num(side * side)} / (3 × 10⁸) = ${mid(F / 1000)} N. Divided by ${mass} kg that is ${num(aMM / 1000)} m/s².` },
      wrong: [
        { value: (N * 1000) / mass, why: "You counted the arriving light only. What is thrown back pushes a second time.", mistake: "forgot-the-way-back", work: [`${mid(N)} / ${mass} = ${num(N / mass)} m/s²`] },
        { value: F, why: "That is the push in thousandths of a newton. Divide it by the mass.", mistake: "stopped-early", work: [`${num(F / 1000)} N`] },
        ...(R < 1 ? [{ value: (2 * N * 1000) / mass, why: "Only a part of the light is thrown back and counts twice. The rest counts once.", mistake: "one-part-only", work: [`2 × ${mid(N)} / ${mass} = ${num((2 * N) / mass)} m/s²`] }] : [{ value: F * mass, why: "You multiplied by the mass. A heavier probe must speed up less.", mistake: "upside-down", work: [`${mid(F / 1000)} × ${mass} = ${num((F * mass) / 1000)}`] }]),
      ],
      typed: { unit: "mm/s²", hint: "First the power on the sail, then the push. The push divided by the mass gives the rest." },
      solution: [`The sail catches ${num(S)} × ${num(side * side)} = ${num(S * side * side)} W.`, `Arriving light pushes with ${num(S * side * side)} / (3 × 10⁸) = ${mid(N)} N.`, `${R === 1 ? "All of it is thrown back and pushes again" : `${num(R * 100)}% of it is thrown back and pushes again`}: ${num(1 + R)} × ${mid(N)} = ${mid(F / 1000)} N.`, `a = ${mid(F / 1000)} / ${mass} = ${num(aMM / 1000)} m/s², or ${num(aMM)} thousandths.`],
      sense: `In one day that adds up to ${num((aMM / 1000) * 86400, 2)} m/s. The push never stops, and it needs no fuel.`,
      proof: () => { let p = 0; for (let i = 0; i < 1000; i++) { const U = (S * side * side) / 1000; p += U / C; p += (R * U) / C; } return (p / mass) * 1000; },
    };
    return {
      question: `A sail of ${side} m by ${side} m faces the Sun ${place}, where sunlight brings ${num(S)} W to each square meter. It ${share}. How hard does the light push on it, in thousandths of a newton?`,
      right: { value: F, why: `The arriving light pushes with ${num(S)} × ${num(side * side)} / (3 × 10⁸) = ${num(N)} N, and what is thrown back adds ${R === 1 ? "just as much" : `${num(R)} times as much`}. Together ${num(F / 1000)} N.` },
      wrong: [
        { value: N * 1000, why: "You counted the arriving light only. What is thrown back pushes a second time.", mistake: "forgot-the-way-back", work: [`${num(S * side * side)} / (3 × 10⁸) = ${num(N)} N`] },
        ...(R < 1 ? [{ value: 2 * N * 1000, why: "Only a part of the light is thrown back and counts twice. The rest counts once.", mistake: "one-part-only", work: [`2 × ${mid(N)} = ${num(2 * N)} N`] }] : []),
        { value: (F / side), why: `A square of ${side} m by ${side} m has ${num(side * side)} square meters, not ${side}.`, mistake: "wrong-surface", work: [`${num(S)} × ${side} / (3 × 10⁸) × ${num(1 + R)} = ${num(F / side / 1000)} N`] },
        { value: N * R * 1000, why: "The swallowed light pushes too, and the thrown back light also pushed when it arrived.", mistake: "one-part-only", work: [`${num(R)} × ${mid(N)} = ${num(R * N)} N`] },
      ],
      typed: { unit: "mN", hint: "All the light pushes once when it arrives. What is thrown back pushes once more." },
      solution: [`The sail catches ${num(S)} × ${num(side * side)} = ${num(S * side * side)} W.`, `Divided by c, the arriving light brings ${mid(N)} kg·m/s in each second. That is a push of ${mid(N)} N.`, `${R === 1 ? "All of it goes back" : `${num(R * 100)}% of it goes back`} and pushes once more with ${mid(R * N)} N.`, `Together ${num(F / 1000)} N, or ${num(F)} mN.`],
      sense: `On Earth a thing of ${num((F / 1000 / g) * 1000)} g presses down as hard. In space nothing works against the push, so it adds up.`,
      proof: () => { const photon = 4e-19, count = (S * side * side) / photon; return count * (photon / C) * (1 - R) * 1000 + count * R * ((2 * photon) / C) * 1000; },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const mg = r.pick([0.1, 0.2, 0.5, 1, 2, 5, 10, 20]), black = r.chance(0.4), P = (mg * 1e-6 * g * C) / (black ? 1 : 2), thing = black ? "black flake of soot" : "mirror foil that throws all light straight back", kW = P / 1000;
    return {
      question: `A laser shines straight up and carries a tiny ${thing}, ${num(mg)} mg heavy, so that it floats. How strong must the beam be, in kilowatts, if all of it hits the ${black ? "flake" : "foil"}?`,
      right: { value: kW, why: `The weight is ${num(mg * 1e-6 * g)} N. The push is ${black ? "P/c" : "2 P/c"}, so P = ${black ? "" : "½ × "}${num(mg * 1e-6 * g)} × 3 × 10⁸ = ${num(P)} W.` },
      wrong: [
        { value: black ? kW / 2 : kW * 2, why: black ? "Soot swallows the light, so the push is P/c and not twice that." : "The light is thrown back, so it pushes twice. Half the power is enough.", mistake: "forgot-the-way-back", work: [`${black ? "½ × " : ""}${num(mg * 1e-6 * g)} × 3 × 10⁸ = ${num(black ? P / 2 : P * 2)} W`] },
        { value: kW / g, why: "You used the mass where the weight belongs. Each kilogram weighs 9.8 N.", mistake: "one-part-only", work: [`${num(mg * 1e-6)} × 3 × 10⁸${black ? "" : " / 2"} = ${num(P / g)} W`] },
        { value: P / C, why: `You divided ${num(P)} W by c, or stopped at a force. The power has to be the force times c, which is a large number.`, mistake: "upside-down", work: [`${num(P)} / (3 × 10⁸) = ${num(P / C)}`] },
      ],
      typed: { unit: "kW", hint: "The push of the light must be as large as the weight. Which push does this kind of flake get from P watts?" },
      solution: [`It floats when the push of the light is as large as the weight: ${num(mg)} × 10⁻⁶ × 9.8 = ${num(mg * 1e-6 * g)} N.`, black ? "Swallowed light pushes with P/c." : "Light that is thrown straight back pushes with 2 P/c.", `So P = ${num(mg * 1e-6 * g)} × 3 × 10⁸${black ? "" : " / 2"} = ${num(P)} W, or ${num(kW)} kW.`],
      sense: black ? "In truth the soot would burn at once. The push is weak, and the heat is not." : "Tiny glass beads really are held in the air by laser light, though they weigh less than a millionth of a gram.",
      proof: () => solve((p) => { let q = 0; for (let i = 0; i < 50; i++) q += (black ? 1 : 2) * ((p * 1000 * 0.02) / C); return q - mg * 1e-6 * g; }, 0, 1e6),
    };
  }
  if (kind === 1) {
    const [co, si, c] = r.pick([[4, 3, 5], [3, 4, 5], [12, 5, 13], [5, 12, 13], [15, 8, 17], [24, 7, 25]] as const), side = r.pick([10, 20, 30, 50]), S = 1360, straight = (2 * S * side * side * 1000) / C, F = straight * (co / c) ** 2, tilt = (Math.acos(co / c) * 180) / Math.PI;
    return {
      question: `A mirror sail of ${side} m by ${side} m near the Earth gets sunlight of 1,360 W/m². The crew turns it by ${num(tilt)}°, so that the light comes in at a slant (the cosine is ${co}/${c}) and is thrown off to the side. How hard does the light push on the sail, in thousandths of a newton? The push is at a right angle to the sail.`,
      right: { value: F, why: `Turned by this angle it catches ${co}/${c} of the light, and only ${co}/${c} of the momentum is turned around. So ${mid(straight)} × (${co}/${c})² = ${num(F)} mN.` },
      wrong: [
        { value: straight, why: "That is the push on a sail that faces the Sun. Turned away it catches less light, and the light is not thrown straight back.", mistake: "one-part-only", work: [`2 × 1,360 × ${num(side * side)} / (3 × 10⁸) = ${num(straight / 1000)} N`] },
        { value: (straight * co) / c, why: "The cosine goes in twice. Less light is caught, and of its momentum only the part across the sail is turned around.", mistake: "wrong-power", work: [`${mid(straight)} × ${co} / ${c} = ${num((straight * co) / c)} mN`] },
        { value: straight * (si / c) ** 2, why: "You used the sine. A sail that is hardly turned must have nearly the full push, so it has to be the cosine.", mistake: "lost-sign", work: [`${mid(straight)} × (${si}/${c})² = ${num(straight * (si / c) ** 2)} mN`] },
        { value: F / 2, why: "The light is not swallowed. It is thrown off again, and that gives the second half of the push.", mistake: "forgot-the-way-back", work: [`½ × ${mid(F)} = ${num(F / 2)} mN`] },
      ],
      typed: { unit: "mN", hint: "How much light does the turned sail catch? And which part of its momentum changes?" },
      solution: [`Facing the Sun the push would be 2 × 1,360 × ${num(side * side)} / (3 × 10⁸) = ${mid(straight / 1000)} N, or ${mid(straight)} mN.`, `Seen from the Sun the turned sail is narrower, by the factor ${co}/${c}. So it catches that much less light.`, `Light that bounces off a slanted mirror keeps its momentum along the mirror. Only the part across it turns around, and that is ${co}/${c} of the whole.`, `Both factors together: ${mid(straight)} × ${mid((co / c) ** 2)} = ${num(F)} mN.`],
      sense: "This is how such a ship steers. The push does not point away from the Sun any more, so it can speed the ship up along its path or slow it down.",
      proof: () => { const n: Arrow = [co / c, si / c, 0], come: Arrow = [1, 0, 0], along = dot(come, n), off: Arrow = [come[0] - 2 * along * n[0], come[1] - 2 * along * n[1], 0], each = ((S * side * side * along) / C) * 1000; return Math.hypot(come[0] - off[0], come[1] - off[1]) * each; },
    };
  }
  const M = r.pick([100, 200, 500, 1000, 2000]), L = r.pick([2, 3, 5, 6, 10, 12, 15]), MJ = r.pick([0.5, 1, 2, 3, 4, 5, 8]), far = (MJ * 1e6 * L) / (C * C * M), v = (MJ * 1e6) / (C * M), F15 = far * 1e15, mass = r.chance(0.4);
  if (mass) return {
    question: `Out in space a closed box floats at rest. It has ${num(M)} kg and is ${L} m long. A lamp at its back end sends a flash of ${num(MJ)} million joules to the front end, where it is swallowed. How much mass must the flash have brought to the front, so that the center of mass of the whole stays where it is? Give trillionths of a kilogram (10⁻¹² kg).`,
    right: { value: ((MJ * 1e6) / (C * C)) * 1e12, why: `m L = M × (the way back), and that gives m = U/c² = ${num(MJ * 1e6)} / (9 × 10¹⁶) = ${num((MJ * 1e6) / (C * C))} kg. M and L drop out.` },
    wrong: [
      { value: ((MJ * 1e6) / C) * 1e12, why: "That is U/c, the momentum of the flash. Its mass is that divided by c once more.", mistake: "stopped-early", work: [`${num(MJ * 1e6)} / (3 × 10⁸) = ${num((MJ * 1e6) / C)}`] },
      { value: 0, why: "Then the box would have moved its own center of mass, all by itself. No closed box can do that.", mistake: "only-the-things" },
      { value: ((2 * MJ * 1e6) / (C * C)) * 1e12, why: "The factor 2 belongs to a mirror. Here the flash is swallowed at the front.", mistake: "forgot-the-way-back", work: [`2 × ${num(MJ * 1e6)} / (9 × 10¹⁶) = ${num((2 * MJ * 1e6) / (C * C))} kg`] },
    ],
    typed: { unit: "× 10⁻¹² kg", hint: "The box goes back a little while the flash is on its way. What has to go forward by the length L to balance that?" },
    solution: [`The flash has the momentum U/c, so the box moves back with M v = U/c until the flash arrives.`, "That takes the time L/c, so the box moves back by U L/(c² M).", "For the center of mass to stay, a mass m must have gone forward by L with m L = M × U L/(c² M).", `M and L cancel: m = U/c² = ${num(MJ * 1e6)} / (9 × 10¹⁶) = ${num((MJ * 1e6) / (C * C))} kg.`],
    sense: "Neither the length nor the mass of the box matters. Energy has mass, whatever its form.",
    proof: () => { const back = v * (L / C); return ((M * back) / L) * 1e12; },
  };
  return {
    question: `Out in space a closed box floats at rest. It has ${num(M)} kg and is ${L} m long. A lamp at its back end sends a flash of ${num(MJ)} million joules to the front end, where it is swallowed. How far has the box moved when all is over, in units of 10⁻¹⁵ m, the size of an atomic nucleus?`,
    right: { value: F15, why: `While the flash flies, for L/c, the box moves back at U/(c M). That makes U L/(c² M) = ${num(far)} m.` },
    wrong: [
      { value: 2 * F15, why: "The factor 2 belongs to a mirror. Here the flash is swallowed, and the box stops at once.", mistake: "forgot-the-way-back", work: [`2 × ${mid(far)} = ${num(2 * far)} m`] },
      { value: 0, why: "The flash carries momentum, so the box must move the other way as long as the flash is flying. When it stops, it is no longer where it was.", mistake: "only-the-things" },
      { value: F15 / L, why: `You left out the length. The longer the flash flies, the farther the box goes.`, mistake: "one-part-only", work: [`${num(MJ * 1e6)} / (9 × 10¹⁶ × ${num(M)}) = ${num(far / L)}`] },
    ],
    typed: { unit: "× 10⁻¹⁵ m", hint: "How fast does the box go while the flash flies? And how long does the flash fly?" },
    solution: [`The flash has the momentum U/c = ${num(MJ * 1e6)} / (3 × 10⁸) = ${mid((MJ * 1e6) / C)} kg·m/s.`, `The box gets the same amount backward: v = ${mid((MJ * 1e6) / C)} / ${num(M)} = ${mid(v)} m/s.`, `The flash needs ${L} / (3 × 10⁸) = ${mid(L / C)} s for its way. After that the box stands still again.`, `The box has moved ${mid(v)} × ${mid(L / C)} = ${num(far)} m.`],
    sense: "No instrument could see it. But the argument does not care how small it is: the light must have carried mass forward.",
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
    const told = { L: `The ring carries ${num(Q)} µC, and a flux of ${F} mT·m² goes through it. Then the current in the coil dies. How much angular momentum does the ring get?`, Q: `A flux of ${F} mT·m² goes through the ring. The current in the coil dies, and the ring gets an angular momentum of ${mid(L)} × 10⁻⁹ kg·m²/s. How large is its charge?`, F: `The ring carries ${num(Q)} µC. The current in the coil dies, and the ring gets an angular momentum of ${mid(L)} × 10⁻⁹ kg·m²/s. How large was the flux through it?` }[ask];
    return {
      question: `${who} hangs up a light plastic ring of radius ${rad} cm so that it can turn freely, with a coil in the middle. ${told}`,
      right: { value: right, why: ask === "L" ? `It gets Q Φ/(2π) = ${num(Q)} × 10⁻⁶ × ${F} × 10⁻³ / 6.283 = ${num(L)} × 10⁻⁹.` : `L = Q Φ/(2π), so ${ask === "Q" ? "Q = 2π L/Φ" : "Φ = 2π L/Q"} = 6.283 × ${mid(L)} / ${ask === "Q" ? F : num(Q)} = ${num(right)}.` },
      wrong: ask === "L" ? [
        { value: Q * F, why: "The 2π is missing. It comes in because the electric field is spread along the whole way around, 2π r.", mistake: "one-part-only", work: [`${num(Q)} × ${F} = ${num(Q * F)}`] },
        { value: (L * rad) / 100, why: "You multiplied by the radius. It drops out: a larger ring has a weaker field at its rim, but a longer lever arm.", mistake: "wrong-surface", work: [`${mid(L)} × ${num(rad / 100)} = ${num((L * rad) / 100)}`] },
        { value: L / (rad / 100), why: "That is the momentum along the rim, the push added up over the time. Times the lever arm it is the angular momentum, and then the radius drops out.", mistake: "stopped-early", work: [`${mid(L)} / ${num(rad / 100)} = ${num(L / (rad / 100))}`] },
        { value: 0, why: "Before nothing turned that one could see. But the crossed fields held this turning, and the ring gets it.", mistake: "still-means-nothing" },
      ] : [
        { value: right / (2 * Math.PI), why: "The 2π is missing. In L = Q Φ/(2π) it stands below the line, so here it goes on top.", mistake: "one-part-only", work: [`${mid(L)} / ${ask === "Q" ? F : num(Q)} = ${num(right / (2 * Math.PI))}`] },
        { value: right / (4 * Math.PI ** 2), why: "The 2π is on the wrong side of the line.", mistake: "upside-down", work: [`${mid(L)} / (6.283 × ${ask === "Q" ? F : num(Q)}) = ${num(right / (4 * Math.PI ** 2))}`] },
        { value: (right * rad) / 100, why: "You used the radius of the ring. It drops out of the result.", mistake: "wrong-surface", work: [`${num(right)} × ${num(rad / 100)} = ${num((right * rad) / 100)}`] },
      ],
      typed: { unit, hint: "The ring gets Q Φ/(2π), whatever its size and however fast the current dies." },
      solution: ["While the flux falls there is an electric field around the coil. Along the ring E × 2π r is the rate at which the flux falls.", "The torque is Q E r, and that is Q/(2π) times this rate. The radius is gone.", `Added up until no flux is left: L = Q Φ/(2π).${ask === "L" ? "" : ` Solve it: ${ask === "Q" ? "Q = 2π L/Φ" : "Φ = 2π L/Q"}.`}`, ask === "L" ? `${num(Q)} × 10⁻⁶ × ${F} × 10⁻³ / 6.283 = ${num(L)} × 10⁻⁹ kg·m²/s.` : `6.283 × ${mid(L)} × 10⁻⁹ / (${ask === "Q" ? `${F} × 10⁻³` : `${num(Q)} × 10⁻⁶`}) = ${num(ask === "Q" ? Q * 1e-6 : F * 1e-3)}, so ${num(right)} ${unit}.`],
      sense: "A tiny amount. A light ring would need days for one turn.",
      proof: () => { const R = rad / 100, gain = (q: number, f: number) => { let l = 0, flux = f; for (let i = 0; i < 2000; i++) { const next = f * Math.exp(-i / 100), E = (flux - next) / (2 * Math.PI * R); l += q * E * R; flux = next; } return l; }; return ask === "L" ? gain(Q, F) : ask === "Q" ? solve((q) => gain(q, F) - L, 0.001, 1000) : solve((f) => gain(Q, f) - L, 0.001, 1000); },
    };
  }
  const coil = r.pick([2, 3, 4, 5, 6]), ring = coil + r.pick([2, 3, 4, 5, 8, 10]), B = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.8, 1]), flux = B * Math.PI * (coil / 100) ** 2, L = (Q * 1e-6 * flux) / (2 * Math.PI), nano = L * 1e9;
  if (level === 2) {
    if (nano < 0.02) return null;
    if (r.chance(0.5)) return {
      question: `A long coil of radius ${coil} cm has an even field of ${num(B)} T inside and hardly any outside. Around it hangs a plastic ring of radius ${ring} cm with a charge of ${num(Q)} µC on its rim. The current is switched off. How much angular momentum does the ring get, in 10⁻⁹ kg·m²/s?`,
      right: { value: nano, why: `The flux is B times the area of the coil: ${num(B)} × π × ${num(coil / 100)}² = ${mid(flux)} T·m². Then Q Φ/(2π) = ${num(nano)} × 10⁻⁹.` },
      wrong: [
        { value: nano * (ring / coil) ** 2, why: "You used the area of the ring. But the field fills only the coil, and between coil and ring there is none.", mistake: "wrong-surface", work: [`${num(B)} × π × ${num(ring / 100)}² = ${num(B * Math.PI * (ring / 100) ** 2)} T·m²`] },
        { value: nano * 2 * Math.PI, why: "The 2π below the line is missing.", mistake: "one-part-only", work: [`${num(Q)} × 10⁻⁶ × ${mid(flux)} = ${num(L * 2 * Math.PI)}`] },
        { value: 0, why: "It is true that there is hardly any magnetic field where the charge sits. But while the flux falls, there is an electric field all around the coil, and that pushes.", mistake: "only-the-things" },
      ],
      typed: { unit: "× 10⁻⁹ kg·m²/s", hint: "Which area does the flux go through, that of the coil or that of the ring?" },
      solution: ["The flux through the ring is the field added up over the ring. Only the part inside the coil has a field.", `Φ = B × π a² = ${num(B)} × π × (${num(coil / 100)})² = ${mid(flux)} T·m².`, `The ring gets Q Φ/(2π) = ${num(Q)} × 10⁻⁶ × ${mid(flux)} / 6.283 = ${num(L)} kg·m²/s.`, `That is ${num(nano)} × 10⁻⁹.`],
      sense: `The ${ring} cm of the ring do not matter, as long as it goes around the whole coil.`,
      proof: () => { const R = ring / 100, a = coil / 100, steps = 500; let l = 0; for (let i = 0; i < steps; i++) { const falls = area((x) => 2 * Math.PI * x * (x < a ? B / steps : 0), 0, a, 50); l += (Q * 1e-6 * falls * R) / (2 * Math.PI * R); } return l * 1e9; },
    };
    const F = r.pick([5, 10, 20, 30]), grams = r.pick([5, 8, 10, 20, 30]), rad = r.pick([8, 10, 12, 15, 20]), L2 = (Q * 1e-6 * F * 1e-3) / (2 * Math.PI), inertia = (grams / 1000) * (rad / 100) ** 2, T = (2 * Math.PI * inertia) / L2 / 3600;
    if (tooMuch(F, rad) || T < 5 || T > 400) return null;
    return {
      question: `A plastic ring of ${grams} g and radius ${rad} cm, with all its mass and a charge of ${num(Q)} µC in the rim, hangs so that it can turn freely. A coil sends a flux of ${F} mT·m² through it. The current dies. How many hours does the ring then need for one turn?`,
      right: { value: T, why: `It gets L = Q Φ/(2π) = ${mid(L2)} kg·m²/s, and L = m r² ω. So ω = ${mid(L2 / inertia)} radians a second, and a whole turn takes ${num(T)} hours.` },
      wrong: [
        { value: T / (2 * Math.PI), why: "That is the time for one radian. A whole turn has 2π of them.", mistake: "stopped-early", work: [`1 / ${below(L2 / inertia)} = ${num(inertia / L2)} s`] },
        { value: T / (rad / 100), why: "In m r² the radius is squared: once for the way around, and once for the lever arm.", mistake: "wrong-power", work: [`m r = ${num((grams / 1000) * (rad / 100))}`] },
        { value: T / 2, why: "You counted only a half of m r². ½ m r² is for a full disc, where much of the mass sits farther in. Here all of it is in the rim.", mistake: "one-part-only", work: [`½ m r² = ${num(inertia / 2)} kg·m²`] },
      ],
      typed: { unit: "h", hint: "First L = Q Φ/(2π). Then L = m r² ω, and one turn is 2π radians." },
      solution: [`It gets L = Q Φ/(2π) = ${num(Q)} × 10⁻⁶ × ${F} × 10⁻³ / 6.283 = ${mid(L2)} kg·m²/s.`, `All its mass is at the distance r, so L = m r² ω with m r² = ${num(grams / 1000)} × ${num(rad / 100)}² = ${mid(inertia)} kg·m².`, `ω = ${mid(L2)} / ${below(inertia)} = ${mid(L2 / inertia)} radians a second.`, `One turn is 2π = 6.283 radians: 6.283 / ${below(L2 / inertia)} = ${num(T * 3600)} s, or ${num(T)} hours.`],
      sense: "So slow that nobody found this effect by accident. But it has been measured.",
      proof: () => { const speed = L2 / ((grams / 1000) * (rad / 100)); return (2 * Math.PI * (rad / 100)) / speed / 3600; },
    };
  }
  const kind = r.int(0, 2), F = r.pick([4, 5, 6, 8, 10, 12, 20]), one = (Q * F) / (2 * Math.PI);
  if (kind === 0) {
    const [end, factor, say] = r.pick([["The current is not switched off but turned around, until it is as strong as before the other way", 2, "from Φ to −Φ"], ["The current goes down to a quarter of what it was and stays there", 0.75, "from Φ to ¼ Φ"], ["The current goes down to a half and stays there", 0.5, "from Φ to ½ Φ"], ["The current is turned around and ends at half its strength the other way", 1.5, "from Φ to −½ Φ"], ["The current goes up to three times its strength", 2, "from Φ to 3 Φ"], ["The current goes down to a fifth of what it was and stays there", 0.8, "from Φ to 0.2 Φ"]] as const), ans = one * factor;
    return {
      question: `A ring with ${num(Q)} µC on it hangs at rest around a coil, and at the start a flux of ${F} mT·m² goes through it. ${end}. How much angular momentum does the ring have then, in 10⁻⁹ kg·m²/s?`,
      right: { value: ans, why: `The flux changes ${say}, which is ${num(factor)} Φ. So the ring gets ${num(factor)} × Q Φ/(2π) = ${num(ans)}.` },
      wrong: [
        { value: one, why: "That would be so if the flux went to zero. What counts is how much it changes.", mistake: "one-part-only", work: [`${num(Q)} × ${F} / 6.283 = ${num(one)}`] },
        { value: factor === 2 ? 0 : one * Math.abs(1 - factor), why: factor === 2 ? "What the ring gets on the way does not cancel. The electric field pushes it the same way all the time, as long as the flux changes in one direction." : "You used the flux that is there at the end. The ring gets its turning from the change.", mistake: factor === 2 ? "lost-sign" : "one-part-only" },
        { value: ans * 2 * Math.PI, why: "The 2π below the line is missing.", mistake: "one-part-only", work: [`${num(Q)} × ${num(F * factor)} = ${num(Q * F * factor)}`] },
      ],
      typed: { unit: "× 10⁻⁹ kg·m²/s", hint: "By how much does the flux change in all? Only the change counts." },
      solution: ["The torque on the ring is Q/(2π) times the rate at which the flux changes.", "Added up, that is Q/(2π) times the whole change of the flux.", `The flux goes ${say}. That is a change of ${num(factor)} × ${F} = ${num(F * factor)} mT·m².`, `${num(Q)} × 10⁻⁶ × ${num(F * factor)} × 10⁻³ / 6.283 = ${num(ans)} × 10⁻⁹.`],
      sense: "The field held some turning at the start and holds another amount at the end. The ring has the difference.",
      proof: () => { const last = say.includes("3 Φ") ? 3 : say.includes("−½") ? -0.5 : say.includes("−Φ") ? -1 : say.includes("¼") ? 0.25 : say.includes("½") ? 0.5 : 0.2; let l = 0; for (let i = 0; i < 1000; i++) { const f = (t: number) => F * (1 + (last - 1) * Math.sin((t * Math.PI) / 2)); l += (Q * (f((i + 1) / 1000) - f(i / 1000))) / (2 * Math.PI); } return Math.abs(l); },
    };
  }
  if (kind === 1) {
    const ms = r.pick([10, 20, 50, 100, 200, 500]), rad = r.pick([5, 8, 10, 15, 20]), push = ((Q * 1e-6 * F * 1e-3) / (2 * Math.PI * (rad / 100)) / (ms / 1000)) * 1e6;
    if (tooMuch(F, rad)) return null;
    return {
      question: `A ring of radius ${rad} cm with ${num(Q)} µC on its rim hangs around a coil that sends a flux of ${F} mT·m² through it. The current is brought down evenly to zero in ${ms} thousandths of a second. How large is the push along the rim during this time, in millionths of a newton?`,
      right: { value: push, why: `E × 2π r = Φ / t, so E = ${num((F * 1e-3) / (ms / 1000) / (2 * Math.PI * (rad / 100)))} V/m, and Q E = ${num(push)} × 10⁻⁶ N.` },
      wrong: [
        { value: push * 2 * Math.PI * (rad / 100), why: `You took Φ / t for the field. It is the voltage around the whole ring, so divide it by the way around.`, mistake: "one-part-only", work: [`${num(Q)} × ${num((F * 1e-3) / (ms / 1000))} = ${num(push * 2 * Math.PI * (rad / 100))}`] },
        { value: (push * rad) / 100, why: "That is the torque, the push times the lever arm. Asked was the push.", mistake: "stopped-early", work: [`${mid(push)} × ${num(rad / 100)} = ${num((push * rad) / 100)}`] },
        { value: push * 2, why: "The way around is 2π times the radius, not π times.", mistake: "wrong-surface", work: [`π × ${num(rad / 100)} = ${num((Math.PI * rad) / 100)} m`] },
      ],
      typed: { unit: "µN", hint: "Faraday's law: E times the way around the ring is the rate at which the flux falls." },
      solution: [`The flux falls by ${F} × 10⁻³ in ${num(ms / 1000)} s. That is ${num((F * 1e-3) / (ms / 1000))} V around the ring.`, `The way around is 2π × ${num(rad / 100)} = ${mid((2 * Math.PI * rad) / 100)} m, so E = ${mid((F * 1e-3) / (ms / 1000) / (2 * Math.PI * (rad / 100)))} V/m along the rim.`, `All the charge is pushed along: Q E = ${num(Q)} × 10⁻⁶ × ${mid((F * 1e-3) / (ms / 1000) / (2 * Math.PI * (rad / 100)))} = ${num(push * 1e-6)} N.`, `That is ${num(push)} millionths of a newton.`],
      sense: `Times the lever arm and the time it gives ${num(one)} × 10⁻⁹ kg·m²/s, and that is Q Φ/(2π), as in the lesson.`,
      proof: () => (((one * 1e-9) / (rad / 100) / (ms / 1000)) * 1e6),
    };
  }
  const [p, q] = r.pick([[1, 2], [1, 3], [1, 4], [2, 3], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5]] as const), x = p / q, share = 100 * x * x;
  return {
    question: `A long charged tube stands around a long coil, with a wire of the opposite charge along the axis. The fields in the coil hold ${num(one)} × 10⁻⁹ kg·m²/s of angular momentum. How much of it lies within ${p}/${q} of the coil's radius, in percent?`,
    right: { value: share, why: `Each cubic centimeter in the coil holds the same amount, for r drops out. So it is the share of the volume, (${p}/${q})² = ${num(share)}%.` },
    wrong: [
      { value: 100 * x, why: "The amount in each cubic centimeter is even. But the volume goes with the square of the radius.", mistake: "wrong-power", work: [`${p} / ${q} = ${num(100 * x)}%`] },
      { value: 100 * x ** 3, why: "You let the lever arm make the outer parts count more. But E is weaker out there by the same factor, so it drops out.", mistake: "one-part-only", work: [`(${p}/${q})³ = ${num(100 * x ** 3)}%`] },
      { value: 100 - share, why: "That is what lies farther out.", mistake: "stopped-early", work: [`100 − ${num(share)} = ${num(100 - share)}%`] },
    ],
    typed: { unit: "%", hint: "In each cubic centimeter: momentum ε₀ E B times the lever arm r. How does E go with r?" },
    solution: ["In each cubic meter the fields hold the momentum ε₀ E B, and it points around the axis.", "Its lever arm is r, so the angular momentum in each cubic meter is r × ε₀ E B.", "Around the wire in the middle E falls like 1/r. So r × E is the same everywhere, and the amount in each cubic meter is even.", `Then only the volume counts: (${p}/${q})² = ${num(x * x)}, or ${num(share)}%.`],
    sense: "Near the axis the momentum is strong and its lever arm short. Farther out it is the other way around.",
    proof: () => (100 * area((s) => s * (1 / s) * 2 * Math.PI * s, 0, x)) / area((s) => s * (1 / s) * 2 * Math.PI * s, 0, 1),
  };
}

const makePartner = fromCases({
  1: [
    (r) => {
      const thing = r.pick(["A cup of tea", "A gold coin", "A stone", "An apple"]), [here, there] = r.pick([["your table", "on a table across town"], ["a room in Paris", "in a room in Rome"], ["the Earth", "on the Moon"]] as const);
      return {
        question: `${thing} vanishes from ${here}, and at the same moment an equal one appears ${there}. Could a law of nature allow this and still say that nothing is ever lost?`,
        right: ["No, since for some travelers one of them comes first", "Someone who flies from one place toward the other finds that the two do not happen together. For that person there is a while with one too many or one too few. A law has to hold for everyone."],
        wrong: [["Yes, because the total is the same at every moment", "It does not change for you. \"At the same moment\" is not the same for everyone, and so for others it does change.", "may-jump"], ["Yes, if the two are exactly alike", "Being alike does not help. For someone who flies past there are two of them for a while, or none.", "may-jump"]],
        solution: ["The total stays the same only if both things happen at one moment.", "Which moments are the same depends on who looks. Someone who flies from one place toward the other finds a gap in time.", "In this gap the total is wrong for that person. So the law would not hold for everyone, and it cannot be a law of nature."],
        sense: "What does hold for everyone: the thing goes there through all the places in between.",
        because: "Leaving a room through its door happens at one place and one moment, and nobody can pull these two halves apart. A jump has no such door.",
      };
    },
    (r) => {
      const [from, to, time] = r.pick([["A laser on the Earth", "a mirror on the Moon", "a bit more than a second"], ["A sender on the Earth", "a probe near Mars", "some minutes"], ["The Sun", "a sail near the Earth", "eight minutes"]] as const), what = r.pick(["energy", "momentum"]);
      return {
        question: `${from} sends out a flash, and after ${time} the flash gives a push to ${to}. Where is its ${what} while the flash is on its way?`,
        right: ["In the field, in the space in between", `The field holds ${what === "energy" ? "energy, ½ ε₀ E² + ½ ε₀ c² B²" : "momentum, ε₀ E × B"} in each cubic meter, and carries it along.`],
        wrong: [["Still in the source, until the flash arrives", "The source has given it away at the moment of sending. If it broke down now, the flash would still arrive.", "only-the-things"], ["Nowhere, it turns up again at the end", "Then for all this time the total would be wrong. What is conserved has to be somewhere at every moment.", "may-jump"]],
        solution: [`The source has given off the ${what}, and the target does not have it yet.`, "In between there is only the field.", `So the field has it, and it moves along at the speed of light.`],
        sense: "You can catch it anywhere on its way. Hold a black sheet into the beam, and the sheet gets warm and is pushed.",
        because: "Put an obstacle in the way when the flash is half over. The obstacle gets it, and the target gets nothing. So it was there.",
      };
    },
    (r) => {
      const [charge, magnet] = r.pick([["A charged ball lies above the upper pole of a bar magnet", "the magnet"], ["A charged balloon hangs over a strong magnet", "the magnet"], ["A charged bead sits on the axis of a coil with a steady current from a good source", "the coil"]] as const);
      return {
        question: `${charge}. Nothing moves and nothing changes. What does the energy of the field do?`,
        right: ["It goes around the axis in closed circles", "E and B are both there and crossed in most places, so S is not zero. It points around the axis, and nothing is used up."],
        wrong: [["Nothing, because nothing moves there", "Whether anything moves does not matter. S needs only E and B, and that they are crossed.", "still-means-nothing"], [`It flows out of ${magnet}, which slowly gets weaker`, "In closed circles as much comes into every place as goes out. Nothing is taken from anywhere.", "circles-must-end"]],
        solution: ["The charge makes an E, and the magnet makes a B. In most places they do not lie along one line.", "Both lie in a flat sheet through the axis. So E × B sticks out of the sheet, around the axis.", "S runs in closed circles. Its divergence is zero, so the energy at each place stays the same."],
        sense: "It is hard to believe, but the momentum in these circles is needed when the magnet is switched off.",
        because: "In the books −∂u/∂t = ∇ · S + E · j the left side is zero, since nothing changes, and no charge is driven along by E. So ∇ · S is zero as well, and S can only go around.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["Two electrons", "electron"], ["Two protons", "proton"], ["A proton and an electron", "particle"]] as const), n = r.pick([1, 2, 3]);
      return {
        question: `${a} fly past each other. The push on one ${b} is ${n}% larger than the push on the other. What happens to the momentum of the two together?`,
        right: ["It changes, and the field takes up the difference", "E × B around the moving charges changes all the time, by just as much the other way. Charges and field together keep their total."],
        wrong: [["It stays the same, so the pushes must be equal and somebody miscalculated", "The pushes follow from laws that are tested very well. Between two charges alone they need not be equal.", "only-the-things"], [`It changes by ${n}%, and this small part is lost`, "Nothing is lost, not even a small part. Look for it in the field.", "only-the-things"]],
        solution: ["Unequal pushes change the momentum of the pair.", "Momentum as a whole cannot change, so a third partner must take up the difference.", "That is the field, with ε₀ E × B in each cubic meter."],
        sense: "The old rule of action and reaction thinks of a push that jumps across space at once. Fields need time.",
        because: "Add ε₀ E × B over all of space at two moments, and the difference is just what the two charges have gained together.",
      };
    },
  ],
  2: [
    (r) => {
      const [disc, coil] = r.pick([["A plastic wheel with charged balls on its rim", "a coil"], ["A light charged ring", "an electromagnet"], ["A charged plastic tube", "a long coil"]] as const);
      return {
        question: `${disc} hangs at rest around ${coil}. The current in it is switched off, and the thing outside begins to turn. Where was this turning before?`,
        right: ["In the crossed fields of the charge and the coil", "There ε₀ E × B points around the axis. Momentum around an axis is angular momentum."],
        wrong: [["In the electrons that ran around in the coil", "They have a little turning, but they give it to the coil when they stop. It does not depend on the charge outside at all.", "only-the-things"], ["Nowhere, the switching made it", "Then turning would have come from nothing. It has never been seen to do so. Switching only sets free what the field held.", "only-the-things"], ["Nowhere, since everything was at rest", "Everything that can be touched was at rest. The fields were there already, and they were crossed.", "still-means-nothing"]],
        solution: ["At the end the thing turns, so it has angular momentum.", "Angular momentum cannot come from nothing. So it was there before.", "The things were at rest. The fields E and B were there and crossed, with momentum around the axis.", "Added up over all space it is Q Φ/(2π), exactly what the thing outside gets."],
        sense: "In 1980 it was measured, with crossed fields across an empty gap.",
        because: "Take away the charge, and nothing turns when the current dies. Take away the current, and nothing turns either. So it belongs to both fields together.",
      };
    },
    (r) => {
      const years = r.pick(["for a hundred years", "for a thousand years", "day and night, for ever"]);
      return {
        question: `Around a charge and a magnet at rest the energy flows in circles ${years}. Why does nothing get warm and nothing run down?`,
        right: ["Because as much flows into every place as out of it", "The divergence of S is zero. E · j is zero too, since no charges take up work. So the energy at each place stays as it is."],
        wrong: [["Because the flow is so weak that it cannot be noticed", "It is weak, but that is not the reason. Even a strong flow in closed circles would warm nothing.", "circles-must-end"], ["Because a field at rest holds no energy", "It does hold energy, ½ ε₀ E² + ½ ε₀ c² B² in each cubic meter.", "still-means-nothing"]],
        solution: ["The books: −∂u/∂t = ∇ · S + E · j.", "In closed circles as much comes into each box as goes out. So ∇ · S is zero.", "Nothing drives charges along, so E · j is zero too.", "Then u does not change anywhere. Nothing is used up and nothing is heated."],
        sense: "It is like a wheel in empty space that turns without any rubbing.",
        because: "To warm something, field energy has to go over to charges, and then it would be missing in the field. But the fields of the charge and the magnet stay just as they are.",
      };
    },
    (r) => {
      const what = r.pick(["a steady ring of flow around a chair", "a flow that runs around in circles through the whole room", "a flow that goes around a lamp in closed rings"]);
      return {
        question: `For fun ${r.pick(PEOPLE)} adds to the formula S = ε₀ c² E × B ${what}. Will the energy books show the mistake?`,
        right: ["No, for in closed rings as much flows into every place as out of it", "S stands in the books only as its divergence, and that of a closed ring is zero."],
        wrong: [["Yes, for each flow has to be paid for somewhere", "Only what flows out and does not come in again must be paid for. In a ring everything comes back.", "circles-must-end"], ["Yes, for S follows from Maxwell's equations and nothing may be added", "The equations fix only ∇ · S. So they leave some freedom. One takes the simplest choice, and it is honest to say so.", "one-part-only"]],
        solution: ["The books are −∂u/∂t = ∇ · S + E · j. S appears only in ∇ · S.", "∇ · S is how much more flows out of a tiny box than in.", "For a flow in closed rings that is zero everywhere. So the books come out just the same."],
        sense: "Physicists take the simplest S. It fits best with relativity and with gravity, and nobody has found anything against it.",
        because: "Take any box you like and count what crosses its walls. Each ring that goes in comes out again, so the count is the same with and without the rings.",
      };
    },
    (r) => {
      const [what, kw] = r.pick([["A dish antenna", 20], ["A radar dish", 50], ["A strong searchlight", 5], ["A laser on a small spacecraft", 1]] as const);
      return {
        question: `${what} sends ${kw} kW of waves in one direction, out into empty space. There is nothing out there to catch them. Does it feel a push?`,
        right: ["Yes, from the moment it begins to send", "The push is tiny and points backward. The waves carry momentum forward, U/c for the energy U. So the sender gets just as much backward."],
        wrong: [["No, for waves have no mass", "What moves energy has momentum too, with mass or without. Sails in space are pushed by it.", "only-the-things"], ["Only when the waves hit something at last", "Then momentum would be missing all that time. The field takes it along at once, and the sender is pushed at once.", "may-jump"]],
        solution: ["In each second the waves carry off the energy P and with it the momentum P/c.", "At first nothing had any momentum, so the total must stay zero.", `So the sender is pushed backward with P/c = ${num(kw * 1000)} / (3 × 10⁸) = ${num((kw * 1000) / C)} N.`],
        sense: "It is a rocket that burns nothing but light. The push is no larger than the weight of a few coarse grains of sand.",
        because: "Turn the film around: waves that come in and are swallowed push the dish. Sending is the same thing backward, so it pushes the dish the same way.",
      };
    },
    (r) => {
      const [box, U, it] = r.pick([["A box with mirrors inside", "light", "it has"], ["A hot oven", "heat rays", "they have"], ["A metal can", "radio waves", "they have"], ["A shiny steel bottle", "infrared light", "it has"]] as const), has = it === "it has";
      return {
        question: `${box} is full of ${U}. Later ${it} died away, and all the energy has left as warmth. Is it lighter then?`,
        right: ["Yes, by its energy divided by c²", "Energy has mass, whatever its form. The energy of a field counts just as well."],
        wrong: [["No, for a field weighs nothing", "The argument of the wagon shows it: a flash carries the mass U/c² from one end to the other.", "only-the-things"], ["No, for no particles have left the box", "That is true, but mass is not counted in particles only. Any energy that leaves takes mass along.", "only-the-things"]],
        solution: [`The ${U} inside ${has ? "holds" : "hold"} energy, u in each cubic meter.`, "Energy U has the mass U/c².", "When this energy leaves the box, its mass leaves as well."],
        sense: "For a joule it is 10⁻¹⁷ kg. No scale can show it, but nuclei do, where the energies are huge.",
        because: "Otherwise one could send energy around a closed wagon as light, bring it back as something heavy, and shift the wagon farther and farther with nothing pushing from outside.",
      };
    },
  ],
  3: [
    (r) => {
      const thing = r.pick(["charged ring", "charged wheel", "charged plastic tube"]), way = r.pick(["clockwise", "against the clock"]);
      return {
        question: `A ${thing} hangs at rest around a coil without a current, so at first there is no magnetic field. Now the current is switched on and stays on. The ${thing} begins to turn ${way}. Is angular momentum conserved?`,
        right: ["Yes, the crossed fields now hold the opposite amount", `They hold just as much ${way === "clockwise" ? "against the clock" : "clockwise"}. At first there was none at all. The thing and the field have got equal amounts in opposite directions.`],
        wrong: [["No, for at first nothing turned, and now something does", "You counted only what can be touched. There is a B now, crossed with the E of the charge.", "only-the-things"], ["Yes, for the electrons in the coil turn the other way", "Their turning is tiny, belongs to the coil, and does not depend on the charge outside. It cannot balance this.", "only-the-things"], ["Yes, for the thing will stop again by itself", "Nothing stops it as long as the current stays on. It goes on turning.", "circles-must-end"]],
        solution: ["At first there was no B, so the field held no momentum, and nothing turned. The total was zero.", "While B grew, an electric field ran around the coil and pushed the charge.", "Now B is there, crossed with E. So the field holds momentum around the axis.", `The two amounts are Q Φ/(2π) each, in opposite directions. The total is still zero.`],
        sense: "Switch the current off again, and the thing comes to rest: it gives back what it got.",
        because: "Run through it backward. Switching off must push the thing the opposite way by the same amount, and then nothing turns and there is no crossed field. So the two amounts have to cancel all the time.",
      };
    },
    (r) => {
      const [who, first] = r.pick([["from the old place toward the new one", true], ["from the new place toward the old one", false]] as const), thing = r.pick(["A cup", "A stone", "A coin"]);
      return {
        question: `${thing} vanishes at one place, and for you an equal one appears far away at exactly the same moment. A pilot flies at high speed ${who}. What does the pilot find?`,
        right: [first ? "The new one appears before the old one is gone, so for a while there are two" : "The old one is gone before the new one appears, so for a while there is none", `Think of a flash from the middle that starts both. For the pilot the place that ${first ? "comes to meet the light is the new one" : "comes to meet the light is the old one"}, so it gets the light first.`],
        wrong: [[first ? "The old one is gone before the new one appears, so for a while there is none" : "The new one appears before the old one is gone, so for a while there are two", "That is what a pilot finds who flies the other way. The place ahead comes to meet the light.", "lost-sign"], ["Both happen at the same moment for the pilot too", "\"At the same moment\" at two places depends on who looks. Only at one single place does everyone agree.", "may-jump"]],
        solution: ["Let a flash from the exact middle start both events. For you its light gets to both places together.", `For the pilot both places rush by the other way. The ${first ? "new" : "old"} place, which lies ahead, comes to meet the light, and the ${first ? "old" : "new"} one runs away from it.`, `Light is equally fast both ways for the pilot. So it gets to the ${first ? "new" : "old"} place first.`, first ? "The new one is there already, and the old one is not yet gone." : "The old one is gone already, and the new one is not yet there."],
        sense: "So a law that lets things jump would be true for you and false for the pilot. Energy has to flow through the space between.",
        because: `Of two far events that are together for someone at rest, the one that lies ahead of a moving observer comes first. Here the ${first ? "new" : "old"} place lies ahead.`,
      };
    },
    (r) => {
      const place = r.pick(["between the wide poles of a magnet", "in the even field of a large magnet"]);
      return {
        question: `A charged capacitor stands ${place}, so that its E and the B are crossed. All is at rest. Now a wire from plate to plate empties it. While the current runs through the wire, the magnetic field gives the wire a kick to the side. Where does this momentum come from?`,
        right: ["From the crossed fields in the gap between the plates", "They held it from the start. There were ε₀ E × B in each cubic meter. With E gone, this momentum has gone over to the wire."],
        wrong: [["From nothing, for before all was at rest", "Momentum does not come from nothing. What was at rest were the things, not the field.", "still-means-nothing"], ["From the energy of the magnet, which gets a little weaker", "The magnet stays as it was. And energy cannot turn into momentum. The two have different books.", "circles-must-end"]],
        solution: ["The kick on the wire is current × length × B, added up over the time. That makes Q h B, with the charge Q and the gap h.", "Before, the gap held ε₀ E B in each cubic meter. With E = Q/(ε₀ A) and the volume A h that is also Q h B.", "So the gap held just this much momentum, and the wire gets it when E is gone. (Here the weak fields around the edges and the push on the magnet itself are left out.)"],
        sense: "A field at rest is like a loaded spring for momentum. You see it only when one of the two fields goes away.",
        because: "Turn B around, and both change their direction: the kick and E × B. Take B away, and both are gone. They belong together.",
      };
    },
    (r) => {
      const n = r.pick([1, 2, 5]);
      return {
        question: `Two moving charges push each other with forces that differ by ${n}%. An engineer says: "Momentum is conserved to ${100 - n}%, and that is good enough." What is wrong with this?`,
        right: ["Nothing is missing once the field is counted", "The law holds exactly. The small part is in ε₀ E × B around the charges."],
        wrong: [[`Nothing, laws of nature are never better than that`, "Conservation of momentum has been tested far more finely, and no gap has ever been found.", "only-the-things"], [`The missing ${n}% has turned into heat`, "Heat is energy, not momentum. And nothing here gets warm.", "circles-must-end"]],
        solution: ["The two charges together do gain or lose a little momentum. That is right.", "But they are not alone. Their fields fill the space around them, and E × B changes as they move.", "Add ε₀ E × B over all of space, and it makes up for the difference exactly."],
        sense: "For charges near light speed the difference is no small part any more. The law still holds.",
        because: "If a part got lost each time, a closed box full of moving charges would start to drift by itself after a while. None does.",
      };
    },
  ],
});

const ideas: Idea[] = [
  {
    id: "books", name: "The energy books of a field",
    spot: "Energy flows in or out of a place, the field there changes, or charges get warm or faster. Batteries, heaters and boxes full of waves belong here.",
    teach: [
      "In the evening a farm shop has 100 apples fewer than in the morning. 70 went out through the gate in bags. And the other 30? They were eaten inside, by the people who work there. There is no fourth word for an apple besides \"still here\", \"gone out\" and \"eaten\".",
      "With the energy of a field it is the same. What the field in a place loses either flows out through the surface, or it is \"eaten\" by the charges inside: they get faster, or the stuff gets warm. In letters: −∂u/∂t = ∇ · S + E · j.",
      "E · j is how much the charges take up in each cubic meter and each second. Say E is 20 V/m along a wire and j is 10 million A/m². Then it is 200 million watts in a cubic meter, or 0.2 watts in a cubic millimeter.",
      "It can be negative too. In a battery the chemistry pushes the charges against E. There they do not eat, they bring apples in: the field gains energy, and it flows out through the sides. Only E stands in this entry. A magnetic field is always at a right angle to the way of a charge and gives it nothing.",
    ],
    see: {
      demo: { plot: "skin" },
      guess: "An alternating field of 50 Hz goes into copper. At a depth of 9.3 mm it is down to 0.37 of what it was. How much of the energy flow is left there: also 0.37? And where is the rest?",
      saw: "Both E and B are down to 0.37, and the flow is their product. So only 0.37 × 0.37 = 0.14 is left, a seventh. The rest did not flow out anywhere. It went to the charges in the copper on the way in, as E · j, and has made it warm.",
    },
    plan: [
      "Draw a closed surface around the place.",
      "Write the three entries: lost by the field, flowed out, work on charges.",
      "Give each its number. Steady means that the field loses nothing.",
      "For the charges use E · j, or voltage times current for a whole piece. In a battery it is negative.",
      "Solve for the one that is missing, and say in words what it means.",
    ],
    say: {
      ask: "The energy of the field in a box goes down, but nothing comes out through the walls. Has energy been lost?",
      points: ["There is a third entry in the books", "The electric field can do work on charges in the box", "They get faster, or the stuff gets warm", "The magnetic field does no work"],
      model: "No. What a field loses can go two ways: out through the surface, or to charges inside. Nothing came out, so it went to the charges. The electric field pushed them along, and they got faster or bumped into atoms and made the stuff warm. The magnetic field had no part in it, for it pushes only across the motion. If I measure the warmth, I find just the energy that the field has lost.",
    },
    step: "The rule for the field",
    before: { lesson: "maxwells-equations", what: "the same kind of books for charge" },
    make: makeBooks,
  },
  {
    id: "direction", name: "Which way the energy flows",
    spot: "Two fields with their directions are given, or a wire, a battery, a capacitor or a cable, and the question is where S points.",
    teach: [
      "Stretch out your right hand as if to greet somebody. The straight fingers are E. Now bend them into the palm: the way they bend is toward B. The thumb that sticks up is the flow of energy. So it is always at a right angle to both, and it never runs along either of them.",
      "How strong is it? ε₀ c² times E times B, times the sine of the angle between them. It takes both fields. One alone, or two along the same line, hold energy, but nothing flows.",
      "Now use the hand on things you know. In a hot wire E points along the current, and B runs around it. The thumb points into the wire from every side. In a battery E points against the current and B is as before, so the thumb points out. In a cable E goes from the inner wire to the tube, and the thumb points along the cable.",
      "Each time you can check it: who gives energy, and who gets it?",
    ],
    see: {
      demo: { plot: "emwave" },
      guess: "At time 0 look at 2.2 m, where both fields are below zero. Does the energy flow backward there? Move the time from 0 to 2 ns and watch which way the pattern goes.",
      saw: "The pattern goes to the right everywhere, 0.6 m in 2 ns. Where both fields have turned around, E × B has not: two minus signs make a plus. So the energy goes forward at every place, only in pulses, and it is zero for a moment where both fields are zero.",
    },
    plan: [
      "Find the direction of E. Along the current in a wire, against it in a battery, from plus to minus in a gap.",
      "Find the direction of B: right thumb along the current, fingers around.",
      "Now S: fingers along E, curl toward B, read the thumb.",
      "If E and B lie along one line, nothing flows.",
      "Check: who gives energy, and who gets it?",
    ],
    say: {
      ask: "A battery and a heating wire carry the same current. Why does energy flow out of the sides of one and into the sides of the other?",
      points: ["The current makes B circle the same way around both", "In the wire E points along the current", "In the battery E points against it", "So E × B points in for the wire and out for the battery"],
      model: "Around both of them B circles in the same sense, because the current is the same. But E is different. In the wire it points along the current and pushes it. In the battery the chemistry drives the current against E. With E turned around, E × B is turned around too. So the energy comes out of the battery through its sides and goes into the wire through its sides.",
    },
    step: "What the two lines say",
    before: { lesson: "fields", what: "the cross product and its right hand" },
    make: makeDirection,
  },
  {
    id: "content", name: "How much energy is there, and how much flows",
    spot: "Joules in a space, watts on each square meter, the field in sunlight, in a laser, near a sender or in a magnet.",
    teach: [
      "Think of a conveyor belt in a bakery. At its end 60 loaves fall into a box each minute. How many lie on one meter of the belt? That depends on its speed. At 10 meters a minute there are 6 on each meter. At 1,000 meters a minute it is hardly ever one.",
      "Light is a belt that runs at 300,000,000 meters a second. The flow S is what comes off at the end, in watts for each square meter. The content u is what lies on it, in joules for each cubic meter. So S = u c. Full sunlight brings 1,000 watts, and yet there are only 3 millionths of a joule in a cubic meter.",
      "And how strong are the fields? Each of the two holds its square: ½ ε₀ E² and ½ ε₀ c² B². In light the two are equal, so u = ε₀ E² and S = ε₀ c E². To go from watts to the field you divide and then take the root. A hundred times the light has only ten times the field.",
      "In a magnet or a capacitor only one of the two halves is there, and nothing flows. Then use this one half, times the volume.",
    ],
    see: {
      demo: { plot: "capacitor" },
      guess: "At 6 volts this capacitor holds 9 thousandths of a joule. If you double the voltage, the field in the gap is twice as strong. How much energy is in it then?",
      saw: "At 12 volts it is 36, four times as much. Energy goes with the square of the field. For the same reason the curve is flat at the beginning: a weak field holds nearly nothing.",
    },
    plan: [
      "Which is asked: content (J, J/m³) or flow (W, W/m²)?",
      "Between them stands the speed: S = u c for light.",
      "For the field of light use S = ε₀ c E², and take the root at the end.",
      "For a field at rest use only its own half: ½ ε₀ E² or ½ ε₀ c² B², times the volume.",
      "A sender in all directions: share the power over 4π r².",
    ],
    say: {
      ask: "Sunlight can heat a house, so why is there hardly any light energy in the air of a room at any one moment?",
      points: ["Heating is about the flow, joules in each second", "What is in the room is the content", "Light crosses the room in some billionths of a second", "So content is flow divided by the speed of light"],
      model: "Heating depends on how much comes in each second, and with sunlight that is a lot. But each bit of light is in the room for only a few billionths of a second before it hits a wall. So at any one moment only a tiny part of a second's worth is on its way through the air: the flow divided by the speed of light. It is a very fast belt with very little lying on it.",
    },
    step: "Test it on light",
    before: { lesson: "electric-energy", what: "the energy ½ ε₀ E² in each cubic meter of an electric field" },
    make: makeContent,
  },
  {
    id: "from-the-sides", name: "In from the sides",
    spot: "A wire with a current, a capacitor that is being charged, or a cable, and the question is where and how the energy gets in or along.",
    teach: [
      "Does a tree in the rain drink through its trunk from below, or through its leaves from all around? For a hot wire our feeling says from below, along the wire. The fields say from all around. E lies along the wire, B runs around it, and S points straight in through the skin.",
      "The amount comes out right. Take a wire with 12 V and 3 A, 50 cm long. E is 24 V/m. S at the skin, times the area of the skin, is E L × I = 12 × 3 = 36 W. That is the heat it gives off, 0.72 W for each centimeter. Whether the wire is thick or thin does not matter: a thin one has a stronger B at its skin, but less skin.",
      "A capacitor that is being charged is the same picture. Its energy slides in through the open edge and never through the plates. And in a cable nothing runs in the copper. All of it runs in the gap, thickest beside the inner wire, because there both fields are strongest.",
    ],
    see: {
      demo: { plot: "cableflow" },
      guess: "The inner wire has a radius of 1 mm, and the tube begins at 5 mm. Halfway across the gap is 3 mm. How much of the power flows within these 3 mm: a half, less, or more? And within which distance does the first half flow?",
      saw: "Within 3 mm it is already 68%. The first half flows within 2.2 mm, because the flow falls with the square of the distance: at 2 mm it is only a quarter as strong as at the wire. Inside the copper it is zero.",
    },
    plan: [
      "Sketch E and B, and find where S goes through a surface.",
      "Work out all the power: voltage times current.",
      "Which surface does it go through: the skin 2π a L, the open edge 2π a h, or a ring in the gap?",
      "Divide by this surface for S, or by the length for one centimeter.",
      "Inside a rod or a gap: what goes in through a smaller surface feeds only the space within it.",
    ],
    say: {
      ask: "If the energy does not run inside the wire, what is the wire for?",
      points: ["Charges on the wire make the E beside it", "Its current makes the B around it", "Both fields together carry the energy in the space beside the wire", "So the wire guides the energy to the right place"],
      model: "The wire makes the fields. Charges on its surface give the electric field beside it, and the current gives the magnetic field around it. Where both are, energy flows, and it flows along the outside of the wire. So the wire is like a rail. It shows the energy the way and does not carry it inside. Cut it, and the current stops, B is gone, and the flow stops too.",
    },
    step: "What goes in through the skin",
    before: { lesson: "magnetostatics", what: "the rings of B around a straight current" },
    make: makeSides,
  },
  {
    id: "light-push", name: "Light pushes",
    spot: "A beam or a flash hits something, a sail in sunlight, a wagon with a lamp. Watts or joules are given, and a force or a momentum is asked.",
    teach: [
      "Throw tennis balls at a door that stands ajar, one after the other. Each ball brings momentum, and the door is pushed open. If the balls stick to it, it gets their momentum once. If they bounce back at you, it is pushed about twice as hard, because the door also has to throw them back.",
      "Light does the same, without any balls. A flash with the energy U has the momentum U/c. A beam of P watts brings P/c of momentum in each second, and momentum in each second is a force. Swallowed it pushes with P/c, thrown straight back with 2 P/c.",
      "The c below the line makes it tiny. A beam of 3,000 W on black paint pushes with 3,000 / 300,000,000 = 0.00001 N, the weight of a milligram. In space nothing works against it, and it never stops. So a large, light sail does get going.",
      "It has a great consequence. If a flash carries momentum from one end of a closed box to the other, it must also carry mass, or the box could shift itself. The amount comes out as U/c².",
    ],
    see: {
      demo: { module: "collision", params: { mass1: 0.5, mass2: 2, bounciness: 0, velocity1: 5, velocity2: 0 }, sliders: ["bounciness", "velocity1"] },
      guess: "Let the small orange cart play the light and the green one the sail. With bounciness 0 the orange cart sticks, as light does on black paint. The green one then rolls off at 1 m/s. Now set the bounciness to 1, so that the orange cart is thrown back. How fast will the green one go?",
      saw: "It goes at 2 m/s, exactly twice as fast. It has to stop the orange cart and also send it back. With bounciness 0.8 it goes at 1.8 m/s. In the same way a sail that throws back 80% of the light is pushed 1.8 times as hard as a black one.",
    },
    plan: [
      "How much energy arrives in each second? Watts for each square meter times the area across the light.",
      "Divide by c: that is the push of the arriving light.",
      "Is it swallowed or thrown back? Add the part that goes back once more.",
      "At a slant, take only the part of the momentum that changes.",
      "For a motion divide by the mass, as with any other force.",
    ],
    say: {
      ask: "Why does light push harder on a mirror than on black paint?",
      points: ["Light has the momentum U/c", "Black paint takes it up once", "The mirror stops the light and also sends it back", "That is a change of twice as much"],
      model: "A flash brings the momentum U/c. If black paint swallows it, the paint gets just that. A mirror sends the light back, so afterward the light has the same momentum the other way. It has changed by twice U/c, and the mirror must have taken up all of that. It is like catching a ball, compared with catching it and throwing it back.",
    },
    step: "How hard does light push?",
    before: { lesson: "light-and-motion", what: "the push of light, found from the force on a shaken charge" },
    make: makePush,
  },
  {
    id: "stored-turning", name: "Turning that is stored in fields",
    spot: "A charged ring or tube, a coil whose current changes, a flux Φ and a charge Q, and an angular momentum is asked.",
    teach: [
      "Wind up a toy with a spring and lay it down. Nothing moves, and yet there is something in it that will turn the wheels later. A charged ring around a coil with a current is wound up in just this way, only the spring is made of fields.",
      "How much is in it? Follow the ring while the current dies. The flux Φ falls, and around the coil an electric field appears. Its push along the rim, added up over the way around, is the rate at which the flux falls. So the wider the ring, the weaker the push. But a wider ring has a longer lever arm, by the same factor. The radius drops out.",
      "And if the current dies slowly, the push is weak but lasts long. So the time drops out too. What remains is Q Φ/(2π). With 1 millionth of a coulomb and a flux of 0.02 T·m² that is 3.2 × 10⁻⁹ kg·m²/s.",
      "Take care with the flux. It is the field times the area where there is a field. For a long coil that is the cut through the coil, and not the area of the ring. If the flux does not go to zero, only its change counts.",
    ],
    see: {
      demo: { plot: "magnetpass" },
      guess: "Look only at the time after 0. There a magnet flies away from a coil, and the flux dies, as it does when a current is switched off. At 1.5 m/s the voltage around the coil rises to 0.086 V and falls again. Double the speed, so that the flux dies in half the time. What becomes of the height of this hill, and what of its area?",
      saw: "The hill is twice as high, 0.172 V, and half as wide. So its area is the same. It is the whole change of the flux, 0.002 T·m², at every speed. A charged ring would get the same turning both times: a push twice as hard, for half as long.",
    },
    plan: [
      "Find the flux at the start and at the end: B times the area that has a field in it.",
      "Take the change of the flux.",
      "Angular momentum = Q × change of the flux / (2π).",
      "For how fast it turns: divide by m r², if all the mass is in the rim.",
      "Do not look for the radius or the time in the result. They drop out.",
    ],
    say: {
      ask: "Why does it not matter how large the ring is, or how quickly the current dies?",
      points: ["A larger ring has a weaker electric field along its rim", "But its lever arm is longer by the same factor", "A slower change pushes more weakly", "But it lasts longer by the same factor"],
      model: "The electric field along the ring, added up all the way around, depends only on how fast the flux falls. On a larger ring it is spread over a longer way, so the push is weaker. But the lever arm is longer by the same factor, and the torque is the same. With time it is alike: if the current dies slowly, the push is weaker and lasts longer. In the product both drop out.",
    },
    step: "What the ring gets",
    before: { lesson: "induction", what: "the electric field that circles around a changing flux" },
    make: makeTurning,
  },
  {
    id: "partner", name: "The field is a partner in the books", concept: true,
    spot: "Something seems to jump, to be missing or to come from nothing: energy, momentum or turning, while things push each other through fields.",
    teach: [
      "Ana lends 10 coins to Ben and gives them to a messenger. While the messenger is on the road, Ana does not have them any more and Ben does not have them yet. Count only Ana and Ben, and 10 coins are missing. Nobody would say that money vanishes. You only have to ask the messenger.",
      "Between charges the field is this messenger. A sender gives off energy now, and the receiver gets it later. Two moving charges push each other with forces that do not match. A ring at rest starts to turn when a current is switched off. Each time something seems to be missing for a while, and each time the field has it: u in each cubic meter, and ε₀ E × B of momentum.",
      "The messenger has to walk through every place in between. Nothing may jump, not even if the total stays right. For \"at the same moment\" is not the same for all, and for someone who flies past there would be too much for a while, or too little.",
      "Even fields at rest may hold momentum, going around in closed circles. It looks odd. But without it the books would fail when one of the fields is switched off.",
    ],
    see: {
      demo: { widget: "fastcharge" },
      guess: "Choose the sudden stop. The charge now sits still in the wall. Does anything go on moving? Pause a little after the hit, look at the ring with the bent lines, then let it go on.",
      saw: "The ring goes on growing at the speed of light, though the charge is at rest for good. It takes energy and momentum along. The charge does not have them any more, and nobody else has them yet. They are in the field.",
    },
    plan: [
      "List the partners: each thing, and the field.",
      "What does each of them hold before, and what after?",
      "If something is missing in the things, look for it in the field.",
      "Ask which way it took. It must pass through the space in between.",
    ],
    say: {
      ask: "Nobody can touch a field. Why do physicists say that it really holds energy and momentum?",
      points: ["Things give energy off now and others get it later", "In between it must be somewhere", "Without the field the books on momentum and turning would not balance", "With ε₀ E × B they balance exactly"],
      model: "Because otherwise the books would not balance. A lamp gives off energy now, and something far away gets it later. In between only the field is there. Two moving charges push each other unequally, and a charged ring starts to turn when a current dies. Each time something would be lost or come from nothing. As soon as I count the field with its u and its E × B, everything comes out exactly.",
    },
    step: "What the circles are good for",
    before: { lesson: "momentum", what: "why the momentum of all partners together stays the same" },
    make: makePartner,
  },
];

export const coach: LessonCoach = {
  lesson: "field-energy", mistakes, ideas,
  questions: {
    // A region of space holds fields and some charges. Its field energy goes down, but no energy flows out.
    rtdrha: {
      idea: "books", level: 1, options: [{ mistake: "one-part-only" }, null, { mistake: "magnet-does-work" }],
      solution: ["The books have three entries: lost by the field = flowed out + work on charges.", "The field has lost some energy. Nothing flowed out, so this entry is zero.", "Then all of it is in the third entry: the field has done work on the charges, E · j.", "They move faster now, or the stuff they are in has got warmer. Only the electric field can have done it."],
      sense: "A microwave oven works like this. The waves stay inside the metal box, and their energy ends up in the soup.",
    },
    // In a place where E points up and B points straight up as well, how does the energy flow?
    "5j3aym": {
      idea: "direction", level: 1, options: [{ mistake: "along-the-field" }, { mistake: "along-the-field" }, null],
      solution: ["The flow is S = ε₀ c² E × B, and its strength has the sine of the angle between E and B in it.", "Both point up, so the angle is 0°, and its sine is 0.", "So S is zero. Try it with your hand: when the fingers already point along B, there is nothing to curl.", "There is energy in this place, ½ ε₀ E² + ½ ε₀ c² B², but it stays where it is."],
      sense: "Turn one of the two arrows a little, and a flow sets in, to the side.",
    },
    // Sunlight brings 1,000 watts to each square meter. How many joules in one cubic kilometer of air?
    as75l8: {
      idea: "content", level: 2,
      typed: [
        { value: 1e12, why: "You multiplied the 1,000 watts by the volume. But watts on a square meter are a flow. How much of it is in one place at a time takes a division by the speed of light.", mistake: "flow-or-content", work: ["1,000 × 1,000,000,000 = 10¹²"] },
        { value: 1000, why: "That is what one square meter gets in one second. It is not what the air holds at one moment.", mistake: "flow-or-content" },
        { value: 1667, why: "There is no half here. The electric and the magnetic field each hold a half, and S = u c has both of them in it.", mistake: "one-part-only", work: ["½ × 3,333 = 1,667"] },
        { value: 1e9, why: "That is the power on a whole square kilometer, in watts. It needs only 1,000 m / 300,000,000 m/s to go through the cubic kilometer.", mistake: "stopped-early", work: ["1,000 × 1,000,000 = 10⁹ W"] },
      ],
      solution: ["For light the flow is the content times the speed: S = u c.", "u = 1,000 / 300,000,000 = 3.333 × 10⁻⁶ joules in each cubic meter.", "A cubic kilometer has 1,000 × 1,000 × 1,000 = 1,000,000,000 cubic meters.", "3.333 × 10⁻⁶ × 10⁹ = 3,333 J."],
      sense: "Another way: 10⁹ watts come onto a square kilometer, and light needs 3.333 millionths of a second to cross one kilometer. That is 3,333 J on the way. A gram of sugar has five times as much.",
    },
    // A thin wire is glowing in a lamp. How did the energy enter it?
    "1bnqolq": {
      idea: "from-the-sides", level: 1, options: [{ mistake: "along-the-wire" }, { mistake: "only-the-things" }, null],
      solution: ["In the wire E points along the current, for it has to push the electrons through.", "The current makes B run around the wire.", "Fingers along E, curl toward B: the thumb points into the wire, on every side. So S goes in through the skin.", "Multiplied by the area of the skin it gives voltage times current, all that the wire gives off as light and heat."],
      sense: "The electrons are far too slow to bring it. And no air is needed: the fields are there in empty space too, and the current in the cord has made them.",
    },
    // A heating wire 60 cm long carries 2 amperes at 12 V. Watts through the surface of each centimeter?
    "1ps1oxb": {
      idea: "from-the-sides", level: 2,
      typed: [
        { value: 24, why: "That comes in through the whole wire. It is 60 cm long, and one centimeter is asked.", mistake: "stopped-early", work: ["12 × 2 = 24 W"] },
        { value: 0.2, why: "That is the voltage along one centimeter. Multiply it by the current of 2 amperes.", mistake: "one-part-only", work: ["12 / 60 = 0.2 V"] },
        { value: 2.5, why: "You divided the wrong way around. A longer wire must leave less for each centimeter.", mistake: "upside-down", work: ["60 / 24 = 2.5"] },
        { value: 0, why: "It is natural to think that everything comes along inside the wire. But S points into it from the sides.", mistake: "along-the-wire" },
      ],
      solution: ["S goes in through the skin, and S times the skin of the whole wire is voltage times current: 12 × 2 = 24 W.", "The wire is the same all along, so each centimeter gets an equal share.", "24 / 60 = 0.4 W for each centimeter."],
      sense: "The question does not tell how thick the wire is, and one does not have to know. A thinner wire has a stronger B at its skin and less skin.",
    },
    // A mirror sail 100 m by 100 m faces the Sun, 1,360 watts on each square meter.
    "1s82z7s": {
      idea: "light-push", level: 2,
      typed: [
        { value: 0.0453, why: "That is the push of the light that arrives. This sail throws it back, and that gives the same push once more.", mistake: "forgot-the-way-back", work: ["13,600,000 / 300,000,000 = 0.0453 N"] },
        { value: 0.000907, why: "You took 100 square meters. A square of 100 m by 100 m has 10,000.", mistake: "wrong-surface", work: ["2 × 1,360 × 100 / 300,000,000 = 0.000907"] },
        { value: 27200000, why: "That is twice the power, in watts. To get a force, divide it by the speed of light.", mistake: "stopped-early", work: ["2 × 13,600,000 = 27,200,000"] },
        { value: 9.07e-6, why: "That is the push on one square meter. The sail has 10,000 of them.", mistake: "one-part-only", work: ["2 × 1,360 / 300,000,000 = 9.07 × 10⁻⁶"] },
      ],
      solution: ["The sail has 100 × 100 = 10,000 m², so 1,360 × 10,000 = 13,600,000 J arrive in each second.", "Light with the energy U has the momentum U/c. So 13,600,000 / 300,000,000 = 0.04533 kg·m/s arrive in each second, and that is a push of 0.04533 N.", "The light goes back with the same momentum the other way. So its momentum changes by twice as much.", "2 × 0.04533 = 0.0907 N."],
      sense: "A probe of 10 kg with this sail gains 0.009 m/s in each second. That sounds like nothing, but in a day it makes nearly 800 m/s.",
    },
    // The ring carries 1 microcoulomb, and the flux through it is 0.01 T m².
    "1ushzdw": {
      idea: "stored-turning", level: 1,
      typed: [
        { value: 10, why: "The 2π is missing. The push on the ring is spread along the whole way around, 2π r.", mistake: "one-part-only", work: ["10⁻⁶ × 0.01 = 10 × 10⁻⁹"] },
        { value: 3.18, why: "You divided by π only. The way around the ring is 2π times the radius.", mistake: "one-part-only", work: ["10 / 3.14 = 3.18"] },
        { value: 62.8, why: "You multiplied by 2π. It stands below the line, because E is the push for each meter of the way around.", mistake: "upside-down", work: ["10 × 6.28 = 62.8"] },
        { value: 0, why: "Nothing seemed to turn before. But the crossed fields of ring and coil held this turning.", mistake: "still-means-nothing" },
      ],
      solution: ["While the flux falls, E runs around the coil. Along the ring E × 2π r is the rate at which the flux falls.", "The torque is Q E r, or Q/(2π) times that rate. The radius drops out.", "Added up until the flux is gone: Q Φ/(2π).", "10⁻⁶ × 0.01 / 6.28 = 1.59 × 10⁻⁹, so 1.59 billionths of a kg m²/s."],
      sense: "A small coin of 2 grams that takes nearly seven minutes for one turn has as much. No wonder that nobody noticed.",
    },
    // Why take seriously a field that seems to have energy going around in circles?
    "1pik0gr": {
      idea: "partner", level: 2, options: [null, { mistake: "circles-must-end" }, { mistake: "only-the-things" }],
      solution: ["Where energy goes around in circles, momentum goes around as well. That is angular momentum, held by fields at rest.", "Switch the magnet off, and a charged ring around it starts to turn. So angular momentum turns up in the things.", "It must have been somewhere before, and nothing that one could touch was turning.", "The circling field held exactly this amount. Without it, angular momentum would come from nothing."],
      sense: "The circles use up nothing: as much flows into every place as out of it. So they can go on for ever without warming anything.",
    },
    // Two moving charges pushed on each other with forces that were not equal and opposite. How is momentum saved?
    "13ll1bo": {
      idea: "partner", level: 2, options: [{ mistake: "only-the-things" }, null, { mistake: "only-the-things" }],
      solution: ["If the two pushes do not match, the momentum of the two charges together changes.", "The total cannot change, so somebody else must take up the difference.", "Around the charges there is a field with the momentum ε₀ E × B in each cubic meter. As they move, it changes.", "Added up over all space, this change makes up for the difference exactly."],
      sense: "Exactly, and not only roughly. A law that failed by a tiny bit each time would let closed boxes drift away by themselves.",
    },
  },
};
