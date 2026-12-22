import type { ModuleId } from "@/lib/lab/modules";

export interface SimulationPage {
  slug: string;
  module: ModuleId;
  /** Page heading, also used as the link text elsewhere. */
  heading: string;
  title: string;
  description: string;
}

/** Public pages that explain one experiment each. */
export const SIMULATIONS: SimulationPage[] = [
  {
    slug: "projectile-motion",
    module: "projectile",
    heading: "Projectile motion simulator with air resistance",
    title: "Projectile motion simulator with air resistance",
    description:
      "Free projectile motion simulator with air drag. Change angle, speed, mass and drag, see velocity and drag vectors, and compare with the path in a vacuum.",
  },
  {
    slug: "inclined-plane-friction",
    module: "incline",
    heading: "Inclined plane and friction simulator",
    title: "Inclined plane friction simulator with free-body diagram",
    description:
      "Free inclined plane simulator with a live free-body diagram. Set ramp angle, mass, static and kinetic friction, and see every force in newtons.",
  },
  {
    slug: "damped-spring-mass",
    module: "oscillator",
    heading: "Damped spring-mass simulator",
    title: "Damped harmonic oscillator and spring-mass simulator",
    description:
      "Free damped harmonic oscillator simulator. Set the spring constant, mass and damping, and see underdamped, critical and overdamped motion.",
  },
];
