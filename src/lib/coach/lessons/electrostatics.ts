/** The coach for "Charges at rest". See README.md in the folder above. */
import { area, fromCases, moving, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, G_EARTH as g, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "grows-evenly", habit: "scaling", name: "Assumed it changes evenly",
    thinking: "You let one thing grow or shrink in step with another, like half as strong at twice the distance, or four times the distance for four times the charge. Prices and travel times work that way, so it feels natural.",
    why: [
      "Read a page by the light of a single candle one meter away. At two meters you need four candles to make it just as bright, not two. Whatever spreads out in all directions gets thinner with the square of the distance, and the push of a charge does the same.",
      "In numbers, a push of 8 at 1 m is 2 at 2 m and only half a unit at 4 m. It doesn't go 8, 4, 2.",
    ],
    fix: "Say the power before you scale anything. For the push and the field the distance counts twice, so to get from a push back to a distance you need a square root.",
    always: "Twice as far means a push four times weaker.",
  },
  {
    id: "field-or-potential", habit: "names", name: "Mixed up field and potential",
    thinking: "The two formulas look almost the same, k q / r² for the field and k q / r for the potential, and both describe the same charge. So it's easy to grab the wrong one.",
    why: [
      "The units can tell them apart. The potential is in volts and the field is in volts per meter, so the field gets divided by one more meter.",
      "Take a billionth of a coulomb, so that k q is 9. At 3 m the potential is 9 / 3 = 3 V, and the field is 9 / 9 = 1 V/m. The two numbers agree only at 1 m, where both are 9.",
    ],
    fix: "Ask which one the question wants. The field tells you how hard a charge is pushed there, and you divide by r twice. The potential tells you what it costs to bring a charge there, and you divide by r once.",
    always: "Volts: divide by r once. Volts per meter: divide twice.",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Added arrows like plain numbers",
    thinking: "There are two arrows, and you combined their sizes the way you'd add two prices. That works when both point the same way, and nothing warns you when they don't.",
    why: [
      "Imagine walking two dogs. If both pull the same way, their pulls add up. If they pull equally hard in opposite directions, you stay where you are. And if one pulls ahead while the other pulls to the side, you get pulled in between, with less than the sum of the two.",
      "With 6 ahead and 8 to the side, Pythagoras gives a total of 10, not 14.",
    ],
    fix: "Draw one arrow for each charge. If they lie along one line, add them with signs, and if they're at a right angle, use Pythagoras. For any other angle, split each arrow into two parts first.",
    always: "Draw the arrows first, then decide how to add them.",
  },
  {
    id: "heights-as-arrows", habit: "adding", name: "Gave the voltage a direction",
    thinking: "You'd learned to be careful because fields add as arrows, so you treated voltages the same way. From two sides they seem to work against each other, or to form the sides of a triangle.",
    why: [
      "A voltage is a price, so many joules for each coulomb, and a price doesn't point anywhere. If the ball on the left adds 90 joules to the price of getting here and the ball on the right adds another 90, you pay 180.",
      "Think about the middle between two equal plus charges. Both of them pushed back at you on the way in, so getting there can't have been free.",
    ],
    fix: "Work out k q / r for each charge, keeping its sign, and then add them as plain numbers. It doesn't matter which side a charge is on.",
    always: "Voltages are plain numbers: keep the sign, forget the direction.",
  },
  {
    id: "part-left-out", habit: "part", name: "Counted only one part",
    thinking: "One thing in the question stood out, and you worked with that. Something else that counts was easy to miss, like another charge, the other end of a trip, the direction of a push, a factor such as ½ or 9.8, or a condition the rule needs.",
    why: [
      "Every charge nearby adds its share, and a small one close by can matter more than a large one far away. If you leave one out, you've solved a different problem.",
      "A trip has two ends, too. If it ends at 50 volts, you can't say what it costs until you know where it starts. From 40 volts it's 10 joules for each coulomb, and from −50 volts it's 100.",
    ],
    fix: "Before you calculate, list every charge and every number in the question. At the end, check where each one went.",
    always: "Ask what every number in the question is there for.",
  },
  {
    id: "third-takes-share", habit: "everyday", name: "Let a new charge change the old push",
    thinking: "When one more person sits down at the table, everyone gets less cake, and a wall makes the noise behind it quieter. So it seems like a new charge should take a share of the old push, or get in its way.",
    why: [
      "During a solar eclipse the Moon is right between the Sun and us. It blocks the light but not the pull, and the Earth stays in its orbit as on any other day.",
      "Measurements show that charges work the same way. Hang up two charged beads and bring in a third, and you get new pushes on top of the old one, which is still there at full strength.",
    ],
    fix: "Work out each pair as if nothing else were there, then add up the arrows on the one charge you're looking at.",
    always: "Treat each pair as if it were alone, then add the arrows.",
  },
  {
    id: "bigger-pushes-harder", habit: "viewpoint", name: "The bigger charge pushes harder",
    thinking: "A strong person pushes a weaker one around, not the other way. So it seems like the ball with more charge should push harder than it gets pushed.",
    why: [
      "Hook two luggage scales together and let a grown-up pull on one and a child on the other. However hard they pull, both scales show the same number, because a pull has two ends and it's equally strong at both.",
      "You may be thinking of which one moves more. That's the lighter ball, because the same push gets it moving more easily.",
    ],
    fix: "In q₁ q₂ it doesn't matter which charge comes first. Work out the push once, and it's right for both balls, just in opposite directions.",
    always: "One pair, one push, equally hard on both ends.",
  },
  {
    id: "sign-dropped", habit: "direction", name: "Lost a sign or a direction",
    thinking: "You had the right sizes, but a sign got lost or turned around along the way. That happens easily with charges, because the same little minus can mean a kind of charge, a direction, or a low potential.",
    why: [
      "Every atom shows how much the sign matters. Its plus and minus charges add up to zero, so from outside you notice almost nothing. If signs didn't count, everything would push everything else apart with unimaginable force.",
      "The sign also sets the direction. Between two charged plates a plus bead and a minus bead fly to opposite sides, even though they're in the same field.",
    ],
    fix: "Write the sign in brackets with each number, like (−3), and keep it to the last line. Then check with a picture that a plus charge gets pushed away from plus and toward minus.",
    always: "Carry every sign to the last line, then check it with a picture.",
  },
  {
    id: "high-means-strong", habit: "change", name: "High voltage means a strong push",
    thinking: "Voltage is the number everybody quotes, so it seems to tell you how hard a charge is pushed. Lots of volts would mean a strong push, and zero volts no push at all.",
    why: [
      "Put a marble on the floor of the twentieth story. It stays where it is, because the floor is level. Put it on a ramp by the front door and it rolls. What gets it moving isn't how high it is but how steep the ground is.",
      "Voltage works the same way. If everything around is at 10,000 volts, a charge there feels nothing. But at a place with zero volts it can be pushed hard, if it's +50 on one side and −50 on the other.",
    ],
    fix: "Don't look at how high the voltage is. Look at how much it changes over a short distance in the direction you're asked about.",
    always: "Ask how steep it is, not how high.",
  },
  {
    id: "longer-road", habit: "everyday", name: "A longer route costs more",
    thinking: "Walking farther makes you more tired, and driving farther burns more fuel. So it seems like a detour should cost a charge more energy too.",
    why: [
      "On a level detour, what tires you is friction and your own muscles, not gravity. For a box in your arms only the height counts, so it gains the same energy on the stairs as on a long spiral ramp.",
      "Cut a charge's detour into tiny steps. The ones at a right angle to the push are free. Of the rest, every extra step out is paid back by a step in at the same distance, so all that's left is the cost of the direct route.",
    ],
    fix: "Forget the shape of the route. Look up the potential at the start and at the end, and take the difference.",
    always: "Only the start and the finish count, not the route.",
  },
  {
    id: "outside-counts", habit: "names", name: "Counted charges from outside",
    thinking: "A charge outside the surface does make a field all over it, and a strong one if it's close. So it seems only fair to count it too.",
    why: [
      "Hold an empty net bag in a stream. Water rushes through every hole, but as much goes in as comes out, so the total is zero, and a faster stream doesn't change that. Only a faucet inside the bag would.",
      "The field at one spot and the total over the whole surface are two different things. A charge outside changes the field everywhere on the surface, but it adds nothing to the total.",
    ],
    fix: "Draw the surface and cross out every charge outside it. Then add up what's left, with signs.",
    always: "For every charge, ask if it's inside or outside before you add.",
  },
  {
    id: "powers-of-ten", habit: "units", name: "Lost a power of ten",
    thinking: "Your method was right, but a unit slipped somewhere. Centimeters, grams or billionths went straight into the formula, or the result ended up in a different unit from the one you were asked for. The number looks fine, and nothing about it tells you how far off it is.",
    why: [
      "The number k = 9 × 10⁹ is made for meters and coulombs. If you put in 5 for 5 cm, it takes that as 5 m, where the push really would be 10,000 times weaker.",
      "You can see it with slopes too. 12 volts over 3 millimeters is a cliff, but 12 volts over 3 meters is hardly a slope at all.",
    ],
    fix: "Turn everything into meters and coulombs in the first line, before you use any formula. Convert the result at the very end.",
    always: "Meters and coulombs first, then the formula.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it. But it's a number from the middle of the problem, and it feels like the answer because it took some work to get there.",
    why: [
      "Say the number with its unit. If you want a distance and you have square meters, you still need a square root. If you want a push and you have joules, you still have to divide by a distance.",
      "The question helps too. When you read it again, you can often hear that your number answers a different one.",
    ],
    fix: "Name your number and its unit. Then reread the last sentence of the question and compare.",
    always: "Name the number and its unit, then reread the question.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers in the wrong places",
    thinking: "You had the right numbers and a good idea of what to do, but something went in the wrong way around. Maybe you multiplied where you should divide, or two numbers traded places, or more of something seemed stronger where it really means weaker.",
    why: [
      "An extreme case shows it right away. Bring two plates very close together with the same battery, and the voltage has to rise across almost no space, so the field must be huge. If your formula makes it tiny, something is upside down.",
      "The same works for two unequal charges. Make one of them almost nothing, and the spot where they balance has to be right next to it, not next to the big one.",
    ],
    fix: "Before you trust a result, imagine one number being huge or tiny and ask what has to happen. Then see if your formula does that.",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "lines-as-threads", habit: "picture", name: "Took field lines for real things",
    thinking: "The drawings are so clear that the lines look like real things: threads hanging in space, tracks that a charge runs along, or rings that close by themselves.",
    why: [
      "Somebody decided how many lines to draw. If there are 12 around a charge, the paper between two of them is empty, but the field there isn't zero. A line is only the path you'd walk if you kept following the arrows.",
      "So ask the arrows, not the drawing. The arrow of a single charge points straight away from it or straight toward it, and however many of those you add up, charges at rest never give you a line that closes on itself.",
    ],
    fix: "When a drawing seems to prove something, imagine a small plus charge there. Which way is it pushed, and does it gain or lose energy?",
    always: "Ask what a small plus charge would do, not what the drawing shows.",
  },
  {
    id: "bigger-surface-more", habit: "scaling", name: "A bigger surface catches more",
    thinking: "A bigger net catches more fish, and a bigger window lets in more light. So it seems like the flux should change with the size of the surface too.",
    why: [
      "Put a lawn sprinkler inside a small round fence, and all the water it throws has to cross the fence. Now build a bigger fence around it. The same water crosses it every minute. There's just more fence, so each meter of it gets less.",
      "A window is different because it catches only part of the light. A closed surface has no gaps, so it always gets everything.",
    ],
    fix: "For a closed surface, forget the size and shape. Ask only how much charge is inside.",
    always: "For a closed surface, only the charge inside matters, not size or shape.",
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
    spot: "There are two charges and a distance between them. You're asked for the push or pull, or you're given it and asked for a charge or a distance.",
    teach: [
      "Cut each charge into equal grains, say 2 on the left ball and 3 on the right one. Every grain on the left pushes every grain on the right, so there are 2 × 3 = 6 pushing pairs, and that's why we multiply the charges. It also shows why both balls feel the same push, because every pair has two ends.",
      "Now the distance. Hold a can of spray paint a hand's width from a wall and press it for a moment, then do the same from twice as far. The second spot is twice as wide and twice as high, so the same paint covers four times the area and is four times as thin. The influence of a charge spreads out through space in the same way, so at three times the distance it's nine times weaker.",
      "All that's missing is a number that turns charges and meters into newtons, and that's k = 9 × 10⁹. It's so huge because a coulomb is a huge charge. The charge on balls and balloons is measured in billionths of a coulomb, and the pushes are about as strong as the weight of a hair or a paper clip.",
    ],
    see: {
      demo: { plot: "shapes" },
      guess: "Look only at the curve for the point. It's 1 at distance 1, and the slider is at 2, where a quarter is left. Guess the height at distance 4 and at distance 10 before you move the slider there.",
      saw: "At 4 it's 0.063, which is a sixteenth, because every time the distance doubles only a quarter is left. At 10 it's 0.010, because ten times as far makes it 10 × 10 times weaker.",
    },
    plan: [
      "Turn centimeters into meters and billionths into 10⁻⁹.",
      "Write F = k q₁ q₂ / r² and mark what you know and what you want.",
      "If something only changes, don't start over. Ask by what factor each thing changes, and square the one for the distance.",
      "If you want the distance, find r² first and take the square root at the end.",
      "Check the size. Between charged balls in a room it's thousandths of a newton.",
    ],
    say: {
      ask: "Two balloons push each other apart. When they're three times as far apart, why is the push only a ninth as strong, and not a third?",
      points: ["The influence of a charge spreads out in all directions", "At three times the distance it's spread over nine times the area", "So each spot gets a ninth"],
      model: "What comes from a charge spreads out in space, like paint from a spray can. At three times the distance the same amount covers an area three times as wide and three times as high, which is nine times the area. So the other balloon gets only a ninth of it, and the push is a ninth as strong.",
    },
    step: "Coulomb's law",
    before: { lesson: "electromagnetism", what: "the two kinds of charge, and a first calculation with k q₁ q₂ / r²" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [things, charges, gaps] = r.pick(PAIRS), one = things.slice(0, -1);
        if (r.chance(0.3)) {
          const n = r.pick([2, 3, 4, 5, 8, 10]), f = r.pick([0.2, 0.3, 0.5, 0.6, 0.8, 1.2, 1.5, 2, 2.4, 3, 4]), pull = r.chance(0.4), mn = "thousandths of a newton";
          return {
            question: `Two charged ${things} ${pull ? "attract each other. One is plus, the other is minus, and the first one" : "push each other apart. The first one"} carries ${n} times as much charge as the second. The first ${pull ? "pulls" : "pushes"} the second with a force of ${f} ${mn}. How hard does the second ${pull ? "pull" : "push"} the first, in ${mn}?`,
            right: { value: f, why: "Both charges count in q₁ q₂, whichever one you ask about. It's one push with two ends." },
            wrong: [
              { value: f / n, why: `The second one does have less charge. But it ${pull ? "pulls on" : "pushes against"} ${n} times as much charge, and that makes up for it.`, mistake: "bigger-pushes-harder", work: [`${n} times less charge, ${n} times less force: ${num(f)} / ${n} = ${num(f / n)}`] },
              { value: f * n, why: `The first ${one} does carry more charge, but both charges are already in the force you were given.`, mistake: "bigger-pushes-harder", work: [`${num(f)} × ${n} = ${num(f * n)}`] },
            ],
            typed: { unit: "mN", hint: "Write Coulomb's law for the force on the first one, then for the force on the second. What's different? 1 mN is a thousandth of a newton." },
            solution: ["Coulomb's law contains both charges, multiplied together: k q₁ q₂ / r².", "The force on the first one and the force on the second have the same product and the same distance.", `So both feel ${num(f)} ${mn}, in opposite directions.`],
            sense: "Newton's third law says the same thing: two objects always act on each other equally hard.",
            // Another way: the field of each ball at the place of the other one, times the charge there.
            proof: () => { const small = 4e-9, big = n * small, d = Math.sqrt((K * big * small) / (f / 1000)); return big * (climb(small, d) / d) * 1000; },
          };
        }
        const a = r.pick(charges), b = r.pick(charges), d = r.pick(gaps), m = d / 100, top = K * a * b * 1e-18, F = (top / (m * m)) * 1000, unlike = r.chance(0.3);
        if (F < 0.05 || a === b) return null;
        return {
          question: `Two charged ${things} are ${cm(d)} apart, from center to center. One carries ${unlike ? "+" : ""}${bil(a)}, and the other ${more(unlike ? -b : b)}. How hard do they ${unlike ? "pull" : "push"} each other, in thousandths of a newton? Use k = 9 × 10⁹.`,
          right: { value: F, why: `9 × 10⁹ × ${nano(a)} × ${nano(b)} = ${num(top)}. Dividing by ${num(m)}² = ${num(m * m)} gives ${num(F / 1000)} N, or ${amount(F, "thousandth")}.` },
          wrong: [
            { value: (top / m) * 1000, why: "You divided by the distance once. The push falls off as its square, so divide twice.", mistake: "grows-evenly", work: [`${num(top)} / ${per(m)} = ${num(top / m)} N`] },
            { value: (top / (d * d)) * 1000, why: "You put the distance into the formula in centimeters, but k is made for meters.", mistake: "powers-of-ten", work: [`${num(top)} / ${d}² = ${num(top / (d * d))} N`] },
            { value: top * 1000, why: "You still need the distance. This would be right only if the charges were a whole meter apart.", mistake: "stopped-early", work: [`9 × 10⁹ × ${nano(a)} × ${nano(b)} = ${num(top)}`] },
          ],
          typed: { unit: "mN", hint: `First turn ${cm(d)} into meters. Then multiply k by the two charges, and divide by the distance twice. 1 mN is a thousandth of a newton.` },
          solution: [
            `Start with meters and coulombs: ${cm(d)} is ${num(m)} m, and the charges are ${nano(a)} and ${nano(b)} C.`,
            `Multiply the charges: ${nano(a)} × ${nano(b)} = ${num(a * b * 1e-18)}.`,
            `Times k: 9 × 10⁹ × ${num(a * b * 1e-18)} = ${num(top)}.`,
            `Divide by the distance squared, ${num(m)}² = ${num(m * m)}: ${num(top)} / ${per(m * m)} = ${num(F / 1000)} N. That's ${amount(F, "thousandth")} of a newton.${unlike ? " The minus sign only tells us it's a pull." : ""}`,
          ],
          sense: `${CLIP}. ${F < 2 ? `So this push moves a ${one} only a little.` : `So this push clearly swings a hanging ${one} to the side.`}`,
          proof: () => pushOf(a * 1e-9, b * 1e-9, m) * 1000,
        };
      }
      if (level === 2) {
        const ratio = r.chance(0.6), [things, charges, gaps] = r.pick(ratio ? PAIRS.slice(0, 3) : PAIRS);
        if (ratio) {
          const [far, a] = r.pick([["twice as far apart", 2], ["three times as far apart", 3], ["four times as far apart", 4], ["to half the distance", 0.5], ["to a third of the distance", 1 / 3], ["one and a half times as far apart", 1.5]] as const);
          const [what, b, only] = r.pick([["The charge of one of them is doubled", 2, 2], ["The charge of one of them is cut in half", 0.5, 0.5], ["The charge of each one is doubled", 4, 2], ["Each one loses half its charge", 0.25, 0.5], ["The charge of one of them is tripled", 3, 3], ["The charge of each one is tripled", 9, 3]] as const);
          const F = r.pick([0.4, 0.6, 0.8, 0.9, 1.2, 1.6, 1.8, 2.4, 3.6]), after = (F * b) / (a * a), pull = r.chance(0.3), both = b !== only;
          if (after > 20 || after < 0.01) return null;
          const over = a < 1 ? `${num(1 / a)} times closer makes it ${num(1 / a)} × ${num(1 / a)} = ${num(1 / (a * a))} times stronger` : `${num(a)} times the distance makes it ${num(a)} × ${num(a)} = ${num(a * a)} times weaker`;
          const go = a < 1 ? `${num(F)} × ${num(1 / (a * a))}` : `${num(F)} / ${per(a * a)}`, done = `${b < 1 ? `/ ${per(1 / b)}` : `× ${num(b)}`}`;
          return {
            question: `Two charged ${things} ${pull ? "pull" : "push"} each other with ${amount(F, "thousandth")} of a newton. ${what}, and they're moved ${far}. How strong is the ${pull ? "pull" : "push"} now, in thousandths of a newton?`,
            right: { value: after, why: `${capital(over)}. The change in charge makes it ${b < 1 ? `${num(1 / b)} times weaker` : `${num(b)} times stronger`}. Together: ${go} ${done} = ${num(after)}.` },
            wrong: [
              { value: (F * b) / a, why: "You let the push change in step with the distance, but it falls off as the square of the distance.", mistake: "grows-evenly", work: [a < 1 ? `${num(F)} × ${num(1 / a)} ${done} = ${num((F * b) / a)}` : `${num(F)} / ${per(a)} ${done} = ${num((F * b) / a)}`] },
              ...(both ? [{ value: (F * only) / (a * a), why: "You changed only one of the two charges. Both have changed, and the law multiplies them.", mistake: "part-left-out", work: [`${go} ${only < 1 ? `/ ${per(1 / only)}` : `× ${only}`} = ${num((F * only) / (a * a))}`] }] : []),
              { value: F / (a * a), why: "You got the distance right, but you left out the change in charge.", mistake: "part-left-out", work: [`${go} = ${num(F / (a * a))}`] },
              { value: F * b * a * a, why: `You used the distance the wrong way around. ${a < 1 ? "Closer means stronger" : "Farther means weaker"}.`, mistake: "upside-down", work: [`${num(F)} ${a < 1 ? `/ ${num(1 / (a * a))}` : `× ${num(a * a)}`} ${done} = ${num(F * b * a * a)}`] },
            ],
            typed: { unit: "mN", hint: "Two things change. Find the factor for each one, and square the one for the distance." },
            solution: [`The new force is the old one times a factor for each change, so you don't need the charges or k.`, `The distance: ${over}.`, `The law multiplies the two charges. ${what}, so that's ${both ? `${num(only)} × ${num(only)} = ${num(b)}` : num(b)} times the force.`, `${go} ${done} = ${amount(after, "thousandth")} of a newton.`],
            sense: after > F ? "It's stronger than before. Moving closer or adding charge does that, and here it outweighs anything that weakens it." : after < F ? "It's weaker than before. Moving apart or losing charge does that, and here it outweighs anything that strengthens it." : "The two changes cancel exactly, so the force is what it was before.",
            // Another way: give the balls real charges and a real distance, and measure the push from the energy.
            proof: () => { const d = 0.1, q = Math.sqrt(((F / 1000) * d * d) / K), one = both ? only : b, other = both ? only : 1; return pushOf(q * one, q * other, d * a) * 1000; },
          };
        }
        const a = r.pick(charges), b = r.pick(charges), d = r.pick(gaps), m = d / 100, top = K * a * b * 1e-18, F = top / (m * m), mN = round(F * 1000, 4);
        if (mN < 0.05) return null;
        return {
          question: `Two ${things} carry ${a === b ? `${bil(a)} each` : `${num(a)} and ${bil(b)}`}. At what distance do they push each other with ${amount(mN, "thousandth", (x) => num(x, 4))} of a newton? Answer in centimeters, with k = 9 × 10⁹.`,
          right: { value: d, why: `r² = k q₁ q₂ / F = ${num(top)} / ${per(mN / 1000, 4)} = ${num(m * m)} square meters, and the square root of that is ${num(m)} m, or ${cm(d)}.` },
          wrong: [
            { value: m * m, why: `${num(m * m)} is the distance squared, in square meters. You still need the square root, and then centimeters.`, mistake: "stopped-early", work: [`${num(top)} / ${per(mN / 1000, 4)} = ${num(m * m)}`] },
            { value: m, why: "That's the distance in meters, but the question asks for centimeters.", mistake: "powers-of-ten", work: [`√${per(m * m)} = ${num(m)} m`] },
            { value: 1 / m, why: "The fraction under the root is upside down. A stronger push has to mean a smaller distance.", mistake: "upside-down", work: [`√(${num(mN / 1000, 4)} / ${per(top)}) = ${num(1 / m)}`] },
          ],
          typed: { unit: "cm", hint: "Solve F = k q₁ q₂ / r² for r². Then take the square root and turn meters into centimeters." },
          solution: [`Solving F = k q₁ q₂ / r² for r² gives r² = k q₁ q₂ / F.`, `The top of the fraction is 9 × 10⁹ × ${nano(a)} × ${nano(b)} = ${num(top)}.`, `The push is ${amount(mN, "thousandth", (x) => num(x, 4))} of a newton, or ${num(mN / 1000, 4)} N. Then r² = ${num(top)} / ${per(mN / 1000, 4)} = ${num(m * m)} m².`, `The square root is ${num(m)} m, which is ${cm(d)}.`],
          sense: `Check it by going backward. Put ${num(m)} m into Coulomb's law, and you get back ${amount(mN, "thousandth", (x) => num(x, 4))} of a newton.`,
          proof: () => solve((x) => mN / 1000 - pushOf(a * 1e-9, b * 1e-9, x), m / 20, m * 20) * 100,
        };
      }
      if (r.chance(0.5)) {
        const grams = r.pick([0.1, 0.2, 0.3, 0.4, 0.5]), L = r.pick([30, 40, 50, 60, 80]), d = r.pick([5, 6, 8, 10, 12, 14]), [thing, half, m] = [r.pick(["foil balls", "foam balls", "cork balls", "paper balls"]), d / 2 / 100, grams / 1000];
        const up = Math.sqrt((L / 100) ** 2 - half * half), F = (m * g * half) / up, q = Math.sqrt((F * (d / 100) ** 2) / K) * 1e9, W = m * g, r2 = (d / 100) ** 2;
        if (d > L / 3 || q > 70) return null;
        return {
          question: `Two equal ${thing} of ${num(grams)} g hang from one hook, each on its own ${cm(L)} thread. Both get the same charge and swing apart until their centers are ${cm(d)} apart. How many billionths of a coulomb are on each ball? Use k = 9 × 10⁹.`,
          right: { value: q, why: `Each ball hangs ${cm(d / 2)} to the side and ${num(up * 100)} cm down, so the push is ${num(W)} × ${num(d / 2)} / ${per(up * 100)} = ${num(F)} N. And q = √(F r² / k) = ${num(q * 1e-9)} C.` },
          wrong: [
            { value: q * Math.SQRT2, why: `You used the whole ${cm(d)} as the distance to the side. But both balls moved, so each one hangs only half of that from the middle.`, mistake: "part-left-out", work: [`F = ${num(W)} × ${d} / ${per(up * 100)} = ${num(2 * F)} N`, `q = √(${num(2 * F)} × ${num(r2)} / (9 × 10⁹)) = ${num(q * Math.SQRT2 * 1e-9)} C`] },
            { value: Math.sqrt((W * r2) / K) * 1e9, why: "You set the push equal to the weight. But the thread holds up the weight, and the push only has to balance the small sideways pull of the thread.", mistake: "part-left-out", work: [`F = ${num(m)} × 9.8 = ${num(W)} N`, `q = √(${num(W)} × ${num(r2)} / (9 × 10⁹)) = ${num(Math.sqrt((W * r2) / K))} C`] },
            { value: Math.sqrt((F * d) / 100 / K) * 1e9, why: "You used the distance once in the last step, but Coulomb's law has it squared.", mistake: "grows-evenly", work: [`q = √(${num(F)} × ${num(d / 100)} / (9 × 10⁹)) = ${num(Math.sqrt((F * d) / 100 / K))} C`] },
          ],
          typed: { unit: "nC", hint: "Look at one ball. The weight and the push together must point along the thread. How far to the side does the thread go, and how far down?" },
          solution: [
            `Look at one ball. Its weight, ${num(m)} × 9.8 = ${num(W)} N, pulls it down, the other ball pushes it sideways with F, and the thread pulls along its own line.`,
            `The ball is at rest, so the weight and the push together must point along the thread, which goes ${cm(d / 2)} to the side and √(${L}² − ${num(d / 2)}²) = ${num(up * 100)} cm down.`,
            `So F is to the weight as ${num(d / 2)} to ${num(up * 100)}: F = ${num(W)} × ${num(d / 2)} / ${per(up * 100)} = ${num(F)} N.`,
            `Now Coulomb's law with two equal charges: F = k q² / r², so q² = F r² / k = ${num(F)} × ${num(d / 100)}² / (9 × 10⁹) = ${num(q * q * 1e-18)}.`,
            `The square root is ${num(q * 1e-9)} C, about ${amount(q, "billionth")} of a coulomb.`,
          ],
          sense: `That's about ${num((q * 1e-9) / e, 2)} electrons too many or too few on each ball, and you'd never see it by looking.`,
          // Another way: the balls hang where their energy, height and charge together, is lowest.
          proof: () => solve((c) => slope((x) => 2 * m * g * (L / 100 - Math.sqrt((L / 100) ** 2 - x * x)) + (K * c * c) / (2 * x), half, 1e-6), 1e-11, 1e-5) * 1e9,
        };
      }
      const grams = r.pick([0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.5, 2]), a = r.pick([15, 20, 25, 30, 40, 50]), b = r.pick([30, 40, 50, 60, 80]), W = (grams / 1000) * g, top = K * a * b * 1e-18, h = Math.sqrt(top / W);
      if (h < 0.035) return null;
      return {
        question: `A hollow ball of ${num(grams)} g has a hole through its middle and slides up and down a smooth vertical rod with almost no friction. It carries ${bil(a)}. Another ball with ${amount(b, "billionth")}, of the same sign, is fixed at the bottom of the rod. How high above the fixed ball does the light one float, from center to center, in centimeters? Use k = 9 × 10⁹.`,
        right: { value: h * 100, why: `It floats where the push equals its weight, ${num(W)} N. So r² = ${num(top)} / ${per(W)} = ${num(h * h)}, and r = ${num(h)} m.` },
        wrong: [
          { value: (top / W) * 100, why: "You still need the square root. What you found is the distance squared.", mistake: "stopped-early", work: [`r² = ${num(top)} / ${per(W)} = ${num(top / W)}`] },
          { value: h * 100 * Math.sqrt(g), why: "You used the mass instead of the weight. The push has to hold up the weight in newtons, 9.8 for each kilogram.", mistake: "part-left-out", work: [`√(${num(top)} / ${per(grams / 1000)}) = ${num(h * Math.sqrt(g))} m`] },
          { value: (h * 100) / Math.sqrt(1000), why: `You used the ${num(grams)} as kilograms. It's in grams, so divide by 1,000 first.`, mistake: "powers-of-ten", work: [`${num(grams)} × 9.8 = ${num(grams * g)} N`, `√(${num(top)} / ${per(grams * g)}) = ${num(h / Math.sqrt(1000))} m`] },
        ],
        typed: { unit: "cm", hint: "Where it floats, the upward push is exactly as large as its weight. The weight is in newtons." },
        solution: [
          "Two forces act along the rod: the weight pulls down and the fixed ball pushes up. The ball floats where they're equal.",
          `The weight is ${num(grams / 1000)} × 9.8 = ${num(W)} N.`,
          `The push is k q₁ q₂ / r², and the top of that is 9 × 10⁹ × ${nano(a)} × ${nano(b)} = ${num(top)}.`,
          `So r² = ${num(top)} / ${per(W)} = ${num(h * h)} square meters, and r = ${num(h)} m, or ${num(h * 100)} cm.`,
        ],
        sense: "If you nudge the light ball down a little, the push grows and lifts it back up. So it really does stay there, as long as the rod keeps it in line.",
        proof: () => solve((y) => slope((x) => (grams / 1000) * g * x + top / x, y, y * 1e-4), h / 30, h * 30) * 100,
      };
    },
  },
  {
    id: "add-arrows", name: "Each charge adds its own arrow",
    spot: "Two or more charges act on the same spot. You're asked for the total field or push, for the place where it's zero, or whether a new charge changes an old push.",
    teach: [
      "Tie three strings to a small ring and have two friends pull with you. How hard you pull is up to you, and it doesn't change when someone else grabs a string, but where the ring goes depends on all of you together. Many charges work the same way. Each one pushes or pulls as if it were alone, and then we add the arrows.",
      "Along one line it's easy: 5 to the right and 2 to the left make 3 to the right. At a right angle, 6 ahead and 8 to the side make 10 along the slanted line, by Pythagoras. For any other angle, put the arrows tip to tail, and the straight line from the first tail to the last tip is the total.",
      "The total can be zero even though nobody has let go. In a tied tug of war both teams are still pulling with all their strength. A quiet spot between two plus charges is the same. Both charges push, but the two arrows are equally long and point opposite ways.",
    ],
    see: {
      demo: { widget: "vectors" },
      guess: "Let the arrows be the fields of two charges at one spot, 4 and 3 long. Turn the second one from the same direction to the opposite one, and guess how long the total is each time. Then guess it for the right angle in between.",
      saw: "It's 7 when they point the same way, 1 when they're opposite, and exactly 5 at a right angle. The charges themselves don't change at all, only the angle between their arrows.",
    },
    plan: [
      "Mark the spot you're asked about, and imagine a small plus charge there.",
      "Draw one arrow for each charge, away from plus and toward minus. Work out its length as if the others weren't there.",
      "Along one line, add with signs. At a right angle, use Pythagoras.",
      "If the arrows are slanted, split each one into a part along and a part across. Parts that cancel by symmetry drop out.",
      "For a quiet spot, first ask where the arrows point opposite ways at all. Then make them equally long.",
    ],
    say: {
      ask: "If I put my hand between two charged balls, does it weaken the push between them, the way it would block the light of a lamp?",
      points: ["The push between two charges doesn't depend on what else is around", "Anything you put between them can only add pushes of its own", "The total on each ball is the sum of all the arrows"],
      model: "No, the push between those two charges stays just as it was, because nothing can block it the way a hand blocks light. But my hand is full of charges too, and they shift a little and add pushes of their own. So the total on each ball may change, even though the old push is still in there at full strength.",
    },
    step: "Many charges: just add",
    before: { lesson: "vectors", what: "how to add arrows, tip to tail and by their parts" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.35)) {
          const a = r.int(2, 9), c = r.int(1, 9), total = r.chance(0.35), things = r.pick(["beads", "foil balls", "cork balls", "ping-pong balls"]), one = things.slice(0, -1), mn = "thousandths of a newton";
          if (a === c) return null;
          return {
            question: `Three charged ${things}, A, B and C, lie on a line, and all have the same sign. A alone would push ball B to the right with ${a} ${mn}, and C alone would push it to the left with ${c}. A and B stay where they are. ${total ? "How large is the total push on B when A and C are both there?" : "Now C is brought in. How hard does A push B after that?"}`.replaceAll("ball B", things === "beads" ? "bead B" : "ball B"),
            right: total
              ? { value: Math.abs(a - c), why: `Both push at full strength in opposite directions: ${Math.max(a, c)} − ${Math.min(a, c)} = ${Math.abs(a - c)}.` }
              : { value: a, why: `A and B push each other as if they were alone. C adds a push of its own to the total, but the ${a} from A stays the same.` },
            wrong: total
              ? [
                { value: a + c, why: "You added the sizes. But A pushes to the right and C to the left, so they work against each other.", mistake: "arrows-as-numbers", work: [`${a} + ${c} = ${a + c}`] },
                { value: Math.max(a, c), why: "The stronger one wins, but the weaker one still cancels part of it.", mistake: "part-left-out", work: [`The larger one: ${Math.max(a, c)}`] },
                { value: (a + c) / 2, why: "They aren't sharing one job. Each one pushes at full strength.", mistake: "third-takes-share", work: [`(${a} + ${c}) / 2 = ${num((a + c) / 2)}`] },
              ]
              : [
                { value: Math.abs(a - c), why: "That's the total of both pushes. The question asks only for the push from A.", mistake: "third-takes-share", work: [`${Math.max(a, c)} − ${Math.min(a, c)} = ${Math.abs(a - c)}`] },
                { value: a / 2, why: "Nothing gets divided up. A pushes just as hard, however many others are pushing.", mistake: "third-takes-share", work: [`Two of them share it: ${a} / 2 = ${num(a / 2)}`] },
                { value: a + c, why: "C pushes too, but that's a push of its own. It doesn't make A any stronger.", mistake: "third-takes-share", work: [`${a} + ${c} = ${a + c}`] },
              ],
            typed: { unit: "mN", hint: total ? "Draw both arrows on B. Do they point the same way?" : "Look at just A and B. Has anything about those two changed?" },
            solution: total
              ? [`A pushes B to the right with ${a}, and C pushes it to the left with ${c}. Neither push affects the other.`, `Take right as plus: ${a} − ${c} = ${num(a - c)}.`, `The size is ${milli(Math.abs(a - c))}, to the ${a > c ? "right" : "left"}.`]
              : ["The push between two charges depends only on those two charges and the distance between them.", `A, B and their distance haven't changed, so A still pushes with ${a} ${mn}.`, `C adds a push of its own. The total on B is now ${Math.abs(a - c)}, but that wasn't the question.`],
            sense: total ? `Whatever the directions, the total can't be larger than ${a + c} or smaller than ${Math.abs(a - c)}.` : `Take C away again, and ${one} B feels just the ${a} from before.`,
            // Another way: real charges on a line, and the energy of B when it moves a hair.
            proof: () => { const d = 0.1, q = 1e-8, A = (a * 1e-3 * d * d) / (K * q), C = (c * 1e-3 * d * d) / (K * q), left = (x: number) => (K * q * A) / (d + x), right = (x: number) => (K * q * C) / (d - x); return Math.abs(-slope((x) => left(x) + (total ? right(x) : 0), 0, 1e-6)) * 1000; },
          };
        }
        const same = r.chance(0.5), a = 20 * r.int(3, 40), b = 20 * r.int(3, 40), sum = same ? a + b : Math.abs(a - b), [one, two] = r.pick([["right", "left"], ["left", "right"], ["north", "south"], ["east", "west"], ["up", "down"]] as const), other = same ? one : two;
        const who = r.pick([["the small charge on your comb", "the one on your sweater"], ["a charged balloon", "a charged ruler"], ["the first bead", "the second bead"], ["one charged ball", "another charged ball"]] as const), to = (w: string) => (w === "right" || w === "left" ? `to the ${w}` : w === "up" || w === "down" ? `straight ${w}` : `to the ${w}`);
        if (sum < 40) return null;
        return {
          question: `At one spot, ${who[0]} alone would make a field of ${num(a)} N/C ${to(one)}, and ${who[1]} alone would make ${num(b)} N/C ${to(other)}. How strong is the field when both are there?`,
          right: { value: sum, why: same ? `Both arrows point the same way, so their lengths add up: ${num(a)} + ${num(b)} = ${num(sum)} N/C.` : `The arrows point in opposite directions, so subtract one from the other: ${num(Math.max(a, b))} − ${num(Math.min(a, b))} = ${num(sum)} N/C.` },
          wrong: [
            same
              ? { value: Math.abs(a - b), why: `You subtracted. But both arrows point ${to(one)}, so they help each other.`, mistake: "sign-dropped", work: [`${num(Math.max(a, b))} − ${num(Math.min(a, b))} = ${num(Math.abs(a - b))}`] }
              : { value: a + b, why: "You added the lengths, but the two arrows point in opposite directions.", mistake: "arrows-as-numbers", work: [`${num(a)} + ${num(b)} = ${num(a + b)}`] },
            { value: Math.max(a, b), why: "That's the field of only one of them, and the other one is there too.", mistake: "part-left-out", work: [`One of them alone: ${num(Math.max(a, b))}`] },
            { value: (a + b) / 2, why: "That's the average. Each charge makes its full field, whether or not the other one is there.", mistake: "third-takes-share", work: [`(${num(a)} + ${num(b)}) / 2 = ${num((a + b) / 2)}`] },
          ],
          typed: { unit: "N/C", hint: "Draw the two arrows at the spot. Do they point the same way or against each other?" },
          solution: ["Each charge makes its field as if the other one weren't there.", same ? `Both arrows point ${to(one)}, so add them.` : `The first arrow points ${to(one)} and the second ${to(other)}. They're opposite, so subtract the shorter one from the longer one.`, `${same ? `${num(a)} + ${num(b)}` : `${num(Math.max(a, b))} − ${num(Math.min(a, b))}`} = ${num(sum)} N/C, pointing ${to(a > b ? one : other)}.`],
          sense: `Fields of ${num(a)} and ${num(b)} can add up to anything from ${num(Math.abs(a - b))} to ${num(a + b)}, depending on the angle. This is one of the two extremes.`,
          // Another way: push one coulomb a hundredth of a meter along the line, in small steps, and see how much energy it has gained.
          proof: () => { const pushes = [a, same ? b : -b]; let gained = 0; for (let i = 0; i < 100; i++) for (const p of pushes) gained += p * 1e-4; return Math.abs(gained / 1e-2); },
        };
      }
      if (level === 2) {
        const [x0, y0, c0] = r.pick(TRIPLES), k = r.pick([10, 20, 30, 50, 100]);
        if (r.chance(0.5)) {
          const back = r.chance(0.4) ? 10 * r.int(2, 12) : 0, x = x0 * k, y = y0 * k, v = c0 * k, q = r.pick([2, 3, 4, 5, 8, 20]), force = r.chance(0.4), unit = force ? q * 1e-3 : 1;
          const [east, north, west] = r.pick([["east", "north", "west"], ["south", "west", "north"], ["west", "south", "east"], ["north", "east", "south"]] as const);
          const given = back ? `The first alone would make ${num(x + back)} N/C to the ${east}, the second ${num(y)} N/C to the ${north}, and the third ${num(back)} N/C to the ${west}` : `The first alone would make a field of ${num(x)} N/C to the ${east}, and the second one of ${num(y)} N/C to the ${north}`;
          const plain = back ? x + y + 2 * back : x + y, big = back ? x + back : Math.max(x, y);
          const at = (E: number) => (force ? E * unit : E), show = (E: number) => (force ? `${num(E)} × ${nano(q)} = ${num(E * q * 1e-9)} N` : `${num(E)} N/C`);
          return {
            question: `${back ? "Three" : "Two"} charges act on the same spot. ${given}. ${force ? `A small ball with ${bil(q)} sits at that spot. How hard is it pushed, in millionths of a newton?` : `How strong is the field when ${back ? "all three" : "both"} are there?`}`,
            right: { value: at(v), why: `${back ? `To the ${east}, ${num(x + back)} − ${num(back)} = ${num(x)} is left. ` : ""}At a right angle: √(${num(x)}² + ${num(y)}²) = ${num(v)} N/C.${force ? ` Times ${nano(q)} C, that's ${amount(at(v), "millionth")} of a newton.` : ""}` },
            wrong: [
              { value: at(plain), why: `You added ${back ? "all the" : "the two"} lengths, but the arrows don't point the same way.`, mistake: "arrows-as-numbers", work: [back ? `${num(x + back)} + ${num(y)} + ${num(back)} = ${num(plain)}` : `${num(x)} + ${num(y)} = ${num(plain)}`, ...(force ? [show(plain)] : [])] },
              ...(back ? [{ value: at(Math.hypot(x + back, y)), why: `You left out the third charge. It cancels ${num(back)} of the arrow to the ${east}.`, mistake: "part-left-out", work: [`√(${num(x + back)}² + ${num(y)}²) = ${num(Math.hypot(x + back, y))}`, ...(force ? [show(Math.hypot(x + back, y))] : [])] }] : []),
              ...(force ? [{ value: v, why: `${num(v)} N/C is the field, the force on one whole coulomb. The ball has only ${bil(q)}.`, mistake: "stopped-early", work: [`√(${num(x)}² + ${num(y)}²) = ${num(v)}`] }] : []),
              { value: at(big), why: back ? "That's only the longest of the three arrows, and the others count too." : "That's only the longer of the two arrows, and the other one counts too.", mistake: "part-left-out", work: [`The ${back ? "longest" : "longer"} one: ${num(big)}`, ...(force ? [show(big)] : [])] },
            ],
            typed: { unit: force ? "µN" : "N/C", hint: `${back ? "First combine the arrows that lie on one line. Then" : "The two arrows are at a right angle, so"} use Pythagoras.${force ? " After that, force = charge × field. 1 µN is a millionth of a newton." : ""}` },
            solution: [
              ...(back ? [`Along the line from ${west} to ${east} the two arrows are opposite, so ${num(x + back)} − ${num(back)} = ${num(x)} N/C is left, to the ${east}.`] : [`Each charge makes its field as if it were alone: ${num(x)} N/C to the ${east}, and ${num(y)} N/C to the ${north}.`]),
              back ? `Across that line there are ${num(y)} N/C to the ${north}. Put tip to tail, the two arrows are the short sides of a right triangle.` : "The two arrows are at a right angle. Put tip to tail, they're the short sides of a right triangle.",
              `√(${num(x)}² + ${num(y)}²) = ${num(v)} N/C.`,
              ...(force ? [`The field is the force on each coulomb. The ball has ${nano(q)} C, so F = q E = ${nano(q)} × ${num(v)} = ${num(q * v * 1e-9)} N, which is ${amount(at(v), "millionth")}.`] : []),
            ],
            sense: `The total field, ${num(v)}, is more than ${num(Math.max(x, y))} and less than ${num(x + y)}, just as the long side of a right triangle has to be.`,
            proof: () => at(x / Math.cos(Math.atan2(y, x))),
          };
        }
        const q1 = r.int(1, 12), q2 = r.int(1, 12), r1 = r.pick([0.1, 0.2, 0.3, 0.6]), r2 = r.pick([0.1, 0.2, 0.3, 0.6]), E1 = (9 * q1) / (r1 * r1), E2 = (9 * q2) / (r2 * r2), v = Math.hypot(E1, E2), minus = r.chance(0.35);
        if (Math.max(E1, E2) > 5 * Math.min(E1, E2)) return null;
        const V1 = (9 * q1) / r1, V2 = (9 * q2) / r2, gone = Math.abs(E1 - E2) < 1e-6 ? 0 : Math.abs(E1 - E2);
        return {
          question: `A ball with ${minus ? "+" : ""}${bil(q1)} sits ${num(r1 * 100)} cm west of a spot. Another one with ${more(minus ? -q2 : q2)} sits ${num(r2 * 100)} cm south of it. How strong is the field at the spot? Use k = 9 × 10⁹.`,
          right: { value: v, why: `The two fields are ${num(E1)} and ${num(E2)} N/C, at a right angle, so √(${num(E1)}² + ${num(E2)}²) = ${num(v)} N/C.` },
          wrong: [
            { value: E1 + E2, why: "You added the lengths. But one arrow lies along the east-west line and the other along the north-south line.", mistake: "arrows-as-numbers", work: [`${num(E1)} + ${num(E2)} = ${num(E1 + E2)}`] },
            ...(minus ? [{ value: gone, why: "You subtracted because of the minus sign. It does turn the second arrow around, but that arrow is still at a right angle to the first.", mistake: "arrows-as-numbers", work: [`${num(Math.max(E1, E2))} − ${num(Math.min(E1, E2))} = ${num(gone)}`] }] : []),
            { value: Math.hypot(V1, V2), why: "You divided by the distance once, which gives volts. For the field, divide by the distance squared.", mistake: "field-or-potential", work: [`9 × ${q1} / ${per(r1)} = ${num(V1)} and 9 × ${q2} / ${per(r2)} = ${num(V2)}`, `√(${num(V1)}² + ${num(V2)}²) = ${num(Math.hypot(V1, V2))}`] },
            { value: Math.max(E1, E2), why: "That's the field of only one ball, and the other one counts too.", mistake: "part-left-out", work: [`One ball alone: ${num(Math.max(E1, E2))}`] },
          ],
          typed: { unit: "N/C", hint: "Work out k q / r² for each ball alone, with r in meters. Then draw the two arrows." },
          solution: [
            `The first ball alone: 9 × 10⁹ × ${nano(q1)} / ${per(r1)}² = ${num(E1)} N/C, pointing east, away from the ball.`,
            `The second one alone: 9 × 10⁹ × ${nano(q2)} / ${per(r2)}² = ${num(E2)} N/C, pointing ${minus ? "south, toward the minus charge" : "north, away from the ball"}.`,
            "The two arrows are at a right angle, so they're the short sides of a right triangle.",
            `√(${num(E1)}² + ${num(E2)}²) = ${num(v)} N/C.`,
          ],
          sense: `More than ${num(Math.max(E1, E2))} and less than ${num(E1 + E2)}, as it has to be at a right angle.${minus ? " The minus sign changes only the direction, not the strength." : ""}`,
          // Another way: the potential around the spot, and how steep it is in each direction.
          proof: () => { const s = minus ? -1 : 1, phi = (x: number, y: number) => (K * q1 * 1e-9) / Math.hypot(x + r1, y) + (s * K * q2 * 1e-9) / Math.hypot(x, y + r2), h = 1e-5, gx = (phi(h, 0) - phi(-h, 0)) / (2 * h), gy = (phi(0, h) - phi(0, -h)) / (2 * h), t = Math.atan2(gy, gx); return Math.abs(gx * Math.cos(t) + gy * Math.sin(t)); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 2) {
        const [a0, h0, c0] = r.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15]] as const), q = r.int(1, 20), unlike = r.chance(0.5), far = c0 / 100, one = (9 * q) / (far * far), mine = unlike ? a0 : h0, other = unlike ? h0 : a0, E = (2 * one * mine) / c0;
        return {
          question: `Two small balls are ${cm(2 * a0)} apart. One carries ${unlike ? "+" : ""}${bil(q)}, and the other ${unlike ? more(-q) : "the same"}. A spot lies ${cm(h0)} straight above the point halfway between them. How strong is the field there? Use k = 9 × 10⁹.`,
          right: { value: E, why: `Each ball is ${cm(c0)} away and makes ${num(one)} N/C. Only the parts ${unlike ? "along the line through the balls" : "straight up"} are left over, ${mine}/${c0} of each: 2 × ${num(one)} × ${mine} / ${c0} = ${num(E)} N/C.` },
          wrong: [
            { value: 2 * one, why: "You added the whole arrows. They slant in different directions, so part of each one cancels.", mistake: "arrows-as-numbers", work: [`2 × ${num(one)} = ${num(2 * one)}`] },
            { value: (2 * one * other) / c0, why: `Those are the parts ${unlike ? "straight up and down" : "along the line through the balls"}. If you draw the two arrows, those are exactly the parts that cancel.`, mistake: "upside-down", work: [`2 × ${num(one)} × ${other} / ${c0} = ${num((2 * one * other) / c0)}`] },
            { value: (one * mine) / c0, why: "That's from one ball. The other one adds the same again.", mistake: "part-left-out", work: [`${num(one)} × ${mine} / ${c0} = ${num((one * mine) / c0)}`] },
            { value: (18 * q) / (h0 / 100) ** 2, why: `You used the height of ${cm(h0)} as the distance. The balls are farther away than that, along the slanted lines.`, mistake: "part-left-out", work: [`2 × 9 × ${q} / ${per(h0 / 100)}² = ${num((18 * q) / (h0 / 100) ** 2)}`] },
          ],
          typed: { unit: "N/C", hint: `How far is the spot from each ball? Draw both arrows there${unlike ? ", one away from the plus and one toward the minus" : ""}. Which parts cancel?` },
          solution: [
            `The spot is √(${a0}² + ${h0}²) = ${c0} cm from each ball, so each makes 9 × 10⁹ × ${nano(q)} / ${per(far)}² = ${num(one)} N/C.`,
            unlike ? "Draw them. The plus pushes away from itself, upward and across. The minus pulls toward itself, downward and across in the same direction." : "Draw them. Both point away from the balls and slant upward, but one leans to the left and the other to the right.",
            unlike ? "The up and down parts are opposite and cancel. The parts along the line through the balls point the same way and add up." : "The parts to the left and right are opposite and cancel, and the upward parts add up.",
            `The slanted line is ${c0} long, with ${a0} along the line through the balls and ${h0} upward. So ${mine}/${c0} of each arrow counts: 2 × ${num(one)} × ${mine} / ${c0} = ${num(E)} N/C.`,
          ],
          sense: unlike ? "It points from the side of the plus to the side of the minus, as it does everywhere on the plane halfway between them." : "Exactly halfway between the balls it would be zero, and far away it fades out again, so it's strongest somewhere in between.",
          proof: () => { const a = a0 / 100, h = h0 / 100, Q = q * 1e-9; return Math.abs(unlike ? slope((x) => climb(Q, Math.hypot(x + a, h)) - climb(Q, Math.hypot(x - a, h)), 0, 1e-4) : slope((y) => 2 * climb(Q, Math.hypot(a, y)), h, 1e-4)); },
        };
      }
      const [A, B] = r.pick([[4, 1], [9, 1], [16, 1], [9, 4], [25, 4], [16, 9], [25, 9], [36, 1], [2, 1], [3, 1], [5, 2], [8, 3]] as const), times = r.pick([1, 2, 3]), d = r.pick([6, 9, 10, 12, 15, 20, 24, 30, 40]), P = A * times, S = B * times, root = Math.sqrt(A / B), whole = Number.isInteger(root * 2);
      if (kind === 0) {
        const x = (d * root) / (root + 1), fromBig = r.chance(0.5), value = fromBig ? x : d - x, evenly = (d * (fromBig ? A : B)) / (A + B), swap = d - value;
        return {
          question: `Two small plus charges are fixed ${cm(d)} apart. One has ${bil(P)}, and the other ${more(S)}. At one place between them a third charge would feel no push at all. How far is that place from the ${fromBig ? "larger" : "smaller"} charge, in centimeters?`,
          right: { value, why: `The quiet spot is √(${P} / ${S}) = ${num(root)} times as far from the larger charge as from the smaller one: ${num(x)} cm and ${num(d - x)} cm.` },
          wrong: [
            { value: evenly, why: `You split the ${cm(d)} in the ratio of the charges. But the push falls off as the square of the distance, so the distances go as the square roots.`, mistake: "grows-evenly", work: [`${d} × ${fromBig ? P : S} / ${P + S} = ${num(evenly)} cm`] },
            { value: d / 2, why: "In the middle the distances are equal but the charges aren't, so the larger one wins there.", mistake: "part-left-out", work: [`${d} / 2 = ${num(d / 2)} cm`] },
            { value: swap, why: `The two distances traded places. The quiet spot has to be closer to the smaller charge, because a weak charge can only keep up from nearby.`, mistake: "upside-down", work: [`${num(d)} − ${num(value, 4)} = ${num(swap)} cm`] },
          ],
          typed: { unit: "cm", hint: "Both pushes must be equally strong there: q₁ / r₁² = q₂ / r₂². Take the square root of both sides." },
          solution: [
            "Between two plus charges the pushes are opposite, so they cancel where they're equally strong.",
            `Call the distances r₁ to the larger charge and r₂ to the smaller one. Then ${P} / r₁² = ${S} / r₂², because k is the same on both sides and cancels.`,
            `So r₁² / r₂² = ${S === 1 ? P : `${P} / ${S}`}${whole && S > 1 ? ` = ${num(A / B)}` : ""}, and r₁ / r₂ = ${num(root, 4)}.`,
            `The two distances add up to ${cm(d)}, so r₂ = ${d} / (${num(root, 4)} + 1) = ${num(d - x)} cm and r₁ = ${num(x)} cm.`,
          ],
          sense: `Check it with the charges in billionths: ${P} / ${per(x, 4)}² = ${num(P / (x * x))} and ${S} / ${per(d - x, 4)}² = ${num(S / ((d - x) * (d - x)))}. They match.`,
          proof: () => { const spot = solve((y) => slope((s) => A / s + B / (d - s), y, 1e-4), d * 0.02, d * 0.98); return fromBig ? spot : d - spot; },
        };
      }
      const y = d / (root - 1), between = d / (root + 1), ask = r.chance(0.6), value = ask ? y : y + d;
      if (y > 120) return null;
      return {
        question: `A charge of +${bil(P)} and one of ${num(-S)} ${S === 1 ? "billionth" : "billionths"} are fixed ${cm(d)} apart. Somewhere on the straight line through both, a third charge would feel no push at all. How far is this spot from the ${ask ? "minus" : "plus"} charge, in centimeters?`,
        right: { value, why: `It lies beyond the minus charge, where the arrows are opposite, and it's ${num(root)} times as far from the plus as from the minus: ${num(y + d)} cm and ${num(y)} cm.` },
        wrong: [
          { value: ask ? between : d - between, why: "That spot is between the two. But there both arrows point the same way, from plus to minus, so they can never cancel.", mistake: "sign-dropped", work: [`${d} / (${num(root, 4)} + 1) = ${num(between)} cm from the minus charge`, ...(ask ? [] : [`${d} − ${num(between, 4)} = ${num(d - between)} cm from the plus charge`])] },
          { value: ask ? (d * S) / (P - S) : (d * P) / (P - S), why: "You used the ratio of the charges. The push falls off as the square of the distance, so you need the square root of that ratio.", mistake: "grows-evenly", work: [`${d} × ${ask ? S : P} / (${P} − ${S}) = ${num(ask ? (d * S) / (P - S) : (d * P) / (P - S))} cm`] },
          { value: ask ? y + d : y, why: `That's how far it is from the ${ask ? "plus" : "minus"} charge.`, mistake: "stopped-early", work: [`${ask ? `${num(y)} + ${d}` : `${d} / (${num(root, 4)} − 1)`} = ${num(ask ? y + d : y)} cm`] },
        ],
        typed: { unit: "cm", hint: "First ask where on the line the two arrows point opposite ways at all. Then the weaker charge has to be the closer one." },
        solution: [
          "Between the two, the plus pushes toward the minus and the minus pulls the same way, so nothing cancels there.",
          "Outside, the arrows are opposite. The smaller charge can match the larger one only if it's closer, so the spot lies beyond the minus charge.",
          `Call its distance from the minus charge s. Then ${P} / (s + ${d})² = ${S} / s², and taking square roots gives s + ${d} = ${num(root, 4)} × s.`,
          `So s = ${d} / (${num(root, 4)} − 1) = ${num(y)} cm from the minus charge, and ${num(y + d)} cm from the plus charge.`,
        ],
        sense: `Much farther out, the pair acts like a single charge of +${num(P - S)} and pushes outward. Close to the minus charge the inward pull wins. So somewhere in between there has to be a spot where neither wins.`,
        proof: () => { const spot = solve((s) => slope((u) => A / (d + u) - B / u, s, s * 1e-4), d * 0.02, d * 200); return ask ? spot : spot + d; },
      };
    },
  },
  {
    id: "volts-are-a-price", name: "Volts are joules for each coulomb",
    spot: "A charge goes from one voltage to another, and you're asked for the energy or for how fast something ends up moving.",
    teach: [
      "Imagine a toll gate with a sign that says 12 joules for every coulomb. Take 1 coulomb through and you pay 12 J. Take 5 coulombs and you pay 60 J. The number on that sign is the voltage. It doesn't say how much you're carrying, only what each coulomb costs, so energy = charge × voltage.",
      "On the way back the field pays you. A battery lifts charge up, and in a lamp it runs back down and gives off its energy. For a minus charge everything is turned around: going down costs energy, and going up happens by itself.",
      "If nothing is in the way, as in an empty tube, the whole payment turns into motion: q V = ½ m v². An electron has so little mass that just 100 volts get it up to 6 million meters per second.",
    ],
    see: {
      demo: { plot: "voltsum" },
      guess: "Both balls carry 2 nC. You bring one billionth of a coulomb from far away to the middle between them. Read the voltage there and work out how much energy that takes. Then guess what the same trip costs if the right ball carries −2 nC.",
      saw: "With two plus charges the middle is at 1,800 V, so the trip costs 1,800 × 10⁻⁹ J, not even two millionths of a joule. With a plus and a minus the middle is at 0 V, so the trip costs nothing overall, even though the bead gets pushed hard near the balls.",
    },
    plan: [
      "Write down the two voltages, at the start and at the end, with their signs.",
      "Take the difference, end minus start. That's the price for each coulomb.",
      "Multiply by the charge, with its sign. Plus means you pay, and minus means the field pays.",
      "If something is let go, whatever the field pays becomes ½ m v². Solve for v, with the square root last.",
    ],
    say: {
      ask: "A static spark from a door handle can be 10,000 volts, and a car battery is only 12. Why is the battery the one that can start an engine?",
      points: ["Volts tell you how much energy there is for each coulomb", "The spark moves only a tiny charge, about a millionth of a coulomb", "The battery can move hundreds of coulombs", "Energy is charge times voltage"],
      model: "The volts only tell you how much energy there is for each coulomb. In the spark that's a lot of joules per coulomb, but only about a millionth of a coulomb moves, so it's hardly any energy. The battery gives each coulomb only 12 joules, but it can move hundreds of coulombs. What counts is charge times voltage.",
    },
    step: "Height for charges",
    before: { lesson: "work", what: "work as force times distance, and the energy of motion ½ m v²" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [what, V, charges] = r.pick([["A phone battery", 3.8, [500, 1000, 2000, 5000, 10000, 14000]], ["A car battery", 12, [100, 150, 200, 250, 300, 500]], ["The battery of an electric bicycle", 36, [500, 1000, 2000, 5000, 20000]], ["A flashlight battery", 1.5, [20, 30, 50, 80, 200, 400]], ["A 9 volt battery", 9, [5, 10, 20, 40, 50, 100]], ["A solar cell", 0.6, [30, 50, 100, 200, 500]], ["A laptop battery", 11, [200, 500, 1000, 2000, 10000]], ["The battery of a power drill", 18, [50, 100, 200, 500, 1000]]] as const), q = r.pick(charges), W = q * V, ask = what !== "A 9 volt battery" && r.chance(0.4);
        if (!ask) return {
          question: `${what} moves ${num(q)} coulombs of charge up through ${V} volts. How much energy does that take?`,
          right: { value: W, why: `Every coulomb takes ${V} joules, and there are ${num(q)}: ${num(q)} × ${V} = ${num(W)} J.` },
          wrong: [
            { value: q / V, why: "You divided. But more volts mean more energy for each coulomb, not less.", mistake: "upside-down", work: [`${num(q)} / ${V} = ${num(q / V)}`] },
            { value: V, why: `${V} joules is the price for one coulomb, and here ${num(q)} of them go through.`, mistake: "part-left-out", work: [`${V} volts, so ${V} joules`] },
            { value: V / q, why: "You divided the voltage by the charge. A volt is a joule for each coulomb, so multiply by the coulombs.", mistake: "upside-down", work: [`${V} / ${per(q)} = ${num(V / q)}`] },
          ],
          typed: { unit: "J", hint: "One volt is one joule per coulomb." },
          solution: [`${V} volts means that each coulomb takes ${V} joules.`, `${num(q)} coulombs take ${num(q)} × ${V} = ${num(W)} joules.`],
          sense: `With ${num(W)} joules you could lift 1 kg by ${num(W / g, 2)} meters.`,
          proof: () => carry(q, V),
        };
        return {
          question: `${what} delivers ${num(W)} joules while ${num(q)} coulombs flow through it. What is its voltage?`,
          right: { value: V, why: `Volts are joules for each coulomb: ${num(W)} / ${per(q)} = ${V} V.` },
          wrong: [
            { value: q / W, why: "That's coulombs for each joule. Volts are the other way around.", mistake: "upside-down", work: [`${num(q)} / ${per(W)} = ${num(q / W)}`] },
            { value: W * q, why: "You multiplied. If more charge shares the same energy, each coulomb gets less, not more.", mistake: "upside-down", work: [`${num(W)} × ${num(q)} = ${num(W * q)}`] },
            { value: W, why: `That's the energy of all ${num(q)} coulombs together. The voltage is what each one gets.`, mistake: "part-left-out", work: [`${num(W)} joules, so ${num(W)} volts`] },
          ],
          typed: { unit: "V", hint: "How many joules does each coulomb get?" },
          solution: ["The voltage tells you how many joules each coulomb gets.", `Split ${num(W)} joules among ${num(q)} coulombs: ${num(W)} / ${per(q)} = ${V} joules for each, so ${V} volts.`],
          sense: V < 1 ? "A single solar cell gives only about half a volt, so this fits. A panel connects many of them in a row." : `Batteries range from one or two volts in a flashlight to several hundred in an electric car, so ${V} V fits.`,
          proof: () => solve((v) => carry(q, v) - W, 0, 1000),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const a = 10 * r.int(-12, 20), b = 10 * r.int(-12, 30), q = r.pick([-5, -4, -3, -2, 2, 3, 4, 5, 6]), dV = b - a, W = q * dV, unit = "billionths of a joule";
          if (Math.abs(dV) < 30 || a === 0 || b === 0) return null;
          const thing = r.pick(["a charged foil ball", "a charged cork ball", "a charged paper ball", "a small charged ball"]), par = (n: number) => (n < 0 ? `(${num(n)})` : num(n));
          return {
            question: `You carry ${thing} from a place at ${num(a)} V to a place at ${num(b)} V. Its charge is ${amount(q, "billionth", signed)} of a coulomb. How much work do you do against the field? A minus answer means the field does the work.`,
            right: { text: `${num(W)} ${unit}`, value: W, why: `W = q (φ₂ − φ₁) = ${par(q)} × (${num(b)} − ${par(a)}) = ${par(q)} × ${par(dV)} = ${num(W)}.` },
            wrong: [
              { text: `${num(-W)} ${unit}`, value: -W, why: q < 0 ? "The size is right. But this is a minus charge, and for those uphill and downhill trade places." : "The size is right, but you took the start minus the end. It's the end minus the start.", mistake: "sign-dropped", work: [q < 0 ? `${num(-q)} × ${par(dV)} = ${num(-W)}` : `${q} × (${num(a)} − ${par(b)}) = ${num(-W)}`] },
              { text: `${num(q * b)} ${unit}`, value: q * b, why: `You used only the ${num(b)} V at the end, but the trip started at ${num(a)} V, not at zero.`, mistake: "part-left-out", work: [`${par(q)} × ${par(b)} = ${num(q * b)}`] },
              { text: `${num(q * (a + b))} ${unit}`, value: q * (a + b), why: "You added the two voltages. What counts is the difference between them.", mistake: "sign-dropped", work: [`${par(q)} × (${num(b)} + ${par(a)}) = ${num(q * (a + b))}`] },
            ],
            solution: [
              `From ${num(a)} V to ${num(b)} V the voltage changes by ${num(b)} − ${par(a)} = ${num(dV)} V. That's the price for each coulomb of plus charge.`,
              `Multiply by the charge, with its sign: ${par(q)} × ${par(dV)} = ${num(W)}. The charge is in billionths of a coulomb, so this is in billionths of a joule.`,
              W > 0 ? "It's positive, so you have to push." : "It's negative, so the field does the work, and you have to hold the ball back.",
            ],
            sense: `Check the sign: a ${q > 0 ? "plus" : "minus"} charge moves toward ${q > 0 ? "lower" : "higher"} voltage by itself, and this one went to a ${dV > 0 ? "higher" : "lower"} one.`,
            // Another way: go the way in a thousand small steps, and pay at each one the push times the step.
            proof: () => { const way = 2, E = -dV / way; let paid = 0; for (let i = 0; i < 1000; i++) paid += -q * E * (way / 1000); return round(paid, 9); },
          };
        }
        const [what, m, z, volts] = r.pick([["An electron", ELECTRON, 1, [10, 20, 50, 80, 100, 150, 200, 250, 300, 400, 500, 800, 1000, 1500, 2000]], ["A proton", 1.67e-27, 1, [100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000]], ["A helium nucleus with two plus charges", 6.64e-27, 2, [500, 1000, 2000, 5000, 10000, 50000, 100000]]] as const), V = r.pick(volts), W = z * e * V, v = Math.sqrt((2 * W) / m), v2 = (2 * W) / m;
        const million = v / 1e6, charge = z === 1 ? "1.6 × 10⁻¹⁹" : "3.2 × 10⁻¹⁹", small = million < 1, shown = small ? v / 1000 : million;
        return {
          question: `${what} starts from rest in an empty tube and is pulled through ${num(V)} volts. How fast is it moving at the end, in ${small ? "kilometers" : "millions of meters"} per second? Its charge is ${charge} C and its mass ${num(m)} kg.`,
          right: { value: shown, why: `q V = ${num(W)} J becomes ½ m v². So v² = 2 × ${num(W)} / ${per(m)} = ${num(v2)}, and v = ${num(v)} m/s.` },
          wrong: [
            { value: shown / Math.SQRT2, why: "You left out the ½ in the energy of motion, so the 2 is missing under the root.", mistake: "part-left-out", work: [`v = √(${num(W)} / ${per(m)}) = ${num(v / Math.SQRT2)} m/s`] },
            { value: small ? v2 / 1000 : v2 / 1e6, why: "That's the speed squared. You still need the square root.", mistake: "stopped-early", work: [`v² = 2 × ${num(W)} / ${per(m)} = ${num(v2)}`] },
            { value: shown * 1000 ** (small ? 1 : 2), why: `The size is right in meters per second, but the question asks for ${small ? "kilometers" : "millions of meters"} per second.`, mistake: "powers-of-ten", work: [`v = ${num(v)} m/s`] },
          ],
          typed: { unit: small ? "km/s" : "million m/s", hint: "The field pays q V, and all of it becomes energy of motion, ½ m v²." },
          solution: [
            `The field pays V joules for each coulomb, so for ${charge} C that's ${charge} × ${num(V)} = ${num(W)} J.`,
            "Nothing is lost on the way, so all of it turns into motion: ½ m v² = q V.",
            `v² = 2 × ${num(W)} / ${per(m)} = ${num(v2)}.`,
            `The square root is ${num(v)} m/s, which is ${num(shown)} ${small ? "kilometers" : "million meters"} per second.`,
          ],
          sense: `That's ${num((v / 2.998e8) * 100, 2)} percent of the speed of light, so ½ m v² still works well.`,
          // Another way: let the field push it over a gap of 2 cm, in small steps of time.
          proof: () => { const gap = 0.02, a = (z * e * V) / gap / m, T = Math.sqrt((2 * gap) / a); return moving({}, () => [a, 0], (b) => b.x >= gap, T / 5000).vx / (small ? 1000 : 1e6); },
        };
      }
      if (r.chance(0.4)) {
        const [metal, Z, A] = r.pick([["gold", 79, 197], ["silver", 47, 108], ["copper", 29, 64], ["tin", 50, 119], ["platinum", 78, 195], ["iron", 26, 56], ["lead", 82, 207]] as const), alpha = r.chance(0.5), MV = r.pick([0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4]), near = (K * Z * e) / (MV * 1e6), fm = near * 1e15;
        if (fm < 2 * 1.2 * Math.cbrt(A)) return null;
        const who = alpha ? "helium nucleus with 2 plus charges" : "proton", z = alpha ? 2 : 1, Ek = z * e * MV * 1e6;
        return {
          question: `A ${who} has been sped up from rest by ${num(MV)} million volts. It flies straight at the nucleus of ${metal === "iron" ? "an" : "a"} ${metal} atom, which has ${Z} plus charges and stays in place. How close does it get, in units of 10⁻¹⁵ m? Use k = 9 × 10⁹ and 1.6 × 10⁻¹⁹ C for one charge.`,
          right: { value: fm, why: `It turns around where the potential of the nucleus is ${num(MV)} million volts. So k Q / r = V, and r = k Q / V = ${num(near)} m.` },
          wrong: [
            ...(alpha ? [{ value: fm * 2, why: "Its two charges make the push twice as strong, but they also gave it twice the energy. You counted them only in the push.", mistake: "part-left-out", work: [`energy: 1.6 × 10⁻¹⁹ × ${num(MV)} × 10⁶ = ${num(Ek / 2)} J`, `r = k q Q / energy = ${num(near * 2)} m`] }] : []),
            { value: fm / Z, why: `You gave the ${metal} nucleus only one plus charge. It has ${Z}, and all of them push.`, mistake: "part-left-out", work: [`9 × 10⁹ × 1.6 × 10⁻¹⁹ / (${num(MV)} × 10⁶) = ${num(near / Z)} m`] },
            { value: Math.sqrt(near) * 1e15, why: "You used k q Q / r², which is a force. The energy it takes to get that close is k q Q / r.", mistake: "field-or-potential", work: [`r² = ${num(near)}`, `r = ${num(Math.sqrt(near))} m`] },
            { value: fm / 2, why: "There's no ½ in the energy k q Q / r. The ½ belongs to the energy of motion, and that's already included in the volts.", mistake: "upside-down", work: [`r = k Q / (2 V) = ${num(near / 2)} m`] },
          ],
          typed: { unit: "× 10⁻¹⁵ m", hint: "When it turns around, it has spent all its energy of motion on the climb. How high must the potential be there?" },
          solution: [
            `Being sped up through V volts gives it the energy q V, with V = ${num(MV)} × 10⁶ volts.`,
            "On the way in it climbs the hill around the nucleus, which costs q k Q / r at a distance r. It turns around when all its energy is spent: q k Q / r = q V.",
            `Its own charge q is on both sides and cancels. So r = k Q / V, with Q = ${Z} × 1.6 × 10⁻¹⁹ = ${num(Z * e)} C.`,
            `r = 9 × 10⁹ × ${num(Z * e)} / (${num(MV)} × 10⁶) = ${num(near)} m, which is ${num(fm)} × 10⁻¹⁵ m.`,
          ],
          sense: `The ${metal} nucleus itself has a radius of about ${num(1.2 * Math.cbrt(A), 2)} × 10⁻¹⁵ m, so the two don't touch. And the whole atom is more than ten thousand times the size of its nucleus.`,
          // Another way: add up push times step from far away until the energy is used up.
          proof: () => solve((x) => MV * 1e6 - climb(Z * e, x), near / 50, near * 50) * 1e15,
        };
      }
      const mg = r.pick([20, 40, 50, 80, 100, 200, 400]), q = r.pick([5, 8, 10, 12, 15]), Q = r.pick([20, 25, 30, 40]), near = r.pick([3, 4, 5, 6]), times = r.pick([2, 3, 4, 5]), far = near * times, m = mg * 1e-6, top = K * q * Q * 1e-18, U1 = top / (near / 100), U2 = top / (far / 100), v = Math.sqrt((2 * (U1 - U2)) / m);
      // A foam ball of 20 mg is about a centimeter across. More than 12 billionths would spark off into the air.
      if (mg < 40 && q > 12) return null;
      const wrongs = [
        { value: Math.sqrt((2 * U1) / m), why: `That's the speed very far away, after all the energy has been paid out. At ${cm(far)} there's still ${num(U2)} J left.`, mistake: "part-left-out", work: [`½ m v² = ${num(U1)}`, `v = ${num(Math.sqrt((2 * U1) / m))} m/s`] },
        { value: Math.sqrt((2 * top) / ((far - near) / 100) / m), why: "You put the difference of the two distances into k q Q / r. Work out the energy at each distance first, then subtract.", mistake: "upside-down", work: [`${num(top)} / ${per((far - near) / 100)} = ${num(top / ((far - near) / 100))} J`, `v = ${num(Math.sqrt((2 * top) / ((far - near) / 100) / m))} m/s`] },
        { value: v / Math.SQRT2, why: "You left out the ½ in ½ m v².", mistake: "part-left-out", work: [`v = √(${num(U1 - U2)} / ${per(m)}) = ${num(v / Math.SQRT2)} m/s`] },
        { value: v * v, why: "That's the speed squared. You still need the square root.", mistake: "stopped-early", work: [`2 × ${num(U1 - U2)} / ${per(m)} = ${num(v * v)}`] },
      ];
      return {
        question: `A light foam ball of ${num(mg / 1000)} g with ${bil(q)} can slide on a smooth level track. A second ball with ${more(Q)} of the same sign is fixed on the track. The foam ball is let go from rest ${cm(near)} away from it, center to center. How fast is it moving when it's ${cm(far)} away? Use k = 9 × 10⁹.`,
        right: { value: v, why: `Its energy k q Q / r falls from ${num(U1)} J to ${num(U2)} J. The difference, ${num(U1 - U2)} J, becomes ½ m v², so v = ${num(v)} m/s.` },
        wrong: wrongs,
        typed: { unit: "m/s", hint: "The push gets weaker along the way, so force times distance won't work. Use the energy k q Q / r at both distances." },
        solution: [
          "The push changes along the way, so let's use energy instead. Two charges a distance r apart hold the energy k q Q / r.",
          `k q Q = 9 × 10⁹ × ${nano(q)} × ${nano(Q)} = ${num(top)}. At the start the energy is ${num(top)} / ${per(near / 100)} = ${num(U1)} J, and at ${cm(far)} it's ${num(top)} / ${per(far / 100)} = ${num(U2)} J.`,
          `The difference, ${num(U1 - U2)} J, has turned into motion: ½ m v², with m = ${num(m)} kg.`,
          `v² = 2 × ${num(U1 - U2)} / ${per(m)} = ${num(v * v)}, and v = ${num(v)} m/s.`,
        ],
        sense: `However far it goes, it can't get faster than ${num(Math.sqrt((2 * U1) / m))} m/s. By now ${num((1 - 1 / times) * 100, 2)} percent of the energy has been paid out.`,
        // Another way: follow the foam ball step by step, with the push it feels at each place.
        proof: () => moving({ x: near / 100 }, (b) => [top / (m * b.x * b.x), 0], (b) => b.x >= far / 100, near / 100 / v / 2000).vx,
      };
    },
  },
  {
    id: "hill-of-a-charge", name: "The voltage around charges",
    spot: "You're given charges and distances and asked for the potential, for the voltage at a spot, or for a place where it's zero.",
    teach: [
      "Take a ball with one billionth of a coulomb, so k q is 9. The potential is 9 V at 1 m, 4.5 V at 2 m, 3 V at 3 m and 1 V at 9 m. Now read that as a price list. Bringing one coulomb from 9 m to 3 m costs 2 joules, but the short trip from 3 m to 1 m costs 6, because the push is so much stronger close in.",
      "Why do we divide by r only once, when the push falls as 1/r²? A cost is push times distance. The push falls as 1/r², but the stretch where it changes much gets longer in step with r: around 1 m it's about a meter, and around 10 m it's about ten. So the cost goes as 1/r² times r, which is 1/r.",
      "With several charges, add the prices. A minus charge gives you a discount, so its number is negative. That's all there is to it. A price has no direction, so it doesn't matter if a charge is to your left, to your right or above you.",
    ],
    see: {
      demo: { plot: "atomsize" },
      guess: "An electron sits near one proton. Its electric energy follows the proton's potential, k q / r, and its energy of motion happens to go as 1/r². Set the size to 0.1 nm and read both, then guess what they'll be at 0.2 nm.",
      saw: "The electric energy goes from −14.4 to −7.2 eV, so twice the distance leaves half as much. The energy of motion goes from 3.8 to about 1 eV, which is a quarter. Here you can see 1/r and 1/r² side by side.",
    },
    plan: [
      "Mark the spot and find its distance from each charge, in meters.",
      "For each charge work out k q / r, dividing by r once and keeping the sign of the charge.",
      "Add the numbers. There are no arrows and no triangles.",
      "If you want a charge or a distance, solve φ = k q / r for it.",
      "Check the result: it must be high close to plus, low close to minus, and nearly zero far from everything.",
    ],
    say: {
      ask: "Around a charge the field falls off as 1/r². Why does the potential fall off only as 1/r?",
      points: ["The potential is the work it takes to bring each coulomb from far away", "Work is push times distance", "The push goes as 1/r², and the stretch that matters is about r long", "Together that makes 1/r"],
      model: "The potential is what it costs to bring one coulomb in from far away, and a cost is push times distance. Twice as far out the push is four times weaker, but the stretch where you feel it is twice as long. That makes half the cost, so the potential goes as one over the distance.",
    },
    step: "The hill around one charge",
    before: { lesson: "conservative-forces", what: "adding numbers instead of arrows, for the potential of gravity" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [thing, charges, gaps] = r.pick([["ping-pong ball", [10, 15, 20, 30, 40, 50], [0.1, 0.15, 0.2, 0.3, 0.45, 0.5, 0.6]], ["bead", [1, 2, 3], [0.02, 0.03, 0.05, 0.06, 0.1, 0.15]], ["balloon", [50, 80, 100, 120, 200], [0.3, 0.5, 0.6, 0.9, 1.5, 2]], ["foil ball", [5, 8, 10, 12, 20], [0.05, 0.1, 0.12, 0.2, 0.3]]] as const), q = r.pick(charges), d = r.pick(gaps), V = (9 * q) / d, away = d < 0.3 ? cm(d * 100) : `${num(d)} m`, top = `9 × 10⁹ × ${nano(q)} = ${num(9 * q)}`;
        const cmWrong = d < 0.3 ? [{ value: V / 100, why: `The ${num(d * 100)} centimeters went straight into the formula, but k is made for meters.`, mistake: "powers-of-ten", work: [`${num(9 * q)} / ${per(d * 100)} = ${num(V / 100)}`] }] : [];
        if (r.chance(0.6)) return {
          question: `A small ${thing} carries ${bil(q)}. How high is the potential ${away} from its center? Use k = 9 × 10⁹.`,
          right: { value: V, why: `φ = k q / r. ${top}, and ${num(9 * q)} / ${per(d)} = ${num(V)} V.` },
          wrong: [
            { value: V / d, why: "You divided by the distance twice. That gives the field, in volts per meter.", mistake: "field-or-potential", work: [`${num(9 * q)} / ${per(d)}² = ${num(V / d)}`] },
            ...cmWrong,
            { value: 9 * q, why: "That's the potential at 1 m, but here the distance is different.", mistake: "stopped-early", work: [top] },
            { value: 9 * q * d, why: "You multiplied by the distance. But the potential has to be higher closer to the charge.", mistake: "upside-down", work: [`${num(9 * q)} × ${num(d)} = ${num(9 * q * d)}`] },
          ],
          typed: { unit: "V", hint: "φ = k q / r. Divide by the distance in meters, and only once." },
          solution: [`The potential of one charge is φ = k q / r.`, `${top}.`, `Divide by the distance in meters: ${num(9 * q)} / ${per(d)} = ${num(V)} V.`],
          sense: "You easily get thousands of volts when you rub things together. They do no harm because there's so little charge behind them.",
          proof: () => climb(q * 1e-9, d),
        };
        return {
          question: `The potential ${away} from the center of a small charged ${thing} is ${num(V)} V. How many billionths of a coulomb does it carry? Use k = 9 × 10⁹.`,
          right: { value: q, why: `q = φ r / k = ${num(V)} × ${num(d)} / (9 × 10⁹) = ${num(q * 1e-9)} C.` },
          wrong: [
            { value: q * d, why: "You used the distance twice. That belongs to the field, and the potential has it only once.", mistake: "field-or-potential", work: [`${num(V)} × ${num(d)}² / (9 × 10⁹) = ${num(q * d * 1e-9)} C`] },
            ...(d < 0.3 ? [{ value: q * 100, why: `The ${num(d * 100)} centimeters went straight into the formula, but k is made for meters.`, mistake: "powers-of-ten", work: [`${num(V)} × ${num(d * 100)} / (9 × 10⁹) = ${num(q * 1e-7)} C`] }] : []),
            { value: q / d / d, why: "You divided by the distance. But making the same potential farther out takes more charge.", mistake: "upside-down", work: [`${num(V)} / ${per(d)} / (9 × 10⁹) = ${num((q / d / d) * 1e-9)} C`] },
          ],
          typed: { unit: "nC", hint: "Solve φ = k q / r for q. 1 nC is a billionth of a coulomb." },
          solution: ["Solving φ = k q / r for the charge gives q = φ r / k.", `φ r = ${num(V)} × ${num(d)} = ${num(V * d)}.`, `${num(V * d)} / (9 × 10⁹) = ${num(q * 1e-9)} C, which is ${more(q)}.`],
          sense: `The voltage is positive, so the ${thing} is plus and is missing about ${num((q * 1e-9) / e, 2)} electrons.`,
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
          question: `A few small charged balls lie around a spot. One with ${list[0]}, ${n === 3 ? "one" : "and one"} with ${list[1]}${n === 3 ? `, and one with ${list[2]}` : ""}. How high is the potential at the spot? Use k = 9 × 10⁹.`,
          right: { text: `${num(V)} V`, value: V, why: `Add k q / r for each, with signs: ${parts.map((p, i) => (i ? `${p < 0 ? "−" : "+"} ${num(Math.abs(p))}` : num(p))).join(" ")} = ${num(V)} V. Directions don't matter.` },
          wrong: [
            ...(minus ? [{ text: `${num(all)} V`, value: all, why: balls.filter((b) => b.q < 0).length > 1 ? "You counted the minus charges as plus, but they lower the potential." : "You counted the minus charge as plus, but it lowers the potential.", mistake: "sign-dropped", work: [`${sizes.map((s) => num(s)).join(" + ")} = ${num(all)} V`] }] : []),
            ...(n === 2 ? [{ text: `${num(side)} V`, value: side, why: "You let the two work against each other because they're on different sides. That's right for fields, but a potential has no direction.", mistake: "heights-as-arrows", work: [`${num(parts[0])} − ${par(parts[1])} = ${num(side)} V`] }] : []),
            { text: `${num(Math.hypot(...parts))} V`, value: Math.hypot(...parts), why: "You used Pythagoras, as if they were arrows. Potentials are plain numbers, so just add them.", mistake: "heights-as-arrows", work: [`√(${sizes.map((s) => `${num(s)}²`).join(" + ")}) = ${num(Math.hypot(...parts))} V`] },
            { text: `${num(E)} V`, value: E, why: "You divided by each distance twice. That belongs to the field, and the potential has the distance only once.", mistake: "field-or-potential", work: [...balls.map((b) => `9 × ${par(b.q)} / ${per(b.d)}² = ${num((9 * b.q) / (b.d * b.d))}`), `Together ${num(E)}`] },
          ],
          solution: [
            "Each charge makes its own potential k q / r at the spot, as if it were alone.",
            ...(n === 2 ? balls.map((b, i) => `${i ? "The second" : "The first"}: 9 × ${par(b.q)} / ${per(b.d)} = ${num(parts[i])} V.`) : [`They are 9 × ${par(balls[0].q)} / ${per(balls[0].d)} = ${num(parts[0])} V, then ${num(parts[1])} V and ${num(parts[2])} V.`]),
            `Add them with their signs, whichever side they're on: ${parts.map((p, i) => (i ? `${p < 0 ? "−" : "+"} ${num(Math.abs(p))}` : num(p))).join(" ")} = ${num(V)} V.`,
          ],
          sense: V === 0 ? "Zero volts, but a charge there still gets pushed. Only the height is zero, not the slope." : `Bringing one coulomb here from far away would ${V > 0 ? "cost" : "give back"} ${amount(Math.abs(V), "joule")}.`,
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
            { value: V / 9, why: `You took the distance to be 1 m. The two numbers together tell you it's ${num(d)} m.`, mistake: "part-left-out", work: [`${num(V)} / (9 × 10⁹) = ${num((V / 9) * 1e-9)} C`] },
            { value: (V * d * d) / 9, why: "You used 1/r² for the potential, but it has the distance only once.", mistake: "field-or-potential", work: [`q = φ r² / k = ${num(((V * d * d) / 9) * 1e-9)} C`] },
            { value: V / d / 9, why: "The distance came out upside down. It's the potential divided by the field.", mistake: "upside-down", work: [`r = ${num(E)} / ${per(V)} = ${num(1 / d)}`, `q = ${num(V)} × ${num(1 / d)} / (9 × 10⁹) = ${num((V / d / 9) * 1e-9)} C`] },
          ],
          typed: { unit: "nC", hint: "Write down φ = k q / r and E = k q / r². What's left if you divide the first by the second?" },
          solution: [
            "The potential alone isn't enough, because a small charge nearby and a large one far away can make the same potential. But we have two numbers.",
            `φ = k q / r and E = k q / r². Divide them: φ / E = r = ${num(V)} / ${per(E)} = ${num(d)} m.`,
            `Then q = φ r / k = ${num(V)} × ${num(d)} / (9 × 10⁹) = ${num(q * 1e-9)} C, so ${more(q)}.`,
          ],
          sense: `Check the field: ${num(V)} / ${per(d)} = ${num(E)} V/m. It fits.`,
          proof: () => V / climb(1e-9, solve((s) => climb(1e-9, s) / -slope((u) => climb(1e-9, u), s, s * 1e-3) - V / E, d / 10, d * 10)),
        };
      }
      if (kind === 1) {
        const [name, radii] = r.pick([["The metal ball on top of a classroom static generator", [8, 10, 12, 15]], ["The hollow metal ball on a spark machine", [15, 20, 25, 30, 40]], ["The metal dome in a science museum", [50, 60, 75, 100]], ["A metal ball on a glass stand", [4, 5, 6, 8]]] as const), R = r.pick(radii), air = r.pick([1, 1.5, 2, 2.5, 3]), V = air * R * 10;
        return {
          question: `${name} has a radius of ${cm(R)}. ${air === 3 ? "In dry air" : "In the damp, dusty air of this room"}, sparks fly as soon as the field at its surface reaches ${num(air)} million V/m. From outside, the ball acts like a point charge at its center. What's the highest voltage it can have, in thousands of volts?`,
          right: { value: V, why: `At its surface E = k Q / R² and φ = k Q / R, so φ = E R = ${num(air)} × 10⁶ × ${num(R / 100)} = ${num(V * 1000)} V.` },
          wrong: [
            { value: V * (R / 100), why: "You multiplied by the radius twice, which gives k Q. The potential is k Q divided by R, so multiply only once.", mistake: "field-or-potential", work: [`${num(air)} × 10⁶ × ${num(R / 100)}² = ${num(V * 10 * R)}`] },
            { value: V * 100, why: `The ${R} centimeters went straight into the formula, but the field is in volts per meter.`, mistake: "powers-of-ten", work: [`${num(air)} × 10⁶ × ${R} = ${num(V * 1e5)} V`] },
            { value: (air * 1e3) / (R / 100), why: "You divided by the radius. But a larger ball can hold a higher voltage, because its charge is more spread out.", mistake: "upside-down", work: [`${num(air)} × 10⁶ / ${per(R / 100)} = ${num((air * 1e6) / (R / 100))} V`] },
          ],
          typed: { unit: "kV", hint: "Write down the field and the potential of a point charge at the distance R. What do you multiply the field by to get the potential?" },
          solution: [
            "From outside, the ball acts like a point charge at its center. So at its surface E = k Q / R² and φ = k Q / R.",
            "The two differ by one factor of R, so φ = E × R.",
            `With the strongest field the air allows: ${num(air)} × 10⁶ × ${num(R / 100)} = ${num(V * 1000)} V, which is ${num(V)} thousand volts.`,
          ],
          sense: "That's why high-voltage machines have large, smooth, round domes. A thin wire at the same voltage would start sparking right away.",
          proof: () => { const Q = solve((q) => shellPush(q, R / 100, (R / 100) * 1.5) * 1.5 ** 2 - air * 1e6, 0, 1); return climb(Q, R / 100) / 1000; },
        };
      }
      if (kind === 2) {
        const [Q, q] = r.pick([[2, 1], [3, 1], [4, 1], [9, 1], [5, 2], [3, 2], [5, 1], [7, 3], [6, 1], [8, 1]] as const), times = r.pick([1, 2, 3]), d = r.pick([6, 10, 12, 15, 20, 24, 30, 40, 50, 60]), fromPlus = r.chance(0.5), x = (d * Q) / (Q + q), value = fromPlus ? x : d - x, root = Math.sqrt(Q / q), P = Q * times, S = q * times, rooted = fromPlus ? (d * root) / (root + 1) : d / (root + 1);
        return {
          question: `A ball with +${bil(P)} and one with ${more(-S)} are ${cm(d)} apart. At one place on the line between them the potential is zero. How far is that place from the ${fromPlus ? "plus" : "minus"} charge, in centimeters?`,
          right: { value, why: `There ${P} / r₁ = ${S} / r₂, so the distances are in the ratio ${P} to ${S}: ${num(x)} cm and ${num(d - x)} cm.` },
          wrong: [
            { value: rooted, why: "You took the square root of the ratio of the charges. That's right for the field, which has r squared, but the potential has r only once.", mistake: "field-or-potential", work: [`r₁ / r₂ = √(${P} / ${S}) = ${num(root)}`, `${num(rooted)} cm`] },
            { value: d / 2, why: "In the middle the distances are equal but the charges aren't, so the plus wins there.", mistake: "part-left-out", work: [`${d} / 2 = ${num(d / 2)} cm`] },
            { value: d - value, why: "The two distances traded places. The zero has to be closer to the weaker charge.", mistake: "upside-down", work: [`${d} − ${num(value, 4)} = ${num(d - value)} cm`] },
          ],
          typed: { unit: "cm", hint: "The potential is the sum of two numbers, k q / r for each charge. When do they cancel?" },
          solution: [
            "The potential is the sum of two plain numbers, one positive and one negative. It's zero where they have the same size.",
            `So ${P} / r₁ = ${S} / r₂, where r₁ is the distance from the plus charge and r₂ from the minus charge. The number k cancels.`,
            `That means r₁ / r₂ = ${P} / ${S}, with no square root. Together they add up to ${cm(d)}.`,
            `r₁ = ${d} × ${P} / ${P + S} = ${num(x)} cm, and r₂ = ${num(d - x)} cm.`,
          ],
          sense: "This place is at zero volts, but it isn't a quiet spot. Both charges push a third one the same way there.",
          proof: () => { const spot = solve((s) => climb(Q * 1e-9, s) - climb(q * 1e-9, d - s), d * 0.01, d * 0.99); return fromPlus ? spot : d - spot; },
        };
      }
      const s = r.pick([10, 20, 30, 40, 50, 60]), alike = r.chance(0.25), first = r.int(1, 9), qs = Array.from({ length: 4 }, () => (alike ? first : r.pick([-3, -2, -1, 1, 2, 3, 4, 5]))), total = qs.reduce((a, b) => a + b), half = s / 100 / Math.SQRT2, V = (9 * total) / half, plain = qs.reduce((a, b) => a + Math.abs(b), 0);
      if (total < 1 || (total === plain && !alike)) return null;
      return {
        question: `Four small balls sit at the corners of a square with sides of ${cm(s)}. ${alike ? `Each of them carries ${signed(first)} ${first === 1 ? "billionth" : "billionths"} of a coulomb.` : `In billionths of a coulomb they carry ${qs.slice(0, 3).map(signed).join(", ")} and ${signed(qs[3])}.`} How high is the potential in the middle of the square? Use k = 9 × 10⁹.`,
        right: { value: V, why: `All four are ${num(half * 100, 4)} cm from the middle, so add the charges first: ${num(total)}. Then 9 × ${num(total)} / ${per(half, 4)} = ${num(V)} V.` },
        wrong: [
          ...(alike ? [{ value: 0, why: "The four field arrows do cancel in the middle. But voltages have no direction, so four plus charges raise it four times.", mistake: "heights-as-arrows", work: ["Opposite corners cancel, so 0 V"] }, { value: V / 4, why: "That's from one corner. The other three add the same.", mistake: "part-left-out", work: [`9 × ${first} / ${per(half, 4)} = ${num(V / 4)} V`] }] : []),
          ...(plain !== total ? [{ value: (9 * plain) / half, why: "You counted minus charge as plus, but it lowers the potential.", mistake: "sign-dropped", work: [`9 × ${plain} / ${per(half, 4)} = ${num((9 * plain) / half)} V`] }] : []),
          { value: (9 * total) / (s / 100), why: `You used the side of the square as the distance. The middle is closer to the corners than that, only ${num(half * 100, 4)} cm.`, mistake: "part-left-out", work: [`9 × ${num(total)} / ${per(s / 100)} = ${num((9 * total) / (s / 100))} V`] },
          { value: (9 * total) / (half * half), why: "You divided by the distance twice, as you would for a field. The potential has it only once.", mistake: "field-or-potential", work: [`9 × ${num(total)} / ${per(half, 4)}² = ${num((9 * total) / (half * half))}`] },
        ],
        typed: { unit: "V", hint: "How far is the middle from each corner? It's half the diagonal, and the diagonal is √2 times the side." },
        solution: [
          `The diagonal of the square is √2 × ${s} = ${num(s * Math.SQRT2)} cm, so the middle is ${num(half * 100, 4)} cm from every corner.`,
          `The potential is a sum of plain numbers, k q / r for each corner. The distance r is the same for all of them, so we can add the charges first.`,
          `${qs.map((x, i) => (i ? `${x < 0 ? "−" : "+"} ${Math.abs(x)}` : num(x))).join(" ")} = ${amount(total, "billionth")} of a coulomb.`,
          `φ = 9 × 10⁹ × ${nano(total)} / ${per(half, 4)} = ${num(V)} V.`,
        ],
        sense: alike ? "The field is zero in the middle because the arrows cancel, but the potential isn't. It's a high, level place." : "If you swap two of the balls, the potential in the middle stays the same, though the field there could change.",
        proof: () => { const h = s / 200; return qs.reduce((sum, x, i) => sum + climb(x * 1e-9, Math.hypot(i % 2 ? h : -h, i > 1 ? h : -h)), 0); },
      };
    },
  },
  {
    id: "field-is-slope", name: "The field is how steep the voltage is",
    spot: "You're given voltages at different places, or a voltage across a gap, and asked for the field or for the push on a charge there.",
    teach: [
      "Lay a ruler next to some charges and check the voltage along it, centimeter by centimeter. Say you read 20 V, 26 V, 32 V and 38 V. It rises by 6 V in every centimeter, which is 600 V in every meter, so the field along the ruler is 600 V/m. If every reading were 5,000 V, the field along the ruler would be zero.",
      "Why should steepness be a push? Volts are joules per coulomb, and joules are push times distance. If you carry one coulomb one centimeter along the ruler and it costs 6 joules, you must have pushed with 6 / 0.01 = 600 newtons. Energy divided by distance is push.",
      "Then there's the direction. A plus charge is pushed toward lower voltage, so here it's pushed back toward the start of the ruler. That's what the minus sign in E = −∇φ says. In space you do the same along three rulers, one for each direction, and get the three parts of the arrow.",
    ],
    see: {
      demo: { plot: "pairmap" },
      guess: "Set the voltage to 500 V, 1,000 V, 1,500 V and 2,000 V one after the other, and note how far from the middle the curve passes between the charges. Are those places evenly spaced? What does that tell you about the field?",
      saw: "It passes at 0.26, 0.45, 0.57 and 0.65 cm. The steps shrink from 0.26 to 0.08 cm for the same 500 V, so the field grows from about 1,900 volts per centimeter in the middle to about 6,000 close to the charge.",
    },
    plan: [
      "Find two places where you know the voltage, and the distance between them in meters.",
      "Divide the change in voltage by the distance to get the size of the field along that line.",
      "The field points from higher to lower voltage, so when signs matter, put a minus in front of the slope.",
      "For the push on a charge, multiply by the charge.",
      "Combine slopes in two directions at a right angle with Pythagoras.",
    ],
    say: {
      ask: "Why is a volt per meter the same thing as a newton per coulomb?",
      points: ["A volt is a joule per coulomb", "A joule is a newton times a meter", "Divide by the meter, and a newton per coulomb is left"],
      model: "A volt is one joule per coulomb, and a joule is a newton times a meter. If I divide by a meter, the meters cancel and I'm left with a newton per coulomb. It makes sense, too. If every meter costs a lot of energy, something must be pushing hard against me.",
    },
    step: "The field is the slope",
    before: { lesson: "fields", what: "slopes in three directions, and the gradient" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 9);
        if (kind === 0) {
          const mV = r.pick([50, 60, 70, 80, 90, 100]), nm = r.pick([5, 6, 7, 8, 10]), who = r.pick(["a nerve cell", "a muscle cell", "a heart cell", "a cell in a plant's root"]), E = (mV * 1e-3) / (nm * 1e-9) / 1e6;
          return {
            question: `There are ${num(mV / 1000)} volts between the inside and the outside of ${who}, across a membrane that's only ${num(nm)} × 10⁻⁹ m thick. How strong is the field in the membrane, in millions of volts per meter?`,
            right: { value: E, why: `${num(mV / 1000)} / (${num(nm)} × 10⁻⁹) = ${num(E * 1e6)} V/m.` },
            wrong: [
              { value: E / 1000, why: "A power of ten got lost. The membrane's thickness is in billionths of a meter, not millionths.", mistake: "powers-of-ten", work: [`${num(mV / 1000)} / (${num(nm)} × 10⁻⁶) = ${num(E * 1e3)} V/m`] },
              { value: (nm * 1e-9) / (mV * 1e-3), why: "The fraction is upside down. A thinner membrane has to make a stronger field.", mistake: "upside-down", work: [`${num(nm)} × 10⁻⁹ / ${per(mV / 1000)} = ${num((nm * 1e-9) / (mV * 1e-3))}`] },
              { value: mV / 1000, why: "That's the voltage. The field is the voltage divided by the thickness.", mistake: "high-means-strong", work: [`${num(mV / 1000)} volts, so a weak field`] },
            ],
            typed: { unit: "million V/m", hint: "Divide volts by meters. With billionths of a meter on the bottom, the result gets very large." },
            solution: ["The field is the voltage divided by the distance over which it changes.", `${num(mV / 1000)} / (${num(nm)} × 10⁻⁹) = ${num(E * 1e6)} V/m, which is ${num(E)} million volts per meter.`],
            sense: "Dry air starts to spark at 3 million. So even a small voltage can make a huge field if the gap is thin enough.",
            proof: () => solve((f) => { let v = 0; for (let i = 0; i < 100; i++) v += (f * nm * 1e-9) / 100; return v - mV / 1000; }, 0, 1e9) / 1e6,
          };
        }
        const [place, volts, gaps] = r.pick([["Two metal plates in a school lab", [100, 200, 300, 500, 1000, 2000, 3000, 5000], [5, 8, 10, 20, 25, 40, 50]], ["The two grids of an electric fly swatter", [1200, 1500, 1800, 2000, 2400, 2500], [3, 4, 5]], ["The two ends of an X-ray tube", [30000, 40000, 50000, 60000, 80000, 100000], [15, 20, 25, 30]], ["Two metal strips on a circuit board", [3, 5, 9, 12, 24, 48], [0.2, 0.3, 0.5, 0.8, 1, 2]]] as const), V = r.pick(volts), mm = r.pick(gaps), m = mm / 1000, E = V / m;
        if (kind < 6) return {
          question: `${place} are ${num(mm)} mm apart, and there are ${num(V)} volts between them. The voltage rises evenly across the gap. How strong is the field there?`,
          right: { value: E, why: `Steepness is rise over distance: ${num(V)} / ${per(m)} = ${num(E)} V/m.` },
          wrong: [
            { value: V / mm, why: "You used the distance in millimeters, but the field is in volts per meter.", mistake: "powers-of-ten", work: [`${num(V)} / ${per(mm)} = ${num(V / mm)}`] },
            { value: V * m, why: "You multiplied. But in a thinner gap the same voltage has to rise faster, so the field gets stronger.", mistake: "upside-down", work: [`${num(V)} × ${num(m)} = ${num(V * m)}`] },
            { value: V, why: "That's the voltage. The field tells you how fast it changes along the way.", mistake: "high-means-strong", work: [`${num(V)} volts, so ${num(V)} V/m`] },
          ],
          typed: { unit: "V/m", hint: `${num(mm)} mm is ${num(m)} m. Steepness is rise over distance.` },
          solution: [`The voltage changes by ${num(V)} V over ${num(mm)} mm, which is ${num(m)} m.`, `The field is how much it changes in each meter: ${num(V)} / ${per(m)} = ${num(E)} V/m.`],
          sense: `Air sparks at about 3 million volts per meter. ${E > 2.9e6 ? "So there can't be any air in that tube, and it really is pumped empty." : `This is ${E > 3e5 ? "not very far below" : "far below"} that.`}`,
          proof: () => solve((f) => { let v = 0; for (let i = 0; i < 100; i++) v += (f * m) / 100; return v - V; }, 0, 1e8),
        };
        const d = r.pick([1, 1.5, 2, 3, 4, 5, 6, 8, 10]), air = r.pick([2, 2.5, 3]), kV = air * d, who = r.pick(PEOPLE), at = r.pick(["a door handle", "a car door", "a metal railing", "a metal faucet", "a light switch"]);
        return {
          question: `${who} walks across a carpet and reaches for ${at}. A spark jumps when the finger is ${num(d)} mm away. In this air, sparks start at ${num(air)} million V/m. How many thousand volts were there between ${who} and ${at.replace(/^an? /, "the ")}?`,
          right: { value: kV, why: `${num(air)} × 10⁶ volts per meter, over ${num(d / 1000)} m, is ${num(kV * 1000)} V.` },
          wrong: [
            { value: air * d * 1000, why: "You used the gap in millimeters, but the field is given in volts per meter.", mistake: "powers-of-ten", work: [`${num(air)} × 10⁶ × ${num(d)} = ${num(air * d * 1e6)} V`] },
            { value: (air * 1e6) / (d / 1000) / 1000, why: "You divided. The field tells you how many volts there are in each meter, so multiply by the meters.", mistake: "upside-down", work: [`${num(air)} × 10⁶ / ${per(d / 1000)} = ${num((air * 1e6) / (d / 1000))}`] },
            { value: air * 1000, why: "That's the voltage across a whole meter of air. The gap was much shorter.", mistake: "stopped-early", work: [`${num(air)} × 10⁶ volts`] },
          ],
          typed: { unit: "kV", hint: "The field tells you how many volts there are for each meter. How many meters is the gap?" },
          solution: [`The gap is ${num(d)} mm, or ${num(d / 1000)} m.`, `Each meter would take ${num(air)} × 10⁶ volts, so this gap takes ${num(air)} × 10⁶ × ${num(d / 1000)} = ${num(kV * 1000)} V, or ${num(kV)} thousand volts.`],
          sense: "You can easily reach thousands of volts on a dry winter day. It hurts so little because hardly any charge moves.",
          proof: () => { let v = 0; for (let i = 0; i < 1000; i++) v += (air * 1e6 * d * 1e-3) / 1000; return v / 1000; },
        };
      }
      if (level === 2) {
        if (r.chance(0.55)) {
          const x1 = r.int(1, 12), gap = r.pick([1, 2, 3, 4, 5]), x2 = x1 + gap, step = 5 * r.pick([-12, -8, -6, -4, -3, -2, -1, 1, 2, 3, 4, 6, 8, 12]), v1 = 10 * r.int(-15, 40), v2 = v1 + step * gap, E = -step * 100;
          if (v1 === 0 || v2 === 0 || v1 === v2) return null;
          const par = (n: number) => (n < 0 ? `(${num(n)})` : num(n)), alone = round((v2 / x2) * 100, 4);
          return {
            question: `Along a ruler near some charges the voltage changes evenly. At the ${x1} cm mark it's ${num(v1)} V, and at the ${x2} cm mark it's ${num(v2)} V. What is the field along the ruler, with plus toward the larger marks?`,
            right: { text: `${num(E)} V/m`, value: E, why: `The voltage ${step > 0 ? "rises" : "falls"} by ${Math.abs(step * gap)} V in ${num(gap / 100)} m, a slope of ${num(step * 100)} V/m. The field is minus the slope, so it points toward the lower voltage.` },
            wrong: [
              { text: `${num(-E)} V/m`, value: -E, why: `That's the slope of the voltage. A plus charge is pushed ${step > 0 ? "back toward the smaller marks" : "toward the larger marks"}, where the voltage is lower.`, mistake: "sign-dropped", work: [`(${num(v2)} − ${par(v1)}) / ${per(gap / 100)} = ${num(-E)}`] },
              { text: `${num(E / 100)} V/m`, value: E / 100, why: "You used the distance in centimeters, which gives volts per centimeter.", mistake: "powers-of-ten", work: [`−(${num(v2)} − ${par(v1)}) / ${gap} = ${num(E / 100)}`] },
              { text: `${num(alone)} V/m`, value: alone, why: "You divided one reading by its mark. It doesn't matter how high the voltage is, only how much it changes along the way.", mistake: "high-means-strong", work: [`${num(v2)} / ${per(x2 / 100)} = ${num(alone)}`] },
            ],
            solution: [
              `The two marks are ${cm(gap)} apart, or ${num(gap / 100)} m. The voltage changes by ${num(v2)} − ${par(v1)} = ${num(step * gap)} V.`,
              `The slope is ${num(step * gap)} / ${per(gap / 100)} = ${num(step * 100)} V/m.`,
              `The field pushes a plus charge downhill, so E is minus the slope: ${num(E)} V/m. It points toward the ${E > 0 ? "larger" : "smaller"} marks.`,
            ],
            sense: `Add 1,000 V to both readings and nothing changes, because only the difference counts.`,
            // Another way: which steady push makes one coulomb pay just the difference on its way?
            proof: () => solve((f) => { let v = v1; for (let i = 0; i < 100; i++) v -= (f * gap) / 1e4; return v2 - v; }, -1e5, 1e5),
          };
        }
        const [thing, charges] = r.pick([["A charged bead", [1, 2, 3, 4, 5]], ["A charged foil ball", [5, 8, 10, 12, 15, 20]], ["A charged ping-pong ball", [10, 20, 30, 40, 50]], ["A charged scrap of paper", [0.2, 0.4, 0.5, 0.8]]] as const), q = r.pick(charges), kV = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), d = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), E = (kV * 1000) / (d / 100), F = q * 1e-9 * E, uN = F * 1e6;
        if (E > 3e5) return null;
        return {
          question: `${thing} with ${bil(q)} is between two large metal plates. They're ${cm(d)} apart, with ${num(kV * 1000)} volts between them. How hard is it pushed, in millionths of a newton?`,
          right: { value: uN, why: `The field is ${num(kV * 1000)} / ${per(d / 100)} = ${num(E)} V/m, and F = q E = ${nano(q)} × ${num(E)} = ${num(F)} N.` },
          wrong: [
            { value: q * kV, why: "You multiplied charge and voltage. That's the energy for the whole trip across, in joules. Divide by the distance to get the push.", mistake: "stopped-early", work: [`${nano(q)} × ${num(kV * 1000)} = ${num(q * kV * 1e-6)} J`] },
            { value: uN / 100, why: `You used the ${cm(d)} as if it were meters.`, mistake: "powers-of-ten", work: [`${num(kV * 1000)} / ${d} = ${num((kV * 1000) / d)}`, `${nano(q)} × ${num((kV * 1000) / d)} = ${num(F / 100)} N`] },
            { value: q * kV * (d / 100), why: "You multiplied by the distance. But the closer the plates are, the stronger the field between them.", mistake: "upside-down", work: [`${num(kV * 1000)} × ${num(d / 100)} = ${num(kV * 10 * d)}`, `${nano(q)} × ${num(kV * 10 * d)} = ${num(q * kV * (d / 100) * 1e-6)}`] },
          ],
          typed: { unit: "µN", hint: "Find the field first, the voltage divided by the distance in meters. Then the push is charge times field." },
          solution: [`The field between the plates is the voltage divided by the distance: ${num(kV * 1000)} / ${per(d / 100)} = ${num(E)} V/m.`, "A volt per meter is the same as a newton per coulomb.", `So the push is ${nano(q)} × ${num(E)} = ${num(F)} N, which is ${amount(uN, "millionth")} of a newton.`],
          sense: "It doesn't matter where between the plates it is, because the slope is the same everywhere there.",
          // Another way: the energy for the whole trip is q V. Which steady push does that work?
          proof: () => solve((f) => { let done = 0; for (let i = 0; i < 100; i++) done += (f * d) / 1e4; return done - carry(q * 1e-9, kV * 1000); }, 0, 1) * 1e6,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [a, b, c] = r.pick(TRIPLES), k = r.pick([10, 20, 50, 100]), Ex = a * k, Ey = b * k, E = c * k, sx = r.pick([1, 2, 4, 5]), sy = r.pick([1, 2, 4, 5]), vx = round((Ex * sx) / 100, 6), vy = round((Ey * sy) / 100, 6), base = r.pick([60, 80, 100, 150, 200, 400]), [w1, w2] = [r.pick(["higher", "lower"]), r.pick(["higher", "lower"])];
        const other = Math.hypot(vx, vy);
        return {
          question: `At one spot the voltage is ${base} V. If you go ${cm(sx)} east, it's ${num(vx)} V ${w1}. If you go ${cm(sy)} north instead, it's ${num(vy)} V ${w2}. It doesn't change going up, and all the slopes are even here. How strong is the field at this spot?`,
          right: { value: E, why: `The slopes are ${num(Ex)} V/m to the east and ${num(Ey)} V/m to the north. They're at a right angle, so √(${num(Ex)}² + ${num(Ey)}²) = ${num(E)} V/m.` },
          wrong: [
            { value: Ex + Ey, why: "You added the two slopes. They belong to two directions at a right angle, so combine them with Pythagoras.", mistake: "arrows-as-numbers", work: [`${num(Ex)} + ${num(Ey)} = ${num(Ex + Ey)}`] },
            ...(sx === sy ? [{ value: E / 100, why: "You used centimeters, which gives volts per centimeter.", mistake: "powers-of-ten", work: [`√(${num(Ex / 100)}² + ${num(Ey / 100)}²) = ${num(E / 100)}`] }] : [{ value: other * 100, why: "You combined the two changes in voltage before dividing. But they belong to steps of different lengths, so find each slope first.", mistake: "upside-down", work: [`√(${num(vx)}² + ${num(vy)}²) = ${num(other)} V`, `${num(other)} / 0.01 = ${num(other * 100)}`] }]),
            { value: Math.max(Ex, Ey), why: "That's only the steeper of the two directions. The steepest way of all lies between them.", mistake: "part-left-out", work: [`The larger slope: ${num(Math.max(Ex, Ey))}`] },
            { value: base / 0.01, why: "It doesn't matter how high the voltage is at the spot, only how it changes around it.", mistake: "high-means-strong", work: [`${base} / 0.01 = ${num(base * 100)}`] },
          ],
          typed: { unit: "V/m", hint: "Find the slope along each direction, in volts per meter. Then add two arrows at a right angle." },
          solution: [
            `To the east: ${num(vx)} V in ${num(sx / 100)} m, a slope of ${num(Ex)} V/m.`,
            `To the north: ${num(vy)} V in ${num(sy / 100)} m, a slope of ${num(Ey)} V/m.`,
            "These are the sizes of the two parts of the arrow E, and they're at a right angle.",
            `E = √(${num(Ex)}² + ${num(Ey)}²) = ${num(E)} V/m.`,
            `It points toward lower voltage, so to the ${w1 === "lower" ? "east" : "west"} and to the ${w2 === "lower" ? "north" : "south"}.`,
          ],
          sense: `You didn't need the ${base} V at the spot itself. With 1,000 V more everywhere the field would be the same.`,
          // Another way: try all directions around the spot and take the steepest one.
          proof: () => { let most = 0; for (let i = 0; i < 7200; i++) { const t = (i * Math.PI) / 3600; most = Math.max(most, Ex * Math.cos(t) + Ey * Math.sin(t)); } return most; },
        };
      }
      if (kind === 1) {
        const a = r.pick([-50, -40, -20, -10, 10, 20, 25, 40, 50, 100]), b = r.pick([-30, -20, -10, 0, 0, 10, 20, 40, 60]), c = r.pick([0, 0, 20, 100]), x = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 1, 1.5, 2]), E = -(2 * a * x + b), phi = a * x * x + b * x + c, word = `${num(a)} x²${b ? ` ${b < 0 ? "−" : "+"} ${num(Math.abs(b))} x` : ""}${c ? ` + ${c}` : ""}`;
        if (Math.abs(E) < 2 || Math.abs(phi) < 0.01) return null;
        return {
          question: `Along a line the potential follows φ = ${word}, in volts, with x in meters. What is the field along the line at x = ${num(x)} m? Plus means toward larger x.`,
          right: { text: `${num(E)} V/m`, value: E, why: `The slope of ${word} is ${num(2 * a)} x${b ? ` ${b < 0 ? "−" : "+"} ${num(Math.abs(b))}` : ""}. At x = ${num(x)} that is ${num(-E)}, and the field is minus the slope.` },
          wrong: [
            { text: `${num(-E)} V/m`, value: -E, why: "That's the slope of the potential. The field points downhill, so it's minus the slope.", mistake: "sign-dropped", work: [`${num(2 * a)} × ${num(x)}${b ? ` ${b < 0 ? "−" : "+"} ${num(Math.abs(b))}` : ""} = ${num(-E)}`] },
            { text: `${num(phi)} V/m`, value: phi, why: "That's the potential itself at this place, in volts. The field is how fast it changes there.", mistake: "high-means-strong", work: [`φ(${num(x)}) = ${num(phi)}`] },
            { text: `${num(-phi / x)} V/m`, value: -phi / x, why: "You divided the potential by x. That gives the slope only if φ grows evenly from zero.", mistake: "grows-evenly", work: [`−${phi < 0 ? `(${num(phi)})` : num(phi)} / ${per(x)} = ${num(-phi / x)}`] },
          ],
          solution: [
            "The field is minus the slope of the potential at that place.",
            `The slope of x² is 2 x${b ? ", and the slope of x is 1" : ""}${c ? ". A constant has no slope" : ""}. So the slope of φ is ${num(2 * a)} x${b ? ` ${b < 0 ? "−" : "+"} ${num(Math.abs(b))}` : ""}.`,
            `At x = ${num(x)}: ${num(2 * a)} × ${num(x)}${b ? ` ${b < 0 ? "−" : "+"} ${num(Math.abs(b))}` : ""} = ${num(-E)} V/m.`,
            `So E = ${num(E)} V/m. It pushes a plus charge toward ${E > 0 ? "larger" : "smaller"} x.`,
          ],
          sense: `Take a small step ${E > 0 ? "forward" : "back"} and work out φ again. It's lower there, as it should be in the direction of the field.`,
          proof: () => { const f = (s: number) => a * s * s + b * s + c, h = 1e-3; return (f(x - h) - f(x + h)) / (2 * h); },
        };
      }
      const n = r.int(2, 9), m = r.pick([1, 1.5, 2, 2.5, 3, 4, 5, 6]), d = r.pick([5, 6, 8, 10, 12, 15]), W = m * 1e-15 * g, exact = (W * d * 1e-3) / (n * e), V = Math.round(exact), found = (W * d * 1e-3) / (e * V);
      if (V < 60 || Math.abs(found - n) > 0.004 * n || V / d > 2500) return null;
      return {
        question: `A tiny drop of oil with a mass of ${num(m)} × 10⁻¹⁵ kg hangs still between two level metal plates ${d} mm apart, with ${num(V)} volts between them. How many extra electrons does the drop have? The charge of one electron has a size of 1.6 × 10⁻¹⁹ C.`,
        right: { value: n, why: `The pull of the field equals the weight: q V / d = m g. So q = m g d / V = ${num(found * e)} C, and that is ${n} electrons.` },
        wrong: [
          { value: found / g, why: "You used the mass instead of the weight. The field has to hold up m g, in newtons.", mistake: "part-left-out", work: [`q = m d / V = ${num((found * e) / g)} C`, `${num((found * e) / g)} / (1.6 × 10⁻¹⁹) = ${num(found / g)}`] },
          { value: found * 1000, why: `You used the ${d} mm as if the plates were ${d} meters apart.`, mistake: "powers-of-ten", work: [`q = ${num(W)} × ${d} / ${per(V)} = ${num(found * e * 1000)} C`, `${num(found * e * 1000)} / (1.6 × 10⁻¹⁹) = ${num(found * 1000)}`] },
          { value: W / (e * V), why: "You used q V for the pull, but that's an energy. The pull is q times the field, and the field is V / d.", mistake: "stopped-early", work: [`q = m g / V = ${num(W / V)} C`, `${num(W / V)} / (1.6 × 10⁻¹⁹) = ${num(W / V / e)}`] },
        ],
        typed: { unit: "electrons", hint: "The drop hangs still, so q E = m g, with E = V / d. Find q, then see how many electrons that is." },
        solution: [
          `The drop hangs still, so the upward pull equals its weight: ${num(m)} × 10⁻¹⁵ × 9.8 = ${num(W)} N.`,
          `The field between the plates is ${num(V)} / ${per(d / 1000)} = ${num(V / (d / 1000))} V/m.`,
          `From q E = m g we get q = ${num(W)} / ${per(V / (d / 1000))} = ${num(found * e)} C.`,
          `One electron has 1.6 × 10⁻¹⁹ C, so there are ${num(found * e)} / (1.6 × 10⁻¹⁹) = ${n} of them.`,
        ],
        sense: "The answer has to come out as a whole number, or something went wrong. That's how Robert Millikan found the charge of one electron, around 1910.",
        // Another way: put electrons on the drop one by one until it no longer sinks.
        proof: () => { let count = 0; while (count * e * (V / (d / 1000)) < W * 0.99) count++; return count; },
      };
    },
  },
  {
    id: "count-inside", name: "Flux counts only what's inside",
    spot: "There's a closed surface around some charges, a number of field lines, or a ball of charge that looks the same from all sides.",
    teach: [
      "Put a guard at every door of a large building. Each one counts +1 for a person going out and −1 for a person coming in, and once everyone has gone home you add up all the lists. People who just walked through came in one door and left by another, so they add nothing. The total is the number of people who were inside from the start.",
      "A closed surface does the same with the field. A charge outside sends its arrows in on one side and out on the other, so it adds nothing. A charge inside sends out everything it has, q / ε₀, wherever it sits and however big the surface is. For a minus charge the flux goes in instead of out.",
      "This becomes a real tool when the charge looks the same from every side. Draw an imaginary globe around the center, with radius r. The field must be equally strong all over it, so the flux is E × 4π r². Set that equal to the charge inside over ε₀, and you get E = k × (charge inside) / r². Charge farther out than r doesn't count, however much there is.",
    ],
    see: {
      demo: { widget: "chargemap" },
      guess: "Choose the two plus charges. Set the ball to 0.5 right, the height to the middle and the radius to 0.4, so that it holds one charge. Now make it larger, up to 1.2. Will the flux grow? Then go to 1.3, and the second charge is inside too.",
      saw: "With one charge inside it stays 1 × q/ε₀, however big the ball is and wherever the charge sits in it. It jumps to 2 the moment the second charge gets in, and it never shows anything in between.",
    },
    plan: [
      "Draw the closed surface, or imagine one that fits the question.",
      "Go through the charges, ask whether each one is inside, and cross out the ones that aren't.",
      "Add up the charges inside, with their signs, and divide by ε₀. That's the flux.",
      "If you want the field itself, ask if it's equally strong all over the surface. Only then can you divide the flux by the area.",
    ],
    say: {
      ask: "A strong charge sits just outside a closed box and makes a strong field all over it. How can the flux out of the box be zero?",
      points: ["Flux is a total over the whole surface, with signs", "The outside charge's field goes in on the near side and comes out on the far side", "What goes in counts as minus and what comes out as plus", "The two cancel exactly"],
      model: "Flux isn't the field at one place. It's the total over the whole box, and it has signs. The field of a charge outside enters the box on the near side, which counts as minus, and leaves on the other sides, which counts as plus. Nothing gets stuck in the box, so the two are equal. The field on the box is strong, but the total is zero.",
    },
    step: "Gauss's law",
    before: { lesson: "flux-and-circulation", what: "flux as the part of the arrow straight through a surface, times the area, and how it adds up over a box" },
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
            question: `A small charged bead sits at the center of an imaginary ball with a radius of ${cm(first)}. The flux of E out of the ball is ${num(flux)} V·m. What's the flux out of a ${smaller ? "smaller" : "larger"} ball around the same bead, with a radius of ${cm(then)}?`,
            right: { value: flux, why: "The flux depends only on the charge inside, and that's the same for both balls." },
            wrong: smaller
              ? [
                { value: flux / times ** 2, why: `The area really is ${times * times} times smaller. But closer to the charge the field is ${times * times} times stronger, and the two cancel.`, mistake: "bigger-surface-more", work: [`${num(flux)} / ${times}² = ${num(flux / times ** 2)}`] },
                { value: flux * times ** 2, why: `The field really is ${times * times} times stronger closer in. But it goes through ${times * times} times less area.`, mistake: "part-left-out", work: [`${num(flux)} × ${times}² = ${num(flux * times ** 2)}`] },
                { value: flux / times, why: "Flux doesn't depend on the radius at all. Only the charge inside counts.", mistake: "bigger-surface-more", work: [`${num(flux)} / ${times} = ${num(flux / times)}`] },
              ]
              : [
                { value: flux * times ** 2, why: `The area really is ${times * times} times larger. But out there the field is ${times * times} times weaker, and the two cancel.`, mistake: "bigger-surface-more", work: [`${num(flux)} × ${times}² = ${num(flux * times ** 2)}`] },
                { value: flux / times ** 2, why: `The field really is ${times * times} times weaker out there. But it goes through ${times * times} times as much area.`, mistake: "part-left-out", work: [`${num(flux)} / ${times}² = ${num(flux / times ** 2)}`] },
                { value: flux * times, why: "Flux doesn't depend on the radius at all. Only the charge inside counts.", mistake: "bigger-surface-more", work: [`${num(flux)} × ${times} = ${num(flux * times)}`] },
              ],
            typed: { unit: "V·m", hint: "Is there any more or less charge inside the second ball?" },
            solution: ["Flux is the field straight through, times the area, added up over the whole ball.", `${times} times ${smaller ? "closer, the field is" : "farther out, the field is"} ${times * times} times ${smaller ? "stronger, and the area" : "weaker, and the area"} is ${times * times} times ${smaller ? "smaller" : "larger"}.`, `So the flux is still ${num(flux)} V·m. It depends only on the charge inside.`],
            sense: `You can get the charge from the flux: ε₀ × ${num(flux)} = ${num(E0 * flux)} C.`,
            proof: () => { const q = E0 * flux; return fluxOut([[0.02, 0.01, 0, q]], then / 100); },
          };
        }
        const ins = some(r.int(1, 3)), outs = some(r.int(1, 2)), net = ins.reduce((a, b) => a + b), every = net + outs.reduce((a, b) => a + b), flux = (net * 1e-9) / E0, plain = ins.reduce((a, b) => a + Math.abs(b), 0);
        if (net < 1) return null;
        const show = (n: number) => `${num(n)} × 10⁻⁹ / (8.85 × 10⁻¹²) = ${num((n * 1e-9) / E0)}`;
        return {
          question: `${bag} holds ${ins.length === 1 ? "a small bead" : `${["", "", "two", "three"][ins.length]} small beads`} with ${list(ins)} billionths of a coulomb. Just outside ${outs.length === 1 ? "lies another bead" : "lie two more beads"} with ${list(outs)} billionths. What's the total flux of E out of the ${it}? Use ε₀ = 8.85 × 10⁻¹².`,
          right: { value: flux, why: `Only what is inside counts: ${total(ins)}${ins.length > 1 ? ` = ${num(net)}` : ""} ${net === 1 ? "billionth" : "billionths"}. ${show(net)} V·m.` },
          wrong: [
            { value: (every * 1e-9) / E0, why: `You counted what's outside too. Its field goes in on one side and out on the other, so it adds nothing to the total.`, mistake: "outside-counts", work: [`${total([...ins, ...outs])} = ${num(every)}`, show(every)] },
            ...(plain !== net ? [{ value: (plain * 1e-9) / E0, why: "You counted minus charge as plus. Its field goes in, so it takes flux away.", mistake: "sign-dropped", work: [`${ins.map((x) => num(Math.abs(x))).join(" + ")} = ${num(plain)}`, show(plain)] }] : []),
            { value: net, why: `That's the charge inside, in billionths of a coulomb. To get the flux, divide it by ε₀.`, mistake: "stopped-early", work: [`${total(ins)}${ins.length > 1 ? ` = ${num(net)}` : ""}`] },
          ].filter((w) => w.value !== 0),
          typed: { unit: "V·m", hint: "Which charges count? Add those with their signs, then divide by ε₀." },
          solution: [`Sort them first. Inside there ${ins.length === 1 ? "is" : "are"} ${list(ins)}. The rest is outside and doesn't count.`, `The charge inside is ${total(ins)}${ins.length > 1 ? ` = ${num(net)}` : ""} ${net === 1 ? "billionth" : "billionths"} of a coulomb.`, `Divided by ε₀: ${show(net)} V·m.`],
          sense: "The charge outside does change the field everywhere on the surface, but the total stays the same.",
          proof: () => fluxOut(placed(ins, outs), 1),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [shape, n] = r.pick([["cube", 6], ["die with 8 equal faces", 8], ["die with 12 equal faces", 12], ["die with 20 equal faces", 20], ["pyramid with 4 equal faces", 4]] as const), q = r.int(1, 30), all = (q * 1e-9) / E0, one = all / n;
          return {
            question: `A small ball with ${bil(q)} sits exactly in the middle of a closed, hollow ${shape}. How large is the flux of E through one of the ${n} faces? Use ε₀ = 8.85 × 10⁻¹².`,
            right: { value: one, why: `All faces together get ${nano(q)} / (8.85 × 10⁻¹²) = ${num(all, 4)} V·m. They're all alike, so each gets 1/${n} of it.` },
            wrong: [
              { value: all, why: `That's the flux through all ${n} faces together. One face gets only its share.`, mistake: "stopped-early", work: [`${nano(q)} / (8.85 × 10⁻¹²) = ${num(all, 4)}`] },
              { value: q / n, why: "That's the share of the charge. To get the flux, you still have to divide by ε₀.", mistake: "stopped-early", work: [`${num(q)} / ${n} = ${num(q / n)}`] },
              { value: all * n, why: `You multiplied by the ${n} faces, but the total flux is split among them.`, mistake: "upside-down", work: [`${num(all, 4)} × ${n} = ${num(all * n)}`] },
            ],
            typed: { unit: "V·m", hint: "Find the flux through the whole closed surface first. Then ask if any face is different from the others." },
            solution: [`The surface is closed and has the charge inside, so the total flux is q / ε₀ = ${nano(q)} / (8.85 × 10⁻¹²) = ${num(all, 4)} V·m.`, `Seen from the middle, all ${n} faces look alike, so none can get more than another.`, `Each gets ${num(all, 4)} / ${n} = ${num(one)} V·m.`],
            sense: "The field isn't the same all over a face. It's stronger in the middle than at the corners. But because the faces are all alike, we can still find the share easily.",
            proof: () => faceShare(n) * all,
          };
        }
        if (kind === 1) {
          const a = r.int(2, 9), b = r.int(1, 8), per = r.pick([2, 3, 4, 5, 6, 8]), away = (a - b) * per;
          if (b >= a) return null;
          return {
            question: `One small ball has a charge of +${a} units, and another one nearby has −${b} ${b === 1 ? "unit" : "units"}. Nothing else is around. You draw ${a * per} field lines leaving the first ball. How many of them go off to infinity?`,
            right: { value: away, why: `${a * per} lines for ${a} units is ${per} for each unit. So ${b * per} end on the minus ball, and ${a * per} − ${b * per} = ${away} go off to infinity.` },
            wrong: [
              { value: a * per, why: "You left out the minus ball. Some of the lines end on it.", mistake: "part-left-out", work: [`All ${a * per} lines leave.`] },
              { value: (a + b) * per, why: "You added the lines of the two balls. But lines end on the minus ball. They don't start there.", mistake: "sign-dropped", work: [`${a * per} + ${b * per} = ${(a + b) * per}`] },
              { value: b * per, why: "Those are the lines that end on the minus ball.", mistake: "stopped-early", work: [`${b} × ${per} = ${b * per}`] },
              { value: a - b, why: `That's the charge left over, in units. You drew ${per} lines for each unit.`, mistake: "stopped-early", work: [`${a} − ${b} = ${a - b}`] },
            ],
            typed: { unit: "lines", hint: "The number of lines goes with the charge. How many lines did you draw for one unit?" },
            solution: [`${a * per} lines for ${a} units is ${per} lines for each unit.`, `Lines end on minus charge. ${b} ${b === 1 ? "unit takes" : "units take"} ${b} × ${per} = ${b * per} lines.`, `The rest, ${a * per} − ${b * per} = ${away} lines, go off to infinity.`],
            sense: `Far away the pair looks like a single charge of +${a - b}, which has ${a - b} × ${per} = ${away} lines.`,
            // Another way: count the flux with the fields themselves, through a ball around both charges.
            proof: () => { const one = fluxOut([[0.1, 0, 0, 1e-9]], 1), out = fluxOut([[0.3, 0, 0, a * 1e-9], [-0.3, 0, 0, -b * 1e-9]], 1); return Math.round((out / one) * per * 1e4) / 1e4; },
          };
        }
        const R = r.pick([5, 8, 10, 12, 15, 20, 25]), gap = r.pick([5, 10, 15, 20, 25, 30, 40]), d = (R + gap) / 100, q = r.int(2, 40) * (R > 10 ? 10 : 5), E = round((9 * q) / (d * d), 3), Q = round((E * d * d) / 9), name = r.pick(["A metal ball", "A round metal dome", "A hollow glass ball with charge all over its surface", "An evenly charged ball of foam"]);
        if ((9 * q) / (R / 100) ** 2 > 2.5e6) return null;
        return {
          question: `${name} has a radius of ${cm(R)}. You measure the field ${cm(gap)} from its surface and find ${num(E)} V/m, pointing straight away from it. How many billionths of a coulomb does the ball carry? Use k = 9 × 10⁹.`,
          right: { value: Q, why: `From outside it acts like a point at its center, ${R} + ${gap} = ${cm(R + gap)} away. Q = E r² / k = ${num(E)} × ${num(d)}² / (9 × 10⁹) = ${num(Q * 1e-9)} C.` },
          wrong: [
            { value: (E * (gap / 100) ** 2) / 9, why: `You measured from the surface. The ball acts as if all its charge were at its center, which is ${cm(R)} farther away.`, mistake: "part-left-out", work: [`${num(E)} × ${num(gap / 100)}² / (9 × 10⁹) = ${num(((E * (gap / 100) ** 2) / 9) * 1e-9)} C`] },
            { value: (E * d) / 9, why: "You used the distance once. That belongs to the potential, and the field has it squared.", mistake: "field-or-potential", work: [`${num(E)} × ${num(d)} / (9 × 10⁹) = ${num(((E * d) / 9) * 1e-9)} C`] },
            { value: Q * 1e4, why: `The ${R + gap} centimeters went straight into the formula, but k is made for meters.`, mistake: "powers-of-ten", work: [`${num(E)} × ${R + gap}² / (9 × 10⁹) = ${num(Q * 1e-5)} C`] },
          ],
          typed: { unit: "nC", hint: "From outside, a round ball acts like a point at its center. How far away is the center?" },
          solution: [
            "Draw an imaginary globe around the ball, through the place where you measure. By symmetry the field is equally strong all over it.",
            `Its radius is measured from the center: ${R} + ${gap} = ${cm(R + gap)}, or ${num(d)} m.`,
            "Gauss's law gives the field of a point charge at the center: E = k Q / r², so Q = E r² / k.",
            `Q = ${num(E)} × ${num(d)}² / (9 × 10⁹) = ${num(Q * 1e-9)} C, or ${amount(Q, "billionth")}.`,
          ],
          sense: "It doesn't matter if the charge is on the surface or all through the ball, as long as it's the same in every direction.",
          proof: () => solve((c) => shellPush(c * 1e-9, R / 100, d) - E, 0, 1e5),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const low = r.pick([90, 100, 110, 120, 130, 150]), [height, highs] = r.pick([[500, [60, 70, 80]], [1000, [40, 45, 50]], [1500, [30, 35, 40]], [2000, [20, 25, 30]]] as const), high = r.pick(highs), side = r.pick([10, 20, 50, 100, 200]), A = side * side, Q = E0 * A * (low - high) * 1e9;
        return {
          question: `On a clear day the electric field in the air points straight down. At the ground it's ${low} V/m, and ${num(height)} m higher up it's only ${high} V/m. Imagine a tall box of air between those two heights, with a base of ${side} m by ${side} m. How much charge is in it, in billionths of a coulomb? Use ε₀ = 8.85 × 10⁻¹².`,
          right: { value: Q, why: `${high} V/m go in through the top and ${low} come out through the bottom. The flux out is (${low} − ${high}) × ${num(A)} = ${num((low - high) * A)} V·m, and times ε₀ that's ${num(Q * 1e-9)} C.` },
          wrong: [
            { value: E0 * A * (low + high) * 1e9, why: "You counted both as going out. But the field points down, so it goes in at the top, and that counts as minus.", mistake: "sign-dropped", work: [`(${low} + ${high}) × ${num(A)} = ${num((low + high) * A)}`, `× 8.85 × 10⁻¹² = ${num(E0 * A * (low + high))} C`] },
            { value: E0 * A * low * 1e9, why: "You counted only the bottom of the box. There's also flux going in through the top.", mistake: "part-left-out", work: [`${low} × ${num(A)} = ${num(low * A)}`, `× 8.85 × 10⁻¹² = ${num(E0 * A * low)} C`] },
            { value: E0 * (low - high) * 1e9, why: `That's the charge above one square meter of ground. The box has ${num(A)} of them.`, mistake: "stopped-early", work: [`8.85 × 10⁻¹² × ${low - high} = ${num(E0 * (low - high))} C`] },
          ],
          typed: { unit: "nC", hint: "Count the flux through all six sides. Nothing crosses the four side walls. So what goes in at the top, and what comes out at the bottom?" },
          solution: [
            "The field points straight down, so it runs along the four side walls without crossing them. Only the top and the bottom count.",
            `At the top it goes in: −${high} × ${num(A)}. At the bottom it comes out: +${low} × ${num(A)}.`,
            `The flux out of the box is (${low} − ${high}) × ${num(A)} = ${num((low - high) * A)} V·m.`,
            `By Gauss's law the charge inside is ε₀ times that: 8.85 × 10⁻¹² × ${num((low - high) * A)} = ${num(Q * 1e-9)} C, so ${amount(Q, "billionth")}.`,
          ],
          sense: "The answer is positive, and that's right: the air near the ground really does hold a little plus charge, while the ground itself is minus. You don't need the height of the box, because the fields at its two ends tell you everything.",
          // Another way: cut the air into thin flat sheets of charge. Each one pushes down on what is below it and up on what is above it.
          proof: () => solve((q) => { let [above, below] = [0, 0]; for (let i = 0; i < 100; i++) { const s = (q * 1e-9) / A / 100 / (2 * E0); above -= s; below += s; } return below - above - (low - high); }, 0, 1e9),
        };
      }
      if (kind === 1) {
        const R = r.pick([6, 8, 10, 12, 15, 20]), share = r.pick([0.25, 1 / 3, 0.4, 0.5, 0.6, 2 / 3, 0.75]), rr = round(R * share, 5), q = r.pick([5, 8, 10, 12, 15, 20, 25, 30, 40, 50]), inside = q * share ** 3, E = (9 * inside) / (rr / 100) ** 2;
        if (!Number.isInteger(rr * 2) || (9 * q) / (R / 100) ** 2 > 2.5e6) return null;
        // Light stuff, mostly air: in solid plastic or glass the material itself would weaken the field.
        const what = r.pick(["A ball of light foam", "A ball of loose cotton", "A round cloud of charged dust"]);
        return {
          question: `${what} with a radius of ${cm(R)} is filled evenly with ${bil(q)}. How strong is the field inside it, ${cm(rr)} from the center? Use k = 9 × 10⁹.`,
          right: { value: E, why: `Only the charge within ${cm(rr)} of the center counts, (${num(rr)}/${R})³ × ${num(q)} = ${amount(inside, "billionth")}. Then 9 × ${num(inside)} / ${per(rr / 100)}² = ${num(E)} V/m.` },
          wrong: [
              { value: (9 * q) / (rr / 100) ** 2, why: `You counted all the charge. But most of it is farther out than ${cm(rr)}, and those layers don't count here.`, mistake: "outside-counts", work: [`9 × ${num(q)} / ${per(rr / 100)}² = ${num((9 * q) / (rr / 100) ** 2)}`] },
              { value: (9 * q) / (R / 100) ** 2, why: "That's the field at the surface of the ball. Inside, it's weaker.", mistake: "stopped-early", work: [`9 × ${num(q)} / ${per(R / 100)}² = ${num((9 * q) / (R / 100) ** 2)}`] },
              { value: (9 * q * share) / (rr / 100) ** 2, why: "You let the charge inside grow in step with the radius. It fills a volume, so it goes as the cube of the radius.", mistake: "grows-evenly", work: [`${num(q)} × ${num(rr)} / ${R} = ${num(q * share)}`, `9 × ${num(q * share)} / ${per(rr / 100)}² = ${num((9 * q * share) / (rr / 100) ** 2)}`] },
          ],
          typed: { unit: "V/m", hint: `Draw an imaginary globe with a radius of ${cm(rr)} around the center. How much charge is inside it?` },
          solution: [
              `Draw an imaginary globe with a radius of ${cm(rr)} around the center. By symmetry the field is the same all over it, so Gauss's law gives E = k × (charge inside) / r².`,
              `The charge inside goes with the volume: (${num(rr)} / ${R})³ × ${num(q)} = ${amount(inside, "billionth")} of a coulomb. The layers farther out add nothing.`,
              `E = 9 × 10⁹ × ${nano(inside)} / ${per(rr / 100)}² = ${num(E)} V/m.`,
          ],
          sense: `At the surface it's ${num((9 * q) / (R / 100) ** 2)} V/m. Inside, the field grows evenly from zero at the center, so here it has to be ${num(share)} times that.`,
          // Another way: cut the ball into thin flat slices and add up their pushes.
          proof: () => ballPush(q * 1e-9, R / 100, rr / 100),
        };
      }
      const R = r.pick([10, 15, 20, 25, 30]), core = r.pick([-8, -6, -5, -4, -3, 3, 4, 5, 6, 8, 10, 12]), skin = r.pick([-15, -12, -10, -8, -6, 6, 8, 10, 12, 15, 20]), between = r.chance(0.5), r1 = between ? r.pick([5, 8, 10, 12, 15]) : r.pick([20, 30, 40, 45, 50, 60]), all = core + skin, count = between ? core : all, E = (9 * Math.abs(count)) / (r1 / 100) ** 2;
      if (all === 0 || (between ? r1 > R * 0.8 : r1 < R * 1.3)) return null;
      return {
        question: `A hollow plastic ball with a radius of ${cm(R)} has ${amount(skin, "billionth", signed)} of a coulomb spread evenly over its surface. A small bead with ${amount(core, "billionth", signed)} hangs at its center. How strong is the field ${cm(r1)} from the center? Use k = 9 × 10⁹, and give only the size.`,
        right: { value: E, why: `${between ? "This place is inside the hollow ball, so the charge on its surface doesn't count, only the bead" : `This place is outside both, so both count: ${total([core, skin])} = ${num(all)}`}. 9 × ${num(Math.abs(count))} / ${per(r1 / 100)}² = ${num(E)} V/m.` },
        wrong: [
          between
            ? { value: (9 * Math.abs(all)) / (r1 / 100) ** 2, why: `You counted the charge on the surface too. It's farther out than ${cm(r1)}, and inside an evenly charged hollow ball its pushes cancel.`, mistake: "outside-counts", work: [`${total([core, skin])} = ${num(all)}`, `9 × ${num(Math.abs(all))} / ${per(r1 / 100)}² = ${num((9 * Math.abs(all)) / (r1 / 100) ** 2)}`] }
            : { value: (9 * Math.abs(core)) / (r1 / 100) ** 2, why: "You counted only the bead. From outside, the charge on the surface counts too, as if it were at the center.", mistake: "part-left-out", work: [`9 × ${num(Math.abs(core))} / ${per(r1 / 100)}² = ${num((9 * Math.abs(core)) / (r1 / 100) ** 2)}`] },
          { value: (9 * Math.abs(skin)) / (r1 / 100) ** 2, why: between ? "You used the charge on the surface. Inside the hollow ball that makes no field at all." : "You counted only the charge on the surface. The bead at the center adds its field too.", mistake: between ? "outside-counts" : "part-left-out", work: [`9 × ${num(Math.abs(skin))} / ${per(r1 / 100)}² = ${num((9 * Math.abs(skin)) / (r1 / 100) ** 2)}`] },
          ...(core * skin < 0 && !between ? [{ value: (9 * (Math.abs(core) + Math.abs(skin))) / (r1 / 100) ** 2, why: "One of the charges is minus, so the two work against each other out here.", mistake: "sign-dropped", work: [`${num(Math.abs(core))} + ${num(Math.abs(skin))} = ${num(Math.abs(core) + Math.abs(skin))}`, `9 × ${num(Math.abs(core) + Math.abs(skin))} / ${num(r1 / 100)}² = ${num((9 * (Math.abs(core) + Math.abs(skin))) / (r1 / 100) ** 2)}`] }] : []),
          { value: (9 * Math.abs(count)) / (r1 / 100), why: "You divided by the distance once, which gives volts. The field needs the square.", mistake: "field-or-potential", work: [`9 × ${num(Math.abs(count))} / ${per(r1 / 100)} = ${num((9 * Math.abs(count)) / (r1 / 100))}`] },
        ],
        typed: { unit: "V/m", hint: `Draw an imaginary globe with a radius of ${cm(r1)} around the center. Which of the two charges are inside it?` },
        solution: [
          `Everything looks the same from all sides, so draw an imaginary globe with a radius of ${cm(r1)} around the center. The field is equally strong all over it.`,
          between ? `The surface of the hollow ball is ${cm(R)} out, so its charge is outside this globe and doesn't count. Only the bead with ${signed(core)} is inside.` : `The bead and the charged surface at ${cm(R)} are both inside this globe. Together: ${total([core, skin])} = ${amount(all, "billionth")}.`,
          `E = k × (charge inside) / r² = 9 × 10⁹ × ${nano(Math.abs(count))} / ${per(r1 / 100)}² = ${num(E)} V/m.`,
          `It points ${count > 0 ? "straight out, because the charge inside is plus" : "straight in, because the charge inside is minus"}.`,
        ],
        sense: `The field jumps as you cross the surface, because that's where the ${amount(skin, "billionth", signed)} start to count.`,
        proof: () => Math.abs(slope((x) => climb(core * 1e-9, x), r1 / 100, r1 * 1e-5) * -1 + shellPush(skin * 1e-9, R / 100, r1 / 100)),
      };
    },
  },
  {
    id: "no-circles", name: "The route doesn't matter", concept: true,
    spot: "The question is about different routes between two places, a round trip, or a strange-looking drawing of a field: could charges at rest make it?",
    teach: [
      "Let's try to build a machine that cheats. Suppose going from A to B costs 5 joules by the left route and 8 by the right route. Then go there on the left and come back on the right. You pay 5 and get 8 back, so you gain 3 joules on every lap, forever, from charges that just sit there and never get used up. Nobody has ever found anything like that.",
      "So every route between two places costs the same, and a trip that ends where it began costs nothing at all. That's what lets us give each place a single number, its potential. If the route mattered, one place would need many numbers.",
      "This rules out many fields at a glance: lines that close into rings, arrows that all point the same way but are longer on one side, or a strong field that stops at a sharp edge with its arrows running along the edge. In each case you can find a small loop where a charge gains more on one side than it pays on the other.",
      "One warning, though. All this is for charges at rest. Near a changing magnet the field really does go around in rings, and a charge can gain energy on a loop. That's how the generators in power stations work. The energy isn't free, because the engine that turns the magnet has to pay for it.",
    ],
    see: {
      demo: { widget: "chargemap" },
      guess: "The number below the picture is the circulation around the rim of the ball: what the field would do for a charge carried once around. Choose any of the three sets of charges and look for a place where it isn't zero.",
      saw: "There isn't one. With one charge, with a plus and a minus, or with two plus charges it stays at 0, inside and outside, for small and large rims. The flux jumps when a charge gets in, but the circulation never does.",
    },
    plan: [
      "Look at the start and the end of the trip. If they're the same place, the total is zero.",
      "Two routes between the same places cost the same.",
      "If a drawing of a field looks strange, walk a small loop in it and add up the work. Going with the arrows counts as plus, against them as minus, and across them as nothing.",
      "If the sum isn't zero, charges at rest can't make that field.",
      "Ask if anything is changing, like a magnet. Then a loop can gain energy.",
    ],
    say: {
      ask: "Why can the field lines of charges at rest never close into a ring?",
      points: ["Along a line the field always points forward", "A charge carried around the ring would be pushed the whole way", "It would come back to the start with more energy, and nothing is used up", "So charges at rest can't make a field like that"],
      model: "Along a field line the arrows always point forward. If the line closed into a ring, a charge going around it would be pushed the whole way and come back to the start with more energy, even though nothing had been used up. I could repeat that forever. Charges at rest can't give away free energy, so their lines never close.",
    },
    step: "No going around",
    before: { lesson: "conservative-forces", what: "two ways up a hill, and why a round trip costs nothing" },
    make: fromCases({
      1: [
        (r) => {
          const cost = r.pick([3, 4, 6, 8, 12, 20]), [thing, long, tail] = r.pick([["bead", "in a wide curve that's three times as long", "The curve"], ["foil ball", "in a zigzag that's twice as long", "The zigzag"], ["cork ball", "around a chair, five times as far", "The detour"], ["paper ball", "along a spiral, ten times as far", "The spiral"]] as const);
          return {
            question: `Some charged balls are fixed in place in a room. Carrying a charged ${thing} straight from A to B takes ${cost} millionths of a joule. How much does it take to carry it from A to B ${long}? Ignore friction and gravity.`,
            right: [`${cost} millionths of a joule, exactly the same`, "Only the potentials at A and B count, and they're the same for every route."],
            wrong: [["More, because the route is longer", "The longer route has more steps. But some of them go across the push and cost nothing, and if you climb too high, you get that back on the way down.", "longer-road"], ["Less, because the push is weaker along a gentler route", "A gentler route has a weaker push along it, but over a longer distance. The two balance exactly.", "part-left-out"]],
            solution: ["The balls are at rest, so every place in the room has one potential.", "The work is the charge times the difference in potential between A and B.", `${tail} starts at the same A and ends at the same B, so it takes the same ${cost} millionths of a joule.`],
            sense: "It's like carrying a box to the third floor. Whether you take the stairs, a ramp or a ladder, the height is the same.",
            because: "If one route were cheaper, you could go there on it, come back on the other, and gain energy on every lap from charges that never change.",
          };
        },
        (r) => {
          const [path, back] = r.pick([["once around a charged ball in a wide square", "corner"], ["in a figure eight between three charged balls", "spot"], ["out the door, through the garden and back in through the window", "hook on the wall"], ["in an oval around two charged plates", "spot"], ["in a triangle, past a plus charge and a minus charge", "corner"]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} carries a charged bead ${path}, and puts it back on the same ${back}. All other charges are fixed. How much work has the electric field done in total?`,
            right: ["None, because the gains and losses cancel", "The bead ends at the potential where it started. What the field gave on one part of the trip, it took back on another."],
            wrong: [["Some, and more for a longer trip", "The field did push the whole way. But it helped on some parts and held back on others, and over a round trip these cancel.", "longer-road"], ["It depends on whether the other charges are plus or minus", "Changing the signs turns every push around, on every part of the trip. Zero stays zero.", "part-left-out"]],
            solution: ["The work done by the field is the charge times the drop in potential, from start to finish.", "Here the start and the finish are the same place, with the same potential.", "So the drop is zero, and so is the total work, whatever happened along the way."],
            sense: "A hike works the same way. When you're back where you started, the ups and downs add up to nothing.",
            because: "Around a single charge, every bit of the trip outward is matched by a bit inward at the same distance, where the field takes back what it gave. With many charges that's true for each of them.",
          };
        },
        (r) => {
          const d = r.pick([10, 20, 30, 50]), part = r.pick([["halfway around", "half a circle"], ["a quarter of the way around", "a quarter of a circle"], ["all the way around", "a full circle"]] as const);
          return {
            question: `A charged ball is fixed in the middle of a table. You move a small charged bead ${part[0]} it, always ${d} cm away. How much work do you do against the field?`,
            right: ["None, because the push points across your path", "At a fixed distance the push is at a right angle to every step you take. And the potential is the same all along."],
            wrong: [["A lot, because you fight the push the whole way", "The push is there the whole way. But it points straight out or straight in, never along your path, so it costs nothing.", "longer-road"], [`Force times the length of ${part[1]}`, "Force times distance works only if the force points along your path. Here it's at a right angle to it.", "longer-road"]],
            solution: ["The push of a single charge points straight away from it or straight toward it.", "On a circle around the charge, every small step is at a right angle to that.", "A push at a right angle to the path does no work, so the whole trip costs nothing."],
            sense: "In the same way, gravity does no work on a cart rolling on level ground.",
            because: `At ${d} cm the potential is k q / r, with the same r everywhere on the circle. Nothing changes, so there's nothing to pay.`,
          };
        },
      ],
      2: [
        (r) => {
          const [picture, tale] = r.pick([["rings around a point, like ripples in a pond", "rings"], ["closed loops, like a racetrack", "loops"], ["a whirl, like water that circles a drain without getting closer", "whirls"], ["rings around a straight line, like bracelets on an arm", "rings"]] as const);
          return {
            question: `A student draws an electric field whose lines form ${picture}. Can charges at rest make such a field?`,
            right: ["No, because a round trip would gain energy", "The field pushes a charge forward along the whole line, so it comes back to the start with more energy. Charges at rest can't do that."],
            wrong: [["Yes, around a strong enough charge", "The field of a charge at rest points straight away from it or straight toward it. More charge makes it stronger, but never bends it into a ring.", "lines-as-threads"], ["Yes, if many charges are placed in a circle", "Each of them makes a field that doesn't circulate. Add up as many of those as you like, and the sum still doesn't circulate.", "lines-as-threads"]],
            solution: [`Follow one of the ${tale} with a small plus charge. The arrows point forward the whole way.`, "So the field does work on the charge all the way around and never takes any back.", "But for charges at rest, a trip back to the start has to add up to zero.", "So they can't make a field like this."],
            sense: "Fields like this do exist, but only around a changing magnetic field.",
            because: "If the field were the slope of a potential, the potential would have to fall all the way around and still be back at its old value at the start. No landscape does that.",
          };
        },
        (r) => {
          const [ab, bc] = r.pick([[30, 50], [20, -50], [-40, 10], [60, 20], [-30, -20], [50, -20], [-10, 60], [40, -90], [-70, 30], [15, 25], [80, -30], [-20, -60]] as const), ca = -(ab + bc), way = (n: number) => `${num(Math.abs(n))} volts ${n > 0 ? "higher" : "lower"}`, [a, b, c] = r.pick([["A", "B", "C"], ["the nail", "the screw", "the hook"], ["the red point", "the blue point", "the green point"]] as const);
          return {
            question: `Among some fixed charges, ${b} is ${way(ab)} than ${a}, and ${c} is ${way(bc)} than ${b}. How does ${a} compare with ${c}?`,
            right: [`It's ${way(ca)} than ${c}`, `On a round trip the steps have to add up to zero: ${num(ab)} ${bc < 0 ? "−" : "+"} ${Math.abs(bc)} ${ca < 0 ? "−" : "+"} ${Math.abs(ca)} = 0.`],
            wrong: [[`It's ${way(-ca)} than ${c}`, `That's how ${c} compares with ${a}. The question asks it the other way around.`, "sign-dropped"], ["You can't tell without knowing the route between them", "You don't need the route. Each point has one voltage, however you get there.", "longer-road"], [`It's ${way(ab - bc)} than ${c}`, "You took one of the two steps with the wrong sign.", "sign-dropped"]],
            solution: [`Go around: from ${a} to ${b} the voltage changes by ${num(ab)}, from ${b} to ${c} by ${num(bc)}.`, `So from ${a} to ${c} it changes by ${num(ab)} ${bc < 0 ? "−" : "+"} ${Math.abs(bc)} = ${num(ab + bc)}.`, `Back from ${c} to ${a} it has to change by ${num(ca)}, so that the round trip gives zero.`],
            sense: "Electricians use this all the time: the voltages around any closed loop of a circuit add up to zero.",
            because: `Give ${a} any voltage you like, say 100. Then ${b} is at ${num(100 + ab)} and ${c} at ${num(100 + ab + bc)}. You can read off the difference.`,
          };
        },
        (r) => {
          const [law, name] = r.pick([["1/r³", "the third power"], ["1/r", "the first power"], ["1/r⁴", "the fourth power"], ["1/r⁵", "the fifth power"]] as const);
          return {
            question: `Imagine a world where charges push along the line between them, but the push falls off as ${law}. Would a round trip still cost nothing?`,
            right: ["Yes, each step out is paid back by a step in", "All you need is a push along the line that depends only on the distance. Steps around the charge cost nothing, and a step out and a step in at the same distance cancel. The power doesn't matter."],
            wrong: [["No, only the inverse square makes the loops cancel", "The square matters for the other law, the one about flux. For round trips any power will do.", "part-left-out"], ["No, with a different power the longer route costs more", "However the push falls off, you pass the same distances on the way out and on the way back.", "longer-road"]],
            solution: ["Take a single charge and cut the trip into small steps, some around it and some in or out.", "The steps around go across the push and cost nothing.", `The cost of a step in or out depends only on the distance, and that's true for ${law} too.`, "So a round trip still adds up to zero. It's Gauss's law that would fail in a world like that."],
            sense: "So the two laws split the job. Zero circulation goes with a push along the line, and the flux law makes it fall as 1/r².",
            because: `You could still make a table of what each distance costs, using ${name}. Two trips with the same start and end would use the same two entries.`,
          };
        },
      ],
      3: [
        (r) => {
          const [name, gapName] = r.pick([["two large charged plates", "the plates"], ["the two plates of a capacitor", "the plates"], ["two charged metal sheets", "the sheets"]] as const), strong = r.pick([1000, 2000, 5000]);
          return {
            question: `A drawing shows the field between ${name}. It's ${num(strong)} V/m straight across, equally strong everywhere, and at the edge of ${gapName} it suddenly stops, with zero field outside. Can that be right?`,
            right: ["No, the field has to fade out past the edge", "Go along the field inside and come back just outside the edge. If there were no field out there, the loop would gain energy. So the field bulges outward and gets weaker little by little."],
            wrong: [["Yes, because the charges are only on the plates", "The charges are on the plates, but their field reaches everywhere. What decides is whether a loop across the edge adds up to zero.", "lines-as-threads"], ["Yes, if the plates are large enough", "Large plates make the field even in the middle, but at the edge it still has to fade out little by little.", "part-left-out"]],
            solution: ["Take a narrow loop across the edge, with one long side inside along the field and the other long side outside.", `Inside, the field does ${num(strong)} joules of work on each coulomb for every meter.`, "Outside, the drawing has no field, so nothing gets paid back. The two short sides run across the field.", "The loop would gain energy on every lap. So a sharp edge is impossible, and the field has to reach out past the plates."],
            sense: "Real plates do have a fringe like that, and it reaches out about as far as the gap is wide.",
            because: "Look at the voltage in the open air just past the edge. It has to go from the value of one plate to that of the other over a short distance. So there's a slope, and a slope is a field.",
          };
        },
        (r) => {
          const [way, side, rows] = r.pick([["to the right", "higher up", "upper"], ["to the left", "farther down", "lower"], ["to the north", "farther east", "eastern"], ["straight up", "farther to the right", "right-hand"]] as const);
          return {
            question: `In an empty region all the arrows of a field point ${way}, but they get longer the ${side} you look. Can charges at rest somewhere else make this field?`,
            right: ["No, because a round trip could gain energy", `Go along the long arrows and come back against the short ones. You gain more on the ${rows} row than you pay on the way back. That's circulation, even though no line is bent.`],
            wrong: [["Yes, because no line closes into a ring", "The lines don't have to be bent. What counts is the sum around a loop, and here it isn't zero.", "lines-as-threads"], ["Yes, a stronger charge on that side would do it", "A charge on that side would turn the arrows too. It can't make them longer and leave them all parallel.", "part-left-out"]],
            solution: [`Walk a small rectangle: with the arrows along the ${rows} side, then across, back against the arrows, and across again.`, "Going across the arrows, you gain nothing and pay nothing.", "Along the long arrows you gain more than you pay against the short ones.", "So the loop doesn't add up to zero, and charges at rest can't make this field."],
            sense: "A river flows faster toward the middle, so a small paddle wheel between the bank and the middle gets turned. That flow has circulation too, even though it runs straight.",
            because: "Try drawing its equipotential surfaces. They'd have to cross all the parallel arrows at right angles, so they'd be equally spaced in every row. But a stronger field needs them closer together, and they can't do both.",
          };
        },
        (r) => {
          const [from, body] = r.pick([["the tip of a charged metal rod", "rod"], ["the left end of a charged metal bar", "bar"], ["the rim of a charged metal plate", "plate"], ["the top of a charged metal ball", "ball"]] as const);
          return {
            question: `Someone draws a field line that leaves ${from}, bends around and ends on the other side of the same ${body}. All the charges are at rest. Why is this impossible?`,
            right: ["Because all of the metal is at one voltage", "Along a field line the voltage always falls. This line would start and end at the same height but go downhill the whole way."],
            wrong: [["Because field lines are always straight", "Between several charges they're bent almost everywhere. There's nothing wrong with a bent line.", "lines-as-threads"], ["It's possible, if one side is plus and the other minus", "One side of a piece of metal can be plus and the other minus when something nearby pulls the charges apart. Even then the whole piece is at one voltage, so no line can join them.", "part-left-out"]],
            solution: ["Follow the line. The field points forward along it, so the voltage falls at every step.", "So the voltage at its end has to be lower than at its beginning.", `But charges in a metal move until the whole ${body} is at one voltage.`, "Both can't be true. So the line has to end on something else or go off to infinity."],
            sense: "A stream can't leave a lake, flow downhill the whole way and end in the same lake.",
            because: "Close the loop through the inside of the metal, where there's no field. A charge carried around it would gain energy outside and pay nothing inside.",
          };
        },
        (r) => {
          const many = r.pick([50, 200, 1000]), place = r.pick(["in a transformer", "in a power station", "in a phone lying on its charging pad", "in the generator of a bicycle light"]);
          return {
            question: `A coil ${place} is a wire that goes around ${num(many)} times. Charge that goes through it gains energy on every turn. Does that break the rule that a round trip costs nothing?`,
            right: ["No, because here a magnetic field is changing", "The rule is for the field of charges at rest. A changing magnetic field makes an electric field that really does go around in rings, and the energy comes from whatever changes the magnetic field."],
            wrong: [["Yes, so the rule is only roughly true", "For charges at rest the rule is as exact as anything we know. It just doesn't apply here, because these fields are changing.", "part-left-out"], ["No, because the gain comes from the length of the wire", "A longer wire in the field of charges at rest would gain nothing. It's the changing magnetic field that makes every turn count.", "longer-road"]],
            solution: ["The rule says that the field of charges at rest has no circulation.", "In a coil like this, the magnetic field changes all the time.", "That makes another kind of electric field, whose lines do close into rings around the changing magnetic field.", "The energy isn't free. Whatever changes the magnetic field pays for it, like an engine, the power line or the legs of a cyclist."],
            sense: "So the potential, one number for each place, can't tell the whole story there.",
            because: "Stop the change and leave everything else alone, and the gain is gone right away, even though the wire goes around just as many times.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} imagines a different kind of charge. Its push wouldn't point away from it but sideways, at a right angle to the line from the charge, always turning the same way around. Could every place still have a potential?`,
            right: ["No, a trip around the charge would gain energy", "On a circle around the charge the push always points forward, so the same place would get a new value on every lap."],
            wrong: [["Yes, as long as the push depends only on the distance", "That's only half the condition. The push also has to point along the line to the charge.", "part-left-out"], ["Yes, because the charge is at rest", "Our real charges push along the line when they're at rest. This one would push in circles even at rest.", "part-left-out"]],
            solution: ["Go around the charge in a circle. At every step the push points along your path.", "So the work for a full lap is the push times the whole length of the circle, which isn't zero.", "After one lap you're back at the same place with more energy.", "So a single number can't belong to this place."],
            sense: "Our real charges push along the line, so a trip around them costs nothing. That's what makes voltage possible.",
            because: "It would be like a staircase that goes up in a ring and joins its own beginning. You can draw it, but you can't say how high any step is.",
          };
        },
      ],
    }),
  },
  {
    id: "height-and-steepness", name: "High isn't the same as steep", concept: true,
    spot: "You're given a voltage that's large, zero or the same everywhere, and asked if a charge gets pushed and which way. Or the question is about equipotential surfaces.",
    teach: [
      "Think of a fish deep in the sea. The pressure there would crush a car, but the fish floats quietly, because the water presses on it equally from all sides. Now think of the straw in your glass. The pressures are small, but they're different at the two ends, so the drink moves. What moves water isn't pressure but a difference in pressure.",
      "Voltage is to charge what pressure is to water. How high it is tells you nothing about the push. A bird, a hollow metal ball or a whole car can be at 100,000 volts, and nothing inside notices. And at a spot with zero volts the push can be strong, if there's plus on one side and minus on the other.",
      "So always look at the neighborhood. If the voltage is the same everywhere, there's no field, and if it changes quickly, the field is strong. The field points toward lower voltage, and a minus charge is pushed the other way, toward higher voltage. Along an equipotential surface nothing changes, so the field has no part along it and has to cross it at a right angle.",
    ],
    see: {
      demo: { plot: "voltsum" },
      guess: "Set both charges to 3 nC and read the voltage and the field in the middle. Then set the right one to −3 nC. Which of the two numbers becomes zero, and what happens to the other?",
      saw: "With two plus charges the middle is at 2,700 V and the field there is 0, so it's high and level. With a plus and a minus it's at 0 V and the field is 1,350 V for every centimeter, so it isn't high at all but very steep.",
    },
    plan: [
      "Is the question about the voltage itself, or about how it changes nearby? A push is always about the change.",
      "Compare two neighboring places. If they're at the same voltage, there's no push from one to the other.",
      "If the voltages are different, plus charges are pushed toward the lower one and minus charges toward the higher one.",
      "Equipotential surfaces close together mean a strong field, and far apart a weak one. The field crosses them at a right angle.",
    ],
    say: {
      ask: "Someone in a metal cabin is raised to 500,000 volts and feels nothing. How can that be?",
      points: ["Only differences in voltage push charge", "The cabin and everything in it are at the same voltage", "So there's no field inside and no current through the person", "It would be dangerous to touch something at another voltage"],
      model: "What pushes charge is a difference in voltage, not the voltage itself. The cabin and everything in it, including the person, are at the same 500,000 volts, so there's no field inside and no current through the body. It gets dangerous only if the person touches something at another voltage, like the ground. Then the whole difference would drive a current through them.",
    },
    step: "Level ground",
    before: { lesson: "fields", what: "height and steepness on a map, and the arrow that points the steepest way up" },
    make: fromCases({
      1: [
        (r) => {
          const [animal, volts] = r.pick([["A squirrel", 20000], ["A crow", 10000], ["A pigeon", 25000], ["A parrot", 15000], ["A small owl", 30000]] as const);
          return {
            question: `${animal} sits on a bare wire at ${num(volts)} volts, and nothing happens to it. What would put it in danger?`,
            right: ["Touching a second wire at another voltage", "Then there would be a voltage across its body, and that drives a current."],
            wrong: [["The voltage of the wire slowly rising to twice as much", "The whole animal would rise along with it, so there would still be no difference from foot to foot.", "high-means-strong"], ["Holding on with both feet instead of one", "Both feet are on the same wire at the same voltage, so there's practically no difference between them.", "high-means-strong"]],
            solution: ["A current needs a push, and a push needs a difference in voltage.", `On one wire every part of the animal is at the same ${num(volts)} volts.`, "There's a difference across its body only when it also touches something at another voltage, like a second wire or a pole."],
            sense: "Large birds do get killed at power lines when their wings reach from one wire to another or to the tower.",
            because: "If you add the same number of volts to everything the animal touches, no difference changes. So the number alone can't do any harm.",
          };
        },
        (r) => {
          const [room, volts] = r.pick([["a hollow metal ball", 50000], ["a closed metal cabin", 200000], ["a metal box", 8000], ["a cage of dense wire mesh", 100000]] as const), sign = r.pick(["plus", "minus"]);
          return {
            question: `Everywhere inside ${room} the voltage is ${num(volts)} volts. You let go of a small bead with a ${sign} charge in there. Ignoring gravity, what does it do?`,
            right: ["It stays where it is", "The voltage is the same in every direction, so there's no slope and no push."],
            wrong: [["It's thrown against the wall, because the voltage is so high", "A high voltage can still be level. A push needs a change in voltage from one place to the next.", "high-means-strong"], [`It drifts to the middle, because ${sign === "plus" ? "the walls push it away" : "it gets as far from the metal as it can"}`, "Then the middle would have to be at a different voltage from the rest, and it isn't.", "part-left-out"]],
            solution: ["The field is the slope of the voltage.", "Inside, the voltage is the same everywhere, so the slope is zero in all directions.", "No field means no push, for plus and minus charges alike."],
            sense: "A ball on a high plateau doesn't roll either.",
            because: "Move the bead from any place in there to any other. No energy is gained or lost, so nothing can have pushed it along the way.",
          };
        },
        (r) => {
          const near = r.pick([1, 2, 3]), far = near * r.pick([3, 4, 5]), step = r.pick([10, 20, 50, 100]);
          return {
            question: `A map shows equipotential surfaces, one for every ${step} volts. At place A they're ${near} mm apart, and at place B they're ${far} mm apart. Where is the field stronger?`,
            right: ["At A, where the surfaces are close together", `The voltage climbs the same ${step} volts over a shorter distance there, so the slope is steeper.`],
            wrong: [["At B, where there's more room between them", "More room means the voltage changes more slowly. That's a gentle slope and a weak field.", "upside-down"], [`Equally strong, because the steps are ${step} volts everywhere`, "The steps are equal in volts but not in millimeters. The field is volts per meter.", "part-left-out"]],
            solution: ["The field is the change in voltage divided by the distance.", `At A it's ${step} volts in ${near} mm, and at B it's ${step} volts in ${far} mm.`, `The same change over a distance ${far / near} times shorter is ${far / near} times as steep, so the field at A is ${far / near} times as strong.`],
            sense: "On a hiking map, too, the steep places are where the lines crowd together.",
            because: `Carry one coulomb across one gap. It takes ${step} joules in both cases, but over the shorter distance you have to push harder.`,
          };
        },
        (r) => {
          const add = r.pick([100, 500, 1000, 5000]), where = r.pick(["in a circuit with a lamp", "around three charged balls", "between two charged plates", "in a flashlight"]);
          return {
            question: `Someone chooses a new starting place for counting volts, so that every voltage ${where} is now ${num(add)} volts larger. What happens to the pushes on the charges?`,
            right: ["Nothing at all changes", "Every push comes from a difference between two places, and none of the differences have changed."],
            wrong: [["All charges are pushed harder", "The numbers are larger but the slopes are the same. It's like measuring mountains from the bottom of the sea instead of the surface.", "high-means-strong"], ["Plus charges are pushed harder, minus charges less", "Neither kind feels the number itself. Both feel only how it changes nearby.", "high-means-strong"]],
            solution: ["The field is the slope of the voltage.", `Adding ${num(add)} volts everywhere lifts the whole landscape but changes no slope.`, "So all the fields and all the pushes stay the same. We're free to choose which place we call zero."],
            sense: "In a car the metal body is called zero volts, and in a house the ground is. The lamps don't care.",
            because: `The work to carry a charge from one place to another is the charge times a difference. The extra ${num(add)} volts are in both numbers and cancel.`,
          };
        },
      ],
      2: [
        (r) => {
          const q = r.pick([2, 3, 5, 8]), gap = r.pick([4, 6, 10, 20]), same = r.chance(0.5);
          return same
            ? {
              question: `Two equal charges of +${q} billionths of a coulomb sit ${gap} cm apart. What do you find exactly in the middle between them?`,
              right: ["A high voltage and no field at all", "The two voltages add up because they're plain numbers. The two arrows are opposite and cancel."],
              wrong: [["No voltage and no field, because the two cancel", "The arrows cancel. But voltages have no direction, and each plus charge raises the total.", "heights-as-arrows"], ["A high voltage and so a strong field", "It's high there but level, because the voltage rises equally on both sides. A high place doesn't have to be steep.", "high-means-strong"]],
              solution: ["The voltage is a sum of numbers. Both charges are plus, so both raise it.", "The field is a sum of arrows. Each charge pushes a plus bead away from itself, one to the right and one to the left.", "In the middle they're equally strong, so they cancel. What's left is a high place with level ground."],
              sense: "Along the line it's the bottom of a valley between two hills, but a valley that's high up.",
              because: "By symmetry a bead exactly in the middle has no reason to go to one side rather than the other, so nothing pushes it. But bringing it there took work.",
            }
            : {
              question: `A charge of +${q} billionths of a coulomb and one of −${q} sit ${gap} cm apart. What do you find exactly in the middle between them?`,
              right: ["Zero volts and a strong field", "The two voltages are the same number with opposite signs. But both arrows point from the plus to the minus, so they add up."],
              wrong: [["Zero volts and so no field", "The voltage only passes through zero there on its way down, like a steep road crossing sea level.", "high-means-strong"], ["Zero volts and no field, because the two charges cancel", "The plus pushes a plus bead away and the minus pulls it in. In the middle both of these point the same way.", "arrows-as-numbers"]],
              solution: ["The voltage is a sum of two numbers, one plus and one minus, of the same size. So it's zero.", "The field is a sum of arrows. The arrow of the plus points away from it, and the arrow of the minus points toward it.", "In the middle both point the same way, toward the minus. So the field is twice that of one charge alone."],
              sense: "A little toward the plus the voltage is above zero, and a little toward the minus it's below. So the ground is steep there.",
              because: "A plus bead let go in the middle flies to the minus charge. So there must be a push, whatever the voltmeter shows.",
            };
        },
        (r) => {
          const [low, high] = r.pick([[100, 300], [200, 500], [50, 400], [1000, 1500]] as const), minus = r.chance(0.5), what = minus ? r.pick(["An electron", "A bead with a minus charge"]) : r.pick(["A bead with a plus charge", "A proton"]);
          return {
            question: `Two plates face each other in an empty tank. One is at +${num(low)} volts, the other at +${num(high)} volts. ${what} is let go in the middle. Ignoring gravity, which way does it go?`,
            right: [`Toward the plate at +${num(minus ? high : low)} volts`, minus ? "A minus charge is pushed toward higher voltage." : "A plus charge is pushed toward lower voltage, even if that's still above zero."],
            wrong: [[`Toward the plate at +${num(minus ? low : high)} volts`, minus ? "That's where a plus charge would go. A minus charge goes the other way." : "That would be uphill. A plus charge runs down, from high to low voltage.", "sign-dropped"], [minus ? "Nowhere, because both plates attract it equally" : "Nowhere, because both plates are plus and push it away", `Both are above zero. But what counts is the difference, and here it's ${num(high - low)} volts.`, "high-means-strong"]],
            solution: [`Between the plates the voltage falls from ${num(high)} to ${num(low)} volts. So there's a field, and it points toward the plate at ${num(low)}.`, `A plus charge is pushed along the field, a minus charge against it.`, `${what} ${minus ? "is pushed against the field, so it goes" : "goes"} to the plate at +${num(minus ? high : low)} volts.`],
            sense: `Take ${num(low)} volts off both numbers. Then it's a plate at 0 and one at +${num(high - low)}, and everything looks familiar.`,
            because: minus ? "Its energy is charge times voltage. With a minus charge, a higher voltage means less energy, and things that are let go move toward less energy." : "Its energy is charge times voltage. That's lower at the plate with the lower voltage, and things that are let go move toward less energy.",
          };
        },
        (r) => {
          const shape = r.pick(["egg", "peanut", "dented ball", "long loaf"]);
          return {
            question: `Around some charges, an equipotential surface has the shape of ${shape === "egg" ? "an egg" : `a ${shape}`}. Which way does the field point at this surface?`,
            right: ["At a right angle to the surface at every spot", "If the arrow leaned over, part of it would be along the surface, and then the voltage would change along it."],
            wrong: [["Always straight away from the middle of the shape", "That's true only for a ball. The field depends on how the surface is tilted right there, not on where the middle is.", "lines-as-threads"], ["Along the surface, from one end to the other", "Then a charge moving along the surface would gain energy, and the voltage wouldn't be the same everywhere on it.", "lines-as-threads"]],
            solution: ["The voltage is the same everywhere on this surface, so moving a charge along it takes no work.", "A push along the surface would do work, so the field has no part along it.", `All that's left is the part straight out of the surface or straight into it. So it's at a right angle, on ${shape === "egg" ? "an egg" : `a ${shape}`} just as on a ball.`],
            sense: "The steepest way down a hillside goes straight across the contour lines too, whatever shape the hill has.",
            because: "Look closely at a very small patch of the surface. It's practically flat, and the voltage changes only when you leave it. So the slope points straight across.",
          };
        },
        (r) => {
          const [what, top] = r.pick([["highest point", "top of a hill"], ["lowest point", "bottom of a valley"]] as const), x = r.pick([2, 3, 5, 8]);
          return {
            question: `A graph shows the voltage along a line. At the ${x} cm mark the curve has its ${what}, ${what === "highest point" ? "900 volts" : "−900 volts"}. What is the field along the line there?`,
            right: ["Zero, because the curve is level there", `It's like the ${top}. The ground is level there, so the slope is zero.`],
            wrong: [["The largest on the whole line", "The voltage may be farthest from zero there. But the field is its slope, and that's zero at a point like this.", "high-means-strong"], ["You have to divide 900 volts by the distance", "The 900 volts tell you how far the curve is from zero. The field is how fast it changes right there.", "high-means-strong"]],
            solution: ["The field along the line is minus the slope of the curve.", `At its ${what} a curve ${what === "highest point" ? "has stopped rising and hasn't started to fall yet" : "has stopped falling and hasn't started to rise yet"}.`, "So the slope is zero there, and so is the part of the field along the line."],
            sense: "The field may still have a part at a right angle to the line. The graph can't tell you.",
            because: "Take one small step to the left or to the right. Both lead to nearly the same voltage, so a charge would pay and gain practically nothing.",
          };
        },
      ],
      3: [
        (r) => {
          const [a, b, c] = r.pick([[100, 200, "cross like two roads"], [50, 60, "touch along a line"], [0, 500, "cut through each other"], [-20, 20, "meet at one point"]] as const);
          return {
            question: `In a drawing, the equipotential surfaces for ${num(a)} volts and ${num(b)} volts ${c}. What do you think of that?`,
            right: ["It's impossible, because each place has one voltage", "Where they meet, a charge would have two different energies at once."],
            wrong: [["It happens where the field is very strong", "In a strong field the two are close together, but they never meet.", "high-means-strong"], ["It happens where two charges are close to each other", "The two charges make one landscape together, and even there each place has one height.", "lines-as-threads"]],
            solution: ["The voltage is a number that belongs to a place: the work it takes to bring each coulomb there.", "It doesn't depend on the route, so each place has only one.", `A place on both surfaces would be at ${num(a)} and ${num(b)} volts at the same time, which can't be.`],
            sense: "On a map the contour lines for 100 m and 200 m never cross either.",
            because: "Suppose they met. Then a trip from there to any other place would have two different costs, and a round trip through this point would give free energy.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), kv = r.pick([110, 220, 380, 400, 500]);
          return {
            question: `Working from a helicopter, ${who} repairs a power line at ${kv},000 volts while it's switched on. ${who} wears a suit of metal mesh and connects it to the wire before doing anything else. Why is that a good idea?`,
            right: ["The suit puts the whole body at one voltage", "Charge flows onto the suit for a moment. After that the body is inside a metal shell at the voltage of the wire, with no field in it and no difference across the body."],
            wrong: [["The suit keeps the high voltage away from the body", `The body is at ${kv},000 volts too. That does no harm, because all of it is at the same voltage.`, "high-means-strong"], ["The metal leads the current down to the ground", "Nothing connects the helicopter to the ground, and that's important. If something did, a huge current would flow.", "part-left-out"]],
            solution: ["Before contact, the suit and the wire are at different voltages, so up close there's a strong field between them, and then a spark.", "The spark jumps to the metal and not to a finger. Then the suit and the wire are at the same voltage.", "Inside the metal shell everything is at one voltage, so there's no field and no current through the body."],
            sense: "People really do this. The one thing you must never do up there is touch something at another voltage at the same time.",
            because: "What harms you is a current through the body, and a current needs two places with different voltages. The suit makes sure there's only one voltage to touch.",
          };
        },
        (r) => {
          const [from, to] = r.pick([["a ball marked A", "a ball marked B"], ["the left plate", "the right plate"], ["the copper wire", "the steel nail"], ["the needle", "the disk"]] as const);
          return {
            question: `One field line runs from ${from} to ${to}. You know nothing about the charges on them. What can you be sure of?`,
            right: [`${capital(from.replace(/^a /, "the "))} is at the higher voltage`, "A field line always goes downhill, so its beginning is higher than its end."],
            wrong: [["Nothing, because you need the size of the charges", "The size would tell you how far down it goes. That it goes down, you know from the line alone.", "part-left-out"], [`${capital(to.replace(/^a /, "the "))} is at a voltage below zero`, "It could be far above zero, just lower than where the line began. We choose where zero is.", "high-means-strong"]],
            solution: ["A field line follows the arrows of E, and E points toward lower voltage.", "So the voltage gets lower with every step along the line.", "That puts the beginning higher than the end. The line doesn't tell you how much higher, or where zero is."],
            sense: "If you see a stream run from one pond to another, you know which one is higher, even without a map.",
            because: "Send a plus charge along the line. The field pushes it forward the whole way and gives it energy, so its potential energy must go down.",
          };
        },
        (r) => {
          const n = r.pick([2, 3, 4, 5]), who = r.pick(PEOPLE), [thing, one, unlike] = r.pick([["a metal ball", "ball", "two balls of different size"], ["the round dome of a spark machine", "dome", "a large dome and a small one"]] as const);
          return {
            question: `${who} says: "${capital(thing)} at ${n}0,000 volts must hold more charge than one at 10,000 volts." How much of that is right?`,
            right: [`True for one and the same ${one}, but not for all ${one}s`, `For a ${one} that stays in place, twice the voltage is twice the charge. But a small ${one} can have a high voltage with very little charge. The voltage is k q / r at the surface, so it tells you what each coulomb costs there, not how many there are.`],
            wrong: [["Everything, because voltage is the amount of charge", "Then a spark from your finger, at 10,000 volts, would hold more than a car battery at 12. It's the other way around.", "high-means-strong"], ["Nothing, because voltage and charge have no connection", `For one and the same ${one} they grow together: twice the charge, twice the voltage.`, "part-left-out"]],
            solution: ["For a round ball or dome with charge q, the voltage at its surface is k q / r.", "With the same r, more voltage does mean more charge.", `But compare ${unlike}. The small one has a small r, so even a little charge makes a high voltage.`],
            sense: "Water can stand higher in a tall thin glass than in a wide tub, and there's still much less of it.",
            because: "The units are different. Volts are joules per coulomb, and a price for each coulomb can't also be a number of coulombs.",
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
        { value: 0.18, why: "You divided by the distance once. The push falls off as its square, so divide by 0.3 twice.", mistake: "grows-evenly", work: ["0.054 / 0.3 = 0.18 N"] },
        { value: 0.054, why: "You still need the distance. This would be the push at one meter.", mistake: "stopped-early", work: ["9 × 10⁹ × 6 × 10⁻¹² = 0.054"] },
        { value: 0.00006, why: "You used 30 centimeters for the distance, but k is made for meters.", mistake: "powers-of-ten", work: ["0.054 / 30² = 0.00006 N"] },
        { value: 0.00486, why: "You multiplied by the distance squared. But farther apart has to mean a weaker push, so divide by it.", mistake: "upside-down", work: ["0.054 × 0.09 = 0.00486 N"] },
      ],
      solution: ["The law is F = k q₁ q₂ / r², with charges in coulombs and distance in meters.", "Multiply the charges: 2 × 10⁻⁶ × 3 × 10⁻⁶ = 6 × 10⁻¹².", "Times k: 9 × 10⁹ × 6 × 10⁻¹² = 54 × 10⁻³ = 0.054.", "Divide by the distance squared, 0.3 × 0.3 = 0.09: 0.054 / 0.09 = 0.6 N.", "Both balls feel this push, the one with 2 just as much as the one with 3."],
      sense: "They're closer than a meter, so the push has to be more than the 0.054 N at one meter. It's about eleven times as strong, because 1 / 0.09 is about 11.",
    },
    // Two tiny charged beads push each other with 5 N. You bring a third charged bead near.
    "1hw5n4a": {
      idea: "add-arrows", level: 1, options: [{ mistake: "third-takes-share" }, { mistake: "third-takes-share" }, null],
      solution: ["Coulomb's law for a pair contains only three things: the two charges and the distance between them.", "None of them has changed, so the push between the first two is still 5 N.", "The third bead pushes on each of them too. Those are new arrows, added on top.", "So the total on each bead changes, but the part that comes from the other old bead doesn't."],
      sense: "Take the third bead away again and only its own pushes disappear. The 5 N were there all along.",
    },
    // A first charge alone would make a field of 30 N/C pointing north, a second alone 40 N/C pointing east.
    "14z5p1z": {
      idea: "add-arrows", level: 2,
      typed: [
        { value: 70, why: "You added the lengths, but the arrows point in different directions, north and east.", mistake: "arrows-as-numbers", work: ["30 + 40 = 70 N/C"] },
        { value: 40, why: "That's only the stronger of the two, and the other one is there too.", mistake: "part-left-out", work: ["The stronger one: 40 N/C"] },
        { value: 10, why: "You subtracted. That would be right if they pointed in opposite directions.", mistake: "arrows-as-numbers", work: ["40 − 30 = 10 N/C"] },
        { value: 2500, why: "2,500 is the square of the answer. You still need the square root.", mistake: "stopped-early", work: ["30² + 40² = 2,500"] },
      ],
      solution: ["Each charge makes its field as if the other one weren't there. So there are two arrows, 30 to the north and 40 to the east.", "Put them tip to tail, and they're the short sides of a right triangle.", "The long side is the total: 30² + 40² = 900 + 1,600 = 2,500, and √2,500 = 50 N/C."],
      sense: "It's more than the longer arrow, 40, and less than the sum, 70. At a right angle the total always lies between those two.",
    },
    // Moving 2 coulombs of charge up through 9 volts takes how much energy?
    "1t1yzqj": {
      idea: "volts-are-a-price", level: 1,
      typed: [
        { value: 4.5, why: "You divided. But two coulombs must take more energy than one.", mistake: "upside-down", work: ["9 / 2 = 4.5"] },
        { value: 9, why: "9 joules is the price for one coulomb, and two of them go up.", mistake: "part-left-out", work: ["9 volts, so 9 joules"] },
        { value: 0.222, why: "You divided the charge by the voltage. But more volts mean more energy, not less.", mistake: "upside-down", work: ["2 / 9 = 0.222"] },
      ],
      solution: ["9 volts means 9 joules for each coulomb.", "Two coulombs take 2 × 9 = 18 joules."],
      sense: "With 18 joules you could lift a kilogram by nearly 2 meters. A 9 volt battery holds about a thousand times as much.",
    },
    // How high is the potential 0.3 m from a small ball with 3 billionths of a coulomb?
    "14bhkv7": {
      idea: "hill-of-a-charge", level: 1,
      typed: [
        { value: 300, why: "You divided by the distance twice, which gives the field, 300 V/m.", mistake: "field-or-potential", work: ["27 / 0.3² = 300"] },
        { value: 27, why: "27 volts is the potential at one meter, and this spot is closer than that.", mistake: "stopped-early", work: ["9 × 10⁹ × 3 × 10⁻⁹ = 27"] },
        { value: 8.1, why: "You multiplied by the distance. But closer to the charge the potential has to be higher than at one meter.", mistake: "upside-down", work: ["27 × 0.3 = 8.1"] },
        { value: 0.9, why: "You used 30 centimeters for the distance, but k is made for meters.", mistake: "powers-of-ten", work: ["27 / 30 = 0.9"] },
      ],
      solution: ["The potential of one charge is φ = k q / r, and you divide by the distance only once.", "k q = 9 × 10⁹ × 3 × 10⁻⁹ = 27.", "27 / 0.3 = 90 volts."],
      sense: "At 1 m it would be 27 V. This is less than a third of that distance, so the potential is a little more than three times as high.",
    },
    // Halfway between a plus charge and an equal minus charge the voltage is zero. What is the field there?
    fkqs4p: {
      idea: "height-and-steepness", level: 2, options: [{ mistake: "high-means-strong", work: ["Zero volts, so there's nothing there that could push."] }, null, { mistake: "part-left-out", work: ["The voltage is zero, and that tells me nothing about the field.", "So something must be missing from the question."] }],
      solution: ["The voltage is a sum of plain numbers. The plus gives some volts above zero and the minus gives just as many below, so the sum is zero.", "The field is a sum of arrows. Imagine a small plus bead there. The plus charge pushes it away and the minus charge pulls it in.", "Both of these point the same way, from the plus to the minus. So they add up, and the field is twice that of one charge alone."],
      sense: "Let the bead go and it flies to the minus charge. So there must be a field, even at zero volts.",
    },
    // Two metal plates 3 mm apart are joined to a 12 V battery.
    "88dbqb": {
      idea: "field-is-slope", level: 1,
      typed: [
        { value: 4, why: "You used the 3 millimeters as if they were meters. 4 is the number of volts for each millimeter.", mistake: "powers-of-ten", work: ["12 / 3 = 4"] },
        { value: 0.036, why: "You multiplied. But a thinner gap makes the slope steeper, so divide by the distance.", mistake: "upside-down", work: ["12 × 0.003 = 0.036"] },
        { value: 12, why: "12 is the voltage. The field tells you how fast it changes along the way.", mistake: "high-means-strong", work: ["12 volts, so 12 V/m"] },
        { value: 0.00025, why: "The fraction is upside down. Steepness is volts divided by meters.", mistake: "upside-down", work: ["0.003 / 12 = 0.00025"] },
      ],
      solution: ["The field is how much the voltage changes in each meter.", "It changes by 12 volts over 3 mm, which is 0.003 m.", "12 / 0.003 = 4,000 volts per meter."],
      sense: "There isn't a whole meter here, of course. But 4 volts per millimeter is the same slope as 4,000 volts per meter.",
    },
    // A bird sits on a wire at 10,000 volts and is unharmed. Why?
    "16nemqv": {
      idea: "height-and-steepness", level: 1, options: [{ mistake: "high-means-strong", work: ["10,000 volts must be dangerous.", "So the bird must be made of something that keeps them out."] }, null, { mistake: "high-means-strong", work: ["10,000 volts must be dangerous.", "So something must keep them away from the bird."] }],
      solution: ["What harms you is a current through the body. A current needs a push, and a push needs a difference in voltage.", "Both of the bird's feet are on the same wire, a few centimeters apart, at practically the same voltage.", "So the whole bird is at 10,000 volts, and nothing drives a current through it."],
      sense: "If it touched a second wire or the tower too, there would be thousands of volts across its body.",
    },
    // Someone draws an electric field whose lines run in closed circles around a point.
    "1qj5px0": {
      idea: "no-circles", level: 2, options: [{ mistake: "lines-as-threads" }, { mistake: "lines-as-threads" }, null],
      solution: ["Let a small plus charge go around one of the circles. The arrows push it forward the whole way.", "It comes back to the start with more energy, and it could go around again.", "But in the field of any charge at rest a round trip costs nothing. Add up as many of those as you like, and it's still nothing.", "So charges at rest can't make this field."],
      sense: "It would be a road that goes downhill all the way around and ends where it began.",
    },
    // A closed bag holds two charged beads, with +5 and −3 billionths of a coulomb. A third with +9 lies just outside.
    hm5j0u: {
      idea: "count-inside", level: 2,
      typed: [
        { value: 1243, why: "You counted the bead outside too. Its field goes in on one side of the bag and out on the other, so it adds nothing.", mistake: "outside-counts", work: ["5 − 3 + 9 = 11", "11 × 10⁻⁹ / (8.85 × 10⁻¹²) = 1,243"] },
        { value: 904, why: "You added 5 and 3 as if both were plus. The field of the minus bead goes in, so it takes flux away.", mistake: "sign-dropped", work: ["5 + 3 = 8", "8 × 10⁻⁹ / (8.85 × 10⁻¹²) = 904"] },
        { value: 2, why: "2 billionths of a coulomb is the charge inside. To get the flux, divide it by ε₀.", mistake: "stopped-early", work: ["5 − 3 = 2"] },
        { value: 565, why: "You counted only the first bead. The minus bead is inside too, and it takes some of the flux back in.", mistake: "part-left-out", work: ["5 × 10⁻⁹ / (8.85 × 10⁻¹²) = 565"] },
      ],
      solution: ["Ask if each bead is inside or outside. The first two are inside. The third is outside, so it doesn't count.", "The charge inside is 5 − 3 = 2 billionths of a coulomb.", "Divide by ε₀: 2 × 10⁻⁹ / (8.85 × 10⁻¹²) = 226 V·m."],
      sense: "The flux is positive, as it has to be when there's more plus than minus in the bag. It doesn't matter how crumpled the bag is.",
    },
    // Inside a hollow charged ball the voltage is the same everywhere.
    pzrw1q: {
      idea: "height-and-steepness", level: 1, options: [null, { mistake: "high-means-strong", work: ["A charged ball has a high voltage, so there must be a strong field in it."] }, { mistake: "high-means-strong", work: ["The voltage is high, so a charge in there must be pushed somewhere.", "The middle is farthest from the charged surface."] }],
      solution: ["The field is how fast the voltage changes from place to place.", "Here it doesn't change at all, in any direction.", "So the field is zero, however high the voltage is."],
      sense: "Gauss's law agrees. An imaginary globe inside the hollow ball holds no charge, so there's no flux out of it.",
    },
    // A ball with a charge of +3 units sits near one with −1 unit. You draw 12 lines leaving the first ball.
    u3tih6: {
      idea: "count-inside", level: 2,
      typed: [
        { value: 12, why: "You let all the lines go off to infinity. But some of them end on the minus ball.", mistake: "part-left-out", work: ["All 12 lines leave."] },
        { value: 16, why: "You added the lines of both balls. But lines end on a minus charge. They don't start there.", mistake: "sign-dropped", work: ["12 + 4 = 16"] },
        { value: 4, why: "Those are the lines that end on the minus ball.", mistake: "stopped-early", work: ["12 / 3 = 4"] },
        { value: 2, why: "2 is the charge left over, in units. Each unit has 4 lines.", mistake: "stopped-early", work: ["3 − 1 = 2"] },
      ],
      solution: ["The number of lines goes with the charge, so 12 lines for 3 units is 4 lines for each unit.", "The minus ball has 1 unit, so 4 lines end on it.", "The other 12 − 4 = 8 lines find no minus charge, so they go off to infinity."],
      sense: "Draw a large globe around both balls. The charge inside is +2, and that has 2 × 4 = 8 lines coming out.",
    },
    // Field lines always cross the equipotential surfaces at right angles. Why?
    r8gfl2: {
      idea: "height-and-steepness", level: 2, options: [{ mistake: "lines-as-threads" }, { mistake: "lines-as-threads" }, null],
      solution: ["The voltage is the same everywhere on an equipotential surface. That's what the word means.", "So carrying a charge along the surface takes no work.", "If the field had a part along the surface, it would push the charge along and do work. So it has no such part.", "What's left points straight across the surface, at a right angle."],
      sense: "Water on a hillside runs straight across the contour lines too, whatever shape the hill has.",
    },
  },
};
