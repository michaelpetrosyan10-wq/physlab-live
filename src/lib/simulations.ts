import type { ModuleId } from "@/lib/lab/modules";

export interface SimulationPage {
  slug: string;
  module: ModuleId;
  /** Search result title and description. */
  title: string;
  description: string;
}

/** Every experiment page, in the order a first-year course teaches them. */
export const SIMULATIONS: SimulationPage[] = [
  { slug: "motion-with-acceleration", module: "motion", title: "Acceleration simulator: motion in a straight line",
    description: "Free kinematics simulator. Set starting speed and acceleration, and see position and velocity graphs drawn live." },
  { slug: "projectile-motion", module: "projectile", title: "Projectile motion simulator with air resistance",
    description: "Free projectile motion simulator with air drag. Change angle, speed, mass and drag, see velocity and drag vectors, and compare with the path in a vacuum." },
  { slug: "circular-motion", module: "circular", title: "Circular motion and centripetal force simulator",
    description: "Free uniform circular motion simulator. Change speed, radius and mass, and see the centripetal force and velocity as arrows." },
  { slug: "inclined-plane-friction", module: "incline", title: "Inclined plane friction simulator with free-body diagram",
    description: "Free inclined plane simulator with a live free-body diagram. Set ramp angle, mass, static and kinetic friction, and see every force in newtons." },
  { slug: "pendulum", module: "pendulum", title: "Pendulum simulator: period, length and energy",
    description: "Free simple pendulum simulator. Test whether mass, length, angle or gravity changes the period, and watch energy change form." },
  { slug: "damped-spring-mass", module: "oscillator", title: "Damped harmonic oscillator and spring-mass simulator",
    description: "Free damped harmonic oscillator simulator. Set the spring constant, mass and damping, and see underdamped, critical and overdamped motion." },
  { slug: "collisions-momentum", module: "collision", title: "Collision simulator: elastic and inelastic momentum",
    description: "Free 1D collision simulator. Compare elastic and inelastic collisions, and check that momentum is conserved while energy may not be." },
  { slug: "gravity-orbits", module: "orbit", title: "Orbit simulator: gravity and Kepler's laws",
    description: "Free gravity and orbit simulator. Launch a planet to orbit, crash or escape, and test Kepler's third law with real solar system units." },
  { slug: "standing-waves", module: "waves", title: "Standing wave simulator: strings and harmonics",
    description: "Free standing wave simulator. Change tension, length and harmonic to see nodes, wavelength and frequency on a guitar string." },
  { slug: "series-parallel-circuits", module: "circuit", title: "Series and parallel circuit simulator",
    description: "Free circuit simulator with a battery and two bulbs. Compare series and parallel current, voltage, resistance and brightness." },
  { slug: "refraction-snells-law", module: "refraction", title: "Refraction simulator: Snell's law and total internal reflection",
    description: "Free refraction simulator. Send light between air, water, glass and diamond, and find the critical angle for total internal reflection." },
  { slug: "lenses-images", module: "lens", title: "Lens simulator: ray diagrams and images",
    description: "Free thin lens simulator with live ray diagrams. Move the object to see real and virtual images from converging and diverging lenses." },
];

export const pageFor = (module: ModuleId): SimulationPage => SIMULATIONS.find((page) => page.module === module)!;
