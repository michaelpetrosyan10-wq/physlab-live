/** The coach for "Where theory breaks". */
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, num, PEOPLE } from "../write";

const mistakes: Mistake[] = [
  {
    id: "bigger-is-more", habit: "everyday", name: "Bigger must mean more",
    thinking: "Daily life teaches it. A bigger jar holds more, and where there is more of one thing, something must have been added. So a small ball should hold little energy, extra energy should need extra charge or a wider field, and a heavy carrier should take a force farther.",
    why: [
      "Take a charged ball between your hands and press it to half its size. All its parts repel, so you have to work. No charge was added, and far away nothing has changed. Still your work is now in the field, right around the smaller ball.",
      "With carriers, look at the two ends. Light has no mass, and electric forces reach across the sky. The W particle is one of the heaviest we know, and its force does not even reach across a proton.",
    ],
    fix: "Before you calculate, change the thing in your mind and ask which way the answer goes. Then see whether it stands above or below the line.",
    always: "Smaller ball, more energy. Heavier carrier, shorter reach.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Plain numbers serve us all day. Twice as much of one thing gives twice as much of the other, five steps do five times what one step does, and what is missing is a plain difference. For prices and for a steady walk that is right, so the hand does it before the head has asked.",
    why: [
      "The charge counts twice. In a ball with double charge there are twice as many bits of charge, and each one is pushed twice as hard by the others. That makes four times the energy.",
      "Fading and running away go by another rule again. Say a field loses 63 percent of its strength on the first stretch. It cannot lose the same amount once more on the second, for then less than nothing would be left. Every stretch takes a share of what is still there.",
    ],
    fix: "Look how the number stands in the rule: plain, squared, below the line, or up in the power of e. Then change the answer in just that way.",
    always: "Plain, squared, below the line, or a power? Look before you scale.",
  },
  {
    id: "wrong-fraction", habit: "names", name: "Took another fraction, or none",
    thinking: "This lesson is full of small fractions: ½ in the energy, ⅔ in the mass, 4/3 between the two, ⅓ for the glue. Each of them is right somewhere, and they are easy to swap or to drop.",
    why: [
      "Each one answers its own question. The energy in the field is ½ K/R. The mass that shows when the ball moves is ⅔ K/(R c²). The second is 4/3 of the first, for 4/3 of a half is two thirds.",
      "Try it with the charge of an electron on a ball of 1 × 10⁻¹⁵ m, where K/R is 1.44 MeV. The field holds 0.72, the glue 0.24, and together that is 0.96. The momentum asks for 0.96 as well. With another fraction these books do not balance.",
    ],
    fix: "Say first which thing is asked: the energy of the field, the energy of the glue, or the mass that shows in motion. Then take its own fraction.",
    always: "Energy in the field: a half. Mass in motion: two thirds.",
  },
  {
    id: "units-slip", habit: "units", name: "Lost the label on a number",
    thinking: "The number was right, but it came with a small label: 10⁻¹⁵ or 10⁻¹⁸ m, centimeters, a millionth of a coulomb, swings or radians, steps of 10 or steps of e. Such a label is easy to leave behind when you type the number.",
    why: [
      "A proton has a radius of about 10⁻¹⁵ m. The limit from collisions, 10⁻¹⁸ m, is a thousand times smaller. Next to a house, that is a pea-sized pebble. Leave out the difference, and the answer is a house where a pebble should be.",
      "The numbers alone never show it, since 5 m and 5 mm both have a 5. Only the label does. The same with waves: one swing is 2π radians, so whoever mixes the two is off by a factor of 6.",
    ],
    fix: "Write each length with its power of ten, divide the plain numbers, and then deal with the powers in a line of their own.",
    always: "Keep the power of ten beside the number until the last line.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers in your hands, and then divided where you should multiply, or the other way around. A rule with the unknown below the line turns over quickly.",
    why: [
      "Make one number enormous and see where the answer goes. A huge ball must have hardly any energy in its field, so the radius has to stand below the line. A very heavy carrier must have a tiny reach, so the mass stands below as well.",
      "The units tell too. 197 MeV × 10⁻¹⁵ m, divided by MeV, leaves a length. If you turn it over, you get one over a length, and that is not a reach.",
    ],
    fix: "Say in words: more of this gives less of that. Then write the rule so that it does just this.",
    always: "Make one number huge and see if the answer goes the right way.",
  },
  {
    id: "one-of-two", habit: "part", name: "Counted only one of two",
    thinking: "Two things act here at the same time, and you took care of one. It is the right one, and it costs some work, so afterward the task feels done.",
    why: [
      "Look at a place at 30° from the way the ball flies. The magnetic field is only half as strong there as at the side. And of the momentum that is left, only half points forward. A half of a half is a quarter. Who counts the slant once gets twice too much.",
      "The same happens all through this lesson. A Yukawa field gets weaker because it spreads and also because it fades. A thing that moves under pressure carries its energy and also hands some on. Each of the two would be there without the other.",
    ],
    fix: "After the first effect ask: is there a second one that also changes the answer? Multiply or add it only then.",
    always: "One effect counted? Ask if there is a second one.",
  },
  {
    id: "field-is-all", habit: "part", name: "Took the field for everything",
    thinking: "The field is what we can calculate, and the whole lesson speaks about it. So it is natural to take it for all there is. Around 1900 good physicists hoped just that.",
    why: [
      "Comb dry hair, and the hairs stand off from each other: charge of one kind flies apart. A ball made of nothing but charge would burst at once. Something else must hold it, and that belongs to the ball and has energy too.",
      "And look at things without charge. A neutron has no charge at all, and it is as heavy as 1,839 electrons. So there is mass in the world that no electric field pays for.",
    ],
    fix: "Ask what else is there. What holds the thing together? Would it have mass without its charge?",
    always: "The field is a part. Ask who holds the ball, and what else has mass.",
  },
  {
    id: "blames-the-sums", habit: "cause", name: "Blamed the sums",
    thinking: "When a result is absurd, somebody must have slipped, or the equation is false. With homework that is nearly always so.",
    why: [
      "These sums have been done for over a hundred years, along quite different roads: with the energy, with the momentum, and with the pushes of old news. All roads lead to the same place.",
      "Think of a city map. Every street on it is right. Walk off its edge, and it cannot help you any more. That is no mistake in the map. You are using it for something it was not made for, or you have not seen that a piece is missing.",
    ],
    fix: "When a well-tested theory gives nonsense, ask two things. Did we leave a part of the world out? Are we using it where nobody has tested it?",
    always: "Good theory, absurd result: look for what is missing.",
  },
  {
    id: "motion-is-braked", habit: "change", name: "Thought that moving costs something",
    thinking: "All moving things around us slow down, because of the air or because they rub. So a charge that flies along should be held back too, by its own field or by space itself.",
    why: [
      "Ride along beside a charge that coasts. For you it stands still, and all sides are alike. Which way should it be pushed? No direction is better than another, so there is no push.",
      "And we can see it. Charged particles from far-off stars wander through our galaxy for millions of years before they hit the Earth. If plain motion were braked, not one of them would get here.",
    ],
    fix: "Do not ask whether it moves. Ask whether its velocity changes, or changed a short while ago.",
    always: "Coasting is free. Only a change of velocity is pushed back.",
  },
  {
    id: "news-is-fresh", habit: "viewpoint", name: "Took the news for fresh",
    thinking: "You looked at what is there at this moment: the field now, the motion now. In daily life this is enough, because light brings news so quickly that nobody notices the delay.",
    why: [
      "Look for a jet plane by its sound, and you look at an empty piece of sky. The sound comes from where the plane was. Every part of the ball feels the other parts in this way, a little late.",
      "So the push on itself begins and ends late. When a kick begins, the far side has not sent word yet. When the kick is over, old news is still on its way, for as long as light needs to cross the ball.",
    ],
    fix: "Go back by the time 2R/c and ask how the ball moved then. Compare that with now.",
    always: "Ask how old the news is, and what was going on then.",
  },
  {
    id: "wrong-way", habit: "direction", name: "Lost which way it points",
    thinking: "You had the right pieces, and the direction slipped. Here so many things point against the motion or across it, though everything moves forward, that a sign or a side is quickly swapped.",
    why: [
      "Suppose the push on itself helped the ball along. Then one little touch would be enough: the ball speeds up, so it pushes itself, so it speeds up more. We would have energy for nothing.",
      "A pull can surprise you as well. The tight part of a bicycle chain runs forward, away from the rear wheel. Yet your power goes backward through it, to the wheel. In a thing that pulls, energy flows against the motion.",
    ],
    fix: "Choose forward as plus and give every number its sign. Then put in two easy numbers and see which way the answer points.",
    always: "Forward is plus. Test the sign with two easy numbers.",
  },
  {
    id: "parts-alike", habit: "part", name: "Treated all parts of the push alike",
    thinking: "The parts of the push come out of one formula. So it seems that what happens to one of them happens to all: all of them grow, or all of them may be thrown out together.",
    why: [
      "Look for R in each part. In the first it stands below the line, in the second it does not appear, in the third it stands above. Make the ball half as large: the first doubles, the second stays, and the third is halved.",
      "And the second one can be measured. A radio mast needs a transmitter that works all the time, because the charges in it are held back while they shine. Cross out that push, and the light would come free of charge.",
    ],
    fix: "Go through the parts one by one, and ask each the same question: what does R do to you, and what do you do in the world?",
    always: "Take the parts one by one: grows, stays, fades.",
  },
  {
    id: "infinity-is-real", habit: "limits", name: "Took the infinity for a result",
    thinking: "The equation has been right a thousand times. Now it says that something is infinite, or endless, so it seems we have to believe that too.",
    why: [
      "Water that runs through a funnel gets faster where it is narrower: speed is flow divided by area. At a tip of no width at all, that says infinitely fast. No water does that. Long before, you are down to single molecules, and the word flow has lost its meaning.",
      "The electron can be weighed: 9 × 10⁻³¹ kg. So the infinite answer is not about the electron. It is about the theory, and says where it stops.",
    ],
    fix: "Read infinity as a sign beside the road: from here on something is missing. Then ask at which distance you left the tested ground.",
    always: "An infinite answer means: here this theory ends.",
  },
  {
    id: "does-not-decide", habit: "cause", name: "Chose something that does not decide",
    thinking: "The statement is true, or at least it sounds right, and it belongs to the subject. That makes it feel like the answer.",
    why: [
      "A friend says that all birds can fly. You point at a sparrow. True, but it tests nothing. Point at a penguin, and the matter is settled. A fact speaks against an idea only if the idea forbids it.",
      "What does the idea “mass is field energy” forbid? The same charge in the same size with another mass. Or no charge, and yet more mass. Facts of this kind decide. The rest is only near the subject.",
    ],
    fix: "First say what must be so if the idea is right. Then look for the fact that breaks it.",
    always: "Ask what the idea forbids. Then look for exactly that.",
  },
  {
    id: "reach-is-edge", habit: "picture", name: "Took the reach for an edge",
    thinking: "The word reach sounds like the length of an arm: up to there you can touch things, and beyond there is nothing.",
    why: [
      "Think of smoke in the air, or of light in muddy water. It has no edge. Each meter takes away the same share of what is left, and so it gets less and less without ever stopping at a line.",
      "At the distance of one reach 37 percent are left, compared with a field that does not fade. Two reaches leave 37 percent of 37 percent, about 14. Three leave 5. That is little, and it is not nothing.",
    ],
    fix: "Count the distance in reaches first. Then take the factor 0.37 once for each of them.",
    always: "The reach is no wall. Each reach leaves 37 percent.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you found is true and you need it. But it is a number from the middle of the way, and it feels like the answer, because getting there took some work.",
    why: [
      "Ask what your number is. “How many times as large” is not yet how large. The energy of a drop is not the energy of all the drops. The mass of the field is not the share it has in the whole.",
      "The last sentence of a question names the thing that is wanted, and often its unit. If your number has another name or another unit, there is a step to go.",
    ],
    fix: "Give your result a name and a unit. Then read the last sentence of the question again and compare.",
    always: "Name your number, then read the last sentence again.",
  },
];

/** q²/(4π ε₀) for the charge of one electron, in MeV × 10⁻¹⁵ m, and ħ c in the same units. */
const K = 1.44, HC = 197, C = 3e8;
const TRIPLES = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25]] as const;
const PARTICLES = [["a muon", 105.7], ["a charged pion", 139.6], ["a charged kaon", 493.7], ["a proton", 938.3], ["a tau", 1777], ["a charged D meson", 1870]] as const;
/** Nuclei as balls: name, protons, radius in 10⁻¹⁵ m. */
const NUCLEI = [["helium", 2, 1.9], ["carbon", 6, 2.7], ["oxygen", 8, 3], ["aluminum", 13, 3.6], ["iron", 26, 4.6], ["silver", 47, 5.7], ["gold", 79, 7], ["lead", 82, 7.1]] as const;
const HEAVY = [["thorium", 90, 7.4], ["uranium", 92, 7.4], ["plutonium", 94, 7.5], ["curium", 96, 7.5], ["californium", 98, 7.6]] as const;
const PART: Record<number, string> = { 2: "half", 3: "a third", 4: "a quarter", 5: "a fifth", 8: "an eighth", 10: "a tenth" };
const cross = ([a, b, c]: number[], [x, y, z]: number[]) => [b * z - c * y, c * x - a * z, a * y - b * x];
/** The energy in the field of a ball, found by bringing the charge there bit by bit: each bit climbs to the voltage the ball has by then. */
const charging = (k: number, q: number, radius: number) => area((x) => (k * x) / radius, 0, q);

const ideas: Idea[] = [
  {
    id: "field-energy", name: "The energy around a small charge",
    spot: "A ball carries charge, and the question is how much energy its field holds, or what becomes of it when the ball shrinks, grows, splits or gets more charge.",
    teach: [
      "Hold two magnets with their like poles facing, and press them together. The closer they are, the harder the next millimeter gets. A charged ball is like that with millions of parts, and each part pushes away all the others. Who wants it smaller has to press all of them closer together.",
      "Where does this work go? Into the space that the ball gives up. Say the field farther out than 1 cm holds 1 unit of energy. It does not care how large the ball inside is. Press a ball from 1 cm to ½ cm. Farther out nothing changes, but now there is field in the layer between, and it is strong. That layer holds 1 unit more. From ½ to ¼ the next layer adds 2. So the total goes 1, 2, 4, 8, and every halving doubles it.",
      "In letters: U = ½ K/R, where K = q²/(4π ε₀). For the charge of one electron K is 1.44 MeV × 10⁻¹⁵ m. The charge is squared, because twice as many parts are each pushed twice as hard. And there is no smallest R at which the doubling stops. That is the whole trouble with a point.",
    ],
    see: {
      demo: { plot: "selfenergy" },
      guess: "With charge 1 and radius 1 the curve stands at 0.5. Where will it stand at radius 0.5, and where at 0.1? Then set the charge to 2 and look at radius 1 again. Guess first.",
      saw: "At radius 0.5 it is 1, and at 0.1 it is 5. With charge 2 the value at radius 1 is not 1 but 2, four times as high as before. The radius works as one over, the charge as a square.",
    },
    plan: [
      "Ask which things change: the charge, the radius, or both.",
      "Write U = ½ K/R, with K = q²/(4π ε₀). For one electron charge take K = 1.44 MeV × 10⁻¹⁵ m.",
      "Put the charge in squared and the radius below the line.",
      "Check the direction: a smaller ball must hold more.",
    ],
    say: {
      ask: "Nobody adds any charge, and still a smaller ball has more energy in its field. Where does that energy come from?",
      points: ["All parts of the charge push each other away", "Making the ball smaller takes work", "Far away the field stays the same", "The new energy is in the strong field close to the smaller ball"],
      model: "All parts of the charge push each other away, so whoever makes the ball smaller has to work against that. The field far away does not notice. But close in there is now field where the ball used to be, and it is very strong there. The work I did is stored in that new piece of field. Each time I halve the ball, the energy doubles.",
    },
    step: "Count the energy in the field",
    before: { lesson: "electric-energy", what: "why a field holds the energy ½ ε₀ E² in each cubic meter, and how to add it up" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 2), U = r.pick([12, 15, 18, 20, 24, 25, 30, 35, 40, 45, 50, 60]);
        if (kind === 0) {
          const n = r.pick([2, 3, 4, 5]);
          return {
            question: `A rubber balloon has charge on its skin, and the field around it holds ${U} µJ. Air leaks out until its radius is only ${PART[n]} of what it was. The charge stays on it. How much energy does the field hold now?`,
            right: { value: U * n, why: `The radius stands below the line. ${capital(PART[n])} of the radius means ${n} times the energy.` },
            wrong: [
              { value: U / n, why: "You let the energy shrink along with the balloon. But like charges are now closer together, and that takes energy.", mistake: "bigger-is-more", work: [`${U} / ${n} = ${num(U / n)} µJ`] },
              { value: U, why: "The charge is the same, but the space it leaves free is not. Where the balloon was, there is now a strong field.", mistake: "bigger-is-more", work: [`Same charge, so still ${U} µJ`] },
              { value: n, why: `That is how many times as much there is now. The question asks for the energy.`, mistake: "stopped-early", work: [`1 / (1/${n}) = ${n}`] },
            ],
            typed: { unit: "µJ", hint: "U = ½ K/R. What does a smaller R do to it?" },
            solution: ["The energy in the field is U = ½ K/R. The charge stays the same, so K does too.", `The radius is now ${PART[n]} of what it was, and it stands below the line. So the energy is ${n} times as large.`, `${U} × ${n} = ${num(U * n)} µJ.`],
            sense: "Somebody has to pay for it. The rubber pulls the skin inward against the push of the charge, and does this work.",
            proof: () => (charging(1, 1, 1 / n) / charging(1, 1, 1)) * U,
          };
        }
        if (kind === 1) {
          const k = r.pick([2, 3, 4, 5, 1.5]), who = r.pick(PEOPLE), thing = r.pick(["balloon", "plastic ball", "metal ball on a glass stand"]);
          return {
            question: `The field around a charged ${thing} holds ${U} µJ. ${who} brings more charge until the ${thing} has ${k} times as much as before. Its size stays the same. How much energy does the field hold now?`,
            right: { value: U * k * k, why: `The energy goes with the square of the charge, and ${k}² is ${num(k * k)}.` },
            wrong: [
              { value: U * k, why: `${k} times the charge makes ${k} times the field. But the energy goes with the square of the field.`, mistake: "grows-evenly", work: [`${U} × ${k} = ${num(U * k)} µJ`] },
              { value: k * k, why: "That is how many times as much there is now. Multiply the old energy by it.", mistake: "stopped-early", work: [`${k}² = ${num(k * k)}`] },
              { value: U / k, why: "More charge cannot leave less energy. It stands above the line, and squared.", mistake: "upside-down", work: [`${U} / ${k} = ${num(U / k)} µJ`] },
            ],
            typed: { unit: "µJ", hint: "The charge stands in the rule as q². What does that do to the factor?" },
            solution: [`In U = q²/(8π ε₀ R) only the charge has changed, and it is squared.`, `So the energy grows by the factor ${k}² = ${num(k * k)}.`, `${U} × ${num(k * k)} = ${num(U * k * k)} µJ.`],
            sense: `Every new bit of charge is pushed away by all that is there already. So the last bits cost the most.`,
            proof: () => (charging(1, k, 1) / charging(1, 1, 1)) * U,
          };
        }
        const back = r.chance(0.4), R = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1.2, 1.5, 1.6, 2, 2.4, 3, 4]), E = (0.5 * K) / R;
        if (back) return {
          question: `The charge of one electron sits on the skin of a tiny ball. The field around it holds ${num(E, 4)} MeV. What is the radius of the ball, in units of 10⁻¹⁵ m? For this charge q²/(4π ε₀) = 1.44 MeV × 10⁻¹⁵ m.`,
          right: { value: R, why: `R = ½ × 1.44 / ${num(E, 4)} = ${R}.` },
          wrong: [
            { value: 2 * R, why: "The ½ is missing. The energy in the field is only half of 1.44 / R.", mistake: "wrong-fraction", work: [`1.44 / ${num(E, 4)} = ${num(2 * R)}`] },
            { value: (4 / 3) * R, why: "The ⅔ belongs to the mass that shows when the ball moves. For the energy in the field it is ½.", mistake: "wrong-fraction", work: [`⅔ × 1.44 / ${num(E, 4)} = ${num((4 / 3) * R)}`] },
            { value: 0.72 * E, why: "You multiplied. More energy must mean a smaller ball.", mistake: "upside-down", work: [`½ × 1.44 × ${num(E, 4)} = ${num(0.72 * E)}`] },
          ],
          typed: { unit: "× 10⁻¹⁵ m", hint: "Solve U = ½ × 1.44 / R for R." },
          solution: ["The energy in the field is U = ½ K/R, with K = 1.44 MeV × 10⁻¹⁵ m.", "Swap U and R: R = ½ K/U.", `½ × 1.44 / ${num(E, 4)} = ${R}, in units of 10⁻¹⁵ m.`],
          sense: "A nucleus of iron has a radius of about 4.6 of these units. The more energy the field holds, the smaller the ball must be.",
          proof: () => 1 / solve((x) => charging(K, 1, 1 / x) - E, 0.01, 100),
        };
        return {
          question: `The charge of one electron sits on the skin of a tiny ball with a radius of ${R} × 10⁻¹⁵ m. How much energy does its field hold? For this charge q²/(4π ε₀) = 1.44 MeV × 10⁻¹⁵ m.`,
          right: { value: E, why: `½ × 1.44 / ${R} = ${num(E)} MeV.` },
          wrong: [
            { value: 2 * E, why: "The ½ is missing. The energy in the field is half of 1.44 / R.", mistake: "wrong-fraction", work: [`1.44 / ${R} = ${num(2 * E)} MeV`] },
            { value: (4 / 3) * E, why: "The ⅔ belongs to the mass that shows when the ball moves. For the energy in the field it is ½.", mistake: "wrong-fraction", work: [`⅔ × 1.44 / ${R} = ${num((4 / 3) * E)} MeV`] },
            { value: 0.72 * R, why: "You multiplied by the radius. Then a huge ball would hold the most, and it is the other way around.", mistake: "upside-down", work: [`½ × 1.44 × ${R} = ${num(0.72 * R)}`] },
          ],
          typed: { unit: "MeV", hint: "U is half of 1.44 divided by the radius." },
          solution: ["The energy in the field is U = ½ K/R, with K = 1.44 MeV × 10⁻¹⁵ m.", `The two powers of ten cancel: ½ × 1.44 / ${R} = ${num(E)} MeV.`],
          sense: E > 0.511 ? "The whole electron, with everything in it, has only 0.511 MeV. So an electron cannot be such a small ball." : "The whole electron has 0.511 MeV. So this field would be a part of it.",
          proof: () => charging(K, 1, R),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const R = r.pick([10, 12, 15, 18, 20, 25, 30]), q = r.pick([0.5, 1.5, 2, 2.5, 3, 4, 5, 6, 8]);
          if (q > 0.03 * R * R) return null;
          const U = (450 * q * q) / R, place = r.pick(["The metal dome of a band generator in a school", "A polished metal ball on a glass stand", "The hollow steel ball on top of a small spark machine"]);
          return {
            question: `${place} has a radius of ${R} cm and carries ${q} millionths of a coulomb. How much energy is in the field around it? In meters, coulombs and joules 1/(4π ε₀) is 9 × 10⁹.`,
            right: { value: U, why: `q²/(4π ε₀) = 9 × 10⁹ × (${q} × 10⁻⁶)² = ${num(0.009 * q * q)} J m. Half of it, divided by ${R / 100} m, is ${num(U)} mJ.` },
            wrong: [
              { value: 2 * U, why: "The ½ is missing. Think of filling the ball bit by bit: the first bits come for nothing, and only the last ones climb the full voltage.", mistake: "wrong-fraction", work: [`${num(0.009 * q * q)} / ${R / 100} = ${num((2 * U) / 1000)} J`] },
              { value: U / q, why: "The charge has to be squared. It makes the field, and it also sits in it.", mistake: "grows-evenly", work: [`½ × 0.009 × ${q} / ${R / 100} = ${num(U / q / 1000)} J`] },
              { value: U / 100, why: `The radius went in as ${R}. But the 9 × 10⁹ wants meters, and ${R} cm are ${R / 100} m.`, mistake: "units-slip", work: [`½ × ${num(0.009 * q * q)} / ${R} = ${num(U / 100000)} J`] },
            ],
            typed: { unit: "mJ", hint: "U = ½ × 9 × 10⁹ × q²/R. Put the charge in coulombs and the radius in meters." },
            solution: ["The energy in the field is U = ½ K/R, with K = q²/(4π ε₀).", `K = 9 × 10⁹ × (${q} × 10⁻⁶)² = 9 × 10⁹ × ${num(q * q)} × 10⁻¹² = ${num(0.009 * q * q)} J m.`, `U = ½ × ${num(0.009 * q * q)} / ${R / 100} = ${num(U / 1000)} J.`, `That is ${num(U)} mJ.`],
            sense: `A coin of 5 grams that falls ${num(U / 49, 2)} m has as much energy. ${U < 60 ? "You would feel the spark, but it is a small thing." : "It sounds little, but all of it comes in one spark, and that is a hard shock. Better not touch such a ball."}`,
            proof: () => charging(9e9, q * 1e-6, R / 100) * 1000,
          };
        }
        if (kind === 1) {
          const n = r.pick([2, 3, 4, 5, 8, 10]), U = r.pick([24, 30, 36, 40, 48, 60, 72, 80, 90, 120]), R = r.pick([5, 10, 12, 15, 20]), inside = r.chance(0.5), far = U / n, value = inside ? U - far : far;
          if (n === 2) return null;
          return {
            question: `A charged ball has a radius of ${R} cm, and the field around it holds ${U} µJ in all. How much of that lies ${inside ? `within ${n * R} cm of the center` : `farther than ${n * R} cm from the center`}?`,
            right: { value, why: `Beyond ${n * R} cm the field is the same as that of a ball with this radius, which holds ${U} / ${n} = ${num(far)} µJ.${inside ? ` The rest, ${num(value)} µJ, is closer in.` : ""}` },
            wrong: [
              { value: inside ? far : U - far, why: inside ? `${num(far)} µJ is what lies farther out. The question asks for the rest.` : `${num(U - far)} µJ is the part closer in. The question asks for what lies farther out.`, mistake: "stopped-early", work: inside ? [`${U} / ${n} = ${num(far)} µJ`] : [`${U} / ${n} = ${num(far)} µJ`, `${U} − ${num(far)} = ${num(U - far)} µJ`] },
              { value: inside ? U - U / n ** 2 : U / n ** 2, why: `A thin layer at ${n * R} cm does hold ${n * n} times less than one at the skin. But out there many more layers follow, and all of them count.`, mistake: "one-of-two", work: [`${U} / ${n}² = ${num(U / n ** 2)} µJ`, ...(inside ? [`${U} − ${num(U / n ** 2)} = ${num(U - U / n ** 2)} µJ`] : [])] },
            ],
            typed: { unit: "µJ", hint: `Think of a larger ball, ${n * R} cm in radius, with the same charge. How much would its field hold?` },
            solution: [`From outside nobody can tell how large the ball is. So the field beyond ${n * R} cm is just that of a ball with this radius and the same charge.`, `Such a ball is ${n} times as large, so its field holds ${U} / ${n} = ${num(far)} µJ.`, inside ? `All of the field holds ${U} µJ. So within ${n * R} cm there are ${U} − ${num(far)} = ${num(value)} µJ.` : `So ${num(far)} µJ lie farther out than ${n * R} cm.`],
            sense: `Most of the energy sits close to the ball: ${num(100 - 100 / n)}% within ${n} times its radius.`,
            // The shells of the field one by one, out to 4,000 times the radius.
            proof: () => { const all = (from: number, to: number) => area((s) => Math.exp(-s), Math.log(from), Math.log(to)), sum = all(1, 4000); return U * (inside ? all(1, n) / sum : all(n, 4000) / sum); },
          };
        }
        const k = r.pick([2, 3, 4]), n = r.pick([2, 3, 4, 5]), U = r.pick([2, 3, 4, 5, 6, 8, 10, 12]);
        return {
          question: `The field around a small charged ball holds ${U} µJ. Now the ball gets ${k} times its charge and is also made smaller, to ${PART[n]} of its radius. How much energy does its field hold then?`,
          right: { value: U * k * k * n, why: `The charge brings a factor ${k}² = ${k * k} and the radius a factor ${n}. Together that is ${k * k * n}.` },
          wrong: [
            { value: U * k * k, why: "That is what the charge does. The ball is smaller now as well.", mistake: "one-of-two", work: [`${U} × ${k}² = ${num(U * k * k)} µJ`] },
            { value: U * k * n, why: "The charge has to be squared: more parts, and each one is pushed harder.", mistake: "grows-evenly", work: [`${U} × ${k} × ${n} = ${num(U * k * n)} µJ`] },
            { value: (U * k * k) / n, why: "The smaller ball got less energy in your sum. It must get more.", mistake: "bigger-is-more", work: [`${U} × ${k}² / ${n} = ${num((U * k * k) / n)} µJ`] },
          ],
          typed: { unit: "µJ", hint: "Take the two changes one after the other: first the charge, then the radius." },
          solution: ["The rule is U = ½ K/R, and in K the charge is squared.", `First the charge: ${k} times as much makes ${k}² = ${k * k} times the energy.`, `Then the radius: ${PART[n]} of it, below the line, makes ${n} times the energy.`, `${U} × ${k * k} × ${n} = ${num(U * k * k * n)} µJ.`],
          sense: "Both changes push like charges harder against each other. So both must raise the energy.",
          proof: () => (charging(1, k, 1 / n) / charging(1, 1, 1)) * U,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const m = r.pick([2, 3, 4, 5]), N = m ** 3, e = r.pick([2, 3, 4, 5, 6, 8]) / 100, U = e * m ** 5, [where, what, press] = r.pick([["In a thundercloud", "droplets", "The wind in the cloud"], ["In a cloud over a volcano", "droplets of dirty water", "The wind in the cloud"], ["In the spray of a paint gun", "droplets of paint", "The rush of the spray"]] as const);
        return {
          question: `${where} ${N} equal charged ${what} run together into one large drop. The field around each of them alone holds ${e} pJ. How much does the field of the large drop hold? Take the charge to be on the skin.`,
          right: { value: U, why: `The charge is ${N} times as large, which gives ${N}² = ${num(N * N)}. The radius is only ${m} times as large, since ${m}³ = ${N}. And ${num(N * N)} / ${m} = ${num(m ** 5)}.` },
          wrong: [
            { value: N * e, why: `You added up the energies of the ${N} droplets. But now they also push on each other, and that is far more.`, mistake: "grows-evenly", work: [`${N} × ${e} = ${num(N * e)} pJ`] },
            { value: N * N * e, why: `That would hold if the large drop were as small as one droplet. Its radius is ${m} times as large.`, mistake: "one-of-two", work: [`${N}² × ${e} = ${num(N * N * e)} pJ`] },
            { value: m ** 5, why: "That is how many times as much there is as around one droplet. One step is left.", mistake: "stopped-early", work: [`${N}² / ${m} = ${num(m ** 5)}`] },
          ],
          typed: { unit: "pJ", hint: `The charge is ${N} times as large. How many times as large is the radius, if the volume is ${N} times as large?` },
          solution: [`All the charge comes together, so the large drop has ${N} times the charge of one droplet.`, `The liquid comes together too: ${N} times the volume. Since ${m} × ${m} × ${m} = ${N}, the radius is ${m} times as large.`, `U = ½ K/R, with the charge squared in K. So the energy is ${N}² / ${m} = ${num(m ** 5)} times that of one droplet.`, `${e} × ${num(m ** 5)} = ${num(U)} pJ.`],
          sense: `All ${N} droplets apart had ${num(N * e)} pJ together. The large drop has ${m * m} times that. ${press} had to press them together against their charge.`,
          proof: () => (charging(1, N, Math.cbrt(N)) / charging(1, 1, 1)) * e,
        };
      }
      if (kind === 1) {
        const [name, Z, R] = r.pick(HEAVY), U = (0.72 * Z * Z) / R, left = 2 ** (-2 / 3), free = r.chance(0.6), value = free ? U * (1 - left) : U * left;
        return {
          question: `A nucleus of ${name} has ${Z} protons and a radius of ${R} × 10⁻¹⁵ m. It splits into two equal halves that fly far apart. Each half has half the charge and half the volume. ${free ? "How much energy does the electric field set free?" : "How much energy do the fields of the two halves hold together, once they are far apart?"} Treat them all as balls with the charge on the skin.`,
          right: { value, why: `Before, the field held ½ × 1.44 × ${Z}² / ${R} = ${num(U)} MeV. The two halves keep 63% of it, and 37% are set free.` },
          wrong: [
            { value: U - value, why: free ? "That is what the fields of the two halves still hold. The question asks for what is set free." : "That is what is set free. The question asks for what the two halves still hold.", mistake: "stopped-early", work: [`${num(U)} × ${free ? "0.63" : "0.37"} = ${num(U - value)} MeV`] },
            { value: U, why: "That is the energy of the field before the split. The halves have charge as well, and their fields hold a good part of it.", mistake: "one-of-two", work: [`½ × 1.44 × ${Z}² / ${R} = ${num(U)} MeV`] },
            { value: U / 2, why: "You halved the charge, and that alone leaves half. But the halves are also smaller than the whole, so their fields hold more than that.", mistake: "one-of-two", work: [`2 × (½)² = ½`, `${num(U)} / 2 = ${num(U / 2)} MeV`] },
          ],
          typed: { unit: "MeV", hint: "Half the volume does not mean half the radius: the radius is 0.794 of what it was, since 0.794³ is ½. For one proton charge q²/(4π ε₀) = 1.44 MeV × 10⁻¹⁵ m." },
          solution: [`Before the split: the charge is ${Z} times that of one proton, so the field holds ½ × 1.44 × ${Z}² / ${R} = ${num(U)} MeV.`, "Half the volume means a radius of 0.794, because 0.794 × 0.794 × 0.794 = ½.", "Each half has half the charge, so a quarter from the square, and 1/0.794 from the radius: 0.25 / 0.794 = 0.315 of the energy.", `Two halves hold 0.63 of it, which is ${num(U * left)} MeV.`, ...(free ? [`Set free: ${num(U)} − ${num(U * left)} = ${num(value)} MeV.`] : [])],
          sense: "A real split gives about 200 MeV. The nuclear force takes back a part of it, because two halves have more skin than one ball. So the power of a reactor is mostly the push of like charges.",
          proof: () => { const before = charging(K, Z, R), after = 2 * charging(K, Z / 2, solve((x) => 2 * x ** 3 - R ** 3, 0, R)); return free ? before - after : after; },
        };
      }
      const R = r.pick([5, 8, 10, 12, 15, 20]), n = r.pick([2, 3, 4, 5]), most = (cm: number) => { const m = cm / 100, k = 9e9; return charging(k, (3e6 * m * m) / k, m); }, first = Number(most(R).toPrecision(2)), U = first * n ** 3;
      return {
        question: `Air gives way, and sparks fly, when the field at the skin of a charged ball reaches 3 million volts per meter. A ball with a radius of ${R} cm can hold at most ${num(first)} J in its field before that. How much can a ball with a radius of ${n * R} cm hold at most?`,
        right: { value: U, why: `At the same field on the skin the larger ball can carry ${n}² times the charge, which means ${n}⁴ times the energy. Its radius is ${n} times as large, which leaves ${n}³ = ${n ** 3}.` },
        wrong: [
          { value: first / n, why: `That is right for the same charge. But the larger ball may carry ${n * n} times as much before sparks fly.`, mistake: "one-of-two", work: [`${num(first)} / ${n} = ${num(first / n)} J`] },
          { value: first * n ** 4, why: `The charge can be ${n * n} times as large, that is right. But the radius is larger too, and it stands below the line.`, mistake: "one-of-two", work: [`(${n}²)² = ${n ** 4}`, `${num(first)} × ${n ** 4} = ${num(first * n ** 4)} J`] },
          { value: first * n, why: "You let the energy grow evenly with the size. Both the charge and the radius change here.", mistake: "grows-evenly", work: [`${num(first)} × ${n} = ${num(first * n)} J`] },
        ],
        typed: { unit: "J", hint: "The field at the skin goes as q/R². How much more charge can the larger ball carry at the same field? Then use the charge squared, over the radius." },
        solution: [`The field at the skin is q/(4π ε₀ R²). For the same field a radius ${n} times as large allows ${n}² = ${n * n} times the charge.`, `The energy goes as q²/R. The charge gives a factor ${n * n}² = ${n ** 4}.`, `The radius gives a factor 1/${n}. Together that is ${n ** 4} / ${n} = ${n ** 3}.`, `${num(first)} × ${n ** 3} = ${num(U)} J.`],
        sense: `Here larger does mean more, because the charge may grow along. Another way to see it: the field starts equally strong, and there is ${n ** 3} times as much space.`,
        proof: () => (first * most(n * R)) / most(R),
      };
    },
  },
  {
    id: "field-mass", name: "How heavy a moving field is",
    spot: "A charge moves, and the question is about the momentum of its field, the mass that this shows, or the size a particle would have if all its mass were field.",
    teach: [
      "Hold a ping-pong ball under water and shake it to and fro. It weighs less than 3 grams, but your hand feels about 20. The water around it has to move along, and you must get that going too. A charge is such a ball, and its field is the water. The field is no liquid. But it holds momentum, and only that counts for your hand.",
      "How much momentum? Look at one distance from the ball, where E is equally strong on all sides, and walk around. At the side the magnetic field is full and all momentum points forward: call that 1. Straight ahead there is none. At 30° from the path, B has half its strength, and half of what is left points forward: ¼. So the direction comes in twice, as sin² θ. Over all directions the average is ⅔.",
      "The rest is adding up. The sum of ε₀ E² over all space is 2 U, since U counts only half of it. So p = ⅔ × 2 U × v/c² = (4/3) (U/c²) v. What stands before v is the mass. With U = ½ K/R it is m c² = ⅔ K/R.",
    ],
    see: {
      demo: { plot: "fastmomentum" },
      guess: "A field that flies has the momentum of a body with the mass (4/3) U/c², at any speed. So the curve “Measured” holds for it too. At 0.6 of the speed of light, how much more is it than m v? And at 0.87?",
      saw: "At 0.6 it is 0.75 and not 0.60, a quarter more. At 0.87 it is 1.76, twice as much as m v. The field of a squeezed ball gives just this curve, out of Maxwell's equations alone.",
    },
    plan: [
      "Ask what is wanted: momentum at one place, the momentum of the whole field, or the mass.",
      "One place: compare with the side and use sin² θ, the part to the side over the distance, squared.",
      "Whole field: p = (4/3) (U/c²) v, and for a fast ball the factor 1/√(1 − v²/c²) more.",
      "Mass from the size: m c² = ⅔ K/R, with ⅔ and not ½.",
      "Compare with a known mass, such as 0.511 MeV for the electron.",
    ],
    say: {
      ask: "How can a field, which is nothing you can touch, make a ball harder to push?",
      points: ["A moving charge has a magnetic field besides the electric one", "The two together hold momentum", "To get the ball going, this momentum has to be built up too", "That takes an extra push, just as an extra mass would"],
      model: "When the ball moves, its electric field moves along, and that makes a magnetic field. The two together hold momentum. So when I want to get the ball going, I must build up the momentum of the ball and that of the field. That takes more push than the ball alone would. For my hand it is the same as if the ball had more mass.",
    },
    step: "A mass made of field",
    before: { lesson: "field-energy", what: "why a field with E and B holds the momentum ε₀ E × B in each cubic meter" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.3)) {
          const U = r.pick([0.06, 0.12, 0.18, 0.24, 0.3, 0.36, 0.45, 0.6, 0.75, 0.9, 1.2, 1.5, 2.1, 2.4, 3.6]);
          return {
            question: `The field of a small charged ball at rest holds ${U} MeV. The ball is set moving slowly, and its field gets momentum. Which mass does this momentum show? Give m c² in MeV.`,
            right: { value: (4 / 3) * U, why: `The momentum is (4/3) (U/c²) v, so m c² = (4/3) × ${U} = ${num((4 / 3) * U)} MeV.` },
            wrong: [
              { value: U, why: "That is the energy of the field alone. The momentum asks for a third more, and that third is in what holds the ball together.", mistake: "wrong-fraction", work: [`m c² = U = ${U} MeV`] },
              { value: (2 / 3) * U, why: "The ⅔ is the average over all directions. But the sum of ε₀ E² is 2 U, and ⅔ of 2 U is 4/3 U.", mistake: "wrong-fraction", work: [`⅔ × ${U} = ${num((2 / 3) * U)} MeV`] },
              { value: 0.75 * U, why: "The fraction is turned over. The momentum shows more than U, not less.", mistake: "upside-down", work: [`¾ × ${U} = ${num(0.75 * U)} MeV`] },
            ],
            typed: { unit: "MeV", hint: "The momentum of the field is ⅔ × 2 U × v/c². What stands before the v?" },
            solution: ["The momentum in each cubic meter is ε₀ E² sin² θ × v/c². Over all directions sin² θ is ⅔ on average.", "The sum of ε₀ E² over all space is 2 U. So p = ⅔ × 2 U × v/c² = (4/3) (U/c²) v.", `The mass stands before the v: m c² = (4/3) × ${U} = ${num((4 / 3) * U)} MeV.`],
            sense: "It is a third more than the energy of the field. This odd third troubled physicists for years, until they counted what holds the ball.",
            proof: () => 2 * U * area((t) => Math.sin(t) ** 3 / 2, 0, Math.PI),
          };
        }
        const [x, y, c] = r.pick(TRIPLES), cm = r.pick([1, 2, 3]), p = c * c * r.pick([1, 2, 4]) * (c < 6 ? r.pick([1, 3, 5]) : 1), value = (p * y * y) / (c * c);
        return {
          question: `A charged ball flies slowly along a straight line. You look at a place ${x * cm} cm farther along and ${y * cm} cm out to the side. Straight out to the side of the ball, at the same distance, each cubic meter of field holds ${num(p)} units of forward momentum. How many units does it hold at your place?`,
          right: { value, why: `The place is ${c * cm} cm from the ball, and sin θ = ${y}/${c}. It counts twice: ${num(p)} × ${y}² / ${c}² = ${num(value)}.` },
          wrong: [
            { value: (p * y) / c, why: `You counted the slant once. But it makes the magnetic field weaker, and it also turns the momentum away from straight ahead.`, mistake: "one-of-two", work: [`${num(p)} × ${y} / ${c} = ${num((p * y) / c)}`] },
            { value: (p * x * x) / (c * c), why: `You put the way along the path on top. But straight ahead of the ball there is no momentum at all. The part to the side is what counts.`, mistake: "wrong-way", work: [`${num(p)} × ${x}² / ${c}² = ${num((p * x * x) / (c * c))}`] },
            { value: p, why: "The distance is the same, and so is E. But the direction matters too: straight ahead there would be nothing.", mistake: "one-of-two", work: [`Same distance, so ${num(p)}`] },
          ],
          typed: { unit: "units", hint: "The forward momentum goes with sin² θ. Here sin θ is the way out to the side divided by the distance." },
          solution: [`The distance is √(${x * cm}² + ${y * cm}²) = ${c * cm} cm, so sin θ = ${y * cm}/${c * cm} = ${num(y / c)}.`, "The magnetic field has the share sin θ of its strength at the side. And only the share sin θ of the momentum points forward.", `So take it twice: ${num(p)} × ${y}² / ${c}² = ${num(value)} units.`],
          sense: `It lies between 0, straight ahead, and ${num(p)}, straight to the side.`,
          // With the arrows written out: B is v × E, and the momentum goes with E × B.
          proof: () => { const forward = (e: number[]) => cross(e, cross([1, 0, 0], e))[0]; return (p * forward([x / c, y / c, 0])) / forward([0, 0, 1]); },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [name, M] = r.pick(PARTICLES), R = (960 * K) / 1.44 / M;
          return {
            question: `Suppose all the mass of ${name} were the mass of its electric field. It has the charge of one electron, up to the sign, and m c² = ${M} MeV. How large would the radius be, in units of 10⁻¹⁸ m? The rule is m c² = ⅔ × 1.44 MeV × 10⁻¹⁵ m / R.`,
            right: { value: R, why: `R = 0.96 / ${M} = ${num(R / 1000)} in units of 10⁻¹⁵ m, and that is ${num(R)} × 10⁻¹⁸ m.` },
            wrong: [
              { value: R / 1000, why: "That is in units of 10⁻¹⁵ m. In units of 10⁻¹⁸ m the number is a thousand times larger.", mistake: "units-slip", work: [`0.96 / ${M} = ${num(R / 1000)}`] },
              { value: 0.75 * R, why: "You took ½, which belongs to the energy of the field. The mass that shows in motion has ⅔.", mistake: "wrong-fraction", work: [`½ × 1.44 / ${M} = ${num(0.72 / M)}, times 1,000`] },
              { value: 1.5 * R, why: "The ⅔ is missing.", mistake: "wrong-fraction", work: [`1.44 / ${M} = ${num(1.44 / M)}, times 1,000`] },
              { value: M / 0.96, why: "The rule got turned over. A heavier particle would have to be smaller.", mistake: "upside-down", work: [`${M} / 0.96 = ${num(M / 0.96)}`] },
            ],
            typed: { unit: "× 10⁻¹⁸ m", hint: "Solve for R in units of 10⁻¹⁵ m first. Then go over to the smaller unit." },
            solution: ["Swap m c² and R in the rule: R = ⅔ × 1.44 × 10⁻¹⁵ m / (m c²).", "⅔ × 1.44 = 0.96.", `0.96 / ${M} = ${num(R / 1000)}, in units of 10⁻¹⁵ m.`, `One of these units is a thousand of the smaller ones, so R = ${num(R)} × 10⁻¹⁸ m.`],
            sense: `For the electron the same sum gives 1,880 of these units. A heavier particle would have to be a smaller ball, ${num(M / 0.511, 2)} times smaller.`,
            proof: () => 1000 / solve((x) => (4 / 3) * charging(K, 1, 1 / x) - M, 0, 1e5),
          };
        }
        if (kind === 1) {
          const [name, Z, R] = r.pick(NUCLEI), value = (0.96 * Z * Z) / R;
          return {
            question: `Take the nucleus of ${name} as a ball with a radius of ${R} × 10⁻¹⁵ m that has the charge of ${Z} protons on its skin. The nucleus is set moving slowly. Which mass does the momentum of its electric field show, as m c²? For one proton charge q²/(4π ε₀) = 1.44 MeV × 10⁻¹⁵ m.`,
            right: { value, why: `⅔ × 1.44 × ${Z}² / ${R} = ${num(value)} MeV.` },
            wrong: [
              { value: 0.75 * value, why: "The ½ belongs to the energy of the field at rest. For the mass that shows in motion it is ⅔.", mistake: "wrong-fraction", work: [`½ × 1.44 × ${Z}² / ${R} = ${num(0.75 * value)} MeV`] },
              { value: value / Z, why: `The charge has to be squared: ${Z} protons are each pushed by all the others.`, mistake: "grows-evenly", work: [`⅔ × 1.44 × ${Z} / ${R} = ${num(value / Z)} MeV`] },
              { value: value / (Z * Z), why: `That is for the charge of one proton. Here there are ${Z}.`, mistake: "stopped-early", work: [`⅔ × 1.44 / ${R} = ${num(value / (Z * Z))} MeV`] },
            ],
            typed: { unit: "MeV", hint: `K grows with the square of the charge, so it is 1.44 × ${Z}². Which fraction belongs to the thing that is asked?` },
            solution: [`The charge is ${Z} times that of one proton, so K = 1.44 × ${Z}² = ${num(K * Z * Z)} MeV × 10⁻¹⁵ m.`, "The field moves along and holds momentum. The mass that this shows is m c² = ⅔ K/R.", `⅔ × ${num(K * Z * Z)} / ${R} = ${num(value)} MeV.`],
            sense: `The whole nucleus has a mass of about ${num({ helium: 3727, carbon: 11175, oxygen: 14895, aluminum: 25126, iron: 52090, silver: 99560, gold: 183430, lead: 193690 }[name], 6)} MeV. So the electric field makes up only a small part of it.`,
            proof: () => 2 * area((t) => Math.sin(t) ** 3 / 2, 0, Math.PI) * charging(K, Z, R),
          };
        }
        const U = r.pick([0.12, 0.15, 0.24, 0.3, 0.45, 0.6, 0.9]), v = r.pick([2, 3, 5, 10, 15, 20, 30]), p = ((4 / 3) * U * v) / C ** 2, tiny = 1e-18;
        return {
          question: `The dome of a band generator is charged, and its field holds ${U} J. It rides past you on a truck at ${v} m/s. How much momentum does the field have, in units of 10⁻¹⁸ kg·m/s? Take c = 3 × 10⁸ m/s.`,
          right: { value: p / tiny, why: `p = (4/3) (U/c²) v = 4/3 × ${U} × ${v} / (9 × 10¹⁶) = ${num(p)}.` },
          wrong: [
            { value: (0.75 * p) / tiny, why: "The factor 4/3 is missing. The momentum of the field alone is a third more than U v/c².", mistake: "wrong-fraction", work: [`${U} × ${v} / (9 × 10¹⁶) = ${num(0.75 * p)}`] },
            { value: (p * C) / tiny, why: "You divided by c only once. The mass of an energy is U/c², with c squared.", mistake: "grows-evenly", work: [`4/3 × ${U} × ${v} / (3 × 10⁸) = ${num(p * C)}`] },
            { value: p / v / tiny, why: `That is the mass of the field, in units of 10⁻¹⁸ kilograms. The momentum is ${v} m/s times this.`, mistake: "stopped-early", work: [`4/3 × ${U} / (9 × 10¹⁶) = ${num(p / v)}`] },
          ],
          typed: { unit: "× 10⁻¹⁸ kg·m/s", hint: "First the mass that belongs to the field, (4/3) U/c². Then times the speed." },
          solution: [`The field has the mass (4/3) U/c² = 4/3 × ${U} / (9 × 10¹⁶) = ${num(p / v)} kg.`, "Momentum is mass times velocity.", `${num(p / v)} × ${v} = ${num(p)} kg·m/s.`],
          sense: "A mass of 10⁻¹⁸ kg is about that of a virus. On a truck nobody would ever feel it. For something as light as an electron it is a different story.",
          proof: () => { let sum = 0; for (let i = 0; i < 2000; i++) { const x = -1 + (i + 0.5) / 1000; sum += (1 - x * x) / 2000; } return (sum * 2 * U * v) / C ** 2 / tiny; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [a, b, c] = r.pick(TRIPLES.filter((t) => t[2] !== 10)), U = r.pick([0.3, 0.6, 0.9, 1.2, 1.5, 3, 6]), p = ((4 / 3) * U * a) / b, beta = `${a}/${c}`;
        return {
          question: `At rest the field of a small charged ball holds ${U} MeV. Now the ball flies at ${beta} of the speed of light. It is squeezed along its path, as relativity asks. How large is the momentum of its field, times c?`,
          right: { value: p, why: `Here 1/√(1 − v²/c²) = ${c}/${b}. So p c = 4/3 × ${U} × ${beta} × ${c}/${b} = ${num(p)} MeV.` },
          wrong: [
            { value: (p * b) / c, why: `That is the rule for a slow ball. At this speed the field is stronger and squeezed, and the momentum grows by ${c}/${b} more.`, mistake: "one-of-two", work: [`4/3 × ${U} × ${beta} = ${num((p * b) / c)} MeV`] },
            { value: (p * c) / b, why: `Both fields get stronger by ${c}/${b}, that is right. But the space they fill is squeezed by the same factor, and that takes one of the two away.`, mistake: "one-of-two", work: [`4/3 × ${U} × ${beta} × (${c}/${b})² = ${num((p * c) / b)} MeV`] },
            { value: 0.75 * p, why: "The factor 4/3 is missing. The momentum of the field alone is a third more than its energy would say.", mistake: "wrong-fraction", work: [`${U} × ${beta} × ${c}/${b} = ${num(0.75 * p)} MeV`] },
          ],
          typed: { unit: "MeV", hint: `The momentum is that of a body with the mass (4/3) U/c². First find 1/√(1 − v²/c²), with v/c = ${beta}.` },
          solution: [`1 − v²/c² = 1 − ${a * a}/${c * c} = ${b * b}/${c * c}, so 1/√(1 − v²/c²) = ${c}/${b}. Call it γ.`, "The part of E across the path grows by γ, and so does B. That makes γ² in each cubic meter. The space is squeezed, 1/γ of its volume, so one γ is left.", "All the rest is as for the slow ball: p c = (4/3) U × (v/c) × γ.", `4/3 × ${U} × ${beta} × ${c}/${b} = 4/3 × ${U} × ${a}/${b} = ${num(p)} MeV.`],
          sense: `Toward the speed of light γ grows without end, and so does the momentum. That is why the ball can never get there.`,
          proof: () => { const g = 1 / Math.sqrt(1 - (a / c) ** 2); return 2 * U * area((t) => (g * Math.sin(t)) * (g * (a / c) * Math.sin(t)) * (Math.sin(t) / 2), 0, Math.PI) / g; },
        };
      }
      if (kind === 1) {
        const lean = r.pick([10, 15, 20, 25, 30, 35, 40, 45, 50, 60]), h = Math.sin((lean * Math.PI) / 180), belt = 100 * (1.5 * h - 0.5 * h ** 3), caps = r.chance(0.35), value = caps ? 100 - belt : belt, H = num(h);
        return {
          question: `Divide all the space around a slow charged ball into a belt and two caps. To the belt belongs every place whose direction from the ball leans at most ${lean}° away from straight sideways. The caps, ahead and behind, are the rest. How many percent of the field's forward momentum are in ${caps ? "the two caps together" : "the belt"}?`,
          right: { value, why: `The belt has the share ${H} of all directions, and in it sin² θ is 1 − ${H}²/3 on average, against ⅔ for all of space. That gives ${num(belt, 4)}% for the belt${caps ? `, and ${num(value)}% for the caps` : ""}.` },
          wrong: [
            { value: caps ? 100 - 100 * h : 100 * h, why: `That is the share of all directions. But the places at the side hold more momentum than those ahead and behind.`, mistake: "one-of-two", work: caps ? [`1 − sin ${lean}° = ${num(1 - h)}`] : [`sin ${lean}° = ${H}`] },
            { value: 100 - value, why: caps ? "That is the belt. The question asks for the caps." : "That is the share of the two caps. The question asks for the belt.", mistake: "stopped-early", work: [`100 − ${num(value, 4)} = ${num(100 - value, 4)}`] },
            { value: caps ? 100 - lean / 0.9 : lean / 0.9, why: `You compared the degrees. But near the path the circles around it are small, and far more places lie at the side.`, mistake: "grows-evenly", work: [`${lean} / 90 = ${num(lean / 90)}`, ...(caps ? [`1 − ${num(lean / 90)} = ${num(1 - lean / 90)}`] : [])] },
          ],
          typed: { unit: "%", hint: "Let x be the forward part of an arrow of length 1. Equal steps in x cover equal shares of all directions, just as with the bands on a ball. What is the average of 1 − x² in the belt?" },
          solution: [`Take an arrow of length 1 from the ball to the place, and call its forward part x. The belt goes from x = −${H} to ${H}, since sin ${lean}° = ${H}.`, `On a ball, bands of equal height have equal areas. So the belt has the share ${H} of all directions.`, `The momentum goes with sin² θ = 1 − x². The average of x² from −${H} to ${H} is ${H}²/3 = ${num((h * h) / 3)}, so in the belt it is ${num(1 - (h * h) / 3)}. Over all directions it is ⅔.`, `Share of the belt: ${H} × ${num(1 - (h * h) / 3)} / ⅔ = ${num(belt / 100, 4)}, that is ${num(belt, 4)}%.`, ...(caps ? [`The caps have the rest: 100 − ${num(belt, 4)} = ${num(value)}%.`] : [])],
          sense: "The momentum of the field sits like a ring around the path, not in front of the ball.",
          proof: () => { const part = (from: number, to: number) => area((t) => Math.sin(t) ** 3, from, to), l = (lean * Math.PI) / 180, all = part(0, Math.PI), mid = part(Math.PI / 2 - l, Math.PI / 2 + l); return (100 * (caps ? all - mid : mid)) / all; },
        };
      }
      const [name, M] = r.pick([["an electron", 0.511], ...PARTICLES] as const), dense = r.chance(0.5), f = dense ? 26 / 35 : 3 / 5, F = dense ? "0.743" : "0.6", unit = name === "an electron" ? 1 : 1000, R = ((4 / 3) * f * K * unit) / M;
      return {
        question: `Somebody spreads the charge of ${name} not over a skin but all through a ball, ${dense ? "dense in the middle and thinning out evenly to nothing at the edge" : "equally dense everywhere"}. Then there is field inside too, and the whole field holds U = ${F} K/R, with K = 1.44 MeV × 10⁻¹⁵ m. If its whole mass, m c² = ${M} MeV, is the mass that the momentum of this field shows, how large is R, in units of ${unit === 1 ? "10⁻¹⁵" : "10⁻¹⁸"} m?`,
        right: { value: R, why: `The momentum always gives (4/3) U/c². So m c² = 4/3 × ${F} × 1.44 / R, and R = ${num(R)}.` },
        wrong: [
          { value: 0.75 * R, why: "You set m c² equal to U. But the mass that shows in motion is 4/3 of that.", mistake: "wrong-fraction", work: [`${F} × 1.44 / ${M} = ${num((0.75 * R) / unit)}${unit === 1 ? "" : ", times 1,000"}`] },
          { value: (0.96 * unit) / M, why: "The ⅔ holds for a charge on the skin, where U is ½ K/R. Here the field holds more.", mistake: "wrong-fraction", work: [`⅔ × 1.44 / ${M} = ${num(0.96 / M)}${unit === 1 ? "" : ", times 1,000"}`] },
          { value: unit === 1 ? M / ((4 / 3) * f * K) : R / 1000, why: unit === 1 ? "The rule got turned over: more mass must mean a smaller ball." : "That is in units of 10⁻¹⁵ m. The question asks for a unit a thousand times smaller.", mistake: unit === 1 ? "upside-down" : "units-slip" },
        ],
        typed: { unit: unit === 1 ? "× 10⁻¹⁵ m" : "× 10⁻¹⁸ m", hint: "Does the average ⅔ over all directions care how strong E is at a distance? Find m c² from U first." },
        solution: ["The charge is still round, so at each distance E is equally strong on all sides, also inside.", "So at every distance the average of sin² θ is ⅔, and the momentum of the field is again (4/3) (U/c²) v.", `m c² = (4/3) U = 4/3 × ${F} × 1.44 / R = ${num((4 / 3) * f * K)} / R.`, `R = ${num((4 / 3) * f * K)} / ${M} = ${num(R / unit)}${unit === 1 ? "" : ` in units of 10⁻¹⁵ m, which is ${num(R)} × 10⁻¹⁸ m`}.`],
        sense: "How the charge is spread changes only the number in front. The size that comes out stays about the same.",
        proof: () => { const inside = (x: number) => (dense ? 4 * x ** 3 - 3 * x ** 4 : x ** 3), U = K * 0.5 * (area((x) => inside(x) ** 2 / (x * x), 0, 1) + 1), share = 2 * area((t) => Math.sin(t) ** 3 / 2, 0, Math.PI); return (share * U * unit) / M; },
      };
    },
  },
  {
    id: "the-glue", name: "What holds the ball together",
    spot: "The mass from the momentum is 4/3 of the mass from the energy. Or something that pushes or pulls moves along, and the question is how much energy it carries.",
    teach: [
      "Press a thick sponge together and snap a rubber band around it. The sponge wants out, the band pulls in, and nothing moves. But there is energy in both, in the pressed sponge and in the stretched band. A charged ball is such a packet. Its field pulls the skin outward, and something else, call it the glue, pulls it inward.",
      "How much energy is in the glue? Let the ball swell by 1 percent. The field goes as 1/R and gives away 1 percent of its energy. The glue fills the ball, so it goes as R³ and takes up 3 percent of its own. At the size where the ball rests, the two must be equal, or it would go on swelling. So the glue has a third of the field: 3 parts field, 1 part glue, 4 in all.",
      "And its momentum? Think of a bicycle. The tight part of the chain runs forward, yet your power goes backward through it, to the rear wheel. Whatever pulls while it moves hands energy back, pull times speed. The moving glue takes its own energy forward and hands exactly as much back: (w + P) v with P = −w. No flow, no momentum. So the field has all the momentum, and it is just right for all four parts of the energy.",
    ],
    plan: [
      "List everything that belongs to the thing: the field, and whatever holds it.",
      "For the ball of the lesson: field U = ½ K/R, glue U/3, together 4/3 U.",
      "For another glue ask how its energy grows with R. At rest, swelling a little must cost nothing.",
      "For a flow of energy take (w + P) v. A push makes P plus, a pull makes it minus.",
      "Check at the end: the whole momentum must be the whole energy times v/c².",
    ],
    say: {
      ask: "From its energy the field has the mass U/c². From its momentum it has a third more. Which one is right?",
      points: ["Both sums are right for the field alone", "The field alone cannot be a ball, because it would fly apart", "What holds it has energy, a third of U, but no momentum", "For the whole ball both ways give 4/3 U/c²"],
      model: "Both are right, but only for the field, and the field is not a whole thing. A ball of charge would fly apart, so something holds it. That something has energy too, a third of what the field has. When it moves, it hands back as much energy as it takes along, so it adds no momentum. Count the whole ball, and energy and momentum both say 4/3 of U/c².",
    },
    step: "How much energy is in the glue?",
    before: { lesson: "field-energy", what: "why every flow of energy has momentum, the flow divided by c²" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.3)) {
          const [story, F, v, pull, to] = r.pick([
            ["You pedal. The tight upper part of the bicycle chain is pulled with {F} N and runs forward at {v} m/s", [100, 150, 200, 250, 300], [0.8, 1, 1.2, 1.5], true, "to the rear wheel"],
            ["A motorboat pulls a water skier by a rope. The rope is pulled with {F} N and moves forward at {v} m/s", [200, 250, 300, 400], [8, 10, 12, 15], true, "to the skier"],
            ["A tractor pulls a wagon by a chain. The chain is pulled with {F} N and moves forward at {v} m/s", [800, 1000, 1500, 2000], [2, 3, 4, 5], true, "to the wagon"],
            ["You push a loaded sled ahead of you with a stiff pole. The pole is pressed with {F} N and moves forward at {v} m/s", [60, 80, 100, 120], [1, 1.2, 1.5, 2], false, "to the sled"],
            ["A locomotive at the rear pushes a train. A rod between two cars is pressed with {F} N and moves forward at {v} m/s", [5000, 8000, 10000, 20000], [5, 10, 15, 20], false, "to the car in front"],
          ] as const);
          const f = r.pick(F), u = r.pick(v), say = (back: boolean, watts: number) => `${back ? "Backward" : "Forward"}, ${num(watts)} W`;
          return {
            question: `${story.replace("{F}", num(f)).replace("{v}", num(u))}. Which way does the energy go through it, and how much each second?`,
            right: { text: say(pull, f * u), value: say(pull, f * u), why: `It goes ${to}, ${pull ? "against" : "along with"} the motion: ${num(f)} × ${u} = ${num(f * u)} W.` },
            wrong: [
              { text: say(!pull, f * u), value: say(!pull, f * u), why: pull ? "The size is right. But whoever pulls sits in front, and the energy goes from there to what is pulled along behind." : "The size is right. But whoever pushes stands behind, and the energy goes from there to what is in front.", mistake: "wrong-way" },
              { text: say(pull, f / u), value: say(pull, f / u), why: "The way is right. But work each second is force times speed: a faster motion hands on more.", mistake: "upside-down", work: [`${num(f)} / ${u} = ${num(f / u)} W`] },
            ],
            solution: ["Ask who does the work and who gets it.", pull ? "The one in front pulls, and the thing behind is pulled along. So the energy comes in at the front and leaves at the rear." : "The one behind pushes, and the thing in front is pushed along. So the energy comes in at the rear and leaves at the front.", `Work each second is force times speed: ${num(f)} × ${u} = ${num(f * u)} W, ${pull ? "backward, against the motion" : "forward, with the motion"}.`],
            sense: "A push hands energy on along the motion, a pull hands it back against the motion. In the rule (w + P) v that is the sign of P.",
            // Book-keeping at the two ends of the moving piece: force on it times its speed.
            proof: () => { const front = pull ? f : -f, rear = -front, comesInAtFront = front * u > rear * u; return say(comesInAtFront, Math.abs(front * u)); },
          };
        }
        const g = r.pick([0.02, 0.03, 0.05, 0.08, 0.1, 0.12, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1.2, 1.5]), all = { field: 3 * g, glue: g, whole: 4 * g };
        const [given, asked] = r.pick([["field", "glue"], ["field", "whole"], ["whole", "field"], ["whole", "glue"], ["glue", "whole"]] as const), G = all[given], value = all[asked];
        const names = { field: "in the field", glue: "in the glue", whole: "in the whole ball" }, how = { field: "The field is three parts of the four.", glue: "The glue is one part, the field three.", whole: "Field and glue together make four parts." };
        const wrong = {
          "field glue": [[4 * g, "That is field and glue together. The question asks for the glue alone.", "stopped-early", `${num(G)} × 4/3`], [G, "The glue pulls as hard as the field on each square meter of skin. But that does not make its energy as large.", "wrong-fraction", "As much as in the field"], [2 * g, "The ⅔ comes from the average over all directions. The glue has a third.", "wrong-fraction", `${num(G)} × ⅔`]],
          "field whole": [[G, "That is the field alone. A ball of field alone would fly apart.", "field-is-all", "The whole is the field"], [g, "That is the glue. Add it to the field.", "stopped-early", `${num(G)} / 3`], [6 * g, "You gave the glue as much as the field has. It has only a third of that.", "wrong-fraction", `2 × ${num(G)}`]],
          "whole field": [[G, "The whole is more than the field. The glue belongs to it too.", "field-is-all", "The whole is the field"], [(2 / 3) * G, "The glue is a third of the field, not a third of the whole.", "wrong-fraction", `${num(G)} × ⅔`], [g, "That is the glue. The rest is the field.", "stopped-early", `${num(G)} / 4`]],
          "whole glue": [[G / 3, "A third of the field, not a third of the whole. Of four parts the glue is one.", "wrong-fraction", `${num(G)} / 3`], [3 * g, "That is the field. The glue is the rest.", "stopped-early", `${num(G)} × ¾`]],
          "glue whole": [[3 * g, "That is the field alone. The glue belongs to the whole as well.", "stopped-early", `3 × ${num(G)}`], [(4 / 3) * g, "The 4/3 is for going from the field to the whole. Here you start from the glue.", "wrong-fraction", `${num(G)} × 4/3`]],
        }[`${given} ${asked}` as "field glue"] as [number, string, string, string][];
        return {
          question: `A charged ball is held together by a glue that fills it evenly and pulls its skin inward, just as hard as the field pulls outward. ${{ field: "The field holds", glue: "The glue holds", whole: "The whole ball, field and glue together, holds" }[given]} ${num(G)} MeV. How much is ${names[asked]}?`,
          right: { value, why: `${how[asked]} So it is ${num(value)} MeV.` },
          wrong: wrong.map(([v, why, mistake, line]) => ({ value: v, why, mistake, work: [`${line}${/\d|⅔|¾/.test(line) ? ` = ${num(v)}` : `: ${num(v)}`} MeV`] })),
          typed: { unit: "MeV", hint: "The glue has a third of the energy that is in the field. Think in parts: how many has each?" },
          solution: ["The energy of the field goes as 1/R, that of the glue as R³. At rest a small swelling must cost nothing, so the glue has a third of the field.", "In parts: field 3, glue 1, together 4.", `Here ${given === "whole" ? "4 parts are" : given === "field" ? "3 parts are" : "1 part is"} ${num(G)} MeV, so ${given === "glue" ? "" : `1 part is ${num(g)} MeV, and `}${asked === "glue" ? "that is the glue" : `${asked === "field" ? 3 : 4} parts are ${num(value)} MeV`}.`],
          sense: "The 4 parts are what the momentum of the field asks for, 4/3 of the field.",
          // The ball rests where the whole energy, field + glue, is least.
          proof: () => { const field = given === "field" ? G : given === "glue" ? solve((u) => slope((x) => u / x + G * x ** 3, 1), 0, 100) : solve((u) => slope((x) => u / x + (G - u) * x ** 3, 1), 0, G); const glue = given === "glue" ? G : given === "whole" ? G - field : solve((q) => slope((x) => field / x + q * x ** 3, 1), 0, 100); return asked === "field" ? field : asked === "glue" ? glue : field + glue; },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const pull = r.chance(0.5), w = r.pick([6, 8, 10, 12, 15, 20, 24, 30]), P = r.pick([2, 3, 4, 5, 6, 8, 10]), v = r.pick([2, 3, 4, 5, 10]), value = (w + (pull ? -P : P)) * v;
          if (P >= w) return null;
          return {
            question: `In a thought experiment a long bar of some stuff holds ${w} J in each cubic meter. It ${pull ? `is stretched and pulls with ${P} N` : `is squeezed and pushes with ${P} N`} on each square meter across it. The bar moves lengthwise at ${v} m/s. How much energy goes forward through each square meter in a second?`,
            right: { value, why: `The flow is (w + P) v, and P is ${pull ? "minus here, because the bar pulls" : "plus here, because the bar pushes"}: (${w} ${pull ? "−" : "+"} ${P}) × ${v} = ${num(value)} W.` },
            wrong: [
              { value: w * v, why: `That is the energy the stuff takes along. It also hands some ${pull ? "back" : "on"} while it moves, because it ${pull ? "pulls" : "pushes"}.`, mistake: "one-of-two", work: [`${w} × ${v} = ${num(w * v)} W`] },
              { value: (w + (pull ? P : -P)) * v, why: pull ? "A bar that pulls hands energy back, against its motion. That has to be taken away." : "A bar that pushes hands energy on, along its motion. That has to be added.", mistake: "wrong-way", work: [`(${w} ${pull ? "+" : "−"} ${P}) × ${v} = ${num((w + (pull ? P : -P)) * v)} W`] },
              { value: P * v, why: `That is only what the ${pull ? "pull" : "push"} does. The stuff also takes its own ${w} J in each cubic meter along.`, mistake: "one-of-two", work: [`${P} × ${v} = ${num(P * v)} W`] },
            ],
            typed: { unit: "W", hint: "Two flows: the energy that the stuff takes along, and force times speed at the cut." },
            solution: [`In one second ${v} m of the bar go through the cut. Per square meter that is ${v} cubic meters with ${w} J each: ${num(w * v)} J forward.`, pull ? `At the cut the front part pulls the rear part along. Force times speed: ${P} × ${v} = ${num(P * v)} J go backward.` : `At the cut the rear part pushes the front part along. Force times speed: ${P} × ${v} = ${num(P * v)} J go forward as well.`, `Together: ${num(w * v)} ${pull ? "−" : "+"} ${num(P * v)} = ${num(value)} J each second, which is ${num(value)} W.`],
            sense: `If the pull were as large as the ${w} J, nothing would be left. That is the glue of the electron.`,
            // Count the bar in slices as it passes, and add the work at the cut bit by bit.
            proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += (w * v) / 1000 + ((pull ? -P : P) * v) / 1000; return sum; },
          };
        }
        if (kind === 1) {
          const bar = r.pick([80, 100, 120, 150, 160, 200, 250]), cm2 = r.pick([0.5, 0.8, 1, 1.5, 2]), v = r.pick([2, 3, 4, 5]), W = bar * 1e5 * cm2 * 1e-4 * v, machine = r.pick(["an excavator", "a tractor", "a garbage truck", "a crane"]);
          return {
            question: `In the hose of ${machine}, oil under a pressure of ${bar / 10} million N/m² moves at ${v} m/s. The opening of the hose is ${cm2} cm². How much power does the oil hand on, only because it pushes on the oil in front?`,
            right: { value: W / 1000, why: `The push is ${bar / 10} × 10⁶ × ${cm2} × 10⁻⁴ = ${num(bar * 10 * cm2)} N. Times ${v} m/s that is ${num(W)} W.` },
            wrong: [
              { value: (bar * 10 * cm2) / 1000, why: "That is the force of the push, in thousands of newtons. Power is force times speed.", mistake: "stopped-early", work: [`${bar / 10} × 10⁶ × ${cm2} × 10⁻⁴ = ${num(bar * 10 * cm2)} N`] },
              { value: W / 10, why: "A square meter has 10,000 square centimeters, not 100.", mistake: "units-slip", work: [`${bar / 10} × 10⁶ × ${cm2} × 10⁻² × ${v} = ${num(W * 100)} W`] },
              { value: (bar * 10 * cm2) / v / 1000, why: "You divided by the speed. But faster oil hands on more each second.", mistake: "upside-down", work: [`${num(bar * 10 * cm2)} / ${v} = ${num((bar * 10 * cm2) / v)} W`] },
            ],
            typed: { unit: "kW", hint: "First the force: pressure times area, with the area in square meters. Then force times speed." },
            solution: [`The area is ${cm2} cm² = ${cm2} × 10⁻⁴ m².`, `The oil behind pushes the oil in front with ${bar / 10} × 10⁶ × ${cm2} × 10⁻⁴ = ${num(bar * 10 * cm2)} N.`, `Force times speed is the power: ${num(bar * 10 * cm2)} × ${v} = ${num(W)} W, or ${num(W / 1000)} kW.`],
            sense: "This is the second flow, P v, in a thing you can see on every building site. A thin hose moves a steel arm, and nearly all the energy comes through the push, not with the oil.",
            // Energy instead of force: pressure times the volume that arrives in one second.
            proof: () => { const litersPerSecond = cm2 * 1e-4 * v * 1000; return (bar * 100 * litersPerSecond) / 1000; },
          };
        }
        const R = r.pick([0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.4, 3]), whole = r.chance(0.5), q = r.pick([1, 1, 2]), k2 = q * q, field = (0.72 * k2) / R, value = whole ? (4 / 3) * field : field / 3;
        return {
          question: `A tiny ball has the charge of ${q === 1 ? "one electron" : "two electrons"} on its skin and a radius of ${R} × 10⁻¹⁵ m. A glue that fills it evenly holds it together. How much energy is ${whole ? "in the whole ball, field and glue together" : "in the glue"}? For the charge of one electron q²/(4π ε₀) = 1.44 MeV × 10⁻¹⁵ m.`,
          right: { value, why: `The field holds ½ × ${num(1.44 * k2)} / ${R} = ${num(field)} MeV, and ${whole ? "the whole ball 4/3" : "the glue a third"} of that.` },
          wrong: [
            { value: field, why: `That is the energy in the field. ${whole ? "The glue comes on top." : "The glue has a third of it."}`, mistake: whole ? "field-is-all" : "stopped-early", work: [`½ × ${num(1.44 * k2)} / ${R} = ${num(field)} MeV`] },
            { value: 2 * value, why: "The ½ in the energy of the field is missing.", mistake: "wrong-fraction", work: [`${num(1.44 * k2)} / ${R} = ${num(2 * field)} MeV`, `${whole ? "4/3" : "⅓"} × ${num(2 * field)} = ${num(2 * value)} MeV`] },
            { value: whole ? field / 3 : (4 / 3) * field, why: whole ? "That is the glue alone." : "That is field and glue together.", mistake: "stopped-early" },
            ...(q === 2 ? [{ value: value / 2, why: "The charge has to be squared: two electrons make four times the energy.", mistake: "grows-evenly", work: [`½ × 2.88 / ${R} = ${num(field / 2)} MeV`] }] : []),
          ],
          typed: { unit: "MeV", hint: "Find the energy of the field first, U = ½ K/R. How large a part of it is the glue?" },
          solution: [q === 1 ? "The charge of one electron gives K = 1.44 MeV × 10⁻¹⁵ m." : "Twice the charge gives four times the K: 4 × 1.44 = 5.76 MeV × 10⁻¹⁵ m.", `The field holds U = ½ × ${num(1.44 * k2)} / ${R} = ${num(field)} MeV.`, `The glue holds a third of it: ${num(field / 3)} MeV.`, ...(whole ? [`Together: ${num(field)} + ${num(field / 3)} = ${num(value)} MeV.`] : [])],
          sense: whole ? "The same number comes out of the momentum of the field, ⅔ K/R. Energy and momentum fit." : "Without the glue the ball would burst. Its share is small, but it cannot be left out.",
          proof: () => { const u = charging(K, q, R), g = solve((x) => slope((s) => u / s + x * s ** 3, 1), 0, 100); return whole ? u + g : g; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [a, b, c] = r.pick(TRIPLES.filter((t) => t[1] / t[2] < 0.93 && t[2] !== 10)), U = r.pick([3, 6, 9, 12, 15, 30]), total = ((4 / 3) * U * c) / b, glue = ((U / 3) * b) / c, value = total - glue;
        return {
          question: `A charged ball at rest has ${U} units of energy in its field and ${U / 3} in the glue that fills it. Now it flies at ${a}/${c} of the speed of light. The glue still has the same energy in each cubic meter, and the ball is squeezed along its path. How much energy does its field hold in flight?`,
          right: { value, why: `The whole ball has ${num((4 / 3) * U)} × ${c}/${b} = ${num(total)}. The squeezed glue has ${U / 3} × ${b}/${c} = ${num(glue)}. The field has the rest.` },
          wrong: [
            { value: (U * c) / b, why: "This rule holds for a whole body that rests by itself. The field alone is only a part of the ball.", mistake: "field-is-all", work: [`${U} × ${c}/${b} = ${num((U * c) / b)}`] },
            { value: total, why: "That is the whole ball in flight, with the glue. The glue still has to be taken away.", mistake: "stopped-early", work: [`${num((4 / 3) * U)} × ${c}/${b} = ${num(total)}`] },
            { value: ((U * b) / c) * (1 / 3 + (2 / 3) * (c / b) ** 2), why: "That is the electric part alone. A field that moves has a magnetic part too, and it holds energy as well.", mistake: "one-of-two", work: [`Electric part: ${U} × ${b}/${c} × (⅓ + ⅔ × ${c * c}/${b * b}) = ${num(((U * b) / c) * (1 / 3 + (2 / 3) * (c / b) ** 2))}`] },
          ],
          typed: { unit: "units", hint: `The whole ball is an ordinary body: its energy grows by 1/√(1 − v²/c²) = ${c}/${b}. What happens to the volume of the glue?` },
          solution: [`Here γ = 1/√(1 − v²/c²) = ${c}/${b}.`, `The whole ball is a thing that holds together, so it follows the rule for every body: (${U} + ${U / 3}) × ${c}/${b} = ${num(total)}.`, `The glue has the same energy in each cubic meter as before, but the ball has only ${b}/${c} of its volume: ${U / 3} × ${b}/${c} = ${num(glue)}.`, `The field has what is left: ${num(total)} − ${num(glue)} = ${num(value)}.`],
          sense: `The field alone has more than ${U} × ${c}/${b} = ${num((U * c) / b)}, and the glue has less than ${U / 3} × ${c}/${b} = ${num(((U / 3) * c) / b)}. Only the two together follow the rule for a whole body.`,
          // Straight from the field: the part along stays, the part across grows by γ and brings its B.
          proof: () => { const v = a / c, g = 1 / Math.sqrt(1 - v * v); return (U / g) * area((x) => (x * x + g * g * (1 + v * v) * (1 - x * x)) / 2, -1, 1); },
        };
      }
      if (kind === 1) {
        const L = 3 * r.pick([2, 3, 4, 5, 6, 8, 10, 12]), W = r.pick([20, 30, 40, 50, 60, 80]), side = r.pick([1, 2, 3]);
        if (W < L) return null;
        return {
          question: `A box with mirrors inside is full of light. The light holds ${L} units of energy, and it presses on the walls with a third of its energy in each cubic meter. The walls hold ${W} units. The box moves slowly at v. The whole momentum must be ${L + W} v/c². How much of it is in the walls, in units of v/c²?`,
          right: { value: W - L / 3, why: `The light alone has (w + P) v/c², which adds up to ${L} + ${L / 3} = ${num((4 / 3) * L)}. That leaves ${L + W} − ${num((4 / 3) * L)} = ${num(W - L / 3)} for the walls.` },
          wrong: [
            { value: W, why: "That would hold if the walls were under no strain. But the light stretches them, and a wall that pulls hands energy back while it moves.", mistake: "one-of-two", work: [`${L + W} − ${L} = ${W}`] },
            { value: W + L / 3, why: "The walls pull, they do not push. So the third has to be taken away from them.", mistake: "wrong-way", work: [`${W} + ${L / 3} = ${num(W + L / 3)}`] },
            { value: (4 / 3) * L, why: "That is the momentum of the light. The question asks for the walls.", mistake: "stopped-early", work: [`${L} × 4/3 = ${num((4 / 3) * L)}`] },
          ],
          typed: { unit: "v/c²", hint: "Find the momentum of the light first. It carries its energy along, and it also pushes." },
          solution: [`Light with w joules in each cubic meter pushes with P = w/3. When it moves along with the box, the flow of energy is (w + w/3) v.`, `So the light has the momentum 4/3 × ${L} = ${num((4 / 3) * L)}, in units of v/c².`, `The whole box holds together by itself, so its momentum is its whole energy, ${L} + ${W} = ${L + W}.`, `The walls have the rest: ${L + W} − ${num((4 / 3) * L)} = ${num(W - L / 3)}.`],
          sense: "It is the riddle of the electron once more, now with light in a box. What pushes out has a third too much, and what holds it has just that much too little.",
          // Look at a cube: the four walls along the motion carry the push on its front, and hand that much energy back.
          proof: () => { const pressure = L / 3 / side ** 3, pull = pressure * side ** 2; return W - pull * side; },
        };
      }
      const [what, n, how, sense] = r.pick([
        ["by a thin skin, like a soap film, that has the same energy in each square meter however far it is stretched", 2, "the area of the skin, so as R²", "Paul Dirac tried an electron with a skin like a soap film in 1962. He hoped that its first wobble would be the muon, but the mass came out four times too small."],
        ["by rubber threads from the center to the skin. The energy in them grows with the square of the radius", 2, "the square of the radius", "Threads or a skin, it makes no difference here: only the power of R decides how much energy is needed for the balance."],
        ["by threads from the center to the skin that always pull equally hard. So their energy grows in step with the radius", 1, "the radius itself", "Another glue, another share. But in each case the momentum fits the whole energy, once everything is counted."],
        ["by a glue that fills it, with the same energy in each cubic meter", 3, "the volume, so as R³", "This is the glue of the lesson. A skin or threads would need another share, and with each of them energy and momentum fit in the end."],
      ] as const), U = 6 * r.pick([1, 2, 3, 4, 5, 6, 8, 10]), whole = r.chance(0.5), g = U / n, value = whole ? U + g : g;
      return {
        question: `Suppose a charged ball is held together ${what}. Its field holds ${U} units of energy. The ball rests at the size where the field and what holds it are in balance. How much energy is ${whole ? "there in all" : "in what holds it"}?`,
        right: { value, why: `Swell the ball by 1 percent: the field gives away 1 percent of ${U}, and what holds it takes up ${n} percent of its own. So it has ${n === 1 ? `just as much, ${num(g)}` : `${U} / ${n} = ${num(g)}`}${whole ? `, and together that is ${num(value)}` : ""}.` },
        wrong: [
          { value: whole ? U + U / (n === 3 ? 2 : 3) : U / (n === 3 ? 2 : 3), why: n === 3 ? "A half would be right for a skin, whose energy goes with the area. This glue fills the ball." : `The third belongs to a glue that fills the ball, with an energy that goes as R³. Here it goes as ${n === 1 ? "R" : "R²"}.`, mistake: "wrong-fraction", work: [`${U} / ${n === 3 ? 2 : 3} = ${num(U / (n === 3 ? 2 : 3))}`, ...(whole ? [`${U} + ${num(U / (n === 3 ? 2 : 3))} = ${num(U + U / (n === 3 ? 2 : 3))}`] : [])] },
          { value: whole ? U + U * n : U * n, why: "You turned it over. What grows quickly with the size needs less energy to hold the balance.", mistake: "upside-down", work: [`${U} × ${n} = ${num(U * n)}`, ...(whole ? [`${U} + ${num(U * n)} = ${num(U + U * n)}`] : [])] },
          { value: whole ? U : U + g, why: whole ? "That is the field alone. What holds it has energy as well." : "That is everything together. The question asks only for what holds the ball.", mistake: whole ? "field-is-all" : "stopped-early" },
          { value: whole ? g : U, why: whole ? "That is only what holds the ball. The field comes on top." : "Equal pushes on the skin do not mean equal energies. It depends on how each one changes with the size.", mistake: whole ? "stopped-early" : "wrong-fraction" },
        ],
        typed: { unit: "units", hint: "Let the ball swell by 1 percent. How much energy does the field, which goes as 1/R, give away? What takes it up?" },
        solution: ["At the size where it rests, a tiny swelling must cost nothing. Otherwise the ball would go on moving.", `The field goes as 1/R. Swell by 1 percent, and it gives away 1 percent of ${U}.`, `What holds the ball goes as ${how}, and takes up ${n} percent of its own energy.`, `The two are equal, so it has ${n === 1 ? `the same ${U}` : `${U} / ${n} = ${num(g)}`} units.`, ...(whole ? [`In all: ${U} + ${num(g)} = ${num(value)}.`] : [])],
        sense,
        proof: () => { const found = solve((x) => slope((s) => U / s + x * s ** n, 1), 0, 1000); return whole ? U + found : found; },
      };
    },
  },
  {
    id: "self-push", name: "Old news inside the ball",
    spot: "A charged ball speeds up, slows down or coasts, and the question is how hard it pushes on itself, which way, and for how long.",
    teach: [
      "Look up at a jet plane. Its sound comes from a place where it no longer is. In a charged ball every part feels all the other parts in this way, for the news of a push travels only as fast as light.",
      "Now a surprise. If the ball coasts, the news is old too, and yet there is no push. Why? News from a moving charge tells two things: where it was, and how fast it was going. The law of its field reckons on from there. If the velocity has stayed the same, the reckoning is right, and each part feels the others just where they are now. It goes wrong only when the velocity has changed since the news set out.",
      "So only the change counts. Add up all the parts, and two numbers are left: the velocity a moment ago minus the velocity now. The moment is 2R/c, the time light needs from one side to the other. Before 3 m/s, now 5: 3 − 5 = −2, a push backward. Before 5, now 3: +2, a push forward. Both 5: nothing. The ball holds on to the motion it had. That is just what a mass does.",
    ],
    see: {
      demo: { plot: "kick" },
      guess: "Think of two parts of a huge charged ball, 3 m apart. Around time 2 one of them is jerked aside and stopped again: it speeds up, then it slows down. When will the other one feel that? Will it be pushed the way the first part speeds up, or against it? And what will it feel long after?",
      saw: "Light needs 10 billionths of a second for 3 m, so the news comes around time 12. It is the same curve, only upside down and a third as large. While the first part speeded up one way, the push that arrives points the other way. After that there is nothing any more: no change, no push. (The graph shows only the part of the field that comes from the acceleration.)",
    },
    plan: [
      "Find the age of the news from the far side: 2R/c.",
      "Write down two velocities: now, and that long ago.",
      "Take “ago minus now”. This way around the sign comes out right.",
      "Multiply by the strength of the ball, K/(3 R² c).",
      "Check: speeding up must give a push backward, coasting none.",
    ],
    say: {
      ask: "A charged ball has no engine and touches nothing. How can it hold itself back when you push it?",
      points: ["Its parts push on each other", "The pushes come late, because news travels at the speed of light", "If the velocity has changed in the meantime, the pushes no longer cancel", "What is left points against the change"],
      model: "All its parts repel each other. As long as the ball rests or coasts, these pushes cancel. But each push is based on news that is a little old. When I speed the ball up, the news no longer fits: it speaks of a slower ball. Then the pushes do not cancel, and what is left points backward. So the ball resists the change, though nothing outside touches it.",
    },
    step: "The sum of all the pushes",
    before: { lesson: "moving-charges", what: "why you feel a charge from where it was, and how the law of its field reckons on from there" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.35)) {
          const R = r.pick([3, 4.5, 6, 7.5, 9, 12, 15, 18, 30, 45, 60, 75, 90, 150]), T = (2 * R) / 30, back = r.chance(0.35);
          if (back) return {
            question: `In a hollow charged ball the news from the far side is ${num(T)} billionths of a second old when it arrives. How large is the radius of the ball? Light goes 30 cm in a billionth of a second.`,
            right: { value: R, why: `In ${num(T)} billionths of a second light goes ${num(2 * R)} cm. That is the way across, so the radius is ${R} cm.` },
            wrong: [
              { value: 2 * R, why: "That is the whole way across the ball. The radius is half of it.", mistake: "stopped-early", work: [`${num(T)} × 30 = ${num(2 * R)} cm`] },
              { value: 4 * R, why: "The news goes across the ball once. You doubled where you should halve.", mistake: "upside-down", work: [`${num(T)} × 30 × 2 = ${num(4 * R)} cm`] },
            ],
            typed: { unit: "cm", hint: "How far does light get in this time? That is the way from one side to the other." },
            solution: [`Light goes ${num(T)} × 30 = ${num(2 * R)} cm in this time.`, `That is the way across, twice the radius. So R = ${R} cm.`],
            sense: "An electron, if it were a ball of 10⁻¹⁵ m, would have news less than 10⁻²³ seconds old.",
            proof: () => solve((x) => (2 * x) / 30 - T, 0, 1000),
          };
          return {
            question: `A hollow charged ball has a radius of ${R} cm. When its near side feels the far side, how old is the news, in billionths of a second? Light goes 30 cm in a billionth of a second.`,
            right: { value: T, why: `The way across is ${num(2 * R)} cm, and ${num(2 * R)} / 30 = ${num(T)}.` },
            wrong: [
              { value: T / 2, why: "That is the way to the center. From side to side there are two radii.", mistake: "one-of-two", work: [`${R} / 30 = ${num(T / 2)}`] },
              { value: 30 / (2 * R), why: "You divided the wrong way around. A larger ball must have older news.", mistake: "upside-down", work: [`30 / ${num(2 * R)} = ${num(30 / (2 * R))}`] },
              { value: T / 100, why: "The radius went in as meters. But the 30 is in centimeters.", mistake: "units-slip", work: [`2 × ${num(R / 100)} / 30 = ${num(T / 100)}`] },
            ],
            typed: { unit: "billionths of a second", hint: "How far is it from one side of the ball to the other?" },
            solution: [`From side to side it is 2 × ${R} = ${num(2 * R)} cm.`, `Light goes 30 cm in a billionth of a second, so this takes ${num(2 * R)} / 30 = ${num(T)} billionths.`],
            sense: "Parts that lie closer together have fresher news. This is the oldest there is in the ball.",
            proof: () => { let t = 0; for (let x = 0; x < 2 * R - 1e-9; x += R / 500) t += R / 500 / 30; return t; },
          };
        }
        const S = r.pick([2, 3, 4, 5, 6, 8]), ago = r.int(0, 12), now = r.int(1, 12), value = S * (ago - now);
        if (ago === now) return null;
        return {
          question: `A charged ball pushes on itself with ${S} nN for each m/s by which its velocity now differs from its velocity a time 2R/c ago. Then it moved ${ago === 0 ? "not at all" : `at ${ago} m/s`}, and now it moves at ${now} m/s in the same direction. How large is its push on itself, with forward as plus?`.replace("Then it moved not at all, and now it moves at", "Then it was at rest, and now it moves at").replace(" in the same direction. How", ago === 0 ? ". How" : " in the same direction. How"),
          right: { value, why: `Ago minus now is ${ago} − ${now} = ${num(ago - now)} m/s. Times ${S} that is ${num(value)} nN.` },
          wrong: [
            { value: -value, why: `The ball has become ${now > ago ? "faster, so it holds itself back" : "slower, so it pushes itself on"}. Take the velocity a moment ago minus the one now, in this order.`, mistake: "wrong-way", work: [`${now} − ${ago} = ${num(now - ago)}`, `${S} × ${num(now - ago).startsWith("−") ? `(${num(now - ago)})` : num(now - ago)} = ${num(-value)} nN`] },
            { value: -S * now, why: "You let the ball be held back by its velocity. If that were so, nothing charged could coast.", mistake: "motion-is-braked", work: [`−${S} × ${now} = ${num(-S * now)} nN`] },
            { value: ago - now, why: "That is the difference of the velocities. Each m/s of it makes a push.", mistake: "stopped-early", work: [`${ago} − ${now} = ${num(ago - now)}`] },
            { value: -S * (ago + now), why: "You added the two velocities. Only their difference pushes.", mistake: "motion-is-braked", work: [`−${S} × (${ago} + ${now}) = ${num(-S * (ago + now))} nN`] },
          ],
          typed: { unit: "nN", hint: "push = strength × (velocity a moment ago − velocity now). Mind the sign." },
          solution: [`The push goes with “ago minus now”: ${ago} − ${now} = ${num(ago - now)} m/s.`, `Each m/s makes ${S} nN: ${S} × ${ago - now < 0 ? `(${num(ago - now)})` : ago - now} = ${num(value)} nN.`],
          sense: now > ago ? "It speeds up, and the push points backward, as it should." : "It slows down, and the push points forward: the ball holds on to the motion it had.",
          proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum -= (S * (now - ago)) / 1000; return sum; },
        };
      }
      if (level === 2) {
        const T = r.pick([4, 5, 6, 8, 10, 12, 20]), a = r.pick([2, 3, 4, 5]), end = r.int(3, 30), t = r.int(1, 45), S = r.pick([2, 3, 4, 5]), brakes = r.chance(0.4), start = brakes ? a * end + r.pick([0, 10, 20, 50]) : 0;
        const v = (x: number) => start + (brakes ? -a : a) * Math.min(end, Math.max(0, x)), ago = v(t - T), now = v(t), over = Math.abs(now - ago), value = S * over, high = Math.max(now, ago), low = Math.min(now, ago), after = t > end, rest = v(end) === 0;
        if (over === 0 || t === end || t === T || t === end + T) return null;
        const speed = (x: number) => (x === 0 ? "at rest" : `at ${x} m/s`), sum = (time: number) => `${brakes ? `${start} − ` : ""}${a} × ${time} = ${v(time)} m/s`;
        return {
          question: `A hollow charged ball has a radius of ${num(T * 0.15)} m, so light needs ${T} ns to cross it. In a thought experiment it ${brakes ? `coasts at ${start} m/s` : "rests"} until the time 0. Then it ${brakes ? "loses" : "gains"} ${a} m/s in every nanosecond until the time ${end} ns, and after that ${rest ? "it is at rest" : "it coasts"}. For each m/s by which its velocity now differs from that ${T} ns ago it pushes on itself with ${S} nN. How hard does it ${brakes ? "push itself on" : "hold itself back"} at the time ${t} ns?`,
          right: { value, why: `Now it is ${speed(now)}, and ${T} ns ago it was ${speed(ago)}. The difference of ${over} m/s makes ${value} nN.` },
          wrong: [
            { value: S * a * T, why: after ? `That is the push in the middle of a long ${brakes ? "braking" : "kick"}. By now part of the news is from the time after it.` : `That would be right if its velocity had been changing for all of the ${T} ns. Look at what it did ${T} ns ago.`, mistake: "news-is-fresh", work: [`${a} × ${T} = ${a * T} m/s`, `${S} × ${a * T} = ${S * a * T} nN`] },
            { value: S * now, why: `You took the whole velocity of now. But ${T} ns ago it was ${speed(ago)}, and only the difference counts.`, mistake: "motion-is-braked", work: [`${S} × ${now} = ${S * now} nN`] },
            { value: 0, why: `Its velocity does not change now, that is right. But old news is still on its way, until ${T} ns after the end.`, mistake: "news-is-fresh", work: ["No change now, so there is no push"] },
            { value: over, why: "That is the difference of the velocities, in m/s. Each m/s makes a push.", mistake: "stopped-early", work: [`${high} − ${low} = ${over}`] },
          ].filter((w) => w.value !== 0 || (after && w.mistake === "news-is-fresh")),
          typed: { unit: "nN", hint: `You need two velocities: at the time ${t} ns, and ${T} ns before that.` },
          solution: [
            after ? `At the time ${t} ns the change is over. It lasted ${end} ns, so the velocity is ${sum(end)}.` : `At the time ${t} ns it has been changing for ${t} ns, so the velocity is ${sum(t)}.`,
            `The oldest news is ${T} ns old, from the time ${num(t - T)} ns. Then ${t - T <= 0 ? `nothing had begun yet, and the ball was ${speed(start)}` : `the velocity was ${sum(Math.min(end, t - T))}`}.`,
            `The difference is ${high} − ${low} = ${over} m/s, and ${S} × ${over} = ${value} nN. It points ${brakes ? "forward, since the ball has become slower" : "backward, since the ball has become faster"}.`,
          ],
          sense: after ? `It is ${t - end} ns since the change ended. At ${T} ns after it, all news fits again and the push is gone.` : brakes ? "A thing with mass does the same: it takes a push to stop it, because it holds on to its motion." : end < T ? "The push has been growing since the kick began. The longer the ball speeds up, the less the old news fits." : `The push grows until ${T} ns after the start, and then it stays the same as long as the kick lasts.`,
          // The sum behind the formula: every distance s in the ball sends the acceleration of its own time.
          proof: () => { let sum = 0; for (let i = 0; i < 20000; i++) { const then = t - ((i + 0.5) / 20000) * T; if (then > 0 && then < end) sum += (a * T) / 20000; } return S * sum; },
        };
      }
      if (r.chance(0.5)) {
        const T = r.pick([4, 5, 6, 8, 10, 20]), S = r.pick([2, 3, 4, 5]), V = r.pick([10, 12, 15, 20, 25, 30, 40]), long = r.pick([3, 7, 15, 25, 30, 50]), value = S * T * V, how = r.pick(["quickly at first and then more slowly", "slowly at first and then faster and faster", "in uneven jerks"]);
        if (long === T) return null;
        return {
          question: `A charged ball pushes on itself with ${S} nN for each m/s by which its velocity now differs from that ${T} ns ago, the time light needs to cross it. Something brings it from rest to ${V} m/s within ${long} ns, ${how}. After that it coasts. How much momentum has its push on itself taken away in all, once everything is quiet again?`,
          right: { value, why: `The curve “velocity ${T} ns ago” is the curve of the velocity, moved ${T} ns to the right. The area between the two is ${T} × ${V}, whatever the shape. Times ${S} that is ${num(value)}.` },
          wrong: [
            { value: S * V * long, why: `You multiplied by the time of the kick. But the full difference of ${V} m/s lasts only for as long as the news is late, ${T} ns.`, mistake: "news-is-fresh", work: [`${S} × ${V} × ${long} = ${num(S * V * long)}`] },
            { value: S * V, why: `That is a force, in nN: the largest push there could be. Momentum is force times time.`, mistake: "stopped-early", work: [`${S} × ${V} = ${S * V}`] },
            { value: value / 2, why: `The ½ is for something that grows evenly from zero. Here every bit of velocity is missed for the full ${T} ns.`, mistake: "wrong-fraction", work: [`½ × ${S} × ${V} × ${T} = ${num(value / 2)}`] },
          ],
          typed: { unit: "× 10⁻¹⁸ kg·m/s", hint: "Draw the velocity against time, and the same curve a little later. What is the area between them? (1 nN for 1 ns is 10⁻¹⁸ kg·m/s.)" },
          solution: [`At every moment the push is ${S} nN times the difference between two curves: the velocity now, and the velocity ${T} ns ago.`, `The second curve is the first one, moved ${T} ns to the right. Look at one thin level, one little bit of velocity: the first curve gets there ${T} ns before the second.`, `So each m/s makes an area of ${T}, and all ${V} m/s together make ${T} × ${V} = ${num(T * V)} m/s × ns. How the ball got there does not matter.`, `Momentum is force times time: ${S} × ${num(T * V)} = ${num(value)}, in units of 10⁻¹⁸ kg·m/s.`],
          sense: `It is always ${S * T} × 10⁻¹⁸ kg times the velocity gained. So the ball behaves as if it had just that much more mass: the electromagnetic mass.`,
          proof: () => { const shape = (x: number) => { const u = Math.min(1, Math.max(0, x / long)); return V * (u + 0.13 * Math.sin(2 * Math.PI * u) + 0.02 * Math.sin(6 * Math.PI * u)); }; return S * area((t) => shape(t) - shape(t - T), 0, long + T, 20000); },
        };
      }
      const [x, y] = r.pick([...TRIPLES, [1, 2], [2, 1], [1, 1], [1, 3], [2, 3]] as (readonly number[])[]), s2 = x * x + y * y, share = (x * x) / s2, value = 1 - 3 * share, sum = `${x * x}/${s2}`, across = r.chance(0.5);
      return {
        question: `Two bits of a charged ball are ${across ? `${x} mm apart along the motion and ${y} mm to the side` : `placed so that for every ${x} mm along the motion they are ${y} mm apart to the side`}. While the news goes from one to the other, the ball moves on by a tiny δ. So the way forward becomes x + δ, and the distance r grows a little too. By how much does the forward part of the push, k x/r³, change? Give the number in front of k δ/s³, where s is the distance without δ.`,
        right: { value, why: `The top gives 1, and the longer distance takes away 3 x²/s² = 3 × ${sum} = ${num(3 * share, 4)}. That leaves ${num(value)}.` },
        wrong: [
          { value: 1, why: "That is only what the top does. The distance r changes as well, and it stands below the line as a cube.", mistake: "one-of-two", work: ["(x + δ)/s³ − x/s³ = δ/s³"] },
          { value: 1 - share, why: "You let r³ grow by one share of δ x/s². A cube grows by three such shares.", mistake: "grows-evenly", work: [`1 − ${sum} = ${num(1 - share)}`] },
          { value: 1 + 3 * share, why: "A longer distance makes the push weaker, so its part has to be taken away.", mistake: "wrong-way", work: [`1 + 3 × ${sum} = ${num(1 + 3 * share)}`] },
        ],
        typed: { unit: "k δ/s³", hint: "Two things change: x on top, and r³ below the line. The distance grows by δ times x/s." },
        solution: [`On top x becomes x + δ. That alone adds δ/s³, so 1 of our units.`, "The distance grows only by the part of δ that lies along the line between the two bits: δ x/s. That is the share δ x/s² of it.", "Below the line stands r³, which grows by three such shares. So x/s³ loses 3 x² δ/s⁵.", `Here x²/s² = ${x * x}/(${x * x} + ${y * y}) = ${num(share, 4)}. Together: 1 − 3 × ${num(share, 4)} = ${num(value)}.`],
        sense: `In line it is −2, side by side +1, and on average over all directions x²/s² is ⅓, which gives 0. This pair is ${value < -0.1 ? "nearer to the line, and pushes backward" : value > 0.1 ? "nearer to the side, and pushes a little forward" : "almost at the angle where nothing is left"}.`,
        // Move the pair by a small δ and look at what really happens to x/r³.
        proof: () => slope((d) => (x + d) / Math.hypot(x + d, y) ** 3, 0) * Math.hypot(x, y) ** 3,
      };
    },
  },
  {
    id: "push-parts", name: "Mass part, light part, and the rest",
    spot: "The push of a charge on itself is taken apart: which part grows, stays or fades as the ball shrinks, what the drag does, and what happens if only the drag is kept.",
    teach: [
      "Three lamps hang on one knob, and the knob is the radius R of the ball. Turn it down to a tenth. The first lamp gets ten times brighter, the second does not change, and the third is down to a tenth. At a hundredth it is 100, 1 and 0.01. So the first runs away and the third goes out. Those are the three parts of the push: with 1/R, without R, and with R.",
      "Each one has its own job. The first goes against the acceleration a. That is what a mass does, and it is the infinite trouble. The second goes with the rate of change of a. In a charge that swings, it always points against the motion and takes out just the energy that leaves as light. So the good one and the bad one come in one packet.",
      "What if you keep only the second one, for a point? Then m a = m τ × (rate of change of a), so a grows at the rate a/τ. An acceleration that feeds itself! It becomes 2.72 times as large in each τ, and for an electron τ is only 6.3 × 10⁻²⁴ s. If you forbid this, the electron has to begin moving about one τ before it is pushed.",
    ],
    see: {
      demo: { plot: "selfpush" },
      guess: "Set the radius to 0.5 and read off the three numbers. Now you will halve it to 0.25. Which number doubles, which one stays, and which one is halved? Then go to 0.05.",
      saw: "At 0.5 they are 2.00, 1.00 and 0.33. At 0.25 they are 4.00, 1.00 and 0.17, and at 0.05 the first is 20. The drag stays at 1 all the time. So no radius gets rid of the first part and keeps the second.",
    },
    plan: [
      "Say which part it is: against a (mass), with the rate of change of a (drag), or the next one.",
      "Look where R stands in it: below the line, nowhere, or above.",
      "For something that swings, the rate of change brings a factor ω: the drag is ω R/c times the first part.",
      "For the drag alone use τ = 6.3 × 10⁻²⁴ s, and a factor 2.72 for each τ.",
    ],
    say: {
      ask: "The push of an electron on itself gives nonsense. Why can't one cross it out and go on?",
      points: ["One part of the push is infinite for a point", "Another part of the same push is the drag that pays for the light", "This drag is real: light carries energy away", "Both come out of one sum, so whoever drops it needs another source for the drag"],
      model: "Because a good thing hangs on it. The push has several parts. One of them grows without limit when the ball shrinks to a point, and that is the nonsense. But another part is the drag on a charge that gives off light. That one is real, for the light takes energy away and something has to pay for it. If I cross out the whole push, the light comes free of charge.",
    },
    step: "Mass first, then drag",
    before: { lesson: "scattering", what: "why a charge that shakes and gives off light must be braked, and how strongly" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.3)) {
          const n = r.pick([2, 3, 4, 5, 6, 7, 8, 10]), who = r.pick(["Dirac's equation", "the equation that keeps only the drag"]);
          return {
            question: `By ${who} an electron with nothing near it can run away: in each time τ its acceleration becomes e = 2.72 times as large. How many times as large is it after ${n} τ?`,
            right: { value: Math.exp(n), why: `${n} times in a row a factor of 2.72: e to the power ${n} is ${num(Math.exp(n))}.` },
            wrong: [
              { value: n * Math.E, why: "You added where you should multiply. Each τ takes what is there by then and makes it 2.72 times as large.", mistake: "grows-evenly", work: [`${n} × 2.72 = ${num(n * Math.E)}`] },
              { value: n, why: `${n} is how often it is multiplied. Now do the multiplying.`, mistake: "stopped-early" },
              { value: Math.exp(n - 1), why: `That is one τ too early. The first τ counts too, and that makes ${n} factors.`, mistake: "stopped-early", work: [`2.72 to the power ${n - 1} = ${num(Math.exp(n - 1))}`] },
            ],
            typed: { unit: "times", hint: `Multiply by 2.72 again and again, ${n} times.` },
            solution: ["In each τ the acceleration is multiplied by e = 2.72, and the next τ starts from the new value.", `After ${n} τ that is 2.72 multiplied ${n} times by itself, e to the power ${n}.`, `It is ${num(Math.exp(n))}.`],
            sense: `For an electron ${n} τ are only ${num(n * 6.3, 2)} × 10⁻²⁴ seconds. No real electron runs away like this.`,
            proof: () => { let a = 1; for (let i = 0; i < 100000 * n; i++) a += a / 100000; return a; },
          };
        }
        const n = r.pick([2, 4, 5, 8, 10, 20]), part = r.int(0, 2);
        // In a steady shake the first part times the next one is always ⅔ of the drag squared, so the three cannot be chosen freely.
        const [first, drag, next] = r.pick([[6, 3, 1], [8, 2.4, 0.48], [10, 1.5, 0.15], [12, 1.2, 0.08], [12, 3, 0.5], [15, 1.5, 0.1], [15, 3, 0.4], [15, 4.5, 0.9], [20, 3, 0.3], [20, 6, 1.2], [24, 2.4, 0.16], [24, 6, 1], [30, 3, 0.2], [30, 6, 0.8], [40, 6, 0.6], [45, 4.5, 0.3], [60, 3, 0.1], [60, 6, 0.4]] as const);
        const now = [first * n, drag, next / n], old = [first, drag, next], names = ["The first part, against the acceleration,", "The second part, the drag,", "The next part, with the rate of change of the rate of change,"], where = ["stands below the line in", "does not appear in", "stands above the line in"];
        return {
          question: `A charged ball is shaken. The first three parts of its push on itself are, at their largest, ${first} nN against the acceleration, ${drag} nN of drag, and ${next} nN from the next part. Now the ball is made ${n} times smaller, with the same charge and the same shaking. How large is ${["the first part", "the drag", "the next part"][part]} then?`,
          right: { value: now[part], why: [`It goes as 1/R, so it is ${n} times as large.`, "The radius does not appear in it, so it stays as it was.", `It goes as R, so it is ${n} times smaller.`][part] },
          wrong: [
            { value: old[part] * n === now[part] ? first : old[part] * n, why: part === 0 ? "That is right for the drag, which does not contain R. This part has R below the line." : `The first part does that. ${part === 1 ? "The drag" : "The next part"} has another rule.`, mistake: "parts-alike", work: part === 0 ? [`Still ${first} nN`] : [`${old[part]} × ${n} = ${num(old[part] * n)} nN`] },
            { value: part === 2 ? next : old[part] / n, why: part === 2 ? "That is right for the drag, which does not contain R. This part has R above the line." : part === 0 ? "A smaller ball, a smaller push? Not here. Its parts are closer together and push harder." : "A smaller ball, a smaller push? The R cancels in the drag.", mistake: part === 2 ? "parts-alike" : "bigger-is-more", work: part === 2 ? [`Still ${next} nN`] : [`${old[part]} / ${n} = ${num(old[part] / n)} nN`] },
            { value: [first * n * n, drag * n * n, next / n ** 3][part], why: ["There is R² below the line in K/(3 R² c). But the age of the news, 2R/c, brings one R back on top.", "There is R² below the line in K/(3 R² c). But here the age of the news, 2R/c, comes in squared, and the R² cancels.", "The age of the news, 2R/c, comes in as a cube here. But R² below the line takes two of the three R away."][part], mistake: "one-of-two" },
          ],
          typed: { unit: "nN", hint: "Where does R stand in this part: below the line, above it, or nowhere?" },
          solution: [`${names[part]} is ${["(2/3) K a/(R c²)", "(2/3) K × (rate of change of a)/c³", "(4/9) K R × (second rate of change of a)/c⁴"][part]}. So R ${where[part]} it.`, [`${n} times smaller below the line makes ${n} times as much: ${first} × ${n} = ${num(first * n)} nN.`, `So nothing changes: ${drag} nN.`, `${n} times smaller above the line makes ${n} times less: ${next} / ${n} = ${num(next / n)} nN.`][part]],
          sense: `All three after the shrinking: ${num(now[0])}, ${drag} and ${num(now[2])} nN. One runs away, one stays, one fades.`,
          // Shake a ball with the full rule "ago minus now" and pick the parts out by their rhythm.
          proof: () => { const push = (R: number, w: number) => { const T = 2 * R, lag = (t: number) => Math.sin(w * (t - T)) - Math.sin(w * t); return [lag(Math.PI / 2 / w) / (3 * R * R), -lag(0) / (3 * R * R)]; }, R = 1e-3; if (part === 0) return (first * push(R / n, 1)[1]) / push(R, 1)[1]; if (part === 1) return (drag * push(R / n, 1)[0]) / push(R, 1)[0]; const rest = (x: number) => (2 / 3) / x - push(x, 1)[1]; return (next * rest(0.05 / n)) / rest(0.05); },
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const R = r.pick([5, 8, 10, 12, 15, 20, 25, 30]), f = r.pick([10, 15, 20, 25, 30, 40, 50, 60, 80, 100]), x = (2 * Math.PI * f * 1e6 * R) / 100 / C, value = 1 / x;
          if (x > 0.5) return null;
          return {
            question: `A charged metal ball with a radius of ${R} cm is shaken to and fro ${f} million times a second. Compare the largest values: how many times as large as the drag is the first part of its push on itself, the one against the acceleration? Take c = 3 × 10⁸ m/s.`,
            right: { value, why: `The parts are (2/3) K a/(R c²) and (2/3) K ω a/c³. The first divided by the second is c/(ω R) = ${num(value)}.` },
            wrong: [
              { value: x, why: "You turned it over. For a ball that is small and slowly shaken, the first part is the larger one.", mistake: "upside-down", work: [`ω R/c = ${num(x)}`] },
              { value: value * 2 * Math.PI, why: `ω is not the number of swings in a second. It counts radians, and each swing has 2π of them.`, mistake: "units-slip", work: [`3 × 10⁸ / (${f} × 10⁶ × ${R / 100}) = ${num(value * 2 * Math.PI)}`] },
              { value: value / 2, why: "You took the way across the ball, 2 R. In the ratio of the two parts only R is left.", mistake: "wrong-fraction", work: [`c/(2 ω R) = ${num(value / 2)}`] },
            ],
            typed: { unit: "times", hint: "In a swing the rate of change of a is at most ω times a, with ω = 2π × the number of swings in a second." },
            solution: ["The first part is (2/3) K a/(R c²). The drag is (2/3) K × (rate of change of a)/c³.", "In a swing the rate of change of a is at most ω a. So the first divided by the second is c/(ω R).", `ω = 2π × ${f} × 10⁶ = ${num(2 * Math.PI * f * 1e6)} radians in a second, and R = ${R / 100} m.`, `3 × 10⁸ / (${num(2 * Math.PI * f * 1e6)} × ${R / 100}) = ${num(value)}.`],
            sense: `The waves it sends out are ${num(300 / f)} m long, much longer than the ball. In such a case most of the push only resists, and little of it costs energy.`,
            // The two parts straight from "velocity ago minus now", for a much smaller ball, scaled up by the known powers of R.
            proof: () => { const w = 2 * Math.PI * f * 1e6, small = R / 100 / 1000, T = (2 * small) / C, lag = (t: number) => Math.sin(w * (t - T)) - Math.sin(w * t); return lag(0) / lag(Math.PI / 2 / w) / 1000; },
          };
        }
        const tau = 6.3, k = r.pick([2, 3, 4, 5, 6, 8, 9, 10, 12]), m = r.pick([1, 2, 5]), N = m * 10 ** k, t = tau * Math.log(N), what = r.pick(["the drag alone", "Dirac's recipe"]);
        return {
          question: `By ${what} an electron can run away: a = a₀ e^(t/τ), with τ = 6.3 × 10⁻²⁴ s. After what time is its acceleration ${num(N)} times what it was, in units of 10⁻²⁴ s?`,
          right: { value: t, why: `e^(t/τ) = ${num(N)} means t/τ = ${num(Math.log(N))}. And ${num(Math.log(N))} × 6.3 = ${num(t)}.` },
          wrong: [
            { value: Math.log(N), why: "That is the time counted in τ. One τ is 6.3 of the units asked for.", mistake: "stopped-early", work: [`2.303 × ${num(Math.log10(N))} = ${num(Math.log(N))}`] },
            { value: tau * Math.log10(N), why: "You counted the factors of ten. But in one τ it grows by 2.72, not by 10. Each factor of ten takes 2.3 τ.", mistake: "units-slip", work: [`${num(Math.log10(N))} × 6.3 = ${num(tau * Math.log10(N))}`] },
            { value: N * tau, why: "You let it grow evenly. Each τ multiplies what is there.", mistake: "grows-evenly", work: [`${num(N)} × 6.3 = ${num(N * tau)}`] },
          ],
          typed: { unit: "× 10⁻²⁴ s", hint: "Each factor of 10 takes 2.303 τ. For a factor of 2 it is 0.693 τ, and for 5 it is 1.609 τ." },
          solution: [`We need e^(t/τ) = ${num(N)}.`, `A factor of 10 takes 2.303 τ, and here there are ${k} of them: ${num(2.302585 * k)} τ.${m === 1 ? "" : ` The factor ${m} takes ${m === 2 ? "0.693" : "1.609"} τ more.`}`, `Together t = ${num(Math.log(N))} τ.`, `${num(Math.log(N))} × 6.3 = ${num(t)}, in units of 10⁻²⁴ s.`],
          sense: `In this time light goes only ${num(t * 0.3, 2)} × 10⁻¹⁵ m, some widths of a nucleus. If electrons really did this, there would be no quiet matter at all.`,
          proof: () => { let a = 1, time = 0; const step = 0.0005; while (a < N) { a *= 1 + step + (step * step) / 2; time += step; } return time * tau; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const lambda = r.pick([100, 122, 200, 254, 300, 400, 486, 500, 589, 600, 656, 700]), w = (2 * Math.PI * C) / (lambda * 1e-9), tau = 6.3e-24, life = 1 / (w * w * tau) / 1e-9;
        return {
          question: `An electron in an atom swings as on a spring and gives off light with a wavelength of ${lambda} nm. Its drag is m τ × (rate of change of a), with τ = 6.3 × 10⁻²⁴ s. After how many nanoseconds has the energy of the swing fallen to 37%? Take c = 3 × 10⁸ m/s.`,
          right: { value: life, why: `In a swing the drag is −m ω² τ v, and it takes away the share ω² τ of the energy each second. The time is 1/(ω² τ) = ${num(life)} ns.` },
          wrong: [
            { value: 2 * life, why: "That is the time for the width of the swing. The energy goes with its square, so it falls twice as quickly.", mistake: "grows-evenly", work: [`2/(ω² τ) = ${num(2 * life)} ns`] },
            { value: life * 4 * Math.PI ** 2, why: "You used the number of swings in a second. ω is 2π times that.", mistake: "units-slip", work: [`${num(C / (lambda * 1e-9))} swings a second, squared, times τ, turned over: ${num(life * 4 * Math.PI ** 2)} ns`] },
            { value: 1 / (w * tau) / 1e6, why: "That is the number of radians, in millions. Divide it by ω to get a time.", mistake: "stopped-early", work: [`1/(ω τ) = ${num(1 / (w * tau))}`] },
          ],
          typed: { unit: "ns", hint: "In a swing a = −ω² x, so its rate of change is −ω² v. What is then the power that the drag takes, compared with the energy m v² (on average)?" },
          solution: [`ω = 2π c/λ = 2π × 3 × 10⁸ / (${lambda} × 10⁻⁹) = ${num(w)} radians in a second.`, "In a swing a = −ω² x, so the rate of change of a is −ω² v. The drag is −m ω² τ v, a push against the motion.", "It takes the power m ω² τ v². Over a whole swing m v² is on average just the energy: half is energy of motion, half is in the spring.", `So the share ω² τ = ${num(w * w * tau)} of the energy is lost each second.`, `It falls to 37% in 1/(ω² τ) = ${num(life * 1e-9)} s, or ${num(life)} ns.`],
          sense: lambda === 589 ? "Real sodium atoms glow for about 16 ns. This strange drag is a real thing." : "For the yellow light of sodium this rule gives 15.5 ns, and about 16 are measured. The drag is real, though its brother, the first part, is nonsense.",
          // Let a spring with a thousand times more drag really swing, and wait until its energy is down to 37%.
          proof: () => { const drag = 0.005; let x = 1, v = 0, t = 0; const dt = 0.01; while ((x * x + v * v) / 2 > 0.5 / Math.E) { v -= (x + drag * v) * dt; x += v * dt; t += dt; } return (t * drag * 1e9) / (w * w * tau); },
        };
      }
      const g = r.pick([1, 2, 3, 4, 5, 6, 8]), field = g * 1e5, a = 1.76e11 * field, tau = 6.3e-24;
      if (kind === 1) {
        const before = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), share = 100 * Math.exp(-before / 6.3), who = r.pick(["Somebody switches on a steady electric field around an electron", "A steady force begins to act on an electron"]);
        return {
          question: `${who} at the time 0. The rule that keeps only the drag, with running away forbidden, makes the electron start early: before the time 0 its acceleration is (F/m) e^(t/τ), with τ = 6.3 × 10⁻²⁴ s. How large is it ${before} × 10⁻²⁴ s before the force begins, in percent of the final F/m?`,
          right: { value: share, why: `Before the push t is negative: e^(−${before}/6.3) = ${num(share / 100)}, so ${num(share)}%.` },
          wrong: [
            { value: 100 - (100 * before) / 6.3, why: "You let it rise along a straight line. It rises by the same factor in equal times, not by the same amount.", mistake: "grows-evenly", work: [`1 − ${before}/6.3 = ${num(1 - before / 6.3)}`] },
            { value: 100 * Math.exp(before / 6.3), why: "The time is before zero, so t is minus. The acceleration must be less than in the end, not more.", mistake: "wrong-way", work: [`e^(${before}/6.3) = ${num(Math.exp(before / 6.3))}`] },
            { value: 100 - share, why: "That is what is still missing. The question asks how large it is already.", mistake: "stopped-early", work: [`1 − ${num(share / 100)} = ${num(1 - share / 100)}`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "%", hint: "How many τ before the push is it? For each τ that you go back, the acceleration is 2.72 times smaller." },
          solution: [`Go back in time: ${before} × 10⁻²⁴ s are ${before}/6.3 = ${num(before / 6.3)} τ.`, `For each τ further back the acceleration is 2.72 times smaller.`, `So it is e^(−${num(before / 6.3)}) = ${num(share / 100)} of F/m, or ${num(share)}%.`],
          sense: "An effect before its cause, though only for a time in which light goes the width of a nucleus. No experiment could see it, but it is a high price for a law.",
          proof: () => { let y = 100; for (let i = 0; i < 20000; i++) y -= (y * before) / 6.3 / 20000; return y; },
        };
      }
      const v = a * tau, unit = 1e-7, F = r.pick(["between two metal plates", "in front of a charged wall", "inside an accelerating tube"]);
      return {
        question: `An electron rests ${F}. At the time 0 a field of ${num(field)} V/m is switched on, which will give it an acceleration of ${num(a)} m/s². The rule with only the drag, and with running away forbidden, says that before this moment its acceleration is already ${num(a)} × e^(t/τ), with τ = 6.3 × 10⁻²⁴ s. How fast is it when the field comes on, in units of 10⁻⁷ m/s?`,
        right: { value: v / unit, why: `All the early acceleration together is as much as the full one for a time τ: ${num(a)} × 6.3 × 10⁻²⁴ = ${num(v)} m/s.` },
        wrong: [
          { value: v / 2 / unit, why: "The ½ is for a straight rise that begins at one definite moment. This curve comes from far back, and the area under it is the full height times τ.", mistake: "wrong-fraction", work: [`½ × ${num(a)} × 6.3 × 10⁻²⁴ = ${num(v / 2)}`] },
          { value: v / Math.E / unit, why: "You took the acceleration one τ earlier for the whole time. It climbs to the full value until the field comes on.", mistake: "one-of-two", work: [`${num(a)} / 2.72 × 6.3 × 10⁻²⁴ = ${num(v / Math.E)}`] },
          { value: tau / 1e-24, why: "That is only the time τ. The speed is the area under the curve: τ times the acceleration.", mistake: "stopped-early" },
        ],
        typed: { unit: "× 10⁻⁷ m/s", hint: "The speed is the area under the curve of the acceleration. For e^(t/τ), from far back up to 0, that is τ times the height at the end." },
        solution: ["The velocity is the area under the curve of the acceleration, from far back up to the time 0.", "The curve is e^(t/τ). Its slope is the curve itself divided by τ. So the area up to any moment is τ times the height there.", `At the time 0 the height is ${num(a)} m/s².`, `v = ${num(a)} × 6.3 × 10⁻²⁴ = ${num(v)} m/s.`],
        sense: "A snail is thousands of times faster. Still, it should be exactly zero for something that nobody has pushed yet.",
        proof: () => (area((x) => a * Math.exp(x), -40, 0, 20000) * tau) / unit,
      };
    },
  },
  {
    id: "repairs", name: "What infinity tells, and how people tried to mend it", concept: true,
    spot: "The theory gives infinity, and the question is what that means. Or somebody changes the theory to get rid of it, and you are asked what is gained, what is lost, and what must still come out right.",
    teach: [
      "Fill a bathtub and pull the plug. A rule for the whirl says: half as far from the middle, twice as fast. So in the very middle the water should be infinitely fast. Look, and you see what really happens: there is a hole with air in it. The rule is good, and it stops where something else takes over. An infinity in a theory is like this. It marks a place where a piece is missing, and does not show us the piece.",
      "A repair of the electron has to do three things at once. Take away the infinity. Leave everything that has been tested as it is: the push between charges down to about 10⁻¹⁸ m, relativity, the adding of fields. And keep the drag that pays for the light. Born and Infeld lose the adding. Dirac gets electrons that run away or start too early. Wheeler and his student take the drag from all other charges, partly ahead of time. Bopp needs a length that nobody can give him.",
      "What is done today is more modest. Put in the mass that is measured, field and all, and never ask for the bare one. Then everything else comes out finite, and amazingly exact. But the mass was put in. The theory does not explain it.",
    ],
    see: {
      demo: { plot: "sharpball" },
      guess: "Here is another formula with an infinity. The field at the skin of a ball at 30 kV grows as the ball shrinks. What does it say for 1 mm, and for no radius at all? And what does real air do, long before that?",
      saw: "The curve climbs out of the picture on the left. For 1 mm it says 30 million volts per meter, for a point it says infinity. But the red line is at 3 million. At a radius of 10 mm the air breaks down, sparks and wind begin, and the simple formula is over. Something else takes over, long before infinity.",
    },
    plan: [
      "If there is an infinity, ask where the theory left the tested ground.",
      "For a repair ask: is the infinity really gone?",
      "Then: does everything that was tested still come out right, far away and at slow speeds?",
      "Then: what pays for the light?",
      "Ask what was put in from measurements. That much is not explained.",
    ],
    say: {
      ask: "Physicists predict the strength of the electron as a magnet to one part in a trillion. How can that be, if its mass comes out infinite?",
      points: ["The infinite part always comes together with the mass", "Nobody ever measures the electron without its field", "The measured mass is put in, and the infinite parts disappear with it", "Other numbers then come out finite, but the mass itself is not explained"],
      model: "The infinite part only ever shows up as a part of the mass. And nobody can weigh an electron without its field, so what we measure is the two together. If I put this measured mass into the equations, the infinite parts are gone from everything else. Then the strength of the magnet comes out finite, and very exact. But the price is that the mass went in as a number. The theory cannot tell me why it has this value.",
    },
    step: "How physicists live with it",
    make: fromCases({
      1: [
        (r) => {
          const [what, rule, real] = r.pick([
            ["Water runs through a funnel that gets narrower. The rule “speed is flow divided by area” gives an infinite speed at a tip of no width", "the rule for the flow of water", "near the tip there is no smooth water any more, only single molecules"],
            ["The pull of a small heavy ball goes as 1/r². For r = 0 that is infinite", "the rule 1/r²", "inside the ball the mass is spread around you, and in the middle the pull is zero"],
            ["Water whirls down a drain, twice as fast at half the distance from the middle. In the very middle it should be infinitely fast", "the rule for the whirl", "in the middle there is a hole with air in it"],
            ["The field at a tip of metal grows as the tip gets sharper. For a perfect point it is infinite", "the rule for smooth metal", "a real tip ends in a few atoms, and the air around it breaks down"],
            ["In a shock wave the pressure climbs so steeply that the simple theory gives a slope without limit", "the simple theory", "in a very thin layer friction and heat matter, and the theory has left them out"],
          ] as const);
          return {
            question: `${what}. What does this infinity tell you?`,
            right: [`That ${rule} does not hold there any more`, `Up to there it works. But ${real}.`],
            wrong: [["That there really is something infinite there", `Nothing in this case is infinite when you look: ${real}.`, "infinity-is-real"], [`That ${rule} is false and should be thrown away`, "Everywhere else it gives the right numbers. A rule can be good and still have an end.", "blames-the-sums"]],
            solution: ["No instrument can ever show an infinite value. So it is a message about the theory.", `Ask what the rule has left out. Here ${real}.`, "So the rule is good up to that place, and beyond it another piece of physics is needed."],
            sense: "The electron is a case of the same kind. The only difference is that nobody has found the missing piece yet.",
            because: "The same rule was tested a little farther out and agreed, so neither the rule nor the sum can be plain wrong. What changes on the way in is what the world is made of there.",
          };
        },
        (r) => {
          const [thing, needs] = r.pick([["A radio mast", "a transmitter that feeds in power all the time"], ["The aerial of a phone", "the battery, all the time it sends"], ["A ring in which electrons go around and give off X-rays", "fresh energy on every round"]] as const);
          return {
            question: `${thing} needs ${needs}. Suppose charges felt no drag at all when they give off light or radio waves. What would be wrong then?`,
            right: ["The waves would get their energy for free", "They carry energy away, and somebody has to pay for it. Something has to push against the shaking charges, or the source of power would have nothing to do."],
            wrong: [["Nothing, the waves need no energy", "They warm what they hit, and they make currents in far-off receivers. So they do carry energy.", "does-not-decide"], ["The charges would become infinitely heavy", "The infinite mass belongs to another part of the push. Without any push on itself a charge would have less trouble with its mass, not more.", "parts-alike"]],
            solution: ["The waves take energy with them. Energy is conserved, so it must come from somewhere.", `It comes from ${needs.startsWith("the battery") ? "the battery" : needs.startsWith("fresh") ? "the energy fed in on every round" : "the transmitter"}.`, "But a source can only do work if something pushes back. This is the drag on the charges that shine."],
            sense: "A generator turns easily as long as nobody uses its current. It gets hard to turn at the moment when it has to deliver.",
            because: "The bill for electricity goes up when the thing sends and down when it is silent. So the waves cost something, and a cost needs a force that works against the motion.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), field = r.pick(["the field of a proton and that of an electron next to it", "the fields of two lamps that shine through each other", "the field of a magnet and that of a radio wave"]);
          return {
            question: `Born and Infeld changed the equations so that no electric field can be stronger than a certain limit. Now the energy of a point charge is finite. ${who} asks what is lost. What about ${field}?`,
            right: ["They would no longer just add up", "If two strong fields could be added without end, their sum would pass the limit. So the rule of adding must fail."],
            wrong: [["They would not feel anything of the change", "The change is large only where fields are strong. But a law with a limit cannot let fields add freely, and that touches every sum we do.", "one-of-two"], ["They would become infinitely strong", "It is the other way around. The limit was put in to stop just that.", "wrong-way"]],
            solution: ["The new rule says: no field above the limit.", "Take two fields that are each just under the limit. Their plain sum would lie above it.", "So the true result must be less than the sum. Fields no longer add in the easy way, and nearly every problem gets hard."],
            sense: "For weak fields the difference would be tiny, since they are far from the limit. That is why the idea is not easy to rule out.",
            because: "A lid and free adding cannot live together. Whatever has a highest value, as speeds have the speed of light, needs another rule for putting two of them together.",
          };
        },
        (r) => {
          const [good, digits] = r.pick([["the strength of the electron as a tiny magnet", "one part in a trillion"], ["a tiny shift between two levels of hydrogen", "about one part in a million"]] as const);
          return {
            question: `The quantum theory of electrons and light predicts ${good} to ${digits}. What does it say about the mass of the electron?`,
            right: ["Nothing, for the mass has to be measured", "The infinite parts are hidden in the mass that is measured. So the mass is a thing you put in, not a thing you get out."],
            wrong: [["It predicts the mass just as exactly", "It would be nice. But the mass is one of the numbers that you must give to the theory before it says anything.", "does-not-decide"], ["It says that the mass is truly infinite", "The bare sum gives no sensible number, that is right. But nobody reads that as the mass. The electron has been weighed.", "infinity-is-real"]],
            solution: ["You can never weigh an electron without its field. What is measured is always both together.", "So this measured mass goes into the equations, and the infinite parts disappear into it.", "All else then comes out finite and exact. But a number that went in was not explained."],
            sense: "It is like a map with the right shape and no scale. Give it one length, and you can read off all the others.",
            because: "The same theory describes the muon just as well, with a mass 207 times as large put in. If it could work out masses, it would have to tell the two apart.",
          };
        },
        (r) => {
          const n = r.pick([3, 4, 5, 6, 10]);
          return {
            question: `Take the electron as a charged ball and halve its radius ${n} times in a row. What happens to the energy in its field?`,
            right: [`It becomes ${num(2 ** n)} times as large`, `Each halving doubles it, so ${n} halvings make 2 multiplied ${n} times by itself.`],
            wrong: [[`It becomes ${2 * n} times as large`, "Doubling again and again is not adding. Each halving doubles what is there by then.", "grows-evenly"], ["It comes closer and closer to a fixed value", "No charge is added, that is right. But the next halving doubles the energy again, and so on without end.", "bigger-is-more"], [`It becomes ${num(2 ** n)} times smaller`, "The parts of the charge come closer together, and that costs energy.", "bigger-is-more"]],
            solution: ["The energy goes as 1/R, so half the radius means twice the energy.", `Do it ${n} times: 2 multiplied ${n} times by itself.`, `That is ${num(2 ** n)}.`],
            sense: "Nothing in this rule ever stops the growth. That is what is meant by an infinite answer.",
            because: `Turn the film around: from the small ball back to the large one the radius grows ${num(2 ** n)}-fold, and by U = ½ K/R the energy must fall by the same factor.`,
          };
        },
      ],
      2: [
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} films a charge that pushes on itself and runs the film backward. In the film the first part of the push, −(2/3) K a/(R c²), keeps its sign, and the second part, with the rate of change of a, turns it around. Dirac takes half of the difference between the two films. What is left?`,
            right: ["Only the drag", "What is equal in both cancels in the difference. What is opposite adds up, and half of it is the full drag."],
            wrong: [["Only the mass part", "That would be left in the sum. In the difference two equal things cancel.", "wrong-way"], ["Half of each part", "Take the difference part by part. The first parts are equal and cancel in full, the second ones are opposite.", "parts-alike"], ["Nothing at all", "Equal things cancel, but opposite things do not: x − (−x) is 2x.", "parts-alike"]],
            solution: ["Write M for the first part and D for the drag. Forward the push is M + D, backward it is M − D.", "The difference is M + D − M + D = 2 D.", "Half of it is D, the drag alone. M has dropped out, however large it is."],
            sense: "M grows without limit when R goes to zero, and it does not matter, since it is gone before.",
            because: "Try it with numbers. Say the first part is −1,000 and the drag is 3. Forward that is −997, backward −1,003. The difference is 6, and half of it 3.",
          };
        },
        (r) => {
          const place = r.pick(["in a world that has only this one charge", "in a world where nothing ever takes up light", "far outside in a space that is empty forever"]);
          return {
            question: `In the idea of Wheeler and his student charges act only on other charges, half with a delay and half ahead of time. A charge is shaken ${place}. What drag does it feel there?`,
            right: ["None", "In this idea the drag comes from the charges that will take up the light. Without them there is nobody to push back."],
            wrong: [["The usual drag, because it still gives off light", "In this theory light that nobody ever takes up is not given off for good. Giving off and taking up belong together.", "does-not-decide"], ["An infinite drag, because nothing shares it", "Nothing is shared here. Every push comes from another charge, and there is none.", "infinity-is-real"]],
            solution: ["Ask who pushes in this theory. A charge never pushes on itself.", "The drag is the sum of the answers of all the matter that takes up the light, part of it ahead of time.", "Without such matter there are no answers, and so there is no drag."],
            sense: "So the idea works only if every bit of light is taken up somewhere. Whether that is so in our world nobody knows for sure.",
            because: "The books still balance: no matter takes up energy, so none has to be paid for, and the charge need not be braked.",
          };
        },
        (r) => {
          const n = r.pick([0.5, 1, 1.5, 2, 3]), share = 200 * n * (Math.sqrt(n * n + 1) - n), old = 100 / Math.sqrt(1 + 1 / (n * n));
          return {
            question: `Bopp's blur changes the potential of a charge to φ = q/(4π ε₀) × (2/b²) × (√(r² + b²) − r). The old law is q/(4π ε₀ r). How large is the new potential at the distance r = ${n === 1 ? "b" : `${n} b`}, compared with the old one?`,
            right: [`${num(share)}% of it`, `The bracket is ${num(Math.sqrt(n * n + 1) - n)} b. Times 2/b² that is ${num(2 * (Math.sqrt(n * n + 1) - n))}/b, and the old law gives ${num(1 / n)}/b.`],
            wrong: [["100% of it, the blur matters only at r = 0", "The change fades with the distance, it does not stop at a line. Put the numbers in.", "reach-is-edge"], [`${num(share / 2)}% of it`, "The 2 in front was lost. It is there so that the old law comes out far away.", "wrong-fraction"], [`${num(old)}% of it`, "You put √(r² + b²) in the place of r. In this formula it is the difference of the two that counts.", "one-of-two"]].filter(([t]) => t !== `${num(share)}% of it`) as [string, string, string][],
            solution: [`Measure lengths in b. Then r = ${n}, and √(${n}² + 1) = ${num(Math.sqrt(n * n + 1), 4)}.`, `The bracket is ${num(Math.sqrt(n * n + 1), 4)} − ${n} = ${num(Math.sqrt(n * n + 1) - n)}, and twice that is ${num(2 * (Math.sqrt(n * n + 1) - n))}.`, `The old law gives 1/${n} = ${num(1 / n)}.`, `${num(2 * (Math.sqrt(n * n + 1) - n))} / ${num(1 / n)} = ${num(share / 100)}, so ${num(share)}%.`],
            sense: "Close to the charge the new potential is much weaker, and that keeps the energy finite. Farther out the two soon agree.",
            because: "The blur counts moments a little earlier than light would need, and so it always gives a bit less than 1/r. The share must climb toward 100% with the distance, and it does: 62% at half of b, 83% at b, 94% at 2 b.",
          };
        },
        (r) => {
          const n = r.pick([4, 6, 8, 10, 12, 16]);
          return {
            question: `In quantum mechanics the field energy of the electron grows by only a quarter of a percent of its mass with each halving of the distance down to which you count. How does it compare with the ball after ${n} halvings?`,
            right: [`Quantum: ${num(n / 4)}% of the mass added. Ball: ${num(2 ** n)} times as much energy`, "The ball doubles each time. The quantum electron only adds the same small amount each time."],
            wrong: [[`Both have ${num(2 ** n)} times as much energy`, "The two rules differ. Adding a small fixed amount is not doubling.", "parts-alike"], [`Quantum: ${num(2 ** n / 4)}% of the mass added. Ball: ${num(2 ** n)} times as much energy`, "You doubled the quarter percent each time. It is the same quarter percent at each step.", "grows-evenly"]],
            solution: [`The ball: each halving doubles the energy. After ${n} that is 2 multiplied ${n} times by itself, ${num(2 ** n)}.`, `The quantum electron: each halving adds a quarter of a percent. After ${n} that is ${n} × ¼ = ${num(n / 4)}%.`, "Both grow without end, but one of them does it extremely slowly."],
            sense: "Even down at 10⁻³⁵ m, some 75 halvings, the quantum electron has gained only about a fifth.",
            because: `Try the first two steps. The ball goes 1, 2, 4. The quantum electron goes 100%, 100.25%, 100.5% of its mass. Nothing in the second row is ever multiplied.`,
          };
        },
        (r) => {
          const [idea, who] = r.pick([["changes the push between charges at small distances", "Bopp"], ["puts a limit on the strength of a field", "Born and Infeld"], ["lets the electron be a tiny string and not a point", "string theory"]] as const);
          return {
            question: `A repair in the style of ${who} ${idea}. Which test must it pass first, before anyone looks at the electron's mass?`,
            right: ["At larger distances and for weak fields it must give the old law again", "There the old law has been tested over and over. A repair that spoils this is wrong, however well it cures the infinity."],
            wrong: [["It must give a larger mass than the old theory", "The old theory gives an infinite one. More is not what we need.", "bigger-is-more"], ["It must explain why there are three particles like the electron", "That would be wonderful, but it is another riddle. First it must not break what works.", "does-not-decide"]],
            solution: ["The old law has been tested from the size of planets down to about 10⁻¹⁸ m.", "Whatever is new may show only where nobody has looked yet.", "So first put in a large distance or a weak field, and see whether the old law comes out."],
            sense: "Relativity passed the same test: at slow speeds it gives Newton's laws.",
            because: "Radios, motors and atoms work by the old law every day. A theory that gives something else for them is ruled out before breakfast.",
          };
        },
      ],
      3: [
        (r) => {
          const b = r.pick([0.1, 0.2, 0.5, 1]), E = 1440 / b;
          return {
            question: `Somebody proposes a blur in the style of Bopp with a length b = ${b} × 10⁻¹⁸ m. The energy of a point charge in its own field is then K/b, with K = 1.44 MeV × 10⁻¹⁵ m. Is that a good theory of the electron?`,
            right: [`No. The field alone would have ${num(E)} MeV, and the electron has 0.511`, `1.44 × 10⁻¹⁵ / (${b} × 10⁻¹⁸) = ${num(E)} MeV. The energy is finite, but far too large.`],
            wrong: [["Yes, because the energy is finite now", "Finite is not enough. The number has to fit the electron as well.", "stopped-early"], [`Nearly. The field alone would have ${num(E / 1000)} MeV, which is not far off`, "The length b has 10⁻¹⁸ and K has 10⁻¹⁵. That is a factor of a thousand.", "units-slip"], [`Yes, because ${b} × 10⁻¹⁸ m is too small to be seen in collisions`, "That the blur hides from collisions is one thing. But then its energy does not fit.", "one-of-two"]],
            solution: [`Put the numbers in: K/b = 1.44 × 10⁻¹⁵ / (${b} × 10⁻¹⁸) = ${num(E)} MeV.`, "The whole electron has 0.511 MeV. So the energy is finite, and far too large.", "For 0.511 MeV the length b would have to be 2.8 × 10⁻¹⁵ m. But then collisions would have shown a weaker push long ago.", "So no choice of b does both. The idea takes the infinity away and does not explain the electron."],
            sense: "The two demands pull in opposite directions: small enough to hide, and large enough to hold little energy.",
            because: `The energy goes as 1/b. From the 2.8 × 10⁻¹⁵ m that would fit, down to ${b} × 10⁻¹⁸ m, it is a factor of ${num(2818 / b)}, and the energy must climb by the same factor above 0.511 MeV.`,
          };
        },
        (r) => {
          const [law, same, why] = r.pick([
            ["A weight swings on a spring: m a = −k x", true, "Neither a nor x changes its sign in the backward film"],
            ["A stone falls through thick oil: m a = m g − b v", false, "The velocity turns around in the film, and the drag b v with it. The rest stays"],
            ["A charge is braked by its own light: m a = F + m τ × (rate of change of a)", false, "The rate of change of a turns around in the film, and the other terms stay"],
            ["A planet goes around the Sun: a = −G M/r², toward the Sun", true, "The acceleration and the distance are the same in the backward film"],
            ["A charge moves between two plates: m a = q E", true, "The acceleration keeps its sign, and so does the field of charges at rest"],
          ] as const);
          return {
            question: `Film this and run the film backward. ${law}. Does the backward film obey the same law?`,
            right: [same ? "Yes, every term keeps its sign" : "No, one term turns its sign and the others do not", `${why}.`],
            wrong: same ? [["No, because everything moves the other way", "The velocities do turn around. But no velocity stands in this law.", "does-not-decide"], ["No, because the acceleration turns around", "It is a rate of change taken twice, so the two minus signs cancel. A ball thrown up is pulled down in both films.", "wrong-way"]] : [["Yes, every law of motion works both ways", "Laws with a drag do not. In the film the drag would speed things up.", "parts-alike"], ["No, because the acceleration turns around", "It is a rate of change taken twice, so the two minus signs cancel. Look at the other terms.", "wrong-way"]],
            solution: ["In the backward film a place stays the same, and a rate of change turns its sign.", "Taken once, as in the velocity: minus. Taken twice, as in the acceleration: plus again. Taken three times, as in the rate of change of a: minus.", `${why}. So the law ${same ? "holds in both films" : "is not the same in the backward film"}.`],
            sense: same ? "Look at the film, and you could not tell which way it runs." : "In the backward film the thing would be driven by what should brake it. You would notice at once.",
            because: same ? "At each moment the film shows the thing at the same place with the same bend in its path. The law speaks only about these." : "Watch the energy. Forward it gets less, since something is braked. In the backward film it grows with nobody paying, so another law must hold there.",
          };
        },
        (r) => {
          const M = r.pick([50, 100, 140, 500, 800]), reach = HC / M, r0 = r.pick([0.001, 0.002, 0.005]), left = 100 * Math.exp(-r0 / reach);
          return {
            question: `“Give the field a mass,” says a student, “then it fades, and the energy of a point source is finite.” Take a carrier of ${M} MeV. Its field is A e^(−μ r)/r with a reach of ${num(reach)} × 10⁻¹⁵ m. What is it like ${r0} × 10⁻¹⁵ m from the source?`,
            right: [`Still ${num(left, 4)}% of A/r, so the infinity is still there`, "So close in, e^(−μ r) is nearly 1. The energy near a point piles up just as it does for electricity."],
            wrong: [["Almost gone, so the energy is finite", "The field fades far out, beyond its reach. But the infinity comes from close in.", "reach-is-edge"], ["Exactly zero, since the field has a short reach", "The reach says how far out it gets. Near the source the field is at its strongest.", "reach-is-edge"]],
            solution: ["Ask first where the infinity comes from: from the region close to the point, where 1/r is enormous.", `There r is far smaller than the reach: ${r0} against ${num(reach)}.`, `So e^(−${num(r0 / reach)}) = ${num(left / 100, 4)}, nearly 1, and the field is as strong as without a mass.`, "What the mass takes away lies far outside, and there was never much energy there."],
            sense: "In the graph of the lesson all the curves run together on the left side.",
            because: "Halve the distance again and again. Each time e^(−μ r) comes closer to 1, while 1/r doubles. So nothing stops the growth.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [name, m] = r.pick([["muon", 207], ["tau", 3477]] as const);
          return {
            question: `${who} says: “If I choose the radius of the ball well, U = ½ K/R gives the mass of the electron. So the classical theory explains it.” The ${name} has the same charge and ${num(m)} times the mass. What is wrong with this explanation?`,
            right: ["The radius was chosen to fit, and nothing says why", `For the ${name} one needs another radius. One number was put in and one came out. That is only another way to write down the mass.`],
            wrong: [["Nothing. One radius for each particle is a full explanation", "Then for every measured mass a new unmeasured number is put in. Nothing has become simpler, and collisions show no such size.", "does-not-decide"], ["The formula U = ½ K/R has a slip in it", "The formula follows from the field of a ball, and it is right. The trouble is what goes into it.", "blames-the-sums"]],
            solution: ["Count what goes in and what comes out. One radius in, one mass out.", `For the ${name}, a second radius goes in, ${num(m)} times smaller, and a second mass comes out.`, "An explanation must give more than was put in. Here a radius would have to come from somewhere, or be seen in collisions.", "But down to 10⁻¹⁸ m nobody has seen one."],
            sense: "With as many free numbers as facts, any facts can be fitted.",
            because: "Suppose the electron had twice its mass. The same story would work just as well, with half the radius. A story that fits every possible world tells nothing about ours.",
          };
        },
      ],
    }),
  },
  {
    id: "twins", name: "What twins tell about mass", concept: true,
    spot: "Particles are compared: a charged one with a neutral one, plus with minus, or the electron with its heavy cousins. What does the difference in mass say about where mass comes from?",
    teach: [
      "How would you find out how much a coat weighs, if you may only weigh people? Weigh the same person with the coat and without. Two different people would tell you nothing. With the mass of a field it is the same. You need two particles that are alike in all things, except that one wears a charge and the other does not.",
      "Nature has such pairs. The charged pion is heavier than the neutral one by 4.6 MeV, and nearly all of this is its field. So here you see the coat. Then come the proton and the neutron, and it is the other way around: the one without a charge is heavier. That does not mean that a field makes things lighter. It means that these two are not true twins. The neutron has a down quark where the proton has an up quark, and down is heavier.",
      "Another test: same coat, different weight. The electron, the muon and the tau have the same charge, so the same field at the same size. Their masses are as 1 to 207 to 3,477. So most of the mass cannot be the coat.",
    ],
    plan: [
      "Ask in what the two particles differ: only in charge, or in quarks as well?",
      "The field: a charge makes heavier, and plus and minus do so equally.",
      "The quarks: each down in the place of an up makes heavier by a few MeV.",
      "Add the two effects with their signs and compare with what is measured.",
      "Ask whether the fact could have been different if the idea were right. Only then does it decide.",
    ],
    say: {
      ask: "The neutron has no charge and is still heavier than the proton. Does that prove that fields have no mass?",
      points: ["The field of the proton does make it heavier, by about 1 MeV", "The two differ in more than the charge", "The neutron has one more down quark, and that is heavier than an up quark", "The quarks outweigh the field, and 1.3 MeV are left for the neutron"],
      model: "No. The field of the proton does add about 1 MeV to it. But the two are not alike in all other things. The neutron has a down quark where the proton has an up quark, and the down quark is heavier. That adds more than 2 MeV on the side of the neutron. So two effects pull in opposite directions, and the quarks win by 1.3 MeV. In the pions, where the quarks weigh the same, you see the field alone.",
    },
    step: "The proton and the neutron",
    before: { lesson: "relativistic-energy", what: "why every kind of energy has mass, the energy divided by c²" },
    make: fromCases({
      1: [
        (r) => {
          const R = r.pick([0.4, 0.5, 0.6, 0.8, 0.9, 1.2]), U = 0.72 / R;
          return {
            question: `Two particles are alike in all things, except that one has the charge of an electron and the other has none. Both are balls with a radius of ${R} × 10⁻¹⁵ m. Which one is heavier, and by how much, if you count the energy ½ × 1.44 MeV × 10⁻¹⁵ m / R of the field?`,
            right: [`The charged one, by about ${num(U)} MeV`, `Its field holds ½ × 1.44 / ${R} = ${num(U)} MeV, and energy is mass. The neutral one has no such field.`],
            wrong: [[`The neutral one, by about ${num(U)} MeV`, "The field belongs to the charged one, and energy adds mass. It never takes mass away here.", "wrong-way"], [`The charged one, by about ${num(2 * U)} MeV`, "The ½ in the energy of the field was lost.", "wrong-fraction", [`1.44 / ${R} = ${num(2 * U)}`]], ["Neither, because a field weighs nothing", "Energy has mass, whatever its form. The field of the charged one holds energy.", "field-is-all"]],
            solution: ["Only the charged one has an electric field around it.", `The field holds ½ × 1.44 / ${R} = ${num(U)} MeV.`, "Energy has mass, so the charged one is heavier by this much."],
            sense: "The pions differ by 4.6 MeV, a few times more than this rough picture gives. But the sign is right, and the size is not far off.",
            because: "To charge the neutral one you would have to bring charge to it, bit by bit, against its own push. That work is stored in it, and it shows on the scale.",
          };
        },
        (r) => {
          const [plus, minus] = r.pick([["the positive pion", "the negative pion"], ["a positive kaon", "a negative kaon"], ["the positron", "the electron"], ["the positive muon", "the negative muon"], ["a proton", "an antiproton"]] as const);
          return {
            question: `Compare ${plus} with ${minus}. They have opposite charges and are of the same size. Which field holds more energy?`,
            right: ["Both hold the same", "The energy goes with the square of the field, and so with the square of the charge. A minus sign does not matter there."],
            wrong: [["The one of the positive particle, since a negative charge has negative energy", "Each cubic meter holds ½ ε₀ E². A square is never below zero, whichever way the field points.", "wrong-way"], ["The one of the negative particle, since a negative field pulls inward", "The direction of the arrows does not change the energy. Only their length counts.", "wrong-way"]],
            solution: ["The field of the negative one has the same strength at every place. Only the arrows point the other way.", "The energy in each cubic meter is ½ ε₀ E², and the square of −E is the same as that of E.", "So both fields hold the same energy."],
            sense: "Such pairs are found to have exactly the same mass, as far as anyone can measure.",
            because: "To build up either ball you press like charges together. Minus pushes minus away just as hard as plus pushes plus. So the work is the same.",
          };
        },
        (r) => {
          const [name, M, extra] = r.pick([["The neutron", 939.6, "It has small charges inside, but their field holds only a few MeV"], ["The neutral pion", 135, "It has two charged quarks inside, but their field holds only a few MeV"], ["The Z particle", 91190, "As far as anyone knows, it has no charge anywhere"], ["The Higgs particle", 125000, "As far as anyone knows, it has no charge anywhere"]] as const);
          return {
            question: `${name} has no charge, and a mass of ${num(M, 6)} MeV. What does that say about the idea that all mass is the energy of electric fields?`,
            right: ["It speaks against it: here is a lot of mass without a field outside", `Without charge there is no such field, and yet the mass is there. ${extra}.`],
            wrong: [["Nothing, since the idea is only about charged particles", "The idea says all mass. So one heavy thing without a field is enough to break it.", "does-not-decide"], ["It supports it: without charge the energy has to sit inside as mass", "Then the mass would not be the energy of an electric field any more, and that was the idea.", "field-is-all"]],
            solution: ["Ask what the idea forbids: mass where there is no electric field.", `${name} is just such a case. ${extra}.`, `Its ${num(M, 6)} MeV must come from something else.`],
            sense: "Most of the mass of the matter around us comes from the strong force inside protons and neutrons, not from electricity.",
            because: "If the idea were right, a neutral thing should have hardly any inertia. You could push it with almost nothing, and that is not what is seen.",
          };
        },
        (r) => {
          const others = r.some(["an electron and a proton", "an electron and a muon", "a proton and a gold nucleus", "a neutron and a neutral pion", "an electron and a neutrino, which does not even feel the same forces"], 2);
          return {
            question: "You want to see the mass of an electric field with your own eyes. Which two particles do you compare?",
            right: ["A charged and a neutral pion", "They are alike in nearly everything, and only one of them has a charge. So the difference in mass shows what the charge does."],
            wrong: others.map((o) => [capital(o), "These two differ in much more than the charge, or not in the charge at all. Whatever you find, you cannot say what it comes from.", "does-not-decide"] as [string, string, string]),
            solution: ["To see what one thing does, change only that thing.", "So the two must be alike in all else, and one must have a charge and the other none.", "That is the case for the two pions."],
            sense: "Doctors test a medicine in the same way: two groups that are alike, and only one gets it.",
            because: "In all the other pairs a second difference is mixed in. Then many stories fit the same number, and none of them is tested.",
          };
        },
        (r) => {
          const [name, m] = r.pick([["muon", 207], ["tau", 3477]] as const), dull = r.some([[`The ${name} does not live long`, "How long it lives says little about where its mass comes from."], [`The ${name} feels electric and magnetic fields as the electron does`, "That is just what the idea expects of the same charge."], [`The ${name} was found in the twentieth century`, "True, and it has nothing to do with its mass."], [`The ${name} is charged`, "The idea needs a charge. So this fits it well and speaks for it, if anything."]] as const, 2);
          return {
            question: `Somebody says that the mass of a particle is nothing but the energy of its electric field. Which fact about the ${name} hits this idea hardest?`,
            right: [`It has the electron's charge and ${num(m)} times its mass`, "The same charge makes the same field, unless each particle gets a size made up for it. So something else must set the mass."],
            wrong: dull.map(([t, w]) => [t, w, "does-not-decide"] as [string, string, string]),
            solution: ["What does the idea demand? Same charge and same size, so same field, so same mass.", `The ${name} has the same charge, and collisions show no size for either of them.`, `Yet its mass is ${num(m)} times as large. That breaks the idea.`],
            sense: "The other facts would be the same if the idea were right. So they cannot decide.",
            because: `Suppose the ${name} had come out with the mass of the electron. Then the idea would have won a point. A fact that could have gone either way is a real test.`,
          };
        },
      ],
      2: [
        (r) => {
          const [neutral, charged, m0, m1, swap] = r.pick([["The neutral kaon", "the charged kaon", 497.6, 493.7, "a down quark where the charged one has an up quark"], ["The neutron", "the proton", 939.6, 938.3, "a down quark where the proton has an up quark"]] as const);
          return {
            question: `${neutral} has ${m0} MeV and ${charged} ${m1} MeV. So the one without a charge is heavier. What follows?`,
            right: ["Something else differs between them, and it outweighs the field", `The neutral one has ${swap}, and down is heavier than up.`],
            wrong: [["The field of a charge has negative mass", "Its energy is ½ ε₀ E² in each cubic meter, which is never negative. In the pions you see that it makes heavier.", "wrong-way"], ["Fields have no mass at all", "Then the pions should weigh the same, and they differ by 4.6 MeV.", "field-is-all"], ["The masses must have been measured wrongly", "They are known to better than a tenth of an MeV. The difference is real.", "blames-the-sums"]],
            solution: ["The field makes the charged one heavier. That part is certain.", `But the neutral one is heavier by ${num(m0 - m1)} MeV. So there must be a second difference that goes the other way.`, `And there is one: the neutral one has ${swap}.`],
            sense: "Two effects against each other. What you measure is only what is left over.",
            because: "In the pions, where the quarks give no difference, the charged one is the heavier one. So the field does its part, and here it is beaten.",
          };
        },
        (r) => {
          const [pair, elec, seen, n0, n1] = r.pick([["the proton and the neutron", 1, 1.3, "neutron", "proton"], ["the charged and the neutral kaon", 2, 3.9, "neutral kaon", "charged kaon"]] as const);
          return {
            question: `Take ${pair}. The electric field makes the ${n1} heavier by about ${elec} MeV. But measured is a ${n0} that is heavier by ${seen} MeV. By how much must the quarks make the ${n0} heavier?`,
            right: [`About ${num(elec + seen)} MeV`, `They first have to make up for the ${elec} MeV of the field, and then add the ${seen} MeV that are seen.`],
            wrong: [[`About ${num(seen - elec)} MeV`, "You took the field away. But it works against the quarks, so they have to do more than what is seen.", "wrong-way", [`${seen} − ${elec} = ${num(seen - elec)}`]], [`About ${seen} MeV`, "That is what is left over at the end. The field has already eaten up a part of it.", "one-of-two"]],
            solution: [`Count what makes the ${n0} heavier as plus. The field makes the ${n1} heavier, so it counts −${elec}.`, `The quarks give x. Together x − ${elec} = ${seen}.`, `So x = ${seen} + ${elec} = ${num(elec + seen)} MeV.`],
            sense: "A down quark in the place of an up quark brings a few MeV. That fits in all the families.",
            because: `Think of a tug of war. The quarks win by ${seen}, though the field pulls the other way with ${elec}. So they must pull with both together.`,
          };
        },
        (r) => {
          const [charged, neutral, m1, m0, what] = r.pick([["the charged D meson", "the neutral D meson", 1869.7, 1864.8, "a down antiquark where the neutral one has an up antiquark"], ["the negative Xi particle", "the neutral Xi particle", 1321.7, 1314.9, "a down quark where the neutral one has an up quark"]] as const);
          return {
            question: `Compare ${charged} with ${neutral}. The charged one has ${what}. Which one do you expect to be heavier?`,
            right: ["The charged one, for two reasons", "It has a field, and it also has the heavier down. Both make it heavier, so there is nothing to weigh against each other."],
            wrong: [["The neutral one, as with neutron and proton", "There the down quark sat in the neutral one. Here it sits in the charged one.", "wrong-way"], ["You cannot say, because the two effects work against each other", "Look which particle has the down. Here field and quark are on the same side.", "one-of-two"]],
            solution: ["The field: only the charged one has it. It makes heavier.", `The quarks: the charged one has ${what}. Down is heavier than up, so this makes it heavier too.`, "Both effects point the same way. The charged one must be heavier."],
            sense: `Measured: ${num(m1, 5)} against ${num(m0, 5)} MeV. The charged one is heavier by ${num(m1 - m0)} MeV.`,
            because: "Take the kaons, where the two effects are opposed, and move the down over to the charged side. Then nothing is left that could make the neutral one win.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `One Sigma particle has the charge of a proton and two up quarks, another has the opposite charge and two down quarks in their place. The negative one is heavier by 8.1 MeV. ${who} wants to know how much of this comes from the electric field.`,
            right: ["None of it, since both fields hold the same energy", "The charge comes in squared, so plus and minus give the same. All of the 8.1 MeV must have another cause: the quarks."],
            wrong: [["All of it, since a negative charge makes heavier", "The sign of the charge drops out when it is squared.", "wrong-way"], ["Half of it, since one of two differences is the charge", "The two charges are different, but the energies of their fields are not.", "does-not-decide"]],
            solution: ["The energy of the field goes with q², so it is the same for +q and −q at the same size.", "So the field cannot make a difference between these two.", "What is left are the quarks: two times down in the place of up. That gives about 4 MeV for each swap."],
            sense: "In every family a down in the place of an up makes heavier by a few MeV.",
            because: "Turn all charges in the world around, and no force between them changes. So a particle cannot get heavier only because its charge is called minus.",
          };
        },
        (r) => {
          const by = r.pick([1, 2, 3]);
          return {
            question: `Suppose up and down quarks weighed the same, so that only the electric field made a difference and the proton were the heavier one, by ${by} MeV. What would become of hydrogen? (An electron has 0.511 MeV.)`,
            right: ["It would not last: proton and electron would turn into a neutron", "The proton could take in the electron and still have energy to spare. Nature does not leave such a road unused."],
            wrong: [["Nothing, since a heavier proton holds its electron just as well", "It holds it, yes. But a heavy proton can also change into something lighter, and then there is no hydrogen left.", "one-of-two"], ["It would get a little heavier, and that is all", "The mass is not all that changes. What is heavier can turn into what is lighter.", "does-not-decide"]],
            solution: [`Proton and electron together would have ${by} + 0.511 = ${num(by + 0.511)} MeV more than a neutron.`, "The weak force can turn the two into a neutron. It needs only enough energy, and here there would be some left over.", "So sooner or later every hydrogen atom would do it. No water, and no stars that burn hydrogen."],
            sense: "In our world the neutron is the heavier one, by 1.3 MeV, more than an electron has. So a free neutron decays, and hydrogen stays.",
            because: "Read our world backward. A free neutron, being heavier by 1.3 MeV, turns into proton and electron within a quarter of an hour. Swap the masses, and the same road runs the other way.",
          };
        },
      ],
      3: [
        (r) => {
          const [heavy, light, Z, seen] = r.pick([["carbon-11", "boron-11", 6, 1.47], ["nitrogen-13", "carbon-13", 7, 1.71], ["oxygen-15", "nitrogen-15", 8, 2.24], ["fluorine-17", "oxygen-17", 9, 2.25], ["neon-19", "fluorine-19", 10, 2.73]] as const), total = seen + 1.29;
          return {
            question: `The nuclei of ${heavy} and ${light} are mirror twins: one has ${Z} protons and ${Z - 1} neutrons, the other ${Z - 1} protons and ${Z} neutrons. The nuclear force treats both alike. The one with more protons is heavier by ${seen} MeV, though a single neutron is heavier than a proton by 1.29 MeV. How much more energy is in its electric field?`,
            right: [`About ${num(total)} MeV`, `The field has to make up for the 1.29 MeV of the swapped neutron, and give the ${seen} MeV on top.`],
            wrong: [[`About ${num(seen - 1.29)} MeV`, "The neutron works against the field here. So the field has to do more than what is seen, not less.", "wrong-way", [`${seen} − 1.29 = ${num(seen - 1.29)}`]], [`About ${seen} MeV`, "That is what is left over. One of the nuclei also has a heavier neutron in the place of a proton.", "one-of-two"], ["None, since the two are twins", "They are twins for the nuclear force. But one more proton is pushed by all the others.", "does-not-decide"]],
            solution: [`${capital(heavy)} has a proton where ${light} has a neutron. That alone makes it lighter by 1.29 MeV.`, `But it is heavier by ${seen} MeV.`, `So the field of the extra proton brings x with x − 1.29 = ${seen}.`, `x = ${num(total)} MeV.`],
            sense: `One proton among ${Z - 1} others: it is pushed by all of them, and that is a good deal more than the 1 MeV of a single proton.`,
            because: `Go in two steps. First swap a neutron for a proton with the charge switched off: down by 1.29. Then switch the charge on: up again, past the start, to ${seen} above. The climb is the sum of both.`,
          };
        },
        () => ({
          question: "A helium nucleus has twice the charge of a proton, and it is 4 times as heavy. Somebody cries: “Energy goes with the square of the charge, and 2² is 4. So mass is field energy after all!” How do you test this?",
          right: ["Weigh heavy hydrogen, with a proton's charge", "The idea says that the same charge means about the same mass. But heavy hydrogen has twice the mass of a proton. So the 4 was a coincidence."],
          wrong: [["No test is needed, because the numbers agree", "One agreement can be luck. An idea is tested where it could go wrong.", "does-not-decide"], ["Measure the mass of helium more exactly", "It is 3.97 times the proton, and a few more digits do not help. The question is whether the rule holds anywhere else.", "does-not-decide"]],
          solution: ["Ask what the idea forbids: the same charge with another mass.", "A nucleus of heavy hydrogen has one proton and one neutron. Its charge is 1, and its mass is twice that of a proton.", "By the idea it should have the mass of a proton or less, since it is larger. It does not, so the idea falls.", "Lithium says the same: charge 3, mass 7, not 9."],
          sense: "Four protons and neutrons make four times the mass. That is all there is behind the 4.",
          because: "Put numbers in. The field of a helium nucleus holds only about 1.5 MeV, and the nucleus has 3,727. The squares fit, the sizes do not at all.",
        }),
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `The B mesons are a pair like the kaons: the neutral one has a down quark where the charged one has an up quark. Their masses are 5,279.7 and 5,279.3 MeV, almost the same. ${who} concludes that neither the field nor the quarks matter here. Is that right?`,
            right: ["No. Both matter, but here they nearly cancel", "The field makes the charged one heavier, the quark the neutral one. A small difference can be left over from two large ones."],
            wrong: [["Yes, where nothing is seen nothing acts", "A rope that does not move can be pulled hard at both ends. No difference does not mean no effect.", "one-of-two"], ["Yes, since heavy particles have no electric field", "Every charge has a field, however heavy it is. The field depends on charge and size, not on mass.", "field-is-all"]],
            solution: ["List the two effects. The field makes the charged one heavier.", "The down quark makes the neutral one heavier.", "In the kaons the quarks win by 3.9 MeV. Here the size and the way the quarks move are different, and the two come out almost even."],
            sense: "The answer to “why is there no difference?” can be more interesting than a difference.",
            because: "The same two causes are at work in every other family: pions, kaons, protons. It would need a new reason to switch both off here. That they balance needs none.",
          };
        },
        (r) => {
          const R = r.pick([0.6, 0.66, 0.7]), U = 0.72 / R;
          return {
            question: `The charged pion is heavier than the neutral one by 4.6 MeV. A charged ball of its size, ${R} × 10⁻¹⁵ m, holds ${num(U)} MeV in its field. What is a fair conclusion?`,
            right: ["The field may well be the cause, but the picture is rough", "The sign fits, and the size is off by a factor of about four. The careful quantum calculation gives nearly all of the 4.6 MeV from electricity."],
            wrong: [["The field cannot be the cause, since the numbers do not agree", "A ball of charge is a rough picture of a pion. That it misses by a factor of four does not decide against the cause, only against the picture.", "does-not-decide"], [`So the pion must be a ball of ${num(0.72 / 4.6)} × 10⁻¹⁵ m`, "The size is measured in other ways. You cannot choose it so that the sum comes out.", "field-is-all"], ["The electric law must be different for pions", "The law is the same for every charge that was ever tested. The picture of a little ball is the weak point.", "blames-the-sums"]],
            solution: ["First the sign: the charged one is heavier, as the field demands.", `Then the size: ${num(U)} against 4.6 MeV. It is a few times too small, but not a thousand times.`, "A pion is two quarks in quick motion, not a ball with a charged skin. So do not ask the picture for more than it can give.", "The careful quantum calculation closes the gap."],
            sense: "Knowing how good a picture is belongs to the answer.",
            because: "Look at other causes. The two pions have quarks of the same weight, so no difference comes from there. Electricity is what is left, and the exact sum agrees.",
          };
        },
        (r) => {
          const [a, b, share] = r.pick([["a sheet of iron", "26 protons in each nucleus", "0.2"], ["a gold ring", "79 protons in each nucleus", "0.4"]] as const);
          return {
            question: `In ${a} the atoms are neutral, so far outside there is no field. Yet there are ${b}, and the field in and around the nucleus holds energy. How does this show on a scale?`,
            right: [`It is a part of the weight, about ${share}% of it`, "Every energy inside a body belongs to its mass, also a field that never gets out of the atom."],
            wrong: [["Not at all, since the whole is neutral", "Outside the atom the fields cancel. Close to the nucleus they do not, and energy counts wherever it is.", "field-is-all"], ["It is nearly all of the weight", "Put numbers in: some hundreds of MeV at most, against tens of thousands for the nucleus.", "does-not-decide"]],
            solution: ["Neutral outside does not mean without a field inside. Near the nucleus the field is enormous.", "Its energy goes with the square of the number of protons, over the radius of the nucleus.", `Compare this with the whole mass of the nucleus, and you get about ${share}%.`],
            sense: "The rest of the mass is mostly the energy of the strong force inside protons and neutrons.",
            because: "Take the nucleus apart, and this electric energy is set free. What leaves as energy is missing on the scale. In splitting uranium one can weigh it.",
          };
        },
      ],
    }),
  },
  {
    id: "short-reach", name: "A field that fades, and the mass of its carrier",
    spot: "A force reaches only so far, or its carrier has a mass. The question is about the reach, about how much is left at some distance, or about waves in such a field.",
    teach: [
      "Look at a street lamp on a clear night. Farther away it is weaker, only because its light spreads. Now let there be fog. The light still spreads, but each meter of fog also takes away its share. Electricity is the clear night: φ goes as 1/r. Yukawa's field is the foggy one: e^(−μ r)/r. Each reach 1/μ leaves 37 percent of what the clear night would give, two reaches 14, three reaches 5.",
      "What makes this fog? The mass of the carrier. A free wave in this field costs at least the energy m c², even if it hardly moves. A source at rest does not shake at all, so it cannot pay. Its field cannot run away as a wave. It leaks out a little way and dies down. The more is lacking, the shorter the way.",
      "In numbers: the reach is ħ/(m c). With ħ c = 197 MeV × 10⁻¹⁵ m, divide 197 by m c² in MeV. For 140 MeV that is 1.4, the size of the nuclear force. For the photon the mass is zero, and there is no fog at all.",
    ],
    see: {
      demo: { plot: "yukawafield" },
      guess: "The mass is 140 MeV, and the reach is 1.41 units. Look at what is left at distance 2, compared with no mass. Now you will double the mass. What happens to the reach? And is half as much left at distance 2, or less?",
      saw: "The reach is halved, to 0.70. What is left falls from 24.2 to 5.9 percent, much less than half: 24.2 percent of 24.2 percent. Far out the mass decides everything. Close in, both curves run into the one without mass.",
    },
    plan: [
      "Reach = 197 / (m c² in MeV), in units of 10⁻¹⁵ m. Turned around it gives the mass.",
      "Count the distance in reaches. Each one leaves a factor 0.37, all together e^(−r/reach).",
      "Compared with no mass, that is all. Compared with another distance, 1/r comes in as well.",
      "Waves: E² = p² c² + (m c²)². Below m c² nothing runs, and the field fades.",
      "Check: heavier must mean shorter.",
    ],
    say: {
      ask: "Why does a heavy carrier make a force with a short reach? You would think that a heavy thing flies farther.",
      points: ["To send out the carrier for good costs at least the energy m c²", "A source at rest does not have this energy", "So the field only leaks out a little way and fades", "The heavier the carrier, the more is lacking, and the shorter the reach is"],
      model: "It is not about throwing something heavy. A carrier that flies away costs at least the energy m c², and a source at rest cannot pay that. So its field does not run away as a wave. It leaks out a short way and gets weaker by the same share on each step. The heavier the carrier, the more energy is missing, and the sooner the field has died down. With no mass nothing is missing, and the field reaches on and on, as electricity does.",
    },
    step: "From the reach to the mass",
    before: { lesson: "beats", what: "how a wave belongs to a particle, with E = ħ ω and p = ħ k, and what the mass does to its rule" },
    make: (r, level): Made | null => {
      /** The field at distance `to`, compared with a field without mass: one small step after the other takes its share. */
      const fading = (reach: number, to: number) => { let left = 1; const n = 20000; for (let i = 0; i < n; i++) left *= 1 - to / reach / n; return left; };
      if (level === 1) {
        const [name, M] = r.pick([["The charged pion", 139.6], ["The neutral pion", 135], ["The eta particle", 548], ["The charged kaon", 493.7], ["The rho particle", 775], ["The omega particle", 783], ...[50, 60, 80, 100, 120, 160, 180, 200, 250, 300, 350, 400, 450, 600, 700, 900, 1000, 1200, 1500, 2000].map((m) => ["A new particle in somebody's theory", m] as const)] as const), L = HC / M;
        if (r.chance(0.5)) return {
          question: `${name} has m c² = ${M === 1000 ? "1,000" : num(M, 4)} MeV. If a force were carried by it, how far would the force reach? The reach is ħ/(m c), and ħ c = 197 MeV × 10⁻¹⁵ m.`,
          right: { value: L, why: `197 / ${num(M, 4)} = ${num(L)}, in units of 10⁻¹⁵ m.` },
          wrong: [
            { value: M / HC, why: "You divided the wrong way around. Then a heavier carrier would reach farther.", mistake: "upside-down", work: [`${num(M, 4)} / 197 = ${num(M / HC)}`] },
            { value: 2 * Math.PI * L, why: "That is with Planck's constant itself. The rule has ħ, which is smaller by 2π, and 197 already belongs to ħ.", mistake: "units-slip", work: [`2π × 197 / ${num(M, 4)} = ${num(2 * Math.PI * L)}`] },
            { value: L * 1000, why: "That would be in units of 10⁻¹⁸ m. The question asks for units of 10⁻¹⁵ m.", mistake: "units-slip", work: [`197 / ${num(M, 4)} × 1,000 = ${num(L * 1000)}`] },
          ],
          typed: { unit: "× 10⁻¹⁵ m", hint: "ħ/(m c) is the same as ħ c/(m c²). Both numbers are given." },
          solution: ["Multiply above and below by c: ħ/(m c) = ħ c/(m c²).", `197 / ${num(M, 4)} = ${num(L)}, in units of 10⁻¹⁵ m.`],
          sense: `A proton has a radius of about 0.84 of these units, and the nuclear force reaches about 1.4. ${M > 145 ? "This one is heavier than the pion, so its reach is shorter." : M < 130 ? "This one is lighter than the pion, so it reaches farther." : "This is the pion itself, the carrier that Yukawa predicted."}`,
          // The borrowed energy m c² lasts for the time ħ/(m c²). How far does light get in it, in units of 10⁻¹⁵ m?
          proof: () => (6.582e-22 / M) * 2.998e23,
        };
        const reach = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.2, 1.6, 1.8, 2, 2.5, 3, 4, 5]), m = HC / reach;
        return {
          question: `A force between particles fades beyond a reach of ${reach} × 10⁻¹⁵ m. Which mass must its carrier have, as m c²? Use ħ c = 197 MeV × 10⁻¹⁵ m.`,
          right: { value: m, why: `m c² = ħ c / reach = 197 / ${reach} = ${num(m)} MeV.` },
          wrong: [
            { value: HC * reach, why: "You multiplied. Then a longer reach would need a heavier carrier, and it is the other way around.", mistake: "upside-down", work: [`197 × ${reach} = ${num(HC * reach)}`] },
            { value: 2 * Math.PI * m, why: "The 197 belongs to ħ, so there is no 2π to put in.", mistake: "units-slip", work: [`2π × 197 / ${reach} = ${num(2 * Math.PI * m)}`] },
            { value: reach / HC, why: "This number is one over the energy, turned over. In MeV the mass has to be far larger.", mistake: "upside-down", work: [`${reach} / 197 = ${num(reach / HC)}`] },
          ],
          typed: { unit: "MeV", hint: "The reach is ħ c/(m c²). Solve for m c²." },
          solution: ["The reach is ħ c/(m c²).", `Swap the two: m c² = ħ c/reach = 197 / ${reach} = ${num(m)} MeV.`],
          sense: `An electron has 0.511 MeV, a pion 140, a proton 938. A reach of 1.4 needs 140, so ${reach < 1.4 ? "a shorter one needs more" : "a longer one needs less"}.`,
          proof: () => solve((x) => (6.582e-22 / x) * 2.998e23 - reach, 0.01, 1e5) * (HC / 197.33),
        };
      }
      if (level === 2) {
        const M = r.pick([50, 80, 100, 140, 160, 200, 250, 300, 400, 500, 600, 800]), L = HC / M, kind = r.int(0, 2);
        if (kind === 0) {
          const d = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), share = 100 * Math.exp(-d / L);
          if (share < 0.05 || share > 92) return null;
          return {
            question: `A field has carriers of ${M} MeV. How strong is it at a distance of ${d} × 10⁻¹⁵ m, in percent of a field from the same source whose carriers have no mass? Use ħ c = 197 MeV × 10⁻¹⁵ m.`,
            right: { value: share, why: `The reach is 197 / ${M} = ${num(L)}. The distance is ${num(d / L)} reaches, and e^(−${num(d / L)}) = ${num(share / 100)}.` },
            wrong: [
              { value: share / d, why: "You also divided by r. But the field without mass has the same 1/r, so it drops out of the comparison.", mistake: "one-of-two", work: [`e^(−${num(d / L)}) / ${d} = ${num(share / d / 100)}`] },
              { value: 100 - (100 * d) / L, why: "You let it go down along a straight line. Each step takes a share of what is left, so it never reaches zero.", mistake: "grows-evenly", work: [`1 − ${d} / ${num(L)} = ${num(1 - d / L)}`] },
              { value: 100 - share, why: "That is what is lost. The question asks how strong it still is.", mistake: "stopped-early", work: [`1 − ${num(share / 100)} = ${num(1 - share / 100)}`] },
              { value: (100 * L) / d, why: `At one reach 37% are left, not 100. And the fading goes by a power of e.`, mistake: "reach-is-edge", work: [`${num(L)} / ${d} = ${num(L / d)}`] },
            ].filter((w) => w.value > 0 && w.value < 100),
            typed: { unit: "%", hint: "Find the reach first, then count the distance in reaches. Each reach leaves 37%." },
            solution: [`The reach is 197 / ${M} = ${num(L)}, in units of 10⁻¹⁵ m.`, `${d} / ${num(L)} = ${num(d / L)} reaches.`, "Both fields spread as 1/r, so this part is the same for both. The mass brings the factor e^(−r/reach).", `e^(−${num(d / L)}) = ${num(share / 100)}, so ${num(share)}%.`],
            sense: `At one reach it would be 37%, at two 14%, at three 5%.`,
            proof: () => 100 * fading(L, d),
          };
        }
        if (kind === 1) {
          const near = r.pick([0.5, 1, 1.5, 2]), n = r.pick([2, 3, 4]), far = near * n, factor = n * Math.exp((far - near) / L);
          if (factor > 5000) return null;
          return {
            question: `The carriers of a field have ${M} MeV. How many times weaker is the field φ = A e^(−μ r)/r at ${far} × 10⁻¹⁵ m than at ${near} × 10⁻¹⁵ m? Use ħ c = 197 MeV × 10⁻¹⁵ m.`,
            right: { value: factor, why: `Spreading makes it ${n} times weaker, and fading over ${num((far - near) / L)} reaches another ${num(Math.exp((far - near) / L))} times.` },
            wrong: [
              { value: n, why: "That is the spreading, as in electricity. This field fades as well.", mistake: "one-of-two", work: [`${far} / ${near} = ${n}`] },
              { value: Math.exp((far - near) / L), why: `That is the fading. The field also spreads, and that brings a factor ${n} more.`, mistake: "one-of-two", work: [`e^(${num((far - near) / L)}) = ${num(Math.exp((far - near) / L))}`] },
              { value: n * Math.exp(far / L), why: `You counted the fading from the source on. At the near place a part of it has already happened.`, mistake: "one-of-two", work: [`${n} × e^(${num(far / L)}) = ${num(n * Math.exp(far / L))}`] },
            ],
            typed: { unit: "times", hint: "Two things make it weaker: 1/r, and the factor 0.37 for each reach on the way from the near place to the far one." },
            solution: [`The reach is 197 / ${M} = ${num(L)}, in units of 10⁻¹⁵ m.`, `Spreading: ${far} is ${n} times as far, so 1/r is ${n} times smaller.`, `Fading: from ${near} to ${far} there are ${num(far - near)} / ${num(L)} = ${num((far - near) / L)} reaches. That makes e^(${num((far - near) / L)}) = ${num(Math.exp((far - near) / L))} times weaker.`, `Both together: ${n} × ${num(Math.exp((far - near) / L))} = ${num(factor)}.`],
            sense: `Electricity would lose only a factor of ${n} on this way.`,
            proof: () => fading(L, near) / near / (fading(L, far) / far),
          };
        }
        const left = r.pick([1, 2, 5, 10, 20, 50]), r1 = L * Math.log(100 / left);
        return {
          question: `The carriers of a field have ${M} MeV. At what distance is it down to ${left}% of a field of the same source whose carriers have no mass? Use ħ c = 197 MeV × 10⁻¹⁵ m.`,
          right: { value: r1, why: `e^(−r/reach) = ${left / 100} at ${num(Math.log(100 / left))} reaches, and the reach is ${num(L)}.` },
          wrong: [
            { value: L, why: "That is one reach, and there 37% are left.", mistake: "reach-is-edge", work: [`197 / ${M} = ${num(L)}`] },
            { value: (L * (100 - left)) / 63.2, why: "You let the field lose the same amount on each stretch. It loses the same share of what is left.", mistake: "grows-evenly", work: [`${100 - left} / 63.2 = ${num((100 - left) / 63.2)} reaches`] },
            { value: Math.log(100 / left), why: `That is the distance counted in reaches. One reach is ${num(L)} × 10⁻¹⁵ m.`, mistake: "stopped-early", work: [`e^(−${num(Math.log(100 / left))}) = ${left / 100}`] },
          ],
          typed: { unit: "× 10⁻¹⁵ m", hint: `How many reaches does it take until only ${left}% are left? A factor of 10 takes 2.30 reaches, a factor of 2 takes 0.693.` },
          solution: [`The reach is 197 / ${M} = ${num(L)}, in units of 10⁻¹⁵ m.`, "Both fields spread as 1/r, so only the fading counts: e^(−r/reach).", `It is ${left / 100} when r/reach = ${num(Math.log(100 / left))}.`, `${num(Math.log(100 / left))} × ${num(L)} = ${num(r1)}.`],
          sense: "The field has no edge. You can always go farther and find a little less.",
          proof: () => { let f = 1, x = 0; const dx = L / 20000; while (f > left / 100) { f *= 1 - 1 / 20000; x += dx; } return x; },
        };
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const [a, b, c] = r.pick(TRIPLES), k = r.pick([5, 10, 20, 30, 40]), M = c * k, E = a * k, value = HC / (b * k);
        if (M > 1000 || M < 40) return null;
        return {
          question: `The carriers of a field have m c² = ${num(M)} MeV. A source does not rest but shakes, with ħ ω = ${E} MeV. That is not enough to send out waves, so its field still fades. How far does it reach now, until only 37% are left compared with 1/r? Use ω² = c² k² + c² μ² and ħ c = 197 MeV × 10⁻¹⁵ m.`,
          right: { value, why: `What is lacking is √(${num(M)}² − ${E}²) = ${num(b * k)} MeV, and 197 / ${num(b * k)} = ${num(value)}.` },
          wrong: [
            { value: HC / M, why: "That is the reach of a source at rest. The shaking pays a part of the price, so the field gets out farther.", mistake: "one-of-two", work: [`197 / ${num(M)} = ${num(HC / M)}`] },
            { value: HC / (M - E), why: "You subtracted plainly. In the rule the energies are squared.", mistake: "grows-evenly", work: [`${num(M)} − ${E} = ${num(M - E)}`, `197 / ${num(M - E)} = ${num(HC / (M - E))}`] },
            { value: HC / Math.hypot(M, E), why: "You added the squares. The shaking helps the field to get out, so its square has to be taken away.", mistake: "wrong-way", work: [`√(${num(M)}² + ${E}²) = ${num(Math.hypot(M, E), 4)}`, `197 / ${num(Math.hypot(M, E), 4)} = ${num(HC / Math.hypot(M, E))}`] },
          ],
          typed: { unit: "× 10⁻¹⁵ m", hint: "Multiply the rule by ħ² and solve for (ħ c k)². It comes out below zero. What does the size of it tell you about the fading?" },
          solution: ["Multiply the rule for waves by ħ²: (ħ ω)² = (ħ c k)² + (m c²)².", `(ħ c k)² = ${E}² − ${num(M)}² = −${num((b * k) ** 2)}. Below zero: no wave runs, and the field goes as e^(−κ r) with ħ c κ = √${num((b * k) ** 2)} = ${num(b * k)} MeV.`, `The reach is 1/κ = 197 / ${num(b * k)} = ${num(value)}, in units of 10⁻¹⁵ m.`],
          sense: `At rest it would be ${num(HC / M)}. The closer the shaking comes to ${num(M)} MeV, the farther the field gets, and at ${num(M)} MeV it runs away as a wave.`,
          // Put e^(−κ r) into the field equation and look for the κ that fits, with the slopes taken by small steps.
          proof: () => { const want = (M * M - E * E) / (HC * HC), bend = (q: number) => { const h = 1e-3 / q, f = (x: number) => Math.exp(-q * x); return (f(1 + h) - 2 * f(1) + f(1 - h)) / (h * h) / f(1); }; return 1 / solve((q) => bend(q) - want, 1e-3, 50); },
        };
      }
      if (kind === 1) {
        const [a, b, c] = r.pick(TRIPLES), k = r.pick([5, 10, 20, 30, 40]), M = b * k, E = c * k, value = (2 * Math.PI * HC) / (a * k);
        if (M > 1000 || M < 40) return null;
        return {
          question: `The carriers of a field have m c² = ${num(M)} MeV. A wave in this field has ħ ω = ${num(E)} MeV. How long is it from crest to crest? Use E² = p² c² + (m c²)², p = ħ k and ħ c = 197 MeV × 10⁻¹⁵ m.`,
          right: { value, why: `p c = √(${num(E)}² − ${num(M)}²) = ${num(a * k)} MeV, and the wavelength is 2π × 197 / ${num(a * k)} = ${num(value)}.` },
          wrong: [
            { value: (2 * Math.PI * HC) / E, why: "That is right for light, where all the energy goes into p c. Here a part of it goes into the mass.", mistake: "one-of-two", work: [`2π × 197 / ${num(E)} = ${num((2 * Math.PI * HC) / E)}`] },
            { value: HC / (a * k), why: "That is 1/k. From crest to crest the wave goes through 2π, so there is a 2π more.", mistake: "stopped-early", work: [`197 / ${num(a * k)} = ${num(HC / (a * k))}`] },
            { value: (2 * Math.PI * HC) / (E - M), why: "You took the mass away plainly. In the rule the energies are squared.", mistake: "grows-evenly", work: [`${num(E)} − ${num(M)} = ${num(E - M)}`, `2π × 197 / ${num(E - M)} = ${num((2 * Math.PI * HC) / (E - M))}`] },
          ],
          typed: { unit: "× 10⁻¹⁵ m", hint: "First find p c. Then ħ c k = p c, and the wavelength is 2π/k." },
          solution: [`p² c² = ${num(E)}² − ${num(M)}² = ${num((a * k) ** 2)}, so p c = ${num(a * k)} MeV.`, `With p = ħ k: k = ${num(a * k)} / 197 = ${num((a * k) / HC, 4)} radians for each 10⁻¹⁵ m.`, `From crest to crest are 2π radians: 2π / ${num((a * k) / HC, 4)} = ${num(value)}, in units of 10⁻¹⁵ m.`],
          sense: `A wave of light with this energy would be shorter, ${num((2 * Math.PI * HC) / E)}. The mass takes a share of the energy, and less is left for the momentum.`,
          // Test in the wave rule itself: with this wavelength ω² must be c² k² + c² μ².
          proof: () => solve((l) => E * E - ((2 * Math.PI * HC) / l) ** 2 - M * M, 0.001, 1e5),
        };
      }
      if (kind === 2) {
        const M = r.pick([80, 100, 140, 160, 200, 250, 300]), L = HC / M, d = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4]), x = d / L, value = 100 * (1 + x) * Math.exp(-x);
        if (x > 6) return null;
        return {
          question: `The force from a field is the slope of φ. Take φ = A e^(−μ r)/r with carriers of ${M} MeV. How strong is the force at ${d} × 10⁻¹⁵ m, in percent of the force A/r² that there would be without a mass? Use ħ c = 197 MeV × 10⁻¹⁵ m.`,
          right: { value, why: `The slope brings two terms, and together the share is (1 + r/reach) e^(−r/reach). With r/reach = ${num(x)} that is ${num(value / 100)}.` },
          wrong: [
            { value: 100 * Math.exp(-x), why: "That is what is left of φ. The force is its slope, and φ gets steeper by the fading.", mistake: "one-of-two", work: [`e^(−${num(x)}) = ${num(Math.exp(-x))}`] },
            { value: 100 * x * Math.exp(-x), why: "That is the part of the slope that comes from the fading. The part that comes from 1/r is missing.", mistake: "one-of-two", work: [`${num(x)} × e^(−${num(x)}) = ${num(x * Math.exp(-x))}`] },
            { value: 100 * (1 - x) * Math.exp(-x), why: "Both changes go downward: φ falls because it spreads, and also because it fades. So they add up.", mistake: "wrong-way", work: [`(1 − ${num(x)}) × ${num(Math.exp(-x))} = ${num((1 - x) * Math.exp(-x))}`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "%", hint: "Two things change when r grows a little: 1/r and e^(−μ r). Each gives a part of the slope." },
          solution: [`The reach is 197 / ${M} = ${num(L)}, so r is ${num(x)} reaches.`, "The slope of a product has two parts. From 1/r comes −1/r², times e^(−μ r). From e^(−μ r) comes −μ e^(−μ r), times 1/r.", "Together the force is A e^(−μ r) (1/r² + μ/r) = A/r² × (1 + μ r) e^(−μ r).", `(1 + ${num(x)}) × e^(−${num(x)}) = ${num(1 + x)} × ${num(Math.exp(-x))} = ${num(value / 100)}, so ${num(value)}%.`],
          sense: `It is more than the ${num(100 * Math.exp(-x))}% that are left of φ itself, and it can never be more than 100%.`,
          proof: () => (100 * slope((q) => Math.exp(-q / L) / q, d, 1e-5)) / slope((q) => 1 / q, d, 1e-5),
        };
      }
      const [where, D] = r.pick([["From the magnetic field around Jupiter one knows that magnetism fades by no more than usual out to", 5e8], ["From the magnetic field of the Sun's wind one knows that magnetism reaches at least", 1.5e11], ["Somebody finds a magnetic field that still follows the usual laws at a distance of", r.pick([1e9, 2e10, 1e12, 5e12, 1e13])], ["Measurements with coils in a laboratory show that magnetism does not fade early within", r.pick([10, 100, 1000])]] as const), m = 1.97e-7 / D, say = (x: number) => `${num(x)} eV`, far = D >= 1e6 ? `(${num(D)})` : num(D);
      return {
        question: `${where} ${num(D)} m. If photons had a mass, how large could m c² be at most? Use ħ c = 1.97 × 10⁻⁷ eV m.`,
        right: { text: say(m), value: say(m), why: `The reach ħ c/(m c²) must be at least ${num(D)} m. So m c² is at most 1.97 × 10⁻⁷ / ${far}.` },
        wrong: [
          { text: say(1.97e-7 * D), value: say(1.97e-7 * D), why: "You multiplied. A longer reach must mean a lighter photon.", mistake: "upside-down", work: [`1.97 × 10⁻⁷ × ${num(D)} = ${num(1.97e-7 * D)}`] },
          { text: say(m * 1e6), value: say(m * 1e6), why: "Here ħ c is given in eV, not in MeV. So there is nothing more to convert.", mistake: "units-slip", work: [`1.97 × 10⁻⁷ / ${far}, taken as MeV`] },
          { text: say(D / 1.97e-7), value: say(D / 1.97e-7), why: "The fraction is turned over. The unit would be one over an eV, and no mass at all has that.", mistake: "upside-down", work: [`${num(D)} / (1.97 × 10⁻⁷) = ${num(D / 1.97e-7)}`] },
        ],
        solution: ["With a mass, a field without waves would fade beyond the reach ħ c/(m c²).", `No such fading is seen, so the reach is at least ${num(D)} m.`, `Then m c² is at most 1.97 × 10⁻⁷ / ${far} = ${num(m)} eV.`],
        sense: "The lightest particles with a known mass, the neutrinos, have less than about 1 eV. Light is far below that, and most likely it has no mass at all.",
        // The mass whose reach is just this long, found by trying.
        proof: () => say(Math.exp(solve((power) => Math.log(D) - Math.log(1.97e-7) + power, -100, 50))),
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "electromagnetic-mass", mistakes, ideas,
  questions: {
    // Why does the energy grow as the ball shrinks?
    "2mdiub": {
      idea: "field-energy", level: 1,
      solution: ["Outside the ball the field is that of a point charge, whatever the size of the ball. So nothing changes far away.", "When the ball shrinks, some space that was inside is now outside. Inside there was no field, and now there is.", "This new space is the closest to the charge, and there the field is stronger than anywhere else.", "So each step of shrinking adds a layer with more energy than the one before. Half the radius holds twice the energy."],
      sense: "It fits with the work you would have to do. All the parts of the charge repel, and pressing them closer together costs energy.",
      options: [null, { mistake: "bigger-is-more", work: ["More energy, so something must have been added", "What could that be? The charge"] }, { mistake: "bigger-is-more", work: ["More energy, so the field must fill more space"] }],
    },
    // The field energy of an electron as a ball of 10⁻¹⁸ m.
    i4ns73: {
      idea: "field-energy", level: 2,
      solution: ["The energy in the field is U = ½ × q²/(4π ε₀) / R.", "For an electron q²/(4π ε₀) = 1.44 MeV × 10⁻¹⁵ m, and R is 10⁻¹⁸ m.", "10⁻¹⁵ divided by 10⁻¹⁸ is 1,000.", "So U = ½ × 1.44 × 1,000 = 720 MeV."],
      sense: "The whole electron has 0.511 MeV. The field alone would have 1,400 times as much. So this picture of a ball cannot be right.",
      typed: [
        { value: 1440, why: "The ½ is missing. The energy in the field is half of 1.44 × 10⁻¹⁵ / R.", mistake: "wrong-fraction", work: ["1.44 × 10⁻¹⁵ / 10⁻¹⁸ = 1,440"] },
        { value: 960, why: "The ⅔ belongs to the mass that shows when the ball moves. For the energy in the field it is ½.", mistake: "wrong-fraction", work: ["⅔ × 1.44 × 1,000 = 960"] },
        { value: 0.72, why: "The powers of ten were left out. 10⁻¹⁵ divided by 10⁻¹⁸ is 1,000, not 1.", mistake: "units-slip", work: ["½ × 1.44 = 0.72"] },
        { value: 0.00072, why: "The powers of ten were turned over. A smaller ball has more energy in its field.", mistake: "upside-down", work: ["½ × 1.44 / 1,000 = 0.00072"] },
      ],
    },
    // R of the electron if all its mass were field mass.
    "9u9rns": {
      idea: "field-mass", level: 2,
      solution: ["The mass that the momentum of the field shows is m c² = ⅔ × 1.44 MeV × 10⁻¹⁵ m / R.", "Now the mass is known and R is not. Swap the two: R = ⅔ × 1.44 × 10⁻¹⁵ m / (m c²).", "⅔ × 1.44 = 0.96, and 0.96 / 0.511 = 1.88.", "So R = 1.88 × 10⁻¹⁵ m."],
      sense: "That is about the size of a small nucleus. But electrons that hit each other hard show no size at all, down to 10⁻¹⁸ m.",
      typed: [
        { value: 1.41, why: "You took ½, the fraction for the energy in the field. In this rule, found from the momentum, it is ⅔.", mistake: "wrong-fraction", work: ["½ × 1.44 / 0.511 = 1.41"] },
        { value: 2.82, why: "The ⅔ is missing. This is the classical electron radius, where one leaves the fraction out on purpose.", mistake: "wrong-fraction", work: ["1.44 / 0.511 = 2.82"] },
        { value: 0.532, why: "The fraction is turned over. A heavier particle would have to be a smaller ball, so the mass stands below.", mistake: "upside-down", work: ["0.511 / 0.96 = 0.532"] },
        { value: 0.491, why: "You multiplied by the mass. To get R alone you have to divide by it.", mistake: "upside-down", work: ["0.96 × 0.511 = 0.491"] },
      ],
    },
    // What does the odd factor 4/3 tell us?
    pcdvs6: {
      idea: "the-glue", level: 1,
      solution: ["The energy of the field gives the mass U/c², its momentum gives (4/3) U/c². Both sums are right.", "But they are about the field alone, and the field alone is not a thing that can exist: all its charge repels, and it would fly apart.", "Whatever holds the ball together also has energy, a third of U, and it adds no momentum.", "So for the whole ball energy and momentum both give 4/3 of U/c²."],
      sense: "Light in a box shows the same odd third. There the walls hold it together, and with the walls everything fits.",
      options: [{ mistake: "blames-the-sums", work: ["Two results for one mass", "So one of the sums must rest on a false equation"] }, { mistake: "field-is-all", work: ["The field is the whole ball", "Its energy and its mass do not fit", "So energy and mass have nothing to do with each other here"] }, null],
    },
    // A shell got a short kick and has coasted since.
    "1f588qt": {
      idea: "self-push", level: 1,
      solution: ["The push on itself is the strength of the ball times (velocity a moment ago − velocity now). The moment is 2R/c, the time light needs to cross it.", "The kick is long over. So a moment ago the ball had the same velocity as now.", "The difference is zero, and so is the push."],
      sense: "Ride along with the shell: it is at rest, and all sides are alike. There is no direction in which it could push itself.",
      options: [{ mistake: "motion-is-braked", work: ["It moves, so it must be held back"] }, null, { mistake: "news-is-fresh", work: ["The field is there now, as it was during the kick", "So it pushes just as hard"] }],
    },
    // An electron should not act on itself. What is wrong with that?
    "1je0jwo": {
      idea: "push-parts", level: 2,
      solution: ["The push of a charge on itself has several parts, and they all come out of one sum.", "One of them grows without limit as the ball shrinks. That is the infinite mass, and it would be nice to be rid of it.", "But another part does not depend on the size at all. It is the drag on a charge that gives off light.", "Light carries energy away, so this drag must be there. If you cross out the whole push, nothing pays for the light."],
      sense: "A radio mast feels this drag every second. That is why the transmitter needs power.",
      options: [{ mistake: "parts-alike", work: ["The push gives nonsense", "So all of it can go"] }, null, { mistake: "field-is-all", work: ["All mass is field mass", "No push of the field, so no mass"] }],
    },
    // Where does the drag come from in the idea of Wheeler and Feynman?
    tjo5qr: {
      idea: "repairs", level: 1,
      solution: ["In this idea a charge never pushes on itself. So every push on it must come from other charges.", "When it is shaken, its light will be taken up by matter somewhere. That matter reacts, half of it ahead of time.", "All these reactions together arrive just at the moment of shaking, and they add up to the right drag."],
      sense: "Light carries energy away, so some drag there must be. If the charge does not make it, only the others are left.",
      options: [{ mistake: "motion-is-braked", work: ["Something in space must hold it back"] }, null, { mistake: "parts-alike", work: ["No push on itself", "So the drag is gone together with the infinite mass"] }],
    },
    // What does it mean that a theory gives infinity here?
    "19s92m8": {
      idea: "repairs", level: 1,
      solution: ["An electron can be weighed: 9 × 10⁻³¹ kg. So nature is not infinite here.", "The sums have been done many times and in several ways, and the equations work in every motor and radio. So neither of them is false.", "What is left is this: the theory is used at a distance of zero, where nobody has ever tested it.", "There it fails, and infinity is how it tells us."],
      sense: "Other theories do the same at their borders. The rule for a whirl gives endless speed in the middle, where there is really a hole.",
      options: [{ mistake: "infinity-is-real", work: ["The theory is right everywhere else", "So this must be true as well"] }, null, { mistake: "blames-the-sums", work: ["Such a result cannot be", "So somebody has slipped"] }],
    },
    // Which fact about the muon speaks most clearly against the idea?
    "1gfgrnr": {
      idea: "twins", level: 1,
      solution: ["Say first what the idea demands: the same charge makes the same field, so the same energy and the same mass.", "Then look for a fact that breaks this. The muon has the charge of the electron, but 207 times its mass.", "You could save the idea only by giving the muon a ball 207 times smaller, made up for this purpose. Nothing shows such a size.", "The short life and the charge itself do not touch the idea."],
      sense: "A fact decides only if it would be different in a world where the idea is right.",
      options: [{ mistake: "does-not-decide", work: ["The electron lives forever, the muon does not", "So they must be made differently"] }, { mistake: "does-not-decide", work: ["Both are charged", "So this must be the point"] }, null],
    },
    // The reach of the weak force.
    "16u6xj2": {
      idea: "short-reach", level: 2,
      solution: ["The reach is ħ/(m c), which is the same as ħ c/(m c²).", "197 MeV × 10⁻¹⁵ m divided by 80,400 MeV is 0.00245 × 10⁻¹⁵ m.", "One unit of 10⁻¹⁵ m is 1,000 units of 10⁻¹⁸ m.", "So the reach is 2.45 × 10⁻¹⁸ m."],
      sense: "The pion with its 140 MeV reaches 1.4 × 10⁻¹⁵ m. The W is about 570 times as heavy, so its reach is 570 times shorter.",
      typed: [
        { value: 0.00245, why: "That is in units of 10⁻¹⁵ m. The box asks for units of 10⁻¹⁸ m, which are a thousand times smaller.", mistake: "units-slip", work: ["197 / 80,400 = 0.00245"] },
        { value: 408, why: "The fraction is turned over. Then a heavier carrier would reach farther.", mistake: "upside-down", work: ["80,400 / 197 = 408"] },
        { value: 15.4, why: "You used Planck's constant itself. The rule has ħ, and the 197 already belongs to ħ.", mistake: "units-slip", work: ["2π × 197 / 80,400 × 1,000 = 15.4"] },
        { value: 0.00000245, why: "You divided by 1,000 to change the unit. The new unit is smaller, so there must be more of them.", mistake: "units-slip", work: ["0.00245 / 1,000 = 0.00000245"] },
      ],
    },
  },
};
