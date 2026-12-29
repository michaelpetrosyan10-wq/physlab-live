/** What a teacher knows about the lesson on sound. */
import { area, type Case, fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, G_EARTH, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "air-travels", habit: "everyday", name: "Sent the air itself to the ear",
    thinking: "You hear something over here that started over there, so something must have made the trip. It's natural to think that's the air from the speaker, or some kind of sound stuff.",
    why: [
      "Hold a lit candle in front of a loudspeaker playing a deep, steady note. The flame trembles, but it doesn't get blown out. If the air itself crossed the room at the speed of sound, it would be stronger than any hurricane.",
      "Nudge the last person in a line. The nudge gets to the front in a few seconds, and everybody is still standing where they were. Only the nudge made the trip.",
    ],
    fix: "Keep two questions apart: what does the air do at one place, and what travels from place to place?",
    always: "The pattern travels, and the stuff it runs through stays.",
  },
  {
    id: "curve-for-path", habit: "picture", name: "Took the curve for the air's path",
    thinking: "Sound is always drawn as a line that goes up and down, so it looks like the air itself goes up and down too, the way the water in a pond nearly does.",
    why: [
      "A graph of this week's temperature goes up and down too, but nobody thinks the air is climbing with it. Up on a graph just means more of something, and for a sound it's more pressure.",
      "Lay a long soft spring on the floor and give one end a quick push along its length. A tight spot runs along the spring, while each coil only moves back and forth along that same line. Air does the same.",
    ],
    fix: "Read the label on the vertical axis first. Then say in words what a high point on the curve means for the air there.",
    always: "Read the axis: up on the graph means more pressure, not higher air.",
  },
  {
    id: "source-sets-speed", habit: "everyday", name: "Forgot that the material sets the speed",
    thinking: "Hit a ball harder and it flies faster, so a louder or higher sound ought to be faster too. Or you may have thought that a sound has its own speed, like 340 m/s, and keeps it wherever it goes. Either way, the material the sound runs through got left out.",
    why: [
      "Listen to a band from the far end of a field. The loud drum, the soft flute, the deep bass and the high whistle all arrive in step. If loud notes or high notes were faster, the music would fall apart along the way.",
      "The source only makes the first squeeze. How quickly that squeeze gets passed on depends on how hard the air pushes back and how heavy it is, and the source has no say in that. In steel, the same knock travels about 15 times as fast as in air.",
    ],
    fix: "For the speed, look at what the sound runs through. For loudness and pitch, look at the source.",
    always: "The source makes the sound, but the material sets its speed.",
  },
  {
    id: "one-side", habit: "part", name: "Saw only one of two changes",
    thinking: "One change stood out, like thinner air, heavier material or more pressure. It does have an effect, and you followed it all the way through. But the same change also does a second thing.",
    why: [
      "Pump twice as much air into the same pipe. It pushes back twice as hard, which would make sound faster. But there's also twice as much mass to get moving, which would make it slower. Together, nothing changes.",
      "Water is 800 times as heavy as air. If that were all that counted, sound would crawl through it. But water is also 16,000 times as stiff, so sound is more than four times as fast in water as in air.",
    ],
    fix: "Write two lines every time: what happens to the stiffness, and what happens to the mass. Only their ratio counts.",
    always: "Ask twice: how much stiffer, and how much heavier?",
  },
  {
    id: "part-missed", habit: "part", name: "Counted only one part of it",
    thinking: "One piece stood out, and you worked with that one. The other is easy to miss because nobody mentions it: the return trip of an echo, the stone's fall before the splash, or a second source that adds its share.",
    why: [
      "Clap in front of a wall 170 m away. The sound takes half a second to get there, and then it has to come back, so you hear the echo after a full second. If you use that whole second for one way, the wall seems twice as far away as it is.",
      "A bat that forgot this would misjudge every wall. It has to count the way there and the way back.",
    ],
    fix: "Draw the whole trip as a line from the start to your ear, and put a time or a distance on each piece of it.",
    always: "Draw the whole trip, every piece of it, before you calculate.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers, but multiplied where you should have divided, or the other way around. It's easy to flip a formula with three letters in it.",
    why: [
      "Try it on numbers you know. If 340 squeezes a second are spread over 340 meters, each wave is 1 m long. With twice as many squeezes in the same space, the waves must be shorter, only half a meter. If your way gives longer waves for higher notes, it's upside down.",
      "The units tell you too. Meters per second times seconds gives meters. Meters per second divided by seconds isn't a distance at all.",
    ],
    fix: "Before you trust a formula, ask in words: if this gets bigger, should the answer get bigger or smaller?",
    always: "Double one number in your head, and check which way the answer should go.",
  },
  {
    id: "level-like-amount", habit: "scaling", name: "Treated decibels like an amount",
    thinking: "If there's twice as much, the number should be twice as big. That works for kilograms and dollars, and a level in decibels looks like just another number.",
    why: [
      "The faintest sound you can hear is 0 decibels. If decibels were an amount, twice as much would still be 0, so the scale can't work that way.",
      "What it counts is factors. Every time the pressure gets 10 times as large, you add 20 decibels. Going from a quiet room at 20 to a conversation at 60 is only 40 steps, but the pressure is 100 times as large.",
    ],
    fix: "Ask how many times as large the pressure is now. Turn that factor into decibels, and then add or subtract them.",
    always: "A factor in the sound is a step in decibels. Add steps, never multiply them.",
  },
  {
    id: "pressure-or-energy", habit: "names", name: "Mixed up pressure and energy",
    thinking: "A louder sound has more pressure and also more energy. The two always go together, so it's easy to use one where the other is meant.",
    why: [
      "Ten times the pressure pushes your eardrum ten times as hard and also makes it move ten times as fast, so it delivers 10 × 10 = 100 times the energy each second.",
      "That's why there are two numbers to remember. Ten times the pressure adds 20 decibels, while ten times the energy adds only 10. It's the same scale, and you're just counting a different factor on it.",
    ],
    fix: "Underline the word in the question, pressure or energy. For pressure, count 20 for each power of ten, and for energy, 10.",
    always: "Each power of ten counts 20 for pressure and 10 for energy.",
  },
  {
    id: "root-lost", habit: "scaling", name: "Lost the square or the square root",
    thinking: "When one thing grows, it feels natural for the other to grow by the same factor. Or maybe a square slipped by, and you used c where the rule has c², or the other way around.",
    why: [
      "The rule gives you the square of the speed: c² = γ P/ρ. Four times the stiffness makes c² four times as large, but c only twice as large, because 2 × 2 = 4.",
      "You can see it in the weather too. From −20 °C to 30 °C, the temperature counted from absolute zero goes up by 20 percent. But sound only goes from 319 to 349 m/s, which is 9 percent more.",
    ],
    fix: "Say \"c squared\" out loud when you use the rule. At the end, take the square root, or square the factor if you're working backward.",
    always: "The rule gives c². Take the square root at the end, or square if you're going backward.",
  },
  {
    id: "units-slip", habit: "units", name: "Lost a unit or a factor",
    thinking: "Your physics was right, but one number went in or came out in the wrong unit: centimeters for meters, milliseconds for seconds, Celsius for kelvins, or swings where the formula wants radians.",
    why: [
      "Twice as hot as 20 °C isn't 40 °C. Counting from absolute zero, 20 °C is 293 K, and twice that is 586 K, or 313 °C. Nothing special happens at 0 °C except that water freezes.",
      "Checking the size catches most of these slips. If your air moves back and forth by 5 meters, or your note has a wave as long as a city, something went wrong.",
    ],
    fix: "Turn everything into meters, seconds, kilograms and kelvins first. And remember that one swing is 2π radians.",
    always: "Meters, seconds, kelvins first. Then ask whether the size makes sense.",
  },
  {
    id: "shift-motion-push", habit: "change", name: "Mixed up shift, motion and push",
    thinking: "In daily life these three nearly always go together. If something has been moved, you expect it to be squeezed or pulled back. If nothing is pushing it, you expect it to be at rest. And if you push it, you expect all of it to move at once.",
    why: [
      "If a whole row of people takes one step to the right, all of them have moved and nobody is squeezed. It only gets crowded where neighbors move by different amounts.",
      "And nothing is pushing a puck on smooth ice, yet it keeps gliding. No push only means the motion doesn't change, and it's the same for the air in a wave.",
    ],
    fix: "Follow the chain in order. If neighbors move by different amounts, the air gets squeezed. If the squeeze changes along the line, the air gets pushed. And a push changes the motion.",
    always: "Uneven shifts squeeze the air, uneven squeezes push it, and a push changes its motion.",
  },
  {
    id: "pattern-for-air", habit: "names", name: "Mixed up the wave's speed and the air's",
    thinking: "Sound goes at 340 m/s, and sound is moving air, so it seems like the air must be going at 340 m/s.",
    why: [
      "When a stadium does the wave, it runs around the stands at 12 m/s, faster than you could run. But each fan only stands up and sits down.",
      "In a sound, the air moves at the speed of sound times the share by which it's squeezed. For loud talking that share is about one in a million, which leaves less than a millimeter per second.",
    ],
    fix: "Always say whose speed you mean, the pattern's or the air's.",
    always: "Speed of the air = speed of sound × share of the squeeze.",
  },
  {
    id: "waves-collide", habit: "picture", name: "Let waves collide like balls",
    thinking: "When two things meet head-on, they bump, stop or break each other. A traveling squeeze looks like a thing, so you'd expect the same from it.",
    why: [
      "Throw two stones into a pond. The rings run right through each other, and past the crossing each one is as round as before.",
      "Or listen in a full restaurant. The words from your own table cross everyone else's talk on the way to you, and they still arrive whole. If sounds bounced off each other, nobody could have a conversation there.",
    ],
    fix: "Draw each wave as if it were alone. Then add the two drawings place by place. After the crossing, each wave is what it was before.",
    always: "Waves add while they cross, and then go on unchanged.",
  },
  {
    id: "only-pressure", habit: "part", name: "Looked only at the pressure",
    thinking: "Sound is a change of pressure. So where the pressure is normal, it looks like there's no sound, and nothing that could bring it back. It's easy to forget that the motion of the air matters too.",
    why: [
      "Look at a pendulum at its lowest point. It has no height left at all, but it isn't finished. It's moving as fast as it ever does, and that carries it back up.",
      "A sound also keeps its energy in two places, in the squeeze and in the motion of the air. When one of them is gone for a moment, all the energy is in the other.",
    ],
    fix: "Ask two things about each place: how much is the air squeezed there, and how fast is it moving?",
    always: "Sound has two parts, squeeze and motion. Check both.",
  },
  {
    id: "no-warming", habit: "limits", name: "Forgot that a quick squeeze warms the air",
    thinking: "A sound doesn't feel warm, and the room stays at the same temperature. So the warming doesn't come to mind, and you left it out or looked for the missing push somewhere else.",
    why: [
      "Pump up a tire quickly and touch the pump. It's hot, because you put work into the air, and the heat had no time to get out.",
      "Even in the deepest note you can hear, a squeeze lasts only a few hundredths of a second. In that time heat creeps about a millimeter, but the nearest thin place is meters away. So the squeezed air stays a little warmer and pushes back harder.",
    ],
    fix: "Ask whether the heat has time to leave. In a sound it never does, so the stiffness is γ P and not P.",
    always: "For a quick squeeze use γ P. Only a slow one keeps its temperature.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you do need it along the way. It took some work to get there, so it felt like the answer.",
    why: [
      "A sound with 1,000 times the pressure of the faintest one is 3 powers of ten louder, so the 3 is right. But the question asks for decibels, and each power counts 20 of them.",
      "Say your number with its name: \"3 powers of ten\", \"340 squeezes a second\", \"0.0002 of the volume\". Then it's easy to tell whether it's what the question asked for.",
    ],
    fix: "Name your number and its unit. Then read the last sentence of the question again and compare.",
    always: "Name your number and its unit, then read the question once more.",
  },
];

/** A number that stands below a line: a power of ten needs brackets there. */
const under = (x: number) => (num(x).includes("×") ? `(${num(x)})` : num(x));
/** Speed of sound in air as the lesson uses it, and the mass of a cubic meter of air. */
const C = 340, RHO = 1.2;

const patternTravels: Idea = {
  id: "pattern-travels", name: "The squeeze travels, the air stays", concept: true,
  spot: "The question asks what moves, which way the air goes, or what a sound needs to get from here to there.",
  teach: [
    "Stand in a long line of people, shoulder to shoulder. Somebody at the left end bumps into their neighbor, who sways and bumps into the next one, and so on. A few seconds later the person at the right end gets a bump. Nobody has walked over. Everyone just swayed a little and is standing where they stood before, and only the bump has traveled.",
    "Air works like that line. The cone of a speaker bumps into the air in front of it and squeezes it. Squeezed air pushes harder, so it bumps the next bit of air and gets its own room back, and now the squeeze is one bit farther along. In a second it's 340 m away, while the air it started with is still in front of the speaker.",
    "Watch the direction, too. In the line of people everybody sways left and right, along the line the bump travels on, and air does the same. A rope is different: you shake it up and down while the wave runs along it. So the wavy line in a drawing of sound isn't the path of the air. It only shows where the pressure is high and where it's low.",
    "And with nobody in the line, there's no bump. Where there's no air, nothing can be passed on.",
  ],
  see: {
    demo: { plot: "airparts" },
    guess: "Look at the place 0.5 m, and leave the frequency at 170 Hz. At time 0 the pressure is highest right there. Let the time run to 6 ms. Where does that peak go, and what does the air at 0.5 m do in the meantime?",
    saw: "The peak runs off to the right, and after 6 ms it's at 2.54 m. The air at 0.5 m goes right, comes back, goes left, and ends up nearly where it started. It has gone back and forth once while the pattern moved by a whole wave of 2 m.",
  },
  plan: [
    "Ask what one bit of air does. It moves back and forth around its place, along the line the sound travels on.",
    "Ask what travels from place to place. That's the pattern of squeezed and thin air, and the energy goes with it.",
    "Check that there's something in between that can be squeezed.",
    "If there's a drawing, read its vertical axis: is it pressure, or shift to the right?",
  ],
  say: {
    ask: "If I can hear you from across the room, hasn't the air from your mouth reached my ear?",
    points: ["The air at my mouth gets squeezed and pushes the air next to it", "Each bit of air only moves back and forth around its place", "The squeeze gets passed on from bit to bit", "What moves your eardrum is the air that was already at your ear"],
    model: "No, my air stays over here. When I speak, I squeeze the air in front of my mouth. It pushes the air next to it and springs back, that air pushes the next, and so the squeeze gets passed on through the room. In the end, it's the air right beside your ear that pushes on your eardrum. You'd smell my lunch long after you heard me, and only a little of it.",
  },
  step: "Pass it on",
  before: { lesson: "gases", what: "why squeezed air pushes harder" },
  make: fromCases({
    1: [
      (r): Case => {
        const d = r.pick([1, 2, 3, 5]), [thing, place] = r.pick([["a speck of dust", "floats"], ["a tiny soap bubble", "hovers"], ["a bit of fluff", "hangs in the air"], ["a grain of pollen", "floats"]] as const);
        return {
          question: `A loudspeaker plays a steady note, and ${thing} ${place} ${many(d, "meter")} in front of it. What does the sound do to it?`,
          right: ["It moves back and forth, toward the speaker and away", "It goes along with the air around it, and that air only moves back and forth around its place."],
          wrong: [
            [`It gets carried away from the speaker at 340 m/s`, "That's the speed of the pattern. If the air itself went that fast, it would be worse than any hurricane.", "air-travels"],
            ["It bobs up and down, like the line in a drawing of sound", "Up in the drawing means more pressure. The air moves along the line the sound travels on, not across it.", "curve-for-path"],
          ],
          solution: ["It goes along with the air around it.", "That air gets pushed forward by a squeeze and pushed back a moment later.", "So it moves back and forth along the line from the speaker, around the place where it was.", "Only the pattern of squeezed and thin air travels on."],
          sense: "You couldn't see it, because the motion is smaller than a hair's width.",
          because: "If sound carried the air along, then after an hour of music all the air in the room would be piled up against the far wall. Nobody has ever noticed that.",
        };
      },
      (r): Case => {
        const who = r.pick(PEOPLE), [act, near] = r.pick([["shouts", "mouth"], ["blows a whistle", "whistle"], ["claps once", "hands"], ["plays a note on a trumpet", "trumpet"]] as const), d = r.pick([34, 68, 102, 170]);
        return {
          question: `${who} ${act}. A friend stands ${d} m away and hears it after ${many(d / C, "second")}. What has reached the friend's ear?`,
          right: ["A squeeze that the air between them has passed on", `Each bit of air pushed the next one and stayed near its place. The air from the ${near} is still beside ${who}.`],
          wrong: [
            [`The air from the ${near}, which flew across`, "It would have to fly at 340 m/s to do that, but it hardly leaves its place.", "air-travels"],
            [`Tiny particles of sound that came out of the ${near}`, "Nothing gets added to the air. Sound is only a way for the air to move.", "air-travels"],
          ],
          solution: [`At the ${near}, the air gets squeezed.`, "It pushes the air next to it, springs back, and stays near its place.", `The squeeze gets passed on, bit by bit, for ${d} m.`, "At the end, air that was beside the friend all along pushes on the eardrum."],
          sense: "The smell of a flower takes minutes to cross a room, because there the molecules themselves have to wander over.",
          because: "Put a thin sheet of plastic between the two. No air can get through, yet the friend still hears the sound, because the sheet passes on the push.",
        };
      },
      (r): Case => {
        const [wave, mover, does, v] = r.pick([["A wave of people runs around a stadium", "fan", "stands up and sits down again", 12], ["Wind sends a wave across a wheat field", "stalk", "bends and stands up again", 6], ["Dominoes fall one after another, and the fall runs along the row", "domino", "tips over where it stands", 1], ["A shove runs along a train while its cars are being coupled", "car", "jerks a little", 50]] as const);
        return {
          question: `${wave}. It runs at ${v} m/s. How far does one ${mover} get in ten seconds, and what does that have to do with sound?`,
          right: ["Nowhere, and the air in a sound stays near its place too", "The pattern travels on, and what it's made of stays behind."],
          wrong: [
            [`${v * 10} m, and the air in a sound travels along the same way`, `${v * 10} m is how far the pattern gets. No ${mover} runs along with it.`, "pattern-for-air"],
            ["Nowhere, but in a sound the air does travel to the listener", "Sound is the same kind of pattern. The air only moves back and forth around its place.", "air-travels"],
          ],
          solution: [`Follow one ${mover}. It ${does}.`, `In ten seconds the pattern gets ${v * 10} m farther, but the ${mover} doesn't.`, "In a sound, a bit of air plays the part of the " + mover + ". It moves back and forth while the squeeze travels on."],
          sense: "In every wave, look for both: the pattern that travels and the stuff that stays.",
          because: `If each ${mover} ran along with the pattern, the starting place would be empty afterward. But they're all still there.`,
        };
      },
    ],
    2: [
      (r): Case => {
        const thing = r.pick(["a ringing alarm clock", "a small electric bell", "a phone that plays music", "a singing toy bird"]), who = r.pick(PEOPLE);
        return {
          question: `${who} hangs ${thing} from a thin thread in a glass jar and pumps the air out. It's still vibrating, but it gets quieter and quieter until you can't hear it at all. Why?`,
          right: ["There's hardly any air left to pass a squeeze on", "Sound needs something that pushes back. Without it, nothing gets passed on."],
          wrong: [
            ["The pump sucks the particles of sound out of the jar", "There are no particles of sound. The pump takes out the air, and that's what would have been squeezed.", "air-travels"],
            ["The sound gets slower and slower and stops before it reaches the glass", "In thinner air at the same temperature, sound is just as fast. It gets weaker, not slower.", "one-side"],
          ],
          solution: ["It's vibrating just as before, so that can't be the reason.", "For you to hear it, it has to squeeze the air next to it, and that air has to push on the next.", "With less and less air, there's less and less to push with, so the glass hardly moves anymore.", "Let the air back in, and you hear it right away."],
          sense: "That's also why a real space battle would be silent.",
          because: "The glass was there from the beginning, and you could hear everything through it. Only the air has changed since then, so it must be the missing air that makes it silent.",
        };
      },
      (r): Case => {
        const source = r.pick(["a flute", "a loudspeaker", "a humming machine", "a violin"]), dir = r.pick(["right", "left"]);
        return {
          question: `${capital(source)} sends a steady note to the ${dir}. Pick a place where the pressure is highest right now. How far has the air there moved from its own place?`,
          right: ["Not at all. It's exactly in its own place", "It's crowded there because its neighbors have closed in from the left and from the right."],
          wrong: [
            [`As far as it ever gets, to the ${dir}`, "Where the shift is largest, the neighbors have moved by about as much. So nothing is crowded there, and the pressure is normal.", "shift-motion-push"],
            ["As far as it ever gets, upward", "The curve goes up there, but the air doesn't. High on the graph means high pressure.", "curve-for-path"],
          ],
          solution: ["It gets crowded where the air on the left has moved right and the air on the right has moved left.", "Between the two is air that hasn't moved at all, and that's where they meet.", "So the pressure is highest where the shift is zero.", "A quarter of a wave farther on it's the other way around: the largest shift and normal pressure."],
          sense: "On the graph in the lesson, the two curves are a quarter of a wave apart.",
          because: "Think of friends lining up for a photo. If everyone steps toward the middle, the one in the middle stands still, and that's exactly where it gets tight.",
        };
      },
      (r): Case => {
        const [a, b] = r.pick([["You push and pull the end of a long soft spring along its length", "You shake the end of the same spring from side to side"], ["You tap a long steel rod on its end", "You pluck a stretched string"], ["You bump into the last person in a line from behind", "You shake the end of a long rope up and down"]] as const);
        return {
          question: `Here are two ways to start a wave. First: ${a.charAt(0).toLowerCase()}${a.slice(1)}. Second: ${b.charAt(0).toLowerCase()}${b.slice(1)}. Which one is like sound in air?`,
          right: ["The first, because it pushes along the line of travel", "Air gets pushed forward and back, along the line the sound travels on."],
          wrong: [
            ["The second, because a sound is a wavy line in the air", "That line is only a graph of the pressure. In the air, nothing goes from side to side.", "curve-for-path"],
            ["Both, because the material travels along with the wave each time", "It doesn't in either one. The pattern travels, and the material stays near its place.", "air-travels"],
          ],
          solution: ["In a sound, squeezed places travel through the air. To squeeze air, you have to move neighbors toward each other along the line.", "That's exactly what happens in the first case.", "In the second case the motion is across the wave's path, so nothing gets squeezed."],
          sense: "Air couldn't even do the second one. A layer of air that slides sideways doesn't pull its neighbor along the way a rope does.",
          because: "Hold your hand flat in front of a drum. You feel pushes toward your hand and away from it, but none to the side.",
        };
      },
      (r): Case => {
        const wind = r.pick([10, 15, 20]), d = r.pick([700, 1050, 1400]), who = r.pick(["a church bell", "a siren", "a foghorn"]);
        return {
          question: `You're ${num(d)} m from ${who}, and a wind of ${wind} m/s is blowing from there toward you. Does the sound arrive sooner than on a calm day?`,
          right: ["Yes, a little, because the air it runs through is moving too", `The pattern travels at 340 m/s through the air. Over the ground, that makes ${340 + wind} m/s.`],
          wrong: [
            ["No, the speed of sound is 340 m/s, whatever the air is doing", "It's 340 m/s for somebody drifting along with the air. For you, the motion of the air gets added.", "part-missed"],
            [`Yes, because without the wind the sound couldn't reach you at all`, "You hear it on a calm day too. The squeeze doesn't need a wind to carry it.", "air-travels"],
          ],
          solution: ["The squeeze gets passed on from one bit of air to the next, so 340 m/s is its speed through the air.", `Here all of that air is moving toward you at ${wind} m/s.`, `Seen from the ground, the sound comes at 340 + ${wind} = ${340 + wind} m/s.`, `${num(d)} / ${340 + wind} = ${many(d / (340 + wind), "second")} instead of ${num(d / 340)}.`],
          sense: "Here the air really does move over the ground. But that's the wind, and the sound is riding on top of it.",
          because: "Think of somebody walking forward on a moving train. Their steps are as quick as at home, yet they pass the trees faster than the train does.",
        };
      },
    ],
    3: [
      (r): Case => {
        const source = r.pick(["The cone of a loudspeaker", "The skin of a drum", "The end of a tuning fork"]);
        return {
          question: `${source} squeezes the air on its right. Squeezed air pushes both ways, so why does the squeeze run only to the right, and not to the left as well?`,
          right: ["The backward push only stops air that's moving forward", "The air in the squeeze is already moving forward. The backward push just brings it to rest as the squeeze goes by, so nothing is left to run back."],
          wrong: [
            ["The source keeps pushing it from behind all the way", "The source only touched the first bit of air. After that the squeeze travels on its own, because its air is moving.", "only-pressure"],
            ["Squeezed air pushes only toward the listener", "It pushes equally both ways. What makes the difference is which way the air is moving.", "only-pressure"],
          ],
          solution: ["A squeeze that runs to the right has two parts: its air is crowded, and its air is moving to the right.", "In front, the push speeds up the next bit of air, so the squeeze moves ahead.", "At the back, the push is to the left, against the motion there, so it slows that air down.", "That air comes to rest just as the squeeze has gone by, so nothing is left that could run back."],
          sense: "If you let go of squeezed air that's at rest, it does run both ways, half to the left and half to the right.",
          because: "Suppose you could flip the motion of the air but leave the pressure alone. Then the same squeeze would run to the left, so the pressure by itself doesn't decide the direction.",
        };
      },
      (r): Case => {
        const who = r.pick(PEOPLE), near = r.pick(["a thunderclap makes the windows rattle", "a loud bass makes a glass on the shelf dance", "a shout makes a thin sheet of paper tremble"]);
        return {
          question: `${capital(near)}. ${who} asks: "It takes energy to move something. If no air comes over, how does the energy get here?" What's a good answer?`,
          right: ["Each bit of air pushes the next one and does work on it", "The next one moves while it's being pushed, and force times distance is energy. So the energy gets passed on along with the squeeze."],
          wrong: [
            ["The energy is in the air that flies over from the source", "No air flies over. It moves back and forth by far less than a millimeter.", "air-travels"],
            ["It takes no energy, because the pressure is back to normal afterward", "Afterward it is. But while the squeeze is passing, it pushes on something that moves, and that's work.", "only-pressure"],
          ],
          solution: ["A squeezed bit of air pushes on the next one, which gives way and moves.", "Pushing something along as it moves is work, so energy passes from the first bit to the second.", "The second does the same to the third, and the energy travels with the pattern at 340 m/s.", "At the end, the last layer pushes on the thing itself and does work on it."],
          sense: "Even a loud shout sends out only about a hundredth of a watt. We can hear it from far away because our ears are so sensitive.",
          because: "Hang ten steel balls in a row and let the first one hit. The last one flies off with the first one's energy, though the balls in between have hardly moved.",
        };
      },
      (r): Case => {
        const len = r.pick([10, 20, 50]), v = 5000, who = r.pick(PEOPLE);
        return {
          question: `${who} pushes on one end of a steel rod that's ${len} m long. When does the other end start to move?`,
          right: [`After ${many(len / v, "second")}, when a squeeze has run through it`, "In steel, too, each layer can only push the next one. That travels at the speed of sound in steel, about 5,000 m/s."],
          wrong: [
            ["At the same moment, because a steel rod moves as one piece", "It only looks that way because it's so quick. At first only the end near the hand moves, and it squeezes the steel next to it.", "shift-motion-push"],
            [`After ${many(len / C, "second")}, because sound goes at 340 m/s`, "That's the speed in air. In steel the push travels about 15 times as fast.", "source-sets-speed"],
          ],
          solution: ["Pushing on one end squeezes the steel there a tiny bit.", "The squeezed steel pushes the next layer, and so on. That's a sound running through the rod.", `In steel it goes about 5,000 m/s, so it takes ${len} / 5,000 = ${many(len / v, "second")}.`, "Only then does the far end find out that somebody is pushing."],
          sense: "Nothing in the world is perfectly stiff. A push can't get from one end to the other faster than sound travels in the material.",
          because: "Put your ear to a long railing while a friend knocks on the far end. You hear the knock twice, first through the metal and then through the air. So the knock takes time in the metal too, just less of it.",
        };
      },
    ],
  }),
};

/** Things that make a note, and the lowest and highest number of vibrations a second that they are used for. */
const NOTES = [["a tuning fork", 100, 4000], ["a flute", 262, 2100], ["a loudspeaker", 20, 20000], ["a violin string", 196, 3500], ["an organ pipe", 16, 8000], ["a singer", 80, 1100]] as const;
const noteOf = (r: { pick: <T>(l: readonly T[]) => T }, f: number): string => r.pick(NOTES.filter(([, low, high]) => f >= low && f <= high))[0];
/** Numbers on the way to a result get one digit more. Then a sum with them comes out as it is written. */
const mid = (x: number) => num(x, 4);
/** The logarithm to the base 10, as it is given in the question. */
const lg = (x: number) => num(Math.log10(x), x > 10 ? 4 : 3);

const timeAndLength: Idea = {
  id: "time-and-length", name: "Speed, time and wavelength",
  spot: "You're asked for a distance, a time, a frequency or a wavelength, and you know the speed of the sound.",
  teach: [
    "Picture a baker putting buns on a moving belt that runs at 2 meters a second. How far has a bun gone after 5 seconds? 10 meters. That's all there is to thunder: speed times time.",
    "Now the baker puts down 4 buns every second. In one second the belt moves 2 meters, so 4 buns share those 2 meters and sit half a meter apart. If the baker works twice as fast, they're twice as close. For sound, the buns are the squeezes, so the distance between them is the speed divided by how many there are each second. That's the wavelength, λ = c / f.",
    "Working faster doesn't make the belt go faster. In the same way, a high note doesn't travel faster than a low one. Its squeezes are just closer together.",
    "With an echo, draw the sound's path first. It goes there and comes back, and your clock times both.",
  ],
  see: {
    demo: { plot: "travel" },
    guess: "At 170 Hz one wave is 2 m long. Set the frequency to 340 Hz. Will the wave get longer or shorter, and by how much? Then change the time by 1 ms, first at 170 Hz and then at 340 Hz. Which wave moves farther?",
    saw: "At 340 Hz the wave is 1 m long, half as long as before. In 1 ms both waves move by the same 34 cm. So a higher note is shorter, not faster.",
  },
  plan: [
    "Draw the sound's path. Does it go one way, or there and back? Does anything else take time too?",
    "Write down the speed: 340 m/s in air, about 1,500 in water, about 5,000 in steel.",
    "Distance = speed × time. Wavelength = speed / frequency.",
    "Check the direction: a higher note must give a shorter wave, and a longer time a greater distance.",
  ],
  say: {
    ask: "Why are an organ's pipes for the deep notes so much longer than those for the high ones?",
    points: ["All notes travel at the same speed", "A deep note has only a few squeezes a second", "So they're far apart, and the wave is long", "A long wave needs a long pipe"],
    model: "All notes travel through the air at the same speed. A deep note sends out only a few squeezes each second, so each one gets far ahead before the next one comes, and the wave is several meters long. A high note sends out many, so they're close together. The pipe has to match the length of the wave, so the deep notes need long pipes.",
  },
  step: "How long is one wave?",
  before: { lesson: "interference", what: "the rule λ f = c, for light and radio waves" },
  make: (r, level): Made | null => {
    /** Follows a sound in small steps and says how far it is after a time. */
    const run = (v: number, t: number) => moving({ vx: v }, () => [0, 0], (b) => b.t > t - t / 4000, t / 2000).x;
    if (level === 1) {
      const kind = r.int(0, 3);
      if (kind < 2) {
        const [see, hear, times] = r.pick([["see lightning", "the thunder comes", [2, 3, 4, 5, 7, 8, 9, 10, 12, 15]], ["see the flash of a firework", "you hear its bang", [1.5, 2, 2.5, 3, 4]], ["see the smoke of a cannon at a festival", "you hear the shot", [1.5, 2, 3, 4, 5]], ["see a worker hit a post with a hammer", "you hear the blow", [0.5, 0.7, 0.8, 1.2, 1.5]]] as const), t = r.pick(times), d = C * t;
        if (kind === 0) return {
          question: `You ${see}, and ${hear} ${many(t, "second")} later. Sound goes at 340 m/s. How many meters away was it?`,
          right: { value: d, why: `Each second the sound gets 340 m closer, so it was 340 × ${num(t)} = ${num(d)} m away.` },
          wrong: [
            { value: C / t, why: "You divided. But a longer wait has to mean a greater distance.", mistake: "upside-down", work: [`340 / ${num(t)} = ${num(C / t)}`] },
            { value: d / 2, why: "You halved it, as you would for an echo. Here the sound only goes one way, from there to you.", mistake: "part-missed", work: [`340 × ${num(t)} / 2 = ${num(d / 2)} m`] },
            { value: d / 1000, why: "That's in kilometers. The question asks for meters.", mistake: "units-slip", work: [`${num(d)} m = ${num(d / 1000)} km`] },
          ],
          typed: { unit: "m", hint: "How far does the sound get in one second? The light takes practically no time at all." },
          solution: ["Light covers that distance in less than a ten-thousandth of a second, so you see it the moment it happens.", `The sound takes ${many(t, "second")}, and it covers 340 m every second.`, `340 × ${num(t)} = ${num(d)} m.`],
          sense: "A handy rule: a kilometer takes about three seconds.",
          proof: () => run(C, t),
        };
        return {
          question: `You ${see} ${num(d)} m away. Sound goes at 340 m/s. How many seconds later does the sound arrive?`,
          right: { value: t, why: `The sound covers 340 m each second, and ${num(d)} / 340 = ${num(t)}.` },
          wrong: [
            { value: 2 * t, why: "You counted the distance twice. That's right for an echo, but here the sound only has to come to you.", mistake: "part-missed", work: [`2 × ${num(d)} / 340 = ${num(2 * t)} s`] },
            { value: C / d, why: "You divided the wrong way around. A greater distance has to take longer.", mistake: "upside-down", work: [`340 / ${num(d)} = ${num(C / d)}`] },
            { value: d * C, why: "You multiplied, but meters times meters per second doesn't give seconds.", mistake: "upside-down", work: [`${num(d)} × 340 = ${num(d * C)}`] },
          ],
          typed: { unit: "s", hint: "How many times does 340 m fit into this distance?" },
          solution: ["The light gets here right away. You only have to wait for the sound.", "It covers 340 m each second.", `${num(d)} / 340 = ${many(t, "second")}.`],
          sense: "It takes about three seconds for each kilometer.",
          proof: () => solve((s) => run(C, s) - d, 0.01, 100),
        };
      }
      const f = r.pick([20, 34, 50, 68, 85, 100, 136, 170, 200, 250, 400, 425, 500, 680, 850, 1000, 1700, 2000, 3400, 5000, 6800, 10000, 17000, 20000]), L = C / f, thing = noteOf(r, f);
      if (kind === 2) return {
        question: `${capital(thing)} makes ${num(f)} vibrations a second. Sound goes at 340 m/s. How long is one wave in the air, in ${L < 0.1 ? "centimeters" : "meters"}?`,
        right: { value: L < 0.1 ? L * 100 : L, why: `${num(f)} squeezes share the 340 m that sound covers in a second. 340 / ${num(f)} = ${num(L)} m${L < 0.1 ? `, or ${num(L * 100)} cm` : ""}.` },
        wrong: [
          { value: f / C, why: "You divided the wrong way around. With more squeezes each second they must be closer together, so the wave must get shorter.", mistake: "upside-down", work: [`${num(f)} / 340 = ${num(f / C)}`] },
          { value: L < 0.1 ? L : L * 100, why: L < 0.1 ? "That's in meters. The question asks for centimeters." : "That's in centimeters. The question asks for meters.", mistake: "units-slip", work: [`340 / ${num(f)} = ${num(L)} m`] },
          { value: C * f, why: "You multiplied. That would give a high note a longer wave than a low one, and it's the other way around.", mistake: "upside-down", work: [`340 × ${num(f)} = ${num(C * f)}`] },
        ],
        typed: { unit: L < 0.1 ? "cm" : "m", hint: `In one second ${num(f)} squeezes go out, and the first of them gets 340 m away.` },
        solution: ["After one second, the first squeeze is 340 m away.", `Behind it are all the others from that second, ${num(f)} in all, evenly spread over the 340 m.`, `So they're 340 / ${num(f)} = ${num(L)} m apart${L < 0.1 ? `, which is ${num(L * 100)} cm` : ""}. That's the wavelength.`],
        sense: L > 5 ? "A note this deep has waves as long as a truck or a house." : L > 0.3 ? "That's about the size of a person or a piece of furniture." : "Waves this short would fit in your hands.",
        proof: () => { const first = run(C, 1 / f); return L < 0.1 ? first * 100 : first; },
      };
      return {
        question: `One wave of the sound from ${thing} is ${L < 0.1 ? `${num(L * 100)} cm` : `${num(L)} m`} long. Sound goes at 340 m/s. How many squeezes pass your ear each second?`,
        right: { value: f, why: `340 m of sound pass you each second, and a wave takes up ${num(L)} m of that: 340 / ${num(L)} = ${num(f)}.` },
        wrong: [
          { value: C * L, why: "You multiplied. But longer waves have to mean fewer squeezes a second.", mistake: "upside-down", work: [`340 × ${num(L)} = ${num(C * L)}`] },
          { value: L / C, why: "That's how long one wave takes to pass. The question asks how many pass in a second.", mistake: "stopped-early", work: [`${num(L)} / 340 = ${num(L / C)} s`] },
          { value: L < 0.1 ? C / (L * 100) : C / (L * 100), why: "The wavelength went in as centimeters, but the speed is in meters.", mistake: "units-slip", work: [`340 / ${num(L * 100)} = ${num(C / (L * 100))}`] },
        ],
        typed: { unit: "a second", hint: "How many meters of sound run past you in one second? How many waves fit into that?" },
        solution: ["In one second, 340 m of sound runs past your ear.", `Each wave takes up ${num(L)} m of it.`, `So 340 / ${num(L)} = ${num(f)} waves go by, each with one squeeze.`],
        sense: "You can hear from about 20 to 20,000 of them a second.",
        proof: () => { let waves = 0; for (let x = L / 2; x < C; x += L) waves++; return waves; },
      };
    }
    if (level === 2) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [story, v, times, unit] = r.pick([["You clap once in front of a high cliff", 340, [0.8, 1, 1.2, 1.5, 2, 2.5, 3], "The echo comes back"], ["A ship sends a short pulse of sound down to the sea floor. In water, sound goes at 1,500 m/s", 1500, [0.2, 0.4, 0.6, 1, 2, 3, 4], "The echo comes back"], ["You shout into a long straight tunnel that's closed at the far end", 340, [0.5, 0.6, 0.8, 1, 1.4], "The echo comes back"], ["A dolphin sends out a click. In water, sound goes at 1,500 m/s", 1500, [0.02, 0.04, 0.06, 0.1, 0.2], "The echo from a fish comes back"], ["A bat sends out a chirp", 340, [0.01, 0.02, 0.03, 0.05], "The echo from a moth comes back"]] as const), t = r.pick(times), d = (v * t) / 2;
        const far = story.includes("ship") ? "How deep is the sea there" : story.includes("cliff") ? "How far away is the cliff" : story.includes("tunnel") ? "How long is the tunnel" : story.includes("bat") ? "How far away is the moth" : "How far away is the fish";
        return {
          question: `${story}. ${unit} ${many(t, "second")} later. ${far}, in meters?${v === 340 ? " Sound goes at 340 m/s in air." : ""}`,
          right: { value: d, why: `In ${num(t)} s the sound covers ${num(v)} × ${num(t)} = ${num(v * t)} m. That's there and back, so half of it is ${num(d)} m.` },
          wrong: [
            { value: 2 * d, why: "That's the sound's whole trip, there and back. The question asks for one way.", mistake: "part-missed", work: [`${num(v)} × ${num(t)} = ${num(v * t)} m`] },
            { value: 4 * d, why: "You doubled where you should have halved. The time already includes both trips.", mistake: "upside-down", work: [`2 × ${num(v)} × ${num(t)} = ${num(4 * d)} m`] },
            { value: v === 340 ? (1500 * t) / 2 : (340 * t) / 2, why: v === 340 ? "You used the speed in water, but this sound travels in air." : "You used the speed in air. In water, sound is more than four times as fast.", mistake: "source-sets-speed", work: [`${v === 340 ? "1,500" : 340} × ${num(t)} / 2 = ${num(((v === 340 ? 1500 : 340) * t) / 2)} m`] },
          ],
          typed: { unit: "m", hint: "Draw the sound's path. How many times does it cover the distance?" },
          solution: [`In ${many(t, "second")} the sound covers ${num(v)} × ${num(t)} = ${num(v * t)} m.`, "It had to go there and come back, so that's twice the distance.", `${num(v * t)} / 2 = ${num(d)} m.`],
          sense: story.includes("ship") ? "Ships really do measure depth this way, all the time while they sail." : /dolphin|bat/.test(story) ? "The animal does this many times a second and uses the echoes to follow its prey." : "In general, count the seconds, take half, and allow 340 m for each.",
          proof: () => solve((x) => moving({ vx: v }, () => [0, 0], (b) => b.x >= x, x / v / 4000).t * 2 - t, d / 10, d * 10),
        };
      }
      if (kind === 1) {
        const f = r.pick([50, 100, 170, 200, 250, 400, 440, 500, 800, 1000]), d = r.pick([3.4, 6.8, 17, 34, 51, 68, 85, 170]), n = round((f * d) / C, 8), thing = noteOf(r, f), who = r.pick(PEOPLE);
        if (Math.abs(n - Math.round(n)) > 1e-9 || n < 2) return null;
        return {
          question: `${who} is listening to ${thing} from ${num(d)} m away. The note has ${f} vibrations a second, and sound goes at 340 m/s. How many whole waves are on their way between the two at any moment?`,
          right: { value: n, why: `One wave is 340 / ${f} = ${mid(C / f)} m long, and ${num(d)} / ${mid(C / f)} = ${num(n)} of them fit in between.` },
          wrong: [
            { value: f, why: `That's how many go out in a second. But a wave only takes ${many(d / C, "second")} to get there.`, mistake: "stopped-early", work: [`${f} in a second`] },
            { value: (C / f) * d, why: "You multiplied the wavelength by the distance. Ask how many times it fits.", mistake: "upside-down", work: [`${mid(C / f)} × ${num(d)} = ${num((C / f) * d)}`] },
            { value: C / f, why: "That's the length of one wave. Now see how many times it fits into the distance.", mistake: "stopped-early", work: [`340 / ${f} = ${num(C / f)} m`] },
          ],
          typed: { unit: "waves", hint: "How long is one wave, and how many times does it fit into the distance?" },
          solution: [`In one second, ${f} waves share the 340 m that sound covers: 340 / ${f} = ${mid(C / f)} m each.`, `The distance is ${num(d)} m.`, `${num(d)} / ${mid(C / f)} = ${num(n)} waves are on the way, one behind the other.`],
          sense: `A wave takes ${many(d / C, "second")} to get there. In that time ${num(n)} new ones go out.`,
          // Another way: count how many leave before the first one arrives.
          proof: () => { let sent = 0; for (let t = 0.5 / f; t < d / C; t += 1 / f) sent++; return sent; },
        };
      }
      const near = r.pick([10, 20, 30, 50]), far = near + r.pick([34, 68, 85, 102, 136, 170]), delay = (far - near) / C, event = r.pick(["At an open-air concert", "At a sports field with one loudspeaker", "At a parade with one big drum"]), who = r.some(PEOPLE, 2);
      return {
        question: `${event}, ${who[0]} stands ${near} m and ${who[1]} ${far} m from the source, in the same direction. Sound goes at 340 m/s. How many milliseconds later does ${who[1]} hear each beat?`,
        right: { value: delay * 1000, why: `The sound has ${far} − ${near} = ${far - near} m more to go. ${far - near} / 340 = ${num(delay)} s, which is ${num(delay * 1000)} ms.` },
        wrong: [
          { value: (far / C) * 1000, why: `That's how long the sound takes to reach ${who[1]}. But ${who[0]} has to wait for it too, so only the difference counts.`, mistake: "part-missed", work: [`${far} / 340 = ${num(far / C)} s`] },
          { value: delay, why: "That's in seconds. A second has 1,000 milliseconds.", mistake: "units-slip", work: [`${far - near} / 340 = ${num(delay)} s`] },
          { value: ((far - near) * C) / 1000, why: "You multiplied the distance by the speed. Time is distance divided by speed.", mistake: "upside-down", work: [`${far - near} × 340 = ${num((far - near) * C)}`] },
        ],
        typed: { unit: "ms", hint: "How much farther does the sound have to go to reach the second person? A second has 1,000 milliseconds." },
        solution: [`Both hear the same sound, but to reach ${who[1]} it has ${far} − ${near} = ${far - near} m farther to go.`, `That takes ${far - near} / 340 = ${num(delay)} s.`, `Times 1,000: ${num(delay * 1000)} ms.`],
        sense: "That's why people at the back of a big crowd seem to clap a little late.",
        proof: () => (run(1, far / C) - run(1, near / C)) * 1000,
      };
    }
    const kind = r.int(0, 3);
    if (kind === 0) {
      const h = r.pick([20, 30, 45, 60, 80, 100, 120]), fall = Math.sqrt((2 * h) / G_EARTH), up = h / C, t = fall + up, who = r.pick(PEOPLE), hole = r.pick(["a deep well", "an old mine shaft", "a hole in a cave"]);
      return {
        question: `${who} drops a stone into ${hole}. The water is ${h} m below. How many seconds later can you hear the splash? (g = 9.8 m/s², sound goes at 340 m/s, and we'll ignore what the air does to the stone.)`,
        right: { value: t, why: `The stone falls for √(2 × ${h} / 9.8) = ${mid(fall)} s, and the sound takes ${h} / 340 = ${mid(up)} s to come up. Together that's ${num(t)} s.` },
        wrong: [
          { value: fall, why: "That's when the stone hits the water. The splash still has to come up.", mistake: "part-missed", work: [`√(2 × ${h} / 9.8) = ${num(fall)} s`] },
          { value: 2 * up, why: "You counted the sound's trip twice, as you would for an echo. But on the way down it's the stone that moves, and falling takes far longer.", mistake: "part-missed", work: [`2 × ${h} / 340 = ${num(2 * up)} s`] },
          { value: up, why: "That's only the sound's trip. Before that, the stone has to fall.", mistake: "part-missed", work: [`${h} / 340 = ${num(up)} s`] },
          { value: (2 * h) / G_EARTH + up, why: "You left out the square root. The height goes as the square of the time.", mistake: "root-lost", work: [`2 × ${h} / 9.8 = ${mid((2 * h) / G_EARTH)}`, `${mid((2 * h) / G_EARTH)} + ${mid(up)} = ${num((2 * h) / G_EARTH + up)}`] },
        ],
        typed: { unit: "s", hint: "Two things happen one after the other. First the stone falls, then the sound comes up." },
        solution: [`The stone falls from rest: ${h} = ½ × 9.8 × t². So t² = 2 × ${h} / 9.8 = ${mid((2 * h) / G_EARTH)}, and t = ${mid(fall)} s.`, `Then the sound comes up at a steady 340 m/s: ${h} / 340 = ${mid(up)} s.`, `Add the two: ${mid(fall)} + ${mid(up)} = ${num(t)} s.`],
        sense: "The sound takes only a small part of the time. But if you left it out, you'd think the hole was deeper than it is.",
        proof: () => moving({ y: h }, () => [0, -G_EARTH], (b) => b.y <= 0, 0.0002).t + moving({ vy: C }, () => [0, 0], (b) => b.y >= h, 0.0001).t,
      };
    }
    if (kind === 1) {
      const [stuff, through, v] = r.pick([["a steel rail", "the rail", 5000], ["the ice of a frozen lake", "the ice", 3800], ["the frozen ground", "the ground", 3000], ["a long steel railing", "the railing", 5000]] as const), lag = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2]), slow = 1 / C - 1 / v, d = lag / slow, who = r.pick(PEOPLE);
      return {
        question: `Far away, somebody hits ${stuff} with a hammer. ${who} hears two bangs, the first through ${through}, where sound goes at ${num(v)} m/s, and the second ${many(lag, "second")} later through the air, at 340 m/s. How many meters away is the hammer?`,
        right: { value: d, why: `For each meter, the sound in the air falls behind by 1/340 − 1/${num(v)} = ${mid(slow)} s. A delay of ${num(lag)} s takes ${num(lag)} / ${mid(slow)} = ${num(d)} m.` },
        wrong: [
          { value: C * lag, why: `You started counting at the first bang. But by then the sound in the air had already been traveling for as long as the first one took.`, mistake: "part-missed", work: [`340 × ${num(lag)} = ${num(C * lag)} m`] },
          { value: v * lag, why: `${num(lag)} s is the faster sound's lead, not how long it took.`, mistake: "part-missed", work: [`${num(v)} × ${num(lag)} = ${num(v * lag)} m`] },
          { value: (v - C) * lag, why: "You used the difference of the speeds. That would be right if both had traveled for the same time, but here they covered the same distance.", mistake: "part-missed", work: [`${num(v)} − 340 = ${num(v - C)}`, `${num(v - C)} × ${num(lag)} = ${num((v - C) * lag)} m`] },
        ],
        typed: { unit: "m", hint: "Both sounds cover the same distance d. Write down both times and subtract them." },
        solution: [`Both cover the same distance d. Through the air that takes d/340, and through ${through} it takes d/${num(v)}.`, `The difference is ${num(lag)} s: d × (1/340 − 1/${num(v)}) = ${num(lag)}.`, `1/340 − 1/${num(v)} = ${num(1 / C, 5)} − ${num(1 / v, 5)} = ${mid(slow)} s for each meter.`, `d = ${num(lag)} / ${mid(slow)} = ${num(d)} m.`],
        sense: `As a check, ${num(d)} m takes ${num(d / C)} s through the air and ${num(d / v)} s through ${through}. The difference is right.`,
        // Another way: let the fast one start later by this time, and see where it catches up.
        proof: () => { let t = lag; while (v * (t - lag) < C * t) t += 1e-5; return C * t; },
      };
    }
    if (kind === 2) {
      const t1 = r.pick([0.6, 0.8, 1, 1.2, 1.5]), t2 = round(t1 + r.pick([0.4, 0.5, 0.8, 1, 1.5]), 3), d = (C * (t1 + t2)) / 2, who = r.pick(PEOPLE), place = r.pick(["between two high cliffs", "in a wide canyon with straight walls", "between two long buildings"]);
      return {
        question: `${who} stands ${place} and claps once. One echo comes from the left after ${many(t1, "second")}, and one from the right after ${many(t2, "second")}. Sound goes at 340 m/s. How far apart are the two walls, in meters?`,
        right: { value: d, why: `The left wall is 340 × ${num(t1)} / 2 = ${num((C * t1) / 2)} m away, and the right one is ${num((C * t2) / 2)} m away. Together that's ${num(d)} m.` },
        wrong: [
          { value: 2 * d, why: "You counted each path there and back. Each echo covered its distance twice.", mistake: "part-missed", work: [`340 × (${num(t1)} + ${num(t2)}) = ${num(2 * d)} m`] },
          { value: (C * (t2 - t1)) / 2, why: `That's how much farther away the right wall is than the left one. ${who} is standing between them, so the two distances add.`, mistake: "stopped-early", work: [`340 × (${num(t2)} − ${num(t1)}) / 2 = ${num((C * (t2 - t1)) / 2)} m`] },
          { value: (C * t2) / 2, why: "That's the distance to the right wall alone. The left one is on the other side.", mistake: "part-missed", work: [`340 × ${num(t2)} / 2 = ${num((C * t2) / 2)} m`] },
        ],
        typed: { unit: "m", hint: "Find the distance to each wall by itself. Then think about where the person is standing." },
        solution: [`Left: the sound covers 340 × ${num(t1)} = ${num(C * t1)} m there and back, so the wall is ${num((C * t1) / 2)} m away.`, `Right: 340 × ${num(t2)} = ${num(C * t2)} m there and back, so ${num((C * t2) / 2)} m.`, `${who} is between the two: ${num((C * t1) / 2)} + ${num((C * t2) / 2)} = ${num(d)} m.`],
        sense: "The echoes don't stop there. Each one goes on to bounce off the opposite wall, so more and weaker echoes follow.",
        proof: () => { const wall = (t: number) => run(C, t / 2); return wall(t1) + wall(t2); },
      };
    }
    const less = r.pick([5, 10, 15, 20, 25]), d = r.pick([170, 340, 510, 680, 1020]), v = C * (1 - less / 100), late = d / v - d / C, low = r.pick(["bass guitar", "tuba", "big drum", "double bass"]), high = r.pick(["flute", "violin", "whistle", "trumpet"]);
    return {
      question: `Suppose deep notes traveled ${less} percent slower than high ones, which go at 340 m/s. A ${low} and a ${high} start together, ${num(d)} m from you. How many seconds late would the ${low} be?`,
      right: { value: late, why: `The ${low} would travel at ${num(v)} m/s. ${num(d)} / ${num(v)} − ${num(d)} / 340 = ${num(d / v, 5)} − ${num(d / C)} = ${num(late)} s.` },
      wrong: [
        { value: d / v, why: `That's the whole travel time of the ${low}. But the ${high} also needs ${num(d / C)} s, so the delay is only the difference.`, mistake: "part-missed", work: [`${num(d)} / ${num(v)} = ${num(d / v)} s`] },
        { value: d / (C - v), why: "You divided the distance by the difference of the speeds. Work out the two times and subtract those instead.", mistake: "upside-down", work: [`340 − ${num(v)} = ${num(C - v)}`, `${num(d)} / ${num(C - v)} = ${num(d / (C - v))}`] },
        { value: ((d / C) * less) / 100, why: `You took ${less} percent of the time. But ${less} percent less speed isn't ${less} percent more time, because you have to divide the time by ${num(1 - less / 100)}.`, mistake: "upside-down", work: [`${num(d / C)} × ${num(less / 100)} = ${num(((d / C) * less) / 100)} s`] },
      ],
      typed: { unit: "s", hint: "How long does each of the two take to get to you?" },
      solution: [`${less} percent slower than 340 m/s is ${num(v)} m/s.`, `The ${high} takes ${num(d)} / 340 = ${num(d / C)} s.`, `The ${low} would take ${num(d)} / ${num(v)} = ${num(d / v, 5)} s.`, `So it would be ${num(d / v, 5)} − ${num(d / C)} = ${num(late)} s late.`],
      sense: "Everybody would hear that, and nobody ever has. So all notes must travel at the same speed.",
      proof: () => (d - run(v, d / C)) / v,
    };
  },
};

/** The faintest sound that can be heard, in pascals. */
const FAINTEST = 0.00002;
const level = (ratio: number) => 20 * Math.log10(ratio);
/** 10 × 10 × 10, or the number itself when it is short. */
const tens = (n: number) => Array(n).fill("10").join(" × ");
const zeros = (n: number) => num(10 ** n);
const SOUNDS = [["a rustling leaf", 1], ["a whisper", 1.5], ["a quiet street at night", 2], ["a normal conversation", 3], ["a vacuum cleaner", 3.5], ["heavy traffic", 4], ["a jackhammer", 5], ["a jet engine close by", 6]] as const;
const LOUD = [["a vacuum cleaner", 70], ["a violin", 70], ["a chain saw", 105], ["a siren", 110], ["a drill", 90], ["a barking dog", 80], ["a trumpet", 95], ["a lawn mower", 90], ["a motorcycle", 85], ["a church bell", 100]] as const;

const decibels: Idea = {
  id: "decibels", name: "Decibels count factors",
  spot: "The question mentions decibels, or compares the pressure or energy of one sound with another: louder, farther away, or several at once.",
  teach: [
    "Imagine people told you their wealth by the number of zeros. Somebody with 1,000 dollars says 3, and somebody with a million says 6. The second isn't twice as rich but a thousand times. One step up always means ten times as much, wherever you start. Decibels are that kind of scale, just with finer steps.",
    "For the pressure of a sound, each factor of 10 counts 20 steps. The faintest sound has 0 decibels, 10 times its pressure is 20, 100 times is 40, and 1,000 times is 60. So first ask how many times as large the pressure is, then how many zeros that has, and count 20 for each.",
    "You compare two sounds the same way. Twice the pressure is 6 decibels more, whether you start at 30 or at 90. You never double the number.",
    "Why 20 and not 10? Because the scale was made for energy, with 10 for each zero. Ten times the pressure delivers a hundred times the energy, which is two zeros, so it counts 20.",
  ],
  see: {
    demo: { plot: "tenpower" },
    guess: "How many decibels more is twice the pressure? Take a guess. Then move the slider until 10 to the power s is as close to 2 as you can get, and multiply that s by 20. After that, set s to 0.5, which belongs to 10 decibels. How many times as large is the pressure?",
    saw: "At s = 0.3 you read 1.9953, which is nearly 2, and 20 × 0.3 = 6. So twice the pressure is 6 decibels more, not twice the number. At s = 0.5 you read 3.1623, so 10 decibels is only about 3 times the pressure. But 3.1623 × 3.1623 = 10, and that's the factor in the energy.",
  },
  plan: [
    "Is the factor about pressure or about energy?",
    "How many times as large is it? Divide one by the other.",
    "Which power of 10 is that? For pressure count 20 for each power, and for energy 10.",
    "Add that to the level you start from, or subtract it if the sound gets quieter.",
    "To go backward for pressure, divide the step by 20 and raise 10 to that power.",
  ],
  say: {
    ask: "One lawn mower makes 90 decibels. Do two of them make 180?",
    points: ["Decibels count factors, not amounts", "Two mowers give twice the energy", "Twice the energy is only 3 decibels more", "180 decibels would be 30,000 times the pressure"],
    model: "No, they make about 93. Decibels don't count how much there is, but how many times as much. A second mower doubles the energy, and a factor of 2 in energy is only 3 decibels. To get from 90 to 100, I'd need ten mowers. And 180 decibels would be a sound that breaks things.",
  },
  step: "Counting in powers of ten",
  before: { lesson: "algebra", what: "logarithms, which ask what power of 10 you need to get a number" },
  make: (r, lvl): Made | null => {
    if (lvl === 1) {
      const kind = r.int(0, 3);
      if (kind === 0) {
        const n = r.int(1, 6), of = SOUNDS.filter(([, p]) => Math.abs(p - n) <= 0.5), what = of.length ? r.pick(of)[0] : "a sound", energy = r.chance(0.35), power = energy ? 2 * n : n, L = 20 * n;
        return {
          question: `The sound of ${what} brings your ear ${zeros(power)} times the ${energy ? "energy" : "pressure"} of the faintest sound you can hear. How many decibels is that?`,
          right: { value: L, why: `${zeros(power)} is 10 to the power ${power}. For ${energy ? "energy" : "pressure"}, each power counts ${energy ? 10 : 20}: ${energy ? 10 : 20} × ${power} = ${L}.` },
          wrong: [
            { value: energy ? 2 * L : L / 2, why: energy ? "You took 20 for each power. That's for pressure. For energy it's 10." : "You took 10 for each power. That's for energy. For pressure it's 20.", mistake: "pressure-or-energy", work: [`${energy ? 20 : 10} × ${power} = ${energy ? 2 * L : L / 2}`] },
            { value: 10 ** power, why: "That's the factor itself. Decibels count its powers of ten.", mistake: "level-like-amount", work: [`${zeros(power)} times, so ${zeros(power)} decibels`] },
            { value: power, why: `${power} is the power of ten. Each one counts ${energy ? 10 : 20} decibels.`, mistake: "stopped-early", work: [`${zeros(power)} is 10 to the power ${power}`] },
          ],
          typed: { unit: "decibels", hint: `How many zeros does ${zeros(power)} have? For ${energy ? "energy" : "pressure"}, each of them counts ${energy ? 10 : 20}.` },
          solution: [`Which power of 10 is ${zeros(power)}? ${power === 1 ? "It's 10 itself, so the power is 1" : `It's ${power <= 6 ? tens(power) : `a 1 with ${power} zeros`}, so the power is ${power}`}.`, energy ? "Ten times the energy adds 10 decibels." : "Ten times the pressure adds 20 decibels.", `The faintest sound has 0 decibels, so this one has ${energy ? 10 : 20} × ${power} = ${L}.`],
          sense: L >= 110 ? "At 120 decibels, sound starts to hurt." : L <= 40 ? "That's very quiet. A normal conversation is about 60 decibels." : "On this scale, 0 is the faintest sound you can hear, and 120 hurts.",
          proof: () => solve((x) => 10 ** (x / 20) - 10 ** n, -10, 200),
        };
      }
      if (kind === 1) {
        const up = r.chance(0.5), n = r.int(1, up ? 5 : 3), [thing, base] = r.pick(LOUD), start = up ? r.pick([10, 20, 30, 40]) : base, step = 20 * n, end = up ? start + step : start - step;
        if (end < 10 || end > 125) return null;
        return {
          question: up
            ? `A sound of ${start} decibels grows until its pressure is ${zeros(n)} times as large. How many decibels does it have now?`
            : `Up close, ${thing} makes ${start} decibels. Behind a thick wall, only 1/${zeros(n)} of the pressure is left. How many decibels are left?`,
          right: { value: end, why: `A factor of ${zeros(n)} in the pressure is ${n === 1 ? "one power" : `${n} powers`} of ten, so ${step} decibels ${up ? "more" : "less"}: ${start} ${up ? "+" : "−"} ${step} = ${end}.` },
          wrong: [
            { value: up ? start * 10 ** n : start / 10 ** n, why: `You ${up ? "multiplied" : "divided"} the decibels. The factor belongs to the pressure, and in decibels it becomes a step.`, mistake: "level-like-amount", work: [`${start} ${up ? "×" : "/"} ${zeros(n)} = ${num(up ? start * 10 ** n : start / 10 ** n)}`] },
            { value: up ? start + step / 2 : start - step / 2, why: "You counted 10 for each power of ten. That's right for energy. Here it's the pressure that changes, and that counts 20.", mistake: "pressure-or-energy", work: [`${start} ${up ? "+" : "−"} 10 × ${n} = ${up ? start + step / 2 : start - step / 2}`] },
            { value: step, why: `That's only the step. The sound started at ${start}.`, mistake: "stopped-early", work: [`20 × ${n} = ${step}`] },
          ].filter((w) => w.value !== 0),
          typed: { unit: "decibels", hint: `How many decibels go with a factor of ${zeros(n)} in the pressure? Add them or subtract them.` },
          solution: [`Ten times the pressure is a step of 20 decibels.`, `${zeros(n)} is ${n === 1 ? "one such factor" : `${tens(n)}, so ${n} such factors`}: ${n === 1 ? "20" : `${n} × 20 = ${step}`} decibels.`, `${up ? "It gets louder, so add" : "It gets quieter, so subtract"}: ${start} ${up ? "+" : "−"} ${step} = ${end} decibels.`],
          sense: "The step is the same wherever you start, which is what makes the scale so handy.",
          proof: () => solve((x) => 10 ** ((x - start) / 20) - (up ? 10 ** n : 10 ** -n), -50, 300),
        };
      }
      if (kind === 2) {
        const n = r.int(1, 6), p = FAINTEST * 10 ** n, L = 20 * n, what = r.pick(["in a library", "in a kitchen", "in a workshop", "on a street", "at a concert", "in a classroom", "in a car"]);
        if ((n === 6 || n === 1) && !what.includes("concert") && !what.includes("library")) return null;
        if (n >= 5 && what.includes("library")) return null;
        return {
          question: `${capital(what)}, somebody measures a sound with a pressure of ${num(p)} Pa. The faintest sound you can hear has 0.00002 Pa. How many decibels is it?`,
          right: { value: L, why: `${num(p)} / 0.00002 = ${zeros(n)}, which is 10 to the power ${n}. And 20 × ${n} = ${L}.` },
          wrong: [
            { value: L / 2, why: "You counted 10 for each power of ten. That's for energy. Pressure counts 20.", mistake: "pressure-or-energy", work: [`10 × ${n} = ${L / 2}`] },
            { value: 10 ** n, why: `That's how many times larger the pressure is. Decibels count the powers of ten in that number.`, mistake: "stopped-early", work: [`${num(p)} / 0.00002 = ${zeros(n)}`] },
            { value: n, why: `${n} is the power of ten. Each one counts 20 decibels.`, mistake: "stopped-early", work: [`${zeros(n)} is 10 to the power ${n}`] },
          ],
          typed: { unit: "decibels", hint: "First divide by the pressure of the faintest sound. What power of 10 do you get?" },
          solution: [`Compare it with the faintest sound: ${num(p)} / 0.00002 = ${zeros(n)}.`, `That's 10 to the power ${n}.`, `Each power of ten in the pressure counts 20 decibels: 20 × ${n} = ${L}.`],
          sense: "The normal pressure of the air is 100,000 Pa, so every sound is only a tiny change in that.",
          proof: () => { let [q, steps] = [FAINTEST, 0]; while (q < p * 0.999) { q *= 10 ** 0.1; steps += 2; } return steps; },
        };
      }
      const [a, b, highs, lows] = r.pick([["The first alarm clock", "the second", [70, 80, 90], [50, 60]], ["The old fan", "the new one", [60, 65, 70], [25, 30, 40, 45, 50]], ["The street by day", "the same street at night", [70, 75, 80], [30, 35, 40, 50, 60]], ["The conversation at the table", "a whisper", [60, 65, 70], [20, 25, 30, 40, 45]], ["A concert, close to the stage,", "the empty hall afterward", [100, 105, 110], [20, 25, 30, 40, 45, 50]], ["A jackhammer beside you", "a quiet library", [90, 95, 100, 110], [30, 35, 40, 50]], ["A siren close by", "a bedroom at night", [100, 110, 120], [20, 30, 40]]] as const), high = r.pick(highs), low = r.pick(lows), n = (high - low) / 20, energy = r.chance(0.5), W = energy ? 100 ** n : 10 ** n;
      if (!Number.isInteger(n) || n < 1) return null;
      return {
        question: `${a} has ${high} decibels, and ${b} has ${low}. How many times as ${energy ? "much energy" : "large a pressure"} does the louder sound bring to your ear?`,
        right: { value: W, why: `The step is ${high} − ${low} = ${20 * n} decibels. For ${energy ? "energy, 10" : "pressure, 20"} decibels mean a factor of 10, so it's 10 to the power ${energy ? 2 * n : n}, or ${num(W)}.` },
        wrong: [
          { value: high / low, why: "You divided the decibels. They count factors, so only their difference means anything.", mistake: "level-like-amount", work: [`${high} / ${low} = ${num(high / low)}`] },
          { value: energy ? 10 ** n : 100 ** n, why: energy ? "That's the factor for the pressure. The energy goes as its square." : "That's the factor for the energy. The pressure only goes as its square root.", mistake: "pressure-or-energy", work: [`${20 * n} / ${energy ? 20 : 10} = ${energy ? n : 2 * n} powers of ten`] },
          { value: 20 * n, why: `That's the step in decibels. The question asks for the factor behind it.`, mistake: "stopped-early", work: [`${high} − ${low} = ${20 * n}`] },
        ],
        typed: { unit: "times", hint: `Take the difference in decibels. How many powers of ten in the ${energy ? "energy" : "pressure"} is that?` },
        solution: [`Going from ${low} to ${high} decibels is a step of ${20 * n}.`, energy ? "For energy, 10 decibels mean a factor of 10." : "For pressure, 20 decibels mean a factor of 10.", `${20 * n} / ${energy ? 10 : 20} = ${energy ? 2 * n : n}, so it's 10 to the power ${energy ? 2 * n : n} = ${num(W)} times.`],
        sense: energy ? "That's a lot more energy, and yet your ear can handle both. That's why the scale counts powers." : `In energy, it's even ${num(100 ** n)} times as much.`,
        proof: () => { let f = 1; for (let i = 0; i < 20 * n; i++) f *= 10 ** (energy ? 0.1 : 0.05); return f; },
      };
    }
    if (lvl === 2) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const f = r.pick([2, 3, 4, 5, 20, 30, 50, 200]), [thing, start] = r.pick(LOUD), up = r.chance(0.7) && f <= 5, energy = r.chance(0.3), step = energy ? level(f) / 2 : level(f), end = up ? start + step : start - step, word = energy ? "energy" : "pressure";
        if (end < 5) return null;
        return {
          question: `The sound of ${thing} has ${start} decibels at your ear. Then its ${word} at your ear becomes ${up ? `${f} times as large` : `1/${f} of what it was`}. How many decibels does it have now? (log₁₀ of ${f} is ${lg(f)}.)`,
          right: { value: end, why: `A factor of ${f} in the ${word} is ${energy ? 10 : 20} × ${lg(f)} = ${num(step)} decibels. ${start} ${up ? "+" : "−"} ${num(step)} = ${num(end)}.` },
          wrong: [
            { value: up ? start * f : start / f, why: `You ${up ? "multiplied" : "divided"} the decibels by ${f}. The factor belongs to the ${word}, and in decibels it's a step.`, mistake: "level-like-amount", work: [`${start} ${up ? "×" : "/"} ${f} = ${num(up ? start * f : start / f)}`] },
            { value: up ? start + (energy ? 2 * step : step / 2) : start - (energy ? 2 * step : step / 2), why: energy ? "You took 20 times the logarithm. That's for a factor in the pressure. For energy it's 10." : "You took 10 times the logarithm. That's for a factor in the energy. For pressure it's 20.", mistake: "pressure-or-energy", work: [`${energy ? 20 : 10} × ${lg(f)} = ${num(energy ? 2 * step : step / 2)}`] },
            { value: step, why: `That's only the step. The sound had ${start} decibels before.`, mistake: "stopped-early", work: [`${energy ? 10 : 20} × ${lg(f)} = ${num(step)}`] },
            { value: up ? start + f : start - f, why: `You ${up ? "added" : "subtracted"} ${f} decibels. But a factor of ${f} isn't a step of ${f}.`, mistake: "level-like-amount", work: [`${start} ${up ? "+" : "−"} ${f} = ${up ? start + f : start - f}`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "decibels", hint: `Turn the factor ${f} into a step: ${energy ? 10 : 20} times its logarithm.` },
          solution: [`In decibels, a factor in the ${word} becomes a step: ${energy ? 10 : 20} × log₁₀ of the factor.`, `${energy ? 10 : 20} × ${lg(f)} = ${num(step)} decibels.`, `It gets ${up ? "louder, so add it" : "quieter, so subtract it"}: ${start} ${up ? "+" : "−"} ${num(step)} = ${num(end)} decibels.`],
          sense: `Worth remembering: twice the pressure is 6 decibels, and twice the energy is 3.`,
          proof: () => solve((x) => 10 ** ((x - start) / (energy ? 10 : 20)) - (up ? f : 1 / f), -100, 400),
        };
      }
      if (kind === 1) {
        const far = r.pick([2, 3, 4, 5, 10, 20, 30]), near = r.pick([1, 2, 5, 10]), [thing, start] = r.pick(LOUD), step = level(far), end = start - step;
        if (end < 15) return null;
        return {
          question: `In an open field you hear ${thing} at ${start} decibels from ${many(near, "meter")} away. Then you walk until you're ${near * far} m away. How many decibels are left? (Out in the open, ${far} times the distance means 1/${far} of the pressure. log₁₀ of ${far} is ${lg(far)}.)`,
          right: { value: end, why: `1/${far} of the pressure is 20 × ${lg(far)} = ${num(step)} decibels less: ${start} − ${num(step)} = ${num(end)}.` },
          wrong: [
            { value: start / far, why: `You divided the decibels by ${far}. It's the pressure that gets divided, and for the level that means a step down.`, mistake: "level-like-amount", work: [`${start} / ${far} = ${num(start / far)}`] },
            { value: start - step / 2, why: "You took 10 times the logarithm. This factor is in the pressure, so it's 20. In the energy, the factor would be the square.", mistake: "pressure-or-energy", work: [`${start} − 10 × ${lg(far)} = ${num(start - step / 2)}`] },
            { value: start - 2 * step, why: "You squared the factor and then still took 20. The square is for energy, and there each power of ten counts 10.", mistake: "pressure-or-energy", work: [`${far}² = ${far * far}`, `${start} − 20 × ${mid(2 * Math.log10(far))} = ${num(start - 2 * step)}`] },
            { value: step, why: "That's how much quieter it gets. The question asks what's left.", mistake: "stopped-early", work: [`20 × ${lg(far)} = ${num(step)}`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "decibels", hint: `The pressure falls to 1/${far}. How many decibels down is that?` },
          solution: [`Out in the open, the energy spreads over a sphere. At ${far} times the distance, that sphere has ${far} × ${far} times the area.`, `So the energy falls to 1/${far * far} and the pressure to 1/${far}.`, `20 × log₁₀ ${far} = 20 × ${lg(far)} = ${num(step)} decibels down.`, `${start} − ${num(step)} = ${num(end)} decibels.`],
          sense: "Every time you double the distance you lose 6 decibels, whether you're near the source or far away.",
          // Another way: spread the energy over the larger sphere, and count the level by energy.
          proof: () => start + 10 * Math.log10((4 * Math.PI * near ** 2) / (4 * Math.PI * (near * far) ** 2)),
        };
      }
      const L = r.pick([26, 30, 34, 46, 50, 54, 66, 70, 74, 80, 86, 94]), p = FAINTEST * 10 ** (L / 20), what = r.pick(L < 45 ? ["A sound level meter in a bedroom", "A phone app in a library", "A baby monitor"] : L < 72 ? ["A sound level meter in an office", "A phone app in a classroom", "A meter in a kitchen"] : ["The display at a concert", "A meter beside a busy road", "A sound level meter in a workshop"]);
      return {
        question: `${what} shows ${L} decibels. The faintest sound you can hear has a pressure of 0.00002 Pa. How many times as large is the pressure of this sound?`,
        right: { value: p / FAINTEST, why: `${L} / 20 = ${num(L / 20)}, so it's 10 to the power ${num(L / 20)}, which is ${num(p / FAINTEST)}.` },
        wrong: [
          { value: 10 ** (L / 10), why: `You divided by 10. That gives the factor in the energy. For the pressure, divide by 20.`, mistake: "pressure-or-energy", work: [`${L} / 10 = ${num(L / 10)}`, `10 to the power ${num(L / 10)} is ${num(10 ** (L / 10))}`] },
          { value: L / 20, why: "That's the power of ten. Now raise 10 to that power.", mistake: "stopped-early", work: [`${L} / 20 = ${num(L / 20)}`] },
          { value: L, why: "You took the level as a factor. Then 0 decibels would mean no sound at all, but it's the faintest one you can hear.", mistake: "level-like-amount", work: [`${L} decibels, so ${L} times`] },
        ],
        typed: { unit: "times", hint: "How many steps of 20 decibels are in it? Each step is one power of ten, and part of a step is part of a power." },
        solution: ["level = 20 × log₁₀ of the factor, so the logarithm is the level divided by 20.", `${L} / 20 = ${num(L / 20)}.`, `10 to the power ${num(L / 20)} is ${num(p / FAINTEST)}.`],
        sense: `The pressure itself is about ${num(p, 2)} Pa. That's next to nothing compared with the 100,000 Pa of the air.`,
        proof: () => { let f = 1; for (let i = 0; i < L; i++) f *= 10 ** 0.05; return f; },
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [thing, start] = r.pick(LOUD), near = r.pick([1, 2, 5, 10]), drop = r.pick([20, 26, 30, 34, 40, 46]), goal = start - drop, far = near * 10 ** (drop / 20);
      if (goal < 35 || far > 1500) return null;
      return {
        question: `From ${many(near, "meter")} away, ${thing} has ${start} decibels. In an open field, how many meters away do you have to be for only ${goal} to be left? (Out in the open, twice the distance means half the pressure.)`,
        right: { value: far, why: `${start} − ${goal} = ${drop} decibels is ${many(drop / 20, "power")} of ten in the pressure, a factor of ${mid(10 ** (drop / 20))}, and the distance changes by the same factor: ${near} × ${mid(10 ** (drop / 20))} = ${num(far)} m.` },
        wrong: [
          { value: near * 10 ** (drop / 10), why: "You divided by 10. That gives the factor in the energy, and the distance only goes as its square root.", mistake: "pressure-or-energy", work: [`${drop} / 10 = ${num(drop / 10)}`, `${near} × ${mid(10 ** (drop / 10))} = ${num(near * 10 ** (drop / 10))} m`] },
          { value: (near * start) / goal, why: "You let the decibels fall to half at twice the distance. It's the pressure that does that.", mistake: "level-like-amount", work: [`${near} × ${start} / ${goal} = ${num((near * start) / goal)} m`] },
          { value: near * drop, why: `${drop} is a step in decibels, not a factor. Turn it into one first.`, mistake: "level-like-amount", work: [`${near} × ${drop} = ${near * drop} m`] },
          { value: 10 ** (drop / 20), why: `That's how many times as far away you have to be. You started at ${many(near, "meter")}.`, mistake: "stopped-early", work: [`${drop} / 20 = ${num(drop / 20)}`, `10 to the power ${num(drop / 20)} is ${mid(10 ** (drop / 20))}`] },
        ],
        typed: { unit: "m", hint: "How many decibels have to go? What factor in the pressure is that? And how does the pressure change with distance?" },
        solution: [`${start} − ${goal} = ${drop} decibels have to go.`, `20 decibels is a factor of 10 in the pressure, so ${drop} is 10 to the power ${drop}/20 = ${num(drop / 20)}, a factor of ${mid(10 ** (drop / 20))}.`, "Out in the open, that many times less pressure means that many times the distance.", `${near} × ${mid(10 ** (drop / 20))} = ${num(far)} m.`],
        sense: "In a real field, the grass and the air soak up a bit more, so it gets quiet a little sooner.",
        proof: () => solve((d) => 10 * Math.log10((d / near) ** 2) - drop, near, near * 1e5),
      };
    }
    if (kind === 1) {
      const N = r.pick([2, 3, 4, 5, 8, 10, 20, 30, 50, 100]), [thing, one] = r.pick([["violin", 70], ["singer", 72], ["lawn mower", 85], ["barking dog", 80], ["vacuum cleaner", 70], ["cricket", 50], ["machine in a hall", 78], ["motorcycle", 85]] as const), step = 10 * Math.log10(N), all = one + step;
      return {
        question: `One ${thing} brings ${one} decibels to your ear. How many decibels do you get from ${N} of them, all equally loud and equally far away? (Their squeezes come at random times, so the energies add. log₁₀ of ${N} is ${lg(N)}.)`,
        right: { value: all, why: `${N} times the energy is 10 × ${lg(N)} = ${num(step)} decibels more: ${one} + ${num(step)} = ${num(all)}.` },
        wrong: [
          { value: one * N, why: `You multiplied the decibels. ${one * N > 190 ? `No sound in the air can have ${num(one * N)} of them.` : one * N >= 135 ? `${one * N} decibels would be a gunshot right beside your ear.` : `${one * N} decibels would be as loud as a jackhammer.`}`, mistake: "level-like-amount", work: [`${N} × ${one} = ${num(one * N)}`] },
          { value: one + 2 * step, why: `You took 20 times the logarithm, which would be right for ${N} times the pressure. But what adds up here is the energy.`, mistake: "pressure-or-energy", work: [`${one} + 20 × ${lg(N)} = ${num(one + 2 * step)}`] },
          { value: step, why: `That's what the others add. The first one already makes ${one} by itself.`, mistake: "stopped-early", work: [`10 × ${lg(N)} = ${num(step)}`] },
        ],
        typed: { unit: "decibels", hint: `${N} sources give ${N} times the energy. How many decibels is that factor?` },
        solution: [`The energies of ${N} sources add up, so you get ${N} times the energy of one.`, "For energy, each factor of 10 counts 10 decibels.", `10 × log₁₀ ${N} = 10 × ${lg(N)} = ${num(step)} decibels.`, `${one} + ${num(step)} = ${num(all)} decibels.`],
        sense: "That's why a choir is louder than one singer, but a hundred singers don't sound a hundred times as loud.",
        // Another way: go back to energies, add them one by one, and turn the sum into a level.
        proof: () => { let energy = 0; for (let i = 0; i < N; i++) energy += 10 ** (one / 10); return 10 * Math.log10(energy); },
      };
    }
    const [plug, less] = r.pick([["foam ear plugs take", 26], ["wax ear plugs take", 20], ["ear protectors take", 30], ["a closed window takes", 28], ["a thick door takes", 34], ["a double window takes", 40]] as const), [thing, start] = r.pick(LOUD.filter(([, l]) => l >= 85)), back = r.pick([2, 3, 4, 5, 10]), after = start - less + level(back);
    return {
      question: `${capital(plug)} away ${less} decibels. The sound of ${thing} has ${start} decibels outside. Then the source moves in to 1/${back} of the distance, so its pressure outside becomes ${back} times as large. How many decibels get through now? (log₁₀ of ${back} is ${lg(back)}.)`,
      right: { value: after, why: `Outside it's now ${start} + 20 × ${lg(back)} = ${mid(start + level(back))} decibels. Take away ${less}, and ${num(after)} get through.` },
      wrong: [
        { value: start - less + back, why: `You added ${back} decibels. But a factor of ${back} in the pressure is ${num(level(back))} decibels.`, mistake: "level-like-amount", work: [`${start} − ${less} + ${back} = ${start - less + back}`] },
        { value: (start - less) * back, why: `You multiplied the level by ${back}. The factor belongs to the pressure.`, mistake: "level-like-amount", work: [`${start} − ${less} = ${start - less}`, `${start - less} × ${back} = ${(start - less) * back}`] },
        { value: start - less + level(back) / 2, why: "You took 10 times the logarithm. This factor is in the pressure, so it's 20.", mistake: "pressure-or-energy", work: [`${start} − ${less} + 10 × ${lg(back)} = ${num(start - less + level(back) / 2)}`] },
        { value: start + level(back), why: "That's the level outside. Part of it still gets blocked.", mistake: "part-missed", work: [`${start} + ${mid(level(back))} = ${mid(start + level(back))}`] },
      ],
      typed: { unit: "decibels", hint: "Turn the factor into a step. Then just add and subtract the steps." },
      solution: [`${back} times the pressure is 20 × ${lg(back)} = ${mid(level(back))} decibels more.`, `Outside: ${start} + ${mid(level(back))} = ${mid(start + level(back))} decibels.`, `${less} of them get blocked: ${mid(start + level(back))} − ${less} = ${num(after)} decibels.`],
      sense: `What gets blocked is always the same factor. ${less} decibels less means 1/${num(10 ** (less / 20))} of the pressure.`,
      proof: () => 20 * Math.log10((((FAINTEST * 10 ** (start / 20)) * back) / 10 ** (less / 20)) / FAINTEST),
    };
  },
};

/** Extra pressure in pascals for a squeeze by a share of the volume: link two of the lesson. */
const pressureOf = (share: number) => C * C * RHO * share;

const bendPushes: Idea = {
  id: "bend-pushes", name: "From shift to squeeze to push",
  spot: "You know how far bits of air have moved, or how the pressure changes along a line, and you want to know how much the air is squeezed or how it speeds up.",
  teach: [
    "Think of cars on a road with 20 m between them. If every driver moves up 5 m, the gaps are still 20 m. If one moves up 5 and the car ahead only 2, the gap shrinks by 3. So moving by itself doesn't make things tight. What counts is the difference between neighbors. For air, the squeeze is how much less the front one has moved than the one behind, divided by the distance between them.",
    "Next, who gets pushed? A slice of air feels its neighbors on both sides. If both are squeezed equally, their pushes cancel, however hard they are. Something is left over only if one side is squeezed more. So the push comes from the difference between two squeezes, and a squeeze was already a difference between two shifts.",
    "A difference of differences is a bend. Take three neighbors with shifts 0, 1 and 0. The step up is 1 and the step down is −1, so the bend is −1 − 1 = −2, and the middle one gets pushed back. With 0, 1 and 2, both steps are 1. There's no bend and no push, even though the air has moved.",
    "And all a push does is change the motion. Without one, the air keeps whatever speed it has.",
  ],
  see: {
    demo: { plot: "airparts" },
    guess: "Leave the time at 0 and look at the place 2 m. The curve of the shift has its peak there, so the air has moved as far to the right as it gets. What's the pressure there, and on which side is it higher? So which way will this air be pushed?",
    saw: "At 2 m the pressure is exactly normal, because the neighbors have moved by nearly the same amount. But to the right the pressure is high and to the left it's low, so the air gets pushed left, back toward its place. A peak in the curve of the shift gets pushed down, just as the wave equation says.",
  },
  plan: [
    "Write down the neighbors' shifts with their signs, plus to the right.",
    "Squeezed share = (shift behind − shift ahead) / distance between them.",
    "Extra density = that share × 1.2 kg/m³. Extra pressure = c² × extra density.",
    "Push on a cubic meter = how much the pressure falls per meter. Divide by 1.2 kg/m³ to get the acceleration.",
    "Or in one step: acceleration = c² × bend, where the bend is the difference of the two slopes divided by the distance.",
  ],
  say: {
    ask: "All the air in a stretch of pipe has moved 1 mm to the right, the same everywhere. Why isn't it squeezed, and why doesn't it spring back?",
    points: ["Squeezing needs neighbors that move by different amounts", "Here every gap is as large as before", "So the pressure is the same on both sides of every slice", "Nothing pushes, so the air keeps whatever motion it has"],
    model: "Air only gets squeezed where neighbors have moved by different amounts. Here everything has moved by the same millimeter, so every bit of air has as much room as before and the pressure is normal. It's also the same on both sides of each slice, so nothing pushes the air back. There's no spring tying it to its old place. Only its neighbors can push it.",
  },
  step: "What the equation says",
  before: { lesson: "newtons-laws", what: "how the total force changes a motion" },
  make: (r, lvl): Made | null => {
    if (lvl === 1) {
      const kind = r.int(0, 2);
      if (kind < 2) {
        const L = r.pick([10, 20, 50]), a = r.int(-4, 9), b = r.not(-4, 9, [a]), unit = 0.001, share = ((a - b) * unit) / L, percent = share * 100, tight = share > 0, [sa, sb] = [num(a * unit), num(b * unit)];
        if (a === 0 || b === 0) return null;
        const at = (n: number, text: string) => (n > 0 ? `${text} mm to the right` : `${num(Math.abs(n) * unit)} mm to the left`);
        return {
          question: `A slice of air is ${L} mm thick. A sound moves its left face ${at(a, sa)} and its right face ${at(b, sb)}. By how many percent does its density change? (Plus for denser, minus for thinner.)`,
          right: { text: `${num(percent)} %`, value: percent, why: `The slice gets ${num(Math.abs(a - b) * unit)} mm ${tight ? "thinner, so the air in it gets denser" : "thicker, so the air in it gets less dense"}. ${num(Math.abs(a - b) * unit)} / ${L} is ${num(Math.abs(percent))} percent.` },
          wrong: [
            { text: `${num(-percent)} %`, value: -percent, why: `The size is right. But the slice gets ${tight ? "thinner, and the same air in less room is denser" : "thicker, and the same air in more room is less dense"}.`, mistake: "upside-down", work: [`${sb} − ${a < 0 ? `(${sa})` : sa} = ${num((b - a) * unit)} mm`, `${num((b - a) * unit)} / ${L} is ${num(-percent)} percent`] },
            { text: `${num((a * unit * 100) / L)} %`, value: (a * unit * 100) / L, why: "You only used the shift of the left face. If the right face had moved just as far, nothing would be squeezed.", mistake: "shift-motion-push", work: [`${sa} / ${L} is ${num((a * unit * 100) / L)} percent`] },
            ...(a + b !== 0 ? [{ text: `${num(((a + b) * unit * 100) / L)} %`, value: ((a + b) * unit * 100) / L, why: "You added the two shifts. What counts is how much they differ.", mistake: "shift-motion-push", work: [`${sa} ${b < 0 ? "−" : "+"} ${num(Math.abs(b) * unit)} = ${num((a + b) * unit)} mm`] }] : []),
            { text: `${num((a - b) * unit)} %`, value: (a - b) * unit, why: `That's the change in millimeters. Compare it with the slice's ${L} mm.`, mistake: "stopped-early", work: [`${num((a - b) * unit)} mm`] },
          ],
          solution: [`Count to the right as plus. The left face moves by ${sa} mm, and the right face by ${sb} mm.`, `The thickness changes by ${sb} − ${a < 0 ? `(${sa})` : sa} = ${num((b - a) * unit)} mm.`, `Compared with ${L} mm, that's ${num((b - a) * unit)} / ${L}, or ${num(-percent)} percent.`, `The same air now has ${tight ? "less" : "more"} room, so the density changes by the same share the other way, ${num(percent)} percent.`],
          sense: "Even this would be a very loud sound. When somebody talks, the share is only about one part in 7 million.",
          proof: () => 100 * (L / (L + (b - a) * unit) - 1),
        };
      }
      const s1 = r.int(-3, 6), s2 = r.int(-3, 6), s3 = r.int(-3, 6), bend = s1 - 2 * s2 + s3, dir = bend > 0 ? "right" : "left";
      if (bend === 0 || (s1 === 0 && s3 === 0 && s2 === 1)) return null;
      const both = (n: number) => (n < 0 ? `(${num(n)})` : num(n));
      return {
        question: `Three neighboring bits of air have moved by ${num(s1)}, ${num(s2)} and ${num(s3)}, counted to the right, all in the same small unit. How big is the bend, and which way does the middle one get pushed?`,
        right: { text: `${num(bend)}, pushed to the ${dir}`, value: bend, why: `The steps are ${num(s2 - s1)} and ${num(s3 - s2)}. The bend is how much the step changes: ${num(s3 - s2)} − ${both(s2 - s1)} = ${num(bend)}. The push has the same sign.` },
        wrong: [
          { text: `${num(-bend)}, pushed to the ${bend > 0 ? "left" : "right"}`, value: -bend, why: "You subtracted the steps in the wrong order. The bend is the second step minus the first.", mistake: "upside-down", work: [`${num(s2 - s1)} − ${both(s3 - s2)} = ${num(-bend)}`] },
          { text: `${num(s3 - s1)}, pushed to the ${s3 > s1 ? "right" : "left"}`, value: s3 - s1, why: "That's the slope over both steps. An even slope doesn't push anything, because both sides are squeezed the same.", mistake: "stopped-early", work: [`${num(s3)} − ${both(s1)} = ${num(s3 - s1)}`] },
          { text: `${num(s2)}, pushed to the ${s2 > 0 ? "left, back to its place" : "right, back to its place"}`, value: s2, why: "That's how far the middle one has moved. But nothing ties it to its old place. Only its neighbors push it.", mistake: "shift-motion-push", work: [`The shift is ${num(s2)}`] },
        ].filter((w) => w.value !== 0),
        solution: [`From the first to the second, the shift changes by ${num(s2)} − ${both(s1)} = ${num(s2 - s1)}.`, `From the second to the third, it changes by ${num(s3)} − ${both(s2)} = ${num(s3 - s2)}.`, `The bend is the change in these steps: ${num(s3 - s2)} − ${both(s2 - s1)} = ${num(bend)}.`, `The acceleration is c² times the bend, so it's ${bend > 0 ? "positive, which means to the right" : "negative, which means to the left"}.`],
        sense: `The middle one gets pushed toward the average of its neighbors, ${num((s1 + s3) / 2)}. Right now it's at ${num(s2)}.`,
        // Another way: the push from each side by itself. A gap that has shrunk pushes.
        proof: () => { const [leftSqueeze, rightSqueeze] = [s1 - s2, s2 - s3]; return leftSqueeze - rightSqueeze; },
      };
    }
    if (lvl === 2) {
      const kind = r.int(0, 1);
      if (kind === 0) {
        const L = r.pick([5, 10, 20, 50]), a = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), b = r.pick([0, 0.1, 0.2, 0.3, 0.4]), toward = r.chance(0.6), less = toward ? a + b : a - b, share = (less * 1e-6) / (L / 1000), p = pressureOf(share);
        if (less < 0.05) return null;
        const right = b === 0 ? "its right face not at all" : `its right face ${num(b)} µm to the ${toward ? "left" : "right"}`;
        return {
          question: `A slice of air is ${L} mm thick. A sound moves its left face ${num(a)} µm to the right and ${right}. By how many pascals does the pressure in it go up? (1 µm is 0.000001 m. Use c = 340 m/s and 1.2 kg for a cubic meter.)`,
          right: { value: p, why: `The slice loses ${num(less)} µm out of ${L} mm, a share of ${num(share)}. The pressure goes up by c² × 1.2 × that share: ${num(p)} Pa.` },
          wrong: [
            { value: pressureOf(((toward ? a - b : a + b) * 1e-6) / (L / 1000)), why: toward ? "The two faces move toward each other, so both shifts make the slice thinner. You subtracted one from the other." : "Both faces move the same way, so only the difference makes the slice thinner. You added them.", mistake: "shift-motion-push", work: [`${num(a)} ${toward ? "−" : "+"} ${num(b)} = ${num(toward ? a - b : a + b)} µm`] },
            { value: 1.2 * share, why: "That's the extra density. You still need link two, so multiply by c².", mistake: "stopped-early", work: [`The same share of 1.2 kg/m³ is ${num(1.2 * share)} kg/m³`] },
            { value: C * RHO * share, why: "You multiplied by c, but link two has c².", mistake: "root-lost", work: [`340 × 1.2 × ${num(share)} = ${num(C * RHO * share)}`] },
            { value: p / 1000, why: `The ${L} mm went in as meters.`, mistake: "units-slip", work: [`${num(less * 1e-6)} / ${L} = ${num((less * 1e-6) / L)}`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "Pa", hint: "How much thinner does the slice get, and what share of its thickness is that? From there go on to the density, and then to the pressure." },
          solution: [
            `The faces move closer by ${b === 0 ? num(a) : `${num(a)} ${toward ? "+" : "−"} ${num(b)} = ${num(less)}`} µm.`,
            `As a share of ${L} mm: ${num(less * 1e-6)} / ${num(L / 1000)} = ${num(share)}.`,
            `The density goes up by the same share of its 1.2 kg/m³, which is ${num(1.2 * share)} kg/m³.`,
            `Extra pressure = c² × extra density = 340 × 340 × ${num(1.2 * share)} = ${num(p)} Pa.`,
          ],
          sense: `The normal pressure is 100,000 Pa, so this is a very small change, and yet it's a sound of ${num(level(p / FAINTEST), 2)} decibels.`,
          proof: () => { const before = RHO, after = (RHO * (L / 1000)) / (L / 1000 - less * 1e-6); return C * C * (after - before); },
        };
      }
      const p = r.pick([0.5, 1, 2, 4, 6, 8, 10, 12]), q = r.pick([0, 0, 0.5, 1, 2, 3]), d = r.pick([0.05, 0.1, 0.2, 0.25, 0.4, 0.5]), a = (p - q) / d / RHO;
      if (p <= q || a > 200) return null;
      return {
        question: `At one place in a sound the pressure is ${num(p)} Pa above normal, and ${num(d * 100)} cm farther to the right it's ${q === 0 ? "just normal" : `${num(q)} Pa above normal`}. It falls evenly in between. What's the acceleration of the air there, in m/s²? (A cubic meter of air has a mass of 1.2 kg.)`,
        right: { value: a, why: `The pressure falls by ${num(p - q)} Pa in ${num(d)} m, so ${num((p - q) / d)} N push on each cubic meter. Divided by 1.2 kg, that's ${num(a)} m/s².` },
        wrong: [
          { value: (p - q) / d, why: "That's the push on a cubic meter, in newtons. Divide it by the 1.2 kg that has to be moved.", mistake: "stopped-early", work: [`${num(p - q)} / ${num(d)} = ${num((p - q) / d)}`] },
          { value: (p - q) / (d * 100) / RHO, why: "The centimeters went in as meters.", mistake: "units-slip", work: [`${num(p - q)} / ${num(d * 100)} / 1.2 = ${num((p - q) / (d * 100) / RHO)}`] },
          { value: p / RHO, why: "You divided the pressure itself. What pushes the air is how quickly the pressure falls from place to place.", mistake: "shift-motion-push", work: [`${num(p)} / 1.2 = ${num(p / RHO)}`] },
          { value: ((p - q) / d) * RHO, why: "You multiplied by the mass. But more mass is harder to speed up.", mistake: "upside-down", work: [`${num((p - q) / d)} × 1.2 = ${num(((p - q) / d) * RHO)}`] },
        ],
        typed: { unit: "m/s²", hint: "How much does the pressure fall for each meter? That's the push on one cubic meter." },
        solution: [`The pressure falls by ${num(p)} − ${num(q)} = ${num(p - q)} Pa over ${num(d)} m. For each meter, that's ${num((p - q) / d)} Pa.`, `Take one cubic meter of air. The push on its left face is ${num((p - q) / d)} N stronger than the push on its right face.`, `Its mass is 1.2 kg, so a = ${num((p - q) / d)} / 1.2 = ${num(a)} m/s², to the right.`],
        sense: a > 19.6 ? `That's ${num(a / 9.8, 2)} times the acceleration of a falling stone. But it only lasts for a tiny part of a second.` : a > 9.8 ? "That's a bit more than a falling stone gets." : "That's less than a falling stone gets.",
        // Another way: a thin slice, 1 mm thick and 2 square meters large, with its two pushes.
        proof: () => { const thick = 0.001, face = 2, at = (x: number) => p - ((p - q) * x) / d; return ((at(0.01) - at(0.01 + thick)) * face) / (RHO * thick * face); },
      };
    }
    const water = r.chance(0.25), [v, rho, where] = water ? [1500, 1000, "in water"] : [C, RHO, "in air"], gap = r.pick(water ? [0.1, 0.2, 0.5] : [0.02, 0.05, 0.1, 0.2]), scale = r.pick([0.1, 0.01]), s = [r.int(-3, 6), r.int(-3, 6), r.int(-3, 6)].map((n) => round(n * scale, 4)), bend = (s[0] - 2 * s[1] + s[2]) * 1e-6 / gap ** 2, a = v * v * bend, slope = ((s[2] - s[0]) * 1e-6) / (2 * gap);
    if (Math.abs(bend) < 1e-12 || Math.abs(a) < 0.05 || Math.abs(a) > 400) return null;
    const signed = (x: number) => `${num(x)} m/s²`, inside = num(round((s[0] - 2 * s[1] + s[2]), 4));
    return {
      question: `Three places ${where} are ${num(gap * 100)} cm apart along the line of a sound. At one moment the shifts there are ${num(s[0])}, ${num(s[1])} and ${num(s[2])} µm to the right. What's the acceleration of the ${water ? "water" : "air"} in the middle, with plus to the right? (Sound goes at ${num(v)} m/s ${water ? "there" : "in air"}, and 1 µm is 0.000001 m.)`,
      right: { text: signed(a), value: a, why: `The two steps differ by ${inside} µm. Divided by ${num(gap)}², that's a bend of ${num(bend)} per meter, and c² times the bend is ${num(a)}.` },
      wrong: [
        { text: signed(-a), value: -a, why: `The size is right. But the middle one gets pushed toward the average of its neighbors, and that's ${a > 0 ? "farther to the right" : "farther to the left"} than ${num(s[1])}.`, mistake: "upside-down", work: [`The sign of ${inside} was flipped.`] },
        { text: signed(v * v * slope), value: v * v * slope, why: "You used the slope over the two steps. The slope gives the squeeze, but what pushes is the change in the slope.", mistake: "stopped-early", work: [`${num(slope)} × ${num(v)}² = ${num(v * v * slope)}`] },
        { text: signed((v * v * bend) * gap), value: v * v * bend * gap, why: "You divided by the distance once. That gives you slopes. To get how the slope changes per meter, divide by it again.", mistake: "root-lost", work: [`${inside} µm / ${num(gap)} m, then × ${num(v)}²`] },
        { text: signed(v * bend), value: v * bend, why: "You multiplied by c, but the wave equation has c².", mistake: "root-lost", work: [`${num(v)} × ${num(bend)} = ${num(v * bend)}`] },
      ].filter((w) => w.value !== 0),
      solution: [
        `The wave equation says acceleration = c² × bend. To get the bend, start with the two steps: ${num(s[1])} − ${s[0] < 0 ? `(${num(s[0])})` : num(s[0])} = ${num(round(s[1] - s[0], 4))} µm and ${num(s[2])} − ${s[1] < 0 ? `(${num(s[1])})` : num(s[1])} = ${num(round(s[2] - s[1], 4))} µm.`,
        `Now take the second minus the first: ${inside} µm.`,
        `Each step covers ${num(gap)} m, and so does the change from one step to the next, so divide twice: ${inside} × 10⁻⁶ / ${num(gap)}² = ${num(bend)} per meter.`,
        `Times c²: ${num(v)}² × ${bend < 0 ? `(${num(bend)})` : num(bend)} = ${num(a)} m/s².`,
      ],
      sense: `The middle one gets pushed to the ${a > 0 ? "right" : "left"}. It has moved by ${num(s[1])} µm, and its neighbors by ${num(round((s[0] + s[2]) / 2, 4))} µm on average. The push is always toward that average.`,
      // Another way: go around the three links. Two squeezes, two pressures, one push on the slice between them.
      proof: () => { const [left, right] = [v * v * rho * ((s[0] - s[1]) * 1e-6 / gap), v * v * rho * ((s[1] - s[2]) * 1e-6 / gap)]; return (left - right) / gap / rho; },
    };
  },
};

const airCreeps: Idea = {
  id: "air-creeps", name: "How fast and how far the air itself moves",
  spot: "The question is about the air itself and not the wave: how fast it moves in a sound, how far it goes back and forth, or how strongly it's squeezed.",
  teach: [
    "Think of a traffic jam that runs backward along a highway. The jam moves at 15 km/h, while the cars go at a completely different speed, and nobody would mix up the two. A sound has two speeds as well, the squeeze's and the air's.",
    "How are they connected? Take one meter of air, and let a squeeze run over it that crowds it by a thousandth. Once the squeeze has come in, this meter is 1 mm shorter, so its near end has moved forward by 1 mm. That took as long as the sound needs to go 1 m. So while the sound goes 1 m, the air goes 1 mm, which means the air has a thousandth of the speed of sound.",
    "That's the rule: speed of the air = speed of sound × share of the squeeze. Ordinary sounds squeeze the air by a millionth or less, so it moves at less than a millimeter per second.",
    "And it soon turns around. A bit of air that swings f times a second only gets as far as its greatest speed divided by 2π f. So a high note moves the air even less than a deep note with the same pressure.",
  ],
  see: {
    demo: { plot: "airparts" },
    guess: "Leave the frequency at 170 Hz. At time 0 the pressure is highest at 0.5 m, and the shift there is zero. Go forward by 1 ms. Has the air at 0.5 m moved with the wave or against it? Do the same at 1.5 m, where the air is thinnest.",
    saw: "After 1 ms the shift at 0.5 m is 0.88 of its largest value, to the right, so the squeezed air moves along with the wave. At 1.5 m it's 0.88 to the left, so thin air moves against the wave. Where the air is squeezed the most, it also moves the fastest.",
  },
  plan: [
    "Say whose speed you mean, the pattern's or the air's.",
    "Find the share by which the air is squeezed. If you know the pressure: share = extra pressure / (c² × 1.2).",
    "Speed of the air = speed of sound × share. Squeezed air moves along with the wave, thin air against it.",
    "For the distance: greatest distance = greatest speed / (2π f).",
    "Check the size. In ordinary sounds it's less than a hair's width.",
  ],
  say: {
    ask: "Sound crosses the room at 340 m/s. Why don't I feel a wind?",
    points: ["What crosses the room is the squeeze", "The air moves at 340 m/s times the share by which it's squeezed", "That share is about a millionth or less", "And it turns around hundreds of times a second"],
    model: "What crosses the room at that speed is the squeeze and not the air. The air itself moves much more slowly, at the speed of sound times the share by which it's squeezed. When I talk, that share is less than a millionth, so the air moves at a small fraction of a millimeter per second. And it changes direction hundreds of times a second, so it never gets anywhere.",
  },
  step: "Two speeds in one sound",
  before: { lesson: "harmonic-oscillator", what: "greatest speed = ω × greatest distance, for anything that swings" },
  make: (r, lvl): Made | null => {
    if (lvl === 1) {
      const kind = r.int(0, 2);
      if (kind < 2) {
        const [N, say] = r.pick([[10000, "10,000"], [20000, "20,000"], [40000, "40,000"], [50000, "50,000"], [100000, "100,000"], [200000, "200,000"], [500000, "500,000"], [1e6, "a million"], [2e6, "2 million"], [5e6, "5 million"]] as const), [stuff, v] = r.pick([["air", 340], ["air", 340], ["helium", 1000], ["water", 1500]] as const), u = v / N, [unit, factor] = u >= 0.01 ? (["cm/s", 100] as const) : (["mm/s", 1000] as const), what = r.pick(N <= 100000 ? ["A very loud sound", "A bang close by", "The sound of a siren close by"] : ["A sound", "A steady note", "A short tone"]);
        // In water even the loudest sound of a ship squeezes by far less than in air.
        if (stuff === "water" && N < 500000) return null;
        return {
          question: `${what} squeezes ${stuff} by 1 part in ${say}. In ${stuff}, sound goes at ${num(v)} m/s. How fast does the ${stuff} itself move at the peak, in ${unit === "cm/s" ? "centimeters" : "millimeters"} per second?`,
          right: { value: u * factor, why: `Speed of the ${stuff} = speed of sound × share: ${num(v)} / ${under(N)} = ${num(u)} m/s, which is ${num(u * factor)} ${unit}.` },
          wrong: [
            { value: u, why: `That's right in meters per second. The question asks for ${unit === "cm/s" ? "centimeters" : "millimeters"}.`, mistake: "units-slip", work: [`${num(v)} / ${under(N)} = ${num(u)} m/s`] },
            { value: v * factor, why: `That's the speed of the pattern. The ${stuff} itself moves ${say} times more slowly.`, mistake: "pattern-for-air", work: [`${num(v)} m/s = ${num(v * factor)} ${unit}`] },
            { value: v * N, why: "You multiplied by the large number. The share is one divided by it.", mistake: "upside-down", work: [`${num(v)} × ${num(N)} = ${num(v * N)}`] },
            ...(stuff === "air" ? [] : [{ value: (340 / N) * factor, why: `You used the speed of sound in air. In ${stuff} it's ${num(v)} m/s.`, mistake: "source-sets-speed", work: [`340 / ${under(N)} = ${num(340 / N)} m/s`] }]),
          ],
          typed: { unit, hint: `By what share is it squeezed? The ${stuff} moves at that same share of the speed of sound.` },
          solution: [`While the sound runs over a piece of ${stuff}, the piece gets shorter by its share, 1 part in ${say}. So one end moves by that share of the length while the sound covers all of it.`, `So the ${stuff} goes ${say} times more slowly than the sound: ${num(v)} / ${under(N)} = ${num(u)} m/s.`, `In ${unit}, that's ${num(u * factor)}.`],
          sense: u * 1000 > 100 ? "That's still slower than a walk, and it turns around almost at once." : `A snail does about 1 mm/s. Meanwhile, the sound itself covers ${num(v)} m every second.`,
          // Another way: let the front of the squeeze run over a rod of 10 m for as long as it takes, and see how far its near end has moved.
          proof: () => { const length = 10, time = length / v, shorter = length - (length * (N - 1)) / N; return (shorter / time) * factor; },
        };
      }
      const u = r.pick([0.5, 1, 2, 3.4, 5, 6.8, 10, 17, 34]), N = 340 / (u / 1000), what = r.pick(["a very loud concert", "a siren close by", "a bang", "a jackhammer", "a horn"]);
      return {
        question: `In the sound of ${what}, the air moves at ${num(u)} mm/s at the peak. Sound goes at 340 m/s. The air is squeezed by 1 part in how many?`,
        right: { value: N, why: `The air moves at ${num(u / 1000)} m/s, and 340 / ${under(u / 1000)} = ${num(N)}, so it's 1 part in ${num(N)}.` },
        wrong: [
          { value: 340 / u, why: "The millimeters went in as meters. Turn the speed of the air into m/s first.", mistake: "units-slip", work: [`340 / ${num(u)} = ${num(340 / u)}`] },
          { value: 340 * (u / 1000), why: "You multiplied. Faster air has to mean a stronger squeeze, and so a smaller number here.", mistake: "upside-down", work: [`340 × ${num(u / 1000)} = ${num(340 * (u / 1000))}`] },
        ],
        typed: { unit: "parts", hint: "How many times slower than the sound is the air?" },
        solution: [`Put both in the same unit: ${num(u)} mm/s is ${num(u / 1000)} m/s.`, "Share of the squeeze = speed of the air / speed of sound.", `340 / ${under(u / 1000)} = ${num(N)}, so 1 part in ${num(N)}.`],
        sense: "Even the loudest sounds your ear can stand squeeze the air by less than one part in 5,000.",
        proof: () => solve((n) => u / 1000 - 340 / n, 100, 1e8),
      };
    }
    if (lvl === 2) {
      const [what, sizes] = r.pick([
        ["a whisper", [0.001, 0.002, 0.004]], ["somebody talking close by", [0.02, 0.04, 0.05, 0.08, 0.1]], ["a loud radio", [0.1, 0.2, 0.3, 0.4]], ["a vacuum cleaner", [0.08, 0.1, 0.2]], ["a passing truck", [0.2, 0.4, 0.5, 0.8]],
        ["a choir", [0.2, 0.3, 0.5, 0.6]], ["a trumpet close by", [1, 2, 3, 4]], ["a siren close by", [4, 5, 6, 8, 10]], ["a jet engine", [10, 15, 20, 30]],
      ] as const);
      const backward = r.chance(0.4), p = r.pick(sizes), share = p / (C * C * RHO), u = C * share;
      /** The speed as it is given in the backward question, and the share and the pressure that follow from it. */
      const given = round(u * 1000, 3) / 1000, part = given / C, found = C * C * RHO * part;
      if (backward) return {
        question: `In the sound of ${what}, the air moves at ${num(given * 1000)} mm/s at the peak. How many pascals above normal is the pressure there? (Sound goes at 340 m/s, and a cubic meter of air has a mass of 1.2 kg.)`,
        right: { value: found, why: `The share is ${num(given)} / 340 = ${mid(part)}. The extra pressure is 340² × 1.2 × ${mid(part)} = ${num(round(found))} Pa.` },
        wrong: [
          { value: found * 1000, why: "The millimeters went in as meters.", mistake: "units-slip", work: [`340 × 1.2 × ${num(given * 1000)} = ${num(round(found * 1000))}`] },
          { value: RHO * part * C, why: "You multiplied the extra density by c, but link two has c².", mistake: "root-lost", work: [`1.2 × ${mid(part)} = ${mid(RHO * part)} kg/m³`, `340 × ${mid(RHO * part)} = ${num(C * RHO * part)}`] },
          { value: part * 100000, why: "You took that share of the normal pressure. But a quick squeeze raises the pressure 1.4 times as much, because the air gets warmer too.", mistake: "no-warming", work: [`${mid(part)} × 100,000 = ${num(part * 100000)} Pa`] },
        ],
        typed: { unit: "Pa", hint: "First find the share, which is the speed of the air divided by the speed of sound. Then the extra density, then the pressure." },
        solution: [`${num(given * 1000)} mm/s is ${num(given)} m/s. As a share of the speed of sound, that's ${num(given)} / 340 = ${mid(part)}.`, `So the density goes up by 1.2 × ${mid(part)} = ${mid(RHO * part)} kg/m³.`, `Extra pressure = c² × extra density = 340 × 340 × ${mid(RHO * part)} = ${num(round(found))} Pa.`],
        sense: `That's ${num(level(p / FAINTEST), 2)} decibels. The normal pressure of the air is 100,000 Pa.`,
        proof: () => solve((q) => q / (C * RHO) - given, 0, 1000),
      };
      return {
        question: `At its peak, the sound of ${what} raises the pressure by ${num(p)} Pa. How fast does the air move there, in millimeters per second? (Sound goes at 340 m/s, and a cubic meter of air has a mass of 1.2 kg.)`,
        right: { value: u * 1000, why: `The share is ${num(p)} / (340² × 1.2) = ${mid(share)}. Times 340 m/s, that's ${num(u)} m/s, or ${num(u * 1000)} mm/s.` },
        wrong: [
          { value: share * 1000, why: "That's the share of the squeeze. Multiply it by the speed of sound.", mistake: "stopped-early", work: [`${num(p)} / (340 × 340 × 1.2) = ${mid(share)}`] },
          { value: C * 1000, why: "That's the speed of the pattern. The air only moves at a tiny share of it.", mistake: "pattern-for-air", work: ["340 m/s = 340,000 mm/s"] },
          { value: u, why: "That's in meters per second. The question asks for millimeters.", mistake: "units-slip", work: [`340 × ${mid(share)} = ${num(u)} m/s`] },
          { value: (p / 100000) * C * 1000, why: "You compared it with the normal pressure. That would be right if squeezed air didn't get warmer. But it does, so it takes less of a squeeze to get the same pressure.", mistake: "no-warming", work: [`${num(p)} / 100,000 = ${num(p / 100000)}`, `340 × ${num(p / 100000)} = ${num((p / 100000) * C)} m/s`] },
        ],
        typed: { unit: "mm/s", hint: "Use link two backward: extra density = extra pressure / c². What share of 1.2 is that?" },
        solution: [`Extra density = extra pressure / c² = ${num(p)} / (340 × 340) = ${mid(p / (C * C))} kg/m³.`, `As a share of 1.2 kg/m³, that's ${mid(p / (C * C))} / 1.2 = ${mid(share)}.`, `Speed of the air = 340 × ${mid(share)} = ${num(u)} m/s, which is ${num(u * 1000)} mm/s.`],
        sense: `That's a sound of ${num(level(p / FAINTEST), 2)} decibels, and still ${u * 1000 < 1 ? "the air moves more slowly than a snail" : u * 1000 < 60 ? "the air only crawls" : "the air is slower than a walk"}.`,
        // Another way: the peak passes over the air. Add up the push of a rising pressure along the way.
        proof: () => { const front = 0.2, dt = front / C / 1000; return moving({}, () => [p / front / RHO, 0], (b) => b.t > front / C - dt / 2, dt).vx * 1000; },
      };
    }
    const byLevel = r.chance(0.5), L = r.pick([40, 60, 80, 100, 120]), p = byLevel ? FAINTEST * 10 ** (L / 20) : r.pick([0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20]), f = r.pick([50, 100, 200, 250, 400, 500, 800, 1000, 2000]), u = p / (C * RHO), s = u / (2 * Math.PI * f);
    const [unit, factor, word] = s > 1e-6 ? (["µm", 1e6, "thousandths of a millimeter"] as const) : (["nm", 1e9, "millionths of a millimeter"] as const), what = r.pick([f <= 250 ? "A deep hum" : "A note", "A note", "The tone of a machine", "A test tone"]), swing = 2 * Math.PI * f, given = byLevel ? `a level of ${L} decibels at its peak, so a pressure of ${num(p)} Pa` : `a peak pressure of ${num(p)} Pa`;
    return {
      question: `${what} with ${num(f)} vibrations a second has ${given}. How far does it move the air from its place, in ${word}? (Sound goes at 340 m/s, and a cubic meter of air has a mass of 1.2 kg.)`,
      right: { value: s * factor, why: `The greatest speed of the air is ${num(p)} / (340 × 1.2) = ${num(u, 5)} m/s. Divided by 2π × ${num(f)} = ${num(swing, 5)}, that's ${num(s)} m.` },
      wrong: [
        { value: (u / f) * factor, why: `You divided by the ${num(f)} vibrations. For a swing you need 2π times that, because one full swing is 2π radians.`, mistake: "units-slip", work: [`${num(u, 5)} / ${num(f)} = ${num(u / f)} m`] },
        { value: (C / (2 * Math.PI * f)) * factor, why: "You used the speed of the pattern. The air itself moves far more slowly.", mistake: "pattern-for-air", work: [`340 / ${num(swing, 5)} = ${num(C / swing)} m`] },
        { value: u * 1000, why: "That's the greatest speed of the air in mm/s. It turns around long before a second is over.", mistake: "stopped-early", work: [`${num(p)} / 408 = ${num(u)} m/s`] },
        { value: (u / 4 / f) * factor, why: "You let the air move at its greatest speed for a quarter of a vibration. It only reaches that speed for a moment.", mistake: "part-missed", work: [`A quarter of a vibration: 1 / (4 × ${num(f)}) = ${num(1 / (4 * f))} s`, `${num(u, 5)} × ${num(1 / (4 * f))} = ${num(u / 4 / f)} m`] },
      ],
      typed: { unit, hint: `First find the greatest speed of the air: extra pressure / (340 × 1.2). In a swing, greatest speed = 2π f × greatest distance.` },
      solution: [
        `Share of the squeeze: ${num(p)} / (340 × 340 × 1.2) = ${num(p / (C * C * RHO), 5)}.`,
        `Greatest speed of the air: 340 × ${num(p / (C * C * RHO), 5)} = ${num(u, 5)} m/s.`,
        `The air swings like a block on a spring, with ω = 2π × ${num(f)} = ${num(swing, 5)} a second.`,
        `Greatest distance = greatest speed / ω = ${num(u, 5)} / ${num(swing, 5)} = ${num(s)} m.`,
        `In ${word}, that's ${num(s * factor)}.`,
      ],
      sense: s < 1.5e-10 ? "That's less than the width of an atom, and you can still hear it." : s < 1e-7 ? `An atom is about 0.15 millionths of a millimeter wide, so this is about as wide as ${many(round(s / 1.5e-10, 1), "atom")}.` : "A hair is about 70 thousandths of a millimeter thick.",
      // Another way: add up the motion from the middle to the turning point, a quarter of a vibration.
      proof: () => area((t) => u * Math.cos(2 * Math.PI * f * t), 0, 1 / (4 * f)) * factor,
    };
  },
};

const wavesCross: Idea = {
  id: "waves-cross", name: "Waves cross, add and go on", concept: true,
  spot: "Two sounds are in the same place at the same time. Or the question asks which way the air moves in a squeeze or a thinning, or where the energy is.",
  teach: [
    "Shine two flashlights across each other in the dark. Past the crossing, each beam goes on as if the other had never been there. Sounds do the same. At a party, twenty people's voices cross the room in all directions, and each one gets through unchanged.",
    "While they cross, they add. If one raises the pressure at a place by 3 Pa and the other by 5, it's 8 there. If one raises it by 3 and the other lowers it by 3, it's normal. Add them up place by place, and you know the whole picture.",
    "But pressure is only half of a sound. The other half is the motion of the air. In a squeeze the air moves along with the wave, and in a thinning it moves against it. So a squeeze going right and a thinning going left both move the air to the right. When they meet, the pressures cancel and the motions add. Nothing is squeezed, but all the energy is still there.",
    "Why do they add so neatly? Because twice the squeeze gives twice the push, so you can work out each wave as if it were alone. In a violent bang that's no longer true.",
  ],
  see: {
    demo: { plot: "passing" },
    guess: "Set the size of the second squeeze to −1, so it's a thinning. Where will the two be after 5.8 ms, and what will the curve look like then? Go there, and then on to 9 ms. Where did they come back from?",
    saw: "At 5.8 ms the curve is almost flat, never more than about a seventh of the old height. At 9 ms both are back at full size and still on their way, with the squeeze now on the right and the thinning on the left. What the curve doesn't show is that when they met, the air was moving twice as fast.",
  },
  plan: [
    "Draw each wave as if it were alone.",
    "Add the pressures place by place, with their signs.",
    "Then add the motions of the air: along with the wave in a squeeze, against it in a thinning.",
    "After the crossing, each one is what it was before.",
  ],
  say: {
    ask: "A squeeze and an equal thinning meet, and for a moment the pressure is normal everywhere. Why isn't the sound gone for good?",
    points: ["The pressures cancel at that moment", "The air is moving, and both waves move it the same way", "All the energy is in that motion", "The moving air crowds up ahead and builds both waves again"],
    model: "Because the air is still moving at that moment. The squeeze carries the air along with it, and the thinning coming from the other side moves it the same way. So where the pressures cancel, the motions add up, and all the energy is in the motion. The moving air runs into the air ahead and crowds it, and leaves a thin place behind. A moment later both waves are back.",
  },
  step: "Why waves pass through each other",
  before: { lesson: "interference", what: "how two waves add up, sometimes to more and sometimes to nothing" },
  make: fromCases({
    1: [
      (r): Case => {
        const a = r.pick([2, 3, 4, 5, 6]), b = r.not(1, 7, [a]), where = r.pick(["in a long pipe", "over a quiet lake", "in a long corridor"]);
        return {
          question: `Two short squeezes run toward each other ${where}. One raises the pressure by ${a} Pa, the other by ${b} Pa. What's the pressure when they're at the same place, and what happens after that?`,
          right: [`${a + b} Pa above normal, and then each one goes on as it was`, "They add up while they cross, and neither is changed by the other."],
          wrong: [
            [`${Math.max(a, b)} Pa above normal, and then only the stronger one goes on`, "Waves don't fight. Both are there, and both come out again.", "waves-collide"],
            [`${a + b} Pa above normal, and then both stop, because they pushed against each other`, "The sum is right. But the air there is full of energy, so both travel on.", "waves-collide"],
          ],
          solution: ["Work out each one as if it were alone. Here the first gives " + a + " Pa and the second " + b + " Pa.", `Add them: ${a + b} Pa above normal.`, "Each one keeps traveling at the speed of sound in its own direction.", `So a moment later there's a squeeze of ${a} Pa on one side and one of ${b} Pa on the other.`],
          sense: "Two rings on a pond do the same thing. Where they cross, the water stands higher, and then each ring goes on.",
          because: "The law of sound only contains plain first powers of the shift, never squares. So if two sounds obey it, their sum does too, and in that sum each part travels on as if it were alone.",
        };
      },
      (r): Case => {
        const who = r.some(PEOPLE, 4), place = r.pick(["a round table", "a dinner table", "a campfire", "a small square"]);
        return {
          question: `Four friends stand around ${place}. ${who[0]} talks to ${who[1]} on the opposite side while ${who[2]} talks to ${who[3]}, so the two conversations cross in the middle. What do the sounds do to each other there?`,
          right: ["Nothing. They add up while they cross, and each goes on unchanged", `${who[1]} gets ${who[0]}'s words just as if the others were silent, along with some of theirs.`],
          wrong: [
            ["The louder one pushes the softer one aside", "Neither pushes the other. A soft voice gets through too. It's just harder to notice next to a loud one.", "waves-collide"],
            ["They bounce off each other, and each side hears more of itself", "Then you'd hear your own words come back from every conversation you talk across. That never happens.", "waves-collide"],
          ],
          solution: ["At each place, the change in pressure is the sum of both.", "The law of sound treats the sum as two separate waves, each traveling in its own direction.", "So after the crossing, each voice has the same shape as before."],
          sense: "Radio waves do it as well. A hundred stations cross your room, and you can pick out any one of them.",
          because: "Record each conversation by itself and then both together. If you add the two separate recordings, you get exactly the third one.",
        };
      },
      (r): Case => {
        const kind = r.pick(["squeeze", "thinning"] as const), dir = r.pick(["right", "left"] as const), way = (kind === "squeeze") === (dir === "right") ? "right" : "left", source = r.pick(["A drum", "A loudspeaker", "A bursting balloon", "A slamming door"]);
        return {
          question: `${source} sends out a ${kind} that travels to the ${dir}. Which way does the air move while it passes?`,
          right: [`To the ${way}, ${kind === "squeeze" ? "along with the wave" : "against the wave"}`, kind === "squeeze" ? "The air behind gets pushed into the air ahead, and that's what makes the squeeze." : "The air moves back toward the source, away from the air ahead. That makes room and thins it out."],
          wrong: [
            [`To the ${way === "right" ? "left" : "right"}, ${kind === "squeeze" ? "against the wave" : "along with the wave"}`, kind === "squeeze" ? "Then it would run away from the air coming from behind, and the place would get thinner instead of tighter." : "Air that moves along with the wave runs into the air ahead. That makes a squeeze, not a thinning.", "shift-motion-push"],
            ["Not at all, because only the pressure changes", "The pressure can only change if air moves in or out. The two always go together.", "only-pressure"],
          ],
          solution: [`Look at the front of the wave. It's moving to the ${dir}, into air that's still at rest.`, kind === "squeeze" ? `To make that air tighter, air has to come in from behind, so it moves to the ${dir}.` : `To make that air thinner, some of it has to move back into the wave. So it moves to the ${way}, against the wave.`, "The formula says the same: speed of the air = speed of the wave × extra density / ρ. When the extra density is negative, the direction flips."],
          sense: "In a steady note the two keep following each other, so the air goes back and forth.",
          because: kind === "squeeze" ? "Think of a piston that starts the wave. It moves the same way as the wave and pushes the air ahead of it." : "Think of a piston that starts the wave by being pulled back. The air follows the piston, while the news that something is missing travels the other way.",
        };
      },
    ],
    2: [
      (r): Case => {
        const who = r.pick(PEOPLE), noise = r.pick(["the drone of an airplane", "the hum of a train", "the roar of a fan"]);
        return {
          question: `${who}'s headphones listen to ${noise} and play a sound that's a thinning whenever the noise is a squeeze. It gets quiet. What happened at the ear?`,
          right: ["Both sounds are there, and their pressures nearly cancel", "A squeeze and an equal thinning at the same place make normal pressure, so the eardrum doesn't get pushed."],
          wrong: [
            ["The second sound destroyed the first one on its way", "Waves don't destroy each other. A little farther on, where they don't line up, you could hear both.", "waves-collide"],
            ["It must be louder, because two sounds bring more than one", "Two sounds only bring more on average over many places. At this one place they were made to cancel.", "part-missed"],
          ],
          solution: ["At each place the changes in pressure add up with their signs.", "The headphones give their sound the opposite sign of the noise.", "Plus and minus of the same size make zero, so the eardrum stays at rest.", "This only works close to the ear, where the two line up all the time."],
          sense: "It works best for deep, steady noises. High notes have short waves, so a tiny error in position spoils it.",
          because: "Record what the headphones play and listen to it alone. It's a hum too, just with squeezes and thinnings swapped. So the second sound doesn't swallow anything. It's one more sound, and the two add up.",
        };
      },
      (r): Case => {
        const source = r.pick(["whistles", "loudspeakers", "tuning forks", "organ pipes"]), who = r.pick(PEOPLE);
        return {
          question: `Two equal ${source} play the same steady note. ${who} finds a spot where you can hardly hear anything. Then one of the two goes silent. What does ${who} hear there?`,
          right: ["It gets louder, because nothing cancels the other one anymore", "The squeezes from one were arriving together with the thinnings from the other. Now what's left can push the eardrum again."],
          wrong: [
            ["It gets quieter still, because half of the sound is missing", "At this spot, the second one wasn't adding to the first. It was canceling it.", "part-missed"],
            ["Nothing changes, because there was no sound at this spot", "The pressure stayed normal there, but both waves were passing through the whole time.", "only-pressure"],
          ],
          solution: ["At the quiet spot, a squeeze from one always arrives together with a thinning from the other.", "Added up, they leave the pressure normal.", "Without the second one, there's nothing to cancel the squeezes and thinnings of the first.", "So the eardrum gets pushed again, and you hear the note."],
          sense: "At other spots it gets quieter, as you'd expect, because there the two were arriving in step.",
          because: "The energy from the two together is spread over the whole room. What's missing at the quiet spots shows up as extra at the loud ones.",
        };
      },
      (r): Case => {
        const p = r.pick([2, 3, 4, 5]), one = r.pick(["squeeze", "thinning"] as const), way = one === "squeeze" ? "right" : "left", other = one === "squeeze" ? "thinning" : "squeeze", where = r.pick(["in a long pipe", "in a tunnel", "in a long corridor"]);
        return {
          question: `A ${one} of ${p} Pa runs to the right ${where}, and a ${other} of ${p} Pa runs to the left. What is the air doing when they're at the same place?`,
          right: [`It has normal pressure and moves to the ${way}`, `Both waves move the air to the ${way}. The pressures cancel, and the motions add up to twice the speed.`],
          wrong: [
            ["It has normal pressure and is at rest, because the two cancel", "Then nothing would be left, and nothing could come out again. Work out the motion for each wave separately.", "only-pressure"],
            [`It has ${2 * p} Pa more than normal, because the two add up`, "They add up with their signs, and one is above normal while the other is below.", "part-missed"],
          ],
          solution: [`Pressure: ${one === "squeeze" ? `${p} − ${p}` : `−${p} + ${p}`} = 0, so it's exactly normal.`, `Motion in the ${one} running right: ${one === "squeeze" ? "along with the wave, so to the right" : "against the wave, so to the left"}.`, `Motion in the ${other} running left: ${other === "thinning" ? "against the wave, so to the right" : "along with the wave, so to the left"}.`, `Both are to the ${way}, so they add up to twice the speed.`],
          sense: "All the energy is in the motion now. Twice the speed means four times the energy of motion, which is exactly what both waves had in squeeze and motion together.",
          because: "Look a moment later. The moving air runs into the air ahead and crowds it, and behind it a thin place opens up. So both waves are back, in the right places.",
        };
      },
      (r): Case => {
        const who = r.pick(PEOPLE), d = r.pick([170, 340, 510]), a = r.pick(["drum", "trumpet", "bell"]), b = r.pick(["flute", "violin", "whistle"]);
        return {
          question: `A ${a} at one end of a street and a ${b} at the other end sound at the same moment, ${d} m apart. ${who} stands beside the ${b}. Does the sound of the ${a} arrive later because it had to pass through the sound of the ${b}?`,
          right: [`No, it comes after ${many(d / C, "second")}, just as if the ${b} were silent`, "Each wave travels as if it were alone. The other one doesn't slow it down or change it."],
          wrong: [
            [`Yes, a little, because the ${b} pushed against it on the way`, "Waves don't push each other. They add up while they cross, and that's all.", "waves-collide"],
            [`No, but only because the ${a} is louder`, "Loudness has nothing to do with it. A soft sound passes through a loud one just as well.", "source-sets-speed"],
          ],
          solution: [`The distance is ${d} m, and sound goes at 340 m/s: ${d} / 340 = ${many(d / C, "second")}.`, "Halfway there, the two waves meet and add up for a moment.", "The sum of two solutions of the wave equation is a solution too, with each part traveling at the speed c.", "So neither of them loses any time."],
          sense: "If waves delayed each other, the music from a big orchestra would arrive as a mess.",
          because: "Ask somebody standing in the middle of the street. They hear both at the same moment, just when you'd expect from the distance.",
        };
      },
    ],
    3: [
      (r): Case => {
        const p = r.pick([2, 3, 4, 5]), kind = r.pick(["squeezes", "thinnings"] as const), where = r.pick(["in a long pipe", "in a tunnel"]);
        return {
          question: `Two equal ${kind} of ${p} Pa run toward each other ${where} and meet. Where is all their energy when they're at the same place?`,
          right: ["All in the pressure. The air there is at rest for a moment", `One moves the air to the right and the other to the left, equally fast. The motions cancel, and the pressure is ${2 * p} Pa ${kind === "squeezes" ? "above" : "below"} normal.`],
          wrong: [
            ["Half in the pressure and half in the motion, as in each of them alone", "That's true for each one alone. But here the motions are opposite, so they cancel.", "only-pressure"],
            ["Half of it is lost, because the two motions stopped each other", "Nothing is lost. The pressure is twice as large, and that holds four times the energy of squeezing.", "waves-collide"],
          ],
          solution: [`Pressure: ${p} + ${p} = ${2 * p} Pa ${kind === "squeezes" ? "above" : "below"} normal.`, `Motion: in the one running right the air moves to the ${kind === "squeezes" ? "right" : "left"}, in the other to the ${kind === "squeezes" ? "left" : "right"}. Added up, that's zero.`, "The energy of a squeeze goes as its square, so twice the pressure means 4 times one share.", "Before, there were 4 equal shares: squeeze and motion in each of the two waves. Now all 4 are in the pressure."],
          sense: "It's the counterpart of a squeeze meeting a thinning, where all the energy is in the motion.",
          because: "Put a hard wall right where they meet. Air at a wall can't move, and here it isn't moving anyway, so the wall changes nothing. That's why an echo from a wall looks just like a second equal wave coming from behind it.",
        };
      },
      (r): Case => {
        const who = r.pick(PEOPLE), [x, y] = r.pick([[1, 2], [2, 3], [1, 3], [3, 4]] as const);
        return {
          question: `${who} imagines a world where the push of the air grows as the square of the squeeze. Two waves with squeezes of ${x} and ${y} meet there. Could you still work out each wave alone and then add them?`,
          right: [`No, because together they'd push with ${(x + y) ** 2} and not with ${x * x + y * y}`, `The pushes alone would be ${x * x} and ${y * y}. Waves only add if twice the squeeze gives twice the push.`],
          wrong: [
            ["No, because they would bounce off each other like balls", "They would disturb each other, but not like balls. Their sum just wouldn't obey the law anymore.", "waves-collide"],
            ["Yes, because each wave only knows the source it came from", "The air doesn't know about any source. It only feels how much it's squeezed in total, and both waves have a part in that.", "source-sets-speed"],
          ],
          solution: [`Each alone: ${x}² = ${x * x} and ${y}² = ${y * y}. The pushes add up to ${x * x + y * y}.`, `Both at once: the squeeze is ${x} + ${y} = ${x + y}, so the push would be ${x + y}² = ${(x + y) ** 2}.`, "So the air would do something different from the sum of the two, and each wave would feel that the other one is there.", "In our air, twice the squeeze gives twice the push, as long as the squeeze is tiny. That's why sounds pass through each other."],
          sense: "In a violent bang the squeeze isn't tiny. The simple rule fails there, and the wave changes its shape as it travels.",
          because: `Test our own rule in the same way. Say the push is 5 times the squeeze: ${5 * x} + ${5 * y} = ${5 * (x + y)}, and 5 × ${x + y} = ${5 * (x + y)}. The two match, and they would for any numbers.`,
        };
      },
      (r): Case => {
        const who = r.pick(PEOPLE), small = r.pick([0.5, 0.2, 0.25]), p = r.pick([4, 8, 10]);
        return {
          question: `${who} wants to know whether two squeezes pass through each other or bounce back like balls. If they're equal, you can't tell. So ${who} sends one of ${p} Pa from the left and one of ${num(p * small)} Pa from the right. What shows that they pass through?`,
          right: [`Afterward the large one is on the right side and still running right`, "If they had bounced, the large one would be back on the left, running left."],
          wrong: [
            ["Afterward both have the same size, because the large one gave some to the small one", "Balls can trade energy in a collision. Waves only add up for a moment, and then each has its own size again.", "waves-collide"],
            [`When they meet, the pressure is only ${num(p - p * small)} Pa, because the small one takes some away`, `Both are squeezes, so they add: ${num(p + p * small)} Pa.`, "part-missed"],
          ],
          solution: ["With equal sizes, both stories end the same way: one squeeze on each side, running outward.", "With different sizes, you can tell which one is which.", `If they pass, the one of ${p} Pa comes out on the right. If they bounce, it comes out on the left.`, "In air, on strings and on water, it always comes out on the far side."],
          sense: "That's how you test an idea: look for a case where the two stories predict different things.",
          because: "You can do this test by ear. Let a deep note come from the left and a high one from the right. A listener on the right hears the deep one, so it must have come through.",
        };
      },
    ],
  }),
};

/** Gases at 20 °C and a normal pressure of 101,000 Pa: kilograms in a cubic meter, γ, and mass of a molecule in hydrogen atoms. */
const GASES = [["air", 1.2, 1.4, 29], ["helium", 0.166, 1.67, 4], ["argon", 1.66, 1.67, 40], ["carbon dioxide", 1.83, 1.3, 44], ["methane", 0.667, 1.31, 16], ["neon", 0.84, 1.67, 20], ["hydrogen", 0.084, 1.41, 2], ["sulfur hexafluoride", 6.1, 1.09, 146]] as const;
/** Liquids and solids: pressure for a squeeze of one percent in millions of pascals, and kilograms in a cubic meter. */
const STUFF = [["water", 22, 1000], ["sea water", 23.4, 1025], ["alcohol", 10.6, 789], ["olive oil", 19, 915], ["mercury", 285, 13500], ["glycerin", 45, 1260]] as const;

const springyAir: Idea = {
  id: "springy-air", name: "Stiffness, mass and the warmth of a quick squeeze",
  spot: "You need the speed of sound from a pressure and a density, or you're asked how hard something pushes back when it's squeezed, slowly or quickly.",
  teach: [
    "Take two carts joined by a spring and bump one of them. How soon does the other one notice? With a stiff spring, right away, and with a soft one, later. And if the carts are heavy they're slow to get going, so everything takes longer. So stiffness makes a wave fast and mass makes it slow. For sound, c² = extra pressure / extra density.",
    "How stiff is air? Squeeze it by 1 percent, slowly, so its temperature stays the same. There are now 1 percent more molecules in every cubic meter, so the pressure goes up by 1 percent. That was Newton's idea, and it gives c² = P/ρ and 290 m/s.",
    "Now squeeze it quickly. You're doing work on the gas, so it gets warmer, like in a bicycle pump. Warmer molecules hit harder, and the pressure goes up by 1.4 percent. That 1.4 is called γ. A sound is always quick, because the heat has no time to get across half a wave. So c² = γ P/ρ, which gives 343 m/s, just what we measure.",
    "It works for other materials too. Water is 800 times as heavy as air but 16,000 times as stiff. The stiffness wins by a factor of 20, and the square root of 20 is about 4.5.",
  ],
  see: {
    demo: { plot: "soundspeed" },
    guess: "These are the two lines for air. Read off both speeds at 20 °C. Now make γ smaller, step by step, down to 1.1. Which of the two lines moves? And where would it be at γ = 1?",
    saw: "At 20 °C real sound goes at 343 m/s, and Newton's line says 290 m/s. With γ = 1.1 the real one drops to 304 m/s, while Newton's stays where it was. At γ = 1, without any warming, the two would be the same. So the gap between the lines comes from the warming.",
  },
  plan: [
    "How much does the pressure go up for a small squeeze? For a quick squeeze of a gas, it's γ times the share.",
    "How much does the density go up? By the same share of ρ.",
    "Divide one by the other. That's c², and for a gas it's γ P/ρ.",
    "Take the square root.",
    "Check the size: a few hundred m/s in gases, more than 1,000 in liquids, several thousand in solids.",
  ],
  say: {
    ask: "How could Laplace know that the air in a sound gets warmer, when nobody had ever measured it?",
    points: ["With a steady temperature, Newton got 290 m/s", "Real sound goes at 343 m/s", "So squeezed air must push back harder than Newton thought", "Warming in the quick squeeze explains it, and the numbers fit"],
    model: "He used the speed of sound to measure the stiffness. If the air stayed at the same temperature, sound would go at 290 m/s. It actually goes at 343, so squeezed air must push back 1.4 times as hard. A quick squeeze warms the air, which makes it push harder, and the calculation gives exactly this 1.4. Each squeeze is over before the heat can leak away.",
  },
  step: "No time to cool",
  before: { lesson: "gases", what: "the bicycle pump, and why P V^γ stays the same in a quick squeeze" },
  make: (r, lvl): Made | null => {
    if (lvl === 1) {
      const kind = r.int(0, 2), [gas, , g] = r.pick(GASES.filter((x) => x[2] > 1.2)), s = r.pick([1, 2, 3, 4, 5]);
      if (kind === 0) {
        const slow = r.chance(0.3), rise = slow ? s : g * s;
        return {
          question: slow
            ? `${capital(gas)} in a cylinder is squeezed until its density is ${num(s)} percent higher, so slowly that its temperature stays the same. By how many percent does its pressure go up? (For a quick squeeze, ${gas} has γ = ${g}.)`
            : `An extremely loud sound squeezes ${gas} by ${num(s / 100)} percent. For ${gas}, γ is ${g}. By how many percent does the pressure go up?`,
          right: slow
            ? { value: s, why: `At the same temperature each molecule hits as hard as before, so ${num(s)} percent more molecules make ${num(s)} percent more pressure.` }
            : { value: rise / 100, why: `A sound squeezes quickly, so the gas gets warmer and the pressure goes up by γ times the squeeze: ${g} × ${num(s / 100)} = ${num(rise / 100)} percent.` },
          wrong: slow
            ? [
              { value: g * s, why: "That's right for a quick squeeze, where the gas gets warmer. Here the heat has time to leave.", mistake: "no-warming", work: [`${g} × ${num(s)} = ${num(g * s)} percent`] },
              { value: (g - 1) * s, why: "That's the part the warming would add in a quick squeeze. Here there's no warming, only the crowding.", mistake: "part-missed", work: [`(${g} − 1) × ${num(s)} = ${num((g - 1) * s)} percent`] },
              { value: s / g, why: "You divided by γ, but it plays no part in a slow squeeze.", mistake: "upside-down", work: [`${num(s)} / ${g} = ${num(s / g)} percent`] },
            ]
            : [
              { value: s / 100, why: "That would be true if the temperature stayed the same. In a sound the heat has no time to leave, and the warmer gas pushes harder.", mistake: "no-warming", work: [`${num(s / 100)} percent more molecules, ${num(s / 100)} percent more pressure`] },
              { value: ((g - 1) * s) / 100, why: "That's only the part from the warming. The crowding counts as well.", mistake: "part-missed", work: [`(${g} − 1) × ${num(s / 100)} = ${num(((g - 1) * s) / 100)} percent`] },
              { value: s / 100 / g, why: "You divided by γ. But the warming makes the gas push harder, not less hard.", mistake: "upside-down", work: [`${num(s / 100)} / ${g} = ${num(s / 100 / g)} percent`] },
            ],
          typed: { unit: "%", hint: slow ? "Does the temperature change? What does the gas law say then?" : "Is a sound a slow or a quick squeeze? And what does γ tell you?" },
          solution: slow
            ? [`There are now ${num(s)} percent more molecules in every cubic meter.`, "The squeeze is slow, so the heat leaks away and each molecule hits as hard as before.", `The pressure depends on the number of hits, so it goes up by ${num(s)} percent.`]
            : ["In a sound, the squeeze is over long before any heat can leave.", "So the gas gets warmer, and its pressure goes up for two reasons: more molecules, and harder hits.", `Together that's γ times the squeeze: ${g} × ${num(s / 100)} = ${num(rise / 100)} percent.`],
          sense: slow ? "This is the case Newton worked out." : `Of the ${num(rise / 100)} percent, ${num(s / 100)} come from the crowding and ${num(((g - 1) * s) / 100)} from the warming.`,
          // Another way: P V stays the same when it is slow, and P V^γ when it is quick.
          proof: () => { const V = 1 / (1 + s / (slow ? 100 : 10000)); return 100 * (V ** (slow ? -1 : -g) - 1); },
        };
      }
      if (kind === 1) {
        const T = r.pick([250, 273, 293, 300, 310]), q = r.pick([0.5, 1, 1.5, 2]), dT = ((g - 1) * q * T) / 100;
        return {
          question: `A piston quickly squeezes ${gas} at ${T} K until its density is ${num(q)} percent higher, and no heat gets out. For ${gas}, γ is ${g}. How many degrees warmer does it get?`,
          right: { value: dT, why: `The pressure goes up by ${g} × ${num(q)} = ${num(g * q)} percent. ${num(q)} of that is crowding. The other ${num((g - 1) * q)} percent comes from the temperature, and ${num((g - 1) * q)} percent of ${T} K is ${num(dT)} degrees.` },
          wrong: [
            { value: (g * q * T) / 100, why: `You gave all ${num(g * q)} percent of the pressure to the temperature. But ${num(q)} of that comes from the crowding alone.`, mistake: "part-missed", work: [`${num(g * q)} percent of ${T} is ${num((g * q * T) / 100)}`] },
            { value: ((g - 1) * q * (T - 273)) / 100, why: "You used the temperature in degrees Celsius. The share belongs to the temperature counted from absolute zero.", mistake: "units-slip", work: [`${T} K is ${num(T - 273)} °C`, `${num((g - 1) * q)} percent of ${num(T - 273)} is ${num(((g - 1) * q * (T - 273)) / 100)}`] },
            { value: (g - 1) * q, why: "That's in percent, not in degrees.", mistake: "stopped-early", work: [`(${g} − 1) × ${num(q)} = ${num((g - 1) * q)} percent`] },
          ].filter((w) => w.value > 0.001),
          typed: { unit: "degrees", hint: `The pressure goes up by ${g} times ${num(q)} percent. How much of that is crowding, and what's left for the temperature?` },
          solution: [`In a quick squeeze, the pressure goes up γ times as much as the density: ${g} × ${num(q)} = ${num(g * q)} percent.`, `The crowding alone gives ${num(q)} percent, so the warming must give the other ${num((g - 1) * q)} percent.`, `Pressure grows in proportion to temperature, counted from absolute zero: ${num((g - 1) * q)} percent of ${T} K is ${num(dT)} degrees.`],
          sense: "In a sound the squeeze is thousands of times smaller, and so is the warming.",
          // Another way: P V^γ stays the same, and T goes with P V.
          proof: () => { const V = 1 / (1 + q / 100), P = V ** -g; return T * P * V - T; },
        };
      }
      const st = r.pick([4, 9, 16, 25]), he = r.pick([1, 4, 9, 16]), ratio = st / he;
      if (st === he) return null;
      const f = Math.sqrt(ratio), [first, speeds] = r.pick([["gas", [240, 300, 360, 400]], ["liquid", [900, 1200, 1500]], ["metal", [1800, 2400, 3000]]] as const), v = r.pick(speeds);
      if (f < 0.4 || f > 2.5) return null;
      // Slowest and fastest that sound really goes in such stuff.
      const [least, most] = { gas: [130, 1350], liquid: [700, 2700], metal: [1200, 13000] }[first];
      if (v * f < least || v * f > most) return null;
      // All four numbers are squares, so the root can be written as a fraction of whole numbers.
      const [square, root] = he === 1 ? [`${st}`, `${Math.sqrt(st)}`] : [`${st}/${he}`, `${Math.sqrt(st)}/${Math.sqrt(he)}`];
      return {
        question: `In one ${first}, sound goes at ${num(v)} m/s. Another ${first} is ${st} times as stiff and ${he === 1 ? "just as heavy" : `${he} times as heavy`} for the same volume. How fast does sound go in it?`,
        right: { value: v * f, why: `c² is stiffness divided by mass, so it changes by a factor of ${square}. The speed changes by the square root, ${root}: ${num(v * f)} m/s.` },
        wrong: [
          { value: v * ratio, why: `You changed the speed by a factor of ${square}. That's the factor for c². The speed changes by its square root.`, mistake: "root-lost", work: [`${num(v)} × ${square} = ${num(v * ratio)} m/s`] },
          ...(he === 1 ? [] : [{ value: v * Math.sqrt(st), why: "You only counted the stiffness. The heavier material is also harder to get moving.", mistake: "one-side", work: [`√${st} = ${num(Math.sqrt(st))}`, `${num(v)} × ${num(Math.sqrt(st))} = ${num(v * Math.sqrt(st))} m/s`] }]),
          { value: v / f, why: "You flipped the factor. Stiffer material is faster, and heavier material is slower.", mistake: "upside-down", work: [`${num(v)} / ${he === 1 ? root : `(${root})`} = ${num(v / f)} m/s`] },
          { value: v, why: "The speed belongs to the material. It changes with the stiffness and with the mass.", mistake: "one-side", work: [`Still ${num(v)} m/s`] },
        ],
        typed: { unit: "m/s", hint: "c² = stiffness / mass of a cubic meter. By what factor does it change? Then take the square root." },
        solution: [`c² is stiffness divided by mass. ${he === 1 ? `Here it gets ${st} times as large.` : `Here it changes by a factor of ${square}.`}`, he === 1 ? `The speed changes by the square root of that: √${st} = ${root}.` : `The speed changes by the square root of that: √(${square}) = ${root}, since √${st} = ${Math.sqrt(st)} and √${he} = ${Math.sqrt(he)}.`, `${num(v)} × ${root} = ${num(v * f)} m/s.`],
        sense: st > he ? "The stiffness wins, so sound is faster." : "The mass wins, so sound is slower.",
        // Another way: two carts on a spring. The time of a swing goes with the root of mass over stiffness, found by stepping.
        proof: () => { const swing = (stiff: number, mass: number) => moving({ x: 1 }, (b) => [(-stiff * b.x) / mass, 0], (b) => b.x <= 0, 0.0005).t; return (v * swing(1, 1)) / swing(st, he); },
      };
    }
    const P = 101000;
    if (lvl === 2) {
      const kind = r.int(0, 2);
      if (kind < 2) {
        const [gas, rho0, g] = r.pick(GASES), at = r.pick([0.5, 1, 1, 2, 3]), press = P * at, rho = round(rho0 * at, 3), c2 = (g * press) / rho, c = Math.sqrt(c2);
        const place = r.pick(["in a tank", "in a closed pipe", "in a large bottle", "in a test chamber"]);
        return {
          question: `${capital(gas)} ${place} has a pressure of ${num(press)} Pa, and a cubic meter of it has a mass of ${num(rho)} kg. For ${gas}, γ is ${g}. How fast does sound go in it, in m/s?`,
          right: { value: c, why: `c² = γ P/ρ = ${g} × ${num(press)} / ${num(rho)} = ${num(c2)}, and the square root is ${num(c)} m/s.` },
          wrong: [
            { value: Math.sqrt(press / rho), why: `You left out γ, just as Newton did. A sound squeezes quickly, and the warmer gas pushes back ${g} times as hard.`, mistake: "no-warming", work: [`√(${num(press)} / ${num(rho)}) = ${num(Math.sqrt(press / rho))} m/s`] },
            { value: c2, why: "That's c². Take the square root.", mistake: "root-lost", work: [`${g} × ${num(press)} / ${num(rho)} = ${num(c2)}`] },
            { value: Math.sqrt(g * press * rho), why: "You multiplied by the density. Heavier gas is harder to get moving, so the density belongs on the bottom.", mistake: "upside-down", work: [`√(${g} × ${num(press)} × ${num(rho)}) = ${num(Math.sqrt(g * press * rho))}`] },
            { value: g * Math.sqrt(press / rho), why: "γ belongs under the square root, because it multiplies c², not c.", mistake: "root-lost", work: [`${g} × ${mid(Math.sqrt(press / rho))} = ${num(g * Math.sqrt(press / rho))}`] },
          ],
          typed: { unit: "m/s", hint: "c² is the extra pressure divided by the extra density. For a quick squeeze, that's γ P/ρ." },
          solution: [`Squeeze it by 1 percent. The density goes up by 1 percent of ${num(rho)}, and the pressure by ${g} percent of ${num(press)}.`, `Divide the extra pressure by the extra density to get c²: ${g} × ${num(press)} / ${num(rho)} = ${num(c2)} m²/s².`, `The square root is ${num(c)} m/s.`],
          sense: at === 1 ? `Without the warming it would be only ${num(Math.sqrt(press / rho))} m/s.` : `At the normal pressure of 101,000 Pa it would be the same. There's ${at < 1 ? "less" : "more"} gas to push back, but also ${at < 1 ? "less" : "more"} to move, by the same factor.`,
          // Another way: really squeeze it a little, with P V^γ kept the same, and divide the two changes.
          proof: () => { const tiny = 1e-6, dP = press * ((1 / (1 - tiny)) ** g - 1), dRho = rho * (1 / (1 - tiny) - 1); return Math.sqrt(dP / dRho); },
        };
      }
      const [stuff, mega, rho] = r.pick(STUFF), pc = r.pick([0.5, 1, 2, 4]), dP = round(mega * pc * 1e6, 3), dRho = (rho * pc) / 100, c = Math.sqrt(dP / dRho);
      return {
        question: `To squeeze ${stuff} by ${num(pc)} percent, the pressure has to go up by ${num(dP / 1e6)} million Pa. A cubic meter of it has a mass of ${num(rho)} kg. How fast does sound go in ${stuff}, in m/s?`,
        right: { value: c, why: `The extra density is ${num(pc)} percent of ${num(rho)}, which is ${num(dRho)} kg/m³. c² = ${num(dP)} / ${num(dRho)} = ${num(dP / dRho)}, and c = ${num(c)} m/s.` },
        wrong: [
          { value: Math.sqrt(dP / rho), why: `You divided by the whole density. c² is the extra pressure divided by the extra density, which is only ${num(pc)} percent of the whole.`, mistake: "stopped-early", work: [`√(${num(dP)} / ${num(rho)}) = ${num(Math.sqrt(dP / rho))} m/s`] },
          { value: dP / dRho, why: "That's c². Take the square root.", mistake: "root-lost", work: [`${num(dP)} / ${num(dRho)} = ${num(dP / dRho)}`] },
          { value: Math.sqrt(P / rho), why: "You used the pressure of the air. What matters here is how hard the liquid itself pushes back when it's squeezed.", mistake: "one-side", work: [`√(101,000 / ${num(rho)}) = ${num(Math.sqrt(P / rho))} m/s`] },
        ],
        typed: { unit: "m/s", hint: "How many kilograms heavier does a cubic meter get? Then c² = extra pressure / extra density." },
        solution: [`The density goes up by ${num(pc)} percent of ${num(rho)}: ${num(dRho)} kg/m³.`, `c² = extra pressure / extra density = ${num(dP)} / ${num(dRho)} = ${num(dP / dRho)} m²/s².`, `The square root is ${num(c)} m/s.`],
        sense: "In liquids, sound goes at one to two thousand m/s. They're heavy, but far stiffer than any gas.",
        proof: () => solve((v) => v * v * dRho - dP, 10, 20000),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [, rho0, g] = r.pick(GASES.filter((x) => x[0] !== "air")), rho = round(rho0 * r.pick([0.8, 0.9, 1.1, 1.2, 1.5]), 3), c = round(Math.sqrt((g * P) / rho), 4), found = (c * c * rho) / P, who = r.pick(PEOPLE);
      return {
        question: `${who} has a bottle of an unknown gas at 101,000 Pa. A cubic meter of it has a mass of ${num(rho)} kg, and sound goes through it at ${num(c)} m/s. How large is its γ, meaning by how many percent does its pressure go up in a quick squeeze of 1 percent?`,
        right: { value: found, why: `γ = c² ρ/P = ${num(c)}² × ${num(rho)} / 101,000 = ${num(found)}.` },
        wrong: [
          { value: 1, why: "That's true for a slow squeeze, where the temperature stays the same. The speed of sound tells you this gas pushes back harder.", mistake: "no-warming", work: ["1 percent less room, 1 percent more pressure"] },
          { value: (c * rho) / P, why: "You used c, but the rule has c².", mistake: "root-lost", work: [`${num(c)} × ${num(rho)} / 101,000 = ${num((c * rho) / P)}`] },
          { value: P / (c * c * rho), why: "The fraction is upside down. Faster sound means a stiffer gas, so γ must go up with c.", mistake: "upside-down", work: [`101,000 / (${num(c)}² × ${num(rho)}) = ${num(P / (c * c * rho))}`] },
          { value: found - 1, why: "That's the part from the warming. The crowding adds 1.", mistake: "part-missed", work: [`${num(found, 5)} − 1 = ${num(found - 1)}`] },
        ],
        typed: { unit: "percent", hint: "Solve c² = γ P/ρ for γ." },
        solution: [`From c² = γ P/ρ we get γ = c² ρ/P.`, `c² = ${num(c)}² = ${num(c * c)}.`, `γ = ${num(c * c)} × ${num(rho)} / 101,000 = ${num(found)}.`],
        sense: found > 1.6 ? "That's about 5/3, the value for a gas of single atoms. All the work goes into flying around, so it warms up the most." : found > 1.36 ? "That's about 1.4, the value for molecules of two atoms, as in air. Part of the work goes into spinning them." : "That's below 1.4, so these are bigger molecules, which also take up energy by spinning and shaking.",
        proof: () => solve((x) => Math.sqrt((x * P) / rho) - c, 0.5, 3),
      };
    }
    if (kind === 1) {
      const L = r.pick([60, 70, 80, 90, 94, 100, 110, 114, 120]), p = FAINTEST * 10 ** (L / 20), T = r.pick([273, 293, 300]), share = p / (1.4 * P), dT = 0.4 * share * T, [factor, unit] = dT >= 1e-3 ? ([1e3, "thousandths"] as const) : ([1e6, "millionths"] as const), what = r.pick([L >= 80 ? "A loud note" : "A soft note", "A steady tone", "A sound in a test room", "The sound of a machine"]);
      return {
        question: `${what} at ${L} decibels raises the pressure by ${mid(p)} Pa at its peak. The air is at 101,000 Pa and ${T} K, and γ is 1.4. By how many ${unit} of a degree is the air warmer at the peak?`,
        right: { value: dT * factor, why: `The pressure goes up by a share of ${mid(p / P)}. Out of every 1.4 parts, 0.4 come from the warming, so T goes up by ${mid(p / P)} × 0.4/1.4 = ${num(0.4 * share)} of ${T} K.` },
        wrong: [
          { value: (p / P) * T * factor, why: "You gave the whole rise in pressure to the temperature. The larger part comes from the crowding.", mistake: "part-missed", work: [`${mid(p / P)} × ${T} = ${num((p / P) * T)} degrees`] },
          { value: 0.4 * (p / P) * T * factor, why: `You used the pressure's share as the squeeze. The squeeze is 1.4 times smaller.`, mistake: "no-warming", work: [`0.4 × ${mid(p / P)} × ${T} = ${num(0.4 * (p / P) * T)} degrees`] },
          { value: dT, why: `That's in whole degrees. The question asks for ${unit}.`, mistake: "units-slip", work: [`${mid(0.4 * share)} × ${T} = ${num(dT)} degrees`] },
        ],
        typed: { unit, hint: "Find the squeeze first: the pressure's share divided by 1.4. The temperature goes up by 0.4 times the squeeze." },
        solution: [`The pressure's share: ${mid(p)} / 101,000 = ${mid(p / P)}.`, `The pressure goes up 1.4 times as much as the squeeze, so the squeeze is ${mid(p / P)} / 1.4 = ${mid(share)}.`, `The temperature goes up by 0.4 times the squeeze: 0.4 × ${mid(share)} = ${mid(0.4 * share)}.`, `${mid(0.4 * share)} × ${T} K = ${num(dT)} degrees, or ${num(dT * factor)} ${unit} of a degree.`],
        sense: "Your hand could never feel that, and still this warming makes sound 18 percent faster.",
        proof: () => { const V = (P / (P + p)) ** (1 / 1.4); return (T * (((P + p) * V) / P) - T) * factor; },
      };
    }
    const [a, b] = r.some(STUFF.filter((x) => x[0] !== "sea water"), 2), stiff = round(b[1] / a[1], 3), heavy = round(b[2] / a[2], 3), va = Math.round(Math.sqrt((a[1] * 1e8) / a[2]) / 10) * 10, ratio = stiff / heavy, vb = va * Math.sqrt(ratio);
    if (Math.abs(ratio - 1) < 0.15) return null;
    return {
      question: `Sound goes at ${num(va)} m/s in ${a[0]}. ${capital(b[0])} is ${stiff > 1 ? `${num(stiff)} times as stiff` : `only ${num(stiff)} times as stiff`}, and a liter of it has ${num(heavy)} times the mass. How fast is sound in ${b[0]}, in m/s?`,
      right: { value: vb, why: `c² changes by a factor of ${num(stiff)} / ${num(heavy)} = ${num(ratio, 5)}, and c by the square root of that, ${num(Math.sqrt(ratio), 5)}: ${num(vb)} m/s.` },
      wrong: [
        { value: va * ratio, why: `${num(ratio, 5)} is the factor for c². The speed changes by its square root.`, mistake: "root-lost", work: [`${num(va)} × ${num(ratio, 5)} = ${mid(va * ratio)} m/s`] },
        { value: va / Math.sqrt(heavy), why: "You only counted the mass. How hard the liquid pushes back matters just as much.", mistake: "one-side", work: [`${num(va)} / √${num(heavy)} = ${num(va / Math.sqrt(heavy))} m/s`] },
        { value: va * Math.sqrt(stiff), why: "You only counted the stiffness. The liquid being pushed also has a mass.", mistake: "one-side", work: [`${num(va)} × √${num(stiff)} = ${num(va * Math.sqrt(stiff))} m/s`] },
        { value: va / Math.sqrt(ratio), why: "The factor is upside down. Stiffness makes sound fast, and mass makes it slow.", mistake: "upside-down", work: [`${num(va)} / ${num(Math.sqrt(ratio), 5)} = ${num(va / Math.sqrt(ratio))} m/s`] },
      ],
      typed: { unit: "m/s", hint: "Work with factors. By how much does c² change? Then take the square root." },
      solution: ["c² = stiffness / mass of a cubic meter, so we can work with factors.", `The stiffness changes by a factor of ${num(stiff)} and the mass by ${num(heavy)}, so c² changes by ${num(stiff)} / ${num(heavy)} = ${num(ratio, 5)}.`, `The speed changes by √${num(ratio, 5)} = ${num(Math.sqrt(ratio), 5)}.`, `${num(va)} × ${num(Math.sqrt(ratio), 5)} = ${num(vb)} m/s.`],
      sense: heavy > 5 ? "It's so heavy, and yet sound is quick in it, because it's very stiff too." : "Among liquids the speeds don't differ much, because the heavy ones are mostly the stiff ones too.",
      proof: () => { const swing = (s: number, m: number) => moving({ x: 1 }, (q) => [(-s * q.x) / m, 0], (q) => q.x <= 0, 0.0002).t; return (va * swing(1, 1)) / swing(stiff, heavy); },
    };
  },
};

/** Sound in dry air at 20 °C, which is 293 K, as in the lesson. */
const WARM = 343, ROOM = 293;
const kelvin = (t: number) => t + 273;
const degrees = (t: number) => `${num(t)} °C`;

const speedDepends: Idea = {
  id: "speed-depends", name: "What the speed of sound depends on",
  spot: "The air gets warmer, thinner or denser, another gas takes its place, or the sound gets louder, and you want to know how fast it goes now.",
  teach: [
    "Who carries the news in a gas? The molecules. A squeeze only gets from here to there because molecules fly over and hit the next ones. So sound can't go faster than they do, and it goes about two thirds as fast. Whatever makes the molecules faster makes sound faster.",
    "What makes molecules fast? Heat. Their energy goes up with the temperature, counted from absolute zero, and that energy is ½ m v². So four times the temperature gives twice the speed. And at the same temperature, light molecules are faster than heavy ones: with a quarter of the mass, they have twice the speed.",
    "What doesn't make them faster? Having more of them. Pump more air into a pipe, and each molecule flies just as fast as before. The air pushes back harder, but it's also heavier by the same factor. A louder sound doesn't help either, because the motion it adds is tiny compared with how fast they're already flying.",
    "All of this is in one line: c = √(γ k T/m). It has a T and an m in it, but no pressure, no density and no loudness.",
  ],
  see: {
    demo: { plot: "soundspeed" },
    guess: "Look at the names of the sliders. There's one for the mass of the molecules and one for γ, and the temperature runs along the bottom. Is anything missing that you'd expect? Now set the mass to 4 and γ to 1.67. How many times faster than in air will sound be?",
    saw: "There's no slider for the pressure and none for the density, because they wouldn't change anything. In helium at 20 °C, sound goes at 1,009 m/s, compared with 343 in air, so it's almost three times as fast. The mass is 7.25 times smaller, and the square root of 7.25 is 2.7. The larger γ does the rest.",
  },
  plan: [
    "What has changed: temperature, molecules, pressure or loudness? Only the first two count, together with γ.",
    "Turn degrees Celsius into kelvins: add 273.",
    "By what factor does T, m or γ change? T and γ are on top, and m is on the bottom.",
    "The speed changes by the square root of that factor.",
    "To go backward, from a speed to a temperature or a mass, square the factor.",
  ],
  say: {
    ask: "The air is thinner on a mountain. Does that make sound slower up there?",
    points: ["Thinner air pushes back less", "But it's also lighter, by the same factor", "The two cancel, so thinness changes nothing", "Sound is slower up there only because it's colder"],
    model: "No, not because the air is thin. With half as many molecules the air pushes back half as hard, but there's also only half the mass to move, so the speed stays the same. What does matter is that it's colder up there. In cold air the molecules fly more slowly, and so does the sound. At minus 20 degrees it goes about 319 meters per second instead of 343.",
  },
  step: "What does not matter",
  before: { lesson: "gases", what: "what temperature tells you about the speed of the molecules" },
  make: (r, lvl): Made | null => {
    /** How long a squeeze needs from molecule to molecule: a stand-in for the formula, made of the speeds of the molecules in one direction. */
    const byMolecules = (T: number, M: number, g: number) => { const kT = 1.381e-23 * T, m = M * 1.6605e-27; return Math.sqrt(g * area((u) => (u * u * Math.exp((-m * u * u) / (2 * kT))) / Math.sqrt((2 * Math.PI * kT) / m), -8 * Math.sqrt(kT / m), 8 * Math.sqrt(kT / m), 400)); };
    if (lvl === 1) {
      const kind = r.int(0, 3);
      if (kind === 0) {
        const f = r.pick([2, 3, 4, 5]), v = r.pick([343, 331, 349, 1007, 268, 319]), gas = v === 1007 ? "helium" : v === 268 ? "carbon dioxide" : "air", [change, side, stiffer] = r.pick([
          [`You pump ${f} times as much ${gas} into the same pipe`, "more", true], [`You let ${gas} out of the pipe until only 1/${f} of it is left`, "less", false], [`The same ${gas} is let into a pipe with ${f} times the volume`, "less", false], [`A piston slowly squeezes the ${gas} down to 1/${f} of its volume`, "more", true],
        ] as const);
        return {
          question: `In a pipe full of ${gas}, sound goes at ${num(v)} m/s. ${change}, and the temperature stays the same. How fast does sound go now?`,
          right: { value: v, why: `The gas pushes back ${stiffer ? `${f} times as hard, and there's ${f} times as much mass` : `only 1/${f} as hard, and there's only 1/${f} of the mass`} to move. The two cancel.` },
          wrong: [
            { value: stiffer ? v * Math.sqrt(f) : v / Math.sqrt(f), why: `You only counted how hard the gas pushes back. The mass of each cubic meter has changed by the same factor.`, mistake: "one-side", work: [`${num(v)} ${stiffer ? "×" : "/"} √${f} = ${num(stiffer ? v * Math.sqrt(f) : v / Math.sqrt(f))} m/s`] },
            { value: stiffer ? v / Math.sqrt(f) : v * Math.sqrt(f), why: `You only counted the mass that has to be moved. How hard the gas pushes back has changed by the same factor.`, mistake: "one-side", work: [`${num(v)} ${stiffer ? "/" : "×"} √${f} = ${num(stiffer ? v / Math.sqrt(f) : v * Math.sqrt(f))} m/s`] },
            { value: stiffer ? v * f : v / f, why: `The density has changed by a factor of ${f}, but the speed doesn't depend on it at all.`, mistake: "one-side", work: [`${num(v)} ${stiffer ? "×" : "/"} ${f} = ${num(stiffer ? v * f : v / f)} m/s`] },
          ],
          typed: { unit: "m/s", hint: "Two things have changed: how hard the gas pushes back, and how much mass there is to move." },
          solution: [`There's ${side} gas in each cubic meter, by a factor of ${f}.`, `At the same temperature the pressure changes by the same factor, so the gas pushes back ${stiffer ? "harder" : "less hard"}.`, `But the mass of a cubic meter has changed by a factor of ${f} too. In c² = γ P/ρ the two cancel.`, `Sound still goes at ${num(v)} m/s.`],
          sense: "The molecules fly as fast as before, and they're the ones that carry the news.",
          // Another way: squeeze both a little. Find the density that belongs to v before, change pressure and density, and divide the two rises.
          proof: () => { const n = stiffer ? f : 1 / f, before = (1.4 * 101000) / (v * v), P = 101000 * n, rho = before * n; return Math.sqrt((P * (1.000001 ** 1.4 - 1)) / (rho * 0.000001)); },
        };
      }
      if (kind === 1) {
        const k = r.pick([2, 3, 1.5, 0.5, 2.5]), T = r.pick([80, 100, 120, 150, 160, 200, 240, 280, 300, 320, 400]), T2 = T * k * k, gas = r.pick(["air", "helium", "nitrogen", "argon", "hydrogen", "oxygen"]), base = { air: 343, helium: 1007, nitrogen: 349, argon: 319, hydrogen: 1305, oxygen: 326 }[gas]!, v = Math.round(base * Math.sqrt(T / ROOM)), back = r.chance(0.5);
        if (T2 > 1300 || T2 < 60) return null;
        const boil = { air: 80, helium: 5, nitrogen: 78, argon: 88, hydrogen: 21, oxygen: 91 }[gas]!;
        if (Math.min(T, T2) < boil + 5) return null;
        if (back) return {
          question: `In ${gas} at ${T} K, sound goes at ${num(v)} m/s. At what temperature, in kelvins, does it go at ${num(v * k)} m/s? (Suppose γ stays the same.)`,
          right: { value: T2, why: `The speed is ${num(k)} times as large, so the temperature has to be ${num(k)} × ${num(k)} = ${num(k * k)} times as high: ${num(T2)} K.` },
          wrong: [
            { value: T * k, why: `You changed the temperature by the same factor as the speed. The speed goes as the square root of T, so T changes by the square.`, mistake: "root-lost", work: [`${T} × ${num(k)} = ${num(T * k)} K`] },
            { value: T * Math.sqrt(k), why: "You took the square root. To get from the speed back to the temperature, you need the square.", mistake: "root-lost", work: [`${T} × √${num(k)} = ${num(T * Math.sqrt(k))} K`] },
            { value: T / (k * k), why: "That's the wrong way around. Faster sound needs warmer gas.", mistake: "upside-down", work: [`${T} / ${num(k * k)} = ${num(T / (k * k))} K`] },
          ],
          typed: { unit: "K", hint: "The speed goes as the square root of the temperature. What has to happen under the root?" },
          solution: ["c = √(γ k T/m). Only T changes here, and c goes as its square root.", `We want the speed to change by a factor of ${num(v * k)} / ${num(v)} = ${num(k)}.`, `Under the root, that takes the square, ${num(k * k)}. So T = ${num(k * k)} × ${T} = ${num(T2)} K.`],
          sense: "The molecules carry the sound, and their speed also goes as the square root of the temperature.",
          proof: () => solve((t) => Math.sqrt(t) / Math.sqrt(T) - k, 1, 5000),
        };
        return {
          question: `In ${gas} at ${T} K, sound goes at ${num(v)} m/s. The gas is ${k > 1 ? "heated" : "cooled"} to ${num(T2)} K. How fast does sound go now? (Suppose γ stays the same.)`,
          right: { value: v * k, why: `The temperature is ${num(k * k)} times as high, and the speed goes as the square root of that: ${num(k)} × ${num(v)} = ${num(v * k)} m/s.` },
          wrong: [
            { value: v * k * k, why: `You changed the speed by the same factor as the temperature. It goes as the square root.`, mistake: "root-lost", work: [`${num(v)} × ${num(k * k)} = ${num(v * k * k)} m/s`] },
            { value: v, why: "Pressure wouldn't make a difference, but temperature does. Warmer molecules are faster, and they carry the sound.", mistake: "one-side", work: [`Still ${num(v)} m/s`] },
            { value: v / k, why: "That's the wrong way around. Sound is faster in warmer gas.", mistake: "upside-down", work: [`${num(v)} / ${num(k)} = ${num(v / k)} m/s`] },
          ],
          typed: { unit: "m/s", hint: "By what factor does the temperature change? The speed changes by the square root of it." },
          solution: [`The temperature changes by a factor of ${num(T2)} / ${T} = ${num(k * k)}.`, "c = √(γ k T/m), so the speed changes by the square root of that factor.", `√${num(k * k)} = ${num(k)}, and ${num(k)} × ${num(v)} = ${num(v * k)} m/s.`],
          sense: "You can divide the temperatures directly because they're in kelvins. With degrees Celsius that would go wrong.",
          proof: () => (v * byMolecules(T2, 30, 1.4)) / byMolecules(T, 30, 1.4),
        };
      }
      if (kind === 2) {
        const f = r.pick([4, 9, 16]), v = r.pick([900, 1200, 1260, 1320, 1020, 960]), heavier = r.chance(0.6);
        const [from, to] = heavier ? [v, v / Math.sqrt(f)] : [Math.round(v / Math.sqrt(f)), Math.round(v / Math.sqrt(f)) * Math.sqrt(f)];
        return {
          question: `Two gases have the same temperature and the same γ. In the first, sound goes at ${num(from)} m/s. The molecules of the second ${heavier ? `are ${f} times as heavy` : `have only 1/${f} of the mass`}. How fast does sound go there?`,
          right: { value: to, why: `The mass is on the bottom, under the square root. ${heavier ? `${f} times the mass` : `1/${f} of the mass`} changes the speed by a factor of ${heavier ? `1/${Math.sqrt(f)}` : Math.sqrt(f)}.` },
          wrong: [
            { value: heavier ? from / f : from * f, why: `You changed the speed by the whole factor of ${f}. It goes as the square root.`, mistake: "root-lost", work: [`${num(from)} ${heavier ? "/" : "×"} ${f} = ${num(heavier ? from / f : from * f)} m/s`] },
            { value: heavier ? from * Math.sqrt(f) : from / Math.sqrt(f), why: `That's the wrong way around. At the same temperature ${heavier ? "heavy molecules are slower" : "light molecules are faster"}, and so is the sound.`, mistake: "upside-down", work: [`${num(from)} ${heavier ? "×" : "/"} ${Math.sqrt(f)} = ${num(heavier ? from * Math.sqrt(f) : from / Math.sqrt(f))} m/s`] },
            { value: from, why: "You're right that pressure and density don't matter. But here the molecules themselves are different.", mistake: "one-side", work: [`Still ${num(from)} m/s`] },
          ],
          typed: { unit: "m/s", hint: "c = √(γ k T/m). Which of these letters has changed, and by what factor?" },
          solution: ["At the same temperature all molecules have the same average energy of flying, ½ m v².", `With ${heavier ? `${f} times the mass they have 1/${Math.sqrt(f)} of the speed` : `1/${f} of the mass they have ${f === 4 ? "twice" : `${Math.sqrt(f)} times`} the speed`}.`, `The speed of sound changes the same way: ${num(from)} ${heavier ? "/" : "×"} ${Math.sqrt(f)} = ${num(to)} m/s.`],
          sense: "Sound is fast in light gases, such as helium and hydrogen, and slow in heavy ones, such as carbon dioxide.",
          proof: () => (from * byMolecules(300, heavier ? 4 * f : 4, 1.4)) / byMolecules(300, heavier ? 4 : 4 * f, 1.4),
        };
      }
      const f = r.pick([2, 4, 5, 10, 100]), d = r.pick([343, 686, 1029, 1372, 1715]), [soft, loud, what] = r.pick([["a whisper through a long tube", "a shout", "louder"], ["a small bell", "a large bell", "louder"], ["a deep hum", "a high whistle", "higher"], ["a bass drum", "a piccolo flute", "higher"]] as const), t = d / WARM;
      return {
        question: `Sound goes at 343 m/s. The sound of ${soft} takes ${many(t, "second")} to cover ${num(d)} m. Now comes ${loud}, with ${f} times the ${what === "louder" ? "pressure" : "frequency"}. How many seconds does it take over the same distance?`,
        right: { value: t, why: `Just as long. In c = √(γ k T/m) there's ${what === "louder" ? "no loudness" : "no frequency"}. The air sets the speed.` },
        wrong: [
          { value: t / f, why: `You made the ${what} sound ${f} times as fast. The source makes the squeeze, but the air passes it on, always at the same pace.`, mistake: "source-sets-speed", work: [`${num(t)} / ${f} = ${num(t / f)} s`] },
          { value: t / Math.sqrt(f), why: `You changed the speed by the square root of ${f}. But the ${what === "louder" ? "loudness" : "pitch"} isn't under the root at all.`, mistake: "source-sets-speed", work: [`${num(t)} / √${f} = ${num(t / Math.sqrt(f))} s`] },
          { value: t * f, why: `The ${what} sound doesn't get held back either. It travels just as fast.`, mistake: "source-sets-speed", work: [`${num(t)} × ${f} = ${num(t * f)} s`] },
        ],
        typed: { unit: "s", hint: "What decides how quickly a squeeze gets passed on, the source or the air?" },
        solution: ["The source decides how strong the squeezes are and how many come each second.", "How fast they travel is up to the air alone, its temperature and its molecules.", `Both are the same as before, so it's ${num(d)} / 343 = ${many(t, "second")} again.`],
        sense: "If it weren't so, nobody could enjoy music from the back row.",
        proof: () => moving({ vx: WARM }, () => [0, 0], (b) => b.x >= d, 0.0005).t,
      };
    }
    if (lvl === 2) {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const t = r.pick([-60, -50, -45, -40, -35, -30, 60, 70, 80, 100, 120, 150, 200, 250]), T = kelvin(t), v = WARM * Math.sqrt(T / ROOM), where = t < 0 ? r.pick(["on a winter day in Siberia", "in the air high above the clouds", "in a cold chamber"]) : r.pick(["in a hot oven", "in a drying room", "in a steam engine's pipe, full of hot air", "in the stream of a hair dryer"]);
        if (t < 0 && where.includes("Siberia") && t < -55) return null;
        if ((t > 80 && /dryer|drying/.test(where)) || (t < 100 && /oven|steam/.test(where))) return null;
        return {
          question: `At 20 °C, sound goes at 343 m/s in air. How fast does it go ${where}, at ${degrees(t)}?`,
          right: { value: v, why: `Counted from absolute zero, it's ${num(T)} K instead of 293 K. 343 × √(${num(T)}/293) = ${num(v)} m/s.` },
          wrong: [
            { value: (WARM * T) / ROOM, why: "You let the speed change in proportion to the temperature. It goes as the square root.", mistake: "root-lost", work: [`343 × ${num(T)}/293 = ${num((WARM * T) / ROOM)} m/s`] },
            ...(t > 0 ? [{ value: WARM * Math.sqrt(t / 20), why: "You divided degrees Celsius, but they don't start at absolute zero. Add 273 first.", mistake: "units-slip", work: [`343 × √(${t}/20) = ${num(WARM * Math.sqrt(t / 20))} m/s`] }] : [{ value: WARM + t - 20, why: "You subtracted one m/s for each degree. The speed goes as the square root of the temperature, counted from absolute zero.", mistake: "root-lost", work: [`343 − ${num(20 - t)} = ${num(WARM + t - 20)} m/s`] }]),
            { value: WARM * Math.sqrt(ROOM / T), why: "The fraction is upside down. Sound is faster in warmer air and slower in colder air.", mistake: "upside-down", work: [`343 × √(293/${num(T)}) = ${num(WARM * Math.sqrt(ROOM / T))} m/s`] },
          ],
          typed: { unit: "m/s", hint: "First add 273 to both temperatures. Then the speed goes as the square root of their ratio." },
          solution: [`Count from absolute zero: 20 °C is 293 K, and ${degrees(t)} is ${num(T)} K.`, `The temperature changes by a factor of ${num(T)}/293 = ${mid(T / ROOM)}.`, `The speed changes by the square root of that, ${num(Math.sqrt(T / ROOM), 5)}.`, `343 × ${num(Math.sqrt(T / ROOM), 5)} = ${num(v)} m/s.`],
          sense: "Near room temperature, sound gets about 0.6 m/s faster for each degree.",
          proof: () => { let c = WARM; const steps = 20000, dT = (T - ROOM) / steps; for (let i = 0, at = ROOM; i < steps; i++, at += dT) c += (c / (2 * (at + dT / 2))) * dT; return c; },
        };
      }
      if (kind === 1) {
        const [gas, , g, M] = r.pick(GASES.filter((x) => !["air", "argon"].includes(x[0]))), t = r.pick([20, 20, 0, 30]), base = WARM * Math.sqrt(kelvin(t) / ROOM), m = 29 / M, v = base * Math.sqrt(m * (g / 1.4)), start = Math.round(base), show = start * Math.sqrt(m * (g / 1.4));
        return {
          question: `At ${degrees(t)}, sound goes at ${start} m/s in air. How fast does it go in ${gas} at the same temperature? (A molecule of ${gas} is ${M} times as heavy as a hydrogen atom, and one of air 29 times. γ is ${g} for ${gas} and 1.4 for air.)`,
          right: { value: show, why: `The mass changes c² by 29/${M} = ${mid(m)}, and γ by ${g}/1.4 = ${mid(g / 1.4)}. ${start} × √(${mid(m)} × ${mid(g / 1.4)}) = ${mid(show)} m/s.` },
          wrong: [
            { value: start * m * (g / 1.4), why: "That's the factor for c². The speed changes by its square root.", mistake: "root-lost", work: [`${start} × ${mid(m)} × ${mid(g / 1.4)} = ${num(start * m * (g / 1.4))} m/s`] },
            { value: start / Math.sqrt(m / (g / 1.4)), why: `The masses are upside down. At the same temperature, light molecules are fast and heavy ones slow.`, mistake: "upside-down", work: [`${start} × √(${M}/29 × ${mid(g / 1.4)}) = ${num(start / Math.sqrt(m / (g / 1.4)))} m/s`] },
            { value: start * Math.sqrt(m), why: "You only counted the mass. The two gases also warm up by different amounts when they're squeezed, and that's in γ.", mistake: "no-warming", work: [`${start} × √${mid(m)} = ${num(start * Math.sqrt(m))} m/s`] },
            { value: start * Math.sqrt(g / 1.4), why: "You only counted γ. The molecules also have a different mass.", mistake: "one-side", work: [`${start} × √${mid(g / 1.4)} = ${num(start * Math.sqrt(g / 1.4))} m/s`] },
          ],
          typed: { unit: "m/s", hint: "c² = γ k T/m. The temperature is the same. By what factor does γ change, and by what factor does m?" },
          solution: ["c² = γ k T/m, and T is the same, so we can work with factors.", `The mass is on the bottom: 29/${M} = ${mid(m)}.`, `γ is on top: ${g}/1.4 = ${mid(g / 1.4)}.`, `c² changes by ${mid(m)} × ${mid(g / 1.4)} = ${mid(m * (g / 1.4))}, and c by the square root, ${num(Math.sqrt(m * (g / 1.4)), 5)}.`, `${start} × ${num(Math.sqrt(m * (g / 1.4)), 5)} = ${mid(show)} m/s.`],
          sense: v > 400 ? "Lighter molecules mean faster sound. A voice in this gas would sound high and thin." : "Heavier molecules mean slower sound. A voice in this gas would sound deep.",
          proof: () => (start * byMolecules(kelvin(t), M, g)) / byMolecules(kelvin(t), 29, 1.4),
        };
      }
      const v = r.pick([290, 300, 310, 370, 380, 400, 420, 450]), T = ROOM * (v / WARM) ** 2, t = T - 273;
      if (Math.abs(t) < 5) return null;
      return {
        question: `A sound takes exactly one second to cover ${v} m of air. At 20 °C it would cover 343 m. How warm is this air, in degrees Celsius?`,
        right: { value: t, why: `T = 293 × (${v}/343)² = ${num(T, 5)} K, which is ${num(T, 5)} − 273 = ${num(t)} °C.` },
        wrong: [
          { value: (ROOM * v) / WARM - 273, why: "You let the temperature change in proportion to the speed. It goes as the square of the speed.", mistake: "root-lost", work: [`293 × ${v}/343 = ${num((ROOM * v) / WARM, 5)} K`, `${num((ROOM * v) / WARM, 5)} − 273 = ${num((ROOM * v) / WARM - 273)} °C`] },
          { value: 20 * (v / WARM) ** 2, why: "You used degrees Celsius as if they started at absolute zero. Turn 20 °C into 293 K first.", mistake: "units-slip", work: [`20 × (${v}/343)² = ${num(20 * (v / WARM) ** 2)} °C`] },
          { value: T, why: "That's in kelvins. For degrees Celsius, subtract 273.", mistake: "stopped-early", work: [`293 × (${v}/343)² = ${num(T)} K`] },
        ],
        typed: { unit: "°C", hint: "Switch to kelvins: 20 °C is 293 K. The temperature goes as the square of the speed." },
        solution: [`The speed is ${v} m/s, so it's ${v}/343 = ${num(v / WARM, 5)} times the speed at 20 °C.`, `c goes as √T, so T goes as c². The factor is ${num(v / WARM, 5)}² = ${num((v / WARM) ** 2, 5)}.`, `T = 293 × ${num((v / WARM) ** 2, 5)} = ${num(T, 5)} K.`, `In degrees Celsius: ${num(T, 5)} − 273 = ${num(t)} °C.`],
        sense: "Some real thermometers work this way. Weather towers measure the temperature of the air by timing short sounds.",
        proof: () => solve((x) => WARM * Math.sqrt(kelvin(x) / kelvin(20)) - v, -270, 900),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [gas, , g, M] = r.pick(GASES.filter((x) => ["helium", "carbon dioxide", "neon", "sulfur hexafluoride", "methane"].includes(x[0]))), f = r.pick([400, 500, 600, 700, 800, 1000, 1200]), c = Math.round(WARM * Math.sqrt((29 / M) * (g / 1.4))), f2 = (f * c) / WARM, [thing, stays] = r.pick([["the hollow of a throat", "throat"], ["an organ pipe", "pipe"], ["a glass tube open at both ends", "tube"], ["a flute", "flute"]] as const);
      // Nobody should breathe in the other gases.
      if (stays === "throat" && gas !== "helium") return null;
      return {
        question: `Filled with air, ${thing} strengthens a tone of ${num(f)} vibrations a second. Then it's filled with ${gas} at the same temperature. Sound goes at 343 m/s in air and at ${num(c)} m/s in ${gas}. What tone does it strengthen now, in vibrations a second?`,
        right: { value: f2, why: `The ${stays} is still the same size, so the same wavelength fits into it. Frequency = speed / wavelength, so it changes the way the speed does: ${num(f)} × ${num(c)}/343 = ${mid(f2)}.` },
        wrong: [
          { value: f, why: `It's the wavelength that stays the same, not the frequency. How many waves pass each second depends on how fast they travel.`, mistake: "source-sets-speed", work: [`Still ${num(f)}`] },
          { value: (f * WARM) / c, why: "The fraction is upside down. If the same waves travel faster, more of them pass each second.", mistake: "upside-down", work: [`${num(f)} × 343/${num(c)} = ${num((f * WARM) / c)}`] },
          { value: f * Math.sqrt(c / WARM), why: "The square root is already in the speed. The frequency changes by the same factor as the speed.", mistake: "root-lost", work: [`${num(f)} × √(${num(c)}/343) = ${num(f * Math.sqrt(c / WARM))}`] },
          { value: c / f, why: `That's the wavelength of ${num(f)} vibrations in ${gas}. But what stays the same is the wavelength it had in air.`, mistake: "stopped-early", work: [`${num(c)} / ${num(f)} = ${num(c / f)} m`] },
        ],
        typed: { unit: "a second", hint: `What does the size of the ${stays} decide, the wavelength or the frequency?` },
        solution: [`The size of the ${stays} decides which wavelength fits into it. In air that's 343 / ${num(f)} = ${num(WARM / f, 5)} m.`, `The size hasn't changed, so the same wavelength fits in ${gas}.`, `There, ${num(c)} / ${num(WARM / f, 5)} = ${mid(f2)} waves pass each second.`],
        sense: c > WARM ? "That's why a voice sounds like a duck after a breath of helium. The vocal cords themselves vibrate almost as before." : "In a gas this heavy, everything sounds deeper.",
        proof: () => { const L = WARM / f; let t = 0; const dt = 1e-7; for (let x = 0; x < L; x += c * dt) t += dt; return 1 / t; },
      };
    }
    if (kind === 1) {
      const [gas, , g, M] = r.pick(GASES), T = r.pick([200, 250, 293, 300, 350, 400]), c = Math.round(byMolecules(T, M, g)), v = c / Math.sqrt(g / 3), back = r.chance(0.5), fly = Math.round(v), part = mid(Math.sqrt(g / 3));
      if (gas === "sulfur hexafluoride" && T < 250) return null;
      return back
        ? {
          question: `The molecules of ${gas} at ${T} K fly at a typical speed of about ${num(fly)} m/s, which is the square root of the average of v². For ${gas}, γ is ${g}. How fast does sound go in it?`,
          right: { value: fly * Math.sqrt(g / 3), why: `c = √(γ k T/m) and v = √(3 k T/m), so c/v = √(${g}/3) = ${part}. That gives ${mid(fly * Math.sqrt(g / 3))} m/s.` },
          wrong: [
            { value: fly, why: "The molecules do carry the news, but they fly in all directions. Only part of their speed counts along the sound's path.", mistake: "pattern-for-air", work: [`Sound as fast as the molecules: ${num(fly)} m/s`] },
            { value: (fly * g) / 3, why: "You left out the square root.", mistake: "root-lost", work: [`${num(fly)} × ${g}/3 = ${num((fly * g) / 3)} m/s`] },
            { value: fly / Math.sqrt(3), why: "That's Newton's speed, for a gas that doesn't warm up when it's squeezed. The γ is missing.", mistake: "no-warming", work: [`${num(fly)} / √3 = ${num(fly / Math.sqrt(3))} m/s`] },
          ],
          typed: { unit: "m/s", hint: "Write down both formulas, c = √(γ k T/m) and v = √(3 k T/m), and divide one by the other." },
          solution: ["Both speeds come from the temperature and the mass: c² = γ k T/m and v² = 3 k T/m.", "Divide one by the other, and k T/m cancels: c²/v² = γ/3.", `c/v = √(${g}/3) = ${part}.`, `${num(fly)} × ${part} = ${mid(fly * Math.sqrt(g / 3))} m/s.`],
          sense: "Sound is always a bit slower than the molecules that carry it.",
          proof: () => Math.sqrt(g * area((x) => x * x * fly * fly, 0, 1)),
        }
        : {
          question: `In ${gas} at ${T} K, sound goes at ${num(c)} m/s, and γ is ${g}. What's the typical speed of its molecules, the square root of the average of v²?`,
          right: { value: v, why: `c/v = √(γ/3) = √(${g}/3) = ${part}. So v = ${num(c)} / ${part} = ${num(v)} m/s.` },
          wrong: [
            { value: c, why: "The molecules carry the sound, but they fly in all directions, so they have to be faster than it is.", mistake: "pattern-for-air", work: [`As fast as the sound: ${num(c)} m/s`] },
            { value: c * Math.sqrt(g / 3), why: "You multiplied by the factor. Then the molecules would be slower than the news they carry.", mistake: "upside-down", work: [`${num(c)} × ${part} = ${num(c * Math.sqrt(g / 3))} m/s`] },
            { value: (c * 3) / g, why: "You left out the square root.", mistake: "root-lost", work: [`${num(c)} × 3/${g} = ${num((c * 3) / g)} m/s`] },
          ],
          typed: { unit: "m/s", hint: "Write down both formulas, c = √(γ k T/m) and v = √(3 k T/m), and divide one by the other." },
          solution: ["c² = γ k T/m, and ½ m v² = 3/2 k T gives v² = 3 k T/m.", "Divide one by the other, and k T/m cancels: c²/v² = γ/3.", `So v = c / √(${g}/3) = ${num(c)} / ${part} = ${num(v)} m/s.`],
          sense: "You didn't even need the temperature, because it's in both speeds in the same way.",
          proof: () => solve((u) => Math.sqrt((g * u * u) / 3) - c, 10, 10000),
        };
    }
    const [name, , g, M] = r.pick(GASES.filter((x) => x[0] !== "air")), t = r.pick([20, 20, 0, 50, 80]), T = kelvin(t), c = Math.round(WARM * Math.sqrt((29 / M) * (g / 1.4) * (T / ROOM))), found = 29 * (WARM / c) ** 2 * (g / 1.4) * (T / ROOM), who = r.pick(PEOPLE);
    return {
      question: `${who} sends a sound through an unknown gas at ${degrees(t)} and measures ${num(c)} m/s. Its γ is ${g}. How many times as heavy as a hydrogen atom is one of its molecules? (In air at 20 °C it's 343 m/s, with a mass of 29 and γ = 1.4.)`,
      right: { value: found, why: `m goes as γ T/c², so it's 29 × ${g}/1.4 × ${T}/293 × (343/${num(c)})² = ${num(found)}. ${capital(name)} has ${M}.` },
      wrong: [
        { value: (29 * WARM) / c * (g / 1.4) * (T / ROOM), why: "You used the ratio of the speeds. The mass goes as the square of that ratio.", mistake: "root-lost", work: [`29 × 343/${num(c)} × ${mid((g / 1.4) * (T / ROOM))} = ${mid(((29 * WARM) / c) * (g / 1.4) * (T / ROOM))}`] },
        { value: 29 * (c / WARM) ** 2 * (g / 1.4) * (T / ROOM), why: "The speeds are upside down. Faster sound means lighter molecules.", mistake: "upside-down", work: [`29 × (${num(c)}/343)² × ${mid((g / 1.4) * (T / ROOM))} = ${num(29 * (c / WARM) ** 2 * (g / 1.4) * (T / ROOM))}`] },
        ...(t !== 20 && t !== 0 ? [{ value: 29 * (WARM / c) ** 2 * (g / 1.4) * (t / 20), why: "You compared the temperatures in degrees Celsius. Count from absolute zero.", mistake: "units-slip", work: [`${t}/20 = ${num(t / 20)}`] }] : []),
        { value: 29 * (WARM / c) ** 2 * (T / ROOM), why: "You left out γ. It says how much the warming stiffens the gas, and that isn't the same as in air.", mistake: "no-warming", work: [`29 × (343/${num(c)})² × ${mid(T / ROOM)} = ${mid(29 * (WARM / c) ** 2 * (T / ROOM))}`] },
      ],
      typed: { unit: "hydrogen atoms", hint: "Solve c² = γ k T/m for m, and compare with air." },
      solution: ["From c² = γ k T/m we get m = γ k T/c². Compare with air, factor by factor.", `Speed: (343/${num(c)})² = ${mid((WARM / c) ** 2)}.`, `γ: ${g}/1.4 = ${mid(g / 1.4)}. Temperature: ${T}/293 = ${mid(T / ROOM)}.`, `m = 29 × ${mid((WARM / c) ** 2)} × ${mid(g / 1.4)} × ${mid(T / ROOM)} = ${num(found)}.`],
      sense: `It's ${name}. Timing a sound like this is a real way to tell gases apart.`,
      proof: () => solve((x) => byMolecules(T, x, g) / byMolecules(ROOM, 29, 1.4) - c / WARM, 0.5, 400),
    };
  },
};

const ideas: Idea[] = [patternTravels, timeAndLength, decibels, bendPushes, airCreeps, wavesCross, springyAir, speedDepends];

export const coach: LessonCoach = {
  lesson: "sound", mistakes, ideas,
  questions: {
    // In a sound wave, what moves from the speaker to your ear?
    "1g6lqxc": {
      idea: "pattern-travels", level: 1,
      options: [{ mistake: "air-travels", work: ["I hear something here that started there", "So the air from there must have come here"] }, null, { mistake: "air-travels", work: ["Something must have come across", "It isn't the air, so it must be sound itself, in tiny particles"] }],
      solution: [
        "Follow the air at the speaker. The cone pushes it forward and pulls it back, many times a second, and it stays right there.",
        "But it passes the push on. Squeezed air presses on the air next to it, and that air presses on the next.",
        "So the squeeze travels on, and behind it comes a thin place, and then the next squeeze.",
        "What reaches your ear is this pattern. The air that moves your eardrum was beside your ear all along.",
      ],
      sense: "When someone talks, the air moves by far less than a hair's width, which could never get it across the room.",
    },
    // You see lightning and hear thunder 6 seconds later. How far away was it?
    "1vpb0ro": {
      idea: "time-and-length", level: 1,
      typed: [
        { value: 56.67, why: "You divided. But a longer wait means the lightning was farther away.", mistake: "upside-down", work: ["340 / 6 = 56.7"] },
        { value: 1020, why: "You halved the distance, as you would for an echo. The thunder only comes one way, from there to you.", mistake: "part-missed", work: ["340 × 6 / 2 = 1,020 m"] },
        { value: 2.04, why: "That's right in kilometers, but the question asks for meters.", mistake: "units-slip", work: ["2,040 m = 2.04 km"] },
        { value: 340, why: "That's how far the sound gets in one second. You waited for 6.", mistake: "stopped-early", work: ["340 m in a second"] },
      ],
      solution: [
        "Lightning and thunder start at the same moment, and the light gets here almost instantly.",
        "So the 6 seconds are how long the sound was traveling.",
        "It covers 340 m each second: 340 × 6 = 2,040 m.",
      ],
      sense: "That's about 2 kilometers. A handy rule is three seconds for each kilometer.",
    },
    // 1,000 times the pressure of the faintest sound. How many decibels?
    "11d1kpz": {
      idea: "decibels", level: 1,
      typed: [
        { value: 30, why: "You counted 10 for each power of ten. That's right for energy, but for pressure it's 20.", mistake: "pressure-or-energy", work: ["10 × 3 = 30"] },
        { value: 20000, why: "You multiplied 20 by the factor itself. The formula needs its logarithm, which is the number of powers of ten.", mistake: "level-like-amount", work: ["20 × 1,000 = 20,000"] },
        { value: 3, why: "3 is the power of ten in 1,000. Each of those powers counts 20 decibels.", mistake: "stopped-early", work: ["1,000 = 10 × 10 × 10"] },
        { value: 1000, why: "That's how many times as large the pressure is. Decibels count the powers of ten in it.", mistake: "level-like-amount", work: ["1,000 times, so 1,000 decibels"] },
      ],
      solution: [
        "The formula is level = 20 × log₁₀(p/p₀), and here p/p₀ = 1,000.",
        "log₁₀ asks for the power of ten. 1,000 = 10 × 10 × 10, so it's 3.",
        "20 × 3 = 60 decibels.",
      ],
      sense: "0 is the faintest sound and 120 hurts, so 60 for someone talking is right in the middle, as it should be.",
    },
    // The curve of the shift s has a straight, slanted stretch. What does the air there do?
    ubpfn7: {
      idea: "bend-pushes", level: 2,
      options: [{ mistake: "shift-motion-push", work: ["The air is out of its place", "So something must be pulling it back"] }, null, { mistake: "shift-motion-push", work: ["No bend, so no push", "No push, so no motion"] }],
      solution: [
        "The wave equation says acceleration = c² × bend. A straight line has no bend, so the acceleration is zero.",
        "You can see it in the links too. An even slope means that every bit of air is squeezed by the same share.",
        "So the pressure is the same all along this stretch, and each slice gets pushed equally from both sides.",
        "Without a push the motion doesn't change. The air may be moving, but it doesn't speed up or slow down.",
      ],
      sense: "This is Newton's first law. If nothing pushes the air, you know that its speed won't change, but not what that speed is.",
    },
    // Air squeezed by 1 part in 10,000. How fast does the air itself move, in cm/s?
    "15b1n24": {
      idea: "air-creeps", level: 1,
      typed: [
        { value: 0.034, why: "That's right in meters per second. In centimeters it's a hundred times as much.", mistake: "units-slip", work: ["340 / 10,000 = 0.034 m/s"] },
        { value: 34000, why: "That's the speed of the pattern, in centimeters per second. The air itself moves 10,000 times more slowly.", mistake: "pattern-for-air", work: ["340 m/s = 34,000 cm/s"] },
        { value: 3400000, why: "You multiplied by 10,000. The share is 1/10,000, so divide.", mistake: "upside-down", work: ["340 × 10,000 = 3,400,000"] },
        { value: 34, why: "The digits are right, but you lost a factor of ten when you changed the unit. 0.034 m/s is 3.4 cm/s.", mistake: "units-slip", work: ["0.034 m/s, taken as 34 cm/s"] },
      ],
      solution: [
        "Speed of the air = speed of sound × the share by which it's squeezed.",
        "The share is 1/10,000, so that's 340 / 10,000 = 0.034 m/s.",
        "A meter is 100 centimeters, so it's 3.4 cm/s.",
      ],
      sense: "This is a very loud sound, and still the air only crawls. When someone talks, it moves hundreds of times more slowly than that.",
    },
    // A squeeze and an equal thinning meet, and the pressure is normal everywhere. How can they come out again?
    "1uefgee": {
      idea: "waves-cross", level: 2,
      options: [{ mistake: "only-pressure", work: ["The pressure is normal everywhere in the pipe", "So the energy must be somewhere else"] }, { mistake: "waves-collide", work: ["Two things meet head-on", "So they bounce back"] }, null],
      solution: [
        "A sound has two parts, the squeeze and the motion of the air.",
        "In the squeeze running right, the air moves along with it, to the right.",
        "In the thinning running left, the air moves against it, so that's to the right as well.",
        "When the two are at the same place, the pressures cancel but the motions add, so the air moves twice as fast as in either one alone.",
        "All the energy is in that motion. The moving air crowds up ahead and leaves a thin place behind, and that builds both waves again.",
      ],
      sense: "A pendulum does the same at its lowest point. Its height is gone for a moment, and all its energy is in the motion.",
    },
    // Real sound is faster than Newton's number. What could he have left out?
    wztslz: {
      idea: "springy-air", level: 2,
      options: [{ mistake: "no-warming", work: ["Something must press harder", "There's more air above, and it has weight"] }, { mistake: "source-sets-speed", work: ["A stronger push at the start", "So a faster sound"] }, null],
      solution: [
        "Newton found c² = P/ρ, which gives 290 m/s. Real sound goes at 343 m/s, so squeezed air must push back harder than he thought.",
        "The weight of the air above is already counted. It's what makes the pressure P.",
        "The source can't be the reason, because loud and soft sounds travel equally fast.",
        "But Newton let the temperature stay the same. In a sound the squeeze is over far too quickly for that, so the air gets a little warmer, like in a bicycle pump.",
        "Warmer molecules hit harder. A squeeze of 1 percent raises the pressure by 1.4 percent, and multiplying 290 by the square root of 1.4 gives 343.",
      ],
      sense: "√1.4 = 1.18, and 290 × 1.18 is 343 apart from rounding. That explains the missing 18 percent.",
    },
    // At 300 K sound goes at 347 m/s. At what temperature twice as fast?
    "1k7nsqe": {
      idea: "speed-depends", level: 1,
      typed: [
        { value: 600, why: "You doubled the temperature. But the speed goes as its square root, and √2 is only 1.41.", mistake: "root-lost", work: ["2 × 300 = 600 K"] },
        { value: 424, why: "You took the square root of 2. To get from the speed back to the temperature, you need the square.", mistake: "root-lost", work: ["√2 × 300 = 424 K"] },
        { value: 75, why: "That's the wrong way around. Faster sound needs warmer air.", mistake: "upside-down", work: ["300 / 4 = 75 K"] },
        { value: 927, why: "That's the answer in degrees Celsius. The question asks for kelvins.", mistake: "units-slip", work: ["4 × 300 = 1,200", "1,200 − 273 = 927"] },
      ],
      solution: [
        "In c = √(γ k T/m) only the temperature changes, so c goes as √T.",
        "For twice the speed, the number under the root has to be 2 × 2 = 4 times as large.",
        "4 × 300 = 1,200 K.",
      ],
      sense: "That's 927 °C, like the inside of a glowing oven. The weather only changes the speed of sound by a few percent.",
    },
    // Thinner air, just as warm. What happens to the speed of sound?
    "1vaxm58": {
      idea: "speed-depends", level: 1,
      options: [null, { mistake: "one-side", work: ["Fewer molecules push back less", "So sound is slower"] }, { mistake: "one-side", work: ["Less mass has to be moved", "So sound is faster"] }],
      solution: [
        "Thinner air has fewer molecules in each cubic meter. Let's say half as many.",
        "At the same temperature, that makes the pressure half as large, so the air pushes back half as hard.",
        "But a cubic meter also has only half the mass to move.",
        "In c² = γ P/ρ both P and ρ are cut in half, so the ratio stays the same, and so does the speed.",
      ],
      sense: "The molecules carry the sound, and they fly just as fast as before, because their speed depends only on the temperature.",
    },
  },
};
