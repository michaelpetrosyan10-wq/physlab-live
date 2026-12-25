import type { Lesson } from "../types";

export const LESSON: Lesson = {
  slug: "relativistic-energy", title: "Mass and energy", question: "What does E = mc² mean?", minutes: 74,
  description: "Learn what E = mc² means and where it comes from, why nothing outruns light, how fast speeds add, and the twin paradox, with worked numbers.",
  steps: [
    { kind: "read", title: "Is everything relative?", body: [
      "People sum up Einstein by saying “everything is relative”. Some add that this was obvious all along: of course you cannot talk about motion without saying motion compared with what. If that were all, relativity would be a remark about words, and nobody would need an experiment.",
      "But look closer. Shut yourself in a cabin with no windows. If the cabin glides steadily in a straight line, nothing you do inside will show that it moves. If the cabin spins, you know at once: you are pressed outward, and a rolling ball curves. Your body and the ball would like to go straight on, and the walls turn away under them.",
      "A long pendulum in a closed hall slowly changes its line of swing. Nothing pushes it sideways. It keeps its line, and it is the floor that turns under it. The sketch shows the hall from above, with a chalk line on the floor. So the pendulum shows that the Earth turns, though nobody looked at a star. Not every kind of motion is relative.",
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
      "So the principle says something exact. Steady motion in a straight line cannot be found out from inside, by any experiment whatever. The world did not have to be built that way. Thinking alone cannot settle it. People tested it, and that is the only reason to believe it.",
    ] },
    { kind: "read", title: "Spinning compared with what?", body: [
      "One puzzle is left over. If a spin shows from inside, then it is a spin compared with what?",
      "As well as anyone can measure, a thing that does not spin keeps still against the most distant galaxies. The line of the pendulum stays with them, while the Earth turns. Is that because they are there? Would a spin still show in a universe with nothing else in it?",
      "Nobody can empty the universe to try, and the question is not settled.",
    ] },
    { kind: "ask", question: "You wake up in a sealed ship far from any star. Which of these could you find out without looking outside?", answer: 2, options: [
      { text: "How fast the ship is gliding", why: "Steady gliding shows up in no experiment on board. The question has no answer until you say “compared with what”." },
      { text: "Nothing at all, since all motion is relative", why: "That slogan goes too far. Only steady motion in a straight line is impossible to detect from inside." },
      { text: "Whether the ship is spinning", why: "Right. Let go of a ball away from the middle of the ship. If the ship spins, the ball drifts off to the wall." },
    ] },
    { kind: "read", title: "The traveling twin", body: [
      "Moving clocks run slow, by the factor 1/√(1 − v²). It is the γ of the last lesson. It looks shorter because here v is the speed as a share of the speed of light, so 0.6 means 60% of it. Then c is 1, and there is no need to write it.",
      "Now send one twin away at high speed, and let her turn around and come back. Her heartbeat and her watch ran slow together, so she comes home younger than the brother who stayed.",
      "Say she is away for 10 years by his clock, always at 0.6. The root √(1 − 0.36) is 0.8, and the factor is 1/0.8 = 1.25. While his clock counts 10 years, hers counts only 10/1.25 = 8. They were born on the same day, and when she steps out of the ship she is two years younger than he is.",
    ] },
    { kind: "read", title: "Travelers who come home young", body: [
      "It is not only a story. Particles called muons, when they sit still, last about 2 millionths of a second on average. In a ring at the CERN laboratory they were sent round and round at 99.94% of light speed, always coming back past the same spot.",
      "What does the factor say? 0.9994 squared is 0.9988. Take that from 1, and 0.0012 is left. Its root is 0.035, and 1/0.035 is about 29. And by the laboratory clocks they lasted about 29 times longer. They are travelers who come home young.",
      "Very exact clocks flown around the world show the effect too. There it is mixed with an effect of gravity, which makes a clock high up run a little faster. A much later lesson explains that. Both parts agree with the predictions.",
    ] },
    { kind: "read", title: "Can she not say the same of him?", body: [
      "People object. If motion is relative, why can the traveler not say that the Earth went away and came back? Then her brother would have to be the younger one. And they cannot both be younger than the other when they stand side by side.",
      "The way out: the two were not alike. She had to turn around, and she felt it, pressed into her seat while the ship stopped and set off for home. Her brother felt nothing.",
      "The principle speaks only about steady motion, and hers was not steady all the way. So it does not promise that the two must find the same.",
    ] },
    { kind: "number", question: "At 80% of light speed clocks run slow by 5/3. A trip takes 10 years by Earth clocks. How many years does the traveler age?", answer: 6, unit: "years", hint: "The traveler ages less, so divide 10 by 5/3.", why: "10 ÷ 5/3 = 6 years." },
    { kind: "read", title: "Let them count each other's birthdays", body: [
      "Let us check that trip with something nobody can argue about. Each twin sends a flash of light every year by their own clock, on every birthday. Each counts the flashes that arrive.",
      "Why flashes? When the two are far apart, they do not agree on what time it is “now” at the other place. But a flash that has arrived has arrived. And between saying goodbye and meeting again, every flash that was sent must also come in. So the counts must tell how many birthdays the other one really had.",
      "She flies at 80% of light speed. By his clock she goes out for 5 years and comes back for 5. The sketch is a map of the trip: his years go up the page, and the distance from home goes to the right. So his line runs straight up, and hers leans out and comes back. We first ask how often the flashes come in, and then we count them.",
    ], sketch: { after: 3,
      kind: "free", shows: "A map of the trip: distance to the right, and his years upward. He stays at home, so his line goes straight up from 0 to 10. Hers leans out to 4 light-years in year 5, and back to him in year 10",
      parts: [
        { line: [[0, 0], [0, 10]], tone: "blue", weight: "thick", name: "he" }, { line: [[0, 0], [4, 5]], tone: "orange", weight: "thick", name: "way out" }, { line: [[4, 5], [0, 10]], tone: "orange", weight: "thick", name: "way back" }, { text: "he stays", at: [-1.9, 7.2], tone: "blue", name: "he" }, { text: "she flies out", at: [4.6, 2.1], tone: "orange", name: "way out" }, { text: "she comes back", at: [5, 7.9], tone: "orange", name: "way back" },
        { line: [[0, 5], [4, 5]], dash: true, tone: "quiet", name: "turn" }, { text: "4 light-years", at: [6.35, 5], name: "turn" }, { text: "year 0", at: [-1.4, 0], name: "years" }, { text: "year 5", at: [-1.4, 5], name: "years" }, { text: "year 10", at: [-1.5, 10], name: "years" },
      ],
    } },
    { kind: "work", title: "How often a flash comes in", body: [
      "Watch from home while she moves away at 0.8. She sends one flash, and a year later by her own clock she sends the next. How long do we wait between the two? The sketch is a piece of the map. The gold dots are her flashes, and a gold line will be light on its way.",
    ], sketch: { after: 1,
      kind: "pair", names: ["Going away", "Coming back"],
      left: { kind: "free", shows: "Up goes the time at home. She sends the first flash as she leaves and the next one 5/3 years later, when she is 4/3 light-years off. That flash needs 4/3 years more to get home", parts: [
        { line: [[0, -0.2], [0, 3.2]], tone: "blue", name: "home" }, { line: [[0, 0], [1.6, 2]], tone: "orange", name: "ship" }, { text: "ship", at: [1.65, 2.2], tone: "orange", name: "ship" }, { dot: [0, 0], tone: "gold", size: 1.4, name: "first" }, { dot: [1.3333, 1.6667], tone: "gold", size: 1.4, name: "next" },
        { span: [[0, 0], [0, 1.6667]], away: 12, is: 1.6667, label: "5/3", name: "wait" }, { line: [[0, 1.6667], [1.3333, 1.6667]], is: 1.3333, dash: true, tone: "purple", label: "4/3", side: "below", name: "off" }, { arrow: [[1.3333, 1.6667], [0, 3]], tone: "gold", name: "light" }, { span: [[0, 1.6667], [0, 3]], away: 12, is: 1.3333, label: "4/3", name: "way" },
      ] },
      right: { kind: "free", shows: "Now she comes nearer. The first flash is sent 4/3 light-years from home and needs 4/3 years. The next one is sent 5/3 years later, when she is at home. So the two come in only 1/3 of a year apart", parts: [
        { line: [[0, -0.2], [0, 3.2]], tone: "blue", name: "home" }, { line: [[1.3333, 0], [0, 1.6667]], tone: "orange", name: "ship" }, { text: "ship", at: [1.25, 0.75], tone: "orange", name: "ship" }, { dot: [1.3333, 0], tone: "gold", size: 1.4, name: "light" }, { arrow: [[1.3333, 0], [0, 1.3333]], tone: "gold", name: "light" }, { dot: [0, 1.6667], tone: "gold", size: 1.4, name: "next" }, { span: [[0, 0], [0, 1.3333]], away: 12, is: 1.3333, label: "4/3", name: "way" }, { span: [[0, 1.3333], [0, 1.6667]], away: 12, is: 0.3333, label: "1/3", name: "wait" },
      ] },
    }, lines: [
      { do: "1/√(1 − 0.8²) = 1/0.6 = 5/3", why: "Her clock runs slow by this factor. So 5/3 of our years pass between two of her flashes.", point: ["left.first", "+left.wait", "left.next"] },
      { do: "0.8 × 5/3 = 4/3 light-years", why: "In that time she gets farther off: speed times time.", point: ["+left.off", "left.ship"] },
      { do: "4/3 years more on the way", why: "So the later flash has a longer way home, by 4/3 light-years. Light needs one year for each of them.", ask: "What does the longer way do to the later flash?", point: ["+left.light", "+left.way"] },
      { do: "5/3 + 4/3 = 9/3 = 3", why: "It was sent 5/3 years later and needs 4/3 years longer. Together: one flash arrives every 3 years.", point: ["left.wait", "left.way"] },
      { do: "Coming back: 5/3 − 4/3 = 1/3", why: "On the way back the distance shrinks instead. The later flash has a shorter way, so we take the 4/3 off. (On the right she sends the later flash just as she gets home, the upper dot.) One flash every third of a year: three flashes arrive each year.", point: ["+right"] },
    ], end: "For her it is the brother who moves, at the same 0.8, with a clock that runs slow by the same 5/3. As long as both move steadily, neither is special. So she must find the same two numbers for his flashes." },
    { kind: "work", title: "She counts his birthdays", body: [
      "She sits in the ship and counts the flashes from home. We need her own times for this, because she counts by her own clock. His flashes will be the gold lines.",
    ], sketch: { after: 1,
      kind: "free", shows: "The map of the trip with his flashes. He sends one each year. They run out from his line at a slant. Only one of them meets her on the way out, just as she turns. The other nine meet her on the way back",
      parts: [
        { line: [[0, 1], [4, 5]], tone: "gold", name: "one" }, { line: [[0, 2], [3.5556, 5.5556]], tone: "gold", name: "nine" }, { line: [[0, 3], [3.1111, 6.1111]], tone: "gold", name: "nine" }, { line: [[0, 4], [2.6667, 6.6667]], tone: "gold", name: "nine" }, { line: [[0, 5], [2.2222, 7.2222]], tone: "gold", name: "nine" }, { line: [[0, 6], [1.7778, 7.7778]], tone: "gold", name: "nine" }, { line: [[0, 7], [1.3333, 8.3333]], tone: "gold", name: "nine" }, { line: [[0, 8], [0.8889, 8.8889]], tone: "gold", name: "nine" }, { line: [[0, 9], [0.4444, 9.4444]], tone: "gold", name: "nine" }, { line: [[0, 0], [0, 10]], tone: "blue", weight: "thick", name: "he" }, { line: [[0, 0], [4, 5]], tone: "orange", weight: "thick", name: "way out" }, { line: [[4, 5], [0, 10]], tone: "orange", weight: "thick", name: "way back" }, { dot: [0, 1], tone: "gold", size: 1.1, name: "one" }, { dot: [0, 2], tone: "gold", size: 1.1, name: "nine" }, { dot: [0, 3], tone: "gold", size: 1.1, name: "nine" }, { dot: [0, 4], tone: "gold", size: 1.1, name: "nine" }, { dot: [0, 5], tone: "gold", size: 1.1, name: "nine" }, { dot: [0, 6], tone: "gold", size: 1.1, name: "nine" }, { dot: [0, 7], tone: "gold", size: 1.1, name: "nine" }, { dot: [0, 8], tone: "gold", size: 1.1, name: "nine" }, { dot: [0, 9], tone: "gold", size: 1.1, name: "nine" }, { dot: [0, 10], tone: "gold", size: 1.1, name: "nine" }, { text: "he", at: [-0.8, 5], tone: "blue", name: "he" }, { text: "she", at: [4.75, 5], tone: "orange", name: "way out, way back" }, { text: "3 of\nher years", at: [4.6, 2.2], tone: "orange", name: "out 3" }, { text: "3 of\nher years", at: [4.6, 7.9], tone: "orange", name: "back 3" }, { text: "flash 1", at: [-1.45, 1], tone: "gold", name: "one" },
      ],
    }, lines: [
      { do: "5/(5/3) = 3 years out", why: "Each half of the trip takes 5 years by his clock. Hers runs slow by 5/3, so she travels out for 3 of her years.", point: ["way out", "+out 3"] },
      { do: "3 years back", why: "The way home is just as long and just as fast.", point: ["way back", "+back 3"] },
      { do: "On the way out: 3/3 = 1 flash", why: "One flash every 3 years, and the way out lasts 3 years.", point: ["way out", "out 3", "+one"] },
      { do: "On the way back: 3 × 3 = 9 flashes", why: "From the moment she turns, she flies toward the flashes. Three arrive each year, for 3 years.", ask: "And how many on the way back?", point: ["way back", "back 3", "+nine"] },
      { do: "1 + 9 = 10", why: "So he had 10 birthdays.", point: ["he", "one", "nine"] },
    ], end: "He is 10 years older. That is what his own clock says too." },
    { kind: "work", title: "He counts her birthdays", body: [
      "Now he sits at home and counts the flashes from the ship. He gets one every 3 years while he sees her leaving, and three a year while he sees her coming. When does the one change into the other?",
    ], sketch: { after: 1,
      kind: "free", shows: "The map of the trip with her flashes. She sends one in each of her years. Three of them come in at home in the years 3, 6 and 9, and three more in the last year",
      parts: [
        { line: [[1.3333, 1.6667], [0, 3]], tone: "gold", name: "slow" }, { line: [[2.6667, 3.3333], [0, 6]], tone: "gold", name: "slow" }, { line: [[4, 5], [0, 9]], tone: "gold", name: "news" }, { line: [[2.6667, 6.6667], [0, 9.3334]], tone: "gold", name: "quick" }, { line: [[1.3333, 8.3333], [0, 9.6666]], tone: "gold", name: "quick" }, { line: [[0, 0], [0, 10]], tone: "blue", weight: "thick", name: "he" }, { line: [[0, 0], [4, 5]], tone: "orange", weight: "thick", name: "way out" }, { line: [[4, 5], [0, 10]], tone: "orange", weight: "thick", name: "way back" }, { dot: [1.3333, 1.6667], tone: "gold", size: 1.1, name: "slow" }, { dot: [2.6667, 3.3333], tone: "gold", size: 1.1, name: "slow" }, { dot: [4, 5], tone: "gold", size: 1.1, name: "news" }, { dot: [2.6667, 6.6667], tone: "gold", size: 1.1, name: "quick" }, { dot: [1.3333, 8.3333], tone: "gold", size: 1.1, name: "quick" }, { dot: [0, 10], tone: "gold", size: 1.1, name: "quick" }, { line: [[0, 5], [4, 5]], dash: true, tone: "quiet", name: "far" }, { text: "4", at: [2.6, 4.55], name: "far" }, { text: "year 3", at: [-1.4, 3], name: "slow" }, { text: "year 6", at: [-1.4, 6], name: "slow" }, { text: "year 9", at: [-1.4, 9], name: "news" }, { text: "she turns", at: [5.95, 5], tone: "orange", name: "turns" },
      ],
    }, lines: [
      { do: "0.8 × 5 = 4 light-years", why: "So far away is she when she turns around, in his year 5.", point: ["+far", "turns", "way out"] },
      { do: "5 + 4 = 9", why: "He sees her turn around only when the light of it reaches him. It needs 4 years for the 4 light-years. So the news comes in year 9.", point: ["far", "turns", "+news"] },
      { do: "Until then: 9/3 = 3 flashes", why: "For 9 years he gets a flash every 3 years.", point: ["+slow", "news"] },
      { do: "After that: 1 year, 3 flashes", why: "She is home in year 10. So only one year is left, and in it he gets 3 more.", ask: "How long do the quick flashes last for him?", point: ["+quick"] },
      { do: "3 + 3 = 6", why: "So she had 6 birthdays.", point: ["slow", "news", "quick"] },
    ], end: "She is 6 years older, and that is what her own clock says too." },
    { kind: "read", title: "Who waits for the news?", body: [
      "She counted 10 of his birthdays and he counted 6 of hers. Both agree on both numbers. No contradiction is left.",
      "Notice where the difference came from. Both see slow flashes first and quick flashes later. But she sees the change at half time, because she makes it. He has to wait for it. The news needs 4 years to reach him, and by then most of his ten years are over.",
    ] },
    { kind: "read", title: "Adding speeds", body: [
      "Walk forward at 5 km/h in a train going 100 km/h, and you pass the station at 105. So on a ship at 0.5, a probe fired forward at 0.6 should go at 1.1, faster than light. It does not. Let us see why.",
      "Plain adding comes from the old rule for the train. It takes for granted that the people on board have the same rulers and the same clocks as we have. The last lesson showed that they do not. So we must turn the ship's distance and the ship's time into ours before we may speak of a speed.",
      "In the last lesson we had a rule for that, the Lorentz rule. With c = 1 it says X = (x − v t)/√(1 − v²) and T = (t − v x)/√(1 − v²). It turns our numbers into the ship's. Now we need it the other way, from theirs to ours. For the crew we are the ones who move, backward. So we exchange small and large letters, and reverse the sign of v.",
    ] },
    { kind: "work", title: "How fast is the probe for us?", body: [
      "Say the ship moves at v, and the probe moves forward at w as measured on board. All speeds are shares of the speed of light, so c is 1. Large letters are the ship's, small ones are ours. The sketch shows both views. The probe left the tail of the ship at time 0, when the tail was beside us.",
    ], sketch: { after: 1,
      kind: "pair", stacked: true, names: ["On board", "For us"],
      left: { kind: "free", shows: "The ship as its crew see it. It stands still, and the probe has gone the distance X from the tail, at the speed w", parts: [
        { thing: "rocket", at: [0, 0.75], size: 0.95, turn: -90, tone: "blue", name: "ship" }, { line: [[0, 0.3], [0, 0]], dash: true, tone: "quiet", name: "ship" }, { line: [[3, 0.45], [3, 0]], dash: true, tone: "quiet", name: "probe" }, { dot: [3, 0.75], tone: "orange", size: 1.7, label: "probe", side: "above" }, { arrow: [[3.25, 0.75], [4.25, 0.75]], tone: "orange", label: "w", side: "right" }, { span: [[0, 0], [3, 0]], tone: "orange", label: "X", side: "below" },
      ] },
      right: { kind: "free", shows: "The same for us. We stand at the left. The ship has moved on, and the probe is ahead of its tail, at the distance x from us", parts: [
        { thing: "person", at: [0, 0.14], size: 0.72, tone: "purple", label: "us", side: "above" }, { thing: "rocket", at: [4.33, 0.75], size: 0.95, turn: -90, tone: "blue", name: "ship" }, { arrow: [[2.95, 0.75], [3.95, 0.75]], tone: "blue", label: "v", side: "above" }, { line: [[6.93, 0.45], [6.93, 0]], dash: true, tone: "quiet", name: "probe" }, { dot: [6.93, 0.75], tone: "orange", size: 1.7, label: "probe", side: "above" }, { arrow: [[7.18, 0.75], [8.78, 0.75]], tone: "orange", label: "?", side: "right", name: "asked" }, { span: [[0, 0], [6.93, 0]], tone: "purple", label: "x", side: "below" },
      ] },
    }, lines: [
      { do: "X = w T", why: "In the ship's time T the probe goes the distance X forward along the ship: speed times time.", point: ["left.probe", "left.w", "left.X"] },
      { do: "x = (X + v T)/√(1 − v²)", why: "Our distance. The piece v T is the ship's own motion.", point: ["right.x", "right.v", "right.probe"] },
      { do: "t = (T + v X)/√(1 − v²)", why: "Our time. The piece v X is there because clocks along the ship that agree for the crew do not agree for us." },
      { do: "x/t = (X + v T)/(T + v X)", why: "Speed is distance divided by time. Both have the same root below, and it cancels.", point: ["right.x", "right.probe"] },
      { do: "speed we see = (w + v)/(1 + w v)", why: "Put w T in the place of X: (w T + v T)/(T + v w T). Now T stands in every piece, so it cancels too. Only the two speeds are left.", point: ["left.w", "right.v", "right.asked"] },
      { do: "(0.5 + 0.5)/(1 + 0.25) = 1/1.25 = 0.8", why: "Try it: a probe at 0.5 on a ship at 0.5. The product is 0.5 × 0.5 = 0.25.", ask: "Two times half the speed of light: what do you expect?" },
    ], end: "In words: add the speeds, then divide by 1 plus their product. In everyday units the product is w v/c², where c is the speed of light." },
    { kind: "read", title: "Slow things and light itself", body: [
      "Is plain adding wrong for the train, then? Put in 5 km/h and 100 km/h, which is about 1.4 and 28 meters a second. Their product is 39, and c² is 9 × 10¹⁶. So w v/c² is about one part in two thousand million million. So we divide by a number that is as good as 1, and plain adding is good enough.",
      "Now the other end. What if the thing fired is light itself? Then w = 1, and we get (1 + v)/(1 + v) = 1. Light goes at the speed of light for us as well, however fast the lamp comes at us. That is the second rule of the last lesson, and it had better come out.",
    ] },
    { kind: "read", title: "Light in flowing water", body: [
      "The rule had passed a test before anyone wrote it down. In water, light goes at only about 0.75 of its speed in empty space. In 1851 Hippolyte Fizeau sent light through flowing water. Plain adding says that the whole speed of the water should be added. He found that less than half of it was.",
      "For our rule the water is the ship, and the light in it is the probe. Let the water flow at 0.01, far faster than any real water, so that we can see something. The rule gives (0.75 + 0.01)/(1 + 0.75 × 0.01) = 0.76/1.0075 = 0.7543.",
      "Plain adding would give 0.76, the whole 0.01 more than in still water. The rule gives only 0.0043 more. For any small v it is 0.75 plus about 0.44 v: less than half the speed of the water is added. That fits what Fizeau found, more than fifty years before relativity.",
    ] },
    { kind: "work", title: "Going deeper: Where the 0.44 comes from", body: [
      "Light in water goes at w = 0.75, and the water flows at a small speed v. How much of v is added?",
    ], lines: [
      { do: "(0.75 + v)/(1 + 0.75 v)", why: "The rule, with these two speeds." },
      { do: "1/(1 + 0.75 v) ≈ 1 − 0.75 v", why: "Dividing by a number a little above 1 takes off the same small share. For v = 0.01: 1/1.0075 is 0.9926, and 1 − 0.0075 is 0.9925." },
      { do: "(0.75 + v)(1 − 0.75 v)", why: "So we can multiply instead of divide." },
      { do: "0.75 + v − 0.5625 v − 0.75 v²", why: "Multiply out. 0.75 × 0.75 is 0.5625. The last piece is a tiny number squared, so we may leave it out." },
      { do: "0.75 + 0.44 v", why: "1 − 0.5625 is 0.4375, about 0.44." },
    ], end: "Moving along with the water gives v, and the clocks that are out of step along the water take more than half of it back." },
    { kind: "try", title: "Try to beat light", body: ["The line across shows the speed of a probe as the crew measures it, from backward at light speed to forward at light speed. The height is the speed that we measure. Turn up the ship's speed and try to push the curve over 1."], demo: { plot: "addspeeds" },
      saw: "Plain adding runs off past 1. The real curve bends and always ends exactly at 1, because light goes at 1 for everybody. For small speeds the two lines lie together. That is why nobody noticed before." },
    { kind: "number", question: "A ship passes us at 0.5 of light speed and fires a probe forward at 0.6, as measured on board. What share of light speed do we measure for the probe?", answer: 0.846, unit: "of light speed", hint: "(0.6 + 0.5) divided by (1 + 0.6 × 0.5).", why: "1.1 ÷ 1.3 = 0.846. Fast, and still safely below 1." },
    { kind: "read", title: "Speeds to the side", body: [
      "Now let the crew throw a ball straight across the ship, at right angles to its flight, at speed w. How fast does it go across for us?",
      "Widths to the side do not shrink. That was the story of the two sticks. So we and the crew agree on how far across it went. But the ship's clocks run slow for us, so for us the trip took longer. Same distance, more time: the speed across is only w √(1 − v²).",
      "With numbers: the ball crosses 10 meters in 1 second by the ship's clock, so w is 10 meters a second. The ship goes at 0.6. For us the ball goes along a slant, but it has the same 10 meters to go across. They take 1.25 seconds, and 10/1.25 is 8 meters a second. That is 10 times the root, 0.8.",
      "To us, everything on a fast ship seems to move sideways in slow motion. We need this in a moment.",
    ], sketch: { after: 3,
      kind: "pair", names: ["On board", "For us"], rough: "The way forward is drawn much too short.",
      left: { kind: "free", shows: "The ship from above. The ball goes straight across, 10 meters in 1 second", parts: [
        { line: [[-1.1, 0], [1.1, 0]], weight: "thick", tone: "blue", name: "ship" }, { line: [[-1.1, 2], [1.1, 2]], weight: "thick", tone: "blue", name: "ship" }, { arrow: [[0, 0.1], [0, 1.9]], tone: "orange", name: "ball" }, { text: "10 m", at: [0.62, 1], name: "across" }, { text: "in 1 s", at: [0, 2.45], tone: "orange", name: "ball" },
      ] },
      right: { kind: "free", shows: "The same throw for us. The ship moves on meanwhile, so the ball goes along a slant. It gets the same 10 meters across, but in 1.25 seconds", parts: [
        { line: [[-0.4, 0], [1.8, 0]], weight: "thick", tone: "blue", name: "ship" }, { line: [[-0.4, 2], [1.8, 2]], weight: "thick", tone: "blue", name: "ship" }, { arrow: [[0, 0.1], [1.1, 1.9]], tone: "orange", name: "ball" }, { line: [[1.1, 0], [1.1, 2]], dash: true, tone: "quiet", name: "across" }, { text: "10 m", at: [1.6, 0.8], name: "across" }, { text: "in 1.25 s", at: [0.7, 2.45], tone: "orange", name: "ball" }, { arrow: [[0.2, -0.4], [1.2, -0.4]], weight: "thin", tone: "purple", label: "0.6", side: "right", name: "flies" },
      ] },
    } },
    { kind: "work", title: "A throw at a slant", body: [
      "What about a throw at a slant? Split its speed into a part a along the ship and a part b across. In the ship's time T the ball gets X = a T along and Y = b T across. The ship in the sketch flies to the right.",
    ], sketch: { after: 1,
      kind: "pair", names: ["On board", "For us"],
      left: { kind: "free", shows: "The speed of the ball on board, with its part a forward along the ship and its part b across", parts: [
        { arrow: [[0, 0], [0.4, 0.5]], tone: "orange", weight: "thick", name: "throw" }, { arrow: [[0, 0], [0.4, 0]], is: 0.4, tone: "purple", label: "a", side: "below" }, { arrow: [[0.4, 0], [0.4, 0.5]], is: 0.5, tone: "blue", label: "b", side: "right" },
      ] },
      right: { kind: "free", shows: "The speed of the same ball for us, when the ship flies at 0.6. The part along is longer than before, and the part across is shorter", parts: [
        { arrow: [[0, 0], [0.8065, 0.3226]], tone: "orange", weight: "thick", name: "across" }, { arrow: [[0, 0], [0.8065, 0]], is: 0.8065, tone: "purple", label: "along", side: "below" }, { arrow: [[0.8065, 0], [0.8065, 0.3226]], is: 0.3226, tone: "blue", label: "across", side: "above" },
      ] },
    }, lines: [
      { do: "Along: (a + v)/(1 + a v)", why: "The part along follows the rule you know.", point: ["left.a", "+right.along"] },
      { do: "Across, our distance: b T", why: "To the side we and the crew agree.", point: ["left.b"] },
      { do: "Our time: (T + v a T)/√(1 − v²)", why: "The rule for the time, with X = a T. The ball's place along the ship shifts our reading of the time. That is the new thing in a slanted throw." },
      { do: "T (1 + a v)/√(1 − v²)", why: "Take T out in front." },
      { do: "Across: b √(1 − v²)/(1 + a v)", why: "Divide the distance by the time. T cancels, and the root comes up to the top.", point: ["left.b", "+right.across"] },
      { do: "a = 0: b √(1 − v²)", why: "Test it on a throw straight across. Then nothing goes along, the bottom is 1, and we are back at slow motion." },
    ], end: "So the part across is slowed as before, and it is also divided by the same 1 + a v. With these two rules you can add speeds in any direction." },
    { kind: "ask", question: "The ship flies at speed v, and the crew shines a light straight across it. For the crew it goes across at 1, the speed of light. How fast does that light go for us?", answer: 2, options: [
      { text: "Faster than 1, because the ship's motion is added to it", why: "It does move forward with the ship at v. But its speed across is no longer 1 for us. Work out both parts before you add." },
      { text: "Slower than 1, because sideways motion looks slow", why: "The part across is slower, only √(1 − v²). But the light also moves forward with the ship. You left that part out." },
      { text: "Exactly 1", why: "Right. Forward it goes at v, and across at √(1 − v²). By Pythagoras the square of the whole speed is v² + (1 − v²) = 1. The direction changes, the speed does not. This is the slanted light of the light clock again." },
    ] },
    { kind: "read", title: "Newton's momentum does not add up", body: [
      "Now we find out why the momentum of the last lesson has its root. All we need is a crash and the slow motion to the side.",
      "Two equal balls rush past each other and just graze. Look down on them from above. One flies to the right, the other to the left, along two lines so close together that the balls touch in passing. Besides, each one drifts a little across, toward the other. This speed across is w, so small that w alone makes no difference worth counting to clocks or lengths.",
      "In the graze each one bounces back across at the same small speed. Everything is the same for both. Turn the picture half around, and you cannot tell which ball is which.",
      "Ride along beside the first ball, as in the lower half of the sketch. For you it does not fly along at all. It only comes across at w, touches, and goes back at w. The other ball rushes by at speed v.",
    ], sketch: { after: 3,
      kind: "pair", stacked: true, names: ["From above", "Riding beside the first ball"], rough: "The drift across is drawn much too large.",
      left: { kind: "free", shows: "The first ball comes from the left and the second from the right. They touch in the middle and each turns back to its own side", parts: [
        { arrow: [[-3.2, -1.2], [-0.25, -0.34]], tone: "blue", name: "first" }, { arrow: [[0.25, -0.34], [3.2, -1.2]], tone: "blue", name: "first" }, { arrow: [[3.2, 1.2], [0.25, 0.34]], tone: "orange", name: "second" }, { arrow: [[-0.25, 0.34], [-3.2, 1.2]], tone: "orange", name: "second" },
        { thing: "ball", at: [0, -0.27], size: 0.54, tone: "blue", name: "first" }, { thing: "ball", at: [0, 0.27], size: 0.54, tone: "orange", name: "second" }, { text: "first", at: [-3.3, -0.65], tone: "blue", name: "first" }, { text: "second", at: [3.2, 0.62], tone: "orange", name: "second" },
      ] },
      right: { kind: "free", shows: "For one who rides along, the first ball only comes across and goes back. The second ball rushes by to the left", parts: [
        { arrow: [[-0.16, -1.5], [-0.16, -0.62]], tone: "blue", label: "w", side: "left", name: "first" }, { arrow: [[0.16, -0.62], [0.16, -1.5]], tone: "blue", label: "w", side: "right", name: "first" }, { arrow: [[3.2, 0.95], [0.25, 0.34]], tone: "orange", label: "v", side: "above", name: "second" }, { arrow: [[-0.25, 0.34], [-3.2, 0.95]], tone: "orange", label: "v", side: "above", name: "second" },
        { thing: "ball", at: [0, -0.27], size: 0.54, tone: "blue", name: "first" }, { thing: "ball", at: [0, 0.27], size: 0.54, tone: "orange", name: "second" },
      ] },
    } },
    { kind: "work", title: "Count the momentum across", body: [
      "We take momentum as Newton did, mass times speed, and count only the part across the track. The rule says: what one ball gains, the other must lose. The arrows in the sketch are these parts across, drawn for v = 0.8.",
    ], sketch: { after: 1,
      kind: "free", shows: "The momentum across for both balls, for one who rides beside the first, drawn for v = 0.8. The first ball has m w before and the same the other way after, so it changes by 2 m w. The second ball has only 0.6 m w each way and changes by 1.2 m w in the other direction",
      parts: [
        { line: [[-0.5, 0], [5.5, 0]], dash: true, tone: "quiet", name: "zero" }, { text: "first ball", at: [0.9, 1.5], tone: "blue", name: "first" }, { arrow: [[0, 0], [0, 1]], is: 1, tone: "blue", label: "m w", side: "left", name: "first" }, { arrow: [[0.9, 0], [0.9, -1]], is: 1, tone: "blue", name: "first" }, { arrow: [[1.8, 1], [1.8, -1]], is: 2, weight: "thick", tone: "purple", name: "change 1" }, { text: "2 m w", at: [2.4, 0.5], tone: "purple", name: "change 1" }, { text: "before", at: [0, -1.4], small: true, tone: "blue", name: "first" }, { text: "after", at: [0.9, -1.4], small: true, tone: "blue", name: "first" }, { text: "change", at: [1.85, -1.4], small: true, tone: "purple", name: "change 1" },
        { text: "second ball", at: [4.1, 1.5], tone: "orange", name: "second" }, { arrow: [[3.2, 0], [3.2, -0.6]], is: 0.6, tone: "orange", name: "second" }, { arrow: [[4.1, 0], [4.1, 0.6]], is: 0.6, tone: "orange", name: "second" }, { arrow: [[5, -0.6], [5, 0.6]], is: 1.2, weight: "thick", tone: "purple", name: "change 2" }, { text: "1.2 m w", at: [5, 0.93], tone: "purple", name: "number" }, { text: "before", at: [3.2, -1.4], small: true, tone: "orange", name: "second" }, { text: "after", at: [4.1, -1.4], small: true, tone: "orange", name: "second" }, { text: "change", at: [5.05, -1.4], small: true, tone: "purple", name: "change 2" },
      ],
    }, lines: [
      { do: "First ball: m w before, −m w after", why: "It comes across at w and goes back at w, the other way.", point: ["first"] },
      { do: "Change: 2 m w", why: "From m w down to zero, and from zero to −m w. That is m w twice.", point: ["first", "+change 1"] },
      { do: "Second ball, for its own rider: w", why: "Someone riding beside that one would see it come across at w. The two balls are alike in everything, so the two riders must see the same." },
      { do: "Second ball, for you: w √(1 − v²)", why: "But that ball and its rider rush past you at v. For you all that moves sideways over there goes in slow motion, by the root.", ask: "How fast does that ball come across for you?", point: ["+second"] },
      { do: "Change: 2 m w √(1 − v²)", why: "Its speed across is turned around as well, so again it counts twice.", point: ["second", "+change 2"] },
      { do: "At v = 0.8: 2 m w and 1.2 m w", why: "The root is √(1 − 0.64) = 0.6, and 2 × 0.6 is 1.2. The two should be equal and opposite. They are not.", point: ["change 1", "change 2", "+number"] },
    ], end: "So either momentum is not conserved, or “mass times speed” is not quite what momentum is." },
    { kind: "work", title: "One change repairs it", body: [
      "We would rather keep the law and change the formula. What must the momentum of the fast ball be, so that the books balance?",
    ], sketch: { after: 1,
      kind: "free", shows: "The momentum of the fast ball as an arrow. The old one, m v, is short. If only its part across grew, the arrow would point another way. If the whole arrow grows, it keeps its direction", rough: "The part across is drawn much too large.",
      points: { O: [0, 0], M: [3, 0.9], W: [3, 1.5], P: [5, 1.5] },
      parts: [
        { line: [[0, 0], [5.2, 0]], dash: true, tone: "quiet", name: "line" }, { arrow: "O M", tone: "blue", weight: "thick", name: "m v" }, { arrow: "O P", tone: "orange", weight: "thin", name: "p" }, { text: "p", at: [4.6, 1.72], tone: "orange", name: "p" }, { text: "m v", at: [1.9, 0.27], tone: "blue", name: "m v" },
        { arrow: "M W", tone: "purple", name: "across" }, { text: "across", at: [3.05, 1.76], tone: "purple", name: "across" }, { line: "O W", dash: true, tone: "ink", name: "wrong" }, { text: "wrong way", at: [1.15, 1.12], name: "wrong" },
      ],
    }, lines: [
      { do: "2 m w √(1 − v²) × 1/√(1 − v²) = 2 m w", why: "Give the fast ball a momentum that is larger by 1/√(1 − v²). The root cancels, and the two changes are equal. At v = 0.8: 1.2/0.6 = 2.", point: ["m v", "across"] },
      { do: "First ball: nothing changes", why: "Should it not get the same factor? It does, with its own speed. That is only the tiny w, so its factor is 1." },
      { do: "The whole arrow gets longer", why: "So far this was the part across. But momentum points the way the thing goes. If the part across is larger by this factor and the part along were not, the arrow would point somewhere else, like the dotted line. So the whole arrow is larger.", point: ["m v", "+wrong", "+p"] },
      { do: "p = m v/√(1 − v²/c²)", why: "Now with v in everyday units again. This is the momentum of anything.", point: ["p"] },
    ], end: "In words: mass times velocity, times the same stretch as for clocks. Experiments with fast particles confirm it very precisely." },
    { kind: "read", title: "Why you cannot catch light", body: [
      "Force is still the rate at which momentum changes. Push steadily, and momentum grows steadily, without limit.",
      "But look at the formula. When v comes near c, the bottom goes toward zero, so a huge momentum needs only a speed a little closer to c. Each push adds less and less speed.",
      "Many books put this in other words: the mass grows with the speed, as m/√(1 − v²/c²). The object gets harder and harder to speed up. That is a fair way to say it. Most physicists today keep the word mass for the mass at rest, which never changes, and we do that here.",
    ] },
    { kind: "read", title: "A billiard table shows it too", body: [
      "When a ball hits an equal one at rest, off center, the two fly apart at a right angle. Players know it. And Newton's rules say so. Let v be the speed before, and v₁ and v₂ the speeds after.",
      "Momentum: the masses are equal, so the arrow v is the arrows v₁ and v₂ laid tip to tail. The three make a triangle. Energy: the balls are hard, and next to nothing is lost in the bounce. So ½ m v² = ½ m v₁² + ½ m v₂², and without the ½ m that is v² = v₁² + v₂². This is Pythagoras. So the triangle has a right angle, and it lies between v₁ and v₂. The dotted purple line is v₂ once more, from the place of the hit.",
      "Now shoot a proton at 99.6% of light speed at a proton at rest. If they share the motion evenly, Newton would send each one off at 45 degrees, 90 degrees between them. They fly apart at only about 44 degrees. The formula for momentum gives just that. If you want to see how, there is a place for it later, when we have the energy to go with it.",
    ], sketch: { after: 2,
      kind: "arrows", arrows: [{ label: "v₁", to: [3.2, 2.4], tone: "blue" }, { label: "v₂", to: [1.8, -2.4], tone: "purple" }], chain: true, both: true, sum: "v", also: [{ angle: ["start", "v₁", "sum"] }, { angle: ["v₁", "start", [1.8, -2.4]] }]
    } },
    { kind: "work", title: "What a small push gives", body: [
      "A new momentum needs a new energy. How do we find it? We ask what a small push does, because a push gives a thing both momentum and energy.",
      "Take a thing that moves at v, and push it forward with the force F for a tiny moment. The sketch shows where it is at the start and at the end of the push.",
    ], sketch: { after: 2,
      kind: "free", shows: "A block that moves to the right at the speed v. A force F pushes it from behind, and meanwhile it goes a short distance", rough: "The distance is drawn much too long.",
      parts: [
        { ground: [[-2.1, 0], [4.3, 0]] }, { line: [[-0.5, 0], [0.5, 0], [0.5, 1], [-0.5, 1]], closed: true, dash: true, tone: "blue", name: "start" }, { line: [[2, 0], [3, 0], [3, 1], [2, 1]], closed: true, fill: true, tone: "blue", name: "end" },
        { arrow: [[-1.9, 0.5], [-0.6, 0.5]], tone: "orange", weight: "thick", label: "F", side: "above" }, { arrow: [[3.1, 0.5], [4.2, 0.5]], tone: "purple", label: "v", side: "above" }, { span: [[-0.5, 0], [2, 0]], away: -28, label: "distance" },
      ],
    }, lines: [
      { do: "energy gained = F × distance", why: "That is the work done, from the lesson on work.", point: ["F", "distance"] },
      { do: "momentum gained = F × time", why: "Force is the momentum gained in each second.", point: ["F"] },
      { do: "energy gained/momentum gained = distance/time = v", why: "Divide one by the other, and the force drops out. Distance divided by time is the speed.", point: ["distance", "v"] },
      { do: "energy gained = v × momentum gained", why: "Multiply over. This has to hold for every small push, slow or fast." },
      { do: "5 × 1 = 5 joules", why: "Try it. Push a heavy cart that rolls at 5 m/s with 10 N for a tenth of a second. It gains 10 × 0.1 = 1 kg·m/s of momentum. In that time it rolls half a meter, so the push does 10 × 0.5 = 5 joules of work." },
    ], end: "So we look for a formula for the energy that grows in just this way when the momentum is the new one." },
    { kind: "work", title: "Where E = mc² comes from", body: [
      "A small push must give v times as much energy as momentum. Which formula for the energy grows in just this way? The last lesson had a hint, from small speeds: E = m c²/√(1 − v²/c²). Let us try it.",
      "Both E and p have the speed hidden under a root. It would be good to have a line that joins them without the speed. So we square both and compare.",
    ], lines: [
      { do: "E² = m² c⁴/(1 − v²/c²)", why: "Square the top and the bottom. c² squared is c⁴, and the root goes away." },
      { do: "(p c)² = m² v² c²/(1 − v²/c²)", why: "The same with p times c. The c is there so that both are energies." },
      { do: "E² − (p c)² = (m² c⁴ − m² v² c²)/(1 − v²/c²)", why: "Subtract. The bottoms are the same, so we only take one top from the other." },
      { do: "Top: m² c⁴ (1 − v²/c²)", why: "Take m² c⁴ out in front. Check the second piece: c⁴ times v²/c² is v² c²." },
      { do: "E² − (p c)² = m² c⁴", why: "The same bracket stands above and below. It cancels. There is no speed left in it.", ask: "What happens to the bracket now?" },
      { do: "1.25² − 0.75² = 1.5625 − 0.5625 = 1", why: "Try it with m = 1, c = 1 and v = 0.6. The root is 0.8, so E = 1/0.8 = 1.25 and p = 0.6/0.8 = 0.75." },
    ], end: "So E² is (p c)² plus a number that never changes, however fast the thing goes." },
    { kind: "read", title: "Energy as the long side of a triangle", body: [
      "That line is Pythagoras again. Draw a right-angled triangle with the short sides m c² and p c. Then E is the long side.",
      "The side m c² never changes. The side p c is zero while the thing is at rest, and every push makes it longer. Then the long side gets longer too, but not by as much. Compare the dotted lines.",
      "By how much, then? Here is the test. A push demands that the energy gained is v times the momentum gained, no more and no less. Let us see whether the triangle does that.",
    ], sketch: { after: 1,
      kind: "triangle", base: 4, high: 3, labels: { base: "m c²", high: "p c", long: "E" }, also: [{ line: ["C", [4, 5]], dash: true, tone: "orange", label: "a push", side: "right" }, { line: ["A", [4, 5]], dash: true, tone: "orange", label: "new E", side: "left" }]
    } },
    { kind: "work", title: "Put the formula to the test", body: [
      "Give a small push. The momentum grows by a small bit q, and the energy by a small bit e. Is e equal to v times q, as every push demands?",
    ], lines: [
      { do: "E² grows by 2 E e", why: "The new energy, squared, is (E + e)² = E² + 2 E e + e². The e² is too tiny to matter. With E = 10 and e = 0.001, 2 E e is 0.02 and e² is 0.000001. The smaller the push, the less it counts." },
      { do: "(p c)² grows by 2 p c² q", why: "In the same way. It is c² times the growth of p², which is 2 p q." },
      { do: "2 E e = 2 p c² q", why: "These two must be equal, because E² and (p c)² differ only by a number that never changes." },
      { do: "e = (p c²/E) q", why: "Divide by 2 E, to get the energy gained by itself." },
      { do: "p c²/E = v", why: "Now divide the formula for p c² by the one for E. On top m v c², below m c², and both have the same root. Everything cancels but v." },
      { do: "e = v q", why: "So the energy gained is v times the momentum gained." },
    ], end: "That is exactly as pushing demands, at every speed. So E = m c²/√(1 − v²/c²) is the energy that goes with the new momentum." },
    { kind: "read", title: "Energy while doing nothing", body: [
      "Put v = 0 in that formula. The root is 1, and E is not zero. It is",
      "E = m c²",
      "An object at rest already has energy, only because it has mass.",
      "Is Newton's movement energy still in there? When v is small, 1/√(1 − v²/c²) is very nearly 1 + ½ v²/c². We found that in the last lesson. Try it at a tenth of light speed: the exact number is 1.00504 and the short rule gives 1.005. Multiply by m c² and you get m c² + ½ m v².",
      "There is the old ½ m v², sitting on top of a huge store that nobody had noticed because it never changed.",
    ] },
    { kind: "read", title: "Is the store real?", body: [
      "Be careful, though. Our pushing argument tells us only how energy changes. Add the same number to every energy, a million joules say, and all the changes stay as they were. It is the same with heights: whether you count from the floor or from the sea, one stair is just as high.",
      "So the argument cannot show that the m c² of a thing at rest is real, and not just a number that comes along. For that, some mass must be seen to come or go. We will do that soon, with two lumps of clay.",
      "First let us see what the new energy means for speed.",
    ] },
    { kind: "try", title: "Pay for speed", body: ["Here you pay with energy, measured in units of the object's own m c². See how much speed you get for it, by Newton's rule and in fact."], demo: { plot: "speedcost" },
      saw: "At first the two curves agree. Then Newton's climbs past light speed and the real one bends over. A movement energy of 1 m c² buys 0.866 of light speed. You can check that. With the 1 m c² it has at rest, the thing has 2 m c² in all. So the root is 1/2, v² is 1 − 1/4 = 0.75, and the root of 0.75 is 0.866. Ten times as much brings you to only 0.996. In the 1960s this was tested directly, by timing electrons over a measured path. The real curve won." },
    { kind: "ask", question: "An electron is already at 99.99% of light speed. You double its energy. What happens to its speed?", answer: 1, options: [
      { text: "It doubles", why: "That would take it past the speed of light." },
      { text: "It goes up by a tiny amount, still below light speed", why: "Right. It goes from 99.99% to about 99.9975%. Nearly all the new energy shows up as momentum, not speed." },
      { text: "Nothing at all changes", why: "It does gain a little speed, and it doubles its momentum." },
    ] },
    { kind: "read", title: "Heat has mass", body: [
      "Now let us make some mass. Two equal lumps of clay fly at each other at the same speed v, hit and stick. The big lump sits still. What is its mass?",
      "Two lumps of 1 kilogram make 2 kilograms, you would say. We will not take that for granted. We let momentum decide.",
      "In the crash itself there is not much to see: the total momentum is zero before and zero after, whatever the mass is. So we use the old trick with the train. Watch the crash while you drift slowly past, at right angles to it, at a small speed s, as in the sketch. You drift down the page. So for you every piece also moves sideways at s, up the page, and so there is some momentum to compare.",
    ], sketch: { after: 3,
      kind: "free", shows: "The crash from above. Two equal lumps fly at each other at the speed v. You drift past at right angles to that, slowly, at the speed s",
      parts: [
        { thing: "ball", at: [-2.6, 0], size: 0.8, name: "lumps" }, { thing: "ball", at: [2.6, 0], size: 0.8, name: "lumps" }, { text: "m", at: [-2.6, 0.72], tone: "orange", name: "lumps" }, { text: "m", at: [2.6, 0.72], tone: "orange", name: "lumps" }, { arrow: [[-2.05, 0], [-0.55, 0]], tone: "orange", label: "v", side: "above", name: "v" }, { arrow: [[2.05, 0], [0.55, 0]], tone: "orange", label: "v", side: "above", name: "v" },
        { thing: "eye", at: [0, -1.25], size: 0.85, tone: "blue", label: "you", side: "right", name: "you" }, { arrow: [[0, -1.65], [0, -2.35]], tone: "blue", label: "s", side: "right", name: "s" },
      ],
    } },
    { kind: "work", title: "Weigh the big lump", body: [
      "We count only the sideways momentum, for you who drift past.",
    ], sketch: { after: 1,
      kind: "pair", names: ["Before", "After"], rough: "The slow drift s is drawn much too large.",
      left: { kind: "free", shows: "For you the two small lumps fly toward each other at v, and both also drift up the page at s", parts: [
        { arrow: [[-1.3, 0], [-0.25, 0]], tone: "quiet", label: "v", side: "below", name: "v" }, { arrow: [[1.3, 0], [0.25, 0]], tone: "quiet", label: "v", side: "below", name: "v" }, { arrow: [[-1.3, 0], [-1.3, 1.1]], tone: "purple", label: "s", side: "right", name: "one" }, { arrow: [[1.3, 0], [1.3, 1.1]], tone: "purple", label: "s", side: "left", name: "two" }, { thing: "ball", at: [-1.3, 0], size: 0.62, name: "one" }, { text: "m", at: [-1.3, -0.62], tone: "orange", name: "one" }, { thing: "ball", at: [1.3, 0], size: 0.62, name: "two" }, { text: "m", at: [1.3, -0.62], tone: "orange", name: "two" },
      ] },
      right: { kind: "free", shows: "The big lump only drifts up the page at s", parts: [
        { arrow: [[0, 0], [0, 1.1]], tone: "purple", label: "s", side: "right", name: "big" }, { thing: "ball", at: [0, 0], size: 0.84, name: "big" }, { text: "M", at: [0, -0.72], tone: "orange", name: "big" },
      ] },
    }, lines: [
      { do: "One small lump: m s/√(1 − v²/c²)", why: "Momentum is mass times velocity times the stretch, and the sideways part of the velocity is s. The stretch belongs to the whole speed of the lump, and that is v. The tiny s adds next to nothing to it.", point: ["left.one"] },
      { do: "Both: 2 m s/√(1 − v²/c²)", why: "They drift the same way for you, so the two add up. The parts toward each other cancel.", point: ["left.one", "left.two"] },
      { do: "The big lump: M s", why: "It has only the slow drift s, so its stretch is 1. M is the mass we are after.", point: ["right.big"] },
      { do: "M s = 2 m s/√(1 − v²/c²)", why: "Momentum must be the same before and after.", point: ["left.one", "left.two", "right.big"] },
      { do: "M = 2 m/√(1 − v²/c²)", why: "s is on both sides and cancels." },
    ], end: "The root is less than 1, so M is more than 2 m. The big lump has more mass than the two small ones had at rest!" },
    { kind: "work", title: "What was added?", body: [
      "The big lump has the mass M = 2 m/√(1 − v²/c²), and that is more than 2 m. What was added? The lumps came in with movement energy, and it has become heat. How much was it?",
    ], lines: [
      { do: "m c²/√(1 − v²/c²) − m c²", why: "For each lump: all the energy it has, less the part it would have at rest. That is its movement energy." },
      { do: "2 m c²/√(1 − v²/c²) − 2 m c²", why: "For the two together." },
      { do: "M c² − 2 m c²", why: "Look at the first piece. 2 m divided by the root is M." },
      { do: "movement energy = (M − 2 m) c²", why: "Take c² out in front." },
      { do: "extra mass = movement energy/c²", why: "Divide by c². M − 2 m is the mass that was added." },
    ], end: "So the extra mass is exactly the movement energy divided by c². Put another way: add up m c²/√(1 − v²/c²) for every piece, and the total is the same before and after. This is the old law of conservation of energy, with mass now inside it." },
    { kind: "read", title: "Any energy at all", body: [
      "We never asked what the clay is made of, or what happens to the energy inside it. So it works for any energy inside a thing. A hot cup of coffee has more mass than the same cup cold, and a wound-up spring more than a loose one.",
      "For the coffee it is less than a millionth of a milligram, because c² is such a huge number. No scale will show it.",
      "And here is what we were missing. Mass has come, out of nothing but energy, and the price was exactly c² for each kilogram. So the m c² of a thing at rest is no empty number. Soon we will also see mass go, and once even all of it.",
    ] },
    { kind: "number", question: "Two lumps, 1 kg each, meet head-on, each at 0.6 of light speed, where √(1 − v²/c²) = 0.8. They stick, and nothing escapes, not even heat. What is the mass of the big lump?", answer: 2.5, unit: "kg", hint: "Each lump counts for 1 ÷ 0.8 kg.", why: "2 × 1.25 = 2.5 kg. Two kilograms of clay and half a kilogram of heat. Such a lump would really burst into something far hotter than a star. Once the heat has all leaked out, 2 kg are left." },
    { kind: "number", question: "How many joules are in 1 kg of matter? Use c = 300,000,000 m/s and answer in units of 10¹⁶ J.", answer: 9, unit: "× 10¹⁶ J", hint: "c² = 9 × 10¹⁶.", why: "1 × 9 × 10¹⁶ J. That is about what a large power plant makes in three years." },
    { kind: "ask", question: "The Sun shines by turning hydrogen into helium. Where does the light's energy come from?", answer: 0, options: [
      { text: "The helium weighs slightly less than the hydrogen it came from", why: "Right. About 0.7% of the mass is missing. It left as light and heat. The Sun gets about 4 million tonnes lighter every second." },
      { text: "The hydrogen burns in oxygen", why: "There is not nearly enough oxygen, and burning would have run out long ago." },
      { text: "Energy is created in the core", why: "Energy is not created. Weigh what goes in and what comes out." },
    ] },
    { kind: "read", title: "Weigh first, understand later", body: [
      "This is where E = m c² is so useful. Suppose a uranium nucleus splits. How much energy comes out? You do not need to know what goes on inside. Weigh the uranium, weigh the pieces, and the difference times c² is the answer.",
      "The pieces come out about one thousandth lighter. So of one kilogram of uranium a little less than one gram is missing. A whole gram would be 0.001 × 9 × 10¹⁶ = 9 × 10¹³ joules. Splitting one kilogram gives about 80 million million joules, which is 8 × 10¹³. That is millions of times more than burning a kilogram of coal, which gives about 30 million.",
      "People could work out the energy from the weights before anyone had set it free on a large scale.",
    ] },
    { kind: "read", title: "Can we get all of it?", body: [
      "The formula does not say how to get the energy out. A stone has just as much energy for each kilogram, and it lies there quietly. Nobody knows a practical way to release all of it.",
      "Nature does it when matter meets antimatter. Every charged particle has a partner with the same mass and the opposite charge. When an electron meets its partner, both can vanish, and all of the m c² flies off as light.",
    ] },
    { kind: "read", title: "Two lines worth keeping", body: [
      "Two results are worth keeping. The first we have already, and only bring p c over to the other side:",
      "E² = (p c)² + (m c²)²",
      "For the second, put the formulas for p and E side by side: p = m v/√(1 − v²/c²) and E = m c²/√(1 − v²/c²). They are the same but for v in the one and c² in the other. So take E, multiply by v and divide by c²:",
      "p = E v/c²",
      "In words, momentum is energy times speed, divided by c². For slow things E is nearly m c², and you are back at m v.",
      "What is so good about these two? With them you can go from energy to momentum to speed and back, and never touch the root.",
    ] },
    { kind: "work", title: "Going deeper: Back to the two protons", body: [
      "On a billiard table the two balls fly apart at 90 degrees. Fast protons do not. A proton at 99.6% of light speed hits a proton at rest, and they share the motion evenly. At what angle do they fly apart?",
      "We count energy in units of m c² and momentum in units of m c. Then the first line is E² = p² + 1.",
    ], sketch: { after: 2,
      kind: "free", shows: "The momentum of the two protons after the hit: two arrows of the length 6.02, one on each side of the forward direction. Their forward parts are 5.575 each",
      points: { O: [0, 0], F: [5.575, 0], A: [5.575, 2.27], B: [5.575, -2.27] },
      parts: [
        { arrow: [[-2.6, 0], [-0.25, 0]], tone: "quiet", label: "comes in", side: "above", name: "in" }, { arrow: "O A", is: 6.02, tone: "orange", weight: "thick", name: "one" }, { arrow: "O B", is: 6.02, tone: "blue", weight: "thick", name: "two" }, { text: "6.02", at: [2.6, 1.55], tone: "orange", name: "length 1" }, { text: "6.02", at: [2.6, -1.55], tone: "blue", name: "length 2" }, { line: "O F", is: 5.575, dash: true, tone: "ink", name: "forward" }, { text: "5.575", at: [4.55, 0.4], name: "forward" }, { line: "F A", dash: true, tone: "quiet", name: "forward" },
        { angle: ["F", "O", "A"], label: "22°", tone: "purple", name: "up" }, { angle: ["B", "O", "F"], label: "22°", tone: "purple", name: "down" },
      ],
    }, lines: [
      { do: "E = 11.2 and p = 11.15", why: "For the fast proton E is 1/√(1 − 0.996²) = 11.2. Its momentum comes from the second line, with c = 1: 11.2 × 0.996 = 11.15." },
      { do: "Each one after: (11.2 + 1)/2 = 6.1", why: "The proton at rest has the energy 1. Together that is 12.2, and they share it evenly." },
      { do: "p of each: √(6.1² − 1) = 6.02", why: "The first line, solved for p.", point: ["one", "two", "+length 1", "+length 2"] },
      { do: "Forward part of each: 11.15/2 = 5.575", why: "The two forward parts must add up to the momentum before. The parts to the side are opposite and cancel.", point: ["one", "length 1", "+forward"] },
      { do: "cos of the angle: 5.575/6.02 = 0.926", why: "The forward part of an arrow is its length times the cosine of the angle to the forward direction. A cosine of 0.926 belongs to 22 degrees.", point: ["one", "length 1", "forward", "+up"] },
      { do: "22 + 22 = 44 degrees", why: "One goes off to each side.", point: ["one", "two", "up", "+down"] },
    ], end: "Newton says 90 degrees, and people measure 44. The faster the first proton, the narrower the two fly." },
    { kind: "read", title: "Particles with no mass", body: [
      "Now ask a strange question. Could a thing have no mass at all? Put m = 0 into the first line. Then E² = (p c)², and so",
      "E = p c",
      "In the triangle of energies the lower side has shrunk to nothing, as on the right of the sketch. So the long side lies right on the upright one, and the two are equally long.",
      "Now the second line, p = E v/c². Put p c in the place of E, and it says p = p v/c. If there is any momentum at all, that is true only if v/c is 1, so v = c.",
      "So it can carry energy and momentum, but it must go at the speed of light, always. It can never rest or be a little slow.",
      "The particles of light, called photons, are like this. When a photon loses energy it does not slow down. It becomes redder. The color says how much energy a photon has: blue ones have more, red ones less.",
    ], sketch: { after: 3,
      kind: "pair", names: ["With mass", "Without mass"],
      left: { kind: "free", shows: "The triangle of energies of a thing with mass. The lower side is m c², the upright side p c, and the long side E", points: { A: [0, 0], B: [1.7, 0], C: [1.7, 3] }, parts: [
        { line: "A B C", closed: true, fill: true, weight: "none", tone: "blue", name: "triangle" }, { line: "A B", tone: "purple", weight: "thick", label: "m c²", side: "below" }, { line: "B C", tone: "blue", weight: "thick", label: "p c", side: "right" }, { line: "A C", tone: "orange", weight: "thick", label: "E", side: "left" }, { angle: "A B C" },
      ] },
      right: { kind: "free", shows: "Without mass there is no lower side. E and p c are one and the same upright line", parts: [
        { line: [[0, 0], [0, 3]], tone: "blue", weight: "thick", label: "p c", side: "right" }, { line: [[-0.09, 0], [-0.09, 3]], tone: "orange", weight: "thick", label: "E", side: "left" },
      ] },
    } },
    { kind: "read", title: "Which particles have none?", body: [
      "How do we know which particles are like this? Only by measuring.",
      "For a long time neutrinos, which pour out of the Sun, were also thought to have no mass. Around the year 2000 experiments showed that they change from one kind into another on the way, and that needs mass. Here is the idea. A clock that moves at the speed of light would stand still, since γ has no limit there. For a thing without mass no time passes at all, and it could not change on the way.",
      "The mass of the neutrino is tiny, less than a millionth of the electron's, and nobody has yet managed to weigh it.",
    ] },
    { kind: "try", title: "Turn the mass down to nothing", body: ["The curve shows the energy of a particle for each momentum. The straight line is for light. Lower the mass, then raise the momentum, and watch the speed."], demo: { plot: "massshell" },
      saw: "With no momentum, the energy is just the mass. As the momentum grows, the curve bends toward the line for light, and the mass matters less and less. With mass 0 the curve is the line, and the speed is 1 at every energy." },
    { kind: "read", title: "One particle becomes two", body: [
      "Physicists measure tiny energies in MeV: the energy an electron gains from a million volts. (A flashlight battery has one and a half.) It is 1.6 × 10⁻¹³ joules. For single particles a joule is far too large a unit.",
      "They give masses the same way, as the energy m c². So “the electron has 0.511 MeV” means: that much energy comes out if all of its mass turns into light. A particle called the neutral kaon has 498 MeV. A pion has 140.",
      "A kaon at rest can break up into two pions. We ask how fast they fly, and we use nothing but energy and momentum.",
    ] },
    { kind: "work", title: "How fast do the two pions fly?", body: [
      "A kaon with 498 MeV sits still and breaks up into two pions of 140 MeV each. The triangle in the sketch belongs to one of them: its mass at the bottom, its momentum at the side, its energy along the slant.",
    ], sketch: { after: 1,
      kind: "pair", names: ["Back to back", "One pion, in MeV"],
      left: { kind: "free", shows: "The kaon was at rest in the middle. Two pions fly off from there in opposite directions, with equal arrows", parts: [
        { circle: [0, 0], r: 0.34, dash: true, tone: "quiet", name: "kaon" }, { text: "kaon", at: [-0.75, 0.55], tone: "quiet", name: "kaon" }, { arrow: [[0.12, 0.22], [0.75, 1.4]], tone: "orange", name: "pions" }, { arrow: [[-0.12, -0.22], [-0.75, -1.4]], tone: "orange", name: "pions" }, { text: "pion", at: [1.0, 0.7], tone: "orange", name: "pions" }, { text: "pion", at: [-1.0, -0.7], tone: "orange", name: "pions" },
      ] },
      right: { kind: "triangle", base: 140, high: 205.9, labels: { base: "140", high: "p c", long: "249" } },
    }, lines: [
      { do: "Momentum: 0 before, 0 after", why: "The kaon was at rest. So the pions fly off back to back with equal momentum, and since they are alike, with equal speeds.", point: ["left.kaon", "left.pions"] },
      { do: "498/2 = 249 MeV for each", why: "The total energy stays the same, and two pions of equal speed have equal energy. Then each must take half. Of this, 140 is its mass, and the rest is motion.", point: ["left.pions", "+right.long"] },
      { do: "(p c)² = 249² − 140²", why: "From E² = (p c)² + (m c²)², with m c² on the other side.", ask: "We know E and m c² of a pion. Which line gives us its momentum?", point: ["right.base", "right.high", "right.long"] },
      { do: "62,001 − 19,600 = 42,401", why: "Work out the squares." },
      { do: "p = 206 MeV/c", why: "The root of 42,401 is 206. That is p c in MeV, so p is 206 MeV divided by c. Physicists write it just so and leave the c there.", point: ["right.high"] },
      { do: "v = 206/249 = 0.83 of light speed", why: "The second line, p = E v/c², says that v/c is p c divided by E.", point: ["right.high", "right.long"] },
    ], end: "We found all of this without knowing anything about the forces." },
    { kind: "read", title: "Were the pions inside all along?", body: [
      "Does this mean that two pions were sitting inside the kaon? No. The same kind of kaon can also end as three pions, or as other things.",
      "Mass is not a count of the parts inside. What stays the same is the total energy.",
    ] },
    { kind: "number", question: "A neutral kaon at rest has 498 MeV. It breaks into two pions of 140 MeV each. How much movement energy does each pion get?", answer: 109, unit: "MeV", hint: "The pions' masses use up 280 of the 498. Share out the rest.", why: "498 − 280 = 218, and half of that is 109 MeV. Nearly half of the kaon's mass has turned into motion." },
    { kind: "ask", question: "To make new heavy particles, physicists smash two beams into each other head-on. Why not shoot one beam at a block of metal, which is far easier?", answer: 0, options: [
      { text: "The new particles would have to carry on the momentum, and that ties up most of the energy", why: "Right. With one beam there is momentum before the crash, so afterward everything must still be moving. In a head-on crash of equal beams the total momentum is zero, and all of the energy can become mass. To match the largest collider with one beam and protons at rest, each proton would need about 14,500 times the energy." },
      { text: "Head-on, the beams meet at twice the speed of light", why: "Use the rule for adding speeds. Seen from one beam, the other still comes at less than light speed." },
      { text: "In a block of metal energy is not conserved", why: "Energy is conserved in both cases. The question is how much of it is free to become mass." },
    ] },
    { kind: "read", title: "How little we put in", body: [
      "Look at how little we put in. We believed that steady motion cannot be detected, that light has one speed, and that momentum is conserved. The rest was careful bookkeeping, and it ended in the light of the Sun.",
      "Every one of these steps has been checked with fast particles, day after day.",
    ] },
    { kind: "read", title: "What we do not know", body: [
      "But E = m c² does not tell us why the electron has the mass it has, or why the proton is 1836 times heavier.",
      "Most of a proton's mass is the energy of the things moving about inside it. That much is understood. It is the clay again, with heat inside.",
      "The electron is different. Today's theory says it gets its mass from the Higgs field, which fills all space, and the particle that goes with this field was found in 2012. But the theory does not say how strongly each kind of particle feels the field. That has to be measured. Nobody knows how to work it out.",
    ] },
  ],
  recap: [
    "Steady motion cannot be detected from inside. Spinning and turning around can, so the traveling twin really is younger.",
    "Speeds along one line add as (w + v)/(1 + w v), and the answer never passes light speed.",
    "Momentum is p = m v/√(1 − v²/c²). It can grow without limit, but the speed cannot.",
    "A thing at rest has energy E = m c². Energy stored inside a thing adds to its mass.",
    "The Sun and nuclear power run on small losses of mass.",
    "For everything, E² = (p c)² + (m c²)². With no mass, E = p c and the speed is always c.",
    "What comes next: space-time, one map on which time, distance, energy and momentum fit together.",
  ],
};
