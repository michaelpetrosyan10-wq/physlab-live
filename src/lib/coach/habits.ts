/** The kinds of slips that turn up all over physics, in plain words. */
import type { Habit } from "./types";

export const HABITS: Record<Habit, { name: string; /** What it looks like. */ looks: string; /** What to do every time. */ cure: string }> = {
  everyday: { name: "Trusting everyday experience too far", looks: "What you see every day has friction, air and the ground in it, and they hide the plain law.", cure: "Ask what else is touching or pulling the thing. Then imagine that it is gone." },
  part: { name: "Counting only a part", looks: "One force, one energy or one path is counted, and another is forgotten.", cure: "List everything that acts before you calculate, and point at each item once more at the end." },
  change: { name: "Mixing up a thing and its change", looks: "How much there is gets confused with how fast it grows or shrinks, such as speed with acceleration.", cure: "Ask: is this about how much there is now, or about how much it changes each second?" },
  names: { name: "Mixing up two quantities", looks: "Two things that go together in daily talk are taken for one, such as mass and weight, or heat and temperature.", cure: "Say the unit of each one out loud. Two things with different units are never the same thing." },
  scaling: { name: "Growing it the wrong way", looks: "Something that grows with the square, or shrinks with it, is treated as if it grew evenly.", cure: "Double one thing in the formula and work out the answer twice, before and after." },
  units: { name: "Losing the units", looks: "Kilometers meet meters, minutes meet seconds, or a power of ten slips away.", cure: "Turn everything into meters, kilograms and seconds first, and carry the units through every line." },
  direction: { name: "Losing the direction", looks: "A direction or a minus sign is dropped, or two arrows are treated as plain numbers.", cure: "Draw an arrow for everything that has a direction, and choose which way counts as plus." },
  viewpoint: { name: "Mixing two points of view", looks: "Forces on different things, or measurements by different observers, land in one calculation.", cure: "Write down whose view it is, or which single thing you are looking at, and stay with it." },
  adding: { name: "Adding the wrong things", looks: "Sizes are added where arrows have to be, or chances where amplitudes have to be.", cure: "Ask what really adds up here: the arrows, the numbers, or the squares." },
  limits: { name: "Using a rule where it does not hold", looks: "A true rule is used outside the place it was made for.", cure: "Say the condition along with the rule: \"for small swings\", \"far below the speed of light\"." },
  cause: { name: "Turning cause and effect around", looks: "What happens afterwards is taken for the reason, or a name is taken for an explanation.", cure: "Tell it as a story in time: first this, therefore that." },
  picture: { name: "Taking a picture too literally", looks: "A helpful picture, such as a tiny ball or a wave in water, is trusted in a place where it no longer fits.", cure: "Ask what was really measured. The picture may go. The measurement stays." },
  reading: { name: "Answering another question", looks: "What you found is true, but it is not what was asked, or a graph was read from the wrong axis.", cure: "Read the last sentence once more and say in your own words what it wants." },
  sums: { name: "Slipping in the arithmetic", looks: "The thinking is right and one small calculation is not.", cure: "Estimate the answer with round numbers first. Then you notice when the exact one is off." },
};
