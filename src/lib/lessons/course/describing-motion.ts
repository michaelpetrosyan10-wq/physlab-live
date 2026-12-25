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
  slug: "describing-motion", title: "Describing motion", question: "What do speed and acceleration really mean?", minutes: 107,
  description: "Position, speed, acceleration and the calculus behind them, built from a tram ride and a falling stone, with live graphs and worked problems.",
  steps: [
    { kind: "read", title: "Where is it, and when?", body: [
      "Before we can say why things move, we have to say how they move. A crowd leaving a stadium or a waterfall is too much to start with. So take a tram on a straight track, and watch just one point of it, say the front door. Every 10 seconds, write down how far the door is from the first stop.",
      "Time in seconds: 0, 10, 20, 30, 40, 50, 60.",
      "Position in meters: 0, 40, 160, 320, 480, 600, 640.",
      "Read the two rows together. After 10 seconds the door is 40 m from the first stop, after 20 seconds 160 m, and so on. That is a description of motion: a list that says where, for each when.",
      "Two words are slipping by here, “where” and “when”. They seem too simple to need care. Einstein showed that they do: people moving very fast past each other do not agree on them. At the speed of trams the disagreement is far too small to notice, so for now we go on.",
    ] },
    { kind: "read", title: "A list, a graph, a formula", body: [
      "The list has gaps. Where was the tram after 25 seconds? A graph does the same job and fills in the gaps. Draw the time along the bottom and the position up the side. Every pair in the list becomes one dot: 10 to the right and 40 up, 20 to the right and 160 up, as the dotted lines in the sketch show. A smooth line through the dots says where the tram was at the moments in between.",
      "A formula does it too, and is the most compact of the three. If something goes steadily 16 meters farther in every second, its position is s = 16 t. That is short, and still it holds an answer for every moment: put in the time, and out comes the place. After 3 seconds it is 48 m.",
      "If the tram had been climbing, turning or bending we would need more numbers, but the idea would not change.",
    ], sketch: {
      kind: "curves", after: 1, x: [0, 62], y: [0, 700], names: ["seconds", "meters"], curves: [{ of: TRAM, to: 60, name: "ride" }],
      marks: [{ x: 10, drop: ["10", "40"], name: "first" }, { x: 20, drop: ["20", "160"], name: "second" }, ...[0, 30, 40, 50, 60].map((x) => ({ x, name: "others" }))],
    } },
    { kind: "try", title: "Read the ride", body: ["The curve is the tram's position. The straight line touches it at one moment and is just as steep there. Slide through the ride. When is the line steepest, and when is it flat?"],
      demo: { plot: "tramtrip" },
      saw: "The line is flat at the two stops, where the tram stands still. It is steepest from 20 to 40 seconds, when the tram goes a steady 16 m/s and the curve is itself a straight line. The steepness of a position graph is the speed." },
    { kind: "work", title: "How can steepness be a speed?", body: ["Speed is distance divided by time: how many meters for each second. Take it from the list, and then see where it is on the graph."], sketch: {
      kind: "curves", x: [0, 62], y: [0, 700], names: ["seconds", "meters"], curves: [{ of: TRAM, to: 60, name: "ride", tone: "blue" }], ticks: { x: [[10, "10"], [20, "20"], [30, "30"], [40, "40"]], y: [[160, "160"], [320, "320"], [480, "480"]] },
      also: [
        { line: [[10, 0], [10, 40]], tone: "purple", weight: "thick", name: "start" }, { text: "40", at: [6.5, 84], tone: "purple", name: "start" }, { line: [[0, 0], [10, 0]], tone: "gold", weight: "thick", name: "start" },
        { line: [[20, 160], [30, 320]], tone: "orange", weight: "thick", name: "steady 1" }, { line: [[30, 320], [40, 480]], tone: "orange", weight: "thick", name: "steady 2" },
        { line: [[20, 160], [30, 160]], tone: "gold", weight: "thick", label: "10", side: "below", name: "triangle" }, { line: [[30, 160], [30, 320]], tone: "purple", weight: "thick", label: "160", side: "right", name: "triangle" },
        ...([[10, 40], [20, 160], [30, 320], [40, 480]] as [number, number][]).map((dot): Part => ({ dot, tone: "blue", name: "ride" })),
      ],
    }, lines: [
      { do: "First 10 seconds: 40 / 10 = 4 m/s", why: "The door went from 0 to 40 m. This is the average over those 10 seconds. The tram stood still at first and was faster than that at the end.", point: ["+start", "tick 10"] },
      { do: "From 20 s to 30 s: (320 − 160) / 10 = 16 m/s", why: "What counts is how far it went in this time, so take the difference of the two positions. The 320 alone only says how far it is from the first stop.", point: ["+steady 1", "tick 20", "tick 30", "tick 160", "tick 320"] },
      { do: "From 30 s to 40 s: (480 − 320) / 10 = 16 m/s", why: "The same distance in the same time. This is steady speed, and that stretch of the curve is straight.", point: ["+steady 2", "tick 30", "tick 40", "tick 320", "tick 480"] },
      { do: "On the graph: 160 up for 10 to the right", why: "That is the same division, drawn. How steep a line is means how far it goes up, divided by how far it goes to the right. In the first 10 seconds the curve climbs only 40 for the same 10 to the right, so there it is flatter.", ask: "Where on the graph do you see the 160 and the 10?", point: ["steady 1", "+triangle", "start"] },
    ], end: "Up is meters and to the right is seconds, so up divided by right is meters for each second. That is why the steepness of a position graph is the speed." },
    { kind: "ask", question: "On a graph of position against time, one stretch is perfectly level. What was the thing doing?", answer: 0, options: [
      { text: "Standing still", why: "Right. Time passes, but the position stays the same." },
      { text: "Moving at a steady speed", why: "Steady speed gives a straight line that slants, because the position keeps changing by the same amount." },
      { text: "Moving along level ground", why: "This is a graph, not a picture of the track. Up on the page means farther from the start, not higher." },
    ] },
    { kind: "read", title: "The runner who cannot catch the tortoise", body: [
      "Speed looks easy: distance divided by time. But the Greeks found real trouble here. Zeno of Elea told it as a race. A runner chases a tortoise that has a head start. By the time he reaches the place where it was, it has crawled on a little. When he gets there, it has moved on again. This happens over and over without end. So he never catches it?",
      "We know that he does. But where is the mistake? Try to say it before you go on.",
    ] },
    { kind: "work", title: "Add up all the stages", body: ["Put in numbers. The runner does 10 m/s, the tortoise 1 m/s, with a head start of 90 m. Each row of the sketch shows the track at one moment. The runner is the orange dot, the tortoise the green one."], sketch: {
      kind: "free", shows: "The same track of 100 meters at four moments, one below the other. At the start the runner is 90 m behind the tortoise. After 9 seconds he is 9 m behind, after 9.9 seconds 0.9 m, and after 10 seconds both are at the same place",
      parts: ([["0 s", 0, 9], ["9 s", 9, 9.9], ["9.9 s", 9.9, 9.99], ["10 s", 10, 10]] as [string, number, number][]).flatMap(([time, runner, tortoise], i): Part[] => {
        const y = -1.5 * i, name = `row ${i + 1}`;
        return [
          { line: [[0, y], [10.4, y]], tone: "quiet", weight: "thin", name }, { text: time, at: [-1.1, y], name }, { dot: [tortoise, y - 0.2], tone: "green", size: 1.3, name }, { dot: [runner, y + 0.2], tone: "orange", size: 1.3, name },
          ...(i < 2 ? [{ span: [[runner, y + 0.6], [tortoise, y + 0.6]], label: i ? "9 m" : "90 m", side: i ? "left" : "above", name } as Part] : i === 2 ? [{ text: "0.9 m", at: [8.75, y + 0.42], name } as Part] : []),
        ];
      }),
    }, lines: [
      { do: "First stage: 90 / 10 = 9 seconds", why: "This is the time he needs to reach the place where the tortoise was at the start. Time is distance divided by speed.", point: ["row 1"] },
      { do: "New gap: 9 × 1 = 9 m", why: "In those 9 seconds the tortoise crawled on, 1 m in each. So the gap is ten times smaller than before.", point: ["row 1", "+row 2"] },
      { do: "The next stages: 0.9, then 0.09, then 0.009 seconds", why: "He runs the 9 m in 0.9 seconds, and the tortoise is 0.9 m farther. Every stage is ten times shorter than the last one. There are endlessly many stages.", ask: "How long does he need for a gap of 9 m?", point: ["row 2", "+row 3"] },
      { do: "9 + 0.9 + 0.09 + 0.009 + … = 9.999…", why: "But look at the total time. Each new stage only writes one more 9 at the end." },
      { do: "9.999… is 10 seconds and no more", why: "Name any time below 10, however close, and after enough stages the sum has passed it. But it never passes 10." },
      { do: "At 10 seconds: runner 10 × 10 = 100 m, tortoise 90 + 10 = 100 m", why: "A check without any stages. At 10 seconds the runner has done 100 m, the tortoise is at 90 + 10, and he has caught it.", point: ["+row 4"] },
    ], end: "The mistake is to think that endlessly many steps must take endless time. If the steps shrink fast enough, they add up to something finite. Keep this in mind. We are about to use smaller and smaller pieces ourselves." },
    { kind: "read", title: "How fast, right now?", body: [
      "A gust tears the umbrella out of your hand. The weather station puts it at 90 kilometers an hour. An hour has 3,600 seconds, so that is 90,000 / 3,600 = 25 meters in each second. But the gust lasted three seconds, and the air in it moved about 75 meters. So what is there 90 kilometers of?",
      "Nothing. You might answer: air that blew at this rate for a whole hour would go 90 kilometers. True, but it only moves the puzzle. What is “this rate”, and how do we find it from what happens now, with no hour to wait for?",
    ] },
    { kind: "read", title: "A short distance in a short time", body: [
      "So take a very short moment and a very short distance, and divide the one by the other. The shorter the moment, the less time there is for the speed to change during it, and the better the answer. Speed right now is what this division settles toward as the moment shrinks.",
      "It is not zero divided by zero. That would tell us nothing, because in a time of zero everything moves a distance of zero, the snail and the rocket alike. We never go all the way to zero. We watch where the answer is heading, as we did with 9.9, 9.99 and 9.999.",
    ] },
    { kind: "try", title: "Shrink the moment", body: ["A dropped stone falls 4.9 meters in the first second, and by Galileo's rule 4.9 t² meters in t seconds. How fast is it going at exactly 2 seconds? One line goes through the stone's position at 2 seconds and its position a little later. Bring the two moments together and watch the division."],
      demo: { plot: "chord" },
      saw: "With 1 second between them you get 24.5 m/s, with 0.1 second 20.09 m/s and with 0.01 second 19.65 m/s. The distance and the time both shrink toward nothing, but their ratio settles at 19.6 m/s. The line becomes the one that just touches the curve." },
    { kind: "work", title: "The same with a pencil", body: ["The stone has fallen 4.9 t² meters after t seconds. We want its speed at exactly 2 seconds. So we compare its place at 2 seconds with its place a little later, and then make that extra time shorter."], lines: [
      { do: "At 2 s: 4.9 × 2² = 19.6 m", why: "Put 2 in the place of t. First the square, 4, then times 4.9." },
      { do: "At 3 s: 4.9 × 3² = 44.1 m", why: "One whole second later." },
      { do: "(44.1 − 19.6) / 1 = 24.5 m/s", why: "It fell 24.5 m in that second. This is an average over the whole second, and the stone gets faster all the time. So it is too large for the speed right at 2 seconds." },
      { do: "At 2.1 s: 21.609 m, and 2.009 / 0.1 = 20.09 m/s", why: "A shorter moment. 2.1² is 4.41, and times 4.9 that is 21.609. So it fell 2.009 m in a tenth of a second.", ask: "We now take only 0.1 seconds. Will the answer be larger or smaller than 24.5?" },
      { do: "At 2.01 s: 19.79649 m, and 0.19649 / 0.01 = 19.649 m/s", why: "Shorter again. Both numbers in the division are now small, but the answer is not." },
      { do: "24.5, 20.09, 19.649, 19.6049, …", why: "The last one is for a thousandth of a second. The answers come down more and more slowly, and they are heading for 19.6." },
    ], end: "On the graph each of these answers is the steepness of a line through two points of the curve. The closer the points, the more the line looks like the one that just touches the curve. Its steepness is the speed at that moment." },
    { kind: "read", title: "Get it exactly, with a little algebra", body: [
      "We need not squint at a graph, and we need not try smaller and smaller numbers for ever. Do the same division once more, but with letters in the place of 2 and 0.1. Then one calculation answers for every moment and for every small time.",
      "Write Δ, delta, for “a small change in”. Δt is a small extra time. If s is the distance fallen so far, Δs is the small extra distance added in that time. Each of them is one number with a name of two letters, and not Δ times something. In the sketch they are the blue and the purple side of the small triangle on the curve. In the last step t was 2, Δt was 0.1, and Δs was 2.009.",
    ], sketch: { kind: "curves", after: 2, x: [0, 3.5], y: [0, 56], names: ["time", "distance fallen"], curves: [{ of: "4.9 x^2" }], ticks: { x: [[2, "t"]] }, slope: { at: 2, run: 1, labels: ["Δt", "Δs"] }, rough: "Δt is drawn for a whole second, so that you can see it." } },
    { kind: "work", title: "The stone at any moment", body: ["At time t the stone has fallen 4.9 t². At time t + Δt it has fallen 4.9 (t + Δt)². How far did it fall in between, and how much is that for each second?"], sketch: {
      kind: "free", shows: "A square with the side t. A strip as long as t and as wide as Δt lies along its right side, another one along its top, and a small square sits in the corner between them. Together they make a square with the side t + Δt",
      rough: "Not to scale. A real Δt is tiny beside t.",
      parts: [
        { line: [[0, 0], [4, 0], [4, 4], [0, 4]], closed: true, fill: true, tone: "gold", label: "t²", name: "old" }, { line: [[0, 0], [4, 0]], weight: "none", label: "t", side: "below", name: "old" }, { text: "t", at: [-0.3, 2], name: "old" },
        { line: [[4, 0], [5, 0], [5, 4], [4, 4]], closed: true, fill: true, tone: "blue", label: "t Δt", name: "strips" }, { line: [[0, 4], [4, 4], [4, 5], [0, 5]], closed: true, fill: true, tone: "blue", label: "t Δt", name: "strips" },
        { line: [[4, 0], [5, 0]], weight: "none", label: "Δt", side: "below", name: "strips" }, { text: "Δt", at: [-0.42, 4.5], name: "strips" },
        { line: [[4, 4], [5, 4], [5, 5], [4, 5]], closed: true, fill: true, tone: "purple", name: "corner" }, { text: "(Δt)²", at: [5.75, 4.6], tone: "purple", name: "corner" },
      ],
    }, lines: [
      { do: "(t + Δt)² = t² + 2 t Δt + (Δt)²", why: "The bracket times itself. t times t, then t times Δt two times, once from each bracket, and last Δt times Δt. In the sketch these are the areas of the old square, the two strips and the corner.", point: ["old", "+strips", "+corner"] },
      { do: "4.9 (t + Δt)² = 4.9 t² + 9.8 t Δt + 4.9 (Δt)²", why: "Multiply every piece by 4.9. The 9.8 is 2 × 4.9." },
      { do: "Δs = 9.8 t Δt + 4.9 (Δt)²", why: "Take away the 4.9 t² that it had already fallen, and Δs is what remains: 4.9 times the two strips and the corner.", point: ["strips", "corner"] },
      { do: "Δs / Δt = 9.8 t + 4.9 Δt", why: "Now divide by Δt. The first piece had one Δt, and it is gone. The second piece had two, and one of them stays.", ask: "Each piece holds a Δt. What is left of it when we divide by Δt?" },
      { do: "v = 9.8 t", why: "As Δt shrinks, the last piece fades away and the first one stays, because there is no Δt in it. That piece is the corner of the sketch, and the strips stay. With Δt = 0.1 the last piece is 0.49, with 0.01 it is 0.049, and with 0.001 only 0.0049.", point: ["strips"] },
      { do: "At t = 2: 9.8 × 2 = 19.6 m/s", why: "Try t = 2: it gives 19.6 m/s, which is what the graph was settling to. With the piece that fades, 19.6 + 0.49, you get the 20.09 that we found for a tenth of a second." },
    ], end: "So the speed after t seconds is v = 9.8 t. The stone gains 9.8 m/s in every second." },
    { kind: "read", title: "A sign for the settled ratio", body: [
      "This settled ratio has its own sign, ds/dt. In words: how fast s changes, for each bit of time. It is called the derivative of s, and finding it is called differentiating.",
      "Δs / Δt is a real division of two small numbers. ds/dt is the number it settles to. The d is not a number that you could cancel. It marks a change that has been shrunk as far as you like.",
      "So for the stone we write: if s = 4.9 t², then ds/dt = 9.8 t. On the graph of s, ds/dt is how steep the curve is at the moment t.",
    ] },
    { kind: "number", question: "How fast is the falling stone going after 3 seconds?", answer: 29.4, unit: "m/s", hint: "Use v = 9.8 t.", why: "9.8 × 3 = 29.4 m/s. Dividing the whole fall, 44.1 m, by 3 s gives only 14.7 m/s. That is the average since it was let go, not the speed at that moment." },
    { kind: "read", title: "Rules that save work", body: [
      "You could do that algebra for any formula, but a few results are worth keeping. Here c and n are fixed numbers.",
      "If s = c, a fixed number, then ds/dt = 0. It does not move, so a moment later it is still in the same place.",
      "If s = c t, then ds/dt = c. Steady speed. In the extra time Δt it goes c Δt farther. Divide by Δt, and c is left.",
      "If s = c t², then ds/dt = 2 c t. This is the falling stone. There c was 4.9, and 2 c was 9.8.",
      "If s = c tⁿ, then ds/dt = n c tⁿ⁻¹. In words: bring the power down in front and lower the power by one. On the stone it works: the 2 comes down in front, and t² becomes t. In a few steps we will see why it works for higher powers too.",
      "If s = c u, where u is itself something that changes, then ds/dt = c du/dt. A fixed number in front stays there. If s is always 3 times as large as u, then every change of s is 3 times as large too.",
      "If s is a sum of pieces, differentiate each piece and add the results. Think of walking forward in a moving train. In each second the train takes you some meters on, and your feet add some more.",
    ] },
    { kind: "work", title: "Work one through: three pieces", body: ["Something moves along a line, and its position is s = 4 t³ + 3 t + 7, in meters. How fast is it going after 1 second?"], lines: [
      { do: "4 t³ gives 3 × 4 t² = 12 t²", why: "The power rule. The 3 comes down in front, and t³ becomes t². The 4 was in front already and stays there." },
      { do: "3 t gives 3", why: "This piece is a steady 3 m/s." },
      { do: "7 gives nothing", why: "A fixed number does not change. It only says that the thing started 7 m along the line.", ask: "What does the 7 do to the speed?" },
      { do: "v = 12 t² + 3", why: "s is a sum, so add the results." },
      { do: "At t = 1: 12 × 1 + 3 = 15 m/s", why: "Put in the time last. If you put t = 1 into s first, you get 14, and a single number no longer shows how fast anything changes." },
    ], end: "Always in this order: first differentiate, then put in the moment." },
    { kind: "number", question: "A model rocket's height is s = 2 t³ + 5 t, in meters, during its first seconds. How fast is it rising at t = 2 seconds?", answer: 29, unit: "m/s", hint: "t³ gives 3 t², so 2 t³ gives 6 t². And 5 t gives 5.", why: "v = 6 t² + 5 = 6 × 4 + 5 = 29 m/s." },
    { kind: "work", title: "Why the power comes down", body: [
      "Why does the 3 of t³ come down in front? Do with t³ what we did with the stone. A moment later it is (t + Δt)³, which means three brackets multiplied together, each holding t + Δt. How much larger is that than t³?",
      "To multiply out, pick one piece from every bracket and multiply the three pieces. Do this in all possible ways, and add up everything you get. It has a picture too: t³ is the volume of a cube with the side t.",
    ], sketch: {
      kind: "free", shows: "A cube with the side t. Three slabs, each as large as one side of the cube and as thick as Δt, are about to be laid on its top, its front and its right side", view: { turn: 32, lift: 24 }, rough: "Not to scale. A real Δt is tiny beside t.",
      parts: [
        ...box([0, 0, 0], [3, 3, 3], { tone: "gold", name: "cube", label: "t³" }), ...box([4.1, 0, 0], [0.5, 3, 3], { tone: "blue", name: "slabs" }), ...box([0, 0, 4.1], [3, 3, 0.5], { tone: "blue", name: "slabs" }), ...box([0, -4, 0], [3, 0.5, 3], { tone: "blue", name: "slabs", label: "t² Δt" }),
      ],
    }, lines: [
      { do: "t from every bracket: t³", why: "Pick t each time and you get t³, which is what you had.", point: ["cube"] },
      { do: "Δt from one bracket: 3 t² Δt", why: "Pick Δt once and t twice, and you get t² Δt. There are 3 ways to do that, since the Δt can come from any of the three brackets. On the cube they are three slabs, one on each of three sides. (They are drawn a little away from it, so that you can see it.)", ask: "In how many ways can you pick one Δt and two t's?", point: ["cube", "+slabs"] },
      { do: "Δt from two or three brackets: 3 t (Δt)² + (Δt)³", why: "All other pieces hold Δt at least twice." },
      { do: "Δs = 3 t² Δt + 3 t (Δt)² + (Δt)³", why: "The change is everything except the t³ that was there before." },
      { do: "Δs / Δt = 3 t² + 3 t Δt + (Δt)²", why: "Divide by Δt. The first part gives 3 t². The others still hold a Δt, and fade away. With t = 1 and Δt = 0.01 this is 3 + 0.03 + 0.0001." },
      { do: "ds/dt = 3 t²", why: "Only the first part is left when Δt has shrunk as far as you like.", point: ["slabs"] },
    ], end: "With n brackets there are n ways to pick the one Δt, and the n − 1 brackets left over each give a t. That is the whole rule. (It also holds for powers that are not whole numbers. We check one of them, the square root, in a moment. All the others follow from one short trick, a little later in this lesson.)" },
    { kind: "read", title: "When both factors change", body: [
      "One more case comes up often: a product of two things that both change, s = x y. Think of a rectangle with sides x and y. Its area is s. When both sides grow a little, how much area does it gain?",
      "When the side y grows by Δy, a thin strip is laid along the side x, on top in the sketch. It is as long as x and as wide as Δy, so its area is x Δy. When x grows by Δx, that gives a thin strip y Δx along the side y, on the right. And where the two meet there is a little corner, Δx Δy. So all the area it gains is:",
      "Δs = x Δy + y Δx + Δx Δy",
      "The corner is tiny times tiny. Say x is 5, y is 4, and both grow by 0.01. Then the strips are 0.05 and 0.04, and the corner is only 0.0001. Now divide by Δt and let it shrink. Δy / Δt becomes dy/dt, and Δx / Δt becomes dx/dt. The corner had two tiny factors. One of them is still there after dividing, so it fades:",
      "ds/dt = x dy/dt + y dx/dt",
      "In words: let each factor change while the other stands still, and add the two results. Test it on t³, which is t times t². It gives t × 2 t + t² × 1, and that is 3 t², as before.",
    ], sketch: {
      kind: "free", after: 2, shows: "A rectangle, x wide and y high. A thin strip lies on top of it, as long as x and as wide as Δy. Another lies along its right side, as long as y and as wide as Δx. Where the two meet there is a little corner", rough: "The strips are drawn much too wide.",
      parts: [
        { line: [[0, 0], [5, 0], [5, 4], [0, 4]], closed: true, fill: true, tone: "gold", label: "s = x y" }, { line: [[0, 0], [5, 0]], weight: "none", label: "x", side: "below" }, { text: "y", at: [-0.3, 2] },
        { line: [[0, 4], [5, 4], [5, 4.8], [0, 4.8]], closed: true, fill: true, tone: "blue", label: "x Δy" }, { line: [[5, 0], [6.35, 0], [6.35, 4], [5, 4]], closed: true, fill: true, tone: "blue", label: "y Δx" }, { line: [[5, 4], [6.35, 4], [6.35, 4.8], [5, 4.8]], closed: true, fill: true, tone: "purple", name: "corner" },
        { line: [[5, 0], [6.35, 0]], weight: "none", label: "Δx", side: "below" }, { text: "Δy", at: [-0.45, 4.4] }, { text: "corner", at: [7.2, 4.4], tone: "purple", name: "corner" },
      ],
    } },
    { kind: "work", title: "How fast does a square root grow?", body: ["Now something new, the square root, s = √t. We cannot multiply out a root. But we know what a root does when it is multiplied by itself, and we have a rule for products."], lines: [
      { do: "s × s = t", why: "That is what a square root is. The two sides are equal at every moment, so they also change at the same rate." },
      { do: "Left side: s ds/dt + s ds/dt", why: "This is the rule for products, with s in the place of both x and y." },
      { do: "Right side: 1", why: "t itself grows by 1 second in every second." },
      { do: "s ds/dt = ½", why: "The left side is the same thing twice, and together they make 1. So each is a half." },
      { do: "ds/dt = 1 / (2√t)", why: "Divide by s, and write √t for s again." },
    ], end: "The power rule with n = ½ says the same. A root is the power ½, because two of them multiplied together give t. So put ½ in front, and lower the power to −½, which means one divided by the root. Check it at t = 4: the rule gives 1 / (2 × 2) = 0.25. And √4.01 is 2.0025, so in a step of 0.01 the root gained 0.0025. That is 0.25 for each unit of time." },
    { kind: "read", title: "A shortcut for products", body: [
      "The rule for products has a second form that is often quicker. Go back to the rectangle, s = x y. Say x grows by 2% each second and y by 3% each second. How fast does the area grow? Nobody has told us how large the rectangle is. Do we need to know?",
      "First put “x grows by 2% each second” into letters. dx/dt is how much x gains each second. Divide it by x, and you have the gain as a share of what is there. If x is 50 m and gains 1 m each second, the share is 1/50 = 0.02, or 2%. So 1/x × dx/dt is the share by which x grows, and for the area we want 1/s × ds/dt.",
    ] },
    { kind: "work", title: "Shares add up", body: ["We know that x grows by 2% and y by 3% each second. We want the share for s = x y."], lines: [
      { do: "ds/dt = x dy/dt + y dx/dt", why: "This is the rule for products that we found with the strips." },
      { do: "1/s × ds/dt = (x dy/dt + y dx/dt) / (x y)", why: "Divide the left side by s and the right side by x y, which is the same thing." },
      { do: "1/s × ds/dt = 1/x × dx/dt + 1/y × dy/dt", why: "In the first piece x cancels, in the second y does.", ask: "Look at the two pieces in the bracket. What cancels in each?" },
      { do: "2% + 3% = 5%", why: "So the area grows by 5% each second. You need not know how large it is." },
    ], end: "In words: the change of a thing as a share of itself is the sum of the shares of its factors. This is the rate at one moment. After a whole second you would find 1.02 × 1.03 = 1.0506, a trace more than 5%. That trace is the corner of the rectangle again, and it fades when the moment is short." },
    { kind: "read", title: "Powers, and dividing", body: [
      "With three factors there are three shares to add. With x² the factor x is there twice, so its share counts twice. With xⁿ it counts n times.",
      "Try it on something real. A car's energy of movement is ½ m v². If its speed grows by 1% each second, the energy grows by 2% each second, because v is there twice. The ½ and the m are fixed, so their shares are zero.",
      "And a factor that we divide by? If s = x / y, then x is s times y. Now x is a product, so the share of x is the sum of the other two: the share of s plus the share of y. Take away the share of y on both sides. Then the share of s is the share of x minus the share of y. So a factor that you divide by counts with a minus sign. When y grows, s shrinks.",
      "That is enough for any formula made by multiplying, dividing and taking powers. For s = x² / y, for example, x counts twice, and y once with a minus:",
      "ds/dt = s × (2/x × dx/dt − 1/y × dy/dt)",
      "The bracket is the share by which s grows. Multiply it by s, and you have the rate itself.",
    ] },
    { kind: "number", question: "You blow up a round balloon, and at this moment its radius r is growing by 2% each second. The volume is (4/3) π r³. By how many percent each second is the volume growing?", answer: 6, unit: "% per second", hint: "r³ is r × r × r. Each factor adds its own share. The 4/3 and the π are fixed.", why: "2% + 2% + 2% = 6% each second. If you got 8%, you multiplied the shares by each other. They add." },
    { kind: "read", title: "Going deeper: any power at all", body: [
      "Shares settle a question we left open. Does the power rule also hold for a power such as 3/2, or −2? We need both. Kepler's T² = a³, where a is the size of the orbit, says that T is a^(3/2). And the pull of the Sun goes as 1/r².",
      "Take the fractions first. What does the power 3/2 mean? t^(3/2) is the number whose square is t³. Take t = 4. Then t³ is 64, and the number whose square is 64 is 8. So 4^(3/2) is 8.",
    ] },
    { kind: "work", title: "Going deeper: a fraction as a power", body: ["Take any fraction p/q, and let s = t^(p/q). That is the number which, multiplied by itself q times, gives t multiplied by itself p times. How fast does s grow?"], lines: [
      { do: "s^q = t^p", why: "This is what the power p/q means, and s^q is short for s multiplied by itself q times. With 3/2 it says s × s = t × t × t. So s^q and t^p are always equal, and then their shares are equal too." },
      { do: "Share of the left side: q × 1/s × ds/dt", why: "On one side the factor s is there q times, so its share counts q times." },
      { do: "Share of the right side: p × 1/t", why: "On the other the factor t is there p times. The share of t is 1/t, since t grows at the rate 1." },
      { do: "q × 1/s × ds/dt = p × 1/t", why: "Set the two shares equal." },
      { do: "ds/dt = (p/q) × s / t", why: "Solve for the rate: divide both sides by q, and multiply both by s." },
      { do: "ds/dt = (p/q) t^(p/q − 1)", why: "s is t to the power p/q. Dividing by t takes one t away, so the power is lower by one.", ask: "s is a power of t. What does s / t look like as a power of t?" },
    ], end: "This is the old rule, with n = p/q." },
    { kind: "read", title: "Going deeper: what a minus in the power means", body: [
      "And a power below zero, such as t⁻²? Look at the row t³, t², t. From each to the next we divide by t, and the power goes down by one: 3, 2, 1. Go on in the same way. Divide t by t, and you get 1, with the power 0. Divide again, and you get 1 / t with the power −1, and then 1 / t² with the power −2.",
      "So t⁻² is 1 / t². The minus means “divide by”.",
    ] },
    { kind: "work", title: "Going deeper: a power below zero", body: ["How fast does s = 1 / tⁿ change? The trick is the same as before: find a product that is easy."], lines: [
      { do: "s × tⁿ = 1", why: "Here s times tⁿ is always 1." },
      { do: "1/s × ds/dt + n/t = 0", why: "On the left the shares of the factors add: that of s, and n times the 1/t that belongs to t. On the right is a thing that never changes, and it has the share zero." },
      { do: "ds/dt = −n s / t", why: "Take n/t away on both sides and multiply by s. The minus sign says that s shrinks while t grows." },
      { do: "ds/dt = −n t^(−n − 1)", why: "s is t to the power −n, and dividing by t lowers the power by one more. So the power, −n, stands in front and has gone down by one: the old rule holds again." },
    ], end: "What about a power like √2, which is no fraction? Fractions come as close to it as you like, and the rule holds for every one of them. That is the idea of the proof, though a careful one says more about “as close as you like”." },
    { kind: "read", title: "Going deeper: what a power tells you", body: [
      "Check it with numbers. At t = 4, t^(3/2) is 8, and the rule says that it grows at the rate 3/2 × √4 = 3. At t = 4.01 it is 8.0300. It gained 0.0300 in 0.01, and that is 3.",
      "What does it mean? The power itself is the exchange rate between shares. If t grows by 1%, then t² grows by 2% and t^(3/2) by 1.5%.",
      "The pull of the Sun goes as 1/r², which is r⁻². So 1% farther out it is 2% weaker, and you need no other numbers to say so. Check: 1 / 1.01² is 0.980.",
    ] },
    { kind: "read", title: "Kepler's rule in shares", body: [
      "Shares are at their best when you know a pattern but not the sizes. Take Kepler's T² = a³ from the last lesson, where T is the time for one trip and a the size of the orbit.",
      "The two sides are always equal, so their shares are equal too. On the left T is there twice, on the right a is there three times. So 2 times the share of T is 3 times the share of a. Divide by 2: the share of T is 3/2 of the share of a. An orbit that is 1% larger takes 1.5% longer.",
      "That is why one also writes T = a^(3/2) and says: the time goes as a to the power 3/2. The power tells how often the share counts, and it need not be a whole number.",
    ] },
    { kind: "number", question: "Thin air drags on a low satellite, and its orbit shrinks by 0.2% each day. By Kepler's third pattern the time for one trip goes as a^(3/2), where a is the size of the orbit. By how many percent does that time shrink each day?", answer: 0.3, unit: "% per day", hint: "The power tells how often the share of a counts.", why: "3/2 × 0.2% = 0.3% each day. So the satellite comes around a little sooner each day. People who track satellites use this to see how fast one is sinking." },
    { kind: "read", title: "Backwards: from speed to distance", body: [
      "Suppose the windows of the tram are blacked out and you see only the speedometer. Can you tell how far you have gone?",
      "Yes. In one second at 6 m/s you go 6 m. If the speed changes, cut the trip into short moments. In each moment the speed hardly changes, so the distance is nearly v Δt, speed times the short time. Add them all up.",
      "Why only nearly? Because the speed does change a little, even in a short moment. But in a shorter moment it changes less. Make the moments shorter, and the sum settles on the true distance:",
      "s = ∫ v dt",
      "The stretched S stands for “sum”, and v dt is speed times a very short time. In words: add up speed times time over all the tiny moments. This is called an integral.",
    ] },
    { kind: "read", title: "Distance as an area", body: [
      "The sum has a picture. Draw a graph of speed against time. First a steady 6 m/s for 10 seconds: the graph is a level line at the height 6, on the left in the sketch. Below it lies a rectangle, 6 tall and 10 wide, with the area 60. And 6 m/s for 10 s is 60 m. The area is the distance.",
      "If the speed changes, the line is a curve, as on the right. On a graph of speed against time, each v Δt is a thin strip, v tall and Δt wide, like the orange one. All the strips together fill the space below the curve. So the distance is the area under the speed curve.",
      "Should an area not come out in square meters? Not on this graph. Up the side are meters per second, along the bottom are seconds, and the one times the other is meters.",
    ], sketch: {
      kind: "pair", after: 2, names: ["Steady speed", "Changing speed"],
      left: { kind: "curves", x: [0, 12.5], y: [0, 9.5], names: ["", "speed"], curves: [{ of: "6", to: 10 }], area: { from: 0, to: 10, label: "60 m" }, ticks: { x: [[10, "10 s"]], y: [[6, "6"]] } },
      right: { kind: "curves", x: [0, 12.5], y: [0, 9.5], names: ["time", "speed"], curves: [{ of: "1.5 + 1.35 x - 0.075 x^2", to: 10.8 }], area: { from: 0, to: 10, strips: 10, strip: 5, label: "v Δt" } },
    } },
    { kind: "read", title: "Why one undoes the other", body: [
      "Differentiating goes from distance to speed. Integrating goes back. Why does one undo the other?",
      "Begin with the area so far. Let a little more time Δt go by. The area gains one more strip, v Δt, the orange one in the sketch. Divide by Δt to see how fast the area grows, and the answer is v. So if you add up the speed and then ask how fast the sum grows, you have the speed again.",
      "Only one thing is lost on the way: the speedometer tells how far you have gone since you began to add, but not where you began.",
    ], sketch: {
      kind: "curves", after: 2, x: [0, 7], y: [0, 6.4], names: ["time", "speed"], curves: [{ of: "1 + 1.3 x - 0.09 x^2", tone: "blue" }], area: { from: 0, to: 4.4, label: "area\nso far" }, rough: "The new strip is drawn much too wide.",
      also: [
        { line: [[4.4, 0], [4.4, 4.978], [5, 5.25], [5, 0]], closed: true, fill: true, tone: "orange", name: "strip" }, { text: "v Δt", at: [5.5, 2.5], tone: "orange", name: "strip" },
        { span: [[4.4, 0], [5, 0]], away: -9, tone: "orange", label: "Δt", side: "below", name: "strip" },
      ],
    } },
    { kind: "try", title: "Add up the strips", body: ["This is the falling stone again, for 2 seconds. In each strip we pretend that the speed stays what it was at the start of the strip. How many strips do you need to come close to the real distance?"],
      demo: { plot: "speedstrips" },
      saw: "With 4 strips you get 14.7 m, with 20 strips 18.62 m and with 50 strips 19.21 m. We always come out short, because the stone speeds up during each strip. The missing bits are the little triangles above the steps, and they shrink away as the strips get thin. The sum heads for 19.6 m, the same as 4.9 × 2². So there are two ways to an integral: add up strips, or look for the formula whose derivative is the speed. Here it is 4.9 t², because that gives 9.8 t." },
    { kind: "work", title: "Going deeper: four strips by hand", body: ["Do the sum with 4 strips yourself. The stone falls for 2 seconds, so each strip is 0.5 s wide. In each strip we take the speed that the stone has at the start of it."], sketch: {
      kind: "curves", x: [0, 2.15], y: [0, 21], names: ["", "meters per second"], curves: [{ of: "9.8 x", to: 2, name: "speed", tone: "ink" }], ticks: { x: [[0.5, "0.5 s"], [1, "1 s"], [1.5, "1.5 s"], [2, "2 s"]] },
      also: [
        ...[0, 1, 2, 3].map((i): Part => ({ line: [[i / 2, 4.9 * i], [i / 2 + 0.5, 4.9 * i], [i / 2 + 0.5, 4.9 * i + 4.9]], closed: true, fill: true, weight: "thin", tone: "orange", name: "triangles" })),
        ...[1, 2, 3].map((i): Part => ({ line: [[i / 2, 0], [i / 2, 4.9 * i], [i / 2 + 0.5, 4.9 * i], [i / 2 + 0.5, 0]], closed: true, fill: true, weight: "thin", tone: "blue", name: "strips" })),
        ...["2.45", "4.9", "7.35"].map((text, i): Part => ({ text, at: [(i + 1.5) / 2, 2.45 * (i + 1)], tone: "blue", name: "distances" })),
        ...["4.9", "9.8", "14.7"].map((text, i): Part => ({ text, at: [(i + 1) / 2 - 0.13, 4.9 * (i + 1) + 1.1], name: "speeds" })),
      ],
    }, lines: [
      { do: "Speeds: 0, 4.9, 9.8 and 14.7 m/s", why: "This is v = 9.8 t at 0, 0.5, 1 and 1.5 seconds, where the strips begin. The first strip has no height at all.", point: ["+speeds", "speed"] },
      { do: "Distances: 0, 2.45, 4.9 and 7.35 m", why: "Each speed times 0.5 s, the width of a strip.", point: ["strips", "+distances"] },
      { do: "0 + 2.45 + 4.9 + 7.35 = 14.7 m", why: "This is what the graph said for 4 strips. The real distance is 19.6 m, so 4.9 m are missing." },
      { do: "Four triangles: 4 × ½ × 0.5 × 4.9 = 4.9 m", why: "This is the missing part. Above each strip a little triangle is left out, 0.5 wide and 4.9 tall, because the speed grows by 4.9 m/s during the strip.", ask: "Where on the graph is the missing part?", point: ["+triangles"] },
      { do: "8 strips: 2.45 m missing. 50 strips: 0.39 m missing", why: "With twice as many strips there are twice as many triangles, but each is half as wide and half as tall. A quarter each, twice as many: half as much is missing." },
    ], end: "So you can make the missing part as small as you like, and the sum heads for 19.6 m. The other way is shorter. Which formula has the derivative 9.8 t? It is 4.9 t², and at 2 seconds that is 4.9 × 4 = 19.6 at once." },
    { kind: "number", question: "A car starts from rest. Its speed climbs evenly to 12 m/s in 6 seconds, and then it holds 12 m/s for 10 seconds more. How far has it gone?", answer: 156, unit: "m", hint: "Draw speed against time. Find the area of a triangle, 6 wide and 12 tall, and of a rectangle, 10 wide and 12 tall.", why: "½ × 6 × 12 = 36 m, and 10 × 12 = 120 m. Together 156 m." },
    { kind: "read", title: "Acceleration", body: [
      "Speed says how quickly the position changes. How quickly does the speed itself change? That is acceleration, a:",
      "a = dv/dt",
      "In words: the change in velocity divided by the short time it took. If a car goes from 0 to 20 m/s in 5 seconds, its velocity grows by 20 / 5 = 4 m/s every second. We say 4 meters per second, per second, and write 4 m/s².",
      "The two “per second” do different jobs. The first belongs to the speed: so many meters in each second. The second says how often that much speed is added: in each second again. So after 1 second the car does 4 m/s, after 2 seconds 8 m/s, and after 3 seconds 12 m/s.",
    ] },
    { kind: "read", title: "Three ways to accelerate", body: [
      "Velocity means speed together with its direction. So slowing down is acceleration too, and so is turning at a steady speed, because the direction of the velocity changes. (For a circle, the lesson on gravity found how large it is: v²/r.)",
      "In everyday talk only the gas pedal accelerates a car. In physics the brake does it as well, and so does the steering wheel. In the sketch the blue arrows show how the car moves, and the orange ones which way its velocity changes. You feel all three in the same way: the seat pushes your back, the belt holds your chest, or the door presses on your side.",
    ], sketch: {
      kind: "free", after: 2, shows: "Three cars seen from above, all moving to the right. With the gas pedal the acceleration points forward. With the brake it points backward. With the steering wheel turned to the left it points to the left side, square to the motion",
      parts: ([["gas pedal", 4.6, 1.5, 0], ["brake", 2.3, -1.5, 0], ["steering wheel", 0, 0, 1.25]] as [string, number, number, number][]).flatMap(([text, y, forward, left]): Part[] => [
        { thing: "car-above", at: [0, y], size: 0.8, tone: "green" }, { arrow: [[1, y], [3.4, y]], tone: "blue", name: "velocity" }, { text, at: [5.2, y], name: text },
        { arrow: left ? [[0, y], [0, y + left]] : [[0, y - 0.65], [forward, y - 0.65]], weight: "thick", tone: "orange", name: "acceleration" },
      ]),
    } },
    { kind: "read", title: "Differentiate twice", body: [
      "The falling stone has v = 9.8 t, so a = 9.8 m/s², always the same. This is the rule for c t: the rate is c. On Earth anything dropped speeds up by about 9.8 m/s every second, if air does not matter. This number is called g.",
      "Notice that we differentiated twice: from distance to speed, and from speed to acceleration. First 4.9 t² gave 9.8 t, and then 9.8 t gave 9.8. The short way to write that is a = d²s/dt².",
      "Read it as “take d/dt of s, and then once more”. The small twos count how often, so there are two d's above and two dt's below. No distance is squared here.",
    ] },
    { kind: "number", question: "A bike goes from 2 m/s to 8 m/s in 3 seconds. What is its acceleration, if it is steady?", answer: 2, unit: "m/s²", hint: "Divide the change in velocity by the time.", why: "(8 − 2) / 3 = 2 m/s². It gains 2 m/s every second." },
    { kind: "try", title: "Read the dots", body: ["Dots mark the cart's position every second. Start with zero acceleration, then turn it up. Then try an acceleration below zero."],
      demo: { module: "motion", params: { velocity: 4, acceleration: 0, time: 5 }, sliders: ["velocity", "acceleration"] },
      saw: "At steady speed the dots are evenly spaced. With acceleration the gaps grow, because the cart covers more ground each second. With an acceleration below zero the cart slows down, and if there is time it stops and comes back. A minus sign means a direction, here to the left." },
    { kind: "ask", question: "The gaps between the dots get smaller and smaller. What is the cart doing?", answer: 1, options: [
      { text: "Moving backwards", why: "It could later, but shrinking gaps only mean that it covers less ground each second." },
      { text: "Slowing down", why: "Right. It covers less distance in each second. Its acceleration points against its motion." },
      { text: "Speeding up", why: "Then the gaps would grow." },
    ] },
    { kind: "work", title: "Steady acceleration, start to finish", body: ["Many motions have an acceleration that does not change. Then we can write down everything. A thing starts with velocity v₀ (say “v nought”, the velocity at time zero) and gains a every second. How fast is it after t seconds, and how far has it gone?", "Beside the letters we carry an example along: it starts at 3 m/s, gains 2 m/s every second, and goes on for 4 seconds. The sketch shows its speed."], sketch: {
      kind: "curves", x: [0, 4.6], y: [0, 12.6], names: ["", "speed"], curves: [{ of: "3 + 2 x", to: 4, name: "line" }], ticks: { x: [[2, "2 s"], [4, "4 s"]], y: [[3, "3"]] },
      also: [
        { line: [[0, 3], [2, 7], [0, 7]], closed: true, fill: true, weight: "none", tone: "purple", name: "average" }, { line: [[2, 7], [4, 11], [4, 7]], closed: true, fill: true, weight: "none", tone: "purple", name: "average" },
        { line: [[0, 7], [4, 7]], dash: true, tone: "purple", name: "average" }, { line: [[0, 3], [4, 11]], tone: "orange", weight: "thick", name: "line" }, { text: "average 7", at: [3.05, 5.9], tone: "purple", name: "average" },
        { dot: [0, 3], tone: "orange", name: "line" }, { dot: [4, 11], tone: "orange", size: 1.4, label: "11", side: "right", name: "end" },
      ],
    }, lines: [
      { do: "v = v₀ + a t", why: "It had v₀ at the start, and it gains a in each of the t seconds. In the example: 3 + 2 × 4 = 11 m/s.", point: ["line", "+end"] },
      { do: "Average velocity: v₀ + ½ a t", why: "The velocity climbs evenly from v₀ to v₀ + a t, so its average is halfway. For every moment in the first half when it is too slow, there is one in the second half when it is too fast by just as much: the two colored triangles are equally large. In the example: 7 m/s, halfway between 3 and 11.", ask: "It climbs evenly from 3 to 11 m/s. What is its average?", point: ["line", "+average"] },
      { do: "s = (v₀ + ½ a t) × t", why: "Average times time gives the distance. In the example: 7 × 4 = 28 m." },
      { do: "s = v₀ t + ½ a t²", why: "Multiply both pieces by t. In the example: 3 × 4 = 12 m and ½ × 2 × 16 = 16 m, together 28 m." },
    ], end: "In words: the distance it would have gone anyway, plus an extra that grows as the time squared. It holds only while the acceleration stays the same. If that changes, the average need not be halfway." },
    { kind: "read", title: "What the formula says", body: [
      "Take a start from rest. Then the first part is zero, and s = ½ a t² is left. In twice the time the thing goes four times as far, because 2 × 2 is 4. That is Galileo's 1, 4, 9 and 16 again, and it is the ½ a t² that the lesson on gravity borrowed.",
      "The ½ is there because the thing did not have its final speed all along, only half of it on average. You can also see it on the graph of speed against time. The area under the line is the gold rectangle, v₀ tall and t wide, and on top of it the blue triangle, a t tall and t wide. A triangle is half of its rectangle, so it adds ½ × a t × t.",
      "Check it by differentiating: v₀ t gives v₀, and ½ a t² gives ½ × 2 a t, which is a t. That is the velocity we started from.",
    ], sketch: {
      kind: "curves", after: 2, x: [0, 4.9], y: [0, 12.6], names: ["", "speed"], curves: [{ of: "3 + 2 x", to: 4 }], ticks: { x: [[4, "t"]], y: [[3, "v₀"]] },
      also: [
        { line: [[0, 0], [4, 0], [4, 3], [0, 3]], closed: true, fill: true, weight: "none", tone: "gold", label: "v₀ t" }, { line: [[0, 3], [4, 3], [4, 11]], closed: true, fill: true, weight: "none", tone: "blue", name: "triangle" }, { line: [[0, 3], [4, 11]], tone: "orange", weight: "thick", name: "speed" }, { text: "½ a t²", at: [2.75, 5.1], tone: "blue", name: "triangle" },
        { span: [[4, 3], [4, 11]], away: -12, label: "a t" }, { span: [[4, 0], [4, 3]], away: -12, label: "v₀" },
      ],
    } },
    { kind: "work", title: "Work one through: an emergency stop", body: ["A car does 20 m/s on a wet road and brakes. It loses 5 m/s every second. How far does it go before it stands still? Count forward as plus.", "The blue dots in the sketch are the car at the start and after each second. The orange arrow above each dot shows how fast it still goes."], sketch: {
      kind: "free", shows: "A road seen from the side. The car is drawn after each second, at 0, 17.5, 30 and 37.5 meters, with arrows for its velocity that get shorter and shorter. It stands still at 40 meters. With no brakes it would have reached 80 meters",
      parts: [
        // One unit is 8 meters, and an arrow of one unit is 12 m/s.
        { ground: [[-0.6, 0], [10.6, 0]] },
        ...[0, 1, 2, 3].flatMap((t): Part[] => { const x = (20 * t - 2.5 * t * t) / 8; return [{ dot: [x, 0.25], tone: "blue", size: 1.1, name: "places" }, { arrow: [[x, 0.8], [x + (20 - 5 * t) / 12, 0.8]], tone: "orange", name: t ? "slower" : "first" }]; }),
        { text: "20 m/s", at: [0.85, 1.4], tone: "orange", name: "first" }, { dot: [5, 0.25], tone: "green", size: 1.4, name: "stop" }, { text: "4 s", at: [5.75, 0.45], tone: "green", name: "stop" },
        { arrow: [[0, -2.2], [10, -2.2]], dash: true, weight: "thin", tone: "ink", is: 10, name: "without" }, { text: "80 m with no brakes", at: [5.3, -2.75], name: "without" },
        { arrow: [[0, -1.3], [5, -1.3]], tone: "blue", label: "40 m", side: "above", name: "way" }, { arrow: [[10, -1.3], [5.1, -1.3]], tone: "purple", label: "40 m less", side: "above", name: "taken" },
      ],
    }, lines: [
      { do: "v₀ = 20 m/s and a = −5 m/s²", why: "The minus is there because the velocity changes backward. The arrow gets shorter by the same piece in every second.", point: ["first", "slower"] },
      { do: "v = 20 − 5 t", why: "The rule for distance asks for a time, and we do not have one. So find that first. This is v = v₀ + a t with our numbers." },
      { do: "0 = 20 − 5 t, so t = 20 / 5 = 4 s", why: "The car has stopped when v is 0. That is 0 after 4 seconds, because 5 m/s fit into 20 m/s four times.", ask: "How can we tell from v when the car stands still?", point: ["+stop"] },
      { do: "s = 20 × 4 − ½ × 5 × 4²", why: "Now the distance, s = v₀ t + ½ a t². The first part is how far it would have gone with no brakes. The second is what the brakes take away.", point: ["+without"] },
      { do: "s = 80 − 40 = 40 m", why: "4² is 16, times 5 is 80, and half of that is 40.", point: ["without", "+taken", "+way"] },
      { do: "Check: 10 m/s × 4 s = 40 m", why: "Check it another way. The average of 20 and 0 is 10 m/s, and 10 m/s for 4 seconds is 40 m." },
    ], end: "Two ways, one answer." },
    { kind: "ask", question: "The same car brakes just as hard from 40 m/s, twice as fast. How far does it go before it stops?", answer: 1, options: [
      { text: "80 m, twice as far", why: "Twice the speed needs twice the time to lose. But the car also covers more ground in each of those seconds." },
      { text: "160 m, four times as far", why: "Right. It needs twice the time, 8 s, and its average speed is twice as high, 20 m/s. That makes 160 m. A little too fast is a lot too far." },
      { text: "40 m, because the brakes are the same", why: "The brakes take away 5 m/s every second, as before. But now there are 40 m/s to take away." },
    ] },
    { kind: "number", question: "You drop a stone into a well and hear it land after 2 seconds. With g = 9.8 m/s², how deep is the well?", answer: 19.6, unit: "m", hint: "Use ½ g t².", why: "½ × 9.8 × 2² = 19.6 m. Sound takes a moment to come back up, so the real well is a little less deep." },
    { kind: "ask", question: "You throw a ball straight up. At the very top, what is its acceleration?", answer: 2, options: [
      { text: "Zero, because it has stopped", why: "Its velocity is zero for an instant, but the velocity is still changing, from upward to downward. So it is accelerating." },
      { text: "Upward", why: "Nothing pushes it up once it leaves your hand." },
      { text: "9.8 m/s² downward, the same as always", why: "Right. If the acceleration became zero there and stayed zero, the ball would hang in the air." },
    ] },
    { kind: "read", title: "Off the straight track", body: [
      "Things also move in curves. Then one number is not enough to say where they are. Use three: x across, y up and z forward. Each has its own list against time, and each has its own velocity:",
      "vx = dx/dt, vy = dy/dt, vz = dz/dt",
      "These are called the components of the velocity. vx says how fast x changes, and it takes no notice of y and z.",
      "Here is a way to see them. Throw a ball toward a wall while the Sun stands straight overhead. The ball's shadow runs along the ground, and its speed is vx, the gold arrow in the sketch. Now do it with the Sun low behind you. The shadow on the wall only goes up and down, and its speed is vy, the purple one. Each shadow moves on a straight line, and we know how to describe that.",
    ], sketch: {
      kind: "free", after: 4, shows: "A ball flies in a bow toward a wall on the right. Straight below it lies its shadow on the ground, which runs to the right. Level with it, on the wall, is its other shadow, which at this moment moves up",
      points: { ball: [3.2, 4.154], low: [3.2, 0], side: [10, 4.154] },
      parts: [
        { ground: [[0, 0], [10, 0]] }, { ground: [[10, 0], [10, 6.2]] }, { curve: "1 + 1.6 (x - 0.5) - 0.16 (x - 0.5)^2", from: 0.5, to: 10, tone: "blue", name: "path" },
        { arrow: [[3.2, 3.8], [3.2, 0.3]], dash: true, weight: "thin", tone: "quiet", name: "light" }, { arrow: [[3.6, 4.154], [9.7, 4.154]], dash: true, weight: "thin", tone: "quiet", name: "light" },
        { arrow: ["ball", [5.2, 5.626]], tone: "orange", label: "v", side: "above" }, { dot: "ball", tone: "blue", size: 1.8 },
        { arrow: ["low", [5.2, 0]], tone: "gold", label: "vx", side: "above" }, { dot: "low", size: 1.3 }, { arrow: ["side", [10, 5.626]], tone: "purple", label: "vy", side: "left" }, { dot: "side", size: 1.3 },
      ],
    } },
    { kind: "work", title: "The plain speed on the curve", body: ["We know how fast the thing goes across and how fast it goes up. How fast does it go along its path? To get the plain speed on the curve, look at a very short moment."], sketch: {
      kind: "free", shows: "On the left a curved path with two places close together. The way between them is nearly straight. It is the long side of a small triangle that goes Δx across and Δy up. On the right stands a larger triangle of the same shape, with vx across, vy up and v as its long side",
      points: { a: [0, 0], b: [1.65, 0], c: [1.65, 2.2], A: [4.4, -0.9], B: [7.4, -0.9], C: [7.4, 3.1] },
      parts: [
        { line: [[-0.95, -1.7], [-0.55, -0.85], "a", [0.82, 1.12], "c", [2.6, 3.25], [3.3, 3.8]], smooth: true, tone: "blue", name: "path" },
        { line: "a b", tone: "gold", weight: "thick", label: "Δx", side: "below", name: "across" }, { line: "b c", tone: "purple", weight: "thick", label: "Δy", side: "right", name: "up" }, { angle: "a b c", tone: "quiet", name: "across" },
        { line: "a c", tone: "orange", weight: "thick", name: "piece" }, { dot: "a", tone: "blue", name: "path" }, { dot: "c", tone: "blue", name: "path" },
        { arrow: "A B", tone: "gold", label: "vx", side: "below", name: "vx" }, { arrow: "B C", tone: "purple", label: "vy", side: "right", name: "vy" }, { arrow: "A C", tone: "orange", label: "v", side: "left", name: "v" }, { angle: "A B C", tone: "quiet", name: "v" },
      ],
    }, lines: [
      { do: "In the time Δt it goes Δx across and Δy up", why: "The moment is very short, and so short a piece of the curve is nearly straight.", point: ["path", "across", "up"] },
      { do: "Length of the piece: √(Δx² + Δy²)", why: "It is the long side of a right-angled triangle whose short sides are Δx and Δy. This is Pythagoras again.", point: ["+piece", "across", "up"] },
      { do: "√(Δx² + Δy²) / Δt = √((Δx / Δt)² + (Δy / Δt)²)", why: "Speed is length divided by time, so divide by Δt. Under the root Δt must stand squared: √36 / 2 is the same as √(36 / 4), and both are 3." },
      { do: "v = √(vx² + vy²), and with all three directions v = √(vx² + vy² + vz²)", why: "As the moment shrinks, Δx / Δt becomes vx and Δy / Δt becomes vy. Dividing all three sides by the same Δt keeps the shape, so the speeds make a triangle too. For the third direction use the triangle once more: the piece we have is one short side, Δz is the other.", point: ["+vx", "+vy", "+v"] },
      { do: "√(3² + 4²) = √(9 + 16) = √25 = 5 m/s", why: "An example: something goes 3 m/s across and 4 m/s up. Its speed is 5 m/s. It is not 7, because the two do not point the same way. The triangle on the right is drawn for these numbers.", ask: "It goes 3 m/s across and 4 m/s up. Is its speed 7 m/s?", point: ["vx", "vy", "v"] },
    ], end: "Acceleration splits up in the same way: ax = dvx/dt, and so on, and its size is found from its parts by the same rule. So a complicated curve is only two or three straight motions going on at once." },
    { kind: "ask", question: "One ball is dropped from a table. At the same moment another is shot off sideways from the same height. The floor is level. Without air, which lands first?", answer: 0, options: [
      { text: "They land together", why: "Right. Both start with no downward speed and gain it at the same rate. Going sideways does not hold a ball up." },
      { text: "The dropped one, because its path is shorter", why: "Its path is shorter, but the other ball is also moving faster. Compare only the downward motions, which are the same." },
      { text: "The one shot sideways, because it is faster", why: "It is faster across, not downward. Its sideways speed does not help it reach the floor." },
    ] },
    { kind: "work", title: "Two motions at once", body: ["Roll a ball off the edge of a table at speed u. (No air.) What shape does it draw in the air? Count x across from the edge, and y as the height above the table top."], sketch: {
      kind: "free", shows: "The edge of a table and a ball that has rolled off it to the right. Four places after equal times lie equally far apart across. Below the level of the table top the ball is 1, 4, 9 and 16 times as far down",
      parts: [
        // The numbers of the last line: y = -1.25 x², in meters, with one place for each tenth of a second.
        { ground: [[-0.36, 0], [0, 0]] }, { arrow: [[0, 0], [0.99, 0]], dash: true, weight: "thin", tone: "quiet", name: "axes" }, { arrow: [[0, -0.83], [0, 0.13]], dash: true, weight: "thin", tone: "quiet", name: "axes" }, { text: "x", at: [0.96, 0.06], name: "axes" }, { text: "y", at: [-0.05, 0.11], name: "axes" },
        ...[0.2, 0.4, 0.6, 0.8].flatMap((x): Part[] => [{ dot: [x, 0], tone: "gold", size: 1.1, name: "across" }, { arrow: [[x, 0], [x, -1.25 * x * x]], tone: "purple", weight: "thin", name: "down" }]),
        { curve: "-1.25 x^2", from: 0, to: 0.8, tone: "blue", name: "path" }, { dot: [0, 0], tone: "blue", size: 1.5 }, ...[0.2, 0.4, 0.6, 0.8].map((x): Part => ({ dot: [x, -1.25 * x * x], tone: "blue", size: 1.5, name: "down" })),
        { text: "0.2 m", at: [0.3, -0.24], tone: "purple", name: "numbers" }, { text: "0.8 m", at: [0.92, -0.42], tone: "purple", name: "numbers" }, { text: "0.4 m", at: [0.4, 0.06], tone: "gold", name: "numbers" }, { text: "0.8 m", at: [0.78, 0.06], tone: "gold", name: "numbers" },
      ],
    }, lines: [
      { do: "x = u t", why: "Sideways nothing changes its speed. So this is steady speed: distance is speed times time. After equal times the gold dots lie equally far apart.", point: ["+across", "axes"] },
      { do: "y = −½ g t²", why: "Downward it falls just like a dropped stone, ½ g t² in the time t, as in the question before. If y counts height above the table top, the minus sign says that the ball is below the table.", point: ["+down", "axes"] },
      { do: "t = x / u", why: "Each formula tells us about time, and we want one without time, because a shape in the air has no clock in it. From the first formula we get t: divide both sides by u.", ask: "We want y for each x. What must we get rid of?" },
      { do: "y = −½ g (x / u)²", why: "Put that into the second, in the place of t." },
      { do: "y = −(g / 2u²) x²", why: "(x / u)² is x² / u². Then gather everything fixed in front.", point: ["+path"] },
      { do: "With u = 2 m/s and g = 10 m/s²: y = −1.25 x²", why: "Try numbers: 10 / (2 × 4) is 1.25. At 0.4 m from the edge the ball is 1.25 × 0.16 = 0.2 m down, and at 0.8 m it is 0.8 m down. Twice as far across, four times as far down.", point: ["path", "+numbers"] },
    ], end: "In words: the drop grows as the square of the distance across. That curve is called a parabola. Every thrown thing follows one, as far as air lets it, and as long as it does not fly so far that gravity changes along the way." },
    { kind: "try", title: "See the parabola", body: ["Here there is no air. Launch the ball and watch the height, the distance and the speed. Where is it slowest, and is it ever at rest?"],
      demo: { module: "projectile", params: { angle: 60, speed: 20, airDensity: 0 }, sliders: ["angle", "speed", "gravity"] },
      saw: "At 60° and 20 m/s it is slowest at the top, at 10 m/s, which is the sideways part of its velocity. That part never changes. Only the up-and-down part shrinks to zero and grows again, and it lands at the 20 m/s it left with." },
    { kind: "work", title: "Going deeper: where the 10 m/s comes from", body: ["The ball left at 20 m/s, at an angle of 60° with the ground. At the top it still had 10 m/s. Why exactly half?"], sketch: {
      kind: "free", shows: "An arrow 20 long goes up to the right at 60 degrees. A second one, just as long, comes down at 60 degrees. With the ground they make a triangle with three equal sides. The top stands above the middle of the ground side, 10 from the start and 17.3 high",
      points: { A: [0, 0], T: [10, 17.32], B: [20, 0], M: [10, 0] },
      parts: [
        { line: "A B", tone: "ink", name: "ground" }, { span: "A B", away: -36, label: "20", side: "below", name: "ground" }, { arrow: "T B", tone: "blue", label: "20", side: "right", name: "second" }, { angle: "M B T", label: "60°", tone: "blue", name: "second" }, { angle: "A T B", label: "60°", tone: "blue", name: "ground" },
        { arrow: "M T", tone: "purple", label: "17.3", side: "right", name: "up" }, { arrow: "A M", tone: "gold", weight: "thick", label: "10", side: "below", name: "half" }, { angle: "A M T", tone: "quiet", name: "half" },
        { arrow: "A T", tone: "orange", weight: "thick", label: "20", side: "left", name: "first" }, { angle: "M A T", label: "60°", tone: "orange", name: "first" },
      ],
    }, lines: [
      { do: "Draw the velocity as an arrow, 20 long, going up at 60°", why: "Its length stands for the speed. We want to know how far it reaches sideways and how far up.", point: ["first"] },
      { do: "Add an arrow of the same length, coming down at 60°", why: "The two and the ground make a triangle with 60° in every corner. So its three sides are equal, and the side on the ground is 20 long as well.", point: ["first", "+second", "+ground"] },
      { do: "Sideways part: 20 / 2 = 10 m/s", why: "The tip of the first arrow is right above the middle of the ground side, because the two halves are mirror images. So the arrow reaches half of 20 sideways.", ask: "Above which point of the ground side is the top of the triangle?", point: ["first", "+half"] },
      { do: "Upward part: √(20² − 10²) = √300 = 17.3 m/s", why: "Pythagoras, with the long side known: 20² = 10² + (upward part)².", point: ["first", "half", "+up"] },
      { do: "At the top the upward part is 0 and the sideways part is 10 m/s", why: "Gravity takes 9.8 m/s from the upward part in every second, so after 17.3 / 9.8 = 1.8 seconds it is used up. The sideways part is left alone.", point: ["half"] },
    ], end: "On the way down the ball falls for as long as it rose, so it gains those 17.3 m/s back, now downward. That is why it lands at √(10² + 17.3²) = 20 m/s, the speed it left with. For 60° a triangle with equal sides was enough. The lesson on vectors has the rule for every angle." },
    { kind: "number", question: "A ball leaves a cliff at 15 m/s, exactly sideways. Use g = 10 m/s² and forget the air. How fast is it moving after 2 seconds?", answer: 25, unit: "m/s", hint: "Sideways it still has 15 m/s. Downward it has gained 10 × 2. The two are at right angles.", why: "√(15² + 20²) = √625 = 25 m/s." },
  ],
  recap: [
    "Motion is described by saying where a thing is at each time, in a table, a graph or a formula.",
    "Speed at an instant is a tiny distance divided by a tiny time, as the time shrinks: v = ds/dt.",
    "Distance is speed times time added up over tiny moments, the area under the speed graph.",
    "Acceleration is how quickly velocity changes: a = dv/dt.",
    "With steady acceleration, v = v₀ + a t and s = v₀ t + ½ a t².",
    "Something can be stopped and accelerating at once.",
    "Motion on a curve splits into separate motions across and up, which together make a thrown ball's parabola.",
    "What comes next: this lesson says how things move. The next one, on Newton's laws, says why, and there acceleration is the quantity that counts.",
  ],
};
