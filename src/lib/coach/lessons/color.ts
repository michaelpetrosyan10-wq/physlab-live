/** The coach for "Color". See README.md in the folder above. */
import { fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "color-in-the-light", habit: "cause", name: "Put the color into the light",
    thinking: "A lemon is yellow and grass is green. We talk as if the color belongs to the thing, or to its light. So it's natural to think that whatever looks yellow must be sending yellow light, and that every color has a light and a cell of its own.",
    why: [
      "Put a tiny drop of water on a white part of your phone screen and look closely. The drop works as a magnifier, and all you'll see is red, green and blue dots. Yet the same screen shows you lemons, skin and sunsets.",
      "So the same yellow can come from pure light of 580 nm or from red and green together, with no 580 in it at all. The light is different and the color is the same, because the color is what your eye and brain make of three signals.",
    ],
    fix: "Keep two questions apart: what light arrives, and what signals does it make in the three kinds of cones?",
    always: "Light first, then the three signals. The color comes last.",
  },
  {
    id: "all-in-the-rainbow", habit: "everyday", name: "Looked for every color in the rainbow",
    thinking: "We learn the rainbow as the list of all the colors, from red to violet. So it seems that any color you can name should be in there somewhere, with a wavelength of its own.",
    why: [
      "Look for brown, pink, white or purple in a rainbow and you won't find them. Pink is red with white added, brown is dim orange, and white takes light from more than one place in the rainbow.",
      "You see purple when your red cones and blue cones respond strongly and your green cones don't. No pure light can do that, because the green cones are in between. It takes red and blue together.",
    ],
    fix: "Think of the rainbow as the edge of the color map. Most colors are inside it, and those are mixtures.",
    always: "The rainbow is only the edge of the color map. Most colors are mixtures.",
  },
  {
    id: "lamp-below-zero", habit: "limits", name: "Turned a lamp below zero",
    thinking: "Negative amounts work perfectly well when we calculate with colors. So it seems a real lamp could do it too, if only its knob turned far enough.",
    why: [
      "Think of a recipe with eggs in it. On paper you can write minus two eggs, but there's no such thing as a bowl with fewer than zero eggs in it.",
      "In a color match the minus does mean something real: this lamp had to shine on the other side, on the light you were trying to copy. A screen can't add red to the world outside. The best it can do is switch its own red off, and then the color still comes out too pale.",
    ],
    fix: "Read a negative amount as \"on the other side.\" A screen can't do that, so use zero instead and ask what's wrong with the color you get.",
    always: "Minus means shine it on the other side. A lamp can only add.",
  },
  {
    id: "amount-for-kind", habit: "names", name: "Mixed up how much with which kind",
    thinking: "More light, more paint, more molecules: you can see a change like that right away, so it feels as if it should be able to turn one color into another.",
    why: [
      "Look at a lemon in the shade, then carry it into the sun. It might send ten times as much light to your eye there. It gets brighter, but it's still yellow, not orange or green.",
      "What kind of color you see depends on proportions, on how the three signals compare with each other. If you make a light twice as bright, all three signals double. Their proportions stay the same, and so does the spot on the color map.",
    ],
    fix: "Ask whether the proportions change. If there's just more of everything, it's the same kind of color.",
    always: "Twice as much of everything is the same color, only brighter.",
  },
  {
    id: "light-like-paint", habit: "limits", name: "Mixed light as if it were paint",
    thinking: "Most of us learned to mix colors with a paint box, where yellow and blue make green. After years of that it feels like a law about color itself, so it's strange when light doesn't follow it.",
    why: [
      "Light up a white wall in a dark room with one lamp, then switch on a second. The wall gets brighter each time, because adding light always gives you more light. Now mix all the paints in the box. You don't get white, you get a dark brown mud.",
      "So the two can't follow the same rule. Paint works by absorbing. Blue paint absorbs red, yellow paint absorbs blue, and green is what they both leave behind. Lamps don't absorb anything. They only add.",
    ],
    fix: "First ask whether light is being added or taken away. With paints and filters, list what each one absorbs and see what's left.",
    always: "Lamps add, paint takes away. Decide which it is before you mix.",
  },
  {
    id: "equal-weights", habit: "adding", name: "Averaged without the amounts",
    thinking: "When you mix two lights, the result is somewhere between them, so you took the middle. That's exactly right when both lights bring the same amount.",
    why: [
      "Pour a cup of hot water into a bathtub of cold water. You don't get a half-warm bath, because there's so much more of the cold.",
      "Now take 9 parts of pure red and 1 part of pure green. The middle would be 50 percent red, but 9 of the 10 parts are red, and that's 90 percent. You can average percentages only when they're percentages of equal amounts.",
    ],
    fix: "Add up the parts first, lamp by lamp, and work out the percentage from the totals at the very end.",
    always: "Add the parts first. Percent comes last.",
  },
  {
    id: "changed-the-name-only", habit: "part", name: "Changed the name and nothing else",
    thinking: "One lamp takes the place of another, so it seems you can write the new letter where the old one was and leave the rest of the recipe alone.",
    why: [
      "But the orange lamp isn't a red lamp. It brings some green with it. If you use 4 parts of it in place of 4 parts of red, you've also added 2 parts of green that nobody asked for, and the color comes out too yellow.",
      "It's like cooking with salted butter when the recipe says butter. You use the same amount of butter, but then you add less salt.",
    ],
    fix: "Write the old lamp in terms of the new ones, with everything that comes along, and put all of that into the recipe. Then collect the parts.",
    always: "Swap in the whole expression, not just the new letter. Then collect.",
  },
  {
    id: "sign-slip", habit: "direction", name: "Crossed the equals sign unchanged",
    thinking: "Something moved to the other side of the equals sign and stayed what it was: a plus stayed a plus, or a times stayed a times. It's a small step, and a sign is easy to lose.",
    why: [
      "Think of a balance with two pans. If you take a weight off the left pan, the right pan has to get lighter too or it won't stay level. So a plus on the left turns into a minus on the right.",
      "You can also check it with colors. If orange is red plus some green, then red has to be orange with that green taken away. Orange with even more green would be nearly yellow.",
    ],
    fix: "Say in words what the step does: which color do you need less of, and which one more? Then check your result in the first equation.",
    always: "Across the equals sign, plus turns into minus and times into divided by.",
  },
  {
    id: "one-cone-matched", habit: "part", name: "Looked at only one of them",
    thinking: "You got one thing right, like one kind of cone, one lamp or one layer of color, and left out the other. It's easy to feel finished at that point, because everything you did look at fits.",
    why: [
      "One kind of cone is color blind by itself. A dim light that it catches well and a bright light that it catches badly give exactly the same signal. At night you see with only one kind of cell, the rods, and everything is gray.",
      "So a match in the red cones alone doesn't tell you much. If the green cones get different signals, you'll see the difference right away. It's the same with lamps: both kinds of cones catch some of each one, so you can't leave any lamp out of the sum.",
    ],
    fix: "Write one line for each kind of cone that matters. A match has to work in all of them at once.",
    always: "One equation for each kind of cone, and all of them have to fit.",
  },
  {
    id: "other-eyes-see-more", habit: "cause", name: "Thought a missing cone adds a difference",
    thinking: "Someone with different eyes sees the world differently, and that's true. From there it's a short step to thinking that a missing cone changes all the signals, or lets this person see differences where you see none.",
    why: [
      "Take a color photo and turn it into black and white. Two patches that were exactly the same color still look the same. Some that were different, like a red one and a green one, may now look alike.",
      "Taking a signal away can only wipe out differences. It never makes a new one. If two lights give equal red, green and blue signals, then the green and blue ones are still equal without the red.",
    ],
    fix: "Compare the two lights signal by signal, using only the cones this person has. Any difference has to show up in one of those.",
    always: "Fewer kinds of cones, fewer differences. Never more.",
  },
  {
    id: "red-is-seen-best", habit: "everyday", name: "Thought that red is seen best",
    thinking: "We use red for warning lights, brake lights and stop signs. So it seems red must be the light our eyes see best, or the one that carries farthest.",
    why: [
      "Red is a signal because we agreed on it, and because it stands out against green and gray. But it isn't where your eye does best. By day, yellow-green looks brightest for the same amount of light, and a deep red of 650 nm needs about ten times the power to look as bright.",
      "At night it's far worse. To deep red the rods have only about a thousandth of their best sensitivity. That's why red things turn black at dusk, and why deep red light hardly hurts your night vision.",
    ],
    fix: "Look at the two curves in the lesson. Cones do best near 560 nm and rods near 500 nm, and red is far down the slope of both.",
    always: "Best by day is yellow-green, best at night is blue-green. Never red.",
  },
  {
    id: "one-eye-one-way", habit: "names", name: "Treated day eyes and night eyes as one",
    thinking: "It's the same eye, so it seems it should work the same way all the time, just better in strong light and worse in weak light. Then colors would only get dimmer at night, all of them alike.",
    why: [
      "Watch a red flower and a blue flower in a garden at dusk. In daylight they looked equally bright, but now the red one is nearly black and the blue one still glows. If you had only one kind of cell, the two would fade together.",
      "You really have two teams. Cones work in good light, tell colors apart, and are packed into the center of your view. Rods work in dim light, see only gray, do best in blue-green, and are missing from the very center.",
    ],
    fix: "First ask how much light there is. That tells you which team is working, and what it can and can't do.",
    always: "Bright or dim? Decide first: cones or rods.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you have is right as far as it goes, and it took some work to get there. But there's one more step, or one more condition, between it and the answer.",
    why: [
      "Say you've added two lights and found 4 parts of red, but the question asks for a percentage. The 4 alone can't tell you if that's a lot or a little. Out of 5 parts it's 80 percent, and out of 40 it's only 10.",
      "It's the same with a match. One equation might give you a = 13 − 3 b. That's true, but it isn't a number yet.",
    ],
    fix: "Say what your number counts and in what unit. Then read the last sentence of the question again.",
    always: "Name your number: parts, percent or turns? Then compare it with the question.",
  },
  {
    id: "other-lamp", habit: "reading", name: "Gave the number for another lamp",
    thinking: "There are several lamps in the question and several numbers in the work. You found a correct number, but it belongs to a different lamp from the one the question asks about.",
    why: [
      "The numbers all look alike, and nothing about a 3 tells you that it means green. So it's easy to stop at the first one that comes out, and with a pair of equations that often isn't the one you want.",
      "A label helps. If you write \"g = 3 turns of green\" and not just \"3\", you can see right away that you still need the red.",
    ],
    fix: "Write the name of the lamp next to every number, and underline in the question which lamp it asks about.",
    always: "Write the lamp next to each number. Which one do they want?",
  },
  {
    id: "long-and-short", habit: "direction", name: "Turned long and short around",
    thinking: "Two things flip between the chain and the color: a longer chain means a lower frequency, and the light it absorbs isn't the light you see. Get one of those backward and the whole answer flips.",
    why: [
      "Let a ruler stick out over the edge of a table and pluck it. The more of it sticks out, the slower it swings. Long means low, and that goes for rulers, strings and electrons in a chain.",
      "Low frequency is the red end of light. High frequency is the violet end and beyond. So a short chain absorbs ultraviolet, which nobody can see, and the stuff looks clear. Make the chain longer and it starts to absorb violet, then blue.",
    ],
    fix: "Take it in steps. A long chain means a low frequency, so toward red. Then ask separately what's left for your eye.",
    always: "Longer run, lower note: the absorbed light moves from ultraviolet toward red.",
  },
  {
    id: "caught-is-seen", habit: "cause", name: "Took the absorbed color for the seen one",
    thinking: "The pigment responds to one kind of light, so it seems it should have that color. Names like \"blue pigment\" make it sound as if the two were the same.",
    why: [
      "Whatever a thing absorbs is gone. It never reaches your eye, so what you see is the rest.",
      "Think of a carrot. Its orange pigment absorbs blue light, and that's exactly why it doesn't look blue. The pigment in your rods absorbs green best and lets red and blue through, so it looks purple.",
    ],
    fix: "Start with white light, cross out what gets absorbed, and see what's left over. That's the color you see.",
    always: "Absorbed light is gone. You see what's left.",
  },
];

const dayAndNight = fromCases({
  1: [
    (r) => {
      const [red, blue] = r.pick([["a red rose", "a blue cornflower"], ["a red car", "a blue car"], ["a red ball", "a blue ball"], ["a red mailbox", "a blue door"]] as const);
      return {
        question: `In the afternoon ${red} and ${blue} look equally bright. What happens as it gets dark?`,
        right: ["The red one fades first, and the blue one stays bright", "In dim light the rods take over. They respond well to blue and hardly at all to red."],
        wrong: [["The blue one goes dark first, because red is a strong color", "It's the other way around. At night your eye can barely see red light at all.", "red-is-seen-best"], ["Both get darker evenly", "They would if one kind of cell did all the seeing. But at dusk a different kind takes over, and it responds differently to colors.", "one-eye-one-way"]],
        solution: ["By day you see with your cones, and to them the two were equally bright.", "As it gets dark the rods take over, and they do best in blue-green, near 500 nm.", "Red light is far from that, so the red one fades to nearly black while the blue one stays bright for a while."],
        sense: "Try it on the next clear evening. It takes about half an hour.",
        because: "At 650 nm the rods have a tenth of one percent of their best sensitivity, and at 450 nm about 41 percent. So at night blue wins by a factor of several hundred.",
      };
    },
    (r) => {
      const [where, what] = r.pick([["by moonlight", "the flowers in a garden"], ["in a room with only a little light from the street", "the books on a shelf"], ["under the stars, far from any lamp", "the tents in a camp"]] as const);
      return {
        question: `You're looking at ${what} ${where}. You can make out their shapes just fine, but not their colors. Why?`,
        right: ["Only the rods respond, and they're all of one kind", "The light is too weak for the cones. One kind of cell can tell you how much light there is, but not what color it is."],
        wrong: [["The colors arrive, but too faintly for the brain to name", "They never get as far as the brain. No signal that tells colors apart leaves the eye.", "one-eye-one-way"], ["Moonlight and starlight have no colors in them", "They do. A camera that collects light for a minute takes a picture in full color.", "color-in-the-light"]],
        solution: ["To tell colors apart, your eye has to compare signals from different kinds of cones.", "In light this dim the cones are silent, and only the rods still respond.", "There's just one kind of rod, so there's nothing to compare. All you can see is lighter and darker, which means gray."],
        sense: "There's an old saying that all cats are gray at night.",
        because: "A long exposure of the same scene shows all the colors. So they were in the light, and it was the eye that missed them.",
      };
    },
    (r) => {
      const who = r.pick(["An astronomer reads a star map", "Before going up on deck at night, the crew of a submarine works", "A photographer of owls checks the camera", "A sailor on night watch writes in the logbook"]);
      return {
        question: `${who} by dim, deep red light. Why red?`,
        right: ["The cones can read by it, and the rods hardly notice it", "So the rods stay ready for the dark. Bright white light would use up their pigment, and it takes them about half an hour to rebuild it."],
        wrong: [["It's the light our eyes see best, even when it's weak", "It's near the end of what we can see at all. The cones can still use it if it's a little stronger.", "red-is-seen-best"], ["It's dim, and any other dim light would work just as well", "The rods absorb dim white or blue light, and that uses up their pigment. The color matters because rods and cones respond to different light.", "one-eye-one-way"]],
        solution: ["Two teams of cells matter here: cones for reading now, and rods for the dark afterward.", "The cones catch a little deep red light, and the rods catch almost none.", "So you can read by it while the rods keep their pigment, and your night vision is still there afterward."],
        sense: "Cars and airplanes have used red instrument lights at night for the same reason.",
        because: "Compare the two curves at 650 nm: the cones are down to about a tenth, the rods to a thousandth. Only at the red end do the cones have such a big advantage.",
      };
    },
    (r) => {
      const place = r.pick(["a dark movie theater", "a cellar", "a cave", "a darkroom"]), wait = r.pick([15, 20, 25]);
      return {
        question: `You walk from bright sun into ${place} and can hardly see a thing. After ${wait} minutes you see quite well, though nobody has turned on a light. What happened in your eyes?`,
        right: ["Your rods have slowly rebuilt their pigment", "Bright sun had used it up. In the dark it comes back over many minutes, and then the rods take over from the cones."],
        wrong: [["Your pupils have opened wide, and that's all", "They open within seconds and let in perhaps ten times more light. But in the end you can see light many thousands of times weaker than at first, and getting there takes many minutes.", "stopped-early"], ["Your cones kept getting more sensitive the whole time", "The cones are done after a few minutes. The rods keep improving and pass them.", "one-eye-one-way"]],
        solution: ["The sun used up the pigment in your rods, so at first only the cones respond.", "Within a few minutes the cones are as good as they'll get, and that isn't very good.", "The rods recover slowly. After about eight minutes they're better than the cones, and they keep improving for half an hour."],
        sense: "In the end you can see light hundreds of times weaker than your cones ever could.",
        because: "The colors give it away too. In the first minutes you may still be able to name some, but in the end everything is gray, so a different kind of cell must have taken over.",
      };
    },
  ],
  2: [
    (r) => {
      const thing = r.pick(["a faint star", "the Andromeda galaxy, a faint patch in the sky", "a faint comet"]);
      return {
        question: `At night you notice ${thing}, out of the corner of your eye. You look straight at it and it's gone. You look a little to the side and it's back. Why?`,
        right: ["The light is too weak for the very center of your view", "There are only cones in the center. Just beside it there are lots of rods, and they can still catch the light."],
        wrong: [["Your eye gets tired of looking at one spot", "It vanishes right away, not after a while, and it comes back as soon as you look past it.", "one-eye-one-way"], ["When you look straight at it, its light misses the pupil", "Then you couldn't see bright stars by looking straight at them either, and you can.", "one-eye-one-way"]],
        solution: ["When you look straight at something, its picture lands on the fovea.", "The fovea is packed with cones and has no rods, and this light is too weak for cones.", "Look a little to the side and the picture lands where there are lots of rods. They respond, and you see it again."],
        sense: "Everyone who uses a telescope learns this trick: look just past the thing you want to see.",
        because: "A bright planet doesn't vanish when you look right at it. So nothing is blocking the light, and only weak light has this problem.",
      };
    },
    (r) => {
      const thing = r.pick(["the Orion Nebula", "a cloud of gas around a dying star", "the Lagoon Nebula"]);
      return {
        question: `Photographs show ${thing} in glowing red and blue. Someone looks at it through a good telescope and sees a gray mist. Which one is right?`,
        right: ["Both. The colors are there, but too faint for the cones", "The rods can see the mist, but not its color. A camera collects light for minutes until there's enough."],
        wrong: [["The eye. The cloud is gray and the photograph is painted", "If you spread its light out with a prism, there's a strong red line from hydrogen. The colors are measured.", "color-in-the-light"], ["The photograph. A better telescope would show the colors", "A telescope makes it bigger, but no patch of it gets any brighter to your eye. So the cones stay silent, however good the lenses are.", "amount-for-kind"]],
        solution: ["The light from the cloud really does contain red and blue.", "But it's spread so thin that there isn't enough of it for your cones to respond.", "The rods respond, and they see only gray. A camera can add up light for minutes, and then the colors appear."],
        sense: "Pictures like this show what we'd see if our cones were much more sensitive.",
        because: "A few of the brightest clouds do show a hint of green in very large telescopes. Those are the ones that give the cones just enough light.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), color = r.pick(["red", "green", "blue", "yellow"]);
      return {
        question: `${who} looks straight ahead while you slowly bring a ${color} card in from behind, off to one side. ${who} says "Something's moving over there" long before being able to name the color. Why?`,
        right: ["Out at the edge of the view there are very few cones", "Rods can report that something is moving. But to name a color, your eye has to compare different kinds of cones."],
        wrong: [["The card has a weaker color when it's seen from the side", "The card sends out the same light in all directions. What changes is where in the eye it lands.", "color-in-the-light"], ["The brain takes longer for colors than for movement", "Hold the card still at the edge and wait. The color doesn't come, however long you wait.", "one-eye-one-way"]],
        solution: ["Light from the side lands on the edge of the retina.", "There are lots of rods there, but only a few cones.", "The rods notice the movement. The color shows up only when the card is closer to the center, where enough cones can see it."],
        sense: "You never notice this gap in daily life, because you turn your eyes toward anything that moves and then you see its color.",
        because: "With a very large card you can name the color earlier, because then enough of the few cones at the edge get some light.",
      };
    },
    {
      question: "Two emergency signs in a hallway glow weakly by themselves, one red and one green. By day they look equally bright. The power fails, and after ten minutes in the dark you look for the way out. Which sign is easier to see?",
      right: ["The green one, because rods respond better to green", "After ten minutes in the dark you see with your rods. They do best in blue-green and hardly respond to red."],
      wrong: [["The red one, because red is the color of warning", "That's a custom, and your eyes don't know about it. To the rods a red sign is almost black.", "red-is-seen-best"], ["Both alike, because they were equally bright by day", "They were equal to your cones. In the dark you see with your rods, and those respond differently.", "one-eye-one-way"]],
      solution: ["By day you see with your cones, and to them the signs were equal.", "After ten minutes in the dark your rods are better than your cones.", "Rods do best near 500 nm. Green is close to that and red is far away, so the green sign looks much brighter."],
      sense: "Many countries mark their emergency exits in green.",
      because: "Read the graph in the lesson at 530 and at 650 nm. For the rods it's 79 percent against a tenth of one percent.",
    },
    (r) => {
      const minutes = r.pick([12, 16, 20]);
      return {
        question: `Someone has been sitting in the dark for ${minutes} minutes and can see well. The bright white room light goes on for five minutes, then off again. How well can they see now?`,
        right: ["Hardly at all, and it takes many minutes to get better", "The light has used up a good part of the pigment in the rods, and it comes back only slowly."],
        wrong: [["As well as before, because five minutes is too short to matter", "Building up the pigment takes much longer than using it up. Five minutes of bright light uses up a good part of it.", "one-eye-one-way"], ["As well as before, once the pupils have opened again", "The pupils do open quickly, but the pigment doesn't come back that fast.", "stopped-early"]],
        solution: [`During those ${minutes} minutes the rods had been building up their pigment.`, "The pigment absorbs bright white light, and every photon it catches uses up one molecule.", "It takes many minutes to come back, about half an hour for all of it. Until then the rods are weak."],
        sense: "That's why campers ask you not to shine a flashlight in their faces.",
        because: "Five minutes of deep red light does little harm. So what matters is the light the rods catch, not the shock of a bright light.",
      };
    },
  ],
  3: [
    (r) => {
      const [w, cone, rod, name, factor] = r.pick([[650, "9%", "0.1%", "deep red", "nearly a hundred"], [620, "35%", "1.2%", "red", "about thirty"]] as const);
      return {
        question: `By day a ${name} lamp of ${w} nm and a green lamp of 530 nm are set to look equally bright. At ${w} nm the cones have ${cone} of their best sensitivity and the rods have ${rod}. At 530 nm both have 79%. Now both lamps are dimmed equally until only the rods can see them. What do the rods report?`,
        right: [`${capital(factor)} times as much signal from the green lamp as from the red one`, `To look equally bright by day, the red lamp has to send more light. That makes up for the ${cone} of the cones, but not for the ${rod} of the rods.`],
        wrong: [["Equal signals from both lamps", "Equal by day means equal to the cones. The rods respond differently to the two lamps.", "one-eye-one-way"], [`About ${w === 650 ? "790" : "66"} times as much signal from the green lamp as from the red one`, "That would be right if both lamps sent the same amount of light. But the red one was turned up to look equal by day, and it's still sending more.", "stopped-early"], ["More signal from the red lamp, because it sends more light", "It does send more, but the rods catch so little of it that this doesn't help.", "red-is-seen-best"]],
        solution: [`By day the cones see the red lamp with ${cone} and the green one with 79%. To look equally bright, the red one has to send 79 / ${parseFloat(cone)} = ${num(79 / parseFloat(cone))} times as much light.`, `At night the rods have 79% for green and ${rod} for red, so the same amount of green counts 79 / ${parseFloat(rod)} = ${num(79 / parseFloat(rod))} times as much.`, `But the red lamp sends ${num(79 / parseFloat(cone))} times as much light, so what's left is ${num(79 / parseFloat(rod))} / ${num(79 / parseFloat(cone))} = ${num(parseFloat(cone) / parseFloat(rod), 2)} times.`],
        sense: "This is the garden at dusk again, now with numbers.",
        because: `The 79% is the same for both and cancels. All that matters is how much worse the rods are than the cones at ${w} nm: ${cone} against ${rod}.`,
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} has no working cones at all, only rods. How well does ${who} see in bright sunshine?`,
        right: ["Badly, because that much light is too much for rods", "Bright light uses up the rods' pigment, so it only dazzles. Rods can't see color either, and there are none in the fovea."],
        wrong: [["As well as everyone else, only without color", "In sunshine the rods have almost no pigment left. Cones do the seeing by day, and here they're missing.", "one-eye-one-way"], ["Better than others, because rods are more sensitive", "That helps at night. By day there's far too much light for them.", "one-eye-one-way"]],
        solution: ["Bright light uses up the rods' pigment faster than it can come back. So they hardly work, and the light dazzles.", "Rods are all of one kind, so they can't tell colors apart.", "The fovea, where others see most sharply, has only cones. For this person that spot is blind, which makes reading hard."],
        sense: "About one person in 30,000 to 50,000 has eyes like this. They wear very dark glasses by day and see well at night.",
        because: "On one island in the Pacific many people have this condition, and some of them like to go fishing at night, when they see as well as anyone.",
      };
    },
    {
      question: "You measure the weakest light a person can see as their eyes get used to the dark. For most people the curve drops quickly, levels off at about five minutes, and starts dropping again after about eight. This person's curve levels off the first time and never drops again. What's wrong?",
      right: ["The rods aren't working", "The first drop comes from the cones and the second from the rods. The second one is missing, so this person is blind at night."],
      wrong: [["The cones aren't working", "Then the first quick drop would be missing, and the second one would still be there.", "one-eye-one-way"], ["The pupils don't open wide enough", "That would shift the whole curve a little. It couldn't take away the second drop.", "stopped-early"]],
      solution: ["The curve has two parts because two kinds of cells recover at different speeds.", "The quick first part comes from the cones, which are at their best within a few minutes.", "The slow second part comes from the rods, which pass the cones after about eight minutes. If it's missing, the rods aren't doing their job."],
      sense: "Doctors really use this test. One possible cause is too little vitamin A, and that can be cured.",
      because: "Test this person with deep red light, which only the cones can see, and the curve looks like everyone else's. The difference shows up only with light that rods can catch.",
    },
    {
      question: "By day two patches match perfectly: a pure yellow light, and a mixture of red and green light. Now both are dimmed equally until it's almost dark. Do they still look equally bright?",
      right: ["Not in general, because nobody matched them for the rods", "The match made the signals equal in the three kinds of cones. Now you see with your rods, a fourth kind of cell with a curve of its own."],
      wrong: [["Yes, a match stays a match if you dim both sides equally", "That's true as long as you see with your cones. Once the rods join in, the rule breaks down.", "one-eye-one-way"], ["Yes, because the two lights are the same", "They only look the same to three kinds of cones. A prism shows how different they are.", "color-in-the-light"]],
      solution: ["The match made three signals equal, one for each kind of cone.", "Dimming both lights equally keeps them equal for the cones, all the way down.", "But in the dark the rods take over. They catch the pure yellow and the green in the mixture differently, and nothing makes those two signals equal."],
      sense: "That's why the rules for adding colors come with a condition: enough light for the cones, but not so much that it dazzles.",
      because: "Put in numbers: the rods have 15 percent at 580 nm, 64 percent at 540 nm and 0.2 percent at 640 nm. A mixture with some 540 in it can easily look brighter to them.",
    },
  ],
});

const threeSignals = fromCases({
  1: [
    (r) => {
      const [thing, right, a, b, tail] = r.pick([["a lemon", "Red and green light", "Yellow light of 580 nm", "Red, green and blue light", "Red and green cones respond strongly, and blue cones hardly at all. A real lemon does the same to them."], ["a sheet of white paper", "Red, green and blue light", "White light like that of the Sun, with every wavelength", "Red and green light", "All three kinds of cones respond strongly. Real white paper in sunlight does the same to them."], ["a purple plum", "Red and blue light", "Violet light of 420 nm", "Red and green light", "Red and blue cones respond, and green cones only a little. A real plum does the same to them."], ["a blue-green sea", "Green and blue light", "Blue-green light of 495 nm", "Red and blue light", "Green and blue cones respond strongly, and red cones less. Real seawater does the same to them."]] as const);
      return {
        question: `Your phone shows ${thing}. You put a strong magnifier on that part of the screen. What light is coming from it?`,
        right: [right, `A screen has only red, green and blue dots. ${tail}`],
        wrong: [[a, "The dots can't make that light. The screen copies the effect on your eye, not the light itself.", "color-in-the-light"], [b, "That would look like a different color. Go through the three kinds of cones and see which ones would respond.", "one-cone-matched"]],
        solution: ["A screen has only three kinds of dots: red, green and blue.", `To show ${thing}, it has to give your three kinds of cones the same signals as the real thing.`, `${tail.split(". ")[0]}. ${right} does that.`],
        sense: "The light from the screen is different from the light of the real thing, and you can't tell.",
        because: "Look at the screen through a prism and you'll find only three patches of light, whatever picture it shows.",
      };
    },
    (r) => {
      const device = r.pick(["A television", "A phone", "A projector in a classroom", "A video wall in a stadium"]);
      return {
        question: `${device} shows millions of colors with only three kinds of lamps. Why are three enough?`,
        right: ["Most eyes have three kinds of cones, so a color is just three numbers", "Three knobs are enough to set three signals."],
        wrong: [["All the light in nature is made of red, green and blue", "Sunlight has every wavelength in it, with no gaps. The three has to do with our eyes, not with the light.", "color-in-the-light"], ["The rainbow has three main colors, and all the others are mixtures of them", "The rainbow has no steps in it. There's no red or green in pure yellow light.", "all-in-the-rainbow"]],
        solution: ["Whatever light comes in, your eye boils it down to three numbers: how strongly each kind of cone responds.", "So the lamps don't have to copy the light. They only have to copy three numbers.", "To set three numbers you need three knobs, and that means three kinds of lamps."],
        sense: "A television for animals with two kinds of cones would need only two kinds of lamps.",
        because: "People with only two kinds of cones need just two lamps to match any light. So the number of lamps goes with the number of cones.",
      };
    },
    (r) => {
      const [kind, best, far] = r.pick([["green", 530, [460, 610, 620]], ["red", 560, [460, 480, 640]], ["blue", 420, [470, 480, 490]]] as const), other = r.pick(far);
      return {
        question: `A single ${kind} cone reports a weak signal. What does that tell you about the light?`,
        right: ["Not what color it is", `It could be dim light near ${best} nm, or bright light far from it. One signal can't tell you which.`],
        wrong: [[`It's dim ${kind} light`, "It could be. But bright light that this cone catches badly gives exactly the same weak signal.", "one-cone-matched"], [`It's light of about ${other} nm, where this cone responds weakly`, "It could be. But dim light at its best wavelength gives exactly the same signal.", "one-cone-matched"]],
        solution: ["A cone either catches a photon or it doesn't. The wavelength changes only the chance of catching it.", "Afterward the cone doesn't know what it caught. All it does is count.", "So a small count could mean little light, or light that's hard to catch. To know the color, you have to compare the counts of different kinds of cones."],
        sense: "At night you have to get by with one kind of cell, and the world is gray.",
        because: "Take any two wavelengths. You can always adjust the brightness of the second one until this cone catches equally many photons from both.",
      };
    },
  ],
  2: [
    (r) => {
      const [tool, tells] = r.pick([["A prism, which spreads light out by wavelength", "One light stays a single narrow patch of yellow, and the other splits into a red patch and a green one."], ["A deep red filter, which lets through only light beyond 620 nm", "It stops the pure yellow completely, but the red part of the mixture gets through."], ["A narrow filter that lets through only light of 580 nm", "The pure yellow gets through, but the mixture is stopped completely."]] as const);
      return {
        question: "Two yellow patches on a wall look exactly alike. One is pure light of 580 nm, and the other is a mixture of 640 nm and 540 nm. How can you find out which is which?",
        right: [tool, tells],
        wrong: [["Look longer and more closely, until your eye finds the difference", "All three signals are equal for both patches. However long you look, your eye has nothing to find a difference with.", "color-in-the-light"], ["Make both patches twice as bright, so that the difference shows", "All the signals double on both sides and stay equal. Matched lights stay matched.", "amount-for-kind"]],
        solution: ["They look alike because all three kinds of cones give equal signals for both patches.", "So your eye alone can never tell them apart, and making both brighter doesn't help.", `You need something that treats wavelengths differently. ${tells}`],
        sense: "Lights that are different but look the same are called metamers. Screens couldn't work without them.",
        because: "After passing through a tool like that, the lights no longer give your cones equal signals, so you see the difference right away.",
      };
    },
    (r) => {
      const [gone, two] = r.pick([["red", "green and blue"], ["green", "red and blue"], ["blue", "red and green"]] as const), light = r.pick(["a pure yellow light", "the light of a pale blue sky", "sunlight on a leaf"]), who = r.pick(PEOPLE);
      return {
        question: `Three lamps are set so that to most people their mixture looks exactly like ${light}. ${who} has no ${gone} cones. What does ${who} see?`,
        right: ["The two look alike, because the match works for these eyes too", `The match made all three signals equal, so the ${two} ones are equal too.`],
        wrong: [["The two look different, because the match was made for other eyes", `It was made for all three kinds of cones. ${who} has two of them, and their signals are equal.`, "other-eyes-see-more"], [`The mixture has a tint of ${gone}, because ${who} can't see that part`, "Whatever the two look like, they look the same, because both give the same two signals.", "other-eyes-see-more"]],
        solution: ["To most people the lights look alike, so their red, green and blue cones all get equal signals from both.", `${who} has only the ${two} cones, and those two signals are still equal.`, "Equal signals look the same. A missing cone can only take differences away."],
        sense: `It doesn't work the other way around: ${who} finds matches that look wrong to most people.`,
        because: `Suppose ${who} did see a difference. Then the ${two} cones would have to give different signals for the two lights, and nobody else would have seen a match either.`,
      };
    },
    (r) => {
      const shop = r.pick([["a jacket and pants", "in the store"], ["a cushion and a sofa", "under the lamp in the store"], ["wall paint and curtains", "in the evening by lamplight"], ["a hat and gloves", "under the lights of a mall"]] as const);
      return {
        question: `You buy ${shop[0]} that match perfectly ${shop[1]}. In daylight they clearly don't match. How can that be?`,
        right: ["The two dyes absorb different parts of the light", "Under that lamp, what was left happened to give equal signals. A different lamp changes what comes back from each one, and the three signals aren't equal anymore."],
        wrong: [["One of the two changed its color on the way home", "Take them back under the old lamp and they match again.", "color-in-the-light"], ["Daylight is brighter, and you see differences better in bright light", "Even a weak ray of daylight shows it. What matters is which wavelengths are in the light, not how much of it there is.", "amount-for-kind"]],
        solution: ["What reaches your eye is the lamp's light minus whatever the dye absorbs.", "Two dyes can absorb quite different parts, and what's left can still give the same three signals. That's a lucky match, and it works only for this one lamp.", "Daylight has its wavelengths in different proportions. So now what's left is different, and so are the three signals."],
        sense: "That's why people carry clothes over to the store window before they buy them.",
        because: "If the two dyes absorbed exactly the same wavelengths, they'd match under every lamp. They don't, so the light coming from them must be different.",
      };
    },
    (r) => {
      const [thing, on] = r.pick([["A red ball", "on a green lawn"], ["A ripe red cherry", "among green leaves"], ["A red toy", "on green grass"]] as const);
      return {
        question: `${thing} is lying ${on}. Dogs have two kinds of cones, one best near 430 nm and one near 555 nm. Why does a dog have trouble finding it by its color?`,
        right: ["One kind of cone catches both the red and the green light", "So there's nothing to compare. Red and green can give this kind the same signal, and the other kind responds to neither."],
        wrong: [["A dog can't see red light at all, so the thing is invisible", "Its cones near 555 nm do catch red, just weakly. The dog sees something there, but in the same color as the green around it.", "other-eyes-see-more"], ["A dog has worse eyes and sees everything in gray", "It can tell blue from yellow very well, because its two kinds of cones respond to them differently.", "other-eyes-see-more"]],
        solution: ["To tell two colors apart, an eye has to compare at least two kinds of cones.", "Beyond about 530 nm only one of the dog's two kinds responds.", "So to the dog, red and green differ only in strength, which means lighter or darker. If the strength is the same, they look the same."],
        sense: "A blue ball on the lawn is easy for a dog to find, and that's why dog toys are often blue.",
        because: "People without red or green cones have the same problem: red and green things of the same brightness can look alike to them, too.",
      };
    },
  ],
  3: [
    (r) => {
      const [animal, fourth] = r.pick([["Many birds", "ultraviolet"], ["Goldfish", "ultraviolet"], ["Pigeons", "ultraviolet or violet"]] as const);
      return {
        question: `${animal} have four kinds of cones, one of them for ${fourth} light. What would our color television look like to them?`,
        right: ["Many things on it would have the wrong color", "The screen is made to copy the signals of our three kinds of cones. It doesn't copy the fourth, and their other cones have different curves from ours."],
        wrong: [["Just like the real world, because a good picture is good for everyone", "The screen doesn't copy the light. It copies the effect on three kinds of human cones.", "color-in-the-light"], ["Like the real world, but a little paler", "It's not just paler. Things that differ only in the fourth signal look alike on the screen, and other colors are way off.", "other-eyes-see-more"]],
        solution: ["Our screens set three lamps so that three kinds of human cones get the right signals.", "An eye with four kinds of cones takes four numbers from the light, and three lamps can set only three of them.", "The fourth number comes out by chance. So to these animals, a flower or a leaf on the screen looks different from a real one."],
        sense: "A television for them would need four kinds of lamps.",
        because: "Turn it around: a screen with two lamps would be fine for a person with two kinds of cones, but it would look wrong to you.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} has all three kinds of cones, but the red pigment does best at 550 nm, not at 560. Most people have matched a pure yellow with a mixture of red and green. Does this match work for ${who}?`,
        right: ["No, because these red cones respond differently to the lights", "Their curve is different, so they catch the red lamp, the green lamp and the pure yellow in different proportions. The two won't look the same."],
        wrong: [["Yes, because different cones never let anyone see more differences", "That's true when a cone is missing. Here none is missing. One has a different curve, and it can disagree with a match that others made.", "other-eyes-see-more"], ["Yes, because the two lights are the same yellow", "They're different lights. They look the same only to eyes with certain curves.", "color-in-the-light"]],
        solution: ["The match was set so that the three usual curves give equal signals for both lights.", `Two of the three kinds of cones that ${who} has are the usual ones, so those two signals are equal.`, "The curve of the third kind is shifted by 10 nm. It catches the deep red worse than usual, so it gets different signals from the two lights.", `${who} would ask for more red in the mixture.`],
        sense: "This is how doctors find eyes like these: they let people mix red and green themselves until it matches a yellow.",
        because: `If the red cones were missing altogether, they couldn't disagree. But they're there, and they report something different from what the usual ones would.`,
      };
    },
    {
      question: "Two lights look clearly different to most people. To someone without red cones they look exactly alike. In which signals do the two lights differ?",
      right: ["Only in the signal of the red cones", "For that person the green and blue signals must be equal, so the red one is the only one left to differ."],
      wrong: [["In all three, or they wouldn't look so different", "If the green or the blue signal differed, the person without red cones would see it too.", "other-eyes-see-more"], ["In the red and the green signal, because those two curves are close together", "Close together isn't the same. This person's green cones are fine, so they'd notice a different green signal.", "other-eyes-see-more"]],
      solution: ["To the person without red cones the lights look alike. So the green and the blue signals are the same for both.", "To most people they look different. So at least one of the three signals has to differ.", "The only one left is the red one."],
      sense: "Pairs like this revealed the true curves of the pigments long before anyone could measure a single cone.",
      because: "Suppose the green signals differed. Then the person without red cones, whose green cones work fine, would notice. So they can't differ.",
    },
    {
      question: "The sensor in a camera has millions of identical cells that all respond to light in the same way. How can it take color pictures?",
      right: ["Tiny color filters sit over the cells, and neighbors are compared", "One kind of cell is color blind. Red, green and blue filters turn it into three kinds."],
      wrong: [["Each cell measures the wavelength of the light that falls on it", "A cell only counts what it catches. Like a single cone, it can't know what color it was.", "one-cone-matched"], ["The camera's computer works out the colors from light and dark", "You can't get from one signal back to a color. A red thing and a blue thing can give the same gray.", "one-cone-matched"]],
      solution: ["A cell counts the photons it catches, and from one count nobody can tell what color they were.", "To know a color, you have to compare at least three counts with different curves.", "So small filters go over the cells, some letting red through, some green and some blue. Each group of cells then works like the three kinds of cones in an eye."],
      sense: "Half of the filters are green, because our eyes see fine detail best in green light.",
      because: "Take the filters away and the same sensor takes black and white pictures. Cameras like that exist, and they need less light.",
    },
    {
      question: "Is there a pure light that makes only the green cones respond, and no others?",
      right: ["No, wherever they respond, the red or the blue ones do too", "The curves overlap. At 530 nm, where the green cones are at their best, the red cones still have 84 percent."],
      wrong: [["Yes, light of 530 nm, where the green cones are at their best", "They're at their best there, but the red cones catch it almost as well.", "one-cone-matched"], ["Yes, any green light, because that's what green cones are for", "The names are misleading. They tell you roughly where a cone is strong, not that it's alone there.", "color-in-the-light"]],
      solution: ["Look at the three curves. The green one is between the blue and the red one, and it overlaps both.", "At 530 nm the green cones have 100 percent and the red ones 84. Farther down, at 480 nm, the blue ones join in.", "So no light can excite the green cones alone, and no light can ever give your brain that pattern of signals."],
      sense: "You can get close by staring at a purple patch until your red and blue cones are tired. Then look at something green, and it looks greener than any real light.",
      because: "If there were such a light, it would be outside the curve of pure lights on the color map, and all real lights are inside.",
    },
  ],
});

const LAMP_NAMES = ["red", "green", "blue"] as const;
const parts = (n: number) => many(n, "part");
/** "3 parts of red, 1 part of green and 2 parts of blue", without the zeros. */
const listed = (light: readonly number[]) => { const all = light.map((n, i) => (n ? `${parts(n)} of ${LAMP_NAMES[i]}` : "")).filter(Boolean); return all.length > 1 ? `${all.slice(0, -1).join(", ")} and ${all.at(-1)}` : all[0]; };
/** "3 + 2 x", without zeros. */
const line = (plain: number, times: number) => [plain ? num(plain) : "", times ? `${times === 1 ? "" : `${num(times)} `}x` : ""].filter(Boolean).join(" + ");
const total = (light: readonly number[]) => light.reduce((a, b) => a + b, 0);
/** Counts the share lamp by lamp, one small packet of light at a time. */
const counting = (lights: [light: readonly number[], times: number][], which: number) => {
  let all = 0, mine = 0;
  for (const [light, times] of lights) for (let lamp = 0; lamp < 3; lamp++) for (let i = 0; i < Math.round(light[lamp] * times * 100); i++) { all++; if (lamp === which) mine++; }
  return (100 * mine) / all;
};

const colorSums = (r: Parameters<Idea["make"]>[0], level: number): Made | null => {
  const some = (low: number, high: number) => [r.int(low, high), r.int(low, high), r.int(low, high)] as const;
  const stage = r.pick(["On a stage", "In a theater", "In a shop window", "In a laboratory", "At a concert", "In a museum"]);
  if (level === 1) {
    const light = some(0, 9), which = r.int(0, 2), name = LAMP_NAMES[which], sum = total(light), mine = light[which], share = (100 * mine) / sum, rest = sum - mine;
    if (sum < 4 || !mine || !rest || light.filter(Boolean).length < 2) return null;
    return {
      question: `${stage} a light is mixed from ${listed(light)}. What percent of it is ${name}?`,
      right: { value: share, why: `There are ${parts(sum)} altogether, and ${num(mine)} of them ${mine === 1 ? "is" : "are"} ${name}: ${mine} / ${sum} = ${num(share / 100)}.` },
      wrong: [
        { value: (100 * mine) / rest, why: `You compared ${name} with the other lamps. A share is part of the whole, and the whole includes the ${name} itself.`, mistake: "stopped-early", work: [`${mine} / ${rest} = ${num(mine / rest)}`] },
        { value: 100 / light.filter(Boolean).length, why: "You gave every lamp the same share, but they aren't all turned up equally.", mistake: "equal-weights", work: [`100 / ${light.filter(Boolean).length} = ${num(100 / light.filter(Boolean).length)}`] },
        { value: mine, why: `${mine} is the number of parts. The question asks for a percentage of the whole.`, mistake: "stopped-early", work: [`${parts(mine)} of ${name}`] },
      ],
      typed: { unit: "%", hint: "Add up all the parts first. What share of them does this color have?" },
      solution: [`Add up all the parts: ${light.filter(Boolean).join(" + ")} = ${sum}.`, `${capital(name)} has ${mine} of them, so its share is ${mine} / ${sum} = ${num(share / 100)}, or ${num(share)}%.`],
      sense: "The shares of all the lamps add up to 100 percent. That's why two shares are enough to place a color on the map.",
      proof: () => counting([[light, 1]], which),
    };
  }
  const which = r.int(0, 2), name = LAMP_NAMES[which];
  if (level === 2) {
    const a = some(0, 6), b = some(0, 6), sum = a.map((n, i) => n + b[i]), all = total(sum), share = (100 * sum[which]) / all, [pa, pb] = [a, b].map((l) => (100 * l[which]) / total(l));
    if (total(a) < 2 || total(b) < 2 || total(a) === total(b) || !sum[which] || share > 90 || Math.abs(pa - pb) < 15) return null;
    return {
      question: `${stage} one lamp sends ${listed(a)}. A second lamp sends ${listed(b)}. Both shine on the same spot. What percent of the light there is ${name}?`,
      right: { value: share, why: `Adding lamp by lamp gives ${listed(sum)}, which is ${all} parts. ${capital(name)} has ${sum[which]} of the ${all}, so ${num(share)}%.` },
      wrong: [
        { value: (pa + pb) / 2, why: `You took the middle between ${num(pa)}% and ${num(pb)}%. But the two lamps don't bring the same amount: one sends ${total(a)} parts and the other ${total(b)}.`, mistake: "equal-weights", work: [`(${num(pa, 4)} + ${num(pb, 4)}) / 2 = ${num((pa + pb) / 2)}`] },
        ...(pa > 0 ? [{ value: pa, why: "That's the share in the first lamp alone, but the second one shines on the spot too.", mistake: "stopped-early", work: [`${a[which]} / ${total(a)} = ${num(pa / 100)}`] }] : []),
        ...(pb > 0 ? [{ value: pb, why: "That's the share in the second lamp alone, but the first one shines on the spot too.", mistake: "stopped-early", work: [`${b[which]} / ${total(b)} = ${num(pb / 100)}`] }] : []),
        { value: sum[which], why: `That's how many parts of ${name} there are. The question asks for a percentage of the whole.`, mistake: "stopped-early", work: [`${a[which]} + ${b[which]} = ${sum[which]}`] },
      ],
      typed: { unit: "%", hint: "Colors add part by part. Add the reds, the greens and the blues, and divide only at the end." },
      solution: [`Add lamp by lamp: red ${a[0]} + ${b[0]} = ${sum[0]}, green ${a[1]} + ${b[1]} = ${sum[1]}, blue ${a[2]} + ${b[2]} = ${sum[2]}.`, `That makes ${all} parts altogether.`, `${capital(name)}: ${sum[which]} / ${all} = ${num(share / 100)}, so ${num(share)}%.`],
      sense: `By themselves the two lamps have ${num(pa)}% and ${num(pb)}%. The mixture is in between, closer to the one that brings more light.`,
      proof: () => counting([[a, 1], [b, 1]], which),
    };
  }
  if (r.chance(0.5)) {
    // How much of the second light brings a share to a wanted value?
    const tries = Array.from({ length: 40 }, () => { const a = some(0, 8), b = some(0, 5), x = r.pick([2, 3, 4, 5, 6, 1.5, 2.5]), sum = a.map((n, i) => n + x * b[i]); return { a, b, x, sum, share: (100 * sum[which]) / total(sum), pa: (100 * a[which]) / total(a), pb: (100 * b[which]) / total(b) }; });
    const good = tries.find((t) => total(t.a) > 2 && total(t.b) > 1 && Number.isInteger(t.share) && Math.abs(t.pa - t.pb) >= 20 && t.share >= 5 && t.share <= 95 && total(t.a) !== total(t.b));
    if (!good) return null;
    const { a, b, x, sum, share, pa, pb } = good;
    const middle = (share - pa) / (pb - pa);
    // The x on the side where there are more of them, and the plain numbers on the other.
    const part = share / 100, [xs, plain] = [[b[which], part * total(b)], [part * total(a), a[which]]].map((two) => (b[which] > part * total(b) ? two : two.toReversed()).map((n) => round(n, 8)));
    const without = (two: number[], letter: string) => two.filter((n, i) => !i || n).map((n) => `${letter && n === 1 ? "" : num(n)}${letter && n === 1 ? "x" : letter}`).join(" − "), often = round(xs[0] - xs[1], 8);
    return {
      question: `${stage} a light has ${listed(a)}. Each turn of a knob adds ${listed(b)}. How many turns does it take to make ${name} ${num(share)}% of the whole?`,
      right: { value: x, why: `After x turns ${name} has ${line(a[which], b[which])} of ${line(total(a), total(b))} parts. That's ${num(share / 100)} of the whole when x = ${num(x)}.` },
      wrong: [
        { value: middle, why: `You let the percentage go evenly from ${num(pa)} to ${num(pb)}. But each turn brings ${total(b)} parts and there are already ${total(a)}, so the two don't count the same.`, mistake: "equal-weights", work: [`(${num(share)} − ${num(pa, 4)}) / (${num(pb, 4)} − ${num(pa, 4)}) = ${num(middle)}`] },
        ...(b[which] ? [{ value: ((share / 100) * total(a) - a[which]) / b[which], why: `You kept the whole at ${total(a)} parts, but every turn makes the whole bigger too.`, mistake: "stopped-early", work: [`${num(share / 100)} × ${total(a)} = ${num((share / 100) * total(a))}`, `${a[which] ? `(${num((share / 100) * total(a))} − ${a[which]})` : num((share / 100) * total(a))} / ${b[which]} = ${num(((share / 100) * total(a) - a[which]) / b[which])}`] }] : []),
        { value: sum[which], why: `That's how many parts of ${name} there are in the end. The question asks for the turns.`, mistake: "stopped-early", work: [`${num(sum[which])} of ${num(total(sum))} parts`] },
      ].filter((w) => w.value > 0.05),
      typed: { unit: "turns", hint: "Call the number of turns x. After x turns, how many parts of this color are there, and how many parts altogether?" },
      solution: [`Call the number of turns x. Then ${name} has ${line(a[which], b[which])} parts, and the whole has ${line(total(a), total(b))} parts.`, `We want ${line(a[which], b[which])} = ${num(share / 100)} × (${line(total(a), total(b))}) = ${line((share / 100) * total(a), (share / 100) * total(b))}.`, `Collect the x terms on one side and the plain numbers on the other: ${without(xs, " x")} = ${without(plain, "")}.${often === 1 ? "" : ` That's ${num(often)} x = ${num(round(plain[0] - plain[1], 8))}.`} So x = ${num(x)}.`, `Check: ${num(sum[which])} of ${num(total(sum))} parts is ${num(share)}%.`],
      sense: `Without the knob it's ${num(pa)}%, and the knob alone would give ${num(pb)}%. The ${num(share)}% we want is in between.`,
      proof: () => solve((t) => { let mine = a[which], all = total(a); const dt = t / 500; for (let i = 0; i < 500; i++) { mine += b[which] * dt; all += total(b) * dt; } return (100 * mine) / all - share; }, 0, 50),
    };
  }
  // The rule of the balance point on the map.
  const x1 = r.pick([0.1, 0.15, 0.2, 0.25, 0.3]), x2 = round(x1 + r.pick([0.2, 0.25, 0.3, 0.35, 0.4]), 3), [m1, m2] = r.pick([[1, 3], [3, 1], [1, 4], [4, 1], [2, 3], [3, 2], [2, 8], [6, 2], [5, 1], [1, 5], [9, 3], [2, 6]] as const), at = (m1 * x1 + m2 * x2) / (m1 + m2), swap = (m2 * x1 + m1 * x2) / (m1 + m2);
  return {
    question: `On the color map, x is the share of the first map lamp. One light is at x = ${x1} and has ${parts(m1)} altogether, and a second light is at x = ${x2} and has ${parts(m2)}. Both shine on the same spot. At what x is the mixture?`,
    right: { value: at, why: `The first light brings ${m1} × ${x1} = ${num(m1 * x1)} of that lamp and the second ${m2} × ${x2} = ${num(m2 * x2)}. Together that's ${num(m1 * x1 + m2 * x2)} of ${m1 + m2} parts, or ${num(at)}.` },
    wrong: [
      { value: (x1 + x2) / 2, why: "That's the middle of the line. The mixture is closer to the stronger light.", mistake: "equal-weights", work: [`(${x1} + ${x2}) / 2 = ${num((x1 + x2) / 2)}`] },
      { value: swap, why: "You gave each light the weight of the other. The mixture has to be closer to the stronger one.", mistake: "other-lamp", work: [`(${m2} × ${x1} + ${m1} × ${x2}) / ${m1 + m2} = ${num(swap)}`] },
      { value: m1 * x1 + m2 * x2, why: "That's how many parts of that lamp there are. To get the share, divide by all the parts.", mistake: "stopped-early", work: [`${num(m1 * x1)} + ${num(m2 * x2)} = ${num(m1 * x1 + m2 * x2)}`] },
    ],
    typed: { unit: "", hint: "Turn the shares back into parts, add them, and divide by all the parts." },
    solution: [`Multiply each share by the parts of its light to get the parts of the first map lamp: ${x1} × ${m1} = ${num(m1 * x1)} and ${x2} × ${m2} = ${num(m2 * x2)}.`, `Together that's ${num(m1 * x1 + m2 * x2)}, out of ${m1} + ${m2} = ${m1 + m2} parts.`, `The share is ${num(m1 * x1 + m2 * x2)} / ${m1 + m2} = ${num(at)}.`],
    sense: `It's between ${x1} and ${x2}, closer to the ${m1 > m2 ? "first" : "second"} light, which is the stronger one. Two weights on a rod balance at the same point.`,
    // Another way: look for the point on the line where the pulls of the two weights cancel.
    proof: () => solve((p) => m1 * (p - x1) - m2 * (x2 - p), 0, 1),
  };
};

/** "4 R + 5 G − 1 B", with the letters of the lamps. */
const recipe = (all: [amount: number, letter: string][]) => all.filter(([n]) => n !== 0).map(([n, letter], i) => `${i ? (n < 0 ? "− " : "+ ") : n < 0 ? "−" : ""}${Math.abs(n) === 1 ? "" : `${num(Math.abs(n))} `}${letter}`).join(" ");
/** What each lamp does to the red, green and blue cones, made up but realistic. Used to test a new recipe with the eye and not with letters. */
const CONES: Record<string, readonly number[]> = { R: [5, 1, 0], G: [4, 7, 1], B: [1, 2, 9] };
const COLOR: Record<string, string> = { R: "red", G: "green", B: "blue" };
/** Old lamp, what the new one brings along, and the names of the new one. */
const NEW_LAMPS = [["R", "G", "O", "an orange lamp, O,"], ["R", "B", "P", "a pink lamp, P,"], ["B", "G", "T", "a turquoise lamp, T,"], ["G", "R", "L", "a lime-green lamp, L,"], ["B", "R", "V", "a violet lamp, V,"], ["G", "B", "M", "a mint-green lamp, M,"]] as const;

const changeLamps = (r: Parameters<Idea["make"]>[0], level: number): Made | null => {
  const [old, side, plainName, plainLamp] = r.pick(NEW_LAMPS), other = ["R", "G", "B"].find((l) => l !== old && l !== side)!, who = r.pick(PEOPLE);
  const f = r.pick([0.5, 0.25, 0.2, 0.4, 0.3, 0.75]), a = r.int(2, 8), b = r.int(1, 9), c = r.int(1, 6);
  /** Finds how much of one lamp is needed so that all three kinds of cone get what the old recipe gave them. */
  const tested = (want: Record<string, number>, lamps: Record<string, readonly number[]>, asked: string) => {
    const goal = [0, 1, 2].map((i) => Object.entries(want).reduce((sum, [l, n]) => sum + n * CONES[l][i], 0)), names = Object.keys(lamps);
    const det = (m: number[][]) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
    const rows = (swap: string) => names.map((l) => [0, 1, 2].map((i) => (l === swap ? goal[i] : lamps[l][i])));
    return det(rows(asked)) / det(rows(""));
  };
  if (level < 3) {
    const [fresh, lamp] = [plainName, plainLamp], need = b - a * f, light: [number, string][] = [[a, old], [b, side], [c, other]], letters = light.toSorted((p, q) => "RGB".indexOf(p[1]) - "RGB".indexOf(q[1]));
    if (level === 1 ? need < 0.5 : Math.abs(need) < 0.5) return null;
    if (level === 2 && r.chance(need > 0 ? 0.4 : 0)) return null;
    const given = level === 1 ? `${old} = ${recipe([[1, fresh], [-f, side]])}` : `${fresh} = ${recipe([[1, old], [f, side]])}`;
    const lampsNow = { [fresh]: CONES[old].map((n, i) => n + f * CONES[side][i]), [side]: CONES[side], [other]: CONES[other] };
    return {
      question: `With red, green and blue lamps a color is ${recipe(letters)}. ${who} has ${lamp} in place of the ${COLOR[old]} one. ${level === 1 ? `We already know that ${given}.` : `One match shows that ${given}.`} How much ${COLOR[side]} does ${who} need for the same color?${need < 0 || level === 2 ? " Use a minus if it has to shine on the other side." : ""}`,
      right: { value: need, why: `${recipe([[a, old]])} becomes ${recipe([[a, fresh], [-a * f, side]])}. Together with the ${recipe([[b, side]])} from before, that leaves ${num(need)}.` },
      wrong: [
        { value: b, why: `You only wrote ${fresh} in place of ${old}. But the new lamp brings ${COLOR[side]} along, ${num(f)} for every part, and you have to take that off.`, mistake: "changed-the-name-only", work: [`${recipe([[a, fresh], [b, side], [c, other]])}`] },
        { value: b + a * f, why: `The new lamp already brings some ${COLOR[side]} along, so you have to take that away, not add it.`, mistake: "sign-slip", work: [level === 1 ? `${a} × ${num(f)} = ${num(a * f)}` : `${old} = ${recipe([[1, fresh], [f, side]])}`, `${b} + ${num(a * f)} = ${num(b + a * f)}`] },
        { value: b - f, why: `You took off the ${COLOR[side]} from one part of ${fresh}, but there are ${a} parts of it.`, mistake: "stopped-early", work: [`${b} − ${num(f)} = ${num(b - f)}`] },
        { value: a, why: `That's how much of the new lamp ${who} needs. The question asks for ${COLOR[side]}.`, mistake: "other-lamp", work: [`${recipe([[a, fresh]])}`] },
      ],
      typed: { unit: "parts", hint: level === 1 ? `Put ${recipe([[1, fresh], [-f, side]])} in for every ${old} in the recipe. Then collect the ${COLOR[side]}.` : `First turn the match around: what is ${old} in terms of the new lamps?` },
      solution: [
        ...(level === 1 ? [] : [`Solve the match for the old lamp: ${given}, so ${old} = ${recipe([[1, fresh], [-f, side]])}.`]),
        `Replace every ${old} in the recipe: ${recipe([[a, old]])} becomes ${recipe([[a, fresh], [-a * f, side]])}.`,
        `Add the rest: ${recipe([[a, fresh], [-a * f, side]])} ${recipe([[1, "x"], [b, side], [c, other]]).slice(2)}.`,
        `Collect the ${COLOR[side]}: ${b} − ${num(a * f)} = ${num(need)}. So the new recipe is ${recipe([[a, fresh], [need, side], [c, other]])}.`,
      ],
      sense: need < 0 ? `It's below zero because the ${a} parts of ${fresh} bring too much ${COLOR[side]} along. So the ${COLOR[side]} lamp has to shine on the other side, on the light you're matching.` : `The new lamp brings ${COLOR[side]} along, so ${who} needs less than the old ${b}.`,
      proof: () => tested({ [old]: a, [side]: b, [other]: c }, lampsNow, side),
    };
  }
  if (r.chance(0.5)) {
    // Two lamps are exchanged at once. Both bring some of the third along.
    const g = r.pick([0.5, 0.25, 0.2, 0.4, 0.75]), h = r.pick([0.5, 0.25, 0.2, 0.4, 0.75]), [x, y, z] = [r.int(1, 8), r.int(1, 9), r.int(1, 8)], need = y - x * g - z * h;
    if (Math.abs(need) < 0.4) return null;
    return {
      question: `With red, green and blue lamps a color is ${recipe([[x, "R"], [y, "G"], [z, "B"]])}. ${who} has an orange lamp O in place of the red one and a turquoise lamp T in place of the blue one. Two matches show that O = ${recipe([[1, "R"], [g, "G"]])} and T = ${recipe([[1, "B"], [h, "G"]])}. How much green does ${who} need? Use a minus if it has to shine on the other side.`,
      right: { value: need, why: `R = ${recipe([[1, "O"], [-g, "G"]])} and B = ${recipe([[1, "T"], [-h, "G"]])}. So we take ${num(x * g)} and ${num(z * h)} of green off the ${y}, which leaves ${num(need)}.` },
      wrong: [
        { value: y - x * g, why: "That's right for the orange lamp, but the turquoise one brings green along too.", mistake: "stopped-early", work: [`${y} − ${num(x * g)} = ${num(y - x * g)}`] },
        { value: y + x * g + z * h, why: "The new lamps already bring some green along, so you have to take that away, not add it.", mistake: "sign-slip", work: [`${y} + ${num(x * g)} + ${num(z * h)} = ${num(y + x * g + z * h)}`] },
        { value: y, why: "You only swapped the letters, but both new lamps bring green along.", mistake: "changed-the-name-only", work: [recipe([[x, "O"], [y, "G"], [z, "T"]])] },
        { value: y - g - h, why: `You took the green off once for each lamp. But the recipe uses ${parts(x)} of O and ${parts(z)} of T.`, mistake: "stopped-early", work: [`${y} − ${num(g)} − ${num(h)} = ${num(y - g - h)}`] },
      ],
      typed: { unit: "parts", hint: "Turn both matches around. Then put them into the recipe one after the other and collect the green." },
      solution: [`Solve the matches for the old lamps: R = ${recipe([[1, "O"], [-g, "G"]])} and B = ${recipe([[1, "T"], [-h, "G"]])}.`, `${recipe([[x, "R"]])} becomes ${recipe([[x, "O"], [-x * g, "G"]])}, and ${recipe([[z, "B"]])} becomes ${recipe([[z, "T"], [-z * h, "G"]])}.`, `Collect the green: ${y} − ${num(x * g)} − ${num(z * h)} = ${num(need)}.`, `The new recipe is ${recipe([[x, "O"], [need, "G"], [z, "T"]])}.`],
      sense: `The color hasn't changed, only the lamps. ${need < 0 ? "The two new lamps bring along more green than the color needs, so some green has to go on the other side." : "The two new lamps already bring some of the green along."}`,
      proof: () => tested({ R: x, G: y, B: z }, { O: CONES.R.map((n, i) => n + g * CONES.G[i]), G: CONES.G, T: CONES.B.map((n, i) => n + h * CONES.G[i]) }, "G"),
    };
  }
  // The new lamp was matched with two parts of the old one, or with a minus in it.
  const [k, m] = r.pick([[2, 1], [2, 0.5], [2, -0.5], [2, -1], [4, 1], [4, 2], [4, -1], [0.5, 0.25], [0.5, -0.25]] as const), [fresh, lamp] = m < 0 ? ["S", `a purer ${COLOR[old]} lamp, S,`] : [plainName, plainLamp], x = r.int(1, 6) * 2, y = r.int(1, 9), z = r.int(1, 5), need = y - (x / k) * m, wantNew = r.chance(0.4), amount = x / k;
  if (Math.abs(need) < 0.4) return null;
  const match = `${fresh} = ${recipe([[k, old], [m, side]])}`, free = `${old} = ${recipe([[1 / k, fresh], [-m / k, side]])}`;
  return {
    question: `With red, green and blue lamps a color is ${recipe(([[x, old], [y, side], [z, other]] as [number, string][]).toSorted((p, q) => "RGB".indexOf(p[1]) - "RGB".indexOf(q[1])))}. ${who} has ${lamp} in place of the ${COLOR[old]} one. One part of it matches like this: ${match}. How much ${wantNew ? `of the new lamp ${fresh}` : COLOR[side]} does ${who} need for the same color?${wantNew ? "" : " Use a minus if it has to shine on the other side."}`,
    right: wantNew ? { value: amount, why: `One part of ${fresh} is worth ${num(k)} of ${old}. The color needs ${x} of ${old}, so ${x} / ${num(k)} = ${num(amount)} of ${fresh}.` } : { value: need, why: `From the match, ${free}. So ${recipe([[x, old]])} becomes ${recipe([[amount, fresh], [-amount * m, side]])}, and with the ${recipe([[y, side]])} from before that makes ${num(need)}.` },
    wrong: wantNew
      ? [
        { value: x, why: `You only wrote ${fresh} in place of ${old}. But one part of ${fresh} is worth ${num(k)} of ${old}.`, mistake: "changed-the-name-only", work: [recipe([[x, fresh]])] },
        { value: x * k, why: `You multiplied by ${num(k)}. ${k > 1 ? "But the new lamp is the stronger one, so it takes fewer parts of it" : "But the new lamp is the weaker one, so it takes more parts of it"}.`, mistake: "sign-slip", work: [`${x} × ${num(k)} = ${num(x * k)}`] },
        { value: need, why: `That's how much ${COLOR[side]} it takes. The question asks for the new lamp.`, mistake: "other-lamp", work: [`${num(need)} ${side}`] },
      ].filter((w) => w.value !== 0)
      : [
        { value: y - x * m, why: `You took off ${recipe([[m, side]])} for every part of ${old}. But one part of ${fresh} is worth ${num(k)} of ${old}, so ${x} of ${old} take ${k > 1 ? "only " : ""}${num(amount)} of ${fresh}.`, mistake: "stopped-early", work: [`${y} − ${x} × ${m < 0 ? `(${num(m)})` : num(m)} = ${num(y - x * m)}`] },
        { value: y + amount * m, why: `You have to take away what the new lamp brings along. ${m < 0 ? "Here that's a negative amount, and taking it away means adding." : ""}`.trim(), mistake: "sign-slip", work: [`${y} ${m < 0 ? "−" : "+"} ${num(Math.abs(amount * m))} = ${num(y + amount * m)}`] },
        { value: y, why: `You only swapped lamp ${old} for ${fresh} and left the ${COLOR[side]} as it was.`, mistake: "changed-the-name-only", work: [`${y} ${side} as before`] },
      ],
    typed: { unit: "parts", hint: `Solve the match for ${old}. Then put that into the recipe.` },
    solution: [`Solve the match for the old lamp. ${match}, so ${recipe([[k, old]])} = ${recipe([[1, fresh], [-m, side]])}, and ${free}.`, `The recipe has ${x} parts of ${old}: ${recipe([[x, old]])} = ${recipe([[amount, fresh], [-amount * m, side]])}.`, wantNew ? `So the amount of ${fresh} is ${num(amount)}.` : `Collect the ${COLOR[side]}: ${y} ${amount * m < 0 ? "+" : "−"} ${num(Math.abs(amount * m))} = ${num(need)}.`, `The new recipe is ${recipe([[amount, fresh], [need, side], [z, other]])}.`],
    sense: "The color itself hasn't changed. It's like an arrow that stays put while you turn the axes: only its numbers are new.",
    proof: () => tested({ [old]: x, [side]: y, [other]: z }, { [fresh]: CONES[old].map((n, i) => k * n + m * CONES[side][i]), [side]: CONES[side], [other]: CONES[other] }, wantNew ? fresh : side),
  };
};

/** Turns both knobs a little again and again, always toward the smaller miss, as one does at a real color match. Works for knobs that may go below zero. */
const byHand = (lamps: readonly (readonly number[])[], goal: readonly number[]) => {
  const knobs = lamps.map(() => 0), miss = () => goal.map((g, i) => g - lamps.reduce((sum, l, j) => sum + l[i] * knobs[j], 0));
  for (let step = 0; step < 6000 && miss().some((n) => Math.abs(n) > 1e-6); step++) lamps.forEach((l, j) => { const m = miss(); knobs[j] += l.reduce((sum, n, i) => sum + n * m[i], 0) / l.reduce((sum, n) => sum + n * n, 0); });
  return knobs;
};

const solveMatch = (r: Parameters<Idea["make"]>[0], level: number): Made | null => {
  // A red lamp speaks mostly to the red cones. A green one gives the green cones at least as much as the red ones.
  const red = r.pick([[2, 1], [3, 1], [4, 1], [5, 1], [4, 2], [5, 2]] as const), green = r.pick([[1, 2], [1, 3], [2, 2], [2, 3], [2, 4], [2, 5], [2, 6], [3, 3], [3, 4], [3, 5], [3, 6], [4, 4], [4, 5], [4, 6]] as const), det = red[0] * green[1] - green[0] * red[1];
  if (det < 3) return null;
  const says = `One turn of a red lamp's knob gives your red cones ${many(red[0], "unit")} of signal and your green cones ${red[1]}. One turn of a green lamp's knob gives the red cones ${many(green[0], "unit")} and the green cones ${green[1]}.`;
  if (level === 1) {
    const a = r.int(1, 6), b = r.int(1, 6), which = r.int(0, 1), kind = which ? "green" : "red", sum = a * red[which] + b * green[which], back = r.chance(0.4);
    if (back) return {
      question: `${says} You set the red lamp to ${many(a, "turn")}. The ${kind} cones should get ${sum} units in all. How many turns of the green lamp does it take?`,
      right: { value: b, why: `The red lamp gives the ${kind} cones ${a} × ${red[which]} = ${many(a * red[which], "unit")}. That leaves ${sum} − ${a * red[which]} = ${b * green[which]}, and each turn of green gives ${green[which]}.` },
      wrong: [
        { value: b * green[which], why: "That's how many units are missing. The question asks for turns.", mistake: "stopped-early", work: [`${sum} − ${a * red[which]} = ${b * green[which]}`] },
        { value: sum / green[which], why: "You left out what the red lamp already gives.", mistake: "one-cone-matched", work: [`${sum} / ${green[which]} = ${num(sum / green[which])}`] },
        { value: (sum - a * red[which]) / green[1 - which], why: `You used the signal of the other kind of cone. For the ${kind} cones one turn of green gives ${green[which]}.`, mistake: "other-lamp", work: [`${b * green[which]} / ${green[1 - which]} = ${num((b * green[which]) / green[1 - which])}`] },
      ],
      typed: { unit: "turns", hint: `How much do the ${kind} cones get from the red lamp, and how much is still missing?` },
      solution: [`Look only at the ${kind} cones. From the red lamp they get ${a} × ${red[which]} = ${many(a * red[which], "unit")}.`, `They should get ${sum}, so the green lamp has to give ${sum} − ${a * red[which]} = ${b * green[which]}.`, `One turn of it gives them ${many(green[which], "unit")}, so it takes ${b * green[which]} / ${green[which]} = ${many(b, "turn")}.`],
      sense: "This takes care of one kind of cone. For a real match, the other kinds have to fit as well.",
      proof: () => { let turns = 0; while (a * red[which] + turns * green[which] < sum - 1e-9) turns += 0.5; return turns; },
    };
    return {
      question: `${says} You set the red lamp to ${many(a, "turn")} and the green lamp to ${many(b, "turn")}. How many units of signal do the ${kind} cones get?`,
      right: { value: sum, why: `${a} × ${red[which]} from the red lamp and ${b} × ${green[which]} from the green one: ${a * red[which]} + ${b * green[which]} = ${sum}.` },
      wrong: [
        { value: which ? b * green[1] : a * red[0], why: `You counted only the ${kind} lamp. But the ${kind} cones catch some light from both lamps, because the curves of the cones overlap.`, mistake: "color-in-the-light", work: [which ? `${b} × ${green[1]} = ${b * green[1]}` : `${a} × ${red[0]} = ${a * red[0]}`] },
        { value: a * red[1 - which] + b * green[1 - which], why: `That's the signal of the ${which ? "red" : "green"} cones.`, mistake: "other-lamp", work: [`${a} × ${red[1 - which]} + ${b} × ${green[1 - which]} = ${a * red[1 - which] + b * green[1 - which]}`] },
        { value: red[which] + green[which], why: "That's for just one turn of each lamp.", mistake: "stopped-early", work: [`${red[which]} + ${green[which]} = ${red[which] + green[which]}`] },
        { value: (a + b) * (red[which] + green[which]), why: "You added up the turns first and gave each of them the signal of both lamps. Work out each lamp by itself.", mistake: "equal-weights", work: [`${a + b} × ${red[which] + green[which]} = ${(a + b) * (red[which] + green[which])}`] },
      ],
      typed: { unit: "units", hint: `Signals add. How much do the ${kind} cones get from each lamp?` },
      solution: [`Each turn of the red lamp gives the ${kind} cones ${many(red[which], "unit")}: ${a} × ${red[which]} = ${a * red[which]}.`, `Each turn of the green lamp gives them ${green[which]}: ${b} × ${green[which]} = ${b * green[which]}.`, `Signals add: ${a * red[which]} + ${b * green[which]} = ${sum}.`],
      sense: "Both kinds of cones respond to each lamp, just not equally strongly.",
      proof: () => { let units = 0; for (let i = 0; i < a; i++) units += red[which]; for (let i = 0; i < b; i++) units += green[which]; return units; },
    };
  }
  /** The usual way: set r free in the green line and put it into the red line. */
  const minus = level === 3 && r.chance(0.5), a = minus ? -r.int(1, 3) : r.int(1, 6), b = minus ? r.int(2, 6) : r.int(1, 6), want = [a * red[0] + b * green[0], a * red[1] + b * green[1]];
  const term = (n: number, letter: string) => `${n === 1 ? "" : `${n} `}${letter}`;
  if (want[0] <= 0 || want[1] <= 0 || (!minus && a === b)) return null;
  const greener = want[1] / want[0], light = r.pick(greener < 0.7 ? ["A pure orange light", "The light from an orange flower", "The light from a ripe apricot"] : greener < 1.3 ? ["A pure yellow light", "The light from a yellow flower", "The light from a brass lamp"] : ["A pure yellow-green light", "The light from a green apple", "The light from a fresh leaf"]);
  const [p, q] = red, [s, t] = green, scale = p / q;
  const lines = `${term(p, "r")} + ${term(s, "g")} = ${want[0]} and ${term(q, "r")} + ${term(t, "g")} = ${want[1]}`;
  const steps = [`Call the turns r and g, and write one line for each kind of cone: ${lines}.`, `To get rid of r, multiply the second line by ${num(scale)}, which makes ${term(p, "r")} + ${num(scale * t)} g = ${num(scale * want[1])}.`, `Subtract the first line from it: ${scale * t - s === 1 ? "" : `${num(scale * t - s)} `}g = ${num(scale * want[1] - want[0])}, so g = ${b}.`, `Put that into the first line: ${term(p, "r")} = ${want[0]} − ${s * b} = ${num(want[0] - s * b)}, so r = ${num(a)}.`];
  if (level === 2 || minus) {
    const askRed = minus || r.chance(0.6), value = askRed ? a : b;
    return {
      question: `${says} ${minus ? "A pure blue-green light" : light} gives the red cones ${want[0]} and the green cones ${want[1]}. How many turns of ${askRed ? "red" : "green"} do you need to match it?${minus ? " Use a minus if this lamp has to shine on the other side." : ""}`,
      right: { value, why: `The two lines ${lines} have only one solution: r = ${num(a)} and g = ${b}.` },
      wrong: [
        { value: askRed ? b : a, why: `That's the ${askRed ? "green" : "red"} lamp.`, mistake: "other-lamp", work: [askRed ? `g = ${b}` : `r = ${num(a)}`] },
        ...(minus ? [{ value: -a, why: "The size is right, but the minus is missing. This much red has to be added to the light you want to match.", mistake: "sign-slip", work: [`r = ${-a}`] }] : []),
        { value: askRed ? want[0] / p : want[1] / t, why: `You let the ${askRed ? "red" : "green"} lamp do all the work for one kind of cone. But the other lamp gives those cones some signal too, and the other kind has to fit as well.`, mistake: "one-cone-matched", work: [askRed ? `${want[0]} / ${p} = ${num(want[0] / p)}` : `${want[1]} / ${t} = ${num(want[1] / t)}`] },
        { value: askRed ? (want[0] + want[1]) / (p + q) : (want[0] + want[1]) / (s + t), why: "You added the signals of both kinds of cones, but each kind has to fit separately.", mistake: "one-cone-matched", work: [askRed ? `(${want[0]} + ${want[1]}) / (${p} + ${q}) = ${num((want[0] + want[1]) / (p + q))}` : `(${want[0]} + ${want[1]}) / (${s} + ${t}) = ${num((want[0] + want[1]) / (s + t))}`] },
      ],
      typed: { unit: "turns", hint: "Write one equation for each kind of cone. Then get rid of one of the two unknowns." },
      solution: [...steps, `Check. Red cones: ${num(a * p)} + ${b * s} = ${want[0]}. Green cones: ${num(a * q)} + ${b * t} = ${want[1]}.`],
      sense: minus ? `It's below zero, so ${many(-a, "turn")} of red ${a === -1 ? "goes" : "go"} on the other side, on the light you're matching. That's normal for pure blue-green.` : "If a number had come out below zero, that lamp would have to shine on the other side.",
      proof: () => byHand([red, green], want)[askRed ? 0 : 1],
    };
  }
  // Three lamps and three kinds of cone. The blue lamp also gives the green cones a little.
  const blue = [0, r.int(1, 2), r.int(3, 6)] as const, c = r.int(1, 5), goal = [want[0], want[1] + c * blue[1], c * blue[2]], askRed = r.chance(0.6), value = askRed ? a : b, wrongGreen = (goal[0] * t - goal[1] * s) / (p * t - s * q), wrongB = (p * goal[1] - q * goal[0]) / (p * t - s * q);
  return {
    question: `${says} One turn of a blue lamp's knob gives the green cones ${many(blue[1], "unit")} and the blue cones ${blue[2]}. A light gives the red, green and blue cones ${goal[0]}, ${goal[1]} and ${goal[2]} units. How many turns of ${askRed ? "red" : "green"} do you need to match it?`,
    right: { value, why: `The blue cones need ${goal[2]} / ${blue[2]} = ${many(c, "turn")} of blue, and that already gives the green cones ${c * blue[1]}. For the rest, ${lines}, so r = ${a} and g = ${b}.` },
    wrong: [
      { value: askRed ? wrongGreen : wrongB, why: `You left out that the blue lamp also gives the green cones ${many(c * blue[1], "unit")}. That has to come off their ${goal[1]} first.`, mistake: "one-cone-matched", work: [`${term(p, "r")} + ${term(s, "g")} = ${goal[0]} and ${term(q, "r")} + ${term(t, "g")} = ${goal[1]}`, `Together they give ${askRed ? "r" : "g"} = ${num(askRed ? wrongGreen : wrongB)}`] },
      { value: askRed ? b : a, why: `That's the ${askRed ? "green" : "red"} lamp.`, mistake: "other-lamp", work: [askRed ? `g = ${b}` : `r = ${a}`] },
      { value: c, why: "That's the blue lamp. You find it first, because it's the only one that reaches the blue cones.", mistake: "other-lamp", work: [`${goal[2]} / ${blue[2]} = ${c}`] },
    ],
    typed: { unit: "turns", hint: "Start with the blue cones, because only one lamp reaches them. Then subtract what that lamp gives the others." },
    solution: [`Only the blue lamp reaches the blue cones, so we can find it first: ${goal[2]} / ${blue[2]} = ${many(c, "turn")}.`, `It also gives the green cones ${c} × ${blue[1]} = ${many(c * blue[1], "unit")}. So the other two lamps have to bring ${goal[1]} − ${c * blue[1]} = ${want[1]}.`, ...steps],
    sense: "Three kinds of cones give three equations, and three lamps give you exactly three knobs to solve them with. That's why there's one match and no more.",
    proof: () => byHand([[...red, 0], [...green, 0], blue], goal)[askRed ? 0 : 1],
  };
};

const colorMap = fromCases({
  1: [
    (r) => {
      const [name, wrong1, why1, wrong2, why2] = r.pick([["purple", "About 410 nm, at the violet end", "That's violet, a bluish color. For purple the red cones have to respond strongly too, and at 410 nm they don't.", "About 550 nm, in the middle", "That's a yellowish green. The green cones respond strongly there, and for purple they have to stay quiet."], ["magenta, the purplish pink that printers use", "About 640 nm, near the red end", "That's a plain red. Magenta has just as much blue in it.", "About 450 nm, in the blue", "That's a plain blue. Magenta has just as much red in it."], ["pink, like a pale rose", "About 620 nm, but very weak", "Weak red light looks dark red, not pale. Pink has white in it.", "About 600 nm, between red and yellow", "That's orange. Pink is red with white added."], ["white", "None is needed, because white is the absence of color", "White isn't an absence. All three kinds of cones respond strongly to it.", "About 555 nm, where the eye does best", "That looks yellow-green, however strong it is."]] as const);
      return {
        question: `Which single wavelength of light looks ${name}?`,
        right: ["None. It's always a mixture", name === "white" || name.startsWith("pink") ? "On the map it's inside the curve, and all the pure lights are on the curve." : "On the map it's near the straight line between the two ends of the rainbow, and there's no pure light there."],
        wrong: [[wrong1, why1, "all-in-the-rainbow"], [wrong2, why2, "all-in-the-rainbow"]],
        solution: ["Pure lights are on the outer curve of the color map, from red to violet.", name === "white" || name.startsWith("pink") ? `Look for ${name.split(",")[0]} on the map. It's inside the curve, away from the edge.` : `Look for ${name.split(",")[0]} on the map. It's near the straight line across the bottom that joins violet to red.`, "There's no pure light there, so you can only get this color by mixing at least two lights."],
        sense: "You can look through a whole rainbow from end to end and you won't find it.",
        because: "Every pure light makes its own pattern of the three signals. Go along the three curves and you'll see that none of them makes the pattern of this color.",
      };
    },
    (r) => {
      const [a, b, mid] = r.pick([["red", "green", "oranges, yellows and yellow-greens"], ["red", "blue", "purples and pinks"], ["green", "blue", "blue-greens"]] as const);
      return {
        question: `You mix a ${a} lamp and a ${b} lamp in every possible proportion. Where are the mixtures on the color map?`,
        right: ["On the straight line between the two lamps", `These are the ${mid}. The more there is of one lamp, the closer the dot is to it.`],
        wrong: [["Everywhere inside the curve, if the lamps are strong enough", "Stronger lamps don't get you off the line between them. To cover an area you need a third lamp that isn't on that line.", "amount-for-kind"], ["Along the curve of pure lights between them", "The mixtures aren't pure lights. They're on the straight line, inside the curve.", "all-in-the-rainbow"]],
        solution: ["On the map each light is a dot, and the amount of light is its weight.", "The dot of a mixture is the balance point of the two dots.", "Two weights always balance somewhere on the straight line between them, closer to the heavier one."],
        sense: "The same rule tells you what a screen can show: with three lamps you get a triangle.",
        because: "When you turn one knob, all the shares of the mixture change in step. If one share has gone halfway from the first lamp to the second, so have the others, and that makes a straight line.",
      };
    },
    (r) => {
      const k = r.pick(["twice", "five times", "ten times", "half"]), light = r.pick(["an orange light", "a pale blue light", "a green light", "a white light"]);
      return {
        question: `You make ${light} ${k} as bright and change nothing else. Where does its dot go on the color map?`,
        right: ["Nowhere, because all the shares stay the same", "All three numbers change by the same factor, and that cancels in each share. So the dot stays where it is."],
        wrong: [[k === "half" ? "Toward the middle, because the color gets weaker" : "Outward, because the color gets stronger", "The map shows only what kind of color it is. It doesn't show how much light there is.", "amount-for-kind"], [k === "half" ? "Down, because there is less of everything" : "Up, because there is more of everything", `${k === "half" ? "Down on the map means a smaller" : "Up on the map means a larger"} share of the second lamp, and the shares haven't changed.`, "amount-for-kind"]],
        solution: [`${capital(k)} as bright means that all three amounts are ${k === "half" ? "cut in half" : "multiplied by the same number"}.`, "The dot is given by shares, which means one lamp divided by all three together. The same factor is on the top and the bottom, so it cancels.", "So the dot stays put. Brightness is a third number that isn't on the map."],
        sense: "That's how three numbers fit on a flat map: one of them, the brightness, is left out.",
        because: "Mix the light with an equal one of the same kind. If two dots are in the same place, their balance point is there too.",
      };
    },
  ],
  2: [
    (r) => {
      const [nm, red, g, b, seen] = r.pick([[490, "0.46", "0.39", "0.45", "blue-green"], [500, "0.63", "0.62", "0.22", "blue-green"], [510, "0.79", "0.93", "0.06", "green"], [480, "0.29", "0.2", "0.83", "greenish blue"]] as const), device = r.pick(["A phone", "A television", "A projector"]);
      return {
        question: `To match pure light of ${nm} nm you need −${red} of red, ${g} of green and ${b} of blue. ${device} is told to show this ${seen}. What do you see?`,
        right: ["A paler color than the pure light, with the red lamp off", "The red lamp can go down to zero but no farther, and that still leaves the color too pale."],
        wrong: [["Exactly the pure light, if the green and blue lamps are strong enough", "Stronger lamps keep the same proportions, so the dot on the map doesn't move.", "amount-for-kind"], [`The pure light, with the red lamp turned ${red} below zero`, "No lamp can give less than no light. The minus means that red was added to the other side.", "lamp-below-zero"]],
        solution: [`The minus came from a real match: ${red} of red had to shine on the pure light itself before green and blue could match it.`, "A screen can't shine on the light outside. The best it can do is no red at all.", `With only green and blue, the dot is on the line between those two lamps. The pure ${seen} is outside that line, so what you see is paler.`],
        sense: "It's the same for every pure light. A photo of the color band behind a prism is always a little paler than the band itself.",
        because: "Every mixture of three lamps is inside their triangle, and the pure lights are on the curve outside it. No setting of the knobs can get you out of the triangle.",
      };
    },
    (r) => {
      const [x, y, xName, yName] = r.pick([[480, 580, "blue", "yellow"], [490, 600, "blue-green", "orange"]] as const), far = y + 30;
      return {
        question: `On the color map the line from ${x} nm (${xName}) to ${y} nm (${yName}) runs through white. What can you see when both lights shine on one spot in the right amounts?`,
        right: ["White, because the mixtures are on this line", "A mixture can be anywhere on the line, and with the right amounts it's exactly at white."],
        wrong: [[x === 480 ? "Green, because blue and yellow make green" : "Brown, because these two paints make brown", "That's what paint does. Lights add up, and the dot moves along the line toward the middle of the map.", "light-like-paint"], [`A light of about ${(x + y) / 2} nm, in the middle between the two`, "That's a pure light on the curve. The mixture is on the straight line, far inside.", "all-in-the-rainbow"]],
        solution: ["A mixture of two lights is on the straight line between their dots.", "Where on the line depends on the amounts. The more there is of one light, the closer the dot is to it.", "White is on this line, so there's one proportion that gives exactly white."],
        sense: `Two lights like that are called complementary. With ${far} nm in place of ${y} the line misses white, and the best you can get is a pale pink or purple.`,
        because: "Look at the signals: one light excites mostly the blue cones, the other the red and green ones. Together they get all three to respond, just as sunlight does.",
      };
    },
    (r) => {
      const lamp = r.pick(["red", "green"]), pure = lamp === "red" ? ["a pure blue-green", "500 nm", "green and blue"] : ["a pure violet", "440 nm", "red and blue"];
      return {
        question: `You're trying to match ${pure[0]} light of ${pure[1]} with red, green and blue lamps, but your mixture is always too pale. How can you get a real match?`,
        right: [`Shine some ${lamp} on the light you want to copy`, `Then ${pure[2]} can match it, and both sides look the same. In the recipe, the ${lamp} gets a minus.`],
        wrong: [["Turn all three lamps up until the mixture is strong enough", "The proportions stay the same, and so does the pale color. It only gets brighter.", "amount-for-kind"], [`Turn the ${lamp} lamp down below zero`, "The knob stops at zero. But you can do something with the same effect: add it on the other side.", "lamp-below-zero"]],
        solution: [`Too pale means there's still too much ${lamp} in the mixture's effect on your eye, even with the ${lamp} lamp off.`, `You can't take ${lamp} away from your side. But you can add ${lamp} to the other side, which makes the pure light paler too.`, `Now the two sides can match: light + some ${lamp} = ${pure[2]}. If you write it for the light alone, the ${lamp} gets a minus.`],
        sense: "You can match every pure light this way with the same three lamps.",
        because: `On the map the pure light is outside the triangle. Adding ${lamp} pulls its dot along a line toward the ${lamp} lamp, until it reaches the opposite side of the triangle.`,
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} wants to build a screen with only two kinds of lamps, orange and blue-green. Which colors could it show?`,
        right: ["Only the colors on one line of the map", "Two lamps give one line. If it runs through white, you get orange, white and blue-green, with paler steps in between."],
        wrong: [["All colors, if the two lamps are strong enough", "Stronger lamps don't get you off the line. Green, purple and yellow would be missing.", "amount-for-kind"], ["Only the two colors of the lamps", "It could also show all their mixtures, in any proportion.", "all-in-the-rainbow"]],
        solution: ["Each lamp is a dot on the map.", "All the mixtures of the two are on the straight line between them.", "To cover an area you need a third lamp off to the side of that line. Then the colors fill a triangle."],
        sense: "Early color movies were made with just two colors. Skin looked good, but they couldn't show pure blue, purple or yellow.",
        because: "For someone with only two kinds of cones, a screen like this could show nearly every color. But to set three signals, two knobs are one too few.",
      };
    },
  ],
  3: [
    (r) => {
      const lamps = r.pick(["460, 530 and 620 nm", "450, 520 and 640 nm", "467, 532 and 630 nm"]);
      return {
        question: `A company builds a screen with three pure laser lights, of ${lamps}. They're right on the edge of the color map. Can this screen show every color?`,
        right: ["No, because the edge of the map is curved", "A triangle can't fill a curved shape. This one covers more than an ordinary screen does, but pure blue-green, for example, is still outside."],
        wrong: [["Yes, because no lamp can be purer than a laser", "It's true that no lamp can be purer. But between the corners, the straight sides of the triangle cut off part of the map.", "stopped-early"], ["Yes, if the lasers are strong enough", "Making them stronger doesn't move the corners of the triangle.", "amount-for-kind"]],
        solution: ["Three lamps can show exactly what's inside their triangle.", "The corners are now on the curve of pure lights, and no real lamp can do better than that.", "But the curve bulges out between the corners, especially between blue and green, and the screen can't show what's in the bulge."],
        sense: "A fourth lamp near 500 nm would give you a shape with four corners that covers more. A few screens like that have been built.",
        because: "Take a pure light between two of the lasers. The mixtures of those two are on the straight line between them, and the curve bulges out past that line. So the pure light is outside, and the third laser is on the other side and can't help.",
      };
    },
    {
      question: "The color map of 1931 is drawn with three lamps that nobody can build. They're \"more colorful\" than any real light. What's the point of that?",
      right: ["With them, the recipes for real colors never need a minus sign", "The three imaginary lamps are outside the curve, and the whole curve fits inside their triangle."],
      wrong: [["With them, a screen can show colors that no real lamps can show", "They exist only on paper. A real screen still has real lamps and its smaller triangle.", "lamp-below-zero"], ["They're needed because three real lamps can't match every light", "Three real lamps can match every light if you allow negative amounts. The new lamps only get rid of the minus signs.", "stopped-early"]],
      solution: ["With real lamps, every pure light needs a negative amount of one of them.", "You can rewrite a recipe for any other three lamps, as long as you know the recipe for each new lamp. You can measure that recipe or choose it on paper.", "So three lamps were chosen whose triangle holds the whole curve. Now every share is between 0 and 1, which made adding by hand easier."],
      sense: "It's like putting the zero point of a map outside the country, so that every place gets positive numbers.",
      because: "The colors themselves don't change, just as an arrow stays put when you turn the axes. Only the numbers do.",
    },
    (r) => {
      const [cone, a, b] = r.pick([["red", "a red and a dark green", "red"], ["green", "a pinkish and a greenish gray", "green"]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who} has no ${cone} cones. On the color map there's a point P that stands for "only the ${b} cones respond." You draw a straight line through P and pick two colors on it, ${a}. How do they look to ${who} if you adjust the brightness?`,
        right: [`Alike, because only the ${cone} signal differs`, `Moving along this line only adds or removes light that excites the ${cone} cones, and ${who} has none.`],
        wrong: [["Different, because they're different colors on the map", `The map is made for three signals. ${who} has two, and those two are the same for both lights.`, "other-eyes-see-more"], [`Alike only if one of them is ${cone}`, "It works for every pair on a line like this, wherever the line runs. All that matters is that it goes through P.", "stopped-early"]],
        solution: ["A mixture is on the line between its parts. So moving from a dot toward P means adding some of the light P.", `P would excite only the ${cone} cones. ${who} doesn't have any, so adding it changes nothing.`, `So all the dots on one line through P look alike to ${who}. A different line gives a different color.`],
        sense: "That's how P was found: pairs that people like this can't tell apart give many lines, and the lines all meet at one point.",
        because: `Compare the two lights signal by signal. The two kinds of cones that ${who} does have get the same from both. Only the third signal differs, and there are no cones to report it.`,
      };
    },
    {
      question: "Someone claims to have mixed a light whose dot is outside the curve of pure lights, beyond pure green. Is that possible?",
      right: ["No, because every light is a mixture of pure lights", "The dot of a mixture is a balance point, and a balance point can't be outside all of its weights."],
      wrong: [["Yes, with very strong light", "More light doesn't move the dot. There are no real lights out there, however much you use.", "amount-for-kind"], ["Yes, with negative amounts, as in the recipes for the lamps", "You can write that down on paper, but there's no light like that for you to look at.", "lamp-below-zero"]],
      solution: ["A prism can split any light into pure lights. So every light is a mixture of pure ones, in amounts above zero.", "The dot of a mixture is the balance point of its parts.", "All the parts are on the curve, so their balance point is inside it, or on the edge at most."],
      sense: "Tired eyes can show you something like it. Stare at purple and then look at green, and it looks greener than anything real. But that's your cones doing it, not the light.",
      because: "Try it with weights on a round tray. Wherever you put them on the rim, the tray balances at a point inside it.",
    },
  ],
});

const takeAway = fromCases({
  1: [
    (r) => {
      const [a, b, sum, mixed] = r.pick([["yellow", "cyan (a greenish blue)", "green", "the yellow ink takes blue and the cyan one takes red"], ["yellow", "magenta (a purplish pink)", "red", "the yellow ink takes blue and the magenta one takes green"], ["cyan (a greenish blue)", "magenta (a purplish pink)", "blue", "the cyan ink takes red and the magenta one takes green"]] as const);
      return {
        question: `On white paper you print one ink, ${a}, and over it another, ${b}. What color do you see there?`,
        right: [capital(sum), `Each ink absorbs something: ${mixed}. ${capital(sum)} is what's left of the white.`],
        wrong: [["White, or nearly white", "That would be right for lamps, because they add their light. Ink doesn't add any. It absorbs some of what's there.", "light-like-paint"], ["Whichever of the two is on top", "The top ink is a clear filter. The light goes through both of them on its way down and back up.", "one-cone-matched"]],
        solution: ["White paper sends back red, green and blue.", `Each ink absorbs part of that: ${mixed}.`, `Neither of them takes ${sum}, so that's what you see.`],
        sense: "With three inks like these and white paper, a printer can make nearly every color.",
        because: "Hold two clear sheets of these colors one behind the other against a window and you'll get the same color. You see only what gets through both.",
      };
    },
    (r) => {
      const [a, b, sum, both] = r.pick([["red", "green", "yellow", "Red and green cones respond, and blue ones hardly at all."], ["red", "blue", "purple", "Red and blue cones respond, and green ones less."], ["green", "blue", "blue-green", "Green and blue cones respond more than the red ones."], ["yellow", "blue", "white, or nearly so", "The yellow light excites the red and green cones and the blue light the blue ones, so all three respond."]] as const);
      return {
        question: `On a dark stage one lamp throws a ${a} spot on a white wall, and another throws a ${b} spot. What do you see where the two overlap?`,
        right: [capital(sum), `The light of both lamps lands there, so it adds up. ${both}`],
        wrong: [[a === "yellow" ? "Green" : a === "red" && b === "green" ? "Brown" : "A dark, dull color", "That's what paints do, because each of them absorbs light. Two lamps give you more light, not less.", "light-like-paint"], ["Black, because the two cancel", "Light on top of light makes the spot brighter. Nothing gets absorbed.", "light-like-paint"]],
        solution: ["The wall is white, so it sends back whatever falls on it.", "Where the spots overlap, the light of both lamps comes back to you.", both],
        sense: "The place where they overlap is brighter than either spot alone, and that shows light is being added.",
        because: "Cover one lamp with your hand. The spot loses light and turns the color of the other lamp, so the light of both must have been there.",
      };
    },
    (r) => {
      const [thing, own, lamp, dark, why] = r.pick([["A ripe tomato", "red", "pure green", "Black, or nearly so", "It absorbs green light, and that's the only light here."], ["A red rose", "red", "pure blue", "Black, or nearly so", "It absorbs blue light, and that's the only light here."], ["A blue shirt", "blue", "pure yellow", "Black, or nearly so", "It absorbs yellow light, and that's the only light here."], ["A green leaf", "green", "deep red", "Nearly black", "It absorbs red light, and that's the only light here."]] as const);
      return {
        question: `${thing} is in a room lit only by ${lamp} light. What color does it seem to be?`,
        right: [dark, why],
        wrong: [[`${capital(own)}, as always`, "It has no light of its own. It can only send back what falls on it.", "color-in-the-light"], [`The two mixed: ${own} and ${lamp.split(" ").at(-1)}`, "Nothing gets added here. All it can do is take light away.", "light-like-paint"]],
        solution: [`In daylight it looks ${own} because it absorbs the other colors and sends back ${own}.`, `Here only ${lamp} light falls on it.`, "That's exactly what it absorbs. Hardly anything comes back, so it looks almost black."],
        sense: "This is why butchers and bakers choose their lamps with care.",
        because: `A white sheet of paper next to it looks ${lamp.split(" ").at(-1)}, because it sends everything back. So there is light in the room, and the thing itself is absorbing it.`,
      };
    },
  ],
  2: [
    {
      question: "Two projectors throw white light on the same spot on a wall. You hold a yellow glass in front of one and a blue glass in front of the other. Then you use only one projector and put both glasses in front of it, one behind the other. What do you see each time?",
      right: ["Nearly white the first way, green the second", "Two projectors add their light. Two glasses take light away, one after the other."],
      wrong: [["Green both ways, because yellow and blue make green", "Only if the same light has to get through both glasses. Two projectors add up, and together they excite all three kinds of cones.", "light-like-paint"], ["White both ways, because the same glasses are used", "The glasses are the same, but the second way the light has to get through both, and each one takes some away.", "light-like-paint"]],
      solution: ["First way: the wall gets yellow light from one projector and blue light from the other. Together they excite all three kinds of cones, so it looks white.", "Second way: the yellow glass absorbs the blue part of the white light. The blue glass absorbs the red part, and lets blue and some green through.", "What gets through both is green."],
      sense: "The second spot is also much darker, which is how you can tell that light was taken away.",
      because: "Compare the brightness. The first spot is brighter than either of its two lights alone, so light was added. The second is darker than with either glass alone, so light was taken away.",
    },
    (r) => {
      const [ink, takes] = r.pick([["yellow", "blue"], ["magenta", "green"], ["cyan, a greenish blue,", "red"]] as const);
      return {
        question: `Printers don't use red, green and blue inks. They use yellow, magenta and cyan. What does the ${ink} ink do on white paper?`,
        right: [`It takes away the ${takes} light and lets the other two through`, "So each of the three inks controls one of the three colors that the paper would send back."],
        wrong: [[`It adds ${ink.split(",")[0]} light to the white of the paper`, "Ink doesn't send out any light. The paper is darker with it than without it.", "light-like-paint"], [`It absorbs ${ink.split(",")[0]} light, because that's its color`, "What it absorbs is gone. You see what it leaves behind.", "caught-is-seen"]],
        solution: ["White paper sends back red, green and blue, and a printer has to be able to turn down each one separately.", `${capital(ink)} ink looks the way it does because one of the three is missing: ${takes}.`, `So it works like a knob for ${takes}: more ink, less ${takes}.`],
        sense: "A printer's inks and a screen's lamps are opposites, pair by pair: yellow and blue, magenta and green, cyan and red.",
        because: "A red ink would take away green and blue at the same time. Then you could never print yellow or a light blue, because every ink would absorb too much.",
      };
    },
    (r) => {
      const n = r.pick(["all the paints in the box", "yellow, magenta and cyan ink in equal parts", "ten different colors of clay"]);
      return {
        question: `You mix ${n}. Your friend shines lamps of all colors on one spot on a white wall. What do the two of you get?`,
        right: ["Yours is dark, and your friend's is white", "Every color you mix in absorbs some light, and together they absorb nearly all of it. Every lamp adds some."],
        wrong: [["Both get white, because white contains all colors", "White light does contain them all. But what you're mixing doesn't add any light, it just absorbs more and more of it.", "light-like-paint"], ["Both get a dark brown", "Lamps can only make the spot brighter. The more colors of light you add, the closer you get to white.", "light-like-paint"]],
        solution: ["Your mixture: each color in it absorbs its part of the light. With enough of them, little is left of the red, the green or the blue, and that looks dark brown or black.", "Lamps: each one brings its own light. Together they excite all three kinds of cones, and that looks white.", "The three signals are about equal in both cases, but once they're all low and once they're all high."],
        sense: "Printers add a black ink, because the three colored ones together give only a muddy dark brown.",
        because: "Measure the light coming from the two places. From your mixture you get a small part of what fell on it, and from the wall you get the sum of all the lamps.",
      };
    },
    (r) => {
      const [glass, thing, look, reason] = r.pick([["orange", "the blue sky", "Much darker than before", "The glass stops blue light, and the sky sends less of the other colors."], ["deep red", "a green lawn", "Much darker than before", "The glass stops green light, and grass sends back little red."], ["red", "red writing on white paper", "Like nothing at all: it disappears", "The paper looks red through the glass, and the writing looks just as red."]] as const);
      return {
        question: `You look at ${thing} through ${glass === "orange" ? "an" : "a"} ${glass} glass. How does it look?`,
        right: [look, reason],
        wrong: [[`As bright as before, with ${glass} mixed into it`, "The glass doesn't add any light. It only holds some back.", "light-like-paint"], ["Brighter, because the glass colors the light", "There's always less light behind a colored glass than in front of it. The color comes from what's missing.", "light-like-paint"]],
        solution: [`${capital(glass)} glass lets ${glass === "orange" ? "red, orange and some green" : "red"} through and absorbs the rest.`, `So ask what light comes from ${thing}, and which part of it gets through.`, reason],
        sense: "Photographers used glasses like these to make white clouds stand out against a dark sky.",
        because: "Hold the glass over just one eye and compare. Nothing gets brighter behind it, but some things get much darker.",
      };
    },
  ],
  3: [
    (r) => {
      const how = r.pick(["A painter covers a canvas with tiny dots of pure yellow and pure blue, close together but not mixed", "A disc is painted half yellow and half blue and spun very fast", "A cloth is woven from very fine yellow and blue threads"]);
      return {
        question: `${how}. From far away your eye can't tell the two apart anymore. What color do you see?`,
        right: ["A pale gray, not green", "Each spot sends out its own light, and the two lights add up in your eye. Yellow and blue light together are close to white, here at half the brightness."],
        wrong: [["Green, because yellow and blue paint make green", "In mixed paint the light runs into both colors. Here each bit of light runs into only one, so nothing is taken away twice.", "light-like-paint"], ["Yellow or blue, whichever is brighter", "Both lights land on the same place in your eye, and the signals add up.", "one-cone-matched"]],
        solution: ["Ask what happens to one bit of white light. It lands on either yellow or blue, never on both.", "Yellow sends back red and green, and blue sends back blue. The two lights don't meet until they reach your eye.", "There they add up. All three kinds of cones respond about equally, and that's gray."],
        sense: "Whether you get green or gray depends only on whether the same light has to get past both colors.",
        because: "A phone screen works the same way: the dots sit side by side, and your eye adds them up. That's how it makes yellow out of red and green dots.",
      };
    },
    {
      question: "A street is lit by lamps that give only pure yellow light of 589 nm. Red, green, blue and yellow cars are parked there. How do they look?",
      right: ["All in shades of yellow and black", "There's only one wavelength there. A car can send back more or less of it, and nothing else, so you can't tell their colors."],
      wrong: [["In their own colors, with a yellow tint", "To show their colors they'd have to send back red, green and blue light, and there isn't any.", "color-in-the-light"], ["The red ones orange, the blue ones green, as when paint is mixed", "Nothing is being mixed here. Each car just absorbs more or less of the one light there is.", "light-like-paint"]],
      solution: ["Paint can't make light. It can only send back part of what lands on it.", "Everything that lands on these cars has one wavelength. So all that comes back from any of them is 589 nm, just more of it or less.", "That means the three signals are always in the same proportions, and only the brightness differs: the blue car is nearly black and the yellow one is bright."],
      sense: "Some parking lots used to have lamps like these, and people had trouble finding their cars.",
      because: "On the color map everything in this street is at one single dot, because all the light there has the same wavelength.",
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} has a lamp with only two pure colors in it, 480 nm and 580 nm, mixed so that it looks white. A white sheet of paper looks white in its light. How does a pure red apple look?`,
        right: ["Dark, because no red light falls on it", "The apple absorbs the blue and most of the yellow, and the lamp has no red for it to send back."],
        wrong: [["Red, because the light is white", "It looks white, but it isn't sunlight. Two lights that look alike can be quite different, and in this one the red is missing.", "color-in-the-light"], ["White, like the paper", "The paper sends everything back. The apple absorbs most of the light there is.", "caught-is-seen"]],
        solution: ["White is only what your eye makes of this lamp. The light itself has just two wavelengths.", "In sunlight the apple looks red because it sends back light beyond 600 nm and absorbs the rest.", "This lamp gives off nothing beyond 600 nm. So hardly anything comes back, and the apple looks dark."],
        sense: "That's why some cheap lamps make faces and food look bad, even though their light looks white.",
        because: "Spread the lamp's light out with a prism and you'll see only two lines, a blue one and a yellow one. Where the red should be, it's dark.",
      };
    },
    {
      question: "A yellow filter lets through 90% of the red and green light and only 10% of the blue. You put two of them one behind the other. What happens to the light that gets through?",
      right: ["It's a deeper yellow: 81% of red and green, and only 1% of blue", "The second filter works on whatever the first one left, so the shares multiply."],
      wrong: [["It stays the same yellow, because the filters have the same color", "Behind one filter there's 1 part of blue for every 9 of red. Behind two it's 1 for every 81, so the color does change.", "stopped-early"], ["It gets a paler yellow, because the yellows add up", "Nothing is added. The second filter takes away nine tenths of the little blue that's left.", "light-like-paint"]],
      solution: ["The first filter leaves 90% of the red and green, and 10% of the blue.", "The second one leaves 90% and 10% of that: 0.9 × 0.9 = 0.81 and 0.1 × 0.1 = 0.01.", "So you lose a little brightness and nearly all of the blue, which makes a deeper yellow."],
      sense: "Tea does the same thing: a thin layer is pale yellow, and a deep cup is brown.",
      because: "Think of 100 photons of each color. After the first filter there are 90 red, 90 green and 10 blue ones left, and after the second 81, 81 and 1.",
    },
  ],
});

const catching = fromCases({
  1: [
    (r) => {
      const [short, long] = r.pick([[4, 11], [3, 9], [5, 12], [4, 10], [6, 13]] as const);
      return {
        question: `Two molecules have chains of single and double bonds in turn. One chain has ${short} double bonds, the other ${long}. Which one absorbs light of lower frequency?`,
        right: [`The one with ${long} double bonds`, "Its electrons have a longer run back and forth, and a longer run means a lower frequency."],
        wrong: [[`The one with ${short} double bonds`, "A short run means a high frequency. Think of a short guitar string.", "long-and-short"], ["Both absorb the same, because the bonds are of the same kind", "The bonds are alike, but the electrons run along the whole chain, and one chain gives them more room.", "stopped-early"]],
        solution: ["In a chain like this some electrons are free to run from end to end.", "It's like a string held at both ends: the longer it is, the slower it swings.", `So the chain with ${long} double bonds has the lower frequency, and the light it absorbs is closer to the red end.`],
        sense: "It's the same reason a double bass is bigger than a violin.",
        because: "Chemists have made whole families of chains like these. With every added double bond, the light they absorb moves toward longer waves.",
      };
    },
    (r) => {
      const thing = r.pick(["water", "sugar", "alcohol", "salad oil", "the clear part of your eye"]);
      return {
        question: `Light passes through ${thing} and loses hardly any color. What does that tell you about its molecules?`,
        right: ["The light they absorb isn't light we can see", "Their electrons absorb ultraviolet. They're held in small places, and small places mean high frequencies."],
        wrong: [["They don't absorb any light at all, not even ultraviolet", "Everything absorbs light somewhere. For molecules like these it's in the ultraviolet, where you don't notice it.", "caught-is-seen"], ["They absorb white light and send it out again", "Then the light would come out in all directions, and it would look milky instead of clear.", "color-in-the-light"]],
        solution: ["To have a color, a substance has to take away part of the visible light.", "Clear means that all the visible light gets through.", "Electrons that are tied to one bond or one atom have a very high frequency. They respond to ultraviolet, not to the lower frequencies of visible light."],
        sense: "Most molecules in your body are clear like this. It takes something special to absorb visible light.",
        because: "Hold it in ultraviolet light with short enough waves and it does cast a shadow.",
      };
    },
    (r) => {
      const [thing, caught, left, asks] = r.pick([["Carrots contain a pigment that absorbs blue light", "blue", "orange", "does it give them"], ["Leaves contain a pigment that absorbs red and blue light", "red and blue", "green", "does it give them"], ["Tomatoes contain a pigment that absorbs blue and green light", "blue and green", "red", "does it give them"], ["The pigment in the rods of your eye absorbs mostly green light", "green", "purple", "does it have when you take it out and look at it"], ["Blue jeans are dyed with a pigment that absorbs orange and red light", "orange and red", "blue", "does it give them"]] as const);
      return {
        question: `${thing}. What color ${asks}?`,
        right: [capital(left), `The light it absorbs is gone. What's left of the white light is ${left === "orange" || left === "red" ? "the red end" : left === "green" ? "the green middle" : left === "purple" ? "red and blue" : "the blue end"}.`],
        wrong: [[capital(caught), "That part is absorbed and never reaches your eye. You see what's left.", "caught-is-seen"], ["None, because pigments only absorb light and don't make any", "It's true that they don't make light. But by taking part of it away they change what's left.", "color-in-the-light"]],
        solution: ["Start with white light, which has all the colors in it.", `Cross out what the pigment absorbs: ${caught}.`, `What's left looks ${left}.`],
        sense: "The color you see is always the light the thing didn't keep.",
        because: `Shine only ${caught} light on it and it looks dark. So that's the light it keeps.`,
      };
    },
  ],
  2: [
    (r) => {
      const change = r.pick(["goes back to its bent shape in the dark", "is replaced by a fresh one"]);
      return {
        question: `In a dark room, take the pigment out of the rods of an eye. It's purple. Bring it into bright light and within seconds it turns pale. In a living eye the purple comes back, because each small molecule ${change}. Why does it turn pale?`,
        right: ["Light has straightened the small molecule in it", "Each photon it catches straightens one molecule, and soon that one stops absorbing visible light. When most of them are straight, green light gets through and the purple is gone."],
        wrong: [["It has filled up with light and now sends it out again", "The light doesn't come back out. Each photon straightens one molecule, and that one soon stops absorbing visible light.", "caught-is-seen"], ["The light has mixed with the purple and made it white", "Light doesn't mix into a substance the way paint does. It changes the molecules that catch it.", "light-like-paint"]],
        solution: ["In the dark the small molecule, retinal, is bent, and inside its protein it absorbs green light. That's what makes the pigment purple.", "When it catches a photon it snaps straight, in less than a trillionth of a second.", "Then it lets go of its protein and no longer absorbs visible light. So the liquid turns pale."],
        sense: "The same thing happens in your eyes in bright sunshine. That's why you can hardly see when you step into a cellar.",
        because: "Do it with deep red light, which this pigment hardly absorbs, and it stays purple for a long time.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["blue", "green"], ["green", "red"], ["blue", "red"]] as const);
      return {
        question: `The pigments of the ${a} and the ${b} cones contain exactly the same small molecule. Why do they absorb different light best?`,
        right: ["The proteins around it are different in the two cones", "Each protein pushes and pulls on the running electrons in its own way, and that shifts the frequency they absorb. The molecule itself is the same."],
        wrong: [[`The ${b} cones hold more of it than the ${a} ones`, "More molecules catch more light, but at the same wavelengths. The peak doesn't move.", "amount-for-kind"], [`The ${b} cones get only ${b} light, and they get used to it`, "Every cone gets all the light that falls on it. The difference is built into the pigment.", "color-in-the-light"]],
        solution: ["What a pigment absorbs depends on the frequency of the electrons running along the chain.", "That frequency depends on the length of the chain, and also on the electric forces from the protein around it.", "The three proteins differ in a few places, and that's enough to put the peaks near 420, 530 and 560 nm."],
        sense: "The proteins of the red and the green cones are almost the same, so their peaks are only 30 nm apart.",
        because: "In some people one of these proteins is changed in a single place, and the peak of that cone has moved by a few nanometers. The small molecule is the same as ever.",
      };
    },
    (r) => {
      const [near, far] = r.pick([["at 530 nm, where it catches light best,", "at 640 nm, where it catches light badly"], ["at 540 nm, close to its best wavelength,", "at 470 nm, far from it"]] as const);
      return {
        question: `A green cone catches one photon ${near} and a moment later one ${far}. Are the two signals different?`,
        right: ["No. Once caught, every photon does the same", "It straightens one molecule. The wavelength only changes the chance of being caught."],
        wrong: [["Yes, the second one is weaker", "Photons there are caught less often. But once one is caught, it works as well as any other.", "amount-for-kind"], ["Yes, the cone reports a different color each time", "A cone doesn't know what it caught. Color comes from comparing different kinds of cones.", "one-cone-matched"]],
        solution: ["The photon gives its energy to one small molecule, and the molecule snaps straight.", "It either snaps or it doesn't. There's nothing in between that could reveal the wavelength.", "So the signal is the same. The wavelength changes only how many photons out of a hundred get caught."],
        sense: "That's why one kind of cone can never see color, and why your eye boils a light down to three numbers.",
        because: "Adjust the brightness at both wavelengths until equally many photons are caught, and nothing after this cone can tell the two lights apart.",
      };
    },
    {
      question: "A child gets too little vitamin A for months and can no longer see at night, but still sees fairly well by day. What's the connection?",
      right: ["The eye needs it to make its pigments", "The molecule in them that catches the light is made from vitamin A. With too little pigment, the eye no longer notices weak light."],
      wrong: [["The vitamin gives light to the eye", "Nothing in the eye gives off light. The vitamin becomes the part that catches it.", "color-in-the-light"], ["Without the vitamin the lens gets cloudy", "Then the child would see badly by day too. What's missing is in the retina.", "one-eye-one-way"]],
      solution: ["The pigments in rods and cones contain retinal, a small molecule that the body makes from vitamin A.", "Too little of the vitamin means too little pigment, so the eye catches fewer photons.", "By day there's plenty of light, and even a few pigment molecules are enough. At night every photon counts."],
      sense: "In many countries children are given vitamin A for this reason. It works within days.",
      because: "Give the child the vitamin and night vision comes back, though nothing else has changed.",
    },
  ],
  3: [
    (r) => {
      const [first, second, from, to] = r.pick([["yellow", "orange", "violet and blue", "blue and blue-green"], ["orange", "red", "blue and blue-green", "blue and green"], ["pale yellow", "deep yellow", "only violet", "violet and blue"]] as const);
      return {
        question: `A chemist has ${first === "orange" ? "an" : "a"} ${first} dye whose molecules are long chains, and makes the chains a little longer. What happens to the color?`,
        right: [`It turns ${second}`, `The light it absorbs moves toward longer waves, from ${from} to ${to}. What's left moves toward the red.`],
        wrong: [["It turns paler and then clear", "That's what happens if you make the chain shorter, because then it absorbs only ultraviolet.", "long-and-short"], ["It turns green or blue, because longer chains absorb longer waves", "They do absorb longer waves. But that light is taken away, so what's left moves toward red.", "caught-is-seen"]],
        solution: [`${capital(first)} means that the dye absorbs ${from}.`, "A longer chain gives the electrons a longer run and a lower frequency. So the light it absorbs moves toward longer waves.", `Now it absorbs ${to}, and what's left of white light looks ${second}.`],
        sense: "You get the same series, from colorless through yellow and orange to red, whenever you make chains like these longer step by step.",
        because: "The pigment in tomatoes is built like the one in carrots, except that its electrons have a slightly longer run. And tomatoes are red.",
      };
    },
    {
      question: "Leaves are green in summer. In fall many turn yellow or orange, although the tree doesn't make any new yellow pigment. Where does the color come from?",
      right: ["The yellow was there before, hidden by the green", "The green pigment breaks down, and you can finally see the long chains that were there all along. They absorb blue and leave yellow and orange."],
      wrong: [["The green pigment turns yellow because it gets old", "It breaks into pieces that have no color. The yellow is a different pigment that was there before.", "color-in-the-light"], ["The yellow light of the fall sun colors the leaves", "Look at the leaf under any lamp and it's still yellow.", "color-in-the-light"]],
      solution: ["In summer a leaf has two sorts of pigment. The green one absorbs red and blue, and there's a lot of it.", "The other sort are long chains like the ones in carrots, and they absorb blue.", "In fall the tree breaks down the green one and saves its parts. Then only blue is taken away, which leaves yellow and orange."],
      sense: "The bright red of some leaves is a different story. The tree makes that pigment fresh in fall.",
      because: "Put a green summer leaf in alcohol and let the liquid creep up a strip of paper. You get a green band and a yellow band, so both were in there.",
    },
    {
      question: "The lens in your eye absorbs ultraviolet, so none of it gets to the retina. Some people have had their lens taken out, and they see near ultraviolet light as a pale bluish white. What does that tell you about the cones?",
      right: ["All three kinds of cones respond to near ultraviolet", "So their pigments can catch some of it. Pale and nearly white means that all three signals are there, with the blue one a bit stronger."],
      wrong: [["These people have grown a fourth kind of cone for ultraviolet", "Then they'd see a new color. Bluish white is an old one, made of the three usual signals.", "other-eyes-see-more"], ["Ultraviolet light is really bluish white", "Light has no color of its own. This is only the pattern of signals it makes in our three kinds of cones.", "color-in-the-light"]],
      solution: ["With the lens in place this light never reaches the retina, so nobody notices what the cones would do with it.", "Without the lens it does get there, and people see it. So the cones catch it.", "It looks nearly white, so all three kinds of cones must respond. The curves of the pigments have a second, smaller hill in the ultraviolet."],
      sense: "It's a good thing the lens stops it, because ultraviolet can harm the retina.",
      because: "If only the blue cones caught it, it would look deep blue, and if none did, it would be dark. It's neither.",
    },
    (r) => {
      const [source, nm] = r.pick([["a warm hand", "about 10,000"], ["a hot iron", "about 5,000"], ["a remote control", "about 940"]] as const);
      return {
        question: `Light of ${nm} nm comes from ${source}, but you don't see it. Why don't the pigments in your eye respond to it?`,
        right: ["Each of its photons has too little energy", "One of them can't snap the small molecule straight. The longer the wave, the less energy in each photon, and weak ones arriving one after another don't add up."],
        wrong: [["There's too little of it", "There's plenty. You can feel a hot iron from a distance, and a camera can see a remote control flicker.", "amount-for-kind"], ["The chain in the pigment is too long for such long waves", "It's the other way around. For long waves the chain would have to be longer.", "long-and-short"]],
        solution: ["A photon has the energy ħω. A long wave has a low frequency, so its photons are weak.", "To snap straight, the small molecule needs a certain amount of energy all at once. Light up to about 700 nm can give it that much, and longer waves can't.", `The photons at ${nm} nm each bring less than that. They go right by, or just warm the eye a little.`],
        sense: "That's lucky for us. If a pigment responded to photons that weak, its own warmth would set it off too, and you'd see a glow with your eyes closed.",
        because: "A stronger source doesn't help. Even up close you see nothing. So the trouble is that each photon is too weak, not that there are too few.",
      };
    },
  ],
});

const ideas: Idea[] = [
  {
    id: "day-and-night", name: "Day eyes and night eyes", concept: true,
    spot: "The question is about dusk, darkness or red light, about faint things, the edge of your view, or getting used to the dark.",
    teach: [
      "Think of a town with two teams of guards. The day team can tell colors apart and sees fine detail, but it needs good light. The night team is huge and very sensitive. It notices the faintest glimmer, but all it can tell you is brighter or darker.",
      "The day team is your cones. They crowd together in the center of your view, where you read. The night team is your rods, spread out everywhere except the very center. That's why a faint star disappears when you look straight at it.",
      "The two teams also respond to different light. The cones together do best in yellow-green, near 560 nm, and the rods in blue-green, near 500. To deep red the rods are nearly blind. So at dusk, when the night team takes over, red things go dark first. It's also why red light doesn't spoil your night vision.",
      "The change takes time. Bright light uses up the rods' pigment, and they need about half an hour in the dark to rebuild it.",
    ],
    see: {
      demo: { plot: "adapt" },
      guess: "Slide to 5 minutes. Which team is better at that moment? Then guess when the other one takes over, and how much weaker the light can be after 30 minutes.",
      saw: "At 5 minutes the cones are still ahead, but they've almost stopped improving. A little before 8 minutes the rods pass them. After 30 minutes the weakest light you can see is several hundred times weaker than what the cones need.",
    },
    plan: [
      "How much light is there? With plenty you use cones, with very little you use rods.",
      "Where in your view is it? Straight ahead there are only cones, off to the sides mostly rods.",
      "What light is it? Rods do best near 500 nm and are nearly blind to deep red.",
      "How long has the eye been in the dark? The rods need many minutes.",
    ],
    say: {
      ask: "Why do all cats look gray at night, but not in a photograph taken at the same time?",
      points: ["In dim light only the rods respond", "Rods are all of one kind, so there's nothing to compare", "The light itself still has all its colors", "A camera can wait and collect enough light"],
      model: "At night there's too little light for my cones, so only my rods respond. Rods are all of one kind, and one kind of cell can tell me how much light there is but not what color it is, because color comes from comparing. The light from the cat still has its colors, though. A camera can leave its shutter open, collect enough of that light, and show them.",
    },
    step: "The garden at dusk",
    make: dayAndNight,
  },
  {
    id: "three-signals", name: "Three signals, and nothing else", concept: true,
    spot: "Two lights look the same though they're different, a screen imitates something, or someone has fewer or different kinds of cones.",
    teach: [
      "Imagine a bank with three clerks. All each clerk does is count the coins that fall into one slot, and each slot takes some coins easily and others rarely. In the evening you get three numbers, but you don't find out which coins came in. Two very different bags of coins can give the same three numbers, and then the bank can't tell them apart.",
      "Your eye works like that bank. The three clerks are the three kinds of cones, which do best near 420, 530 and 560 nm. A cone counts the photons it catches, but it doesn't know their wavelength. So everything there is in a light gets boiled down to three numbers, and color is what your brain makes of them.",
      "Almost everything else follows from this. Different lights with the same three numbers look the same. A screen needs only three lamps, because it has to copy three numbers and not the light. And someone with two kinds of cones gets two numbers. Lights that differ only in the third look alike to them, and lights that agree in all three still agree in those two.",
    ],
    see: {
      demo: { plot: "cones" },
      guess: "Read off the three signals for a pure light of 540 nm and then for 550. The red and the green cones respond strongly to both. So how can the brain tell which of the two lights it is?",
      saw: "At 540 the green cones have 98 percent and the red ones 92. At 550 it's 90 and 98. Neither number says much by itself, but which one is ahead has changed. The color is in the comparison.",
    },
    plan: [
      "List the kinds of cones this eye has.",
      "For each light, ask how strongly each kind responds.",
      "Compare signal by signal. If they're all equal, the lights look the same. If one differs, they look different.",
      "Only now think about names of colors.",
    ],
    say: {
      ask: "Your phone shows a perfect yellow lemon, and there's no yellow light in it. How can that work?",
      points: ["The screen has only red, green and blue dots", "Red and green light together give the cones the same signals as light from a lemon", "The eye keeps only three numbers of any light", "So equal signals look the same, whatever the light is"],
      model: "The screen sends out red and green light. My red and green cones respond to that just as strongly as they would to a real lemon, and my blue cones hardly respond either way. Those three signals are all my eye keeps, and it forgets the wavelengths. Since the signals are the same, I see the same yellow. A prism would show the difference right away.",
    },
    step: "Three things that catch light",
    make: threeSignals,
  },
  {
    id: "color-sums", name: "Colors add, part by part",
    spot: "Two lights shine on one spot, or a light has several parts, and you're asked for a share, a percentage or a place on the map.",
    teach: [
      "Two people empty their bags onto one table. One has 3 apples and 1 pear, the other 1 apple and 4 pears. What share of the fruit is apples? You don't start with percentages, you count: 4 apples and 5 pears make 9 pieces, so it's 4 out of 9.",
      "Colors work the same way. Write each light as so many parts of red, green and blue. When two lights fall on one spot, the reds add up, the greens add up and the blues add up. Nobody could know in advance that it would work like that. It had to be tested with real eyes: if two lights match, they still match when you add the same light to both.",
      "Shares come last. A light with 9 parts counts for more in a mixture than one with 2. So the share of the mixture is between the two shares, closer to the stronger light. On the color map it's the balance point of two weights on a rod.",
    ],
    see: {
      demo: { widget: "mixer" },
      guess: "Set red to 200, green to 100 and blue to 100. What percent is red? Now add 50 to the blue. You haven't touched the red, so will its percentage stay the same?",
      saw: "Red was 50%, because it's 200 of 400. After you add blue it's 44%, or 200 of 450. There's as much red as before, but the whole has grown. So a share can change even when you leave that lamp alone.",
    },
    plan: [
      "Write each light as parts of red, green and blue.",
      "Add the reds, the greens and the blues separately.",
      "Add up all the parts to get the whole.",
      "Divide the part you want by the whole. Only now turn it into percent.",
      "Check that the result is between the two lights, closer to the stronger one.",
    ],
    say: {
      ask: "One light is 80 percent red, another 20 percent red. Together they aren't 50 percent red. How come?",
      points: ["Percent says nothing about how much light there is", "One light may bring many more parts than the other", "First you add the parts, then you take the share", "You get 50 percent only when both bring the same amount"],
      model: "A percentage tells me how a light is divided up, not how much of it there is. Say the first light has 10 parts, 8 of them red, and the second has 30 parts, 6 of them red. Together that's 14 of 40, or 35 percent. The stronger light pulls the result toward itself. I'd get 50 percent only if both brought the same amount.",
    },
    step: "Any light at all",
    make: colorSums,
  },
  {
    id: "change-lamps", name: "Same color, other lamps",
    spot: "You have a recipe for one set of lamps, and somebody uses a different lamp in place of one of them.",
    teach: [
      "A recipe asks for 4 spoons of butter and 5 pinches of salt. You only have salted butter, and each spoon of it has half a pinch of salt in it. So you take 4 spoons, which bring 2 pinches of salt along, and you add only 3 more. The cake comes out the same.",
      "It's the same with lamps. The orange lamp is like red with half a part of green in it: O = R + ½ G. So if you use 4 parts of it in place of 4 parts of red, they bring 2 parts of green along, and you turn the green lamp down by 2.",
      "On paper, solve the match for the old lamp, R = O − ½ G, put that in wherever the recipe has R, and collect. If more green comes along than the recipe wants, the number goes below zero. Then the green lamp has to shine on the other side of the match.",
      "The color never changed in any of this, only its numbers did. It's like an arrow on paper: turn the axes and you get other numbers for the same arrow.",
    ],
    see: {
      demo: { plot: "turnaxes" },
      guess: "This arrow goes 4 east and 3 north. Set the angle of the axes to 0, then turn them, and watch its two numbers change. Can one of them go below zero? And what stays the same?",
      saw: "At 0° the numbers are 4 and 3, and at 90° they're 3 and −4. The length is 5 the whole time, because nobody touched the arrow itself. A color does the same thing when you change the lamps.",
    },
    plan: [
      "Write down the match of the new lamp with the old ones.",
      "Solve it for the old lamp.",
      "Put that whole expression in for the old lamp, as many times as the recipe says.",
      "Collect the parts of each lamp.",
      "If a number is below zero, say what it means: that lamp shines on the other side.",
    ],
    say: {
      ask: "Why is it enough to match a new lamp once? Don't you have to repeat every color match ever made?",
      points: ["Colors add like numbers", "The match says what the new lamp is worth in old lamps", "Turned around, it says what the old lamp is worth in new ones", "You can put that into any recipe"],
      model: "It's because colors add like numbers. One match tells me what the new lamp is worth in the old ones. I turn that around, and then I know what the old lamp is worth in the new ones. I can put that into any recipe wherever the old lamp is, and collect the parts. The rest is arithmetic, and nobody has to look at anything again.",
    },
    step: "Change the lamps",
    before: { lesson: "vectors", what: "how the numbers of an arrow change when you turn the axes, while the arrow stays put" },
    make: changeLamps,
  },
  {
    id: "solve-a-match", name: "One equation for each kind of cone",
    spot: "You're told how much signal each lamp gives to each kind of cone, and asked how far to turn the knobs.",
    teach: [
      "Say you need exactly 12 dollars and 14 stamps, and there are two kinds of envelopes. One kind holds 3 dollars and 1 stamp, the other 2 dollars and 4 stamps. How many of each do you take? If you look only at the dollars, there are lots of ways to do it. If you look only at the stamps, there are lots of ways too. But only one choice gets both right.",
      "A color match is the same puzzle. The envelopes are turns of the knobs, and the dollars and stamps are the signals in the red and green cones. Each kind of cone gives you one equation, and a match has to fit all of them at once.",
      "To solve it, get rid of one unknown. Solve the simpler equation for one of them and put that into the other equation, so only one unknown is left. Once you have it, go back for the second one, and check both equations.",
      "If a number comes out below zero, nothing is wrong. That lamp has to shine on the other side, on the light you want to match.",
    ],
    see: {
      demo: { plot: "metamer" },
      guess: "With 2 parts of red and 1 part of green, the mixture looks like a pure light of 558 nm. How much red do you need to make it look like 588 nm, an orange-yellow?",
      saw: "It takes 10 parts of red to 1 of green. The two cone signals have to be in the same ratio as for the pure light, and both kinds of cones catch so little at 640 nm that you need a lot of red.",
    },
    plan: [
      "Give the unknown turns letters, such as r and g.",
      "Write one line for each kind of cone: what it gets from all the lamps = what it should get.",
      "Get rid of one letter, solve for the other, and go back.",
      "Check every line with both numbers.",
      "Below zero? Then that lamp shines on the other side.",
    ],
    say: {
      ask: "Why can't you set the red lamp by the red cones and then the green lamp by the green cones, one after the other?",
      points: ["Both kinds of cones respond to each lamp", "Turning one knob changes both signals", "So both conditions have to be met together", "That means solving the equations together"],
      model: "Because both kinds of cones respond to each lamp. When I set the red lamp so that the red cones are right, I've changed the green cones too. Then I set the green lamp, and the red cones are wrong again. I need the one pair of settings that gets both right at the same time, and that means two equations with two unknowns.",
    },
    step: "Work one through",
    make: solveMatch,
  },
  {
    id: "color-map", name: "Reading the map of colors", concept: true,
    spot: "The question is about pure lights, purple, white, what a screen can show, or where a mixture is on the map.",
    teach: [
      "Bend a wire into a horseshoe and lay it on the table. The pure lights sit along the wire, from red at one end, around the bend at green, to violet at the other. Every light in the world is a mixture of pure lights, so every light has its place somewhere inside the wire or on it.",
      "To find the place, imagine small weights on the wire, one for each pure light in the mixture. The dot is where they balance. Two weights balance on the straight line between them, and three balance inside their triangle. They never balance anywhere outside.",
      "That's enough to read the map. White is near the middle, so many pairs of lights can make it. A straight line closes the gap between red and violet, and that's where the purples are, with no pure light among them. A screen with three lamps gets a triangle, but the wire is curved. So the pure lights are outside the triangle, and a screen can only come close.",
    ],
    see: {
      demo: { plot: "colormap" },
      guess: "Set the first light to 480 and the second to 580. The line passes through white. Now move the second light to 560. On which side of white will the line pass, the greenish one above or the pinkish one below?",
      saw: "It passes above white, by about 0.22. So 480 and 560 can only make pale blue-greens and greens, never white. Only certain pairs have white on their line, such as 480 with 580 or 490 with 600.",
    },
    plan: [
      "Put a dot on the map for each light. Pure ones are on the curve, mixtures inside.",
      "For two lights, draw the line between them. For three, draw the triangle.",
      "Ask whether the color you want is on the line or inside the triangle.",
      "If it's outside, one amount would be below zero, and that lamp would have to shine on the other side.",
      "Brightness isn't on the map. Making a light stronger doesn't move its dot.",
    ],
    say: {
      ask: "Why can't any screen, however expensive, show the pure blue-green of a rainbow exactly?",
      points: ["A screen has three lamps, and it can only show what's in their triangle", "The pure lights are on a curve around it", "Pure blue-green is outside every such triangle", "To match it you'd have to take red away, and lamps can only add"],
      model: "A screen mixes three lamps, and all its mixtures are inside a triangle on the map. The pure lights are on a curve that bulges out past the triangle, most of all in the blue-green. To match that light I'd have to take red away, and a lamp can only add. The best the screen can do is turn its red off, and then the color still comes out too pale.",
    },
    step: "A map of the colors",
    make: colorMap,
  },
  {
    id: "take-away", name: "Lamps add, paint takes away", concept: true,
    spot: "Paints, inks, colored glasses or lamps are mixed, or a colored thing is lit by colored light.",
    teach: [
      "A lamp gives light and a paint takes it. When you mix lamps, you have more givers, so the spot gets brighter and closer to white. When you mix paints, you have more takers, so it gets darker and closer to black.",
      "To find the color of mixed paints, start with white light, think of it as red, green and blue, and let each paint take its part. Yellow paint takes blue. Greenish blue paint takes red. What's left is green. Neither paint made the green. It was in the white light from the start, and it's the only part that nobody took.",
      "It's the same for a single thing in colored light. A tomato takes blue and green and sends back red. If there's no red in the light, the tomato has nothing to send back, and it looks black.",
      "So there's always one question to ask. Does the same bit of light have to get past both colors, or do two bits of light meet in your eye? If it has to get past both, light is taken away. If they meet in your eye, light is added.",
    ],
    see: {
      demo: { widget: "mixer" },
      guess: "Turn all three lamps to 255, so the middle is white. An ink that takes away red would leave the other two. What color is that? Turn the red to 0 and look. Then take away the blue as well, the way yellow ink does.",
      saw: "Without red it's blue-green, the cyan of a printer. Take away the blue too and you're left with green. That's why cyan and yellow ink together print green, although lamps of those colors together would give a pale, bright green, nearly white.",
    },
    plan: [
      "Is light being added here, or taken away?",
      "If it's added, go through the three kinds of cones and see which ones respond.",
      "If it's taken away, start with the light that comes in and cross out what each paint, glass or thing absorbs.",
      "What's left is what you see. If nothing is left, it's black.",
    ],
    say: {
      ask: "Why does a printer use yellow, magenta and cyan inks, while a screen uses red, green and blue lamps?",
      points: ["A screen starts from dark and adds light", "Paper starts from white, and ink takes light away", "Yellow ink takes blue, magenta takes green, cyan takes red", "So each ink controls one of the three colors"],
      model: "A screen starts out dark and adds light, so it needs one lamp for each of the three signals. Paper starts out white and sends everything back, so ink can only take something away. Yellow takes blue, magenta takes green and cyan takes red. So the three inks are three knobs that turn down the blue, the green and the red, one at a time.",
    },
    step: "Going deeper: White light through two paints",
    make: takeAway,
  },
  {
    id: "catching-molecule", name: "How a molecule catches light", concept: true,
    spot: "The question is about pigments and dyes, chains of atoms, vitamin A, or what one photon does in the eye.",
    teach: [
      "Hold one end of a jump rope while a friend swings the other. A long rope swings slowly, and a short one has to go fast. In some molecules the electrons act a bit like that rope. They can run back and forth along a chain of carbon atoms in which single and double bonds take turns.",
      "In most molecules each electron is tied to one bond, which is a very short rope. It responds only to very high frequencies, and that means ultraviolet, so the stuff looks clear. Make the chain longer and the frequency comes down. With a handful of double bonds it absorbs violet light, and with about ten it absorbs blue.",
      "Be careful with the second step, though. The light it absorbs is gone, so something that absorbs blue looks orange.",
      "In your eye it's a small bent chain, retinal, inside a large protein. One photon makes it snap straight, and that starts the signal. Your body makes retinal from vitamin A. The protein around it shifts the frequency a little, so the same small molecule can work in the rods and in all three kinds of cones.",
    ],
    see: {
      demo: { plot: "chainlevels" },
      guess: "Look only at the line called \"Gap up to the next level\". It tells you how much energy a photon has to bring to be absorbed. Read it for a chain of 4 carbon atoms. Will it be larger or smaller for 12?",
      saw: "It falls from 1.24 to 0.48, in the unit of this graph. A longer chain needs photons of less energy, which means light of a lower frequency. That's how the light it absorbs moves from ultraviolet into the light we can see.",
    },
    plan: [
      "How long a run do the electrons have? Longer means a lower frequency.",
      "Find the light that's absorbed: ultraviolet, violet, blue, and so on toward red.",
      "Take that away from white light.",
      "What's left is the color you see. If only ultraviolet is absorbed, it's clear.",
    ],
    say: {
      ask: "Why are carrots orange?",
      points: ["Their pigment is a long chain that electrons can run along", "A long run means a low frequency, low enough to reach blue light", "Blue is absorbed and doesn't come back", "What's left of white light looks orange"],
      model: "Carrots contain a molecule with a long chain of atoms, and some of its electrons can run along the whole chain. In small molecules the electrons absorb only ultraviolet. A longer run means a lower frequency, and here it's low enough to absorb blue light. So the blue is taken out of the white light, and what comes back to me looks orange.",
    },
    step: "Why it can catch light you see",
    before: { lesson: "resonance", what: "why something that can swing responds best to one frequency" },
    make: catching,
  },
];

export const coach: LessonCoach = {
  lesson: "color", mistakes, ideas,
  questions: {
    // The night crew of a ship reads its charts by deep red light. Why red?
    f7k743: {
      idea: "day-and-night", level: 1, options: [{ mistake: "red-is-seen-best" }, null, { mistake: "red-is-seen-best" }],
      solution: ["The crew has two jobs: read the chart now, and see well in the dark right afterward.", "They read with their cones. Those still respond to deep red if it's bright enough, with about 9 percent of their best sensitivity at 650 nm.", "In the dark they see with their rods. At 650 nm those have about a tenth of one percent, so red light hardly touches their pigment.", "So the red light works for the one team and leaves the other alone."],
      sense: "After white light they'd be nearly blind on deck for many minutes.",
    },
    // How many kinds of color-sensing cells do most people have?
    "11auym5": {
      idea: "three-signals", level: 1, options: [{ mistake: "color-in-the-light" }, null, { mistake: "all-in-the-rainbow" }],
      solution: ["Three lamps are enough to imitate nearly every color. So the eye can only be taking three numbers from any light.", "Each number comes from one kind of cone: how strongly it responds.", "So there are three kinds, which do best near 420, 530 and 560 nm. You see thousands of colors by comparing these three, not by having thousands of kinds of cells."],
      sense: "It's like three dials with a hundred marks each. Together they have a million settings.",
    },
    // A color is 4 R + 5 G + 1 B. Your friend uses O, G and B, where R = O − ½ G. How much green does your friend need?
    y2rxc3: {
      idea: "change-lamps", level: 1,
      typed: [
        { value: 5, why: "You only wrote O in place of R. But the orange lamp brings green along, half a part for each part, and you have to take that off.", mistake: "changed-the-name-only", work: ["4 O + 5 G + 1 B"] },
        { value: 7, why: "The orange lamp already brings some green along, so you have to take that away, not add it.", mistake: "sign-slip", work: ["4 × ½ = 2", "5 + 2 = 7"] },
        { value: 4.5, why: "You took off the green from one part of orange, but there are 4 parts of it.", mistake: "stopped-early", work: ["5 − ½ = 4.5"] },
        { value: 4, why: "4 is how much orange your friend needs. The question asks for green.", mistake: "other-lamp", work: ["4 R becomes 4 O"] },
      ],
      solution: ["Wherever the recipe says R, put in O − ½ G.", "There are 4 of them: 4 R = 4 O − 2 G.", "Add the rest: 4 O − 2 G + 5 G + 1 B.", "Collect the green: 5 − 2 = 3. So the recipe is 4 O + 3 G + 1 B."],
      sense: "The orange lamp already brings 2 parts of green, so 3 more make the original 5.",
    },
    // A pure light of 500 nm needs −0.63 red. What happens when a screen tries to show it?
    fihip7: {
      idea: "color-map", level: 2, options: [{ mistake: "lamp-below-zero" }, { mistake: "amount-for-kind" }, null],
      solution: ["The −0.63 came from a real match: that much red had to shine on the pure light itself, and then green and blue could match it.", "A screen can't add red to the light outside. It can only turn its own red off.", "With no red, 0.62 green and 0.22 blue come close, but the color is paler. The red cones get more than the pure light would give them, because they respond to the green lamp too."],
      sense: "On the map the pure light is outside the screen's triangle. The best the screen can do is a dot on the edge of the triangle.",
    },
    // One light is 3 parts red and 1 part green. A second is 1 part red, 4 parts green and 1 part blue. What percent of the total is red?
    "14qwopk": {
      idea: "color-sums", level: 2,
      typed: [
        { value: 45.8, why: "You took the middle between 75 and 16.7 percent. But the second light brings 6 parts and the first only 4, so they don't count the same.", mistake: "equal-weights", work: ["(75 + 16.7) / 2 = 45.8"] },
        { value: 75, why: "That's the share in the first light alone.", mistake: "stopped-early", work: ["3 / 4 = 0.75"] },
        { value: 4, why: "4 is how many parts of red there are. The question asks for a percentage of all 10 parts.", mistake: "stopped-early", work: ["3 + 1 = 4"] },
        { value: 66.7, why: "You compared the red with the other parts. A share is part of the whole, and the whole includes the red.", mistake: "stopped-early", work: ["4 / 6 = 0.667"] },
      ],
      solution: ["Add lamp by lamp. Red: 3 + 1 = 4. Green: 1 + 4 = 5. Blue: 0 + 1 = 1.", "The whole is 4 + 5 + 1 = 10 parts.", "Red has 4 of the 10, which is 40 percent."],
      sense: "It's between 75 and 17 percent, and a little closer to the second light, which is the stronger one.",
    },
    // Which single wavelength of light looks purple?
    xs3bwk: {
      idea: "color-map", level: 1, options: [{ mistake: "all-in-the-rainbow" }, null, { mistake: "all-in-the-rainbow" }],
      solution: ["For purple the red cones and the blue cones have to respond strongly, and the green ones only a little.", "No pure light can do that. Where red cones respond well, green ones do too, and blue ones respond only at the other end.", "So purple takes two lights, one from each end of the rainbow. On the map it's on the straight line between them, where there's no pure light."],
      sense: "Violet, at about 400 nm, is a different color. It's more bluish than what a paint box calls purple.",
    },
    // Now do a match yourself. How many turns of red do you need?
    ekr49r: {
      idea: "solve-a-match", level: 2,
      typed: [
        { value: 3, why: "3 is the number of turns of the green lamp.", mistake: "other-lamp", work: ["g = 3"] },
        { value: 4, why: "You let the red lamp do all the work for the red cones. But the green lamp gives them some signal too, and the green cones have to fit as well.", mistake: "one-cone-matched", work: ["12 / 3 = 4"] },
        { value: 14, why: "You looked only at the green cones and left the green lamp off. Then the red cones would get far too much.", mistake: "one-cone-matched", work: ["14 / 1 = 14"] },
        { value: 6.5, why: "You added the signals of both kinds of cones, but each kind has to fit separately.", mistake: "one-cone-matched", work: ["(12 + 14) / (3 + 1) = 6.5"] },
      ],
      solution: ["Call the turns r and g. Red cones: 3 r + 2 g = 12. Green cones: r + 4 g = 14.", "The second line is easy to solve for r: r = 14 − 4 g.", "Put that into the first: 3 × (14 − 4 g) + 2 g = 12, so 42 − 10 g = 12, and g = 3.", "Then r = 14 − 12 = 2.", "Check. Red cones: 6 + 6 = 12. Green cones: 2 + 12 = 14."],
      sense: "Both numbers are above zero, so both lamps shine on the same side. That's normal for yellow.",
    },
    // A phone shows a yellow banana. What light is coming from the yellow area?
    "1m0fx2k": {
      idea: "three-signals", level: 1, options: [{ mistake: "color-in-the-light" }, { mistake: "one-cone-matched" }, null],
      solution: ["A screen has only red, green and blue dots. There's no yellow lamp in it.", "A real banana excites the red and the green cones strongly and the blue ones hardly at all.", "Red and green dots together do the same to your eye, so they look like the banana."],
      sense: "With the blue dots on as well, all three kinds of cones would respond, and the area would look white.",
    },
    // Mixing yellow and blue paint gives green. Mixing yellow and blue light gives nearly white. Why the difference?
    "1axwczx": {
      idea: "take-away", level: 1, options: [null, { mistake: "light-like-paint" }, { mistake: "light-like-paint" }],
      solution: ["Paint: start with white light. Yellow paint absorbs the blue part and blue paint absorbs the red part. Green is what they both leave behind.", "Light: yellow light excites the red and the green cones, and blue light excites the blue ones. On one spot all three respond, and that looks white.", "So paints take light away, and lamps add it."],
      sense: "You can tell the two apart by the brightness. These two paints mixed are darker than either one alone, and the two lights together are brighter than either one alone.",
    },
    // A person whose red cones are missing compares a mixture with a pure yellow. What do they see?
    "13zg9ic": {
      idea: "three-signals", level: 2, options: [null, { mistake: "other-eyes-see-more" }, { mistake: "other-eyes-see-more" }],
      solution: ["To most people the two look exactly alike. So all three signals are equal: red, green and blue.", "This person has only the green and the blue signal, and those two are still equal for both lights.", "Equal signals look the same. So the two lights look alike to this person too."],
      sense: "A missing cone can only wipe out differences. It can't make a new one.",
    },
    // A chemist makes a much shorter chain than the one in retinal. What color will a glass of it probably have?
    "131ckjb": {
      idea: "catching-molecule", level: 2, options: [null, { mistake: "long-and-short" }, { mistake: "amount-for-kind" }],
      solution: ["Electrons run along the chain. A shorter run means a higher frequency, just like a shorter string.", "Retinal by itself absorbs light at the edge of violet. A much shorter chain absorbs light of a higher frequency than that, and that means ultraviolet.", "All the visible light gets through, so the glass looks clear."],
      sense: "Water, sugar and most other small molecules look clear for the same reason.",
    },
  },
};
