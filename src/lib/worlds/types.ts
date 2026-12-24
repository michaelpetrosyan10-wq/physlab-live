import { FLARE, INK } from "@/lib/art/kit";
import type { Params } from "@/lib/lab/types";

/** Every color a scene, its scenery and its controls need. */
export interface Palette {
  /** Shown behind the scenery until the picture has loaded. Match its top. */
  sky: string;
  /** The ground strip and the controls below it. White text sits on this. */
  ground: string;
  /** The lit top edge of the ground. */
  edge: string;
  /** The page header and the question, which sit on the top of the scenery. */
  title: string;
  /** Lines the canvas draws straight onto the scenery. */
  ink: string;
  /** Plates behind labels and readings, and the outline of arrows. */
  panel: string;
  /** Text on those plates. */
  label: string;
  /** The one moving thing. Orange in every world. */
  flare: string;
  /** Arrows, by meaning: movement; height, gravity and stored energy; drag and friction. */
  motion: string;
  stored: string;
  heat: string;
}

/** What the browser needs to know about a world. Kept apart from the art, which stays on the server. */
export interface WorldLook {
  /** One palette for each version of the scenery. The first is the usual one. */
  scenes: Record<string, Palette>;
  /** Chooses the version from the settings, such as Mars when gravity is weak. */
  pick?: (params: Params) => string;
  /** Height of the ground strip in pixels, if not GROUND_STRIP. Use 0 where there is no ground. */
  strip?: number;
  /** Small round pictures for presets, by preset label. SVG markup on a 56 by 56 square. */
  thumbs?: Record<string, string>;
}

/** The pictures of a world: SVG markup, drawn once when the site is built. */
export interface WorldArt {
  /** For the home page. Fills the space above the tile's caption. */
  tile: () => string;
  /** Behind the experiment, drawn on SCENERY.w by SCENERY.h. Same keys as `look.scenes`. */
  scenery: Record<string, () => string>;
}

/** Size of every experiment scenery. Its bottom edge is the ground line. */
export const SCENERY = { w: 1500, h: 520 };
/** Pixels of ground between the scenery and the controls, where distance marks go. */
export const GROUND_STRIP = 44;

const COMMON = {
  title: "#FFFFFF", ink: "#FFFFFF", panel: INK, label: "#FFFFFF", flare: FLARE,
  motion: "#FFFFFF", stored: "#8FE8F0", heat: "#FFD45E",
};

/** A palette with white text and dark label plates, unless told otherwise. */
export const palette = (own: Pick<Palette, "sky" | "ground" | "edge"> & Partial<Palette>): Palette => ({ ...COMMON, ...own });

