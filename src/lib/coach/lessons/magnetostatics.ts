/** What a current is, the push of a magnetic field, the fields of wires and coils, and the same wire seen by someone who moves. */
import type { Random } from "../random";
import { area, fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, G_EARTH as g, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "like-electric", habit: "names", name: "Expected B to act like E",
    thinking: "An electric field pushes a charge along itself, even a charge at rest, and speeds it up. A magnetic field is called a field too, and you've seen a magnet pull a nail straight toward it. So it seems that B should push charges the same way.",
    why: [
      "The Earth's magnetic field is all around you. On a dry day there's charge on your hair and your sweater, and none of it has ever been dragged north. A charge has to be moving before B does anything to it.",
      "When it does push, it pushes at a right angle to the motion, and a push from the side can turn a thing but can't make it faster. Think of a dog running around you on a leash. The leash pulls the whole time, and the dog doesn't speed up.",
    ],
    fix: "Ask first whether the charge is moving, and whether it's moving across B. If it is, the push is at a right angle to both, so it turns the motion and never speeds it up.",
    always: "B pushes only what moves across it, and only sideways.",
  },
  {
    id: "angle-forgotten", habit: "direction", name: "Left out the angle",
    thinking: "The rule q v B, or I L B, is short and easy to remember, and in most examples it's all you need. So the little sin θ behind it is easy to lose. Or a cosine slips in, because so many other parts of arrows are found with a cosine.",
    why: [
      "Try the extreme case. A charge flying exactly along B isn't pushed at all. The sine of 0° is zero, so it fits, but the cosine is 1, so it can't be right.",
      "Or think of rain falling straight down. A tray held level catches a lot, and a tray held upright catches none. In the same way, B only catches the part of the motion that goes across it.",
    ],
    fix: "Split the motion into a part along B and a part across it. Only the part across counts, and that's v sin θ.",
    always: "Along B you get nothing, across B everything, and in between the sine.",
  },
  {
    id: "fast-electrons", habit: "everyday", name: "Electrons race to the lamp",
    thinking: "You flip the switch and the lamp is on at once, even at the end of a long hallway. So it looks as if the electrons ran from the switch to the lamp in no time.",
    why: [
      "Open the tap on a garden hose that's already full. Water comes out of the far end at once, but it isn't the water that just left the tap. It was waiting in the hose, right at the end.",
      "A copper wire is full of electrons too, with 13.6 coulombs of them in every cubic millimeter. An ampere is only one coulomb a second, so it's enough if they all creep forward by less than a tenth of a millimeter each second.",
    ],
    fix: "Keep two speeds apart. The start is passed along at nearly the speed of light, but the electrons themselves drift more slowly than a snail.",
    always: "The wire is already full, so the electrons only have to creep.",
  },
  {
    id: "current-used-up", habit: "everyday", name: "Current gets used up on the way",
    thinking: "A lamp needs current, the battery runs down, and somebody has to pay the bill. So it seems that something gets used up in the lamp, and that less current comes out than went in, or that a current can just end somewhere.",
    why: [
      "Put two identical lamps in the same loop, one after the other. They're equally bright, whichever one comes first. If the first lamp used up current, the second would be dimmer.",
      "And if a wire just ended, charge would pile up there, one coulomb after another. Two charges of one coulomb, a meter apart, push on each other with 9 billion newtons. So long before you had that much, the pile would stop every electron that was still on its way.",
    ],
    fix: "What gets used up in the lamp is energy. The charge that goes in comes out again. Count it like water in a pipe: what flows in must flow out, or the amount inside changes.",
    always: "In equals out. If it doesn't, charge is piling up.",
  },
  {
    id: "like-repels-like", habit: "names", name: "Treated currents like charges",
    thinking: "Like charges push each other apart, and we all learn that early. Two equal currents look like two of a kind, so it seems they should push each other apart as well.",
    why: [
      "A wire with a current isn't charged. For every electron drifting along there's an atom that has lost one. So the rule for charges has nothing to work on.",
      "Hold two loose wires side by side and send a strong current through both, the same way. They snap together. The same thing happens in a loose coil, which gets shorter when you switch the current on.",
    ],
    fix: "Take it in two steps. First find the field of one wire at the place of the other, and then the push on the current there. It comes out opposite to the rule for charges.",
    always: "Currents the same way pull together, and opposite ones push apart.",
  },
  {
    id: "direction-lost", habit: "direction", name: "Lost track of the direction",
    thinking: "A lot of things here have a direction or a sign: a motion, a field, a current, a negative charge. Each of them can flip the result, and you have to use your hand in the right order too. If you miss one of them or count it twice, the answer points exactly backward.",
    why: [
      "Test your method on a case you know. Two currents the same way have to pull together, and whatever flows away has to make a sum smaller. If your method says the opposite, there's a sign wrong somewhere.",
      "The order matters because v × B and B × v are opposite arrows. It's like a screw, which goes in when you turn it one way and comes out when you turn it the other.",
    ],
    fix: "Give everything an arrow or a sign before you begin. To find a push, curl your fingers from v to B the shorter way, and your thumb shows it. If the charge is negative, flip the answer at the very end.",
    always: "Signs and arrows first, then curl from v to B, and flip it for a negative charge.",
  },
  {
    id: "sum-for-field", habit: "names", name: "Mixed up the field and the circulation",
    thinking: "There's a field at every point of the loop, so it seems the loop has to count that wire. Or it goes the other way: the circulation comes out as zero, so it seems there's no field. Either way, the field at a point and the sum around the loop got taken for the same thing.",
    why: [
      "Walk around a city block on a windy day. On one street the wind is at your back, and on the next it's in your face. The total for the whole trip may be zero, but you certainly felt wind along the way.",
      "A loop beside a wire is like that. The field helps you on one side and works against you on the other, and it cancels exactly. The total is only different from zero if a current goes through the loop.",
    ],
    fix: "Imagine a film stretched across the loop, and count the currents that pierce it, with their signs. That gives you the circulation. It tells you nothing about the field at any one point.",
    always: "The circulation counts what goes through. The field feels everything nearby.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Took the wrong power",
    thinking: "Twice as far and half as strong. Twice as far and a quarter. Twice as thick and four times the area. Each of these rules is true for something, and in a hurry it's easy to grab the wrong one.",
    why: [
      "The field of a long wire goes around it in circles. At twice the distance the circle is twice as long, but the circulation is the same, so the field has to be half as strong. The rule with a quarter belongs to a small ball of charge.",
      "The push between two wires depends on both currents. Double both of them and the push is four times as large, but double only one and it's just twice as large.",
    ],
    fix: "Write the rule down and put in a factor for every letter that has changed. Then multiply.",
    always: "Ask which letters have changed, and what power each one has in the rule.",
  },
  {
    id: "outside-rule-inside", habit: "limits", name: "Used the outside rule inside",
    thinking: "Outside a wire the field is 0.2 × I / r, and the closer you come, the stronger it gets. It seems natural that this would go on into the metal, all the way to the center.",
    why: [
      "Go to the very center of the wire. The rule would give you an infinite field there. But the current is spread evenly around you, so no side can win, and the field at the center is zero.",
      "A small circle inside the wire only catches part of the current. At half the radius it has a quarter of the area, so it catches a quarter of the current. The circle is also half as long, and that makes half the field at the surface.",
    ],
    fix: "Draw a circle through the place you want, and count only the current that passes inside it.",
    always: "Inside a wire, count only the current closer to the center than you are.",
  },
  {
    id: "units-slip", habit: "units", name: "Lost a unit or a power of ten",
    thinking: "The numbers in this lesson are awkward, with millionths of a tesla, square millimeters, wires a few centimeters apart, and billions of billions of electrons. Getting them all into matching units takes some care, and it's easy to miss a step.",
    why: [
      "The rule B = 0.2 × I / r gives millionths of a tesla if the distance is in meters. Two centimeters is 0.02 m. If you put in 2, you get the field two meters away, which is a hundred times weaker.",
      "It helps to compare with something you know. The Earth's field is about 50 millionths of a tesla, and a wire with 10 amperes beats it only within a few centimeters.",
    ],
    fix: "Write every length in meters before you use the rule, and put the unit next to your result.",
    always: "Turn centimeters into meters first. Then compare with the Earth's 50 millionths.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you do need it. But it comes from the middle of the calculation. It may be the field instead of the force, the push on one meter instead of on five, or one of two parts.",
    why: [
      "There are often two jobs to do here. One wire makes a field, and then another one feels it. If you stop after the first half, you have teslas and not newtons.",
      "It's the same with the push on one meter of wire. A coil has many meters in it, and every one of them gets pushed.",
    ],
    fix: "Before you answer, say what your number is and what unit it has. Then compare that with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Flipped the rule over",
    thinking: "You had the right numbers, but one of them ended up on the wrong side of the fraction, or you multiplied where you should have divided. With N, q, v, I and B all in one lesson, that happens fast.",
    why: [
      "Ask what has to happen in a simple case. A thicker wire has more electrons in each millimeter, so they can go slower for the same current. That means the area belongs on the bottom.",
      "The units tell you too. Amperes are coulombs per second. Divide them by coulombs per millimeter and you're left with millimeters per second, which is a speed.",
    ],
    fix: "Before you calculate, go through the numbers and ask: if this one grows, does the answer grow or shrink?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One thing in the question stands out, and you worked with that. The other one is quieter and easy to miss: the second wire, the electric push next to the magnetic one, the other kind of charge, or the row that seems to stand still.",
    why: [
      "The full force law has two pieces, q E and q v × B, and a wire has two rows, the atoms and the electrons. Nature always counts both.",
      "Pushes of 3 and 1 make 4 if they point the same way and 2 if they're opposite. If you only see the larger one, you're off in both cases.",
    ],
    fix: "Make a list first. Which fields are there, which wires, which kinds of charge? Then give each one its number and its sign.",
    always: "Write the whole list first, and check it off once more at the end.",
  },
  {
    id: "views-mixed", habit: "viewpoint", name: "Mixed up two points of view",
    thinking: "There's one wire and one charge, so it seems that everybody should find the same things: a neutral wire, a magnetic push, the same spacing of the atoms. So what someone measures beside the wire gets carried over to the rider.",
    why: [
      "A tree rushes past the train but stands still for the farmer, and nobody is surprised by that. A speed depends on who measures it, and so does everything that contains a speed: v × B, the squeezing of a row, and the charge on each meter.",
      "What everybody agrees on is what happens, such as whether the charge hits the wire, and how much charge there is altogether.",
    ],
    fix: "Pick one observer and stay with that one. Use the speeds, fields and spacings that this observer finds, and compare with the other one only at the very end.",
    always: "One observer at a time: whose speed is it, and whose fields?",
  },
  {
    id: "speed-changes-charge", habit: "change", name: "Let the charge grow with speed",
    thinking: "A moving row is squeezed, so there's more charge on each meter. A fast thing also gets harder and harder to speed up. So it seems that the charge itself should grow with speed.",
    why: [
      "Ten people standing in a line move closer together. Now there are more of them on each meter, but there are still ten people.",
      "Or heat a spoon. Its light electrons and its heavy atoms change their speeds by very different amounts, so if speed changed charge, every hot spoon would be charged and crackle. It doesn't, and experiments have checked this balance to one part in a billion billion.",
    ],
    fix: "Keep two questions apart. How much charge is there? Everyone gets the same answer. How much is there on each meter, or in each cubic meter? That depends on who's looking.",
    always: "The charge stays the same. Only the room it takes up changes.",
  },
  {
    id: "drawing-is-real", habit: "picture", name: "Took the drawing for the real thing",
    thinking: "Field lines and the right-hand rule are in every book, as if they were part of nature. A thread tied to a magnet would move along with it, and a left hand really is different from a right one. So it seems that both should make a difference in the world.",
    why: [
      "Nobody has ever measured the speed of a field line. What you can measure is the push on a charge, here and now, and for that you need E, B and the speed of the charge. The lines never come into it.",
      "As for the hand, you use it twice, once to draw B and once to get the push from it. With the left hand both steps flip, and two flips cancel. The wires still pull together.",
    ],
    fix: "Ask what an instrument could show, such as a push, a path or a moving pointer. Arrows, lines and hands are only our way of keeping track.",
    always: "Ask for the push on a charge. The lines are only a drawing.",
  },
];

/** A likely wrong number: how it came about, whose mistake it is, and the work. */
const slip = (value: number, why: string, mistake: string, ...work: string[]): Made["wrong"][number] & { value: number } => ({ value, why, mistake, ...(work.length > 0 && { work }) });
/** Asks a typed problem as a choice in some of the cases. */
const orChoose = (r: Random, m: Made, share = 0.35): Made => {
  if (!m.typed || !r.chance(share)) return m;
  const { typed, ...rest } = m, text = (v: unknown) => `${num(v as number)} ${typed.unit}`.replace(" %", "%").trim();
  return { ...rest, right: { ...m.right, text: text(m.right.value) }, wrong: r.some(m.wrong, r.int(2, 3)).map((w) => ({ ...w, text: text(w.value) })) };
};
/** A small length as a plain decimal, 0.0004, so that it can stand below a line. */
const flat = (x: number): string => String(round(x, 4));
/** One ampere, one meter away: millionths of a tesla. And once around one ampere. */
const NEAR = 0.2, ONCE = 1.26;
/** The field of a long wire by adding up its short pieces, each of which gives 0.1 × current × length × (distance to the side) / (distance)³. In millionths of a tesla. */
const pieces = (I: number, r: number) => area((t) => (0.1 * I * r * (r / Math.cos(t) ** 2)) / (r / Math.cos(t)) ** 3, -Math.PI / 2, Math.PI / 2, 400);
/** What a plus charge feels: v × B, written out part by part. East, north, up. */
type Arrow = readonly [number, number, number];
const WAYS: readonly (readonly [string, Arrow])[] = [["east", [1, 0, 0]], ["west", [-1, 0, 0]], ["north", [0, 1, 0]], ["south", [0, -1, 0]], ["up", [0, 0, 1]], ["down", [0, 0, -1]]];
const cross = (a: Arrow, b: Arrow): Arrow => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const nameOf = (a: Arrow) => WAYS.find(([, w]) => w.every((x, i) => Math.abs(x - a[i]) < 1e-9))![0];
/** Baths, their ions, and the coulombs that each kind carries in a second. The shares are those of nature: in acid the light hydrogen ions do four fifths of the work, in salt water the chloride ions a little more than half. */
const IONS: readonly (readonly [bath: string, plus: string, minus: string, shares: readonly (readonly [number, number])[]])[] = [
  ["a trough of salt water", "sodium", "chloride", [[0.2, 0.3], [0.4, 0.6], [0.6, 0.9], [0.8, 1.2], [1.2, 1.8]]],
  ["the acid of a car battery", "hydrogen", "sulfate", [[0.8, 0.2], [0.4, 0.1], [1.2, 0.3], [1.6, 0.4], [2.4, 0.6]]],
  ["a bath for copper-plating spoons", "copper", "sulfate", [[0.2, 0.3], [0.4, 0.7], [0.3, 0.5], [0.6, 1.1], [0.8, 1.3]]],
];
/** Speeds whose shrinking factor is a round number. */
const SPEEDS = [[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]] as const;
/** How many things a rider finds on each meter: the row has `n` on a meter and runs at `v`, the rider at `u`. Found from where they all are at one moment of the rider. */
const onAMeter = (n: number, v: number, u: number) => { const s = Math.sqrt(1 - u * u), place = (i: number) => { const x0 = i / n, t = (u * x0) / (1 - u * v); return (x0 + v * t - u * t) / s; }; return 1000 / Math.abs(place(1000) - place(0)); };
const densityCases = fromCases({
  1: [
    (r) => {
      const [thing, story] = r.pick([["A piece of iron", "is heated from 20 to 300 °C, and its electrons and atoms change their speeds by very different amounts"], ["A uranium atom", "has 92 electrons, and the inner ones move at more than half the speed of light"], ["A silver spoon", "is cooled with liquid air, and everything in it moves more slowly"], ["A mercury atom", "has 80 electrons, and the innermost ones move at more than half the speed of light"], ["A steel ball", "is flown around in a jet at 900 km/h"]] as const);
      return {
        question: `${thing} ${story}. Does that make it electrically charged?`,
        right: ["No, electrons and protons keep their charge at any speed", "Plus and minus were balanced before, and nothing has been added or taken away."],
        wrong: [["Yes, because fast electrons carry more charge than slow ones", "The charge of an electron doesn't depend on its speed at all. That's one of the best tested facts we have.", "speed-changes-charge"], ["Yes, because a moving row of electrons is squeezed and gets denser", "Denser means more on each meter, not more altogether. The number of electrons hasn't changed.", "speed-changes-charge"]],
        solution: ["Count the positive and the negative charges in it. There were equally many before.", "Motion doesn't change how many particles there are, and it doesn't change the charge of any of them. So the total is still zero."],
        sense: "If speed changed charge, every candle and every hot stove would crackle with sparks.",
        because: "Put it in a metal bowl on an electrometer, which shows the total charge inside. The pointer doesn't move, no matter how fast things are moving in there.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["a hydrogen molecule", "a helium atom"], ["a deuterium molecule", "a helium atom"]] as const);
      return {
        question: `Both ${a} and ${b} have two protons and two electrons, but the electrons move very differently in them. Experiments find both neutral to better than one part in a billion billion. What does that tell us?`,
        right: ["The charge of an electron doesn't depend on how it moves", "If it did, the balance couldn't come out as exactly zero in both of them."],
        wrong: [["The electrons move equally fast in both of them", "They don't, and that's what makes this such a good test.", "one-part-only"], ["The charge does change, but the protons make up for it", "The protons would have to know how fast the electrons are going, and make up for it exactly in every kind of atom.", "speed-changes-charge"]],
        solution: ["Each has two positive and two negative charges, but the electrons move differently in the two.", "If speed changed the charge even a little, at least one of them wouldn't be neutral. Both are."],
        sense: "One part in a billion billion is a 1 with 18 zeros after it. Few things in physics are known that well.",
        because: "A balloon full of this gas holds more than 10²³ electrons. Even a tiny leftover charge on each molecule would add up, and the gas would visibly push itself apart.",
      };
    },
  ],
  2: [
    (r) => {
      const who = r.pick(PEOPLE), thing = r.pick(["A charged rod", "A long charged tube", "A row of charged beads on a stick", "A charged ruler"]);
      return {
        question: `${thing} flies lengthwise past ${who} at a large fraction of the speed of light. Compared with someone who flies along with it, what does ${who} find?`,
        right: ["The same total charge on a shorter length", "The charge is the same for everybody. The length is shortened, so there's more charge on each meter."],
        wrong: [["More charge altogether, because there's more on each meter", "It's true that there's more on each meter. But there are also fewer meters, and the product stays the same.", "speed-changes-charge"], ["The same charge on each meter, and less altogether", "It gets shorter, but no charge falls off. The charges just move closer together.", "speed-changes-charge"]],
        solution: ["Ask about the total first. Everybody counts the same number of charges, so it's the same.", "Then ask about the length. It's shortened along the motion.", "The same charge on a shorter length means more on each meter."],
        sense: "Ten people on a bench are still ten people when they squeeze closer together.",
        because: "Let the charges pass a mark one by one and count them. You get the same count wherever you stand and however fast it all goes by.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), side = r.chance(0.5);
      return {
        question: `A flat charged plate flies past ${who} at high speed, ${side ? "edge first, so that it moves along its own surface" : "face first, so that it moves at a right angle to its surface"}. How does the charge on each square meter compare with what it is at rest?`,
        right: side ? ["It's larger, because the area shrinks", "One side of every square lies along the motion and is shortened. The charge in the square is the same."] : ["It's the same, because only the thickness shrinks", "Both sides of every square lie across the motion, so they aren't shortened."],
        wrong: side ? [["It's the same, because charge doesn't change", "The charge doesn't, but the area it sits on does.", "views-mixed"], ["It's smaller, because the plate gets smaller", "If the same charge sits on a smaller area, there's more of it on each square meter.", "upside-down"]] : [["It's larger, because everything that moves is squeezed", "Only lengths along the motion are shortened. Here that's the thickness of the plate.", "one-part-only"], ["It's larger, because a moving charge grows", "The charge is the same at any speed.", "speed-changes-charge"]],
        solution: ["The charge is the same for everybody, so look at the area.", side ? "One side of each square runs along the motion. That side is shortened, and the other isn't." : "Only what lies along the motion is shortened, and both sides of each square lie across it.", side ? "The same charge sits on a smaller area, so there's more on each square meter." : "So the area stays as it is, and so does the charge on each square meter."],
        sense: side ? "It's the row of electrons in the wire again, only wider." : "So the electric field in front of a plate like this isn't changed by the motion either.",
        because: side ? "Draw a square with ten charges in it, and then the same ten in a narrower rectangle. The second drawing is the more crowded one." : "Suppose two people fly toward each other with identical plates like this. They have to agree on whether the edges line up when the plates meet, so neither can find the other's plate smaller across.",
      };
    },
  ],
  3: [
    (r) => {
      const with_ = r.chance(0.5), who = r.pick(PEOPLE), [thing, plain] = r.pick([["a neutral wire", "wire"], ["a neutral bar of copper", "bar"], ["a neutral stream of glowing gas", "stream"]] as const);
      return {
        question: `A current runs to the right through ${thing}. ${who} flies along it to the ${with_ ? "right, with the current" : "left, against the current"}. What charge does ${who} find on it? Use new ρ = (ρ − v j/c²) / s.`,
        right: with_ ? ["Negative", "ρ is zero, j is plus and v is plus, so −v j/c² is negative."] : ["Positive", "ρ is zero, j is plus and v is minus, so −v j/c² is positive."],
        wrong: [with_ ? ["Positive", "That's for someone who goes against the current, the way the electrons do.", "direction-lost"] : ["Negative", "That's for someone who goes with the current. The electrons run against it, and if you go with them the charge is positive.", "direction-lost"], ["None, neutral is neutral for everybody", `Only the total of the whole closed loop is the same for everybody. In one piece of the ${plain} the rows are squeezed differently.`, "views-mixed"]],
        solution: ["For someone at rest it's neutral, so ρ = 0, and only the piece −v j/c² is left.", `j points to the right, so it's plus. ${who} flies to the ${with_ ? "right, so v is plus and the piece is negative" : "left, so v is minus and the piece is positive"}.`, `Check with the electrons, which run against the current, to the left. ${with_ ? `${who} flies toward them, so they pass faster than the atoms and are squeezed more. Minus wins.` : `${who} flies along with them, so it's the atoms that get packed more tightly. Plus wins.`}`],
        sense: "At the speed of a car this charge is far too small for any instrument. At the speed of an electron beam it isn't.",
        because: `A positive charge that flies along with ${who} is itself a small current ${with_ ? "the same way as this one, so it's pulled in. Only a negative" : "opposite to this one, so it's pushed away. Only a positive"} ${plain} does that to a positive charge at rest.`,
      };
    },
    (r) => {
      const [rho, j] = r.pick([[5, 3], [10, 6], [5, 4], [13, 5], [13, 12], [17, 8], [25, 7]] as const), rest = Math.sqrt(rho * rho - j * j), mine = `${num(rho)} and ${num(j)}`, plain = `${num(rho + 1)} and ${num(j + 1)}`;
      const [a, b] = r.pick([[rest * 1.25, rest * 0.75], [rest / 0.6, (rest * 4) / 3]].filter(([p, q]) => `${num(p, 4)} and ${num(q, 4)}` !== mine)), fit = `${num(a, 4)} and ${num(b, 4)}`;
      return {
        question: `One person finds the density ${rho} and the current density ${j} in a cloud of charge, with c = 1. Someone else moves along the same line at a different speed. Which pair could that person find?`,
        right: [fit, `ρ² − j² is the same for everybody. Here it's ${rho * rho} − ${j * j} = ${num(rest * rest)}, and for this pair it's ${num(a * a, 4)} − ${num(b * b, 4)} = ${num(rest * rest)} as well.`],
        wrong: [[plain, `The plain difference is the same, but it's the squares that count: ${(rho + 1) ** 2} − ${(j + 1) ** 2} = ${(rho + 1) ** 2 - (j + 1) ** 2}.`, "wrong-power"], [`${rho} and 0`, "Someone who flies along with the cloud finds no current, but also a smaller density, because for that person nothing is squeezed.", "views-mixed"]],
        solution: ["ρ and j mix like energy and momentum. There the square of the mass, E² − p², is the same for everybody.", `So ρ² − j² is the same for everybody too. Here it's ${rho * rho} − ${j * j} = ${num(rest * rest)}.`, `Try the pairs. Only the pair ${fit} gives ${num(rest * rest)} again.`],
        sense: `Someone who flies along with the cloud finds the density ${num(rest)} and no current. That's the smallest density anybody can find.`,
        because: `For this person the cloud's speed would be ${num(b / a)} of the speed of light, where the shrinking factor is ${num(Math.sqrt(1 - (b / a) ** 2))}. Undo the squeezing and the density at rest is ${num(rest)}, the same as before.`,
      };
    },
  ],
});

const pushCases = fromCases({
  1: [
    (r) => {
      const [what, story, v] = r.pick([["A proton", "flies due north, exactly along the magnetic field at that place", "0°"], ["An electron", "comes from the Sun and flies exactly along a line of the Earth's magnetic field", "0°"], ["A charged drop", "is shot along the axis of a long coil, where B points along the axis too", "0°"], ["An electron", "flies exactly against the direction of B, straight into the field", "180°"]] as const);
      return {
        question: `${what} ${story}. What does the magnetic field do to it?`,
        right: ["Nothing", `The angle between its motion and B is ${v}, and the sine of that is zero. No part of the motion goes across B.`],
        wrong: [["It speeds it up", "An electric field would do that. A magnetic push is always at a right angle to the motion, so it can't change the speed.", "like-electric"], ["It bends its path into a circle", "That happens to a charge that moves across B. This one isn't moving across it at all.", "angle-forgotten"]],
        solution: ["The magnetic push is q v B sin θ, where θ is the angle between the motion and B.", `Here θ is ${v}, so sin θ is 0. There's no push, however fast it goes and however strong B is.`],
        sense: "That's why charged particles from space can slide in along the field lines near the poles, where they make the northern lights.",
        because: "Imagine turning the whole picture around the line of flight. Nothing changes, so no sideways direction is better than any other, and a push would have to pick one.",
      };
    },
    (r) => {
      const [thing, place] = r.pick([["A charged ball", "lies at rest between the poles of a strong magnet"], ["A charged grain of dust", "sits on a table beside a strong magnet"], ["A single electron", "is held still in the middle of a long coil that carries a current"], ["A charged bead", "is glued to the end of a bar magnet"]] as const);
      return {
        question: `${thing} ${place}. There's no electric field. How does B push it?`,
        right: ["Not at all, because it's at rest", "The push is q v B sin θ, and v is zero."],
        wrong: [["Along B, away from the north pole", "That's how an electric field treats a positive charge. B never pushes a charge along itself, and it doesn't push a charge at rest at all.", "like-electric"], ["Sideways, at a right angle to B", "It would be pushed sideways if it moved. But it isn't moving, and there's a v in the rule.", "like-electric"]],
        solution: ["The whole push is q (E + v × B), and there's no E here.", "The charge is at rest, so v is zero, and v × B is zero too. Nothing is left."],
        sense: "Magnets pull on iron because of what the electrons in its atoms are doing, not because of charge sitting around on it.",
        because: "To test for a magnetic field you use the same charge twice, once at rest and once in motion. Whatever it feels at rest is called electric, by definition.",
      };
    },
    (r) => {
      const [what, where] = r.pick([["An electron", "between the coils of an old television tube"], ["A proton", "in the ring of a particle accelerator"], ["A charged particle from the Sun", "high above the equator"], ["An electron beam", "between two magnets"]] as const);
      return {
        question: `${what} flies straight across a magnetic field ${where}. There's no electric field. What happens to its speed?`,
        right: ["The speed stays the same, and only the direction changes", "The push is at a right angle to the motion at every moment. A push like that turns things but does no work."],
        wrong: [["It gets faster and faster, because it's pushed all the time", "A push from the side doesn't make anything faster. The Earth pulls on the Moon all the time, and the Moon doesn't get faster and faster either.", "like-electric"], ["It gets slower and slower, because the field holds it back", "For that, part of the push would have to point backward, and no part of it does.", "like-electric"]],
        solution: ["The magnetic push is q v × B, and that's always at a right angle to v.", "Work takes a force along the motion. Here no part of the force points that way, so the energy doesn't change. The path bends into a circle at the same speed."],
        sense: "In an accelerator the magnets only steer. The speed comes from electric fields.",
        because: "Take a tiny step. The push adds a tiny arrow at a right angle to the velocity. By Pythagoras, the long side of such a thin triangle is as long as before.",
      };
    },
  ],
  2: [
    (r) => {
      const [vn, v] = r.pick(WAYS), [bn, b] = r.pick(WAYS.filter(([, w]) => w.every((x, i) => Math.abs(x) !== 1 || Math.abs(v[i]) !== 1))), minus = r.chance(0.4), up = nameOf(cross(v, b)), back = nameOf(cross(b, v)), [right, other] = minus ? [back, up] : [up, back];
      const what = minus ? r.pick(["An electron", "A negative ion", "A drop with a negative charge"]) : r.pick(["A proton", "A positive ion", "A drop with a positive charge"]), say = (w: string) => (w === "up" || w === "down" ? capital(w) : `To the ${w}`);
      return {
        question: `${what} flies ${vn === "up" || vn === "down" ? `straight ${vn}` : `to the ${vn}`}. The magnetic field there points ${bn === "up" || bn === "down" ? `straight ${bn}` : `to the ${bn}`}. Which way is it pushed?`,
        right: [say(right), minus ? `For a positive charge the thumb points ${up}. A negative charge is pushed the opposite way.` : `Curl the fingers of your right hand from ${vn} to ${bn}, and your thumb points ${up}.`],
        wrong: [[say(other), minus ? "That's right for a positive charge. This one is negative, so flip it at the end." : `The order got switched. Curl from the motion to B, from ${vn} to ${bn}, and not back.`, "direction-lost"], [say(bn), "That's the way B itself points. An electric field pushes a positive charge along itself, but a magnetic field never does.", "like-electric"], [say(vn), "That's the way it's already flying. The push is at a right angle to the motion.", "like-electric"]],
        solution: ["The push is at a right angle to the motion and to B. That leaves only two directions, and your hand picks one.", `Point the fingers of your right hand ${vn} and curl them the shorter way to ${bn}. Your thumb points ${up}, and that's v × B.`, minus ? `The charge is negative, so the push goes the opposite way: ${right}.` : `The charge is positive, so that's the way it's pushed: ${right}.`],
        sense: "Check it with a sketch. The push can't be along the motion, and it can't be along B.",
        because: `Turn the whole picture around the line of B until the motion has taken the place of the push. That takes a quarter turn, and for a ${minus ? "negative" : "positive"} charge it always goes the same way around B.`,
      };
    },
  ],
  3: [
    (r) => {
      const [what, deg] = r.pick([["A proton", 60], ["An electron", 45], ["A particle from the Sun", 30], ["An ion", 50]] as const);
      return {
        question: `${what} flies into a uniform magnetic field, at an angle of ${deg}° to its direction. There's no electric field. What path does it take?`,
        right: ["A spiral around B, moving along it at a steady speed", "The part of its motion across B gets bent into a circle. The part along B isn't pushed at all, so it just goes on."],
        wrong: [["A flat circle, like every charge in a magnetic field", "That's right when all of the motion goes across B. Here part of it goes along B, and nothing stops that part.", "angle-forgotten"], ["It turns until it's flying exactly along the field B", "For that, the part across B would have to die away. But the push only turns that part around and never changes its size.", "like-electric"]],
        solution: [`Split the motion into a part along B, with the cosine of ${deg}°, and a part across B, with the sine.`, "Along B there's no push, so that part never changes.", "Across B the push is at a right angle to the motion and always equally strong, so it bends that part into a circle.", "Put the two together and you get a spiral around the direction of B, like a corkscrew."],
        sense: "Particles that the Earth's field has caught travel this way, spiraling along the field lines from one pole to the other.",
        because: "Ride along at the speed of the part along B. From there the particle just goes around in a circle, and nothing pushes it forward or back.",
      };
    },
    (r) => {
      const [device, job] = r.pick([["a particle accelerator", "protons"], ["an old television tube", "electrons"], ["a hospital's radiation machine", "electrons"]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who} has put only magnets into ${device} and wonders why the ${job} don't get any faster, however strong the magnets are. What's missing?`,
        right: ["An electric field, because steady magnets can only turn them", "The magnetic push is at a right angle to the motion, so it does no work."],
        wrong: [["Even stronger magnets, because the push grows with the field B", "It does grow with B. But it stays at a right angle to the motion, so the circles only get tighter.", "like-electric"], [`A magnetic field that points along the motion of the ${job}`, "Along B there's no magnetic push at all, so that would do even less.", "angle-forgotten"]],
        solution: ["To get faster, a thing needs a push along its motion. Only that does work.", "The magnetic push is q v × B, and it has no part along v, whatever B is.", "So the energy has to come from q E. The magnets are there to steer."],
        sense: "Every accelerator has both, electric fields that push the beam and magnets that lead it, often around to be pushed again.",
        because: "If a steady magnet could speed up charges, it would hand out energy forever without getting any weaker. That can't be.",
      };
    },
  ],
});

const ideas: Idea[] = [
  {
    id: "sideways-push", name: "The sideways push of B", concept: true,
    spot: "A single charge moves or sits still in a magnetic field, and you're asked for its push, its path or its speed.",
    teach: [
      "Imagine a field of tall grass, all combed in one direction. Walk along the blades and they let you through. Walk across them and they brush against you. B is like the direction of the combing, because it only notices motion that goes across it.",
      "But the push itself is stranger than grass. It doesn't hold you back. It pushes you sideways, at a right angle to your motion and to B as well. To picture three directions like that, look at the corner of a room. You walk along one edge of the floor, B runs along the other, and the push goes along the edge that rises to the ceiling.",
      "A push from the side turns you, and a moment later it's from the side again. So the path becomes a circle and the speed stays the same. No steady magnetic field has ever made a charge faster.",
      "The size is q v B sin θ. The sine is 1 if you go straight across B and 0 if you go along it. Your right hand tells you which sideways direction it is. Curl your fingers from v to B, and your thumb shows the push on a positive charge.",
    ],
    see: {
      demo: { plot: "cyclotron" },
      guess: "Protons flying at 5 million meters per second across a field are bent into circles. In a field of 1 tesla the radius is 5.2 cm. What is it in half the field? And what if they're twice as fast? Guess, then move along the curve and change the speed.",
      saw: "In 0.5 tesla the radius is 10.4 cm, twice as large, because the weaker push bends the path less. At 10 million meters per second in 1 tesla it's 10.4 cm as well. But the time for one trip around stays 65.6 billionths of a second, because the faster proton has just that much farther to go.",
    },
    plan: [
      "Is the charge moving? If not, B does nothing.",
      "Find the angle between the motion and B. Only the part across B counts, and that's v sin θ.",
      "The size of the push is q × v sin θ × B.",
      "For the direction, curl your right fingers from v to B and look at your thumb. Flip it for a negative charge.",
      "Remember that this push never changes the speed.",
    ],
    say: {
      ask: "A magnet keeps pushing on a flying electron. Why doesn't the electron get faster and faster?",
      points: ["The push is at a right angle to the motion", "Only a push along the motion does work", "So the energy and the speed stay the same", "The direction changes, and the path becomes a circle"],
      model: "Because the push always comes from the side. To make something faster you have to push it along its motion. A push from the side only turns it, like the leash of a dog that's running around you. A moment later the electron is flying in a new direction, and the push is exactly from the side again. So it goes around in a circle, always at the same speed.",
    },
    step: "What v × B means",
    before: { lesson: "electromagnetism", what: "the law F = q (E + v × B), which gives the push of both fields on one charge" },
    make: (r, level): Made | null => {
      if (r.chance(level === 2 ? 0.35 : 0.45)) return pushCases(r, level);
      const [what, unit] = r.pick([["A charged marble", "nC"], ["A charged ping-pong ball", "nC"], ["A charged plastic bead", "nC"], ["A charged hailstone", "nC"]] as const), q = r.pick([0.2, 0.5, 1, 2, 3, 4, 5]), v = r.pick([10, 15, 20, 25, 30, 40, 50]), B = r.pick([0.2, 0.3, 0.4, 0.5, 0.8, 1, 1.5, 2]);
      if (level === 1) {
        const deg = r.pick([90, 90, 30, 150]), s = deg === 90 ? 1 : 0.5, F = q * v * B * s;
        return orChoose(r, {
          question: `${what} carries ${num(q)} ${unit} (billionths of a coulomb). It flies at ${v} m/s through a field of ${num(B)} T, ${deg === 90 ? "straight across the direction of the field" : `at an angle of ${deg}° to the direction of the field`}. How strong is the magnetic push, in billionths of a newton?`,
          right: { value: F, why: deg === 90 ? `Going straight across, the sine is 1, so ${num(q)} × ${v} × ${num(B)} = ${num(F)} billionths of a newton.` : `sin ${deg}° = 0.5, so ${num(q)} × ${v} × ${num(B)} × 0.5 = ${num(F)} billionths of a newton.` },
          wrong: [
            ...(deg === 90 ? [slip(q * B, "The speed is missing. A charge at rest would feel nothing, so v has to be in there.", "one-part-only", `${num(q)} × ${num(B)} = ${num(q * B)}`)] : [slip(q * v * B, `You used the whole speed. At ${deg}° only half of it goes across the field.`, "angle-forgotten", `${num(q)} × ${v} × ${num(B)} = ${num(q * v * B)}`), slip(q * v * B * 0.866, "You took the cosine. That gives the part along the field, and that part feels nothing.", "angle-forgotten", `${num(q)} × ${v} × ${num(B)} × 0.866 = ${num(q * v * B * 0.866)}`)]),
            slip((q * v * s) / B, "You divided by B, but a stronger field has to push harder.", "upside-down", `${num(q)} × ${v}${s === 1 ? "" : " × 0.5"} / ${num(B)} = ${num((q * v * s) / B)}`),
            slip(v * B * s, "That's the push on one billionth of a coulomb. The size of the charge has to count too.", "stopped-early", `${v} × ${num(B)}${s === 1 ? "" : " × 0.5"} = ${num(v * B * s)}`),
          ],
          typed: { unit: "nN", hint: "The push is q v B sin θ. How much of the motion goes across the field?" },
          solution: [deg === 90 ? "It flies straight across the field, so all of the motion counts: sin 90° = 1." : `Only the part of the motion across the field counts: ${v} × sin ${deg}° = ${num(v * s)} m/s.`, `The push is ${num(q)} × ${num(v * s)} × ${num(B)} = ${num(F)}. Since the charge is in billionths of a coulomb, this is in billionths of a newton.`],
          sense: "That's tiny. You only notice such pushes on very light things, like electrons.",
          proof: () => { const a = (deg * Math.PI) / 180, f = cross([q * v * Math.cos(a), q * v * Math.sin(a), 0], [B, 0, 0]); return Math.hypot(...f); },
        });
      }
      if (level === 2) {
        const E = r.int(2, 9) * 10 * q, extra = q * v * B, against = r.chance(0.4), total = against ? E - extra : E + extra;
        if (total <= 0) return null;
        return orChoose(r, {
          question: `${what} carries ${num(q)} nC. When it's held still at a certain spot, it's pushed upward with ${num(E)} nN. When it flies through the same spot at ${v} m/s, straight across the magnetic field there, it's pushed upward with ${num(total)} nN. How strong is the magnetic field, in tesla?`,
          right: { value: B, why: `Only the change in the push comes from B: ${num(Math.max(E, total))} − ${num(Math.min(E, total))} = ${num(extra)} nN. And ${num(extra)} / (${num(q)} × ${v}) = ${num(B)} T.` },
          wrong: [
            slip(total / (q * v), "You gave B credit for the whole push. Part of it was there before the charge moved, and that part is electric.", "one-part-only", `${num(total)} / (${num(q)} × ${v}) = ${num(total / (q * v))}`),
            slip((total + E) / (q * v), "You added the two pushes. What the motion brings is the difference between them.", "direction-lost", `(${num(total)} + ${num(E)}) / (${num(q)} × ${v}) = ${num((total + E) / (q * v))}`),
            slip(extra / q, "That's v B, the magnetic push per unit of charge. You still have to divide by the speed.", "stopped-early", `${num(extra)} / ${num(q)} = ${num(extra / q)}`),
            slip(E / q, "That's the electric field, in newtons per coulomb.", "one-part-only", `${num(E)} / ${num(q)} = ${num(E / q)}`),
          ],
          typed: { unit: "T", hint: "At rest it feels only q E. What has the motion added or taken away?" },
          solution: [`At rest there's only the electric push, q E = ${num(E)} nN.`, `In motion the electric push is still there, and the magnetic one makes the difference: ${num(extra)} nN ${against ? "less" : "more"}.`, `It flies straight across the field, so that's q v B, and B = ${num(extra)} / (${num(q)} × ${v}) = ${num(B)} T.`],
          sense: against ? "The magnetic push pointed down here, against the electric one. Send the charge back the other way and it would point up." : "Send the charge back the other way and the magnetic part would point down.",
          proof: () => solve((b) => { const f = (E + q * cross([v, 0, 0], [0, against ? -b : b, 0])[2]); return f - total; }, against ? 5 : 0, against ? 0 : 5),
        });
      }
      const [part, m, e, name] = r.pick([["A proton", 1.673e-27, 1.602e-19, "proton"], ["An electron", 9.109e-31, 1.602e-19, "electron"], ["An alpha particle", 6.645e-27, 3.204e-19, "alpha particle"]] as const), light = name === "electron", field = light ? r.pick([0.001, 0.002, 0.003, 0.005]) : r.pick([0.2, 0.4, 0.5, 0.8, 1, 1.2, 1.5]), speed = r.pick([1, 2, 3, 4, 5, 6, 8]) * 1e6, R = (m * speed) / (e * field), cm = 100 * R;
      if (cm > 200) return null;
      return orChoose(r, {
        question: `${part} has a mass of ${num(m, 4)} kg and a charge of ${num(e, 4)} C. It flies at ${num(speed)} m/s straight across a field of ${num(field)} T and is bent into a circle. What's the radius of the circle, in centimeters?`,
        right: { value: cm, why: `The magnetic push has to supply m v²/r, so q v B = m v²/r and r = m v / (q B) = ${num(R)} m.` },
        wrong: [
          slip(R, "That's right in meters, but the question asks for centimeters.", "units-slip", `m v / (q B) = ${num(R)} m`),
          slip((100 * m * speed * speed) / (e * field), "There's one v too many. The push has a v in it as well, so one of the two cancels.", "wrong-power", `m v² / (q B) = ${num((m * speed * speed) / (e * field))} m, or ${num((100 * m * speed * speed) / (e * field))} cm`),
          slip(1 / R, "The fraction is upside down. A faster particle has to make a larger circle.", "upside-down", `q B / (m v) = ${num(1 / R)}`),
          slip(2 * cm, "That's the diameter, all the way across the circle. The question asks for the radius.", "stopped-early", `2 × ${num(cm)} = ${num(2 * cm)}`),
        ],
        typed: { unit: "cm", hint: "Going around in a circle takes a force of m v²/r toward the center. Here the magnetic push supplies it." },
        solution: ["The push q v B is always at a right angle to the motion, so it does what a string does and keeps the particle on a circle.", "A circle takes a force of m v²/r, so q v B = m v²/r.", "One v cancels, which leaves r = m v / (q B).", `${num(m, 4)} × ${num(speed)} / (${num(e, 4)} × ${num(field)}) = ${num(R)} m, or ${num(cm)} cm.`],
        sense: "With twice the field the radius is half as large. With twice the speed it's twice as large, so each trip around takes the same time.",
        // Move it in small steps, always pushed from the side, until it flies backward. Then it is one width away.
        proof: () => { const w = (e * field) / m, T = Math.PI / w, end = moving({ vx: speed }, (b) => [-w * b.vy, w * b.vx], (b) => b.vx <= -speed * 0.9999999 || b.t >= T, T / 4000); return (100 * end.y) / 2; },
      });
    },
  },
  {
    id: "drift", name: "A current is charge on the move",
    spot: "You see amperes, coulombs, a cross-section or a drift speed. Or charge flows into something and out of it, and you're asked what becomes of it.",
    teach: [
      "Stand on a bridge over a road and count cars. If they're packed closely, a lot of them pass each minute even when they crawl. If they're far apart, they have to be fast to give the same count. A current is a count like that. It's the charge that passes one spot in a second, and an ampere is just a name for a coulomb per second.",
      "Copper is packed beyond belief. Each cubic millimeter holds 13.6 coulombs of electrons that are free to move. So to get 1 ampere through a wire of one square millimeter, they only have to creep 1/13.6 of a millimeter in a second. A snail is more than ten times as fast.",
      "If the wire gets thinner somewhere, the electrons have to go faster there, because just as many have to get through. Nothing is lost at a lamp or at a bend. What goes in comes out.",
      "That's a law of its own. If more charge flows out of a box than into it, the charge inside goes down by exactly the difference. In a steady current nothing piles up anywhere, so the current has to run in a closed loop.",
    ],
    plan: [
      "Say how much charge passes one spot in one second. That's the current, in coulombs per second.",
      "For the drift, write current = (charge in each cubic millimeter) × area × speed.",
      "Solve for the letter you want, and check that the units come out right.",
      "For a box or a junction of wires, do the bookkeeping: what flows in minus what flows out is what the charge inside gains each second.",
    ],
    say: {
      ask: "If electrons are slower than a snail, why does the lamp light up at once?",
      points: ["The wire is full of electrons everywhere", "They all start to drift at nearly the same moment", "The ones in the lamp were already there", "It's the start that travels fast, not the electrons"],
      model: "Because nobody has to wait for the electrons from the switch. The wire and the lamp are already full of them, like a garden hose full of water. When I press the switch, the start is passed along the wire at nearly the speed of light, and all the electrons begin to creep at almost the same moment. The ones that heat the lamp were in the lamp all along.",
    },
    see: {
      demo: { module: "circuit", params: { voltage: 12, resistance1: 2, resistance2: 10, parallel: 0 }, sliders: ["parallel", "resistance1", "resistance2"] },
      guess: "Two bulbs sit in one loop, one after the other, and the second one uses five times as much energy as the first. How many amperes flow before the first bulb, between the two, and after the second? Then wire them side by side. How much does the battery have to send out now?",
      saw: "One after the other, there's a single current for the whole loop, 1 A. Bulb 2 uses 10 W and bulb 1 only 2 W, but no current is missing after either of them. Side by side, the battery sends out 7.2 A. Bulb 1 gets 6 of those and bulb 2 gets 1.2, and where the two branches meet again, 7.2 A flows back.",
    },
    step: "An arrow, and a number for the whole wire",
    before: { lesson: "flux-and-circulation", what: "how to keep track of something that flows into a box and out of it" },
    make: (r, level): Made | null => {
      const [metal, dense] = r.pick([["copper", 13.6], ["copper", 13.6], ["silver", 9.4], ["aluminum", 29]] as const), who = r.pick(PEOPLE);
      if (level === 1) {
        const kind = r.int(0, 3);
        if (kind === 3) {
          const L = r.pick([3, 5, 8, 10, 20, 50, 100]), v = r.pick([0.05, 0.08, 0.1, 0.2]), hours = (L * 1000) / v / 3600, thing = r.pick(["lamp", "bell", "motor", "heater"]), right = `At once, because the electrons in the ${thing} start to move too`;
          return {
            question: `A switch is ${L} m of wire away from ${an(thing)}. When the current flows, the electrons drift at ${v} mm/s. ${who} presses the switch. When does the ${thing} start to work?`,
            right: { text: right, value: "at once", why: "The wire is full of electrons everywhere, even at the far end. The start is passed along at nearly the speed of light." },
            wrong: [
              { text: "At once, because electrons run nearly as fast as light", value: "fast", why: `They drift at ${v} mm/s, and that's slower than a snail. It's only the start that travels fast.`, mistake: "fast-electrons" },
              { text: `After ${num(hours)} hours, when the electrons from the switch arrive`, value: "late", why: "That's how long the electrons from the switch need. But nobody has to wait for them, because the wire is already full.", mistake: "one-part-only", work: [`${num(L * 1000)} / ${v} = ${num((L * 1000) / v)} s`, `${num((L * 1000) / v)} / 3,600 = ${num(hours)} hours`] },
            ],
            solution: [`The wire and the ${thing} are full of free electrons, like a hose that's full of water.`, `When the switch is pressed, they all start to drift at nearly the same moment. The ones in the ${thing} do the work at once, and they were there all along.`],
            sense: `An electron that's at the switch now won't get to the ${thing} for another ${num(hours)} hours.`,
            // Two clocks: the start runs at about 200,000 km/s, the electrons at the drift speed.
            proof: () => { const signal = L / 2e8, creep = (L * 1000) / v; return signal < 0.001 && creep > 3600 ? "at once" : "late"; },
          };
        }
        if (kind === 0) {
          const A = r.pick([0.5, 0.75, 1, 1.5, 2, 2.5, 4, 6, 10, 16]), I = r.pick([0.5, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20]), v = I / (dense * A);
          if (I / A > 10 || v < 0.01) return null;
          return orChoose(r, {
            question: `${capital(an(metal))} wire has a cross-section of ${many(A, "square millimeter")} and carries ${many(I, "ampere")}. The free electrons in each cubic millimeter of ${metal} carry ${dense} coulombs. How fast do they drift, in millimeters per second?`,
            right: { value: v, why: `Each millimeter of the wire holds ${dense} × ${num(A)} = ${num(dense * A)} coulombs, and the current is ${num(I)} C per second: ${num(I)} / ${num(dense * A)} = ${num(v)} mm/s.` },
            wrong: [
              slip(I / dense, "The cross-section is missing. A thicker wire holds more electrons in each millimeter, so they can go slower.", "one-part-only", `${num(I)} / ${dense} = ${num(I / dense)}`),
              slip((dense * A) / I, "The fraction is upside down. More current has to mean more speed.", "upside-down", `${num(dense * A)} / ${num(I)} = ${num((dense * A) / I)}`),
              slip((I * A) / dense, "The cross-section belongs on the bottom. In a thicker wire the electrons go slower.", "upside-down", `${num(I)} × ${num(A)} / ${dense} = ${num((I * A) / dense)}`),
            ],
            typed: { unit: "mm/s", hint: "How many coulombs of electrons sit in one millimeter of this wire? How many have to pass in a second?" },
            solution: [`One millimeter of the wire is ${many(A, "cubic millimeter")}, so it holds ${dense} × ${num(A)} = ${num(dense * A)} coulombs of free electrons.`, `A current of ${many(I, "ampere")} brings ${many(I, "coulomb")} each second. So ${num(I)} / ${num(dense * A)} = ${num(v)} millimeters of electrons have to pass by in a second.`],
            sense: `At this speed an electron takes ${many(round(1000 / v / 3600, 2), "hour")} to go one meter. The lamp still lights at once, because the wire is already full of electrons.`,
            // Let a column of electrons walk past the window and count the coulombs of one second.
            proof: () => solve((u) => area(() => dense * A, 0, u, 50) - I, 0, 100),
          });
        }
        if (kind === 1) {
          const t = r.pick([2, 3, 5, 10, 15, 20, 30]), [thing, back, amps] = r.pick([["the wire to the headlight of a car", false, [2, 3, 4, 5]], ["the cable of a phone charger", false, [0.5, 1.5, 2, 2.5, 3]], ["the little bulb of a flashlight", false, [0.2, 0.3, 0.5]], ["a car battery that is being charged", true, [2, 3, 4, 5, 8]]] as const), I = r.pick(amps), Q = I * t * 60;
          return orChoose(r, {
            question: `A steady current of ${num(I)} amperes flows through ${thing}. How many coulombs pass ${back ? "into it" : "any one spot"} in ${t} minutes?`,
            right: { value: Q, why: `${num(I)} amperes means ${num(I)} coulombs every second, and ${t} minutes is ${num(t * 60)} seconds: ${num(I)} × ${num(t * 60)} = ${num(Q)}.` },
            wrong: [
              slip(I * t, "An ampere is a coulomb per second, not per minute.", "units-slip", `${num(I)} × ${t} = ${num(I * t)}`),
              slip((t * 60) / I, "You divided, but a stronger current has to bring more charge.", "upside-down", `${num(t * 60)} / ${num(I)} = ${num((t * 60) / I)}`),
              slip(I * 60, `That's the charge for one minute, and the current flows for ${t} of them.`, "stopped-early", `${num(I)} × 60 = ${num(I * 60)}`),
            ],
            typed: { unit: "C", hint: "One ampere is one coulomb per second. How many seconds are there?" },
            solution: [`One ampere is one coulomb per second, so ${num(I)} coulombs pass every second.`, `${t} minutes is ${t} × 60 = ${num(t * 60)} seconds, and ${num(I)} × ${num(t * 60)} = ${num(Q)} coulombs.`],
            sense: "All of this charge goes around the loop. None of it gets used up, and none of it stays behind.",
            proof: () => { let sum = 0; for (let s = 0; s < t * 60; s++) sum += I; return sum; },
          });
        }
        const ins = r.some([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 2), b = r.int(1, ins[0] + ins[1] - 1), out = ins[0] + ins[1] - b, [spot, wire] = r.pick([["A junction in the wiring of a car", "wire"], ["A junction box in a house", "wire"], ["A copper plate on a circuit board", "track"]] as const);
        return orChoose(r, {
          question: `${spot} joins four ${wire}s. All the currents are steady. ${num(ins[0])} A and ${num(ins[1])} A flow in through two of them, and ${num(b)} A ${b === 1 ? "flows" : "flow"} out through the third. How much does the fourth one carry, counted as plus if it flows out?`,
          right: { value: out, why: `In a steady current nothing piles up. What comes in is ${num(ins[0])} + ${num(ins[1])} = ${num(ins[0] + ins[1])} A, so ${num(ins[0] + ins[1])} − ${num(b)} = ${num(out)} A has to leave through the fourth.` },
          wrong: [
            slip(ins[0] + ins[1] + b, "You added all three. But what flows out through the third is already gone, so it has to be subtracted.", "direction-lost", `${ins[0]} + ${ins[1]} + ${b} = ${ins[0] + ins[1] + b}`),
            slip((ins[0] + ins[1]) / 2, "Nothing says that the two ways out share evenly. One of them is given.", "one-part-only", `(${ins[0]} + ${ins[1]}) / 2 = ${num((ins[0] + ins[1]) / 2)}`),
            slip(ins[0] + ins[1], "That's everything that comes in. Part of it leaves through the third.", "stopped-early", `${ins[0]} + ${ins[1]} = ${ins[0] + ins[1]}`),
            slip(-out, "The size is right. But as much has to flow out as in, so the fourth one carries current away.", "direction-lost", `${b} − ${ins[0] + ins[1]} = −${out}`),
          ],
          typed: { unit: "A", hint: "Nothing piles up in a steady current. So what has to be true of everything that comes in and everything that goes out?" },
          solution: ["The currents are steady, so the charge at the meeting point doesn't change. Each second, as much has to leave as comes in.", `In: ${ins[0]} + ${ins[1]} = ${ins[0] + ins[1]} A. Out: ${b} A and the fourth. So the fourth carries ${ins[0] + ins[1]} − ${b} = ${out} A out.`],
          sense: "If it didn't balance, charge would collect there every second and very soon stop the current.",
          proof: () => solve((x) => { let inside = 0; for (let s = 0; s < 100; s++) inside += ins[0] + ins[1] - b - x; return -inside; }, -100, 100),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const A1 = r.pick([1, 1.5, 2.5, 4, 6]), k = r.pick([2, 3, 4, 5]), thin = r.chance(0.6), v1 = r.pick([0.04, 0.05, 0.06, 0.08, 0.1, 0.12]), wide = r.chance(0.5), f = wide ? k * k : k, v2 = thin ? v1 * f : v1 / f;
          // More than about 12 amperes through a square millimeter would make the wire far too hot.
          if (dense * v2 > 12) return null;
          return orChoose(r, {
            question: `In ${an(metal)} wire the electrons drift at ${v1} mm/s. Farther along, the same wire has ${thin ? `only 1/${k} of` : `${k} times`} the ${wide ? "diameter" : "cross-section"}. The current is steady. How fast do the electrons drift there?`,
            right: { value: v2, why: `The same current has to pass everywhere. The cross-section there is ${thin ? `1/${f} of` : `${f} times`} what it is here${wide ? ", because it goes with the square of the diameter" : ""}, so the speed is ${thin ? `${f} times` : `1/${f} of`} what it is here: ${num(v2)} mm/s.` },
            wrong: [
              slip(thin ? v1 / f : v1 * f, thin ? "It's the other way around. With less room, the same number of electrons has to hurry." : "It's the other way around. With more room, the electrons can take their time.", "upside-down", `${v1} ${thin ? "/" : "×"} ${f} = ${num(thin ? v1 / f : v1 * f)}`),
              slip(v1, "It's true that the current is the same everywhere. The speed isn't, because the number of electrons in each millimeter has changed.", "one-part-only", `Still ${v1}`),
              ...(wide ? [slip(thin ? v1 * k : v1 / k, "You used the diameter. It's the cross-section that counts, and that goes with the square of the diameter.", "wrong-power", `${v1} ${thin ? "×" : "/"} ${k} = ${num(thin ? v1 * k : v1 / k)}`)] : [slip(thin ? v1 * k * k : v1 / k / k, "You squared the factor. That would be right for a diameter, but here the cross-section itself is given.", "wrong-power", `${v1} ${thin ? "×" : "/"} ${k * k} = ${num(thin ? v1 * k * k : v1 / k / k)}`)]),
            ],
            typed: { unit: "mm/s", hint: "Nothing piles up, so the same charge passes everywhere in a second. How much room does it have?" },
            solution: ["The current is steady, so just as many coulombs pass through each cross-section in a second.", "Coulombs per second is (charge in each cubic millimeter) × area × speed. The metal is the same, so area × speed has to stay the same.", `The area there is ${thin ? `1/${f} of` : `${f} times`} the area here${wide ? `, because the diameter counts twice: ${k} × ${k} = ${f}` : ""}. So the speed is ${v1} ${thin ? "×" : "/"} ${f} = ${num(v2)} mm/s.`],
            sense: "A river does the same thing. It runs fast where its bed is narrow and slowly where it's wide.",
            proof: () => { const I = dense * A1 * v1, A2 = wide ? A1 * (thin ? 1 / k : k) ** 2 : A1 * (thin ? 1 / k : k); return solve((u) => dense * A2 * u - I, 0, 100); },
          });
        }
        if (kind === 1) {
          const A = r.pick([0.75, 1, 1.5, 2.5, 4]), I = r.pick([0.5, 1, 2, 3, 5, 8]), L = r.pick([0.5, 1, 1.5, 2, 3, 5]), hours = (L * 1000 * dense * A) / I / 3600;
          if (I / A > 8 || hours > 200 || metal === "silver") return null;
          return orChoose(r, {
            question: `The ${metal} cord of a lamp is ${num(L)} m long and has a cross-section of ${many(A, "square millimeter")}. A steady current of ${num(I)} A flows, always the same way. The free electrons in each cubic millimeter carry ${dense} coulombs. How many hours does an electron need, on average, to get from one end of the cord to the other?`,
            right: { value: hours, why: `They drift at ${num(I)} / (${dense} × ${num(A)}) = ${num(I / dense / A, 4)} mm/s. To go ${num(L * 1000)} mm at that speed takes ${num((L * 1000 * dense * A) / I)} s, or ${num(hours)} hours.` },
            wrong: [
              slip(0, "It's true that the lamp lights at once. But the electrons that make it glow were already in it. The ones from the other end have a long way to creep.", "fast-electrons", "The lamp lights at once, so no time at all"),
              slip((L * 1000 * dense * A) / I, "That's in seconds. Divide by 3,600 to get hours.", "units-slip", `${num(L * 1000)} / ${num(I / dense / A, 4)} = ${num((L * 1000 * dense * A) / I)} s`),
              slip(hours / A, "You left out the cross-section, and it changes how many electrons there are in each millimeter, and so how fast they drift.", "one-part-only", `${num(I)} / ${dense} = ${num(I / dense, 4)} mm/s`, `${num(L * 1000)} / ${num(I / dense, 4)} = ${num((L * 1000 * dense) / I)} s, or ${num(hours / A)} hours`),
              slip((L * dense * A) / I, "You left the length in meters, but the drift is in millimeters per second.", "units-slip", `${num(L)} / ${num(I / dense / A, 4)} = ${num((L * dense * A) / I)}`),
            ],
            typed: { unit: "hours", hint: "First find the drift speed, from the current and the coulombs in each millimeter of the cord. Then find the time." },
            solution: [`One millimeter of the cord holds ${dense} × ${num(A)} = ${num(dense * A)} coulombs.`, `${capital(many(I, "coulomb"))} must pass each second, so the drift is ${num(I)} / ${num(dense * A)} = ${num(I / dense / A, 4)} mm/s.`, `The cord is ${num(L * 1000)} mm long: ${num(L * 1000)} / ${num(I / dense / A, 4)} = ${num((L * 1000 * dense * A) / I)} s.`, `Divide by 3,600 and you get ${num(hours)} hours.`],
            sense: "And the lamp still lights at once, because the electrons that heat it were in it before the switch was pressed.",
            // All the free charge in the cord has to come out at the end once.
            proof: () => { let held = 0; for (let i = 0; i < 1000; i++) held += dense * A * L; return held / I / 3600; },
          });
        }
        const [bath, p, m, shares] = r.pick(IONS), [plusI, minusI] = r.pick(shares), both = plusI + minusI;
        return orChoose(r, {
          question: `In ${bath} the positive ${p} ions drift to the right while the negative ${m} ions drift to the left. In each second, ${plusI} coulombs of positive charge pass the middle to the right, and −${minusI} coulombs of negative charge pass it to the left. How strong is the current, counted to the right?`,
          right: { value: both, why: `When negative charge leaves to the left, the right side gets more positive, just as it does when positive charge arrives. So the two add up: ${plusI} + ${minusI} = ${num(both)} A.` },
          wrong: [
            slip(Math.abs(plusI - minusI), "You let the two cancel, because they move opposite ways. But they also have opposite signs, and the two reversals make them help each other.", "direction-lost", `${Math.max(plusI, minusI)} − ${Math.min(plusI, minusI)} = ${num(Math.abs(plusI - minusI))}`),
            slip(plusI, "The negative ions carry current as well.", "one-part-only", `Only the positive ions: ${plusI}`),
            slip(minusI, "The positive ions carry current as well.", "one-part-only", `Only the negative ions: ${minusI}`),
          ],
          typed: { unit: "A", hint: "Think of the right end. What does each of the two flows do to its charge?" },
          solution: ["Watch the right half of it and keep track of its charge.", `The positive ions bring it ${many(plusI, "coulomb")} each second.`, `The negative ions leave it. It loses −${minusI} coulombs, and losing negative charge is the same as gaining positive charge, so that's ${minusI} coulombs more.`, `Altogether the right half gains ${plusI} + ${minusI} = ${many(both, "coulomb")} each second, and that's the current.`],
          sense: "The formula N q v takes care of this by itself. With q and v both negative, the product is positive.",
          proof: () => { let rightHalf = 0; for (let i = 0; i < 100; i++) { rightHalf += plusI; rightHalf -= -minusI; } return rightHalf / 100; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const inn = r.pick([5, 6, 8, 10, 12, 15]), out = r.pick([2, 3, 4, 5, 7, 9]), q0 = r.pick([10, 20, 30, 40, 50]), t = r.pick([4, 5, 8, 10, 12, 20]), gain = (inn - out) * t, Q = q0 + gain;
        if (inn === out || Q < 5) return null;
        return orChoose(r, {
          question: `A metal ball on a glass stand carries ${q0} nC (billionths of a coulomb). A thin beam brings it ${inn} nA, and ${out} nA leaks away through a damp thread. What's its charge after ${t} seconds?`,
          right: { value: Q, why: `Each second its charge changes by ${inn} − ${out} = ${num(inn - out)} nC. Over ${t} seconds that makes ${num(gain)}, and ${q0} were there already.` },
          wrong: [
            slip(gain, `That's only the change. The ball had ${q0} nC to begin with.`, "stopped-early", `(${inn} − ${out}) × ${t} = ${num(gain)}`),
            slip(q0 + inn * t, "You left out what leaks away.", "one-part-only", `${q0} + ${inn} × ${t} = ${q0 + inn * t}`),
            slip(q0 - gain, "The sign got flipped. If more flows in than out, the charge goes up, and otherwise it goes down.", "direction-lost", `${q0} − ${num(gain)} = ${num(q0 - gain)}`.replace("− −", "+ ")),
          ],
          typed: { unit: "nC", hint: "One nA is one nC per second. Do the bookkeeping: what was there, what comes in, what goes out?" },
          solution: ["Charge is never lost or made. So the charge on the ball changes by what flows in, minus what flows out.", `Each second that's ${inn} − ${out} = ${num(inn - out)} nC.`, `Over ${t} seconds it's ${num(inn - out)} × ${t} = ${num(gain)} nC.`, `There were ${q0} to begin with, so now there are ${q0} ${gain < 0 ? "−" : "+"} ${num(Math.abs(gain))} = ${num(Q)} nC.`],
          sense: "This is the law ∇·j = −(rate of change of ρ), for a whole box instead of a single point.",
          proof: () => { let q = q0; for (let i = 0; i < t * 100; i++) q += (inn - out) / 100; return q; },
        });
      }
      if (kind === 1) {
        const I = r.pick([0.1, 0.2, 0.5, 1, 2]), R = r.pick([1, 2, 5, 10, 15, 20]), limit = (R / 100) ** 2 * 3e6 / 8.99e9, t = limit / I;
        return orChoose(r, {
          question: `A wire that carries ${num(I)} A just ends in a metal ball with a radius of ${R} cm. Air sparks over when the field at the ball reaches 3 × 10⁶ V/m, and the field there is 8.99 × 10⁹ × Q / R². After how many microseconds (millionths of a second) has the current brought that much charge?`,
          right: { value: t * 1e6, why: `The most it can hold is Q = 3 × 10⁶ × ${num(R / 100)}² / (8.99 × 10⁹) = ${num(limit)} C. At ${num(I)} C per second it has that much after ${num(t)} s.` },
          wrong: [
            slip(t * 1e6 * 100 / R, "The radius has to be squared, because the field spreads over the whole surface of the ball.", "wrong-power", `3 × 10⁶ × ${num(R / 100)} / (8.99 × 10⁹) = ${num((R / 100) * 3e6 / 8.99e9)} C`, `${num((R / 100) * 3e6 / 8.99e9)} / ${num(I)} = ${num((t * 100) / R)} s`),
            slip(limit * I * 1e6, "You multiplied by the current, but a stronger current has to fill the ball sooner.", "upside-down", `${num(limit)} × ${num(I)} = ${num(limit * I)}, or ${many(limit * I * 1e6, "millionth")}`),
            slip(limit * 1e6, "That's the charge, in millionths of a coulomb. How long does the current need to bring it?", "stopped-early", `Q = ${num(limit)} C, or ${many(limit * 1e6, "millionth")}`),
          ],
          typed: { unit: "µs", hint: "First find the charge that makes the air spark over. Then ask how long the current needs to bring it." },
          solution: ["Where a wire ends, the charge has nowhere to go, so it piles up on the ball.", `The field reaches 3 × 10⁶ when Q = 3 × 10⁶ × ${num(R / 100)}² / (8.99 × 10⁹) = ${num(limit)} coulombs.`, `The current brings ${num(I)} C per second, so it takes ${num(limit)} / ${num(I)} = ${num(t)} seconds.`, `That's ${many(t * 1e6, "millionth")} of a second.`],
          sense: "That's no time at all, so a steady current can't just end somewhere. It's why every lamp needs one wire to bring the current and another to take it back.",
          proof: () => { const n = 2000, dt = (2 * t) / n; let q = 0, i = 0; while ((8.99e9 * q) / (R / 100) ** 2 < 3e6 && i < 10 * n) { q += (I * dt) / 10; i++; } return ((i - 0.5) * dt * 1e6) / 10; },
        });
      }
      const n1 = r.pick([2, 3, 4, 5, 8]), I = r.pick([0.3, 0.4, 0.6, 0.8, 1, 1.2, 2]), t = r.pick([5, 10, 20]), [first, second] = r.pick([["a bright lamp", "a dim lamp"], ["a motor", "a lamp"], ["a heater", "a small fan"], ["a loudspeaker", "a lamp"]] as const);
      const total = I * t * 60;
      return {
        question: `In one loop, a battery drives ${num(I)} A through ${first} and then through ${second}. The first uses ${n1} times as much energy as the second. ${who} measures the current between the two, and then after the second. What do the two meters show?`,
        right: { text: `${num(I)} A between them, and ${num(I)} A after the second`, value: "same", why: "What the first one takes is energy, not charge. Every coulomb that goes in comes out again." },
        wrong: [
          { text: `${num(I / (n1 + 1))} A between them, and nothing after the second`, value: "used", why: "That would mean current gets used up, so charge would vanish on the way. Nobody has ever seen charge vanish.", mistake: "current-used-up", work: [`${num(I)} / ${n1 + 1} = ${num(I / (n1 + 1))}`] },
          { text: `${num(I)} A between them, and less after the second`, value: "less", why: "The second one doesn't swallow charge either. Just as many coulombs leave it as enter it.", mistake: "current-used-up" },
        ],
        solution: ["The current is steady, so charge doesn't pile up or go missing anywhere in the loop.", "So the same number of coulombs per second passes everywhere, before the first one, between the two, and after both.", `In ${t} minutes, ${num(I)} × ${num(t * 60)} = ${num(total)} coulombs go in at one end, and ${num(total)} come out at the other.`, "They've given up energy along the way, like water running through a mill. The water is still there after the mill."],
        sense: "If current were used up, the battery would get back fewer electrons than it sends out, and it would soon be so strongly charged that sparks flew.",
        // Keep books of the charge in the first thing for a minute: only when as much leaves as enters does it stay neutral.
        proof: () => { const leaving = solve((x) => { let inside = 0; for (let s = 0; s < 60; s++) inside += I - x; return -inside; }, 0, 10); return Math.abs(leaving - I) < 1e-6 ? "same" : "used"; },
      };
    },
  },
  {
    id: "push-on-wire", name: "The push on a wire",
    spot: "A wire with a current, a coil or a loop sits in a magnetic field, and you're asked about a push, a weight or a turning effect.",
    teach: [
      "A wire in a magnetic field is like a ski lift full of people when the wind blows from the side. The wind pushes a little on each person. They can't fly off, because they're holding on, so the cable feels all those little pushes together.",
      "In the wire the riders are the electrons. Each one is pushed with q v B, and none of them can leave the metal. Now add up all the pushes in one meter. The number of electrons, their charge and their speed only come in as one product, and that product is the current. So one meter is pushed with I × B, and L meters with I L B.",
      "It doesn't matter whether many electrons go slowly or a few go fast. And as with a single charge, only the part of the wire that runs across B counts. A wire along B feels nothing.",
      "If you wind the wire into many turns, every turn is pushed, and that's why loudspeakers and motors have so many. In a loop, the two opposite sides carry the current in opposite directions, so one side is pushed up and the other down. The loop turns, and you have a motor.",
    ],
    plan: [
      "Find how much wire lies in the field. In a coil, count all the turns.",
      "Use only the part that runs across B, which is L sin θ.",
      "The push is I × L × B. Amperes, meters and teslas give newtons.",
      "For the direction, curl your right fingers from the current to B, and your thumb shows the push.",
      "If something hangs in balance, set the push equal to the weight.",
    ],
    say: {
      ask: "Why doesn't the push on a wire depend on how fast the electrons drift?",
      points: ["A faster electron is pushed harder", "But fewer of them are needed for the same current", "Number times charge times speed gives the current", "So only the current is left in the formula"],
      model: "It's true that each electron is pushed harder when it's faster. But if they're faster, the wire needs fewer of them on each meter for the same current. Many slow ones with a small push each, or a few fast ones with a large push each, give the same total. What counts is number times charge times speed, and that's just the current.",
    },
    step: "Count the push on one meter",
    before: { lesson: "electromagnetism", what: "the law F = q (E + v × B), which gives the push of both fields on one charge" },
    make: (r, level): Made | null => {
      const I = r.pick([0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 10]), B = r.pick([0.05, 0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.8, 1]);
      if (level === 1) {
        const kind = r.int(0, 2), L = r.pick(kind === 1 ? [2, 3, 4, 5, 6, 8] : [0.05, 0.1, 0.2, 0.25, 0.4, 0.5]), F = I * L * B, [story, ask] = ([[`A straight wire of ${num(L)} m lies straight across a field of ${num(B)} T`, "How hard is it pushed"], [`A thin wire of ${num(L)} m is wound into the coil of a loudspeaker, and all of it runs straight across a field of ${num(B)} T`, "How hard is the coil pushed"], [`Between the poles of a magnet, where B is ${num(B)} T, ${num(L)} m of a wire runs straight across the field`, "How hard is this piece pushed"]] as const)[kind];
        if (F < 0.005) return null;
        return orChoose(r, {
          question: `${story}. It carries ${many(I, "ampere")}. ${ask}?`,
          right: { value: F, why: `Each meter is pushed with I B = ${num(I)} × ${num(B)} = ${num(I * B)} N, and there's ${num(L)} m of it: ${num(F)} N.` },
          wrong: [
            slip(I * B, `That's the push on one meter. Here you have ${num(L)} m.`, "stopped-early", `${num(I)} × ${num(B)} = ${num(I * B)}`),
            slip((I * B) / L, "You divided by the length. But a longer wire holds more electrons, so it's pushed harder.", "upside-down", `${num(I)} × ${num(B)} / ${num(L)} = ${num((I * B) / L)}`),
            slip((I * L) / B, "You divided by the field, but a stronger field pushes harder.", "upside-down", `${num(I)} × ${num(L)} / ${num(B)} = ${num((I * L) / B)}`),
            slip(L * B, "The current is missing. Without a current there's no push.", "one-part-only", `${num(L)} × ${num(B)} = ${num(L * B)}`),
          ],
          typed: { unit: "N", hint: "The push on each meter is I B. How many meters are there?" },
          solution: [`The wire runs straight across the field, so each meter is pushed with I B = ${num(I)} × ${num(B)} = ${num(I * B)} N.`, `There's ${num(L)} m of wire in the field, so ${num(I * B)} × ${num(L)} = ${num(F)} N.`],
          sense: `That's about the weight of ${many(round((1000 * F) / g, 2), "gram")}.`,
          // Electron by electron: 8.5 × 10²⁸ in a cubic meter, in a wire of one square millimeter.
          proof: () => { const area1 = 1e-6, N = 8.5e28, e = 1.602e-19, v = I / (N * e * area1); return N * area1 * L * (e * v * B); },
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const deg = r.pick([30, 45, 60, 20, 50, 70]), s = Math.sin((deg * Math.PI) / 180), L = r.pick([0.2, 0.5, 1, 2, 3, 5]), F = I * L * B * s;
          return orChoose(r, {
            question: `A straight wire of ${num(L)} m carries ${many(I, "ampere")} through a uniform field of ${num(B)} T. The wire makes an angle of ${deg}° with the direction of the field. How hard is it pushed?`,
            right: { value: F, why: `Only the part across the field counts: sin ${deg}° = ${num(s)}. So ${num(I)} × ${num(L)} × ${num(B)} × ${num(s)} = ${num(F)} N.` },
            wrong: [
              slip(I * L * B, "You used the whole wire. That's only right when it runs straight across the field.", "angle-forgotten", `${num(I)} × ${num(L)} × ${num(B)} = ${num(I * L * B)}`),
              slip(I * L * B * Math.cos((deg * Math.PI) / 180), "You took the cosine. That gives the part along the field, and that part isn't pushed.", "angle-forgotten", `${num(I * L * B)} × ${num(Math.cos((deg * Math.PI) / 180))} = ${num(I * L * B * Math.cos((deg * Math.PI) / 180))}`),
              slip(I * B * s, `That's the push on one meter. This wire is ${num(L)} m long.`, "stopped-early", `${num(I)} × ${num(B)} × ${num(s)} = ${num(I * B * s)}`),
            ],
            typed: { unit: "N", hint: "Split the wire into a part along B and a part across it. Which one is pushed?" },
            solution: ["Electrons that drift along B feel nothing. Only the part of their motion across B counts.", `That part is sin ${deg}° = ${num(s)} of the whole.`, `So the push is I L B sin θ = ${num(I)} × ${num(L)} × ${num(B)} × ${num(s)} = ${num(F)} N.`],
            sense: `Straight across it would be ${num(I * L * B)} N, and along the field nothing. This is in between, as it should be.`,
            proof: () => { const a = (deg * Math.PI) / 180, f = cross([I * L * Math.cos(a), I * L * Math.sin(a), 0], [B, 0, 0]); return Math.hypot(...f); },
          });
        }
        if (kind === 1) {
          const mass = r.pick([5, 8, 10, 12, 15, 20, 30, 40]), L = r.pick([0.1, 0.2, 0.25, 0.4, 0.5]), field = r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.8, 1]), need = ((mass / 1000) * g) / (L * field);
          if (need > 20) return null;
          return orChoose(r, {
            question: `A straight wire of ${num(L)} m has a mass of ${mass} g and lies level, straight across a horizontal field of ${num(field)} T. Two loose leads bring in the current. How many amperes does it take for the wire to just float?`,
            right: { value: need, why: `The push I L B has to carry the weight, ${mass / 1000} × 9.8 = ${num((mass / 1000) * g)} N. So I = ${num((mass / 1000) * g)} / (${num(L)} × ${num(field)}) = ${num(need)} A.` },
            wrong: [
              slip(mass / 1000 / (L * field), "You used the kilograms as if they were newtons. The weight is m g.", "units-slip", `${mass / 1000} / (${num(L)} × ${num(field)}) = ${num(mass / 1000 / (L * field))}`),
              slip(need * 1000, "The mass is given in grams. To get newtons you need kilograms.", "units-slip", `${mass} × 9.8 / (${num(L)} × ${num(field)}) = ${num(need * 1000)}`),
              slip(need * L, "The length is missing. Each meter is pushed with I B, and this wire is shorter than a meter.", "one-part-only", `${num((mass / 1000) * g)} / ${num(field)} = ${num(need * L)}`),
            ],
            typed: { unit: "A", hint: "To float, the push up has to be as large as the weight. Set I L B equal to m g." },
            solution: [`The weight is ${mass / 1000} × 9.8 = ${num((mass / 1000) * g)} N.`, "The wire floats when the magnetic push points up and is just as large: I L B = m g.", `I = ${num((mass / 1000) * g)} / (${num(L)} × ${num(field)}) = ${num(need)} A.`],
            sense: "If you reverse the current, the push points down, and the wire presses on the table with twice its weight.",
            proof: () => solve((i) => { const a = (i * L * field) / (mass / 1000) - g; return a; }, 0, 1000),
          });
        }
        const turns = r.pick([20, 40, 50, 60, 80, 100, 120]), wide = r.pick([2, 2.5, 3, 4, 5]), field = r.pick([0.5, 0.8, 1, 1.2]), cur = r.pick([0.2, 0.3, 0.5, 0.8, 1, 1.5, 2]), F = cur * field * turns * Math.PI * (wide / 100);
        return orChoose(r, {
          question: `The coil of a loudspeaker has ${turns} turns and a diameter of ${num(wide)} cm. It sits in a gap where a field of ${num(field)} T points straight outward everywhere, across the wire. At one moment the current is ${num(cur)} A. How hard is the coil pushed?`,
          right: { value: F, why: `The wire in the field is ${turns} × π × ${num(wide / 100)} = ${num(turns * Math.PI * (wide / 100), 4)} m long, and I L B = ${num(cur)} × ${num(turns * Math.PI * (wide / 100), 4)} × ${num(field)} = ${num(F)} N.` },
          wrong: [
            slip(F / turns, `That's the push on one turn. All ${turns} turns are pushed the same way.`, "one-part-only", `${num(cur)} × π × ${num(wide / 100)} × ${num(field)} = ${num(F / turns)}`),
            slip(F * 100, "The diameter is in centimeters, but the rule needs meters.", "units-slip", `${num(cur)} × ${turns} × π × ${num(wide)} × ${num(field)} = ${num(F * 100)}`),
            slip(F / Math.PI, "You used the diameter as the length of one turn. Once around is π times the diameter.", "one-part-only", `${num(cur)} × ${turns} × ${num(wide / 100)} × ${num(field)} = ${num(F / Math.PI)}`),
          ],
          typed: { unit: "N", hint: "How long is the wire in the field? Go around once and multiply by the number of turns." },
          solution: [`Once around the coil is π × ${num(wide / 100)} = ${num(Math.PI * (wide / 100), 4)} m.`, `With ${turns} turns there's ${num(turns * Math.PI * (wide / 100), 4)} m of wire in the field, all of it straight across.`, `The push is I L B = ${num(cur)} × ${num(turns * Math.PI * (wide / 100), 4)} × ${num(field)} = ${num(F)} N.`],
          sense: "When the current reverses, so does the push. That's how the cone moves in and out with the music.",
          proof: () => area(() => cur * field * (wide / 200), 0, 2 * Math.PI * turns, 2000),
        });
      }
      if (r.chance(0.5)) {
        const a = r.pick([4, 5, 6, 8, 10, 12]), b = r.pick([3, 4, 5, 6, 8, 10]), turns = r.pick([1, 20, 50, 80, 100, 200]), cur = r.pick([0.5, 1, 2, 3, 5]), field = r.pick([0.1, 0.2, 0.3, 0.4, 0.5]), side = turns * cur * (a / 100) * field, torque = side * (b / 100);
        if (torque < 0.002) return null;
        return orChoose(r, {
          question: `The coil of a small motor is a rectangle with ${many(turns, "turn")}. Two of its sides are ${a} cm long and run straight across a field of ${num(field)} T, and they're ${b} cm apart. The other two sides run along the field at this moment. The current is ${num(cur)} A. The coil can turn around its middle line, which is parallel to the two sides that are pushed. How large is the torque, in newton-meters?`,
          right: { value: torque, why: `Each of the two sides is pushed with N I L B = ${num(side)} N, one up and one down, at half of ${b} cm from the axis. Together that's ${num(side)} × ${num(b / 100)} = ${num(torque)} N·m.` },
          wrong: [
            slip(torque / 2, "You only counted one side. The other is pushed the opposite way on the opposite side, so it turns the coil in the same direction.", "one-part-only", `${num(side)} × ${num(b / 200)} = ${num(torque / 2)}`),
            slip(2 * torque, "You used the whole width as the lever arm for both sides. Each of them is only half that far from the axis.", "one-part-only", `2 × ${num(side)} × ${num(b / 100)} = ${num(2 * torque)}`),
            slip(side, "That's the push on one side, in newtons. A torque is a push times its distance from the axis.", "stopped-early", `${turns} × ${num(cur)} × ${num(a / 100)} × ${num(field)} = ${num(side)}`),
            slip(torque * 100, "The width is in centimeters. Turn it into meters first.", "units-slip", `${num(side)} × ${b} = ${num(torque * 100)}`),
          ],
          typed: { unit: "N·m", hint: "Which sides are pushed, and which way? Each push acts at half the width from the axis." },
          solution: ["The two sides that run along the field feel nothing.", `Each of the other two is pushed with N I L B = ${turns} × ${num(cur)} × ${num(a / 100)} × ${num(field)} = ${num(side)} N.`, "The current runs up one side and down the other, so the two pushes are opposite. The coil doesn't move off to one side, but it does turn.", `Each push acts ${num(b / 200)} m from the axis: 2 × ${num(side)} × ${num(b / 200)} = ${num(torque)} N·m.`],
          sense: "This equals N × I × (the area of the coil) × B. Only the area matters for the torque, not the shape.",
          // Energy: what the two pushes do in a tiny turn, divided by the angle.
          proof: () => { const t = 1e-4, half = b / 200; return (2 * side * half * Math.sin(t)) / t; },
        });
      }
      const L = r.pick([5, 8, 10, 12, 15]), turns = r.pick([20, 50, 100, 200]), cur = r.pick([0.2, 0.25, 0.4, 0.5, 0.8, 1]), grams = r.pick([2, 5, 8, 10, 15, 20, 25, 30, 40]), field = ((grams / 1000) * g) / (2 * turns * cur * (L / 100));
      if (field < 0.05 || field > 1.2) return null;
      return orChoose(r, {
        question: `A rectangular coil with ${turns} turns hangs from a balance. Its lower side is ${L} cm long and lies between the poles of a magnet, straight across a horizontal field. With ${num(cur)} A in the coil the balance is level. When the current is reversed, you have to add ${many(grams, "gram")} to make it level again. How strong is the field, in tesla?`,
        right: { value: field, why: `Reversing the current reverses the push, so the balance feels a change of twice N I L B. That's ${grams / 1000} × 9.8 = ${num((grams / 1000) * g)} N, and B = ${num(field)} T.` },
        wrong: [
          slip(2 * field, "You set one push equal to the added weight. But the push went from one direction to the other, so the change is twice as large.", "one-part-only", `${num((grams / 1000) * g)} / (${turns} × ${num(cur)} × ${num(L / 100)}) = ${num(2 * field)}`),
          slip(field * turns, `You only counted one turn. All ${turns} turns are pushed.`, "one-part-only", `${num((grams / 1000) * g)} / (2 × ${num(cur)} × ${num(L / 100)}) = ${num(field * turns)}`),
          slip(field / g, "You used the kilograms as if they were newtons. Multiply by 9.8 first.", "units-slip", `${grams / 1000} / (2 × ${turns} × ${num(cur)} × ${num(L / 100)}) = ${num(field / g)}`),
        ],
        typed: { unit: "T", hint: "How much does the push change when it flips from up to down? The added weight balances that change." },
        solution: ["With the current one way the push on the lower side is N I L B, and the other way it's just as large but opposite.", "So the balance feels a change of 2 N I L B.", `The added weight makes up for it: ${grams / 1000} × 9.8 = ${num((grams / 1000) * g)} N.`, `B = ${num((grams / 1000) * g)} / (2 × ${turns} × ${num(cur)} × ${num(L / 100)}) = ${num(field)} T.`],
        sense: "This is a good way to measure a strong field, because all you need is a balance, a ruler and an ammeter. The weight of the coil itself drops out.",
        proof: () => solve((b) => { const up = turns * cur * (L / 100) * b, before = 1 - up, after = 1 + up; return after - before - (grams / 1000) * g; }, 0, 10),
      }, 0.12);
    },
  },
  {
    id: "around-a-loop", name: "Once around: what goes through",
    spot: "There's a closed path in a magnetic field, or a circle around a wire, or you're asked for the field of a long wire, a thick wire or a coil.",
    teach: [
      "Picture a whirlwind and a running track around it. On that track the wind is at your back the whole way. Now run on a track beside the whirlwind. The wind helps you on one side and fights you on the other, and by the end you've gained nothing. So adding up the help you got all the way around tells you whether the center of the whirl is inside your track.",
      "Ampère's law says this about B. Walk once around a closed path, and add up B along your steps times their length. That sum is called the circulation. It's 1.26 millionths for each ampere that passes through your loop, and nothing for a current that passes beside it. Currents going through the other way count as negative.",
      "If the shape is simple enough, the circulation gives you the field itself. Around a long wire B is equally strong on the whole circle, so you divide by the length, 2π r. One ampere at one meter gives 0.2 millionths of a tesla. Inside a thick wire, count only the current that your circle catches.",
      "For a long coil, use a rectangle with one side inside. Each turn passes through it once, so the current through it is n L I. Only the inside has a field, and it comes out as B = 1.26 millionths × n I, the same everywhere inside, however wide the coil is.",
    ],
    see: {
      demo: { plot: "solenoid" },
      guess: "This coil is 20 cm long and 4 cm wide, with 1,000 turns per meter and 2 amperes. An endless coil would have 2.51 millitesla. How much does this one have in the middle, and how much at its ends? Then make it only 4 cm long, so it's as long as it is wide. Guess first.",
      saw: "In the middle it has 2.46 millitesla, nearly the full value, and at the ends 1.25, which is half. The 4 cm coil only reaches 1.78 in its middle. So the simple rule is for coils that are much longer than they are wide, and for places away from their ends.",
    },
    plan: [
      "Draw the closed path. For a wire it's a circle, and for a coil a rectangle with one side inside.",
      "Count the current that passes through it. Along your right thumb is plus, and the other way is minus. What passes beside it doesn't count.",
      "The circulation is 1.26 millionths times that current.",
      "If B is equally strong along the path, divide by the length over which it helps you.",
      "Compare with the Earth's 50 millionths of a tesla.",
    ],
    say: {
      ask: "The circulation around my loop is zero. Does that mean there's no magnetic field there?",
      points: ["No, the circulation is about the whole trip around", "On some parts the field helps, and on others it's against you", "A wire beside the loop makes a field at every point of it", "Zero only says that the currents through the loop add up to nothing"],
      model: "No. The circulation is zero when no current goes through the loop, or when as much goes one way as the other. But a wire beside the loop still makes a field at every single point of it. On the near side I walk against a strong field for a short way, and on the far side with a weak field for a long way. The two cancel, even though there was a field all along.",
    },
    step: "The second law: once around a loop",
    before: { lesson: "electromagnetism", what: "the four laws, and what it means to go around a loop" },
    make: (r, level): Made | null => {
      const I = r.pick([0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20]);
      if (level === 1) {
        if (r.chance(0.45)) {
          const inside = Array.from({ length: r.int(1, 3) }, () => r.sign() * r.int(1, 9)), beside = r.int(1, 9), sum = inside.reduce((p, q) => p + q), all = inside.reduce((p, q) => p + Math.abs(q), 0);
          if (sum <= 0) return null;
          const said = inside.map((x) => `${Math.abs(x)} A ${x > 0 ? "away from you" : "toward you"}`), n = inside.length, list = said.length < 2 ? said[0] : `${said.slice(0, -1).join(", ")} and ${said.at(-1)}`;
          return orChoose(r, {
            question: `You draw a closed loop on paper and walk around it clockwise, so currents away from you count as plus. ${n === 1 ? "One wire passes" : `${n === 2 ? "Two" : "Three"} wires pass`} through it, with ${list}. One more wire, with ${beside} A away from you, passes beside the loop. What's the circulation of B around the loop, in microtesla-meters? Each ampere gives 1.26.`,
            right: { value: ONCE * sum, why: `${n === 1 ? "" : "Altogether, "}${num(sum)} A ${sum === 1 ? "goes" : "go"} through the loop, and the wire beside it doesn't count. ${num(sum)} × 1.26 = ${num(1.26 * sum)}.` },
            wrong: [
              slip(ONCE * (sum + beside), "You counted the wire beside the loop. It does make a field on the loop, but its part cancels on the way around.", "sum-for-field", `(${num(sum)} + ${beside}) × 1.26 = ${num(1.26 * (sum + beside))}`),
              ...(all === sum ? [] : [slip(ONCE * all, "You added up the sizes. A current going the other way counts as minus.", "direction-lost", `${all} × 1.26 = ${num(1.26 * all)}`)]),
              slip(sum, "That's the current through the loop, in amperes. Each ampere gives 1.26 millionths.", "stopped-early", `${num(sum)} A altogether`),
              slip(0.2 * sum, "0.2 millionths is the field of one ampere at one meter. The circulation all the way around is 2π times that.", "sum-for-field", `${num(sum)} × 0.2 = ${num(0.2 * sum)}`),
            ],
            typed: { unit: "µT·m", hint: "Imagine a film stretched across the loop. Which currents pierce it, and which way?" },
            solution: ["Only currents that pass through the loop count, away from you as plus and toward you as minus.", `The current through the loop is ${inside.map((x, i) => (i ? `${x < 0 ? "−" : "+"} ${Math.abs(x)}` : num(x))).join(" ")}${n > 1 ? ` = ${num(sum)}` : ""} A.`, `So the circulation is ${num(sum)} × 1.26 = ${many(1.26 * sum, "millionth")} of a tesla-meter.`],
            sense: "We didn't need the shape of the loop, or where the wires go through it.",
            // Walk around a circle in 1,500 steps, with each wire somewhere inside or outside of it, and add up B along the steps.
            proof: () => { const at = [...inside.map((x, i) => [x, 0.3 * i - 0.2, 0.25 - 0.2 * i] as const), [beside, 1.8, 0.4] as const]; return area((t) => { const [x, y] = [Math.cos(t), Math.sin(t)]; let s = 0; for (const [c, a, b] of at) { const d2 = (x - a) ** 2 + (y - b) ** 2; s += (NEAR * c * ((x - a) * x + (y - b) * y)) / d2; } return s; }, 0, 2 * Math.PI, 1500); },
          });
        }
        const cm = r.pick([1, 2, 4, 5, 10, 20, 25, 50]), B = (NEAR * I * 100) / cm;
        if (B < 1) return null;
        return orChoose(r, {
          question: `A long straight wire carries ${many(I, "ampere")}. How strong is its field ${cm} cm away, in millionths of a tesla? One ampere at one meter gives 0.2.`,
          right: { value: B, why: `${cm} cm is ${cm / 100} m, so B = 0.2 × ${num(I)} / ${cm / 100} = ${many(B, "millionth")} of a tesla.` },
          wrong: [
            slip((NEAR * I) / cm, "You put in the centimeters as if they were meters, but the rule needs meters.", "units-slip", `0.2 × ${num(I)} / ${cm} = ${num((NEAR * I) / cm)}`),
            slip((NEAR * I * 1e4) / cm / cm, "You divided by the square of the distance. That's right for a small ball of charge, but the field of a long wire falls off as one over the distance.", "wrong-power", `0.2 × ${num(I)} / ${cm / 100}² = ${num((NEAR * I * 1e4) / cm / cm)}`),
            slip((NEAR * I * cm) / 100, "You multiplied by the distance, but the field has to be stronger closer to the wire.", "upside-down", `0.2 × ${num(I)} × ${cm / 100} = ${num((NEAR * I * cm) / 100)}`),
            slip((ONCE * I * 100) / cm, "1.26 millionths per ampere is the circulation, all the way around. To get the field, you still have to divide by 2π.", "sum-for-field", `1.26 × ${num(I)} / ${cm / 100} = ${num((1.26 * I * 100) / cm)}`),
          ],
          typed: { unit: "µT", hint: "B = 0.2 × I / r, with r in meters." },
          solution: [`Write the distance in meters: ${cm} cm is ${cm / 100} m.`, `The field grows with the current and falls off as one over the distance: 0.2 × ${num(I)} / ${cm / 100} = ${many(B, "millionth")} of a tesla.`],
          sense: `The Earth's field is about 50 millionths, so at that distance this wire ${B > 60 ? "beats the Earth and turns a compass" : B >= 5 ? "clearly pulls a compass aside" : "hardly moves a compass"}.`,
          proof: () => pieces(I, cm / 100),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const R = r.pick([2, 3, 4, 5, 6, 8, 10]), f = r.pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5]] as const), x = (R * f[0]) / f[1], cur = r.pick([10, 20, 30, 40, 50, 60, 80, 100, 200]), skin = (NEAR * cur * 1000) / R, B = (skin * f[0]) / f[1], share = (f[0] / f[1]) ** 2;
          if (cur / (Math.PI * R * R) > 10) return null;
          return orChoose(r, {
            question: `A thick round copper bar has a radius of ${R} mm. ${cur} amperes are spread evenly over its cross-section. How strong is the field inside the bar, ${num(x)} mm from its center line, in millionths of a tesla? One ampere at one meter gives 0.2.`,
            right: { value: B, why: `The circle through this place catches (${f[0]}/${f[1]})² of the current, or ${num(cur * share)} A. So B = 0.2 × ${num(cur * share)} / ${flat(x / 1000)} = ${many(B, "millionth")} of a tesla.` },
            wrong: [
              slip((NEAR * cur * 1000) / x, "You counted the whole current. Whatever flows farther out than your circle doesn't pass through it.", "outside-rule-inside", `0.2 × ${cur} / ${flat(x / 1000)} = ${num((NEAR * cur * 1000) / x)}`),
              slip(skin, "That's the field at the surface of the bar. Inside, the circle catches less current.", "stopped-early", `0.2 × ${cur} / ${flat(R / 1000)} = ${num(skin)}`),
              slip(skin * share, "You had the right part of the current, but then you divided by the radius of the bar. The circle through this place is smaller.", "one-part-only", `0.2 × ${num(cur * share)} / ${flat(R / 1000)} = ${num(skin * share)}`),
            ],
            typed: { unit: "µT", hint: "Draw a circle through this place, around the center line. How much of the current does it catch?" },
            solution: [`The circle through this place has ${f[0]}/${f[1]} of the radius, so it catches (${f[0]}/${f[1]})² = ${num(share)} of the area and of the current. That's ${num(cur * share)} A.`, "What flows outside the circle adds nothing to the circulation.", `B = 0.2 × ${num(cur * share)} / ${flat(x / 1000)} = ${many(B, "millionth")} of a tesla.`],
            sense: `At the surface it's ${num(skin)}. Inside, B grows in proportion to the distance from the center, so here it's ${f[0]}/${f[1]} of that.`,
            // Cut the bar into thin wires and add their fields as arrows, only the part around the middle.
            proof: () => { let sum = 0; const n = 120; for (let i = 0; i < n; i++) for (let k = 0; k < 90; k++) { const s = ((i + 0.5) * R) / n, t = ((k + 0.5) * 2 * Math.PI) / 90, piece = (cur * s * (R / n) * ((2 * Math.PI) / 90)) / (Math.PI * R * R), dx = x - s * Math.cos(t), dy = -s * Math.sin(t); sum += (NEAR * 1000 * piece * dx) / (dx * dx + dy * dy); } return sum; },
          });
        }
        if (kind === 1) {
          const turns = r.pick([200, 300, 400, 500, 600, 800, 1000, 1200]), L = r.pick([20, 25, 30, 40, 50, 60]), cur = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]), n = (turns * 100) / L, B = (ONCE * n * cur) / 1000;
          return orChoose(r, {
            question: `A long coil has ${num(turns)} turns on a length of ${L} cm and carries ${many(cur, "ampere")}. It's much longer than it is wide. How strong is the field in its middle, in thousandths of a tesla? The circulation of B is 1.26 millionths per ampere.`,
            right: { value: B, why: `There are ${num(turns)} / ${L / 100} = ${num(n)} turns per meter. So B = 1.26 × 10⁻⁶ × ${num(n)} × ${num(cur)} = ${num(1.26e-6 * n * cur)} T, or ${many((1.26 * n * cur) / 1000, "thousandth")} of a tesla.` },
            wrong: [
              slip((ONCE * turns * cur) / 1000, "You used all the turns. The rule needs the turns per meter, and this coil isn't a meter long.", "one-part-only", `1.26 × 10⁻⁶ × ${num(turns)} × ${num(cur)} = ${num(1.26e-6 * turns * cur)} T, or ${num((1.26 * turns * cur) / 1000)} mT`),
              slip((ONCE * turns * cur) / L / 1000, "You divided by the length in centimeters. Turn it into meters.", "units-slip", `${num(turns)} / ${L} = ${num(turns / L)} turns`, `1.26 × 10⁻⁶ × ${num(turns / L)} × ${num(cur)} = ${num(1.26e-6 * (turns / L) * cur)} T, or ${num((1.26 * (turns / L) * cur) / 1000)} mT`),
              slip(B / 2, "That's the field at the end of the coil. In the middle, both halves of the coil help.", "one-part-only", `${num((1.26 * n * cur) / 1000)} / 2 = ${num((0.63 * n * cur) / 1000)}`),
              slip((ONCE * n) / 1000 / cur, "You divided by the current, but a stronger current has to make a stronger field.", "upside-down", `1.26 × 10⁻⁶ × ${num(n)} / ${num(cur)} = ${num((1.26e-6 * n) / cur)} T, or ${num((1.26 * n) / cur / 1000)} mT`),
            ],
            typed: { unit: "mT", hint: "B is 1.26 millionths times the turns per meter times the current." },
            solution: [`Turns per meter: ${num(turns)} / ${L / 100} = ${num(n)}.`, "Take a rectangle with one side inside the coil. For each meter of that side, the wire passes through it that many times.", `So B = 1.26 × 10⁻⁶ × ${num(n)} × ${num(cur)} = ${num(1.26e-6 * n * cur)} T, or ${many((1.26 * n * cur) / 1000, "thousandth")} of a tesla.`],
            sense: `That's about ${num(round((B * 1000) / 50, 2))} times the Earth's field. The width of the coil doesn't matter.`,
            // Ring after ring along the axis of a coil that is very long: each gives ½ × 1.26 × current × a² / (a² + z²)^1.5.
            proof: () => { const a = 0.01; return (2 * area((z) => (0.5 * ONCE * n * cur * a * a) / (a * a + z * z) ** 1.5, 0, 0.5, 2000)) / 1000; },
          });
        }
        const near = r.pick([1, 2, 3, 4, 5]), far = near * r.pick([2, 3, 4, 5]), part = r.pick([["a quarter", 4], ["a sixth", 6], ["a half", 2], ["an eighth", 8]] as const), turn = NEAR * 2 * Math.PI, arc = (turn * I) / part[1];
        return orChoose(r, {
          question: `A wire carries ${many(I, "ampere")} straight up through a table. On the table you walk along ${part[0]} of a circle around the wire, ${far} cm from it, always with the field. How much does this part of the path add to the circulation of B, in microtesla-meters? All the way around one ampere it's 1.257.`,
          right: { value: arc, why: `All the way around it would be ${num(I)} × 1.257 = ${num(turn * I)}, at any distance. ${capital(part[0])} of the circle gives ${part[0]} of that: ${num(arc)}.` },
          wrong: [
            slip(turn * I, `That's all the way around once. You only walked ${part[0]} of the circle.`, "stopped-early", `${num(I)} × 1.257 = ${num(turn * I)}`),
            slip((NEAR * I * 100) / far, "That's the field at this distance. The contribution to the circulation is the field times the length you walk in it.", "sum-for-field", `0.2 × ${num(I)} / ${far / 100} = ${num((NEAR * I * 100) / far)}`),
            slip(0, "You only get zero for a closed loop with no current through it. This is one piece of a path.", "sum-for-field", "No current passes through this piece."),
          ],
          typed: { unit: "µT·m", hint: "The field falls off as 1/r, and the arc grows as r. What does that do to their product?" },
          solution: [`At ${far} cm the field is 0.2 × ${num(I)} / ${far / 100} = ${many((NEAR * I * 100) / far, "millionth")} of a tesla.`, `${capital(part[0])} of the circle is 2π × ${far / 100} / ${part[1]} = ${num((2 * Math.PI * far) / 100 / part[1])} m long.`, `Field times length: ${num((NEAR * I * 100) / far, 4)} × ${num((2 * Math.PI * far) / 100 / part[1], 4)} = ${num(arc)}.`, "The distance dropped out. All that counts is the angle you cover around the wire."],
          sense: `The same angle at ${near} cm gives the same number. That's why the circulation around a loop beside the wire is zero.`,
          proof: () => { let sum = 0; const steps = 500, d = far / 100; for (let i = 0; i < steps; i++) sum += pieces(I, d) * ((2 * Math.PI * d) / part[1] / steps); return sum; },
        });
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const cur = r.pick([1, 2, 3, 4, 5]), core = r.pick([0.4, 0.5, 0.8, 1]), inner = core * r.pick([4, 5, 6]), outer = inner + 0.5, where = r.pick(["between", "outside"] as const), x = where === "between" ? r.pick([2, 2.5, 3]) * core : outer * r.pick([1.5, 2, 3]), B = where === "between" ? (NEAR * cur * 1000) / x : 0, alone = (NEAR * cur * 1000) / x;
        const text = (v: number) => (v ? `${many(v, "millionth")} of a tesla` : "None");
        return {
          question: `In an antenna cable ${many(cur, "ampere")} ${cur === 1 ? "flows" : "flow"} through the round wire in the middle, which has a radius of ${num(core)} mm. The same current comes back through the round metal shield around it, between ${num(inner)} and ${num(outer)} mm from the center. How strong is the field ${num(x)} mm from the center?`,
          right: { text: text(B), value: B, why: where === "between" ? "The circle through this place catches the wire and none of the shield, so the shield doesn't count there." : "The circle through this place catches both currents. They're equal and opposite, so they add up to zero, and by symmetry the field is zero too." },
          wrong: [
            { ...(where === "between" ? slip(0, "The two currents only cancel for a circle that catches both. This one lies inside the shield and catches just the wire.", "sum-for-field", `${cur} − ${cur} = 0`) : slip(alone, "You only counted the wire. This circle also catches the current that comes back in the shield.", "one-part-only", `0.2 × ${cur} / ${flat(x / 1000)} = ${num(alone)}`)), text: text(where === "between" ? 0 : alone) },
            { ...slip(2 * alone, "The two currents go opposite ways, so they can never add up here.", "direction-lost", `0.2 × ${2 * cur} / ${flat(x / 1000)} = ${num(2 * alone)}`), text: text(2 * alone) },
          ],
          solution: ["Draw a circle through the place, around the center. By symmetry B is equally strong all along it.", where === "between" ? `It catches the ${cur} A of the wire. The shield lies outside the circle.` : `It catches ${cur} A one way in the wire and ${cur} A the other way in the shield, which makes zero.`, where === "between" ? `So B = 0.2 × ${cur} / ${flat(x / 1000)} = ${many(B, "millionth")} of a tesla, as if the shield weren't there.` : "So the circulation around the circle is zero, and so is the field at every point of it."],
          sense: "A cable like this doesn't disturb anything around it. Two wires lying side by side do nearly as well, but not perfectly.",
          // Cut the shield into 720 thin wires and add everything up as arrows.
          proof: () => { const ring = (inner + outer) / 2; let sum = (NEAR * cur * 1000) / x; for (let i = 0; i < 720; i++) { const t = ((i + 0.5) * Math.PI) / 360, dx = x - ring * Math.cos(t), dy = -ring * Math.sin(t); sum -= (((NEAR * cur * 1000) / 720) * dx) / (dx * dx + dy * dy); } return Math.abs(sum) < 1e-6 * alone ? 0 : sum; },
        };
      }
      if (kind === 1) {
        const B = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), d = r.pick([0.5, 0.8, 1, 1.25, 2]), layers = r.pick([1, 1, 2, 3, 4]), n = (1000 * layers) / d, cur = (B * 1000) / (ONCE * n);
        // Thin wire gets too hot with more than about 10 amperes in a square millimeter.
        if (cur > 15 || cur < 0.3 || cur / ((Math.PI * d * d) / 4) > 10) return null;
        return orChoose(r, {
          question: `A long coil is wound tightly with wire that's ${num(d)} mm thick, turn beside turn, in ${many(layers, "layer")}. You want its field to be ${B} thousandths of a tesla. How strong does the current have to be, in amperes?`,
          right: { value: cur, why: `A meter holds 1,000 / ${num(d)} = ${num(1000 / d)} turns${layers > 1 ? ` in each layer, ${num(n)} altogether` : ""}. So I = ${B / 1000} / (1.26 × 10⁻⁶ × ${num(n)}) = ${num(cur)} A.` },
          wrong: [
            ...(layers > 1 ? [slip(cur * layers, `You counted one layer. All ${layers} layers carry the same current, and they all help.`, "one-part-only", `${B / 1000} / (1.26 × 10⁻⁶ × ${num(1000 / d)}) = ${num(cur * layers)}`)] : [slip(2 * cur, "You used the rule for the end of the coil, where the field is half as strong as in the middle.", "one-part-only", `2 × ${num(cur)} = ${num(2 * cur)}`)]),
            slip(cur * 1000, "You used the turns per millimeter. The rule needs the turns per meter.", "units-slip", `${B / 1000} / (1.26 × 10⁻⁶ × ${num(n / 1000)}) = ${num(cur * 1000)}`),
            slip((B * 1000) / (NEAR * n), "0.2 millionths belongs to a straight wire at one meter. For a coil it's 1.26 millionths.", "sum-for-field", `${B / 1000} / (0.2 × 10⁻⁶ × ${num(n)}) = ${num((B * 1000) / (NEAR * n))}`),
          ],
          typed: { unit: "A", hint: "How many turns fit on one meter? Then solve B = 1.26 millionths × n × I for the current." },
          solution: [`Side by side, 1,000 / ${num(d)} = ${num(1000 / d)} turns fit on a meter${layers > 1 ? `, and with ${layers} layers there are ${num(n)}` : ""}.`, `Each ampere makes 1.26 × 10⁻⁶ × ${num(n)} = ${flat(1.26e-6 * n)} T.`, `To get ${B / 1000} T you need ${B / 1000} / ${flat(1.26e-6 * n)} = ${num(cur)} A.`],
          sense: "We didn't need the length or the width of the coil. In practice, the heat in the wire limits how strong a field you can make.",
          proof: () => solve((i) => { const a = 0.01; return (2 * area((z) => (0.5 * ONCE * n * i * a * a) / (a * a + z * z) ** 1.5, 0, 0.5, 1500)) / 1000 - B; }, 0, 100),
        });
      }
      if (kind === 2) {
        const N = r.pick([100, 200, 300, 400, 500, 600]), cur = r.pick([0.5, 1, 2, 3, 4, 5]), cm = r.pick([4, 5, 6, 8, 10, 12]), B = (NEAR * N * cur) / (cm / 100) / 1000;
        return orChoose(r, {
          question: `${num(N)} turns of wire are wound evenly around a wooden ring, like thread around a doughnut, and carry ${many(cur, "ampere")}. The circle through the middle of the ring's body has a radius of ${cm} cm. How strong is B along that circle, in thousandths of a tesla? Walk around it once and count what goes through.`,
          right: { value: B, why: `The wire passes through this circle ${N} times, on the inner side of the ring. So the circulation is 1.26 × 10⁻⁶ × ${N} × ${num(cur)}, and dividing by 2π × ${cm / 100} m gives ${many(B, "thousandth")} of a tesla.` },
          wrong: [
            slip(B / N, "You counted one turn, but every turn passes through the circle once.", "one-part-only", `0.2 × ${num(cur)} / ${cm / 100} = ${many((NEAR * cur) / (cm / 100), "millionth")} of a tesla`),
            slip(0, "The wire goes through the circle on the inner side of the ring, but it comes back outside the circle. So nothing cancels.", "sum-for-field", "Down on the inside and up on the outside makes 0"),
            slip(B * 2 * Math.PI, "You divided by r, but the whole way around is 2π r.", "one-part-only", `1.26 × 10⁻⁶ × ${N} × ${num(cur)} / ${cm / 100} = ${num((ONCE * 1e-6 * N * cur) / (cm / 100))} T, or ${num((ONCE * 1e-3 * N * cur) / (cm / 100))} mT`),
          ],
          typed: { unit: "mT", hint: "Imagine a film stretched across the circle, over the hole of the ring. How often does the wire pierce it?" },
          solution: ["Imagine a film across the circle, over the hole. Each turn goes down through the hole once and comes back up outside the circle.", `So the current through the circle is ${N} × ${num(cur)} = ${num(N * cur)} A.`, `By symmetry B is equally strong all along the circle: B = 0.2 × ${num(N * cur)} / ${cm / 100} = ${many(1000 * B, "millionth")} of a tesla.`, `That's ${many(B, "thousandth")} of a tesla.`],
          sense: "This is a long coil bent into a ring. It has no ends, so there's almost no field outside it.",
          // Unroll it: a coil with N turns on the length 2π r, once more ring by ring.
          proof: () => { const a = 0.001, n = N / (2 * Math.PI * (cm / 100)); return (2 * area((z) => (0.5 * ONCE * n * cur * a * a) / (a * a + z * z) ** 1.5, 0, 0.05, 4000)) / 1000; },
        });
      }
      const n = r.pick([100, 200, 250, 400, 500, 800, 1000]), cur = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]), B = (ONCE * n * cur) / 2;
      return orChoose(r, {
        question: `On a wide table, ${num(n)} thin wires lie side by side on each meter, and each carries ${many(cur, "ampere")} the same way. How strong is the field just above the middle of the table, in millionths of a tesla? Use a flat rectangle around some of the wires, with one long side above them and one below.`,
        right: { value: B, why: `For each meter of the rectangle, ${num(n * cur)} A passes through it. The field helps on both long sides, so B counts twice, and B = 1.26 × ${num(n * cur)} / 2 = ${many((1.26 * n * cur) / 2, "millionth")} of a tesla.` },
        wrong: [
          slip(2 * B, "You only counted the field on one side, as in a coil. Here it's equally strong above and below, and both long sides help.", "one-part-only", `1.26 × ${num(n * cur)} = ${num(1.26 * n * cur)}`),
          slip(0, "The fields above and below point opposite ways. But you also walk opposite ways on the two sides, so they don't cancel.", "sum-for-field", "One way above and the other way below makes 0"),
          slip(B / n, "You counted just one wire per meter.", "one-part-only", `1.26 × ${num(cur)} / 2 = ${num((1.26 * cur) / 2)}`),
        ],
        typed: { unit: "µT", hint: "By symmetry B runs along the table, one way above the wires and the other way below. On which sides of the rectangle does it help you?" },
        solution: ["By symmetry B runs along the table, at right angles to the wires, one way above them and the other way below.", `A rectangle one meter long catches ${num(n)} × ${num(cur)} = ${num(n * cur)} A.`, "You walk with the field above, and when you walk back below, you're with the field again. So the circulation is 2 B × 1 meter.", `2 B = 1.26 × ${num(n * cur)}, so B = ${many((1.26 * n * cur) / 2, "millionth")} of a tesla.`],
        sense: "The height above the table doesn't matter, as long as the table is wide. The electric field of a flat sheet of charge is just like that.",
        // Wire by wire, 2 cm above the table: each gives 0.2 × I / r, and only the part along the table is left over.
        proof: () => { const h = 0.02; return 2 * area((x) => ((NEAR * n * cur) / Math.hypot(x, h)) * (h / Math.hypot(x, h)), 0, 10, 20000); },
      });
    },
  },
  {
    id: "two-wires", name: "Wires that push each other",
    spot: "Two or more currents run side by side, and you're asked for the force between them, its direction, or the place where their fields cancel.",
    teach: [
      "Take it in two steps, and never in one. First imagine that only the left wire exists. It fills the space around it with a field that goes in circles and falls off as one over the distance. Now put the right wire into that field. It knows nothing about the left wire. It only feels the field where it is, and the push is its own current times that field.",
      "So both currents matter, one because it makes the field and the other because it feels it. With one ampere in each, one meter apart, you get 0.2 millionths of a newton on each meter. With 100 A in each it's 10,000 times as much, and at 1 cm it's another 100 times.",
      "The direction is the surprise. Two currents the same way pull together, and two opposite ones push apart. That's the reverse of the rule for charges, but this force isn't about charge at all, because the wires are neutral.",
      "With three wires, look at one of them and take the others one at a time. Each one pushes as if the rest weren't there, and the pushes add as arrows.",
    ],
    see: {
      demo: { widget: "wiremap" },
      guess: "Choose the two currents that go the same way. Where between the wires is the field zero? Then choose the opposite ones. Is the field between them now stronger or weaker than the field of one wire alone? Guess first.",
      saw: "With currents the same way, the fields cancel exactly in the middle, and the lines far out go around both wires. With opposite currents, the two fields add up between the wires and nearly cancel far away. That's one good reason to run the two wires of a cord side by side.",
    },
    plan: [
      "Pick the wire whose push you want. All the others make the field it sits in.",
      "The field that each of them makes there is 0.2 millionths × I / r, with r in meters.",
      "The push on each meter is your wire's own current times that field.",
      "For the direction, currents the same way pull together and opposite ones push apart.",
      "With several other wires, add the pushes as arrows. Then multiply by the length if the question asks for the whole wire.",
    ],
    say: {
      ask: "Two wires with equal currents pull together. But don't like things repel each other?",
      points: ["That rule is about charges, and the wires are neutral", "One wire makes a field that goes around it", "The other wire's current feels a push from that field", "Use the right hand twice, and the push points toward the first wire"],
      model: "That rule is about charges, and nothing here is charged. For every free electron in a wire there's an atom that has lost one, so plus and minus balance. What acts is the magnetic field. The first wire makes a field that circles around it, and at the second wire that field points straight across the current. If I work out the push with my right hand, it points toward the first wire. For opposite currents it points away.",
    },
    step: "One wire feels the field of the other",
    before: { lesson: "electromagnetism", what: "how currents make a magnetic field, and how a magnetic field pushes on a current" },
    make: (r, level): Made | null => {
      const cm = r.pick([1, 2, 4, 5, 8, 10, 20, 50]), I1 = r.pick([5, 10, 20, 25, 40, 50, 100, 200, 400]), same = r.chance(0.6), I2 = same ? I1 : r.pick([5, 10, 20, 25, 40, 50, 100, 200, 400]), d = cm / 100, F = (2e-7 * I1 * I2) / d;
      if (level === 1) {
        if (r.chance(0.6)) {
          if (F < 1e-5 || F > 10) return null;
          return orChoose(r, {
            question: `Two long straight wires run side by side, ${cm} cm apart. ${I1 === I2 ? `Each carries ${I1} A` : `One carries ${I1} A and the other ${I2} A`}. How strong is the force on each meter of wire, in thousandths of a newton? One ampere in each, one meter apart, gives 2 × 10⁻⁷ N.`,
            right: { value: 1000 * F, why: `2 × 10⁻⁷ × ${I1} × ${I2} / ${d} = ${num(F)} N, which is ${many(1000 * F, "thousandth")}.` },
            wrong: [
              slip((1000 * F * d) / cm, "You put in the centimeters as if they were meters.", "units-slip", `2 × 10⁻⁷ × ${I1} × ${I2} / ${cm} = ${num((F * d) / cm)} N`),
              slip((1000 * F) / d, "You divided by the square of the distance. That's the rule for two small charges. For long wires it's one over the distance.", "wrong-power", `2 × 10⁻⁷ × ${I1} × ${I2} / ${d}² = ${num(F / d)} N`),
              slip((1000 * F) / I2, "You used only one of the currents. One wire makes the field and the other feels it, so both count.", "one-part-only", `2 × 10⁻⁷ × ${I1} / ${d} = ${num(F / I2)}`),
            ],
            typed: { unit: "mN", hint: "The rule is 2 × 10⁻⁷ × I₁ × I₂ / r, with r in meters." },
            solution: [`The first wire makes a field of 2 × 10⁻⁷ × ${I1} / ${d} = ${num((2e-7 * I1) / d)} T where the second one is.`, `The push on the second is its current times that field: ${I2} × ${num((2e-7 * I1) / d)} = ${num(F)} N on each meter. That's ${many(1000 * F, "thousandth")} of a newton.`],
            sense: F > 0.05 ? "You could feel that. The cables in a power station have to be tied down." : "That's too small to notice, just as it is in the cord of a lamp.",
            proof: () => { const v = 1e-4; return 1000 * ((I2 / v) * v * pieces(I1, d) * 1e-6); },
          });
        }
        const k1 = r.pick([1, 2, 3, 4, 5]), k2 = r.pick([1, 2, 3, 4]), kd = r.pick([1, 0.5, 2, 3]), f = (k1 * k2) / kd, F0 = r.pick([2, 3, 4, 6, 8, 10, 12, 15]);
        const parts = [k1 > 1 && `the first current becomes ${k1} times as strong`, k2 > 1 && `the second current becomes ${k2} times as strong`, kd !== 1 && (kd < 1 ? "the distance is halved" : `the distance becomes ${kd} times as large`)].filter((x) => x !== false);
        if (f === 1 || parts.length < 2) return null;
        return orChoose(r, {
          question: `Two long wires side by side push on each other with ${F0} mN on each meter. Then ${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}. What's the force on each meter now, in mN?`,
          right: { value: F0 * f, why: `The force grows with both currents and falls off as one over the distance: ${F0}${k1 > 1 ? ` × ${k1}` : ""}${k2 > 1 ? ` × ${k2}` : ""}${kd === 0.5 ? " × 2" : kd > 1 ? ` / ${kd}` : ""} = ${num(F0 * f)} mN.` },
          wrong: [
            ...(k1 > 1 && k2 > 1 ? [slip((F0 * (k1 + k2)) / kd, "You added the two factors, but each current multiplies the force.", "wrong-power", `${k1} + ${k2} = ${k1 + k2}`, `${F0} × ${k1 + k2}${kd === 1 ? "" : ` / ${kd}`} = ${num((F0 * (k1 + k2)) / kd)}`)] : []),
            ...(kd !== 1 ? [slip((F0 * k1 * k2) / kd / kd, "You used the square of the distance. For long wires it's one over the distance.", "wrong-power", `${F0} × ${k1 * k2} / ${kd}² = ${num((F0 * k1 * k2) / kd / kd)}`), slip(F0 * k1 * k2 * kd, "The distance ended up on the wrong side. Closer wires push harder.", "upside-down", `${F0} × ${k1 * k2} × ${kd} = ${num(F0 * k1 * k2 * kd)}`)] : []),
            slip((F0 * Math.max(k1, k2)) / kd, "You only counted the change in one of the currents, but both count.", "one-part-only", `${F0} × ${Math.max(k1, k2)}${kd === 1 ? "" : ` / ${kd}`} = ${num((F0 * Math.max(k1, k2)) / kd)}`),
          ],
          typed: { unit: "mN", hint: "The force is a fixed number times I₁ × I₂ / r. Put in each factor once." },
          solution: ["The force on each meter is proportional to I₁ × I₂ / r.", `The currents give a factor of ${k1} × ${k2} = ${k1 * k2}, and the distance gives ${kd === 0.5 ? "a factor of 2, because half the distance means twice the force" : kd === 1 ? "no change" : `1/${kd}`}.`, `So the force is ${F0} × ${num(f)} = ${num(F0 * f)} mN.`],
          sense: "If you double both currents in a cord, the force is four times as large. In a short circuit it can be 10,000 times as large.",
          proof: () => { const push = (a: number, b: number, dist: number) => b * pieces(a, dist); return (F0 * push(k1, k2, kd)) / push(1, 1, 1); },
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const L = r.pick([2, 3, 5, 8, 10, 20]), opposite = r.chance(0.5), whole = F * L;
          if (whole < 0.001 || whole > 200) return null;
          const say = (v: number, apart: boolean) => `${num(v)} N, ${apart ? "pushed apart" : "pulled together"}`;
          return {
            question: `Two straight cables are ${L} m long and hang ${cm} cm apart. ${I1 === I2 ? `Both carry ${I1} A` : `They carry ${I1} A and ${I2} A`}, ${opposite ? "with one current going out and the other coming back" : "in the same direction"}. What force does each cable feel, and which way? One ampere in each, one meter apart, gives 2 × 10⁻⁷ N on each meter.`,
            right: { text: say(whole, opposite), value: say(whole, opposite), why: `2 × 10⁻⁷ × ${I1} × ${I2} / ${d} × ${L} = ${num(whole)} N. ${opposite ? "Opposite currents push each other apart." : "Currents the same way pull together."}` },
            wrong: [
              { text: say(whole, !opposite), value: say(whole, !opposite), why: opposite ? "The size is right. But currents aren't charges, and opposite currents push each other apart." : "The size is right. But currents aren't charges, and currents the same way pull together.", mistake: "like-repels-like" },
              { text: say(F, opposite), value: say(F, opposite), why: `That's the force on one meter. The cables are ${L} m long.`, mistake: "stopped-early", work: [`2 × 10⁻⁷ × ${I1} × ${I2} / ${d} = ${num(F)} N`] },
              { text: say(whole / 100, opposite), value: say(whole / 100, opposite), why: "You put the distance in as centimeters, but the rule needs meters.", mistake: "units-slip", work: [`2 × 10⁻⁷ × ${I1} × ${I2} / ${cm} × ${L} = ${num(whole / 100)} N`] },
            ],
            solution: [`The field of the first cable at the second is 2 × 10⁻⁷ × ${I1} / ${d} = ${num((2e-7 * I1) / d)} T.`, `The push on each meter of the second is ${I2} × ${num((2e-7 * I1) / d)} = ${num(F)} N.`, `On ${L} m that's ${num(F)} × ${L} = ${num(whole)} N, and the other cable feels the same.`, opposite ? "The currents are opposite, so the cables push each other apart." : "The currents go the same way, so the cables pull together."],
            sense: `That's the weight of ${whole / g < 1 ? `${many(round((1000 * whole) / g, 2), "gram")}` : `${num(whole / g, 2)} kg`}, spread over ${L} m.`,
            // The right hand twice, as arrows: currents along y, the second wire to the east of the first.
            proof: () => { const first: Arrow = [0, 1, 0], second: Arrow = [0, opposite ? -1 : 1, 0], B = cross(first, [1, 0, 0]), push = cross(second, B)[0] * I2 * L * pieces(I1, d) * 1e-6; return Math.abs(Math.abs(push) / whole - 1) < 0.01 ? say(whole, push > 0) : "another force"; },
          };
        }
        if (kind === 1) {
          const D = r.pick([6, 8, 10, 12, 15, 20, 24, 30]), a = r.pick([1, 2, 3, 4, 5]), b = r.pick([1, 2, 3, 4, 5, 6, 8]), unit = r.pick([1, 2, 5]);
          if (a === b) return null;
          const x = (D * a) / (a + b);
          return orChoose(r, {
            question: `Two long wires are ${D} cm apart and carry ${a * unit} A and ${b * unit} A in the same direction. Between them there's a line where the magnetic field is zero. How far is it from the wire with ${a * unit} A, in centimeters?`,
            right: { value: x, why: `The two fields are equally strong there: ${a * unit} / x = ${b * unit} / (${D} − x). So the ${D} cm are split in the ratio of the currents, ${a * unit} to ${b * unit}, and x is ${num(x)} cm.` },
            wrong: [
              slip(D / 2, "The fields only cancel in the middle when the currents are equal.", "one-part-only", `${D} / 2 = ${num(D / 2)}`),
              slip(D - x, "That's the distance from the other wire. The zero is closer to the weaker current.", "upside-down", `${D} × ${b * unit} / (${a * unit} + ${b * unit}) = ${num(D - x)}`),
              slip((D * Math.sqrt(a)) / (Math.sqrt(a) + Math.sqrt(b)), "You let the fields fall off with the square of the distance, as for two charges. Around long wires they fall off as one over the distance.", "wrong-power", `x² / (${D} − x)² = ${a * unit} / ${b * unit}, so x = ${num((D * Math.sqrt(a)) / (Math.sqrt(a) + Math.sqrt(b)))}`),
            ],
            typed: { unit: "cm", hint: "Between the wires the two fields point opposite ways. Where are they equally strong?" },
            solution: ["Between two currents the same way, the fields point opposite ways, so they can cancel there.", `They cancel where they're equally strong: 0.2 × ${a * unit} / x = 0.2 × ${b * unit} / (${D} − x).`, `So ${a * unit} × (${D} − x) = ${b * unit} × x, which gives x = ${D} × ${a * unit} / ${(a + b) * unit} = ${num(x)} cm.`],
            sense: `It's closer to the wire with ${Math.min(a, b) * unit} A, because the weaker current can only match the stronger one close to itself.`,
            proof: () => solve((q) => pieces(a * unit, q / 100) - pieces(b * unit, (D - q) / 100), 0.01 * D, 0.99 * D),
          });
        }
        const grams = r.pick([5, 8, 10, 15, 20, 30, 40]), mm = r.pick([4, 5, 6, 8, 10, 12]), cur = Math.sqrt(((grams / 1000) * g * mm) / 1000 / 2e-7);
        return orChoose(r, {
          question: `Two long horizontal wires, one above the other, carry equal currents in opposite directions. The lower one is fixed. The upper one can move up and down, and each meter of it has a mass of ${grams} g. How strong does the current have to be for the upper wire to float ${mm} mm above the lower one?`,
          right: { value: cur, why: `The push has to carry the weight of a meter: 2 × 10⁻⁷ × I² / ${mm / 1000} = ${grams / 1000} × 9.8. So I² = ${num(cur * cur)}, and I = ${num(cur)} A.` },
          wrong: [
            slip(cur * cur, "That's the square of the current. The same current runs in both wires, so take the square root.", "stopped-early", `${num((grams / 1000) * g)} × ${mm / 1000} / 2 × 10⁻⁷ = ${num(cur * cur)}`.replace("/ 2 × 10⁻⁷", "/ (2 × 10⁻⁷)")),
            slip(cur / Math.sqrt(g), "You used the kilograms as if they were newtons. The weight is m g.", "units-slip", `√(${grams / 1000} × ${mm / 1000} / (2 × 10⁻⁷)) = ${num(cur / Math.sqrt(g))}`),
            slip(cur * Math.sqrt(1000), "The distance is given in millimeters, but the rule needs meters.", "units-slip", `√(${num((grams / 1000) * g)} × ${mm} / (2 × 10⁻⁷)) = ${num(cur * Math.sqrt(1000))}`),
          ],
          typed: { unit: "A", hint: "Opposite currents push apart. Set the push on one meter equal to the weight of one meter." },
          solution: [`One meter of the upper wire weighs ${grams / 1000} × 9.8 = ${num((grams / 1000) * g)} N.`, `Opposite currents push apart, here with 2 × 10⁻⁷ × I × I / ${mm / 1000} on each meter.`, `The two have to be equal, so I² = ${num((grams / 1000) * g)} × ${mm / 1000} / (2 × 10⁻⁷) = ${num(cur * cur)}.`, `Take the square root: I = ${num(cur)} A.`],
          sense: "That's a strong current, and a thin wire gets hot fast with it. Trains that float on magnets use coils with many turns instead.",
          proof: () => solve((i) => i * pieces(i, mm / 1000) * 1e-6 - (grams / 1000) * g, 0, 5000),
        });
      }
      if (r.chance(0.5)) {
        const s = r.pick([2, 4, 5, 10]), cur = r.pick([10, 20, 30, 50, 100, 200]), right = r.chance(0.5), one = (2e-7 * cur * cur) / (s / 100), who = right ? "the right one" : "the middle one", ways = r.pick(["same", "middleBack"] as const);
        const pull = (from: number, to: number) => { const dir = ways === "same" ? [1, 1, 1] : [1, -1, 1], gap = from - to; return (Math.sign(gap) * dir[from] * dir[to]) / Math.abs(gap); }, me = right ? 2 : 1, total = [0, 1, 2].filter((i) => i !== me).reduce((sum, i) => sum + pull(i, me), 0) * one, wayOf = (v: number) => (v < 0 ? "to the left" : "to the right"), say = (v: number) => (Math.abs(v) < 1e-12 ? "None, because the two pushes cancel" : `${num(1000 * Math.abs(v))} mN on each meter, ${wayOf(v)}`);
        const plain = -one * (ways === "same" ? 1 : -1), other = (v: number, why: string, mistake: string, ...work: string[]) => ({ text: say(v), value: say(v), why, mistake, ...(work.length > 0 && { work }) });
        return {
          question: `Three long wires lie side by side on a table, each ${s} cm from the next. Each carries ${cur} A. ${ways === "same" ? "All three currents run the same way" : "The two outer currents run away from you, and the middle one runs toward you"}. What force does ${who} feel? For two wires one meter apart, with one ampere in each, it's 2 × 10⁻⁷ N on each meter.`,
          right: { text: say(total), value: say(total), why: right ? `The middle wire is ${s} cm away and gives ${num(1000 * one)} mN. The left one is twice as far away and gives half of that. ${ways === "same" ? "Both pull to the left." : "The middle one pushes to the right, and the left one pulls to the left."}` : "Its two neighbors are equally far away, so they push equally hard, in opposite directions. The pushes cancel." },
          wrong: right ? [
            other(plain, "You only counted the wire next to it. The far one pushes too, half as strongly.", "one-part-only", `2 × 10⁻⁷ × ${cur} × ${cur} / ${s / 100} = ${num(one)} N`),
            other(-total, "The direction got flipped. Currents the same way pull together, and opposite ones push apart.", "like-repels-like"),
            other(plain * (ways === "same" ? 1.25 : 0.75), "You gave the far wire a quarter. For long wires, twice the distance means half the force.", "wrong-power", ways === "same" ? `1 + ¼ = 1.25` : `1 − ¼ = 0.75`),
          ] : [
            other(one, "You only counted one of the neighbors. The other one pushes just as hard the other way.", "one-part-only", `2 × 10⁻⁷ × ${cur} × ${cur} / ${s / 100} = ${num(one)} N`),
            other(2 * one, "You added the two sizes, but the two pushes point opposite ways.", "direction-lost", `2 × ${num(one)} = ${num(2 * one)} N`),
          ],
          solution: right ? [`Look at just the right wire and take the others one at a time. At ${s} cm the push is 2 × 10⁻⁷ × ${cur} × ${cur} / ${s / 100} = ${num(one)} N, or ${num(1000 * one)} mN.`, `The middle wire is ${s} cm away and ${ways === "same" ? "runs the same way, so it pulls the right one to the left" : "runs the other way, so it pushes the right one to the right"}: ${num(1000 * one)} mN.`, `The left wire is ${2 * s} cm away and runs the same way, so it pulls to the left with half as much: ${num(500 * one)} mN.`, `Together that's ${num(1000 * one)} ${ways === "same" ? "+" : "−"} ${num(500 * one)} = ${num(1000 * Math.abs(total))} mN, ${wayOf(total)}.`] : ["Look at just the middle wire and take the others one at a time.", `Each neighbor is ${s} cm away and gives ${num(1000 * one)} mN on each meter.`, `Both ${ways === "same" ? "pull it toward themselves" : "push it away from themselves"}, one to the left and the other to the right.`, "The two are equal and opposite, so nothing is left."],
          sense: right ? "The two outer wires feel a force and the middle one feels none. Check that the three forces add up to zero, as they have to." : "If it moves a little to one side, though, the balance is gone.",
          proof: () => { const dir = ways === "same" ? [1, 1, 1] : [1, -1, 1]; let sum = 0; for (let i = 0; i < 3; i++) if (i !== me) { const far = me - i, up = dir[i] * Math.sign(far) * pieces(cur, (Math.abs(far) * s) / 100) * 1e-6; sum += -dir[me] * cur * up; } return Math.abs(sum - total) < 0.01 * one ? say(total) : "another force"; },
        };
      }
      const L = r.pick([2, 3, 4, 5, 6]), usual = r.pick([200, 300, 400, 500, 600]), k = r.pick([20, 30, 40, 50, 60]), gap = r.pick([5, 6, 8, 10, 12, 15, 20]), F1 = (2e-7 * usual * usual * L) / (gap / 100), big = F1 * k * k;
      if (big > 60000) return null;
      return orChoose(r, {
        question: `In a power station two copper bars run side by side, ${gap} cm apart. One brings the current and the other takes it back. In normal use they carry ${usual} A. In a short circuit the current is ${k} times as strong for a moment. The bars are held in place every ${L} m. What force does each holder have to withstand then, in newtons?`,
        right: { value: big, why: `Both currents are ${k} times as strong, so the force is ${k} × ${k} = ${num(k * k)} times the usual ${num(F1)} N. That's ${num(big)} N.` },
        wrong: [
          slip(F1 * k, "You multiplied by the factor once. But the current is stronger in both bars, and both count.", "wrong-power", `${num(F1)} × ${k} = ${num(F1 * k)}`),
          slip(F1, "That's the force in normal use.", "stopped-early", `2 × 10⁻⁷ × ${usual}² / ${gap / 100} × ${L} = ${num(F1)}`),
          slip(big / L, `That's the force on one meter. Each holder carries ${L} m of the bar.`, "stopped-early", `${num(big, 4)} / ${L} = ${num(big / L)}`),
          slip(big / 100, "You put the distance in as centimeters, but the rule needs meters.", "units-slip", `2 × 10⁻⁷ × ${num(usual * k)}² / ${gap} × ${L} = ${num(big / 100)}`),
        ],
        typed: { unit: "N", hint: "The force goes with the product of the two currents. What happens to that product?" },
        solution: [`In the short circuit each bar carries ${k} × ${usual} = ${num(k * usual)} A.`, `The force on each meter is 2 × 10⁻⁷ × ${num(k * usual)} × ${num(k * usual)} / ${gap / 100} = ${num(big / L, 4)} N.`, `One holder carries ${L} m: ${num(big / L, 4)} × ${L} = ${num(big)} N. The bars are pushed apart, because the currents run opposite ways.`],
        sense: `That's the weight of ${num(big / g, 2)} kg, and in normal use it's only ${num(F1, 2)} N. So the holders are built for the accident, not for everyday use.`,
        proof: () => usual * k * L * pieces(usual * k, gap / 100) * 1e-6,
      });
    },
  },
  {
    id: "the-rider", name: "The wire, seen by a rider",
    spot: "Somebody moves along a wire with a current, or a charge does. How many atoms and electrons are on a meter for the rider, and what pulls on the charge?",
    teach: [
      "Imagine two lines of cars on a road. The parked ones are 10 m apart, and from the roadside the moving ones are 10 m apart too, so there are equally many of both on every kilometer. Now jump into one of the moving cars. The parked cars rush past you, and a line that rushes past is shortened, gaps and all, so they're closer together. The cars moving with you stand still for you, so their line isn't shortened anymore, and they're farther apart.",
      "A wire is a road like that. The parked cars are the atoms, which are positive, and the moving ones are the electrons, which are negative. For someone beside the wire they balance. A rider who goes with the electrons finds more atoms than electrons on each meter. So the wire is positive, and it pulls a negative charge with an ordinary electric force.",
      "Someone beside the wire finds no charge on it, but does see the charge outside moving through a magnetic field, so there's a push q v B toward the wire. Those are two stories about one event, which is that the charge gets closer.",
      "If you ride against the electrons, it's the other way around. Now the electrons rush past even faster than the atoms, so they're squeezed more, and the wire looks negative.",
    ],
    see: {
      demo: { plot: "wiredensity" },
      guess: "Let the electrons run at 0.6 of the speed of light, and ride along with them. How large is the net charge on a meter, compared with the atoms alone at rest? Is it 0.6, or 0.36, or something else? Guess first, then set the slider to 0.6 and look.",
      saw: "It's 0.45. That's 0.36, the square of 0.6, divided by the shrinking factor 0.8. If you're at rest, the two rows match exactly and the net charge is zero. It keeps growing as you speed up, because the atoms get closer and closer together.",
    },
    plan: [
      "Choose one person, and write down how fast each row moves for that person.",
      "A row that rushes past is squeezed, so there's more of it on each meter, by one over the shrinking factor.",
      "The electron spacing you find beside the wire is already squeezed. At rest the electrons are farther apart.",
      "Subtract the negative row from the positive one to get the net charge on a meter.",
      "For a rider on the charge, the charge is at rest, so only an electric force can act on it. It has to lead to the same event.",
    ],
    say: {
      ask: "The wire is neutral. How can it be charged for someone just because they're moving?",
      points: ["Neutral means equally many positive and negative charges on each meter", "How many fit on a meter depends on how fast the row goes past", "The two rows move at different speeds for the rider", "No charge is made, because the return wire is charged the other way"],
      model: "Neutral means there are as many electrons as atoms on every meter. But a row that rushes past is shortened, so more of it fits on a meter. For a rider who goes with the electrons, the atoms rush past and are squeezed, while the electrons are at rest and aren't. So there are more atoms than electrons on a meter. No charge was made, though. In the wire that brings the current back, it's just the other way around.",
    },
    step: "Count the two rows",
    before: { lesson: "special-relativity", what: "why moving things are shortened along their motion, and by how much" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        if (r.chance(0.3)) {
          const rider = r.chance(0.5), thing = r.pick(["An electron in a vacuum", "A negatively charged drop", "A negative ion"]);
          const right = rider ? "An electric one, because the wire is charged" : "A magnetic one, q v × B, because the charge moves";
          return {
            question: `${thing} moves along beside a wire with a current, just as fast as the electrons in it, and gets closer and closer to the wire. ${rider ? `${who} rides along with it` : `${who} stands beside the wire`}. What force does ${who} find?`,
            right: { text: right, value: right, why: rider ? "For the rider the charge is at rest, so v × B is zero. But the atoms rush past and are squeezed, so the wire is positive." : "For someone at rest the wire is neutral, so there's no electric force. The charge moves through the magnetic field of the current." },
            wrong: [
              { text: rider ? "A magnetic one, q v × B, the same as for everybody" : "An electric one, because the wire is charged", value: "swap", why: rider ? "The v in that rule is the speed that the rider finds, and for the rider the charge isn't moving." : "That's what the rider finds. For someone at rest there are equally many atoms and electrons on each meter.", mistake: "views-mixed" },
              { text: rider ? "None, because the wire is neutral" : "None, because the charge just keeps up with the electrons", value: "none", why: "Everybody agrees that the charge gets closer to the wire, so everybody has to find some force.", mistake: "views-mixed" },
            ],
            solution: [rider ? "Stay with the rider. For the rider the charge is at rest, so a magnetic field does nothing to it." : "Stay with the person at rest. For this person the wire is neutral, so there's no electric field.", rider ? "The atoms rush past and their row is squeezed, so the wire has more plus than minus. It pulls the negative charge with an electric force." : "But the charge moves, and the current makes a magnetic field. So the force is q v × B, and it points toward the wire."],
            sense: "Both people see the charge arrive at the wire. They only have different names for the force.",
            // Work out both parts of the force for this person, from the counts and from the current.
            proof: () => { const v = 0.6, u = rider ? v : 0, net = onAMeter(10, 0, u) - onAMeter(10, v, u), speed = rider ? 0 : v; return Math.abs(net) > 0.01 && speed === 0 ? "An electric one, because the wire is charged" : Math.abs(net) < 0.01 && speed > 0 ? "A magnetic one, q v × B, because the charge moves" : "both"; },
          };
        }
        const [v, s] = r.pick(SPEEDS), n = r.pick({ 0.6: [10, 20, 40, 60, 80, 100, 200], 0.8: [12, 15, 30, 60, 90, 120], 0.28: [24, 48, 72, 96, 120], 0.96: [7, 14, 28, 35, 42] }[v]), ask = r.pick(["atoms", "electrons", "net"] as const), atoms = n / s, electrons = n * s, right = ask === "atoms" ? atoms : ask === "electrons" ? electrons : atoms - electrons;
        return orChoose(r, {
          question: `In a thought experiment, the electrons in a wire drift at ${v} of the speed of light, where the shrinking factor is ${s}. For someone beside the wire there are ${n} atoms and ${n} electrons on each meter. ${who} rides along with the electrons. ${ask === "net" ? "How many more atoms than electrons are on each meter for" : `How many ${ask} are on each meter for`} ${who}?`,
          right: { value: right, why: ask === "atoms" ? `For the rider the atoms rush past at ${v}, so their row is squeezed: ${n} / ${s} = ${num(atoms)}.` : ask === "electrons" ? `For the rider the electrons are at rest, so their row isn't squeezed anymore: ${n} × ${s} = ${num(electrons)}.` : `There are ${n} / ${s} = ${num(atoms)} atoms and ${n} × ${s} = ${num(electrons)} electrons, so the difference is ${num(right)}.` },
          wrong: ask === "net" ? [
            slip(atoms - n, "You squeezed the atoms but left the electrons as they were. For the rider they're at rest, and at rest they're farther apart.", "one-part-only", `${num(atoms)} − ${n} = ${num(atoms - n)}`),
            slip(atoms + electrons, "Electrons are negative charges, so they have to be subtracted.", "direction-lost", `${num(atoms)} + ${num(electrons)} = ${num(atoms + electrons)}`),
            slip(0, "The wire is neutral for someone beside it. For the rider the two rows move at other speeds.", "views-mixed", `${n} − ${n} = 0`),
          ] : [
            slip(ask === "atoms" ? electrons : atoms, ask === "atoms" ? "The atoms rush past the rider. A row that rushes past is squeezed, so more of it fits on a meter, not less." : "You squeezed the electrons once more. But for the rider they're at rest, and it's the row you'd see from beside the wire that was squeezed.", ask === "atoms" ? "upside-down" : "views-mixed", ask === "atoms" ? `${n} × ${s} = ${num(electrons)}` : `${n} / ${s} = ${num(atoms)}`),
            slip(n, "That's what someone beside the wire counts. For the rider the rows move at other speeds.", "views-mixed", `Still ${n}`),
            slip(ask === "atoms" ? n * (1 + v) : n * (1 - v), "You used the speed itself. The squeezing goes with the shrinking factor, √(1 − v²/c²).", "wrong-power", ask === "atoms" ? `${n} × (1 + ${v}) = ${num(n * (1 + v))}` : `${n} × (1 − ${v}) = ${num(n * (1 - v))}`),
          ],
          typed: { unit: "", hint: ask === "atoms" ? "For the rider it's the atoms that rush past. Does that make their row longer or shorter?" : "For the rider the electrons are at rest. From beside the wire, was their row at rest or squeezed?" },
          solution: [...(ask === "electrons" ? [] : [`For the rider the atoms rush past at ${v}. Their row is squeezed by ${s}, so there are ${n} / ${s} = ${num(atoms)} of them on a meter.`]), ...(ask === "atoms" ? ["The more tightly a row is packed, the more of it is on a meter. That's why you divide by the factor, which is less than 1."] : ["For the rider the electrons are at rest. From beside the wire they were moving, so the row counted there was already squeezed.", `At rest they're farther apart, and there are only ${n} × ${s} = ${num(electrons)} of them on a meter.`]), ...(ask === "net" ? [`${num(atoms)} − ${num(electrons)} = ${num(right)}, so the wire is positive for the rider.`] : [])],
          sense: ask === "net" ? "So the wire pulls on a negative charge that rides along, with an electric force. Someone at rest calls it magnetic." : `There are more atoms than ${n} and fewer electrons than ${n}, so the wire is positive for the rider.`,
          proof: () => (ask === "atoms" ? onAMeter(n, 0, v) : ask === "electrons" ? onAMeter(n, v, v) : onAMeter(n, 0, v) - onAMeter(n, v, v)),
        });
      }
      if (level === 2) {
        if (r.chance(0.55)) {
          const minus = r.chance(0.6), along = r.chance(0.5), u = r.pick([0.3, 0.4, 0.5, 0.6, 0.7]), v = r.pick([0.4, 0.5, 0.6]), thing = minus ? r.pick(["A negative ion", "An electron", "A drop with a negative charge"]) : r.pick(["A positive ion", "A proton", "A drop with a positive charge"]);
          const pulled = minus === along, wire = along ? "positive" : "negative", say = (a: boolean, b: string) => `It is ${a ? "pulled in" : "pushed away"}, because the rider finds a ${b} wire`;
          const right = say(pulled, wire);
          return {
            question: `The electrons in a wire drift to the right. For someone beside it the wire is neutral. ${thing} moves along the wire to the ${along ? "right, the same way as the electrons" : "left, against the electrons"}. What happens to it, and how does a rider on it explain that?`,
            right: { text: right, value: right, why: along ? "For the rider the atoms rush past, so they're squeezed. The electrons go the rider's way, so their row doesn't gain as much, and plus wins." : "The electrons come toward the rider and pass faster than the atoms do. They're squeezed more, and minus wins." },
            wrong: [
              { text: say(!pulled, along ? "negative" : "positive"), value: "turned", why: along ? "Which row gets packed more tightly for the rider? The electrons go the same way as the rider, so it's the atoms." : "Which row passes the rider faster? The electrons come toward the rider, so it's the electrons.", mistake: "direction-lost" },
              { text: "Nothing, because the wire is neutral", value: "neutral", why: "It's neutral for someone at rest. For the rider the two rows pass at different speeds, so they're squeezed differently.", mistake: "views-mixed" },
              { text: say(!pulled, wire), value: "sign", why: `The rider does find a ${wire} wire. But ${minus ? "a negative" : "a positive"} charge is ${pulled ? "pulled" : "pushed away"} by it.`, mistake: "direction-lost" },
            ],
            solution: [`Beside the wire, both rows are packed equally. For the rider the atoms rush past, and the electrons ${along ? "go the same way as the rider" : "come the other way and pass even faster"}.`, `That packs the ${along ? "atoms more tightly than the electrons, so the wire is positive" : "electrons more tightly than the atoms, so the wire is negative"}.`, `The charge is ${minus ? "negative" : "positive"}, so it is ${pulled ? "pulled toward the wire" : "pushed away from the wire"}.`, `Check it with currents. The moving charge is a small current ${pulled ? "the same way as" : "opposite to"} the one in the wire, and currents like that ${pulled ? "pull together" : "push apart"}.`],
            sense: "The magnetic story and the electric story have to end the same way. If they don't, there's a mistake in one of the steps.",
            proof: () => { const speed = along ? u : -u, net = onAMeter(10, 0, speed) - onAMeter(10, v, speed), push = net * (minus ? -1 : 1); return say(push < 0, net > 0 ? "positive" : "negative"); },
          };
        }
        const [v, s] = r.pick(SPEEDS), F = r.pick([1.2, 2.4, 3, 3.6, 4.8, 6, 7.2, 8.4, 9.6, 12]), time = r.chance(0.4), t = r.pick([2, 3, 4, 5, 10, 20, 25]), right = time ? t * s : F / s;
        return orChoose(r, {
          question: `A charge moves along a wire at ${v} of the speed of light, where the shrinking factor is ${s}. ${time ? `Someone beside the wire sees that it takes ${t} billionths of a second to hit the wire. How long does that take for a rider on the charge, in billionths of a second?` : `Someone beside the wire finds that a magnetic force of ${num(F)} billionths of a newton pulls it toward the wire. How strong is the electric force that a rider on the charge finds, in billionths of a newton?`}`,
          right: { value: right, why: time ? `The clock that rides along shows less time, by the shrinking factor: ${t} × ${s} = ${num(right)}.` : `Both agree on the sideways momentum, which is force × time. The rider's clock shows less time by a factor of ${s}, so the force is larger by 1/${s}: ${num(F)} / ${s} = ${num(right)}.` },
          wrong: [
            slip(time ? t / s : F * s, time ? "The clock that rides along shows less time, not more." : "The rider has less time to build up the same momentum, so the force has to be larger, not smaller.", "upside-down", time ? `${t} / ${s} = ${num(t / s)}` : `${num(F)} × ${s} = ${num(F * s)}`),
            slip(time ? t : F, time ? "The two don't share one clock. What they agree on is that the charge hits the wire." : "The two don't have to find the same force. They agree on the momentum the charge has picked up in the end.", "views-mixed", time ? `Still ${t}` : `Still ${num(F)}`),
            slip(time ? t * s * s : F / s / s, "The shrinking factor only comes in once here.", "wrong-power", time ? `${t} × ${s}² = ${num(t * s * s)}` : `${num(F)} / ${s}² = ${num(F / s / s)}`),
          ],
          typed: { unit: time ? "ns" : "nN", hint: time ? "Which of the two clocks is there at both the start and the end? That one shows the shorter time." : "Force × time has to be the same for both. Whose time is shorter?" },
          solution: time ? ["The clock on the charge is there when the trip begins and when it ends.", "A clock that moves past us runs slow, so it shows less time.", `Multiply by the shrinking factor: ${t} × ${s} = ${num(right)} billionths of a second.`] : ["Both people find the same sideways momentum, because momentum at right angles to the motion doesn't change, just as widths don't.", `Momentum is force times time, and the rider's clock shows only ${s} of the time.`, `So the rider's force is 1/${s} times as large: ${num(F)} / ${s} = ${num(right)} billionths of a newton.`],
          sense: time ? "In that shorter time, a larger force brings the charge just as far to the side." : `Force times time: ${num(right)} × ${s} = ${num(F)}, just as for someone beside the wire.`,
          // The electric pull from the counted rows against the magnetic pull of the current, for the charge at the electrons' speed.
          proof: () => { const net = onAMeter(1, 0, v) - onAMeter(1, v, v), magnetic = v * v, ratio = net / magnetic; return time ? t / ratio : F * ratio; },
        });
      }
      if (r.chance(0.6)) {
        const [u0, v, n0] = r.pick([[0.8, 0.6, 15], [0.6, 0.8, 20], [0.6, 0.5, 20], [0.8, 0.5, 15], [0.8, 0.25, 15], [0.6, 0.2, 20], [0.6, 0.4, 20], [0.8, 0.4, 15], [0.8, 0.2, 15]] as const), n = n0 * r.pick([1, 2, 4]), back = r.chance(0.35), u = back ? -u0 : u0, s = u0 === 0.8 ? 0.6 : 0.8, atoms = n / s, w = (v - u) / (1 - u * v), electrons = (n * (1 - u * v)) / s, net = atoms - electrons, ask = r.chance(0.5) ? "electrons" : "net", right = ask === "net" ? net : electrons, wrongSpeed = (n * Math.sqrt(1 - v * v)) / Math.sqrt(Math.max(0.01, 1 - (v - u) ** 2));
        const bracket = back ? `(1 + ${u0} × ${v})` : `(1 − ${u0} × ${v})`, less = (e: number) => (ask === "net" ? [`${num(atoms)} − ${num(e)} = ${num(atoms - e)}`] : []);
        return orChoose(r, {
          question: `For someone beside a wire there are ${n} atoms and ${n} electrons on each meter, and the electrons drift to the right at ${v} of the speed of light. ${who} rides along the wire to the ${back ? "left" : "right"} at ${u0} of the speed of light, where the shrinking factor is ${s}. ${ask === "net" ? "What is the net charge on each meter, atoms minus electrons, for" : "How many electrons are on each meter for"} ${who}?`,
          right: { value: right, why: `Atoms: ${n} / ${s} = ${num(atoms)}. Electrons: ${n} × ${bracket} / ${s} = ${num(electrons)}.${ask === "net" ? ` The difference is ${num(net)}.` : ""}` },
          wrong: [
            ...(Math.abs(v - u) < 0.99 ? [slip(ask === "net" ? atoms - wrongSpeed : wrongSpeed, "You just subtracted the two speeds. That works for someone beside the wire, but for the rider you also have to divide by 1 − u v.", "views-mixed", `At the speed ${num(Math.abs(v - u))} there would be ${num(wrongSpeed)} electrons`, ...less(wrongSpeed))] : []),
            slip(ask === "net" ? atoms - n * s : n * s, "You counted the electrons as if they were at rest for this rider. That's only true if the rider goes exactly as fast as they do.", "one-part-only", `${n} × ${s} = ${num(n * s)} electrons`, ...less(n * s)),
            slip(ask === "net" ? atoms - n : n, "That's the number of electrons that someone beside the wire counts.", "views-mixed", `Still ${n} electrons`, ...less(n)),
            ...(ask === "net" ? [slip(-net, `The sign got flipped. ${back ? "The electrons pass faster than the atoms, so minus wins." : "The atoms pass faster than the electrons, so plus wins."}`, "direction-lost", `${num(electrons)} − ${num(atoms)} = ${num(-net)}`)] : [slip(atoms, "Those are the atoms. The electrons are moving too, so they pass the rider at another speed.", "one-part-only", `${n} / ${s} = ${num(atoms)}`)]),
          ],
          typed: { unit: "", hint: `At rest the electrons have ${n} √(1 − v²) on a meter. For the rider they pass at w = (v − u) / (1 − u v).` },
          solution: [`The atoms pass at ${u0}, so there are ${n} / ${s} = ${num(atoms)} on a meter.`, `The electrons pass at w = (v − u) / (1 − u v) = ${num(v - u)} / ${num(1 - u * v)} = ${num(w)}.`, `At rest their row has ${n} × ${num(Math.sqrt(1 - v * v))} = ${num(n * Math.sqrt(1 - v * v), 4)} on a meter. At this speed it's squeezed by ${num(Math.sqrt(1 - w * w), 4)}, which gives ${num(electrons)}.`, `The short way: ${n} × ${bracket} / ${s} = ${num(electrons)}.`, ...(ask === "net" ? [`Net: ${num(atoms)} − ${num(electrons)} = ${num(net)} on each meter.`] : [])],
          sense: `The net charge should be ${n} × u × v / ${s} = ${num(net)}, ${back ? "which is negative, because this rider goes against the electrons" : "which is positive, because this rider goes the same way as the electrons"}.`,
          proof: () => (ask === "net" ? onAMeter(n, 0, u) - onAMeter(n, v, u) : onAMeter(n, v, u)),
        });
      }
      const drift = r.pick([0.1, 0.12, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), A = r.pick([0.75, 1, 1.5, 2.5, 4]), lambda = 13600 * A, vm = drift / 1000, share = (vm / 3e8) ** 2, net = lambda * share, small = net * 1e20;
      return orChoose(r, {
        question: `In a real copper wire the electrons drift at ${drift} mm/s, and the free electrons on each meter carry ${num(lambda)} coulombs. ${who} rides along with them. At such a low speed, the net charge that ${who} finds on each meter is the charge of one row times v²/c². How much is that, in units of 10⁻²⁰ coulombs? Take c = 3 × 10⁸ m/s.`,
        right: { value: small, why: `v/c = ${num(vm)} / (3 × 10⁸) = ${num(vm / 3e8)}. Its square is ${num(share)}, and times ${num(lambda)} that's ${num(net)} C, or ${num(small)} in units of 10⁻²⁰ C.` },
        wrong: [
          slip(small * 1e6, "The drift is given in millimeters per second, but c is in meters per second.", "units-slip", `(${drift} / (3 × 10⁸))² × ${num(lambda)} = ${num(net * 1e6)} C, or ${num(small * 1e6)} units`),
          slip((small * 3e8) / vm, "You didn't square v/c. The squeezing √(1 − v²/c²) goes with the square of the speed.", "wrong-power", `${num(lambda)} × ${num(vm / 3e8)} = ${num((lambda * vm) / 3e8)} C, or ${num((small * 3e8) / vm)} units`),
        ],
        typed: { unit: "× 10⁻²⁰ C", hint: "Turn the drift into meters per second. The fraction is (v/c)², and you take that fraction of an enormous charge." },
        solution: [`The drift is ${drift} mm/s = ${num(vm)} m/s.`, `v/c = ${num(vm)} / (3 × 10⁸) = ${num(vm / 3e8, 4)}, and its square is ${num(share, 4)}.`, `The two rows differ by this fraction: ${num(lambda)} × ${num(share, 4)} = ${num(net)} C on each meter. In units of 10⁻²⁰ C that's ${num(small)}.`],
        sense: "A single electron has a charge of 16 of these units. That's how little is out of balance, and yet it accounts for the whole magnetic force of the wire. The charges in matter have to balance incredibly well.",
        // From the magnetic side: the push q v B of the current, and the charge on a line that would pull as hard.
        proof: () => { const B = 2e-7 * lambda * vm, E = vm * B; return E * 2 * Math.PI * 8.854e-12 * 1e20; },
      }, 0);
    },
  },
  {
    id: "charge-and-density", name: "The charge stays, the density changes", concept: true,
    spot: "Something charged moves, and you're asked for its total charge, the charge in each cubic meter, or its current density. Or you have to find ρ and j for another observer.",
    teach: [
      "Ten people stand in an elevator. Now imagine the elevator squeezed to half its size. It feels a lot more crowded, but there are still ten people. How many there are and how crowded it is are two different questions, and only the second one depends on the space.",
      "Charge is like the number of people. Everybody who counts it gets the same answer, at rest or in motion. But the space it takes up is shortened along the motion. So if a cloud of charge flies past you, you find more charge in each cubic meter: ρ = ρ₀ / s, where s is the shrinking factor.",
      "A moving cloud is also a current, with j = ρ u. So for someone who flies with the cloud it only has a density, and for you the same cloud has a density and a current. With c = 1 the three numbers fit together like mass, energy and momentum. A density of 4 at rest becomes 5 with a current density of 3, and 25 − 9 is 16.",
      "So when you start to move, ρ and j mix, just as time and distance do: new ρ = (ρ − v j) / s and new j = (j − v ρ) / s, again with c = 1. A neutral wire has ρ = 0, but it does have a j. For a rider the piece −v j is left over, and the wire is charged.",
    ],
    plan: [
      "Ask which one is meant, the charge itself or the charge on each meter or in each cubic meter.",
      "The charge itself is the same for everyone, so there's nothing to calculate.",
      "If you know the density at rest, divide it by the shrinking factor. The current density is ρ times the speed.",
      "For another observer use new ρ = (ρ − v j/c²) / s and new j = (j − v ρ) / s, with v along j.",
      "Check with ρ² − j². With c = 1 it's the same for everyone.",
    ],
    say: {
      ask: "If a moving row of electrons gets denser, why doesn't an atom with fast electrons become charged?",
      points: ["Denser means more on each meter, not more altogether", "The charge of each electron is the same at any speed", "An atom has as many electrons as protons, whatever they do", "Experiments show it, because matter stays neutral when it's heated"],
      model: "Getting denser only means that the same electrons take up less room for me. There are still just as many of them, and each one has the same charge as before. In an atom I count all the electrons, and there are as many as there are protons. How fast they go doesn't change the count. If it did, every hot piece of metal would be charged.",
    },
    see: {
      demo: { plot: "wiredensity" },
      guess: "Look only at the curve for the atoms. They sit still in the wire, so when you fly along it, they're a row of charge rushing past you. How much more charge will you find on a meter at 0.6 of the speed of light, and how much at 0.8? Guess, then follow the curve.",
      saw: "It's 1.25 times as much at 0.6 and 1.67 times as much at 0.8, which is one divided by the shrinking factors 0.8 and 0.6. At 0.3 it's only 1.05. No atom was added at any speed. The same atoms just take up less room.",
    },
    step: "What changes and what does not",
    before: { lesson: "space-time", what: "how energy and momentum mix for someone who moves" },
    make: (r, level): Made | null => {
      const [u, s] = r.pick(SPEEDS), who = r.pick(PEOPLE), k = r.pick([1, 2, 3, 5]), base = { 0.6: 4, 0.8: 6, 0.28: 24, 0.96: 7 }[u], rest = base * k, dense = rest / s, flow = dense * u;
      const cloud = r.pick(["A cloud of electrons", "A bunch of protons", "A cloud of charged dust", "A long beam of ions"]);
      if (level === 1) {
        if (r.chance(0.5)) return densityCases(r, 1);
        const total = r.chance(0.35), Q = r.pick([2, 3, 4, 5, 6, 8, 10, 12]);
        return orChoose(r, total ? {
          question: `${cloud} carries a total of ${Q} nC, for someone who flies along with it. Now it flies past ${who} at ${u} of the speed of light, where the shrinking factor is ${s}. How much charge does ${who} find altogether, in nC?`,
          right: { value: Q, why: "Charge is the same for everybody. Only the space it takes up is shortened." },
          wrong: [
            slip(Q / s, "That factor belongs to the density. There's more charge in each cubic meter, but the cloud has fewer cubic meters.", "speed-changes-charge", `${Q} / ${s} = ${num(Q / s)}`),
            slip(Q * s, "The cloud gets shorter, but no charge falls out of it.", "speed-changes-charge", `${Q} × ${s} = ${num(Q * s)}`),
          ],
          typed: { unit: "nC", hint: "Does the question ask about the charge itself, or about the charge in each cubic meter?" },
          solution: ["The question asks about the charge itself, all of it together.", `Everybody counts the same number of particles, and each particle has the same charge at any speed. So it's ${Q} nC.`],
          sense: `The density is a different matter. In each cubic meter ${who} finds ${num(1 / s)} times as much charge as someone who flies along.`,
          // More on each meter, on fewer meters: a cloud one meter long, counted and measured by the one it flies past.
          proof: () => onAMeter(Q, 0, u) * Math.sqrt(1 - u * u),
        } : {
          question: `${cloud} has a density of ${rest} nC per cubic meter, for someone who flies along with it. It flies past ${who} at ${u} of the speed of light, where the shrinking factor is ${s}. What density does ${who} find, in nC per cubic meter?`,
          right: { value: dense, why: `The same charge sits in a box that's shorter by the factor ${s}, so it's ${rest} / ${s} = ${num(dense)}.` },
          wrong: [
            slip(rest * s, "The box gets shorter, so there's more in each cubic meter, not less.", "upside-down", `${rest} × ${s} = ${num(rest * s)}`),
            slip(rest, "The charge is the same for everybody. But the space it takes up isn't, so the density isn't either.", "views-mixed", `Still ${rest}`),
            slip(rest / s ** 3, "Only the length along the motion is shortened. The width and height stay the same.", "wrong-power", `${rest} / ${s}³ = ${num(rest / s ** 3)}`),
          ],
          typed: { unit: "nC/m³", hint: `One side of each box is shortened to ${s} of its length. What does that do to the charge in a cubic meter?` },
          solution: [`Take a box of the cloud that's one cubic meter for someone who flies along. For ${who} it's shorter along its motion, so it's only ${s} cubic meters.`, `The same ${rest} nC sit in it, so there are ${rest} / ${s} = ${num(dense)} nC in each cubic meter.`],
          sense: "No charge was added. It just has less room.",
          proof: () => onAMeter(rest, 0, u),
        });
      }
      if (level === 2) {
        if (r.chance(0.4)) return densityCases(r, 2);
        const kind = r.int(0, 2);
        return orChoose(r, kind === 0 ? {
          question: `${cloud} has the density ${rest} for someone who flies along with it. It flies past ${who} at ${u} of the speed of light, where the shrinking factor is ${s}. How large is its current density for ${who}, if speeds are measured as fractions of c?`,
          right: { value: flow, why: `For ${who} the density is ${rest} / ${s} = ${num(dense)}, and the cloud moves at ${u}: ${num(dense)} × ${u} = ${num(flow)}.` },
          wrong: [
            slip(rest * u, `You used the density at rest. For ${who} the cloud is denser.`, "views-mixed", `${rest} × ${u} = ${num(rest * u)}`),
            slip(dense, "That's the density. Multiply it by the speed to get the current density.", "stopped-early", `${rest} / ${s} = ${num(dense)}`),
            slip(rest * s * u, "The density grows when the cloud is shortened, so divide by the factor.", "upside-down", `${rest} × ${s} × ${u} = ${num(rest * s * u)}`),
          ],
          typed: { unit: "", hint: `First find the density for ${who}. Then use j = ρ u.` },
          solution: [`For ${who} every box of the cloud is shorter by the factor ${s}, so the density is ${rest} / ${s} = ${num(dense)}.`, "The current density is the charge that crosses a square meter in a second, and that's density times speed.", `j = ${num(dense)} × ${u} = ${num(flow)}.`],
          sense: `${rest}, ${num(dense)} and ${num(flow)} fit together like mass, energy and momentum: ${num(dense)}² − ${num(flow)}² = ${rest}².`,
          proof: () => { const n = onAMeter(rest, 0, u); return area(() => n, 0, u, 100); },
        } : kind === 1 ? {
          question: `${cloud} flies past ${who}, who measures a density of ${num(dense)} and a current density of ${num(flow)}, with speeds as fractions of c. What density would someone flying along with the cloud find?`,
          right: { value: rest, why: `The speed is j / ρ = ${num(flow)} / ${num(dense)} = ${u}, and the shrinking factor there is ${s}. At rest the cloud is longer, so its density is ${num(dense)} × ${s} = ${num(rest)}.` },
          wrong: [
            slip(dense / s, "At rest nothing is squeezed, so the density has to be smaller.", "upside-down", `${num(dense)} / ${s} = ${num(dense / s)}`),
            slip(dense - flow, "You took the plain difference, but it's the squares that count: ρ² − j².", "wrong-power", `${num(dense)} − ${num(flow)} = ${num(dense - flow)}`),
            slip(dense, "That's the density of the squeezed cloud. For someone who flies along, the cloud is longer.", "views-mixed", `Still ${num(dense)}`),
          ],
          typed: { unit: "", hint: "The current density is density times speed. So how fast is the cloud, and what's the shrinking factor?" },
          solution: [`j = ρ u, so u = ${num(flow)} / ${num(dense)} = ${u} of the speed of light.`, `The shrinking factor is √(1 − ${u}²) = ${s}.`, `For someone who flies along, the cloud is at rest and longer, so it's less dense: ${num(dense)} × ${s} = ${num(rest)}.`],
          sense: `There's a quick way, the same one that gives you the mass from energy and momentum: √(${num(dense)}² − ${num(flow)}²) = ${num(rest)}.`,
          proof: () => solve((q) => onAMeter(q, 0, flow / dense) - dense, 0, 10 * dense),
        } : {
          question: `A cloud of charge is ${num(rest / 2)} m long for someone who flies along with it. It flies past ${who} at ${u} of the speed of light, where the shrinking factor is ${s}. How long is it for ${who}, in meters?`,
          right: { value: (rest / 2) * s, why: `Moving things are shortened along their motion: ${num(rest / 2)} × ${s} = ${num((rest / 2) * s)} m. The charge in the cloud stays the same.` },
          wrong: [
            slip(rest / 2 / s, "That would make it longer. It's the density that you divide by the factor, and the length you multiply by it.", "upside-down", `${num(rest / 2)} / ${s} = ${num(rest / 2 / s)}`),
            slip(rest / 2, "Lengths along the motion aren't the same for everybody. The charge is.", "views-mixed", `Still ${num(rest / 2)}`),
            slip((rest / 2) * (1 - u), "You used the speed itself. The factor is √(1 − u²).", "wrong-power", `${num(rest / 2)} × (1 − ${u}) = ${num((rest / 2) * (1 - u))}`),
          ],
          typed: { unit: "m", hint: "A moving thing is shortened along its motion by the shrinking factor." },
          solution: [`For ${who} the cloud is moving, and moving things are shortened along their motion.`, `${num(rest / 2)} × ${s} = ${num((rest / 2) * s)} m.`, `All of its charge is still in it, so there's ${num(1 / s)} times as much on each meter.`],
          sense: "Length times charge per meter gives the whole charge, and that comes out the same for both people.",
          proof: () => (rest / 2) * (1000 / onAMeter(1000, 0, u)),
        });
      }
      if (r.chance(0.35)) return densityCases(r, 3);
      const neutral = r.chance(0.5), rho = neutral ? 0 : r.pick([2, 3, 4, 5, 6, 8, 10]), j = r.sign() * r.pick([1, 2, 3, 4, 5, 6, 8, 10]), newRho = (rho - u * j) / s, newJ = (j - u * rho) / s, askJ = r.chance(0.35), right = askJ ? newJ : newRho;
      if (Math.abs(right) < 0.05 || (!neutral && Math.abs(j) > rho * 3)) return null;
      const sg = (x: number) => (x < 0 ? `(−${num(-x)})` : num(x));
      return orChoose(r, {
        question: `For someone at rest, a ${neutral ? "neutral wire has the density 0" : `thick charged wire has the density ${rho}`} and the current density ${j > 0 ? j : `−${-j}`}, where plus means to the right and speeds are fractions of c. ${who} flies along it to the right at ${u}, where the shrinking factor is ${s}. What ${askJ ? "current density" : "density"} does ${who} find?`,
        right: { value: right, why: askJ ? `new j = (j − v ρ) / s = (${num(j)} − ${u} × ${rho}) / ${s} = ${num(newJ)}.` : `new ρ = (ρ − v j) / s = (${rho} − ${u} × ${sg(j)}) / ${s} = ${num(newRho)}.` },
        wrong: [
          ...(askJ ? [] : [slip((rho + u * j) / s, "The sign got flipped. In the rule, the piece v j is subtracted, whatever the sign of j.", "direction-lost", `(${rho} + ${u} × ${sg(j)}) / ${s} = ${num((rho + u * j) / s)}`)]),
          ...(askJ && rho ? [slip((j + u * rho) / s, "The sign got flipped. For this rider the charge of the wire moves backward, so the piece v ρ is subtracted.", "direction-lost", `(${num(j)} + ${u} × ${rho}) / ${s} = ${num((j + u * rho) / s)}`)] : []),
          slip(askJ ? j : rho, "That's what someone at rest finds. For someone who moves, ρ and j mix.", "views-mixed", `Still ${num(askJ ? j : rho)}`),
          slip(askJ ? j - u * rho : rho - u * j, "You still have to divide by the shrinking factor.", "stopped-early", askJ ? `${num(j)} − ${u} × ${rho} = ${num(j - u * rho)}` : `${rho} − ${u} × ${sg(j)} = ${num(rho - u * j)}`),
          slip(askJ ? j / s : rho / s, askJ ? "The density adds a piece as well, −v ρ." : "The current adds a piece as well, −v j.", "one-part-only", `${num(askJ ? j : rho)} / ${s} = ${num(askJ ? j / s : rho / s)}`),
        ],
        typed: { unit: "", hint: askJ ? "new j = (j − v ρ) / s, with c = 1." : "new ρ = (ρ − v j) / s, with c = 1. Watch the sign of j." },
        solution: ["ρ and j mix like energy and momentum, or like time and distance.", askJ ? `With c = 1 the rule is new j = (j − v ρ) / s.` : `With c = 1 the rule is new ρ = (ρ − v j) / s.`, askJ ? `Here that's (${num(j)} − ${u} × ${rho}) / ${s} = ${num(j - u * rho)} / ${s} = ${num(newJ)}.` : `Here that's (${rho} − ${u} × ${sg(j)}) / ${s} = ${num(rho - u * j)} / ${s} = ${num(newRho)}.`],
        sense: neutral ? (askJ ? "It can't be zero at any speed. A neutral wire with a current has a magnetic field for everybody." : `${j > 0 ? "If you go with the current, the wire looks negative" : "If you go against the current, the wire looks positive"}, though it's neutral for someone at rest.`) : `As a check, ρ² − j² is ${num(rho * rho - j * j)} for the person at rest and ${num(newRho * newRho - newJ * newJ)} for ${who}.`,
        // Split it into two rows, one at rest and one that runs at half the speed of light, and count each row for the rider.
        proof: () => { const run = j / 0.5, still = rho - run, a = onAMeter(1, 0, u), b = onAMeter(1, 0.5, u), w = (0.5 - u) / (1 - 0.5 * u); return askJ ? still * a * -u + run * b * w : still * a + run * b; },
      });
    },
  },
  {
    id: "real-or-drawn", name: "Here, now, and for whom", concept: true,
    spot: "There are field lines that seem to travel, magnets that move past, a left hand and a right hand, or two people who describe one push.",
    teach: [
      "Think of a weather map. It has lines of equal pressure on it, and an hour later the lines are somewhere else. Nobody asks how fast one particular line traveled, because each map is drawn from scratch. What's real is the pressure where you are, which a barometer can show you.",
      "Field lines are lines on a map too. What's real is the push a charge would get, here and now. To find it you need three things, all from the same observer: E here, B here, and the speed of the charge. Then F = q (E + v × B) and you're done. You never have to follow a line.",
      "Two observers may get different numbers for all three. For the one riding with the charge, v is zero, so only E can push. The other may find no E at all and a push from B. Both predict the same event. But if you mix the E of one with the B of the other, you count the push twice or not at all.",
      "The hand is only a drawing rule as well. It settles which way we draw the arrow of B. We use it once to draw B, and once more to get the push from it. If you use your left hand both times, all your arrows for B point backward, but you find exactly the same pushes.",
    ],
    plan: [
      "Ask what an instrument could show, such as a push, a path or a pointer.",
      "Choose one observer and stay there. How fast is the charge moving for this observer?",
      "Use the E and B that this observer finds at the place of the charge, right now.",
      "Work out F = q (E + v × B), with the same hand from beginning to end.",
      "Compare with the other observer only at the end. Does the same thing happen?",
    ],
    say: {
      ask: "When I pull a magnet away, do its field lines move along with it?",
      points: ["The lines are drawn from scratch for each moment", "Nothing marks a line, so it has no speed", "What changes is the field at each place", "The push on a charge comes from E, B and its own speed, here and now"],
      model: "That question has no answer, because nothing marks a line, so I couldn't recognize it again. At each moment there's a field at each place, and I can draw lines through it. A moment later I draw new ones. What I can say is how the field at one place changes when the magnet goes away. And that's enough to find the push on any charge.",
    },
    see: {
      demo: { plot: "fieldmix" },
      guess: "For someone at rest, E is 1 and B is 2 at this place, in units where you can compare the two. Another person flies by at half the speed of light. What will E be for that person? And is there a speed at which nobody would find a B here? Guess, then follow the two curves.",
      saw: "At 0.5 the electric field is zero, though nobody has touched anything, and B is 1.73. At other speeds both fields come out differently again, but with these values B is never zero. What stays the same is E² − B², which is −3 for everybody. So E and B depend on the place, the moment and the observer.",
    },
    step: "Three questions instead",
    before: { lesson: "special-relativity", what: "how two people in motion measure different lengths and times, and still agree on what happens" },
    make: fromCases({
      1: [
        (r) => {
          const [mover, stays] = r.pick([["A strong magnet flies past", "a charged drop that's hanging at rest"], ["A strong electromagnet rushes past", "a proton that's at rest"], ["A bar magnet on a train passes", "a charged ball beside the track"], ["Somebody waves a magnet past", "a charged bead lying on a table"]] as const);
          return {
            question: `${mover} ${stays}. The charge gets a push. Which part of F = q (E + v × B) does it come from?`,
            right: ["Only from q E, because the charge itself is at rest", "The v in the law is the speed of the charge. Here it's zero, so B can't push. A moving magnet has an electric field as well."],
            wrong: [["From q v × B, with the speed of the magnet as v", "The v isn't the speed of the magnet. It's the speed of the charge, as measured by whoever is looking.", "views-mixed"], ["From the field lines of the magnet that cut through the charge", "The lines are only a drawing. You can't measure how fast one of them moves, so you can't calculate anything from it.", "drawing-is-real"]],
            solution: ["Ask the three questions. How fast is the charge moving? It's at rest, so v is zero.", "Then v × B is zero as well, however strong B is. Only q E is left, so there has to be an electric field where the charge is."],
            sense: "If you ride along with the magnet, it's the other way around. The magnet has only a B, and the charge moves, so you'd call the same push magnetic.",
            because: "Two observers have to agree that the charge is pushed. For the one who sees the charge at rest, the only thing that can push it is an electric field.",
          };
        },
        (r) => {
          const real = r.pick(["The push on a charge that flies through a certain spot", "Whether two wires pull together or push apart", "Which way a compass needle settles", "How strongly the path of an electron bends"]), drawn = r.pick(["How fast a field line moves away with its magnet", "Which of today's field lines is the same as a certain line from yesterday", "How many field lines a magnet has"]), hand = r.pick(["Whether B really goes around a wire like a right-handed or a left-handed screw", "Whether nature uses the right hand to make B"]);
          return {
            question: "Three people want to measure something about magnets. Which of these can an experiment find out?",
            right: [real, "This is something that happens. Every observer can see it, and you don't need a rule for drawing arrows."],
            wrong: [[drawn, "We draw the lines ourselves. Nothing marks one of them, so there's nothing to follow or to count.", "drawing-is-real"], [hand, "That's a matter of agreement. With the other hand all the arrows of B are drawn backward, and every push comes out the same.", "drawing-is-real"]],
            solution: ["Ask of each one which instrument would show it.", `${real}: for that you only need a charge, a wire or a needle, and a pair of eyes. The other two are about how we draw things.`],
            sense: "Good questions about fields always end with something that moves or a pointer that turns.",
            because: "Two labs with different drawing rules would agree on this one, and they could argue forever about the other two.",
          };
        },
        (r) => {
          const [event, what] = r.pick([["two wires with currents the same way", "They pull together"], ["two wires with opposite currents", "They push apart"], ["an electron that moves along beside a wire, the same way as the electrons in it", "It is pulled to the wire"], ["two coils on one axis with currents that go around the same way", "They pull together"]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} grew up with a book where every rule for magnets uses the left hand. ${who} works out what happens with ${event}. What's the result?`,
            right: [`${what}, just as with the right hand`, "You use the hand twice, once for B and once for the push. The two reversals cancel."],
            wrong: [[`The opposite of the truth: ${what === "They pull together" ? "they push apart" : what === "They push apart" ? "they pull together" : "it is pushed away"}`, "Only the arrow of B is drawn the other way. The second step flips it back.", "drawing-is-real"], ["Nothing sensible, because nature uses the right hand", "Nature doesn't use a hand at all. The hand only settles which way we draw the arrow.", "drawing-is-real"]],
            solution: ["In the first step, from the current to B, the left hand draws B the other way around.", "In the second step, from B to the push, the left hand flips the result once more. Two reversals cancel."],
            sense: "There's just one thing to watch. Don't switch hands in the middle.",
            because: "The wires don't know which book you read. They did what they do long before anybody drew an arrow.",
          };
        },
      ],
      2: [
        (r) => {
          const [shape, axis] = r.pick([["A round bar magnet", "around its long axis"], ["A round disk magnet", "around the axis through its middle"], ["A ball-shaped magnet", "around the line through its poles"]] as const);
          return {
            question: `${shape} spins ${axis}. Do its field lines spin along with it?`,
            right: ["That has no answer, because B stays the same at each place", "The magnet looks the same however far it has turned. So the field at each place never changes, and nothing marks a line."],
            wrong: [["Yes, because they're fixed to the magnet", "Then B at any one place should change each time a line comes by. But it stays the same all the time.", "drawing-is-real"], ["No, they stand still in space while the magnet turns under them", "That sounds different, but no measurement could tell the two apart. A line has no speed, not even a speed of zero.", "drawing-is-real"]],
            solution: ["Ask what an instrument at one place would show.", "The magnet looks the same at every moment of its turn, so B at each place stays as it is.", "Lines that turn and lines that stand still would give the same B, so no experiment can decide between them."],
            sense: "The push on a charge nearby follows from E and B where it is and from its own speed. You don't need a line for that.",
            because: "Paint the magnet all one color and have someone set it spinning. If you could only measure B, you'd never find out whether it spins.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [thing, pulled] = r.pick([["A negative charge", "pulled to the wire"], ["An electron", "pulled to the wire"], ["A negative ion", "pulled to the wire"]] as const), F = r.pick([2, 3, 4, 5, 6, 8]);
          return {
            question: `${thing} moves along a wire as fast as the electrons in it, and it's ${pulled}. Someone beside the wire finds E = 0 and a magnetic push of ${F}. A rider finds the charge at rest and an electric push of about ${F}. ${who} adds the two and gets ${2 * F}. What's wrong?`,
            right: ["It mixes the rider's E with the v found by someone at rest", "Each of the two can explain the whole push. They're describing one push, not two."],
            wrong: [["Nothing, because both fields are there, so both pushes add up", "For each person only one of the two pushes is there. For the rider v is zero, and for the other one E is zero.", "views-mixed"], ["The magnetic push has to be left out, because it isn't real", "It's as real as the other. For someone at rest it's the only push there is.", "one-part-only"]],
            solution: ["The law F = q (E + v × B) needs all three numbers from one observer.", "Beside the wire, E = 0 and the charge moves, so there's only the magnetic part.", "For the rider the charge is at rest, so there's only the electric part. Use one set or the other, and never a number from each."],
            sense: "If two people tell you the same story in two languages, you haven't heard two stories.",
            because: "Watch how quickly the charge gets closer to the wire. That's one event, and it fits a push of that size, not one twice as large.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [case1, truth, wrong] = r.pick([["two wires with currents the same way", "pull together", "push apart"], ["two wires with opposite currents", "push apart", "pull together"], ["two coils on one axis with currents that go around the same way", "pull together", "push apart"]] as const);
          return {
            question: `${who} wants to know what happens with ${case1}. ${who} uses the right hand to find the field, but the left hand to find the push, because the right one is holding the pencil. What's the result?`,
            right: [`The wrong result: they would ${wrong}`, "If you switch hands once, there's only one reversal, and nothing cancels it."],
            wrong: [[`The right result: they ${truth}`, "You only get that if you use the same hand both times.", "direction-lost"], ["It depends on which hand nature really uses", "Nature doesn't use one. What matters is only that we don't switch hands along the way.", "drawing-is-real"]],
            solution: ["The right hand twice gives the right push, and so does the left hand twice.", "One of each has a single reversal in it, so the push comes out backward.", `So the mixed method says that they ${wrong}, but an experiment shows right away that they ${truth}.`],
            sense: "Put the pencil down, or do both steps with the left hand.",
            because: "Test the method on a case you know well. If it says that a motor runs backward, one of its steps has the wrong sign.",
          };
        },
        (r) => {
          const [a, b] = r.pick([["Amara stands beside a track with a magnet on the ground", "Ben sits in a train with a charged ball in his lap"], ["Gita stands beside a magnet", "Omar cycles past it with a charged balloon"], ["Rosa stands beside a coil with a current", "Sven drives past it with a charged comb on the seat"]] as const), [n1, n2] = [a.split(" ")[0], b.split(" ")[0]], thing = b.includes("ball ") ? "ball" : b.includes("balloon") ? "balloon" : "comb";
          return {
            question: `${a}. ${b}. The ${thing} feels a small push while it passes. What do the two say about it?`,
            right: [`${n1} finds a magnetic push, ${n2} an electric one`, `For ${n1} the ${thing} moves, so B pushes it. For ${n2} it's at rest, so only E is left to push it.`],
            wrong: [["Both have to call it a magnetic push, because a magnetic field causes it", `For ${n2} the ${thing} isn't moving, and B does nothing to a charge at rest. It doesn't matter what the source looks like.`, "views-mixed"], [`${n2} finds no push, because the ${thing} is at rest`, "Both see it pushed aside or pressed against something, so both have to find a push.", "views-mixed"]],
            solution: [`${n1} finds a magnetic field and a charge that moves through it: q v × B.`, `${n2} finds a charge at rest. The source of the field rushes past, and that gives it an electric field too: q E.`, "The two pushes have different names, and at speeds like these nearly the same size."],
            sense: "Which part we call electric and which magnetic depends on who's looking. That there's a push doesn't.",
            because: `Give the ${thing} a soft spring to lean on. Both people see the spring get squeezed, and each of them needs a reason for it.`,
          };
        },
      ],
      3: [
        (r) => {
          const [beam, n] = r.pick([["two beams of electrons", "electrons"], ["two beams of protons", "protons"], ["two rows of negative ions", "ions"]] as const), u = r.pick([0.1, 0.3, 0.5, 0.8]);
          return {
            question: `In a vacuum ${beam} run side by side, the same way and equally fast, at ${u} of the speed of light. Two wires with currents the same way pull together. What do the beams do?`,
            right: ["They push apart, but less strongly than they would at rest", "The beams are charged, and wires aren't. The electric push is always larger than the magnetic pull."],
            wrong: [["They pull together, like all currents that go the same way", `The magnetic pull is there. But nothing balances the charge of the ${n}, and their electric push is larger.`, "one-part-only"], ["Nothing, because the electric and magnetic parts cancel", `They would only cancel at the speed of light. At ${u} of it, the magnetic part is ${num(u * u)} of the electric one.`, "one-part-only"]],
            solution: [`Ride along with the beams. Then all the ${n} are at rest, and like charges at rest push each other apart. That's all there is.`, "All observers agree on whether the beams move apart. So they push apart for someone in the lab as well.", `In the lab there are two parts, an electric push and a magnetic pull that's v²/c² = ${num(u * u)} times as large. The push wins.`],
            sense: "In a wire the atoms cancel the electric push almost perfectly. Only then can you notice the small magnetic part.",
            because: "The magnetic part has two speeds in it, each divided by c. As long as both are less than c, the product is less than 1, so it can never win.",
          };
        },
        (r) => {
          const wire = r.chance(0.5), who = r.pick(PEOPLE), [thing, n] = wire ? r.pick([["a neutral copper wire with a current", ""], ["the neutral wire of a toaster with a strong current", ""]] as const) : r.pick([["a beam of electrons in a vacuum", "electrons"], ["a row of protons that all fly equally fast", "protons"], ["a thin cloud of charged dust that drifts along", "dust grains"]] as const);
          return {
            question: `${who} wants to make the magnetic field of ${thing} disappear just by moving. Is there a speed that does it?`,
            right: wire ? ["No, because at every speed some current is left", "For a neutral wire, new j is j divided by the shrinking factor. That's never zero, so everybody finds some B."] : [`Yes, just as fast as the ${n}`, `Then all the ${n} are at rest for ${who}. Nothing moves, so there's no current and no B.`],
            wrong: wire ? [["Yes, just as fast as the electrons in it", "Then the electrons are at rest. But the atoms now move backward, and they carry a current too.", "one-part-only"], ["Yes, because magnetism is only electricity seen by someone who moves", "There's some truth in that, but it goes too far. Electric and magnetic fields do mix, but you can't make this one disappear by moving.", "views-mixed"]] : [["No, a magnetic field can't vanish just because you look at it differently", "It can. B comes from moving charge, and whether a charge moves depends on who's looking.", "views-mixed"], ["No, because then the charge would have to vanish as well", "The charge stays, and so does its electric field. Only the current is gone.", "speed-changes-charge"]],
            solution: wire ? ["A wire has two rows, the electrons and the atoms.", `If ${who} goes along with the electrons, the atoms move the other way. If ${who} stands still, the electrons move.`, "Whatever the speed, the two rows are never both at rest. So there's always a current left, and a B with it."] : ["Here there's only one row, and all of it moves together.", `If you go along with it, all the ${n} are at rest.`, "Charges at rest make an electric field and no magnetic one."],
            sense: wire ? `Even riding with the electrons, ${who} finds a B around the wire. A charge riding along with ${who} just doesn't feel it.` : "So some magnetic fields disappear if you move the right way, and others never do.",
            because: wire ? "With c = 1, the quantity ρ² − j² is the same for everybody. For a neutral wire it's less than zero, and nobody for whom j is zero could get that." : "With c = 1, the quantity ρ² − j² is more than zero here. So there can be an observer for whom j is zero and all of it is ρ².",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), what = r.pick(["two wires with currents", "a compass beside a wire", "a coil and an electron beam"]);
          return {
            question: `${who} is talking by radio with people on a planet far away and wants to explain which hand is our right one. ${who} describes an experiment with ${what} and tells them what happens. Can they tell from that which hand we mean?`,
            right: ["No, because their left hand would give the same result", "Every push you can observe uses the hand twice, so the choice drops out."],
            wrong: [["Yes, because B goes around a wire like a right-handed screw", "That's how we draw it. They may draw it the other way, and nothing in the experiment would tell them they're wrong.", "drawing-is-real"], ["Yes, but only if they have the same kind of magnets as we do", "It's the same with any magnets. Which end we call north is a matter of agreement as well.", "drawing-is-real"]],
            solution: ["Write down what they can observe: wires pull together, paths bend, needles turn.", "To predict any of these, you use a hand to go from the current to B, and again to go from B to the push.", "Used twice, the left hand gives the same as the right one. So nothing they observe tells them which one we use."],
            sense: "There is an experiment that can tell, with a certain kind of radioactive decay, and it came as a great surprise in 1957. Electricity and magnetism can't do it.",
            because: "Look at the whole experiment in a mirror. What you see there could be done as a real experiment too, and it obeys the same laws.",
          };
        },
        (r) => {
          const [first, second] = r.pick([["going out", "coming back"], ["going to the lamp", "coming back from the lamp"]] as const), who = r.pick(PEOPLE);
          return {
            question: `A lamp cord has two wires, one with the current ${first} and one with the current ${second}. ${who} flies along the cord and finds one wire positive and the other negative. Has charge been made?`,
            right: ["No, in the whole loop plus and minus still balance", "In one wire the atoms are packed more tightly than the electrons, and in the other it's the electrons. What's extra in one wire is missing in the other."],
            wrong: [["Yes, because speed makes new charge in the wires", "Charge is the same for everybody. Only how tightly the rows are packed depends on the speed.", "speed-changes-charge"], ["No, because both wires are really neutral, and the charge is only an illusion", "For the rider it's perfectly real. It has an electric field that would push on a charge beside the wire.", "views-mixed"]],
            solution: [`In one wire the electrons go the same way as ${who}. There the atoms are packed more tightly, so this wire is positive.`, `In the other wire the electrons come toward ${who} and pass faster than the atoms. They're squeezed more, so this wire is negative.`, "Count the whole loop. Every electron is somewhere in it, and so is every atom, so the numbers are equal for every observer."],
            sense: "All that changes is where each electron is “now”, and people in motion don't agree about “now”.",
            because: "Put the whole loop, with its lamp and battery, into a closed box. Nothing passes through the walls, so the total charge inside can't change for anybody.",
          };
        },
      ],
    }),
  },
];

export const coach: LessonCoach = {
  lesson: "magnetostatics", mistakes, ideas,
  questions: {
    // A proton flies exactly along the direction of a magnetic field.
    ggy4q4: {
      idea: "sideways-push", level: 1, options: [{ mistake: "like-electric", work: ["The field points forward, so it pushes forward."] }, null, { mistake: "angle-forgotten", work: ["Charges in a magnetic field go around in circles."] }],
      solution: ["The magnetic push is q v B sin θ, where θ is the angle between the motion and B.", "The proton flies along B, so θ is 0° and sin θ is 0.", "That means there's no push, and it flies straight on at the same speed."],
      sense: "Imagine turning the picture around the line of flight. No sideways direction is better than any other, so there's nowhere for a push to point.",
    },
    // A copper wire has a cross-section of 2 square millimeters and carries 3 amperes.
    "1gi659i": {
      idea: "drift", level: 1,
      typed: [
        { value: 0.22, why: "The cross-section is missing. A wire with twice the cross-section holds twice as many electrons in each millimeter, so they only need half the speed.", mistake: "one-part-only", work: ["3 / 13.6 = 0.22"] },
        { value: 9.07, why: "The fraction is upside down. More current has to mean more speed.", mistake: "upside-down", work: ["13.6 × 2 = 27.2", "27.2 / 3 = 9.07"] },
        { value: 0.44, why: "The cross-section belongs on the bottom. In a thicker wire the electrons go slower.", mistake: "upside-down", work: ["3 × 2 / 13.6 = 0.44"] },
        { value: 81.6, why: "You multiplied everything. But 3 coulombs per second is only a small part of the 27.2 in each millimeter.", mistake: "upside-down", work: ["3 × 13.6 × 2 = 81.6"] },
      ],
      solution: ["One millimeter of this wire is 2 cubic millimeters, so it holds 13.6 × 2 = 27.2 coulombs of free electrons.", "A current of 3 amperes is 3 coulombs per second.", "So the stretch of electrons that passes by in a second is 3 / 27.2 = 0.11 millimeters long, and the drift is 0.11 mm/s."],
      sense: "At that speed it takes two and a half hours to go one meter. A snail is about ten times as fast.",
    },
    // In a loudspeaker, 5 meters of thin wire are wound into a coil that sits across a field of 0.8 tesla.
    "1jkvaij": {
      idea: "push-on-wire", level: 1,
      typed: [
        { value: 0.4, why: "That's the push on one meter. There are 5 meters of wire in the field.", mistake: "stopped-early", work: ["0.5 × 0.8 = 0.4"] },
        { value: 0.08, why: "You divided by the length. But with more wire in the field, the push is stronger.", mistake: "upside-down", work: ["0.5 × 0.8 / 5 = 0.08"] },
        { value: 4, why: "The current is missing. Without a current there would be no push at all.", mistake: "one-part-only", work: ["5 × 0.8 = 4"] },
        { value: 3.125, why: "You divided by the field, but a stronger field has to push harder.", mistake: "upside-down", work: ["5 × 0.5 / 0.8 = 3.125"] },
      ],
      solution: ["All of the wire runs straight across the field, so each meter is pushed with I B.", "That's 0.5 × 0.8 = 0.4 newtons on each meter.", "There are 5 meters, all pushed the same way, so 0.4 × 5 = 2 N."],
      sense: "That's about the weight of 200 grams, which is a strong push for a light paper cone.",
    },
    // You draw a closed loop on paper next to a wire with a current. The wire does not go through the loop.
    dhkgyg: {
      idea: "around-a-loop", level: 2, options: [{ mistake: "sum-for-field", work: ["The circulation is zero, so the field must be zero too."] }, { mistake: "sum-for-field", work: ["The wire makes a field on the loop, so its current counts."] }, null],
      solution: ["Ampère's law only counts currents that pass through the loop. If you stretch a film across it, no wire pierces the film, so the circulation is zero.", "But the wire is close by, and it makes a field at every point of the loop.", "So the contributions have to cancel. On the near side you walk against a strong field for a short way, and on the far side with a weak field for a long way.", "B falls off as 1/r, and an arc covering the same angle grows as r. So the two contributions are exactly equal and opposite."],
      sense: "If you moved the loop so that it went around the wire, the circulation would jump to 1.26 millionths for each ampere.",
    },
    // Two long cables run side by side, 5 cm apart. Each carries 500 amperes.
    "17mdz2t": {
      idea: "two-wires", level: 1,
      typed: [
        { value: 0.01, why: "You put in 5 for the distance. The rule needs meters, and 5 cm is 0.05 m.", mistake: "units-slip", work: ["0.0000002 × 500 × 500 / 5 = 0.01"] },
        { value: 0.002, why: "You used only one of the currents. This is the field of one cable, in tesla, and the other cable feels it with its own 500 A.", mistake: "one-part-only", work: ["0.0000002 × 500 / 0.05 = 0.002"] },
        { value: 20, why: "You divided by the square of the distance. That's right for two small charges, but for two long wires it's one over the distance.", mistake: "wrong-power", work: ["0.0000002 × 500 × 500 / 0.0025 = 20"] },
        { value: 0.05, why: "The distance is missing. This is the force at one meter, and at 5 cm it's 20 times as strong.", mistake: "stopped-early", work: ["0.0000002 × 500 × 500 = 0.05"] },
      ],
      solution: ["Take it in two steps. The field of the first cable where the second one is comes to 0.0000002 × 500 / 0.05 = 0.002 T.", "The second cable feels it with its own current: 500 × 0.002 = 1 N on each meter.", "It works the same way in the other direction, so each cable feels 1 N on each meter."],
      sense: "That's the weight of a small apple on each meter. If one cable brings the current and the other takes it back, the force pushes them apart.",
    },
    // Seen from a negative charge moving along with the electrons, what pulls it to the wire?
    "1749x8": {
      idea: "the-rider", level: 1, options: [null, { mistake: "views-mixed", work: ["The force is q v × B, and there's a B around the wire."] }, { mistake: "views-mixed", work: ["At rest there's no magnetic push, and a neutral wire has no electric one."] }],
      solution: ["Stay with the rider. For the rider the charge is at rest, so B does nothing to it.", "But the atoms rush past, and a row that rushes past is squeezed. The electrons are at rest, so their row isn't squeezed.", "So there are more atoms than electrons on each meter. The wire is positive, and it pulls the negative charge with an electric force."],
      sense: "There has to be some pull, because everybody sees the charge get closer to the wire.",
    },
    // A negative charge beside the wire runs the other way, against the drift of the electrons.
    "5whii9": {
      idea: "the-rider", level: 2, options: [{ mistake: "direction-lost", work: ["The rider finds a positive wire, as before."] }, { mistake: "views-mixed", work: ["There are equally many atoms and electrons, so there's no force."] }, null],
      solution: ["For this rider both rows rush past. The atoms pass at the rider's own speed.", "The electrons come toward the rider, so they pass even faster.", "The faster row is squeezed more. That's the row of electrons, so the wire is negative.", "A negative wire pushes a negative charge away. From beside the wire, you'd say that two opposite currents push apart. Both stories end the same way."],
      sense: "Try it with 10 atoms and 10 electrons on a meter and both speeds at 0.6 of the speed of light. The rider finds 12.5 atoms and 17 electrons.",
    },
    // Close to the nucleus of a gold atom, electrons move at more than half the speed of light.
    "1c922u": {
      idea: "charge-and-density", level: 1, options: [{ mistake: "speed-changes-charge", work: ["Fast things get harder to push, so their charge grows too."] }, null, { mistake: "speed-changes-charge", work: ["A moving row is squeezed, so there's more charge."] }],
      solution: ["Count the charges. There are 79 protons and 79 electrons.", "Each one has the same charge at every speed. That's been tested to better than one part in a billion billion.", "Squeezing would only change how tightly a moving row is packed, not how many electrons there are.", "So the total is zero in gold, just as it is in carbon."],
      sense: "If it weren't, a gold ring would be charged, and every chemical reaction would make sparks.",
    },
    // A magnet flies past a charge that is at rest, and the charge gets a push.
    "1c8o52r": {
      idea: "real-or-drawn", level: 1, options: [{ mistake: "views-mixed", work: ["Something is moving, so its speed goes into q v B."] }, { mistake: "drawing-is-real", work: ["The lines are fixed to the magnet and sweep over the charge."] }, null],
      solution: ["The law is F = q (E + v × B), and v is the speed of the charge, as measured by whoever is looking.", "The charge is at rest, so v × B is zero, however strong B is.", "But the charge does get pushed. So there's an E where it is, and the push is q E.", "A moving magnet has an electric field as well as a magnetic one."],
      sense: "If you ride along with the magnet, the magnet is at rest and the charge moves. Then you'd call the same push magnetic.",
    },
    // A distant civilization uses the left hand for all its magnetic rules.
    "11lc9pd": {
      idea: "real-or-drawn", level: 2, options: [{ mistake: "drawing-is-real", work: ["Their B goes around the other way, so the push must be reversed too."] }, { mistake: "drawing-is-real", work: ["Their hand is the mirror image of ours, so their paths are too."] }, null],
      solution: ["To find a push you use your hand twice, first from the current to B, and then from B to the push.", "With the left hand, B is drawn the other way around.", "In the second step the left hand flips the push once more, and the two reversals cancel.", "So parallel currents attract and paths bend just as they do for us. Only the arrows for B in their drawings are reversed."],
      sense: "A choice that changes no experiment is only a convention, like driving on the left.",
    },
  },
};
