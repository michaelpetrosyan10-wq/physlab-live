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
  slug: "momentum", title: "Momentum", question: "What stays the same in every collision?", minutes: 98,
  description: "Learn conservation of momentum with colliding carts, recoil and rockets, why symmetry demands it, and what light has to do with it.",
  steps: [
    { kind: "read", title: "Push and you are pushed", body: [
      "Stand on a skateboard, shove a wall, and you roll away from it. Something must have pushed you to get you moving, and the only thing touching you was the wall. So the wall pushed back.",
      "That's Newton's third law: whenever one thing pushes on another, it gets pushed back just as hard in the opposite direction. It may seem odd that a wall can push at all, but it works like an extremely stiff spring. When you lean on it, it gives by an amount far too small to see, and then it presses back.",
      "The surprising part is “just as hard,” and you can check it with two spring scales. Hook them together, and let a strong person pull on one while a weak person pulls on the other. You might expect the strong person's scale to show more, but whatever the two of them do, the scales always agree. In the drawing they both read 40 N.",
    ], sketch: {
      kind: "free", after: 3, shows: "Two spring scales hooked into each other. A weak person pulls at the left end and a strong one at the right end. Both scales show 40 newtons",
      parts: [
        { line: [[-3.6, 0], [-2.35, 0]], name: "hooks" }, { line: [[2.35, 0], [3.6, 0]], name: "hooks" }, { line: [[-0.35, 0], [0.35, 0]], weight: "thick", name: "hooks" },
        bar(-2.35, -0.5, 2, 1, "blue", "left"), bar(0.35, -0.5, 2, 1, "gold", "right"), { text: "40 N", at: [-1.35, 0], tone: "blue", name: "left" }, { text: "40 N", at: [1.35, 0], tone: "gold", name: "right" },
        { arrow: [[-3.6, 0], [-4.6, 0]], tone: "orange", name: "pulls" }, { arrow: [[3.6, 0], [4.6, 0]], tone: "orange", name: "pulls" }, { text: "weak", at: [-3.9, 0.62], name: "weak" }, { text: "strong", at: [3.75, 0.62], name: "strong" },
      ],
    } },
    { kind: "read", title: "Two pushes on two things", body: [
      "There's a puzzle here. If every push comes with an equal and opposite one, why don't they always cancel, so that nothing ever moves? The answer is that they act on two different things. Your push acts on the wall, and the wall's push acts on you. To find out how you'll move, you add up only the forces on you, and just one of the two is on that list. That's why the drawing shows you and the wall separately, each with the one push it feels.",
      "Suppose your mass is 60 kg and you push the wall with 30 N. Then the wall pushes you with 30 N, and since nothing else pushes you along the floor, you accelerate away from the wall at 30 / 60 = 0.5 m/s².",
      "The wall feels 30 N too, but it's anchored in the ground, so your push would have to move the whole Earth. We'll see later that it actually does, a little.",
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
      { text: "The car, because the truck is so much heavier", why: "The car certainly comes off worse, but not because it's pushed harder. The two pushes are equal, and the same push does far more to a small mass." },
      { text: "Neither, because the two pushes are an equal pair", why: "Right. They stay equal at every instant of the crash. The car still gets the worst of it, because a = F / m, and its mass is so much smaller." },
      { text: "The truck, because it brings more motion into the crash", why: "It may well bring more motion, but that doesn't make its share of the push bigger or smaller. Whatever the car does to the truck, the truck does to the car just as hard." },
    ] },
    { kind: "read", title: "What is that good for?", body: [
      "In principle, Newton's laws tell us how everything moves. In practice, working it out can be hopeless. One planet going around one Sun has a neat formula, but add a third body and there's no practical formula that covers every case, so you have to grind through the motion moment by moment. And a jar of gas has more atoms than anyone could ever follow.",
      "So let's ask for something different. Could there be a fact about the motion that we can be sure of without following the details, no matter how messy they get? There is, and it comes straight out of the third law.",
    ] },
    { kind: "read", title: "What one gains, the other loses", body: [
      "Picture two carts crashing. For a short time t, the first pushes the second with a force F, so the second pushes the first with −F, where the minus sign means the opposite direction.",
      "What do those pushes accomplish? Newton's second law answers that in terms of momentum, which is mass times velocity:",
      "p = m v",
      "The unit is just what the formula says, kilogram meters per second, or kg·m/s. Nobody ever gave it a name of its own.",
      "The law says that force is how much the momentum changes each second. So a push F that lasts for t seconds changes the momentum by F t. A push of 40 N adds 40 kg·m/s in one second, 80 in two seconds, and only 4 in a tenth of a second.",
      "Now go back to the carts. The second one gains F t and the first one gains −F t. The time has to be the same for both, because neither can touch the other without being touched. So whatever one cart gains, the other loses, and the two changes add up to zero.",
    ], sketch: {
      kind: "free", after: 1, shows: "Two carts that touch. An arrow F on the second cart points to the right. An arrow minus F on the first cart is as long and points to the left",
      parts: [
        { line: [[-3, 0], [3, 0]], tone: "quiet", weight: "thin", name: "floor" }, ...cart(-0.85, 0, 1.7, "first", "blue", "first"), ...cart(0.85, 0, 1.7, "second", "gold", "second"),
        { arrow: [[-0.12, 1.4], [-1.9, 1.4]], tone: "orange", label: "−F", side: "above", name: "back" }, { arrow: [[0.12, 1.4], [1.9, 1.4]], tone: "orange", label: "F", side: "above", name: "push" },
      ],
    } },
    { kind: "work", title: "A crash in three moments", body: [
      "You might object that a real push isn't steady. It builds up as the carts squeeze together and fades as they separate. So let's follow a crash where the push keeps changing. A 2 kg cart at 3 m/s runs into a 4 kg cart at rest, and they push each other for three short moments of 0.01 seconds each, first with 100 N, then 300 N, then 200 N.",
      "The bars in the drawing show who has the momentum, blue for the first cart and gold for the second.",
    ], sketch: {
      kind: "free", after: 2, shows: "Four bars of equal length, one below the other: before the crash and after each of the three moments. In every bar the blue part of the first cart gets shorter by just as much as the gold part of the second cart grows",
      parts: ([["before", 6], ["moment 1", 5], ["moment 2", 2], ["moment 3", 0]] as const).flatMap(([label, blue], i): Part[] => [
        { text: label, at: [-1.2, -1.15 * i + 0.4], name: `row${i}` },
        ...(blue ? [{ line: [[0, -1.15 * i], [blue, -1.15 * i], [blue, -1.15 * i + 0.8], [0, -1.15 * i + 0.8]], closed: true, fill: true, tone: "blue", weight: "thin", name: `row${i}` }, { text: `${blue}`, at: [blue / 2, -1.15 * i + 0.4], tone: "blue", name: `row${i}` }] satisfies Part[] : []),
        ...(blue < 6 ? [{ line: [[blue, -1.15 * i], [6, -1.15 * i], [6, -1.15 * i + 0.8], [blue, -1.15 * i + 0.8]], closed: true, fill: true, tone: "gold", weight: "thin", name: `row${i}` }, { text: `${6 - blue}`, at: [(6 + blue) / 2, -1.15 * i + 0.4], tone: "gold", name: `row${i}` }] satisfies Part[] : []),
      ]),
    }, lines: [
      { do: "Before: 2 × 3 = 6 and 4 × 0 = 0. Total 6", why: "We start with the momentum of each cart, mass times velocity, in kg·m/s.", point: ["row0"] },
      { do: "First moment: 5 and 1. Total 6", why: "A push of 100 N for 0.01 seconds is worth 100 × 0.01 = 1. The second cart gains that much, and the first loses it, because it's pushed back just as hard.", point: ["+row1"] },
      { do: "Second moment: 2 and 4. Total 6", why: "The push is stronger, so more changes hands: 300 × 0.01 = 3. But it's still a trade, and the total doesn't notice.", ask: "Now the push is three times as hard. What happens to the total?", point: ["+row2"] },
      { do: "Third moment: 0 and 6. Total 6", why: "The last push is worth 200 × 0.01 = 2, which is all the first cart had left.", point: ["+row3"] },
      { do: "After: the second cart goes at 6 / 4 = 1.5 m/s", why: "Momentum is mass times velocity, so dividing by the mass gives the velocity. The first cart has no momentum left, so it's standing still." },
    ], end: "It wouldn't matter if the force jumped around wildly. You can always cut the crash into moments so short that the push hardly changes during any of them, and in each one, what one cart gains the other loses." },
    { kind: "read", title: "The total never changes", body: [
      "So here's our fact. As long as the only pushes that matter are the ones the carts give each other, their momenta add up to the same number before, during and after the crash:",
      "m₁ v₁ + m₂ v₂ = constant",
      "The little numbers just say which cart we mean: m₁ and v₁ are the mass and velocity of the first, m₂ and v₂ those of the second. When a total stays the same like this, we say it's conserved, and this law is called conservation of momentum.",
      "You do have to keep track of direction. If motion to the right counts as plus, motion to the left counts as minus. Two equal carts rushing toward each other at the same speed have a total momentum of zero, even though both of them are moving.",
    ] },
    { kind: "try", title: "Crash some carts", body: ["Run the collision, then change the masses and the bounciness and run it again. Keep an eye on the total momentum and see if you can find a crash that changes it."],
      demo: { module: "collision", params: { mass1: 3, mass2: 1, bounciness: 1, velocity1: 2, velocity2: 0 }, sliders: ["mass1", "mass2", "bounciness"] },
      saw: "You can't. The total momentum comes out the same every time. The kinetic energy, ½ m v², is another matter: it survives only if the carts are perfectly bouncy. We'll come back to that." },
    { kind: "work", title: "Work one through: two carts meet", body: [
      "A 3 kg cart rolls to the right at 2 m/s. A 1 kg cart comes at it from the other side, also at 2 m/s, and the two stick together. Which way do they go, and how fast?",
    ], sketch: {
      kind: "free", after: 1, shows: "Above, before the crash: a cart of 3 kg goes to the right and a cart of 1 kg comes toward it at the same speed. Below, after the crash: the two stick together and go to the right at half that speed",
      parts: [
        { line: [[-3.3, 0], [3.4, 0]], tone: "quiet", weight: "thin", name: "floor" }, { text: "before", at: [-0.05, 1.75], name: "before" }, ...cart(-2.4, 0, 1.6, "3 kg", "blue", "before"), ...cart(2.8, 0, 0.95, "1 kg", "gold", "before"),
        { arrow: [[-1.55, 0.62], [0.05, 0.62]], tone: "orange", label: "2 m/s", side: "above", name: "speeds" }, { arrow: [[2.27, 0.62], [0.67, 0.62]], tone: "purple", label: "−2 m/s", side: "above", name: "speeds" },
        { line: [[-3.3, -2.7], [3.4, -2.7]], tone: "quiet", weight: "thin", name: "after" }, { text: "after", at: [-0.05, -0.95], name: "after" }, ...cart(-0.5, -2.7, 1.6, "3 kg", "blue", "after"), ...cart(0.8, -2.7, 0.95, "1 kg", "gold", "after"),
        { arrow: [[1.33, -2.08], [2.13, -2.08]], tone: "orange", label: "1 m/s", side: "right", name: "result" },
      ],
    }, lines: [
      { do: "Right is plus: 2 m/s and −2 m/s", why: "We have to pick a plus direction first, and we'll take right. That makes the small cart's velocity negative. Forgetting that minus sign is the most common mistake in problems like this.", point: ["speeds"] },
      { do: "Before: 3 × 2 + 1 × (−2) = 6 − 2 = 4 kg·m/s", why: "This is the total momentum before the crash. The small cart's share counts against the big one's because it's going the other way.", point: ["before", "speeds"] },
      { do: "After: one lump of 3 + 1 = 4 kg, momentum 4 v", why: "Once they stick, there's a single 4 kg object moving at some speed v that we don't know yet.", point: ["+after"] },
      { do: "4 v = 4, so v = 1 m/s", why: "The total can't have changed, so the momentum after must equal the momentum before.", ask: "How large must the total be after the crash?", point: ["after", "+result"] },
      { do: "It goes on to the right", why: "Our v came out positive, and we said that right was plus.", point: ["result"] },
      { do: "Check: −3 for the big cart, +3 for the small one", why: "The big cart slowed from 2 to 1 m/s, so it lost 3 × 1 = 3. The small one went from −2 to 1, a change of 3 m/s, so it gained 1 × 3 = 3. One's loss is the other's gain, as it should be." },
    ], end: "Notice what we never needed to know: how hard they hit, how long it took, or what got bent. Whatever happens in there, the pushes come in equal and opposite pairs, so they can't affect the total." },
    { kind: "number", question: "A 2 kg cart at 3 m/s hits a 1 kg cart at rest and they stick. How fast do they move together?", answer: 2, unit: "m/s", hint: "All the momentum before the crash belongs to the first cart, 2 × 3. Afterward both carts share it.", why: "The total is 6 kg·m/s and 3 kg share it, so they move at 6 / 3 = 2 m/s. We never had to ask how strong the push was or how long it lasted." },
    { kind: "read", title: "A whole crowd of things", body: [
      "Nothing in the argument depended on there being only two carts. Take a million particles, all shoving each other around. Every push inside the crowd has an equal and opposite partner that's also inside the crowd, so when you add up everything, they cancel in pairs.",
      "The drawing shows it for three balls, with one color for each pair. A pushes B with 5 N, so B pushes A with −5 N. B pushes C with 2 N, so C pushes B with −2 N. If A and C push each other, that's one more pair. Add them all and you get zero, and with a million particles the list is longer but the sum is the same.",
      "The only pushes that don't cancel are the ones that come from outside, because their partners act on something that isn't part of the crowd. So the total outside force tells you how fast the total momentum changes. That's F = dp/dt again, now for the whole crowd at once. If there's no outside force, the total momentum can't change.",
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
      "Drop a ball, and its momentum keeps growing as it falls. That doesn't break the law, because the Earth is pulling on it from outside. But you can also decide to count the Earth as part of the crowd, and then the total has to stay fixed. So while the ball falls down, the Earth must be falling up to meet it.",
      "It really does, but not by much. The two get equal and opposite momentum, and the Earth has 6 × 10²⁴ times the mass of a 1 kg ball, so it moves that many times more slowly. While the ball falls 5 m, the Earth comes up by less than a billionth of the width of an atomic nucleus.",
    ] },
    { kind: "read", title: "One law for each direction", body: [
      "Momentum has a direction, so conservation of momentum is really three laws in one: one for left and right, one for forward and back, and one for up and down. They work separately, because a sideways force changes only the sideways motion.",
      "That's more useful than it sounds. When gravity is the only outside force, the up-and-down momentum isn't conserved, but the sideways part still is, and often that's all you need.",
      "Think of a firework bursting high in the air. The pieces fly off in all directions and gravity pulls every one of them down, but nothing pushes them sideways except each other and a little air. If we ignore the air, then no matter how the firework bursts, the sideways momentum of all the pieces adds up to exactly what the firework had just before.",
    ] },
    { kind: "ask", question: "A book lies on a table. The Earth pulls it down with 10 N. By the third law, what is the partner of that pull?", answer: 0, options: [
      { text: "The book pulls the Earth up with 10 N", why: "Right. To find the partner, swap the two names: the Earth pulls the book, so the book pulls the Earth. Both are gravity, and they act on two different things." },
      { text: "The table pushes the book up with 10 N", why: "That push is real, and it's the reason the book stays put. But it acts on the book, just like the Earth's pull, and partners never act on the same thing. Its own partner is the book's push down on the table." },
      { text: "There is none, because the book is at rest", why: "The third law doesn't care whether anything moves. Ask who is pulling whom, and then swap the two names." },
    ] },
    { kind: "ask", question: "An open wagon rolls freely along level rails. Rain falls straight down and collects in it. What happens to its speed?", answer: 2, options: [
      { text: "It stays the same, since nothing pushes the wagon backward", why: "Something does. The rain arrives with no sideways motion, so the wagon has to drag it up to speed, and the rain drags back on the wagon." },
      { text: "It grows, since a heavier wagon rolls harder", why: "The wagon does get heavier, but nobody is adding any sideways momentum. If m v stays the same and m grows, what must v do?" },
      { text: "It drops, since the rain has to be dragged along", why: "Right. The rain brings mass but no sideways momentum, so the same m v is shared by more and more mass, and v goes down." },
    ] },
    { kind: "read", title: "Watching from a train", body: [
      "So far momentum rests entirely on the third law. There's a completely different way to get to it, and it starts on a train. If you play table tennis on a train that's running perfectly smoothly, the ball behaves just as it does at home. As long as you don't look out, no experiment on board will tell you how fast you're going. Galileo noticed the same thing about ships.",
      "Newton's laws agree with him, because they only care about changes in velocity. Say you hit the ball on the train and it goes from 1 m/s to 4 m/s, a change of 3. The train is doing 30 m/s, so someone standing by the tracks sees the ball go from 31 to 34. That's also a change of 3, the orange piece in the drawing, and it takes the same time. So you both conclude that the paddle pushed with the same force.",
      "The idea that the laws of physics look the same from any steadily moving train is called the principle of relativity. It's a tool we can use right away, and a later lesson takes it much further.",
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
      "If the laws work on every train, then momentum had better be conserved on every train too. Let's check. A 1 kg cart at 5 m/s hits a 4 kg cart at rest, and they stick. On the ground the total momentum is 5 and the total mass is 5 kg, so they move on together at 5 / 5 = 1 m/s. You watch all this from a train going the same way at 2 m/s.",
    ], sketch: {
      kind: "free", after: 1, shows: "The same two carts before the crash, seen twice. From the ground the cart of 1 kg goes to the right at 5 meters per second and the cart of 4 kg rests. From the train the first goes to the right at 3 and the second to the left at 2",
      parts: [
        { line: [[-3.3, 0], [3.4, 0]], tone: "quiet", weight: "thin" }, { text: "from the ground", at: [0, 1.75], name: "ground" }, ...cart(-2.6, 0, 0.95, "1 kg", "blue", "first"), ...cart(2.2, 0, 1.9, "4 kg", "gold", "second"),
        { arrow: [[-2.08, 0.62], [-0.08, 0.62]], tone: "orange", label: "5 m/s", side: "above", name: "ground, first" },
        { line: [[-3.3, -2.7], [3.4, -2.7]], tone: "quiet", weight: "thin" }, { text: "from the train", at: [0, -0.95], name: "train" }, ...cart(-2.6, -2.7, 0.95, "1 kg", "blue", "firstSeen"), ...cart(2.2, -2.7, 1.9, "4 kg", "gold", "secondSeen"),
        { arrow: [[-2.08, -2.08], [-0.88, -2.08]], tone: "orange", label: "3 m/s", side: "above", name: "three" }, { arrow: [[1.25, -2.08], [0.45, -2.08]], tone: "purple", name: "two" }, { text: "−2 m/s", at: [0.55, -1.66], tone: "purple", name: "two" },
      ],
    }, lines: [
      { do: "The first cart: 5 − 2 = 3 m/s", why: "To see things from the train, we subtract the train's velocity from every other velocity. The cart covers 5 m each second while you cover 2, so it pulls ahead of you by 3.", point: ["first", "firstSeen", "+three"] },
      { do: "The second cart: 0 − 2 = −2 m/s", why: "It's standing still on the ground, so to you it slides backward, the way trees and houses do.", ask: "The second cart is at rest on the ground. What does it do for you?", point: ["second", "secondSeen", "+two"] },
      { do: "Total before: on the ground 5, for you 1 × 3 + 4 × (−2) = −5", why: "So you and the people on the ground don't agree on what the total momentum is. That's fine, as long as your total doesn't change either.", point: ["train", "firstSeen", "secondSeen", "three", "two"] },
      { do: "The difference: (1 + 4) × 2 = 10", why: "Going over to the train takes 2 m/s off every velocity, so each kilogram counts for 2 less. Your total is lower by the whole mass times the speed of the train." },
      { do: "Total after: on the ground 5, for you 5 × (1 − 2) = −5", why: "The crash didn't change the mass, so your total is lower by the same 10 as before, and it comes out at −5 again." },
    ], end: "Your total differs from theirs by the same amount before and after. So if momentum is conserved for people on the ground, it's conserved for you too." },
    { kind: "read", title: "Momentum from pure symmetry", body: [
      "Now for that other way to momentum. We'll forget the third law and see how far we can get with a single idea: if two things are alike in every way, they must behave alike. If two such different routes take us to the same law, we can trust it a lot more.",
      "Put a squeezed spring between two identical blocks at rest and let it go. The left side and the right side are exactly alike, so there's no reason for either block to leave faster than the other. They must fly apart at equal speeds.",
      "Now turn it around. Two identical lumps of clay fly at each other, both at speed v, and stick. They have to stop dead, because if they drifted to the left, what would have made them choose left over right?",
      "That seems like almost nothing to go on. But watch the same crash from a train, and it tells you a lot more.",
    ] },
    { kind: "work", title: "The same crash from the train", body: [
      "Two lumps of mass m fly at each other, both at speed v, and stop dead. Your train runs alongside the blue lump, going to the right at the same speed v.",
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
      { do: "Your lump: v − v = 0", why: "You're keeping pace with it, so to you it's standing still.", point: ["blue", "+mine"] },
      { do: "The other lump: −v − v = −2 v", why: "On the ground it goes left at v, and you're heading toward it at v. So you see it coming at twice the speed.", point: ["gold", "+other"] },
      { do: "The double lump after the crash: 0 − v = −v", why: "It's at rest on the ground, so it slides backward past you at the speed of the train.", ask: "On the ground the two lumps have stopped. What do you see?", point: ["stopped", "+double"] },
      { do: "Before: m × 2 v. After: 2 m × v", why: "What you saw is one lump at speed 2 v turn into a double lump at speed v. Both move to the left, so we can leave out the minus signs.", point: ["other", "double"] },
      { do: "2 m v = 2 m v", why: "The mass doubled and the speed was cut in half, so mass times velocity didn't change." },
    ], end: "So mass times velocity comes through the crash unchanged, and we never said a word about forces." },
    { kind: "number", question: "Two equal lumps fly at each other, each at 3 m/s, and stick. You ride in a train that keeps pace with one of them. How fast does the stuck pair move past you?", answer: 3, unit: "m/s", hint: "Work out what the pair does as seen from the ground. Then think about how fast you're moving.", why: "On the ground the pair stands still, and you go past it at 3 m/s. So from your seat, one lump at 6 m/s turned into two lumps at 3 m/s: twice the mass, half the speed. We're about to use exactly that." },
    { kind: "work", title: "Unequal blocks", body: [
      "Equal lumps are a special case, though. To get to unequal ones, set three equal blocks A, B and C in a row on smooth ice. The squeezed spring goes between A and B. Between B and C there's only a tiny gap, and C has sticky tape on the side facing B, the pink line in the drawing. Now let the spring go.",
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
      { do: "A leaves to the left at v, B to the right at v", why: "A and B are identical, so symmetry says they fly apart at equal speeds.", point: ["+one"] },
      { do: "B hits C and sticks: together ½ v", why: "This is the crash we just watched from the train: one block runs into an equal one at rest, and the pair moves on at half the speed.", ask: "B runs into C, which is at rest. How fast do the two go on?", point: ["+two"] },
      { do: "So one block at v, and a double block at ½ v", why: "The gap was so small that B and C were practically one block from the start. So what we've really seen is a spring pushing a single block and a double block apart.", point: ["start", "two"] },
      { do: "m × v to the left, 2 m × ½ v to the right", why: "The heavier side is slower by just enough to make the two products match again.", point: ["two"] },
    ], end: "With twice the mass you get half the speed. You can keep adding blocks this way, and m v comes out equal on both sides for any masses you like." },
    { kind: "work", title: "Going deeper: one block against three", body: [
      "It's fair to ask how you keep adding blocks, so let's do one more. We want a spring to push one block and three blocks apart. For that we first need to know what happens when a single block runs into a double one at rest, and we can get that from the last result with a couple of tricks.",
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
      { do: "Film backward: one at v and two at ½ v meet and stop", why: "Film the spring pushing a single and a double block apart, then run the film backward. The blocks come together, squeeze the spring and stop. If a latch catches the spring at that moment, they stay together as one lump of three.", point: ["film"] },
      { do: "From the train: the double one at rest, the single one at v + ½ v = 3/2 v", why: "We wanted the double block at rest, so we ride along with it at ½ v. The single one is coming the other way, so its speed goes up by that much.", point: ["film", "+train"] },
      { do: "After the crash: three blocks at ½ v", why: "On the ground they've stopped, so from the train they go past at the train's own speed.", point: ["+after"] },
      { do: "A third of the speed: ½ v is a third of 3/2 v", why: "So when one block runs into two at rest and sticks, the three of them move on at a third of its speed.", ask: "The single block came with 3/2 v. How does ½ v compare with that?", point: ["train", "after"] },
      { do: "Spring again: A at v, and three blocks at ⅓ v", why: "Now we repeat the experiment on the ice, with a double block in place of C and a latch to catch B. B leaves at v and hits the double block, and by what we just found, the three go on at a third of v.", point: ["+again"] },
      { do: "m × v to the left, 3 m × ⅓ v to the right", why: "Three times the mass, a third of the speed, and the products match.", point: ["again"] },
    ], end: "The same tricks take you from three blocks to four, and so on for as long as you like. Mass times velocity is the same on both sides every time." },
    { kind: "read", title: "What we had to assume", body: [
      "We got here without the third law, but not without assuming anything. We took it for granted that two equal blocks together count as exactly twice the mass. We also assumed that to change trains, you just add or subtract a speed. And to get to three blocks, we assumed that a film of the blocks run backward still shows something that could really happen.",
      "Those all sound obvious, but only experiment can say whether they're true. For everyday things they are. Keep the one about adding speeds in mind, though, because it's going to come back.",
    ] },
    { kind: "work", title: "A train where the total is zero", body: [
      "Trains are also a great way to solve problems. A 1 kg cart at 3 m/s hits a 2 kg cart at rest, and they bounce off each other perfectly. How fast does each one go afterward?",
      "This time they don't stick, so there are two unknown speeds, and the total momentum by itself can't give us both. The trick is to watch from the one train where the total momentum is zero, because from there the crash is as simple as it can be.",
    ], lines: [
      { do: "On the ground: total 1 × 3 = 3, mass 1 + 2 = 3 kg", why: "The second cart is at rest, so it adds mass but no momentum." },
      { do: "Ride along at 1 m/s", why: "We just saw that changing trains lowers the total by the whole mass times the train's speed. We want to lose all 3, and the mass is 3 kg, so 1 m/s does it.", ask: "How fast must the train go so that the total comes out zero?" },
      { do: "The carts come in at 3 − 1 = 2 and 0 − 1 = −1 m/s", why: "As always, we subtract the train's speed from both." },
      { do: "The momenta are 1 × 2 = 2 and 2 × (−1) = −2", why: "They're equal and opposite, so the total is zero, just as we wanted." },
    ], end: "From this train, two equal and opposite momenta meet head-on. Next we'll see how they leave." },
    { kind: "work", title: "The bounce, seen from there", body: [
      "We're still on that train, and the carts are coming in at 2 and −1 m/s. Now they bounce. A perfect bounce is one that loses no kinetic energy, and that's the second fact we need.",
    ], sketch: {
      kind: "free", after: 1, shows: "The two carts in three rows. Coming in, seen from the train: the cart of 1 kg goes to the right at 2, the cart of 2 kg to the left at 1. Going out, seen from the train: each goes the other way at the same speed. Going out, seen from the ground: 1 to the left and 2 to the right",
      parts: [
        ...([[0, "in"], [-2.4, "out"], [-4.8, "ground"]] as const).map(([y, name]): Part => ({ line: [[-3.7, y], [3.9, y]], tone: "quiet", weight: "thin", name })),
        { text: "coming in", at: [0.1, 1.5], name: "in" }, ...cart(-3, 0, 1.15, "1 kg", "blue", "in"), ...cart(3.05, 0, 1.5, "2 kg", "gold", "in"), { arrow: [[-2.42, 0.62], [-0.82, 0.62]], tone: "orange", label: "2 m/s", side: "above", name: "in" }, { arrow: [[2.3, 0.62], [1.5, 0.62]], tone: "purple", label: "−1 m/s", side: "left", name: "in" },
        { text: "going out", at: [0.1, -0.9], name: "out" }, ...cart(-0.85, -2.4, 1.15, "1 kg", "blue", "out"), ...cart(1.2, -2.4, 1.5, "2 kg", "gold", "out"), { arrow: [[-1.43, -1.78], [-3.03, -1.78]], tone: "purple", label: "−2 m/s", side: "above", name: "out" }, { arrow: [[1.95, -1.78], [2.75, -1.78]], tone: "orange", label: "1 m/s", side: "right", name: "out" },
        { text: "from the ground", at: [0.1, -3.3], name: "ground" }, ...cart(-0.85, -4.8, 1.15, "1 kg", "blue", "ground"), ...cart(1.2, -4.8, 1.5, "2 kg", "gold", "ground"), { arrow: [[-1.43, -4.18], [-2.23, -4.18]], tone: "purple", label: "−1 m/s", side: "left", name: "ground" }, { arrow: [[1.95, -4.18], [3.55, -4.18]], tone: "orange", label: "2 m/s", side: "above", name: "ground" },
      ],
    }, lines: [
      { do: "The total is still zero", why: "Momentum is conserved, so afterward the carts must again have equal and opposite momentum. That means they go opposite ways, with the light one twice as fast as the heavy one." },
      { do: "Kinetic energy: ½ × 1 × 2² + ½ × 2 × 1² = 2 + 1 = 3 J", why: "Twice as fast still allows many different speeds, so we use the energy to choose among them. This is ½ m v² for both carts coming in, and it has to be 3 J going out too.", point: ["in"] },
      { do: "At 4 and 2 m/s: 12 J. At 1 and ½ m/s: 0.75 J", why: "Try some other speeds with the right ratio. Faster ones have too much energy and slower ones too little, so the carts must leave with the same speeds they came in with." },
      { do: "Left over: 2 and −1, or −2 and 1", why: "Only the directions are still open, and there are just two ways to make the total zero.", ask: "Which velocities have the right sizes and a total momentum of zero?" },
      { do: "−2 and 1 m/s", why: "The first choice is how they came in, so it would mean the carts passed right through each other. They can't, so each one keeps its speed and turns around.", point: ["in", "+out"] },
      { do: "On the ground: −2 + 1 = −1 and 1 + 1 = 2 m/s", why: "To get off the train, we add its 1 m/s back to each velocity.", point: ["out", "+ground"] },
    ], end: "Seen from the right train, a perfect bounce is as simple as it gets: both carts just turn around. All the rest is getting on the train and off again." },
    { kind: "try", title: "Solve a bounce from a train", body: ["We've predicted that the light cart comes back at 1 m/s and the heavy one leaves at 2 m/s. Run it and see. Then pick other masses, find the train where the total is zero, and work out the bounce before you run it."],
      demo: { module: "collision", params: { mass1: 1, mass2: 2, bounciness: 1, velocity1: 3, velocity2: 0 }, sliders: ["mass1", "mass2", "velocity2", "bounciness"] },
      saw: "The orange cart comes back at 1 m/s and the green one leaves at 2 m/s, just as we predicted: −2 + 1 = −1, and 1 + 1 = 2. The momentum checks out too, with 3 before and −1 + 4 = 3 after." },
    { kind: "read", title: "Put it to the test", body: [
      "Nice arguments aren't enough, though. We made assumptions, so we should go and look. The trouble is friction, which pushes from outside and spoils the count. Physics teachers get around it with an air track, a long rail full of tiny holes with air blowing out, so that the carts float on a thin cushion.",
      "Squeeze a spring between two carts, tie them together with thread, and burn the thread. You don't even need a clock to see what happens. If the carts are equal and start in the middle, they should reach the two ends at the same moment, so you listen for a single click.",
      "If one cart has twice the mass, it should go half as fast, so you give the light cart twice as far to go. On a 3 m track, that means 2 m for the light cart and 1 m for the heavy one, as in the drawing. The light one covers twice the distance at twice the speed, and again you should hear one click.",
      "You do. And it doesn't matter whether you use springs, magnets, glue or small explosions. The quantity that balances is always m v.",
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
      "This also gives us a way to compare masses without a scale. Let two things push each other apart and see how fast they go. If one leaves three times as fast as the other, it has a third of the mass.",
      "It even tells us what we mean when we say that a block of copper and a block of aluminum have equal mass. They aren't alike at all, so symmetry can't help us here. We simply define it: the masses are equal if the two blocks fly apart at equal speeds.",
      "But a definition is only useful if nature goes along with it. If we slam those same two blocks together at equal speeds and they stick, they also have to stop dead. They do. Logic didn't guarantee that, and we only know it because people tried.",
    ] },
    { kind: "number", question: "An air track is 2 m long. A spring pushes a 1 kg cart and a 3 kg cart apart, and you want them to reach the two ends at the same moment. How far from the light cart's end should they start?", answer: 1.5, unit: "m", hint: "The light cart goes 3 times as fast, so in the same time it goes 3 times as far.", why: "Split the 2 m into 4 equal parts of 0.5 m. The light cart covers 3 of them, which is 1.5 m, while the heavy one covers 1." },
    { kind: "work", title: "What happens to the energy?", body: [
      "We've seen that momentum survives every crash, and that a perfect bounce keeps the kinetic energy, ½ m v², as well. But most crashes aren't perfect. Let a lump at speed v hit an equal lump at rest and stick. We know the two move on at ½ v, so we can work out how much of the energy is left. The bars in the drawing show both quantities.",
    ], sketch: {
      kind: "free", after: 1, shows: "Bars for the kinetic energy and the momentum, before and after the crash. The kinetic energy is 36 joules before and 18 joules after, so half of its bar is missing. The momentum is 12 both times",
      parts: [
        { text: "kinetic energy", at: [3, 1.35], tone: "gold", name: "first" }, { text: "before", at: [-1.2, 0.4], name: "first" }, bar(0, 0, 6, 0.8, "gold", "first"), { text: "36 J", at: [3, 0.4], tone: "gold", name: "first" },
        { text: "after", at: [-1.2, -0.7], name: "second" }, bar(0, -1.1, 3, 0.8, "gold", "second"), { text: "18 J", at: [1.5, -0.7], tone: "gold", name: "second" },
        { line: [[3.08, -1.1], [6, -1.1], [6, -0.3], [3.08, -0.3]], closed: true, dash: true, tone: "orange", name: "second" }, { text: "missing", at: [4.55, -0.7], tone: "orange", name: "second" },
        { text: "momentum", at: [3, -2.15], tone: "blue", name: "p" }, { text: "before", at: [-1.2, -3.1], name: "p" }, bar(0, -3.5, 3, 0.8, "blue", "p"), { text: "12", at: [1.5, -3.1], tone: "blue", name: "p" },
        { text: "after", at: [-1.2, -4.2], name: "p" }, bar(0, -4.6, 3, 0.8, "blue", "p"), { text: "12", at: [1.5, -4.2], tone: "blue", name: "p" },
      ],
    }, lines: [
      { do: "Before: ½ × 2 × 6² = 36 J", why: "Let's try it with numbers first, using a 2 kg lump that comes in at 6 m/s.", point: ["first"] },
      { do: "After: ½ × 4 × 3² = 18 J", why: "Now 4 kg are moving at 3 m/s. The momentum is 12 before and 12 after, but half of the kinetic energy is missing.", point: ["+p", "first", "+second"] },
      { do: "The mass counts 2 times, the speed squared ¼ times", why: "Was that just our choice of numbers? No, because for any lump the moving mass doubles and the speed is cut in half, and ½ × ½ = ¼.", ask: "For any lump: the speed drops to a half. What happens to its square?" },
      { do: "2 × ¼ = ½", why: "So whenever a lump hits an equal one at rest and sticks, half of the kinetic energy goes missing, whatever the mass and speed." },
    ], end: "The energy isn't really gone. It has turned into heat, sound and bent clay. So why can't momentum hide in the warm clay too? Heat is atoms jiggling in every direction, and since as much momentum goes left as right, it all cancels. Energy has no direction, so it just adds up." },
    { kind: "read", title: "Perfect bounces", body: [
      "Hard steel balls lose very little. They squeeze together a tiny bit, like stiff springs, and then spring back. When a bounce loses no kinetic energy at all, we call it elastic.",
      "Most things fall somewhere between bouncing perfectly and sticking, and the bounciness in the experiment tells you where. It's the speed at which the carts separate, divided by the speed at which they came together, so it's 1 for an elastic bounce and 0 if they stick.",
      "Take the bounce we worked out. The carts came together at 3 m/s, since one was moving at 3 and the other was at rest. Afterward they went −1 and 2, so the gap between them grew by 3 m every second. The bounciness is 3 / 3 = 1. If they had separated at only 1.5 m/s, it would have been 0.5.",
    ] },
    { kind: "read", title: "When single atoms bounce", body: [
      "Steel balls are almost elastic, but two helium atoms that meet gently bounce perfectly. They don't have any choice. In a lump of clay the lost energy goes into the jiggling of its atoms, and a single atom has no smaller atoms inside it to jiggle.",
      "If they hit harder, an atom can take up energy inside itself, or give some off as light, but only in certain fixed amounts. A gentle bump doesn't have enough for even the smallest of those, which is why nothing gets lost. In a hard one, kinetic energy can disappear after all. Momentum still doesn't, as long as you count the light.",
    ] },
    { kind: "number", question: "A 1 kg lump at 4 m/s hits a 3 kg lump at rest and they stick. How much kinetic energy turns into other forms?", answer: 6, unit: "J", hint: "Use momentum to find the speed after the crash. Then compare ½ m v² before and after.", why: "Together they move at 4 ÷ 4 = 1 m/s. The kinetic energy was ½ × 1 × 16 = 8 joules, and now it's ½ × 4 × 1 = 2. The other 6 joules went into heat, sound and bending." },
    { kind: "ask", question: "A gliding puck runs head-on into an identical puck at rest, and the bounce is perfectly elastic. What happens?", answer: 0, options: [
      { text: "The first stops and the second leaves at the full speed", why: "Right. That keeps both m v and ½ m v² the same. The only other way to do that would be for the first puck to pass straight through." },
      { text: "Both go on at half the speed", why: "That gets the momentum right, but only half of the kinetic energy would be left. It's what happens if they stick." },
      { text: "The first bounces back at the full speed and the second stays put", why: "Then the total momentum would change from m v to −m v. You do see that with a wall, but a wall is attached to the Earth, and the Earth takes up the difference." },
    ] },
    { kind: "number", question: "A 60 kg skater at rest throws a 3 kg ball forward at 10 m/s over the ice. How fast does the skater slide back?", answer: 0.5, unit: "m/s", hint: "The total was zero before the throw, so the skater's backward momentum must equal the ball's forward momentum, 3 × 10.", why: "The skater gets 30 kg·m/s backward, and 30 / 60 = 0.5 m/s. A gun kicks back for the same reason." },
    { kind: "read", title: "Rockets push on nothing", body: [
      "Now give that skater a huge sack of balls. Every throw adds a little more speed, and that's all a rocket is.",
      "People sometimes think a rocket needs air or ground to push against. It doesn't. It throws gas out the back, the gas carries momentum one way, and the rocket gains the same amount the other way. It actually works better in empty space, where there's no air to plow through.",
      "But something has to press on the rocket to speed it up, and that something is the gas itself. Inside the engine, hot gas presses on the walls all around. The pushes on the two sides cancel, but at the back there's an opening where a wall would be. So nothing balances the push on the front wall, the orange arrow in the drawing, and that's what drives the rocket forward.",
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
      "How fast can a rocket get? Let's start with a single puff. The rocket has mass M, and it throws out a little gas of mass m that leaves at speed u, as seen from the rocket.",
    ], sketch: {
      kind: "free", after: 1, shows: "A rocket of mass M and behind it a puff of gas of mass m. The gas carries the momentum m u backward, to the left. The rocket has gained the same momentum m u forward, to the right",
      parts: [
        { thing: "rocket", at: [0.4, 0], size: 1.7, turn: -90, name: "rocket" }, { text: "M", at: [1.55, 0.95], name: "rocket" }, { circle: [-1.3, 0], r: [0.55, 0.42], fill: true, tone: "gold", name: "gas" }, { text: "m", at: [-1.3, 0], tone: "gold", name: "gas" },
        { arrow: [[-1.85, 0], [-3.65, 0]], tone: "gold", label: "m u", side: "above", name: "gas" }, { arrow: [[2.95, 0], [4.75, 0]], tone: "orange", label: "m u", side: "above", name: "gain" },
      ],
    }, lines: [
      { do: "Fly along beside it: the total is 0", why: "We choose the train that moves just as fast as the rocket did before the puff. From there the rocket is at rest, so there's no momentum to start with.", point: ["rocket"] },
      { do: "The gas: m u backward", why: "The gas has mass m and leaves at speed u, so this is the momentum it carries off.", point: ["+gas"] },
      { do: "The rocket: m u forward", why: "The total has to stay zero, so the rocket must get the same amount the other way.", ask: "The total was zero. What must the rocket have now?", point: ["gas", "+gain"] },
      { do: "Gain in speed: m u / M", why: "Dividing the momentum by the mass gives the speed. Strictly speaking the rocket is a tiny bit lighter than M after the puff, but for a small puff that hardly matters.", point: ["rocket", "gain"] },
      { do: "10 × 3,000 / 4,000 = 7.5 m/s", why: "Say a 4,000 kg rocket throws out 10 kg of gas at 3,000 m/s." },
      { do: "10 × 3,000 / 2,000 = 15 m/s", why: "Later on, the rocket has burned off half its mass. Now the very same puff gives it twice as much speed, because there's only half as much rocket to push." },
    ], end: "You can also read m u / M as u times m / M. The speed gained is the speed of the gas times the fraction of the rocket you just threw away." },
    { kind: "work", title: "Every halving adds the same speed", body: [
      "Now we add up all the puffs. Each one adds u times m / M, and m / M is the share of the rocket that was just thrown out. The catch is that the rocket keeps getting lighter, so the same amount of gas is a bigger and bigger share. Let's follow a rocket that burns down from 8 tons to 4.",
      "In the drawing, each bar is a whole rocket cut into slices. The orange ones get thrown out, starting from the top, and next to each is its share.",
    ], sketch: {
      kind: "free", after: 2, shows: "Two bars. The left one is 8 tons tall and cut into slices of 1 ton, of which the upper four are thrown out. The right one is 4 tons tall and cut into slices of half a ton. It looks just like the left one at half the height, and its upper four slices have the same shares",
      parts: ([[0, 0.75, "8 tons", "first"], [4, 0.375, "4 tons", "second"]] as const).flatMap(([x, high, label, name]): Part[] => [
        ...[0, 1, 2, 3, 4, 5, 6, 7].map((i): Part => ({ line: [[x, i * high], [x + 1.5, i * high], [x + 1.5, (i + 1) * high], [x, (i + 1) * high]], closed: true, fill: true, tone: i > 3 ? "orange" : "blue", weight: "thin", name })),
        ...["1/5", "1/6", "1/7", "1/8"].map((text, i): Part => ({ text, at: [x + 1.95, (i + 4.5) * high], small: true, tone: "orange", name })), { span: [[x, 0], [x, 8 * high]], away: 14, label, side: "left", name },
      ]),
    }, lines: [
      { do: "Puffs of 1 ton: 1/8 + 1/7 + 1/6 + 1/5 = 0.63", why: "Here's a rough first try with big puffs. The first throws out 1 ton of 8, which leaves 7, so the next is 1 ton of 7, and so on until 4 are left.", point: ["first"] },
      { do: "Puffs of 0.1 tons: 0.687", why: "A real rocket burns smoothly, so smaller puffs are closer to the truth. This is the sum of 40 of them, from 0.1/8 to 0.1/4.1, added up by a computer." },
      { do: "Smaller and smaller puffs: 0.693", why: "The finer we cut, the less the sum changes, and it settles down near 0.69. So burning off half of the rocket adds a speed of about 0.69 u." },
      { do: "4 tons to 2, puffs of ½ ton: ½/4 + ½/3.5 + ½/3 + ½/2.5", why: "It's exactly the same sum. The puffs are half as big, but so is the rocket, so the shares are 1/8, 1/7, 1/6 and 1/5 again. The right bar is just the left one at half the height.", ask: "Now it shrinks from 4 tons to 2. Is this sum larger or smaller than the first?", point: ["+second"] },
      { do: "Every halving: 0.69 u", why: "The same argument works for any size of rocket. Each time its mass drops by half, it gains the same extra speed.", point: ["first", "second"] },
      { do: "8 → 4 → 2 → 1 tons: 3 × 0.69 u = 2.07 u", why: "That's three halvings, so the rocket gets the same gain three times." },
    ], end: "We've been switching to a new train for every puff, but that only adds and subtracts speeds, so for someone on the ground all the gains simply add up." },
    { kind: "read", title: "The function that counts halvings", body: [
      "So for a given exhaust speed, it doesn't matter how many tons of fuel you burn. What matters is how many times the mass gets cut in half, and there's a kind of function made for counting that.",
      "A function that goes up by the same amount every time its number doubles is called a logarithm. The one that adds up exactly these little shares is the natural logarithm, written ln, and with it the whole story of the rocket fits in one line:",
      "final speed = u × ln(M₀ / M₁)",
      "M₀ is the mass at launch and M₁ is the mass at the end, so M₀ / M₁ tells you how many times heavier the rocket was at the start. The ln of 2 is 0.69, for one halving. The ln of 4 is twice that, and the ln of 8 is three times that.",
      "Suppose the gas leaves at 3 km/s and the rocket shrinks from 8 tons to 2. Then M₀ / M₁ is 4, which is two halvings, so the final speed is 3 × 2 × 0.693 = 4.2 km/s.",
      "For numbers in between, like 3, your calculator has an ln key. A later lesson on algebra shows where those numbers come from.",
    ], sketch: {
      kind: "free", after: 5, shows: "The mass of the rocket as three bars: 8 tons, then half of that, then half again. The speed below them goes from 0 to 2.1 and to 4.2 kilometers per second",
      parts: [
        ...[8, 4, 2].flatMap((tons, i): Part[] => [
          bar(3.3 * i, 0, 1.2, 0.4 * tons, "blue", "mass"), { text: `${tons} tons`, at: [3.3 * i + 0.6, 0.4 * tons + 0.4], tone: "blue", name: "mass" }, { text: ["0 km/s", "2.1 km/s", "4.2 km/s"][i], at: [3.3 * i + 0.6, -0.55], tone: "orange", name: "speed" },
        ]),
        ...[0, 1].map((i): Part => ({ arrow: [[3.3 * i + 1.45, 0.35], [3.3 * i + 3.05, 0.35]], tone: "ink", weight: "thin", label: "half", side: "above", name: "halving" })), { line: [[-0.4, 0], [8.2, 0]], tone: "quiet", weight: "thin", name: "floor" },
      ],
    } },
    { kind: "try", title: "Why rockets are mostly fuel", body: ["The graph shows the speed a rocket reaches if it starts from rest, far from any planet. Change the exhaust speed and the mass ratio. A low orbit around the Earth takes 7.8 km/s, so what ratio would you need to get there?"],
      demo: { plot: "rocket" },
      saw: "With exhaust at 3 km/s, a rocket that's three quarters fuel gets to 4.2 km/s. To reach 7.8 km/s it needs a mass ratio between 13 and 14, because each halving brings 2.1 km/s, so three aren't enough and four are too many. A ratio of 13 means that out of 13 tons at launch, 12 are fuel. A real launch needs even more, since gravity and air fight back, and that's why rockets drop their empty tanks on the way up." },
    { kind: "ask", question: "A rocket with exhaust at 3 km/s burns down to a quarter of its launch mass. You may double one thing: the speed of the exhaust, or the launch mass, by adding fuel. Which gives the higher final speed?", answer: 1, options: [
      { text: "The launch mass, since there is much more fuel to throw", why: "There is, but most of the extra fuel gets used up pushing the rest of the fuel. All it buys you is one more halving, and that adds only 0.69 × 3, about 2.1 km/s." },
      { text: "The exhaust speed, since the same fuel then pushes twice as hard", why: "Right. The exhaust speed multiplies the whole formula, so the final speed doubles from 4.2 to 8.3 km/s. Doubling the launch mass gives just one more halving, which gets you to 6.2." },
      { text: "Both the same, since the gas carries twice the momentum either way", why: "The extra fuel has to be pushed along until it's burned, and faster exhaust doesn't have that problem. In the formula, u multiplies everything, while the mass is inside the logarithm, where doubling only adds a little." },
    ] },
    { kind: "read", title: "When m v is no longer enough", body: [
      "Everything so far works for carts and rockets. But when things move at close to the speed of light, which we call c, and you add up m v before and after a crash, the totals don't match anymore.",
      "Remember what we assumed along the way: that you change trains by simply adding or subtracting a speed. Near the speed of light that turns out to be wrong. We used it to get m v, so m v goes wrong too, and the lesson on special relativity shows why.",
      "Luckily the law can be saved. Our formula for momentum was only an approximation, and the one that works at every speed is:",
      "p = m v / √(1 − v²/c²)",
      "Here v/c is the speed as a fraction of the speed of light. For anything in everyday life that's tiny, and its square is tinier still, so the root is almost exactly 1 and we're left with the old m v.",
      "As v gets close to c, the root shrinks toward zero, and dividing by it makes the momentum enormous. With this new p, momentum is conserved again, in every crash anyone has ever measured.",
    ] },
    { kind: "try", title: "Near the speed of light", body: ["The graph shows the old m v next to the new p. Slide the speed up and watch where they part ways."],
      demo: { plot: "fastmomentum" },
      saw: "At 0.6 of light speed the true momentum is 0.75 on this scale, not 0.6. At 0.99, Newton's value is too small by a factor of seven. And at the speed of a jet plane, you'd never be able to tell the two apart." },
    { kind: "work", title: "The new formula in numbers", body: [
      "Let's see where the 0.75 and the factor of seven come from. We'll measure speed as a fraction of c, the way the graph does, so that the old m v is just that same fraction.",
    ], lines: [
      { do: "0.6² = 0.36", why: "We start inside the root. This is v²/c² at 0.6 of light speed." },
      { do: "√(1 − 0.36) = √0.64 = 0.8", why: "That gives us the root, the number we have to divide by." },
      { do: "0.6 / 0.8 = 0.75", why: "The old momentum was 0.6, and dividing by something less than 1 makes it bigger." },
      { do: "0.99: √(1 − 0.9801) = √0.0199 = 0.141", why: "Now the same thing at 0.99. The speed is so close to c that there's hardly anything left under the root.", ask: "Will the root be larger or smaller than 0.8 when the speed is 0.99?" },
      { do: "1 / 0.141 = 7.1", why: "Dividing by 0.141 is the same as multiplying by 7.1, and there's our factor of seven." },
      { do: "Jet plane: v²/c² = 0.0000000000007", why: "At 250 m/s, v/c is less than a millionth, and then it still gets squared. The root differs from 1 by so little that you could never measure it on a plane." },
    ], end: "The closer you get to c, the smaller the number you divide by. So the momentum can grow without limit, even though the speed never reaches c." },
    { kind: "read", title: "Light and empty space carry it too", body: [
      "High speed isn't the only trouble. Hold two electric charges some distance apart, then quickly move one of them closer to the other. The one you moved feels a stronger push right away, because the other charge has an electric field all around it, and that field was already there at the new spot.",
      "But the other charge doesn't know yet that anything has moved. The news travels at the speed of light, which is fast but not infinite, and in the drawing it has only gotten as far as the dotted ring. Until it arrives, the two pushes aren't equal and opposite. The third law, at least in its simple form, fails.",
      "So for that moment the pushes between the charges don't cancel, and they change the total momentum of the pair all by themselves. Did we lose conservation of momentum? No, because there's something else in the picture. The electric and magnetic field around the charges carries momentum too, and once you count that, the total is right at every instant.",
    ], sketch: {
      kind: "free", after: 2, shows: "Two charges that push each other apart. The left one has just been moved to half the distance, and the push on it has become four times as large. The push on the right one is still the old small one. A dotted ring around the left charge shows how far the news has come. It has not reached the right charge yet",
      points: { old: [-1.2, 0], A: [1.6, 0], B: [4.4, 0] },
      parts: [
        { circle: "A", r: 1.45, dash: true, tone: "blue", name: "news" }, { text: "news", at: [1.6, -1.8], tone: "blue", name: "news" }, { circle: "old", r: 0.27, dash: true, tone: "quiet", label: "before", side: "below", name: "old" }, { arrow: [[-1.2, 0.72], [1.5, 0.72]], dash: true, weight: "thin", name: "moved" }, { text: "moved", at: [-0.5, 1.08], name: "moved" },
        { arrow: [[1.3, 0], [-0.3, 0]], tone: "orange", weight: "thick", name: "pushes" }, { arrow: [[4.7, 0], [5.1, 0]], tone: "orange", weight: "thick", name: "pushes" }, { dot: "A", sign: "+" }, { dot: "B", sign: "+", label: "the other", side: "above" },
      ],
    } },
    { kind: "read", title: "Sunlight pushes", body: [
      "It may sound like a trick to say that the missing momentum is in the field, as if we'd made it up to balance the books. But light is made of electric and magnetic fields, and light really does push on whatever it hits.",
      "It's a gentle push. At our distance from the Sun, sunlight pushes on a square meter of mirror with only about 9 millionths of a newton. You'd need a mirror the size of 15 soccer fields to get 1 newton, about the weight of an apple. A black sheet gets only half as much push as a mirror, because it just stops the light, while the mirror sends it back the other way.",
      "Small as it is, that push helps sweep the dust of a comet into a tail.",
    ], sketch: {
      kind: "pair", after: 2, names: ["A black sheet", "A mirror"],
      left: { kind: "free", shows: "Light comes from the left and ends at a black sheet. The sheet is pushed to the right", parts: [{ wave: [[-2.8, 0.55], [-0.12, 0.55]], tip: true, tone: "gold", name: "light" }, bar(-0.08, -1.2, 0.16, 2.4, "ink", "sheet"), { arrow: [[0.12, 0], [0.92, 0]], tone: "orange", weight: "thick", name: "push" }, { text: "push", at: [0.86, 0.62], tone: "orange", name: "push" }] },
      right: { kind: "free", shows: "Light comes from the left and goes back from a mirror. The push on the mirror is twice as large", parts: [{ wave: [[-2.8, 0.55], [-0.12, 0.55]], tip: true, tone: "gold", name: "light" }, { wave: [[-0.12, -0.55], [-2.8, -0.55]], tip: true, tone: "gold", name: "light" }, bar(-0.08, -1.2, 0.16, 2.4, "blue", "mirror"), { arrow: [[0.12, 0], [1.72, 0]], tone: "orange", weight: "thick", name: "push" }, { text: "push", at: [0.85, 0.62], tone: "orange", name: "push" }] },
    } },
    { kind: "ask", question: "A dish sends a short pulse of radio waves out into space in one direction. So far, nothing out there has felt it. Is momentum still conserved?", answer: 1, options: [
      { text: "No, it is lost until the waves are caught", why: "Conservation has to hold at every moment, not just once the waves arrive somewhere. Something is out there on its way, and it has the missing momentum." },
      { text: "Yes, the waves carry momentum while they are on their way", why: "Right. The dish gets a tiny push backward as the waves leave, and the waves carry the opposite momentum with them until something absorbs it." },
      { text: "Yes, since the dish feels no push until the waves arrive", why: "The dish has no way of knowing whether the waves will ever hit anything, so it can't wait to find out. It gets its push as they leave." },
    ] },
    { kind: "read", title: "Where Newton gives up", body: [
      "There's one more place where m v fails, and that's inside the atom. A particle there doesn't have an exact path, so it has no exact velocity to put into the formula. It behaves like a wave, and its momentum depends on how long the wave is:",
      "p = h / λ",
      "The Greek letter λ, lambda, is the length of one wave, and h is Planck's constant, a very tiny fixed number that turns up everywhere in the quantum world. The shorter the wave, the bigger the momentum. In the drawing, the lower wave is half as long, so its p is twice as large. This works for electrons and for light.",
      "Then why has nobody ever seen the wave of a thrown ball? It's because h is so small. A ball has so much momentum that its wave is far shorter than an atomic nucleus is wide. An electron has hardly any mass, so it has very little momentum, and in an atom its wave is long enough to reach all the way around. There, you can't ignore it.",
    ], sketch: {
      kind: "free", after: 3, shows: "Two waves, one below the other. The lower one is half as long from crest to crest, and the arrow of its momentum p is twice as long",
      parts: ([[0, 2, 1], [-2.5, 4, 2]] as const).flatMap(([y, waves, p]): Part[] => [
        { wave: [[0, y], [5.2, y]], waves, high: 0.45, tone: "blue", name: "wave" }, { span: [[5.2 / waves / 4, y + 0.45], [(5.2 / waves) * 1.25, y + 0.45]], away: 12, label: "λ", side: "above", name: "length" },
        { arrow: [[6, y], [6 + 1.1 * p, y]], tone: "orange", weight: "thick", label: "p", side: "above", name: "momentum" },
      ]),
    } },
    { kind: "work", title: "Going deeper: how long is the wave of a ball?", body: [
      "Let's work out both waves and see how different they are. In our units h is 6.6 × 10⁻³⁴. We want the length of the wave, so we turn p = h / λ around and get λ = h / p.",
    ], lines: [
      { do: "Ball: p = 0.1 × 10 = 1 kg·m/s", why: "Take a 0.1 kg ball thrown at 10 m/s. For something that slow, m v is fine." },
      { do: "λ = 6.6 × 10⁻³⁴ / 1 = 6.6 × 10⁻³⁴ m", why: "That's more than a million million million times smaller than a proton. There's no hope of ever seeing it." },
      { do: "Electron: p = 9.1 × 10⁻³¹ × 2.2 × 10⁶ = 2.0 × 10⁻²⁴", why: "An electron has a mass of only 9.1 × 10⁻³¹ kg. In a hydrogen atom it moves at something like 2.2 × 10⁶ m/s, or 2,200 km/s." },
      { do: "λ = 6.6 × 10⁻³⁴ / (2.0 × 10⁻²⁴) = 3.3 × 10⁻¹⁰ m", why: "The momentum is so tiny that the wave comes out long. A hydrogen atom is about 1 × 10⁻¹⁰ m across, so the distance around it is about 3 times that, and one wave just fits.", ask: "Will this wave be longer or shorter than that of the ball?" },
    ], end: "So for anything you can hold in your hand, you'll never notice the wave, and m v is all you need. For an electron in an atom, the wave is as big as the atom itself." },
    { kind: "read", title: "Why the law outlives its proof", body: [
      "Let's look at where we've ended up. We got conservation of momentum from Newton's picture of pushes, and that picture kept breaking down: near the speed of light, between charges that hear about each other late, and inside the atom. Yet momentum is still conserved in all those places. So the law must rest on something deeper than Newton. It does, and as far as anyone can tell it's this: the laws of nature are the same in every place.",
      "Here's a glimpse of how that leads to our law. Take two charges that push each other apart. There's energy stored between them, and it depends on how far apart they are. It can't depend on where the pair is, because the laws are the same everywhere. So if you shift both charges a small step to the right, the energy can't change.",
      "Now look at the two charges separately. The one on the right is pushed to the right, so it moves along with its push, and that gives you energy: force times distance. The one on the left is pushed to the left, so you have to move it against its push, and that costs you energy. Since the total can't change, the gain has to equal the cost. Both charges took the same step, so the two pushes must be equal and opposite. And that's the third law, right where we started.",
      "A much later lesson makes this idea exact and shows that it gives conservation of momentum for waves too. But we've been leaning on directions all along, plus and minus, sideways and down, and the next lesson gives us a proper way to handle them.",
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
    "Forces come in equal and opposite pairs that act on two different things. So whatever momentum, m v, one thing gains, the other loses.",
    "If nothing pushes from outside, the total momentum never changes. That holds separately for each direction.",
    "You can also get this without forces, from symmetry and from watching the same crash from a moving train.",
    "A crash can use up kinetic energy by turning it into heat, but it can't use up momentum.",
    "A rocket moves by throwing mass the other way. Every time its mass drops by half, it gains the same extra speed, 0.69 u.",
    "Near the speed of light, p = m v / √(1 − v²/c²). Light and fields carry momentum too.",
    "Momentum has a direction, and so do velocity and force. The next lesson is about the arrows that describe them all.",
  ],
};
