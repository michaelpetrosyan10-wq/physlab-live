/**
 * Every world picture, served from /art/<name>.svg. Import this only from the
 * server: the drawing code should not travel to the browser.
 */
import type { ModuleId } from "@/lib/lab/types";
import * as circuit from "./circuit";
import * as circular from "./circular";
import * as collision from "./collision";
import * as incline from "./incline";
import * as lens from "./lens";
import * as motion from "./motion";
import * as orbit from "./orbit";
import * as oscillator from "./oscillator";
import * as pendulum from "./pendulum";
import * as projectile from "./projectile";
import * as refraction from "./refraction";
import type { WorldArt } from "./types";
import * as waves from "./waves";

export const WORLD_ART: Record<ModuleId, WorldArt> = {
  motion, projectile, incline, circular, pendulum, oscillator, collision, orbit, waves, circuit, refraction, lens,
};
