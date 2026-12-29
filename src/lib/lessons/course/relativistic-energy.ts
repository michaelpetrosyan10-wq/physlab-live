import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "relativistic-energy", title: "Mass and energy", question: "What does E = mc² mean?", minutes: 76,
  description: "Learn what E = mc² means and where it comes from, why nothing outruns light, how fast speeds add, and the twin paradox, with worked numbers.",
  steps: [
    { kind: "read", title: "Is everything relative?", body: [
      "By the end of this lesson we'll have E = mc², and we'll know why we should believe it. It all grows out of one idea, the principle of relativity, so we'd better be sure what that idea says. Most people think it says “everything is relative”, and that isn't right.",
      "Shut yourself in a cabin with no windows. If the cabin glides along steadily in a straight line, nothing you do in there will tell you that it's moving. But if it spins, you'll know right away. You get pressed against the outer wall, and a ball rolled across the floor follows a curve, because you and the ball are trying to go straight while the cabin turns around you.",
      "You can even catch the Earth spinning this way. Hang a long pendulum in a closed hall and mark its swing with a chalk line on the floor. A few hours later the pendulum no longer swings along the chalk. Nothing has pushed it sideways, so it must be the floor that turned, and you found that out without looking at a single star. Evidently not every kind of motion is relative.",
    ], sketch: { after: 3,
      kind: "pair", names: ["At first", "Hours later"],
      left: { kind: "free", shows: "The hall from above. The pendulum swings along a chalk line on the floor", parts: [
        { circle: [0, 0], r: 1.9, fill: true, tone: "quiet", weight: "thin", name: "floor" }, { line: [[-1.75, 0], [1.75, 0]], tone: "blue", weight: "thick", label: "chalk", side: "below" }, { arrow: [[-1.3, 0], [1.3, 0]], both: true, tone: "orange", label: "swing", side: "above" },
      ] },
      right: { kind: "free", shows: "The floor and its chalk line have turned. The pendulum still swings the same way as before", parts: [
        { circle: [0, 0], r: 1.9, fill: true, tone: "quiet", weight: "thin", name: "floor" }, { line: [[-1.34, -1.12], [1.34, 1.12]], tone: "blue", weight: "thick", name: "chalk" }, { arrow: [[-1.3, 0], [1.3, 0]], both: true, tone: "orange", name: "swing" }, { arc: [0, 0], r: 2.2, from: 5, to: 48, tip: true, tone: "purple", name: "turns" }, { text: "floor turns", at: [0, -2.35], tone: "purple", name: "turns" },
      ] },
    } },
    { kind: "read", title: "What the principle really says", body: [
      "So the principle of relativity makes a much more careful claim than the slogan does. It says that no experiment done inside can detect steady motion in a straight line. Spinning, speeding up and turning don't count as steady, and those you can detect.",
      "You can't prove the principle by thinking hard about it. The world could have been made so that a steady glide shows up in some experiment. We believe it doesn't because people have looked for it over and over, and nobody has ever found a trace.",
    ] },
    { kind: "read", title: "Spinning compared with what?", body: [
      "That leaves a puzzle. If you can feel a spin from the inside, what are you spinning compared with?",
      "As well as anyone can measure, something that isn't spinning stays lined up with the most distant galaxies. The pendulum's swing keeps its direction among them while the Earth turns underneath. Is that because the galaxies are there? If the universe held nothing but you and your cabin, would you still feel it spin?",
      "Nobody knows. We can't empty the universe to find out, and physicists still argue about it.",
    ] },
    { kind: "ask", question: "You wake up in a sealed ship far from any star. Which of these could you find out without looking outside?", answer: 2, options: [
      { text: "How fast the ship is gliding", why: "No experiment on board can show a steady glide. The question doesn't even have an answer until you say what the speed is compared with." },
      { text: "Nothing at all, since all motion is relative", why: "That's the slogan, and it goes too far. Only steady motion in a straight line is hidden from you." },
      { text: "Whether the ship is spinning", why: "Right. Let go of a ball somewhere away from the middle. If the ship is spinning, the ball drifts over to the wall." },
    ] },
    { kind: "read", title: "The traveling twin", body: [
      "The difference between steady motion and other kinds settles a famous argument about two twins.",
      "In the last lesson we saw that moving clocks run slow by a factor γ. Here we'll write it as 1/√(1 − v²), where v is the speed as a fraction of the speed of light. So v = 0.6 means 60% of light speed, and since c is then simply 1, we don't have to write it.",
      "Now one twin flies away at high speed, turns around, and comes home. Everything on her ship ran slow together, her watch and her heartbeat too, so she should come back younger than the brother who stayed.",
      "Say she's gone for 10 years by his clock and always flies at 0.6. Then √(1 − 0.36) = 0.8, and the factor is 1/0.8 = 1.25. While his clock counts 10 years, hers counts only 10/1.25 = 8. They were born on the same day, and when she steps out of the ship she's two years younger than he is.",
    ] },
    { kind: "read", title: "Travelers who come home young", body: [
      "This has really been done, though not with people. A muon is a particle that lasts about 2 millionths of a second, on average, when it's sitting still. At the CERN laboratory, muons were sent around a ring at 99.94% of light speed, so each one kept coming back to where it started, just like the twin.",
      "What should we expect? The square of 0.9994 is 0.9988, which leaves 0.0012 under the root. The root of that is 0.035, and 1/0.035 is about 29. And the muons did last about 29 times longer than muons at rest.",
      "People have also flown very accurate clocks around the world and compared them with clocks that stayed home. That test is a little more complicated, because gravity makes a clock high up run slightly fast, which is a story for a much later lesson. When you take both effects into account, the clocks agree with the predictions.",
    ] },
    { kind: "read", title: "Can't she say the same about him?", body: [
      "Here's the famous objection. If motion is relative, why can't she say that she stayed put, and the Earth flew off and came back? Then her brother should be the younger one. But when they're standing side by side, they can't each be younger than the other.",
      "The answer is that their trips weren't alike. She had to turn around, and she felt it, because she was pressed into her seat while the ship stopped and headed for home. Her brother felt nothing.",
      "The principle only promises that you can't detect steady motion, and hers wasn't steady the whole time. So nothing says the two of them have to come out the same.",
    ] },
    { kind: "number", question: "At 80% of light speed clocks run slow by 5/3. A trip takes 10 years by Earth clocks. How many years does the traveler age?", answer: 6, unit: "years", hint: "The traveler ages less, so divide the 10 years by 5/3.", why: "10 ÷ 5/3 = 6 years." },
    { kind: "read", title: "Let them count each other's birthdays", body: [
      "Maybe you still feel that something's been swept under the rug. So let's check that last trip in a way nobody can argue with. On every birthday, each twin sends out a flash of light, and each of them counts the flashes that come in from the other.",
      "Why flashes? When the twins are far apart, they don't agree on what time it is “now” at the other end. But they can't disagree about whether a flash has arrived. And by the time they meet again, every flash that was sent has come in, so the count has to equal the number of birthdays the other twin really had.",
      "She flies at 80% of light speed, and by his clock the way out takes 5 years and the way back takes another 5. The drawing is a map of the trip, with his years going up the page and distance from home going to the right. He stays home, so his line runs straight up, while hers leans out and comes back.",
      "First we'll find out how often the flashes come in, and then we'll count them.",
    ], sketch: { after: 3,
      kind: "free", shows: "A map of the trip: distance to the right, and his years upward. He stays at home, so his line goes straight up from 0 to 10. Hers leans out to 4 light-years in year 5, and back to him in year 10",
      parts: [
        { line: [[0, 0], [0, 10]], tone: "blue", weight: "thick", name: "he" }, { line: [[0, 0], [4, 5]], tone: "orange", weight: "thick", name: "way out" }, { line: [[4, 5], [0, 10]], tone: "orange", weight: "thick", name: "way back" }, { text: "he stays", at: [-1.9, 7.2], tone: "blue", name: "he" }, { text: "she flies out", at: [4.6, 2.1], tone: "orange", name: "way out" }, { text: "she comes back", at: [5, 7.9], tone: "orange", name: "way back" },
        { line: [[0, 5], [4, 5]], dash: true, tone: "quiet", name: "turn" }, { text: "4 light-years", at: [6.35, 5], name: "turn" }, { text: "year 0", at: [-1.4, 0], name: "years" }, { text: "year 5", at: [-1.4, 5], name: "years" }, { text: "year 10", at: [-1.5, 10], name: "years" },
      ],
    } },
    { kind: "work", title: "How often a flash comes in", body: [
      "Let's watch from home while she moves away at 0.8. She sends one flash, and a year later, by her own clock, she sends the next. How long do we wait between them? The drawing is a small piece of the map, with a gold dot for each flash she sends and a gold line for its light on the way home.",
    ], sketch: { after: 1,
      kind: "pair", names: ["Going away", "Coming back"],
      left: { kind: "free", shows: "Time at home runs up the page. She sends the first flash as she leaves and the next one 5/3 years later, when she is 4/3 light-years away. That flash needs another 4/3 years to get home", parts: [
        { line: [[0, -0.2], [0, 3.2]], tone: "blue", name: "home" }, { line: [[0, 0], [1.6, 2]], tone: "orange", name: "ship" }, { text: "ship", at: [1.65, 2.2], tone: "orange", name: "ship" }, { dot: [0, 0], tone: "gold", size: 1.4, name: "first" }, { dot: [1.3333, 1.6667], tone: "gold", size: 1.4, name: "next" },
        { span: [[0, 0], [0, 1.6667]], away: 12, is: 1.6667, label: "5/3", name: "wait" }, { line: [[0, 1.6667], [1.3333, 1.6667]], is: 1.3333, dash: true, tone: "purple", label: "4/3", side: "below", name: "off" }, { arrow: [[1.3333, 1.6667], [0, 3]], tone: "gold", name: "light" }, { span: [[0, 1.6667], [0, 3]], away: 12, is: 1.3333, label: "4/3", name: "way" },
      ] },
      right: { kind: "free", shows: "Now she is coming closer. The first flash is sent 4/3 light-years from home and needs 4/3 years. The next one is sent 5/3 years later, when she is at home. So the two come in only 1/3 of a year apart", parts: [
        { line: [[0, -0.2], [0, 3.2]], tone: "blue", name: "home" }, { line: [[1.3333, 0], [0, 1.6667]], tone: "orange", name: "ship" }, { text: "ship", at: [1.25, 0.75], tone: "orange", name: "ship" }, { dot: [1.3333, 0], tone: "gold", size: 1.4, name: "light" }, { arrow: [[1.3333, 0], [0, 1.3333]], tone: "gold", name: "light" }, { dot: [0, 1.6667], tone: "gold", size: 1.4, name: "next" }, { span: [[0, 0], [0, 1.3333]], away: 12, is: 1.3333, label: "4/3", name: "way" }, { span: [[0, 1.3333], [0, 1.6667]], away: 12, is: 0.3333, label: "1/3", name: "wait" },
      ] },
    }, lines: [
      { do: "1/√(1 − 0.8²) = 1/0.6 = 5/3", why: "Her clock runs slow by this factor, so when it counts one year, 5/3 of our years go by.", point: ["left.first", "+left.wait", "left.next"] },
      { do: "0.8 × 5/3 = 4/3 light-years", why: "She keeps moving during that time, so she sends the second flash from this much farther away.", point: ["+left.off", "left.ship"] },
      { do: "4/3 years more on the way", why: "Light covers one light-year in a year, so the extra distance makes the second flash later still.", ask: "What does the extra distance do to the second flash?", point: ["+left.light", "+left.way"] },
      { do: "5/3 + 4/3 = 9/3 = 3", why: "It left 5/3 years later and spent 4/3 years longer on the way. So while she's leaving, we get one flash every 3 years.", point: ["left.wait", "left.way"] },
      { do: "Coming back: 5/3 − 4/3 = 1/3", why: "Now each flash starts closer to home than the one before, so its trip is 4/3 years shorter instead of longer. We get a flash every third of a year, or three a year.", point: ["+right"] },
    ], end: "She gets the same two numbers for his flashes. As far as she's concerned, he's the one moving at 0.8 with the slow clock, and as long as they're both moving steadily, her view is as good as ours." },
    { kind: "work", title: "She counts his birthdays", body: [
      "Now we can count. First we'll sit in the ship with her and watch his flashes come in, the gold lines in the drawing. Since she's the one counting, we need the trip in her years.",
    ], sketch: { after: 1,
      kind: "free", shows: "The map of the trip with his flashes. He sends one each year. They run out from his line at a slant. Only one of them meets her on the way out, just as she turns. The other nine meet her on the way back",
      parts: [
        { line: [[0, 1], [4, 5]], tone: "gold", name: "one" }, { line: [[0, 2], [3.5556, 5.5556]], tone: "gold", name: "nine" }, { line: [[0, 3], [3.1111, 6.1111]], tone: "gold", name: "nine" }, { line: [[0, 4], [2.6667, 6.6667]], tone: "gold", name: "nine" }, { line: [[0, 5], [2.2222, 7.2222]], tone: "gold", name: "nine" }, { line: [[0, 6], [1.7778, 7.7778]], tone: "gold", name: "nine" }, { line: [[0, 7], [1.3333, 8.3333]], tone: "gold", name: "nine" }, { line: [[0, 8], [0.8889, 8.8889]], tone: "gold", name: "nine" }, { line: [[0, 9], [0.4444, 9.4444]], tone: "gold", name: "nine" }, { line: [[0, 0], [0, 10]], tone: "blue", weight: "thick", name: "he" }, { line: [[0, 0], [4, 5]], tone: "orange", weight: "thick", name: "way out" }, { line: [[4, 5], [0, 10]], tone: "orange", weight: "thick", name: "way back" }, { dot: [0, 1], tone: "gold", size: 1.1, name: "one" }, { dot: [0, 2], tone: "gold", size: 1.1, name: "nine" }, { dot: [0, 3], tone: "gold", size: 1.1, name: "nine" }, { dot: [0, 4], tone: "gold", size: 1.1, name: "nine" }, { dot: [0, 5], tone: "gold", size: 1.1, name: "nine" }, { dot: [0, 6], tone: "gold", size: 1.1, name: "nine" }, { dot: [0, 7], tone: "gold", size: 1.1, name: "nine" }, { dot: [0, 8], tone: "gold", size: 1.1, name: "nine" }, { dot: [0, 9], tone: "gold", size: 1.1, name: "nine" }, { dot: [0, 10], tone: "gold", size: 1.1, name: "nine" }, { text: "he", at: [-0.8, 5], tone: "blue", name: "he" }, { text: "she", at: [4.75, 5], tone: "orange", name: "way out, way back" }, { text: "3 of\nher years", at: [4.6, 2.2], tone: "orange", name: "out 3" }, { text: "3 of\nher years", at: [4.6, 7.9], tone: "orange", name: "back 3" }, { text: "flash 1", at: [-1.45, 1], tone: "gold", name: "one" },
      ],
    }, lines: [
      { do: "5/(5/3) = 3 years out", why: "The way out takes 5 years by his clock, and hers runs slow by 5/3.", point: ["way out", "+out 3"] },
      { do: "3 years back", why: "The trip home is just as long and just as fast.", point: ["way back", "+back 3"] },
      { do: "On the way out: 3/3 = 1 flash", why: "While she's moving away she gets one flash every 3 years, so only one reaches her before she turns.", point: ["way out", "out 3", "+one"] },
      { do: "On the way back: 3 × 3 = 9 flashes", why: "As soon as she turns around she's flying into the flashes, so they come three a year for 3 years.", ask: "And how many does she get on the way back?", point: ["way back", "back 3", "+nine"] },
      { do: "1 + 9 = 10", why: "So she knows he's had 10 birthdays.", point: ["he", "one", "nine"] },
    ], end: "She says he's 10 years older, and his own clock agrees." },
    { kind: "work", title: "He counts her birthdays", body: [
      "Now let's sit at home with him. He gets a flash every 3 years while he sees her leaving, and three a year while he sees her coming back. The question is when one changes into the other.",
    ], sketch: { after: 1,
      kind: "free", shows: "The map of the trip with her flashes. She sends one in each of her years. Three of them come in at home in the years 3, 6 and 9, and three more in the last year",
      parts: [
        { line: [[1.3333, 1.6667], [0, 3]], tone: "gold", name: "slow" }, { line: [[2.6667, 3.3333], [0, 6]], tone: "gold", name: "slow" }, { line: [[4, 5], [0, 9]], tone: "gold", name: "news" }, { line: [[2.6667, 6.6667], [0, 9.3334]], tone: "gold", name: "quick" }, { line: [[1.3333, 8.3333], [0, 9.6666]], tone: "gold", name: "quick" }, { line: [[0, 0], [0, 10]], tone: "blue", weight: "thick", name: "he" }, { line: [[0, 0], [4, 5]], tone: "orange", weight: "thick", name: "way out" }, { line: [[4, 5], [0, 10]], tone: "orange", weight: "thick", name: "way back" }, { dot: [1.3333, 1.6667], tone: "gold", size: 1.1, name: "slow" }, { dot: [2.6667, 3.3333], tone: "gold", size: 1.1, name: "slow" }, { dot: [4, 5], tone: "gold", size: 1.1, name: "news" }, { dot: [2.6667, 6.6667], tone: "gold", size: 1.1, name: "quick" }, { dot: [1.3333, 8.3333], tone: "gold", size: 1.1, name: "quick" }, { dot: [0, 10], tone: "gold", size: 1.1, name: "quick" }, { line: [[0, 5], [4, 5]], dash: true, tone: "quiet", name: "far" }, { text: "4", at: [2.6, 4.55], name: "far" }, { text: "year 3", at: [-1.4, 3], name: "slow" }, { text: "year 6", at: [-1.4, 6], name: "slow" }, { text: "year 9", at: [-1.4, 9], name: "news" }, { text: "she turns", at: [5.95, 5], tone: "orange", name: "turns" },
      ],
    }, lines: [
      { do: "0.8 × 5 = 4 light-years", why: "This is how far away she is when she turns around, in his year 5.", point: ["+far", "turns", "way out"] },
      { do: "5 + 4 = 9", why: "He can't see her turn until the light from it gets to him, and that takes 4 years. So he gets the news in year 9.", point: ["far", "turns", "+news"] },
      { do: "Until then: 9/3 = 3 flashes", why: "For all of those 9 years, the flashes come only once every 3 years.", point: ["+slow", "news"] },
      { do: "After that: 1 year, 3 flashes", why: "She's home in year 10, so there's just one year of quick flashes, at three a year.", ask: "How long do the quick flashes last for him?", point: ["+quick"] },
      { do: "3 + 3 = 6", why: "So he knows she's had 6 birthdays.", point: ["slow", "news", "quick"] },
    ], end: "He says she's 6 years older, and her own clock agrees." },
    { kind: "read", title: "Who waits for the news?", body: [
      "She counted 10 birthdays for him, and he counted 6 for her. They agree on both numbers, so there's no paradox left.",
      "You can also see where the difference comes from. Both of them get slow flashes first and quick ones later. But she's the one who turns, so for her the change comes exactly halfway through the trip. He has to wait 4 years for the news to reach him, and by then most of his ten years are over.",
    ] },
    { kind: "read", title: "Adding speeds", body: [
      "So clocks do strange things at high speed. Speeds do too, and we'll need to know how, because momentum and energy both depend on speed.",
      "Walk forward at 5 km/h in a train going 100 km/h, and you pass the station at 105. By the same reasoning, a probe fired forward at 0.6 from a ship moving at 0.5 should be going 1.1, faster than light. It isn't.",
      "Simple addition assumes that the people on board have the same rulers and clocks as we do, and we know they don't. Before we can talk about the probe's speed, we have to translate the crew's distances and times into ours.",
      "The Lorentz transformation from the last lesson does that. With c = 1 it reads X = (x − v t)/√(1 − v²) and T = (t − v x)/√(1 − v²), which takes our numbers and gives the ship's. We want to go the other way. For the crew, we're the ones moving, and we're moving backward, so we just trade capital and small letters and flip the sign of v.",
    ] },
    { kind: "work", title: "How fast is the probe for us?", body: [
      "The ship moves at v, and the crew sees the probe move forward at w. Capital letters are the crew's measurements and small ones are ours. The probe left the tail of the ship at time 0, just as the tail was passing us.",
    ], sketch: { after: 1,
      kind: "pair", stacked: true, names: ["On board", "For us"],
      left: { kind: "free", shows: "The ship as the crew sees it. It stands still, and the probe has gone the distance X from the tail, at the speed w", parts: [
        { thing: "rocket", at: [0, 0.75], size: 0.95, turn: -90, tone: "blue", name: "ship" }, { line: [[0, 0.3], [0, 0]], dash: true, tone: "quiet", name: "ship" }, { line: [[3, 0.45], [3, 0]], dash: true, tone: "quiet", name: "probe" }, { dot: [3, 0.75], tone: "orange", size: 1.7, label: "probe", side: "above" }, { arrow: [[3.25, 0.75], [4.25, 0.75]], tone: "orange", label: "w", side: "right" }, { span: [[0, 0], [3, 0]], tone: "orange", label: "X", side: "below" },
      ] },
      right: { kind: "free", shows: "The same for us. We stand at the left. The ship has moved on, and the probe is ahead of its tail, at the distance x from us", parts: [
        { thing: "person", at: [0, 0.14], size: 0.72, tone: "purple", label: "us", side: "above" }, { thing: "rocket", at: [4.33, 0.75], size: 0.95, turn: -90, tone: "blue", name: "ship" }, { arrow: [[2.95, 0.75], [3.95, 0.75]], tone: "blue", label: "v", side: "above" }, { line: [[6.93, 0.45], [6.93, 0]], dash: true, tone: "quiet", name: "probe" }, { dot: [6.93, 0.75], tone: "orange", size: 1.7, label: "probe", side: "above" }, { arrow: [[7.18, 0.75], [8.78, 0.75]], tone: "orange", label: "?", side: "right", name: "asked" }, { span: [[0, 0], [6.93, 0]], tone: "purple", label: "x", side: "below" },
      ] },
    }, lines: [
      { do: "X = w T", why: "On board it's simple. In a time T, the probe gets this far from the tail.", point: ["left.probe", "left.w", "left.X"] },
      { do: "x = (X + v T)/√(1 − v²)", why: "This is how far the probe is from us, by our own rulers. The v T is there because the ship itself has moved on.", point: ["right.x", "right.v", "right.probe"] },
      { do: "t = (T + v X)/√(1 − v²)", why: "And this is the time by our clocks. The v X is there because clocks along the ship that agree for the crew are out of step for us." },
      { do: "x/t = (X + v T)/(T + v X)", why: "Distance over time gives the speed we measure, and the root cancels because it's in both.", point: ["right.x", "right.probe"] },
      { do: "speed we see = (w + v)/(1 + w v)", why: "Replace X by w T. Then every term has a T in it, so T cancels and only the two speeds are left.", point: ["left.w", "right.v", "right.asked"] },
      { do: "(0.5 + 0.5)/(1 + 0.25) = 1/1.25 = 0.8", why: "Let's try it on a probe at half the speed of light, fired from a ship that's also going at half the speed of light. We don't get 1.", ask: "Two times half the speed of light: what do you expect?" },
    ], end: "So you add the two speeds as you always did, and then divide by 1 plus their product. In ordinary units that product is w v/c²." },
    { kind: "read", title: "Slow things and light itself", body: [
      "Does that mean you were wrong about the train? Only by a hair. For 5 km/h and 100 km/h, the product w v/c² is about one part in two million billion. Dividing by 1 plus that changes nothing you could ever measure, so simple addition works fine.",
      "Now try the other extreme and let the crew shine a light forward. Then w = 1, and we get (1 + v)/(1 + v) = 1. The light goes at the speed of light for us too, no matter how fast the ship is moving. The whole theory was built on that, so it's a good sign that it comes back out.",
    ] },
    { kind: "read", title: "Light in flowing water", body: [
      "Oddly enough, this rule passed a test before anyone had written it down. Light goes slower in water, at about 0.75 of its speed in empty space. In 1851 Hippolyte Fizeau sent light through flowing water to see whether the water carries the light along. It does, but the light picked up less than half of the water's speed, when you'd expect it to pick up all of it.",
      "In our rule, the water plays the part of the ship and the light plays the part of the probe. Suppose the water flows at 0.01, which is far faster than any real water but makes the numbers easier to see. Then the rule gives (0.75 + 0.01)/(1 + 0.75 × 0.01) = 0.76/1.0075 = 0.7543.",
      "Simple addition would have given 0.76. Instead the light gains only 0.0043, which is a bit less than half of 0.01. For any slow flow v, the answer comes out as 0.75 plus about 0.44 v, and that agrees with what Fizeau measured more than fifty years before relativity.",
    ] },
    { kind: "work", title: "Going deeper: Where the 0.44 comes from", body: [
      "Light goes through still water at w = 0.75. If the water flows at a small speed v, how much of that v does the light pick up?",
    ], lines: [
      { do: "(0.75 + v)/(1 + 0.75 v)", why: "This is our rule with w = 0.75." },
      { do: "1/(1 + 0.75 v) ≈ 1 − 0.75 v", why: "Dividing by a number just above 1 is nearly the same as multiplying by a number just below it. For v = 0.01 the two sides are 0.9926 and 0.9925." },
      { do: "(0.75 + v)(1 − 0.75 v)", why: "So we can trade the awkward division for a multiplication." },
      { do: "0.75 + v − 0.5625 v − 0.75 v²", why: "Multiply it out. The last term has a tiny number squared, so we can drop it." },
      { do: "0.75 + 0.44 v", why: "Collect the terms with v, since 1 − 0.5625 is about 0.44." },
    ], end: "Being carried along by the water would add all of v. But clocks along the flowing water are out of step for us, and that takes back more than half of it." },
    { kind: "try", title: "Try to beat light", body: ["The horizontal axis is the probe's speed as the crew measures it, all the way from light speed backward to light speed forward. The height of the curve is the speed we measure. Turn up the ship's speed and see if you can push the curve above 1."], demo: { plot: "addspeeds" },
      saw: "Plain adding shoots past 1, but the real curve bends over and always ends exactly at 1, since light goes at 1 for everybody. When the speeds are small the two lines lie on top of each other, which is why nobody had noticed the difference." },
    { kind: "number", question: "A ship passes us at half the speed of light and fires a probe forward at 0.6 of light speed, as measured on board. How fast is the probe going for us?", answer: 0.846, unit: "of light speed", hint: "Work out (0.6 + 0.5) divided by (1 + 0.6 × 0.5).", why: "1.1 ÷ 1.3 = 0.846. That's fast, but still safely below 1." },
    { kind: "read", title: "Speeds to the side", body: [
      "Speeds along the ship's motion need that new rule. What about speeds across it? Suppose the crew throws a ball straight across the ship at speed w. How fast does it cross for us?",
      "In the last lesson we saw that moving things don't shrink sideways. So we agree with the crew on how far across the ball went. But we say their clocks run slow, so for us the throw took longer. The same distance in more time means a lower speed, and it comes out as w √(1 − v²).",
      "Say the ball crosses 10 meters in 1 second of the ship's time, and the ship is moving at 0.6. For us the ball flies along a slant, but it still has the same 10 meters to cross, and it takes 1.25 seconds. So it crosses at 10/1.25 = 8 meters a second, which is 10 times the root, 0.8.",
      "So everything on a fast ship seems to move sideways in slow motion. Remember that, because it's about to change our idea of momentum.",
    ], sketch: { after: 3,
      kind: "pair", names: ["On board", "For us"], rough: "The ship's motion is drawn much too short.",
      left: { kind: "free", shows: "The ship from above. The ball goes straight across, 10 meters in 1 second", parts: [
        { line: [[-1.1, 0], [1.1, 0]], weight: "thick", tone: "blue", name: "ship" }, { line: [[-1.1, 2], [1.1, 2]], weight: "thick", tone: "blue", name: "ship" }, { arrow: [[0, 0.1], [0, 1.9]], tone: "orange", name: "ball" }, { text: "10 m", at: [0.62, 1], name: "across" }, { text: "in 1 s", at: [0, 2.45], tone: "orange", name: "ball" },
      ] },
      right: { kind: "free", shows: "The same throw for us. The ship moves on meanwhile, so the ball goes along a slant. It gets the same 10 meters across, but in 1.25 seconds", parts: [
        { line: [[-0.4, 0], [1.8, 0]], weight: "thick", tone: "blue", name: "ship" }, { line: [[-0.4, 2], [1.8, 2]], weight: "thick", tone: "blue", name: "ship" }, { arrow: [[0, 0.1], [1.1, 1.9]], tone: "orange", name: "ball" }, { line: [[1.1, 0], [1.1, 2]], dash: true, tone: "quiet", name: "across" }, { text: "10 m", at: [1.6, 0.8], name: "across" }, { text: "in 1.25 s", at: [0.7, 2.45], tone: "orange", name: "ball" }, { arrow: [[0.2, -0.4], [1.2, -0.4]], weight: "thin", tone: "purple", label: "0.6", side: "right", name: "flies" },
      ] },
    } },
    { kind: "work", title: "A throw at a slant", body: [
      "What if the ball is thrown at an angle? Then we split its speed into a part a along the ship and a part b across it. In the ship's time T, the ball goes X = a T along and Y = b T across.",
    ], sketch: { after: 1,
      kind: "pair", names: ["On board", "For us"],
      left: { kind: "free", shows: "The speed of the ball on board, with its part a forward along the ship and its part b across", parts: [
        { arrow: [[0, 0], [0.4, 0.5]], tone: "orange", weight: "thick", name: "throw" }, { arrow: [[0, 0], [0.4, 0]], is: 0.4, tone: "purple", label: "a", side: "below" }, { arrow: [[0.4, 0], [0.4, 0.5]], is: 0.5, tone: "blue", label: "b", side: "right" },
      ] },
      right: { kind: "free", shows: "The speed of the same ball for us, when the ship flies at 0.6. The part along is longer than before, and the part across is shorter", parts: [
        { arrow: [[0, 0], [0.8065, 0.3226]], tone: "orange", weight: "thick", name: "across" }, { arrow: [[0, 0], [0.8065, 0]], is: 0.8065, tone: "purple", label: "along", side: "below" }, { arrow: [[0.8065, 0], [0.8065, 0.3226]], is: 0.3226, tone: "blue", label: "across", side: "above" },
      ] },
    }, lines: [
      { do: "Along: (a + v)/(1 + a v)", why: "The part along the ship follows the rule we just found.", point: ["left.a", "+right.along"] },
      { do: "Across, our distance: b T", why: "We agree with the crew about sideways distances.", point: ["left.b"] },
      { do: "Our time: (T + v a T)/√(1 − v²)", why: "This is our rule for time with X = a T. The new thing is that the ball also moves along the ship, and that changes the time we read." },
      { do: "T (1 + a v)/√(1 − v²)", why: "Both terms have a T, so we can pull it out in front." },
      { do: "Across: b √(1 − v²)/(1 + a v)", why: "Divide the distance by the time. T cancels, and the root moves to the top.", point: ["left.b", "+right.across"] },
      { do: "a = 0: b √(1 − v²)", why: "It's worth checking a throw straight across, where a is zero. We're back to plain slow motion, as we should be." },
    ], end: "So the sideways part is slowed by the root as before, and then also divided by 1 + a v. With these two rules you can add speeds in any direction." },
    { kind: "ask", question: "A ship flies past at speed v, and the crew shines a light straight across it. The crew says the light crosses at 1, the speed of light. How fast does that light go for us?", answer: 2, options: [
      { text: "Faster than 1, because the ship's motion gets added", why: "The light does move forward with the ship at v. But for us it no longer crosses at 1, so work out both parts before you combine them." },
      { text: "Slower than 1, because sideways motion looks slow", why: "The part across is slower, only √(1 − v²). But the light also moves forward along with the ship, and you've left that out." },
      { text: "At 1, because light has the same speed for everyone", why: "Right. It goes forward at v and across at √(1 − v²). By Pythagoras, the square of its total speed is v² + (1 − v²) = 1. The direction changes but the speed doesn't, just like the slanted light in the light clock." },
    ] },
    { kind: "read", title: "Newton's momentum doesn't add up", body: [
      "In the last lesson we simply announced that momentum has a √(1 − v²/c²) in it. Now we can find out why, and all it takes is a collision and that sideways slow motion.",
      "Two identical balls fly toward each other, one from the left and one from the right, and just graze. Besides rushing along, each one also drifts sideways, very slowly, toward the other. When the balls touch, each one bounces back sideways as slowly as it came.",
      "From above, the whole thing is perfectly symmetric. Turn the picture halfway around and you couldn't tell the difference.",
      "But now ride along beside the first ball. To you it isn't rushing anywhere. It just comes across at some small speed w, touches, and goes back at w, while the other ball shoots past at a speed we'll call v. We'll make w so small that on its own it does nothing noticeable to clocks or rulers.",
    ], sketch: { after: 3,
      kind: "pair", stacked: true, names: ["From above", "Riding beside the first ball"], rough: "The drift across is drawn much too large.",
      left: { kind: "free", shows: "The first ball comes from the left and the second from the right. They touch in the middle and each turns back to its own side", parts: [
        { arrow: [[-3.2, -1.2], [-0.25, -0.34]], tone: "blue", name: "first" }, { arrow: [[0.25, -0.34], [3.2, -1.2]], tone: "blue", name: "first" }, { arrow: [[3.2, 1.2], [0.25, 0.34]], tone: "orange", name: "second" }, { arrow: [[-0.25, 0.34], [-3.2, 1.2]], tone: "orange", name: "second" },
        { thing: "ball", at: [0, -0.27], size: 0.54, tone: "blue", name: "first" }, { thing: "ball", at: [0, 0.27], size: 0.54, tone: "orange", name: "second" }, { text: "first", at: [-3.3, -0.65], tone: "blue", name: "first" }, { text: "second", at: [3.2, 0.62], tone: "orange", name: "second" },
      ] },
      right: { kind: "free", shows: "For someone riding along, the first ball only comes across and goes back. The second ball rushes by to the left", parts: [
        { arrow: [[-0.16, -1.5], [-0.16, -0.62]], tone: "blue", label: "w", side: "left", name: "first" }, { arrow: [[0.16, -0.62], [0.16, -1.5]], tone: "blue", label: "w", side: "right", name: "first" }, { arrow: [[3.2, 0.95], [0.25, 0.34]], tone: "orange", label: "v", side: "above", name: "second" }, { arrow: [[-0.25, 0.34], [-3.2, 0.95]], tone: "orange", label: "v", side: "above", name: "second" },
        { thing: "ball", at: [0, -0.27], size: 0.54, tone: "blue", name: "first" }, { thing: "ball", at: [0, 0.27], size: 0.54, tone: "orange", name: "second" },
      ] },
    } },
    { kind: "work", title: "Count the momentum across", body: [
      "Let's try Newton's momentum, mass times speed, and count only the sideways part, still riding beside the first ball. Whatever sideways momentum one ball gains, the other has to lose. The arrows in the drawing show it for v = 0.8.",
    ], sketch: { after: 1,
      kind: "free", shows: "The momentum across for both balls, for someone riding beside the first, drawn for v = 0.8. The first ball has m w before and the same the other way after, so it changes by 2 m w. The second ball has only 0.6 m w each way and changes by 1.2 m w in the other direction",
      parts: [
        { line: [[-0.5, 0], [5.5, 0]], dash: true, tone: "quiet", name: "zero" }, { text: "first ball", at: [0.9, 1.5], tone: "blue", name: "first" }, { arrow: [[0, 0], [0, 1]], is: 1, tone: "blue", label: "m w", side: "left", name: "first" }, { arrow: [[0.9, 0], [0.9, -1]], is: 1, tone: "blue", name: "first" }, { arrow: [[1.8, 1], [1.8, -1]], is: 2, weight: "thick", tone: "purple", name: "change 1" }, { text: "2 m w", at: [2.4, 0.5], tone: "purple", name: "change 1" }, { text: "before", at: [0, -1.4], small: true, tone: "blue", name: "first" }, { text: "after", at: [0.9, -1.4], small: true, tone: "blue", name: "first" }, { text: "change", at: [1.85, -1.4], small: true, tone: "purple", name: "change 1" },
        { text: "second ball", at: [4.1, 1.5], tone: "orange", name: "second" }, { arrow: [[3.2, 0], [3.2, -0.6]], is: 0.6, tone: "orange", name: "second" }, { arrow: [[4.1, 0], [4.1, 0.6]], is: 0.6, tone: "orange", name: "second" }, { arrow: [[5, -0.6], [5, 0.6]], is: 1.2, weight: "thick", tone: "purple", name: "change 2" }, { text: "1.2 m w", at: [5, 0.93], tone: "purple", name: "number" }, { text: "before", at: [3.2, -1.4], small: true, tone: "orange", name: "second" }, { text: "after", at: [4.1, -1.4], small: true, tone: "orange", name: "second" }, { text: "change", at: [5.05, -1.4], small: true, tone: "purple", name: "change 2" },
      ],
    }, lines: [
      { do: "First ball: m w before, −m w after", why: "It comes across at w and goes back at w in the opposite direction.", point: ["first"] },
      { do: "Change: 2 m w", why: "It has to lose m w just to stop, and then gain m w the other way.", point: ["first", "+change 1"] },
      { do: "Second ball, for its own rider: w", why: "The balls are identical, so someone riding beside the second one sees exactly what you see beside yours." },
      { do: "Second ball, for you: w √(1 − v²)", why: "But that rider is rushing past you at v, so you see everything sideways over there in slow motion.", ask: "How fast does that ball come across for you?", point: ["+second"] },
      { do: "Change: 2 m w √(1 − v²)", why: "This ball's sideways motion gets reversed too, so again we count it twice.", point: ["second", "+change 2"] },
      { do: "At v = 0.8: 2 m w and 1.2 m w", why: "The root is √(1 − 0.64) = 0.6. The two changes were supposed to be equal and opposite, and they aren't.", point: ["change 1", "change 2", "+number"] },
    ], end: "So either momentum isn't conserved, or it isn't quite mass times speed." },
    { kind: "work", title: "One change repairs it", body: [
      "Conservation of momentum has never let us down, so let's keep the law and change the formula. What would the fast ball's momentum have to be to make the two changes equal?",
    ], sketch: { after: 1,
      kind: "free", shows: "The momentum of the fast ball as an arrow. The old one, m v, is short. If only its part across grew, the arrow would point another way. If the whole arrow grows, it keeps its direction", rough: "The part across is drawn much too large.",
      points: { O: [0, 0], M: [3, 0.9], W: [3, 1.5], P: [5, 1.5] },
      parts: [
        { line: [[0, 0], [5.2, 0]], dash: true, tone: "quiet", name: "line" }, { arrow: "O M", tone: "blue", weight: "thick", name: "m v" }, { arrow: "O P", tone: "orange", weight: "thin", name: "p" }, { text: "p", at: [4.6, 1.72], tone: "orange", name: "p" }, { text: "m v", at: [1.9, 0.27], tone: "blue", name: "m v" },
        { arrow: "M W", tone: "purple", name: "across" }, { text: "across", at: [3.05, 1.76], tone: "purple", name: "across" }, { line: "O W", dash: true, tone: "ink", name: "wrong" }, { text: "wrong way", at: [1.15, 1.12], name: "wrong" },
      ],
    }, lines: [
      { do: "2 m w √(1 − v²) × 1/√(1 − v²) = 2 m w", why: "If the fast ball's momentum is larger by 1/√(1 − v²), the root cancels and the two changes match.", point: ["m v", "across"] },
      { do: "First ball: nothing changes", why: "To be fair, the first ball has to get the same kind of factor, with its own speed. But its speed is only the tiny w, so its factor is as good as 1." },
      { do: "The whole arrow gets longer", why: "We've only looked at the sideways part so far. But momentum has to point the way the ball is going. If only the sideways part grew, the arrow would swing off in the wrong direction, like the dotted line, so the forward part must grow by the same factor.", point: ["m v", "+wrong", "+p"] },
      { do: "p = m v/√(1 − v²/c²)", why: "Here it is with v back in ordinary units. This is the momentum of anything, at any speed.", point: ["p"] },
    ], end: "It's Newton's m v, multiplied by the same γ that slows down clocks. Experiments with fast particles have confirmed it very precisely." },
    { kind: "read", title: "Why you cannot catch light", body: [
      "Force is still the rate at which momentum changes. So if you keep pushing on something with a steady force, its momentum keeps growing steadily, with no limit.",
      "Its speed is another matter. As v gets close to c, the bottom of the formula gets close to zero, so a tiny bit of extra speed accounts for a huge amount of extra momentum. The faster the thing goes, the less speed each push adds, and it never gets to c.",
      "Many books say instead that the mass grows with speed, as m/√(1 − v²/c²), so the object gets harder and harder to speed up. That's a fair way to put it. But most physicists today use the word mass for the mass at rest, which never changes, and so will we.",
    ] },
    { kind: "read", title: "A billiard table shows it too", body: [
      "You can see the new momentum at work in the angle between two balls after a hit. Start on a pool table. When a billiard ball hits an identical ball at rest, a little off center, the two always go off at a right angle to each other. Pool players rely on that, and we can get it from Newton's rules.",
      "Call the speed before the hit v and the speeds after it v₁ and v₂. The masses are equal, so conservation of momentum says that the arrows v₁ and v₂, put tip to tail, add up to v, and the three make a triangle. The balls are hard, so hardly any energy is lost, and ½ m v² = ½ m v₁² + ½ m v₂². Cancel the ½ m and you have v² = v₁² + v₂². That's Pythagoras, so the angle between v₁ and v₂ has to be 90 degrees.",
      "Now fire a proton at 99.6% of light speed at a proton at rest. If they come out sharing the motion evenly, Newton says 45 degrees on each side, 90 in all. In fact they come out only about 44 degrees apart, which is just what the new momentum predicts. We'll work that out later, once we have the energy to go with it.",
    ], sketch: { after: 2,
      kind: "arrows", arrows: [{ label: "v₁", to: [3.2, 2.4], tone: "blue" }, { label: "v₂", to: [1.8, -2.4], tone: "purple" }], chain: true, both: true, sum: "v", also: [{ angle: ["start", "v₁", "sum"] }, { angle: ["v₁", "start", [1.8, -2.4]] }]
    } },
    { kind: "work", title: "What a small push gives", body: [
      "If momentum has a new formula, energy needs one too, because a push gives an object both at once. That's also how we'll find it: we'll see what a push does to each of them and compare.",
      "So take something moving at speed v, and push it forward with a force F for a very short time.",
    ], sketch: { after: 2,
      kind: "free", shows: "A block that moves to the right at the speed v. A force F pushes it from behind, and meanwhile it goes a short distance", rough: "The distance is drawn much too long.",
      parts: [
        { ground: [[-2.1, 0], [4.3, 0]] }, { line: [[-0.5, 0], [0.5, 0], [0.5, 1], [-0.5, 1]], closed: true, dash: true, tone: "blue", name: "start" }, { line: [[2, 0], [3, 0], [3, 1], [2, 1]], closed: true, fill: true, tone: "blue", name: "end" },
        { arrow: [[-1.9, 0.5], [-0.6, 0.5]], tone: "orange", weight: "thick", label: "F", side: "above" }, { arrow: [[3.1, 0.5], [4.2, 0.5]], tone: "purple", label: "v", side: "above" }, { span: [[-0.5, 0], [2, 0]], away: -28, label: "distance" },
      ],
    }, lines: [
      { do: "energy gained = F × distance", why: "The energy it gains is the work we do on it.", point: ["F", "distance"] },
      { do: "momentum gained = F × time", why: "Force is the momentum gained each second.", point: ["F"] },
      { do: "energy gained/momentum gained = distance/time = v", why: "Divide one by the other and the force drops out. What's left is distance over time, which is the speed.", point: ["distance", "v"] },
      { do: "energy gained = v × momentum gained", why: "This has to be true for every small push, whether the thing is slow or fast." },
      { do: "5 × 1 = 5 joules", why: "Try it on a cart rolling at 5 m/s. Push with 10 N for a tenth of a second, and it gains 1 kg·m/s of momentum. Meanwhile it rolls half a meter, so you do 10 × 0.5 = 5 joules of work, and the two sides agree." },
    ], end: "So we're looking for an energy that grows in exactly this way when the momentum is the new one." },
    { kind: "work", title: "Where E = mc² comes from", body: [
      "The last lesson left us with a good guess, E = m c²/√(1 − v²/c²). It worked at low speeds. Does it also pass our test with the pushes, at any speed?",
      "The trouble is that E and p both have the speed buried under a root, which makes them hard to compare. So first let's find a relation between them that doesn't have the speed in it at all. Squaring both gets rid of the roots.",
    ], lines: [
      { do: "E² = m² c⁴/(1 − v²/c²)", why: "Square the top and the bottom, and the root is gone." },
      { do: "(p c)² = m² v² c²/(1 − v²/c²)", why: "Do the same with p. We multiply it by c first, so that both of our quantities are energies." },
      { do: "E² − (p c)² = (m² c⁴ − m² v² c²)/(1 − v²/c²)", why: "The bottoms are the same, so we can subtract one from the other." },
      { do: "Top: m² c⁴ (1 − v²/c²)", why: "Pull m² c⁴ out in front, and what's left is the very same bracket that we have on the bottom." },
      { do: "E² − (p c)² = m² c⁴", why: "The brackets cancel, and the speed goes with them.", ask: "What happens to the bracket now?" },
      { do: "1.25² − 0.75² = 1.5625 − 0.5625 = 1", why: "Let's check it with m = 1, c = 1 and v = 0.6. The root is 0.8, so E = 1/0.8 = 1.25 and p = 0.6/0.8 = 0.75. It works." },
    ], end: "So E² is always (p c)² plus a number that stays the same no matter how fast the thing is going." },
    { kind: "read", title: "Energy as the long side of a triangle", body: [
      "That looks like Pythagoras again, so we can draw it. Make a right triangle with short sides m c² and p c, and the long side is E.",
      "The side m c² never changes. The side p c is zero when the thing is at rest, and every push makes it longer. That makes E longer too, but not by as much, as the dotted lines show.",
      "How much longer? That's exactly what we need to know. The energy gained is supposed to be v times the momentum gained, so let's see whether the triangle obeys.",
    ], sketch: { after: 1,
      kind: "triangle", base: 4, high: 3, labels: { base: "m c²", high: "p c", long: "E" }, also: [{ line: ["C", [4, 5]], dash: true, tone: "orange", label: "a push", side: "right" }, { line: ["A", [4, 5]], dash: true, tone: "orange", label: "new E", side: "left" }]
    } },
    { kind: "work", title: "Put the formula to the test", body: [
      "Give the thing a small push. Its momentum grows by a little bit q, and its energy by a little bit e. Is e equal to v times q?",
    ], lines: [
      { do: "E² grows by 2 E e", why: "The new square is (E + e)² = E² + 2 E e + e². For a small push e² is far smaller than the rest, so we can ignore it." },
      { do: "(p c)² grows by 2 p c² q", why: "The same thing happens to p², which grows by 2 p q, and here it's multiplied by c²." },
      { do: "2 E e = 2 p c² q", why: "The difference between E² and (p c)² never changes, so both have to grow by the same amount." },
      { do: "e = (p c²/E) q", why: "Divide by 2 E to get the energy gained by itself." },
      { do: "p c²/E = v", why: "Put in the formulas for p and E. The masses, the c² and the roots all cancel, and only v is left." },
      { do: "e = v q", why: "And that's what we were hoping for." },
    ], end: "The energy gained is v times the momentum gained, at every speed. So E = m c²/√(1 − v²/c²) isn't a guess anymore. It's the energy that goes with the new momentum." },
    { kind: "read", title: "Energy while doing nothing", body: [
      "Now see what the formula says about something that's just sitting there. Put v = 0, and the root is 1. The energy isn't zero. It's",
      "E = m c²",
      "An object at rest has energy just because it has mass.",
      "What happened to Newton's ½ m v²? It's still in there. In the last lesson we found that when v is small, 1/√(1 − v²/c²) is very close to 1 + ½ v²/c². Even at a tenth of light speed the exact number is 1.00504, and the approximation gives 1.005. Multiply by m c² and you get m c² + ½ m v².",
      "So the kinetic energy we've used all along is a thin layer on top of an enormous store. Nobody had noticed the store because nothing in everyday life changes it enough to see.",
    ] },
    { kind: "read", title: "Is the store real?", body: [
      "We should be careful, though. Our argument with the pushes only tells us how energy changes. If you added a million joules to every energy in the world, all the changes would stay the same. Heights work like that too: you can measure from the floor or from sea level, and each stair is just as high.",
      "So we haven't shown that the m c² of something at rest means anything. It might just be a number that comes along for the ride. To show that it's real, we'd have to see some mass appear or disappear, and see energy pay for it. We'll do that soon, with two lumps of clay.",
      "Before that, let's look at what the new energy says about speed.",
    ] },
    { kind: "try", title: "Pay for speed", body: ["Suppose you can buy speed, and you pay in energy, measured in units of the object's own m c². See how much speed your energy gets you, by Newton's rule and in the real world."], demo: { plot: "speedcost" },
      saw: "The two curves start out together. Then Newton's climbs past light speed, while the real one bends over. A kinetic energy of 1 m c² buys you 0.866 of light speed, because then the total is 2 m c², the root has to be 1/2, and v² = 1 − 1/4 = 0.75. Pay ten times as much and you only get to 0.996. In the 1960s this was tested directly, by timing electrons over a measured distance, and they followed the real curve." },
    { kind: "ask", question: "An electron is already at 99.99% of light speed. You double its energy. What happens to its speed?", answer: 1, options: [
      { text: "It doubles as well", why: "That would take it far past the speed of light." },
      { text: "It goes up a tiny bit", why: "Right. It goes from 99.99% to about 99.9975% of light speed. Its momentum about doubles, but there's hardly any speed left to gain." },
      { text: "It stays exactly as it was", why: "It does gain a little speed, along with twice the momentum." },
    ] },
    { kind: "read", title: "Heat has mass", body: [
      "Now let's make some mass. Two identical lumps of clay fly at each other, each at speed v. They hit, stick together, and stop. What's the mass of the big lump?",
      "It seems obvious that two 1 kilogram lumps make 2 kilograms. But we've been fooled by obvious things before, so let's not assume it. Conservation of momentum can tell us.",
      "The trouble is that the total momentum is zero before the crash and zero after it, whatever the mass is. So we'll watch it while moving. You drift slowly down the page past the crash, at a small speed s. To you, everything out there drifts up the page at s, and now there's some momentum to compare.",
    ], sketch: { after: 3,
      kind: "free", shows: "The crash from above. Two equal lumps fly at each other at the speed v. You drift past at right angles to that, slowly, at the speed s",
      parts: [
        { thing: "ball", at: [-2.6, 0], size: 0.8, name: "lumps" }, { thing: "ball", at: [2.6, 0], size: 0.8, name: "lumps" }, { text: "m", at: [-2.6, 0.72], tone: "orange", name: "lumps" }, { text: "m", at: [2.6, 0.72], tone: "orange", name: "lumps" }, { arrow: [[-2.05, 0], [-0.55, 0]], tone: "orange", label: "v", side: "above", name: "v" }, { arrow: [[2.05, 0], [0.55, 0]], tone: "orange", label: "v", side: "above", name: "v" },
        { thing: "eye", at: [0, -1.25], size: 0.85, tone: "blue", label: "you", side: "right", name: "you" }, { arrow: [[0, -1.65], [0, -2.35]], tone: "blue", label: "s", side: "right", name: "s" },
      ],
    } },
    { kind: "work", title: "Weigh the big lump", body: [
      "We're drifting past, and we count only the momentum up the page.",
    ], sketch: { after: 1,
      kind: "pair", names: ["Before", "After"], rough: "The slow drift s is drawn much too large.",
      left: { kind: "free", shows: "For you the two small lumps fly toward each other at v, and both also drift up the page at s", parts: [
        { arrow: [[-1.3, 0], [-0.25, 0]], tone: "quiet", label: "v", side: "below", name: "v" }, { arrow: [[1.3, 0], [0.25, 0]], tone: "quiet", label: "v", side: "below", name: "v" }, { arrow: [[-1.3, 0], [-1.3, 1.1]], tone: "purple", label: "s", side: "right", name: "one" }, { arrow: [[1.3, 0], [1.3, 1.1]], tone: "purple", label: "s", side: "left", name: "two" }, { thing: "ball", at: [-1.3, 0], size: 0.62, name: "one" }, { text: "m", at: [-1.3, -0.62], tone: "orange", name: "one" }, { thing: "ball", at: [1.3, 0], size: 0.62, name: "two" }, { text: "m", at: [1.3, -0.62], tone: "orange", name: "two" },
      ] },
      right: { kind: "free", shows: "The big lump only drifts up the page at s", parts: [
        { arrow: [[0, 0], [0, 1.1]], tone: "purple", label: "s", side: "right", name: "big" }, { thing: "ball", at: [0, 0], size: 0.84, name: "big" }, { text: "M", at: [0, -0.72], tone: "orange", name: "big" },
      ] },
    }, lines: [
      { do: "One small lump: m s/√(1 − v²/c²)", why: "Momentum is mass times velocity times γ. We want the part up the page, so the velocity is s, but γ depends on the lump's whole speed. That's v, because the tiny s adds almost nothing to it.", point: ["left.one"] },
      { do: "Both: 2 m s/√(1 − v²/c²)", why: "Both lumps drift the same way for us, so these add up.", point: ["left.one", "left.two"] },
      { do: "The big lump: M s", why: "It only has the slow drift, so its γ is 1. M is the mass we're looking for.", point: ["right.big"] },
      { do: "M s = 2 m s/√(1 − v²/c²)", why: "The momentum has to be the same before and after.", point: ["left.one", "left.two", "right.big"] },
      { do: "M = 2 m/√(1 − v²/c²)", why: "The s cancels, so it doesn't matter how fast we were drifting." },
    ], end: "The root is less than 1, so M is more than 2 m. The big lump has more mass than the two small ones had at rest!" },
    { kind: "work", title: "What was added?", body: [
      "Where did the extra mass come from? The lumps flew in with kinetic energy, and when they stopped, that energy turned into heat inside the big lump. Let's compare the two amounts.",
    ], lines: [
      { do: "m c²/√(1 − v²/c²) − m c²", why: "The kinetic energy of one lump is all the energy it has, minus what it would have at rest." },
      { do: "2 m c²/√(1 − v²/c²) − 2 m c²", why: "There are two lumps." },
      { do: "M c² − 2 m c²", why: "We've just seen that 2 m divided by the root is M, so the first term is simply M c²." },
      { do: "kinetic energy = (M − 2 m) c²", why: "Pull the c² out, and what's left is the mass that was added." },
      { do: "extra mass = kinetic energy/c²", why: "Divide by c² to get the extra mass by itself." },
    ], end: "So the extra mass is exactly the kinetic energy divided by c². You can put it another way: add up m c²/√(1 − v²/c²) for all the pieces, and the total is the same before and after. That's the old conservation of energy, with mass now included." },
    { kind: "read", title: "Any energy at all", body: [
      "Now we have what we were missing. New mass appeared, and it cost exactly c² joules for each kilogram. So the m c² of an object at rest isn't just a number that comes along for the ride. Soon we'll see mass disappear too, and in one case all of it.",
      "Notice that we never said what the clay was made of, or what the heat was doing in there. So the result holds for any kind of energy inside an object. A hot cup of coffee has more mass than the same cup cold, and a wound-up spring has more than a loose one.",
      "You won't catch it on a scale, though. Because c² is so huge, the hot coffee is heavier by less than a millionth of a milligram.",
    ] },
    { kind: "number", question: "Two lumps of 1 kg each hit head-on, each at 0.6 of light speed, where √(1 − v²/c²) = 0.8. They stick, and nothing escapes, not even heat. What is the mass of the big lump?", answer: 2.5, unit: "kg", hint: "Each lump counts for 1 ÷ 0.8 kg.", why: "2 × 1.25 = 2.5 kg, so there's half a kilogram of heat in there. In real life, of course, clay with that much heat in it would blow apart, hotter than the inside of a star. Once all the heat had leaked away, you'd have 2 kg again." },
    { kind: "number", question: "How many joules are in 1 kg of matter? Use c = 300,000,000 m/s and answer in units of 10¹⁶ J.", answer: 9, unit: "× 10¹⁶ J", hint: "c² = 9 × 10¹⁶.", why: "1 × 9 × 10¹⁶ J. A large power plant takes about three years to produce that much." },
    { kind: "ask", question: "The Sun shines by turning hydrogen into helium. Where does the light's energy come from?", answer: 0, options: [
      { text: "From a small part of the hydrogen's mass", why: "Right. The helium has about 0.7% less mass than the hydrogen that went into it, and the missing mass leaves as light and heat. The Sun gets about 4 million tonnes lighter every second." },
      { text: "From hydrogen that burns in oxygen", why: "There isn't nearly enough oxygen, and a fire that size would have gone out long ago." },
      { text: "From new energy that's created on the spot", why: "Energy is never created. Compare the mass that goes in with the mass that comes out." },
    ] },
    { kind: "read", title: "Weigh first, understand later", body: [
      "This is what makes E = m c² so useful. Suppose a uranium nucleus splits, and you want to know how much energy comes out. You don't have to understand what's going on inside. Weigh the uranium, weigh the pieces, and multiply the difference by c².",
      "The pieces turn out to be about a thousandth lighter, so when a kilogram of uranium splits, a little less than a gram goes missing. A whole gram would be 0.001 × 9 × 10¹⁶ = 9 × 10¹³ joules, and the real amount is about 8 × 10¹³. A kilogram of coal gives you about 30 million joules, so the uranium beats it by a factor of nearly three million.",
      "People could work out this energy from the masses alone, before anyone had released it on a large scale.",
    ] },
    { kind: "read", title: "Can we get all of it?", body: [
      "Uranium gives up only a thousandth of its m c². Any old stone has as much m c² in each kilogram as uranium does, and yet it just lies there. The formula tells you how much there is, not how to get it out, and nobody knows a practical way to get all of it.",
      "Nature does know a way. Every kind of charged particle has an antiparticle, with the same mass and the opposite charge. When an electron meets its antiparticle, both of them can vanish, and all of their m c² flies off as light.",
    ] },
    { kind: "read", title: "Two lines worth keeping", body: [
      "If you work with fast particles, two formulas will save you a lot of trouble. We already have the first one. Just move p c to the other side:",
      "E² = (p c)² + (m c²)²",
      "For the second, compare p = m v/√(1 − v²/c²) with E = m c²/√(1 − v²/c²). The only difference is a v where the other has c². So multiply E by v, divide by c², and you have the momentum:",
      "p = E v/c²",
      "For slow things E is almost exactly m c², and this turns back into m v.",
      "With these two you can get from energy to momentum to speed and back again, without ever touching the root.",
    ] },
    { kind: "work", title: "Going deeper: Back to the two protons", body: [
      "Let's use them to settle the question we left on the billiard table. A proton at 99.6% of light speed hits a proton at rest, and they share the motion evenly. What's the angle between them afterward?",
      "To keep the numbers simple, we'll measure energy in units of m c² and momentum in units of m c. Then the first formula is just E² = p² + 1.",
    ], sketch: { after: 2,
      kind: "free", shows: "The momentum of the two protons after the hit: two arrows of the length 6.02, one on each side of the forward direction. Their forward parts are 5.575 each",
      points: { O: [0, 0], F: [5.575, 0], A: [5.575, 2.27], B: [5.575, -2.27] },
      parts: [
        { arrow: [[-2.6, 0], [-0.25, 0]], tone: "quiet", label: "comes in", side: "above", name: "in" }, { arrow: "O A", is: 6.02, tone: "orange", weight: "thick", name: "one" }, { arrow: "O B", is: 6.02, tone: "blue", weight: "thick", name: "two" }, { text: "6.02", at: [2.6, 1.55], tone: "orange", name: "length 1" }, { text: "6.02", at: [2.6, -1.55], tone: "blue", name: "length 2" }, { line: "O F", is: 5.575, dash: true, tone: "ink", name: "forward" }, { text: "5.575", at: [4.55, 0.4], name: "forward" }, { line: "F A", dash: true, tone: "quiet", name: "forward" },
        { angle: ["F", "O", "A"], label: "22°", tone: "purple", name: "up" }, { angle: ["B", "O", "F"], label: "22°", tone: "purple", name: "down" },
      ],
    }, lines: [
      { do: "E = 11.2 and p = 11.15", why: "For the fast proton E is 1/√(1 − 0.996²) = 11.2. The second formula, with c = 1, gives its momentum: 11.2 × 0.996 = 11.15." },
      { do: "Each one after: (11.2 + 1)/2 = 6.1", why: "The proton at rest has an energy of 1, and the two of them share the total evenly." },
      { do: "p of each: √(6.1² − 1) = 6.02", why: "This is the first formula, solved for p.", point: ["one", "two", "+length 1", "+length 2"] },
      { do: "Forward part of each: 11.15/2 = 5.575", why: "The two forward parts have to add up to the momentum that came in. The sideways parts are opposite and cancel.", point: ["one", "length 1", "+forward"] },
      { do: "cos of the angle: 5.575/6.02 = 0.926", why: "The forward part of an arrow is its length times the cosine of its angle, and a cosine of 0.926 means 22 degrees.", point: ["one", "length 1", "forward", "+up"] },
      { do: "22 + 22 = 44 degrees", why: "One proton goes off to each side.", point: ["one", "two", "up", "+down"] },
    ], end: "Newton says 90 degrees, and experiments say 44. The faster the first proton is, the narrower the angle gets." },
    { kind: "read", title: "Particles with no mass", body: [
      "Now that we have formulas without the root, we can ask something strange. Could a particle have no mass at all? Put m = 0 into the first formula, and it says E² = (p c)², so",
      "E = p c",
      "In the triangle, the bottom side has shrunk to nothing, and E lies right along p c.",
      "For the speed we use the second formula, p = E v/c². Put in p c for E and you get p = p v/c, which can only be true if v = c. So such a particle can carry energy and momentum, but it has to move at the speed of light, always. It can't slow down even a little, and it can never rest.",
      "Photons, the particles of light, are like that. When a photon loses energy it doesn't slow down. It gets redder, because color is how light shows its energy: a blue photon has more, and a red one has less.",
    ], sketch: { after: 3,
      kind: "pair", names: ["With mass", "Without mass"],
      left: { kind: "free", shows: "The triangle of energies of a thing with mass. The bottom side is m c², the vertical side p c, and the long side E", points: { A: [0, 0], B: [1.7, 0], C: [1.7, 3] }, parts: [
        { line: "A B C", closed: true, fill: true, weight: "none", tone: "blue", name: "triangle" }, { line: "A B", tone: "purple", weight: "thick", label: "m c²", side: "below" }, { line: "B C", tone: "blue", weight: "thick", label: "p c", side: "right" }, { line: "A C", tone: "orange", weight: "thick", label: "E", side: "left" }, { angle: "A B C" },
      ] },
      right: { kind: "free", shows: "Without mass there is no bottom side. E and p c are one and the same vertical line", parts: [
        { line: [[0, 0], [0, 3]], tone: "blue", weight: "thick", label: "p c", side: "right" }, { line: [[-0.09, 0], [-0.09, 3]], tone: "orange", weight: "thick", label: "E", side: "left" },
      ] },
    } },
    { kind: "read", title: "Which particles have none?", body: [
      "The formulas allow particles with no mass, but they don't tell us which ones those are. We have to measure, and we can be surprised.",
      "Neutrinos pour out of the Sun, and for a long time people thought they had no mass. Then, around the year 2000, experiments showed that they change from one kind into another on the way. But changing takes time, and a clock moving at the speed of light would stand still, because γ grows without limit there. For a particle without mass, no time would pass at all. So if neutrinos change, they must have some mass.",
      "It's tiny, less than a millionth of the electron's mass, and nobody has managed to measure it yet.",
    ] },
    { kind: "try", title: "Turn the mass down to nothing", body: ["The curve shows the energy of a particle for every momentum, and the straight line is for light. Turn the mass down, then turn the momentum up, and watch what happens to the speed."], demo: { plot: "massshell" },
      saw: "At zero momentum the energy is just m c². As the momentum grows, the curve bends toward the line for light, because the mass matters less and less. When the mass is 0 the curve and the line are the same, and the speed is 1 at every energy." },
    { kind: "read", title: "One particle becomes two", body: [
      "We've seen mass turn into light. It can also turn into motion, and with our two formulas we can follow every bit of it.",
      "A joule is much too big for single particles, so physicists use the MeV, which is the energy an electron gains from a million volts. It's 1.6 × 10⁻¹³ joules. They give masses in the same unit, by quoting m c². So when we say the electron has 0.511 MeV, we mean that's the energy you'd get if all of its mass turned into light.",
      "A particle called the neutral kaon has 498 MeV, and a pion has 140. A kaon sitting still can break up into two pions. How fast do they fly off?",
    ] },
    { kind: "work", title: "How fast do the two pions fly?", body: [
      "The kaon brings 498 MeV, and each pion has a mass of 140 MeV. All we need now is conservation of energy and momentum. The triangle in the drawing is our energy triangle again, for one of the pions.",
    ], sketch: { after: 1,
      kind: "pair", names: ["Back to back", "One pion, in MeV"],
      left: { kind: "free", shows: "The kaon was at rest in the middle. Two pions fly off from there in opposite directions, with equal arrows", parts: [
        { circle: [0, 0], r: 0.34, dash: true, tone: "quiet", name: "kaon" }, { text: "kaon", at: [-0.75, 0.55], tone: "quiet", name: "kaon" }, { arrow: [[0.12, 0.22], [0.75, 1.4]], tone: "orange", name: "pions" }, { arrow: [[-0.12, -0.22], [-0.75, -1.4]], tone: "orange", name: "pions" }, { text: "pion", at: [1.0, 0.7], tone: "orange", name: "pions" }, { text: "pion", at: [-1.0, -0.7], tone: "orange", name: "pions" },
      ] },
      right: { kind: "triangle", base: 140, high: 205.9, labels: { base: "140", high: "p c", long: "249" } },
    }, lines: [
      { do: "Momentum: 0 before, 0 after", why: "The kaon was at rest, so the pions have to fly off back to back with equal momentum. Since they have the same mass, their speeds are equal too.", point: ["left.kaon", "left.pions"] },
      { do: "498/2 = 249 MeV for each", why: "The total energy doesn't change, and the two pions are alike, so each one gets half. Of that, 140 is its mass and the rest is motion.", point: ["left.pions", "+right.long"] },
      { do: "(p c)² = 249² − 140²", why: "This is E² = (p c)² + (m c²)², solved for the momentum.", ask: "We know E and m c² of a pion. Which formula gives us its momentum?", point: ["right.base", "right.high", "right.long"] },
      { do: "62,001 − 19,600 = 42,401", why: "Now we just work out the squares." },
      { do: "p = 206 MeV/c", why: "The root of 42,401 is 206, so p c is 206 MeV. Physicists leave the c where it is and quote the momentum in MeV/c.", point: ["right.high"] },
      { do: "v = 206/249 = 0.83 of light speed", why: "The second formula, p = E v/c², tells us that v/c is p c divided by E.", point: ["right.high", "right.long"] },
    ], end: "We found the speed without knowing anything about the forces that broke the kaon apart." },
    { kind: "read", title: "Were the pions inside all along?", body: [
      "It's tempting to think that the kaon was two pions stuck together. But the same kind of kaon can also break up into three pions, or into other things altogether, so it can't simply have been made of any of them.",
      "Mass doesn't count the parts inside a thing. What stays the same when the kaon breaks up is the total energy, and the pions are made out of that.",
    ] },
    { kind: "number", question: "A neutral kaon at rest has 498 MeV. It breaks up into two pions of 140 MeV each. How much kinetic energy does each pion get?", answer: 109, unit: "MeV", hint: "The masses of the pions use up 280 of the 498. The two pions share the rest.", why: "498 − 280 = 218, and half of that is 109 MeV. Nearly half of the kaon's mass has turned into motion." },
    { kind: "ask", question: "To make new heavy particles, physicists smash two beams into each other head-on. Why not shoot one beam at a block of metal, which is far easier?", answer: 0, options: [
      { text: "With one beam, most energy has to stay in motion", why: "Right. One beam brings momentum with it, so everything has to keep moving after the crash, and the energy of that motion can't become mass. When two equal beams meet head-on, the total momentum is zero and all of the energy is available. To match the largest collider by hitting protons at rest, you'd need about 14,500 times the energy per proton." },
      { text: "Head-on, the beams meet at twice the speed of light", why: "Use the rule for adding speeds. Seen from one beam, the other one still comes in slower than light." },
      { text: "In a block of metal, energy is not conserved", why: "Energy is conserved in both cases. The question is how much of it is free to become mass." },
    ] },
    { kind: "read", title: "How little we put in", body: [
      "Look back at how little we started with. We assumed that you can't detect steady motion, that light has the same speed for everyone, and that momentum is conserved. Everything else followed from working out what those three things mean together, and it led us all the way to what makes the Sun shine.",
      "It isn't only on paper, either. Every laboratory that works with fast particles uses these formulas every day, and they keep giving the right answers.",
    ] },
    { kind: "read", title: "What we don't know", body: [
      "Still, E = m c² doesn't tell us why a thing has the mass it has. Why is the proton 1836 times heavier than the electron?",
      "We understand part of the answer. Most of the proton's mass is the energy of the things moving around inside it, just like the heat in our lump of clay.",
      "The electron is a different story. As far as we know it has nothing inside. Today's theory says it gets its mass from the Higgs field, which fills all of space, and the particle that goes with that field was found in 2012. But the theory doesn't say how strongly each kind of particle should feel the field. We have to measure that, and nobody knows how to calculate it.",
    ] },
  ],
  recap: [
    "You can't detect steady motion from inside. You can detect spinning and turning around, and that's why the traveling twin really does come home younger.",
    "Speeds along one line combine as (w + v)/(1 + w v), and the result never gets past light speed.",
    "Momentum is p = m v/√(1 − v²/c²). It can grow without limit, but the speed can't.",
    "An object at rest has the energy E = m c², and any energy stored inside it adds to its mass.",
    "The Sun and nuclear power plants run on small losses of mass.",
    "For everything, E² = (p c)² + (m c²)². Without mass, E = p c and the speed is always c.",
    "What comes next is space-time, a single map where time, distance, energy and momentum all fit together.",
  ],
};
