/** The nine experiments added for the full first-year course. */
import {
  centripetalForce, circularPeriod, circularSpeed, collisionTime, criticalAngle, escapeSpeed,
  keplerPeriod, lensImage, measureOrbitPeriod, measurePendulumPeriod, measureSecondCart, refractedAngle,
  simulateCircuit, simulateCircular, simulateCollision, simulateLight, simulateMotion, simulateOrbit,
  simulatePendulum, simulateString, smallAnglePeriod, solveCircuit, stringFrequency, stringWavelength,
  velocitiesAfter, waveSpeed,
  type CircuitParams, type CircularParams, type CollisionParams, type LensParams, type MotionParams,
  type OrbitParams, type PendulumParams, type RefractionParams, type StringParams,
} from "@/lib/physics";
import { fixed } from "./format";
import type { ModuleDef } from "./types";

const deg = (radians: number) => (radians * 180) / Math.PI;
const speedOf = (f: { vx: number; vy: number }) => Math.hypot(f.vx, f.vy);

const motion: ModuleDef = {
  id: "motion", topic: "Motion", title: "Motion in a straight line", shortTitle: "Speeding up",
  question: "What does acceleration really do?",
  summary: "Drive a car and see how speed and acceleration change where it ends up.",
  explain: [
    "Velocity says how fast something moves and in which direction. Acceleration says how quickly the velocity itself is changing.",
    "With steady acceleration the car covers more ground every second, so the distance grows faster and faster. If the acceleration points against the motion, the car slows, stops and comes back.",
  ],
  params: [
    { key: "velocity", label: "Starting speed", symbol: "v_0", unit: "m/s", min: -10, max: 20, step: 0.5, initial: 4, main: true },
    { key: "acceleration", label: "Acceleration", symbol: "a", unit: "m/s²", min: -5, max: 5, step: 0.1, initial: 2, main: true },
    { key: "time", label: "Time", symbol: "t", unit: "s", min: 1, max: 10, step: 0.5, initial: 5, main: true },
  ],
  presets: [
    { label: "Steady speed", params: { velocity: 6, acceleration: 0, time: 5 }, notice: "No acceleration, so the car covers the same distance every second." },
    { label: "Speeding up", params: { velocity: 0, acceleration: 3, time: 5 }, notice: "The gaps between the dots grow: each second it goes farther than the last." },
    { label: "Slow down and return", params: { velocity: 12, acceleration: -4, time: 6 }, notice: "It stops for an instant, then rolls back to where it started." },
  ],
  timeUnit: "s",
  simulate: (p) => simulateMotion(p as MotionParams),
  readings: (_p, f) => [
    { label: "Position", value: `${fixed(f.x, 1)} m` },
    { label: "Velocity", value: `${fixed(f.vx, 1)} m/s` },
  ],
  formulas: (p, f) => [
    { name: "Velocity", rule: "v = v₀ + a t", worked: `v = ${p.velocity} + ${p.acceleration} × ${fixed(f.t)} = ${fixed(f.vx)} m/s` },
    { name: "Position", rule: "x = v₀ t + ½ a t²", worked: `x = ${p.velocity} × ${fixed(f.t)} + ½ × ${p.acceleration} × ${fixed(f.t)}² = ${fixed(f.x)} m` },
  ],
  prediction: {
    label: "Final position", unit: "m", question: "How far from the start will the car finish? Ignore direction.",
    measure: (run) => Math.abs(run.frames[run.frames.length - 1].x), undefinedReason: "",
  },
  charts: [
    { id: "position", title: "Position", unit: "m", series: [{ label: "Position", symbol: "x", color: "motion", value: (f) => f.x }] },
    { id: "velocity", title: "Velocity", unit: "m/s", series: [{ label: "Velocity", symbol: "v", color: "motion", value: (f) => f.vx }] },
  ],
  columns: [["t (s)", (f) => f.t], ["x (m)", (f) => f.x], ["v (m/s)", (f) => f.vx]],
};

const circular: ModuleDef = {
  id: "circular", topic: "Motion", title: "Circular motion", shortTitle: "Going in circles",
  question: "What keeps a ball moving in a circle?",
  summary: "Swing a ball on a string and see how hard the string has to pull.",
  explain: [
    "Moving things go straight unless something pulls them aside. The string keeps pulling the ball toward the center, which bends its path into a circle.",
    "Double the speed and the pull must be four times as strong. That is why fast, tight turns are the hard ones.",
  ],
  params: [
    { key: "speed", label: "Speed", symbol: "v", unit: "m/s", min: 1, max: 10, step: 0.5, initial: 4, main: true },
    { key: "radius", label: "String length", symbol: "r", unit: "m", min: 0.5, max: 3, step: 0.1, initial: 2, main: true },
    { key: "mass", label: "Ball mass", symbol: "m", unit: "kg", min: 0.1, max: 5, step: 0.1, initial: 0.5, main: true },
  ],
  presets: [
    { label: "Gentle swing", params: { speed: 3, radius: 2, mass: 0.5 }, notice: "Slow and wide: the string barely has to pull." },
    { label: "Twice as fast", params: { speed: 6, radius: 2, mass: 0.5 }, notice: "Double the speed of the gentle swing, but four times the pull." },
    { label: "Tight turn", params: { speed: 6, radius: 1, mass: 0.5 }, notice: "Same speed on half the string: the pull doubles again." },
  ],
  timeUnit: "s",
  simulate: (p) => simulateCircular(p as CircularParams),
  readings: (p) => [
    { label: "Pull of the string", value: `${fixed(centripetalForce(p as CircularParams), 1)} N` },
    { label: "Time for one lap", value: `${fixed(circularPeriod(p as CircularParams))} s` },
  ],
  formulas: (p) => [
    { name: "Pull toward the center", rule: "F = m v² / r", worked: `F = ${p.mass} × ${p.speed}² / ${p.radius} = ${fixed(centripetalForce(p as CircularParams))} N` },
    { name: "Time for one lap", rule: "T = 2π r / v", worked: `T = 2π × ${p.radius} / ${p.speed} = ${fixed(circularPeriod(p as CircularParams))} s` },
  ],
  prediction: {
    label: "Pull", unit: "N", question: "How hard must the string pull to keep the ball in its circle?",
    measure: (_run, p) => centripetalForce(p as CircularParams), undefinedReason: "",
  },
  charts: [
    { id: "position", title: "Position", unit: "m", series: [
      { label: "Across", symbol: "x", color: "motion", value: (f) => f.x },
      { label: "Up", symbol: "y", color: "stored", value: (f) => f.y },
    ] },
    { id: "velocity", title: "Velocity", unit: "m/s", series: [
      { label: "Across", symbol: "v_x", color: "motion", value: (f) => f.vx },
      { label: "Up", symbol: "v_y", color: "stored", value: (f) => f.vy },
    ] },
  ],
  columns: [["t (s)", (f) => f.t], ["x (m)", (f) => f.x], ["y (m)", (f) => f.y], ["vx (m/s)", (f) => f.vx], ["vy (m/s)", (f) => f.vy]],
};

const pendulum: ModuleDef = {
  id: "pendulum", topic: "Energy", title: "Pendulum", shortTitle: "Pendulum",
  question: "Does a heavier pendulum swing faster?",
  summary: "Swing a weight and watch height turn into speed and back again.",
  explain: [
    "At the top of the swing the weight has stored energy from its height. On the way down that turns into speed, then back into height on the other side. The total never changes.",
    "The time for one swing depends on the length and on gravity. The weight makes no difference, which surprises almost everyone.",
  ],
  params: [
    { key: "length", label: "Length", symbol: "L", unit: "m", min: 0.2, max: 4, step: 0.1, initial: 1, main: true },
    { key: "mass", label: "Mass", symbol: "m", unit: "kg", min: 0.1, max: 10, step: 0.1, initial: 1, main: true },
    { key: "angle", label: "Release angle", symbol: "θ", unit: "°", min: 5, max: 85, step: 1, initial: 30, main: true },
    { key: "gravity", label: "Gravity", symbol: "g", unit: "m/s²", min: 1, max: 25, step: 0.01, initial: 9.81 },
  ],
  presets: [
    { label: "Ten times heavier", params: { length: 1, mass: 10, angle: 30, gravity: 9.81 }, notice: "The swing takes exactly as long as before. Mass does not matter." },
    { label: "Four times longer", params: { length: 4, mass: 1, angle: 30, gravity: 9.81 }, notice: "Four times the length, but each swing only takes twice as long." },
    { label: "On the Moon", params: { length: 1, mass: 1, angle: 30, gravity: 1.62 }, notice: "Weaker gravity pulls it back slowly, so each swing takes much longer." },
  ],
  timeUnit: "s",
  simulate: (p) => simulatePendulum(p as PendulumParams),
  readings: (_p, f) => [
    { label: "Angle", value: `${fixed(deg(f.state[0]), 0)}°` },
    { label: "Speed", value: `${fixed(speedOf(f))} m/s` },
    { label: "Height energy", value: `${fixed(f.pe)} J` },
    { label: "Movement energy", value: `${fixed(f.ke)} J` },
  ],
  formulas: (p, f) => [
    { name: "Equation of motion", rule: "θ″ = −(g / L) sin θ", worked: `θ″ = −(${p.gravity} / ${p.length}) × sin ${fixed(deg(f.state[0]), 1)}° = ${fixed(-(p.gravity / p.length) * Math.sin(f.state[0]))} rad/s²` },
    { name: "Period for small swings", rule: "T ≈ 2π √(L / g)", worked: `T ≈ 2π √(${p.length} / ${p.gravity}) = ${fixed(smallAnglePeriod(p as PendulumParams), 3)} s. Wide swings take a little longer.` },
    { name: "Energy", rule: "½ m v² + m g h = constant", worked: `${fixed(f.ke)} + ${fixed(f.pe)} = ${fixed(f.ke + f.pe)} J` },
  ],
  prediction: {
    label: "Period", unit: "s", question: "How long will one full swing, there and back, take?",
    measure: (run, p) => measurePendulumPeriod(run, p as PendulumParams),
    undefinedReason: "The pendulum did not finish a full swing.",
  },
  charts: [
    { id: "angle", title: "Angle", unit: "°", series: [{ label: "Angle", symbol: "θ", color: "motion", value: (f) => deg(f.state[0]) }] },
    { id: "energy", title: "Energy", unit: "J", series: [
      { label: "Kinetic", symbol: "KE", color: "motion", value: (f) => f.ke },
      { label: "Potential", symbol: "PE", color: "stored", value: (f) => f.pe },
    ] },
  ],
  columns: [["t (s)", (f) => f.t], ["angle (deg)", (f) => deg(f.state[0])], ["speed (m/s)", speedOf], ["KE (J)", (f) => f.ke], ["PE (J)", (f) => f.pe]],
};

const collision: ModuleDef = {
  id: "collision", topic: "Momentum", title: "Collisions and momentum", shortTitle: "Collisions",
  question: "What happens when two carts crash?",
  summary: "Crash two carts together and find out what survives the collision.",
  explain: [
    "Momentum is mass times velocity. Add up the momentum of both carts and the total is the same before and after every crash, however messy.",
    "Movement energy is different. Bouncy carts keep it, but carts that stick together lose some as heat, sound and bending.",
  ],
  params: [
    { key: "mass1", label: "Orange cart mass", symbol: "m_1", unit: "kg", min: 0.5, max: 10, step: 0.5, initial: 2, main: true },
    { key: "mass2", label: "Green cart mass", symbol: "m_2", unit: "kg", min: 0.5, max: 10, step: 0.5, initial: 2, main: true },
    { key: "bounciness", label: "Bounciness", symbol: "e", unit: "", min: 0, max: 1, step: 0.05, initial: 1, main: true },
    { key: "velocity1", label: "Orange cart velocity", symbol: "u_1", unit: "m/s", min: 0, max: 5, step: 0.1, initial: 2 },
    { key: "velocity2", label: "Green cart velocity", symbol: "u_2", unit: "m/s", min: -5, max: 3, step: 0.1, initial: 0 },
  ],
  presets: [
    { label: "Equal and bouncy", params: { mass1: 2, mass2: 2, bounciness: 1, velocity1: 2, velocity2: 0 }, notice: "The orange cart stops dead and hands all its motion to the green one." },
    { label: "Stick together", params: { mass1: 2, mass2: 2, bounciness: 0, velocity1: 2, velocity2: 0 }, notice: "Twice the mass moves at half the speed. Half the movement energy is lost." },
    { label: "Heavy hits light", params: { mass1: 8, mass2: 1, bounciness: 1, velocity1: 2, velocity2: 0 }, notice: "The light cart shoots off faster than the heavy one was ever moving." },
    { label: "Head-on", params: { mass1: 2, mass2: 2, bounciness: 0, velocity1: 2, velocity2: -2 }, notice: "Equal and opposite momentum adds up to zero, so everything stops." },
  ],
  timeUnit: "s",
  simulate: (p) => simulateCollision(p as CollisionParams),
  readings: (p, f) => [
    { label: "Orange velocity", value: `${fixed(f.state[2])} m/s` },
    { label: "Green velocity", value: `${fixed(f.state[3])} m/s` },
    { label: "Total momentum", value: `${fixed(p.mass1 * f.state[2] + p.mass2 * f.state[3])} kg·m/s` },
    { label: "Movement energy", value: `${fixed(f.ke)} J` },
  ],
  formulas: (p) => {
    const q = p as CollisionParams;
    if (collisionTime(q) === null) return [{ name: "No collision", rule: "u₁ ≤ u₂", worked: "The orange cart never catches up." }];
    const [v1, v2] = velocitiesAfter(q);
    return [
      { name: "Momentum is conserved", rule: "m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂", worked: `${p.mass1} × ${fixed(p.velocity1, 1)} + ${p.mass2} × ${fixed(p.velocity2, 1)} = ${p.mass1} × ${fixed(v1)} + ${p.mass2} × ${fixed(v2)} = ${fixed(p.mass1 * p.velocity1 + p.mass2 * p.velocity2)} kg·m/s` },
      { name: "Bounciness", rule: "v₂ − v₁ = e (u₁ − u₂)", worked: `${fixed(v2)} − ${v1 < 0 ? `(${fixed(v1)})` : fixed(v1)} = ${p.bounciness} × ${fixed(p.velocity1 - p.velocity2, 1)}` },
    ];
  },
  prediction: {
    label: "Green cart speed", unit: "m/s", question: "How fast will the green cart move after the crash? Ignore direction.",
    measure: (run, p) => {
      const v = measureSecondCart(run, p as CollisionParams);
      return v === null ? null : Math.abs(v);
    },
    undefinedReason: "The carts never met, so there was no crash.",
  },
  charts: [
    { id: "velocity", title: "Velocity", unit: "m/s", series: [
      { label: "Orange", symbol: "v_1", color: "motion", value: (f) => f.state[2] },
      { label: "Green", symbol: "v_2", color: "stored", value: (f) => f.state[3] },
    ] },
    { id: "energy", title: "Energy", unit: "J", series: [
      { label: "Kinetic", symbol: "KE", color: "motion", value: (f) => f.ke },
      { label: "Lost", symbol: "Q", color: "heat", value: (f) => f.thermal },
    ] },
  ],
  columns: [["t (s)", (f) => f.t], ["x1 (m)", (f) => f.state[0]], ["x2 (m)", (f) => f.state[1]], ["v1 (m/s)", (f) => f.state[2]], ["v2 (m/s)", (f) => f.state[3]], ["KE (J)", (f) => f.ke], ["Energy lost (J)", (f) => f.thermal]],
};

const orbit: ModuleDef = {
  id: "orbit", topic: "Gravity", title: "Gravity and orbits", shortTitle: "Orbits",
  question: "Why doesn't the Earth fall into the Sun?",
  summary: "Launch a planet and see whether it orbits, crashes or escapes.",
  explain: [
    "The Earth is falling toward the Sun all the time. It is also moving sideways so fast that it keeps missing. That is what an orbit is.",
    "Too slow and the planet dives inward. Too fast and it leaves for good. Planets farther out take longer to go around, a pattern found by Johannes Kepler in 1619.",
  ],
  params: [
    { key: "speed", label: "Launch speed", symbol: "v", unit: "km/s", min: 2, max: 60, step: 0.1, initial: 29.8, main: true },
    { key: "distance", label: "Distance from star", symbol: "r", unit: "AU", min: 0.4, max: 2, step: 0.01, initial: 1, main: true },
    { key: "starMass", label: "Star mass", symbol: "M", unit: "Suns", min: 0.2, max: 3, step: 0.1, initial: 1, main: true },
  ],
  presets: [
    { label: "Earth", params: { speed: 29.8, distance: 1, starMass: 1 }, notice: "At Earth's real speed the path is almost a perfect circle, once every 12 months." },
    { label: "Too slow", params: { speed: 18, distance: 1, starMass: 1 }, notice: "It falls inward, whips around the star at high speed and climbs back out." },
    { label: "Escape", params: { speed: 43, distance: 1, starMass: 1 }, notice: "Just past escape speed. Gravity slows it but can never bring it back." },
    { label: "Mars", params: { speed: 24.1, distance: 1.52, starMass: 1 }, notice: "Farther out and slower: one lap takes about 22 months." },
  ],
  timeUnit: "months",
  simulate: (p) => simulateOrbit(p as OrbitParams),
  readings: (p, f) => {
    const period = keplerPeriod(p as OrbitParams);
    return [
      { label: "Distance", value: `${fixed(Math.hypot(f.x, f.y))} AU` },
      { label: "Speed", value: `${fixed(speedOf(f), 1)} km/s` },
      { label: "One lap", value: period === null ? "Never returns" : `${fixed(period, 1)} months` },
    ];
  },
  formulas: (p, f) => {
    const q = p as OrbitParams;
    const period = keplerPeriod(q);
    return [
      { name: "Newton's law of gravity", rule: "a = G M / r²", worked: `At ${fixed(Math.hypot(f.x, f.y))} AU the star pulls ${fixed(p.distance ** 2 / (f.x ** 2 + f.y ** 2))} times as hard as at launch.` },
      { name: "Speed for a circle", rule: "v = √(G M / r)", worked: `${fixed(circularSpeed(q), 1)} km/s here. This launch: ${fixed(p.speed, 1)} km/s.` },
      { name: "Escape speed", rule: "v = √(2 G M / r)", worked: `${fixed(escapeSpeed(q), 1)} km/s from this distance.` },
      { name: "Kepler's third law", rule: "T² = a³ / M", worked: period === null ? "Too fast to come back, so there is no period." : `T = ${fixed(period / 12)} years, with a in AU and M in Suns.` },
    ];
  },
  prediction: {
    label: "Orbit time", unit: "months", question: "How many months will one trip around the star take?",
    measure: (run) => measureOrbitPeriod(run),
    undefinedReason: "The planet crashed, escaped or took more than 5 years, so it has no lap time here.",
  },
  charts: [
    { id: "distance", title: "Distance from star", unit: "AU", series: [{ label: "Distance", symbol: "r", color: "stored", value: (f) => Math.hypot(f.x, f.y) }] },
    { id: "speed", title: "Speed", unit: "km/s", series: [{ label: "Speed", symbol: "v", color: "motion", value: speedOf }] },
  ],
  columns: [["t (months)", (f) => f.t], ["x (AU)", (f) => f.x], ["y (AU)", (f) => f.y], ["speed (km/s)", speedOf]],
};

const waves: ModuleDef = {
  id: "waves", topic: "Waves and sound", title: "Standing waves on a string", shortTitle: "Guitar string",
  question: "How does a guitar string make different notes?",
  summary: "Tighten, shorten or change a string and see how its note changes.",
  explain: [
    "A plucked string can only vibrate in whole loops, because its ends are held still. Each pattern has its own frequency, which we hear as pitch.",
    "Tighter, shorter or thinner strings vibrate faster and sound higher. That is what tuning pegs and frets are for.",
  ],
  params: [
    { key: "tension", label: "Tightness", symbol: "T", unit: "N", min: 10, max: 200, step: 1, initial: 80, main: true },
    { key: "length", label: "String length", symbol: "L", unit: "m", min: 0.2, max: 1.5, step: 0.01, initial: 0.65, main: true },
    { key: "harmonic", label: "Loops", symbol: "n", unit: "", min: 1, max: 6, step: 1, initial: 1, main: true },
    { key: "density", label: "String thickness", symbol: "μ", unit: "g/m", min: 0.3, max: 20, step: 0.1, initial: 3 },
  ],
  presets: [
    { label: "Open string", params: { tension: 80, length: 0.65, harmonic: 1, density: 3 }, notice: "One loop: the lowest note this string can play." },
    { label: "Press halfway", params: { tension: 80, length: 0.325, harmonic: 1, density: 3 }, notice: "Half the length doubles the frequency, one octave higher." },
    { label: "Tighten it", params: { tension: 160, length: 0.65, harmonic: 1, density: 3 }, notice: "Double the tightness raises the note, but only by about 41%." },
    { label: "Three loops", params: { tension: 80, length: 0.65, harmonic: 3, density: 3 }, notice: "The still points are called nodes. Three loops give three times the frequency." },
  ],
  timeUnit: "s",
  simulate: () => simulateString(),
  readings: (p) => [
    { label: "Frequency", value: `${fixed(stringFrequency(p as StringParams), 0)} Hz` },
    { label: "Wavelength", value: `${fixed(stringWavelength(p as StringParams))} m` },
    { label: "Wave speed", value: `${fixed(waveSpeed(p as StringParams), 0)} m/s` },
  ],
  formulas: (p) => {
    const q = p as StringParams;
    return [
      { name: "Wave speed", rule: "v = √(T / μ)", worked: `v = √(${p.tension} / ${fixed(p.density / 1000, 4)}) = ${fixed(waveSpeed(q), 1)} m/s` },
      { name: "Wavelength", rule: "λ = 2L / n", worked: `λ = 2 × ${p.length} / ${p.harmonic} = ${fixed(stringWavelength(q), 3)} m` },
      { name: "Frequency", rule: "f = v / λ", worked: `f = ${fixed(waveSpeed(q), 1)} / ${fixed(stringWavelength(q), 3)} = ${fixed(stringFrequency(q), 1)} Hz` },
    ];
  },
  prediction: {
    label: "Frequency", unit: "Hz", question: "What frequency will the string vibrate at?",
    measure: (_run, p) => stringFrequency(p as StringParams), undefinedReason: "",
  },
  charts: [],
};

const circuit: ModuleDef = {
  id: "circuit", topic: "Electricity", title: "Electric circuits", shortTitle: "Circuits",
  question: "Why do bulbs dim when you add more?",
  summary: "Wire two bulbs in a row or side by side and compare how brightly they glow.",
  explain: [
    "A battery pushes charge around a loop, and each bulb resists the flow. In a row (series), the charge must pass through both, so less flows and both are dimmer.",
    "Side by side (parallel), each bulb gets its own path and the battery's full push. Homes are wired this way, so switching one lamp off leaves the rest on.",
  ],
  params: [
    { key: "parallel", label: "Wiring", symbol: "", unit: "", min: 0, max: 1, step: 1, initial: 0, main: true, choices: ["In a row (series)", "Side by side (parallel)"] },
    { key: "voltage", label: "Battery", symbol: "V", unit: "V", min: 1, max: 24, step: 0.5, initial: 9, main: true },
    { key: "resistance1", label: "Bulb 1 resistance", symbol: "R_1", unit: "Ω", min: 1, max: 50, step: 1, initial: 10, main: true },
    { key: "resistance2", label: "Bulb 2 resistance", symbol: "R_2", unit: "Ω", min: 1, max: 50, step: 1, initial: 10 },
  ],
  presets: [
    { label: "In a row", params: { parallel: 0, voltage: 9, resistance1: 10, resistance2: 10 }, notice: "The bulbs share the battery's push, so both are dim." },
    { label: "Side by side", params: { parallel: 1, voltage: 9, resistance1: 10, resistance2: 10 }, notice: "Same bulbs, but four times the total current. Both glow brightly." },
    { label: "Mismatched, in a row", params: { parallel: 0, voltage: 9, resistance1: 5, resistance2: 25 }, notice: "In a row, the bulb with more resistance is brighter." },
    { label: "Mismatched, side by side", params: { parallel: 1, voltage: 9, resistance1: 5, resistance2: 25 }, notice: "Side by side it flips: the bulb with less resistance is brighter." },
  ],
  timeUnit: "s",
  simulate: () => simulateCircuit(),
  readings: (p) => {
    const c = solveCircuit(p as CircuitParams);
    return [
      { label: "Total current", value: `${fixed(c.current)} A` },
      { label: "Total resistance", value: `${fixed(c.resistance, 1)} Ω` },
      { label: "Bulb 1 power", value: `${fixed(c.current1 * c.voltage1)} W` },
      { label: "Bulb 2 power", value: `${fixed(c.current2 * c.voltage2)} W` },
    ];
  },
  formulas: (p) => {
    const c = solveCircuit(p as CircuitParams);
    return [
      p.parallel
        ? { name: "Resistance in parallel", rule: "1/R = 1/R₁ + 1/R₂", worked: `1/R = 1/${p.resistance1} + 1/${p.resistance2}, so R = ${fixed(c.resistance)} Ω` }
        : { name: "Resistance in series", rule: "R = R₁ + R₂", worked: `R = ${p.resistance1} + ${p.resistance2} = ${fixed(c.resistance, 0)} Ω` },
      { name: "Ohm's law", rule: "I = V / R", worked: `I = ${p.voltage} / ${fixed(c.resistance)} = ${fixed(c.current)} A` },
      { name: "Power", rule: "P = V I", worked: `P = ${p.voltage} × ${fixed(c.current)} = ${fixed(c.power)} W` },
    ];
  },
  prediction: {
    label: "Total current", unit: "A", question: "How much current will flow from the battery?",
    measure: (_run, p) => solveCircuit(p as CircuitParams).current, undefinedReason: "",
  },
  charts: [],
};

/** Materials are listed by refractive index, so the slider value is the physics. */
const refraction: ModuleDef = {
  id: "refraction", topic: "Light", title: "Refraction of light", shortTitle: "Bending light",
  question: "Why does a straw look bent in water?",
  summary: "Shine a beam from one material into another and watch it bend.",
  explain: [
    "Light travels slower in water and glass than in air. When a beam crosses at an angle, the change of speed turns it.",
    "Going from water to air it bends the other way. Tilt it far enough and no light gets out at all: it is trapped inside, which is how optical fiber carries the internet.",
  ],
  params: [
    { key: "angle", label: "Beam angle", symbol: "θ_1", unit: "°", min: 0, max: 85, step: 1, initial: 45, main: true },
    { key: "index1", label: "Top material", symbol: "n_1", unit: "", min: 1, max: 2.42, step: 0.01, initial: 1, main: true },
    { key: "index2", label: "Bottom material", symbol: "n_2", unit: "", min: 1, max: 2.42, step: 0.01, initial: 1.33, main: true },
  ],
  presets: [
    { label: "Air to water", params: { angle: 45, index1: 1, index2: 1.33 }, notice: "The beam bends toward the dashed line as it slows down." },
    { label: "Air to diamond", params: { angle: 45, index1: 1, index2: 2.42 }, notice: "Diamond bends light far more. That is part of why it sparkles." },
    { label: "Water to air", params: { angle: 40, index1: 1.33, index2: 1 }, notice: "Speeding up, the beam bends away from the dashed line." },
    { label: "Trapped light", params: { angle: 60, index1: 1.5, index2: 1 }, notice: "Too slanted to escape: every bit of the light reflects back into the glass." },
  ],
  timeUnit: "s",
  simulate: () => simulateLight(),
  readings: (p) => {
    const out = refractedAngle(p as RefractionParams);
    const critical = criticalAngle(p as RefractionParams);
    return [
      { label: "Angle in", value: `${fixed(p.angle, 0)}°` },
      { label: "Angle out", value: out === null ? "All reflected" : `${fixed(out, 1)}°` },
      ...(critical === null ? [] : [{ label: "Trapped beyond", value: `${fixed(critical, 1)}°` }]),
    ];
  },
  formulas: (p) => {
    const q = p as RefractionParams;
    const out = refractedAngle(q);
    const critical = criticalAngle(q);
    return [
      { name: "Snell's law", rule: "n₁ sin θ₁ = n₂ sin θ₂", worked: out === null
        ? `sin θ₂ would be ${fixed((p.index1 * Math.sin((p.angle * Math.PI) / 180)) / p.index2)}. A sine cannot pass 1, so no light gets through.`
        : `${fixed(p.index1)} × sin ${p.angle}° = ${fixed(p.index2)} × sin ${fixed(out, 1)}°` },
      { name: "Critical angle", rule: "sin θ_c = n₂ / n₁", worked: critical === null ? "Only exists when light goes into a faster material." : `The critical angle is ${fixed(critical, 1)}° here.` },
    ];
  },
  prediction: {
    label: "Angle out", unit: "°", question: "At what angle from the dashed line will the beam leave?",
    measure: (_run, p) => refractedAngle(p as RefractionParams),
    undefinedReason: "All the light reflected, so no beam left.",
  },
  charts: [],
};

const lens: ModuleDef = {
  id: "lens", topic: "Light", title: "Lenses and images", shortTitle: "Lenses",
  question: "How does a magnifying glass work?",
  summary: "Move an object in front of a lens and see where its image appears.",
  explain: [
    "A lens bends light rays so that they meet. Where rays from one point of the object meet again, you get a sharp image of that point.",
    "Hold the object close and the rays spread apart instead. Your eye traces them back to a larger image behind the object. That is a magnifying glass.",
  ],
  params: [
    { key: "objectDistance", label: "Object distance", symbol: "d_o", unit: "cm", min: 3, max: 60, step: 0.5, initial: 30, main: true },
    { key: "focalLength", label: "Focal length", symbol: "f", unit: "cm", min: 5, max: 25, step: 0.5, initial: 10, main: true },
    { key: "diverging", label: "Lens type", symbol: "", unit: "", min: 0, max: 1, step: 1, initial: 0, main: true, choices: ["Converging", "Diverging"] },
    { key: "objectHeight", label: "Object height", symbol: "h", unit: "cm", min: 1, max: 6, step: 0.5, initial: 4 },
  ],
  presets: [
    { label: "Camera", params: { objectDistance: 40, focalLength: 10, diverging: 0 }, notice: "A small upside-down image forms behind the lens, where a camera's sensor sits." },
    { label: "Projector", params: { objectDistance: 14, focalLength: 10, diverging: 0 }, notice: "Move the object closer and the image grows and moves away, like on a screen." },
    { label: "Magnifying glass", params: { objectDistance: 6, focalLength: 10, diverging: 0 }, notice: "Inside the focal point the image is upright, larger and on the same side." },
    { label: "Nearsighted glasses", params: { objectDistance: 30, focalLength: 15, diverging: 1 }, notice: "A diverging lens always gives a smaller, closer image." },
  ],
  timeUnit: "s",
  simulate: () => simulateLight(),
  readings: (p) => {
    const image = lensImage(p as LensParams);
    if (!image) return [{ label: "Image", value: "None, rays leave parallel" }];
    return [
      { label: "Image distance", value: `${fixed(Math.abs(image.distance), 1)} cm` },
      { label: "Size", value: `${fixed(Math.abs(image.magnification))}×` },
      { label: "Image", value: image.distance > 0 ? "Real, upside down" : "Virtual, upright" },
    ];
  },
  formulas: (p) => {
    const image = lensImage(p as LensParams);
    const f = p.diverging ? -p.focalLength : p.focalLength;
    return [
      { name: "Thin lens equation", rule: "1/f = 1/d_o + 1/d_i", worked: image ? `1/${f < 0 ? `(${fixed(f, 1)})` : fixed(f, 1)} = 1/${p.objectDistance} + 1/dᵢ, so dᵢ = ${fixed(image.distance, 1)} cm` : "The object is at the focal point, so the rays never meet." },
      ...(image ? [{ name: "Magnification", rule: "m = −d_i / d_o", worked: `m = ${fixed(image.magnification)}. ${image.magnification < 0 ? "Negative means upside down." : "Positive means upright."}` }] : []),
    ];
  },
  prediction: {
    label: "Image distance", unit: "cm", question: "How far from the lens will the image be, on either side?",
    measure: (_run, p) => {
      const image = lensImage(p as LensParams);
      return image && Math.abs(image.distance);
    },
    undefinedReason: "The rays left parallel, so there is no image.",
  },
  charts: [],
};

export const COURSE = { motion, circular, pendulum, collision, orbit, waves, circuit, refraction, lens };
