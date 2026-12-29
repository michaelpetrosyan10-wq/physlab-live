import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "space-time", title: "Space-time", question: "Is time just another direction?", minutes: 107,
  description: "Learn space-time, the interval everyone agrees on, why some events can never affect others, and four-vectors.",
  steps: [
    { kind: "read", title: "Width and depth", body: [
      "If you look at a box from the front, you can say how wide it is and how deep it is. Walk around to its side, and the two trade places: what used to be depth is now width. In the drawing you're looking down on a box, and whether the orange edge or the blue edge is the width depends only on where you stand. Nobody finds that disturbing. We've been walking around things all our lives, so we know there's one solid box behind all the different views.",
      "Relativity tells us something similar about distance and time. Two people who move differently disagree about how far apart two events are, and they also disagree about how much time passed between them. That's hard to swallow until you think of the box. Maybe distance and time are like width and depth, two parts of a single thing that people see from different sides. We call that thing space-time. It feels strange only because none of us has ever moved fast enough to see the view change.",
      "So we'll have to get to know it by reasoning. First we'll draw space-time on a map, and then we'll look for whatever plays the part of the box, something that stays the same no matter who is looking.",
    ], sketch: { after: 1,
      kind: "free", shows: "A box seen from above, twice as wide as it is deep. One eye looks at it from the front, and another from the right side", points: { A: [-2, -1], B: [2, -1], C: [2, 1], D: [-2, 1], front: [0, -3.4], side: [5, 0] },
      parts: [
        { line: "A B C D", closed: true, fill: true, tone: "quiet", weight: "thin", name: "box" }, { line: "front A", dash: true, tone: "quiet" }, { line: "front B", dash: true, tone: "quiet" }, { line: "side B", dash: true, tone: "quiet" }, { line: "side C", dash: true, tone: "quiet" },
        { line: "A B", tone: "orange", weight: "thick", label: "width", side: "above" }, { line: "B C", tone: "blue", weight: "thick", label: "depth", side: "left" },
        { thing: "eye", at: "front", size: 0.9, turn: 90, label: "from the front", side: "right" }, { thing: "eye", at: "side", size: 0.9, label: "from the side", side: "below" },
      ],
    } },
    { kind: "read", title: "A map of where and when", body: [
      "Our map shows place along the bottom and time going up the page. Real space has three directions, but there's no room for all of them on paper, so we'll keep just one, as if everything happened along a straight road.",
      "A single dot on this map is called an event. It's something that happens at one place and at one moment, like a snap of your fingers. If you're standing at place 0, the dot in the drawing is something that happened 4 steps away from you at time 5.",
      "You yourself are a line on the map, because at every moment you're somewhere. That line is called your world line. If you sit still, time passes while your place stays the same, so your line goes straight up, like the orange one. If you walk at a steady speed, the line leans, like the blue one, and if you slow down or turn around, it curves, like the purple one. Your whole life is one long line on this map.",
    ], sketch: { after: 2,
      kind: "free", shows: "A map with place to the right and time upward. Three lines start at one point: one goes straight up, one leans to the right, and one goes out to the left and bends back. To the right of them is a single dot",
      parts: [
        { arrow: [[-2, 0], [5.4, 0]], weight: "thin", tone: "ink", label: "place", side: "right" }, { arrow: [[0, 0], [0, 6.2]], weight: "thin", tone: "ink", label: "time", side: "above" },
        { line: [[0, 0], [-0.8, 1.2], [-1.5, 2.6], [-1.3, 4], [-0.6, 5.3]], smooth: true, tone: "purple", weight: "thick", label: "turns back", side: "left" }, { line: [[0, 0], [0, 5.4]], tone: "orange", weight: "thick", name: "sits still" }, { line: [[0, 0], [1.9, 5.4]], tone: "blue", weight: "thick", label: "walks", side: "right" },
        { line: [[4, 0], [4, 5]], dash: true, tone: "quiet", is: 5, label: "5 steps", side: "right", name: "up" }, { span: [[0, 0], [4, 0]], away: -16, is: 4, label: "4 steps", name: "across" }, { dot: [4, 5], size: 1.5, label: "event", side: "above" },
      ],
    } },
    { kind: "read", title: "How big is a step?", body: [
      "We still have to choose the size of a step. Suppose we used meters and seconds. Light covers 300 million meters in one second, so its line would go 300 million steps across for a single step up, and no paper is wide enough for that. It works much better to measure time in years and distance in light-years, where a light-year is the distance light travels in a year. Then light goes exactly 1 step across for each step up, along the gold line in the drawing. Since nothing is faster than light, no world line can lean more than that one, and nobody who starts at the corner can ever get into the gray region.",
      "With these units the speed of light, c, is simply 1, because light goes 1 light-year in 1 year. Every other speed becomes a fraction of it. A ship with speed 0.6 covers 0.6 light-years each year, and that's the orange line.",
      "Years and light-years aren't special. Seconds and light-seconds would do just as well, or meters and the time light takes to cross a meter, which is about 3 billionths of a second. What matters is that we measure time and distance in matching units. You do the same with a box when you use one ruler for its width and its depth.",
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
      { text: "Kim, because the line is steeper", why: "That would be right on a graph with distance going up. But on our map it's time that goes up the page, so a steep line means a lot of time and only a little distance." },
      { text: "Leo, because the line leans more", why: "Right. In each year, Leo gets farther across than Kim does. The more a line leans, the faster the traveler, and the line of light is the limit." },
      { text: "The map can't tell us, because it doesn't show speeds", why: "It does show them, if you know where to look. Go up the page by one year and see how far across each of them has moved." },
    ] },
    { kind: "read", title: "First, turning a box", body: [
      "We want to know how the numbers for an event change when a moving person measures them. Let's first remember how it goes for a box, because we solved that in the lesson on vectors. If you turn your view to the left by an angle θ, a line with width x and depth y gets the new width x cos θ + y sin θ. So the new width is some of the old width plus some of the old depth.",
      "The new depth is y cos θ − x sin θ. It's also a mixture of the two, but this time with a minus sign.",
      "Let's try it on the orange line in the drawing, which goes 3 steps to the right and 4 steps back. Turn by about 37°, to the purple directions, where the cosine is 0.8 and the sine is 0.6. The new width is 3 × 0.8 + 4 × 0.6 = 4.8, and the new depth is 4 × 0.8 − 3 × 0.6 = 1.4. The line on the floor hasn't changed at all, but both of its numbers have. The rule for space and time looks a lot like this one.",
    ], sketch: { after: 2,
      kind: "arrows", arrows: [{ label: "line", to: [3, 4] }], axes: [{ names: ["width", "depth"] }, { names: ["new width", "new depth"], turn: 36.87, tone: "purple" }], split: { of: "line", labels: ["", "1.4"] },
      also: [{ line: [[0, 0], [3.84, 2.88]], weight: "none", is: 4.8 }, { text: "4.8", at: [3.64, 1.95], tone: "blue" }, { line: [[3, 0], [3, 4]], dash: true, tone: "quiet", is: 4 }, { text: "4", at: [3.32, 0.95], tone: "quiet" }, { line: [[0, 0], [3, 0]], tone: "ink", is: 3 }, { text: "3", at: [1.5, -0.5] }, { angle: ["x0", "start", "x1"], is: 37 }, { text: "37°", at: [1.8, 0.4] }],
      alt: "A floor from above, with the width to the right and the depth upward. A line from the corner reaches 3 to the right and 4 up. A second pair of directions is turned to the left by 37 degrees. Along these two the same line reaches 4.8 and 1.4.",
    } },
    { kind: "read", title: "The rule for mixing", body: [
      "Suppose a ship flies past you at speed v in the x direction, and at the moment it passes, you and the crew both set your clocks to 0. Some time later there's a flash somewhere. You say it happened at place x and time t, measured from where you are. The crew measures from the ship, and they say it happened at place X and time T. It's the same flash, and relativity tells us how the two sets of numbers are related:",
      "X = (x − v t)/√(1 − v²) and T = (t − v x)/√(1 − v²)",
      "Look at what this says. To get the ship's distance, you take your distance and mix in some of your time. To get the ship's time, you take your time and mix in some of your distance. That's just what happened to width and depth.",
      "You've seen this rule before. It's the Lorentz transformation from two lessons ago, where it had v²/c² under the root and v x/c² in the time. It looks simpler now because in our units c is 1.",
    ] },
    { kind: "read", title: "What each piece is for", body: [
      "Every piece of that rule has a job. The easiest one is x − v t. By the time t, the ship has moved a distance v t, so for you the gap between the ship and the event is only x − v t, the orange piece in the drawing.",
      "The piece t − v x comes from the clocks. The crew can have a whole row of clocks along their ship that all agree, as far as they're concerned. For you those clocks don't agree. You saw this with the two doors of the train: a clock that is a distance L farther forward, measured by the crew, is behind by v L. So the farther ahead an event is, the farther behind the crew's clock beside it, and the earlier the time they write down. That's why some of your distance gets subtracted from your time.",
      "Dividing by √(1 − v²) is the stretching we found with the light clock. It makes the distance bigger because, as you see it, the crew's rulers are short, so more of them fit into the gap. And it makes the time bigger because, as the crew sees it, your clock runs slow.",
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
      "That last sentence may bother you. As you see it, the ship's clock is the slow one, so shouldn't the crew's time come out smaller than yours instead of bigger? Let's ask the rule about both clocks. The ship passed you at 0.6, and now 5 years have gone by for you. On your map that gives us two events, one at your clock and one at the ship's, both at height 5.",
    ], sketch: {
      kind: "free", shows: "Your map: place to the right, time upward. The line of the ship leans to the right. At the time 5 your clock is at place 0 and the ship's clock at place 3",
      parts: [
        { arrow: [[-0.3, 0], [5, 0]], weight: "thin", label: "place", side: "right", name: "axes" }, { arrow: [[0, -0.3], [0, 6]], weight: "thin", label: "time", side: "above", name: "axes" }, { line: [[0, 0], [3.5, 5.833]], tone: "purple", weight: "thick", label: "ship", side: "right" },
        { line: [[0, 5], [3, 5]], dash: true, tone: "quiet", is: 3, name: "level" }, { text: "3", at: [1.5, 4.6], tone: "quiet", name: "three" }, { text: "5", at: [-0.45, 5], name: "level" }, { dot: [0, 5], size: 1.8, tone: "orange", name: "yours" }, { text: "your\nclock", at: [-0.95, 4.05], tone: "orange", name: "yours" }, { dot: [3, 5], size: 1.8, tone: "purple", name: "the ship's" }, { text: "the ship's\nclock", at: [4.45, 4.85], tone: "purple", name: "the ship's" },
        { text: "for the\ncrew: 6.25", at: [-1.32, 2.6], tone: "orange", name: "crew" }, { text: "shows 4", at: [4.45, 3.75], tone: "purple", name: "shows" },
      ],
    }, lines: [
      { do: "Your clock: x = 0, t = 5", why: "The first event is your own clock showing 5. It happens right where you are, so x is 0.", point: ["yours"] },
      { do: "T = (5 − 0.6 × 0)/0.8 = 6.25", why: "The crew says this happens at time 6.25, although your clock shows only 5. So for them your clock runs slow, by a factor of 6.25/5 = 1.25.", point: ["yours", "+crew"] },
      { do: "The ship's clock: x = 0.6 × 5 = 3, t = 5", why: "The second event is the clock on board, at your time 5. By then the ship is 3 light-years away, so this event happens somewhere else.", ask: "Where is the ship's clock at your time 5?", point: ["the ship's", "ship", "level", "+three"] },
      { do: "T = (5 − 0.6 × 3)/0.8 = 3.2/0.8 = 4", why: "The clock on board shows only 4 when yours shows 5. So for you their clock runs slow, by the same factor, 5/4 = 1.25.", point: ["the ship's", "+shows"] },
      { do: "(t − v² t)/√(1 − v²) = t √(1 − v²)", why: "To see it for any speed, put x = v t into the rule. The top becomes t × (1 − v²), and 1 − v² is the root times itself, so one root cancels. The clock on board shows your time multiplied by the root, just as we found with the light clock." },
    ], end: "So a single rule makes each of you find that the other one's clock is slow. It isn't a contradiction, because the two answers are about two different events." },
    { kind: "work", title: "Work one through", body: [
      "Now let's take an event that isn't at either clock. A ship passes you at 0.6 of the speed of light. Five years later, by your clocks, a lamp flashes 4 light-years ahead of you. So for you t = 5 and x = 4. When and where does it flash for the crew?",
    ], sketch: {
      kind: "free", shows: "Your map: place to the right, time upward. At the time 5 the ship is at place 3, and the lamp flashes at place 4",
      parts: [
        { arrow: [[-0.3, 0], [5, 0]], weight: "thin", label: "place", side: "right", name: "axes" }, { arrow: [[0, -0.3], [0, 6]], weight: "thin", label: "time", side: "above", name: "axes" }, { line: [[0, 0], [3, 5]], tone: "purple", weight: "thick", label: "ship", side: "right" },
        { line: [[4, 0], [4, 5]], dash: true, tone: "quiet", name: "flash" }, { text: "4", at: [4, -0.4], name: "flash" }, { text: "5", at: [-0.35, 5], name: "flash" }, { line: [[0, 5], [3, 5]], dash: true, tone: "quiet", label: "3", side: "above", name: "gone" },
        { line: [[3, 5], [4, 5]], tone: "orange", weight: "thick", label: "1", side: "above", name: "gap" }, { dot: [4, 5], size: 1.6, tone: "gold", label: "flash", side: "right" },
      ],
    }, lines: [
      { do: "√(1 − 0.6²) = √0.64 = 0.8", why: "Both answers need the root, so we work it out first." },
      { do: "x − v t = 4 − 0.6 × 5 = 1", why: "In 5 years the ship has covered 3 of the 4 light-years, so by your rulers the flash is 1 light-year ahead of it.", point: ["ship", "flash", "+gone", "+gap"] },
      { do: "X = 1/0.8 = 1.25 light-years", why: "As you see it, the crew's rulers are short, and what they call a light-year is only 0.8 of yours. So they count more light-years in the same gap.", ask: "Will the crew find more than 1 light-year, or less?", point: ["gap"] },
      { do: "T = (5 − 0.6 × 4)/0.8 = 2.6/0.8 = 3.25 years", why: "The part of the distance that gets mixed into the time is v x = 2.4. We're allowed to subtract it from 5 years because with c = 1, years and light-years are the same unit.", point: ["flash"] },
    ], end: "It's one flash, but you describe it with the numbers 5 and 4, and the crew with 3.25 and 1.25. Hold on to those four numbers, because there's something hidden in them." },
    { kind: "read", title: "Going deeper: why the crew doesn't say 4", body: [
      "There's a puzzle in that answer. When your clock shows 5, the slow clock on the ship shows 5 × 0.8 = 4. So why doesn't the crew say that the lamp flashed at time 4?",
      "It's because the clock that shows 4 isn't where the flash is. For the crew, the lamp is 1.25 light-years farther forward, and a clock of theirs sitting over there is behind the one in the ship, as you see it. It's behind by 0.6 × 1.25 = 0.75, just like the clocks at the two doors of the train. So when the lamp flashes, the clock beside it shows 4 − 0.75 = 3.25, and that's the time the crew writes down.",
    ], sketch: { after: 1,
      kind: "free", shows: "The ship, and a row of the crew's clocks that reaches from it to the lamp. All of it flies to the right. At your time 5 the clock in the ship shows 4, and the clock beside the lamp shows 3.25",
      parts: [
        { line: [[-1, 0], [4.7, 0]], weight: "thick", tone: "purple", name: "row" }, { line: [[0, 2.1], [0, 0]], tone: "purple", name: "here" }, { line: [[4, 2.1], [4, 0]], tone: "purple", name: "there" }, { thing: "rocket", at: [-0.95, 0.62], turn: -90, size: 1.3, name: "ship" }, { thing: "lamp", at: [4, 0.82], size: 1.5, label: "flash", side: "right" },
        { line: [[-0.7, 1.9], [0.7, 1.9], [0.7, 2.9], [-0.7, 2.9]], closed: true, fill: true, tone: "gold", name: "here" }, { text: "4", at: [0, 2.4], name: "here" }, { line: [[3.2, 1.9], [4.8, 1.9], [4.8, 2.9], [3.2, 2.9]], closed: true, fill: true, tone: "gold", name: "there" }, { text: "3.25", at: [4, 2.4], name: "there" }, { text: "clock in the ship", at: [0.5, 3.4], name: "here" }, { text: "clock at the flash", at: [4.4, 3.4], name: "there" },
        { span: [[0, 0], [4, 0]], away: -20, label: "1.25 for the crew", name: "gap" }, { arrow: [[1.2, 0.62], [2.8, 0.62]], tone: "orange", weight: "thin", label: "flies at 0.6", side: "above", name: "flies" },
      ],
    } },
    { kind: "read", title: "Which events are “now” on board?", body: [
      "On your map, everything that happens at one moment lies on a horizontal line, because it's all at the same height. The blue line in the drawing is your “now” at the moment the ship passes you. The crew has a “now” at that moment too, and we'd like to know which events on your map belong to it.",
      "The clocks on board are at 0 then, so we need all the events with T = 0. In the rule T = (t − v x)/√(1 − v²), that happens when the top is zero, which means",
      "t = v x",
      "This is a line too, but it isn't level. For a ship at 0.5 it goes through t = 0.5 at place 1 and t = 1 at place 2, like the orange line in the drawing. So the farther ahead of the ship an event is, the later it is for you, even though the crew says that all of these events happen right now.",
    ], sketch: { after: 3,
      kind: "free", shows: "Your map: place to the right, time upward. Your now is flat. The now of the crew climbs to the right, half a step for each step across",
      parts: [
        { arrow: [[0, -0.7], [0, 2.3]], weight: "thin", label: "time", side: "above", name: "axes" }, { line: [[-0.9, 0], [3.2, 0]], tone: "blue", weight: "thick", label: "your “now”", side: "right" }, { line: [[-0.9, -0.45], [3.2, 1.6]], tone: "orange", weight: "thick", label: "their “now”", side: "right" },
        { line: [[0, 0], [1.05, 2.1]], tone: "purple", label: "ship", side: "right" }, { line: [[1, 0], [1, 0.5]], dash: true, label: "0.5", side: "right" }, { line: [[2, 0], [2, 1]], dash: true, label: "1", side: "right" },
        { dot: [1, 0.5], tone: "orange", size: 1.3 }, { dot: [2, 1], tone: "orange", size: 1.3 }, { text: "place 1", at: [1, -0.26] }, { text: "2", at: [2, -0.26] },
      ],
    } },
    { kind: "try", title: "Draw a traveler on the map", body: [
      "You sit at place 0, and a traveler leaves you at time 0. Raise the speed and watch two lines: the traveler's path, and the line of events the traveler calls “now” at the moment of leaving. There's also a curve. It marks where a clock that left you at time 0 reads 1 year, for every possible speed. At 0.6, for example, the clock runs slow by a factor of 1/0.8 = 1.25, so it reads 1 year when yours reads 1.25.",
    ], demo: { plot: "spacetime" },
      saw: "As the speed goes up, the path leans over toward the line of light, and the “now” line tips up toward it from the other side. They close like a pair of scissors, but they never reach the light. You can see why in the formulas: the path is x = v t and the “now” line is t = v x, so each one is the other with place and time swapped. That's different from turning a box, where both lines turn the same way and keep their right angle. And where the path crosses the curve, the traveler's clock reads 1 year. By then yours reads more, and the faster the trip, the bigger the difference." },
    { kind: "number", question: "Two stars 3 light-years apart flare at the same moment by your clocks. A ship flies from the first toward the second at 0.6 of light speed, where √(1 − v²) = 0.8. How many years apart are the flares by the ship's clocks?", answer: 2.25, unit: "years", hint: "Use T = (t − v x)/√(1 − v²) for each flare. Both have t = 0, but one is at x = 0 and the other at x = 3. You can ignore the sign.", why: "The first flare has T = 0, and the second has T = (0 − 0.6 × 3)/0.8 = −2.25. The minus sign tells us that for the ship, the star ahead flared first, 2.25 years earlier. What is one moment for you is more than two years for them." },
    { kind: "read", title: "What everyone agrees on", body: [
      "So far we've only seen things that people disagree about. But with the box there was something everyone agreed on. Take our line on the floor again. From the first view, its width and depth gave 3² + 4² = 25. From the second, they gave 4.8² + 1.4² = 23.04 + 1.96 = 25. That's Pythagoras: the line is √25 = 5 steps long, and turning your head doesn't change its length.",
      "Is there a number like that for space-time? Take the two events from before, the ship passing you and the lamp flashing. Between them you find 5 years and 4 light-years, and the crew finds 3.25 years and 1.25 light-years. If we add the squares, you get 41 and the crew gets about 12, so that doesn't work.",
      "But try subtracting the squares instead: t² − x². You get 5² − 4² = 9. The crew gets 3.25² − 1.25² = 10.5625 − 1.5625, and that's 9 too. You disagree about the time and you disagree about the distance, and yet you agree on this. It's called the interval between the two events.",
    ] },
    { kind: "work", title: "The 9 was no accident", body: [
      "Of course, one lamp and one ship might just be luck. To be sure, we have to work out T² − X² for any event and any speed, starting from the mixing rule:",
      "X = (x − v t)/√(1 − v²) and T = (t − v x)/√(1 − v²)",
    ], lines: [
      { do: "T² − X² = ((t − v x)² − (x − v t)²)/(1 − v²)", why: "When we square them, the root on the bottom goes away and both have the same bottom, 1 − v². So we can write everything as one fraction and concentrate on the top." },
      { do: "(t − v x)² = t² − 2 v t x + v² x²", why: "Multiply out the first square." },
      { do: "(x − v t)² = x² − 2 v t x + v² t²", why: "The second one is the same with x and t swapped." },
      { do: "Top: t² + v² x² − x² − v² t²", why: "Both squares have the same middle term, so when we subtract, it drops out.", ask: "Now subtract the second square from the first. Which piece disappears?" },
      { do: "Top: (t² − x²) × (1 − v²)", why: "Two of the pieces make t² × (1 − v²) and the other two make −x² × (1 − v²), so we can take out the factor they share." },
      { do: "T² − X² = t² − x²", why: "That factor is exactly what we have on the bottom, so it cancels." },
    ], end: "The speed of the ship has disappeared completely, so every crew gets the same interval as you, no matter how fast they fly." },
    { kind: "work", title: "Going deeper: between any two events", body: [
      "There's one loose end. In everything so far, one of the two events was the ship passing you, when all the clocks were set to 0. We'd like the interval to work between any two events.",
      "So let's take the flash of the lamp, at x = 4 and t = 5, and a second flash at x = 5 and t = 10. The ship still flies at 0.6.",
    ], lines: [
      { do: "X = (5 − 0.6 × 10)/0.8 = −1.25 and T = (10 − 0.6 × 5)/0.8 = 8.75", why: "This is the second flash for the crew. By your time 10 the ship is 6 light-years out and has already passed that place, so for the crew the flash is behind them, which is why X is negative." },
      { do: "For you: 10 − 5 = 5 years and 5 − 4 = 1 light-year", why: "These are the time and the distance between the two flashes by your measurements." },
      { do: "For the crew: 8.75 − 3.25 = 5.5 and −1.25 − 1.25 = −2.5", why: "The first flash was at T = 3.25 and X = 1.25 for them, so we subtract those." },
      { do: "5² − 1² = 24 and 5.5² − 2.5² = 30.25 − 6.25 = 24", why: "They agree again, though neither flash happened at 0.", ask: "Now the two intervals. What do you expect?" },
      { do: "(1 − 0.6 × 5)/0.8 = −2.5 and (5 − 0.6 × 1)/0.8 = 5.5", why: "This shows why. If you put the differences, 1 and 5, straight into the mixing rule, you get the crew's differences. The rule only multiplies by fixed numbers and subtracts, so you can take differences first and mix afterward." },
    ], end: "Differences in place and time mix just as places and times do, and the interval is the same for everyone between any two events you like." },
    { kind: "read", title: "What the minus sign means", body: [
      "In everyday units, and with all three directions of space, the interval is c² t² − x² − y² − z². The c has to be there because you can't subtract square meters from square seconds, but c t is a distance, the distance light travels in the time t. The other two directions, y and z, come in just the way x does.",
      "The minus signs are what make time different from a fourth direction of space. If you turn a quarter of the way around a box, all of its depth becomes width, and you can keep turning as long as you like. A change of speed doesn't work like that. The two lines on the right of the drawing close in on the line of light, and they can never cross it. Take two ticks of a clock, with some time between them. You can fly past that clock as fast as you like, and you'll never turn all of that time into distance. So you can turn your head and look down a street, but there's no way to turn and look along time.",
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
      "We know that everyone finds 9 between the ship passing and the lamp flashing. But is it the square of anything real? For the line on the floor, 25 was the square of its length, and you could check that with a tape measure. It turns out you can check the 9 too, but with a clock.",
      "Imagine a traveler who is with you when the ship passes and flies at a steady speed so as to reach the lamp just as it flashes. That's 4 light-years in 5 years, a speed of 0.8. For this traveler both events happened right there in the cabin, so the distance between them is 0, and the interval is just the traveler's own time squared. It has to be 9 for them as it is for everyone, so their clock shows √9 = 3 years.",
      "That gives the square root of the interval a meaning. It's a time you could read off a clock, the one that travels steadily from the first event to the second. This traveler is the lowest dot in the drawing. The other two dots are the same flash as you and the crew measure it, and the curve joins all the points where t² − x² = 9.",
    ], sketch: { after: 2,
      kind: "free", shows: "A map with place to the right and time upward. A curve starts level at the time 3 and bends up toward the line of light. Three dots lie on it: one for you at place 4 and time 5, one for the crew at place 1.25 and time 3.25, and one for the traveler at place 0 and time 3",
      parts: [
        { arrow: [[-0.3, 0], [5.4, 0]], weight: "thin", label: "place", side: "right" }, { arrow: [[0, -0.3], [0, 6]], weight: "thin", label: "time", side: "above" }, { line: [[0, 0], [5, 5]], dash: true, tone: "gold" }, { text: "light", at: [4.2, 3.3], tone: "gold" }, { curve: "sqrt(9 + x^2)", from: 0, to: 4.6, tone: "purple" },
        { dot: [4, 5], tone: "blue", size: 1.5, label: "you", side: "above" }, { dot: [1.25, 3.25], tone: "orange", size: 1.5, label: "crew", side: "above" }, { dot: [0, 3], tone: "ink", size: 1.5, label: "traveler: 3", side: "left" },
      ],
    } },
    { kind: "number", question: "A ship travels steadily for 3 light-years in 5 years by our clocks. The square root of the interval, √(5² − 3²), is the time on board. How many years is that?", answer: 4, unit: "years", hint: "25 − 9 = 16. Now take the square root.", why: "√16 = 4 years. For the people on board, the whole trip happens in one place, so the interval is simply their own time squared. Anyone else who measures the trip will get the same 16, however they move." },
    { kind: "work", title: "The straight path takes longest", body: [
      "Now the twins from the last lesson become easy. The brother stays home for 10 years. His sister flies 4 light-years out in 5 years, turns around, and comes back in 5 more. How much has each of them aged when they meet again? We only have to measure two lines on the map.",
    ], sketch: {
      kind: "free", shows: "A map with place to the right and time upward. The brother's line goes straight up from the time 0 to the time 10. The sister's line goes 4 across and 5 up, bends, and comes back to him",
      points: { bye: [0, 0], bend: [4, 5], again: [0, 10] },
      parts: [
        { arrow: [[-0.3, 0], [5.4, 0]], weight: "thin", label: "place", side: "right", name: "axes" }, { arrow: [[0, -0.3], [0, 11.4]], weight: "thin", label: "time", side: "above", name: "axes" }, { line: "bye again", tone: "blue", weight: "thick", name: "brother" }, { text: "brother", at: [-2.2, 7.8], tone: "blue", name: "brother" }, { text: "10 years", at: [-2.2, 6.6], tone: "blue", name: "ten" },
        { line: "bye bend again", tone: "orange", weight: "thick", name: "sister" }, { text: "sister", at: [5.4, 5], tone: "orange", name: "sister" }, { line: [[0, 5], "bend"], dash: true, tone: "quiet", label: "4", side: "above", name: "across" }, { span: [[0, 0], [0, 5]], away: 14, label: "5", side: "left", name: "up" },
        { text: "3 years", at: [4, 1.9], tone: "orange", name: "three" }, { text: "3 years", at: [4, 8.2], tone: "orange", name: "three" }, { dot: "bye", size: 1.3, name: "axes" }, { dot: "again", size: 1.3, name: "axes" },
      ],
    }, lines: [
      { do: "Brother: √(10² − 0²) = 10 years", why: "His line goes straight up, 10 years with no distance at all, so his clock simply shows 10.", point: ["brother", "+ten"] },
      { do: "Sister: 5 up and 4 across, then 5 up and 4 back", why: "The root of the interval gives the time on a clock that moves steadily. She changes direction halfway, so we have to take the two halves of her trip separately.", point: ["sister", "across", "up"] },
      { do: "Out: √(5² − 4²) = 3 years. Back: 3 years", why: "On the way back the distance is −4, but its square is still 16.", ask: "The way home has the opposite direction. Does that give her time back?", point: ["sister", "+three"] },
      { do: "3 + 3 = 6 years", why: "She has aged 6 years and he has aged 10, the same answer we got in the last lesson by counting flashes.", point: ["sister", "three", "ten", "brother"] },
    ], end: "On ordinary paper, the path with a bend in it is the longer one. In space-time it's the shorter one, and the minus sign is the reason." },
    { kind: "read", title: "Why every detour costs", body: [
      "Is that true for every trip, or did we just pick the right numbers? Take any two meetings, and draw the map as seen by someone who travels steadily from the first to the second. On their own map they stay in one place, so their line goes straight up and their clock shows all the time there is between the meetings.",
      "Anyone else who comes to both meetings has to leave that line and return to it, like the orange line in the drawing. Cut their path into short pieces and look at one of them. While they go up by a small time t, they also go sideways by some distance x, so their clock gains only √(t² − x²), and that's less than t. No piece can ever make up for it by gaining more than t, so their total has to be smaller.",
      "Between two meetings, then, the clock that never changes its motion shows the most time (as long as we leave gravity out of it). Nothing happened to the sister's clock when she turned around. She simply took a different route through space-time, and there was less time along it.",
    ], sketch: { after: 2,
      kind: "free", shows: "A map with time upward. Two lines lead from one meeting to the next: a straight one, and one that bends out to the right and comes back. On one short piece of it stands a small triangle, longer upward than to the side",
      points: { P: [0.85, 1.6], Q: [1.55, 3], R: [0.85, 3] },
      parts: [
        { line: [[0, 0], [0, 6.6]], tone: "blue", weight: "thick", label: "steady", side: "left" }, { line: [[0, 0], "P", "Q", [1.6, 4.2], [1, 5.4], [0, 6.6]], smooth: true, tone: "orange", weight: "thick", label: "detour", side: "right" },
        { line: "P R", tone: "purple", label: "t", side: "left" }, { line: "R Q", tone: "purple", label: "x", side: "above" }, { dot: "P", tone: "orange" }, { dot: "Q", tone: "orange" }, { dot: [0, 0], size: 1.5, label: "first meeting", side: "right" }, { dot: [0, 6.6], size: 1.5, label: "second meeting", side: "right" },
      ],
    } },
    { kind: "read", title: "The time that belongs to a clock", body: [
      "The same trick works for any path, even one that curves the whole way. Cut it into many tiny pieces that are nearly straight, work out √(t² − x²) for each one, and add them all up. The total is what a good clock shows if you carry it along that path. It's called the proper time, where “proper” has its old meaning of “own”, because it's the clock's own time.",
      "This has been tested on particles that never went straight. The muons in the ring at CERN were going around in circles all the time, and still their own time was the sum of all those little pieces. Each piece was only about 1/29 of the laboratory's time, and the muons lasted 29 times as long as muons at rest.",
    ] },
    { kind: "ask", question: "An astronaut and mission control disagree about the time and distance of a trip. Is one of them wrong?", answer: 2, options: [
      { text: "Yes, the astronaut, whose clock was running slow", why: "It was slow only as mission control saw it. The astronaut's measurements are as good as anyone's." },
      { text: "Yes, mission control, which did not make the trip", why: "You don't have to go on a trip to measure it. Their numbers are as good as the astronaut's." },
      { text: "No, what you measure depends on how you move", why: "Right. They're like two people looking at one box from different sides. And there's one thing they do agree on, the interval." },
    ] },
    { kind: "read", title: "Three kinds of separation", body: [
      "There's one way in which the interval is unlike the square of a length. A length squared can't be negative, but t² − x² can be positive, negative or zero, depending on whether there's more time or more distance between the two events. Each case means something different, so let's take them one at a time.",
      "If the interval is positive, there's more time than distance, and something slower than light could be present at both events. Say they're 13 years and 5 light-years apart. Then you need a speed of only 5/13 to get from one to the other.",
      "We know what the root means in this case. It's the time on that traveler's clock, √(169 − 25) = √144 = 12 years. We call such a separation time-like, because for the traveler there's only time between the two events and no distance.",
    ] },
    { kind: "work", title: "More distance than time", body: [
      "If the interval is negative, there's more distance than time, and not even light could get from one event to the other. Take two events that are 4 years and 5 light-years apart, so the interval is 4² − 5² = −9. Nobody can be at both of them, so there's no clock to read. What does the 9 mean now?",
      "Nobody can make the distance zero, but we can find a ship for which the time is zero. Put the first event at place 0 and time 0, and the second at x = 5 and t = 4.",
    ], sketch: {
      kind: "free", shows: "A map with place to the right and time upward. The second event is at place 5 and time 4, below the line of light. A ship's now runs from the first event through the second",
      parts: [
        { arrow: [[-0.3, 0], [6, 0]], weight: "thin", label: "place", side: "right", name: "axes" }, { arrow: [[0, -0.3], [0, 5.6]], weight: "thin", label: "time", side: "above", name: "axes" }, { line: [[0, 0], [5.2, 5.2]], dash: true, tone: "gold", name: "light" }, { text: "light", at: [5.35, 5.5], tone: "gold", name: "light" },
        { line: [[0, 0], [5.9, 4.72]], tone: "orange", weight: "thick", label: "its “now”", side: "right", name: "now" }, { line: [[0, 0], [4.16, 5.2]], tone: "purple", weight: "thick", label: "ship", side: "above" },
        { line: [[5, 0], [5, 4]], dash: true, tone: "quiet", label: "4", side: "right", name: "second" }, { text: "5", at: [5, -0.42], name: "second" }, { dot: [0, 0], size: 1.5, label: "first", side: "left" }, { dot: [5, 4], size: 1.5, name: "second" }, { text: "second", at: [6.1, 3.7], name: "second" },
      ],
    }, lines: [
      { do: "4 = v × 5, so v = 4/5 = 0.8", why: "The two events happen at the same moment for the ship if the second one lies on its “now” line, t = v x. Since there's less time than distance, the speed comes out less than 1, and a real ship can do it.", ask: "How fast must the ship be? And is that allowed?", point: ["first", "second", "+now", "+ship"] },
      { do: "On board: 0² − X² = t² − x²", why: "For this ship there's no time between the events, and everyone agrees on the interval.", point: ["now", "first", "second"] },
      { do: "X = √(x² − t²) = √(25 − 16) = 3", why: "So the crew finds the events 3 light-years apart. The line between them looks longer than 5 on the map, but that's only because paper adds the squares while space-time subtracts them.", point: ["first", "second", "now"] },
    ], end: "When the interval is negative, then, √(x² − t²) is the distance between the events for the ship that sees them happen at once. We call this separation space-like, because for that ship there's only space between them." },
    { kind: "read", title: "The odd one: zero", body: [
      "That leaves zero, and it's the strangest of the three. Light that leaves you now will be 3 light-years away in 3 years, and 3² − 3² = 0. So two events can be far apart in space and far apart in time, and the interval between them is still nothing at all. This happens whenever a flash of light could go from one to the other, so we call it light-like.",
      "Now remember that everyone agrees on the interval. If it's zero for you, it's zero for the crew, so T² − X² = 0 and X is exactly as big as T. In other words, the crew also finds that the light goes 1 light-year in 1 year. All of relativity started from the strange fact that light has the same speed for everyone, and here that fact is again, built into the minus sign.",
    ] },
    { kind: "read", title: "Past, future and neither", body: [
      "These three cases decide what can affect what. No signal travels faster than light, so the only events that can have any effect on you here and now are those from which light has had time to arrive. Something that happened 3 light-years away counts if it happened 3 years ago or earlier. All of those events together make up your past, the blue part of the drawing.",
      "In the same way, you can only affect events that light from you can still reach. At a place 3 light-years away, that means anything that happens 3 years from now or later. Those events are your future, the gold part.",
      "But there's a third region, and nobody suspected it before relativity. At that place 3 light-years away, whatever happens between 3 years ago and 3 years from now, along the orange line, is in neither your past nor your future. The news hasn't reached you yet, and any signal you send now will get there too late. The Sun gives you an example close to home. Its light takes about 8 minutes to get here, so if the Sun disappeared this instant, you'd have 8 more minutes of sunshine and no way of finding out.",
    ], sketch: { after: 2,
      kind: "spacetime", size: 5, cone: true, labels: { x: "place", t: "time", light: "" },
      also: [
        { text: "future", at: [-1.5, 3.6], name: "future" }, { text: "past", at: [-1.4, -3.6], name: "past" }, { line: [[3, -3], [3, 3]], tone: "orange", weight: "thick", label: "neither", side: "right" }, { dot: [0, 0], size: 1.6, name: "you" }, { text: "you, now", at: [-3.1, 0.6], name: "you" },
        { dot: [3, 3], tone: "orange", size: 1.3, label: "in 3 years", side: "right" }, { dot: [3, -3], tone: "orange", size: 1.3, label: "3 years ago", side: "right" },
      ],
    } },
    { kind: "read", title: "Two cones", body: [
      "Our map has only one direction of space, but we can manage two if we draw in perspective. Think of throwing a stone into a pond. A ring spreads out over the water. If you took a photo every second and stacked the photos, each a little above the last, the growing rings would form a cone standing on its tip.",
      "That stack is a map with two directions of space and with time going up. A flash of light that leaves you now spreads out like the ring, and it makes the gold cone in the drawing, with you at the tip. The light that's reaching you now came in from all around, like a ring closing in on you, and it makes the blue cone below.",
      "These are your light cones. Everything inside the upper one is your future, and everything inside the lower one is your past. Those events have a time-like separation from you. Events on the cones themselves are light-like, and everything outside is space-like. In real space, with three directions, the rings are actually growing spheres of light. Nobody can draw that, but the idea is the same.",
    ], sketch: { after: 2,
      kind: "free", shows: "Two cones that touch with their tips, one above the other. The upper one is made of rings that grow, the lower one of rings that shrink toward the tip, where you are", view: { turn: 0, lift: 18 }, points: { you: [0, 0, 0] },
      parts: [
        { line: ["you", [2.837, -0.975, 3], [-2.837, -0.975, 3]], closed: true, fill: true, weight: "none", tone: "gold", name: "future" }, { line: ["you", [2.837, 0.975, -3], [-2.837, 0.975, -3]], closed: true, fill: true, weight: "none", tone: "blue", name: "past" }, { circle: [0, 0, 3], r: 3, around: [0, 0, 1], fill: true, tone: "gold", name: "future" }, { circle: [0, 0, -3], r: 3, around: [0, 0, 1], fill: true, tone: "blue", name: "past" },
        { circle: [0, 0, 1], r: 1, around: [0, 0, 1], tone: "gold", name: "future" }, { circle: [0, 0, 2], r: 2, around: [0, 0, 1], tone: "gold", name: "future" }, { circle: [0, 0, -1], r: 1, around: [0, 0, 1], tone: "blue", name: "past" }, { circle: [0, 0, -2], r: 2, around: [0, 0, 1], tone: "blue", name: "past" },
        { text: "your future", at: [0, 0, 3], name: "future" }, { text: "your past", at: [0, 0, -3], name: "past" }, { dot: "you", size: 1.6, label: "you, now", side: "right" }, { text: "after 1 s", at: [2.4, 0, 1] }, { text: "after 2 s", at: [3.4, 0, 2] }, { arrow: [[-3.8, 0, -2.6], [-3.8, 0, 2.6]], weight: "thin", label: "time", side: "above" },
      ],
    } },
    { kind: "ask", question: "A star 10 light-years away explodes, by our reckoning, right now. When could it first affect us?", answer: 1, options: [
      { text: "Immediately, because its gravity needs no time to get here", why: "Changes in gravity travel at the speed of light too, so its gravity won't get here any sooner than its light." },
      { text: "In 10 years, because nothing is faster than light", why: "Right. For the next 10 years, nothing about that explosion can make any difference to us." },
      { text: "Never, since it is out of reach", why: "It's out of reach only for now. The light is on its way, and in 10 years it'll be here." },
    ] },
    { kind: "read", title: "What is happening on Mars now?", body: [
      "There's a robot driving around on Mars. Is it moving at this moment, or standing still? The engineers on Earth can't tell you. Its radio signal travels at the speed of light and takes between 3 and 22 minutes to get here, depending on where Mars is in its orbit, so everything they know about the robot is already old news.",
      "And it isn't a matter of building better radios. What the robot is doing right now lies outside your light cones, so no method of any kind can tell you about it yet. We're used to the idea that we can't know the future, but we can't know the present either, except right where we are.",
      "In fact, people don't even agree on what “now” means out there. Suppose Mars is 20 light-minutes away and someone rushes past you toward it at 0.6. Their “now” is the line t = v x, and at Mars that's 0.6 × 20 = 12 minutes above yours, the orange piece in the drawing. The moment on Mars that they call “now” is still 12 minutes in the future for you.",
    ], sketch: { after: 3,
      kind: "free", shows: "Your map: place to the right, time upward, with Mars 20 light-minutes away. Your now is flat. The now of someone who flies toward Mars at 0.6 climbs, and is 12 minutes higher at Mars",
      parts: [
        { arrow: [[0, -2], [0, 16.5]], weight: "thin", label: "time", side: "above", name: "you" }, { line: [[20, -2], [20, 15]], tone: "quiet", weight: "thick", name: "Mars" }, { text: "Mars", at: [20, 16.3], name: "Mars" }, { line: [[-1.5, 0], [22, 0]], tone: "blue", weight: "thick", label: "your “now”", side: "above", name: "your now" },
        { line: [[-1.5, -0.9], [22, 13.2]], tone: "purple", weight: "thick", label: "their “now”", side: "above", name: "their now" }, { line: [[20, 0], [20, 12]], tone: "orange", weight: "thick", label: "12", side: "right" }, { span: [[0, 0], [20, 0]], away: -22, label: "20", side: "below" }, { dot: [0, 0], size: 1.5, label: "you", side: "left" },
      ],
    } },
    { kind: "work", title: "Cause comes before effect", body: [
      "If people can't agree on what happens first, are cause and effect in trouble? Could someone fly past so fast that, for them, the window breaks before the stone is thrown?",
      "Luckily, no. For one event to cause another, something has to get from the first to the second no faster than light, and in that case the mixing rule keeps their order the same for everyone. To see why, put the cause at place 0 and time 0, and the effect at x and t.",
    ], sketch: { after: 2,
      kind: "free", shows: "A map with place to the right and time upward. The effect lies above the line of light that starts at the cause. The now of a ship at 0.9 runs a little below the line of light. Another event, at place 5 and time 4, lies below the ship's now",
      parts: [
        { arrow: [[-0.3, 0], [6, 0]], weight: "thin", label: "x", side: "right", name: "axes" }, { arrow: [[0, -0.3], [0, 5.8]], weight: "thin", label: "t", side: "above", name: "axes" }, { line: [[0, 0], [5.4, 5.4]], dash: true, tone: "gold", label: "light", side: "above" }, { line: [[0, 0], [5.8, 5.22]], tone: "orange", weight: "thick", label: "its “now”", side: "right", name: "now" },
        { dot: [0, 0], size: 1.6, label: "cause", side: "left" }, { dot: [2.2, 4.2], tone: "purple", size: 1.6, label: "effect", side: "above" }, { dot: [5, 4], tone: "blue", size: 1.6, label: "x = 5\nt = 4", side: "below", name: "other" },
      ],
    }, lines: [
      { do: "T = (t − v x)/√(1 − v²)", why: "This is when the effect happens for a ship passing at speed v. The cause is at time 0 for everyone, so what we need to know is whether T can ever be negative.", point: ["cause", "effect"] },
      { do: "x is no more than t", why: "Light had time to get across, so there are at least as many years as light-years between the two events.", point: ["effect", "light"] },
      { do: "v x is less than t, so T stays positive", why: "Since v is less than 1, v x is even smaller than x, so it can't use up all of t. (If x is zero or negative, there's nothing to take away in the first place.) On the map, the ship's “now” stays below the line of light, and the effect is above it.", ask: "The ship is slower than light. What does that say about v x?", point: ["effect", "light", "+now"] },
      { do: "x = 5, t = 4, v = 0.9: T = (4 − 4.5)/0.436 = −1.15", why: "Now take two events that can't affect each other, since light would need 5 years and there are only 4. For a ship at 0.9 the second one lies below its “now”, so for the ship it happens first.", point: ["now", "+other"] },
    ], end: "So the order of two events can change only if neither of them could have caused the other. It also shows why a signal faster than light would be such trouble. For some observers it would arrive before it was sent." },
    { kind: "work", title: "Going deeper: an answer before the question", body: [
      "A signal that arrives before it was sent might sound like a harmless disagreement about clocks. It's much worse than that, because you could use such a signal to get the answer to a question before you've asked it. Let's see how.",
      "Imagine a telephone that takes no time at all, by the clocks of whoever is calling. The laws of physics are the same for everyone who moves steadily, so if you can have such a telephone, your friend can have one too. This friend is 4 light-years ahead of you, in a ship flying away from you at 0.6.",
    ], sketch: { after: 2,
      kind: "free", shows: "Your map: place to the right, time upward. The question runs flat from you to your friend at place 4. The answer runs back along the friend's tilted now, and reaches your place below the start",
      points: { ask: [0, 0], friend: [4, 0], early: [0, -2.4] },
      parts: [
        { arrow: [[-0.3, 0], [5.6, 0]], weight: "thin", label: "place", side: "right", name: "axes" }, { arrow: [[0, -3], [0, 1.6]], weight: "thin", label: "time", side: "above", name: "axes" }, { line: [[2.5, -2.5], [4.84, 1.4]], tone: "purple", weight: "thick", name: "ship" }, { text: "friend's ship", at: [3.2, 1.35], tone: "purple", name: "ship" },
        { line: [[0.8, -1.92], [5.4, 0.84]], dash: true, tone: "purple", name: "now" }, { text: "their “now”", at: [6.6, 0.95], tone: "purple", name: "now" }, { arrow: "ask friend", tone: "blue", weight: "thick", label: "question", side: "above" }, { arrow: "friend early", tone: "orange", weight: "thick", label: "answer", side: "below" },
        { line: "ask early", tone: "gold", weight: "thick", label: "2.4", side: "left", name: "drop" }, { dot: "ask", size: 1.5, name: "ask" }, { dot: "early", tone: "orange", size: 1.5, name: "early" },
      ],
    }, lines: [
      { do: "You ask at place 0 and time 0", why: "We'll start your clock when you ask the question.", point: ["ask"] },
      { do: "Your friend hears it at place 4 and time 0", why: "Your telephone takes no time by your clocks, so on your map the question travels along a horizontal line.", point: ["+question", "ship"] },
      { do: "Your friend's “now” drops by 0.6 for each step toward you", why: "Your friend answers right away, and that call takes no time by the ship's clocks. So it travels along the ship's “now”, which is tilted. It rises by v for each step ahead, so it falls by v for each step back.", ask: "Along which line on your map does the answer run?", point: ["+now", "+answer"] },
      { do: "4 × 0.6 = 2.4 years down", why: "The answer has to come 4 steps back to you.", point: ["answer", "+drop"] },
      { do: "The answer reaches you at time −2.4", why: "And that's 2.4 years before you asked.", point: ["+early", "drop", "ask"] },
    ], end: "Now you could listen to the answer and then decide not to ask, which makes no sense at all. The telephone doesn't have to be instant, either. Any signal faster than light gives the same nonsense if your friend's ship is fast enough. That's a very good reason to think that such signals don't exist, and nobody has ever found one." },
    { kind: "ask", question: "Event B happens 3 years after event A, but 5 light-years away. What is true?", answer: 0, options: [
      { text: "A cannot have caused B, and some observers say B came first", why: "Right. The interval is 9 − 25, which is negative. For a ship going from A's place toward B's at more than 0.6 of the speed of light, B happens first. That does no harm, because neither event can affect the other." },
      { text: "A came first, so A may have caused B", why: "Coming first isn't enough. The news would have to cover 5 light-years in 3 years, and that's faster than light." },
      { text: "A cannot have caused B, but everyone agrees A came first", why: "Everyone agrees on the order only if light had time to get from one event to the other, and here it didn't." },
    ] },
    { kind: "read", title: "Why energy and momentum pair up", body: [
      "Place and time aren't the only pair that mixes this way. There's another one that obeys the very same rule, and we can build it out of place and time.",
      "First, notice that if you double both x and t, the crew's X and T are doubled too. In fact you can multiply or divide x and t by any number you like, and the results will still mix by the same rule, as long as you and the crew use the same number.",
      "So follow an object of mass m on a short trip, a distance x in a time t, and ask which numbers you and the crew agree on. You agree on the mass m, because by mass we always mean the mass at rest. You also agree on how much time the object's own clock shows for the trip, because that's the root of the interval. So we can safely divide x and t by that time and multiply them by m, and see what comes out.",
      "You might wonder why we don't divide by t, as we do for an ordinary speed. The trouble is that people disagree about t, so the result doesn't mix by the simple rule. That's why the rule for adding speeds had that extra piece on the bottom.",
    ] },
    { kind: "work", title: "Divide by the object's own time", body: [
      "The object moves at speed v, so it goes a distance x = v t in the time t. (For the moment, v is the speed of the object and not of a passing ship.)",
    ], lines: [
      { do: "Own time = √(t² − x²) = √(t² − v² t²) = t √(1 − v²)", why: "The object's own time is the root of the interval. We put in v t for x, and then t comes out of the root." },
      { do: "m t/(t √(1 − v²)) = m/√(1 − v²)", why: "This is what becomes of the time. The t cancels, so it doesn't matter how long a trip we chose.", ask: "Now divide m t by this own time. What is left?" },
      { do: "m v t/(t √(1 − v²)) = m v/√(1 − v²)", why: "And this is what becomes of the distance, treated the same way." },
      { do: "E = m/√(1 − v²) and p = m v/√(1 − v²)", why: "We already know these two! In the last lesson the energy was m c²/√(1 − v²/c²) and the momentum was m v/√(1 − v²/c²). Set c = 1, and that's what we have here." },
      { do: "m = 4, v = 0.6: E = 4/0.8 = 5 and p = 0.6 × 5 = 3", why: "Here's an example that we'll use again. The two formulas differ only by the factor v, so p is always v times E, and that's a quick way to get it." },
    ], end: "We started with nothing but a time and a distance, and they turned into energy and momentum. So energy goes with time, and momentum goes with space." },
    { kind: "read", title: "Energy and momentum mix", body: [
      "Now let a ship fly by, and have its crew measure the same object. From here on, v is the speed of the ship again.",
      "We made E out of t and p out of x, and we did exactly the same thing to both. So when someone moves, E and p have to mix just as t and x do. We can take the old rule and write E where it had t, and p where it had x:",
      "new p = (p − v E)/√(1 − v²) and new E = (E − v p)/√(1 − v²)",
      "“New” means what the crew measures. Some of your energy gets mixed into their momentum, and some of your momentum gets mixed into their energy.",
    ] },
    { kind: "work", title: "Going deeper: fly beside the object", body: [
      "We can test this on our object with mass 4, energy 5 and momentum 3, because there's one case where we know what the answer has to be. The object flies at 0.6, so let the ship fly at 0.6 right beside it.",
    ], lines: [
      { do: "new p = (3 − 0.6 × 5)/0.8 = 0", why: "The crew sees the object floating next to them, standing still, so it had better have no momentum. And it doesn't.", ask: "What should the crew find for the momentum of a thing that flies along beside them?" },
      { do: "new E = (5 − 0.6 × 3)/0.8 = 3.2/0.8 = 4", why: "An object at rest still has the energy m c². With c = 1 that's just the mass, which is 4." },
    ], end: "The energy of an object at rest came as such a surprise in the last lesson. Here it comes out of the mixing rule on its own." },
    { kind: "read", title: "Four numbers that belong together", body: [
      "Momentum is an arrow, so it really has three parts, one for each direction of space. The rule mixes the energy only with the part along the ship's motion. The two sideways parts stay the same, just as sideways distances do.",
      "So we have a set of four numbers, one that goes with time and three that go with space, and they mix by this rule when you change your speed. A set like that is called a four-vector. The time and place of an event, t, x, y and z, form one. The energy and the three parts of the momentum form another.",
      "Physicists write the second one as p_μ, which you say as “p mu”. The little Greek letter stands for t, x, y or z in turn, so p_t is the energy, and p_x, p_y and p_z are the parts of the momentum. That's how one short symbol can stand for all four numbers.",
    ] },
    { kind: "work", title: "Mass is what they agree on", body: [
      "The interval came straight out of the mixing rule, so every four-vector must have something like it: square the time part, subtract the square of the space part, and everyone gets the same number. For t and x, that number told us the time on a traveler's clock. What does it tell us for E and p? In the drawing, momentum goes across and energy goes up. Here v is the speed of the object once more.",
    ], sketch: {
      kind: "free", shows: "A map with the momentum p to the right and the energy E upward. A curve starts level at the energy 4 and bends up. On it lie the dot with p 3 and E 5, and the lowest dot, with p 0 and E 4",
      parts: [
        { arrow: [[-0.3, 0], [6, 0]], weight: "thin", label: "p", side: "right", name: "axes" }, { arrow: [[0, -0.3], [0, 6.6]], weight: "thin", label: "E", side: "above", name: "axes" }, { curve: "sqrt(16 + x^2)", from: 0, to: 4.6, tone: "purple", name: "curve" },
        { line: [[3, 0], [3, 5]], dash: true, tone: "quiet", label: "5", side: "right", name: "object" }, { text: "3", at: [3, -0.45], name: "object" }, { dot: [3, 5], tone: "orange", size: 1.5, name: "object" }, { dot: [0, 4], size: 1.5, name: "rest" }, { text: "at rest: 4", at: [-1.4, 4], name: "rest" },
      ],
    }, lines: [
      { do: "E² = m²/(1 − v²) and p² = m² v²/(1 − v²)", why: "Square the two formulas we found. (If the object moves at a slant, p² is the sum of the squares of its three parts, by Pythagoras.)" },
      { do: "E² − p² = m² (1 − v²)/(1 − v²)", why: "Both have the same bottom, and we can take m² out of the top." },
      { do: "E² − p² = m²", why: "The speed cancels, and all that's left is the mass.", ask: "What is left when the bracket cancels?" },
      { do: "5² − 3² = 16 = 4²", why: "For our object with E = 5 and p = 3, this gives a mass of 4, as it should.", point: ["object", "rest", "+curve"] },
      { do: "E² = (p c)² + (m c²)²", why: "If you move p² to the other side and put c back in, you get the formula from the last lesson." },
    ], end: "The thing everyone agrees on is the mass. How much energy and momentum an object has depends on who's looking, and each observer puts it at a different point of the same curve. At the lowest point the object is at rest, and there the energy is just the mass." },
    { kind: "read", title: "A dot product for space-time", body: [
      "The interval and the mass are both examples of something more general. With arrows, we could do more than find the length of one of them. We could also take two different arrows and form their dot product, and everyone agreed on that too, however they turned their view.",
      "Four-vectors have a dot product of their own. Take two of them, a and b. Multiply the time parts, and then subtract the products of the matching space parts: a_t b_t − a_x b_x − a_y b_y − a_z b_z. Every observer gets the same result. If a and b happen to be the same four-vector, it's just the interval again.",
    ] },
    { kind: "work", title: "Going deeper: two four-vectors at once", body: [
      "Why should everyone agree on a_t b_t − a_x b_x − a_y b_y − a_z b_z? We can prove it with the idea that worked for arrows, which is to look at the sum of the two. To keep the lines short we'll leave out y and z, since they behave just like x.",
    ], lines: [
      { do: "a + b is a four-vector too", why: "Mixing only multiplies by fixed numbers and adds, so it doesn't matter whether you add a and b before you mix or after." },
      { do: "(a_t + b_t)² − (a_x + b_x)²", why: "This is the interval of the sum. Since the sum is a four-vector, everyone agrees on it." },
      { do: "Multiplied out: (a_t² − a_x²) + (b_t² − b_x²) + 2 (a_t b_t − a_x b_x)", why: "We multiply out the squares and sort the pieces into those with only a, those with only b, and those with both." },
      { do: "Everyone agrees on a_t b_t − a_x b_x", why: "They agree on the total, and they agree on the first two brackets, which are the intervals of a and b. So they have to agree on what's left." },
      { do: "5 × 5 − 4 × 3 = 13", why: "Let's check it with numbers we know. For a, take the flash of the lamp, with t = 5 and x = 4. For b, take the ship at your time 5, with t = 5 and x = 3." },
      { do: "3.25 × 4 − 1.25 × 0 = 13", why: "For the crew, the flash was at 3.25 and 1.25. Their own ship is always at place 0, and its clock shows 4. The numbers are all different, and the answer is the same." },
    ], end: "With arrows, everyone agreed on the lengths, and that forced them to agree on the dot product. In space-time, the intervals do the same job." },
    { kind: "read", title: "One unit for all three", body: [
      "When c = 1, an object at rest has E = m, so mass, energy and momentum can all be measured in the same unit. Particle physicists usually pick the MeV, which is the energy an electron gains from a million volts. They'll tell you that an electron has a mass of 0.511 MeV and a proton 938 MeV. What they mean is that the electron's m c² is as much energy as it would gain from 0.511 million volts.",
      "If you need everyday units again, just put a c wherever the units don't match. In E = m, for instance, we have joules on the left and kilograms on the right. A joule is a kilogram times a speed squared, so we need two factors of c, and that gives E = m c².",
    ] },
    { kind: "number", question: "A particle has energy 13 and momentum 5, in the same units, with c = 1. What is its mass?", answer: 12, unit: "in those units", hint: "m² = E² − p² = 169 − 25.", why: "√144 = 12. You can check it by flying along with the particle. Its speed is p/E = 5/13, which makes √(1 − v²) equal to 12/13. The mixing rule then gives new p = 0, because 5 − 5/13 × 13 is 0. It also gives new E = 12, because 13 − 5/13 × 5 is 144/13, and dividing that by 12/13 leaves 12. That's the energy of a mass of 12 at rest." },
    { kind: "read", title: "Light, which has no mass", body: [
      "What happens if we ask for the mass of light? Light comes in packets called photons, and each one has the energy E = h f. Here f is the frequency of the light, the number of waves that arrive each second, and h is a tiny fixed number called Planck's constant.",
      "In the last lesson we found that light has E = p c. With c = 1, its energy and its momentum are equal, so E² − p² = 0. A photon has no mass at all.",
      "That's why you can never catch up with one and see it standing still. If you could, it would have no momentum for you. But its energy is always equal to its momentum, so it would have no energy either, and there'd be nothing there to see.",
    ] },
    { kind: "work", title: "Run to meet a photon", body: [
      "You can't catch a photon, but you can fly toward one. Suppose a lamp sends you a photon that has the energy E for the lamp, and you fly toward the lamp at speed v. How much energy does the photon have for you? We can use the mixing rule, with you as the ship.",
    ], lines: [
      { do: "p = −E", why: "The rule counts the ship's direction as positive. The photon is coming the other way, so its momentum is negative, and its size is E.", ask: "The photon comes toward you. Is its momentum plus or minus?" },
      { do: "new E = (E + v E)/√(1 − v²) = E (1 + v)/√(1 − v²)", why: "We put −E in place of p, and the two minus signs make a plus. So the energy goes up by the factor (1 + v)/√(1 − v²)." },
      { do: "new p = (−E − v E)/√(1 − v²)", why: "This is just the new E with a minus sign, so energy and momentum are still equal in size. That means the photon still has no mass and still moves at the speed of light." },
      { do: "v = 0.8: 1.8/0.6 = 3", why: "At 0.8 the root is 0.6, so this photon has three times as much energy for you as it has for the lamp." },
    ], end: "Since E = h f and h never changes, more energy means a higher frequency. So the light you see is shifted toward blue." },
    { kind: "read", title: "The same 3 as before", body: [
      "We've met that 3 before. In the last lesson, when the sister was flying home at 0.8, flashes that were sent once a year arrived three times a year. We got that by counting flashes, and now we've got the same number by mixing energy with momentum. It looks like two different subjects giving the same answer.",
      "It couldn't have been any other way, though. A light wave is a series of crests, and you can think of each crest as a flash. If flashes arrive three times as often, so do crests. That makes the frequency three times as high, and with it the energy h f.",
    ] },
    { kind: "work", title: "Going deeper: counting and mixing at every speed", body: [
      "Then the two methods should agree at every speed, and not just at 0.8. Let's count flashes once more, but with v instead of a number, and see whether we get the factor (1 + v)/√(1 − v²). The drawing shows two of the sister's flashes at 0.8, so you can check each step against the numbers from the last lesson.",
    ], sketch: {
      kind: "free", shows: "Your map: place to the right, time upward. The ship comes toward you from the right. It sends two flashes, the second one higher up and nearer. They run to you along slanted lines and arrive shortly after each other",
      points: { one: [3, 0], over: [3, 1.6667], two: [1.6667, 1.6667], early: [0, 3], late: [0, 3.3333] },
      parts: [
        { arrow: [[-0.2, -0.3], [4, -0.3]], weight: "thin", label: "place", side: "right", name: "axes" }, { arrow: [[0, -0.5], [0, 4]], weight: "thin", label: "time", side: "above", name: "axes" }, { line: [[3.24, -0.3], [0.8, 2.75]], tone: "purple", weight: "thick", name: "ship" }, { text: "her ship", at: [1.95, 2.7], tone: "purple", name: "ship" },
        { line: "one over", dash: true, label: "5/3", side: "right", name: "up" }, { line: "over two", dash: true, label: "4/3", side: "above", name: "nearer" }, { line: "one early", tone: "gold", name: "flashes" }, { line: "two late", tone: "gold", name: "flashes" }, { dot: "one", tone: "gold", size: 1.4, name: "flashes, sent" }, { dot: "two", tone: "gold", size: 1.4, name: "flashes, sent" },
        { line: "early late", tone: "orange", weight: "thick", label: "1/3", side: "left", name: "gap" },
      ],
    }, lines: [
      { do: "One flash every 1/√(1 − v²) years", why: "She sends one a year by her own clock, but for you her clock runs slow by this factor. At 0.8 it's 5/3 of a year.", point: ["ship", "sent", "+up"] },
      { do: "Each has v/√(1 − v²) less to go", why: "Between two flashes she comes closer by her speed times that time. At 0.8 it's 4/3 of a light-year.", point: ["ship", "sent", "+nearer"] },
      { do: "Gap between arrivals: (1 − v)/√(1 − v²)", why: "Each flash starts later than the one before but has a shorter way to go, so we subtract. At 0.8 that gives 0.2/0.6 = 1/3 of a year.", point: ["flashes", "+gap"] },
      { do: "√(1 − v²)/(1 − v) flashes each year", why: "If the gap is 1/3 of a year, 3 flashes arrive each year. So we turn the fraction over.", ask: "If you know the gap, how do you find how many come in a year?", point: ["gap"] },
      { do: "√(1 − v²) (1 + v)/(1 − v²)", why: "This doesn't look like our factor yet, so we multiply the top and bottom by 1 + v. On the bottom, (1 − v)(1 + v) is 1 − v²." },
      { do: "(1 + v)/√(1 − v²)", why: "Now 1 − v² is the root times itself, so the root on top cancels one of them." },
    ], end: "That's exactly the factor we got from mixing energy with momentum, and now we know the two methods agree at every speed." },
    { kind: "read", title: "Waves in a second, waves in a meter", body: [
      "Here's a hint that turned out to be very important. A photon's energy goes with its frequency, which is the number of waves in a second. Momentum is to space what energy is to time, so you'd guess that momentum goes with the number of waves in a meter. If one wave has the length λ, that number is 1/λ. Waves 0.2 meters long, for example, fit into a meter 5 times.",
      "The guess is right, and it even has the same constant h in it: p = h/λ. For light we can check it. With c = 1, a wave of length λ takes a time λ to pass you, so the frequency is 1/λ, and p = E = h f is the same as h/λ.",
      "You met this rule in the lesson on momentum, where it worked for electrons as well as for light. Now you can see why one constant does both jobs: energy and momentum are parts of a single four-vector. For that to work, the frequency and the waves per meter have to mix like t and x too. They do, and the reason is that everyone who watches a wave go by has to count the same crests. We'll work that out in the lesson on light and motion.",
    ] },
    { kind: "number", question: "You fly straight toward a lamp at 0.6 of light speed, where √(1 − v²) = 0.8. By what factor is the energy of each photon greater for you?", answer: 2, unit: "times", hint: "(1 + v) divided by √(1 − v²).", why: "1.6/0.8 = 2, so each photon has twice the energy and twice the frequency. Red light with a wavelength of 700 nanometers (billionths of a meter) would reach you at 350, which is beyond violet, where your eyes can't see it." },
    { kind: "read", title: "Two become one", body: [
      "Now we can get something remarkable out of the mixing rule. Take any crash, add up the momentum of all the particles before and after, and the two totals are equal. That has to be true for the crew of a passing ship as well. For them, each particle has new p = (p − v E)/√(1 − v²), with the same v every time. So when they add everything up, they get your total momentum, minus v times your total energy, all divided by the root.",
      "Their total doesn't change in the crash, and neither does your total momentum. Then the only thing left in that formula, your total energy, can't change either. So if momentum is conserved for everyone, energy has to be conserved too. The two great conservation laws are really one law, and in the short notation it says that the total of p_μ is the same before and after. For t that's the conservation of energy, and for x, y and z it's the conservation of momentum.",
      "And since totals mix by the same rule as the energy and momentum of a single particle, a whole group of particles has a mass too. You find it the same way, by squaring the total energy, subtracting the square of the total momentum, and taking the root.",
    ] },
    { kind: "work", title: "Going deeper: one crash, seen from two places", body: [
      "Let's watch that argument work on a real crash. In the last lesson, two lumps of clay of 1 kg each met head-on, each moving at 0.6, and stuck together. With c = 1 we can measure their energy and momentum in kilograms.",
      "For you, the big lump that comes out is at rest. But there's also a crew flying past at 0.6, right beside the first lump. The drawing shows the momenta for you and for them, before the crash on top and after it below. We'll suppose we don't know the energy of the big lump, and find out what it has to be so that momentum is conserved for the crew.",
    ], sketch: { after: 2,
      kind: "pair", names: ["For you", "For the crew"],
      left: { kind: "free", shows: "Above, two equal lumps with equal arrows toward each other. Below, one large lump without an arrow", parts: [
        { dot: [-1.35, 2], tone: "blue", size: 2.6, name: "lumps" }, { dot: [1.35, 2], tone: "gold", size: 2.6, name: "lumps" }, { arrow: [[-1.1, 2], [-0.35, 2]], tone: "ink", label: "0.75", side: "above", name: "lumps" }, { arrow: [[1.1, 2], [0.35, 2]], tone: "ink", label: "−0.75", side: "above", name: "lumps" }, { dot: [0, 0], tone: "green", size: 3.6, label: "at rest", side: "below", name: "big" }, { line: [[-1.6, 1], [1.6, 1]], dash: true, tone: "quiet" },
      ] },
      right: { kind: "free", shows: "Above, one lump at rest and one with a long arrow toward it. Below, one large lump with an arrow just as long", parts: [
        { dot: [-1.35, 2], tone: "blue", size: 2.6, name: "first" }, { dot: [1.35, 2], tone: "gold", size: 2.6, name: "second" }, { arrow: [[1.1, 2], [-0.775, 2]], tone: "ink", label: "−1.875", side: "above", name: "second" }, { dot: [0.8, 0], tone: "green", size: 3.6, name: "big" }, { arrow: [[0.45, 0], [-1.425, 0]], tone: "orange", label: "−0.75 × E", side: "below", name: "after" }, { line: [[-1.6, 1], [1.6, 1]], dash: true, tone: "quiet" },
      ] },
    }, lines: [
      { do: "E = 1/0.8 = 1.25 and p = 0.6 × 1.25 = 0.75", why: "This is what you measure for each lump before the crash. The second lump comes from the other side, so its momentum is −0.75.", point: ["left.lumps"] },
      { do: "First lump: new p = (0.75 − 0.6 × 1.25)/0.8 = 0", why: "The crew flies right beside this one, so for them it's at rest.", point: ["right.first"] },
      { do: "Second lump: new p = (−0.75 − 0.6 × 1.25)/0.8 = −1.875", why: "This one comes racing at them. Since the first lump has no momentum, −1.875 is also the crew's total before the crash.", point: ["+right.second"] },
      { do: "After: new p = (0 − 0.6 × E)/0.8", why: "For you the big lump has no momentum, only some energy E. But for the crew, that energy gives it momentum.", point: ["left.big", "right.big"] },
      { do: "−0.75 × E = −1.875, so E = 2.5", why: "Since 0.6/0.8 is 0.75, the momentum after the crash is −0.75 × E. It has to match what the crew had before, and only one value of E does that.", ask: "The crew's total must still be −1.875. What must E be?", point: ["right.second", "right.big", "+right.after"] },
    ], end: "The two lumps had 1.25 + 1.25 = 2.5 before the crash, so no energy was lost. If any had been, momentum wouldn't add up for the crew. And since the big lump is at rest for you, its energy is its mass, the same 2.5 kg that we found in the last lesson." },
    { kind: "ask", question: "An electron and its antiparticle meet almost at rest in empty space and vanish into light. They always make at least two photons, never just one. Why?", answer: 1, options: [
      { text: "One photon could not carry that much energy", why: "A photon can have any amount of energy, so that can't be the reason." },
      { text: "One photon would carry momentum, and there was none before", why: "Right. A photon's momentum is as big as its energy, so it's never zero. With two photons flying off in opposite directions, the momenta can cancel." },
      { text: "There were two particles before, so there must be two photons after", why: "The number of particles isn't conserved. Sometimes three photons come out." },
    ] },
    { kind: "number", question: "Each of the two had a mass of 0.511 MeV, and they were at rest. Treat the two photons that come out as one system. What is the mass of the pair, in MeV?", answer: 1.022, unit: "MeV", hint: "Add up the energies and add up the momenta. Then use m² = E² − p².", why: "The total energy is 0.511 + 0.511 = 1.022 and the total momentum is 0, so the mass of the pair is 1.022. Neither photon has any mass by itself, but together they have as much as the two particles they came from. So the mass of a system isn't simply the sum of the masses of its parts." },
    { kind: "read", title: "What is still open", body: [
      "We started by asking whether time is just another direction, and the answer is: almost. It mixes with space the way depth mixes with width, and once you accept that, a lot of things that seemed separate come together. Energy joins up with momentum, and two conservation laws become one.",
      "But time comes in with the opposite sign from space, and that sign is behind nearly everything in this lesson, from the twins to the light cones. We know it's there because experiments agree with it. Nobody knows a deeper reason why.",
      "We've also left out gravity all along. When we get to it, much later, it will turn out that space-time itself can be curved.",
    ] },
  ],
  recap: [
    "Space and time mix, like width and depth. The rule is X = (x − v t)/√(1 − v²) and T = (t − v x)/√(1 − v²).",
    "Everyone agrees on the interval, t² − x². When it's positive, its square root is the time on a clock that goes steadily from one event to the other.",
    "Nothing can affect you faster than light can reach you, so your past and your future are cones.",
    "The order of two events can change only if neither could have affected the other.",
    "Energy and momentum are parts of one four-vector, and E² − p² = m².",
    "A photon has no mass, so with c = 1 its energy equals its momentum.",
    "Next we go back to everyday speeds, and to things that turn. Much later you'll see that electricity and magnetism mix too.",
  ],
};
