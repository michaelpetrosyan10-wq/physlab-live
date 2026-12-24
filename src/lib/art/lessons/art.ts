/** Every lesson picture, served from /lessons/art/<topic>.svg. Import this only from the server. */
import { atom, chance, crystal, light, magnet, quantum, relativity, sound, space, spin } from "./indoors";
import { engine, heat, motion, power, radio, skies, slopes, storm, swing, water } from "./outdoors";
import type { Topic } from "./topics";

export const LESSON_ART: Record<Topic, () => string> = {
  heat, motion, slopes, spin, swing, space, relativity, chance, light, sky: skies, radio, sound, water, storm, magnet, power, crystal, quantum, atom, engine,
};
