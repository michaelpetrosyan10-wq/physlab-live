/**
 * The way through the course. `needs` are the lessons a lesson truly builds on;
 * `helps` are lessons it speaks of, whose result it repeats in passing.
 * Written from the lessons' own references to each other.
 */
interface Links {
  needs: string[];
  helps?: string[];
}
const on = (needs = "", helps = ""): Links => ({ needs: needs.split(" ").filter(Boolean), helps: helps.split(" ").filter(Boolean) });

const LINKS: Record<string, Links> = {
  atoms: on(),
  "what-physics-is-about": on("atoms"),
  "physics-and-other-sciences": on("atoms", "what-physics-is-about"),
  "conservation-of-energy": on("atoms"),
  "time-and-distance": on("", "what-physics-is-about"),
  probability: on("atoms", "time-and-distance"),
  gravity: on("conservation-of-energy", "time-and-distance"),
  "describing-motion": on("gravity", "time-and-distance"),
  "newtons-laws": on("describing-motion gravity"),
  momentum: on("newtons-laws"),
  vectors: on("newtons-laws momentum"),
  "kinds-of-force": on("newtons-laws vectors"),
  work: on("conservation-of-energy kinds-of-force vectors"),
  "conservative-forces": on("work"),
  "special-relativity": on("describing-motion momentum"),
  "relativistic-energy": on("special-relativity momentum"),
  "space-time": on("special-relativity relativistic-energy"),
  rotation: on("momentum vectors work"),
  "center-of-mass": on("rotation"),
  gyroscopes: on("rotation center-of-mass"),
  "harmonic-oscillator": on("newtons-laws work"),
  algebra: on("harmonic-oscillator"),
  resonance: on("harmonic-oscillator algebra"),
  transients: on("resonance"),
  "linear-systems": on("resonance transients"),
  "least-time": on("describing-motion"),
  lenses: on("least-time"),
  "electromagnetic-radiation": on("kinds-of-force harmonic-oscillator"),
  interference: on("electromagnetic-radiation algebra"),
  diffraction: on("interference"),
  "refractive-index": on("electromagnetic-radiation resonance diffraction", "interference"),
  scattering: on("refractive-index resonance", "transients"),
  polarization: on("electromagnetic-radiation refractive-index", "scattering"),
  "light-and-motion": on("electromagnetic-radiation space-time"),
  color: on("electromagnetic-radiation"),
  seeing: on("color lenses"),
  "quantum-behavior": on("interference probability", "diffraction"),
  "waves-and-particles": on("quantum-behavior diffraction"),
  gases: on("atoms momentum work"),
  "statistical-mechanics": on("gases probability"),
  "brownian-motion": on("statistical-mechanics resonance", "probability"),
  "evaporation-and-reactions": on("statistical-mechanics brownian-motion"),
  diffusion: on("gases brownian-motion"),
  "laws-of-thermodynamics": on("gases conservation-of-energy"),
  "using-thermodynamics": on("laws-of-thermodynamics", "brownian-motion"),
  "arrow-of-time": on("laws-of-thermodynamics statistical-mechanics", "probability"),
  sound: on("gases newtons-laws"),
  beats: on("sound algebra", "interference refractive-index"),
  modes: on("beats"),
  harmonics: on("modes"),
  "shock-waves": on("sound beats", "modes diffusion"),
  symmetry: on("momentum vectors rotation", "gyroscopes"),
  electromagnetism: on("kinds-of-force vectors electromagnetic-radiation"),
  fields: on("electromagnetism"),
  "flux-and-circulation": on("fields"),
  electrostatics: on("flux-and-circulation conservative-forces"),
  "gauss-law": on("electrostatics"),
  dipoles: on("gauss-law"),
  "finding-fields": on("dipoles algebra", "harmonics"),
  "electric-energy": on("gauss-law dipoles"),
  atmosphere: on("gauss-law", "electric-energy"),
  dielectrics: on("dipoles electric-energy"),
  "inside-dielectrics": on("dielectrics", "refractive-index statistical-mechanics"),
  analogies: on("dipoles dielectrics", "diffusion"),
  magnetostatics: on("electrostatics special-relativity", "space-time"),
  "magnets-and-coils": on("magnetostatics", "dipoles"),
  "vector-potential": on("magnets-and-coils quantum-behavior"),
  induction: on("magnetostatics magnets-and-coils"),
  inductance: on("induction", "vector-potential"),
  "maxwells-equations": on("electrostatics induction", "inductance"),
  "least-action": on("conservative-forces least-time", "quantum-behavior symmetry"),
  "waves-in-space": on("maxwells-equations", "sound refractive-index"),
  "moving-charges": on("waves-in-space", "vector-potential"),
  "ac-circuits": on("inductance resonance", "linear-systems"),
  cavities: on("ac-circuits maxwells-equations", "modes"),
  waveguides: on("cavities", "beats"),
  "relativity-of-fields": on("maxwells-equations space-time"),
  "fields-in-motion": on("relativity-of-fields", "moving-charges"),
  "field-energy": on("maxwells-equations electric-energy", "inductance"),
  "electromagnetic-mass": on("field-energy moving-charges", "fields-in-motion"),
  "charges-in-fields": on("magnetostatics", "relativistic-energy lenses"),
  crystals: on("diffraction", "atoms"),
  tensors: on("crystals dielectrics gyroscopes", "field-energy"),
  "dense-materials": on("inside-dielectrics refractive-index maxwells-equations"),
  reflection: on("dense-materials polarization"),
  "magnetism-of-matter": on("gyroscopes induction", "waves-and-particles"),
  paramagnetism: on("magnetism-of-matter statistical-mechanics"),
  ferromagnetism: on("paramagnetism magnets-and-coils"),
  "magnetic-materials": on("ferromagnetism"),
  elasticity: on("work", "sound"),
  "elastic-materials": on("elasticity tensors", "shock-waves"),
  "dry-water": on("flux-and-circulation", "analogies"),
  "wet-water": on("dry-water", "elastic-materials"),
  "curved-space": on("space-time gravity", "least-action tensors"),
  "the-only-mystery": on("quantum-behavior"),
  "size-of-things": on("the-only-mystery algebra", "waves-and-particles diffraction"),
  amplitudes: on("the-only-mystery algebra", "size-of-things least-action"),
  "identical-particles": on("amplitudes", "modes statistical-mechanics evaporation-and-reactions"),
  "spin-one": on("amplitudes"),
  "spin-half": on("spin-one", "identical-particles"),
  "time-and-amplitudes": on("size-of-things amplitudes", "spin-half beats space-time magnetism-of-matter"),
  hamiltonian: on("time-and-amplitudes spin-one"),
  maser: on("hamiltonian", "inside-dielectrics evaporation-and-reactions"),
  "two-states": on("hamiltonian spin-half", "maser identical-particles"),
  "more-two-states": on("two-states", "polarization"),
  hyperfine: on("more-two-states"),
  "crystal-electrons": on("two-states", "beats"),
  semiconductors: on("crystal-electrons statistical-mechanics"),
  "independent-particles": on("crystal-electrons", "identical-particles hyperfine"),
  "wave-function": on("crystal-electrons size-of-things", "harmonics"),
  "symmetry-and-conservation": on("spin-half two-states", "symmetry"),
  "angular-momentum": on("symmetry-and-conservation hyperfine"),
  "hydrogen-atom": on("wave-function identical-particles", "angular-momentum magnetism-of-matter independent-particles"),
  operators: on("wave-function symmetry-and-conservation", "angular-momentum"),
  superconductivity: on("wave-function identical-particles", "vector-potential dry-water"),
};

/**
 * The shorter way: the ideas that most of physics stands on, from atoms to
 * hydrogen. It never uses a lesson that is not on it. A test checks that.
 */
const MAIN_ROAD = new Set(
  `atoms conservation-of-energy probability gravity describing-motion newtons-laws momentum vectors kinds-of-force work
  conservative-forces special-relativity relativistic-energy harmonic-oscillator algebra resonance electromagnetic-radiation interference
  quantum-behavior gases statistical-mechanics laws-of-thermodynamics arrow-of-time sound beats modes
  electromagnetism fields flux-and-circulation electrostatics magnetostatics magnets-and-coils induction maxwells-equations
  the-only-mystery size-of-things amplitudes identical-particles spin-one spin-half time-and-amplitudes hamiltonian two-states
  crystal-electrons semiconductors wave-function hydrogen-atom`.split(/\s+/),
);

export const onMainRoad = (slug: string): boolean => MAIN_ROAD.has(slug);
export const buildsOn = (slug: string): readonly string[] => LINKS[slug]?.needs ?? [];
export const helpedBy = (slug: string): readonly string[] => LINKS[slug]?.helps ?? [];
export const linkedLessons = (): string[] => Object.keys(LINKS);

/** Everything a lesson rests on, near ones first. */
export function allBefore(slug: string): string[] {
  const found = new Set<string>();
  for (let layer = [...buildsOn(slug)]; layer.length > 0; ) {
    for (const s of layer) found.add(s);
    layer = [...new Set(layer.flatMap(buildsOn))].filter((s) => !found.has(s));
  }
  return [...found];
}

/** How many later lessons rest on each lesson, directly or through others. */
export function supports(): Map<string, number> {
  const count = new Map<string, number>();
  for (const slug of linkedLessons()) for (const before of allBefore(slug)) count.set(before, (count.get(before) ?? 0) + 1);
  return count;
}
