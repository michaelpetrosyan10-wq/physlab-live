/** What a current is, the push of a magnetic field, the fields of wires and coils, and the same wire seen by someone who moves. */
import type { Random } from "../random";
import { area, fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, G_EARTH as g, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "like-electric", habit: "names", name: "Gave B the manners of E",
    thinking: "An electric field pushes a charge along itself, also when the charge is at rest, and speeds it up. A magnetic field is called a field too, and a magnet visibly pulls a nail toward it. So it seems that B must push charges in the same way.",
    why: [
      "The Earth's magnetic field is all around you. On a dry day there is charge on your hair and on your sweater, and none of it has ever been pulled to the north. Only a charge in motion feels B.",
      "And the push stands at a right angle to the motion, always. A push from the side can turn a thing, but it cannot make it faster. Think of a dog on a leash that runs around you: the leash pulls all the time, and the dog gets no faster from it.",
    ],
    fix: "Ask first: does the charge move, and does it move across B? The push then stands at a right angle to both. It turns the motion and never speeds it up.",
    always: "B pushes only what moves across it, and only sideways.",
  },
  {
    id: "angle-forgotten", habit: "direction", name: "Did not look at the angle",
    thinking: "The rule q v B, or I L B, is short and easy to remember, and in most examples it is all one needs. The small sin θ behind it is quickly lost, or the cosine slips in, because so many other shares are cosines.",
    why: [
      "Take the extreme case. A charge that flies exactly along B is not pushed at all. The sine of 0° is zero, so it fits, and the cosine is 1, so it does not.",
      "Think of rain that falls straight down. A tray held level catches a lot, and a tray held upright catches none. B in the same way catches only the part of the motion that goes across it.",
    ],
    fix: "Split the motion into a part along B and a part across it. Only the part across counts, and that is v sin θ.",
    always: "Along B: nothing. Across B: everything. In between: the sine.",
  },
  {
    id: "fast-electrons", habit: "everyday", name: "Electrons race to the lamp",
    thinking: "You press the switch and the lamp is on at once, even at the end of a long corridor. So the electrons must have run from the switch to the lamp in no time.",
    why: [
      "Open a tap at the end of a full garden hose. Water comes out at once. But the water that comes out was not at the other end a moment ago. It stood in the hose already, right behind the tap.",
      "A copper wire is full of electrons, 13.6 coulombs of them in every cubic millimeter. One coulomb a second is a tiny part of that. So it is enough if they all creep forward by less than a tenth of a millimeter in a second.",
    ],
    fix: "Keep two speeds apart: how fast the start is passed along, which is nearly the speed of light, and how fast the electrons drift, which is slower than a snail.",
    always: "The wire is full already. The electrons only creep.",
  },
  {
    id: "current-used-up", habit: "everyday", name: "Current is used up on the way",
    thinking: "A lamp needs current, the battery runs down, and the bill has to be paid. So it seems that something is used up in the lamp, and that less current comes out than went in, or that a current can end somewhere.",
    why: [
      "Put two equal lamps one behind the other in the same loop. Both are equally bright, whichever comes first. If the first one used up current, the second would be darker.",
      "And if a wire just ended, one coulomb after another would pile up there. Two heaps of one coulomb a meter apart push each other with 9 billion newtons. Long before that, the heap stops every electron that still wants to come.",
    ],
    fix: "What is used up in the lamp is energy. The charge that goes in comes out again. Count charge like water in a pipe: what flows in must flow out, or the amount inside changes.",
    always: "In equals out. If not, charge is piling up.",
  },
  {
    id: "like-repels-like", habit: "names", name: "Took currents for charges",
    thinking: "Like charges push each other apart, and everybody learns that early. Two equal currents look like two equal things, so it seems that they must push each other apart as well.",
    why: [
      "A wire with a current is not charged. For every electron that drifts along there is an atom that has lost one. So the rule for charges has nothing to work on.",
      "Hold two loose wires side by side and send a strong current through both, the same way. They snap together. The windings of a coil do the same: a loose coil gets shorter when the current is switched on.",
    ],
    fix: "Go in two steps: the field of the one wire at the place of the other, and then the push on that current. It comes out the other way around than for charges.",
    always: "Same way: together. Opposite ways: apart.",
  },
  {
    id: "direction-lost", habit: "direction", name: "Lost which way it points",
    thinking: "Many things here have a direction or a sign: a motion, a field, a current, a negative charge. Each of them can turn the result around, and the hand has to be used in the right order as well. One of them was missed or counted twice, and the answer points exactly backward.",
    why: [
      "Test it on a case that you know. Two currents the same way must pull together, and what flows away must make the sum smaller. If your way says the opposite, one sign was wrong.",
      "The order counts because v × B and B × v are opposite arrows. Turn a screw one way and it goes in, turn it the other way and it comes out.",
    ],
    fix: "Give everything an arrow or a sign before you begin. For a push: fingers from v to B by the short way, thumb up, and for a minus charge turn it around at the very end.",
    always: "Signs and arrows first. Then v, then B, then the thumb. Minus charge: turn it around.",
  },
  {
    id: "sum-for-field", habit: "names", name: "Took the field for the sum around the loop",
    thinking: "A wire close by makes a field at every point of the loop, so it seems that the loop must count it. Or the other way around: the count comes out as zero, so it seems that there is no field. Both times the field and the sum around the loop were taken for one thing.",
    why: [
      "Walk around a block of houses on a windy day. On one street the wind blows at your back, and on the next one into your face. At the end the sum may be zero, and yet you felt wind all the way.",
      "A loop beside a wire is like that. The field helps you on one side and is against you on the other, and it cancels exactly. Only a wire that goes through the loop helps you all the way around.",
    ],
    fix: "Stretch a film across the loop in thought. Count the currents that pierce it, with their signs. That gives the sum, and it says nothing about the field at one point.",
    always: "The sum counts what goes through. The field counts what is near.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Took the wrong power",
    thinking: "Twice as far, half as strong. Twice as far, a quarter. Twice as thick, four times the area. All these rules are true for something, and in a hurry the wrong one comes to hand.",
    why: [
      "The field of a long wire goes around it in circles. At twice the distance the circle is twice as long, and the sum around it is the same. So the field is half as strong, and not a quarter. The quarter belongs to a small ball of charge.",
      "The push between two wires grows with both currents. Double each of them, and the push is four times as large. Double only one, and it is twice as large.",
    ],
    fix: "Write the rule down and put the factor into it, once for every letter that has changed. Then multiply.",
    always: "Ask which letter has changed, and with which power it stands there.",
  },
  {
    id: "outside-rule-inside", habit: "limits", name: "Used the outside rule inside",
    thinking: "Outside a wire the field is 0.2 × I / r, and the closer you come, the stronger it is. It seems natural that this goes on into the metal, right up to the middle.",
    why: [
      "Go to the very middle of the wire. The rule would give an endless field there. But the current lies evenly around you on all sides, and no side can win. So the field in the middle is zero.",
      "A small circle inside the wire catches only a part of the current. At half the radius it is a quarter of the area, so a quarter of the current. On a circle half as long that makes half the field at the skin.",
    ],
    fix: "Draw the circle through your place and count only the current that passes inside it.",
    always: "Inside a wire, count only the current closer to the middle.",
  },
  {
    id: "units-slip", habit: "units", name: "Lost a unit or a power of ten",
    thinking: "The numbers in this lesson are awkward: millionths of a tesla, square millimeters, centimeters between wires, billions of billions of electrons. Turning them all into one kind of unit takes care, and one step is quickly missed.",
    why: [
      "The rule B = 0.2 × I / r in millionths of a tesla wants the distance in meters. Two centimeters are 0.02 m. If you put in 2, you get the field two meters away, which is a hundred times weaker.",
      "Hold the result against something known. The Earth's field is about 50 millionths of a tesla, and a wire with 10 amperes beats it only within a few centimeters.",
    ],
    fix: "Write every length in meters before you use the rule, and write the unit beside the result.",
    always: "Centimeters into meters first. Then compare with the Earth's 50 millionths.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true and you need it. But it is a number from the middle of the way: the field and not the force, the push on one meter and not on five, or one of two parts.",
    why: [
      "Two things are always waiting in this lesson. One wire makes a field, and then another one feels it. If you stop after the first half, you have teslas and not newtons.",
      "It is the same with one meter of wire. In a coil there are many meters, and each of them is pushed.",
    ],
    fix: "Before you answer, say what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the rule over",
    thinking: "You had the right numbers and put one of them on the wrong side of the line, or multiplied where you should divide. With letters like N, q, v, I and B all in one lesson that happens quickly.",
    why: [
      "Ask what must happen in a simple case. A thicker wire has more electrons on each meter, so for the same current they may go slower. The area has to stand below the line.",
      "The unit tells it as well. Amperes are coulombs a second. Divide them by coulombs for each millimeter, and millimeters a second are left. That is a speed.",
    ],
    fix: "Before you calculate, say of each number: if this one grows, does the answer grow or shrink?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only a part",
    thinking: "One thing in the question stands out, and you worked with that. The other one is easy to miss because it is quiet: the second wire, the electric push beside the magnetic one, the other kind of charge, or the row that seems to stand still.",
    why: [
      "The full rule has two pieces, q E and q v × B, and the wire has two rows, atoms and electrons. Nature always counts both.",
      "Two pushes of 3 and 1 make 4 or 2, depending on their direction. Whoever sees only the larger one is off in both cases.",
    ],
    fix: "Make a list first: which fields, which wires, which kinds of charge? Then give each of them its number and its sign.",
    always: "Write the whole list first, and point at each item once more at the end.",
  },
  {
    id: "views-mixed", habit: "viewpoint", name: "Mixed what two people see",
    thinking: "There is one wire and one charge, so it seems that everybody must find the same things: a neutral wire, a magnetic push, the same spacing of the atoms. What the person beside the wire measures is then carried over to the rider.",
    why: [
      "A tree rushes past the train and stands still for the farmer. Nobody is surprised by that. A speed belongs to the one who measures it, and with it goes everything that has a speed in it: v × B, the squeezing of a row, and so the charge on each meter.",
      "What everybody agrees on is what happens: whether the charge hits the wire, and how much charge there is in all.",
    ],
    fix: "Choose one person and stay with that person. Take the speeds, the fields and the spacings as this person finds them. Then compare only what happens in the end.",
    always: "One person at a time: whose speed, whose fields?",
  },
  {
    id: "speed-changes-charge", habit: "change", name: "Speed changes the charge",
    thinking: "A moving row is squeezed, and there is more charge on each meter. A moving thing also gets harder to push. So it seems that the charge itself grows with the speed.",
    why: [
      "Ten people in a line move closer together. Now there are more of them on each meter, and there are still ten.",
      "Heat a spoon. Its light electrons and its heavy atoms change their speeds by quite different amounts. If speed changed charge, every hot spoon would become charged and crackle. It does not, and tests are good to one part in a billion billion.",
    ],
    fix: "Keep two things apart: how much charge there is, which is the same for everyone, and how much there is in each meter or cubic meter, which depends on who looks.",
    always: "The charge stays. Only the room it takes up changes.",
  },
  {
    id: "drawing-is-real", habit: "picture", name: "Took the drawing for the thing",
    thinking: "Field lines and the right-hand rule are in every book, as if they were a part of nature. A thread that is tied to a magnet moves along with it, and a left hand is not a right hand. So both seem to make a difference in the world.",
    why: [
      "Nobody has ever measured the speed of a field line. What can be measured is the push on a charge, here and now. That needs E, B and the speed of the charge, and no lines at all.",
      "And the hand is used twice, once to draw B and once to get the push from it. With the left hand both turn around, and two turns are none. The wires still pull together.",
    ],
    fix: "Ask what an instrument could show: a push, a path, a pointer that moves. Arrows, lines and hands are our notes about it.",
    always: "Ask for the push on a charge. The lines are only notes.",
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
  ["a bath for plating spoons with copper", "copper", "sulfate", [[0.2, 0.3], [0.4, 0.7], [0.3, 0.5], [0.6, 1.1], [0.8, 1.3]]],
];
/** Speeds whose shrinking factor is a round number. */
const SPEEDS = [[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]] as const;
/** How many things a rider finds on each meter: the row has `n` on a meter and runs at `v`, the rider at `u`. Found from where they all are at one moment of the rider. */
const onAMeter = (n: number, v: number, u: number) => { const s = Math.sqrt(1 - u * u), place = (i: number) => { const x0 = i / n, t = (u * x0) / (1 - u * v); return (x0 + v * t - u * t) / s; }; return 1000 / Math.abs(place(1000) - place(0)); };
const densityCases = fromCases({
  1: [
    (r) => {
      const [thing, story] = r.pick([["A piece of iron", "is heated from 20 to 300 °C, and its electrons and atoms change their speeds by quite different amounts"], ["A uranium atom", "has 92 electrons, and the inner ones move at more than half the speed of light"], ["A silver spoon", "is cooled down with liquid air, and all motion in it gets slower"], ["A mercury atom", "has 80 electrons, and the innermost ones move at more than half the speed of light"], ["A steel ball", "is flown around in a jet at 900 km/h"]] as const);
      return {
        question: `${thing} ${story}. Does it become charged by that?`,
        right: ["No, electrons and protons keep their charge at any speed", "Plus and minus were balanced before, and nothing has been added or taken away."],
        wrong: [["Yes, for fast electrons carry more charge than slow ones", "The charge of an electron does not depend on its speed at all. That is one of the best tested facts we have.", "speed-changes-charge"], ["Yes, for a moving row of electrons is squeezed and gets denser", "Denser means more in each meter, and not more in all. The number of electrons in it has not changed.", "speed-changes-charge"]],
        solution: ["Count the plus charges and the minus charges in it. There were equally many before.", "Neither the number of particles nor the charge of each one depends on the motion. So the total is still zero."],
        sense: "If speed changed charge, every candle and every hot stove would crackle with sparks.",
        because: "Put it into a metal bowl on an electrometer. The pointer shows the total charge inside, and it does not move, whatever goes on in there.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["a hydrogen molecule", "a helium atom"], ["a deuterium molecule", "a helium atom"]] as const);
      return {
        question: `Both ${a} and ${b} have two protons and two electrons, but their electrons move in very different ways. Tests find both neutral to better than one part in a billion billion. What does that show?`,
        right: ["The charge of an electron does not depend on how it moves", "If it did, the balance could not come out as exactly zero in both of them."],
        wrong: [["The electrons in both of them are equally fast", "They are not. That is why this is such a good test.", "one-part-only"], ["The charge does change, but the protons make up for it", "The protons would have to know how fast the electrons are, and make up for it exactly, in each kind of atom anew.", "speed-changes-charge"]],
        solution: ["In both there are two plus and two minus charges, and in one of them the electrons move differently.", "If speed changed the charge even a little, at least one of the two would not be neutral. Both are."],
        sense: "One part in a billion billion is a 1 with 18 zeros. Few things in physics are known so well.",
        because: "Take a balloon full of such gas. It holds more than 10²³ electrons, and even a tiny leftover charge on each molecule would drive the gas apart with a visible force.",
      };
    },
  ],
  2: [
    (r) => {
      const who = r.pick(PEOPLE), thing = r.pick(["A charged rod", "A long charged tube", "A row of charged beads on a stick", "A charged ruler"]);
      return {
        question: `${thing} flies lengthwise past ${who} at a large part of the speed of light. Compared with someone who flies along with it, what does ${who} find?`,
        right: ["The same total charge, on a shorter length", "The charge is the same for everybody. The length is shortened, so more charge sits on each meter."],
        wrong: [["More charge in all, because there is more on each meter", "There is more on each meter, that is true. But there are fewer meters, and the product stays the same.", "speed-changes-charge"], ["The same charge on each meter, and less in all", "The rod gets shorter, but no charge falls off. It moves closer together.", "speed-changes-charge"]],
        solution: ["Ask for the total first. Everybody counts the same number of charges, so it is the same.", "Then ask for the length. It is shortened along the motion.", "The same charge on a shorter length means more on each meter."],
        sense: "Ten people on a bench are ten people, also when the bench is pushed together.",
        because: "Let the charges pass a mark one by one and count them. The count is the same, wherever the counter stands and however fast it all goes by.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), side = r.chance(0.5);
      return {
        question: `A flat charged plate flies past ${who} at a high speed, ${side ? "edge first, so that it moves along its own surface" : "broadside, so that it moves at a right angle to its surface"}. How does the charge on each square meter compare with that at rest?`,
        right: side ? ["It is larger, for the area gets smaller", "One side of every square lies along the motion and is shortened. The charge in the square is the same."] : ["It is the same, for only the thickness shrinks", "Both sides of every square lie across the motion, and they are not shortened."],
        wrong: side ? [["It is the same, for charge does not change", "The charge does not. But the area it sits on does.", "views-mixed"], ["It is smaller, for the plate gets smaller", "A smaller area with the same charge has more of it on each square meter.", "upside-down"]] : [["It is larger, for everything that moves is squeezed", "Only lengths along the motion are shortened. Here that is the thickness of the plate.", "one-part-only"], ["It is larger, for a moving charge grows", "The charge is the same at any speed.", "speed-changes-charge"]],
        solution: ["The charge is the same for everybody. So look at the area.", side ? "One side of each square runs along the motion. That one is shortened, and the other is not." : "Only what lies along the motion is shortened. Both sides of each square lie across it.", side ? "The same charge sits on a smaller area, so there is more on each square meter." : "So the area stays as it is, and with it the charge on each square meter."],
        sense: side ? "This is the row of electrons in the wire, only wider." : "So the field in front of such a plate is not changed by the motion either.",
        because: side ? "Draw a square with ten charges in it, and then the same ten in a narrower rectangle. The second drawing is the more crowded one." : "Two people who fly toward each other with such plates must agree on whether the plates fit on top of each other. So neither can find the other's plate smaller across.",
      };
    },
  ],
  3: [
    (r) => {
      const with_ = r.chance(0.5), who = r.pick(PEOPLE), [thing, plain] = r.pick([["a neutral wire", "wire"], ["a neutral bar of copper", "bar"], ["a neutral stream of glowing gas", "stream"]] as const);
      return {
        question: `A current runs to the right through ${thing}. ${who} flies along it to the ${with_ ? "right, with the current" : "left, against the current"}. What charge does ${who} find on it? Use new ρ = (ρ − v j/c²) / s.`,
        right: with_ ? ["Negative", "ρ is zero, j is plus and v is plus, so −v j/c² is negative."] : ["Positive", "ρ is zero, j is plus and v is minus, so −v j/c² is positive."],
        wrong: [with_ ? ["Positive", "That is for somebody who goes against the current, as the electrons do.", "direction-lost"] : ["Negative", "That is for somebody who goes with the current. The electrons run against it, and going with them the wire is positive.", "direction-lost"], ["None, neutral is neutral for everybody", `Only the total of a whole closed loop is the same for everybody. In one piece of the ${plain} the rows are squeezed differently.`, "views-mixed"]],
        solution: [`For a person at rest it is neutral, so ρ = 0, and only the piece −v j/c² is left.`, `j points to the right, plus. ${who} flies to the ${with_ ? "right, so v is plus and the piece is negative" : "left, so v is minus and the piece is positive"}.`, `Check with the electrons: they run against the current, to the left. ${with_ ? `${who} flies toward them, so they pass faster than the atoms and are squeezed more. Minus wins.` : `${who} flies along with them, so the atoms pass faster and are squeezed more. Plus wins.`}`],
        sense: "At the speed of a car the charge is far too small for any instrument. At the speed of an electron beam it is not.",
        because: `A plus charge that flies along with ${who} is itself a small current ${with_ ? "the same way as that in the wire, so it is pulled in. Only a negative" : "against that in the wire, so it is pushed away. Only a positive"} ${plain} does that to a plus charge at rest.`,
      };
    },
    (r) => {
      const [rho, j] = r.pick([[5, 3], [10, 6], [5, 4], [13, 5], [13, 12], [17, 8], [25, 7]] as const), rest = Math.sqrt(rho * rho - j * j), mine = `${num(rho)} and ${num(j)}`, plain = `${num(rho + 1)} and ${num(j + 1)}`;
      const [a, b] = r.pick([[rest * 1.25, rest * 0.75], [rest / 0.6, (rest * 4) / 3]].filter(([p, q]) => `${num(p, 4)} and ${num(q, 4)}` !== mine)), fit = `${num(a, 4)} and ${num(b, 4)}`;
      return {
        question: `One person finds the density ${rho} and the current density ${j} in a cloud of charge, with c = 1. Another person moves along the same line at another speed. Which pair may this person find?`,
        right: [fit, `ρ² − j² is the same for everybody: ${rho * rho} − ${j * j} = ${num(rest * rest)}, and for this pair it is ${num(a * a, 4)} − ${num(b * b, 4)} = ${num(rest * rest)} as well.`],
        wrong: [[plain, `The plain difference is the same, but the squares are what counts: ${(rho + 1) ** 2} − ${(j + 1) ** 2} = ${(rho + 1) ** 2 - (j + 1) ** 2}.`, "wrong-power"], [`${rho} and 0`, "Somebody who flies along with the cloud finds no current, but also a smaller density. For that person nothing is squeezed.", "views-mixed"]],
        solution: ["ρ and j mix like energy and momentum. There the square of the mass, E² − p², is the same for everybody.", `So ρ² − j² is the same for everybody, too. Here it is ${rho * rho} − ${j * j} = ${num(rest * rest)}.`, `Try the pairs. Only ${fit} gives ${num(rest * rest)} again.`],
        sense: `Somebody who flies along with the cloud finds the density ${num(rest)} and no current. That is the smallest density anybody can find.`,
        because: `The speed of the cloud for this person would be ${num(b / a)} of the speed of light, with the shrinking factor ${num(Math.sqrt(1 - (b / a) ** 2))}. Undo the squeezing, and the density at rest is ${num(rest)}, as it was before.`,
      };
    },
  ],
});

const pushCases = fromCases({
  1: [
    (r) => {
      const [what, story, v] = r.pick([["A proton", "flies due north, exactly along the magnetic field at that place", "0°"], ["An electron", "comes from the Sun and flies exactly along a line of the Earth's field", "0°"], ["A charged drop", "is shot along the axis of a long coil, where B points along the axis too", "0°"], ["An electron", "flies exactly against the direction of B, straight into the field", "180°"]] as const);
      return {
        question: `${what} ${story}. What does the magnetic field do to it?`,
        right: ["Nothing", `The angle between its motion and B is ${v}, and the sine of that is zero. No part of the motion goes across B.`],
        wrong: [["It speeds it up", "An electric field would do that. A magnetic push is always at a right angle to the motion, so it cannot change the speed.", "like-electric"], ["It bends its path into a circle", "That happens to a charge that moves across B. Here nothing of the motion goes across.", "angle-forgotten"]],
        solution: ["The magnetic push is q v B sin θ, where θ is the angle between the motion and B.", `Here θ is ${v} and sin θ is 0. So there is no push, however fast it is and however strong B is.`],
        sense: "That is why charged particles from space slide in along the field lines near the poles, where they make the northern lights.",
        because: "Turn the whole picture around the line of flight. Nothing changes, so no sideways direction is better than another, and a push would have to choose one.",
      };
    },
    (r) => {
      const [thing, place] = r.pick([["A charged ball", "lies at rest between the poles of a strong magnet"], ["A charged grain of dust", "sits on a table beside a strong magnet"], ["A single electron", "is held still in the middle of a long coil with a current"], ["A charged bead", "is glued to the end of a bar magnet"]] as const);
      return {
        question: `${thing} ${place}. There is no electric field. How does B push it?`,
        right: ["Not at all, because it is at rest", "The push is q v B sin θ, and v is zero."],
        wrong: [["Along B, away from the north pole", "That is the way of an electric field with its charges. B pushes no charge along itself, and none that is at rest.", "like-electric"], ["Sideways, at a right angle to B", "The push would be sideways if the charge moved. But it does not move, and v stands in the rule.", "like-electric"]],
        solution: ["The whole push is q (E + v × B). There is no E here.", "The charge is at rest, so v is zero, and v × B is zero too. Nothing is left."],
        sense: "Magnets pull on iron because of the tiny currents in its atoms, and not because of charge that lies about.",
        because: "The test for a magnetic field is made with the same charge twice, at rest and in motion. What it feels at rest is called electric by definition.",
      };
    },
    (r) => {
      const [what, where] = r.pick([["An electron", "between the plates of an old television tube"], ["A proton", "in the ring of a particle accelerator"], ["A charged particle from the Sun", "high above the equator"], ["An electron beam", "between two coils"]] as const);
      return {
        question: `${what} flies straight across a magnetic field ${where}. There is no electric field. What happens to its speed?`,
        right: ["The speed stays the same, and only the direction changes", "The push is at a right angle to the motion at every moment. Such a push turns, and does no work."],
        wrong: [["It gets faster and faster, because it is pushed all the time", "A push from the side does not make anything faster. The Moon is pulled by the Earth all the time, and it does not get faster and faster either.", "like-electric"], ["It gets slower, because the field holds it back", "For that a part of the push would have to point backward. It has no such part.", "like-electric"]],
        solution: ["The magnetic push is q v × B, and that is always at a right angle to v.", "Work is force along the way. Here no part of the force points along the way, so the energy does not change. The path bends into a circle, at the same speed."],
        sense: "In an accelerator the magnets only steer. The speed comes from electric fields.",
        because: "Take a tiny step. The push adds a little arrow across the velocity. By Pythagoras the long side of so flat a triangle is as long as before.",
      };
    },
  ],
  2: [
    (r) => {
      const [vn, v] = r.pick(WAYS), [bn, b] = r.pick(WAYS.filter(([, w]) => w.every((x, i) => Math.abs(x) !== 1 || Math.abs(v[i]) !== 1))), minus = r.chance(0.4), up = nameOf(cross(v, b)), back = nameOf(cross(b, v)), [right, other] = minus ? [back, up] : [up, back];
      const what = minus ? r.pick(["An electron", "A negative ion", "A drop with a negative charge"]) : r.pick(["A proton", "A positive ion", "A drop with a positive charge"]), say = (w: string) => (w === "up" || w === "down" ? capital(w) : `To the ${w}`);
      return {
        question: `${what} flies ${vn === "up" || vn === "down" ? `straight ${vn}` : `to the ${vn}`}. The magnetic field there points ${bn === "up" || bn === "down" ? `straight ${bn}` : `to the ${bn}`}. Which way is it pushed?`,
        right: [say(right), minus ? `For a plus charge the thumb points ${up}. A minus charge is pushed the opposite way.` : `Turn the fingers of your right hand from ${vn} to ${bn}, and the thumb points ${up}.`],
        wrong: [[say(other), minus ? "That is right for a plus charge. This one is negative, so turn it around at the end." : `The order got turned around. Go from the motion to B, from ${vn} to ${bn}, and not back.`, "direction-lost"], [say(bn), "That is the way B itself points. An electric field would push a plus charge along itself. A magnetic one never does.", "like-electric"], [say(vn), "That is the way it is flying already. The push stands at a right angle to the motion.", "like-electric"]],
        solution: ["The push stands at a right angle to the motion and to B. That leaves only two ways, and the hand picks one.", `Point the fingers of your right hand ${vn}, and turn them by the short way to ${bn}. The thumb points ${up}. That is v × B.`, minus ? `The charge is negative, so the push is the opposite: ${right}.` : `The charge is positive, so it is pushed that way: ${right}.`],
        sense: "Check it once more with a sketch. The push must be neither along the motion nor along B.",
        because: `Turn the whole picture around the line of B until the motion has taken the place of the push. It takes one quarter turn, and always the same way around B for a ${minus ? "minus" : "plus"} charge.`,
      };
    },
  ],
  3: [
    (r) => {
      const [what, deg] = r.pick([["A proton", 60], ["An electron", 45], ["A particle from the Sun", 30], ["An ion", 50]] as const);
      return {
        question: `${what} flies into an even magnetic field, at an angle of ${deg}° to its direction. There is no electric field. What path does it take?`,
        right: ["A screw line around B, with a steady speed along B", "The part of its motion across B is bent into a circle. The part along B is not pushed at all, so it goes on evenly."],
        wrong: [["A flat circle, as for every charge in a magnetic field", "That is right when all of the motion goes across B. Here a part of it goes along B, and nothing stops that part.", "angle-forgotten"], ["It is turned until it flies exactly along B", "For that the part across B would have to die away. The push only turns that part around, and its size stays the same.", "like-electric"]],
        solution: [`Split the motion: a part along B, with the cosine of ${deg}°, and a part across B, with the sine.`, "Along B there is no push, so this part never changes.", "Across B the push is at a right angle to the motion and equally strong all the time. That bends this part into a circle.", "Both together make a screw line around the direction of B."],
        sense: "Particles that the Earth has caught run along its field lines in this way, from one pole to the other.",
        because: "Ride along with the part that goes along B. From there the particle only runs around in a circle, and nothing pushes you forward or back.",
      };
    },
    (r) => {
      const [device, job] = r.pick([["a particle accelerator", "protons"], ["an old television tube", "electrons"], ["a hospital's radiation machine", "electrons"]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who} has built only magnets into ${device} and wonders why the ${job} do not get any faster, however strong the magnets are. What is missing?`,
        right: ["An electric field, for steady magnets only turn them", "The magnetic push stands at a right angle to the motion, so it does no work."],
        wrong: [["Stronger magnets, since the push grows with B", "It does grow with B. But it stays at a right angle to the motion, and so the circles only get tighter.", "like-electric"], [`A field that points along the way of the ${job}`, "Along B there is no magnetic push at all. That would do even less.", "angle-forgotten"]],
        solution: ["To get faster, a thing needs a push along its motion. Only that does work.", "The magnetic push is q v × B, and it has no part along v, whatever B is.", "So the energy has to come from q E. The magnets are there to steer."],
        sense: "Every accelerator has both: electric fields that push, and magnets that lead the beam around to be pushed again.",
        because: "If a steady magnet could make charges faster, it would hand out energy for ever and never get weaker. That cannot be.",
      };
    },
  ],
});

const ideas: Idea[] = [
  {
    id: "sideways-push", name: "The sideways push of B", concept: true,
    spot: "A single charge moves, or rests, in a magnetic field, and its push, its path or its speed is asked for.",
    teach: [
      "Imagine a wide field of tall grass, all combed in one direction. Walk along the blades, and they let you pass. Walk across them, and they brush against you. B is like the direction of the combing: it takes notice only of motion that goes across it.",
      "But the push itself is stranger than grass. It does not hold you back. It pushes to the side, at a right angle to your way and to B as well. With three such directions, picture the corner of a room: you walk along one edge of the floor, B runs along the other, and the push goes along the edge that rises to the ceiling.",
      "A push from the side turns you, and at the next moment it is again from the side. So the path becomes a circle and the speed stays as it was. No steady magnet has ever made a charge faster.",
      "The size is q v B sin θ. The sine is 1 straight across B, and 0 along it. Which of the two sideways directions it is, your right hand tells: fingers from v to B, and the thumb shows it for a plus charge.",
    ],
    see: {
      demo: { plot: "cyclotron" },
      guess: "Protons at 5 million meters a second fly across a field and are bent into circles. In a field of 1 tesla the radius is 5.2 cm. What is it in half the field? And with twice the speed? Guess, then move along the curve and change the speed.",
      saw: "In 0.5 tesla the circle has 10.4 cm, twice as much, because the weaker push bends less. With 10 million meters a second in 1 tesla it is 10.4 cm as well. And the time around stays 65.6 billionths of a second, for the faster proton has just as much more way to go.",
    },
    plan: [
      "Is the charge moving? If not, B does nothing.",
      "Find the angle between the motion and B. Only the part across B counts: v sin θ.",
      "The size of the push is q × v sin θ × B.",
      "For the direction: right hand, fingers from v to B, thumb up. Minus charge: turn it around.",
      "Remember that this push never changes the speed.",
    ],
    say: {
      ask: "A magnet pushes a flying electron all the time. Why does the electron not get faster and faster?",
      points: ["The push stands at a right angle to the motion", "Only a push along the way does work", "So the energy and the speed stay the same", "The direction changes, and the path becomes a circle"],
      model: "Because the push always comes from the side. To make a thing faster you have to push it along its way. A push from the side only turns it, like the leash of a dog that runs around you. A moment later the electron flies in a new direction, and the push is again exactly from the side. So it goes around in a circle, always at the same speed.",
    },
    step: "What v × B means",
    before: { lesson: "electromagnetism", what: "the law F = q (E + v × B), the push of both fields on one charge" },
    make: (r, level): Made | null => {
      if (r.chance(level === 2 ? 0.35 : 0.45)) return pushCases(r, level);
      const [what, unit] = r.pick([["A charged marble", "nC"], ["A charged ping-pong ball", "nC"], ["A charged plastic bead", "nC"], ["A charged hailstone", "nC"]] as const), q = r.pick([0.2, 0.5, 1, 2, 3, 4, 5]), v = r.pick([10, 15, 20, 25, 30, 40, 50]), B = r.pick([0.2, 0.3, 0.4, 0.5, 0.8, 1, 1.5, 2]);
      if (level === 1) {
        const deg = r.pick([90, 90, 30, 150]), s = deg === 90 ? 1 : 0.5, F = q * v * B * s;
        return orChoose(r, {
          question: `${what} carries ${num(q)} ${unit}, billionths of a coulomb. It flies at ${v} m/s through a field of ${num(B)} T, ${deg === 90 ? "straight across the direction of the field" : `at an angle of ${deg}° to the direction of the field`}. How strong is the magnetic push, in billionths of a newton?`,
          right: { value: F, why: deg === 90 ? `Straight across, the sine is 1: ${num(q)} × ${v} × ${num(B)} = ${num(F)} billionths of a newton.` : `sin ${deg}° = 0.5, so ${num(q)} × ${v} × ${num(B)} × 0.5 = ${num(F)} billionths of a newton.` },
          wrong: [
            ...(deg === 90 ? [slip(q * B, "The speed is missing. A charge at rest would feel nothing, so v has to be in the rule.", "one-part-only", `${num(q)} × ${num(B)} = ${num(q * B)}`)] : [slip(q * v * B, `You took the whole speed. At ${deg}° only half of it goes across the field.`, "angle-forgotten", `${num(q)} × ${v} × ${num(B)} = ${num(q * v * B)}`), slip(q * v * B * 0.866, "You took the cosine. That is the part along the field, and it feels nothing.", "angle-forgotten", `${num(q)} × ${v} × ${num(B)} × 0.866 = ${num(q * v * B * 0.866)}`)]),
            slip((q * v * s) / B, "You divided by B. A stronger field must push harder.", "upside-down", `${num(q)} × ${v}${s === 1 ? "" : " × 0.5"} / ${num(B)} = ${num((q * v * s) / B)}`),
            slip(v * B * s, "That is the push for one billionth of a coulomb. The charge has to be counted too.", "stopped-early", `${v} × ${num(B)}${s === 1 ? "" : " × 0.5"} = ${num(v * B * s)}`),
          ],
          typed: { unit: "nN", hint: "The push is q v B sin θ. How much of the motion goes across the field?" },
          solution: [deg === 90 ? "The motion goes straight across the field, so all of it counts: sin 90° = 1." : `Only the part of the motion across the field counts: ${v} × sin ${deg}° = ${num(v * s)} m/s.`, `The push is ${num(q)} × ${num(v * s)} × ${num(B)} = ${num(F)}. Billionths of a coulomb give billionths of a newton.`],
          sense: "That is very little. It is easily noticed only on tiny things, such as electrons.",
          proof: () => { const a = (deg * Math.PI) / 180, f = cross([q * v * Math.cos(a), q * v * Math.sin(a), 0], [B, 0, 0]); return Math.hypot(...f); },
        });
      }
      if (level === 2) {
        const E = r.int(2, 9) * 10 * q, extra = q * v * B, against = r.chance(0.4), total = against ? E - extra : E + extra;
        if (total <= 0) return null;
        return orChoose(r, {
          question: `${what} carries ${num(q)} nC. Held still at a certain spot, it is pushed upward with ${num(E)} nN. When it flies through the same spot at ${v} m/s, straight across the magnetic field there, it is pushed upward with ${num(total)} nN. How strong is the magnetic field, in tesla?`,
          right: { value: B, why: `Only the change of the push belongs to B: ${num(Math.max(E, total))} − ${num(Math.min(E, total))} = ${num(extra)} nN. And ${num(extra)} / (${num(q)} × ${v}) = ${num(B)} T.` },
          wrong: [
            slip(total / (q * v), "You gave the whole push to B. A part of it was there before the charge moved, and that part is electric.", "one-part-only", `${num(total)} / (${num(q)} × ${v}) = ${num(total / (q * v))}`),
            slip((total + E) / (q * v), "You added the two pushes. What the motion brings is the difference between them.", "direction-lost", `(${num(total)} + ${num(E)}) / (${num(q)} × ${v}) = ${num((total + E) / (q * v))}`),
            slip(extra / q, "That is v B, the magnetic push for each unit of charge. One division is left.", "stopped-early", `${num(extra)} / ${num(q)} = ${num(extra / q)}`),
            slip(E / q, "That is the electric field, in newtons for each coulomb.", "one-part-only", `${num(E)} / ${num(q)} = ${num(E / q)}`),
          ],
          typed: { unit: "T", hint: "At rest it feels only q E. What has the motion added or taken away?" },
          solution: [`At rest there is only the electric push, q E = ${num(E)} nN.`, `In motion the electric push is still there. The magnetic one makes the difference: ${num(extra)} nN ${against ? "less" : "more"}.`, `Straight across, that is q v B. So B = ${num(extra)} / (${num(q)} × ${v}) = ${num(B)} T.`],
          sense: against ? "The magnetic push pointed down here, against the electric one. Send the charge back the other way, and it would point up." : "Send the charge back the other way, and the magnetic part would point down.",
          proof: () => solve((b) => { const f = (E + q * cross([v, 0, 0], [0, against ? -b : b, 0])[2]); return f - total; }, against ? 5 : 0, against ? 0 : 5),
        });
      }
      const [part, m, e, name] = r.pick([["A proton", 1.673e-27, 1.602e-19, "proton"], ["An electron", 9.109e-31, 1.602e-19, "electron"], ["An alpha particle", 6.645e-27, 3.204e-19, "alpha particle"]] as const), light = name === "electron", field = light ? r.pick([0.001, 0.002, 0.003, 0.005]) : r.pick([0.2, 0.4, 0.5, 0.8, 1, 1.2, 1.5]), speed = r.pick([1, 2, 3, 4, 5, 6, 8]) * 1e6, R = (m * speed) / (e * field), cm = 100 * R;
      if (cm > 200) return null;
      return orChoose(r, {
        question: `${part} has a mass of ${num(m, 4)} kg and a charge of ${num(e, 4)} C. It flies at ${num(speed)} m/s straight across a field of ${num(field)} T and is bent into a circle. What is the radius of the circle, in centimeters?`,
        right: { value: cm, why: `The magnetic push must supply m v²/r, so q v B = m v²/r and r = m v / (q B) = ${num(R)} m.` },
        wrong: [
          slip(R, "That is right in meters. The question asks for centimeters.", "units-slip", `m v / (q B) = ${num(R)} m`),
          slip((100 * m * speed * speed) / (e * field), "One v too many. The push has a v in it as well, so one of the two cancels.", "wrong-power", `m v² / (q B) = ${num((m * speed * speed) / (e * field))} m, or ${num((100 * m * speed * speed) / (e * field))} cm`),
          slip(1 / R, "The fraction is upside down. A faster particle must make a larger circle.", "upside-down", `q B / (m v) = ${num(1 / R)}`),
          slip(2 * cm, "That is the width of the circle, from side to side.", "stopped-early", `2 × ${num(cm)} = ${num(2 * cm)}`),
        ],
        typed: { unit: "cm", hint: "To go around in a circle takes a force m v²/r toward the middle. Here the magnetic push supplies it." },
        solution: ["The push q v B is always at a right angle to the motion. So it does what a string does: it keeps the particle on a circle.", "A circle needs the force m v²/r. So q v B = m v²/r.", "One v cancels, and r = m v / (q B).", `${num(m, 4)} × ${num(speed)} / (${num(e, 4)} × ${num(field)}) = ${num(R)} m, or ${num(cm)} cm.`],
        sense: "Twice the field gives half the radius. Twice the speed gives twice the radius, and the same time for each turn.",
        // Move it in small steps, always pushed from the side, until it flies backward. Then it is one width away.
        proof: () => { const w = (e * field) / m, T = Math.PI / w, end = moving({ vx: speed }, (b) => [-w * b.vy, w * b.vx], (b) => b.vx <= -speed * 0.9999999 || b.t >= T, T / 4000); return (100 * end.y) / 2; },
      });
    },
  },
  {
    id: "drift", name: "A current is charge on the move",
    spot: "Amperes, coulombs, a cross-section, a drift speed. Or charge that flows into something and out of it, and the question what becomes of it.",
    teach: [
      "Stand on a bridge over a road and count cars. If the cars are packed closely, many pass each minute even when they crawl. If they are far apart, they must be fast for the same number. A current is such a count: the charge that passes one spot in a second. Ampere is only the name for coulombs per second.",
      "Copper is packed beyond belief. Each cubic millimeter holds 13.6 coulombs of electrons that are free to move. For 1 ampere through a wire of one square millimeter it is enough if they all creep on by 1/13.6 of a millimeter in a second. A snail is more than ten times as fast.",
      "Make the wire thinner somewhere, and the electrons must go faster there, for just as many have to get through. Nothing is lost at a lamp or at a bend. What goes in comes out.",
      "That is a law of its own. If more charge flows out of a box than into it, the charge in the box goes down by just the difference. In a steady current nothing piles up anywhere, so it has to run in a closed loop.",
    ],
    plan: [
      "Say what passes one spot in one second. That is the current, in coulombs a second.",
      "For the drift, write current = (charge in each cubic millimeter) × area × speed.",
      "Solve for the letter you want, and see that the units come out.",
      "For a box or a knot of wires, keep books: in, minus out, is what the charge inside gains each second.",
    ],
    say: {
      ask: "If electrons are slower than a snail, why does the lamp light up at once?",
      points: ["The wire is full of electrons everywhere", "They all begin to drift at nearly the same moment", "The ones in the lamp were already there", "What travels fast is the start, and not the electrons"],
      model: "Because nobody has to wait for the electrons from the switch. The wire and the lamp are full of them already, like a garden hose that is full of water. When I press the switch, the start is passed along the wire at nearly the speed of light, and all the electrons begin to creep at almost the same moment. The ones that heat the lamp were in the lamp before.",
    },
    see: {
      demo: { module: "circuit", params: { voltage: 12, resistance1: 2, resistance2: 10, parallel: 0 }, sliders: ["parallel", "resistance1", "resistance2"] },
      guess: "Two bulbs sit in a row in one loop, and the second one takes five times as much energy as the first. How many amperes flow before the first bulb, between the two, and behind the second? Then wire them side by side. How much must the battery send out now?",
      saw: "In a row there is only one number for the whole loop, 1 A. Bulb 2 takes 10 W and bulb 1 only 2 W, and still no ampere is missing behind either of them. Side by side the battery sends out 7.2 A. Of these 6 go through bulb 1 and 1.2 through bulb 2, and where the two ways meet, 7.2 go back.",
    },
    step: "An arrow, and a number for the whole wire",
    before: { lesson: "flux-and-circulation", what: "how to keep books for something that flows into a box and out of it" },
    make: (r, level): Made | null => {
      const [metal, dense] = r.pick([["copper", 13.6], ["copper", 13.6], ["silver", 9.4], ["aluminum", 29]] as const), who = r.pick(PEOPLE);
      if (level === 1) {
        const kind = r.int(0, 3);
        if (kind === 3) {
          const L = r.pick([3, 5, 8, 10, 20, 50, 100]), v = r.pick([0.05, 0.08, 0.1, 0.2]), hours = (L * 1000) / v / 3600, thing = r.pick(["lamp", "bell", "motor", "heater"]), right = `At once, because the electrons in the ${thing} begin to move too`;
          return {
            question: `A switch is ${L} m of wire away from ${an(thing)}. When the current flows, the electrons drift at ${v} mm/s. ${who} presses the switch. When does the ${thing} start to work?`,
            right: { text: right, value: "at once", why: "The wire is full of electrons everywhere, also at the far end. The start is passed along at nearly the speed of light." },
            wrong: [
              { text: "At once, because electrons run nearly as fast as light", value: "fast", why: `They drift at ${v} mm/s, and that is slower than a snail. What travels fast is only the start.`, mistake: "fast-electrons" },
              { text: `After ${num(hours)} hours, when the electrons from the switch have arrived`, value: "late", why: "So long do the electrons from the switch need. But nobody has to wait for them, for the wire is full already.", mistake: "one-part-only", work: [`${num(L * 1000)} / ${v} = ${num((L * 1000) / v)} s`, `${num((L * 1000) / v)} / 3,600 = ${num(hours)} hours`] },
            ],
            solution: [`The wire and the ${thing} are full of free electrons, like a hose that is full of water.`, `Press the switch, and they all begin to drift at nearly the same moment. The ones in the ${thing} do their work at once, and they were there all the time.`],
            sense: `An electron that is at the switch now gets to the ${thing} only after ${num(hours)} hours.`,
            // Two clocks: the start runs at about 200,000 km/s, the electrons at the drift speed.
            proof: () => { const signal = L / 2e8, creep = (L * 1000) / v; return signal < 0.001 && creep > 3600 ? "at once" : "late"; },
          };
        }
        if (kind === 0) {
          const A = r.pick([0.5, 0.75, 1, 1.5, 2, 2.5, 4, 6, 10, 16]), I = r.pick([0.5, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20]), v = I / (dense * A);
          if (I / A > 10 || v < 0.01) return null;
          return orChoose(r, {
            question: `${capital(an(metal))} wire has a cross-section of ${many(A, "square millimeter")} and carries ${many(I, "ampere")}. The free electrons in each cubic millimeter of ${metal} carry ${dense} coulombs. How fast do they drift, in millimeters per second?`,
            right: { value: v, why: `Each millimeter of the wire holds ${dense} × ${num(A)} = ${num(dense * A)} coulombs, and ${num(I)} of them must pass in a second: ${num(I)} / ${num(dense * A)} = ${num(v)} mm.` },
            wrong: [
              slip(I / dense, "The cross-section is missing. A thicker wire holds more electrons on each millimeter, so they may go slower.", "one-part-only", `${num(I)} / ${dense} = ${num(I / dense)}`),
              slip((dense * A) / I, "The fraction is upside down. More current must mean more speed.", "upside-down", `${num(dense * A)} / ${num(I)} = ${num((dense * A) / I)}`),
              slip((I * A) / dense, "The cross-section belongs below the line. In a thicker wire they go slower.", "upside-down", `${num(I)} × ${num(A)} / ${dense} = ${num((I * A) / dense)}`),
            ],
            typed: { unit: "mm/s", hint: "How many coulombs of electrons sit in one millimeter of this wire? How many have to pass in a second?" },
            solution: [`One millimeter of the wire is ${many(A, "cubic millimeter")}, and it holds ${dense} × ${num(A)} = ${num(dense * A)} coulombs of free electrons.`, `A current of ${many(I, "ampere")} brings ${many(I, "coulomb")} each second. So ${num(I)} / ${num(dense * A)} = ${num(v)} millimeters of electrons must pass by in a second.`],
            sense: `At this speed it takes ${many(round(1000 / v / 3600, 2), "hour")} for one meter. The lamp lights at once all the same, because the wire is full of electrons already.`,
            // Let a column of electrons walk past the window and count the coulombs of one second.
            proof: () => solve((u) => area(() => dense * A, 0, u, 50) - I, 0, 100),
          });
        }
        if (kind === 1) {
          const t = r.pick([2, 3, 5, 10, 15, 20, 30]), [thing, back, amps] = r.pick([["the wire to the headlight of a car", false, [2, 3, 4, 5]], ["the cable of a phone charger", false, [0.5, 1.5, 2, 2.5, 3]], ["the little bulb of a flashlight", false, [0.2, 0.3, 0.5]], ["a car battery that is being charged", true, [2, 3, 4, 5, 8]]] as const), I = r.pick(amps), Q = I * t * 60;
          return orChoose(r, {
            question: `Through ${thing} flows a steady current of ${num(I)} amperes. How many coulombs pass ${back ? "into it" : "one spot of it"} in ${t} minutes?`,
            right: { value: Q, why: `${num(I)} amperes are ${num(I)} coulombs in each second, and ${t} minutes have ${num(t * 60)} seconds: ${num(I)} × ${num(t * 60)} = ${num(Q)}.` },
            wrong: [
              slip(I * t, `An ampere is a coulomb in each second, and not in each minute.`, "units-slip", `${num(I)} × ${t} = ${num(I * t)}`),
              slip((t * 60) / I, "You divided. A stronger current must bring more charge.", "upside-down", `${num(t * 60)} / ${num(I)} = ${num((t * 60) / I)}`),
              slip(I * 60, `That is the charge of one minute. There are ${t} of them.`, "stopped-early", `${num(I)} × 60 = ${num(I * 60)}`),
            ],
            typed: { unit: "C", hint: "One ampere is one coulomb in each second. How many seconds are there?" },
            solution: [`One ampere is one coulomb in each second. So ${num(I)} coulombs pass in every second.`, `${t} minutes are ${t} × 60 = ${num(t * 60)} seconds, and ${num(I)} × ${num(t * 60)} = ${num(Q)} coulombs.`],
            sense: "All these coulombs go around the loop. None of them is used up, and none stays behind.",
            proof: () => { let sum = 0; for (let s = 0; s < t * 60; s++) sum += I; return sum; },
          });
        }
        const ins = r.some([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 2), b = r.int(1, ins[0] + ins[1] - 1), out = ins[0] + ins[1] - b, [spot, wire] = r.pick([["A knot in the wiring of a car", "wire"], ["A junction box in a house", "wire"], ["A copper plate on a circuit board", "track"]] as const);
        return orChoose(r, {
          question: `${spot} joins four ${wire}s. All currents are steady. ${num(ins[0])} A and ${num(ins[1])} A flow in through two of them, and ${num(b)} A ${b === 1 ? "flows" : "flow"} out through the third. What about the fourth, counted as plus when it flows out?`,
          right: { value: out, why: `In a steady current nothing piles up. In come ${num(ins[0])} + ${num(ins[1])} = ${num(ins[0] + ins[1])} A, so ${num(ins[0] + ins[1])} − ${num(b)} = ${num(out)} A must leave through the fourth.` },
          wrong: [
            slip(ins[0] + ins[1] + b, "You added all three. What flows out through the third is gone already and has to be taken away.", "direction-lost", `${ins[0]} + ${ins[1]} + ${b} = ${ins[0] + ins[1] + b}`),
            slip((ins[0] + ins[1]) / 2, "Nothing says that the two ways out share evenly. One of them is given.", "one-part-only", `(${ins[0]} + ${ins[1]}) / 2 = ${num((ins[0] + ins[1]) / 2)}`),
            slip(ins[0] + ins[1], "That is all that comes in. A part of it leaves through the third.", "stopped-early", `${ins[0]} + ${ins[1]} = ${ins[0] + ins[1]}`),
            slip(-out, "The size is right. But as much must flow out as in, so the fourth carries current away.", "direction-lost", `${b} − ${ins[0] + ins[1]} = −${out}`),
          ],
          typed: { unit: "A", hint: "Nothing piles up in a steady current. So what must be true of all that comes in and all that goes out?" },
          solution: ["The currents are steady, so the charge in the knot does not change. As much must leave in each second as comes in.", `In: ${ins[0]} + ${ins[1]} = ${ins[0] + ins[1]} A. Out: ${b} A and the fourth. So the fourth carries ${ins[0] + ins[1]} − ${b} = ${out} A out.`],
          sense: "If it did not balance, coulombs would gather there every second and stop the current at once.",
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
            right: { value: v2, why: `The same current must pass everywhere. The cross-section is ${thin ? `1/${f}` : `${f} times as large`}${wide ? ", for it goes with the square of the diameter" : ""}, so the speed is ${thin ? `${f} times as large` : `1/${f}`}: ${num(v2)} mm/s.` },
            wrong: [
              slip(thin ? v1 / f : v1 * f, thin ? "The other way around. Through less room the same number must hurry." : "The other way around. With more room they may take their time.", "upside-down", `${v1} ${thin ? "/" : "×"} ${f} = ${num(thin ? v1 / f : v1 * f)}`),
              slip(v1, "The current is the same everywhere, that is true. The speed is not, because the number of electrons on each millimeter has changed.", "one-part-only", `Still ${v1}`),
              ...(wide ? [slip(thin ? v1 * k : v1 / k, "You used the diameter. The cross-section counts, and that goes with its square.", "wrong-power", `${v1} ${thin ? "×" : "/"} ${k} = ${num(thin ? v1 * k : v1 / k)}`)] : [slip(thin ? v1 * k * k : v1 / k / k, "You squared the factor. That would be right for a diameter. Here the cross-section itself is given.", "wrong-power", `${v1} ${thin ? "×" : "/"} ${k * k} = ${num(thin ? v1 * k * k : v1 / k / k)}`)]),
            ],
            typed: { unit: "mm/s", hint: "Nothing piles up, so the same charge passes everywhere in a second. How much room is there for it?" },
            solution: ["The current is steady, so just as many coulombs pass through each cross-section in a second.", `Coulombs per second are (charge in each cubic millimeter) × area × speed. The metal is the same, so area × speed must stay the same.`, `The area there is ${thin ? `1/${f} of` : `${f} times`} the area here${wide ? `, because the diameter goes in twice: ${k} × ${k} = ${f}` : ""}. So the speed is ${v1} ${thin ? "×" : "/"} ${f} = ${num(v2)} mm/s.`],
            sense: "A river does the same. It runs fast where its bed is narrow and slowly where it is wide.",
            proof: () => { const I = dense * A1 * v1, A2 = wide ? A1 * (thin ? 1 / k : k) ** 2 : A1 * (thin ? 1 / k : k); return solve((u) => dense * A2 * u - I, 0, 100); },
          });
        }
        if (kind === 1) {
          const A = r.pick([0.75, 1, 1.5, 2.5, 4]), I = r.pick([0.5, 1, 2, 3, 5, 8]), L = r.pick([0.5, 1, 1.5, 2, 3, 5]), hours = (L * 1000 * dense * A) / I / 3600;
          if (I / A > 8 || hours > 200 || metal === "silver") return null;
          return orChoose(r, {
            question: `The ${metal} cord of a lamp is ${num(L)} m long and has a cross-section of ${many(A, "square millimeter")}. A current of ${num(I)} A flows steadily, always the same way. The free electrons in each cubic millimeter carry ${dense} coulombs. How many hours does an electron need, on average, to get from one end of the cord to the other?`,
            right: { value: hours, why: `They drift at ${num(I)} / (${dense} × ${num(A)}) = ${num(I / dense / A, 4)} mm/s. For ${num(L * 1000)} mm that takes ${num((L * 1000 * dense * A) / I)} s, or ${num(hours)} hours.` },
            wrong: [
              slip(0, "The lamp does light at once. But the electrons that make it glow were in it already. Those from the other end have a long way to creep.", "fast-electrons", "The lamp lights at once, so no time at all"),
              slip((L * 1000 * dense * A) / I, "That is in seconds. Divide by 3,600 for hours.", "units-slip", `${num(L * 1000)} / ${num(I / dense / A, 4)} = ${num((L * 1000 * dense * A) / I)} s`),
              slip(hours / A, "You left out the cross-section. A thicker cord holds more electrons, so they drift more slowly.", "one-part-only", `${num(I)} / ${dense} = ${num(I / dense, 4)} mm/s`, `${num(L * 1000)} / ${num(I / dense, 4)} = ${num((L * 1000 * dense) / I)} s, or ${num(hours / A)} hours`),
              slip((L * dense * A) / I, "The length was left in meters while the drift is in millimeters per second.", "units-slip", `${num(L)} / ${num(I / dense / A, 4)} = ${num((L * dense * A) / I)}`),
            ],
            typed: { unit: "hours", hint: "First the drift speed, from the current and the coulombs in each millimeter of the cord. Then the time." },
            solution: [`One millimeter of the cord holds ${dense} × ${num(A)} = ${num(dense * A)} coulombs.`, `${capital(many(I, "coulomb"))} must pass each second, so the drift is ${num(I)} / ${num(dense * A)} = ${num(I / dense / A, 4)} mm/s.`, `The cord is ${num(L * 1000)} mm long: ${num(L * 1000)} / ${num(I / dense / A, 4)} = ${num((L * 1000 * dense * A) / I)} s.`, `Divided by 3,600 that is ${num(hours)} hours.`],
            sense: "And still the lamp lights at once. The electrons that heat it were in it before the switch was pressed.",
            // All the free charge in the cord has to come out at the end once.
            proof: () => { let held = 0; for (let i = 0; i < 1000; i++) held += dense * A * L; return held / I / 3600; },
          });
        }
        const [bath, p, m, shares] = r.pick(IONS), [plusI, minusI] = r.pick(shares), both = plusI + minusI;
        return orChoose(r, {
          question: `In ${bath} the positive ${p} ions drift to the right, and at the same time the negative ${m} ions drift to the left. In each second the plus charge that passes the middle to the right is ${plusI} coulombs, and the minus charge that passes it to the left is −${minusI} coulombs. How strong is the current, counted to the right?`,
          right: { value: both, why: `Minus charge that goes left leaves the right side more positive, just as plus charge does that goes right. So the two add: ${plusI} + ${minusI} = ${num(both)} A.` },
          wrong: [
            slip(Math.abs(plusI - minusI), "You let the two cancel, because they move opposite ways. But they also have opposite signs, and two reversals make them help each other.", "direction-lost", `${Math.max(plusI, minusI)} − ${Math.min(plusI, minusI)} = ${num(Math.abs(plusI - minusI))}`),
            slip(plusI, "The minus charges carry current as well.", "one-part-only", `Only the plus ions: ${plusI}`),
            slip(minusI, "The plus ions carry current as well.", "one-part-only", `Only the minus charges: ${minusI}`),
          ],
          typed: { unit: "A", hint: "Think of the right end. What does each of the two flows do to its charge?" },
          solution: ["Watch the right half of it and keep books of its charge.", `The positive ions bring it ${many(plusI, "coulomb")} each second.`, `The negative ions leave it. It loses −${minusI} coulombs, and to lose minus charge is to gain plus: ${minusI} coulombs more.`, `Together the right half gains ${plusI} + ${minusI} = ${many(both, "coulomb")} each second. That is the current.`],
          sense: "The formula N q v does the same by itself: with q and v both minus, the product is plus.",
          proof: () => { let rightHalf = 0; for (let i = 0; i < 100; i++) { rightHalf += plusI; rightHalf -= -minusI; } return rightHalf / 100; },
        });
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const inn = r.pick([5, 6, 8, 10, 12, 15]), out = r.pick([2, 3, 4, 5, 7, 9]), q0 = r.pick([10, 20, 30, 40, 50]), t = r.pick([4, 5, 8, 10, 12, 20]), gain = (inn - out) * t, Q = q0 + gain;
        if (inn === out || Q < 5) return null;
        return orChoose(r, {
          question: `A metal ball on a glass foot carries ${q0} nC, billionths of a coulomb. From one side a thin beam brings it ${inn} nA, and through a damp thread ${out} nA leak away. What is its charge after ${t} seconds?`,
          right: { value: Q, why: `Each second it gains ${inn} − ${out} = ${num(inn - out)} nC. In ${t} seconds that is ${num(gain)}, and ${q0} were there already.` },
          wrong: [
            slip(gain, `That is only the change. The ball had ${q0} nC to begin with.`, "stopped-early", `(${inn} − ${out}) × ${t} = ${num(gain)}`),
            slip(q0 + inn * t, "You forgot what leaks away.", "one-part-only", `${q0} + ${inn} × ${t} = ${q0 + inn * t}`),
            slip(q0 - gain, "The sign got turned around. More flows in than out, or less, and that decides the sign.", "direction-lost", `${q0} − ${num(gain)} = ${num(q0 - gain)}`.replace("− −", "+ ")),
          ],
          typed: { unit: "nC", hint: "One nA is one nC in each second. Keep books: what was there, what comes, what goes." },
          solution: ["Charge is never lost or made. So the charge on the ball changes by what flows in, minus what flows out.", `In each second that is ${inn} − ${out} = ${num(inn - out)} nC.`, `In ${t} seconds it is ${num(inn - out)} × ${t} = ${num(gain)} nC.`, `Before there were ${q0}, so now there are ${q0} ${gain < 0 ? "−" : "+"} ${num(Math.abs(gain))} = ${num(Q)} nC.`],
          sense: "This is the law ∇·j = −(rate of change of ρ), for one box instead of one point.",
          proof: () => { let q = q0; for (let i = 0; i < t * 100; i++) q += (inn - out) / 100; return q; },
        });
      }
      if (kind === 1) {
        const I = r.pick([0.1, 0.2, 0.5, 1, 2]), R = r.pick([1, 2, 5, 10, 15, 20]), limit = (R / 100) ** 2 * 3e6 / 8.99e9, t = limit / I;
        return orChoose(r, {
          question: `A wire that carries ${num(I)} A just ends in a metal ball with a radius of ${R} cm. Air sparks over when the field at the ball reaches 3 × 10⁶ V/m, and the field there is 8.99 × 10⁹ × Q / R². After how many microseconds, millionths of a second, has the current brought so much charge?`,
          right: { value: t * 1e6, why: `The most it can hold is Q = 3 × 10⁶ × ${num(R / 100)}² / (8.99 × 10⁹) = ${num(limit)} C. At ${num(I)} C a second that is there after ${num(t)} s.` },
          wrong: [
            slip(t * 1e6 * 100 / R, "The radius goes in with its square, for the field spreads over the skin of the ball.", "wrong-power", `3 × 10⁶ × ${num(R / 100)} / (8.99 × 10⁹) = ${num((R / 100) * 3e6 / 8.99e9)} C`, `${num((R / 100) * 3e6 / 8.99e9)} / ${num(I)} = ${num((t * 100) / R)} s`),
            slip(limit * I * 1e6, "You multiplied by the current. A stronger current must fill the ball sooner.", "upside-down", `${num(limit)} × ${num(I)} = ${num(limit * I)}, or ${many(limit * I * 1e6, "millionth")}`),
            slip(limit * 1e6, "That is the charge, in millionths of a coulomb. How long does the current need to bring it?", "stopped-early", `Q = ${num(limit)} C, or ${many(limit * 1e6, "millionth")}`),
          ],
          typed: { unit: "µs", hint: "First find the charge that makes the air spark over. Then ask how long the current needs to bring it." },
          solution: ["Where a wire ends, the charge has no way on. So it piles up on the ball.", `The field reaches 3 × 10⁶ when Q = 3 × 10⁶ × ${num(R / 100)}² / (8.99 × 10⁹) = ${num(limit)} coulombs.`, `The current brings ${num(I)} coulombs a second, so it takes ${num(limit)} / ${num(I)} = ${num(t)} seconds.`, `That is ${many(t * 1e6, "millionth")} of a second.`],
          sense: "Such a short time! A steady current that ends somewhere is out of the question. That is why every lamp needs a way there and a way back.",
          proof: () => { const n = 2000, dt = (2 * t) / n; let q = 0, i = 0; while ((8.99e9 * q) / (R / 100) ** 2 < 3e6 && i < 10 * n) { q += (I * dt) / 10; i++; } return ((i - 0.5) * dt * 1e6) / 10; },
        });
      }
      const n1 = r.pick([2, 3, 4, 5, 8]), I = r.pick([0.3, 0.4, 0.6, 0.8, 1, 1.2, 2]), t = r.pick([5, 10, 20]), [first, second] = r.pick([["a bright lamp", "a dim lamp"], ["a motor", "a lamp"], ["a heater", "a small fan"], ["a loudspeaker", "a lamp"]] as const);
      const total = I * t * 60;
      return {
        question: `In one loop a battery drives ${num(I)} A through ${first}, and behind it through ${second}. The first uses ${n1} times as much energy as the second. ${who} measures the current between the two, and then behind the second. What do the two meters show?`,
        right: { text: `${num(I)} A between them, and ${num(I)} A behind the second`, value: "same", why: "What the first one takes is energy, and not charge. Every coulomb that goes in comes out again." },
        wrong: [
          { text: `${num(I / (n1 + 1))} A between them, and nothing behind the second`, value: "used", why: "That would mean that current is used up. Then charge would vanish on the way, and nobody has ever seen charge vanish.", mistake: "current-used-up", work: [`${num(I)} / ${n1 + 1} = ${num(I / (n1 + 1))}`] },
          { text: `${num(I)} A between them, and less behind the second`, value: "less", why: "The second one does not swallow charge either. The same number of coulombs leaves it as enters it.", mistake: "current-used-up" },
        ],
        solution: ["The current is steady, so nowhere in the loop does charge pile up or go missing.", "So through each cross-section of the loop pass equally many coulombs in a second, before the first thing, between the two and behind both.", `In ${t} minutes ${num(I)} × ${num(t * 60)} = ${num(total)} coulombs go in at one end, and ${num(total)} come out at the other.`, "They have given up energy on the way, as water does on a mill. The water is still there behind the mill."],
        sense: "If current were used up, the battery would get back fewer electrons than it sends out, and it would soon be charged so strongly that sparks flew.",
        // Keep books of the charge in the first thing for a minute: only when as much leaves as enters does it stay neutral.
        proof: () => { const leaving = solve((x) => { let inside = 0; for (let s = 0; s < 60; s++) inside += I - x; return -inside; }, 0, 10); return Math.abs(leaving - I) < 1e-6 ? "same" : "used"; },
      };
    },
  },
  {
    id: "push-on-wire", name: "The push on a wire",
    spot: "A wire with a current, a coil or a loop sits in a magnetic field, and a push, a weight or a turning is asked for.",
    teach: [
      "A wire in a magnetic field is like a ski lift full of people when the wind blows from the side. The wind pushes each person a little. They cannot fly off, for they hold on to the cable. So the cable feels all the little pushes together.",
      "In the wire the riders are the electrons. Each is pushed with q v B, and they cannot leave the metal. Add up all those in one meter. The number of electrons, their charge and their speed come in only as one product, and that product is the current. So one meter is pushed with I × B, and L meters with I L B.",
      "It does not matter whether many electrons go slowly or few go fast. And as with a single charge, only the part of the wire that runs across B counts. A wire along B feels nothing.",
      "Wind the same wire into many turns, and every turn is pushed. That is why loudspeakers and motors have so many turns. In a loop the two opposite sides carry the current opposite ways, so one side goes up and the other down. The loop turns. That is a motor.",
    ],
    plan: [
      "Find the length of wire that lies in the field. In a coil count all the turns.",
      "Take only the part that runs across B: L sin θ.",
      "The push is I × L × B, with amperes, meters and tesla giving newtons.",
      "For the direction: fingers along the current, then to B, and the thumb shows the push.",
      "If something hangs in balance, set the push equal to the weight.",
    ],
    say: {
      ask: "Why does the push on a wire not depend on how fast the electrons drift?",
      points: ["A faster electron is pushed harder", "But for the same current fewer of them are needed", "Number times charge times speed is the current", "So only the current is left in the formula"],
      model: "Each electron is pushed harder when it is faster, that is true. But if they are faster, fewer of them are needed on each meter for the same current. Many slow ones with a small push each, or a few fast ones with a large push each, give the same sum. What counts is number times charge times speed, and that is just the current.",
    },
    step: "Count the push on one meter",
    before: { lesson: "electromagnetism", what: "the law F = q (E + v × B), the push of both fields on one charge" },
    make: (r, level): Made | null => {
      const I = r.pick([0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 10]), B = r.pick([0.05, 0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.8, 1]);
      if (level === 1) {
        const kind = r.int(0, 2), L = r.pick(kind === 1 ? [2, 3, 4, 5, 6, 8] : [0.05, 0.1, 0.2, 0.25, 0.4, 0.5]), F = I * L * B, [story, ask] = ([[`A straight wire of ${num(L)} m lies straight across a field of ${num(B)} T`, "How hard is it pushed"], [`A thin wire of ${num(L)} m is wound into the coil of a loudspeaker, and all of it runs across a field of ${num(B)} T`, "How hard is the coil pushed"], [`Between the poles of a magnet, where B is ${num(B)} T, there are ${num(L)} m of a wire that runs straight across the field`, "How hard is this piece pushed"]] as const)[kind];
        if (F < 0.005) return null;
        return orChoose(r, {
          question: `${story}. It carries ${many(I, "ampere")}. ${ask}?`,
          right: { value: F, why: `Each meter is pushed with I B = ${num(I)} × ${num(B)} = ${num(I * B)} N, and there are ${num(L)} m: ${num(F)} N.` },
          wrong: [
            slip(I * B, `That is the push on one meter. Here there are ${num(L)} m.`, "stopped-early", `${num(I)} × ${num(B)} = ${num(I * B)}`),
            slip((I * B) / L, "You divided by the length. A longer wire holds more electrons, so it is pushed harder.", "upside-down", `${num(I)} × ${num(B)} / ${num(L)} = ${num((I * B) / L)}`),
            slip((I * L) / B, "You divided by the field. A stronger field pushes harder.", "upside-down", `${num(I)} × ${num(L)} / ${num(B)} = ${num((I * L) / B)}`),
            slip(L * B, "The current is missing. Without a current nothing is pushed.", "one-part-only", `${num(L)} × ${num(B)} = ${num(L * B)}`),
          ],
          typed: { unit: "N", hint: "The push on each meter is I B. How many meters are there?" },
          solution: [`Straight across the field, each meter is pushed with I B = ${num(I)} × ${num(B)} = ${num(I * B)} N.`, `There are ${num(L)} m in the field, so ${num(I * B)} × ${num(L)} = ${num(F)} N.`],
          sense: `That is the weight of about ${many(round((1000 * F) / g, 2), "gram")}.`,
          // Electron by electron: 8.5 × 10²⁸ in a cubic meter, in a wire of one square millimeter.
          proof: () => { const area1 = 1e-6, N = 8.5e28, e = 1.602e-19, v = I / (N * e * area1); return N * area1 * L * (e * v * B); },
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const deg = r.pick([30, 45, 60, 20, 50, 70]), s = Math.sin((deg * Math.PI) / 180), L = r.pick([0.2, 0.5, 1, 2, 3, 5]), F = I * L * B * s;
          return orChoose(r, {
            question: `A straight wire of ${num(L)} m carries ${many(I, "ampere")} through an even field of ${num(B)} T. The wire makes an angle of ${deg}° with the direction of the field. How hard is it pushed?`,
            right: { value: F, why: `Only the part across the field counts: sin ${deg}° = ${num(s)}. So ${num(I)} × ${num(L)} × ${num(B)} × ${num(s)} = ${num(F)} N.` },
            wrong: [
              slip(I * L * B, "You took the whole wire. That is right only when it runs straight across the field.", "angle-forgotten", `${num(I)} × ${num(L)} × ${num(B)} = ${num(I * L * B)}`),
              slip(I * L * B * Math.cos((deg * Math.PI) / 180), "You took the cosine. That is the part along the field, and it feels no push.", "angle-forgotten", `${num(I * L * B)} × ${num(Math.cos((deg * Math.PI) / 180))} = ${num(I * L * B * Math.cos((deg * Math.PI) / 180))}`),
              slip(I * B * s, `That is the push on one meter. The wire has ${num(L)} m.`, "stopped-early", `${num(I)} × ${num(B)} × ${num(s)} = ${num(I * B * s)}`),
            ],
            typed: { unit: "N", hint: "Split the wire into a part along B and a part across it. Which one is pushed?" },
            solution: ["Electrons that drift along B feel nothing. Only the part of their motion across B counts.", `That part is sin ${deg}° = ${num(s)} of the whole.`, `So the push is I L B sin θ = ${num(I)} × ${num(L)} × ${num(B)} × ${num(s)} = ${num(F)} N.`],
            sense: `Straight across it would be ${num(I * L * B)} N, and along the field nothing. This lies in between.`,
            proof: () => { const a = (deg * Math.PI) / 180, f = cross([I * L * Math.cos(a), I * L * Math.sin(a), 0], [B, 0, 0]); return Math.hypot(...f); },
          });
        }
        if (kind === 1) {
          const mass = r.pick([5, 8, 10, 12, 15, 20, 30, 40]), L = r.pick([0.1, 0.2, 0.25, 0.4, 0.5]), field = r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.8, 1]), need = ((mass / 1000) * g) / (L * field);
          if (need > 20) return null;
          return orChoose(r, {
            question: `A straight wire of ${num(L)} m has a mass of ${mass} g and lies level, straight across a level field of ${num(field)} T. Two loose leads bring the current. How many amperes must flow so that the wire just floats?`,
            right: { value: need, why: `The push I L B must carry the weight ${mass / 1000} × 9.8 = ${num((mass / 1000) * g)} N. So I = ${num((mass / 1000) * g)} / (${num(L)} × ${num(field)}) = ${num(need)} A.` },
            wrong: [
              slip(mass / 1000 / (L * field), "You used the kilograms as if they were newtons. The weight is m g.", "units-slip", `${mass / 1000} / (${num(L)} × ${num(field)}) = ${num(mass / 1000 / (L * field))}`),
              slip(need * 1000, "The mass is given in grams. For newtons you need kilograms.", "units-slip", `${mass} × 9.8 / (${num(L)} × ${num(field)}) = ${num(need * 1000)}`),
              slip(need * L, "The length is missing. Each meter is pushed with I B, and this wire is shorter than a meter.", "one-part-only", `${num((mass / 1000) * g)} / ${num(field)} = ${num(need * L)}`),
            ],
            typed: { unit: "A", hint: "Floating means that the push up is as large as the weight. Set I L B equal to m g." },
            solution: [`The weight is ${mass / 1000} × 9.8 = ${num((mass / 1000) * g)} N.`, "The wire floats when the magnetic push points up and is just as large: I L B = m g.", `I = ${num((mass / 1000) * g)} / (${num(L)} × ${num(field)}) = ${num(need)} A.`],
            sense: "Turn the current around, and the push points down. Then the wire presses on its table with twice its weight.",
            proof: () => solve((i) => { const a = (i * L * field) / (mass / 1000) - g; return a; }, 0, 1000),
          });
        }
        const turns = r.pick([20, 40, 50, 60, 80, 100, 120]), wide = r.pick([2, 2.5, 3, 4, 5]), field = r.pick([0.5, 0.8, 1, 1.2]), cur = r.pick([0.2, 0.3, 0.5, 0.8, 1, 1.5, 2]), F = cur * field * turns * Math.PI * (wide / 100);
        return orChoose(r, {
          question: `The coil of a loudspeaker has ${turns} turns and a diameter of ${num(wide)} cm. It sits in a gap where a field of ${num(field)} T points straight outward everywhere, across the wire. At one moment the current is ${num(cur)} A. How hard is the coil pushed?`,
          right: { value: F, why: `The wire in the field is ${turns} × π × ${num(wide / 100)} = ${num(turns * Math.PI * (wide / 100), 4)} m long, and I L B = ${num(cur)} × ${num(turns * Math.PI * (wide / 100), 4)} × ${num(field)} = ${num(F)} N.` },
          wrong: [
            slip(F / turns, `That is the push on one turn. All ${turns} turns are pushed the same way.`, "one-part-only", `${num(cur)} × π × ${num(wide / 100)} × ${num(field)} = ${num(F / turns)}`),
            slip(F * 100, "The diameter is in centimeters. The rule wants meters.", "units-slip", `${num(cur)} × ${turns} × π × ${num(wide)} × ${num(field)} = ${num(F * 100)}`),
            slip(F / Math.PI, "You took the diameter for the length of a turn. Once around is π times the diameter.", "one-part-only", `${num(cur)} × ${turns} × ${num(wide / 100)} × ${num(field)} = ${num(F / Math.PI)}`),
          ],
          typed: { unit: "N", hint: "How long is the wire in the field? Go around once and multiply by the number of turns." },
          solution: [`Once around the coil is π × ${num(wide / 100)} = ${num(Math.PI * (wide / 100), 4)} m.`, `With ${turns} turns there are ${num(turns * Math.PI * (wide / 100), 4)} m of wire in the field, all of it straight across.`, `The push is I L B = ${num(cur)} × ${num(turns * Math.PI * (wide / 100), 4)} × ${num(field)} = ${num(F)} N.`],
          sense: "Turn the current around, and the push turns around as well. So the cone goes in and out with the music.",
          proof: () => area(() => cur * field * (wide / 200), 0, 2 * Math.PI * turns, 2000),
        });
      }
      if (r.chance(0.5)) {
        const a = r.pick([4, 5, 6, 8, 10, 12]), b = r.pick([3, 4, 5, 6, 8, 10]), turns = r.pick([1, 20, 50, 80, 100, 200]), cur = r.pick([0.5, 1, 2, 3, 5]), field = r.pick([0.1, 0.2, 0.3, 0.4, 0.5]), side = turns * cur * (a / 100) * field, torque = side * (b / 100);
        if (torque < 0.002) return null;
        return orChoose(r, {
          question: `The coil of a small motor is a rectangle with ${many(turns, "turn")}. Two of its sides are ${a} cm long and run straight across a field of ${num(field)} T, and they are ${b} cm apart. The other two sides run along the field at this moment. The current is ${num(cur)} A. The coil can turn around its middle line, which runs parallel to the two sides that are pushed. How large is the torque, in newton meters?`,
          right: { value: torque, why: `Each of the two sides is pushed with N I L B = ${num(side)} N, one up and one down, at half of ${b} cm from the middle. Together that is ${num(side)} × ${num(b / 100)} = ${num(torque)} N·m.` },
          wrong: [
            slip(torque / 2, "You counted one side. The other one is pushed the opposite way on the opposite side, so it turns the coil the same way round.", "one-part-only", `${num(side)} × ${num(b / 200)} = ${num(torque / 2)}`),
            slip(2 * torque, "You used the whole width as the arm for both sides. Each of them is only half of it from the axis.", "one-part-only", `2 × ${num(side)} × ${num(b / 100)} = ${num(2 * torque)}`),
            slip(side, "That is the push on one side, in newtons. A torque is a push times its distance from the axis.", "stopped-early", `${turns} × ${num(cur)} × ${num(a / 100)} × ${num(field)} = ${num(side)}`),
            slip(torque * 100, "The width is in centimeters. Turn it into meters first.", "units-slip", `${num(side)} × ${b} = ${num(torque * 100)}`),
          ],
          typed: { unit: "N·m", hint: "Which sides are pushed, and which way? Each push acts at half the width from the axis." },
          solution: ["The two sides that run along the field feel nothing.", `Each of the other two is pushed with N I L B = ${turns} × ${num(cur)} × ${num(a / 100)} × ${num(field)} = ${num(side)} N.`, "The current runs up one side and down the other, so one push goes one way and the other the opposite way. In all the coil does not move off, but it turns.", `Each push acts ${num(b / 200)} m from the axis: 2 × ${num(side)} × ${num(b / 200)} = ${num(torque)} N·m.`],
          sense: `It is N × I × (the area of the coil) × B. For the turning only the area counts, and not its shape.`,
          // Energy: what the two pushes do in a tiny turn, divided by the angle.
          proof: () => { const t = 1e-4, half = b / 200; return (2 * side * half * Math.sin(t)) / t; },
        });
      }
      const L = r.pick([5, 8, 10, 12, 15]), turns = r.pick([20, 50, 100, 200]), cur = r.pick([0.2, 0.25, 0.4, 0.5, 0.8, 1]), grams = r.pick([2, 5, 8, 10, 15, 20, 25, 30, 40]), field = ((grams / 1000) * g) / (2 * turns * cur * (L / 100));
      if (field < 0.05 || field > 1.2) return null;
      return orChoose(r, {
        question: `The lower side of a rectangular coil hangs between the poles of a magnet, straight across a level field. This side is ${L} cm long, and the coil has ${turns} turns and hangs on a balance. With ${num(cur)} A in the coil the balance is level. When the current is turned around, ${many(grams, "gram")} must be added to make it level again. How strong is the field, in tesla?`,
        right: { value: field, why: `Turning the current around turns the push around, so the balance feels a change of twice N I L B. That is ${grams / 1000} × 9.8 = ${num((grams / 1000) * g)} N, and B = ${num(field)} T.` },
        wrong: [
          slip(2 * field, "You set one push equal to the added weight. But first the push pointed one way and then the other, so the balance feels both.", "one-part-only", `${num((grams / 1000) * g)} / (${turns} × ${num(cur)} × ${num(L / 100)}) = ${num(2 * field)}`),
          slip(field * turns, `You counted one turn. All ${turns} turns are pushed.`, "one-part-only", `${num((grams / 1000) * g)} / (2 × ${num(cur)} × ${num(L / 100)}) = ${num(field * turns)}`),
          slip(field / g, "You used the kilograms as if they were newtons. Multiply by 9.8 first.", "units-slip", `${grams / 1000} / (2 × ${turns} × ${num(cur)} × ${num(L / 100)}) = ${num(field / g)}`),
        ],
        typed: { unit: "T", hint: "How much does the push change when it turns from up to down? That change is balanced by the added weight." },
        solution: [`With the current one way the push on the lower side is N I L B, and the other way it is the same size, but opposite.`, "So the balance feels a change of 2 N I L B.", `The added weight makes up for it: ${grams / 1000} × 9.8 = ${num((grams / 1000) * g)} N.`, `B = ${num((grams / 1000) * g)} / (2 × ${turns} × ${num(cur)} × ${num(L / 100)}) = ${num(field)} T.`],
        sense: "This is a good way to measure a strong field: with a scale, a ruler and an ammeter. The weight of the coil itself drops out.",
        proof: () => solve((b) => { const up = turns * cur * (L / 100) * b, before = 1 - up, after = 1 + up; return after - before - (grams / 1000) * g; }, 0, 10),
      }, 0.12);
    },
  },
  {
    id: "around-a-loop", name: "Once around: what goes through",
    spot: "A closed walk in a magnetic field, a circle around a wire, or the field of a long wire, a thick wire or a coil.",
    teach: [
      "Imagine a race track around a merry-go-round of wind. On your way around it the wind is always at your back. Beside it, on a track that does not go around, the wind helps you on one side and is against you on the other. At the end you have won nothing. So the sum of all the help on your way tells you whether the middle of the wind lies inside your track.",
      "Ampère's law says this about B. Walk once around a closed path and add up B along your steps, times their length. The sum is 1.26 millionths for each ampere that passes through your loop, and nothing for any current that passes beside it. Currents that go through the other way count as minus.",
      "The sum becomes a field when the shape is even. Around a long wire B is equally strong on the whole circle, so divide the sum by the way, 2π r. One ampere at one meter gives 0.2 millionths of a tesla. Inside a thick wire count only the current that the circle catches.",
      "Around a long coil choose a rectangle with one side inside. Each turn passes through it once, so the current through it is n L I. Only the inside has a field, and out comes B = 1.26 millionths × n I, even everywhere inside, however wide the coil is.",
    ],
    see: {
      demo: { plot: "solenoid" },
      guess: "This coil is 20 cm long and 4 cm wide, with 1,000 turns on each meter and 2 amperes. An endless coil would have 2.51 millitesla. How much has this one in its middle, and how much at its ends? Then make it only 4 cm long, as long as it is wide. Guess first.",
      saw: "In the middle it has 2.46 millitesla, nearly the full value, and at the ends 1.25, which is half. The coil of 4 cm reaches only 1.78 in its middle. So the simple rule is for coils that are much longer than they are wide, and away from their ends.",
    },
    plan: [
      "Draw the closed walk. For a wire it is a circle, for a coil a rectangle with one side inside.",
      "Count the current that passes through it, plus along your right thumb, minus the other way. What passes beside it does not count.",
      "The sum around is 1.26 millionths times that current.",
      "If B is equally strong along the walk, divide by the length on which it helps you.",
      "Compare with the Earth's 50 millionths of a tesla.",
    ],
    say: {
      ask: "The sum around my loop is zero. Does that mean that there is no magnetic field there?",
      points: ["No, the sum is about the whole way around", "On some parts the field helps, on others it is against you", "A wire beside the loop makes a field at every point of it", "Zero says only that no current passes through in all"],
      model: "No. The sum is zero when no current goes through the loop, or when as much goes one way as the other. But a wire beside the loop still makes a field at every single point of it. On the near side I walk against a strong field for a short way, and on the far side with a weak field for a long way. The two cancel, though I felt the field all the time.",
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
            question: `You draw a closed loop on paper and walk around it the way a clock's hands go, so that currents away from you count as plus. ${n === 1 ? "One wire passes" : `${n === 2 ? "Two" : "Three"} wires pass`} through it, with ${list}. One more wire with ${beside} A away from you passes beside the loop. How large is the sum of B around the loop, in millionths of a tesla times meters? Each ampere gives 1.26.`,
            right: { value: ONCE * sum, why: `${n === 1 ? "" : "In all, "}${num(sum)} A ${sum === 1 ? "goes" : "go"} through the loop. The wire beside it does not count. ${num(sum)} × 1.26 = ${num(1.26 * sum)}.` },
            wrong: [
              slip(ONCE * (sum + beside), "You counted the wire beside the loop. It does make a field on the loop, but its share cancels on the way around.", "sum-for-field", `(${num(sum)} + ${beside}) × 1.26 = ${num(1.26 * (sum + beside))}`),
              ...(all === sum ? [] : [slip(ONCE * all, "You added all the sizes. A current the other way counts as minus.", "direction-lost", `${all} × 1.26 = ${num(1.26 * all)}`)]),
              slip(sum, "That is the current through the loop, in amperes. Each of them gives 1.26 millionths.", "stopped-early", `In all ${num(sum)} A`),
              slip(0.2 * sum, "0.2 millionths is the field of one ampere at one meter. The sum all the way around is 2π times that.", "sum-for-field", `${num(sum)} × 0.2 = ${num(0.2 * sum)}`),
            ],
            typed: { unit: "µT·m", hint: "Stretch a film across the loop. Which currents pierce it, and which way?" },
            solution: ["Only currents that pass through the loop count, away from you as plus and toward you as minus.", `Through it ${n === 1 && sum === 1 ? "goes" : "go"} ${inside.map((x, i) => (i ? `${x < 0 ? "−" : "+"} ${Math.abs(x)}` : num(x))).join(" ")}${n > 1 ? ` = ${num(sum)}` : ""} A.`, `So the sum around the loop is ${num(sum)} × 1.26 = ${many(1.26 * sum, "millionth")} of a tesla times meters.`],
            sense: "The shape of the loop was not needed, and neither was the place of the wires in it.",
            // Walk around a circle in 1,500 steps, with each wire somewhere inside or outside of it, and add up B along the steps.
            proof: () => { const at = [...inside.map((x, i) => [x, 0.3 * i - 0.2, 0.25 - 0.2 * i] as const), [beside, 1.8, 0.4] as const]; return area((t) => { const [x, y] = [Math.cos(t), Math.sin(t)]; let s = 0; for (const [c, a, b] of at) { const d2 = (x - a) ** 2 + (y - b) ** 2; s += (NEAR * c * ((x - a) * x + (y - b) * y)) / d2; } return s; }, 0, 2 * Math.PI, 1500); },
          });
        }
        const cm = r.pick([1, 2, 4, 5, 10, 20, 25, 50]), B = (NEAR * I * 100) / cm;
        if (B < 1) return null;
        return orChoose(r, {
          question: `A long straight wire carries ${many(I, "ampere")}. How strong is its field ${cm} cm away, in millionths of a tesla? One ampere at one meter gives 0.2.`,
          right: { value: B, why: `${cm} cm are ${cm / 100} m. So B = 0.2 × ${num(I)} / ${cm / 100} = ${many(B, "millionth")} of a tesla.` },
          wrong: [
            slip((NEAR * I) / cm, "You put the centimeters in as if they were meters. The rule wants meters.", "units-slip", `0.2 × ${num(I)} / ${cm} = ${num((NEAR * I) / cm)}`),
            slip((NEAR * I * 1e4) / cm / cm, "You divided by the square of the distance. That is right for a small ball of charge. The circles around a long wire give one over the distance.", "wrong-power", `0.2 × ${num(I)} / ${cm / 100}² = ${num((NEAR * I * 1e4) / cm / cm)}`),
            slip((NEAR * I * cm) / 100, "You multiplied by the distance. Closer to the wire the field must be stronger.", "upside-down", `0.2 × ${num(I)} × ${cm / 100} = ${num((NEAR * I * cm) / 100)}`),
            slip((ONCE * I * 100) / cm, "1.26 millionths for each ampere is the sum all the way around. On the circle it is shared out over 2π r.", "sum-for-field", `1.26 × ${num(I)} / ${cm / 100} = ${num((1.26 * I * 100) / cm)}`),
          ],
          typed: { unit: "µT", hint: "B = 0.2 × I / r, with r in meters." },
          solution: [`Write the distance in meters: ${cm} cm are ${cm / 100} m.`, `The field goes with the current and with one over the distance: 0.2 × ${num(I)} / ${cm / 100} = ${many(B, "millionth")} of a tesla.`],
          sense: `The Earth's field is about 50 millionths. So at that distance this wire ${B > 60 ? "wins over the Earth and turns a compass" : B >= 5 ? "clearly pulls a compass aside" : "hardly moves a compass"}.`,
          proof: () => pieces(I, cm / 100),
        });
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const R = r.pick([2, 3, 4, 5, 6, 8, 10]), f = r.pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5]] as const), x = (R * f[0]) / f[1], cur = r.pick([10, 20, 30, 40, 50, 60, 80, 100, 200]), skin = (NEAR * cur * 1000) / R, B = (skin * f[0]) / f[1], share = (f[0] / f[1]) ** 2;
          if (cur / (Math.PI * R * R) > 10) return null;
          return orChoose(r, {
            question: `A thick round bar of copper has a radius of ${R} mm. ${cur} amperes are spread evenly over its cross-section. How strong is the field inside the bar, ${num(x)} mm from its middle line, in millionths of a tesla? One ampere at one meter gives 0.2.`,
            right: { value: B, why: `The circle through this place catches (${f[0]}/${f[1]})² of the current, ${num(cur * share)} A. So B = 0.2 × ${num(cur * share)} / ${flat(x / 1000)} = ${many(B, "millionth")} of a tesla.` },
            wrong: [
              slip((NEAR * cur * 1000) / x, "You counted the whole current. What flows farther out than your circle does not pass through it.", "outside-rule-inside", `0.2 × ${cur} / ${flat(x / 1000)} = ${num((NEAR * cur * 1000) / x)}`),
              slip(skin, "That is the field at the skin of the bar. Inside, the circle catches less current.", "stopped-early", `0.2 × ${cur} / ${flat(R / 1000)} = ${num(skin)}`),
              slip(skin * share, "You took the right share of the current, but then divided by the radius of the bar. The circle through this place is shorter.", "one-part-only", `0.2 × ${num(cur * share)} / ${flat(R / 1000)} = ${num(skin * share)}`),
            ],
            typed: { unit: "µT", hint: "Draw a circle through this place, around the middle line. How much of the current does it catch?" },
            solution: [`The circle through this place has ${f[0]}/${f[1]} of the radius, so it catches (${f[0]}/${f[1]})² = ${num(share)} of the area and of the current: ${num(cur * share)} A.`, "What flows outside the circle adds nothing to the sum around it.", `B = 0.2 × ${num(cur * share)} / ${flat(x / 1000)} = ${many(B, "millionth")} of a tesla.`],
            sense: `At the skin it is ${num(skin)}. Inside, B grows in step with the distance from the middle, so here it is ${f[0]}/${f[1]} of that.`,
            // Cut the bar into thin wires and add their fields as arrows, only the part around the middle.
            proof: () => { let sum = 0; const n = 120; for (let i = 0; i < n; i++) for (let k = 0; k < 90; k++) { const s = ((i + 0.5) * R) / n, t = ((k + 0.5) * 2 * Math.PI) / 90, piece = (cur * s * (R / n) * ((2 * Math.PI) / 90)) / (Math.PI * R * R), dx = x - s * Math.cos(t), dy = -s * Math.sin(t); sum += (NEAR * 1000 * piece * dx) / (dx * dx + dy * dy); } return sum; },
          });
        }
        if (kind === 1) {
          const turns = r.pick([200, 300, 400, 500, 600, 800, 1000, 1200]), L = r.pick([20, 25, 30, 40, 50, 60]), cur = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]), n = (turns * 100) / L, B = (ONCE * n * cur) / 1000;
          return orChoose(r, {
            question: `A long coil has ${num(turns)} turns on a length of ${L} cm and carries ${many(cur, "ampere")}. It is much longer than it is wide. How strong is the field in its middle, in thousandths of a tesla? Around one ampere the sum of B is 1.26 millionths.`,
            right: { value: B, why: `There are ${num(turns)} / ${L / 100} = ${num(n)} turns on each meter. So B = 1.26 × 10⁻⁶ × ${num(n)} × ${num(cur)} = ${num(1.26e-6 * n * cur)} T, or ${many((1.26 * n * cur) / 1000, "thousandth")} of a tesla.` },
            wrong: [
              slip((ONCE * turns * cur) / 1000, "You used all the turns. The rule wants the turns on each meter, and this coil is not a meter long.", "one-part-only", `1.26 × 10⁻⁶ × ${num(turns)} × ${num(cur)} = ${num(1.26e-6 * turns * cur)} T, or ${num((1.26 * turns * cur) / 1000)} mT`),
              slip((ONCE * turns * cur) / L / 1000, "You divided by the length in centimeters. Turn it into meters.", "units-slip", `${num(turns)} / ${L} = ${num(turns / L)} turns`, `1.26 × 10⁻⁶ × ${num(turns / L)} × ${num(cur)} = ${num(1.26e-6 * (turns / L) * cur)} T, or ${num((1.26 * (turns / L) * cur) / 1000)} mT`),
              slip(B / 2, "That is the field at the end of the coil. In the middle both halves of it help.", "one-part-only", `${num((1.26 * n * cur) / 1000)} / 2 = ${num((0.63 * n * cur) / 1000)}`),
              slip((ONCE * n) / 1000 / cur, "You divided by the current. A stronger current must make a stronger field.", "upside-down", `1.26 × 10⁻⁶ × ${num(n)} / ${num(cur)} = ${num((1.26e-6 * n) / cur)} T, or ${num((1.26 * n) / cur / 1000)} mT`),
            ],
            typed: { unit: "mT", hint: "B is 1.26 millionths times the turns on each meter times the current." },
            solution: [`Turns on each meter: ${num(turns)} / ${L / 100} = ${num(n)}.`, "Take a rectangle with one side inside the coil. For each meter of that side the wire passes through it so many times.", `So B = 1.26 × 10⁻⁶ × ${num(n)} × ${num(cur)} = ${num(1.26e-6 * n * cur)} T, or ${many((1.26 * n * cur) / 1000, "thousandth")} of a tesla.`],
            sense: `That is about ${num(round((B * 1000) / 50, 2))} times the Earth's field. The width of the coil does not matter.`,
            // Ring after ring along the axis of a coil that is very long: each gives ½ × 1.26 × current × a² / (a² + z²)^1.5.
            proof: () => { const a = 0.01; return (2 * area((z) => (0.5 * ONCE * n * cur * a * a) / (a * a + z * z) ** 1.5, 0, 0.5, 2000)) / 1000; },
          });
        }
        const near = r.pick([1, 2, 3, 4, 5]), far = near * r.pick([2, 3, 4, 5]), part = r.pick([["a quarter", 4], ["a sixth", 6], ["a half", 2], ["an eighth", 8]] as const), turn = NEAR * 2 * Math.PI, arc = (turn * I) / part[1];
        return orChoose(r, {
          question: `A wire carries ${many(I, "ampere")} straight up through a table. On the table you walk along ${part[0]} of a circle around the wire, ${far} cm from it, and always with the field. How much does this part of the way add to the sum of B, in millionths of a tesla times meters? All the way around one ampere it is 1.257.`,
          right: { value: arc, why: `All the way around it would be ${num(I)} × 1.257 = ${num(turn * I)}, at every distance. ${capital(part[0])} of the circle gives ${part[0]} of that: ${num(arc)}.` },
          wrong: [
            slip(turn * I, `That is once all the way around. You walked only ${part[0]} of the circle.`, "stopped-early", `${num(I)} × 1.257 = ${num(turn * I)}`),
            slip((NEAR * I * 100) / far, "That is the field at this distance. The sum is the field times the way that you walk in it.", "sum-for-field", `0.2 × ${num(I)} / ${far / 100} = ${num((NEAR * I * 100) / far)}`),
            slip(0, "The sum is zero only for a closed loop without a current through it. This is one piece of the way.", "sum-for-field", "No current passes through this piece."),
          ],
          typed: { unit: "µT·m", hint: "The field falls as 1/r, and the arc grows as r. What does that do to their product?" },
          solution: [`At ${far} cm the field is 0.2 × ${num(I)} / ${far / 100} = ${many((NEAR * I * 100) / far, "millionth")} of a tesla.`, `${capital(part[0])} of the circle is 2π × ${far / 100} / ${part[1]} = ${num((2 * Math.PI * far) / 100 / part[1])} m long.`, `Field times way: ${num((NEAR * I * 100) / far, 4)} × ${num((2 * Math.PI * far) / 100 / part[1], 4)} = ${num(arc)}.`, "The distance dropped out. Only the angle by which you go around the wire counts."],
          sense: `The same angle at ${near} cm gives the same number. That is why a loop beside the wire adds up to zero.`,
          proof: () => { let sum = 0; const steps = 500, d = far / 100; for (let i = 0; i < steps; i++) sum += pieces(I, d) * ((2 * Math.PI * d) / part[1] / steps); return sum; },
        });
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const cur = r.pick([1, 2, 3, 4, 5]), core = r.pick([0.4, 0.5, 0.8, 1]), inner = core * r.pick([4, 5, 6]), outer = inner + 0.5, where = r.pick(["between", "outside"] as const), x = where === "between" ? r.pick([2, 2.5, 3]) * core : outer * r.pick([1.5, 2, 3]), B = where === "between" ? (NEAR * cur * 1000) / x : 0, alone = (NEAR * cur * 1000) / x;
        const text = (v: number) => (v ? `${many(v, "millionth")} of a tesla` : "None");
        return {
          question: `In a cable for an antenna ${many(cur, "ampere")} ${cur === 1 ? "flows" : "flow"} through the round wire in the middle, with a radius of ${num(core)} mm. The same current comes back through the round metal shield around it, between ${num(inner)} and ${num(outer)} mm. How strong is the field ${num(x)} mm from the middle?`,
          right: { text: text(B), value: B, why: where === "between" ? "The circle through this place catches the wire and nothing of the shield. So the shield does not count there." : "The circle through this place catches both currents. They are equal and opposite, so they add up to zero, and by symmetry the field is zero too." },
          wrong: [
            { ...(where === "between" ? slip(0, "The two currents cancel only for a circle that catches both. This one lies inside the shield and catches the wire alone.", "sum-for-field", `${cur} − ${cur} = 0`) : slip(alone, "You counted the wire alone. This circle also catches the current that comes back in the shield.", "one-part-only", `0.2 × ${cur} / ${flat(x / 1000)} = ${num(alone)}`)), text: text(where === "between" ? 0 : alone) },
            { ...slip(2 * alone, "The two currents go opposite ways, so they can never add up here.", "direction-lost", `0.2 × ${2 * cur} / ${flat(x / 1000)} = ${num(2 * alone)}`), text: text(2 * alone) },
          ],
          solution: ["Draw a circle through the place, around the middle. By symmetry B is equally strong all along it.", where === "between" ? `It catches the ${cur} A of the wire. The shield lies outside the circle.` : `It catches ${cur} A one way in the wire and ${cur} A the other way in the shield, together zero.`, where === "between" ? `So B = 0.2 × ${cur} / ${flat(x / 1000)} = ${many(B, "millionth")} of a tesla, as if the shield were not there.` : "So the sum around the circle is zero, and with it the field at every point of the circle."],
          sense: "A cable of this kind disturbs nothing around it. Two wires that lie side by side nearly do the same, but not perfectly.",
          // Cut the shield into 720 thin wires and add everything up as arrows.
          proof: () => { const ring = (inner + outer) / 2; let sum = (NEAR * cur * 1000) / x; for (let i = 0; i < 720; i++) { const t = ((i + 0.5) * Math.PI) / 360, dx = x - ring * Math.cos(t), dy = -ring * Math.sin(t); sum -= (((NEAR * cur * 1000) / 720) * dx) / (dx * dx + dy * dy); } return Math.abs(sum) < 1e-6 * alone ? 0 : sum; },
        };
      }
      if (kind === 1) {
        const B = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), d = r.pick([0.5, 0.8, 1, 1.25, 2]), layers = r.pick([1, 1, 2, 3, 4]), n = (1000 * layers) / d, cur = (B * 1000) / (ONCE * n);
        // Thin wire gets too hot with more than about 10 amperes in a square millimeter.
        if (cur > 15 || cur < 0.3 || cur / ((Math.PI * d * d) / 4) > 10) return null;
        return orChoose(r, {
          question: `A long coil is wound tightly with wire that is ${num(d)} mm thick, turn beside turn, in ${many(layers, "layer")}. Its field is to be ${B} thousandths of a tesla. How strong must the current be, in amperes?`,
          right: { value: cur, why: `On each meter lie 1,000 / ${num(d)} = ${num(1000 / d)} turns${layers > 1 ? ` in each layer, ${num(n)} in all` : ""}. So I = ${B / 1000} / (1.26 × 10⁻⁶ × ${num(n)}) = ${num(cur)} A.` },
          wrong: [
            ...(layers > 1 ? [slip(cur * layers, `You counted one layer. All ${layers} layers carry the same current and help.`, "one-part-only", `${B / 1000} / (1.26 × 10⁻⁶ × ${num(1000 / d)}) = ${num(cur * layers)}`)] : [slip(2 * cur, "You put in the field at the end of the coil, which is half as strong as in the middle.", "one-part-only", `2 × ${num(cur)} = ${num(2 * cur)}`)]),
            slip(cur * 1000, "The turns on each millimeter are not the turns on each meter.", "units-slip", `${B / 1000} / (1.26 × 10⁻⁶ × ${num(n / 1000)}) = ${num(cur * 1000)}`),
            slip((B * 1000) / (NEAR * n), "0.2 millionths belongs to a straight wire at one meter. For a coil it is 1.26 millionths.", "sum-for-field", `${B / 1000} / (0.2 × 10⁻⁶ × ${num(n)}) = ${num((B * 1000) / (NEAR * n))}`),
          ],
          typed: { unit: "A", hint: "How many turns fit on one meter? Then solve B = 1.26 millionths × n × I for the current." },
          solution: [`Side by side, 1,000 / ${num(d)} = ${num(1000 / d)} turns fit on a meter${layers > 1 ? `, and with ${layers} layers there are ${num(n)}` : ""}.`, `Each ampere makes 1.26 × 10⁻⁶ × ${num(n)} = ${flat(1.26e-6 * n)} T.`, `For ${B / 1000} T it takes ${B / 1000} / ${flat(1.26e-6 * n)} = ${num(cur)} A.`],
          sense: "The length and the width of the coil were not needed. For strong fields the heat in the wire sets the limit.",
          proof: () => solve((i) => { const a = 0.01; return (2 * area((z) => (0.5 * ONCE * n * i * a * a) / (a * a + z * z) ** 1.5, 0, 0.5, 1500)) / 1000 - B; }, 0, 100),
        });
      }
      if (kind === 2) {
        const N = r.pick([100, 200, 300, 400, 500, 600]), cur = r.pick([0.5, 1, 2, 3, 4, 5]), cm = r.pick([4, 5, 6, 8, 10, 12]), B = (NEAR * N * cur) / (cm / 100) / 1000;
        return orChoose(r, {
          question: `${num(N)} turns of wire are wound evenly around a ring of wood, like thread around a doughnut, and carry ${many(cur, "ampere")}. The circle through the middle of the ring's body has a radius of ${cm} cm. How strong is B along that circle, in thousandths of a tesla? Walk around it once and count what goes through.`,
          right: { value: B, why: `The wire passes through this circle ${N} times on its inner side. So the sum around it is 1.26 × 10⁻⁶ × ${N} × ${num(cur)}, and shared over 2π × ${cm / 100} m that is ${many(B, "thousandth")} of a tesla.` },
          wrong: [
            slip(B / N, "You counted one turn. Every turn passes through the circle once.", "one-part-only", `0.2 × ${num(cur)} / ${cm / 100} = ${many((NEAR * cur) / (cm / 100), "millionth")} of a tesla`),
            slip(0, "The wire goes through the circle on the inner side of the ring and comes back outside of it. It does not go back through the circle, so nothing cancels.", "sum-for-field", "Down on the inside, up on the outside: together 0"),
            slip(B * 2 * Math.PI, "You did not divide by the whole way around, which is 2π r and not r.", "one-part-only", `1.26 × 10⁻⁶ × ${N} × ${num(cur)} / ${cm / 100} = ${num((ONCE * 1e-6 * N * cur) / (cm / 100))} T, or ${num((ONCE * 1e-3 * N * cur) / (cm / 100))} mT`),
          ],
          typed: { unit: "mT", hint: "Stretch a film across the circle, over the hole of the ring. How often does the wire pierce it?" },
          solution: ["Stretch a film across the circle, over the hole. Each turn passes down through the hole once, and comes back up outside the circle.", `So the current through the circle is ${N} × ${num(cur)} = ${num(N * cur)} A.`, `By symmetry B is equally strong all along the circle: B = 0.2 × ${num(N * cur)} / ${cm / 100} = ${many(1000 * B, "millionth")} of a tesla.`, `That is ${many(B, "thousandth")} of a tesla.`],
          sense: "It is a long coil bent into a ring. It has no ends, so nearly nothing of its field is found outside.",
          // Unroll it: a coil with N turns on the length 2π r, once more ring by ring.
          proof: () => { const a = 0.001, n = N / (2 * Math.PI * (cm / 100)); return (2 * area((z) => (0.5 * ONCE * n * cur * a * a) / (a * a + z * z) ** 1.5, 0, 0.05, 4000)) / 1000; },
        });
      }
      const n = r.pick([100, 200, 250, 400, 500, 800, 1000]), cur = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]), B = (ONCE * n * cur) / 2;
      return orChoose(r, {
        question: `On a wide table ${num(n)} thin wires lie on each meter, side by side, and each carries ${many(cur, "ampere")} the same way. How strong is the field just above the middle of the table, in millionths of a tesla? Take a flat rectangle around some of the wires, with one long side above them and one below.`,
        right: { value: B, why: `For each meter of the rectangle ${num(n * cur)} A pass through it. The field helps on both long sides, so B counts twice: B = 1.26 × ${num(n * cur)} / 2 = ${many((1.26 * n * cur) / 2, "millionth")} of a tesla.` },
        wrong: [
          slip(2 * B, "You counted the field on one side only, as in a coil. Here it is equally strong above and below, and both long sides help.", "one-part-only", `1.26 × ${num(n * cur)} = ${num(1.26 * n * cur)}`),
          slip(0, "The fields above and below point opposite ways. But you also walk opposite ways on the two sides, so they do not cancel in the sum.", "sum-for-field", "Above one way, below the other: together 0"),
          slip(B / n, "You counted one wire for each meter.", "one-part-only", `1.26 × ${num(cur)} / 2 = ${num((1.26 * cur) / 2)}`),
        ],
        typed: { unit: "µT", hint: "By symmetry B runs along the table, one way above and the other way below. On which sides of the rectangle does it help you?" },
        solution: ["By symmetry B runs along the table, across the wires, to one side above them and to the other side below.", `A rectangle that is one meter long catches ${num(n)} × ${num(cur)} = ${num(n * cur)} A.`, "You walk with the field above, and below you walk back, again with the field. So the sum is 2 B × 1 meter.", `2 B = 1.26 × ${num(n * cur)}, so B = ${many((1.26 * n * cur) / 2, "millionth")} of a tesla.`],
        sense: "The height above the table does not matter, as long as the table is wide. It is like the field of a flat sheet of charge.",
        // Wire by wire, 2 cm above the table: each gives 0.2 × I / r, and only the part along the table is left over.
        proof: () => { const h = 0.02; return 2 * area((x) => ((NEAR * n * cur) / Math.hypot(x, h)) * (h / Math.hypot(x, h)), 0, 10, 20000); },
      });
    },
  },
  {
    id: "two-wires", name: "Wires that push each other",
    spot: "Two or more currents run side by side, and the force between them, its direction, or the place where their fields cancel is asked for.",
    teach: [
      "Do it in two steps, and never in one. First only the left wire exists. It fills the space around it with a field that goes in circles, weaker with one over the distance. Then lay the right wire into this field. It knows nothing of the left wire. It feels only the field at its own place, and the push is its current times that field.",
      "So both currents come in, the one as the maker and the other as the feeler: 0.2 millionths of a newton on each meter for one ampere in each, one meter apart. With 100 A in each it is 10,000 times as much, and at 1 cm another 100 times.",
      "The direction is the surprise. Two currents the same way pull together, and two that run opposite ways push apart. It is the reverse of charges, and it has nothing to do with charge, for the wires are neutral.",
      "With three wires, look at one of them and take the others one by one. Each pushes as if the rest were not there, and the pushes add as arrows.",
    ],
    see: {
      demo: { widget: "wiremap" },
      guess: "Choose the two currents that go the same way. Where between the wires is the field zero? Then choose the opposite ways. Is the field between them now stronger or weaker than that of one wire alone? Guess first.",
      saw: "With currents the same way the fields cancel exactly in the middle, and the lines far out go around both wires. With opposite ways the two fields add up between the wires, and far away they nearly cancel. That is why the two cores of a cord lie side by side.",
    },
    plan: [
      "Choose the wire whose push you want. All the others are makers of fields.",
      "Field of a maker at that place: 0.2 millionths × I / r, with r in meters.",
      "Push on each meter: the wire's own current times that field.",
      "Direction: same way together, opposite ways apart.",
      "With several makers, add the pushes as arrows. Then multiply by the length if it is asked for.",
    ],
    say: {
      ask: "Two wires with equal currents pull together. But like things repel each other, don't they?",
      points: ["That rule is about charges, and the wires are neutral", "One wire makes a field that goes around it", "The other current is pushed across that field", "With the right hand twice, the push points toward the first wire"],
      model: "That rule is about charges, and here nothing is charged. For every free electron in a wire there is an atom that has lost one, so plus and minus balance. What acts is the magnetic field. The first wire makes a field that circles around it, and at the second wire this field stands across the current. If I work out the push with my right hand, it points toward the first wire. For opposite currents it points away.",
    },
    step: "One wire feels the field of the other",
    before: { lesson: "electromagnetism", what: "currents that make a magnetic field, and magnetic fields that push on currents" },
    make: (r, level): Made | null => {
      const cm = r.pick([1, 2, 4, 5, 8, 10, 20, 50]), I1 = r.pick([5, 10, 20, 25, 40, 50, 100, 200, 400]), same = r.chance(0.6), I2 = same ? I1 : r.pick([5, 10, 20, 25, 40, 50, 100, 200, 400]), d = cm / 100, F = (2e-7 * I1 * I2) / d;
      if (level === 1) {
        if (r.chance(0.6)) {
          if (F < 1e-5 || F > 10) return null;
          return orChoose(r, {
            question: `Two long straight wires run side by side, ${cm} cm apart. ${I1 === I2 ? `Each carries ${I1} A` : `One carries ${I1} A and the other ${I2} A`}. How strong is the force on each meter of wire, in thousandths of a newton? One ampere in each at one meter gives 2 × 10⁻⁷ N.`,
            right: { value: 1000 * F, why: `2 × 10⁻⁷ × ${I1} × ${I2} / ${d} = ${num(F)} N, which is ${many(1000 * F, "thousandth")}.` },
            wrong: [
              slip((1000 * F * d) / cm, "You put the centimeters in as if they were meters.", "units-slip", `2 × 10⁻⁷ × ${I1} × ${I2} / ${cm} = ${num((F * d) / cm)} N`),
              slip((1000 * F) / d, "You divided by the square of the distance. That is the rule for two small charges. For long wires it is one over the distance.", "wrong-power", `2 × 10⁻⁷ × ${I1} × ${I2} / ${d}² = ${num(F / d)} N`),
              slip((1000 * F) / I2, "Only one of the currents is in there. One wire makes the field, and the other feels it, so both count.", "one-part-only", `2 × 10⁻⁷ × ${I1} / ${d} = ${num(F / I2)}`),
            ],
            typed: { unit: "mN", hint: "The rule is 2 × 10⁻⁷ × I₁ × I₂ / r, with r in meters." },
            solution: [`The first wire makes the field 2 × 10⁻⁷ × ${I1} / ${d} = ${num((2e-7 * I1) / d)} T at the place of the second.`, `The second is pushed with its current times that field: ${I2} × ${num((2e-7 * I1) / d)} = ${num(F)} N on each meter. That is ${many(1000 * F, "thousandth")} of a newton.`],
            sense: F > 0.05 ? "You could feel that. The cables of a power station have to be tied down." : "In the cord of a lamp this force is far too small to notice.",
            proof: () => { const v = 1e-4; return 1000 * ((I2 / v) * v * pieces(I1, d) * 1e-6); },
          });
        }
        const k1 = r.pick([1, 2, 3, 4, 5]), k2 = r.pick([1, 2, 3, 4]), kd = r.pick([1, 0.5, 2, 3]), f = (k1 * k2) / kd, F0 = r.pick([2, 3, 4, 6, 8, 10, 12, 15]);
        const parts = [k1 > 1 && `the first current becomes ${k1} times as strong`, k2 > 1 && `the second current becomes ${k2} times as strong`, kd !== 1 && (kd < 1 ? "the distance is halved" : `the distance becomes ${kd} times as large`)].filter((x) => x !== false);
        if (f === 1 || parts.length < 2) return null;
        return orChoose(r, {
          question: `Two long wires side by side push on each other with ${F0} mN on each meter. Then ${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}. What is the force on each meter now, in mN?`,
          right: { value: F0 * f, why: `The force goes with both currents and with one over the distance: ${F0}${k1 > 1 ? ` × ${k1}` : ""}${k2 > 1 ? ` × ${k2}` : ""}${kd === 0.5 ? " × 2" : kd > 1 ? ` / ${kd}` : ""} = ${num(F0 * f)} mN.` },
          wrong: [
            ...(k1 > 1 && k2 > 1 ? [slip((F0 * (k1 + k2)) / kd, "You added the two factors. Each current multiplies the force.", "wrong-power", `${k1} + ${k2} = ${k1 + k2}`, `${F0} × ${k1 + k2}${kd === 1 ? "" : ` / ${kd}`} = ${num((F0 * (k1 + k2)) / kd)}`)] : []),
            ...(kd !== 1 ? [slip((F0 * k1 * k2) / kd / kd, "You used the square of the distance. For long wires it is one over the distance.", "wrong-power", `${F0} × ${k1 * k2} / ${kd}² = ${num((F0 * k1 * k2) / kd / kd)}`), slip(F0 * k1 * k2 * kd, "The distance went to the wrong side. Closer wires push harder.", "upside-down", `${F0} × ${k1 * k2} × ${kd} = ${num(F0 * k1 * k2 * kd)}`)] : []),
            slip((F0 * Math.max(k1, k2)) / kd, "Only one of the currents was changed in your sum. Both count.", "one-part-only", `${F0} × ${Math.max(k1, k2)}${kd === 1 ? "" : ` / ${kd}`} = ${num((F0 * Math.max(k1, k2)) / kd)}`),
          ],
          typed: { unit: "mN", hint: "The force is a fixed number times I₁ × I₂ / r. Put in each factor once." },
          solution: ["The force on each meter goes as I₁ × I₂ / r.", `The currents bring the factor ${k1} × ${k2} = ${k1 * k2}, and the distance brings ${kd === 0.5 ? "a factor 2, since half the distance is twice the force" : kd === 1 ? "nothing" : `1/${kd}`}.`, `So the force is ${F0} × ${num(f)} = ${num(F0 * f)} mN.`],
          sense: "Double both currents in a cord, and the force is four times as large. In a short circuit it can be 10,000 times.",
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
            question: `Two straight cables are ${L} m long and hang ${cm} cm apart. ${I1 === I2 ? `Both carry ${I1} A` : `They carry ${I1} A and ${I2} A`}, ${opposite ? "one current there and the other back" : "in the same direction"}. What force does each cable feel, and which way? One ampere in each at one meter gives 2 × 10⁻⁷ N on each meter.`,
            right: { text: say(whole, opposite), value: say(whole, opposite), why: `2 × 10⁻⁷ × ${I1} × ${I2} / ${d} × ${L} = ${num(whole)} N. ${opposite ? "Opposite currents push each other apart." : "Currents the same way pull together."}` },
            wrong: [
              { text: say(whole, !opposite), value: say(whole, !opposite), why: opposite ? "The size is right. But currents are not charges: opposite currents push each other apart." : "The size is right. But currents are not charges: currents the same way pull together.", mistake: "like-repels-like" },
              { text: say(F, opposite), value: say(F, opposite), why: `That is the force on one meter. The cables are ${L} m long.`, mistake: "stopped-early", work: [`2 × 10⁻⁷ × ${I1} × ${I2} / ${d} = ${num(F)} N`] },
              { text: say(whole / 100, opposite), value: say(whole / 100, opposite), why: "The distance went in as centimeters. The rule wants meters.", mistake: "units-slip", work: [`2 × 10⁻⁷ × ${I1} × ${I2} / ${cm} × ${L} = ${num(whole / 100)} N`] },
            ],
            solution: [`Field of the first cable at the second: 2 × 10⁻⁷ × ${I1} / ${d} = ${num((2e-7 * I1) / d)} T.`, `Push on each meter of the second: ${I2} × ${num((2e-7 * I1) / d)} = ${num(F)} N.`, `On ${L} m that is ${num(F)} × ${L} = ${num(whole)} N, and the same on the other cable.`, opposite ? "The currents run opposite ways, so the cables push each other apart." : "The currents run the same way, so the cables pull together."],
            sense: `That is the weight of ${whole / g < 1 ? `${many(round((1000 * whole) / g, 2), "gram")}` : `${num(whole / g, 2)} kg`}, spread over ${L} m.`,
            // The right hand twice, as arrows: currents along y, the second wire to the east of the first.
            proof: () => { const first: Arrow = [0, 1, 0], second: Arrow = [0, opposite ? -1 : 1, 0], B = cross(first, [1, 0, 0]), push = cross(second, B)[0] * I2 * L * pieces(I1, d) * 1e-6; return Math.abs(Math.abs(push) / whole - 1) < 0.01 ? say(whole, push > 0) : "another force"; },
          };
        }
        if (kind === 1) {
          const D = r.pick([6, 8, 10, 12, 15, 20, 24, 30]), a = r.pick([1, 2, 3, 4, 5]), b = r.pick([1, 2, 3, 4, 5, 6, 8]), unit = r.pick([1, 2, 5]);
          if (a === b) return null;
          const x = (D * a) / (a + b);
          return orChoose(r, {
            question: `Two long wires lie ${D} cm apart and carry ${a * unit} A and ${b * unit} A in the same direction. Between them there is a line where the magnetic field is zero. How far from the wire with ${a * unit} A does it lie, in centimeters?`,
            right: { value: x, why: `There the two fields are equally strong: ${a * unit} / x = ${b * unit} / (${D} − x). So the distances share the ${D} cm like the currents, ${a * unit} to ${b * unit}: ${num(x)} cm.` },
            wrong: [
              slip(D / 2, "In the middle the fields cancel only when the currents are equal.", "one-part-only", `${D} / 2 = ${num(D / 2)}`),
              slip(D - x, "That is the distance from the other wire. The zero lies closer to the weaker current.", "upside-down", `${D} × ${b * unit} / (${a * unit} + ${b * unit}) = ${num(D - x)}`),
              slip((D * Math.sqrt(a)) / (Math.sqrt(a) + Math.sqrt(b)), "You let the fields fall with the square of the distance, as for two charges. Around long wires they fall as one over the distance.", "wrong-power", `x² / (${D} − x)² = ${a * unit} / ${b * unit}, so x = ${num((D * Math.sqrt(a)) / (Math.sqrt(a) + Math.sqrt(b)))}`),
            ],
            typed: { unit: "cm", hint: "Between the wires the two fields point opposite ways. Where are they equally strong?" },
            solution: ["Between two currents the same way the fields point opposite ways, so they can cancel there.", `They cancel where they are equally strong: 0.2 × ${a * unit} / x = 0.2 × ${b * unit} / (${D} − x).`, `So ${a * unit} × (${D} − x) = ${b * unit} × x, which gives x = ${D} × ${a * unit} / ${(a + b) * unit} = ${num(x)} cm.`],
            sense: `It lies closer to the wire with ${Math.min(a, b) * unit} A. The weaker current can balance the stronger one only close to itself.`,
            proof: () => solve((q) => pieces(a * unit, q / 100) - pieces(b * unit, (D - q) / 100), 0.01 * D, 0.99 * D),
          });
        }
        const grams = r.pick([5, 8, 10, 15, 20, 30, 40]), mm = r.pick([4, 5, 6, 8, 10, 12]), cur = Math.sqrt(((grams / 1000) * g * mm) / 1000 / 2e-7);
        return orChoose(r, {
          question: `Two long level wires hang one above the other, and equal currents run through them in opposite directions. The lower one is fixed. Each meter of the upper wire has a mass of ${grams} g, and it can move up and down. How strong must the current be so that the upper wire floats ${mm} mm above the lower one?`,
          right: { value: cur, why: `The push must carry the weight of a meter: 2 × 10⁻⁷ × I² / ${mm / 1000} = ${grams / 1000} × 9.8. So I² = ${num(cur * cur)}, and I = ${num(cur)} A.` },
          wrong: [
            slip(cur * cur, "That is the square of the current. The same current runs in both wires, so take the root.", "stopped-early", `${num((grams / 1000) * g)} × ${mm / 1000} / 2 × 10⁻⁷ = ${num(cur * cur)}`.replace("/ 2 × 10⁻⁷", "/ (2 × 10⁻⁷)")),
            slip(cur / Math.sqrt(g), "You used the kilograms as if they were newtons. The weight is m g.", "units-slip", `√(${grams / 1000} × ${mm / 1000} / (2 × 10⁻⁷)) = ${num(cur / Math.sqrt(g))}`),
            slip(cur * Math.sqrt(1000), "The distance is given in millimeters. The rule wants meters.", "units-slip", `√(${num((grams / 1000) * g)} × ${mm} / (2 × 10⁻⁷)) = ${num(cur * Math.sqrt(1000))}`),
          ],
          typed: { unit: "A", hint: "Opposite currents push apart. Set the push on one meter equal to the weight of one meter." },
          solution: [`One meter of the upper wire weighs ${grams / 1000} × 9.8 = ${num((grams / 1000) * g)} N.`, `Opposite currents push apart with 2 × 10⁻⁷ × I × I / ${mm / 1000} on each meter.`, `The two are equal: I² = ${num((grams / 1000) * g)} × ${mm / 1000} / (2 × 10⁻⁷) = ${num(cur * cur)}.`, `The root is I = ${num(cur)} A.`],
          sense: "That is a strong current, and a wire so thin gets hot quickly. Magnets that lift trains use many turns instead.",
          proof: () => solve((i) => i * pieces(i, mm / 1000) * 1e-6 - (grams / 1000) * g, 0, 5000),
        });
      }
      if (r.chance(0.5)) {
        const s = r.pick([2, 4, 5, 10]), cur = r.pick([10, 20, 30, 50, 100, 200]), right = r.chance(0.5), one = (2e-7 * cur * cur) / (s / 100), who = right ? "the right one" : "the middle one", ways = r.pick(["same", "middleBack"] as const);
        const pull = (from: number, to: number) => { const dir = ways === "same" ? [1, 1, 1] : [1, -1, 1], gap = from - to; return (Math.sign(gap) * dir[from] * dir[to]) / Math.abs(gap); }, me = right ? 2 : 1, total = [0, 1, 2].filter((i) => i !== me).reduce((sum, i) => sum + pull(i, me), 0) * one, wayOf = (v: number) => (v < 0 ? "to the left" : "to the right"), say = (v: number) => (Math.abs(v) < 1e-12 ? "None, for the two pushes cancel" : `${num(1000 * Math.abs(v))} mN on each meter, ${wayOf(v)}`);
        const plain = -one * (ways === "same" ? 1 : -1), other = (v: number, why: string, mistake: string, ...work: string[]) => ({ text: say(v), value: say(v), why, mistake, ...(work.length > 0 && { work }) });
        return {
          question: `Three long wires lie side by side on a table, ${s} cm from one to the next. Each carries ${cur} A. ${ways === "same" ? "All three currents run the same way" : "The two outer currents run away from you, and the middle one runs toward you"}. What force does ${who} feel? One ampere in each of two wires at one meter gives 2 × 10⁻⁷ N on each meter.`,
          right: { text: say(total), value: say(total), why: right ? `The middle wire is ${s} cm away and gives ${num(1000 * one)} mN. The left one is twice as far away and gives half of that. ${ways === "same" ? "Both pull to the left." : "The middle one pushes to the right, and the left one pulls to the left."}` : `Its two neighbors are equally far away and push equally hard, in opposite directions. They cancel.` },
          wrong: right ? [
            other(plain, "You counted only the wire next to it. The far one pushes too, half as strongly.", "one-part-only", `2 × 10⁻⁷ × ${cur} × ${cur} / ${s / 100} = ${num(one)} N`),
            other(-total, "The direction got turned around. Currents the same way pull together, and opposite ones push apart.", "like-repels-like"),
            other(plain * (ways === "same" ? 1.25 : 0.75), "You gave the far wire a quarter. For long wires twice the distance means half the force.", "wrong-power", ways === "same" ? `1 + ¼ = 1.25` : `1 − ¼ = 0.75`),
          ] : [
            other(one, "You counted only one of the neighbors. The other one pushes just as hard the other way.", "one-part-only", `2 × 10⁻⁷ × ${cur} × ${cur} / ${s / 100} = ${num(one)} N`),
            other(2 * one, "You added the two sizes. The two pushes point opposite ways.", "direction-lost", `2 × ${num(one)} = ${num(2 * one)} N`),
          ],
          solution: right ? [`Look at the right wire alone and take the others one by one. At ${s} cm the push is 2 × 10⁻⁷ × ${cur} × ${cur} / ${s / 100} = ${num(one)} N, or ${num(1000 * one)} mN.`, `The middle wire is ${s} cm away and ${ways === "same" ? "runs the same way, so it pulls the right one to the left" : "runs the other way, so it pushes the right one to the right"}: ${num(1000 * one)} mN.`, `The left wire is ${2 * s} cm away and runs the same way. It pulls to the left with half as much: ${num(500 * one)} mN.`, `Together ${num(1000 * one)} ${ways === "same" ? "+" : "−"} ${num(500 * one)} = ${num(1000 * Math.abs(total))} mN, ${wayOf(total)}.`] : ["Look at the middle wire alone and take the others one by one.", `Each neighbor is ${s} cm away and acts on it with ${num(1000 * one)} mN on each meter.`, `Both ${ways === "same" ? "pull it toward themselves" : "push it away from themselves"}, one to the left and the other to the right.`, "The two are equal and opposite, so nothing is left."],
          sense: right ? "The outer wires feel something, and the middle one feels nothing. Check that the three pushes add up to zero, as they must." : "But if it moves a little to one side, the balance is gone.",
          proof: () => { const dir = ways === "same" ? [1, 1, 1] : [1, -1, 1]; let sum = 0; for (let i = 0; i < 3; i++) if (i !== me) { const far = me - i, up = dir[i] * Math.sign(far) * pieces(cur, (Math.abs(far) * s) / 100) * 1e-6; sum += -dir[me] * cur * up; } return Math.abs(sum - total) < 0.01 * one ? say(total) : "another force"; },
        };
      }
      const L = r.pick([2, 3, 4, 5, 6]), usual = r.pick([200, 300, 400, 500, 600]), k = r.pick([20, 30, 40, 50, 60]), gap = r.pick([5, 6, 8, 10, 12, 15, 20]), F1 = (2e-7 * usual * usual * L) / (gap / 100), big = F1 * k * k;
      if (big > 60000) return null;
      return orChoose(r, {
        question: `In a power station two copper bars run side by side, ${gap} cm apart, one there and one back. In normal use they carry ${usual} A. In a short circuit the current is ${k} times as strong for a moment. The bars are held at every ${L} m. What force must one holder stand then, in newtons?`,
        right: { value: big, why: `Both currents are ${k} times as strong, so the force is ${k} × ${k} = ${num(k * k)} times the usual ${num(F1)} N: ${num(big)} N.` },
        wrong: [
          slip(F1 * k, "You multiplied by the factor once. But the current is stronger in both bars, and both count.", "wrong-power", `${num(F1)} × ${k} = ${num(F1 * k)}`),
          slip(F1, "That is the force in normal use.", "stopped-early", `2 × 10⁻⁷ × ${usual}² / ${gap / 100} × ${L} = ${num(F1)}`),
          slip(big / L, `That is the force on one meter. Each holder carries ${L} m of the bar.`, "stopped-early", `${num(big, 4)} / ${L} = ${num(big / L)}`),
          slip(big / 100, "The distance went in as centimeters. The rule wants meters.", "units-slip", `2 × 10⁻⁷ × ${num(usual * k)}² / ${gap} × ${L} = ${num(big / 100)}`),
        ],
        typed: { unit: "N", hint: "The force goes with the product of the two currents. What happens to that product?" },
        solution: [`In the short circuit each bar carries ${k} × ${usual} = ${num(k * usual)} A.`, `The force on each meter is 2 × 10⁻⁷ × ${num(k * usual)} × ${num(k * usual)} / ${gap / 100} = ${num(big / L, 4)} N.`, `One holder carries ${L} m: ${num(big / L, 4)} × ${L} = ${num(big)} N. The bars are pushed apart, for the currents run opposite ways.`],
        sense: `That is the weight of ${num(big / g, 2)} kg, and in normal use it is ${num(F1, 2)} N. So the holders are built for the accident and not for the day.`,
        proof: () => usual * k * L * pieces(usual * k, gap / 100) * 1e-6,
      });
    },
  },
  {
    id: "the-rider", name: "The wire, seen by a rider",
    spot: "Somebody moves along a wire with a current, or a charge does. How many atoms and electrons are on a meter for the rider, and what pulls the charge?",
    teach: [
      "Two columns of cars stand and drive on a road. The parked ones stand 10 m apart, and those that drive also have 10 m between them, as you see it from the roadside. So there are equally many of both on every kilometer. Now jump into one of the driving cars. For you the parked cars rush past, and rushing things are shortened, with their gaps. They come more closely. The cars beside you stand still for you, so their row is no longer shortened. They are farther apart.",
      "A wire is such a road. The parked cars are the atoms, plus. The driving ones are the electrons, minus. For somebody beside the wire they balance. For a rider who goes with the electrons there are more atoms on each meter than electrons. The wire is positive, and it pulls a negative charge with a plain electric force.",
      "The person beside the wire sees no charge on it. But this person sees the charge move, and a magnetic field, and so a push q v B toward the wire. Two stories, and one event: the charge comes closer.",
      "Ride against the electrons, and it is the other way around. Now the electrons rush past even faster than the atoms. They are squeezed more, and the wire looks negative.",
    ],
    see: {
      demo: { plot: "wiredensity" },
      guess: "Let the electrons run at 0.6 of the speed of light. If you ride along with them, how large is the net charge on a meter, compared with the atoms alone at rest? Is it 0.6, or 0.36, or something else? Set the slider to 0.6, guess, and look.",
      saw: "It is 0.45. That is 0.36, the square of 0.6, divided by the shrinking factor 0.8. At rest the two rows match exactly and the net charge is zero. It grows steadily with your own speed, for the atoms get closer and closer.",
    },
    plan: [
      "Choose one person, and write down how fast each row runs for this person.",
      "A row that runs past is squeezed: more of it on each meter, by one over the shrinking factor.",
      "The spacing that the person beside the wire sees for the electrons is squeezed already. At rest they are farther apart.",
      "Plus row minus minus row gives the net charge on a meter.",
      "For the rider the charge is at rest, so only an electric force can act. It must lead to the same event.",
    ],
    say: {
      ask: "The wire is neutral. How can it be charged for somebody who only moves?",
      points: ["Neutral means equally many plus and minus on each meter", "How many fit on a meter depends on how fast the row runs past", "The two rows run at different speeds for the rider", "No charge is made: the wire back is charged the other way"],
      model: "Neutral means that there are as many electrons as atoms on every meter. But a row that runs past is shortened, so more of it fits on a meter. For a rider who goes with the electrons the atoms run past and are squeezed, and the electrons stand still and are not. So there are more atoms than electrons on a meter. No charge was made. In the wire that leads back it is just the other way around.",
    },
    step: "Count the two rows",
    before: { lesson: "special-relativity", what: "why moving things are shortened along their motion, and by how much" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        if (r.chance(0.3)) {
          const rider = r.chance(0.5), thing = r.pick(["An electron in a vacuum", "A negatively charged drop", "A negative ion"]);
          const right = rider ? "An electric one, for the wire is charged" : "A magnetic one: q v × B, because the charge moves";
          return {
            question: `${thing} runs along beside a wire with a current, just as fast as the electrons in it, and comes closer and closer to the wire. ${rider ? `${who} rides along with it` : `${who} stands beside the wire`}. What force does ${who} find?`,
            right: { text: right, value: right, why: rider ? "For the rider the charge is at rest, so v × B is zero. But the atoms rush past and are squeezed, so the wire is positive." : "For the person at rest the wire is neutral, so there is no electric force. The charge moves through the magnetic field of the current." },
            wrong: [
              { text: rider ? "A magnetic one: q v × B, as for everybody" : "An electric one, for the wire is charged", value: "swap", why: rider ? "The v in that rule is the speed that the rider finds, and for the rider the charge does not move." : "That is what the rider finds. For a person at rest there are equally many atoms and electrons on each meter.", mistake: "views-mixed" },
              { text: rider ? "None, for the wire is neutral" : "None, for the charge and the electrons stand still beside each other", value: "none", why: "All people agree that the charge comes closer to the wire. So everybody must find some force.", mistake: "views-mixed" },
            ],
            solution: [rider ? "Stay with the rider. For the rider the charge is at rest, so a magnetic field does nothing to it." : "Stay with the person at rest. For this person the wire is neutral, so there is no electric field.", rider ? "The atoms rush past, their row is squeezed, and the wire has more plus than minus. It pulls the negative charge with an electric force." : "But the charge moves, and the current makes a magnetic field. So the force is q v × B, and it points to the wire."],
            sense: "Both people see the charge arrive at the wire. Only the name of the force is different.",
            // Work out both parts of the force for this person, from the counts and from the current.
            proof: () => { const v = 0.6, u = rider ? v : 0, net = onAMeter(10, 0, u) - onAMeter(10, v, u), speed = rider ? 0 : v; return Math.abs(net) > 0.01 && speed === 0 ? "An electric one, for the wire is charged" : Math.abs(net) < 0.01 && speed > 0 ? "A magnetic one: q v × B, because the charge moves" : "both"; },
          };
        }
        const [v, s] = r.pick(SPEEDS), n = r.pick({ 0.6: [10, 20, 40, 60, 80, 100, 200], 0.8: [12, 15, 30, 60, 90, 120], 0.28: [24, 48, 72, 96, 120], 0.96: [7, 14, 28, 35, 42] }[v]), ask = r.pick(["atoms", "electrons", "net"] as const), atoms = n / s, electrons = n * s, right = ask === "atoms" ? atoms : ask === "electrons" ? electrons : atoms - electrons;
        return orChoose(r, {
          question: `In a thought experiment the electrons of a wire drift at ${v} of the speed of light, where the shrinking factor is ${s}. For a person beside the wire there are ${n} atoms and ${n} electrons on each meter. ${who} rides along with the electrons. ${ask === "net" ? "By how many does the number of plus charges on each meter exceed the number of electrons, for" : `How many ${ask} are on each meter for`} ${who}?`,
          right: { value: right, why: ask === "atoms" ? `For the rider the atoms rush past at ${v}, so their row is squeezed: ${n} / ${s} = ${num(atoms)}.` : ask === "electrons" ? `For the rider the electrons stand still, so their row is not squeezed any more: ${n} × ${s} = ${num(electrons)}.` : `Atoms ${n} / ${s} = ${num(atoms)}, electrons ${n} × ${s} = ${num(electrons)}. The difference is ${num(right)}.` },
          wrong: ask === "net" ? [
            slip(atoms - n, "You squeezed the atoms and left the electrons as they were. For the rider they stand still, and at rest their row is wider.", "one-part-only", `${num(atoms)} − ${n} = ${num(atoms - n)}`),
            slip(atoms + electrons, "The electrons are minus charges, so they have to be taken away.", "direction-lost", `${num(atoms)} + ${num(electrons)} = ${num(atoms + electrons)}`),
            slip(0, "The wire is neutral for the person beside it. For the rider the two rows run at other speeds.", "views-mixed", `${n} − ${n} = 0`),
          ] : [
            slip(ask === "atoms" ? electrons : atoms, ask === "atoms" ? "The atoms rush past the rider. A row that rushes past is squeezed, so more of it fits on a meter, not less." : "You squeezed the electrons once more. For the rider they stand still. The row that the person at rest saw was the squeezed one.", ask === "atoms" ? "upside-down" : "views-mixed", ask === "atoms" ? `${n} × ${s} = ${num(electrons)}` : `${n} / ${s} = ${num(atoms)}`),
            slip(n, "That is what the person beside the wire counts. The rider sees the rows run at other speeds.", "views-mixed", `Still ${n}`),
            slip(ask === "atoms" ? n * (1 + v) : n * (1 - v), "You used the speed itself. The squeezing goes with the shrinking factor, √(1 − v²/c²).", "wrong-power", ask === "atoms" ? `${n} × (1 + ${v}) = ${num(n * (1 + v))}` : `${n} × (1 − ${v}) = ${num(n * (1 - v))}`),
          ],
          typed: { unit: "", hint: ask === "atoms" ? "For the rider the atoms are the ones that rush past. Is their row longer or shorter then?" : "For the rider the electrons stand still. Was the row that the person beside the wire saw at rest, or squeezed?" },
          solution: [...(ask === "electrons" ? [] : [`For the rider the atoms run past at ${v}. Their row is squeezed by ${s}, so ${n} / ${s} = ${num(atoms)} of them are on a meter.`]), ...(ask === "atoms" ? ["The more closely a row is packed, the more of it is on a meter. So divide by the factor, which is less than 1."] : ["For the rider the electrons are at rest. The person beside the wire saw them run, so that person saw the row already squeezed.", `At rest it is wider, and only ${n} × ${s} = ${num(electrons)} of them are on a meter.`]), ...(ask === "net" ? [`${num(atoms)} − ${num(electrons)} = ${num(right)}. The wire is positive for the rider.`] : [])],
          sense: ask === "net" ? "So the wire pulls the negative rider, with an electric force. That is what the person at rest calls magnetic." : `More atoms than ${n} and fewer electrons than ${n}: so the wire is positive for the rider.`,
          proof: () => (ask === "atoms" ? onAMeter(n, 0, v) : ask === "electrons" ? onAMeter(n, v, v) : onAMeter(n, 0, v) - onAMeter(n, v, v)),
        });
      }
      if (level === 2) {
        if (r.chance(0.55)) {
          const minus = r.chance(0.6), along = r.chance(0.5), u = r.pick([0.3, 0.4, 0.5, 0.6, 0.7]), v = r.pick([0.4, 0.5, 0.6]), thing = minus ? r.pick(["A negative ion", "An electron", "A drop with a negative charge"]) : r.pick(["A positive ion", "A proton", "A drop with a positive charge"]);
          const pulled = minus === along, wire = along ? "positive" : "negative", say = (a: boolean, b: string) => `It is ${a ? "pulled in" : "pushed away"}, because the rider finds a ${b} wire`;
          const right = say(pulled, wire);
          return {
            question: `The electrons of a wire drift to the right. For a person beside it the wire is neutral. ${thing} runs along the wire to the ${along ? "right, the same way as the electrons" : "left, against the electrons"}. What happens to it, and how does a rider on it explain that?`,
            right: { text: right, value: right, why: along ? "The rider runs with the electrons, so they pass more slowly than the atoms do. The atoms are squeezed more, and plus wins." : "The electrons come toward the rider and pass faster than the atoms do. They are squeezed more, and minus wins." },
            wrong: [
              { text: say(!pulled, along ? "negative" : "positive"), value: "turned", why: along ? "Which row passes the rider faster? The electrons run the same way as the rider, so the atoms do." : "Which row passes the rider faster? The electrons run toward the rider, so they do.", mistake: "direction-lost" },
              { text: "Nothing, because the wire is neutral", value: "neutral", why: "It is neutral for somebody at rest. For the rider the two rows pass at different speeds, so they are squeezed differently.", mistake: "views-mixed" },
              { text: say(!pulled, wire), value: "sign", why: `The rider does find a ${wire} wire. But ${minus ? "a negative" : "a positive"} charge is ${pulled ? "pulled" : "pushed away"} by it.`, mistake: "direction-lost" },
            ],
            solution: [`For the rider the atoms pass at the rider's own speed. The electrons, which run ${along ? "the same way, pass more slowly" : "toward the rider, pass faster"}.`, `The row that passes faster is squeezed more. Here that is the row of ${along ? "atoms, so the wire is positive" : "electrons, so the wire is negative"}.`, `The charge is ${minus ? "negative" : "positive"}, so it is ${pulled ? "pulled to the wire" : "pushed away from the wire"}.`, `Check with currents. The moving charge is a small current ${pulled ? "the same way as" : "opposite to"} that of the wire, and such currents ${pulled ? "pull together" : "push apart"}.`],
            sense: "The magnetic story and the electric story end in the same way. If they do not, one step has gone wrong.",
            proof: () => { const speed = along ? u : -u, net = onAMeter(10, 0, speed) - onAMeter(10, v, speed), push = net * (minus ? -1 : 1); return say(push < 0, net > 0 ? "positive" : "negative"); },
          };
        }
        const [v, s] = r.pick(SPEEDS), F = r.pick([1.2, 2.4, 3, 3.6, 4.8, 6, 7.2, 8.4, 9.6, 12]), time = r.chance(0.4), t = r.pick([2, 3, 4, 5, 10, 20, 25]), right = time ? t * s : F / s;
        return orChoose(r, {
          question: `A charge runs along a wire at ${v} of the speed of light, where the shrinking factor is ${s}. ${time ? `A person beside the wire sees that it takes ${t} billionths of a second until it hits the wire. How long does that take for a rider on the charge, in billionths of a second?` : `A person beside the wire finds that it is pulled to the wire with ${num(F)} billionths of a newton, a magnetic force. How strong is the electric force that a rider on the charge finds, in billionths of a newton?`}`,
          right: { value: right, why: time ? `The clock that rides along shows less time, by the shrinking factor: ${t} × ${s} = ${num(right)}.` : `Both agree on the momentum to the side, force × time. The rider's clock shows less time by ${s}, so the force is larger by 1/${s}: ${num(F)} / ${s} = ${num(right)}.` },
          wrong: [
            slip(time ? t / s : F * s, time ? "The clock that rides along shows less time, not more." : "The rider has less time for the same momentum. So the force must be larger, not smaller.", "upside-down", time ? `${t} / ${s} = ${num(t / s)}` : `${num(F)} × ${s} = ${num(F * s)}`),
            slip(time ? t : F, time ? "The two people do not share one clock. What they agree on is that the charge hits the wire." : "The two people need not find the same force. They agree on the momentum that is collected in the end.", "views-mixed", time ? `Still ${t}` : `Still ${num(F)}`),
            slip(time ? t * s * s : F / s / s, "The shrinking factor comes in only once here.", "wrong-power", time ? `${t} × ${s}² = ${num(t * s * s)}` : `${num(F)} / ${s}² = ${num(F / s / s)}`),
          ],
          typed: { unit: time ? "ns" : "nN", hint: time ? "Which of the two clocks is present at the start and at the end? It shows the shorter time." : "Force × time must be the same for both. Whose time is shorter?" },
          solution: time ? ["The clock on the charge is there when the trip begins and when it ends.", "A clock that runs past us goes more slowly, so it shows less time.", `By the shrinking factor: ${t} × ${s} = ${num(right)} billionths of a second.`] : ["The momentum to the side is the same for both people, for widths and what goes across the motion are not changed.", `Momentum is force times time, and the rider's clock shows only ${s} of the time.`, `So the rider's force is 1/${s} times as large: ${num(F)} / ${s} = ${num(right)} billionths of a newton.`],
          sense: time ? "In that shorter time a larger force brings the charge just as far to the side." : `Force times time: ${num(right)} × ${s} = ${num(F)}, just as for the person beside the wire.`,
          // The electric pull from the counted rows against the magnetic pull of the current, for the charge at the electrons' speed.
          proof: () => { const net = onAMeter(1, 0, v) - onAMeter(1, v, v), magnetic = v * v, ratio = net / magnetic; return time ? t / ratio : F * ratio; },
        });
      }
      if (r.chance(0.6)) {
        const [u0, v, n0] = r.pick([[0.8, 0.6, 15], [0.6, 0.8, 20], [0.6, 0.5, 20], [0.8, 0.5, 15], [0.8, 0.25, 15], [0.6, 0.2, 20], [0.6, 0.4, 20], [0.8, 0.4, 15], [0.8, 0.2, 15]] as const), n = n0 * r.pick([1, 2, 4]), back = r.chance(0.35), u = back ? -u0 : u0, s = u0 === 0.8 ? 0.6 : 0.8, atoms = n / s, w = (v - u) / (1 - u * v), electrons = (n * (1 - u * v)) / s, net = atoms - electrons, ask = r.chance(0.5) ? "electrons" : "net", right = ask === "net" ? net : electrons, wrongSpeed = (n * Math.sqrt(1 - v * v)) / Math.sqrt(Math.max(0.01, 1 - (v - u) ** 2));
        const bracket = back ? `(1 + ${u0} × ${v})` : `(1 − ${u0} × ${v})`, less = (e: number) => (ask === "net" ? [`${num(atoms)} − ${num(e)} = ${num(atoms - e)}`] : []);
        return orChoose(r, {
          question: `For a person beside a wire there are ${n} atoms and ${n} electrons on each meter, and the electrons drift to the right at ${v} of the speed of light. ${who} rides along the wire to the ${back ? "left" : "right"} at ${u0} of the speed of light, where the shrinking factor is ${s}. ${ask === "net" ? "What is the net charge on each meter, atoms minus electrons, for" : "How many electrons are on each meter for"} ${who}?`,
          right: { value: right, why: `Atoms: ${n} / ${s} = ${num(atoms)}. Electrons: ${n} × ${bracket} / ${s} = ${num(electrons)}.${ask === "net" ? ` The difference is ${num(net)}.` : ""}` },
          wrong: [
            ...(Math.abs(v - u) < 0.99 ? [slip(ask === "net" ? atoms - wrongSpeed : wrongSpeed, "You took the difference of the two speeds as plain numbers. That is what the person beside the wire finds. For the rider it has to be divided by 1 − u v.", "views-mixed", `At the speed ${num(Math.abs(v - u))} there would be ${num(wrongSpeed)} electrons`, ...less(wrongSpeed))] : []),
            slip(ask === "net" ? atoms - n * s : n * s, "You counted the electrons as if they stood still for this rider. That is so only for a rider with just their speed.", "one-part-only", `${n} × ${s} = ${num(n * s)} electrons`, ...less(n * s)),
            slip(ask === "net" ? atoms - n : n, "That is the row of electrons as the person beside the wire sees it.", "views-mixed", `Still ${n} electrons`, ...less(n)),
            ...(ask === "net" ? [slip(-net, `The sign got turned around. ${back ? "The electrons pass faster than the atoms, so minus wins." : "The atoms pass faster than the electrons, so plus wins."}`, "direction-lost", `${num(electrons)} − ${num(atoms)} = ${num(-net)}`)] : [slip(atoms, "Those are the atoms. The electrons run too, so they pass the rider at another speed.", "one-part-only", `${n} / ${s} = ${num(atoms)}`)]),
          ],
          typed: { unit: "", hint: `The electrons have ${n} √(1 − v²) on a meter at rest. For the rider they pass at w = (v − u) / (1 − u v).` },
          solution: [`The atoms pass at ${u0}, so there are ${n} / ${s} = ${num(atoms)} on a meter.`, `The electrons pass at w = (v − u) / (1 − u v) = ${num(v - u)} / ${num(1 - u * v)} = ${num(w)}.`, `At rest their row has ${n} × ${num(Math.sqrt(1 - v * v))} = ${num(n * Math.sqrt(1 - v * v), 4)} on a meter. At this speed it is squeezed by ${num(Math.sqrt(1 - w * w), 4)}, which gives ${num(electrons)}.`, `The short way: ${n} × ${bracket} / ${s} = ${num(electrons)}.`, ...(ask === "net" ? [`Net: ${num(atoms)} − ${num(electrons)} = ${num(net)} on each meter.`] : [])],
          sense: `The net charge must be ${n} × u × v / ${s} = ${num(net)}, ${back ? "negative, for this rider goes against the electrons" : "positive, for this rider goes the same way as the electrons"}.`,
          proof: () => (ask === "net" ? onAMeter(n, 0, u) - onAMeter(n, v, u) : onAMeter(n, v, u)),
        });
      }
      const drift = r.pick([0.1, 0.12, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), A = r.pick([0.75, 1, 1.5, 2.5, 4]), lambda = 13600 * A, vm = drift / 1000, share = (vm / 3e8) ** 2, net = lambda * share, small = net * 1e20;
      return orChoose(r, {
        question: `In a real copper wire the electrons drift at ${drift} mm/s, and the free electrons on each meter carry ${num(lambda)} coulombs. ${who} rides along with them. At so small a speed the net charge that ${who} finds on each meter is the charge of one row times v²/c². How much is that, in units of 10⁻²⁰ coulombs? Take c = 3 × 10⁸ m/s.`,
        right: { value: small, why: `v/c = ${num(vm)} / (3 × 10⁸) = ${num(vm / 3e8)}. Its square is ${num(share)}, and times ${num(lambda)} that is ${num(net)} C, or ${num(small)} in units of 10⁻²⁰ C.` },
        wrong: [
          slip(small * 1e6, "The drift is given in millimeters per second, and c in meters per second.", "units-slip", `(${drift} / (3 × 10⁸))² × ${num(lambda)} = ${num(net * 1e6)} C, or ${num(small * 1e6)} units`),
          slip((small * 3e8) / vm, "You did not square v/c. The squeezing √(1 − v²/c²) goes with the square of the speed.", "wrong-power", `${num(lambda)} × ${num(vm / 3e8)} = ${num((lambda * vm) / 3e8)} C, or ${num((small * 3e8) / vm)} units`),
        ],
        typed: { unit: "× 10⁻²⁰ C", hint: "Turn the drift into meters per second. Then the share is (v/c)², and it is taken from an enormous charge." },
        solution: [`The drift is ${drift} mm/s = ${num(vm)} m/s.`, `v/c = ${num(vm)} / (3 × 10⁸) = ${num(vm / 3e8, 4)}, and the square of it is ${num(share, 4)}.`, `The two rows differ by this share: ${num(lambda)} × ${num(share, 4)} = ${num(net)} C on each meter. In units of 10⁻²⁰ C that is ${num(small)}.`],
        sense: "The charge of a single electron is 16 of these units. So little is out of balance, and still it is the whole magnetic force of the wire. The balance in matter must be good beyond belief.",
        // From the magnetic side: the push q v B of the current, and the charge on a line that would pull as hard.
        proof: () => { const B = 2e-7 * lambda * vm, E = vm * B; return E * 2 * Math.PI * 8.854e-12 * 1e20; },
      }, 0);
    },
  },
  {
    id: "charge-and-density", name: "The charge stays, the density changes", concept: true,
    spot: "Something charged moves, and its total charge, the charge in each cubic meter or its current density is asked for. Or ρ and j are to be found for another person.",
    teach: [
      "Ten people stand in an elevator. Now the elevator is squeezed to half its size, and it feels crowded. There are still ten people. How many there are, and how crowded it is, are two different questions. Only the second one depends on the room.",
      "Charge is like the number of people. Everybody who counts it finds the same, at rest or in motion. But the room it takes up is shortened along the motion. So for you a cloud of charge that flies past has more charge in each cubic meter: ρ = ρ₀ / s, with s for the shrinking factor.",
      "A moving cloud is also a current, j = ρ u. So one and the same cloud has only a density for the one who flies with it, and a density and a current for you. With c = 1 the three numbers fit like energy, momentum and mass: 4 at rest becomes 5 and 3, and 25 − 9 is 16.",
      "So ρ and j change into each other when you begin to move, as time and distance do: new ρ = (ρ − v j) / s and new j = (j − v ρ) / s, again with c = 1. A neutral wire has ρ = 0 but a j. For a rider the piece v j is left, and the wire is charged.",
    ],
    plan: [
      "Ask which one is meant: the charge itself, or the charge in each meter or cubic meter.",
      "The charge itself is the same for everyone. Nothing has to be calculated.",
      "For a density at rest, divide by the shrinking factor. The current density is ρ times the speed.",
      "For another person use new ρ = (ρ − v j/c²) / s and new j = (j − v ρ) / s, with v along j.",
      "Check with ρ² − j²: with c = 1 it is the same for everyone.",
    ],
    say: {
      ask: "If a moving row of electrons gets denser, why does an atom with fast electrons not become charged?",
      points: ["Denser means more on each meter, and not more in all", "The charge of each electron is the same at any speed", "An atom has as many electrons as protons, whatever they do", "Tests show it: matter stays neutral when it is heated"],
      model: "Getting denser only means that the same electrons take up less room for me. Their number is the same, and each of them has the same charge as before. In an atom I count all the electrons, and there are as many as there are protons. How fast they run changes nothing about the count. If it did, every hot piece of metal would be charged.",
    },
    see: {
      demo: { plot: "wiredensity" },
      guess: "Look only at the curve of the atoms. They sit still in the wire, so when you fly along it they are a row of charge that rushes past you. How much more charge will you find on a meter at 0.6 of the speed of light, and how much at 0.8? Guess, then go along the curve.",
      saw: "It is 1.25 times as much at 0.6 and 1.67 times at 0.8, which is one divided by the shrinking factors 0.8 and 0.6. At 0.3 it is only 1.05. No atom was added at any speed. The same atoms take up less room.",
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
          question: `${cloud} carries ${Q} nC in all, for somebody who flies with it. Now it flies past ${who} at ${u} of the speed of light, where the shrinking factor is ${s}. How much charge does ${who} find in the whole cloud, in nC?`,
          right: { value: Q, why: "Charge is the same for everybody. Only the room that it takes up is shortened." },
          wrong: [
            slip(Q / s, "That factor belongs to the density. There is more charge in each cubic meter, but the cloud has fewer cubic meters.", "speed-changes-charge", `${Q} / ${s} = ${num(Q / s)}`),
            slip(Q * s, "The cloud gets shorter, but no charge falls out of it.", "speed-changes-charge", `${Q} × ${s} = ${num(Q * s)}`),
          ],
          typed: { unit: "nC", hint: "Is the question about the charge itself, or about the charge in each cubic meter?" },
          solution: ["The question is about the charge itself, all of it together.", `Every person counts the same number of particles, and each particle has the same charge at any speed. So it is ${Q} nC.`],
          sense: `The density is another matter. In each cubic meter ${who} finds ${num(1 / s)} times as much as somebody who flies along.`,
          // More on each meter, on fewer meters: a cloud one meter long, counted and measured by the one it flies past.
          proof: () => onAMeter(Q, 0, u) * Math.sqrt(1 - u * u),
        } : {
          question: `${cloud} has a density of ${rest} nC in each cubic meter, for somebody who flies with it. It flies past ${who} at ${u} of the speed of light, where the shrinking factor is ${s}. What density does ${who} find, in nC for each cubic meter?`,
          right: { value: dense, why: `The same charge sits in a box that is shorter by ${s}: ${rest} / ${s} = ${num(dense)}.` },
          wrong: [
            slip(rest * s, "The box gets shorter, so there is more in each cubic meter, not less.", "upside-down", `${rest} × ${s} = ${num(rest * s)}`),
            slip(rest, "The charge is the same for everybody. But the room that it takes up is not, and so the density is not.", "views-mixed", `Still ${rest}`),
            slip(rest / s ** 3, "Only the length along the motion is shortened. Width and height stay.", "wrong-power", `${rest} / ${s}³ = ${num(rest / s ** 3)}`),
          ],
          typed: { unit: "nC/m³", hint: `One side of each box is shortened to ${s} of its length. What does that do to the charge in a cubic meter?` },
          solution: [`A box of the cloud that is one cubic meter for somebody who flies along has only ${s} cubic meters for ${who}. It is shorter along its motion.`, `The same ${rest} nC sit in it, so there are ${rest} / ${s} = ${num(dense)} nC in each cubic meter.`],
          sense: "No charge was added. There is only less room for it.",
          proof: () => onAMeter(rest, 0, u),
        });
      }
      if (level === 2) {
        if (r.chance(0.4)) return densityCases(r, 2);
        const kind = r.int(0, 2);
        return orChoose(r, kind === 0 ? {
          question: `${cloud} has the density ${rest} for somebody who flies with it. It flies past ${who} at ${u} of the speed of light, where the shrinking factor is ${s}. How large is its current density for ${who}, when speeds are counted as shares of c?`,
          right: { value: flow, why: `For ${who} the density is ${rest} / ${s} = ${num(dense)}, and it moves at ${u}: ${num(dense)} × ${u} = ${num(flow)}.` },
          wrong: [
            slip(rest * u, `You used the density at rest. For ${who} the cloud is denser.`, "views-mixed", `${rest} × ${u} = ${num(rest * u)}`),
            slip(dense, "That is the density. Times the speed it gives the current density.", "stopped-early", `${rest} / ${s} = ${num(dense)}`),
            slip(rest * s * u, "The density grows when the cloud is shortened. Divide by the factor.", "upside-down", `${rest} × ${s} × ${u} = ${num(rest * s * u)}`),
          ],
          typed: { unit: "", hint: `First the density that ${who} finds. Then j = ρ u.` },
          solution: [`Every box of the cloud is shorter for ${who} by the factor ${s}, so the density is ${rest} / ${s} = ${num(dense)}.`, "A current density is the charge that crosses a square meter in a second. That is density times speed.", `j = ${num(dense)} × ${u} = ${num(flow)}.`],
          sense: `${rest}, ${num(dense)} and ${num(flow)} fit together like mass, energy and momentum: ${num(dense)}² − ${num(flow)}² = ${rest}².`,
          proof: () => { const n = onAMeter(rest, 0, u); return area(() => n, 0, u, 100); },
        } : kind === 1 ? {
          question: `${cloud} flies past ${who}, who measures a density of ${num(dense)} and a current density of ${num(flow)}, with speeds counted as shares of c. What density would somebody find who flies with the cloud?`,
          right: { value: rest, why: `The speed is j / ρ = ${num(flow)} / ${num(dense)} = ${u}, with the factor ${s}. At rest the cloud is longer, so its density is ${num(dense)} × ${s} = ${num(rest)}.` },
          wrong: [
            slip(dense / s, "At rest nothing is squeezed, so the density must be smaller.", "upside-down", `${num(dense)} / ${s} = ${num(dense / s)}`),
            slip(dense - flow, "You took the plain difference. It is the squares that count: ρ² − j².", "wrong-power", `${num(dense)} − ${num(flow)} = ${num(dense - flow)}`),
            slip(dense, "That is the squeezed cloud. Somebody who flies along finds it longer.", "views-mixed", `Still ${num(dense)}`),
          ],
          typed: { unit: "", hint: "The current density is density times speed. So how fast is the cloud, and what is the shrinking factor?" },
          solution: [`j = ρ u, so u = ${num(flow)} / ${num(dense)} = ${u} of the speed of light.`, `The shrinking factor is √(1 − ${u}²) = ${s}.`, `Somebody who flies along finds the cloud at rest and longer, so it is thinner: ${num(dense)} × ${s} = ${num(rest)}.`],
          sense: `The quick way: √(${num(dense)}² − ${num(flow)}²) = ${num(rest)}, as the mass comes from energy and momentum.`,
          proof: () => solve((q) => onAMeter(q, 0, flow / dense) - dense, 0, 10 * dense),
        } : {
          question: `A cloud of charge is ${num(rest / 2)} m long for somebody who flies with it. It flies past ${who} at ${u} of the speed of light, where the shrinking factor is ${s}. How long is it for ${who}, in meters?`,
          right: { value: (rest / 2) * s, why: `Moving things are shortened along their motion: ${num(rest / 2)} × ${s} = ${num((rest / 2) * s)} m. The charge in it stays the same.` },
          wrong: [
            slip(rest / 2 / s, "That would make it longer. It is the density that is divided by the factor, because the length is multiplied by it.", "upside-down", `${num(rest / 2)} / ${s} = ${num(rest / 2 / s)}`),
            slip(rest / 2, "Lengths along the motion are not the same for everybody. The charge is.", "views-mixed", `Still ${num(rest / 2)}`),
            slip((rest / 2) * (1 - u), "You used the speed itself. The factor is √(1 − u²).", "wrong-power", `${num(rest / 2)} × (1 − ${u}) = ${num((rest / 2) * (1 - u))}`),
          ],
          typed: { unit: "m", hint: "A moving thing is shortened along its motion by the shrinking factor." },
          solution: [`For ${who} the cloud moves, and moving things are shortened along their motion.`, `${num(rest / 2)} × ${s} = ${num((rest / 2) * s)} m.`, `All of its charge is still in it, so there is ${num(1 / s)} times as much on each meter.`],
          sense: "Length times density gives the whole charge, and that comes out the same for both people.",
          proof: () => (rest / 2) * (1000 / onAMeter(1000, 0, u)),
        });
      }
      if (r.chance(0.35)) return densityCases(r, 3);
      const neutral = r.chance(0.5), rho = neutral ? 0 : r.pick([2, 3, 4, 5, 6, 8, 10]), j = r.sign() * r.pick([1, 2, 3, 4, 5, 6, 8, 10]), newRho = (rho - u * j) / s, newJ = (j - u * rho) / s, askJ = r.chance(0.35), right = askJ ? newJ : newRho;
      if (Math.abs(right) < 0.05 || (!neutral && Math.abs(j) > rho * 3)) return null;
      const sg = (x: number) => (x < 0 ? `(−${num(-x)})` : num(x));
      return orChoose(r, {
        question: `For a person at rest, a ${neutral ? "neutral wire has the density 0" : `thick charged wire has the density ${rho}`} and the current density ${j > 0 ? j : `−${-j}`}, plus to the right, with speeds as shares of c. ${who} flies along it to the right at ${u}, where the shrinking factor is ${s}. What ${askJ ? "current density" : "density"} does ${who} find?`,
        right: { value: right, why: askJ ? `new j = (j − v ρ) / s = (${num(j)} − ${u} × ${rho}) / ${s} = ${num(newJ)}.` : `new ρ = (ρ − v j) / s = (${rho} − ${u} × ${sg(j)}) / ${s} = ${num(newRho)}.` },
        wrong: [
          ...(askJ ? [] : [slip((rho + u * j) / s, "The sign got turned around. For somebody who goes along with the current the piece v j is taken away.", "direction-lost", `(${rho} + ${u} × ${sg(j)}) / ${s} = ${num((rho + u * j) / s)}`)]),
          ...(askJ && rho ? [slip((j + u * rho) / s, "The sign got turned around. The charge of the wire runs backward for this rider.", "direction-lost", `(${num(j)} + ${u} × ${rho}) / ${s} = ${num((j + u * rho) / s)}`)] : []),
          slip(askJ ? j : rho, `That is what the person at rest finds. ρ and j mix for somebody who moves.`, "views-mixed", `Still ${num(askJ ? j : rho)}`),
          slip(askJ ? j - u * rho : rho - u * j, "The division by the shrinking factor is missing.", "stopped-early", askJ ? `${num(j)} − ${u} × ${rho} = ${num(j - u * rho)}` : `${rho} − ${u} × ${sg(j)} = ${num(rho - u * j)}`),
          slip(askJ ? j / s : rho / s, askJ ? "The density brings a piece as well: v ρ." : "The current brings a piece as well: v j.", "one-part-only", `${num(askJ ? j : rho)} / ${s} = ${num(askJ ? j / s : rho / s)}`),
        ],
        typed: { unit: "", hint: askJ ? "new j = (j − v ρ) / s, with c = 1." : "new ρ = (ρ − v j) / s, with c = 1. Mind the sign of j." },
        solution: ["ρ and j mix like energy and momentum, or like time and distance.", askJ ? `With c = 1 the rule is new j = (j − v ρ) / s.` : `With c = 1 the rule is new ρ = (ρ − v j) / s.`, askJ ? `Here that is (${num(j)} − ${u} × ${rho}) / ${s} = ${num(j - u * rho)} / ${s} = ${num(newJ)}.` : `Here that is (${rho} − ${u} × ${sg(j)}) / ${s} = ${num(rho - u * j)} / ${s} = ${num(newRho)}.`],
        sense: neutral ? (askJ ? "It cannot be zero for any speed. A neutral wire with a current has a magnetic field for everybody." : `${j > 0 ? "Going with the current the wire looks negative" : "Going against the current the wire looks positive"}, though it is neutral at rest.`) : `Check: ρ² − j² is ${num(rho * rho - j * j)} for the person at rest and ${num(newRho * newRho - newJ * newJ)} for ${who}.`,
        // Split it into two rows, one at rest and one that runs at half the speed of light, and count each row for the rider.
        proof: () => { const run = j / 0.5, still = rho - run, a = onAMeter(1, 0, u), b = onAMeter(1, 0.5, u), w = (0.5 - u) / (1 - 0.5 * u); return askJ ? still * a * -u + run * b * w : still * a + run * b; },
      });
    },
  },
  {
    id: "real-or-drawn", name: "Here, now, and for whom", concept: true,
    spot: "Field lines that seem to travel, magnets that move past, the left hand and the right hand, or two people who describe one push.",
    teach: [
      "Think of a weather map. It has lines of equal pressure on it, and from one hour to the next the lines lie elsewhere. Nobody asks how fast one line has traveled, for each map is drawn anew. What is real is the pressure at your place, which a barometer shows.",
      "Field lines are such lines on a map. What is real is the push that a charge would get here and now. For that you need three things, and all three from the same person: E here, B here, and the speed of the charge. Then F = q (E + v × B), and you are done. No line has to be followed.",
      "Two people may find different numbers for all three. For the one who rides with the charge v is zero, so only E can push. The other may find no E at all, and a push from B. Both predict the same event. If you mix E of the one with B of the other, you count the push twice or not at all.",
      "The hand is also only a drawing rule. It fixes on which side we draw the arrow of B. We use it once to draw B and once to get the push from it. Someone who uses the left hand both times draws all arrows of B backward and finds exactly the same pushes.",
    ],
    plan: [
      "Ask what an instrument could show: a push, a path, a pointer.",
      "Choose one person and stay there. How fast does the charge move for this person?",
      "Take E and B at the place of the charge, now, as this person finds them.",
      "Work out F = q (E + v × B), with the same hand from beginning to end.",
      "Compare with the other person only at the end: does the same thing happen?",
    ],
    say: {
      ask: "When I pull a magnet away, do its field lines move along with it?",
      points: ["Lines are drawn anew for each moment", "Nothing marks a line, so it has no speed", "What changes is the field at each place", "The push on a charge comes from E, B and its own speed, here and now"],
      model: "That question has no answer, because a line has no mark by which I could know it again. At each moment there is a field at each place, and I can draw lines through it. A moment later I draw new ones. What I can really say is how the field at one place changes when the magnet goes away. And that is enough to find the push on any charge.",
    },
    see: {
      demo: { plot: "fieldmix" },
      guess: "For somebody at rest E is 1 and B is 2 at this place, in units in which the two can be compared. Another person flies by at half the speed of light. What will E be for this person? And is there a speed at which nobody would find a B here? Guess, then follow the two curves.",
      saw: "At 0.5 the electric field is zero, though nobody has touched anything, and B is 1.73. At the other speeds both fields come out differently again. B is never zero for these values. What stays the same is E² − B², which is −3 for everybody. So E and B belong to a place, a moment and a person.",
    },
    step: "Three questions instead",
    before: { lesson: "special-relativity", what: "two people in motion who measure different lengths and times, and agree on what happens" },
    make: fromCases({
      1: [
        (r) => {
          const [mover, stays] = r.pick([["A strong magnet flies past", "a charged drop that hangs at rest"], ["A coil with a current rushes past", "a proton that is at rest"], ["A bar magnet on a train passes", "a charged ball beside the track"], ["Somebody waves a magnet past", "a charged bead that lies on a table"]] as const);
          return {
            question: `${mover} ${stays}. The charge gets a push. Which part of F = q (E + v × B) does it come from?`,
            right: ["Only from q E, for the charge itself is at rest", "The v in the law is the speed of the charge. It is zero, so B cannot push. A magnet that moves has an electric field as well."],
            wrong: [["From q v × B, with the speed of the magnet as v", "The v is not the speed of the magnet. It is the speed of the charge, for the one who is looking.", "views-mixed"], ["From the field lines that cut through the charge", "Lines are only drawn. How fast one of them moves cannot be measured, so nothing can be worked out with it.", "drawing-is-real"]],
            solution: ["Ask the three questions. How fast is the charge? It is at rest, so v is zero.", "Then v × B is zero as well, however strong B is. Only q E is left, and so there must be an electric field at its place."],
            sense: "Ride along with the magnet, and it is the other way around: the magnet has only a B, and the charge moves. Then the same push is called magnetic.",
            because: "Two observers must agree that the charge is pushed. For the one beside it, at rest, the only kind of push on a charge at rest is an electric one.",
          };
        },
        (r) => {
          const real = r.pick(["The push on a charge that flies through a certain spot", "Whether two wires pull together or push apart", "Which way a compass needle sets itself", "How strongly the path of an electron is bent"]), drawn = r.pick(["How fast a field line moves away with its magnet", "Which line of today is the same as a certain line of yesterday", "How many field lines a magnet has"]), hand = r.pick(["Whether B really goes around a wire like a right-handed or a left-handed screw", "Whether nature uses the right hand to make B"]);
          return {
            question: "Three people want to measure something about magnets. Which of these can be found out by an experiment?",
            right: [real, "This is something that happens. Every observer can see it, and no rule for drawing arrows is needed."],
            wrong: [[drawn, "Lines are drawn by us. Nothing marks one of them, so there is nothing to follow or to count.", "drawing-is-real"], [hand, "That is a custom. With the other hand all arrows of B are drawn backward, and every push comes out the same.", "drawing-is-real"]],
            solution: ["Ask of each: which instrument would show it?", `${real}: for that one needs only a charge, a wire or a needle, and a pair of eyes. The other two are about our drawing.`],
            sense: "Good questions about fields always end at something that moves or a pointer that turns.",
            because: "Two laboratories with different customs for drawing would agree on this one, and quarrel for ever about the other two.",
          };
        },
        (r) => {
          const [event, what] = r.pick([["two wires with currents the same way", "They pull together"], ["two wires with opposite currents", "They push apart"], ["an electron that runs beside a wire, the same way as the electrons in it", "It is pulled to the wire"], ["two coils on one axis with currents that go around the same way", "They pull together"]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} grew up with a book in which every rule for magnets uses the left hand. ${who} works out what happens with ${event}. What comes out?`,
            right: [`${what}, just as with the right hand`, "The hand is used twice, once for B and once for the push. Two reversals cancel."],
            wrong: [[`The opposite of the truth: ${what === "They pull together" ? "they push apart" : what === "They push apart" ? "they pull together" : "it is pushed away"}`, "Only the arrow of B is drawn the other way. The second step turns it around again.", "drawing-is-real"], ["Nothing sensible, for nature uses the right hand", "Nature uses no hand at all. The hand only settles on which side we draw the arrow.", "drawing-is-real"]],
            solution: ["First step, from the current to B: the left hand draws B the other way around.", "Second step, from B to the push: the left hand turns this around once more. Two reversals are none."],
            sense: "The rule is only this: do not change hands in the middle.",
            because: "The wires do not know which book was read. What they do was settled long before anybody had drawn an arrow.",
          };
        },
      ],
      2: [
        (r) => {
          const [shape, axis] = r.pick([["A round bar magnet", "around its long axis"], ["A round disk magnet", "around the axis through its middle"], ["A magnet in the shape of a ball", "around the line through its poles"]] as const);
          return {
            question: `${shape} spins ${axis}. Do its field lines turn along with it?`,
            right: ["That has no answer, for B at each place stays the same", "The magnet looks the same after any part of a turn. So the field at each spot never changes, and nothing marks a line."],
            wrong: [["Yes, they are fixed to the magnet", "Then B at a spot would have to change each time a line comes by. But it stays the same all the time.", "drawing-is-real"], ["No, they stand still in space while the magnet turns", "That sounds different, and no measurement could tell the two apart. A line has no speed, not even the speed zero.", "drawing-is-real"]],
            solution: ["Ask what an instrument at one place would show.", "The magnet looks the same at every moment of its turn, so B at each place stays as it is.", "Lines that turn and lines that stand still would give the same B. So nothing in the world decides between them."],
            sense: "The push on a charge near it follows from E and B at its place and from its own speed. No line is needed for that.",
            because: "Paint the magnet evenly and let someone else set it spinning. By measuring B alone nobody could find out whether it spins.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [thing, pulled] = r.pick([["A negative charge", "pulled to the wire"], ["An electron", "pulled to the wire"], ["A negative ion", "pulled to the wire"]] as const), F = r.pick([2, 3, 4, 5, 6, 8]);
          return {
            question: `${thing} runs along a wire as fast as the electrons in it, and it is ${pulled}. The person beside the wire finds E = 0 and a magnetic push of ${F}. A rider finds the charge at rest and an electric push of about ${F}. ${who} adds the two and gets ${2 * F}. What is wrong?`,
            right: ["E of the rider and v of the person at rest were mixed", "Each of the two has a full account of the push. They describe one and the same push, and not two."],
            wrong: [["Nothing, both fields are there, so both pushes add up", "For each person only one of the two pushes is there. For the rider v is zero, and for the other one E is zero.", "views-mixed"], ["The magnetic push must be left out, because it is not real", "It is as real as the other. For the person at rest it is the only push that there is.", "one-part-only"]],
            solution: ["The law F = q (E + v × B) wants all three numbers from one person.", "Person beside the wire: E = 0, the charge moves, so only the magnetic part is there.", "Rider: the charge is at rest, so only the electric part is there. Take the one set or the other, and never one number from each."],
            sense: "Two people may tell the same story in two languages. Nobody adds up the two stories.",
            because: "Watch how quickly the charge comes closer to the wire. That is one event, and it fits a push of the one size and not of twice that size.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [case1, truth, wrong] = r.pick([["two wires with currents the same way", "pull together", "push apart"], ["two wires with opposite currents", "push apart", "pull together"], ["two coils on one axis with currents that go around the same way", "pull together", "push apart"]] as const);
          return {
            question: `${who} wants to know what ${case1} do. For the field ${who} uses the right hand, and for the push the left hand, because the right one holds the pencil. What comes out?`,
            right: [`The wrong result: they would ${wrong}`, "With one change of hands there is only one reversal, and that is not undone."],
            wrong: [[`The right result: they ${truth}`, "That comes out only if the same hand is used both times.", "direction-lost"], ["It depends on which hand nature uses", "Nature uses none. What counts is only that we do not change hands on the way.", "drawing-is-real"]],
            solution: ["The right hand twice gives the right push. The left hand twice does too.", "One of each has one reversal in it. The push then comes out backward.", `So the result is that they ${wrong}, and an experiment shows at once that they ${truth}.`],
            sense: "Put the pencil down, or do it with both steps in the left hand.",
            because: "Test it on a case that is well known. If a method says that a motor runs backward, one of its steps has the wrong sign.",
          };
        },
        (r) => {
          const [a, b] = r.pick([["Amara stands beside a track with a magnet on the ground", "Ben sits in a train with a charged ball in his lap"], ["Gita stands beside a magnet", "Omar cycles past it with a charged balloon"], ["Rosa stands beside a coil with a current", "Sven drives past it with a charged comb on the seat"]] as const), [n1, n2] = [a.split(" ")[0], b.split(" ")[0]], thing = b.includes("ball ") ? "ball" : b.includes("balloon") ? "balloon" : "comb";
          return {
            question: `${a}. ${b}. The ${thing} feels a small push while it passes. What do the two say about it?`,
            right: [`${n1} finds a magnetic push, ${n2} an electric one`, `For ${n1} the ${thing} moves, so B pushes it. For ${n2} it is at rest, so only E is left to push it.`],
            wrong: [["Both must say that it is a magnetic push, for a magnet causes it", `For ${n2} the ${thing} does not move, and B does nothing to a charge at rest. What the cause looks like does not matter.`, "views-mixed"], [`${n2} finds no push, because the ${thing} is at rest`, "Both see it move to the side or press against something. So both must find a push.", "views-mixed"]],
            solution: [`${n1} finds a magnetic field and a charge that moves through it: q v × B.`, `${n2} finds a charge at rest. The magnet rushes past, and a magnet that moves has an electric field too: q E.`, "The two pushes have different names, and nearly the same size at such speeds."],
            sense: "Which part is called electric and which magnetic depends on who is looking. That there is a push does not.",
            because: `Give the ${thing} a soft spring to lean on. The spring is pressed together for both of them, and each needs a reason for that.`,
          };
        },
      ],
      3: [
        (r) => {
          const [beam, n] = r.pick([["two beams of electrons", "electrons"], ["two beams of protons", "protons"], ["two rows of negative ions", "ions"]] as const), u = r.pick([0.1, 0.3, 0.5, 0.8]);
          return {
            question: `In a vacuum ${beam} run side by side, the same way and equally fast, at ${u} of the speed of light. Two wires with currents the same way pull together. What do the beams do?`,
            right: ["They push apart, only less strongly than at rest", "The beams are charged, and wires are not. The electric push is always larger than the magnetic pull."],
            wrong: [["They pull together, as all currents do that go the same way", `The magnetic pull is there. But the ${n} are not balanced by anything, and their electric push is larger.`, "one-part-only"], ["Nothing, for the electric and the magnetic part cancel", `They would cancel only at the speed of light. At ${u} of it the magnetic part is ${num(u * u)} of the electric one.`, "one-part-only"]],
            solution: [`Ride along with the beams. Then all the ${n} are at rest, and like charges at rest push each other apart. There is nothing else.`, "All observers agree on whether the beams come apart. So for the person in the laboratory they push apart as well.", `That person finds two parts: an electric push, and a magnetic pull that is v²/c² = ${num(u * u)} times as large. The push wins.`],
            sense: "In a wire the atoms cancel the electric push almost perfectly. Only then does the small magnetic part come to light.",
            because: "The magnetic part has two speeds in it, each divided by c. As long as both are below c, the product is below 1, so it can never win.",
          };
        },
        (r) => {
          const wire = r.chance(0.5), who = r.pick(PEOPLE), [thing, n] = wire ? r.pick([["a neutral copper wire with a current", ""], ["the neutral wire of a toaster with a strong current", ""]] as const) : r.pick([["a beam of electrons in a vacuum", "electrons"], ["a row of protons that all fly equally fast", "protons"], ["a thin cloud of charged dust that drifts along", "dust grains"]] as const);
          return {
            question: `${who} would like to move in such a way that the magnetic field of ${thing} is gone. Is there a speed for that?`,
            right: wire ? ["No, at every speed some current is left", "For a neutral wire new j is j divided by the shrinking factor. That is never zero, so some B is left for everybody."] : [`Yes, just as fast as the ${n}`, `Then all the ${n} are at rest for ${who}. Nothing moves, so there is no current and no B.`],
            wrong: wire ? [["Yes, just as fast as the electrons in it", "Then the electrons stand still. But the atoms now run backward, and they carry a current too.", "one-part-only"], ["Yes, for magnetism is only electricity seen from the wrong place", "That is a nice saying, and it goes too far. Electric and magnetic fields mix, but this one cannot be mixed away.", "views-mixed"]] : [["No, a magnetic field cannot vanish by looking at it differently", "It can. B belongs to moving charge, and whether a charge moves depends on who is looking.", "views-mixed"], ["No, for then the charge would have to vanish as well", "The charge stays, and with it an electric field. Only the current is gone.", "speed-changes-charge"]],
            solution: wire ? ["A wire has two rows: electrons and atoms.", `If ${who} goes along with the electrons, the atoms run the other way. If ${who} stands still, the electrons run.`, "Whatever the speed, the two rows never stand still together. So a current is left, and with it a B."] : [`Here there is only one row, and all of it moves alike.`, `Go along with it, and all the ${n} are at rest.`, "Charges at rest make an electric field and no magnetic one."],
            sense: wire ? `Even ${who} riding with the electrons finds a B around the wire. A charge at rest beside ${who} does not feel it.` : "So for some fields the magnetic part is a matter of who is looking, and for others it is not.",
            because: wire ? "The quantity ρ² − j² with c = 1 is the same for everybody. For a neutral wire it is below zero, and no person for whom j is zero could get that." : "The quantity ρ² − j² with c = 1 is above zero here. So there can be a person for whom j is zero, and all of it is ρ².",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), what = r.pick(["two wires with currents", "a compass beside a wire", "a coil and an electron beam"]);
          return {
            question: `By radio ${who} talks with people on a planet far away and wants to explain which hand is our right one. ${who} describes an experiment with ${what} and tells them what happens. Can they find out from that which hand we mean?`,
            right: ["No, for their left hand would give the same result", "Every push that one can observe uses the hand twice. So the choice drops out."],
            wrong: [["Yes, for B goes around a wire like a right-handed screw", "That is how we draw it. They may draw it the other way, and nothing in the experiment would contradict them.", "drawing-is-real"], ["Yes, but only if they have the same kind of magnets", "With any magnets it is the same. Which end is called north is a custom as well.", "drawing-is-real"]],
            solution: ["Write down what they can observe: wires pull together, paths bend, needles turn.", "To predict any of these, one goes from the current to B with a hand, and from B to the push with a hand.", "Used twice, the left hand gives the same as the right one. So the observation does not tell which one we use."],
            sense: "There is an experiment that can tell, with a certain kind of radioactive decay. That came as a great surprise in 1957. Magnetism and electricity cannot do it.",
            because: "Look at the whole experiment in a mirror. What you see there is an experiment that could be done as well, and it obeys the same laws.",
          };
        },
        (r) => {
          const [first, second] = r.pick([["there", "back"], ["to the lamp", "from the lamp"]] as const), who = r.pick(PEOPLE);
          return {
            question: `A lamp cord has two wires, one with the current ${first} and one with the current ${second}. ${who} flies along the cord and finds the one wire positive and the other one negative. Has charge been made?`,
            right: ["No, in the whole loop plus and minus still balance", "In one wire the atoms pass faster than the electrons, in the other the electrons pass faster. What is too much here is missing there."],
            wrong: [["Yes, speed makes new charge in the wires", "Charge is the same for everybody. Only how closely the rows are packed depends on the speed.", "speed-changes-charge"], ["No, for both wires are really neutral, and the charge is only an illusion", "For the rider it is as real as anything. It has an electric field, and a charge beside the wire is pushed by it.", "views-mixed"]],
            solution: [`In the one wire the electrons run the same way as ${who}. The atoms pass faster and are squeezed more, so this wire is positive.`, `In the other wire the electrons run toward ${who} and pass faster. They are squeezed more, so this wire is negative.`, "Count the whole loop: every electron is somewhere in it, and so is every atom. The numbers are equal for every observer."],
            sense: "What changes is only where each electron is at one moment. People in motion do not agree on what is one moment.",
            because: "Put the whole loop with its lamp and battery into a closed box. Nothing passes through the walls of the box, so its total charge cannot have changed for anybody.",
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
      solution: ["The magnetic push is q v B sin θ, where θ is the angle between the motion and B.", "The proton flies along B, so θ is 0° and sin θ is 0.", "So there is no push. It flies straight on, at the same speed."],
      sense: "Turn the picture around the line of flight. No sideways direction is better than another, so where should a push point?",
    },
    // A copper wire has a cross-section of 2 square millimeters and carries 3 amperes.
    "1gi659i": {
      idea: "drift", level: 1,
      typed: [
        { value: 0.22, why: "The cross-section is missing. A wire with twice the cross-section holds twice as many electrons on each millimeter, so they need only half the speed.", mistake: "one-part-only", work: ["3 / 13.6 = 0.22"] },
        { value: 9.07, why: "The fraction is upside down. More current must mean more speed.", mistake: "upside-down", work: ["13.6 × 2 = 27.2", "27.2 / 3 = 9.07"] },
        { value: 0.44, why: "The cross-section belongs below the line. In a thicker wire they go slower.", mistake: "upside-down", work: ["3 × 2 / 13.6 = 0.44"] },
        { value: 81.6, why: "You multiplied everything. But 3 coulombs a second are only a small part of the 27.2 in each millimeter.", mistake: "upside-down", work: ["3 × 13.6 × 2 = 81.6"] },
      ],
      solution: ["One millimeter of this wire is 2 cubic millimeters, and it holds 13.6 × 2 = 27.2 coulombs of free electrons.", "3 amperes are 3 coulombs in each second.", "So the piece of electrons that passes by in a second is 3 / 27.2 = 0.11 millimeters long. That is the drift, 0.11 mm/s."],
      sense: "It takes two and a half hours for one meter. A snail is about ten times as fast.",
    },
    // In a loudspeaker, 5 meters of thin wire are wound into a coil that sits across a field of 0.8 tesla.
    "1jkvaij": {
      idea: "push-on-wire", level: 1,
      typed: [
        { value: 0.4, why: "That is the push on one meter. There are 5 meters of wire in the field.", mistake: "stopped-early", work: ["0.5 × 0.8 = 0.4"] },
        { value: 0.08, why: "You divided by the length. More wire in the field is pushed harder.", mistake: "upside-down", work: ["0.5 × 0.8 / 5 = 0.08"] },
        { value: 4, why: "The current is missing. Without a current there would be no push at all.", mistake: "one-part-only", work: ["5 × 0.8 = 4"] },
        { value: 3.125, why: "You divided by the field. A stronger field must push harder.", mistake: "upside-down", work: ["5 × 0.5 / 0.8 = 3.125"] },
      ],
      solution: ["All of the wire runs straight across the field, so each meter is pushed with I B.", "0.5 × 0.8 = 0.4 newtons on each meter.", "There are 5 meters, and all of them are pushed the same way: 0.4 × 5 = 2 N."],
      sense: "That is the weight of about 200 grams. For a light cone of paper it is a strong push.",
    },
    // You draw a closed loop on paper next to a wire with a current. The wire does not go through the loop.
    dhkgyg: {
      idea: "around-a-loop", level: 2, options: [{ mistake: "sum-for-field", work: ["The sum is zero, so each part of it must be zero."] }, { mistake: "sum-for-field", work: ["The wire makes a field on the loop, so its current counts."] }, null],
      solution: ["Ampère's law counts only currents that pass through the loop. Stretch a film across it: no wire pierces the film, so the sum around it is zero.", "But the wire is close, and it makes a field at every point of the loop.", "So the parts of the sum must cancel. On the near side you walk against a strong field for a short way, and on the far side with a weak field for a long way.", "B falls as 1/r, and an arc of the same angle grows as r. The two parts are exactly equal and opposite."],
      sense: "Pull the loop over the wire, and at that moment the sum jumps to 1.26 millionths for each ampere.",
    },
    // Two long cables run side by side, 5 cm apart. Each carries 500 amperes.
    "17mdz2t": {
      idea: "two-wires", level: 1,
      typed: [
        { value: 0.01, why: "You put in 5 for the distance. The rule wants meters, and 5 cm are 0.05 m.", mistake: "units-slip", work: ["0.0000002 × 500 × 500 / 5 = 0.01"] },
        { value: 0.002, why: "Only one of the currents is in there. That is the field of one cable, in tesla. The other cable feels it with its own 500 A.", mistake: "one-part-only", work: ["0.0000002 × 500 / 0.05 = 0.002"] },
        { value: 20, why: "You divided by the square of the distance. For two small charges that is right, for two long wires it is one over the distance.", mistake: "wrong-power", work: ["0.0000002 × 500 × 500 / 0.0025 = 20"] },
        { value: 0.05, why: "The distance is missing. That is the force at one meter. At 5 cm it is 20 times as strong.", mistake: "stopped-early", work: ["0.0000002 × 500 × 500 = 0.05"] },
      ],
      solution: ["Two steps. The field of the first cable at the place of the second: 0.0000002 × 500 / 0.05 = 0.002 T.", "The second cable feels it with its current: 500 × 0.002 = 1 N on each meter.", "The same holds the other way around, so each cable feels 1 N on each meter."],
      sense: "It is the weight of a small apple on each meter. With opposite currents, as in a cable there and back, it pushes them apart.",
    },
    // Seen from a negative charge moving along with the electrons, what pulls it to the wire?
    "1749x8": {
      idea: "the-rider", level: 1, options: [null, { mistake: "views-mixed", work: ["The force is q v × B, and there is a B around the wire."] }, { mistake: "views-mixed", work: ["At rest there is no magnetic push, and a neutral wire has no electric one."] }],
      solution: ["Stay with the rider. For the rider the charge is at rest, so B does nothing to it.", "But the atoms rush past, and a row that rushes past is squeezed. The electrons are at rest, and their row is not squeezed.", "So there are more atoms than electrons on each meter. The wire is positive, and it pulls the negative charge with an electric force."],
      sense: "It has to be so, because everybody sees the charge come closer to the wire.",
    },
    // A negative charge beside the wire runs the other way, against the drift of the electrons.
    "5whii9": {
      idea: "the-rider", level: 2, options: [{ mistake: "direction-lost", work: ["The rider finds a positive wire, as before."] }, { mistake: "views-mixed", work: ["Equally many atoms and electrons, so no force."] }, null],
      solution: ["For this rider both rows rush past. The atoms pass at the rider's own speed.", "The electrons come toward the rider, so they pass even faster.", "The faster row is squeezed more. That is the row of electrons, so the wire is negative.", "A negative wire pushes a negative charge away. Beside the wire one says: two opposite currents push apart. Both stories end the same way."],
      sense: "With numbers: 10 atoms and 10 electrons on a meter, both speeds 0.6. The rider finds 12.5 atoms and 17 electrons.",
    },
    // Close to the nucleus of a gold atom, electrons move at more than half the speed of light.
    "1c922u": {
      idea: "charge-and-density", level: 1, options: [{ mistake: "speed-changes-charge", work: ["Fast things get heavier, so their charge grows too."] }, null, { mistake: "speed-changes-charge", work: ["A row that runs is squeezed, so there is more charge."] }],
      solution: ["Count the charges: 79 protons and 79 electrons.", "The charge of each one is the same at every speed. That has been tested to better than one part in a billion billion.", "Squeezing would only change how densely a moving row is packed, and not how many electrons there are.", "So the sum is zero in gold and in carbon."],
      sense: "If it were not so, a gold ring would be charged, and every chemical reaction would make sparks.",
    },
    // A magnet flies past a charge that is at rest, and the charge gets a push.
    "1c8o52r": {
      idea: "real-or-drawn", level: 1, options: [{ mistake: "views-mixed", work: ["Something moves, so its speed goes into q v B."] }, { mistake: "drawing-is-real", work: ["The lines are fixed to the magnet and sweep over the charge."] }, null],
      solution: ["The law is F = q (E + v × B), and v is the speed of the charge, for the one who is looking.", "The charge is at rest, so v × B is zero, however strong B is.", "It is pushed all the same. So there is an E at its place, and the push is q E.", "A magnet that moves has an electric field as well as a magnetic one."],
      sense: "Ride along with the magnet, and the charge moves while the magnet is at rest. Then you call the same push magnetic.",
    },
    // A distant civilization uses the left hand for all its magnetic rules.
    "11lc9pd": {
      idea: "real-or-drawn", level: 2, options: [{ mistake: "drawing-is-real", work: ["Their B goes around the other way, so the push must turn around."] }, { mistake: "drawing-is-real", work: ["Their hand is the mirror image of ours, so their paths are too."] }, null],
      solution: ["To find a push, one uses the hand twice: from the current to B, and from B to the push.", "With the left hand B is drawn the other way around.", "In the second step the left hand turns the push around once more. Two reversals cancel.", "So wires attract and paths bend just as with us. Only the arrows for B in their drawings are reversed."],
      sense: "A choice that changes no experiment is only a custom, like driving on the left.",
    },
  },
};
