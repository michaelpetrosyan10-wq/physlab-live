/** The coach for "Color". See README.md in the folder above. */
import { fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "color-in-the-light", habit: "cause", name: "Put the color into the light",
    thinking: "A lemon is yellow and grass is green. In daily talk the color belongs to the thing, or to its light. So what looks yellow must send yellow light, and each color must have its own light and its own cell.",
    why: [
      "Put a drop of water on a white part of your phone screen and look at it closely. The drop works as a magnifier. You see red, green and blue dots and nothing else. Yet the screen shows you lemons, skin and sunsets.",
      "So one and the same yellow can come from pure light of 580 nm or from red and green together, with no 580 in it at all. The light is different and the color is the same. The color is what your eye and brain make of three signals.",
    ],
    fix: "Ask two questions and keep them apart: which light arrives, and which signals does it make in the three kinds of cone?",
    always: "Light first, then the three signals. The color comes last.",
  },
  {
    id: "all-in-the-rainbow", habit: "everyday", name: "Looked for every color in the rainbow",
    thinking: "The rainbow is taught as the list of all colors, from red to violet. So every color you can name should have its place there, with a wavelength.",
    why: [
      "Look for brown, pink, white or purple in a rainbow. None of them is there. Pink is red with white, brown is dim orange, and white needs light from more than one place in the rainbow.",
      "Purple is what you see when red cones and blue cones answer strongly and green cones little. One pure light cannot do this, because the green cones lie in between. Only red and blue together can.",
    ],
    fix: "Think of the rainbow as the edge of the map of colors. Most colors lie inside and are mixtures.",
    always: "The rainbow is only the edge of the color map. Most colors are mixtures.",
  },
  {
    id: "lamp-below-zero", habit: "limits", name: "Turned a lamp below zero",
    thinking: "The sums with colors work very well with negative numbers. So it seems that a lamp could do the same, if only its knob went far enough.",
    why: [
      "Think of eggs in a recipe. On paper you can write minus two eggs. In the kitchen, a bowl with fewer than no eggs does not exist.",
      "In a color match the minus has a real meaning, but another one: this lamp had to shine on the other side, onto the light you want to copy. A screen cannot add red to the world outside. The best it can do is to switch its red off, and then the color comes out too pale.",
    ],
    fix: "Read a negative amount as \"on the other side\". For a screen, take zero instead, and say what is wrong with the color you get.",
    always: "Minus means: shine it on the other side. A lamp can only add.",
  },
  {
    id: "amount-for-kind", habit: "names", name: "Took how much for which kind",
    thinking: "More light, more paint, more molecules: such a change is easy to see, so it seems that it could also turn one color into another.",
    why: [
      "Look at a lemon in the shade, then carry it into the sun. In the sun it sends perhaps ten times as much light to your eye. It is brighter, and it is still yellow, not orange and not green.",
      "The kind of color depends on proportions: how the three signals compare with each other. Make a light twice as bright, and all three signals double. Their proportions stay, and so does the place on the color map.",
    ],
    fix: "Ask whether the proportions change. If everything only gets more, the kind of color stays.",
    always: "Twice as much of everything is the same color, only brighter.",
  },
  {
    id: "light-like-paint", habit: "limits", name: "Mixed light as if it were paint",
    thinking: "You learned to mix colors with a paint box, and there yellow and blue make green. After years of that it feels like a law about colors themselves, so when light does something else, it seems to need a special excuse.",
    why: [
      "Look at a white wall in a dark room. It is dark. Switch on a lamp: brighter. Switch on a second lamp: brighter still. Adding light always gives more light. Now mix all the paints in the box. You get a dark brown mud, not white.",
      "So the two cannot follow the same rule. Paint works by swallowing. Blue paint swallows red, yellow paint swallows blue, and what neither of them takes is green. Lamps swallow nothing. They add.",
    ],
    fix: "Ask first: is light being added here, or is something being taken away? For paint and filters, list what each one swallows and see what is left.",
    always: "Lamps add, paint takes away. Decide which it is before you mix.",
  },
  {
    id: "equal-weights", habit: "adding", name: "Averaged without the amounts",
    thinking: "Two lights are mixed, so the result lies between them, and you took the middle. That is right when both bring the same amount.",
    why: [
      "Pour a cup of hot water into a full bath of cold water. The bath does not become half warm. The large part counts for more.",
      "Take 9 parts of pure red and 1 part of pure green. The middle would be 50 percent red. But there are 9 parts of red in 10 parts altogether, and that is 90 percent. Percentages may be averaged only when they are percentages of the same amount.",
    ],
    fix: "Add the parts themselves, lamp by lamp. Work out percentages only at the very end, from the sums.",
    always: "Add the parts first. Percent comes last.",
  },
  {
    id: "changed-the-name-only", habit: "part", name: "Changed the name and nothing else",
    thinking: "One lamp takes the place of another, so it seems enough to put the new letter where the old one was, and to leave all the rest of the recipe alone.",
    why: [
      "The orange lamp is not a red lamp. It brings some green along. Put 4 parts of it where 4 parts of red were, and you have brought in 2 parts of green that nobody asked for. The color would be too yellow.",
      "It is like cooking with salted butter where the recipe says butter. You take the same amount of butter, and then less salt from the jar.",
    ],
    fix: "Write the old lamp with the new ones, with all its parts, and put this whole sum into the recipe. Then collect the parts.",
    always: "Put in the whole sum, not only the new letter. Then collect.",
  },
  {
    id: "sign-slip", habit: "direction", name: "Crossed the equals sign unchanged",
    thinking: "Something went over to the other side of the equals sign, and it stayed what it was: a plus stayed a plus, or a times stayed a times. It is a small step, and a sign is a small mark.",
    why: [
      "Think of a scale with two pans. If you take a weight off the left pan and want to keep the balance, the right pan must get lighter too. So what stood on the left as plus appears on the right as minus.",
      "Test it with colors. If orange is red and some green, then red must be orange with some green taken away. Red as orange and still more green would be nearly yellow.",
    ],
    fix: "Say in words what the step does: which color gets less, which one more? Then check the result in the first equation.",
    always: "Across the equals sign plus turns to minus, and times to divided by.",
  },
  {
    id: "one-cone-matched", habit: "part", name: "Looked at only one of them",
    thinking: "You got one thing right, such as one kind of cone, one lamp or one layer of color, and left the other out. That is half of the work, and it can feel like all of it, because everything does fit there.",
    why: [
      "One kind of cone is color blind by itself. A dim light that it catches well and a bright light that it catches badly give the very same signal. At dusk you see with one kind of cell, the rods, and everything is gray.",
      "So a match in the red cones alone says nothing yet. The green cones still have their say, and if they get different signals, you see the difference at once. With lamps it is the same: each one is caught by both kinds of cone, so no lamp can be left out of the sum.",
    ],
    fix: "Write one line for each kind of cone that counts. A match has to fit in all of them at once.",
    always: "One equation for each kind of cone, and all of them must fit.",
  },
  {
    id: "other-eyes-see-more", habit: "cause", name: "Thought a missing cone adds a difference",
    thinking: "Someone with other eyes sees the world differently. That is true, and from there it is a short step to think that a missing cone changes every signal, or lets this person see differences where you see none.",
    why: [
      "Take a photo and turn it to black and white. Two patches that were exactly equal in the color photo are still equal. Some that were different, such as a red and a green one, may now look alike.",
      "Taking a signal away can only wipe out differences. It never makes a new one. If the red, green and blue signals of two lights are equal, then the green and blue ones alone are equal too.",
    ],
    fix: "Compare the two lights signal by signal, only with the cones that this person has. Any difference must show up in one of those.",
    always: "Fewer kinds of cone, fewer differences. Never more.",
  },
  {
    id: "red-is-seen-best", habit: "everyday", name: "Thought that red is seen best",
    thinking: "Red is used for warning lights, brake lights and stop signs. So it seems that red must be the light that eyes see best or that goes farthest.",
    why: [
      "Red is a signal because we agreed on it, and because it stands out against green and gray. It is not where the eye is strongest. Of equally strong lights a yellow-green one looks brightest by day, and a deep red one of 650 nm needs about ten times the power to look as bright.",
      "At night it is far worse. The rods hardly answer to deep red at all, only about one part in a thousand of their best. That is why red things turn black at dusk, and why deep red light hardly harms your night vision.",
    ],
    fix: "Look at the two curves of the lesson: cones best at about 560 nm, rods best at about 500 nm, and red far out on the slope of both.",
    always: "Best by day is yellow-green, best at night blue-green. Never red.",
  },
  {
    id: "one-eye-one-way", habit: "names", name: "Took day eyes and night eyes for one",
    thinking: "It is one eye, so it seems to work in one way, just better in strong light and worse in weak light. Then colors would only get dimmer at night, all of them alike.",
    why: [
      "Go into a garden at dusk and watch a red and a blue flower. By day they were equally bright. Now the red one is nearly black and the blue one still glows. A single kind of cell could not turn around which of two things is brighter.",
      "There are two teams. Cones work in good light, tell colors apart and are packed in the middle of your view. Rods work in dim light, see only gray, are best in blue-green, and are missing in the very middle.",
    ],
    fix: "Ask first how much light there is. Then you know which team is at work, and what it can and cannot do.",
    always: "Bright or dim? First decide: cones or rods.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you have is right as far as it goes, and it took work to get there. But one more step, or a second condition, stands between it and the answer.",
    why: [
      "In the sum of two lights you may have found 4 parts of red. The question asked for percent. There is no way to see from the 4 alone whether that is much or little. Out of 5 parts it would be 80 percent, out of 40 only 10.",
      "The same in a match. From one equation you get a = 13 − 3 b. That is true, and it is not yet a number.",
    ],
    fix: "Say what your number counts and in which unit. Then read the last sentence of the question again.",
    always: "Name your number: parts, percent or turns? Then compare with the question.",
  },
  {
    id: "other-lamp", habit: "reading", name: "Gave the number of another lamp",
    thinking: "There are several lamps in the question and several numbers in the work. You found a right number, and it belongs to the lamp beside the one that was asked for.",
    why: [
      "The numbers all look alike, and nothing in a 3 says that it means green. So it is easy to stop at the first one that comes out. In a pair of equations that is often not the one you want.",
      "A label helps. Write \"g = 3 turns of green\" and not only \"3\". Then you see at once that red is still missing.",
    ],
    fix: "Write the name of the lamp beside every number, and underline in the question which lamp is meant.",
    always: "Write the lamp beside each number. Which one is asked for?",
  },
  {
    id: "long-and-short", habit: "direction", name: "Turned long and short around",
    thinking: "Two things turn around on the way from the chain to the color: a longer chain means a lower frequency, and what is caught is not what you see. Turn one of them the wrong way, and the answer flips.",
    why: [
      "Take a ruler and let it stick out over the edge of a table. Pluck it. The longer the part that sticks out, the slower it swings. Long means low, for rulers, strings and electrons in a chain.",
      "Low frequency is the red end of light, and high frequency is the violet end and beyond. So a short chain catches ultraviolet, which nobody sees, and the stuff looks clear. Make the chain longer, and what it catches moves into violet, then blue.",
    ],
    fix: "Go in steps: long chain, low frequency, so toward red. Then ask separately what is left for the eye.",
    always: "Longer run, lower note: caught light moves from ultraviolet toward red.",
  },
  {
    id: "caught-is-seen", habit: "cause", name: "Took the caught color for the seen one",
    thinking: "The pigment answers to one kind of light, so it seems that it must have that color. The word \"blue pigment\" sounds as if both were the same.",
    why: [
      "What a thing catches is gone. It has been swallowed and never reaches your eye. You see the rest.",
      "A carrot is the proof. Its orange stuff catches blue light, and that is exactly why it does not look blue. The pigment of the rods catches green best and lets red and blue pass, and it looks purple.",
    ],
    fix: "Start with white light, cross out what is caught, and see what is left over. That is the color you see.",
    always: "Caught light is gone. You see what is left.",
  },
];

const dayAndNight = fromCases({
  1: [
    (r) => {
      const [red, blue] = r.pick([["a red rose", "a blue cornflower"], ["a red car", "a blue car"], ["a red ball", "a blue ball"], ["a red mailbox", "a blue door"]] as const);
      return {
        question: `In the afternoon ${red} and ${blue} look equally bright. What happens as it gets dark?`,
        right: ["The red one turns dark first, and the blue one still looks bright", "In dim light the rods take over. They answer well to blue and hardly at all to red."],
        wrong: [["The blue one turns dark first, because red is a strong color", "It is the other way around. For the eye at night red is almost no light at all.", "red-is-seen-best"], ["Both get darker evenly", "That would be so if one kind of cell did all the seeing. At dusk another kind takes over, with another taste.", "one-eye-one-way"]],
        solution: ["By day the cones work. For them the two were equally bright.", "As it gets dark the rods take over. They are best at about 500 nm, in blue-green.", "Red light lies far from that. So the red one fades to nearly black, while the blue one keeps its brightness for a while."],
        sense: "Try it on the next clear evening. It takes about half an hour.",
        because: "At 650 nm the rods keep a tenth of one percent of their best, and at 450 nm about 41 percent. So blue wins at night by a factor of several hundred.",
      };
    },
    (r) => {
      const [where, what] = r.pick([["by the light of the Moon", "the flowers in a garden"], ["in a room with only a little light from the street", "the backs of the books on a shelf"], ["under the stars, far from any lamp", "the tents of a camp"]] as const);
      return {
        question: `You look at ${what} ${where}. You can make out their shapes well, but not their colors. Why?`,
        right: ["Only the rods answer, and all rods are of one kind", "The light is too weak for the cones. One kind of cell can say how much, but not which color."],
        wrong: [["The colors are there, but too faint for the brain to name", "The brain does not even get them. No signal that tells colors apart leaves the eye.", "one-eye-one-way"], ["Moonlight and starlight have no colors in them", "They do. A camera that waits a minute takes a picture in full color.", "color-in-the-light"]],
        solution: ["To tell colors apart, the signals of different kinds of cone must be compared.", "In such dim light the cones are silent. Only the rods still answer.", "There is just one kind of rod, so there is nothing to compare. All that is left is lighter and darker: gray."],
        sense: "An old saying has it that at night all cats are gray.",
        because: "A long photograph of the same scene shows all the colors. So the light had them, and it was the eye that let them go.",
      };
    },
    (r) => {
      const who = r.pick(["An astronomer reads a star map", "The crew of a submarine works before going up on deck at night", "A photographer of owls checks the camera", "A sailor on night watch writes in the logbook"]);
      return {
        question: `${who} by dim, deep red light. What is it good for?`,
        right: ["The cones can read by it, and the rods hardly notice it", "So the rods stay ready for the dark. Bright white light would use up their pigment, and they need about half an hour to get it back."],
        wrong: [["It is the light that eyes see best, even when it is weak", "It is near the end of what we can see. The cones still manage with it when it is a bit stronger.", "red-is-seen-best"], ["It is dim, and any dim light would do just as well", "Dim white or blue light is caught by the rods, and they lose their pigment. The color matters, because rods and cones prefer different light.", "one-eye-one-way"]],
        solution: ["Two teams of cells are in play: cones for reading, rods for the dark afterwards.", "Deep red light is caught a little by the cones, and almost not at all by the rods.", "So one can read, and the rods keep their pigment. Afterwards the night vision is still there."],
        sense: "Cars and aircraft have used red instrument lights at night for the same reason.",
        because: "Compare the two curves at 650 nm: the cones are down to a tenth, the rods to a thousandth. No other visible color favors the cones so strongly.",
      };
    },
    (r) => {
      const place = r.pick(["a dark movie theater", "a cellar", "a cave", "a darkroom"]), wait = r.pick([15, 20, 25]);
      return {
        question: `You come from bright sun into ${place} and see almost nothing. After ${wait} minutes you see quite well, though nobody has turned on a light. What has happened in your eyes?`,
        right: ["Your rods have slowly got their pigment back", "Bright sun had bleached it. In the dark it comes back over many minutes, and then the rods take over from the cones."],
        wrong: [["Your pupils have opened wide, and that is all", "They open within seconds, and that gives perhaps ten times more light. In the end you see light many thousands of times weaker than at first, and that takes many minutes.", "stopped-early"], ["Your cones have become more sensitive all the time", "The cones are done after a few minutes. Then the rods go on and pass them.", "one-eye-one-way"]],
        solution: ["In the sun the pigment in the rods was used up, so at first only the cones answer.", "The cones reach their best within a few minutes, and that is not very good.", "The rods recover slowly. After about eight minutes they are better than the cones, and they go on improving for half an hour."],
        sense: "In the end you can see light hundreds of times weaker than your cones ever could.",
        because: "The colors tell it too. In the first minutes you may still name some colors, and in the end everything is gray. So another team has taken over.",
      };
    },
  ],
  2: [
    (r) => {
      const thing = r.pick(["a faint star", "the Andromeda galaxy, a faint patch in the sky", "a faint comet"]);
      return {
        question: `At night you notice ${thing} from the corner of your eye. You look straight at it, and it is gone. You look a little to the side, and it is back. Why?`,
        right: ["The light is too weak for the very center of your view", "There are only cones in the center. Beside it there are many rods, and they still catch the light."],
        wrong: [["The eye gets tired of looking at one spot", "It vanishes at once, not after a while. And it comes back as soon as you look past it.", "one-eye-one-way"], ["When you look straight at it, its light misses the pupil", "Then you could not see bright stars straight on either, and you can.", "one-eye-one-way"]],
        solution: ["When you look straight at something, its picture falls on the fovea.", "The fovea is packed with cones and has no rods. For cones this light is too weak.", "Look a little to the side, and the picture falls on a place with many rods. They answer, and you see it again."],
        sense: "Everyone who uses a telescope learns this trick: look past the thing you want to see.",
        because: "A bright planet does not vanish when you look at it. So nothing blocks the way, and only weak light has this trouble.",
      };
    },
    (r) => {
      const thing = r.pick(["the Orion Nebula", "a cloud of gas around a dying star", "the Lagoon Nebula"]);
      return {
        question: `Photographs show ${thing} in glowing red and blue. Someone looks at it through a good telescope and sees a gray mist. Who is right?`,
        right: ["Both, for the colors are there but too faint for the cones", "The rods see the mist, and they have no color. A camera waits for minutes and collects enough light."],
        wrong: [["The eye, for the cloud is gray and the photograph is painted", "Its light, spread out by a prism, has a strong red line of hydrogen. The colors are measured.", "color-in-the-light"], ["The photograph, for a better telescope would show the colors", "A telescope makes it larger, but each patch of it does not get brighter for the eye. So the cones stay silent, however good the lenses are.", "amount-for-kind"]],
        solution: ["The light of the cloud does contain red and blue.", "But it is spread thinly, and there is too little of it for the cones to answer.", "The rods answer, and they know only gray. A camera can add up light for minutes, and then the colors appear."],
        sense: "Such pictures show what we would see if our cones were much more sensitive.",
        because: "A few of the brightest clouds do show a hint of green in very large telescopes. That is just where enough light comes together for the cones.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), color = r.pick(["red", "green", "blue", "yellow"]);
      return {
        question: `${who} looks straight ahead while you bring a ${color} card in slowly from behind, on the side. ${who} says "Something is moving there" long before being able to name the color. Why?`,
        right: ["At the edge of the view there are many rods and very few cones", "Rods report that something moves. For the color, cones of different kinds are needed."],
        wrong: [["The color of the card is weaker when it is seen from the side", "The card sends the same light in all directions. What differs is the place in the eye where it lands.", "color-in-the-light"], ["The brain needs more time for colors than for movement", "Hold the card still at the edge and wait. The color does not come, however long you wait.", "one-eye-one-way"]],
        solution: ["Light from the side falls on the edge of the retina.", "There the rods are many and the cones are few.", "The rods notice the movement. Only when the card has come nearer to the center do enough cones see it, and then the color is there."],
        sense: "You never notice this gap in daily life. You turn your eyes to whatever moves, and then you see its color.",
        because: "Do the same with a very large card, and its color can be named earlier. Then enough of the few cones at the edge get light.",
      };
    },
    {
      question: "In a hallway two emergency signs glow weakly by themselves, one red and one green. By day both look equally bright. The power fails, and after ten minutes in the dark you look for the way out. Which sign is easier to see?",
      right: ["The green one, because rods answer better to green", "After ten minutes in the dark the rods do the seeing. They are best in blue-green and hardly answer to red."],
      wrong: [["The red one, because red is the color of warning", "That is a habit of people, not of eyes. For rods a red sign is almost black.", "red-is-seen-best"], ["Both alike, because they were equally bright by day", "By day the cones compared them. In the dark other cells do it, and they compare differently.", "one-eye-one-way"]],
      solution: ["By day the cones judge, and for them the signs were equal.", "After ten minutes in the dark the rods have become better than the cones.", "The rods are best at about 500 nm. Green lies close to that and red lies far away, so the green sign looks much brighter."],
      sense: "In many countries emergency exits are marked in green.",
      because: "Read the graph of the lesson at 530 and at 650 nm. For the rods it is 79 percent against a tenth of one percent.",
    },
    (r) => {
      const minutes = r.pick([12, 16, 20]);
      return {
        question: `Someone has sat in the dark for ${minutes} minutes and sees well. For five minutes the bright white room light goes on, then off again. What is it like after that?`,
        right: ["Almost blind again, and it takes many minutes to see well once more", "The light has bleached a good part of the pigment in the rods, and it comes back only slowly."],
        wrong: [["As before, because five minutes are too short to matter", "Filling the store of pigment takes much longer than emptying it. Five minutes of bright light use up a good part of it.", "one-eye-one-way"], ["As before after a few seconds, when the pupils have opened again", "The pupils do open quickly. The pigment does not come back so quickly.", "stopped-early"]],
        solution: [`During the ${minutes} minutes the rods had collected their pigment.`, "Bright white light is caught by it, and each caught photon uses up one molecule of it.", "The pigment comes back within many minutes, about half an hour for all of it. Until then the rods are weak."],
        sense: "That is why campers ask you not to shine a flashlight into their faces.",
        because: "Five minutes of deep red light do little harm. So it is the light caught by the rods that matters, and not the shock of a bright light.",
      };
    },
  ],
  3: [
    (r) => {
      const [w, cone, rod, name, factor] = r.pick([[650, "9%", "0.1%", "deep red", "nearly a hundred"], [620, "35%", "1.2%", "red", "about thirty"]] as const);
      return {
        question: `By day a ${name} lamp of ${w} nm and a green lamp of 530 nm are set so that they look equally bright. At ${w} nm the cones have ${cone} of their best sensitivity and the rods ${rod}. At 530 nm both have 79%. Now both lamps are dimmed equally until only the rods see them. What do the rods report?`,
        right: [`${capital(factor)} times as much signal from the green lamp as from the red one`, `To look equal by day, the red lamp has to send more light. That makes up for the ${cone} of the cones, but not for the ${rod} of the rods.`],
        wrong: [["Equal signals from both lamps", "Equal by day means equal for the cones. The rods weigh the two lamps differently.", "one-eye-one-way"], [`About ${w === 650 ? "790" : "66"} times as much signal from the green lamp as from the red one`, "That would be so if both lamps sent the same power. But the red one was turned up by day to look equal, and it still is.", "stopped-early"], ["More signal from the red lamp, because it sends more light", "It does send more. But the rods catch so little of it that this does not help.", "red-is-seen-best"]],
        solution: [`By day: the red lamp is seen with ${cone} and the green one with 79%. To look equal, the red one sends 79 / ${parseFloat(cone)} = ${num(79 / parseFloat(cone))} times as much light.`, `At night: the rods have 79% for green and ${rod} for red, so green has 79 / ${parseFloat(rod)} = ${num(79 / parseFloat(rod))} times the effect, light for light.`, `The red lamp sends ${num(79 / parseFloat(cone))} times as much, so what is left is ${num(79 / parseFloat(rod))} / ${num(79 / parseFloat(cone))} = ${num(parseFloat(cone) / parseFloat(rod), 2)} times.`],
        sense: "This is the garden at dusk, now with numbers.",
        because: `The 79% is the same for both and drops out. What decides is only how much worse the rods are than the cones at ${w} nm: ${cone} against ${rod}.`,
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} has no working cones at all, only rods. How does ${who} see in bright sunshine?`,
        right: ["Badly, because so much light is too much for rods", "In bright light the rods are used up, so it only dazzles. They also know no color, and the fovea has none of them."],
        wrong: [["Like everyone else, only without color", "In sunshine the rods have almost no pigment left. The seeing by day is done by cones, and they are missing.", "one-eye-one-way"], ["Better than others, because rods are more sensitive", "That helps at night. By day so much light is far too much for them.", "one-eye-one-way"]],
        solution: ["Bright light bleaches the pigment of the rods faster than it can come back. So they hardly work, and the light dazzles.", "All rods are of one kind, so no colors can be told apart.", "The fovea, where others see most sharply, has cones only. For this person that spot is blind, and reading is hard."],
        sense: "Such people exist, about one in 30,000 to 50,000. They wear very dark glasses by day and see well at night.",
        because: "On one island in the Pacific many people have this, and some of them prefer to go fishing at night, when they see as well as anyone.",
      };
    },
    {
      question: "You measure how a person gets used to the dark. With most people the curve first drops quickly, stands still at about five minutes, and then drops again from about eight minutes on. With this person it stops at the first level and never drops again. What is wrong?",
      right: ["The rods do not work", "The first drop belongs to the cones, and the second one to the rods. The second is missing, so this person is blind at night."],
      wrong: [["The cones do not work", "Then the first quick drop would be missing, and the second one would be there.", "one-eye-one-way"], ["The pupils do not open wide enough", "That would shift the whole curve a little. It could not take away the second drop.", "stopped-early"]],
      solution: ["The curve has two parts, because two kinds of cell recover at different speeds.", "The quick first part is made by the cones. They reach their best within a few minutes.", "The slow second part is made by the rods, which pass the cones after about eight minutes. If it is missing, the rods are not doing their work."],
      sense: "Doctors use just this test. Too little vitamin A is one of the causes, and then it can be cured.",
      because: "Test this person with deep red light, which only cones see, and the curve looks like everyone's. The difference shows only with light that rods can catch.",
    },
    {
      question: "By day two patches match perfectly: a pure yellow light, and a mixture of red and green light. Now both are dimmed equally until it is almost dark. Do they still look equally bright?",
      right: ["Not in general, because the match was not made for rods", "The match made the signals of the three cones equal. Now the rods judge, and they are a fourth kind of cell with another curve."],
      wrong: [["Yes, for a match stays a match when both sides are dimmed equally", "That rule holds as long as the cones do the seeing. When the rods join in, it breaks down.", "one-eye-one-way"], ["Yes, because the two lights are the same", "They only look the same to three kinds of cone. A prism shows how different they are.", "color-in-the-light"]],
      solution: ["In the match three signals were made equal, one for each kind of cone.", "Dimming both lights equally keeps them equal for the cones, all the way down.", "But in the dark the rods take over. They catch the pure yellow and the green in the mixture differently, and nothing says that these two signals are equal."],
      sense: "That is why the rules of adding colors come with a condition: enough light for the cones, and not so much that it dazzles.",
      because: "Put in numbers: the rods have 15 percent at 580 nm, 64 percent at 540 nm and 0.2 percent at 640 nm. A mixture with some 540 in it can easily look brighter to them.",
    },
  ],
});

const threeSignals = fromCases({
  1: [
    (r) => {
      const [thing, right, a, b, tail] = r.pick([["a lemon", "Red and green light", "Yellow light of 580 nm", "Red, green and blue light", "Red cones answer strongly, green cones too, and blue cones hardly at all. That is what a lemon does to them as well."], ["a sheet of white paper", "Red, green and blue light", "White light like that of the Sun, with every wavelength", "Red and green light", "All three kinds of cone answer strongly. That is what sunlight on white paper does as well."], ["a purple plum", "Red and blue light", "Violet light of 420 nm", "Red and green light", "Red and blue cones answer, and green cones little. That is what a plum does to them as well."], ["a blue-green sea", "Green and blue light", "Blue-green light of 495 nm", "Red and blue light", "Green and blue cones answer strongly and red cones less. That is what such water does to them as well."]] as const);
      return {
        question: `A phone shows ${thing}. You put a strong magnifier on that part of the screen. What light comes from there?`,
        right: [right, `A screen has only red, green and blue dots. ${tail}`],
        wrong: [[a, "The dots cannot make such light. The screen copies the effect on your eye, not the light of the thing.", "color-in-the-light"], [b, "That would look like another color. Go through the three kinds of cone and see which of them would answer.", "one-cone-matched"]],
        solution: ["A screen has only three kinds of dots: red, green and blue.", `To show ${thing}, it must give your three kinds of cone the same signals as the real thing.`, `${tail.split(". ")[0]}. ${right} does that.`],
        sense: "The light of the screen and the light of the real thing are different, and you cannot tell.",
        because: "Hold a prism before the screen, and only three patches of light appear, whatever picture it shows.",
      };
    },
    (r) => {
      const device = r.pick(["A television", "A phone", "A projector in a classroom", "A video wall in a stadium"]);
      return {
        question: `${device} shows millions of colors and has only three kinds of lamp. Why are three enough?`,
        right: ["Most eyes have three kinds of cone, so a color is just three numbers", "Three knobs are enough to set three signals."],
        wrong: [["Every light in nature is made of red, green and blue", "Sunlight has every wavelength in it, in smooth order. The three belong to our eyes and not to the light.", "color-in-the-light"], ["The rainbow has three main colors, and the rest are mixtures of them", "The rainbow has no steps in it. Pure yellow light contains no red and no green.", "all-in-the-rainbow"]],
        solution: ["Whatever light comes in, the eye keeps only three numbers of it: how strongly each kind of cone answers.", "So a lamp set does not need to copy the light. It only has to copy three numbers.", "For three numbers one needs three knobs, and that is three kinds of lamp."],
        sense: "A television for animals with two kinds of cone would do with two kinds of lamp.",
        because: "People with only two kinds of cone need just two lamps to match any light. So the number of lamps follows the number of cones.",
      };
    },
    (r) => {
      const [kind, best, far] = r.pick([["green", 530, [460, 610, 620]], ["red", 560, [460, 480, 640]], ["blue", 420, [470, 480, 490]]] as const), other = r.pick(far);
      return {
        question: `One single ${kind} cone reports a weak signal. What does that tell about the light?`,
        right: ["Not which color it is", `It may be dim light near ${best} nm, or bright light far from it. One signal cannot tell these two apart.`],
        wrong: [[`It is dim ${kind} light`, "It could be. But bright light that this cone catches badly gives just the same weak signal.", "one-cone-matched"], [`It is light of about ${other} nm, where this cone answers weakly`, "It could be. But dim light at the best wavelength gives just the same signal.", "one-cone-matched"]],
        solution: ["A photon is either caught or not. The wavelength changes only the chance of it.", "Afterwards the cone does not know what it has caught. It only counts.", "So a small count can mean little light or badly caught light. To know the color, the counts of different kinds of cone must be compared."],
        sense: "At night you live with one kind of cell, and the world is gray.",
        because: "Take any two wavelengths. You can always set the brightness of the second so that this one cone catches equally many photons from both.",
      };
    },
  ],
  2: [
    (r) => {
      const [tool, tells] = r.pick([["A prism, which spreads light by wavelength", "One light stays a single narrow patch of yellow, and the other splits into a red and a green patch."], ["A deep red filter, which lets only light beyond 620 nm pass", "The pure yellow is stopped completely, and the red part of the mixture gets through."], ["A narrow filter that lets only light of 580 nm pass", "The pure yellow gets through, and the mixture is stopped completely."]] as const);
      return {
        question: "On a wall there are two yellow patches that look exactly alike. One is pure light of 580 nm, the other a mixture of 640 nm and 540 nm. How can you find out which is which?",
        right: [tool, tells],
        wrong: [["Look longer and more closely, until your eye finds the difference", "All three signals are equal in both. There is nothing in your eye that could find a difference, however long you look.", "color-in-the-light"], ["Make both patches twice as bright, so that the difference shows", "All signals double on both sides and stay equal. Matched lights stay matched.", "amount-for-kind"]],
        solution: ["Alike means that all three kinds of cone give equal signals for both patches.", "So the eye alone can never tell them apart, and making both brighter does not help.", `You need something that treats wavelengths differently. ${tells}`],
        sense: "Two lights that differ and look the same are called metamers. A screen could not work without them.",
        because: "After such a tool the lights that reach your eye are no longer equal for the cones, and then you see it at once.",
      };
    },
    (r) => {
      const [gone, two] = r.pick([["red", "green and blue"], ["green", "red and blue"], ["blue", "red and green"]] as const), light = r.pick(["a pure yellow light", "the light of a pale blue sky", "sunlight on a leaf"]), who = r.pick(PEOPLE);
      return {
        question: `Three lamps are set so that to most people their mixture looks exactly like ${light}. ${who} has no ${gone} cones. What does ${who} see?`,
        right: ["The two look alike, because the match holds for these eyes too", `The match made all three signals equal, so the ${two} ones are equal too.`],
        wrong: [["The two look different, because the match was made for other eyes", `It was made for all three kinds of cone. ${who} has two of them, and in those the signals are equal.`, "other-eyes-see-more"], [`The mixture has a tint of ${gone}, because ${who} cannot see that part`, "Whatever the two look like, they look the same, for both make the same two signals.", "other-eyes-see-more"]],
        solution: ["To most people the lights look alike, so the signals in the red, the green and the blue cones are equal for both.", `${who} has only the ${two} cones. Those two signals are equal as well.`, "Equal signals look the same. A missing cone can only take differences away."],
        sense: `The other way around it fails: ${who} finds matches that look wrong to most people.`,
        because: `Suppose ${who} did see a difference. Then the ${two} cones would have to give different signals for the two lights, and then the match would have failed for everyone.`,
      };
    },
    (r) => {
      const shop = r.pick([["a jacket and trousers", "in the shop"], ["a cushion and a sofa", "under the lamp of the store"], ["wall paint and curtains", "in the evening by lamplight"], ["a hat and gloves", "under the lights of a mall"]] as const);
      return {
        question: `You buy ${shop[0]} that match perfectly ${shop[1]}. In daylight they clearly do not match. How can that be?`,
        right: ["The two dyes swallow different parts of the light", "Under that lamp the rest happened to give equal signals. Another lamp changes what comes back from each of them, and the three signals are no longer equal."],
        wrong: [["One of the two has changed its color on the way home", "Take them back under the old lamp, and they match again.", "color-in-the-light"], ["Daylight is brighter, and in bright light you see differences better", "Even a weak ray of daylight shows it. What matters is which wavelengths the light has, not how much there is.", "amount-for-kind"]],
        solution: ["What reaches your eye is the light of the lamp, less what the dye swallows.", "Two dyes can swallow quite different parts, and still the remaining light may give the same three signals. That is a match by luck, for this one lamp.", "Daylight has other proportions of the wavelengths. Now the remains differ, and so do the three signals."],
        sense: "That is why people carry clothes to the shop window before they buy.",
        because: "If the two dyes swallowed exactly the same wavelengths, they would match under every lamp. They do not, so their light must differ.",
      };
    },
    (r) => {
      const [thing, on] = r.pick([["A red ball", "on a green lawn"], ["A ripe red cherry", "among green leaves"], ["A red toy", "on green grass"]] as const);
      return {
        question: `${thing} lies ${on}. Dogs have two kinds of cone, one best near 430 nm and one near 555 nm. Why does a dog have a hard time finding it by its color?`,
        right: ["One kind of cone catches both the red and the green light", "So there is nothing to compare. Red and green can give this one kind the same signal, and the other kind answers to neither."],
        wrong: [["A dog sees no red light at all, so the thing is invisible", "Its cones near 555 nm do catch red, only weakly. The dog sees a thing there, with the same color as the leaves and the grass.", "other-eyes-see-more"], ["A dog has worse eyes and sees everything in gray", "Blue and yellow it tells apart very well, because its two kinds of cone answer to them differently.", "other-eyes-see-more"]],
        solution: ["To tell two colors apart, at least two kinds of cone must compare them.", "For light beyond about 530 nm only one of the dog's two kinds answers.", "Red and green then differ for it only in strength, and that is lighter or darker. The same strength looks the same."],
        sense: "A blue ball on the lawn is easy for a dog. Toys are often blue for this reason.",
        because: "It is the same with people who lack red or green cones: for them, too, red and green things of the same brightness can look alike.",
      };
    },
  ],
  3: [
    (r) => {
      const [animal, fourth] = r.pick([["Many birds", "ultraviolet"], ["Goldfish", "ultraviolet"], ["Pigeons", "ultraviolet or violet"]] as const);
      return {
        question: `${animal} have four kinds of cone, one of them for ${fourth} light. What would our color television look like to them?`,
        right: ["Many things on it would have the wrong color", "The screen is made to copy three signals of our cones. The fourth one is not copied, and theirs have other curves."],
        wrong: [["Just like the real world, for a good picture is good for everyone", "The screen does not copy the light. It copies the effect on three kinds of human cone.", "color-in-the-light"], ["Like the real world, but a little paler", "It is not only paler. Things that differ in the fourth signal all look alike on the screen, and others are quite off.", "other-eyes-see-more"]],
        solution: ["Our screens set three lamps so that three human cones get the right signals.", "An eye with four kinds of cone takes four numbers from the light. Three lamps can set only three of them.", "The fourth number comes out by chance. So a flower, a leaf and a wing on the screen look different to them from the real ones."],
        sense: "A television for them would need four kinds of lamp.",
        because: "Turn it around: a screen with two lamps would do for a person with two kinds of cone, and it would look wrong to you.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} has all three kinds of cone, but the red pigment is best at 550 nm and not at 560. Most people have matched a pure yellow with a mixture of red and green. Does this match hold for ${who}?`,
        right: ["No, because these red cones weigh the lights differently", "They have another curve, so they catch the red lamp, the green lamp and the pure yellow in other proportions. The two will not look the same."],
        wrong: [["Yes, for someone with fewer or weaker cones never sees more differences", "That holds for a missing cone. Here none is missing. One has a different curve, and it can disagree with a match that others made.", "other-eyes-see-more"], ["Yes, because the two lights are the same yellow", "They are different lights. They look the same only to eyes with certain curves.", "color-in-the-light"]],
        solution: ["The match was set so that three certain curves give equal signals for both lights.", `Two of the three kinds of cone that ${who} has are the usual ones, so those two signals are equal.`, "The third kind has a curve shifted by 10 nm. It catches the deep red worse than usual, and the two lights now give it different signals.", `${who} would ask for more red in the mixture.`],
        sense: "This is how doctors find such eyes: they let people set the red and green for a yellow themselves.",
        because: `If the red cones were missing altogether, there would be no signal to disagree. Here they are there, and they report something else than the usual ones would.`,
      };
    },
    {
      question: "Two lights look clearly different to most people. To someone without red cones they look exactly alike. In which signals do the two lights differ?",
      right: ["Only in the signal of the red cones", "For that person the green and blue signals must be equal, so only the red one is left to differ."],
      wrong: [["In all three, or they would not look so different", "If the green or the blue signal differed, the person without red cones would see it too.", "other-eyes-see-more"], ["In the red and the green signal, because these two curves lie close together", "Close together is not the same. A different green signal would be noticed by this person too, whose green cones are fine.", "other-eyes-see-more"]],
      solution: ["To the person without red cones the lights look alike. So the green and the blue signals are equal for both.", "To most people they look different. So at least one of the three signals must differ.", "The only one left is the red one."],
      sense: "With many such pairs the true curves of the pigments were found, long before anyone could measure a single cone.",
      because: "Suppose the green signals differed. Then the person without red cones, who has good green cones, would notice it. So they cannot differ.",
    },
    {
      question: "The sensor of a camera is made of millions of equal cells that all answer to light in the same way. How can it take color pictures?",
      right: ["Tiny color filters sit over the cells, and neighbors are compared", "One kind of cell is color blind. With red, green and blue filters it becomes three kinds of cell."],
      wrong: [["Each cell measures the wavelength of the light that falls on it", "A cell only counts what it catches. Like a single cone, it does not know which color it was.", "one-cone-matched"], ["The computer in the camera works out the colors from light and dark", "From one signal there is no way back to a color. A red and a blue thing can give the same gray.", "one-cone-matched"]],
      solution: ["A cell counts the photons it catches. From one count nobody can say which color it was.", "To know a color, one has to compare at least three counts with different curves.", "So the makers put small filters over the cells, one lets red pass, one green, one blue. Each group of cells then works like the three cones of an eye."],
      sense: "Half of the filters are green, because the eye sees fine detail best in green light.",
      because: "Take the filters away, and the same sensor gives black and white pictures. Such cameras exist, and they need less light.",
    },
    {
      question: "Is there a pure light that makes only the green cones answer, and no others?",
      right: ["No, wherever they answer, the red or the blue ones answer too", "The curves overlap. At 530 nm, the best place for the green ones, the red cones still have 84 percent."],
      wrong: [["Yes, light of 530 nm, where the green cones are at their best", "There they are at their best, but the red cones catch it almost as well.", "one-cone-matched"], ["Yes, any green light, for that is what green cones are for", "The names of the cones are poor. They tell where a cone is strong, not that it is alone there.", "color-in-the-light"]],
      solution: ["Look at the three curves. The green one lies between the blue and the red one, and it overlaps both.", "At 530 nm the green cones have 100 percent and the red ones 84. Farther down, at 480 nm, the blue ones join in.", "So no light can excite the green cones alone, and nobody ever gets that pattern of signals from a light."],
      sense: "Tire your red and blue cones by staring at a purple patch, and then look at something green. It looks greener than any real light.",
      because: "If such a light existed, it would lie outside the curve of pure lights on the color map. All real lights lie inside.",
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
        { value: (100 * mine) / rest, why: `You compared ${name} with the other lamps. A share is a part of the whole, and the whole includes the ${name} itself.`, mistake: "stopped-early", work: [`${mine} / ${rest} = ${num(mine / rest)}`] },
        { value: 100 / light.filter(Boolean).length, why: "You gave every lamp the same share. They are not turned up equally.", mistake: "equal-weights", work: [`100 / ${light.filter(Boolean).length} = ${num(100 / light.filter(Boolean).length)}`] },
        { value: mine, why: `${mine} is the number of parts. The question asks for percent of the whole.`, mistake: "stopped-early", work: [`${parts(mine)} of ${name}`] },
      ],
      typed: { unit: "%", hint: "Add up all the parts first. Which share of them is the one that is asked for?" },
      solution: [`Add all the parts: ${light.filter(Boolean).join(" + ")} = ${sum}.`, `${capital(name)} has ${mine} of them, so its share is ${mine} / ${sum} = ${num(share / 100)}, or ${num(share)}%.`],
      sense: "The shares of all the lamps add up to 100 percent. That is why two shares are enough to place a color on the map.",
      proof: () => counting([[light, 1]], which),
    };
  }
  const which = r.int(0, 2), name = LAMP_NAMES[which];
  if (level === 2) {
    const a = some(0, 6), b = some(0, 6), sum = a.map((n, i) => n + b[i]), all = total(sum), share = (100 * sum[which]) / all, [pa, pb] = [a, b].map((l) => (100 * l[which]) / total(l));
    if (total(a) < 2 || total(b) < 2 || total(a) === total(b) || !sum[which] || share > 90 || Math.abs(pa - pb) < 15) return null;
    return {
      question: `${stage} one lamp sends ${listed(a)}. A second lamp sends ${listed(b)}. Both shine on the same spot. What percent of the light there is ${name}?`,
      right: { value: share, why: `Lamp by lamp the sum is ${listed(sum)}, which is ${all} parts. ${capital(name)} has ${sum[which]} of ${all}, so ${num(share)}%.` },
      wrong: [
        { value: (pa + pb) / 2, why: `You took the middle between ${num(pa)}% and ${num(pb)}%. But the two lamps do not bring the same amount: ${total(a)} parts against ${total(b)}.`, mistake: "equal-weights", work: [`(${num(pa, 4)} + ${num(pb, 4)}) / 2 = ${num((pa + pb) / 2)}`] },
        ...(pa > 0 ? [{ value: pa, why: "That is the share in the first lamp alone. The second one shines on the spot as well.", mistake: "stopped-early", work: [`${a[which]} / ${total(a)} = ${num(pa / 100)}`] }] : []),
        ...(pb > 0 ? [{ value: pb, why: "That is the share in the second lamp alone. The first one shines on the spot as well.", mistake: "stopped-early", work: [`${b[which]} / ${total(b)} = ${num(pb / 100)}`] }] : []),
        { value: sum[which], why: `That is how many parts of ${name} there are. In percent of the whole it is another number.`, mistake: "stopped-early", work: [`${a[which]} + ${b[which]} = ${sum[which]}`] },
      ],
      typed: { unit: "%", hint: "Colors add part by part. Add the reds, the greens and the blues, and divide at the end." },
      solution: [`Add lamp by lamp: red ${a[0]} + ${b[0]} = ${sum[0]}, green ${a[1]} + ${b[1]} = ${sum[1]}, blue ${a[2]} + ${b[2]} = ${sum[2]}.`, `Altogether that is ${all} parts.`, `${capital(name)}: ${sum[which]} / ${all} = ${num(share / 100)}, so ${num(share)}%.`],
      sense: `Alone the two lamps have ${num(pa)}% and ${num(pb)}%. The mixture lies between, closer to the one that brings more light.`,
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
      question: `${stage} a light has ${listed(a)}. One turn of a knob adds ${listed(b)}. How many turns make the ${name} ${num(share)}% of the whole?`,
      right: { value: x, why: `After x turns ${name} has ${line(a[which], b[which])} of ${line(total(a), total(b))} parts. That is ${num(share / 100)} of the whole when x = ${num(x)}.` },
      wrong: [
        { value: middle, why: `You let the percent go evenly from ${num(pa)} to ${num(pb)}. But a turn brings ${total(b)} parts, and there are ${total(a)} already, so the two do not weigh the same.`, mistake: "equal-weights", work: [`(${num(share)} − ${num(pa, 4)}) / (${num(pb, 4)} − ${num(pa, 4)}) = ${num(middle)}`] },
        ...(b[which] ? [{ value: ((share / 100) * total(a) - a[which]) / b[which], why: `You kept the whole at ${total(a)} parts. Every turn makes the whole larger too.`, mistake: "stopped-early", work: [`${num(share / 100)} × ${total(a)} = ${num((share / 100) * total(a))}`, `${a[which] ? `(${num((share / 100) * total(a))} − ${a[which]})` : num((share / 100) * total(a))} / ${b[which]} = ${num(((share / 100) * total(a) - a[which]) / b[which])}`] }] : []),
        { value: sum[which], why: `That is how many parts of ${name} there are in the end. The question asks for the turns.`, mistake: "stopped-early", work: [`${num(sum[which])} of ${num(total(sum))} parts`] },
      ].filter((w) => w.value > 0.05),
      typed: { unit: "turns", hint: "Call the turns x. Write down how many parts of the color there are after x turns, and how many parts altogether." },
      solution: [`Call the turns x. Then ${name} has ${line(a[which], b[which])} parts, and the whole has ${line(total(a), total(b))} parts.`, `Wanted: ${line(a[which], b[which])} = ${num(share / 100)} × (${line(total(a), total(b))}) = ${line((share / 100) * total(a), (share / 100) * total(b))}.`, `Bring the x to one side and the plain numbers to the other: ${without(xs, " x")} = ${without(plain, "")}.${often === 1 ? "" : ` That is ${num(often)} x = ${num(round(plain[0] - plain[1], 8))}.`} So x = ${num(x)}.`, `Check: ${num(sum[which])} of ${num(total(sum))} parts is ${num(share)}%.`],
      sense: `Without the knob it is ${num(pa)}%, and the knob alone would give ${num(pb)}%. The wanted ${num(share)}% lies between.`,
      proof: () => solve((t) => { let mine = a[which], all = total(a); const dt = t / 500; for (let i = 0; i < 500; i++) { mine += b[which] * dt; all += total(b) * dt; } return (100 * mine) / all - share; }, 0, 50),
    };
  }
  // The rule of the balance point on the map.
  const x1 = r.pick([0.1, 0.15, 0.2, 0.25, 0.3]), x2 = round(x1 + r.pick([0.2, 0.25, 0.3, 0.35, 0.4]), 3), [m1, m2] = r.pick([[1, 3], [3, 1], [1, 4], [4, 1], [2, 3], [3, 2], [2, 8], [6, 2], [5, 1], [1, 5], [9, 3], [2, 6]] as const), at = (m1 * x1 + m2 * x2) / (m1 + m2), swap = (m2 * x1 + m1 * x2) / (m1 + m2);
  return {
    question: `On the color map the first light lies at x = ${x1} and the second one at x = ${x2}. Here x is the share of the first map lamp. Altogether the first light has ${parts(m1)} and the second ${parts(m2)}. Both shine on one spot. Where does the mixture lie, at which x?`,
    right: { value: at, why: `The first light brings ${m1} × ${x1} = ${num(m1 * x1)} and the second ${m2} × ${x2} = ${num(m2 * x2)} of that lamp. Together ${num(m1 * x1 + m2 * x2)} of ${m1 + m2} parts, and that is ${num(at)}.` },
    wrong: [
      { value: (x1 + x2) / 2, why: "That is the middle of the line. The mixture lies closer to the stronger light.", mistake: "equal-weights", work: [`(${x1} + ${x2}) / 2 = ${num((x1 + x2) / 2)}`] },
      { value: swap, why: "You gave each light the weight of the other. The mixture has to lie closer to the stronger one.", mistake: "other-lamp", work: [`(${m2} × ${x1} + ${m1} × ${x2}) / ${m1 + m2} = ${num(swap)}`] },
      { value: m1 * x1 + m2 * x2, why: "That is how many parts of that lamp there are. For the share, divide by all the parts.", mistake: "stopped-early", work: [`${num(m1 * x1)} + ${num(m2 * x2)} = ${num(m1 * x1 + m2 * x2)}`] },
    ],
    typed: { unit: "", hint: "Turn the shares back into parts, add them, and divide by all the parts." },
    solution: [`A share times all the parts gives the parts of that one lamp: ${x1} × ${m1} = ${num(m1 * x1)} and ${x2} × ${m2} = ${num(m2 * x2)}.`, `Together they are ${num(m1 * x1 + m2 * x2)} parts, out of ${m1} + ${m2} = ${m1 + m2}.`, `The share is ${num(m1 * x1 + m2 * x2)} / ${m1 + m2} = ${num(at)}.`],
    sense: `It lies between ${x1} and ${x2}, closer to the ${m1 > m2 ? "first" : "second"} light, which is the stronger one. Two weights on a stick balance at the same point.`,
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
      question: `With red, green and blue lamps a color is ${recipe(letters)}. ${who} has ${lamp} in place of the ${COLOR[old]} one. ${level === 1 ? `It is known that ${given}.` : `One match shows that ${given}.`} How much ${COLOR[side]} does ${who} need for the same color?${need < 0 || level === 2 ? " Give a minus if it has to shine on the other side." : ""}`,
      right: { value: need, why: `${recipe([[a, old]])} becomes ${recipe([[a, fresh], [-a * f, side]])}. With the ${recipe([[b, side]])} from before that leaves ${num(need)}.` },
      wrong: [
        { value: b, why: `You only wrote ${fresh} in place of ${old}. But the new lamp brings ${COLOR[side]} along, ${num(f)} for every part, and that has to be taken off.`, mistake: "changed-the-name-only", work: [`${recipe([[a, fresh], [b, side], [c, other]])}`] },
        { value: b + a * f, why: `The ${COLOR[side]} that the new lamp brings along has to be taken away, not added.`, mistake: "sign-slip", work: [level === 1 ? `${a} × ${num(f)} = ${num(a * f)}` : `${old} = ${recipe([[1, fresh], [f, side]])}`, `${b} + ${num(a * f)} = ${num(b + a * f)}`] },
        { value: b - f, why: `You took off the ${COLOR[side]} of one part of ${fresh}. There are ${a} parts of it.`, mistake: "stopped-early", work: [`${b} − ${num(f)} = ${num(b - f)}`] },
        { value: a, why: `That is how much of the new lamp ${who} needs. The question asks for ${COLOR[side]}.`, mistake: "other-lamp", work: [`${recipe([[a, fresh]])}`] },
      ],
      typed: { unit: "parts", hint: level === 1 ? `Put ${recipe([[1, fresh], [-f, side]])} in the place of ${old}, as often as ${old} stands there. Then collect the ${COLOR[side]}.` : `First turn the match around: what is ${old}, written with the new lamps?` },
      solution: [
        ...(level === 1 ? [] : [`Set the old lamp free: ${given}, so ${old} = ${recipe([[1, fresh], [-f, side]])}.`]),
        `Put this into the recipe wherever ${old} stands: ${recipe([[a, old]])} becomes ${recipe([[a, fresh], [-a * f, side]])}.`,
        `Add the rest: ${recipe([[a, fresh], [-a * f, side]])} ${recipe([[1, "x"], [b, side], [c, other]]).slice(2)}.`,
        `Collect the ${COLOR[side]}: ${b} − ${num(a * f)} = ${num(need)}. So the new recipe is ${recipe([[a, fresh], [need, side], [c, other]])}.`,
      ],
      sense: need < 0 ? `Below zero: the ${a} parts of ${fresh} bring too much ${COLOR[side]} along. So the ${COLOR[side]} lamp has to shine on the other side, onto the light that is to be matched.` : `The new lamp brings ${COLOR[side]} along, so less than the old ${b} must do.`,
      proof: () => tested({ [old]: a, [side]: b, [other]: c }, lampsNow, side),
    };
  }
  if (r.chance(0.5)) {
    // Two lamps are exchanged at once. Both bring some of the third along.
    const g = r.pick([0.5, 0.25, 0.2, 0.4, 0.75]), h = r.pick([0.5, 0.25, 0.2, 0.4, 0.75]), [x, y, z] = [r.int(1, 8), r.int(1, 9), r.int(1, 8)], need = y - x * g - z * h;
    if (Math.abs(need) < 0.4) return null;
    return {
      question: `With red, green and blue lamps a color is ${recipe([[x, "R"], [y, "G"], [z, "B"]])}. ${who} has an orange lamp O in place of the red one and a turquoise lamp T in place of the blue one. Two matches show that O = ${recipe([[1, "R"], [g, "G"]])} and T = ${recipe([[1, "B"], [h, "G"]])}. How much green does ${who} need? Give a minus if it has to shine on the other side.`,
      right: { value: need, why: `R = ${recipe([[1, "O"], [-g, "G"]])} and B = ${recipe([[1, "T"], [-h, "G"]])}. So ${num(x * g)} and ${num(z * h)} parts of green come off the ${y}: ${num(need)}.` },
      wrong: [
        { value: y - x * g, why: "That is right for the orange lamp. The turquoise one brings green along as well.", mistake: "stopped-early", work: [`${y} − ${num(x * g)} = ${num(y - x * g)}`] },
        { value: y + x * g + z * h, why: "The green that comes along with the new lamps has to be taken away, not added.", mistake: "sign-slip", work: [`${y} + ${num(x * g)} + ${num(z * h)} = ${num(y + x * g + z * h)}`] },
        { value: y, why: "You only exchanged the letters. Both new lamps bring green along.", mistake: "changed-the-name-only", work: [recipe([[x, "O"], [y, "G"], [z, "T"]])] },
        { value: y - g - h, why: `You took the green off once for each lamp. But the recipe takes ${parts(x)} of O and ${parts(z)} of T.`, mistake: "stopped-early", work: [`${y} − ${num(g)} − ${num(h)} = ${num(y - g - h)}`] },
      ],
      typed: { unit: "parts", hint: "Turn both matches around. Then put them in, one after the other, and collect the green." },
      solution: [`Set the old lamps free: R = ${recipe([[1, "O"], [-g, "G"]])} and B = ${recipe([[1, "T"], [-h, "G"]])}.`, `${recipe([[x, "R"]])} becomes ${recipe([[x, "O"], [-x * g, "G"]])}, and ${recipe([[z, "B"]])} becomes ${recipe([[z, "T"], [-z * h, "G"]])}.`, `Collect the green: ${y} − ${num(x * g)} − ${num(z * h)} = ${num(need)}.`, `The new recipe is ${recipe([[x, "O"], [need, "G"], [z, "T"]])}.`],
      sense: `The colors have not changed, only the lamps. ${need < 0 ? "The two new lamps bring more green along than the color has, so some green must go to the other side." : "The two new lamps bring a part of the green along by themselves."}`,
      proof: () => tested({ R: x, G: y, B: z }, { O: CONES.R.map((n, i) => n + g * CONES.G[i]), G: CONES.G, T: CONES.B.map((n, i) => n + h * CONES.G[i]) }, "G"),
    };
  }
  // The new lamp was matched with two parts of the old one, or with a minus in it.
  const [k, m] = r.pick([[2, 1], [2, 0.5], [2, -0.5], [2, -1], [4, 1], [4, 2], [4, -1], [0.5, 0.25], [0.5, -0.25]] as const), [fresh, lamp] = m < 0 ? ["S", `a purer ${COLOR[old]} lamp, S,`] : [plainName, plainLamp], x = r.int(1, 6) * 2, y = r.int(1, 9), z = r.int(1, 5), need = y - (x / k) * m, wantNew = r.chance(0.4), amount = x / k;
  if (Math.abs(need) < 0.4) return null;
  const match = `${fresh} = ${recipe([[k, old], [m, side]])}`, free = `${old} = ${recipe([[1 / k, fresh], [-m / k, side]])}`;
  return {
    question: `With red, green and blue lamps a color is ${recipe(([[x, old], [y, side], [z, other]] as [number, string][]).toSorted((p, q) => "RGB".indexOf(p[1]) - "RGB".indexOf(q[1])))}. ${who} has ${lamp} in place of the ${COLOR[old]} one. One turn of it matches like this: ${match}. How much ${wantNew ? `of the new lamp ${fresh}` : COLOR[side]} does ${who} need for the same color?${wantNew ? "" : " Give a minus if it has to shine on the other side."}`,
    right: wantNew ? { value: amount, why: `One part of ${fresh} holds ${num(k)} of ${old}. The color needs ${x} of ${old}, so ${x} / ${num(k)} = ${num(amount)} of ${fresh}.` } : { value: need, why: `From the match, ${free}. So ${recipe([[x, old]])} becomes ${recipe([[amount, fresh], [-amount * m, side]])}, and with the ${recipe([[y, side]])} from before that makes ${num(need)}.` },
    wrong: wantNew
      ? [
        { value: x, why: `You only wrote ${fresh} in place of ${old}. But one part of ${fresh} is as good as ${num(k)} of ${old}.`, mistake: "changed-the-name-only", work: [recipe([[x, fresh]])] },
        { value: x * k, why: `You multiplied by ${num(k)}. ${k > 1 ? "The new lamp is the stronger one, so fewer parts of it are needed" : "The new lamp is the weaker one, so more parts of it are needed"}.`, mistake: "sign-slip", work: [`${x} × ${num(k)} = ${num(x * k)}`] },
        { value: need, why: `That is how much ${COLOR[side]} is needed. The question asks for the new lamp.`, mistake: "other-lamp", work: [`${num(need)} ${side}`] },
      ].filter((w) => w.value !== 0)
      : [
        { value: y - x * m, why: `You took ${recipe([[m, side]])} for every part of ${old}. But one part of ${fresh} holds ${num(k)} of ${old}, so ${x} of ${old} need ${k > 1 ? "only " : ""}${num(amount)} of ${fresh}.`, mistake: "stopped-early", work: [`${y} − ${x} × ${m < 0 ? `(${num(m)})` : num(m)} = ${num(y - x * m)}`] },
        { value: y + amount * m, why: `What the new lamp brings along has to be taken away. ${m < 0 ? "It brings a negative amount, and taking that away adds." : ""}`.trim(), mistake: "sign-slip", work: [`${y} ${m < 0 ? "−" : "+"} ${num(Math.abs(amount * m))} = ${num(y + amount * m)}`] },
        { value: y, why: `You only changed the lamp ${old} for ${fresh} and left the ${COLOR[side]} as it was.`, mistake: "changed-the-name-only", work: [`${y} ${side} as before`] },
      ],
    typed: { unit: "parts", hint: `Turn the match around until ${old} stands alone. Then put it into the recipe.` },
    solution: [`Set the old lamp free. ${match}, so ${recipe([[k, old]])} = ${recipe([[1, fresh], [-m, side]])}, and ${free}.`, `The recipe has ${x} parts of ${old}: ${recipe([[x, old]])} = ${recipe([[amount, fresh], [-amount * m, side]])}.`, wantNew ? `So ${num(amount)} parts of ${fresh} are needed.` : `Collect the ${COLOR[side]}: ${y} ${amount * m < 0 ? "+" : "−"} ${num(Math.abs(amount * m))} = ${num(need)}.`, `The new recipe is ${recipe([[amount, fresh], [need, side], [z, other]])}.`],
    sense: "The color itself has not changed. It is like an arrow that stays while the axes are turned: only its numbers are new.",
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
      question: `${says} You turn the red lamp to ${many(a, "turn")}. The ${kind} cones should get ${sum} units in all. How many turns of the green lamp are missing?`,
      right: { value: b, why: `The red lamp gives the ${kind} cones ${a} × ${red[which]} = ${many(a * red[which], "unit")}. Missing are ${sum} − ${a * red[which]} = ${b * green[which]}, and each turn of green gives ${green[which]}.` },
      wrong: [
        { value: b * green[which], why: "That is how many units are missing. The question asks for turns.", mistake: "stopped-early", work: [`${sum} − ${a * red[which]} = ${b * green[which]}`] },
        { value: sum / green[which], why: "You left out what the red lamp already gives.", mistake: "one-cone-matched", work: [`${sum} / ${green[which]} = ${num(sum / green[which])}`] },
        { value: (sum - a * red[which]) / green[1 - which], why: `You used the signal of the other kind of cone. For the ${kind} cones one turn of green gives ${green[which]}.`, mistake: "other-lamp", work: [`${b * green[which]} / ${green[1 - which]} = ${num((b * green[which]) / green[1 - which])}`] },
      ],
      typed: { unit: "turns", hint: `How much do the ${kind} cones get from the red lamp? What is still missing?` },
      solution: [`Look only at the ${kind} cones. From the red lamp they get ${a} × ${red[which]} = ${many(a * red[which], "unit")}.`, `They should have ${sum}, so ${sum} − ${a * red[which]} = ${b * green[which]} are missing.`, `One turn of the green lamp gives them ${many(green[which], "unit")}, so ${b * green[which]} / ${green[which]} = ${many(b, "turn")}.`],
      sense: "This makes one kind of cone happy. For a real match the other kinds have to fit as well.",
      proof: () => { let turns = 0; while (a * red[which] + turns * green[which] < sum - 1e-9) turns += 0.5; return turns; },
    };
    return {
      question: `${says} You turn the red lamp to ${many(a, "turn")} and the green lamp to ${many(b, "turn")}. How many units of signal do the ${kind} cones get?`,
      right: { value: sum, why: `${a} × ${red[which]} from the red lamp and ${b} × ${green[which]} from the green one: ${a * red[which]} + ${b * green[which]} = ${sum}.` },
      wrong: [
        { value: which ? b * green[1] : a * red[0], why: `You counted only the ${kind} lamp. Both lamps are caught by the ${kind} cones, because the curves of the cones overlap.`, mistake: "color-in-the-light", work: [which ? `${b} × ${green[1]} = ${b * green[1]}` : `${a} × ${red[0]} = ${a * red[0]}`] },
        { value: a * red[1 - which] + b * green[1 - which], why: `Those are the units of the ${which ? "red" : "green"} cones.`, mistake: "other-lamp", work: [`${a} × ${red[1 - which]} + ${b} × ${green[1 - which]} = ${a * red[1 - which] + b * green[1 - which]}`] },
        { value: red[which] + green[which], why: "That is for one turn of each lamp.", mistake: "stopped-early", work: [`${red[which]} + ${green[which]} = ${red[which] + green[which]}`] },
        { value: (a + b) * (red[which] + green[which]), why: "You added the turns first. But a turn of red and a turn of green do not give the same.", mistake: "equal-weights", work: [`${a + b} × ${red[which] + green[which]} = ${(a + b) * (red[which] + green[which])}`] },
      ],
      typed: { unit: "units", hint: `Signals add. What do the ${kind} cones get from each lamp?` },
      solution: [`The ${kind} cones get ${many(red[which], "unit")} from each turn of the red lamp: ${a} × ${red[which]} = ${a * red[which]}.`, `From each turn of the green lamp they get ${green[which]}: ${b} × ${green[which]} = ${b * green[which]}.`, `Signals add: ${a * red[which]} + ${b * green[which]} = ${sum}.`],
      sense: "Each lamp speaks to both kinds of cone, only more strongly to one of them.",
      proof: () => { let units = 0; for (let i = 0; i < a; i++) units += red[which]; for (let i = 0; i < b; i++) units += green[which]; return units; },
    };
  }
  /** The usual way: set r free in the green line and put it into the red line. */
  const minus = level === 3 && r.chance(0.5), a = minus ? -r.int(1, 3) : r.int(1, 6), b = minus ? r.int(2, 6) : r.int(1, 6), want = [a * red[0] + b * green[0], a * red[1] + b * green[1]];
  const term = (n: number, letter: string) => `${n === 1 ? "" : `${n} `}${letter}`;
  if (want[0] <= 0 || want[1] <= 0 || (!minus && a === b)) return null;
  const greener = want[1] / want[0], light = r.pick(greener < 0.7 ? ["A pure orange light", "The light of an orange flower", "The light of a ripe apricot"] : greener < 1.3 ? ["A pure yellow light", "The light of a yellow flower", "The light of a brass lamp"] : ["A pure yellow-green light", "The light of a green apple", "The light of a fresh leaf"]);
  const [p, q] = red, [s, t] = green, scale = p / q;
  const lines = `${term(p, "r")} + ${term(s, "g")} = ${want[0]} and ${term(q, "r")} + ${term(t, "g")} = ${want[1]}`;
  const steps = [`Call the turns r and g. One line for each kind of cone: ${lines}.`, `Get rid of r: take the second line ${num(scale)} times, which makes ${term(p, "r")} + ${num(scale * t)} g = ${num(scale * want[1])}.`, `Take the first line away from it: ${scale * t - s === 1 ? "" : `${num(scale * t - s)} `}g = ${num(scale * want[1] - want[0])}, so g = ${b}.`, `Put it into the first line: ${term(p, "r")} = ${want[0]} − ${s * b} = ${num(want[0] - s * b)}, so r = ${num(a)}.`];
  if (level === 2 || minus) {
    const askRed = minus || r.chance(0.6), value = askRed ? a : b;
    return {
      question: `${says} ${minus ? "A pure blue-green light" : light} gives the red cones ${want[0]} and the green cones ${want[1]}. How many turns of ${askRed ? "red" : "green"} do you need to match it?${minus ? " Give a minus if this lamp has to shine on the other side." : ""}`,
      right: { value, why: `The two lines ${lines} have only one solution: r = ${num(a)} and g = ${b}.` },
      wrong: [
        { value: askRed ? b : a, why: `That is the ${askRed ? "green" : "red"} lamp.`, mistake: "other-lamp", work: [askRed ? `g = ${b}` : `r = ${num(a)}`] },
        ...(minus ? [{ value: -a, why: "The size is right, but the minus is missing. This much red must be added to the light you want to match.", mistake: "sign-slip", work: [`r = ${-a}`] }] : []),
        { value: askRed ? want[0] / p : want[1] / t, why: `You let the ${askRed ? "red" : "green"} lamp do all the work for one kind of cone. The other lamp gives that kind some signal too, and the other kind has to fit as well.`, mistake: "one-cone-matched", work: [askRed ? `${want[0]} / ${p} = ${num(want[0] / p)}` : `${want[1]} / ${t} = ${num(want[1] / t)}`] },
        { value: askRed ? (want[0] + want[1]) / (p + q) : (want[0] + want[1]) / (s + t), why: "You added the signals of both kinds of cone. They have to fit one by one.", mistake: "one-cone-matched", work: [askRed ? `(${want[0]} + ${want[1]}) / (${p} + ${q}) = ${num((want[0] + want[1]) / (p + q))}` : `(${want[0]} + ${want[1]}) / (${s} + ${t}) = ${num((want[0] + want[1]) / (s + t))}`] },
      ],
      typed: { unit: "turns", hint: "One equation for each kind of cone. Get rid of one of the two unknowns first." },
      solution: [...steps, `Check. Red cones: ${num(a * p)} + ${b * s} = ${want[0]}. Green cones: ${num(a * q)} + ${b * t} = ${want[1]}.`],
      sense: minus ? `Below zero: ${many(-a, "turn")} of red ${a === -1 ? "goes" : "go"} on the other side, onto the light that is to be matched. That is usual for pure blue-green.` : "If a number had come out below zero, that lamp would have to shine on the other side.",
      proof: () => byHand([red, green], want)[askRed ? 0 : 1],
    };
  }
  // Three lamps and three kinds of cone. The blue lamp also gives the green cones a little.
  const blue = [0, r.int(1, 2), r.int(3, 6)] as const, c = r.int(1, 5), goal = [want[0], want[1] + c * blue[1], c * blue[2]], askRed = r.chance(0.6), value = askRed ? a : b, wrongGreen = (goal[0] * t - goal[1] * s) / (p * t - s * q), wrongB = (p * goal[1] - q * goal[0]) / (p * t - s * q);
  return {
    question: `${says} One turn of a blue lamp's knob gives the green cones ${many(blue[1], "unit")} and the blue cones ${blue[2]}. A light gives the red, green and blue cones ${goal[0]}, ${goal[1]} and ${goal[2]} units. How many turns of ${askRed ? "red" : "green"} do you need to match it?`,
    right: { value, why: `The blue cones need ${goal[2]} / ${blue[2]} = ${many(c, "turn")} of blue. That gives the green cones ${c * blue[1]} already. For the rest, ${lines}, so r = ${a} and g = ${b}.` },
    wrong: [
      { value: askRed ? wrongGreen : wrongB, why: `You left out that the blue lamp also gives the green cones ${many(c * blue[1], "unit")}. That has to come off their ${goal[1]} first.`, mistake: "one-cone-matched", work: [`${term(p, "r")} + ${term(s, "g")} = ${goal[0]} and ${term(q, "r")} + ${term(t, "g")} = ${goal[1]}`, `Together they give ${askRed ? "r" : "g"} = ${num(askRed ? wrongGreen : wrongB)}`] },
      { value: askRed ? b : a, why: `That is the ${askRed ? "green" : "red"} lamp.`, mistake: "other-lamp", work: [askRed ? `g = ${b}` : `r = ${a}`] },
      { value: c, why: "That is the blue lamp. It is the first one you can find, because only this lamp reaches the blue cones.", mistake: "other-lamp", work: [`${goal[2]} / ${blue[2]} = ${c}`] },
    ],
    typed: { unit: "turns", hint: "Begin with the blue cones, because only one lamp reaches them. Then take away what this lamp gives the others." },
    solution: [`Only the blue lamp reaches the blue cones, so it is found first: ${goal[2]} / ${blue[2]} = ${many(c, "turn")}.`, `It also gives the green cones ${c} × ${blue[1]} = ${many(c * blue[1], "unit")}. So the other two lamps have to bring ${goal[1]} − ${c * blue[1]} = ${want[1]}.`, ...steps],
    sense: "Three kinds of cone give three equations, and three lamps have just enough knobs for them. That is why there is one match and no more.",
    proof: () => byHand([[...red, 0], [...green, 0], blue], goal)[askRed ? 0 : 1],
  };
};

const colorMap = fromCases({
  1: [
    (r) => {
      const [name, wrong1, why1, wrong2, why2] = r.pick([["purple", "About 410 nm, at the violet end", "That is violet, a bluish color. For purple the red cones must answer strongly too, and they do not at 410 nm.", "About 550 nm, in the middle", "That is yellowish green. The green cones answer strongly there, and for purple they must stay quiet."], ["magenta, the purplish pink of printers", "About 640 nm, near the red end", "That is a plain red. In magenta there is just as much blue.", "About 450 nm, in the blue", "That is a plain blue. In magenta there is just as much red."], ["pink, like a pale rose", "About 620 nm, but very weak", "Weak red light looks dark red, not pale. Pink has white in it.", "About 600 nm, between red and yellow", "That is orange. Pink is red with white added."], ["white", "None is needed, because white is the absence of color", "White is no absence. All three kinds of cone answer strongly to it.", "About 555 nm, where the eye is best", "That looks yellow-green, however strong it is."]] as const);
      return {
        question: `Which single wavelength of light looks ${name}?`,
        right: ["None. It is always a mixture", name === "white" || name.startsWith("pink") ? "On the map it lies inside the curve, and the pure lights are all on the curve." : "On the map it lies at the straight line between the two ends of the rainbow, and no pure light is there."],
        wrong: [[wrong1, why1, "all-in-the-rainbow"], [wrong2, why2, "all-in-the-rainbow"]],
        solution: ["Pure lights lie on the outer curve of the color map, from red to violet.", name === "white" || name.startsWith("pink") ? `Look for ${name.split(",")[0]} on the map. It is inside the curve, away from the edge.` : `Look for ${name.split(",")[0]} on the map. It lies near the straight line that closes the curve below, between red and violet.`, "No pure light is there. You get this color only by mixing at least two lights."],
        sense: "Walk through a rainbow from end to end with your eyes, and you will not meet it.",
        because: "Every pure light makes a certain pattern of the three signals. None of them makes the pattern of this color, as the three curves show.",
      };
    },
    (r) => {
      const [a, b, mid] = r.pick([["red", "green", "oranges, yellows and yellow-greens"], ["red", "blue", "purples and pinks"], ["green", "blue", "blue-greens"]] as const);
      return {
        question: `You mix a ${a} and a ${b} lamp in all possible amounts. Where do the mixtures lie on the color map?`,
        right: ["On the straight line between the two lamps", `These are the ${mid}. The more there is of one lamp, the closer the dot lies to it.`],
        wrong: [["Everywhere inside the curve, if the lamps are strong enough", "Strength does not lead away from the line between them. To cover an area you need a third lamp that is not on this line.", "amount-for-kind"], ["Along the curve of pure lights between them", "The mixtures are not pure lights. They take the short straight way inside the curve.", "all-in-the-rainbow"]],
        solution: ["On the map each light is a dot, and the amount of light is its weight.", "The dot of a mixture is the balance point of the two dots.", "Balance points of two weights lie on the straight line between them, closer to the heavier one."],
        sense: "The same rule tells what a screen can show: with three lamps, a triangle.",
        because: "All shares of the mixture change in step when you turn one knob. If one share goes halfway from the first lamp to the second, the others do too, and that is a straight line.",
      };
    },
    (r) => {
      const k = r.pick(["twice", "five times", "ten times", "half"]), light = r.pick(["an orange light", "a pale blue light", "a green light", "a white light"]);
      return {
        question: `You make ${light} ${k} as bright, and change nothing else. Where does its dot go on the color map?`,
        right: ["Nowhere, because all shares stay the same", "All three numbers change by the same factor, and in each share it cancels. So the dot stays where it is."],
        wrong: [[k === "half" ? "Toward the middle, because the color gets weaker" : "Outward, because the color gets stronger", "The map shows only the kind of color. How much light there is cannot be seen on it.", "amount-for-kind"], [k === "half" ? "Down, because there is less of everything" : "Up, because there is more of everything", `${k === "half" ? "Down on the map means a smaller" : "Up on the map means a larger"} share of the second lamp. The shares are as before.`, "amount-for-kind"]],
        solution: [`${capital(k)} as bright means that all three amounts are ${k === "half" ? "halved" : "multiplied by the same number"}.`, "The dot is given by shares: this lamp divided by all three together. Above and below the same number comes in and cancels.", "So the dot stays. The brightness is a third number that is not on the map."],
        sense: "That is how three numbers fit on a flat map: one of them, the brightness, is left out.",
        because: "Mix the light with an equal one of the same kind. The balance point of two dots at the same place is that same place.",
      };
    },
  ],
  2: [
    (r) => {
      const [nm, red, g, b, seen] = r.pick([[490, "0.46", "0.39", "0.45", "blue-green"], [500, "0.63", "0.62", "0.22", "blue-green"], [510, "0.79", "0.93", "0.06", "green"], [480, "0.29", "0.2", "0.83", "greenish blue"]] as const), device = r.pick(["A phone", "A television", "A projector"]);
      return {
        question: `To match pure light of ${nm} nm one needs −${red} of red, ${g} of green and ${b} of blue. ${device} is told to show this ${seen}. What does one see?`,
        right: ["A paler color than the pure light, with the red lamp off", "The red lamp can go down to zero and no farther, and that still leaves the color too pale."],
        wrong: [["Exactly the pure light, if the green and blue lamps are strong enough", "Stronger lamps keep the proportions. On the map the dot does not move.", "amount-for-kind"], [`The pure light, with the red lamp turned ${red} below zero`, "No lamp gives less than no light. The minus means that red was added to the other side.", "lamp-below-zero"]],
        solution: [`The minus came from a real match: ${red} of red had to shine on the pure light itself before green and blue could match it.`, "A screen cannot shine on the light outside. Its best is no red at all.", `With green and blue alone the dot lies on the line between these two lamps. The pure ${seen} lies outside of it, so what one sees is paler.`],
        sense: "The same is true of every pure light. A photo of the bright band behind a prism is always a little paler than the band itself.",
        because: "Every mixture of three lamps lies inside their triangle, and the pure lights lie on the curve outside. No setting of the knobs leads out of the triangle.",
      };
    },
    (r) => {
      const [x, y, xName, yName] = r.pick([[480, 580, "blue", "yellow"], [490, 600, "blue-green", "orange"]] as const), far = y + 30;
      return {
        question: `On the color map the line from ${x} nm (${xName}) to ${y} nm (${yName}) runs through white. What do you see when both lights shine on one spot in the right amounts?`,
        right: ["White, because mixtures lie on this line", "The mixture can lie anywhere on the line, and at the right amounts just at the place of white."],
        wrong: [[x === 480 ? "Green, because blue and yellow make green" : "Brown, because these two paints make brown", "That is what paint does. Lights add up, and the dot goes along the line toward the middle of the map.", "light-like-paint"], [`A light of about ${(x + y) / 2} nm, in the middle between the two`, "That is a pure light on the curve. The mixture lies on the straight line, far inside.", "all-in-the-rainbow"]],
        solution: ["A mixture of two lights lies on the straight line between their dots.", "Where on the line depends on the amounts. More of one light pulls the dot toward it.", "White lies on this line, so there is one proportion that gives exactly white."],
        sense: `Two such lights are called complementary. With ${far} nm in place of ${y} the line misses white, and the best you get is a pale pink or purple.`,
        because: "Look at the signals: one light excites mostly the blue cones, the other the red and green ones. Together all three answer, as they do to sunlight.",
      };
    },
    (r) => {
      const lamp = r.pick(["red", "green"]), pure = lamp === "red" ? ["a pure blue-green", "500 nm", "green and blue"] : ["a pure violet", "440 nm", "red and blue"];
      return {
        question: `At a color match you try to copy ${pure[0]} light of ${pure[1]} with red, green and blue lamps. Your mixture is always too pale. How can you get a real match?`,
        right: [`Shine some ${lamp} on the light you want to copy`, `Then ${pure[2]} can match it, and the two sides are equal. In the sum, the ${lamp} goes over with a minus.`],
        wrong: [["Turn all three lamps up until the mixture is strong enough", "The proportions stay the same, and so does the pale color. It only gets brighter.", "amount-for-kind"], [`Turn the ${lamp} lamp down below zero`, "The knob ends at zero. But you can do something that has the same effect: add it on the other side.", "lamp-below-zero"]],
        solution: [`Too pale means that the mixture still has too much of the third color, even with the ${lamp} lamp off.`, `You cannot take ${lamp} away from your side. But you can add ${lamp} to the other side, which makes the pure light paler as well.`, `Now the two sides can be made equal: light + some ${lamp} = ${pure[2]}. Written for the light alone, the ${lamp} has a minus.`],
        sense: "Every pure light can be matched in this way, with the same three lamps.",
        because: `On the map the pure light lies outside the triangle. Adding ${lamp} pulls its dot along a line toward the ${lamp} lamp, until it meets the opposite side of the triangle.`,
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} wants to build a screen with only two kinds of lamp, orange and blue-green. Which colors could it show?`,
        right: ["Only the colors on one straight line of the map", "Two lamps give one line. If it runs through white, there are orange, white and blue-green, and paler steps between."],
        wrong: [["All colors, if the two lamps are strong enough", "Strength does not lead away from the line. Green, purple and yellow would be missing.", "amount-for-kind"], ["Only the two colors of the lamps", "All their mixtures as well, in any proportion.", "all-in-the-rainbow"]],
        solution: ["Each lamp is a dot on the map.", "All mixtures of the two lie on the straight line between them.", "For an area one needs a third lamp beside the line. Then the colors fill a triangle."],
        sense: "The first color movies were made with two colors. Skin looked good, but pure blue, purple and yellow could not be shown.",
        because: "To a person with only two kinds of cone such a screen could show nearly every color. For three signals two knobs are one too few.",
      };
    },
  ],
  3: [
    (r) => {
      const lamps = r.pick(["460, 530 and 620 nm", "450, 520 and 640 nm", "467, 532 and 630 nm"]);
      return {
        question: `A maker builds a screen with three pure laser lights, of ${lamps}. They lie on the very edge of the map. Can this screen now show every color?`,
        right: ["No, because the edge of the map is curved", "A triangle cannot fill a curved shape. This one covers more than an ordinary screen does, but pure blue-green, for example, still lies outside."],
        wrong: [["Yes, because no lamp can be purer than a laser", "It is true that no lamp can be purer. But between the corners the straight sides of the triangle cut off a part of the map.", "stopped-early"], ["Yes, if the lasers are strong enough", "How strong they are does not move the corners of the triangle.", "amount-for-kind"]],
        solution: ["Three lamps can show just what lies inside their triangle.", "The corners now lie on the curve of pure lights. More is not possible for a real lamp.", "The curve bulges out between the corners, above all between blue and green. What lies in the bulge cannot be shown."],
        sense: "A fourth lamp near 500 nm would give a figure with four corners that covers more. A few such screens have been built.",
        because: "Take one pure light between two of the lasers. The mixtures of these two lie on the straight line between them, and the curve bulges out beyond that line. So the pure light lies outside, and the third laser lies on the other side.",
      };
    },
    {
      question: "The color map of 1931 is drawn with three lamps that nobody can build. They are \"more colorful\" than any real light. What is the good of that?",
      right: ["With them the recipes of all real colors are free of minus signs", "The three imaginary lamps lie outside the curve, and their triangle holds all of it."],
      wrong: [["With them a screen can show colors that no real lamps can show", "They exist only on paper. A real screen still has real lamps and its smaller triangle.", "lamp-below-zero"], ["They are needed because three real lamps cannot match every light", "Three real lamps can match every light, if negative amounts are allowed. The new lamps only remove the minus signs.", "stopped-early"]],
      solution: ["With real lamps every pure light needs a negative amount of one of them.", "A recipe can be rewritten for any other three lamps, and it is enough to match each of them once, or to choose it on paper.", "So three lamps were chosen whose triangle holds the whole curve. Now all shares lie between 0 and 1, and adding by hand became easier."],
      sense: "It is like choosing the zero of a map outside the country, so that all places have positive numbers.",
      because: "The colors themselves do not change, just as an arrow does not change when the axes are turned. Only the numbers do.",
    },
    (r) => {
      const [cone, a, b] = r.pick([["red", "a red and a dark green", "red"], ["green", "a pinkish and a greenish gray", "green"]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who} has no ${cone} cones. On the color map there is one point P that stands for "only the ${b} cones answer". You draw a straight line through P and pick two dots on it, ${a}. How do they look to ${who}, if the brightness is set right?`,
        right: [`Alike, for only the ${cone} signal differs`, `Going along this line adds or takes away only what excites the ${cone} cones, and ${who} has none.`],
        wrong: [["Different, for they are different colors on the map", `The map is made for three signals. ${who} has two, and in these two the lights agree.`, "other-eyes-see-more"], [`Alike only if one of them is ${cone}`, "It works for every pair on such a line, wherever it runs. What counts is that it goes through P.", "stopped-early"]],
        solution: ["A mixture lies on the line between its parts. So going from a dot toward P means adding some of the light P.", `P would excite only the ${cone} cones. ${who} does not have them, so this addition changes nothing.`, `So all dots on a line through P look alike to ${who}. Another line gives another color.`],
        sense: "That is how P was found: many pairs that such people cannot tell apart give many lines, and they all meet in one point.",
        because: `Compare the two lights signal by signal: the two kinds of cone that ${who} has get the same from both. Only the third signal differs, and nobody is there to report it.`,
      };
    },
    {
      question: "Someone claims to have mixed a light whose dot lies outside the curve of pure lights, beyond pure green. Can this be?",
      right: ["No, because every light is a mixture of pure lights", "The dot of a mixture is a balance point, and a balance point cannot lie outside all of its weights."],
      wrong: [["Yes, with very strong light", "More light does not move the dot. Outside there is nothing for any amount.", "amount-for-kind"], ["Yes, with negative amounts, as in the recipes for the lamps", "On paper one can write that down. As light to look at, it does not exist.", "lamp-below-zero"]],
      solution: ["Any light can be split by a prism into pure lights. So it is a mixture of them, in some amounts above zero.", "The dot of a mixture is the balance point of its parts.", "All the parts sit on the curve. Their balance point lies inside, or on the edge at most."],
      sense: "You can see something like it with tired eyes. Stare at purple, and then at green: it looks greener than anything real. No light did that, but your cones.",
      because: "Try it with weights on a round tray. Wherever you put them on the rim, the tray balances at a point inside it.",
    },
  ],
});

const takeAway = fromCases({
  1: [
    (r) => {
      const [a, b, sum, mixed] = r.pick([["yellow", "cyan (a greenish blue)", "green", "the yellow ink takes blue and the cyan one takes red"], ["yellow", "magenta (a purplish pink)", "red", "the yellow ink takes blue and the magenta one takes green"], ["cyan (a greenish blue)", "magenta (a purplish pink)", "blue", "the cyan ink takes red and the magenta one takes green"]] as const);
      return {
        question: `On white paper you print a layer of ${a} ink, and over it a layer of ${b} ink. What color do you see there?`,
        right: [capital(sum), `Each ink swallows something: ${mixed}. ${capital(sum)} is what is left of the white.`],
        wrong: [["White, or nearly white", "That would be right for lamps, which add their light. Ink adds none. It swallows some of what is there.", "light-like-paint"], ["Whichever of the two is on top", "The upper ink is a clear filter. The light goes through both of them on its way down and back up.", "one-cone-matched"]],
        solution: ["White paper sends back red, green and blue.", `Each ink swallows a part of that: ${mixed}.`, `What neither of them takes is ${sum}, and that is what you see.`],
        sense: "With three such inks and the white of the paper a printer makes nearly every color.",
        because: "Hold two clear foils of these colors one behind the other against a window, and you get the same color. Only what passes both of them reaches you.",
      };
    },
    (r) => {
      const [a, b, sum, both] = r.pick([["red", "green", "yellow", "Red and green cones answer, and blue ones hardly at all."], ["red", "blue", "purple", "Red and blue cones answer, and green ones less."], ["green", "blue", "blue-green", "Green and blue cones answer more than the red ones."], ["yellow", "blue", "white, or nearly so", "The yellow light excites the red and green cones and the blue light the blue ones, so all three answer."]] as const);
      return {
        question: `On a dark stage one lamp throws a ${a} spot on a white wall and another one a ${b} spot. What do you see where the two overlap?`,
        right: [capital(sum), `The light of both lamps arrives there, so it adds up. ${both}`],
        wrong: [[a === "yellow" ? "Green" : a === "red" && b === "green" ? "Brown" : "A dark, dull color", "That is what paints do, because each of them swallows light. Two lamps give more light, not less.", "light-like-paint"], ["Black, because the two cancel", "Light on top of light makes the spot brighter. Nothing is swallowed.", "light-like-paint"]],
        solution: ["The wall is white. It sends back whatever falls on it.", "Where the spots overlap, the light of both lamps comes back to you.", both],
        sense: "The place where they overlap is brighter than each spot alone. That shows that light is being added.",
        because: "Cover one lamp with your hand. The spot loses light and shows the color of the other lamp. So both were in there.",
      };
    },
    (r) => {
      const [thing, own, lamp, dark, why] = r.pick([["A ripe tomato", "red", "pure green", "Black, or nearly so", "It swallows green light, and here there is no other."], ["A red rose", "red", "pure blue", "Black, or nearly so", "It swallows blue light, and here there is no other."], ["A blue shirt", "blue", "pure yellow", "Black, or nearly so", "It swallows yellow light, and here there is no other."], ["A green leaf", "green", "deep red", "Nearly black", "It swallows red light, and here there is no other."]] as const);
      return {
        question: `${thing} lies in a room that is lit only by ${lamp} light. What color does it seem to have?`,
        right: [dark, why],
        wrong: [[`${capital(own)}, as always`, "It has no light of its own. It can only send back what falls on it.", "color-in-the-light"], [`The two mixed: ${own} and ${lamp.split(" ").at(-1)}`, "Nothing adds up here. The thing only takes light away.", "light-like-paint"]],
        solution: [`In daylight it looks ${own} because it swallows the other colors and sends back ${own}.`, `Here only ${lamp} light falls on it.`, "That is just what it swallows. Nearly nothing comes back, so it looks almost black."],
        sense: "Butchers and bakers choose their lamps with care for this reason.",
        because: `A white sheet beside it shines ${lamp.split(" ").at(-1)}, because it sends back everything. So there is light in the room, and it is the thing that keeps it.`,
      };
    },
  ],
  2: [
    {
      question: "Two projectors throw white light on the same spot of a wall. You hold a yellow glass in front of one and a blue glass in front of the other. Then you use only one projector and put both glasses in front of it, one behind the other. What do the two ways give?",
      right: ["White or nearly white the first way, green the second way", "Two projectors add their light. Two glasses take light away, one after the other."],
      wrong: [["Green both ways, because yellow and blue make green", "Only when the same light has to pass both glasses. The two projectors add up, and together they excite all three kinds of cone.", "light-like-paint"], ["White both ways, because the same glasses are used", "The glasses are the same, but in the second way the light must pass both, and each takes a part away.", "light-like-paint"]],
      solution: ["First way: the wall gets yellow light from one projector and blue light from the other. Together they excite all three kinds of cone, so it looks white.", "Second way: the yellow glass swallows the blue part of the white light. The blue glass swallows the red part, and lets blue and some green pass.", "What gets through both is green."],
      sense: "The second spot is also much darker. That is the mark of taking away.",
      because: "Compare the brightness. The first spot is brighter than each of its two lights alone, so light was added. The second is darker than behind either glass alone, so light was taken away.",
    },
    (r) => {
      const [ink, takes] = r.pick([["yellow", "blue"], ["magenta", "green"], ["cyan, a greenish blue,", "red"]] as const);
      return {
        question: `Printers do not use red, green and blue inks. They use yellow, magenta and cyan. What does the ${ink} ink do on white paper?`,
        right: [`It takes away the ${takes} light and lets the other two pass`, "So each of the three inks controls one of the three colors that the paper would send back."],
        wrong: [[`It adds ${ink.split(",")[0]} light to the white of the paper`, "Ink sends out no light. The paper is darker with it than without.", "light-like-paint"], [`It swallows ${ink.split(",")[0]} light, because that is its color`, "What it swallows is gone. You see what it leaves.", "caught-is-seen"]],
        solution: ["White paper sends back red, green and blue. A printer has to turn each of them down by itself.", `${capital(ink)} ink looks the way it does because one of the three is missing: ${takes}.`, `So it works as the knob for ${takes}: more ink, less ${takes}.`],
        sense: "The inks of a printer and the lamps of a screen are opposites, pair by pair: yellow and blue, magenta and green, cyan and red.",
        because: "A red ink would take away green and blue at once. Then one could never make yellow or a light blue, because every ink would swallow too much.",
      };
    },
    (r) => {
      const n = r.pick(["all the paints of the box", "yellow, magenta and cyan ink in equal parts", "ten different colors of clay"]);
      return {
        question: `You mix ${n}. Your friend lets lamps of all colors shine on one spot of a white wall. What do the two of you get?`,
        right: ["You get something dark, and your friend gets white", "Every paint swallows some light, and together they swallow nearly all. Every lamp adds some."],
        wrong: [["Both get white, because white contains all colors", "White light contains them all. In the paint nobody adds light, and more and more is swallowed.", "light-like-paint"], ["Both get a dark brown", "Lamps can only make the spot brighter. The more of them, the closer to white.", "light-like-paint"]],
        solution: ["Paint: each one swallows its part of the light. With enough of them, little is left of red, green and blue alike. That looks dark brown or black.", "Lamps: each one brings its light. Together they excite all three kinds of cone, and that looks white.", "It is the same three signals in both cases, once all low and once all high."],
        sense: "Printers add a black ink, because three colored ones together give only a muddy dark brown.",
        because: "Measure the light that comes from the two places. From the paint it is a small part of what fell on it, and from the wall it is the sum of all lamps.",
      };
    },
    (r) => {
      const [glass, thing, look, reason] = r.pick([["orange", "the blue sky", "Much darker than before", "The glass stops blue light, and the sky sends less of all the other colors."], ["deep red", "a green lawn", "Much darker than before", "The glass stops green light, and grass sends back little red."], ["red", "red writing on white paper", "Like nothing at all: it disappears", "The paper looks red through the glass, and the writing looks just as red."]] as const);
      return {
        question: `You look at ${thing} through ${glass === "orange" ? "an" : "a"} ${glass} glass. How does it look?`,
        right: [look, reason],
        wrong: [[`As bright as before, with ${glass} mixed into it`, "The glass adds no light. It only holds some back.", "light-like-paint"], ["Brighter, because the glass colors the light", "Behind a colored glass there is always less light than before it. Color comes from what is missing.", "light-like-paint"]],
        solution: [`${capital(glass)} glass lets ${glass === "orange" ? "red, orange and some green" : "red"} pass and swallows the rest.`, `So ask what light comes from ${thing}, and which part of it gets through.`, reason],
        sense: "Photographers used such glasses to make white clouds stand out from a dark sky.",
        because: "Hold the glass over only one eye and compare. Nothing at all gets brighter behind it, and only some things get much darker.",
      };
    },
  ],
  3: [
    (r) => {
      const how = r.pick(["A painter covers a canvas with tiny dots of pure yellow and pure blue, close together but not mixed", "A disc is painted half yellow and half blue and is spun very fast", "A cloth is woven from very fine yellow and blue threads"]);
      return {
        question: `${how}. From far away the eye cannot tell the two apart any more. Which color does it see?`,
        right: ["A pale gray, not green", "Each spot sends its own light, and in the eye the two lights add. Yellow and blue light together are close to white, here at half the brightness."],
        wrong: [["Green, because yellow and blue paint make green", "In a mixture of paints the light meets both of them. Here each bit of light meets only one, so nothing is taken away twice.", "light-like-paint"], ["Yellow or blue, whichever is brighter", "Both lights reach the eye at the same place and the signals add up.", "one-cone-matched"]],
        solution: ["Ask what happens to one bit of white light. It falls either on yellow or on blue, never on both.", "Yellow sends back red and green, blue sends back blue. The two lights meet only in your eye.", "There they add. All three kinds of cone answer about equally, and that is gray."],
        sense: "Whether paints give green or gray depends only on whether the same light has to pass both.",
        because: "A phone screen works the same way: dots side by side, and in the eye they add. A yellow area made of red and green dots shows it.",
      };
    },
    {
      question: "A street is lit by lamps that send only pure yellow light of 589 nm. Red, green, blue and yellow cars are parked there. How do they look?",
      right: ["All in shades of yellow and black, so their colors cannot be told", "Only one wavelength is there. A car can send back more or less of it, and nothing else."],
      wrong: [["In their own colors, with a yellow tint", "Their colors need red, green and blue light to be sent back. None of that is there.", "color-in-the-light"], ["The red ones orange, the blue ones green, as when paint is mixed", "Nothing is mixed here. Each car only swallows more or less of the one light there is.", "light-like-paint"]],
      solution: ["Paint cannot make light. It can only send back a part of what arrives.", "What arrives has one wavelength. So all that comes back from any car is 589 nm, more of it or less.", "The three signals always have the same proportions then. What differs is only the brightness: the blue car is nearly black, and the yellow one bright."],
      sense: "Some parking lots used to have such lamps, and people had trouble finding their cars.",
      because: "On the color map everything in this street sits on one single dot, because every light there has the same wavelength.",
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} has a lamp with only two pure colors in it, 480 nm and 580 nm, mixed so that it looks white. In its light a white sheet looks white. How does a pure red apple look in it?`,
        right: ["Dark, for the lamp has no red light in it", "The apple swallows blue and most of the yellow. There is no red that it could send back."],
        wrong: [["Red, because the light is white", "It looks white, but it is not sunlight. Two lights that look alike can be quite different, and here the red is missing.", "color-in-the-light"], ["White, like the sheet", "The sheet sends back everything. The apple swallows most of what is there.", "caught-is-seen"]],
        solution: ["White is only what your eye makes of the lamp. The light itself has just two wavelengths.", "In sunlight the apple looks red because it sends back light beyond 600 nm and swallows the rest.", "This lamp sends nothing beyond 600 nm. So hardly anything comes back, and the apple looks dark."],
        sense: "That is why some cheap lamps make faces and food look bad, though their light looks white.",
        because: "Spread the light of the lamp with a prism, and only two lines appear, a blue and a yellow one. Where red would be, it is dark.",
      };
    },
    {
      question: "A yellow filter lets 90% of the red and green light pass and only 10% of the blue. You put two of them one behind the other. What happens to the light that gets through?",
      right: ["It gets a deeper yellow: 81% of red and green, and only 1% of blue", "Each filter takes its share of what the first one left. The shares multiply."],
      wrong: [["It stays the same yellow, for the filters have the same color", "That is right behind one filter, where blue stands to the rest as 1 to 9. Behind two it is 1 to 81.", "stopped-early"], ["It gets a paler yellow, because the yellows add up", "Nothing is added. The second filter takes away nine tenths of the little blue that is left.", "light-like-paint"]],
      solution: ["The first filter leaves 90% of red and green, and 10% of blue.", "The second one leaves 90% and 10% of that: 0.9 × 0.9 = 0.81 and 0.1 × 0.1 = 0.01.", "So a little brightness is lost, and nearly all of the blue. The color is a deeper yellow."],
      sense: "Tea does the same: a thin layer is pale yellow, a deep cup is brown.",
      because: "Think of 100 photons of each kind. After the first filter 90 red, 90 green and 10 blue ones are left, after the second 81, 81 and 1.",
    },
  ],
});

const catching = fromCases({
  1: [
    (r) => {
      const [short, long] = r.pick([[4, 11], [3, 9], [5, 12], [4, 10], [6, 13]] as const);
      return {
        question: `Two molecules have chains of single and double bonds in turn. One chain has ${short} double bonds, the other ${long}. Which of them catches light of the lower frequency?`,
        right: [`The one with ${long} double bonds`, "Its electrons have a longer way to run back and forth, and a longer run means a lower frequency."],
        wrong: [[`The one with ${short} double bonds`, "A short run is quick, so its frequency is high. Think of a short guitar string.", "long-and-short"], ["Both catch the same, because the bonds are of the same kind", "The bonds are alike, but the electrons run along the whole chain. How far they can run is what differs.", "stopped-early"]],
        solution: ["Along such a chain some electrons are free to run from end to end.", "It is like a string held at both ends: the longer it is, the slower it swings.", `So the chain with ${long} double bonds has the lower frequency, and its light is closer to the red end.`],
        sense: "Double basses are larger than violins for the same reason.",
        because: "Chemists have made whole families of such chains. With every added double bond the light that is caught moves toward longer waves.",
      };
    },
    (r) => {
      const thing = r.pick(["water", "sugar", "alcohol", "salad oil", "the clear part of your eye"]);
      return {
        question: `Light passes through ${thing} and loses hardly any color. What does that say about its molecules?`,
        right: ["The light that they catch is not visible light", "Their electrons catch ultraviolet. They are held in small places, and small places mean high frequencies."],
        wrong: [["They catch no light at all, not even ultraviolet", "Everything catches light somewhere. With such molecules it is in the ultraviolet, where you see nothing of it.", "caught-is-seen"], ["They catch white light and send it out again", "Then the light would come out in all directions, and it would look milky and not clear.", "color-in-the-light"]],
        solution: ["To have a color, a stuff must take away a part of the visible light.", "Clear means that all visible light gets through.", "Electrons that are tied to one bond or one atom swing very fast. They answer to ultraviolet, not to the slower visible light."],
        sense: "Most molecules in your body are clear in this way. A molecule that catches visible light needs something special.",
        because: "Hold it into ultraviolet light of short enough waves, and it does cast a shadow.",
      };
    },
    (r) => {
      const [thing, caught, left, asks] = r.pick([["Carrots hold a pigment that catches blue light", "blue", "orange", "does it give them"], ["Leaves hold a pigment that catches red and blue light", "red and blue", "green", "does it give them"], ["Tomatoes hold a pigment that catches blue and green light", "blue and green", "red", "does it give them"], ["The pigment in the rods of your eye catches mostly green light", "green", "purple", "does it have when you take it out and look at it"], ["Blue jeans are dyed with a pigment that catches orange and red light", "orange and red", "blue", "does it give them"]] as const);
      return {
        question: `${thing}. What color ${asks}?`,
        right: [capital(left), `The light it catches is gone. Of white light ${left === "orange" || left === "red" ? "the red end" : left === "green" ? "the green middle" : left === "purple" ? "red and blue" : "the blue end"} is left.`],
        wrong: [[capital(caught), "That part is swallowed and never reaches your eye. You see what is left.", "caught-is-seen"], ["None, because pigments only catch light and do not make any", "They make no light, that is true. But by taking a part away they change what is left.", "color-in-the-light"]],
        solution: ["Start with white light, which holds all colors.", `Cross out what the pigment catches: ${caught}.`, `What is left looks ${left}.`],
        sense: "The color of a thing is always the color it does not keep.",
        because: `Shine only ${caught} light on it, and it looks dark. So that is the light it keeps.`,
      };
    },
  ],
  2: [
    (r) => {
      const change = r.pick(["goes back to the bent shape in the dark", "is replaced by a fresh one"]);
      return {
        question: `Take the pigment out of the rods of an eye in a dark room. It is purple. Bring it into bright light, and within seconds it turns pale. In a living eye the purple comes back, because each small molecule ${change}. Why does it turn pale?`,
        right: ["The small molecule in it has been straightened by light", "Each caught photon straightens one molecule, and a straight one catches no visible light. When most are straight, green light passes, and the purple is gone."],
        wrong: [["It has filled up with light and now sends it out again", "Caught light does not come back out. Each caught photon straightens one molecule, and a straight one catches no more visible light.", "caught-is-seen"], ["The light has mixed with the purple and made it white", "Light does not mix into a stuff like paint. It changes the molecules that catch it.", "light-like-paint"]],
        solution: ["In the dark the small molecule, retinal, is bent, and in its protein it catches green light. That makes the purple.", "When it catches a photon it snaps straight, in less than a trillionth of a second.", "Then it lets go of its protein, and it no longer catches visible light. So the liquid turns pale."],
        sense: "The same thing happens in your eyes in bright sunshine. That is why you see so little when you step into a cellar.",
        because: "Do it with deep red light, which this pigment hardly catches, and it stays purple for a long time.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["blue", "green"], ["green", "red"], ["blue", "red"]] as const);
      return {
        question: `The pigments of the ${a} and the ${b} cones hold exactly the same small molecule. Why do they catch different light best?`,
        right: ["The proteins around it are different in the two cones", "Each protein pushes and pulls the running electrons in its own way, and that shifts the frequency at which they answer. The molecule itself is the same."],
        wrong: [[`The ${b} cones hold more of it than the ${a} ones`, "More molecules catch more light, but at the same wavelengths. The place of the peak does not move.", "amount-for-kind"], [`The ${b} cones get only ${b} light, and they get used to it`, "Every cone gets all the light that falls on its place. The difference is built into the pigment.", "color-in-the-light"]],
        solution: ["What is caught depends on the frequency at which the electrons in the chain can swing.", "This frequency depends on the length of the chain, and also on the electric forces of the protein around it.", "The three proteins differ in a few places, and that is enough to put the peaks near 420, 530 and 560 nm."],
        sense: "The proteins of the red and the green cones are almost the same. So their peaks lie only 30 nm apart.",
        because: "In some people one such protein is changed at one place, and the peak of that cone has moved by a few nanometers. The small molecule is as always.",
      };
    },
    (r) => {
      const [near, far] = r.pick([["at 530 nm, where it catches light best,", "at 640 nm, where it catches light badly"], ["at 540 nm, close to its best wavelength,", "at 470 nm, far from it"]] as const);
      return {
        question: `A green cone catches one photon ${near} and a moment later one ${far}. Are the two signals different?`,
        right: ["No. Once caught, every photon does the same", "It straightens one molecule. The wavelength only decides how likely the catch is."],
        wrong: [["Yes, the second one is weaker", "Photons there are caught more rarely. But one that is caught works as well as any other.", "amount-for-kind"], ["Yes, the cone reports a different color each time", "A cone does not know what it has caught. The color comes from comparing different cones.", "one-cone-matched"]],
        solution: ["The photon gives its energy to one small molecule, and this snaps straight.", "It either snaps or it does not. There is no half way that could tell the wavelength.", "So the signal is the same. What the wavelength changes is only how many photons out of a hundred are caught."],
        sense: "This is why one kind of cone can never see color, and why three numbers are all that is left of a light.",
        because: "Set the brightness at both wavelengths so that equally many photons are caught, and nothing behind this cone can tell the two lights apart.",
      };
    },
    {
      question: "A child gets too little vitamin A for months and becomes blind at night. By day it still sees fairly well. What is the connection?",
      right: ["The eye needs the vitamin for its pigments", "The molecule in them that catches the light is made from vitamin A. With too little pigment, weak light is no longer noticed."],
      wrong: [["The vitamin gives light to the eye", "Nothing in the eye shines. The vitamin becomes the part that catches light.", "color-in-the-light"], ["Without the vitamin the lens gets cloudy", "Then seeing would be bad by day as well. What is missing is in the retina.", "one-eye-one-way"]],
      solution: ["The pigments of rods and cones hold retinal, a small molecule that the body makes from vitamin A.", "Too little of the vitamin means too little pigment, so fewer photons are caught.", "By day there is plenty of light, and even a few pigment molecules are enough. At night every photon counts."],
      sense: "In many countries children are given vitamin A for this reason. It works within days.",
      because: "Give the vitamin, and the night vision comes back, though nothing else has changed.",
    },
  ],
  3: [
    (r) => {
      const [first, second, from, to] = r.pick([["yellow", "orange", "violet and blue", "blue and blue-green"], ["orange", "red", "blue and blue-green", "blue and green"], ["pale yellow", "deep yellow", "only violet", "violet and blue"]] as const);
      return {
        question: `A chemist has ${first === "orange" ? "an" : "a"} ${first} dye whose molecules are chains. Now the chain is made a little longer. What happens to the color?`,
        right: [`It turns ${second}`, `What it catches moves toward longer waves, from ${from} to ${to}. What is left moves toward the red.`],
        wrong: [["It turns paler and then clear", "That happens when the chain is made shorter, for then it catches only ultraviolet.", "long-and-short"], ["It turns green or blue, because longer chains catch longer waves", "They do catch longer waves. But those are taken away, so what is left moves the other way.", "caught-is-seen"]],
        solution: [`${capital(first)} means that the dye catches ${from}.`, "A longer chain gives the electrons a longer run and a lower frequency. So the caught light moves toward longer waves.", `Now it catches ${to}, and from white light that leaves ${second}.`],
        sense: "The row from colorless over yellow and orange to red appears whenever such chains are made longer step by step.",
        because: "The pigment of tomatoes is built like that of carrots, only its free run is a little longer. And tomatoes are red.",
      };
    },
    {
      question: "Leaves are green in summer. In fall many turn yellow or orange, although the tree makes no new yellow stuff. Where does the color come from?",
      right: ["The yellow was there before, hidden by the green", "The green pigment is taken apart, and long chains that were there all the time show. They catch blue, and what they leave is yellow and orange."],
      wrong: [["The green pigment turns yellow because it gets old", "It breaks into pieces that have no color. The yellow is another stuff that was there before.", "color-in-the-light"], ["The yellow light of the fall sun colors the leaves", "Take such a leaf into any lamp light, and it is still yellow.", "color-in-the-light"]],
      solution: ["In summer two sorts of pigment sit in a leaf. The green one catches red and blue, and there is a lot of it.", "The other sort are long chains like those in carrots. They catch blue.", "In fall the tree takes the green one apart and saves its parts. Then only blue is taken away, and yellow and orange are left."],
      sense: "The bright red of some leaves is another matter. That pigment is freshly made in fall.",
      because: "Dip a green summer leaf into alcohol and let the liquid creep up a strip of paper. A green and a yellow band appear, so both were in there.",
    },
    {
      question: "The lens of your eye catches ultraviolet, so none of it gets to the retina. Some people have had their lens taken out. They see near ultraviolet light as a pale bluish white. What does that show about the cones?",
      right: ["All three kinds of cone answer to near ultraviolet", "So their pigments can catch some of it. Pale and nearly white means that all three signals are there, the blue one a bit stronger."],
      wrong: [["These people have grown a fourth kind of cone for ultraviolet", "Then they would see a new color. Bluish white is an old one, made of the three usual signals.", "other-eyes-see-more"], ["Ultraviolet light is really bluish white", "Light has no color of its own. This is only the pattern of signals that it makes in our three kinds of cone.", "color-in-the-light"]],
      solution: ["With the lens in place this light never reaches the retina. So nobody notices what the cones would do with it.", "Without the lens it arrives, and it is seen. So it is caught.", "It looks nearly white, so all three kinds of cone answer. The curves of the pigments have a second, smaller hill in the ultraviolet."],
      sense: "It is good that the lens stops it. Ultraviolet can harm the retina.",
      because: "If only the blue cones caught it, it would look deep blue, and if none did, it would be dark. It is neither.",
    },
    (r) => {
      const [source, nm] = r.pick([["a warm hand", "about 10,000"], ["a hot iron", "about 5,000"], ["a remote control", "about 940"]] as const);
      return {
        question: `Light of ${nm} nm comes from ${source}, and you do not see it. Why don't our pigments answer to that as well?`,
        right: ["Each photon of it has too little energy", "It cannot snap the small molecule straight. The longer the wave, the less energy in each photon, and no number of weak ones at different moments makes up for that."],
        wrong: [["There is too little of it", "There is plenty. You can feel a hot iron from a distance, and a camera sees the flicker of a remote control.", "amount-for-kind"], ["The chain in the pigment is too long for such long waves", "It is the other way around. For long waves the chain would have to be longer.", "long-and-short"]],
        solution: ["A photon has the energy ħω. A long wave has a low frequency, so its photons are weak.", "To snap straight the small molecule needs a certain push at once. Light up to about 700 nm can give it, and longer waves cannot.", `Photons of ${nm} nm each bring less than that. They pass, or they only warm the eye a little.`],
        sense: "It is just as well. A pigment that answered to such weak photons would also be set off by its own warmth, and you would see a glow with your eyes closed.",
        because: "A stronger source does not help. Even close to it you see nothing. So it is the single photon that is too weak, and not their number.",
      };
    },
  ],
});

const ideas: Idea[] = [
  {
    id: "day-and-night", name: "Day eyes and night eyes", concept: true,
    spot: "The question is about dusk, darkness or red light, about faint things, the edge of your view, or getting used to the dark.",
    teach: [
      "Think of a town with two teams of watchmen. The day team is well trained: it can tell colors apart and sees fine detail, but it needs good light. The night team is huge and very sensitive. It notices the faintest glimmer, but it can only say brighter or darker.",
      "The day team are the cones. They crowd in the middle of your view, where you read. The night team are the rods. They are spread all around, and there are none in the very middle. That is why a faint star disappears when you look straight at it.",
      "The two teams also like different light. Cones together are best in yellow-green, at about 560 nm. Rods are best in blue-green, at about 500. To deep red the rods are nearly blind. So at dusk, when the teams change over, red things go dark first. And that is also why red light does not spoil your night vision.",
      "The change takes time. Bright light uses up the pigment of the rods, and they need about half an hour in the dark to get it back.",
    ],
    see: {
      demo: { plot: "adapt" },
      guess: "Slide to 5 minutes. Which team is better at that moment? Then guess when the other one takes over, and how much weaker the light can be after 30 minutes.",
      saw: "At 5 minutes the cones still lead, and they have almost stopped improving. A little before 8 minutes the rods pass them. After 30 minutes the weakest light you can see is several hundred times weaker than what the cones need.",
    },
    plan: [
      "How much light is there? Plenty: cones. Very little: rods.",
      "Where in the view? Straight ahead only cones, at the sides mostly rods.",
      "Which light? Rods are best at 500 nm and nearly blind to deep red.",
      "How long has the eye been in the dark? The rods need many minutes.",
    ],
    say: {
      ask: "Why do all cats look gray at night, but not in a photograph taken at the same time?",
      points: ["In dim light only the rods answer", "All rods are of one kind, so there is nothing to compare", "The light itself still has all its colors", "A camera can wait and collect enough light"],
      model: "At night there is too little light for my cones, so only the rods work. They are all of one kind. One kind of cell can say how much light there is, but not which color, because color comes from comparing. The light from the cat still has its colors. A camera can leave its shutter open, collect enough light, and show them.",
    },
    step: "The garden at dusk",
    make: dayAndNight,
  },
  {
    id: "three-signals", name: "Three signals, and nothing else", concept: true,
    spot: "Two lights look the same though they are different, a screen imitates something, or someone has fewer or other kinds of cone.",
    teach: [
      "Imagine a bank with three clerks. Each one only counts coins that fall into a slot, and each slot takes some coins easily and others rarely. In the evening you get three numbers. You do not learn which coins came in. Two quite different bags of coins can give the same three numbers, and then the bank cannot tell them apart.",
      "Your eye is this bank. The three clerks are the three kinds of cone, best near 420, 530 and 560 nm. A cone counts photons that it catches. It does not know their wavelength. So of all that a light contains, only three numbers are left, and color is what the brain makes of them.",
      "From this almost everything follows. Different lights with the same three numbers look the same. A screen needs only three lamps, for it has to copy three numbers and not the light. And who has only two kinds of cone gets two numbers: lights that differ only in the third look alike, and lights that agree in all three still agree in two.",
    ],
    see: {
      demo: { plot: "cones" },
      guess: "Read off the three signals for a pure light of 540 nm and then for 550. The red and the green cones both answer strongly. What is it that tells the brain which of the two lights it is?",
      saw: "At 540 the green cones have 98 percent and the red ones 92. At 550 it is 90 and 98. Neither number alone says much, but which one is ahead has changed. Color is in the comparison.",
    },
    plan: [
      "List the kinds of cone that this eye has.",
      "For each light ask how strongly each kind answers.",
      "Compare signal by signal. All equal: they look the same. One differs: they look different.",
      "Only now think of names of colors.",
    ],
    say: {
      ask: "Your phone shows a perfect yellow lemon, and there is no yellow light in it. How can that work?",
      points: ["The screen has only red, green and blue dots", "Red and green light together give the cones the same signals as light from a lemon", "The eye keeps only three numbers of any light", "So equal signals look equal, whatever the light is"],
      model: "The screen sends red and green light. My red cones and my green cones answer to that just as strongly as they would to a real lemon, and my blue cones hardly answer in either case. My eye keeps only these three signals and forgets the wavelengths. The signals are the same, so I see the same yellow. A prism would show the difference at once.",
    },
    step: "Three things that catch light",
    make: threeSignals,
  },
  {
    id: "color-sums", name: "Colors add, part by part",
    spot: "Two lights shine on one spot, or a light has several parts, and you are asked for a share, a percent or a place on the map.",
    teach: [
      "Two people empty their pockets on one table. One has 3 apples and 1 pear, the other 1 apple and 4 pears. What share of the fruit are apples? You do not start with percentages. You count: 4 apples, 5 pears, 9 pieces. So 4 out of 9.",
      "Colors are counted in the same way. Write each light as so many parts of red, green and blue. When two lights fall on one spot, the reds add up, the greens add up and the blues add up. That it works like this is not a matter of course. It was tested with many eyes: lights that match still match when the same light is added to both.",
      "Shares come last. A light with 9 parts counts more in a mixture than one with 2. So the share of the mixture lies between the two shares, closer to the stronger light. On the color map this is the balance point of two weights on a stick.",
    ],
    see: {
      demo: { widget: "mixer" },
      guess: "Set red to 200, green to 100 and blue to 100. What percent is red? Now add 50 to the blue. Will the percent of red stay, since you have not touched the red?",
      saw: "Red was 50%, for it is 200 of 400. After adding blue it is 44%, 200 of 450. The parts of red are the same, but the whole has grown. A share changes whenever any of the lamps changes.",
    },
    plan: [
      "Write each light as parts of red, green and blue.",
      "Add the reds, the greens and the blues, each by itself.",
      "Add up all the parts: that is the whole.",
      "Divide the asked part by the whole. Percent only now.",
      "Check: the result lies between the two lights, closer to the stronger.",
    ],
    say: {
      ask: "One light is 80 percent red, another 20 percent red. Together they are not 50 percent red. How come?",
      points: ["Percent says nothing about how much light there is", "One light may bring many more parts than the other", "First the parts are added, then the share is taken", "50 percent comes out only when both bring equally much"],
      model: "Percent only tells how a light is divided up, not how much of it there is. If the first light has 10 parts, 8 of them red, and the second 30 parts, 6 of them red, then together that is 14 of 40, or 35 percent. The stronger light pulls the result to its side. It would be 50 percent only if both brought the same amount.",
    },
    step: "Any light at all",
    make: colorSums,
  },
  {
    id: "change-lamps", name: "Same color, other lamps",
    spot: "A recipe is given for one set of lamps, and somebody has another lamp in place of one of them.",
    teach: [
      "A recipe asks for 4 spoons of butter and 5 pinches of salt. You only have salted butter, and each spoon of it holds half a pinch of salt. What do you do? You take 4 spoons of it. They bring 2 pinches of salt along, so you add only 3 more. The cake is the same.",
      "With lamps you do just that. The orange lamp is like red with half a part of green in it: O = R + ½ G. So 4 parts of it in place of 4 parts of red bring 2 parts of green along, and you turn the green lamp down by 2.",
      "On paper: set the old lamp free, R = O − ½ G, put this whole sum in wherever R stands, and collect. If more comes along than the recipe wants, the number goes below zero. Then that lamp has to shine on the other side of the match.",
      "The color never changed in all this. Only its numbers did. It is like an arrow on paper: turn the axes, and you get other numbers for the same arrow.",
    ],
    see: {
      demo: { plot: "turnaxes" },
      guess: "This arrow goes 4 east and 3 north. Set the angle of the axes to 0, then turn them. Its two numbers will change. Can one of them go below zero? And what stays?",
      saw: "At 0° the numbers are 4 and 3. At 90° they are 3 and −4. The length is 5 all the time, because the arrow itself was never touched. A color behaves like this when you change the lamps.",
    },
    plan: [
      "Write down the match of the new lamp with the old ones.",
      "Turn it around until the old lamp stands alone.",
      "Put the whole sum in for the old lamp, as many times as the recipe says.",
      "Collect the parts of each lamp.",
      "Say what a number below zero means: that lamp shines on the other side.",
    ],
    say: {
      ask: "Why is it enough to match a new lamp once? Must you not repeat every color match ever made?",
      points: ["Colors add like numbers", "The match says what the new lamp is worth in old lamps", "Turned around, it says what the old lamp is worth in new ones", "That can be put into any recipe"],
      model: "Because colors add like numbers. One match tells me what the new lamp is worth in the old ones. I turn that around and know what the old lamp is worth in the new ones. In any recipe I put this in wherever the old lamp stands and collect the parts. The rest is arithmetic, and no eye is needed any more.",
    },
    step: "Change the lamps",
    before: { lesson: "vectors", what: "how the numbers of an arrow change when the axes are turned, while the arrow stays" },
    make: changeLamps,
  },
  {
    id: "solve-a-match", name: "One equation for each kind of cone",
    spot: "You are told how much signal each lamp gives to each kind of cone, and asked how far to turn the knobs.",
    teach: [
      "You want to pay exactly 12 dollars and 14 stamps, and you have two kinds of envelopes. One kind holds 3 dollars and 1 stamp, the other 2 dollars and 4 stamps. How many of each? If you look only at the dollars, there are many ways. If you look only at the stamps, there are many as well. Only one choice fits both.",
      "A color match is this puzzle. The envelopes are turns of the knobs, dollars and stamps are the signals in the red and in the green cones. Each kind of cone gives one equation, and the match has to fit all of them at once.",
      "To solve it, make two unknowns into one. Set one of them free in the simpler equation and put it into the other. Then only one unknown is left. Find it, go back for the second one, and check both lines.",
      "If a number comes out below zero, nothing is wrong. That lamp has to shine on the other side, onto the light you want to match.",
    ],
    see: {
      demo: { plot: "metamer" },
      guess: "With 2 parts of red and 1 part of green the mixture looks like a pure light of 558 nm. How much red do you need to make it look like 588 nm, an orange-yellow?",
      saw: "It takes 10 parts of red to 1 of green. The two cone signals have to stand in just the same proportion as for the pure light, and at 640 nm both catch so little that a lot of red is needed.",
    },
    plan: [
      "Give the unknown turns letters, such as r and g.",
      "Write one line for each kind of cone: what all the lamps give it = what it should get.",
      "Get rid of one letter, solve for the other, and go back.",
      "Check every line with both numbers.",
      "Below zero? Then that lamp shines on the other side.",
    ],
    say: {
      ask: "Why can you not set the red lamp by the red cones and the green lamp by the green cones, one after the other?",
      points: ["Each lamp is caught by both kinds of cone", "Turning one knob changes both signals", "So both conditions must be met together", "That means solving the equations together"],
      model: "Because each lamp speaks to both kinds of cone. When I set the red lamp so that the red cones are right, the green cones have changed as well. Then I set the green lamp, and the red cones are wrong again. I have to find the pair of settings that makes both right at the same moment, and that is two equations with two unknowns.",
    },
    step: "Work one through",
    make: solveMatch,
  },
  {
    id: "color-map", name: "Reading the map of colors", concept: true,
    spot: "The question is about pure lights, purple, white, what a screen can show, or where a mixture lies.",
    teach: [
      "Bend a wire into a horseshoe and lay it on the table. On the wire sit the pure lights, from red at one end over green at the bend to violet at the other. Every light in the world is made of pure lights. So every light has its place somewhere inside the wire.",
      "Where exactly? Imagine small weights on the wire, one for each pure light in the mixture. The dot is their balance point. Two weights balance on the straight line between them, three inside their triangle. A balance point never lies outside.",
      "Now read the map. White lies near the middle, so many pairs of lights can make it. The gap between red and violet is closed by a straight line. That is where purple lives, and no pure light is there. A screen with three lamps owns a triangle, and the wire is curved. So every pure light lies outside the triangle, and a screen can only come close.",
    ],
    see: {
      demo: { plot: "colormap" },
      guess: "Set the first light to 480 and the second to 580. The line passes through white. Now move the second light to 560. On which side of white will the line pass, the greenish one above or the pinkish one below?",
      saw: "It passes above white, by about 0.22. So 480 and 560 can only make pale blue-greens and greens, never white. White lies on the line only for certain pairs, such as 480 with 580 or 490 with 600.",
    },
    plan: [
      "Put a dot on the map for each light. Pure ones are on the curve, mixtures inside.",
      "Two lights: draw the line between them. Three: draw the triangle.",
      "Ask whether the wanted color lies on the line or inside the triangle.",
      "If it lies outside, one amount would be below zero. Say which side it would have to shine on.",
      "Brightness is not on the map. Making a light stronger moves nothing.",
    ],
    say: {
      ask: "Why can no screen, however expensive, show the pure blue-green of a rainbow exactly?",
      points: ["A screen has three lamps, and what it can show is their triangle", "The pure lights lie on a curve around it", "Pure blue-green lies outside every such triangle", "To match it, red would have to be taken away, and lamps can only add"],
      model: "A screen mixes three lamps, and all its mixtures lie inside a triangle on the map. The pure lights lie on a curve that bulges out beyond the triangle, most of all in the blue-green. To match that light one would have to take red away, and a lamp can only add. The best the screen can do is to turn its red off, and then the color still comes out too pale.",
    },
    step: "A map of the colors",
    make: colorMap,
  },
  {
    id: "take-away", name: "Lamps add, paint takes away", concept: true,
    spot: "Paints, inks, colored glasses or lamps are mixed, or a colored thing is lit by colored light.",
    teach: [
      "A lamp is a giver, a paint is a taker. When you mix lamps, there are more givers, and the spot gets brighter and goes toward white. When you mix paints, there are more takers, and it gets darker and goes toward black.",
      "To find the color of a mixture of paints, start with white light, think of it as red, green and blue, and let each paint take its part. Yellow paint takes blue. Greenish blue paint takes red. What is left is green. Nobody has made green. It was in the white light from the start, and it is the only part that nobody took.",
      "The same goes for one thing in colored light. A tomato takes blue and green and sends back red. If the light holds no red, the tomato has nothing to send back, and it looks black.",
      "So the question is always the same: does this bit of light have to get past both, or do two bits of light meet in the eye? Getting past both is taking away. Meeting in the eye is adding.",
    ],
    see: {
      demo: { widget: "mixer" },
      guess: "Turn all three lamps to 255, so the middle is white. An ink that takes away red would leave the other two. Which color is that? Turn the red to 0 and look. Then also take away the blue, as yellow ink does.",
      saw: "Without red it is blue-green, the cyan of a printer. Take away the blue too, and green is left. That is why cyan and yellow ink together print green, although lamps of these colors together would give a pale, bright green, nearly white.",
    },
    plan: [
      "Is light added here, or taken away?",
      "Adding: go through the three kinds of cone and see which of them answer.",
      "Taking away: start with the light that falls in, and cross out what each paint, glass or thing swallows.",
      "What is left is what you see. Nothing left is black.",
    ],
    say: {
      ask: "Why does a printer use yellow, magenta and cyan inks, while a screen uses red, green and blue lamps?",
      points: ["A screen starts from dark and adds light", "Paper starts from white, and ink takes light away", "Yellow ink takes blue, magenta takes green, cyan takes red", "So each ink controls one of the three colors"],
      model: "A screen starts dark and adds light, so it needs one lamp for each of the three signals. Paper starts white and sends back everything. An ink can only take something away. Yellow takes blue, magenta takes green and cyan takes red. So these three inks are the three knobs that turn blue, green and red down, one by one.",
    },
    step: "Going deeper: White light through two paints",
    make: takeAway,
  },
  {
    id: "catching-molecule", name: "How a molecule catches light", concept: true,
    spot: "The question is about pigments and dyes, chains of atoms, vitamin A, or what one photon does in the eye.",
    teach: [
      "Hold one end of a jump rope and let a friend swing the other. A long rope swings slowly. A short one has to go fast. In some molecules electrons are such a rope. They can run back and forth along a chain of carbon atoms in which single and double bonds take turns.",
      "In most molecules the electrons are tied to one bond, a very short rope. It answers only to very fast shaking, which is ultraviolet. Such stuff looks clear. Make the chain longer, and the rope gets slower. With a handful of double bonds it answers to violet light, with about ten to blue.",
      "Now be careful with the second step. What is caught is gone. A stuff that catches blue looks orange.",
      "In the eye it is a small bent chain, retinal, inside a large protein. One photon makes it snap straight, and that starts the signal. The body makes retinal from vitamin A. The protein around it shifts the frequency a little, and so one and the same small molecule serves in the rods and in all three kinds of cone.",
    ],
    see: {
      demo: { plot: "chainlevels" },
      guess: "Look only at the line called \"Gap up to the next level\". It tells how much energy a photon must bring to be caught. Read it for a chain of 4 carbon atoms. Will it be larger or smaller for 12?",
      saw: "It falls from 1.24 to 0.48, in the unit of this graph. A longer chain is content with photons of less energy, so with light of a lower frequency. That is how the light it catches moves from ultraviolet into the visible.",
    },
    plan: [
      "How long is the run of the electrons? Longer means a lower frequency.",
      "Find the light that is caught: ultraviolet, violet, blue, and so on toward red.",
      "Take that away from white light.",
      "What is left is the color you see. If only ultraviolet is caught, it is clear.",
    ],
    say: {
      ask: "Why are carrots orange?",
      points: ["Their pigment is a long chain along which electrons can run", "A long run means a low frequency, low enough to reach blue light", "Blue is caught and does not come back", "What is left of white light looks orange"],
      model: "Carrots hold a molecule with a long chain of atoms, and some of its electrons can run along the whole chain. In small molecules electrons only answer to ultraviolet. A long run means a lower frequency, and here it is low enough to catch blue light. So the blue is taken out of the white light, and what comes back to me looks orange.",
    },
    step: "Why it can catch light you see",
    before: { lesson: "resonance", what: "why something that can swing answers best to one frequency" },
    make: catching,
  },
];

export const coach: LessonCoach = {
  lesson: "color", mistakes, ideas,
  questions: {
    // The night crew of a ship reads its charts by deep red light. Why red?
    f7k743: {
      idea: "day-and-night", level: 1, options: [{ mistake: "red-is-seen-best" }, null, { mistake: "red-is-seen-best" }],
      solution: ["The crew has two jobs: read the chart now, and see well in the dark right after.", "Reading is done with the cones. They still answer to deep red, if it is bright enough: about 9 percent of their best at 650 nm.", "Seeing in the dark is done with the rods. At 650 nm they have about a tenth of one percent, so their pigment is hardly touched.", "So the red light serves the one team and leaves the other in peace."],
      sense: "With white light they would be nearly blind on deck for many minutes.",
    },
    // How many kinds of color-sensing cells do most people have?
    "11auym5": {
      idea: "three-signals", level: 1, options: [{ mistake: "color-in-the-light" }, null, { mistake: "all-in-the-rainbow" }],
      solution: ["Three lamps are enough to imitate nearly every color. So the eye can take only three numbers from any light.", "Each number comes from one kind of cone: how strongly it answers.", "So there are three kinds, best near 420, 530 and 560 nm. Thousands of colors come from comparing these three, not from thousands of cells."],
      sense: "It is like three dials with a hundred marks each. Together they have a million settings.",
    },
    // A color is 4 R + 5 G + 1 B. Your friend uses O, G and B, where R = O − ½ G. How much green does your friend need?
    y2rxc3: {
      idea: "change-lamps", level: 1,
      typed: [
        { value: 5, why: "You only wrote O in place of R. But the orange lamp brings green along, half a part for each part, and that has to be taken off.", mistake: "changed-the-name-only", work: ["4 O + 5 G + 1 B"] },
        { value: 7, why: "The green that the orange lamp brings along has to be taken away, not added.", mistake: "sign-slip", work: ["4 × ½ = 2", "5 + 2 = 7"] },
        { value: 4.5, why: "You took off the green of one part of orange. There are 4 parts of it.", mistake: "stopped-early", work: ["5 − ½ = 4.5"] },
        { value: 4, why: "4 is how much orange your friend needs. The question asks for green.", mistake: "other-lamp", work: ["4 R becomes 4 O"] },
      ],
      solution: ["Wherever the recipe says R, put in O − ½ G.", "There are 4 of them: 4 R = 4 O − 2 G.", "Add the rest: 4 O − 2 G + 5 G + 1 B.", "Collect the green: 5 − 2 = 3. So the recipe is 4 O + 3 G + 1 B."],
      sense: "The orange lamp already brings 2 parts of green, so 3 more make the old 5.",
    },
    // A pure light of 500 nm needs −0.63 red. What happens when a screen tries to show it?
    fihip7: {
      idea: "color-map", level: 2, options: [{ mistake: "lamp-below-zero" }, { mistake: "amount-for-kind" }, null],
      solution: ["The −0.63 came from a real match: that much red had to shine on the pure light itself, and then green and blue could match it.", "A screen cannot add red to the light outside. It can only turn its own red off.", "With no red, 0.62 green and 0.22 blue give something close, but paler. The red cones get more than the pure light would give them, because the green lamp excites them too."],
      sense: "On the map the pure light lies outside the triangle of the screen. The best the screen can do is a dot on the edge of the triangle.",
    },
    // One light is 3 parts red and 1 part green. A second is 1 part red, 4 parts green and 1 part blue. What percent of the total is red?
    "14qwopk": {
      idea: "color-sums", level: 2,
      typed: [
        { value: 45.8, why: "You took the middle between 75 and 16.7 percent. But the second light brings 6 parts and the first only 4, so they do not weigh the same.", mistake: "equal-weights", work: ["(75 + 16.7) / 2 = 45.8"] },
        { value: 75, why: "That is the share in the first light alone.", mistake: "stopped-early", work: ["3 / 4 = 0.75"] },
        { value: 4, why: "4 is how many parts of red there are. In percent of all 10 parts it is another number.", mistake: "stopped-early", work: ["3 + 1 = 4"] },
        { value: 66.7, why: "You compared the red with the other parts. A share is a part of the whole, and the whole includes the red.", mistake: "stopped-early", work: ["4 / 6 = 0.667"] },
      ],
      solution: ["Add lamp by lamp. Red: 3 + 1 = 4. Green: 1 + 4 = 5. Blue: 0 + 1 = 1.", "The whole is 4 + 5 + 1 = 10 parts.", "Red has 4 of the 10: 40 percent."],
      sense: "It lies between 75 and 17 percent, and a little closer to the second light, which is the stronger one.",
    },
    // Which single wavelength of light looks purple?
    xs3bwk: {
      idea: "color-map", level: 1, options: [{ mistake: "all-in-the-rainbow" }, null, { mistake: "all-in-the-rainbow" }],
      solution: ["For purple the red cones and the blue cones must answer strongly, and the green ones little.", "One pure light cannot do this. Where red cones answer well, green ones do too, and blue ones answer only at the other end.", "So purple needs two lights, one from each end of the rainbow. On the map it lies on the straight line between them, and no pure light is there."],
      sense: "Violet, at about 400 nm, is another color. It is more bluish than what a paint box calls purple.",
    },
    // Now do a match yourself. How many turns of red do you need?
    ekr49r: {
      idea: "solve-a-match", level: 2,
      typed: [
        { value: 3, why: "3 is the number of turns of the green lamp.", mistake: "other-lamp", work: ["g = 3"] },
        { value: 4, why: "You let the red lamp do all the work for the red cones. The green lamp gives them some signal too, and the green cones have to fit as well.", mistake: "one-cone-matched", work: ["12 / 3 = 4"] },
        { value: 14, why: "You looked at the green cones only and left the green lamp off. Then the red cones would get far too much.", mistake: "one-cone-matched", work: ["14 / 1 = 14"] },
        { value: 6.5, why: "You added the signals of both kinds of cone. They have to fit one by one.", mistake: "one-cone-matched", work: ["(12 + 14) / (3 + 1) = 6.5"] },
      ],
      solution: ["Call the turns r and g. Red cones: 3 r + 2 g = 12. Green cones: r + 4 g = 14.", "In the second line r is easy to free: r = 14 − 4 g.", "Put it into the first: 3 × (14 − 4 g) + 2 g = 12, so 42 − 10 g = 12, and g = 3.", "Then r = 14 − 12 = 2.", "Check. Red cones: 6 + 6 = 12. Green cones: 2 + 12 = 14."],
      sense: "Both numbers are above zero, so both lamps shine on the same side. That is usual for yellow.",
    },
    // A phone shows a yellow banana. What light is coming from the yellow area?
    "1m0fx2k": {
      idea: "three-signals", level: 1, options: [{ mistake: "color-in-the-light" }, { mistake: "one-cone-matched" }, null],
      solution: ["A screen has only red, green and blue dots. There is no yellow lamp in it.", "A real banana excites the red and the green cones strongly and the blue ones hardly at all.", "Red and green dots together do the same to your eye, so they look like the banana."],
      sense: "With the blue dots on as well, all three kinds of cone would answer, and the area would look white.",
    },
    // Mixing yellow and blue paint gives green. Mixing yellow and blue light gives nearly white. Why the difference?
    "1axwczx": {
      idea: "take-away", level: 1, options: [null, { mistake: "light-like-paint" }, { mistake: "light-like-paint" }],
      solution: ["Paint: start with white light. Yellow paint swallows the blue part, blue paint swallows the red part. Green is what neither of them takes.", "Light: yellow light excites the red and the green cones. Blue light excites the blue ones. On one spot all three answer, and that looks white.", "So paints take away, and lights add."],
      sense: "You can tell the two apart by the brightness. A mixture of paints is darker than the paints, and a mixture of lights is brighter than the lights.",
    },
    // A person whose red cones are missing compares a mixture with a pure yellow. What do they see?
    "13zg9ic": {
      idea: "three-signals", level: 2, options: [null, { mistake: "other-eyes-see-more" }, { mistake: "other-eyes-see-more" }],
      solution: ["To most people the two look exactly alike. So all three signals are equal: red, green and blue.", "This person has the green and the blue signal. Those two are equal for both lights.", "Equal signals look the same. So the two lights look alike to this person too."],
      sense: "A missing cone can only wipe out differences. It cannot make a new one.",
    },
    // A chemist makes a much shorter chain than the one in retinal. What color will a glass of it probably have?
    "131ckjb": {
      idea: "catching-molecule", level: 2, options: [null, { mistake: "long-and-short" }, { mistake: "amount-for-kind" }],
      solution: ["Electrons run along the chain. A shorter run means a higher frequency, as with a shorter string.", "Retinal by itself catches light at the edge of violet. A much shorter chain catches light of a higher frequency than that, so ultraviolet.", "All visible light passes. The glass looks clear."],
      sense: "Water, sugar and most other small molecules look clear for the same reason.",
    },
  },
};
