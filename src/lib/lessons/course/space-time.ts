import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "space-time", title: "Space-time", question: "Is time just another direction?", minutes: 100,
  description: "Learn space-time, the interval everyone agrees on, why some events can never affect others, and four-vectors.",
  steps: [
    { kind: "read", title: "Width and depth", body: [
      "Look at a box from the front and you see its width. It is the orange side in the sketch, where you look down on the box. Walk around it, and the blue side, which was depth, becomes width. Neither number belongs to the box. They depend on where you stand. We never worry about this, because our brains put the two together into one solid object. If we had grown up rushing past things at nearly the speed of light, perhaps we would do the same with space and time. We never have, so we must reason it out.",
      "Relativity does the same with space and time. Two people moving differently disagree on how far apart two events are, and on how long there was between them. Each sees a different mixture of one thing: space-time.",
      "We will draw that on a map, and then look for the thing that stays the same for everybody, as the box itself does.",
    ], sketch: { after: 1,
      kind: "free", shows: "A box seen from above, twice as wide as it is deep. One eye looks at it from the front, and another from the right side", points: { A: [-2, -1], B: [2, -1], C: [2, 1], D: [-2, 1], front: [0, -3.4], side: [5, 0] },
      parts: [
        { line: "A B C D", closed: true, fill: true, tone: "quiet", weight: "thin", name: "box" }, { line: "front A", dash: true, tone: "quiet" }, { line: "front B", dash: true, tone: "quiet" }, { line: "side B", dash: true, tone: "quiet" }, { line: "side C", dash: true, tone: "quiet" },
        { line: "A B", tone: "orange", weight: "thick", label: "width", side: "above" }, { line: "B C", tone: "blue", weight: "thick", label: "depth", side: "left" },
        { thing: "eye", at: "front", size: 0.9, turn: 90, label: "from the front", side: "right" }, { thing: "eye", at: "side", size: 0.9, label: "from the side", side: "below" },
      ],
    } },
    { kind: "read", title: "A map of where and when", body: [
      "Draw a map with place along the bottom and time going up the page. To keep it flat, we use only one direction of place, as along a straight road.",
      "One dot on this map is an event: something that happens at one place and one moment, like a snap of the fingers. Say you are at place 0. Then the dot in the sketch, 4 steps across and 5 steps up, is something that happened 4 steps away from you, at time 5.",
      "Your whole life is a line on this map, because at each time you are somewhere. That line is called a world line. If you sit still, time goes on and your place stays the same, so your line goes straight up: the orange one. If you walk steadily, every minute takes you the same bit across, so the line leans, like the blue one. If you speed up or turn back, it bends, like the purple one.",
    ], sketch: { after: 2,
      kind: "free", shows: "A map with place to the right and time upward. Three lines start at one point: one goes straight up, one leans to the right, and one goes out to the left and bends back. To the right of them is a single dot",
      parts: [
        { arrow: [[-2, 0], [5.4, 0]], weight: "thin", tone: "ink", label: "place", side: "right" }, { arrow: [[0, 0], [0, 6.2]], weight: "thin", tone: "ink", label: "time", side: "above" },
        { line: [[0, 0], [-0.8, 1.2], [-1.5, 2.6], [-1.3, 4], [-0.6, 5.3]], smooth: true, tone: "purple", weight: "thick", label: "turns back", side: "left" }, { line: [[0, 0], [0, 5.4]], tone: "orange", weight: "thick", name: "sits still" }, { line: [[0, 0], [1.9, 5.4]], tone: "blue", weight: "thick", label: "walks", side: "right" },
        { line: [[4, 0], [4, 5]], dash: true, tone: "quiet", is: 5, label: "5 steps", side: "right", name: "up" }, { span: [[0, 0], [4, 0]], away: -16, is: 4, label: "4 steps", name: "across" }, { dot: [4, 5], size: 1.5, label: "event", side: "above" },
      ],
    } },
    { kind: "read", title: "How big is a step?", body: [
      "Light covers 300 million meters in one second. With a step for a meter and a step for a second, its line would go 300 million steps across for a single step up. Nobody has paper for that. So we measure time in years and distance in light-years, the distance light covers in a year. Then light moves exactly 1 step across for each step up: the gold line in the sketch. Nothing is faster than light, so nothing leans over farther than light, and nobody who starts together with the light can get into the gray part.",
      "In these units the speed of light, c, is 1, because it goes 1 light-year in 1 year. Every other speed is a share of it. A ship at 0.6 covers 0.6 light-years in each year. Go up 1 year in the sketch, and the orange line has come 0.6 across.",
      "Any matched pair would do: seconds with light-seconds, or meters with the time light needs to cross a meter, about 3 billionths of a second. The point is to measure time and distance alike, as we do with width and depth.",
    ], sketch: { after: 1,
      kind: "free", shows: "A map with place to the right and time upward. Light goes 1 across for 1 up, a ship only 0.6 across. The part beyond the line of light is gray",
      parts: [
        { line: [[0, 0], [2.2, 2.2], [2.2, 0]], closed: true, fill: true, weight: "none", tone: "quiet", name: "gray" }, { text: "nobody\ngets here", at: [1.72, 0.52], tone: "quiet", name: "gray" },
        { arrow: [[-0.1, 0], [2.4, 0]], weight: "thin", label: "place", side: "right" }, { arrow: [[0, -0.1], [0, 2.4]], weight: "thin", label: "time", side: "above" },
        { line: [[0, 0], [2.2, 2.2]], tone: "gold", weight: "thick", label: "light", side: "right" }, { line: [[0, 0], [1.32, 2.2]], tone: "orange", weight: "thick", label: "ship at 0.6", side: "above" },
        { line: [[0, 1], [1, 1]], dash: true, tone: "ink", name: "one year" }, { text: "1 year", at: [-0.36, 1], name: "one year" }, { line: [[1, 1], [1, 0]], dash: true, tone: "ink" }, { line: [[0.6, 1], [0.6, 0]], dash: true, tone: "ink" },
        { dot: [0.6, 1], tone: "orange", size: 1.3 }, { dot: [1, 1], tone: "gold", size: 1.3 }, { text: "0.6", at: [0.6, -0.16] }, { text: "1", at: [1, -0.16] },
      ],
    } },
    { kind: "ask", question: "Kim and Leo leave home at the same moment. On the map, Kim's world line climbs steeply and Leo's leans far over to the side. Who is going faster?", answer: 1, options: [
      { text: "Kim, because the line is steeper", why: "On a graph of distance against time, steeper does mean faster. But here time goes up the page. A steep line means a lot of time and little distance." },
      { text: "Leo", why: "Right. For each year up the page, Leo gets farther across. The more a line leans, the faster the traveler, up to the slant of light and no farther." },
      { text: "The map does not tell", why: "It does. Go up the page by one year, and read how far across each of them has moved." },
    ] },
    { kind: "read", title: "First, turning a box", body: [
      "How do the numbers change when the view changes? For a box you know the answer from the lesson on vectors. If you turn your view by an angle θ, the new width is x cos θ + y sin θ, where x is the old width and y the old depth. In words: take a share of the width and add a share of the depth. (cos and sin are just two numbers between −1 and 1 that go with each angle.)",
      "The new depth is y cos θ − x sin θ, again a mixture of both, this time with a minus sign. (This is for a turn to the left. For a turn to the right, the plus and the minus change places.)",
      "Try it on a line on the floor, the orange one in the sketch. It goes 3 steps to the right and 4 steps back, so x = 3 and y = 4. Turn to the left by about 37°, to the purple directions, where the cosine is 0.8 and the sine is 0.6. The new width is 3 × 0.8 + 4 × 0.6 = 4.8. The new depth is 4 × 0.8 − 3 × 0.6 = 1.4. For space and time there is a rule of the same kind.",
    ], sketch: { after: 2,
      kind: "arrows", arrows: [{ label: "line", to: [3, 4] }], axes: [{ names: ["width", "depth"] }, { names: ["new width", "new depth"], turn: 36.87, tone: "purple" }], split: { of: "line", labels: ["", "1.4"] },
      also: [{ line: [[0, 0], [3.84, 2.88]], weight: "none", is: 4.8 }, { text: "4.8", at: [3.64, 1.95], tone: "blue" }, { line: [[3, 0], [3, 4]], dash: true, tone: "quiet", is: 4 }, { text: "4", at: [3.32, 0.95], tone: "quiet" }, { line: [[0, 0], [3, 0]], tone: "ink", is: 3 }, { text: "3", at: [1.5, -0.5] }, { angle: ["x0", "start", "x1"], is: 37 }, { text: "37°", at: [1.8, 0.4] }],
      alt: "A floor from above, with the width to the right and the depth upward. A line from the corner reaches 3 to the right and 4 up. A second pair of directions is turned to the left by 37 degrees. Along these two the same line reaches 4.8 and 1.4.",
    } },
    { kind: "read", title: "The rule for mixing", body: [
      "Now a ship passes you at speed v along the x direction, and you both set your clocks to 0 as it goes by. Later something happens, a flash perhaps. You say this event happened at place x and time t, counted from yourself. On board they say it happened at place X and time T, counted from the ship. The event is the same. Relativity gives the rule:",
      "X = (x − v t)/√(1 − v²) and T = (t − v x)/√(1 − v²)",
      "Read it aloud. The ship's distance is your distance with some of your time mixed in. The ship's time is your time with some of your distance mixed in.",
      "This is the Lorentz transformation from two lessons ago. There it had v²/c² under the root and v x/c² in the time. It looks shorter only because c is 1 here, and dividing by 1 changes nothing.",
    ] },
    { kind: "read", title: "What each piece is for", body: [
      "x − v t is there because the ship has moved. After a time t it is at v t. So the gap from the ship to the event is x − v t, by your rulers. In the sketch it is the orange piece.",
      "t − v x is there because of the clocks. The crew set a row of clocks along their ship, and for them all of these agree. For you they do not. You saw it with the two doors of the train: a clock that sits L farther forward, by the crew's rulers, is behind by v L.",
      "The division by √(1 − v²) is the same stretch we met with the light clock. It makes the distance larger because for you the crew's rulers are short, so more of them fit in. It makes the time larger because for the crew it is your clock that runs slow.",
    ], sketch: { after: 1,
      kind: "free", shows: "A straight road, as it is at your time t. You stand at its start. The ship has come as far as v t. The event is farther on, at x. Between the ship and the event lies x − v t",
      points: { zero: [0, 0], ship: [2.7, 0], event: [5.2, 0] },
      parts: [
        { line: [[-0.4, 0], [5.6, 0]], tone: "quiet" }, { line: "ship event", tone: "orange", weight: "thick", label: "x − v t", side: "above", name: "gap" },
        { thing: "person", at: "zero", size: 0.62, tone: "blue", label: "you", side: "above" }, { thing: "rocket", at: [2.02, 0.36], turn: -90, size: 0.9, tone: "purple", name: "ship" }, { text: "ship", at: [2.62, 0.95], tone: "purple", name: "ship" }, { thing: "lamp", at: [5.2, 0.5], size: 0.85, label: "event", side: "above" },
        { span: "zero ship", away: -18, label: "v t", side: "below" }, { span: "zero event", away: -52, label: "x", side: "below" },
      ],
    } },
    { kind: "work", title: "Going deeper: whose clock runs slow?", body: [
      "Here you may feel a bump. For you it is the ship's clock that runs slow. So should the crew's time not come out smaller than yours, and not larger? Let us ask the rule about both clocks, 5 years after the ship has passed you at 0.6. On your map these are two dots, both at the height 5.",
    ], sketch: {
      kind: "free", shows: "Your map: place to the right, time upward. The line of the ship leans to the right. At the time 5 your clock is at place 0 and the ship's clock at place 3",
      parts: [
        { arrow: [[-0.3, 0], [5, 0]], weight: "thin", label: "place", side: "right", name: "axes" }, { arrow: [[0, -0.3], [0, 6]], weight: "thin", label: "time", side: "above", name: "axes" }, { line: [[0, 0], [3.5, 5.833]], tone: "purple", weight: "thick", label: "ship", side: "right" },
        { line: [[0, 5], [3, 5]], dash: true, tone: "quiet", is: 3, name: "level" }, { text: "3", at: [1.5, 4.6], tone: "quiet", name: "three" }, { text: "5", at: [-0.45, 5], name: "level" }, { dot: [0, 5], size: 1.8, tone: "orange", name: "yours" }, { text: "your\nclock", at: [-0.95, 4.05], tone: "orange", name: "yours" }, { dot: [3, 5], size: 1.8, tone: "purple", name: "the ship's" }, { text: "the ship's\nclock", at: [4.45, 4.85], tone: "purple", name: "the ship's" },
        { text: "for the\ncrew: 6.25", at: [-1.32, 2.6], tone: "orange", name: "crew" }, { text: "shows 4", at: [4.45, 3.75], tone: "purple", name: "shows" },
      ],
    }, lines: [
      { do: "Your clock: x = 0, t = 5", why: "The event is: your clock shows 5. It happens at your own place, so x is 0.", point: ["yours"] },
      { do: "T = (5 − 0.6 × 0)/0.8 = 6.25", why: "For the crew 6.25 years have passed, and your clock shows only 5. So for them your clock runs slow, by 6.25/5 = 1.25.", point: ["yours", "+crew"] },
      { do: "The ship's clock: x = 0.6 × 5 = 3, t = 5", why: "The other event is: what the clock on board shows at your time 5. By then the ship has gone 3 light-years, so this event is not at your place.", ask: "Where is the ship's clock at your time 5?", point: ["the ship's", "ship", "level", "+three"] },
      { do: "T = (5 − 0.6 × 3)/0.8 = 3.2/0.8 = 4", why: "The ship's clock shows only 4 when yours shows 5. So for you their clock runs slow, and again by 5/4 = 1.25.", point: ["the ship's", "+shows"] },
      { do: "(t − v² t)/√(1 − v²) = t √(1 − v²)", why: "The same for any speed. With x = v t the top is t × (1 − v²). That is t times the root times the root, and one root cancels. So the clock on board shows your time multiplied by the root, as the light clock did." },
    ], end: "One rule says both. Each of you finds that the other's clock is the slow one. This is no quarrel, because the two answers are about two different events." },
    { kind: "work", title: "Work one through", body: [
      "A ship passes you at 0.6 of light speed. By your reckoning a lamp flashes 5 years later, at a place 4 light-years ahead. So t = 5 and x = 4. Where and when does it flash for the crew?",
    ], sketch: {
      kind: "free", shows: "Your map: place to the right, time upward. At the time 5 the ship is at place 3, and the lamp flashes at place 4",
      parts: [
        { arrow: [[-0.3, 0], [5, 0]], weight: "thin", label: "place", side: "right", name: "axes" }, { arrow: [[0, -0.3], [0, 6]], weight: "thin", label: "time", side: "above", name: "axes" }, { line: [[0, 0], [3, 5]], tone: "purple", weight: "thick", label: "ship", side: "right" },
        { line: [[4, 0], [4, 5]], dash: true, tone: "quiet", name: "flash" }, { text: "4", at: [4, -0.4], name: "flash" }, { text: "5", at: [-0.35, 5], name: "flash" }, { line: [[0, 5], [3, 5]], dash: true, tone: "quiet", label: "3", side: "above", name: "gone" },
        { line: [[3, 5], [4, 5]], tone: "orange", weight: "thick", label: "1", side: "above", name: "gap" }, { dot: [4, 5], size: 1.6, tone: "gold", label: "flash", side: "right" },
      ],
    }, lines: [
      { do: "√(1 − 0.6²) = √0.64 = 0.8", why: "First the stretch, since both answers need it. 0.6 × 0.6 is 0.36, and 1 − 0.36 is 0.64. The root is 0.8, because 0.8 × 0.8 is 0.64." },
      { do: "x − v t = 4 − 0.6 × 5 = 1", why: "Then the place. In 5 years the ship has covered 3 of the 4 light-years. So by your rulers the flash is 1 light-year ahead of it.", point: ["ship", "flash", "+gone", "+gap"] },
      { do: "X = 1/0.8 = 1.25 light-years", why: "For you the crew's rulers are short: what they call a light-year is only 0.8 of one for you. So more of them fit into the gap. To find how many, divide by 0.8.", ask: "Will the crew find more than 1 light-year, or less?", point: ["gap"] },
      { do: "T = (5 − 0.6 × 4)/0.8 = 2.6/0.8 = 3.25 years", why: "Then the time. The bit of your distance to mix in is v x = 0.6 × 4 = 2.4. We may take it off the years, because in matched units a light-year counts like a year. Then divide by the same root.", point: ["flash"] },
    ], end: "One flash, and two sets of numbers: 5 and 4 for you, 3.25 and 1.25 for them. Keep them. Something is hidden in both." },
    { kind: "read", title: "Going deeper: why the crew do not say 4", body: [
      "The ship's slow clock shows 5 × 0.8 = 4 years when yours shows 5. Why do the crew not say that the lamp flashed at 4, then?",
      "The sketch shows that moment, when it is 5 for you. The clock that shows 4 is in the ship, and the flash is 1.25 light-years farther forward. The crew's clock over there is behind, by 0.6 × 1.25 = 0.75, as with the doors of the train. And 4 − 0.75 is 3.25 again.",
    ], sketch: { after: 1,
      kind: "free", shows: "The ship, and a row of the crew's clocks that reaches from it to the lamp. All of it flies to the right. At your time 5 the clock in the ship shows 4, and the clock beside the lamp shows 3.25",
      parts: [
        { line: [[-1, 0], [4.7, 0]], weight: "thick", tone: "purple", name: "row" }, { line: [[0, 2.1], [0, 0]], tone: "purple", name: "here" }, { line: [[4, 2.1], [4, 0]], tone: "purple", name: "there" }, { thing: "rocket", at: [-0.95, 0.62], turn: -90, size: 1.3, name: "ship" }, { thing: "lamp", at: [4, 0.82], size: 1.5, label: "flash", side: "right" },
        { line: [[-0.7, 1.9], [0.7, 1.9], [0.7, 2.9], [-0.7, 2.9]], closed: true, fill: true, tone: "gold", name: "here" }, { text: "4", at: [0, 2.4], name: "here" }, { line: [[3.2, 1.9], [4.8, 1.9], [4.8, 2.9], [3.2, 2.9]], closed: true, fill: true, tone: "gold", name: "there" }, { text: "3.25", at: [4, 2.4], name: "there" }, { text: "clock in the ship", at: [0.5, 3.4], name: "here" }, { text: "clock at the flash", at: [4.4, 3.4], name: "there" },
        { span: [[0, 0], [4, 0]], away: -20, label: "1.25 for the crew", name: "gap" }, { arrow: [[1.2, 0.62], [2.8, 0.62]], tone: "orange", weight: "thin", label: "flies at 0.6", side: "above", name: "flies" },
      ],
    } },
    { kind: "read", title: "Which events are “now” on board?", body: [
      "On your map, everything that happens at the same moment for you lies on a flat line, because it is equally far up. The blue line in the sketch is your “now” when the ship passes. The crew have a “now” as well. Which dots on your map happen for them at the moment when their ship passes you?",
      "At that moment the clocks on board show 0. So we look for all events with T = 0. The rule says T = (t − v x)/√(1 − v²), and that is zero when its top, t − v x, is zero. So their “now” is the line",
      "t = v x",
      "With v = 0.5 it goes through t = 0.5 at place 1, and through t = 1 at place 2: the orange line in the sketch. The farther ahead a place is, the later is the moment that they call “now”. So their line climbs to the right.",
    ], sketch: { after: 3,
      kind: "free", shows: "Your map: place to the right, time upward. Your now is flat. The now of the crew climbs to the right, half a step for each step across",
      parts: [
        { arrow: [[0, -0.7], [0, 2.3]], weight: "thin", label: "time", side: "above", name: "axes" }, { line: [[-0.9, 0], [3.2, 0]], tone: "blue", weight: "thick", label: "your “now”", side: "right" }, { line: [[-0.9, -0.45], [3.2, 1.6]], tone: "orange", weight: "thick", label: "their “now”", side: "right" },
        { line: [[0, 0], [1.05, 2.1]], tone: "purple", label: "ship", side: "right" }, { line: [[1, 0], [1, 0.5]], dash: true, label: "0.5", side: "right" }, { line: [[2, 0], [2, 1]], dash: true, label: "1", side: "right" },
        { dot: [1, 0.5], tone: "orange", size: 1.3 }, { dot: [2, 1], tone: "orange", size: 1.3 }, { text: "place 1", at: [1, -0.26] }, { text: "2", at: [2, -0.26] },
      ],
    } },
    { kind: "try", title: "Draw a traveler on the map", body: [
      "You sit at place 0. A traveler leaves you at time 0. Raise the speed and watch two lines: the traveler's path, and the line of all events that the traveler calls “now” at the moment of leaving. The curve marks where a clock that left you at time 0 reads 1 year, whatever its speed. (A clock at 0.6 runs slow by 1/0.8 = 1.25 times. So it reads 1 year when yours reads 1.25.)",
    ], demo: { plot: "spacetime" },
      saw: "The path leans toward the light line, and the traveler's “now” line tips up toward it from the other side. They close like scissors and never reach light. The rule says the same. The path is x = v t. “Now” on board means T = 0, and that gives t = v x. Swap place and time, and one line turns into the other. That is how a change of speed differs from turning a box, where both lines turn the same way and keep their right angle. Where the path meets the curve, the traveler's own clock reads 1 year, and it is always later than 1 year on your clock." },
    { kind: "number", question: "Two stars 3 light-years apart flare at the same moment by your clocks. A ship flies from the first toward the second at 0.6 of light speed, where √(1 − v²) = 0.8. How many years apart are the flares by the ship's clocks?", answer: 2.25, unit: "years", hint: "Use T = (t − v x)/√(1 − v²) for each flare. Both have t = 0. One has x = 0 and the other x = 3. Ignore the sign.", why: "The first flare has T = 0. The second has T = (0 − 0.6 × 3)/0.8 = −2.25. The minus sign says the star ahead flared first, 2.25 years earlier. Same moment for you, over two years apart for the ship." },
    { kind: "read", title: "What everyone agrees on", body: [
      "For the box, everyone agrees on the true length of a diagonal, whatever their view. Test it on our line on the floor. Before the turn, 3² + 4² = 25. After it, 4.8² + 1.4² = 23.04 + 1.96 = 25. That is Pythagoras: the line is √25 = 5 long, from every side.",
      "Space-time has something like it, called the interval. Take two events: the ship passes you, and the lamp flashes. Between them there are 5 years and 4 light-years for you, and 3.25 years and 1.25 light-years for the crew. To add the squares, as for the box, does not work: you get 41, and the crew about 12.",
      "Now take the time between two events squared, and subtract the distance squared: t² − x². For you the interval is 5² − 4² = 9. Does the ship get the same answer? For the crew it is 3.25² − 1.25² = 10.5625 − 1.5625, which is 9 again. You disagree about the time and about the distance. On this number you agree.",
    ] },
    { kind: "work", title: "The 9 was no accident", body: [
      "One lamp and one ship might be luck. So let us do it with letters, for any event and any speed. What is T² − X²? We know both from the rule for mixing:",
      "X = (x − v t)/√(1 − v²) and T = (t − v x)/√(1 − v²)",
    ], lines: [
      { do: "T² − X² = ((t − v x)² − (x − v t)²)/(1 − v²)", why: "Square top and bottom of each. The square of a root is what stands under the root. So both have the same bottom, and both tops can stand over one line. Now multiply out the top." },
      { do: "(t − v x)² = t² − 2 v t x + v² x²", why: "The bracket times itself: t times t, then t times v x with a minus sign, which comes twice, and last v x times v x." },
      { do: "(x − v t)² = x² − 2 v t x + v² t²", why: "The same with x and t exchanged." },
      { do: "Top: t² + v² x² − x² − v² t²", why: "Subtract the second line from the first. The two middle terms, −2 v t x and +2 v t x, cancel.", ask: "Subtract the last line from the one before it. Which piece disappears?" },
      { do: "Top: (t² − x²) × (1 − v²)", why: "t² − v² t² is t² × (1 − v²). And v² x² − x² is −x² × (1 − v²). Both have the same bracket, so take it out." },
      { do: "T² − X² = t² − x²", why: "Below the line is 1 − v² as well. It cancels." },
    ], end: "The speed of the ship has dropped out completely. So at every speed the crew find the same interval as you. It works between any two events, too, when t is the time and x the distance between them. For the rule only multiplies by fixed numbers and subtracts, so the differences mix just as the places and times do." },
    { kind: "work", title: "Going deeper: between any two events", body: [
      "One of our two events was the passing of the ship, where all clocks were set to 0. Let us test the interval on two events of which neither is.",
      "Take the flash of the lamp, at x = 4 and t = 5, and a second flash at x = 5 and t = 10. The ship flies at 0.6, as before.",
    ], lines: [
      { do: "X = (5 − 0.6 × 10)/0.8 = −1.25 and T = (10 − 0.6 × 5)/0.8 = 8.75", why: "The second flash for the crew. By then the ship has gone 6 light-years, so this flash is behind it. That is the minus sign." },
      { do: "For you: 10 − 5 = 5 years and 5 − 4 = 1 light-year", why: "So much lies between the two flashes, by your clocks and rulers." },
      { do: "For the crew: 8.75 − 3.25 = 5.5 and −1.25 − 1.25 = −2.5", why: "The first flash had T = 3.25 and X = 1.25 for them. Subtract, and you have what lies between the two." },
      { do: "5² − 1² = 24 and 5.5² − 2.5² = 30.25 − 6.25 = 24", why: "They agree here too.", ask: "Now the two intervals. What do you expect?" },
      { do: "(1 − 0.6 × 5)/0.8 = −2.5 and (5 − 0.6 × 1)/0.8 = 5.5", why: "And this is why. Put the differences 1 and 5 straight into the rule, and out come the differences for the crew. It does not matter whether you subtract first or mix first." },
    ], end: "So everything we find for places and times counted from the passing of the ship also holds between any two events." },
    { kind: "read", title: "What the minus sign means", body: [
      "In everyday units, with all three directions of space, the interval is c² t² − x² − y² − z², where c is the speed of light. The c is there because nobody can subtract square meters from square seconds, but c t is a distance: how far light gets in the time t. And y and z, the other two directions of space, are subtracted just as x is.",
      "That minus sign makes all the difference. It is why time is not just a fourth direction like the other three. Turn yourself a quarter of the way around, and all of the depth has become width. On the left of the sketch both lines turn the same way, and they may turn as far as you like. But no change of speed can turn all of the time into distance. On the right the lines close like scissors toward the line of light, and they never get past it. Nobody can turn around and look along time as they look along a street.",
    ], sketch: { after: 1,
      kind: "pair", names: ["Turn yourself", "Change speed"],
      left: { kind: "free", shows: "Two lines at a right angle, width and depth. After a turn both have turned the same way, and the right angle is still there", parts: [
        { arrow: [[0, 0], [3, 0]], tone: "quiet", weight: "thin", label: "width", side: "below" }, { arrow: [[0, 0], [0, 3]], tone: "quiet", weight: "thin", label: "depth", side: "right" }, { arrow: [[0, 0], [2.683, 1.342]], tone: "orange" }, { arrow: [[0, 0], [-1.342, 2.683]], tone: "orange" },
        { arc: [0, 0], r: 1.9, from: 3, to: 26, tip: true, tone: "purple" }, { arc: [0, 0], r: 1.9, from: 93, to: 116, tip: true, tone: "purple" }, { angle: [[2.683, 1.342], [0, 0], [-1.342, 2.683]] },
      ] },
      right: { kind: "free", shows: "Two lines at a right angle, place and time. For someone who moves, both lean toward the line of light between them, one from each side", parts: [
        { line: [[0, 0], [2.6, 2.6]], dash: true, tone: "gold", label: "light", side: "above" }, { arrow: [[0, 0], [3, 0]], tone: "quiet", weight: "thin", label: "place", side: "below" }, { arrow: [[0, 0], [0, 3]], tone: "quiet", weight: "thin", label: "time", side: "left" }, { arrow: [[0, 0], [2.683, 1.342]], tone: "orange" }, { arrow: [[0, 0], [1.342, 2.683]], tone: "orange" },
        { arc: [0, 0], r: 1.9, from: 3, to: 26, tip: true, tone: "purple" }, { arc: [0, 0], r: 1.9, from: 87, to: 64, tip: true, tone: "purple" },
      ] },
    } },
    { kind: "read", title: "What the number tells you", body: [
      "Everybody finds 9 between the passing of the ship and the flash of the lamp. Is it the 9 of anything?",
      "Send someone from you to the lamp, at a steady speed, so that they arrive just as it flashes. They need 5 years for 4 light-years, so they fly at 0.8. Now ask this traveler about the two events. Both happened right here in the cabin, so the distance between them is 0. The interval is then nothing but the traveler's own time, squared. It must be 9 for them too, so their clock shows √9 = 3 years. That is the lowest dot in the sketch. The other two are the same flash as you and the crew count it, and the curve joins all the places and times with t² − x² = 9.",
      "So the square root of the interval is a time that you can read off: the time on a clock that goes steadily from the one event to the other.",
    ], sketch: { after: 2,
      kind: "free", shows: "A map with place to the right and time upward. A curve starts level at the time 3 and bends up toward the line of light. Three dots lie on it: one for you at place 4 and time 5, one for the crew at place 1.25 and time 3.25, and one for the traveler at place 0 and time 3",
      parts: [
        { arrow: [[-0.3, 0], [5.4, 0]], weight: "thin", label: "place", side: "right" }, { arrow: [[0, -0.3], [0, 6]], weight: "thin", label: "time", side: "above" }, { line: [[0, 0], [5, 5]], dash: true, tone: "gold" }, { text: "light", at: [4.2, 3.3], tone: "gold" }, { curve: "sqrt(9 + x^2)", from: 0, to: 4.6, tone: "purple" },
        { dot: [4, 5], tone: "blue", size: 1.5, label: "you", side: "above" }, { dot: [1.25, 3.25], tone: "orange", size: 1.5, label: "crew", side: "above" }, { dot: [0, 3], tone: "ink", size: 1.5, label: "traveler: 3", side: "left" },
      ],
    } },
    { kind: "number", question: "A ship travels steadily for 3 light-years in 5 years by our clocks. The square root of the interval, √(5² − 3²), is the time on board. How many years is that?", answer: 4, unit: "years", hint: "25 − 9 = 16. Now take the square root.", why: "√16 = 4 years. On board the ship the whole trip happens in one place, so x is 0 and the interval is simply the ship's own time squared. Every observer, however they move, gets the same 16, and so the same 4 years." },
    { kind: "work", title: "The straight path takes longest", body: [
      "Now the twins from the last lesson look simple. The brother stays at home for 10 years. His sister goes 4 light-years out in 5 years and comes back in 5 more. How much older is each of them when they meet again?",
    ], sketch: {
      kind: "free", shows: "A map with place to the right and time upward. The brother's line goes straight up from the time 0 to the time 10. The sister's line goes 4 across and 5 up, bends, and comes back to him",
      points: { bye: [0, 0], bend: [4, 5], again: [0, 10] },
      parts: [
        { arrow: [[-0.3, 0], [5.4, 0]], weight: "thin", label: "place", side: "right", name: "axes" }, { arrow: [[0, -0.3], [0, 11.4]], weight: "thin", label: "time", side: "above", name: "axes" }, { line: "bye again", tone: "blue", weight: "thick", name: "brother" }, { text: "brother", at: [-2.2, 7.8], tone: "blue", name: "brother" }, { text: "10 years", at: [-2.2, 6.6], tone: "blue", name: "ten" },
        { line: "bye bend again", tone: "orange", weight: "thick", name: "sister" }, { text: "sister", at: [5.4, 5], tone: "orange", name: "sister" }, { line: [[0, 5], "bend"], dash: true, tone: "quiet", label: "4", side: "above", name: "across" }, { span: [[0, 0], [0, 5]], away: 14, label: "5", side: "left", name: "up" },
        { text: "3 years", at: [4, 1.9], tone: "orange", name: "three" }, { text: "3 years", at: [4, 8.2], tone: "orange", name: "three" }, { dot: "bye", size: 1.3, name: "axes" }, { dot: "again", size: 1.3, name: "axes" },
      ],
    }, lines: [
      { do: "Brother: √(10² − 0²) = 10 years", why: "His line on the map goes straight up: 10 up, 0 across. The root of the interval between saying goodbye and meeting again is what his clock shows.", point: ["brother", "+ten"] },
      { do: "Sister: 5 up and 4 across, then 5 up and 4 back", why: "Her line has a bend in it. The root of the interval is the time on a clock that goes steadily. She does so on each half, but not on the whole trip. So we take one half at a time.", point: ["sister", "across", "up"] },
      { do: "Out: √(5² − 4²) = 3 years. Back: 3 years", why: "On the way back the distance is −4. Squared, it is 16 all the same.", ask: "The way home has the opposite direction. Does that give her time back?", point: ["sister", "+three"] },
      { do: "3 + 3 = 6 years", why: "So she ages 6, and he ages 10. It is the answer of the last lesson, and we only measured two lines on a map.", point: ["sister", "three", "ten", "brother"] },
    ], end: "On paper a path with a bend is longer than the straight one. On this map it is the other way around, because of the minus sign." },
    { kind: "read", title: "Why every detour costs", body: [
      "Is a bend always shorter in time, or only for these numbers? Take any two meetings, and draw the map of a person who goes steadily from the first to the second. On that person's own map the line goes straight up, like the blue one in the sketch, and all of the time counts.",
      "Anybody else who is at both meetings has to leave this line and come back to it, like the orange line. Cut their way into short bits, and look at the small triangle on one of them. While they climb a bit t, they also go some distance x to the side, and so their clock gains only √(t² − x²), which is less than t. No bit can ever gain more. So the sum is always smaller.",
      "Between two meetings, leaving gravity aside, the clock that never changes its motion always shows the most time. Every detour costs. The sister's clock was not damaged by turning around. She took another road through space-time, and that road has less time along it.",
    ], sketch: { after: 2,
      kind: "free", shows: "A map with time upward. Two lines lead from one meeting to the next: a straight one, and one that bends out to the right and comes back. On one short piece of it stands a small triangle, longer upward than to the side",
      points: { P: [0.85, 1.6], Q: [1.55, 3], R: [0.85, 3] },
      parts: [
        { line: [[0, 0], [0, 6.6]], tone: "blue", weight: "thick", label: "steady", side: "left" }, { line: [[0, 0], "P", "Q", [1.6, 4.2], [1, 5.4], [0, 6.6]], smooth: true, tone: "orange", weight: "thick", label: "detour", side: "right" },
        { line: "P R", tone: "purple", label: "t", side: "left" }, { line: "R Q", tone: "purple", label: "x", side: "above" }, { dot: "P", tone: "orange" }, { dot: "Q", tone: "orange" }, { dot: [0, 0], size: 1.5, label: "first meeting", side: "right" }, { dot: [0, 6.6], size: 1.5, label: "second meeting", side: "right" },
      ],
    } },
    { kind: "read", title: "The time that belongs to a clock", body: [
      "What if the road curves smoothly, and is nowhere straight? Cut it into many short straight bits and add up √(t² − x²) for each. Here t is how far up one bit goes, and x is how far across. This total is what a good clock measures, and it is called proper time. “Proper” here means “own”: the time that belongs to this clock.",
      "The muons in the ring at CERN turned all the time. Still each short bit counted for only about 1/29 of the time in the laboratory, and they lasted 29 times as long.",
    ] },
    { kind: "ask", question: "An astronaut and mission control disagree about the time and distance of a trip. Is one of them wrong?", answer: 2, options: [
      { text: "Yes, the astronaut", why: "The astronaut's measurements are as good as anyone's." },
      { text: "Yes, mission control", why: "Theirs are fine too." },
      { text: "No, and they agree on the interval", why: "Right. Like two people seeing one box from different sides." },
    ] },
    { kind: "read", title: "Three kinds of separation", body: [
      "An ordinary length squared is never negative. But t² − x² can be positive, negative or zero, and each case means something real.",
      "Positive: there is more time than distance, so something slower than light could be at both events. Take 13 years and 5 light-years. The speed it takes is distance divided by time, 5/13, and that is less than 1.",
      "The square root of the interval is what that traveler's own clock shows between them. Here it is √(169 − 25) = √144 = 12 years. We call this time-like. For the traveler nothing but time lies between the two events.",
    ] },
    { kind: "work", title: "More distance than time", body: [
      "Negative: there is more distance than time, and not even light could make the trip. Take two events that are 4 years and 5 light-years apart. The interval is 4² − 5² = −9. Nobody can be at both events.",
      "But some ship flies at just the speed that makes the two events happen at the same moment. Let the first be at place 0 and time 0, and the second at x = 5 and t = 4.",
    ], sketch: {
      kind: "free", shows: "A map with place to the right and time upward. The second event is at place 5 and time 4, below the line of light. A ship's now runs from the first event through the second",
      parts: [
        { arrow: [[-0.3, 0], [6, 0]], weight: "thin", label: "place", side: "right", name: "axes" }, { arrow: [[0, -0.3], [0, 5.6]], weight: "thin", label: "time", side: "above", name: "axes" }, { line: [[0, 0], [5.2, 5.2]], dash: true, tone: "gold", name: "light" }, { text: "light", at: [5.35, 5.5], tone: "gold", name: "light" },
        { line: [[0, 0], [5.9, 4.72]], tone: "orange", weight: "thick", label: "its “now”", side: "right", name: "now" }, { line: [[0, 0], [4.16, 5.2]], tone: "purple", weight: "thick", label: "ship", side: "above" },
        { line: [[5, 0], [5, 4]], dash: true, tone: "quiet", label: "4", side: "right", name: "second" }, { text: "5", at: [5, -0.42], name: "second" }, { dot: [0, 0], size: 1.5, label: "first", side: "left" }, { dot: [5, 4], size: 1.5, name: "second" }, { text: "second", at: [6.1, 3.7], name: "second" },
      ],
    }, lines: [
      { do: "4 = v × 5, so v = 4/5 = 0.8", why: "The second event must lie on the ship's “now”, the line t = v x. The speed is less than 1 because there is less time than distance. So such a ship can really exist.", ask: "How fast must the ship be? And is that allowed?", point: ["first", "second", "+now", "+ship"] },
      { do: "On board: 0² − X² = t² − x²", why: "There the time between the events is 0. And everyone agrees on the interval.", point: ["now", "first", "second"] },
      { do: "X = √(x² − t²) = √(25 − 16) = 3", why: "So X² is x² − t². On board the events are 3 light-years apart. (On the map the way from the first to the second looks longer than 5. That is only because paper adds the squares, and space-time subtracts them.)", point: ["first", "second", "now"] },
    ], end: "So √(x² − t²) is the distance between the two events, as that ship measures it. We call this space-like. For that ship nothing but space lies between them." },
    { kind: "read", title: "The odd one: zero", body: [
      "Zero: the two events are joined by a flash of light, so we call this light-like. Light sent off now is 3 light-years away in 3 years, and 3² − 3² = 0. It is the odd one. The events may be far apart in space and in time, yet the interval between them is nothing at all.",
      "Now use that everyone agrees on the interval. If it is zero for you, it is zero for the crew: T² − X² = 0. So X is just as large as T, and everyone finds that the flash goes 1 step across for each step up. The fact that started relativity, one speed of light for all, is packed into the minus sign.",
    ] },
    { kind: "read", title: "Past, future and neither", body: [
      "Nothing can carry a signal faster than light. So what can affect you, here and now? Only events that light had time to come from. Something 3 light-years away counts if it happened 3 years ago or earlier. All these events together are your past, the blue part of the sketch.",
      "What can you affect? Only events that light from you can reach. Something 3 light-years away counts if it will happen in 3 years or later. That is your future, the gold part.",
      "In between lies a third region: events so far off that light from them has not reached you yet, and light from you would come too late to touch them. At this moment they have nothing to do with you. At 3 light-years they fill the orange line, between 3 years ago and 3 years from now. Light from the Sun needs about 8 minutes to get here. If the Sun vanished this moment, you would go on enjoying the sunshine for 8 more minutes, and nobody could warn you.",
    ], sketch: { after: 2,
      kind: "spacetime", size: 5, cone: true, labels: { x: "place", t: "time", light: "" },
      also: [
        { text: "future", at: [-1.5, 3.6], name: "future" }, { text: "past", at: [-1.4, -3.6], name: "past" }, { line: [[3, -3], [3, 3]], tone: "orange", weight: "thick", label: "neither", side: "right" }, { dot: [0, 0], size: 1.6, name: "you" }, { text: "you, now", at: [-3.1, 0.6], name: "you" },
        { dot: [3, 3], tone: "orange", size: 1.3, label: "in 3 years", side: "right" }, { dot: [3, -3], tone: "orange", size: 1.3, label: "3 years ago", side: "right" },
      ],
    } },
    { kind: "read", title: "Two cones", body: [
      "What do your past and your future look like on the map? Throw a stone into a still pond, and a ring spreads out from it. Take a photo every second, and stack the photos, each one a little above the last. The rings grow from photo to photo, and together they make a cone that stands on its tip: the upper one in the sketch.",
      "This pile is a map with two directions of space, the two along the water, and with time going up. A flash of light from you, here and now, spreads like the ring, and you are the tip of the cone. The light that reaches you now came in from all around, like a ring that shrinks onto you. That makes a second cone, below you and upside down.",
      "These are called the light cones. Your future is inside the upper one, and your past inside the lower one. There the separation from you is time-like. On the cones it is light-like, and outside of them it is space-like. (With all three directions of space the rings become balls of light. Nobody can draw that, but the rule is the same.)",
    ], sketch: { after: 2,
      kind: "free", shows: "Two cones that touch with their tips, one above the other. The upper one is made of rings that grow, the lower one of rings that shrink toward the tip, where you are", view: { turn: 0, lift: 18 }, points: { you: [0, 0, 0] },
      parts: [
        { line: ["you", [2.837, -0.975, 3], [-2.837, -0.975, 3]], closed: true, fill: true, weight: "none", tone: "gold", name: "future" }, { line: ["you", [2.837, 0.975, -3], [-2.837, 0.975, -3]], closed: true, fill: true, weight: "none", tone: "blue", name: "past" }, { circle: [0, 0, 3], r: 3, around: [0, 0, 1], fill: true, tone: "gold", name: "future" }, { circle: [0, 0, -3], r: 3, around: [0, 0, 1], fill: true, tone: "blue", name: "past" },
        { circle: [0, 0, 1], r: 1, around: [0, 0, 1], tone: "gold", name: "future" }, { circle: [0, 0, 2], r: 2, around: [0, 0, 1], tone: "gold", name: "future" }, { circle: [0, 0, -1], r: 1, around: [0, 0, 1], tone: "blue", name: "past" }, { circle: [0, 0, -2], r: 2, around: [0, 0, 1], tone: "blue", name: "past" },
        { text: "your future", at: [0, 0, 3], name: "future" }, { text: "your past", at: [0, 0, -3], name: "past" }, { dot: "you", size: 1.6, label: "you, now", side: "right" }, { text: "after 1 s", at: [2.4, 0, 1] }, { text: "after 2 s", at: [3.4, 0, 2] }, { arrow: [[-3.8, 0, -2.6], [-3.8, 0, 2.6]], weight: "thin", label: "time", side: "above" },
      ],
    } },
    { kind: "ask", question: "A star 10 light-years away explodes, by our reckoning, right now. When could it first affect us?", answer: 1, options: [
      { text: "Immediately, through gravity", why: "Changes in gravity travel at the speed of light too." },
      { text: "In 10 years", why: "Right. No influence of any kind gets here sooner." },
      { text: "Never", why: "The light is on its way. It just needs time." },
    ] },
    { kind: "read", title: "What is happening on Mars now?", body: [
      "Is the robot on Mars driving or standing still at this moment? The engineers on Earth cannot say. Its radio signal travels at the speed of light, and it needs between 3 and 22 minutes, depending on where Mars is. All they ever get is news from the past.",
      "What lies outside your light cones cannot be known to you yet, by any method. Never mind the future: a fortune teller who could truly say what the robot is doing at this moment would already have outrun light.",
      "The word “now” is not even fixed out there. Someone rushing past you would pick a different moment on Mars to go with this one. If they fly toward it at 0.6, and it is 20 light-minutes away, their line t = v x is 0.6 × 20 = 12 minutes higher up there than yours: the orange piece in the sketch. What they call “now” on Mars is for you still 12 minutes in the future.",
    ], sketch: { after: 3,
      kind: "free", shows: "Your map: place to the right, time upward, with Mars 20 light-minutes away. Your now is flat. The now of someone who flies toward Mars at 0.6 climbs, and is 12 minutes higher at Mars",
      parts: [
        { arrow: [[0, -2], [0, 16.5]], weight: "thin", label: "time", side: "above", name: "you" }, { line: [[20, -2], [20, 15]], tone: "quiet", weight: "thick", name: "Mars" }, { text: "Mars", at: [20, 16.3], name: "Mars" }, { line: [[-1.5, 0], [22, 0]], tone: "blue", weight: "thick", label: "your “now”", side: "above", name: "your now" },
        { line: [[-1.5, -0.9], [22, 13.2]], tone: "purple", weight: "thick", label: "their “now”", side: "above", name: "their now" }, { line: [[20, 0], [20, 12]], tone: "orange", weight: "thick", label: "12", side: "right" }, { span: [[0, 0], [20, 0]], away: -22, label: "20", side: "below" }, { dot: [0, 0], size: 1.5, label: "you", side: "left" },
      ],
    } },
    { kind: "work", title: "Cause comes before effect", body: [
      "Does this muddle cause and effect? Could somebody find that the window broke before the stone was thrown?",
      "No. If one event could have caused another, a signal no faster than light could join them, and then the rule gives the same order for everybody. Put the cause at place 0 and time 0, and the effect at x and t.",
    ], sketch: { after: 2,
      kind: "free", shows: "A map with place to the right and time upward. The effect lies above the line of light that starts at the cause. The now of a ship at 0.9 runs a little below the line of light. Another event, at place 5 and time 4, lies below the ship's now",
      parts: [
        { arrow: [[-0.3, 0], [6, 0]], weight: "thin", label: "x", side: "right", name: "axes" }, { arrow: [[0, -0.3], [0, 5.8]], weight: "thin", label: "t", side: "above", name: "axes" }, { line: [[0, 0], [5.4, 5.4]], dash: true, tone: "gold", label: "light", side: "above" }, { line: [[0, 0], [5.8, 5.22]], tone: "orange", weight: "thick", label: "its “now”", side: "right", name: "now" },
        { dot: [0, 0], size: 1.6, label: "cause", side: "left" }, { dot: [2.2, 4.2], tone: "purple", size: 1.6, label: "effect", side: "above" }, { dot: [5, 4], tone: "blue", size: 1.6, label: "x = 5\nt = 4", side: "below", name: "other" },
      ],
    }, lines: [
      { do: "T = (t − v x)/√(1 − v²)", why: "The time of the effect for a ship that passes at speed v. The cause is at time 0 for everybody. So the question is: can T be negative?", point: ["cause", "effect"] },
      { do: "x is no more than t", why: "If light had time to get across, there are at least as many years as light-years between the two.", point: ["effect", "light"] },
      { do: "v x is less than t, so T stays positive", why: "The ship's v is less than 1, so v x is less than x, and x was no more than t. On the map the ship's “now” stays below the line of light, and the effect lies above both. (If x is zero or negative, nothing is taken off t at all.) So the effect comes later for everybody.", ask: "The ship is slower than light. What does that say about v x?", point: ["effect", "light", "+now"] },
      { do: "x = 5, t = 4, v = 0.9: T = (4 − 4.5)/0.436 = −1.15", why: "Now two events that cannot reach each other: light would need 5 years, and there are only 4. This event lies below the ship's “now”. So for the ship it comes first.", point: ["now", "+other"] },
    ], end: "Only events that cannot reach each other can swap their order. This is also why a signal faster than light would be such trouble. For some observers it would arrive before it was sent, and then you could arrange to get an answer before you had asked." },
    { kind: "work", title: "Going deeper: an answer before the question", body: [
      "An answer before you had asked: that sounds like a trick, so let us do it.",
      "Imagine a telephone that needs no time at all, by the clocks of whoever is calling. If there is such a thing, it must work for everyone who moves steadily, because the laws are the same for all of them. You have one, and so has a friend. The friend is 4 light-years ahead of you, in a ship that flies on, away from you, at 0.6.",
    ], sketch: { after: 2,
      kind: "free", shows: "Your map: place to the right, time upward. The question runs flat from you to your friend at place 4. The answer runs back along the friend's tilted now, and reaches your place below the start",
      points: { ask: [0, 0], friend: [4, 0], early: [0, -2.4] },
      parts: [
        { arrow: [[-0.3, 0], [5.6, 0]], weight: "thin", label: "place", side: "right", name: "axes" }, { arrow: [[0, -3], [0, 1.6]], weight: "thin", label: "time", side: "above", name: "axes" }, { line: [[2.5, -2.5], [4.84, 1.4]], tone: "purple", weight: "thick", name: "ship" }, { text: "friend's ship", at: [3.2, 1.35], tone: "purple", name: "ship" },
        { line: [[0.8, -1.92], [5.4, 0.84]], dash: true, tone: "purple", name: "now" }, { text: "their “now”", at: [6.6, 0.95], tone: "purple", name: "now" }, { arrow: "ask friend", tone: "blue", weight: "thick", label: "question", side: "above" }, { arrow: "friend early", tone: "orange", weight: "thick", label: "answer", side: "below" },
        { line: "ask early", tone: "gold", weight: "thick", label: "2.4", side: "left", name: "drop" }, { dot: "ask", size: 1.5, name: "ask" }, { dot: "early", tone: "orange", size: 1.5, name: "early" },
      ],
    }, lines: [
      { do: "You ask at place 0 and time 0", why: "This is where the question starts.", point: ["ask"] },
      { do: "Your friend hears it at place 4 and time 0", why: "No time has passed, by your clocks. So on your map the question runs along a flat line.", point: ["+question", "ship"] },
      { do: "Your friend's “now” drops by 0.6 for each step toward you", why: "Your friend answers at once. The answer needs no time by the ship's clocks, so on your map it runs along the ship's line “now”. That line is tilted. It climbs by v for each step ahead, so on the way back to you it goes down.", ask: "Along which line on your map does the answer run?", point: ["+now", "+answer"] },
      { do: "4 × 0.6 = 2.4 years down", why: "It is 4 steps back to you.", point: ["answer", "+drop"] },
      { do: "The answer reaches you at time −2.4", why: "That is 2.4 years before you asked.", point: ["+early", "drop", "ask"] },
    ], end: "You could hear the answer, and then decide never to ask. That makes no sense. It need not be a telephone without any delay, either. Every signal faster than light leads to the same nonsense, if the ship is fast enough. That is a strong reason to think that no such signal exists, and nobody has ever found one." },
    { kind: "ask", question: "Event B happens 3 years after event A, but 5 light-years away. What is true?", answer: 0, options: [
      { text: "A cannot have caused B, and some observers say B came first", why: "Right. t² − x² = 9 − 25 is negative. A ship at more than 0.6 of light speed, going from A's place toward B's, puts B first. No harm is done, since neither can affect the other." },
      { text: "A came first, so A may have caused B", why: "Coming first is not enough. The news would have to cover 5 light-years in 3 years, faster than light." },
      { text: "A cannot have caused B, but everyone agrees A came first", why: "Everyone agrees on the order only when light had time to get from one to the other. Here it did not." },
    ] },
    { kind: "read", title: "Why energy and momentum pair up", body: [
      "Place and time are not the only things that mix. Another pair does it by the very same rule, and a small trick finds it.",
      "Double both x and t, and the crew's X and T are doubled too. In the same way you may multiply or divide both by any number, as long as you and the crew use the same one. What comes out still mixes by the same rule.",
      "So follow a small object with mass m on a short trip: x across in time t. Which numbers do you and the crew agree on? The mass m, because we always mean the mass at rest. And the time that the object's own clock shows for the trip, because that is the root of the interval. We will divide by this time and multiply by m.",
      "Why not divide by t, as we do for an ordinary speed? Because people disagree about t as well, and then the result mixes in an untidy way. You have seen it: that is the rule for adding speeds, with its extra piece below the line.",
    ] },
    { kind: "work", title: "Divide by the object's own time", body: [
      "The object goes at the speed v, so its trip is x = v t. We divide t and x by its own time and multiply by m.",
    ], lines: [
      { do: "Own time = √(t² − x²) = √(t² − v² t²) = t √(1 − v²)", why: "It is the root of the interval. Put v t in the place of x. Then t² is in both pieces. Take it out of the root, where it becomes t." },
      { do: "m t/(t √(1 − v²)) = m/√(1 − v²)", why: "This is the time part, multiplied by m and divided by the own time. The t cancels.", ask: "Now divide m t by this own time. What is left?" },
      { do: "m v t/(t √(1 − v²)) = m v/√(1 − v²)", why: "This is the distance part, treated in just the same way." },
      { do: "E = m/√(1 − v²) and p = m v/√(1 − v²)", why: "But those are old friends. In the last lesson the energy was m c²/√(1 − v²/c²) and the momentum was m v/√(1 − v²/c²). With c = 1 they are what we have just found." },
      { do: "m = 4, v = 0.6: E = 4/0.8 = 5 and p = 0.6 × 5 = 3", why: "One example. We will need this object again. Notice that p is v times E." },
    ], end: "So the energy is the time part of something, and the momentum is its distance part." },
    { kind: "read", title: "Energy and momentum mix", body: [
      "Now a ship passes, and its crew measure the same object. From here on v is the speed of the passing ship again, not of the object.",
      "E is made from t, and p is made from x, by one and the same dividing and multiplying. So E and p must mix exactly as t and x do. Put E in the place of t and p in the place of x:",
      "new p = (p − v E)/√(1 − v²) and new E = (E − v p)/√(1 − v²)",
      "“New” means: for the crew. Some of your energy is mixed into their momentum, and some of your momentum into their energy.",
    ] },
    { kind: "work", title: "Going deeper: fly beside the object", body: [
      "Test the rule on the object with mass 4, energy 5 and momentum 3. It flies at 0.6. Let the ship fly at 0.6 as well, right beside it. The root is 0.8.",
    ], lines: [
      { do: "new p = (3 − 0.6 × 5)/0.8 = 0", why: "For the crew the object stands still beside them. A thing at rest has no momentum, and the rule knows it.", ask: "What should the crew find for the momentum of a thing that flies along beside them?" },
      { do: "new E = (5 − 0.6 × 3)/0.8 = 3.2/0.8 = 4", why: "A thing at rest still has the energy m c², and with c = 1 that is m. The mass is 4. It fits again." },
    ], end: "The energy of rest, which was such a surprise in the last lesson, comes out by itself." },
    { kind: "read", title: "Four numbers that belong together", body: [
      "Momentum has three parts, one for each direction. The rule mixes E only with the part along the flight of the ship. The other two parts of the momentum, sideways to the motion, do not change, just as widths do not.",
      "Four numbers that mix this way, one for time and three for the directions of space, are called a four-vector. Time and the three places x, y and z are one. Energy and the three parts of momentum are another.",
      "There is a short way to write one. Physicists write p with a small Greek letter, p_μ (say “p mu”). The μ is a label that stands in turn for t, x, y and z. So p_t is the energy, and p_x, p_y and p_z are the three parts of the momentum. One symbol, four numbers.",
    ] },
    { kind: "work", title: "Mass is what they agree on", body: [
      "Every four-vector has its own “interval”, found the same way: time part squared minus space part squared. Everyone must agree on it, because it follows from the rule of mixing. So what is it for energy and momentum? In the sketch the momentum goes across and the energy up, as place and time did. Here v is the speed of the object again.",
    ], sketch: {
      kind: "free", shows: "A map with the momentum p to the right and the energy E upward. A curve starts level at the energy 4 and bends up. On it lie the dot with p 3 and E 5, and the lowest dot, with p 0 and E 4",
      parts: [
        { arrow: [[-0.3, 0], [6, 0]], weight: "thin", label: "p", side: "right", name: "axes" }, { arrow: [[0, -0.3], [0, 6.6]], weight: "thin", label: "E", side: "above", name: "axes" }, { curve: "sqrt(16 + x^2)", from: 0, to: 4.6, tone: "purple", name: "curve" },
        { line: [[3, 0], [3, 5]], dash: true, tone: "quiet", label: "5", side: "right", name: "object" }, { text: "3", at: [3, -0.45], name: "object" }, { dot: [3, 5], tone: "orange", size: 1.5, name: "object" }, { dot: [0, 4], size: 1.5, name: "rest" }, { text: "at rest: 4", at: [-1.4, 4], name: "rest" },
      ],
    }, lines: [
      { do: "E² = m²/(1 − v²) and p² = m² v²/(1 − v²)", why: "Square E = m/√(1 − v²) and p = m v/√(1 − v²), top and bottom. (If the object flies at a slant, p² is the squares of its three parts added up, by Pythagoras.)" },
      { do: "E² − p² = m² (1 − v²)/(1 − v²)", why: "Both have the same bottom. On top stands m² − m² v², and m² can be taken out." },
      { do: "E² − p² = m²", why: "The bracket cancels, and the speed is gone.", ask: "What is left when the bracket cancels?" },
      { do: "5² − 3² = 16 = 4²", why: "Our object with E = 5 and p = 3. The root is its mass, 4.", point: ["object", "rest", "+curve"] },
      { do: "E² = (p c)² + (m c²)²", why: "Take p² to the other side, put in the c of everyday units, and you have the line from the last lesson." },
    ], end: "What everyone agrees on is the mass. The energy and the momentum of an object depend on who looks: each observer finds another dot on the same curve, and its lowest point is the mass." },
    { kind: "read", title: "A dot product for space-time", body: [
      "Behind this stands a general rule. Take any two four-vectors, multiply their time parts, and subtract the products of their matching space parts. For two of them called a and b that is a_t b_t − a_x b_x − a_y b_y − a_z b_z. (As with p, the small letter says which part is meant: a_t is the time part of a.)",
      "The answer is the same for every observer. It is the dot product of arrows once more, with the minus sign of space-time. The “interval” is the special case in which a and b are the same four-vector.",
    ] },
    { kind: "work", title: "Going deeper: two four-vectors at once", body: [
      "Why is a_t b_t − a_x b_x − a_y b_y − a_z b_z the same for everyone? The idea is the one that worked for the dot product of arrows. To keep the lines short, we leave out y and z. They go just like x.",
    ], lines: [
      { do: "a + b is a four-vector too", why: "Mixing only multiplies by fixed numbers and adds. So you may first add a and b and then mix, or first mix and then add. The result is the same." },
      { do: "(a_t + b_t)² − (a_x + b_x)²", why: "This is the interval of the sum. So everyone agrees on it." },
      { do: "Multiplied out: (a_t² − a_x²) + (b_t² − b_x²) + 2 (a_t b_t − a_x b_x)", why: "Each square gives three pieces, as (a + b)² is a² + b² + 2 a b. Sort them: what belongs to a alone, what belongs to b alone, and what belongs to both." },
      { do: "Everyone agrees on a_t b_t − a_x b_x", why: "They agree on the whole. They agree on the first two brackets, which are the intervals of a and of b. So they must agree on what is left." },
      { do: "5 × 5 − 4 × 3 = 13", why: "Try it. Let a be the flash of our lamp, with t = 5 and x = 4. Let b be the ship at your time 5, with t = 5 and x = 3." },
      { do: "3.25 × 4 − 1.25 × 0 = 13", why: "For the crew, a is 3.25 and 1.25. And b is their own clock, which shows 5 × 0.8 = 4 and never left its place. Other numbers, and the same answer." },
    ], end: "With two arrows it was the lengths that everyone agreed on, and so the dot product. Here it is the intervals." },
    { kind: "read", title: "One unit for all three", body: [
      "With c = 1, a thing at rest has E = m. So mass, energy and momentum can share one unit. Physicists use the energy an electron gains from a million volts, called 1 MeV. An electron has a mass of 0.511 MeV and a proton 938 MeV. That means: the electron's m c² is as much energy as it would gain from 0.511 million volts.",
      "To get back to everyday units, put in a c wherever the units need one. Look at E = m. On the left are joules, on the right kilograms, and a joule is a kilogram times a speed squared. So the c must come in squared: E = m c².",
    ] },
    { kind: "number", question: "A particle has energy 13 and momentum 5, in the same units, with c = 1. What is its mass?", answer: 12, unit: "in those units", hint: "m² = E² − p² = 169 − 25.", why: "√144 = 12. Now fly along with the particle. Its speed is p/E = 5/13, and √(1 − v²) is then 12/13. The mixing rule gives new p = 0, because 5 − 5/13 × 13 is 0, and new E = 12, because 13 − 5/13 × 5 is 144/13, and that divided by 12/13 is 12. A different mixture, and the same mass." },
    { kind: "read", title: "Light, which has no mass", body: [
      "Light comes in packets called photons. The energy of one is E = h f, where f is the frequency of the light, the number of waves that arrive each second, and h is a tiny fixed number, Planck's constant.",
      "In the last lesson light had E = p c. So with c = 1 its momentum is equal to its energy, and E² − p² = 0. A photon has no mass.",
      "And there is no one for whom it is standing still. For such a person its momentum would be zero. But the energy is as large as the momentum, so that would be zero too, and there would be no photon left.",
    ] },
    { kind: "work", title: "Run to meet a photon", body: [
      "What happens if you run to meet a photon? It has the energy E for the lamp that sent it. You fly toward it at speed v. We use the rule for mixing, with you as the passing ship.",
    ], lines: [
      { do: "p = −E", why: "Count your own direction as plus. The photon's momentum points toward you, against your direction, so it is negative. Its size is E.", ask: "The photon comes toward you. Is its momentum plus or minus?" },
      { do: "new E = (E + v E)/√(1 − v²) = E (1 + v)/√(1 − v²)", why: "Put −E in the place of p in E − v p. Minus times minus is plus. Both pieces have an E, so take it out. What is left is the factor by which the energy grows." },
      { do: "new p = (−E − v E)/√(1 − v²)", why: "It is the new E with a minus sign. So the momentum is still just as large as the energy. And since momentum is energy times speed, the speed is still 1." },
      { do: "v = 0.8: 1.8/0.6 = 3", why: "Put in a number. The root √(1 − 0.8²) is 0.6. For you this photon has three times the energy." },
    ], end: "More energy means higher frequency, because E = h f and h never changes. You see the light turned toward blue." },
    { kind: "read", title: "The same 3 as before", body: [
      "You have seen that 3 before: in the last lesson, the flashes of the twin on her way home at 0.8 came three times as often. There we counted arrivals. Here we mixed energy with momentum. Two very different ideas give exactly the same number.",
      "They have to. A wave of light is a row of crests, and each crest is like one of her flashes. If the crests arrive three times as often, the frequency is three times as high, and so is the energy h f. It works for every speed, not only for 0.8.",
    ] },
    { kind: "work", title: "Going deeper: counting and mixing at every speed", body: [
      "In the last lesson, at 0.8, a slow clock sent a flash every 5/3 years. Each one had 4/3 light-years less to go, so they arrived every 5/3 − 4/3 = 1/3 of a year. Let us do this once more, now with letters. Do we get the factor (1 + v)/√(1 − v²) that came from mixing? The sketch shows two of her flashes, drawn for 0.8.",
    ], sketch: {
      kind: "free", shows: "Your map: place to the right, time upward. The ship comes toward you from the right. It sends two flashes, the second one higher up and nearer. They run to you along slanted lines and arrive shortly after each other",
      points: { one: [3, 0], over: [3, 1.6667], two: [1.6667, 1.6667], early: [0, 3], late: [0, 3.3333] },
      parts: [
        { arrow: [[-0.2, -0.3], [4, -0.3]], weight: "thin", label: "place", side: "right", name: "axes" }, { arrow: [[0, -0.5], [0, 4]], weight: "thin", label: "time", side: "above", name: "axes" }, { line: [[3.24, -0.3], [0.8, 2.75]], tone: "purple", weight: "thick", name: "ship" }, { text: "her ship", at: [1.95, 2.7], tone: "purple", name: "ship" },
        { line: "one over", dash: true, label: "5/3", side: "right", name: "up" }, { line: "over two", dash: true, label: "4/3", side: "above", name: "nearer" }, { line: "one early", tone: "gold", name: "flashes" }, { line: "two late", tone: "gold", name: "flashes" }, { dot: "one", tone: "gold", size: 1.4, name: "flashes, sent" }, { dot: "two", tone: "gold", size: 1.4, name: "flashes, sent" },
        { line: "early late", tone: "orange", weight: "thick", label: "1/3", side: "left", name: "gap" },
      ],
    }, lines: [
      { do: "One flash every 1/√(1 − v²) years", why: "Her clock runs slow by this factor. At 0.8 it was the 5/3.", point: ["ship", "sent", "+up"] },
      { do: "Each has v/√(1 − v²) less to go", why: "Speed times time: so much closer has she come since the last flash. At 0.8 it was the 4/3.", point: ["ship", "sent", "+nearer"] },
      { do: "Gap between arrivals: (1 − v)/√(1 − v²)", why: "Subtract the second from the first. Both have the same bottom. At 0.8 this is 0.2/0.6 = 1/3.", point: ["flashes", "+gap"] },
      { do: "√(1 − v²)/(1 − v) flashes each year", why: "How often they come is 1 divided by the gap, so the fraction is turned over. A gap of 1/3 of a year means 3 a year.", ask: "If you know the gap, how do you find how many come in a year?", point: ["gap"] },
      { do: "√(1 − v²) (1 + v)/(1 − v²)", why: "It does not look like our factor yet. So multiply top and bottom by 1 + v, which changes nothing. Below, (1 − v)(1 + v) is 1 + v − v − v², and that is 1 − v²." },
      { do: "(1 + v)/√(1 − v²)", why: "1 − v² is the root times the root. One of them cancels with the root on top, and the other stays below." },
    ], end: "This is our factor. Counting arrivals and mixing energy with momentum agree at every speed." },
    { kind: "read", title: "Waves in a second, waves in a meter", body: [
      "There is a hint in this. Energy goes with frequency, which counts waves in time. So momentum, its partner, should go with the number of waves in a meter. Call the length of one wave λ. If it is 0.2 meters, 5 waves fit into a meter, and 5 is 1/0.2. So the number of waves in a meter is 1/λ.",
      "The hint is right, with the same tiny number h: p = h/λ. For light you can check it: with c = 1 a wave of length λ goes by in a time λ, so f is 1/λ, and p = E = h f, which is h/λ.",
      "You met that rule in the lesson on momentum, for light and for electrons. Now you can see why the same h stands in both: E and p are two sides of one thing. (Why the waves mix just as t and x do comes in the lesson on light and motion. In short: everyone counts the same crests.)",
    ] },
    { kind: "number", question: "You fly straight toward a lamp at 0.6 of light speed, where √(1 − v²) = 0.8. By what factor is the energy of each photon greater for you?", answer: 2, unit: "times", hint: "(1 + v) divided by √(1 − v²).", why: "1.6/0.8 = 2. Twice the energy and twice the frequency. Red light with waves 700 nanometers long (billionths of a meter) would reach you with waves of 350, beyond violet." },
    { kind: "read", title: "Two become one", body: [
      "Take any crash. You add up the momentum of all the particles before it and after it, and the total is the same. Someone in a passing ship does the sum too. For them each particle has new p = (p − v E)/√(1 − v²). Here v is the speed of the ship, so v and the root are the same for every particle, and we may add up first and mix afterward. Their total is your total of p, minus v times your total of E, divided by the root.",
      "If their total stays the same, and your total of p stays the same, then your total of E must stay the same too. Nothing else is left. So conservation of energy and conservation of momentum are really one law, seen from different sides. In the short way of writing: the total of p_μ before is the total of p_μ after. Let the label be t, and it speaks of energy. Let it be x, y or z, and it speaks of momentum.",
      "Totals mix by the same rule as single particles do. So a whole crowd of particles has a mass as well: square its total energy, subtract the square of its total momentum, and take the root.",
    ] },
    { kind: "work", title: "Going deeper: one crash, seen from two places", body: [
      "See it happen with numbers. Take the two lumps of clay from the last lesson. Each has a mass of 1 kg. They meet head-on, each at 0.6, and stick. With c = 1 we count energy and momentum in kilograms too.",
      "You watch from the side, and for you the big lump stands still afterward. A crew fly past at 0.6, beside the first lump. What must be true if momentum is conserved for them as well? The arrows in the sketch are momenta, before the crash above and after it below.",
    ], sketch: { after: 2,
      kind: "pair", names: ["For you", "For the crew"],
      left: { kind: "free", shows: "Above, two equal lumps with equal arrows toward each other. Below, one large lump without an arrow", parts: [
        { dot: [-1.35, 2], tone: "blue", size: 2.6, name: "lumps" }, { dot: [1.35, 2], tone: "gold", size: 2.6, name: "lumps" }, { arrow: [[-1.1, 2], [-0.35, 2]], tone: "ink", label: "0.75", side: "above", name: "lumps" }, { arrow: [[1.1, 2], [0.35, 2]], tone: "ink", label: "−0.75", side: "above", name: "lumps" }, { dot: [0, 0], tone: "green", size: 3.6, label: "at rest", side: "below", name: "big" }, { line: [[-1.6, 1], [1.6, 1]], dash: true, tone: "quiet" },
      ] },
      right: { kind: "free", shows: "Above, one lump at rest and one with a long arrow toward it. Below, one large lump with an arrow just as long", parts: [
        { dot: [-1.35, 2], tone: "blue", size: 2.6, name: "first" }, { dot: [1.35, 2], tone: "gold", size: 2.6, name: "second" }, { arrow: [[1.1, 2], [-0.775, 2]], tone: "ink", label: "−1.875", side: "above", name: "second" }, { dot: [0.8, 0], tone: "green", size: 3.6, name: "big" }, { arrow: [[0.45, 0], [-1.425, 0]], tone: "orange", label: "−0.75 × E", side: "below", name: "after" }, { line: [[-1.6, 1], [1.6, 1]], dash: true, tone: "quiet" },
      ] },
    }, lines: [
      { do: "E = 1/0.8 = 1.25 and p = 0.6 × 1.25 = 0.75", why: "Each lump for you, before the crash. The second one flies the other way, so its p is −0.75.", point: ["left.lumps"] },
      { do: "First lump: new p = (0.75 − 0.6 × 1.25)/0.8 = 0", why: "For the crew it stands still beside them.", point: ["right.first"] },
      { do: "Second lump: new p = (−0.75 − 0.6 × 1.25)/0.8 = −1.875", why: "This one races toward them. So −1.875 is the crew's total before the crash.", point: ["+right.second"] },
      { do: "After: new p = (0 − 0.6 × E)/0.8", why: "For you the big lump has no momentum. It has some energy E, and for the crew this E gives it a momentum.", point: ["left.big", "right.big"] },
      { do: "−0.75 × E = −1.875, so E = 2.5", why: "0.6/0.8 is 0.75. The crew's total must be the same before and after, and this happens only if E is 1.875/0.75.", ask: "The crew's total must still be −1.875. What must E be?", point: ["right.second", "right.big", "+right.after"] },
    ], end: "And 2.5 is 1.25 + 1.25, the energy of the two lumps before the crash. If any of it had vanished, the crew's momentum would not add up. So momentum can be conserved for the crew only if energy is conserved for you. (The energy of the big lump at rest is its mass, 2.5 kg. You found that in the last lesson.)" },
    { kind: "read", title: "What is still open", body: [
      "This is what progress in physics often looks like. Things that seemed separate turn out to be views of the same thing: space and time, energy and momentum, two conservation laws.",
      "Be honest about what it leaves open, though. We know that time enters with the opposite sign from space. Nobody knows a deeper reason why.",
      "And gravity adds one more surprise, which comes much later: space-time itself can be curved.",
    ] },
    { kind: "ask", question: "An electron and its antiparticle meet almost at rest in empty space and vanish into light. They always make at least two photons, never just one. Why?", answer: 1, options: [
      { text: "One photon could not carry that much energy", why: "A photon can have any energy at all. Something else is wrong." },
      { text: "One photon would carry momentum, and there was none before", why: "Right. A photon's momentum equals its energy, so it is never zero. Two photons can fly off in opposite directions and their momenta cancel." },
      { text: "There were two particles, so there must be two photons", why: "The number of particles is not conserved. Sometimes three photons come out." },
    ] },
    { kind: "number", question: "Each of the two had a mass of 0.511 MeV, and they were at rest. Treat the two photons that come out as one system. What is the mass of the pair, in MeV?", answer: 1.022, unit: "MeV", hint: "Add up the energies and add up the momenta. Then use m² = E² − p².", why: "The total energy is 0.511 + 0.511 = 1.022, and the total momentum is 0, so the mass of the pair is 1.022. Neither photon has any mass alone, but the two together have as much as the particles they came from. The masses of the parts do not simply add up." },
  ],
  recap: [
    "Space and time mix, like width and depth. The rule is X = (x − v t)/√(1 − v²) and T = (t − v x)/√(1 − v²).",
    "Everyone agrees on the interval, t² − x². When it is positive, its square root is the time on a clock that goes steadily from one event to the other.",
    "Nothing affects you faster than light can, so your past and your future are cones.",
    "The order of two events can change only if neither could affect the other.",
    "Energy and momentum are two sides of one quantity, and E² − p² = m².",
    "A photon has no mass, so its energy equals its momentum when c = 1.",
    "What comes next: back to everyday speeds, and to things that turn. Much later you will see that electricity and magnetism mix too.",
  ],
};
