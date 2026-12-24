import type { Topic } from "./topics";

/** The picture beside each lesson. A test checks that every lesson has one. */
const LESSONS_BY_TOPIC: Record<Topic, string[]> = {
  heat: ["atoms", "gases", "evaporation-and-reactions", "diffusion"],
  motion: ["describing-motion", "newtons-laws", "momentum", "vectors", "least-action"],
  slopes: ["conservation-of-energy", "kinds-of-force", "work", "conservative-forces"],
  spin: ["rotation", "center-of-mass", "gyroscopes", "spin-one", "spin-half", "angular-momentum"],
  swing: ["time-and-distance", "harmonic-oscillator", "algebra", "resonance", "transients", "linear-systems"],
  space: ["physics-and-other-sciences", "gravity", "curved-space", "hyperfine"],
  relativity: ["special-relativity", "relativistic-energy", "space-time", "light-and-motion", "relativity-of-fields", "fields-in-motion"],
  chance: ["what-physics-is-about", "probability", "brownian-motion", "identical-particles"],
  light: ["least-time", "lenses", "interference", "diffraction", "refractive-index", "polarization", "color", "seeing", "dense-materials", "reflection", "more-two-states"],
  sky: ["scattering", "statistical-mechanics", "symmetry", "fields", "symmetry-and-conservation"],
  radio: ["electromagnetic-radiation", "waves-in-space", "moving-charges", "waveguides", "maxwells-equations", "maser"],
  sound: ["sound", "beats", "modes", "harmonics", "cavities"],
  water: ["shock-waves", "flux-and-circulation", "dry-water", "wet-water"],
  storm: ["electromagnetism", "electrostatics", "gauss-law", "dipoles", "finding-fields", "electric-energy", "atmosphere", "dielectrics", "inside-dielectrics"],
  magnet: [
    "magnetostatics", "magnets-and-coils", "vector-potential", "charges-in-fields", "magnetism-of-matter", "paramagnetism", "ferromagnetism",
    "magnetic-materials", "superconductivity",
  ],
  power: ["analogies", "induction", "inductance", "ac-circuits", "field-energy"],
  crystal: ["crystals", "tensors", "elasticity", "elastic-materials", "crystal-electrons", "semiconductors"],
  quantum: ["quantum-behavior", "waves-and-particles", "the-only-mystery", "amplitudes", "time-and-amplitudes", "hamiltonian", "wave-function", "operators"],
  atom: ["electromagnetic-mass", "size-of-things", "two-states", "independent-particles", "hydrogen-atom"],
  engine: ["laws-of-thermodynamics", "using-thermodynamics", "arrow-of-time"],
};

export const LESSON_TOPIC: Readonly<Record<string, Topic>> = Object.fromEntries(
  (Object.entries(LESSONS_BY_TOPIC) as [Topic, string[]][]).flatMap(([topic, slugs]) => slugs.map((slug) => [slug, topic])),
);

export function topicOf(slug: string): Topic {
  const topic = LESSON_TOPIC[slug];
  if (!topic) throw new Error(`No picture chosen for the lesson "${slug}". Add it to src/lib/art/lessons/map.ts.`);
  return topic;
}
