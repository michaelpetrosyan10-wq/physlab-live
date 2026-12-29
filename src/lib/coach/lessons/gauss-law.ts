/** The coach for "Gauss's law". See README.md in the folder above. */
import { area, fromCases, moving, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "square-for-all", habit: "limits", name: "Used the inverse square for every shape",
    thinking: "The inverse square is the famous law, and it's true for every single bit of charge. So it's natural to reach for the square first, as if every field had to follow it, and every voltage and energy too.",
    why: [
      "Each bit really does follow it. But as you step back from a long wire, more of its bits push nearly straight at you, and that makes up for part of the loss. With a wide sheet it makes up for all of it.",
      "You know this from light. A single lamp looks four times dimmer from twice as far, but a long row of street lamps fades more slowly as you walk away. And under a white, cloudy sky it's just as bright on the ground as on top of a tower.",
    ],
    fix: "The flux has to cross an area, so ask how fast that area grows. For a ball it grows as r², for a can around a wire as r, and for a sheet it doesn't grow at all.",
    always: "Look at the shape first, then choose the power of the distance.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Assumed it changes evenly",
    thinking: "Three times as far, so a third as strong. Half the radius, so half the charge. Even steps like that are right so often that they feel like the natural thing to do.",
    why: [
      "A ball of dough twice as wide needs eight times the flour, not twice. When something fills a volume the radius counts three times, 2 × 2 × 2 = 8, and when it covers an area it counts twice, 2 × 2 = 4.",
      "So the same distance can count once, twice or three times, and only the shape can tell you which.",
    ],
    fix: "Ask yourself what's being filled: a length, an area or a volume. That gives you the power 1, 2 or 3.",
    always: "Length counts once, area twice, volume three times.",
  },
  {
    id: "part-left-out", habit: "part", name: "Counted only one part",
    thinking: "One thing stood out, and you worked with that. Something else that counts was easy to miss, like the second sheet, the other face of a plate, the energy of motion, one of several charges, a number in a formula, a second rule, or a condition the rule needs.",
    why: [
      "Fields add. If there are two sheets side by side, you're never in the field of just one of them, even if the question describes them one at a time.",
      "Energies and the charges on a metal work the same way. A total is right only when everything is on the list, including the things that are easy to overlook.",
    ],
    fix: "Before you calculate, list everything here that makes a field, carries charge or has energy. Then check each one off as you use it.",
    always: "Make the list first, then check off every item.",
  },
  {
    id: "outer-layers", habit: "names", name: "Counted charge that's farther out",
    thinking: "All the charge pushes, so it seems like all of it belongs in the formula. From outside that's exactly right, and nothing in the formula warns you that you've gone inside.",
    why: [
      "Imagine standing inside a hollow ball that's charged all around, and look along a narrow cone both ways. It cuts a small patch out of the near wall and a larger one out of the far wall, and their pushes cancel. So the outer layers do push, but against each other.",
      "Now think about the exact center of a filled ball. The charge there pushes equally from all sides, so the field is zero. If all of the charge counted at a tiny distance, the field would be enormous.",
    ],
    fix: "For a round ball or a long pipe, draw a surface through the place you're asked about and cross out all the charge outside it.",
    always: "Only the charge closer in than you are counts.",
  },
  {
    id: "flow-is-field", habit: "names", name: "Took the total flux for the field",
    thinking: "In the examples you usually see, like a ball, a long wire or a wide sheet, the law gives you the field right away. So it's easy to think that the law itself also tells you how the flux is divided up.",
    why: [
      "Say a hose fills a round pond with 10 liters a minute, right next to the edge. Then 10 liters a minute spill over the rim, but much more spills near the hose than on the far side. The total doesn't tell you how it's divided up.",
      "The total can even be zero while the field is strong. Put a plus and an equal minus in a bag and the total flux is zero, but a small charge placed on the bag still gets pushed.",
    ],
    fix: "Use the symmetry to ask if any place on the surface is different from the others. You can divide the flux by the area only if they're all alike.",
    always: "The law gives the total, and symmetry has to divide it up.",
  },
  {
    id: "one-sheet-or-metal", habit: "limits", name: "Mixed up a lone sheet and a metal surface",
    thinking: "Both are flat layers with σ on each square meter, and both formulas contain σ and ε₀. So the 2 in one of them looks like a small detail that's easy to forget.",
    why: [
      "A lone charged sheet sends its field out to both sides, half to each. The surface of a metal can send it only one way, because there's no field inside the metal. So all of it goes outward, and it's twice as strong.",
      "You can see it with a small box through the surface. With a lone sheet the flux leaves through two lids, and with a metal through only one.",
    ],
    fix: "Count the lids that flux really leaves through. Two lids give σ / (2 ε₀), and one lid gives σ / ε₀.",
    always: "Count the lids: two for a lone sheet, one for a metal.",
  },
  {
    id: "balanced-is-steady", habit: "change", name: "Thought balanced means it stays",
    thinking: "Two things cancel exactly there, so it looks like nothing is left that could change anything. Then of course it stays, just like a book on a table.",
    why: [
      "Try standing a pencil on its point. In one exact position all the forces cancel, but nobody can make it stand, because the slightest tilt makes it tilt more. A book on a table is different. If you nudge it, nothing pushes it any farther.",
      "So there are two questions. Do the forces cancel here? And what happens right next to it? The second one decides if something can stay.",
    ],
    fix: "Once you've found the balance, imagine a small nudge and see which way the total push points then.",
    always: "Find the balance, then nudge it in every direction.",
  },
  {
    id: "one-direction", habit: "part", name: "Checked only one direction",
    thinking: "In the direction you looked at, it really does get pushed back. And a drawing on paper has only two directions, so it can look like a perfect trap.",
    why: [
      "A saddle is a valley from front to back, so a marble stays put along that line. From left to right it's a hill, and that's where the marble rolls off.",
      "Space has three directions, and in an empty spot they depend on each other. If a charge is held along some of them, it has to be let go along another, because as much field must leave a little ball around the spot as enters it.",
    ],
    fix: "Test all three directions, one at a time: left and right, forward and back, up and down.",
    always: "Space has three directions, so test all three.",
  },
  {
    id: "atoms-are-solid", habit: "picture", name: "Thought atoms are solid little balls",
    thinking: "In drawings atoms are balls that touch each other, and a piece of gold feels as solid as anything can be. So it makes sense to think an atom is filled all the way through.",
    why: [
      "The gold leaf was more than a thousand atoms thick, and nearly all of the particles went through as if nothing were there. If atoms were solid balls packed without gaps, none of them could have made it.",
      "If an atom were the size of a football stadium, its nucleus would be about the size of a pea in the middle. And that pea has nearly all of the mass and all of the plus charge.",
    ],
    fix: "Picture an atom as a tiny, heavy center with all the plus charge, and a thin cloud of light electrons far around it.",
    always: "An atom is nearly empty, like a stadium with a pea in the middle.",
  },
  {
    id: "metal-blocks-all", habit: "everyday", name: "Thought metal blocks fields like a wall",
    thinking: "A wall keeps light and noise out in both directions, and metal makes a great wall. So it seems like a metal box should stop every field, from inside or outside.",
    why: [
      "The metal doesn't really stop anything. Its charges move until their own field cancels the other one inside the metal. That leaves charges on its faces, and those make fields of their own.",
      "Hang a charge inside a closed box, and the opposite charge gathers on the inner wall. It has to come from somewhere, so the outer face is left with the same charge as the one inside. People outside notice that.",
    ],
    fix: "Don't ask what the metal blocks. Ask where charge gathers on it, then draw a surface and count.",
    always: "Metal doesn't block a field. It moves its charges and cancels it.",
  },
  {
    id: "thickness-protects", habit: "cause", name: "Trusted thickness or rubber",
    thinking: "Rubber gloves protect an electrician, a thick coat keeps out the cold, and a thick wall stops almost anything. So it seems like something thick, or something made of rubber, must be what protects you.",
    why: [
      "Lightning has just crossed a kilometer of air, which is a very good insulator, so two centimeters of rubber under a car won't stop it. And a cage of thin wire protects nearly as well as a box of thick plates.",
      "What matters is that there's metal all around you. Charge can move in it, and since its parts push each other away, it ends up on the outside.",
    ],
    fix: "Ask if there's closed metal all around the place, not how thick it is.",
    always: "What protects you is closed metal all around, not its thickness.",
  },
  {
    id: "charge-stays-put", habit: "everyday", name: "Left charge inside the metal",
    thinking: "When you put something into a thing, it usually goes into the thing, like water into a sponge or heat into a stone. So it seems like extra charge should spread all through the metal, or stay where you put it.",
    why: [
      "The extra charges push each other away, and in a metal nothing keeps them from moving. They run apart until they can't go any farther, and that's at the surface.",
      "Draw a closed surface just under the skin. In a metal at rest there's no field on it, so there's no flux and no extra charge inside. That's true for a solid lump and for a hollow one.",
    ],
    fix: "Put all the extra charge of a metal on its faces. Then draw a surface inside the metal to find out how much is on each face.",
    always: "Extra charge on a metal sits on its faces, never inside the metal.",
  },
  {
    id: "sign-dropped", habit: "direction", name: "Lost a sign or a direction",
    thinking: "Your sizes came from the right place, but a sign got lost or turned around. That happens easily with sheets and boxes, because every side has its own direction and every wall its own sign.",
    why: [
      "Between a plus sheet and a minus sheet the two fields help each other, and outside they work against each other. If you don't draw the arrows, the two cases look the same on paper.",
      "On a metal box one rule keeps the signs straight: the metal as a whole has only the charge it was given. So if one wall takes −5, the other has to have 5 more.",
    ],
    fix: "Draw an arrow for each charge at the place you're looking at, and write a sign in front of every number.",
    always: "Arrows for fields, signs for charges, on every line.",
  },
  {
    id: "powers-of-ten", habit: "units", name: "Lost a power of ten",
    thinking: "You were on the right track, and somewhere a unit slipped. Maybe centimeters or millionths went straight into the formula, or the result was in a different unit from the one the question wants. The number looks fine on paper, and nothing tells you it's a hundred or a thousand times off.",
    why: [
      "The constants in this lesson are made for meters and coulombs. If you put in 2 cm as 2, they treat it as 2 meters, and that far from a wire the field really is a hundred times weaker.",
      "It helps to know some typical sizes. Near rubbed plastic you find thousands of volts per meter, and dry air sparks at 3 million. So if you get 10⁻⁵ or 10¹², something slipped.",
    ],
    fix: "Turn everything into meters and coulombs in the first line, and change the result back only at the very end.",
    always: "Meters and coulombs first, then the formula.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is a real step on the way, and you need it. But it's a number from partway through, and it feels like the answer because it took some work to get there.",
    why: [
      "The problems here go through several steps: the charge inside, the flux, the field, and sometimes a force. Each has its own unit, C, V·m, V/m and N. If your unit isn't the one the question wants, you're still at an earlier step.",
      "Read the last sentence of the question again. You'll often notice that your number answers a different question.",
    ],
    fix: "Say your number together with its unit, and compare that with what the question wants.",
    always: "Say what your number is, then read the question once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put a number in the wrong place",
    thinking: "You had the right numbers and a good idea of what to do, but something got turned around. Maybe a number went on top instead of on the bottom, the whole took the place of the half, you used the inside rule outside, or you got more where there should be less.",
    why: [
      "An extreme case shows it right away. Spread the same charge over a huge plate, and the field has to become tiny. If your formula makes it larger, something is upside down.",
      "It works for distances too. Far from a wire the field has to fade, so if yours grows, check where you put the distance.",
    ],
    fix: "Imagine one number is huge, ask what should happen, and see if your formula agrees.",
    always: "Make one number huge and see if the answer moves the right way.",
  },
];

/** The numbers of the lesson. */
const K = 9e9, E0 = 8.85e-12, WIRE = 1.8e10, e = 1.6e-19, KQ = 1.44e-9;
const nano = (n: number) => (n === 1 ? "10⁻⁹" : `${num(n)} × 10⁻⁹`);
const bil = (n: number) => `${num(n)} ${Math.abs(n) === 1 ? "billionth" : "billionths"} of a coulomb`;
const signed = (n: number) => (n > 0 ? "+" : "") + num(n);
/** "1 billionth", "−1 billionth", "2.5 billionths". */
const amount = (n: number, word: string, write: (x: number) => string = num) => { const t = write(n); return `${t} ${/^[+−]?1$/.test(t) ? word : `${word}s`}`; };
/** A number below the line, in brackets when it has a power of ten. */
const per = (n: number) => (num(n).includes("×") ? `(${num(n)})` : num(n));
const cm = (n: number) => `${num(n)} cm`;
/** "3 − 5 + 2", and "|−4|" is never needed. */
const sum = (qs: readonly number[]) => qs.map((x, i) => (i ? `${x < 0 ? "−" : "+"} ${num(Math.abs(x))}` : num(x))).join(" ");
const add = (qs: readonly number[]) => qs.reduce((a, b) => a + b, 0);
const EPS = "8.85 × 10⁻¹²";

// Proofs. None of these uses Gauss's law: they add up the pushes of the single bits by Coulomb's law.
/** The push of a long wire on one coulomb, from bits seen under every angle. */
const wirePush = (perMeter: number, r: number) => area((t) => (K * perMeter * Math.cos(t)) / r, -Math.PI / 2, Math.PI / 2, 400);
/** The same for a long pipe, made of 360 wires. */
const pipePush = (perMeter: number, R: number, r: number) => {
  let out = 0;
  for (let i = 0; i < 360; i++) { const t = ((i + 0.5) * Math.PI) / 180, [x, y] = [r - R * Math.cos(t), R * Math.sin(t)]; out += ((2 * K * perMeter) / 360) * (x / (x * x + y * y)); }
  return out;
};
/** The push of a wide sheet, from rings seen under every angle. */
const sheetPush = (perArea: number) => area((t) => 2 * Math.PI * K * perArea * Math.sin(t), 0, Math.PI / 2, 400);
/** The push of a ball filled evenly, cut into thin round slices. Works inside and outside: what lies above r pushes down. */
const ballPush = (Q: number, R: number, r: number, slices = 1000) => {
  const slice = (z: number) => { const deep = r - z; return ((1.5 * K * Q) / R ** 3) * (Math.sign(deep) - deep / Math.sqrt(deep * deep + R * R - z * z)); };
  return r < R ? area(slice, -R, r, slices) + area(slice, r, R, slices) : area(slice, -R, R, slices);
};
/** What it costs to bring one coulomb from far away to the skin of such a ball: push times way, with small steps close in. */
const skinVolts = (Q: number, R: number) => area((u) => ballPush(Q, R, R / u, 300) * (R / (u * u)), 0, 1, 100);
/** Two answers to a nudge are known, back as plus. The third follows if as much field goes out through a tiny ball as comes in, patch by patch. */
const thirdAnswer = (a: number, b: number) => solve((c) => {
  let into = 0;
  for (let i = 0; i < 40; i++) for (let j = 0; j < 40; j++) { const u = (2 * i + 1) / 40 - 1, t = ((j + 0.5) * Math.PI) / 20, w = 1 - u * u; into += a * w * Math.cos(t) ** 2 + b * w * Math.sin(t) ** 2 + c * u * u; }
  return into;
}, -40, 40);
/** Lets charge run through the metal of a box, bit by bit, until no flow is left in the metal. Gives what is then on the inner wall and on the outer face. */
const settle = (hanging: number, given: number): [number, number] => {
  let [inner, outer] = [0, given];
  while (Math.abs(hanging + inner) > 0.005) { const bit = 0.01 * Math.sign(hanging + inner); inner -= bit; outer += bit; }
  return [inner, outer];
};

/** Situations for the idea that nothing charged can rest in empty space. */
const floating = fromCases({
  1: [
    (r) => {
      const alike = r.chance(0.6), aside = r.chance(0.5), s = r.pick(["plus", "minus"]), other = s === "plus" ? "minus" : "plus", back = alike !== aside, thing = r.pick(["bead", "drop", "ball"]);
      return {
        question: `A small ${s} ${thing} sits exactly halfway between two equal fixed ${alike ? s : other} charges, free to move any way. You nudge it a little ${aside ? "to the side, away from the line between them" : "along the line, toward one of them"}. What happens?`,
        right: [back ? "It gets pushed back to the middle" : aside ? "It flies off to the side" : "It keeps going toward that charge", alike ? (aside ? "Once it's off the line, both charges push it farther out and nothing pushes it back." : "The charge that's nearer now pushes harder, and that sends it back to the middle.") : aside ? "Once it's off the line, both charges pull it back toward the line." : "The charge that's nearer now pulls harder, so it keeps going that way."],
        wrong: [["It stays where you put it", "The forces cancel only at the exact middle. As soon as it's off that spot, there's a push left over.", "balanced-is-steady"], back ? ["It keeps moving in the same direction", `Draw the arrows at the new place. ${alike ? "The nearer charge pushes harder, and it pushes back." : "Both charges pull it toward themselves, and that brings it back to the line."}`, "sign-dropped"] : ["It gets pushed back to the middle", `Draw the arrows at the new place. ${aside ? "Both now point partly outward, away from the line." : "The nearer charge pulls harder, and it pulls away from the middle."}`, "one-direction"]],
        solution: [`${alike ? "Charges with equal signs push each other apart" : "Charges with opposite signs pull each other together"}. In the exact middle the two forces are equally strong and cancel.`, aside ? `A little to the side, both arrows tilt ${alike ? "outward" : "inward"}. Their parts along the line cancel, and the parts to the side add up.` : "If it moves a little along the line, one charge is nearer and so its force is stronger.", `So the total force points ${back ? "back to the middle" : "away from the middle"}.`],
        sense: `In the other direction, ${aside ? "along the line" : "to the side"}, it's the opposite: there it ${back ? "escapes" : "gets pushed back"}.`,
        because: `The energy says the same thing. In this direction it sits ${back ? "at the bottom of a valley" : "at the top of a hill"}, and anything you let go of moves downhill.`,
      };
    },
    (r) => {
      const [figure, n] = r.pick([["at the corners of a square", "four"], ["in a ring, like the hours of a clock", "twelve"], ["at the corners of a hexagon", "six"], ["at the corners of a triangle with equal sides", "three"]] as const), s = r.pick(["plus", "minus"]);
      return {
        question: `You draw ${n} equal ${s} charges on a sheet of paper, ${figure}, with a small ${s} bead in the center. Wherever you nudge it on the paper, your arrows push it back to the center. Is it trapped?`,
        right: ["No, it escapes up or down, out of the paper", "The field that comes in from all sides in the plane has to go out somewhere, and it goes out in the third direction, which the drawing doesn't show."],
        wrong: [["Yes, it gets pushed back in every direction", "That's true for every direction on the paper. But space has one more, and nothing holds it there.", "one-direction"], ["Yes, because all the forces cancel in the center", "They do cancel there, but that isn't enough to hold it. A pencil on its point is balanced too.", "balanced-is-steady"]],
        solution: ["Draw a tiny ball around the center. There's no other charge in it, so as much field goes out of it as comes in.", "In the plane of the paper the field comes in from all sides.", "So it has to go out above and below, and that's where the bead gets pushed away."],
        sense: "If you put a glass plate on each side, it does stay. But then the glass is holding it, not the charges.",
        because: `Lift the bead a little above the paper. Now all ${n} charges are below it, a bit to the side, and each one pushes it slightly upward. Nothing pushes it down.`,
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), thing = r.pick(["a map of the voltage", "a landscape of the voltage", "a graph of the voltage"]);
      return {
        question: `${who} makes ${thing} in the empty space between some fixed charges and says, "Look, a small valley, lower than everything around it. A plus bead will stay in it." What do you say?`,
        right: ["That's impossible, however you place the charges", "At the bottom of a valley the field would come in from all sides, so there would have to be a minus charge there."],
        wrong: [["It's possible, if there are enough charges around", "The number doesn't matter. Around every empty spot, as much field goes out as comes in.", "one-direction"], ["It's possible, because plus and minus can cancel at a spot", "When they cancel, the ground is level at that one point. But in a valley it also has to rise in every direction.", "balanced-is-steady"]],
        solution: ["In a valley the ground rises in every direction, so a plus bead would be pushed back to the bottom from all sides.", "That means the field comes in through every part of a small ball around the spot, and the flux is negative.", "By Gauss's law there would have to be minus charge at the spot, but we said it was empty."],
        sense: "What you can find are mountain passes, which are valleys in one direction and hills in another.",
        because: "The voltage at an empty point is the average of the voltages on a small ball around it, so it can't be lower than all of them.",
      };
    },
  ],
  2: [
    (r) => {
      const [set, n, way] = r.pick([["the eight corners of a cube", "eight", "through the middle of a face"], ["the centers of the six faces of a cube", "six", "through a corner of the cube"], ["the midpoints of the twelve edges of a cube", "twelve", "through a gap between them"]] as const), s = r.pick(["plus", "minus"]);
      return {
        question: `${capital(n)} equal ${s} charges are fixed at ${set}. You put a small ${s} bead in the center, so all of the charges push it, from all sides. Is this finally a trap?`,
        right: [`No, it escapes ${way}`, "Toward a charge it gets pushed back. But the small ball around the center has no other charge in it, so the field has to go out again in the gaps."],
        wrong: [["Yes, because a charge pushes it back whichever way it goes", "There are gaps between the charges, and the field that comes in elsewhere leaves through them.", "one-direction"], ["Yes, because the pushes cancel by symmetry", "They cancel at the exact center. What matters is what happens one step away from it.", "balanced-is-steady"]],
        solution: ["In the exact center everything cancels by symmetry.", "Draw a small ball around it. There's no other charge in it, so the total flux through it is zero.", "The field comes in from the directions of the charges, so it has to go out between them, and that's where the bead slips away."],
        sense: "If you add more charges, the leaks get smaller and gentler, but they never close.",
        because: "Take it to the extreme, with charge spread evenly over a whole ball. Then the field inside is zero, so nothing holds the bead in any direction.",
      };
    },
    (r) => {
      const grams = r.pick([0.3, 0.5, 1, 2]), thing = r.pick(["hollow ball", "foam ball", "paper ball"]);
      return {
        question: `A plus ball is fixed on a table. You let go of a light plus ${thing} of ${num(grams)} g straight above it, exactly where the push upward equals its weight. No rod guides it. Will it stay there?`,
        right: ["No, because it will slide off to the side", "Up and down it's held, because the push is stronger lower down and weaker higher up. But a little to the side, the push points outward."],
        wrong: [["Yes, because the push and its weight balance", "They do at this one point. But if it moves a little to the side, nothing brings it back.", "balanced-is-steady"], ["Yes, because gravity helps to hold it", "Gravity is the same everywhere around there. It sets the height, but it doesn't push anything back from the side.", "one-direction"]],
        solution: ["Up and down: if it drops a little, the push up gets stronger, and if it rises, the push gets weaker and it sinks again. So in that direction it's steady.", "To the side: the push points away from the lower ball, so now part of it points outward.", "Nothing works against that part, so the ball slides off."],
        sense: "If you put it on an upright rod it does float at that height, because the rod takes care of the sides.",
        because: "Gravity near the ground is the same everywhere, so as much of its field enters a small box at the top as leaves it at the bottom. It adds nothing that could close the leak.",
      };
    },
    (r) => {
      const [plan, thing] = r.pick([["glue lots of charges, plus and minus, onto a stiff plastic star", "star"], ["use a stiff rod with a charge at each end", "rod"], ["use a stiff hollow ball with charges all over it", "ball"]] as const), who = r.pick(PEOPLE);
      return {
        question: `A single charge can't float between fixed charges. So ${who} wants to ${plan} and let that float in the field of the fixed charges, without turning. Does it help?`,
        right: [`No, the whole ${thing} still finds a way out`, "Each of its charges sits at an empty spot in the outside field, so its pushes can't point inward from all sides. Then the sum of all the pushes can't either."],
        wrong: [["Yes, because all the charges can hold each other", "They hold each other through the plastic. That tells you nothing about how the whole thing moves in the outside field.", "part-left-out"], ["Yes, because the pushes and pulls balance", "They can balance at one place. But if you shift it a little, there's some direction in which it gets pushed farther away.", "balanced-is-steady"]],
        solution: [`Shift the whole ${thing} a little. Every one of its charges moves by the same small step.`, "For each charge, the changes in the push for a step right, forward and up add up to zero.", "So they also add up to zero for all of them together. If two directions hold, the third lets go."],
        sense: "The rule carries over from one charge to any number of them because pushes just add.",
        because: "If it were held from all sides, its three numbers would add up to a push back. Then at least one of its charges would have a sum like that too, and we know that for a single charge the sum is zero.",
      };
    },
  ],
  3: [
    (r) => {
      const good = r.pick([["A sensor watches it and keeps adjusting the charges", "The law is about charges that stay as they are. Here they're changed whenever it drifts, a thousand times a second.", "a machine that steers"], ["The outer charges flip their sign quickly, at the right rate", "The way out turns into a way in before the charge gets far. The law is only about fields that stay the same.", "a field that flips"], ["It's minus, and you put it inside a soft cloud of plus charge", "Then the spot isn't empty. The charge of the cloud allows the field to point outward on every side, which pushes a minus charge back in.", "a cloud of the opposite charge"], ["It slides on an upright rod above a charge of the same sign", "The charges hold it up and down, and the rod does the rest.", "a rod"]] as const);
      const bad = r.some([["A computer finds the best places for a thousand fixed charges", "However many there are, the spot is empty, and as much field goes out as comes in.", "one-direction"], ["Metal plates around it, with charges that can shift", "They shift toward it when it comes near and pull it in even more, which makes the slide steeper.", "part-left-out"], ["It's placed so exactly that all the forces cancel to the last digit", "Even then the slightest breath of air moves it off the spot, and it keeps going.", "balanced-is-steady"], ["The charges are made a million times stronger", "Then everything is a million times stronger, including the push out of the trap.", "one-direction"]] as const, 2);
      return {
        question: `Someone wants to hold a charged ${good[2] === "a rod" ? "bead" : r.pick(["bead", "drop of oil", "grain of dust", "atom"])} in place${r.pick(["", ", away from all walls", ", inside an empty glass container"])}. Which of these plans can work?`,
        right: [good[0], good[1]],
        wrong: bad.map((b) => [b[0], b[1], b[2]] as [string, string, string]),
        solution: ["The law says nothing can stay at an empty spot in the field of charges that stay put. It holds even if they can shift, as in a piece of metal, because they only go where they're pulled.", "So check each plan. Is the spot empty? Do the outer charges stay put, or only go where they're pulled? Is there really nothing else helping?", `${capital(good[2])} gets around one of these conditions, so it can work. The other two plans don't.`],
        sense: "Maglev trains and traps for single atoms really use tricks like these.",
        because: "Look at the proof. It needs a small ball that's empty and a field that doesn't change while the thing moves. If you give up one of these, the proof doesn't apply.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["the Moon", "the Earth"], ["Mars", "the Sun"], ["a satellite", "the Earth"], ["Jupiter", "the Sun"]] as const);
      return {
        question: `Gravity follows the inverse square just like electricity, so nothing should be able to stay at rest in it. Why doesn't ${a} fall into ${b}?`,
        right: ["Because it moves, and the law is about things at rest", `It's falling toward ${b} all the time, but it's also moving sideways, so it keeps missing.`],
        wrong: [["Because the law doesn't work for gravity", "It does. In the field of fixed masses, nothing can rest at an empty spot either.", "part-left-out"], [`Because all forces on ${a} cancel`, "They don't. If they did, it would fly off in a straight line.", "balanced-is-steady"]],
        solution: ["The law says there's no steady resting place in empty space, and that's true for gravity too.", `But ${a} isn't at rest. It moves sideways, and the pull bends its path around ${b}.`, "The proof asks which way something at rest gets pushed after a nudge. It says nothing about something that's moving."],
        sense: "This doesn't work for electrons in an atom, because a charge in orbit gives off light and loses its energy.",
        because: `If you stopped ${a} for a moment, it really would fall straight into ${b}. Only its motion saves it.`,
      };
    },
    (r) => {
      const who = r.pick(["In 1904 J. J. Thomson", "Before anybody knew about the nucleus, J. J. Thomson"]);
      return {
        question: `${who} imagined the electrons at rest inside a soft ball of plus charge as large as the atom. Does the rule against charges at rest forbid that?`,
        right: ["No, because an electron in there isn't in an empty spot", "There's charge of the opposite sign all around the electron, so it can be pulled back from every side."],
        wrong: [["Yes, because no charge can ever stay at rest in a field", "At an empty spot it can't. Inside a cloud of the opposite charge it can, and the pull grows evenly, as with a spring.", "part-left-out"], ["Yes, because the electron would fall to the center and stop there", "It could rest at the center, and that's just what Thomson wanted. The rule forbids that only where the spot is empty.", "part-left-out"]],
        solution: ["The rule says that nothing can rest at an empty spot. It comes from Gauss's law, with no charge in the small ball.", "Inside the jelly there's plus charge in every small ball.", "So the pull on an electron can point inward from all sides, and it does, like the pull of a spring.", "The idea itself was fine. It took experiments with thin gold leaf to show that atoms aren't like that."],
        sense: "It's a clever idea that breaks no law and is still wrong. Only an experiment could tell.",
        because: "Inside an evenly filled ball the field is zero at the center and grows in step with the distance. For an electron that makes a valley in all three directions.",
      };
    },
  ],
});

/** Situations with metal boxes. */
const boxes = fromCases({
  1: [
    (r) => {
      const [where, who, rubber] = r.pick([["a car", "the people inside", "The rubber tires keep the current away from the ground"], ["an airplane in flight", "the passengers", "The rubber mats and seats keep the current away"], ["a railway car", "the travelers", "The wood and plastic inside keep the current away"], ["the metal cabin of a cable car", "the people inside", "The rubber floor keeps the current away"]] as const);
      return {
        question: `Lightning strikes ${where}. Why do ${who} usually stay unharmed?`,
        right: ["The current runs along the outside of the closed metal", "Inside closed metal there's practically no field, so nothing drives a current through the people."],
        wrong: [[rubber, "Lightning has just crossed a kilometer of air, so a bit of rubber or plastic won't stop it.", "thickness-protects"], ["The metal is so thick that the lightning can't get through", "It's only a millimeter or two thick, and a cage of wires protects nearly as well.", "thickness-protects"]],
        solution: ["Charges on a metal push each other apart, so they stay on the outer surface.", "That keeps the field in the closed space inside at nearly zero the whole time.", "Without a field, no current flows through anybody in there. It flows around them."],
        sense: "It's still a good idea to keep your hands off the metal parts while it happens.",
        because: "People have tried it. They sit in wire cages while huge sparks strike the bars, and their instruments show nothing.",
      };
    },
    (r) => {
      const [tin, tool, near] = r.pick([["a cookie tin with its lid on", "a tiny voltmeter", "a charged balloon"], ["a closed metal box", "a sensitive field meter", "a strongly charged ball"], ["a closed steel cabinet", "a field meter on a thread", "a charged plastic plate"]] as const);
      return {
        question: `There's ${tool} in ${tin}, which isn't connected to anything. Someone brings ${near} close to it from outside. How much of the new field gets inside?`,
        right: ["None, because the charges in the metal cancel it", "The charges in the metal shift until their field cancels the outside one, both in the metal and in the hole."],
        wrong: [["Only a part of it, because the metal holds back the rest", "Metal isn't a filter that lets part of the field through. Its charges move until nothing is left.", "thickness-protects"], ["All of it, because the metal isn't grounded", "Grounding matters when the charge hangs inside and you're outside. An empty hole is shielded without it.", "part-left-out"]],
        solution: ["The new field pushes on the free charges in the metal, and they shift.", "They stop only when there's no field left in the metal.", "Then there's none in the hole either. A field there would need plus and minus on the walls, and a loop back through the metal would give free energy."],
        sense: "That's why delicate electronics are put in metal cases.",
        because: "There's no charge at all on the inner wall. A person inside couldn't even find out if there's something outside.",
      };
    },
    (r) => {
      const [lump, n] = r.pick([["a solid copper ball", 5], ["a block of aluminum", 8], ["a steel cannonball", 12], ["a gold ring", 1], ["a thick brass doorknob", 3]] as const);
      return {
        question: `You give ${lump} an extra charge of ${bil(n)}. Where is this charge a moment later?`,
        right: ["In a very thin layer on its surface", "The extra charges push each other away, and they stop only where they can't go any farther."],
        wrong: [["Spread evenly through all of the metal", "Then there would be a field inside, and it would drive the charges outward until there were none left in there.", "charge-stays-put"], ["At the place where you touched it", "On plastic it would stay there. In a metal nothing holds it, so it spreads out right away.", "charge-stays-put"]],
        solution: ["Extra charges of one kind push each other apart, and in a metal they can move.", "They come to rest when there's no field left inside.", "Then there's no flux through a surface drawn just under the skin, so there's no extra charge inside it. All of it is on the outside."],
        sense: "This takes far less than a billionth of a second.",
        because: "Hollow out the metal and charge it again. If some charge had been inside before, the hollow piece would act differently from the solid one, and it doesn't.",
      };
    },
  ],
  2: [
    (r) => {
      const q = r.int(2, 9), s = r.pick([1, -1]), box = r.pick(["metal box", "tin can", "hollow metal ball"]);
      return {
        question: `A bead with ${amount(s * q, "billionth", signed)} of a coulomb hangs inside a closed neutral ${box}. Now you connect the outside of the metal to the ground with a wire for a moment. What changes?`,
        right: [`Only the ${signed(s * q)} on the outer face runs off to the ground`, "The field outside disappears with it. The inner wall keeps its charge, because the bead attracts it."],
        wrong: [["Nothing, because a neutral box has no field outside anyway", `It does have one. The inner wall has taken ${num(-s * q)}, so ${signed(s * q)} is on the outer face and makes a field.`, "metal-blocks-all"], ["All the charge in and on it runs off, even the bead's", "The bead hangs on a thread and touches nothing. And its charge holds the opposite charge on the inner wall.", "part-left-out"]],
        solution: [`Before: ${num(-s * q)} on the inner wall and ${signed(s * q)} on the outer face, with a field outside.`, "The Earth is so large that it takes up the outer charge without changing its voltage.", `After: the metal keeps ${num(-s * q)} on its inner wall. Together with the bead that adds up to zero, so there's no field outside.`],
        sense: "So to shield the world from a charge inside, you have to ground the box.",
        because: "Now draw a surface around the whole box. It contains the bead and the inner wall, which add up to zero, so there's no flux out of it.",
      };
    },
    (r) => {
      const q = r.int(2, 9), [can, it] = r.pick([["a deep metal can", "can"], ["a nearly closed metal bucket", "bucket"], ["a hollow metal ball with a small hole", "hollow ball"]] as const);
      return {
        question: `A metal bead with +${q} billionths of a coulomb is lowered into ${can}. The ${it} is neutral and stands on glass. The bead touches its inner wall and is pulled out again. How much charge does the bead have now?`,
        right: [`None, because the ${it} has taken all of it`, "It has moved to the outer face. While the bead touches the wall it's part of the inside of the metal, and no extra charge can stay there."],
        wrong: [["Half of it, because the two have shared it", "Two equal balls would share it if they touched. But here the bead is inside, and no extra charge stays inside a metal.", "part-left-out"], [`Still +${q}, because it was only in there for a moment`, "A billionth of a second is enough. As soon as they touch, the charge runs to the outside.", "charge-stays-put"]],
        solution: [`When they touch, the bead and the ${it} are one piece of metal.`, "Extra charge on a metal sits on its outer surface, and the bead is now part of the inner one.", `So its charge goes to the outer face of the ${it}, all ${q} billionths, and the bead comes out empty.`],
        sense: "You can do this again and again with a freshly charged bead. That's how some machines build up a huge charge on a hollow dome.",
        because: `Before they touch, the inner wall has −${q} and the outer face +${q}. The bead and the wall then cancel each other exactly, and the +${q} on the outside is what's left.`,
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), box = r.pick(["metal ball", "round metal tin"]), way = r.pick(["from one side of the hole to the other", "around in a circle", "up and down"]);
      return {
        question: `A charged bead hangs inside a closed, neutral, hollow ${box} that isn't grounded. ${who} stands outside with a sensitive field meter while the bead inside is moved slowly ${way}. What does the meter show?`,
        right: ["A field that stays the same wherever the bead is", "The charge on the outer face makes this field, and it spreads out as if there were no hole in the metal."],
        wrong: [["A field that gets stronger when the bead comes closer", "The metal in between has no field in it, so nothing can tell the outer face where the bead is.", "part-left-out"], ["Nothing at all, because the metal blocks the field", "The inner wall takes the opposite charge from the rest of the metal. That leaves the outer face with as much charge as the bead has, and it makes a field.", "metal-blocks-all"]],
        solution: ["The opposite charge gathers on the inner wall. It follows the bead around and crowds together where the bead is close.", "Past that wall, in the metal, there's no field anymore.", "So nothing pushes on the charges on the outer face, however the bead moves. They stay where they are, and the field outside stays the same."],
        sense: "The meter can tell you how much charge is in the box, but never where it is.",
        because: "Compare two positions of the bead. The metal has no field in either case, and the same total charge sits on the same outer shape, so the field outside has to be the same.",
      };
    },
  ],
  3: [
    (r) => {
      const a = r.int(2, 9), b = r.not(-9, 9, [0, a, -a]), lump = r.pick(["A block of copper", "A lump of aluminum", "A steel ball"]);
      return {
        question: `${lump} has two separate closed holes in it. A bead with +${a} hangs in one of them, and a bead with ${amount(b, "billionth", signed)} of a coulomb in the other. The metal as a whole is neutral. Do the two beads push or pull on each other?`,
        right: [`No, neither one feels the other. The field outside is that of ${signed(a + b)}`, "Each hole has its own wall with the opposite charge, and between the holes there's metal without a field."],
        wrong: [[`Yes, ${b > 0 ? "they push each other apart" : "they attract each other"} as usual`, `The ${b > 0 ? "push" : "pull"} between them is still there. But the charges on the walls add pushes and pulls of their own, and the total from the other hole is zero.`, "part-left-out"], ["No, and there's no field outside either, because metal blocks fields", `The walls have taken ${signed(-a)} and ${signed(-b)}, so the neutral metal is left with ${signed(a + b)} on its outer face.`, "metal-blocks-all"]],
        solution: [`Draw a surface in the metal around each hole. There's no flux through it, so the first wall has −${a} and the second ${signed(-b)}.`, "Together, a bead and its wall make no field beyond the wall, so nothing gets from one hole to the other.", `The metal is neutral, so its outer face has ${a} ${b < 0 ? "−" : "+"} ${Math.abs(b)} = ${num(a + b)}, and that makes the field outside.`],
        sense: "A hole in a metal is a small world of its own.",
        because: `If you take the second bead out of its hole, nothing changes in the first one, because the metal around it has no field before or after.`,
      };
    },
    (r) => {
      const box = r.pick(["tin", "box", "can"]), grounded = r.chance(0.5);
      return {
        question: `A charged bead hangs inside a closed ${grounded ? "metal" : "neutral metal"} ${box}${grounded ? " that's connected to the ground" : " that isn't connected to anything"}. A second charged ball hangs outside, near the ${box}. Which of the two is affected by the other one's charge?`,
        right: grounded ? ["Neither of them, because the box shields in both directions", "The hole is shielded from outside, and the charge that would reveal the bead has run off to the ground."] : ["Only the ball outside, because the outer face is charged", "The hole is shielded. But the outer face carries the same charge as the bead, and it pushes or pulls on the ball."],
        wrong: [grounded ? ["Only the ball outside, because a box can't shield the world from what's inside it", "That would be right without the ground. But here the charge of the outer face can run off.", "part-left-out"] : ["Neither of them, because metal blocks fields both ways", "It does shield the hole. But outside, the charge on the outer face is still there.", "metal-blocks-all"], ["Both of them, because every push comes with a push back", "That law holds, but here the partners are different. Each of the two charges pushes on the metal, and the metal pushes back.", "part-left-out"]],
        solution: ["In the hole there's only the field of the bead and the inner wall. Nothing from outside gets in.", grounded ? "The inner wall has the opposite charge of the bead. The charge that would be left on the outer face goes to the ground." : "The inner wall has the opposite charge of the bead, so the outer face is left with the same charge as the bead.", grounded ? "The ball outside still draws some charge from the ground onto the metal and gets pulled a little, but that would happen without the bead too." : "This charge acts on the ball outside, so the ball does feel that there's a charge in the box."],
        sense: "To shield both ways you need the metal and the ground.",
        because: grounded ? "If you take the bead out and let the metal settle again, nothing at all changes outside. So the ball outside can't feel it." : "If you take the bead away with its charge, the field at the ball changes. If you take the ball away, nothing changes in the hole.",
      };
    },
    (r) => {
      const shell = r.pick(["ball", "globe"]), near = r.pick(["a strongly charged rod", "a charged metal ball", "another charged ball"]);
      return {
        question: `There's no field inside an evenly charged hollow plastic ${shell}. Now someone brings ${near} close to it from outside. Is there still no field inside, as there would be with a metal ${shell}?`,
        right: ["No, the field of the new charge goes right through", "The charges in plastic can't move. Their own fields still cancel inside, but nothing cancels the new one."],
        wrong: [["Yes, there's never a field inside a charged hollow ball", "There's never one from its own charge, if that's spread evenly. A field from somewhere else is a different matter.", "part-left-out"], ["Yes, because there's still no charge inside", "That makes the total flux zero. But a field can go in on one side and out on the other.", "flow-is-field"]],
        solution: ["Fields add. The even charge on the plastic makes no field inside, before or after.", "The new charge makes its own field everywhere, including inside.", "On a metal the charges would shift until they canceled it. On plastic they're stuck, so the new field stays."],
        sense: "So what shields you isn't the charge on a box, but charge that's free to move.",
        because: "You can see it even with uncharged plastic. A charged comb picks up bits of paper right through the wall of a plastic box.",
      };
    },
    (r) => {
      const hole = r.pick(["A lump of metal has an empty hole inside", "There's an empty hole inside a thick metal ball", "A metal box is closed and empty"]);
      return {
        question: `${hole}. A surface drawn in the metal around it shows that the charges on the inner wall add up to zero. Could there be plus on one side of the wall and minus on the other, with a field between them?`,
        right: ["No, because a charge carried around would gain energy", "If you carried it through the hole and back through the metal, it would gain energy on every trip. Gauss's law alone allows that. But the second rule, that the field of charges at rest never runs around in circles, forbids it."],
        wrong: [["Yes, because only their sum has to be zero", "That's all Gauss's law says. But there's a second rule, about round trips.", "part-left-out"], ["No, because there's never any charge on a metal wall", "There can be. If a bead hangs in the hole, the wall has exactly the opposite charge. Only an empty hole has none.", "part-left-out"]],
        solution: ["Suppose there were plus here and minus there. Then a field line would run through the hole from plus to minus.", "Carry a charge along it, and come back through the metal, where there's no field.", "You gain energy on the first part and pay nothing on the second, and you could repeat that forever.", "The field of charges at rest can't do this, so there's no charge on the wall of an empty hole."],
        sense: "This is the step that makes a metal box a perfect shield.",
        because: "You can also say it with the voltage. It would have to drop along the line, but both ends are on the same metal, at one voltage, and that's a contradiction.",
      };
    },
  ],
});

const ideas: Idea[] = [
  {
    id: "thinning-out", name: "How a field thins out",
    spot: "You know the field at one distance and want it at another. Or the question is why some fields fade and others don't.",
    teach: [
      "Picture water that flies straight on without falling. Start with a small sprinkler head that sprays in every direction. At twice the distance the same water is spread over a ball with four times the area, so you get only a quarter as wet. That's a point charge.",
      "Now take a long hose with holes all along it. The water can only go out to the sides, so picture a can around the hose. At twice the distance the can is twice as big around but no longer than before, so you get half as wet. That's a long wire.",
      "Last, imagine a ceiling full of nozzles. All the water goes straight down and has no room to spread, so you get just as wet lying on the floor as standing right under the nozzles. That's a wide sheet. In all three cases the field times the area stays the same. What differs is how the area grows: as r², as r, or not at all.",
    ],
    see: {
      demo: { plot: "shapes" },
      guess: "All three fields start at 1. Guess how much is left of each at 5 times the distance, then set the slider to 5.",
      saw: "The point's field is down to 0.040 and the wire's to 0.200, while the sheet's hasn't changed. That's a twenty-fifth, a fifth, and everything, because the areas grow as r², as r, and not at all.",
    },
    plan: [
      "Name the shape: a point or a ball, a long wire or pipe, or a wide sheet.",
      "Think of the area the flux has to cross, and say how it grows: as r², as r, or not at all.",
      "Find out how many times farther away you are. The field gets weaker by the same factor by which the area grows.",
      "Check that the wire or sheet is really long or wide enough. From far away even a rod looks like a point.",
    ],
    say: {
      ask: "At twice the distance, the field of a point charge drops to a quarter, but the field of a long wire only to a half. Why are they different?",
      points: ["Farther out, the same flux has to cross a larger area", "From a point it spreads in every direction, and the area grows as r²", "From a wire it spreads only sideways, and the area grows as r", "The field is the flux divided by the area"],
      model: "In both cases all of the flux has to get through, however far out I look. From a point it spreads in every direction, and a ball twice as wide has four times the area. From a long wire it can only go sideways, and a can twice as wide has only twice the area. The field is the flux divided by the area, so one drops to a quarter and the other to a half.",
    },
    step: "Why a wire fades more slowly",
    before: { lesson: "electrostatics", what: "the flux through a ball around a charge, which doesn't depend on the size of the ball" },
    make: (r, level): Made | null => {
      /** Things of each shape, and the most they can hold without a spark: billionths of a coulomb, on each meter for a wire. */
      const SHAPES = [["point", [["a small charged bead", 10], ["a tiny charged drop", 0.1], ["a small charged ball", 100]]], ["wire", [["a very long charged wire", 500], ["a long straight charged thread", 50], ["the bare wire of a long power line", 1000]]], ["sheet", [["a very wide charged sheet of plastic", 1e9], ["a huge charged wall", 1e9], ["a very large flat charged foil", 1e9]]]] as const;
      /** The things that can make this field at this distance in cm. */
      const holding = (shape: 0 | 1 | 2, field: number, away: number) => SHAPES[shape][1].filter(([, most]) => (shape === 0 ? (field * (away / 100) ** 2) / 9 : shape === 1 ? (field * away) / 100 / 18 : 0) <= most).map(([name]) => name);
      if (level === 1) {
        const which = r.pick([0, 0, 1, 1, 2] as const), shape = SHAPES[which][0], pow = shape === "point" ? 2 : shape === "wire" ? 1 : 0, back = r.chance(0.35), k = r.pick([2, 3, 4, 5, 6, 10]), near = r.pick([1, 2, 3, 5, 10, 20]), far = near * k, E1 = r.pick([90, 180, 360, 720, 900, 1200, 1800, 3600, 7200]) * (back ? 1 : k > 5 ? 10 : 1);
        const E2 = back ? E1 * k ** pow : E1 / k ** pow, area2 = pow === 2 ? `${k}² = ${k * k}` : `${k}`, at = (p: number) => (back ? E1 * k ** p : E1 / k ** p), sign = back ? "×" : "/";
        const names = holding(which, E1, back ? far : near);
        if (E2 > 60000 || !names.length) return null;
        const name = r.pick(names);
        const flip = back ? E1 / k ** pow : E1 * k ** pow;
        const wrong = [
          ...(pow !== 2 ? [{ value: at(2), mistake: "square-for-all", why: `You used the inverse square, which is the rule for a point. From ${pow ? "a long wire the flux spreads only sideways" : "a wide sheet the flux doesn't spread at all"}.`, work: [`${num(E1)} ${sign} ${k}² = ${num(at(2))}`] }] : []),
          ...(pow !== 1 ? [{ value: at(1), mistake: "grows-evenly", why: pow ? "You let it change in step with the distance. But from a point the flux spreads over a ball, and that area grows with the square." : "You let it change in step with the distance. But from a wide sheet the flux goes straight out and doesn't thin out at all.", work: [`${num(E1)} ${sign} ${k} = ${num(at(1))}`] }] : []),
          ...(pow ? [{ value: flip, mistake: "upside-down", why: back ? "You made it weaker. But this place is closer, and closer in the flux is more crowded." : "You made it stronger. But this place is farther away, where the flux has more room.", work: [`${num(E1)} ${back ? "/" : "×"} ${num(k ** pow)} = ${num(flip)}`] }] : []),
        ];
        return {
          question: `The field ${cm(back ? far : near)} from ${name} is ${num(E1)} V/m. How strong is it at ${cm(back ? near : far)}?`,
          right: { value: E2, why: pow === 0 ? "The flux of a wide sheet goes straight out and has no room to spread, so the field is the same at both places." : `The area for the flux is ${area2} times ${back ? "smaller" : "larger"}, so ${num(E1)} ${sign} ${num(k ** pow)} = ${num(E2)} V/m.` },
          wrong,
          typed: { unit: "V/m", hint: "Which shape is it? The same flux has to cross some area at each distance. How does that area grow?" },
          solution: [
            shape === "point" ? "From a point the flux spreads in every direction, over a ball. The area of a ball goes as the square of the distance." : shape === "wire" ? "From a long wire the flux goes only sideways, through a can around it. The curved side of the can grows in step with the distance." : "From a wide sheet the flux goes straight out on both sides, so the same amount crosses each square meter, near or far.",
            pow === 0 ? "So the distance doesn't matter, as long as the sheet is much wider than that." : `The second place is ${k} times ${back ? "closer" : "farther away"}, so the area is ${area2} times ${back ? "smaller" : "larger"} and the field is ${num(k ** pow)} times ${back ? "stronger" : "weaker"}.`,
            pow === 0 ? `The field is still ${num(E1)} V/m.` : `${num(E1)} ${sign} ${num(k ** pow)} = ${num(E2)} V/m.`,
          ],
          sense: pow === 0 ? "It starts to fade only when you're so far away that you notice the edges." : pow === 1 ? "The field of a point would have changed much more, and the field of a wide sheet not at all." : "Of the three shapes, this one's field changes fastest with distance, because its flux has the most room.",
          proof: () => { const unit = (d: number) => (shape === "point" ? K / (d * d) : shape === "wire" ? wirePush(1, d) : sheetPush(1)); return (E1 * unit(back ? near : far)) / unit(back ? far : near); },
        };
      }
      if (level === 2) {
        if (r.chance(0.15)) {
          const k = r.pick([2, 3, 4, 5]), m = r.pick([2, 3, 4, 5].filter((x) => x !== k)), d0 = r.pick([1, 2, 3, 4, 5]), d1 = d0 * k, d2 = d1 * m, E = 10 * r.int(6, 90);
          return {
            question: `Something is hidden behind a curtain: a small charged ball, a long charged wire or a wide charged sheet. At ${cm(d0)} from it you measure ${num(E)} V/m, and at ${cm(d1)} you measure ${num(E)} V/m again. What will you measure at ${cm(d2)}?`,
            right: { value: E, why: `At ${k} times the distance the field is just as strong. Only a wide sheet does that, because its flux has no room to spread. So at ${cm(d2)} it's still ${num(E)} V/m.` },
            wrong: [
              { value: E / m, why: "You let it fall in step with the distance. But it didn't fall at all from the first place to the second.", mistake: "grows-evenly", work: [`${num(E)} / ${m} = ${num(E / m)}`] },
              { value: E / m ** 2, why: "You used the inverse square. But the two readings are equal, so nothing is thinning out here.", mistake: "square-for-all", work: [`${num(E)} / ${m}² = ${num(E / m ** 2)}`] },
            ],
            typed: { unit: "V/m", hint: "Compare the first two readings. How many times farther is the second, and how many times weaker? That tells you the shape." },
            solution: [`The second place is ${k} times farther away than the first, and the field is the same.`, "Around a ball or a wire the flux would have spread and the field would be weaker. Here the same flux crosses each square meter, so it's a wide sheet.", `Then going ${m} times farther still changes nothing, and it's ${num(E)} V/m.`],
            sense: "This holds as long as the sheet is much wider than your distance from it. Far enough away, it fades like everything else.",
            // Another way: a round sheet 200 m across, added up ring by ring at both places.
            proof: () => { const at = (d: number) => area((t) => Math.sin(t), 0, Math.atan(1e4 / d), 4000); return (E * at(d2)) / at(d1); },
          };
        }
        const pow = r.pick([1, 2]), k = r.pick([2, 3, 4, 5]), d0 = r.pick([1, 2, 3, 4, 5, 8, 10]), base = r.pick([10, 20, 30, 40, 50, 80, 100]) * k ** pow, d1 = d0 * k, E1 = base, E0b = base * k ** pow;
        const names = holding(pow === 2 ? 0 : 1, E1, d1);
        if (!names.length) return null;
        if (r.chance(0.5)) {
          const m = r.pick([2, 3, 4, 5].filter((x) => x !== k)), d2 = d1 * m, E2 = E1 / m ** pow;
          return {
            question: `Something is hidden behind a curtain: a small charged ball, a long charged wire or a wide charged sheet. At ${cm(d0)} from it you measure ${num(E0b)} V/m, and at ${cm(d1)} you measure ${num(E1)} V/m. What will you measure at ${cm(d2)}?`,
            right: { value: E2, why: `At ${k} times the distance the field is ${num(k ** pow)} times weaker, so it's ${pow === 2 ? "a small ball, with the inverse square" : "a long wire, with 1/r"}. Going ${m} times farther again makes it ${num(m ** pow)} times weaker: ${num(E2)} V/m.` },
            wrong: [
              pow === 1
                ? { value: E1 / m ** 2, why: `You used the inverse square. But look at the two readings: ${k} times farther, and only ${k} times weaker.`, mistake: "square-for-all", work: [`${num(E1)} / ${m}² = ${num(E1 / m ** 2)}`] }
                : { value: E1 / m, why: `You let it change in step with the distance. But from the first reading to the second it got ${k * k} times weaker, not ${k} times.`, mistake: "grows-evenly", work: [`${num(E1)} / ${m} = ${num(E1 / m)}`] },
              { value: E1 / k ** pow, why: `You divided by the factor between the first two readings. But the last step is ${m} times farther, not ${k} times.`, mistake: "part-left-out", work: [`${num(E0b)}, ${num(E1)}, ${num(E1 / k ** pow)}`] },
              { value: E1, why: "That would be right for a wide sheet, but then the first two readings would have been equal.", mistake: "part-left-out", work: [`Still ${num(E1)}`] },
            ],
            typed: { unit: "V/m", hint: "Compare the first two readings. How many times farther is the second, and how many times weaker? That tells you the shape." },
            solution: [`The second place is ${k} times farther away than the first, and the field is ${num(E0b)} / ${num(E1)} = ${num(k ** pow)} times weaker.`, pow === 2 ? `${k * k} is ${k}², so the flux spreads over balls, and it's a small ball.` : `It's ${k} times farther and ${k} times weaker, so the flux spreads over cans, and it's a long wire.`, `The third place is ${d2} / ${d1} = ${m} times farther away than the second, so the field is ${num(m ** pow)} times weaker: ${num(E1)} / ${num(m ** pow)} = ${num(E2)} V/m.`],
            sense: "Two readings tell you the shape of something you can't see. Geologists do much the same with gravity. How quickly the pull changes from place to place tells them how deep a lump of ore lies.",
            proof: () => { const u = (d: number, p: number) => (p === 1 ? wirePush(1, d) : K / (d * d)), p = Math.abs(u(d0, 1) / u(d1, 1) - E0b / E1) < 0.01 ? 1 : 2; return (E1 * u(d2, p)) / u(d1, p); },
          };
        }
        const name = r.pick(names), root = Math.sqrt(k);
        return {
          question: `The field ${cm(d0)} from ${name} is ${num(E0b)} V/m. How far away do you have to be for it to be ${num(E1)} V/m?`,
          right: { value: d1, why: `It has to be ${num(k ** pow)} times weaker. ${pow === 2 ? `The field goes as 1/r², so the distance has to be √${k * k} = ${k} times as large` : `Around a wire the field goes as 1/r, so the distance also has to be ${k} times as large`}: ${d1} cm.` },
          wrong: [
            pow === 2 ? { value: d0 * k * k, why: `You let the distance grow in step. But at ${k * k} times the distance the field would be ${k ** 4} times weaker.`, mistake: "grows-evenly", work: [`${num(E0b)} / ${num(E1)} = ${k * k}`, `${d0} × ${k * k} = ${num(d0 * k * k)} cm`] } : { value: d0 * root, why: "You took the root, as you would for a point charge. Around a long wire the field goes as 1/r, without a square.", mistake: "square-for-all", work: [`√${k} = ${num(root)}`, `${d0} × ${num(root)} = ${num(d0 * root)} cm`] },
            { value: d0 / k, why: "You went closer, but there the field gets stronger, not weaker.", mistake: "upside-down", work: [`${d0} / ${k} = ${num(d0 / k)} cm`] },
            { value: k, why: `${k} is how many times farther away you have to be. The question wants the distance.`, mistake: "stopped-early", work: [pow === 2 ? `√${k * k} = ${k}` : `${num(E0b)} / ${num(E1)} = ${k}`] },
          ],
          typed: { unit: "cm", hint: `By what factor does the field have to get weaker? And how does the field of ${pow === 2 ? "a point" : "a long wire"} depend on the distance?` },
          solution: [`The field has to get ${num(E0b)} / ${num(E1)} = ${num(k ** pow)} times weaker.`, pow === 2 ? `The field of a point goes as 1/r². So r² has to be ${k * k} times as large, and r ${k} times.` : `The field of a long wire goes as 1/r, so r has to be ${k} times as large.`, `${d0} × ${k} = ${d1} cm.`],
          sense: pow === 2 ? "The field around a point fades quickly, so going out a little does a lot." : "The field around a wire fades slowly, so you have to go far.",
          proof: () => solve((d) => (pow === 2 ? K / (d * d) : wirePush(1, d)) / (pow === 2 ? K / (d0 * d0) : wirePush(1, d0)) - E1 / E0b, d0 / 50, d0 * 500),
        };
      }
      if (r.chance(0.55)) {
        const L = r.pick([1, 2, 3, 4, 5]), near = r.pick([2, 3, 4, 5]), R = r.pick([20, 30, 40, 50]), E1 = r.pick([1800, 3600, 5400, 7200, 9000, 18000]), Ew = (E1 * near) / 100, Efar = (Ew * L) / (2 * R * R), lam = Ew / WIRE;
        if (near / 100 > L / 20 || R < 6 * L) return null;
        const name = r.pick(["straight plastic rod", "glass tube", "thin bamboo cane", "plastic curtain rod"]), it = name.split(" ").pop();
        return {
          question: `A ${name} is ${L} m long and evenly charged. Halfway along it, ${cm(near)} from its center line, the field is ${num(E1)} V/m, just as it would be for a very long wire. How strong is its field ${R} m away, straight out from its middle? Use 1/(2π ε₀) = 1.8 × 10¹⁰ and k = 9 × 10⁹.`,
          right: { value: Efar, why: `Close up it's a wire: λ = ${num(E1)} × ${num(near / 100)} / (1.8 × 10¹⁰) = ${num(lam)} C/m. From ${R} m it's a point with ${num(lam * L)} C, and k Q / r² = ${num(Efar)} V/m.` },
          wrong: [
            { value: Ew / R, why: `You kept the rule for a long wire. But from ${R} m away the ${it} is short, and its flux spreads in every direction.`, mistake: "grows-evenly", work: [`${num(E1)} × ${num(near / 100)} / ${R} = ${num(Ew / R)}`] },
            { value: E1 * (near / 100 / R) ** 2, why: `You used the inverse square all the way from ${cm(near)}. It doesn't hold yet that close to the ${it}.`, mistake: "square-for-all", work: [`${num(E1)} × (${num(near / 100)} / ${R})² = ${num(E1 * (near / 100 / R) ** 2)}`] },
            { value: Efar / L, why: `You used the charge of just one meter in the last step. The ${it} is ${L} m long.`, mistake: "part-left-out", work: [`9 × 10⁹ × ${num(lam)} / ${R}² = ${num(Efar / L)}`] },
          ],
          typed: { unit: "V/m", hint: "Close up it's a long wire, and that tells you the charge on each meter. From far away it's a point with all of that charge." },
          solution: [
            `Close to its middle the ends are relatively far away, so the ${it} acts like a long wire: E = 1.8 × 10¹⁰ × λ / r.`,
            `So λ = ${num(E1)} × ${num(near / 100)} / (1.8 × 10¹⁰) = ${num(lam)} C on each meter.`,
            `Over ${L} m that makes Q = ${num(lam * L)} C.`,
            `From ${R} m away the ${it} looks small, like a point: E = 9 × 10⁹ × ${num(lam * L)} / ${R}² = ${num(Efar)} V/m.`,
          ],
          sense: "So a charge can act like one shape from nearby and another from far away. From far enough, every charge looks like a dot.",
          // Another way: add up the pushes of all the short bits of the rod, at both places.
          proof: () => { const at = (d: number) => area((t) => (K * Math.cos(t)) / d, -Math.atan(L / 2 / d), Math.atan(L / 2 / d), 400); return (E1 * at(R)) / at(near / 100); },
        };
      }
      const w = r.pick([20, 30, 40, 50]), R = r.pick([5, 8, 10, 12, 15]), E1 = r.pick([1000, 2000, 5000, 10000, 20000, 50000]), A = Math.PI * (w / 100) ** 2, sigma = 2 * E0 * E1, Q = sigma * A, far = (K * Q) / (R * R);
      if (R < (12 * w) / 100) return null;
      return {
        question: `A thin round plastic disk with a radius of ${cm(w)} is evenly charged on both sides. The field 1 mm from its middle is ${num(E1)} V/m. How strong is the field ${R} m away, straight out from its middle? Use k = 9 × 10⁹ and ε₀ = ${EPS}.`,
        right: { value: far, why: `Close up it's a wide sheet: σ = 2 ε₀ E = ${num(sigma)} C/m². The disk has ${num(A)} m², so Q = ${num(Q)} C. From ${R} m it's a point: k Q / r² = ${num(far)} V/m.` },
        wrong: [
          { value: E1, why: `The field of a sheet stays the same only while you're close compared with its size. From ${R} m the disk is a dot.`, mistake: "part-left-out", work: ["There's no distance in σ / (2 ε₀), so no change"] },
          { value: far / 2, why: "You used σ = ε₀ E, which is for the surface of a metal. A lone sheet sends its field out to both sides, so there's a 2.", mistake: "one-sheet-or-metal", work: [`σ = ${EPS} × ${num(E1)} = ${num(sigma / 2)}`, `k σ × area / r² = ${num(far / 2)}`] },
          { value: E1 * (0.001 / R) ** 2, why: "You used the inverse square all the way from 1 mm. But that close to the disk the field hardly changes at all.", mistake: "square-for-all", work: [`${num(E1)} × (0.001 / ${R})² = ${num(E1 * (0.001 / R) ** 2)}`] },
        ],
        typed: { unit: "V/m", hint: "From 1 mm the disk is a wide sheet, and that gives you σ. From far away it's a point with all of its charge." },
        solution: [
          `From 1 mm the disk is practically endless: E = σ / (2 ε₀), so σ = 2 × ${EPS} × ${num(E1)} = ${num(sigma)} C on each square meter, counting both sides together.`,
          `Its area is π × ${num(w / 100)}² = ${num(A)} m², so it carries Q = ${num(Q)} C.`,
          `From ${R} m away it's like a point: E = 9 × 10⁹ × ${num(Q)} / ${R}² = ${num(far)} V/m.`,
        ],
        sense: "In between, the field changes gradually from one rule to the other. There's no sharp line.",
        // Another way: add up the rings of the disk, at both places.
        proof: () => { const a = w / 100, at = (d: number) => area((t) => Math.sin(t), 0, Math.atan(a / d), 4000); return (E1 * at(R)) / at(0.001); },
      };
    },
  },
  {
    id: "surface-that-fits", name: "Draw a surface that matches, and count",
    spot: "You have a long wire, a pipe, a wide sheet or several of them, with the charge on each meter or square meter, and you want the field.",
    teach: [
      "Let's do it once with plain numbers. A long wire has one billionth of a coulomb on every meter. By Gauss's law, each meter sends out a flux of 10⁻⁹ / (8.85 × 10⁻¹²) = 113 V·m. That's a fixed amount, like the water from one meter of a leaky hose.",
      "Now put a can around one meter of the wire, with a radius of 2 cm. By symmetry the flux goes evenly through its curved side, which is 2π × 0.02 = 0.126 m around and 1 m long, so it has 0.126 m². Divide up the flux, and 113 / 0.126 is about 900 V/m. That's the field, and you always get it from the law in this way.",
      "The can was a good choice because the field is the same all over its curved side and runs along its flat ends without crossing them. For a sheet, use a box that sticks through it, and half of the flux leaves through each of the two lids. If there are several wires or sheets, do each one alone and add the arrows.",
    ],
    see: {
      demo: { plot: "twosheets" },
      guess: "Give the left sheet a charge of 2 and the right one −1. Before you look, work out the field in the three regions. Take half of each charge, with the right direction, and add.",
      saw: "It's −0.50 on the left, 1.50 between them and 0.50 on the right, in units of σ/ε₀. Between the sheets the two arrows point the same way. Outside they point opposite ways, and the stronger sheet wins.",
    },
    plan: [
      "Use the shape to work out which way the field has to point.",
      "Draw a surface through your point where the field is equally strong all over, or runs along it without crossing.",
      "Count the charge inside and divide by ε₀, which gives you the flux.",
      "Divide the flux by the area it really leaves through.",
      "With several wires, pipes or sheets, do each one alone, then add them with their directions.",
    ],
    say: {
      ask: "Why can you ignore all the charge on the rest of a long wire and count only the piece inside your can?",
      points: ["The rest of the wire does make a field at the can", "But its flux goes in and out again, so it adds nothing to the total", "The symmetry already used the whole wire, because the field is even and points straight out only if the wire is long"],
      model: "The rest of the wire does make a field at the can. But flux from a charge outside the can goes in somewhere and comes out somewhere else, so it doesn't change the total. The total comes only from the piece inside. And I haven't forgotten the rest of the wire. The field points straight out and is the same all along only because the wire is so long, and that's what lets me divide up the flux evenly.",
    },
    step: "A long wire",
    before: { lesson: "electrostatics", what: "Gauss's law itself, and the field of a charged ball" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const n = r.pick([0.5, 1, 2, 3, 4, 5, 8, 10, 12, 20]), q = n * 1e-9;
        if (r.chance(0.55)) {
          const d = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 15, 20, 30]), E = (WIRE * q) / (d / 100), name = r.pick(["A long nylon thread", "A long bare wire", "A long plastic cord", "A clothesline that someone rubbed with a cloth"]);
          if (E > 1.5e5) return null;
          return {
            question: `${name} carries ${bil(n)} on each meter. How strong is the field ${cm(d)} from it? The number 1/(2π ε₀) is 1.8 × 10¹⁰.`,
            right: { value: E, why: `E = 1.8 × 10¹⁰ × λ / r = ${num(18 * n)} / ${num(d / 100)} = ${num(E)} V/m.` },
            wrong: [
              { value: E / (d / 100), why: "You divided by the distance twice, as you would for a point. Around a long wire the flux spreads only sideways, so you divide once.", mistake: "square-for-all", work: [`${num(18 * n)} / ${num(d / 100)}² = ${num(E / (d / 100))}`] },
              { value: E / 100, why: `You divided by ${d}, the distance in centimeters. The constant is made for meters.`, mistake: "powers-of-ten", work: [`${num(18 * n)} / ${d} = ${num(E / 100)}`] },
              { value: 18 * n, why: "The distance is still missing. This would be the field at one meter.", mistake: "stopped-early", work: [`1.8 × 10¹⁰ × ${nano(n)} = ${num(18 * n)}`] },
            ],
            typed: { unit: "V/m", hint: `E = 1.8 × 10¹⁰ × λ / r, with r = ${num(d / 100)} m.` },
            solution: ["Draw a can around the wire. The field is the same all over its curved side and doesn't cross the ends.", `That gives E = λ / (2π ε₀ r). The top is 1.8 × 10¹⁰ × ${nano(n)} = ${num(18 * n)}.`, `Divide by the distance in meters: ${num(18 * n)} / ${num(d / 100)} = ${num(E)} V/m.`],
            sense: `At ${cm(2 * d)} it's half of that. For comparison, dry air sparks at 3 million V/m.`,
            proof: () => wirePush(q, d / 100),
          };
        }
        const E = (n * 1e-6) / (2 * E0), name = r.pick(["A wide sheet of plastic", "A large charged foil", "A big plastic tablecloth on a clothesline", "A large pane of glass that someone rubbed"]), d = r.pick([1, 2, 3, 5]);
        if (n < 1) return null;
        return {
          question: `${name} carries ${num(n)} ${n === 1 ? "millionth" : "millionths"} of a coulomb on each square meter, counting both sides together. How strong is the field ${cm(d)} in front of it? Use ε₀ = ${EPS}.`,
          right: { value: E, why: `E = σ / (2 ε₀) = ${num(n * 1e-6)} / (2 × ${EPS}) = ${num(E)} V/m. The distance doesn't matter.` },
          wrong: [
            { value: 2 * E, why: "The 2 is missing. A lone sheet sends its field out to both sides, so each side gets only half.", mistake: "one-sheet-or-metal", work: [`${num(n * 1e-6)} / (${EPS}) = ${num(2 * E)}`] },
            { value: E / (d / 100) ** 2, why: "You divided by the square of the distance. But the flux of a wide sheet goes straight out and doesn't thin out.", mistake: "square-for-all", work: [`${num(E)} / ${num(d / 100)}² = ${num(E / (d / 100) ** 2)}`] },
            { value: E / 1000, why: "You used billionths, but the charge is in millionths of a coulomb.", mistake: "powers-of-ten", work: [`${num(n * 1e-9)} / (2 × ${EPS}) = ${num(E / 1000)}`] },
          ],
          typed: { unit: "V/m", hint: "Think of a box that sticks through the sheet. How many lids does the flux leave through? Does the distance matter?" },
          solution: ["Draw a flat box that sticks through the sheet, with a lid of 1 m² on each side.", `The charge inside is ${num(n * 1e-6)} C, so the flux is ${num(n * 1e-6)} / (${EPS}) = ${num(2 * E)} V·m.`, `Half of it leaves through each lid: ${num(E)} V/m, near or far.`],
          sense: "This holds as long as you're much closer to the sheet than it is wide.",
          proof: () => sheetPush(n * 1e-6),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const a = r.not(-8, 9, [0]), b = r.not(-8, 9, [0]), where = r.pick(["left", "between", "right"] as const), half = 1e-6 / (2 * E0), to = [where === "left" ? -1 : 1, where === "right" ? 1 : -1], E = (a * to[0] + b * to[1]) * half;
          if (Math.abs(a) === Math.abs(b) && r.chance(0.6)) return null;
          const word = where === "left" ? "to the left of both" : where === "right" ? "to the right of both" : "between the two", f1 = a * to[0] * half, f2 = b * to[1] * half;
          return {
            question: `Two wide sheets stand upright side by side. The left one has ${signed(a)} ${Math.abs(a) === 1 ? "millionth" : "millionths"} of a coulomb on each square meter, and the right one has ${signed(b)}. What is the field ${word}? Plus means to the right. Use ε₀ = ${EPS}.`,
            right: { text: `${num(E, 4)} V/m`, value: E, why: `Each sheet alone makes σ / (2 ε₀), which here is ${num(f1, 4)} and ${num(f2, 4)} V/m. Together that's ${num(E, 4)} V/m.` },
            wrong: [
              { text: `${num(f1 - f2, 4)} V/m`, value: f1 - f2, why: `The arrow of the right sheet points the wrong way. ${where === "between" ? "Between them you're standing to its left." : "Draw both arrows at this place, away from plus and toward minus."}`, mistake: "sign-dropped", work: [`${num(f1, 4)} ${-f2 < 0 ? "−" : "+"} ${num(Math.abs(f2), 4)} = ${num(f1 - f2, 4)}`] },
              { text: `${num(f1, 4)} V/m`, value: f1, why: "That's the left sheet alone. The other one makes a field here too.", mistake: "part-left-out", work: [`${num(Math.abs(a) * 1e-6)} / (2 × ${EPS}) = ${num(Math.abs(f1), 4)}`] },
              { text: `${num(2 * E, 4)} V/m`, value: 2 * E, why: "You used σ / ε₀ for each sheet. A lone sheet sends its field out to two sides, so each side gets half.", mistake: "one-sheet-or-metal", work: [`${num(2 * f1, 4)} ${f2 < 0 ? "−" : "+"} ${num(Math.abs(2 * f2), 4)} = ${num(2 * E, 4)}`] },
              { text: `${num(f2, 4)} V/m`, value: f2, why: "That's the right sheet alone. The other one makes a field here too.", mistake: "part-left-out", work: [`${num(Math.abs(b) * 1e-6)} / (2 × ${EPS}) = ${num(Math.abs(f2), 4)}`] },
            ],
            solution: [
              `Do each sheet alone. A sheet with one millionth on each square meter makes 10⁻⁶ / (2 × ${EPS}) = ${num(half, 4)} V/m on both sides.`,
              `The left sheet is ${a > 0 ? "plus, so its arrow points away from it" : "minus, so its arrow points toward it"}. Here that's ${f1 > 0 ? "to the right" : "to the left"}: ${num(f1, 4)} V/m.`,
              `The right sheet is ${b > 0 ? "plus, so its arrow points away from it" : "minus, so its arrow points toward it"}. Here that's ${f2 > 0 ? "to the right" : "to the left"}: ${num(f2, 4)} V/m.`,
              `Together: ${num(f1, 4)} ${f2 < 0 ? "−" : "+"} ${num(Math.abs(f2), 4)} = ${num(E, 4)} V/m.`,
            ],
            sense: "It doesn't matter how far apart the sheets are or how far you are from them, as long as both sheets are much wider than that.",
            proof: () => { const v = to[0] * sheetPush(a * 1e-6) + to[1] * sheetPush(b * 1e-6); return Math.abs(v) < 1e-3 ? 0 : v; },
          };
        }
        const wide = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 20]), n = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), out = r.pick([1, 2, 3, 4, 5, 8, 10]), d = wide / 2 + out, E = (18 * n) / (d / 100), name = r.pick(["A long plastic pipe", "A long garden hose", "A long glass tube"]);
        return {
          question: `${name} is ${cm(wide)} across. All its charge sits on the outer surface, ${bil(n)} on each meter. How strong is the field ${cm(out)} away from the surface? The number 1/(2π ε₀) is 1.8 × 10¹⁰.`,
          right: { value: E, why: `Measure the distance from the center line: ${num(wide / 2)} + ${out} = ${num(d)} cm. Then ${num(18 * n)} / ${num(d / 100)} = ${num(E)} V/m.` },
          wrong: [
            { value: (18 * n) / (out / 100), why: `You measured from the surface. The pipe acts as if all its charge were on its center line, and that's ${cm(wide / 2)} farther in.`, mistake: "part-left-out", work: [`${num(18 * n)} / ${num(out / 100)} = ${num((18 * n) / (out / 100))}`] },
            { value: (18 * n) / ((wide + out) / 100), why: `You added the whole ${cm(wide)}. But from the center line to the surface it's only half of that.`, mistake: "upside-down", work: [`${num(18 * n)} / ${num((wide + out) / 100)} = ${num((18 * n) / ((wide + out) / 100))}`] },
            { value: E / (d / 100), why: "You divided by the distance twice, as you would for a ball. A long pipe acts like a long wire.", mistake: "square-for-all", work: [`${num(18 * n)} / ${num(d / 100)}² = ${num(E / (d / 100))}`] },
          ],
          typed: { unit: "V/m", hint: "Draw a can around the whole pipe. Its radius is measured from the center line." },
          solution: ["The pipe looks the same from all sides and all along its length. So draw a round can around it, through the place you want to know about.", `The can's radius is measured from the center line: ${num(wide / 2)} + ${out} = ${num(d)} cm, or ${num(d / 100)} m.`, "There's as much charge inside on each meter as on a thin wire, so the rule for the wire works: E = 1.8 × 10¹⁰ × λ / r.", `${num(18 * n)} / ${num(d / 100)} = ${num(E)} V/m.`],
          sense: "Inside the pipe there would be no field at all, because a can in there has no charge in it.",
          proof: () => pipePush(n * 1e-9, wide / 200, d / 100),
        };
      }
      if (r.chance(0.6)) {
        const core = r.not(-9, 12, [0]), skin = r.not(-12, 12, [0]), R = r.pick([1, 2, 3, 4, 5]), inside = r.chance(0.5), d = inside ? round(R * r.pick([0.4, 0.5, 0.6, 0.75]), 3) : R + r.pick([1, 2, 3, 5]), count = inside ? core : core + skin, E = (18 * Math.abs(count)) / (d / 100), all = Math.abs(core + skin), at = (q: number) => (18 * Math.abs(q)) / (d / 100);
        if (!count) return null;
        return {
          question: `A long cable has a thin wire in the middle and a thin metal tube of radius ${cm(R)} around it. The wire carries ${signed(core)} ${Math.abs(core) === 1 ? "billionth" : "billionths"} of a coulomb on each meter, and the tube ${signed(skin)}. How strong is the field ${cm(d)} from the center line? Use 1/(2π ε₀) = 1.8 × 10¹⁰, and give only the size.`,
          right: { value: E, why: `${inside ? "A can through this place contains only the wire" : `A can through this place contains both: ${sum([core, skin])} = ${amount(count, "billionth")} on each meter`}. 18 × ${num(Math.abs(count))} / ${num(d / 100)} = ${num(E)} V/m.` },
          wrong: [
            inside ? { value: at(all), why: "You counted the tube too. But it's farther out, and inside a round tube the pushes of its charge cancel.", mistake: "outer-layers", work: [`${sum([core, skin])} = ${num(core + skin)}`, `18 × ${num(all)} / ${num(d / 100)} = ${num(at(all))}`] } : { value: at(core), why: "You counted only the wire. From out here the tube counts too, as if it were on the center line.", mistake: "part-left-out", work: [`18 × ${num(Math.abs(core))} / ${num(d / 100)} = ${num(at(core))}`] },
            { value: at(skin), why: inside ? "You used the charge of the tube, but inside the tube that charge makes no field at all." : "You counted only the tube. The wire inside it makes a field out here too.", mistake: inside ? "outer-layers" : "part-left-out", work: [`18 × ${num(Math.abs(skin))} / ${num(d / 100)} = ${num(at(skin))}`] },
            ...(core * skin < 0 && !inside ? [{ value: at(Math.abs(core) + Math.abs(skin)), why: "One of the two is minus, so out here they work against each other.", mistake: "sign-dropped", work: [`${num(Math.abs(core))} + ${num(Math.abs(skin))} = ${num(Math.abs(core) + Math.abs(skin))}`, `18 × ${num(Math.abs(core) + Math.abs(skin))} / ${num(d / 100)} = ${num(at(Math.abs(core) + Math.abs(skin)))}`] }] : []),
            { value: E / (d / 100), why: "You divided by the distance twice, as you would for a ball. A cable is long, so the flux spreads only sideways.", mistake: "square-for-all", work: [`18 × ${num(Math.abs(count))} / ${num(d / 100)}² = ${num(E / (d / 100))}`] },
          ],
          typed: { unit: "V/m", hint: `Draw a can with a radius of ${cm(d)} around the center line. Is the tube inside it?` },
          solution: [
            `Everything looks the same from all sides, so draw a can with a radius of ${cm(d)} around the center line.`,
            inside ? `The tube at ${cm(R)} is outside this can and doesn't count. Only the wire is inside, with ${num(core)}.` : `The wire and the tube are both inside it. Together they have ${sum([core, skin])} = ${amount(count, "billionth")} of a coulomb on each meter.`,
            `E = 1.8 × 10¹⁰ × ${nano(Math.abs(count))} / ${num(d / 100)} = ${num(E)} V/m, pointing ${count > 0 ? "outward" : "inward"}.`,
          ],
          sense: "If the wire and the tube carried equal and opposite charges, there would be no field outside at all. That's why antenna cables are built like this.",
          proof: () => Math.abs(wirePush(core * 1e-9, d / 100) + pipePush(skin * 1e-9, R / 100, d / 100)),
        };
      }
      const s = Array.from({ length: 3 }, () => r.not(-6, 8, [0])), gap = r.int(1, 2), half = 1e-6 / (2 * E0), dir = s.map((_, i) => (i < gap ? 1 : -1)), net = add(s.map((x, i) => x * dir[i])), E = net * half, all = add(s) * half, metal = 2 * E;
      if (net === 0) return null;
      return {
        question: `Three wide charged sheets stand upright side by side. From left to right they carry ${signed(s[0])}, ${signed(s[1])} and ${signed(s[2])} millionths of a coulomb on each square meter. What is the field between the ${gap === 1 ? "first and the second" : "second and the third"} sheet? Plus means to the right. Use ε₀ = ${EPS}.`,
        right: { text: `${num(E, 4)} V/m`, value: E, why: `Plus sheets on your left push to the right, and plus sheets on your right push to the left. ${sum(s.map((x, i) => x * dir[i]))} = ${num(net)}, times ${num(half, 4)} is ${num(E, 4)} V/m.` },
        wrong: [
          { text: `${num(all, 4)} V/m`, value: all, why: "You added all three as if you were standing to the right of them. A sheet on your right pushes the other way.", mistake: "sign-dropped", work: [`${sum(s)} = ${num(add(s))}`, `${num(add(s))} × ${num(half, 4)} = ${num(all, 4)}`] },
          { text: `${num((gap === 1 ? s[0] - s[1] : s[1] - s[2]) * half, 4)} V/m`, value: (gap === 1 ? s[0] - s[1] : s[1] - s[2]) * half, why: `You used only the two neighbors. The ${gap === 1 ? "third" : "first"} sheet makes a field here too, and distance doesn't weaken it.`, mistake: "part-left-out", work: [`(${sum([s[gap - 1], -s[gap]])}) × ${num(half, 4)} = ${num((s[gap - 1] - s[gap]) * half, 4)}`] },
          { text: `${num(metal, 4)} V/m`, value: metal, why: "You used σ / ε₀ for each sheet. A lone sheet has two sides, and each one gets half.", mistake: "one-sheet-or-metal", work: [`${num(net)} × ${num(2 * half, 4)} = ${num(metal, 4)}`] },
        ],
        solution: [
          `Each sheet makes σ / (2 ε₀) on both sides. That's ${num(half, 4)} V/m for each millionth of a coulomb, however far away the sheet is.`,
          `You're between the ${gap === 1 ? "first and the second" : "second and the third"}. ${gap === 1 ? "The first is on your left, and the other two are" : "The first two are on your left, and the third is"} on your right.`,
          "A plus sheet on your left pushes to the right, and a plus sheet on your right pushes to the left. For minus sheets it's the opposite.",
          `So count ${sum(s.map((x, i) => x * dir[i]))} = ${num(net)}. Times ${num(half, 4)}, that's ${num(E, 4)} V/m.`,
        ],
        sense: "If you walk through one of the sheets, the field jumps by that sheet's full σ/ε₀, while the fields of the others stay the same.",
        proof: () => add(s.map((x, i) => dir[i] * sheetPush(x * 1e-6))),
      };
    },
  },
  {
    id: "total-or-each-place", name: "The total flux, or the field at each place?", concept: true,
    spot: "The question asks what the law can tell you about some shape, whether it's symmetric enough, or what follows from a flux of zero.",
    teach: [
      "Suppose I tell you that ten friends have 100 dollars together. Do you know how much Anna has? No. But if I add that they all have the same amount, you know right away. Gauss's law is like the first sentence. It gives the total for the whole surface, and it's always true, for a potato as much as for a ball. The second sentence is the symmetry, and you have to find that yourself.",
      "How do you find it? Imagine turning or shifting the charged thing. If nobody could tell you had done it, the field can't have changed either. You can turn a ball any way you like, so its field is the same all around it. You can shift an endless wire along itself, so its field is the same all along it. But if you shift a short rod, everyone can see it moved, so its field can be different near the ends, and it is.",
      "A total of zero tells you even less about each place. If the field goes in through one part of the surface and comes out through another, the total is zero even though there's a field all over.",
    ],
    see: {
      demo: { widget: "chargemap" },
      guess: "Choose plus and minus, put the ball in the middle and make it large enough for both charges. What will the flux be? And will there be any arrows on the rim?",
      saw: "The flux is 0, because the two charges inside add up to nothing. But the arrows on the rim are still there, coming out near the plus and going in near the minus. The total is zero, but the field isn't.",
    },
    plan: [
      "Is the surface closed? Then the total flux is the charge inside over ε₀, whatever the shape.",
      "Now think about the field. Imagine turning and shifting the charge. Which moves leave it looking the same?",
      "Is there a surface where these moves can take every place to every other? Only then can you divide the flux by the area.",
      "If not, try to build the thing out of balls, wires and sheets, and add their arrows.",
    ],
    say: {
      ask: "If Gauss's law is always true, why can't it give you the field next to a charged brick?",
      points: ["It gives the total flux for any surface around the brick", "The field near a corner is different from the field near a face", "The law doesn't say how the total is divided up", "For a ball the symmetry divides it evenly, but for a brick it doesn't"],
      model: "The law does work for the brick. For any surface around it I know the total flux, which is its charge over ε₀. But I want the field at one place. The places on a surface around a brick aren't alike, because some are near a corner and some face a flat side, and the law doesn't say how the total is divided among them. Around a ball all places are alike, so there I can divide evenly.",
    },
    step: "One recipe",
    before: { lesson: "electrostatics", what: "Gauss's law, and why a charge outside adds nothing to the total" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, spots] = r.pick([["a charged brick", "Near a corner and in front of a flat side"], ["a charged spoon", "At the bowl and at the handle"], ["a charged cube of plastic", "Near a corner and in front of a flat side"], ["a charged teddy bear", "At an ear and at the belly"], ["a charged 30 cm ruler", "At the ends and in the middle"]] as const), q = r.int(2, 9);
          return {
            question: `You know that ${thing} carries ${q} billionths of a coulomb. You draw a closed surface around it. What does Gauss's law tell you?`,
            right: ["The total flux out of the surface, but not the field at each place", `The total is ${q} × 10⁻⁹ / ε₀ for every closed surface around it. ${spots} the field is different, and the law doesn't say by how much.`],
            wrong: [["The field everywhere on the surface, which is the flux divided by the area", "That's only an average. It would be the field if all the places on the surface were alike, and here they aren't.", "flow-is-field"], ["Nothing, because the law works only for balls, long wires and wide sheets", "The law works for any charge and any closed surface. Only the last step, dividing up the flux evenly, needs a shape like that.", "flow-is-field"]],
            solution: ["The law is about the whole closed surface: total flux = charge inside / ε₀. That's always true.", `${spots} the field isn't the same.`, "So you can't divide the total evenly, and you still don't know the field at any one place."],
            sense: "To find it you'd have to add up the pushes of all the bits, for example with a computer.",
            because: "Two very different fields can have the same total, so the total alone can never tell you which one you have.",
          };
        },
        (r) => {
          const R = r.pick([10, 15, 20]), off = r.pick([3, 5, 8]), thing = r.pick(["bead", "charged drop", "small charged ball"]);
          return {
            question: `A ${thing} sits in the center of an imaginary ball with a radius of ${R} cm. Then it's moved ${off} cm to the side, still inside. What happens to the total flux out of the ball, and to the field on its surface?`,
            right: ["Only the field changes, because one side is now nearer", "There's the same charge inside, so the total can't change. But the near side is now closer to the charge."],
            wrong: [["Both stay the same, because the same charge is inside", "That's right for the total. But the places on the ball aren't alike anymore, because one side is nearer.", "flow-is-field"], ["Both change, because the distances have changed", "The distances do change, and the field changes with them. But it gets stronger on one side and weaker on the other, and in the total that evens out exactly.", "flow-is-field"]],
            solution: ["The total flux depends only on the charge inside, and that's still in there.", "The field at a place depends on its distance from the charge. It gets stronger on the near side and weaker on the far side.", "So the total stays the same, and only the way it's divided up has changed."],
            sense: "The formula E = k q / r² still works at every place, but now r is different from place to place.",
            because: "Every line that starts at the charge still has to cross the ball once, wherever the charge sits inside. The lines are just more crowded on the near side.",
          };
        },
        (r) => {
          const [first, second, third] = r.pick([["a very long straight pipe", "a short straight stick", "a pipe bent into a U"], ["a ball", "a cube", "a ring"], ["a very wide flat sheet", "a star cut out of paper", "a crumpled foil"], ["a hollow ball", "a bottle", "half of a ball"]] as const);
          return {
            question: `Here are three evenly charged things: ${[first, second, third].toSorted().join(", ")}. For which of them does Gauss's law give you the field in two lines, without adding up lots of pushes?`,
            right: [capital(first), "You can turn it or shift it and it looks the same as before. So there's a surface where the field is the same all over."],
            wrong: [[capital(second), "The law is true for it. But the field differs from place to place on any surface around it, so you can't divide the total evenly.", "flow-is-field"], [capital(third), "There's no surface around it where all the places are alike. You'd have to add up its bits.", "flow-is-field"]],
            solution: ["The law gives the total for all three. The question is for which one you can divide it evenly.", `With ${first} there are turns or shifts nobody would notice, and they can take any place on a matching surface to any other.`, "The other two look different after moves like that, so their field is uneven."],
            sense: "Only a few shapes are this easy: the ball, the endless wire or pipe, the endless sheet, and anything you can build from them.",
            because: "Suppose the field were stronger at one place on the matching surface. A turn or shift would move that place, although the charge looks the same. But the same charge can't make two different fields.",
          };
        },
      ],
      2: [
        (r) => {
          const q = r.int(2, 9), [box, there] = r.pick([["a paper bag", "the bag"], ["a glass bottle with a stopper", "the bottle"], ["a cardboard box", "the box"]] as const);
          return {
            question: `A bead with +${q} and one with −${q} billionths of a coulomb lie in ${box}, a few centimeters apart. The total flux out of ${there} is zero. What about the field on ${there}?`,
            right: ["It points out at some places and in at others", "The total is zero because plus and minus cancel when you add up all the places. But at any one place the two arrows don't cancel."],
            wrong: [["It's zero everywhere, because the flux is zero", "A total can be zero when its parts aren't. The field comes out near the plus bead and goes in near the minus bead.", "flow-is-field"], ["It's the same everywhere, because the charge inside is zero", "The places aren't alike. One is close to the plus bead, and another is close to the minus bead.", "flow-is-field"]],
            solution: [`The charge inside is ${q} − ${q} = 0, so the total flux is zero.`, "But near the plus bead the push of that bead is stronger, so the field points outward.", "Near the minus bead it points inward. The two parts of the flux cancel, but the field is still there."],
            sense: "Many molecules are like this, neutral as a whole and still surrounded by a field. That's what the next lesson is about.",
            because: "Hold a third bead, a plus one, outside near the plus bead. The near bead pushes it away more strongly than the far one pulls it in, so there must be a field.",
          };
        },
        (r) => {
          const lean = r.pick(["a little toward its left end", "a little toward its right end"]), [wire, it] = r.pick([["A very long straight wire", "wire"], ["A very long straight pipe", "pipe"], ["An endless straight thread", "thread"]] as const);
          return {
            question: `${wire} is evenly charged. Someone claims that its field leans ${lean} everywhere. How can you show that this is wrong, without any calculation?`,
            right: ["Turn it end for end: it looks the same, but the lean doesn't", "The same charge would have to make two different fields. That can't be, so there's no lean."],
            wrong: [[`Use Gauss's law, because it forbids any field along the ${it}`, "The flux through a can doesn't notice a lean, because what goes in at one end comes out at the other. It's the symmetry that forbids it.", "flow-is-field"], ["You can't, because someone would have to measure the field", "Measuring is always good. But here thinking is enough, because it looks the same from both ends.", "part-left-out"]],
            solution: [`Ask what you can do to the ${it} without anybody noticing.`, "You can turn it end for end, because it's the same everywhere along its length.", `A lean would turn around with it. But a ${it} that looks the same must make the same field.`, "Only a field that doesn't lean at all works both ways."],
            sense: "This doesn't work at the end of a short rod, and there the field really does lean.",
            because: "Each bit to the left of your place has a partner equally far to the right. Their pushes along the wire are opposite, so they cancel pair by pair.",
          };
        },
        (r) => {
          const q = r.int(3, 12), f = r.pick([3, 5, 8]);
          return {
            question: `A bead with ${q} billionths of a coulomb sits near one corner inside a cube-shaped box. What do you know for sure about the flux through the six sides?`,
            right: ["Only the total, which is the charge over ε₀", "The sides are at different distances and different angles from the bead, so they get different shares."],
            wrong: [["Each side gets a sixth of the charge over ε₀", "That would be right if the bead sat in the exact middle, where all six sides are alike.", "flow-is-field"], ["The sides far from the bead get nothing", "Lines go out from the bead in every direction, including toward the far sides. Those get less, but not nothing.", "part-left-out"]],
            solution: ["The box is closed and the bead is inside, so the six fluxes together make the charge over ε₀.", "Seen from the bead, the three near sides fill a wide angle and the far ones a narrow angle.", "So the shares are different, and the law alone doesn't tell you what they are."],
            sense: `If you move the bead ${f} cm toward the middle, the shares become more alike, but the total stays the same.`,
            because: "Count lines. Every line from the bead ends up at one of the sides, so the total is fixed. But most of them hit the sides that are close.",
          };
        },
      ],
      3: [
        (r) => {
          const [a, b] = r.pick([["two evenly charged balls close together", "each ball"], ["a charged ball next to a long charged wire", "the ball and the wire"], ["a long charged wire in front of a wide charged sheet", "the wire and the sheet"]] as const);
          return {
            question: `You're looking at ${a}. The charges are fixed in place, and together they have no symmetry that helps. Can Gauss's law still give you the field at a point?`,
            right: ["Yes, use it for each part alone and add the arrows", "Each part has its own symmetry when it's alone. And the fields of fixed charges add as arrows."],
            wrong: [["No, the law is useful only if the whole thing has symmetry", "It's true that the pair as a whole has none. But you don't have to treat the pair as one thing.", "part-left-out"], ["Yes, draw a surface around both and divide by its area", "The places on that surface aren't alike, so you can't divide the flux evenly.", "flow-is-field"]],
            solution: ["The pair as a whole has no useful symmetry.", `But the field is a sum of what ${b} would make alone, added as arrows.`, "For each part alone there's a matching surface, and the law gives its field in two lines.", "Then add the arrows at your point, with their directions."],
            sense: "This works only if the charges don't move. In a metal they would shift when the other thing comes near.",
            because: "The push of one charge doesn't change when others are around, so you can work out the parts one by one. That's superposition, a separate fact about nature.",
          };
        },
        (r) => {
          const R = r.pick([10, 12, 15]), [what, part] = r.pick([["Someone saws it in half and takes one half away", "the half that's left"], ["Someone cuts off its upper third", "the lower part"]] as const);
          return {
            question: `A hollow plastic ball with a radius of ${R} cm is evenly charged all over its surface, so there's no field inside. ${what}. The charge on ${part} stays where it is. What about the field at the place that was the center?`,
            right: ["Now there is a field, though there's no charge near that place", "Before, each bit of the surface was balanced by the bit across from it. Now many of those partners are missing."],
            wrong: [["Still zero, because a surface around that place contains no charge", "It's true that the flux through that surface is zero. But without the symmetry the field can go in on one side and out on the other.", "flow-is-field"], ["Still zero, because hollow things never have a field inside", "That's true for a whole ball that's evenly charged. It came from the balance between opposite walls.", "flow-is-field"]],
            solution: ["The zero came from two facts: there's no charge inside a small ball around that place, and by symmetry the field is the same all over it.", "The first one is still true, but the second one isn't.", `Nothing across from ${part} balances its pushes now, so they add up. If the ball is plus, the field points away from ${part}.`],
            sense: "A charge with the same sign at that place would be pushed toward the open side.",
            because: `Imagine the missing part put back. The whole ball gives zero, so the field of ${part} is exactly opposite to that of the missing part, and that one certainly isn't zero.`,
          };
        },
        (r) => {
          const law = r.pick(["1/r³", "1/r"]), who = r.pick(PEOPLE);
          return {
            question: `${who} imagines a world where the push of a point charge falls off as ${law}. Would the flux out of a closed surface still tell you the charge inside?`,
            right: ["No, the flux would change with the size of the surface", "The area times the field must not change with distance. That works only if the field falls exactly as fast as the area grows."],
            wrong: [["Yes, because every line that starts inside has to come out", "You can draw lines that never end in empty space only because the field goes as 1/r². With another power, lines would have to begin or stop along the way.", "part-left-out"], ["Yes, if the surface is a ball", "Not even then. A ball twice as large has four times the area, but the field wouldn't be four times weaker.", "flow-is-field"]],
            solution: ["Draw a ball of radius r around the charge. Its area goes as r².", `If the field goes as ${law}, the area times the field goes as ${law === "1/r³" ? "r² / r³ = 1/r, so it would get smaller and smaller" : "r² / r = r, so it would get larger and larger"} with distance.`, "So the flux would depend on the surface and couldn't tell you the charge inside.", "Only with 1/r² do the two changes cancel."],
            sense: "So when you test this law, you're also testing the inverse square, and far more precisely than any measurement of the force could.",
            because: "Draw two balls around the same charge, one inside the other. There's no charge between them, but with this law their fluxes would differ, as if the empty space made some flux itself.",
          };
        },
      ],
    }),
  },
  {
    id: "inside-a-ball", name: "Inside and outside a ball of charge",
    spot: "A ball filled evenly with charge, a hollow ball or a thick shell, and you want the field at some distance from the center.",
    teach: [
      "Think of an onion with a little charge in every layer, and imagine you're somewhere inside it. The layers farther out than you surround you on all sides, and their pushes cancel exactly. The layers closer in push as if they were all gathered at the center. So for the field only one thing matters, which is how much charge is closer to the center than you are.",
      "Now go halfway out from the center. The part of the ball closer in than you has half the radius, so it has an eighth of the volume and an eighth of the charge. But you're also twice as close to the center, which makes the field four times stronger. An eighth times four is a half, so the field there is half of what it is at the surface.",
      "It always works like that. A third of the way out you get a third of the field, and at the center you get nothing. Beyond the surface the field goes down again, now with the square of the distance, so it's strongest right at the surface.",
    ],
    see: {
      demo: { plot: "sphere" },
      guess: "Set the radius of the ball to 2. How high is the curve for the filled ball at distance 1, and how high is it at distance 4? Guess both, then read them off.",
      saw: "At 1, halfway to the surface, it's a half. At 4, twice as far from the center as the surface, it's a quarter. Inside, the field grows evenly, and outside it falls with the square. For the hollow ball there's nothing inside, and outside the two curves are the same.",
    },
    plan: [
      "Compare your distance with the radius: are you inside or outside?",
      "Outside, all the charge counts as if it were at the center, and the field goes as 1/r².",
      "Inside an evenly filled ball, only the charge closer in counts, and the field grows in step with r.",
      "For a hollow ball or a thick shell, first work out how much charge is closer in than you are.",
      "Check it at the surface, where both rules must give the same field.",
    ],
    say: {
      ask: "Imagine digging a hole to the center of an evenly charged ball. Why does the field get weaker on the way down, even though you're getting closer to the charge?",
      points: ["You also leave charge behind, above you", "The pushes of the layers farther out than you cancel", "The charge that still counts shrinks faster than getting closer helps", "At the center there's nothing left, and the field is zero"],
      model: "On the way down I do get closer to the center, which makes the field stronger. But more and more of the charge is farther out than I am, and the pushes of those layers cancel. The charge that still counts shrinks with the third power of the distance, while getting closer helps only with the square. So overall the field falls evenly, and at the center it's zero.",
    },
    step: "Inside a ball",
    before: { lesson: "electrostatics", what: "the field outside a charged ball, as if all of its charge were at the center" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const R = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), k = r.pick([2, 3, 4, 5]), inside = r.chance(0.6), d = inside ? R / k : R * k, E0s = r.pick([300, 400, 600, 900, 1200, 1800, 3600, 4500, 7200, 9000]) * (inside ? 1 : 10), E = inside ? E0s / k : E0s / (k * k), name = r.pick(["A ball of light foam", "A ball of loose cotton", "A round cloud of charged dust", "A round cloud of charged droplets"]);
        if (!Number.isInteger(d * 2)) return null;
        return {
          question: `${name} with a radius of ${cm(R)} is filled evenly with charge. The field at its surface is ${num(E0s)} V/m. How strong is it ${cm(d)} from the center?`,
          right: { value: E, why: inside ? `Inside, the field grows in step with the distance. ${num(d)} cm is 1/${k} of ${R} cm, so ${num(E0s)} / ${k} = ${num(E)} V/m.` : `Outside, the ball acts like a point. At ${k} times the distance from the center, the field is ${k * k} times weaker: ${num(E)} V/m.` },
          wrong: inside
            ? [
              { value: E0s * k * k, why: "You used the rule for the outside. In here most of the charge is farther out than you, and it doesn't count.", mistake: "outer-layers", work: [`${num(E0s)} × ${k}² = ${num(E0s * k * k)}`] },
              { value: E0s / (k * k), why: "You let it fall with the square on the way in. But inside, the charge that counts shrinks as r³ and the area as r², so only one power is left.", mistake: "square-for-all", work: [`${num(E0s)} / ${k}² = ${num(E0s / (k * k))}`] },
              { value: E0s / k ** 3, why: `1/${k ** 3} is the fraction of the charge that's closer in. But you're also closer to it, and that makes the field ${k * k} times stronger.`, mistake: "stopped-early", work: [`${num(E0s)} / ${k}³ = ${num(E0s / k ** 3)}`] },
            ]
            : [
              { value: E0s / k, why: "You let it fall in step with the distance. Outside, the ball acts like a point charge, so you need the square.", mistake: "grows-evenly", work: [`${num(E0s)} / ${k} = ${num(E0s / k)}`] },
              { value: E0s * k, why: "You used the rule for the inside. Out here there's no more charge to add, and the flux only spreads out.", mistake: "upside-down", work: [`${num(E0s)} × ${k} = ${num(E0s * k)}`] },
              { value: E0s / (k - 1) ** 2, why: "You measured the distance from the surface, but it's measured from the center.", mistake: "part-left-out", work: [`${num(d)} − ${R} = ${num(d - R)} cm`, `${num(E0s)} / ${k - 1}² = ${num(E0s / (k - 1) ** 2)}`] },
            ],
          typed: { unit: "V/m", hint: `Is ${cm(d)} inside the ball or outside? Inside, the field grows in step with the distance, and outside it falls with the square.` },
          solution: inside
            ? [`The place is inside the ball, so only the charge closer in than ${cm(d)} counts.`, "That charge grows with the volume, r³, and the area its flux has to cross grows as r². So the field goes as r³ / r² = r.", `${num(d)} cm is 1/${k} of the radius, so the field is 1/${k} of what it is at the surface: ${num(E)} V/m.`]
            : ["The place is outside, where the ball acts like a point charge at its center.", `It's ${k} times as far from the center as the surface is, so the field is ${k}² = ${k * k} times weaker.`, `${num(E0s)} / ${k * k} = ${num(E)} V/m.`],
          sense: "The field is strongest right at the surface. Everywhere else, inside or outside, it's weaker.",
          proof: () => (E0s * ballPush(1e-9, R / 100, d / 100)) / ballPush(1e-9, R / 100, R / 100),
        };
      }
      if (level === 2) {
        const R = r.pick([4, 5, 6, 8, 10, 12, 15, 20]);
        if (r.chance(0.5)) {
          const out = r.chance(0.6), m = r.pick([2, 3, 4, 5, 9, 10]), root = Math.sqrt(m), Es = r.pick([600, 900, 1800, 3600, 7200]) * 10, value = out ? R * root : R / m;
          return {
            question: `A ball with a radius of ${cm(R)} is filled evenly with charge, and the field at its surface is ${num(Es)} V/m. The field is ${num(Es / m)} V/m at one distance inside the ball and at one distance outside. How far from the center is the one ${out ? "outside" : "inside"}?`,
            right: { value, why: out ? `Outside, the field goes as 1/r². For it to be ${m} times weaker, r has to be √${m} = ${num(root)} times the radius: ${num(value)} cm.` : `Inside, the field grows in step with r. For it to be ${m} times weaker, r has to be 1/${m} of the radius: ${num(value)} cm.` },
            wrong: out
              ? [
                { value: R * m, why: `You let the distance grow in step. But at ${m} times the radius the field would be ${m * m} times weaker.`, mistake: "grows-evenly", work: [`${R} × ${m} = ${num(R * m)} cm`] },
                { value: R / m, why: "That's the place inside the ball.", mistake: "stopped-early", work: [`${R} / ${m} = ${num(R / m)} cm`] },
                { value: R * root - R, why: "That's the distance from the surface. The question wants it from the center.", mistake: "stopped-early", work: [`${num(R * root, 4)} − ${R} = ${num(R * root - R)} cm`] },
              ]
              : [
                { value: R / root, why: "You took a root, as you would outside. Inside, the field grows in step with the distance.", mistake: "square-for-all", work: [`${R} / √${m} = ${num(R / root)} cm`] },
                { value: R * root, why: "That's the place outside the ball.", mistake: "stopped-early", work: [`${R} × √${m} = ${num(R * root)} cm`] },
                { value: R - R / m, why: "That's how deep it is below the surface. The question wants the distance from the center.", mistake: "stopped-early", work: [`${R} − ${num(R / m)} = ${num(R - R / m)} cm`] },
              ],
            typed: { unit: "cm", hint: out ? "Outside, the field goes as 1/r². How does r have to change for the field to get that much weaker?" : "Inside, the field grows in step with r." },
            solution: [`The field has to be ${num(Es)} / ${num(Es / m)} = ${m} times weaker than at the surface.`, out ? `Outside, the ball acts like a point, and the field goes as 1/r². So r² has to be ${m} times R², and r is √${m} = ${num(root)} times R.` : `Inside, the field grows in step with r, from zero at the center to its largest value at the surface. So r has to be 1/${m} of R.`, `r = ${num(value)} cm.`],
            sense: `The other place is ${out ? "inside" : "outside"}, ${num(out ? R / m : R * root)} cm from the center.`,
            proof: () => { const top = ballPush(1e-9, R / 100, R / 100); return solve((x) => ballPush(1e-9, R / 100, x / 100) / top - 1 / m, out ? R * 1.001 : R * 0.001, out ? R * 20 : R * 0.999); },
          };
        }
        const rho = r.pick([1, 2, 3, 5, 6, 8, 10, 15]), d = r.int(1, R - 1), E = (rho * 1e-6 * d) / 100 / (3 * E0), name = r.pick(["A big ball of light foam", "A ball of loose cotton", "A round cloud of charged dust"]);
        if (E > 1e6 || E < 100) return null;
        return {
          question: `${name} with a radius of ${cm(R)} is filled evenly with charge, ${num(rho)} ${rho === 1 ? "millionth" : "millionths"} of a coulomb in every cubic meter. How strong is the field ${cm(d)} from its center? Use ε₀ = ${EPS}.`,
          right: { value: E, why: `Inside, E = ρ r / (3 ε₀) = ${num(rho * 1e-6)} × ${num(d / 100)} / (3 × ${EPS}) = ${num(E)} V/m. The radius of the ball doesn't matter.` },
          wrong: [
            { value: (E * R) / d, why: "You used the radius of the ball. That gives the field at its surface, but this place is farther in.", mistake: "outer-layers", work: [`${num(rho * 1e-6)} × ${num(R / 100)} / (3 × ${EPS}) = ${num((E * R) / d)}`] },
            { value: E * 100, why: `You multiplied by ${d}, the distance in centimeters. The constants are made for meters.`, mistake: "powers-of-ten", work: [`${num(rho * 1e-6)} × ${d} / (3 × ${EPS}) = ${num(E * 100)}`] },
            { value: E * 3, why: "The 3 is missing. It comes from the volume of a ball, (4/3) π r³, divided by its area, 4 π r².", mistake: "part-left-out", work: [`${num(rho * 1e-6)} × ${num(d / 100)} / (${EPS}) = ${num(E * 3)}`] },
          ],
          typed: { unit: "V/m", hint: "Draw a small ball through the place. How much charge is in it, and what is its area?" },
          solution: [`Draw a small ball with a radius of r = ${num(d / 100)} m. Its volume is (4/3) π r³, so it holds ρ × (4/3) π r³.`, "The flux through its surface is E × 4 π r². Set that equal to the charge over ε₀.", "The 4 π and the r² cancel, which leaves E = ρ r / (3 ε₀).", `E = ${num(rho * 1e-6)} × ${num(d / 100)} / (3 × ${EPS}) = ${num(E)} V/m.`],
          sense: `At the surface, ${cm(R)} from the center, it's ${num((E * R) / d)} V/m, the largest value anywhere.`,
          proof: () => ballPush(rho * 1e-6 * (4 / 3) * Math.PI * (R / 100) ** 3, R / 100, d / 100),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const b = r.pick([6, 8, 10, 12, 15, 20]), a = b * r.pick([0.25, 0.5, 0.5, 0.6, 0.75]), d = round(a + (b - a) * r.pick([0.25, 0.5, 0.75]), 4), q = r.pick([5, 8, 10, 12, 15, 20, 30, 40]), share = (d ** 3 - a ** 3) / (b ** 3 - a ** 3), E = (9 * q * share) / (d / 100) ** 2;
        if (!Number.isInteger(a * 2) || !Number.isInteger(d * 4) || (9 * q) / (b / 100) ** 2 > 2.5e6) return null;
        return {
          question: `A thick hollow ball of light foam reaches from ${cm(a)} to ${cm(b)} from its center. ${capital(bil(q))} are spread evenly through the foam, and the hole in the middle is empty. How strong is the field in the foam, ${cm(d)} from the center? Use k = 9 × 10⁹.`,
          right: { value: E, why: `Only the foam between ${num(a)} and ${num(d)} cm counts: (${num(d)}³ − ${num(a)}³) / (${b}³ − ${num(a)}³) = ${num(share)} of the charge. Then 9 × ${num(q * share)} / ${num(d / 100)}² = ${num(E)} V/m.` },
          wrong: [
            { value: (9 * q) / (d / 100) ** 2, why: `You counted all the charge. The foam farther out than ${cm(d)} doesn't count here.`, mistake: "outer-layers", work: [`9 × ${num(q)} / ${num(d / 100)}² = ${num((9 * q) / (d / 100) ** 2)}`] },
            { value: (9 * q * (d / b) ** 3) / (d / 100) ** 2, why: "You used the fraction for a ball that's filled all the way to the center. But the middle is empty here.", mistake: "part-left-out", work: [`(${num(d)} / ${b})³ = ${num((d / b) ** 3)}`, `9 × ${num(q * (d / b) ** 3)} / ${num(d / 100)}² = ${num((9 * q * (d / b) ** 3) / (d / 100) ** 2)}`] },
            { value: (9 * q * (d - a)) / (b - a) / (d / 100) ** 2, why: "You divided up the charge by thickness. But it fills a volume, and the outer layers hold more than the inner ones.", mistake: "grows-evenly", work: [`${num(d - a)} / ${num(b - a)} = ${num((d - a) / (b - a))}`, `9 × ${num((q * (d - a)) / (b - a))} / ${num(d / 100)}² = ${num((9 * q * (d - a)) / (b - a) / (d / 100) ** 2)}`] },
          ],
          typed: { unit: "V/m", hint: `Draw a ball of radius ${cm(d)}. Which part of the foam is inside it? Compare volumes: (4/3) π cancels.` },
          solution: [
            `Draw a ball of radius ${cm(d)} around the center. The foam between ${num(a)} and ${num(d)} cm is inside it.`,
            `Volumes go as the third power: ${num(d)}³ − ${num(a)}³ = ${num(d ** 3 - a ** 3)} for this part, and ${b}³ − ${num(a)}³ = ${num(b ** 3 - a ** 3)} for all the foam.`,
            `So it holds ${num(d ** 3 - a ** 3)} / ${num(b ** 3 - a ** 3)} = ${num(share)} of the charge, ${amount(q * share, "billionth")} of a coulomb.`,
            `E = 9 × 10⁹ × ${nano(q * share)} / ${num(d / 100)}² = ${num(E)} V/m.`,
          ],
          sense: `At the inner wall the field is zero, and at the outer surface it's ${num((9 * q) / (b / 100) ** 2)} V/m. This place is in between, and so is its field.`,
          // Another way: a full ball of the same stuff, with a ball of the opposite charge put into the hollow.
          proof: () => { const rho = (q * 1e-9) / (b ** 3 - a ** 3); return ballPush(rho * b ** 3, b / 100, d / 100) - ballPush(rho * a ** 3, a / 100, d / 100); },
        };
      }
      if (kind === 1) {
        const n = r.pick([1.5, 1.8, 2.2, 2.5, 3]), times = r.pick([2, 3, 4, 5, 9]), ratio = times ** (n - 2), near = r.pick([2, 3, 4, 5]), wins = n > 2, value = wins ? ratio : 1 / ratio;
        if (value < 1.1) return null;
        return {
          question: `Imagine that the push between charges fell off as the distance to the power ${num(n)}, not 2. You're inside an evenly charged hollow ball, ${cm(near)} from one wall and ${cm(near * times)} from the wall across from it. A narrow cone from you cuts a patch out of each wall. How many times stronger is the push of the ${wins ? "near" : "far"} patch than that of the other one?`,
          right: { value, why: `The far patch has ${times}² = ${times * times} times the charge, and each bit of it pushes ${num(times ** n)} times more weakly. ${wins ? `${num(times ** n)} / ${times * times}` : `${times * times} / ${num(times ** n)}`} = ${num(value)}.` },
          wrong: [
            { value: times ** n, why: "That's only how much more weakly each bit of the far patch pushes. The far patch is also larger, because the cone has opened up wider there.", mistake: "part-left-out", work: [`${num(times ** n)} times from the distance alone`] },
            { value: times * times, why: "That's only how much larger the far patch is. Each of its bits also pushes more weakly, and you still have to count that.", mistake: "part-left-out", work: [`${times}² = ${times * times}`] },
            ...(wins ? [{ value: value * times, why: "You let the patch grow in step with the distance. But it grows in width and in height, so its area grows with the square.", mistake: "grows-evenly", work: [`${num(times ** n)} / ${times} = ${num(times ** (n - 1))}`] }] : []),
          ],
          typed: { unit: "times", hint: "Two things compete here. How much larger is the far patch, and how much more weakly does each bit of it push?" },
          solution: [
            `The far wall is ${times} times as far away. The cone is ${times} times as wide there and ${times} times as high, so it cuts out ${times * times} times as much charge.`,
            `Each bit of the far patch pushes more weakly, by ${times} to the power ${num(n)}, which is ${num(times ** n)}.`,
            `Together: ${wins ? `the near patch wins by ${num(times ** n)} / ${times * times}` : `the far patch wins by ${times * times} / ${num(times ** n)}`} = ${num(value)}.`,
            `With a power of 2 both numbers would be ${times * times}, and the patches would balance exactly.`,
          ],
          sense: "So any other power would leave a field inside a hollow ball. Nobody has ever found one, and that's the best test of the square.",
          // Another way: cut two real patches out of the ball with the same thin cone, and add up their bits.
          proof: () => { const patch = (d: number) => area((s) => (2 * Math.PI * s) / Math.hypot(d, s) ** n, 0, 0.01 * d, 200); return wins ? patch(1) / patch(times) : patch(times) / patch(1); },
        };
      }
      const pm = r.pick([80, 90, 100, 110, 120, 130, 140, 150]), Z = r.pick([1, 1, 2]), R = pm * 1e-12, m = 9.1e-31, w2 = (K * Z * e * e) / (m * R ** 3), f = Math.sqrt(w2) / (2 * Math.PI), f15 = f / 1e15;
      return {
        question: `In Thomson's old picture an atom is a soft ball of plus charge, ${Z === 1 ? "1.6" : "3.2"} × 10⁻¹⁹ C spread evenly through a radius of ${num(pm / 100)} × 10⁻¹⁰ m. ${Z === 1 ? "An electron" : "Only one electron is left in this one. It"} rests at the center and gets a nudge. How many times does it swing back and forth each second, in units of 10¹⁵? An electron has 1.6 × 10⁻¹⁹ C and 9.1 × 10⁻³¹ kg.`,
        right: { value: f15, why: `The pull is k q Q r / R³, like that of a spring with a stiffness of ${num(m * w2)} N/m. So f = √(stiffness / m) / (2 π) = ${num(f)} per second.` },
        wrong: [
          { value: f15 * 2 * Math.PI, why: "That's ω, the angle covered each second. One full swing is 2 π of it.", mistake: "stopped-early", work: [`ω = √(${num(m * w2)} / ${per(m)}) = ${num(Math.sqrt(w2))}`] },
          { value: (Math.sqrt((K * Z * e * e) / (m * R ** 2)) / (2 * Math.PI)) / 1e15, why: "You used the pull at the surface, k q Q / R², as the stiffness. But the stiffness is the pull for each meter, so there's one more R on the bottom.", mistake: "upside-down", work: [`k q Q / R² = ${num((K * Z * e * e) / (R * R))} N`, `√(${num((K * Z * e * e) / (R * R))} / ${per(m)}) / 6.28 = ${num(Math.sqrt((K * Z * e * e) / (m * R ** 2)) / (2 * Math.PI))}`] },
          ...(Z === 2 ? [{ value: f15 / Math.SQRT2, why: "You gave the ball the charge of one electron. Here it has twice that.", mistake: "part-left-out", work: ["Q = 1.6 × 10⁻¹⁹ C", `so ${num(f / Math.SQRT2)} per second`] }] : []),
        ],
        typed: { unit: "× 10¹⁵ per second", hint: "Inside the ball the pull grows in step with the distance, like that of a spring. How large is the pull for each meter?" },
        solution: [
          "Inside an evenly filled ball the field is k Q r / R³. So the pull on the electron is k q Q r / R³, back toward the center.",
          "That's the rule of a spring: twice as far, twice the pull. The stiffness is everything that multiplies r.",
          `Stiffness = 9 × 10⁹ × 1.6 × 10⁻¹⁹ × ${Z === 1 ? "1.6" : "3.2"} × 10⁻¹⁹ / (${num(R)})³ = ${num(m * w2)} N/m.`,
          `A mass on a spring swings f = √(stiffness / m) / (2 π) times each second: √(${num(m * w2)} / ${per(m)}) / 6.28 = ${num(f)}.`,
        ],
        sense: `Light that swings ${num(f15, 2)} × 10¹⁵ times a second is ultraviolet, and hydrogen and helium really do absorb light of about this kind. The picture was wrong, but the rhythm it gives isn't far off.`,
        proof: () => { const T = 1 / f; const b = moving({ x: 1e-12 }, (q) => [(-K * Z * e * e * q.x) / R ** 3 / m, 0], (q) => q.x <= 0, T / 4000); return 1 / (4 * b.t) / 1e15; },
      };
    },
  },
  {
    id: "no-trap", name: "No charge can stay at rest in empty space", concept: true,
    spot: "Something charged is supposed to float or stay put between other charges, and you want to know if it does, and which way it escapes.",
    teach: [
      "Imagine six walls around a small empty box in space, and think of the field as water that never piles up. If water comes in through two of the walls, it has to leave through the others. It can't come in through all six, because then the box would have to swallow it.",
      "Now put a plus charge in the box. Where the field comes in, it pushes the charge back to the middle, and where the field goes out, it pushes the charge out. Since the field can't come in from everywhere, there's always a way out. Say a step of 1 mm to the right gets a push of 4 back, and a step forward gets a push of 3 back. Then a step up gets a push of 7 away. The three together always make zero.",
      "To get around this, you can put charge of the opposite sign in the box itself, which swallows the field. Or you can use something besides a field that stays the same: a rod, a machine that watches and steers, a field that flips quickly, or motion, as with the planets.",
    ],
    see: {
      demo: { plot: "notrap" },
      guess: "At strength 0, read the curves at distance 0.5. The one toward the first pair goes up, and the one straight across goes down. Now set the strength to 2. Will all the curves go up at last?",
      saw: "They trade places. The curve toward the first pair now goes down, by about 0.2, and the one straight across goes up, by about 0.7. The slanted curve goes down at every setting. Whatever you add to close one way out opens another.",
    },
    plan: [
      "Check the balance first. Do all the pushes cancel at that spot?",
      "Then nudge it in three directions, one at a time. Which way does the push point then?",
      "If it's held along some directions, it has to be let go along another, by just as much in total.",
      "Before you say it can never work, look for a loophole: opposite charge in the same place, a rod, motion, a machine, or a field that changes.",
    ],
    say: {
      ask: "Why can't anybody make a charged bead float with fixed charges, however cleverly they're arranged?",
      points: ["To stay, it would have to be pushed back from every side", "For a plus bead, the field would come in all around the spot and go out nowhere", "The spot is empty, so as much field has to go out as comes in", "So there's always a direction in which it escapes"],
      model: "To stay put, the bead has to be pushed back whichever way it drifts. If it's plus, the field would have to point inward all around that spot. But the spot is empty space, so as much field has to go out as comes in. If the field comes in from some sides it goes out at others, and that's where the bead gets pushed away. You can move the leak to another place, but you can't close it.",
    },
    step: "What the spot would have to be like",
    before: { lesson: "conservative-forces", what: "valleys and hills of energy, and why things come to rest at the bottom" },
    make: (r, level): Made | null => {
      if (level === 1 || r.chance(0.7)) return floating(r, level);
      const a = r.int(1, 6), unit = `${a === 1 && level === 2 ? "millionth" : "millionths"} of a newton for each millimeter`;
      if (level === 2) {
        const b = r.int(1, 8), out = a + b, away = (n: number) => `It gets pushed away with ${n} for each millimeter`;
        return {
          question: `A charged bead is balanced at a spot between fixed charges. If you nudge it to the right or left, it gets pushed back with ${a} ${unit}. If you nudge it forward or backward, it gets pushed back with ${b}. What happens if you nudge it up or down?`,
          right: { text: away(out), value: out, why: `Back and away always add up to zero, so ${a} back and ${b} back need ${out} away.` },
          wrong: [
            { text: "It gets pushed back there too, so it's trapped", value: -out, why: "Then a plus bead would need a field that comes in from all six sides and goes out nowhere. That can't happen in empty space.", mistake: "one-direction", work: ["Two directions hold, so the third one will too."] },
            ...(a === b ? [] : [{ text: away(Math.abs(a - b)), value: Math.abs(a - b), why: "Both of the other directions hold the bead, so they work together. The way out has to make up for their sum.", mistake: "sign-dropped", work: [`${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)}`] }]),
            { text: "Nothing, because all the forces are balanced", value: 0, why: "They're balanced only at the exact spot. One step away they aren't.", mistake: "balanced-is-steady" },
          ],
          solution: ["Draw a tiny box around the spot. Apart from the bead it's empty, so as much field goes out of it as comes in.", "Say the bead is plus. Along the first two directions the field comes in, and it grows with the size of the step, just as the push does.", `So the same amount has to go out through the top and bottom: ${a} + ${b} = ${out} for each millimeter.`],
          sense: "If you move the outer charges so that they hold it better in two directions, the third gets worse by just as much.",
          proof: () => -thirdAnswer(a, b),
        };
      }
      const c = r.int(3, 9), y = c - a;
      if (y === 0) return null;
      return {
        question: `A charged bead is balanced between fixed charges. If you move it up, it gets pushed away with ${c} ${unit}. If you move it to the right, it gets pushed back with ${a}. What if you move it forward? Write a push back as plus and a push away as minus.`,
        right: { value: y, why: `With back as plus, the three pushes add up to zero: ${a} − ${c} ${y < 0 ? "−" : "+"} ${Math.abs(y)} = 0.` },
        wrong: [
          { value: -y, why: `The size is right. But ${a} back and ${c} away leaves ${Math.abs(y)} more ${y > 0 ? "away than back, so the third must be a push back" : "back than away, so the third must be a push away"}.`, mistake: "sign-dropped", work: [`${a} − ${c} = ${num(-y)}`] },
          { value: a + c, why: "You added the two pushes. One points back and one points away, so they count against each other.", mistake: "sign-dropped", work: [`${a} + ${c} = ${a + c}`] },
          { value: a, why: "Right and forward don't have to be alike. Only the sum of all three is fixed.", mistake: "one-direction", work: [`Same as to the right, so forward: ${a}`] },
        ],
        typed: { unit: "µN per mm", hint: "In empty space the three pushes add up to zero, with back as plus and away as minus." },
        solution: ["Draw a tiny box around the bead. As much field from the fixed charges goes out of it as comes in.", `So the three pushes add up to zero. With back as plus: ${a} − ${c} + (forward) = 0.`, `Forward = ${c} − ${a} = ${num(y)}. ${y > 0 ? "It gets pushed back." : "So it gets pushed away here too."}`],
        sense: "Whatever the numbers are, at least one of the three is always a push away.",
        proof: () => thirdAnswer(a, -c),
      };
    },
  },
  {
    id: "why-atoms-stand", name: "What's in an atom, and why it doesn't collapse",
    spot: "The question has plus charge in a large soft ball or a tiny center, fast particles that bounce back, or the size at which an atom has the least energy.",
    teach: [
      "Someone has hidden something in a bale of hay, and you're not allowed to look inside. So you shoot peas at it. If they all come out the other side a little slower, it's hay all the way through. If once in a while one comes straight back, there's a cannonball in there. For the gold leaf the peas were fast helium nuclei, and a few of them did come back.",
      "How hard could a soft ball of charge push? A gold atom has 79 plus charges and a radius of about 1.4 × 10⁻¹⁰ m. Spread through all that space, they make about 800 volts at its surface and half as much again at its center. The particles had enough energy to climb millions of volts, so for them that's a molehill. But put the same charge in a ball twenty thousand times smaller, and the hill is twenty thousand times as high, 16 million volts. That one can throw them back.",
      "Then why doesn't the electron fall into this center? Because squeezing it into less space costs energy of motion. Half the size means twice the momentum and four times that energy, while the electric energy you gain only doubles. So there's a size where going any smaller costs more than you gain, and that's where the atom stays.",
    ],
    see: {
      demo: { plot: "atomsize" },
      guess: "Set the size to 0.053 nm and note the three energies. You're about to squeeze the atom to about half that, 0.026 nm. Before you do, guess what happens to the total. Does it go lower, because the electron is closer?",
      saw: "At 0.053 nm the total is −13.6 eV. At 0.026 nm the electric energy has doubled to about −55 eV, but the energy of motion has gone from 13.6 to about 56 eV. The total is a little above zero, so squeezing didn't pay off.",
    },
    plan: [
      "For a push or a voltage, ask how small the ball is that holds the charge. The voltage at its surface goes as Q/r, and the field there as Q/r².",
      "Compare the height of the hill in volts with the voltage that sped up the particle.",
      "For the size of an atom, write down two energies. Motion goes as 1/size², and electric energy as −1/size.",
      "Add them. The atom sits where the total is lowest, and there a small change of size changes almost nothing.",
    ],
    say: {
      ask: "Most particles went straight through the gold leaf. Why were the few that bounced back so important?",
      points: ["A soft ball of charge couldn't turn any of these fast particles around", "It takes an enormous field to throw one back", "A field like that exists only close to a lot of charge in a tiny space", "It's rare because the target is so small"],
      model: "If the plus charge were spread through the whole atom, it couldn't turn even one of these fast particles around. So a single one that comes back proves there's a very strong field somewhere. For that you need all the charge in a tiny space, and something heavy to hold it. And the fact that so few came back tells you how small it is, because most particles never get near it.",
    },
    step: "So what holds an atom together?",
    before: { lesson: "electromagnetism", what: "why matter doesn't collapse" },
    make: (r, level): Made | null => {
      /** Plus charges, radius of the atom in 10⁻¹⁰ m, radius of the nucleus in 10⁻¹⁵ m. */
      const METALS = [["gold", 79, 1.44, 7], ["silver", 47, 1.44, 5.7], ["copper", 29, 1.28, 4.8], ["platinum", 78, 1.39, 7], ["aluminum", 13, 1.43, 3.6]] as const;
      const [metal, Z, big, small] = r.pick(METALS), atom = `${metal === "aluminum" ? "an" : "a"} ${metal} atom`;
      if (level === 1) {
        if (r.chance(0.35)) {
          const soft = r.chance(0.5), MV = r.pick([1, 1.5, 2, 2.5, 3, 3.5, 4]), R = soft ? big * 1e-10 : small * 1e-15, skin = (KQ * Z) / R, top = soft ? 1.5 * skin : skin, who = r.pick(PEOPLE);
          const through = "It flies through, and hardly slows down even in the middle", back = "It stops before it gets there, and flies back";
          return {
            question: `${who} shoots a plus particle straight at the center of a ball that holds the ${Z} plus charges of ${atom}. The ball is ${soft ? `soft and as large as the whole atom, with a radius of ${num(big)} × 10⁻¹⁰ m` : `as small as the nucleus of the atom, with a radius of ${num(small)} × 10⁻¹⁵ m, and fixed in place`}. The particle was sped up by ${num(MV)} million volts. What happens to it? Each charge is 1.6 × 10⁻¹⁹ C, and k = 9 × 10⁹.`,
            right: { text: soft ? through : back, value: soft ? through : back, why: soft ? `The hill of this ball is only about ${num(top, 2)} volts high. That's nothing for a particle that was sped up by ${num(MV)} million volts.` : `At the surface of this ball the hill is ${num(skin / 1e6)} million volts high. The particle can climb only ${num(MV)} million, so it turns around before it gets there.` },
            wrong: soft
              ? [
                { text: "It bounces off the ball, because an atom is solid", value: "solid", why: "There's nothing solid there, only charge spread through the space of an atom. The only thing that could stop the particle is a push, and this push is much too weak.", mistake: "atoms-are-solid", work: ["The ball is as large as an atom, and atoms are hard."] },
                { text: back, value: back, why: `It's true that plus pushes plus away, but the push has to be strong enough. This hill is ${num(top, 2)} volts high, and the particle can climb ${num(MV)} million.`, mistake: "part-left-out", work: ["Plus pushes plus away, so it turns back."] },
              ]
              : [
                { text: "It flies on until it hits the hard ball, then bounces off", value: "solid", why: `It never touches the ball. The push alone stops it farther out, where the hill is ${num(MV)} million volts high.`, mistake: "atoms-are-solid", work: ["Only something solid can throw a particle back."] },
                { text: through, value: through, why: "The charge is the same as in a ball as large as the atom. But now you can get much closer to all of it, and that makes the hill enormous.", mistake: "part-left-out", work: ["The same charge, so the same small hill"] },
              ],
            solution: [
              "A plus particle flying toward plus charge is going uphill. It turns back only if the hill is higher than the voltage that sped it up.",
              `At the surface of the ball the voltage is k Q / r = 9 × 10⁹ × ${Z} × 1.6 × 10⁻¹⁹ / ${per(R)} = ${num(skin)} V.${soft ? ` At the center it's half as much again, ${num(top)} V.` : ""}`,
              soft ? `The particle was sped up by ${num(MV * 1e6)} V, so the hill takes hardly any of its energy, and it flies on through the center.` : `The particle was sped up by only ${num(MV * 1e6)} V. So it runs out of speed outside the ball and flies back the way it came.`,
            ],
            sense: soft ? "On the far side it goes downhill again and gets all of its speed back." : "That's what a few of the particles did at the gold leaf. So the plus charge of an atom has to sit in a space as tiny as this.",
            // Another way: add up push times way, all the way in, and compare the hill with what the particle can climb.
            proof: () => { const hill = skinVolts(Z * e, R) + (soft ? area((x) => ballPush(Z * e, R, x, 300), 0, R, 100) : 0); return hill > MV * 1e6 ? back : through; },
          };
        }
        const nucleus = r.chance(0.5), wide = nucleus ? small * r.pick([1, 1.5, 2, 3]) * 1e-15 : big * r.pick([1, 1.1, 0.9]) * 1e-10, V = (KQ * Z) / wide;
        if (r.chance(0.5)) return {
          question: `Suppose the ${Z} plus charges of ${atom} are spread evenly through a ball with a radius of ${num(wide)} m. How high is the voltage at the surface of this ball${nucleus ? ", in millions of volts" : ""}? Each charge is 1.6 × 10⁻¹⁹ C, and k = 9 × 10⁹.`,
          right: { value: nucleus ? V / 1e6 : V, why: `φ = k Q / r = 9 × 10⁹ × ${Z} × 1.6 × 10⁻¹⁹ / ${per(wide)} = ${num(V)} V.` },
          wrong: [
            { value: (nucleus ? V / 1e6 : V) / Z, why: `That's for a single plus charge. The ${metal} atom has ${Z} of them.`, mistake: "part-left-out", work: [`9 × 10⁹ × 1.6 × 10⁻¹⁹ / ${per(wide)} = ${num(V / Z)}`] },
            { value: (nucleus ? V / 1e6 : V) / wide, why: "You divided by the radius twice, which gives the field. For the voltage you divide by it once.", mistake: "square-for-all", work: [`k Q / r² = ${num(V / wide)}`] },
            { value: (nucleus ? V / 1e6 : V) * 1.5, why: "That's the voltage at the center. It's lower at the surface, because the field inside points outward.", mistake: "stopped-early", work: [`1.5 × ${num(V)} = ${num(1.5 * V)}`] },
          ],
          typed: { unit: nucleus ? "million V" : "V", hint: "At its surface a ball of charge acts like a point at its center. The voltage is k Q / r." },
          solution: [`The charge is Q = ${Z} × 1.6 × 10⁻¹⁹ = ${num(Z * e)} C.`, "At the surface the ball acts as if all of the charge were at the center: φ = k Q / r.", `9 × 10⁹ × ${num(Z * e)} / ${per(wide)} = ${num(V)} V.`],
          sense: nucleus ? `A particle that was sped up by less than ${num(V / 1e6)} million volts can't climb this hill, so it has to turn around.` : "A particle that was sped up by millions of volts hardly notices this and flies straight through.",
          proof: () => skinVolts(Z * e, wide) / (nucleus ? 1e6 : 1),
        };
        const k = r.pick([2, 3, 4, 5, 10, 20, 50, 100, 1000, 10000]), what = r.chance(0.5), v = what ? k : k * k;
        return {
          question: `The plus charge of ${atom} is spread through a soft ball. Now squeeze the same charge into a ball with a radius ${num(k)} times smaller. How many times ${what ? "higher is the voltage" : "stronger is the field"} at its surface?`,
          right: { value: v, why: what ? `The voltage at the surface is k Q / r. With a radius ${num(k)} times smaller it's ${num(k)} times higher.` : `The field at the surface is k Q / r². With a radius ${num(k)} times smaller it's ${num(k)}² = ${num(k * k)} times stronger.` },
          wrong: [
            what ? { value: k * k, why: "That's how much stronger the field gets. For the voltage the radius counts only once.", mistake: "square-for-all", work: [`${num(k)}² = ${num(k * k)}`] } : { value: k, why: "That's how much higher the voltage gets. For the field the radius counts twice.", mistake: "grows-evenly", work: [`${num(k)} times smaller, ${num(k)} times stronger`] },
            { value: k ** 3, why: "That's how much more crowded the charge gets inside the ball. The question is about its surface.", mistake: "stopped-early", work: [`${num(k)}³ = ${num(k ** 3)}`] },
            { value: 1, why: "It's true that the charge is the same. But the surface is now much closer to all of it.", mistake: "part-left-out", work: ["Same charge, same effect"] },
          ],
          typed: { unit: "times", hint: what ? "At its surface a ball acts like a point at its center: φ = k Q / r." : "At its surface a ball acts like a point at its center: E = k Q / r²." },
          solution: ["Seen from its surface, the ball acts like a point charge at its center, and the charge is the same before and after.", what ? "The voltage there is k Q / r, so the radius counts once." : "The field there is k Q / r², so the radius counts twice.", what ? `So the voltage gets ${num(k)} times as high.` : `So the field gets ${num(k)} × ${num(k)} = ${num(k * k)} times as strong.`],
          sense: "The nucleus is more than ten thousand times smaller than the atom, so the same charge does far more there.",
          proof: () => { const at = (R: number) => (what ? skinVolts(1e-9, R) : ballPush(1e-9, R, R)); return at(1 / k) / at(1); },
        };
      }
      if (level === 2) {
        if (r.chance(0.3)) {
          const layers = 100 * r.int(5, 20), times = 1000 * r.int(10, 25), share = 1 / times ** 2, hits = layers * share * 1e6;
          return {
            question: `A gold leaf is ${num(layers)} layers of atoms thick, and in every layer the atoms sit side by side. The radius of a nucleus is ${num(times)} times smaller than the radius of its atom. A million fast particles are shot through the leaf. About how many of them fly straight at a nucleus?`,
            right: { value: hits, why: `A nucleus covers 1 / ${num(times)}² = ${num(share)} of the area of its atom. With ${num(layers)} layers that's ${num(layers * share)} of the leaf, so ${num(hits)} in a million.` },
            wrong: [
              { value: 1e6, why: "That would be right if atoms were solid all the way through. But only the nucleus is in the way, and it's tiny.", mistake: "atoms-are-solid", work: ["Every particle meets atoms, so every one hits something."] },
              { value: (layers / times) * 1e6, why: "You compared the widths. What counts for a target is its area, and that goes as the square of the width.", mistake: "grows-evenly", work: [`${num(layers)} / ${num(times)} = ${num(layers / times)}`, `10⁶ × ${num(layers / times)} = ${num((layers / times) * 1e6)}`] },
              { value: share * 1e6, why: `That's for a single layer. The particles have to get through ${num(layers)} of them.`, mistake: "part-left-out", work: [`1 / ${num(times)}² = ${num(share)}`, `10⁶ × ${num(share)} = ${num(share * 1e6)}`] },
            ],
            typed: { unit: "in a million", hint: "What counts for a target is its area. What fraction of the area of an atom does its nucleus cover? And remember that there are many layers." },
            solution: [
              `Look at one layer from the front. A nucleus is ${num(times)} times narrower than its atom and also ${num(times)} times shorter, so it covers 1 / ${num(times)}² = ${num(share)} of the atom's area.`,
              `The nuclei are so small that they hardly ever hide behind each other. So ${num(layers)} layers cover ${num(layers)} × ${num(share)} = ${num(layers * share)} of the leaf.`,
              `Of a million particles, 10⁶ × ${num(layers * share)} = ${num(hits)} fly straight at a nucleus.`,
            ],
            sense: "So nearly all of them fly through without hitting anything. A few more than this get thrown back, because the push of a nucleus reaches farther than its surface.",
            // Another way: the chance to miss in every single layer, one after the other.
            proof: () => -Math.expm1(layers * Math.log1p(-share)) * 1e6,
          };
        }
        if (r.chance(0.5)) {
          const MV = r.pick([1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7.7]), Vc = (1.5 * KQ * Z) / (big * 1e-10), share = (Vc / (MV * 1e6)) * 100;
          return {
            question: `If ${atom} were a soft ball of ${Z} plus charges with a radius of ${num(big)} × 10⁻¹⁰ m, the voltage at its center would be one and a half times k Q / r. A particle that was sped up by ${num(MV)} million volts flies right through the center. What percent of its energy does it need to get up there? One charge is 1.6 × 10⁻¹⁹ C, and k = 9 × 10⁹.`,
            right: { value: share, why: `The hill is 1.5 × ${num(Vc / 1.5)} = ${num(Vc)} V high, and ${num(Vc)} / ${per(MV * 1e6)} = ${num(share / 100)}, which is ${num(share)} percent.` },
            wrong: [
              { value: share / 1.5, why: "You used the voltage at the surface. But the hill keeps rising inside, until it's one and a half times as high.", mistake: "part-left-out", work: [`k Q / r = ${num(Vc / 1.5)} V`, `${num(Vc / 1.5)} / ${per(MV * 1e6)} = ${num(share / 150)}`] },
              { value: share / 100, why: "That's the fraction itself. In percent it's a hundred times this number.", mistake: "powers-of-ten", work: [`${num(Vc)} / ${per(MV * 1e6)} = ${num(share / 100)}`] },
              { value: Vc, why: "That's the height of the hill in volts. Now compare it with the voltage that sped up the particle.", mistake: "stopped-early", work: [`1.5 × ${num(Vc / 1.5)} = ${num(Vc)}`] },
            ],
            typed: { unit: "%", hint: "How many volts high is the hill? And how many volts sped up the particle?" },
            solution: [`k Q / r = 9 × 10⁹ × ${Z} × 1.6 × 10⁻¹⁹ / (${num(big)} × 10⁻¹⁰) = ${num(Vc / 1.5)} V. That's the voltage at the surface.`, `At the center it's one and a half times as high: ${num(Vc)} V.`, `The particle was sped up by ${num(MV * 1e6)} V. The hill takes ${num(Vc)} / ${per(MV * 1e6)} = ${num(share / 100)} of that, or ${num(share)} percent.`],
            sense: "A hill like that can't throw anything back. So when some particles did come back, the soft ball was finished.",
            proof: () => { const R = big * 1e-10, inside = area((x) => ballPush(Z * e, R, x, 300), 0, R, 100); return ((inside + skinVolts(Z * e, R)) / (MV * 1e6)) * 100; },
          };
        }
        const s = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8, 1.25, 1.5, 2, 2.5, 3, 4, 5]), motion = 13.6 / (s * s), electric = -27.2 / s, total = motion + electric, ask = r.pick(["total", "total", "motion", "electric"] as const), value = ask === "total" ? total : ask === "motion" ? motion : electric;
        const name = { total: "total energy", motion: "energy of motion", electric: "electric energy" }[ask], change = s < 1 ? `squeezed to ${num(s)} times its size` : `stretched to ${num(s)} times its size`, eV = (n: number) => `${num(n)} eV`;
        return {
          question: `In hydrogen at its normal size, the electron has 13.6 eV of energy of motion and −27.2 eV of electric energy. Suppose the atom is ${change}. What is its ${name} then?`,
          right: { text: eV(value), value, why: ask === "motion" ? `It goes as 1 over the size squared: 13.6 / ${num(s)}² = ${eV(motion)}.` : ask === "electric" ? `It goes as 1 over the size: −27.2 / ${num(s)} = ${eV(electric)}.` : `Motion: 13.6 / ${num(s)}² = ${num(motion, 4)}. Electric: −27.2 / ${num(s)} = ${num(electric, 4)}. Together ${eV(total)}.` },
          wrong: ask === "total"
            ? [
              { text: eV(13.6 / s - 27.2 / s), value: -13.6 / s, why: "You let both energies change in step. But the energy of motion goes as the square, because half the space means twice the momentum.", mistake: "grows-evenly", work: [`−13.6 / ${num(s)} = ${num(-13.6 / s)}`] },
              { text: eV(electric), value: electric, why: "That's the electric energy alone. The energy of motion has changed too.", mistake: "part-left-out", work: [`−27.2 / ${num(s)} = ${num(electric)}`] },
              { text: eV(13.6 * s * s - 27.2 * s), value: 13.6 * s * s - 27.2 * s, why: "Both of them went the wrong way. In a smaller atom there's more energy of motion, and the electric energy is farther below zero.", mistake: "upside-down", work: [`13.6 × ${num(s)}² − 27.2 × ${num(s)} = ${num(13.6 * s * s - 27.2 * s)}`] },
            ]
            : [
              { text: eV(ask === "motion" ? 13.6 / s : electric / s), value: ask === "motion" ? 13.6 / s : electric / s, why: ask === "motion" ? "You let it change in step with the size. But it goes as the square: half the space, twice the momentum, four times the energy." : "You used the square, but that's for the energy of motion. The electric energy goes as 1 over the size.", mistake: ask === "motion" ? "grows-evenly" : "square-for-all", work: [`${ask === "motion" ? "13.6" : "−27.2"} / ${num(s)}${ask === "motion" ? "" : "²"} = ${num(ask === "motion" ? 13.6 / s : electric / s)}`] },
              { text: eV(ask === "motion" ? 13.6 * s * s : -27.2 * s), value: ask === "motion" ? 13.6 * s * s : -27.2 * s, why: "It went the wrong way. In a smaller atom both energies are larger in size.", mistake: "upside-down", work: [`${ask === "motion" ? `13.6 × ${num(s)}²` : `−27.2 × ${num(s)}`} = ${num(ask === "motion" ? 13.6 * s * s : -27.2 * s)}`] },
              { text: eV(ask === "motion" ? 13.6 : -27.2), value: ask === "motion" ? 13.6 : -27.2, why: "It does depend on the size, and that's exactly why the atom has a size it prefers.", mistake: "part-left-out" },
            ],
          solution: [
            `The electric energy goes as 1 over the size, so it becomes −27.2 / ${num(s)} = ${num(electric, 4)} eV.`,
            `The energy of motion goes as 1 over the size squared: 13.6 / ${num(s)}² = ${num(motion, 4)} eV.`,
            ask === "total" ? `The total is ${num(motion, 4)} − ${num(-electric, 4)} = ${num(total)} eV.` : `The question wants the ${name}, which is ${num(value)} eV.`,
          ],
          sense: `At the normal size the total is −13.6 eV. Here it's ${num(total)} eV, which is higher, so the atom won't stay at this size by itself.`,
          // Another way: work it out from the graph's own constants, a momentum of ħ over the size and Coulomb's energy.
          proof: () => { const a = 5.292e-11 * s, p = 1.0546e-34 / a, mv = (p * p) / (2 * 9.109e-31) / 1.602e-19, el = -(8.988e9 * 1.602e-19) / a; return ask === "motion" ? mv : ask === "electric" ? el : Math.abs(mv + el) < 0.02 && total === 0 ? 0 : mv + el; },
        };
      }
      const A = r.pick([1, 2, 3, 4, 5, 6, 8, 9]), B = r.pick([4, 5, 6, 8, 10, 12, 15, 16, 20]), best = (2 * A) / B, low = -(B * B) / (4 * A), size = r.chance(0.5), thing = r.pick(["An imaginary atom", "An imaginary particle bound to a center", "An atom in a made-up world"]);
      if (r.chance(0.6)) return {
        question: `${thing} has two energies that depend on its size a, measured in nanometers: ${num(A)} / a² for the motion and −${num(B)} / a for the electric pull, both in eV. ${size ? "At what size is the total lowest?" : "How low can the total get?"}`,
        right: { value: size ? best : low, why: size ? `At the lowest point the slope is zero: −2 × ${num(A)} / a³ + ${num(B)} / a² = 0. So a = 2 × ${num(A)} / ${num(B)} = ${num(best)} nm.` : `It's lowest at a = 2 × ${num(A)} / ${num(B)} = ${num(best)} nm. There it's ${num(A / best ** 2, 4)} − ${num(B / best, 4)} = ${num(low, 4)} eV.` },
        wrong: size
          ? [
            { value: A / B, why: "That's where the two energies cancel and the total is zero. It's lowest farther out, where the slope is zero.", mistake: "balanced-is-steady", work: [`${num(A)} / a² = ${num(B)} / a`, `a = ${num(A)} / ${num(B)} = ${num(A / B)}`] },
            { value: B / (2 * A), why: "The fraction is upside down. A stronger pull has to make the atom smaller.", mistake: "upside-down", work: [`${num(B)} / (2 × ${num(A)}) = ${num(B / (2 * A))}`] },
          ]
          : [
            { value: -B / best, why: "That's the electric energy alone at the best size. You still have to add the energy of motion.", mistake: "part-left-out", work: [`−${num(B)} / ${num(best, 4)} = ${num(-B / best)}`] },
            { value: best, why: "That's the best size. Now put it into both energies and add them.", mistake: "stopped-early", work: [`a = 2 × ${num(A)} / ${num(B)} = ${num(best)}`] },
            { value: -low, why: "The number itself is right. But the total is below zero, or else the thing would fly apart.", mistake: "sign-dropped", work: [`${num(B)}² / (4 × ${num(A)}) = ${num(-low)}`] },
          ],
        typed: { unit: size ? "nm" : "eV", hint: "At the lowest point a tiny change of size changes almost nothing. The slope of 1/a² is −2/a³, and the slope of 1/a is −1/a²." },
        solution: [
          "Where the total is lowest its slope is zero, so going slightly smaller or larger makes almost no difference.",
          `The slope of ${num(A)} / a² is −${num(2 * A)} / a³, and the slope of −${num(B)} / a is +${num(B)} / a².`,
          `They cancel when ${num(2 * A)} / a³ = ${num(B)} / a², so a = ${num(2 * A)} / ${num(B)} = ${num(best, 4)} nm.`,
          ...(size ? [] : [`There the motion has ${num(A)} / ${num(best, 4)}² = ${num(A / best ** 2, 4)} eV and the pull −${num(B)} / ${num(best, 4)} = −${num(B / best, 4)} eV. Together that's ${num(low, 4)} eV.`]),
        ],
        sense: "At the lowest point the electric energy is always minus two times the energy of motion. Hydrogen follows this rule too, with 13.6 and −27.2 eV.",
        proof: () => { const at = solve((a) => slope((x) => A / (x * x) - B / x, a, a * 1e-4), best / 20, best * 20); return size ? at : A / (at * at) - B / at; },
      };
      const Zn = r.pick([2, 3, 4, 5, 6]), heavy = r.chance(0.5), M = r.pick([2, 5, 10, 50, 207]), f = heavy ? M : Zn, askE = r.chance(0.5), a0 = 0.053, val = askE ? 13.6 * (heavy ? M : Zn * Zn) : (a0 / f) * 1000;
      return {
        question: heavy
          ? `${M === 207 ? "A muon is a particle like the electron, but 207 times as heavy." : `Imagine an electron ${M} times as heavy as a real one.`} In the same space its energy of motion would be ${M} times smaller. ${askE ? "How much energy would it take to pull it out of a hydrogen atom, in eV? For a real electron it's 13.6 eV." : "How large would a hydrogen atom be with it, in thousandths of a nanometer? With a real electron it's 53."} Treat the nucleus as fixed.`
          : `An atom has lost all but one of its electrons, and its nucleus has ${Zn} plus charges. So at the same size, its electric energy is ${Zn} times that of hydrogen. ${askE ? "How much energy does it take to pull out the last electron, in eV? For hydrogen it's 13.6 eV." : "How large is the atom, in thousandths of a nanometer? For hydrogen it's 53."}`,
        right: { value: askE ? val : (53 / f), why: heavy ? (askE ? `The best size is ${M} times smaller, so the electric energy is ${M} times larger, and so is the total: 13.6 × ${M} = ${num(val)} eV.` : `The best size is where the motion and the pull balance. With ${M} times less energy of motion it's ${M} times smaller: 53 / ${M} = ${num(53 / M)}.`) : (askE ? `The atom is ${Zn} times smaller and the charge is ${Zn} times larger, so the energy is ${Zn}² = ${Zn * Zn} times as large: ${num(val)} eV.` : `A pull ${Zn} times stronger makes the best size ${Zn} times smaller: 53 / ${Zn} = ${num(53 / Zn)}.`) },
        wrong: askE
          ? [
            heavy ? { value: 13.6 * M * M, why: "You let it grow with the square. But the electric energy goes as 1 over the size, so the smaller size counts only once.", mistake: "square-for-all", work: [`13.6 × ${M}² = ${num(13.6 * M * M)}`] } : { value: 13.6 * Zn, why: "You counted only the larger charge. The atom has also become smaller, and that counts once more.", mistake: "part-left-out", work: [`13.6 × ${Zn} = ${num(13.6 * Zn)}`] },
            { value: 13.6 / f, why: "It went the wrong way. A smaller, more tightly bound atom is harder to pull apart.", mistake: "upside-down", work: [`13.6 / ${f} = ${num(13.6 / f)}`] },
          ]
          : [
            { value: 53 / (f * f), why: "You used the square. The best size is 2 A / B, so each of the two energies counts only once.", mistake: "square-for-all", work: [`53 / ${f}² = ${num(53 / (f * f))}`] },
            { value: 53 * f, why: `It went the wrong way. ${heavy ? "If motion costs less energy, the atom can shrink further." : "A stronger pull makes the atom smaller."}`, mistake: "upside-down", work: [`53 × ${f} = ${num(53 * f)}`] },
          ],
        typed: { unit: askE ? "eV" : "× 0.001 nm", hint: "Write the two energies as A / a² and −B / a. The best size is 2 A / B. Which one has changed, A or B?" },
        solution: [
          "Write the energies as A / a² for the motion and −B / a for the pull. The total is lowest at a = 2 A / B, and there it's −B² / (4 A).",
          heavy ? `Here A is ${M} times smaller, and B is the same as before.` : `Here B is ${Zn} times larger, and A is the same as before.`,
          askE ? `So the energy B² / (4 A) is ${heavy ? M : `${Zn}² = ${Zn * Zn}`} times as large: ${num(val)} eV.` : `So the size 2 A / B is ${f} times smaller: 53 / ${f} = ${amount(53 / f, "thousandth")} of a nanometer.`,
        ],
        sense: heavy ? `${M === 207 ? "Atoms like that" : "A muon is like a heavy electron, with 207 times the mass. Atoms with one"} have really been made. The muon sits so close to the center that it feels how large the nucleus is.` : "Measured values fit this rule closely, and the full theory gives the same.",
        proof: () => { const Am = 13.6 * 53 * 53 / (heavy ? M : 1), Bm = 27.2 * 53 * (heavy ? 1 : Zn), at = solve((a) => slope((x) => Am / (x * x) - Bm / x, a, a * 1e-4), 0.01, 500); return askE ? -(Am / (at * at) - Bm / at) : at; },
      };
    },
  },
  {
    id: "metal-skin", name: "The surface of a metal",
    spot: "You have charge on metal, the field just outside it, sparks, metal plates, or metal balls connected by a wire.",
    teach: [
      "Put some extra electrons on a metal spoon. They push each other away, and in a metal they're free to move, so they get as far apart as they can and stop only at the surface. After that nothing moves anymore. That tells you there's no field left inside, because otherwise they'd still be moving.",
      "Now take one square meter of that surface, with σ coulombs on it. All the flux of this charge has to go somewhere, and it can't go inward, because there's no field in there. So all of it goes outward, and E = σ / ε₀. A lone sheet of plastic sends half to each side, while the surface of a metal sends all of it to one side. That's where the factor of 2 comes from.",
      "It also helps to split the field into two halves. One half is made by the charge right here, σ / (2 ε₀) on both sides. The other half comes from all the rest of the charge on the metal. Outside the two add up, and inside they cancel. Only that other half pulls on the charge here, because no charge pushes itself.",
    ],
    see: {
      demo: { plot: "twosheets" },
      guess: "A charged metal plate has half of its charge on each face. To copy it, give both sheets a charge of 1. What will the field be inside the metal, between the two sheets, and what will it be outside?",
      saw: "Between them it's 0, as it has to be inside a metal. Outside it's 1.00 on the right and −1.00 on the left, so it points away from the plate on both sides. That's the full σ/ε₀, though each sheet alone makes only half. If you set one of them to 0 you see the lone sheet, with half on both sides.",
    },
    plan: [
      "All the extra charge is on the faces of the metal. Ask which faces, and how much is on each.",
      "Work out σ, which is the charge on a face divided by its area.",
      "Just outside a metal, E = σ / ε₀. For a lone thin sheet of plastic it's σ / (2 ε₀).",
      "Metals that touch or are connected by a wire are at one voltage. For balls that are far apart, that's k Q / R.",
    ],
    say: {
      ask: "A plastic sheet and the face of a metal have the same charge on each square meter. Why is the field in front of the metal twice as strong?",
      points: ["Every square meter sends out the same flux", "From the plastic it goes to both sides, half to each", "There's no field inside the metal, so nothing can go that way", "All of it leaves on the outside"],
      model: "The same charge sends out the same flux. The plastic sheet can send it to both sides, so each side gets half. Behind the face of the metal there's more metal, where the field is zero, so no flux can go that way and all of it has to leave on one side. The same flux through half as many lids makes twice the field. It's the other charges on the metal that cancel the field inside and double it outside.",
    },
    step: "Metals",
    before: { lesson: "electrostatics", what: "voltage, and the field as its slope" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const name = r.pick(["a metal door handle", "the roof of a car", "a polished steel ball", "a large metal plate in a lab", "a copper pipe", "an aluminum pot"]);
        if (r.chance(0.5)) {
          const E = r.pick([1, 1.5, 2, 2.5, 3, 0.5, 0.8, 0.2, 0.3, 0.1, 1.2]), s = 8.85 * E;
          return {
            question: `Just outside ${name} the field is ${num(E)} million V/m. How many millionths of a coulomb are on each square meter of its surface there? Use ε₀ = ${EPS}.`,
            right: { value: s, why: `σ = ε₀ E = ${EPS} × ${num(E * 1e6)} = ${num(s * 1e-6)} C on each square meter.` },
            wrong: [
              { value: 2 * s, why: "The 2 is for a lone sheet, which sends its field out to both sides. The surface of a metal sends it only outward.", mistake: "one-sheet-or-metal", work: [`2 × ${EPS} × ${num(E * 1e6)} = ${num(2 * s * 1e-6)} C`] },
              { value: E / 8.85, why: "You divided. But a stronger field needs more charge on the surface, so you multiply by ε₀.", mistake: "upside-down", work: [`${num(E)} / 8.85 = ${num(E / 8.85)}`] },
              { value: s * 1e-6, why: "That's in coulombs. The question wants millionths.", mistake: "powers-of-ten", work: [`${EPS} × ${num(E * 1e6)} = ${num(s * 1e-6)} C`] },
            ],
            typed: { unit: "µC", hint: "E = σ / ε₀, so σ = ε₀ E. 1 µC is a millionth of a coulomb." },
            solution: ["There's no field inside the metal, so all the flux of the surface charge goes outward: E = σ / ε₀.", `σ = ε₀ E = ${EPS} × ${num(E * 1e6)} = ${num(s * 1e-6)} C on each square meter.`, `That's ${amount(s, "millionth")} of a coulomb.`],
            sense: "Dry air sparks at 3 million V/m, so in air you can never have more than about 27 millionths on each square meter.",
            proof: () => solve((x) => 2 * sheetPush(x * 1e-6) - E * 1e6, 0, 1000),
          };
        }
        const s = r.pick([0.5, 1, 1.5, 2, 3, 4, 5, 8, 10, 12, 15, 20]), E = (s * 1e-6) / E0;
        return {
          question: `On the surface of ${name} there ${s === 1 ? "is" : "are"} ${num(s)} ${s === 1 ? "millionth" : "millionths"} of a coulomb on each square meter. How strong is the field just outside, in thousands of volts per meter? Use ε₀ = ${EPS}.`,
          right: { value: E / 1000, why: `E = σ / ε₀ = ${num(s * 1e-6)} / (${EPS}) = ${num(E)} V/m.` },
          wrong: [
            { value: E / 2000, why: "You used σ / (2 ε₀), the rule for a lone sheet. Behind this surface there's metal without a field, so all the flux goes outward.", mistake: "one-sheet-or-metal", work: [`${num(s * 1e-6)} / (2 × ${EPS}) = ${num(E / 2)}`] },
            { value: E, why: "That's in volts per meter. The question wants thousands of them.", mistake: "powers-of-ten", work: [`${num(s * 1e-6)} / (${EPS}) = ${num(E)} V/m`] },
            { value: 8.85 * s, why: "You multiplied by ε₀. To get the field, you divide the charge by it.", mistake: "upside-down", work: [`${num(s)} × 8.85 = ${num(8.85 * s)}`] },
          ],
          typed: { unit: "thousand V/m", hint: "There's no field inside the metal, so the flux of the surface charge can go only to one side: E = σ / ε₀." },
          solution: ["Draw a flat box, half in the metal and half outside. Nothing goes through the inner lid, because the field in there is zero.", "So all the flux leaves through the outer lid: E = σ / ε₀.", `${num(s * 1e-6)} / (${EPS}) = ${num(E)} V/m, which is ${num(E / 1000)} thousand.`],
          sense: E > 2e6 ? "That's not far from the 3 million at which dry air sparks." : "Dry air sparks at 3 million V/m, so this is still safe.",
          proof: () => (2 * sheetPush(s * 1e-6)) / 1000,
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const side = r.pick([20, 30, 40, 50, 60, 80]), n = r.pick([10, 20, 30, 50, 80, 100, 200, 400]), A = (side / 100) ** 2, E = (n * 1e-9) / (2 * A * E0);
          if (E > 2.5e6 || E < 500) return null;
          return {
            question: `A thin square metal plate, ${side} cm by ${side} cm, stands alone and gets ${bil(n)} in all. How strong is the field just in front of the middle of the plate? Assume the charge is evenly spread, and use ε₀ = ${EPS}.`,
            right: { value: E, why: `The charge goes to both faces, half to each: σ = ${num(n / 2)} × 10⁻⁹ / ${num(A)} = ${num((n * 0.5e-9) / A)} C/m². Then E = σ / ε₀ = ${num(E)} V/m.` },
            wrong: [
              { value: 2 * E, why: "You put all the charge on one face. On a plate that stands alone it goes to both, half to each.", mistake: "part-left-out", work: [`σ = ${nano(n)} / ${num(A)} = ${num((n * 1e-9) / A)}`, `E = σ / ε₀ = ${num(2 * E)}`] },
              { value: E / 2, why: "You counted two faces and then also used the 2 for a lone sheet. You need only one of them: either two metal faces with σ / ε₀, or one sheet with σ / (2 ε₀).", mistake: "one-sheet-or-metal", work: [`σ = ${num((n * 0.5e-9) / A)}`, `σ / (2 ε₀) = ${num(E / 2)}`] },
              { value: (n * 1e-9) / 2 / E0, why: "The area is missing. What counts is the charge on each square meter.", mistake: "stopped-early", work: [`${num(n / 2)} × 10⁻⁹ / (${EPS}) = ${num((n * 1e-9) / 2 / E0)}`] },
            ],
            typed: { unit: "V/m", hint: "How many faces does the charge sit on? Work out the charge on each square meter of one face." },
            solution: [`The extra charge spreads over the surface, so half of it goes to each face: ${amount(n / 2, "billionth")} of a coulomb.`, `One face has ${num(side / 100)} × ${num(side / 100)} = ${num(A)} m². So σ = ${num(n / 2)} × 10⁻⁹ / ${num(A)} = ${num((n * 0.5e-9) / A)} C/m².`, `Just outside a metal, E = σ / ε₀ = ${num((n * 0.5e-9) / A)} / (${EPS}) = ${num(E)} V/m.`],
            sense: "A plastic sheet with the same total charge would make exactly the same field. If you keep track of the faces, the two rules agree.",
            proof: () => 2 * sheetPush((n * 0.5e-9) / A),
          };
        }
        const R = r.pick([5, 8, 10, 12, 15, 20, 25, 30, 50]), E = r.pick([0.2, 0.5, 0.8, 1, 1.5, 2, 2.5, 3]), Q = E0 * E * 1e6 * 4 * Math.PI * (R / 100) ** 2 * 1e9;
        return {
          question: `The field at the surface of a round metal ball with a radius of ${cm(R)} is ${num(E)} million V/m. How much extra charge does the ball carry, in billionths of a coulomb? Use ε₀ = ${EPS}. The surface of a ball has the area 4 π r².`,
          right: { value: Q, why: `σ = ε₀ E = ${num(E0 * E * 1e6)} C/m², and the surface has 4 π × ${num(R / 100)}² = ${num(4 * Math.PI * (R / 100) ** 2)} m². Together that's ${num(Q * 1e-9)} C.` },
          wrong: [
            { value: 2 * Q, why: "You used the 2 for a lone sheet. The surface of a metal sends its field only outward.", mistake: "one-sheet-or-metal", work: [`2 ε₀ E × area = ${num(2 * Q * 1e-9)} C`] },
            { value: E0 * E * 1e15, why: "That's the charge on one square meter. You still have to multiply it by the area of the ball's surface.", mistake: "stopped-early", work: [`${EPS} × ${num(E * 1e6)} = ${num(E0 * E * 1e6)} C`] },
            { value: Q / 4, why: "You used the area of a flat circle, π r². The surface of a ball is four times that.", mistake: "part-left-out", work: [`π × ${num(R / 100)}² = ${num(Math.PI * (R / 100) ** 2)} m²`, `${num(E0 * E * 1e6)} × ${num(Math.PI * (R / 100) ** 2)} = ${num((Q / 4) * 1e-9)} C`] },
          ],
          typed: { unit: "nC", hint: "First find the charge on each square meter, σ = ε₀ E. Then you need the area of the ball's surface." },
          solution: [`The surface of the metal has σ = ε₀ E = ${EPS} × ${num(E * 1e6)} = ${num(E0 * E * 1e6)} C on each square meter.`, `The area of the ball's surface is 4 π r² = 4 π × ${num(R / 100)}² = ${num(4 * Math.PI * (R / 100) ** 2)} m².`, `Multiply them, and you get ${num(Q * 1e-9)} C, or ${amount(Q, "billionth")} of a coulomb.`],
          sense: "You can check it with Coulomb's law. From outside the ball acts like a point, so k Q / r² must give the same field.",
          proof: () => (E * 1e6) / ballPush(1e-9, R / 100, R / 100),
        };
      }
      const kind = r.int(0, 1);
      if (kind === 0) {
        const ratio = r.pick([2, 3, 4, 5, 10]), big = r.pick([10, 12, 15, 20, 30]), small = big / ratio, Eb = r.pick([1, 1.5, 2, 3, 5, 6, 8]) * 1e5, Es = Eb * ratio, askCharge = r.chance(0.4), Q = (Eb * (big / 100) ** 2) / 9, q = Q / ratio;
        if (!Number.isInteger(small * 2) || Es > 3e6) return null;
        return {
          question: `Two metal balls stand far apart, connected by a long thin wire. Their radii are ${cm(big)} and ${cm(small)}. They're charged together until the field at the surface of the large ball is ${num(Eb)} V/m. ${askCharge ? `The large ball now has ${bil(Q)}. How many billionths are on the small one?` : "How strong is it at the surface of the small one?"}`,
          right: { value: askCharge ? q : Es, why: askCharge ? `The wire makes the voltages equal, so k Q / R is the same for both. That means the charges go as the radii: ${num(Q)} / ${ratio} = ${num(q)}.` : `The wire makes the voltages equal, and at the surface of a ball the field is voltage / radius. A radius ${ratio} times smaller means ${ratio} times the field: ${num(Es)} V/m.` },
          wrong: askCharge
            ? [
              { value: Q, why: "The voltages are equal, not the charges. The small ball needs less charge for the same voltage.", mistake: "part-left-out", work: [`Shared evenly: ${num(Q)} each`] },
              { value: Q / ratio ** 2, why: "You divided up the charge by area. That would make the fields equal, but then the voltages would differ and charge would still move.", mistake: "square-for-all", work: [`${num(Q)} / ${ratio}² = ${num(Q / ratio ** 2)}`] },
              { value: Q * ratio, why: "It went the wrong way. The small ball holds less, not more.", mistake: "upside-down", work: [`${num(Q)} × ${ratio} = ${num(Q * ratio)}`] },
            ]
            : [
              { value: Eb, why: "The voltages are equal, not the fields. Around a small ball the same voltage falls off much more steeply.", mistake: "part-left-out", work: ["Connected by metal, so the same field"] },
              { value: Es * ratio, why: "You used the square, as you would for equal charges. But the small ball gets less charge, so only one power is left.", mistake: "square-for-all", work: [`${num(Eb)} × ${ratio}² = ${num(Es * ratio)}`] },
              { value: Eb / ratio, why: "It went the wrong way. The charge is more crowded on the small ball.", mistake: "upside-down", work: [`${num(Eb)} / ${ratio} = ${num(Eb / ratio)}`] },
            ],
          typed: { unit: askCharge ? "nC" : "V/m", hint: "Charge moves through the wire until both balls are at the same voltage. For a ball that's k Q / R, and its field is k Q / R²." },
          solution: [
            "The wire and the two balls are one piece of metal, so charge moves until all of it is at one voltage.",
            "Far apart, each ball has the voltage k Q / R from its own charge. So Q / R is the same for both.",
            askCharge ? `The small ball's radius is ${ratio} times smaller, so its charge is too: ${num(Q)} / ${ratio} = ${amount(q, "billionth")} of a coulomb.` : `The field at the surface is k Q / R², which is the voltage divided by R. So with a radius ${ratio} times smaller it's ${ratio} times as strong: ${num(Es)} V/m.`,
          ],
          sense: "This is why sparks start at sharp points and small balls, and why high-voltage equipment is made large and round.",
          proof: () => { const share = (Q * skinVolts(1e-9, big / 100)) / skinVolts(1e-9, small / 100); return askCharge ? share : ballPush(share * 1e-9, small / 100, small / 100); },
        };
      }
      const E = r.pick([0.2, 0.3, 0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3]), side = r.pick([10, 20, 30, 40, 50, 100]), A = (side / 100) ** 2, P = (E0 * (E * 1e6) ** 2) / 2, F = P * A, mN = F < 0.1, shown = mN ? F * 1000 : F, unit = mN ? "thousandths of a newton" : "newtons";
      return {
        question: `Two large metal plates, ${side} cm by ${side} cm, face each other at a small distance and carry opposite charges. The field between them is ${num(E)} million V/m. How hard do they pull on each other, in ${unit}? Use ε₀ = ${EPS}.`,
        right: { value: shown, why: `Each plate has σ A = ε₀ E A = ${num(E0 * E * 1e6 * A)} C and sits in the field of the other one, which is only half of E. So F = ${num(E0 * E * 1e6 * A)} × ${num(E * 5e5)} = ${num(F)} N.` },
        wrong: [
          { value: 2 * shown, why: "You used the whole field. But half of it is made by the plate's own charge, and a plate doesn't pull on itself.", mistake: "part-left-out", work: [`${num(E0 * E * 1e6 * A)} × ${num(E * 1e6)} = ${num(2 * F)} N`] },
          { value: shown / 2, why: "You halved twice. The charge on the plate is the full ε₀ E A, and only the field gets halved.", mistake: "one-sheet-or-metal", work: [`σ = ε₀ E / 2 = ${num(E0 * E * 5e5)}`, `F = ${num(F / 2)} N`] },
          { value: shown / A, why: "That's the pull on one whole square meter. Multiply it by the area of a plate.", mistake: "stopped-early", work: [`ε₀ E² / 2 = ${num(P)} N on each square meter`] },
        ],
        typed: { unit: mN ? "mN" : "N", hint: "How much charge is on one plate? And how much of the field between them is made by the other plate alone?" },
        solution: [
          `At the metal E = σ / ε₀, so σ = ${EPS} × ${num(E * 1e6)} = ${num(E0 * E * 1e6)} C/m². With ${num(A)} m², one plate has ${num(E0 * E * 1e6 * A)} C.`,
          "Each plate makes half of the field between them. A plate doesn't pull on itself, so only the other one's half counts.",
          `F = charge × half the field = ${num(E0 * E * 1e6 * A)} × ${num(E * 5e5)} = ${num(F)} N${mN ? `, or ${amount(shown, "thousandth")}` : ""}.`,
        ],
        sense: E === 3 ? "That's 40 N on each square meter, the weight of 4 kg. In dry air you can't get more, because at 3 million V/m it sparks." : `That's ${num(P, 2)} N on each square meter. At the 3 million V/m where air sparks it's about 40, the weight of 4 kg.`,
        // Another way: the other plate as a wide sheet of rings, pulling at a hundred small tiles of this one.
        proof: () => { const s = E0 * E * 1e6, other = sheetPush(s); let f = 0; for (let i = 0; i < 100; i++) f += ((s * A) / 100) * other; return mN ? f * 1000 : f; },
      };
    },
  },
  {
    id: "metal-box", name: "Inside and outside a metal box", concept: true,
    spot: "There's a closed metal box, can, car or cage. You want to know if there's a field inside or outside, or how much charge sits on which wall.",
    teach: [
      "Think of the charges in the metal as a crowd that settles down only when nobody is being pushed anymore. Bring a plus charge near a closed can from outside. The free electrons are drawn to the near side until their own field cancels the new one all through the metal. The hole inside never notices. That's the shield, and for an empty hole it works even with walls as thin as foil.",
      "Now hang +5 inside the can. Again the crowd moves until there's no field in the metal. For that, −5 has to gather on the inner wall, because a surface drawn in the metal can't have any flux, so the charge inside it has to add up to zero. But the can didn't get any new charge. If −5 went to the inner wall, the rest is left with +5, and that sits on the outer face. So people outside see the field of +5.",
      "You can keep track of it like a bank account, with three places: the hole, the inner wall and the outer face. The hole plus the inner wall is always zero, and the inner wall plus the outer face is whatever the metal was given. If you ground the can, the outer face can lose its charge, and then there's no field outside.",
    ],
    see: {
      demo: { plot: "twosheets" },
      guess: "A metal wall stands in a field of 1 that points to the right. Its charges shift, −1 to the left face and +1 to the right face. Set the two sheets like that. What field do they make in the metal between them, and what field outside? Then add the 1 from outside in your head.",
      saw: "Between the faces they make −1.00, which exactly cancels the field from outside. To the left and right they make 0.00, so out there the outside field is the same as before. The wall doesn't block anything. It makes a second field that cancels the first one inside the metal.",
    },
    plan: [
      "Draw a surface inside the metal, all around the hole. The field there is zero, so the charge inside the surface adds up to zero.",
      "That gives you the inner wall, which has exactly the opposite of what hangs in the hole.",
      "The metal as a whole keeps what it was given, and that gives you the outer face.",
      "From outside you see only the charge of the outer face. If the box is grounded, that charge can run off.",
    ],
    say: {
      ask: "I put my phone in a closed metal tin, and someone else puts a charged ball in another tin. Is the phone shielded from outside? And are we shielded from the ball?",
      points: ["An empty hole in metal has no field, whatever is outside", "The charged ball pulls opposite charge to the inner wall", "The tin keeps its total charge, so the outer face gets the same charge as the ball", "That charge makes a field outside, unless the tin is grounded"],
      model: "The phone is shielded. Charges from outside only shift the charges on the outer face, and there's no field in the hole. The ball is different. It pulls opposite charge to the inner wall, and since the tin hasn't been given anything extra, the outer face is left with the same charge as the ball. That makes a field outside. Only if you ground the tin can this charge run off, and then we're shielded too.",
    },
    step: "Does the box work both ways?",
    before: { lesson: "electrostatics", what: "why no field means one voltage everywhere, and why a round trip costs nothing" },
    make: (r, level): Made | null => {
      if (r.chance(0.5)) return boxes(r, level);
      const can = r.pick(["tin can with a lid", "metal box", "cookie tin", "metal bucket with a metal lid", "steel safe"]), give = r.not(-9, 9, [0]), bead = r.not(-9, 9, [0]), pl = (n: number) => `${signed(n)} ${Math.abs(n) === 1 ? "billionth" : "billionths"} of a coulomb`;
      if (level === 1) {
        const neutral = r.chance(0.4), g = neutral ? 0 : give, inner = r.chance(0.4), value = inner ? -bead : g + bead;
        if (value === 0) return null;
        return {
          question: `A closed ${can} ${neutral ? "is neutral and isn't connected to anything" : `has been given ${pl(g)}`}. A bead with ${pl(bead)} hangs inside on a silk thread without touching anything. How many billionths of a coulomb are on the ${inner ? "inner wall" : "outer face"} of the metal?`,
          right: { value, why: inner ? `A surface drawn in the metal has no flux through it, so the bead and the inner wall add up to zero. The wall has ${signed(-bead)}.` : `The inner wall takes ${signed(-bead)}. The metal has ${signed(g)} in all, so ${num(g)} ${bead < 0 ? "−" : "+"} ${Math.abs(bead)} = ${num(value)} is on the outer face.` },
          wrong: inner
            ? [
              { value: bead, why: "The size is right. But the bead pulls the opposite kind of charge to the wall next to it.", mistake: "sign-dropped", work: [`Same as the bead: ${num(bead)}`] },
              { value: g - bead, why: "You added what the metal was given. But that goes to the outer face, because there can't be any field in the metal.", mistake: "charge-stays-put", work: [`${num(g)} ${-bead < 0 ? "−" : "+"} ${Math.abs(bead)} = ${num(g - bead)}`] },
              g ? { value: g, why: "The charge the metal was given stays on the outside. The inner wall depends only on what hangs in the hole.", mistake: "charge-stays-put", work: [`The metal has ${num(g)}`] } : { value: 0, why: "The metal is neutral as a whole. But the bead has pulled its charges apart, so there's some on each face.", mistake: "metal-blocks-all", work: ["A neutral box has no charge anywhere"] },
            ]
            : [
              { value: g - bead, why: `You changed the outer face the wrong way. If ${signed(-bead)} goes to the inner wall, the outer face ends up with ${Math.abs(bead)} ${bead > 0 ? "more" : "less"}.`, mistake: "sign-dropped", work: [`${num(g)} ${-bead < 0 ? "−" : "+"} ${Math.abs(bead)} = ${num(g - bead)}`] },
              ...(g ? [{ value: g, why: "The outer face doesn't keep just what it was given. The inner wall has taken its charge from the rest of the metal.", mistake: "part-left-out", work: [`Given to the metal: ${num(g)}`] }] : [{ value: 0, why: "The metal is neutral as a whole. But the bead has pulled its charges apart, so there's some on each face.", mistake: "metal-blocks-all", work: ["A neutral box has no charge anywhere"] }]),
              { value: -bead, why: "That's on the inner wall. The question asks for the outer face.", mistake: "stopped-early", work: [`Opposite to the bead: ${num(-bead)}`] },
            ],
          typed: { unit: "nC", hint: "Draw a closed surface inside the metal, around the hole. The field there is zero, so how much charge must be inside it? 1 nC is a billionth of a coulomb." },
          solution: [
            "There's no field in the metal itself. So a surface drawn in it has no flux, and the charge inside it adds up to zero.",
            `The bead with ${signed(bead)} and the inner wall are inside it, so the inner wall has ${signed(-bead)}.`,
            inner ? `What the metal was given doesn't matter here, because it sits on the outer face.` : `The metal has ${signed(g)} in all, so the outer face has ${num(g)} − ${-bead < 0 ? `(${num(-bead)})` : num(-bead)} = ${num(value)}.`,
          ],
          sense: inner ? "It doesn't matter where in the hole the bead hangs. The charge on the wall only spreads out differently." : `You can check it with a surface around everything. It contains the bead and the metal, ${num(bead)} ${g < 0 ? "−" : "+"} ${Math.abs(g)} = ${num(bead + g)}, and that's just what the outer face shows.`,
          proof: () => settle(bead, g)[inner ? 0 : 1],
        };
      }
      if (level === 2) {
        const R = r.pick([10, 15, 20, 25]), d = r.pick([50, 60, 100, 150, 200]), all = give + bead, E = (9 * all) / (d / 100) ** 2;
        if (all === 0) return null;
        const f = (n: number) => (9 * n) / (d / 100) ** 2, text = (n: number) => `${num(f(n))} V/m`;
        return {
          question: `A hollow metal ball with a radius of ${cm(R)} has been given ${pl(give)}. A bead with ${pl(bead)} hangs inside, off center and close to the wall, without touching anything. What is the field ${cm(d)} from the center of the ball? Plus means outward. Use k = 9 × 10⁹.`,
          right: { text: text(all), value: E, why: `The outer face has ${num(give)} ${bead < 0 ? "−" : "+"} ${Math.abs(bead)} = ${amount(all, "billionth")}, evenly spread, so it acts like a point at the center: 9 × ${all < 0 ? `(${num(all)})` : num(all)} / ${num(d / 100)}² = ${num(E)} V/m.` },
          wrong: [
            { text: text(give), value: f(give), why: "You left out the bead, as if the metal blocked its field. But the bead pulled charge to the inner wall, and that changed what's on the outer face.", mistake: "metal-blocks-all", work: [`9 × ${give < 0 ? `(${num(give)})` : num(give)} / ${num(d / 100)}² = ${num(f(give))}`] },
            { text: text(give - bead), value: f(give - bead), why: `You gave the outer face the charge of the inner wall. The inner wall takes ${signed(-bead)}, so the outer face changes by the opposite amount.`, mistake: "sign-dropped", work: [`${num(give)} ${-bead < 0 ? "−" : "+"} ${Math.abs(bead)} = ${num(give - bead)}`, `9 × ${give - bead < 0 ? `(${num(give - bead)})` : num(give - bead)} / ${num(d / 100)}² = ${num(f(give - bead))}`] },
            { text: text(bead), value: f(bead), why: "That's the bead alone. The charge the ball was given is on the outer face too.", mistake: "part-left-out", work: [`9 × ${bead < 0 ? `(${num(bead)})` : num(bead)} / ${num(d / 100)}² = ${num(f(bead))}`] },
          ],
          solution: [
            `The inner wall takes ${signed(-bead)}, so there's no field left in the metal.`,
            `The metal has ${signed(give)} in all, so its outer face has ${num(give)} ${bead < 0 ? "−" : "+"} ${Math.abs(bead)} = ${amount(all, "billionth")} of a coulomb.`,
            "There's no field in the metal that could tell the outer face where the bead hangs, so this charge spreads out evenly.",
            `From outside, the ball acts like a point at its center: E = 9 × ${all < 0 ? `(${num(all)})` : num(all)} / ${num(d / 100)}² = ${num(E)} V/m.`,
          ],
          sense: "You could move the bead anywhere else in the hole, and nothing would change out here.",
          proof: () => ballPush(settle(bead, give)[1] * 1e-9, R / 100, d / 100),
        };
      }
      const outer = r.not(-9, 9, [0]), places = ["inner wall of the small box", "outer face of the small box", "inner wall of the large box", "outer face of the large box"] as const, i = r.int(1, 3), truth = [-bead, give + bead, -(give + bead), give + bead + outer], value = truth[i];
      if (value === 0) return null;
      return {
        question: `A bead with ${pl(bead)} hangs in a small closed metal box. The small box has been given ${signed(give)} and hangs in a large closed metal box, which has been given ${signed(outer)}. Nothing touches anything else. How many billionths of a coulomb are on the ${places[i]}?`,
        right: { value, why: `From the inside out the walls have ${truth.slice(0, i + 1).map(signed).join(", then ")}. Each box keeps what it was given.` },
        wrong: [
          { value: -value, why: "The size is right, but the sign is turned around. Each inner wall is opposite to what hangs in its hole, and the outer face has whatever is left.", mistake: "sign-dropped", work: [`Turned around: ${num(-value)}`] },
          i === 2 ? { value: outer, why: "That's what the large box was given. But its inner wall depends only on what hangs in its hole.", mistake: "charge-stays-put", work: [`Given to the large box: ${num(outer)}`] } : { value: i === 3 ? outer : give, why: "That's what this box was given. But its inner wall has taken charge from the rest of the metal, because of what hangs inside.", mistake: "part-left-out", work: [`Given: ${num(i === 3 ? outer : give)}`] },
          { value: i === 3 ? bead + outer : i === 2 ? -bead : bead, why: "You left out what the small box was given. It counts for everything farther out than that box's own inner wall.", mistake: "part-left-out", work: [i === 3 ? `${num(bead)} ${outer < 0 ? "−" : "+"} ${Math.abs(outer)} = ${num(bead + outer)}` : `Only the bead: ${num(i === 2 ? -bead : bead)}`] },
        ],
        typed: { unit: "nC", hint: "Work from the inside out. There's no field in the metal of each wall, so everything inside it adds up to zero. And each box keeps what it was given." },
        solution: [
          `The inner wall of the small box is opposite to the bead, ${signed(-bead)}. So its outer face has ${num(give)} − ${-bead < 0 ? `(${num(-bead)})` : num(-bead)} = ${num(give + bead)}.`,
          ...(i > 1 ? [`Seen from the large box, a charge of ${signed(give + bead)} hangs in its hole, so its inner wall has ${signed(-(give + bead))}.`] : ["That's all you need. The large box farther out changes nothing here."]),
          i === 3 ? `The large box has ${signed(outer)} in all, so its outer face has ${num(outer)} − ${-(give + bead) < 0 ? `(${num(-(give + bead))})` : num(-(give + bead))} = ${num(value)}.` : `So the ${places[i]} has ${amount(value, "billionth")} of a coulomb.`,
        ],
        sense: `A surface around everything contains ${sum([bead, give, outer])} = ${num(bead + give + outer)}. The outermost face always has exactly the total.`,
        proof: () => { const [a, b] = settle(bead, give), [c, d] = settle(bead + give, outer); return [a, b, c, d][i]; },
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "gauss-law", mistakes, ideas,
  questions: {
    // A point charge makes a field of 90 units at 1 m. How strong is it at 3 m?
    "1ssezak": {
      idea: "thinning-out", level: 1,
      typed: [
        { value: 30, why: "You let it fall in step with the distance. But from a point the flux spreads over a ball, and at 3 times the distance that ball has 9 times the area.", mistake: "grows-evenly", work: ["90 / 3 = 30"] },
        { value: 270, why: "It went the wrong way. Farther out the same flux has more room, so the field gets weaker.", mistake: "upside-down", work: ["90 × 3 = 270"] },
        { value: 90, why: "It's the total flux that stays the same, not the field. Farther out the flux is spread over more area.", mistake: "flow-is-field", work: ["The same flux, so the same 90"] },
        { value: 3.33, why: "You used the third power. But the flux crosses an area, not a volume, so it's the square.", mistake: "grows-evenly", work: ["90 / 27 = 3.33"] },
      ],
      solution: ["All the flux from the charge has to cross every ball around it.", "A ball with 3 times the radius has 3 × 3 = 9 times the area.", "So each square meter gets a ninth of the flux, and the field is 90 / 9 = 10 units."],
      sense: "At 2 m it would be 22.5 units. The field falls quickly at first and then more and more slowly.",
    },
    // A plus bead sits exactly halfway between two fixed plus charges. What happens if you nudge it?
    kj8hke: {
      idea: "no-trap", level: 2, options: [{ mistake: "one-direction" }, null, { mistake: "balanced-is-steady" }],
      solution: ["Exactly in the middle the two pushes are equally strong and opposite, so they cancel.", "If you nudge it toward one of the charges, that one pushes harder, so the bead gets pushed back.", "If you nudge it to the side, both charges push it a little outward and nothing pushes it back. So it flies off.", "It has to be like that, because the spot is empty. The field that comes in along the line has to go out to the sides."],
      sense: "If you thread it on a rod through both charges it does stay, because the rod takes care of the sides.",
    },
    // In Rutherford's laboratory a few heavy particles bounced back from thin gold leaf.
    "1iaxr24": {
      idea: "why-atoms-stand", level: 2, options: [{ mistake: "atoms-are-solid" }, { mistake: "part-left-out", work: ["The particles are plus and the electrons are minus.", "So an electron can pull on a particle and stop it."] }, null],
      solution: ["Nearly all of the particles went straight through, so most of the atom doesn't get in their way at all.", "It takes a very strong push to throw a fast, heavy particle back. A charge spread through the whole atom pushes far too weakly.", "The same charge in a tiny space pushes enormously hard when you get close to it. And it must be heavy, or it would get knocked away itself.", "So the plus charge sits in a tiny, heavy center, the nucleus."],
      sense: "Only one in many thousands came back, because the center is such a small target.",
    },
    // A long wire carries 1 billionth of a coulomb on each meter. How strong is the field 2 cm from it?
    "104p2t": {
      idea: "surface-that-fits", level: 1,
      typed: [
        { value: 45000, why: "You divided by the distance twice, which is the rule for a point. Around a long wire the flux spreads only sideways, so you divide once.", mistake: "square-for-all", work: ["18 / 0.02² = 45,000"] },
        { value: 9, why: "You divided by 2, the distance in centimeters. The constant is made for meters.", mistake: "powers-of-ten", work: ["18 / 2 = 9"] },
        { value: 18, why: "The distance is still missing. The field would be 18 V/m at one meter.", mistake: "stopped-early", work: ["1.8 × 10¹⁰ × 10⁻⁹ = 18"] },
        { value: 0.36, why: "You multiplied by the distance. But closer to the wire the field has to be stronger.", mistake: "upside-down", work: ["18 × 0.02 = 0.36"] },
      ],
      solution: ["Draw a can around the wire with a radius of 2 cm. The field is equally strong all over its curved side.", "That gives E = λ / (2π ε₀ r), so 1.8 × 10¹⁰ × λ / r.", "1.8 × 10¹⁰ × 10⁻⁹ = 18, and 18 / 0.02 = 900 V/m."],
      sense: "You can check it with one meter of the can. Its side has 2π × 0.02 × 1 = 0.126 m², and 900 × 0.126 = 113 V·m. That's 10⁻⁹ / ε₀, just as it has to be.",
    },
    // Now a short charged rod, 10 cm long, with a closed can around it.
    "95t9iy": {
      idea: "total-or-each-place", level: 2, options: [{ mistake: "flow-is-field" }, null, { mistake: "flow-is-field" }],
      solution: ["The can is closed, so the law works: the total flux is the charge of the rod over ε₀.", "To get the field from that, you'd have to divide the flux evenly over the can.", "But the places on the can aren't alike. Near the ends of the rod the field is weaker than in the middle, and it leans outward.", "So the law gives you the total but doesn't say how it's divided up."],
      sense: "If you make the rod longer and longer, the ends move away. Near the middle the field evens out, and then the rule for a long wire works.",
    },
    // Why doesn't the field of a very large charged sheet get weaker as you step back?
    "128mmqn": {
      idea: "thinning-out", level: 2, options: [{ mistake: "part-left-out" }, { mistake: "square-for-all" }, null],
      solution: ["A field gets weaker when the same flux has to cross a larger area.", "From a point it spreads in every direction, and from a wire only sideways. From a wide sheet it goes straight out, because no direction along the sheet is different from any other.", "So the same flux goes through each square meter, near and far, and the field stays the same.", "You can also think in pushes. From farther back each bit pushes more weakly, but more bits push nearly straight at you."],
      sense: "This stops being true when you're about as far away as the sheet is wide. From very far away the sheet is a dot, and then the inverse square works.",
    },
    // A ball of radius 8 cm is filled evenly with charge. The field at its surface is 600 V/m. How strong is it 2 cm from the center?
    unknm0: {
      idea: "inside-a-ball", level: 1,
      typed: [
        { value: 9600, why: "You used the rule for the outside: 4 times closer, so 16 times stronger. But most of the charge is now farther out than you, and it doesn't count.", mistake: "outer-layers", work: ["600 × 4² = 9,600"] },
        { value: 37.5, why: "You divided by the square. But inside, only one power of the distance is left.", mistake: "square-for-all", work: ["600 / 4² = 37.5"] },
        { value: 600, why: "The field isn't the same all through the ball. At the center it has to be zero, because all sides push equally there.", mistake: "part-left-out", work: ["Still 600"] },
        { value: 9.375, why: "1/64 is the fraction of the charge that's closer in. But you're also 4 times closer to it, and that makes the field 16 times stronger again.", mistake: "stopped-early", work: ["600 / 4³ = 9.375"] },
      ],
      solution: ["Draw a small ball with a radius of 2 cm. Only the charge in it counts, because the pushes of the outer layers cancel.", "Its radius is 1/4 of the big ball's, so it holds (1/4)³ = 1/64 of the charge.", "You're 4 times closer to the center, which makes the field 4² = 16 times stronger.", "16 / 64 = 1/4, so the field is 600 / 4 = 150 V/m. Inside, the field grows in step with the distance."],
      sense: "It has to be between zero at the center and 600 at the surface.",
    },
    // Dry air breaks down at about 3 million volts per meter. How much charge can sit on each square meter of metal?
    lnag43: {
      idea: "metal-skin", level: 1,
      typed: [
        { value: 53.1, why: "You used the 2 for a lone sheet. The surface of a metal sends all of its field outward, so σ = ε₀ E without a 2.", mistake: "one-sheet-or-metal", work: ["2 × 8.85 × 10⁻¹² × 3 × 10⁶ = 53.1 × 10⁻⁶"] },
        { value: 0.00002655, why: "That's in coulombs. The question wants millionths of a coulomb.", mistake: "powers-of-ten", work: ["8.85 × 10⁻¹² × 3 × 10⁶ = 2.655 × 10⁻⁵ C"] },
        { value: 0.339, why: "You divided by the 8.85 of ε₀. But a stronger field means more charge, so you multiply: σ = ε₀ × E.", mistake: "upside-down", work: ["3 / 8.85 = 0.339"] },
        { value: 13.275, why: "You divided by 2, but there's no 2 for a metal. Just outside it, E = σ / ε₀.", mistake: "one-sheet-or-metal", work: ["26.55 / 2 = 13.275"] },
      ],
      solution: ["Just outside a metal E = σ / ε₀, because there's no field inside and all the flux goes outward.", "So σ = ε₀ E = 8.85 × 10⁻¹² × 3 × 10⁶ = 26.55 × 10⁻⁶ C on each square meter.", "That's 26.55 millionths of a coulomb."],
      sense: "That's tiny compared with the charges the metal is made of. A single gram of copper contains over 40,000 coulombs of each sign.",
    },
    // Lightning strikes a car. Why are the people inside usually safe?
    "4m9pn6": {
      idea: "metal-box", level: 1, options: [{ mistake: "thickness-protects" }, null, { mistake: "thickness-protects" }],
      solution: ["The body of the car is a closed metal box, or nearly so.", "Charges on a metal push each other apart and stay on the outside, so there's practically no field in the space inside.", "The current runs over the outside and jumps from the car to the ground, and nothing drives it through the people."],
      sense: "A convertible with its top down doesn't protect you like this, though it has the same tires.",
    },
    // A metal box has been given +2 billionths of a coulomb. Then a bead with +5 billionths is hung inside.
    wbiop2: {
      idea: "metal-box", level: 2,
      typed: [
        { value: 2, why: "That's what the box was given. But the inner wall has taken −5 from the rest of the metal, so the outer face has 5 more.", mistake: "part-left-out", work: ["Given to the metal: +2"] },
        { value: -3, why: "You added the −5 to the outer face, but it's on the inner wall. The outer face has 5 more instead.", mistake: "sign-dropped", work: ["2 − 5 = −3"] },
        { value: -5, why: "That's on the inner wall. The question asks for the outer face.", mistake: "stopped-early", work: ["Opposite to the bead: −5"] },
        { value: 5, why: "That would be right for a neutral box. This one already had +2, and that sits on the outer face too.", mistake: "part-left-out", work: ["As much as the bead: +5"] },
      ],
      solution: ["There's no field in the metal. So a surface drawn in it, around the hole, contains no charge in total.", "The bead has +5, so the inner wall has −5.", "The metal as a whole still has the +2 it was given. So the outer face has 2 − (−5) = +7.", "You can check it with a surface around everything. It contains 5 + 2 = 7, and that's what you see from outside."],
      sense: "No charge was created. The −5 on the inner wall and 5 of the 7 outside are just the metal's own charges, pulled apart.",
    },
    // A charge of +q hangs by a silk thread inside a closed, neutral metal box that is not connected to anything.
    sb7wzk: {
      idea: "metal-box", level: 2, options: [null, { mistake: "metal-blocks-all" }, { mistake: "part-left-out" }],
      solution: ["There's no field in the metal, so the inner wall must have −q, where all the flux from the charge ends.", "The box is neutral, so +q is left on its outer face.", "There's no field in the metal to tell the outer face where the charge hangs. So the +q spreads out as if there were no hole.", "So there's a field outside, just as if you had given +q to the box itself."],
      sense: "Gauss's law agrees. A surface around the whole box contains +q, so there has to be flux out of it.",
    },
  },
};
