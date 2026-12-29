import type { Part } from "../sketch";
import type { Lesson } from "../types";

/** The tram: 0.8 m/s more each second for 20 s, then a steady 16 m/s for 20 s, then the same braking. */
const TRAM = "320 + 0.2 (x^2 - (x - 20) abs(x - 20) - (x - 40) abs(x - 40) + (x - 60) abs(x - 60))";
/** A box in space with its three sides that can be seen: a corner, and how far it reaches right, away and up. */
const box = ([x, y, z]: [number, number, number], [a, b, c]: [number, number, number], look: { tone: "gold" | "blue"; name: string; label?: string }): Part[] => [
  { line: [[x + a, y, z], [x + a, y + b, z], [x + a, y + b, z + c], [x + a, y, z + c]], closed: true, fill: true, weight: "thin", tone: look.tone, name: look.name },
  { line: [[x, y, z + c], [x + a, y, z + c], [x + a, y + b, z + c], [x, y + b, z + c]], closed: true, fill: true, weight: "thin", tone: look.tone, name: look.name },
  { line: [[x, y, z], [x + a, y, z], [x + a, y, z + c], [x, y, z + c]], closed: true, fill: true, weight: "thin", ...look },
];

export const LESSON: Lesson = {
  slug: "describing-motion", title: "Describing motion", question: "What do speed and acceleration really mean?", minutes: 110,
  description: "Position, speed, acceleration and the calculus behind them, built from a tram ride and a falling stone, with live graphs and worked problems.",
  steps: [
    { kind: "read", title: "Where is it, and when?", body: [
      "Before we can ask why things move, we need a way to say exactly how they move. A crowd pouring out of a stadium would be a hard place to start, so let's take something simpler: a tram on a straight track. We'll follow a single point on it, the front door, and every 10 seconds we'll write down how far it is from the first stop.",
      "Time in seconds: 0, 10, 20, 30, 40, 50, 60.",
      "Position in meters: 0, 40, 160, 320, 480, 600, 640.",
      "So after 10 seconds the door is 40 m from the stop, after 20 seconds it's 160 m away, and so on. That's all a description of motion has to be: for each time, it tells you the place.",
      "We're skipping over something here. “Where” and “when” sound too simple to need any explaining, but Einstein found that people moving past each other don't quite agree on them. At the speed of a tram the disagreement is far too small to notice, so we'll leave it for a later lesson.",
    ] },
    { kind: "read", title: "A list, a graph, a formula", body: [
      "The list has gaps. Where was the tram after 25 seconds? To fill them in, we can draw a graph, with time along the bottom and position up the side. Each pair of numbers becomes a dot, like the one at 10 seconds and 40 meters, and a smooth curve through the dots gives us a good idea of where the tram was in between.",
      "A formula can do the job in even less space. Suppose something starts at zero and moves at a steady 16 meters per second. Then its position is s = 16 t, and that one short line tells you where it is at every moment. After 3 seconds, for example, it's at 48 m.",
      "If the tram could also climb and turn, we'd need more than one number to say where it is. We'll get to that near the end of the lesson. The straight track gives us plenty to think about first.",
    ], sketch: {
      kind: "curves", after: 1, x: [0, 62], y: [0, 700], names: ["seconds", "meters"], curves: [{ of: TRAM, to: 60, name: "ride" }],
      marks: [{ x: 10, drop: ["10", "40"], name: "first" }, { x: 20, drop: ["20", "160"], name: "second" }, ...[0, 30, 40, 50, 60].map((x) => ({ x, name: "others" }))],
    } },
    { kind: "try", title: "Read the ride", body: ["The curve shows the tram's position. The straight line touches it at one moment, and it's exactly as steep as the curve is there. Slide through the whole ride. When is the line steepest, and when is it flat?"],
      demo: { plot: "tramtrip" },
      saw: "The line is flat at the two stops, where the tram is standing still. It's steepest between 20 and 40 seconds, when the tram is doing a steady 16 m/s. So the steepness of a position graph seems to tell us the speed." },
    { kind: "work", title: "How can steepness be a speed?", body: ["Speed is distance divided by time, the number of meters covered in each second. So let's work out a few speeds from the list, and then look for them on the graph."], sketch: {
      kind: "curves", x: [0, 62], y: [0, 700], names: ["seconds", "meters"], curves: [{ of: TRAM, to: 60, name: "ride", tone: "blue" }], ticks: { x: [[10, "10"], [20, "20"], [30, "30"], [40, "40"]], y: [[160, "160"], [320, "320"], [480, "480"]] },
      also: [
        { line: [[10, 0], [10, 40]], tone: "purple", weight: "thick", name: "start" }, { text: "40", at: [6.5, 84], tone: "purple", name: "start" }, { line: [[0, 0], [10, 0]], tone: "gold", weight: "thick", name: "start" },
        { line: [[20, 160], [30, 320]], tone: "orange", weight: "thick", name: "steady 1" }, { line: [[30, 320], [40, 480]], tone: "orange", weight: "thick", name: "steady 2" },
        { line: [[20, 160], [30, 160]], tone: "gold", weight: "thick", label: "10", side: "below", name: "triangle" }, { line: [[30, 160], [30, 320]], tone: "purple", weight: "thick", label: "160", side: "right", name: "triangle" },
        ...([[10, 40], [20, 160], [30, 320], [40, 480]] as [number, number][]).map((dot): Part => ({ dot, tone: "blue", name: "ride" })),
      ],
    }, lines: [
      { do: "First 10 seconds: 40 / 10 = 4 m/s", why: "The door went from 0 to 40 m. This is only the average for those 10 seconds, because the tram started from rest and was going faster than 4 m/s by the end.", point: ["+start", "tick 10"] },
      { do: "From 20 s to 30 s: (320 − 160) / 10 = 16 m/s", why: "We want the distance covered during these 10 seconds, so we subtract the two positions. The 320 on its own only tells us how far the tram is from the first stop.", point: ["+steady 1", "tick 20", "tick 30", "tick 160", "tick 320"] },
      { do: "From 30 s to 40 s: (480 − 320) / 10 = 16 m/s", why: "It covers the same distance in the same time, so the speed is steady, and this stretch of the curve is straight.", point: ["+steady 2", "tick 30", "tick 40", "tick 320", "tick 480"] },
      { do: "On the graph: 160 up for 10 across", why: "It's the same division, drawn as a triangle. The steepness of a line is how far it goes up divided by how far it goes across. In the first 10 seconds the curve climbs only 40 for the same 10 across, so it's flatter there.", ask: "Where on the graph do you see the 160 and the 10?", point: ["steady 1", "+triangle", "start"] },
    ], end: "On this graph, up means meters and across means seconds. So up divided by across is meters per second, and that's why the steepness is the speed." },
    { kind: "ask", question: "On a graph of position against time, one stretch is perfectly level. What was the thing doing?", answer: 0, options: [
      { text: "Standing still", why: "Right. Time goes by, but the position doesn't change." },
      { text: "Moving at a steady speed", why: "At a steady speed the position changes by the same amount every second, and that gives a slanted straight line." },
      { text: "Moving along level ground", why: "The graph isn't a picture of the track. Going up on this graph means getting farther from the start, not climbing a hill." },
    ] },
    { kind: "read", title: "The runner who cannot catch the tortoise", body: [
      "Speed may look like an easy idea, just distance divided by time, but the ancient Greeks ran into real trouble with motion. Zeno of Elea put the problem as a race. A runner is chasing a tortoise that has a head start. By the time he reaches the spot where the tortoise was, it has crawled ahead a little. When he gets to the new spot, it has moved on again, and this goes on forever. So how can he ever catch it?",
      "Of course we know that he does catch it. The hard part is saying what's wrong with the argument. Try it yourself before you go on.",
    ] },
    { kind: "work", title: "Add up all the stages", body: ["It helps to put in numbers. Say the runner does 10 m/s, the tortoise does 1 m/s, and the tortoise starts 90 m ahead. Each row of the drawing shows the track at one moment, with the runner in orange and the tortoise in green."], sketch: {
      kind: "free", shows: "The same track of 100 meters at four moments, one below the other. At the start the runner is 90 m behind the tortoise. After 9 seconds he is 9 m behind, after 9.9 seconds 0.9 m, and after 10 seconds both are at the same place",
      parts: ([["0 s", 0, 9], ["9 s", 9, 9.9], ["9.9 s", 9.9, 9.99], ["10 s", 10, 10]] as [string, number, number][]).flatMap(([time, runner, tortoise], i): Part[] => {
        const y = -1.5 * i, name = `row ${i + 1}`;
        return [
          { line: [[0, y], [10.4, y]], tone: "quiet", weight: "thin", name }, { text: time, at: [-1.1, y], name }, { dot: [tortoise, y - 0.2], tone: "green", size: 1.3, name }, { dot: [runner, y + 0.2], tone: "orange", size: 1.3, name },
          ...(i < 2 ? [{ span: [[runner, y + 0.6], [tortoise, y + 0.6]], label: i ? "9 m" : "90 m", side: i ? "left" : "above", name } as Part] : i === 2 ? [{ text: "0.9 m", at: [8.75, y + 0.42], name } as Part] : []),
        ];
      }),
    }, lines: [
      { do: "First stage: 90 / 10 = 9 seconds", why: "Time is distance divided by speed, so this is how long he needs to reach the spot where the tortoise started.", point: ["row 1"] },
      { do: "New gap: 9 × 1 = 9 m", why: "During those 9 seconds the tortoise crawled on at 1 m/s. It's still ahead, but the gap is ten times smaller than it was.", point: ["row 1", "+row 2"] },
      { do: "The next stages: 0.9, then 0.09, then 0.009 seconds", why: "He covers the 9 m in 0.9 seconds, and by then the tortoise is 0.9 m ahead. Every stage takes a tenth as long as the one before, and Zeno is right that there's no last one.", ask: "How long does he need for a gap of 9 m?", point: ["row 2", "+row 3"] },
      { do: "9 + 0.9 + 0.09 + 0.009 + … = 9.999…", why: "But look at the total time. Each new stage only puts another 9 at the end." },
      { do: "9.999… is 10 seconds and no more", why: "Name any time below 10 seconds, however close, and after enough stages the total will pass it. But it never gets past 10, so all the endless stages together take exactly 10 seconds." },
      { do: "At 10 seconds: runner 10 × 10 = 100 m, tortoise 90 + 10 = 100 m", why: "We can check it without any stages at all. After 10 seconds they're both at 100 m, so that's where he catches it.", point: ["+row 4"] },
    ], end: "The argument assumes that an endless number of steps must take an endless amount of time. It doesn't have to. If the steps shrink fast enough, they add up to something finite. Remember that, because we're about to chop motion into smaller and smaller pieces ourselves." },
    { kind: "read", title: "How fast, right now?", body: [
      "A gust of wind rips the umbrella out of your hand, and the weather station reports it at 90 kilometers per hour. There are 3,600 seconds in an hour, so that's 90,000 / 3,600 = 25 meters every second. But the gust lasted only three seconds, and the air in it moved about 75 meters. So where are the 90 kilometers?",
      "Nowhere. You could say that the air would have gone 90 kilometers if it had kept blowing at this rate for an hour. That's true, but then what do we mean by “this rate”? It has to be something the air has right now, and we should be able to find it without waiting an hour.",
    ] },
    { kind: "read", title: "A short distance in a short time", body: [
      "So let's not wait an hour, or even a second. Take a very short time, measure the very short distance covered in it, and divide. The shorter the time, the less the speed can change while you're measuring, and the better the answer. The speed at an instant is the number this division closes in on as the time shrinks.",
      "Notice that we never divide zero by zero. That wouldn't tell us anything, because in no time at all a snail and a rocket both go nowhere. We only watch where the answers are heading, the way 9.9, 9.99 and 9.999 were heading for 10.",
    ] },
    { kind: "try", title: "Shrink the moment", body: ["Let's try it on a falling stone. It drops 4.9 meters in the first second, and by Galileo's rule it drops 4.9 t² meters in t seconds. How fast is it going at exactly 2 seconds? The line on the graph goes through two points: where the stone is at 2 seconds, and where it is a little later. Bring the two moments together and watch what the division gives."],
      demo: { plot: "chord" },
      saw: "When the moments are 1 second apart you get 24.5 m/s. At 0.1 second you get 20.09 m/s, and at 0.01 second 19.65 m/s. The distance and the time both shrink toward nothing, but their ratio settles at 19.6 m/s. Meanwhile, the line turns into one that just touches the curve." },
    { kind: "work", title: "The same with a pencil", body: ["Now let's do it by hand, to see where those numbers come from. After t seconds the stone has fallen 4.9 t² meters. We'll compare where it is at 2 seconds with where it is a little later, and then make the extra time shorter and shorter."], lines: [
      { do: "At 2 s: 4.9 × 2² = 19.6 m", why: "This is where the stone is at the moment we care about." },
      { do: "At 3 s: 4.9 × 3² = 44.1 m", why: "And this is where it is one whole second later." },
      { do: "(44.1 − 19.6) / 1 = 24.5 m/s", why: "This is its average speed during that second. The stone was speeding up the whole time, so the answer has to be more than its speed right at 2 seconds." },
      { do: "At 2.1 s: 21.609 m, and 2.009 / 0.1 = 20.09 m/s", why: "It comes out smaller, because the stone has less time to speed up. In that tenth of a second it fell 21.609 − 19.6 = 2.009 m.", ask: "If we wait only 0.1 second, will the answer be larger or smaller than 24.5?" },
      { do: "At 2.01 s: 19.79649 m, and 0.19649 / 0.01 = 19.649 m/s", why: "Both numbers in the division are getting tiny, but the answer isn't." },
      { do: "24.5, 20.09, 19.649, 19.6049, …", why: "The last one is for a thousandth of a second. The answers change less and less each time, and they're closing in on 19.6." },
    ], end: "On the graph, each of these answers is the steepness of a line through two points on the curve. As the points move together, the line becomes the one that just touches the curve, called the tangent. Its steepness is the speed at that moment." },
    { kind: "read", title: "Get it exactly, with a little algebra", body: [
      "Trying smaller and smaller numbers is convincing, but we'd never be finished, and we'd have to start over for every other moment. So let's do the division once more with letters in place of 2 and 0.1. Then a single calculation covers every moment and every small time.",
      "We need a symbol for “a small change in”, and the usual one is the Greek letter Δ, delta. So Δt is a small extra time, and Δs is the small extra distance covered during it. Each of these is one number with a two-letter name, not Δ times something. A moment ago t was 2, Δt was 0.1 and Δs was 2.009. In the drawing, Δt and Δs are the two short sides of the little triangle on the curve.",
    ], sketch: { kind: "curves", after: 2, x: [0, 3.5], y: [0, 56], names: ["time", "distance fallen"], curves: [{ of: "4.9 x^2" }], ticks: { x: [[2, "t"]] }, slope: { at: 2, run: 1, labels: ["Δt", "Δs"] }, rough: "Δt is drawn for a whole second, so that you can see it." } },
    { kind: "work", title: "The stone at any moment", body: ["At time t the stone has fallen 4.9 t², and a little later, at t + Δt, it has fallen 4.9 (t + Δt)². We need the difference between the two, and then we'll divide it by Δt. The drawing helps with the first step. It shows a square with side t that grows by Δt."], sketch: {
      kind: "free", shows: "A square with the side t. A strip as long as t and as wide as Δt lies along its right side, another one along its top, and a small square sits in the corner between them. Together they make a square with the side t + Δt",
      rough: "Not to scale. A real Δt is tiny beside t.",
      parts: [
        { line: [[0, 0], [4, 0], [4, 4], [0, 4]], closed: true, fill: true, tone: "gold", label: "t²", name: "old" }, { line: [[0, 0], [4, 0]], weight: "none", label: "t", side: "below", name: "old" }, { text: "t", at: [-0.3, 2], name: "old" },
        { line: [[4, 0], [5, 0], [5, 4], [4, 4]], closed: true, fill: true, tone: "blue", label: "t Δt", name: "strips" }, { line: [[0, 4], [4, 4], [4, 5], [0, 5]], closed: true, fill: true, tone: "blue", label: "t Δt", name: "strips" },
        { line: [[4, 0], [5, 0]], weight: "none", label: "Δt", side: "below", name: "strips" }, { text: "Δt", at: [-0.42, 4.5], name: "strips" },
        { line: [[4, 4], [5, 4], [5, 5], [4, 5]], closed: true, fill: true, tone: "purple", name: "corner" }, { text: "(Δt)²", at: [5.75, 4.6], tone: "purple", name: "corner" },
      ],
    }, lines: [
      { do: "(t + Δt)² = t² + 2 t Δt + (Δt)²", why: "Multiply t + Δt by itself and you get these three pieces. In the drawing they're the old square, the two strips along its sides, and the little corner.", point: ["old", "+strips", "+corner"] },
      { do: "4.9 (t + Δt)² = 4.9 t² + 9.8 t Δt + 4.9 (Δt)²", why: "Every piece gets multiplied by 4.9, and the 9.8 is 2 × 4.9." },
      { do: "Δs = 9.8 t Δt + 4.9 (Δt)²", why: "The stone had already fallen 4.9 t², so we take that away. What's left is the distance it added during Δt.", point: ["strips", "corner"] },
      { do: "Δs / Δt = 9.8 t + 4.9 Δt", why: "The first piece had one Δt, and it cancels. The second had two, so one of them is still there.", ask: "Each piece has a Δt in it. What's left when we divide by Δt?" },
      { do: "v = 9.8 t", why: "Now let Δt shrink. The last piece came from the corner, and it fades away: it's 0.49 for Δt = 0.1, then 0.049 for 0.01, then 0.0049 for 0.001. The first piece came from the strips, and it stays, because there's no Δt left in it.", point: ["strips"] },
      { do: "At t = 2: 9.8 × 2 = 19.6 m/s", why: "That's the number the graph was settling on. And if you put the fading piece for Δt = 0.1 back in, you get 19.6 + 0.49 = 20.09, just as we found by hand." },
    ], end: "So now we know the stone's speed at every moment: v = 9.8 t. It gains 9.8 m/s every second." },
    { kind: "read", title: "The derivative", body: [
      "Δs / Δt is an ordinary division of two small numbers. The number it settles on as Δt shrinks gets a symbol of its own, ds/dt. It's called the derivative of s, and it tells you how fast s is changing. Finding it is called differentiating.",
      "It's tempting to cancel the two d's, but they aren't numbers. The d is a reminder that we've let the change get as small as we like.",
      "So for the stone, if s = 4.9 t², then ds/dt = 9.8 t. On the graph of s, that's how steep the curve is at the moment t.",
    ] },
    { kind: "number", question: "How fast is the falling stone going after 3 seconds?", answer: 29.4, unit: "m/s", hint: "Use v = 9.8 t.", why: "9.8 × 3 = 29.4 m/s. If you divided the whole fall, 44.1 m, by 3 s, you got 14.7 m/s. That's its average speed since it was dropped, not its speed at that moment." },
    { kind: "read", title: "Rules that save work", body: [
      "You could go through that algebra for every new formula, but the same few results keep coming up, so they're worth knowing. In all of them, c and n are fixed numbers.",
      "If s = c, then ds/dt = 0. The position never changes, so there's no speed.",
      "If s = c t, then ds/dt = c. That's motion at a steady speed c.",
      "If s = c t², then ds/dt = 2 c t. That's our falling stone, where c was 4.9 and 2 c was 9.8.",
      "If s = c tⁿ, then ds/dt = n c tⁿ⁻¹. The power comes down in front, and the power that's left is one lower. The falling stone is the case n = 2, and we'll soon see why it works for higher powers too.",
      "If s = c u, where u is something that changes, then ds/dt = c du/dt. If s is always 3 times as big as u, then every change in s is 3 times as big too.",
      "If s is a sum of several pieces, differentiate each piece and add the results. When you walk forward through a moving train, the train carries you some meters each second, and your feet add a few more.",
    ] },
    { kind: "work", title: "Work one through: three pieces", body: ["Say something moves along a line, and its position is s = 4 t³ + 3 t + 7, in meters. How fast is it going after 1 second?"], lines: [
      { do: "4 t³ gives 3 × 4 t² = 12 t²", why: "By the power rule, the 3 comes down in front and t³ becomes t². The 4 was already in front, so it stays there." },
      { do: "3 t gives 3", why: "On its own, this piece would be motion at a steady 3 m/s." },
      { do: "7 gives nothing", why: "The 7 only says that the object started 7 m along the line, and where you start has no effect on how fast you go.", ask: "What does the 7 do to the speed?" },
      { do: "v = 12 t² + 3", why: "The position is a sum, so we add the results." },
      { do: "At t = 1: 12 × 1 + 3 = 15 m/s", why: "The time goes in last. If you put t = 1 into s first, you get 14, and a single number can't tell you how fast anything is changing." },
    ], end: "So always differentiate first, and put in the time afterward." },
    { kind: "number", question: "A model rocket's height is s = 2 t³ + 5 t, in meters, during its first seconds. How fast is it rising at t = 2 seconds?", answer: 29, unit: "m/s", hint: "t³ gives 3 t², so 2 t³ gives 6 t², and 5 t gives 5.", why: "The speed is v = 6 t² + 5, and at 2 seconds that's 6 × 4 + 5 = 29 m/s." },
    { kind: "work", title: "Why the power comes down", body: [
      "When we differentiate t³, why does a 3 come down in front? We can find out the same way we did with the stone. A little later, t³ has become (t + Δt)³, and we want to know how much bigger that is. You can picture t³ as the volume of a cube with side t.",
      "Now (t + Δt)³ means three brackets multiplied together, each holding t + Δt. To multiply them out, you pick either the t or the Δt from each bracket, and multiply your three picks. Do that in every possible way, and add up all the results.",
    ], sketch: {
      kind: "free", shows: "A cube with the side t. Three slabs, each as large as one side of the cube and as thick as Δt, are about to be laid on its top, its front and its right side", view: { turn: 32, lift: 24 }, rough: "Not to scale. A real Δt is tiny beside t.",
      parts: [
        ...box([0, 0, 0], [3, 3, 3], { tone: "gold", name: "cube", label: "t³" }), ...box([4.1, 0, 0], [0.5, 3, 3], { tone: "blue", name: "slabs" }), ...box([0, 0, 4.1], [3, 3, 0.5], { tone: "blue", name: "slabs" }), ...box([0, -4, 0], [3, 0.5, 3], { tone: "blue", name: "slabs", label: "t² Δt" }),
      ],
    }, lines: [
      { do: "t from every bracket: t³", why: "This is the cube we started with.", point: ["cube"] },
      { do: "Δt from one bracket: 3 t² Δt", why: "There are three ways, because the Δt can come from any of the three brackets. On the cube they're three thin slabs, each t by t and Δt thick. We've drawn them a little away from the cube so that you can see it.", ask: "In how many ways can you pick one Δt and two t's?", point: ["cube", "+slabs"] },
      { do: "Δt from two or three brackets: 3 t (Δt)² + (Δt)³", why: "Everything else has at least two factors of Δt. These are the tiny bits that fill the gaps between the slabs, along the edges and at the corner." },
      { do: "Δs = 3 t² Δt + 3 t (Δt)² + (Δt)³", why: "What was added is everything except the t³ that was already there." },
      { do: "Δs / Δt = 3 t² + 3 t Δt + (Δt)²", why: "Dividing takes one Δt out of every piece. With t = 1 and Δt = 0.01, this comes to 3 + 0.03 + 0.0001." },
      { do: "ds/dt = 3 t²", why: "As Δt shrinks, the pieces that still contain it fade away, and only the part from the three slabs is left.", point: ["slabs"] },
    ], end: "The same argument works for any whole number n. With n brackets there are n ways to pick the single Δt, and the other n − 1 brackets each give a t, so tⁿ gives n tⁿ⁻¹. The rule also holds for powers that aren't whole numbers, such as a square root, but to see that we'll need another trick." },
    { kind: "read", title: "When both factors change", body: [
      "Often we need the rate of a product of two things that are both changing, s = x y. You can picture it as the area of a rectangle with sides x and y. If both sides grow a little, how much area does it gain?",
      "When y grows by Δy, the rectangle gains a thin strip along the top, with area x Δy. When x grows by Δx, it gains another strip along the side, with area y Δx. And where the two strips meet there's a tiny corner, Δx Δy. Altogether:",
      "Δs = x Δy + y Δx + Δx Δy",
      "The corner is a small number times a small number. If x is 5, y is 4, and both grow by 0.01, the strips add 0.05 and 0.04, but the corner adds only 0.0001. So when we divide by Δt and let it shrink, the corner fades away and only the strips are left:",
      "ds/dt = x dy/dt + y dx/dt",
      "In other words, let each factor change while the other stays put, and add the two results. We can test this on t³, which is t times t². It gives t × 2 t + t² × 1, and that's 3 t², just as before.",
    ], sketch: {
      kind: "free", after: 2, shows: "A rectangle, x wide and y high. A thin strip lies on top of it, as long as x and as wide as Δy. Another lies along its right side, as long as y and as wide as Δx. Where the two meet there is a little corner", rough: "The strips are drawn much too wide.",
      parts: [
        { line: [[0, 0], [5, 0], [5, 4], [0, 4]], closed: true, fill: true, tone: "gold", label: "s = x y" }, { line: [[0, 0], [5, 0]], weight: "none", label: "x", side: "below" }, { text: "y", at: [-0.3, 2] },
        { line: [[0, 4], [5, 4], [5, 4.8], [0, 4.8]], closed: true, fill: true, tone: "blue", label: "x Δy" }, { line: [[5, 0], [6.35, 0], [6.35, 4], [5, 4]], closed: true, fill: true, tone: "blue", label: "y Δx" }, { line: [[5, 4], [6.35, 4], [6.35, 4.8], [5, 4.8]], closed: true, fill: true, tone: "purple", name: "corner" },
        { line: [[5, 0], [6.35, 0]], weight: "none", label: "Δx", side: "below" }, { text: "Δy", at: [-0.45, 4.4] }, { text: "corner", at: [7.2, 4.4], tone: "purple", name: "corner" },
      ],
    } },
    { kind: "work", title: "How fast does a square root grow?", body: ["Now we can try something new, the square root, s = √t. This time there are no brackets to multiply out. But we do know what happens when you multiply a root by itself, and we have a rule for products."], lines: [
      { do: "s × s = t", why: "That's what a square root is. The two sides are equal at every moment, so they must also change at the same rate." },
      { do: "Left side: s ds/dt + s ds/dt", why: "This is the product rule, with s playing the part of both x and y." },
      { do: "Right side: 1", why: "The right side is just t, and it grows by 1 second every second." },
      { do: "s ds/dt = ½", why: "The left side is the same thing twice, and together they make 1, so each one is a half." },
      { do: "ds/dt = 1 / (2√t)", why: "Divide both sides by s, and then write √t for s again." },
    ], end: "The power rule agrees. A root is the power ½, because two of them multiplied together give t. So bring the ½ down in front and lower the power to −½, which means one divided by the root. You can check it at t = 4, where the rule gives 1 / (2 × 2) = 0.25. A step of 0.01 should then add 0.0025, and √4.01 is indeed 2.0025." },
    { kind: "read", title: "A shortcut for products", body: [
      "Suppose side x of our rectangle is growing by 2% each second, and side y by 3% each second. How fast is the area growing? Nobody has told us how big the rectangle is, but it turns out that we don't need to know.",
      "To see why, let's first write “growing by 2% each second” in symbols. The rate dx/dt says how many meters x gains each second. Divide it by x, and you get the gain as a share of what's already there. If x is 50 m and gains 1 m each second, that share is 1/50 = 0.02, or 2%. So the percentage growth of x is 1/x × dx/dt, and the one we want, for the area, is 1/s × ds/dt.",
    ] },
    { kind: "work", title: "Percentages add up", body: ["We start from the product rule for s = x y and turn every rate in it into a percentage."], lines: [
      { do: "ds/dt = x dy/dt + y dx/dt", why: "This is the rule we got from the two strips." },
      { do: "1/s × ds/dt = (x dy/dt + y dx/dt) / (x y)", why: "We divide both sides by the area, which is s on the left and x y on the right." },
      { do: "1/s × ds/dt = 1/x × dx/dt + 1/y × dy/dt", why: "In the first piece x cancels, and in the second y does. What's left is the percentage growth of each side.", ask: "Look at the two pieces in the bracket. What cancels in each?" },
      { do: "2% + 3% = 5%", why: "So the area is growing by 5% each second, no matter how big it is." },
    ], end: "When you multiply things, their percentage growths add. That's the rate at one instant. Over a whole second you'd find 1.02 × 1.03 = 1.0506, slightly more than 5%. The extra bit is the corner of the rectangle again, and it fades away when the time is short." },
    { kind: "read", title: "Powers, and dividing", body: [
      "If you multiply three things, there are three percentages to add. In x² the factor x appears twice, so its percentage counts twice, and in xⁿ it counts n times. Fixed numbers don't grow, so they add nothing.",
      "Take a car's energy of motion, ½ m v². If its speed is growing by 1% each second, its energy is growing by 2% each second, and you don't even have to know the mass.",
      "What if we divide, as in s = x / y? Then x is s times y, so the percentage for x is the sum of the percentages for s and y. That means the one for s is the one for x minus the one for y. So anything you divide by counts with a minus sign, which makes sense, because when y grows, s shrinks.",
      "Now we can handle any formula built by multiplying, dividing and taking powers. In s = x² / y, for example, x counts twice, and y counts once with a minus sign:",
      "ds/dt = s × (2/x × dx/dt − 1/y × dy/dt)",
      "The bracket is the percentage growth of s, and multiplying it by s turns it back into the rate itself.",
    ] },
    { kind: "number", question: "You blow up a round balloon, and at this moment its radius r is growing by 2% each second. The volume is (4/3) π r³. By how many percent each second is the volume growing?", answer: 6, unit: "% per second", hint: "r³ is r × r × r, and each factor adds its own percentage. The 4/3 and the π are fixed.", why: "2% + 2% + 2% = 6% each second. If you got 8%, you multiplied the percentages, but they add." },
    { kind: "read", title: "Going deeper: any power at all", body: [
      "Now we can settle a question we left open. Does the power rule also work for a power like 3/2, or −2? Nature uses both. Kepler found that the time T a planet takes for one orbit and the size a of that orbit obey T² = a³, if we count T in years and measure a in multiples of the Earth's own distance from the Sun. That makes T equal to a^(3/2). And the Sun's pull falls off as 1/r², which can be written as a power of −2.",
      "Let's start with the fractions. What could it mean to raise a number to the power 3/2? We say that t^(3/2) is the positive number whose square is t³. If t is 4, then t³ is 64, and 8 squared is 64. So 4^(3/2) is 8.",
    ] },
    { kind: "work", title: "Going deeper: a fraction as a power", body: ["Take any fraction p/q, and let s = t^(p/q). That's the number which, multiplied by itself q times, gives t multiplied by itself p times. How fast does it grow?"], lines: [
      { do: "s^q = t^p", why: "This is just what the power p/q means. For 3/2 it says s × s = t × t × t. The two sides are always equal, so their percentage growths must be equal too." },
      { do: "Growth of the left side: q × 1/s × ds/dt", why: "The factor s appears q times, so its percentage growth counts q times." },
      { do: "Growth of the right side: p × 1/t", why: "The factor t appears p times, and its own percentage growth is 1/t, because t grows at the rate 1." },
      { do: "q × 1/s × ds/dt = p × 1/t", why: "The two sides stay equal, so we can set their growths equal." },
      { do: "ds/dt = (p/q) × s / t", why: "To get the rate itself, divide both sides by q and multiply both by s." },
      { do: "ds/dt = (p/q) t^(p/q − 1)", why: "s is t to the power p/q, and dividing by t lowers the power by one.", ask: "s is a power of t. What does s / t look like as a power of t?" },
    ], end: "That's our old power rule again, with n = p/q." },
    { kind: "read", title: "Going deeper: what a minus in the power means", body: [
      "What about a power below zero, such as t⁻²? Look at the row t³, t², t. To get from each one to the next you divide by t, and the power drops by one: 3, 2, 1. If we keep going, the next one is t divided by t, which is 1, so that's the power 0. After that comes 1 / t with the power −1, and then 1 / t² with the power −2.",
      "So t⁻² is just another way to write 1 / t². A minus sign in a power means “divide by”.",
    ] },
    { kind: "work", title: "Going deeper: a power below zero", body: ["How fast does s = 1 / tⁿ change? We can use the same trick as before and look for a product that we already know everything about."], lines: [
      { do: "s × tⁿ = 1", why: "Multiply 1 / tⁿ by tⁿ and you get 1, whatever t is." },
      { do: "1/s × ds/dt + n/t = 0", why: "On the left the percentage growths add: the one for s, and n times 1/t for the tⁿ. On the right is a number that never changes, so its growth is zero." },
      { do: "ds/dt = −n s / t", why: "Move n/t to the other side and multiply by s. The minus sign says that s shrinks as t grows, which it should." },
      { do: "ds/dt = −n t^(−n − 1)", why: "s is t to the power −n, and dividing by t lowers the power by one more. So the power, −n, has come down in front, and what's left is one lower. It's the old rule again." },
    ], end: "And a power like √2, which isn't a fraction at all? There are fractions as close to it as you like, and the rule holds for every one of them, so it holds for √2 as well. A careful proof has to say more about “as close as you like”, but that's the idea." },
    { kind: "read", title: "Going deeper: what a power tells you", body: [
      "Let's check the rule with numbers. At t = 4, t^(3/2) is 8, and the rule says it's growing at the rate 3/2 × √4 = 3. At t = 4.01 it's 8.0300. So it gained 0.0300 in a step of 0.01, and that's a rate of 3.",
      "Percentages also give us a good way to think about what a power means. It tells you how a small percentage change gets passed on. If t grows by 1%, then t² grows by about 2%, and t^(3/2) by about 1.5%.",
      "The Sun's pull goes as 1/r², which is r⁻². So if you move 1% farther away, the pull gets about 2% weaker, and you can say so without knowing the mass of the Sun or your distance from it. As a check, 1 / 1.01² is 0.980.",
    ] },
    { kind: "read", title: "Kepler's rule in percentages", body: [
      "Percentages are most useful when you know a pattern but not the actual sizes. Take Kepler's rule T² = a³ from the lesson on gravity, where T is the time for one orbit and a is the size of the orbit.",
      "On the left T appears twice, and on the right a appears three times. The two sides are always equal, so 2 times the percentage growth of T equals 3 times the percentage growth of a. Divide by 2, and the growth of T is 3/2 times the growth of a. An orbit that's 1% larger takes 1.5% longer.",
      "You can read that straight off the other way of writing the rule, T = a^(3/2). The power tells you how many times the percentage counts, and it doesn't have to be a whole number.",
    ] },
    { kind: "number", question: "Thin air drags on a low satellite, and its orbit shrinks by 0.2% each day. By Kepler's third pattern, the time for one orbit goes as a^(3/2), where a is the size of the orbit. By what percent does that time shrink each day?", answer: 0.3, unit: "% per day", hint: "The power tells you how many times the percentage change in a counts.", why: "3/2 × 0.2% = 0.3% each day, so the satellite comes around a little sooner every day. People who track satellites use this to see how fast one is sinking." },
    { kind: "read", title: "Backwards: from speed to distance", body: [
      "Now let's turn the question around. Suppose the tram's windows are blacked out, and all you can see is the speedometer. Could you tell how far you've gone?",
      "You could, if you kept careful track. One second at 6 m/s takes you 6 m. If the speed keeps changing, divide the trip into moments so short that the speed hardly changes during any of them. The distance covered in each one is then very nearly v Δt, and you add them all up.",
      "It's only “nearly” because the speed does change a little, even in a short moment. But the shorter you make the moments, the less it changes, and the sum settles on the true distance:",
      "s = ∫ v dt",
      "The stretched-out S stands for “sum”, and v dt is the speed times a tiny bit of time. So it says: add up speed times time over all the tiny moments. This is called an integral.",
    ] },
    { kind: "read", title: "Distance as an area", body: [
      "You can see this sum in a graph of speed against time. Start with a steady 6 m/s for 10 seconds, on the left in the drawing. Under the line there's a rectangle 6 tall and 10 wide, so its area is 60. And 6 m/s for 10 s takes you 60 m. The area is the distance.",
      "If the speed changes, the line becomes a curve, as on the right. But each v Δt is still a thin rectangle, v tall and Δt wide, like the orange strip. All the strips together fill the space under the curve, so the distance is the area under the speed curve.",
      "It may seem odd that an area comes out in meters instead of square meters. But on this graph the height is in meters per second and the width is in seconds, and when you multiply those you get meters.",
    ], sketch: {
      kind: "pair", after: 2, names: ["Steady speed", "Changing speed"],
      left: { kind: "curves", x: [0, 12.5], y: [0, 9.5], names: ["", "speed"], curves: [{ of: "6", to: 10 }], area: { from: 0, to: 10, label: "60 m" }, ticks: { x: [[10, "10 s"]], y: [[6, "6"]] } },
      right: { kind: "curves", x: [0, 12.5], y: [0, 9.5], names: ["time", "speed"], curves: [{ of: "1.5 + 1.35 x - 0.075 x^2", to: 10.8 }], area: { from: 0, to: 10, strips: 10, strip: 5, label: "v Δt" } },
    } },
    { kind: "read", title: "Why one undoes the other", body: [
      "Differentiating takes us from distance to speed, and integrating takes us from speed back to distance. The graph shows why one undoes the other.",
      "The area so far is the distance so far. Let a little more time Δt go by, and the area gains one more strip, very nearly v Δt, the orange one in the drawing. Divide that by Δt to see how fast the area is growing, let Δt shrink, and you get exactly v. So if you add up the speed and then ask how fast the sum is growing, you're back at the speed.",
      "One thing does get lost along the way. The speedometer can tell you how far you've gone since you started adding, but not where you were when you started.",
    ], sketch: {
      kind: "curves", after: 2, x: [0, 7], y: [0, 6.4], names: ["time", "speed"], curves: [{ of: "1 + 1.3 x - 0.09 x^2", tone: "blue" }], area: { from: 0, to: 4.4, label: "area\nso far" }, rough: "The new strip is drawn much too wide.",
      also: [
        { line: [[4.4, 0], [4.4, 4.978], [5, 5.25], [5, 0]], closed: true, fill: true, tone: "orange", name: "strip" }, { text: "v Δt", at: [5.5, 2.5], tone: "orange", name: "strip" },
        { span: [[4.4, 0], [5, 0]], away: -9, tone: "orange", label: "Δt", side: "below", name: "strip" },
      ],
    } },
    { kind: "try", title: "Add up the strips", body: ["Here's the falling stone again, during its first 2 seconds. In each strip we pretend that the speed stays at whatever it was when the strip began. How many strips do you need to get close to the real distance?"],
      demo: { plot: "speedstrips" },
      saw: "With 4 strips you get 14.7 m, with 20 strips 18.62 m, and with 50 strips 19.21 m. We always come out short, because the stone keeps speeding up during each strip, and we miss the little triangles above the steps. As the strips get thinner, the sum heads for 19.6 m, which is 4.9 × 2². There's also a shortcut: look for the formula whose derivative is the speed. Here that's 4.9 t², because it gives 9.8 t." },
    { kind: "work", title: "Going deeper: four strips by hand", body: ["Let's add up 4 strips by hand and see exactly what we miss. The stone falls for 2 seconds, so each strip is 0.5 s wide, and in each one we use the speed the stone has when the strip begins."], sketch: {
      kind: "curves", x: [0, 2.15], y: [0, 21], names: ["", "meters per second"], curves: [{ of: "9.8 x", to: 2, name: "speed", tone: "ink" }], ticks: { x: [[0.5, "0.5 s"], [1, "1 s"], [1.5, "1.5 s"], [2, "2 s"]] },
      also: [
        ...[0, 1, 2, 3].map((i): Part => ({ line: [[i / 2, 4.9 * i], [i / 2 + 0.5, 4.9 * i], [i / 2 + 0.5, 4.9 * i + 4.9]], closed: true, fill: true, weight: "thin", tone: "orange", name: "triangles" })),
        ...[1, 2, 3].map((i): Part => ({ line: [[i / 2, 0], [i / 2, 4.9 * i], [i / 2 + 0.5, 4.9 * i], [i / 2 + 0.5, 0]], closed: true, fill: true, weight: "thin", tone: "blue", name: "strips" })),
        ...["2.45", "4.9", "7.35"].map((text, i): Part => ({ text, at: [(i + 1.5) / 2, 2.45 * (i + 1)], tone: "blue", name: "distances" })),
        ...["4.9", "9.8", "14.7"].map((text, i): Part => ({ text, at: [(i + 1) / 2 - 0.13, 4.9 * (i + 1) + 1.1], name: "speeds" })),
      ],
    }, lines: [
      { do: "Speeds: 0, 4.9, 9.8 and 14.7 m/s", why: "This is v = 9.8 t at 0, 0.5, 1 and 1.5 seconds. The first strip has no height at all, because the stone starts from rest.", point: ["+speeds", "speed"] },
      { do: "Distances: 0, 2.45, 4.9 and 7.35 m", why: "We multiply each speed by 0.5 s, the width of a strip.", point: ["strips", "+distances"] },
      { do: "0 + 2.45 + 4.9 + 7.35 = 14.7 m", why: "That's what the graph said for 4 strips. The real distance is 19.6 m, so we're missing 4.9 m." },
      { do: "Four triangles: 4 × ½ × 0.5 × 4.9 = 4.9 m", why: "It's in the triangles above the strips. The speed grows by 4.9 m/s during each strip, so each triangle is 0.5 wide and 4.9 tall, and together they make up exactly what we missed.", ask: "Where on the graph is the missing part?", point: ["+triangles"] },
      { do: "8 strips: 2.45 m missing. 50 strips: 0.39 m missing", why: "If you double the number of strips, there are twice as many triangles, but each one is half as wide and half as tall. That's a quarter of the area each, so altogether half as much is missing." },
    ], end: "So we can make the missing part as small as we like, and the sum heads for 19.6 m. The shortcut gets there much faster: the formula whose derivative is 9.8 t is 4.9 t², and at 2 seconds that's 4.9 × 4 = 19.6." },
    { kind: "number", question: "A car starts from rest. Its speed climbs evenly to 12 m/s in 6 seconds, and then it holds 12 m/s for 10 seconds more. How far has it gone?", answer: 156, unit: "m", hint: "Draw speed against time and find the area under it: a triangle 6 wide and 12 tall, then a rectangle 10 wide and 12 tall.", why: "The triangle gives ½ × 6 × 12 = 36 m and the rectangle gives 10 × 12 = 120 m, so together that's 156 m." },
    { kind: "read", title: "Acceleration", body: [
      "Speed tells us how quickly the position is changing. But the speed itself can change too, and how quickly it does that is the acceleration, a:",
      "a = dv/dt",
      "If a car speeds up evenly from 0 to 20 m/s in 5 seconds, its velocity grows by 20 / 5 = 4 m/s every second. We say 4 meters per second per second, and write 4 m/s².",
      "The words “per second” appear twice, and they do two different jobs. The first belongs to the speed, and the second tells you how often that much speed gets added. So after 1 second the car is doing 4 m/s, after 2 seconds 8 m/s, and after 3 seconds 12 m/s.",
    ] },
    { kind: "read", title: "Three ways to accelerate", body: [
      "Notice the word velocity. In physics it means speed together with direction. So slowing down is an acceleration too, and so is turning at a steady speed, because the direction of the velocity is changing. (For motion in a circle, the lesson on gravity found how large it is: v²/r.)",
      "In everyday talk only the gas pedal accelerates a car. In physics the brake does too, and so does the steering wheel. In the drawing, the blue arrows show how the car is moving, and the orange ones show which way its velocity is changing. You can feel all three from inside: the seat pushes on your back, the belt holds your chest, or the door presses against your side.",
    ], sketch: {
      kind: "free", after: 2, shows: "Three cars seen from above, all moving to the right. With the gas pedal the acceleration points forward. With the brake it points backward. With the steering wheel turned to the left it points to the left side, at a right angle to its motion",
      parts: ([["gas pedal", 4.6, 1.5, 0], ["brake", 2.3, -1.5, 0], ["steering wheel", 0, 0, 1.25]] as [string, number, number, number][]).flatMap(([text, y, forward, left]): Part[] => [
        { thing: "car-above", at: [0, y], size: 0.8, tone: "green" }, { arrow: [[1, y], [3.4, y]], tone: "blue", name: "velocity" }, { text, at: [5.2, y], name: text },
        { arrow: left ? [[0, y], [0, y + left]] : [[0, y - 0.65], [forward, y - 0.65]], weight: "thick", tone: "orange", name: "acceleration" },
      ]),
    } },
    { kind: "read", title: "Differentiate twice", body: [
      "For the falling stone we found v = 9.8 t. Differentiate that and you get a = 9.8 m/s², the same at every moment. Anything you drop near the ground speeds up by about 9.8 m/s every second, as long as the air doesn't matter. This number is called the acceleration due to gravity, or g for short.",
      "We got there by differentiating twice. The distance, 4.9 t², gave us the speed, 9.8 t, and the speed gave us the acceleration, 9.8. The short way to write that is a = d²s/dt².",
      "The little twos only count how many times we differentiated. Nothing is being squared.",
    ] },
    { kind: "number", question: "A bike goes from 2 m/s to 8 m/s in 3 seconds. What is its acceleration, if it is steady?", answer: 2, unit: "m/s²", hint: "Divide the change in velocity by the time.", why: "(8 − 2) / 3 = 2 m/s², so it gains 2 m/s every second." },
    { kind: "try", title: "Read the dots", body: ["The dots show where the cart is every second. Start with no acceleration, then turn it up and see what happens to the spacing. After that, try an acceleration below zero."],
      demo: { module: "motion", params: { velocity: 4, acceleration: 0, time: 5 }, sliders: ["velocity", "acceleration"] },
      saw: "At a steady speed the dots are evenly spaced. When the cart accelerates the gaps grow, because it covers more ground each second. With an acceleration below zero it slows down, and if it has enough time, it stops and comes back. The minus sign only tells you the direction, which here is to the left." },
    { kind: "ask", question: "The gaps between the dots get smaller and smaller. What is the cart doing?", answer: 1, options: [
      { text: "Moving backwards", why: "It might do that later, but shrinking gaps only tell you that it's covering less ground each second." },
      { text: "Slowing down", why: "Right. It covers less ground each second, so its acceleration must point against its motion." },
      { text: "Speeding up", why: "If it were speeding up, the gaps would grow." },
    ] },
    { kind: "work", title: "Steady acceleration, start to finish", body: ["Often the acceleration stays the same, or very nearly, and then two short formulas tell us everything. Say something starts with velocity v₀ (“v nought”, the velocity at time zero) and gains the same amount a every second. How fast is it going after t seconds, and how far has it gone?", "We'll carry an example along with the letters. It starts at 3 m/s, gains 2 m/s every second, and keeps going for 4 seconds. The drawing shows its speed."], sketch: {
      kind: "curves", x: [0, 4.6], y: [0, 12.6], names: ["", "speed"], curves: [{ of: "3 + 2 x", to: 4, name: "line" }], ticks: { x: [[2, "2 s"], [4, "4 s"]], y: [[3, "3"]] },
      also: [
        { line: [[0, 3], [2, 7], [0, 7]], closed: true, fill: true, weight: "none", tone: "purple", name: "average" }, { line: [[2, 7], [4, 11], [4, 7]], closed: true, fill: true, weight: "none", tone: "purple", name: "average" },
        { line: [[0, 7], [4, 7]], dash: true, tone: "purple", name: "average" }, { line: [[0, 3], [4, 11]], tone: "orange", weight: "thick", name: "line" }, { text: "average 7", at: [3.05, 5.9], tone: "purple", name: "average" },
        { dot: [0, 3], tone: "orange", name: "line" }, { dot: [4, 11], tone: "orange", size: 1.4, label: "11", side: "right", name: "end" },
      ],
    }, lines: [
      { do: "v = v₀ + a t", why: "It had v₀ at the start, and another a was added in each of the t seconds. In our example that's 3 + 2 × 4 = 11 m/s.", point: ["line", "+end"] },
      { do: "Average velocity: v₀ + ½ a t", why: "The velocity climbs evenly from v₀ to v₀ + a t, so the average is halfway between them, which is 7 m/s in our example. It's below the average during the first half and above it by just as much during the second, and that's why the two colored triangles are the same size.", ask: "It climbs evenly from 3 to 11 m/s. What's the average?", point: ["line", "+average"] },
      { do: "s = (v₀ + ½ a t) × t", why: "The distance is the average velocity times the time. In our example that's 7 × 4 = 28 m." },
      { do: "s = v₀ t + ½ a t²", why: "Multiply both pieces by t. In our example they're 3 × 4 = 12 m and ½ × 2 × 16 = 16 m, which again makes 28 m." },
    ], end: "The first piece is how far it would have gone without accelerating. The second is the extra distance it gets from speeding up, and that grows as the square of the time. All of this holds only while the acceleration stays the same. If it changes, the average doesn't have to be halfway." },
    { kind: "read", title: "What the formula says", body: [
      "If something starts from rest, the first piece is zero and we're left with s = ½ a t². In twice the time it goes four times as far. That's Galileo's 1, 4, 9 and 16 again, and it's the ½ a t² that we borrowed in the lesson on gravity.",
      "Why the ½? Because the object didn't have its final speed the whole time, only half of it on average. You can also see it on the graph of speed against time. The gold rectangle is v₀ tall and t wide, and the blue triangle on top of it is a t tall and t wide. A triangle is half of its rectangle, so it adds ½ × a t × t.",
      "We can check the formula by differentiating it. The v₀ t gives v₀, and ½ a t² gives ½ × 2 a t, which is a t. Together that's the velocity we started from.",
    ], sketch: {
      kind: "curves", after: 2, x: [0, 4.9], y: [0, 12.6], names: ["", "speed"], curves: [{ of: "3 + 2 x", to: 4 }], ticks: { x: [[4, "t"]], y: [[3, "v₀"]] },
      also: [
        { line: [[0, 0], [4, 0], [4, 3], [0, 3]], closed: true, fill: true, weight: "none", tone: "gold", label: "v₀ t" }, { line: [[0, 3], [4, 3], [4, 11]], closed: true, fill: true, weight: "none", tone: "blue", name: "triangle" }, { line: [[0, 3], [4, 11]], tone: "orange", weight: "thick", name: "speed" }, { text: "½ a t²", at: [2.75, 5.1], tone: "blue", name: "triangle" },
        { span: [[4, 3], [4, 11]], away: -12, label: "a t" }, { span: [[4, 0], [4, 3]], away: -12, label: "v₀" },
      ],
    } },
    { kind: "work", title: "Work one through: an emergency stop", body: ["A car is doing 20 m/s on a wet road when the driver hits the brakes, and it loses 5 m/s every second. How far does it go before it stops? We'll count forward as positive.", "In the drawing, the blue dots show where the car is at the start and after each second. The orange arrow above each dot shows how fast it's still going."], sketch: {
      kind: "free", shows: "A road seen from the side. The car is drawn after each second, at 0, 17.5, 30 and 37.5 meters, with arrows for its velocity that get shorter and shorter. It stops at 40 meters. With no brakes it would have reached 80 meters",
      parts: [
        // One unit is 8 meters, and an arrow of one unit is 12 m/s.
        { ground: [[-0.6, 0], [10.6, 0]] },
        ...[0, 1, 2, 3].flatMap((t): Part[] => { const x = (20 * t - 2.5 * t * t) / 8; return [{ dot: [x, 0.25], tone: "blue", size: 1.1, name: "places" }, { arrow: [[x, 0.8], [x + (20 - 5 * t) / 12, 0.8]], tone: "orange", name: t ? "slower" : "first" }]; }),
        { text: "20 m/s", at: [0.85, 1.4], tone: "orange", name: "first" }, { dot: [5, 0.25], tone: "green", size: 1.4, name: "stop" }, { text: "4 s", at: [5.75, 0.45], tone: "green", name: "stop" },
        { arrow: [[0, -2.2], [10, -2.2]], dash: true, weight: "thin", tone: "ink", is: 10, name: "without" }, { text: "80 m with no brakes", at: [5.3, -2.75], name: "without" },
        { arrow: [[0, -1.3], [5, -1.3]], tone: "blue", label: "40 m", side: "above", name: "way" }, { arrow: [[10, -1.3], [5.1, -1.3]], tone: "purple", label: "40 m less", side: "above", name: "taken" },
      ],
    }, lines: [
      { do: "v₀ = 20 m/s and a = −5 m/s²", why: "The acceleration has a minus sign because it points backward. Every second the arrow gets shorter by the same amount.", point: ["first", "slower"] },
      { do: "v = 20 − 5 t", why: "Our formula for the distance needs a time, and nobody gave us one, so we have to find it first. This is v = v₀ + a t with our numbers." },
      { do: "0 = 20 − 5 t, so t = 20 / 5 = 4 s", why: "The car has stopped when v is 0. It loses 5 m/s every second, so losing all 20 takes 4 seconds.", ask: "How can we tell from v when the car has stopped?", point: ["+stop"] },
      { do: "s = 20 × 4 − ½ × 5 × 4²", why: "Now we can use s = v₀ t + ½ a t². The first piece is how far the car would have gone with no brakes, and the second is what the brakes take away.", point: ["+without"] },
      { do: "s = 80 − 40 = 40 m", why: "So the brakes save us half of the 80 m.", point: ["without", "+taken", "+way"] },
      { do: "Check: 10 m/s × 4 s = 40 m", why: "The average of 20 and 0 is 10 m/s, and 4 seconds at that speed takes the car just as far." },
    ] },
    { kind: "ask", question: "The same car brakes just as hard from 40 m/s, twice as fast. How far does it go before it stops?", answer: 1, options: [
      { text: "80 m, twice as far", why: "It does take twice as long to lose twice the speed. But the car also covers more ground in each of those seconds." },
      { text: "160 m, four times as far", why: "Right. It takes twice as long to stop, 8 s, and its average speed is twice as high, 20 m/s. That makes 160 m, which is why going a little too fast is so dangerous." },
      { text: "40 m, because the brakes are the same", why: "The brakes do take away 5 m/s every second, just as before, but now there are 40 m/s to get rid of." },
    ] },
    { kind: "number", question: "You drop a stone into a well and hear it land after 2 seconds. With g = 9.8 m/s², how deep is the well?", answer: 19.6, unit: "m", hint: "Use ½ g t².", why: "½ × 9.8 × 2² = 19.6 m. The sound takes a moment to come back up, so the real well is a little less deep than that." },
    { kind: "ask", question: "You throw a ball straight up. At the very top, what is its acceleration?", answer: 2, options: [
      { text: "Zero, because it has stopped", why: "Its velocity is zero for an instant, but it's still changing, from upward to downward. So the ball is accelerating." },
      { text: "Upward, because it was thrown up", why: "Once the ball has left your hand, nothing pushes it up anymore." },
      { text: "9.8 m/s² downward, as on the way up", why: "Right. If the acceleration became zero at the top and stayed zero, the ball would just hang there in the air." },
    ] },
    { kind: "read", title: "Off the straight track", body: [
      "So far everything has moved along a straight line. When something moves along a curve, one number isn't enough to say where it is, so we use three: x across, y up and z forward. Each of them changes with time, and each has its own velocity:",
      "vx = dx/dt, vy = dy/dt, vz = dz/dt",
      "These are called the components of the velocity. Each one looks only at its own direction, so vx tells you how fast x is changing and nothing at all about y or z.",
      "You can watch them separately with a ball and some sunlight. Throw the ball toward a wall when the Sun is straight overhead, and its shadow runs along the ground with speed vx, the gold arrow in the drawing. Do it again at sunrise with the Sun right behind you, and the shadow on the wall just goes up and down, with speed vy, the purple arrow. Each shadow moves along a straight line, and we already know how to describe that.",
    ], sketch: {
      kind: "free", after: 4, shows: "A ball flies in an arc toward a wall on the right. Straight below it lies its shadow on the ground, which runs to the right. Level with it, on the wall, is its other shadow, which at this moment moves up",
      points: { ball: [3.2, 4.154], low: [3.2, 0], side: [10, 4.154] },
      parts: [
        { ground: [[0, 0], [10, 0]] }, { ground: [[10, 0], [10, 6.2]] }, { curve: "1 + 1.6 (x - 0.5) - 0.16 (x - 0.5)^2", from: 0.5, to: 10, tone: "blue", name: "path" },
        { arrow: [[3.2, 3.8], [3.2, 0.3]], dash: true, weight: "thin", tone: "quiet", name: "light" }, { arrow: [[3.6, 4.154], [9.7, 4.154]], dash: true, weight: "thin", tone: "quiet", name: "light" },
        { arrow: ["ball", [5.2, 5.626]], tone: "orange", label: "v", side: "above" }, { dot: "ball", tone: "blue", size: 1.8 },
        { arrow: ["low", [5.2, 0]], tone: "gold", label: "vx", side: "above" }, { dot: "low", size: 1.3 }, { arrow: ["side", [10, 5.626]], tone: "purple", label: "vy", side: "left" }, { dot: "side", size: 1.3 },
      ],
    } },
    { kind: "work", title: "The speed along the curve", body: ["If we know how fast something is going across and how fast it's going up, how fast is it going along its path? Once again, we look at a very short moment."], sketch: {
      kind: "free", shows: "On the left a curved path with two places close together. The way between them is nearly straight. It is the long side of a small triangle that goes Δx across and Δy up. On the right stands a larger triangle of the same shape, with vx across, vy up and v as its long side",
      points: { a: [0, 0], b: [1.65, 0], c: [1.65, 2.2], A: [4.4, -0.9], B: [7.4, -0.9], C: [7.4, 3.1] },
      parts: [
        { line: [[-0.95, -1.7], [-0.55, -0.85], "a", [0.82, 1.12], "c", [2.6, 3.25], [3.3, 3.8]], smooth: true, tone: "blue", name: "path" },
        { line: "a b", tone: "gold", weight: "thick", label: "Δx", side: "below", name: "across" }, { line: "b c", tone: "purple", weight: "thick", label: "Δy", side: "right", name: "up" }, { angle: "a b c", tone: "quiet", name: "across" },
        { line: "a c", tone: "orange", weight: "thick", name: "piece" }, { dot: "a", tone: "blue", name: "path" }, { dot: "c", tone: "blue", name: "path" },
        { arrow: "A B", tone: "gold", label: "vx", side: "below", name: "vx" }, { arrow: "B C", tone: "purple", label: "vy", side: "right", name: "vy" }, { arrow: "A C", tone: "orange", label: "v", side: "left", name: "v" }, { angle: "A B C", tone: "quiet", name: "v" },
      ],
    }, lines: [
      { do: "In the time Δt it goes Δx across and Δy up", why: "In such a short time it covers only a tiny piece of the curve, and a tiny piece is nearly straight.", point: ["path", "across", "up"] },
      { do: "Length of the piece: √(Δx² + Δy²)", why: "The piece is the long side of a right triangle with short sides Δx and Δy, so Pythagoras gives us its length.", point: ["+piece", "across", "up"] },
      { do: "√(Δx² + Δy²) / Δt = √((Δx / Δt)² + (Δy / Δt)²)", why: "Speed is distance divided by time, so we divide by Δt. When we move the Δt under the root, it has to be squared. For example, √36 / 2 and √(36 / 4) are both 3." },
      { do: "v = √(vx² + vy²), and with all three directions v = √(vx² + vy² + vz²)", why: "As the moment shrinks, Δx / Δt becomes vx and Δy / Δt becomes vy, so the velocities make a triangle of the same shape. For the third direction we use Pythagoras once more, with the piece we already have as one short side and Δz as the other.", point: ["+vx", "+vy", "+v"] },
      { do: "√(3² + 4²) = √(9 + 16) = √25 = 5 m/s", why: "It's only 5 m/s, because the two motions don't point the same way. The triangle on the right is drawn for these numbers.", ask: "Say it goes 3 m/s across and 4 m/s up. Is its speed 7 m/s?", point: ["vx", "vy", "v"] },
    ], end: "Acceleration splits up in the same way, into ax = dvx/dt and so on, and we get its size from its components by the same rule. So a complicated motion along a curve is really just two or three straight-line motions going on at once." },
    { kind: "ask", question: "One ball is dropped from a table. At the same moment another is shot off sideways from the same height. The floor is level. Without air, which lands first?", answer: 0, options: [
      { text: "Neither, because the two fall at the same rate", why: "Right. Both start with no downward speed and pick it up at the same rate. Moving sideways doesn't hold a ball up." },
      { text: "The dropped one, because its path is shorter", why: "Its path is shorter, but the other ball also moves faster along its path. What counts is the downward motion, and that's the same for both." },
      { text: "The one shot sideways, because it is faster", why: "It's faster sideways, not downward, and sideways speed doesn't get it to the floor any sooner." },
    ] },
    { kind: "work", title: "Two motions at once", body: ["Now let's put the two motions together. A ball rolls off the edge of a table at speed u. If we ignore the air, what shape is its path? We'll measure x outward from the edge, and y as the height above the tabletop."], sketch: {
      kind: "free", shows: "The edge of a table and a ball that has rolled off it to the right. Four places after equal times lie equally far apart across. Below the level of the table top the ball is 1, 4, 9 and 16 times as far down",
      parts: [
        // The numbers of the last line: y = -1.25 x², in meters, with one place for each tenth of a second.
        { ground: [[-0.36, 0], [0, 0]] }, { arrow: [[0, 0], [0.99, 0]], dash: true, weight: "thin", tone: "quiet", name: "axes" }, { arrow: [[0, -0.83], [0, 0.13]], dash: true, weight: "thin", tone: "quiet", name: "axes" }, { text: "x", at: [0.96, 0.06], name: "axes" }, { text: "y", at: [-0.05, 0.11], name: "axes" },
        ...[0.2, 0.4, 0.6, 0.8].flatMap((x): Part[] => [{ dot: [x, 0], tone: "gold", size: 1.1, name: "across" }, { arrow: [[x, 0], [x, -1.25 * x * x]], tone: "purple", weight: "thin", name: "down" }]),
        { curve: "-1.25 x^2", from: 0, to: 0.8, tone: "blue", name: "path" }, { dot: [0, 0], tone: "blue", size: 1.5 }, ...[0.2, 0.4, 0.6, 0.8].map((x): Part => ({ dot: [x, -1.25 * x * x], tone: "blue", size: 1.5, name: "down" })),
        { text: "0.2 m", at: [0.3, -0.24], tone: "purple", name: "numbers" }, { text: "0.8 m", at: [0.92, -0.42], tone: "purple", name: "numbers" }, { text: "0.4 m", at: [0.4, 0.06], tone: "gold", name: "numbers" }, { text: "0.8 m", at: [0.78, 0.06], tone: "gold", name: "numbers" },
      ],
    }, lines: [
      { do: "x = u t", why: "Nothing pushes the ball sideways, so it keeps its sideways speed. That's why the gold dots, drawn after equal times, are evenly spaced.", point: ["+across", "axes"] },
      { do: "y = −½ g t²", why: "Downward it falls just like a dropped stone, ½ g t² in the time t. The minus sign says that the ball is below the tabletop.", point: ["+down", "axes"] },
      { do: "t = x / u", why: "The shape of the path is about where the ball goes, not when, so the time has to go. The first formula gives us t if we divide both sides by u.", ask: "We want y for each x. What do we have to get rid of?" },
      { do: "y = −½ g (x / u)²", why: "We put that in place of t in the second formula." },
      { do: "y = −(g / 2u²) x²", why: "Then we collect everything that's fixed in front of the x².", point: ["+path"] },
      { do: "With u = 2 m/s and g = 10 m/s²: y = −1.25 x²", why: "The 1.25 is 10 / (2 × 4). So the ball is 0.2 m down when it's 0.4 m from the edge, and 0.8 m down when it's 0.8 m from the edge. Twice as far out, it's four times as far down.", point: ["path", "+numbers"] },
    ], end: "So the drop grows as the square of the distance from the edge. This curve is called a parabola. Everything you throw follows one, as long as the air doesn't matter much and it doesn't fly so far that gravity changes along the way." },
    { kind: "try", title: "See the parabola", body: ["There's no air here. Launch the ball and watch its height, its distance and its speed. Where is it slowest, and does it ever stop moving?"],
      demo: { module: "projectile", params: { angle: 60, speed: 20, airDensity: 0 }, sliders: ["angle", "speed", "gravity"] },
      saw: "Launched at 60° and 20 m/s, the ball is slowest at the top, but it's still going 10 m/s there. That's the sideways part of its velocity, which never changes. Only the up-and-down part shrinks to zero and grows again, so the ball lands at the same 20 m/s it left with." },
    { kind: "work", title: "Going deeper: where the 10 m/s comes from", body: ["The ball left at 20 m/s, at an angle of 60° to the ground, and at the top it was still going 10 m/s. Why exactly half?"], sketch: {
      kind: "free", shows: "An arrow 20 long goes up to the right at 60 degrees. A second one, just as long, comes down at 60 degrees. With the ground they make a triangle with three equal sides. The top stands above the middle of the ground side, 10 from the start and 17.3 high",
      points: { A: [0, 0], T: [10, 17.32], B: [20, 0], M: [10, 0] },
      parts: [
        { line: "A B", tone: "ink", name: "ground" }, { span: "A B", away: -36, label: "20", side: "below", name: "ground" }, { arrow: "T B", tone: "blue", label: "20", side: "right", name: "second" }, { angle: "M B T", label: "60°", tone: "blue", name: "second" }, { angle: "A T B", label: "60°", tone: "blue", name: "ground" },
        { arrow: "M T", tone: "purple", label: "17.3", side: "right", name: "up" }, { arrow: "A M", tone: "gold", weight: "thick", label: "10", side: "below", name: "half" }, { angle: "A M T", tone: "quiet", name: "half" },
        { arrow: "A T", tone: "orange", weight: "thick", label: "20", side: "left", name: "first" }, { angle: "M A T", label: "60°", tone: "orange", name: "first" },
      ],
    }, lines: [
      { do: "Draw the velocity as an arrow, 20 long, going up at 60°", why: "The length of the arrow stands for the speed. We want to know how far it reaches sideways and how far up.", point: ["first"] },
      { do: "Add an arrow of the same length, coming down at 60°", why: "Together with the ground, the two arrows make a triangle with 60° in every corner. So its three sides are equal, and the one on the ground is 20 long as well.", point: ["first", "+second", "+ground"] },
      { do: "Sideways part: 20 / 2 = 10 m/s", why: "It's right above the middle, since the two halves of the triangle are mirror images. So our arrow reaches half of 20 sideways.", ask: "Above which point of the ground side is the top of the triangle?", point: ["first", "+half"] },
      { do: "Upward part: √(20² − 10²) = √300 = 17.3 m/s", why: "This is Pythagoras again, but now we know the long side: 20² = 10² + (upward part)².", point: ["first", "half", "+up"] },
      { do: "At the top the upward part is 0 and the sideways part is 10 m/s", why: "Gravity takes 9.8 m/s from the upward part every second, so after 17.3 / 9.8 = 1.8 seconds it's used up. Nothing touches the sideways part.", point: ["half"] },
    ], end: "On the way down the ball falls for as long as it rose, so it gets those 17.3 m/s back, now pointing down. That's why it lands at √(10² + 17.3²) = 20 m/s, the speed it left with. We could do all this without any new math because 60° gives a triangle with equal sides. The lesson on vectors has the rule for every angle." },
    { kind: "number", question: "A ball leaves a cliff at 15 m/s, moving exactly sideways. Use g = 10 m/s² and ignore the air. How fast is it going after 2 seconds?", answer: 25, unit: "m/s", hint: "It still has its 15 m/s sideways, and it has gained 10 × 2 downward. The two are at right angles.", why: "It's going 15 m/s sideways and 20 m/s down, so its speed is √(15² + 20²) = √625 = 25 m/s." },
  ],
  recap: [
    "We describe motion by saying where something is at each time, with a list, a graph or a formula.",
    "Speed at an instant is what distance divided by time settles on as the time shrinks: v = ds/dt.",
    "Distance is speed times time, added up over tiny moments: s = ∫ v dt. It's the area under the speed graph.",
    "Acceleration is how quickly the velocity changes: a = dv/dt. Slowing down and turning count too.",
    "With steady acceleration, v = v₀ + a t and s = v₀ t + ½ a t².",
    "Something can be at rest for an instant and still be accelerating.",
    "Motion along a curve splits into separate motions across and up. Put together, they give a thrown ball its parabola.",
    "What comes next: now we can say how things move. The next lesson, on Newton's laws, is about why they move that way, and acceleration is the key to it.",
  ],
};
