/** The coach for "Spin one half". See README.md in the folder above. */
import type { Random } from "../random";
import { type Case, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake, Value } from "../types";
import { capital, num, PEOPLE } from "../write";

const mistakes: Mistake[] = [
  {
    id: "ready-answer", habit: "everyday", name: "Thought the answer was there already",
    thinking: "A compass needle points somewhere before you look, and looking only reads off what is there. So an electron that points up should show nothing sideways, or something fixed, or it should secretly have carried its answer all along.",
    why: [
      "Take electrons that are surely up along the line x, and measure them upright. Half come out up and half down. Were they a hidden mixture of ups and downs before? A mixture can be tested. Ups give half and half along x, and downs give half and half along x, so a mixture of the two does so as well.",
      "But these electrons all come out up along x, every one. So they were no mixture. For the upright line there was no answer waiting, only two amplitudes.",
    ],
    fix: "Ask along which line the electron is surely up. For that line the answer is certain. For every other line there are chances, and always the same two full answers.",
    always: "One line has a sure answer. Every other line has only chances.",
  },
  {
    id: "remembers-start", habit: "everyday", name: "Thought it remembers the beginning",
    thinking: "It started out as up, and nobody ever turned it over. So it seems that the up is still in there somewhere, and that every later machine has to reckon with it.",
    why: [
      "Follow a beam of ups. A machine lies on its side, and you keep only what comes out to the right. Now measure upright again. Half of them come out down, though every single one was up at the beginning.",
      "With a memory of the start that could not happen. The electron leaves each machine in the state of the beam it came out in. What it was before is gone.",
    ],
    fix: "After each machine write down the state of the beam that goes on. The next machine meets that state and nothing else.",
    always: "After each machine begin again, from the beam it came out in.",
  },
  {
    id: "evenly", habit: "scaling", name: "Let the chance fall evenly",
    thinking: "Equal steps should cost equal amounts. A candle burns down like that. So the chance seems to fall by the same amount for every degree, or for every filter.",
    why: [
      "Look at a small tilt, 2 degrees. If the chance fell evenly from 0 to 180 degrees, 1 electron in 90 would be lost. In fact it is 3 in 10,000. A small tilt costs next to nothing.",
      "The curve starts out flat, is steepest at 90 degrees and becomes flat again at 180. It meets the straight line only at 0, 90 and 180 degrees. So a test at 90 degrees does not show the difference, and a test at 45 degrees does: 85 percent and not 75.",
    ],
    fix: "Half the tilt, then the cosine, then the square. For filters in a row multiply the shares, since each one takes its share of what is left.",
    always: "Small tilts are nearly free. The chance follows a curve, not a straight line.",
  },
  {
    id: "whole-angle", habit: "names", name: "Mixed up the tilt and its half",
    thinking: "Two angles belong to every tilt, the one in the room and the one between the two states, and they are easily taken for one. With light and polarizing filters they really are one.",
    why: [
      "Test it with a machine that stands on its head, 180 degrees. Up must be surely down there. The cosine of 180 degrees is −1, and its square says surely up. That cannot be. The cosine of 90 degrees is 0, and that is right.",
      "In the room up and down point opposite ways, 180 degrees apart. As states they exclude each other, like two lines at a right angle. So a state goes only half as far around as the machine.",
    ],
    fix: "Halve the tilt before you take a cosine or a sine. If the tilt itself is asked, double the angle you found.",
    always: "Room angle and state angle: the second is half the first.",
  },
  {
    id: "chances-for-arrows", habit: "adding", name: "Added chances in the wrong place",
    thinking: "Two chances are on the table, and with two roads into one town you add them. That is such a familiar step that it feels right wherever two chances meet.",
    why: [
      "Take the electron with 0.707 and 0.707, and tilt the machine by 90 degrees. Each way to up alone has the amplitude 0.5 and the chance 0.25. Added, the chances make 0.5. But the amplitudes make 0.5 + 0.5 = 1, a sure up, and that is what is counted.",
      "For down the two amplitudes are −0.5 and 0.5, and nothing is left. Two chances can never cancel. So no adding of chances gives the zero that is measured there.",
    ],
    fix: "Two ways to the same end: add the amplitudes with their signs, then square. Two things that must both happen: multiply. Chances add only for ways that something in the world tells apart.",
    always: "Same end, no record: add first, then square.",
  },
  {
    id: "amplitude-is-chance", habit: "names", name: "Took the amplitude for the chance",
    thinking: "The amplitude is the number that the table hands you, and it is never larger than 1, like a chance. So it feels like something that can be counted or seen directly.",
    why: [
      "At a tilt of 90 degrees the table gives 0.707 for up and −0.707 for down. As chances these make no sense, for one is below zero and together they are nothing. Their squares are 0.5 and 0.5, and together they make 1.",
      "What we can count is electrons, and the counts follow the squares. A square swallows the sign and the angle of an arrow. They show only when the arrow is added to another one before squaring.",
    ],
    fix: "Finish with a square. Then check that the chances of all the beams make 1.",
    always: "Square last. The chances of all beams must make 1.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a minus sign",
    thinking: "The sizes are right, and a sign or a side went astray. That happens quickly, because as long as there is only one number to square, a minus sign makes no difference.",
    why: [
      "Send the electron with 0.707 and 0.707 through the table for 90 degrees, and leave out the minus sign. Up gets 0.5 + 0.5 = 1, a sure thing. Down gets 0.5 + 0.5 = 1, a sure thing as well. One electron cannot do both.",
      "With the sign, down gets −0.5 + 0.5 = 0. That one minus sign is what keeps the two chances together at 1, whatever electron you send in.",
    ],
    fix: "Write the table down with its signs before you put in numbers, and draw the lines in the room before you add or subtract angles.",
    always: "Work out both beams. If they do not make 1, look for a sign.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left out one part",
    thinking: "One part of the story stands out, and you worked with that. The other part is easy to miss: the second way, the second particle, or what happened at the step before.",
    why: [
      "Throw two coins. One head and one tail can come in two ways, for the first coin or the second one may show the head. Count only one way, and your chances for all the results together make 75 percent. A quarter of the throws has vanished.",
      "It is the same here. A beam can be reached by up and by down, a pair has two members, and a beam that arrives at the third machine has already lost something at the second.",
    ],
    fix: "Before you calculate, list the ways to the end, the particles, and the machines on the path. Then go through the list.",
    always: "List every way, every particle, every machine. Then calculate.",
  },
  {
    id: "another-question", habit: "reading", name: "Answered a neighboring question",
    thinking: "What you found is true, and it belongs to the same story. But it answers another question: a step on the way, the other beam, another kind of beam, or what nature does instead of what the rule in the question says.",
    why: [
      "The numbers here are close relatives. For a tilt of 60 degrees 30 is half the tilt, 0.866 the amplitude for up, 75 percent its chance, 0.5 the size for down and 25 percent the chance for that. All five are right. Only one is the answer.",
      "Put your number into a sentence: “25 percent is the chance to come out down.” If the question was about up, you hear it at once.",
    ],
    fix: "Before you answer, say in one sentence what your number is, and compare it with the last sentence of the question.",
    always: "Say what your number is, then read the question again.",
  },
  {
    id: "equal-shares", habit: "everyday", name: "Shared the chances out evenly",
    thinking: "Nobody can know the result beforehand, and there are only a few results. So each of them seems to deserve the same chance, as with a coin or a die.",
    why: [
      "A coin is fair because its two sides are alike. For an electron that is up, the two beams are not alike. Tilt the machine by 1 degree, and only about 1 electron in 13,000 comes out down. The result is uncertain, and yet very far from even.",
      "Half and half comes when the machine stands at 90 degrees to the line of the electron, because then the electron is equally far from both answers.",
    ],
    fix: "Find the amplitude for each end and square it. The results share the chances evenly only when the squares say so.",
    always: "Uncertain does not mean even. Work it out.",
  },
  {
    id: "wrong-turn", habit: "viewpoint", name: "Took one kind of turn for the other",
    thinking: "A turn is a turn, so what holds for one seems to hold for the other. But there are two kinds here. A tilt leans the up of the machine over to a side. A swing turns the machine about its own up, like a plate on a turntable.",
    why: [
      "Turn around on your heel. Your head stays above your feet, and somebody who asks only “is the head up?” sees no change. Now lean over to the side, and the answer changes.",
      "A swing leaves the up of the machine where it was, so no electron changes its beam. It turns the two arrows against each other, and that counts only when somebody asks about a sideways line. A tilt mixes the two amplitudes, with cosine and sine.",
    ],
    fix: "Ask whether the up of the machine points somewhere new. If it does, use the cosine and sine of half the tilt. If not, only the arrows turn.",
    always: "Has the up of the machine moved? Ask that first.",
  },
  {
    id: "hidden-means-nothing", habit: "limits", name: "What does not show has no effect",
    thinking: "Something changed that no count of ups and downs shows by itself: a sign, an angle between two arrows, or a mark that nobody reads. So it seems to be only a way of writing, or too small to matter.",
    why: [
      "Compare the pairs 0.707, 0.707 and 0.707, −0.707. An upright machine gives half and half for both. But tilt it by 90 degrees, and the first kind comes out up, every one, and the second kind down, every one. Nothing could be more different.",
      "A sign shows when the arrow is added to another one. That can be its partner in the same electron, or the other half of a split beam. With neutrons bright turned to dark in 1975. And a mark on the way keeps the arrows from being added, read or not.",
    ],
    fix: "Ask whether the arrow will ever be added to another one. If so, its angle counts, and so does everything that keeps the ways apart.",
    always: "A sign shows only beside another arrow. Look for that other arrow.",
  },
  {
    id: "once-around", habit: "everyday", name: "Once around is back again",
    thinking: "Turn a chair, a book or yourself by 360 degrees, and everything is as before. Nothing you ever held in your hand behaves differently.",
    why: [
      "Try it with a belt. Put one end under a heavy book, pull it straight and turn the buckle once around. The belt is twisted, and moving the buckle about without turning it does not help. Turn it once more the same way. Now you can pass the belt over the buckle, and the twist comes out.",
      "The arrow of an electron goes half as far as the machine. After 360 degrees it has made half a turn and points backward, which is −1. After 720 degrees it is home.",
    ],
    fix: "Halve the angle of the turn, and then see where the arrow points.",
    always: "360 degrees give a minus sign. 720 degrees bring it home.",
  },
  {
    id: "order-free", habit: "adding", name: "Thought the order does not matter",
    thinking: "With numbers the order makes no difference: 3 + 5 is 5 + 3. And turns about one and the same line do add up like numbers.",
    why: [
      "Lay a book in front of you. Tip it away from you until it stands on its edge, then give it a quarter turn to the left about the vertical. Now start again and do the two in the other order. The book ends in another position.",
      "The first turn has moved the book, so the second one meets it differently. An electron that is up does not mind a turn about the vertical. Once it lies along x, the same turn carries it to y.",
    ],
    fix: "Go one turn at a time, and write down after each one where the electron points.",
    always: "One turn at a time. Write down where it points now.",
  },
  {
    id: "up-and-down-only", habit: "limits", name: "Tested only up and down",
    thinking: "You checked what happens to an electron that is up, and to one that is down. If the two basic cases are in order, everything built from them seems to be in order.",
    why: [
      "Most electrons are neither. Take the rows 0.8, 0.6 and 0.6, 0.8 and send in the even mixture, 0.707 and 0.707. Up gets 0.99 and down gets 0.99. Squared that is 0.98 twice, nearly 2 in all. One electron went in and two came out.",
      "The trouble sits between the two arrows, where neither a pure up nor a pure down can show it. The same holds for beams: two different beams can give equal counts in an upright machine.",
    ],
    fix: "Test with a mixture as well, or work out a d − b c. For a turn it must be 1.",
    always: "Test with a mixture too, never only with up and down.",
  },
  {
    id: "odds-for-one", habit: "names", name: "Took the odds for the fate of one",
    thinking: "“75 percent” sounds like a statement about each electron: three quarters of it go up, or it goes up because the odds are better. With water, which can be divided as you like, it would be so.",
    why: [
      "Send a single electron. One counter clicks, fully, and the other one stays silent. Nobody has ever heard three quarters of a click.",
      "The 75 percent show up only when many are counted that were all prepared alike. Of 1,000 about 750 come out up. Which ones, nobody can say beforehand, and each of them could have come out down.",
    ],
    fix: "Say it in two sentences. Each electron gives one full answer. The percent tell how often each answer comes when many are sent.",
    always: "One electron, one full answer. Percent are for many.",
  },
];

const tidy = (x: number) => (Math.abs(x) < 1e-12 ? 0 : x);
const cos = (deg: number) => tidy(Math.cos((deg * Math.PI) / 180)), sin = (deg: number) => tidy(Math.sin((deg * Math.PI) / 180));
const degrees = (x: number) => (x * 180) / Math.PI;
/** A number with at most `d` places behind the point. */
const dec = (x: number, d = 3): string => { const size = Number(Math.abs(x).toFixed(d)); return `${x < 0 && size !== 0 ? "−" : ""}${size}`; };
const back = (text: string) => Number(text.replace("−", "-"));
/** The fewest places from 3 to 5 with which the sums come out right as they are written. */
const places = (right: (d: number) => boolean): number => [3, 4, 5].find(right) ?? 5;
/** Equal in the three digits that are shown. */
const alike = (x: number, y: number) => x.toPrecision(3) === y.toPrecision(3);
/** A share in percent: three digits, or four if it ends there, such as 56.25. */
const pct = (share: number) => { const four = Number((100 * share).toPrecision(4)); return Math.abs(four - 100 * share) < 1e-9 ? num(four) : num(Number((100 * share).toPrecision(3))); };
/** In brackets if it is below zero. */
const held = (text: string) => (text.startsWith("−") ? `(${text})` : text);
/** A number and its square in percent, written so that they fit together. */
const squared = (x: number) => { const d = places((n) => alike(back(dec(x, n)) ** 2, x * x)); return { x: dec(x, d), sq: pct(x * x) }; };
/** Two ways to one end, t × c each, added and squared, with numbers that come out right as they are written. */
function twoWays(t1: number, c1: number, t2: number, c2: number) {
  const S = t1 * c1 + t2 * c2;
  const at = (n: number) => { const w = (x: number) => back(dec(x, n)), A = w(w(t1) * w(c1)), B = w(w(t2) * w(c2)); return { w, A, B, S: w(A + B) }; };
  const d = places((n) => alike(at(n).S ** 2, S * S)), { w, A, B, S: s } = at(d), show = (x: number) => held(dec(w(x), d));
  return { A: dec(A, d), B: dec(B, d), first: `${show(t1)} × ${show(c1)} = ${dec(A, d)}`, second: `${show(t2)} × ${show(c2)} = ${dec(B, d)}`, sum: `${dec(A, d)} ${B < 0 ? "−" : "+"} ${dec(Math.abs(B), d)} = ${dec(s, d)}`, S: dec(s, d), sq: pct(S * S) };
}
/** "0.612 − 0.354 = 0.258", worked out with the numbers as they are shown. With `flip` the second one gets the wrong sign. */
const added = (x: string, y: string, flip = false) => { const b = flip ? -back(y) : back(y); return `${x} ${b < 0 ? "−" : "+"} ${dec(Math.abs(b), 5)} = ${dec(back(x) + b, 4)}`; };
/** What the other beam gets, from the percent as they are shown. */
const others = (share: number) => dec(100 - back(pct(share)), 2);
/** How many electrons. */
const whole = (x: number) => num(Math.round(x));
/** Half of the time the number is typed, and half of the time it is chosen. */
function either(r: Random, unit: string, hint: string, made: Omit<Made, "typed">): Made {
  if (made.right.value !== 0 && r.chance(0.5)) return { ...made, typed: { unit, hint } };
  const say = (v: Value) => (typeof v === "number" ? (unit === "%" ? `${pct(v / 100)} percent` : `${num(v >= 100 ? Math.round(v) : v)}${unit === "°" ? "°" : ` ${unit}`}`) : v);
  return { ...made, right: { ...made.right, text: say(made.right.value) }, wrong: made.wrong.map((w) => ({ ...w, text: say(w.value) })) };
}

// The other way to every chance: the line of the electron and the line of the machine are two arrows in the room, and how far they agree gives the chance.
type Line = readonly [number, number, number];
/** The line that leans by `tilt` from the vertical, toward the side `swing`, counted from x to y. */
const line = (tilt: number, swing = 0): Line => [sin(tilt) * cos(swing), sin(tilt) * sin(swing), cos(tilt)];
const agree = (n: Line, m: Line) => (1 + n[0] * m[0] + n[1] * m[1] + n[2] * m[2]) / 2;

// Arrows as pairs of numbers, straight ahead and to the side, and tables a, b, c, d made of them.
type C = readonly [number, number];
const times = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const both = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const turned = (deg: number, size = 1): C => [size * cos(deg), size * sin(deg)];
const chance = (a: C) => a[0] ** 2 + a[1] ** 2;
type Table = readonly [C, C, C, C];
const tiltBy = (t: number): Table => [[cos(t / 2), 0], [sin(t / 2), 0], [-sin(t / 2), 0], [cos(t / 2), 0]];
const swingBy = (f: number): Table => [turned(f / 2), [0, 0], [0, 0], turned(-f / 2)];
const send = ([a, b, c, d]: Table, [up, down]: readonly [C, C]): [C, C] => [both(times(a, up), times(b, down)), both(times(c, up), times(d, down))];
const andThen = (one: Table, two: Table): Table => { const [a, c] = send(two, [one[0], one[2]]), [b, d] = send(two, [one[1], one[3]]); return [a, b, c, d]; };

const ONE = ["An electron", "A silver atom", "A neutron", "A proton", "A sodium atom"] as const;
const MANY = ["electrons", "silver atoms", "neutrons", "sodium atoms", "hydrogen atoms"] as const;
/** C₊ and C₋ whose squares add to 1. */
const PAIRS = [[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28], [Math.SQRT1_2, Math.SQRT1_2], [0.5, Math.sqrt(0.75)], [Math.sqrt(0.75), 0.5], [0.352, 0.936], [0.936, 0.352]] as const;

const ANSWERS: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const atom = r.pick(["silver", "sodium", "copper", "potassium", "gold", "cesium"]), t = r.pick([0, 20, 35, 50, 70, 90]);
      return {
        question: `A beam of ${atom} atoms comes straight out of an oven. In each atom one electron is left over without a partner. The sorting machine ${t === 0 ? "stands upright" : t === 90 ? "lies on its side" : `leans ${t}° to one side`}. What appears on the glass plate behind it?`,
        right: ["Two separate marks", "The electron that is left over has spin one half, and that has two answers along every line."],
        wrong: [["One broad smear, because the spins point every way", "That is what little magnets of the ordinary kind would do. A spin one half gives one of two full answers, whatever line you ask about.", "ready-answer"], ["Three marks, one of them in the middle", "Three marks are what atoms with spin one give. These have spin one half, and there is no middle.", "another-question"]],
        solution: ["The spins that are paired cancel, so each atom acts like its one lonely electron.", "Along any line you choose, its turning is +½ or −½, in units of ħ. There is no third value.", "Two values, two marks. The lean of the machine makes no difference to their number."],
        sense: "In 1922 many physicists had expected a smear. The plate showed an empty space between two marks.",
        because: "From +½ to −½ is one whole step, and whole steps are all that nature allows, so nothing fits in between.",
      };
    },
    (r) => {
      const thing = r.pick(["electron", "silver atom", "neutron"]), t = r.pick([30, 40, 50, 60, 70, 80]), p = pct(cos(t / 2) ** 2);
      return {
        question: `A single ${thing} that is surely up enters a machine tilted by ${t}°. The chance of up there is ${p} percent. What will happen to this one ${thing}?`,
        right: ["It comes out whole in one of the two beams, and nobody can say beforehand in which", "The percent say how often each answer comes when many are sent. One alone gives one full answer."],
        wrong: [[`${p} percent of it go into the upper beam and the rest into the lower one`, "It never comes apart. One counter clicks, fully, and the other stays silent.", "odds-for-one"], ["It goes up for sure, because that is more likely", `More likely is not certain. Of 1,000 like this one about ${num(Math.round(1000 * sin(t / 2) ** 2))} come out down.`, "odds-for-one"]],
        solution: ["A spin one half has two answers, up and down, and each comes whole.", `For one ${thing} the chance says only how strongly to expect up.`, "To see the share itself you have to send many that were prepared alike, and count."],
        sense: "Read it like “80 percent rain”. In the end it rains or it does not, and never 80 percent of a rain.",
        because: "If something could go partly into each beam, two counters would sometimes click together, and they never do.",
      };
    },
    (r) => {
      const [way, how] = r.pick([["right", "lies on its side"], ["left", "lies on its side"], ["up", "leans by 40°"], ["down", "leans by 70°"]] as const), thing = r.pick(["electron", "silver atom", "neutron"]), start = r.pick(["up", "down"].filter((s) => s !== way));
      return {
        question: `Capital ${thing} was ${start} at first. Then it came out ${way} in a machine that ${how}. Right behind it stands a second machine, set exactly like the first. What happens there?`.replace("Capital ", thing === "electron" ? "An " : "A "),
        right: [`It comes out ${way} again, for sure`, "After the first machine it is in the state of that beam. The same question gets the same answer."],
        wrong: [["Either beam, half and half", "Chances belong to a new question. This is the same question once more, and the answer is settled now.", "equal-shares"], [`It is ${start} again, as it was at the start`, `The first machine has given it a new state. Nothing in it still knows that it was ${start}.`, "remembers-start"]],
        solution: [`Behind the first machine we know its state: ${way} along the line of that machine.`, "The second machine asks about the very same line.", `Along this line the answer is certain: ${way}.`],
        sense: "If the same question asked twice gave two answers, “measuring” would mean nothing at all.",
        because: "The tilt between the two machines is 0°, and the cosine of half of nothing is 1, so the chance is 1.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), many = r.pick(MANY);
      return {
        question: `All ${many} in a beam are up. ${who} says: “Sideways they have no spin at all, so a machine that lies on its side will not split this beam.” What does the machine show?`,
        right: ["Two beams, one to each side, equally strong", "A machine that lies on its side also gets one of two full answers, and nothing prefers one side."],
        wrong: [["One beam, straight ahead", "That would be a third answer, zero. A spin one half does not have it.", "ready-answer"], ["One beam, bent to one side", "To which side? Up is equally far from both, so a fixed answer would make one side special.", "ready-answer"]],
        solution: ["Every machine splits a beam of spin one half into two, unless the beam is already sorted along its own line.", "These are sorted along the vertical, which is not the line of this machine.", "Left and right are equally far from up, 90° each. So both beams get half."],
        sense: "The rule says the same: cos² 45° = 0.5.",
        because: "Turn the whole picture around the vertical by half a turn. The beam of ups stays as it is, and left and right change places, so both must be equally likely.",
      };
    },
    {
      question: "Why is the spin of the electron called one half?",
      right: ["Along any line its turning is +½ or −½, counted in units of ħ", "The two values are one whole step apart, and there are no others."],
      wrong: [["Because half of all electrons are up", "It has nothing to do with how many are up. A beam in which every electron is up still has spin one half.", "odds-for-one"], ["Because half a turn is enough to bring it back", "It is the other way around. It needs two full turns before its amplitudes are what they were.", "once-around"]],
      solution: ["The name counts the turning about a line, in units of ħ.", "Measured along any line it is +½ or −½.", "From one to the other is a step of 1, so there are two beams and none between them."],
      sense: "Spin one has the values +1, 0 and −1, again with whole steps, and it gives three beams.",
      because: "The number of beams is one more than twice the spin: twice one half is 1, and one more makes 2, as is seen.",
    },
  ],
  2: [
    (r) => {
      const many = r.pick(MANY), side = r.pick(["right", "left"]), start = r.pick(["up", "down"]);
      return {
        question: `In a beam all ${many} are ${start}. A machine that lies on its side sorts them, and you keep only those that come out to the ${side}. These go on to an upright machine. What does it find?`,
        right: ["Half up and half down", `They are now surely ${side}, and that is 90° away from up and from down.`],
        wrong: [[`All ${start}, as they were at the start`, "The machine between has given them a new state. The old one is not stored anywhere.", "remembers-start"], ["Neither beam gets any, because they point sideways", "There is no answer “neither”. Every machine gets up or down along its own line.", "ready-answer"]],
        solution: [`Before the second machine they were ${start}. Behind it they are surely ${side}.`, "The upright machine is tilted by 90° against their line.", "cos² 45° = 0.5, so half come out up and half down.", `Those that come out ${start === "up" ? "down" : "up"} show that the beginning is forgotten.`],
        sense: "The two questions, upright and sideways, spoil each other's answers. You can never have both at once.",
        because: "Behind the sideways machine nobody could tell whether the beam had been made from ups or from downs, so the result cannot depend on it.",
      };
    },
    (r) => {
      const [atom, n] = r.pick([["magnesium", 12], ["calcium", 20], ["zinc", 30], ["strontium", 38], ["cadmium", 48], ["mercury", 80]] as const);
      return {
        question: `In a ${atom} atom all ${n} electrons sit in pairs, and in each pair the spins are opposite. How many marks does a beam of ${atom} atoms make behind a sorting machine?`,
        right: ["One, straight ahead", "In each pair the two spins cancel. Nothing is left over that the magnet could sort."],
        wrong: [["Two, because every electron has two answers", "A single one has. But its partner is always opposite, and the machine can only bend the atom as a whole.", "one-part-only"], [`A broad smear, because ${n} spins can add up to many values`, "They could, if they were independent. In pairs they always add up to nothing.", "one-part-only"]],
        solution: ["The machine bends the path of the whole atom, so all its electrons count together.", "In each pair one spin is up when the other is down. Together that is zero, along every line.", `All ${n} electrons are paired, so the whole atom has spin zero.`, "Spin zero has one value, and it makes one mark."],
        sense: "Silver, with 47 electrons, has one left over. That is why it was the lucky choice.",
        because: "Lean the machine any way you like: an atom with no spin has no line of its own, so nothing about its path can depend on the machine.",
      };
    },
    (r) => {
      const [a, b] = r.shuffle(["A", "B"]), many = r.pick(MANY);
      return {
        question: `In beam ${a} all ${many} are surely up along the sideways line x. Beam ${b} is a shuffled mixture, half of it surely up and half surely down. An upright machine finds half and half in both. How can you tell which beam is which?`,
        right: [`Measure along x: beam ${a} gives one beam, beam ${b} gives two`, `Beam ${a} has a sure answer along x. In beam ${b} the ups and the downs each give half and half there.`],
        wrong: [["You cannot, since the counts are the same", "They are the same in an upright machine only. The two amplitudes together know a direction, and a machine along x finds it.", "hidden-means-nothing"], [`Measure along x: beam ${b} goes straight on, since its spins cancel`, "Each one is sorted alone, and each one gives a full answer. None goes straight on.", "ready-answer"]],
        solution: ["Look for the question to which one of the beams has a sure answer.", `Beam ${a}: along x every one comes out up, because it was prepared so.`, `Beam ${b}: an up gives half and half along x, and so does a down. So the mixture does too.`, "One beam against two: that decides it, after a few dozen counts."],
        sense: "Four or five in a row out of the same beam would already make you suspect it. Twenty would settle it.",
        because: "The chance that a mixture sends 20 in a row into the same beam is less than one in a million for each beam, so the long run gives it away.",
      };
    },
    (r) => {
      const atom = r.pick(["silver", "copper", "sodium", "potassium"]), t = r.pick([30, 45, 60, 80]), p = pct(cos(t / 2) ** 2);
      return {
        question: `${capital(atom)} atoms come straight from the oven, with nobody sorting them. An upright machine sends half of them up. Now you tilt it by ${t}°. What share comes out up along its new line?`,
        right: ["Still half", "The oven prefers no direction, so no tilt can change anything."],
        wrong: [[`About ${p} percent, the squared cosine of ${num(t / 2)}°`, "That is the share for atoms that were all up before. These have not been sorted yet.", "another-question"], ["Less than half, because the machine is no longer upright", "The atoms do not know which way is upright. Leaning is only leaning against the line they were prepared along, and these have none.", "ready-answer"]],
        solution: ["What decides is how the atoms were prepared. In the oven they were shaken in every way.", "So no direction is special for this beam. Whatever holds for the upright line holds for every other.", "Half up and half down, at every tilt.", "The rule with the half angle is for a beam that has been sorted before."],
        sense: "The first machine in every experiment only sorts. The interesting part begins with the second one.",
        because: "Think of the oven beam as half ups and half downs: the ups give the squared cosine, the downs the squared sine, and half of both together is one half.",
      };
    },
    (r) => {
      const t = r.pick([40, 60, 80, 100]), who = r.pick(PEOPLE), q = pct(sin(t / 2) ** 2);
      return {
        question: `${who} lets only ups through a filter, and then measures them along a line tilted by ${t}°. One comes out down. “Then the filter has let a wrong one through,” says ${who}. Is that so?`,
        right: [`No. Of sure ups about ${q} percent come out down along that line`, "The filter did its work. Up along the vertical is no sure answer for a tilted line."],
        wrong: [["Yes. An up can never come out down", "Along the vertical it never does. Along another line it is another question, and there an up has only chances.", "ready-answer"], ["No. It must have turned over on its way between the two", "Nothing turned it. Move the machines as close together as you like, and the share stays the same.", "ready-answer"]],
        solution: ["The filter guarantees one thing: along the vertical they are up.", `The second machine asks about a line tilted by ${t}°. For it only a chance is fixed.`, `The chance of down is the squared sine of ${num(t / 2)}°, ${q} percent.`, "To test the filter, put an upright machine behind it. There every one comes out up."],
        sense: "“Down” means down along the line of that machine, not down toward the floor.",
        because: `If you turn the second machine back to upright, the downs disappear completely, and with a wrong one in the beam they would not.`,
      };
    },
  ],
  3: [
    (r) => {
      const who = r.pick(PEOPLE), [name, minus] = r.pick([["0.707 and 0.707", false], ["0.707 and −0.707", true]] as const);
      return {
        question: `Electrons have the amplitudes ${name} for up and down. ${who} says: “Each one is really up or really down, half and half. We only don't know which.” Which test shows that ${who} is wrong?`,
        right: [`Tilt the machine by 90°. All come out ${minus ? "down" : "up"}, and ${who} must expect half and half`, "Along that line the two amplitudes add to a sure answer. No mixture of ups and downs could do that."],
        wrong: [[`Measure upright. ${who} must expect half and half, and something else comes out`, "Upright it is half and half for both of you. This is just the test that shows no difference.", "up-and-down-only"], ["None. Both are ways of saying the same thing", "They forecast different counts for a machine at 90°, so nature can decide between them.", "hidden-means-nothing"]],
        solution: [`${who}'s mixture first. At 90° an up gives half and half, and so does a down. So a mixture gives half up and half down.`, `Now the amplitudes. Up: 0.707 × 0.707 = 0.5 by way of up, and ${minus ? "0.707 × (−0.707) = −0.5" : "0.5 again"} by way of down. Together ${minus ? "0" : "1"}.`, `Squared that is ${minus ? "0" : "1"}. So all of them come out ${minus ? "down" : "up"}.`, "One of the two must be wrong, and the experiment says who."],
        sense: `These electrons are sorted already: every one is up along ${minus ? "−x" : "x"}. An upright machine is only the wrong place to look for it.`,
        because: "Behind the machine at 90° one of the two counters stays completely silent, and a shuffled mixture would make both click.",
      };
    },
    (r) => {
      const many = r.pick(MANY), mark = r.chance(0.5), thing = r.pick(["a stray gas atom", "a trapped atom", "a tiny coil"]), noted = r.chance(0.5);
      return mark ? {
        question: `${capital(many)} that are all up along x pass an upright machine. Its two beams are led together again. But in one of the beams ${thing} is left changed by each one that passes, and ${noted ? "a computer stores it" : "nobody ever looks at it"}. Then they are measured along x. What comes out?`,
        right: ["Half up and half down along x", "The way is recorded. So the ways by up and by down no longer add as amplitudes, and each alone gives half and half."],
        wrong: [[noted ? "All up along x, as before" : "All up along x, since nobody looks", "The record alone does it. As soon as anything in the world is different for the two ways, their amplitudes cannot be added.", "hidden-means-nothing"], ["All up along x, because that is how they started", "They would be, if the two ways could be added again. The trace has made each of them an up or a down.", "remembers-start"]],
        solution: ["Something in the world now tells the two ways apart.", "So work out the chance for each way, and add the chances.", "Half went by up, and an up gives half and half along x. Half went by down, with the same result.", "Together: half up, half down along x."],
        sense: "The same happens at two holes when a lamp shows the way: the stripes vanish.",
        because: "The changed thing could be used to sort the beam into ups and downs afterwards, and each of the two heaps gives half and half along x.",
      } : {
        question: `${capital(many)} that are all up along x pass an upright machine. Its two beams are led together again, so carefully that nothing in the world shows which beam was taken. Then they are measured along x. What comes out?`,
        right: ["All up along x", "The two amplitudes are added again just as they were, so nothing has changed."],
        wrong: [["Half and half, because the upright machine made each of them up or down", "It would have, if anything had recorded the beam. Without a record the two amplitudes stay together.", "ready-answer"], ["Half and half, because the odds are even again", "Even odds belong to the upright question. Along x the amplitudes add to a sure answer.", "equal-shares"]],
        solution: ["In the upright machine each has the amplitude 0.707 for the way by up and 0.707 for the way by down.", "Nothing records the way, so the amplitudes add at the end. Along x each way brings 0.707 × 0.707 = 0.5.", "0.5 + 0.5 = 1, and squared that is 1. All of them are up along x.", "Splitting alone is no measurement. A record would be needed."],
        sense: "A machine with all its beams open and rejoined is as good as no machine at all.",
        because: "Close one of the two beams, and only half as many arrive, but they give half and half along x. So the sure answer needs both beams.",
      };
    },
    (r) => {
      const many = r.pick(MANY), n = r.pick([400, 800, 1000, 2000]);
      return {
        question: `One filter lets only ups pass, and the next lets only downs pass. Behind the two nothing arrives. Now you put a third filter between them. It lies on its side and lets only “right” pass. ${num(n)} ${many} leave the first filter. How many get through all of it?`,
        right: [`About ${num(n / 4)}`, "Half pass the one in the middle, and they are now surely right. Of these, half pass as downs."],
        wrong: [["Still none. One more filter can only take away", "It takes some away, and it also gives the rest a new state. They are no longer ups when they reach the last filter.", "remembers-start"], [`About ${num(n / 2)}`, "That is what gets through the middle one. The last filter lets only half of those pass.", "one-part-only"]],
        solution: [`${num(n)} ups reach the filter that lies on its side. It is tilted by 90°, so half pass: ${num(n / 2)}.`, "These are not ups any more. They are surely right.", `The last filter asks for down, 90° away from right. Again half pass: ${num(n / 4)}.`, "So a filter in the middle makes a way where there was none."],
        sense: "You can see the same with three polarizing filters and a lamp. There the angles are 45° and not 90°.",
        because: "Take the middle filter away again, and the last one gets nothing but ups and stops them all. So it is the middle one that changes them.",
      };
    },
    (r) => {
      const [a, b] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who} hides a coin under a cup. For ${who} it is heads or tails, and you do not know which. An electron has the amplitudes ${a} for up and ${b} for down. What is the difference between the two cases?`,
        right: ["For the electron there is a line along which the answer is certain. The coin has nothing like it", `Tilt a machine by ${num(2 * degrees(Math.acos(a)))}° to the right, and this electron comes out up every time.`],
        wrong: [["None. In both cases the answer is there, and we do not know it", "Then the electron would act like a shuffled mixture of ups and downs. A machine tilted the right way shows that it does not.", "ready-answer"], [`The electron is ${pct(a * a)} percent up and ${pct(b * b)} percent down, a little of each`, "No machine ever finds a little of each. These percent say how often each full answer comes, if many are measured upright.", "odds-for-one"]],
        solution: ["For the coin the chances say only what you do not know. Somebody else could know it.", "For the electron nobody knows, because the upright question has no answer yet.", `But the two amplitudes together say something definite: it is surely up along a line. Half its tilt has the cosine ${a}, so the tilt is ${num(2 * degrees(Math.acos(a)))}°.`, "For the coin there is no such other question with a sure answer."],
        sense: "That is why a quantum bit can do more than a bit that is hidden from you.",
        because: "A shuffled mixture is uncertain for every tilt of the machine, while this electron is certain for one of them, and that can be counted.",
      };
    },
    (r) => {
      const many = r.pick(MANY), [one, two] = r.pick([["right", "left"], ["left", "right"]] as const), up = r.pick(["up", "down"]);
      return {
        question: `Four machines stand in a row. The first is upright, and only ${up} goes on. The second lies on its side, and only ${one} goes on. The third is upright, and only ${up} goes on. The fourth lies on its side again. What does it find among the ${many} that reach it?`,
        right: [`Half ${one} and half ${two}`, `Behind the third machine they are surely ${up}. What the second one found is gone.`],
        wrong: [[`All ${one}, because only those got through the second machine`, `They were ${one} then. The third machine asked another question and gave them a new state.`, "remembers-start"], [`A quarter ${one}, because half was lost twice`, "The losses say how many arrive. The question is how those that do arrive are shared out.", "another-question"]],
        solution: [`Look only at the last beam that went on. Behind the third machine all are surely ${up}.`, "The fourth lies on its side, 90° away from that.", `So half come out ${one} and half ${two}, just as in the second machine.`],
        sense: "You could go on like this for ever. Each question wipes out the answer to the one before.",
        because: `Cover the first two machines with a cloth. The beam behind the third is then a beam of ${up}, like any other, and nobody could tell where it came from.`,
      };
    },
  ],
};

/** The share that a filter lets pass, written so that its power comes out right. */
const chainOf = (share: number, n: number) => dec(share, places((d) => alike(back(dec(share, d)) ** n, share ** n)));

const halfAngle = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const t = r.pick([20, 30, 40, 50, 60, 70, 80, 100, 110, 120, 130, 140, 150]), up = r.chance(0.6), who = r.pick(ONE), f = up ? cos : sin, name = up ? "cos" : "sin", word = up ? "up" : "down";
    const x = squared(f(t / 2)), other = 1 - f(t / 2) ** 2;
    return either(r, "%", `The states turn only half as far as the machine. Take the ${up ? "cosine" : "sine"} of half of ${t}°, and square it.`, {
      question: r.pick([
        `${who} is surely up. It is measured along a line tilted by ${t}°. What is the chance, in percent, that it comes out ${word}?`,
        `${who} has just come out of the upper beam of a sorting machine. The next machine leans ${t}° against this one. What is the chance, in percent, of its ${up ? "upper" : "lower"} beam?`,
        `A filter lets only ups pass. Behind it stands a machine whose line is ${t}° away from the vertical. How likely is it, in percent, that ${who.charAt(0).toLowerCase()}${who.slice(1)} from the filter is found ${word} there?`,
      ]),
      right: { value: 100 * f(t / 2) ** 2, why: `Half of ${t}° is ${num(t / 2)}°. ${name} ${num(t / 2)}° = ${x.x}, and squared that is ${x.sq} percent.` },
      wrong: [
        { value: 100 * f(t) ** 2, why: `You used the whole ${t}°. That is the angle in the room. The two states are only ${num(t / 2)}° apart.`, mistake: "whole-angle", work: [`${name} ${t}° = ${squared(f(t)).x}`, `Squared: ${squared(f(t)).sq} percent`] },
        { value: 100 * f(t / 2), why: `${x.x} is the size of the amplitude. The chance is its square.`, mistake: "amplitude-is-chance", work: [`${name} ${num(t / 2)}° = ${x.x}, so ${num(100 * f(t / 2))} percent`] },
        { value: 100 * other, why: `That is the chance of the other beam, ${up ? "down" : "up"}.`, mistake: "another-question", work: [`${up ? "sin" : "cos"}² ${num(t / 2)}° = ${pct(other)} percent`] },
        { value: 100 * (up ? 1 - t / 180 : t / 180), why: "You let the chance change evenly from 0° to 180°. It follows the square of a cosine, which starts out flat.", mistake: "evenly", work: [`${up ? `1 − ${t} / 180` : `${t} / 180`} = ${pct(up ? 1 - t / 180 : t / 180)} percent`] },
        { value: 50, why: `Two answers, but not two equal ones. Half and half comes only at 90°.`, mistake: "equal-shares" },
      ],
      solution: [`The machine is tilted by ${t}°, and the states turn half as far: ${num(t / 2)}°.`, `The amplitude for ${word} is ${up ? "" : "−"}${name} ${num(t / 2)}° = ${up ? "" : "−"}${x.x}.`, `The chance is its square: ${x.sq} percent. The other beam gets the remaining ${pct(other)} percent.`],
      sense: t < 90 === up ? "The new line is closer to the line of this answer than to the other one, so the chance must be more than half. It is." : "The new line is closer to the line of the other answer, so the chance must be less than half. It is.",
      proof: () => 100 * agree(line(0), line(up ? t : 180 - t, up ? 0 : 180)),
    });
  }
  if (level === 2) {
    const kind = r.int(0, 9);
    if (kind < 4) {
      const a = 10 * r.int(2, 7), b = 10 * r.int(2, 11), same = r.chance(0.5), t = same ? Math.abs(a - b) : a + b, wrong = same ? a + b : Math.abs(a - b), many = r.pick(MANY), x = squared(cos(t / 2)), share = (d: number) => 100 * cos(d / 2) ** 2;
      if (t < 20 || t > 160) return null;
      return either(r, "%", "First find the angle between the two lines. A drawing of the two machines helps. Then halve it.", {
        question: `A machine that leans ${a}° to the right lets only its upper beam go on. These ${many} reach a second machine that leans ${b}° to the ${same ? "right as well" : "left"}, both counted from the vertical. What share of them, in percent, comes out in its upper beam?`,
        right: { value: share(t), why: `The two lines are ${same ? `${Math.max(a, b)}° − ${Math.min(a, b)}°` : `${a}° + ${b}°`} = ${t}° apart. The squared cosine of ${num(t / 2)}° is ${x.sq} percent.` },
        wrong: [
          { value: share(b), why: `You counted the ${b}° from the vertical. But these ${many} are up along the line of the first machine, and that line leans too.`, mistake: "one-part-only", work: [`cos² ${num(b / 2)}° = ${pct(cos(b / 2) ** 2)} percent`] },
          { value: share(wrong), why: same ? "Both lean to the same side, so the angle between them is the difference and not the sum." : "They lean to opposite sides, so the angle between them is the sum and not the difference.", mistake: "lost-sign", work: [`${same ? `${a}° + ${b}°` : `${Math.max(a, b)}° − ${Math.min(a, b)}°`} = ${wrong}°`, `cos² ${num(wrong / 2)}° = ${pct(cos(wrong / 2) ** 2)} percent`] },
          { value: 100 * cos(t) ** 2, why: `${t}° is the angle between the machines. The states are half of that apart, ${num(t / 2)}°.`, mistake: "whole-angle", work: [`cos² ${t}° = ${pct(cos(t) ** 2)} percent`] },
          { value: 100 * sin(t / 2) ** 2, why: "That is the share of the lower beam.", mistake: "another-question", work: [`sin² ${num(t / 2)}° = ${pct(sin(t / 2) ** 2)} percent`] },
        ],
        solution: [`Behind the first machine the ${many} are surely up along its line, ${a}° to the right.`, "No direction is special, so only the angle between the two lines counts.", `${same ? `Both lean to the right: ${Math.max(a, b)}° − ${Math.min(a, b)}°` : `One leans to the right and one to the left: ${a}° + ${b}°`} = ${t}°. Half of it is ${num(t / 2)}°.`, `cos ${num(t / 2)}° = ${x.x}, and squared that is ${x.sq} percent.`],
        sense: t < 90 ? "The two lines are less than 90° apart, so more than half must stay in the upper beam." : t === 90 ? "At 90° between the lines it is always half and half." : "The two lines are more than 90° apart, so less than half stay in the upper beam.",
        proof: () => 100 * agree(line(a), line(b, same ? 0 : 180)),
      });
    }
    if (kind < 6) {
      const t = r.pick([30, 40, 50, 60, 70, 80, 100, 110, 120, 130, 140, 150]), p = cos(t / 2) ** 2, root = squared(cos(t / 2)), who = r.pick(ONE);
      return either(r, "°", "First the root of the chance. That is the cosine of half the tilt.", {
        question: `${who} is surely up. Along a tilted line the chance to find it up is ${root.sq} percent. By how many degrees is the line tilted?`,
        right: { value: t, why: `The root of ${dec(p, 4)} is ${root.x}, the cosine of ${num(t / 2)}°. That is half the tilt, so the tilt is ${t}°.` },
        wrong: [
          { value: t / 2, why: `${num(t / 2)}° is the angle between the two states. The machine is tilted by twice as much.`, mistake: "whole-angle", work: [`cos ${num(t / 2)}° = ${root.x}`, `So the tilt is ${num(t / 2)}°`] },
          { value: 2 * degrees(Math.acos(p)), why: `${dec(p, 4)} is a chance, the square of the cosine. You looked it up without taking the root first.`, mistake: "amplitude-is-chance", work: [`cos ${num(degrees(Math.acos(p)))}° = ${dec(p, 4)}`, `2 × ${num(degrees(Math.acos(p)))}° = ${num(2 * degrees(Math.acos(p)))}°`] },
          { value: 180 * (1 - p), why: "You let the chance fall evenly with the tilt. It falls slowly at first and fastest at 90°.", mistake: "evenly", work: [`180° × ${dec(1 - p, 4)} = ${num(180 * (1 - p))}°`] },
          { value: 180 - t, why: "That is the tilt at which this is the chance of down.", mistake: "another-question", work: [`sin ${num(90 - t / 2)}° = ${root.x}`, `2 × ${num(90 - t / 2)}° = ${180 - t}°`] },
        ],
        solution: [`The chance is the square of the amplitude, so the amplitude is √${dec(p, 4)} = ${root.x}.`, `The amplitude is the cosine of half the tilt. A calculator gives cos ${num(t / 2)}° = ${root.x}.`, `So half the tilt is ${num(t / 2)}°, and the tilt is ${t}°.`],
        sense: p > 0.5 ? "The chance is more than half, so the tilt must be less than 90°." : "The chance is less than half, so the tilt must be more than 90°.",
        proof: () => solve((x) => agree(line(0), line(x)) - p, 0, 180),
      });
    }
    if (kind < 8) {
      const t = r.pick([40, 50, 60, 70, 100, 110, 120, 130, 140]), up = r.chance(0.4), n = r.pick([400, 600, 1200, 2000, 5000]), many = r.pick(MANY), f = up ? cos : sin, p = f(t / 2) ** 2, word = up ? "up" : "down", name = up ? "cos" : "sin";
      return either(r, many, `Find the chance for one of them first, with half of ${t}°.`, {
        question: `${num(n)} ${many}, all of them surely up, go through a machine tilted by ${t}°. About how many come out ${word}?`,
        right: { value: n * p, why: `The chance of ${word} is the squared ${up ? "cosine" : "sine"} of ${num(t / 2)}°, ${pct(p)} percent. Of ${num(n)} that is about ${whole(n * p)}.` },
        wrong: [
          { value: n * f(t) ** 2, why: `You took the ${up ? "cosine" : "sine"} of the whole ${t}°. The states are only half as far apart.`, mistake: "whole-angle", work: [`${name}² ${t}° = ${pct(f(t) ** 2)} percent`, `${num(n)} × ${num(f(t) ** 2)} = ${whole(n * f(t) ** 2)}`] },
          { value: n * (1 - p), why: `That many come out ${up ? "down" : "up"}.`, mistake: "another-question", work: [`${num(n)} − ${whole(n * p)} = ${whole(n * (1 - p))}`] },
          { value: n / 2, why: "The two beams share evenly only at 90°.", mistake: "equal-shares", work: [`${num(n)} / 2 = ${num(n / 2)}`] },
          { value: n * Math.abs(f(t / 2)), why: "You multiplied by the amplitude. Counts go with its square.", mistake: "amplitude-is-chance", work: [`${num(n)} × ${dec(f(t / 2), 4)} = ${whole(n * f(t / 2))}`] },
        ],
        solution: [`Half of ${t}° is ${num(t / 2)}°.`, `The amplitude for ${word} has the size ${name} ${num(t / 2)}° = ${squared(f(t / 2)).x}, and the chance is its square, ${pct(p)} percent.`, `Out of ${num(n)} that makes about ${whole(n * p)}.`],
        sense: `Do it again, and the number will differ a little, by about ${num(Math.sqrt(n * p * (1 - p)), 1)}. Only the chance is fixed.`,
        proof: () => n * agree(line(0), line(up ? t : 180 - t, up ? 0 : 180)),
      });
    }
    if (kind === 8) {
      const [words, k] = r.pick([["equal to the tilt itself", 1], ["a third of the tilt", 1 / 3], ["a quarter of the tilt", 1 / 4], ["three quarters of the tilt", 3 / 4], ["two thirds of the tilt", 2 / 3], ["one and a half times the tilt", 3 / 2], ["twice the tilt", 2], ["three times the tilt", 3]] as const), who = r.pick(PEOPLE);
      return either(r, "°", "An up is surely down when its amplitude for up is zero. At which g is the cosine zero for the first time?", {
        question: `${who} plays with the rule. Suppose the amplitude to stay up were cos g, with g ${words}. At which tilt would an up be surely down for the first time?`,
        right: { value: 90 / k, why: `Surely down means that cos g is 0, so g is 90°. With g ${words}, that is a tilt of ${num(90 / k)}°.` },
        wrong: [
          { value: 180, why: "That is what nature does, and it needs g to be half the tilt. The question asks what the changed rule would say.", mistake: "another-question", work: ["Upside down is 180°"] },
          { value: 180 / k, why: "You looked for the place where cos g is −1. Its square is 1, and that is a sure up again.", mistake: "amplitude-is-chance", work: [`cos 180° = −1, so g = 180°`, `The tilt is ${num(180 / k)}°`] },
          { value: 90, why: "90° is the g that is needed. The tilt that belongs to it is still to be found.", mistake: "whole-angle", work: ["cos 90° = 0, so 90°"] },
          { value: 90 * k, why: "You turned the rule over. It gives g from the tilt, and you want the tilt from g.", mistake: "whole-angle", work: [`g is ${words}: ${num(90 * k)}°`] },
        ],
        solution: ["Surely down means no amplitude for up: cos g = 0.", "The first angle with that cosine is g = 90°.", `g is ${words}, so the tilt is ${num(90 / k)}°.`, "In nature it happens at 180°, and only g = half the tilt does that."],
        sense: k === 1 ? "With light it really is so: a filter turned by 90° stops everything." : `A machine at ${num(90 / k)}° is not one that stands on its head, so nature does not follow this rule.`,
        proof: () => { let tilt = 0; while (Math.cos((k * tilt * Math.PI) / 180) > 0) tilt += 0.01; return tilt; },
      });
    }
    const a = r.pick([10, 15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70]), s = pct(cos(a) ** 2);
    return either(r, "°", "Light has its two opposite states 90° apart in the room. The electron has them 180° apart.", {
      question: `Light that is polarized upright meets a filter turned by ${a}°. The share cos² ${a}° = ${s} percent passes. By how many degrees must a machine be tilted so that the same share of ups comes out up?`,
      right: { value: 2 * a, why: `For the electron the cosine takes half the tilt. Half the tilt must be ${a}°, so the tilt is ${2 * a}°.` },
      wrong: [
        { value: a, why: `At ${a}° an electron has the squared cosine of ${num(a / 2)}°, which is ${pct(cos(a / 2) ** 2)} percent. The rule for light has no half in it.`, mistake: "whole-angle", work: ["The same share, the same angle"] },
        { value: a / 2, why: "You halved in the wrong direction. The machine has to turn farther than the filter, not less.", mistake: "whole-angle", work: [`${a}° / 2 = ${num(a / 2)}°`] },
        { value: 180 - 2 * a, why: "There this is the share that comes out down.", mistake: "another-question", work: [`sin ${num(90 - a)}° = cos ${a}°`, `2 × ${num(90 - a)}° = ${180 - 2 * a}°`] },
      ],
      solution: [`Light: the filter passes cos² of the angle in the room, here cos² ${a}° = ${s} percent.`, "Electron: up again has cos² of half the tilt.", `The shares are equal when half the tilt is ${a}°, so the tilt is ${2 * a}°.`],
      sense: "Go to the extreme: light is stopped at 90°, and an up is surely down at 180°, twice as far.",
      proof: () => solve((x) => agree(line(0), line(x)) - cos(a) ** 2, 0, 180),
    });
  }
  const kind = r.int(0, 9), many = r.pick(MANY);
  if (kind < 5) {
    const step = r.pick([10, 12, 15, 18, 20, 22.5, 30, 36, 40, 45]), n = r.int(3, 9), total = n * step, p = cos(step / 2) ** 2, all = p ** n, w = cos(step) ** 2, x = squared(cos(step / 2));
    if (total > 180) return null;
    return either(r, "%", "What share passes one filter? Each filter meets electrons that are up along the line of the one before it.", {
      question: `All ${many} in a beam are up. They go through ${n} filters. Each filter keeps only what comes out up along its own line, and each one is tilted ${num(step)}° farther than the one before, beginning with ${num(step)}°. What percent get through all of them?`,
      right: { value: 100 * all, why: `Each filter passes the squared cosine of ${num(step / 2)}°, ${dec(p)}. And ${chainOf(p, n)} multiplied ${n} times is ${pct(all)} percent.` },
      wrong: r.shuffle([
        { value: 100 * cos(total / 2) ** 2, why: `You compared the last filter, at ${num(total)}°, with the start. But each filter gives a new state, and the next one meets only that.`, mistake: "remembers-start", work: [`${n} × ${num(step)}° = ${num(total)}°`, `cos² ${num(total / 2)}° = ${pct(cos(total / 2) ** 2)} percent`] },
        { value: 100 * w ** n, why: `In each step you took the cosine of ${num(step)}°. The states are only ${num(step / 2)}° apart.`, mistake: "whole-angle", work: [`cos² ${num(step)}° = ${chainOf(w, n)}`, `Multiplied ${n} times: ${pct(w ** n)} percent`] },
        { value: 100 * p, why: "That share passes one filter. The others take their share too.", mistake: "one-part-only", work: [`cos² ${num(step / 2)}° = ${pct(p)} percent`] },
        { value: 100 * (1 - n * (1 - p)), why: "You took away the same number at every filter. But each filter takes a share of what is left.", mistake: "evenly", work: [`Lost in each filter: ${pct(1 - p)} percent`, `100 − ${n} × ${pct(1 - p)} = ${pct(1 - n * (1 - p))} percent`] },
        { value: 100 * p ** (n / 2), why: `You multiplied the amplitudes, ${n} times the cosine. The chance is the square of that.`, mistake: "amplitude-is-chance", work: [`cos ${num(step / 2)}° = ${chainOf(cos(step / 2), n)}`, `Multiplied ${n} times: ${pct(p ** (n / 2))} percent`] },
      ].filter((v) => v.value >= 0)),
      solution: [`The first filter is ${num(step)}° away from up. Half of that is ${num(step / 2)}°, cos ${num(step / 2)}° = ${x.x}, and the share that passes is ${dec(p)}.`, "What has passed is up along the line of this filter. The next one is again tilted by the same step against that line.", `So every filter passes the same share, and the shares multiply: ${chainOf(p, n)} × ${chainOf(p, n)} and so on, ${n} times.`, `That makes ${pct(all)} percent.`],
      sense: total === 180 ? "With the last filter alone nothing would get through. Each small question turns the electron along a little." : `With the last filter alone, at ${num(total)}°, it would be ${pct(cos(total / 2) ** 2)} percent. ${all > cos(total / 2) ** 2 ? "More filters let more pass." : "Here the many filters cost more."}`,
      proof: () => { let left = 100, now = line(0); for (let i = 1; i <= n; i++) { const next = line(i * step); left *= agree(now, next); now = next; } return left; },
    });
  }
  if (kind < 9) {
    const a = r.pick([30, 40, 50, 60, 70, 80, 90, 100, 120]), up = r.chance(0.5), n = r.pick([1000, 2000, 4000, 10000]), p1 = cos(a / 2) ** 2, last = up ? p1 : 1 - p1, p = p1 * last, word = up ? "up" : "down", x = squared(cos(a / 2));
    return either(r, many, "Follow the beam. How many pass the first machine, and which state are they in then?", {
      question: `${num(n)} ${many}, all surely up, reach a machine tilted by ${a}°. Its lower beam is shut, its upper beam goes on to an upright machine. About how many come out ${word} there?`,
      right: { value: n * p, why: `${whole(n * p1)} pass the tilted machine. They are up along its line now, ${a}° away from the vertical, and ${pct(last)} percent of these come out ${word}.` },
      wrong: [
        ...(up ? [{ value: n * p1, why: `So many pass the tilted machine. You then took all of them for ups. But they are up along its line now, and the upright machine asks them anew.`, mistake: "remembers-start", work: [`${num(n)} × ${num(p1)} = ${whole(n * p1)}, all still up`] }] : [{ value: n * last, why: `You forgot what the tilted machine stopped. Only ${whole(n * p1)} reach the last one.`, mistake: "one-part-only", work: [`${num(n)} × ${num(last)} = ${whole(n * last)}`] }]),
        { value: n * p1 * (1 - last), why: `That many come out ${up ? "down" : "up"}.`, mistake: "another-question", work: [`${whole(n * p1)} × ${num(1 - last)} = ${whole(n * p1 * (1 - last))}`] },
        { value: n * cos(a) ** 2 * (up ? cos(a) ** 2 : sin(a) ** 2), why: `You worked with the whole ${a}° in both steps. The states are only ${num(a / 2)}° apart.`, mistake: "whole-angle", work: [`cos² ${a}° = ${pct(cos(a) ** 2)} percent`, `${num(n)} × ${num(cos(a) ** 2)} × ${num(up ? cos(a) ** 2 : sin(a) ** 2)} = ${whole(n * cos(a) ** 2 * (up ? cos(a) ** 2 : sin(a) ** 2))}`] },
        { value: (n * p1) / 2, why: "What passed the tilted machine is not shared out evenly by the next one, unless the two are 90° apart.", mistake: "equal-shares", work: [`${whole(n * p1)} / 2 = ${whole((n * p1) / 2)}`] },
      ].filter((v) => v.value > 0),
      solution: [`First machine: the squared cosine of ${num(a / 2)}° is ${x.x}² = ${dec(p1, 4)}. So ${whole(n * p1)} ${many} go on.`, `They are now surely up along a line that leans by ${a}°.`, `Seen from there the vertical is ${a}° away. The chance of ${word} is ${up ? `again ${dec(p1, 4)}` : `the squared sine of ${num(a / 2)}°, ${dec(last, 4)}`}.`, `${whole(n * p1)} × ${dec(last, 4)} = ${whole(n * p)}.`],
      sense: up ? "Without the tilted machine every one would come out up. The question in between has cost a good part of them." : "Without the tilted machine none would come out down. The question in between has turned some of them over.",
      proof: () => { const [u, d] = send(tiltBy(a), [[1, 0], [0, 0]]); void d; const [u2, d2] = send(tiltBy(-a), [u, [0, 0]]); return n * chance(up ? u2 : d2); },
    });
  }
  const T = r.pick([55, 60, 65, 70, 75, 80, 85, 88, 90, 92]), through = (n: number) => 100 * cos(90 / n) ** (2 * n), first = (f: (n: number) => number) => { let n = 2; while (f(n) < T) n++; return n; }, n = first(through), wide = first((k) => 100 * cos(180 / k) ** (2 * k)), one = first((k) => 100 * cos(90 / k) ** 2), half = first((k) => 100 * cos(45 / k) ** (2 * k));
  return either(r, "filters", "With n filters each step is 180° / n, and half of that goes into the cosine. Try a few n.", {
    question: `You want to turn ${many} from up to down with a row of filters. All steps are equal, and the last filter stands on its head, at 180°. At least ${T} percent shall get through. How many filters do you need?`,
    right: { value: n, why: `With ${n} filters each step is ${num(180 / n)}°, and the squared cosine of ${num(90 / n)}°, multiplied ${n} times, gives ${num(through(n))} percent. With ${n - 1} it is only ${num(through(n - 1))}.` },
    wrong: [
      { value: wide, why: "You put the whole step into the cosine. With half of it far fewer filters are enough.", mistake: "whole-angle", work: [`cos² of ${num(180 / wide)}°, multiplied ${wide} times: ${num(100 * cos(180 / wide) ** (2 * wide))} percent`] },
      { value: one, why: `With ${one} each single filter passes ${T} percent or more. But all of them together must do it.`, mistake: "one-part-only", work: [`cos² ${num(90 / one)}° = ${num(100 * cos(90 / one) ** 2)} percent`] },
      { value: half, why: `With ${half} you get them only halfway, to a line at 90°. The second half of the way costs as much again.`, mistake: "one-part-only", work: [`cos² ${num(45 / half)}°, multiplied ${half} times: ${num(100 * cos(45 / half) ** (2 * half))} percent`] },
    ],
    solution: [`With n filters each one is tilted by 180° / n against the one before. The cosine takes half of it, 90° / n.`, "The share that gets through all of them is cos²(90° / n), multiplied n times.", `Try: ${[n - 2, n - 1, n].filter((k) => k > 1).map((k) => `${k} filters give ${num(through(k))} percent`).join(", ")}.`, `So ${n} is the first number that is enough.`],
    sense: "The more filters, the more get through. With very many, small steps, the electron is led over to down almost without loss.",
    proof: () => { for (let k = 1; ; k++) { let left = 100; for (let i = 1; i <= k; i++) left *= agree(line(((i - 1) * 180) / k), line((i * 180) / k)); if (left >= T) return k; } },
  });
};

/** "C₊ = 0.6 and C₋ = −0.8" */
const pair = (a: number, b: number) => `C₊ = ${dec(a)} and C₋ = ${dec(b)}`;

const addThenSquare = (r: Random, level: Level): Made | null => {
  const [a, size] = r.pick(PAIRS), b = r.chance(0.35) ? -size : size, who = r.pick(ONE), t = r.pick([30, 40, 50, 60, 80, 90, 100, 120, 130, 140]), h = t / 2, up = r.chance(0.6), word = up ? "up" : "down";
  const t1 = up ? cos(h) : -sin(h), t2 = up ? sin(h) : cos(h), w = twoWays(t1, a, t2, b), A = t1 * a, B = t2 * b, S = A + B, p = S * S, mix = A * A + B * B;
  if (p < 0.02 || p > 0.985 || Math.abs(A) < 0.05 || Math.abs(B) < 0.05) return null;
  // Another way: the line along which this electron is surely up, against the line of the machine.
  const electron = line(2 * degrees(Math.atan2(Math.abs(b), a)), b < 0 ? 180 : 0), machine = line(up ? t : 180 - t, up ? 0 : 180);
  if (level === 1) {
    const { A: x, B: y, S: z } = w;
    if ([x, y].some((n) => n.replace("−", "").length > 5)) return null;
    return either(r, "%", "Same end, no record. So put the two amplitudes together first, with their signs. Square at the end.", {
      question: `${who} can come out ${word} in a tilted machine in two ways: by way of “up before” with the amplitude ${x}, and by way of “down before” with ${y}. Nothing records which way it was. What is the chance of ${word}, in percent?`,
      right: { value: 100 * p, why: `The amplitudes add to ${z}, and squared that is ${w.sq} percent.` },
      wrong: [
        { value: 100 * mix, why: "You squared each way and added the two chances. That is right only if something records the way.", mistake: "chances-for-arrows", work: [`${held(x)}² = ${pct(back(x) ** 2)} percent and ${held(y)}² = ${pct(back(y) ** 2)} percent`, `Together ${pct(mix)} percent`] },
        { value: 100 * (Math.abs(A) + (A * B < 0 ? Math.abs(B) : -Math.abs(B))) ** 2, why: A * B < 0 ? "The two amplitudes point against each other, one is below zero. You added their sizes." : "The two amplitudes have the same sign. You took one from the other.", mistake: "lost-sign", work: [added(x, y, true)] },
        { value: 100 * Math.abs(S), why: `${z} is the amplitude. The chance is its square.`, mistake: "amplitude-is-chance", work: [`${w.sum}, so ${num(100 * Math.abs(S))} percent`] },
        { value: 100 * A * A, why: "That is one of the two ways alone.", mistake: "one-part-only", work: [`${held(x)}² = ${pct(back(x) ** 2)} percent`] },
      ],
      solution: ["Two ways lead to the same end, and nothing tells them apart. So add the amplitudes.", `${w.sum}.`, `Square the sum: ${held(z)}² is ${w.sq} percent.`],
      sense: A * B > 0 ? `The two ways help each other, so it is more than the ${pct(mix)} percent of the added chances.` : `The two ways work against each other, so it is less than the ${pct(mix)} percent of the added chances.`,
      proof: () => 100 * agree(electron, machine),
    });
  }
  const given = `(Half of ${t}° has the cosine ${dec(cos(h))} and the sine ${dec(sin(h))}.)`;
  if (level === 2) return either(r, "%", `Use the ${up ? "upper" : "lower"} line of the table for a tilt: ${up ? "cos × C₊ + sin × C₋" : "−sin × C₊ + cos × C₋"}, with half the tilt.`, {
    question: `${who} has the amplitudes ${pair(a, b)} in an upright machine. What is the chance, in percent, to find it ${word} in a machine tilted by ${t}° to the right?`,
    right: { value: 100 * p, why: `${w.first} and ${w.second}. Together ${w.S}, and squared that is ${w.sq} percent.` },
    wrong: [
      { value: 100 * mix, why: `You squared each way and added the chances. Nothing records whether it was up or down before, so the amplitudes add first.`, mistake: "chances-for-arrows", work: [`By way of up ${pct(A * A)} percent, by way of down ${pct(B * B)} percent`, `Both chances together: ${pct(mix)} percent`] },
      { value: 100 * (A - B) ** 2, why: `One sign went astray. ${up ? "In the upper line of the table both numbers are plus" : "In the lower line of the table the sine has a minus"}${b < 0 ? ", and C₋ brings its own minus" : ""}.`, mistake: "lost-sign", work: [added(w.A, w.B, true), `Squared: ${pct((A - B) ** 2)} percent`] },
      { value: 100 * ((up ? cos(t) : -sin(t)) * a + (up ? sin(t) : cos(t)) * b) ** 2, why: `You put ${t}° into the table. It wants half the tilt, ${num(h)}°.`, mistake: "whole-angle", work: [`cos ${t}° = ${dec(cos(t))} and sin ${t}° = ${dec(sin(t))}`, `Squared at the end: ${pct(((up ? cos(t) : -sin(t)) * a + (up ? sin(t) : cos(t)) * b) ** 2)} percent`] },
      { value: 100 * (1 - p), why: `That is the chance of ${up ? "down" : "up"}.`, mistake: "another-question", work: [`100 − ${w.sq} = ${others(p)} percent`] },
    ],
    solution: [`The table wants half the tilt: ${num(h)}°, with the cosine ${dec(cos(h))} and the sine ${dec(sin(h))}.`, `By way of up: ${w.first}. By way of down: ${w.second}.`, `Same end, no record, so add: ${w.sum}.`, `Square: ${w.sq} percent. The other beam gets the remaining ${others(p)} percent.`],
    sense: `Shuffled ups and downs would give ${pct(mix)} percent. The difference comes from the two amplitudes ${A * B > 0 ? "helping" : "hindering"} each other.`,
    proof: () => 100 * agree(electron, machine),
  });
  const kind = r.int(0, 2), n = r.pick([1000, 2000, 5000]), many = r.pick(MANY);
  if (kind === 0) return either(r, many, "The trace tells the two ways apart. What do you add then, amplitudes or chances?", {
    question: `${num(n)} ${many} with the amplitudes ${pair(a, b)} pass an upright machine. It stops none of them, but each one leaves a trace that shows whether it took the upper or the lower beam. Then comes a machine tilted by ${t}° to the right. About how many come out ${word}? ${given}`,
    right: { value: n * mix, why: `With a record the chances add: ${pct(A * A)} percent by way of up and ${pct(B * B)} percent by way of down make ${pct(mix)} percent.` },
    wrong: [
      { value: n * p, why: "You added the amplitudes first. That is right only if nothing in the world shows the way. Here a trace does.", mistake: "hidden-means-nothing", work: [w.sum, `Squared: ${w.sq} percent`] },
      { value: n * A * A, why: "Those are the ones that came by the upper beam. Others came by the lower one.", mistake: "one-part-only", work: [`${num(n)} × ${num(A * A)} = ${whole(n * A * A)}`] },
      { value: n * (1 - mix), why: `So many come out ${up ? "down" : "up"}.`, mistake: "another-question", work: [`${num(n)} − ${whole(n * mix)} = ${whole(n * (1 - mix))}`] },
      { value: n / 2, why: "Two beams need not share evenly. Work out the chance for each way.", mistake: "equal-shares" },
    ],
    solution: ["The trace tells the two ways apart, so each way has its own chance, and the chances add.", `By way of up: ${dec(a)}² × ${dec(Math.abs(t1))}² is ${pct(A * A)} percent.`, `By way of down: ${dec(size)}² × ${dec(Math.abs(t2))}² is ${pct(B * B)} percent.`, `Together ${pct(mix)} percent, and of ${num(n)} that is about ${whole(n * mix)}.`],
    sense: `Without the trace it would be ${w.sq} percent. The trace has cut the link between the two amplitudes.`,
    // Sort them first: so many ups and so many downs, and each heap meets the tilted machine by itself.
    proof: () => n * (a * a * agree(line(0), machine) + b * b * agree(line(180), machine)),
  });
  if (kind === 1) {
    const gap = 100 * (p - mix), who2 = r.pick(PEOPLE);
    if (Math.abs(gap) < 4) return null;
    return either(r, "percentage points", "Work out both forecasts: once with the amplitudes added, once with the chances added.", {
      question: `${capital(many)} have the amplitudes ${pair(a, b)}. ${who2} thinks: “Each is really up or really down.” For a machine tilted by ${t}° to the right ${who2} therefore adds chances. By how many percentage points is that forecast for ${word} too ${gap > 0 ? "low" : "high"}? ${given}`,
      right: { value: Math.abs(gap), why: `The amplitudes give ${w.sq} percent, the added chances ${pct(mix)} percent. The difference is ${num(Math.abs(gap))}.` },
      wrong: [
        { value: Math.abs(gap) / 2, why: "The square of a sum holds the product of the two amplitudes twice. You counted it once.", mistake: "one-part-only", work: [`${held(dec(A, 4))} × ${held(dec(B, 4))} = ${dec(A * B, 4)}`] },
        { value: 100 * p, why: "That is what the experiment finds. The question asks how far the forecast is away from it.", mistake: "another-question", work: [`${w.sum}`, `Squared: ${w.sq} percent`] },
        { value: 100 * mix, why: `That is ${who2}'s forecast itself.`, mistake: "another-question", work: [`${pct(A * A)} + ${pct(B * B)} = ${pct(mix)} percent`] },
      ],
      solution: [`${who2}'s way: ${pct(A * A)} percent by way of up and ${pct(B * B)} percent by way of down, ${pct(mix)} percent together.`, `The right way: ${w.sum}, and squared that is ${w.sq} percent.`, `The difference is ${num(Math.abs(gap))} percentage points.`, "It is exactly twice the product of the two amplitudes. That piece appears when you square a sum, and the added chances do not have it."],
      sense: `The product of the two amplitudes is ${A * B > 0 ? "above zero, so they help each other, and the forecast without it is too low" : "below zero, so they work against each other, and the forecast without it is too high"}.`,
      proof: () => 100 * Math.abs(agree(electron, machine) - a * a * agree(line(0), machine) - b * b * agree(line(180), machine)),
    });
  }
  const s = r.pick([20, 30, 40, 50, 60, 70, 80]), c1 = cos(h), c2 = cos(s / 2), z = twoWays(c1, c2, -sin(h), sin(s / 2)), end = cos((t + s) / 2), roads = (c1 * c2) ** 2 + (sin(h) * sin(s / 2)) ** 2;
  if (end * end < 0.03) return null;
  return either(r, "%", "With both beams joined again and no record, two ways lead on: up in the first machine, or down in it.", {
    question: `${who} is surely up. It passes a machine tilted by ${t}° to the right, whose two beams are joined again without leaving any trace. Then it meets a second machine that leans ${s}° farther to the right than the first. What is the chance of up there, in percent?`,
    right: { value: 100 * end * end, why: `The two ways give ${z.sum}, and squared that is ${z.sq} percent. It is the same as one tilt of ${t + s}°.` },
    wrong: [
      { value: 100 * roads, why: "You added the chances of the two ways through the first machine. But it leaves no trace, so the amplitudes add.", mistake: "chances-for-arrows", work: [`By up: ${pct((c1 * c2) ** 2)} percent, by down: ${pct((sin(h) * sin(s / 2)) ** 2)} percent`, `Together ${pct(roads)} percent`] },
      { value: 100 * (c1 * c2) ** 2, why: "You followed only the way that stays up twice. It can also go down and come back.", mistake: "one-part-only", work: [`cos² ${num(h)}° × cos² ${num(s / 2)}° = ${pct((c1 * c2) ** 2)} percent`] },
      { value: 100 * cos((t - s) / 2) ** 2, why: "Going down has a minus sign in the table and coming back has none. You lost the minus.", mistake: "lost-sign", work: [`${dec(c1 * c2)} + ${dec(sin(h) * sin(s / 2))} = ${dec(cos((t - s) / 2))}`] },
      { value: 100 * cos(t + s) ** 2, why: `The two tilts do add up to ${t + s}°. But the cosine wants half of that.`, mistake: "whole-angle", work: [`cos² ${t + s}° = ${pct(cos(t + s) ** 2)} percent`] },
    ],
    solution: ["Nothing shows which beam it took in the first machine, so add the amplitudes of the two ways.", `Up and up again: ${z.first}.`, `Down and back up: ${z.second}. The minus belongs to going down.`, `Together ${z.sum}, and squared that is ${z.sq} percent.`, `The short way: two tilts make one tilt of ${t + s}°, and the cosine of ${num((t + s) / 2)}° is ${z.S}.`],
    sense: "A machine that is fully open and leaves no trace is as good as none. Only the last line counts.",
    proof: () => 100 * agree(line(0), line(t + s)),
  });
};

const SIDES = [["toward x", 0, ""], ["toward y", 90, " i"], ["away from x", 180, "−"], ["away from y", 270, "− i"]] as const;

const anyDirection = (r: Random, level: Level): Made | null => {
  const [a, b] = r.pick(PAIRS), who = r.pick(ONE), tilt = 2 * degrees(Math.acos(a));
  if (level === 1) {
    if (r.chance(0.5)) {
      const f = r.pick([20, 30, 40, 50, 60, 70, 80, 110, 120, 140]), up = r.chance(0.5), mine = up ? a : b, word = up ? "up" : "down", s = squared(cos(f / 2));
      return either(r, "%", "Does the up of the machine point somewhere new after this turn?", {
        question: `${who} has the amplitudes ${pair(a, b)}. You turn the measuring machine by ${f}° about the vertical, without leaning it. What is the chance, in percent, that it finds ${word}?`,
        right: { value: 100 * mine * mine, why: `The machine still asks about the vertical. The turn only turns the two arrows, and their sizes stay. So it is ${dec(mine)}², ${pct(mine * mine)} percent, as before.` },
        wrong: [
          { value: 100 * mine * mine * cos(f / 2) ** 2, why: "You multiplied with the squared cosine of half the turn. That belongs to a tilt. Here the up of the machine has not moved.", mistake: "wrong-turn", work: [`${dec(mine)}² × ${s.x}² is ${pct(mine * mine * cos(f / 2) ** 2)} percent`] },
          { value: 100 * mine, why: `${dec(mine)} is the amplitude. The chance is its square.`, mistake: "amplitude-is-chance", work: [`${dec(mine)}, so ${num(100 * mine)} percent`] },
          { value: 100 * (1 - mine * mine), why: `That is the chance of ${up ? "down" : "up"}.`, mistake: "another-question", work: [`${dec(up ? b : a)}² is ${pct(1 - mine * mine)} percent`] },
          { value: 50, why: "The turn has not made up and down equally likely. It has not touched them at all.", mistake: "equal-shares" },
        ],
        solution: ["A turn about the vertical leaves the up of the machine where it was.", `So the sizes of the two amplitudes stay ${dec(a)} and ${dec(b)}. One arrow turns by ${num(f / 2)}° and the other by ${num(f / 2)}° the other way.`, `The chance of ${word} is the square of the size: ${dec(mine)}² is ${pct(mine * mine)} percent.`],
        sense: "Whoever asks only about up and down never notices such a turn. Whoever asks about a sideways line does.",
        proof: () => { const [u, d] = send(swingBy(f), [[a, 0], [b, 0]]); return 100 * chance(up ? u : d); },
      });
    }
    const down = r.chance(0.4), n = degrees(Math.acos(a)), m = 90 - n;
    return either(r, "°", `${down ? `${dec(b)} is the sine` : `${dec(a)} is the cosine`} of half the tilt.`, {
      question: down
        ? `${who} is surely up along a line that leans toward x. Its amplitude for down along the vertical is C₋ = ${dec(b)}. By how many degrees does the line lean from the vertical? (The sine of ${num(n, 4)}° is ${dec(b)}, and the cosine of ${num(m, 4)}° is ${dec(b)}.)`
        : `${who} has the amplitudes ${pair(a, b)}. It is surely up along some line. By how many degrees does this line lean from the vertical? (The cosine of ${num(n, 4)}° is ${dec(a)}, and the cosine of ${num(m, 4)}° is ${dec(b)}.)`,
      right: { value: 2 * n, why: `${down ? `C₋ is the sine` : `C₊ is the cosine`} of half the tilt. Half the tilt is ${num(n, 4)}°, so the tilt is ${num(2 * n)}°.` },
      wrong: [
        { value: n, why: `${num(n, 4)}° is half the tilt, the angle between the states. The line in the room leans twice as far.`, mistake: "whole-angle", work: [`${down ? `sin ${num(n, 4)}° = ${dec(b)}` : `cos ${num(n, 4)}° = ${dec(a)}`}, so ${num(n, 4)}°`] },
        { value: 2 * m, why: down ? "You took the cosine. For down it is the sine of half the tilt." : `You used the amplitude for down. ${num(2 * m)}° is how far the line is away from pointing straight down.`, mistake: "another-question", work: [`2 × ${num(m, 4)}° = ${num(2 * m)}°`] },
        { value: 2 * degrees(Math.acos(a * a)), why: "You squared first. The angle belongs to the amplitude, and the chance comes afterwards.", mistake: "amplitude-is-chance", work: [`${down ? `1 − ${dec(b)}²` : `${dec(a)}²`} = ${dec(a * a, 4)}, the cosine of ${num(degrees(Math.acos(a * a)))}°`, `2 × ${num(degrees(Math.acos(a * a)))}° = ${num(2 * degrees(Math.acos(a * a)))}°`] },
      ],
      solution: ["For an electron that is up along a line with the tilt θ, C₊ is cos(θ/2) and C₋ has the size sin(θ/2).", `${down ? `sin ${num(n, 4)}° = ${dec(b)}` : `cos ${num(n, 4)}° = ${dec(a)}`}, so half the tilt is ${num(n, 4)}°.`, `The tilt is twice that: ${num(2 * n)}°.`],
      sense: a * a > 0.52 ? "Up is more likely than down, so the line must lean by less than 90°." : a * a < 0.48 ? "Down is more likely than up, so the line must lean by more than 90°." : "Up and down are equally likely, so the line must lie flat.",
      proof: () => solve((x) => agree(line(0), line(x)) - a * a, 0, 180),
    });
  }
  if (level === 2) {
    if (r.chance(0.55)) {
      const T = r.pick([12, 18, 24, 36, 40, 60, 72]), f = r.pick([30, 40, 45, 60, 80, 90, 100, 120, 135, 150, 200, 210, 240, 270]), t = (T * f) / 360, x = squared(cos(f / 2)), turns = r.chance(0.5);
      if (!Number.isInteger(2 * t) || t < 1.4) return null;
      return either(r, "%", "How far has the spin gone around? The two arrows have parted by that angle, and each has turned by half of it.", {
        question: turns
          ? `Electrons that are surely up along x sit in a magnetic field that points straight up. It turns every spin about the vertical, once around in ${T} billionths of a second. You measure along x after ${num(t)} billionths of a second. What percent come out up?`
          : `Electrons are surely up along x. You turn the measuring machine by ${f}° about the vertical, and with it the line x of the machine. What percent come out up along this new line?`,
        right: { value: 100 * cos(f / 2) ** 2, why: `The two lines are ${f}° apart. Half of that is ${num(f / 2)}°, and the squared cosine is ${x.sq} percent.` },
        wrong: [
          { value: 100 * cos(f) ** 2, why: `You took the cosine of ${f}°. Each arrow turns only half as far, one ahead and one back.`, mistake: "whole-angle", work: [`cos² ${f}° = ${pct(cos(f) ** 2)} percent`] },
          { value: 100, why: "Nothing changes for up and down along the vertical. But here somebody asks about a sideways line, and there the angle between the arrows counts.", mistake: turns ? "hidden-means-nothing" : "wrong-turn", work: ["The sizes stay, so nothing changes"] },
          { value: 50, why: "Half and half is what the upright question gives. Along x the two arrows have to be added.", mistake: "equal-shares" },
          { value: 100 * Math.abs(cos(f / 2)), why: "That is the size of the amplitude. Square it.", mistake: "amplitude-is-chance", work: [`cos ${num(f / 2)}° = ${x.x}`] },
        ],
        solution: [turns ? `In ${num(t)} of the ${T} billionths of a second the spin goes ${num(t)}/${T} of the way around, which is ${f}°.` : `Seen from the machine the electron has gone around by ${f}° in the flat plane.`, `The two amplitudes are arrows of the size 0.707. One turns by ${num(f / 2)}°, the other by ${num(f / 2)}° the other way.`, "Along x each brings half an arrow. The parts to the side cancel, and what is left straight ahead is the cosine.", `cos ${num(f / 2)}° = ${x.x}, and squared that is ${x.sq} percent.`],
        sense: f > 180 ? "It is past the half turn, and on its way back to a sure up along x." : f === 90 ? "A quarter turn brings it to y, just as far from x as from its opposite." : "At half a turn it would be zero, because then it points the opposite way.",
        proof: () => 100 * agree(line(90, 0), line(90, f)),
      });
    }
    const [side, ahead, mark] = r.pick(SIDES), [other] = SIDES[(SIDES.findIndex((q) => q[0] === side) + r.pick([1, 3])) % 4], deg = num(tilt), half = num(tilt / 2, 4), sizeB = dec(b), second = mark === " i" ? `${sizeB} i` : mark === "−" ? `−${sizeB}` : mark === "− i" ? `−${sizeB} i` : sizeB;
    const name = (lean: string, to: string) => (lean === "90" ? `Flat, pointing ${to}` : `Leaning ${lean}° from the vertical, ${to}`);
    return {
      question: `${who} has the amplitudes C₊ = ${dec(a)} and C₋ = ${second}. Along which line is it surely up? (The cosine of ${half}° is ${dec(a)}.)`,
      right: { text: name(deg, side), value: name(deg, side), why: `The size ${dec(a)} is the cosine of half the tilt, and ${ahead === 0 ? "the two arrows point the same way, which means toward x" : `the second arrow is ${ahead}° ahead of the first, which means ${side}`}.` },
      wrong: [
        ...(Math.abs(a - b) < 0.01 ? [] : [{ text: name(num(180 - tilt), side), value: name(num(180 - tilt), side), why: `You read the tilt from C₋. But ${sizeB} is the sine of half the tilt, not the cosine.`, mistake: "another-question" }]),
        { text: name(half, side), value: name(half, side), why: `${half}° is half the tilt. The line leans twice as far.`, mistake: "whole-angle" },
        { text: name(deg, other), value: name(deg, other), why: `The tilt is right. The angle between the two arrows says to which side it leans, and here it is ${ahead}°.`, mistake: other === "toward x" ? "hidden-means-nothing" : "lost-sign" },
      ],
      solution: [`The sizes give the tilt. ${dec(a)} is the cosine of ${half}°, so the tilt is ${deg}°.`, `The angle between the arrows gives the side. ${ahead === 0 ? "Both point straight ahead, so the angle is 0°" : ahead === 180 ? "The minus sign is half a turn, 180°" : ahead === 90 ? "The factor i is a quarter turn ahead, 90°" : "The factor −i is a quarter turn back, which is the same as 270° ahead"}.`, `Counted from x toward y, ${ahead}° means ${side}.`],
      sense: `Check: ${dec(a)}² + ${sizeB}² = 1, so these are the two amplitudes of one electron.`,
      proof: () => {
        // Try every line on the list, and take the one along which it is certain to be up.
        for (const lean of [tilt, 180 - tilt, tilt / 2]) for (const [to, angle] of SIDES) {
          const [u] = send(tiltBy(lean), send(swingBy(angle), [[a, 0], turned(ahead, b)]));
          if (chance(u) > 1 - 1e-9) return name(num(lean), to);
        }
        return "none";
      },
    };
  }
  const f = r.pick([30, 40, 50, 60, 70, 80, 100, 110, 120, 130, 140, 150]), t = r.pick([90, 90, 60, 120]), c = cos(t / 2), s = sin(t / 2), A = c * a, B = s * b, side = B * cos(f), p = A * A + B * B + 2 * A * B * cos(f), up = r.chance(0.7), value = 100 * (up ? p : 1 - p);
  if (value < 4 || value > 97) return null;
  const word = up ? "up" : "down", give = (x: number) => 100 * (up ? x : 1 - x), rest = (x: number) => (up ? "" : `, which leaves ${pct(1 - x)} percent for down`);
  return either(r, "%", "Two arrows with an angle between them: the square of the sum is A² + B² + 2 A B cos of that angle.", {
    question: `${who} has two amplitudes with the sizes ${dec(a)} for up and ${dec(b)} for down. The arrow for down is ${f}° ahead of the arrow for up. What is the chance, in percent, to find it ${word} in a machine tilted by ${t}° toward x? (Half of ${t}° has the cosine ${dec(c)} and the sine ${dec(s)}.)`,
    right: { value, why: `The ways to up bring arrows of the sizes ${dec(A)} and ${dec(B)}, ${f}° apart. ${dec(A, 4)}² + ${dec(B, 4)}² + 2 × ${dec(A, 4)} × ${dec(B, 4)} × cos ${f}° is ${pct(p)} percent${rest(p)}.` },
    wrong: [
      { value: give((A + B) ** 2), why: "You added the sizes as if both arrows pointed the same way. They are not in line, and the angle between them counts.", mistake: "hidden-means-nothing", work: [`${dec(A)} + ${dec(B)} = ${dec(Number(dec(A)) + Number(dec(B)))}`, `Squared: ${pct((A + B) ** 2)} percent${rest((A + B) ** 2)}`] },
      { value: give(A * A + B * B), why: "You added the two chances. The piece with the cosine is missing, and it would be missing only if something recorded the way.", mistake: "chances-for-arrows", work: [`${pct(A * A)} + ${pct(B * B)} = ${pct(A * A + B * B)} percent${rest(A * A + B * B)}`] },
      { value: give((A + side) ** 2), why: "You counted only the part of the second arrow that points along the first. Its part to the side is there as well, and Pythagoras adds it.", mistake: "one-part-only", work: [`${dec(B, 4)} × cos ${f}° = ${dec(side, 4)}`, `(${dec(A, 4)} ${side < 0 ? "−" : "+"} ${dec(Math.abs(side), 4)})² is ${pct((A + side) ** 2)} percent${rest((A + side) ** 2)}`] },
      { value: give(1 - p), why: `That is the chance of ${up ? "down" : "up"}.`, mistake: "another-question" },
    ].filter((v) => v.value > 2 && (v.mistake !== "one-part-only" || (A + side) ** 2 > 0.01)),
    solution: [`By way of up: ${dec(c)} × ${dec(a)}, an arrow of the size ${dec(A)}. By way of down: ${dec(s)} × ${dec(b)}, an arrow of the size ${dec(B)}.`, `The second arrow is ${f}° ahead of the first, so they do not lie in one line.`, `Two arrows at an angle: the square of the sum is ${dec(A, 4)}² + ${dec(B, 4)}² + 2 × ${dec(A, 4)} × ${dec(B, 4)} × cos ${f}°.`, `${dec(A * A, 4)} + ${dec(B * B, 4)} ${cos(f) < 0 ? "−" : "+"} ${dec(Math.abs(2 * A * B * cos(f)), 4)} makes ${pct(p)} percent for up${rest(p)}.`],
    sense: f < 90 ? `The arrows are less than 90° apart, so they help each other on the way to up: more than ${pct(A * A + B * B)} percent.` : `The arrows are more than 90° apart, so they hinder each other on the way to up: less than ${pct(A * A + B * B)} percent.`,
    proof: () => give(agree(line(tilt, f), line(t))),
  });
};

/** Spin of the greatest kind that a nucleus shows, and how many protons and neutrons it is made of. */
const NUCLEI = [["helium-3", "½", 0.5, 3], ["deuterium", "1", 1, 2], ["lithium-6", "1", 1, 6], ["lithium-7", "3/2", 1.5, 7], ["beryllium-9", "3/2", 1.5, 9], ["boron-10", "3", 3, 10], ["nitrogen-14", "1", 1, 14], ["oxygen-17", "5/2", 2.5, 17], ["sodium-23", "3/2", 1.5, 23], ["aluminum-27", "5/2", 2.5, 27], ["potassium-40", "4", 4, 40], ["vanadium-51", "7/2", 3.5, 51], ["cobalt-59", "7/2", 3.5, 59], ["lutetium-176", "7", 7, 176]] as const;
/** How many millions of turns a second a neutron makes in one tesla. */
const NEUTRON = 29.16;
const sweep = (f: number) => { let a: C = [1, 0]; for (let i = 0; i < 720; i++) a = times(a, turned(f / 1440)); return a; };

const fullTurn = (r: Random, level: Level): Made | null => {
  const way = r.pick(["tilting it over and over", "turning it about its own up", "rolling it about the line of the beam"]);
  if (level === 1) {
    if (r.chance(0.5)) {
      const [a, size] = r.pick(PAIRS), b = r.sign() * size, n = r.int(1, 6), odd = n % 2 === 1, low = r.chance(0.5), mine = low ? b : a, name = low ? "C₋" : "C₊";
      const value = odd ? -mine : mine;
      return {
        question: `${r.pick(ONE)} has the amplitudes ${pair(a, b)}. You turn the measuring machine by ${n === 1 ? "one full turn" : `${n} full turns`}, ${way}, until it stands as before. What is ${name} now?`,
        right: { text: dec(value), value, why: `Each full turn puts a minus sign in front of both amplitudes. After ${n} ${n === 1 ? "turn" : "turns"} the signs are ${odd ? "turned around" : "back where they were"}.` },
        wrong: [
          { text: dec(-value), value: -value, why: odd ? "That is the old value. The machine stands as before, but the arrows have made only half as many turns." : `The arrows have made ${n / 2} full ${n === 2 ? "turn" : "turns"} by now, so they are home again.`, mistake: odd ? "once-around" : "lost-sign", work: [odd ? `${n} × 360° = ${num(n * 360)}°, back to the start` : `${n} full turns, and a minus sign in front`] },
          { text: dec(-Math.sign(mine) * (low ? a : size)), value: -Math.sign(mine) * (low ? a : size), why: "Up and down change places after half a turn. After full turns each is in its own place again.", mistake: "another-question", work: ["Up and down have changed places"] },
          { text: dec(mine * mine), value: mine * mine, why: "That is the chance. The question asks for the amplitude, with its sign.", mistake: "another-question", work: [`${held(dec(mine))}² = ${dec(mine * mine, 4)}`] },
        ],
        solution: ["The arrows turn half as far as the machine.", `The machine has turned by ${n} × 360° = ${num(n * 360)}°, so the arrows have turned by ${num(n * 180)}°.`, odd ? `That is ${n === 1 ? "half a turn" : `${num(n / 2)} turns`}: they point backward. So ${name} is ${dec(value)}.` : `That is ${n / 2 === 1 ? "one whole turn" : `${n / 2} whole turns`}: they point as at the start. So ${name} is ${dec(value)}.`],
        sense: "No count of ups and downs has changed. The sign shows only beside something that was not turned.",
        proof: () => times([mine, 0], sweep(n * 360))[0],
      };
    }
    const A = r.pick([60, 120, 240, 270, 300, 360, 420, 450, 480, 540, 600, 660, 720, 780, 840, 900, 1080, 1200, 1440]), value = cos(A / 2);
    if (Math.abs(value) < 0.01) return null;
    const list = [{ value: cos(A), why: `You took the cosine of the whole ${num(A)}°. The arrow turns only half as far.`, mistake: "whole-angle" as string, work: [`cos ${num(A)}° = ${dec(cos(A))}`] }, { value: -value, why: "The size is right and the sign is not. Follow the arrow around and see on which side it ends.", mistake: A % 360 === 0 && value < 0 ? "once-around" : "lost-sign", work: [`cos ${num(A / 2)}° has the size ${dec(Math.abs(value))}`] }, { value: value * value, why: "That is the chance of up. The question asks for the amplitude.", mistake: "another-question", work: [`${held(dec(value))}² = ${dec(value * value)}`] }, ...(A % 360 === 0 ? [{ value: 0, why: "Zero is the amplitude for down here. The machine stands upright again, so nobody will be found down.", mistake: "another-question", work: [`sin ${num(A / 2)}° = 0`] }] : [])];
    return {
      question: `${r.pick(ONE)} is surely up, with the amplitude +1. You tilt the machine, and you go on tilting until it has turned by ${num(A)}° in all. What is the amplitude for up now, with its sign?`,
      right: { text: dec(value), value, why: `Half of ${num(A)}° is ${num(A / 2)}°, and its cosine is ${dec(value)}.` },
      wrong: list.map((w) => ({ ...w, text: dec(w.value) })),
      solution: [`The amplitude to stay up is the cosine of half the tilt, here half of ${num(A)}°, which is ${num(A / 2)}°.`, A / 2 >= 360 ? `Take away whole turns of the arrow: ${num(A / 2)}° ends where ${num((A / 2) % 360)}° ends.` : "The cosine is the part of the arrow that points straight ahead.", `cos ${num(A / 2)}° = ${dec(value)}.`],
      sense: `The chance of up is the square, ${pct(value * value)} percent. ${value < 0 ? "From the chance alone nobody could tell the minus sign." : "It takes 720° to go once through everything."}`,
      proof: () => sweep(A)[0],
    };
  }
  if (level === 2) {
    const f = r.pick([90, 120, 180, 240, 270, 300, 360, 450, 480, 540, 600, 720, 900, 1080, 1440]), step = r.pick([100, 100, 80, 60, 50, 40]), s = step / 100, meet = (x: number) => 50 * (1 + s * cos(x)), value = meet(f / 2);
    if (value < 4) return null;
    return either(r, "%", "How far has the arrow of the turned half gone around? Put that angle into (1 + cos)/2.", {
      question: `A beam of neutrons is split into two equal halves. A magnetic field turns the spins of one half by ${num(f)}°. Then the two meet again at a counter that would catch them all if nothing had been turned${step < 100 ? ` and all kept step. In fact only ${step} percent keep step, and the others arrive half and half at this counter and beside it` : ""}. What percent of the neutrons does the counter catch?`,
      right: { value, why: `The arrow has turned by ${num(f / 2)}°, with the cosine ${dec(cos(f / 2))}. ${step < 100 ? `(1 + ${s} × ${held(dec(cos(f / 2)))}) / 2` : `(1 + ${held(dec(cos(f / 2)))}) / 2`} is ${num(value)} percent.` },
      wrong: [
        { value: meet(f), why: `You let the arrow turn by the whole ${num(f)}°. ${f % 360 === 0 ? "The spins are back, but the arrows have gone only half as far." : "It turns half as far as the spin."}`, mistake: f % 360 === 0 ? "once-around" : "whole-angle", work: [`cos ${num(f)}° = ${dec(cos(f))}`, `The counter gets ${num(meet(f))} percent`] },
        { value: meet(0), why: "That is the count without the field. The turned half brings an arrow with another angle, and here it meets one that was not turned.", mistake: "hidden-means-nothing", work: ["A turn does not change the size of the arrow, so nothing changes"] },
        { value: 50, why: "You added the chances of the two halves. Nothing shows which way a neutron came, so the arrows add.", mistake: "chances-for-arrows", work: ["(½)² + (½)² = ½"] },
        { value: 100 - value, why: "So many miss this counter.", mistake: "another-question" },
        ...(step < 100 ? [{ value: 50 * (1 + cos(f / 2)), why: `That would be so if all of them kept step. Only ${step} percent do.`, mistake: "one-part-only", work: [`(1 + ${held(dec(cos(f / 2)))}) / 2 is ${num(50 * (1 + cos(f / 2)))} percent`] }] : []),
      ],
      solution: [`The spins turn by ${num(f)}°, so the arrow of that half turns by ${num(f / 2)}°.`, `Each half brings an arrow of the size ½. For two such arrows, ${num(f / 2)}° apart, the square of the sum is (1 + cos ${num(f / 2)}°) / 2, with cos ${num(f / 2)}° = ${dec(cos(f / 2))}.`, ...(step < 100 ? [`Only ${step} percent keep step, so the cosine counts with ${s}: (1 + ${s} × ${held(dec(cos(f / 2)))}) / 2.`] : []), `That is ${num(value)} percent.`],
      sense: f % 720 === 0 ? "The arrow has made whole turns, so the counter shows what it did at the start." : f % 720 === 360 ? "This is the lowest count of all, although every spin points just as at the start." : "At 360° the count is lowest, and at 720° it is back.",
      proof: () => { const [one, two] = [[0.5, 0] as C, times([0.5, 0], sweep(f))]; return 100 * (s * chance(both(one, two)) + (1 - s) / 2); },
    });
  }
  if (r.chance(0.4)) {
    const [name, spin, m, parts] = r.pick(NUCLEI), deg = 360 * m, whole = Number.isInteger(m), end = whole ? "they add" : "they subtract", not = whole ? "they subtract" : "they add", one = 180 * m;
    const say = (d: number, e: string) => `${num(d)}°, so ${e}`;
    return {
      question: `${capital(name)} nuclei have spin ${spin}. Two of them stand side by side, both with the greatest spin along the vertical. You turn the pair by half a turn about the vertical line between them. They change places, and the picture looks as before. By how much have the arrows of the two spins turned together, and what do such nuclei do when they change places?`,
      right: { text: say(deg, end), value: say(deg, end), why: `Each arrow turns by ${spin} × 180° = ${num(one)}°, both together by ${num(deg)}°. ${whole ? "That is a whole number of turns, a factor of +1. All together must be +1, so the swap brings +1 as well." : "That is half a turn too much, a factor of −1. All together must be +1, so the swap has to bring another −1."}` },
      wrong: [
        { text: say(deg, not), value: say(deg, not), why: `${num(deg)}° is right. ${whole ? "But whole turns bring the arrow home, a factor of +1, so the swap needs no minus sign." : "But the arrow ends half a turn off, a factor of −1, so the swap must bring a minus sign to make up for it."}`, mistake: "lost-sign", work: [`${num(deg)}° is a factor of ${whole ? "−1" : "+1"}`] },
        { text: whole ? say(one, m % 2 === 1 ? "they subtract" : "they add") : `${num(one)}°, so neither fits`, value: whole ? say(one, m % 2 === 1 ? "they subtract" : "they add") : `${num(one)}°, so neither fits`, why: "That is the turn of one spin. There are two of them, and both turn.", mistake: "one-part-only", work: [`${spin} × 180° = ${num(one)}°`] },
        { text: "0°, so they add", value: "0°, so they add", why: "The spins point the same way afterwards, that is true. But their arrows have turned, and these arrows are multiplied into the amplitude.", mistake: "hidden-means-nothing", work: ["Both are still up, so nothing has turned"] },
      ],
      solution: [`A spin with ${spin} along its line, in units of ħ, turns its arrow by ${spin} × the angle when it is turned about that line.`, `Half a turn: ${spin} × 180° = ${num(one)}° for one spin, ${num(deg)}° for two.`, `${num(deg)}° is ${num(m)} ${m === 1 ? "turn" : "turns"}, so the factor from the spins is ${whole ? "+1" : "−1"}.`, `The picture is the same, and we suppose that its amplitude is the same too. So the swap must bring ${whole ? "+1" : "−1"}: ${end}.`],
      sense: `${whole ? "Whole spins are bosons, and they like company." : "Spins with a half are fermions, and two of them never share a state."}`,
      // Counting instead of turning: each proton and neutron brings one minus sign when the whole nuclei change places.
      proof: () => { let sign = 1, angle = 0; for (let i = 0; i < parts; i++) sign = -sign; for (let i = 0; i < 2 * m; i++) angle += 180; return say(angle, sign > 0 ? "they add" : "they subtract"); },
    };
  }
  const v = r.pick([800, 1000, 1500, 2200]), L = r.pick([1, 1.5, 2, 3, 4, 5]), us = (L * 1e4) / v;
  if (r.chance(0.5)) {
    const want = r.pick([360, 720] as const), B = (want / 360 / (NEUTRON * us)) * 1000;
    return either(r, "thousandths of a tesla", `How long is a neutron in the field? In that time the spin must make ${want === 720 ? "two full turns" : "one full turn"}.`, {
      question: `Neutrons fly at ${num(v)} m/s. One half of a split beam crosses ${num(L)} cm of a magnetic field, the other half does not. In a field of 1 tesla the spin of a neutron makes ${NEUTRON} million turns a second, and in a weaker field fewer in proportion. As you turn the field up from zero, at which strength is the count ${want === 720 ? "for the first time as high as without the field" : "lowest for the first time"}?`,
      right: { value: B, why: `The spin has to turn by ${want}°, because its arrow goes only half as far. In ${num(us)} millionths of a second that needs a field of ${num(B)} thousandths of a tesla.` },
      wrong: [
        { value: B / 2, why: want === 720 ? "That gives one full turn of the spin. Its arrow has then gone only halfway and points backward, and the count is lowest." : "That gives half a turn of the spin. Its arrow has then gone only a quarter of the way around.", mistake: want === 720 ? "once-around" : "whole-angle", work: [`${want / 2}° in ${num(us)} millionths of a second`, `${num(B / 2)} thousandths of a tesla`] },
        { value: 2 * B, why: want === 720 ? "That is two full turns of the arrow. One is enough to bring it home." : "There the arrow has made a whole turn, and the count is high again.", mistake: want === 720 ? "whole-angle" : "another-question", work: [`${num(2 * want)}° of the spin are ${want}° of the arrow`] },
      ],
      solution: [`A neutron needs ${num(L)} cm / ${num(v)} m/s = ${num(us)} millionths of a second for the field.`, want === 720 ? "The count is back when the arrow has made one whole turn. The arrow goes half as far as the spin, so the spin must make two." : "The count is lowest when the arrow points backward, after half a turn. The arrow goes half as far as the spin, so the spin must make one whole turn.", `${want === 360 ? "One turn" : "Two turns"} in ${num(us)} millionths of a second ${want === 360 ? "is" : "are"} ${num(want / 360 / us)} million turns a second.`, `One tesla gives ${NEUTRON} million, so we need ${num(want / 360 / us)} / ${NEUTRON} = ${num(B / 1000)} tesla, which is ${num(B)} thousandths.`],
      sense: "A small magnet on a refrigerator has a few thousandths of a tesla at its surface, or some tens. So this is an easy field to make, as it was in 1975.",
      proof: () => solve((b) => { const turns = NEUTRON * (b / 1000) * us; return turns * 180 - want / 2; }, 0, 1000),
    });
  }
  const B = r.pick([1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]), turns = (NEUTRON * B * us) / 1000, arrow = 180 * turns, value = 50 * (1 + cos(arrow));
  if (turns < 0.25 || turns > 2.6 || value < 5 || value > 95) return null;
  return either(r, "%", "First the time in the field, then the number of turns, then the angle of the arrow, which is half the angle of the spin.", {
    question: `Neutrons fly at ${num(v)} m/s. One half of a split beam crosses ${num(L)} cm of a field of ${num(B)} thousandths of a tesla. In 1 tesla the spin of a neutron makes ${NEUTRON} million turns a second, and in a weaker field fewer in proportion. Without the field a counter catches all the neutrons. What percent does it catch now?`,
    right: { value, why: `The spin makes ${num(turns, 4)} turns, so its arrow turns by ${num(turns, 4)} × 180° = ${num(arrow, 4)}°. (1 + ${held(dec(cos(arrow)))}) / 2 is ${num(value)} percent.` },
    wrong: [
      { value: 50 * (1 + cos(2 * arrow)), why: `You used ${num(2 * arrow, 4)}°, the angle of the spin. The arrow turns half as far.`, mistake: turns > 0.93 && turns < 1.07 ? "once-around" : "whole-angle", work: [`${num(turns, 4)} × 360° = ${num(2 * arrow, 4)}°`, `(1 + ${held(dec(cos(2 * arrow)))}) / 2 is ${num(50 * (1 + cos(2 * arrow)))} percent`] },
      { value: 100, why: "The field changes no single count of ups and downs. But here the turned half meets one that was not turned, and then the angle of the arrow shows.", mistake: "hidden-means-nothing", work: ["Every spin is as likely up as before"] },
      { value: 50, why: "You added the chances of the two halves. Nothing shows which way a neutron came, so the arrows add.", mistake: "chances-for-arrows", work: ["(½)² + (½)² = ½"] },
      { value: 100 - value, why: "So many miss the counter.", mistake: "another-question" },
    ],
    solution: [`Time in the field: ${num(L)} cm / ${num(v)} m/s = ${num(us)} millionths of a second.`, `In this field the spin makes ${NEUTRON} × ${num(B / 1000)} = ${num((NEUTRON * B) / 1000)} million turns a second. In that time it makes ${num(turns, 4)} turns.`, `The arrow goes half as far: ${num(turns, 4)} × 180° = ${num(arrow, 4)}°, with the cosine ${dec(cos(arrow))}.`, `Two arrows of the size ½ with that angle between them: (1 + ${held(dec(cos(arrow)))}) / 2 is ${num(value)} percent.`],
    sense: `The count would be lowest at one full turn of the spin and back at two. Here it is ${num(turns)}.`,
    // Follow the turned arrow through the field in small steps of time, and add it to the other one.
    proof: () => { let a: C = [0.5, 0]; for (let i = 0; i < 1000; i++) a = times(a, turned((180 * NEUTRON * B * us) / 1e6)); return 100 * chance(both(a, [0.5, 0])); },
  });
};

const AXES = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] } as const;
type Axis = keyof typeof AXES;
/** Turns a line about an axis: a quarter turn about y takes up into x, one about z takes x into y, one about x takes y into up. */
function turnLine(v: Line, axis: Axis, deg: number): Line {
  const [i, j] = axis === "z" ? [0, 1] : axis === "y" ? [2, 0] : [1, 2], out = [...v];
  out[i] = v[i] * cos(deg) - v[j] * sin(deg); out[j] = v[i] * sin(deg) + v[j] * cos(deg);
  return [out[0], out[1], out[2]];
}
/** The same turn, done with the two amplitudes of the electron. */
function turnSpin([up, down]: readonly [C, C], axis: Axis, deg: number): [C, C] {
  const c: C = [cos(deg / 2), 0], s = sin(deg / 2);
  const t: Table = axis === "z" ? [turned(-deg / 2), [0, 0], [0, 0], turned(deg / 2)] : axis === "y" ? [c, [-s, 0], [s, 0], c] : [c, [0, -s], [0, -s], c];
  return send(t, [up, down]);
}
const PLACES = [["up", [0, 0, 1]], ["down", [0, 0, -1]], ["along x", [1, 0, 0]], ["along −x", [-1, 0, 0]], ["along y", [0, 1, 0]], ["along −y", [0, -1, 0]]] as const satisfies readonly (readonly [string, Line])[];
const placeOf = (v: Line) => PLACES.find(([, p]) => agree(v, p) > 0.999)?.[0] ?? "between two lines";
/** The amplitudes of an electron that is surely up along the line v, and the chance to find it there. */
const stateOf = (v: Line): [C, C] => { const t = degrees(Math.acos(v[2])), f = degrees(Math.atan2(v[1], v[0])); return [turned(-f / 2, cos(t / 2)), turned(f / 2, sin(t / 2))]; };
const found = (state: readonly [C, C], v: Line) => { const [u, d] = stateOf(v), star = (a: C): C => [a[0], -a[1]]; return chance(both(times(star(u), state[0]), times(star(d), state[1]))); };
const RULE = "(A quarter turn, 90°, about y takes up into x. One about z, the vertical, takes x into y. One about x takes y into up. And −x is the opposite of x.)";
const by = (deg: number, axis: Axis) => `by ${deg}° about ${axis}`;
/** "x", "−y" or "up". */
const short = (v: Line) => placeOf(v).replace("along ", "");
const QUARTERS: Record<number, string> = { 90: "", 180: ", two quarter turns,", 270: ", three quarter turns," };
const pointing = (place: string) => (place === "up" || place === "down" ? place : `up ${place}`);

const inARow = (r: Random, level: Level): Made | null => {
  const [p, q] = r.some(["x", "y", "z"] as Axis[], 2), who = r.pick(ONE);
  if (level === 1) {
    const [start, from] = r.pick(PLACES), a = r.pick([90, 90, 180, 270]), b = r.pick([90, 90, 180, 270]), mid = turnLine(from, p, a), end = placeOf(turnLine(mid, q, b)), swapped = placeOf(turnLine(turnLine(from, q, b), p, a));
    const list = [[swapped, "That is where it ends if you do the two turns in the other order.", "order-free", [`First ${by(b, q)}, then ${by(a, p)}`]], [placeOf(mid), "There it is after the first turn. The second one is still to come.", "one-part-only", [`${capital(by(a, p))}, and done`]], [placeOf(turnLine(mid, q, -b)), "The second turn went the wrong way around.", "lost-sign", [`${capital(by(b, q))}, turned backward`]], [placeOf(turnLine(turnLine(from, p, -a), q, b)), "The first turn went the wrong way around.", "lost-sign", [`${capital(by(a, p))}, turned backward`]]] as const;
    const wrong = list.filter(([place], i) => place !== end && !list.slice(0, i).some(([other]) => other === place)).slice(0, 3);
    if (wrong.length < 2) return null;
    const move = (one: string, two: string) => (one === two ? `leaves it where it is, ${one}` : `takes it ${two === "up" || two === "down" ? `to ${two}` : `over, so that it lies ${two}`}`);
    return {
      question: `${who} is surely ${pointing(start)}. You turn it ${by(a, p)}, and after that ${by(b, q)}. Along which line is it surely up now? ${RULE}`,
      right: { text: capital(pointing(end)), value: end, why: `The first turn ${move(start, placeOf(mid))}. The second one ${move(placeOf(mid), end)}.` },
      wrong: wrong.map(([place, why, mistake, work]) => ({ text: capital(pointing(place)), value: place, why, mistake, work: [...work] })),
      solution: [`Start: it is ${pointing(start)}.`, `The turn ${by(a, p)}${start === placeOf(mid) ? "" : QUARTERS[a]} ${move(start, placeOf(mid))}.`, `The turn ${by(b, q)}${placeOf(mid) === end ? "" : QUARTERS[b]} ${move(placeOf(mid), end)}.`],
      sense: "A line that lies along the axis of a turn stays where it is. Every other line goes around the axis.",
      proof: () => { const state = turnSpin(turnSpin(stateOf(from), p, a), q, b); return PLACES.find(([, place]) => found(state, place) > 0.999)?.[0] ?? "none"; },
    };
  }
  if (level === 2) {
    const start: Line = [0, 0, 1], a = r.pick([90, 90, 180, 270]), b = r.pick([30, 45, 60, 120, 135, 150, 210, 240, 300]), mid = turnLine(start, p, a), [far, v] = r.pick(PLACES), end = turnLine(mid, q, b);
    if (p === "z" || placeOf(mid) === "between two lines" || agree(mid, AXES[q]) > 0.99 || agree(mid, AXES[q]) < 0.01) return null;
    const value = 100 * agree(end, v), gap = degrees(Math.acos(Math.max(-1, Math.min(1, 2 * agree(end, v) - 1)))), swap = 100 * agree(turnLine(turnLine(start, q, b), p, a), v), first = 100 * agree(mid, v);
    if (Math.abs(gap - 90) < 1 || value < 3) return null;
    return either(r, "%", "Go one turn at a time, and draw where the electron points after each. Then find the angle to the line of the machine, and halve it.", {
      question: `${who} is surely up. You turn it ${by(a, p)}, and then ${by(b, q)}. Now you measure ${far === "up" || far === "down" ? "along the vertical" : `it ${far}`}. What is the chance, in percent, that it comes out ${far === "down" ? "down" : "up"}? ${RULE}`,
      right: { value, why: `After the first turn it is ${pointing(placeOf(mid))}. After the second it is ${num(gap)}° away from the line of the machine, and the squared cosine of ${num(gap / 2)}° is ${num(value)} percent.` },
      wrong: [
        { value: swap, why: "That is the chance if the two turns are done in the other order.", mistake: "order-free", work: [`First ${by(b, q)}, then ${by(a, p)}`, `The chance is ${num(swap)} percent`] },
        { value: first, why: "That is the chance after the first turn. The second one is missing.", mistake: "one-part-only", work: [`${capital(by(a, p))}: it is ${pointing(placeOf(mid))}`, `The chance is ${num(first)} percent`] },
        { value: 100 * cos(gap) ** 2, why: `The angle of ${num(gap)}° is right. But the cosine wants half of it.`, mistake: "whole-angle", work: [`cos² ${num(gap)}° = ${pct(cos(gap) ** 2)} percent`] },
        { value: 100 - value, why: `That is the chance to find it ${far === "down" ? "up" : "down"}.`, mistake: "another-question" },
      ],
      solution: [`The turn ${by(a, p)}${QUARTERS[a]} carries up over: now it is ${pointing(placeOf(mid))}.`, `Quarter turns about ${q} carry it on in turn to ${[90, 180, 270].map((d) => short(turnLine(mid, q, d))).join(", then ")}. At ${b}° it is ${b % 90}° past ${short(turnLine(mid, q, b - (b % 90)))}.`, `So the angle between the electron and the line of the machine is ${num(gap)}°.`, `Half of it is ${num(gap / 2)}°, and cos² ${num(gap / 2)}° is ${num(value)} percent.`],
      sense: gap < 90 ? "It points closer to this line than to the opposite one, so the chance is more than half." : "It points closer to the opposite line, so the chance is less than half.",
      proof: () => 100 * found(turnSpin(turnSpin([[1, 0], [0, 0]], p, a), q, b), v),
    });
  }
  if (r.chance(0.5)) {
    const same = r.chance(0.5), up = r.chance(0.5), whole = r.pick([0, 0, 1, 2, 5]), f = r.pick([20, 30, 40, 50, 60, 70, 80, 100, 110, 120, 130, 140, 150]), all = whole * 360 + f, x = squared(cos(f / 2)), stay = same !== up, value = 100 * (stay ? cos(f / 2) ** 2 : sin(f / 2) ** 2), name = stay ? "cos" : "sin";
    const thing = r.pick(["An atomic clock", "A quantum computer", "A magnet for nuclei"]), word = up ? "up" : "down", end = same ? "down" : "up";
    return either(r, "%", "Go step by step. Where does it point after the first quarter turn, and what does the wait do to that?", {
      question: `${thing} treats a spin like this. It begins surely up. A quarter turn about y lays it along x. Then it is left alone, and meanwhile it turns by ${num(all)}° about the vertical. Then comes a second quarter turn about y, ${same ? "the same way as the first" : "backward this time"}. What is the chance, in percent, to find it ${word}?`,
      right: { value, why: `After the wait it points ${f}° away from x. The second quarter turn carries x to ${end}, so the electron ends ${f}° away from ${end}. The chance of ${end} is cos² ${num(f / 2)}° = ${x.sq} percent${up === !same ? "" : `, and that of ${word} is the rest`}.` },
      wrong: [
        { value: 100 * (stay ? 1 : 0), why: `You let the wait do nothing. For an electron that is up it would do nothing. But here it lies along x, and there the turn about the vertical counts.`, mistake: "hidden-means-nothing", work: [same ? "90° and 90° more make 180°: surely down" : "90° there and 90° back: surely up"] },
        { value: 100 - value, why: `The second quarter turn takes x to ${end}, ${same ? "since it goes on the same way" : "since it goes back"}. You have the two ends exchanged.`, mistake: "lost-sign", work: [`cos² ${num(f / 2)}° = ${x.sq} percent for ${end === "up" ? "down" : "up"}`] },
        { value: 100 * (stay ? cos(f) ** 2 : sin(f) ** 2), why: `You used the whole ${num(f)}°. The states are only half as far apart.`, mistake: "whole-angle", work: [`${name}² ${num(f)}° = ${pct(stay ? cos(f) ** 2 : sin(f) ** 2)} percent`] },
        { value: 50, why: "Halfway through, along x, up and down are equally likely. The second quarter turn changes that.", mistake: "one-part-only" },
      ],
      solution: ["The first quarter turn takes up to x.", `The wait turns it in the flat plane${whole ? `, ${whole} whole ${whole === 1 ? "turn" : "turns"} and ${f}° more, so it stands ${f}° away from x` : ` by ${f}°, away from x toward y`}.`, `The second quarter turn takes x to ${end}, and y stays where it is. So the electron ends ${f}° away from ${end}.`, `The chance of ${end} is cos² ${num(f / 2)}° = ${x.sq} percent${up === !same ? "." : `, and the chance of ${word} is the remaining ${num(value)} percent.`}`],
      sense: "The clocks that keep the world's time do just this with two states of cesium atoms. From the final chance they read how far the atom has turned in between.",
      proof: () => { let state: [C, C] = turnSpin([[1, 0], [0, 0]], "y", 90); for (let i = 0; i < 100; i++) state = turnSpin(state, "z", all / 100); state = turnSpin(state, "y", same ? 90 : -90); return 100 * chance(state[up ? 0 : 1]); },
    });
  }
  const B = 10 * r.int(2, 14), G = 10 * r.not(2, 14, [B / 10]), line1 = r.chance(0.5), fromUp = r.chance(0.6), t = r.pick([40, 60, 80, 100, 120]), one = fromUp ? B / 2 : -B / 2, two = line1 ? G / 2 : -G / 2, value = one + two;
  if (value === 0) return null;
  const entry = line1 ? (fromUp ? "a" : "b") : fromUp ? "c" : "d";
  return {
    question: `A machine is swung by ${B}° about its own up, then tilted by ${t}°, then swung by ${G}° about its new up. An electron can be ${fromUp ? "up" : "down"} before and ${line1 ? "up" : "down"} after. By what angle do the two swings turn the arrow of this amplitude? Plus is the way in which a swing turns the arrow of an up.`,
    right: { text: `${num(value)}°`, value, why: `The first swing gives ${num(one)}°, because it was ${fromUp ? "up" : "down"} then. The second gives ${num(two)}°, because it is ${line1 ? "up" : "down"} now. Together ${num(value)}°.` },
    wrong: [
      { text: `${num(one - two)}°`, value: one - two, why: `The sign of the second part is wrong. After the tilt the electron is ${line1 ? "up, and a swing turns that arrow by half its angle ahead" : "down, and a swing turns that arrow back"}.`, mistake: "lost-sign", work: [`${num(one)}° ${two > 0 ? "−" : "+"} ${num(Math.abs(two))}° = ${num(one - two)}°`] },
      { text: `${num(2 * value)}°`, value: 2 * value, why: "Each swing turns an arrow by half its angle only.", mistake: "whole-angle", work: [`${num(2 * one)}° ${two < 0 ? "−" : "+"} ${num(Math.abs(2 * two))}° = ${num(2 * value)}°`] },
      { text: `${num(one)}°`, value: one, why: "That is the part of the first swing. The second swing turns the arrow once more.", mistake: "one-part-only", work: [`${num(one)}°, and then only the tilt`] },
    ],
    solution: [`First swing: the electron is ${fromUp ? "up, so its arrow turns ahead" : "down, so its arrow turns back"} by half of ${B}°: ${num(one)}°.`, "Tilt: it only changes the size, by the cosine or sine of half the tilt.", `Second swing: the electron is ${line1 ? "up now, so the arrow turns ahead" : "down now, so the arrow turns back"} by half of ${G}°: ${num(two)}°.`, `Steps in a row multiply, so the angles add: ${num(one)}° ${two < 0 ? "−" : "+"} ${num(Math.abs(two))}° = ${num(value)}°.`],
    sense: `This is the angle in the big table for every turn, ${{ a: "(β + γ)/2 for up to up", b: "(γ − β)/2 for down to up", c: "(β − γ)/2 for up to down", d: "−(β + γ)/2 for down to down" }[entry]}.`,
    // Multiply the three tables, and read the angle off the entry. The tilt from up to down has a minus sign of its own, which is taken away again.
    proof: () => { const all = andThen(andThen(swingBy(B), tiltBy(t)), swingBy(G)), z = all[{ a: 0, b: 1, c: 2, d: 3 }[entry]], k = entry === "c" ? -1 : 1; return degrees(Math.atan2(k * z[1], k * z[0])); },
  };
};

type Four = readonly [number, number, number, number];
const rows = ([a, b, c, d]: Four, hole = -1) => { const w = [a, b, c, d].map((x, i) => (i === hole ? "X" : dec(x))); return `${w[0]}, ${w[1]} and ${w[2]}, ${w[3]}`; };
/** Sends the electron x, y through the table and adds the chances of both beams. */
const total = ([a, b, c, d]: Four, x: number, y: number) => (a * x + b * y) ** 2 + (c * x + d * y) ** 2;
const SIDED = [[0.8, 0.6], [0.6, 0.8], [0.96, 0.28], [0.28, 0.96], [0.936, 0.352], [0.352, 0.936], [0.5, 0.866], [0.866, 0.5]] as const;

const soundTable = (r: Random, level: Level): Made | null => {
  const [c, size] = r.pick(SIDED), left = r.chance(0.35), s = left ? -size : size, who = r.pick(PEOPLE);
  const good: Four = [c, s, -s, c], bad: Four = r.chance(0.5) ? [c, s, s, c] : [s, c, c, s], det = ([a, b, x, d]: Four) => a * d - b * x;
  if (level === 1) {
    if (r.chance(0.5)) {
      const hole = r.int(0, 3), value = good[hole], rest = Math.sign(value) * (1 - Math.abs(good[hole ^ 1]));
      return {
        question: `${who} copies the table for a tilt from a wet sheet of paper. The rows are ${rows(good, hole)}. One number is only a blot, called X here. What must it be?`,
        right: { text: dec(value), value, why: `The squares in its row must make 1, which gives the size ${dec(Math.abs(value))}. ${hole === 1 || hole === 2 ? "The two numbers off the long diagonal have opposite signs in a tilt" : "The two numbers on the long diagonal are equal in a tilt"}, which gives the sign.` },
        wrong: [
          { text: dec(-value), value: -value, why: "The size is right. With this sign a d − b c is not 1, and an even mixture would come out with chances that do not add to 1.", mistake: "lost-sign", work: [`${held(dec(good[hole ^ 1]))}² + ${held(dec(-value))}² = 1, and that seemed enough`] },
          { text: dec(rest), value: rest, why: "You made the amplitudes in the row add to 1. It is their squares that must do it.", mistake: "amplitude-is-chance", work: [`1 − ${dec(Math.abs(good[hole ^ 1]))} = ${dec(Math.abs(rest))}`] },
          { text: dec(good[hole ^ 1]), value: good[hole ^ 1], why: "That number has its own place beside this one. In a tilt the numbers on the long diagonal are alike, and not those in a row.", mistake: "another-question", work: [`2 × ${held(dec(good[hole ^ 1]))}² = ${dec(2 * good[hole ^ 1] ** 2)}`] },
        ],
        solution: [`The squares in each row add to 1. So the size is √(1 − ${dec(Math.abs(good[hole ^ 1]))}²) = ${dec(Math.abs(value))}.`, `For a tilt a d − b c must be 1. With ${dec(value)} it is ${held(dec(good[0]))} × ${held(dec(good[3]))} − ${held(dec(good[1]))} × ${held(dec(good[2]))} = ${dec(good[0] * good[3], 2)} + ${dec(-good[1] * good[2], 2)} = 1.`],
        sense: "Read down the columns as well. There the squares must add to 1 too, and they do.",
        proof: () => { const wanted = [Math.abs(value), -Math.abs(value)].find((x) => { const t = good.map((v, i) => (i === hole ? x : v)) as unknown as Four; return Math.abs(total(t, 0.6, 0.8) - 1) < 0.01; }); return wanted ?? 0; },
      };
    }
    const table = r.pick([good, bad, [c, -s, s, c], [-c, s, -s, -c]] as Four[]), value = det(table), plain = Math.abs(value - 1) < 0.01 ? 1 : value, [a, b, x, d] = table, wrong = a * d + b * x;
    return {
      question: `A table has the rows ${rows(table)}. What is a d − b c for it, corner times corner minus corner times corner?`,
      right: { text: dec(plain), value: plain, why: `${held(dec(a))} × ${held(dec(d))} = ${dec(a * d, 4)}, and ${held(dec(b))} × ${held(dec(x))} = ${dec(b * x, 4)}. Take the second from the first.` },
      wrong: [
        { text: dec(wrong), value: wrong, why: b * x < 0 ? "A sign went astray in the second product. It is taken away with its own sign, and minus a minus makes plus." : "You added the second product. It has to be taken away.", mistake: "lost-sign", work: [`${dec(a * d, 4)} ${b * x < 0 ? "−" : "+"} ${dec(Math.abs(b * x), 4)} = ${dec(wrong)}`] },
        { text: dec(a * d), value: a * d, why: "That is one pair of corners. The other pair has to be taken away.", mistake: "one-part-only", work: [`${held(dec(a))} × ${held(dec(d))} = ${dec(a * d)}`] },
        { text: dec(-plain), value: -plain, why: "You took the first product from the second. The one with the upper left corner comes first.", mistake: "lost-sign", work: [`${dec(b * x, 4)} − ${dec(a * d, 4)} = ${dec(-plain)}`] },
      ],
      solution: [`Upper left times lower right: ${held(dec(a))} × ${held(dec(d))} = ${dec(a * d, 4)}.`, `Upper right times lower left: ${held(dec(b))} × ${held(dec(x))} = ${dec(b * x, 4)}.`, `The difference is ${dec(plain)}. ${plain === 1 ? "So the table can belong to a turn." : "For a turn it would have to be 1, so this is not the table of a turn."}`],
      sense: plain === 1 ? "The even mixture passes as well: its two chances add to 1." : `Send in 0.707 and 0.707: the chances add to ${dec(total(table, Math.SQRT1_2, Math.SQRT1_2))} and not to 1.`,
      // The area of the figure with the two rows as sides, found with the angle between them.
      proof: () => { const v = Math.hypot(a, b) * Math.hypot(x, d) * Math.sin(Math.atan2(d, x) - Math.atan2(b, a)); return Math.abs(v - 1) < 0.01 ? 1 : v; },
    };
  }
  if (level === 2) {
    if (r.chance(0.6)) {
      const [x, y] = r.pick(PAIRS), t: Four = [c, s, s, c], up = c * x + s * y, down = s * x + c * y, value = 100 * (up * up + down * down), u = squared(up).x, v = squared(down).x;
      if (Math.abs(value - 100) < 7 || Math.abs(up) < 0.05 || Math.abs(down) < 0.05) return null;
      return either(r, "%", "Work out both amplitudes with the table, square each, and add.", {
        question: `${who} thinks that the rows ${rows(t)} describe a turn, since the squares add to 1 in every row and every column. Send the electron ${pair(x, y)} through. What do the chances of up and down add up to, in percent?`,
        right: { value, why: `Up gets ${u} and down gets ${v}. Their squares are ${pct(up * up)} and ${pct(down * down)} percent, together ${num(value)}. For one electron it must be 100, so this is no turn.` },
        wrong: [
          { value: 100, why: "It is 100 for an electron that is up, and for one that is down. This one is a mixture, and there the wrong sign shows.", mistake: "up-and-down-only", work: [`${held(dec(c))}² + ${held(dec(s))}² = 1, so always 100 percent`] },
          { value: 100 * Math.abs(up + down), why: "You added the amplitudes of the two beams. They are two different ends, so each is squared by itself.", mistake: "amplitude-is-chance", work: [`${u} ${down < 0 ? "−" : "+"} ${v.replace("−", "")} = ${dec(up + down)}`] },
          { value: 100 * up * up, why: "That is the chance of up alone.", mistake: "one-part-only", work: [`${held(u)}² is ${pct(up * up)} percent`] },
        ],
        solution: [`Up: ${dec(c)} × ${dec(x)} ${s < 0 ? "−" : "+"} ${dec(size)} × ${dec(y)} = ${u}.`, `Down: ${held(dec(s))} × ${dec(x)} + ${dec(c)} × ${dec(y)} = ${v}.`, `Squared and added: ${pct(up * up)} + ${pct(down * down)} makes ${num(value)} percent.`, `One electron must come out with 100 percent. So the table is not a turn. ${s < 0 ? "One of its two minus signs is too many." : "A minus sign is missing."}`],
        sense: value > 100 ? "More than one electron out of one: such a table cannot exist." : "A part of the electron has vanished: such a table cannot exist.",
        // The square of a sum, taken apart: 1 from the squares, and four times the product of all four numbers.
        proof: () => 100 * (1 + 4 * c * s * x * y),
      });
    }
    const say = (t: Four) => rows(t), missing: Four = r.chance(0.5) ? [s, c, c, s] : [c, s, s, c], sums: Four = [c, 1 - c, c - 1, c], flip = r.chance(0.5), right: Four = flip ? [s, c, -c, s] : good;
    return {
      question: "Four tables, given by their first and second row. Which one can belong to a turn of the machine?",
      right: { text: say(right), value: say(right), why: `The squares in each row make 1, and a d − b c is ${dec(right[0] * right[3], 2)} + ${dec(-right[1] * right[2], 2)} = 1.` },
      wrong: [
        { text: say(missing), value: say(missing), why: "The squares are right, but one sign is wrong. An even mixture would come out with chances that do not add to 1.", mistake: "up-and-down-only", work: ["The squares in all rows and columns add to 1, and that seemed enough"] },
        { text: say(sums), value: say(sums), why: `Here the sizes in a row add to 1. It must be their squares, and those make ${dec(c * c + (1 - c) ** 2)}.`, mistake: "amplitude-is-chance", work: [`${dec(c)} + ${dec(1 - c)} = 1`] },
        { text: say([c, s, -s, -c]), value: say([c, s, -s, -c]), why: `The minus sign in the last corner is one too many. a d − b c is ${dec(-c * c + s * s)}, and not 1.`, mistake: "lost-sign" },
      ],
      solution: ["First test: the squares in each row must add to 1.", "Second test: a d − b c must be 1. It catches a wrong sign.", `Only the rows ${say(right)} pass both.`, `It is a tilt by twice the angle whose cosine is ${dec(right[0])}.`],
      sense: "The first test alone looks only at electrons that are up or down. The second one takes care of all mixtures.",
      proof: () => say([right, missing, sums, [c, s, -s, -c] as Four].find((t) => PAIRS.every(([x, y]) => Math.abs(total(t, x, y) - 1) < 0.01 && Math.abs(total(t, x, -y) - 1) < 0.01))!),
    };
  }
  const kind = r.int(0, 3);
  if (kind < 2) {
    const A = 5 * r.not(-14, 14, [0]), B = 5 * r.not(-14, 14, [0]), first = r.chance(0.5), value = first ? A - B : A + B;
    if (value === 0 || A === B || A === -B) return null;
    return {
      question: `Every turn can be made of a swing β, a tilt θ and a swing γ. In the table of one turn, the first row holds a = ${dec(c)}, turned by ${num(A)}°, and b = ${dec(size)}, turned by ${num(B)}°. How large is ${first ? "β, the first swing" : "γ, the last swing"}? (a has the angle (β + γ)/2, and b has the angle (γ − β)/2.)`,
      right: { text: `${num(value)}°`, value, why: first ? "Take the second angle from the first: γ/2 cancels and β/2 comes twice, which leaves β." : "Add the two angles: β/2 cancels and γ/2 comes twice, which leaves γ." },
      wrong: [
        { text: `${num(first ? A + B : A - B)}°`, value: first ? A + B : A - B, why: `That is ${first ? "γ" : "β"}, the other swing.`, mistake: "another-question", work: [`${num(A)}° ${(first ? B : -B) < 0 ? "−" : "+"} ${num(Math.abs(B))}° = ${num(first ? A + B : A - B)}°`] },
        { text: `${num(value / 2)}°`, value: value / 2, why: "The halves are already in the two angles. No further halving is needed.", mistake: "whole-angle", work: [`${num(value)}° / 2 = ${num(value / 2)}°`] },
        { text: `${num(2 * A)}°`, value: 2 * A, why: "Twice the angle of a is β + γ, both swings together.", mistake: "one-part-only", work: [`2 × ${held(`${num(A)}°`)} = ${num(2 * A)}°`] },
      ],
      solution: [`Two unknown swings and two known angles: (β + γ)/2 = ${num(A)}° and (γ − β)/2 = ${num(B)}°.`, first ? `Subtract: (β + γ)/2 − (γ − β)/2 = β. So β = ${num(A)}° ${B < 0 ? "+" : "−"} ${num(Math.abs(B))}° = ${num(value)}°.` : `Add: (β + γ)/2 + (γ − β)/2 = γ. So γ = ${num(A)}° ${B < 0 ? "−" : "+"} ${num(Math.abs(B))}° = ${num(value)}°.`, `The tilt comes from the size alone: ${dec(c)} is the cosine of half of it.`],
      sense: `Check: β = ${num(A - B)}° and γ = ${num(A + B)}° give (${num(A - B)}° ${A + B < 0 ? "−" : "+"} ${num(Math.abs(A + B))}°) / 2 = ${num(A)}° for a.`,
      // Try every pair of swings in steps of 5 degrees, and see which one makes this table.
      proof: () => {
        const t = 2 * degrees(Math.acos(c)), near = (z: C, deg: number, size0: number) => Math.hypot(z[0] - size0 * cos(deg), z[1] - size0 * sin(deg)) < 0.02;
        for (let g = -140; g <= 140; g += 5) for (let e = -140; e <= 140; e += 5) { const q = andThen(andThen(swingBy(g), tiltBy(t)), swingBy(e)); if (near(q[0], A, c) && near(q[1], B, sin(t / 2))) return first ? g : e; }
        return 0;
      },
    };
  }
  const [e, f0] = r.pick(SIDED), f = r.chance(0.35) ? -f0 : f0, entry = r.chance(0.6), A = entry ? c * e : s * e, B = entry ? -s * f : c * f, value = A + B, ask = entry ? "from up to up, the upper left number" : "from down to up, the upper right number";
  if ([value, A, A - B, value * value].some((v) => Math.abs(v) < 0.02)) return null;
  return {
    question: `Two turns in a row. The first has the table with the rows ${rows(good)}, the second the table with the rows ${rows([e, f, -f, e])}. What is the amplitude ${ask} in the table for both together?`,
    right: { text: dec(value), value, why: `Two ways: ${dec(entry ? c : s)} and then ${dec(e)}, or ${dec(entry ? -s : c)} and then ${dec(f)}. ${dec(A, 4)} ${B < 0 ? "−" : "+"} ${dec(Math.abs(B), 4)} = ${dec(value)}.` },
    wrong: [
      { text: dec(A), value: A, why: "That is the way that is up in between. It can also be down in between.", mistake: "one-part-only", work: [`${held(dec(entry ? c : s))} × ${held(dec(e))} = ${dec(A)}`] },
      { text: dec(A - B), value: A - B, why: "One sign went astray. Going down brings the lower number of the first table, with its own sign.", mistake: "lost-sign", work: [`${dec(A, 4)} ${B < 0 ? "+" : "−"} ${dec(Math.abs(B), 4)} = ${dec(A - B)}`] },
      { text: dec(value * value), value: value * value, why: "That is the chance. The table holds amplitudes.", mistake: "another-question", work: [`${held(dec(value))}² = ${dec(value * value)}`] },
    ],
    solution: [`Between the two turns the electron can be up or down. Two ways lead from ${entry ? "up" : "down"} to up.`, `Up in between: ${held(dec(entry ? c : s))} from the first table, then ${held(dec(e))} from the second. That is ${dec(A, 4)}.`, `Down in between: ${held(dec(entry ? -s : c))} from the first, then ${held(dec(f))} from the second. That is ${dec(B, 4)}.`, `Same start, same end, so add: ${dec(A, 4)} ${B < 0 ? "−" : "+"} ${dec(Math.abs(B), 4)} = ${dec(value)}.`],
    sense: `The new table is a turn again. Its a d − b c is 1 × 1 = 1.`,
    // Two tilts about one line are one tilt, and their angles add.
    proof: () => { const g = Math.atan2(s, c) + Math.atan2(f, e); return entry ? Math.cos(g) : Math.sin(g); },
  };
};

const choose = (n: number, k: number): number => (k === 0 ? 1 : (choose(n - 1, k - 1) * n) / k);
const COUNT = ["none", "one", "two", "three", "four"] as const;

const twoHalves = (r: Random, level: Level): Made | null => {
  const t = r.pick([30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150]), p = cos(t / 2) ** 2, q = 1 - p, P = dec(p, 4), Q = dec(q, 4), many = r.pick(MANY);
  /** All ways for n of them, one by one: the chance that exactly k are up. */
  const counted = (n: number, k: number, one: number) => { let sum = 0; for (let way = 0; way < 2 ** n; way++) { let c = 1, ups = 0; for (let i = 0; i < n; i++) { const up = (way >> i) & 1; c *= up ? one : 1 - one; ups += up; } if (ups === k) sum += c; } return sum; };
  const seen = agree(line(0), line(t));
  if (level < 3) {
    const k = r.int(0, 2), share = [q * q, 2 * p * q, p * p][k], what = ["both down", "one up and the other down", "both up"][k], given = level === 1, spinOne = level === 2 && r.chance(0.45), w = cos(t) ** 2;
    if (share < 0.02) return null;
    return either(r, "%", k === 1 ? "In how many ways can one be up and the other down? Each way has its own chance." : "Both have to do it. What happens to two chances when both things must come true?", {
      question: spinOne
        ? `An atom with spin one is in its upper state, +S. Think of it as two halves, both up. A machine tilted by ${t}° sorts such atoms into three beams. What percent go into the ${["lowest", "middle", "upper"][k]} beam?`
        : `Two ${many} stand side by side, both surely up, and do not disturb each other. Both are measured along a line tilted by ${t}°.${given ? ` For each of them the chance of up there is ${pct(p)} percent.` : ""} What is the chance, in percent, to find ${what}?`,
      right: { value: 100 * share, why: k === 1 ? `One way has ${P} × ${Q}, and there are two ways, since either of them can be the one that is up. That makes ${pct(share)} percent.` : `Each has the chance ${k === 2 ? P : Q}, and both must do it: ${k === 2 ? P : Q}² is ${pct(share)} percent.` },
      wrong: [
        k === 1 ? { value: 100 * p * q, why: "That is the chance that the first is up and the second down. The other way around counts as well.", mistake: "one-part-only", work: [`${P} × ${Q} is ${pct(p * q)} percent`] } : { value: 100 * (k === 2 ? p : q), why: `That is the chance for one of them. Both have to come out ${k === 2 ? "up" : "down"}.`, mistake: "one-part-only", work: [`${k === 2 ? P : Q} is ${pct(k === 2 ? p : q)} percent`] },
        { value: 100 / 3, why: "Three results, but not three equal ones. Work out each of them from the chances of the single halves.", mistake: "equal-shares", work: ["100 / 3 = 33.3 percent"] },
        ...(given ? [{ value: 100 * [2 * q, p + q, 2 * p][k], why: "You added two chances. When both things must come true, they are multiplied.", mistake: "chances-for-arrows", work: [`${k === 2 ? P : k === 1 ? P : Q} + ${k === 2 ? P : Q} = ${dec([2 * q, p + q, 2 * p][k], 4)}`] }] : [{ value: 100 * [(1 - w) ** 2, 2 * w * (1 - w), w * w][k], why: `You used the whole ${t}° for each half. Each spin one half takes the cosine of ${num(t / 2)}°.`, mistake: "whole-angle", work: [`cos² ${t}° = ${dec(w, 4)}`, `That leads to ${pct([(1 - w) ** 2, 2 * w * (1 - w), w * w][k])} percent`] }]),
        { value: 100 * [p * p, p * p, q * q][k], why: `That is the chance to find both ${["up", "up", "down"][k]}.`, mistake: "another-question", work: [`${[P, P, Q][k]}² is ${pct([p * p, p * p, q * q][k])} percent`] },
      ].filter((v) => v.value > 0.5 && v.value < 101),
      solution: [
        spinOne ? "Take the atom as two halves with parallel spins. Upper beam: both stay up. Middle: one up and one down. Lowest: both down." : "They do not disturb each other, so their chances multiply when both results are asked for together.",
        `For one of them: up ${given ? "" : `cos² ${num(t / 2)}° = `}${P}, down ${Q}.`,
        k === 1 ? `First up and second down: ${P} × ${Q}. First down and second up: the same once more. ${spinOne ? "The middle beam collects both. They are two different results, so their chances add." : "You could look which it was, so these chances add."}` : `Both ${k === 2 ? "up" : "down"}: ${k === 2 ? P : Q} × ${k === 2 ? P : Q}.`,
        `That makes ${pct(share)} percent.`,
      ],
      sense: `All three results together: ${pct(p * p)}, ${pct(2 * p * q)} and ${pct(q * q)} percent make 100.`,
      // The table for spin one, or going through all the ways one by one.
      proof: () => 100 * (level === 2 ? [((1 - cos(t)) / 2) ** 2, sin(t) ** 2 / 2, ((1 + cos(t)) / 2) ** 2][k] : counted(2, k, seen)),
    });
  }
  const kind = r.int(0, 9), n = r.pick([3, 3, 4]), spin = n === 3 ? "3/2" : "2";
  if (kind < 5) {
    const k = r.int(1, n - 1), ways = choose(n, k), one = p ** k * q ** (n - k), share = ways * one;
    if (share < 0.02) return null;
    const list = `${Array(k).fill(P).join(" × ")} × ${Array(n - k).fill(Q).join(" × ")}`;
    return either(r, "%", `Each way with ${COUNT[k]} up has the same chance. How many such ways are there?`, {
      question: `An atom with spin ${spin} acts like ${COUNT[n]} parallel halves. It is in its highest state, so all ${COUNT[n]} are up. A machine tilted by ${t}° sorts such atoms into ${n + 1} beams. What percent go into the beam that belongs to exactly ${COUNT[k]} up?`,
      right: { value: 100 * share, why: `One such way has the chance ${list}, which is ${num(Number((100 * one).toPrecision(4)))} percent. There are ${ways} ways, so ${pct(share)} percent.` },
      wrong: [
        { value: 100 * one, why: `That is one definite way, with the first ${k === 1 ? "one" : COUNT[k]} up. There are ${ways} ways to choose which.`, mistake: "one-part-only", work: [`${list} is ${num(Number((100 * one).toPrecision(4)))} percent`] },
        { value: 100 / (n + 1), why: `There are ${n + 1} beams, but they are not equally strong.`, mistake: "equal-shares", work: [`100 / ${n + 1} = ${num(100 / (n + 1))} percent`] },
        { value: 100 * choose(n, k) * p ** (n - k) * q ** k, why: "You exchanged up and down.", mistake: "another-question", work: [`${ways} ways with ${COUNT[k]} down: ${pct(ways * p ** (n - k) * q ** k)} percent`] },
        { value: 100 * ways * cos(t) ** (2 * k) * sin(t) ** (2 * (n - k)), why: `You used the whole ${t}°. Each half takes the cosine of ${num(t / 2)}°.`, mistake: "whole-angle", work: [`cos² ${t}° = ${dec(cos(t) ** 2, 4)}`] },
      ].filter((v) => v.value > 0.5),
      solution: [`For one half: up cos² ${num(t / 2)}° = ${P}, down ${Q}.`, `One way with ${COUNT[k]} up: ${list} is ${num(Number((100 * one).toPrecision(4)))} percent.`, `Which of the ${COUNT[n]} are the ups? There are ${ways} ways to choose them, and this beam collects them all. They are different results, so their chances add.`, `${ways} × ${num(Number((100 * one).toPrecision(4)))} percent is ${pct(share)} percent.`],
      sense: `The two outermost beams have only one way each, all up or all down. They get ${pct(p ** n)} and ${pct(q ** n)} percent.`,
      proof: () => 100 * counted(n, k, seen),
    });
  }
  if (kind < 8) {
    const m = r.pick([2, 2, 3]), all = p ** m, x = dec(all, 4);
    if (all < 0.02) return null;
    return either(r, "°", `First the chance for a single one: the ${m === 2 ? "square" : "third"} root. Then the tilt.`, {
      question: `${capital(COUNT[m])} ${many} are ${m === 2 ? "both" : "all"} surely up. Along a tilted line the chance to find ${m === 2 ? "both" : "all three"} up is ${pct(all)} percent. By how many degrees is the line tilted?`,
      right: { value: t, why: `Each one alone has the ${m === 2 ? "square" : "third"} root of ${x}, which is ${P}. That is the squared cosine of ${num(t / 2)}°, so the tilt is ${t}°.` },
      wrong: [
        { value: 2 * degrees(Math.acos(Math.sqrt(all))), why: `You treated ${pct(all)} percent as the chance of a single one. It is the chance that ${m === 2 ? "both" : "all three"} are up.`, mistake: "one-part-only", work: [`cos² ${num(degrees(Math.acos(Math.sqrt(all))))}° = ${x}`, `2 × ${num(degrees(Math.acos(Math.sqrt(all))))}° = ${num(2 * degrees(Math.acos(Math.sqrt(all))))}°`] },
        { value: t / 2, why: `${num(t / 2)}° is half the tilt.`, mistake: "whole-angle", work: [`cos² ${num(t / 2)}° = ${P}`] },
        { value: 2 * degrees(Math.acos(p)), why: `${P} is the chance for one of them. Its root is the cosine, and you left the root out.`, mistake: "amplitude-is-chance", work: [`cos ${num(degrees(Math.acos(p)))}° = ${P}`, `2 × ${num(degrees(Math.acos(p)))}° = ${num(2 * degrees(Math.acos(p)))}°`] },
      ],
      solution: [`${m === 2 ? "Both" : "All three"} have to be up, so the single chances were multiplied: p ${m === 2 ? "× p" : "× p × p"} = ${x}.`, `So one of them alone has p = ${P}.`, `p is the squared cosine of half the tilt. Its root is ${squared(cos(t / 2)).x}, and that is the cosine of ${num(t / 2)}°.`, `The tilt is twice ${num(t / 2)}°, which is ${t}°.`],
      sense: `A single one would come out up in ${pct(p)} percent of the cases. ${m === 2 ? "Both together" : "All three together"} must be rarer, and they are.`,
      proof: () => solve((v) => agree(line(0), line(v)) ** m - all, 0, 180),
    });
  }
  const f = r.pick([20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120]), ups = r.int(0, n), value = (f / 2) * (2 * ups - n);
  if (value === 0) return null;
  return {
    question: `An atom with spin ${spin} acts like ${COUNT[n]} parallel halves. You swing the machine by ${f}° about the vertical. By what angle does the arrow of the state with ${ups === n ? "all" : COUNT[ups]} of the ${COUNT[n]} up turn? (The arrow of one up turns ahead by half the swing, and that of one down turns back by as much.)`,
    right: { text: `${num(value)}°`, value, why: `${ups} ${ups === 1 ? "time" : "times"} ${num(f / 2)}° ahead and ${n - ups} ${n - ups === 1 ? "time" : "times"} ${num(f / 2)}° back make ${num(value)}°.` },
    wrong: [
      { text: `${num((Math.sign(value) * f) / 2)}°`, value: (Math.sign(value) * f) / 2, why: `That is the turn of a single half. All ${COUNT[n]} turn, and their arrows are multiplied.`, mistake: "one-part-only", work: [`${f}° / 2 = ${num(f / 2)}°`] },
      { text: `${num(2 * value)}°`, value: 2 * value, why: "Each half turns its arrow by half the swing and not by the whole.", mistake: "whole-angle", work: [`${f}° for each: ${num(2 * value)}°`] },
      { text: `${num(-value)}°`, value: -value, why: `The way around is wrong. Here ${ups > n - ups ? "the ups are more, and they turn ahead" : "the downs are more, and they turn back"}.`, mistake: "lost-sign" },
      { text: `${num((n * f) / 2)}°`, value: (n * f) / 2, why: "You let all of them turn ahead. The downs turn back.", mistake: "lost-sign", work: [`${n} × ${num(f / 2)}° = ${num((n * f) / 2)}°`] },
    ],
    solution: ["The amplitude of the whole is the product of the amplitudes of its halves, and when arrows are multiplied, their angles add.", `Each up brings +${num(f / 2)}°, each down −${num(f / 2)}°.`, `${ups} ${ups === 1 ? "up" : "ups"} and ${n - ups} ${n - ups === 1 ? "down" : "downs"}: ${num(ups * (f / 2))}° − ${num((n - ups) * (f / 2))}° = ${num(value)}°.`],
    sense: `Along the vertical this state has ${num(ups - n / 2)} ħ of spin, and ${num(ups - n / 2)} × ${f}° is the same angle.`,
    proof: () => { let z: C = [1, 0], sum = 0, last = 0; for (let i = 0; i < n; i++) for (let j = 0; j < 100; j++) { z = times(z, turned(((i < ups ? 1 : -1) * f) / 200)); let now = degrees(Math.atan2(z[1], z[0])); while (now - last > 180) now -= 360; while (now - last < -180) now += 360; sum += now - last; last = now; } return sum; },
  };
};

const ideas: Idea[] = [
  {
    id: "two-answers", name: "One question, two answers", concept: true,
    spot: "The question asks what a sorting machine will find, whether something lies between up and down, or what is left of an earlier result.",
    teach: [
      "Think of a very strict clerk who knows only one question: “Yes or no?” Whatever you say, the clerk writes down yes or no. “A little” does not exist on the form. A sorting machine is such a clerk. Its question is “up or down along my line?”, and an electron always gives one full answer.",
      "For one line the answer is settled beforehand. An electron that came out up along the vertical will come out up along the vertical again, today and tomorrow. Ask it about another line, and there is no settled answer. There are only chances, fixed by the angle between the two lines.",
      "The answer also changes the electron. If it comes out “right” in a machine on its side, it is a right electron from then on. The old up is gone. So always look at the last machine that let it pass, and forget the ones before.",
      "And do not think of “half up, half right” as a heap of ups and downs. A heap is uncertain along every line. An electron always has one line along which it is certain.",
    ],
    see: {
      demo: { plot: "spinhalf" },
      guess: "The first machine gives only ups. Set the angle to 90 degrees. An arrow seen from the end shows nothing of its length. Will the readout show nothing too? Then try 180 degrees.",
      saw: "At 90 degrees it says 50 percent up and 50 percent down. There is no line for “nothing”. At 180 degrees it is 0 and 100: a sure answer again, because this machine asks about the same line, only upside down.",
    },
    plan: [
      "Which line is the electron surely up along? Look at the last machine whose beam went on.",
      "Which line does the next machine ask about?",
      "The same line: a sure answer. Another line: two answers, with chances.",
      "Two ways joined again: has anything recorded the way? If not, nothing has happened.",
    ],
    say: {
      ask: "Your friend says: “An electron that lies sideways has no up or down, so an upright machine should leave it alone.” What do you say?",
      points: ["A machine has only two answers along its line", "Sideways means that both have the same chance", "Each single electron gives one full answer", "Afterwards it is up or down and no longer sideways"],
      model: "An upright machine knows only two answers, up and down. There is no beam in the middle. For a sideways electron both answers have the same chance, so one electron goes fully up and the next one fully down, and nobody can say which it will be. And once it has come out up, it is an up. Its old sideways direction is gone.",
    },
    step: "One question, two answers",
    before: { lesson: "spin-one", what: "what a sorting machine does, and why a filter gives a new state" },
    make: fromCases(ANSWERS),
  },
  {
    id: "half-angle", name: "The chance goes with half the tilt",
    spot: "An electron is surely up along one line and is measured along another. An angle is given and a chance is wanted, or the other way around, or there are filters in a row.",
    teach: [
      "Picture two pointers joined by gears. One is the machine in the room. The other is the state, drawn on paper. When the first goes 60 degrees, the second goes 30. When the first stands on its head, at 180, the second has gone 90 and stands at a right angle to where it began.",
      "Why just half? One fact decides it. In a machine that is upside down an up is surely down, so nothing of the old state may be left. On paper that means a right angle, 90 degrees. Going evenly from 0 to 90 while the machine goes from 0 to 180 is going half as fast.",
      "The amplitude is how far the turned pointer still reaches along its old line. That is the cosine. The chance is its square. So for a tilt of 60 degrees: half is 30, the cosine is 0.866, the square is 0.75. For 120 degrees it is cos 60° = 0.5, squared 0.25.",
      "With several filters use the rule at each one, always from the line of the filter before. Each takes its share of what is left, so the shares are multiplied.",
    ],
    see: {
      demo: { plot: "spinhalf" },
      guess: "At 0 degrees all come out up, at 90 degrees half of them. What will it be at 45 degrees, exactly between? Write down your guess, then set the slider. Do the same for 135 degrees.",
      saw: "At 45 degrees it is 85 percent and not 75. At 135 degrees it is 15 percent and not 25. The curve is flat at both ends and steep in the middle. That is why many small steps lose so little.",
    },
    plan: [
      "Find the line along which the electron is surely up, and the angle from there to the new line.",
      "Halve that angle.",
      "Cosine for the same answer, sine for the opposite one, then square.",
      "Filters in a row: do this at each one and multiply the shares.",
      "Check: less than 90 degrees must give more than half.",
    ],
    say: {
      ask: "Why does the rule for the electron have half the angle in it, when the rule for polarized light has the whole one?",
      points: ["The chance is zero when two states exclude each other", "Upright and flat light exclude each other, and they are 90 degrees apart", "Up and down exclude each other, and they are 180 degrees apart", "The state always turns through 90 degrees in between"],
      model: "In both cases the state turns by 90 degrees on its way to its opposite, and a cosine squared goes from 1 to 0 on that way. For light the opposite of upright is flat, and that is 90 degrees away in the room as well. For the electron the opposite of up is down, and that is 180 degrees away. So its state turns only half as far as the machine.",
    },
    step: "Half angles",
    before: { lesson: "polarization", what: "what a turned filter lets through, and why it is the square of a cosine" },
    make: halfAngle,
  },
  {
    id: "add-then-square", name: "Two ways into one beam",
    spot: "Two amplitudes are given, C₊ and C₋, and a tilted machine. Or two ways lead to the same beam.",
    teach: [
      "Think of an account that gets two bookings, one from Up and one from Down. A booking can be below zero. What counts at the end is the balance, so +0.5 and −0.4 leave 0.1. Nobody would square the two bookings and add the squares.",
      "The table for a tilt says how much each booking is. For the beam “up” it is cos(θ/2) × C₊ from Up and sin(θ/2) × C₋ from Down. For the beam “down” it is −sin(θ/2) × C₊ and cos(θ/2) × C₋. Add first. Then square the balance, and that is the chance.",
      "Try it with 0.6 and 0.8 at 90 degrees, where cosine and sine are both 0.707. Up gets 0.424 + 0.566 = 0.99, and squared that is 98 percent. Down gets −0.424 + 0.566 = 0.142, and squared that is 2 percent. Together 100. With added chances you would have got 50 and 50.",
      "There is one exception. If anything in the world shows whether it was up or down before, there are two separate accounts. Then square each booking and add the chances.",
    ],
    see: {
      demo: { plot: "halfamp" },
      guess: "Read off the two amplitudes at a tilt of 60 degrees. Now tilt by 60 degrees twice, with nothing recorded between. To stay up it can go up and up, or down and back up. Will the way by down add something, or take something away?",
      saw: "At 60 degrees the curves show 0.87 for up and −0.5 for down. Up and up gives 0.75, down and back gives −0.25, and together that is 0.5. The curve shows just that at 120 degrees. The second way takes something away, and no adding of chances could do that.",
    },
    plan: [
      "Halve the tilt and write down its cosine and sine.",
      "Write down the line of the table for the beam you want, with its signs.",
      "Multiply along each way.",
      "No record: add, then square. With a record: square each one, then add.",
      "Do the other beam as well. The two chances must make 1.",
    ],
    say: {
      ask: "An electron has 0.6 for up and 0.8 for down. Why is it wrong to say that it is up with 36 percent and down with 64 percent, and to go on from there?",
      points: ["The percent are right for an upright machine", "In another machine both amplitudes lead to the same beam", "There they add with their signs and can help or cancel", "Whoever squares too soon loses the signs"],
      model: "The percent are right if you measure upright. But in a tilted machine both amplitudes lead into the same beam, and there they add like bookings on an account, with their signs. They can help each other or cancel. If I square first, the signs are gone, and I get the counts of a shuffled mixture. The experiment finds something else.",
    },
    step: "Work one through",
    before: { lesson: "amplitudes", what: "the two rules: multiply along a way, add over the ways, and square at the end" },
    make: addThenSquare,
  },
  {
    id: "any-direction", name: "Two arrows, one direction",
    spot: "Two amplitudes are to be read as a direction, or something turns about the vertical, or the amplitudes have an angle between them.",
    teach: [
      "Think of the two hands of a clock that hangs crooked on the wall, with all the numbers gone. How the whole clock is turned tells you nothing. But the lengths of the hands are something, and so is the angle between them. The two amplitudes of an electron are such a pair of hands.",
      "The lengths say how far the electron leans. The length for up is the cosine of half the tilt. With 0.5 and 0.866 half the tilt is 60 degrees, so the electron points 120 degrees away from the vertical, below the flat plane.",
      "The angle between the hands says toward which side it leans. No angle: toward x. A quarter turn, the factor i: toward y. Half a turn, a minus sign: away from x.",
      "A swing about the vertical moves one hand ahead by half its angle and the other one back by half. The lengths stay, so no chance of up or down changes. The angle between the hands grows by the whole angle, and that is the turned direction. You notice it when you ask about a sideways line. There the two hands are added, and their angle decides how much is left.",
    ],
    see: {
      demo: { plot: "tiltfield" },
      guess: "Here a magnetic field turns the spin of an electron that begins as up. The slider sets the angle between the field and up. At 90 degrees the field lies sideways. What will happen if you set the angle to 0, so that the electron points along the field?",
      saw: "At 90 degrees the electron goes from up to down and back, once around in 35.7 billionths of a second. At 0 degrees nothing seems to happen: always up, though the field still turns the spin. The turn goes about the electron's own line. Only the two arrows move, and this graph does not show them.",
    },
    plan: [
      "Are the chances of up and down asked? Then only the two sizes count.",
      "Tilt: the size for up is the cosine of half the tilt. Double the angle.",
      "Side: the angle from the arrow of up to the arrow of down, counted from x toward y.",
      "A swing changes only the angle between the arrows, by the angle of the swing.",
      "For a sideways or tilted line, add the two arrows with their angle, then square.",
    ],
    say: {
      ask: "Along x, along y, and opposite to x: an upright machine finds half ups in all three. What is different in the amplitudes?",
      points: ["Both sizes are 0.707 in all three", "The angle between the two arrows is different: 0, 90 and 180 degrees", "This angle is the direction in the flat plane", "It shows when a machine lies on its side, because then the arrows are added"],
      model: "The sizes are the same, 0.707 and 0.707, so an upright machine cannot tell the three apart. What differs is the angle between the two arrows. It is zero along x, a quarter turn along y and half a turn opposite to x. An upright machine squares each arrow by itself and never sees the angle. A machine on its side adds them, and then everything depends on it.",
    },
    step: "Every state points somewhere",
    before: { lesson: "algebra", what: "what e^(iφ) is: an arrow of length 1, turned by the angle φ" },
    make: anyDirection,
  },
  {
    id: "full-turn", name: "Once around gives a minus sign",
    spot: "Something is turned by 360 degrees or more, two halves of a beam meet, or two equal particles change places.",
    teach: [
      "Take two gear wheels, a small one with 20 teeth and a large one with 40, and paint a mark at the top of each. Turn the small one once around. Its mark is on top again. The mark on the large wheel is at the bottom. Only when the small wheel has gone around twice are both marks on top.",
      "The small wheel is the machine or the spin in the room. The large one is the arrow of the amplitude. After 360 degrees everything you can see is back, and the arrow points backward: the amplitude is multiplied by −1. After 720 degrees both are home.",
      "Can one see the large wheel? Alone it never shows, since the chance is a square. But split a beam, turn one half and join the two. Now an arrow of ½ meets an arrow of −½, and nothing is left. A bright counter goes dark. At 180 degrees the arrows stand at a right angle, and the counter shows one half.",
      "The same half turns decide what happens when two electrons change places. Each spin adds a quarter turn of its arrow, i × i = −1, and the swap has to make up for it with another minus sign. So electrons subtract.",
    ],
    see: {
      demo: { plot: "fullturn" },
      guess: "Set the neutrons that keep step to 60 percent. Without any turn the counter gets 80 percent. How many will it get at 360 degrees, when all spins point as at the start?",
      saw: "Only 20 percent, the lowest count of the whole curve. At 720 degrees it is 80 again. If a full turn were nothing, 360 degrees would have to give the same as 0. The curve needs twice as long.",
    },
    plan: [
      "Find the whole angle of the turn, all turns together.",
      "Halve it. That is how far the arrow has gone.",
      "Take away whole turns of the arrow. Half a turn left over is a minus sign.",
      "Is there another arrow to compare with? If so, add the two and square. If not, nobody sees the sign.",
    ],
    say: {
      ask: "If an electron looks quite the same after a full turn, how can anybody claim that something has changed?",
      points: ["Alone the sign cannot be seen, because the chance is a square", "One half of a split beam is turned, the other is not", "Where they meet, the arrows are added", "At 360 degrees they cancel, at 720 degrees they help each other again"],
      model: "Looking at it alone, nobody could. The chance is a square, and that hides a minus sign. But you can split a beam of neutrons, turn the spins in one half once around and bring the halves together. Then the arrows are added. If nothing had changed, the counter would be bright. It is dark, because one arrow has a minus sign. After two full turns it is bright again.",
    },
    step: "Around once is not enough",
    before: { lesson: "quantum-behavior", what: "how two ways to one place add as arrows and can cancel" },
    make: fullTurn,
  },
  {
    id: "in-a-row", name: "Turns in a row",
    spot: "Two or more turns follow each other, about different lines, and the end is asked for. Or the order of the turns is changed.",
    teach: [
      "Stand in an open field, facing north. “Ten steps forward, then a quarter turn to the right” and “a quarter turn to the right, then ten steps forward” are the same two orders. But they end in different places, ten steps to the north or ten steps to the east. What you did first changes what the second one means.",
      "With turns it is the same. Follow the line along which the electron is up. A turn about y carries up over to x. A turn about the vertical carries x over to y, but it leaves up where it is, since up lies on the axis. So “first y, then z” ends along y, and “first z, then y” ends along x.",
      "The table for several turns is made step by step in the same way. Go through each step, multiply along each way, and add over the ways in between. When arrows are multiplied, their angles add. That is why a swing before and a swing after a tilt end up as sums and differences of their half angles.",
      "To undo a row of turns, begin with the last one and turn it back, then the one before.",
    ],
    plan: [
      "Write down where the electron points at the start.",
      "Take the first turn only. Does the line lie on the axis? Then it stays. If not, carry it around the axis.",
      "Write down the new line, and only then take the next turn.",
      "At the end find the angle to the line of the machine. The chance is the squared cosine of half of it.",
    ],
    say: {
      ask: "An electron is up. Why does a quarter turn about the vertical do nothing visible at first, but a lot if you do it after a quarter turn about y?",
      points: ["Up lies on the axis of this turn, so the direction stays", "After the turn about y the electron lies along x", "x does not lie on the vertical axis, so the turn carries it to y", "The order decides what the second turn meets"],
      model: "At first the electron points along the very axis of the turn, like a pencil that you roll between your fingers. Its direction stays, and only its arrow turns. After a quarter turn about y it lies along x, across that axis. Now the same turn swings it around to y. The turn is the same both times. What it finds is not.",
    },
    step: "Any turn at all",
    before: { lesson: "spin-one", what: "how the tables of two steps are multiplied, and why the order matters" },
    make: inARow,
  },
  {
    id: "sound-table", name: "Is this table a turn?",
    spot: "Four numbers in two rows are given. One is missing, or the table is to be tested, or the turn behind it is to be found.",
    teach: [
      "A sorting office gets 100 letters and has two boxes. Whatever the letters are, 100 must be in the boxes at the end. A table that turns C₊ and C₋ into new amplitudes makes the same promise: whatever electron goes in, the chances that come out make 1.",
      "First test, an electron that is up. It comes out with the two numbers of the first column, so their squares must add to 1. An electron that is down does the same with the second column. That is easy to check, and it is not enough.",
      "Second test, the mixtures. Take the rows 0.8, 0.6 and 0.6, 0.8, and send in 0.707 and 0.707. Up gets 0.99 and down gets 0.99: nearly two electrons out of one. With −0.6 in the lower left corner down gets 0.141, and the squares are 0.98 and 0.02.",
      "There is a short way to find out: a d − b c, the corners multiplied, less the other two multiplied. The good table gives 0.64 + 0.36 = 1. The bad one gives 0.64 − 0.36 = 0.28. By our choice of the common angle every turn has 1. For two turns in a row these two numbers are multiplied, and 1 × 1 is 1 again.",
    ],
    see: {
      demo: { plot: "halfamp" },
      guess: "These two curves are the first column of the table for a tilt: up to up, and up to down. Set the tilt to 120 degrees. Up reads 0.5. Before you look at the other curve: how large must it be, so that the two squares add to 1?",
      saw: "0.87 in size, since 0.25 and 0.75 make 1. The curve stands below zero, at −0.87. The table for a tilt has the same size once more, with a plus, in the upper right corner. That one difference in sign makes a d − b c come out as 0.25 + 0.75 = 1.",
    },
    plan: [
      "Square the numbers in each row and each column. The sums must be 1.",
      "Work out a d − b c, with all signs. It must be 1.",
      "If it is not, send in 0.707 and 0.707 and see what goes wrong.",
      "For the turn behind the table: the size of a is the cosine of half the tilt, and the angles of a and b give the swings.",
    ],
    say: {
      ask: "Somebody shows you a table in which every row and every column has squares that add to 1. Why is that not enough for a turn?",
      points: ["This tests only electrons that are purely up or purely down", "Most electrons are mixtures, and there the products of the numbers count too", "With a wrong sign these products do not cancel", "a d − b c = 1 catches it"],
      model: "Those sums test only two kinds of electrons, pure ups and pure downs. For a mixture I add two amplitudes before I square, and then products of the numbers in the table appear as well. They must cancel between the two beams, and that needs one minus sign. Without it the chances make too much or too little. So I also work out a d − b c, which must be 1.",
    },
    step: "Two debts paid",
    before: { lesson: "spin-one", what: "how a table of amplitudes is read, tested and multiplied" },
    make: soundTable,
  },
  {
    id: "two-halves", name: "Two halves make a one",
    spot: "Two or more spins one half stand side by side with the same direction, or an atom of higher spin is taken apart into halves.",
    teach: [
      "Take two bent coins that show heads in 3 of 4 throws. Throw both. Two heads come in 0.75 × 0.75, which is 56 percent. Two tails come in 0.25 × 0.25, about 6 percent. And one of each? The first can be heads and the second tails, or the other way around. That is twice 0.75 × 0.25, which is 38 percent.",
      "Two electrons that are both up are such a pair of coins. In a machine tilted by 60 degrees each has the chance 0.75 to stay up. So there are three results, with 56, 38 and 6 percent.",
      "Three results, as with the three beams of a spin one. Look into the table for spin one at 60 degrees, and you find the same three numbers. So a spin one can be built of two halves that stand parallel. Three parallel halves have four results, and they make spin 3/2.",
      "The arrows agree as well. If you swing the machine, each half turns its arrow by half the angle. Multiplied together the two halves make a whole angle, and that is why a spin one is back after a single full turn.",
    ],
    see: {
      demo: { plot: "spinone" },
      guess: "This graph is for a spin one that starts in its upper state. Think of it as two halves, both up, and tilt by 90 degrees. Each half is up with 50 percent. How strong will the three beams be? Are they equal?",
      saw: "25, 50 and 25 percent. The middle beam is twice as strong, because it can come about in two ways. At 60 degrees it is 56, 38 and 6 percent, just like the two bent coins.",
    },
    plan: [
      "Find the chance p for a single half to be up: the squared cosine of half the tilt. Down has 1 − p.",
      "Multiply for one definite way, such as first up, second down.",
      "Count the ways that lead to the same result, and add them.",
      "Check that the chances of all the beams make 1.",
    ],
    say: {
      ask: "Why does the middle beam of a spin one get half of the atoms at 90 degrees, and not a third?",
      points: ["The spin one acts like two parallel halves", "At 90 degrees each half is up or down with equal chance", "The middle beam means one up and one down, and that can happen in two ways", "Each of the outer beams has only one way"],
      model: "Think of the atom as two halves that both start up. At 90 degrees each is up or down with even odds, so there are four equally likely results: up up, up down, down up, down down. The middle beam collects two of the four, and each outer beam one. That makes a half in the middle and a quarter on each side.",
    },
    step: "Two halves make a one",
    before: { lesson: "probability", what: "why chances multiply for two things together, and add over different ways" },
    make: twoHalves,
  },
];

export const coach: LessonCoach = {
  lesson: "spin-half", mistakes, ideas,
  questions: {
    // An electron is “up”. You measure it sideways, at 90 degrees.
    pznidr: {
      idea: "two-answers", level: 1, options: [{ mistake: "ready-answer", work: ["An arrow that points up has no part sideways, so zero"] }, null, { mistake: "ready-answer", work: ["It leans over to one side, always the same one"] }],
      solution: ["The machine lies on its side, and it still asks its one question: this way or that way along my line? It has no third answer.", "So the electron comes out left or right, each time fully.", "Which one? Up is 90° away from left and 90° away from right. Nothing prefers a side, so each gets half.", "The rule agrees: half of 90° is 45°, cos 45° = 0.707, and squared that is 0.5."],
      sense: "Afterwards it is a left or a right electron. Ask it about up again, and you get half and half once more.",
    },
    // Suppose g were equal to the tilt itself.
    "1v1967g": {
      idea: "half-angle", level: 2, options: [null, { mistake: "another-question", work: ["Upside down, so an up must be a down"] }, { mistake: "equal-shares", work: ["A turned machine cannot know, so half and half"] }],
      solution: ["Do as the question says, and let the amplitude to stay up be the cosine of the whole tilt.", "At 180° that is cos 180° = −1.", "The chance is the square, 1. So this rule says: surely up.", "But the up of a machine on its head is our down. Nature says: surely down. So the rule with g = θ is wrong.", "With g = θ/2 it is cos 90° = 0, and that is right."],
      sense: "One sure fact is enough to throw out a wrong rule. Such tests at the extremes cost nothing.",
    },
    // At 60 degrees, cos 30° = 0.866.
    "1c1s46m": {
      idea: "half-angle", level: 1,
      typed: [
        { value: 25, why: "You used the whole 60°. The states are only 30° apart. Or you gave the chance of down, which is also 25 percent.", mistake: "whole-angle", work: ["cos 60° = 0.5", "0.5² = 0.25, so 25 percent"] },
        { value: 86.6, why: "0.866 is the amplitude. The chance is its square.", mistake: "amplitude-is-chance", work: ["cos 30° = 0.866, so 86.6 percent"] },
        { value: 66.7, why: "You let the chance fall evenly, a third of the way for 60 of 180 degrees. It starts out flat and falls less than that.", mistake: "evenly", work: ["1 − 60 / 180 = 0.667"] },
        { value: 50, why: "Two answers, but not two equal ones. Half and half comes only at 90°.", mistake: "equal-shares" },
      ],
      solution: ["The machine is tilted by 60°, and the state turns half as far, 30°.", "The amplitude to stay up is cos 30° = 0.866.", "The chance is its square: 0.866 × 0.866 = 0.75, or 75 percent."],
      sense: "60° is closer to up than to down, so it must be more than half. The other 25 percent come out down.",
    },
    // Four filters, each one 45° farther.
    bbbc2w: {
      idea: "half-angle", level: 2,
      typed: [
        { value: 85.4, why: "That share passes the first filter. The other three take their share too.", mistake: "one-part-only", work: ["cos² 22.5° = 0.854"] },
        { value: 41.6, why: "You took away the same number at each filter. Each one takes its share of what is left, and that gets smaller.", mistake: "evenly", work: ["Lost in each filter: 14.6 percent", "100 − 4 × 14.6 = 41.6 percent"] },
        { value: 6.25, why: "You used the whole 45° in the cosine. The states are only 22.5° apart.", mistake: "whole-angle", work: ["cos² 45° = 0.5", "0.5 × 0.5 × 0.5 × 0.5 = 0.0625"] },
        { value: 0, why: "That would be so with the last filter alone. But each filter gives the electron a new state, and the next one meets only that.", mistake: "remembers-start", work: ["The last one stands at 180°, and cos² 90° = 0"] },
      ],
      solution: ["The first filter is 45° away from up, so the share cos² 22.5° = 0.854 passes.", "What has passed is up along the line of this filter. For the second one the start is forgotten, and again it is 45° away. So again 0.854 passes, and so on.", "Shares in a row multiply: 0.854 × 0.854 = 0.729, and 0.729 × 0.729 = 0.532.", "About 53 percent get through all four, and they come out as downs."],
      sense: "Without the three filters in between nothing would get through. A question can change the thing it asks.",
    },
    // C₊ = 0.6 and C₋ = 0.8, tilted by 90°.
    "1pp7u9y": {
      idea: "add-then-square", level: 2,
      typed: [
        { value: 50, why: "You squared too soon and added two chances. Nothing records whether it was up or down before, so the amplitudes add first.", mistake: "chances-for-arrows", work: ["0.36 × 0.5 + 0.64 × 0.5 = 0.5"] },
        { value: 2, why: "One sign went astray. In the line for up both numbers of the table are plus. With a minus you get the chance of down.", mistake: "lost-sign", work: ["0.566 − 0.424 = 0.142", "0.142² = 0.02"] },
        { value: 18, why: "That is the way by up alone. The way by down leads to the same beam.", mistake: "one-part-only", work: ["0.6 × 0.707 = 0.424", "0.424² = 0.18"] },
        { value: 64, why: "You put the whole 90° into the table. It wants half of it. With 90° up and down only change places.", mistake: "whole-angle", work: ["cos 90° = 0 and sin 90° = 1", "0 × 0.6 + 1 × 0.8 = 0.8, and 0.8² = 0.64"] },
      ],
      solution: ["Half the tilt is 45°, with cosine and sine 0.707.", "By way of up: 0.6 × 0.707 = 0.424. By way of down: 0.8 × 0.707 = 0.566.", "Both lead to the same beam, and nothing records the way. So add: 0.424 + 0.566 = 0.99.", "Square last: 0.99² = 0.98, or 98 percent.", "Check with the other beam: −0.424 + 0.566 = 0.142, squared 0.02. Together 1."],
      sense: "Half the tilt of this electron is 53.1°, so it is up along a line at 106.3°. That is only 16° from the machine, so nearly all must come out up.",
    },
    // The machine is turned by 40° about the vertical, without tilting it.
    "1qs89h7": {
      idea: "any-direction", level: 1, options: [{ mistake: "wrong-turn", work: ["cos² 20° = 0.883"] }, { mistake: "equal-shares", work: ["The machine was turned, so nobody knows any more"] }, null],
      solution: ["First ask: where does the up of the machine point now? Still up. Turning it on the spot has not moved it.", "So it asks the same question as before, and the electron has a sure answer to that.", "What has changed is the arrow of the amplitude. It has turned by 20°, half of 40°, and its length is still 1.", "The chance is the square of the length: 1, or 100 percent."],
      sense: "Put a bathroom scale on the floor facing another wall. It shows the same weight, because it still asks about down.",
    },
    // How do we know that a full turn changes the sign?
    zphl2b: {
      idea: "full-turn", level: 2, options: [null, { mistake: "amplitude-is-chance", work: ["The amplitude is now −1, so one should be able to see it"] }, { mistake: "hidden-means-nothing", work: ["No chance has changed, so the sign is only a way of writing"] }],
      solution: ["What can be counted is a square, and (−1)² is 1. So on a single electron nobody will ever see the sign.", "But two arrows are added before they are squared. So give the turned one a partner that was not turned.", "Split a beam of neutrons, turn the spins in one half by 360°, and join the halves. ½ − ½ = 0: the bright counter goes dark.", "If the sign were only a matter of writing, the counter would not care."],
      sense: "It is the same with two pendulums that swing opposite ways. Each one alone looks like any other pendulum. Side by side you see it at once.",
    },
    // C₊ = 0.8 and C₋ = 0.6. How far is its direction tilted?
    x36ucm: {
      idea: "any-direction", level: 2,
      typed: [
        { value: 36.9, why: "36.9° is half the tilt, the angle between the states. The line in the room leans twice as far.", mistake: "whole-angle", work: ["cos 36.9° = 0.8, so 36.9°"] },
        { value: 106.3, why: "You used the 0.6 of the arrow for down as a cosine. That is how far the line is away from pointing straight down.", mistake: "another-question", work: ["cos 53.1° = 0.6", "2 × 53.1° = 106.3°"] },
        { value: 18.45, why: "You halved the 36.9° once more. It is already half the tilt, so it has to be doubled.", mistake: "whole-angle", work: ["36.9° / 2 = 18.45°"] },
      ],
      solution: ["For an electron that is up along a line with the tilt θ, C₊ has the size cos(θ/2).", "0.8 is the cosine of 36.9°. So half the tilt is 36.9°.", "The tilt is twice that, 73.8°.", "Check with the other one: sin 36.9° = 0.6, and that is C₋."],
      sense: "Up has 64 percent, a little more than half. So the line must lean by a little less than 90°. It does.",
    },
    // Two quarter turns, about z and about y, in two orders.
    "1dnir33": {
      idea: "in-a-row", level: 2, options: [{ mistake: "order-free", work: ["90° and 90°, whichever comes first"] }, null, { mistake: "hidden-means-nothing", work: ["Along the vertical both plans give half and half, so nothing can tell them apart"] }],
      solution: ["Plan 1. The electron is up, and up lies on the axis z. So the first turn leaves its direction as it is. Then the turn about y takes up to x. End: along x.", "Plan 2. The turn about y takes up to x at once. Now it lies across the axis z, and the turn about z takes x on to y. End: along y.", "Measure along x. After plan 1 every electron is up there. After plan 2 it is 90° away, and only half are.", "So the two orders end in different states, and one machine shows it."],
      sense: "A book on the table does the same. Two quarter turns about different lines, done in the other order, leave it lying another way.",
    },
    // The table 0.8, 0.6 and 0.6, 0.8.
    "10z6lfz": {
      idea: "sound-table", level: 2, options: [{ mistake: "up-and-down-only", work: ["0.64 + 0.36 = 1 in every row and column"] }, null, { mistake: "wrong-turn", work: ["A turn about the vertical has e^(iφ/2) in it, so every turn must"] }],
      solution: ["The squares in the rows and columns add to 1. That tests electrons that are purely up or purely down.", "Now a mixture, 0.707 and 0.707. Up gets 0.566 + 0.424 = 0.99, and down gets 0.424 + 0.566 = 0.99.", "Squared, each has 0.98, together 1.96. Nearly two electrons out of one: that cannot be.", "The short test shows it too: a d − b c = 0.64 − 0.36 = 0.28, and it should be 1.", "With −0.6 in the lower left corner it is 0.64 + 0.36 = 1. That is a tilt of about 74°."],
      sense: "A tilt toward x needs no i. What it cannot do without is its one minus sign.",
    },
    // Two electrons are both up, measured at 90°. One up and one down?
    "1pws3p6": {
      idea: "two-halves", level: 2,
      typed: [
        { value: 25, why: "That is the chance that the first is up and the second down. The other way around counts as well.", mistake: "one-part-only", work: ["0.5 × 0.5 = 0.25"] },
        { value: 33.3, why: "Three results, but not three equal ones. One up and one down can come about in two ways, the others in one.", mistake: "equal-shares", work: ["100 / 3 = 33.3"] },
        { value: 100, why: "You added the two chances. For two things that must both come true they are multiplied.", mistake: "chances-for-arrows", work: ["0.5 + 0.5 = 1"] },
        { value: 0, why: "You used the whole 90° for each electron. Its cosine is 0, so both would be surely down. The cosine wants 45°.", mistake: "whole-angle", work: ["cos² 90° = 0, so both down"] },
      ],
      solution: ["For each electron half the tilt is 45°, so up has cos² 45° = 0.5 and down has sin² 45° = 0.5.", "First up and second down: 0.5 × 0.5 = 0.25.", "First down and second up: 0.25 once more.", "You could look which of them it was, so the chances add: 0.5, or 50 percent."],
      sense: "Both up and both down have 25 percent each, and 25 + 50 + 25 = 100. These are the three beams of a spin one at 90°.",
    },
  },
};
