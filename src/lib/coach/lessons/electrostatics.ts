/** The coach for "Charges at rest". See README.md in the folder above. */
import { area, fromCases, moving, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, G_EARTH as g, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "grows-evenly", habit: "scaling", name: "Let it change evenly",
    thinking: "You let one thing grow or shrink in step with another: twice as far, half as strong, or four times the charge, four times the distance. Prices and travel times behave like that, so it feels like the natural way.",
    why: [
      "Read a page by the light of one candle, a meter away. At two meters you need four candles for the same brightness, not two. What spreads out in space gets thin with the square of the distance, and the push of a charge does the same.",
      "In numbers: a push of 8 at 1 m is 2 at 2 m, and half a unit at 4 m. It never goes 8, 4, 2.",
    ],
    fix: "Say the power before you scale. For the push and the field the distance counts twice. Going backward, from the push to the distance, you need a square root.",
    always: "Twice as far means four times weaker for a push.",
  },
  {
    id: "field-or-potential", habit: "names", name: "Mixed up field and potential",
    thinking: "The two rules look almost alike, k q / r² for the field and k q / r for the potential, and both belong to the same charge. So it is easy to reach for the wrong one.",
    why: [
      "The units keep them apart. The potential is in volts. The field is in volts per meter, so it has one more meter below the line.",
      "Take one billionth of a coulomb, for which k q is 9. At 3 m the potential is 9 / 3 = 3 V, and the field is 9 / 9 = 1 V/m. At 1 m both numbers are 9, and that is the only place where they agree.",
    ],
    fix: "Ask which one is wanted. How hard is a charge pushed there? That is the field, divided by r twice. What does it cost to bring a charge there? That is the potential, divided by r once.",
    always: "Volts: divide by r once. Volts per meter: divide twice.",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Added arrows like plain numbers",
    thinking: "Two arrows are there, and you put their sizes together like plain numbers, as you would do with two prices. When both point the same way that is right, and nothing warns you when they do not.",
    why: [
      "Walk two dogs. If both pull the same way, their pulls add up. If they pull with equal strength to opposite sides, you stand still. If one pulls ahead and the other to the side, you are drawn between them, and more weakly than their sum.",
      "With 6 ahead and 8 to the side the total is 10, not 14, by Pythagoras.",
    ],
    fix: "Draw one arrow for each charge. Along one line, add with signs. At a right angle, use Pythagoras. For other slants, split each arrow into two parts first.",
    always: "Draw the arrows first. Only then decide how to add.",
  },
  {
    id: "heights-as-arrows", habit: "adding", name: "Gave the voltage a direction",
    thinking: "Fields add as arrows, and you had learned to be careful with that. So you treated voltages in the same way: from two sides they seem to work against each other, or to form the sides of a triangle.",
    why: [
      "A voltage is a price: so many joules for each coulomb. A price does not point anywhere. If the left ball adds 90 joules to the price of coming here, and the right ball adds another 90, you pay 180.",
      "Look at the middle between two equal plus charges. Every step of the way in was pushed back by both. The place at the end of such a trip cannot be a free one.",
    ],
    fix: "Work out k q / r for each charge, with the sign of the charge. Then add plain numbers. The side from which a charge acts does not matter.",
    always: "Voltages are plain numbers. Only the sign of the charge counts.",
  },
  {
    id: "part-left-out", habit: "part", name: "Counted only a part",
    thinking: "One thing in the question stands out, and you worked with that. Something else that counts just as much was easy to pass over: another charge, the other end of a trip, the direction of a push, a factor such as the ½ or the 9.8, or a condition that belongs to a rule.",
    why: [
      "Every charge in the neighborhood adds its share, and a small one nearby can matter more than a large one far away. If you leave one out, you have solved the problem of another room.",
      "A trip has two ends as well. If it ends at 50 volts, nobody can say what it costs before they know where it begins. From 40 volts it is 10 joules for each coulomb. From −50 volts it is 100.",
    ],
    fix: "Before you calculate, make a list of every charge and every number in the question. At the end, point at each one and say where it went.",
    always: "Point at every number in the question and ask what it does.",
  },
  {
    id: "third-takes-share", habit: "everyday", name: "Let a new charge change the old push",
    thinking: "When a third person sits down at the table, everybody gets less cake, and a wall makes a noise behind it quieter. So a new charge seems to take away something from the old push, to share it, or to stand in its way.",
    why: [
      "During an eclipse of the Sun the Moon stands exactly between the Sun and us. It blocks the light, but not the pull. The Earth stays on its path as on any other day.",
      "With charges it is measured to be the same. Hang up two charged beads and bring a third one. New pushes come on top of the old one, and the old one is still there with its full strength.",
    ],
    fix: "Work out each pair as if it were alone in the world. Then add the arrows on the one charge that you look at.",
    always: "Each pair as if alone. Then add the arrows.",
  },
  {
    id: "bigger-pushes-harder", habit: "viewpoint", name: "The bigger charge pushes harder",
    thinking: "A strong person pushes a weak one around, and not the other way. So the ball with more charge should push harder than it is pushed.",
    why: [
      "Hook two luggage scales together. Let a grown-up pull on one and a child on the other. However they pull, both scales show the same number. A pull has two ends, and it is equally strong at both.",
      "What you may have in mind is who moves more. The lighter ball does, because the same push gets it going more easily.",
    ],
    fix: "In q₁ q₂ it makes no difference which charge you name first. Work out the push once. It is right for both balls, in opposite directions.",
    always: "One pair, one push, equally hard on both ends.",
  },
  {
    id: "sign-dropped", habit: "direction", name: "Lost a sign or a direction",
    thinking: "You had the right sizes, and a sign got lost on the way or was turned around. With charges that happens quickly, because the same small minus can mean a kind of charge, a direction, or a place at a low potential.",
    why: [
      "Every atom shows how much the sign matters. Put its plus and its minus charge together, and from outside there is nothing. If signs did not count, all things would push each other apart with unimaginable force.",
      "The direction turns with the sign, too. Between two charged plates a plus bead and a minus bead fly to opposite sides, though both are in the same field.",
    ],
    fix: "Write the sign in brackets with each number, such as (−3), and keep it to the last line. Then check with a picture: does a plus charge get pushed away from plus and toward minus?",
    always: "Carry every sign to the last line, then check it with a picture.",
  },
  {
    id: "high-means-strong", habit: "change", name: "High voltage means a strong push",
    thinking: "The voltage is the number that everybody quotes, so it seems to say how hard a charge is pushed: many volts, a strong push, and zero volts, no push at all.",
    why: [
      "Put a marble on the floor of the twentieth story of a house. It stays where it is, for the floor is level. Put it on a ramp next to the front door, and it rolls. What makes it roll is not how high it lies but how the ground slopes.",
      "Voltage works like that. If everything around is at 10,000 volts, a charge there feels nothing. And at a place with zero volts it can be pushed hard, if one side of it is at +50 and the other at −50.",
    ],
    fix: "Do not look at how high the voltage is. Look at how much it changes from here to a little way off, in the direction you ask about.",
    always: "Not how high, but how steep.",
  },
  {
    id: "longer-road", habit: "everyday", name: "A longer way costs more",
    thinking: "Walking a longer way makes you more tired, and a longer drive burns more fuel. So a detour should cost a charge more energy as well.",
    why: [
      "What tires you on a level detour is friction and your own muscles, not gravity. For the box in your arms only the height counts: up the stairs or up a long spiral ramp, it has gained the same.",
      "Cut the detour of a charge into tiny steps. The steps across the push are free. Of the others, some go with the push and some against it, and those that go to and fro at the same distance cancel in pairs. What is left over is only what the straight way costs.",
    ],
    fix: "Forget the shape of the road. Look up the potential at the start and at the end, and take the difference.",
    always: "Only the start and the finish count, not the road.",
  },
  {
    id: "outside-counts", habit: "names", name: "Counted charges from outside",
    thinking: "A charge outside the surface does make a field all over it, and a strong one if it is near. So it seems only fair to count it too.",
    why: [
      "Hold an empty bag made of netting into a stream. Water rushes through every hole of it, and yet as much goes in as comes out. The total is zero, and a faster stream changes nothing about that. Only a tap inside the bag would.",
      "The field at one place and the total over the whole surface are two different things. The charge outside changes the first one everywhere, and adds nothing to the second.",
    ],
    fix: "Draw the surface. Put a cross on every charge outside it. Then add up what is left, with signs.",
    always: "Inside or outside? Ask it of every charge before you add.",
  },
  {
    id: "powers-of-ten", habit: "units", name: "Lost a power of ten",
    thinking: "The way was right, and somewhere a unit slipped. Centimeters, grams or billionths went into the formula as they stood there, or the result stayed in another unit than the one asked for. The number looks fine on paper, and nothing about it says that it is a hundred or a thousand times off.",
    why: [
      "The number k = 9 × 10⁹ is made for meters and coulombs. Feed it centimeters, and it takes 5 cm for 5 m. For something 5 m away the push really would be 10,000 times weaker.",
      "A slope shows it as well. 12 volts over 3 millimeters is a cliff. 12 volts over 3 meters is hardly a slope at all.",
    ],
    fix: "Turn everything into meters and coulombs in the first line, before any formula. Turn the result back at the very end.",
    always: "First line: meters and coulombs. Formula after that.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it. But it is a number from the middle of the way, and it feels like the answer because it took some work to get there.",
    why: [
      "Say the number together with its unit. If you want a distance and hold square meters in your hand, a root is still missing. If you want the push and hold joules, there is still a distance to divide by.",
      "The question itself helps. It asks for one thing, and often you can hear that your number is the answer to another question.",
    ],
    fix: "Name your number and its unit. Then read the last sentence of the question again and compare.",
    always: "Name the number and its unit, then read the question once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers in the wrong places",
    thinking: "You had the right numbers and a good idea of what to do. Then something went in the wrong way around: above the line instead of below, one side of the triangle or one of the two charges in place of the other, or more of something taken for stronger where it means weaker.",
    why: [
      "An extreme case shows it at once. Bring two plates very close together with the same battery, and the voltage has to rise in almost no space. The field must get huge. If your formula makes it tiny, something is upside down.",
      "The same with two unequal charges. Make one of them almost nothing. Then the spot where they balance has to be right next to it, not next to the big one.",
    ],
    fix: "Before you trust a result, make one number huge or tiny in your mind and ask what must happen. Then see whether your formula does that.",
    always: "Make one number huge and see whether the answer moves the right way.",
  },
  {
    id: "lines-as-threads", habit: "picture", name: "Took field lines for real things",
    thinking: "The drawings are so clear that the lines seem to be things: threads that hang in space, tracks that a charge runs along, or rings that close by themselves.",
    why: [
      "Somebody chose how many lines to draw. With 12 lines for a charge there is nothing between two of them on paper, and yet the field is there just as well. A line is only the path you walk if you always follow the arrows.",
      "So ask the arrows, not the drawing. The arrow of a single charge points straight away from it or straight toward it. If you add up many such arrows, no set of charges at rest gives a line that runs into its own tail.",
    ],
    fix: "Whenever a drawing seems to prove something, put a small plus charge there in your mind. Which way is it pushed, and does it gain or lose energy?",
    always: "Ask what a small plus charge would do there, not what the drawing shows.",
  },
  {
    id: "bigger-surface-more", habit: "scaling", name: "A bigger surface catches more",
    thinking: "A bigger net catches more fish and a bigger window lets in more light. So a bigger surface, or one with the charge closer to its skin, should have more flux through it.",
    why: [
      "Put a lawn sprinkler inside a small round fence. All the water it throws out has to cross the fence. Now build a larger fence around it. The same water crosses it in the same minute. There is more fence, and each meter of it gets less.",
      "The window is different, because it catches only a part of the light. A closed surface leaves no gaps, so it always gets everything.",
    ],
    fix: "For a closed surface forget size and shape. Ask only how much charge is inside.",
    always: "Closed surface: size and shape do not matter, the charge inside does.",
  },
];

/** The numbers of the lesson. */
const K = 9e9, E0 = 8.85e-12, e = 1.6e-19, ELECTRON = 9.1e-31;
/** 3 becomes "3 × 10⁻⁹", for charges in billionths of a coulomb. */
const nano = (n: number) => (n === 1 ? "10⁻⁹" : `${num(n)} × 10⁻⁹`);
const bil = (n: number) => `${num(n)} ${Math.abs(n) === 1 ? "billionth" : "billionths"} of a coulomb`;
/** The same without "of a coulomb", when that was just said. */
const more = (n: number) => `${num(n)} ${Math.abs(n) === 1 ? "billionth" : "billionths"}`;
const signed = (n: number) => (n > 0 ? "+" : "") + num(n);
/** "1 billionth", "−1 billionth", "2.5 billionths". */
const amount = (n: number, word: string, write: (x: number) => string = num) => { const t = write(n); return `${t} ${/^[+−]?1$/.test(t) ? word : `${word}s`}`; };
/** A number below the line, in brackets when it has a power of ten. */
const per = (n: number, digits = 3) => (num(n, digits).includes("×") ? `(${num(n, digits)})` : num(n, digits));
const milli = (n: number) => `${num(n)} ${n === 1 ? "thousandth" : "thousandths"} of a newton`;
const cm = (n: number) => `${num(n)} cm`;

// Proofs. None of these uses the finished formulas: they add up small steps, small patches or thin slices.
/** The push between two charges, from the energy it takes to bring them a hair closer. */
const pushOf = (q1: number, q2: number, r: number) => -slope((x) => (K * q1 * q2) / x, r, r * 1e-4);
/** What one coulomb costs on its way from very far off to a distance r from q: push times step, 1,300 times. */
const climb = (q: number, r: number) => {
  let sum = 0, a = r;
  for (let i = 0; i < 1300; i++) { const b = a * 1.01, middle = (a + b) / 2; sum += ((K * q) / (middle * middle)) * (b - a); a = b; }
  return sum;
};
/** The work of carrying a charge from one plate to another against the field, in a thousand small steps. */
const carry = (q: number, V: number) => { const gap = 0.05, push = (q * V) / gap; let sum = 0; for (let i = 0; i < 1000; i++) sum += push * (gap / 1000); return sum; };
type Placed = readonly [x: number, y: number, z: number, q: number];
/** The flux out of a ball with radius R around the middle, patch by patch, from the arrows of the charges themselves. */
const fluxOut = (charges: readonly Placed[], R: number, n = 40) => {
  let sum = 0;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const up = -1 + (2 * (i + 0.5)) / n, side = Math.sqrt(1 - up * up), turn = (2 * Math.PI * (j + 0.5)) / n, [nx, ny] = [side * Math.cos(turn), side * Math.sin(turn)];
    for (const [x, y, z, q] of charges) { const [dx, dy, dz] = [R * nx - x, R * ny - y, R * up - z]; sum += ((K * q) / Math.hypot(dx, dy, dz) ** 3) * (dx * nx + dy * ny + dz * up); }
  }
  return (sum * 4 * Math.PI * R * R) / (n * n);
};
/** The push on one coulomb at a distance r from the middle of a hollow ball, added up ring by ring over its skin. */
const shellPush = (Q: number, R: number, r: number) => area((c) => ((K * Q) / 2) * ((r - R * c) / Math.hypot(r - R * c, R * Math.sqrt(1 - c * c)) ** 3), -1, 1, 1500);
/** The same inside a ball filled evenly, cut into thin round slices. What lies above r pushes down. */
const ballPush = (Q: number, R: number, r: number) => {
  const slice = (z: number) => { const deep = r - z; return ((1.5 * K * Q) / R ** 3) * (Math.sign(deep) - deep / Math.sqrt(deep * deep + R * R - z * z)); };
  return area(slice, -R, r, 1000) + area(slice, r, R, 1000);
};
/** Which share of evenly spread rays from the middle of a solid with n equal faces goes out through one face? Counted. */
const shares = new Map<number, number>();
const faceShare = (n: number): number => {
  const known = shares.get(n);
  if (known) return known;
  const s = (1 + Math.sqrt(5)) / 2, both = [1, -1], f: number[][] = [];
  if (n === 4) f.push([1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]);
  if (n === 6) for (const a of both) f.push([a, 0, 0], [0, a, 0], [0, 0, a]);
  if (n === 8 || n === 20) for (const a of both) for (const b of both) for (const c of both) f.push([a, b, c]);
  if (n === 12) for (const a of both) for (const b of both) f.push([0, a, b * s], [a, b * s, 0], [b * s, 0, a]);
  if (n === 20) for (const a of both) for (const b of both) f.push([0, a / s, b * s], [a / s, b * s, 0], [b * s, 0, a / s]);
  let hits = 0;
  const rays = 60000;
  for (let i = 0; i < rays; i++) {
    const z = 1 - (2 * i + 1) / rays, w = Math.sqrt(1 - z * z), t = i * 2.399963229728653, [x, y] = [w * Math.cos(t), w * Math.sin(t)];
    let best = 0;
    for (let k = 1; k < n; k++) if (f[k][0] * x + f[k][1] * y + f[k][2] * z > f[best][0] * x + f[best][1] * y + f[best][2] * z) best = k;
    if (best === 0) hits++;
  }
  shares.set(n, hits / rays);
  return hits / rays;
};

/** Whole numbers for a right triangle: across, up, and the long side. */
const TRIPLES = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [20, 21, 29], [21, 20, 29]] as const;
/** Things that can really hold so many billionths of a coulomb without a spark, and how far apart they might be, in cm. */
const PAIRS = [["ping-pong balls", [10, 15, 20, 25, 30, 40, 50, 60], [8, 10, 12, 15, 20]], ["balloons", [50, 60, 80, 100, 120, 150], [30, 40, 50, 60]], ["foil balls", [5, 8, 10, 12, 15, 20, 25], [5, 6, 8, 10]], ["glass beads", [0.5, 1, 1.5, 2, 2.5, 3], [2, 3, 4, 5]]] as const;
const CLIP = "A paper clip weighs about 10 thousandths of a newton";

const ideas: Idea[] = [
  {
    id: "coulomb", name: "How hard two charges push",
    spot: "Two charges and the distance between them. The question asks for the push or pull, or gives it and asks for a charge or a distance.",
    teach: [
      "Cut each charge into equal grains. Say there are 2 grains on the left ball and 3 on the right one. Every grain on the left pushes every grain on the right, so there are 2 × 3 = 6 pushing pairs. That is why the two charges are multiplied. It also shows that both balls feel the same push, for a pair has two ends.",
      "Now the distance. Hold a can of spray paint a hand's width from a wall and press for a moment. Do the same from twice as far. The second spot is twice as wide and twice as high. The same paint covers four times the area, so it is four times as thin. The influence of a charge spreads out through space in the same way. At three times the distance it is nine times weaker.",
      "All that is missing is a number that turns charges and meters into newtons. That is k = 9 × 10⁹. It is so huge because one coulomb is a huge charge. What sits on balls and balloons is counted in billionths of that, and the pushes are like the weight of a hair or of a paper clip.",
    ],
    see: {
      demo: { plot: "shapes" },
      guess: "Look only at the curve for the point. It is 1 at distance 1, and the slider stands at 2, where a quarter is left. Guess the height at distance 4 and at distance 10 before you move the slider there.",
      saw: "At 4 it is 0.063, a sixteenth: each time the distance doubles, a quarter is left. At 10 it is 0.010, for ten times as far means 10 × 10 times weaker.",
    },
    plan: [
      "Turn centimeters into meters and billionths into 10⁻⁹.",
      "Write F = k q₁ q₂ / r² and mark what you know and what you want.",
      "If something only changes, do not start again: ask by what factor each thing changes, and square the one for the distance.",
      "If you want the distance, find r² first and take the root at the end.",
      "Look at the size. Between charged balls in a room it is thousandths of a newton.",
    ],
    say: {
      ask: "Two balloons push each other apart. Why is the push only a ninth when they are three times as far apart, and not a third?",
      points: ["The influence of a charge spreads out in all directions", "At three times the distance it is spread over an area nine times as large", "So each spot gets a ninth"],
      model: "What comes from a charge spreads out in space, like paint from a spray can. If you go three times as far away, the same amount is spread over an area three times as wide and three times as high, which is nine times as large. So the other balloon gets only a ninth of it, and the push is a ninth.",
    },
    step: "Coulomb's law",
    before: { lesson: "electromagnetism", what: "the two kinds of charge, and a first calculation with k q₁ q₂ / r²" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [things, charges, gaps] = r.pick(PAIRS), one = things.slice(0, -1);
        if (r.chance(0.3)) {
          const n = r.pick([2, 3, 4, 5, 8, 10]), f = r.pick([0.2, 0.3, 0.5, 0.6, 0.8, 1.2, 1.5, 2, 2.4, 3, 4]), pull = r.chance(0.4), mn = "thousandths of a newton";
          return {
            question: `Two charged ${things} ${pull ? "pull each other. One is plus, the other minus, and the first one" : "push each other apart. The first one"} carries ${n} times as much charge as the second. The first ${pull ? "pulls" : "pushes"} the second with ${f} ${mn}. How hard does the second ${pull ? "pull" : "push"} the first, in ${mn}?`,
            right: { value: f, why: "In q₁ q₂ both charges count, whichever one you ask about. It is one push with two ends." },
            wrong: [
              { value: f / n, why: `The second one has less charge, that is true. But it ${pull ? "pulls on" : "pushes against"} ${n} times as much charge, and that makes up for it.`, mistake: "bigger-pushes-harder", work: [`${n} times less charge, ${n} times less force: ${num(f)} / ${n} = ${num(f / n)}`] },
              { value: f * n, why: `The first ${one} does carry more charge. But both charges are already in the force you were given.`, mistake: "bigger-pushes-harder", work: [`${num(f)} × ${n} = ${num(f * n)}`] },
            ],
            typed: { unit: "mN", hint: "Write Coulomb's law for the force on the first one, and then for the force on the second. What is different? 1 mN is a thousandth of a newton." },
            solution: ["Coulomb's law has both charges in it, multiplied: k q₁ q₂ / r².", "For the force on the first one and for the force on the second it is the same product and the same distance.", `So both feel ${num(f)} ${mn}, in opposite directions.`],
            sense: "Newton's rule of push and push back says the same: two things always act on each other equally hard.",
            // Another way: the field of each ball at the place of the other one, times the charge there.
            proof: () => { const small = 4e-9, big = n * small, d = Math.sqrt((K * big * small) / (f / 1000)); return big * (climb(small, d) / d) * 1000; },
          };
        }
        const a = r.pick(charges), b = r.pick(charges), d = r.pick(gaps), m = d / 100, top = K * a * b * 1e-18, F = (top / (m * m)) * 1000, unlike = r.chance(0.3);
        if (F < 0.05 || a === b) return null;
        return {
          question: `Two charged ${things} are ${cm(d)} apart, from center to center. One carries ${unlike ? "+" : ""}${bil(a)}, the other ${more(unlike ? -b : b)}. How hard do they ${unlike ? "pull" : "push"} each other, in thousandths of a newton? Use k = 9 × 10⁹.`,
          right: { value: F, why: `9 × 10⁹ × ${nano(a)} × ${nano(b)} = ${num(top)}. Divided by ${num(m)}² = ${num(m * m)} that is ${num(F / 1000)} N, or ${amount(F, "thousandth")}.` },
          wrong: [
            { value: (top / m) * 1000, why: "You divided by the distance once. The push falls off with its square, so divide twice.", mistake: "grows-evenly", work: [`${num(top)} / ${per(m)} = ${num(top / m)} N`] },
            { value: (top / (d * d)) * 1000, why: `The ${d} centimeters went in as they stood there. The number k is made for meters.`, mistake: "powers-of-ten", work: [`${num(top)} / ${d}² = ${num(top / (d * d))} N`] },
            { value: top * 1000, why: "The distance is still missing. This would be right only for charges a whole meter apart.", mistake: "stopped-early", work: [`9 × 10⁹ × ${nano(a)} × ${nano(b)} = ${num(top)}`] },
          ],
          typed: { unit: "mN", hint: `First ${cm(d)} into meters. Then multiply the two charges and k, and divide by the distance twice. 1 mN is a thousandth of a newton.` },
          solution: [
            `Into meters and coulombs first: ${cm(d)} is ${num(m)} m, and the charges are ${nano(a)} and ${nano(b)} C.`,
            `The charges multiplied: ${nano(a)} × ${nano(b)} = ${num(a * b * 1e-18)}.`,
            `Times k: 9 × 10⁹ × ${num(a * b * 1e-18)} = ${num(top)}.`,
            `Divided by the distance squared, ${num(m)}² = ${num(m * m)}: ${num(top)} / ${per(m * m)} = ${num(F / 1000)} N. That is ${amount(F, "thousandth")} of a newton.${unlike ? " The minus only says that it is a pull." : ""}`,
          ],
          sense: `${CLIP}. ${F < 2 ? `Such a push moves a ${one} a little, and no more.` : `So a hanging ${one} clearly swings aside.`}`,
          proof: () => pushOf(a * 1e-9, b * 1e-9, m) * 1000,
        };
      }
      if (level === 2) {
        const ratio = r.chance(0.6), [things, charges, gaps] = r.pick(ratio ? PAIRS.slice(0, 3) : PAIRS);
        if (ratio) {
          const [far, a] = r.pick([["twice as far apart", 2], ["three times as far apart", 3], ["four times as far apart", 4], ["to half the distance", 0.5], ["to a third of the distance", 1 / 3], ["one and a half times as far apart", 1.5]] as const);
          const [what, b, only] = r.pick([["The charge of one of them is doubled", 2, 2], ["The charge of one of them is cut in half", 0.5, 0.5], ["The charge of each one is doubled", 4, 2], ["Each one loses half of its charge", 0.25, 0.5], ["One of them gets three times its charge", 3, 3], ["Each one gets three times its charge", 9, 3]] as const);
          const F = r.pick([0.4, 0.6, 0.8, 0.9, 1.2, 1.6, 1.8, 2.4, 3.6]), after = (F * b) / (a * a), pull = r.chance(0.3), both = b !== only;
          if (after > 20 || after < 0.01) return null;
          const over = a < 1 ? `${num(1 / a)} times closer means ${num(1 / a)} × ${num(1 / a)} = ${num(1 / (a * a))} times stronger` : `${num(a)} times the distance means ${num(a)} × ${num(a)} = ${num(a * a)} times weaker`;
          const go = a < 1 ? `${num(F)} × ${num(1 / (a * a))}` : `${num(F)} / ${per(a * a)}`, done = `${b < 1 ? `/ ${per(1 / b)}` : `× ${num(b)}`}`;
          return {
            question: `Two charged ${things} ${pull ? "pull" : "push"} each other with ${amount(F, "thousandth")} of a newton. ${what}, and they are moved ${far}. How strong is the ${pull ? "pull" : "push"} now, in thousandths of a newton?`,
            right: { value: after, why: `${capital(over)}. The charges make it ${b < 1 ? `${num(1 / b)} times weaker` : `${num(b)} times stronger`}. Together: ${go} ${done} = ${num(after)}.` },
            wrong: [
              { value: (F * b) / a, why: "You let the push change in step with the distance. It goes with the square of the distance.", mistake: "grows-evenly", work: [a < 1 ? `${num(F)} × ${num(1 / a)} ${done} = ${num((F * b) / a)}` : `${num(F)} / ${per(a)} ${done} = ${num((F * b) / a)}`] },
              ...(both ? [{ value: (F * only) / (a * a), why: "You changed one of the two charges. Both have changed, and both stand in the product.", mistake: "part-left-out", work: [`${go} ${only < 1 ? `/ ${per(1 / only)}` : `× ${only}`} = ${num((F * only) / (a * a))}`] }] : []),
              { value: F / (a * a), why: "The distance is right. But the charges have changed as well.", mistake: "part-left-out", work: [`${go} = ${num(F / (a * a))}`] },
              { value: F * b * a * a, why: `The distance works the other way. ${a < 1 ? "Closer means stronger" : "Farther means weaker"}.`, mistake: "upside-down", work: [`${num(F)} ${a < 1 ? `/ ${num(1 / (a * a))}` : `× ${num(a * a)}`} ${done} = ${num(F * b * a * a)}`] },
            ],
            typed: { unit: "mN", hint: "Two things change. Find the factor for each one, and square the one for the distance." },
            solution: [`The new force is the old one times a factor for each change. You need neither the charges nor k.`, `The distance: ${over}.`, `The charges stand in the law as a product. ${what}: ${both ? `${num(only)} × ${num(only)} = ${num(b)}` : num(b)} times the force.`, `${go} ${done} = ${amount(after, "thousandth")} of a newton.`],
            sense: after > F ? "It has become stronger. Compare the two changes: the one that strengthens it wins here." : after < F ? "It has become weaker. Compare the two changes: the one that weakens it wins here." : "The two changes cancel exactly, and the force is what it was.",
            // Another way: give the balls real charges and a real distance, and measure the push from the energy.
            proof: () => { const d = 0.1, q = Math.sqrt(((F / 1000) * d * d) / K), one = both ? only : b, other = both ? only : 1; return pushOf(q * one, q * other, d * a) * 1000; },
          };
        }
        const a = r.pick(charges), b = r.pick(charges), d = r.pick(gaps), m = d / 100, top = K * a * b * 1e-18, F = top / (m * m), mN = round(F * 1000, 4);
        if (mN < 0.05) return null;
        return {
          question: `Two ${things} carry ${a === b ? `${bil(a)} each` : `${num(a)} and ${bil(b)}`}. At what distance do they push each other with ${amount(mN, "thousandth", (x) => num(x, 4))} of a newton? Answer in centimeters, with k = 9 × 10⁹.`,
          right: { value: d, why: `r² = k q₁ q₂ / F = ${num(top)} / ${per(mN / 1000, 4)} = ${num(m * m)} square meters, and the root of that is ${num(m)} m, or ${cm(d)}.` },
          wrong: [
            { value: m * m, why: `${num(m * m)} is the distance squared, in square meters. The root is still missing, and then the centimeters.`, mistake: "stopped-early", work: [`${num(top)} / ${per(mN / 1000, 4)} = ${num(m * m)}`] },
            { value: m, why: "That is the distance in meters. The question asks for centimeters.", mistake: "powers-of-ten", work: [`√${per(m * m)} = ${num(m)} m`] },
            { value: 1 / m, why: "The fraction under the root is upside down. A stronger push must mean a smaller distance.", mistake: "upside-down", work: [`√(${num(mN / 1000, 4)} / ${per(top)}) = ${num(1 / m)}`] },
          ],
          typed: { unit: "cm", hint: "Solve F = k q₁ q₂ / r² for r². Then take the root and turn meters into centimeters." },
          solution: [`From F = k q₁ q₂ / r² follows r² = k q₁ q₂ / F.`, `Above the line: 9 × 10⁹ × ${nano(a)} × ${nano(b)} = ${num(top)}.`, `The push is ${amount(mN, "thousandth", (x) => num(x, 4))} of a newton, so ${num(mN / 1000, 4)} N. Then r² = ${num(top)} / ${per(mN / 1000, 4)} = ${num(m * m)} m².`, `The root is ${num(m)} m, which is ${cm(d)}.`],
          sense: `Try it backward: put ${num(m)} m into Coulomb's law, and it gives back ${amount(mN, "thousandth", (x) => num(x, 4))} of a newton.`,
          proof: () => solve((x) => mN / 1000 - pushOf(a * 1e-9, b * 1e-9, x), m / 20, m * 20) * 100,
        };
      }
      if (r.chance(0.5)) {
        const grams = r.pick([0.1, 0.2, 0.3, 0.4, 0.5]), L = r.pick([30, 40, 50, 60, 80]), d = r.pick([5, 6, 8, 10, 12, 14]), [thing, half, m] = [r.pick(["foil balls", "foam balls", "cork balls", "paper balls"]), d / 2 / 100, grams / 1000];
        const up = Math.sqrt((L / 100) ** 2 - half * half), F = (m * g * half) / up, q = Math.sqrt((F * (d / 100) ** 2) / K) * 1e9, W = m * g, r2 = (d / 100) ** 2;
        if (d > L / 3 || q > 70) return null;
        return {
          question: `Two equal ${thing} of ${num(grams)} g hang from one hook, each on its own thread of ${cm(L)}. Both get the same charge and swing apart, until their centers are ${cm(d)} from each other. How many billionths of a coulomb are on each ball? Use k = 9 × 10⁹.`,
          right: { value: q, why: `Each ball hangs ${cm(d / 2)} to the side and ${num(up * 100)} cm down, so the push is ${num(W)} × ${num(d / 2)} / ${per(up * 100)} = ${num(F)} N. And q = √(F r² / k) = ${num(q * 1e-9)} C.` },
          wrong: [
            { value: q * Math.SQRT2, why: `You took the whole ${cm(d)} as the way to the side. But both balls have moved, so each one hangs only half of that off the middle.`, mistake: "part-left-out", work: [`F = ${num(W)} × ${d} / ${per(up * 100)} = ${num(2 * F)} N`, `q = √(${num(2 * F)} × ${num(r2)} / (9 × 10⁹)) = ${num(q * Math.SQRT2 * 1e-9)} C`] },
            { value: Math.sqrt((W * r2) / K) * 1e9, why: "You set the push equal to the weight. But the threads carry most of the weight. The push has to make up only for the small slant.", mistake: "part-left-out", work: [`F = ${num(m)} × 9.8 = ${num(W)} N`, `q = √(${num(W)} × ${num(r2)} / (9 × 10⁹)) = ${num(Math.sqrt((W * r2) / K))} C`] },
            { value: Math.sqrt((F * d) / 100 / K) * 1e9, why: "In the last step the distance was used once. It stands squared in Coulomb's law.", mistake: "grows-evenly", work: [`q = √(${num(F)} × ${num(d / 100)} / (9 × 10⁹)) = ${num(Math.sqrt((F * d) / 100 / K))} C`] },
          ],
          typed: { unit: "nC", hint: "Look at one ball. Weight and push together must point along the thread. How far to the side does the thread go, and how far down?" },
          solution: [
            `Look at one ball. Its weight ${num(m)} × 9.8 = ${num(W)} N pulls down, the other ball pushes it to the side with F, and the thread pulls along its own line.`,
            `The ball is at rest, so weight and push together must point along the thread. The thread goes ${cm(d / 2)} to the side and √(${L}² − ${num(d / 2)}²) = ${num(up * 100)} cm down.`,
            `So F is to the weight as ${num(d / 2)} to ${num(up * 100)}: F = ${num(W)} × ${num(d / 2)} / ${per(up * 100)} = ${num(F)} N.`,
            `Now Coulomb's law with two equal charges: F = k q² / r², so q² = F r² / k = ${num(F)} × ${num(d / 100)}² / (9 × 10⁹) = ${num(q * q * 1e-18)}.`,
            `The root is ${num(q * 1e-9)} C, about ${amount(q, "billionth")} of a coulomb.`,
          ],
          sense: `That is about ${num((q * 1e-9) / e, 2)} electrons too many or too few on each ball, and nobody could see it by looking.`,
          // Another way: the balls hang where their energy, height and charge together, is lowest.
          proof: () => solve((c) => slope((x) => 2 * m * g * (L / 100 - Math.sqrt((L / 100) ** 2 - x * x)) + (K * c * c) / (2 * x), half, 1e-6), 1e-11, 1e-5) * 1e9,
        };
      }
      const grams = r.pick([0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.5, 2]), a = r.pick([15, 20, 25, 30, 40, 50]), b = r.pick([30, 40, 50, 60, 80]), W = (grams / 1000) * g, top = K * a * b * 1e-18, h = Math.sqrt(top / W);
      if (h < 0.035) return null;
      return {
        question: `A hollow ball of ${num(grams)} g has a hole through its middle and slides up and down a smooth upright rod, almost without rubbing. It carries ${bil(a)}. Another ball with ${amount(b, "billionth")}, of the same sign, is fixed at the foot of the rod. How high above the fixed ball does the light one float, from center to center, in centimeters? Use k = 9 × 10⁹.`,
        right: { value: h * 100, why: `It floats where the push equals its weight, ${num(W)} N. So r² = ${num(top)} / ${per(W)} = ${num(h * h)}, and r = ${num(h)} m.` },
        wrong: [
          { value: (top / W) * 100, why: "The root is missing. What you found is the distance squared.", mistake: "stopped-early", work: [`r² = ${num(top)} / ${per(W)} = ${num(top / W)}`] },
          { value: h * 100 * Math.sqrt(g), why: "You put the kilograms in the place of the weight. The push has to hold up the weight in newtons, 9.8 for each kilogram.", mistake: "part-left-out", work: [`√(${num(top)} / ${per(grams / 1000)}) = ${num(h * Math.sqrt(g))} m`] },
          { value: (h * 100) / Math.sqrt(1000), why: `The ${num(grams)} went in as kilograms. It is in grams, so divide by 1,000 first.`, mistake: "powers-of-ten", work: [`${num(grams)} × 9.8 = ${num(grams * g)} N`, `√(${num(top)} / ${per(grams * g)}) = ${num(h / Math.sqrt(1000))} m`] },
        ],
        typed: { unit: "cm", hint: "Where it floats, the push upward is exactly as large as its weight. The weight is in newtons." },
        solution: [
          "Two forces act along the rod: the weight down, and the push of the fixed ball up. Where the ball floats they are equal.",
          `The weight is ${num(grams / 1000)} × 9.8 = ${num(W)} N.`,
          `The push is k q₁ q₂ / r², with 9 × 10⁹ × ${nano(a)} × ${nano(b)} = ${num(top)} above the line.`,
          `So r² = ${num(top)} / ${per(W)} = ${num(h * h)} square meters, and r = ${num(h)} m, or ${num(h * 100)} cm.`,
        ],
        sense: "Push the light ball down a little, and the push grows and lifts it again. So it really stays there, held to its line by the rod.",
        proof: () => solve((y) => slope((x) => (grams / 1000) * g * x + top / x, y, y * 1e-4), h / 30, h * 30) * 100,
      };
    },
  },
  {
    id: "add-arrows", name: "Each charge adds its own arrow",
    spot: "Two or more charges act on the same spot. The question asks for the total field or push, for the place where it is zero, or whether a new charge changes an old push.",
    teach: [
      "Tie three strings to a small ring, and let a friend pull on each. How hard you pull is your own affair, and it does not change when somebody else takes a string. But where the ring goes depends on all of you together. That is all there is to many charges: each one pulls or pushes as if it were alone, and then the arrows are added.",
      "Along one line it is easy. 5 to the right and 2 to the left make 3 to the right. At a right angle, 6 ahead and 8 to the side make 10 along the slanted line, by Pythagoras. In every other case lay the arrows tip to tail. The straight line from the first tail to the last tip is the total.",
      "The total can be zero though nobody has let go. In a tug of war at rest both teams pull with all their strength. At a quiet spot between two plus charges it is the same: both push as before, and the two arrows are equally long and opposite.",
    ],
    see: {
      demo: { widget: "vectors" },
      guess: "Let the arrows be the fields of two charges at one spot, 4 and 3 long. Turn the second one from the same direction to the opposite one. Guess the length of the total for both, and for the right angle in between.",
      saw: "It is 7 when they point the same way, 1 when they are opposite, and exactly 5 at a right angle. The two charges do the same all the time. Only the angle between their arrows changes.",
    },
    plan: [
      "Mark the spot you are asked about, and imagine a small plus charge there.",
      "For each charge draw one arrow: away from plus, toward minus. Work out its length as if the others were not there.",
      "Along one line, add with signs. At a right angle, use Pythagoras.",
      "For slanted arrows, split each one into a part along and a part across. Parts that cancel by symmetry drop out.",
      "For a quiet spot, first ask where the arrows are opposite at all. Then make them equally long.",
    ],
    say: {
      ask: "If I put my hand between two charged balls, does that weaken the push between them, as it would weaken the light of a lamp?",
      points: ["The push between two charges does not depend on what else is around", "What is put between them can only add pushes of its own", "The total on each ball is the sum of all the arrows"],
      model: "No, the push between those two charges stays just as it was. Nothing can stand in its way like a hand in front of a lamp. But my hand is full of charges too, and they shift a little. They add pushes of their own. So the total on each ball may change, though the old push is still in it with its full strength.",
    },
    step: "Many charges: just add",
    before: { lesson: "vectors", what: "how to add arrows, tip to tail and with their parts" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.35)) {
          const a = r.int(2, 9), c = r.int(1, 9), total = r.chance(0.35), things = r.pick(["beads", "foil balls", "cork balls", "ping-pong balls"]), one = things.slice(0, -1), mn = "thousandths of a newton";
          if (a === c) return null;
          return {
            question: `Three charged ${things} lie on a line, A, B and C, all of the same sign. A alone would push ball B to the right with ${a} ${mn}. C alone would push it to the left with ${c}. Nobody moves A or B. ${total ? "How large is the total push on B when A and C are both there?" : "C is now brought to its place. How hard does A push B after that?"}`.replaceAll("ball B", things === "beads" ? "bead B" : "ball B"),
            right: total
              ? { value: Math.abs(a - c), why: `Both act with full strength, in opposite directions: ${Math.max(a, c)} − ${Math.min(a, c)} = ${Math.abs(a - c)}.` }
              : { value: a, why: `A and B push each other as if they were alone. C adds a push of its own to the total, and changes nothing about the ${a} from A.` },
            wrong: total
              ? [
                { value: a + c, why: "You added the sizes. But A pushes to the right and C to the left, so they work against each other.", mistake: "arrows-as-numbers", work: [`${a} + ${c} = ${a + c}`] },
                { value: Math.max(a, c), why: "The stronger one wins, but the weaker one still takes its part away.", mistake: "part-left-out", work: [`The larger one: ${Math.max(a, c)}`] },
                { value: (a + c) / 2, why: "The two do not share a job. Each one pushes with its full strength.", mistake: "third-takes-share", work: [`(${a} + ${c}) / 2 = ${num((a + c) / 2)}`] },
              ]
              : [
                { value: Math.abs(a - c), why: "That is the total of both pushes. The question asks only for the push that comes from A.", mistake: "third-takes-share", work: [`${Math.max(a, c)} − ${Math.min(a, c)} = ${Math.abs(a - c)}`] },
                { value: a / 2, why: "Nothing is shared out. A does not know how many others are pushing.", mistake: "third-takes-share", work: [`Two of them share it: ${a} / 2 = ${num(a / 2)}`] },
                { value: a + c, why: "C pushes too, but that is a push of its own. It does not make A any stronger.", mistake: "third-takes-share", work: [`${a} + ${c} = ${a + c}`] },
              ],
            typed: { unit: "mN", hint: total ? "Draw both arrows on B. Do they point the same way?" : "Look at the pair A and B. Has anything about these two changed?" },
            solution: total
              ? [`A pushes B to the right with ${a}, and C pushes B to the left with ${c}. Neither one is changed by the other.`, `Take right as plus: ${a} − ${c} = ${num(a - c)}.`, `The size is ${milli(Math.abs(a - c))}, to the ${a > c ? "right" : "left"}.`]
              : ["The push between two charges depends on these two charges and on their distance, and on nothing else.", `A, B and their distance are as before, so A still pushes with ${a} ${mn}.`, `C adds a push of its own. The total on B is now ${Math.abs(a - c)}, but that was not the question.`],
            sense: total ? `The total cannot be larger than ${a + c} or smaller than ${Math.abs(a - c)}, whatever the directions are.` : `If C is taken away again, the ${one} B feels just the ${a} from before.`,
            // Another way: real charges on a line, and the energy of B when it moves a hair.
            proof: () => { const d = 0.1, q = 1e-8, A = (a * 1e-3 * d * d) / (K * q), C = (c * 1e-3 * d * d) / (K * q), left = (x: number) => (K * q * A) / (d + x), right = (x: number) => (K * q * C) / (d - x); return Math.abs(-slope((x) => left(x) + (total ? right(x) : 0), 0, 1e-6)) * 1000; },
          };
        }
        const same = r.chance(0.5), a = 20 * r.int(3, 40), b = 20 * r.int(3, 40), sum = same ? a + b : Math.abs(a - b), [one, two] = r.pick([["right", "left"], ["left", "right"], ["north", "south"], ["east", "west"], ["up", "down"]] as const), other = same ? one : two;
        const who = r.pick([["the small charge on your comb", "the one on your sweater"], ["a charged balloon", "a charged ruler"], ["the first bead", "the second bead"], ["one charged ball", "another charged ball"]] as const), to = (w: string) => (w === "right" || w === "left" ? `to the ${w}` : w === "up" || w === "down" ? `straight ${w}` : `to the ${w}`);
        if (sum < 40) return null;
        return {
          question: `At one spot, ${who[0]} alone would make a field of ${num(a)} N/C ${to(one)}, and ${who[1]} alone a field of ${num(b)} N/C ${to(other)}. How strong is the field when both are there?`,
          right: { value: sum, why: same ? `Both arrows point the same way, so their lengths add up: ${num(a)} + ${num(b)} = ${num(sum)} N/C.` : `The arrows point in opposite directions, so one is taken from the other: ${num(Math.max(a, b))} − ${num(Math.min(a, b))} = ${num(sum)} N/C.` },
          wrong: [
            same
              ? { value: Math.abs(a - b), why: `You took one from the other. But both arrows point ${to(one)}, so they help each other.`, mistake: "sign-dropped", work: [`${num(Math.max(a, b))} − ${num(Math.min(a, b))} = ${num(Math.abs(a - b))}`] }
              : { value: a + b, why: "You added the lengths. But the two arrows point in opposite directions.", mistake: "arrows-as-numbers", work: [`${num(a)} + ${num(b)} = ${num(a + b)}`] },
            { value: Math.max(a, b), why: "That is only the stronger one of the two. The other one is there as well.", mistake: "part-left-out", work: [`The stronger one: ${num(Math.max(a, b))}`] },
            { value: (a + b) / 2, why: "That is the average. Each charge makes its full field, whether the other one is there or not.", mistake: "third-takes-share", work: [`(${num(a)} + ${num(b)}) / 2 = ${num((a + b) / 2)}`] },
          ],
          typed: { unit: "N/C", hint: "Draw the two arrows at the spot. Do they point the same way or against each other?" },
          solution: ["Each charge makes its field as if the other one were not there.", same ? `Both arrows point ${to(one)}, so add them.` : `The first arrow points ${to(one)}, the second ${to(other)}. They are opposite, so take the shorter one from the longer one.`, `${same ? `${num(a)} + ${num(b)}` : `${num(Math.max(a, b))} − ${num(Math.min(a, b))}`} = ${num(sum)} N/C, pointing ${to(a > b ? one : other)}.`],
          sense: `Two fields of ${num(a)} and ${num(b)} can give anything from ${num(Math.abs(a - b))} to ${num(a + b)}, depending on the angle. Here it is one of these two ends.`,
          // Another way: push one coulomb a hundredth of a meter along the line, in small steps, and see how much energy it has gained.
          proof: () => { const pushes = [a, same ? b : -b]; let gained = 0; for (let i = 0; i < 100; i++) for (const p of pushes) gained += p * 1e-4; return Math.abs(gained / 1e-2); },
        };
      }
      if (level === 2) {
        const [x0, y0, c0] = r.pick(TRIPLES), k = r.pick([10, 20, 30, 50, 100]);
        if (r.chance(0.5)) {
          const back = r.chance(0.4) ? 10 * r.int(2, 12) : 0, x = x0 * k, y = y0 * k, v = c0 * k, q = r.pick([2, 3, 4, 5, 8, 20]), force = r.chance(0.4), unit = force ? q * 1e-3 : 1;
          const [east, north, west] = r.pick([["east", "north", "west"], ["south", "west", "north"], ["west", "south", "east"], ["north", "east", "south"]] as const);
          const given = back ? `The first alone would make ${num(x + back)} N/C to the ${east}, the second ${num(y)} N/C to the ${north}, the third ${num(back)} N/C to the ${west}` : `The first alone would make a field of ${num(x)} N/C to the ${east}, the second one of ${num(y)} N/C to the ${north}`;
          const plain = back ? x + y + 2 * back : x + y, big = back ? x + back : Math.max(x, y);
          const at = (E: number) => (force ? E * unit : E), show = (E: number) => (force ? `${num(E)} × ${nano(q)} = ${num(E * q * 1e-9)} N` : `${num(E)} N/C`);
          return {
            question: `${back ? "Three" : "Two"} charges act on the same spot. ${given}. ${force ? `A small ball with ${bil(q)} sits at that spot. How hard is it pushed, in millionths of a newton?` : `How strong is the field when ${back ? "all three" : "both"} are there?`}`,
            right: { value: at(v), why: `${back ? `To the ${east} ${num(x + back)} − ${num(back)} = ${num(x)} is left. ` : ""}At a right angle: √(${num(x)}² + ${num(y)}²) = ${num(v)} N/C.${force ? ` Times ${nano(q)} C that is ${amount(at(v), "millionth")} of a newton.` : ""}` },
            wrong: [
              { value: at(plain), why: `You added ${back ? "all the" : "the two"} lengths. But the arrows do not point the same way.`, mistake: "arrows-as-numbers", work: [back ? `${num(x + back)} + ${num(y)} + ${num(back)} = ${num(plain)}` : `${num(x)} + ${num(y)} = ${num(plain)}`, ...(force ? [show(plain)] : [])] },
              ...(back ? [{ value: at(Math.hypot(x + back, y)), why: `The third charge was left out. It takes ${num(back)} away from the arrow to the ${east}.`, mistake: "part-left-out", work: [`√(${num(x + back)}² + ${num(y)}²) = ${num(Math.hypot(x + back, y))}`, ...(force ? [show(Math.hypot(x + back, y))] : [])] }] : []),
              ...(force ? [{ value: v, why: `${num(v)} N/C is the field, the push on one whole coulomb. The ball has only ${bil(q)}.`, mistake: "stopped-early", work: [`√(${num(x)}² + ${num(y)}²) = ${num(v)}`] }] : []),
              { value: at(big), why: back ? "That is only the longest of the three arrows. The others are there as well." : "That is only the longer of the two arrows. The other one is there as well.", mistake: "part-left-out", work: [`The ${back ? "longest" : "longer"} one: ${num(big)}`, ...(force ? [show(big)] : [])] },
            ],
            typed: { unit: force ? "µN" : "N/C", hint: `${back ? "First put together the arrows that lie on one line. Then" : "The two arrows are at a right angle, so"} use Pythagoras.${force ? " After that, push = charge × field. 1 µN is a millionth of a newton." : ""}` },
            solution: [
              ...(back ? [`Along the line from ${west} to ${east} two arrows are opposite: ${num(x + back)} − ${num(back)} = ${num(x)} N/C is left, to the ${east}.`] : [`Each charge makes its field as if it were alone: ${num(x)} N/C to the ${east}, and ${num(y)} N/C to the ${north}.`]),
              back ? `Across that line there are ${num(y)} N/C to the ${north}. Laid tip to tail, the two are the short sides of a right triangle.` : "The two arrows are at a right angle. Laid tip to tail, they are the short sides of a right triangle.",
              `√(${num(x)}² + ${num(y)}²) = ${num(v)} N/C.`,
              ...(force ? [`The field is the push on each coulomb. The ball has ${nano(q)} C, so F = q E = ${nano(q)} × ${num(v)} = ${num(q * v * 1e-9)} N, which is ${amount(at(v), "millionth")}.`] : []),
            ],
            sense: `The total field, ${num(v)}, is longer than ${num(Math.max(x, y))} and shorter than ${num(x + y)}, as the long side of a triangle has to be.`,
            proof: () => at(x / Math.cos(Math.atan2(y, x))),
          };
        }
        const q1 = r.int(1, 12), q2 = r.int(1, 12), r1 = r.pick([0.1, 0.2, 0.3, 0.6]), r2 = r.pick([0.1, 0.2, 0.3, 0.6]), E1 = (9 * q1) / (r1 * r1), E2 = (9 * q2) / (r2 * r2), v = Math.hypot(E1, E2), minus = r.chance(0.35);
        if (Math.max(E1, E2) > 5 * Math.min(E1, E2)) return null;
        const V1 = (9 * q1) / r1, V2 = (9 * q2) / r2, gone = Math.abs(E1 - E2) < 1e-6 ? 0 : Math.abs(E1 - E2);
        return {
          question: `A ball with ${minus ? "+" : ""}${bil(q1)} sits ${num(r1 * 100)} cm to the west of a spot. Another one with ${more(minus ? -q2 : q2)} sits ${num(r2 * 100)} cm to the south of it. How strong is the field at the spot? Use k = 9 × 10⁹.`,
          right: { value: v, why: `The two fields are ${num(E1)} and ${num(E2)} N/C, at a right angle. √(${num(E1)}² + ${num(E2)}²) = ${num(v)} N/C.` },
          wrong: [
            { value: E1 + E2, why: "You added the lengths. One arrow points along the line from west to east, the other along the line from south to north.", mistake: "arrows-as-numbers", work: [`${num(E1)} + ${num(E2)} = ${num(E1 + E2)}`] },
            ...(minus ? [{ value: gone, why: "You took one from the other because of the minus sign. The minus turns the second arrow around, but it still stands at a right angle to the first.", mistake: "arrows-as-numbers", work: [`${num(Math.max(E1, E2))} − ${num(Math.min(E1, E2))} = ${num(gone)}`] }] : []),
            { value: Math.hypot(V1, V2), why: "You divided by the distance once. That gives volts. For the field divide by the distance squared.", mistake: "field-or-potential", work: [`9 × ${q1} / ${per(r1)} = ${num(V1)} and 9 × ${q2} / ${per(r2)} = ${num(V2)}`, `√(${num(V1)}² + ${num(V2)}²) = ${num(Math.hypot(V1, V2))}`] },
            { value: Math.max(E1, E2), why: "That is only the stronger one of the two fields.", mistake: "part-left-out", work: [`The larger one: ${num(Math.max(E1, E2))}`] },
          ],
          typed: { unit: "N/C", hint: "Work out k q / r² for each ball alone, with r in meters. Then draw the two arrows." },
          solution: [
            `The first ball alone: 9 × 10⁹ × ${nano(q1)} / ${per(r1)}² = ${num(E1)} N/C, pointing east, away from the ball.`,
            `The second one alone: 9 × 10⁹ × ${nano(q2)} / ${per(r2)}² = ${num(E2)} N/C, pointing ${minus ? "south, toward the minus charge" : "north, away from the ball"}.`,
            "The two arrows are at a right angle, so they are the short sides of a right triangle.",
            `√(${num(E1)}² + ${num(E2)}²) = ${num(v)} N/C.`,
          ],
          sense: `More than ${num(Math.max(E1, E2))} and less than ${num(E1 + E2)}, as it has to be at a right angle.${minus ? " The minus changes only the direction, not the strength." : ""}`,
          // Another way: the potential around the spot, and how steep it is in each direction.
          proof: () => { const s = minus ? -1 : 1, phi = (x: number, y: number) => (K * q1 * 1e-9) / Math.hypot(x + r1, y) + (s * K * q2 * 1e-9) / Math.hypot(x, y + r2), h = 1e-5, gx = (phi(h, 0) - phi(-h, 0)) / (2 * h), gy = (phi(0, h) - phi(0, -h)) / (2 * h), t = Math.atan2(gy, gx); return Math.abs(gx * Math.cos(t) + gy * Math.sin(t)); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 2) {
        const [a0, h0, c0] = r.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15]] as const), q = r.int(1, 20), unlike = r.chance(0.5), far = c0 / 100, one = (9 * q) / (far * far), mine = unlike ? a0 : h0, other = unlike ? h0 : a0, E = (2 * one * mine) / c0;
        return {
          question: `Two small balls sit ${cm(2 * a0)} apart. One carries ${unlike ? "+" : ""}${bil(q)}, the other ${unlike ? more(-q) : "the same"}. A spot lies ${cm(h0)} straight above the middle between them. How strong is the field there? Use k = 9 × 10⁹.`,
          right: { value: E, why: `Each ball is ${cm(c0)} away and makes ${num(one)} N/C. Only the parts ${unlike ? "along the line of the balls" : "straight up"} add up, ${mine}/${c0} of each: 2 × ${num(one)} × ${mine} / ${c0} = ${num(E)} N/C.` },
          wrong: [
            { value: 2 * one, why: "You added the whole arrows. They are slanted in different directions, so a part of them cancels.", mistake: "arrows-as-numbers", work: [`2 × ${num(one)} = ${num(2 * one)}`] },
            { value: (2 * one * other) / c0, why: `Those are the parts ${unlike ? "straight up and down" : "along the line of the balls"}. Look at the two arrows: just these parts are opposite and cancel.`, mistake: "upside-down", work: [`2 × ${num(one)} × ${other} / ${c0} = ${num((2 * one * other) / c0)}`] },
            { value: (one * mine) / c0, why: "That is what one ball gives. The other one adds the same again.", mistake: "part-left-out", work: [`${num(one)} × ${mine} / ${c0} = ${num((one * mine) / c0)}`] },
            { value: (18 * q) / (h0 / 100) ** 2, why: `You used the height of ${cm(h0)} as the distance. The balls are farther away than that, along the slanted lines.`, mistake: "part-left-out", work: [`2 × 9 × ${q} / ${per(h0 / 100)}² = ${num((18 * q) / (h0 / 100) ** 2)}`] },
          ],
          typed: { unit: "N/C", hint: `How far is the spot from each ball? Draw both arrows there${unlike ? ", one away from the plus and one toward the minus" : ""}. Which parts cancel?` },
          solution: [
            `The spot is √(${a0}² + ${h0}²) = ${c0} cm from each ball, so each makes 9 × 10⁹ × ${nano(q)} / ${per(far)}² = ${num(one)} N/C.`,
            unlike ? "Draw them. The plus pushes away from itself, upward and across. The minus pulls toward itself, downward and across the same way." : "Draw them. Both point away from the balls, both slanted upward, but one leans to the left and the other to the right.",
            unlike ? "The parts up and down are opposite and cancel. The parts along the line of the balls point the same way and add up." : "The parts to the left and right are opposite and cancel. The parts upward add up.",
            `The slanted line is ${c0} long, with ${a0} along the line of the balls and ${h0} upward. So ${mine}/${c0} of each arrow counts: 2 × ${num(one)} × ${mine} / ${c0} = ${num(E)} N/C.`,
          ],
          sense: unlike ? "It points from the side of the plus to the side of the minus, as it does everywhere on the plane in the middle." : "In the exact middle between the balls it would be zero, and far away it fades again. Somewhere in between it is strongest.",
          proof: () => { const a = a0 / 100, h = h0 / 100, Q = q * 1e-9; return Math.abs(unlike ? slope((x) => climb(Q, Math.hypot(x + a, h)) - climb(Q, Math.hypot(x - a, h)), 0, 1e-4) : slope((y) => 2 * climb(Q, Math.hypot(a, y)), h, 1e-4)); },
        };
      }
      const [A, B] = r.pick([[4, 1], [9, 1], [16, 1], [9, 4], [25, 4], [16, 9], [25, 9], [36, 1], [2, 1], [3, 1], [5, 2], [8, 3]] as const), times = r.pick([1, 2, 3]), d = r.pick([6, 9, 10, 12, 15, 20, 24, 30, 40]), P = A * times, S = B * times, root = Math.sqrt(A / B), whole = Number.isInteger(root * 2);
      if (kind === 0) {
        const x = (d * root) / (root + 1), fromBig = r.chance(0.5), value = fromBig ? x : d - x, evenly = (d * (fromBig ? A : B)) / (A + B), swap = d - value;
        return {
          question: `Two small plus charges are fixed ${cm(d)} apart. One has ${bil(P)}, the other ${more(S)}. At one place between them a third charge would feel no push at all. How far is it from the ${fromBig ? "larger" : "smaller"} charge, in centimeters?`,
          right: { value, why: `The quiet spot is √(${P} / ${S}) = ${num(root)} times as far from the larger charge as from the smaller one: ${num(x)} cm and ${num(d - x)} cm.` },
          wrong: [
            { value: evenly, why: `You divided the ${cm(d)} in the ratio of the charges. But the push falls off with the square of the distance, so the distances go as the roots.`, mistake: "grows-evenly", work: [`${d} × ${fromBig ? P : S} / ${P + S} = ${num(evenly)} cm`] },
            { value: d / 2, why: "In the middle the distances are equal, but the charges are not. The larger one wins there.", mistake: "part-left-out", work: [`${d} / 2 = ${num(d / 2)} cm`] },
            { value: swap, why: `The two distances changed places. The quiet spot has to be closer to the smaller charge, for a weak charge can keep up only from nearby.`, mistake: "upside-down", work: [`${num(d)} − ${num(value, 4)} = ${num(swap)} cm`] },
          ],
          typed: { unit: "cm", hint: "Both pushes must be equally strong there: q₁ / r₁² = q₂ / r₂². Take the root on both sides." },
          solution: [
            "Between two plus charges the two pushes are opposite, so they can cancel. They do where they are equally strong.",
            `With distances r₁ to the larger and r₂ to the smaller charge: ${P} / r₁² = ${S} / r₂². The constant k is the same on both sides and drops out.`,
            `So r₁² / r₂² = ${S === 1 ? P : `${P} / ${S}`}${whole && S > 1 ? ` = ${num(A / B)}` : ""}, and r₁ / r₂ = ${num(root, 4)}.`,
            `Together the two distances are ${cm(d)}. So r₂ = ${d} / (${num(root, 4)} + 1) = ${num(d - x)} cm and r₁ = ${num(x)} cm.`,
          ],
          sense: `Check it with the charges in billionths: ${P} / ${per(x, 4)}² = ${num(P / (x * x))} and ${S} / ${per(d - x, 4)}² = ${num(S / ((d - x) * (d - x)))}. They match.`,
          proof: () => { const spot = solve((y) => slope((s) => A / s + B / (d - s), y, 1e-4), d * 0.02, d * 0.98); return fromBig ? spot : d - spot; },
        };
      }
      const y = d / (root - 1), between = d / (root + 1), ask = r.chance(0.6), value = ask ? y : y + d;
      if (y > 120) return null;
      return {
        question: `A charge of +${bil(P)} and one of ${num(-S)} ${S === 1 ? "billionth" : "billionths"} are fixed ${cm(d)} apart. Somewhere on the straight line through both a third charge would feel no push at all. How far is this spot from the ${ask ? "minus" : "plus"} charge, in centimeters?`,
        right: { value, why: `It lies beyond the minus charge, where the arrows are opposite. It is ${num(root)} times as far from the plus as from the minus: ${num(y + d)} cm and ${num(y)} cm.` },
        wrong: [
          { value: ask ? between : d - between, why: "That spot lies between the two. But there both arrows point the same way, from plus to minus, so they can never cancel.", mistake: "sign-dropped", work: [`${d} / (${num(root, 4)} + 1) = ${num(between)} cm from the minus charge`, ...(ask ? [] : [`${d} − ${num(between, 4)} = ${num(d - between)} cm from the plus charge`])] },
          { value: ask ? (d * S) / (P - S) : (d * P) / (P - S), why: "You went by the ratio of the charges. The push falls off with the square of the distance, so the root of that ratio counts.", mistake: "grows-evenly", work: [`${d} × ${ask ? S : P} / (${P} − ${S}) = ${num(ask ? (d * S) / (P - S) : (d * P) / (P - S))} cm`] },
          { value: ask ? y + d : y, why: `That is how far it is from the ${ask ? "plus" : "minus"} charge.`, mistake: "stopped-early", work: [`${ask ? `${num(y)} + ${d}` : `${d} / (${num(root, 4)} − 1)`} = ${num(ask ? y + d : y)} cm`] },
        ],
        typed: { unit: "cm", hint: "First ask on which side of the two charges their arrows are opposite at all. Then the weaker charge must be the nearer one." },
        solution: [
          "Between the two, the plus pushes toward the minus and the minus pulls the same way. Nothing cancels there.",
          "Outside, the arrows are opposite. To keep up with the larger charge, the smaller one must be nearer. So the spot lies beyond the minus charge.",
          `Call its distance from the minus charge s. Then ${P} / (s + ${d})² = ${S} / s², and with roots s + ${d} = ${num(root, 4)} × s.`,
          `So s = ${d} / (${num(root, 4)} − 1) = ${num(y)} cm from the minus charge, and ${num(y + d)} cm from the plus charge.`,
        ],
        sense: `Farther out still, the pair looks like a single charge of +${num(P - S)} and pushes outward. Close to the minus charge the pull inward wins. In between there must be a spot with neither.`,
        proof: () => { const spot = solve((s) => slope((u) => A / (d + u) - B / u, s, s * 1e-4), d * 0.02, d * 200); return ask ? spot : spot + d; },
      };
    },
  },
  {
    id: "volts-are-a-price", name: "Volts are joules for each coulomb",
    spot: "A charge goes from one voltage to another. The question asks for the energy, or how fast something ends up.",
    teach: [
      "Think of a toll gate with a sign: 12 joules for every coulomb. Take 1 coulomb through and you pay 12 J. Take 5 coulombs and you pay 60 J. That sign is the voltage. It says nothing about how much you carry, only what each coulomb costs. So energy = charge × voltage.",
      "On the way back the field pays you. A battery is the place where charge is lifted, and the lamp is where it runs down again and hands its energy over. For a minus charge everything is turned around: it costs energy to go down, and it runs up by itself.",
      "If nothing stands in the way, as in an empty tube, the whole payment becomes motion: q V = ½ m v². An electron has so little mass that a mere 100 volts bring it to 6 million meters per second.",
    ],
    see: {
      demo: { plot: "voltsum" },
      guess: "Both balls carry 2 nC. You bring one billionth of a coulomb from far away to the middle between them. Read the voltage there and work out the energy it takes. Then guess what the same trip costs if the right ball carries −2 nC.",
      saw: "With two plus charges the middle is at 1,800 V, so the trip costs 1,800 × 10⁻⁹ J, not even two millionths of a joule. With plus and minus the middle is at 0 V, and the trip costs nothing in all, though the bead is pushed hard on the way.",
    },
    plan: [
      "Write down the two voltages, at the start and at the end, with their signs.",
      "Take the difference, end minus start. That is the price for each coulomb.",
      "Multiply by the charge, with its sign. Plus means that you pay, minus that the field pays.",
      "If something is let go, what the field pays becomes ½ m v². Solve for v, with the root last.",
    ],
    say: {
      ask: "A static spark from a door handle has 10,000 volts, and a car battery only 12. Why is the battery the one that can start an engine?",
      points: ["Volts say how much energy there is for each coulomb", "The spark moves only a tiny charge, about a millionth of a coulomb", "The battery can move hundreds of coulombs", "Energy is charge times voltage"],
      model: "The volts only say how much energy there is for each coulomb. In the spark there are a lot of joules for each coulomb, but only about a millionth of a coulomb moves, so it is hardly any energy. The battery gives only 12 joules to each coulomb, but it can move hundreds of coulombs. What counts is charge times voltage.",
    },
    step: "Height for charges",
    before: { lesson: "work", what: "work as force times way, and the energy of motion ½ m v²" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [what, V, charges] = r.pick([["A phone battery", 3.8, [500, 1000, 2000, 5000, 10000, 14000]], ["A car battery", 12, [100, 150, 200, 250, 300, 500]], ["The battery of an electric bicycle", 36, [500, 1000, 2000, 5000, 20000]], ["A flashlight battery", 1.5, [20, 30, 50, 80, 200, 400]], ["A 9 volt battery", 9, [5, 10, 20, 40, 50, 100]], ["A solar cell", 0.6, [30, 50, 100, 200, 500]], ["A laptop battery", 11, [200, 500, 1000, 2000, 10000]], ["The battery of a power drill", 18, [50, 100, 200, 500, 1000]]] as const), q = r.pick(charges), W = q * V, ask = what !== "A 9 volt battery" && r.chance(0.4);
        if (!ask) return {
          question: `${what} moves ${num(q)} coulombs of charge up through ${V} volts. How much energy does that take?`,
          right: { value: W, why: `Every coulomb takes ${V} joules, and there are ${num(q)}: ${num(q)} × ${V} = ${num(W)} J.` },
          wrong: [
            { value: q / V, why: "You divided. But more volts mean more energy for each coulomb, not less.", mistake: "upside-down", work: [`${num(q)} / ${V} = ${num(q / V)}`] },
            { value: V, why: `${V} joules is the price for one coulomb. Here ${num(q)} of them go through.`, mistake: "part-left-out", work: [`${V} volts, so ${V} joules`] },
            { value: V / q, why: "You divided the voltage by the charge. A volt is a joule for each coulomb, so multiply by the coulombs.", mistake: "upside-down", work: [`${V} / ${per(q)} = ${num(V / q)}`] },
          ],
          typed: { unit: "J", hint: "One volt is one joule for each coulomb." },
          solution: [`${V} volts means that each coulomb takes ${V} joules.`, `${num(q)} coulombs take ${num(q)} × ${V} = ${num(W)} joules.`],
          sense: `With ${num(W)} joules you could lift 1 kg by ${num(W / g, 2)} meters.`,
          proof: () => carry(q, V),
        };
        return {
          question: `${what} hands over ${num(W)} joules while ${num(q)} coulombs flow through it. What is its voltage?`,
          right: { value: V, why: `Volts are joules for each coulomb: ${num(W)} / ${per(q)} = ${V} V.` },
          wrong: [
            { value: q / W, why: "That is coulombs for each joule. Volts are the other way around.", mistake: "upside-down", work: [`${num(q)} / ${per(W)} = ${num(q / W)}`] },
            { value: W * q, why: "You multiplied. If more charge shares the same energy, each coulomb gets less, not more.", mistake: "upside-down", work: [`${num(W)} × ${num(q)} = ${num(W * q)}`] },
            { value: W, why: `That is the energy of all ${num(q)} coulombs together. The voltage is the share of one.`, mistake: "part-left-out", work: [`${num(W)} joules, so ${num(W)} volts`] },
          ],
          typed: { unit: "V", hint: "How many joules does each single coulomb carry?" },
          solution: ["The voltage says how many joules each coulomb gets.", `${num(W)} joules shared among ${num(q)} coulombs: ${num(W)} / ${per(q)} = ${V} joules for each, so ${V} volts.`],
          sense: V < 1 ? "A single solar cell gives only about half a volt, so this fits. A panel joins many of them in a row." : `Batteries reach from one or two volts in a flashlight to several hundred in an electric car, so ${V} V fits.`,
          proof: () => solve((v) => carry(q, v) - W, 0, 1000),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const a = 10 * r.int(-12, 20), b = 10 * r.int(-12, 30), q = r.pick([-5, -4, -3, -2, 2, 3, 4, 5, 6]), dV = b - a, W = q * dV, unit = "billionths of a joule";
          if (Math.abs(dV) < 30 || a === 0 || b === 0) return null;
          const thing = r.pick(["a charged foil ball", "a charged cork ball", "a charged paper ball", "a small charged ball"]), par = (n: number) => (n < 0 ? `(${num(n)})` : num(n));
          return {
            question: `You carry ${thing} from a place at ${num(a)} V to a place at ${num(b)} V. Its charge is ${amount(q, "billionth", signed)} of a coulomb. How much work do you do against the field? Minus means that the field does the work.`,
            right: { text: `${num(W)} ${unit}`, value: W, why: `W = q (φ₂ − φ₁) = ${par(q)} × (${num(b)} − ${par(a)}) = ${par(q)} × ${par(dV)} = ${num(W)}.` },
            wrong: [
              { text: `${num(-W)} ${unit}`, value: -W, why: q < 0 ? "The size is right. But this charge is minus, and for minus charges uphill and downhill change places." : "The size is right. But you took the start minus the end. It is the end minus the start.", mistake: "sign-dropped", work: [q < 0 ? `${num(-q)} × ${par(dV)} = ${num(-W)}` : `${q} × (${num(a)} − ${par(b)}) = ${num(-W)}`] },
              { text: `${num(q * b)} ${unit}`, value: q * b, why: `You used only the ${num(b)} V at the end. The trip did not begin at zero but at ${num(a)} V.`, mistake: "part-left-out", work: [`${par(q)} × ${par(b)} = ${num(q * b)}`] },
              { text: `${num(q * (a + b))} ${unit}`, value: q * (a + b), why: "You added the two voltages. What counts is how far it is from one to the other.", mistake: "sign-dropped", work: [`${par(q)} × (${num(b)} + ${par(a)}) = ${num(q * (a + b))}`] },
            ],
            solution: [
              `From ${num(a)} V to ${num(b)} V the voltage changes by ${num(b)} − ${par(a)} = ${num(dV)} V. That is the price for each coulomb of plus charge.`,
              `Times the charge, with its sign: ${par(q)} × ${par(dV)} = ${num(W)}. The charge was in billionths of a coulomb, so this is in billionths of a joule.`,
              W > 0 ? "It is above zero, so you have to push." : "It is below zero, so the field does the work, and you have to hold the thing back.",
            ],
            sense: `Check the sign: a ${q > 0 ? "plus" : "minus"} charge goes by itself toward ${q > 0 ? "lower" : "higher"} voltage, and here it went to a ${dV > 0 ? "higher" : "lower"} one.`,
            // Another way: go the way in a thousand small steps, and pay at each one the push times the step.
            proof: () => { const way = 2, E = -dV / way; let paid = 0; for (let i = 0; i < 1000; i++) paid += -q * E * (way / 1000); return round(paid, 9); },
          };
        }
        const [what, m, z, volts] = r.pick([["An electron", ELECTRON, 1, [10, 20, 50, 80, 100, 150, 200, 250, 300, 400, 500, 800, 1000, 1500, 2000]], ["A proton", 1.67e-27, 1, [100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000]], ["A helium nucleus with two plus charges", 6.64e-27, 2, [500, 1000, 2000, 5000, 10000, 50000, 100000]]] as const), V = r.pick(volts), W = z * e * V, v = Math.sqrt((2 * W) / m), v2 = (2 * W) / m;
        const million = v / 1e6, charge = z === 1 ? "1.6 × 10⁻¹⁹" : "3.2 × 10⁻¹⁹", small = million < 1, shown = small ? v / 1000 : million;
        return {
          question: `${what} starts from rest in an empty tube and is pulled through ${num(V)} volts. How fast is it then, in ${small ? "kilometers" : "millions of meters"} per second? Its charge is ${charge} C and its mass ${num(m)} kg.`,
          right: { value: shown, why: `q V = ${num(W)} J becomes ½ m v². So v² = 2 × ${num(W)} / ${per(m)} = ${num(v2)}, and v = ${num(v)} m/s.` },
          wrong: [
            { value: shown / Math.SQRT2, why: "The ½ in the energy of motion was left out, so the 2 is missing under the root.", mistake: "part-left-out", work: [`v = √(${num(W)} / ${per(m)}) = ${num(v / Math.SQRT2)} m/s`] },
            { value: small ? v2 / 1000 : v2 / 1e6, why: "That is the speed squared. The root is still missing.", mistake: "stopped-early", work: [`v² = 2 × ${num(W)} / ${per(m)} = ${num(v2)}`] },
            { value: shown * 1000 ** (small ? 1 : 2), why: `The size in meters per second is right. The question asks for ${small ? "kilometers" : "millions of meters"} per second.`, mistake: "powers-of-ten", work: [`v = ${num(v)} m/s`] },
          ],
          typed: { unit: small ? "km/s" : "million m/s", hint: "The field pays q V. All of it becomes energy of motion, ½ m v²." },
          solution: [
            `The field pays V joules for each coulomb. With ${charge} C that is ${charge} × ${num(V)} = ${num(W)} J.`,
            "Nothing is lost on the way, so all of it becomes motion: ½ m v² = q V.",
            `v² = 2 × ${num(W)} / ${per(m)} = ${num(v2)}.`,
            `The root is ${num(v)} m/s, which is ${num(shown)} ${small ? "kilometers" : "million meters"} per second.`,
          ],
          sense: `That is ${num((v / 2.998e8) * 100, 2)} percent of the speed of light, so ½ m v² is still good enough.`,
          // Another way: let the field push it over a gap of 2 cm, in small steps of time.
          proof: () => { const gap = 0.02, a = (z * e * V) / gap / m, T = Math.sqrt((2 * gap) / a); return moving({}, () => [a, 0], (b) => b.x >= gap, T / 5000).vx / (small ? 1000 : 1e6); },
        };
      }
      if (r.chance(0.4)) {
        const [metal, Z, A] = r.pick([["gold", 79, 197], ["silver", 47, 108], ["copper", 29, 64], ["tin", 50, 119], ["platinum", 78, 195], ["iron", 26, 56], ["lead", 82, 207]] as const), alpha = r.chance(0.5), MV = r.pick([0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4]), near = (K * Z * e) / (MV * 1e6), fm = near * 1e15;
        if (fm < 2 * 1.2 * Math.cbrt(A)) return null;
        const who = alpha ? "helium nucleus with 2 plus charges" : "proton", z = alpha ? 2 : 1, Ek = z * e * MV * 1e6;
        return {
          question: `A ${who} has been sped up from rest by ${num(MV)} million volts. It flies straight at the nucleus of ${metal === "iron" ? "an" : "a"} ${metal} atom, which holds ${Z} plus charges and stays in its place. How near does it get, in units of 10⁻¹⁵ m? Use k = 9 × 10⁹ and 1.6 × 10⁻¹⁹ C for one charge.`,
          right: { value: fm, why: `It turns around where the nucleus makes ${num(MV)} million volts. So k Q / r = V, and r = k Q / V = ${num(near)} m.` },
          wrong: [
            ...(alpha ? [{ value: fm * 2, why: "Its two charges make the push twice as strong, but they also gave it twice the energy. You counted them only once.", mistake: "part-left-out", work: [`energy: 1.6 × 10⁻¹⁹ × ${num(MV)} × 10⁶ = ${num(Ek / 2)} J`, `r = k q Q / energy = ${num(near * 2)} m`] }] : []),
            { value: fm / Z, why: `You gave the ${metal} nucleus one plus charge. It has ${Z}, and all of them push.`, mistake: "part-left-out", work: [`9 × 10⁹ × 1.6 × 10⁻¹⁹ / (${num(MV)} × 10⁶) = ${num(near / Z)} m`] },
            { value: Math.sqrt(near) * 1e15, why: "You used k q Q / r², which is a force. The energy to come that near is k q Q / r.", mistake: "field-or-potential", work: [`r² = ${num(near)}`, `r = ${num(Math.sqrt(near))} m`] },
            { value: fm / 2, why: "There is no ½ in the energy k q Q / r. The ½ belongs to the energy of motion, and that is already in the volts.", mistake: "upside-down", work: [`r = k Q / (2 V) = ${num(near / 2)} m`] },
          ],
          typed: { unit: "× 10⁻¹⁵ m", hint: "Where it turns around, all its energy of motion has been spent on climbing. How high must the potential be there?" },
          solution: [
            `Being sped up by V volts gives it the energy q V, with V = ${num(MV)} × 10⁶ volts.`,
            "On the way in it climbs the hill of the nucleus. At a distance r that costs q k Q / r. It turns around where everything is spent: q k Q / r = q V.",
            `Its own charge q stands on both sides and drops out. So r = k Q / V, with Q = ${Z} × 1.6 × 10⁻¹⁹ = ${num(Z * e)} C.`,
            `r = 9 × 10⁹ × ${num(Z * e)} / (${num(MV)} × 10⁶) = ${num(near)} m, which is ${num(fm)} × 10⁻¹⁵ m.`,
          ],
          sense: `The ${metal} nucleus itself has a radius of about ${num(1.2 * Math.cbrt(A), 2)} × 10⁻¹⁵ m, so it does not touch it. And the whole atom is more than ten thousand times as large as its nucleus.`,
          // Another way: add up push times step from far away until the energy is used up.
          proof: () => solve((x) => MV * 1e6 - climb(Z * e, x), near / 50, near * 50) * 1e15,
        };
      }
      const mg = r.pick([20, 40, 50, 80, 100, 200, 400]), q = r.pick([5, 8, 10, 12, 15]), Q = r.pick([20, 25, 30, 40]), near = r.pick([3, 4, 5, 6]), times = r.pick([2, 3, 4, 5]), far = near * times, m = mg * 1e-6, top = K * q * Q * 1e-18, U1 = top / (near / 100), U2 = top / (far / 100), v = Math.sqrt((2 * (U1 - U2)) / m);
      // A foam ball of 20 mg is about a centimeter across. More than 12 billionths would spark off into the air.
      if (mg < 40 && q > 12) return null;
      const wrongs = [
        { value: Math.sqrt((2 * U1) / m), why: `That is the speed very far away, when all the energy is paid out. At ${cm(far)} it is still ${num(U2)} J up the hill.`, mistake: "part-left-out", work: [`½ m v² = ${num(U1)}`, `v = ${num(Math.sqrt((2 * U1) / m))} m/s`] },
        { value: Math.sqrt((2 * top) / ((far - near) / 100) / m), why: "You put the difference of the two distances into k q Q / r. First work out the energy at each distance, then take the difference.", mistake: "upside-down", work: [`${num(top)} / ${per((far - near) / 100)} = ${num(top / ((far - near) / 100))} J`, `v = ${num(Math.sqrt((2 * top) / ((far - near) / 100) / m))} m/s`] },
        { value: v / Math.SQRT2, why: "The ½ in ½ m v² was left out.", mistake: "part-left-out", work: [`v = √(${num(U1 - U2)} / ${per(m)}) = ${num(v / Math.SQRT2)} m/s`] },
        { value: v * v, why: "That is the speed squared. The root is still missing.", mistake: "stopped-early", work: [`2 × ${num(U1 - U2)} / ${per(m)} = ${num(v * v)}`] },
      ];
      return {
        question: `A light foam ball of ${num(mg / 1000)} g with ${bil(q)} can slide on a smooth level track. A second ball with ${more(Q)} of the same sign is fixed on the track. The foam ball is let go from rest ${cm(near)} away from it, center to center. How fast is it when it is ${cm(far)} away? Use k = 9 × 10⁹.`,
        right: { value: v, why: `Its energy k q Q / r falls from ${num(U1)} J to ${num(U2)} J. The ${num(U1 - U2)} J become ½ m v², so v = ${num(v)} m/s.` },
        wrong: wrongs,
        typed: { unit: "m/s", hint: "The push gets weaker on the way, so do not use force times way. Use the energy k q Q / r at both distances." },
        solution: [
          "The push changes on the way, so let the energy do the work. Two charges at a distance r hold k q Q / r.",
          `k q Q = 9 × 10⁹ × ${nano(q)} × ${nano(Q)} = ${num(top)}. At the start the energy is ${num(top)} / ${per(near / 100)} = ${num(U1)} J, at ${cm(far)} it is ${num(top)} / ${per(far / 100)} = ${num(U2)} J.`,
          `The difference, ${num(U1 - U2)} J, has become motion: ½ m v², with m = ${num(m)} kg.`,
          `v² = 2 × ${num(U1 - U2)} / ${per(m)} = ${num(v * v)}, and v = ${num(v)} m/s.`,
        ],
        sense: `However far it flies, it cannot get faster than ${num(Math.sqrt((2 * U1) / m))} m/s. By now ${num((1 - 1 / times) * 100, 2)} percent of the energy is paid out.`,
        // Another way: follow the foam ball step by step, with the push it feels at each place.
        proof: () => moving({ x: near / 100 }, (b) => [top / (m * b.x * b.x), 0], (b) => b.x >= far / 100, near / 100 / v / 2000).vx,
      };
    },
  },
  {
    id: "hill-of-a-charge", name: "The voltage around charges",
    spot: "The question gives charges and distances and asks for the potential, the voltage at a spot, or for a place where it is zero.",
    teach: [
      "Take a ball with one billionth of a coulomb. For it k q is 9. So the potential is 9 V at 1 m, 4.5 V at 2 m, 3 V at 3 m and 1 V at 9 m. Now read this as a price list. To bring one coulomb from 9 m to 3 m costs 2 joules. The short way from 3 m to 1 m costs 6. Close in, every step is costly, because the push is strong there.",
      "Why divide by r only once, when the push goes with r twice? A cost is push times way. The push falls as 1/r². But the stretch over which it changes much gets longer in step with r: around 1 m it is about a meter, around 10 m about ten. So the cost goes as 1/r² times r, and that is 1/r.",
      "With several charges, add the prices. A minus charge gives a discount, so its number is minus. And that is all. A price has no direction, so it does not matter whether a charge is on your left, on your right or above you.",
    ],
    see: {
      demo: { plot: "atomsize" },
      guess: "An electron sits near one proton. Its electric energy follows the potential of the proton, k q / r. Its energy of motion happens to go as 1/r². Set the size to 0.1 nm and read both. Then guess both at 0.2 nm.",
      saw: "The electric energy goes from −14.4 to −7.2 eV: twice the distance, half as much. The energy of motion goes from 3.8 to about 1 eV, a quarter. That is how 1/r and 1/r² differ, side by side.",
    },
    plan: [
      "Mark the spot. Measure how far it is from each charge, in meters.",
      "For each charge work out k q / r, dividing by r once and keeping the sign of the charge.",
      "Add the numbers. No arrows, no triangles.",
      "If you want a charge or a distance, solve φ = k q / r for it.",
      "Close to plus it must be high, close to minus low, far from everything nearly zero.",
    ],
    say: {
      ask: "Around a charge the field falls off with the square of the distance. Why does the potential fall off only with the distance itself?",
      points: ["The potential is the work for each coulomb to come from far away", "Work is push times way", "The push goes as 1/r², and the stretch that matters is about r long", "Together that makes 1/r"],
      model: "The potential is what it costs to bring one coulomb from far away. A cost is push times way. Twice as far out the push is four times weaker, but the stretch over which you feel it is twice as long. Four times weaker and twice as long makes half the cost. So the potential goes as one over the distance.",
    },
    step: "The hill around one charge",
    before: { lesson: "conservative-forces", what: "adding numbers instead of arrows, for the potential of gravity" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [thing, charges, gaps] = r.pick([["ping-pong ball", [10, 15, 20, 30, 40, 50], [0.1, 0.15, 0.2, 0.3, 0.45, 0.5, 0.6]], ["bead", [1, 2, 3], [0.02, 0.03, 0.05, 0.06, 0.1, 0.15]], ["balloon", [50, 80, 100, 120, 200], [0.3, 0.5, 0.6, 0.9, 1.5, 2]], ["foil ball", [5, 8, 10, 12, 20], [0.05, 0.1, 0.12, 0.2, 0.3]]] as const), q = r.pick(charges), d = r.pick(gaps), V = (9 * q) / d, away = d < 0.3 ? cm(d * 100) : `${num(d)} m`, top = `9 × 10⁹ × ${nano(q)} = ${num(9 * q)}`;
        const cmWrong = d < 0.3 ? [{ value: V / 100, why: `The ${num(d * 100)} centimeters went in as they stood there. The number k is made for meters.`, mistake: "powers-of-ten", work: [`${num(9 * q)} / ${per(d * 100)} = ${num(V / 100)}`] }] : [];
        if (r.chance(0.6)) return {
          question: `A small ${thing} carries ${bil(q)}. How high is the potential ${away} from its center? Use k = 9 × 10⁹.`,
          right: { value: V, why: `φ = k q / r. ${top}, and ${num(9 * q)} / ${per(d)} = ${num(V)} V.` },
          wrong: [
            { value: V / d, why: "You divided by the distance twice. That gives the field, in volts per meter.", mistake: "field-or-potential", work: [`${num(9 * q)} / ${per(d)}² = ${num(V / d)}`] },
            ...cmWrong,
            { value: 9 * q, why: "That is the potential at 1 m. Here the distance is another one.", mistake: "stopped-early", work: [top] },
            { value: 9 * q * d, why: "You multiplied by the distance. But closer to the charge the potential must be higher.", mistake: "upside-down", work: [`${num(9 * q)} × ${num(d)} = ${num(9 * q * d)}`] },
          ],
          typed: { unit: "V", hint: "φ = k q / r. Divide by the distance in meters, and only once." },
          solution: [`The potential of one charge is φ = k q / r.`, `${top}.`, `Divided by the distance in meters: ${num(9 * q)} / ${per(d)} = ${num(V)} V.`],
          sense: "Thousands of volts are normal when you rub things, and they do no harm, because so little charge is behind them.",
          proof: () => climb(q * 1e-9, d),
        };
        return {
          question: `The potential ${away} from the center of a small charged ${thing} is ${num(V)} V. How many billionths of a coulomb does it carry? Use k = 9 × 10⁹.`,
          right: { value: q, why: `q = φ r / k = ${num(V)} × ${num(d)} / (9 × 10⁹) = ${num(q * 1e-9)} C.` },
          wrong: [
            { value: q * d, why: "You used the distance twice. That belongs to the field. The potential has it only once.", mistake: "field-or-potential", work: [`${num(V)} × ${num(d)}² / (9 × 10⁹) = ${num(q * d * 1e-9)} C`] },
            ...(d < 0.3 ? [{ value: q * 100, why: `The ${num(d * 100)} centimeters went in as they stood there. The number k is made for meters.`, mistake: "powers-of-ten", work: [`${num(V)} × ${num(d * 100)} / (9 × 10⁹) = ${num(q * 1e-7)} C`] }] : []),
            { value: q / d / d, why: "You divided by the distance. But for the same potential farther out there must be more charge.", mistake: "upside-down", work: [`${num(V)} / ${per(d)} / (9 × 10⁹) = ${num((q / d / d) * 1e-9)} C`] },
          ],
          typed: { unit: "nC", hint: "Solve φ = k q / r for q. 1 nC is a billionth of a coulomb." },
          solution: ["From φ = k q / r follows q = φ r / k.", `φ r = ${num(V)} × ${num(d)} = ${num(V * d)}.`, `${num(V * d)} / (9 × 10⁹) = ${num(q * 1e-9)} C, which is ${more(q)}.`],
          sense: `The voltage is above zero, so the ${thing} is plus: about ${num((q * 1e-9) / e, 2)} electrons are missing on it.`,
          proof: () => solve((c) => climb(c * 1e-9, d) - V, 0, 1000),
        };
      }
      if (level === 2) {
        const n = r.chance(0.35) ? 3 : 2, spots = r.pick([["to the left of it", "to the right of it", "above it"], ["to the west", "to the east", "to the north"], ["to the left of it", "above it", "below it"], ["to the west", "to the north", "to the south"]] as const);
        const balls = Array.from({ length: n }, () => ({ q: r.pick([-12, -10, -8, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 8, 10, 12]), d: r.pick([0.1, 0.2, 0.3, 0.5, 0.6, 0.9, 1]) }));
        const parts = balls.map((b) => (9 * b.q) / b.d), V = parts.reduce((a, b) => a + b), sizes = parts.map(Math.abs), all = sizes.reduce((a, b) => a + b), minus = balls.some((b) => b.q < 0), E = balls.map((b) => (9 * b.q) / (b.d * b.d)).reduce((a, b) => a + b);
        if (Math.max(...sizes) > 8 * Math.min(...sizes) || balls.every((b) => b.q < 0)) return null;
        const par = (x: number) => (x < 0 ? `(${num(x)})` : num(x)), side = parts[0] - parts[1], list = balls.map((b, i) => `${signed(b.q)} ${Math.abs(b.q) === 1 ? "billionth" : "billionths"}${i ? "" : " of a coulomb"} lies ${num(b.d)} m ${spots[i]}`);
        return {
          question: `Look at a spot between some small charged balls. One with ${list[0]}, ${n === 3 ? "one" : "and one"} with ${list[1]}${n === 3 ? `, and one with ${list[2]}` : ""}. How high is the potential at the spot? Use k = 9 × 10⁹.`,
          right: { text: `${num(V)} V`, value: V, why: `Add k q / r for each, with signs: ${parts.map((p, i) => (i ? `${p < 0 ? "−" : "+"} ${num(Math.abs(p))}` : num(p))).join(" ")} = ${num(V)} V. Directions do not come in.` },
          wrong: [
            ...(minus ? [{ text: `${num(all)} V`, value: all, why: balls.filter((b) => b.q < 0).length > 1 ? "You counted the minus charges as if they were plus. They lower the potential." : "You counted the minus charge as if it were plus. It lowers the potential.", mistake: "sign-dropped", work: [`${sizes.map((s) => num(s)).join(" + ")} = ${num(all)} V`] }] : []),
            ...(n === 2 ? [{ text: `${num(side)} V`, value: side, why: "You let the two work against each other because they are on different sides. That is right for fields. A potential has no direction.", mistake: "heights-as-arrows", work: [`${num(parts[0])} − ${par(parts[1])} = ${num(side)} V`] }] : []),
            { text: `${num(Math.hypot(...parts))} V`, value: Math.hypot(...parts), why: "You used Pythagoras, as for arrows. Potentials are plain numbers, so add them plainly.", mistake: "heights-as-arrows", work: [`√(${sizes.map((s) => `${num(s)}²`).join(" + ")}) = ${num(Math.hypot(...parts))} V`] },
            { text: `${num(E)} V`, value: E, why: "You divided by each distance twice. That belongs to the field. The potential has the distance once.", mistake: "field-or-potential", work: [...balls.map((b) => `9 × ${par(b.q)} / ${per(b.d)}² = ${num((9 * b.q) / (b.d * b.d))}`), `Together ${num(E)}`] },
          ],
          solution: [
            "Each charge makes its own potential k q / r at the spot, as if it were alone.",
            ...(n === 2 ? balls.map((b, i) => `${i ? "The second" : "The first"}: 9 × ${par(b.q)} / ${per(b.d)} = ${num(parts[i])} V.`) : [`They are 9 × ${par(balls[0].q)} / ${per(balls[0].d)} = ${num(parts[0])} V, then ${num(parts[1])} V and ${num(parts[2])} V.`]),
            `Add them with their signs, whatever side they come from: ${parts.map((p, i) => (i ? `${p < 0 ? "−" : "+"} ${num(Math.abs(p))}` : num(p))).join(" ")} = ${num(V)} V.`,
          ],
          sense: V === 0 ? "Zero volts, and yet a charge there is pushed. Only the height is zero, not the slope." : `One coulomb brought here from far away would ${V > 0 ? "cost" : "give back"} ${amount(Math.abs(V), "joule")}.`,
          proof: () => { const sum = balls.reduce((all, b) => all + climb(b.q * 1e-9, b.d), 0); return Math.abs(sum) < 1e-6 ? 0 : sum; },
        };
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const V = r.pick([90, 120, 150, 180, 240, 300, 360, 450, 600, 900]), d = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 1.2, 1.5, 2, 2.5, 3]), E = V / d, q = (V * d) / 9;
        if (q > 100) return null;
        return {
          question: `At one spot near a small charged ball, with nothing else around, the potential is ${num(V)} V and the field is ${num(E)} V/m. How many billionths of a coulomb does the ball carry? Use k = 9 × 10⁹.`,
          right: { value: q, why: `φ / E = r = ${num(V)} / ${per(E)} = ${num(d)} m. Then q = φ r / k = ${num(q * 1e-9)} C.` },
          wrong: [
            { value: V / 9, why: `You took the distance as 1 m. The two numbers together tell you that it is ${num(d)} m.`, mistake: "part-left-out", work: [`${num(V)} / (9 × 10⁹) = ${num((V / 9) * 1e-9)} C`] },
            { value: (V * d * d) / 9, why: "You used the potential as if it went with 1/r². It has the distance once.", mistake: "field-or-potential", work: [`q = φ r² / k = ${num(((V * d * d) / 9) * 1e-9)} C`] },
            { value: V / d / 9, why: "The distance came out upside down. It is the potential divided by the field.", mistake: "upside-down", work: [`r = ${num(E)} / ${per(V)} = ${num(1 / d)}`, `q = ${num(V)} × ${num(1 / d)} / (9 × 10⁹) = ${num((V / d / 9) * 1e-9)} C`] },
          ],
          typed: { unit: "nC", hint: "Write down φ = k q / r and E = k q / r². What is left if you divide the first by the second?" },
          solution: [
            "One number is not enough: a small charge nearby and a large one far off can make the same potential. But we have two numbers.",
            `φ = k q / r and E = k q / r². Divide: φ / E = r = ${num(V)} / ${per(E)} = ${num(d)} m.`,
            `Then q = φ r / k = ${num(V)} × ${num(d)} / (9 × 10⁹) = ${num(q * 1e-9)} C, so ${more(q)}.`,
          ],
          sense: `Check the field: ${num(V)} / ${per(d)} = ${num(E)} V/m. It fits.`,
          proof: () => V / climb(1e-9, solve((s) => climb(1e-9, s) / -slope((u) => climb(1e-9, u), s, s * 1e-3) - V / E, d / 10, d * 10)),
        };
      }
      if (kind === 1) {
        const [name, radii] = r.pick([["The metal ball on top of a school's voltage machine", [8, 10, 12, 15]], ["The hollow metal ball of a spark machine", [15, 20, 25, 30, 40]], ["The metal dome in a science museum", [50, 60, 75, 100]], ["A metal ball on a glass foot", [4, 5, 6, 8]]] as const), R = r.pick(radii), air = r.pick([1, 1.5, 2, 2.5, 3]), V = air * R * 10;
        return {
          question: `${name} has a radius of ${cm(R)}. ${air === 3 ? "In dry air" : "In the damp and dusty air of this room"} sparks fly as soon as the field at its skin reaches ${num(air)} million V/m. Outside, the ball acts like a point charge at its center. What is the highest voltage it can have, in thousands of volts?`,
          right: { value: V, why: `At its skin E = k Q / R² and φ = k Q / R, so φ = E R = ${num(air)} × 10⁶ × ${num(R / 100)} = ${num(V * 1000)} V.` },
          wrong: [
            { value: V * (R / 100), why: "You multiplied by the radius twice. That gives k Q. The potential is k Q divided by R, so one R stays.", mistake: "field-or-potential", work: [`${num(air)} × 10⁶ × ${num(R / 100)}² = ${num(V * 10 * R)}`] },
            { value: V * 100, why: `The ${R} centimeters went in as they stood there. The field is in volts for each meter.`, mistake: "powers-of-ten", work: [`${num(air)} × 10⁶ × ${R} = ${num(V * 1e5)} V`] },
            { value: (air * 1e3) / (R / 100), why: "You divided by the radius. But a larger ball can hold a higher voltage, because its field is less crowded.", mistake: "upside-down", work: [`${num(air)} × 10⁶ / ${per(R / 100)} = ${num((air * 1e6) / (R / 100))} V`] },
          ],
          typed: { unit: "kV", hint: "Write down field and potential of a point charge at the distance R. How many times do you have to multiply the field by R to get the potential?" },
          solution: [
            "Outside, the ball acts like a point charge at its center. So at its skin E = k Q / R² and φ = k Q / R.",
            "The two differ by one factor R, so φ = E × R.",
            `With the largest possible field: ${num(air)} × 10⁶ × ${num(R / 100)} = ${num(V * 1000)} V, which is ${num(V)} thousand volts.`,
          ],
          sense: "That is why machines for high voltage have large, round, smooth domes. A thin wire at the same voltage would spray sparks at once.",
          proof: () => { const Q = solve((q) => shellPush(q, R / 100, (R / 100) * 1.5) * 1.5 ** 2 - air * 1e6, 0, 1); return climb(Q, R / 100) / 1000; },
        };
      }
      if (kind === 2) {
        const [Q, q] = r.pick([[2, 1], [3, 1], [4, 1], [9, 1], [5, 2], [3, 2], [5, 1], [7, 3], [6, 1], [8, 1]] as const), times = r.pick([1, 2, 3]), d = r.pick([6, 10, 12, 15, 20, 24, 30, 40, 50, 60]), fromPlus = r.chance(0.5), x = (d * Q) / (Q + q), value = fromPlus ? x : d - x, root = Math.sqrt(Q / q), P = Q * times, S = q * times, rooted = fromPlus ? (d * root) / (root + 1) : d / (root + 1);
        return {
          question: `A ball with +${bil(P)} and one with ${more(-S)} are ${cm(d)} apart. At one place on the line between them the potential is zero. How far is it from the ${fromPlus ? "plus" : "minus"} charge, in centimeters?`,
          right: { value, why: `There ${P} / r₁ = ${S} / r₂, so the distances are in the ratio ${P} to ${S}: ${num(x)} cm and ${num(d - x)} cm.` },
          wrong: [
            { value: rooted, why: "You took the root of the ratio of the charges. That is right for the field, with r squared. The potential has r only once.", mistake: "field-or-potential", work: [`r₁ / r₂ = √(${P} / ${S}) = ${num(root)}`, `${num(rooted)} cm`] },
            { value: d / 2, why: "In the middle the distances are equal, but the charges are not, so the plus wins there.", mistake: "part-left-out", work: [`${d} / 2 = ${num(d / 2)} cm`] },
            { value: d - value, why: "The two distances changed places. The zero has to be closer to the weaker charge.", mistake: "upside-down", work: [`${d} − ${num(value, 4)} = ${num(d - value)} cm`] },
          ],
          typed: { unit: "cm", hint: "The potential is a sum of two numbers, k q / r for each. When do they cancel?" },
          solution: [
            "The potential is the sum of two plain numbers, one plus and one minus. It is zero where they have the same size.",
            `So ${P} / r₁ = ${S} / r₂, with r₁ from the plus and r₂ from the minus charge. The number k drops out.`,
            `That means r₁ / r₂ = ${P} / ${S}, without any root. Together they are ${cm(d)}.`,
            `r₁ = ${d} × ${P} / ${P + S} = ${num(x)} cm, and r₂ = ${num(d - x)} cm.`,
          ],
          sense: "It is a place with zero volts, but not a quiet one. Both charges push a third one the same way there, toward the minus.",
          proof: () => { const spot = solve((s) => climb(Q * 1e-9, s) - climb(q * 1e-9, d - s), d * 0.01, d * 0.99); return fromPlus ? spot : d - spot; },
        };
      }
      const s = r.pick([10, 20, 30, 40, 50, 60]), alike = r.chance(0.25), first = r.int(1, 9), qs = Array.from({ length: 4 }, () => (alike ? first : r.pick([-3, -2, -1, 1, 2, 3, 4, 5]))), total = qs.reduce((a, b) => a + b), half = s / 100 / Math.SQRT2, V = (9 * total) / half, plain = qs.reduce((a, b) => a + Math.abs(b), 0);
      if (total < 1 || (total === plain && !alike)) return null;
      return {
        question: `Four small balls sit at the corners of a square with sides of ${cm(s)}. ${alike ? `Each of them carries ${signed(first)} ${first === 1 ? "billionth" : "billionths"} of a coulomb.` : `In billionths of a coulomb they carry ${qs.slice(0, 3).map(signed).join(", ")} and ${signed(qs[3])}.`} How high is the potential in the middle of the square? Use k = 9 × 10⁹.`,
        right: { value: V, why: `All four are ${num(half * 100, 4)} cm from the middle. So add the charges first: ${num(total)}. Then 9 × ${num(total)} / ${per(half, 4)} = ${num(V)} V.` },
        wrong: [
          ...(alike ? [{ value: 0, why: "The four arrows of the field do cancel in the middle. But voltages have no direction, and four plus charges lift it four times.", mistake: "heights-as-arrows", work: ["Opposite corners cancel, so 0 V"] }, { value: V / 4, why: "That is what one corner makes. The other three do the same.", mistake: "part-left-out", work: [`9 × ${first} / ${per(half, 4)} = ${num(V / 4)} V`] }] : []),
          ...(plain !== total ? [{ value: (9 * plain) / half, why: "You counted the minus charges as if they were plus. They lower the potential.", mistake: "sign-dropped", work: [`9 × ${plain} / ${per(half, 4)} = ${num((9 * plain) / half)} V`] }] : []),
          { value: (9 * total) / (s / 100), why: `You used the side of the square as the distance. The middle is closer to the corners than that, only ${num(half * 100, 4)} cm.`, mistake: "part-left-out", work: [`9 × ${num(total)} / ${per(s / 100)} = ${num((9 * total) / (s / 100))} V`] },
          { value: (9 * total) / (half * half), why: "You divided by the distance twice, as for a field. The potential has it once.", mistake: "field-or-potential", work: [`9 × ${num(total)} / ${per(half, 4)}² = ${num((9 * total) / (half * half))}`] },
        ],
        typed: { unit: "V", hint: "How far is the middle from each corner? It is half of the diagonal, and the diagonal is √2 times the side." },
        solution: [
          `The diagonal of the square is √2 × ${s} = ${num(s * Math.SQRT2)} cm, so the middle is ${num(half * 100, 4)} cm from every corner.`,
          `The potential is a sum of plain numbers, k q / r for each corner. All have the same r, so the charges can be added first.`,
          `${qs.map((x, i) => (i ? `${x < 0 ? "−" : "+"} ${Math.abs(x)}` : num(x))).join(" ")} = ${amount(total, "billionth")} of a coulomb.`,
          `φ = 9 × 10⁹ × ${nano(total)} / ${per(half, 4)} = ${num(V)} V.`,
        ],
        sense: alike ? "In the middle the field is zero, because the arrows cancel. The potential is not: it is a high, level place." : "Swap two of the balls, and nothing changes in the middle. For the field it could make a difference.",
        proof: () => { const h = s / 200; return qs.reduce((sum, x, i) => sum + climb(x * 1e-9, Math.hypot(i % 2 ? h : -h, i > 1 ? h : -h)), 0); },
      };
    },
  },
  {
    id: "field-is-slope", name: "The field is how steep the voltage is",
    spot: "Voltages at different places, or a voltage across a gap, and the question asks for the field, or for the push on a charge there.",
    teach: [
      "Lay a ruler next to some charges and hold a voltmeter to it, centimeter by centimeter. Say you read 20 V, 26 V, 32 V, 38 V. It rises by 6 V in every centimeter, which is 600 V in every meter. So the field along the ruler is 600 V/m. If all readings were 5,000 V, the field along the ruler would be zero.",
      "Why should steepness be a push? Volts are joules for each coulomb, and joules are push times way. Carry one coulomb one centimeter along and pay 6 joules. Then you must have pushed with 6 / 0.01 = 600 newtons. Energy divided by way is push.",
      "Then the direction. A plus charge is pushed to where the voltage is lower. Here it is pushed back to the beginning of the ruler. That is what the minus sign in E = −∇φ says. In space you do the same along three rulers, one for each direction, and get the three parts of the arrow.",
    ],
    see: {
      demo: { plot: "pairmap" },
      guess: "Set the level curves to 500 V, 1,000 V, 1,500 V and 2,000 V one after the other, and note how far from the middle each one passes between the charges. Are these places evenly spaced? What does that say about the field?",
      saw: "They pass at 0.26, 0.45, 0.57 and 0.65 cm. The steps shrink from 0.26 to 0.08 cm for the same 500 V. So the field grows from about 1,900 volts per centimeter in the middle to about 6,000 close to the charge.",
    },
    plan: [
      "Find two places with known voltages, and the distance between them in meters.",
      "Change of voltage divided by distance gives the size of the field along that line.",
      "It points from the higher to the lower voltage. In a sum with signs, put a minus in front of the slope.",
      "For the push on a charge multiply by the charge.",
      "Slopes in two directions at a right angle go together with Pythagoras.",
    ],
    say: {
      ask: "Why is a volt per meter the same thing as a newton for each coulomb?",
      points: ["A volt is a joule for each coulomb", "A joule is a newton times a meter", "Divide by the meter, and a newton for each coulomb is left"],
      model: "A volt is one joule for each coulomb, and a joule is a newton times a meter. If I divide by a meter, the meter goes away, and what is left is a newton for each coulomb. It makes sense too: if every meter costs a lot of energy, something must be pushing hard against me.",
    },
    step: "The field is the slope",
    before: { lesson: "fields", what: "slopes in three directions, and the gradient" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 9);
        if (kind === 0) {
          const mV = r.pick([50, 60, 70, 80, 90, 100]), nm = r.pick([5, 6, 7, 8, 10]), who = r.pick(["a nerve cell", "a muscle cell", "a cell of your heart", "a cell in a plant's root"]), E = (mV * 1e-3) / (nm * 1e-9) / 1e6;
          return {
            question: `Between the inside and the outside of ${who} there are ${num(mV / 1000)} volts, across a skin that is only ${num(nm)} × 10⁻⁹ m thick. How strong is the field in the skin, in millions of volts per meter?`,
            right: { value: E, why: `${num(mV / 1000)} / (${num(nm)} × 10⁻⁹) = ${num(E * 1e6)} V/m.` },
            wrong: [
              { value: E / 1000, why: "A power of ten got lost. The skin is billionths of a meter thick, not millionths.", mistake: "powers-of-ten", work: [`${num(mV / 1000)} / (${num(nm)} × 10⁻⁶) = ${num(E * 1e3)} V/m`] },
              { value: (nm * 1e-9) / (mV * 1e-3), why: "The fraction is upside down. A thinner skin must make a stronger field.", mistake: "upside-down", work: [`${num(nm)} × 10⁻⁹ / ${per(mV / 1000)} = ${num((nm * 1e-9) / (mV * 1e-3))}`] },
              { value: mV / 1000, why: "That is the voltage. The field is the voltage divided by the thickness.", mistake: "high-means-strong", work: [`${num(mV / 1000)} volts, so a weak field`] },
            ],
            typed: { unit: "million V/m", hint: "Rise over distance: volts divided by meters. A billionth of a meter below the line makes the result large." },
            solution: ["The field is the voltage divided by the distance over which it changes.", `${num(mV / 1000)} / (${num(nm)} × 10⁻⁹) = ${num(E * 1e6)} V/m, which is ${num(E)} million volts per meter.`],
            sense: "Dry air would spark at 3 million. So a small voltage can make a huge field, if the gap is thin enough.",
            proof: () => solve((f) => { let v = 0; for (let i = 0; i < 100; i++) v += (f * nm * 1e-9) / 100; return v - mV / 1000; }, 0, 1e9) / 1e6,
          };
        }
        const [place, volts, gaps] = r.pick([["Two metal plates in a school lab", [100, 200, 300, 500, 1000, 2000, 3000, 5000], [5, 8, 10, 20, 25, 40, 50]], ["The two grids of an electric fly swatter", [1200, 1500, 1800, 2000, 2400, 2500], [3, 4, 5]], ["The two ends of an X-ray tube", [30000, 40000, 50000, 60000, 80000, 100000], [15, 20, 25, 30]], ["Two metal strips on a circuit board", [3, 5, 9, 12, 24, 48], [0.2, 0.3, 0.5, 0.8, 1, 2]]] as const), V = r.pick(volts), mm = r.pick(gaps), m = mm / 1000, E = V / m;
        if (kind < 6) return {
          question: `${place} are ${num(mm)} mm apart, and there are ${num(V)} volts between them. The voltage rises evenly across the gap. How strong is the field there?`,
          right: { value: E, why: `Steepness is rise over distance: ${num(V)} / ${per(m)} = ${num(E)} V/m.` },
          wrong: [
            { value: V / mm, why: "The distance went in as millimeters. The field is asked for in volts for each meter.", mistake: "powers-of-ten", work: [`${num(V)} / ${per(mm)} = ${num(V / mm)}`] },
            { value: V * m, why: "You multiplied. But if the gap gets thinner, the same voltage has to rise faster, so the field gets stronger.", mistake: "upside-down", work: [`${num(V)} × ${num(m)} = ${num(V * m)}`] },
            { value: V, why: "That is the voltage. The field says how fast it changes along the way.", mistake: "high-means-strong", work: [`${num(V)} volts, so ${num(V)} V/m`] },
          ],
          typed: { unit: "V/m", hint: `${num(mm)} mm is ${num(m)} m. Steepness is rise over distance.` },
          solution: [`The voltage changes by ${num(V)} V over ${num(mm)} mm, which is ${num(m)} m.`, `The field is how much it changes in each meter: ${num(V)} / ${per(m)} = ${num(E)} V/m.`],
          sense: `The air sparks at about 3 million volts per meter. ${E > 2.9e6 ? "So there must be no air in that tube, and indeed it is pumped empty." : `This is ${E > 3e5 ? "not very far below" : "far below"} it.`}`,
          proof: () => solve((f) => { let v = 0; for (let i = 0; i < 100; i++) v += (f * m) / 100; return v - V; }, 0, 1e8),
        };
        const d = r.pick([1, 1.5, 2, 3, 4, 5, 6, 8, 10]), air = r.pick([2, 2.5, 3]), kV = air * d, who = r.pick(PEOPLE), at = r.pick(["a door handle", "a car door", "a metal railing", "a metal faucet", "a light switch"]);
        return {
          question: `${who} walks over a carpet and reaches for ${at}. A spark jumps when the finger is ${num(d)} mm away. In this air sparks begin at ${num(air)} million V/m. How many thousand volts were between ${who} and ${at.replace(/^an? /, "the ")}?`,
          right: { value: kV, why: `${num(air)} × 10⁶ volts for each meter, over ${num(d / 1000)} m, is ${num(kV * 1000)} V.` },
          wrong: [
            { value: air * d * 1000, why: "The gap went in as millimeters. The field is given in volts for each meter.", mistake: "powers-of-ten", work: [`${num(air)} × 10⁶ × ${num(d)} = ${num(air * d * 1e6)} V`] },
            { value: (air * 1e6) / (d / 1000) / 1000, why: "You divided. The field tells how many volts there are in each meter, so multiply by the meters.", mistake: "upside-down", work: [`${num(air)} × 10⁶ / ${per(d / 1000)} = ${num((air * 1e6) / (d / 1000))}`] },
            { value: air * 1000, why: "That is the voltage over a whole meter of air. The gap was much shorter.", mistake: "stopped-early", work: [`${num(air)} × 10⁶ volts`] },
          ],
          typed: { unit: "kV", hint: "The field says how many volts there are for each meter. How many meters is the gap?" },
          solution: [`The gap is ${num(d)} mm, or ${num(d / 1000)} m.`, `Each meter would hold ${num(air)} × 10⁶ volts, so this gap holds ${num(air)} × 10⁶ × ${num(d / 1000)} = ${num(kV * 1000)} V, or ${num(kV)} thousand volts.`],
          sense: "It is quite normal to reach thousands of volts on a dry winter day. It hurts so little because hardly any charge is moved.",
          proof: () => { let v = 0; for (let i = 0; i < 1000; i++) v += (air * 1e6 * d * 1e-3) / 1000; return v / 1000; },
        };
      }
      if (level === 2) {
        if (r.chance(0.55)) {
          const x1 = r.int(1, 12), gap = r.pick([1, 2, 3, 4, 5]), x2 = x1 + gap, step = 5 * r.pick([-12, -8, -6, -4, -3, -2, -1, 1, 2, 3, 4, 6, 8, 12]), v1 = 10 * r.int(-15, 40), v2 = v1 + step * gap, E = -step * 100;
          if (v1 === 0 || v2 === 0 || v1 === v2) return null;
          const par = (n: number) => (n < 0 ? `(${num(n)})` : num(n)), alone = round((v2 / x2) * 100, 4);
          return {
            question: `Along a ruler near some charges the voltage changes evenly. At the ${x1} cm mark it is ${num(v1)} V, at the ${x2} cm mark ${num(v2)} V. How large is the field along the ruler, with plus toward the larger marks?`,
            right: { text: `${num(E)} V/m`, value: E, why: `The voltage ${step > 0 ? "rises" : "falls"} by ${Math.abs(step * gap)} V in ${num(gap / 100)} m, a slope of ${num(step * 100)} V/m. The field is minus the slope: toward the lower voltage.` },
            wrong: [
              { text: `${num(-E)} V/m`, value: -E, why: `That is the slope of the voltage. A plus charge is pushed ${step > 0 ? "back to the smaller marks" : "on to the larger marks"}, where the voltage is lower.`, mistake: "sign-dropped", work: [`(${num(v2)} − ${par(v1)}) / ${per(gap / 100)} = ${num(-E)}`] },
              { text: `${num(E / 100)} V/m`, value: E / 100, why: "The distance went in as centimeters. That gives volts per centimeter.", mistake: "powers-of-ten", work: [`−(${num(v2)} − ${par(v1)}) / ${gap} = ${num(E / 100)}`] },
              { text: `${num(alone)} V/m`, value: alone, why: "You divided one reading by its mark. How high the voltage is does not count, only how much it changes on the way.", mistake: "high-means-strong", work: [`${num(v2)} / ${per(x2 / 100)} = ${num(alone)}`] },
            ],
            solution: [
              `From one mark to the other it is ${cm(gap)}, or ${num(gap / 100)} m. The voltage changes by ${num(v2)} − ${par(v1)} = ${num(step * gap)} V.`,
              `The slope is ${num(step * gap)} / ${per(gap / 100)} = ${num(step * 100)} V/m.`,
              `The field pushes a plus charge downhill, so E is minus the slope: ${num(E)} V/m. It points toward the ${E > 0 ? "larger" : "smaller"} marks.`,
            ],
            sense: `Add 1,000 V to both readings, and nothing changes. Only the difference counts.`,
            // Another way: which steady push makes one coulomb pay just the difference on its way?
            proof: () => solve((f) => { let v = v1; for (let i = 0; i < 100; i++) v -= (f * gap) / 1e4; return v2 - v; }, -1e5, 1e5),
          };
        }
        const [thing, charges] = r.pick([["A charged bead", [1, 2, 3, 4, 5]], ["A charged foil ball", [5, 8, 10, 12, 15, 20]], ["A charged ping-pong ball", [10, 20, 30, 40, 50]], ["A charged scrap of paper", [0.2, 0.4, 0.5, 0.8]]] as const), q = r.pick(charges), kV = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), d = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), E = (kV * 1000) / (d / 100), F = q * 1e-9 * E, uN = F * 1e6;
        if (E > 3e5) return null;
        return {
          question: `${thing} with ${bil(q)} is between two large metal plates that are ${cm(d)} apart, with ${num(kV * 1000)} volts between them. How hard is it pushed, in millionths of a newton?`,
          right: { value: uN, why: `The field is ${num(kV * 1000)} / ${per(d / 100)} = ${num(E)} V/m, and F = q E = ${nano(q)} × ${num(E)} = ${num(F)} N.` },
          wrong: [
            { value: q * kV, why: "You multiplied charge and voltage. That is the energy for the whole way across, in joules. Divide by the way to get the push.", mistake: "stopped-early", work: [`${nano(q)} × ${num(kV * 1000)} = ${num(q * kV * 1e-6)} J`] },
            { value: uN / 100, why: `The ${cm(d)} went in as if they were meters.`, mistake: "powers-of-ten", work: [`${num(kV * 1000)} / ${d} = ${num((kV * 1000) / d)}`, `${nano(q)} × ${num((kV * 1000) / d)} = ${num(F / 100)} N`] },
            { value: q * kV * (d / 100), why: "You multiplied by the distance. But the closer the plates, the stronger the field between them.", mistake: "upside-down", work: [`${num(kV * 1000)} × ${num(d / 100)} = ${num(kV * 10 * d)}`, `${nano(q)} × ${num(kV * 10 * d)} = ${num(q * kV * (d / 100) * 1e-6)}`] },
          ],
          typed: { unit: "µN", hint: "First the field: voltage divided by distance in meters. Then the push is charge times field." },
          solution: [`The field between the plates is the voltage divided by the distance: ${num(kV * 1000)} / ${per(d / 100)} = ${num(E)} V/m.`, "A volt per meter is a newton for each coulomb.", `So the push is ${nano(q)} × ${num(E)} = ${num(F)} N, which is ${amount(uN, "millionth")} of a newton.`],
          sense: "It does not matter where between the plates it is. The slope is the same everywhere there.",
          // Another way: the energy for the whole trip is q V. Which steady push does that work?
          proof: () => solve((f) => { let done = 0; for (let i = 0; i < 100; i++) done += (f * d) / 1e4; return done - carry(q * 1e-9, kV * 1000); }, 0, 1) * 1e6,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [a, b, c] = r.pick(TRIPLES), k = r.pick([10, 20, 50, 100]), Ex = a * k, Ey = b * k, E = c * k, sx = r.pick([1, 2, 4, 5]), sy = r.pick([1, 2, 4, 5]), vx = round((Ex * sx) / 100, 6), vy = round((Ey * sy) / 100, 6), base = r.pick([60, 80, 100, 150, 200, 400]), [w1, w2] = [r.pick(["higher", "lower"]), r.pick(["higher", "lower"])];
        const other = Math.hypot(vx, vy);
        return {
          question: `At one spot the voltage is ${base} V. Go ${cm(sx)} to the east, and it is ${num(vx)} V ${w1}. Go ${cm(sy)} to the north instead, and it is ${num(vy)} V ${w2}. It does not change upward, and all slopes are even here. How strong is the field at this spot?`,
          right: { value: E, why: `The slopes are ${num(Ex)} V/m to the east and ${num(Ey)} V/m to the north. At a right angle: √(${num(Ex)}² + ${num(Ey)}²) = ${num(E)} V/m.` },
          wrong: [
            { value: Ex + Ey, why: "You added the two slopes. They belong to two directions at a right angle, so they go together like the sides of a triangle.", mistake: "arrows-as-numbers", work: [`${num(Ex)} + ${num(Ey)} = ${num(Ex + Ey)}`] },
            ...(sx === sy ? [{ value: E / 100, why: "The centimeters went in as they stood there. That gives volts per centimeter.", mistake: "powers-of-ten", work: [`√(${num(Ex / 100)}² + ${num(Ey / 100)}²) = ${num(E / 100)}`] }] : [{ value: other * 100, why: "You put the two changes of voltage together before dividing. But they belong to steps of different length. First find each slope.", mistake: "upside-down", work: [`√(${num(vx)}² + ${num(vy)}²) = ${num(other)} V`, `${num(other)} / 0.01 = ${num(other * 100)}`] }]),
            { value: Math.max(Ex, Ey), why: "That is only the steeper of the two directions. The steepest way of all lies between them.", mistake: "part-left-out", work: [`The larger slope: ${num(Math.max(Ex, Ey))}`] },
            { value: base / 0.01, why: "How high the voltage is at the spot does not count. Only how it changes around it.", mistake: "high-means-strong", work: [`${base} / 0.01 = ${num(base * 100)}`] },
          ],
          typed: { unit: "V/m", hint: "Find the slope along each direction, volts per meter. Then put two arrows at a right angle together." },
          solution: [
            `To the east: ${num(vx)} V in ${num(sx / 100)} m, a slope of ${num(Ex)} V/m.`,
            `To the north: ${num(vy)} V in ${num(sy / 100)} m, a slope of ${num(Ey)} V/m.`,
            "These are the sizes of the two parts of the arrow E. They stand at a right angle.",
            `E = √(${num(Ex)}² + ${num(Ey)}²) = ${num(E)} V/m.`,
            `Its direction: toward lower voltage, so to the ${w1 === "lower" ? "east" : "west"} and to the ${w2 === "lower" ? "north" : "south"}.`,
          ],
          sense: `The ${base} V at the spot itself were not needed. With 1,000 V more everywhere the field would be the same.`,
          // Another way: try all directions around the spot and take the steepest one.
          proof: () => { let most = 0; for (let i = 0; i < 7200; i++) { const t = (i * Math.PI) / 3600; most = Math.max(most, Ex * Math.cos(t) + Ey * Math.sin(t)); } return most; },
        };
      }
      if (kind === 1) {
        const a = r.pick([-50, -40, -20, -10, 10, 20, 25, 40, 50, 100]), b = r.pick([-30, -20, -10, 0, 0, 10, 20, 40, 60]), c = r.pick([0, 0, 20, 100]), x = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 1, 1.5, 2]), E = -(2 * a * x + b), phi = a * x * x + b * x + c, word = `${num(a)} x²${b ? ` ${b < 0 ? "−" : "+"} ${num(Math.abs(b))} x` : ""}${c ? ` + ${c}` : ""}`;
        if (Math.abs(E) < 2 || Math.abs(phi) < 0.01) return null;
        return {
          question: `Along a line the potential follows φ = ${word}, in volts, with x in meters. How large is the field along the line at x = ${num(x)} m? Plus means toward larger x.`,
          right: { text: `${num(E)} V/m`, value: E, why: `The slope of ${word} is ${num(2 * a)} x${b ? ` ${b < 0 ? "−" : "+"} ${num(Math.abs(b))}` : ""}. At x = ${num(x)} that is ${num(-E)}, and the field is minus the slope.` },
          wrong: [
            { text: `${num(-E)} V/m`, value: -E, why: "That is the slope of the potential. The field points downhill, so it is minus the slope.", mistake: "sign-dropped", work: [`${num(2 * a)} × ${num(x)}${b ? ` ${b < 0 ? "−" : "+"} ${num(Math.abs(b))}` : ""} = ${num(-E)}`] },
            { text: `${num(phi)} V/m`, value: phi, why: "That is the potential itself at this place, in volts. The field is how fast it changes there.", mistake: "high-means-strong", work: [`φ(${num(x)}) = ${num(phi)}`] },
            { text: `${num(-phi / x)} V/m`, value: -phi / x, why: "You divided the potential by x. That would be the slope only if φ grew evenly from zero.", mistake: "grows-evenly", work: [`−${phi < 0 ? `(${num(phi)})` : num(phi)} / ${per(x)} = ${num(-phi / x)}`] },
          ],
          solution: [
            "The field is minus the slope of the potential at that place.",
            `The slope of x² is 2 x${b ? ", and the slope of x is 1" : ""}${c ? ". A fixed number has no slope" : ""}. So the slope of φ is ${num(2 * a)} x${b ? ` ${b < 0 ? "−" : "+"} ${num(Math.abs(b))}` : ""}.`,
            `At x = ${num(x)}: ${num(2 * a)} × ${num(x)}${b ? ` ${b < 0 ? "−" : "+"} ${num(Math.abs(b))}` : ""} = ${num(-E)} V/m.`,
            `So E = ${num(E)} V/m. It pushes a plus charge toward ${E > 0 ? "larger" : "smaller"} x.`,
          ],
          sense: `Take one small step ${E > 0 ? "forward" : "back"} and work out φ again. It is lower there, as it should be in the direction of the field.`,
          proof: () => { const f = (s: number) => a * s * s + b * s + c, h = 1e-3; return (f(x - h) - f(x + h)) / (2 * h); },
        };
      }
      const n = r.int(2, 9), m = r.pick([1, 1.5, 2, 2.5, 3, 4, 5, 6]), d = r.pick([5, 6, 8, 10, 12, 15]), W = m * 1e-15 * g, exact = (W * d * 1e-3) / (n * e), V = Math.round(exact), found = (W * d * 1e-3) / (e * V);
      if (V < 60 || Math.abs(found - n) > 0.004 * n || V / d > 2500) return null;
      return {
        question: `A tiny drop of oil with a mass of ${num(m)} × 10⁻¹⁵ kg hangs still between two level metal plates, ${d} mm apart. There are ${num(V)} volts between them. How many electrons too many does the drop have? One electron has 1.6 × 10⁻¹⁹ C.`,
        right: { value: n, why: `The pull of the field equals the weight: q V / d = m g. So q = m g d / V = ${num(found * e)} C, and that is ${n} electrons.` },
        wrong: [
          { value: found / g, why: "You put the mass in the place of the weight. The field has to hold up m g, in newtons.", mistake: "part-left-out", work: [`q = m d / V = ${num((found * e) / g)} C`, `${num((found * e) / g)} / (1.6 × 10⁻¹⁹) = ${num(found / g)}`] },
          { value: found * 1000, why: `The ${d} mm went in as if the plates were ${d} meters apart.`, mistake: "powers-of-ten", work: [`q = ${num(W)} × ${d} / ${per(V)} = ${num(found * e * 1000)} C`, `${num(found * e * 1000)} / (1.6 × 10⁻¹⁹) = ${num(found * 1000)}`] },
          { value: W / (e * V), why: "You took q V for the pull. That is an energy. The pull is q times the field, and the field is V / d.", mistake: "stopped-early", work: [`q = m g / V = ${num(W / V)} C`, `${num(W / V)} / (1.6 × 10⁻¹⁹) = ${num(W / V / e)}`] },
        ],
        typed: { unit: "electrons", hint: "The drop hangs still, so q E = m g, with E = V / d. Find q, then see how many electrons that is." },
        solution: [
          `The drop hangs still, so the pull upward is as large as its weight: ${num(m)} × 10⁻¹⁵ × 9.8 = ${num(W)} N.`,
          `The field between the plates is ${num(V)} / ${per(d / 1000)} = ${num(V / (d / 1000))} V/m.`,
          `From q E = m g follows q = ${num(W)} / ${per(V / (d / 1000))} = ${num(found * e)} C.`,
          `One electron has 1.6 × 10⁻¹⁹ C, so there are ${num(found * e)} / (1.6 × 10⁻¹⁹) = ${n} of them.`,
        ],
        sense: "It has to come out as a whole number, or something went wrong. This is how Robert Millikan found the charge of one electron, around 1910.",
        // Another way: put electrons on the drop one by one until it no longer sinks.
        proof: () => { let count = 0; while (count * e * (V / (d / 1000)) < W * 0.99) count++; return count; },
      };
    },
  },
  {
    id: "count-inside", name: "Flux counts only what is inside",
    spot: "A closed surface around some charges, a number of field lines, or a ball of charge that looks the same from all sides.",
    teach: [
      "Put a guard at every door of a large building. Each guard counts +1 for a person going out and −1 for one coming in. At closing time you add up all the lists. People who only walked through came in by one door and left by another, so they add nothing. The total is the number of people who were inside from the beginning.",
      "A closed surface does this with the field. A charge outside sends its arrows in on one side and out on the other: nothing. A charge inside sends out all it has, q / ε₀, wherever it sits and however large the surface is. For minus charges it goes in instead of out.",
      "This becomes a tool as soon as the shape is the same from all sides. Draw a globe around the center, with radius r. The field must be equally strong all over it, so the flux is E × 4π r². Put that equal to the charge inside over ε₀, and out comes E = k × (charge inside) / r². Charge farther out than r does not count, however much it is.",
    ],
    see: {
      demo: { widget: "chargemap" },
      guess: "Choose the two plus charges. Set the ball to 0.5 right, the height to the middle and the radius to 0.4, so that it holds one charge. Now make it larger, up to 1.2. Will the flux grow? Then go to 1.3, and the second charge is inside as well.",
      saw: "With one charge inside it stays 1 × q/ε₀, however large the ball is and wherever in it the charge sits. It jumps to 2 at the moment when the second charge gets in, and never shows anything in between.",
    },
    plan: [
      "Draw the closed surface, or imagine one that fits the question.",
      "Go through the charges and ask of each one: inside or outside? Cross out those outside.",
      "Add up the charges inside, with their signs. Divide by ε₀, and you have the flux.",
      "If you want the field itself, ask whether it is equally strong all over the surface. Only then divide the flux by the area.",
    ],
    say: {
      ask: "A strong charge sits just outside a closed box and makes a strong field all over it. How can the flux out of the box be zero?",
      points: ["Flux is a total over the whole surface, with signs", "The field of the outside charge goes in on the near side and comes out on the far side", "What goes in counts minus, what comes out plus", "The two cancel exactly"],
      model: "Flux is not the field at one place. It is the total over the whole box, and it has signs. What comes from a charge outside enters the box on the near side, which counts as minus, and leaves it on the other sides, which counts as plus. Nothing gets stuck in the box, so the two are equal. The field on the box is strong, but the total is zero.",
    },
    step: "Gauss's law",
    before: { lesson: "flux-and-circulation", what: "flux as the part of the arrow straight through, times the area, and how it adds up over a box" },
    make: (r, level): Made | null => {
      const list = (qs: number[]) => (qs.length === 1 ? signed(qs[0]) : `${qs.slice(0, -1).map(signed).join(", ")} and ${signed(qs[qs.length - 1])}`);
      const total = (qs: number[]) => qs.map((x, i) => (i ? `${x < 0 ? "−" : "+"} ${num(Math.abs(x))}` : num(x))).join(" ");
      const some = (n: number) => Array.from({ length: n }, () => r.pick([-9, -8, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]));
      /** Places inside the ball of radius 1, and outside it. */
      const near: [number, number, number][] = [[0.3, 0.1, 0], [-0.2, 0.3, 0.2], [0, -0.4, 0.1], [0.1, 0, -0.4]], away: [number, number, number][] = [[1.9, 0, 0.3], [0, -1.7, 0.5], [-1.2, 1.4, 0]];
      const placed = (ins: number[], outs: number[]): Placed[] => [...ins.map((q, i) => [...near[i], q * 1e-9] as const), ...outs.map((q, i) => [...away[i], q * 1e-9] as const)];
      const [bag, it] = r.pick([["A closed plastic bag", "bag"], ["A sealed paper bag", "bag"], ["A closed glass jar", "jar"], ["A blown-up balloon", "balloon"], ["A shoe box with a lid", "shoe box"]] as const);
      if (level === 1) {
        if (r.chance(0.35)) {
          const flux = r.pick([100, 200, 300, 400, 500, 600, 900, 1200]), R = r.pick([5, 10, 20, 30]), times = r.pick([2, 3, 4, 5]), smaller = r.chance(0.3), first = smaller ? R * times : R, then = smaller ? R : R * times;
          return {
            question: `A small charged bead sits in the middle of an imagined ball with a radius of ${cm(first)}. The flux of E out of the ball is ${num(flux)} V·m. What is the flux out of a ${smaller ? "smaller" : "larger"} ball around the same bead, with a radius of ${cm(then)}?`,
            right: { value: flux, why: "Everything that comes out of the charge has to cross both balls. The same charge is inside, so the flux is the same." },
            wrong: smaller
              ? [
                { value: flux / times ** 2, why: `The area is ${times * times} times smaller, that is true. But closer to the charge the field is ${times * times} times stronger, and the two balance.`, mistake: "bigger-surface-more", work: [`${num(flux)} / ${times}² = ${num(flux / times ** 2)}`] },
                { value: flux * times ** 2, why: `The field is ${times * times} times stronger closer in, that is true. But it goes through ${times * times} times less area.`, mistake: "part-left-out", work: [`${num(flux)} × ${times}² = ${num(flux * times ** 2)}`] },
                { value: flux / times, why: "Flux does not go with the radius at all. Only the charge inside counts.", mistake: "bigger-surface-more", work: [`${num(flux)} / ${times} = ${num(flux / times)}`] },
              ]
              : [
                { value: flux * times ** 2, why: `The area is ${times * times} times larger, that is true. But out there the field is ${times * times} times weaker, and the two balance.`, mistake: "bigger-surface-more", work: [`${num(flux)} × ${times}² = ${num(flux * times ** 2)}`] },
                { value: flux / times ** 2, why: `The field is ${times * times} times weaker out there, that is true. But it goes through ${times * times} times as much area.`, mistake: "part-left-out", work: [`${num(flux)} / ${times}² = ${num(flux / times ** 2)}`] },
                { value: flux * times, why: "Flux does not go with the radius at all. Only the charge inside counts.", mistake: "bigger-surface-more", work: [`${num(flux)} × ${times} = ${num(flux * times)}`] },
              ],
            typed: { unit: "V·m", hint: "Is there any more or any less charge inside the second ball?" },
            solution: ["Flux is field straight through, times area, added up over the whole ball.", `${times} times ${smaller ? "closer, the field is" : "farther out, the field is"} ${times * times} times ${smaller ? "stronger, and the area" : "weaker, and the area"} is ${times * times} times ${smaller ? "smaller" : "larger"}.`, `So the flux is the same ${num(flux)} V·m. It depends only on the charge inside.`],
            sense: `From the flux you can tell the charge: ε₀ × ${num(flux)} = ${num(E0 * flux)} C.`,
            proof: () => { const q = E0 * flux; return fluxOut([[0.02, 0.01, 0, q]], then / 100); },
          };
        }
        const ins = some(r.int(1, 3)), outs = some(r.int(1, 2)), net = ins.reduce((a, b) => a + b), every = net + outs.reduce((a, b) => a + b), flux = (net * 1e-9) / E0, plain = ins.reduce((a, b) => a + Math.abs(b), 0);
        if (net < 1) return null;
        const show = (n: number) => `${num(n)} × 10⁻⁹ / (8.85 × 10⁻¹²) = ${num((n * 1e-9) / E0)}`;
        return {
          question: `${bag} holds ${ins.length === 1 ? "a small bead" : `${["", "", "two", "three"][ins.length]} small beads`} with ${list(ins)} billionths of a coulomb. Just outside ${outs.length === 1 ? "lies another bead" : "lie two more beads"} with ${list(outs)} billionths. What is the total flux of E out of the ${it}? Use ε₀ = 8.85 × 10⁻¹².`,
          right: { value: flux, why: `Only what is inside counts: ${total(ins)}${ins.length > 1 ? ` = ${num(net)}` : ""} ${net === 1 ? "billionth" : "billionths"}. ${show(net)} V·m.` },
          wrong: [
            { value: (every * 1e-9) / E0, why: `You counted what lies outside as well. Its field goes in on one side and out on the other, and adds nothing to the total.`, mistake: "outside-counts", work: [`${total([...ins, ...outs])} = ${num(every)}`, show(every)] },
            ...(plain !== net ? [{ value: (plain * 1e-9) / E0, why: "You counted the minus charges as if they were plus. Their field goes in, so they take flux away.", mistake: "sign-dropped", work: [`${ins.map((x) => num(Math.abs(x))).join(" + ")} = ${num(plain)}`, show(plain)] }] : []),
            { value: net, why: `That is the charge inside, in billionths of a coulomb. The flux is the charge divided by ε₀.`, mistake: "stopped-early", work: [`${total(ins)}${ins.length > 1 ? ` = ${num(net)}` : ""}`] },
          ].filter((w) => w.value !== 0),
          typed: { unit: "V·m", hint: "Which charges count? Add those, with their signs, and divide by ε₀." },
          solution: [`Inside or outside? Inside there ${ins.length === 1 ? "is" : "are"} ${list(ins)}. The rest is outside and does not count.`, `The charge inside is ${total(ins)}${ins.length > 1 ? ` = ${num(net)}` : ""} ${net === 1 ? "billionth" : "billionths"} of a coulomb.`, `Divided by ε₀: ${show(net)} V·m.`],
          sense: "The charge outside does change the field at every spot of the surface. Only the total stays the same.",
          proof: () => fluxOut(placed(ins, outs), 1),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [shape, n] = r.pick([["cube", 6], ["die with 8 equal faces", 8], ["die with 12 equal faces", 12], ["die with 20 equal faces", 20], ["pyramid with 4 equal faces", 4]] as const), q = r.int(1, 30), all = (q * 1e-9) / E0, one = all / n;
          return {
            question: `A small ball with ${bil(q)} sits in the exact middle of a closed hollow ${shape}. How large is the flux of E through one of the ${n} faces? Use ε₀ = 8.85 × 10⁻¹².`,
            right: { value: one, why: `All faces together get ${nano(q)} / (8.85 × 10⁻¹²) = ${num(all, 4)} V·m. They are alike, so each gets 1/${n} of it.` },
            wrong: [
              { value: all, why: `That is the flux through all ${n} faces together. One face gets only its share.`, mistake: "stopped-early", work: [`${nano(q)} / (8.85 × 10⁻¹²) = ${num(all, 4)}`] },
              { value: q / n, why: "That is the share of the charge. For the flux it still has to be divided by ε₀.", mistake: "stopped-early", work: [`${num(q)} / ${n} = ${num(q / n)}`] },
              { value: all * n, why: `You multiplied by the ${n} faces. The whole flux is shared out among them.`, mistake: "upside-down", work: [`${num(all, 4)} × ${n} = ${num(all * n)}`] },
            ],
            typed: { unit: "V·m", hint: "First the flux through the whole closed surface. Then ask whether any face is different from the others." },
            solution: [`The surface is closed and has the charge inside. So the whole flux is q / ε₀ = ${nano(q)} / (8.85 × 10⁻¹²) = ${num(all, 4)} V·m.`, `Seen from the middle, all ${n} faces look alike, so none can get more than another.`, `Each gets ${num(all, 4)} / ${n} = ${num(one)} V·m.`],
            sense: "The field is not the same all over a face. It is stronger in its middle than at its corners. And still the share is easy to find.",
            proof: () => faceShare(n) * all,
          };
        }
        if (kind === 1) {
          const a = r.int(2, 9), b = r.int(1, 8), per = r.pick([2, 3, 4, 5, 6, 8]), away = (a - b) * per;
          if (b >= a) return null;
          return {
            question: `One small ball has a charge of +${a} units, another one nearby −${b} ${b === 1 ? "unit" : "units"}. Nothing else is around. You draw ${a * per} field lines leaving the first ball. How many of them run off to infinity?`,
            right: { value: away, why: `${a * per} lines for ${a} units make ${per} for each unit. So ${b * per} end on the minus ball, and ${a * per} − ${b * per} = ${away} go off.` },
            wrong: [
              { value: a * per, why: "You left out the minus ball. Some of the lines end on it.", mistake: "part-left-out", work: [`All ${a * per} lines leave.`] },
              { value: (a + b) * per, why: "You added the lines of the two balls. But on the minus ball lines end, they do not begin.", mistake: "sign-dropped", work: [`${a * per} + ${b * per} = ${(a + b) * per}`] },
              { value: b * per, why: "Those are the lines that end on the minus ball.", mistake: "stopped-early", work: [`${b} × ${per} = ${b * per}`] },
              { value: a - b, why: `That is the charge that is left over, in units. For each unit you drew ${per} lines.`, mistake: "stopped-early", work: [`${a} − ${b} = ${a - b}`] },
            ],
            typed: { unit: "lines", hint: "The number of lines goes with the charge. How many lines did you draw for one unit?" },
            solution: [`${a * per} lines for ${a} units are ${per} lines for each unit.`, `Where charge is minus, lines end. ${b} ${b === 1 ? "unit takes" : "units take"} ${b} × ${per} = ${b * per} lines.`, `The rest, ${a * per} − ${b * per} = ${away} lines, runs off to infinity.`],
            sense: `Far away the pair looks like one charge of +${a - b}, and that has ${a - b} × ${per} = ${away} lines.`,
            // Another way: count the flux with the fields themselves, through a ball around both charges.
            proof: () => { const one = fluxOut([[0.1, 0, 0, 1e-9]], 1), out = fluxOut([[0.3, 0, 0, a * 1e-9], [-0.3, 0, 0, -b * 1e-9]], 1); return Math.round((out / one) * per * 1e4) / 1e4; },
          };
        }
        const R = r.pick([5, 8, 10, 12, 15, 20, 25]), gap = r.pick([5, 10, 15, 20, 25, 30, 40]), d = (R + gap) / 100, q = r.int(2, 40) * (R > 10 ? 10 : 5), E = round((9 * q) / (d * d), 3), Q = round((E * d * d) / 9), name = r.pick(["A metal ball", "A round metal dome", "A hollow glass ball with charge all over its skin", "An evenly charged ball of foam"]);
        if ((9 * q) / (R / 100) ** 2 > 2.5e6) return null;
        return {
          question: `${name} has a radius of ${cm(R)}. You measure ${cm(gap)} away from its skin and find a field of ${num(E)} V/m, pointing straight away from it. How many billionths of a coulomb does the ball carry? Use k = 9 × 10⁹.`,
          right: { value: Q, why: `From outside it acts like a point at its center, ${R} + ${gap} = ${cm(R + gap)} away. Q = E r² / k = ${num(E)} × ${num(d)}² / (9 × 10⁹) = ${num(Q * 1e-9)} C.` },
          wrong: [
            { value: (E * (gap / 100) ** 2) / 9, why: `You measured from the skin. The ball acts as if all its charge were at its center, and that is ${cm(R)} farther away.`, mistake: "part-left-out", work: [`${num(E)} × ${num(gap / 100)}² / (9 × 10⁹) = ${num(((E * (gap / 100) ** 2) / 9) * 1e-9)} C`] },
            { value: (E * d) / 9, why: "You used the distance once. That belongs to the potential. The field has it squared.", mistake: "field-or-potential", work: [`${num(E)} × ${num(d)} / (9 × 10⁹) = ${num(((E * d) / 9) * 1e-9)} C`] },
            { value: Q * 1e4, why: `The ${R + gap} centimeters went in as they stood there. The number k is made for meters.`, mistake: "powers-of-ten", work: [`${num(E)} × ${R + gap}² / (9 × 10⁹) = ${num(Q * 1e-5)} C`] },
          ],
          typed: { unit: "nC", hint: "From outside, a round ball acts like a point at its center. How far away is the center?" },
          solution: [
            "Draw a globe around the ball, through the place where you measure. By symmetry the field is equally strong all over it.",
            `Its radius counts from the center: ${R} + ${gap} = ${cm(R + gap)}, or ${num(d)} m.`,
            "Gauss's law gives the field of a point charge at the center: E = k Q / r², so Q = E r² / k.",
            `Q = ${num(E)} × ${num(d)}² / (9 × 10⁹) = ${num(Q * 1e-9)} C, or ${amount(Q, "billionth")}.`,
          ],
          sense: "It makes no difference whether the charge is on the skin or all through the ball, as long as it is the same on all sides.",
          proof: () => solve((c) => shellPush(c * 1e-9, R / 100, d) - E, 0, 1e5),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const low = r.pick([90, 100, 110, 120, 130, 150]), [height, highs] = r.pick([[500, [60, 70, 80]], [1000, [40, 45, 50]], [1500, [30, 35, 40]], [2000, [20, 25, 30]]] as const), high = r.pick(highs), side = r.pick([10, 20, 50, 100, 200]), A = side * side, Q = E0 * A * (low - high) * 1e9;
        return {
          question: `On a clear day the electric field of the air points straight down. At the ground it is ${low} V/m, and ${num(height)} m higher only ${high} V/m. Think of a tall box of air between the two, ${side} m by ${side} m at its base. How much charge is in it, in billionths of a coulomb? Use ε₀ = 8.85 × 10⁻¹².`,
          right: { value: Q, why: `${high} V/m go in through the top and ${low} come out through the bottom. The flux out is (${low} − ${high}) × ${num(A)} = ${num((low - high) * A)} V·m, and times ε₀ that is ${num(Q * 1e-9)} C.` },
          wrong: [
            { value: E0 * A * (low + high) * 1e9, why: "You counted both as going out. But the field points down, so at the top it goes in, and that counts as minus.", mistake: "sign-dropped", work: [`(${low} + ${high}) × ${num(A)} = ${num((low + high) * A)}`, `× 8.85 × 10⁻¹² = ${num(E0 * A * (low + high))} C`] },
            { value: E0 * A * low * 1e9, why: "You counted only the bottom of the box. Through the top some of it comes in.", mistake: "part-left-out", work: [`${low} × ${num(A)} = ${num(low * A)}`, `× 8.85 × 10⁻¹² = ${num(E0 * A * low)} C`] },
            { value: E0 * (low - high) * 1e9, why: `That is the charge over one square meter of ground. The box has ${num(A)} of them.`, mistake: "stopped-early", work: [`8.85 × 10⁻¹² × ${low - high} = ${num(E0 * (low - high))} C`] },
          ],
          typed: { unit: "nC", hint: "Count the flux through all six sides. Nothing crosses the four side walls. What goes in at the top, and what comes out at the bottom?" },
          solution: [
            "The field points straight down, so it runs along the four side walls and does not cross them. Only top and bottom count.",
            `At the top it goes in: −${high} × ${num(A)}. At the bottom it comes out: +${low} × ${num(A)}.`,
            `The flux out of the box is (${low} − ${high}) × ${num(A)} = ${num((low - high) * A)} V·m.`,
            `By Gauss's law the charge inside is ε₀ times that: 8.85 × 10⁻¹² × ${num((low - high) * A)} = ${num(Q * 1e-9)} C, so ${amount(Q, "billionth")}.`,
          ],
          sense: "It comes out plus, and that is right: the air near the ground really holds a little plus charge, while the ground itself is minus. You do not need the height of the box: the two fields at its ends tell everything.",
          // Another way: cut the air into thin flat sheets of charge. Each one pushes down on what is below it and up on what is above it.
          proof: () => solve((q) => { let [above, below] = [0, 0]; for (let i = 0; i < 100; i++) { const s = (q * 1e-9) / A / 100 / (2 * E0); above -= s; below += s; } return below - above - (low - high); }, 0, 1e9),
        };
      }
      if (kind === 1) {
        const R = r.pick([6, 8, 10, 12, 15, 20]), share = r.pick([0.25, 1 / 3, 0.4, 0.5, 0.6, 2 / 3, 0.75]), rr = round(R * share, 5), q = r.pick([5, 8, 10, 12, 15, 20, 25, 30, 40, 50]), inside = q * share ** 3, E = (9 * inside) / (rr / 100) ** 2;
        if (!Number.isInteger(rr * 2) || (9 * q) / (R / 100) ** 2 > 2.5e6) return null;
        // Light stuff, mostly air: in solid plastic or glass the material itself would weaken the field.
        const what = r.pick(["A ball of light foam", "A ball of loose cotton wool", "A round cloud of charged dust"]);
        return {
          question: `${what} with a radius of ${cm(R)} is filled evenly with ${bil(q)}. How strong is the field inside it, ${cm(rr)} from the center? Use k = 9 × 10⁹.`,
          right: { value: E, why: `Only the charge closer in than ${cm(rr)} counts, (${num(rr)}/${R})³ × ${num(q)} = ${amount(inside, "billionth")}. Then 9 × ${num(inside)} / ${per(rr / 100)}² = ${num(E)} V/m.` },
          wrong: [
              { value: (9 * q) / (rr / 100) ** 2, why: `You counted the whole charge. But most of it lies farther out than ${cm(rr)}, and those layers do not count here.`, mistake: "outside-counts", work: [`9 × ${num(q)} / ${per(rr / 100)}² = ${num((9 * q) / (rr / 100) ** 2)}`] },
              { value: (9 * q) / (R / 100) ** 2, why: "That is the field at the skin of the ball. Inside, it is weaker.", mistake: "stopped-early", work: [`9 × ${num(q)} / ${per(R / 100)}² = ${num((9 * q) / (R / 100) ** 2)}`] },
              { value: (9 * q * share) / (rr / 100) ** 2, why: "You let the charge inside grow in step with the radius. It fills a volume, so it goes with the third power.", mistake: "grows-evenly", work: [`${num(q)} × ${num(rr)} / ${R} = ${num(q * share)}`, `9 × ${num(q * share)} / ${per(rr / 100)}² = ${num((9 * q * share) / (rr / 100) ** 2)}`] },
          ],
          typed: { unit: "V/m", hint: `Draw a globe of ${cm(rr)} around the center. How much charge is inside it?` },
          solution: [
              `Draw a globe with a radius of ${cm(rr)} around the center. By symmetry the field is the same all over it, so Gauss's law gives E = k × (charge inside) / r².`,
              `The charge inside goes with the volume: (${num(rr)} / ${R})³ × ${num(q)} = ${amount(inside, "billionth")} of a coulomb. The layers farther out add nothing.`,
              `E = 9 × 10⁹ × ${nano(inside)} / ${per(rr / 100)}² = ${num(E)} V/m.`,
          ],
          sense: `At the skin it is ${num((9 * q) / (R / 100) ** 2)} V/m. Inside it grows evenly from zero at the center, so here it must be ${num(share)} times that.`,
          // Another way: cut the ball into thin flat slices and add up their pushes.
          proof: () => ballPush(q * 1e-9, R / 100, rr / 100),
        };
      }
      const R = r.pick([10, 15, 20, 25, 30]), core = r.pick([-8, -6, -5, -4, -3, 3, 4, 5, 6, 8, 10, 12]), skin = r.pick([-15, -12, -10, -8, -6, 6, 8, 10, 12, 15, 20]), between = r.chance(0.5), r1 = between ? r.pick([5, 8, 10, 12, 15]) : r.pick([20, 30, 40, 45, 50, 60]), all = core + skin, count = between ? core : all, E = (9 * Math.abs(count)) / (r1 / 100) ** 2;
      if (all === 0 || (between ? r1 > R * 0.8 : r1 < R * 1.3)) return null;
      return {
        question: `A hollow plastic ball with a radius of ${cm(R)} has ${amount(skin, "billionth", signed)} of a coulomb spread evenly over its skin. At its center hangs a small bead with ${amount(core, "billionth", signed)}. How strong is the field ${cm(r1)} from the center? Use k = 9 × 10⁹, and give only the size.`,
        right: { value: E, why: `${between ? "This place is inside the hollow ball, so its skin does not count, only the bead" : `This place is outside both, so both count: ${total([core, skin])} = ${num(all)}`}. 9 × ${num(Math.abs(count))} / ${per(r1 / 100)}² = ${num(E)} V/m.` },
        wrong: [
          between
            ? { value: (9 * Math.abs(all)) / (r1 / 100) ** 2, why: `You counted the charge on the skin as well. It lies farther out than ${cm(r1)}, and inside an evenly charged hollow ball its pushes cancel.`, mistake: "outside-counts", work: [`${total([core, skin])} = ${num(all)}`, `9 × ${num(Math.abs(all))} / ${per(r1 / 100)}² = ${num((9 * Math.abs(all)) / (r1 / 100) ** 2)}`] }
            : { value: (9 * Math.abs(core)) / (r1 / 100) ** 2, why: "You counted only the bead. From outside, the charge on the skin counts too, as if it sat at the center.", mistake: "part-left-out", work: [`9 × ${num(Math.abs(core))} / ${per(r1 / 100)}² = ${num((9 * Math.abs(core)) / (r1 / 100) ** 2)}`] },
          { value: (9 * Math.abs(skin)) / (r1 / 100) ** 2, why: between ? "You used the charge on the skin. Inside the hollow ball that makes no field at all." : "You counted only the skin. The bead at the center adds its field as well.", mistake: between ? "outside-counts" : "part-left-out", work: [`9 × ${num(Math.abs(skin))} / ${per(r1 / 100)}² = ${num((9 * Math.abs(skin)) / (r1 / 100) ** 2)}`] },
          ...(core * skin < 0 && !between ? [{ value: (9 * (Math.abs(core) + Math.abs(skin))) / (r1 / 100) ** 2, why: "One of the charges is minus. The two work against each other out here.", mistake: "sign-dropped", work: [`${num(Math.abs(core))} + ${num(Math.abs(skin))} = ${num(Math.abs(core) + Math.abs(skin))}`, `9 × ${num(Math.abs(core) + Math.abs(skin))} / ${num(r1 / 100)}² = ${num((9 * (Math.abs(core) + Math.abs(skin))) / (r1 / 100) ** 2)}`] }] : []),
          { value: (9 * Math.abs(count)) / (r1 / 100), why: "You divided by the distance once. That gives volts. The field needs the square.", mistake: "field-or-potential", work: [`9 × ${num(Math.abs(count))} / ${per(r1 / 100)} = ${num((9 * Math.abs(count)) / (r1 / 100))}`] },
        ],
        typed: { unit: "V/m", hint: `Draw a globe of ${cm(r1)} around the center. Which of the two charges are inside it?` },
        solution: [
          `Everything looks the same from all sides, so draw a globe of ${cm(r1)} around the center. The field is equally strong all over it.`,
          between ? `The skin of the hollow ball is ${cm(R)} out, so it lies outside this globe and does not count. Inside is only the bead with ${signed(core)}.` : `The bead and the skin at ${cm(R)} are both inside this globe. Together: ${total([core, skin])} = ${amount(all, "billionth")}.`,
          `E = k × (charge inside) / r² = 9 × 10⁹ × ${nano(Math.abs(count))} / ${per(r1 / 100)}² = ${num(E)} V/m.`,
          `It points ${count > 0 ? "straight out, because the charge inside is plus" : "straight in, because the charge inside is minus"}.`,
        ],
        sense: `Crossing the skin, the field jumps, because at that moment the ${amount(skin, "billionth", signed)} begin to count.`,
        proof: () => Math.abs(slope((x) => climb(core * 1e-9, x), r1 / 100, r1 * 1e-5) * -1 + shellPush(skin * 1e-9, R / 100, r1 / 100)),
      };
    },
  },
  {
    id: "no-circles", name: "The road does not matter", concept: true,
    spot: "The question speaks of different roads between two places, of a closed trip, or of a field drawn in a strange way: could charges at rest make it?",
    teach: [
      "Try to build a machine that cheats. Suppose a trip from A to B costs 5 joules by the left road and 8 by the right road. Then go left on the way there and right on the way back. You pay 5 and get 8, and so you gain 3 joules in every round, for ever, from charges that just lie there and are not used up. Nobody has ever found such a gift.",
      "So between two places every road costs the same, and a trip that ends where it began costs nothing at all. This is what allows us to give each place one number, its potential. If the road mattered, one place would need many numbers.",
      "This rules out many fields at a glance. Lines that close into rings. Arrows that all point the same way but are longer on one side. A strong field that stops at a sharp edge, with its arrows running along the edge. In each case you can find a small loop on which a charge gains on one side and loses less on the other.",
      "One warning. All this is for charges at rest. Near a changing magnet the field does go around in rings, and a loop can gain energy. Every power station lives on that. The energy is not a gift there, for something else pays: the engine that turns the magnet.",
    ],
    see: {
      demo: { widget: "chargemap" },
      guess: "Below the picture stands the circulation around the rim of the ball: what the field would do for a charge carried once around. Choose any of the three sets of charges and look for a place where it is not zero.",
      saw: "There is none. With one charge, with plus and minus and with two plus charges it stays at 0, inside and outside, for small and large rims. The flux jumps when a charge gets in, but the circulation never does.",
    },
    plan: [
      "Look at the start and the end of the trip. If they are the same place, the total is zero.",
      "For two roads between the same places, the cost is the same.",
      "If a drawing of a field looks strange, walk a small loop in it and add up: with the arrows plus, against them minus, across them nothing.",
      "If the sum is not zero, charges at rest cannot make that field.",
      "Ask whether something changes, such as a magnet. Then loops may gain energy.",
    ],
    say: {
      ask: "Why can the field lines of charges at rest never close into a ring?",
      points: ["Along a line the field always points forward", "A charge carried once around the ring would be pushed all the way", "It would come back to the start with more energy, and nothing is used up", "So the field of charges at rest cannot do that"],
      model: "Along a field line the arrows always point forward. If the line closed into a ring, I could let a charge run around it, and it would be pushed all the way. It would come back to its start with more energy than before, though nothing had been used up. I could repeat that for ever. Charges at rest give no such gift, so their lines have to begin and end somewhere.",
    },
    step: "No going around",
    before: { lesson: "conservative-forces", what: "two ways up a hill, and why a round trip costs nothing" },
    make: fromCases({
      1: [
        (r) => {
          const cost = r.pick([3, 4, 6, 8, 12, 20]), [thing, long, tail] = r.pick([["bead", "in a wide curve that is three times as long", "The curve"], ["foil ball", "in a zigzag that is twice as long", "The zigzag"], ["cork ball", "around a chair, five times as far", "The detour"], ["paper ball", "along a spiral, ten times as far", "The spiral"]] as const);
          return {
            question: `Some charged balls are fixed in a room. Carrying a charged ${thing} straight from A to B takes ${cost} millionths of a joule. How much does it take to carry it from A to B ${long}? Leave friction and gravity out.`,
            right: [`${cost} millionths of a joule, just the same`, "Only the potentials at A and at B count, and these are the same for every road."],
            wrong: [["More, because the way is longer", "The longer way has more steps. But some of them go across the push and cost nothing, and what you climb too much you get back on the way down.", "longer-road"], ["Less, because the push is weaker along a gentle way", "A gentler way has a weaker push along it, but over a longer stretch. The two balance exactly.", "part-left-out"]],
            solution: ["The balls are at rest, so every place in the room has one potential.", "The work is the charge times the difference between the potentials of B and A.", `${tail} begins at the same A and ends at the same B. So it takes the same ${cost} millionths of a joule.`],
            sense: "It is like carrying a box to the third floor: the stairs, the ramp or the ladder, the height is the same.",
            because: "If one road were cheaper, you could go there on it and come back on the other, and gain energy with every round from charges that never change.",
          };
        },
        (r) => {
          const [path, back] = r.pick([["once around a charged ball in a wide square", "corner"], ["along a figure of eight between three charged balls", "starting point"], ["out of the door, through the garden and in again by the window", "hook on the wall"], ["around two charged plates in an oval", "starting point"], ["in a triangle, past a plus and past a minus charge", "corner"]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} carries a charged bead ${path} and puts it back on the same ${back}. All other charges are fixed. How much work has the electric field done in total?`,
            right: ["None, because the gains and the losses cancel", "The bead ends at the potential where it began. What the field gave on one part of the trip it took back on another."],
            wrong: [["Some, and more for a longer trip", "The field did push on every part of the way. But it helped on some parts and held back on others, and over a closed trip these cancel.", "longer-road"], ["It depends on whether the other charges are plus or minus", "The signs turn every push around, on all parts of the way. Zero stays zero.", "part-left-out"]],
            solution: ["The work of the field is the charge times the drop in potential, from start to finish.", "Here start and finish are the same place, with the same potential.", "So the drop is zero, and the work in total is zero, whatever happened on the way."],
            sense: "The same is true for the height of a round walk: up and down add up to nothing.",
            because: "Around one single charge, every bit of the trip outward is matched by a bit inward at the same distance, with an opposite push along the way. With many charges it holds for each one of them.",
          };
        },
        (r) => {
          const d = r.pick([10, 20, 30, 50]), part = r.pick([["halfway around", "half a circle"], ["a quarter of the way around", "a quarter of a circle"], ["all the way around", "a full circle"]] as const);
          return {
            question: `A charged ball is fixed in the middle of a table. You move a small charged bead ${part[0]} it, always at the same distance of ${d} cm. How much work do you do against the field?`,
            right: ["None, because the push points across your way", "At a fixed distance the push points straight across your way at every step. And the potential is the same all along."],
            wrong: [["A lot, because the push has to be overcome all the way", "The push is there all the way, that is true. But it points outward or inward, never along your way, so it costs nothing.", "longer-road"], [`Force times the length of ${part[1]}`, "Force times way is right only if the force points along the way. Here it stands at a right angle to it.", "longer-road"]],
            solution: ["The push of a single charge points straight away from it, or straight toward it.", "On a circle around the charge every small step goes across this direction.", "A push across the way does no work, so the whole trip costs nothing."],
            sense: "In the same way, gravity does no work on a cart that rolls on level ground.",
            because: `At ${d} cm the potential is k q / r with the same r everywhere on the circle. Nothing changes, so nothing is paid.`,
          };
        },
      ],
      2: [
        (r) => {
          const [picture, tale] = r.pick([["rings around a point, like ripples in a pond", "rings"], ["closed loops, like those of a racetrack", "loops"], ["a whirl, like water around a drain that never gets closer to it", "whirls"], ["rings around a straight line, like bracelets on an arm", "rings"]] as const);
          return {
            question: `A student draws an electric field whose lines are ${picture}. Can charges at rest make such a field?`,
            right: ["No, because a round trip would gain energy", "The field pushes a charge on such a line forward all the way, and it comes back to the start with more energy. Charges at rest cannot do that."],
            wrong: [["Yes, around a strong enough charge", "The field of a charge at rest points straight away from it or straight toward it. More charge makes it stronger, but never bends it into a ring.", "lines-as-threads"], ["Yes, if many charges are placed in a circle", "Each of them makes a field without any circling. Add up many fields without circling, and there is still none.", "lines-as-threads"]],
            solution: [`Follow one of the ${tale} with a small plus charge. The arrows point forward everywhere along it.`, "So the field does work on the charge all the way around, and never takes any back.", "But for charges at rest a trip back to the start has to add up to zero.", "So such a field is impossible here."],
            sense: "Fields like this do exist, but only around a magnetic field that is changing.",
            because: "If the field were the slope of a potential, the potential would have to fall all the way around and yet be back at its old value at the start. No landscape does that.",
          };
        },
        (r) => {
          const [ab, bc] = r.pick([[30, 50], [20, -50], [-40, 10], [60, 20], [-30, -20], [50, -20], [-10, 60], [40, -90], [-70, 30], [15, 25], [80, -30], [-20, -60]] as const), ca = -(ab + bc), way = (n: number) => `${num(Math.abs(n))} volts ${n > 0 ? "higher" : "lower"}`, [a, b, c] = r.pick([["A", "B", "C"], ["the nail", "the screw", "the hook"], ["the red point", "the blue point", "the green point"]] as const);
          return {
            question: `Among some fixed charges, ${b} is ${way(ab)} than ${a}, and ${c} is ${way(bc)} than ${b}. How does ${a} compare with ${c}?`,
            right: [`It is ${way(ca)} than ${c}`, `Around the closed trip the steps must add up to zero: ${num(ab)} ${bc < 0 ? "−" : "+"} ${Math.abs(bc)} ${ca < 0 ? "−" : "+"} ${Math.abs(ca)} = 0.`],
            wrong: [[`It is ${way(-ca)} than ${c}`, `That is how ${c} compares with ${a}. The question asks the other way around.`, "sign-dropped"], ["You cannot say without knowing the road between them", "No road is needed. Each point has one voltage, whichever way you come.", "longer-road"], [`It is ${way(ab - bc)} than ${c}`, "One of the two steps was taken with the wrong sign.", "sign-dropped"]],
            solution: [`Go around: from ${a} to ${b} the voltage changes by ${num(ab)}, from ${b} to ${c} by ${num(bc)}.`, `So from ${a} to ${c} it changes by ${num(ab)} ${bc < 0 ? "−" : "+"} ${Math.abs(bc)} = ${num(ab + bc)}.`, `Back from ${c} to ${a} it must change by ${num(ca)}, so that the whole round trip gives zero.`],
            sense: "Electricians use this all the time: around any closed loop of a circuit the voltages add up to zero.",
            because: `Give ${a} any voltage you like, say 100. Then ${b} is at ${num(100 + ab)} and ${c} at ${num(100 + ab + bc)}. The difference is there to read.`,
          };
        },
        (r) => {
          const [law, name] = r.pick([["1/r³", "the third power"], ["1/r", "the first power"], ["1/r⁴", "the fourth power"], ["1/r⁵", "the fifth power"]] as const);
          return {
            question: `Imagine a world in which charges push along the line between them, but the push falls off as ${law}. Would a trip around a closed loop still cost nothing?`,
            right: ["Yes, each step outward is paid back by a step inward", "All this needs is a push along the line that depends on the distance alone. Steps around the charge cost nothing, and a step outward and one inward at the same distance cancel. The power does not come in."],
            wrong: [["No, only the inverse square makes the loops cancel", "The square matters for the other law, the one about flux. For closed trips any power will do.", "part-left-out"], ["No, a push that falls off faster would favor the longer road", "However it falls off, on the way out and on the way back you pass the same distances.", "longer-road"]],
            solution: ["Take a single charge and cut the trip into small steps, some around it and some in or out.", "The steps around go across the push and cost nothing.", `The steps in and out depend only on the distance. That is true for ${law} as well.`, "So a closed trip still adds up to zero. It is the flux law that would fail in such a world."],
            sense: "So the two laws share the work: no circling says that the push points along the line, and the flux law says that it goes as 1/r².",
            because: `You could still draw up a table of what each distance costs, with ${name} in it. Two trips with the same start and end would read the same two lines of that table.`,
          };
        },
      ],
      3: [
        (r) => {
          const [name, gapName] = r.pick([["two large charged plates", "the plates"], ["the two plates of a capacitor", "the plates"], ["two charged metal sheets", "the sheets"]] as const), strong = r.pick([1000, 2000, 5000]);
          return {
            question: `A drawing shows the field between ${name}: ${num(strong)} V/m straight across, equally strong everywhere, and then at the edge of ${gapName} it stops at once, with zero field outside. Can that be right?`,
            right: ["No, the field must fade out gradually past the edge", "Go along the field inside, and come back just outside the edge. If there were no field out there, the loop would gain energy. So the field bulges outward and gets weaker little by little."],
            wrong: [["Yes, because the charges are only on the plates", "The charges are there, but their field reaches everywhere. What decides is whether a loop across the edge adds up to zero.", "lines-as-threads"], ["Yes, if the plates are large enough", "Large plates make the field in the middle even. At their edge it must still fade out step by step.", "part-left-out"]],
            solution: ["Take a narrow loop across the edge: one long side inside, along the field, the other long side outside.", `Inside, the field does ${num(strong)} joules of work on each coulomb for every meter.`, "Outside, the drawing has no field, so nothing is paid back. The two short sides run across the field.", "The loop would gain energy at each round. So a sharp edge is impossible, and the field must reach out past the plates."],
            sense: "Real plates do have such a fringe. It reaches out about as far as the gap is wide.",
            because: "Start at the edge and look at the voltage in the open air: it has to go from the value of one plate to that of the other over a finite way. So there is a slope, and that is a field.",
          };
        },
        (r) => {
          const [way, side, rows] = r.pick([["to the right", "higher up", "upper"], ["to the left", "farther down", "lower"], ["to the north", "farther east", "eastern"], ["straight up", "farther to the right", "right-hand"]] as const);
          return {
            question: `In an empty region all arrows of a field point ${way}, but they get longer the ${side} you look. Can charges at rest somewhere else make this field?`,
            right: ["No, because a round trip could gain energy", `Go along the long arrows and come back against the short ones. On the ${rows} row the push is stronger than what you pay on the way back. That is a circulation, though no line is bent.`],
            wrong: [["Yes, because no line closes into a ring", "The lines need not be bent. What counts is the sum around a loop, and here it is not zero.", "lines-as-threads"], ["Yes, a stronger charge on that side would do it", "A charge on that side would also turn the arrows. It cannot make them longer and leave them all parallel.", "part-left-out"]],
            solution: [`Walk a small rectangle: first with the arrows along the ${rows} side, then across, then back against the arrows, then across again.`, "Across the arrows nothing is gained or paid.", "With the long arrows you gain more than you pay against the short ones.", "So the loop does not add up to zero, and charges at rest cannot make this field."],
            sense: "A river flows faster toward the middle. A small paddle wheel between the bank and the middle is turned by that. So the flow has a circulation, though it runs straight.",
            because: "Try to draw its level surfaces. They would stand straight across all arrows, so equally spaced along each row. But a stronger field needs them closer together, and both at once is impossible.",
          };
        },
        (r) => {
          const [from, body] = r.pick([["the tip of a charged metal rod", "rod"], ["the left end of a charged metal bar", "bar"], ["the rim of a charged metal plate", "plate"], ["the top of a charged metal ball", "ball"]] as const);
          return {
            question: `Someone draws a field line that leaves ${from}, bends around and ends on the other side of the same ${body}. All charges are at rest. Why is this impossible?`,
            right: ["Because all of the metal is at one voltage", "Along a field line the voltage always falls. This line would start and end at the same height, and yet go downhill all the way."],
            wrong: [["Because field lines are always straight", "Between several charges they are bent nearly everywhere. Bending alone is not forbidden.", "lines-as-threads"], ["It is possible, if one side is plus and the other minus", "One side of a metal can be plus and the other minus, when something from outside does that. Even then the whole piece is at one voltage, so no line can join them.", "part-left-out"]],
            solution: ["Follow the line. The field points forward along it, so the voltage falls at every step.", "At its end the voltage must therefore be lower than at its beginning.", `But in a metal at rest charges move until the whole ${body} is at one voltage.`, "Both cannot be true. So the line must end on something else, or run off to infinity."],
            sense: "A stream cannot leave a lake, flow downhill all the way and end in the same lake.",
            because: "Close the loop through the inside of the metal, where there is no field. A charge carried around it would gain energy outside and pay nothing inside.",
          };
        },
        (r) => {
          const many = r.pick([50, 200, 1000]), place = r.pick(["in a transformer", "in a power station", "in a phone that lies on its charging pad", "in the dynamo of a bicycle"]);
          return {
            question: `A coil ${place} is a wire that goes around ${num(many)} times. Charge that has gone all the way around has gained energy in every turn. Does that break the rule that a closed trip costs nothing?`,
            right: ["No, because here a magnetic field is changing", "The rule is for the field of charges at rest. A changing magnetic field makes an electric field that does go around in rings. The energy comes from whatever changes the magnet."],
            wrong: [["Yes, so the rule is only roughly true", "For charges at rest it is as exact as anything we know. Here the condition of the rule is not met.", "part-left-out"], ["No, because the gain comes from the length of the wire", "A longer wire in a field of resting charges would gain nothing. It is the changing magnetic field that makes each turn count.", "longer-road"]],
            solution: ["The rule says: the field of charges at rest has no circulation.", "In such a coil the magnetic field changes all the time.", "That makes another kind of electric field, whose lines do close into rings around the changing magnetic field.", "The energy is not free. Whatever changes the magnetic field pays for it: an engine, the power line or the legs of a cyclist."],
            sense: "So the word potential, as one number for each place, does not tell the whole story there.",
            because: "Stop the change and leave everything else as it is: the gain is gone at once, though the wire goes around as many times as before.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} thinks about another kind of charge. Its push would not point away from it but sideways, at a right angle to the line from the charge, always turning the same way around. Could every place then still have a potential?`,
            right: ["No, a trip around the charge would gain energy", "On a circle around the charge the push always points forward. So the same place would get a new value with each round."],
            wrong: [["Yes, as long as the push depends only on the distance", "That is only half of the condition. The push must also point along the line to the charge.", "part-left-out"], ["Yes, because the charge is at rest", "Resting is what our charges do, and their push points along the line. This one would circle even at rest.", "part-left-out"]],
            solution: ["Go around the charge on a circle. At every step the push points along your way.", "So the work of a full round is the push times the whole length of the circle, and not zero.", "After one round you are back at the same place with more energy.", "So no single number can belong to this place."],
            sense: "Our real charges push along the line, so a trip around them costs nothing. That is what makes voltage possible.",
            because: "It would be like a staircase that goes up in a ring and joins its own beginning. You can draw it, but you cannot say how high a step is.",
          };
        },
      ],
    }),
  },
  {
    id: "height-and-steepness", name: "High is not steep", concept: true,
    spot: "A voltage is given, large, zero or the same everywhere, and the question is whether and which way a charge is pushed. Or it is about level surfaces.",
    teach: [
      "Think of a fish deep down in the sea. The pressure there would crush a car. But the fish floats quietly, because the water presses equally from all sides. Now think of the thin straw in your glass. The pressures are small, but they are different at the two ends, and the drink moves. What moves water is not pressure. It is a difference of pressure.",
      "Voltage is to charge what pressure is to water. How high it is says nothing about a push. A bird, a hollow metal ball or a whole car can be at 100,000 volts, and nothing inside notices. And a spot at zero volts can be a wild place, if it is plus on one side and minus on the other.",
      "So always look at the neighborhood. The same everywhere: no field. Changing quickly: a strong field. It points to where the voltage is lower, and a minus charge is pushed the opposite way, to where it is higher. Along a surface of equal voltage nothing changes, so the field has no part along it, and has to stand at a right angle to it.",
    ],
    see: {
      demo: { plot: "voltsum" },
      guess: "Set both charges to 3 nC and read voltage and field in the middle. Then set the right one to −3 nC. Which of the two numbers becomes zero, and what happens to the other?",
      saw: "With two plus charges the middle is at 2,700 V, and the field there is 0: high and level. With plus and minus it is at 0 V, and the field is 1,350 V for every centimeter: not high at all, but very steep.",
    },
    plan: [
      "Is the question about the voltage itself, or about how it changes nearby? A push is always about the change.",
      "Compare two neighboring places. The same voltage: no push from one to the other.",
      "Different voltages: plus charges are pushed to the lower one, minus charges to the higher one.",
      "Level surfaces close together mean a strong field, far apart a weak one. The field crosses them at a right angle.",
    ],
    say: {
      ask: "Someone in a metal cabin is lifted to 500,000 volts and feels nothing. How can that be?",
      points: ["Only differences of voltage push charge", "The cabin and everything in it are at the same voltage", "So there is no field inside and no current through the person", "It would be dangerous to touch something at another voltage"],
      model: "What pushes charge is a difference in voltage, not the voltage itself. The cabin and everything in it, the person too, are at the same 500,000 volts. So there is no field inside, and no current through the body. It gets dangerous only if the person touches something at another voltage, such as the ground. Then the whole difference would drive a current through them.",
    },
    step: "Level ground",
    before: { lesson: "fields", what: "height and steepness on a map, and the arrow that points the steepest way up" },
    make: fromCases({
      1: [
        (r) => {
          const [animal, volts] = r.pick([["A squirrel", 20000], ["A crow", 10000], ["A pigeon", 25000], ["A parrot", 15000], ["A small owl", 30000]] as const);
          return {
            question: `${animal} sits on a bare wire at ${num(volts)} volts, and nothing happens to it. What would put it in danger?`,
            right: ["Touching a second wire that is at another voltage", "Then there would be a voltage across its body, and that drives a current."],
            wrong: [["The voltage of the wire slowly rising to twice as much", "All of the animal would rise along with it. There would still be no difference from foot to foot.", "high-means-strong"], ["Holding on with both feet instead of one", "Both feet are on the same wire and at the same voltage. Between them there is as good as no difference.", "high-means-strong"]],
            solution: ["A current needs a push, and a push needs a difference in voltage.", `On one wire every part of the animal is at the same ${num(volts)} volts.`, "Only when it touches something at another voltage, a second wire or a post, is there a difference across its body."],
            sense: "Large birds do get killed at power lines, when their wings reach from one wire to another or to the mast.",
            because: "Add the same number of volts to everything the animal touches, and no difference changes. So the number alone cannot do any harm.",
          };
        },
        (r) => {
          const [room, volts] = r.pick([["a hollow metal ball", 50000], ["a closed metal cabin", 200000], ["a metal box", 8000], ["a cage of dense wire mesh", 100000]] as const), sign = r.pick(["plus", "minus"]);
          return {
            question: `Everywhere inside ${room} the voltage is ${num(volts)} volts. You let go of a small bead with a ${sign} charge in there. Leave gravity out. What does it do?`,
            right: ["It stays where it is", "The voltage is the same in every direction, so there is no slope and no push."],
            wrong: [["It is thrown against the wall, because the voltage is so high", "High and level is still level. A push needs a change of voltage from one place to the next.", "high-means-strong"], [`It drifts to the middle, because ${sign === "plus" ? "the walls push it away" : "it gets as far from the metal as it can"}`, "Then the middle would have to be at another voltage than the rest. It is not.", "part-left-out"]],
            solution: ["The field is the slope of the voltage.", "Inside, the voltage is the same everywhere, so the slope is zero in all directions.", "No field means no push, for a plus and for a minus charge alike."],
            sense: "A ball on a high plateau does not roll either.",
            because: "Move the bead from any place in there to any other one. No energy is gained or lost, so nothing can have pushed it along the way.",
          };
        },
        (r) => {
          const near = r.pick([1, 2, 3]), far = near * r.pick([3, 4, 5]), step = r.pick([10, 20, 50, 100]);
          return {
            question: `A map shows surfaces of equal voltage, one for every ${step} volts. At place A they are ${near} mm apart, at place B ${far} mm. Where is the field stronger?`,
            right: ["At A, where the surfaces are close together", `The same ${step} volts are climbed on a shorter way there, so the slope is steeper.`],
            wrong: [["At B, where there is more room between them", "More room means that the voltage changes more slowly. That is a gentle slope and a weak field.", "upside-down"], [`Equally strong, for the steps are ${step} volts everywhere`, "The steps are equal in volts, but not in millimeters. The field is volts for each meter.", "part-left-out"]],
            solution: ["The field is the change of voltage divided by the way.", `At A it is ${step} volts in ${near} mm, at B ${step} volts in ${far} mm.`, `The same change on a way ${far / near} times shorter is ${far / near} times as steep. So the field at A is ${far / near} times as strong.`],
            sense: "On a hiking map the steep places are also where the lines crowd.",
            because: `Carry one coulomb across one gap: ${step} joules in both cases. On the shorter way you have to push harder for that.`,
          };
        },
        (r) => {
          const add = r.pick([100, 500, 1000, 5000]), where = r.pick(["in a circuit with a lamp", "around three charged balls", "between two charged plates", "in a flashlight"]);
          return {
            question: `Someone chooses another starting place for counting volts, so that every voltage ${where} gets ${num(add)} volts larger. What happens to the pushes on the charges?`,
            right: ["Nothing at all changes", "Every push comes from a difference between two places, and all differences are what they were."],
            wrong: [["All charges are pushed harder", "The numbers are larger, but the slopes are the same. It is as if you counted mountains from the bottom of the sea.", "high-means-strong"], ["Plus charges are pushed harder, minus charges less", "Neither feels the number itself. Both feel only how it changes nearby.", "high-means-strong"]],
            solution: ["The field is the slope of the voltage.", `Adding ${num(add)} volts everywhere lifts the whole landscape and changes no slope.`, "So all fields and all pushes stay the same. Which place we call zero is our own choice."],
            sense: "In a car the body is called zero volts, in a house the ground is. Lamps do not care.",
            because: `The work to carry a charge from one place to another is the charge times a difference. The added ${num(add)} volts stand in both numbers and drop out.`,
          };
        },
      ],
      2: [
        (r) => {
          const q = r.pick([2, 3, 5, 8]), gap = r.pick([4, 6, 10, 20]), same = r.chance(0.5);
          return same
            ? {
              question: `Two equal charges of +${q} billionths of a coulomb sit ${gap} cm apart. What do you find exactly in the middle between them?`,
              right: ["A high voltage and no field at all", "The two voltages add up, for they are plain numbers. The two arrows are opposite and cancel."],
              wrong: [["No voltage and no field, because the two cancel", "The arrows cancel. Voltages have no direction, and two plus charges lift it twice.", "heights-as-arrows"], ["A high voltage and so a strong field", "It is high there, but level: to both sides it goes up equally. A high place need not be steep.", "high-means-strong"]],
              solution: ["The voltage is a sum of numbers. Both charges are plus, so both raise it.", "The field is a sum of arrows. Each charge pushes a plus bead away from itself, one to the right and one to the left.", "In the middle these are equally strong, so they cancel. What is left is a high place with level ground."],
              sense: "Along the line it is the bottom of a valley between two hills, a valley that lies high up.",
              because: "By symmetry a bead in the exact middle cannot know which side to go to, so nothing pushes it. But to bring it there took work all the way.",
            }
            : {
              question: `A charge of +${q} billionths of a coulomb and one of −${q} sit ${gap} cm apart. What do you find exactly in the middle between them?`,
              right: ["Zero volts and a strong field", "The two voltages are plus and minus the same number. But both arrows point from the plus to the minus and add up."],
              wrong: [["Zero volts and so no field", "The voltage passes through zero there on its way down. It is like a steep road that crosses sea level.", "high-means-strong"], ["Zero volts and no field, because the two charges cancel", "The plus pushes a plus bead away, the minus pulls it in. In the middle both of these point the same way.", "arrows-as-numbers"]],
              solution: ["The voltage is a sum of numbers, one plus and one minus, equally large. It is zero.", "The field is a sum of arrows. The arrow of the plus points away from it, that of the minus toward it.", "In the middle both point the same way, toward the minus. So the field is twice that of one charge alone."],
              sense: "Go a little toward the plus, and the voltage is above zero. A little toward the minus, and it is below. So it is steep.",
              because: "A plus bead let go in the middle surely flies to the minus charge. So there must be a push, whatever the voltmeter shows.",
            };
        },
        (r) => {
          const [low, high] = r.pick([[100, 300], [200, 500], [50, 400], [1000, 1500]] as const), minus = r.chance(0.5), what = minus ? r.pick(["An electron", "A bead with a minus charge"]) : r.pick(["A bead with a plus charge", "A proton"]);
          return {
            question: `Two plates face each other in an empty tank. One is at +${num(low)} volts, the other at +${num(high)} volts. ${what} is let go in the middle. Which way does it go? Leave gravity out.`,
            right: [`Toward the plate at +${num(minus ? high : low)} volts`, minus ? "A minus charge is pushed to where the voltage is higher." : "A plus charge is pushed to where the voltage is lower, even if that is still above zero."],
            wrong: [[`Toward the plate at +${num(minus ? low : high)} volts`, minus ? "That is where a plus charge would go. For a minus charge it is the other way around." : "That would be uphill. A plus charge runs down, from high to low voltage.", "sign-dropped"], [minus ? "Nowhere, because both plates attract it equally" : "Nowhere, because both plates are plus and push it away", `Both are above zero, that is true. But what counts is the difference, and here it is ${num(high - low)} volts.`, "high-means-strong"]],
            solution: [`Between the plates the voltage falls from ${num(high)} to ${num(low)} volts. So there is a field, and it points toward the plate at ${num(low)}.`, `A plus charge is pushed along the field, a minus charge against it.`, `${what} ${minus ? "has a minus charge, so it goes" : "goes"} to the plate at +${num(minus ? high : low)} volts.`],
            sense: `Take ${num(low)} volts away from both numbers. Then it is a plate at 0 and one at +${num(high - low)}, and everything looks familiar.`,
            because: minus ? "Its energy is charge times voltage. With a minus charge a higher voltage means less energy, and things let go move toward less energy." : "Its energy is charge times voltage. It is lower at the plate with the lower voltage, and things let go move toward less energy.",
          };
        },
        (r) => {
          const shape = r.pick(["egg", "peanut", "dented ball", "long loaf"]);
          return {
            question: `Around some charges a surface of equal voltage has the shape of ${shape === "egg" ? "an egg" : `a ${shape}`}. How does the field stand on this surface?`,
            right: ["At a right angle to the surface at every spot", "If the arrow leaned over, it would have a part along the surface, and the voltage would change along it."],
            wrong: [["Always straight away from the middle of the figure", "That is so only for a ball. The field looks at the surface right where it is, not at a middle.", "lines-as-threads"], ["Along the surface, from one end to the other", "Then a charge moving along the surface would gain energy, and the voltage would not be equal there.", "lines-as-threads"]],
            solution: ["On this surface the voltage is the same everywhere, so moving a charge along it takes no work.", "A push along the surface would do work. So the field has no part along it.", `What is left is the part straight out of the surface or into it. So it stands at a right angle, on ${shape === "egg" ? "an egg" : `a ${shape}`} as on a ball.`],
            sense: "The steepest way down a hillside also goes straight across the contour lines, whatever shape the hill has.",
            because: "Cut out a very small patch and look at it closely. It is flat, and on both sides the voltage changes only as you leave it. So the slope points straight across.",
          };
        },
        (r) => {
          const [what, top] = r.pick([["highest point", "top of a hill"], ["lowest point", "bottom of a valley"]] as const), x = r.pick([2, 3, 5, 8]);
          return {
            question: `A graph shows the voltage along a line. At the ${x} cm mark the curve has its ${what}, ${what === "highest point" ? "900 volts" : "−900 volts"}. How large is the part of the field along the line there?`,
            right: ["Zero, because the curve is level there", `It is like the ${top}. The ground is level there, so the slope is zero.`],
            wrong: [["The largest on the whole line", "The voltage itself is farthest from zero there. The field is its slope, and that is zero at such a point.", "high-means-strong"], ["You have to divide 900 volts by the distance", "The 900 volts say how far the curve is from zero. The field asks how fast it changes right there.", "high-means-strong"]],
            solution: ["The field along the line is minus the slope of the curve.", `At its ${what} a curve ${what === "highest point" ? "has stopped rising and not yet begun to fall" : "has stopped falling and not yet begun to rise"}.`, "So the slope is zero there, and so is the part of the field along the line."],
            sense: "The field may still have a part across the line. The graph cannot tell.",
            because: "Take one small step to the left and one to the right. Both lead to nearly the same voltage as before, so a charge would pay and gain nothing.",
          };
        },
      ],
      3: [
        (r) => {
          const [a, b, c] = r.pick([[100, 200, "cross like two roads"], [50, 60, "touch along a line"], [0, 500, "cut through each other"], [-20, 20, "meet at one point"]] as const);
          return {
            question: `In a drawing the surface at ${num(a)} volts and the surface at ${num(b)} volts ${c}. What do you say to that?`,
            right: ["It is impossible, because each place has one voltage", "Where they meet, a charge would have two different energies at once."],
            wrong: [["It happens where the field is very strong", "In a strong field the two come close together. But they never meet.", "high-means-strong"], ["It happens where two charges are close to each other", "Two charges make one landscape together. Even there each place has one height.", "lines-as-threads"]],
            solution: ["The voltage is a number that belongs to each place: the work for each coulomb to get there.", "It does not depend on the road, so there is only one such number.", `A place on both surfaces would have ${num(a)} and ${num(b)} volts at the same time. That cannot be.`],
            sense: "On a map the contour lines for 100 m and 200 m never cross either.",
            because: "Suppose they met. Then from there to any other place there would be two different costs, and a round trip through this point would give free energy.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), kv = r.pick([110, 220, 380, 400, 500]);
          return {
            question: `${who} repairs a power line at ${kv},000 volts while it is switched on, from a helicopter. ${who} wears a suit of metal mesh and first of all connects it to the wire. Why is that a good idea?`,
            right: ["The suit puts all of the body at the same voltage", "Charge flows onto the suit for a moment. After that the body sits inside a shell at the voltage of the wire. There is no field in it and no difference across the body."],
            wrong: [["The suit keeps the high voltage away from the body", `The body is at ${kv},000 volts as well. That does no harm, because all of it is at the same voltage.`, "high-means-strong"], ["The metal leads the current down to the ground", "Nothing joins the helicopter to the ground, and that is important. If something did, a huge current would flow.", "part-left-out"]],
            solution: ["Before contact, suit and wire are at different voltages. Coming near, there is a strong field between them, and a spark.", "The spark goes to the metal and not to a finger. Then suit and wire are at the same voltage.", "Inside the metal shell everything is at one voltage, so there is no field and no current through the body."],
            sense: "This is really done. The only thing one must never do up there is to touch something at another voltage as well.",
            because: "What harms is a current through the body, and a current needs two places with different voltages. The suit makes sure that there is only one voltage to touch.",
          };
        },
        (r) => {
          const [from, to] = r.pick([["a ball marked A", "a ball marked B"], ["the left plate", "the right plate"], ["the copper wire", "the steel nail"], ["the needle", "the disk"]] as const);
          return {
            question: `One field line runs from ${from} to ${to}. You know nothing about the charges on them. What is certain?`,
            right: [`${capital(from.replace(/^a /, "the "))} is at the higher voltage`, "Along a field line it always goes downhill. So the beginning is higher than the end."],
            wrong: [["Nothing, for that you need the size of the charges", "The size would tell how far down it goes. That it goes down follows from the line alone.", "part-left-out"], [`${capital(to.replace(/^a /, "the "))} is at a voltage below zero`, "It may be far above zero, only lower than where the line began. Where zero is, is our choice.", "high-means-strong"]],
            solution: ["A field line follows the arrows of E, and E points toward falling voltage.", "So with every step along the line the voltage gets lower.", "The beginning is therefore higher than the end. How much higher, and where zero lies, the line does not tell."],
            sense: "If you see a brook run from one pond to another, you know which one lies higher, even without a map.",
            because: "Send a plus charge along the line. The field pushes it forward all the way and gives it energy, so its own energy of position must go down.",
          };
        },
        (r) => {
          const n = r.pick([2, 3, 4, 5]), who = r.pick(PEOPLE), [thing, one, unlike] = r.pick([["a metal ball", "ball", "two balls of different size"], ["the round dome of a spark machine", "dome", "a large dome and a small one"]] as const);
          return {
            question: `${who} says: "${capital(thing)} at ${n}0,000 volts must hold more charge than one at 10,000 volts." What is right about that?`,
            right: [`It holds for one and the same ${one}, but not for all ${one}s`, `For one ${one} that stays in its place, twice the voltage is twice the charge. But a small ${one} can have a high voltage with little charge. Voltage is k q / r at the skin. It counts what each coulomb costs there, and not how many there are.`],
            wrong: [["Everything, because voltage is the amount of charge", "Then a spark from your finger, at 10,000 volts, would hold more than a car battery at 12. It is the other way around.", "high-means-strong"], ["Nothing, because voltage and charge have no connection", `For one and the same ${one} they grow together: twice the charge, twice the voltage.`, "part-left-out"]],
            solution: ["For a round ball or dome with charge q the voltage at its skin is k q / r.", "With the same r, more voltage does mean more charge.", `But compare ${unlike}. The small one has a small r, so a little charge already makes a high voltage.`],
            sense: "Water in a thin tall glass can stand higher than in a wide tub, and still be much less water.",
            because: "The units differ: volts are joules for each coulomb. A price for each coulomb cannot at the same time be a number of coulombs.",
          };
        },
      ],
    }),
  },
];

export const coach: LessonCoach = {
  lesson: "electrostatics", mistakes, ideas,
  questions: {
    // Two small balls carry 2 and 3 millionths of a coulomb. They are 0.3 m apart.
    ighhmk: {
      idea: "coulomb", level: 1,
      typed: [
        { value: 0.18, why: "You divided by the distance once. The push falls off with its square, so divide by 0.3 twice.", mistake: "grows-evenly", work: ["0.054 / 0.3 = 0.18 N"] },
        { value: 0.054, why: "The distance is still missing. This would be the push at one meter.", mistake: "stopped-early", work: ["9 × 10⁹ × 6 × 10⁻¹² = 0.054"] },
        { value: 0.00006, why: "You put the distance in as 30 centimeters. The number k is made for meters.", mistake: "powers-of-ten", work: ["0.054 / 30² = 0.00006 N"] },
        { value: 0.00486, why: "You multiplied by the distance squared. But farther apart must mean a weaker push, so it belongs below the line.", mistake: "upside-down", work: ["0.054 × 0.09 = 0.00486 N"] },
      ],
      solution: ["The law is F = k q₁ q₂ / r², with charges in coulombs and the distance in meters.", "Two and three millionths: 2 × 10⁻⁶ × 3 × 10⁻⁶ = 6 × 10⁻¹².", "Times k: 9 × 10⁹ × 6 × 10⁻¹² = 54 × 10⁻³ = 0.054.", "Divided by the distance squared, 0.3 × 0.3 = 0.09: 0.054 / 0.09 = 0.6 N.", "Each ball feels this push, the one with 2 just like the one with 3."],
      sense: "Closer than a meter, so the push must be larger than the 0.054 N at one meter. It is about eleven times larger, because 1 / 0.09 is about 11.",
    },
    // Two tiny charged beads push each other with 5 N. You bring a third charged bead near.
    "1hw5n4a": {
      idea: "add-arrows", level: 1, options: [{ mistake: "third-takes-share" }, { mistake: "third-takes-share" }, null],
      solution: ["Coulomb's law for a pair has only three things in it: the two charges and their distance.", "All three are as before. So the push between the first two is still 5 N.", "The third bead pushes on each of them as well. These are new arrows, added on top.", "So the total on each bead changes, but the part of it that comes from the other old bead does not."],
      sense: "Take the third bead away again, and only its own pushes disappear. The 5 N were there all the time.",
    },
    // A first charge alone would make a field of 30 N/C pointing north, a second alone 40 N/C pointing east.
    "14z5p1z": {
      idea: "add-arrows", level: 2,
      typed: [
        { value: 70, why: "You added the lengths. The arrows point in different directions, north and east.", mistake: "arrows-as-numbers", work: ["30 + 40 = 70 N/C"] },
        { value: 40, why: "That is only the stronger of the two. The other one is there as well.", mistake: "part-left-out", work: ["The stronger one: 40 N/C"] },
        { value: 10, why: "You took one from the other. That would be right if they pointed in opposite directions.", mistake: "arrows-as-numbers", work: ["40 − 30 = 10 N/C"] },
        { value: 2500, why: "2,500 is the square of the answer. The root is still missing.", mistake: "stopped-early", work: ["30² + 40² = 2,500"] },
      ],
      solution: ["Each charge makes its field as if the other one were not there. So there are two arrows, 30 to the north and 40 to the east.", "Lay them tip to tail. They are the two short sides of a triangle with a right angle.", "The long side is the total: 30² + 40² = 900 + 1,600 = 2,500, and √2,500 = 50 N/C."],
      sense: "More than the longer arrow, 40, and less than the sum, 70. At a right angle it always lies between these two.",
    },
    // Moving 2 coulombs of charge up through 9 volts takes how much energy?
    "1t1yzqj": {
      idea: "volts-are-a-price", level: 1,
      typed: [
        { value: 4.5, why: "You divided. But two coulombs must take more energy than one.", mistake: "upside-down", work: ["9 / 2 = 4.5"] },
        { value: 9, why: "9 joules is the price for one coulomb. Two of them go up.", mistake: "part-left-out", work: ["9 volts, so 9 joules"] },
        { value: 0.222, why: "You divided the charge by the voltage. But more volts mean more energy, not less.", mistake: "upside-down", work: ["2 / 9 = 0.222"] },
      ],
      solution: ["9 volts means 9 joules for each coulomb.", "Two coulombs take 2 × 9 = 18 joules."],
      sense: "With 18 joules you could lift a kilogram by nearly 2 meters. A 9 volt battery holds about a thousand times as much.",
    },
    // How high is the potential 0.3 m from a small ball with 3 billionths of a coulomb?
    "14bhkv7": {
      idea: "hill-of-a-charge", level: 1,
      typed: [
        { value: 300, why: "You divided by the distance twice. That gives the field, 300 V/m.", mistake: "field-or-potential", work: ["27 / 0.3² = 300"] },
        { value: 27, why: "27 volts is the potential at one meter. The spot is closer than that.", mistake: "stopped-early", work: ["9 × 10⁹ × 3 × 10⁻⁹ = 27"] },
        { value: 8.1, why: "You multiplied by the distance. But closer to the charge the potential must be higher than at one meter.", mistake: "upside-down", work: ["27 × 0.3 = 8.1"] },
        { value: 0.9, why: "You put the distance in as 30 centimeters. The number k is made for meters.", mistake: "powers-of-ten", work: ["27 / 30 = 0.9"] },
      ],
      solution: ["The potential of one charge is φ = k q / r, with the distance only once.", "k q = 9 × 10⁹ × 3 × 10⁻⁹ = 27.", "27 / 0.3 = 90 volts."],
      sense: "At 1 m it would be 27 V. At less than a third of that distance it is a little more than three times as high.",
    },
    // Halfway between a plus charge and an equal minus charge the voltage is zero. What is the field there?
    fkqs4p: {
      idea: "height-and-steepness", level: 2, options: [{ mistake: "high-means-strong", work: ["Zero volts, so nothing is there that could push."] }, null, { mistake: "part-left-out", work: ["The voltage is zero, and a zero tells nothing about the field.", "So something must be missing in the question."] }],
      solution: ["The voltage is a sum of plain numbers. The plus gives some volts above zero, the minus as many below. Together zero.", "The field is a sum of arrows. Put a small plus bead there. The plus charge pushes it away, the minus charge pulls it in.", "Both of these point the same way, from the plus to the minus. So they add up, and the field is twice that of one charge alone."],
      sense: "Let the bead go and it flies to the minus charge. So there must be a field, whatever the voltage is called.",
    },
    // Two metal plates 3 mm apart are joined to a 12 V battery.
    "88dbqb": {
      idea: "field-is-slope", level: 1,
      typed: [
        { value: 4, why: "The 3 millimeters went in as if they were meters. 4 is the number of volts for each millimeter.", mistake: "powers-of-ten", work: ["12 / 3 = 4"] },
        { value: 0.036, why: "You multiplied. But a thinner gap makes the slope steeper, so divide by the distance.", mistake: "upside-down", work: ["12 × 0.003 = 0.036"] },
        { value: 12, why: "12 is the voltage. The field says how fast it changes along the way.", mistake: "high-means-strong", work: ["12 volts, so 12 V/m"] },
        { value: 0.00025, why: "The fraction is upside down. Steepness is volts divided by meters.", mistake: "upside-down", work: ["0.003 / 12 = 0.00025"] },
      ],
      solution: ["The field is how much the voltage changes for each meter of way.", "It changes by 12 volts over 3 mm, which is 0.003 m.", "12 / 0.003 = 4,000 volts per meter."],
      sense: "Of course there is no whole meter here. But 4 volts for each millimeter is the same slope as 4,000 volts for a meter.",
    },
    // A bird sits on a wire at 10,000 volts and is unharmed. Why?
    "16nemqv": {
      idea: "height-and-steepness", level: 1, options: [{ mistake: "high-means-strong", work: ["10,000 volts must be dangerous.", "So the bird must be made of something that keeps them out."] }, null, { mistake: "high-means-strong", work: ["10,000 volts must be dangerous.", "So something must keep them away from the bird."] }],
      solution: ["What harms is a current through the body. A current needs a push, and a push needs a difference in voltage.", "Both feet of the bird are on the same wire, a few centimeters apart. The voltage there is as good as the same.", "So the whole bird is at 10,000 volts, and nothing drives a current through it."],
      sense: "If it touched a second wire or the mast as well, there would be thousands of volts across its body.",
    },
    // Someone draws an electric field whose lines run in closed circles around a point.
    "1qj5px0": {
      idea: "no-circles", level: 2, options: [{ mistake: "lines-as-threads" }, { mistake: "lines-as-threads" }, null],
      solution: ["Let a small plus charge run along one of the circles. The arrows push it forward all the way.", "It comes back to its start with more energy, and could go around again.", "But each charge at rest makes a field in which a closed trip costs nothing. Add up any number of them, and it is still nothing.", "So charges at rest cannot make this field."],
      sense: "It would be a road that goes downhill all the way around and ends where it began.",
    },
    // A closed bag holds two charged beads, with +5 and −3 billionths of a coulomb. A third with +9 lies just outside.
    hm5j0u: {
      idea: "count-inside", level: 2,
      typed: [
        { value: 1243, why: "You counted the bead outside as well. Its field goes in on one side of the bag and out on the other, and adds nothing.", mistake: "outside-counts", work: ["5 − 3 + 9 = 11", "11 × 10⁻⁹ / (8.85 × 10⁻¹²) = 1,243"] },
        { value: 904, why: "You added 5 and 3 as if both were plus. The field of the minus bead goes in, so it takes flux away.", mistake: "sign-dropped", work: ["5 + 3 = 8", "8 × 10⁻⁹ / (8.85 × 10⁻¹²) = 904"] },
        { value: 2, why: "2 billionths of a coulomb is the charge inside. For the flux, divide it by ε₀.", mistake: "stopped-early", work: ["5 − 3 = 2"] },
        { value: 565, why: "You counted only the first bead. The minus bead is inside too, and it takes a part of the flux back in.", mistake: "part-left-out", work: ["5 × 10⁻⁹ / (8.85 × 10⁻¹²) = 565"] },
      ],
      solution: ["Ask of each bead: inside or outside? The first two are inside, the third is outside and does not count.", "The charge inside is 5 − 3 = 2 billionths of a coulomb.", "Divide by ε₀: 2 × 10⁻⁹ / (8.85 × 10⁻¹²) = 226 V·m."],
      sense: "The flux is above zero, as it must be when there is more plus than minus in the bag. How crumpled the bag is makes no difference.",
    },
    // Inside a hollow charged ball the voltage is the same everywhere.
    pzrw1q: {
      idea: "height-and-steepness", level: 1, options: [null, { mistake: "high-means-strong", work: ["A charged ball has a high voltage, so there must be a strong field in it."] }, { mistake: "high-means-strong", work: ["The voltage is high, so a charge in there must be pushed somewhere.", "The middle is farthest from the charged skin."] }],
      solution: ["The field is how fast the voltage changes from place to place.", "Here it does not change at all, in no direction.", "So the field is zero, however high the voltage may be."],
      sense: "Gauss's law agrees. A globe drawn inside the hollow ball holds no charge, so nothing comes out of it.",
    },
    // A ball with a charge of +3 units sits near one with −1 unit. You draw 12 lines leaving the first ball.
    u3tih6: {
      idea: "count-inside", level: 2,
      typed: [
        { value: 12, why: "You let all the lines run off. But the minus ball is there too, and some of them end on it.", mistake: "part-left-out", work: ["All 12 lines leave."] },
        { value: 16, why: "You added the lines of both balls. But on a minus charge lines end, they do not begin.", mistake: "sign-dropped", work: ["12 + 4 = 16"] },
        { value: 4, why: "Those are the lines that end on the minus ball.", mistake: "stopped-early", work: ["12 / 3 = 4"] },
        { value: 2, why: "2 is the charge that is left over, in units. Each unit has 4 lines.", mistake: "stopped-early", work: ["3 − 1 = 2"] },
      ],
      solution: ["The number of lines goes with the charge. 12 lines for 3 units are 4 lines for each unit.", "On the minus ball, with 1 unit, 4 lines end.", "The other 12 − 4 = 8 lines find no minus charge, so they run off to infinity."],
      sense: "Draw a large globe around both balls. The charge inside is +2, and that has 2 × 4 = 8 lines coming out.",
    },
    // Field lines always cross the equipotential surfaces at right angles. Why?
    r8gfl2: {
      idea: "height-and-steepness", level: 2, options: [{ mistake: "lines-as-threads" }, { mistake: "lines-as-threads" }, null],
      solution: ["On an equipotential surface the voltage is the same everywhere. That is what the word means.", "So carrying a charge along the surface takes no work.", "If the field had a part along the surface, it would push along this way and do work. So it has no such part.", "What is left points straight across the surface: a right angle."],
      sense: "On a hillside, water runs straight across the contour lines too, on a hill of any shape.",
    },
  },
};
