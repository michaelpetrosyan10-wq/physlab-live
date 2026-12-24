/** The coach for "Gauss's law". See README.md in the folder above. */
import { area, fromCases, moving, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "square-for-all", habit: "limits", name: "Used the inverse square for every shape",
    thinking: "The inverse square is the famous law, and it is true for every single bit of charge. So the square is the first thing at hand, as if every field, and every voltage and energy too, had to go with it.",
    why: [
      "Each bit does follow it. But when you step back from a long wire, more and more bits of it come into play, and they push nearly straight at you. That makes up for a part of the loss. With a wide sheet it makes up for all of it.",
      "You know it from light. One lamp looks four times dimmer from twice as far. A long row of street lamps lights the road beside it much more evenly. And under a sky that is all white it is equally bright on the ground and on a tower.",
    ],
    fix: "Ask how the area grows that the flow has to cross. For a ball it grows as r², for a can around a wire as r, for a sheet not at all.",
    always: "First the shape, then the power of the distance.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it change evenly",
    thinking: "Three times as far, a third as strong. Half the radius, half the charge. Such even steps are right so often that they feel like the natural way.",
    why: [
      "A ball of dough twice as wide needs eight times the flour, not twice. For what fills a volume the radius counts three times, 2 × 2 × 2 = 8. For what covers an area it counts twice, 2 × 2 = 4.",
      "So the power depends on the thing. The same distance can count once, twice or three times, and only the shape tells you which.",
    ],
    fix: "Say aloud what fills what: a length, an area or a volume. That gives the power 1, 2 or 3.",
    always: "Length once, area twice, volume three times.",
  },
  {
    id: "part-left-out", habit: "part", name: "Counted only a part",
    thinking: "One thing stands out, and you worked with that. Something else that counts was easy to pass over: the second sheet, the other face of a plate, the energy of motion, one of several charges, a number in a formula, a second rule, or a condition under which a rule holds.",
    why: [
      "Fields add. If two sheets stand side by side, you are never in the field of only one of them, however clearly the question describes it.",
      "It is the same with energies and with charges on a metal. A total is right only when every item is on the list, also the quiet ones.",
    ],
    fix: "Before you calculate, list everything that makes a field or carries charge here. Tick each one off as you use it.",
    always: "Make the list first, then tick off every item.",
  },
  {
    id: "outer-layers", habit: "names", name: "Counted charge that lies farther out",
    thinking: "All the charge of the thing pushes, so all of it seems to belong in the formula. From outside that is exactly right, and nothing in the formula tells you that you have gone inside.",
    why: [
      "Stand inside a hollow ball that is charged all around. The wall in front of you is near but small, the one behind you is far but large, and their pushes cancel. The outer layers do push, but against each other.",
      "Think of the middle of a filled ball. There the charge pulls you equally to all sides. If all of it counted at a tiny distance, the field there would be without limit. It is zero.",
    ],
    fix: "Draw the surface through the place you are asked about. Everything outside it is crossed out, for a round ball or a long pipe.",
    always: "Only the charge closer in than you are counts.",
  },
  {
    id: "flow-is-field", habit: "names", name: "Took the total flow for the field",
    thinking: "In the cases that one sees worked out, a ball, a long wire, a wide sheet, the law gives the field at once. So the law itself and the even sharing out of the flow seem to be one and the same thing.",
    why: [
      "A tap at the edge of a round pond gives 10 liters a minute. So 10 liters leave over the rim each minute. But near the tap much more runs over than on the far side. The total does not say how it is shared out.",
      "It can even be zero while the field is strong. A plus and a minus inside a bag give no flow in total, and yet a bead anywhere on that bag is pushed.",
    ],
    fix: "Ask by symmetry whether any place on the surface differs from another. Only if none does may you divide the flow by the area.",
    always: "The law gives the total. Symmetry has to share it out.",
  },
  {
    id: "one-sheet-or-metal", habit: "limits", name: "Mixed up a lone sheet and a metal skin",
    thinking: "Both are flat layers with σ on each square meter, and both formulas have σ and ε₀ in them. That one of them has a 2 looks like a small matter that one might easily forget.",
    why: [
      "A lone charged sheet sends its field out to both sides, half to each. The skin of a metal can send it to one side only, for inside the metal the field is zero. So all of it goes out on one side, and it is twice as strong.",
      "The pillbox shows it. Around a lone sheet flow leaves through two lids, at the metal through one.",
    ],
    fix: "Count the lids through which flow really leaves. Two lids give σ / (2 ε₀), one lid gives σ / ε₀.",
    always: "Count the lids: two for a lone sheet, one for metal.",
  },
  {
    id: "balanced-is-steady", habit: "change", name: "Balanced means it stays",
    thinking: "Two things cancel exactly there, so nothing seems to be left that could change anything. Then it seems clear that it stays, as a book does on a table.",
    why: [
      "Stand a pencil on its point. For one exact position all forces cancel. Yet nobody can make it stand, because the least tilt makes it tilt more. The book on the table is different: push it a little, and nothing pushes it on.",
      "So there are two questions. Do the forces cancel here? And what happens right next to it? The second one decides whether something can rest.",
    ],
    fix: "After you have found the balance, nudge the thing in your mind and see which way the total push points then.",
    always: "Find the balance, then nudge it in every direction.",
  },
  {
    id: "one-direction", habit: "part", name: "Tried only one direction",
    thinking: "In the direction you looked at, the thing really is pushed back. A drawing on paper has only two directions, and there it can look like a perfect trap.",
    why: [
      "A saddle on a horse is a valley from front to back. A marble stays put along that line. But to the left and right it is a hill, and there the marble rolls off.",
      "Space has three directions. For charges in empty space the three always share the bill: what is held in along some directions has to let go along another, because as much field must leave the little ball as enters it.",
    ],
    fix: "Test all three directions, one after the other: left and right, forward and back, up and down.",
    always: "Three directions, three tests.",
  },
  {
    id: "atoms-are-solid", habit: "picture", name: "Atoms are solid little balls",
    thinking: "In drawings atoms are balls that touch each other, and a piece of gold feels as solid as anything can be. So it seems that the stuff of an atom fills all of its space.",
    why: [
      "The gold leaf was more than a thousand atoms thick, and nearly all of the particles went through as if nothing were there. Through solid balls without gaps not one could have passed.",
      "If an atom were as large as a football stadium, its nucleus would be about the size of a pea in the middle. And that pea has nearly all of the mass and all of the plus charge.",
    ],
    fix: "Think of an atom as a tiny heavy point with a lot of plus charge, and a thin cloud of light electrons far around it.",
    always: "An atom is nearly empty, with a pea in the stadium.",
  },
  {
    id: "metal-blocks-all", habit: "everyday", name: "Metal blocks fields like a wall",
    thinking: "A wall keeps out light and noise in both directions, and metal is the best wall there is. So a metal box should stop every field, from inside or outside.",
    why: [
      "The metal stops nothing. Its charges move, until their own field cancels the other one inside the metal. This leaves charges on its faces, and these make fields of their own.",
      "Hang a charge inside a closed box. As much charge gathers on the inner wall as is needed, and it has to come from somewhere. So the outer face is left with the same charge as the one inside, and people outside notice it.",
    ],
    fix: "Do not ask what the metal blocks. Ask where charge gathers on it, and then draw a surface and count.",
    always: "Metal does not block. It moves its charges and cancels.",
  },
  {
    id: "thickness-protects", habit: "cause", name: "Trusted thickness or rubber",
    thinking: "Rubber gloves protect an electrician, a thick coat keeps out the cold, and a thick wall holds back almost anything. So it seems that something thick or something made of rubber must be what saves you.",
    why: [
      "Lightning has just crossed a kilometer of air, one of the best insulators. Two centimeters of rubber under a car do not stop it. And a cage of thin wire protects nearly as well as a box of plates.",
      "What counts is that there is metal all around. Charge can move in it, and it goes where it gets away from itself: to the outside.",
    ],
    fix: "Ask whether there is a closed skin of metal around the place, not how thick it is.",
    always: "It is the closed metal skin that protects, not its thickness.",
  },
  {
    id: "charge-stays-put", habit: "everyday", name: "Let charge sit inside the metal",
    thinking: "If you give something to a thing, it goes into the thing: water into a sponge, heat into a stone. So extra charge should spread all through the metal, or stay where it was put.",
    why: [
      "The extra charges push each other away, and in a metal nothing holds them back. They run apart until they can go no farther, and that is the surface.",
      "Draw a closed surface just under the skin. In a metal at rest there is no field on it, so no flow, so no extra charge inside. This is true for a solid lump as well as for a hollow one.",
    ],
    fix: "Put all extra charge of a metal on its faces. Then find out how much is on which face, with a surface drawn inside the metal.",
    always: "Extra charge on metal sits on its faces, never within.",
  },
  {
    id: "sign-dropped", habit: "direction", name: "Lost a sign or a direction",
    thinking: "You had the right sizes, and a sign got lost or was turned around. With sheets and boxes that happens quickly, because each side has its own direction and each wall its own sign.",
    why: [
      "Between a plus sheet and a minus sheet the two fields help each other. Outside they work against each other. If you do not draw the arrows, the two cases look the same on paper.",
      "On a metal box the signs are held together by one rule: the metal as a whole has only the charge that it was given. If one wall takes −5, the other must have 5 more.",
    ],
    fix: "Draw one arrow for each charge at the place you look at, and write a sign in front of every number.",
    always: "Arrows for fields, signs for charges, on every line.",
  },
  {
    id: "powers-of-ten", habit: "units", name: "Lost a power of ten",
    thinking: "The way was right, and somewhere a unit slipped. Centimeters or millionths went into the formula as they stood there, or the result stayed in another unit than the one asked for. The number looks fine on paper, and nothing about it says that it is a hundred or a thousand times off.",
    why: [
      "The constants of this lesson are made for meters and coulombs. Give them 2 cm as 2, and they take it for 2 meters. A wire two meters away does make a field a hundred times weaker.",
      "A look at known sizes helps. In a room full of rubbed plastic there are thousands of volts per meter. Dry air sparks at 3 million. If you get 10⁻⁵ or 10¹², something slipped.",
    ],
    fix: "Turn everything into meters and coulombs in the first line. Turn the result back at the very end.",
    always: "First line: meters and coulombs. Formula after that.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it. But it is a number from the middle of the way, and it feels like the answer because it took some work to get there.",
    why: [
      "In this lesson the way has several stations: the charge inside, the flow, the field, sometimes a force. Each one has its own unit, C, V·m, V/m, N. If your unit is not the one that is asked for, you are at an earlier station.",
      "Read the last sentence of the question again. Often you can hear that your number is the answer to another question.",
    ],
    fix: "Say your number with its unit. Then compare with what the question wants.",
    always: "Name the number and its unit, then read the question once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers in the wrong places",
    thinking: "You had the right numbers and a good idea of what to do. Then something went in the wrong way around: above the line instead of below, the whole in place of the half, the rule for inside in place of the one for outside, or more in place of less.",
    why: [
      "An extreme case shows it at once. Spread the same charge over a huge plate, and the field must become tiny. If your formula makes it larger, something is upside down.",
      "The same works for distances. Far from a wire the field must fade. If yours grows, look at where the distance stands.",
    ],
    fix: "Make one number huge in your mind, ask what must happen, and see whether your formula does that.",
    always: "Make one number huge and see whether the answer moves the right way.",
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
        right: [back ? "It is pushed back to the middle" : aside ? "It flies off to the side" : "It runs on to that charge", alike ? (aside ? "Off the line both charges push it outward, and nothing pushes it back." : "The charge that is now nearer pushes harder, back to the middle.") : aside ? "Off the line both charges pull it back toward the line." : "The charge that is now nearer pulls harder, so it goes on that way."],
        wrong: [["It stays where you put it", "The forces cancel only at the exact middle. As soon as it is off, one side is stronger or both point the same way.", "balanced-is-steady"], back ? ["It moves on in the same direction", `Draw the arrows at the new place. ${alike ? "The nearer charge pushes harder, and it pushes back." : "Both charges pull it toward themselves, so back to the line."}`, "sign-dropped"] : ["It is pushed back to the middle", `Draw the arrows at the new place. ${aside ? "Both now have a part that points outward, away from the line." : "The nearer charge pulls harder, and it pulls away from the middle."}`, "one-direction"]],
        solution: [`${alike ? "Equal signs push each other apart" : "Opposite signs pull each other"}. In the exact middle the two are equally strong and cancel.`, aside ? `A little to the side, both arrows are tilted ${alike ? "outward" : "inward"}. Their parts along the line cancel, the parts to the side add up.` : "A little along the line, one charge is nearer and so stronger.", `So the total points ${back ? "back to the middle" : "away from the middle"}.`],
        sense: `In the other direction, ${aside ? "along the line" : "to the side"}, it is the other way around: there it ${back ? "escapes" : "is held"}.`,
        because: `The energy tells the same. In this direction the bead sits ${back ? "at the bottom of a valley" : "on the top of a hill"}, and things let go move downhill.`,
      };
    },
    (r) => {
      const [figure, n] = r.pick([["at the corners of a square", "four"], ["in a ring, like the hours of a clock", "twelve"], ["at the corners of a six-sided figure", "six"], ["at the corners of a triangle with equal sides", "three"]] as const), s = r.pick(["plus", "minus"]);
      return {
        question: `On a sheet of paper you draw ${n} equal ${s} charges ${figure}, and a small ${s} bead in the center. Every arrow in your drawing pushes the bead back to the center. Is it trapped?`,
        right: ["No, it escapes up or down, out of the paper", "What comes in from all sides in the plane has to go out somewhere. The drawing does not show the third direction."],
        wrong: [["Yes, it is pushed back in every direction", "In every direction on the paper. But space has one more, and there nothing holds it.", "one-direction"], ["Yes, because all forces cancel in the center", "They cancel there, that is true. But that alone does not hold it. A pencil on its point is balanced as well.", "balanced-is-steady"]],
        solution: ["Draw a tiny ball around the center. It holds no other charge, so as much field goes out of it as comes in.", "In the plane of the paper the field comes in from all sides.", "So it must go out above and below, and there the bead is pushed away."],
        sense: "If you lay a glass plate on each side of it, it does stay. But then the glass holds it, not the charges.",
        because: `Lift the bead a little above the paper. Now all ${n} charges are below it, a bit to the side, and each pushes it a bit upward. Nothing pushes down.`,
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), thing = r.pick(["a map of the voltage", "a landscape of the voltage", "a graph of the voltage"]);
      return {
        question: `${who} works out ${thing} in the empty space between some fixed charges and claims: "Here is a small valley, lower than everything around it. A plus bead will rest in it." What do you say?`,
        right: ["It is not possible, however the charges are placed", "At the bottom of a valley the field would come in from all sides, so there would have to be a minus charge."],
        wrong: [["It is possible, if there are enough charges around", "The number does not matter. Around every empty spot as much field goes out as comes in.", "one-direction"], ["It is possible, for plus and minus can cancel at a spot", "Canceling gives level ground at one point. A valley also needs the ground to rise in every direction.", "balanced-is-steady"]],
        solution: ["In a valley the ground rises in every direction. So on all sides a plus bead would be pushed back to the bottom.", "Then the field comes in through every part of a small ball around that spot, and the flow is below zero.", "By Gauss's law there would be minus charge at the spot. But it was said to be empty."],
        sense: "What does exist are passes: valleys in one direction and hills in another.",
        because: "The voltage at an empty point is the average of the voltages on a small ball around it. It cannot be lower than all of them.",
      };
    },
  ],
  2: [
    (r) => {
      const [set, n, way] = r.pick([["the eight corners of a cube", "eight", "through the middle of a side"], ["the middles of the six sides of a cube", "six", "through a corner of the cube"], ["the twelve middles of the edges of a cube", "twelve", "through a gap between them"]] as const), s = r.pick(["plus", "minus"]);
      return {
        question: `${capital(n)} equal ${s} charges are fixed at ${set}. A small ${s} bead is put in the center. All of the charges push it, from all sides. Is this the trap at last?`,
        right: [`No, it escapes ${way}`, "Toward a charge it is pushed back. But the ball around the center is empty, so in the gaps the field must go out again."],
        wrong: [["Yes, for whichever way it goes, a charge pushes it back", "There are gaps between the charges. Field that comes in elsewhere leaves through them.", "one-direction"], ["Yes, for the pushes cancel by symmetry", "They cancel in the exact center. The question is what happens one step away from it.", "balanced-is-steady"]],
        solution: ["In the exact center everything cancels by symmetry.", "Draw a small ball around it. It holds no other charge, so the total flow through it is zero.", "Toward the charges the field comes in. So between them it goes out, and there the bead slips away."],
        sense: "More charges make the leaks smaller and gentler. They never close.",
        because: "Take it to the end: charge spread evenly over a whole ball. Then the field inside is zero, so nothing holds the bead at all, in no direction.",
      };
    },
    (r) => {
      const grams = r.pick([0.3, 0.5, 1, 2]), thing = r.pick(["hollow ball", "foam ball", "paper ball"]);
      return {
        question: `A plus ball is fixed on a table. Straight above it a light plus ${thing} of ${num(grams)} g is let go, just where the push upward equals its weight. No rod guides it. Will it stay there?`,
        right: ["No, for it will slide off to the side", "Up and down it is held: lower down the push is stronger, higher up weaker. But a little to the side the push points outward."],
        wrong: [["Yes, for weight and push are in balance", "At this one point they are. A little to the side nothing brings it back.", "balanced-is-steady"], ["Yes, for gravity helps to hold it", "Gravity is the same everywhere there. It sets the height, but it does not push anything back from the side.", "one-direction"]],
        solution: ["Up and down: pushed lower, it feels a stronger push up. Lifted, it feels a weaker one and sinks. So there it is steady.", "To the side: the push points away from the lower ball, so it now has a part outward.", "Nothing works against that part, and the ball slides off."],
        sense: "Put it on an upright rod, and it does float at that height. Then the rod takes care of the sides.",
        because: "The field of gravity near the ground is the same everywhere, so as much goes in at the top of a small box as comes out below. It adds nothing that could close the leak.",
      };
    },
    (r) => {
      const [plan, thing] = r.pick([["glue many charges, plus and minus, to a stiff plastic star", "star"], ["use a stiff rod with a charge at each end", "rod"], ["use a stiff hollow ball with charges all over it", "ball"]] as const), who = r.pick(PEOPLE);
      return {
        question: `One charge cannot float between fixed charges. So ${who} wants to ${plan}, and let that float in the field of the fixed charges, not turning. Does it help?`,
        right: [`No, the whole ${thing} finds a way out as well`, "Each of its charges sits at an empty spot of the outer field, with no outflow in total. So the sum of the pushes cannot point inward from all sides either."],
        wrong: [["Yes, for the many charges can hold each other", "They hold each other through the plastic. But that does not say anything about the whole thing in the outer field.", "part-left-out"], ["Yes, because pushes and pulls balance", "They can balance at one place. But shift it a little, and in some direction it is driven farther away.", "balanced-is-steady"]],
        solution: [`Shift the whole ${thing} a little. Every one of its charges moves by the same small way.`, "For each charge the three answers, right, forward and up, add up to zero.", "So they add up to zero for all of them together. If two directions hold, the third lets go."],
        sense: "The rule carries over from one charge to any number of them, because the pushes just add.",
        because: "If it were held from all sides, its three answers would add up to a push back. Then at least one of its charges would have such a sum too, and for a single charge we know that the sum is zero.",
      };
    },
  ],
  3: [
    (r) => {
      const good = r.pick([["A sensor that watches it keeps changing the charges", "The law speaks of charges that stay as they are. Here they are changed whenever it strays, a thousand times a second.", "a machine that steers"], ["The outer charges flip their sign quickly, at the right rate", "The way out turns into a way in before it has gone far. The law speaks only of fields that stand still.", "a field that flips"], ["It is minus, and it is put inside a soft cloud of plus charge", "Then the spot is not empty. The charge of the cloud lets the field come in from all sides.", "a cloud of the opposite charge"], ["It slides on an upright rod above a charge of the same sign", "The charges hold it up and down, and the rod does the rest.", "a rod"]] as const);
      const bad = r.some([["A computer finds the best places for a thousand fixed charges", "However many there are, the spot is empty, and as much field goes out as comes in.", "one-direction"], ["Metal plates are put around it, whose charges can shift", "They shift toward it when it comes near and pull it even more. That makes the slide steeper.", "part-left-out"], ["It is placed so exactly that all forces cancel to the last digit", "Even then the smallest breath of air moves it off, and then it goes on.", "balanced-is-steady"], ["The charges are made a million times stronger", "Then everything is a million times stronger, also the push out of the trap.", "one-direction"]] as const, 2);
      return {
        question: `Somebody wants to hold a charged ${good[2] === "a rod" ? "bead" : r.pick(["bead", "drop of oil", "grain of dust", "atom"])} in place${r.pick(["", ", away from all walls", ", inside an empty glass vessel"])}. Which of these plans can work?`,
        right: [good[0], good[1]],
        wrong: bad.map((b) => [b[0], b[1], b[2]] as [string, string, string]),
        solution: ["The law forbids rest at an empty spot in the field of charges that stand still. It holds just as well if they only give way to the pull, as in a piece of metal.", "Test each plan: is the spot empty, do the outer charges stand still or only give way, and does nothing else help?", `${capital(good[2])} breaks out of these conditions, so it can work. The other two plans stay inside them.`],
        sense: "Floating trains and traps for single atoms really use such ways around the law.",
        because: "Look at the proof. It needs an empty small ball and a field that does not change while the thing moves. Whoever takes away one of these is free of it.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["the Moon", "the Earth"], ["Mars", "the Sun"], ["a satellite", "the Earth"], ["Jupiter", "the Sun"]] as const);
      return {
        question: `Gravity follows the inverse square just as electricity does. So nothing should be able to rest in it. Why does ${a} not fall into ${b}?`,
        right: ["Because it moves, and the law is about rest", `It is falling toward ${b} all the time, but it also moves sideways, so it keeps missing.`],
        wrong: [["Because the law does not hold for gravity", "It holds there as well. In the field of fixed masses nothing can rest at an empty spot either.", "part-left-out"], [`Because all forces on ${a} cancel`, "They do not. If they did, it would fly off along a straight line.", "balanced-is-steady"]],
        solution: ["The law says: no steady resting place in empty space. For gravity this is true as well.", `But ${a} is not at rest. It moves sideways, and the pull bends its path around ${b}.`, "The proof asks which way something at rest is pushed after a nudge. For something that moves it says nothing."],
        sense: "For electrons in an atom this way out fails: a charge that goes around gives off light and loses its energy.",
        because: `Stop ${a} for a moment, and it would indeed fall straight into ${b}. It is the motion alone that saves it.`,
      };
    },
    (r) => {
      const who = r.pick(["In 1904 J. J. Thomson", "Before anybody knew of the nucleus, J. J. Thomson"]);
      return {
        question: `${who} let the electrons rest inside a soft ball of plus charge as large as the atom. Does the rule against resting charges forbid that?`,
        right: ["No, for the spot where it rests is not empty", "Around the electron there is charge of the opposite sign. So it can be pulled back from every side."],
        wrong: [["Yes, for no charge can ever rest in a field", "At an empty spot it cannot. Inside a cloud of the opposite charge it can, and the pull grows evenly as in a spring.", "part-left-out"], ["Yes, for the electron would fall to the center and stop there", "It would come to rest at the center, and that is just what was wanted. The rule forbids rest only where the spot is empty.", "part-left-out"]],
        solution: ["The rule says: no rest at an empty spot. It comes from Gauss's law, with no charge in the small ball.", "Inside the jelly there is plus charge in every small ball.", "So the pull on an electron may point inward from all sides, and it does, like a spring.", "The idea was fine. Experiments with thin gold leaf showed that atoms are not like that."],
        sense: "It is a good example of a clever idea that breaks no law and is still wrong. Only an experiment could tell.",
        because: "Inside an evenly filled ball the field is zero at the center and grows in step with the distance. For an electron that is a valley in all three directions.",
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
        question: `Lightning strikes ${where}. Why are ${who} usually unharmed?`,
        right: ["The current runs along the outside of the closed metal skin", "Inside a closed metal skin there is as good as no field, so nothing drives a current through the people."],
        wrong: [[rubber, "Lightning has just crossed a kilometer of air. A bit of rubber or plastic is no obstacle for it.", "thickness-protects"], ["The metal is so thick that the lightning cannot get through", "It is only a millimeter or two. A cage of wires protects nearly as well.", "thickness-protects"]],
        solution: ["Charges on a metal push each other apart, so they stay on the outer skin.", "The field in the closed space inside is nearly zero all the time.", "Without a field no current flows through anybody in there. It runs around them and on."],
        sense: "It helps to keep your hands off the metal parts while it happens.",
        because: "Experiments show it: people sit in wire cages while huge sparks strike the bars, and their instruments show nothing.",
      };
    },
    (r) => {
      const [tin, tool, near] = r.pick([["a biscuit tin with its lid on", "a tiny voltmeter", "a charged balloon"], ["a closed metal box", "a sensitive field meter", "a strongly charged ball"], ["a closed steel cabinet", "a field meter on a thread", "a charged plastic plate"]] as const);
      return {
        question: `In ${tin} there is ${tool}. Somebody brings ${near} close to it from outside. The box touches nothing. What about the field inside that comes from it?`,
        right: ["It is zero, because the charges in the metal cancel it", "The charges of the metal shift until their field cancels the outer one, in the metal and in the hollow."],
        wrong: [["It is weaker than outside, because the metal holds back a part", "Metal is no filter that lets a part through. Its charges move until exactly nothing is left.", "thickness-protects"], ["It is as strong as outside, for the box is not grounded", "Grounding matters if a charge hangs inside and you are outside. For an empty hollow the shield works without it.", "part-left-out"]],
        solution: ["The new field pulls at the free charges of the metal, and they shift.", "They stop only when no field is left in the metal.", "Then there is none in the hollow either, for a field there would need plus and minus on its walls, and a loop through the metal would give free energy."],
        sense: "That is why delicate electronics are put into metal cases.",
        because: "The inner wall has no charge at all here. A person inside could not even find out whether something stands outside.",
      };
    },
    (r) => {
      const [lump, n] = r.pick([["a solid copper ball", 5], ["a block of aluminum", 8], ["a steel cannonball", 12], ["a gold ring", 1], ["a thick brass door knob", 3]] as const);
      return {
        question: `You give ${lump} an extra charge of ${bil(n)}. Where is this charge a moment later?`,
        right: ["In a very thin layer on its surface", "The extra charges push each other away and stop only where they can go no farther."],
        wrong: [["Spread evenly through all of the metal", "Then there would be a field inside, and it would drive the charges outward until none is left there.", "charge-stays-put"], ["At the place where you touched it", "On plastic it would stay there. In metal nothing holds it, and it runs apart at once.", "charge-stays-put"]],
        solution: ["Extra charges of one kind push each other apart, and in metal they can move.", "They come to rest when there is no field left inside.", "Then a surface drawn just under the skin has no flow, so there is no extra charge within it. All of it is on the outside."],
        sense: "This takes far less than a billionth of a second.",
        because: "Cut the metal open and hollow it out: if charge had been inside, the hollow piece would act differently from a solid one of the same shape. It does not.",
      };
    },
  ],
  2: [
    (r) => {
      const q = r.int(2, 9), s = r.pick([1, -1]), box = r.pick(["metal box", "tin can", "hollow metal ball"]);
      return {
        question: `A bead with ${amount(s * q, "billionth", signed)} of a coulomb hangs inside a closed neutral ${box}. Now you join the outside of the metal to the ground with a wire for a moment. What changes?`,
        right: [`Only the ${signed(s * q)} on the outer face runs off to the ground`, "With it the field outside is gone. The inner wall holds on to its charge, because the bead pulls at it."],
        wrong: [["Nothing, because a neutral box has no field outside anyway", `It has one. The inner wall has taken ${num(-s * q)}, so ${signed(s * q)} is on the outer face and makes a field.`, "metal-blocks-all"], ["All charge in and on it runs off, also that of the bead", "The bead hangs on a thread and touches nothing. And its charge holds the opposite charge on the inner wall.", "part-left-out"]],
        solution: [`Before: ${num(-s * q)} on the inner wall and ${signed(s * q)} on the outer face, with a field outside.`, "The ground is so large that it takes up the outer charge without any change of its voltage.", `After: the metal keeps ${num(-s * q)} on its inner wall. Together with the bead that is zero, so there is no field outside.`],
        sense: "So for shielding the world from a charge inside, the box must be grounded.",
        because: "Draw a surface around the whole box after that. It holds the bead and the inner wall, which add up to zero. So no flow comes out.",
      };
    },
    (r) => {
      const q = r.int(2, 9), [can, it] = r.pick([["a deep metal can", "can"], ["a nearly closed metal bucket", "bucket"], ["a hollow metal ball with a small hole", "hollow ball"]] as const);
      return {
        question: `A metal bead with +${q} billionths of a coulomb is lowered into ${can}. The ${it} is neutral and stands on glass. The bead touches its inner wall and is pulled out again. How much charge does the bead have now?`,
        right: [`None, because the ${it} has taken all of it`, "It has gone to the outer face. While it touches the wall, the bead is a part of the inside of the metal, and there no extra charge can stay."],
        wrong: [["Half of it, because the two have shared it", "Two equal balls that touch would share. But here the bead is inside, and inside a metal no extra charge stays.", "part-left-out"], [`Still +${q}, because it was only in there for a moment`, "A billionth of a second is enough. As soon as they touch, the charge runs to the outside.", "charge-stays-put"]],
        solution: [`When they touch, bead and ${it} are one piece of metal.`, "Extra charge of a metal sits on its outer surface. The bead is now part of the inner surface.", `So its charge goes to the outer face of the ${it}, all ${q} billionths, and the bead comes out empty.`],
        sense: "You can do it again and again with a new charge each time. That is how machines pile up huge charges on a hollow dome.",
        because: `Before the touch the inner wall had −${q} and the outer face +${q}. The bead and the wall cancel each other exactly. What is left is the +${q} on the outside.`,
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), box = r.pick(["metal ball", "round metal tin"]), way = r.pick(["from one side of the hollow to the other", "around in circles", "up and down"]);
      return {
        question: `A charged bead hangs inside a closed neutral hollow ${box} that is not grounded. ${who} stands outside with a sensitive field meter. Inside, the bead is moved slowly ${way}. What does the meter show?`,
        right: ["A field that stays the same wherever the bead is", "The charge on the outer face makes it, and that charge is spread as if there were no hollow."],
        wrong: [["A field that gets stronger when the bead comes nearer", "The metal between is at one voltage and has no field. So the outer face cannot know where the bead is.", "part-left-out"], ["Nothing at all, because the metal blocks the field", "The inner wall takes the opposite charge from the metal. As much as the bead has is left on the outer face, and that makes a field.", "metal-blocks-all"]],
        solution: ["On the inner wall the opposite charge gathers. It follows the bead around and is densest where the bead is near.", "Beyond that wall, in the metal, there is no field any more.", "So nothing pushes at the charges on the outer face, however the bead moves. They stay where they are, and the field outside stays the same."],
        sense: "The meter can tell how much charge is in the box, but never where.",
        because: "Two of these situations differ only within the inner wall. In the metal both have no field, and outside both have the same total charge on the same shape. So they must have the same field there.",
      };
    },
  ],
  3: [
    (r) => {
      const a = r.int(2, 9), b = r.not(-9, 9, [0, a, -a]), lump = r.pick(["A block of copper", "A lump of aluminum", "A steel ball"]);
      return {
        question: `${lump} has two separate closed hollows. In one hangs a bead with +${a}, in the other one with ${amount(b, "billionth", signed)} of a coulomb. The metal as a whole is neutral. Do the two beads push or pull at each other?`,
        right: [`No, neither feels the other. Outside is the field of ${signed(a + b)}`, "Each hollow has its own wall with the opposite charge, and between them there is metal without a field."],
        wrong: [[`Yes, ${b > 0 ? "they push each other apart" : "they pull each other"} as usual`, `The ${b > 0 ? "push" : "pull"} between them is still a fact. But the charges on the walls add pushes and pulls of their own, and in total nothing arrives.`, "part-left-out"], ["No, and outside there is no field either, for metal blocks fields", `The walls have taken ${signed(-a)} and ${signed(-b)}. So the neutral metal is left with ${signed(a + b)} on its outer face.`, "metal-blocks-all"]],
        solution: [`Around each hollow draw a surface in the metal. No flow, so the first wall has −${a} and the second ${signed(-b)}.`, "Bead and wall together make no field beyond the wall. So nothing gets from one hollow to the other.", `The metal is neutral, so its outer face has ${a} ${b < 0 ? "−" : "+"} ${Math.abs(b)} = ${num(a + b)}, and that makes the field outside.`],
        sense: "A hollow in metal is a small world of its own.",
        because: `Take the second bead out of its hollow. In the first hollow nothing changes, for the metal around it had no field before and has none after.`,
      };
    },
    (r) => {
      const box = r.pick(["tin", "box", "can"]), grounded = r.chance(0.5);
      return {
        question: `A charged bead hangs inside a closed ${grounded ? "metal" : "neutral metal"} ${box}${grounded ? " that is joined to the ground" : " that touches nothing"}. Outside, near the ${box}, hangs a second charged ball. Which of the two feels the charge of the other, by way of the metal?`,
        right: grounded ? ["Neither of them, for the box shields in both directions", "The hollow is shielded from outside, and the charge that would show the bead to the world has run off to the ground."] : ["Only the ball outside, for the outer face is charged", "The hollow is shielded. But the outer face carries the same charge as the bead, and it pushes or pulls the ball."],
        wrong: [grounded ? ["Only the ball outside, for a box does not shield the world from what is inside", "Without the ground that would be right. But here the charge of the outer face can run off.", "part-left-out"] : ["Neither of them, for metal blocks fields both ways", "It shields the hollow. For the outside the charge on the outer face is still there.", "metal-blocks-all"], ["Both, for each push comes with a push back", "The law of push and push back holds, but the partners are others here: each of the two charges and the metal push each other.", "part-left-out"]],
        solution: ["In the hollow there is only the field of the bead and of the inner wall. Whatever stands outside does not reach in.", grounded ? "The inner wall has the opposite charge of the bead. What would be left on the outer face goes to the ground." : "The inner wall has the opposite charge of the bead, so the outer face is left with the same charge as the bead.", grounded ? "The ball outside still draws some charge from the ground onto the metal and is pulled a little. But it would be the same without the bead." : "This charge acts on the ball outside. So the ball notices that there is a charge in the box."],
        sense: "To shield both ways you need the metal and the ground.",
        because: grounded ? "Take the bead out and let the metal settle again: outside, nothing at all changes. So the ball outside cannot feel it." : "Take the bead away with its charge, and the field at the ball changes. Take the ball away, and in the hollow nothing changes.",
      };
    },
    (r) => {
      const shell = r.pick(["ball", "globe"]), near = r.pick(["a strongly charged rod", "a charged metal ball", "another charged ball"]);
      return {
        question: `Inside an evenly charged hollow plastic ${shell} there is no field. Now ${near} is brought close to it from outside. Is the inside still without a field, as it would be with a metal ${shell}?`,
        right: ["No, the field of the new charge goes right through", "In plastic the charges cannot move. They go on canceling their own field inside, and nothing cancels the new one."],
        wrong: [["Yes, inside a charged hollow ball there is never a field", "Never one from its own charge, if that is spread evenly. A field from somewhere else is another matter.", "part-left-out"], ["Yes, because the charge inside the hollow is still zero", "That makes the total flow zero. But a field can go in on one side and out on the other.", "flow-is-field"]],
        solution: ["Fields add. The even charge on the plastic makes no field inside, before and after.", "The new charge makes its own field everywhere, also inside.", "On metal the charges would shift until they cancel it. On plastic they are stuck, so the new field stays."],
        sense: "So it is not the charge on a box that shields, but charge that is free to move.",
        because: "An uncharged plastic ball shows it more clearly. A charged comb picks up bits of paper even through the wall of a plastic box.",
      };
    },
    (r) => {
      const hole = r.pick(["A lump of metal has an empty hollow inside", "In a thick metal ball there is an empty hollow", "A metal box is closed and empty"]);
      return {
        question: `${hole}. A surface drawn in the metal around it shows that the charges on its wall add up to zero. Could there be plus on one side of the wall and minus on the other, with a field between them?`,
        right: ["No, because a charge going around would gain energy", "Carried through the hollow and back through the metal, it would gain energy each time. The flow law alone allows that. The second rule, that the field of resting charges never goes around, forbids it."],
        wrong: [["Yes, for only their sum has to be zero", "That is all that the first law says. But there is a second one, about trips that come back to their start.", "part-left-out"], ["No, because there is no charge on any metal wall, ever", "There can be. If a bead hangs in the hollow, the wall has just the opposite charge. Only an empty hollow has none.", "part-left-out"]],
        solution: ["Suppose there were plus here and minus there. Then a field line would run through the hollow from plus to minus.", "Follow it with a charge, and go back through the metal, where there is no field.", "On the first part you gain energy, on the second you pay nothing. You could repeat that for ever.", "The field of charges at rest cannot do this. So the wall of an empty hollow is bare."],
        sense: "This is the step that makes a metal box a perfect shield.",
        because: "In other words: along the line the voltage would fall, but both of its ends are on the same metal, at one voltage. That is a contradiction.",
      };
    },
  ],
});

const ideas: Idea[] = [
  {
    id: "thinning-out", name: "How a field thins out",
    spot: "The field at one distance is known and is wanted at another. Or the question is why some fields fade and others do not.",
    teach: [
      "Picture water that flies straight on without falling. First a small sprinkler head that sprays to all sides. At twice the distance the same water is spread over a ball with four times the area, so you get a quarter as wet. That is a point charge.",
      "Now a long hose with holes all along it. The water goes out only to the sides. Around the hose you can lay cans of any width, and at twice the distance the can is twice as large around, not longer. So you get half as wet. That is a long wire.",
      "Last a ceiling full of nozzles. All the water goes straight down and there is no room for it to spread. Whether you stand just under the ceiling or lie on the floor, you get equally wet. That is a wide sheet. In all three cases field times area stays the same. Only the area grows differently: as r², as r, and not at all.",
    ],
    see: {
      demo: { plot: "shapes" },
      guess: "All three fields begin at 1. Guess how much is left of each at 5 times the distance. Then set the slider to 5.",
      saw: "Of the point's field 0.040 is left, of the wire's 0.200, and of the sheet's everything. A twenty-fifth, a fifth, and no change: r², r, and nothing.",
    },
    plan: [
      "Name the shape: a point or ball, a long wire or pipe, or a wide sheet.",
      "Say how the area grows that the flow has to cross: as r², as r, or not at all.",
      "Find out how many times farther it is. The field is weaker by the same factor as the area is larger.",
      "Check that the shape is really that large. Far from a short rod it looks like a point.",
    ],
    say: {
      ask: "The field of a point charge falls to a quarter at twice the distance, that of a long wire only to a half. Why the difference?",
      points: ["The same flow has to cross a larger area farther out", "From a point it spreads to all sides, and the area grows as r²", "From a wire it spreads only sideways, and the area grows as r", "The field is flow divided by area"],
      model: "In both cases all the flow has to pass, however far out I look. From a point it spreads to all sides, over balls, and a ball twice as wide has four times the area. From a long wire it goes only sideways, over cans, and a can twice as wide has only twice the area. The field is flow divided by area, so one falls to a quarter and the other to a half.",
    },
    step: "Why a wire fades more slowly",
    before: { lesson: "electrostatics", what: "the flow through a ball around a charge, which does not depend on its size" },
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
          ...(pow !== 2 ? [{ value: at(2), mistake: "square-for-all", why: `You used the inverse square. That is the rule for a point. From ${pow ? "a long wire the flow spreads only sideways" : "a wide sheet the flow does not spread at all"}.`, work: [`${num(E1)} ${sign} ${k}² = ${num(at(2))}`] }] : []),
          ...(pow !== 1 ? [{ value: at(1), mistake: "grows-evenly", why: pow ? "You let it change in step with the distance. From a point the flow spreads over a ball, and that grows with the square." : "You let it change in step with the distance. From a wide sheet the flow goes straight out and does not thin at all.", work: [`${num(E1)} ${sign} ${k} = ${num(at(1))}`] }] : []),
          ...(pow ? [{ value: flip, mistake: "upside-down", why: back ? "You made it weaker. But this place is closer, and closer in the flow is more crowded." : "You made it stronger. But this place is farther away, where the flow has more room.", work: [`${num(E1)} ${back ? "/" : "×"} ${num(k ** pow)} = ${num(flip)}`] }] : []),
        ];
        return {
          question: `${cm(back ? far : near)} from ${name} the field is ${num(E1)} V/m. How strong is it ${cm(back ? near : far)} from it?`,
          right: { value: E2, why: pow === 0 ? "The flow of a wide sheet goes straight out and has no room to spread. So the field is the same at both places." : `The area for the flow is ${area2} times ${back ? "smaller" : "larger"}, so ${num(E1)} ${sign} ${num(k ** pow)} = ${num(E2)} V/m.` },
          wrong,
          typed: { unit: "V/m", hint: "Which shape is it? How does the area grow that the same flow has to cross?" },
          solution: [
            shape === "point" ? "From a point the flow spreads to all sides, over a ball. The area of a ball goes with the square of the distance." : shape === "wire" ? "From a long wire the flow goes only sideways, through a can around it. The curved side of the can grows in step with the distance." : "From a wide sheet the flow goes straight out on both sides. The same amount crosses each square meter, near or far.",
            pow === 0 ? "So the distance does not matter, as long as the sheet is much wider than that." : `The second place is ${k} times ${back ? "closer" : "farther away"}, so the area is ${area2} times ${back ? "smaller" : "larger"}, and the field ${num(k ** pow)} times ${back ? "stronger" : "weaker"}.`,
            pow === 0 ? `The field is still ${num(E1)} V/m.` : `${num(E1)} ${sign} ${num(k ** pow)} = ${num(E2)} V/m.`,
          ],
          sense: pow === 0 ? "It begins to fade only when you are so far away that you notice the edges." : pow === 1 ? "A point would have changed far more, a wide sheet not at all." : "This is the fastest fading of the three shapes, because the flow has the most room.",
          proof: () => { const unit = (d: number) => (shape === "point" ? K / (d * d) : shape === "wire" ? wirePush(1, d) : sheetPush(1)); return (E1 * unit(back ? near : far)) / unit(back ? far : near); },
        };
      }
      if (level === 2) {
        if (r.chance(0.15)) {
          const k = r.pick([2, 3, 4, 5]), m = r.pick([2, 3, 4, 5].filter((x) => x !== k)), d0 = r.pick([1, 2, 3, 4, 5]), d1 = d0 * k, d2 = d1 * m, E = 10 * r.int(6, 90);
          return {
            question: `Nobody tells you what is hidden behind a curtain: a small charged ball, a long charged wire or a wide charged sheet. ${cm(d0)} from it you measure ${num(E)} V/m, and ${cm(d1)} from it again ${num(E)} V/m. What will you measure ${cm(d2)} from it?`,
            right: { value: E, why: `At ${k} times the distance the field is just as strong. Only a wide sheet does that, because its flow has no room to spread. So at ${cm(d2)} it is still ${num(E)} V/m.` },
            wrong: [
              { value: E / m, why: "You let it fall in step with the distance. But from the first place to the second it did not fall at all.", mistake: "grows-evenly", work: [`${num(E)} / ${m} = ${num(E / m)}`] },
              { value: E / m ** 2, why: "You used the inverse square. But the two readings are equal, so nothing gets thinner here.", mistake: "square-for-all", work: [`${num(E)} / ${m}² = ${num(E / m ** 2)}`] },
            ],
            typed: { unit: "V/m", hint: "Compare the first two readings. How many times farther, and how many times weaker? That gives the shape away." },
            solution: [`From the first place to the second it is ${k} times farther, and the field is the same.`, "Around a ball or a wire the flow would have spread, and the field would be weaker. Here the same flow crosses each square meter. It is a wide sheet.", `So ${m} times farther still changes nothing: ${num(E)} V/m.`],
            sense: "It holds as long as the sheet is much wider than your distance from it. Far enough away it fades like everything else.",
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
            question: `Nobody tells you what is hidden behind a curtain: a small charged ball, a long charged wire or a wide charged sheet. ${cm(d0)} from it you measure ${num(E0b)} V/m, and ${cm(d1)} from it ${num(E1)} V/m. What will you measure ${cm(d2)} from it?`,
            right: { value: E2, why: `At ${k} times the distance the field is ${num(k ** pow)} times weaker, so it is ${pow === 2 ? "a small ball, with the inverse square" : "a long wire, with 1/r"}. Another ${m} times farther makes it ${num(m ** pow)} times weaker: ${num(E2)} V/m.` },
            wrong: [
              pow === 1
                ? { value: E1 / m ** 2, why: `You used the inverse square. But the two readings say something else: ${k} times farther, and only ${k} times weaker.`, mistake: "square-for-all", work: [`${num(E1)} / ${m}² = ${num(E1 / m ** 2)}`] }
                : { value: E1 / m, why: `You let it change in step with the distance. But from the first reading to the second it fell by ${k * k}, not by ${k}.`, mistake: "grows-evenly", work: [`${num(E1)} / ${m} = ${num(E1 / m)}`] },
              { value: E1 / k ** pow, why: `You divided by the same factor as between the first two readings. But the last step is ${m} times farther, not ${k} times.`, mistake: "part-left-out", work: [`${num(E0b)}, ${num(E1)}, ${num(E1 / k ** pow)}`] },
              { value: E1, why: "That would be a wide sheet. But then the first two readings would have been equal.", mistake: "part-left-out", work: [`Still ${num(E1)}`] },
            ],
            typed: { unit: "V/m", hint: "Compare the first two readings. How many times farther, and how many times weaker? That gives the shape away." },
            solution: [`From the first place to the second it is ${k} times farther, and the field gets ${num(E0b)} / ${num(E1)} = ${num(k ** pow)} times weaker.`, pow === 2 ? `${k * k} is ${k}², so the flow spreads over balls. It is a small ball.` : `${k} times farther and ${k} times weaker: the flow spreads over cans. It is a long wire.`, `The third place is ${d2} / ${d1} = ${m} times farther than the second. So the field is ${num(m ** pow)} times weaker: ${num(E1)} / ${num(m ** pow)} = ${num(E2)} V/m.`],
            sense: "Two readings tell you the shape of something you cannot see. Geologists do much the same with gravity: how quickly the pull changes from place to place tells them how deep a lump of ore lies.",
            proof: () => { const u = (d: number, p: number) => (p === 1 ? wirePush(1, d) : K / (d * d)), p = Math.abs(u(d0, 1) / u(d1, 1) - E0b / E1) < 0.01 ? 1 : 2; return (E1 * u(d2, p)) / u(d1, p); },
          };
        }
        const name = r.pick(names), root = Math.sqrt(k);
        return {
          question: `${cm(d0)} from ${name} the field is ${num(E0b)} V/m. How far away must you go for it to be ${num(E1)} V/m?`,
          right: { value: d1, why: `It has to be ${num(k ** pow)} times weaker. ${pow === 2 ? `The field goes with 1/r², so the distance must be √${k * k} = ${k} times as large` : `Around a wire the field goes with 1/r, so the distance must also be ${k} times as large`}: ${d1} cm.` },
          wrong: [
            pow === 2 ? { value: d0 * k * k, why: `You let the distance grow in step. But at ${k * k} times the distance the field would be ${k ** 4} times weaker.`, mistake: "grows-evenly", work: [`${num(E0b)} / ${num(E1)} = ${k * k}`, `${d0} × ${k * k} = ${num(d0 * k * k)} cm`] } : { value: d0 * root, why: "You took the root, as for a point charge. Around a long wire the field goes with 1/r, without a square.", mistake: "square-for-all", work: [`√${k} = ${num(root)}`, `${d0} × ${num(root)} = ${num(d0 * root)} cm`] },
            { value: d0 / k, why: "You went closer. There the field gets stronger, not weaker.", mistake: "upside-down", work: [`${d0} / ${k} = ${num(d0 / k)} cm`] },
            { value: k, why: `${k} is how many times farther you must go. The question asks for the distance.`, mistake: "stopped-early", work: [pow === 2 ? `√${k * k} = ${k}` : `${num(E0b)} / ${num(E1)} = ${k}`] },
          ],
          typed: { unit: "cm", hint: `By what factor must the field get weaker? And how does the field of ${pow === 2 ? "a point" : "a long wire"} go with the distance?` },
          solution: [`The field has to become ${num(E0b)} / ${num(E1)} = ${num(k ** pow)} times weaker.`, pow === 2 ? `From a point it goes with 1/r². So r² must be ${k * k} times as large, and r ${k} times.` : `From a long wire it goes with 1/r. So r must be ${k} times as large.`, `${d0} × ${k} = ${d1} cm.`],
          sense: pow === 2 ? "Around a point the field fades quickly, so a short way out does a lot." : "Around a wire the field fades slowly, so you have to go far.",
          proof: () => solve((d) => (pow === 2 ? K / (d * d) : wirePush(1, d)) / (pow === 2 ? K / (d0 * d0) : wirePush(1, d0)) - E1 / E0b, d0 / 50, d0 * 500),
        };
      }
      if (r.chance(0.55)) {
        const L = r.pick([1, 2, 3, 4, 5]), near = r.pick([2, 3, 4, 5]), R = r.pick([20, 30, 40, 50]), E1 = r.pick([1800, 3600, 5400, 7200, 9000, 18000]), Ew = (E1 * near) / 100, Efar = (Ew * L) / (2 * R * R), lam = Ew / WIRE;
        if (near / 100 > L / 20 || R < 6 * L) return null;
        const name = r.pick(["straight plastic rod", "glass tube", "thin bamboo cane", "plastic curtain rod"]), it = name.split(" ").pop();
        return {
          question: `A ${name} is ${L} m long and evenly charged. Halfway along it, ${cm(near)} from its middle line, the field is ${num(E1)} V/m, as it would be for a very long wire. How strong is its field ${R} m away, straight out from its middle? Use 1/(2π ε₀) = 1.8 × 10¹⁰ and k = 9 × 10⁹.`,
          right: { value: Efar, why: `Close up it is a wire: λ = ${num(E1)} × ${num(near / 100)} / (1.8 × 10¹⁰) = ${num(lam)} C/m. From ${R} m it is a point with ${num(lam * L)} C, and k Q / r² = ${num(Efar)} V/m.` },
          wrong: [
            { value: Ew / R, why: `You kept the rule for a long wire. But from ${R} m away the ${it} is a short thing, and its flow spreads to all sides.`, mistake: "grows-evenly", work: [`${num(E1)} × ${num(near / 100)} / ${R} = ${num(Ew / R)}`] },
            { value: E1 * (near / 100 / R) ** 2, why: `You used the inverse square all the way from ${cm(near)}. So close to the ${it} it does not hold yet.`, mistake: "square-for-all", work: [`${num(E1)} × (${num(near / 100)} / ${R})² = ${num(E1 * (near / 100 / R) ** 2)}`] },
            { value: Efar / L, why: `You put the charge of one meter into the last step. The ${it} has ${L} m of them.`, mistake: "part-left-out", work: [`9 × 10⁹ × ${num(lam)} / ${R}² = ${num(Efar / L)}`] },
          ],
          typed: { unit: "V/m", hint: "From close by it is a long wire, and that tells you the charge on each meter. From far away it is a point with all of that charge." },
          solution: [
            `Close to its middle the ends are far away, so the ${it} acts like a long wire: E = 1.8 × 10¹⁰ × λ / r.`,
            `So λ = ${num(E1)} × ${num(near / 100)} / (1.8 × 10¹⁰) = ${num(lam)} C on each meter.`,
            `On ${L} m that makes Q = ${num(lam * L)} C.`,
            `From ${R} m away the ${it} is small, like a point: E = 9 × 10⁹ × ${num(lam * L)} / ${R}² = ${num(Efar)} V/m.`,
          ],
          sense: "No charge has a shape that counts at every distance. Close enough each one looks flat, and far enough each one is a dot.",
          // Another way: add up the pushes of all the short bits of the rod, at both places.
          proof: () => { const at = (d: number) => area((t) => (K * Math.cos(t)) / d, -Math.atan(L / 2 / d), Math.atan(L / 2 / d), 400); return (E1 * at(R)) / at(near / 100); },
        };
      }
      const w = r.pick([20, 30, 40, 50]), R = r.pick([5, 8, 10, 12, 15]), E1 = r.pick([1000, 2000, 5000, 10000, 20000, 50000]), A = Math.PI * (w / 100) ** 2, sigma = 2 * E0 * E1, Q = sigma * A, far = (K * Q) / (R * R);
      if (R < (12 * w) / 100) return null;
      return {
        question: `A thin round plastic disk with a radius of ${cm(w)} is evenly charged on both sides. 1 mm from its middle the field is ${num(E1)} V/m. How strong is the field ${R} m away, straight out from its middle? Use k = 9 × 10⁹ and ε₀ = ${EPS}.`,
        right: { value: far, why: `Close up it is a wide sheet: σ = 2 ε₀ E = ${num(sigma)} C/m². The disk has ${num(A)} m², so Q = ${num(Q)} C. From ${R} m it is a point: k Q / r² = ${num(far)} V/m.` },
        wrong: [
          { value: E1, why: `A sheet's field stays the same only as long as you are close compared with its size. From ${R} m the disk is a dot.`, mistake: "part-left-out", work: ["No distance in σ / (2 ε₀), so no change"] },
          { value: far / 2, why: "You used σ = ε₀ E, which belongs to the skin of a metal. A lone sheet sends its field out to both sides, so there is a 2.", mistake: "one-sheet-or-metal", work: [`σ = ${EPS} × ${num(E1)} = ${num(sigma / 2)}`, `k σ × area / r² = ${num(far / 2)}`] },
          { value: E1 * (0.001 / R) ** 2, why: "You used the inverse square all the way from 1 mm. So close to the disk the field hardly changes at all.", mistake: "square-for-all", work: [`${num(E1)} × (0.001 / ${R})² = ${num(E1 * (0.001 / R) ** 2)}`] },
        ],
        typed: { unit: "V/m", hint: "From 1 mm the disk is a wide sheet, and that gives σ. From far away it is a point with all of its charge." },
        solution: [
          `From 1 mm the disk is as good as endless: E = σ / (2 ε₀), so σ = 2 × ${EPS} × ${num(E1)} = ${num(sigma)} C on each square meter, both sides taken together.`,
          `Its area is π × ${num(w / 100)}² = ${num(A)} m², so it carries Q = ${num(Q)} C.`,
          `From ${R} m away it is like a point: E = 9 × 10⁹ × ${num(Q)} / ${R}² = ${num(far)} V/m.`,
        ],
        sense: "In between, the field changes slowly from the one rule to the other. There is no sharp line.",
        // Another way: add up the rings of the disk, at both places.
        proof: () => { const a = w / 100, at = (d: number) => area((t) => Math.sin(t), 0, Math.atan(a / d), 4000); return (E1 * at(R)) / at(0.001); },
      };
    },
  },
  {
    id: "surface-that-fits", name: "Draw a surface that fits, and count",
    spot: "A long wire, a pipe, a wide sheet or several of them, with the charge on each meter or square meter. The field is asked for.",
    teach: [
      "Do it once with plain numbers. A long wire has one billionth of a coulomb on every meter. By Gauss's law each meter sends out a flow of 10⁻⁹ / (8.85 × 10⁻¹²) = 113 V·m. That is a fixed amount, like water from one meter of a leaky hose.",
      "Now put a can around one meter of the wire, 2 cm away from it. By symmetry the flow goes evenly through its curved side. This side is 2π × 0.02 = 0.126 m around and 1 m long, so 0.126 m². Share the flow out: 113 / 0.126 is about 900 V/m. That is the field. Whenever this law gives you a field, it is done in this way.",
      "The can was a good choice because the field is the same all over its side, and runs along its flat ends without crossing them. For a sheet a box that sticks through does the same service. There the flow leaves through two lids, half through each. And if there are several wires or sheets, do each one alone and add the arrows.",
    ],
    see: {
      demo: { plot: "twosheets" },
      guess: "Give the left sheet a charge of 2 and the right one −1. Work out the field in the three regions before you look: half of each charge, with the right direction, and then the sum.",
      saw: "It is −0.50 on the left, 1.50 between them and 0.50 on the right, in units of σ/ε₀. Between the sheets the two arrows point the same way. Outside they are opposite, and the stronger sheet wins.",
    },
    plan: [
      "Ask what the shape forbids: which way can the field not lean?",
      "Draw a surface through your point on which the field is equally strong, or which it does not cross.",
      "Count the charge inside. Divide by ε₀, and you have the flow.",
      "Divide the flow by the area through which it really leaves.",
      "With several wires, pipes or sheets, do each alone. Then add with directions.",
    ],
    say: {
      ask: "Why may you leave out all the charge on the rest of a long wire, and count only the bit inside your can?",
      points: ["The rest of the wire does push at the can", "But its flow goes in and out again, so it adds nothing to the total", "The symmetry already used the whole wire: only because it is long is the field even and straight out"],
      model: "The rest of the wire does make a field at the can. But whatever comes from charge outside the can goes in somewhere and out somewhere else, so it does not change the total flow. The total comes only from the bit inside. And I have not forgotten the rest: only because the wire is so long does the field point straight out and stay the same all along. That is what lets me share out the flow evenly.",
    },
    step: "A long wire",
    before: { lesson: "electrostatics", what: "Gauss's law itself, and the field of a charged ball" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const n = r.pick([0.5, 1, 2, 3, 4, 5, 8, 10, 12, 20]), q = n * 1e-9;
        if (r.chance(0.55)) {
          const d = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 15, 20, 30]), E = (WIRE * q) / (d / 100), name = r.pick(["A long nylon thread", "A long bare wire", "A long plastic cord", "A clothesline that somebody rubbed with a cloth"]);
          if (E > 1.5e5) return null;
          return {
            question: `${name} carries ${bil(n)} on each meter. How strong is the field ${cm(d)} from it? The number 1/(2π ε₀) is 1.8 × 10¹⁰.`,
            right: { value: E, why: `E = 1.8 × 10¹⁰ × λ / r = ${num(18 * n)} / ${num(d / 100)} = ${num(E)} V/m.` },
            wrong: [
              { value: E / (d / 100), why: "You divided by the distance twice, as for a point. Around a long wire the flow spreads only sideways, so once is right.", mistake: "square-for-all", work: [`${num(18 * n)} / ${num(d / 100)}² = ${num(E / (d / 100))}`] },
              { value: E / 100, why: `The ${d} cm went in as ${d === 1 ? "it" : "they"} stood there. The constant is made for meters.`, mistake: "powers-of-ten", work: [`${num(18 * n)} / ${d} = ${num(E / 100)}`] },
              { value: 18 * n, why: "The distance is still missing. This would be the field at one meter.", mistake: "stopped-early", work: [`1.8 × 10¹⁰ × ${nano(n)} = ${num(18 * n)}`] },
            ],
            typed: { unit: "V/m", hint: `E = 1.8 × 10¹⁰ × λ / r, with r = ${num(d / 100)} m.` },
            solution: ["Draw a can around the wire. The field is the same all over its curved side, and it does not cross the ends.", `That gives E = λ / (2π ε₀ r). Above the line: 1.8 × 10¹⁰ × ${nano(n)} = ${num(18 * n)}.`, `Divided by the distance in meters: ${num(18 * n)} / ${num(d / 100)} = ${num(E)} V/m.`],
            sense: `At ${cm(2 * d)} it is half of that. Dry air would spark at 3 million V/m.`,
            proof: () => wirePush(q, d / 100),
          };
        }
        const E = (n * 1e-6) / (2 * E0), name = r.pick(["A wide sheet of plastic", "A large charged foil", "A big plastic tablecloth, hung up to dry", "A large pane of glass that was rubbed"]), d = r.pick([1, 2, 3, 5]);
        if (n < 1) return null;
        return {
          question: `${name} carries ${num(n)} ${n === 1 ? "millionth" : "millionths"} of a coulomb on each square meter, both sides taken together. How strong is the field ${cm(d)} in front of it? Use ε₀ = ${EPS}.`,
          right: { value: E, why: `E = σ / (2 ε₀) = ${num(n * 1e-6)} / (2 × ${EPS}) = ${num(E)} V/m. The distance does not come in.` },
          wrong: [
            { value: 2 * E, why: "The 2 is missing. A lone sheet sends its field out to both sides, and each side gets only half.", mistake: "one-sheet-or-metal", work: [`${num(n * 1e-6)} / (${EPS}) = ${num(2 * E)}`] },
            { value: E / (d / 100) ** 2, why: "You divided by the square of the distance. But the flow of a wide sheet goes straight out and does not thin.", mistake: "square-for-all", work: [`${num(E)} / ${num(d / 100)}² = ${num(E / (d / 100) ** 2)}`] },
            { value: E / 1000, why: "You put in billionths. The charge is in millionths of a coulomb.", mistake: "powers-of-ten", work: [`${num(n * 1e-9)} / (2 × ${EPS}) = ${num(E / 1000)}`] },
          ],
          typed: { unit: "V/m", hint: "Think of a box that sticks through the sheet. Through how many lids does the flow leave? Does the distance matter?" },
          solution: ["Draw a flat box that sticks through the sheet, with a lid of 1 m² on each side.", `The charge inside is ${num(n * 1e-6)} C, so the flow is ${num(n * 1e-6)} / (${EPS}) = ${num(2 * E)} V·m.`, `Half of it leaves through each lid: ${num(E)} V/m, near or far.`],
          sense: "It holds as long as you are much closer than the sheet is wide.",
          proof: () => sheetPush(n * 1e-6),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const a = r.not(-8, 9, [0]), b = r.not(-8, 9, [0]), where = r.pick(["left", "between", "right"] as const), half = 1e-6 / (2 * E0), to = [where === "left" ? -1 : 1, where === "right" ? 1 : -1], E = (a * to[0] + b * to[1]) * half;
          if (Math.abs(a) === Math.abs(b) && r.chance(0.6)) return null;
          const word = where === "left" ? "to the left of both" : where === "right" ? "to the right of both" : "between the two", f1 = a * to[0] * half, f2 = b * to[1] * half;
          return {
            question: `Two wide sheets stand upright side by side. The left one has ${signed(a)} ${Math.abs(a) === 1 ? "millionth" : "millionths"} of a coulomb on each square meter, the right one ${signed(b)}. How large is the field ${word}? Plus means to the right. Use ε₀ = ${EPS}.`,
            right: { text: `${num(E, 4)} V/m`, value: E, why: `Each sheet alone makes σ / (2 ε₀), here ${num(f1, 4)} and ${num(f2, 4)} V/m. Together that is ${num(E, 4)} V/m.` },
            wrong: [
              { text: `${num(f1 - f2, 4)} V/m`, value: f1 - f2, why: `The arrow of the right sheet got the wrong direction. ${where === "between" ? "Between them you stand to its left." : "Draw both arrows at this place, away from plus and toward minus."}`, mistake: "sign-dropped", work: [`${num(f1, 4)} ${-f2 < 0 ? "−" : "+"} ${num(Math.abs(f2), 4)} = ${num(f1 - f2, 4)}`] },
              { text: `${num(f1, 4)} V/m`, value: f1, why: "That is the left sheet alone. The other one makes its field here as well.", mistake: "part-left-out", work: [`${num(Math.abs(a) * 1e-6)} / (2 × ${EPS}) = ${num(Math.abs(f1), 4)}`] },
              { text: `${num(2 * E, 4)} V/m`, value: 2 * E, why: "You used σ / ε₀ for each sheet. A lone sheet sends its field to two sides, so each side gets half.", mistake: "one-sheet-or-metal", work: [`${num(2 * f1, 4)} ${f2 < 0 ? "−" : "+"} ${num(Math.abs(2 * f2), 4)} = ${num(2 * E, 4)}`] },
              { text: `${num(f2, 4)} V/m`, value: f2, why: "That is the right sheet alone. The other one makes its field here as well.", mistake: "part-left-out", work: [`${num(Math.abs(b) * 1e-6)} / (2 × ${EPS}) = ${num(Math.abs(f2), 4)}`] },
            ],
            solution: [
              `Do each sheet alone. A sheet with one millionth on each square meter makes 10⁻⁶ / (2 × ${EPS}) = ${num(half, 4)} V/m on both sides.`,
              `The left sheet is ${a > 0 ? "plus, so its arrow points away from it" : "minus, so its arrow points toward it"}. Here that is ${f1 > 0 ? "to the right" : "to the left"}: ${num(f1, 4)} V/m.`,
              `The right sheet is ${b > 0 ? "plus, so its arrow points away from it" : "minus, so its arrow points toward it"}. Here that is ${f2 > 0 ? "to the right" : "to the left"}: ${num(f2, 4)} V/m.`,
              `Together: ${num(f1, 4)} ${f2 < 0 ? "−" : "+"} ${num(Math.abs(f2), 4)} = ${num(E, 4)} V/m.`,
            ],
            sense: "How far apart the sheets are, and how far you stand from them, does not come in, as long as both are much wider than that.",
            proof: () => { const v = to[0] * sheetPush(a * 1e-6) + to[1] * sheetPush(b * 1e-6); return Math.abs(v) < 1e-3 ? 0 : v; },
          };
        }
        const wide = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 20]), n = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), out = r.pick([1, 2, 3, 4, 5, 8, 10]), d = wide / 2 + out, E = (18 * n) / (d / 100), name = r.pick(["A long plastic pipe", "A long garden hose", "A long glass tube"]);
        return {
          question: `${name} is ${cm(wide)} across. All its charge sits on the outer skin, ${bil(n)} on each meter. How strong is the field ${cm(out)} away from its skin? The number 1/(2π ε₀) is 1.8 × 10¹⁰.`,
          right: { value: E, why: `The distance counts from the middle line: ${num(wide / 2)} + ${out} = ${num(d)} cm. Then ${num(18 * n)} / ${num(d / 100)} = ${num(E)} V/m.` },
          wrong: [
            { value: (18 * n) / (out / 100), why: `You measured from the skin. The pipe acts as if all its charge were on its middle line, and that is ${cm(wide / 2)} farther in.`, mistake: "part-left-out", work: [`${num(18 * n)} / ${num(out / 100)} = ${num((18 * n) / (out / 100))}`] },
            { value: (18 * n) / ((wide + out) / 100), why: `You added the whole ${cm(wide)}. From the middle line to the skin it is only half of the thickness.`, mistake: "upside-down", work: [`${num(18 * n)} / ${num((wide + out) / 100)} = ${num((18 * n) / ((wide + out) / 100))}`] },
            { value: E / (d / 100), why: "You divided by the distance twice, as for a ball. A long pipe is like a long wire.", mistake: "square-for-all", work: [`${num(18 * n)} / ${num(d / 100)}² = ${num(E / (d / 100))}`] },
          ],
          typed: { unit: "V/m", hint: "Draw a can around the whole pipe. Its radius counts from the middle line." },
          solution: ["The pipe looks the same from all sides and all along. So draw a round can around it, through the place you ask about.", `The can's radius counts from the middle line: ${num(wide / 2)} + ${out} = ${num(d)} cm, or ${num(d / 100)} m.`, "Inside is the same charge on each meter as on a thin wire, so the rule for the wire holds: E = 1.8 × 10¹⁰ × λ / r.", `${num(18 * n)} / ${num(d / 100)} = ${num(E)} V/m.`],
          sense: "Inside the pipe there would be no field at all, because a can in there holds no charge.",
          proof: () => pipePush(n * 1e-9, wide / 200, d / 100),
        };
      }
      if (r.chance(0.6)) {
        const core = r.not(-9, 12, [0]), skin = r.not(-12, 12, [0]), R = r.pick([1, 2, 3, 4, 5]), inside = r.chance(0.5), d = inside ? round(R * r.pick([0.4, 0.5, 0.6, 0.75]), 3) : R + r.pick([1, 2, 3, 5]), count = inside ? core : core + skin, E = (18 * Math.abs(count)) / (d / 100), all = Math.abs(core + skin), at = (q: number) => (18 * Math.abs(q)) / (d / 100);
        if (!count) return null;
        return {
          question: `A long cable has a thin wire in the middle and a thin metal tube of radius ${cm(R)} around it. The wire carries ${signed(core)} ${Math.abs(core) === 1 ? "billionth" : "billionths"} of a coulomb on each meter, the tube ${signed(skin)}. How strong is the field ${cm(d)} from the middle line? Use 1/(2π ε₀) = 1.8 × 10¹⁰, and give only the size.`,
          right: { value: E, why: `${inside ? "A can through this place holds only the wire" : `A can through this place holds both: ${sum([core, skin])} = ${amount(count, "billionth")} on each meter`}. 18 × ${num(Math.abs(count))} / ${num(d / 100)} = ${num(E)} V/m.` },
          wrong: [
            inside ? { value: at(all), why: "You counted the tube as well. It lies farther out, and inside a round tube the pushes of its charge cancel.", mistake: "outer-layers", work: [`${sum([core, skin])} = ${num(core + skin)}`, `18 × ${num(all)} / ${num(d / 100)} = ${num(at(all))}`] } : { value: at(core), why: "You counted only the wire. From out here the tube counts too, as if it lay on the middle line.", mistake: "part-left-out", work: [`18 × ${num(Math.abs(core))} / ${num(d / 100)} = ${num(at(core))}`] },
            { value: at(skin), why: inside ? "You used the charge of the tube. Inside it that makes no field at all." : "You counted only the tube. The wire inside it makes its field out here as well.", mistake: inside ? "outer-layers" : "part-left-out", work: [`18 × ${num(Math.abs(skin))} / ${num(d / 100)} = ${num(at(skin))}`] },
            ...(core * skin < 0 && !inside ? [{ value: at(Math.abs(core) + Math.abs(skin)), why: "One of the two is minus, so they work against each other out here.", mistake: "sign-dropped", work: [`${num(Math.abs(core))} + ${num(Math.abs(skin))} = ${num(Math.abs(core) + Math.abs(skin))}`, `18 × ${num(Math.abs(core) + Math.abs(skin))} / ${num(d / 100)} = ${num(at(Math.abs(core) + Math.abs(skin)))}`] }] : []),
            { value: E / (d / 100), why: "You divided by the distance twice, as for a ball. A cable is long, so the flow spreads only sideways.", mistake: "square-for-all", work: [`18 × ${num(Math.abs(count))} / ${num(d / 100)}² = ${num(E / (d / 100))}`] },
          ],
          typed: { unit: "V/m", hint: `Draw a can with a radius of ${cm(d)} around the middle line. Is the tube inside it?` },
          solution: [
            `Everything looks the same from all sides, so draw a can with a radius of ${cm(d)} around the middle line.`,
            inside ? `The tube at ${cm(R)} is outside this can and does not count. Inside is only the wire, with ${num(core)}.` : `Wire and tube are both inside it. Together they have ${sum([core, skin])} = ${amount(count, "billionth")} of a coulomb on each meter.`,
            `E = 1.8 × 10¹⁰ × ${nano(Math.abs(count))} / ${num(d / 100)} = ${num(E)} V/m, pointing ${count > 0 ? "outward" : "inward"}.`,
          ],
          sense: "If wire and tube carried equal and opposite charges, there would be no field outside at all. That is why antenna cables are built like this.",
          proof: () => Math.abs(wirePush(core * 1e-9, d / 100) + pipePush(skin * 1e-9, R / 100, d / 100)),
        };
      }
      const s = Array.from({ length: 3 }, () => r.not(-6, 8, [0])), gap = r.int(1, 2), half = 1e-6 / (2 * E0), dir = s.map((_, i) => (i < gap ? 1 : -1)), net = add(s.map((x, i) => x * dir[i])), E = net * half, all = add(s) * half, metal = 2 * E;
      if (net === 0) return null;
      return {
        question: `Three wide charged sheets stand upright side by side. From left to right they carry ${signed(s[0])}, ${signed(s[1])} and ${signed(s[2])} millionths of a coulomb on each square meter. How large is the field between the ${gap === 1 ? "first and the second" : "second and the third"} sheet? Plus means to the right. Use ε₀ = ${EPS}.`,
        right: { text: `${num(E, 4)} V/m`, value: E, why: `Sheets on your left push to the right if they are plus, sheets on your right push to the left. ${sum(s.map((x, i) => x * dir[i]))} = ${num(net)}, times ${num(half, 4)} is ${num(E, 4)} V/m.` },
        wrong: [
          { text: `${num(all, 4)} V/m`, value: all, why: "You added all three as if you stood to the right of them. A sheet on your right side pushes the other way.", mistake: "sign-dropped", work: [`${sum(s)} = ${num(add(s))}`, `${num(add(s))} × ${num(half, 4)} = ${num(all, 4)}`] },
          { text: `${num((gap === 1 ? s[0] - s[1] : s[1] - s[2]) * half, 4)} V/m`, value: (gap === 1 ? s[0] - s[1] : s[1] - s[2]) * half, why: `You used only the two neighbors. The ${gap === 1 ? "third" : "first"} sheet makes its field here as well, and distance does not weaken it.`, mistake: "part-left-out", work: [`(${sum([s[gap - 1], -s[gap]])}) × ${num(half, 4)} = ${num((s[gap - 1] - s[gap]) * half, 4)}`] },
          { text: `${num(metal, 4)} V/m`, value: metal, why: "You used σ / ε₀ for each sheet. A lone sheet has two sides, and each gets half.", mistake: "one-sheet-or-metal", work: [`${num(net)} × ${num(2 * half, 4)} = ${num(metal, 4)}`] },
        ],
        solution: [
          `Each sheet makes σ / (2 ε₀) on both sides, ${num(half, 4)} V/m for each millionth of a coulomb, however far away it is.`,
          `You stand between the ${gap === 1 ? "first and the second" : "second and the third"}. ${gap === 1 ? "The first is on your left, the other two are" : "The first two are on your left, the third is"} on your right.`,
          "A plus sheet on your left pushes to the right, a plus sheet on your right pushes to the left. For minus it is the other way around.",
          `So count ${sum(s.map((x, i) => x * dir[i]))} = ${num(net)}. Times ${num(half, 4)} that is ${num(E, 4)} V/m.`,
        ],
        sense: "Walk through one of the sheets, and the field jumps by the full σ/ε₀ of that sheet, while the others stay as they are.",
        proof: () => add(s.map((x, i) => dir[i] * sheetPush(x * 1e-6))),
      };
    },
  },
  {
    id: "total-or-each-place", name: "The total flow, or the field at each place?", concept: true,
    spot: "The question asks what the law can tell about some shape, whether a symmetry is good enough, or what follows from a flow of zero.",
    teach: [
      "Suppose I tell you that ten friends have 100 dollars together. Do you know how much Anna has? No. But if I add that all ten have equally much, you know it at once. Gauss's law is the first sentence. It gives the total for the whole surface, and it is always true, for a potato as for a ball. The second sentence is the symmetry, and you have to find it yourself.",
      "How do you find it? Turn or shift the charged thing in your mind. If nobody could tell that you did it, then the field cannot have changed either. A ball can be turned any way, so the field is equal all around it. An endless wire can be shifted along itself, so the field is equal all along it. A short rod can be shifted by no amount without your noticing. So its field may be different at the ends, and it is.",
      "A total of zero says even less about the single places. If in one part of the surface the field goes in and in another it comes out, the sum is zero and yet there is a field all over.",
    ],
    see: {
      demo: { widget: "chargemap" },
      guess: "Choose plus and minus, put the ball in the middle and make it large enough for both charges. What will the flux say? And will there be any arrows on the rim?",
      saw: "The flux is 0, for the two charges inside add up to nothing. But every arrow on the rim is there, coming out near the plus and going in near the minus. The total is zero, the field is not.",
    },
    plan: [
      "Is the surface closed? Then the total flow is the charge inside over ε₀, whatever the shape.",
      "Now ask for the field. Turn and shift the charge in your mind: which moves leave it looking the same?",
      "Is there a surface on which these moves carry every place into every other? Only then divide the flow by the area.",
      "If not, try to build the thing out of balls, wires and sheets, and add their arrows.",
    ],
    say: {
      ask: "If Gauss's law is always true, why can it not give you the field next to a charged brick?",
      points: ["For any surface around the brick it gives the total flow", "Near corners and faces the field is different", "The law does not say how the total is shared out", "For a ball the symmetry shares it out evenly, for a brick it does not"],
      model: "The law does hold for the brick. For any surface around it I know the total flow, namely its charge over ε₀. But I want the field at one place. On a surface around a brick the places are different, some face a corner and some a flat side, and the law does not say how the total is shared among them. Around a ball all places are alike, so there I may divide evenly.",
    },
    step: "One recipe",
    before: { lesson: "electrostatics", what: "Gauss's law, and why a charge outside adds nothing to the total" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, spots] = r.pick([["a charged brick", "Near a corner and in front of a flat side"], ["a charged spoon", "At the bowl and at the handle"], ["a charged cube of plastic", "Near a corner and in front of a flat side"], ["a charged teddy bear", "At an ear and at the belly"], ["a charged ruler of 30 cm", "At the ends and in the middle"]] as const), q = r.int(2, 9);
          return {
            question: `You know that ${thing} carries ${q} billionths of a coulomb. You draw a closed surface around it. What does Gauss's law tell you?`,
            right: ["The total flow out of the surface, but not the field at each place", `The total is ${q} × 10⁻⁹ / ε₀ for every closed surface around it. ${spots} the field is different, and the law does not say by how much.`],
            wrong: [["The field everywhere on the surface: the flow divided by the area", "That is only an average. It would be the field if all places on the surface were alike, and here they are not.", "flow-is-field"], ["Nothing, because the law is only for balls, long wires and wide sheets", "The law holds for any charge and any closed surface. Only the last step, sharing the flow out evenly, needs such a shape.", "flow-is-field"]],
            solution: ["The law speaks about the whole closed surface: total flow = charge inside / ε₀. That is always true.", `${spots} the field is not the same.`, "So the total cannot be shared out evenly, and the field at one place stays unknown."],
            sense: "To find it you would have to add up the pushes of all the bits, for example with a computer.",
            because: "Two very different fields can have the same total. So the total alone can never tell you which of them it is.",
          };
        },
        (r) => {
          const R = r.pick([10, 15, 20]), off = r.pick([3, 5, 8]), thing = r.pick(["bead", "charged drop", "small charged ball"]);
          return {
            question: `A ${thing} sits in the center of an imagined ball with a radius of ${R} cm. Now it is moved ${off} cm to the side, still inside. What happens to the total flow out of the ball, and to the field on it?`,
            right: ["Only the field changes, because one side is now nearer", "The same charge is inside, so the total cannot change. But the near side is now closer to the charge."],
            wrong: [["Both stay the same, because the same charge is inside", "For the total this is right. But the places on the ball are no longer alike: one side is nearer.", "flow-is-field"], ["Both change, because the distances have changed", "The distances do change, and the field with them. But stronger on one side and weaker on the other make up for each other exactly.", "flow-is-field"]],
            solution: ["The total flow depends only on the charge inside. It is still in there.", "The field at a place depends on the distance to the charge. On the near side it grows, on the far side it falls.", "So the total is the same, and only its sharing out has changed."],
            sense: "The formula E = k q / r² is still right at every place, but r is now different from place to place.",
            because: "Every line that starts at the charge still has to cross the ball once, wherever in it the charge sits. They only cross it more crowded on the near side.",
          };
        },
        (r) => {
          const [first, second, third] = r.pick([["a very long straight pipe", "a short straight stick", "a pipe bent into a horseshoe"], ["a ball", "a cube", "a ring"], ["a very wide flat sheet", "a star cut out of paper", "a crumpled foil"], ["a hollow ball", "a bottle", "half of a ball"]] as const);
          return {
            question: `Here are three things, each of them evenly charged: ${[first, second, third].toSorted().join(", ")}. Around which of them does Gauss's law give you the field in two lines, without adding up many pushes?`,
            right: [capital(first), "Turn it or shift it, and it looks as before. So there is a surface on which the field is the same all over."],
            wrong: [[capital(second), "The law is true for it. But the field differs from place to place on any surface around it, so the total cannot be shared out evenly.", "flow-is-field"], [capital(third), "There is no surface around it on which all places are alike. You would have to add up its bits.", "flow-is-field"]],
            solution: ["The law gives the total for all three. The question is who allows an even sharing.", `With ${first} there are turns or shifts that nobody would notice. They carry every place of a fitting surface into every other place.`, "The other two look different after such moves, so their field is uneven."],
            sense: "Few shapes are so kind: the ball, the endless wire or pipe and the endless sheet, and what can be built from them.",
            because: "If the field were stronger at one place of the fitting surface, a turn or shift would move that place, though the charge looks the same. The same charge cannot make two different fields.",
          };
        },
      ],
      2: [
        (r) => {
          const q = r.int(2, 9), [box, there] = r.pick([["a paper bag", "the bag"], ["a glass bottle with a stopper", "the bottle"], ["a cardboard box", "the box"]] as const);
          return {
            question: `In ${box} lie a bead with +${q} and one with −${q} billionths of a coulomb, a few centimeters apart. The total flow out of ${there} is zero. What about the field on ${there}?`,
            right: ["It points out at some places and in at others", "The total is zero because plus and minus cancel in the sum. At a single place the two arrows do not cancel."],
            wrong: [["It is zero everywhere, because the flow is zero", "A sum can be zero though its parts are not. Near the plus bead the field comes out, near the minus bead it goes in.", "flow-is-field"], ["It is the same everywhere, because the charge inside is zero", "Nothing makes the places alike. One is close to the plus bead, another close to the minus bead.", "flow-is-field"]],
            solution: [`The charge inside is ${q} − ${q} = 0, so the total flow is zero.`, "But at a place near the plus bead the push of that bead is stronger, and the field points outward.", "Near the minus bead it points inward. The two parts of the flow cancel, the field does not."],
            sense: "Most molecules are like this: neutral as a whole, and yet surrounded by a field. The next lesson is about it.",
            because: "Hold a third bead, a plus one, outside near the plus bead. It is pushed away more strongly by the near one than it is pulled by the far one. So there must be a field.",
          };
        },
        (r) => {
          const lean = r.pick(["a little toward its left end", "a little toward its right end"]), [wire, it] = r.pick([["A very long straight wire", "wire"], ["A very long straight pipe", "pipe"], ["An endless straight thread", "thread"]] as const);
          return {
            question: `${wire} is evenly charged. Somebody claims that its field leans ${lean} everywhere. How can you show without any calculation that this is wrong?`,
            right: ["Turn it end for end: it looks the same, the lean does not", "The same charge would have to make two different fields. That cannot be, so there is no lean."],
            wrong: [[`Use the law of Gauss: it forbids any field along the ${it}`, "The flow through a can does not notice a lean: what goes in at one end comes out at the other. The symmetry is what forbids it.", "flow-is-field"], ["You cannot: it takes somebody who measures the field", "Measuring is always good. But here thinking is enough, for it looks the same from both ends.", "part-left-out"]],
            solution: [`Ask what you can do to the ${it} without anybody noticing.`, "Turning it end for end is such a move, because it is the same everywhere.", `A lean would turn around with it. But a ${it} that looks unchanged must make an unchanged field.`, "Only a field without any lean fits both."],
            sense: "At the end of a short rod this does not work, and there the field really leans.",
            because: "Each bit to the left of your place has a partner equally far to the right. Their pushes along the wire are opposite and cancel, pair by pair.",
          };
        },
        (r) => {
          const q = r.int(3, 12), f = r.pick([3, 5, 8]);
          return {
            question: `A bead with ${q} billionths of a coulomb sits near one corner inside a cube-shaped box. What is certain about the flow through the six sides?`,
            right: ["Only their sum: it is the charge over ε₀", "The sides are at different distances and are seen under different angles, so they get different shares."],
            wrong: [["Each side gets a sixth of the charge over ε₀", "That would be so if the bead sat in the exact middle, where all six sides are alike.", "flow-is-field"], ["The sides far from the bead get nothing", "The lines go out from the bead to all sides, so also to the far ones. They get less, but not nothing.", "part-left-out"]],
            solution: ["The box is closed and the bead is inside. So the six flows together make the charge over ε₀.", "The bead sees the three near sides under wide angles and the far ones under narrow angles.", "So the shares are different, and the law alone does not tell them."],
            sense: `Move the bead ${f} cm toward the middle, and the shares get more alike while the sum stays.`,
            because: "Count lines. All lines from the bead end up at one of the sides, so the sum is fixed. But most of them hit what is near and large.",
          };
        },
      ],
      3: [
        (r) => {
          const [a, b] = r.pick([["two evenly charged balls close together", "each ball"], ["a charged ball next to a long charged wire", "the ball and the wire"], ["a long charged wire in front of a wide charged sheet", "the wire and the sheet"]] as const);
          return {
            question: `You look at ${a}. The charges stay fixed in place. Together they have no symmetry that helps. Can Gauss's law still give you the field at a point?`,
            right: ["Yes, use it for each part alone and add the arrows", "Alone, each part has its symmetry. And the fields of fixed charges add as arrows."],
            wrong: [["No, the law is of use only if the whole thing has symmetry", "The pair as a whole has none, that is true. But nobody forces you to treat the pair as one thing.", "part-left-out"], ["Yes, draw a surface around both and divide by its area", "On such a surface the places are not alike, so an even sharing would be wrong.", "flow-is-field"]],
            solution: ["The pair as a whole has no useful symmetry.", `But the field is a sum: what ${b} would make alone, added as arrows.`, "For each part alone a fitting surface exists, and the law gives its field in two lines.", "Then add the arrows at your point, with their directions."],
            sense: "It works only if the charges do not move. In metal they would shift when the other thing comes near.",
            because: "Superposition is a fact of its own: the push of one charge does not change when others are around. So the parts may be worked out one by one.",
          };
        },
        (r) => {
          const R = r.pick([10, 12, 15]), [what, part] = r.pick([["Someone saws it in half and takes one half away", "the half that is left"], ["Someone cuts off its upper third", "the lower part"]] as const);
          return {
            question: `Inside a hollow plastic ball of ${R} cm, evenly charged all over its skin, there is no field. ${what}. The charge on ${part} stays where it is. What about the field at the place that was the center?`,
            right: ["Now there is a field, though no charge is near that place", "Before, each bit of the skin was balanced by the bit across from it. Now many partners are missing."],
            wrong: [["Still zero, because a surface around that place holds no charge", "The flow through that surface is zero, that is right. But without the symmetry the field can go in on one side and out on the other.", "flow-is-field"], ["Still zero, because that is a law for hollow things", "It is a law for a whole ball charged evenly. It came from the balance between opposite walls.", "flow-is-field"]],
            solution: ["The zero came from two facts: no charge inside a small globe, and the same field all over it by symmetry.", "The first fact still holds. The second is gone.", `The pushes of ${part} now have nothing across from them, so they add up. If the ball is plus, the field points away from ${part}.`],
            sense: "A charge at that place would be pushed toward the open side, if the signs are alike.",
            because: `Think of the missing part put back. Whole ball: zero. So the field of ${part} is just opposite to that of the missing part, and that one is surely not zero.`,
          };
        },
        (r) => {
          const law = r.pick(["1/r³", "1/r"]), who = r.pick(PEOPLE);
          return {
            question: `${who} imagines a world in which the push of a point charge falls off as ${law}. Would the flow out of a closed surface still tell the charge inside?`,
            right: ["No, the flow would change with the size of the surface", "Area times field must not change with the distance. That works only if the field falls exactly as the area grows."],
            wrong: [["Yes, because every line that starts inside has to come out", "Drawing lines without ends is only allowed because the field goes as 1/r². With another power, lines would have to begin or stop on the way.", "part-left-out"], ["Yes, if the surface is a ball", "Not even then. For a ball twice as large the area is four times as large, but the field would not be four times weaker.", "flow-is-field"]],
            solution: ["Take a ball of radius r around the charge. Its area goes as r².", `With a field that goes as ${law}, area times field goes as ${law === "1/r³" ? "r² / r³ = 1/r. It would get less and less" : "r² / r = r. It would get more and more"} with the distance.`, "So the flow would depend on the surface, and could not tell the charge inside.", "Only 1/r² makes the two cancel."],
            sense: "That is why a test of this law is a test of the inverse square, to a precision that no force measurement reaches.",
            because: "Take two balls around the same charge, one inside the other. In between there is no charge, but with such a law the two flows would differ, as if the empty space made some.",
          };
        },
      ],
    }),
  },
  {
    id: "inside-a-ball", name: "Inside and outside a ball of charge",
    spot: "A ball filled evenly with charge, a hollow one or a thick shell, and the field at some distance from the center.",
    teach: [
      "Think of an onion with a little charge in every layer. You sit somewhere inside it. The layers farther out than you surround you on all sides, and their pushes cancel exactly. The layers closer in push as if they were all gathered at the center. So for the field only one thing matters: how much charge is closer to the center than you are.",
      "Go halfway out. The part of the ball closer in than you has half the radius, so an eighth of the volume and an eighth of the charge. On the other hand you are twice as near to the center, which counts four times. An eighth times four is a half. So halfway out there is half of the field that there is at the skin.",
      "It is always so: at a third of the way a third, at the center nothing. And from the skin outward it goes down again, now with the square of the distance. The field is strongest at the skin.",
    ],
    see: {
      demo: { plot: "sphere" },
      guess: "Set the radius of the ball to 2. How high is the curve for the filled ball at distance 1, and how high at distance 4? Guess both, then read them off.",
      saw: "At 1, halfway to the skin, it is a half. At 4, twice as far out as the skin, it is a quarter. Inside the field goes evenly, outside with the square. For the hollow ball the inside is zero, and outside the two curves are one.",
    },
    plan: [
      "Compare your distance with the radius: are you inside or outside?",
      "Outside: all the charge counts, as if at the center. The field goes as 1/r².",
      "Inside an evenly filled ball: only the charge closer in counts, and the field goes in step with r.",
      "For a hollow ball or a thick shell, first work out how much charge is closer in than you are.",
      "Check with the skin: there both rules must give the same.",
    ],
    say: {
      ask: "Dig a hole to the center of an evenly charged ball. Why does the field get weaker on the way down, though you come closer to the charge?",
      points: ["You also leave charge behind above you", "Layers farther out than you cancel their own pushes", "The charge that is left below shrinks faster than the distance helps", "At the center nothing is left, and the field is zero"],
      model: "On the way down I do get closer to the middle, which makes the field stronger. But more and more of the charge is then farther out than I am, and such layers cancel their own pushes. The part that still counts shrinks with the third power of the distance, while coming closer helps only with the square. So all in all the field falls evenly, and at the center it is zero.",
    },
    step: "Inside a ball",
    before: { lesson: "electrostatics", what: "the field outside a charged ball, as if all of it sat at the center" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const R = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), k = r.pick([2, 3, 4, 5]), inside = r.chance(0.6), d = inside ? R / k : R * k, E0s = r.pick([300, 400, 600, 900, 1200, 1800, 3600, 4500, 7200, 9000]) * (inside ? 1 : 10), E = inside ? E0s / k : E0s / (k * k), name = r.pick(["A ball of light foam", "A ball of loose cotton wool", "A round cloud of charged dust", "A round cloud of charged droplets"]);
        if (!Number.isInteger(d * 2)) return null;
        return {
          question: `${name} with a radius of ${cm(R)} is filled evenly with charge. At its surface the field is ${num(E0s)} V/m. How strong is it ${cm(d)} from the center?`,
          right: { value: E, why: inside ? `Inside, the field grows in step with the distance. ${num(d)} cm is 1/${k} of ${R} cm, so ${num(E0s)} / ${k} = ${num(E)} V/m.` : `Outside, the ball acts like a point. ${k} times as far from the center, the field is ${k * k} times weaker: ${num(E)} V/m.` },
          wrong: inside
            ? [
              { value: E0s * k * k, why: "You used the rule for the outside. In here most of the charge lies farther out than you, and it does not count.", mistake: "outer-layers", work: [`${num(E0s)} × ${k}² = ${num(E0s * k * k)}`] },
              { value: E0s / (k * k), why: "You let it fall with the square on the way in. Inside, the charge that counts and the area shrink together, and only one power is left.", mistake: "square-for-all", work: [`${num(E0s)} / ${k}² = ${num(E0s / (k * k))}`] },
              { value: E0s / k ** 3, why: `1/${k ** 3} is the share of the charge that is closer in. But you are also closer to it, and that counts ${k * k} times.`, mistake: "stopped-early", work: [`${num(E0s)} / ${k}³ = ${num(E0s / k ** 3)}`] },
            ]
            : [
              { value: E0s / k, why: "You let it fall in step with the distance. Outside, the ball acts like a point charge, so take the square.", mistake: "grows-evenly", work: [`${num(E0s)} / ${k} = ${num(E0s / k)}`] },
              { value: E0s * k, why: "You used the rule for the inside. Out here no charge is added any more, and the flow only gets thinner.", mistake: "upside-down", work: [`${num(E0s)} × ${k} = ${num(E0s * k)}`] },
              { value: E0s / (k - 1) ** 2, why: "You counted the distance from the skin. It counts from the center.", mistake: "part-left-out", work: [`${num(d)} − ${R} = ${num(d - R)} cm`, `${num(E0s)} / ${k - 1}² = ${num(E0s / (k - 1) ** 2)}`] },
            ],
          typed: { unit: "V/m", hint: `Is ${cm(d)} inside the ball or outside? Inside the field grows in step with the distance, outside it falls with the square.` },
          solution: inside
            ? [`The place is inside the ball. Only the charge closer in than ${cm(d)} counts.`, "That charge grows with the volume, r³, and the area it has to cross with r². So the field goes as r³ / r² = r.", `${num(d)} cm is 1/${k} of the radius, so the field is 1/${k} of that at the skin: ${num(E)} V/m.`]
            : ["The place is outside the ball, where the ball acts like a point charge at its center.", `It is ${k} times as far from the center as the skin, so the field is ${k}² = ${k * k} times weaker.`, `${num(E0s)} / ${k * k} = ${num(E)} V/m.`],
          sense: "The field is strongest right at the skin. Everywhere else, inside and outside, it is weaker.",
          proof: () => (E0s * ballPush(1e-9, R / 100, d / 100)) / ballPush(1e-9, R / 100, R / 100),
        };
      }
      if (level === 2) {
        const R = r.pick([4, 5, 6, 8, 10, 12, 15, 20]);
        if (r.chance(0.5)) {
          const out = r.chance(0.6), m = r.pick([2, 3, 4, 5, 9, 10]), root = Math.sqrt(m), Es = r.pick([600, 900, 1800, 3600, 7200]) * 10, value = out ? R * root : R / m;
          return {
            question: `A ball with a radius of ${cm(R)} is filled evenly with charge, and the field at its surface is ${num(Es)} V/m. There is one place inside and one outside at which the field is ${num(Es / m)} V/m. How far from the center is the one ${out ? "outside" : "inside"}?`,
            right: { value, why: out ? `Outside the field goes as 1/r². To be ${m} times weaker, r must be √${m} = ${num(root)} times the radius: ${num(value)} cm.` : `Inside the field goes in step with r. To be ${m} times weaker, r must be 1/${m} of the radius: ${num(value)} cm.` },
            wrong: out
              ? [
                { value: R * m, why: `You let the distance grow in step. At ${m} times the radius the field would be ${m * m} times weaker.`, mistake: "grows-evenly", work: [`${R} × ${m} = ${num(R * m)} cm`] },
                { value: R / m, why: "That is the place inside the ball.", mistake: "stopped-early", work: [`${R} / ${m} = ${num(R / m)} cm`] },
                { value: R * root - R, why: "That is how far it is from the skin. The question counts from the center.", mistake: "stopped-early", work: [`${num(R * root, 4)} − ${R} = ${num(R * root - R)} cm`] },
              ]
              : [
                { value: R / root, why: "You took a root, as for the outside. Inside, the field goes in step with the distance.", mistake: "square-for-all", work: [`${R} / √${m} = ${num(R / root)} cm`] },
                { value: R * root, why: "That is the place outside the ball.", mistake: "stopped-early", work: [`${R} × √${m} = ${num(R * root)} cm`] },
                { value: R - R / m, why: "That is how deep it lies under the skin. The question counts from the center.", mistake: "stopped-early", work: [`${R} − ${num(R / m)} = ${num(R - R / m)} cm`] },
              ],
            typed: { unit: "cm", hint: out ? "Outside, the field goes as 1/r². What must r do for the field to get so many times weaker?" : "Inside, the field goes in step with r." },
            solution: [`The field has to be ${num(Es)} / ${num(Es / m)} = ${m} times weaker than at the skin.`, out ? `Outside, the ball acts like a point, and the field goes as 1/r². So r² must be ${m} times R², and r is √${m} = ${num(root)} times R.` : `Inside, the field goes in step with r, from zero at the center to its largest value at the skin. So r must be 1/${m} of R.`, `r = ${num(value)} cm.`],
            sense: `The other place lies ${out ? "inside" : "outside"}, ${num(out ? R / m : R * root)} cm from the center.`,
            proof: () => { const top = ballPush(1e-9, R / 100, R / 100); return solve((x) => ballPush(1e-9, R / 100, x / 100) / top - 1 / m, out ? R * 1.001 : R * 0.001, out ? R * 20 : R * 0.999); },
          };
        }
        const rho = r.pick([1, 2, 3, 5, 6, 8, 10, 15]), d = r.int(1, R - 1), E = (rho * 1e-6 * d) / 100 / (3 * E0), name = r.pick(["A big ball of light foam", "A ball of loose cotton wool", "A round cloud of charged dust"]);
        if (E > 1e6 || E < 100) return null;
        return {
          question: `${name} with a radius of ${cm(R)} holds ${num(rho)} ${rho === 1 ? "millionth" : "millionths"} of a coulomb in every cubic meter, evenly. How strong is the field ${cm(d)} from its center? Use ε₀ = ${EPS}.`,
          right: { value: E, why: `Inside, E = ρ r / (3 ε₀) = ${num(rho * 1e-6)} × ${num(d / 100)} / (3 × ${EPS}) = ${num(E)} V/m. The radius of the ball does not come in.` },
          wrong: [
            { value: (E * R) / d, why: "You used the radius of the ball. That gives the field at its skin. The place is farther in.", mistake: "outer-layers", work: [`${num(rho * 1e-6)} × ${num(R / 100)} / (3 × ${EPS}) = ${num((E * R) / d)}`] },
            { value: E * 100, why: `The ${d} cm went in as ${d === 1 ? "it" : "they"} stood there. The constants are made for meters.`, mistake: "powers-of-ten", work: [`${num(rho * 1e-6)} × ${d} / (3 × ${EPS}) = ${num(E * 100)}`] },
            { value: E * 3, why: "The 3 was left out. It comes from the volume of a ball, (4/3) π r³, divided by its area 4 π r².", mistake: "part-left-out", work: [`${num(rho * 1e-6)} × ${num(d / 100)} / (${EPS}) = ${num(E * 3)}`] },
          ],
          typed: { unit: "V/m", hint: "Draw a globe through the place. How much charge is in it? What is its area?" },
          solution: [`Draw a globe with a radius of r = ${num(d / 100)} m. Its volume is (4/3) π r³, so it holds ρ × (4/3) π r³.`, "The flow through its skin is E × 4 π r². Set it equal to the charge over ε₀.", "The 4 π and r² cancel, and E = ρ r / (3 ε₀) is left.", `E = ${num(rho * 1e-6)} × ${num(d / 100)} / (3 × ${EPS}) = ${num(E)} V/m.`],
          sense: `At the skin, ${cm(R)} out, it is ${num((E * R) / d)} V/m, the largest value anywhere.`,
          proof: () => ballPush(rho * 1e-6 * (4 / 3) * Math.PI * (R / 100) ** 3, R / 100, d / 100),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const b = r.pick([6, 8, 10, 12, 15, 20]), a = b * r.pick([0.25, 0.5, 0.5, 0.6, 0.75]), d = round(a + (b - a) * r.pick([0.25, 0.5, 0.75]), 4), q = r.pick([5, 8, 10, 12, 15, 20, 30, 40]), share = (d ** 3 - a ** 3) / (b ** 3 - a ** 3), E = (9 * q * share) / (d / 100) ** 2;
        if (!Number.isInteger(a * 2) || !Number.isInteger(d * 4) || (9 * q) / (b / 100) ** 2 > 2.5e6) return null;
        return {
          question: `A thick hollow ball of light foam reaches from ${cm(a)} to ${cm(b)} from its center. ${capital(bil(q))} are spread evenly through the foam, and the hollow is empty. How strong is the field in the foam, ${cm(d)} from the center? Use k = 9 × 10⁹.`,
          right: { value: E, why: `Only the foam between ${num(a)} and ${num(d)} cm counts: (${num(d)}³ − ${num(a)}³) / (${b}³ − ${num(a)}³) = ${num(share)} of the charge. Then 9 × ${num(q * share)} / ${num(d / 100)}² = ${num(E)} V/m.` },
          wrong: [
            { value: (9 * q) / (d / 100) ** 2, why: `You counted all the charge. The foam farther out than ${cm(d)} does not count here.`, mistake: "outer-layers", work: [`9 × ${num(q)} / ${num(d / 100)}² = ${num((9 * q) / (d / 100) ** 2)}`] },
            { value: (9 * q * (d / b) ** 3) / (d / 100) ** 2, why: "You used the share for a ball that is filled to the center. But the middle is empty here.", mistake: "part-left-out", work: [`(${num(d)} / ${b})³ = ${num((d / b) ** 3)}`, `9 × ${num(q * (d / b) ** 3)} / ${num(d / 100)}² = ${num((9 * q * (d / b) ** 3) / (d / 100) ** 2)}`] },
            { value: (9 * q * (d - a)) / (b - a) / (d / 100) ** 2, why: "You shared out the charge by the thickness. It fills a volume, and the outer layers hold more than the inner ones.", mistake: "grows-evenly", work: [`${num(d - a)} / ${num(b - a)} = ${num((d - a) / (b - a))}`, `9 × ${num((q * (d - a)) / (b - a))} / ${num(d / 100)}² = ${num((9 * q * (d - a)) / (b - a) / (d / 100) ** 2)}`] },
          ],
          typed: { unit: "V/m", hint: `Draw a globe of ${cm(d)}. Which part of the foam is inside it? Compare volumes: (4/3) π cancels.` },
          solution: [
            `Draw a globe of ${cm(d)} around the center. Inside it lies the foam between ${num(a)} and ${num(d)} cm.`,
            `Volumes go with the third power: ${num(d)}³ − ${num(a)}³ = ${num(d ** 3 - a ** 3)} for this part, and ${b}³ − ${num(a)}³ = ${num(b ** 3 - a ** 3)} for all the foam.`,
            `So it holds ${num(d ** 3 - a ** 3)} / ${num(b ** 3 - a ** 3)} = ${num(share)} of the charge, ${amount(q * share, "billionth")} of a coulomb.`,
            `E = 9 × 10⁹ × ${nano(q * share)} / ${num(d / 100)}² = ${num(E)} V/m.`,
          ],
          sense: `At the inner wall the field is zero, at the outer skin ${num((9 * q) / (b / 100) ** 2)} V/m. This place lies between, so the value must too.`,
          // Another way: a full ball of the same stuff, with a ball of the opposite charge put into the hollow.
          proof: () => { const rho = (q * 1e-9) / (b ** 3 - a ** 3); return ballPush(rho * b ** 3, b / 100, d / 100) - ballPush(rho * a ** 3, a / 100, d / 100); },
        };
      }
      if (kind === 1) {
        const n = r.pick([1.5, 1.8, 2.2, 2.5, 3]), times = r.pick([2, 3, 4, 5, 9]), ratio = times ** (n - 2), near = r.pick([2, 3, 4, 5]), wins = n > 2, value = wins ? ratio : 1 / ratio;
        if (value < 1.1) return null;
        return {
          question: `Imagine that the push between charges fell off as the distance to the power ${num(n)}, not 2. You are inside an evenly charged hollow ball, ${cm(near)} from one wall and ${cm(near * times)} from the wall across. A narrow cone from you cuts a patch out of each wall. How many times stronger is the push of the ${wins ? "near" : "far"} patch than that of the other one?`,
          right: { value, why: `The far patch has ${times}² = ${times * times} times the charge, and each bit of it pushes ${num(times ** n)} times more weakly. ${wins ? `${num(times ** n)} / ${times * times}` : `${times * times} / ${num(times ** n)}`} = ${num(value)}.` },
          wrong: [
            { value: times ** n, why: "That is only how much more weakly each far bit pushes. The far patch is also larger, because the cone has opened wider there.", mistake: "part-left-out", work: [`${num(times ** n)} times by distance alone`] },
            { value: times * times, why: "That is only how much larger the far patch is. You still have to count how much weaker each of its bits pushes.", mistake: "part-left-out", work: [`${times}² = ${times * times}`] },
            ...(wins ? [{ value: value * times, why: "You let the patch grow in step with the distance. It grows in width and in height, so with the square.", mistake: "grows-evenly", work: [`${num(times ** n)} / ${times} = ${num(times ** (n - 1))}`] }] : []),
          ],
          typed: { unit: "times", hint: "Two things compete. How much larger is the far patch? And how much more weakly does each bit of it push?" },
          solution: [
            `The far wall is ${times} times as far away. There the cone is ${times} times as wide and ${times} times as high, so it cuts out ${times * times} times as much charge.`,
            `Each bit of the far patch pushes more weakly, by ${times} to the power ${num(n)}, which is ${num(times ** n)}.`,
            `Together: ${wins ? `the near patch wins by ${num(times ** n)} / ${times * times}` : `the far patch wins by ${times * times} / ${num(times ** n)}`} = ${num(value)}.`,
            `With the power 2 both numbers would be ${times * times}, and the patches would balance exactly.`,
          ],
          sense: "So any other power leaves a field inside a hollow ball. Nobody has ever found one, and that is the best test of the square.",
          // Another way: cut two real patches out of the ball with the same thin cone, and add up their bits.
          proof: () => { const patch = (d: number) => area((s) => (2 * Math.PI * s) / Math.hypot(d, s) ** n, 0, 0.01 * d, 200); return wins ? patch(1) / patch(times) : patch(times) / patch(1); },
        };
      }
      const pm = r.pick([80, 90, 100, 110, 120, 130, 140, 150]), Z = r.pick([1, 1, 2]), R = pm * 1e-12, m = 9.1e-31, w2 = (K * Z * e * e) / (m * R ** 3), f = Math.sqrt(w2) / (2 * Math.PI), f15 = f / 1e15;
      return {
        question: `In Thomson's old picture an atom is a soft ball of plus charge, ${Z === 1 ? "1.6" : "3.2"} × 10⁻¹⁹ C spread evenly through a radius of ${num(pm / 100)} × 10⁻¹⁰ m. ${Z === 1 ? "An electron" : "Only one electron is left in it. It"} rests at the center and is nudged. How many times does it swing to and fro in each second, in units of 10¹⁵? An electron has 1.6 × 10⁻¹⁹ C and 9.1 × 10⁻³¹ kg.`,
        right: { value: f15, why: `The pull is k q Q r / R³, like a spring with the stiffness ${num(m * w2)} N/m. So f = √(stiffness / m) / (2 π) = ${num(f)} per second.` },
        wrong: [
          { value: f15 * 2 * Math.PI, why: "That is ω, the angle in each second. One full swing is 2 π of it.", mistake: "stopped-early", work: [`ω = √(${num(m * w2)} / ${per(m)}) = ${num(Math.sqrt(w2))}`] },
          { value: (Math.sqrt((K * Z * e * e) / (m * R ** 2)) / (2 * Math.PI)) / 1e15, why: "You used the pull at the skin, k q Q / R², as the stiffness. The stiffness is pull for each meter, so there is one more R below the line.", mistake: "upside-down", work: [`k q Q / R² = ${num((K * Z * e * e) / (R * R))} N`, `√(${num((K * Z * e * e) / (R * R))} / ${per(m)}) / 6.28 = ${num(Math.sqrt((K * Z * e * e) / (m * R ** 2)) / (2 * Math.PI))}`] },
          ...(Z === 2 ? [{ value: f15 / Math.SQRT2, why: "You gave the ball the charge of one electron. Here it has twice as much.", mistake: "part-left-out", work: ["Q = 1.6 × 10⁻¹⁹ C", `so ${num(f / Math.SQRT2)} per second`] }] : []),
        ],
        typed: { unit: "× 10¹⁵ per second", hint: "Inside the ball the pull goes in step with the distance, like a spring. How large is the pull for each meter?" },
        solution: [
          "Inside an evenly filled ball the field is k Q r / R³. So the pull on the electron is k q Q r / R³, back toward the center.",
          "That is the rule of a spring: twice as far, twice the pull. The stiffness is everything that stands beside r.",
          `Stiffness = 9 × 10⁹ × 1.6 × 10⁻¹⁹ × ${Z === 1 ? "1.6" : "3.2"} × 10⁻¹⁹ / (${num(R)})³ = ${num(m * w2)} N/m.`,
          `A mass on a spring swings f = √(stiffness / m) / (2 π) times each second: √(${num(m * w2)} / ${per(m)}) / 6.28 = ${num(f)}.`,
        ],
        sense: `Light that swings ${num(f15, 2)} × 10¹⁵ times a second is ultraviolet, and hydrogen and helium really do take in light of about this kind. The picture was wrong, but its rhythm was a good guess.`,
        proof: () => { const T = 1 / f; const b = moving({ x: 1e-12 }, (q) => [(-K * Z * e * e * q.x) / R ** 3 / m, 0], (q) => q.x <= 0, T / 4000); return 1 / (4 * b.t) / 1e15; },
      };
    },
  },
  {
    id: "no-trap", name: "No charge can rest in empty space", concept: true,
    spot: "Something charged is to float or to stay put between other charges, and the question is whether it does and which way it escapes.",
    teach: [
      "Imagine six walls around a small empty box in space, and think of field lines as water that never piles up. If water comes in through two of the walls, it must leave through the others. It cannot come in through all six, or the box would have to swallow it.",
      "Now put a plus charge into the box. Where the field comes in, it pushes the charge back to the middle. Where the field goes out, it pushes the charge out. As the field cannot come in from everywhere, there is always at least one way out. With numbers: let a step of 1 mm to the right be answered by a push of 4 back, and a step forward by a push of 3 back. Then a step upward is answered by a push of 7 away. The three together always make zero.",
      "Only one thing changes this: charge of the opposite sign in the box itself, which swallows the lines. Or something that is not a field standing still: a rod, a machine that watches and steers, a field that flips quickly, or motion, as with the planets.",
    ],
    see: {
      demo: { plot: "notrap" },
      guess: "At strength 0 read the curves at distance 0.5: the one toward the first pair goes up, the one straight across goes down. Now set the strength to 2. Will all the curves go up at last?",
      saw: "They change places. Toward the first pair the curve now goes down, by about 0.2, and straight across it goes up, by about 0.7. The slanted curve goes down at every setting. Whatever you add to close one way opens another.",
    },
    plan: [
      "First the balance: do all pushes cancel at that spot?",
      "Then nudge it in three directions, one after the other. Toward which side does the push point then?",
      "What is held in along some directions must be let go along another, by just as much in total.",
      "Before you say that it can never work, look for a loophole: opposite charge in the same place, a rod, motion, a machine, a field that changes.",
    ],
    say: {
      ask: "Why can nobody make a charged bead float with fixed charges, however cleverly they are arranged?",
      points: ["To stay, it would have to be pushed back from every side", "Then the field would come in all around the spot and go out nowhere", "The spot is empty, so as much must go out as comes in", "So there is always a direction in which it escapes"],
      model: "To stay put, the bead must be pushed back whichever way it strays. So all around that spot the field would have to point inward. But the spot is empty space, and there as much field has to go out as comes in. So if the field comes in from some sides, it goes out at others, and there the bead is pushed away. You can move the leak to another place, but you cannot close it.",
    },
    step: "What the spot would have to be like",
    before: { lesson: "conservative-forces", what: "valleys and hills of energy, and why things come to rest at the bottom" },
    make: (r, level): Made | null => {
      if (level === 1 || r.chance(0.7)) return floating(r, level);
      const a = r.int(1, 6), unit = `${a === 1 && level === 2 ? "millionth" : "millionths"} of a newton for each millimeter`;
      if (level === 2) {
        const b = r.int(1, 8), out = a + b, away = (n: number) => `It is pushed away with ${n} for each millimeter`;
        return {
          question: `A charged bead is balanced at a spot between fixed charges. Nudge it to the right or left, and it is pushed back with ${a} ${unit}. Nudge it forward or backward, and it is pushed back with ${b}. What happens if you nudge it up or down?`,
          right: { text: away(out), value: out, why: `Back and away always add up to zero: ${a} back and ${b} back need ${out} away.` },
          wrong: [
            { text: "It is pushed back there too, so it is trapped", value: -out, why: "Then the field would come in from all six sides and go out nowhere. In empty space that cannot be.", mistake: "one-direction", work: ["Two directions hold, so the third will hold as well."] },
            ...(a === b ? [] : [{ text: away(Math.abs(a - b)), value: Math.abs(a - b), why: "Both of the others hold the bead, so they work together. The way out has to make up for their sum.", mistake: "sign-dropped", work: [`${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)}`] }]),
            { text: "Nothing, because all forces are balanced", value: 0, why: "They are balanced only at the exact spot. One step away they are not.", mistake: "balanced-is-steady" },
          ],
          solution: ["Draw a tiny box around the spot. Apart from the bead it is empty, so as much field goes out of it as comes in.", "Along the first two directions the field comes in, and it grows with the step just as the push does.", `So through top and bottom as much must go out: ${a} + ${b} = ${out} for each millimeter.`],
          sense: "Move the outer charges so that they hold it better in two directions, and the third gets worse by just as much.",
          proof: () => -thirdAnswer(a, b),
        };
      }
      const c = r.int(3, 9), y = c - a;
      if (y === 0) return null;
      return {
        question: `A charged bead is balanced between fixed charges. If you move it up, it is pushed away with ${c} ${unit}. If you move it to the right, it is pushed back with ${a}. And if you move it forward? Write a push back as plus and a push away as minus.`,
        right: { value: y, why: `With back as plus, the three answers add up to zero: ${a} − ${c} ${y < 0 ? "−" : "+"} ${Math.abs(y)} = 0.` },
        wrong: [
          { value: -y, why: `The size is right. But ${a} back and ${c} away leave ${Math.abs(y)} too ${y > 0 ? "much away, so the third must be a push back" : "much back, so the third must be a push away"}.`, mistake: "sign-dropped", work: [`${a} − ${c} = ${num(-y)}`] },
          { value: a + c, why: "You added the two pushes. One points back and one away, so they count against each other.", mistake: "sign-dropped", work: [`${a} + ${c} = ${a + c}`] },
          { value: a, why: "To the side and forward need not be alike. Only the sum of all three is fixed.", mistake: "one-direction", work: [`As to the right, so forward: ${a}`] },
        ],
        typed: { unit: "µN per mm", hint: "In empty space the three answers add up to zero, with back as plus and away as minus." },
        solution: ["Draw a tiny box around the bead. As much field goes out of it as comes in.", `So the three answers add up to zero. With back as plus: ${a} − ${c} + (forward) = 0.`, `Forward = ${c} − ${a} = ${num(y)}. ${y > 0 ? "It is pushed back." : "So here too it is pushed away."}`],
        sense: "However the numbers come out, at least one of the three is always a push away.",
        proof: () => thirdAnswer(a, -c),
      };
    },
  },
  {
    id: "why-atoms-stand", name: "What an atom is made of, and why it does not fall in",
    spot: "Plus charge in a large soft ball or in a tiny center, fast particles that bounce back, or the size at which an atom has the least energy.",
    teach: [
      "Somebody has hidden something in a bale of hay and you may not look inside. So you shoot peas at it. If they all go through a little slower, it is hay all the way. If now and then one comes straight back, there is a cannonball in it. The peas in the gold leaf were fast helium nuclei, and a few of them came back.",
      "How hard could a soft ball of charge push? A gold atom has 79 plus charges and a radius of about 1.4 × 10⁻¹⁰ m. Spread through all that space, they make about 800 volts at its skin and half as much again at its center. The particles had been given energy as if by millions of volts. For them that is a molehill. Put the same charge into a ball twenty thousand times smaller, and the hill is twenty thousand times as high: 16 million volts. Off that one they bounce.",
      "Then why does the electron not fall into this center? Because confining it costs energy of motion. Half the size means twice the momentum and four times this energy. The electric energy that you win only doubles. So there is a size at which going smaller costs more than it brings, and there the atom stays.",
    ],
    see: {
      demo: { plot: "atomsize" },
      guess: "Set the size to 0.053 nm and note the three energies. Now squeeze the atom to about half, 0.026 nm. Guess first what the total will be: deeper, because the electron is closer, or not?",
      saw: "At 0.053 nm the total is −13.6 eV. At 0.026 nm the electric energy has doubled to about −55 eV, but the energy of motion has gone from 13.6 to about 56 eV. The total is a little above zero. Squeezing did not pay.",
    },
    plan: [
      "For a push or a voltage ask how small the ball is that holds the charge: voltage goes as Q/r, the field at the skin as Q/r².",
      "Compare the hill in volts with the energy of the particle, as if from volts.",
      "For the size of an atom write down two energies: motion goes as 1/size², electric as −1/size.",
      "Add them. The atom sits where the sum is lowest, where a small change of size changes nothing.",
    ],
    say: {
      ask: "Most particles went straight through the gold leaf. Why was it the few that bounced back that mattered?",
      points: ["A soft ball of charge could turn none of these fast particles around", "To throw one back takes an enormous field", "Such a field exists only close to a lot of charge in a tiny space", "It is rare because the target is so small"],
      model: "If the plus charge were spread through the whole atom, it could not turn even one of these fast particles around. So a single one that comes back proves that somewhere there is a very strong field. That needs all the charge in a tiny space, and something heavy to hold it. That only a few came back tells how small the thing is: most particles never come near it.",
    },
    step: "So what holds an atom together?",
    before: { lesson: "electromagnetism", what: "why matter does not collapse" },
    make: (r, level): Made | null => {
      /** Plus charges, radius of the atom in 10⁻¹⁰ m, radius of the nucleus in 10⁻¹⁵ m. */
      const METALS = [["gold", 79, 1.44, 7], ["silver", 47, 1.44, 5.7], ["copper", 29, 1.28, 4.8], ["platinum", 78, 1.39, 7], ["aluminum", 13, 1.43, 3.6]] as const;
      const [metal, Z, big, small] = r.pick(METALS), atom = `${metal === "aluminum" ? "an" : "a"} ${metal} atom`;
      if (level === 1) {
        if (r.chance(0.35)) {
          const soft = r.chance(0.5), MV = r.pick([1, 1.5, 2, 2.5, 3, 3.5, 4]), R = soft ? big * 1e-10 : small * 1e-15, skin = (KQ * Z) / R, top = soft ? 1.5 * skin : skin, who = r.pick(PEOPLE);
          const through = "It flies through, and in the middle it is hardly slower", back = "It comes to a stop before it gets there, and flies back";
          return {
            question: `${who} shoots a plus particle straight at the center of a ball that holds the ${Z} plus charges of ${atom}. The ball is ${soft ? `soft and as large as the whole atom, with a radius of ${num(big)} × 10⁻¹⁰ m` : `as small as the nucleus of the atom, with a radius of ${num(small)} × 10⁻¹⁵ m, and stays in its place`}. The particle has been sped up by ${num(MV)} million volts. What happens to it? Each charge is 1.6 × 10⁻¹⁹ C, and k = 9 × 10⁹.`,
            right: { text: soft ? through : back, value: soft ? through : back, why: soft ? `The hill of this ball is only about ${num(top, 2)} volts high. For a particle with ${num(MV)} million volts behind it that is nothing.` : `At the skin of this ball the hill is ${num(skin / 1e6)} million volts high. The particle can climb only ${num(MV)} million, so it turns around before it gets there.` },
            wrong: soft
              ? [
                { text: "It bounces off the ball, because an atom is solid", value: "solid", why: "Nothing solid is there, only charge spread through the space of an atom. All that could stop the particle is a push, and this push is far too weak.", mistake: "atoms-are-solid", work: ["The ball is as large as an atom, and atoms are hard."] },
                { text: back, value: back, why: `Plus pushes plus, that is true. But the push has to be strong enough. This hill is ${num(top, 2)} volts high, and the particle can climb ${num(MV)} million.`, mistake: "part-left-out", work: ["Plus pushes plus away, so it turns back."] },
              ]
              : [
                { text: "It flies on until it hits the hard ball, and bounces off it", value: "solid", why: `It never touches the ball. The push alone stops it farther out, where the hill is ${num(MV)} million volts high.`, mistake: "atoms-are-solid", work: ["Only something solid can throw a particle back."] },
                { text: through, value: through, why: "The charge is the same as in a ball as large as the atom. But now one can come much closer to all of it, and that makes the hill enormous.", mistake: "part-left-out", work: ["The same charge, so the same small hill"] },
              ],
            solution: [
              "A plus particle that flies at plus charge runs uphill. It turns back only if the hill is higher than the volts that sped it up.",
              `At the skin of the ball the voltage is k Q / r = 9 × 10⁹ × ${Z} × 1.6 × 10⁻¹⁹ / ${per(R)} = ${num(skin)} V.${soft ? ` At the center it is half as much again, ${num(top)} V.` : ""}`,
              soft ? `The particle has ${num(MV * 1e6)} V behind it. So the hill takes hardly anything from it, and it flies on through the center.` : `The particle has only ${num(MV * 1e6)} V behind it. So its motion is used up outside the ball, and it flies back the way it came.`,
            ],
            sense: soft ? "On the far side it runs downhill again and gets all of its speed back." : "That is what a few of the particles in the gold leaf did. So the plus charge of an atom must sit in a place as tiny as this.",
            // Another way: add up push times way, all the way in, and compare the hill with what the particle can climb.
            proof: () => { const hill = skinVolts(Z * e, R) + (soft ? area((x) => ballPush(Z * e, R, x, 300), 0, R, 100) : 0); return hill > MV * 1e6 ? back : through; },
          };
        }
        const nucleus = r.chance(0.5), wide = nucleus ? small * r.pick([1, 1.5, 2, 3]) * 1e-15 : big * r.pick([1, 1.1, 0.9]) * 1e-10, V = (KQ * Z) / wide;
        if (r.chance(0.5)) return {
          question: `Suppose the ${Z} plus charges of ${atom} are spread evenly through a ball with a radius of ${num(wide)} m. How high is the voltage at the skin of this ball${nucleus ? ", in millions of volts" : ""}? Each charge is 1.6 × 10⁻¹⁹ C, and k = 9 × 10⁹.`,
          right: { value: nucleus ? V / 1e6 : V, why: `φ = k Q / r = 9 × 10⁹ × ${Z} × 1.6 × 10⁻¹⁹ / ${per(wide)} = ${num(V)} V.` },
          wrong: [
            { value: (nucleus ? V / 1e6 : V) / Z, why: `That is for a single plus charge. The ${metal} atom has ${Z} of them.`, mistake: "part-left-out", work: [`9 × 10⁹ × 1.6 × 10⁻¹⁹ / ${per(wide)} = ${num(V / Z)}`] },
            { value: (nucleus ? V / 1e6 : V) / wide, why: "You divided by the radius twice. That gives the field. The voltage has the radius once.", mistake: "square-for-all", work: [`k Q / r² = ${num(V / wide)}`] },
            { value: (nucleus ? V / 1e6 : V) * 1.5, why: "That is the voltage at the center. At the skin it is lower, because the field inside pushes outward.", mistake: "stopped-early", work: [`1.5 × ${num(V)} = ${num(1.5 * V)}`] },
          ],
          typed: { unit: nucleus ? "million V" : "V", hint: "At its skin a ball of charge acts like a point at its center. The voltage is k Q / r." },
          solution: [`The charge is Q = ${Z} × 1.6 × 10⁻¹⁹ = ${num(Z * e)} C.`, "At the skin the ball acts as if all of it were at the center: φ = k Q / r.", `9 × 10⁹ × ${num(Z * e)} / ${per(wide)} = ${num(V)} V.`],
          sense: nucleus ? `A particle with less than ${num(V / 1e6)} million volts behind it cannot climb this hill. It has to turn around.` : "A particle sped up by millions of volts hardly notices this. It flies straight through.",
          proof: () => skinVolts(Z * e, wide) / (nucleus ? 1e6 : 1),
        };
        const k = r.pick([2, 3, 4, 5, 10, 20, 50, 100, 1000, 10000]), what = r.chance(0.5), v = what ? k : k * k;
        return {
          question: `Take the plus charge of ${atom}, spread through a soft ball, and press the same charge into a ball with a radius ${num(k)} times smaller. How many times ${what ? "higher is the voltage" : "stronger is the field"} at its skin?`,
          right: { value: v, why: what ? `The voltage at the skin is k Q / r. A radius ${num(k)} times smaller makes it ${num(k)} times higher.` : `The field at the skin is k Q / r². A radius ${num(k)} times smaller makes it ${num(k)}² = ${num(k * k)} times stronger.` },
          wrong: [
            what ? { value: k * k, why: "That is how much stronger the field gets. The voltage has the radius only once.", mistake: "square-for-all", work: [`${num(k)}² = ${num(k * k)}`] } : { value: k, why: "That is how much higher the voltage gets. The field has the radius twice.", mistake: "grows-evenly", work: [`${num(k)} times smaller, ${num(k)} times stronger`] },
            { value: k ** 3, why: "That is how much more crowded the charge is inside. The question is about the skin.", mistake: "stopped-early", work: [`${num(k)}³ = ${num(k ** 3)}`] },
            { value: 1, why: "The charge is the same, that is true. But its skin is now much closer to all of it.", mistake: "part-left-out", work: ["Same charge, same effect"] },
          ],
          typed: { unit: "times", hint: what ? "At its skin a ball acts like a point at its center: φ = k Q / r." : "At its skin a ball acts like a point at its center: E = k Q / r²." },
          solution: ["Seen from its skin, the ball acts like a point charge at its center, and the charge is the same before and after.", what ? "The voltage there is k Q / r, with the radius once." : "The field there is k Q / r², with the radius twice.", what ? `So the voltage becomes ${num(k)} times as high.` : `So the field becomes ${num(k)} × ${num(k)} = ${num(k * k)} times as strong.`],
          sense: "The nucleus of an atom is more than ten thousand times smaller than the atom. So the same charge does far more there.",
          proof: () => { const at = (R: number) => (what ? skinVolts(1e-9, R) : ballPush(1e-9, R, R)); return at(1 / k) / at(1); },
        };
      }
      if (level === 2) {
        if (r.chance(0.3)) {
          const layers = 100 * r.int(5, 20), times = 1000 * r.int(10, 25), share = 1 / times ** 2, hits = layers * share * 1e6;
          return {
            question: `A gold leaf is ${num(layers)} layers of atoms thick, and in every layer the atoms lie side by side. The radius of a nucleus is ${num(times)} times smaller than the radius of its atom. A million fast particles are shot through the leaf. About how many of them fly straight at a nucleus?`,
            right: { value: hits, why: `A nucleus covers 1 / ${num(times)}² = ${num(share)} of the area of its atom. With ${num(layers)} layers that is ${num(layers * share)} of the leaf, so ${num(hits)} in a million.` },
            wrong: [
              { value: 1e6, why: "That would be so if atoms were solid all through. But only the nucleus stands in the way, and it is tiny.", mistake: "atoms-are-solid", work: ["Every particle meets atoms, so every one hits something."] },
              { value: (layers / times) * 1e6, why: "You compared the widths. A target counts with its area, and that goes with the square of the width.", mistake: "grows-evenly", work: [`${num(layers)} / ${num(times)} = ${num(layers / times)}`, `10⁶ × ${num(layers / times)} = ${num((layers / times) * 1e6)}`] },
              { value: share * 1e6, why: `That is for a single layer. The particles have to get through ${num(layers)} of them.`, mistake: "part-left-out", work: [`1 / ${num(times)}² = ${num(share)}`, `10⁶ × ${num(share)} = ${num(share * 1e6)}`] },
            ],
            typed: { unit: "in a million", hint: "A target counts with its area. Which share of the area of an atom does its nucleus cover? And there are many layers." },
            solution: [
              `Look at one layer from the front. A nucleus is ${num(times)} times narrower than its atom and also ${num(times)} times lower. So it covers 1 / ${num(times)}² = ${num(share)} of the atom's area.`,
              `The nuclei are so small that those of one layer hardly ever hide those of another. So ${num(layers)} layers cover ${num(layers)} × ${num(share)} = ${num(layers * share)} of the leaf.`,
              `Of a million particles, 10⁶ × ${num(layers * share)} = ${num(hits)} fly straight at a nucleus.`,
            ],
            sense: "So nearly all fly through without meeting anything. Those that are thrown back are somewhat more than these, because the push of a nucleus reaches farther than its skin.",
            // Another way: the chance to miss in every single layer, one after the other.
            proof: () => -Math.expm1(layers * Math.log1p(-share)) * 1e6,
          };
        }
        if (r.chance(0.5)) {
          const MV = r.pick([1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7.7]), Vc = (1.5 * KQ * Z) / (big * 1e-10), share = (Vc / (MV * 1e6)) * 100;
          return {
            question: `If ${atom} were a soft ball of ${Z} plus charges with a radius of ${num(big)} × 10⁻¹⁰ m, the voltage at its center would be one and a half times k Q / r. A particle has been sped up by ${num(MV)} million volts and flies right through the center. What percent of its energy does it need to get up to there? One charge is 1.6 × 10⁻¹⁹ C, and k = 9 × 10⁹.`,
            right: { value: share, why: `The hill is 1.5 × ${num(Vc / 1.5)} = ${num(Vc)} V high, and ${num(Vc)} / ${per(MV * 1e6)} = ${num(share / 100)}, which is ${num(share)} percent.` },
            wrong: [
              { value: share / 1.5, why: "You used the voltage at the skin. The hill goes on rising inside, up to one and a half times as high.", mistake: "part-left-out", work: [`k Q / r = ${num(Vc / 1.5)} V`, `${num(Vc / 1.5)} / ${per(MV * 1e6)} = ${num(share / 150)}`] },
              { value: share / 100, why: "That is the share itself. In percent it is a hundred times this number.", mistake: "powers-of-ten", work: [`${num(Vc)} / ${per(MV * 1e6)} = ${num(share / 100)}`] },
              { value: Vc, why: "That is the height of the hill in volts. Compare it with the volts of the particle.", mistake: "stopped-early", work: [`1.5 × ${num(Vc / 1.5)} = ${num(Vc)}`] },
            ],
            typed: { unit: "%", hint: "How many volts high is the hill? And how many volts did the particle get?" },
            solution: [`k Q / r = 9 × 10⁹ × ${Z} × 1.6 × 10⁻¹⁹ / (${num(big)} × 10⁻¹⁰) = ${num(Vc / 1.5)} V. That is the voltage at the skin.`, `At the center it is one and a half times as high: ${num(Vc)} V.`, `The particle got ${num(MV * 1e6)} V. The hill takes ${num(Vc)} / ${per(MV * 1e6)} = ${num(share / 100)} of that, or ${num(share)} percent.`],
            sense: "Such a hill cannot throw anything back. So when some particles did come back, the soft ball was finished.",
            proof: () => { const R = big * 1e-10, inside = area((x) => ballPush(Z * e, R, x, 300), 0, R, 100); return ((inside + skinVolts(Z * e, R)) / (MV * 1e6)) * 100; },
          };
        }
        const s = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8, 1.25, 1.5, 2, 2.5, 3, 4, 5]), motion = 13.6 / (s * s), electric = -27.2 / s, total = motion + electric, ask = r.pick(["total", "total", "motion", "electric"] as const), value = ask === "total" ? total : ask === "motion" ? motion : electric;
        const name = { total: "total energy", motion: "energy of motion", electric: "electric energy" }[ask], change = s < 1 ? `squeezed to ${num(s)} times its size` : `blown up to ${num(s)} times its size`, eV = (n: number) => `${num(n)} eV`;
        return {
          question: `In hydrogen at its normal size the electron has 13.6 eV of motion and −27.2 eV of electric energy. Suppose the atom is ${change}. How large is its ${name} then?`,
          right: { text: eV(value), value, why: ask === "motion" ? `It goes as 1 over the size squared: 13.6 / ${num(s)}² = ${eV(motion)}.` : ask === "electric" ? `It goes as 1 over the size: −27.2 / ${num(s)} = ${eV(electric)}.` : `Motion: 13.6 / ${num(s)}² = ${num(motion, 4)}. Electric: −27.2 / ${num(s)} = ${num(electric, 4)}. Together ${eV(total)}.` },
          wrong: ask === "total"
            ? [
              { text: eV(13.6 / s - 27.2 / s), value: -13.6 / s, why: "You let both energies go in step. But the energy of motion goes with the square, because half the room means twice the momentum.", mistake: "grows-evenly", work: [`−13.6 / ${num(s)} = ${num(-13.6 / s)}`] },
              { text: eV(electric), value: electric, why: "That is the electric energy alone. The energy of motion has changed as well.", mistake: "part-left-out", work: [`−27.2 / ${num(s)} = ${num(electric)}`] },
              { text: eV(13.6 * s * s - 27.2 * s), value: 13.6 * s * s - 27.2 * s, why: "Both went the wrong way. A smaller atom has more energy of motion and more electric energy, not less.", mistake: "upside-down", work: [`13.6 × ${num(s)}² − 27.2 × ${num(s)} = ${num(13.6 * s * s - 27.2 * s)}`] },
            ]
            : [
              { text: eV(ask === "motion" ? 13.6 / s : electric / s), value: ask === "motion" ? 13.6 / s : electric / s, why: ask === "motion" ? "You let it go in step with the size. It goes with the square: half the room, twice the momentum, four times the energy." : "You used the square. That belongs to the energy of motion. The electric energy goes as 1 over the size.", mistake: ask === "motion" ? "grows-evenly" : "square-for-all", work: [`${ask === "motion" ? "13.6" : "−27.2"} / ${num(s)}${ask === "motion" ? "" : "²"} = ${num(ask === "motion" ? 13.6 / s : electric / s)}`] },
              { text: eV(ask === "motion" ? 13.6 * s * s : -27.2 * s), value: ask === "motion" ? 13.6 * s * s : -27.2 * s, why: "It went the wrong way. A smaller atom has more of both.", mistake: "upside-down", work: [`${ask === "motion" ? `13.6 × ${num(s)}²` : `−27.2 × ${num(s)}`} = ${num(ask === "motion" ? 13.6 * s * s : -27.2 * s)}`] },
              { text: eV(ask === "motion" ? 13.6 : -27.2), value: ask === "motion" ? 13.6 : -27.2, why: "It does depend on the size. That is just why the atom has a favorite one.", mistake: "part-left-out" },
            ],
          solution: [
            `The electric energy goes as 1 over the distance, so it becomes −27.2 / ${num(s)} = ${num(electric, 4)} eV.`,
            `The energy of motion goes as 1 over the size squared: 13.6 / ${num(s)}² = ${num(motion, 4)} eV.`,
            ask === "total" ? `The total is ${num(motion, 4)} − ${num(-electric, 4)} = ${num(total)} eV.` : `The question asks for the ${name}: ${num(value)} eV.`,
          ],
          sense: `At the normal size the total is −13.6 eV. Here it is ${num(total)} eV, so this size is less favorable.`,
          // Another way: work it out from the graph's own constants, a momentum of ħ over the size and Coulomb's energy.
          proof: () => { const a = 5.292e-11 * s, p = 1.0546e-34 / a, mv = (p * p) / (2 * 9.109e-31) / 1.602e-19, el = -(8.988e9 * 1.602e-19) / a; return ask === "motion" ? mv : ask === "electric" ? el : Math.abs(mv + el) < 0.02 && total === 0 ? 0 : mv + el; },
        };
      }
      const A = r.pick([1, 2, 3, 4, 5, 6, 8, 9]), B = r.pick([4, 5, 6, 8, 10, 12, 15, 16, 20]), best = (2 * A) / B, low = -(B * B) / (4 * A), size = r.chance(0.5), thing = r.pick(["An imagined atom", "An imagined particle bound to a center", "An atom in a made-up world"]);
      if (r.chance(0.6)) return {
        question: `${thing} has two energies that depend on its size a, counted in nanometers: ${num(A)} / a² for the motion and −${num(B)} / a for the electric pull, both in eV. ${size ? "At what size is the total lowest?" : "How low can the total get?"}`,
        right: { value: size ? best : low, why: size ? `At the lowest point the slope is zero: −2 × ${num(A)} / a³ + ${num(B)} / a² = 0. So a = 2 × ${num(A)} / ${num(B)} = ${num(best)} nm.` : `It is lowest at a = 2 × ${num(A)} / ${num(B)} = ${num(best)} nm. There it is ${num(A / best ** 2, 4)} − ${num(B / best, 4)} = ${num(low, 4)} eV.` },
        wrong: size
          ? [
            { value: A / B, why: "There the two energies just cancel, and the total is zero. It is lowest farther out, where the slope is zero.", mistake: "balanced-is-steady", work: [`${num(A)} / a² = ${num(B)} / a`, `a = ${num(A)} / ${num(B)} = ${num(A / B)}`] },
            { value: B / (2 * A), why: "The fraction is upside down. A stronger pull must make the atom smaller.", mistake: "upside-down", work: [`${num(B)} / (2 × ${num(A)}) = ${num(B / (2 * A))}`] },
          ]
          : [
            { value: -B / best, why: "That is the electric energy alone at the best size. The energy of motion has to be added.", mistake: "part-left-out", work: [`−${num(B)} / ${num(best, 4)} = ${num(-B / best)}`] },
            { value: best, why: "That is the best size. Now put it into both energies and add them.", mistake: "stopped-early", work: [`a = 2 × ${num(A)} / ${num(B)} = ${num(best)}`] },
            { value: -low, why: "The size of the number is right. But the total is below zero, or the thing would fly apart.", mistake: "sign-dropped", work: [`${num(B)}² / (4 × ${num(A)}) = ${num(-low)}`] },
          ],
        typed: { unit: size ? "nm" : "eV", hint: "At the lowest point a tiny change of size changes nothing. The slope of 1/a² is −2/a³, and that of 1/a is −1/a²." },
        solution: [
          "Where the total is lowest, its slope is zero. A little smaller or larger makes no difference there.",
          `The slope of ${num(A)} / a² is −${num(2 * A)} / a³, and the slope of −${num(B)} / a is +${num(B)} / a².`,
          `They cancel when ${num(2 * A)} / a³ = ${num(B)} / a², so a = ${num(2 * A)} / ${num(B)} = ${num(best, 4)} nm.`,
          ...(size ? [] : [`There the motion has ${num(A)} / ${num(best, 4)}² = ${num(A / best ** 2, 4)} eV and the pull −${num(B)} / ${num(best, 4)} = −${num(B / best, 4)} eV. Together ${num(low, 4)} eV.`]),
        ],
        sense: "At the lowest point the electric energy is always minus two times the energy of motion. Hydrogen, with 13.6 and −27.2 eV, follows this rule.",
        proof: () => { const at = solve((a) => slope((x) => A / (x * x) - B / x, a, a * 1e-4), best / 20, best * 20); return size ? at : A / (at * at) - B / at; },
      };
      const Zn = r.pick([2, 3, 4, 5, 6]), heavy = r.chance(0.5), M = r.pick([2, 5, 10, 50, 207]), f = heavy ? M : Zn, askE = r.chance(0.5), a0 = 0.053, val = askE ? 13.6 * (heavy ? M : Zn * Zn) : (a0 / f) * 1000;
      return {
        question: heavy
          ? `${M === 207 ? "A muon is a particle like the electron, only 207 times as heavy." : `Imagine an electron ${M} times as heavy as ours.`} Its energy of motion in the same space would be ${M} times smaller. ${askE ? "How much energy would it take to pull it out of a hydrogen atom, in eV? For our electron it is 13.6 eV." : "How large would a hydrogen atom be with it, in thousandths of a nanometer? With our electron it is 53."} Take the nucleus as fixed.`
          : `An atom has lost all its electrons but one, and its nucleus has ${Zn} plus charges. So the electric energy at the same size is ${Zn} times that in hydrogen. ${askE ? "How much energy does it take to pull out the last electron, in eV? In hydrogen it is 13.6 eV." : "How large is it, in thousandths of a nanometer? Hydrogen is 53."}`,
        right: { value: askE ? val : (53 / f), why: heavy ? (askE ? `The best size is ${M} times smaller, so the electric energy is ${M} times larger, and so is the total: 13.6 × ${M} = ${num(val)} eV.` : `The best size is where motion and pull trade evenly. With ${M} times less energy of motion that is ${M} times smaller: 53 / ${M} = ${num(53 / M)}.`) : (askE ? `The atom is ${Zn} times smaller, and the charge ${Zn} times larger, so the energy is ${Zn}² = ${Zn * Zn} times as large: ${num(val)} eV.` : `A pull ${Zn} times stronger makes the best size ${Zn} times smaller: 53 / ${Zn} = ${num(53 / Zn)}.`) },
        wrong: askE
          ? [
            heavy ? { value: 13.6 * M * M, why: "You let it grow with the square. The electric energy goes as 1 over the size, and the size shrinks once.", mistake: "square-for-all", work: [`13.6 × ${M}² = ${num(13.6 * M * M)}`] } : { value: 13.6 * Zn, why: "You counted the larger charge only. The atom has also become smaller, and that counts once more.", mistake: "part-left-out", work: [`13.6 × ${Zn} = ${num(13.6 * Zn)}`] },
            { value: 13.6 / f, why: "It went the wrong way. A smaller, more tightly bound atom is harder to take apart.", mistake: "upside-down", work: [`13.6 / ${f} = ${num(13.6 / f)}`] },
          ]
          : [
            { value: 53 / (f * f), why: "You used the square. The best size is 2 A / B, with each of the two energies only once in it.", mistake: "square-for-all", work: [`53 / ${f}² = ${num(53 / (f * f))}`] },
            { value: 53 * f, why: `It went the wrong way. ${heavy ? "If motion costs less, the atom can shrink farther." : "A stronger pull makes the atom smaller."}`, mistake: "upside-down", work: [`53 × ${f} = ${num(53 * f)}`] },
          ],
        typed: { unit: askE ? "eV" : "× 0.001 nm", hint: "Write the two energies as A / a² and −B / a. The best size is 2 A / B. Which of the two has changed?" },
        solution: [
          "Write the energies as A / a² for the motion and −B / a for the pull. The total is lowest at a = 2 A / B, and there it is −B² / (4 A).",
          heavy ? `Here A is ${M} times smaller, and B is as before.` : `Here B is ${Zn} times larger, and A is as before.`,
          askE ? `So the energy B² / (4 A) is ${heavy ? M : `${Zn}² = ${Zn * Zn}`} times as large: ${num(val)} eV.` : `So the size 2 A / B is ${f} times smaller: 53 / ${f} = ${amount(53 / f, "thousandth")} of a nanometer.`,
        ],
        sense: heavy ? `${M === 207 ? "Such atoms" : "A muon is such a heavy brother of the electron, 207 times its mass. Atoms with it"} have really been made. The muon sits so close to the center that it feels how large the nucleus is.` : "Measured values fit this rule closely. The full theory gives the same.",
        proof: () => { const Am = 13.6 * 53 * 53 / (heavy ? M : 1), Bm = 27.2 * 53 * (heavy ? 1 : Zn), at = solve((a) => slope((x) => Am / (x * x) - Bm / x, a, a * 1e-4), 0.01, 500); return askE ? -(Am / (at * at) - Bm / at) : at; },
      };
    },
  },
  {
    id: "metal-skin", name: "The skin of a metal",
    spot: "Charge on metal, the field just outside it, sparks, metal plates, or metal balls joined by a wire.",
    teach: [
      "Put extra electrons on a metal spoon. They push each other away, and in metal they can walk freely. So they walk as far apart as they can, and stop only at the skin. After that nothing moves any more. This tells you that there is no field left inside, or they would still be walking.",
      "Now take one square meter of that skin with σ coulombs on it. All the flow of this charge has to go somewhere, and it cannot go inward, because there is no field. So everything goes out: E = σ / ε₀. A lone sheet of plastic sends half to each side, a metal skin sends all of it to one side. That is where the factor 2 comes from.",
      "It also helps to split the field in two halves. One half is made by the charge right here, σ / (2 ε₀) to both sides. The other half comes from all the rest of the charge on the metal. Outside they add up, inside they cancel. And only the other half pulls at the charge here, for no charge pushes itself.",
    ],
    see: {
      demo: { plot: "twosheets" },
      guess: "A charged metal plate has its charge on both faces, half on each. Copy it: give both sheets a charge of 1. What will the field be inside the metal, between the two, and what outside?",
      saw: "Between them it is 0, as it must be inside a metal. Outside it is 1.00 on the right and −1.00 on the left, so away from the plate on both sides: the full σ/ε₀, though each sheet alone would make only half. Set one of them to 0, and you see the lone sheet: half on both sides.",
    },
    plan: [
      "All extra charge is on faces of the metal. Ask which faces, and how much is on each.",
      "Work out σ: the charge on a face divided by its area.",
      "Just outside a metal E = σ / ε₀. For a lone thin sheet of plastic it is σ / (2 ε₀).",
      "Metals that touch or are joined by a wire are at one voltage. For balls far apart that is k Q / R.",
    ],
    say: {
      ask: "A plastic sheet and a metal face have the same charge on each square meter. Why is the field in front of the metal twice as strong?",
      points: ["Every square meter sends out the same flow", "From the plastic it goes to both sides, half to each", "Inside the metal there is no field, so nothing can go that way", "All of it leaves on the outside"],
      model: "The same charge sends out the same flow. The plastic sheet can send it to both sides, so each side gets half. Behind the metal face there is metal, and in there the field is zero, so no flow can go that way. All of it has to leave on one side. The same flow through half the lids makes twice the field. It is the other charges of the metal that cancel the field inside and double it outside.",
    },
    step: "Metals",
    before: { lesson: "electrostatics", what: "voltage, and that the field is its slope" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const name = r.pick(["a metal door handle", "the roof of a car", "a polished steel ball", "a large metal plate in a lab", "a copper pipe", "an aluminum pot"]);
        if (r.chance(0.5)) {
          const E = r.pick([1, 1.5, 2, 2.5, 3, 0.5, 0.8, 0.2, 0.3, 0.1, 1.2]), s = 8.85 * E;
          return {
            question: `Just outside ${name} the field is ${num(E)} million V/m. How many millionths of a coulomb sit on each square meter of its skin there? Use ε₀ = ${EPS}.`,
            right: { value: s, why: `σ = ε₀ E = ${EPS} × ${num(E * 1e6)} = ${num(s * 1e-6)} C on each square meter.` },
            wrong: [
              { value: 2 * s, why: "The 2 belongs to a lone sheet, which sends its field to both sides. The skin of a metal sends it only outward.", mistake: "one-sheet-or-metal", work: [`2 × ${EPS} × ${num(E * 1e6)} = ${num(2 * s * 1e-6)} C`] },
              { value: E / 8.85, why: "You divided. A stronger field needs more charge on the skin, and ε₀ is the number that joins them.", mistake: "upside-down", work: [`${num(E)} / 8.85 = ${num(E / 8.85)}`] },
              { value: s * 1e-6, why: "That is in coulombs. The question asks for millionths.", mistake: "powers-of-ten", work: [`${EPS} × ${num(E * 1e6)} = ${num(s * 1e-6)} C`] },
            ],
            typed: { unit: "µC", hint: "E = σ / ε₀, so σ = ε₀ E. 1 µC is a millionth of a coulomb." },
            solution: ["Inside the metal there is no field, so all the flow of the skin charge goes outward: E = σ / ε₀.", `σ = ε₀ E = ${EPS} × ${num(E * 1e6)} = ${num(s * 1e-6)} C on each square meter.`, `That is ${amount(s, "millionth")} of a coulomb.`],
            sense: "Dry air sparks at 3 million V/m. So more than about 27 millionths on each square meter is never possible in air.",
            proof: () => solve((x) => 2 * sheetPush(x * 1e-6) - E * 1e6, 0, 1000),
          };
        }
        const s = r.pick([0.5, 1, 1.5, 2, 3, 4, 5, 8, 10, 12, 15, 20]), E = (s * 1e-6) / E0;
        return {
          question: `On the skin of ${name} there ${s === 1 ? "is" : "are"} ${num(s)} ${s === 1 ? "millionth" : "millionths"} of a coulomb on each square meter. How strong is the field just outside, in thousands of volts per meter? Use ε₀ = ${EPS}.`,
          right: { value: E / 1000, why: `E = σ / ε₀ = ${num(s * 1e-6)} / (${EPS}) = ${num(E)} V/m.` },
          wrong: [
            { value: E / 2000, why: "You used σ / (2 ε₀), the rule for a lone sheet. Behind this skin there is metal without a field, so all the flow goes outward.", mistake: "one-sheet-or-metal", work: [`${num(s * 1e-6)} / (2 × ${EPS}) = ${num(E / 2)}`] },
            { value: E, why: "That is in volts per meter. The question asks for thousands of them.", mistake: "powers-of-ten", work: [`${num(s * 1e-6)} / (${EPS}) = ${num(E)} V/m`] },
            { value: 8.85 * s, why: "You multiplied by ε₀. The field is the charge divided by it.", mistake: "upside-down", work: [`${num(s)} × 8.85 = ${num(8.85 * s)}`] },
          ],
          typed: { unit: "thousand V/m", hint: "Inside the metal there is no field. So the flow of the skin charge can go only to one side: E = σ / ε₀." },
          solution: ["Draw a flat box, half in the metal and half outside. Through the inner lid nothing goes, for in there the field is zero.", "So all the flow leaves through the outer lid: E = σ / ε₀.", `${num(s * 1e-6)} / (${EPS}) = ${num(E)} V/m, which is ${num(E / 1000)} thousand.`],
          sense: E > 2e6 ? "That is not far from the 3 million at which dry air sparks." : "Dry air sparks at 3 million V/m, so this is still safe.",
          proof: () => (2 * sheetPush(s * 1e-6)) / 1000,
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const side = r.pick([20, 30, 40, 50, 60, 80]), n = r.pick([10, 20, 30, 50, 80, 100, 200, 400]), A = (side / 100) ** 2, E = (n * 1e-9) / (2 * A * E0);
          if (E > 2.5e6 || E < 500) return null;
          return {
            question: `A thin square metal plate, ${side} cm by ${side} cm, stands alone and gets ${bil(n)} in all. How strong is the field just in front of the middle of the plate? Take the charge as evenly spread, and ε₀ = ${EPS}.`,
            right: { value: E, why: `The charge goes to both faces, half to each: σ = ${num(n / 2)} × 10⁻⁹ / ${num(A)} = ${num((n * 0.5e-9) / A)} C/m². Then E = σ / ε₀ = ${num(E)} V/m.` },
            wrong: [
              { value: 2 * E, why: "You put all the charge on one face. In a plate that stands alone it goes to both, half to each.", mistake: "part-left-out", work: [`σ = ${nano(n)} / ${num(A)} = ${num((n * 1e-9) / A)}`, `E = σ / ε₀ = ${num(2 * E)}`] },
              { value: E / 2, why: "You counted two faces and then also used the 2 of the lone sheet. One of them is enough: either two metal faces with σ / ε₀, or one sheet with σ / (2 ε₀).", mistake: "one-sheet-or-metal", work: [`σ = ${num((n * 0.5e-9) / A)}`, `σ / (2 ε₀) = ${num(E / 2)}`] },
              { value: (n * 1e-9) / 2 / E0, why: "The area is missing. What counts is the charge on each square meter.", mistake: "stopped-early", work: [`${num(n / 2)} × 10⁻⁹ / (${EPS}) = ${num((n * 1e-9) / 2 / E0)}`] },
            ],
            typed: { unit: "V/m", hint: "On how many faces does the charge sit? Work out the charge on each square meter of one face." },
            solution: [`The extra charge spreads over the skin, so half of it goes to each face: ${amount(n / 2, "billionth")} of a coulomb.`, `One face has ${num(side / 100)} × ${num(side / 100)} = ${num(A)} m². So σ = ${num(n / 2)} × 10⁻⁹ / ${num(A)} = ${num((n * 0.5e-9) / A)} C/m².`, `Just outside a metal E = σ / ε₀ = ${num((n * 0.5e-9) / A)} / (${EPS}) = ${num(E)} V/m.`],
            sense: "A plastic sheet with the same charge in all would give just the same. Whoever keeps count of the faces finds no contradiction.",
            proof: () => 2 * sheetPush((n * 0.5e-9) / A),
          };
        }
        const R = r.pick([5, 8, 10, 12, 15, 20, 25, 30, 50]), E = r.pick([0.2, 0.5, 0.8, 1, 1.5, 2, 2.5, 3]), Q = E0 * E * 1e6 * 4 * Math.PI * (R / 100) ** 2 * 1e9;
        return {
          question: `The field at the skin of a round metal ball with a radius of ${cm(R)} is ${num(E)} million V/m. How much extra charge does the ball carry, in billionths of a coulomb? Use ε₀ = ${EPS}. The skin of a ball has the area 4 π r².`,
          right: { value: Q, why: `σ = ε₀ E = ${num(E0 * E * 1e6)} C/m², and the skin has 4 π × ${num(R / 100)}² = ${num(4 * Math.PI * (R / 100) ** 2)} m². Together ${num(Q * 1e-9)} C.` },
          wrong: [
            { value: 2 * Q, why: "You used the 2 of a lone sheet. The skin of a metal sends its field only outward.", mistake: "one-sheet-or-metal", work: [`2 ε₀ E × area = ${num(2 * Q * 1e-9)} C`] },
            { value: E0 * E * 1e15, why: "That is the charge on each square meter. The skin of the ball has a different area.", mistake: "stopped-early", work: [`${EPS} × ${num(E * 1e6)} = ${num(E0 * E * 1e6)} C`] },
            { value: Q / 4, why: "You used the area of a flat circle, π r². The skin of a ball is four times that.", mistake: "part-left-out", work: [`π × ${num(R / 100)}² = ${num(Math.PI * (R / 100) ** 2)} m²`, `${num(E0 * E * 1e6)} × ${num(Math.PI * (R / 100) ** 2)} = ${num((Q / 4) * 1e-9)} C`] },
          ],
          typed: { unit: "nC", hint: "First the charge on each square meter, σ = ε₀ E. Then the area of the ball's skin." },
          solution: [`The skin of the metal has σ = ε₀ E = ${EPS} × ${num(E * 1e6)} = ${num(E0 * E * 1e6)} C on each square meter.`, `The skin of the ball is 4 π r² = 4 π × ${num(R / 100)}² = ${num(4 * Math.PI * (R / 100) ** 2)} m².`, `Multiplied: ${num(Q * 1e-9)} C, or ${amount(Q, "billionth")} of a coulomb.`],
          sense: "Check it with Coulomb's law: k Q / r² must give the same field, for from outside the ball acts like a point.",
          proof: () => (E * 1e6) / ballPush(1e-9, R / 100, R / 100),
        };
      }
      const kind = r.int(0, 1);
      if (kind === 0) {
        const ratio = r.pick([2, 3, 4, 5, 10]), big = r.pick([10, 12, 15, 20, 30]), small = big / ratio, Eb = r.pick([1, 1.5, 2, 3, 5, 6, 8]) * 1e5, Es = Eb * ratio, askCharge = r.chance(0.4), Q = (Eb * (big / 100) ** 2) / 9, q = Q / ratio;
        if (!Number.isInteger(small * 2) || Es > 3e6) return null;
        return {
          question: `Two metal balls stand far apart and are joined by a long thin wire. Their radii are ${cm(big)} and ${cm(small)}. Together they are charged until the field at the skin of the large ball is ${num(Eb)} V/m. ${askCharge ? `The large ball now has ${bil(Q)}. How many billionths are on the small one?` : "How strong is it at the skin of the small one?"}`,
          right: { value: askCharge ? q : Es, why: askCharge ? `The wire makes the voltages equal: k Q / R is the same for both. So the charges go as the radii: ${num(Q)} / ${ratio} = ${num(q)}.` : `The wire makes the voltages equal, and at the skin of a ball the field is voltage / radius. A radius ${ratio} times smaller means ${ratio} times the field: ${num(Es)} V/m.` },
          wrong: askCharge
            ? [
              { value: Q, why: "It is the voltages that are equal, not the charges. The small ball needs less charge for the same voltage.", mistake: "part-left-out", work: [`Shared evenly: ${num(Q)} each`] },
              { value: Q / ratio ** 2, why: "You shared the charge out by the area. That would make the fields equal, but then the voltages would differ and charge would still flow.", mistake: "square-for-all", work: [`${num(Q)} / ${ratio}² = ${num(Q / ratio ** 2)}`] },
              { value: Q * ratio, why: "It went the wrong way. The small ball holds less, not more.", mistake: "upside-down", work: [`${num(Q)} × ${ratio} = ${num(Q * ratio)}`] },
            ]
            : [
              { value: Eb, why: "It is the voltages that are equal, not the fields. The same voltage falls off much more steeply around a small ball.", mistake: "part-left-out", work: ["Joined by metal, so the same field"] },
              { value: Es * ratio, why: "You used the square, as for equal charges. But the small ball gets less charge, so only one power is left.", mistake: "square-for-all", work: [`${num(Eb)} × ${ratio}² = ${num(Es * ratio)}`] },
              { value: Eb / ratio, why: "It went the wrong way. On the small ball the charge is more crowded.", mistake: "upside-down", work: [`${num(Eb)} / ${ratio} = ${num(Eb / ratio)}`] },
            ],
          typed: { unit: askCharge ? "nC" : "V/m", hint: "Charge flows through the wire until both balls are at the same voltage. For a ball that is k Q / R, and its field is k Q / R²." },
          solution: [
            "The wire and the two balls are one piece of metal. Charge moves until all of it is at one voltage.",
            "Far apart, each ball has the voltage k Q / R of its own charge. So Q / R is the same for both.",
            askCharge ? `The small radius is ${ratio} times smaller, so its charge is too: ${num(Q)} / ${ratio} = ${amount(q, "billionth")} of a coulomb.` : `The field at the skin is k Q / R², which is the voltage divided by R. So with a radius ${ratio} times smaller it is ${ratio} times as strong: ${num(Es)} V/m.`,
          ],
          sense: "This is why sparks begin at sharp points and small balls, and why things for high voltage are made large and round.",
          proof: () => { const share = (Q * skinVolts(1e-9, big / 100)) / skinVolts(1e-9, small / 100); return askCharge ? share : ballPush(share * 1e-9, small / 100, small / 100); },
        };
      }
      const E = r.pick([0.2, 0.3, 0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3]), side = r.pick([10, 20, 30, 40, 50, 100]), A = (side / 100) ** 2, P = (E0 * (E * 1e6) ** 2) / 2, F = P * A, mN = F < 0.1, shown = mN ? F * 1000 : F, unit = mN ? "thousandths of a newton" : "newtons";
      return {
        question: `Two large metal plates, ${side} cm by ${side} cm, face each other closely and carry opposite charges. The field between them is ${num(E)} million V/m. How hard do they pull at each other, in ${unit}? Use ε₀ = ${EPS}.`,
        right: { value: shown, why: `Each plate has σ A = ε₀ E A = ${num(E0 * E * 1e6 * A)} C and sits in the field of the other one, which is only half of E. So F = ${num(E0 * E * 1e6 * A)} × ${num(E * 5e5)} = ${num(F)} N.` },
        wrong: [
          { value: 2 * shown, why: "You used the whole field. Half of it is made by the plate's own charge, and that does not pull at itself.", mistake: "part-left-out", work: [`${num(E0 * E * 1e6 * A)} × ${num(E * 1e6)} = ${num(2 * F)} N`] },
          { value: shown / 2, why: "You halved twice. The charge on the plate is ε₀ E A in full, and only the field is the half one.", mistake: "one-sheet-or-metal", work: [`σ = ε₀ E / 2 = ${num(E0 * E * 5e5)}`, `F = ${num(F / 2)} N`] },
          { value: shown / A, why: "That is the pull on one whole square meter. Multiply it by the area of a plate.", mistake: "stopped-early", work: [`ε₀ E² / 2 = ${num(P)} N on each square meter`] },
        ],
        typed: { unit: mN ? "mN" : "N", hint: "How much charge is on one plate? And which part of the field between them is made by the other plate alone?" },
        solution: [
          `At the metal E = σ / ε₀, so σ = ${EPS} × ${num(E * 1e6)} = ${num(E0 * E * 1e6)} C/m². With ${num(A)} m² one plate has ${num(E0 * E * 1e6 * A)} C.`,
          "The field between them is made half by one plate and half by the other. A plate does not pull at itself, so only the other half counts.",
          `F = charge × half the field = ${num(E0 * E * 1e6 * A)} × ${num(E * 5e5)} = ${num(F)} N${mN ? `, or ${amount(shown, "thousandth")}` : ""}.`,
        ],
        sense: E === 3 ? "That is 40 N on each square meter, the weight of 4 kg. In dry air it cannot be more, for at 3 million V/m it sparks." : `That is ${num(P, 2)} N on each square meter. At the 3 million V/m where air sparks it is about 40, the weight of 4 kg.`,
        // Another way: the other plate as a wide sheet of rings, pulling at a hundred small tiles of this one.
        proof: () => { const s = E0 * E * 1e6, other = sheetPush(s); let f = 0; for (let i = 0; i < 100; i++) f += ((s * A) / 100) * other; return mN ? f * 1000 : f; },
      };
    },
  },
  {
    id: "metal-box", name: "Inside and outside a metal box", concept: true,
    spot: "A closed metal box, can, car or cage: is there a field inside or outside, and how much charge sits on which wall?",
    teach: [
      "Think of the metal as a crowd of charges that rests only when nobody is pushed any more. Bring a plus charge near a closed can from outside. The free electrons are drawn to the near side until their own field cancels the new one all through the metal. The hollow inside never notices. That is the shield, and it works for an empty hollow with walls as thin as foil.",
      "Now hang +5 inside the can. Again the crowd moves until there is no field in the metal. For this −5 must gather on the inner wall, because a surface drawn within the metal may have no flow, and so no charge in total. But the can did not get any new charge. If −5 went to the inner wall, +5 is missing somewhere else: it sits on the outer face. So outside people see the field of +5.",
      "Therefore keep a little account book. Three places: the hollow, the inner wall, the outer face. Hollow plus inner wall is always zero. Inner wall plus outer face is what the metal was given. If the can is joined to the ground, the outer face may send its charge away, and then outside it is quiet.",
    ],
    see: {
      demo: { plot: "twosheets" },
      guess: "A metal wall stands in a field of 1 that points to the right. Its charges shift: −1 to the left face, +1 to the right face. Set the two sheets like that. What do they add in the metal between them, and what outside? Then add the 1 from outside in your head.",
      saw: "Between the faces they make −1.00, which just cancels the field from outside. To the left and right they make 0.00, so there the outer field goes on as before. The wall blocks nothing. It makes a second field that cancels the first within the metal.",
    },
    plan: [
      "Draw a surface inside the metal, all around the hollow. The field there is zero, so the charge within adds up to zero.",
      "That gives the inner wall: just the opposite of what hangs in the hollow.",
      "The metal as a whole keeps what it was given. That gives the outer face.",
      "Outside, only the outer face shows itself. If the box is grounded, its charge can run off.",
    ],
    say: {
      ask: "I put my phone into a closed metal tin. Someone else puts a charged ball into another tin. Is the phone shielded from outside? And are we shielded from the ball?",
      points: ["The empty hollow in metal has no field, whatever stands outside", "The charged ball draws opposite charge to the inner wall", "The tin keeps its total charge, so the same charge as the ball's appears on the outer face", "That charge makes a field outside, unless the tin is grounded"],
      model: "The phone is shielded. Charges from outside only shift the charges on the outer face, and in the hollow there is no field. With the ball it is different. It pulls opposite charge to the inner wall, and since the tin has got nothing extra, the same amount as the ball's is left on the outer face. That makes a field outside. Only when the tin is joined to the ground can this charge run off, and then we are shielded as well.",
    },
    step: "Does the box work both ways?",
    before: { lesson: "electrostatics", what: "why no field means one voltage all over, and why a trip back to the start costs nothing" },
    make: (r, level): Made | null => {
      if (r.chance(0.5)) return boxes(r, level);
      const can = r.pick(["tin can with a lid", "metal box", "cake tin", "metal bucket with a metal lid", "steel safe"]), give = r.not(-9, 9, [0]), bead = r.not(-9, 9, [0]), pl = (n: number) => `${signed(n)} ${Math.abs(n) === 1 ? "billionth" : "billionths"} of a coulomb`;
      if (level === 1) {
        const neutral = r.chance(0.4), g = neutral ? 0 : give, inner = r.chance(0.4), value = inner ? -bead : g + bead;
        if (value === 0) return null;
        return {
          question: `A closed ${can} ${neutral ? "is neutral and touches nothing" : `has been given ${pl(g)}`}. A bead with ${pl(bead)} hangs inside on a silk thread and touches nothing. How many billionths of a coulomb are on the ${inner ? "inner wall" : "outer face"} of the metal?`,
          right: { value, why: inner ? `A surface drawn within the metal has no flow through it, so bead and inner wall add up to zero: the wall has ${signed(-bead)}.` : `The inner wall takes ${signed(-bead)}. The metal has ${signed(g)} in all, so ${num(g)} ${bead < 0 ? "−" : "+"} ${Math.abs(bead)} = ${num(value)} is on the outer face.` },
          wrong: inner
            ? [
              { value: bead, why: "The size is right. But the bead draws the opposite kind of charge to the wall next to it.", mistake: "sign-dropped", work: [`Same as the bead: ${num(bead)}`] },
              { value: g - bead, why: "You added what the metal was given. That goes to the outer face, for within the metal there must be no field.", mistake: "charge-stays-put", work: [`${num(g)} ${-bead < 0 ? "−" : "+"} ${Math.abs(bead)} = ${num(g - bead)}`] },
              g ? { value: g, why: "The charge that the metal was given stays on the outside. The inner wall answers only to what hangs in the hollow.", mistake: "charge-stays-put", work: [`The metal has ${num(g)}`] } : { value: 0, why: "The metal is neutral as a whole. But the bead has pulled its charges apart, and each face has some.", mistake: "metal-blocks-all", work: ["A neutral box has no charge anywhere"] },
            ]
            : [
              { value: g - bead, why: `You gave the outer face what belongs to the inner wall. If ${signed(-bead)} goes to the inner wall, the outer face is left with ${Math.abs(bead)} ${bead > 0 ? "more" : "less"}.`, mistake: "sign-dropped", work: [`${num(g)} ${-bead < 0 ? "−" : "+"} ${Math.abs(bead)} = ${num(g - bead)}`] },
              ...(g ? [{ value: g, why: "The outer face does not keep what it had. The inner wall has taken its charge from the rest of the metal.", mistake: "part-left-out", work: [`Given to the metal: ${num(g)}`] }] : [{ value: 0, why: "The metal is neutral as a whole. But the bead has pulled its charges apart, and each face has some.", mistake: "metal-blocks-all", work: ["A neutral box has no charge anywhere"] }]),
              { value: -bead, why: "That is on the inner wall. The question asks for the outer face.", mistake: "stopped-early", work: [`Opposite to the bead: ${num(-bead)}`] },
            ],
          typed: { unit: "nC", hint: "Draw a closed surface inside the metal, around the hollow. The field there is zero. How much charge must be within it? 1 nC is a billionth of a coulomb." },
          solution: [
            "In the metal itself there is no field. So a surface drawn inside it has no flow, and the charge within it is zero in total.",
            `Within it are the bead with ${signed(bead)} and the inner wall. So the inner wall has ${signed(-bead)}.`,
            inner ? `What the metal was given does not matter here. It sits on the outer face.` : `The metal has ${signed(g)} in all. So the outer face has ${num(g)} − ${-bead < 0 ? `(${num(-bead)})` : num(-bead)} = ${num(value)}.`,
          ],
          sense: inner ? "It makes no difference where in the hollow the bead hangs. The charge on the wall only spreads differently." : `A quick check: a surface around everything holds the bead and the metal, ${num(bead)} ${g < 0 ? "−" : "+"} ${Math.abs(g)} = ${num(bead + g)}. The outer face makes just this field.`,
          proof: () => settle(bead, g)[inner ? 0 : 1],
        };
      }
      if (level === 2) {
        const R = r.pick([10, 15, 20, 25]), d = r.pick([50, 60, 100, 150, 200]), all = give + bead, E = (9 * all) / (d / 100) ** 2;
        if (all === 0) return null;
        const f = (n: number) => (9 * n) / (d / 100) ** 2, text = (n: number) => `${num(f(n))} V/m`;
        return {
          question: `A hollow metal ball with a radius of ${cm(R)} has been given ${pl(give)}. Inside, not in the middle but close to the wall, hangs a bead with ${pl(bead)}, touching nothing. How large is the field ${cm(d)} from the center of the ball? Plus means outward. Use k = 9 × 10⁹.`,
          right: { text: text(all), value: E, why: `The outer face has ${num(give)} ${bead < 0 ? "−" : "+"} ${Math.abs(bead)} = ${amount(all, "billionth")}, evenly spread. So it acts like a point at the center: 9 × ${all < 0 ? `(${num(all)})` : num(all)} / ${num(d / 100)}² = ${num(E)} V/m.` },
          wrong: [
            { text: text(give), value: f(give), why: "You left out the bead, as if the metal blocked it. But it drew charge to the inner wall, and that charge is now missing or left over on the outer face.", mistake: "metal-blocks-all", work: [`9 × ${give < 0 ? `(${num(give)})` : num(give)} / ${num(d / 100)}² = ${num(f(give))}`] },
            { text: text(give - bead), value: f(give - bead), why: `The outer face got the charge of the inner wall. The inner wall has ${signed(-bead)}, so outside it is the other way around.`, mistake: "sign-dropped", work: [`${num(give)} ${-bead < 0 ? "−" : "+"} ${Math.abs(bead)} = ${num(give - bead)}`, `9 × ${give - bead < 0 ? `(${num(give - bead)})` : num(give - bead)} / ${num(d / 100)}² = ${num(f(give - bead))}`] },
            { text: text(bead), value: f(bead), why: "That is the bead alone. The charge that the ball was given is on the outer face as well.", mistake: "part-left-out", work: [`9 × ${bead < 0 ? `(${num(bead)})` : num(bead)} / ${num(d / 100)}² = ${num(f(bead))}`] },
          ],
          solution: [
            `The inner wall takes ${signed(-bead)}, so that no field is left in the metal.`,
            `The metal has ${signed(give)} in all, so its outer face has ${num(give)} ${bead < 0 ? "−" : "+"} ${Math.abs(bead)} = ${amount(all, "billionth")} of a coulomb.`,
            "Inside the metal there is no field that could tell the outer face where the bead hangs. So this charge spreads evenly.",
            `From outside the ball acts like a point at its center: E = 9 × ${all < 0 ? `(${num(all)})` : num(all)} / ${num(d / 100)}² = ${num(E)} V/m.`,
          ],
          sense: "Move the bead to any other place in the hollow, and nothing changes out here.",
          proof: () => ballPush(settle(bead, give)[1] * 1e-9, R / 100, d / 100),
        };
      }
      const outer = r.not(-9, 9, [0]), places = ["inner wall of the small box", "outer face of the small box", "inner wall of the large box", "outer face of the large box"] as const, i = r.int(1, 3), truth = [-bead, give + bead, -(give + bead), give + bead + outer], value = truth[i];
      if (value === 0) return null;
      return {
        question: `A bead with ${pl(bead)} hangs in a small closed metal box. The small box has been given ${signed(give)} and hangs in a large closed metal box, which has been given ${signed(outer)}. Nothing touches anything. How many billionths of a coulomb are on the ${places[i]}?`,
        right: { value, why: `From the inside out the walls have ${truth.slice(0, i + 1).map(signed).join(", then ")}. Each box keeps what it was given.` },
        wrong: [
          { value: -value, why: "The size is right, but the sign is turned around. Each inner wall is opposite to what hangs in its hollow, and the outer face has what is then left.", mistake: "sign-dropped", work: [`The other way around: ${num(-value)}`] },
          i === 2 ? { value: outer, why: "That is what the large box was given. Its inner wall does not care. It answers only to what hangs in its hollow.", mistake: "charge-stays-put", work: [`Given to the large box: ${num(outer)}`] } : { value: i === 3 ? outer : give, why: "That is what this box was given. But the inner wall has taken some charge from it, or given some, because of what hangs inside.", mistake: "part-left-out", work: [`Given: ${num(i === 3 ? outer : give)}`] },
          { value: i === 3 ? bead + outer : i === 2 ? -bead : bead, why: "You left out what the small box was given. It counts for everything farther out than its own inner wall.", mistake: "part-left-out", work: [i === 3 ? `${num(bead)} ${outer < 0 ? "−" : "+"} ${Math.abs(outer)} = ${num(bead + outer)}` : `Only the bead: ${num(i === 2 ? -bead : bead)}`] },
        ],
        typed: { unit: "nC", hint: "Work from the inside out. In each metal wall there is no field, so everything within it adds up to zero. And each box keeps what it was given." },
        solution: [
          `Inner wall of the small box: opposite to the bead, ${signed(-bead)}. So its outer face has ${num(give)} − ${-bead < 0 ? `(${num(-bead)})` : num(-bead)} = ${num(give + bead)}.`,
          ...(i > 1 ? [`Seen from the large box, a charge of ${signed(give + bead)} hangs in its hollow. So its inner wall has ${signed(-(give + bead))}.`] : ["That is all there is to it. The large box farther out changes nothing here."]),
          i === 3 ? `The large box has ${signed(outer)} in all. So its outer face has ${num(outer)} − ${-(give + bead) < 0 ? `(${num(-(give + bead))})` : num(-(give + bead))} = ${num(value)}.` : `So the ${places[i]} has ${amount(value, "billionth")} of a coulomb.`,
        ],
        sense: `A surface around everything holds ${sum([bead, give, outer])} = ${num(bead + give + outer)}. The outermost face always has just the total.`,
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
        { value: 30, why: "You let it fall in step with the distance. From a point the flow spreads over a ball, and at 3 times the distance that has 9 times the area.", mistake: "grows-evenly", work: ["90 / 3 = 30"] },
        { value: 270, why: "It went the wrong way. Farther out the same flow has more room, so the field gets weaker.", mistake: "upside-down", work: ["90 × 3 = 270"] },
        { value: 90, why: "The total flow stays the same, not the field. Farther out the flow is spread over more area.", mistake: "flow-is-field", work: ["The same flow, so the same 90"] },
        { value: 3.33, why: "You used the third power. The flow crosses an area, not a volume, so it is the square.", mistake: "grows-evenly", work: ["90 / 27 = 3.33"] },
      ],
      solution: ["All the flow that leaves the charge has to cross every ball around it.", "A ball with 3 times the radius has 3 × 3 = 9 times the area.", "So through each square meter goes a ninth of the flow, and the field is 90 / 9 = 10 units."],
      sense: "At 2 m it would be 22.5 units. The field falls quickly at first and then more and more slowly.",
    },
    // A plus bead sits exactly halfway between two fixed plus charges. What happens if you nudge it?
    zftyqj: {
      idea: "no-trap", level: 2, options: [{ mistake: "one-direction" }, null, { mistake: "balanced-is-steady" }],
      solution: ["Exactly in the middle the two pushes are equally strong and opposite, so they cancel.", "Nudge it toward one of the charges. That one pushes harder now, so the bead is pushed back.", "Nudge it to the side. Both charges now push it a little outward, and nothing pushes it back. So it flies off.", "It has to be so: the spot is empty, and the field that comes in along the line must go out to the sides."],
      sense: "On a rod through both charges it does stay, since the rod takes care of the sides.",
    },
    // In Rutherford's laboratory a few heavy particles bounced back from thin gold leaf.
    "1iaxr24": {
      idea: "why-atoms-stand", level: 2, options: [{ mistake: "atoms-are-solid" }, { mistake: "part-left-out", work: ["The particles are plus and the electrons are minus.", "So an electron can pull at a particle and stop it."] }, null],
      solution: ["Nearly all of the particles went straight through. So most of the atom is no obstacle at all.", "To throw a fast, heavy particle back takes a very strong push. A charge spread through the whole atom pushes far too weakly.", "The same charge in a tiny space pushes enormously if you come close to it. And it must be heavy, or it would be knocked away itself.", "So the plus charge sits in a tiny heavy center, the nucleus."],
      sense: "Only one in many thousands came back, because the center is such a small target.",
    },
    // A long wire carries 1 billionth of a coulomb on each meter. How strong is the field 2 cm from it?
    "104p2t": {
      idea: "surface-that-fits", level: 1,
      typed: [
        { value: 45000, why: "You divided by the distance twice. That is the rule for a point. Around a long wire the flow spreads only sideways, so divide once.", mistake: "square-for-all", work: ["18 / 0.02² = 45,000"] },
        { value: 9, why: "The 2 cm went in as they stood there. The constant is made for meters.", mistake: "powers-of-ten", work: ["18 / 2 = 9"] },
        { value: 18, why: "The distance is still missing. 18 V/m would be the field at one meter.", mistake: "stopped-early", work: ["1.8 × 10¹⁰ × 10⁻⁹ = 18"] },
        { value: 0.36, why: "You multiplied by the distance. But closer to the wire the field must be stronger.", mistake: "upside-down", work: ["18 × 0.02 = 0.36"] },
      ],
      solution: ["Draw a can around the wire with a radius of 2 cm. The field is equally strong all over its curved side.", "That gives E = λ / (2π ε₀ r), so 1.8 × 10¹⁰ × λ / r.", "1.8 × 10¹⁰ × 10⁻⁹ = 18, and 18 / 0.02 = 900 V/m."],
      sense: "Check it with one meter of the can: its side has 2π × 0.02 × 1 = 0.126 m², and 900 × 0.126 = 113 V·m. That is 10⁻⁹ / ε₀, as it has to be.",
    },
    // Now a short charged rod, 10 cm long, with a closed can around it.
    "95t9iy": {
      idea: "total-or-each-place", level: 2, options: [{ mistake: "flow-is-field" }, null, { mistake: "flow-is-field" }],
      solution: ["The can is closed, so the law holds: the total flow is the charge of the rod over ε₀.", "To get the field from it, you would have to share the flow out evenly over the can.", "But the places on the can are not alike. Near the ends of the rod the field is weaker than in the middle and leans outward.", "So the law gives the total and leaves open how it is shared out."],
      sense: "Make the rod longer and longer, and the ends move away. Near the middle the field gets even, and then the rule for the long wire holds.",
    },
    // Why doesn't the field of a very large charged sheet get weaker as you step back?
    "128mmqn": {
      idea: "thinning-out", level: 2, options: [{ mistake: "part-left-out" }, { mistake: "square-for-all" }, null],
      solution: ["A field gets weaker when the same flow has to cross a larger area.", "From a point it spreads to all sides, from a wire to the sides. From a wide sheet it goes straight out, for every direction along the sheet is like any other.", "So through each square meter goes the same flow, near and far, and the field stays the same.", "The other way: from farther back each bit pushes more weakly, but more bits push nearly straight at you."],
      sense: "It ends when you are as far away as the sheet is wide. From very far it is a dot, and then the inverse square holds.",
    },
    // A ball of radius 8 cm is filled evenly with charge. The field at its surface is 600 V/m. How strong is it 2 cm from the center?
    unknm0: {
      idea: "inside-a-ball", level: 1,
      typed: [
        { value: 9600, why: "You used the rule for the outside and came closer by 4, so 16 times stronger. But most of the charge now lies farther out than you, and it does not count.", mistake: "outer-layers", work: ["600 × 4² = 9,600"] },
        { value: 37.5, why: "You divided by the square. Inside, only one power of the distance is left.", mistake: "square-for-all", work: ["600 / 4² = 37.5"] },
        { value: 600, why: "The field is not the same all through the ball. At the center it must be zero, for there all sides push alike.", mistake: "part-left-out", work: ["Still 600"] },
        { value: 9.375, why: "1/64 is the share of the charge that is closer in. But you are also 4 times closer to it, and that makes it 16 times stronger again.", mistake: "stopped-early", work: ["600 / 4³ = 9.375"] },
      ],
      solution: ["Draw a globe with a radius of 2 cm. Only the charge in it counts, for the outer layers cancel their own pushes.", "Its radius is 1/4 of the ball's, so it holds (1/4)³ = 1/64 of the charge.", "You are 4 times closer to the center, which makes the field 4² = 16 times stronger.", "16 / 64 = 1/4, so the field is 600 / 4 = 150 V/m. Inside, the field goes in step with the distance."],
      sense: "It has to lie between zero at the center and 600 at the skin.",
    },
    // Dry air breaks down at about 3 million volts per meter. How much charge can sit on each square meter of metal?
    lnag43: {
      idea: "metal-skin", level: 1,
      typed: [
        { value: 53.1, why: "You used the 2 of a lone sheet. The skin of a metal sends all of its field outward, so σ = ε₀ E without a 2.", mistake: "one-sheet-or-metal", work: ["2 × 8.85 × 10⁻¹² × 3 × 10⁶ = 53.1 × 10⁻⁶"] },
        { value: 0.00002655, why: "That is in coulombs. The question asks for millionths of a coulomb.", mistake: "powers-of-ten", work: ["8.85 × 10⁻¹² × 3 × 10⁶ = 2.655 × 10⁻⁵ C"] },
        { value: 0.339, why: "You divided by ε₀ in the wrong place. A stronger field means more charge: σ = ε₀ × E.", mistake: "upside-down", work: ["3 / 8.85 = 0.339"] },
        { value: 13.275, why: "You put in a 2 the wrong way. Around a metal E = σ / ε₀, without any 2.", mistake: "one-sheet-or-metal", work: ["26.55 / 2 = 13.275"] },
      ],
      solution: ["Just outside a metal E = σ / ε₀, because inside there is no field and all the flow goes outward.", "So σ = ε₀ E = 8.85 × 10⁻¹² × 3 × 10⁶ = 26.55 × 10⁻⁶ C on each square meter.", "That is 26.55 millionths of a coulomb."],
      sense: "It is a tiny amount next to the charges that the metal is made of. In a single gram of copper there are over 40,000 coulombs of each sign.",
    },
    // Lightning strikes a car. Why are the people inside usually safe?
    "4m9pn6": {
      idea: "metal-box", level: 1, options: [{ mistake: "thickness-protects" }, null, { mistake: "thickness-protects" }],
      solution: ["The body of the car is a closed skin of metal, or nearly so.", "Charges on metal push each other apart and stay on the outside. In the space inside there is as good as no field.", "So the current runs over the skin and jumps from the car to the ground, and nothing drives it through the people."],
      sense: "A convertible with an open roof does not protect like this, though it has the same tires.",
    },
    // A metal box has been given +2 billionths of a coulomb. Then a bead with +5 billionths is hung inside.
    wbiop2: {
      idea: "metal-box", level: 2,
      typed: [
        { value: 2, why: "That is what the box was given. But the inner wall has taken −5 from the rest of the metal, and that is missing on the outer face.", mistake: "part-left-out", work: ["Given to the metal: +2"] },
        { value: -3, why: "You added the −5 to the outer face. They are on the inner wall. The outer face has 5 more instead.", mistake: "sign-dropped", work: ["2 − 5 = −3"] },
        { value: -5, why: "That is on the inner wall. The question asks for the outer face.", mistake: "stopped-early", work: ["Opposite to the bead: −5"] },
        { value: 5, why: "That would be right for a neutral box. This one had +2 already, and they sit on the outer face as well.", mistake: "part-left-out", work: ["As much as the bead: +5"] },
      ],
      solution: ["In the metal there is no field. So a surface drawn inside it, around the hollow, holds no charge in total.", "The bead has +5, so the inner wall has −5.", "The metal as a whole still has the +2 that it was given. So the outer face has 2 − (−5) = +7.", "Check it: a surface around everything holds 5 + 2 = 7, and that is what one sees from outside."],
      sense: "No charge was made. The −5 and 5 of the 7 are only the metal's own charges, pulled apart.",
    },
    // A charge of +q hangs by a silk thread inside a closed, neutral metal box that is not connected to anything.
    sb7wzk: {
      idea: "metal-box", level: 2, options: [null, { mistake: "metal-blocks-all" }, { mistake: "part-left-out" }],
      solution: ["In the metal there is no field, so the inner wall must have −q, to hold all the flow of the charge.", "The box is neutral, so +q is left on its outer face.", "In the metal between there is no field that could tell the outer face where the charge hangs. So the +q spreads as if the box were solid.", "Outside there is a field, just as if +q had been given to the box itself."],
      sense: "Gauss agrees: a surface around the whole box holds +q, so there must be a flow out of it.",
    },
  },
};
