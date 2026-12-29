/** The coach for "Where theory breaks". */
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, num, PEOPLE } from "../write";

const mistakes: Mistake[] = [
  {
    id: "bigger-is-more", habit: "everyday", name: "Thought bigger must mean more",
    thinking: "Everyday life teaches us this. A bigger jar holds more, and if there's more of something, somebody must have added it. So it seems a small ball should hold little energy, extra energy should need extra charge or a wider field, and a heavy carrier should take a force farther.",
    why: [
      "Imagine squeezing a charged ball to half its size. All its parts repel each other, so you have to do work. You haven't added any charge, and far away nothing has changed. But the work you did is now in the field, right around the smaller ball.",
      "For carriers, look at the two extremes. Light has no mass, and electric forces reach across the sky. The W particle is one of the heaviest we know, and its force doesn't even reach across a proton.",
    ],
    fix: "Before you calculate, imagine changing the thing and ask which way the answer goes. Then check whether it's on top or on the bottom in the formula.",
    always: "Smaller ball, more energy. Heavier carrier, shorter reach.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Scaled everything in proportion",
    thinking: "Most things we deal with are proportional. Twice as much of one gives twice as much of the other, and five steps do five times what one step does. That works for prices and for a steady walk, so it's natural to do it here before stopping to check.",
    why: [
      "The charge counts twice. A ball with double the charge has twice as many bits of charge, and each one gets pushed twice as hard by the others. That makes four times the energy.",
      "Fading and running away follow a different rule. Say a field loses 63 percent of its strength over the first stretch. It can't lose that same amount again over the second, or there'd be less than nothing left. Each stretch takes a fraction of what's still there.",
    ],
    fix: "Look at how the number appears in the formula: plain, squared, on the bottom, or in the exponent of e. Then change the answer in exactly that way.",
    always: "Plain, squared, on the bottom, or in an exponent? Look before you scale.",
  },
  {
    id: "wrong-fraction", habit: "names", name: "Used the wrong fraction, or none",
    thinking: "This lesson is full of small fractions: ½ in the energy, ⅔ in the mass, 4/3 between the two, ⅓ for the glue. Each one is right somewhere, so they're easy to mix up or drop.",
    why: [
      "Each one answers its own question. The energy in the field is ½ K/R. The mass you find from the momentum is ⅔ K/(R c²). The second is 4/3 of the first, because 4/3 of a half is two thirds.",
      "Try it with an electron's charge on a ball of 1 × 10⁻¹⁵ m, where K/R is 1.44 MeV. The field holds 0.72 and the glue 0.24, which makes 0.96 together, and the momentum gives 0.96 too. With any other fraction, those wouldn't match.",
    ],
    fix: "First say which thing you're after: the energy of the field, the energy of the glue, or the mass from the momentum. Then use the fraction that goes with it.",
    always: "Energy in the field: a half. Mass from the momentum: two thirds.",
  },
  {
    id: "units-slip", habit: "units", name: "Lost track of a unit",
    thinking: "You were working with the right numbers, but each one comes with a small label: 10⁻¹⁵ or 10⁻¹⁸ m, centimeters, millionths of a coulomb, swings or radians, factors of 10 or factors of e. A label like that is easy to leave behind.",
    why: [
      "A proton has a radius of about 10⁻¹⁵ m. The limit from collisions, 10⁻¹⁸ m, is a thousand times smaller, like a pebble the size of a pea next to a house. If you leave out that difference, you get a house where there should be a pebble.",
      "You can't tell from the number alone, since 5 m and 5 mm both have a 5. It's the same with waves: one swing is 2π radians, so if you mix up the two, you're off by a factor of about 6.",
    ],
    fix: "Write each length with its power of ten. Divide the plain numbers, then handle the powers of ten on a line of their own.",
    always: "Keep the power of ten next to its number until the last line.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers, but multiplied where you should divide, or divided the wrong way around. When the unknown is on the bottom of a formula, it's easy to flip things.",
    why: [
      "Make one number enormous and see where the answer goes. A huge ball has to have hardly any energy in its field, so the radius must be on the bottom. A very heavy carrier has to have a tiny reach, so its mass is on the bottom too.",
      "The units help too. If you divide 197 MeV × 10⁻¹⁵ m by MeV, you're left with a length. If you flip it, you get one over a length, and that can't be a reach.",
    ],
    fix: "Say it in words first: more of this gives less of that. Then write the formula so that it does exactly that.",
    always: "Make one number huge and see if the answer goes the right way.",
  },
  {
    id: "one-of-two", habit: "part", name: "Counted only one of two effects",
    thinking: "Two things are going on here at once, and you took care of one of them. It's a real effect and it took some work, so it's natural to feel you're done.",
    why: [
      "Take a spot at 30° from the direction the ball is flying. The magnetic field there is only half as strong as at the side, and only half of the momentum points forward. Half of a half is a quarter, so if you count the angle only once, you get twice too much.",
      "This happens all through the lesson. A Yukawa field gets weaker because it spreads out and also because it fades. A moving material under pressure carries its own energy and also passes some along. You need both effects every time.",
    ],
    fix: "After the first effect, ask whether there's a second one that also changes the answer. Only then multiply or add.",
    always: "Counted one effect? Ask if there's a second.",
  },
  {
    id: "field-is-all", habit: "part", name: "Took the field for everything",
    thinking: "The field is the part we can calculate, and the whole lesson talks about it, so it's natural to think it's all there is. Around 1900, some very good physicists hoped exactly that.",
    why: [
      "When you comb dry hair, the hairs stand apart, because charges of the same kind repel. A ball made of nothing but charge would blow apart at once. Something else must be holding it together, and that's part of the ball and has energy too.",
      "Then look at things without charge. A neutron has none, and it's as heavy as 1,839 electrons. So there's mass in the world that doesn't come from any electric field around a charge.",
    ],
    fix: "Ask what else is there. What holds the thing together? Would it still have mass without its charge?",
    always: "The field is only a part. Ask what holds the ball, and what else has mass.",
  },
  {
    id: "blames-the-sums", habit: "cause", name: "Blamed the calculation",
    thinking: "When a result is absurd, somebody must have slipped up, or the equation must be wrong. With homework, that's nearly always true.",
    why: [
      "People have checked these calculations for over a hundred years, and in very different ways: with the energy, with the momentum, and with the pushes that arrive late. They all lead to the same place.",
      "Think of a city map. Every street on it is right, but once you walk off the edge, it can't help you anymore. The map has no mistake in it. You're using it for a place it doesn't cover.",
    ],
    fix: "When a well-tested theory gives nonsense, ask two things. Did we leave something out? Are we using it where nobody has tested it?",
    always: "Good theory, absurd result: look for what's missing.",
  },
  {
    id: "motion-is-braked", habit: "change", name: "Thought that moving costs something",
    thinking: "Everything that moves around us slows down, because of air or friction. So it seems a coasting charge should be held back too, by its own field or by space itself.",
    why: [
      "Ride along next to a coasting charge. For you it's at rest, and every direction looks the same. Which way could it be pushed? No direction is special, so there's no push.",
      "We can see it, too. Charged particles from distant stars wander through our galaxy for millions of years before they hit the Earth. If coasting slowed them down, none of them would get here.",
    ],
    fix: "Don't ask whether it's moving. Ask whether its velocity is changing, or was changing a moment ago.",
    always: "Coasting is free. Only a change of velocity gets pushed back.",
  },
  {
    id: "news-is-fresh", habit: "viewpoint", name: "Forgot that the news is old",
    thinking: "You looked at what's there right now: the field now, the motion now. In everyday life that's enough, because light brings us the news so fast that nobody notices the delay.",
    why: [
      "If you look for a jet plane where its sound seems to come from, you see empty sky, because the sound left from where the plane was. Every part of the ball feels the other parts that way, a little late.",
      "So the ball's push on itself starts and ends late. When a kick begins, the news from the far side hasn't changed yet. When the kick is over, old news is still arriving, for as long as light needs to cross the ball.",
    ],
    fix: "Go back by the time 2R/c and ask how the ball was moving then. Compare that with now.",
    always: "Ask how old the news is, and what was happening back then.",
  },
  {
    id: "wrong-way", habit: "direction", name: "Mixed up the direction",
    thinking: "You had the right pieces, but a direction or a sign got switched. That's easy to do here, because everything moves forward while so many of the pushes and flows point backward or sideways.",
    why: [
      "Suppose the ball's push on itself helped it along. Then one little touch would be enough: the ball speeds up, so it pushes itself, so it speeds up more. We'd be getting energy for nothing.",
      "A pull can surprise you too. The tight part of a bicycle chain moves forward, away from the rear wheel, and yet your power goes backward through it to that wheel. When something pulls, energy flows against the motion.",
    ],
    fix: "Call forward plus, and give every number its sign. Then try two easy numbers and see which way the answer points.",
    always: "Forward is plus. Test the sign with two easy numbers.",
  },
  {
    id: "parts-alike", habit: "part", name: "Treated all parts of the push alike",
    thinking: "All the parts of the push come from one formula. So it seems that whatever happens to one happens to all of them: they all grow, or you can throw them all out together.",
    why: [
      "Look for R in each part. In the first it's on the bottom, in the second it isn't there at all, and in the third it's on top. Make the ball half as large, and the first doubles, the second stays the same, and the third is cut in half.",
      "And you can measure the second one. A radio antenna needs a transmitter that works the whole time, because its charges are held back while they send out waves. If you cross out that push, the waves come for free.",
    ],
    fix: "Go through the parts one at a time, and ask the same thing about each: what does R do to it, and what does it do in the real world?",
    always: "Take the parts one by one: one grows, one stays, one fades.",
  },
  {
    id: "infinity-is-real", habit: "limits", name: "Took the infinity for a real result",
    thinking: "This equation has been right a thousand times. Now it says something is infinite, so it seems we have to believe that too.",
    why: [
      "Water in a funnel gets faster as the funnel gets narrower, because speed is flow divided by area. At a tip with no width at all, that would be infinitely fast. No water does that. Long before you get there, you're down to single molecules, and it doesn't make sense to talk about a flow.",
      "You can weigh an electron: it's 9 × 10⁻³¹ kg. So the infinite answer doesn't describe the electron. It's telling us where the theory stops working.",
    ],
    fix: "Read infinity as a warning sign: from here on, something is missing. Then ask at what distance you went beyond what's been tested.",
    always: "An infinite answer means the theory ends here.",
  },
  {
    id: "does-not-decide", habit: "cause", name: "Chose a fact that doesn't decide",
    thinking: "The statement is true, or at least it sounds right, and it's about the right subject. That makes it feel like the answer.",
    why: [
      "A friend says that all birds can fly. If you point at a sparrow, that's true, but it doesn't test anything. If you point at a penguin, that settles it. A fact counts against an idea only if the idea rules it out.",
      "What does the idea “mass is field energy” rule out? The same charge at the same size with a different mass, or a lot of mass with no charge. Those are the facts that decide. The others just happen to be about the same subject.",
    ],
    fix: "First say what would have to be true if the idea were right. Then look for a fact that breaks it.",
    always: "Ask what the idea rules out. Then look for exactly that.",
  },
  {
    id: "reach-is-edge", habit: "picture", name: "Took the reach for an edge",
    thinking: "The word reach sounds like the length of your arm: you can touch things up to there, and beyond that there's nothing.",
    why: [
      "Think of light in muddy water. It has no edge. Each meter takes away the same fraction of what's left, so the light gets weaker and weaker without ever stopping at a line.",
      "At a distance of one reach, 37 percent is left, compared with a field that doesn't fade. After two reaches it's 37 percent of 37 percent, about 14. After three it's 5. That's not much, but it isn't nothing.",
    ],
    fix: "First count how many reaches the distance is. Then multiply by 0.37 once for each of them.",
    always: "The reach isn't a wall. Each reach leaves 37 percent.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you found is true, and you need it. But it's a number from partway through, and it feels like the answer because it took some work to get there.",
    why: [
      "Ask what your number is. “How many times as large” isn't yet how large. The energy of one drop isn't the energy of all of them. The mass of the field isn't its fraction of the whole.",
      "The last sentence of a question names what you're looking for, and often its unit. If your number is something else or has a different unit, there's still a step to go.",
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
    spot: "A ball carries charge, and you're asked how much energy its field holds, or what happens to that energy when the ball shrinks, grows, splits or gets more charge.",
    teach: [
      "Hold two magnets with like poles facing and push them together. The closer they get, the harder the next millimeter is. A charged ball is like that with millions of parts, each pushing all the others away. To make the ball smaller, you have to press all of them closer together.",
      "Where does that work go? Into the space the ball used to fill. Say the field beyond 1 cm holds 1 unit of energy. It doesn't care how big the ball inside is. Now squeeze the ball from 1 cm to ½ cm. Farther out nothing changes, but the layer in between now has field in it, and it's strong. That layer holds 1 more unit. Going from ½ to ¼ adds 2 more. So the total goes 1, 2, 4, 8, doubling every time you halve the ball.",
      "As a formula, U = ½ K/R, where K = q²/(4π ε₀). For an electron's charge, K is 1.44 MeV × 10⁻¹⁵ m. The charge is squared because twice as many parts each get pushed twice as hard. And there's no smallest R where the doubling stops, which is the whole trouble with a point.",
    ],
    see: {
      demo: { plot: "selfenergy" },
      guess: "With charge 1 and radius 1, the curve is at 0.5. Where will it be at radius 0.5, and at 0.1? Then set the charge to 2 and look at radius 1 again. Guess first.",
      saw: "At radius 0.5 it's 1, and at 0.1 it's 5. With charge 2, the value at radius 1 isn't 1 but 2, four times as high as before. So the energy goes as one over the radius, and as the square of the charge.",
    },
    plan: [
      "Ask what changes: the charge, the radius, or both.",
      "Write U = ½ K/R, with K = q²/(4π ε₀). For one electron's charge, use K = 1.44 MeV × 10⁻¹⁵ m.",
      "Square the charge, and put the radius on the bottom.",
      "Check the direction: a smaller ball must hold more.",
    ],
    say: {
      ask: "Nobody adds any charge, and still a smaller ball has more energy in its field. Where does that energy come from?",
      points: ["All the parts of the charge repel each other", "Making the ball smaller takes work", "Far away, the field stays the same", "The new energy is in the strong field close to the smaller ball"],
      model: "All the parts of the charge repel each other, so to make the ball smaller you have to push against that. Far away, the field doesn't notice. But close in, there's now field where the ball used to be, and it's very strong there. The work I did is stored in that new piece of field. Each time I halve the ball, the energy doubles.",
    },
    step: "Count the energy in the field",
    before: { lesson: "electric-energy", what: "why a field holds the energy ½ ε₀ E² in each cubic meter, and how to add it all up" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 2), U = r.pick([12, 15, 18, 20, 24, 25, 30, 35, 40, 45, 50, 60]);
        if (kind === 0) {
          const n = r.pick([2, 3, 4, 5]);
          return {
            question: `A rubber balloon has charge on its skin, and the field around it holds ${U} µJ. Air leaks out until the radius is only ${PART[n]} of what it was, but the charge stays on. How much energy does the field hold now?`,
            right: { value: U * n, why: `The radius is on the bottom, so ${PART[n]} of the radius means ${n} times the energy.` },
            wrong: [
              { value: U / n, why: "You let the energy shrink along with the balloon. But now the like charges are closer together, and getting them there takes energy.", mistake: "bigger-is-more", work: [`${U} / ${n} = ${num(U / n)} µJ`] },
              { value: U, why: "The charge is the same, but the space around it isn't. Where the balloon used to be, there's now a strong field.", mistake: "bigger-is-more", work: [`Same charge, so still ${U} µJ`] },
              { value: n, why: `That's how many times as much there is now. The question asks for the energy itself.`, mistake: "stopped-early", work: [`1 / (1/${n}) = ${n}`] },
            ],
            typed: { unit: "µJ", hint: "U = ½ K/R. What does a smaller R do to it?" },
            solution: ["The energy in the field is U = ½ K/R. The charge stays the same, so K does too.", `The radius is now ${PART[n]} of what it was, and it's on the bottom, so the energy is ${n} times as large.`, `${U} × ${n} = ${num(U * n)} µJ.`],
            sense: "That energy has to come from somewhere. The stretched rubber pulls the skin inward against the push of the charge, and it does the work.",
            proof: () => (charging(1, 1, 1 / n) / charging(1, 1, 1)) * U,
          };
        }
        if (kind === 1) {
          const k = r.pick([2, 3, 4, 5, 1.5]), who = r.pick(PEOPLE), thing = r.pick(["balloon", "plastic ball", "metal ball on a glass stand"]);
          return {
            question: `The field around a charged ${thing} holds ${U} µJ. ${who} adds charge until the ${thing} has ${k} times as much as before, and its size stays the same. How much energy does the field hold now?`,
            right: { value: U * k * k, why: `The energy goes as the square of the charge, and ${k}² is ${num(k * k)}.` },
            wrong: [
              { value: U * k, why: `With ${k} times the charge you get ${k} times the field, but the energy goes as the square of the field.`, mistake: "grows-evenly", work: [`${U} × ${k} = ${num(U * k)} µJ`] },
              { value: k * k, why: "That's how many times as much there is now. Multiply the old energy by it.", mistake: "stopped-early", work: [`${k}² = ${num(k * k)}`] },
              { value: U / k, why: "More charge can't mean less energy. The charge is on top, and it's squared.", mistake: "upside-down", work: [`${U} / ${k} = ${num(U / k)} µJ`] },
            ],
            typed: { unit: "µJ", hint: "The charge appears in the formula as q². What does that do to the energy?" },
            solution: [`In U = q²/(8π ε₀ R) only the charge has changed, and it's squared.`, `So the energy grows by a factor of ${k}² = ${num(k * k)}.`, `${U} × ${num(k * k)} = ${num(U * k * k)} µJ.`],
            sense: `Every new bit of charge gets pushed away by all the charge that's already there, so the last bits cost the most.`,
            proof: () => (charging(1, k, 1) / charging(1, 1, 1)) * U,
          };
        }
        const back = r.chance(0.4), R = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1.2, 1.5, 1.6, 2, 2.4, 3, 4]), E = (0.5 * K) / R;
        if (back) return {
          question: `A tiny ball has the charge of one electron on its skin, and the field around it holds ${num(E, 4)} MeV. What is the radius of the ball, in units of 10⁻¹⁵ m? For this charge, q²/(4π ε₀) = 1.44 MeV × 10⁻¹⁵ m.`,
          right: { value: R, why: `R = ½ × 1.44 / ${num(E, 4)} = ${R}.` },
          wrong: [
            { value: 2 * R, why: "The ½ is missing. The energy in the field is only half of 1.44 / R.", mistake: "wrong-fraction", work: [`1.44 / ${num(E, 4)} = ${num(2 * R)}`] },
            { value: (4 / 3) * R, why: "The ⅔ goes with the mass you find from the momentum. For the energy in the field, it's ½.", mistake: "wrong-fraction", work: [`⅔ × 1.44 / ${num(E, 4)} = ${num((4 / 3) * R)}`] },
            { value: 0.72 * E, why: "You multiplied. But more energy has to mean a smaller ball.", mistake: "upside-down", work: [`½ × 1.44 × ${num(E, 4)} = ${num(0.72 * E)}`] },
          ],
          typed: { unit: "× 10⁻¹⁵ m", hint: "Solve U = ½ × 1.44 / R for R." },
          solution: ["The energy in the field is U = ½ K/R, with K = 1.44 MeV × 10⁻¹⁵ m.", "Swap U and R: R = ½ K/U.", `½ × 1.44 / ${num(E, 4)} = ${R}, in units of 10⁻¹⁵ m.`],
          sense: "For comparison, an iron nucleus has a radius of about 4.6 of these units. The more energy the field holds, the smaller the ball must be.",
          proof: () => 1 / solve((x) => charging(K, 1, 1 / x) - E, 0.01, 100),
        };
        return {
          question: `A tiny ball has the charge of one electron on its skin and a radius of ${R} × 10⁻¹⁵ m. How much energy does its field hold? For this charge, q²/(4π ε₀) = 1.44 MeV × 10⁻¹⁵ m.`,
          right: { value: E, why: `½ × 1.44 / ${R} = ${num(E)} MeV.` },
          wrong: [
            { value: 2 * E, why: "The ½ is missing. The energy in the field is half of 1.44 / R.", mistake: "wrong-fraction", work: [`1.44 / ${R} = ${num(2 * E)} MeV`] },
            { value: (4 / 3) * E, why: "The ⅔ goes with the mass you find from the momentum. For the energy in the field, it's ½.", mistake: "wrong-fraction", work: [`⅔ × 1.44 / ${R} = ${num((4 / 3) * E)} MeV`] },
            { value: 0.72 * R, why: "You multiplied by the radius. Then a huge ball would hold the most energy, and it's the other way around.", mistake: "upside-down", work: [`½ × 1.44 × ${R} = ${num(0.72 * R)}`] },
          ],
          typed: { unit: "MeV", hint: "U is half of 1.44, divided by the radius." },
          solution: ["The energy in the field is U = ½ K/R, with K = 1.44 MeV × 10⁻¹⁵ m.", `The powers of ten cancel, so ½ × 1.44 / ${R} = ${num(E)} MeV.`],
          sense: E > 0.511 ? "A whole electron, with everything in it, has only 0.511 MeV. So an electron can't be a ball this small." : "A whole electron has 0.511 MeV, so this field would make up only part of it.",
          proof: () => charging(K, 1, R),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const R = r.pick([10, 12, 15, 18, 20, 25, 30]), q = r.pick([0.5, 1.5, 2, 2.5, 3, 4, 5, 6, 8]);
          if (q > 0.03 * R * R) return null;
          const U = (450 * q * q) / R, place = r.pick(["The metal dome of a Van de Graaff generator at a school", "A polished metal ball on a glass stand", "The hollow steel ball on top of a small spark machine"]);
          return {
            question: `${place} has a radius of ${R} cm and carries ${q} millionths of a coulomb. How much energy is in the field around it? In meters, coulombs and joules, 1/(4π ε₀) is 9 × 10⁹.`,
            right: { value: U, why: `q²/(4π ε₀) = 9 × 10⁹ × (${q} × 10⁻⁶)² = ${num(0.009 * q * q)} J m. Half of that, divided by ${R / 100} m, is ${num(U)} mJ.` },
            wrong: [
              { value: 2 * U, why: "The ½ is missing. Imagine charging the ball bit by bit. The first bits go on for free, and only the last ones have to climb the full voltage.", mistake: "wrong-fraction", work: [`${num(0.009 * q * q)} / ${R / 100} = ${num((2 * U) / 1000)} J`] },
              { value: U / q, why: "The charge has to be squared, because it makes the field and also sits in it.", mistake: "grows-evenly", work: [`½ × 0.009 × ${q} / ${R / 100} = ${num(U / q / 1000)} J`] },
              { value: U / 100, why: `You put the radius in as ${R}. But the 9 × 10⁹ needs meters, and ${R} cm is ${R / 100} m.`, mistake: "units-slip", work: [`½ × ${num(0.009 * q * q)} / ${R} = ${num(U / 100000)} J`] },
            ],
            typed: { unit: "mJ", hint: "U = ½ × 9 × 10⁹ × q²/R. Use coulombs for the charge and meters for the radius." },
            solution: ["The energy in the field is U = ½ K/R, with K = q²/(4π ε₀).", `K = 9 × 10⁹ × (${q} × 10⁻⁶)² = 9 × 10⁹ × ${num(q * q)} × 10⁻¹² = ${num(0.009 * q * q)} J m.`, `U = ½ × ${num(0.009 * q * q)} / ${R / 100} = ${num(U / 1000)} J.`, `That's ${num(U)} mJ.`],
            sense: `A 5 gram coin gets the same energy by falling ${num(U / 49, 2)} m. ${U < 60 ? "You'd feel the spark, but it's a small thing." : "That may sound like very little, but it all comes in one spark, and that's a nasty shock. Better not touch a ball like that."}`,
            proof: () => charging(9e9, q * 1e-6, R / 100) * 1000,
          };
        }
        if (kind === 1) {
          const n = r.pick([2, 3, 4, 5, 8, 10]), U = r.pick([24, 30, 36, 40, 48, 60, 72, 80, 90, 120]), R = r.pick([5, 10, 12, 15, 20]), inside = r.chance(0.5), far = U / n, value = inside ? U - far : far;
          if (n === 2) return null;
          return {
            question: `A charged ball has a radius of ${R} cm, and the field around it holds ${U} µJ altogether. How much of that is ${inside ? `within ${n * R} cm of the center` : `farther than ${n * R} cm from the center`}?`,
            right: { value, why: `Beyond ${n * R} cm, the field is the same as for a ball with that radius, which holds ${U} / ${n} = ${num(far)} µJ.${inside ? ` The rest, ${num(value)} µJ, is closer in.` : ""}` },
            wrong: [
              { value: inside ? far : U - far, why: inside ? `The ${num(far)} µJ is what's farther out. The question asks for the rest.` : `The ${num(U - far)} µJ is the part closer in. The question asks for what's farther out.`, mistake: "stopped-early", work: inside ? [`${U} / ${n} = ${num(far)} µJ`] : [`${U} / ${n} = ${num(far)} µJ`, `${U} − ${num(far)} = ${num(U - far)} µJ`] },
              { value: inside ? U - U / n ** 2 : U / n ** 2, why: `A thin layer at ${n * R} cm does hold ${n * n} times less than one at the skin. But there are many more layers beyond it, and they all count.`, mistake: "one-of-two", work: [`${U} / ${n}² = ${num(U / n ** 2)} µJ`, ...(inside ? [`${U} − ${num(U / n ** 2)} = ${num(U - U / n ** 2)} µJ`] : [])] },
            ],
            typed: { unit: "µJ", hint: `Think of a larger ball, ${n * R} cm in radius, with the same charge. How much would its field hold?` },
            solution: [`From outside, you can't tell how large the ball is. So the field beyond ${n * R} cm is the same as for a ball with that radius and the same charge.`, `That ball would be ${n} times as large, so its field holds ${U} / ${n} = ${num(far)} µJ.`, inside ? `The whole field holds ${U} µJ, so within ${n * R} cm there's ${U} − ${num(far)} = ${num(value)} µJ.` : `So ${num(far)} µJ is farther out than ${n * R} cm.`],
            sense: `Most of the energy is close to the ball, with ${num(100 - 100 / n)}% of it within ${n} times the radius.`,
            // The shells of the field one by one, out to 4,000 times the radius.
            proof: () => { const all = (from: number, to: number) => area((s) => Math.exp(-s), Math.log(from), Math.log(to)), sum = all(1, 4000); return U * (inside ? all(1, n) / sum : all(n, 4000) / sum); },
          };
        }
        const k = r.pick([2, 3, 4]), n = r.pick([2, 3, 4, 5]), U = r.pick([2, 3, 4, 5, 6, 8, 10, 12]);
        return {
          question: `The field around a small charged ball holds ${U} µJ. Now the ball gets ${k} times its charge and also shrinks to ${PART[n]} of its radius. How much energy does its field hold then?`,
          right: { value: U * k * k * n, why: `The charge gives a factor of ${k}² = ${k * k} and the radius a factor of ${n}. Together that's ${k * k * n}.` },
          wrong: [
            { value: U * k * k, why: "That's what the charge does. But the ball is smaller now, too.", mistake: "one-of-two", work: [`${U} × ${k}² = ${num(U * k * k)} µJ`] },
            { value: U * k * n, why: "The charge has to be squared: there are more parts, and each one gets pushed harder.", mistake: "grows-evenly", work: [`${U} × ${k} × ${n} = ${num(U * k * n)} µJ`] },
            { value: (U * k * k) / n, why: "In your calculation the smaller ball got less energy, but it has to get more.", mistake: "bigger-is-more", work: [`${U} × ${k}² / ${n} = ${num((U * k * k) / n)} µJ`] },
          ],
          typed: { unit: "µJ", hint: "Take the two changes one at a time: first the charge, then the radius." },
          solution: ["The formula is U = ½ K/R, and in K the charge is squared.", `Start with the charge: ${k} times as much gives ${k}² = ${k * k} times the energy.`, `Then the radius: it's on the bottom, so ${PART[n]} of it gives ${n} times the energy.`, `${U} × ${k * k} × ${n} = ${num(U * k * k * n)} µJ.`],
          sense: "Both changes make like charges push harder against each other, so both have to raise the energy.",
          proof: () => (charging(1, k, 1 / n) / charging(1, 1, 1)) * U,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const m = r.pick([2, 3, 4, 5]), N = m ** 3, e = r.pick([2, 3, 4, 5, 6, 8]) / 100, U = e * m ** 5, [where, what, press] = r.pick([["In a thundercloud", "droplets", "The wind in the cloud"], ["In a cloud above a volcano", "droplets of dirty water", "The wind in the cloud"], ["In the spray of a paint gun", "droplets of paint", "The rush of the spray"]] as const);
        return {
          question: `${where}, ${N} equal charged ${what} merge into one large drop. The field around each of them alone holds ${e} pJ. How much does the field of the large drop hold? Assume the charge is on the skin.`,
          right: { value: U, why: `The charge is ${N} times as large, which gives ${N}² = ${num(N * N)}. The radius is only ${m} times as large, since ${m}³ = ${N}. And ${num(N * N)} / ${m} = ${num(m ** 5)}.` },
          wrong: [
            { value: N * e, why: `You added up the energies of the ${N} droplets. But now they also push on each other, and that adds far more.`, mistake: "grows-evenly", work: [`${N} × ${e} = ${num(N * e)} pJ`] },
            { value: N * N * e, why: `That would be right if the large drop were as small as one droplet. But its radius is ${m} times as large.`, mistake: "one-of-two", work: [`${N}² × ${e} = ${num(N * N * e)} pJ`] },
            { value: m ** 5, why: "That's how many times the energy of one droplet it is. There's one step left.", mistake: "stopped-early", work: [`${N}² / ${m} = ${num(m ** 5)}`] },
          ],
          typed: { unit: "pJ", hint: `The charge is ${N} times as large. If the volume is ${N} times as large too, how many times as large is the radius?` },
          solution: [`All the charge comes together, so the large drop has ${N} times the charge of one droplet.`, `The liquid comes together too, so the volume is ${N} times as large. Since ${m} × ${m} × ${m} = ${N}, the radius is ${m} times as large.`, `U = ½ K/R, and the charge is squared in K. So the energy is ${N}² / ${m} = ${num(m ** 5)} times that of one droplet.`, `${e} × ${num(m ** 5)} = ${num(U)} pJ.`],
          sense: `Separately, the ${N} droplets had ${num(N * e)} pJ altogether. The large drop has ${m * m} times that. ${press} had to do the work of pushing them together against their charge.`,
          proof: () => (charging(1, N, Math.cbrt(N)) / charging(1, 1, 1)) * e,
        };
      }
      if (kind === 1) {
        const [name, Z, R] = r.pick(HEAVY), U = (0.72 * Z * Z) / R, left = 2 ** (-2 / 3), free = r.chance(0.6), value = free ? U * (1 - left) : U * left;
        return {
          question: `A nucleus of ${name} has ${Z} protons and a radius of ${R} × 10⁻¹⁵ m. It splits into two equal halves that fly far apart, each with half the charge and half the volume. ${free ? "How much energy does the electric field release?" : "How much energy do the fields of the two halves hold together, once they're far apart?"} Treat them all as balls with the charge on the skin.`,
          right: { value, why: `Before the split, the field held ½ × 1.44 × ${Z}² / ${R} = ${num(U)} MeV. The two halves keep 63% of it, and 37% is released.` },
          wrong: [
            { value: U - value, why: free ? "That's what the fields of the two halves still hold. The question asks how much is released." : "That's how much is released. The question asks what the two halves still hold.", mistake: "stopped-early", work: [`${num(U)} × ${free ? "0.63" : "0.37"} = ${num(U - value)} MeV`] },
            { value: U, why: "That's the energy of the field before the split. The halves are charged too, and their fields hold a good part of it.", mistake: "one-of-two", work: [`½ × 1.44 × ${Z}² / ${R} = ${num(U)} MeV`] },
            { value: U / 2, why: "Halving the charge does leave half the energy. But the halves are also smaller than the whole nucleus, so their fields hold more than that.", mistake: "one-of-two", work: [`2 × (½)² = ½`, `${num(U)} / 2 = ${num(U / 2)} MeV`] },
          ],
          typed: { unit: "MeV", hint: "Half the volume doesn't mean half the radius. The radius is 0.794 of what it was, since 0.794³ is ½. For one proton's charge, q²/(4π ε₀) = 1.44 MeV × 10⁻¹⁵ m." },
          solution: [`Before the split, the charge is ${Z} times that of one proton, so the field holds ½ × 1.44 × ${Z}² / ${R} = ${num(U)} MeV.`, "Half the volume means 0.794 of the radius, because 0.794 × 0.794 × 0.794 = ½.", "Each half has half the charge, which gives a quarter when you square it, and the radius gives 1/0.794. So each holds 0.25 / 0.794 = 0.315 of the energy.", `The two halves together hold 0.63 of it, which is ${num(U * left)} MeV.`, ...(free ? [`Released: ${num(U)} − ${num(U * left)} = ${num(value)} MeV.`] : [])],
          sense: "A real split releases about 200 MeV. The nuclear force takes back part of the energy, because two halves have more surface than one ball. So the power of a reactor comes mostly from like charges pushing apart.",
          proof: () => { const before = charging(K, Z, R), after = 2 * charging(K, Z / 2, solve((x) => 2 * x ** 3 - R ** 3, 0, R)); return free ? before - after : after; },
        };
      }
      const R = r.pick([5, 8, 10, 12, 15, 20]), n = r.pick([2, 3, 4, 5]), most = (cm: number) => { const m = cm / 100, k = 9e9; return charging(k, (3e6 * m * m) / k, m); }, first = Number(most(R).toPrecision(2)), U = first * n ** 3;
      return {
        question: `Air breaks down and sparks fly when the field at the skin of a charged ball reaches 3 million volts per meter. Before that happens, a ball with a radius of ${R} cm can hold at most ${num(first)} J in its field. What's the most a ball with a radius of ${n * R} cm can hold?`,
        right: { value: U, why: `With the same field at the skin, the larger ball can carry ${n}² times the charge, which means ${n}⁴ times the energy. Its radius is ${n} times as large, which leaves ${n}³ = ${n ** 3}.` },
        wrong: [
          { value: first / n, why: `That's right for the same charge. But the larger ball can carry ${n * n} times as much before sparks fly.`, mistake: "one-of-two", work: [`${num(first)} / ${n} = ${num(first / n)} J`] },
          { value: first * n ** 4, why: `You're right that the charge can be ${n * n} times as large. But the radius is larger too, and it's on the bottom.`, mistake: "one-of-two", work: [`(${n}²)² = ${n ** 4}`, `${num(first)} × ${n ** 4} = ${num(first * n ** 4)} J`] },
          { value: first * n, why: "You let the energy grow in proportion to the size. But both the charge and the radius change here.", mistake: "grows-evenly", work: [`${num(first)} × ${n} = ${num(first * n)} J`] },
        ],
        typed: { unit: "J", hint: "The field at the skin goes as q/R². How much more charge can the larger ball carry with the same field? Then use the charge squared, over the radius." },
        solution: [`The field at the skin is q/(4π ε₀ R²). With the same field, a radius ${n} times as large allows ${n}² = ${n * n} times the charge.`, `The energy goes as q²/R, so the charge gives a factor of ${n * n}² = ${n ** 4}.`, `The radius gives a factor of 1/${n}. Together that's ${n ** 4} / ${n} = ${n ** 3}.`, `${num(first)} × ${n ** 3} = ${num(U)} J.`],
        sense: `Here larger does mean more, because the charge can grow too. Here's another way to see it: the field at the skin is just as strong, and there's ${n ** 3} times as much space.`,
        proof: () => (first * most(n * R)) / most(R),
      };
    },
  },
  {
    id: "field-mass", name: "How heavy a moving field is",
    spot: "A charge moves, and you're asked about the momentum of its field, the mass that goes with it, or how big a particle would be if all its mass were field.",
    teach: [
      "Hold a ping-pong ball under water and shake it back and forth. It weighs less than 3 grams, but to your hand it feels like about 20, because you have to get the water around it moving too. A charge is like that ball, and its field is like the water. The field isn't a liquid, but it has momentum, and that's all your hand notices.",
      "How much momentum? Stay at one distance from the ball, where E is equally strong in every direction, and walk around it. At the side, the magnetic field is at its strongest and all the momentum points forward, so call that 1. Straight ahead there's none. At 30° from the path, B is half as strong, and only half of the momentum points forward, so we get ¼. The direction comes in twice, as sin² θ, and averaged over all directions that's ⅔.",
      "Now add it all up. The sum of ε₀ E² over all space is 2 U, because U counts only half of it. So p = ⅔ × 2 U × v/c² = (4/3) (U/c²) v, and whatever multiplies v is the mass. With U = ½ K/R, that gives m c² = ⅔ K/R.",
    ],
    see: {
      demo: { plot: "fastmomentum" },
      guess: "A moving field has the momentum of a body with mass (4/3) U/c², at any speed, so the curve “Measured” works for it too. At 0.6 of the speed of light, how much more is it than m v? And at 0.87?",
      saw: "At 0.6 it's 0.75 instead of 0.60, a quarter more. At 0.87 it's 1.76, twice as much as m v. The field of a squeezed ball follows exactly this curve, and that comes from Maxwell's equations alone.",
    },
    plan: [
      "Ask what you're looking for: the momentum at one spot, the momentum of the whole field, or the mass.",
      "One spot: compare it with the side and use sin² θ, the distance out to the side over the whole distance, squared.",
      "Whole field: p = (4/3) (U/c²) v, and for a fast ball there's an extra factor 1/√(1 − v²/c²).",
      "Mass from the size: m c² = ⅔ K/R, with ⅔ and not ½.",
      "Compare with a mass you know, such as 0.511 MeV for the electron.",
    ],
    say: {
      ask: "You can't even touch a field. So how can it make a ball harder to push?",
      points: ["A moving charge has a magnetic field as well as an electric one", "Together the two fields have momentum", "To get the ball going, you have to build up this momentum too", "That takes an extra push, just as extra mass would"],
      model: "When the ball moves, its electric field moves along with it, and that makes a magnetic field. Together the two have momentum. So to get the ball going, I have to build up the momentum of the field as well as the ball's own. That takes a harder push than the ball alone would need, and to my hand it feels just as if the ball had more mass.",
    },
    step: "A mass made of field",
    before: { lesson: "field-energy", what: "why a field with both E and B has the momentum ε₀ E × B in each cubic meter" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.3)) {
          const U = r.pick([0.06, 0.12, 0.18, 0.24, 0.3, 0.36, 0.45, 0.6, 0.75, 0.9, 1.2, 1.5, 2.1, 2.4, 3.6]);
          return {
            question: `When a small charged ball is at rest, its field holds ${U} MeV. Now the ball starts moving slowly, and its field gets momentum. What mass do you find from this momentum? Give m c² in MeV.`,
            right: { value: (4 / 3) * U, why: `The momentum is (4/3) (U/c²) v, so m c² = (4/3) × ${U} = ${num((4 / 3) * U)} MeV.` },
            wrong: [
              { value: U, why: "That's the energy of the field alone. The momentum gives a third more, and that third is the energy of whatever holds the ball together.", mistake: "wrong-fraction", work: [`m c² = U = ${U} MeV`] },
              { value: (2 / 3) * U, why: "The ⅔ is the average over all directions. But the sum of ε₀ E² is 2 U, and ⅔ of 2 U is 4/3 U.", mistake: "wrong-fraction", work: [`⅔ × ${U} = ${num((2 / 3) * U)} MeV`] },
              { value: 0.75 * U, why: "The fraction is upside down. The momentum gives more than U, not less.", mistake: "upside-down", work: [`¾ × ${U} = ${num(0.75 * U)} MeV`] },
            ],
            typed: { unit: "MeV", hint: "The momentum of the field is ⅔ × 2 U × v/c². What multiplies the v?" },
            solution: ["The momentum in each cubic meter is ε₀ E² sin² θ × v/c². Averaged over all directions, sin² θ is ⅔.", "The sum of ε₀ E² over all space is 2 U. So p = ⅔ × 2 U × v/c² = (4/3) (U/c²) v.", `The mass is whatever multiplies v, so m c² = (4/3) × ${U} = ${num((4 / 3) * U)} MeV.`],
            sense: "That's a third more than the energy of the field. This odd third bothered physicists for years, until they counted whatever holds the ball together.",
            proof: () => 2 * U * area((t) => Math.sin(t) ** 3 / 2, 0, Math.PI),
          };
        }
        const [x, y, c] = r.pick(TRIPLES), cm = r.pick([1, 2, 3]), p = c * c * r.pick([1, 2, 4]) * (c < 6 ? r.pick([1, 3, 5]) : 1), value = (p * y * y) / (c * c);
        return {
          question: `A charged ball flies slowly along a straight line. You look at a spot ${x * cm} cm ahead of it and ${y * cm} cm out to the side. At the same distance straight out to the side, each cubic meter of the field has ${num(p)} units of forward momentum. How many units does it have at your spot?`,
          right: { value, why: `The spot is ${c * cm} cm from the ball, and sin θ = ${y}/${c}. That counts twice: ${num(p)} × ${y}² / ${c}² = ${num(value)}.` },
          wrong: [
            { value: (p * y) / c, why: `You counted the angle once. But it makes the magnetic field weaker, and it also tilts the momentum away from straight ahead.`, mistake: "one-of-two", work: [`${num(p)} × ${y} / ${c} = ${num((p * y) / c)}`] },
            { value: (p * x * x) / (c * c), why: `You put the distance along the path on top. But straight ahead of the ball there's no momentum at all. What counts is the distance out to the side.`, mistake: "wrong-way", work: [`${num(p)} × ${x}² / ${c}² = ${num((p * x * x) / (c * c))}`] },
            { value: p, why: "The distance is the same, and so is E. But the direction matters too: straight ahead there'd be nothing.", mistake: "one-of-two", work: [`Same distance, so ${num(p)}`] },
          ],
          typed: { unit: "units", hint: "The forward momentum goes as sin² θ. Here sin θ is the distance out to the side, divided by the whole distance." },
          solution: [`The distance is √(${x * cm}² + ${y * cm}²) = ${c * cm} cm, so sin θ = ${y * cm}/${c * cm} = ${num(y / c)}.`, "The magnetic field is only sin θ times as strong as at the side, and only a fraction sin θ of the momentum points forward.", `So we use it twice: ${num(p)} × ${y}² / ${c}² = ${num(value)} units.`],
          sense: `That's between 0, for straight ahead, and ${num(p)}, for straight out to the side.`,
          // With the arrows written out: B is v × E, and the momentum goes with E × B.
          proof: () => { const forward = (e: number[]) => cross(e, cross([1, 0, 0], e))[0]; return (p * forward([x / c, y / c, 0])) / forward([0, 0, 1]); },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [name, M] = r.pick(PARTICLES), R = (960 * K) / 1.44 / M;
          return {
            question: `Suppose all the mass of ${name} came from its electric field. It has as much charge as an electron, plus or minus, and m c² = ${M} MeV. What would its radius be, in units of 10⁻¹⁸ m? The formula is m c² = ⅔ × 1.44 MeV × 10⁻¹⁵ m / R.`,
            right: { value: R, why: `R = 0.96 / ${M} = ${num(R / 1000)} in units of 10⁻¹⁵ m, and that's ${num(R)} × 10⁻¹⁸ m.` },
            wrong: [
              { value: R / 1000, why: "That's in units of 10⁻¹⁵ m. In units of 10⁻¹⁸ m, the number is a thousand times larger.", mistake: "units-slip", work: [`0.96 / ${M} = ${num(R / 1000)}`] },
              { value: 0.75 * R, why: "You used ½, which goes with the energy of the field. The mass from the momentum has ⅔.", mistake: "wrong-fraction", work: [`½ × 1.44 / ${M} = ${num(0.72 / M)}, times 1,000`] },
              { value: 1.5 * R, why: "The ⅔ is missing.", mistake: "wrong-fraction", work: [`1.44 / ${M} = ${num(1.44 / M)}, times 1,000`] },
              { value: M / 0.96, why: "You flipped the formula. A heavier particle would have to be smaller.", mistake: "upside-down", work: [`${M} / 0.96 = ${num(M / 0.96)}`] },
            ],
            typed: { unit: "× 10⁻¹⁸ m", hint: "First solve for R in units of 10⁻¹⁵ m. Then switch to the smaller unit." },
            solution: ["Swap m c² and R in the formula: R = ⅔ × 1.44 × 10⁻¹⁵ m / (m c²).", "⅔ × 1.44 = 0.96.", `0.96 / ${M} = ${num(R / 1000)}, in units of 10⁻¹⁵ m.`, `Each of those units is a thousand of the smaller ones, so R = ${num(R)} × 10⁻¹⁸ m.`],
            sense: `For the electron, the same calculation gives 1,880 of these units. A heavier particle would have to be a smaller ball, and this one would be ${num(M / 0.511, 2)} times smaller.`,
            proof: () => 1000 / solve((x) => (4 / 3) * charging(K, 1, 1 / x) - M, 0, 1e5),
          };
        }
        if (kind === 1) {
          const [name, Z, R] = r.pick(NUCLEI), value = (0.96 * Z * Z) / R;
          return {
            question: `Treat the nucleus of ${name} as a ball with a radius of ${R} × 10⁻¹⁵ m and the charge of ${Z} protons on its skin. Now it starts moving slowly. What mass, as m c², do you find from the momentum of its electric field? For one proton's charge, q²/(4π ε₀) = 1.44 MeV × 10⁻¹⁵ m.`,
            right: { value, why: `⅔ × 1.44 × ${Z}² / ${R} = ${num(value)} MeV.` },
            wrong: [
              { value: 0.75 * value, why: "The ½ goes with the energy of the field at rest. For the mass from the momentum, it's ⅔.", mistake: "wrong-fraction", work: [`½ × 1.44 × ${Z}² / ${R} = ${num(0.75 * value)} MeV`] },
              { value: value / Z, why: `The charge has to be squared, because each of the ${Z} protons is pushed by all the others.`, mistake: "grows-evenly", work: [`⅔ × 1.44 × ${Z} / ${R} = ${num(value / Z)} MeV`] },
              { value: value / (Z * Z), why: `That's for the charge of one proton. Here there are ${Z}.`, mistake: "stopped-early", work: [`⅔ × 1.44 / ${R} = ${num(value / (Z * Z))} MeV`] },
            ],
            typed: { unit: "MeV", hint: `K goes as the square of the charge, so it's 1.44 × ${Z}². Which fraction goes with the mass from the momentum?` },
            solution: [`The charge is ${Z} times that of one proton, so K = 1.44 × ${Z}² = ${num(K * Z * Z)} MeV × 10⁻¹⁵ m.`, "The field moves along and has momentum. The mass that goes with it is m c² = ⅔ K/R.", `⅔ × ${num(K * Z * Z)} / ${R} = ${num(value)} MeV.`],
            sense: `The whole nucleus has a mass of about ${num({ helium: 3727, carbon: 11175, oxygen: 14895, aluminum: 25126, iron: 52090, silver: 99560, gold: 183430, lead: 193690 }[name], 6)} MeV, so the electric field is only a small part of it.`,
            proof: () => 2 * area((t) => Math.sin(t) ** 3 / 2, 0, Math.PI) * charging(K, Z, R),
          };
        }
        const U = r.pick([0.12, 0.15, 0.24, 0.3, 0.45, 0.6, 0.9]), v = r.pick([2, 3, 5, 10, 15, 20, 30]), p = ((4 / 3) * U * v) / C ** 2, tiny = 1e-18;
        return {
          question: `The dome of a Van de Graaff generator is charged, and its field holds ${U} J. It rides past you on a truck at ${v} m/s. How much momentum does the field have, in units of 10⁻¹⁸ kg·m/s? Use c = 3 × 10⁸ m/s.`,
          right: { value: p / tiny, why: `p = (4/3) (U/c²) v = 4/3 × ${U} × ${v} / (9 × 10¹⁶) = ${num(p)}.` },
          wrong: [
            { value: (0.75 * p) / tiny, why: "The factor 4/3 is missing. The momentum of the field alone is a third more than U v/c².", mistake: "wrong-fraction", work: [`${U} × ${v} / (9 × 10¹⁶) = ${num(0.75 * p)}`] },
            { value: (p * C) / tiny, why: "You divided by c only once. The mass that goes with an energy is U/c², with c squared.", mistake: "grows-evenly", work: [`4/3 × ${U} × ${v} / (3 × 10⁸) = ${num(p * C)}`] },
            { value: p / v / tiny, why: `That's the mass of the field, in units of 10⁻¹⁸ kilograms. The momentum is ${v} m/s times that.`, mistake: "stopped-early", work: [`4/3 × ${U} / (9 × 10¹⁶) = ${num(p / v)}`] },
          ],
          typed: { unit: "× 10⁻¹⁸ kg·m/s", hint: "First find the mass of the field, (4/3) U/c². Then multiply by the speed." },
          solution: [`The field has the mass (4/3) U/c² = 4/3 × ${U} / (9 × 10¹⁶) = ${num(p / v)} kg.`, "Momentum is mass times velocity.", `${num(p / v)} × ${v} = ${num(p)} kg·m/s.`],
          sense: "A mass of 10⁻¹⁸ kg is about that of a virus. On a truck, nobody would ever notice. For something as light as an electron, it's a different story.",
          proof: () => { let sum = 0; for (let i = 0; i < 2000; i++) { const x = -1 + (i + 0.5) / 1000; sum += (1 - x * x) / 2000; } return (sum * 2 * U * v) / C ** 2 / tiny; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [a, b, c] = r.pick(TRIPLES.filter((t) => t[2] !== 10)), U = r.pick([0.3, 0.6, 0.9, 1.2, 1.5, 3, 6]), p = ((4 / 3) * U * a) / b, beta = `${a}/${c}`;
        return {
          question: `At rest, the field of a small charged ball holds ${U} MeV. Now the ball flies at ${beta} of the speed of light, squeezed along its path the way relativity says. What is the momentum of its field, times c?`,
          right: { value: p, why: `Here 1/√(1 − v²/c²) = ${c}/${b}. So p c = 4/3 × ${U} × ${beta} × ${c}/${b} = ${num(p)} MeV.` },
          wrong: [
            { value: (p * b) / c, why: `That's the formula for a slow ball. At this speed the field is stronger and squeezed, which makes the momentum larger by another factor of ${c}/${b}.`, mistake: "one-of-two", work: [`4/3 × ${U} × ${beta} = ${num((p * b) / c)} MeV`] },
            { value: (p * c) / b, why: `You're right that both fields get stronger by ${c}/${b}. But the space they fill is squeezed by the same factor, and that cancels one of the two.`, mistake: "one-of-two", work: [`4/3 × ${U} × ${beta} × (${c}/${b})² = ${num((p * c) / b)} MeV`] },
            { value: 0.75 * p, why: "The factor 4/3 is missing. The momentum of the field alone is a third more than you'd expect from its energy.", mistake: "wrong-fraction", work: [`${U} × ${beta} × ${c}/${b} = ${num(0.75 * p)} MeV`] },
          ],
          typed: { unit: "MeV", hint: `The momentum is that of a body with mass (4/3) U/c². First find 1/√(1 − v²/c²), with v/c = ${beta}.` },
          solution: [`1 − v²/c² = 1 − ${a * a}/${c * c} = ${b * b}/${c * c}, so 1/√(1 − v²/c²) = ${c}/${b}. Call it γ.`, "The part of E across the path grows by γ, and so does B, which makes γ² in each cubic meter. But the space is squeezed to 1/γ of its volume, so one γ is left.", "Everything else is the same as for the slow ball, so p c = (4/3) U × (v/c) × γ.", `4/3 × ${U} × ${beta} × ${c}/${b} = 4/3 × ${U} × ${a}/${b} = ${num(p)} MeV.`],
          sense: `As the ball gets close to the speed of light, γ grows without limit, and so does the momentum. That's why the ball can never get there.`,
          proof: () => { const g = 1 / Math.sqrt(1 - (a / c) ** 2); return 2 * U * area((t) => (g * Math.sin(t)) * (g * (a / c) * Math.sin(t)) * (Math.sin(t) / 2), 0, Math.PI) / g; },
        };
      }
      if (kind === 1) {
        const lean = r.pick([10, 15, 20, 25, 30, 35, 40, 45, 50, 60]), h = Math.sin((lean * Math.PI) / 180), belt = 100 * (1.5 * h - 0.5 * h ** 3), caps = r.chance(0.35), value = caps ? 100 - belt : belt, H = num(h);
        return {
          question: `Divide all the space around a slow charged ball into a belt and two caps. The belt is every spot whose direction from the ball is within ${lean}° of straight sideways. The caps, ahead and behind, are the rest. What percentage of the field's forward momentum is in ${caps ? "the two caps together" : "the belt"}?`,
          right: { value, why: `The belt covers a fraction ${H} of all directions, and in it sin² θ averages 1 − ${H}²/3, compared with ⅔ for all of space. That gives ${num(belt, 4)}% for the belt${caps ? ` and ${num(value)}% for the caps` : ""}.` },
          wrong: [
            { value: caps ? 100 - 100 * h : 100 * h, why: `That's the fraction of all directions. But spots at the side have more momentum than those ahead and behind.`, mistake: "one-of-two", work: caps ? [`1 − sin ${lean}° = ${num(1 - h)}`] : [`sin ${lean}° = ${H}`] },
            { value: 100 - value, why: caps ? "That's the belt. The question asks for the caps." : "That's the two caps. The question asks for the belt.", mistake: "stopped-early", work: [`100 − ${num(value, 4)} = ${num(100 - value, 4)}`] },
            { value: caps ? 100 - lean / 0.9 : lean / 0.9, why: `You compared the angles. But near the path the circles around it are small, so far more of the space is out at the side.`, mistake: "grows-evenly", work: [`${lean} / 90 = ${num(lean / 90)}`, ...(caps ? [`1 − ${num(lean / 90)} = ${num(1 - lean / 90)}`] : [])] },
          ],
          typed: { unit: "%", hint: "Let x be the forward part of an arrow of length 1. Equal steps in x cover equal fractions of all directions, just like bands on a ball. What's the average of 1 − x² in the belt?" },
          solution: [`Take an arrow of length 1 from the ball toward the spot, and call its forward part x. The belt goes from x = −${H} to ${H}, since sin ${lean}° = ${H}.`, `On a ball, bands of equal height have equal areas, so the belt covers a fraction ${H} of all directions.`, `The momentum goes as sin² θ = 1 − x². From −${H} to ${H}, x² averages ${H}²/3 = ${num((h * h) / 3)}, so sin² θ averages ${num(1 - (h * h) / 3)}. Over all directions it's ⅔.`, `The belt's fraction is ${H} × ${num(1 - (h * h) / 3)} / ⅔ = ${num(belt / 100, 4)}, or ${num(belt, 4)}%.`, ...(caps ? [`The caps have the rest, 100 − ${num(belt, 4)} = ${num(value)}%.`] : [])],
          sense: "Most of the field's momentum is in a ring around the path, not in front of the ball.",
          proof: () => { const part = (from: number, to: number) => area((t) => Math.sin(t) ** 3, from, to), l = (lean * Math.PI) / 180, all = part(0, Math.PI), mid = part(Math.PI / 2 - l, Math.PI / 2 + l); return (100 * (caps ? all - mid : mid)) / all; },
        };
      }
      const [name, M] = r.pick([["an electron", 0.511], ...PARTICLES] as const), dense = r.chance(0.5), f = dense ? 26 / 35 : 3 / 5, F = dense ? "0.743" : "0.6", unit = name === "an electron" ? 1 : 1000, R = ((4 / 3) * f * K * unit) / M;
      return {
        question: `Suppose the charge of ${name} isn't on a skin but spread all through a ball, ${dense ? "dense in the middle and thinning out steadily to nothing at the edge" : "with the same density everywhere"}. Then there's field inside too, and the whole field holds U = ${F} K/R, with K = 1.44 MeV × 10⁻¹⁵ m. If the momentum of this field accounts for its whole mass, m c² = ${M} MeV, what is R, in units of ${unit === 1 ? "10⁻¹⁵" : "10⁻¹⁸"} m?`,
        right: { value: R, why: `The momentum always gives (4/3) U/c², so m c² = 4/3 × ${F} × 1.44 / R, and R = ${num(R)}.` },
        wrong: [
          { value: 0.75 * R, why: "You set m c² equal to U. But the mass from the momentum is 4/3 of that.", mistake: "wrong-fraction", work: [`${F} × 1.44 / ${M} = ${num((0.75 * R) / unit)}${unit === 1 ? "" : ", times 1,000"}`] },
          { value: (0.96 * unit) / M, why: "The ⅔ works for charge on the skin, where U is ½ K/R. Here the field holds more.", mistake: "wrong-fraction", work: [`⅔ × 1.44 / ${M} = ${num(0.96 / M)}${unit === 1 ? "" : ", times 1,000"}`] },
          { value: unit === 1 ? M / ((4 / 3) * f * K) : R / 1000, why: unit === 1 ? "You flipped the formula. More mass has to mean a smaller ball." : "That's in units of 10⁻¹⁵ m. The question asks for a unit a thousand times smaller.", mistake: unit === 1 ? "upside-down" : "units-slip" },
        ],
        typed: { unit: unit === 1 ? "× 10⁻¹⁵ m" : "× 10⁻¹⁸ m", hint: "Does the average of ⅔ over all directions depend on how strong E is at a given distance? First find m c² from U." },
        solution: ["The charge is still round, so at each distance E is equally strong in every direction, even inside.", "So at every distance sin² θ averages ⅔, and the momentum of the field is again (4/3) (U/c²) v.", `m c² = (4/3) U = 4/3 × ${F} × 1.44 / R = ${num((4 / 3) * f * K)} / R.`, `R = ${num((4 / 3) * f * K)} / ${M} = ${num(R / unit)}${unit === 1 ? "" : ` in units of 10⁻¹⁵ m, which is ${num(R)} × 10⁻¹⁸ m`}.`],
        sense: "How the charge is spread changes only the number in front. The size you get stays about the same.",
        proof: () => { const inside = (x: number) => (dense ? 4 * x ** 3 - 3 * x ** 4 : x ** 3), U = K * 0.5 * (area((x) => inside(x) ** 2 / (x * x), 0, 1) + 1), share = 2 * area((t) => Math.sin(t) ** 3 / 2, 0, Math.PI); return (share * U * unit) / M; },
      };
    },
  },
  {
    id: "the-glue", name: "What holds the ball together",
    spot: "The mass from the momentum is 4/3 of the mass from the energy. Or something that pushes or pulls is moving, and you're asked how much energy it carries.",
    teach: [
      "Squeeze a thick sponge and snap a rubber band around it. The sponge pushes out, the band pulls in, and nothing moves. But there's energy in both of them. A charged ball is like that package. Its field pulls the skin outward, and something else, which we'll call the glue, pulls it inward.",
      "How much energy is in the glue? Let the ball swell by 1 percent. The field's energy goes as 1/R, so it gives up 1 percent. The glue fills the ball, so its energy goes as R³ and takes up 3 percent. At the size where the ball stays put, those two amounts have to be equal, or it would keep swelling. So the glue has a third as much energy as the field: 3 parts field, 1 part glue, 4 altogether.",
      "And its momentum? Think of a bicycle. The tight part of the chain moves forward, yet your power goes backward through it to the rear wheel. Anything that pulls while it moves passes energy back, force times speed. The moving glue carries its own energy forward and passes exactly as much back: (w + P) v with P = −w. No flow means no momentum. So the field has all the momentum, and it's the right amount for all four parts of the energy.",
    ],
    plan: [
      "List everything that belongs to the ball: the field, and whatever holds it together.",
      "For the ball in the lesson: field U = ½ K/R, glue U/3, together 4/3 U.",
      "For another kind of glue, ask how its energy grows with R. At rest, swelling a tiny bit must cost nothing.",
      "For a flow of energy, use (w + P) v. If the thing pushes, P is plus, and if it pulls, P is minus.",
      "Check at the end: the total momentum must be the total energy times v/c².",
    ],
    say: {
      ask: "From its energy, the field has the mass U/c². From its momentum, it has a third more. Which one is right?",
      points: ["Both calculations are right for the field alone", "A ball can't be only field, because it would fly apart", "What holds it together has energy, a third of U, but no momentum", "For the whole ball, both ways give 4/3 U/c²"],
      model: "Both are right, but only for the field, and the field isn't the whole ball. A ball of charge would fly apart, so something has to hold it together. That something has energy too, a third of what the field has. When it moves, it passes back as much energy as it carries along, so it adds no momentum. If you count the whole ball, energy and momentum both give 4/3 of U/c².",
    },
    step: "How much energy is in the glue?",
    before: { lesson: "field-energy", what: "why every flow of energy has momentum, equal to the flow divided by c²" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.3)) {
          const [story, F, v, pull, to] = r.pick([
            ["You're pedaling. The tight upper part of the bicycle chain is pulled with {F} N and moves forward at {v} m/s", [100, 150, 200, 250, 300], [0.8, 1, 1.2, 1.5], true, "to the rear wheel"],
            ["A motorboat pulls a water skier with a rope. The rope is pulled with {F} N and moves forward at {v} m/s", [200, 250, 300, 400], [8, 10, 12, 15], true, "to the skier"],
            ["A tractor pulls a wagon with a chain. The chain is pulled with {F} N and moves forward at {v} m/s", [800, 1000, 1500, 2000], [2, 3, 4, 5], true, "to the wagon"],
            ["You push a loaded sled ahead of you with a stiff pole. The pole is squeezed with {F} N and moves forward at {v} m/s", [60, 80, 100, 120], [1, 1.2, 1.5, 2], false, "to the sled"],
            ["A locomotive pushes a train from the rear. A rod between two cars is squeezed with {F} N and moves forward at {v} m/s", [5000, 8000, 10000, 20000], [5, 10, 15, 20], false, "to the car in front"],
          ] as const);
          const f = r.pick(F), u = r.pick(v), say = (back: boolean, watts: number) => `${back ? "Backward" : "Forward"}, ${num(watts)} W`;
          return {
            question: `${story.replace("{F}", num(f)).replace("{v}", num(u))}. Which way does energy flow through it, and how much per second?`,
            right: { text: say(pull, f * u), value: say(pull, f * u), why: `It goes ${to}, ${pull ? "against" : "along with"} the motion: ${num(f)} × ${u} = ${num(f * u)} W.` },
            wrong: [
              { text: say(!pull, f * u), value: say(!pull, f * u), why: pull ? "The amount is right. But whatever pulls is in front, and the energy goes from there back to what's being pulled." : "The amount is right. But whatever pushes is behind, and the energy goes from there to what's in front.", mistake: "wrong-way" },
              { text: say(pull, f / u), value: say(pull, f / u), why: "The direction is right. But work per second is force times speed, so faster motion passes on more.", mistake: "upside-down", work: [`${num(f)} / ${u} = ${num(f / u)} W`] },
            ],
            solution: ["Ask who does the work and who gets it.", pull ? "The one in front pulls, and the thing behind gets pulled along. So energy comes in at the front and goes out at the rear." : "The one behind pushes, and the thing in front gets pushed along. So energy comes in at the rear and goes out at the front.", `Work per second is force times speed: ${num(f)} × ${u} = ${num(f * u)} W, ${pull ? "backward, against the motion" : "forward, along with the motion"}.`],
            sense: "Something that pushes passes energy forward, along the motion, and something that pulls passes it back. In the formula (w + P) v, that's the sign of P.",
            // Book-keeping at the two ends of the moving piece: force on it times its speed.
            proof: () => { const front = pull ? f : -f, rear = -front, comesInAtFront = front * u > rear * u; return say(comesInAtFront, Math.abs(front * u)); },
          };
        }
        const g = r.pick([0.02, 0.03, 0.05, 0.08, 0.1, 0.12, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1.2, 1.5]), all = { field: 3 * g, glue: g, whole: 4 * g };
        const [given, asked] = r.pick([["field", "glue"], ["field", "whole"], ["whole", "field"], ["whole", "glue"], ["glue", "whole"]] as const), G = all[given], value = all[asked];
        const names = { field: "in the field", glue: "in the glue", whole: "in the whole ball" }, how = { field: "The field is three of the four parts.", glue: "The glue is one part, and the field is three.", whole: "Field and glue together make four parts." };
        const wrong = {
          "field glue": [[4 * g, "That's field and glue together. The question asks for the glue alone.", "stopped-early", `${num(G)} × 4/3`], [G, "The glue pulls just as hard as the field on each square meter of skin. But that doesn't make its energy as large.", "wrong-fraction", "As much as in the field"], [2 * g, "The ⅔ comes from averaging over all directions. The glue has a third.", "wrong-fraction", `${num(G)} × ⅔`]],
          "field whole": [[G, "That's the field alone. A ball made only of field would fly apart.", "field-is-all", "The field is all there is"], [g, "That's the glue. Add it to the field.", "stopped-early", `${num(G)} / 3`], [6 * g, "You gave the glue as much as the field has. It has only a third of that.", "wrong-fraction", `2 × ${num(G)}`]],
          "whole field": [[G, "The whole ball has more than the field. The glue is part of it too.", "field-is-all", "The field is all there is"], [(2 / 3) * G, "The glue is a third of the field, not a third of the whole ball.", "wrong-fraction", `${num(G)} × ⅔`], [g, "That's the glue. The rest is the field.", "stopped-early", `${num(G)} / 4`]],
          "whole glue": [[G / 3, "The glue is a third of the field, not a third of the whole. It's one part out of four.", "wrong-fraction", `${num(G)} / 3`], [3 * g, "That's the field. The glue is the rest.", "stopped-early", `${num(G)} × ¾`]],
          "glue whole": [[3 * g, "That's the field alone. The glue is part of the whole ball too.", "stopped-early", `3 × ${num(G)}`], [(4 / 3) * g, "The 4/3 takes you from the field to the whole ball. Here you're starting from the glue.", "wrong-fraction", `${num(G)} × 4/3`]],
        }[`${given} ${asked}` as "field glue"] as [number, string, string, string][];
        return {
          question: `A charged ball is held together by a glue that fills it evenly and pulls its skin inward just as hard as the field pulls outward. ${{ field: "The field holds", glue: "The glue holds", whole: "The whole ball, field and glue together, holds" }[given]} ${num(G)} MeV. How much is ${names[asked]}?`,
          right: { value, why: `${how[asked]} So it's ${num(value)} MeV.` },
          wrong: wrong.map(([v, why, mistake, line]) => ({ value: v, why, mistake, work: [`${line}${/\d|⅔|¾/.test(line) ? ` = ${num(v)}` : `: ${num(v)}`} MeV`] })),
          typed: { unit: "MeV", hint: "The glue has a third as much energy as the field. Think in parts: how many does each one have?" },
          solution: ["The energy of the field goes as 1/R, and the energy of the glue as R³. At rest, a tiny swelling must cost nothing, and that makes the glue a third of the field.", "In parts, that's field 3, glue 1, together 4.", `Here ${given === "whole" ? "4 parts are" : given === "field" ? "3 parts are" : "1 part is"} ${num(G)} MeV, so ${given === "glue" ? "" : `1 part is ${num(g)} MeV, and `}${asked === "glue" ? "that's the glue" : `${asked === "field" ? 3 : 4} parts are ${num(value)} MeV`}.`],
          sense: "Those 4 parts are exactly what the momentum of the field gives, 4/3 of the field.",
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
            question: `In a thought experiment, a long bar of some material holds ${w} J in each cubic meter. It ${pull ? `is stretched and pulls with ${P} N` : `is squeezed and pushes with ${P} N`} on each square meter of its cross section. The bar moves lengthwise at ${v} m/s. How much energy flows forward through each square meter per second?`,
            right: { value, why: `The flow is (w + P) v, and P is ${pull ? "minus here, because the bar pulls" : "plus here, because the bar pushes"}: (${w} ${pull ? "−" : "+"} ${P}) × ${v} = ${num(value)} W.` },
            wrong: [
              { value: w * v, why: `That's the energy the material carries with it. It also passes some ${pull ? "back" : "forward"} as it moves, because it ${pull ? "pulls" : "pushes"}.`, mistake: "one-of-two", work: [`${w} × ${v} = ${num(w * v)} W`] },
              { value: (w + (pull ? P : -P)) * v, why: pull ? "A bar that pulls passes energy back, against its motion, so you have to subtract that." : "A bar that pushes passes energy forward, along its motion, so you have to add that.", mistake: "wrong-way", work: [`(${w} ${pull ? "+" : "−"} ${P}) × ${v} = ${num((w + (pull ? P : -P)) * v)} W`] },
              { value: P * v, why: `That's only what the ${pull ? "pull" : "push"} does. The material also carries its own ${w} J in each cubic meter.`, mistake: "one-of-two", work: [`${P} × ${v} = ${num(P * v)} W`] },
            ],
            typed: { unit: "W", hint: "There are two flows: the energy the material carries with it, and force times speed at the cut." },
            solution: [`In one second, ${v} m of the bar passes through any cut across it. For each square meter that's ${v} cubic meters with ${w} J each, so ${num(w * v)} J goes forward.`, pull ? `At the cut, the front part pulls the rear part along. Force times speed is ${P} × ${v}, so ${num(P * v)} J goes backward.` : `At the cut, the rear part pushes the front part along. Force times speed is ${P} × ${v}, so ${num(P * v)} J goes forward as well.`, `Together that's ${num(w * v)} ${pull ? "−" : "+"} ${num(P * v)} = ${num(value)} J per second, or ${num(value)} W.`],
            sense: `With a pull as large as the ${w} J, nothing would be left. That's how it is for the electron's glue.`,
            // Count the bar in slices as it passes, and add the work at the cut bit by bit.
            proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += (w * v) / 1000 + ((pull ? -P : P) * v) / 1000; return sum; },
          };
        }
        if (kind === 1) {
          const bar = r.pick([80, 100, 120, 150, 160, 200, 250]), cm2 = r.pick([0.5, 0.8, 1, 1.5, 2]), v = r.pick([2, 3, 4, 5]), W = bar * 1e5 * cm2 * 1e-4 * v, machine = r.pick(["an excavator", "a tractor", "a garbage truck", "a crane"]);
          return {
            question: `In the hose of ${machine}, oil under a pressure of ${bar / 10} million N/m² moves at ${v} m/s. The opening of the hose is ${cm2} cm². How much power does the oil pass on just by pushing on the oil in front of it?`,
            right: { value: W / 1000, why: `The push is ${bar / 10} × 10⁶ × ${cm2} × 10⁻⁴ = ${num(bar * 10 * cm2)} N. Times ${v} m/s, that's ${num(W)} W.` },
            wrong: [
              { value: (bar * 10 * cm2) / 1000, why: "That's the force of the push, in thousands of newtons. Power is force times speed.", mistake: "stopped-early", work: [`${bar / 10} × 10⁶ × ${cm2} × 10⁻⁴ = ${num(bar * 10 * cm2)} N`] },
              { value: W / 10, why: "A square meter is 10,000 square centimeters, not 100.", mistake: "units-slip", work: [`${bar / 10} × 10⁶ × ${cm2} × 10⁻² × ${v} = ${num(W * 100)} W`] },
              { value: (bar * 10 * cm2) / v / 1000, why: "You divided by the speed. But faster oil passes on more each second.", mistake: "upside-down", work: [`${num(bar * 10 * cm2)} / ${v} = ${num((bar * 10 * cm2) / v)} W`] },
            ],
            typed: { unit: "kW", hint: "First find the force, pressure times area, with the area in square meters. Then it's force times speed." },
            solution: [`The area is ${cm2} cm² = ${cm2} × 10⁻⁴ m².`, `The oil behind pushes the oil in front with ${bar / 10} × 10⁶ × ${cm2} × 10⁻⁴ = ${num(bar * 10 * cm2)} N.`, `Power is force times speed, so ${num(bar * 10 * cm2)} × ${v} = ${num(W)} W, or ${num(W / 1000)} kW.`],
            sense: "This is the second flow, P v, and you can see it at any construction site. A thin hose moves a steel arm, and nearly all the energy comes from the push, not from what the oil carries with it.",
            // Energy instead of force: pressure times the volume that arrives in one second.
            proof: () => { const litersPerSecond = cm2 * 1e-4 * v * 1000; return (bar * 100 * litersPerSecond) / 1000; },
          };
        }
        const R = r.pick([0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.4, 3]), whole = r.chance(0.5), q = r.pick([1, 1, 2]), k2 = q * q, field = (0.72 * k2) / R, value = whole ? (4 / 3) * field : field / 3;
        return {
          question: `A tiny ball has the charge of ${q === 1 ? "one electron" : "two electrons"} on its skin and a radius of ${R} × 10⁻¹⁵ m. A glue that fills it evenly holds it together. How much energy is ${whole ? "in the whole ball, field and glue together" : "in the glue"}? For the charge of one electron, q²/(4π ε₀) = 1.44 MeV × 10⁻¹⁵ m.`,
          right: { value, why: `The field holds ½ × ${num(1.44 * k2)} / ${R} = ${num(field)} MeV, and ${whole ? "the whole ball holds 4/3" : "the glue holds a third"} of that.` },
          wrong: [
            { value: field, why: `That's the energy in the field. ${whole ? "You still have to add the glue." : "The glue has a third of it."}`, mistake: whole ? "field-is-all" : "stopped-early", work: [`½ × ${num(1.44 * k2)} / ${R} = ${num(field)} MeV`] },
            { value: 2 * value, why: "The ½ in the energy of the field is missing.", mistake: "wrong-fraction", work: [`${num(1.44 * k2)} / ${R} = ${num(2 * field)} MeV`, `${whole ? "4/3" : "⅓"} × ${num(2 * field)} = ${num(2 * value)} MeV`] },
            { value: whole ? field / 3 : (4 / 3) * field, why: whole ? "That's the glue alone." : "That's field and glue together.", mistake: "stopped-early" },
            ...(q === 2 ? [{ value: value / 2, why: "The charge has to be squared, so two electrons make four times the energy.", mistake: "grows-evenly", work: [`½ × 2.88 / ${R} = ${num(field / 2)} MeV`] }] : []),
          ],
          typed: { unit: "MeV", hint: "First find the energy of the field, U = ½ K/R. How does the glue compare with it?" },
          solution: [q === 1 ? "The charge of one electron gives K = 1.44 MeV × 10⁻¹⁵ m." : "Twice the charge gives four times the K, so K = 4 × 1.44 = 5.76 MeV × 10⁻¹⁵ m.", `The field holds U = ½ × ${num(1.44 * k2)} / ${R} = ${num(field)} MeV.`, `The glue holds a third of that, ${num(field / 3)} MeV.`, ...(whole ? [`Together: ${num(field)} + ${num(field / 3)} = ${num(value)} MeV.`] : [])],
          sense: whole ? "You get the same number from the momentum of the field, ⅔ K/R. So energy and momentum agree." : "Without the glue, the ball would blow apart. Its energy is the smaller part, but you can't leave it out.",
          proof: () => { const u = charging(K, q, R), g = solve((x) => slope((s) => u / s + x * s ** 3, 1), 0, 100); return whole ? u + g : g; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [a, b, c] = r.pick(TRIPLES.filter((t) => t[1] / t[2] < 0.93 && t[2] !== 10)), U = r.pick([3, 6, 9, 12, 15, 30]), total = ((4 / 3) * U * c) / b, glue = ((U / 3) * b) / c, value = total - glue;
        return {
          question: `A charged ball at rest has ${U} units of energy in its field and ${U / 3} in the glue that fills it. Now it flies at ${a}/${c} of the speed of light, squeezed along its path. The glue still has the same energy in each cubic meter. How much energy does the field hold now?`,
          right: { value, why: `The whole ball has ${num((4 / 3) * U)} × ${c}/${b} = ${num(total)}. The squeezed glue has ${U / 3} × ${b}/${c} = ${num(glue)}. The field has the rest.` },
          wrong: [
            { value: (U * c) / b, why: "This formula works for a whole body that holds itself together. The field alone is only part of the ball.", mistake: "field-is-all", work: [`${U} × ${c}/${b} = ${num((U * c) / b)}`] },
            { value: total, why: "That's the whole moving ball, glue included. You still have to subtract the glue.", mistake: "stopped-early", work: [`${num((4 / 3) * U)} × ${c}/${b} = ${num(total)}`] },
            { value: ((U * b) / c) * (1 / 3 + (2 / 3) * (c / b) ** 2), why: "That's the electric part alone. A moving field has a magnetic part too, and it also holds energy.", mistake: "one-of-two", work: [`Electric part: ${U} × ${b}/${c} × (⅓ + ⅔ × ${c * c}/${b * b}) = ${num(((U * b) / c) * (1 / 3 + (2 / 3) * (c / b) ** 2))}`] },
          ],
          typed: { unit: "units", hint: `The whole ball is an ordinary body, so its energy grows by 1/√(1 − v²/c²) = ${c}/${b}. What happens to the volume of the glue?` },
          solution: [`Here γ = 1/√(1 − v²/c²) = ${c}/${b}.`, `The whole ball holds itself together, so it obeys the formula for any body: (${U} + ${U / 3}) × ${c}/${b} = ${num(total)}.`, `The glue has the same energy in each cubic meter as before, but the ball has only ${b}/${c} of its volume, so ${U / 3} × ${b}/${c} = ${num(glue)}.`, `The field has what's left: ${num(total)} − ${num(glue)} = ${num(value)}.`],
          sense: `The field alone has more than ${U} × ${c}/${b} = ${num((U * c) / b)}, and the glue has less than ${U / 3} × ${c}/${b} = ${num(((U / 3) * c) / b)}. Only the two together obey the formula for a whole body.`,
          // Straight from the field: the part along stays, the part across grows by γ and brings its B.
          proof: () => { const v = a / c, g = 1 / Math.sqrt(1 - v * v); return (U / g) * area((x) => (x * x + g * g * (1 + v * v) * (1 - x * x)) / 2, -1, 1); },
        };
      }
      if (kind === 1) {
        const L = 3 * r.pick([2, 3, 4, 5, 6, 8, 10, 12]), W = r.pick([20, 30, 40, 50, 60, 80]), side = r.pick([1, 2, 3]);
        if (W < L) return null;
        return {
          question: `A box with mirrors inside is full of light. The light holds ${L} units of energy, and its pressure on the walls is a third of its energy per cubic meter. The walls hold ${W} units. The box moves slowly at v, so its total momentum must be ${L + W} v/c². How much of that is in the walls, in units of v/c²?`,
          right: { value: W - L / 3, why: `The light alone has (w + P) v/c², which adds up to ${L} + ${L / 3} = ${num((4 / 3) * L)}. That leaves ${L + W} − ${num((4 / 3) * L)} = ${num(W - L / 3)} for the walls.` },
          wrong: [
            { value: W, why: "That would be right if the walls weren't under any strain. But the light stretches them, and a wall that pulls passes energy back as it moves.", mistake: "one-of-two", work: [`${L + W} − ${L} = ${W}`] },
            { value: W + L / 3, why: "The walls pull, they don't push. So you have to subtract the third from them.", mistake: "wrong-way", work: [`${W} + ${L / 3} = ${num(W + L / 3)}`] },
            { value: (4 / 3) * L, why: "That's the momentum of the light. The question asks for the walls.", mistake: "stopped-early", work: [`${L} × 4/3 = ${num((4 / 3) * L)}`] },
          ],
          typed: { unit: "v/c²", hint: "First find the momentum of the light. It carries its energy along, and it also pushes." },
          solution: [`Light with w joules in each cubic meter pushes with P = w/3. When it moves along with the box, its energy flow is (w + w/3) v.`, `So the light has the momentum 4/3 × ${L} = ${num((4 / 3) * L)}, in units of v/c².`, `The whole box holds itself together, so its momentum goes with its total energy, ${L} + ${W} = ${L + W}.`, `The walls have the rest: ${L + W} − ${num((4 / 3) * L)} = ${num(W - L / 3)}.`],
          sense: "This is the electron's puzzle again, with light in a box. What pushes out has a third too much momentum, and what holds it in has exactly that much too little.",
          // Look at a cube: the four walls along the motion carry the push on its front, and hand that much energy back.
          proof: () => { const pressure = L / 3 / side ** 3, pull = pressure * side ** 2; return W - pull * side; },
        };
      }
      const [what, n, how, sense] = r.pick([
        ["by a thin skin, like a soap film, that has the same energy in each square meter no matter how far it's stretched", 2, "the area of the skin, or R²", "In 1962, Paul Dirac tried an electron with a skin like a soap film. He hoped its first wobble would turn out to be the muon, but the mass came out four times too small."],
        ["by rubber threads from the center to the skin, whose energy grows as the square of the radius", 2, "the square of the radius", "Threads or a skin, it makes no difference here. Only the power of R decides how much energy it takes to balance the field."],
        ["by threads from the center to the skin that always pull equally hard, so their energy grows in proportion to the radius", 1, "the radius itself", "With a different glue you need a different amount of energy. But the momentum always fits the total energy, once you count everything."],
        ["by a glue that fills it, with the same energy in each cubic meter", 3, "the volume, or R³", "This is the glue from the lesson. A skin or threads would need a different amount of energy, but with any of them, energy and momentum agree in the end."],
      ] as const), U = 6 * r.pick([1, 2, 3, 4, 5, 6, 8, 10]), whole = r.chance(0.5), g = U / n, value = whole ? U + g : g;
      return {
        question: `Suppose a charged ball is held together ${what}. Its field holds ${U} units of energy. The ball has settled at the size where the field and whatever holds it are in balance. How much energy is ${whole ? "there altogether" : "in what holds it together"}?`,
        right: { value, why: `If the ball swells by 1 percent, the field gives up 1 percent of ${U}, and what holds it takes up ${n} percent of its own energy. For those to match, it must have ${n === 1 ? `just as much, ${num(g)}` : `${U} / ${n} = ${num(g)}`}${whole ? `, and together it's ${num(value)}` : ""}.` },
        wrong: [
          { value: whole ? U + U / (n === 3 ? 2 : 3) : U / (n === 3 ? 2 : 3), why: n === 3 ? "A half would be right for a skin, whose energy goes as the area. But this glue fills the ball." : `A third is for a glue that fills the ball, with an energy that goes as R³. Here it goes as ${n === 1 ? "R" : "R²"}.`, mistake: "wrong-fraction", work: [`${U} / ${n === 3 ? 2 : 3} = ${num(U / (n === 3 ? 2 : 3))}`, ...(whole ? [`${U} + ${num(U / (n === 3 ? 2 : 3))} = ${num(U + U / (n === 3 ? 2 : 3))}`] : [])] },
          { value: whole ? U + U * n : U * n, why: "You flipped it. If the energy grows quickly with the size, it takes less of it to keep the balance.", mistake: "upside-down", work: [`${U} × ${n} = ${num(U * n)}`, ...(whole ? [`${U} + ${num(U * n)} = ${num(U + U * n)}`] : [])] },
          { value: whole ? U : U + g, why: whole ? "That's the field alone. What holds it together has energy too." : "That's everything together. The question asks only for what holds the ball.", mistake: whole ? "field-is-all" : "stopped-early" },
          { value: whole ? g : U, why: whole ? "That's only what holds the ball together. You still have to add the field." : "Equal pulls on the skin don't mean equal energies. It depends on how each one changes with the size.", mistake: whole ? "stopped-early" : "wrong-fraction" },
        ],
        typed: { unit: "units", hint: "Let the ball swell by 1 percent. The field's energy goes as 1/R, so how much does it give up? And what takes that up?" },
        solution: ["At the size where the ball stays put, a tiny swelling must cost nothing. Otherwise the ball would keep changing.", `The field's energy goes as 1/R, so swelling by 1 percent makes it give up 1 percent of ${U}.`, `The energy of what holds the ball goes as ${how}, so it takes up ${n} percent of itself.`, `Those two amounts are equal, so it has ${n === 1 ? `the same ${U}` : `${U} / ${n} = ${num(g)}`} units.`, ...(whole ? [`Altogether that's ${U} + ${num(g)} = ${num(value)}.`] : [])],
        sense,
        proof: () => { const found = solve((x) => slope((s) => U / s + x * s ** n, 1), 0, 1000); return whole ? U + found : found; },
      };
    },
  },
  {
    id: "self-push", name: "Old news inside the ball",
    spot: "A charged ball speeds up, slows down or coasts, and you're asked how hard it pushes on itself, which way, and for how long.",
    teach: [
      "Look for a jet plane by its sound, and you'll look at a place it has already left. In a charged ball, every part feels all the others that way, because the news of a push travels only as fast as light.",
      "Here's a surprise, though. When the ball coasts, the news is just as old, and yet there's no push. Why? News from a moving charge says where it was and also how fast it was going, and the law of its field works forward from there. If the velocity has stayed the same, that prediction is right, and each part feels the others exactly where they are now. It goes wrong only if the velocity has changed since the news set out.",
      "So only the change counts. Add up all the parts, and it comes down to two numbers: the velocity a moment ago minus the velocity now. The moment is 2R/c, the time light needs to cross the ball. If it was 3 m/s and now it's 5, you get 3 − 5 = −2, a push backward. If it was 5 and now it's 3, you get +2, a push forward. If both are 5, you get nothing. The ball resists any change in its motion, and that's exactly what a mass does.",
    ],
    see: {
      demo: { plot: "kick" },
      guess: "Think of two parts of a huge charged ball, 3 m apart. Around time 2, one of them gets jerked aside and stopped again, so it speeds up and then slows down. When will the other one feel that? Will it be pushed the way the first part speeds up, or the opposite way? And what will it feel long afterward?",
      saw: "Light needs 10 billionths of a second to go 3 m, so the news arrives around time 12. It's the same curve, only upside down and a third as large. While the first part was speeding up one way, the push that arrives points the other way. After that there's nothing more: no change, no push. (The graph shows only the part of the field that comes from the acceleration.)",
    },
    plan: [
      "Find out how old the news from the far side is: 2R/c.",
      "Write down two velocities: the one now, and the one that long ago.",
      "Take “ago minus now.” In that order, the sign comes out right.",
      "Multiply by the strength of the ball, K/(3 R² c).",
      "Check: speeding up must give a push backward, and coasting must give none.",
    ],
    say: {
      ask: "A charged ball has no engine and nothing touches it. How can it hold itself back when you speed it up?",
      points: ["Its parts push on each other", "The pushes arrive late, because news travels at the speed of light", "If the velocity has changed in the meantime, the pushes don't cancel anymore", "What's left points against the change"],
      model: "All its parts repel each other. As long as the ball is at rest or coasting, those pushes cancel. But each push is based on news that's a little old. When I speed the ball up, the news is out of date, because it comes from a slower ball. Then the pushes don't cancel, and what's left points backward. So the ball resists the change, even though the resistance comes only from its own parts.",
    },
    step: "The sum of all the pushes",
    before: { lesson: "moving-charges", what: "why you feel a charge from where it was, and how the law of its field works forward from there" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.35)) {
          const R = r.pick([3, 4.5, 6, 7.5, 9, 12, 15, 18, 30, 45, 60, 75, 90, 150]), T = (2 * R) / 30, back = r.chance(0.35);
          if (back) return {
            question: `In a hollow charged ball, news from the far side is ${num(T)} billionths of a second old when it arrives. What is the radius of the ball? Light goes 30 cm in a billionth of a second.`,
            right: { value: R, why: `In ${num(T)} billionths of a second, light goes ${num(2 * R)} cm. That's all the way across, so the radius is ${R} cm.` },
            wrong: [
              { value: 2 * R, why: "That's the distance all the way across the ball. The radius is half of it.", mistake: "stopped-early", work: [`${num(T)} × 30 = ${num(2 * R)} cm`] },
              { value: 4 * R, why: "The news crosses the ball once. You doubled where you should have halved.", mistake: "upside-down", work: [`${num(T)} × 30 × 2 = ${num(4 * R)} cm`] },
            ],
            typed: { unit: "cm", hint: "How far does light get in this time? That's the distance from one side to the other." },
            solution: [`In this time, light goes ${num(T)} × 30 = ${num(2 * R)} cm.`, `That's all the way across, or twice the radius. So R = ${R} cm.`],
            sense: "If an electron were a ball of 10⁻¹⁵ m, its news would be less than 10⁻²³ seconds old.",
            proof: () => solve((x) => (2 * x) / 30 - T, 0, 1000),
          };
          return {
            question: `A hollow charged ball has a radius of ${R} cm. When its near side feels the far side, how old is the news, in billionths of a second? Light goes 30 cm in a billionth of a second.`,
            right: { value: T, why: `The distance across is ${num(2 * R)} cm, and ${num(2 * R)} / 30 = ${num(T)}.` },
            wrong: [
              { value: T / 2, why: "That's the time to the center. From side to side is two radii.", mistake: "one-of-two", work: [`${R} / 30 = ${num(T / 2)}`] },
              { value: 30 / (2 * R), why: "You divided the wrong way around. A larger ball has to have older news.", mistake: "upside-down", work: [`30 / ${num(2 * R)} = ${num(30 / (2 * R))}`] },
              { value: T / 100, why: "You put the radius in as meters. But the 30 is in centimeters.", mistake: "units-slip", work: [`2 × ${num(R / 100)} / 30 = ${num(T / 100)}`] },
            ],
            typed: { unit: "billionths of a second", hint: "How far is it from one side of the ball to the other?" },
            solution: [`From side to side it's 2 × ${R} = ${num(2 * R)} cm.`, `Light goes 30 cm in a billionth of a second, so this takes ${num(2 * R)} / 30 = ${num(T)} billionths.`],
            sense: "Parts that are closer together get fresher news. This is the oldest news in the ball.",
            proof: () => { let t = 0; for (let x = 0; x < 2 * R - 1e-9; x += R / 500) t += R / 500 / 30; return t; },
          };
        }
        const S = r.pick([2, 3, 4, 5, 6, 8]), ago = r.int(0, 12), now = r.int(1, 12), value = S * (ago - now);
        if (ago === now) return null;
        return {
          question: `A charged ball pushes on itself with ${S} nN for each m/s of difference between its velocity now and its velocity a time 2R/c ago. Back then it was moving ${ago === 0 ? "not at all" : `at ${ago} m/s`}, and now it's moving at ${now} m/s in the same direction. How large is its push on itself, if forward is plus?`.replace("Back then it was moving not at all, and now it's moving at", "Back then it was at rest, and now it's moving at").replace(" in the same direction. How", ago === 0 ? ". How" : " in the same direction. How"),
          right: { value, why: `Ago minus now is ${ago} − ${now} = ${num(ago - now)} m/s. Times ${S}, that's ${num(value)} nN.` },
          wrong: [
            { value: -value, why: `The ball has gotten ${now > ago ? "faster, so it holds itself back" : "slower, so it pushes itself forward"}. Take the velocity a moment ago minus the velocity now, in that order.`, mistake: "wrong-way", work: [`${now} − ${ago} = ${num(now - ago)}`, `${S} × ${num(now - ago).startsWith("−") ? `(${num(now - ago)})` : num(now - ago)} = ${num(-value)} nN`] },
            { value: -S * now, why: "You let the ball be held back by its velocity. If that were true, nothing charged could ever coast.", mistake: "motion-is-braked", work: [`−${S} × ${now} = ${num(-S * now)} nN`] },
            { value: ago - now, why: "That's the difference between the velocities. Each m/s of it makes a push.", mistake: "stopped-early", work: [`${ago} − ${now} = ${num(ago - now)}`] },
            { value: -S * (ago + now), why: "You added the two velocities. Only their difference makes a push.", mistake: "motion-is-braked", work: [`−${S} × (${ago} + ${now}) = ${num(-S * (ago + now))} nN`] },
          ],
          typed: { unit: "nN", hint: "push = strength × (velocity a moment ago − velocity now). Watch the sign." },
          solution: [`The push depends on “ago minus now”: ${ago} − ${now} = ${num(ago - now)} m/s.`, `Each m/s makes ${S} nN: ${S} × ${ago - now < 0 ? `(${num(ago - now)})` : ago - now} = ${num(value)} nN.`],
          sense: now > ago ? "The ball is speeding up, and the push points backward, as it should." : "The ball is slowing down, and the push points forward. It resists the change.",
          proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum -= (S * (now - ago)) / 1000; return sum; },
        };
      }
      if (level === 2) {
        const T = r.pick([4, 5, 6, 8, 10, 12, 20]), a = r.pick([2, 3, 4, 5]), end = r.int(3, 30), t = r.int(1, 45), S = r.pick([2, 3, 4, 5]), brakes = r.chance(0.4), start = brakes ? a * end + r.pick([0, 10, 20, 50]) : 0;
        const v = (x: number) => start + (brakes ? -a : a) * Math.min(end, Math.max(0, x)), ago = v(t - T), now = v(t), over = Math.abs(now - ago), value = S * over, high = Math.max(now, ago), low = Math.min(now, ago), after = t > end, rest = v(end) === 0;
        if (over === 0 || t === end || t === T || t === end + T) return null;
        const speed = (x: number) => (x === 0 ? "at rest" : `at ${x} m/s`), sum = (time: number) => `${brakes ? `${start} − ` : ""}${a} × ${time} = ${v(time)} m/s`;
        return {
          question: `A hollow charged ball has a radius of ${num(T * 0.15)} m, so light needs ${T} ns to cross it. In a thought experiment, it ${brakes ? `coasts at ${start} m/s` : "is at rest"} until time 0. Then it ${brakes ? "loses" : "gains"} ${a} m/s every nanosecond until time ${end} ns, and after that ${rest ? "it's at rest" : "it coasts"}. It pushes on itself with ${S} nN for each m/s of difference between its velocity now and its velocity ${T} ns ago. How hard does it ${brakes ? "push itself forward" : "hold itself back"} at time ${t} ns?`,
          right: { value, why: `Now it's ${speed(now)}, and ${T} ns ago it was ${speed(ago)}. The difference of ${over} m/s makes ${value} nN.` },
          wrong: [
            { value: S * a * T, why: after ? `That's the push in the middle of a long ${brakes ? "slowdown" : "kick"}. By now, some of the news comes from after it ended.` : `That would be right if its velocity had been changing for the whole ${T} ns. Look at what it was doing ${T} ns ago.`, mistake: "news-is-fresh", work: [`${a} × ${T} = ${a * T} m/s`, `${S} × ${a * T} = ${S * a * T} nN`] },
            { value: S * now, why: `You used the whole velocity it has now. But ${T} ns ago it was ${speed(ago)}, and only the difference counts.`, mistake: "motion-is-braked", work: [`${S} × ${now} = ${S * now} nN`] },
            { value: 0, why: `You're right that its velocity isn't changing now. But old news keeps arriving until ${T} ns after the end.`, mistake: "news-is-fresh", work: ["No change now, so there's no push"] },
            { value: over, why: "That's the difference between the velocities, in m/s. Each m/s makes a push.", mistake: "stopped-early", work: [`${high} − ${low} = ${over}`] },
          ].filter((w) => w.value !== 0 || (after && w.mistake === "news-is-fresh")),
          typed: { unit: "nN", hint: `You need two velocities: the one at time ${t} ns, and the one ${T} ns before that.` },
          solution: [
            after ? `At time ${t} ns the change is over. It lasted ${end} ns, so the velocity is ${sum(end)}.` : `At time ${t} ns the velocity has been changing for ${t} ns, so it's ${sum(t)}.`,
            `The oldest news is ${T} ns old, from time ${num(t - T)} ns. Back then ${t - T <= 0 ? `nothing had started yet, and the ball was ${speed(start)}` : `the velocity was ${sum(Math.min(end, t - T))}`}.`,
            `The difference is ${high} − ${low} = ${over} m/s, and ${S} × ${over} = ${value} nN. It points ${brakes ? "forward, because the ball has gotten slower" : "backward, because the ball has gotten faster"}.`,
          ],
          sense: after ? `The change ended ${t - end} ns ago. Once ${T} ns have passed, all the news is right again and the push is gone.` : brakes ? "Anything with mass does the same. It takes a push to stop it, because it resists a change in its motion." : end < T ? "The push has been growing since the kick began. The longer the ball speeds up, the more out of date the old news is." : `The push grows until ${T} ns after the start, and then it stays the same for as long as the kick lasts.`,
          // The sum behind the formula: every distance s in the ball sends the acceleration of its own time.
          proof: () => { let sum = 0; for (let i = 0; i < 20000; i++) { const then = t - ((i + 0.5) / 20000) * T; if (then > 0 && then < end) sum += (a * T) / 20000; } return S * sum; },
        };
      }
      if (r.chance(0.5)) {
        const T = r.pick([4, 5, 6, 8, 10, 20]), S = r.pick([2, 3, 4, 5]), V = r.pick([10, 12, 15, 20, 25, 30, 40]), long = r.pick([3, 7, 15, 25, 30, 50]), value = S * T * V, how = r.pick(["quickly at first and then more slowly", "slowly at first and then faster and faster", "in uneven jerks"]);
        if (long === T) return null;
        return {
          question: `A charged ball pushes on itself with ${S} nN for each m/s of difference between its velocity now and its velocity ${T} ns ago, which is the time light needs to cross it. Something brings it from rest to ${V} m/s within ${long} ns, ${how}, and then it coasts. By the time everything has settled down, how much momentum has its push on itself taken away?`,
          right: { value, why: `The curve “velocity ${T} ns ago” is the velocity curve shifted ${T} ns to the right. The area between the two is ${T} × ${V}, whatever the shape. Times ${S}, that's ${num(value)}.` },
          wrong: [
            { value: S * V * long, why: `You multiplied by the time of the kick. But each bit of the ${V} m/s counts only for as long as the news is late, ${T} ns.`, mistake: "news-is-fresh", work: [`${S} × ${V} × ${long} = ${num(S * V * long)}`] },
            { value: S * V, why: `That's a force in nN, the largest push there could be. Momentum is force times time.`, mistake: "stopped-early", work: [`${S} × ${V} = ${S * V}`] },
            { value: value / 2, why: `The ½ is for something that grows steadily from zero. Here every bit of velocity counts for the full ${T} ns.`, mistake: "wrong-fraction", work: [`½ × ${S} × ${V} × ${T} = ${num(value / 2)}`] },
          ],
          typed: { unit: "× 10⁻¹⁸ kg·m/s", hint: "Draw the velocity against time, and the same curve a little later. What's the area between them? (1 nN for 1 ns is 10⁻¹⁸ kg·m/s.)" },
          solution: [`At every moment, the push is ${S} nN times the difference between two curves: the velocity now, and the velocity ${T} ns ago.`, `The second curve is the first one shifted ${T} ns to the right. Take one thin slice, a little bit of velocity. The first curve gets there ${T} ns before the second.`, `So each m/s makes an area of ${T}, and all ${V} m/s together make ${T} × ${V} = ${num(T * V)} m/s × ns. It doesn't matter how the ball got up to speed.`, `Momentum is force times time: ${S} × ${num(T * V)} = ${num(value)}, in units of 10⁻¹⁸ kg·m/s.`],
          sense: `It's always ${S * T} × 10⁻¹⁸ kg times the velocity gained. So the ball acts as if it had exactly that much extra mass, and that's its electromagnetic mass.`,
          proof: () => { const shape = (x: number) => { const u = Math.min(1, Math.max(0, x / long)); return V * (u + 0.13 * Math.sin(2 * Math.PI * u) + 0.02 * Math.sin(6 * Math.PI * u)); }; return S * area((t) => shape(t) - shape(t - T), 0, long + T, 20000); },
        };
      }
      const [x, y] = r.pick([...TRIPLES, [1, 2], [2, 1], [1, 1], [1, 3], [2, 3]] as (readonly number[])[]), s2 = x * x + y * y, share = (x * x) / s2, value = 1 - 3 * share, sum = `${x * x}/${s2}`, across = r.chance(0.5);
      return {
        question: `Two bits of a charged ball are ${across ? `${x} mm apart along the motion and ${y} mm apart to the side` : `placed so that for every ${x} mm along the motion they're ${y} mm apart to the side`}. While the news goes from one to the other, the ball moves ahead by a tiny δ. So the distance along the motion becomes x + δ, and the full distance r grows a little too. How much does the forward part of the push, k x/r³, change? Give the number in front of k δ/s³, where s is the distance without δ.`,
        right: { value, why: `The top gives 1, and the longer distance takes away 3 x²/s² = 3 × ${sum} = ${num(3 * share, 4)}. That leaves ${num(value)}.` },
        wrong: [
          { value: 1, why: "That's only what the top does. The distance r changes too, and it's on the bottom, cubed.", mistake: "one-of-two", work: ["(x + δ)/s³ − x/s³ = δ/s³"] },
          { value: 1 - share, why: "You let r³ grow by the fraction δ x/s² just once. A cube grows by three times that fraction.", mistake: "grows-evenly", work: [`1 − ${sum} = ${num(1 - share)}`] },
          { value: 1 + 3 * share, why: "A longer distance makes the push weaker, so you have to subtract its part.", mistake: "wrong-way", work: [`1 + 3 × ${sum} = ${num(1 + 3 * share)}`] },
        ],
        typed: { unit: "k δ/s³", hint: "Two things change: x on top, and r³ on the bottom. The distance grows by δ times x/s." },
        solution: [`On top, x becomes x + δ. That alone adds δ/s³, which is 1 of our units.`, "The distance grows only by the part of δ that points along the line between the two bits, δ x/s. As a fraction of the distance, that's δ x/s².", "On the bottom is r³, which grows by three times that fraction. So x/s³ loses 3 x² δ/s⁵.", `Here x²/s² = ${x * x}/(${x * x} + ${y * y}) = ${num(share, 4)}. Together: 1 − 3 × ${num(share, 4)} = ${num(value)}.`],
        sense: `For a pair in line you get −2, and side by side +1. Averaged over all directions x²/s² is ⅓, which gives 0. This pair is ${value < -0.1 ? "closer to being in line, and pushes backward" : value > 0.1 ? "closer to side by side, and pushes a little forward" : "almost at the angle where nothing is left"}.`,
        // Move the pair by a small δ and look at what really happens to x/r³.
        proof: () => slope((d) => (x + d) / Math.hypot(x + d, y) ** 3, 0) * Math.hypot(x, y) ** 3,
      };
    },
  },
  {
    id: "push-parts", name: "The mass part, the drag, and the rest",
    spot: "The push of a charge on itself is split into parts, and you're asked which one grows, stays or fades as the ball shrinks, what the drag does, or what happens if you keep only the drag.",
    teach: [
      "Imagine three lamps on one knob, where the knob is the radius R of the ball. Turn it down to a tenth, and the first lamp gets ten times brighter, the second doesn't change, and the third drops to a tenth. At a hundredth, they're at 100, 1 and 0.01. So the first one runs away and the third goes out. Those are the three parts of the push: one with 1/R, one without R, and one with R.",
      "Each one does its own job. The first pushes against the acceleration a. That's what a mass does, and it's the part that becomes infinite. The second depends on the rate of change of a. For a charge that swings back and forth, it points against the motion and takes out exactly the energy that leaves as light. So the part we want and the part we don't come in one package.",
      "What if you keep only the second one, for a point? Then m a = m τ × (rate of change of a), so a grows at the rate a/τ. That's an acceleration that feeds itself! It gets 2.72 times as large in each τ, and for an electron τ is only 6.3 × 10⁻²⁴ s. If you rule that out, the electron has to start moving about one τ before it's pushed.",
    ],
    see: {
      demo: { plot: "selfpush" },
      guess: "Set the radius to 0.5 and read off the three numbers. Next you'll cut it in half, to 0.25. Which number will double, which will stay, and which will be halved? Then go to 0.05.",
      saw: "At 0.5 they're 2.00, 1.00 and 0.33. At 0.25 they're 4.00, 1.00 and 0.17, and at 0.05 the first one is 20. The drag stays at 1 the whole time. So there's no radius that gets rid of the first part and keeps the second.",
    },
    plan: [
      "Say which part you have: the one against a (mass), the one with the rate of change of a (drag), or the next one.",
      "Find R in it: on the bottom, not there, or on top.",
      "For something that swings, the rate of change brings in a factor ω, so the drag is ω R/c times the first part.",
      "For the drag alone, use τ = 6.3 × 10⁻²⁴ s, and a factor of 2.72 for each τ.",
    ],
    say: {
      ask: "An electron's push on itself gives nonsense. Why can't we cross it out and move on?",
      points: ["One part of the push is infinite for a point", "Another part of the same push is the drag that pays for the light", "That drag is real, because light carries energy away", "Both come from one formula, so if you drop it, you need another source for the drag"],
      model: "Because we need part of it. The push has several parts. One of them grows without limit when the ball shrinks to a point, and that's the nonsense. But another part is the drag on a charge that gives off light. That one is real, because the light carries energy away and it has to come from somewhere. If I cross out the whole push, the light comes for free.",
    },
    step: "Mass first, then drag",
    before: { lesson: "scattering", what: "why a charge that shakes and gives off light has to be slowed down, and how strongly" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.3)) {
          const n = r.pick([2, 3, 4, 5, 6, 7, 8, 10]), who = r.pick(["Dirac's equation", "the equation that keeps only the drag"]);
          return {
            question: `According to ${who}, an electron with nothing near it can run away: in each time τ, its acceleration gets e = 2.72 times as large. How many times as large is it after ${n} τ?`,
            right: { value: Math.exp(n), why: `That's a factor of 2.72, ${n} times in a row: e to the power ${n} is ${num(Math.exp(n))}.` },
            wrong: [
              { value: n * Math.E, why: "You added where you should multiply. Each τ takes whatever is there by then and makes it 2.72 times as large.", mistake: "grows-evenly", work: [`${n} × 2.72 = ${num(n * Math.E)}`] },
              { value: n, why: `${n} is how many times you multiply. Now do the multiplying.`, mistake: "stopped-early" },
              { value: Math.exp(n - 1), why: `That's one τ too early. The first τ counts too, so there are ${n} factors.`, mistake: "stopped-early", work: [`2.72 to the power ${n - 1} = ${num(Math.exp(n - 1))}`] },
            ],
            typed: { unit: "times", hint: `Multiply by 2.72 over and over, ${n} times.` },
            solution: ["In each τ the acceleration gets multiplied by e = 2.72, and the next τ starts from the new value.", `After ${n} τ, that's ${n} factors of 2.72 multiplied together, or e to the power ${n}.`, `That's ${num(Math.exp(n))}.`],
            sense: `For an electron, ${n} τ is only ${num(n * 6.3, 2)} × 10⁻²⁴ seconds. No real electron runs away like this.`,
            proof: () => { let a = 1; for (let i = 0; i < 100000 * n; i++) a += a / 100000; return a; },
          };
        }
        const n = r.pick([2, 4, 5, 8, 10, 20]), part = r.int(0, 2);
        // In a steady shake the first part times the next one is always ⅔ of the drag squared, so the three cannot be chosen freely.
        const [first, drag, next] = r.pick([[6, 3, 1], [8, 2.4, 0.48], [10, 1.5, 0.15], [12, 1.2, 0.08], [12, 3, 0.5], [15, 1.5, 0.1], [15, 3, 0.4], [15, 4.5, 0.9], [20, 3, 0.3], [20, 6, 1.2], [24, 2.4, 0.16], [24, 6, 1], [30, 3, 0.2], [30, 6, 0.8], [40, 6, 0.6], [45, 4.5, 0.3], [60, 3, 0.1], [60, 6, 0.4]] as const);
        const now = [first * n, drag, next / n], old = [first, drag, next], names = ["The first part, against the acceleration,", "The second part, the drag,", "The next part, with the rate of change of the rate of change,"], where = ["is on the bottom", "doesn't appear", "is on top"];
        return {
          question: `You shake a charged ball. At their largest, the first three parts of its push on itself are ${first} nN against the acceleration, ${drag} nN of drag, and ${next} nN from the next part. Now make the ball ${n} times smaller, with the same charge and the same shaking. How large is ${["the first part", "the drag", "the next part"][part]} then?`,
          right: { value: now[part], why: [`It goes as 1/R, so it's ${n} times as large.`, "The radius doesn't appear in it, so it stays the same.", `It goes as R, so it's ${n} times smaller.`][part] },
          wrong: [
            { value: old[part] * n === now[part] ? first : old[part] * n, why: part === 0 ? "That's right for the drag, which doesn't contain R. This part has R on the bottom." : `That's what the first part does. ${part === 1 ? "The drag" : "The next part"} depends on R differently.`, mistake: "parts-alike", work: part === 0 ? [`Still ${first} nN`] : [`${old[part]} × ${n} = ${num(old[part] * n)} nN`] },
            { value: part === 2 ? next : old[part] / n, why: part === 2 ? "That's right for the drag, which doesn't contain R. This part has R on top." : part === 0 ? "A smaller ball, a smaller push? Not here. Its parts are closer together, so they push harder." : "A smaller ball, a smaller push? Not here. In the drag, the R cancels.", mistake: part === 2 ? "parts-alike" : "bigger-is-more", work: part === 2 ? [`Still ${next} nN`] : [`${old[part]} / ${n} = ${num(old[part] / n)} nN`] },
            { value: [first * n * n, drag * n * n, next / n ** 3][part], why: ["There's an R² on the bottom of K/(3 R² c). But the age of the news, 2R/c, brings one R back on top.", "There's an R² on the bottom of K/(3 R² c). But here the age of the news, 2R/c, is squared, so the R² cancels.", "The age of the news, 2R/c, is cubed here. But the R² on the bottom cancels two of the three R's."][part], mistake: "one-of-two" },
          ],
          typed: { unit: "nN", hint: "Where is R in this part: on the bottom, on top, or nowhere?" },
          solution: [`${names[part]} is ${["(2/3) K a/(R c²)", "(2/3) K × (rate of change of a)/c³", "(4/9) K R × (second rate of change of a)/c⁴"][part]}. So R ${where[part]}.`, [`Being ${n} times smaller on the bottom makes it ${n} times as large: ${first} × ${n} = ${num(first * n)} nN.`, `So nothing changes, and it's still ${drag} nN.`, `Being ${n} times smaller on top makes it ${n} times smaller: ${next} / ${n} = ${num(next / n)} nN.`][part]],
          sense: `After shrinking, all three are ${num(now[0])}, ${drag} and ${num(now[2])} nN. One runs away, one stays, and one fades.`,
          // Shake a ball with the full rule "ago minus now" and pick the parts out by their rhythm.
          proof: () => { const push = (R: number, w: number) => { const T = 2 * R, lag = (t: number) => Math.sin(w * (t - T)) - Math.sin(w * t); return [lag(Math.PI / 2 / w) / (3 * R * R), -lag(0) / (3 * R * R)]; }, R = 1e-3; if (part === 0) return (first * push(R / n, 1)[1]) / push(R, 1)[1]; if (part === 1) return (drag * push(R / n, 1)[0]) / push(R, 1)[0]; const rest = (x: number) => (2 / 3) / x - push(x, 1)[1]; return (next * rest(0.05 / n)) / rest(0.05); },
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const R = r.pick([5, 8, 10, 12, 15, 20, 25, 30]), f = r.pick([10, 15, 20, 25, 30, 40, 50, 60, 80, 100]), x = (2 * Math.PI * f * 1e6 * R) / 100 / C, value = 1 / x;
          if (x > 0.5) return null;
          return {
            question: `You shake a charged metal ball with a radius of ${R} cm back and forth ${f} million times a second. Compare two parts of its push on itself at their largest: the first part, against the acceleration, and the drag. How many times as large as the drag is the first part? Use c = 3 × 10⁸ m/s.`,
            right: { value, why: `The parts are (2/3) K a/(R c²) and (2/3) K ω a/c³. The first divided by the second is c/(ω R) = ${num(value)}.` },
            wrong: [
              { value: x, why: "You flipped it. For a ball that's small and shaken slowly, the first part is the larger one.", mistake: "upside-down", work: [`ω R/c = ${num(x)}`] },
              { value: value * 2 * Math.PI, why: `ω isn't the number of swings per second. It counts radians, and each swing has 2π of them.`, mistake: "units-slip", work: [`3 × 10⁸ / (${f} × 10⁶ × ${R / 100}) = ${num(value * 2 * Math.PI)}`] },
              { value: value / 2, why: "You used the whole distance across the ball, 2 R. In the ratio of the two parts, only R is left.", mistake: "wrong-fraction", work: [`c/(2 ω R) = ${num(value / 2)}`] },
            ],
            typed: { unit: "times", hint: "In a swing, the rate of change of a is at most ω times a, with ω = 2π × the number of swings per second." },
            solution: ["The first part is (2/3) K a/(R c²). The drag is (2/3) K × (rate of change of a)/c³.", "In a swing, the rate of change of a is at most ω a. So the first divided by the second is c/(ω R).", `ω = 2π × ${f} × 10⁶ = ${num(2 * Math.PI * f * 1e6)} radians per second, and R = ${R / 100} m.`, `3 × 10⁸ / (${num(2 * Math.PI * f * 1e6)} × ${R / 100}) = ${num(value)}.`],
            sense: `The waves it sends out are ${num(300 / f)} m long, much longer than the ball is wide. When that's so, most of the push acts like mass, and only a little of it costs energy.`,
            // The two parts straight from "velocity ago minus now", for a much smaller ball, scaled up by the known powers of R.
            proof: () => { const w = 2 * Math.PI * f * 1e6, small = R / 100 / 1000, T = (2 * small) / C, lag = (t: number) => Math.sin(w * (t - T)) - Math.sin(w * t); return lag(0) / lag(Math.PI / 2 / w) / 1000; },
          };
        }
        const tau = 6.3, k = r.pick([2, 3, 4, 5, 6, 8, 9, 10, 12]), m = r.pick([1, 2, 5]), N = m * 10 ** k, t = tau * Math.log(N), what = r.pick(["the equation that keeps only the drag", "Dirac's recipe"]);
        return {
          question: `According to ${what}, an electron can run away: a = a₀ e^(t/τ), with τ = 6.3 × 10⁻²⁴ s. After how much time is its acceleration ${num(N)} times what it was, in units of 10⁻²⁴ s?`,
          right: { value: t, why: `e^(t/τ) = ${num(N)} means t/τ = ${num(Math.log(N))}. And ${num(Math.log(N))} × 6.3 = ${num(t)}.` },
          wrong: [
            { value: Math.log(N), why: "That's the time counted in τ. One τ is 6.3 of the units you want.", mistake: "stopped-early", work: [`2.303 × ${num(Math.log10(N))} = ${num(Math.log(N))}`] },
            { value: tau * Math.log10(N), why: "You counted factors of ten. But in one τ it grows by a factor of 2.72, not 10. Each factor of ten takes 2.3 τ.", mistake: "units-slip", work: [`${num(Math.log10(N))} × 6.3 = ${num(tau * Math.log10(N))}`] },
            { value: N * tau, why: "You let it grow at a steady rate. But each τ multiplies whatever is there.", mistake: "grows-evenly", work: [`${num(N)} × 6.3 = ${num(N * tau)}`] },
          ],
          typed: { unit: "× 10⁻²⁴ s", hint: "Each factor of 10 takes 2.303 τ. A factor of 2 takes 0.693 τ, and a factor of 5 takes 1.609 τ." },
          solution: [`We need e^(t/τ) = ${num(N)}.`, `A factor of 10 takes 2.303 τ, and here there are ${k} of them, which makes ${num(2.302585 * k)} τ.${m === 1 ? "" : ` The factor ${m} takes ${m === 2 ? "0.693" : "1.609"} τ more.`}`, `Together t = ${num(Math.log(N))} τ.`, `${num(Math.log(N))} × 6.3 = ${num(t)}, in units of 10⁻²⁴ s.`],
          sense: `In this time, light goes only ${num(t * 0.3, 2)} × 10⁻¹⁵ m, a few times the width of a nucleus. If electrons really did this, ordinary matter couldn't exist.`,
          proof: () => { let a = 1, time = 0; const step = 0.0005; while (a < N) { a *= 1 + step + (step * step) / 2; time += step; } return time * tau; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const lambda = r.pick([100, 122, 200, 254, 300, 400, 486, 500, 589, 600, 656, 700]), w = (2 * Math.PI * C) / (lambda * 1e-9), tau = 6.3e-24, life = 1 / (w * w * tau) / 1e-9;
        return {
          question: `An electron in an atom swings as if it were on a spring, and gives off light with a wavelength of ${lambda} nm. Its drag is m τ × (rate of change of a), with τ = 6.3 × 10⁻²⁴ s. After how many nanoseconds has the energy of the swing dropped to 37%? Use c = 3 × 10⁸ m/s.`,
          right: { value: life, why: `In a swing the drag is −m ω² τ v, and it drains energy at a rate of ω² τ times the energy that's left. The time is 1/(ω² τ) = ${num(life)} ns.` },
          wrong: [
            { value: 2 * life, why: "That's the time for the amplitude of the swing. The energy goes as its square, so it drops twice as fast.", mistake: "grows-evenly", work: [`2/(ω² τ) = ${num(2 * life)} ns`] },
            { value: life * 4 * Math.PI ** 2, why: "You used the number of swings per second. ω is 2π times that.", mistake: "units-slip", work: [`${num(C / (lambda * 1e-9))} swings per second, squared, times τ, turned over: ${num(life * 4 * Math.PI ** 2)} ns`] },
            { value: 1 / (w * tau) / 1e6, why: "That's the number of radians, in millions. Divide it by ω to get a time.", mistake: "stopped-early", work: [`1/(ω τ) = ${num(1 / (w * tau))}`] },
          ],
          typed: { unit: "ns", hint: "In a swing a = −ω² x, so its rate of change is −ω² v. How much power does the drag take, then, compared with the energy, which is m v² on average?" },
          solution: [`ω = 2π c/λ = 2π × 3 × 10⁸ / (${lambda} × 10⁻⁹) = ${num(w)} radians per second.`, "In a swing a = −ω² x, so the rate of change of a is −ω² v. That makes the drag −m ω² τ v, a push against the motion.", "It takes the power m ω² τ v². Averaged over a whole swing, m v² is exactly the energy, because half of it is energy of motion and half is in the spring.", `So the energy drains at a rate of ω² τ = ${num(w * w * tau)} times what's left, per second.`, `It drops to 37% in 1/(ω² τ) = ${num(life * 1e-9)} s, or ${num(life)} ns.`],
          sense: lambda === 589 ? "Real sodium atoms glow for about 16 ns. So this strange drag is real." : "For the yellow light of sodium, this formula gives 15.5 ns, and experiments give about 16. So the drag is real, even though the first part of the same push gives nonsense.",
          // Let a spring with a thousand times more drag really swing, and wait until its energy is down to 37%.
          proof: () => { const drag = 0.005; let x = 1, v = 0, t = 0; const dt = 0.01; while ((x * x + v * v) / 2 > 0.5 / Math.E) { v -= (x + drag * v) * dt; x += v * dt; t += dt; } return (t * drag * 1e9) / (w * w * tau); },
        };
      }
      const g = r.pick([1, 2, 3, 4, 5, 6, 8]), field = g * 1e5, a = 1.76e11 * field, tau = 6.3e-24;
      if (kind === 1) {
        const before = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), share = 100 * Math.exp(-before / 6.3), who = r.pick(["Somebody switches on a steady electric field around an electron", "A steady force starts to act on an electron"]);
        return {
          question: `${who} at time 0. If you keep only the drag and rule out running away, the electron starts early: before time 0 its acceleration is (F/m) e^(t/τ), with τ = 6.3 × 10⁻²⁴ s. How large is it ${before} × 10⁻²⁴ s before the force begins, as a percentage of the final F/m?`,
          right: { value: share, why: `Before the push, t is negative: e^(−${before}/6.3) = ${num(share / 100)}, or ${num(share)}%.` },
          wrong: [
            { value: 100 - (100 * before) / 6.3, why: "You let it rise in a straight line. But in equal times it grows by the same factor, not by the same amount.", mistake: "grows-evenly", work: [`1 − ${before}/6.3 = ${num(1 - before / 6.3)}`] },
            { value: 100 * Math.exp(before / 6.3), why: "This is before time zero, so t is negative. The acceleration has to be less than its final value, not more.", mistake: "wrong-way", work: [`e^(${before}/6.3) = ${num(Math.exp(before / 6.3))}`] },
            { value: 100 - share, why: "That's how much is still missing. The question asks how large it already is.", mistake: "stopped-early", work: [`1 − ${num(share / 100)} = ${num(1 - share / 100)}`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "%", hint: "How many τ before the push is it? For each τ you go back, the acceleration is 2.72 times smaller." },
          solution: [`Go back in time: ${before} × 10⁻²⁴ s is ${before}/6.3 = ${num(before / 6.3)} τ.`, `For each τ you go back, the acceleration is 2.72 times smaller.`, `So it's e^(−${num(before / 6.3)}) = ${num(share / 100)} of F/m, or ${num(share)}%.`],
          sense: "That's an effect before its cause, though the time is so short that light would only cross a nucleus. No experiment could see it, but it's a high price to pay for a law.",
          proof: () => { let y = 100; for (let i = 0; i < 20000; i++) y -= (y * before) / 6.3 / 20000; return y; },
        };
      }
      const v = a * tau, unit = 1e-7, F = r.pick(["between two metal plates", "in front of a charged wall", "inside an accelerator tube"]);
      return {
        question: `An electron is at rest ${F}. At time 0 a field of ${num(field)} V/m is switched on, which will give it an acceleration of ${num(a)} m/s². If you keep only the drag and rule out running away, its acceleration before that moment is already ${num(a)} × e^(t/τ), with τ = 6.3 × 10⁻²⁴ s. How fast is it moving when the field comes on, in units of 10⁻⁷ m/s?`,
        right: { value: v / unit, why: `All the early acceleration adds up to as much as the full one for a time τ: ${num(a)} × 6.3 × 10⁻²⁴ = ${num(v)} m/s.` },
        wrong: [
          { value: v / 2 / unit, why: "The ½ is for a straight rise that starts at a definite moment. This curve comes from far back, and the area under it is the full height times τ.", mistake: "wrong-fraction", work: [`½ × ${num(a)} × 6.3 × 10⁻²⁴ = ${num(v / 2)}`] },
          { value: v / Math.E / unit, why: "You used the acceleration from one τ earlier for the whole time. But it keeps climbing to the full value until the field comes on.", mistake: "one-of-two", work: [`${num(a)} / 2.72 × 6.3 × 10⁻²⁴ = ${num(v / Math.E)}`] },
          { value: tau / 1e-24, why: "That's only the time τ. The speed is the area under the curve, τ times the acceleration.", mistake: "stopped-early" },
        ],
        typed: { unit: "× 10⁻⁷ m/s", hint: "The speed is the area under the acceleration curve. For e^(t/τ), from far back up to 0, that's τ times the height at the end." },
        solution: ["The velocity is the area under the acceleration curve, from far back up to time 0.", "The curve is e^(t/τ), and its slope is the curve itself divided by τ. So the area up to any moment is τ times the height there.", `At time 0, the height is ${num(a)} m/s².`, `v = ${num(a)} × 6.3 × 10⁻²⁴ = ${num(v)} m/s.`],
        sense: "A snail is thousands of times faster. Still, the speed should be exactly zero for something nobody has pushed yet.",
        proof: () => (area((x) => a * Math.exp(x), -40, 0, 20000) * tau) / unit,
      };
    },
  },
  {
    id: "repairs", name: "What infinity tells us, and how people tried to fix it", concept: true,
    spot: "The theory gives infinity, and you're asked what that means. Or somebody changes the theory to get rid of it, and you're asked what they gain, what they lose, and what still has to come out right.",
    teach: [
      "Fill a bathtub and pull the plug. There's a rule for the whirlpool: half as far from the middle, twice as fast. So right in the middle the water should be infinitely fast. But when you look, there's just a hole with air in it. The rule is good, but it stops where something else takes over. An infinity in a theory is like that. It marks a place where something is missing, without telling us what.",
      "To fix the electron, you have to do three things at once. You have to get rid of the infinity. You have to leave everything that's been tested alone: the push between charges down to about 10⁻¹⁸ m, relativity, the way fields add. And you have to keep the drag that pays for the light. Born and Infeld lose the simple adding of fields. Dirac gets electrons that run away or start too early. Wheeler and his student get the drag from all the other charges, partly ahead of time. Bopp needs a length that nothing tells him.",
      "What physicists do today is more modest. They put in the measured mass, field and all, and never ask what the electron would weigh without its field. Then everything else comes out finite, and amazingly exact. But they put the mass in, so the theory doesn't explain it.",
    ],
    see: {
      demo: { plot: "sharpball" },
      guess: "Here's another formula with an infinity in it. The field at the skin of a ball at 30 kV grows as the ball shrinks. What does the formula say for 1 mm, and for no radius at all? And what does real air do long before that?",
      saw: "The curve climbs off the top of the graph on the left. For 1 mm it says 30 million volts per meter, and for a point it says infinity. But the red line is at 3 million. At a radius of 10 mm the air breaks down, sparks fly, and the simple formula stops working. Something else takes over long before infinity.",
    },
    plan: [
      "If there's an infinity, ask where the theory went beyond what's been tested.",
      "For any attempt to fix it, ask: is the infinity really gone?",
      "Then: does everything that's been tested still come out right, far away and at low speeds?",
      "Then: what pays for the light?",
      "Ask what was put in from measurements. That part isn't explained.",
    ],
    say: {
      ask: "Physicists can predict the strength of the electron as a magnet to one part in a trillion. How is that possible if its mass comes out infinite?",
      points: ["The infinite part always shows up together with the mass", "Nobody ever measures an electron without its field", "You put in the measured mass, and the infinite parts disappear into it", "Then other numbers come out finite, but the mass itself isn't explained"],
      model: "The infinite part only ever shows up as part of the mass. And nobody can weigh an electron without its field, so what we measure is always the two together. If I put that measured mass into the equations, the infinite parts are gone from everything else. Then the strength of the magnet comes out finite, and very exact. The price is that I had to put the mass in myself, so the theory can't tell me why it has that value.",
    },
    step: "How physicists live with it",
    make: fromCases({
      1: [
        (r) => {
          const [what, rule, real] = r.pick([
            ["Water runs through a funnel that gets narrower. The rule “speed is flow divided by area” gives an infinite speed at a tip with no width", "the rule for the flow of water", "near the tip there's no smooth water anymore, only single molecules"],
            ["The pull of a small heavy ball goes as 1/r². At r = 0, that's infinite", "the rule 1/r²", "inside the ball its mass is all around you, and in the middle the pull is zero"],
            ["Water swirls down a drain, twice as fast at half the distance from the middle. Right in the middle, it should be infinitely fast", "the rule for the whirlpool", "in the middle there's a hole with air in it"],
            ["The field at a metal tip grows as the tip gets sharper. For a perfect point, it's infinite", "the rule for smooth metal", "a real tip ends in a few atoms, and the air around it breaks down"],
            ["In a shock wave the pressure climbs so steeply that the simple theory gives an infinite slope", "the simple theory", "friction and heat matter in that very thin layer, and the theory left them out"],
          ] as const);
          return {
            question: `${what}. What does this infinity tell you?`,
            right: [`That ${rule} doesn't work there anymore`, `It works up to that point. But ${real}.`],
            wrong: [["That something there really is infinite", `When you look, nothing here is infinite: ${real}.`, "infinity-is-real"], [`That ${rule} is wrong and should be thrown out`, "Everywhere else it gives the right numbers. A rule can be good and still have a limit.", "blames-the-sums"]],
            solution: ["No instrument will ever show an infinite value, so this is telling you about the theory.", `Ask what the rule left out. Here, ${real}.`, "So the rule is good up to that place, and beyond it you need another piece of physics."],
            sense: "The electron is the same kind of case. The only difference is that nobody has found the missing piece yet.",
            because: "A little farther out, the same rule was tested and agreed, so neither the rule nor the calculation can be plain wrong. What changes as you go in is the situation itself.",
          };
        },
        (r) => {
          const [thing, needs] = r.pick([["A radio antenna", "a transmitter that keeps feeding it power"], ["The antenna of a phone", "the battery the whole time it's sending"], ["A ring where electrons circle and give off X-rays", "fresh energy on every lap"]] as const);
          return {
            question: `${thing} needs ${needs}. Suppose charges felt no drag at all when they gave off light or radio waves. What would be wrong with that?`,
            right: ["The waves would get their energy for free", "They carry energy away, and it has to come from somewhere. Something has to push against the shaking charges, or the power source would have nothing to do."],
            wrong: [["Nothing, since the waves don't need any energy", "They warm whatever they hit, and they make currents in distant receivers. So they do carry energy.", "does-not-decide"], ["The charges would become infinitely heavy", "The infinite mass comes from a different part of the push. Without any push on itself, a charge would have less trouble with its mass, not more.", "parts-alike"]],
            solution: ["The waves carry energy away. Energy is conserved, so it has to come from somewhere.", `It comes from ${needs.startsWith("the battery") ? "the battery" : needs.startsWith("fresh") ? "the energy fed in on every lap" : "the transmitter"}.`, "But a source can only do work if something pushes back. That's the drag on the charges that send out the waves."],
            sense: "It's like a generator, which turns easily as long as nobody uses its current. The moment it has to deliver power, it gets hard to turn.",
            because: "Sending uses more power than staying silent. So the waves cost energy, and paying for them takes a force that works against the motion.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), field = r.pick(["the field of a proton and the field of an electron next to it", "the fields of two lamps whose light crosses", "the field of a magnet and the field of a radio wave"]);
          return {
            question: `Born and Infeld changed the equations so that no electric field can get stronger than a certain limit. That makes the energy of a point charge finite. ${who} asks what they lost. What would happen with ${field}?`,
            right: ["They wouldn't just add up anymore", "If two strong fields could just be added, the total could go over the limit. So the rule for adding has to fail."],
            wrong: [["They wouldn't notice the change at all", "The change is large only where fields are strong. But a law with a limit can't let fields add freely, and that affects every calculation we do.", "one-of-two"], ["They would become infinitely strong", "It's the other way around. The limit was put in to stop exactly that.", "wrong-way"]],
            solution: ["The new rule says that no field can go over the limit.", "Take two fields that are each just under the limit. If you just added them, you'd be over it.", "So the real result has to be less than the sum. Fields don't add in the easy way anymore, and nearly every problem gets hard."],
            sense: "For weak fields the difference would be tiny, because they're far from the limit. That's why the idea isn't easy to rule out.",
            because: "You can't have a limit and still add freely. Speeds work the same way: because nothing goes faster than light, you need a different rule for combining two of them.",
          };
        },
        (r) => {
          const [good, digits] = r.pick([["the strength of the electron as a tiny magnet", "one part in a trillion"], ["a tiny shift between two levels of hydrogen", "about one part in a million"]] as const);
          return {
            question: `The quantum theory of electrons and light predicts ${good} to ${digits}. What does it say about the mass of the electron?`,
            right: ["Nothing, because the mass has to be measured", "The infinite parts are hidden in the measured mass. So the mass is something you put in, not something you get out."],
            wrong: [["It predicts the mass just as precisely", "That would be nice. But the mass is one of the numbers you have to give the theory before it can tell you anything.", "does-not-decide"], ["It says that the mass really is infinite", "You're right that the calculation alone gives no sensible number. But nobody takes that as the mass, because the electron has been weighed.", "infinity-is-real"]],
            solution: ["You can never weigh an electron without its field. What you measure is always the two together.", "So you put this measured mass into the equations, and the infinite parts disappear into it.", "Then everything else comes out finite and exact. But if you put a number in, you haven't explained it."],
            sense: "It's like a map with the right shape but no scale. Once you know one length, you can read off all the others.",
            because: "The same theory describes the muon just as well if you put in a mass 207 times as large. If it could work out masses, it would have to tell the two apart.",
          };
        },
        (r) => {
          const n = r.pick([3, 4, 5, 6, 10]);
          return {
            question: `Treat the electron as a charged ball, and cut its radius in half ${n} times in a row. What happens to the energy in its field?`,
            right: [`It gets ${num(2 ** n)} times as large`, `Each halving doubles it, so after ${n} halvings you've multiplied by 2 a total of ${n} times.`],
            wrong: [[`It gets ${2 * n} times as large`, "Doubling again and again isn't adding. Each halving doubles whatever is there by then.", "grows-evenly"], ["It gets closer and closer to a fixed value", "You're right that no charge is added. But the next halving doubles the energy again, and so on without end.", "bigger-is-more"], [`It gets ${num(2 ** n)} times smaller`, "The parts of the charge get closer together, and that takes energy.", "bigger-is-more"]],
            solution: ["The energy goes as 1/R, so half the radius means twice the energy.", `Do that ${n} times, and you have ${n} factors of 2 multiplied together.`, `That's ${num(2 ** n)}.`],
            sense: "Nothing in this formula ever stops the growth. That's what we mean by an infinite answer.",
            because: `Go backward, from the small ball to the large one. The radius grows by a factor of ${num(2 ** n)}, and by U = ½ K/R the energy has to drop by the same factor.`,
          };
        },
      ],
      2: [
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} makes a movie of a charge pushing on itself and plays it backward. In the backward movie the first part of the push, −(2/3) K a/(R c²), keeps its sign, and the second part, with the rate of change of a, flips. Dirac takes half the difference between the two movies. What's left?`,
            right: ["Only the drag", "Whatever is equal in both cancels when you subtract. Whatever is opposite adds up, and half of that is the full drag."],
            wrong: [["Only the mass part", "That's what you'd get from the sum. When you subtract, two equal things cancel.", "wrong-way"], ["Half of each part", "Subtract one part at a time. The first parts are equal and cancel completely, and the second parts are opposite.", "parts-alike"], ["Nothing at all", "Equal things cancel, but opposite things don't: x − (−x) is 2x.", "parts-alike"]],
            solution: ["Write M for the first part and D for the drag. Forward, the push is M + D, and backward it's M − D.", "The difference is M + D − M + D = 2 D.", "Half of that is D, the drag alone. M has dropped out, no matter how large it is."],
            sense: "M grows without limit as R goes to zero, but that doesn't matter, because it cancels before we get there.",
            because: "Try it with numbers. Say the first part is −1,000 and the drag is 3. Forward that's −997, and backward it's −1,003. The difference is 6, and half of it is 3.",
          };
        },
        (r) => {
          const place = r.pick(["in a world that contains only this one charge", "in a world where nothing ever absorbs light", "far out in a space that stays empty forever"]);
          return {
            question: `In Wheeler and his student's theory, charges act only on other charges, half with a delay and half ahead of time. Imagine shaking a charge ${place}. What drag does it feel?`,
            right: ["None", "In this theory the drag comes from the charges that will absorb the light. Without them, there's nothing to push back."],
            wrong: [["The usual drag, because it still gives off light", "In this theory, a charge can't lose energy to light that nobody will ever absorb. Giving off light and absorbing it belong together.", "does-not-decide"], ["An infinite drag, because nothing shares it", "There's nothing to share here. Every push comes from another charge, and none responds.", "infinity-is-real"]],
            solution: ["Ask what does the pushing in this theory. A charge never pushes on itself.", "The drag is the combined response of all the matter that absorbs the light, and part of it arrives ahead of time.", "Without that matter there's no response, so there's no drag."],
            sense: "So the idea works only if all light gets absorbed somewhere. Nobody knows for sure whether that's true in our world.",
            because: "The energy still adds up: no matter absorbs any, so none has to be paid for, and nothing needs to slow the charge down.",
          };
        },
        (r) => {
          const n = r.pick([0.5, 1, 1.5, 2, 3]), share = 200 * n * (Math.sqrt(n * n + 1) - n), old = 100 / Math.sqrt(1 + 1 / (n * n));
          return {
            question: `Bopp's blur changes the potential of a charge to φ = q/(4π ε₀) × (2/b²) × (√(r² + b²) − r). The old law is q/(4π ε₀ r). How large is the new potential at the distance r = ${n === 1 ? "b" : `${n} b`}, compared with the old one?`,
            right: [`${num(share)}% of it`, `The bracket is ${num(Math.sqrt(n * n + 1) - n)} b. Times 2/b², that's ${num(2 * (Math.sqrt(n * n + 1) - n))}/b, and the old law gives ${num(1 / n)}/b.`],
            wrong: [["100% of it, because the blur matters only at r = 0", "The change fades with distance, and it doesn't stop at a line. Put the numbers in.", "reach-is-edge"], [`${num(share / 2)}% of it`, "You lost the 2 in front. It's there so that the old law comes out far away.", "wrong-fraction"], [`${num(old)}% of it`, "You used √(r² + b²) in place of r. But in this formula, what counts is the difference between the two.", "one-of-two"]].filter(([t]) => t !== `${num(share)}% of it`) as [string, string, string][],
            solution: [`Measure lengths in units of b. Then r = ${n}, and √(${n}² + 1) = ${num(Math.sqrt(n * n + 1), 4)}.`, `The bracket is ${num(Math.sqrt(n * n + 1), 4)} − ${n} = ${num(Math.sqrt(n * n + 1) - n)}, and twice that is ${num(2 * (Math.sqrt(n * n + 1) - n))}.`, `The old law gives 1/${n} = ${num(1 / n)}.`, `${num(2 * (Math.sqrt(n * n + 1) - n))} / ${num(1 / n)} = ${num(share / 100)}, so ${num(share)}%.`],
            sense: "Close to the charge the new potential is much weaker, which keeps the energy finite. Farther out, the two soon agree.",
            because: "The blur counts moments a little earlier than the one light would need, so it always gives a bit less than 1/r. The percentage should climb toward 100% with distance, and it does: 62% at half of b, 83% at b, 94% at 2 b.",
          };
        },
        (r) => {
          const n = r.pick([4, 6, 8, 10, 12, 16]);
          return {
            question: `In quantum mechanics, each time you halve the distance you count down to, the electron's field energy grows by only a quarter of a percent of its mass. How does that compare with the ball after ${n} halvings?`,
            right: [`Quantum: ${num(n / 4)}% of the mass added. Ball: ${num(2 ** n)} times as much energy`, "The ball's energy doubles each time. The quantum electron only adds the same small amount."],
            wrong: [[`Both have ${num(2 ** n)} times as much energy`, "The two rules are different. Adding a small fixed amount isn't doubling.", "parts-alike"], [`Quantum: ${num(2 ** n / 4)}% of the mass added. Ball: ${num(2 ** n)} times as much energy`, "You doubled the quarter percent each time. But every step adds the same quarter percent.", "grows-evenly"]],
            solution: [`For the ball, each halving doubles the energy. After ${n} of them, that's ${n} factors of 2 multiplied together, ${num(2 ** n)}.`, `For the quantum electron, each halving adds a quarter of a percent. After ${n} of them, that's ${n} × ¼ = ${num(n / 4)}%.`, "Both grow without end, but one of them does it incredibly slowly."],
            sense: "Even at 10⁻³⁵ m, about 75 halvings down, the quantum electron has gained only about a fifth.",
            because: `Try the first two steps. The ball goes 1, 2, 4. The quantum electron goes 100%, 100.25%, 100.5% of its mass. Nothing in the second list ever gets multiplied.`,
          };
        },
        (r) => {
          const [idea, who] = r.pick([["changes the push between charges at small distances", "Bopp"], ["puts a limit on how strong a field can get", "Born and Infeld"], ["makes the electron a tiny string instead of a point", "string theory"]] as const);
          return {
            question: `Suppose a new theory in the style of ${who} ${idea}. What test does it have to pass first, before anyone looks at the electron's mass?`,
            right: ["At larger distances and in weak fields, it must give the old law again", "There, the old law has been tested over and over. A new theory that spoils it is wrong, no matter how well it gets rid of the infinity."],
            wrong: [["It must give a larger mass than the old theory", "The old theory gives an infinite one. We don't need more.", "bigger-is-more"], ["It must explain why there are three particles like the electron", "That would be wonderful, but it's a separate puzzle. First the theory must not break what works.", "does-not-decide"]],
            solution: ["The old law has been tested from the size of planets down to about 10⁻¹⁸ m.", "So anything new can only show up where nobody has looked yet.", "So first put in a large distance or a weak field, and see whether you get the old law back."],
            sense: "Relativity passed the same test. At low speeds, it gives you Newton's laws.",
            because: "Radios, motors and atoms work by the old law every day. If a theory gives something else for them, it's ruled out right away.",
          };
        },
      ],
      3: [
        (r) => {
          const b = r.pick([0.1, 0.2, 0.5, 1]), E = 1440 / b;
          return {
            question: `Somebody proposes a blur in the style of Bopp with a length b = ${b} × 10⁻¹⁸ m. The energy of a point charge in its own field is then K/b, with K = 1.44 MeV × 10⁻¹⁵ m. Is that a good theory of the electron?`,
            right: [`No. The field alone would have ${num(E)} MeV, and the electron has 0.511`, `1.44 × 10⁻¹⁵ / (${b} × 10⁻¹⁸) = ${num(E)} MeV. The energy is finite, but far too large.`],
            wrong: [["Yes, because the energy is finite now", "Finite isn't enough. The number has to fit the electron too.", "stopped-early"], [`Almost. The field alone would have ${num(E / 1000)} MeV, which isn't far off`, "The length b has 10⁻¹⁸ and K has 10⁻¹⁵. That's a factor of a thousand.", "units-slip"], [`Yes, because ${b} × 10⁻¹⁸ m is too small to be seen in collisions`, "It's true that collisions wouldn't show the blur. But then its energy doesn't fit.", "one-of-two"]],
            solution: [`Put the numbers in: K/b = 1.44 × 10⁻¹⁵ / (${b} × 10⁻¹⁸) = ${num(E)} MeV.`, "The whole electron has 0.511 MeV. So the energy is finite, but far too large.", "To get 0.511 MeV, b would have to be 2.8 × 10⁻¹⁵ m. But then collisions would have shown a weaker push long ago.", "So no choice of b does both. The idea gets rid of the infinity, but it doesn't explain the electron."],
            sense: "The two demands pull in opposite directions. The blur has to be small enough to hide, but large enough to hold little energy.",
            because: `The energy goes as 1/b. Going from the 2.8 × 10⁻¹⁵ m that would fit down to ${b} × 10⁻¹⁸ m is a factor of ${num(2818 / b)}, so the energy has to climb by the same factor above 0.511 MeV.`,
          };
        },
        (r) => {
          const [law, same, why] = r.pick([
            ["A weight swings on a spring: m a = −k x", true, "Neither a nor x changes sign in the backward movie"],
            ["A stone sinks through thick oil: m a = m g − b v", false, "The velocity flips in the backward movie, and the drag b v flips with it. The rest stays the same"],
            ["A charge is slowed by the light it gives off: m a = F + m τ × (rate of change of a)", false, "The rate of change of a flips in the backward movie, and the other terms stay the same"],
            ["A planet orbits the Sun: a = −G M/r², toward the Sun", true, "The acceleration and the distance are the same in the backward movie"],
            ["A charge moves between two plates: m a = q E", true, "The acceleration keeps its sign, and so does the field of charges at rest"],
          ] as const);
          return {
            question: `Make a movie of this and play it backward. ${law}. Does the backward movie obey the same law?`,
            right: [same ? "Yes, every term keeps its sign" : "No, one term flips and the others don't", `${why}.`],
            wrong: same ? [["No, because everything moves the other way", "The velocities do flip. But this law has no velocity in it.", "does-not-decide"], ["No, because the acceleration flips", "Acceleration is a rate of change taken twice, so the two minus signs cancel. A ball in the air gets pulled down in both movies.", "wrong-way"]] : [["Yes, every law of motion works both ways", "Laws with a drag don't. In the backward movie, the drag would speed things up.", "parts-alike"], ["No, because the acceleration flips", "Acceleration is a rate of change taken twice, so the two minus signs cancel. Look at the other terms.", "wrong-way"]],
            solution: ["In the backward movie, positions stay the same, and each rate of change flips the sign.", "Once, as in the velocity, gives a minus. Twice, as in the acceleration, gives a plus again. Three times, as in the rate of change of a, gives a minus.", `${why}. So the law ${same ? "holds in both movies" : "is different in the backward movie"}.`],
            sense: same ? "If you watched the movie, you couldn't tell which way it was running." : "In the backward movie, the thing that should slow the motion would drive it instead. You'd notice right away.",
            because: same ? "At each moment, the backward movie shows the thing at the same place with the same acceleration. Those are the only things the law talks about." : "Watch the energy. Forward, the drag takes some away. In the backward movie that energy comes back out of nowhere, so a different law would have to hold there.",
          };
        },
        (r) => {
          const M = r.pick([50, 100, 140, 500, 800]), reach = HC / M, r0 = r.pick([0.001, 0.002, 0.005]), left = 100 * Math.exp(-r0 / reach);
          return {
            question: `“Give the field a mass,” says a student, “and it fades, so the energy of a point source is finite.” Take a carrier of ${M} MeV. Its field is A e^(−μ r)/r with a reach of ${num(reach)} × 10⁻¹⁵ m. What is the field like ${r0} × 10⁻¹⁵ m from the source?`,
            right: [`It's ${num(left, 4)}% of A/r, so the infinity is still there`, "That close in, e^(−μ r) is nearly 1. The energy near a point piles up just as it does for electricity."],
            wrong: [["Almost gone, so the energy is finite", "The field fades far out, beyond its reach. But the infinity comes from close in.", "reach-is-edge"], ["Exactly zero, because the field has a short reach", "The reach tells you how far out the field gets. Near the source, it's at its strongest.", "reach-is-edge"]],
            solution: ["First ask where the infinity comes from. It comes from close to the point, where 1/r is enormous.", `There, r is far smaller than the reach: ${r0} compared with ${num(reach)}.`, `So e^(−${num(r0 / reach)}) = ${num(left / 100, 4)}, nearly 1, and the field is almost as strong as without a mass.`, "What the mass takes away is far out, and there was never much energy there."],
            sense: "In the lesson's graph, all the curves run together on the left.",
            because: "Halve the distance again and again. Each time e^(−μ r) gets closer to 1, while 1/r doubles. So nothing stops the growth.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [name, m] = r.pick([["muon", 207], ["tau", 3477]] as const);
          return {
            question: `${who} says: “If I choose the right radius for the ball, U = ½ K/R gives the electron's mass. So the classical theory explains it.” The ${name} has the same charge and ${num(m)} times the mass. What's wrong with this explanation?`,
            right: ["The radius was chosen to fit, and nothing explains it", `The ${name} needs a different radius. You put one number in and get one out, so it's just another way to write down the mass.`],
            wrong: [["Nothing. One radius for each particle is a full explanation", "Then every measured mass needs a new number that nobody has measured. Nothing got simpler, and collisions show no such size.", "does-not-decide"], ["There's a mistake in the formula U = ½ K/R", "The formula follows from the field of a ball, and it's right. The trouble is the number you put into it.", "blames-the-sums"]],
            solution: ["Count what goes in and what comes out: one radius in, one mass out.", `For the ${name}, a second radius goes in, ${num(m)} times smaller, and a second mass comes out.`, "An explanation has to give you more than you put in. Here, something would have to tell us the radius, or we'd have to see it in collisions.", "But nobody has seen one, down to 10⁻¹⁸ m."],
            sense: "If you have as many free numbers as facts, you can fit any facts.",
            because: "Suppose the electron had twice its mass. The same story would work just as well, with half the radius. A story that fits every possible world tells us nothing about ours.",
          };
        },
      ],
    }),
  },
  {
    id: "twins", name: "What twins tell us about mass", concept: true,
    spot: "You compare particles: a charged one with a neutral one, plus with minus, or the electron with its heavy cousins. What does the difference in mass say about where mass comes from?",
    teach: [
      "How would you find out how much a coat weighs if you could only weigh people? You'd weigh the same person with the coat and without it. Weighing two different people would tell you nothing. It's the same with the mass of a field. You need two particles that are alike in every way, except that one wears a charge and the other doesn't.",
      "Nature comes close to that with the pions. The charged one is heavier than the neutral one by 4.6 MeV, and nearly all of that is its field, so here you can see the coat. With the proton and the neutron, it's the other way around: the one without a charge is heavier. That doesn't mean a field makes things lighter. It means these two aren't true twins. The neutron has a down quark where the proton has an up quark, and down is heavier.",
      "Here's another test: the same coat, but different weights. The electron, the muon and the tau have the same charge, so at the same size they'd have the same field. Yet their masses go as 1 to 207 to 3,477. So most of the mass can't be the coat.",
    ],
    plan: [
      "Ask how the two particles differ: only in charge, or in their quarks too?",
      "The field: a charge makes a particle heavier, and plus and minus do so equally.",
      "The quarks: each down quark in place of an up quark adds a few MeV.",
      "Add the two effects with their signs, and compare with the measured masses.",
      "Ask whether the fact would have been different if the idea were right. Only then does it decide anything.",
    ],
    say: {
      ask: "The neutron has no charge, and it's still heavier than the proton. Does that prove that fields have no mass?",
      points: ["The proton's field does make it heavier, by about 1 MeV", "The two differ in more than their charge", "The neutron has one more down quark, which is heavier than an up quark", "The quarks outweigh the field, which leaves the neutron 1.3 MeV heavier"],
      model: "No. The proton's field does add about 1 MeV to it. But the two aren't alike in every other way. The neutron has a down quark where the proton has an up quark, and the down quark is heavier. That adds more than 2 MeV on the neutron's side. So two effects pull in opposite directions, and the quarks win by 1.3 MeV. In the pions, where the quarks weigh the same, you see the field alone.",
    },
    step: "The proton and the neutron",
    before: { lesson: "relativistic-energy", what: "why every kind of energy has mass, equal to the energy divided by c²" },
    make: fromCases({
      1: [
        (r) => {
          const R = r.pick([0.4, 0.5, 0.6, 0.8, 0.9, 1.2]), U = 0.72 / R;
          return {
            question: `Two particles are alike in every way, except that one has the charge of an electron and the other has none. Both are balls with a radius of ${R} × 10⁻¹⁵ m. If you count the energy of the field, ½ × 1.44 MeV × 10⁻¹⁵ m / R, which one is heavier, and by how much?`,
            right: [`The charged one, by about ${num(U)} MeV`, `Its field holds ½ × 1.44 / ${R} = ${num(U)} MeV, and energy has mass. The neutral one has no field like that.`],
            wrong: [[`The neutral one, by about ${num(U)} MeV`, "The charged one has the field, and the energy of a field adds mass. It never takes any away here.", "wrong-way"], [`The charged one, by about ${num(2 * U)} MeV`, "You lost the ½ in the energy of the field.", "wrong-fraction", [`1.44 / ${R} = ${num(2 * U)}`]], ["Neither, because a field weighs nothing", "Energy has mass, whatever form it's in, and the charged one's field holds energy.", "field-is-all"]],
            solution: ["Only the charged one has an electric field around it.", `The field holds ½ × 1.44 / ${R} = ${num(U)} MeV.`, "Energy has mass, so the charged one is heavier by that much."],
            sense: "The pions differ by 4.6 MeV, a few times more than this crude picture gives. But it gets the sign right, and the size isn't far off.",
            because: "To charge the neutral one, you'd have to bring charge to it bit by bit while the charge already there pushes back. That work is stored in it, and it adds mass.",
          };
        },
        (r) => {
          const [plus, minus] = r.pick([["the positive pion", "the negative pion"], ["a positive kaon", "a negative kaon"], ["the positron", "the electron"], ["the positive muon", "the negative muon"], ["a proton", "an antiproton"]] as const);
          return {
            question: `Compare ${plus} with ${minus}. They have opposite charges, and suppose they're the same size. Which field holds more energy?`,
            right: ["Both hold the same", "The energy goes as the square of the field, so it goes as the square of the charge. A minus sign makes no difference there."],
            wrong: [["The positive particle's, since a negative charge has negative energy", "Each cubic meter holds ½ ε₀ E². A square is never below zero, whichever way the field points.", "wrong-way"], ["The negative particle's, since its field points inward", "The direction of the arrows doesn't change the energy. Only their length counts.", "wrong-way"]],
            solution: ["The negative one's field is just as strong at every point. Only the arrows point the other way.", "The energy in each cubic meter is ½ ε₀ E², and −E has the same square as E.", "So both fields hold the same energy."],
            sense: "Pairs like this turn out to have exactly the same mass, as far as anyone can measure.",
            because: "To build up either ball, you push like charges together. Minus repels minus just as hard as plus repels plus, so the work is the same.",
          };
        },
        (r) => {
          const [name, M, extra] = r.pick([["The neutron", 939.6, "It has small charges inside, but their field holds only a few MeV"], ["The neutral pion", 135, "It has two charged quarks inside, but their field holds only a few MeV"], ["The Z particle", 91190, "As far as anyone knows, it has no charge anywhere"], ["The Higgs particle", 125000, "As far as anyone knows, it has no charge anywhere"]] as const);
          return {
            question: `${name} has no charge and a mass of ${num(M, 6)} MeV. What does that say about the idea that all mass is the energy of electric fields?`,
            right: ["It counts against it: this is a lot of mass with no field outside", `Without charge there's no such field, and yet the mass is there. ${extra}.`],
            wrong: [["Nothing, because the idea is only about charged particles", "The idea says all mass. So one heavy thing without a field is enough to break it.", "does-not-decide"], ["It supports it: without charge, the energy has to sit inside as mass", "Then the mass wouldn't be the energy of an electric field anymore, and that was the whole idea.", "field-is-all"]],
            solution: ["Ask what the idea rules out: mass where there's no electric field.", `${name} is a case like that. ${extra}.`, `So its ${num(M, 6)} MeV has to come mostly from something else.`],
            sense: "Most of the mass of ordinary matter comes from the strong force inside protons and neutrons, not from electricity.",
            because: "If the idea were right, a neutral thing should have hardly any inertia. The slightest push would send it flying, and that isn't what we see.",
          };
        },
        (r) => {
          const others = r.some(["an electron and a proton", "an electron and a muon", "a proton and a gold nucleus", "a neutron and a neutral pion", "an electron and a neutrino, which doesn't even feel the same forces"], 2);
          return {
            question: "You want to see the mass of an electric field for yourself. Which two particles do you compare?",
            right: ["A charged and a neutral pion", "They're alike in nearly every way, and only one of them has a charge. So the difference in mass shows what the charge does."],
            wrong: others.map((o) => [capital(o), "Either these two have the same charge, or they differ in much more than their charge. Their masses can't show you what a charge does.", "does-not-decide"] as [string, string, string]),
            solution: ["To see what one thing does, change only that thing.", "So the two have to be alike in every other way, with a charge on one and none on the other.", "The two pions come closest to that."],
            sense: "Doctors test a medicine the same way, with two groups that are alike, where only one gets the medicine.",
            because: "In all the other pairs, something else is different too. Then many stories fit the same number, and none of them gets tested.",
          };
        },
        (r) => {
          const [name, m] = r.pick([["muon", 207], ["tau", 3477]] as const), dull = r.some([[`The ${name} doesn't live long`, "How long it lives doesn't tell us much about where its mass comes from."], [`The ${name} feels electric and magnetic fields the way the electron does`, "That's exactly what the idea expects for the same charge."], [`The ${name} was discovered in the twentieth century`, "That's true, but it has nothing to do with its mass."], [`The ${name} is charged`, "The idea needs a charge, so this fits it well. If anything, it's a point in its favor."]] as const, 2);
          return {
            question: `Somebody says that a particle's mass is nothing but the energy of its electric field. Which fact about the ${name} hurts this idea the most?`,
            right: [`It has the electron's charge and ${num(m)} times its mass`, "The same charge makes the same field, unless you invent a different size for each particle. So something else must set the mass."],
            wrong: dull.map(([t, w]) => [t, w, "does-not-decide"] as [string, string, string]),
            solution: ["What does the idea demand? The same charge and size give the same field, and so the same mass.", `The ${name} has the same charge, and collisions show no size for either particle.`, `Yet its mass is ${num(m)} times as large, and that breaks the idea.`],
            sense: "The other facts would be the same if the idea were right, so they can't decide.",
            because: `Suppose the ${name} had turned out to have the electron's mass. That would have been a point for the idea. A fact that could have gone either way is a real test.`,
          };
        },
      ],
      2: [
        (r) => {
          const [neutral, charged, m0, m1, swap] = r.pick([["The neutral kaon", "the charged kaon", 497.6, 493.7, "a down quark where the charged one has an up quark"], ["The neutron", "the proton", 939.6, 938.3, "a down quark where the proton has an up quark"]] as const);
          return {
            question: `${neutral} has a mass of ${m0} MeV and ${charged} ${m1} MeV. So the one without a charge is heavier. What does that tell you?`,
            right: ["Something else outweighs the field", `The neutral one has ${swap}, and down is heavier than up.`],
            wrong: [["The field of a charge has negative mass", "The energy is ½ ε₀ E² in each cubic meter, which is never negative. The pions show that a field makes a particle heavier.", "wrong-way"], ["Fields have no mass at all", "Then the pions should weigh the same, but they differ by 4.6 MeV.", "field-is-all"], ["The masses must have been measured wrong", "They're known to better than a tenth of an MeV, so the difference is real.", "blames-the-sums"]],
            solution: ["The field makes the charged one heavier. That much is certain.", `But the neutral one is heavier by ${num(m0 - m1)} MeV. So there must be a second difference that works the other way.`, `And there is: the neutral one has ${swap}.`],
            sense: "Two effects work against each other, and what you measure is only what's left over.",
            because: "In the pions, where the quarks make no difference, the charged one is heavier. So the field is doing its part here too, but it loses.",
          };
        },
        (r) => {
          const [pair, elec, seen, n0, n1] = r.pick([["the proton and the neutron", 1, 1.3, "neutron", "proton"], ["the charged and the neutral kaon", 2, 3.9, "neutral kaon", "charged kaon"]] as const);
          return {
            question: `Take ${pair}. The electric field makes the ${n1} heavier by about ${elec} MeV. But measurements show that the ${n0} is heavier by ${seen} MeV. By how much must the quarks make the ${n0} heavier?`,
            right: [`About ${num(elec + seen)} MeV`, `First they have to make up for the ${elec} MeV of the field, and then add the ${seen} MeV we see.`],
            wrong: [[`About ${num(seen - elec)} MeV`, "You subtracted the field. But it works against the quarks, so they have to do more than what we see.", "wrong-way", [`${seen} − ${elec} = ${num(seen - elec)}`]], [`About ${seen} MeV`, "That's what's left over at the end. The field has already used up part of what the quarks add.", "one-of-two"]],
            solution: [`Count whatever makes the ${n0} heavier as plus. The field makes the ${n1} heavier, so it counts as −${elec}.`, `Call the quarks' part x. Together, x − ${elec} = ${seen}.`, `So x = ${seen} + ${elec} = ${num(elec + seen)} MeV.`],
            sense: "A down quark in place of an up quark adds a few MeV, and that fits what we see in other particles too.",
            because: `Think of a tug of war. The quarks win by ${seen} even though the field pulls the other way with ${elec}. So they have to pull with both together.`,
          };
        },
        (r) => {
          const [charged, neutral, m1, m0, what] = r.pick([["the charged D meson", "the neutral D meson", 1869.7, 1864.8, "a down antiquark where the neutral one has an up antiquark"], ["the negative Xi particle", "the neutral Xi particle", 1321.7, 1314.9, "a down quark where the neutral one has an up quark"]] as const);
          return {
            question: `Compare ${charged} with ${neutral}. The charged one has ${what}. Which one would you expect to be heavier?`,
            right: ["The charged one, for two reasons", "It has a field, and it also has the heavier down. Both make it heavier, so nothing works the other way."],
            wrong: [["The neutral one, as with the neutron and the proton", "There, the neutral one had the down quark. Here, the charged one has the down.", "wrong-way"], ["You can't say, because the two effects work against each other", "Look at which particle has the down. Here the field and the quark are on the same side.", "one-of-two"]],
            solution: ["The field: only the charged one has it, and it makes that one heavier.", `The quarks: the charged one has ${what}. Down is heavier than up, so this makes it heavier too.`, "Both effects point the same way, so the charged one must be heavier."],
            sense: `The measured masses are ${num(m1, 5)} and ${num(m0, 5)} MeV, so the charged one is heavier by ${num(m1 - m0)} MeV.`,
            because: "Take the kaons, where the two effects work against each other, and move the down to the charged side. Then there's nothing left that could make the neutral one win.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `One Sigma particle has the charge of a proton and two up quarks. Another has the opposite charge and two down quarks in their place. The negative one is heavier by 8.1 MeV. ${who} wants to know how much of this comes from the electric field.`,
            right: ["None of it, since both fields hold the same energy", "The charge gets squared, so plus and minus give the same. The 8.1 MeV must come from something else: the quarks."],
            wrong: [["All of it, since a negative charge makes it heavier", "The sign of the charge disappears when you square it.", "wrong-way"], ["Half of it, since one of two differences is the charge", "The two charges are different, but the energies of their fields aren't.", "does-not-decide"]],
            solution: ["The energy of the field goes as q², so it's the same for +q and −q at the same size.", "So the field can't make a difference between these two.", "That leaves the quarks. A down replaces an up twice, which gives about 4 MeV for each swap."],
            sense: "In other particles, too, a down in place of an up adds a few MeV.",
            because: "If you flipped every charge in the world, no electric force between them would change. So a particle can't be heavier just because we call its charge minus.",
          };
        },
        (r) => {
          const by = r.pick([1, 2, 3]);
          return {
            question: `Suppose up and down quarks weighed the same, so that only the electric field made a difference and the proton were heavier, by ${by} MeV. What would happen to hydrogen? (An electron has 0.511 MeV.)`,
            right: ["It wouldn't last: proton and electron would turn into a neutron", "The proton could swallow the electron and still have energy to spare. If nature allows a change like that, sooner or later it happens."],
            wrong: [["Nothing, since a heavier proton holds its electron just as well", "It does hold it. But a heavy proton can also turn into something lighter, and then there's no hydrogen left.", "one-of-two"], ["It would get a little heavier, and that's all", "More than the mass would change. Something heavier can turn into something lighter.", "does-not-decide"]],
            solution: [`Together, the proton and electron would have ${by} + 0.511 = ${num(by + 0.511)} MeV more than a neutron.`, "The weak force can turn the two into a neutron. It only needs enough energy, and here there'd be some left over.", "So sooner or later, every hydrogen atom would do it. There'd be no water, and no stars burning hydrogen."],
            sense: "In our world the neutron is heavier by 1.3 MeV, which is more than an electron has. So a free neutron decays, and hydrogen stays.",
            because: "Look at our world the other way around. A free neutron is heavier by 1.3 MeV, and it turns into a proton and an electron in about a quarter of an hour. Swap the masses, and the same change runs the other way.",
          };
        },
      ],
      3: [
        (r) => {
          const [heavy, light, Z, seen] = r.pick([["carbon-11", "boron-11", 6, 1.47], ["nitrogen-13", "carbon-13", 7, 1.71], ["oxygen-15", "nitrogen-15", 8, 2.24], ["fluorine-17", "oxygen-17", 9, 2.25], ["neon-19", "fluorine-19", 10, 2.73]] as const), total = seen + 1.29;
          return {
            question: `The nuclei of ${heavy} and ${light} are mirror twins: one has ${Z} protons and ${Z - 1} neutrons, the other ${Z - 1} protons and ${Z} neutrons. The nuclear force treats both alike. The one with more protons is heavier by ${seen} MeV, even though a single neutron is heavier than a proton by 1.29 MeV. How much more energy is in its electric field?`,
            right: [`About ${num(total)} MeV`, `The field has to make up for the 1.29 MeV of the swapped neutron, and then add the ${seen} MeV on top.`],
            wrong: [[`About ${num(seen - 1.29)} MeV`, "Here the neutron works against the field. So the field has to do more than what we see, not less.", "wrong-way", [`${seen} − 1.29 = ${num(seen - 1.29)}`]], [`About ${seen} MeV`, "That's what's left over. The other nucleus also has a heavier neutron in place of a proton.", "one-of-two"], ["None, because the two are twins", "They're twins for the nuclear force. But the extra proton gets pushed by all the others.", "does-not-decide"]],
            solution: [`${capital(heavy)} has a proton where ${light} has a neutron. That alone makes it lighter by 1.29 MeV.`, `But it's heavier by ${seen} MeV.`, `So the field of the extra proton adds x, with x − 1.29 = ${seen}.`, `x = ${num(total)} MeV.`],
            sense: `The extra proton gets pushed by all ${Z - 1} others, so this is a good deal more than the 1 MeV of a single proton.`,
            because: `Do it in two steps. First swap a neutron for a proton with its charge switched off, and you go down by 1.29. Then switch the charge on, and you go up past the start, to ${seen} above it. The climb is the sum of the two.`,
          };
        },
        () => ({
          question: "A helium nucleus has twice the charge of a proton, and it's 4 times as heavy. Somebody says: “Energy goes as the square of the charge, and 2² is 4. So mass is field energy after all!” How do you test this?",
          right: ["Weigh heavy hydrogen, with a proton's charge", "The idea says that the same charge means about the same mass. But heavy hydrogen has twice the mass of a proton. So the 4 was a coincidence."],
          wrong: [["No test is needed, because the numbers agree", "One match can be luck. You test an idea where it could go wrong.", "does-not-decide"], ["Measure the mass of helium more precisely", "It's 3.97 times the proton, and a few more digits won't help. The question is whether the rule works anywhere else.", "does-not-decide"]],
          solution: ["Ask what the idea rules out: the same charge with a different mass.", "A nucleus of heavy hydrogen has one proton and one neutron. Its charge is 1, and its mass is twice that of a proton.", "According to the idea, it should have the mass of a proton or less, since it's larger. It doesn't, so the idea fails.", "Lithium says the same: its charge is 3, and its mass is 7, not 9."],
          sense: "Helium has two protons and two neutrons, so it has about four times the mass. That's all there is to the 4.",
          because: "Put in the numbers. The field of a helium nucleus holds only about 1.5 MeV, while the nucleus has 3,727. The squares match, but the sizes are nowhere close.",
        }),
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `The B mesons are a pair like the kaons: the neutral one has a down quark where the charged one has an up quark. Their masses are 5,279.7 and 5,279.3 MeV, almost the same. ${who} concludes that neither the field nor the quarks matter here. Is that right?`,
            right: ["No. Both matter, but here they nearly cancel", "The field makes the charged one heavier, and the quark makes the neutral one heavier. Two large effects can leave a small difference."],
            wrong: [["Yes, because if you see no effect, there isn't one", "A rope that isn't moving can still be pulled hard at both ends. No difference doesn't mean no effect.", "one-of-two"], ["Yes, because heavy particles have no electric field", "Every charge has a field, no matter how heavy it is. The field depends on charge and size, not on mass.", "field-is-all"]],
            solution: ["List the two effects. The field makes the charged one heavier.", "The down quark makes the neutral one heavier.", "In the kaons, the quarks win by 3.9 MeV. Here the size and the way the quarks move are different, and the two effects come out almost even."],
            sense: "Asking “why is there no difference?” can be more interesting than finding one.",
            because: "Both causes are at work in the kaons and in the proton and neutron. You'd need a new reason to switch them both off here, but you don't need one for them to balance.",
          };
        },
        (r) => {
          const R = r.pick([0.6, 0.66, 0.7]), U = 0.72 / R;
          return {
            question: `The charged pion is heavier than the neutral one by 4.6 MeV. A charged ball of its size, ${R} × 10⁻¹⁵ m, holds ${num(U)} MeV in its field. What's a fair conclusion?`,
            right: ["The field may well be the cause, but the picture is crude", "The sign fits, and the size is off by a factor of about four. The careful quantum calculation gets nearly all of the 4.6 MeV from electricity."],
            wrong: [["The field can't be the cause, because the numbers don't agree", "A ball of charge is a crude picture of a pion. Missing by a factor of four counts against the picture, not against the cause.", "does-not-decide"], [`So the pion must be a ball of ${num(0.72 / 4.6)} × 10⁻¹⁵ m`, "The size is measured in other ways. You can't choose it just to make the numbers work.", "field-is-all"], ["The electric law must be different for pions", "The law is the same for every charge anyone has ever tested. The weak point is the picture of a little ball.", "blames-the-sums"]],
            solution: ["Start with the sign. The charged one is heavier, just as the field demands.", `Then the size: ${num(U)} compared with 4.6 MeV. That's a few times too small, but not a thousand times.`, "A pion is two quarks moving fast, not a ball with a charged skin. So don't expect more from the picture than it can give.", "The careful quantum calculation closes the gap."],
            sense: "Part of the answer is knowing how good your picture is.",
            because: "Look at other causes. The quarks in the two pions weigh the same, so they make no difference. That leaves electricity, and the careful calculation agrees.",
          };
        },
        (r) => {
          const [a, b, share] = r.pick([["a sheet of iron", "26 protons in each nucleus", "0.2"], ["a gold ring", "79 protons in each nucleus", "0.4"]] as const);
          return {
            question: `In ${a} the atoms are neutral, so far outside there's no field. Yet there are ${b}, and the field in and around the nucleus holds energy. How does this show up on a scale?`,
            right: [`It's part of the weight, about ${share}% of it`, "All the energy inside a body is part of its mass, even a field that never gets out of the atom."],
            wrong: [["Not at all, because the whole thing is neutral", "Outside the atom, the fields cancel. Close to the nucleus they don't, and energy counts wherever it is.", "field-is-all"], ["It's nearly all of the weight", "Put numbers in: at most some hundreds of MeV, compared with tens of thousands for the nucleus.", "does-not-decide"]],
            solution: ["Neutral on the outside doesn't mean there's no field inside. Near the nucleus, the field is enormous.", "Its energy goes as the square of the number of protons, over the radius of the nucleus.", `Compare that with the mass of the whole nucleus, and you get about ${share}%.`],
            sense: "Most of the rest of the mass is the energy of the strong force inside protons and neutrons.",
            because: "If you take the nucleus apart, this electric energy is released, and whatever leaves as energy is missing from the mass. When uranium splits, you can measure it.",
          };
        },
      ],
    }),
  },
  {
    id: "short-reach", name: "A field that fades, and the mass of its carrier",
    spot: "A force reaches only so far, or its carrier has a mass. You're asked about the reach, about how much is left at some distance, or about waves in a field like that.",
    teach: [
      "Look at a street lamp on a clear night. From farther away it looks weaker, but only because its light spreads out. Now add fog. The light still spreads, but each meter of fog also takes away a fraction of it. Electricity is the clear night, where φ goes as 1/r. Yukawa's field is the foggy one, e^(−μ r)/r. After one reach, 1/μ, you have 37 percent of what the clear night would give, after two you have 14, and after three you have 5.",
      "What plays the part of the fog? The mass of the carrier. A wave that travels freely in this field needs at least the energy m c², even if it hardly moves. A source at rest doesn't shake at all, so it can't supply that. Its field can't travel off as a wave, so it only leaks out a little way and dies down. The more energy is missing, the shorter that distance is.",
      "In numbers, the reach is ħ/(m c). With ħ c = 197 MeV × 10⁻¹⁵ m, you divide 197 by m c² in MeV. For 140 MeV that gives 1.4, the reach of the nuclear force. For the photon the mass is zero, so there's no fog at all.",
    ],
    see: {
      demo: { plot: "yukawafield" },
      guess: "The mass is 140 MeV, and the reach is 1.41 units. Look at what's left at distance 2, compared with no mass. Next you'll double the mass. What will happen to the reach? And will half as much be left at distance 2, or less?",
      saw: "The reach is cut in half, to 0.70. What's left drops from 24.2 to 5.9 percent, which is much less than half: it's 24.2 percent of 24.2 percent. Far out, the mass decides everything. Close in, both curves run together with the one for no mass.",
    },
    plan: [
      "Reach = 197 / (m c² in MeV), in units of 10⁻¹⁵ m. Turned around, that gives you the mass.",
      "Count how many reaches the distance is. Each one gives a factor of 0.37, and all together that's e^(−r/reach).",
      "Compared with no mass, that's all you need. Compared with another distance, 1/r comes in as well.",
      "Waves: E² = p² c² + (m c²)². Below m c² nothing travels, and the field fades.",
      "Check: heavier must mean shorter.",
    ],
    say: {
      ask: "Why does a heavy carrier give a force a short reach? You'd think a heavy thing would fly farther.",
      points: ["Sending the carrier off for good costs at least the energy m c²", "A source at rest doesn't have that energy", "So the field only leaks out a little way and fades", "The heavier the carrier, the more energy is missing, and the shorter the reach"],
      model: "It isn't like throwing something heavy. A carrier that flies away costs at least the energy m c², and a source at rest can't pay that. So its field can't travel off as a wave. It only leaks out a short way, and loses the same fraction of its strength with each step. The heavier the carrier, the more energy is missing, and the sooner the field dies down. With no mass nothing is missing, and the field reaches on and on, the way electricity does.",
    },
    step: "From the reach to the mass",
    before: { lesson: "beats", what: "how every wave comes with a particle, with E = ħ ω and p = ħ k, and how the mass changes the law for the wave" },
    make: (r, level): Made | null => {
      /** The field at distance `to`, compared with a field without mass: one small step after the other takes its share. */
      const fading = (reach: number, to: number) => { let left = 1; const n = 20000; for (let i = 0; i < n; i++) left *= 1 - to / reach / n; return left; };
      if (level === 1) {
        const [name, M] = r.pick([["The charged pion", 139.6], ["The neutral pion", 135], ["The eta particle", 548], ["The charged kaon", 493.7], ["The rho particle", 775], ["The omega particle", 783], ...[50, 60, 80, 100, 120, 160, 180, 200, 250, 300, 350, 400, 450, 600, 700, 900, 1000, 1200, 1500, 2000].map((m) => ["A new particle in somebody's theory", m] as const)] as const), L = HC / M;
        if (r.chance(0.5)) return {
          question: `${name} has m c² = ${M === 1000 ? "1,000" : num(M, 4)} MeV. If it carried a force, how far would that force reach? The reach is ħ/(m c), and ħ c = 197 MeV × 10⁻¹⁵ m.`,
          right: { value: L, why: `197 / ${num(M, 4)} = ${num(L)}, in units of 10⁻¹⁵ m.` },
          wrong: [
            { value: M / HC, why: "You divided the wrong way around. Then a heavier carrier would reach farther.", mistake: "upside-down", work: [`${num(M, 4)} / 197 = ${num(M / HC)}`] },
            { value: 2 * Math.PI * L, why: "You used Planck's constant itself. The formula has ħ, which is smaller by 2π, and the 197 already goes with ħ.", mistake: "units-slip", work: [`2π × 197 / ${num(M, 4)} = ${num(2 * Math.PI * L)}`] },
            { value: L * 1000, why: "That would be in units of 10⁻¹⁸ m. The question asks for units of 10⁻¹⁵ m.", mistake: "units-slip", work: [`197 / ${num(M, 4)} × 1,000 = ${num(L * 1000)}`] },
          ],
          typed: { unit: "× 10⁻¹⁵ m", hint: "ħ/(m c) is the same as ħ c/(m c²), and you have both of those numbers." },
          solution: ["Multiply top and bottom by c: ħ/(m c) = ħ c/(m c²).", `197 / ${num(M, 4)} = ${num(L)}, in units of 10⁻¹⁵ m.`],
          sense: `A proton has a radius of about 0.84 of these units, and the nuclear force reaches about 1.4. ${M > 145 ? "This one is heavier than the pion, so its reach is shorter." : M < 130 ? "This one is lighter than the pion, so it reaches farther." : "This is the pion itself, the carrier that Yukawa predicted."}`,
          // The borrowed energy m c² lasts for the time ħ/(m c²). How far does light get in it, in units of 10⁻¹⁵ m?
          proof: () => (6.582e-22 / M) * 2.998e23,
        };
        const reach = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.2, 1.6, 1.8, 2, 2.5, 3, 4, 5]), m = HC / reach;
        return {
          question: `A force between particles has a reach of ${reach} × 10⁻¹⁵ m. What mass must its carrier have, as m c²? Use ħ c = 197 MeV × 10⁻¹⁵ m.`,
          right: { value: m, why: `m c² = ħ c / reach = 197 / ${reach} = ${num(m)} MeV.` },
          wrong: [
            { value: HC * reach, why: "You multiplied. Then a longer reach would need a heavier carrier, and it's the other way around.", mistake: "upside-down", work: [`197 × ${reach} = ${num(HC * reach)}`] },
            { value: 2 * Math.PI * m, why: "The 197 goes with ħ, so you don't need a 2π.", mistake: "units-slip", work: [`2π × 197 / ${reach} = ${num(2 * Math.PI * m)}`] },
            { value: reach / HC, why: "You flipped the fraction, so this is one over the energy. In MeV, the mass has to be far larger.", mistake: "upside-down", work: [`${reach} / 197 = ${num(reach / HC)}`] },
          ],
          typed: { unit: "MeV", hint: "The reach is ħ c/(m c²). Solve for m c²." },
          solution: ["The reach is ħ c/(m c²).", `Swap the two: m c² = ħ c/reach = 197 / ${reach} = ${num(m)} MeV.`],
          sense: `An electron has 0.511 MeV, a pion 140, and a proton 938. A reach of 1.4 needs 140, so ${reach < 1.4 ? "a shorter one needs more" : "a longer one needs less"}.`,
          proof: () => solve((x) => (6.582e-22 / x) * 2.998e23 - reach, 0.01, 1e5) * (HC / 197.33),
        };
      }
      if (level === 2) {
        const M = r.pick([50, 80, 100, 140, 160, 200, 250, 300, 400, 500, 600, 800]), L = HC / M, kind = r.int(0, 2);
        if (kind === 0) {
          const d = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), share = 100 * Math.exp(-d / L);
          if (share < 0.05 || share > 92) return null;
          return {
            question: `A field has carriers of ${M} MeV. How strong is it at a distance of ${d} × 10⁻¹⁵ m, as a percentage of a field from the same source whose carriers have no mass? Use ħ c = 197 MeV × 10⁻¹⁵ m.`,
            right: { value: share, why: `The reach is 197 / ${M} = ${num(L)}. The distance is ${num(d / L)} times that, and e^(−${num(d / L)}) = ${num(share / 100)}.` },
            wrong: [
              { value: share / d, why: "You also divided by r. But the field without mass has the same 1/r, so it cancels when you compare them.", mistake: "one-of-two", work: [`e^(−${num(d / L)}) / ${d} = ${num(share / d / 100)}`] },
              { value: 100 - (100 * d) / L, why: "You let it drop in a straight line. But each step takes a fraction of what's left, so it never reaches zero.", mistake: "grows-evenly", work: [`1 − ${d} / ${num(L)} = ${num(1 - d / L)}`] },
              { value: 100 - share, why: "That's how much is lost. The question asks how strong the field still is.", mistake: "stopped-early", work: [`1 − ${num(share / 100)} = ${num(1 - share / 100)}`] },
              { value: (100 * L) / d, why: `At one reach 37% is left, not 100%. And the fading goes as a power of e.`, mistake: "reach-is-edge", work: [`${num(L)} / ${d} = ${num(L / d)}`] },
            ].filter((w) => w.value > 0 && w.value < 100),
            typed: { unit: "%", hint: "First find the reach, then count how many reaches the distance is. Each one leaves 37%." },
            solution: [`The reach is 197 / ${M} = ${num(L)}, in units of 10⁻¹⁵ m.`, `${d} / ${num(L)} = ${num(d / L)} reaches.`, "Both fields spread as 1/r, so that part is the same for both. The mass brings in the factor e^(−r/reach).", `e^(−${num(d / L)}) = ${num(share / 100)}, so ${num(share)}%.`],
            sense: `At one reach it would be 37%, at two 14%, and at three 5%.`,
            proof: () => 100 * fading(L, d),
          };
        }
        if (kind === 1) {
          const near = r.pick([0.5, 1, 1.5, 2]), n = r.pick([2, 3, 4]), far = near * n, factor = n * Math.exp((far - near) / L);
          if (factor > 5000) return null;
          return {
            question: `The carriers of a field have ${M} MeV. How many times weaker is the field φ = A e^(−μ r)/r at ${far} × 10⁻¹⁵ m than at ${near} × 10⁻¹⁵ m? Use ħ c = 197 MeV × 10⁻¹⁵ m.`,
            right: { value: factor, why: `Spreading makes it ${n} times weaker. Fading, with e^(${num((far - near) / L)}), makes it another ${num(Math.exp((far - near) / L))} times weaker.` },
            wrong: [
              { value: n, why: "That's the spreading, as in electricity. But this field fades as well.", mistake: "one-of-two", work: [`${far} / ${near} = ${n}`] },
              { value: Math.exp((far - near) / L), why: `That's the fading. The field also spreads, which gives another factor of ${n}.`, mistake: "one-of-two", work: [`e^(${num((far - near) / L)}) = ${num(Math.exp((far - near) / L))}`] },
              { value: n * Math.exp(far / L), why: `You counted the fading all the way from the source. But part of it has already happened by the near spot.`, mistake: "one-of-two", work: [`${n} × e^(${num(far / L)}) = ${num(n * Math.exp(far / L))}`] },
            ],
            typed: { unit: "times", hint: "Two things make it weaker: 1/r, and a factor of 0.37 for each reach between the near spot and the far one." },
            solution: [`The reach is 197 / ${M} = ${num(L)}, in units of 10⁻¹⁵ m.`, `Spreading: ${far} is ${n} times as far, so 1/r is ${n} times smaller.`, `Fading: from ${near} to ${far} the field fades over ${num(far - near)} / ${num(L)} = ${num((far - near) / L)} times the reach. That makes it e^(${num((far - near) / L)}) = ${num(Math.exp((far - near) / L))} times weaker.`, `Both together: ${n} × ${num(Math.exp((far - near) / L))} = ${num(factor)}.`],
            sense: `Over the same distance, electricity would lose only a factor of ${n}.`,
            proof: () => fading(L, near) / near / (fading(L, far) / far),
          };
        }
        const left = r.pick([1, 2, 5, 10, 20, 50]), r1 = L * Math.log(100 / left);
        return {
          question: `The carriers of a field have ${M} MeV. At what distance is it down to ${left}% of a field from the same source whose carriers have no mass? Use ħ c = 197 MeV × 10⁻¹⁵ m.`,
          right: { value: r1, why: `e^(−r/reach) = ${left / 100} at ${num(Math.log(100 / left))} times the reach, and the reach is ${num(L)}.` },
          wrong: [
            { value: L, why: "That's one reach, where 37% is left.", mistake: "reach-is-edge", work: [`197 / ${M} = ${num(L)}`] },
            { value: (L * (100 - left)) / 63.2, why: "You let the field lose the same amount over each stretch. But it loses the same fraction of what's left.", mistake: "grows-evenly", work: [`${100 - left} / 63.2 = ${num((100 - left) / 63.2)} reaches`] },
            { value: Math.log(100 / left), why: `That's how many reaches it takes. One reach is ${num(L)} × 10⁻¹⁵ m.`, mistake: "stopped-early", work: [`e^(−${num(Math.log(100 / left))}) = ${left / 100}`] },
          ],
          typed: { unit: "× 10⁻¹⁵ m", hint: `How many reaches does it take until only ${left}% is left? A factor of 10 takes 2.30 reaches, and a factor of 2 takes 0.693.` },
          solution: [`The reach is 197 / ${M} = ${num(L)}, in units of 10⁻¹⁵ m.`, "Both fields spread as 1/r, so only the fading counts, e^(−r/reach).", `That's ${left / 100} when r/reach = ${num(Math.log(100 / left))}.`, `${num(Math.log(100 / left))} × ${num(L)} = ${num(r1)}.`],
          sense: "The field has no edge. You can always go farther and find a little less.",
          proof: () => { let f = 1, x = 0; const dx = L / 20000; while (f > left / 100) { f *= 1 - 1 / 20000; x += dx; } return x; },
        };
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const [a, b, c] = r.pick(TRIPLES), k = r.pick([5, 10, 20, 30, 40]), M = c * k, E = a * k, value = HC / (b * k);
        if (M > 1000 || M < 40) return null;
        return {
          question: `The carriers of a field have m c² = ${num(M)} MeV. The source isn't at rest but shakes, with ħ ω = ${E} MeV. That isn't enough to send out waves, so the field still fades. How far does it reach now, until only 37% is left compared with 1/r? Use ω² = c² k² + c² μ² and ħ c = 197 MeV × 10⁻¹⁵ m.`,
          right: { value, why: `What's missing is √(${num(M)}² − ${E}²) = ${num(b * k)} MeV, and 197 / ${num(b * k)} = ${num(value)}.` },
          wrong: [
            { value: HC / M, why: "That's the reach for a source at rest. The shaking pays part of the price, so the field gets farther out.", mistake: "one-of-two", work: [`197 / ${num(M)} = ${num(HC / M)}`] },
            { value: HC / (M - E), why: "You just subtracted the energies. But in the formula they're squared.", mistake: "grows-evenly", work: [`${num(M)} − ${E} = ${num(M - E)}`, `197 / ${num(M - E)} = ${num(HC / (M - E))}`] },
            { value: HC / Math.hypot(M, E), why: "You added the squares. But the shaking helps the field get out, so its square has to be subtracted.", mistake: "wrong-way", work: [`√(${num(M)}² + ${E}²) = ${num(Math.hypot(M, E), 4)}`, `197 / ${num(Math.hypot(M, E), 4)} = ${num(HC / Math.hypot(M, E))}`] },
          ],
          typed: { unit: "× 10⁻¹⁵ m", hint: "Multiply the law by ħ² and solve for (ħ c k)². It comes out negative. What does its size tell you about the fading?" },
          solution: ["Multiply the law for the waves by ħ²: (ħ ω)² = (ħ c k)² + (m c²)².", `(ħ c k)² = ${E}² − ${num(M)}² = −${num((b * k) ** 2)}. That's negative, so no wave travels, and the field fades as e^(−κ r) with ħ c κ = √${num((b * k) ** 2)} = ${num(b * k)} MeV.`, `The reach is 1/κ = 197 / ${num(b * k)} = ${num(value)}, in units of 10⁻¹⁵ m.`],
          sense: `At rest it would be ${num(HC / M)}. The closer the shaking gets to ${num(M)} MeV, the farther out the field gets, and above ${num(M)} MeV it travels off as a wave.`,
          // Put e^(−κ r) into the field equation and look for the κ that fits, with the slopes taken by small steps.
          proof: () => { const want = (M * M - E * E) / (HC * HC), bend = (q: number) => { const h = 1e-3 / q, f = (x: number) => Math.exp(-q * x); return (f(1 + h) - 2 * f(1) + f(1 - h)) / (h * h) / f(1); }; return 1 / solve((q) => bend(q) - want, 1e-3, 50); },
        };
      }
      if (kind === 1) {
        const [a, b, c] = r.pick(TRIPLES), k = r.pick([5, 10, 20, 30, 40]), M = b * k, E = c * k, value = (2 * Math.PI * HC) / (a * k);
        if (M > 1000 || M < 40) return null;
        return {
          question: `The carriers of a field have m c² = ${num(M)} MeV. A wave in this field has ħ ω = ${num(E)} MeV. How far is it from crest to crest? Use E² = p² c² + (m c²)², p = ħ k and ħ c = 197 MeV × 10⁻¹⁵ m.`,
          right: { value, why: `p c = √(${num(E)}² − ${num(M)}²) = ${num(a * k)} MeV, and the wavelength is 2π × 197 / ${num(a * k)} = ${num(value)}.` },
          wrong: [
            { value: (2 * Math.PI * HC) / E, why: "That's right for light, where all the energy goes into p c. Here, part of it goes into the mass.", mistake: "one-of-two", work: [`2π × 197 / ${num(E)} = ${num((2 * Math.PI * HC) / E)}`] },
            { value: HC / (a * k), why: "That's 1/k. From crest to crest the wave goes through 2π radians, so you need another factor of 2π.", mistake: "stopped-early", work: [`197 / ${num(a * k)} = ${num(HC / (a * k))}`] },
            { value: (2 * Math.PI * HC) / (E - M), why: "You just subtracted the mass. But in the formula the energies are squared.", mistake: "grows-evenly", work: [`${num(E)} − ${num(M)} = ${num(E - M)}`, `2π × 197 / ${num(E - M)} = ${num((2 * Math.PI * HC) / (E - M))}`] },
          ],
          typed: { unit: "× 10⁻¹⁵ m", hint: "First find p c. Then use ħ c k = p c, and the wavelength is 2π/k." },
          solution: [`p² c² = ${num(E)}² − ${num(M)}² = ${num((a * k) ** 2)}, so p c = ${num(a * k)} MeV.`, `With p = ħ k, we get k = ${num(a * k)} / 197 = ${num((a * k) / HC, 4)} radians for each 10⁻¹⁵ m.`, `From crest to crest is 2π radians, so 2π / ${num((a * k) / HC, 4)} = ${num(value)}, in units of 10⁻¹⁵ m.`],
          sense: `A light wave with this energy would be shorter, ${num((2 * Math.PI * HC) / E)}. The mass uses up part of the energy, which leaves less for the momentum.`,
          // Test in the wave rule itself: with this wavelength ω² must be c² k² + c² μ².
          proof: () => solve((l) => E * E - ((2 * Math.PI * HC) / l) ** 2 - M * M, 0.001, 1e5),
        };
      }
      if (kind === 2) {
        const M = r.pick([80, 100, 140, 160, 200, 250, 300]), L = HC / M, d = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4]), x = d / L, value = 100 * (1 + x) * Math.exp(-x);
        if (x > 6) return null;
        return {
          question: `The force from a field comes from the slope of φ. Take φ = A e^(−μ r)/r with carriers of ${M} MeV. How strong is the force at ${d} × 10⁻¹⁵ m, as a percentage of the force A/r² you'd have without a mass? Use ħ c = 197 MeV × 10⁻¹⁵ m.`,
          right: { value, why: `The slope has two terms, and together they give the fraction (1 + r/reach) e^(−r/reach). With r/reach = ${num(x)}, that's ${num(value / 100)}.` },
          wrong: [
            { value: 100 * Math.exp(-x), why: "That's what's left of φ. But the force is its slope, and the fading adds to the slope.", mistake: "one-of-two", work: [`e^(−${num(x)}) = ${num(Math.exp(-x))}`] },
            { value: 100 * x * Math.exp(-x), why: "That's the part of the slope that comes from the fading. The part that comes from 1/r is missing.", mistake: "one-of-two", work: [`${num(x)} × e^(−${num(x)}) = ${num(x * Math.exp(-x))}`] },
            { value: 100 * (1 - x) * Math.exp(-x), why: "Both changes go downward: φ drops because it spreads, and also because it fades. So they add up.", mistake: "wrong-way", work: [`(1 − ${num(x)}) × ${num(Math.exp(-x))} = ${num((1 - x) * Math.exp(-x))}`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "%", hint: "Two things change when r grows a little: 1/r and e^(−μ r). Each gives part of the slope." },
          solution: [`The reach is 197 / ${M} = ${num(L)}, so r/reach = ${num(x)}.`, "The slope of a product has two parts. From 1/r comes −1/r², times e^(−μ r). From e^(−μ r) comes −μ e^(−μ r), times 1/r.", "Leaving out the minus sign, the force is A e^(−μ r) (1/r² + μ/r) = A/r² × (1 + μ r) e^(−μ r).", `(1 + ${num(x)}) × e^(−${num(x)}) = ${num(1 + x)} × ${num(Math.exp(-x))} = ${num(value / 100)}, so ${num(value)}%.`],
          sense: `That's more than the ${num(100 * Math.exp(-x))}% that's left of φ itself, and it can never be more than 100%.`,
          proof: () => (100 * slope((q) => Math.exp(-q / L) / q, d, 1e-5)) / slope((q) => 1 / q, d, 1e-5),
        };
      }
      const [where, D] = r.pick([["Measurements of Jupiter's magnetic field show that magnetism fades no faster than usual out to", 5e8], ["The magnetic field of the solar wind shows that magnetism reaches at least", 1.5e11], ["Somebody finds a magnetic field that still obeys the usual laws at a distance of", r.pick([1e9, 2e10, 1e12, 5e12, 1e13])], ["Measurements with coils in a laboratory show no extra fading of magnetism out to", r.pick([10, 100, 1000])]] as const), m = 1.97e-7 / D, say = (x: number) => `${num(x)} eV`, far = D >= 1e6 ? `(${num(D)})` : num(D);
      return {
        question: `${where} ${num(D)} m. If photons had a mass, what's the largest m c² could be? Use ħ c = 1.97 × 10⁻⁷ eV m.`,
        right: { text: say(m), value: say(m), why: `The reach ħ c/(m c²) must be at least ${num(D)} m, so m c² is at most 1.97 × 10⁻⁷ / ${far}.` },
        wrong: [
          { text: say(1.97e-7 * D), value: say(1.97e-7 * D), why: "You multiplied. But a longer reach has to mean a lighter photon.", mistake: "upside-down", work: [`1.97 × 10⁻⁷ × ${num(D)} = ${num(1.97e-7 * D)}`] },
          { text: say(m * 1e6), value: say(m * 1e6), why: "Here ħ c is given in eV, not in MeV, so there's nothing left to convert.", mistake: "units-slip", work: [`1.97 × 10⁻⁷ / ${far}, taken as MeV`] },
          { text: say(D / 1.97e-7), value: say(D / 1.97e-7), why: "The fraction is upside down. Its unit would be one over an eV, and no mass has that.", mistake: "upside-down", work: [`${num(D)} / (1.97 × 10⁻⁷) = ${num(D / 1.97e-7)}`] },
        ],
        solution: ["If photons had a mass, a steady field would fade beyond the reach ħ c/(m c²).", `Nobody sees any fading like that, so the reach is at least ${num(D)} m.`, `So m c² is at most 1.97 × 10⁻⁷ / ${far} = ${num(m)} eV.`],
        sense: "The lightest particles known to have mass, the neutrinos, have less than about 1 eV. Light is far below that, and most likely it has no mass at all.",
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
      solution: ["Outside the ball, the field is that of a point charge, no matter how big the ball is. So nothing changes far away.", "When the ball shrinks, some of the space that was inside is now outside. It had no field before, and now it does.", "This new space is closest to the charge, where the field is stronger than anywhere else.", "So every time you halve the radius, you add a layer with more energy than the one before, and the total doubles."],
      sense: "It fits with the work you'd have to do. All the parts of the charge repel each other, and pressing them closer together costs energy.",
      options: [null, { mistake: "bigger-is-more", work: ["More energy, so something must have been added", "What could that be? It must be charge"] }, { mistake: "bigger-is-more", work: ["More energy, so the field must fill more space"] }],
    },
    // The field energy of an electron as a ball of 10⁻¹⁸ m.
    i4ns73: {
      idea: "field-energy", level: 2,
      solution: ["The energy in the field is U = ½ × q²/(4π ε₀) / R.", "For an electron, q²/(4π ε₀) = 1.44 MeV × 10⁻¹⁵ m, and R is 10⁻¹⁸ m.", "10⁻¹⁵ divided by 10⁻¹⁸ is 1,000.", "So U = ½ × 1.44 × 1,000 = 720 MeV."],
      sense: "The whole electron has 0.511 MeV, and the field alone would have 1,400 times as much. So this picture of a ball can't be right.",
      typed: [
        { value: 1440, why: "The ½ is missing. The energy in the field is half of 1.44 × 10⁻¹⁵ / R.", mistake: "wrong-fraction", work: ["1.44 × 10⁻¹⁵ / 10⁻¹⁸ = 1,440"] },
        { value: 960, why: "The ⅔ goes with the mass you find from the momentum. For the energy in the field, it's ½.", mistake: "wrong-fraction", work: ["⅔ × 1.44 × 1,000 = 960"] },
        { value: 0.72, why: "You left out the powers of ten. 10⁻¹⁵ divided by 10⁻¹⁸ is 1,000, not 1.", mistake: "units-slip", work: ["½ × 1.44 = 0.72"] },
        { value: 0.00072, why: "You flipped the powers of ten. A smaller ball has more energy in its field.", mistake: "upside-down", work: ["½ × 1.44 / 1,000 = 0.00072"] },
      ],
    },
    // R of the electron if all its mass were field mass.
    "9u9rns": {
      idea: "field-mass", level: 2,
      solution: ["The mass you find from the momentum of the field is m c² = ⅔ × 1.44 MeV × 10⁻¹⁵ m / R.", "This time you know the mass and want R. Swap the two: R = ⅔ × 1.44 × 10⁻¹⁵ m / (m c²).", "⅔ × 1.44 = 0.96, and 0.96 / 0.511 = 1.88.", "So R = 1.88 × 10⁻¹⁵ m."],
      sense: "That's about the size of a small nucleus. But electrons that hit each other hard show no size at all, down to 10⁻¹⁸ m.",
      typed: [
        { value: 1.41, why: "You used ½, the fraction for the energy in the field. This formula comes from the momentum, so it's ⅔.", mistake: "wrong-fraction", work: ["½ × 1.44 / 0.511 = 1.41"] },
        { value: 2.82, why: "The ⅔ is missing. What you found is the classical electron radius, where people leave the fraction out on purpose.", mistake: "wrong-fraction", work: ["1.44 / 0.511 = 2.82"] },
        { value: 0.532, why: "The fraction is upside down. A heavier particle would have to be a smaller ball, so the mass goes on the bottom.", mistake: "upside-down", work: ["0.511 / 0.96 = 0.532"] },
        { value: 0.491, why: "You multiplied by the mass. To get R alone, you have to divide by it.", mistake: "upside-down", work: ["0.96 × 0.511 = 0.491"] },
      ],
    },
    // What does the odd factor 4/3 tell us?
    pcdvs6: {
      idea: "the-glue", level: 1,
      solution: ["The energy of the field gives the mass U/c², and its momentum gives (4/3) U/c². Both calculations are right.", "But they're about the field alone, and a ball can't be made only of field. Its charge repels itself, so it would fly apart.", "Whatever holds the ball together also has energy, a third of U, and it adds no momentum.", "So for the whole ball, energy and momentum both give 4/3 of U/c²."],
      sense: "Light in a box shows the same odd third. There the walls hold it in, and once you count the walls, everything fits.",
      options: [{ mistake: "blames-the-sums", work: ["Two results for one mass", "So one of the calculations must start from a wrong equation"] }, { mistake: "field-is-all", work: ["The field is the whole ball", "Its energy and its mass don't fit together", "So energy and mass aren't related here"] }, null],
    },
    // A shell got a short kick and has coasted since.
    "13jp28d": {
      idea: "self-push", level: 1,
      solution: ["The push on itself is the strength of the ball times (velocity a moment ago − velocity now). The moment is 2R/c, the time light needs to cross it.", "The kick is long over. So a moment ago, the ball had the same velocity as now.", "The difference is zero, and so is the push."],
      sense: "Ride along with the shell. For you it's at rest, and every direction looks the same, so there's no direction it could push itself in.",
      options: [{ mistake: "motion-is-braked", work: ["It moves, so it must be held back"] }, null, { mistake: "news-is-fresh", work: ["The field is still there, just as it was during the kick", "So it pushes just as hard"] }],
    },
    // An electron should not act on itself. What is wrong with that?
    elktva: {
      idea: "push-parts", level: 2,
      solution: ["The push of a charge on itself has several parts, and they all come from one formula.", "One of them grows without limit as the ball shrinks. That's the infinite mass, and it would be nice to get rid of it.", "But another part doesn't depend on the size at all. It's the drag on a charge that gives off light.", "Light carries energy away, so this drag has to be there. If you cross out the whole push, nothing pays for the light."],
      sense: "The charges in a radio antenna feel this drag all the time. That's why the transmitter needs power.",
      options: [{ mistake: "parts-alike", work: ["The push gives nonsense", "So all of it can go"] }, null, { mistake: "field-is-all", work: ["All mass is field mass", "No push from the field, so no mass"] }],
    },
    // Where does the drag come from in the idea of Wheeler and Feynman?
    "1vpj6yy": {
      idea: "repairs", level: 1,
      solution: ["In this theory, a charge never pushes on itself. So every push on it has to come from other charges.", "When you shake it, its light will be absorbed by matter somewhere. That matter reacts, and half of its action runs ahead of time.", "Part of all those reactions arrives at the very moment you shake, and together they add up to the right drag."],
      sense: "Light carries energy away, so there has to be some drag. If the charge doesn't make it, that leaves only the other charges.",
      options: [{ mistake: "motion-is-braked", work: ["Something in space must hold it back"] }, null, { mistake: "parts-alike", work: ["No push on itself", "So the drag is gone together with the infinite mass"] }],
    },
    // What does it mean that a theory gives infinity here?
    "19s92m8": {
      idea: "repairs", level: 1,
      solution: ["You can weigh an electron, and it's 9 × 10⁻³¹ kg. So nature isn't infinite here.", "People have done the calculation many times and in several ways, and the equations work in every motor and radio. So neither one is wrong.", "That leaves one thing: we're using the theory at a distance of zero, where nobody has ever tested it.", "It fails there, and infinity is how it lets us know."],
      sense: "Other theories do the same at their limits. The formula for a whirlpool gives infinite speed in the middle, where there's really just a hole.",
      options: [{ mistake: "infinity-is-real", work: ["The theory is right everywhere else", "So this must be true as well"] }, null, { mistake: "blames-the-sums", work: ["A result like this can't be right", "So somebody made a mistake"] }],
    },
    // Which fact about the muon speaks most clearly against the idea?
    "1gfgrnr": {
      idea: "twins", level: 1,
      solution: ["First say what the idea demands: the same charge makes the same field, so the same energy and the same mass.", "Then look for a fact that breaks it. The muon has the electron's charge, but 207 times its mass.", "You could save the idea only by making the muon a ball 207 times smaller, just for this purpose. Nothing we've seen shows a size like that.", "The muon's short life and the fact that it's charged don't touch the idea."],
      sense: "A fact decides only if it would be different in a world where the idea was right.",
      options: [{ mistake: "does-not-decide", work: ["The electron lives forever, and the muon doesn't", "So they must be made differently"] }, { mistake: "does-not-decide", work: ["Both are charged", "So that must be what counts"] }, null],
    },
    // The reach of the weak force.
    "16u6xj2": {
      idea: "short-reach", level: 2,
      solution: ["The reach is ħ/(m c), which is the same as ħ c/(m c²).", "197 MeV × 10⁻¹⁵ m divided by 80,400 MeV is 0.00245 × 10⁻¹⁵ m.", "One unit of 10⁻¹⁵ m is 1,000 units of 10⁻¹⁸ m.", "So the reach is 2.45 × 10⁻¹⁸ m."],
      sense: "The pion, with its 140 MeV, reaches 1.4 × 10⁻¹⁵ m. The W is about 570 times as heavy, so its reach is 570 times shorter.",
      typed: [
        { value: 0.00245, why: "That's in units of 10⁻¹⁵ m. The question asks for units of 10⁻¹⁸ m, which are a thousand times smaller.", mistake: "units-slip", work: ["197 / 80,400 = 0.00245"] },
        { value: 408, why: "The fraction is upside down. Then a heavier carrier would reach farther.", mistake: "upside-down", work: ["80,400 / 197 = 408"] },
        { value: 15.4, why: "You used Planck's constant itself. The formula has ħ, and the 197 already goes with ħ.", mistake: "units-slip", work: ["2π × 197 / 80,400 × 1,000 = 15.4"] },
        { value: 0.00000245, why: "You divided by 1,000 to change the unit. But the new unit is smaller, so there must be more of them.", mistake: "units-slip", work: ["0.00245 / 1,000 = 0.00000245"] },
      ],
    },
  },
};
