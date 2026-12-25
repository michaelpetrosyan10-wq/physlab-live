import type { Part, Tone } from "../sketch";
import type { Lesson } from "../types";

/** A cart on its wheels, for the sketches. */
const cart = (x: number, y: number, wide: number, label: string, tone: Tone, name: string): Part[] => [
  { line: [[x - wide / 2, y + 0.24], [x + wide / 2, y + 0.24], [x + wide / 2, y + 1], [x - wide / 2, y + 1]], closed: true, fill: true, tone, weight: "thin", name },
  { dot: [x - wide * 0.27, y + 0.14], size: 1.3, name }, { dot: [x + wide * 0.27, y + 0.14], size: 1.3, name }, { text: label, at: [x, y + 0.63], name },
];

/** A bar, for the sketches. */
const bar = (x: number, y: number, wide: number, high: number, tone: Tone, name: string): Part => ({ line: [[x, y], [x + wide, y], [x + wide, y + high], [x, y + high]], closed: true, fill: true, tone, weight: "thin", name });

export const LESSON: Lesson = {
  slug: "momentum", title: "Momentum", question: "What stays the same in every collision?", minutes: 89,
  description: "Learn conservation of momentum with colliding carts, recoil and rockets, why symmetry demands it, and what light has to do with it.",
  steps: [
    { kind: "read", title: "Push and you are pushed", body: [
      "Newton's third law: when one thing pushes another, it is pushed back equally hard in the opposite direction. Stand on a skateboard and shove a wall, and you roll away. Something must have pushed you, and only the wall was there.",
      "How can a wall push? It does what the table did under the book in the last lesson. It is like a very stiff spring. It gives way by far less than you can see, and presses back.",
      "And how do we know that it is equally hard? Take two spring scales and hook one into the other. Let a strong person pull at one end and a weak one at the other. However they try, both scales always show the same number. In the sketch it is 40 N.",
    ], sketch: {
      kind: "free", after: 3, shows: "Two spring scales hooked into each other. A weak person pulls at the left end and a strong one at the right end. Both scales show 40 newtons",
      parts: [
        { line: [[-3.6, 0], [-2.35, 0]], name: "hooks" }, { line: [[2.35, 0], [3.6, 0]], name: "hooks" }, { line: [[-0.35, 0], [0.35, 0]], weight: "thick", name: "hooks" },
        bar(-2.35, -0.5, 2, 1, "blue", "left"), bar(0.35, -0.5, 2, 1, "gold", "right"), { text: "40 N", at: [-1.35, 0], tone: "blue", name: "left" }, { text: "40 N", at: [1.35, 0], tone: "gold", name: "right" },
        { arrow: [[-3.6, 0], [-4.6, 0]], tone: "orange", name: "pulls" }, { arrow: [[3.6, 0], [4.6, 0]], tone: "orange", name: "pulls" }, { text: "weak", at: [-3.9, 0.62], name: "weak" }, { text: "strong", at: [3.75, 0.62], name: "strong" },
      ],
    } },
    { kind: "read", title: "Two pushes on two things", body: [
      "But if every push has an equal and opposite partner, why don't the two cancel, so that nothing ever moves? Because they act on two different things. Your push acts on the wall. The wall's push acts on you. To find out how you move, add up the forces on you, and only one of the two is among them. In the sketch each of the two stands by itself, with the push that acts on it.",
      "Put in numbers. You have 60 kg and push the wall with 30 N. Then the wall pushes you with 30 N, and nothing else pushes you along the floor. So your acceleration is 30 / 60 = 0.5 m/s², away from the wall.",
      "The wall gets 30 N as well. But it stands fast in the ground, so those 30 N would have to move the whole Earth.",
    ], sketch: {
      kind: "pair", after: 1, names: ["On you", "On the wall"],
      left: {
        kind: "free", shows: "You stand on the floor. The push of the wall on you points to the left, and you speed up to the left",
        parts: [{ ground: [[-2.3, 0], [0.9, 0]] }, { thing: "person", at: [0, 0], size: 1.35, name: "you" }, { arrow: [[0, 1.3], [-1.9, 1.3]], tone: "orange", label: "30 N", side: "above", name: "push on you" }, { arrow: [[0.2, 2.8], [-1.5, 2.8]], dash: true, weight: "thin", label: "0.5 m/s²", side: "above", name: "acceleration" }],
      },
      right: {
        kind: "free", shows: "The wall, fixed in the ground. Your push on it is as large and points to the right",
        parts: [{ line: [[-0.6, 0], [0.9, 0], [0.9, 2.9], [-0.6, 2.9]], closed: true, fill: true, tone: "green", name: "wall" }, { ground: [[-1.4, 0], [2, 0]] }, { arrow: [[-0.6, 1.3], [1.3, 1.3]], tone: "blue", label: "30 N", side: "above", name: "push on the wall" }],
      },
    } },
    { kind: "ask", question: "A loaded truck and a small car crash head-on. During the crash, which of them is pushed harder?", answer: 1, options: [
      { text: "The car, because the truck is so much heavier", why: "The car comes off far worse, but not because its push is larger. Pushes come in equal pairs. Ask what the same push does to a small mass." },
      { text: "Neither, the two pushes are equally large", why: "Right. They are a pair, equal at every instant. But a = F / m, so the same push changes the motion of the light car far more." },
      { text: "The truck, because it brings more motion into the crash", why: "It may well bring more. But the push where they touch is one push between two things, and it is just as large both ways." },
    ] },
    { kind: "read", title: "What is that good for?", body: [
      "Working out motion step by step can be hopeless. For one planet around one Sun there is a neat formula. Add a third body, and nobody has a formula that is any use in general. You must grind through it, moment by moment. And a gas has more atoms than you could ever follow.",
      "So we ask a different kind of question. Is there something that must be true of every motion, however messy, that we can know without following the details? The third law gives us one.",
    ] },
    { kind: "read", title: "What one gains, the other loses", body: [
      "Two carts crash. For a short time t, the first pushes the second with a force F. By the third law, the second pushes the first with −F. The minus sign means the other direction, as in the sketch.",
      "What do these pushes do? Newton's second law says how fast a push changes the momentum of a thing. Momentum is mass times velocity:",
      "p = m v",
      "Its unit has no short name. We say kilogram meters per second, kg·m/s.",
      "The force is the change of momentum in each second, so a push F lasting t seconds changes it by F t. A push of 40 N brings 40 kg·m/s in one second, 80 in two seconds, and only 4 in a tenth of a second.",
      "So during the crash the second cart gains F t and the first gains −F t. The time t is the same for both, because they touch each other equally long. Add the two changes and you get zero.",
    ], sketch: {
      kind: "free", after: 1, shows: "Two carts that touch. An arrow F on the second cart points to the right. An arrow minus F on the first cart is as long and points to the left",
      parts: [
        { line: [[-3, 0], [3, 0]], tone: "quiet", weight: "thin", name: "floor" }, ...cart(-0.85, 0, 1.7, "first", "blue", "first"), ...cart(0.85, 0, 1.7, "second", "gold", "second"),
        { arrow: [[-0.12, 1.4], [-1.9, 1.4]], tone: "orange", label: "−F", side: "above", name: "back" }, { arrow: [[0.12, 1.4], [1.9, 1.4]], tone: "orange", label: "F", side: "above", name: "push" },
      ],
    } },
    { kind: "work", title: "A crash in three moments", body: [
      "But a real push is not steady. It grows as the carts squeeze each other, and fades as they part. Let us follow such a crash. A 2 kg cart at 3 m/s runs into a 4 kg cart at rest. They push each other for three short moments of 0.01 seconds each, with 100 N, then 300 N, then 200 N.",
      "In the sketch momentum is the length of a bar, blue for the first cart, gold for the second.",
    ], sketch: {
      kind: "free", after: 2, shows: "Four bars of equal length, one below the other: before the crash and after each of the three moments. In every bar the blue part of the first cart gets shorter by just as much as the gold part of the second cart grows",
      parts: ([["before", 6], ["moment 1", 5], ["moment 2", 2], ["moment 3", 0]] as const).flatMap(([label, blue], i): Part[] => [
        { text: label, at: [-1.2, -1.15 * i + 0.4], name: `row${i}` },
        ...(blue ? [{ line: [[0, -1.15 * i], [blue, -1.15 * i], [blue, -1.15 * i + 0.8], [0, -1.15 * i + 0.8]], closed: true, fill: true, tone: "blue", weight: "thin", name: `row${i}` }, { text: `${blue}`, at: [blue / 2, -1.15 * i + 0.4], tone: "blue", name: `row${i}` }] satisfies Part[] : []),
        ...(blue < 6 ? [{ line: [[blue, -1.15 * i], [6, -1.15 * i], [6, -1.15 * i + 0.8], [blue, -1.15 * i + 0.8]], closed: true, fill: true, tone: "gold", weight: "thin", name: `row${i}` }, { text: `${6 - blue}`, at: [(6 + blue) / 2, -1.15 * i + 0.4], tone: "gold", name: `row${i}` }] satisfies Part[] : []),
      ]),
    }, lines: [
      { do: "Before: 2 × 3 = 6 and 4 × 0 = 0. Total 6", why: "The momentum of each cart, mass times velocity, in kg·m/s.", point: ["row0"] },
      { do: "First moment: 5 and 1. Total 6", why: "100 N for 0.01 seconds is 100 × 0.01 = 1. The second cart gains 1, and the first loses 1, because it is pushed back just as hard.", point: ["+row1"] },
      { do: "Second moment: 2 and 4. Total 6", why: "300 × 0.01 = 3. One gains 3, the other loses 3.", ask: "Now the push is three times as hard. What happens to the total?", point: ["+row2"] },
      { do: "Third moment: 0 and 6. Total 6", why: "200 × 0.01 = 2.", point: ["+row3"] },
      { do: "After: the second cart goes at 6 / 4 = 1.5 m/s", why: "Momentum is mass times velocity, so divide it by the mass to get the velocity. The first cart has none left and stands still." },
    ], end: "That holds in every instant of the crash, even if the force jumps about wildly. Cut the crash into moments as short as you like. What one cart gains in a moment, the other loses in the same moment." },
    { kind: "read", title: "The total never changes", body: [
      "So the total never changes:",
      "m₁ v₁ + m₂ v₂ = constant",
      "The small numbers are only labels. m₁ and v₁ belong to the first cart, m₂ and v₂ to the second. “Constant” means that the sum is one and the same number at every moment.",
      "In words: the mass of the first times its velocity, plus the mass of the second times its velocity, is the same before, during and after. We say that momentum is conserved.",
      "Momentum has a direction. If motion to the right counts as plus, motion to the left counts as minus. So two equal carts that rush toward each other at the same speed have the total zero, though both of them move.",
    ] },
    { kind: "try", title: "Crash some carts", body: ["Run the collision, then change the bounciness and masses. Watch the number for the total momentum."],
      demo: { module: "collision", params: { mass1: 3, mass2: 1, bounciness: 1, velocity1: 2, velocity2: 0 }, sliders: ["mass1", "mass2", "bounciness"] },
      saw: "The total momentum is the same before and after, every time. The movement energy stays the same only when the carts are perfectly bouncy." },
    { kind: "work", title: "Work one through: two carts meet", body: [
      "A 3 kg cart rolls to the right at 2 m/s. A 1 kg cart comes toward it, to the left, also at 2 m/s. They stick together. What happens then?",
    ], sketch: {
      kind: "free", after: 1, shows: "Above, before the crash: a cart of 3 kg goes to the right and a cart of 1 kg comes toward it at the same speed. Below, after the crash: the two stick together and go to the right at half that speed",
      parts: [
        { line: [[-3.3, 0], [3.4, 0]], tone: "quiet", weight: "thin", name: "floor" }, { text: "before", at: [-0.05, 1.75], name: "before" }, ...cart(-2.4, 0, 1.6, "3 kg", "blue", "before"), ...cart(2.8, 0, 0.95, "1 kg", "gold", "before"),
        { arrow: [[-1.55, 0.62], [0.05, 0.62]], tone: "orange", label: "2 m/s", side: "above", name: "speeds" }, { arrow: [[2.27, 0.62], [0.67, 0.62]], tone: "purple", label: "−2 m/s", side: "above", name: "speeds" },
        { line: [[-3.3, -2.7], [3.4, -2.7]], tone: "quiet", weight: "thin", name: "after" }, { text: "after", at: [-0.05, -0.95], name: "after" }, ...cart(-0.5, -2.7, 1.6, "3 kg", "blue", "after"), ...cart(0.8, -2.7, 0.95, "1 kg", "gold", "after"),
        { arrow: [[1.33, -2.08], [2.13, -2.08]], tone: "orange", label: "1 m/s", side: "right", name: "result" },
      ],
    }, lines: [
      { do: "Right is plus: 2 m/s and −2 m/s", why: "First choose which way is plus. Say right. Then the small cart's velocity is −2 m/s. Forgetting that minus is the most common mistake in problems like this.", point: ["speeds"] },
      { do: "Before: 3 × 2 + 1 × (−2) = 6 − 2 = 4 kg·m/s", why: "Next, the total before the crash: the momentum of one plus the momentum of the other.", point: ["before", "speeds"] },
      { do: "After: one lump of 3 + 1 = 4 kg, with 4 v", why: "They stick, so afterward there is one lump, moving at some speed v. Its momentum is its mass times v.", point: ["+after"] },
      { do: "4 v = 4, so v = 1 m/s", why: "The total has not changed.", ask: "How large must the total be after the crash?", point: ["after", "+result"] },
      { do: "It goes on to the right", why: "v came out plus, and plus is to the right.", point: ["result"] },
      { do: "Check: −3 for the big cart, +3 for the small one", why: "The big cart went from 2 to 1 and lost 3 × 1 = 3. The small one went from −2 to 1. That is a change of 3 m/s, so it gained 1 × 3 = 3." },
    ], end: "Why could we skip the crash itself? Because its pushes come in a pair and add nothing to the total." },
    { kind: "number", question: "A 2 kg cart at 3 m/s hits a 1 kg cart at rest and they stick. How fast do they move together?", answer: 2, unit: "m/s", hint: "Total momentum before is 2 × 3. Divide by the total mass.", why: "6 / 3 = 2 m/s. We never had to ask how strong the push was or how long it lasted." },
    { kind: "read", title: "A whole crowd of things", body: [
      "Now take a million particles, all pushing on each other. Every push inside the crowd has a partner, equal and opposite. In the total they all cancel, pair by pair.",
      "See it with three. A pushes B with 5 N, so B pushes A with −5 N. B pushes C with 2 N, so C pushes B with −2 N. And if A and C push each other, that is one more pair. In the sketch every pair has its own color. Add up all these pushes, and you get zero. With a million particles the list is only longer.",
      "Only pushes from outside are left. So the total outside force tells you how fast the total momentum changes. That is F = dp/dt once more, now for the whole crowd. No outside force, no change.",
    ], sketch: {
      kind: "free", after: 2, shows: "Three balls A, B and C. Between any two of them there is a pair of pushes, equally large and opposite, one on each ball",
      points: { A: [0, 0], B: [4, 0], C: [2.6, 2.6] },
      parts: [
        ...["A~B:0.12 A~B:0.88", "B~C:0.16 B~C:0.84", "A~C:0.12 A~C:0.88"].map((line): Part => ({ line, dash: true, tone: "quiet", weight: "thin" })),
        { arrow: [[4.34, 0], [5.84, 0]], tone: "orange", label: "5 N", side: "above", name: "AB" }, { arrow: [[-0.34, 0], [-1.84, 0]], tone: "orange", label: "−5 N", side: "above", name: "AB" },
        { arrow: [[2.439, 2.899], [2.154, 3.427]], tone: "blue", label: "2 N", side: "left", name: "BC" }, { arrow: [[4.161, -0.299], [4.446, -0.827]], tone: "blue", name: "BC" }, { text: "−2 N", at: [5.1, -0.68], tone: "blue", name: "BC" },
        { arrow: [[2.84, 2.84], [3.477, 3.477]], tone: "purple", name: "AC" }, { arrow: [[-0.24, -0.24], [-0.877, -0.877]], tone: "purple", name: "AC" },
        { circle: "A", r: 0.34, fill: true, tone: "ink", label: "A" }, { circle: "B", r: 0.34, fill: true, tone: "ink", label: "B" }, { circle: "C", r: 0.34, fill: true, tone: "ink", label: "C" },
      ],
    } },
    { kind: "read", title: "Does the Earth fall toward the ball?", body: [
      "Drop a ball and its momentum grows. Is that a problem? No, the Earth pulls it from outside. If you count the Earth as part of the crowd, the total stays fixed. The Earth rises to meet the ball, but it is so heavy that nobody will ever notice.",
      "How far does it rise? The two get equal and opposite momentum. The Earth has 6 × 10²⁴ times the mass of a 1 kg ball, so it moves that many times more slowly, and less far. While the ball falls 5 m, the Earth comes up by less than a billionth of the width of an atom's core.",
    ] },
    { kind: "read", title: "One law for each direction", body: [
      "Momentum is an arrow, so there are really three laws, one for each direction. This goes back to the last lesson: a push across changes only the motion across.",
      "If the only outside force points down, the sideways momentum is still conserved, and that alone is often enough.",
      "Think of a firework that bursts high in the air. The pieces fly off to all sides, and gravity pulls every one of them down. But nothing outside pushes them across. So however it bursts, their momenta across add up to what the firework had across just before.",
    ] },
    { kind: "ask", question: "A book lies on a table. The Earth pulls it down with 10 N. By the third law, what is the partner of that pull?", answer: 0, options: [
      { text: "The book pulls the Earth up with 10 N", why: "Right. The two partners are always the same kind of pull or push between the same two things, here gravity between the Earth and the book." },
      { text: "The table pushes the book up with 10 N", why: "That push is real, and it is 10 N as long as the book lies still. But it acts on the same book, and partners never act on the same thing. Its partner is the book's push down on the table." },
      { text: "There is none, because the book is at rest", why: "The third law holds at rest too. Ask who is pulling whom, and then swap the two names." },
    ] },
    { kind: "ask", question: "An open wagon rolls freely along level rails. Rain falls straight down and collects in it. What happens to its speed?", answer: 2, options: [
      { text: "It stays the same, since nothing pushes the wagon backward", why: "Something does. The rain arrives with no sideways motion, and the wagon has to drag it up to speed. The rain drags back." },
      { text: "It grows, since a heavier wagon rolls harder", why: "The mass grows, but no one adds sideways momentum. Try m v = constant with a larger m." },
      { text: "It drops", why: "Right. Rain brings mass but no sideways momentum. The same m v is now shared by more mass, so v goes down." },
    ] },
    { kind: "read", title: "Watching from a train", body: [
      "Play table tennis on a train that runs perfectly smoothly, and the ball behaves just as it does at home. Without looking out, no experiment in the carriage will tell you how fast you are going. Galileo saw this for ships.",
      "It fits Newton's laws, which speak only of changes in velocity. A steady extra speed, added to everything, changes no changes. Say you hit the ball on the train, and it goes from 1 m/s to 4 m/s. That is a change of 3. The train does 30 m/s. For people on the ground the ball goes from 31 to 34. That is a change of 3 as well, in the same time: the orange piece in the sketch. So both need the same force to explain it.",
      "This is called the principle of relativity, and a later lesson takes it much further.",
    ], sketch: {
      kind: "free", after: 2, shows: "The speed of the ball as bars. On the train it grows from 1 to 4. From the ground 30 for the train is added both times, so it grows from 31 to 34. The piece of 3 that comes on top is the same",
      parts: ([["on the train", 0, 0], ["from the ground", 30, -3.1]] as const).flatMap(([title, train, y]): Part[] => {
        const at = train * 0.19;
        return [
          { text: title, at: [3, y + 1.3], name: title }, { text: "before", at: [-1.05, y + 0.35], name: title }, { text: "after", at: [-1.05, y - 0.65], name: title },
          ...[0, -1].flatMap((down): Part[] => [...(train ? [bar(0, y + down, at, 0.7, "quiet", title), { text: "train: 30 m/s", at: [at / 2, y + down + 0.35], tone: "quiet", name: title } satisfies Part] : [{ text: down ? "4 m/s" : "1 m/s", at: [down ? 1.6 : 1.05, down + 0.35], tone: "blue", name: title } satisfies Part]), bar(at, y + down, 0.19, 0.7, "blue", title)]),
          bar(at + 0.19, y - 1, 0.57, 0.7, "orange", title), { text: "3", at: [at + 0.475, y - 0.65], tone: "orange", name: title },
        ];
      }),
    } },
    { kind: "work", title: "Change over to the train", body: [
      "This is a useful tool. You may watch any crash from any steadily moving train, and the laws must still work. Try it: a 1 kg cart at 5 m/s hits a 4 kg cart at rest, and they stick. On the ground the total is 5 and the mass is 5 kg, so they go on at 5 / 5 = 1 m/s. You sit in a train that goes the same way at 2 m/s.",
    ], sketch: {
      kind: "free", after: 1, shows: "The same two carts before the crash, seen twice. From the ground the cart of 1 kg goes to the right at 5 meters per second and the cart of 4 kg rests. From the train the first goes to the right at 3 and the second to the left at 2",
      parts: [
        { line: [[-3.3, 0], [3.4, 0]], tone: "quiet", weight: "thin" }, { text: "from the ground", at: [0, 1.75], name: "ground" }, ...cart(-2.6, 0, 0.95, "1 kg", "blue", "first"), ...cart(2.2, 0, 1.9, "4 kg", "gold", "second"),
        { arrow: [[-2.08, 0.62], [-0.08, 0.62]], tone: "orange", label: "5 m/s", side: "above", name: "ground, first" },
        { line: [[-3.3, -2.7], [3.4, -2.7]], tone: "quiet", weight: "thin" }, { text: "from the train", at: [0, -0.95], name: "train" }, ...cart(-2.6, -2.7, 0.95, "1 kg", "blue", "firstSeen"), ...cart(2.2, -2.7, 1.9, "4 kg", "gold", "secondSeen"),
        { arrow: [[-2.08, -2.08], [-0.88, -2.08]], tone: "orange", label: "3 m/s", side: "above", name: "three" }, { arrow: [[1.25, -2.08], [0.45, -2.08]], tone: "purple", name: "two" }, { text: "−2 m/s", at: [0.55, -1.66], tone: "purple", name: "two" },
      ],
    }, lines: [
      { do: "The first cart: 5 − 2 = 3 m/s", why: "To change over, subtract the train's velocity from every velocity. A cart going at 5 m/s, seen from a train going the same way at 2 m/s, goes at 3. In each second it gets 5 m farther and you get 2.", point: ["first", "firstSeen", "+three"] },
      { do: "The second cart: 0 − 2 = −2 m/s", why: "It stands on the ground, and for you it slides backward, as houses and trees do.", ask: "The second cart is at rest on the ground. What does it do for you?", point: ["second", "secondSeen", "+two"] },
      { do: "Total before: on the ground 5, for you 1 × 3 + 4 × (−2) = −5", why: "The total momentum is then a different number.", point: ["train", "firstSeen", "secondSeen", "three", "two"] },
      { do: "The difference: (1 + 4) × 2 = 10", why: "Each kilogram loses 2 when we change over. So the total is smaller by the whole mass times the speed of the train." },
      { do: "Total after: on the ground 5, for you 5 × (1 − 2) = −5", why: "The mass is the same as before, so the total is again smaller by 10." },
    ], end: "It is smaller by the same amount before and after the crash. So if momentum is conserved for people on the ground, it is conserved for you as well." },
    { kind: "read", title: "Momentum from pure symmetry", body: [
      "Can we get to momentum without the third law? If a second road, quite different from the first, leads to the same place, we can trust the place much more. This road uses only one thought: what is alike must behave alike.",
      "Put a squeezed spring between two identical blocks at rest and let it go. Left and right are alike in every way. So there is no reason for one block to leave faster than the other. They part at equal speeds.",
      "Now the reverse. Two identical lumps of clay fly at each other, each at speed v, and stick. By the same argument they must stop dead. If they drifted left, why not right?",
      "That does not sound like much. But now watch the same crash from a train.",
    ] },
    { kind: "work", title: "The same crash from the train", body: [
      "Two lumps of mass m fly at each other, each at speed v, and stop dead. Your train keeps pace with one of the lumps, the one that goes to the right. So the train does v to the right as well. In the sketch your lump is the blue one.",
    ], sketch: {
      kind: "free", after: 1, shows: "Two rows, each before and after the crash. On the ground two equal lumps come toward each other at the same speed and then stand still. From the train the blue lump rests, the other comes in at twice the speed, and the double lump moves to the left at the single speed",
      parts: [
        { text: "before", at: [2, 1.75], name: "heads" }, { text: "after", at: [7.4, 1.75], name: "heads" }, { line: [[5.05, 1.9], [5.05, -3]], dash: true, tone: "quiet", weight: "thin" }, { text: "ground", at: [-1.75, 0], name: "ground" }, { text: "train", at: [-1.75, -2.3], name: "train" },
        { circle: [0, 0], r: 0.42, fill: true, tone: "blue", name: "ground, blue" }, { circle: [4, 0], r: 0.42, fill: true, tone: "gold", name: "ground, gold" }, { arrow: [[0.42, 0], [1.52, 0]], tone: "orange", label: "v", side: "above", name: "ground, blue" }, { arrow: [[3.58, 0], [2.48, 0]], tone: "orange", label: "v", side: "above", name: "ground, gold" },
        { circle: [7.4, 0], r: 0.42, fill: true, tone: "blue", name: "ground, stopped" }, { circle: [8.2, 0], r: 0.42, fill: true, tone: "gold", name: "ground, stopped" },
        { circle: [0, -2.3], r: 0.42, fill: true, tone: "blue", name: "mine" }, { circle: [4, -2.3], r: 0.42, fill: true, tone: "gold", name: "other" }, { arrow: [[3.58, -2.3], [1.38, -2.3]], tone: "orange", label: "2 v", side: "above", name: "other" },
        { circle: [7.4, -2.3], r: 0.42, fill: true, tone: "blue", name: "double" }, { circle: [8.2, -2.3], r: 0.42, fill: true, tone: "gold", name: "double" }, { arrow: [[6.98, -2.3], [5.88, -2.3]], tone: "orange", label: "v", side: "above", name: "double" },
      ],
    }, lines: [
      { do: "Your lump: v − v = 0", why: "That lump now seems to stand still.", point: ["blue", "+mine"] },
      { do: "The other lump: −v − v = −2 v", why: "It goes to the left, so its velocity is −v on the ground. Subtract the v of the train. The other comes in at 2 v.", point: ["gold", "+other"] },
      { do: "The double lump after the crash: 0 − v = −v", why: "At rest on the ground, it moves past you at v.", ask: "On the ground the two lumps have stopped. What do you see?", point: ["stopped", "+double"] },
      { do: "Before: m × 2 v. After: 2 m × v", why: "One unit of mass at speed 2 v has become two units at speed v. We leave out the minus signs, since both go the same way.", point: ["other", "double"] },
      { do: "2 m v = 2 m v", why: "The product is the same." },
    ], end: "Mass times velocity has come through the crash unchanged. And we have not said a word about forces." },
    { kind: "number", question: "Two equal lumps fly at each other, each at 3 m/s, and stick. You ride in a train that keeps pace with one of them. How fast does the stuck pair move past you?", answer: 3, unit: "m/s", hint: "First ask what the pair does as seen from the ground. Then ask how fast you are moving.", why: "On the ground the pair stands still, and you go past it at 3 m/s. For you, one lump at 6 m/s has become two lumps at 3 m/s: twice the mass, half the speed. We need just that in the next step." },
    { kind: "work", title: "Unequal blocks", body: [
      "Those lumps were equal. What about one block against two? Set three equal blocks A, B and C in a row on smooth ice. Put the squeezed spring between A and B. Put sticky tape on C, facing B, with a tiny gap between them, as in the top row of the sketch. The tape is the pink line. Let the spring go.",
    ], sketch: {
      kind: "free", after: 1, shows: "Three equal blocks in a row on ice, at three moments. First a squeezed spring sits between A and B, and C stands close to B with tape on its near side. Then A goes to the left and B to the right, equally fast. Last, B and C stick together and go on at half the speed, while A still goes at the full speed",
      parts: [
        ...([[0, "start"], [-2.2, "one"], [-4.4, "two"]] as const).map(([y, name]): Part => ({ line: [[-4, y], [3.6, y]], tone: "quiet", weight: "thin", name })),
        ...([[-1.35, 0, "A", "start"], [0.45, 0, "B", "start"], [1.72, 0, "C", "start"], [-1.5, -2.2, "A", "one"], [0.6, -2.2, "B", "one"], [1.72, -2.2, "C", "one"], [-2.9, -4.4, "A", "two"], [1.36, -4.4, "B", "two"], [2.36, -4.4, "C", "two"]] as const).map(([x, y, label, name]): Part => ({ line: [[x - 0.5, y], [x + 0.5, y], [x + 0.5, y + 1], [x - 0.5, y + 1]], closed: true, fill: true, tone: label === "A" ? "blue" : "gold", weight: "thin", label, name })),
        { spring: [[-0.85, 0.5], [-0.05, 0.5]], turns: 5, name: "start" }, ...([[1.2, 0, "start"], [1.2, -2.2, "one"], [1.86, -4.4, "two"]] as const).map(([x, y, name]): Part => ({ line: [[x, y + 0.12], [x, y + 0.88]], weight: "thick", tone: "pink", name })),
        { arrow: [[-2, -1.7], [-3.3, -1.7]], tone: "orange", label: "v", side: "above", name: "one" }, { arrow: [[0.6, -0.95], [1.9, -0.95]], tone: "orange", label: "v", side: "right", name: "one" },
        { arrow: [[-3.4, -3.9], [-4.7, -3.9]], tone: "orange", label: "v", side: "above", name: "two" }, { arrow: [[2.86, -3.9], [3.51, -3.9]], tone: "orange", label: "½ v", side: "right", name: "two" },
      ],
    }, lines: [
      { do: "A leaves to the left at v, B to the right at v", why: "A and B are equal, so they part at equal speeds.", point: ["+one"] },
      { do: "B hits C and sticks: together ½ v", why: "C is at rest. We have just seen from the train what that does: one block at some speed becomes two blocks at half that speed.", ask: "B runs into C, which is at rest. How fast do the two go on?", point: ["+two"] },
      { do: "So one block at v, and a double block at ½ v", why: "The gap was tiny, so B and C were as good as one block from the start. In the end the spring has pushed a single block and a double one apart from rest.", point: ["start", "two"] },
      { do: "m × v to the left, 2 m × ½ v to the right", why: "The products match again.", point: ["two"] },
    ], end: "Twice the mass, half the speed. Go on adding blocks like this and you get m v for any masses." },
    { kind: "work", title: "Going deeper: one block against three", body: [
      "How do you go on adding blocks? Let us do one more, to see it. First we need to know what happens when a single block runs into a double one at rest. The sketch grows with the lines below, row by row.",
    ], sketch: {
      kind: "free", after: 1, shows: "Four rows of blocks. Film: a single block goes to the right at v, a double block comes toward it at half of v. Train: the single one comes at 3/2 v, the double one rests. After: the three go on together at half of v. Again: the single block goes to the left at v, a triple one to the right at a third of v",
      parts: ([
        ["film", 0, [[-2.6, 1, 1.2, "v"], [1.6, 2, -0.6, "½ v"]]], ["train", -1.7, [[-2.6, 1, 1.8, "3/2 v"], [1.6, 2, 0, ""]]],
        ["after", -3.4, [[-0.6, 1, 0, ""], [0.3, 2, 0.6, "½ v"]]], ["again", -5.1, [[-1.6, 1, -1.2, "v"], [0.3, 3, 0.4, "⅓ v"]]],
      ] as const).flatMap(([name, y, lumps]): Part[] => [
        { text: name, at: [-4.3, y + 0.4], name }, { line: [[-3.3, y], [4.4, y]], tone: "quiet", weight: "thin", name },
        ...lumps.flatMap(([x, count, way, label]): Part[] => [
          ...Array.from({ length: count }, (_, i) => bar(x + 0.9 * i, y, 0.9, 0.8, count > 1 ? "gold" : "blue", name)),
          ...(way ? [{ arrow: way > 0 ? [[x + 0.9 * count, y + 0.4], [x + 0.9 * count + way, y + 0.4]] : [[x, y + 0.4], [x + way, y + 0.4]], tone: "orange", label, side: Math.abs(way) > 1 ? "above" : way > 0 ? "right" : "left", name } satisfies Part] : []),
        ]),
      ]),
    }, lines: [
      { do: "Film backward: one at v and two at ½ v meet and stop", why: "Take the last result, a spring that pushes a single block and a double one apart, and run the film backward. The two come together, press the spring flat, and stand still. Let a latch hold the spring, and the three are one lump.", point: ["film"] },
      { do: "From the train: the double one at rest, the single one at v + ½ v = 3/2 v", why: "Now ride along with the double block. It goes at ½ v, and the single one comes the other way.", point: ["film", "+train"] },
      { do: "After the crash: three blocks at ½ v", why: "On the ground they stand still, so from the train they go past at the speed of the train.", point: ["+after"] },
      { do: "A third of the speed: ½ v is a third of 3/2 v", why: "So one block that runs into two at rest goes on with them at a third of its speed.", ask: "The single block came with 3/2 v. How does ½ v compare with that?", point: ["train", "after"] },
      { do: "Spring again: A at v, and three blocks at ⅓ v", why: "Now put a double block in the place of C, with a small spring and a latch to catch B. B sets off at v, hits the double block, and the three go on at a third of v.", point: ["+again"] },
      { do: "m × v to the left, 3 m × ⅓ v to the right", why: "Again the products match.", point: ["again"] },
    ], end: "With this result you can do four blocks, and so on. Every time, mass times velocity is the same on both sides." },
    { kind: "read", title: "What we had to assume", body: [
      "We used no third law, but we did assume two things. Two equal blocks together count as exactly twice the mass. And changing trains means just adding or subtracting a speed. (Whoever goes on to three blocks and more also takes it that a film of the blocks may run backward.)",
      "Only experiment can say if that is so. For everyday things it is.",
    ] },
    { kind: "work", title: "A train where the total is zero", body: [
      "Trains can also solve problems. A 1 kg cart at 3 m/s hits a 2 kg cart at rest, and they bounce perfectly. What are the speeds after?",
      "Now there are two unknown speeds, and the total momentum is only one number. The trick is to choose the train from which the total momentum is zero.",
    ], lines: [
      { do: "On the ground: total 1 × 3 = 3, mass 1 + 2 = 3 kg", why: "The second cart is at rest and adds no momentum, but it adds its mass." },
      { do: "Ride along at 1 m/s", why: "A train at 1 m/s takes 1 off every velocity, and so 3 × 1 off the total. That leaves zero.", ask: "Each 1 m/s of the train takes away the whole mass times 1. How fast must it go to take away all 3?" },
      { do: "The carts come in at 3 − 1 = 2 and 0 − 1 = −1 m/s", why: "Subtract the speed of the train from both." },
      { do: "The momenta are 1 × 2 = 2 and 2 × (−1) = −2", why: "The total is zero, as we wanted." },
    ], end: "From here the crash looks as even as it can be: two equal and opposite momenta meet." },
    { kind: "work", title: "The bounce, seen from there", body: [
      "Stay on this train. The carts come in at 2 and −1 m/s, as in the top row of the sketch. How do they leave?",
    ], sketch: {
      kind: "free", after: 1, shows: "The two carts in three rows. Coming in, seen from the train: the cart of 1 kg goes to the right at 2, the cart of 2 kg to the left at 1. Going out, seen from the train: each goes the other way at the same speed. Going out, seen from the ground: 1 to the left and 2 to the right",
      parts: [
        ...([[0, "in"], [-2.4, "out"], [-4.8, "ground"]] as const).map(([y, name]): Part => ({ line: [[-3.7, y], [3.9, y]], tone: "quiet", weight: "thin", name })),
        { text: "coming in", at: [0.1, 1.5], name: "in" }, ...cart(-3, 0, 1.15, "1 kg", "blue", "in"), ...cart(3.05, 0, 1.5, "2 kg", "gold", "in"), { arrow: [[-2.42, 0.62], [-0.82, 0.62]], tone: "orange", label: "2 m/s", side: "above", name: "in" }, { arrow: [[2.3, 0.62], [1.5, 0.62]], tone: "purple", label: "−1 m/s", side: "left", name: "in" },
        { text: "going out", at: [0.1, -0.9], name: "out" }, ...cart(-0.85, -2.4, 1.15, "1 kg", "blue", "out"), ...cart(1.2, -2.4, 1.5, "2 kg", "gold", "out"), { arrow: [[-1.43, -1.78], [-3.03, -1.78]], tone: "purple", label: "−2 m/s", side: "above", name: "out" }, { arrow: [[1.95, -1.78], [2.75, -1.78]], tone: "orange", label: "1 m/s", side: "right", name: "out" },
        { text: "from the ground", at: [0.1, -3.3], name: "ground" }, ...cart(-0.85, -4.8, 1.15, "1 kg", "blue", "ground"), ...cart(1.2, -4.8, 1.5, "2 kg", "gold", "ground"), { arrow: [[-1.43, -4.18], [-2.23, -4.18]], tone: "purple", label: "−1 m/s", side: "left", name: "ground" }, { arrow: [[1.95, -4.18], [3.55, -4.18]], tone: "orange", label: "2 m/s", side: "above", name: "ground" },
      ],
    }, lines: [
      { do: "The total is still zero", why: "After the bounce the total must still be zero. So m v is equally large for both, and the carts must again go opposite ways, the light one twice as fast as the heavy one." },
      { do: "Movement energy: ½ × 1 × 2² + ½ × 2 × 1² = 2 + 1 = 3 J", why: "This is ½ m v² for both. In a perfect bounce no movement energy is lost. So afterward it must be 3 J again.", point: ["in"] },
      { do: "At 4 and 2 m/s: 12 J. At 1 and ½ m/s: 0.75 J", why: "The light one twice as fast as the heavy one: there are many speeds like that. But they give a wrong energy. So the speeds can be neither larger nor smaller than before." },
      { do: "Left over: 2 and −1, or −2 and 1", why: "These are the only two ways to have the old speeds and the total zero.", ask: "Which velocities have the right sizes and a total momentum of zero?" },
      { do: "−2 and 1 m/s", why: "The first way is how they came in. It would mean that the carts pass through each other, and they cannot. So only one answer is left: each keeps its speed and turns around.", point: ["in", "+out"] },
      { do: "On the ground: −2 + 1 = −1 and 1 + 1 = 2 m/s", why: "Step off the train by adding 1 to each.", point: ["out", "+ground"] },
    ] },
    { kind: "try", title: "Solve a bounce from a train", body: ["We expect that the light cart comes back at 1 m/s and the heavy one leaves at 2 m/s. Now run it and see. Then choose other masses, find the train with the total zero, and work out the bounce before you run it."],
      demo: { module: "collision", params: { mass1: 1, mass2: 2, bounciness: 1, velocity1: 3, velocity2: 0 }, sliders: ["mass1", "mass2", "velocity2", "bounciness"] },
      saw: "The orange cart comes back at 1 m/s and the green one leaves at 2 m/s, as we worked out: −2 + 1 = −1, and 1 + 1 = 2. The momentum is 3 before, and −1 + 4 = 3 after." },
    { kind: "read", title: "Put it to the test", body: [
      "An argument is not a fact. To check it we need carts without friction. Teachers use an air track: a long rail full of tiny holes, with air blowing out, so that the carts float on a thin cushion.",
      "Tie two carts together with a squeezed spring between them and burn the thread. Do you need a clock? Not even that. Equal carts, let go in the middle, should hit the two ends at the same moment, and you hear one click.",
      "If one cart has twice the mass, it should go half as fast. So start at a point where the light cart has twice as far to go, as in the sketch. On a track of 3 m that is 2 m for the light cart and 1 m for the heavy one. Twice the way at twice the speed takes the same time. One click again.",
      "It works for springs, magnets, glue and small explosions, always with the same m v.",
    ], sketch: {
      kind: "free", after: 3, shows: "An air track of 3 meters with a stop at each end. The two carts start 2 meters from the left end. The light one goes to the left, and its arrow is twice as long as that of the heavy one, which goes to the right",
      parts: [
        { ground: [[-0.06, 0], [3.06, 0]] }, { line: [[0, 0], [0, 0.42]], weight: "thick", name: "ends" }, { line: [[3, 0], [3, 0.42]], weight: "thick", name: "ends" }, { line: [[2, 0.95], [2, 0]], dash: true, tone: "quiet", label: "start", side: "above", name: "start" },
        { line: [[1.68, 0.05], [1.97, 0.05], [1.97, 0.27], [1.68, 0.27]], closed: true, fill: true, tone: "blue", weight: "thin", name: "light" }, { line: [[2.03, 0.05], [2.47, 0.05], [2.47, 0.33], [2.03, 0.33]], closed: true, fill: true, tone: "gold", weight: "thin", name: "heavy" },
        { arrow: [[1.9, 0.52], [1.1, 0.52]], tone: "blue", label: "light", side: "above", name: "light" }, { arrow: [[2.1, 0.52], [2.5, 0.52]], tone: "gold", name: "heavy" }, { text: "heavy", at: [2.36, 0.66], tone: "gold", name: "heavy" },
        { span: [[0, 0], [2, 0]], away: -30, label: "2 m" }, { span: [[2, 0], [3, 0]], away: -30, label: "1 m" },
      ],
    } },
    { kind: "read", title: "What does “equal mass” mean?", body: [
      "It also gives you a way to compare masses without any scales: let two things push each other apart, and see how fast each one goes. If one goes three times as fast, it has a third of the mass.",
      "That even tells us what “equal mass” means for a block of copper and a block of aluminum, which are not alike at all. Call the masses equal if the two fly apart at equal speeds.",
      "Then nature still has to play along. The same two blocks must also stop dead when they meet head-on at equal speeds and stick. They do. No rule of logic says that they must. We know it from trying.",
    ] },
    { kind: "number", question: "An air track is 2 m long. A 1 kg cart and a 3 kg cart start at one place and are pushed apart by a spring. Both should hit the ends of the track at the same time. How far must the start be from the end that the light cart runs to?", answer: 1.5, unit: "m", hint: "The light cart goes 3 times as fast, so in the same time it goes 3 times as far.", why: "Split 2 m into 4 equal parts. The light cart covers 3 of them, 1.5 m, while the heavy one covers 1, 0.5 m." },
    { kind: "work", title: "What happens to the energy?", body: [
      "Momentum comes through every crash unchanged. Does the movement energy as well? Movement energy is ½ m v². Let a lump at speed v hit an equal lump at rest and stick. We know that the two go on at ½ v. The sketch shows both quantities as bars, in numbers.",
    ], sketch: {
      kind: "free", after: 1, shows: "Bars for the movement energy and the momentum, before and after the crash. The movement energy is 36 joules before and 18 joules after, so half of its bar is missing. The momentum is 12 both times",
      parts: [
        { text: "movement energy", at: [3, 1.35], tone: "gold", name: "first" }, { text: "before", at: [-1.2, 0.4], name: "first" }, bar(0, 0, 6, 0.8, "gold", "first"), { text: "36 J", at: [3, 0.4], tone: "gold", name: "first" },
        { text: "after", at: [-1.2, -0.7], name: "second" }, bar(0, -1.1, 3, 0.8, "gold", "second"), { text: "18 J", at: [1.5, -0.7], tone: "gold", name: "second" },
        { line: [[3.08, -1.1], [6, -1.1], [6, -0.3], [3.08, -0.3]], closed: true, dash: true, tone: "orange", name: "second" }, { text: "missing", at: [4.55, -0.7], tone: "orange", name: "second" },
        { text: "momentum", at: [3, -2.15], tone: "blue", name: "p" }, { text: "before", at: [-1.2, -3.1], name: "p" }, bar(0, -3.5, 3, 0.8, "blue", "p"), { text: "12", at: [1.5, -3.1], tone: "blue", name: "p" },
        { text: "after", at: [-1.2, -4.2], name: "p" }, bar(0, -4.6, 3, 0.8, "blue", "p"), { text: "12", at: [1.5, -4.2], tone: "blue", name: "p" },
      ],
    }, lines: [
      { do: "Before: ½ × 2 × 6² = 36 J", why: "Try it with numbers first. A lump of 2 kg comes in at 6 m/s.", point: ["first"] },
      { do: "After: ½ × 4 × 3² = 18 J", why: "Now 4 kg go on at 3 m/s. The momentum is 12 before and 12 after, but half of the movement energy is missing.", point: ["+p", "first", "+second"] },
      { do: "The mass counts 2 times, the speed squared ¼ times", why: "Is it always half? The mass that moves has doubled, but the square of the speed has dropped to a quarter, because ½ × ½ = ¼.", ask: "For any lump: the speed drops to a half. What happens to its square?" },
      { do: "2 × ¼ = ½", why: "Twice a quarter is a half. So half of the energy has gone from the movement we can see." },
    ], end: "It is now heat, sound and bent clay. Could momentum hide there too? No. The jiggling atoms of the warm clay move in all directions, and as many to the left as to the right. So their momenta cancel. But their energies have no direction, and all add up." },
    { kind: "read", title: "Perfect bounces", body: [
      "Hard steel balls lose very little. They squeeze a tiny bit, like stiff springs, and spring back. A perfect bounce, with no movement energy lost, is called elastic.",
      "The bounciness in the experiment is the speed at which the carts part, divided by the speed at which they met. It is 1 for elastic and 0 for sticking.",
      "Look back at our bounce. The carts met at 3 m/s, for one did 3 and the other stood still. Afterward they went at −1 and 2: in each second one got 1 m to the left and the other 2 m to the right. So they moved apart at 3 m/s. And 3 / 3 is 1. Had they parted at only 1.5 m/s, the bounciness would be 0.5.",
    ] },
    { kind: "read", title: "When single atoms bounce", body: [
      "Now go down to single atoms. When two atoms of helium meet gently, the bounce is perfectly elastic. It has to be. The lost energy of a lump goes into heat, and heat is the jiggling of atoms. A single atom has no smaller parts that can jiggle a little.",
      "In a harder crash an atom can take up energy inside itself or give off light, but only in certain fixed amounts. Then movement energy is lost after all. Momentum never is, if you count the light.",
    ] },
    { kind: "number", question: "A 1 kg lump at 4 m/s hits a 3 kg lump at rest and they stick. How much movement energy turns into other forms?", answer: 6, unit: "J", hint: "Find the speed after from momentum. Then compare ½ m v² before and after.", why: "They go on at 4 ÷ 4 = 1 m/s. Before: ½ × 1 × 16 = 8 joules. After: ½ × 4 × 1 = 2. So 6 joules became heat, sound and bending." },
    { kind: "ask", question: "A gliding puck hits an identical puck at rest, straight on, and the bounce is perfectly elastic. What happens?", answer: 0, options: [
      { text: "The first stops and the second leaves at the full speed", why: "Right. That keeps both m v and ½ m v² the same. Nothing else does, except passing straight through." },
      { text: "Both go on at half the speed", why: "The momentum is right. But the movement energy would be only half of what it was, so that is not an elastic bounce." },
      { text: "The first bounces back at the full speed and the second stays put", why: "Then the total momentum would change from m v to −m v. That happens with a wall, which is fixed to the Earth." },
    ] },
    { kind: "number", question: "A 60 kg skater at rest throws a 3 kg ball forward at 10 m/s over the ice. How fast does the skater slide back?", answer: 0.5, unit: "m/s", hint: "The total was zero, so the skater's momentum backward equals the ball's forward, 3 × 10.", why: "30 / 60 = 0.5 m/s. A gun kicks back for the same reason." },
    { kind: "read", title: "Rockets push on nothing", body: [
      "Give the skater a huge sack of balls. Each throw adds a little speed. That is a rocket.",
      "It does not push against air or the ground. It throws gas backward, the gas carries momentum one way, and the rocket gains the same amount the other way. In empty space it works even better, since there is no air to push through.",
      "But what presses on the rocket? The gas itself. In the engine the hot gas presses on the walls all around. The blue pushes on the two sides cancel. At the back there is an opening and no wall. So nothing balances the push on the front wall, the orange arrow in the sketch, and it drives the rocket on.",
    ], sketch: {
      kind: "free", after: 3, shows: "The engine of a rocket, cut open. Gas presses on both side walls, to the left and to the right, and these two pushes cancel. It presses upward on the front wall. Below there is no wall, and the gas streams out",
      parts: [
        { line: [[-1.15, -0.1], [-1.15, 2.6], [0, 4.1], [1.15, 2.6], [1.15, -0.1]], tone: "quiet", weight: "thin", name: "rocket" }, { line: [[-1, -0.35], [-0.8, 0.1], [-0.8, 2.1], [0.8, 2.1], [0.8, 0.1], [1, -0.35]], closed: true, weight: "none", fill: true, tone: "gold", name: "gas" }, { line: [[-1, -0.35], [-0.8, 0.1], [-0.8, 2.1], [0.8, 2.1], [0.8, 0.1], [1, -0.35]], weight: "thick", name: "walls" },
        { arrow: [[0, 0.95], [0, 2.02]], tone: "orange", weight: "thick", name: "front" }, { arrow: [[-0.15, 1.15], [-0.74, 1.15]], tone: "blue", name: "sides" }, { arrow: [[0.15, 1.15], [0.74, 1.15]], tone: "blue", name: "sides" },
        ...[-0.5, 0, 0.5].map((x): Part => ({ arrow: [[x, 0.25], [x * 1.3, -1.1]], tone: "gold", dash: true, weight: "thin", name: "gas" })),
        { line: [[0.9, 2.1], [1.4, 2.1]], tone: "orange", weight: "thin", name: "front" }, { text: "front wall", at: [2.4, 2.1], tone: "orange", name: "front" }, { text: "opening", at: [2.05, -0.35], name: "opening" }, { text: "gas", at: [0, -1.4], tone: "gold", name: "gas" },
      ],
    } },
    { kind: "work", title: "One puff of gas", body: [
      "Say the rocket has mass M and throws out a little gas of mass m at speed u, as seen from the rocket. How much speed does it gain? The arrows in the sketch are momenta.",
    ], sketch: {
      kind: "free", after: 1, shows: "A rocket of mass M and behind it a puff of gas of mass m. The gas carries the momentum m u backward, to the left. The rocket has gained the same momentum m u forward, to the right",
      parts: [
        { thing: "rocket", at: [0.4, 0], size: 1.7, turn: -90, name: "rocket" }, { text: "M", at: [1.55, 0.95], name: "rocket" }, { circle: [-1.3, 0], r: [0.55, 0.42], fill: true, tone: "gold", name: "gas" }, { text: "m", at: [-1.3, 0], tone: "gold", name: "gas" },
        { arrow: [[-1.85, 0], [-3.65, 0]], tone: "gold", label: "m u", side: "above", name: "gas" }, { arrow: [[2.95, 0], [4.75, 0]], tone: "orange", label: "m u", side: "above", name: "gain" },
      ],
    }, lines: [
      { do: "Fly along beside it: the total is 0", why: "Choose a train that goes just as fast as the rocket before the puff. From there the rocket is at rest, so it has no momentum.", point: ["rocket"] },
      { do: "The gas: m u backward", why: "The gas carries off momentum m u.", point: ["+gas"] },
      { do: "The rocket: m u forward", why: "So the rocket gains m u the other way, and the total stays zero.", ask: "The total was zero. What must the rocket have now?", point: ["gas", "+gain"] },
      { do: "Gain in speed: m u / M", why: "Divide by its mass, and the gain in speed is m u / M. (After the puff the mass is a tiny bit less than M. For a small puff that hardly counts.)", point: ["rocket", "gain"] },
      { do: "10 × 3,000 / 4,000 = 7.5 m/s", why: "Try it: 10 kg of gas at 3,000 m/s, from a rocket of 4,000 kg." },
      { do: "10 × 3,000 / 2,000 = 15 m/s", why: "Later, when half of the rocket has been burned. The same puff of gas counts for more as the rocket gets lighter, since M in the formula has shrunk." },
    ], end: "You can also read m u / M as u times m / M: the speed of the gas, times the share of the rocket that was just thrown out." },
    { kind: "work", title: "Every halving adds the same speed", body: [
      "Now add up all the tiny gains. (Each gain is seen from a train that goes along with the rocket. Changing trains only adds speeds, so for someone on the ground the gains add up.) Each is u times the share m / M of the rocket that was just thrown out. So we need the sum of the shares, while the rocket shrinks. Take one that shrinks from 8 tons to 4.",
      "In the sketch a bar is the whole rocket. The orange slices are thrown out from the top, and beside each stands its share.",
    ], sketch: {
      kind: "free", after: 2, shows: "Two bars. The left one is 8 tons tall and cut into slices of 1 ton, of which the upper four are thrown out. The right one is 4 tons tall and cut into slices of half a ton. It looks just like the left one at half the height, and its upper four slices have the same shares",
      parts: ([[0, 0.75, "8 tons", "first"], [4, 0.375, "4 tons", "second"]] as const).flatMap(([x, high, label, name]): Part[] => [
        ...[0, 1, 2, 3, 4, 5, 6, 7].map((i): Part => ({ line: [[x, i * high], [x + 1.5, i * high], [x + 1.5, (i + 1) * high], [x, (i + 1) * high]], closed: true, fill: true, tone: i > 3 ? "orange" : "blue", weight: "thin", name })),
        ...["1/5", "1/6", "1/7", "1/8"].map((text, i): Part => ({ text, at: [x + 1.95, (i + 4.5) * high], small: true, tone: "orange", name })), { span: [[x, 0], [x, 8 * high]], away: 14, label, side: "left", name },
      ]),
    }, lines: [
      { do: "Puffs of 1 ton: 1/8 + 1/7 + 1/6 + 1/5 = 0.63", why: "A coarse try. The first puff is 1 ton of 8. Then 7 tons are left, so the next one is 1 ton of 7, and so on until 4 are left.", point: ["first"] },
      { do: "Puffs of 0.1 tons: 0.687", why: "Real puffs are small. With 40 small ones, from 0.1/8 to 0.1/4.1, a computer finds this." },
      { do: "Smaller and smaller puffs: 0.693", why: "The sum settles, as the sum of the strips did when they got thin. For one halving the shares add up to about 0.69, so that speed is 0.69 u." },
      { do: "4 tons to 2, puffs of ½ ton: ½/4 + ½/3.5 + ½/3 + ½/2.5", why: "Now the next halving, with puffs half as large. Every number is half of what it was, above the line and below it. So these are the shares 1/8, 1/7, 1/6 and 1/5 once more. The right bar is the left one at half the height.", ask: "Now it shrinks from 4 tons to 2. Is this sum larger or smaller than the first?", point: ["+second"] },
      { do: "Every halving: 0.69 u", why: "Shrinking from 8 tons to 4 takes the same row of shares as shrinking from 4 tons to 2. So every time the total mass halves, the rocket gains the same extra speed.", point: ["first", "second"] },
      { do: "8 → 4 → 2 → 1 tons: 3 × 0.69 u = 2.07 u", why: "Three halvings, three times the same gain." },
    ] },
    { kind: "read", title: "The function that counts halvings", body: [
      "So the speed does not depend on how much fuel there is in tons. It depends on how often the mass has halved. We need a function that counts that.",
      "A function that grows by the same amount each time its number doubles is called a logarithm. The one that adds up just these tiny shares is the natural logarithm, written ln:",
      "final speed = u × ln(M₀ / M₁)",
      "Here M₀ is the mass at launch and M₁ the mass at the end. So M₀ / M₁ says how many times heavier the rocket was at the start. The ln of 2 is 0.69, the ln of 4 is two times that, and the ln of 8 three times that.",
      "Try it. The gas leaves at 3 km/s, and the rocket shrinks from 8 tons to 2. Then M₀ / M₁ is 4, which means two halvings. So the final speed is 3 × 2 × 0.693 = 4.2 km/s. In the sketch each halving brings half of that.",
      "For numbers in between, such as 3, your calculator has a key ln. A later lesson, on algebra, shows how such numbers are worked out.",
    ], sketch: {
      kind: "free", after: 5, shows: "The mass of the rocket as three bars: 8 tons, then half of that, then half again. The speed below them goes from 0 to 2.1 and to 4.2 kilometers per second",
      parts: [
        ...[8, 4, 2].flatMap((tons, i): Part[] => [
          bar(3.3 * i, 0, 1.2, 0.4 * tons, "blue", "mass"), { text: `${tons} tons`, at: [3.3 * i + 0.6, 0.4 * tons + 0.4], tone: "blue", name: "mass" }, { text: ["0 km/s", "2.1 km/s", "4.2 km/s"][i], at: [3.3 * i + 0.6, -0.55], tone: "orange", name: "speed" },
        ]),
        ...[0, 1].map((i): Part => ({ arrow: [[3.3 * i + 1.45, 0.35], [3.3 * i + 3.05, 0.35]], tone: "ink", weight: "thin", label: "half", side: "above", name: "halving" })), { line: [[-0.4, 0], [8.2, 0]], tone: "quiet", weight: "thin", name: "floor" },
      ],
    } },
    { kind: "try", title: "Why rockets are mostly fuel", body: ["The graph shows the speed a rocket reaches from rest, far from any planet. Change the exhaust speed and the mass ratio. What ratio do you need for a low orbit around the Earth?"],
      demo: { plot: "rocket" },
      saw: "With exhaust at 3 km/s, a rocket that is three quarters fuel gets to 4.2 km/s. For 7.8 km/s it needs a mass ratio between 13 and 14. Count the halvings: each brings 2.1 km/s, so three of them are not enough and four are too many. And a ratio of 13 means that of 13 tons at launch 12 are fuel. A real launch needs more, because gravity and air fight back. That is why rockets drop their empty tanks on the way up." },
    { kind: "ask", question: "A rocket with exhaust at 3 km/s burns down to a quarter of its launch mass. You may double one thing: the speed of the exhaust, or the launch mass, by adding fuel. Which gives the higher final speed?", answer: 1, options: [
      { text: "Doubling the launch mass, since there is much more fuel to throw", why: "There is, but most of it is spent on pushing the rest of the fuel. Burning it off is one more halving of the mass, and each halving adds only 0.69 × 3, about 2.1 km/s." },
      { text: "Doubling the speed of the exhaust", why: "Right. The exhaust speed multiplies the whole formula, so the final speed doubles too, from 4.2 to 8.3 km/s. Doubling the launch mass adds just one more halving and gives 6.2." },
      { text: "Both the same, since the gas carries twice the momentum either way", why: "The gas must also push the fuel that has not burned yet. The formula shows it: the exhaust speed stands in front and multiplies, while the mass sits inside the logarithm, where doubling only adds." },
    ] },
    { kind: "read", title: "When m v is no longer enough", body: [
      "Push things close to the speed of light, which we call c, and the sum of m v is no longer conserved. Is the law dead? No. Our formula for momentum was only nearly right.",
      "One of the things we assumed, that you change trains by just adding a speed, fails up there. We used it to get m v, so m v fails with it. The lesson on special relativity shows why.",
      "The formula that works at every speed is:",
      "p = m v / √(1 − v²/c²)",
      "Read it from the inside. v/c is the speed as a share of the speed of light, and v²/c² is that share squared. For everyday speeds it is nearly nothing, so 1 − v²/c² is nearly 1, and its root too.",
      "In words: the old m v, divided by a number that is almost 1 for everyday speeds and shrinks toward zero as v nears c. With this p, momentum is conserved again, in every crash ever measured.",
    ] },
    { kind: "try", title: "Near the speed of light", body: ["The graph shows the old m v and the new p. Slide the speed and compare."],
      demo: { plot: "fastmomentum" },
      saw: "At 0.6 of light speed the true momentum is 0.75 on this scale, not 0.6. At 0.99 Newton is short by a factor of seven. At the speed of a jet plane you could never tell the difference." },
    { kind: "work", title: "The new formula in numbers", body: [
      "Where do the 0.75 and the seven come from? Count speed in shares of c, as the graph does. Then the old m v is as large as the share itself.",
    ], lines: [
      { do: "0.6² = 0.36", why: "This is v²/c² for 0.6 of light speed." },
      { do: "√(1 − 0.36) = √0.64 = 0.8", why: "And this is the root below the line." },
      { do: "0.6 / 0.8 = 0.75", why: "The old m v is 0.6. Divide it by 0.8, and it gets larger." },
      { do: "0.99: √(1 − 0.9801) = √0.0199 = 0.141", why: "The same for 0.99. Now hardly anything is left under the root.", ask: "Will the root be larger or smaller than 0.8 when the speed is 0.99?" },
      { do: "1 / 0.141 = 7.1", why: "The old m v must be divided by 0.141. That makes it seven times as large." },
      { do: "Jet plane: v²/c² = 0.0000000000007", why: "At 250 m/s v/c is less than a millionth, and it is still to be squared. Take that from 1, and nobody could measure the difference." },
    ], end: "The closer to c, the smaller the number we divide by. So the momentum can grow without limit, though the speed always stays below c." },
    { kind: "read", title: "Light and empty space carry it too", body: [
      "Hold two electric charges some way apart, then quickly move one of them closer. It feels a stronger push at once, because it has come nearer to the other. Around the other charge there is a field, and it was already there, waiting at the new place.",
      "But the other cannot know yet. The news travels at the speed of light, which is fast but not infinitely fast. In the sketch it has only come as far as the dotted ring. For that moment the two pushes are not equal and opposite. The third law, in its simple form, fails.",
      "Then the momentum of the two charges together changes, though nothing pushes from outside. Where is the missing momentum? In between, in the electric and magnetic field. Count that, and the total is right at every instant.",
    ], sketch: {
      kind: "free", after: 2, shows: "Two charges that push each other apart. The left one has just been moved to half the distance, and the push on it has become four times as large. The push on the right one is still the old small one. A dotted ring around the left charge shows how far the news has come. It has not reached the right charge yet",
      points: { old: [-1.2, 0], A: [1.6, 0], B: [4.4, 0] },
      parts: [
        { circle: "A", r: 1.45, dash: true, tone: "blue", name: "news" }, { text: "news", at: [1.6, -1.8], tone: "blue", name: "news" }, { circle: "old", r: 0.27, dash: true, tone: "quiet", label: "before", side: "below", name: "old" }, { arrow: [[-1.2, 0.72], [1.5, 0.72]], dash: true, weight: "thin", name: "moved" }, { text: "moved", at: [-0.5, 1.08], name: "moved" },
        { arrow: [[1.3, 0], [-0.3, 0]], tone: "orange", weight: "thick", name: "pushes" }, { arrow: [[4.7, 0], [5.1, 0]], tone: "orange", weight: "thick", name: "pushes" }, { dot: "A", sign: "+" }, { dot: "B", sign: "+", label: "the other", side: "above" },
      ],
    } },
    { kind: "read", title: "Sunlight pushes", body: [
      "A field that carries momentum sounds strange, but you can feel it, just barely. Light is such a field. Sunlight pushes on whatever it hits.",
      "Out here at the Earth's distance from the Sun, on a mirror as large as 15 soccer fields, the push is about 1 newton, the weight of an apple. On one square meter it is only about 9 millionths of a newton. A mirror gets twice the push that a black sheet gets, because it does not only stop the light but sends it back. Compare the orange arrows in the sketch.",
      "That is enough to help sweep the dust of a comet into a tail.",
    ], sketch: {
      kind: "pair", after: 2, names: ["A black sheet", "A mirror"],
      left: { kind: "free", shows: "Light comes from the left and ends at a black sheet. The sheet is pushed to the right", parts: [{ wave: [[-2.8, 0.55], [-0.12, 0.55]], tip: true, tone: "gold", name: "light" }, bar(-0.08, -1.2, 0.16, 2.4, "ink", "sheet"), { arrow: [[0.12, 0], [0.92, 0]], tone: "orange", weight: "thick", name: "push" }, { text: "push", at: [0.86, 0.62], tone: "orange", name: "push" }] },
      right: { kind: "free", shows: "Light comes from the left and goes back from a mirror. The push on the mirror is twice as large", parts: [{ wave: [[-2.8, 0.55], [-0.12, 0.55]], tip: true, tone: "gold", name: "light" }, { wave: [[-0.12, -0.55], [-2.8, -0.55]], tip: true, tone: "gold", name: "light" }, bar(-0.08, -1.2, 0.16, 2.4, "blue", "mirror"), { arrow: [[0.12, 0], [1.72, 0]], tone: "orange", weight: "thick", name: "push" }, { text: "push", at: [0.85, 0.62], tone: "orange", name: "push" }] },
    } },
    { kind: "ask", question: "A dish sends a short pulse of radio waves out into space in one direction. So far, nothing out there has felt it. Is momentum still conserved?", answer: 1, options: [
      { text: "No, it is lost until something catches the waves", why: "A law that takes breaks would not be much of a law. Something is on its way, and it carries momentum." },
      { text: "Yes, the waves themselves carry the momentum", why: "Right. The dish gets a tiny push the other way as they leave. Their share travels in the field until something absorbs it." },
      { text: "Yes, because the dish does not feel a push until the waves arrive somewhere", why: "The dish cannot wait. It does not know if the waves will ever hit anything." },
    ] },
    { kind: "read", title: "Where Newton gives up", body: [
      "Inside atoms m v fails once more. There a particle has no exact path, and so no exact velocity to put into the formula. It behaves like a wave, and its momentum depends on how closely the waves are packed:",
      "p = h / λ",
      "Here λ, the Greek letter lambda, is the length of one wave. The letter h stands for Planck's constant, a fixed and very tiny number of nature. In words: the shorter the wave, the larger the momentum. In the sketch the lower λ is half as long as the upper one, and its p is twice as large. It holds for electrons and for light alike.",
      "Why, then, does nobody see the wave of a thrown ball? Because h is so tiny. The ball's wave is far shorter than the core of an atom is wide. But an electron has very little mass and so very little momentum, and its wave in an atom is as long as the way around the atom. There you can never forget it.",
    ], sketch: {
      kind: "free", after: 3, shows: "Two waves, one below the other. The lower one is half as long from crest to crest, and the arrow of its momentum p is twice as long",
      parts: ([[0, 2, 1], [-2.5, 4, 2]] as const).flatMap(([y, waves, p]): Part[] => [
        { wave: [[0, y], [5.2, y]], waves, high: 0.45, tone: "blue", name: "wave" }, { span: [[5.2 / waves / 4, y + 0.45], [(5.2 / waves) * 1.25, y + 0.45]], away: 12, label: "λ", side: "above", name: "length" },
        { arrow: [[6, y], [6 + 1.1 * p, y]], tone: "orange", weight: "thick", label: "p", side: "above", name: "momentum" },
      ]),
    } },
    { kind: "work", title: "Going deeper: how long is the wave of a ball?", body: [
      "Let us work out both waves, that of a ball and that of an electron. In our units h is 6.6 × 10⁻³⁴. We want the length of the wave, so we turn p = h / λ around: λ = h / p.",
    ], lines: [
      { do: "Ball: p = 0.1 × 10 = 1 kg·m/s", why: "A ball of 0.1 kg, thrown at 10 m/s." },
      { do: "λ = 6.6 × 10⁻³⁴ / 1 = 6.6 × 10⁻³⁴ m", why: "This is more than a million million million times smaller than a proton." },
      { do: "Electron: p = 9.1 × 10⁻³¹ × 2.2 × 10⁶ = 2.0 × 10⁻²⁴", why: "An electron has only 9.1 × 10⁻³¹ kg. In a hydrogen atom it goes at something like 2,200 km/s, or 2.2 × 10⁶ m/s." },
      { do: "λ = 6.6 × 10⁻³⁴ / (2.0 × 10⁻²⁴) = 3.3 × 10⁻¹⁰ m", why: "6.6 / 2.0 is 3.3. And for the powers of ten: −34 − (−24) = −10. The atom is about 1 × 10⁻¹⁰ m across, and the way around is about 3 times as long. So one wave just fits around it.", ask: "Will this wave be longer or shorter than that of the ball?" },
    ], end: "So with a thing that you can hold in your hand you will never see the wave, and m v is good enough." },
    { kind: "read", title: "Why the law outlives its proof", body: [
      "Newton's picture of pushes and paths is gone, yet momentum is still conserved. How can the result outlive the laws we got it from? Because it rests on something deeper. As far as anyone can tell, the laws of nature are the same here as over there.",
      "Here is a glimpse of how that leads to our law. Take two charges that push each other apart. The energy stored between them depends on how far apart they are. It does not depend on where in the world the pair is, for the laws are the same everywhere. So shift both together by one small step, say to the right, and the energy stays the same.",
      "Now look at each of them alone. In the sketch both make the same small step, the purple arrow. The one that is pushed to the right goes along with its push, and that gives energy: force times distance. The other is pushed to the left and has to be moved against its push, and that costs energy. In total nothing may change, so gain and cost are equal. The step was the same for both. So the two pushes are equal and opposite, and that is the third law we began with.",
      "The next lesson looks at that idea, and a much later one shows how it leads to conservation of momentum, for waves too.",
    ], sketch: {
      kind: "free", after: 3, shows: "Two charges that push each other apart, the left one to the left and the right one to the right. Below each a small step to the right is drawn. For the left charge it goes against the push, for the right one along with it",
      parts: [
        { arrow: [[-0.3, 0], [-1.7, 0]], tone: "orange", label: "push", side: "above", name: "pushes" }, { arrow: [[3.3, 0], [4.7, 0]], tone: "orange", label: "push", side: "above", name: "pushes" }, { line: [[0.35, 0], [2.65, 0]], dash: true, tone: "quiet", weight: "thin" }, { dot: [0, 0], sign: "+" }, { dot: [3, 0], sign: "+" },
        ...[0, 3].flatMap((x): Part[] => [{ line: [[x, -0.35], [x, -0.95]], dash: true, tone: "quiet", weight: "thin" }, { arrow: [[x, -0.95], [x + 0.75, -0.95]], tone: "purple", label: "step", side: "right", name: "step" }]),
        { text: "costs energy", at: [0.35, -1.7], name: "costs" }, { text: "gives energy", at: [3.35, -1.7], name: "gives" },
      ],
    } },
  ],
  recap: [
    "Forces come in equal and opposite pairs, one on each of two things. So what one gains in momentum, m v, the other loses.",
    "With no outside push, the total momentum never changes, in each direction separately.",
    "It also follows from symmetry and from watching the same crash out of a moving train.",
    "Movement energy can be lost in a crash. Momentum cannot.",
    "Rockets move by throwing mass the other way. Every halving of the mass adds the same speed, 0.69 u.",
    "Near light speed p = m v / √(1 − v²/c²), and fields and light carry momentum too.",
    "What comes next: momentum has a direction, and so have velocity and force. The next lesson is about the arrows that describe them all.",
  ],
};
