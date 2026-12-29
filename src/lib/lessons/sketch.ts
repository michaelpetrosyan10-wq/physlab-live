/**
 * What a sketch on the board can hold. An author gives names and numbers, and
 * the picture is computed from them (src/lib/sketch), so it cannot say anything
 * else than the text. SKETCHES.md, beside this file, shows every kind.
 *
 * Every named part of a sketch can be pointed at from a line of a `work` step:
 * `point("down")`. In a ready-made scene the names are the keys of `labels`.
 */

export type Tone = "ink" | "quiet" | "orange" | "blue" | "gold" | "green" | "pink" | "purple";
export type Side = "above" | "below" | "left" | "right" | "in";

/** A place: a name, "A~B" for the middle of two, "A~B:0.3" for three tenths of the way, or coordinates. Three of them are right, away and up. */
export type Spot = string | [x: number, y: number] | [x: number, y: number, z: number];
/** "A B C", or a list of places. */
export type Spots = string | Spot[];

interface Look {
  /** What a line of a `work` step calls this part. Without it the label is its name. Several names are written with commas between them. */
  name?: string;
  tone?: Tone;
  label?: string;
  /** Where the label stands. Without it the best free place is found. */
  side?: Side;
  /** Sets the label upright, like a word: H for heads. A letter alone leans otherwise, like a symbol. */
  plain?: boolean;
}

export type Thing =
  | "block" | "crate" | "ball" | "car" | "car-above" | "person" | "weight" | "wheel" | "boat" | "plane" | "jet" | "rocket" | "train" | "balloon"
  | "sun" | "planet" | "moon" | "lamp" | "eye" | "source" | "detector" | "magnet" | "compass" | "clock" | "flame" | "hand" | "water" | "meter" | "plate" | "mirror";

/** One thing to draw. These can be put together freely, alone or on top of a ready-made scene (`also`). */
export type Part = Look & (
  /** `is` is the length the text gives. The test compares it with the drawing. */
  | { line: Spots; is?: number; closed?: boolean; /** Colors the inside. A number is a shade of gray that is the same by day and by night: 0 is dark, 1 is light. */ fill?: boolean | number; dash?: boolean; weight?: "thin" | "normal" | "thick" | "none"; smooth?: boolean }
  | { arrow: Spots; is?: number; both?: boolean; dash?: boolean; weight?: "thin" | "normal" | "thick"; /** Bends softly through all its places. */ smooth?: boolean }
  /** The angle at the middle one of three places. A right angle gets its square. `is` in degrees. */
  | { angle: Spots; is?: number; /** How far out the arc is drawn, 1 is usual. */ out?: number }
  /** Two radii make an ellipse. `around` is the axis of a circle in space. */
  | { circle: Spot; r: number | [number, number]; turn?: number; fill?: boolean | number; dash?: boolean; around?: [number, number, number]; weight?: "thin" | "normal" | "thick" | "none" }
  /** Degrees, counted from the right and against the clock. */
  | { arc: Spot; r: number; from: number; to: number; /** Puts an arrowhead at its end. */ tip?: boolean; dash?: boolean; around?: [number, number, number]; weight?: "thin" | "normal" | "thick" }
  | { dot: Spot; /** Signs of charges, and arrows that come out of the board or go into it. */ sign?: "+" | "−" | "out" | "into"; size?: number }
  /** A distance with small bars at its ends, drawn a little beside the two places. */
  | { span: Spots; is?: number; away?: number }
  | { text: string; at: Spot; small?: boolean }
  /** A graph, such as "2 sin(x) / x". */
  | { curve: string; from: number; to: number; dash?: boolean; weight?: "thin" | "normal" | "thick" }
  /** A wave along a line, such as a photon. */
  | { wave: Spots; waves?: number; high?: number; tip?: boolean }
  | { spring: Spots; turns?: number }
  /** A floor, wall or ceiling. Its solid side is on the right as one walks along it. */
  | { ground: Spots }
  | { thing: Thing; at: Spot; size?: number; /** Degrees, against the clock. */ turn?: number; flip?: boolean }
);

interface Common {
  /** Behind how many paragraphs it stands on a phone. Put among the paragraphs of `read` and `work`, it knows by itself. */
  after?: number;
  /** More parts, in the coordinates of the scene and with its places. */
  also?: Part[];
  /** Places for `also`, and for the free kind. */
  points?: Record<string, Spot>;
  /** Set when lengths do not have the sizes that their labels say. The words are printed below: "The small step is drawn much too large." */
  rough?: string;
  /** The description, when the one that is made from the numbers needs better words. */
  alt?: string;
}

/** Other words for the labels. "" draws a part without a label. */
interface Named<K extends string> {
  labels?: Partial<Record<K, string>>;
  /** Only these parts. */
  show?: K[];
}

export interface ArrowSpec {
  label: string;
  name?: string;
  tone?: Tone;
  /** How far it reaches, right and up. Or give its size and angle. */
  to?: [number, number];
  size?: number;
  angle?: number;
}
interface Axes { names?: [string, string]; /** Degrees, against the clock. */ turn?: number; tone?: Tone }

/** Arrows from one place or tip to tail, their sum, and their parts along axes. */
export interface ArrowsSketch extends Common {
  kind: "arrows";
  arrows?: ArrowSpec[];
  /** Each starts at the tip of the one before. */
  chain?: boolean;
  /** Also each arrow from the start, dashed: the two ways around a parallelogram. */
  both?: boolean;
  /** The label of the sum. */
  sum?: string;
  /** The part of an arrow along the axes, with the labels of the two parts. The names to point at are "along" and "across". */
  split?: { of: string; labels?: [string, string]; axes?: number };
  axes?: Axes[];
  /** The angle between two arrows. An empty name means the first axis. */
  between?: { of: [string, string]; label: string }[];
  /** Many equal arrows, each turned against the last. Names: "row", "sum", "circle", "turn". */
  row?: { count: number; turn: number; label?: string };
  /** The circle that the corners of a row lie on. */
  circle?: boolean;
}

/** a × b = c in space, with the area between a and b. Names: a, b, c, area, angle. */
export interface CrossSketch extends Common, Named<"a" | "b" | "c" | "area" | "angle"> {
  kind: "cross";
  size?: [number, number];
  angle?: number;
  /** Shows the right hand beside it. */
  hand?: boolean;
}
/** The right hand: fingers around, thumb along. Names: thumb, fingers. */
export interface HandSketch extends Common, Named<"thumb" | "fingers"> {
  kind: "hand";
  /** Which way the thumb points, in degrees: 90 is up. */
  thumb?: number;
}

/** One thing and all forces on it, to scale. */
export interface ForcesSketch extends Common {
  kind: "forces";
  on: Thing;
  name?: string;
  place?: "floor" | "rope" | "elevator" | "water" | "air";
  forces: (ArrowSpec & { /** Drawn from here instead of from the middle. */ from?: "top" | "bottom" | "left" | "right" })[];
  /** Adds the sum beside the thing. Its size is computed. */
  sum?: string;
  /** Says that the forces cancel. The test adds them up. */
  balanced?: boolean;
  /** An arrow for the motion, beside the thing. */
  moves?: { label: string; angle: number };
}
/** A block on a slope, with its weight split into two parts. */
export interface RampSketch extends Common, Named<"weight" | "down" | "into" | "push" | "friction" | "angle" | "sum"> {
  kind: "ramp";
  angle: number;
  /** The friction coefficient: it sets the size of the friction, never more than is needed at rest. */
  friction?: number;
  thing?: "block" | "ball" | "car" | "crate";
}
/** A beam on a support. It tips when the twists do not cancel. Names: beam, support, load0, load1, arm0, arm1, ... */
export interface LeverSketch extends Common {
  kind: "lever";
  /** Where they hang, counted from the support, and how heavy they are. */
  loads: { at: number; weight: number; label?: string; arm?: string }[];
  /** The upward push of the support. */
  push?: string;
  /** A support at each end in place of one in the middle: give the two places. */
  supports?: [number, number];
}
/** A load on ropes over wheels. `ropes` hold it, and each pulls with the same share. */
export interface PulleySketch extends Common, Named<"load" | "pull" | "ropes"> {
  kind: "pulley";
  ropes: 1 | 2 | 3 | 4;
}
/** A block on a spring in several places, with the pull of the spring to scale. Names: rest, block, shift, pull. */
export interface SpringSketch extends Common, Named<"rest" | "shift" | "pull"> {
  kind: "spring";
  /** How far each block is from its rest place. */
  shifts: number[];
  hanging?: boolean;
}
export interface PendulumSketch extends Common, Named<"length" | "angle" | "weight" | "along" | "across" | "height" | "pull"> {
  kind: "pendulum";
  angle: number;
}
/** A disc with an axle, how it turns, and the arrow along the axle. */
export interface WheelSketch extends Common, Named<"axis" | "turning" | "push" | "radius" | "twist"> {
  kind: "wheel";
  /** Which way the axle points: up, to the side, or toward you. */
  axle?: "up" | "side" | "toward";
}
/** A wheel that rolls, with the speeds of its top, middle and bottom, and the path of a mark on its rim. */
export interface RollingSketch extends Common, Named<"top" | "middle" | "bottom" | "path"> {
  kind: "rolling";
}
/** A leaning top that circles. */
export interface TopSketch extends Common, Named<"spin" | "change" | "weight" | "circle" | "angle"> {
  kind: "top";
  lean?: number;
}

/** A path with places on it, and arrows of the velocity along it. Names: path, and each place by its label or number. */
export interface PathSketch extends Common {
  kind: "path";
  through: [number, number][];
  /** Places along the path, from 0 to 1. `velocity` is the label of an arrow, `long` its length. */
  places?: { at: number; label?: string; velocity?: string; long?: number; thing?: Thing }[];
  label?: string;
}
/** A throw: places after equal times, and the velocity with its two parts. */
export interface ThrowSketch extends Common, Named<"path" | "straight" | "fall" | "velocity" | "across" | "up"> {
  kind: "throw";
  angle: number;
  /** How many equal steps of time. */
  steps?: number;
}
/** Going around a circle: the piece of path, the two velocities, their difference, and how far one falls from the straight line. */
export interface TurnSketch extends Common, Named<"radius" | "angle" | "path" | "before" | "after" | "change" | "ahead" | "gap" | "toCenter" | "long"> {
  kind: "turn";
  /** Degrees from the first place to the second. */
  angle: number;
  thing?: Thing;
}
/** An ellipse with the Sun in one focus. Swept areas take equal times when their two numbers are equally far apart. */
export interface OrbitSketch extends Common, Named<"sun" | "planet" | "path" | "areas" | "empty" | "near" | "far"> {
  kind: "orbit";
  /** How stretched: 0 is a circle. */
  e: number;
  /** From and to, in parts of the time once around, counted from the nearest place. */
  areas?: [number, number][];
  /** Two lines from the pins to one place, given in degrees around. */
  string?: number;
}
/** A triangle with a level base. Its right angle is at the right end of the base unless `foot` moves the top. */
export interface TriangleSketch extends Common, Named<"base" | "high" | "long" | "angle" | "top"> {
  kind: "triangle";
  base: number;
  high: number;
  /** Where the top stands above the base, counted from the left end. */
  foot?: number;
  /** The same shape again, smaller or larger. Its names end in 2: base2, high2 ... */
  partner?: { scale: number; turn?: number; labels?: Partial<Record<"base" | "high" | "long" | "angle" | "top", string>> };
}

/** Graphs. Also hills and bowls of energy with a ball in them (`land`). */
export interface CurvesSketch extends Common {
  kind: "curves";
  x: [number, number];
  y: [number, number];
  /** What is counted along the bottom and upward. */
  names?: [string, string];
  /** `of` is a formula in x, such as "1 / x^2" or "exp(-x^2 / 2)". */
  curves: { of: string; label?: string; tone?: Tone; name?: string; from?: number; to?: number; dash?: boolean }[];
  /** Marks on the axes. */
  ticks?: { x?: [number, string][]; y?: [number, string][] };
  /** The steepness at one place, with a small step to the side and the rise that goes with it. Names: slope, run, rise. */
  slope?: { at: number; run: number; on?: number; labels?: [run: string, rise: string]; label?: string };
  /** The area under a curve, cut into strips if you like. Names: area, strip. */
  area?: { from: number; to: number; on?: number; label?: string; strips?: number; /** One strip that stands out, counted from 0. */ strip?: number };
  /** Places on a curve. `drop` draws lines down and to the side, with labels at the axes. */
  marks?: { x: number; on?: number; label?: string; name?: string; drop?: [string, string] }[];
  /** Horizontal lines, such as a total energy. */
  levels?: { y: number; label?: string; name?: string; tone?: Tone; from?: number; to?: number }[];
  /** Fills the ground below the first curve. */
  land?: boolean;
  /** A ball on a curve. Name: ball. */
  ball?: { x: number; on?: number; moves?: "left" | "right" };
}

export interface WaveRow {
  label?: string;
  name?: string;
  tone?: Tone;
  /** How many wavelengths fit into the picture. */
  waves?: number;
  high?: number;
  /** How far it is behind, in degrees. */
  late?: number;
  shape?: "wave" | "pulse" | "packet";
  /** Where a pulse sits, from 0 to 1. */
  place?: number;
  moves?: "left" | "right";
}
/** Waves one above the other, and what they add up to. Names: row0, row1, ..., sum, wavelength, late. */
export interface WavesSketch extends Common {
  kind: "waves";
  rows: WaveRow[];
  /** The label of the sum of all rows. */
  sum?: string;
  /** Measures one wavelength of the first row. */
  wavelength?: string;
  /** Measures how far the second row is behind the first. */
  late?: string;
}
/** A string or a pipe with a standing wave. Names: wave, still, wavelength. */
export interface StandingSketch extends Common, Named<"wave" | "still" | "half"> {
  kind: "standing";
  /** How many half waves fit. With a free end there is an odd quarter left: 0.5, 1.5, ... */
  halves: number;
  ends?: [left: "held" | "free", right: "held" | "free"];
}
/** Crests seen from above: rings around sources, or straight crests at a slant. */
export interface CrestsSketch extends Common, Named<"rings" | "wavelength" | "strong" | "silent"> {
  kind: "crests";
  sources: { at: [number, number]; label?: string; /** Degrees behind. */ late?: number }[];
  wavelength: number;
  /** The size of the water, right and up from its middle. */
  size?: [number, number];
  /** A wall below the sources: only the upper half is drawn. */
  wall?: boolean;
  /** Writes on each strong line by how many wavelengths one way is longer. Their names are m0, m1, m2 ... */
  numbers?: boolean;
}
/** Straight crests that cross at a slant, and how far apart they are along the way, along the floor and along the wall. */
export interface SlantSketch extends Common, Named<"crests" | "way" | "wavelength" | "acrossX" | "acrossY" | "angle"> {
  kind: "slant";
  /** Where the wave goes, in degrees from the right. */
  angle: number;
}
/** Rings behind something faster than its waves. With `boat` the waves lie on circles of half the size. */
export interface WakeSketch extends Common, Named<"thing" | "rings" | "edge" | "angle" | "back" | "radius" | "crests" | "way"> {
  kind: "wake";
  /** Speed of the waves over the speed of the thing. */
  ratio?: number;
  boat?: boolean;
  /** For the boat: one wave in this direction, in degrees off the path. */
  direction?: number;
}

/** A ray that meets a surface. The bent ray is computed. */
export interface SurfaceSketch extends Common, Named<"in" | "back" | "bent" | "normal" | "i" | "r" | "top" | "below" | "straight" | "backAngle" | "right"> {
  kind: "surface";
  angle: number;
  /** The index above and below. */
  n: [number, number];
  /** How the light shakes: straight out of the picture, in its plane, or both. */
  shakes?: "level" | "plane" | "both";
  /** Draws crests across the rays. */
  crests?: boolean;
}
/** A thin lens or a curved mirror with its three rays. Where the image is gets computed. */
export interface LensSketch extends Common, Named<"object" | "image" | "focus" | "f" | "far" | "near" | "straight" | "through" | "parallel"> {
  kind: "lens";
  /** Below 0 for one that spreads the light. */
  f: number;
  /** How far away the thing stands. */
  object: number;
  high?: number;
  mirror?: boolean;
}
/** Sources in a row and the way of their waves in one direction, with the extra path. */
export interface SlitsSketch extends Common, Named<"gap" | "extra" | "angle" | "ways" | "square" | "in" | "extraIn"> {
  kind: "slits";
  count?: number;
  angle: number;
  /** Light that comes in at a slant, in degrees. */
  slanted?: number;
  /** A wall far behind, and how high up on it the two ways meet. */
  wall?: { away: number; up: number; labels?: [away: string, up: string] };
}
/** Rays that bounce off the layers of a crystal, with the two extra pieces. */
export interface LayersSketch extends Common, Named<"gap" | "extra" | "angle" | "rays" | "layers" | "square"> {
  kind: "layers";
  angle: number;
  rows?: number;
}
/** Light through filters, one behind the other. The arrows behind each are computed. Names: light, filter0, filter1, ..., after0, after1, ... */
export interface FiltersSketch extends Common {
  kind: "filters";
  /** The angle of the light, or "all" for ordinary light. */
  light: number | "all";
  filters: number[];
  /** Below each filter. Unless given, the share that gets through is written there. */
  labels?: string[];
}

/** Charges with their field. Names: lines, and each charge by its label; forces, field. */
export interface ChargesSketch extends Common {
  kind: "charges";
  charges: { q: number; at: [number, number]; label?: string }[];
  show?: "lines" | "arrows" | "nothing";
  /** Arrows of the force on each charge. */
  forces?: boolean;
  /** The field at a place: one arrow for each charge, and the sum. */
  field?: { at: [number, number]; label?: string; each?: string[] };
}
/** Two plates with opposite charge. */
export interface PlatesSketch extends Common, Named<"field" | "gap" | "plus" | "minus" | "inside" | "path"> {
  kind: "plates";
  /** What fills part of the gap. */
  filling?: "insulator" | "metal";
  /** A charge that flies through and is pushed aside. */
  beam?: "+" | "−";
}
/** A closed surface around charge, and the field that comes out of it. */
export interface GaussSketch extends Common, Named<"charge" | "surface" | "field" | "radius" | "length" | "side" | "top"> {
  kind: "gauss";
  around: "point" | "wire" | "sheet";
}
/** What goes out of one point spreads over four times the area at twice the distance. */
export interface SpreadSketch extends Common, Named<"source" | "near" | "far" | "patch" | "rays"> {
  kind: "spread";
}
/** A patch held at a slant in a flow: its normal, the angle, and its shadow. */
export interface PatchSketch extends Common, Named<"flow" | "patch" | "normal" | "angle" | "shadow"> {
  kind: "patch";
  angle: number;
  /** The flow comes out of one point, as light from an eye. */
  cone?: boolean;
}
/** Once around a loop. With several cells the inner sides cancel. Names: bottom, right, top, left, loop, inside. */
export interface LoopSketch extends Common, Named<"bottom" | "right" | "top" | "left" | "inside"> {
  kind: "loop";
  cells?: [number, number];
  /** The size and direction of the flow along each side, as walked against the clock: bottom, right, top, left. */
  flow?: [number, number, number, number];
}
/** A hollow ball cut into rings, seen from the side. */
export interface ShellSketch extends Common, Named<"radius" | "x" | "ring" | "slice" | "peel" | "you" | "away" | "far" | "small"> {
  kind: "shell";
  /** Where the slice sits, as a part of the radius. */
  at: number;
  /** How far away you are, in radii. 0 leaves you out. */
  you?: number;
}
/** A flat sheet cut into rings, and a place above it. */
export interface RingsSketch extends Common, Named<"height" | "radius" | "slanted" | "ring" | "angle" | "pull" | "straight"> {
  kind: "rings";
  high?: number;
  out?: number;
}

/** Wires seen from their end, or one seen from the side. Names: each wire by its label, field, push, rings. */
export interface WiresSketch extends Common, Named<"field" | "push" | "rings" | "sum"> {
  kind: "wires";
  wires: { at: [number, number]; /** Toward you or away from you. */ flows: "out" | "into"; label?: string }[];
  /** The field at a place: one arrow for each wire, and the sum. */
  at?: [number, number];
}
/** One straight wire in space with rings of field around it. */
export interface WireSketch extends Common, Named<"current" | "field" | "radius"> {
  kind: "wire";
  hand?: boolean;
}
export interface CoilSketch extends Common, Named<"field" | "current" | "core" | "loop"> {
  kind: "coil";
  turns?: number;
  iron?: boolean;
}
/** A charge that circles in a magnetic field. */
export interface BendSketch extends Common, Named<"field" | "velocity" | "push" | "path" | "radius"> {
  kind: "bend";
  field: "out" | "into";
  charge: "+" | "−";
}
/** A loop of wire in a field: its normal, the angle, the pushes on its sides. */
export interface FrameSketch extends Common, Named<"field" | "normal" | "angle" | "current" | "push" | "axle" | "loop"> {
  kind: "frame";
  angle: number;
}

export type Device = "wire" | "battery" | "resistor" | "coil" | "capacitor" | "switch" | "box" | "lamp" | "meter" | "generator" | "diode" | "gap";
/** A circuit on a grid. */
export interface CircuitSketch extends Common {
  kind: "circuit";
  parts: { from: [number, number]; to: [number, number]; is?: Device; label?: string; name?: string; tone?: Tone; side?: Side }[];
  /** Arrows of current along a stretch of wire. */
  currents?: { at: [number, number]; angle: number; label?: string; name?: string }[];
  /** A current that runs around each window. */
  windows?: { at: [number, number]; label: string; name?: string }[];
}
/** A ladder of boxes. Names: along, down, section, end. */
export interface LadderSketch extends Common, Named<"along" | "down" | "section" | "end"> {
  kind: "ladder";
  sections: number;
  devices?: [Device, Device];
  /** Goes on without end, or stops with this box. */
  end?: "endless" | "box";
}

/** Atoms in a row, with springs between them. Names: atoms, springs, shift0, shift1, ... */
export interface RowSketch extends Common, Named<"gap" | "atoms" | "springs"> {
  kind: "row";
  count: number;
  /** How far each is out of its place. */
  shifts?: number[];
  /** Written on the atoms. */
  names?: string[];
  /** A heavier or a different one. */
  odd?: number;
  /** The ends are held by walls. */
  walls?: boolean;
}
/** A box with a gas, and a piston if you like. */
export interface GasSketch extends Common, Named<"gas" | "piston" | "push" | "area" | "others"> {
  kind: "gas";
  count: number;
  /** A second kind of atoms. */
  others?: number;
  /** How far in the piston is, from 0 to 1. */
  piston?: number;
  /** Arrows for the motion. */
  arrows?: boolean;
  /** A thin wall in the middle. */
  apart?: boolean;
}
/** A flat pattern of points, with two steps and one cell. */
export interface LatticeSketch extends Common, Named<"a" | "b" | "cell" | "lines" | "extra"> {
  kind: "lattice";
  a: [number, number];
  b: [number, number];
  /** Points across and up. */
  count?: [number, number];
  /** Another atom in each cell, as parts of the two steps. */
  extra?: [number, number];
  /** Rows of points: h steps along a and k along b between two lines, such as [1, 1]. */
  lines?: [number, number];
}
/** One cell of a crystal in space. */
export interface CellSketch extends Common, Named<"a" | "b" | "c" | "corners" | "extra" | "plane"> {
  kind: "cell";
  type: "simple" | "body" | "face" | "leaning" | "hexagon" | "thirds";
  /** Side lengths. */
  sides?: [number, number, number];
  /** Cuts the cell: through a face, a diagonal of the face, or three corners. */
  plane?: "face" | "diagonal" | "corners";
}
/** Small charge pairs or magnets, in disorder or lined up. */
export interface DipolesSketch extends Common, Named<"field" | "pairs" | "left" | "right"> {
  kind: "dipoles";
  /** 0 is a jumble, 1 all along the field. */
  order: number;
  count?: [number, number];
  magnets?: boolean;
}

/** Rungs of energy, with jumps between them. Names: each level by its label, jump0, jump1, ... */
export interface LevelsSketch extends Common {
  kind: "levels";
  levels: { energy: number; label?: string; name?: string; /** Electrons on it: 1, or 2 with opposite spins. */ holds?: number; /** Which column, from 0. */ column?: number }[];
  jumps?: { from: number; to: number; label?: string; /** Light that comes in or goes out. */ light?: string }[];
  /** Names of the columns. */
  columns?: string[];
  /** Dashed lines between two levels, by number. */
  joins?: [number, number][];
}
/** Bands of energy. Names: each band by its label, gap, jump. */
export interface BandsSketch extends Common, Named<"gap" | "jump" | "level"> {
  kind: "bands";
  bands: { from: number; to: number; label?: string; /** How much of it is full, from 0 to 1. */ full?: number }[];
  jump?: boolean;
  /** A single level inside the gap. */
  level?: number;
}
/** A wave that meets a wall higher than its energy. */
export interface BarrierSketch extends Common, Named<"wall" | "energy" | "wave" | "after" | "width"> {
  kind: "barrier";
  /** Its energy, as a part of the height of the wall. */
  energy: number;
  /** How wide the wall is, in wavelengths. */
  wide?: number;
}
/** Machines that sort a beam, one behind the other. Names: beam, machine0, machine1, ... */
export interface SortersSketch extends Common {
  kind: "sorters";
  /** `ways` are the beams inside, from the top. `open` lets these through. */
  machines: { label: string; ways: string[]; open?: string[]; tilt?: number }[];
  /** What is counted at the end. */
  end?: string;
}
/** Two states and what leads from one to the other. Names: first, second, link, back. */
export interface StatesSketch extends Common, Named<"first" | "second" | "link" | "back"> {
  kind: "states";
  /** Drawn in the two boxes. */
  arrows?: [number, number];
}

/** Bars, for chances and counts. Names: bar0, bar1, ..., level. */
export interface BarsSketch extends Common {
  kind: "bars";
  values: number[];
  names?: string[];
  /** Written on top of the bars. `true` writes the values. */
  labels?: string[] | true;
  /** A color for each bar, where the bars stand for things that have one, such as lamps. Without it all are blue. */
  tones?: Exclude<Tone, "ink">[];
  level?: { at: number; label: string };
  axis?: string;
}
/** Many dots, each at a place of chance: hits on a screen, or a cloud. */
export interface DotsSketch extends Common, Named<"dots" | "chance"> {
  kind: "dots";
  count: number;
  /** How likely a place is, as a formula in x from −3 to 3, such as "cos(3 x)^2 exp(-x^2 / 3)". */
  across?: string;
  /** Around one point in all directions, thick in the middle. */
  cloud?: boolean;
}
/** Rows of coins, such as "HTH". */
export interface CoinsSketch extends Common {
  kind: "coins";
  rows: string[];
  /** Behind each row. */
  notes?: string[];
}
/** Steps to the right (1) and to the left (−1), one below the other. Names: walk, end. */
export interface WalkSketch extends Common, Named<"walk" | "end" | "start"> {
  kind: "walk";
  steps: number[];
}

/** A map of place and time, with light at 45 degrees. Names: light, each path and event by its label, axes2. */
export interface SpacetimeSketch extends Common, Named<"x" | "t" | "x2" | "t2" | "light"> {
  kind: "spacetime";
  /** How far the map reaches. */
  size?: number;
  /** Draws the slanted axes of someone who moves at this part of the speed of light. */
  speed?: number;
  events?: { x: number; t: number; label?: string; /** Lines to the slanted axes. */ read?: boolean }[];
  paths?: { through: [x: number, t: number][]; label?: string; tone?: Tone }[];
  /** Colors the past and the future. */
  cone?: boolean;
}
/** A clock made of light that flies past. */
export interface LightclockSketch extends Common, Named<"up" | "slanted" | "along" | "rest"> {
  kind: "lightclock";
  /** As a part of the speed of light. */
  speed: number;
}

/** A pipe that gets narrower. The speeds are computed from the widths. */
export interface PipeSketch extends Common, Named<"wide" | "narrow" | "v1" | "v2" | "lines"> {
  kind: "pipe";
  widths: [number, number];
}
/** Water that flows around a ball. */
export interface AroundSketch extends Common, Named<"lines" | "ball"> {
  kind: "around";
  /** With a wake behind it. */
  wake?: boolean;
}
/** A small cube with arrows through its faces, or with the pulls on them. Names: the labels, box. */
export interface CubeSketch extends Common {
  kind: "cube";
  /** "through" for a flow, "pull" for the nine numbers of the stress. */
  show: "through" | "pull";
  /** For a flow: what goes out of each side. Below 0 it goes in. */
  flow?: Partial<Record<"left" | "right" | "front" | "back" | "top" | "bottom", [amount: number, label?: string]>>;
  /** Edges, such as Δx, Δy and Δz. */
  sides?: [string, string, string];
}

/** What leads to what. Names: step0, step1, ... */
export interface ChainSketch extends Common {
  kind: "chain";
  steps: string[];
  /** The last leads back to the first. */
  cycle?: boolean;
  /** Written beside the arrows. */
  because?: string[];
}
/** Anything that no other kind covers. The test compares lengths, angles and arrows with their labels. */
export interface FreeSketch extends Common {
  kind: "free";
  /** What it shows, for people who cannot see it: "A ladder against a wall". */
  shows: string;
  parts: Part[];
  /** How places in space are seen: turned about the upright, and from above. */
  view?: { turn: number; lift: number };
}

/** Everything but `pair`, which holds two of these. */
export type Single =
  | ArrowsSketch | CrossSketch | HandSketch | ForcesSketch | RampSketch | LeverSketch | PulleySketch | SpringSketch | PendulumSketch | WheelSketch | RollingSketch | TopSketch
  | PathSketch | ThrowSketch | TurnSketch | OrbitSketch | TriangleSketch | CurvesSketch
  | WavesSketch | StandingSketch | CrestsSketch | SlantSketch | WakeSketch
  | SurfaceSketch | LensSketch | SlitsSketch | LayersSketch | FiltersSketch
  | ChargesSketch | PlatesSketch | GaussSketch | SpreadSketch | PatchSketch | LoopSketch | ShellSketch | RingsSketch
  | WiresSketch | WireSketch | CoilSketch | BendSketch | FrameSketch | CircuitSketch | LadderSketch
  | RowSketch | GasSketch | LatticeSketch | CellSketch | DipolesSketch
  | LevelsSketch | BandsSketch | BarrierSketch | SortersSketch | StatesSketch
  | BarsSketch | DotsSketch | CoinsSketch | WalkSketch | SpacetimeSketch | LightclockSketch
  | PipeSketch | AroundSketch | CubeSketch | ChainSketch | FreeSketch;

/** Two sketches to compare. Their parts are called "left." or "right." and the name: point("left.wave"). */
export interface PairSketch {
  kind: "pair";
  left: Single;
  right: Single;
  /** Above each of them. */
  names?: [string, string];
  /** One above the other, for wide ones. */
  stacked?: boolean;
  after?: number;
  rough?: string;
  alt?: string;
}

export type Sketch = Single | PairSketch;
export type Of<K extends Sketch["kind"]> = Extract<Sketch, { kind: K }>;

/** Parts of a sketch that a line of a calculation shows with a finger. With a plus in front they are new on the board. */
export interface Point { point: string[] }
