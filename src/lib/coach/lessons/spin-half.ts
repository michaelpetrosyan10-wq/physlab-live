/** The coach for "Spin one half". See README.md in the folder above. */
import type { Random } from "../random";
import { type Case, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake, Value } from "../types";
import { capital, num, PEOPLE } from "../write";

const mistakes: Mistake[] = [
  {
    id: "ready-answer", habit: "everyday", name: "Thought the answer was there already",
    thinking: "A compass needle points somewhere before you look at it, and looking just tells you where. So it seems that an electron pointing up should show nothing sideways, or some fixed answer, or one that it was secretly carrying all along.",
    why: [
      "Take electrons that are certain to be up along the line x, and measure them in an upright machine. Half come out up and half come out down. Were they a hidden mix of ups and downs all along? We can test that. An up gives half and half along x, and so does a down, so any mix of the two would give half and half as well.",
      "But every one of these electrons comes out up along x. So they weren't a mix. For the vertical line there was no answer waiting, only two amplitudes.",
    ],
    fix: "Ask which line the electron is certain to be up along. Along that line you know the answer. Along any other line you only have chances, and they're chances for the same two full answers.",
    always: "One line has a sure answer. Every other line only has chances.",
  },
  {
    id: "remembers-start", habit: "everyday", name: "Thought it remembers the beginning",
    thinking: "It started out one way, and nobody ever turned it over. So it feels like the old direction must still be in there somewhere, and every machine after that has to deal with it.",
    why: [
      "Follow a beam of ups into a machine lying on its side, and keep only what comes out to the right. Now measure those in an upright machine. Half of them come out down, even though every one of them started as up.",
      "If they remembered the start, that couldn't happen. An electron leaves each machine in the state of the beam it came out in, and whatever it was before is gone.",
    ],
    fix: "After each machine, write down the state of the beam that goes on. That's all the next machine ever gets to see.",
    always: "After each machine, start over from the beam it came out in.",
  },
  {
    id: "evenly", habit: "scaling", name: "Let the chance fall evenly",
    thinking: "Equal steps should cost equal amounts, the way a candle burns down. So it seems that the chance should drop by the same amount for every degree, or for every filter.",
    why: [
      "Look at a small tilt of 2 degrees. If the chance fell evenly from 0 to 180 degrees, you'd lose 1 electron in 90. You really lose 3 in 10,000, so a small tilt costs almost nothing.",
      "The curve starts out flat, gets steepest at 90 degrees and flattens out again at 180. It meets the straight line only at 0, 90 and 180 degrees, so you can't see the difference by testing at 90. Test at 45 degrees and you can: it's 85 percent, not 75.",
    ],
    fix: "Take half the tilt, then the cosine, then square it. For filters in a row, multiply the shares, because each filter takes its share of what's left.",
    always: "Small tilts are nearly free. The chance follows a curve, not a straight line.",
  },
  {
    id: "whole-angle", habit: "names", name: "Mixed up the tilt and its half",
    thinking: "Every tilt comes with two angles, the one in the room and the one between the two states, and it's easy to use one where you need the other. With light and polarizing filters they really are the same angle.",
    why: [
      "Test it on a machine that's upside down, at 180 degrees, where an up has to come out down. The cosine of 180 degrees is −1, and its square would make it certain to be up. That can't be right. The cosine of 90 degrees is 0, which is what we need.",
      "In the room, up and down are opposite, 180 degrees apart. As states they rule each other out, and we draw that as two lines at a right angle. So the state turns only half as far as the machine.",
    ],
    fix: "Cut the tilt in half before you take a cosine or a sine. If the question asks for the tilt itself, double the angle you found.",
    always: "The angle between the states is half the angle in the room.",
  },
  {
    id: "chances-for-arrows", habit: "adding", name: "Added chances in the wrong place",
    thinking: "You had two chances in front of you, and when there are two roads into the same town, you add them. It's such a familiar step that it feels right wherever two chances meet.",
    why: [
      "Take the electron with 0.707 and 0.707, and tilt the machine by 90 degrees. Each way to up has the amplitude 0.5, so on its own it has the chance 0.25. If you add the chances, you get 0.5. But the amplitudes give 0.5 + 0.5 = 1, so every electron should come out up, and that's what we count.",
      "For down the two amplitudes are −0.5 and 0.5, and they cancel. Two chances can never cancel, so adding chances could never give you the zero that we measure there.",
    ],
    fix: "For two ways to the same end, add the amplitudes with their signs and then square. For two things that both have to happen, multiply. Chances only add when something in the world could tell you which way it went.",
    always: "Same end, no record: add first, then square.",
  },
  {
    id: "amplitude-is-chance", habit: "names", name: "Took the amplitude for the chance",
    thinking: "The amplitude is the number you get from the table, and like a chance, its size is never more than 1. So it feels like something you could count or see directly.",
    why: [
      "At a tilt of 90 degrees the table gives 0.707 for up and −0.707 for down. Those can't be chances, because one is below zero and they add up to nothing. Their squares are 0.5 and 0.5, and those add to 1.",
      "What we can count is electrons, and the counts follow the squares. Squaring hides the sign and the angle of an arrow, so you only notice them when you add the arrow to another one before you square.",
    ],
    fix: "Finish with a square. Then check that the chances for all the beams add to 1.",
    always: "Square last, and check that the chances of all the beams add to 1.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a minus sign",
    thinking: "You had the sizes right, and somewhere a sign or a direction got switched. That happens easily, because as long as there's only one number to square, a minus sign makes no difference.",
    why: [
      "Send the electron with 0.707 and 0.707 through the table for 90 degrees, but leave out the minus sign. Up gets 0.5 + 0.5 = 1, so it's certain. Down gets 0.5 + 0.5 = 1, so that's certain too. One electron can't do both.",
      "With the sign, down gets −0.5 + 0.5 = 0. That one minus sign is what makes the two chances add to 1, no matter which electron you send in.",
    ],
    fix: "Write down the table with its signs before you put in any numbers. And if there are lines in a room, draw them before you add or subtract angles.",
    always: "Work out both beams. If the chances don't add to 1, look for a sign.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left out one part",
    thinking: "One part of the story stood out, and that's the part you worked with. It's easy to miss the other one, like the second way, the second particle, or what happened one step earlier.",
    why: [
      "Toss two coins. You can get one head and one tail in two ways, because either coin could be the one that shows heads. If you count only one of them, the chances for all the results add up to 75 percent, and a quarter of your tosses have vanished.",
      "It's the same here. An electron can reach a beam by way of up or by way of down, a pair has two members, and a beam that gets to the third machine has already lost something at the second.",
    ],
    fix: "Before you calculate, list the ways to the end, the particles, and the machines along the path. Then go through your list.",
    always: "List every way, every particle and every machine. Then calculate.",
  },
  {
    id: "another-question", habit: "reading", name: "Answered a neighboring question",
    thinking: "What you found means something, and it belongs to this story. But it answers a different question, like a step along the way, the other beam, another kind of beam, or what nature does when the question asked about a made-up rule.",
    why: [
      "These numbers are easy to mix up because they're so closely related. For a tilt of 60 degrees, 30 is half the tilt, 0.866 is the amplitude for up and 75 percent is its chance, while 0.5 is the size for down and 25 percent is that chance. All five are right, but only one of them answers the question.",
      "Put your number into a sentence: “25 percent is the chance to come out down.” If the question was about up, you'll hear it right away.",
    ],
    fix: "Before you answer, say in one sentence what your answer means, and compare that with the last sentence of the question.",
    always: "Say what your answer means, then read the question again.",
  },
  {
    id: "equal-shares", habit: "everyday", name: "Shared the chances out evenly",
    thinking: "Nobody can know the result ahead of time, and there are only a few possible results. So it seems fair to give each of them the same chance, like the sides of a coin or a die.",
    why: [
      "A coin is fair because its two sides are alike. For an electron that's up, the two beams aren't alike at all. Tilt the machine by 1 degree, and only about 1 electron in 13,000 comes out down. You can't be sure of the result, but it's nowhere near even.",
      "You get half and half when the machine is at 90 degrees to the electron's line, because then the electron is equally far from both answers.",
    ],
    fix: "Find the amplitude for each result and square it. The chances are only equal when the squares say so.",
    always: "Uncertain doesn't mean even. Work it out.",
  },
  {
    id: "wrong-turn", habit: "viewpoint", name: "Took one kind of turn for the other",
    thinking: "A turn is a turn, so what's true for one should be true for the other. But we have two kinds here. A tilt leans the machine's up over to one side, and a swing turns the machine around its own up, like a plate on a turntable.",
    why: [
      "Spin around on your heel. Your head stays above your feet, so somebody who only asks “is your head up?” sees no change. Now lean over to one side, and the answer changes.",
      "A swing leaves the machine's up where it was, so no electron switches beams. It only turns the two arrows against each other, and that matters when somebody asks about a sideways line. A tilt mixes the two amplitudes, with a cosine and a sine.",
    ],
    fix: "Ask whether the machine's up points somewhere new. If it does, use the cosine and sine of half the tilt. If it doesn't, only the arrows turn.",
    always: "Has the machine's up moved? Ask that first.",
  },
  {
    id: "hidden-means-nothing", habit: "limits", name: "What doesn't show has no effect",
    thinking: "Something changed that you'd never see by counting ups and downs alone, like a sign, the angle between two arrows, or a record that nobody reads. So it seems like a matter of notation, or something too small to matter.",
    why: [
      "Compare 0.707, 0.707 with 0.707, −0.707. An upright machine gives half and half for both. But tilt it by 90 degrees, and every electron of the first kind comes out up while every electron of the second kind comes out down. They couldn't be more different.",
      "A sign shows up when you add the arrow to another one, either its partner in the same electron or the other half of a split beam. In 1975, that turned a bright beam of neutrons dark. And a record of the way keeps the arrows from being added at all, whether anyone reads it or not.",
    ],
    fix: "Ask whether this arrow will ever be added to another one. If it will, its angle matters, and so does anything that keeps the ways apart.",
    always: "A sign only shows next to another arrow. Look for that other arrow.",
  },
  {
    id: "once-around", habit: "everyday", name: "Once around is back again",
    thinking: "Turn a chair, a book or yourself by 360 degrees, and everything is the way it was. Nothing you've ever held in your hand acts any other way.",
    why: [
      "Try it with a belt. Put one end under a heavy book, pull it straight and turn the buckle all the way around once. Now the belt is twisted, and moving the buckle around without turning it won't help. Give it a second turn the same way, and you can pass the belt over the buckle and the twist comes out.",
      "The electron's arrow turns half as far as the machine. After 360 degrees it has made half a turn and points backward, which is −1. After 720 degrees it's back where it started.",
    ],
    fix: "Cut the angle of the turn in half, and then see where the arrow points.",
    always: "360 degrees gives a minus sign. 720 degrees brings it home.",
  },
  {
    id: "order-free", habit: "adding", name: "Thought the order doesn't matter",
    thinking: "With numbers the order makes no difference, since 3 + 5 is 5 + 3. And if you turn something around the same line twice, the angles really do add up like numbers.",
    why: [
      "Lay a book in front of you. Tip it away from you until it stands on its edge, then give it a quarter turn to the left around the vertical. Now start over and do the two turns in the other order. The book ends up in a different position.",
      "That's because the first turn moved the book, so the second one acts on it differently. When an electron is up, a turn around the vertical leaves it pointing up. Once it points along x, the same turn takes it to y.",
    ],
    fix: "Take one turn at a time, and after each one write down where the electron points.",
    always: "One turn at a time. Write down where it points now.",
  },
  {
    id: "up-and-down-only", habit: "limits", name: "Tested only up and down",
    thinking: "You checked what happens to an electron that's up and to one that's down. Everything else is built from those two, so if they work out, everything else should too.",
    why: [
      "Most electrons are neither up nor down. Take the rows 0.8, 0.6 and 0.6, 0.8 and send in the even mixture, 0.707 and 0.707. Up gets 0.99 and down gets 0.99. Square them and you get 0.98 twice, nearly 2 in all. One electron went in and two came out.",
      "The trouble comes from adding two arrows, and a pure up or a pure down only gives you one. The same goes for beams, where two very different beams can give the same counts in an upright machine.",
    ],
    fix: "Test it with a mixture too, or work out a d − b c. For a turn it has to be 1.",
    always: "Test with a mixture too, never just with up and down.",
  },
  {
    id: "odds-for-one", habit: "names", name: "Took the odds for the fate of one",
    thinking: "“75 percent” sounds like it describes each electron, as if three quarters of it went up, or as if it had to go up because the odds are better. If you were pouring water, you really could send three quarters of it one way.",
    why: [
      "Send in a single electron. One counter gives a full click, and the other one stays silent. Nobody has ever heard three quarters of a click.",
      "You only see the 75 percent when you count many electrons that were all prepared alike. Out of 1,000, about 750 come out up. Nobody can say ahead of time which ones, and any of them could have come out down.",
    ],
    fix: "Say it in two sentences. Each electron gives one full answer. The percentage tells you how often you get that answer when you send in many.",
    always: "One electron, one full answer. Percentages are for many.",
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
        question: `A beam of ${atom} atoms comes straight out of an oven. In each atom, one electron is left over without a partner. The sorting machine ${t === 0 ? "stands upright" : t === 90 ? "lies on its side" : `leans ${t}° to one side`}. What do you see on the glass plate behind it?`,
        right: ["Two separate marks", "The electron that's left over has spin one half, so it has two possible answers along any line."],
        wrong: [["One broad smear, because the spins point every way", "Ordinary little magnets would do that. A spin one half gives one of two full answers, whatever line you ask about.", "ready-answer"], ["Three marks, one of them in the middle", "You'd get three marks from atoms with spin one. These have spin one half, and there's no middle.", "another-question"]],
        solution: ["The paired spins cancel, so the whole atom acts like its one leftover electron.", "Along any line you choose, that electron's spin is +½ or −½, in units of ħ. There's no third value.", "Two values make two marks. Leaning the machine doesn't change how many there are."],
        sense: "In 1922 many physicists expected a smear. What they got was an empty gap between two marks.",
        because: "Going from +½ to −½ already takes one whole step, and nature only allows whole steps, so nothing fits in between.",
      };
    },
    (r) => {
      const thing = r.pick(["electron", "silver atom", "neutron"]), t = r.pick([30, 40, 50, 60, 70, 80]), p = pct(cos(t / 2) ** 2);
      return {
        question: `A single ${thing} that's certain to be up enters a machine tilted by ${t}°. Its chance of coming out up there is ${p} percent. What will happen to this one ${thing}?`,
        right: ["All of it comes out in one beam, and nobody can say ahead of time which", "The percentage tells you how often you get each answer when you send in many. A single one gives one full answer."],
        wrong: [[`${p} percent of it goes into the upper beam and the rest goes into the lower one`, "It never splits up. One counter gives a full click, and the other one stays silent.", "odds-for-one"], ["It goes up for sure, because that's more likely", `More likely doesn't mean certain. Out of 1,000 like this one, about ${num(Math.round(1000 * sin(t / 2) ** 2))} come out down.`, "odds-for-one"]],
        solution: ["A spin one half has two answers, up and down, and you always get one of them in full.", `For a single ${thing}, the chance only tells you how strongly to expect up.`, "To see the percentage itself, you have to send in many that were all prepared alike, and count them."],
        sense: "Think of a forecast of 80 percent rain. In the end it rains or it doesn't, and you never get 80 percent of a rain.",
        because: "If part of it could go into each beam, the two counters would sometimes click together, and they never do.",
      };
    },
    (r) => {
      const [way, how] = r.pick([["right", "lies on its side"], ["left", "lies on its side"], ["up", "leans by 40°"], ["down", "leans by 70°"]] as const), thing = r.pick(["electron", "silver atom", "neutron"]), start = r.pick(["up", "down"].filter((s) => s !== way));
      return {
        question: `Capital ${thing} started out ${start}. Then it came out ${way} in a machine that ${how}. Right behind that is a second machine, set up exactly like the first. What happens there?`.replace("Capital ", thing === "electron" ? "An " : "A "),
        right: [`It comes out ${way} again, for sure`, "The first machine left it in the state of that beam, and the same question gets the same answer."],
        wrong: [["Either beam, half and half", "You'd have chances if this were a new question. It's the same question again, and by now the answer is settled.", "equal-shares"], [`It's ${start} again, as it was at the start`, `The first machine gave it a new state. Nothing in it still knows that it was ${start}.`, "remembers-start"]],
        solution: [`After the first machine we know its state: ${way} along that machine's line.`, "The second machine asks about the very same line.", `Along that line the answer is certain: ${way}.`],
        sense: "If you could ask the same question twice and get two different answers, measuring wouldn't mean anything.",
        because: "The tilt between the two machines is 0°, and the cosine of half of that is 1, so the chance is 1.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), many = r.pick(MANY);
      return {
        question: `All the ${many} in a beam are up. ${who} says, “They have no spin at all sideways, so a machine lying on its side won't split this beam.” What does the machine show?`,
        right: ["Two beams, equally strong", "A machine on its side also gets one of two full answers, and nothing here prefers one side."],
        wrong: [["One beam, straight ahead", "That would be a third answer, zero, and a spin one half only has two.", "ready-answer"], ["One beam, bent to one side", "Which side would it be? Up is equally far from both, so a fixed answer would make one side special.", "ready-answer"]],
        solution: ["Any machine splits a beam of spin one half in two, unless the beam has already been sorted along that machine's own line.", "These were sorted along the vertical, and this machine asks about a different line.", "Left and right are both 90° away from up, so each beam gets half."],
        sense: "The rule agrees: cos² 45° = 0.5.",
        because: "Turn the whole picture around the vertical by half a turn. The beam of ups stays the same while left and right trade places, so both must be equally likely.",
      };
    },
    {
      question: "Why do we say that the electron has spin one half?",
      right: ["Because it measures +½ or −½ along any line", "Those two values, in units of ħ, are one whole step apart, and there are no others."],
      wrong: [["Because half of all electrons are up", "It has nothing to do with how many are up. Even in a beam where every electron is up, they all have spin one half.", "odds-for-one"], ["Because half a turn is enough to bring it back", "It's the other way around. An electron takes two full turns before its amplitudes are what they were.", "once-around"]],
      solution: ["The name tells you how much spin you find along a line, in units of ħ.", "Along any line, that's +½ or −½.", "Going from one to the other is a step of 1, so you get two beams and nothing between them."],
      sense: "Spin one has the values +1, 0 and −1. Those are whole steps too, and they give three beams.",
      because: "The number of beams is one more than twice the spin. Twice one half is 1, and one more makes 2, which is what we see.",
    },
  ],
  2: [
    (r) => {
      const many = r.pick(MANY), side = r.pick(["right", "left"]), start = r.pick(["up", "down"]);
      return {
        question: `All the ${many} in a beam are ${start}. A machine lying on its side sorts them, and you keep only the ones that come out to the ${side}. Those go on to an upright machine. What does it find?`,
        right: ["Half up and half down", `They're all in the state “${side}” now, and that's 90° away from both up and down.`],
        wrong: [[`All ${start}, as they were at the start`, "The machine in the middle gave them a new state, and the old one isn't stored anywhere.", "remembers-start"], ["Neither beam gets any, because they point sideways", "“Neither” isn't one of the answers. Every machine gets up or down along its own line.", "ready-answer"]],
        solution: [`They were ${start} before the sideways machine. After it, the ones you kept are certain to be ${side}.`, "The upright machine is tilted by 90° compared with their line.", "cos² 45° = 0.5, so half come out up and half come out down.", `The ones that come out ${start === "up" ? "down" : "up"} show that the start has been forgotten.`],
        sense: "Upright and sideways are questions that spoil each other's answers, so you can never have both at once.",
        because: "Once they've left the sideways machine, nobody could tell whether the beam was made from ups or from downs, so the result can't depend on it.",
      };
    },
    (r) => {
      const [atom, n] = r.pick([["magnesium", 12], ["calcium", 20], ["zinc", 30], ["strontium", 38], ["cadmium", 48], ["mercury", 80]] as const);
      return {
        question: `In a ${atom} atom, all ${n} electrons are paired up, and in each pair the spins are opposite. How many marks does a beam of ${atom} atoms make behind a sorting machine?`,
        right: ["One, straight ahead", "The two spins in each pair cancel, so there's nothing left for the magnet to sort."],
        wrong: [["Two, because every electron has two answers", "A single one does. But its partner is always opposite, and the machine can only bend the atom as a whole.", "one-part-only"], [`A broad smear, because ${n} spins can add up to many values`, "They could if they were independent. In pairs they always add up to nothing.", "one-part-only"]],
        solution: ["The machine bends the path of the whole atom, so all its electrons count together.", "In each pair, one spin is up when the other is down. That adds up to zero along every line.", `All ${n} electrons are paired, so the whole atom has spin zero.`, "Spin zero has just one value, so it makes one mark."],
        sense: "Silver has 47 electrons, so one is left over. That's why it was such a lucky choice.",
        because: "Lean the machine any way you like. An atom with no spin has no line of its own, so nothing about its path can depend on the machine.",
      };
    },
    (r) => {
      const [a, b] = r.shuffle(["A", "B"]), many = r.pick(MANY);
      return {
        question: `In beam ${a}, all the ${many} are certain to be up along the sideways line x. Beam ${b} is a shuffled mix, with half of them certain to be up and half certain to be down. An upright machine finds half and half in both. How can you tell which beam is which?`,
        right: [`Measure along x: beam ${a} stays one beam, beam ${b} splits in two`, `Beam ${a} has a sure answer along x. In beam ${b}, the ups and the downs each give half and half there.`],
        wrong: [["You can't, since the counts are the same", "They're only the same in an upright machine. In one of these beams the two amplitudes add up to a sure answer along x, so a machine along x can tell.", "hidden-means-nothing"], [`Measure along x: beam ${b} goes straight on, since its spins cancel`, "Each one gets sorted on its own, and each one gives a full answer. None of them goes straight on.", "ready-answer"]],
        solution: ["Look for a question that one of the beams has a sure answer to.", `Beam ${a}: along x every one comes out up, because that's how it was prepared.`, `Beam ${b}: an up gives half and half along x, and so does a down, so the mix does too.`, "One beam against two will settle it after a few dozen counts."],
        sense: "If four or five in a row came out in the same beam, you'd already be suspicious. Twenty would settle it.",
        because: "The chance that a shuffled mix sends 20 in a row into one particular beam is less than one in a million, so a long run gives it away.",
      };
    },
    (r) => {
      const atom = r.pick(["silver", "copper", "sodium", "potassium"]), t = r.pick([30, 45, 60, 80]), p = pct(cos(t / 2) ** 2);
      return {
        question: `${capital(atom)} atoms come straight out of the oven, and nobody has sorted them. An upright machine sends half of them up. Now you tilt it by ${t}°. What share comes out up along its new line?`,
        right: ["Still half", "The oven doesn't prefer any direction, so tilting the machine can't change anything."],
        wrong: [[`About ${p} percent, the squared cosine of ${num(t / 2)}°`, "That's the share for atoms that were all up to begin with. These haven't been sorted yet.", "another-question"], ["Less than half, because the machine is no longer upright", "The atoms don't know which way is upright. A tilt only matters compared with the line they were prepared along, and these don't have one.", "ready-answer"]],
        solution: ["What matters is how the atoms were prepared, and the oven shook them in every possible way.", "So no direction is special for this beam, and what's true for the vertical is true for every other line.", "You get half up and half down at any tilt.", "The rule with the half angle is for a beam that has already been sorted."],
        sense: "In these experiments the first machine only sorts. It gets interesting at the second one.",
        because: "Think of the oven beam as half ups and half downs. The ups give the squared cosine and the downs give the squared sine, and half of the two together is one half.",
      };
    },
    (r) => {
      const t = r.pick([40, 60, 80, 100]), who = r.pick(PEOPLE), q = pct(sin(t / 2) ** 2);
      return {
        question: `${who} uses a filter that only lets ups through, and then measures them along a line tilted by ${t}°. One comes out down. “So the filter let a wrong one through,” says ${who}. Is that true?`,
        right: [`No. About ${q} percent of ups come out down there`, "The filter did its job. Being up along the vertical doesn't settle the answer for a tilted line."],
        wrong: [["Yes. An up can never come out down", "Along the vertical it never does. A different line is a different question, and there an up only has chances.", "ready-answer"], ["No. It must have flipped on its way between the two", "Nothing flipped it. You can move the machines as close together as you like, and the share stays the same.", "ready-answer"]],
        solution: ["The filter guarantees one thing: along the vertical, they're up.", `The second machine asks about a line tilted by ${t}°, and for that line there's only a chance.`, `The chance of down is the squared sine of ${num(t / 2)}°, which is ${q} percent.`, "To test the filter, put an upright machine behind it. Every one will come out up there."],
        sense: "“Down” here means down along that machine's line, not down toward the floor.",
        because: `If you turn the second machine back to upright, the downs disappear completely, and with a wrong one in the beam they wouldn't.`,
      };
    },
  ],
  3: [
    (r) => {
      const who = r.pick(PEOPLE), [name, minus] = r.pick([["0.707 and 0.707", false], ["0.707 and −0.707", true]] as const);
      return {
        question: `Some electrons have the amplitudes ${name} for up and down. ${who} says, “Each one is really up or really down, half and half. We just don't know which.” Which test shows that ${who} is wrong?`,
        right: [`Tilt the machine by 90°. All come out ${minus ? "down" : "up"}, and ${who} has to expect half and half`, "Along that line the two amplitudes add up to a sure answer. No mix of ups and downs could do that."],
        wrong: [[`Measure upright. ${who} has to expect half and half, and something else comes out`, "In an upright machine you'd both expect half and half. This is the one test that shows no difference.", "up-and-down-only"], ["None. Those are two ways of saying the same thing", "They predict different counts for a machine at 90°, so an experiment can decide between them.", "hidden-means-nothing"]],
        solution: [`Start with ${who}'s mix. At 90° an up gives half and half, and so does a down, so the mix gives half up and half down.`, `Now use the amplitudes. For up, we get 0.707 × 0.707 = 0.5 by way of up and ${minus ? "0.707 × (−0.707) = −0.5" : "0.5 again"} by way of down. Together that's ${minus ? "0" : "1"}.`, `Squared, that's ${minus ? "0" : "1"}, so all of them come out ${minus ? "down" : "up"}.`, "Only one of the two can be right, and the experiment tells us which."],
        sense: `These electrons are already sorted, because every one is up along ${minus ? "−x" : "x"}. An upright machine is just the wrong place to look for it.`,
        because: "Behind the machine at 90°, one of the two counters stays completely silent. A shuffled mix would make both of them click.",
      };
    },
    (r) => {
      const many = r.pick(MANY), mark = r.chance(0.5), thing = r.pick(["a stray gas atom", "a trapped atom", "a tiny coil"]), noted = r.chance(0.5);
      return mark ? {
        question: `${capital(many)} that are all up along x go through an upright machine, and its two beams are joined again. But in one of the beams, each one that passes leaves ${thing} changed, and ${noted ? "a computer stores that" : "nobody ever looks at it"}. Then they're measured along x. What comes out?`,
        right: ["Half up and half down along x", "There's a record of the way now. So the amplitudes for the two ways no longer add, and each way gives half and half by itself."],
        wrong: [[noted ? "All up along x, as before" : "All up along x, since nobody looks", "The record alone is enough. As soon as anything in the world is different for the two ways, you can't add their amplitudes.", "hidden-means-nothing"], ["All up along x, because that's how they started", "They would be, if you could still add the two ways. But the record has turned each of them into an up or a down.", "remembers-start"]],
        solution: ["Something in the world can now tell the two ways apart.", "So we work out the chance for each way and add the chances.", "Half went by way of up, and an up gives half and half along x. The other half went by way of down, with the same result.", "Together that's half up and half down along x."],
        sense: "The same thing happens with two holes. If a lamp shows which hole each electron takes, the stripes disappear.",
        because: "You could use the record to sort the beam into ups and downs afterward, and each of those two groups gives half and half along x.",
      } : {
        question: `${capital(many)} that are all up along x go through an upright machine. Its two beams are joined again so carefully that nothing in the world shows which beam was taken. Then they're measured along x. What comes out?`,
        right: ["All up along x", "The two amplitudes are added again just as they were, so nothing has changed."],
        wrong: [["Half and half, because the upright machine made each of them up or down", "It would have, if anything had recorded the beam. Without a record, the two amplitudes stay together.", "ready-answer"], ["Half and half, because the odds are even again", "The odds are even for the upright question. Along x, the amplitudes add up to a sure answer.", "equal-shares"]],
        solution: ["In the upright machine, each one has the amplitude 0.707 for the way through up and 0.707 for the way through down.", "Nothing records the way, so we add the amplitudes at the end. Along x, each way brings 0.707 × 0.707 = 0.5.", "0.5 + 0.5 = 1, and squared that's still 1, so they're all up along x.", "Splitting the beam doesn't count as a measurement by itself. For that you'd need a record."],
        sense: "If you leave all the beams of a machine open and join them again, it's as if there were no machine at all.",
        because: "Close one of the two beams and only half as many arrive, but those give half and half along x. So you need both beams to get the sure answer.",
      };
    },
    (r) => {
      const many = r.pick(MANY), n = r.pick([400, 800, 1000, 2000]);
      return {
        question: `One filter only lets ups through, and the next only lets downs through, so nothing gets past both. Now you put a third filter between them, lying on its side, that only lets “right” through. ${num(n)} ${many} leave the first filter. How many get through the last one?`,
        right: [`About ${num(n / 4)}`, "Half get through the middle filter, and now they're certain to be right. Half of those get through the last one as downs."],
        wrong: [["Still none. One more filter can only take away", "It does take some away, but it also gives the rest a new state. They aren't ups anymore when they reach the last filter.", "remembers-start"], [`About ${num(n / 2)}`, "That's how many get through the middle one. The last filter only lets half of those through.", "one-part-only"]],
        solution: [`${num(n)} ups reach the filter that's lying on its side. It's tilted by 90°, so half get through: ${num(n / 2)}.`, "Those aren't ups anymore. They're certain to be right.", `The last filter asks for down, which is 90° away from right, so again half get through: ${num(n / 4)}.`, "So the filter in the middle opens a way where there wasn't one."],
        sense: "You can see the same thing with three polarizing filters and a lamp, except that there the angles are 45° and not 90°.",
        because: "Take the middle filter out again, and the last one gets nothing but ups and stops them all. So it's the middle one that changes them.",
      };
    },
    (r) => {
      const [a, b] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who} hides a coin under a cup. ${who} knows if it's heads or tails, and you don't. An electron has the amplitudes ${a} for up and ${b} for down. What's the difference between the two cases?`,
        right: ["Along one line, the electron is certain to be up. The coin has no such line", `Tilt a machine by ${num(2 * degrees(Math.acos(a)))}° to the right, and this electron comes out up every time.`],
        wrong: [["None. In both cases there's an answer already, and we just don't know it", "Then the electron would act like a shuffled mix of ups and downs. A machine tilted the right way shows that it doesn't.", "ready-answer"], [`The electron is ${pct(a * a)} percent up and ${pct(b * b)} percent down, a little of each`, "No machine ever finds a little of each. Those percentages tell you how often you get each full answer when you measure many of them upright.", "odds-for-one"]],
        solution: ["With the coin, the chances only describe what you don't know, and somebody else could know it.", "With the electron nobody knows, because the upright question doesn't have an answer yet.", `But the two amplitudes together do say something definite: along one line, it's certain to be up. Half that line's tilt has the cosine ${a}, so the tilt is ${num(2 * degrees(Math.acos(a)))}°.`, "There's no other question like that for the coin."],
        sense: "That's why a qubit can do more than an ordinary bit that somebody is hiding from you.",
        because: "A shuffled mix is uncertain for every tilt of the machine, while this electron is certain for one of them, and you can count that.",
      };
    },
    (r) => {
      const many = r.pick(MANY), [one, two] = r.pick([["right", "left"], ["left", "right"]] as const), up = r.pick(["up", "down"]);
      return {
        question: `Four machines stand in a row. The first is upright, and only ${up} goes on. The second lies on its side, and only ${one} goes on. The third is upright, and only ${up} goes on. The fourth lies on its side again. What does it find for the ${many} that reach it?`,
        right: [`Half ${one} and half ${two}`, `After the third machine they're certain to be ${up}. What the second one found is gone.`],
        wrong: [[`All ${one}, because only those got through the second machine`, `They were ${one} at that point. Then the third machine asked a different question and gave them a new state.`, "remembers-start"], [`A quarter ${one}, because half was lost twice`, "The losses tell you how many arrive. The question is how the ones that do arrive get sorted.", "another-question"]],
        solution: [`You only have to look at the last beam that went on. After the third machine, they're all certain to be ${up}.`, "The fourth machine lies on its side, 90° away from that.", `So half come out ${one} and half come out ${two}, just like in the second machine.`],
        sense: "You could go on like this forever. Each question wipes out the answer to the one before.",
        because: `Cover the first two machines with a cloth. The beam that leaves the third one is ${up}, like any other such beam, and nobody could tell where it came from.`,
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
    return either(r, "%", `The state turns only half as far as the machine. Take the ${up ? "cosine" : "sine"} of half of ${t}° and square it.`, {
      question: r.pick([
        `${who} is certain to be up. You measure it along a line tilted by ${t}°. What's the chance, in percent, that it comes out ${word}?`,
        `${who} has just come out of the upper beam of a sorting machine. The next machine is tilted by ${t}° compared with this one. What's the chance, in percent, that it goes into the ${up ? "upper" : "lower"} beam there?`,
        `A filter only lets ups through. Behind it is a machine whose line is ${t}° away from the vertical. What's the chance, in percent, that ${who.charAt(0).toLowerCase()}${who.slice(1)} from the filter comes out ${word} there?`,
      ]),
      right: { value: 100 * f(t / 2) ** 2, why: `Half of ${t}° is ${num(t / 2)}°. ${name} ${num(t / 2)}° = ${x.x}, and squared that's ${x.sq} percent.` },
      wrong: [
        { value: 100 * f(t) ** 2, why: `You used the whole ${t}°, which is the angle in the room. The two states are only ${num(t / 2)}° apart.`, mistake: "whole-angle", work: [`${name} ${t}° = ${squared(f(t)).x}`, `Squared: ${squared(f(t)).sq} percent`] },
        { value: 100 * f(t / 2), why: `${x.x} is the size of the amplitude. To get the chance, square it.`, mistake: "amplitude-is-chance", work: [`${name} ${num(t / 2)}° = ${x.x}, so ${num(100 * f(t / 2))} percent`] },
        { value: 100 * other, why: `That's the chance for the other beam, ${up ? "down" : "up"}.`, mistake: "another-question", work: [`${up ? "sin" : "cos"}² ${num(t / 2)}° = ${pct(other)} percent`] },
        { value: 100 * (up ? 1 - t / 180 : t / 180), why: "You let the chance change evenly from 0° to 180°. It really follows the square of a cosine, which starts out flat.", mistake: "evenly", work: [`${up ? `1 − ${t} / 180` : `${t} / 180`} = ${pct(up ? 1 - t / 180 : t / 180)} percent`] },
        { value: 50, why: `There are two possible answers, but they aren't equally likely. You only get half and half at 90°.`, mistake: "equal-shares" },
      ],
      solution: [`The machine is tilted by ${t}°, and the state turns half as far: ${num(t / 2)}°.`, `The amplitude for ${word} is ${up ? "" : "−"}${name} ${num(t / 2)}° = ${up ? "" : "−"}${x.x}.`, `The chance is its square, ${x.sq} percent. The other beam gets the remaining ${pct(other)} percent.`],
      sense: t < 90 === up ? "The original direction is closer to this answer than to the other one, so the chance should be more than half, and it is." : "The original direction is closer to the other answer, so the chance should be less than half, and it is.",
      proof: () => 100 * agree(line(0), line(up ? t : 180 - t, up ? 0 : 180)),
    });
  }
  if (level === 2) {
    const kind = r.int(0, 9);
    if (kind < 4) {
      const a = 10 * r.int(2, 7), b = 10 * r.int(2, 11), same = r.chance(0.5), t = same ? Math.abs(a - b) : a + b, wrong = same ? a + b : Math.abs(a - b), many = r.pick(MANY), x = squared(cos(t / 2)), share = (d: number) => 100 * cos(d / 2) ** 2;
      if (t < 20 || t > 160) return null;
      return either(r, "%", "Find the angle between the two lines first. It helps to draw the two machines. Then cut that angle in half.", {
        question: `A machine that leans ${a}° to the right only lets its upper beam go on. Those ${many} reach a second machine, which leans ${b}° to the ${same ? "right as well" : "left"}. Both angles are measured from the vertical. What share of them, in percent, comes out in its upper beam?`,
        right: { value: share(t), why: `The two lines are ${same ? `${Math.max(a, b)}° − ${Math.min(a, b)}°` : `${a}° + ${b}°`} = ${t}° apart. The squared cosine of ${num(t / 2)}° is ${x.sq} percent.` },
        wrong: [
          { value: share(b), why: `You measured the ${b}° from the vertical. But these ${many} are up along the line of the first machine, and that line leans too.`, mistake: "one-part-only", work: [`cos² ${num(b / 2)}° = ${pct(cos(b / 2) ** 2)} percent`] },
          { value: share(wrong), why: same ? "Both machines lean to the same side, so the angle between them is the difference, not the sum." : "They lean to opposite sides, so the angle between them is the sum, not the difference.", mistake: "lost-sign", work: [`${same ? `${a}° + ${b}°` : `${Math.max(a, b)}° − ${Math.min(a, b)}°`} = ${wrong}°`, `cos² ${num(wrong / 2)}° = ${pct(cos(wrong / 2) ** 2)} percent`] },
          { value: 100 * cos(t) ** 2, why: `${t}° is the angle between the machines. The states are half as far apart, ${num(t / 2)}°.`, mistake: "whole-angle", work: [`cos² ${t}° = ${pct(cos(t) ** 2)} percent`] },
          { value: 100 * sin(t / 2) ** 2, why: "That's the share that goes into the lower beam.", mistake: "another-question", work: [`sin² ${num(t / 2)}° = ${pct(sin(t / 2) ** 2)} percent`] },
        ],
        solution: [`After the first machine, the ${many} are certain to be up along its line, ${a}° to the right.`, "No direction is special, so only the angle between the two lines matters.", `${same ? `Both lean to the right: ${Math.max(a, b)}° − ${Math.min(a, b)}°` : `One leans to the right and one to the left: ${a}° + ${b}°`} = ${t}°. Half of that is ${num(t / 2)}°.`, `cos ${num(t / 2)}° = ${x.x}, and squared that's ${x.sq} percent.`],
        sense: t < 90 ? "The two lines are less than 90° apart, so more than half should stay in the upper beam." : t === 90 ? "When the lines are 90° apart, you always get half and half." : "The two lines are more than 90° apart, so less than half should stay in the upper beam.",
        proof: () => 100 * agree(line(a), line(b, same ? 0 : 180)),
      });
    }
    if (kind < 6) {
      const t = r.pick([30, 40, 50, 60, 70, 80, 100, 110, 120, 130, 140, 150]), p = cos(t / 2) ** 2, root = squared(cos(t / 2)), who = r.pick(ONE);
      return either(r, "°", "Start with the square root of the chance. That's the cosine of half the tilt.", {
        question: `${who} is certain to be up. Along a tilted line, the chance of finding it up is ${root.sq} percent. By how many degrees is the line tilted?`,
        right: { value: t, why: `The square root of ${dec(p, 4)} is ${root.x}, which is the cosine of ${num(t / 2)}°. That's half the tilt, so the tilt is ${t}°.` },
        wrong: [
          { value: t / 2, why: `${num(t / 2)}° is the angle between the two states. The machine is tilted by twice as much.`, mistake: "whole-angle", work: [`cos ${num(t / 2)}° = ${root.x}`, `So the tilt is ${num(t / 2)}°`] },
          { value: 2 * degrees(Math.acos(p)), why: `${dec(p, 4)} is a chance, so it's the square of the cosine. You found its angle without taking the square root first.`, mistake: "amplitude-is-chance", work: [`cos ${num(degrees(Math.acos(p)))}° = ${dec(p, 4)}`, `2 × ${num(degrees(Math.acos(p)))}° = ${num(2 * degrees(Math.acos(p)))}°`] },
          { value: 180 * (1 - p), why: "You let the chance fall evenly with the tilt. It really falls slowly at first and fastest at 90°.", mistake: "evenly", work: [`180° × ${dec(1 - p, 4)} = ${num(180 * (1 - p))}°`] },
          { value: 180 - t, why: "At that tilt, this would be the chance of down.", mistake: "another-question", work: [`sin ${num(90 - t / 2)}° = ${root.x}`, `2 × ${num(90 - t / 2)}° = ${180 - t}°`] },
        ],
        solution: [`The chance is the square of the amplitude, so the amplitude is √${dec(p, 4)} = ${root.x}.`, `The amplitude is the cosine of half the tilt, and a calculator gives cos ${num(t / 2)}° = ${root.x}.`, `So half the tilt is ${num(t / 2)}°, and the tilt is ${t}°.`],
        sense: p > 0.5 ? "The chance is more than half, so the tilt has to be less than 90°." : "The chance is less than half, so the tilt has to be more than 90°.",
        proof: () => solve((x) => agree(line(0), line(x)) - p, 0, 180),
      });
    }
    if (kind < 8) {
      const t = r.pick([40, 50, 60, 70, 100, 110, 120, 130, 140]), up = r.chance(0.4), n = r.pick([400, 600, 1200, 2000, 5000]), many = r.pick(MANY), f = up ? cos : sin, p = f(t / 2) ** 2, word = up ? "up" : "down", name = up ? "cos" : "sin";
      return either(r, many, `Find the chance for a single one first, using half of ${t}°.`, {
        question: `${num(n)} ${many}, all certain to be up, go through a machine tilted by ${t}°. About how many come out ${word}?`,
        right: { value: n * p, why: `The chance of ${word} is the squared ${up ? "cosine" : "sine"} of ${num(t / 2)}°, or ${pct(p)} percent. Out of ${num(n)}, that's about ${whole(n * p)}.` },
        wrong: [
          { value: n * f(t) ** 2, why: `You took the ${up ? "cosine" : "sine"} of the whole ${t}°. The states are only half as far apart.`, mistake: "whole-angle", work: [`${name}² ${t}° = ${pct(f(t) ** 2)} percent`, `${num(n)} × ${num(f(t) ** 2)} = ${whole(n * f(t) ** 2)}`] },
          { value: n * (1 - p), why: `That's how many come out ${up ? "down" : "up"}.`, mistake: "another-question", work: [`${num(n)} − ${whole(n * p)} = ${whole(n * (1 - p))}`] },
          { value: n / 2, why: "The two beams only share evenly at 90°.", mistake: "equal-shares", work: [`${num(n)} / 2 = ${num(n / 2)}`] },
          { value: n * Math.abs(f(t / 2)), why: "You multiplied by the amplitude. The counts follow its square.", mistake: "amplitude-is-chance", work: [`${num(n)} × ${dec(f(t / 2), 4)} = ${whole(n * f(t / 2))}`] },
        ],
        solution: [`Half of ${t}° is ${num(t / 2)}°.`, `The amplitude for ${word} has the size ${name} ${num(t / 2)}° = ${squared(f(t / 2)).x}, and the chance is its square, ${pct(p)} percent.`, `Out of ${num(n)}, that's about ${whole(n * p)}.`],
        sense: `If you did it again, you'd get a slightly different number, typically off by about ${num(Math.sqrt(n * p * (1 - p)), 1)}. Only the chance is fixed.`,
        proof: () => n * agree(line(0), line(up ? t : 180 - t, up ? 0 : 180)),
      });
    }
    if (kind === 8) {
      const [words, k] = r.pick([["equal to the tilt itself", 1], ["a third of the tilt", 1 / 3], ["a quarter of the tilt", 1 / 4], ["three quarters of the tilt", 3 / 4], ["two thirds of the tilt", 2 / 3], ["one and a half times the tilt", 3 / 2], ["twice the tilt", 2], ["three times the tilt", 3]] as const), who = r.pick(PEOPLE);
      return either(r, "°", "An up is certain to come out down when its amplitude for up is zero. What's the first g with a cosine of zero?", {
        question: `${who} is playing with the rule. Suppose the amplitude to stay up were cos g, with g ${words}. At what tilt would an up first be certain to come out down?`,
        right: { value: 90 / k, why: `Certain to be down means that cos g is 0, so g is 90°. With g ${words}, that's a tilt of ${num(90 / k)}°.` },
        wrong: [
          { value: 180, why: "That's what nature does, and it takes a g of half the tilt. The question asks what the changed rule would say.", mistake: "another-question", work: ["Upside down is 180°"] },
          { value: 180 / k, why: "You looked for the place where cos g is −1. Its square is 1, so there it's certain to be up again.", mistake: "amplitude-is-chance", work: [`cos 180° = −1, so g = 180°`, `The tilt is ${num(180 / k)}°`] },
          { value: 90, why: "90° is the g you need. You still have to find the tilt that goes with it.", mistake: "whole-angle", work: ["cos 90° = 0, so 90°"] },
          { value: 90 * k, why: "You used the rule the wrong way around. It gives you g from the tilt, and here you want the tilt from g.", mistake: "whole-angle", work: [`g is ${words}: ${num(90 * k)}°`] },
        ],
        solution: ["Certain to be down means there's no amplitude for up, so cos g = 0.", "The first angle with that cosine is g = 90°.", `g is ${words}, so the tilt is ${num(90 / k)}°.`, "In nature it happens at 180°, and only g = half the tilt gives you that."],
        sense: k === 1 ? "That's how it really is with light, where a filter turned by 90° stops everything." : `A machine at ${num(90 / k)}° isn't upside down, so nature doesn't follow this rule.`,
        proof: () => { let tilt = 0; while (Math.cos((k * tilt * Math.PI) / 180) > 0) tilt += 0.01; return tilt; },
      });
    }
    const a = r.pick([10, 15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70]), s = pct(cos(a) ** 2);
    return either(r, "°", "In the room, light's two opposite states are 90° apart. The electron's are 180° apart.", {
      question: `Vertically polarized light meets a filter turned by ${a}°, and the share that gets through is cos² ${a}° = ${s} percent. By how many degrees do you have to tilt a machine so that the same share of ups comes out up?`,
      right: { value: 2 * a, why: `For the electron, the cosine takes half the tilt. So half the tilt has to be ${a}°, and the tilt is ${2 * a}°.` },
      wrong: [
        { value: a, why: `At ${a}°, an electron has the squared cosine of ${num(a / 2)}°, which is ${pct(cos(a / 2) ** 2)} percent. It's only the rule for light that has no half in it.`, mistake: "whole-angle", work: ["The same share, the same angle"] },
        { value: a / 2, why: "You halved where you should have doubled. The machine has to turn farther than the filter, not less.", mistake: "whole-angle", work: [`${a}° / 2 = ${num(a / 2)}°`] },
        { value: 180 - 2 * a, why: "At that tilt, this is the share that comes out down.", mistake: "another-question", work: [`sin ${num(90 - a)}° = cos ${a}°`, `2 × ${num(90 - a)}° = ${180 - 2 * a}°`] },
      ],
      solution: [`For light, the filter passes cos² of the angle in the room, here cos² ${a}° = ${s} percent.`, "For the electron, the chance to be up again is cos² of half the tilt.", `The shares are equal when half the tilt is ${a}°, so the tilt is ${2 * a}°.`],
      sense: "Check the extreme case. Light is stopped at 90°, and an up is certain to be down at 180°, twice as far.",
      proof: () => solve((x) => agree(line(0), line(x)) - cos(a) ** 2, 0, 180),
    });
  }
  const kind = r.int(0, 9), many = r.pick(MANY);
  if (kind < 5) {
    const step = r.pick([10, 12, 15, 18, 20, 22.5, 30, 36, 40, 45]), n = r.int(3, 9), total = n * step, p = cos(step / 2) ** 2, all = p ** n, w = cos(step) ** 2, x = squared(cos(step / 2));
    if (total > 180) return null;
    return either(r, "%", "What share gets through one filter? Whatever reaches a filter is up along the line of the one before it.", {
      question: `All the ${many} in a beam are up. They go through ${n} filters, and each filter only keeps what comes out up along its own line. The first is tilted by ${num(step)}°, and each one after that is tilted ${num(step)}° farther than the one before. What percent get through all of them?`,
      right: { value: 100 * all, why: `Each filter passes the squared cosine of ${num(step / 2)}°, which is ${dec(p)}. Multiply ${n} factors of ${chainOf(p, n)} together, and you get ${pct(all)} percent.` },
      wrong: r.shuffle([
        { value: 100 * cos(total / 2) ** 2, why: `You compared the last filter, at ${num(total)}°, with the start. But each filter gives them a new state, and that's all the next one sees.`, mistake: "remembers-start", work: [`${n} × ${num(step)}° = ${num(total)}°`, `cos² ${num(total / 2)}° = ${pct(cos(total / 2) ** 2)} percent`] },
        { value: 100 * w ** n, why: `At each step you took the cosine of ${num(step)}°. The states are only ${num(step / 2)}° apart.`, mistake: "whole-angle", work: [`cos² ${num(step)}° = ${chainOf(w, n)}`, `${n} factors of that: ${pct(w ** n)} percent`] },
        { value: 100 * p, why: "That's the share that gets through one filter. The others take their share too.", mistake: "one-part-only", work: [`cos² ${num(step / 2)}° = ${pct(p)} percent`] },
        { value: 100 * (1 - n * (1 - p)), why: "You took away the same amount at every filter. But each filter only takes a share of what's left.", mistake: "evenly", work: [`Lost at each filter: ${pct(1 - p)} percent`, `100 − ${n} × ${pct(1 - p)} = ${pct(1 - n * (1 - p))} percent`] },
        { value: 100 * p ** (n / 2), why: `You multiplied the ${n} amplitudes together. To get the chance, you still have to square that.`, mistake: "amplitude-is-chance", work: [`cos ${num(step / 2)}° = ${chainOf(cos(step / 2), n)}`, `${n} factors of that: ${pct(p ** (n / 2))} percent`] },
      ].filter((v) => v.value >= 0)),
      solution: [`The first filter is ${num(step)}° away from up. Half of that is ${num(step / 2)}°, with cos ${num(step / 2)}° = ${x.x}, so the share that gets through is ${dec(p)}.`, "Whatever gets through is up along that filter's line, and the next filter is tilted by the same step from there.", `So every filter passes the same share, and we multiply the shares: ${chainOf(p, n)} × ${chainOf(p, n)} and so on, with ${n} factors in all.`, `That makes ${pct(all)} percent.`],
      sense: total === 180 ? "With only the last filter, nothing would get through. Each filter in between turns the state a little." : `With only the last filter, at ${num(total)}°, it would be ${pct(cos(total / 2) ** 2)} percent. ${all > cos(total / 2) ** 2 ? "Adding filters lets more get through." : "Here the extra filters cost you some."}`,
      proof: () => { let left = 100, now = line(0); for (let i = 1; i <= n; i++) { const next = line(i * step); left *= agree(now, next); now = next; } return left; },
    });
  }
  if (kind < 9) {
    const a = r.pick([30, 40, 50, 60, 70, 80, 90, 100, 120]), up = r.chance(0.5), n = r.pick([1000, 2000, 4000, 10000]), p1 = cos(a / 2) ** 2, last = up ? p1 : 1 - p1, p = p1 * last, word = up ? "up" : "down", x = squared(cos(a / 2));
    return either(r, many, "Follow the beam. How many get through the first machine, and what state are they in then?", {
      question: `${num(n)} ${many}, all certain to be up, reach a machine tilted by ${a}°. Its lower beam is blocked, and its upper beam goes on to an upright machine. About how many come out ${word} there?`,
      right: { value: n * p, why: `${whole(n * p1)} get through the tilted machine. Now they're up along its line, ${a}° away from the vertical, and ${pct(last)} percent of them come out ${word}.` },
      wrong: [
        ...(up ? [{ value: n * p1, why: `That's how many get through the tilted machine, and you counted them all as ups. But now they're up along its line, and the upright machine asks a new question.`, mistake: "remembers-start", work: [`${num(n)} × ${num(p1)} = ${whole(n * p1)}, all still up`] }] : [{ value: n * last, why: `You left out what the tilted machine blocked. Only ${whole(n * p1)} reach the last one.`, mistake: "one-part-only", work: [`${num(n)} × ${num(last)} = ${whole(n * last)}`] }]),
        { value: n * p1 * (1 - last), why: `That's how many come out ${up ? "down" : "up"}.`, mistake: "another-question", work: [`${whole(n * p1)} × ${num(1 - last)} = ${whole(n * p1 * (1 - last))}`] },
        { value: n * cos(a) ** 2 * (up ? cos(a) ** 2 : sin(a) ** 2), why: `You used the whole ${a}° in both steps. The states are only ${num(a / 2)}° apart.`, mistake: "whole-angle", work: [`cos² ${a}° = ${pct(cos(a) ** 2)} percent`, `${num(n)} × ${num(cos(a) ** 2)} × ${num(up ? cos(a) ** 2 : sin(a) ** 2)} = ${whole(n * cos(a) ** 2 * (up ? cos(a) ** 2 : sin(a) ** 2))}`] },
        { value: (n * p1) / 2, why: "The last machine only splits them evenly if it's at 90° to the tilted one.", mistake: "equal-shares", work: [`${whole(n * p1)} / 2 = ${whole((n * p1) / 2)}`] },
      ].filter((v) => v.value > 0),
      solution: [`At the first machine, the cosine of ${num(a / 2)}° is ${x.x}, and its square is ${dec(p1, 4)}. So ${whole(n * p1)} ${many} go on.`, `Now they're certain to be up along a line that leans by ${a}°.`, `From there, the vertical is ${a}° away. The chance of ${word} is ${up ? `again ${dec(p1, 4)}` : `the squared sine of ${num(a / 2)}°, ${dec(last, 4)}`}.`, `${whole(n * p1)} × ${dec(last, 4)} = ${whole(n * p)}.`],
      sense: up ? "Without the tilted machine, every one of them would come out up. Asking a question in between cost some of them." : "Without the tilted machine, none of them would come out down. Asking a question in between is what made it possible.",
      proof: () => { const [u, d] = send(tiltBy(a), [[1, 0], [0, 0]]); void d; const [u2, d2] = send(tiltBy(-a), [u, [0, 0]]); return n * chance(up ? u2 : d2); },
    });
  }
  const T = r.pick([55, 60, 65, 70, 75, 80, 85, 88, 90, 92]), through = (n: number) => 100 * cos(90 / n) ** (2 * n), first = (f: (n: number) => number) => { let n = 2; while (f(n) < T) n++; return n; }, n = first(through), wide = first((k) => 100 * cos(180 / k) ** (2 * k)), one = first((k) => 100 * cos(90 / k) ** 2), half = first((k) => 100 * cos(45 / k) ** (2 * k));
  return either(r, "filters", "With n filters, each step is 180° / n, and half of that goes into the cosine. Try a few values of n.", {
    question: `You want to turn ${many} from up to down with a row of filters. All the steps are equal, and the last filter is upside down, at 180°. You want at least ${T} percent to get through. How many filters do you need?`,
    right: { value: n, why: `With ${n} filters, each step is ${num(180 / n)}°. Multiply ${n} factors of cos² ${num(90 / n)}° together and you get ${num(through(n))} percent. With ${n - 1} filters it's only ${num(through(n - 1))}.` },
    wrong: [
      { value: wide, why: "You put the whole step into the cosine. It takes half the step, so you need far fewer filters.", mistake: "whole-angle", work: [`${wide} factors of cos² ${num(180 / wide)}°: ${num(100 * cos(180 / wide) ** (2 * wide))} percent`] },
      { value: one, why: `With ${one}, each single filter passes at least ${T} percent. But that share has to get through all of them together.`, mistake: "one-part-only", work: [`cos² ${num(90 / one)}° = ${num(100 * cos(90 / one) ** 2)} percent`] },
      { value: half, why: `With ${half} you only get them halfway, to a line at 90°. The second half costs just as much again.`, mistake: "one-part-only", work: [`${half} factors of cos² ${num(45 / half)}°: ${num(100 * cos(45 / half) ** (2 * half))} percent`] },
    ],
    solution: [`With n filters, each one is tilted by 180° / n from the one before. The cosine takes half of that, 90° / n.`, "The share that gets through all of them is n factors of cos²(90° / n) multiplied together.", `Try a few: ${[n - 2, n - 1, n].filter((k) => k > 1).map((k) => `${k} filters give ${num(through(k))} percent`).join(", ")}.`, `So ${n} is the first number that's enough.`],
    sense: "The more filters you use, the more get through. With a great many tiny steps, you can lead them over to down with almost no loss.",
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
    return either(r, "%", "Both ways end in the same place, and there's no record. So add the two amplitudes first, with their signs, and square at the end.", {
      question: `${who} can come out ${word} in a tilted machine in two ways. By way of “up before” the amplitude is ${x}, and by way of “down before” it's ${y}. Nothing records which way it was. What's the chance of ${word}, in percent?`,
      right: { value: 100 * p, why: `The amplitudes add up to ${z}, and squared that's ${w.sq} percent.` },
      wrong: [
        { value: 100 * mix, why: "You squared each way and added the two chances. That's only right if something records the way.", mistake: "chances-for-arrows", work: [`${held(x)}² = ${pct(back(x) ** 2)} percent and ${held(y)}² = ${pct(back(y) ** 2)} percent`, `Together ${pct(mix)} percent`] },
        { value: 100 * (Math.abs(A) + (A * B < 0 ? Math.abs(B) : -Math.abs(B))) ** 2, why: A * B < 0 ? "One of the two amplitudes is negative, so they point against each other. You added their sizes." : "The two amplitudes have the same sign, but you subtracted one from the other.", mistake: "lost-sign", work: [added(x, y, true)] },
        { value: 100 * Math.abs(S), why: `${z} is the amplitude. To get the chance, square it.`, mistake: "amplitude-is-chance", work: [`${w.sum}, so ${num(100 * Math.abs(S))} percent`] },
        { value: 100 * A * A, why: "That's only one of the two ways, by itself.", mistake: "one-part-only", work: [`${held(x)}² = ${pct(back(x) ** 2)} percent`] },
      ],
      solution: ["Two ways lead to the same end and nothing tells them apart, so we add the amplitudes.", `${w.sum}.`, `Now square the sum: ${held(z)}² is ${w.sq} percent.`],
      sense: A * B > 0 ? `The two ways help each other, so you get more than the ${pct(mix)} percent that adding chances would give.` : `The two ways work against each other, so you get less than the ${pct(mix)} percent that adding chances would give.`,
      proof: () => 100 * agree(electron, machine),
    });
  }
  const given = `(Half of ${t}° has the cosine ${dec(cos(h))} and the sine ${dec(sin(h))}.)`;
  if (level === 2) return either(r, "%", `Use the ${up ? "first" : "second"} line of the tilt table, ${up ? "cos × C₊ + sin × C₋" : "−sin × C₊ + cos × C₋"}, with half the tilt.`, {
    question: `${who} has the amplitudes ${pair(a, b)} in an upright machine. What's the chance, in percent, of finding it ${word} in a machine tilted by ${t}° to the right?`,
    right: { value: 100 * p, why: `${w.first} and ${w.second}. Together that's ${w.S}, and squared it's ${w.sq} percent.` },
    wrong: [
      { value: 100 * mix, why: `You squared each way and added the chances. Nothing records whether it was up or down before, so the amplitudes add first.`, mistake: "chances-for-arrows", work: [`By way of up ${pct(A * A)} percent, by way of down ${pct(B * B)} percent`, `Both chances together: ${pct(mix)} percent`] },
      { value: 100 * (A - B) ** 2, why: `You lost a sign. ${up ? "In the first line of the table, both terms have a plus" : "In the second line of the table, the sine has a minus"}${b < 0 ? ", and C₋ brings its own minus" : ""}.`, mistake: "lost-sign", work: [added(w.A, w.B, true), `Squared: ${pct((A - B) ** 2)} percent`] },
      { value: 100 * ((up ? cos(t) : -sin(t)) * a + (up ? sin(t) : cos(t)) * b) ** 2, why: `You put ${t}° into the table. It needs half the tilt, ${num(h)}°.`, mistake: "whole-angle", work: [`cos ${t}° = ${dec(cos(t))} and sin ${t}° = ${dec(sin(t))}`, `Squared at the end: ${pct(((up ? cos(t) : -sin(t)) * a + (up ? sin(t) : cos(t)) * b) ** 2)} percent`] },
      { value: 100 * (1 - p), why: `That's the chance of ${up ? "down" : "up"}.`, mistake: "another-question", work: [`100 − ${w.sq} = ${others(p)} percent`] },
    ],
    solution: [`The table needs half the tilt. That's ${num(h)}°, with the cosine ${dec(cos(h))} and the sine ${dec(sin(h))}.`, `By way of up: ${w.first}. By way of down: ${w.second}.`, `Both end in the same place and there's no record, so we add: ${w.sum}.`, `Squared, that's ${w.sq} percent. The other beam gets the remaining ${others(p)} percent.`],
    sense: `A shuffled mix of ups and downs would give ${pct(mix)} percent. The difference is there because the two amplitudes ${A * B > 0 ? "help each other" : "work against each other"}.`,
    proof: () => 100 * agree(electron, machine),
  });
  const kind = r.int(0, 2), n = r.pick([1000, 2000, 5000]), many = r.pick(MANY);
  if (kind === 0) return either(r, many, "The trace tells the two ways apart. So what do you add, amplitudes or chances?", {
    question: `${num(n)} ${many} with the amplitudes ${pair(a, b)} go through an upright machine. It doesn't stop any of them, but each one leaves a trace that shows if it took the upper or the lower beam. Then they reach a machine tilted by ${t}° to the right. About how many come out ${word}? ${given}`,
    right: { value: n * mix, why: `With a record, the chances add: ${pct(A * A)} percent by way of up and ${pct(B * B)} percent by way of down make ${pct(mix)} percent.` },
    wrong: [
      { value: n * p, why: "You added the amplitudes first. That's only right if nothing in the world shows the way, and here a trace does.", mistake: "hidden-means-nothing", work: [w.sum, `Squared: ${w.sq} percent`] },
      { value: n * A * A, why: "Those are the ones that came through the upper beam. Others came through the lower one.", mistake: "one-part-only", work: [`${num(n)} × ${num(A * A)} = ${whole(n * A * A)}`] },
      { value: n * (1 - mix), why: `That's how many come out ${up ? "down" : "up"}.`, mistake: "another-question", work: [`${num(n)} − ${whole(n * mix)} = ${whole(n * (1 - mix))}`] },
      { value: n / 2, why: "Two beams don't have to share evenly. Work out the chance for each way.", mistake: "equal-shares" },
    ],
    solution: ["The trace tells the two ways apart, so each way has its own chance, and we add the chances.", `By way of up: ${dec(a)}² × ${dec(Math.abs(t1))}² is ${pct(A * A)} percent.`, `By way of down: ${dec(size)}² × ${dec(Math.abs(t2))}² is ${pct(B * B)} percent.`, `Together that's ${pct(mix)} percent, and out of ${num(n)} it's about ${whole(n * mix)}.`],
    sense: `Without the trace it would be ${w.sq} percent. Leaving a trace keeps the two amplitudes from adding.`,
    // Sort them first: so many ups and so many downs, and each heap meets the tilted machine by itself.
    proof: () => n * (a * a * agree(line(0), machine) + b * b * agree(line(180), machine)),
  });
  if (kind === 1) {
    const gap = 100 * (p - mix), who2 = r.pick(PEOPLE);
    if (Math.abs(gap) < 4) return null;
    return either(r, "percentage points", "Work out both predictions, once by adding the amplitudes and once by adding the chances.", {
      question: `${capital(many)} have the amplitudes ${pair(a, b)}. ${who2} thinks, “Each one is really up or really down.” So for a machine tilted by ${t}° to the right, ${who2} adds chances. By how many percentage points is that prediction for ${word} too ${gap > 0 ? "low" : "high"}? ${given}`,
      right: { value: Math.abs(gap), why: `Adding amplitudes gives ${w.sq} percent, and adding chances gives ${pct(mix)} percent. The difference is ${num(Math.abs(gap))}.` },
      wrong: [
        { value: Math.abs(gap) / 2, why: "When you square a sum, you get the product of the two amplitudes twice. You counted it once.", mistake: "one-part-only", work: [`${held(dec(A, 4))} × ${held(dec(B, 4))} = ${dec(A * B, 4)}`] },
        { value: 100 * p, why: "That's what the experiment finds. The question asks how far off the prediction is.", mistake: "another-question", work: [`${w.sum}`, `Squared: ${w.sq} percent`] },
        { value: 100 * mix, why: `That's ${who2}'s prediction itself.`, mistake: "another-question", work: [`${pct(A * A)} + ${pct(B * B)} = ${pct(mix)} percent`] },
      ],
      solution: [`${who2} gets ${pct(A * A)} percent by way of up and ${pct(B * B)} percent by way of down, or ${pct(mix)} percent together.`, `But the amplitudes have to be added first: ${w.sum}, and squared that's ${w.sq} percent.`, `The difference is ${num(Math.abs(gap))} percentage points.`, "It's exactly twice the product of the two amplitudes. You get that term when you square a sum, and it's missing when you add chances."],
      sense: `The product of the two amplitudes is ${A * B > 0 ? "positive, so they help each other, and a prediction without it is too low" : "negative, so they work against each other, and a prediction without it is too high"}.`,
      proof: () => 100 * Math.abs(agree(electron, machine) - a * a * agree(line(0), machine) - b * b * agree(line(180), machine)),
    });
  }
  const s = r.pick([20, 30, 40, 50, 60, 70, 80]), c1 = cos(h), c2 = cos(s / 2), z = twoWays(c1, c2, -sin(h), sin(s / 2)), end = cos((t + s) / 2), roads = (c1 * c2) ** 2 + (sin(h) * sin(s / 2)) ** 2;
  if (end * end < 0.03) return null;
  return either(r, "%", "Both beams are joined again and there's no record, so there are two ways through: up in the first machine, or down in it.", {
    question: `${who} is certain to be up. It goes through a machine tilted by ${t}° to the right, whose two beams are joined again without leaving any trace. Then it reaches a second machine that leans ${s}° farther to the right than the first. What's the chance of up there, in percent?`,
    right: { value: 100 * end * end, why: `The two ways give ${z.sum}, and squared that's ${z.sq} percent. It's the same as a single tilt of ${t + s}°.` },
    wrong: [
      { value: 100 * roads, why: "You added the chances of the two ways through the first machine. But it leaves no trace, so the amplitudes add.", mistake: "chances-for-arrows", work: [`By way of up: ${pct((c1 * c2) ** 2)} percent, by way of down: ${pct((sin(h) * sin(s / 2)) ** 2)} percent`, `Together ${pct(roads)} percent`] },
      { value: 100 * (c1 * c2) ** 2, why: "You only followed the way that stays up twice. It can also go down and come back.", mistake: "one-part-only", work: [`cos² ${num(h)}° × cos² ${num(s / 2)}° = ${pct((c1 * c2) ** 2)} percent`] },
      { value: 100 * cos((t - s) / 2) ** 2, why: "In the table, going down has a minus sign and coming back doesn't. You lost the minus.", mistake: "lost-sign", work: [`${dec(c1 * c2)} + ${dec(sin(h) * sin(s / 2))} = ${dec(cos((t - s) / 2))}`] },
      { value: 100 * cos(t + s) ** 2, why: `The two tilts do add up to ${t + s}°. But the cosine needs half of that.`, mistake: "whole-angle", work: [`cos² ${t + s}° = ${pct(cos(t + s) ** 2)} percent`] },
    ],
    solution: ["Nothing shows which beam it took in the first machine, so we add the amplitudes of the two ways.", `Up and up again: ${z.first}.`, `Down and back up: ${z.second}. The minus comes from going down.`, `Together that's ${z.sum}, and squared it's ${z.sq} percent.`, `There's a shortcut. The two tilts make one tilt of ${t + s}°, and the cosine of ${num((t + s) / 2)}° is ${z.S}.`],
    sense: "If a machine has all its beams open and leaves no trace, it's as if it weren't there. Only the last machine's line matters.",
    proof: () => 100 * agree(line(0), line(t + s)),
  });
};

const SIDES = [["toward x", 0, ""], ["toward y", 90, " i"], ["away from x", 180, "−"], ["away from y", 270, "− i"]] as const;

const anyDirection = (r: Random, level: Level): Made | null => {
  const [a, b] = r.pick(PAIRS), who = r.pick(ONE), tilt = 2 * degrees(Math.acos(a));
  if (level === 1) {
    if (r.chance(0.5)) {
      const f = r.pick([20, 30, 40, 50, 60, 70, 80, 110, 120, 140]), up = r.chance(0.5), mine = up ? a : b, word = up ? "up" : "down", s = squared(cos(f / 2));
      return either(r, "%", "Does the machine's up point somewhere new after this turn?", {
        question: `${who} has the amplitudes ${pair(a, b)}. You turn the measuring machine by ${f}° around the vertical, without tilting it. What's the chance, in percent, of finding ${word} now?`,
        right: { value: 100 * mine * mine, why: `The machine still asks about the vertical. The swing turns the two arrows, but their sizes stay the same. So the chance is still ${dec(mine)}², or ${pct(mine * mine)} percent.` },
        wrong: [
          { value: 100 * mine * mine * cos(f / 2) ** 2, why: "You multiplied by the squared cosine of half the turn. That's for a tilt, and here the machine's up hasn't moved.", mistake: "wrong-turn", work: [`${dec(mine)}² × ${s.x}² is ${pct(mine * mine * cos(f / 2) ** 2)} percent`] },
          { value: 100 * mine, why: `${dec(mine)} is the amplitude. To get the chance, square it.`, mistake: "amplitude-is-chance", work: [`${dec(mine)}, so ${num(100 * mine)} percent`] },
          { value: 100 * (1 - mine * mine), why: `That's the chance of ${up ? "down" : "up"}.`, mistake: "another-question", work: [`${dec(up ? b : a)}² is ${pct(1 - mine * mine)} percent`] },
          { value: 50, why: "The turn didn't make up and down equally likely. It didn't change those chances at all.", mistake: "equal-shares" },
        ],
        solution: ["Turning the machine around the vertical leaves its up where it was.", `So the sizes of the two amplitudes stay ${dec(a)} and ${dec(b)}. One arrow turns by ${num(f / 2)}°, and the other turns by ${num(f / 2)}° the other way.`, `The chance of ${word} is the square of the size: ${dec(mine)}² is ${pct(mine * mine)} percent.`],
        sense: "If you only ask about up and down, you'll never notice this turn. If you ask about a sideways line, you will.",
        proof: () => { const [u, d] = send(swingBy(f), [[a, 0], [b, 0]]); return 100 * chance(up ? u : d); },
      });
    }
    const down = r.chance(0.4), n = degrees(Math.acos(a)), m = 90 - n;
    return either(r, "°", `${down ? `${dec(b)} is the sine` : `${dec(a)} is the cosine`} of half the tilt.`, {
      question: down
        ? `${who} is certain to be up along a line that leans toward x. Its amplitude for down along the vertical is C₋ = ${dec(b)}. By how many degrees does the line lean from the vertical? (The sine of ${num(n, 4)}° is ${dec(b)}, and the cosine of ${num(m, 4)}° is ${dec(b)}.)`
        : `${who} has the amplitudes ${pair(a, b)}, so it's certain to be up along some line. By how many degrees does that line lean from the vertical? (The cosine of ${num(n, 4)}° is ${dec(a)}, and the cosine of ${num(m, 4)}° is ${dec(b)}.)`,
      right: { value: 2 * n, why: `${down ? `C₋ is the sine` : `C₊ is the cosine`} of half the tilt. Half the tilt is ${num(n, 4)}°, so the tilt is ${num(2 * n)}°.` },
      wrong: [
        { value: n, why: `${num(n, 4)}° is half the tilt, the angle between the states. In the room, the line leans twice as far.`, mistake: "whole-angle", work: [`${down ? `sin ${num(n, 4)}° = ${dec(b)}` : `cos ${num(n, 4)}° = ${dec(a)}`}, so ${num(n, 4)}°`] },
        { value: 2 * m, why: down ? "You took the cosine. For down, it's the sine of half the tilt." : `You used the amplitude for down. ${num(2 * m)}° is how far the line is from pointing straight down.`, mistake: "another-question", work: [`2 × ${num(m, 4)}° = ${num(2 * m)}°`] },
        { value: 2 * degrees(Math.acos(a * a)), why: "You squared first. The angle goes with the amplitude, and you only square to get a chance.", mistake: "amplitude-is-chance", work: [`${down ? `1 − ${dec(b)}²` : `${dec(a)}²`} = ${dec(a * a, 4)}, the cosine of ${num(degrees(Math.acos(a * a)))}°`, `2 × ${num(degrees(Math.acos(a * a)))}° = ${num(2 * degrees(Math.acos(a * a)))}°`] },
      ],
      solution: ["When an electron is up along a line with the tilt θ, C₊ has the size cos(θ/2) and C₋ has the size sin(θ/2).", `${down ? `sin ${num(n, 4)}° = ${dec(b)}` : `cos ${num(n, 4)}° = ${dec(a)}`}, so half the tilt is ${num(n, 4)}°.`, `The tilt is twice that: ${num(2 * n)}°.`],
      sense: a * a > 0.52 ? "Up is more likely than down, so the line should lean by less than 90°." : a * a < 0.48 ? "Down is more likely than up, so the line should lean by more than 90°." : "Up and down are equally likely, so the line should be horizontal.",
      proof: () => solve((x) => agree(line(0), line(x)) - a * a, 0, 180),
    });
  }
  if (level === 2) {
    if (r.chance(0.55)) {
      const T = r.pick([12, 18, 24, 36, 40, 60, 72]), f = r.pick([30, 40, 45, 60, 80, 90, 100, 120, 135, 150, 200, 210, 240, 270]), t = (T * f) / 360, x = squared(cos(f / 2)), turns = r.chance(0.5);
      if (!Number.isInteger(2 * t) || t < 1.4) return null;
      return either(r, "%", "How far has it turned? That's how much the angle between the two arrows has changed, and each arrow has turned by half of it.", {
        question: turns
          ? `Electrons that are certain to be up along x sit in a magnetic field that points straight up. The field turns every spin around the vertical, once in ${T} billionths of a second. You measure along x after ${num(t)} billionths of a second. What percent come out up?`
          : `Some electrons are certain to be up along x. You turn the measuring machine by ${f}° around the vertical, and its line x turns with it. What percent come out up along this new line?`,
        right: { value: 100 * cos(f / 2) ** 2, why: `The two lines are ${f}° apart. Half of that is ${num(f / 2)}°, and its squared cosine is ${x.sq} percent.` },
        wrong: [
          { value: 100 * cos(f) ** 2, why: `You took the cosine of ${f}°. Each arrow only turns half as far, one of them ahead and the other one back.`, mistake: "whole-angle", work: [`cos² ${f}° = ${pct(cos(f) ** 2)} percent`] },
          { value: 100, why: "Nothing changes for up and down along the vertical. But here you're asking about a sideways line, and there the angle between the arrows matters.", mistake: turns ? "hidden-means-nothing" : "wrong-turn", work: ["The sizes stay, so nothing changes"] },
          { value: 50, why: "An upright machine would give half and half. Along x, you have to add the two arrows.", mistake: "equal-shares" },
          { value: 100 * Math.abs(cos(f / 2)), why: "That's the size of the amplitude. You still have to square it.", mistake: "amplitude-is-chance", work: [`cos ${num(f / 2)}° = ${x.x}`] },
        ],
        solution: [turns ? `In ${num(t)} of the ${T} billionths of a second, the spin makes ${num(t)}/${T} of a full turn, which is ${f}°.` : `Seen from the machine, the electron has turned by ${f}° in the horizontal plane.`, `Both amplitudes are arrows with the size 0.707. One turns by ${num(f / 2)}°, and the other turns by ${num(f / 2)}° the other way.`, "Along x, each brings an arrow of length ½. Their sideways parts cancel, and what's left straight ahead adds up to the cosine.", `cos ${num(f / 2)}° = ${x.x}, and squared that's ${x.sq} percent.`],
        sense: f > 180 ? "It's past half a turn, so the chance is on its way back up to 100 percent." : f === 90 ? "A quarter turn takes it to y, which is just as far from x as from the opposite of x." : "At half a turn the chance would be zero, because then the two lines are opposite.",
        proof: () => 100 * agree(line(90, 0), line(90, f)),
      });
    }
    const [side, ahead, mark] = r.pick(SIDES), [other] = SIDES[(SIDES.findIndex((q) => q[0] === side) + r.pick([1, 3])) % 4], deg = num(tilt), half = num(tilt / 2, 4), sizeB = dec(b), second = mark === " i" ? `${sizeB} i` : mark === "−" ? `−${sizeB}` : mark === "− i" ? `−${sizeB} i` : sizeB;
    const name = (lean: string, to: string) => (lean === "90" ? `Horizontal, pointing ${to}` : `Leaning ${lean}° from the vertical, ${to}`);
    return {
      question: `${who} has the amplitudes C₊ = ${dec(a)} and C₋ = ${second}. Along which line is it certain to be up? (The cosine of ${half}° is ${dec(a)}.)`,
      right: { text: name(deg, side), value: name(deg, side), why: `The size ${dec(a)} is the cosine of half the tilt, and ${ahead === 0 ? "the two arrows point the same way, which means toward x" : `the second arrow is ${ahead}° ahead of the first, which means ${side}`}.` },
      wrong: [
        ...(Math.abs(a - b) < 0.01 ? [] : [{ text: name(num(180 - tilt), side), value: name(num(180 - tilt), side), why: `You got the tilt from C₋. But ${sizeB} is the sine of half the tilt, not the cosine.`, mistake: "another-question" }]),
        { text: name(half, side), value: name(half, side), why: `${half}° is half the tilt. The line leans twice as far.`, mistake: "whole-angle" },
        { text: name(deg, other), value: name(deg, other), why: `You have the right tilt. The angle between the two arrows tells you which way it leans, and here that's ${ahead}°.`, mistake: other === "toward x" ? "hidden-means-nothing" : "lost-sign" },
      ],
      solution: [`The sizes give you the tilt. ${dec(a)} is the cosine of ${half}°, so the tilt is ${deg}°.`, `The angle between the arrows gives you the side. ${ahead === 0 ? "Both point straight ahead, so the angle is 0°" : ahead === 180 ? "The minus sign is half a turn, 180°" : ahead === 90 ? "The factor i is a quarter turn ahead, 90°" : "The factor −i is a quarter turn back, which is the same as 270° ahead"}.`, `Counting from x toward y, ${ahead}° means ${side}.`],
      sense: `Check: ${dec(a)}² + ${sizeB}² = 1, so these two amplitudes do make a proper state.`,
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
  return either(r, "%", "For two arrows with an angle between them, the square of the sum is A² + B² + 2 A B × the cosine of that angle.", {
    question: `${who} has two amplitudes, with the size ${dec(a)} for up and ${dec(b)} for down. The arrow for down is ${f}° ahead of the arrow for up. What's the chance, in percent, of finding it ${word} in a machine tilted by ${t}° toward x? (Half of ${t}° has the cosine ${dec(c)} and the sine ${dec(s)}.)`,
    right: { value, why: `The two ways to up bring arrows with the sizes ${dec(A)} and ${dec(B)}, ${f}° apart. ${dec(A, 4)}² + ${dec(B, 4)}² + 2 × ${dec(A, 4)} × ${dec(B, 4)} × cos ${f}° is ${pct(p)} percent${rest(p)}.` },
    wrong: [
      { value: give((A + B) ** 2), why: "You added the sizes as if both arrows pointed the same way. They don't, so the angle between them matters.", mistake: "hidden-means-nothing", work: [`${dec(A)} + ${dec(B)} = ${dec(Number(dec(A)) + Number(dec(B)))}`, `Squared: ${pct((A + B) ** 2)} percent${rest((A + B) ** 2)}`] },
      { value: give(A * A + B * B), why: "You added the two chances, so the term with the cosine is missing. You could only leave it out if something recorded the way.", mistake: "chances-for-arrows", work: [`${pct(A * A)} + ${pct(B * B)} = ${pct(A * A + B * B)} percent${rest(A * A + B * B)}`] },
      { value: give((A + side) ** 2), why: "You only counted the part of the second arrow that points along the first. It has a sideways part too, and Pythagoras adds that in.", mistake: "one-part-only", work: [`${dec(B, 4)} × cos ${f}° = ${dec(side, 4)}`, `(${dec(A, 4)} ${side < 0 ? "−" : "+"} ${dec(Math.abs(side), 4)})² is ${pct((A + side) ** 2)} percent${rest((A + side) ** 2)}`] },
      { value: give(1 - p), why: `That's the chance of ${up ? "down" : "up"}.`, mistake: "another-question" },
    ].filter((v) => v.value > 2 && (v.mistake !== "one-part-only" || (A + side) ** 2 > 0.01)),
    solution: [`By way of up, ${dec(c)} × ${dec(a)} gives an arrow with the size ${dec(A)}. By way of down, ${dec(s)} × ${dec(b)} gives one with the size ${dec(B)}.`, `The second arrow is ${f}° ahead of the first, so we can't just add the sizes.`, `For two arrows at an angle, the square of the sum is ${dec(A, 4)}² + ${dec(B, 4)}² + 2 × ${dec(A, 4)} × ${dec(B, 4)} × cos ${f}°.`, `${dec(A * A, 4)} + ${dec(B * B, 4)} ${cos(f) < 0 ? "−" : "+"} ${dec(Math.abs(2 * A * B * cos(f)), 4)} makes ${pct(p)} percent for up${rest(p)}.`],
    sense: f < 90 ? `The arrows are less than 90° apart, so on the way to up they help each other, and up gets more than ${pct(A * A + B * B)} percent.` : `The arrows are more than 90° apart, so on the way to up they work against each other, and up gets less than ${pct(A * A + B * B)} percent.`,
    proof: () => give(agree(line(tilt, f), line(t))),
  });
};

/** Spin of the greatest kind that a nucleus shows, and how many protons and neutrons it is made of. */
const NUCLEI = [["helium-3", "½", 0.5, 3], ["deuterium", "1", 1, 2], ["lithium-6", "1", 1, 6], ["lithium-7", "3/2", 1.5, 7], ["beryllium-9", "3/2", 1.5, 9], ["boron-10", "3", 3, 10], ["nitrogen-14", "1", 1, 14], ["oxygen-17", "5/2", 2.5, 17], ["sodium-23", "3/2", 1.5, 23], ["aluminum-27", "5/2", 2.5, 27], ["potassium-40", "4", 4, 40], ["vanadium-51", "7/2", 3.5, 51], ["cobalt-59", "7/2", 3.5, 59], ["lutetium-176", "7", 7, 176]] as const;
/** How many millions of turns a second a neutron makes in one tesla. */
const NEUTRON = 29.16;
const sweep = (f: number) => { let a: C = [1, 0]; for (let i = 0; i < 720; i++) a = times(a, turned(f / 1440)); return a; };

const fullTurn = (r: Random, level: Level): Made | null => {
  const way = r.pick(["tilting it over and over", "swinging it around its own up", "rolling it around the line of the beam"]);
  if (level === 1) {
    if (r.chance(0.5)) {
      const [a, size] = r.pick(PAIRS), b = r.sign() * size, n = r.int(1, 6), odd = n % 2 === 1, low = r.chance(0.5), mine = low ? b : a, name = low ? "C₋" : "C₊";
      const value = odd ? -mine : mine;
      return {
        question: `${r.pick(ONE)} has the amplitudes ${pair(a, b)}. You turn the measuring machine by ${n === 1 ? "one full turn" : `${n} full turns`}, ${way}, until it stands as it did before. What is ${name} now?`,
        right: { text: dec(value), value, why: `Each full turn puts a minus sign in front of both amplitudes. After ${n} ${n === 1 ? "turn" : "turns"}, the signs are ${odd ? "flipped" : "back where they were"}.` },
        wrong: [
          { text: dec(-value), value: -value, why: odd ? "That's the old value. The machine is back where it was, but the arrows have only made half as many turns." : `The arrows have made ${n / 2} full ${n === 2 ? "turn" : "turns"} by now, so they're back where they started.`, mistake: odd ? "once-around" : "lost-sign", work: [odd ? `${n} × 360° = ${num(n * 360)}°, back to the start` : `${n} full turns, and a minus sign in front`] },
          { text: dec(-Math.sign(mine) * (low ? a : size)), value: -Math.sign(mine) * (low ? a : size), why: "Up and down trade places when you tilt by half a turn. After full turns, each one is back in its own place.", mistake: "another-question", work: ["Up and down have traded places"] },
          { text: dec(mine * mine), value: mine * mine, why: "That's the chance. The question asks for the amplitude, with its sign.", mistake: "another-question", work: [`${held(dec(mine))}² = ${dec(mine * mine, 4)}`] },
        ],
        solution: ["The arrows turn half as far as the machine.", `The machine has turned by ${n} × 360° = ${num(n * 360)}°, so the arrows have turned by ${num(n * 180)}°.`, odd ? `That's ${n === 1 ? "half a turn" : `${num(n / 2)} turns`}, so they point backward and ${name} is ${dec(value)}.` : `That's ${n / 2 === 1 ? "one whole turn" : `${n / 2} whole turns`}, so they point the way they did at the start, and ${name} is ${dec(value)}.`],
        sense: "The chances of up and down haven't changed. You'd only see a sign next to something that wasn't turned.",
        proof: () => times([mine, 0], sweep(n * 360))[0],
      };
    }
    const A = r.pick([60, 120, 240, 270, 300, 360, 420, 450, 480, 540, 600, 660, 720, 780, 840, 900, 1080, 1200, 1440]), value = cos(A / 2);
    if (Math.abs(value) < 0.01) return null;
    const list = [{ value: cos(A), why: `You took the cosine of the whole ${num(A)}°. The arrow only turns half as far.`, mistake: "whole-angle" as string, work: [`cos ${num(A)}° = ${dec(cos(A))}`] }, { value: -value, why: "The size is right, but the sign isn't. Follow the arrow around and see which way it points at the end.", mistake: A % 360 === 0 && value < 0 ? "once-around" : "lost-sign", work: [`cos ${num(A / 2)}° has the size ${dec(Math.abs(value))}`] }, { value: value * value, why: "That's the chance of up. The question asks for the amplitude.", mistake: "another-question", work: [`${held(dec(value))}² = ${dec(value * value)}`] }, ...(A % 360 === 0 ? [{ value: 0, why: "Zero is the amplitude for down here. The machine is upright again, so it won't be found down.", mistake: "another-question", work: [`sin ${num(A / 2)}° = 0`] }] : [])];
    return {
      question: `${r.pick(ONE)} is certain to be up, with the amplitude +1. You tilt the machine and keep going until it has turned by ${num(A)}° in all. What's the amplitude for up now, with its sign?`,
      right: { text: dec(value), value, why: `Half of ${num(A)}° is ${num(A / 2)}°, and its cosine is ${dec(value)}.` },
      wrong: list.map((w) => ({ ...w, text: dec(w.value) })),
      solution: [`The amplitude to stay up is the cosine of half the tilt. Half of ${num(A)}° is ${num(A / 2)}°.`, A / 2 >= 360 ? `You can leave out whole turns of the arrow, because ${num(A / 2)}° ends in the same place as ${num((A / 2) % 360)}°.` : "The cosine is the part of the arrow that points straight ahead.", `cos ${num(A / 2)}° = ${dec(value)}.`],
      sense: `The chance of up is the square, ${pct(value * value)} percent. ${value < 0 ? "From the chance alone, nobody could tell that there's a minus sign." : "It takes 720° for the amplitude to go through everything once."}`,
      proof: () => sweep(A)[0],
    };
  }
  if (level === 2) {
    const f = r.pick([90, 120, 180, 240, 270, 300, 360, 450, 480, 540, 600, 720, 900, 1080, 1440]), step = r.pick([100, 100, 80, 60, 50, 40]), s = step / 100, meet = (x: number) => 50 * (1 + s * cos(x)), value = meet(f / 2);
    if (value < 4) return null;
    return either(r, "%", "How far has the arrow of the turned half gone around? Put that angle into (1 + cos)/2.", {
      question: `A beam of neutrons is split into two equal halves, and a magnetic field turns the spins in one half by ${num(f)}°. Then the halves meet again at a counter. It would catch all the neutrons if nothing had been turned${step < 100 ? ` and they all stayed in step. In fact only ${step} percent stay in step, and half of the others end up at this counter and half miss it` : ""}. What percent of the neutrons does the counter catch?`,
      right: { value, why: `The arrow has turned by ${num(f / 2)}°, with the cosine ${dec(cos(f / 2))}. ${step < 100 ? `(1 + ${s} × ${held(dec(cos(f / 2)))}) / 2` : `(1 + ${held(dec(cos(f / 2)))}) / 2`} is ${num(value)} percent.` },
      wrong: [
        { value: meet(f), why: `You let the arrow turn by the whole ${num(f)}°. ${f % 360 === 0 ? "The spins are back where they started, but the arrows have only gone half as far." : "It only turns half as far as the spin."}`, mistake: f % 360 === 0 ? "once-around" : "whole-angle", work: [`cos ${num(f)}° = ${dec(cos(f))}`, `The counter gets ${num(meet(f))} percent`] },
        { value: meet(0), why: "That's the count without the field. The field turns the arrow of one half, and here that arrow meets one that wasn't turned.", mistake: "hidden-means-nothing", work: ["A turn doesn't change the size of the arrow, so nothing changes"] },
        { value: 50, why: "You added the chances of the two halves. Nothing shows which way a neutron came, so the arrows add.", mistake: "chances-for-arrows", work: ["(½)² + (½)² = ½"] },
        { value: 100 - value, why: "That's how many miss this counter.", mistake: "another-question" },
        ...(step < 100 ? [{ value: 50 * (1 + cos(f / 2)), why: `That would be right if they all stayed in step. Only ${step} percent do.`, mistake: "one-part-only", work: [`(1 + ${held(dec(cos(f / 2)))}) / 2 is ${num(50 * (1 + cos(f / 2)))} percent`] }] : []),
      ],
      solution: [`The spins turn by ${num(f)}°, so the arrow of that half turns by ${num(f / 2)}°.`, `Each half brings an arrow of length ½. When two of those are ${num(f / 2)}° apart, the square of their sum is (1 + cos ${num(f / 2)}°) / 2, and cos ${num(f / 2)}° = ${dec(cos(f / 2))}.`, ...(step < 100 ? [`Only ${step} percent stay in step, so we multiply the cosine by ${s}: (1 + ${s} × ${held(dec(cos(f / 2)))}) / 2.`] : []), `That's ${num(value)} percent.`],
      sense: f % 720 === 0 ? "The arrow has made whole turns, so the count is the same as with no turn at all." : f % 720 === 360 ? "This is the lowest count you can get, even though every spin points the same way as at the start." : "At 360° the count is lowest, and at 720° it's back to where it was.",
      proof: () => { const [one, two] = [[0.5, 0] as C, times([0.5, 0], sweep(f))]; return 100 * (s * chance(both(one, two)) + (1 - s) / 2); },
    });
  }
  if (r.chance(0.4)) {
    const [name, spin, m, parts] = r.pick(NUCLEI), deg = 360 * m, whole = Number.isInteger(m), end = whole ? "they add" : "they subtract", not = whole ? "they subtract" : "they add", one = 180 * m;
    const say = (d: number, e: string) => `${num(d)}°, so ${e}`;
    return {
      question: `${capital(name)} nuclei have spin ${spin}. Two of them are side by side, both with their greatest spin along the vertical. You turn the pair by half a turn around the vertical line between them, so they trade places and the picture looks the same as before. How far have the arrows of the two spins turned together, and what do these nuclei do when they trade places?`,
      right: { text: say(deg, end), value: say(deg, end), why: `Each arrow turns by ${spin} × 180° = ${num(one)}°, and the two together by ${num(deg)}°. ${whole ? "That's a whole number of turns, a factor of +1. Everything together has to be +1, so the swap brings +1 as well." : "That leaves half a turn over, a factor of −1. Everything together has to be +1, so the swap has to bring another −1."}` },
      wrong: [
        { text: say(deg, not), value: say(deg, not), why: `${num(deg)}° is right. ${whole ? "But whole turns bring the arrow back to where it started, a factor of +1, so the swap doesn't need a minus sign." : "But the arrow ends up half a turn off, a factor of −1, so the swap has to bring a minus sign to make up for it."}`, mistake: "lost-sign", work: [`${num(deg)}° is a factor of ${whole ? "−1" : "+1"}`] },
        { text: whole ? say(one, m % 2 === 1 ? "they subtract" : "they add") : `${num(one)}°, so neither fits`, value: whole ? say(one, m % 2 === 1 ? "they subtract" : "they add") : `${num(one)}°, so neither fits`, why: "That's how far the arrow of one spin turns. There are two of them, and both turn.", mistake: "one-part-only", work: [`${spin} × 180° = ${num(one)}°`] },
        { text: "0°, so they add", value: "0°, so they add", why: "It's true that the spins point the same way afterward. But their arrows have turned, and the amplitude for the pair is the product of those arrows.", mistake: "hidden-means-nothing", work: ["Both are still up, so nothing has turned"] },
      ],
      solution: [`A spin with ${spin} along a line, in units of ħ, has an arrow that turns by ${spin} × the angle when you turn it around that line.`, `For half a turn, that's ${spin} × 180° = ${num(one)}° for one spin and ${num(deg)}° for two.`, `${num(deg)}° is ${num(m)} ${m === 1 ? "turn" : "turns"}, so the factor from the spins is ${whole ? "+1" : "−1"}.`, `The picture is the same, and we assume that its amplitude is the same too. So the swap has to bring ${whole ? "+1" : "−1"}, which means ${end}.`],
      sense: `${whole ? "Particles with whole spin are bosons, and bosons like to share a state." : "Particles with half-odd spin are fermions, and two of them never share a state."}`,
      // Counting instead of turning: each proton and neutron brings one minus sign when the whole nuclei change places.
      proof: () => { let sign = 1, angle = 0; for (let i = 0; i < parts; i++) sign = -sign; for (let i = 0; i < 2 * m; i++) angle += 180; return say(angle, sign > 0 ? "they add" : "they subtract"); },
    };
  }
  const v = r.pick([800, 1000, 1500, 2200]), L = r.pick([1, 1.5, 2, 3, 4, 5]), us = (L * 1e4) / v;
  if (r.chance(0.5)) {
    const want = r.pick([360, 720] as const), B = (want / 360 / (NEUTRON * us)) * 1000;
    return either(r, "thousandths of a tesla", `How long is a neutron in the field? In that time, its spin has to make ${want === 720 ? "two full turns" : "one full turn"}.`, {
      question: `Neutrons fly at ${num(v)} m/s. One half of a split beam crosses ${num(L)} cm of magnetic field, and the other half doesn't. In a field of 1 tesla, a neutron's spin makes ${NEUTRON} million turns a second, and in a weaker field it makes fewer in proportion. As you turn the field up from zero, at what strength is the count ${want === 720 ? "first as high again as it was without the field" : "at its lowest for the first time"}?`,
      right: { value: B, why: `The spin has to turn by ${want}°, because its arrow only goes half as far. To do that in ${num(us)} millionths of a second takes a field of ${num(B)} thousandths of a tesla.` },
      wrong: [
        { value: B / 2, why: want === 720 ? "That gives the spin one full turn. But then its arrow has only gone halfway and points backward, so the count is at its lowest." : "That gives the spin half a turn. But then its arrow has only gone a quarter of the way around.", mistake: want === 720 ? "once-around" : "whole-angle", work: [`${want / 2}° in ${num(us)} millionths of a second`, `${num(B / 2)} thousandths of a tesla`] },
        { value: 2 * B, why: want === 720 ? "That gives the arrow two full turns. One is enough to bring it back." : "By then the arrow has made a whole turn, and the count is high again.", mistake: want === 720 ? "whole-angle" : "another-question", work: [`${num(2 * want)}° of the spin are ${want}° of the arrow`] },
      ],
      solution: [`A neutron takes ${num(L)} cm / ${num(v)} m/s = ${num(us)} millionths of a second to cross the field.`, want === 720 ? "The count is back when the arrow has made one whole turn. The arrow goes half as far as the spin, so the spin has to make two." : "The count is lowest when the arrow points backward, after half a turn. The arrow goes half as far as the spin, so the spin has to make one whole turn.", `${want === 360 ? "One turn" : "Two turns"} in ${num(us)} millionths of a second ${want === 360 ? "is" : "are"} ${num(want / 360 / us)} million turns a second.`, `One tesla gives ${NEUTRON} million, so we need ${num(want / 360 / us)} / ${NEUTRON} = ${num(B / 1000)} tesla, which is ${num(B)} thousandths.`],
      sense: "A refrigerator magnet has a field of anywhere from a few to a few tens of thousandths of a tesla at its surface. So this field is easy to make, and it was in 1975 too.",
      proof: () => solve((b) => { const turns = NEUTRON * (b / 1000) * us; return turns * 180 - want / 2; }, 0, 1000),
    });
  }
  const B = r.pick([1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]), turns = (NEUTRON * B * us) / 1000, arrow = 180 * turns, value = 50 * (1 + cos(arrow));
  if (turns < 0.25 || turns > 2.6 || value < 5 || value > 95) return null;
  return either(r, "%", "Find the time in the field, then the number of turns, then the angle of the arrow, which is half the angle of the spin.", {
    question: `Neutrons fly at ${num(v)} m/s. One half of a split beam crosses ${num(L)} cm of a field with a strength of ${num(B)} thousandths of a tesla. In 1 tesla, a neutron's spin makes ${NEUTRON} million turns a second, and in a weaker field it makes fewer in proportion. Without the field, a counter catches all the neutrons. What percent does it catch now?`,
    right: { value, why: `The spin makes ${num(turns, 4)} turns, so its arrow turns by ${num(turns, 4)} × 180° = ${num(arrow, 4)}°. (1 + ${held(dec(cos(arrow)))}) / 2 is ${num(value)} percent.` },
    wrong: [
      { value: 50 * (1 + cos(2 * arrow)), why: `You used ${num(2 * arrow, 4)}°, the angle of the spin. The arrow only turns half as far.`, mistake: turns > 0.93 && turns < 1.07 ? "once-around" : "whole-angle", work: [`${num(turns, 4)} × 360° = ${num(2 * arrow, 4)}°`, `(1 + ${held(dec(cos(2 * arrow)))}) / 2 is ${num(50 * (1 + cos(2 * arrow)))} percent`] },
      { value: 100, why: "The size of the arrow stays the same in the field. But here the turned half meets one that wasn't turned, and then the angle of its arrow shows.", mistake: "hidden-means-nothing", work: ["Every spin is as likely up as before"] },
      { value: 50, why: "You added the chances of the two halves. Nothing shows which way a neutron came, so the arrows add.", mistake: "chances-for-arrows", work: ["(½)² + (½)² = ½"] },
      { value: 100 - value, why: "That's how many miss the counter.", mistake: "another-question" },
    ],
    solution: [`Time in the field: ${num(L)} cm / ${num(v)} m/s = ${num(us)} millionths of a second.`, `In this field the spin makes ${NEUTRON} × ${num(B / 1000)} = ${num((NEUTRON * B) / 1000)} million turns a second, so in that time it makes ${num(turns, 4)} turns.`, `The arrow goes half as far: ${num(turns, 4)} × 180° = ${num(arrow, 4)}°, with the cosine ${dec(cos(arrow))}.`, `For two arrows of length ½ with that angle between them, (1 + ${held(dec(cos(arrow)))}) / 2 is ${num(value)} percent.`],
    sense: `The count is lowest when the spin makes one full turn, and it's back after two. Here the number of turns is ${num(turns)}.`,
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
const RULE = "(A quarter turn, 90°, around y takes up to x. One around z, the vertical, takes x to y. One around x takes y to up. And −x is the opposite of x.)";
const by = (deg: number, axis: Axis) => `by ${deg}° around ${axis}`;
/** "x", "−y" or "up". */
const short = (v: Line) => placeOf(v).replace("along ", "");
const QUARTERS: Record<number, string> = { 90: "", 180: ", two quarter turns,", 270: ", three quarter turns," };
const pointing = (place: string) => (place === "up" || place === "down" ? place : `up ${place}`);

const inARow = (r: Random, level: Level): Made | null => {
  const [p, q] = r.some(["x", "y", "z"] as Axis[], 2), who = r.pick(ONE);
  if (level === 1) {
    const [start, from] = r.pick(PLACES), a = r.pick([90, 90, 180, 270]), b = r.pick([90, 90, 180, 270]), mid = turnLine(from, p, a), end = placeOf(turnLine(mid, q, b)), swapped = placeOf(turnLine(turnLine(from, q, b), p, a));
    const list = [[swapped, "That's where it ends up if you do the two turns in the other order.", "order-free", [`First ${by(b, q)}, then ${by(a, p)}`]], [placeOf(mid), "That's where it is after the first turn. You still have to do the second one.", "one-part-only", [`${capital(by(a, p))}, and done`]], [placeOf(turnLine(mid, q, -b)), "You did the second turn the wrong way around.", "lost-sign", [`${capital(by(b, q))}, turned backward`]], [placeOf(turnLine(turnLine(from, p, -a), q, b)), "You did the first turn the wrong way around.", "lost-sign", [`${capital(by(a, p))}, turned backward`]]] as const;
    const wrong = list.filter(([place], i) => place !== end && !list.slice(0, i).some(([other]) => other === place)).slice(0, 3);
    if (wrong.length < 2) return null;
    const move = (one: string, two: string) => (one === two ? `leaves it pointing ${one}` : two === "up" || two === "down" ? `takes it to ${two}` : `takes it over so that it points ${two}`);
    return {
      question: `${who} is certain to be ${pointing(start)}. You turn it ${by(a, p)}, and after that ${by(b, q)}. Along which line is it certain to be up now? ${RULE}`,
      right: { text: capital(pointing(end)), value: end, why: `The first turn ${move(start, placeOf(mid))}. The second one ${move(placeOf(mid), end)}.` },
      wrong: wrong.map(([place, why, mistake, work]) => ({ text: capital(pointing(place)), value: place, why, mistake, work: [...work] })),
      solution: [`At the start it's ${pointing(start)}.`, `The turn ${by(a, p)}${start === placeOf(mid) ? "" : QUARTERS[a]} ${move(start, placeOf(mid))}.`, `The turn ${by(b, q)}${placeOf(mid) === end ? "" : QUARTERS[b]} ${move(placeOf(mid), end)}.`],
      sense: "A line that lies along the axis of a turn stays where it is. Any other line gets carried around the axis.",
      proof: () => { const state = turnSpin(turnSpin(stateOf(from), p, a), q, b); return PLACES.find(([, place]) => found(state, place) > 0.999)?.[0] ?? "none"; },
    };
  }
  if (level === 2) {
    const start: Line = [0, 0, 1], a = r.pick([90, 90, 180, 270]), b = r.pick([30, 45, 60, 120, 135, 150, 210, 240, 300]), mid = turnLine(start, p, a), [far, v] = r.pick(PLACES), end = turnLine(mid, q, b);
    if (p === "z" || placeOf(mid) === "between two lines" || agree(mid, AXES[q]) > 0.99 || agree(mid, AXES[q]) < 0.01) return null;
    const value = 100 * agree(end, v), gap = degrees(Math.acos(Math.max(-1, Math.min(1, 2 * agree(end, v) - 1)))), swap = 100 * agree(turnLine(turnLine(start, q, b), p, a), v), first = 100 * agree(mid, v);
    if (Math.abs(gap - 90) < 1 || value < 3) return null;
    return either(r, "%", "Take one turn at a time, and draw where the electron points after each one. Then find the angle to the machine's line and cut it in half.", {
      question: `${who} is certain to be up. You turn it ${by(a, p)}, and then ${by(b, q)}. Now you measure it ${far === "up" || far === "down" ? "along the vertical" : far}. What's the chance, in percent, that it comes out ${far === "down" ? "down" : "up"}? ${RULE}`,
      right: { value, why: `After the first turn it's ${pointing(placeOf(mid))}. After the second it's ${num(gap)}° away from ${far === "up" || far === "down" ? far : `pointing ${far}`}, and the squared cosine of ${num(gap / 2)}° is ${num(value)} percent.` },
      wrong: [
        { value: swap, why: "That's the chance if you do the two turns in the other order.", mistake: "order-free", work: [`First ${by(b, q)}, then ${by(a, p)}`, `The chance is ${num(swap)} percent`] },
        { value: first, why: "That's the chance after the first turn. You left out the second one.", mistake: "one-part-only", work: [`${capital(by(a, p))}: it is ${pointing(placeOf(mid))}`, `The chance is ${num(first)} percent`] },
        { value: 100 * cos(gap) ** 2, why: `The angle of ${num(gap)}° is right. But the cosine needs half of it.`, mistake: "whole-angle", work: [`cos² ${num(gap)}° = ${pct(cos(gap) ** 2)} percent`] },
        { value: 100 - value, why: `That's the chance of finding it ${far === "down" ? "up" : "down"}.`, mistake: "another-question" },
      ],
      solution: [`After the turn ${by(a, p)}${QUARTERS[a] || ","} it's ${pointing(placeOf(mid))}.`, `Quarter turns around ${q} would take it on to ${[90, 180, 270].map((d) => short(turnLine(mid, q, d))).join(", then ")}. At ${b}° it's ${b % 90}° past ${short(turnLine(mid, q, b - (b % 90)))}.`, `So it ends up ${num(gap)}° away from ${far === "up" || far === "down" ? far : `pointing ${far}`}.`, `Half of that is ${num(gap / 2)}°, and cos² ${num(gap / 2)}° is ${num(value)} percent.`],
      sense: gap < 90 ? "It points closer to this direction than to the opposite one, so the chance is more than half." : "It points closer to the opposite direction, so the chance is less than half.",
      proof: () => 100 * found(turnSpin(turnSpin([[1, 0], [0, 0]], p, a), q, b), v),
    });
  }
  if (r.chance(0.5)) {
    const same = r.chance(0.5), up = r.chance(0.5), whole = r.pick([0, 0, 1, 2, 5]), f = r.pick([20, 30, 40, 50, 60, 70, 80, 100, 110, 120, 130, 140, 150]), all = whole * 360 + f, x = squared(cos(f / 2)), stay = same !== up, value = 100 * (stay ? cos(f / 2) ** 2 : sin(f / 2) ** 2), name = stay ? "cos" : "sin";
    const thing = r.pick(["An atomic clock", "A quantum computer", "A magnet for nuclei"]), word = up ? "up" : "down", end = same ? "down" : "up";
    return either(r, "%", "Go step by step. Where does it point after the first quarter turn, and what does the wait do to that?", {
      question: `${thing} puts a spin through these steps. It starts out certain to be up, and a quarter turn around y takes it to x. Then it's left alone, and meanwhile it turns by ${num(all)}° around the vertical. Then comes a second quarter turn around y, ${same ? "the same way as the first" : "backward this time"}. What's the chance, in percent, of finding it ${word}?`,
      right: { value, why: `After the wait it points ${f}° away from x. The second quarter turn takes x to ${end}, so the spin ends up ${f}° away from ${end}. The chance of ${end} is cos² ${num(f / 2)}° = ${x.sq} percent${up === !same ? "" : `, and ${word} gets the rest`}.` },
      wrong: [
        { value: 100 * (stay ? 1 : 0), why: `You left out the wait. It wouldn't matter for a spin that's up, but this one points along x, and there the turn around the vertical counts.`, mistake: "hidden-means-nothing", work: [same ? "90° and 90° more make 180°, so it has to be down" : "90° there and 90° back, so it has to be up"] },
        { value: 100 - value, why: `The second quarter turn takes x to ${end}, ${same ? "since it keeps going the same way" : "since it goes back"}. You have up and down switched.`, mistake: "lost-sign", work: [`cos² ${num(f / 2)}° = ${x.sq} percent for ${end === "up" ? "down" : "up"}`] },
        { value: 100 * (stay ? cos(f) ** 2 : sin(f) ** 2), why: `You used the whole ${num(f)}°. The states are only half as far apart.`, mistake: "whole-angle", work: [`${name}² ${num(f)}° = ${pct(stay ? cos(f) ** 2 : sin(f) ** 2)} percent`] },
        { value: 50, why: "In the middle, while it points sideways, up and down are equally likely. The second quarter turn changes that.", mistake: "one-part-only" },
      ],
      solution: ["The first quarter turn takes up to x.", `During the wait it turns in the horizontal plane${whole ? `. That's ${whole} whole ${whole === 1 ? "turn" : "turns"} and ${f}° more, so it ends up ${f}° away from x` : ` by ${f}°, from x toward y`}.`, `The second quarter turn takes x to ${end} and leaves y where it is. So the spin ends up ${f}° away from ${end}.`, `The chance of ${end} is cos² ${num(f / 2)}° = ${x.sq} percent${up === !same ? "." : `, and the chance of ${word} is the remaining ${num(value)} percent.`}`],
      sense: "The clocks that keep the world's time do this with two states of cesium atoms. The final chance tells them how far the atoms turned in between.",
      proof: () => { let state: [C, C] = turnSpin([[1, 0], [0, 0]], "y", 90); for (let i = 0; i < 100; i++) state = turnSpin(state, "z", all / 100); state = turnSpin(state, "y", same ? 90 : -90); return 100 * chance(state[up ? 0 : 1]); },
    });
  }
  const B = 10 * r.int(2, 14), G = 10 * r.not(2, 14, [B / 10]), line1 = r.chance(0.5), fromUp = r.chance(0.6), t = r.pick([40, 60, 80, 100, 120]), one = fromUp ? B / 2 : -B / 2, two = line1 ? G / 2 : -G / 2, value = one + two;
  if (value === 0) return null;
  const entry = line1 ? (fromUp ? "a" : "b") : fromUp ? "c" : "d";
  return {
    question: `You swing a machine by ${B}° around its own up, tilt it by ${t}°, and then swing it by ${G}° around its new up. Take the amplitude for an electron that's ${fromUp ? "up" : "down"} before and ${line1 ? "up" : "down"} after. By what angle do the two swings turn its arrow? (Plus is the way a swing turns the arrow for up.)`,
    right: { text: `${num(value)}°`, value, why: `The first swing gives ${num(one)}°, because the electron was ${fromUp ? "up" : "down"} then. The second gives ${num(two)}°, because now it's ${line1 ? "up" : "down"}. Together that's ${num(value)}°.` },
    wrong: [
      { text: `${num(one - two)}°`, value: one - two, why: `The second part has the wrong sign. After the tilt the electron is ${line1 ? "up, and a swing turns that arrow ahead by half its angle" : "down, and a swing turns that arrow back by half its angle"}.`, mistake: "lost-sign", work: [`${num(one)}° ${two > 0 ? "−" : "+"} ${num(Math.abs(two))}° = ${num(one - two)}°`] },
      { text: `${num(2 * value)}°`, value: 2 * value, why: "Each swing only turns an arrow by half its angle.", mistake: "whole-angle", work: [`${num(2 * one)}° ${two < 0 ? "−" : "+"} ${num(Math.abs(2 * two))}° = ${num(2 * value)}°`] },
      { text: `${num(one)}°`, value: one, why: "That's the part from the first swing. The second swing turns the arrow again.", mistake: "one-part-only", work: [`${num(one)}°, and then only the tilt`] },
    ],
    solution: [`In the first swing the electron is ${fromUp ? "up, so its arrow turns ahead" : "down, so its arrow turns back"} by half of ${B}°: ${num(one)}°.`, "The tilt only multiplies the arrow by the cosine or sine of half the tilt, and that part isn't in the angle we want.", `In the second swing the electron is ${line1 ? "up, so the arrow turns ahead" : "down, so the arrow turns back"} by half of ${G}°: ${num(two)}°.`, `We multiply the steps along a way, so their angles add: ${num(one)}° ${two < 0 ? "−" : "+"} ${num(Math.abs(two))}° = ${num(value)}°.`],
    sense: `This is the angle you find in the table for every turn, ${{ a: "(β + γ)/2 for up to up", b: "(γ − β)/2 for down to up", c: "(β − γ)/2 for up to down", d: "−(β + γ)/2 for down to down" }[entry]}.`,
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
        question: `${who} copies the table for a tilt from a wet sheet of paper. The rows are ${rows(good, hole)}. One number is just a blot, which we'll call X. What does it have to be?`,
        right: { text: dec(value), value, why: `The squares in its row have to add to 1, which gives the size ${dec(Math.abs(value))}. The sign comes from the pattern of a tilt, where ${hole === 1 || hole === 2 ? "the upper right and lower left numbers have opposite signs" : "the upper left and lower right numbers are equal"}.` },
        wrong: [
          { text: dec(-value), value: -value, why: "The size is right. But with this sign a d − b c isn't 1, and for an even mixture the two chances wouldn't add to 1.", mistake: "lost-sign", work: [`${held(dec(good[hole ^ 1]))}² + ${held(dec(-value))}² = 1, and that seemed enough`] },
          { text: dec(rest), value: rest, why: "You made the amplitudes in the row add to 1. It's their squares that have to do that.", mistake: "amplitude-is-chance", work: [`1 − ${dec(Math.abs(good[hole ^ 1]))} = ${dec(Math.abs(rest))}`] },
          { text: dec(good[hole ^ 1]), value: good[hole ^ 1], why: "That's the number next to it. In a tilt, it's the upper left and lower right numbers that are equal, not two in the same row.", mistake: "another-question", work: [`2 × ${held(dec(good[hole ^ 1]))}² = ${dec(2 * good[hole ^ 1] ** 2)}`] },
        ],
        solution: [`The squares in each row add to 1, so the size is √(1 − ${dec(Math.abs(good[hole ^ 1]))}²) = ${dec(Math.abs(value))}.`, `For the sign, a d − b c has to be 1. With ${dec(value)} it's ${held(dec(good[0]))} × ${held(dec(good[3]))} − ${held(dec(good[1]))} × ${held(dec(good[2]))} = ${dec(good[0] * good[3], 2)} + ${dec(-good[1] * good[2], 2)} = 1.`],
        sense: "Check the columns as well. Their squares have to add to 1 too, and they do.",
        proof: () => { const wanted = [Math.abs(value), -Math.abs(value)].find((x) => { const t = good.map((v, i) => (i === hole ? x : v)) as unknown as Four; return Math.abs(total(t, 0.6, 0.8) - 1) < 0.01; }); return wanted ?? 0; },
      };
    }
    const table = r.pick([good, bad, [c, -s, s, c], [-c, s, -s, -c]] as Four[]), value = det(table), plain = Math.abs(value - 1) < 0.01 ? 1 : value, [a, b, x, d] = table, wrong = a * d + b * x;
    return {
      question: `A table has the rows ${rows(table)}. What is a d − b c for this table? (a and b are the first row, c and d the second.)`,
      right: { text: dec(plain), value: plain, why: `${held(dec(a))} × ${held(dec(d))} = ${dec(a * d, 4)}, and ${held(dec(b))} × ${held(dec(x))} = ${dec(b * x, 4)}. Subtract the second from the first.` },
      wrong: [
        { text: dec(wrong), value: wrong, why: b * x < 0 ? "You lost the sign of the second product. It's negative, and subtracting a negative number makes the result bigger." : "You added the second product. You need to subtract it.", mistake: "lost-sign", work: [`${dec(a * d, 4)} ${b * x < 0 ? "−" : "+"} ${dec(Math.abs(b * x), 4)} = ${dec(wrong)}`] },
        { text: dec(a * d), value: a * d, why: "That's one pair of corners. You still have to subtract the other pair.", mistake: "one-part-only", work: [`${held(dec(a))} × ${held(dec(d))} = ${dec(a * d)}`] },
        { text: dec(-plain), value: -plain, why: "You subtracted the first product from the second. The one with the upper left corner comes first.", mistake: "lost-sign", work: [`${dec(b * x, 4)} − ${dec(a * d, 4)} = ${dec(-plain)}`] },
      ],
      solution: [`Upper left times lower right: ${held(dec(a))} × ${held(dec(d))} = ${dec(a * d, 4)}.`, `Upper right times lower left: ${held(dec(b))} × ${held(dec(x))} = ${dec(b * x, 4)}.`, `The difference is ${dec(plain)}. ${plain === 1 ? "So this table can belong to a turn." : "For a turn it would have to be 1, so this table isn't a turn."}`],
      sense: plain === 1 ? "The even mixture works out too, because its two chances add to 1." : `If you send in 0.707 and 0.707, the chances add up to ${dec(total(table, Math.SQRT1_2, Math.SQRT1_2))} and not to 1.`,
      // The area of the figure with the two rows as sides, found with the angle between them.
      proof: () => { const v = Math.hypot(a, b) * Math.hypot(x, d) * Math.sin(Math.atan2(d, x) - Math.atan2(b, a)); return Math.abs(v - 1) < 0.01 ? 1 : v; },
    };
  }
  if (level === 2) {
    if (r.chance(0.6)) {
      const [x, y] = r.pick(PAIRS), t: Four = [c, s, s, c], up = c * x + s * y, down = s * x + c * y, value = 100 * (up * up + down * down), u = squared(up).x, v = squared(down).x;
      if (Math.abs(value - 100) < 7 || Math.abs(up) < 0.05 || Math.abs(down) < 0.05) return null;
      return either(r, "%", "Use the table to work out both amplitudes, square each one, and add.", {
        question: `${who} thinks that the rows ${rows(t)} describe a turn, because the squares add to 1 in every row and every column. Send in the electron with ${pair(x, y)}. What do its chances of up and down add up to, in percent?`,
        right: { value, why: `Up gets ${u} and down gets ${v}. Their squares are ${pct(up * up)} and ${pct(down * down)} percent, together ${num(value)}. For one electron it has to be 100, so this isn't a turn.` },
        wrong: [
          { value: 100, why: "You'd get 100 for an electron that's up, and for one that's down. This one is a mixture, and that's where the wrong sign shows.", mistake: "up-and-down-only", work: [`${held(dec(c))}² + ${held(dec(s))}² = 1, so always 100 percent`] },
          { value: 100 * Math.abs(up + down), why: "You added the amplitudes for the two beams. Those are two different ends, so you square each one by itself.", mistake: "amplitude-is-chance", work: [`${u} ${down < 0 ? "−" : "+"} ${v.replace("−", "")} = ${dec(up + down)}`] },
          { value: 100 * up * up, why: "That's only the chance of up.", mistake: "one-part-only", work: [`${held(u)}² is ${pct(up * up)} percent`] },
        ],
        solution: [`Up: ${dec(c)} × ${dec(x)} ${s < 0 ? "−" : "+"} ${dec(size)} × ${dec(y)} = ${u}.`, `Down: ${held(dec(s))} × ${dec(x)} + ${dec(c)} × ${dec(y)} = ${v}.`, `Squared and added: ${pct(up * up)} + ${pct(down * down)} makes ${num(value)} percent.`, `One electron has to come out with 100 percent, so this table isn't a turn. ${s < 0 ? "It has one minus sign too many." : "It's missing a minus sign."}`],
        sense: value > 100 ? "You'd get more than one electron out for each one you send in, so no turn can have this table." : "Part of the electron would have vanished, so no turn can have this table.",
        // The square of a sum, taken apart: 1 from the squares, and four times the product of all four numbers.
        proof: () => 100 * (1 + 4 * c * s * x * y),
      });
    }
    const say = (t: Four) => rows(t), missing: Four = r.chance(0.5) ? [s, c, c, s] : [c, s, s, c], sums: Four = [c, 1 - c, c - 1, c], flip = r.chance(0.5), right: Four = flip ? [s, c, -c, s] : good;
    return {
      question: "Here are four tables, each given by its first and second row. Which one can belong to a turn of the machine?",
      right: { text: say(right), value: say(right), why: `The squares in each row add to 1, and a d − b c is ${dec(right[0] * right[3], 2)} + ${dec(-right[1] * right[2], 2)} = 1.` },
      wrong: [
        { text: say(missing), value: say(missing), why: "The squares are right, but one sign is wrong. For an even mixture, the two chances wouldn't add to 1.", mistake: "up-and-down-only", work: ["The squares in all rows and columns add to 1, and that seemed enough"] },
        { text: say(sums), value: say(sums), why: `Here the sizes in a row add to 1. It's their squares that have to, and those add to ${dec(c * c + (1 - c) ** 2)}.`, mistake: "amplitude-is-chance", work: [`${dec(c)} + ${dec(1 - c)} = 1`] },
        { text: say([c, s, -s, -c]), value: say([c, s, -s, -c]), why: `The minus sign in the last corner is one too many. It makes a d − b c equal to ${dec(-c * c + s * s)}, not 1.`, mistake: "lost-sign" },
      ],
      solution: ["First test: the squares in each row have to add to 1.", "Second test: a d − b c has to be 1. That one catches a wrong sign.", `Only the rows ${say(right)} pass both.`, `To find the tilt, take the angle whose cosine is ${dec(right[0])} and double it.`],
      sense: "The first test only looks at electrons that are up or down. The second one takes care of all the mixtures.",
      proof: () => say([right, missing, sums, [c, s, -s, -c] as Four].find((t) => PAIRS.every(([x, y]) => Math.abs(total(t, x, y) - 1) < 0.01 && Math.abs(total(t, x, -y) - 1) < 0.01))!),
    };
  }
  const kind = r.int(0, 3);
  if (kind < 2) {
    const A = 5 * r.not(-14, 14, [0]), B = 5 * r.not(-14, 14, [0]), first = r.chance(0.5), value = first ? A - B : A + B;
    if (value === 0 || A === B || A === -B) return null;
    return {
      question: `You can make any turn from a swing β, a tilt θ and a swing γ. For one turn, the first row of the table has a = ${dec(c)}, turned by ${num(A)}°, and b = ${dec(size)}, turned by ${num(B)}°. How large is ${first ? "β, the first swing" : "γ, the last swing"}? (The angle of a is (β + γ)/2, and the angle of b is (γ − β)/2.)`,
      right: { text: `${num(value)}°`, value, why: first ? "Subtract the second angle from the first. γ/2 cancels and β/2 appears twice, which leaves β." : "Add the two angles. β/2 cancels and γ/2 appears twice, which leaves γ." },
      wrong: [
        { text: `${num(first ? A + B : A - B)}°`, value: first ? A + B : A - B, why: `That's ${first ? "γ" : "β"}, the other swing.`, mistake: "another-question", work: [`${num(A)}° ${(first ? B : -B) < 0 ? "−" : "+"} ${num(Math.abs(B))}° = ${num(first ? A + B : A - B)}°`] },
        { text: `${num(value / 2)}°`, value: value / 2, why: "The two angles are already made of halves, so you don't need to halve again.", mistake: "whole-angle", work: [`${num(value)}° / 2 = ${num(value / 2)}°`] },
        { text: `${num(2 * A)}°`, value: 2 * A, why: "Twice the angle of a is β + γ, both swings together.", mistake: "one-part-only", work: [`2 × ${held(`${num(A)}°`)} = ${num(2 * A)}°`] },
      ],
      solution: [`We have two unknown swings and two known angles: (β + γ)/2 = ${num(A)}° and (γ − β)/2 = ${num(B)}°.`, first ? `Subtract them: (β + γ)/2 − (γ − β)/2 = β. So β = ${num(A)}° ${B < 0 ? "+" : "−"} ${num(Math.abs(B))}° = ${num(value)}°.` : `Add them: (β + γ)/2 + (γ − β)/2 = γ. So γ = ${num(A)}° ${B < 0 ? "−" : "+"} ${num(Math.abs(B))}° = ${num(value)}°.`, `The tilt only depends on the size, since ${dec(c)} is the cosine of half of it.`],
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
    question: `You make two turns in a row. The first has a table with the rows ${rows(good)}, and the second has a table with the rows ${rows([e, f, -f, e])}. In the table for both together, what is the amplitude ${ask}?`,
    right: { text: dec(value), value, why: `There are two ways: ${dec(entry ? c : s)} and then ${dec(e)}, or ${dec(entry ? -s : c)} and then ${dec(f)}. ${dec(A, 4)} ${B < 0 ? "−" : "+"} ${dec(Math.abs(B), 4)} = ${dec(value)}.` },
    wrong: [
      { text: dec(A), value: A, why: "That's the way that's up in between. It can also be down in between.", mistake: "one-part-only", work: [`${held(dec(entry ? c : s))} × ${held(dec(e))} = ${dec(A)}`] },
      { text: dec(A - B), value: A - B, why: "You lost a sign. Being down in between brings in the second row of the first table, and that number has its own sign.", mistake: "lost-sign", work: [`${dec(A, 4)} ${B < 0 ? "+" : "−"} ${dec(Math.abs(B), 4)} = ${dec(A - B)}`] },
      { text: dec(value * value), value: value * value, why: "That's the chance. The table holds amplitudes.", mistake: "another-question", work: [`${held(dec(value))}² = ${dec(value * value)}`] },
    ],
    solution: [`Between the two turns, the electron can be up or down. So there are two ways from ${entry ? "up" : "down"} to up.`, `Up in between: ${held(dec(entry ? c : s))} from the first table, then ${held(dec(e))} from the second. That gives ${dec(A, 4)}.`, `Down in between: ${held(dec(entry ? -s : c))} from the first, then ${held(dec(f))} from the second. That gives ${dec(B, 4)}.`, `Both have the same start and the same end, so we add: ${dec(A, 4)} ${B < 0 ? "−" : "+"} ${dec(Math.abs(B), 4)} = ${dec(value)}.`],
    sense: `The new table is a turn too, because its a d − b c is 1 × 1 = 1.`,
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
    return either(r, "%", k === 1 ? "In how many ways can one be up and the other down? Each way has its own chance." : "Both of them have to do it. What do you do with two chances when both things have to happen?", {
      question: spinOne
        ? `An atom with spin one is in its upper state, +S. Think of it as two halves that are both up. A machine tilted by ${t}° sorts atoms like this into three beams. What percent go into the ${["lower", "middle", "upper"][k]} beam?`
        : `Two ${many} are side by side, both certain to be up, and they don't affect each other. You measure both along a line tilted by ${t}°.${given ? ` Each of them has a ${pct(p)} percent chance of coming out up there.` : ""} What's the chance, in percent, of finding ${what}?`,
      right: { value: 100 * share, why: k === 1 ? `One way has the chance ${P} × ${Q}. There are two ways, since either one could be the one that's up, and that makes ${pct(share)} percent.` : `Each has the chance ${k === 2 ? P : Q}, and both have to do it: ${k === 2 ? P : Q}² is ${pct(share)} percent.` },
      wrong: [
        k === 1 ? { value: 100 * p * q, why: "That's the chance that the first is up and the second is down. It can also happen the other way around.", mistake: "one-part-only", work: [`${P} × ${Q} is ${pct(p * q)} percent`] } : { value: 100 * (k === 2 ? p : q), why: `That's the chance for just one of them. Both have to come out ${k === 2 ? "up" : "down"}.`, mistake: "one-part-only", work: [`${k === 2 ? P : Q} is ${pct(k === 2 ? p : q)} percent`] },
        { value: 100 / 3, why: "There are three possible results, but they aren't equally likely. Work out each one from the two single chances.", mistake: "equal-shares", work: ["100 / 3 = 33.3 percent"] },
        ...(given ? [{ value: 100 * [2 * q, p + q, 2 * p][k], why: "You added two chances. When both things have to happen, you multiply them.", mistake: "chances-for-arrows", work: [`${k === 2 ? P : k === 1 ? P : Q} + ${k === 2 ? P : Q} = ${dec([2 * q, p + q, 2 * p][k], 4)}`] }] : [{ value: 100 * [(1 - w) ** 2, 2 * w * (1 - w), w * w][k], why: `You used the whole ${t}° for each half. A spin one half takes the cosine of ${num(t / 2)}°.`, mistake: "whole-angle", work: [`cos² ${t}° = ${dec(w, 4)}`, `That leads to ${pct([(1 - w) ** 2, 2 * w * (1 - w), w * w][k])} percent`] }]),
        { value: 100 * [p * p, p * p, q * q][k], why: `That's the chance of finding both ${["up", "up", "down"][k]}.`, mistake: "another-question", work: [`${[P, P, Q][k]}² is ${pct([p * p, p * p, q * q][k])} percent`] },
      ].filter((v) => v.value > 0.5 && v.value < 101),
      solution: [
        spinOne ? "Think of the atom as two halves with parallel spins. The upper beam gets the atoms where both stay up, the middle beam those with one up and one down, and the lower beam those with both down." : "They don't affect each other, so to get the chance of both results together, we multiply their chances.",
        `For one of them, up has ${given ? "" : `cos² ${num(t / 2)}° = `}${P} and down has ${Q}.`,
        k === 1 ? `First up and second down gives ${P} × ${Q}, and first down and second up gives the same again. ${spinOne ? "Both ways end up in the middle beam, so it gets twice that." : "You could look to see which way it was, so we add these two chances."}` : `Both ${k === 2 ? "up" : "down"}: ${k === 2 ? P : Q} × ${k === 2 ? P : Q}.`,
        `That makes ${pct(share)} percent.`,
      ],
      sense: `Check all three results: ${pct(p * p)}, ${pct(2 * p * q)} and ${pct(q * q)} percent add up to 100.`,
      // The table for spin one, or going through all the ways one by one.
      proof: () => 100 * (level === 2 ? [((1 - cos(t)) / 2) ** 2, sin(t) ** 2 / 2, ((1 + cos(t)) / 2) ** 2][k] : counted(2, k, seen)),
    });
  }
  const kind = r.int(0, 9), n = r.pick([3, 3, 4]), spin = n === 3 ? "3/2" : "2";
  if (kind < 5) {
    const k = r.int(1, n - 1), ways = choose(n, k), one = p ** k * q ** (n - k), share = ways * one;
    if (share < 0.02) return null;
    const list = `${Array(k).fill(P).join(" × ")} × ${Array(n - k).fill(Q).join(" × ")}`;
    return either(r, "%", `Every way with ${COUNT[k]} up has the same chance. How many ways like that are there?`, {
      question: `An atom with spin ${spin} acts like ${COUNT[n]} parallel halves. It's in its highest state, so all ${COUNT[n]} are up. A machine tilted by ${t}° sorts atoms like this into ${n + 1} beams. What percent go into the beam for exactly ${COUNT[k]} up?`,
      right: { value: 100 * share, why: `One way has the chance ${list}, which is ${num(Number((100 * one).toPrecision(4)))} percent. There are ${ways} ways, so that makes ${pct(share)} percent.` },
      wrong: [
        { value: 100 * one, why: `That's one particular way, with only the first ${k === 1 ? "one" : COUNT[k]} up. There are ${ways} ways to choose which.`, mistake: "one-part-only", work: [`${list} is ${num(Number((100 * one).toPrecision(4)))} percent`] },
        { value: 100 / (n + 1), why: `There are ${n + 1} beams, but they aren't equally strong.`, mistake: "equal-shares", work: [`100 / ${n + 1} = ${num(100 / (n + 1))} percent`] },
        { value: 100 * choose(n, k) * p ** (n - k) * q ** k, why: "You switched up and down.", mistake: "another-question", work: [`${ways} ways with ${COUNT[k]} down: ${pct(ways * p ** (n - k) * q ** k)} percent`] },
        { value: 100 * ways * cos(t) ** (2 * k) * sin(t) ** (2 * (n - k)), why: `You used the whole ${t}°. Each half takes the cosine of ${num(t / 2)}°.`, mistake: "whole-angle", work: [`cos² ${t}° = ${dec(cos(t) ** 2, 4)}`] },
      ].filter((v) => v.value > 0.5),
      solution: [`For one half, up has cos² ${num(t / 2)}° = ${P} and down has ${Q}.`, `One way with ${COUNT[k]} up: ${list} is ${num(Number((100 * one).toPrecision(4)))} percent.`, `Which of the ${COUNT[n]} are up? There are ${ways} ways to choose, all with the same chance, and this beam gets all of them.`, `${ways} × ${num(Number((100 * one).toPrecision(4)))} percent is ${pct(share)} percent.`],
      sense: `The two outer beams have only one way each, all up or all down. They get ${pct(p ** n)} and ${pct(q ** n)} percent.`,
      proof: () => 100 * counted(n, k, seen),
    });
  }
  if (kind < 8) {
    const m = r.pick([2, 2, 3]), all = p ** m, x = dec(all, 4);
    if (all < 0.02) return null;
    return either(r, "°", `Find the chance for a single one first. It's the ${m === 2 ? "square" : "cube"} root. Then find the tilt.`, {
      question: `${capital(COUNT[m])} ${many} are ${m === 2 ? "both" : "all"} certain to be up. Along a tilted line, the chance of finding ${m === 2 ? "both" : "all three"} up is ${pct(all)} percent. By how many degrees is the line tilted?`,
      right: { value: t, why: `The chance for a single one is the ${m === 2 ? "square" : "cube"} root of ${x}, which is ${P}. That's the squared cosine of ${num(t / 2)}°, so the tilt is ${t}°.` },
      wrong: [
        { value: 2 * degrees(Math.acos(Math.sqrt(all))), why: `You treated ${pct(all)} percent as the chance for a single one. It's the chance that ${m === 2 ? "both" : "all three"} are up.`, mistake: "one-part-only", work: [`cos² ${num(degrees(Math.acos(Math.sqrt(all))))}° = ${x}`, `2 × ${num(degrees(Math.acos(Math.sqrt(all))))}° = ${num(2 * degrees(Math.acos(Math.sqrt(all))))}°`] },
        { value: t / 2, why: `${num(t / 2)}° is half the tilt.`, mistake: "whole-angle", work: [`cos² ${num(t / 2)}° = ${P}`] },
        { value: 2 * degrees(Math.acos(p)), why: `${P} is the chance for one of them. The cosine is its square root, and you left out that step.`, mistake: "amplitude-is-chance", work: [`cos ${num(degrees(Math.acos(p)))}° = ${P}`, `2 × ${num(degrees(Math.acos(p)))}° = ${num(2 * degrees(Math.acos(p)))}°`] },
      ],
      solution: [`${m === 2 ? "Both" : "All three"} have to be up, so the single chances were multiplied: p ${m === 2 ? "× p" : "× p × p"} = ${x}.`, `That gives p = ${P} for a single one.`, `p is the squared cosine of half the tilt. Its square root is ${squared(cos(t / 2)).x}, which is the cosine of ${num(t / 2)}°.`, `The tilt is twice ${num(t / 2)}°, which is ${t}°.`],
      sense: `A single one would come out up ${pct(p)} percent of the time. It should be rarer for ${m === 2 ? "both of them" : "all three of them"} to do it, and it is.`,
      proof: () => solve((v) => agree(line(0), line(v)) ** m - all, 0, 180),
    });
  }
  const f = r.pick([20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120]), ups = r.int(0, n), value = (f / 2) * (2 * ups - n);
  if (value === 0) return null;
  return {
    question: `An atom with spin ${spin} acts like ${COUNT[n]} parallel halves. You swing the machine by ${f}° around the vertical. How far does the arrow turn for the state with ${ups === n ? "all" : `${COUNT[ups]} of the`} ${COUNT[n]} up? (The arrow of a half that's up turns ahead by half the swing, and the arrow of one that's down turns back by the same amount.)`,
    right: { text: `${num(value)}°`, value, why: `${ups} ${ups === 1 ? "time" : "times"} ${num(f / 2)}° ahead and ${n - ups} ${n - ups === 1 ? "time" : "times"} ${num(f / 2)}° back make ${num(value)}°.` },
    wrong: [
      { text: `${num((Math.sign(value) * f) / 2)}°`, value: (Math.sign(value) * f) / 2, why: `That's how far the arrow of a single half turns. All ${COUNT[n]} arrows turn, and you multiply them.`, mistake: "one-part-only", work: [`${f}° / 2 = ${num(f / 2)}°`] },
      { text: `${num(2 * value)}°`, value: 2 * value, why: "The arrow of each half only turns by half the swing, not the whole swing.", mistake: "whole-angle", work: [`${f}° for each: ${num(2 * value)}°`] },
      { text: `${num(-value)}°`, value: -value, why: `That's the wrong direction. Here ${ups > n - ups ? "there are more ups, and they turn ahead" : "there are more downs, and they turn back"}.`, mistake: "lost-sign" },
      { text: `${num((n * f) / 2)}°`, value: (n * f) / 2, why: "You let all of them turn ahead. The downs turn back.", mistake: "lost-sign", work: [`${n} × ${num(f / 2)}° = ${num((n * f) / 2)}°`] },
    ],
    solution: ["The amplitude for the whole atom is the product of the amplitudes of its halves, and when you multiply arrows, their angles add.", `Each up brings +${num(f / 2)}°, and each down brings −${num(f / 2)}°.`, `${ups} ${ups === 1 ? "up" : "ups"} and ${n - ups} ${n - ups === 1 ? "down" : "downs"}: ${num(ups * (f / 2))}° − ${num((n - ups) * (f / 2))}° = ${num(value)}°.`],
    sense: `Along the vertical, this state has ${num(ups - n / 2)} ħ of spin, and ${num(ups - n / 2)} × ${f}° is the same angle.`,
    proof: () => { let z: C = [1, 0], sum = 0, last = 0; for (let i = 0; i < n; i++) for (let j = 0; j < 100; j++) { z = times(z, turned(((i < ups ? 1 : -1) * f) / 200)); let now = degrees(Math.atan2(z[1], z[0])); while (now - last > 180) now -= 360; while (now - last < -180) now += 360; sum += now - last; last = now; } return sum; },
  };
};

const ideas: Idea[] = [
  {
    id: "two-answers", name: "One question, two answers", concept: true,
    spot: "You're asked what a sorting machine will find, whether there's anything between up and down, or what's left of an earlier result.",
    teach: [
      "Imagine a strict clerk with a form that only has two boxes, yes and no. Whatever you say, the clerk checks one of them, because the form has no box for “a little.” A sorting machine works like that. It asks, “Up or down along my line?” and an electron always gives one full answer.",
      "For one line, the answer is settled ahead of time. An electron that came out up along the vertical will come out up along the vertical again, today and tomorrow. If you ask about any other line, there's no settled answer, only chances, and they depend on the angle between the two lines.",
      "The answer also changes the electron. If it comes out right in a machine on its side, it's a “right” electron from then on, and the old up is gone. So look at the last machine that let it through, and forget the ones before that.",
      "And don't think of an electron that's half up and half down as a pile of ups and downs. A pile like that is uncertain along every line, but a single electron always has one line along which its answer is certain.",
    ],
    see: {
      demo: { plot: "spinhalf" },
      guess: "The first machine only lets ups through. Set the angle to 90 degrees. If you look at an arrow from the end, you can't see any of its length. Will the readout show nothing too? Then try 180 degrees.",
      saw: "At 90 degrees you get 50 percent up and 50 percent down, and there's no entry for “nothing.” At 180 degrees it's 0 and 100. That's a sure answer again, because this machine asks about the same line, only upside down.",
    },
    plan: [
      "Which line is the electron certain to be up along? Look at the last machine whose beam went on.",
      "Which line does the next machine ask about?",
      "If it's the same line, the answer is certain. If it's another line, there are two answers, each with a chance.",
      "Were two ways joined again? If nothing recorded the way, it's as if nothing happened.",
    ],
    say: {
      ask: "Your friend says, “An electron that points sideways has no up or down, so an upright machine should leave it alone.” What do you say?",
      points: ["A machine only has two answers along its line", "Sideways means that both have the same chance", "Each single electron gives one full answer", "Afterward it's up or down, and no longer sideways"],
      model: "An upright machine only has two answers, up and down, and there's no beam in the middle. For a sideways electron both have the same chance. So one electron goes all the way up, the next might go all the way down, and nobody can say which it will be. And once it has come out up, it's an up. It isn't pointing sideways anymore.",
    },
    step: "One question, two answers",
    before: { lesson: "spin-one", what: "what a sorting machine does, and why a filter gives a new state" },
    make: fromCases(ANSWERS),
  },
  {
    id: "half-angle", name: "The chance goes with half the tilt",
    spot: "An electron is certain to be up along one line, and you measure it along another. You have the angle and want the chance, or the other way around, or there are filters in a row.",
    teach: [
      "Picture two pointers connected by gears. One is the machine in the room, and the other is the state, drawn on paper. When the first one turns 60 degrees, the second turns 30. When the first is upside down at 180, the second has only reached 90, at a right angle to where it started.",
      "Why half? In an upside-down machine an up is certain to come out down, so none of the old state can be left. On paper, that means a right angle. So the state goes steadily from 0 to 90 while the machine goes from 0 to 180, and that's half as fast.",
      "The amplitude is how far the turned pointer still reaches along its old line. That's the cosine, and the chance is its square. For a tilt of 60 degrees, half is 30, the cosine is 0.866, and the square is 0.75. For 120 degrees, cos 60° is 0.5, and squared that's 0.25.",
      "With several filters, use the rule at each one, always starting from the line of the filter before. Each filter takes its share of what's left, so you multiply the shares.",
    ],
    see: {
      demo: { plot: "spinhalf" },
      guess: "At 0 degrees they all come out up, and at 90 degrees half of them do. What do you expect at 45 degrees, right in the middle? Write down your guess, then set the slider. Do the same for 135 degrees.",
      saw: "At 45 degrees it's 85 percent, not 75. At 135 degrees it's 15 percent, not 25. The curve is flat at both ends and steep in the middle, and that's why you lose so little in many small steps.",
    },
    plan: [
      "Find the line along which the electron is certain to be up, and the angle from there to the new line.",
      "Cut that angle in half.",
      "Take the cosine for the same answer or the sine for the opposite one, then square it.",
      "For filters in a row, do this at each one and multiply the shares.",
      "Check that you get more than half when the angle is less than 90 degrees.",
    ],
    say: {
      ask: "Why does the rule for the electron have half the angle in it, when the rule for polarized light has the whole angle?",
      points: ["The chance is zero when two states rule each other out", "Vertical and horizontal light rule each other out, and they're 90 degrees apart", "Up and down rule each other out, and they're 180 degrees apart", "On the way there, the state always turns through 90 degrees"],
      model: "In both cases the state turns by 90 degrees to get to its opposite, and on the way there the squared cosine goes from 1 to 0. For light, the opposite of vertical is horizontal, and that's 90 degrees away in the room too. For the electron, the opposite of up is down, which is 180 degrees away. So its state only turns half as far as the machine.",
    },
    step: "Half angles",
    before: { lesson: "polarization", what: "what a turned filter lets through, and why it's the square of a cosine" },
    make: halfAngle,
  },
  {
    id: "add-then-square", name: "Two ways into one beam",
    spot: "You have two amplitudes, C₊ and C₋, and a tilted machine. Or two ways lead into the same beam.",
    teach: [
      "Think of a bank account that gets two payments, one from Up and one from Down. A payment can be negative. What matters at the end is the balance, so +0.5 and −0.4 leave you with 0.1. You'd never square the two payments and add the squares.",
      "The table for a tilt tells you how big each payment is. The beam “up” gets cos(θ/2) × C₊ from Up and sin(θ/2) × C₋ from Down. The beam “down” gets −sin(θ/2) × C₊ and cos(θ/2) × C₋. Add first, then square the balance, and you have the chance.",
      "Try it with 0.6 and 0.8 at 90 degrees, where the cosine and the sine are both 0.707. Up gets 0.424 + 0.566 = 0.99, which squares to 98 percent. Down gets −0.424 + 0.566 = 0.142, which squares to 2 percent. Together that's 100. If you'd added chances, you would have gotten 50 and 50.",
      "There's one exception. If anything in the world shows which it was before, up or down, then there are two separate accounts. In that case you square each payment and add the chances.",
    ],
    see: {
      demo: { plot: "halfamp" },
      guess: "Read off the two amplitudes at a tilt of 60 degrees. Now imagine tilting by 60 degrees twice, with nothing recorded in between. To end as up, the electron can stay up twice, or go down and come back. Will the way through down add something, or take something away?",
      saw: "At 60 degrees the curves show 0.87 for up and −0.5 for down. Staying up twice gives 0.75, going down and back gives −0.25, and together that's 0.5, just what the curve shows at 120 degrees. The second way took something away, and adding chances could never do that.",
    },
    plan: [
      "Cut the tilt in half and write down its cosine and sine.",
      "Write down the line of the table for the beam you want, with its signs.",
      "Multiply along each way.",
      "With no record, add and then square. With a record, square each one and then add.",
      "Do the other beam too, and check that the two chances add to 1.",
    ],
    say: {
      ask: "An electron has 0.6 for up and 0.8 for down. Why is it wrong to say that it's up with 36 percent and down with 64 percent, and keep calculating from there?",
      points: ["The percentages are right for an upright machine", "In another machine, both amplitudes lead into the same beam", "There they add with their signs, and can help each other or cancel", "If you square too soon, you lose the signs"],
      model: "Those percentages are right if you measure upright. But in a tilted machine, both amplitudes lead into the same beam, and there they add with their signs, like payments into an account. They can help each other or cancel. If I square first, the signs are gone and I get the counts for a shuffled mix, which isn't what the experiment finds.",
    },
    step: "Work one through",
    before: { lesson: "amplitudes", what: "the two rules: multiply along a way, add over the ways, and square at the end" },
    make: addThenSquare,
  },
  {
    id: "any-direction", name: "Two arrows, one direction",
    spot: "You need to find the direction that two amplitudes describe, or something turns around the vertical, or there's an angle between the two amplitudes.",
    teach: [
      "Imagine a clock with no numbers that hangs crooked on the wall. You can't tell how far the whole clock is turned, but you can still see how long the hands are and what angle they make with each other. An electron's two amplitudes are like that pair of hands.",
      "The lengths tell you how far the electron leans, because the length for up is the cosine of half the tilt. With 0.5 and 0.866, half the tilt is 60 degrees, so the electron points 120 degrees away from straight up, a little below the horizontal.",
      "The angle between the hands tells you which way it leans. With no angle, it leans toward x. A quarter turn, the factor i, means toward y, and half a turn, a minus sign, means away from x.",
      "When you swing the machine around the vertical, one hand moves ahead by half the angle of the swing and the other moves back by half. Their lengths don't change, so neither does any chance of up or down. But the angle between them changes by the whole swing, and you notice that when you ask about a sideways line. There you add the two hands, and the angle between them decides how much is left.",
    ],
    see: {
      demo: { plot: "tiltfield" },
      guess: "Here a magnetic field turns the spin of an electron that starts as up. The slider sets the angle between the field and up, and at 90 degrees the field lies sideways. What will happen if you set the angle to 0, so that the electron points along the field?",
      saw: "At 90 degrees the electron goes from up to down and back, once around in 35.7 billionths of a second. At 0 degrees nothing seems to happen, and the electron stays up. The field is still turning the spin, but around the electron's own line. Only the two arrows move, and this graph doesn't show them.",
    },
    plan: [
      "Are you asked for the chance of up or down? Then you only need the two sizes.",
      "For the tilt, the size for up is the cosine of half of it, so double the angle you find.",
      "For the side, take the angle from the arrow of up to the arrow of down, counting from x toward y.",
      "A swing only changes the angle between the arrows, by the angle of the swing.",
      "For a sideways or tilted line, add the two arrows with the angle between them, then square.",
    ],
    say: {
      ask: "Three electrons point along x, along y, and opposite to x. An upright machine finds half ups for all three. What's different about their amplitudes?",
      points: ["Both sizes are 0.707 in all three", "The angle between the two arrows is different: 0, 90 and 180 degrees", "That angle is the direction in the horizontal plane", "It shows in a machine lying on its side, because there the arrows are added"],
      model: "The sizes are the same, 0.707 and 0.707, so an upright machine can't tell them apart. What's different is the angle between the two arrows. It's zero along x, a quarter turn along y and half a turn opposite to x. An upright machine squares each arrow by itself, so it never sees that angle. A machine on its side adds them, and then the angle makes all the difference.",
    },
    step: "Every state points somewhere",
    before: { lesson: "algebra", what: "what e^(iφ) is: an arrow of length 1, turned by the angle φ" },
    make: anyDirection,
  },
  {
    id: "full-turn", name: "Once around gives a minus sign",
    spot: "Something turns by 360 degrees or more, two halves of a beam meet, or two identical particles trade places.",
    teach: [
      "Take two gears, a small one with 20 teeth and a large one with 40, and paint a mark at the top of each. Turn the small one once around. Its mark is on top again, but the mark on the large one is at the bottom. Only after the small one has gone around twice are both marks back on top.",
      "The small gear is the machine, or the spin in the room. The large one is the arrow of the amplitude. After 360 degrees everything you can see is back, but the arrow points backward, so the amplitude has been multiplied by −1. After 720 degrees both are back.",
      "Can you ever see the large gear? Not by itself, because a chance is a square. But split a beam, turn one half and join the two again. Now an arrow of ½ meets an arrow of −½, nothing is left, and a bright counter goes dark. At 180 degrees the arrows are at a right angle, and the counter shows one half.",
      "The same half angles decide what happens when two electrons trade places. Each spin adds a quarter turn of its arrow. Together that's i × i = −1. If the pair looks the same afterward and we assume its amplitude is the same too, the swap has to bring another minus sign. So electrons subtract.",
    ],
    see: {
      demo: { plot: "fullturn" },
      guess: "Set the neutrons that keep step to 60 percent. Without any turn, the counter gets 80 percent. How many will it get at 360 degrees, when all the spins point the way they did at the start?",
      saw: "Only 20 percent, the lowest count on the whole curve. At 720 degrees it's 80 again. If a full turn changed nothing, you'd get the same count at 360 degrees as at 0, but the curve needs twice as long.",
    },
    plan: [
      "Find the whole angle of the turn, counting all the turns together.",
      "Cut it in half. That's how far the arrow has gone.",
      "Leave out whole turns of the arrow. If half a turn is left over, that's a minus sign.",
      "Is there another arrow to compare it with? If so, add the two and square. If not, nobody can see the sign.",
    ],
    say: {
      ask: "If an electron looks exactly the same after a full turn, how can anybody claim that something has changed?",
      points: ["You can't see the sign on its own, because the chance is a square", "You turn one half of a split beam and not the other", "Where they meet, the arrows are added", "At 360 degrees they cancel, and at 720 degrees they help each other again"],
      model: "If you only look at that one electron, you can't. The chance is a square, and squaring hides a minus sign. But you can split a beam of neutrons, turn the spins in one half once around and bring the halves back together, so that the arrows add. If nothing had changed, the counter would be bright. It's dark, because one arrow has a minus sign. After two full turns it's bright again.",
    },
    step: "Around once is not enough",
    before: { lesson: "quantum-behavior", what: "how two ways to one place add as arrows and can cancel" },
    make: fullTurn,
  },
  {
    id: "in-a-row", name: "Turns in a row",
    spot: "Two or more turns follow each other, around different lines, and you want to know where it ends up. Or somebody changes the order of the turns.",
    teach: [
      "Stand in an open field, facing north. “Walk ten steps, then make a quarter turn to the right” and “make a quarter turn to the right, then walk ten steps” are the same two instructions. But one leaves you ten steps to the north, and the other leaves you ten steps to the east. What you do first changes what the second instruction does.",
      "Turns work the same way. Follow the line along which the electron is up. A turn around y takes up over to x. A turn around the vertical takes x over to y, but it leaves up alone, because up lies on the axis. So “first y, then z” ends along y, and “first z, then y” ends along x.",
      "You build the table for several turns one step at a time, too. Multiply along each way, and add over the ways in between. When you multiply arrows, their angles add. That's why the swings before and after a tilt end up as sums and differences of their half angles.",
      "To undo a row of turns, start by turning back the last one, and then the one before it.",
    ],
    plan: [
      "Write down where the electron points at the start.",
      "Take only the first turn. If the electron's line lies on the axis, it stays. If not, carry it around the axis.",
      "Write down the new line, and only then take the next turn.",
      "At the end, find the angle to the machine's line. The chance is the squared cosine of half of it.",
    ],
    say: {
      ask: "An electron is up. Why does a quarter turn around the vertical do nothing you can see at first, but a lot if you do it after a quarter turn around y?",
      points: ["Up lies on the axis of this turn, so the direction stays", "After the turn around y, the electron points along x", "x doesn't lie on the vertical axis, so the turn takes it to y", "The order decides what the second turn acts on"],
      model: "At first the electron points right along the axis of the turn, like a pencil you roll between your fingers. Its direction stays, and only its arrow turns. After a quarter turn around y it points along x, at a right angle to that axis, so now the same turn swings it around to y. The turn is the same both times, but the electron it acts on isn't.",
    },
    step: "Any turn at all",
    before: { lesson: "spin-one", what: "how to multiply the tables of two steps, and why the order matters" },
    make: inARow,
  },
  {
    id: "sound-table", name: "Is this table a turn?",
    spot: "You have four numbers in two rows. One is missing, or you need to test the table, or you want to find the turn behind it.",
    teach: [
      "Say a mail room gets 100 letters and has two bins. Whatever the letters are, there have to be 100 in the bins at the end. A table that turns C₊ and C₋ into new amplitudes makes the same promise. Whatever electron you send in, the chances that come out add to 1.",
      "First we test it with an electron that's up. It comes out with the two numbers in the first column, so their squares have to add to 1. An electron that's down does the same with the second column. That's easy to check, but it isn't enough.",
      "Next we test the mixtures. Take the rows 0.8, 0.6 and 0.6, 0.8, and send in 0.707 and 0.707. Up gets 0.99 and down gets 0.99, which is nearly two electrons out of one. If you put −0.6 in the lower left corner, down gets 0.141, and the squares are 0.98 and 0.02.",
      "There's a shortcut: a d − b c, one pair of corners multiplied, minus the other pair. The good table gives 0.64 + 0.36 = 1, and the bad one gives 0.64 − 0.36 = 0.28. Because of how we chose the common angle, every turn has 1. For two turns in a row you multiply the two numbers, and 1 × 1 is 1 again.",
    ],
    see: {
      demo: { plot: "halfamp" },
      guess: "These two curves are the first column of the table for a tilt, up to up and up to down. Set the tilt to 120 degrees, where up reads 0.5. Before you look at the other curve, how large does it have to be for the two squares to add to 1?",
      saw: "Its size is 0.87, since 0.25 and 0.75 make 1. The curve is below zero there, at −0.87. The table for a tilt has the same size again in the upper right corner, but with a plus. That one difference in sign is why a d − b c comes out as 0.25 + 0.75 = 1.",
    },
    plan: [
      "Square the numbers in each row and each column. The sums have to be 1.",
      "Work out a d − b c, with all the signs. It has to be 1.",
      "If it isn't, send in 0.707 and 0.707 and see what goes wrong.",
      "To find the turn behind the table, use the size of a for the cosine of half the tilt, and the angles of a and b for the swings.",
    ],
    say: {
      ask: "Somebody shows you a table where the squares add to 1 in every row and every column. Why isn't that enough to make it a turn?",
      points: ["It only tests electrons that are purely up or purely down", "Most electrons are mixtures, and there the products of the numbers count too", "With a wrong sign, those products don't cancel", "a d − b c = 1 catches it"],
      model: "Those sums only test two kinds of electrons, pure ups and pure downs. For a mixture I add two amplitudes before I square, so I also get products of the numbers in the table. They have to cancel between the two beams, and that takes a minus sign in the right place. Without it, the chances add up to too much or too little. So I also work out a d − b c, which has to be 1.",
    },
    step: "Two debts paid",
    before: { lesson: "spin-one", what: "how to read, test and multiply tables of amplitudes" },
    make: soundTable,
  },
  {
    id: "two-halves", name: "Two halves make a one",
    spot: "Two or more spins one half are side by side, pointing the same way, or you take an atom with higher spin apart into halves.",
    teach: [
      "Take two bent coins that come up heads 3 times out of 4, and toss both. You get two heads in 0.75 × 0.75 of the tosses, or 56 percent, and two tails in 0.25 × 0.25, or about 6 percent. What about one of each? Either coin could be the one that shows heads, so that's twice 0.75 × 0.25, or 38 percent.",
      "Two electrons that are both up are like that pair of coins. In a machine tilted by 60 degrees, each has a 0.75 chance to stay up. So there are three possible results, with 56, 38 and 6 percent.",
      "A spin one has three beams, and if you look up its chances at 60 degrees, you find the same three numbers. So you can build a spin one out of two halves with parallel spins. Three parallel halves have four possible results, and they make spin 3/2.",
      "The arrows agree as well. When you swing the machine, each half turns its arrow by half the angle. Multiply the two and you get the whole angle, and that's why a spin one is back after a single full turn.",
    ],
    see: {
      demo: { plot: "spinone" },
      guess: "This graph is for a spin one that starts in its upper state. Think of it as two halves, both up, and tilt by 90 degrees, so that each half has a 50 percent chance to be up. How strong will the three beams be? Will they be equal?",
      saw: "You get 25, 50 and 25 percent. The middle beam is twice as strong, because there are two ways to get there. At 60 degrees it's 56, 38 and 6 percent, just like the two bent coins.",
    },
    plan: [
      "Find the chance p for a single half to be up, the squared cosine of half the tilt. The chance of down is 1 − p.",
      "Multiply to get the chance for one particular way, such as first up, second down.",
      "Count the ways that give the same result, and add them up.",
      "Check that the chances for all the beams add to 1.",
    ],
    say: {
      ask: "Why does the middle beam of a spin one get half of the atoms at 90 degrees, and not a third?",
      points: ["A spin one acts like two parallel halves", "At 90 degrees, each half is equally likely to be up or down", "The middle beam means one up and one down, and that can happen in two ways", "Each of the outer beams has only one way"],
      model: "Think of the atom as two halves that both start up. At 90 degrees each one is up or down with even odds, so there are four equally likely results: up up, up down, down up and down down. The middle beam gets two of those four, and each outer beam gets one. That makes a half in the middle and a quarter on each side.",
    },
    step: "Two halves make a one",
    before: { lesson: "probability", what: "why you multiply chances for two things together, and add them over different ways" },
    make: twoHalves,
  },
];

export const coach: LessonCoach = {
  lesson: "spin-half", mistakes, ideas,
  questions: {
    // An electron is “up”. You measure it sideways, at 90 degrees.
    pznidr: {
      idea: "two-answers", level: 1, options: [{ mistake: "ready-answer", work: ["An arrow that points up has no sideways part, so zero"] }, null, { mistake: "ready-answer", work: ["It leans over to one side, always the same one"] }],
      solution: ["The machine lies on its side, but it still asks its one question: this way or that way along my line? There's no third answer.", "So the electron comes out left or right, and each time you get a full answer.", "Which one? Up is 90° away from left and 90° away from right. Nothing prefers one side, so each gets half.", "The rule agrees: half of 90° is 45°, cos 45° = 0.707, and squared that's 0.5."],
      sense: "Afterward it's a left or a right electron. Ask it about up again, and you get half and half once more.",
    },
    // Suppose g were equal to the tilt itself.
    "1v1967g": {
      idea: "half-angle", level: 2, options: [null, { mistake: "another-question", work: ["Upside down, so an up must be a down"] }, { mistake: "equal-shares", work: ["A turned machine can't know, so half and half"] }],
      solution: ["Go along with the question, and let the amplitude to stay up be the cosine of the whole tilt.", "At 180° that's cos 180° = −1.", "The chance is the square, 1, so this rule says the electron is certain to be up.", "But the up of an upside-down machine is our down, so the electron really has to come out down. The rule with g = θ is wrong.", "With g = θ/2 we get cos 90° = 0, which is right."],
      sense: "One fact you're sure of is enough to throw out a wrong rule, so it pays to test a rule at the extremes.",
    },
    // At 60 degrees, cos 30° = 0.866.
    "1c1s46m": {
      idea: "half-angle", level: 1,
      typed: [
        { value: 25, why: "You used the whole 60°, but the states are only 30° apart. Or you gave the chance of down, which is also 25 percent.", mistake: "whole-angle", work: ["cos 60° = 0.5", "0.5² = 0.25, so 25 percent"] },
        { value: 86.6, why: "0.866 is the amplitude. To get the chance, square it.", mistake: "amplitude-is-chance", work: ["cos 30° = 0.866, so 86.6 percent"] },
        { value: 66.7, why: "You let the chance fall evenly, by a third for 60 of the 180 degrees. It starts out flat, so it falls less than that.", mistake: "evenly", work: ["1 − 60 / 180 = 0.667"] },
        { value: 50, why: "There are two possible answers, but they aren't equally likely. You only get half and half at 90°.", mistake: "equal-shares" },
      ],
      solution: ["The machine is tilted by 60°, and the state turns half as far, 30°.", "The amplitude to stay up is cos 30° = 0.866.", "The chance is its square: 0.866 × 0.866 = 0.75, or 75 percent."],
      sense: "A line at 60° is closer to up than to down, so it should be more than half. The other 25 percent come out down.",
    },
    // Four filters, each one 45° farther.
    bbbc2w: {
      idea: "half-angle", level: 2,
      typed: [
        { value: 85.4, why: "That's the share that gets through the first filter. The other three take their share too.", mistake: "one-part-only", work: ["cos² 22.5° = 0.854"] },
        { value: 41.6, why: "You took away the same amount at each filter. But each one only takes a share of what's left, and there's less left every time.", mistake: "evenly", work: ["Lost at each filter: 14.6 percent", "100 − 4 × 14.6 = 41.6 percent"] },
        { value: 6.25, why: "You put the whole 45° into the cosine. The states are only 22.5° apart.", mistake: "whole-angle", work: ["cos² 45° = 0.5", "0.5 × 0.5 × 0.5 × 0.5 = 0.0625"] },
        { value: 0, why: "That would be right with only the last filter. But each filter gives the electron a new state, and that's all the next one sees.", mistake: "remembers-start", work: ["The last one is at 180°, and cos² 90° = 0"] },
      ],
      solution: ["The first filter is 45° away from up, so the share cos² 22.5° = 0.854 gets through.", "Whatever gets through is up along that filter's line, and the start is forgotten. The second filter is 45° away from there, so again 0.854 gets through, and so on.", "We multiply the shares: 0.854 × 0.854 = 0.729, and 0.729 × 0.729 = 0.532.", "About 53 percent get through all four, and they come out as downs."],
      sense: "Without the three filters in between, nothing would get through. Asking a question can change the thing you ask about.",
    },
    // C₊ = 0.6 and C₋ = 0.8, tilted by 90°.
    "1pp7u9y": {
      idea: "add-then-square", level: 2,
      typed: [
        { value: 50, why: "You squared too soon and added two chances. Nothing records whether it was up or down before, so the amplitudes add first.", mistake: "chances-for-arrows", work: ["0.36 × 0.5 + 0.64 × 0.5 = 0.5"] },
        { value: 2, why: "You lost a sign. In the line of the table for up, both terms have a plus. With a minus you get the chance of down.", mistake: "lost-sign", work: ["0.566 − 0.424 = 0.142", "0.142² = 0.02"] },
        { value: 18, why: "That's only the way through up. The way through down leads into the same beam.", mistake: "one-part-only", work: ["0.6 × 0.707 = 0.424", "0.424² = 0.18"] },
        { value: 64, why: "You put the whole 90° into the table. It needs half of that. With 90° in the table, up and down just trade places.", mistake: "whole-angle", work: ["cos 90° = 0 and sin 90° = 1", "0 × 0.6 + 1 × 0.8 = 0.8, and 0.8² = 0.64"] },
      ],
      solution: ["Half the tilt is 45°, where the cosine and the sine are both 0.707.", "By way of up: 0.6 × 0.707 = 0.424. By way of down: 0.8 × 0.707 = 0.566.", "Both lead into the same beam and nothing records the way, so we add: 0.424 + 0.566 = 0.99.", "Squaring comes last: 0.99² = 0.98, or 98 percent.", "Check with the other beam: −0.424 + 0.566 = 0.142, which squares to 0.02. Together that's 1."],
      sense: "Half the tilt of this electron is 53.1°, so it's up along a line at 106.3°. That's only 16° away from the machine's line, so nearly all of them should come out up.",
    },
    // The machine is turned by 40° about the vertical, without tilting it.
    "1qs89h7": {
      idea: "any-direction", level: 1, options: [{ mistake: "wrong-turn", work: ["cos² 20° = 0.883"] }, { mistake: "equal-shares", work: ["The machine was turned, so nobody knows anymore"] }, null],
      solution: ["First ask where the machine's up points now. It still points straight up, because turning the machine on the spot didn't move it.", "So it asks the same question as before, and the electron has a sure answer to that one.", "What did change is the arrow of the amplitude. It turned by 20°, half of 40°, but its length is still 1.", "The chance is the square of the length: 1, or 100 percent."],
      sense: "Turn a bathroom scale to face another wall, and it shows the same weight, because it still asks about down.",
    },
    // How do we know that a full turn changes the sign?
    zphl2b: {
      idea: "full-turn", level: 2, options: [null, { mistake: "amplitude-is-chance", work: ["The amplitude is −1 now, so you should be able to see it"] }, { mistake: "hidden-means-nothing", work: ["No chance has changed, so the sign is only a way of writing"] }],
      solution: ["What we can count follows a square, and (−1)² is 1. So nobody will ever see the sign on a single electron.", "But when two arrows meet, they're added before they're squared. So give the turned one a partner that wasn't turned.", "Split a beam of neutrons, turn the spins in one half by 360°, and join the halves again. ½ − ½ = 0, and the bright counter goes dark.", "If the sign were only a convention, the counter wouldn't care."],
      sense: "It's like two pendulums swinging in opposite directions. Each one alone looks like any other pendulum, but side by side you see the difference right away.",
    },
    // C₊ = 0.8 and C₋ = 0.6. How far is its direction tilted?
    x36ucm: {
      idea: "any-direction", level: 2,
      typed: [
        { value: 36.9, why: "36.9° is half the tilt, the angle between the states. In the room, the line leans twice as far.", mistake: "whole-angle", work: ["cos 36.9° = 0.8, so 36.9°"] },
        { value: 106.3, why: "You took the 0.6 for down as a cosine. That gives you how far the line is from pointing straight down.", mistake: "another-question", work: ["cos 53.1° = 0.6", "2 × 53.1° = 106.3°"] },
        { value: 18.45, why: "You cut the 36.9° in half again. It's already half the tilt, so you need to double it.", mistake: "whole-angle", work: ["36.9° / 2 = 18.45°"] },
      ],
      solution: ["When an electron is up along a line with the tilt θ, C₊ has the size cos(θ/2).", "0.8 is the cosine of 36.9°, so half the tilt is 36.9°.", "The tilt is twice that, 73.8°.", "Check with the other amplitude: sin 36.9° = 0.6, and that's C₋."],
      sense: "Up has 64 percent, a little more than half. So the line should lean by a little less than 90°, and it does.",
    },
    // Two quarter turns, about z and about y, in two orders.
    "1dnir33": {
      idea: "in-a-row", level: 2, options: [{ mistake: "order-free", work: ["90° and 90°, whichever comes first"] }, null, { mistake: "hidden-means-nothing", work: ["Along the vertical both plans give half and half, so nothing can tell them apart"] }],
      solution: ["In plan 1 the electron is up, and up lies on the axis z. So the first turn doesn't change its direction. Then the turn around y takes up to x, and it ends along x.", "In plan 2 the turn around y takes up to x right away. Now it's at a right angle to the axis z, so the turn around z takes x on to y, and it ends along y.", "Measure along x. After plan 1, every electron comes out up there. After plan 2 it's 90° away, so only half do.", "So the two orders end in different states, and one machine is enough to show it."],
      sense: "A book on the table does the same thing. If you do two quarter turns around different lines in the other order, it ends up lying a different way.",
    },
    // The table 0.8, 0.6 and 0.6, 0.8.
    "10z6lfz": {
      idea: "sound-table", level: 2, options: [{ mistake: "up-and-down-only", work: ["0.64 + 0.36 = 1 in every row and column"] }, null, { mistake: "wrong-turn", work: ["A turn around the vertical has e^(iφ/2) in it, so every turn must"] }],
      solution: ["The squares in the rows and columns add to 1. But that only tests electrons that are purely up or purely down.", "Now try a mixture, 0.707 and 0.707. Up gets 0.566 + 0.424 = 0.99, and down gets 0.424 + 0.566 = 0.99.", "Squared, each one has 0.98, and together that's 1.96. Nearly two electrons would come out for each one that goes in, and that can't happen.", "The shortcut shows it too: a d − b c = 0.64 − 0.36 = 0.28, and it should be 1.", "With −0.6 in the lower left corner you get 0.64 + 0.36 = 1. That's a tilt of about 74°."],
      sense: "A tilt toward x doesn't need an i. What it can't do without is its one minus sign.",
    },
    // Two electrons are both up, measured at 90°. One up and one down?
    "1pws3p6": {
      idea: "two-halves", level: 2,
      typed: [
        { value: 25, why: "That's the chance that the first is up and the second is down. It can also happen the other way around.", mistake: "one-part-only", work: ["0.5 × 0.5 = 0.25"] },
        { value: 33.3, why: "There are three possible results, but they aren't equally likely. You can get one up and one down in two ways, and each of the others in only one.", mistake: "equal-shares", work: ["100 / 3 = 33.3"] },
        { value: 100, why: "You added the two chances. When two things both have to happen, you multiply them.", mistake: "chances-for-arrows", work: ["0.5 + 0.5 = 1"] },
        { value: 0, why: "You used the whole 90° for each electron. Its cosine is 0, so both would be certain to be down. The cosine needs 45°.", mistake: "whole-angle", work: ["cos² 90° = 0, so both down"] },
      ],
      solution: ["For each electron, half the tilt is 45°, so up has cos² 45° = 0.5 and down has sin² 45° = 0.5.", "First up and second down: 0.5 × 0.5 = 0.25.", "First down and second up: another 0.25.", "You could look to see which one is up, so the chances add: 0.5, or 50 percent."],
      sense: "Both up and both down have 25 percent each, and 25 + 50 + 25 = 100. Those are the three beams of a spin one at 90°.",
    },
  },
};
