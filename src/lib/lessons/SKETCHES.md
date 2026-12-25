# Sketches on the board

What every teacher does all the time: draw it while talking. A sketch belongs to a step of the kind `read` or `work`. You give names and numbers, and the drawing is computed from them:
where the bent ray goes, how long the sum of two arrows is, which way a coil turns. So a sketch cannot say anything else than the text. Its description for people who cannot see it is made from the same numbers.

On a laptop it takes the place of the scenery on the left while its step is the one being read. On a phone it stands between the paragraphs, where you put it. In a calculation it stays in sight at the top of the phone, and the lines point into it.

```ts
read("The small triangle",
  "Draw two dots on a flat row, a distance d apart ...",
  { kind: "slits", angle: 30 },                          // it stands here on a phone
  "Look at the short side of the triangle: ..."),

work("Two waves, 60 degrees apart", ["One wave has the height 2 ...", { kind: "arrows", ... }], [
  ["The first arrow: 2 along, 0 up", "It lies flat, so all of it points along.", point("first")],
  ["The sum: 2.5 along, 0.87 up", "Arrows are added part by part.", "What is the sum?", point("first", "+sum")],
])
```

- **Put it among the paragraphs**, at most one in each step. In lessons that are written as plain objects it is the field `sketch: { kind: ..., after: 1 }`, and `after` counts the paragraphs above it.
- **`point("name")`** is the teacher's finger. It comes last in a line, after the question if there is one. These parts stand out while the line is read, and the others step back. In plain objects: `point: ["name"]`.
- **`point("+name")`** draws a part with this line. Before, it is not on the board. Use it for results, so that the drawing never answers what the next line asks.
- **Look at it:** `node design-options/sketches.mjs <outdir> <lesson>` makes a picture of every sketch of a lesson, 300 pixels wide and as on the stage, by day and by night, and once for each line that points. It prints the names of the parts, the description, and what is wrong. `index.html` in the same folder holds all of them on one page. A step number behind the lesson draws only that one. Without a lesson it draws the examples of this guide.
- **Exact fields:** `src/lib/lessons/sketch.ts`. Your editor completes them, and `tsc` refuses a wrong one. All examples below are in `src/lib/sketch/examples.ts` and are tested.

## When to draw

1. **One sketch, one idea**, on the screen where that idea is taught. If a screen needs two sketches, split the screen, or put both into a `pair` when the point is the comparison.
2. **The text points into the sketch.** "Look at the short side of the triangle." "The dotted line is the way without a field." If you cannot write that sentence, leave the sketch out: a picture nobody talks about is decoration.
   Say what a color or a dotted line means the first time. Color names are safe: orange, blue, gold, green, purple and pink stay what they are in both themes.
3. **Use the letters and numbers of the text.** The screen says d sin θ, so the sketch says d sin θ. Every kind has the usual letters already, and `labels` changes them.
4. **It earns its place** where a reader has to hold directions, lengths or an order in the mind: triangles, arrows, "square to", "the shadow of", left and right hands, layers, loops. It does not where the text is about one number.
5. **Do not repeat** what an experiment, graph or moving picture of the lesson already shows. A sketch before an experiment may prepare it: it names the parts.
6. **Never two in a row for the same thing.** About one screen in three or four is a good measure for a spatial lesson, one in eight for others.
7. **Do not give answers away.** Hide results with `+`, or write "?" as the label. A sketch never stands on a question.

Labels are short. On a phone a line has room for about 30 letters, and a label beside a small part for 10. They are typed like in the lessons: `m g sin θ`, `e^(ikx)`, `v₁`, `θ_out`, `vx`, `r²`, `B cos φ`, `5 m/s`. A break is `\n`.

## What the test finds

`npx vitest run src/lib/sketch` checks every sketch of every lesson.

- Lengths with the same unit must have one scale: if "3 m" is drawn longer than "4 m", it says so. Angles must have the degrees of their label.
- Two labels on each other, lines through a label, labels too long for the picture.
- Numbers that cannot be: forces that should cancel and do not, a ray that would not get out, a wave that does not fit, a path faster than light, a bar with the wrong number on it.
- `point("x")` when nothing is called x.
- A board that is empty until the first line of a calculation is shown: every part has a `+`. Draw what the lines start from.

When something has to be drawn out of scale, say so: `rough: "The small step is drawn much too large."` prints this sentence under the picture and turns the check of lengths off.

## For every kind

| Field | What it does |
| --- | --- |
| `labels` | Other words for the labels: `{ down: "20 N" }`. `""` draws the part without a label. The keys are the names to point at |
| `show` | Only these parts: `["weight", "angle"]`. Leave it out for the usual ones |
| `also` | More parts, drawn into the scene, in its coordinates. See the free kind |
| `points` | Places for `also` |
| `after` | Behind which paragraph it stands on a phone, only needed in plain objects |
| `rough` | A sentence under the picture: what is not to scale |
| `alt` | Your own description. Leave it out unless the situation needs its own words |

## Which kinds for which lessons

A first idea for each lesson, with the screens where a drawing helps most. Kinds in **bold** were asked for by readers.

| Lesson | Sketches |
| --- | --- |
| atoms | `free` (water around an ion), `gas` (piston, twice as many), `chain` (the way back gives heat), `row` for the force between two atoms |
| what-physics-is-about | `charges`, `free` (inside the atom), `chain` |
| physics-and-other-sciences | `levels` (colors of an element), `chain` with `cycle`, `curves` with `land` (the hill of a reaction) |
| conservation-of-energy | `lever`, `pulley` (a jack pays with distance), `pendulum` with `height`, `curves` with `area` (a spring) |
| time-and-distance | `triangle` (distances you cannot walk), `spread` (the fainter twin), `free` (blind shooting) |
| probability | `bars`, `coins`, `walk`, `curves` with `area` (the bell) |
| gravity | `orbit`, **`free` (the tug: S, A, B, C, D)**, **`turn` with `ahead`, `gap`, `long`**, `spread` |
| describing-motion | `curves` with `slope` and with `area`, `throw`, `path` |
| newtons-laws | `forces` (elevator, box with friction), `throw`, `triangle` with `partner` (how much of the pull goes across), `orbit` with `string` |
| momentum | `pair` of `forces`, `free` (carts), `chain` |
| vectors | **`arrows` with two `axes`**, `arrows` with `chain` and `sum`, `turn` with `change` |
| kinds-of-force | done: `pair`, `forces`, `ramp`, `charges`, `bend`, `plates`, `free` |
| work | `arrows` with `split`, `curves` with `strips`, **`patch` with `cone`, `rings`, `shell`** |
| conservative-forces | `free` (two ways up a hill), `loop`, `curves` with `slope`, `land` and `ball` |
| special-relativity | `lightclock`, `free` (the river, the two beams), `spacetime` |
| relativistic-energy | `spacetime` (the twins), `triangle` (energy as the long side), **`free` (two balls that graze)** |
| space-time | `spacetime` with `speed`, `cone`, `paths` |
| rotation | `lever`, `arrows`, `orbit` with `areas`, `wheel` |
| center-of-mass | `lever`, `forces`, `rolling`, `free` (cut a shape into strips) |
| gyroscopes | `cross`, `hand`, `wheel`, `top` |
| harmonic-oscillator | `spring`, `pendulum`, `arrows` with a shadow (as in interference), `curves` |
| algebra | `arrows` (complex numbers), `turn` |
| resonance, transients | `arrows` (the push and its three parts), `circuit`, `curves` |
| linear-systems | `waves` with `sum`, `circuit` |
| least-time | `surface`, **`free` (shift the crossing point)**, `lens` with `mirror`, `orbit` with `string` |
| lenses | **`lens`** (rays, image, near and far), `surface`, **`free` (one round surface)**, `triangle` with `partner` |
| electromagnetic-radiation | `waves`, `arrows` with `split` (what you see of a slanted shake), `spread`, `crests` |
| interference | done: `crests`, `waves`, `arrows`, `slits`, `spread` |
| diffraction | `arrows` with `row` and `circle`, **`slits` with `slanted`**, **`layers`**, `rings` |
| refractive-index | `waves` with `late`, `arrows`, `surface` with `crests` |
| scattering | `spread`, `arrows` (many small ones at random), `surface` |
| polarization | **`surface` with `shakes`**, `filters`, `arrows` with `split`, `waves` with `late` |
| light-and-motion | **`rolling`**, `bend`, `crests`, `arrows` (tilted starlight) |
| color | **`free` (the map with lines that meet at M)**, `bars`, `curves` |
| seeing | **`pair` (pouch and cup)**, `lens`, `chain` |
| quantum-behavior, the-only-mystery | `slits`, `arrows`, `dots`, `pair` of `dots` or `curves` |
| waves-and-particles, size-of-things | `waves` with a `packet`, `layers`, `levels`, `curves` |
| gases, statistical-mechanics | `gas`, `bars`, `curves`, `levels`, `free` (one thin slice of air) |
| brownian-motion | `walk`, `levels` (Planck's ladder), **`free` (the tiny triangle at the wall)** |
| evaporation-and-reactions | `curves` with `land`, `chain`, `levels` |
| diffusion | `free` (count those who cross), `bars`, `curves`, `walk` |
| laws-of-thermodynamics, using-thermodynamics | `chain` with `cycle`, `curves` with `area` (Carnot's round as one curve over another), `pair` of `gas` |
| arrow-of-time | `gas` with `apart`, `pair`, **`free` (teeth and catch of the ratchet)** |
| sound | `waves` with `pulse`, `row` with `shifts` (crowded and thin), `curves` |
| beats, harmonics | `waves` with `sum`, `arrows` |
| modes | `standing`, `row` with `walls`, **`slant`**, `pair` |
| shock-waves | **`wake`**, `wake` with `boat`, `free` (the count at a front), `waves` |
| symmetry | **`free` (wheel, wires and compass beside a mirror)**, `hand` in a `pair` |
| electromagnetism | `charges`, `patch`, `loop`, `wires`, `gauss` |
| fields | `patch`, `arrows`, `free` (one step on a hill), `loop`, `cube` |
| flux-and-circulation | **`cube` with `through`**, **`loop` with `cells` and with `flow`**, `patch` |
| electrostatics | `charges`, `spread`, `gauss`, `curves` |
| gauss-law | `gauss`, `patch` with `cone`, `charges` |
| dipoles | **`free` (the two distances, along and across)**, `charges` with `field`, `plates`, `free` (the twin behind the plate) |
| finding-fields | `charges`, `free` (a trough with a lid), `row` |
| electric-energy | `plates`, `lattice` with `extra`, `curves` with `strips` |
| atmosphere | `charges`, `plates`, `chain` with `cycle` |
| dielectrics, inside-dielectrics | `plates` with `filling`, `dipoles`, `loop`, `row` |
| analogies | `pair`, `gauss` around a `wire`, `around`, `circuit` |
| magnetostatics | **`wires`, `wire` with `hand`, `coil`, `loop`** |
| magnets-and-coils | **`free` in space (A around a loop, the staircase)**, `coil`, `wire` |
| vector-potential | `frame`, `loop`, `slits`, `coil` |
| induction | `frame`, `coil`, `chain`, `wheel` |
| inductance | **`free` (the disc, the rocking plates)**, `circuit`, `chain` with `cycle`, `coil` |
| maxwells-equations | `loop`, **`free` in space (the two rectangles at the front)**, `chain` |
| least-action | `path`, `curves`, `throw` |
| waves-in-space | `cube`, `free` in space (E and B at the front), `waves` |
| moving-charges | `free` (the arrow e that turns), `arrows`, `spread` |
| ac-circuits | **`circuit` with `windows`, the bridge, `ladder`** |
| cavities, waveguides | `ladder`, `plates`, **`slant` (the zigzag)**, `standing`, `loop` |
| relativity-of-fields, fields-in-motion | `spacetime`, `arrows` with two `axes`, `charges`, `wire` |
| field-energy | `plates`, `cube`, `wire` |
| electromagnetic-mass | **`shell`** (with `also` for s, x and δ), `charges`, `forces` |
| charges-in-fields | `bend`, `plates` with `beam`, **`free` (four poles, leaning lines)**, `lens` |
| crystals | **`cell` (all types)**, `lattice`, `layers`, `row` |
| tensors | **`cube` with `pull`**, **`free` (the squashed ball)**, `arrows` with two `axes`, `patch` |
| dense-materials, reflection | `surface`, `slant`, `waves`, `arrows`, `loop` |
| magnetism-of-matter, paramagnetism | `top`, `levels`, `sorters`, `dipoles` with `magnets` |
| ferromagnetism, magnetic-materials | `coil` with `iron`, `dipoles` with `magnets`, **`loop` with `cells` (the leftover current)**, `curves` |
| elasticity, elastic-materials | `cube`, `lattice`, `forces`, `row`, `free` (bend a beam) |
| dry-water, wet-water | `pipe`, `around`, `cube`, `loop`, `forces` |
| curved-space | `free` (triangle on a ball, clocks in a tower), `spacetime`, `throw` |
| amplitudes, identical-particles | `slits`, `arrows`, `states`, `levels` |
| spin-one, spin-half | `sorters`, `states`, `arrows` with two `axes` |
| time-and-amplitudes | `barrier`, `arrows`, `curves` with `land` |
| hamiltonian, maser, two-states | `states`, `levels`, `curves` |
| more-two-states, hyperfine | `states`, `levels` with `columns`, `filters` |
| crystal-electrons, semiconductors | `row` with `odd`, `bands`, `curves` |
| independent-particles | `levels` with `holds`, `row`, `dipoles` with `magnets` |
| wave-function | `curves`, `waves`, `row` |
| symmetry-and-conservation, angular-momentum | `free` (molecule in a mirror), `sorters`, `levels` with `columns` |
| hydrogen-atom | `curves`, `levels`, `dots` as a `cloud`, `cube` |
| operators, superconductivity | `curves`, `states`, `slits`, `coil`, `bend` |

# Arrows and forces

## arrows

Arrows from one place, or tip to tail with `chain`. `sum` draws and computes the sum.

| Field | What it does |
| --- | --- |
| `arrows` | `{ label, name, to: [right, up] }` or `{ label, size, angle }`, and a `tone` |
| `chain`, `sum` | Tip to tail, and the label of the sum. A label with "?" keeps its length out of the description too |
| `axes` | One or two pairs, each with `names`, `turn` in degrees and a `tone` |
| `split` | The parts of one arrow along the last pair of axes (or `axes: 0` for the first), with their labels |
| `between` | Angles: two names of arrows. `""` is the first axis, `"x0"`, `"y1"` are axes, `"sum"` is the sum |
| `row` | `{ count, turn }`: equal arrows, each turned from the last. `circle: true` adds the circle of the corners |

Names: each arrow by its `name` or label, `sum`, `along`, `across`, `angle`, `axes0`, `axes1`, `row`, `arrow0` ..., `circle`. Places: `start`, the tip of each arrow, `sum`, `along`, `across`, `x0`, `y0`, `p0` ...

```ts
{ kind: "arrows", arrows: [{ label: "a", to: [3, 1] }, { label: "b", to: [1, 2] }], chain: true, sum: "a + b" }
{ kind: "arrows", arrows: [{ label: "a", to: [3, 1] }, { label: "b", to: [1, 2.5] }], sum: "a + b" }
{ kind: "arrows", arrows: [{ label: "F", size: 5, angle: 35 }], axes: [{ names: ["x", "y"] }], split: { of: "F", labels: ["F cos θ", "F sin θ"] }, between: [{ of: ["", "F"], label: "θ" }] }
{ kind: "arrows", arrows: [{ label: "10 m", name: "walk", size: 10, angle: 0 }], axes: [{ names: ["east", "north"] }, { names: ["x′", "y′"], turn: 37, tone: "purple" }], split: { of: "walk", labels: ["8 m", "6 m"] }, between: [{ of: ["walk", "x1"], label: "37°" }] }
{ kind: "arrows", row: { count: 6, turn: 30, label: "1" }, sum: "R", circle: true }
{ kind: "arrows", row: { count: 12, turn: 30 } }
{ kind: "arrows", arrows: [{ label: "2", name: "first", to: [2, 0] }, { label: "1", name: "second", size: 1, angle: 60 }], chain: true, sum: "2.65", points: { ahead: [2.9, 0] }, also: [{ line: ["first", "ahead"], dash: true, tone: "quiet" }, { angle: ["ahead", "first", "second"], label: "60°" }] }
```

**Teaches well:** sums, parts along axes, the same arrow in two maps, waves as turning arrows. **Not for:** forces on a thing you can name. Use `forces`, so that one sees who is pushed.

## cross

a × b = c in space, with the area between a and b. `size` and `angle` set the two arrows, `hand: true` shows the right hand beside it. Names: `a`, `b`, `c`, `area`, `angle`, `hand`.

```ts
{ kind: "cross", labels: { a: "v", b: "B", c: "v × B" }, hand: true }
{ kind: "cross", size: [3, 2], angle: 40, labels: { angle: "θ", area: "area" } }
```

## hand

The right hand: fingers around, thumb along. `thumb` is its direction in degrees, 90 is up. Names: `thumb`, `fingers`.

```ts
{ kind: "hand", labels: { thumb: "I", fingers: "B" } }
{ kind: "hand", thumb: 0, labels: { thumb: "L", fingers: "turns" } }
```

**Teaches well:** every rule with the right hand, also L of a wheel and B around a wire. Say in the text what the fingers do and what the thumb shows. **Not for:** a mirror image. This is always a right hand.

## forces

One thing and the forces on it, to scale.

| Field | What it does |
| --- | --- |
| `on` | A thing: `block crate ball car car-above person weight wheel boat plane jet rocket train balloon magnet ...` |
| `place` | `"floor"`, `"rope"`, `"elevator"`, `"water"` or `"air"` |
| `forces` | `{ label, name, size, angle }`, and `from: "top"` when it should start at an edge |
| `sum` | Its label. It is drawn beside the thing |
| `balanced` | Says that they cancel, and the test adds them up |
| `moves` | `{ label, angle }`: a dotted arrow for the motion |

Names: each force by its `name` or label, `sum`, `moves`, `thing`. Places: `middle`, `top`, `bottom`, `left`, `right`, `beside`.

```ts
{ kind: "forces", on: "person", place: "elevator", forces: [{ label: "784 N", name: "weight", size: 784, angle: -90 }, { label: "944 N", name: "floor", size: 944, angle: 90 }], sum: "160 N up", moves: { label: "a", angle: 90 } }
{ kind: "forces", on: "crate", place: "floor", forces: [{ label: "60 N", name: "push", size: 60, angle: 0 }, { label: "39 N", name: "friction", size: 39, angle: 180 }, { label: "98 N", name: "weight", size: 98, angle: -90 }, { label: "98 N", name: "floor", size: 98, angle: 90 }], sum: "21 N" }
{ kind: "forces", on: "weight", place: "rope", forces: [{ label: "m g", size: 1, angle: -90 }, { label: "T", size: 1, angle: 90 }], balanced: true }
{ kind: "forces", on: "car-above", forces: [{ label: "m v²/r", name: "push", size: 1, angle: 90 }], moves: { label: "v", angle: 0 } }
```

**Not for:** two things that push on each other. Draw a `pair`, one thing in each half: that is the point of the third law.

## ramp

A thing on a slope. The weight is split into its two parts, and the angle comes back between them. With `friction` (the coefficient) it shows the push of the slope and the friction. Names: `weight`, `down`, `into`, `push`, `friction`, `sum`, `angle`, `slope`, `thing`.

```ts
{ kind: "ramp", angle: 27 }
{ kind: "ramp", angle: 30, friction: 0.35, labels: { friction: "μ N" } }
```

## lever

Loads on a beam with a support in the middle, or with two `supports`. It tips when the twists do not cancel, and the pushes of two supports are computed. Names: `load0`, `arm0`, `support`, `push`, `beam`.

```ts
{ kind: "lever", loads: [{ at: -2, weight: 30, label: "30 N", arm: "2 m" }, { at: 3, weight: 20, label: "20 N", arm: "3 m" }] }
{ kind: "lever", loads: [{ at: -1, weight: 2, label: "2", arm: "1" }, { at: 3, weight: 1, label: "1", arm: "3" }] }
{ kind: "lever", supports: [0, 4], loads: [{ at: 1, weight: 80, label: "80" }], push: "60" }
```

## pulley

A load on 1 to 4 pieces of one rope. Names: `load`, `pull`, `ropes`, `rope0` ...

```ts
{ kind: "pulley", ropes: 2, labels: { load: "100 N", pull: "50 N" } }
{ kind: "pulley", ropes: 1 }
{ kind: "pulley", ropes: 3 }
```

## spring

A block on a spring at several places, with the pull of the spring to scale. `hanging: true` hangs it from the ceiling. Names: `rest`, `shift`, `pull`, `block`, and with a number for one row: `pull1`.

```ts
{ kind: "spring", shifts: [0, 1, 2] }
{ kind: "spring", shifts: [-1, 0, 1], hanging: true }
```

## pendulum

Names: `length`, `angle`, `weight`, `along`, `across`, `height`, `pull`, `bob`, `path`.

```ts
{ kind: "pendulum", angle: 32 }
{ kind: "pendulum", angle: 50, show: ["length", "angle", "height"] }
```

## wheel

A disc on an axle that points `"up"`, to the `"side"` or `"toward"` you, how it turns, and the arrow along the axle by the right hand. Names: `axis`, `turning`, `push`, `radius`, `twist`, `wheel`.

```ts
{ kind: "wheel" }
{ kind: "wheel", axle: "side", show: ["axis", "turning"], labels: { axis: "ω" } }
{ kind: "wheel", axle: "toward", show: ["axis", "turning", "push", "radius"] }
```

## rolling

The speeds of top, middle and bottom, and the arches that a mark on the rim draws. Names: `top`, `middle`, `bottom`, `path`, `wheel`.

```ts
{ kind: "rolling" }
```

## top

A leaning top: L along its axle, the weight, and the change ΔL that is level and to the side. Names: `spin`, `change`, `weight`, `circle`, `angle`, `top`.

```ts
{ kind: "top" }
```

# Motion

## path

A path through a few points, with places on it (0 to 1 along the way) and velocities. Names: `path`, and each place by its label or number.

```ts
{ kind: "path", through: [[0, 0], [2, 1.6], [4.5, 1.8], [7, 0.4], [9, 1]], places: [{ at: 0.2, label: "A", velocity: "v₁", long: 1 }, { at: 0.72, label: "B", velocity: "v₂", long: 1.7 }] }
{ kind: "path", through: [[0, 0], [2, 1.2], [4, 3.4]], label: "path", places: [{ at: 0.5, label: "here" }, { at: 0.68, label: "a moment later" }] }
```

## throw

Places after equal times. The curve, the parts of the velocity and the distance below the straight line are computed. `angle: 0` is a level throw. Names: `path`, `velocity`, `across`, `up`, `straight`, `fall`, `p0` ...

```ts
{ kind: "throw", angle: 50 }
{ kind: "throw", angle: 45, steps: 8, show: ["path", "straight", "fall"], labels: { fall: "½ g t²" } }
{ kind: "throw", angle: 0, steps: 4, show: ["path", "straight", "fall"] }
```

**Not for:** reading off distances. The experiment does that.

## turn

A piece of a circle, seen in two ways. With `change`: the two velocities and the small triangle of their difference. With `ahead`, `gap` and `long`: how far one falls from the straight line. `toCenter` is the acceleration. Names are the keys of `labels`: `radius`, `angle`, `path`, `before`, `after`, `change`, `ahead`, `gap`, `long`, `toCenter`.

```ts
{ kind: "turn", angle: 40, show: ["radius", "angle", "path", "before", "after", "change"] }
{ kind: "turn", angle: 32, show: ["radius", "ahead", "gap", "long"] }
```

**Teaches well:** v²/r by both roads. Draw a large angle and say in the text that it is meant to be tiny.

## orbit

An ellipse with the Sun in one focus. `areas` are given in parts of the time once around, counted from the nearest place, so equal differences are equal times and the areas come out equal. `string` draws the two lines to the pins. Names: `sun`, `planet`, `path`, `areas`, `area0`, `empty`, `near`, `far`, `string`.

```ts
{ kind: "orbit", e: 0.6, areas: [[-0.06, 0.06], [0.44, 0.56]] }
{ kind: "orbit", e: 0.55, string: 70, show: ["sun", "path"], labels: { empty: "second pin" } }
```

## triangle

A triangle with a level base. Its right angle is at the right end unless `foot` moves the top. `partner` adds the same shape at another size. Names: `base`, `high`, `long`, `angle`, `top`, `right`, and with a 2 for the partner: `base2`. Places: `A`, `B`, `C`, `A2` ...

```ts
{ kind: "triangle", base: 4, high: 3, labels: { base: "4", high: "3", long: "5", angle: "θ" } }
{ kind: "triangle", base: 3, high: 4, labels: { base: "x", high: "y", long: "r" }, partner: { scale: 0.45, labels: { base: "dx", high: "dy", long: "ds" } } }
{ kind: "triangle", base: 5, high: 2.4, foot: 1.8, labels: { base: "base", high: "height" } }
```

**Teaches well:** sine and cosine, Pythagoras, and "the small triangle has the same shape as the large one". The test compares numbers on the sides with their lengths.

# Graphs

## curves

Curves on axes. A formula in x: `"1 / x^2"`, `"2 sin(3 x)"`, `"exp(-x^2 / 2)"`, with sin cos tan exp ln sqrt abs atan tanh, pi and e.

| Field | What it does |
| --- | --- |
| `x`, `y`, `names` | From and to, and what the axes count |
| `curves` | `{ of, label, tone, from, to, dash }`. The description calls a curve without a label by its color |
| `ticks` | `{ x: [[2, "2 s"]] }`: only the marks that the text speaks of. Point at one with `tick 2 s`, at 4,900 with `tick 4900` |
| `slope` | `{ at, run, labels }`: a small step to the side and the rise. Names: `slope`, `run`, `rise` |
| `area` | `{ from, to, label, strips, strip }`. Names: `area`, `strip` |
| `marks` | Dots on a curve. `drop: ["x₀", "f(x₀)"]` draws lines to the axes |
| `levels` | Level lines, such as an energy E |
| `land`, `ball` | Fills the ground under the first curve, and lays a ball on it, with `moves: "right"` |

```ts
{ kind: "curves", x: [0, 4], y: [0, 9], names: ["t", "x"], curves: [{ of: "0.5 x^2" }], slope: { at: 2, run: 1, labels: ["dt", "dx"] } }
{ kind: "curves", x: [0, 6], y: [0, 5], names: ["time", "speed"], curves: [{ of: "0.8 x" }], area: { from: 0, to: 5, label: "distance", strips: 5, strip: 2 } }
{ kind: "curves", x: [0, 10], y: [-0.4, 1.3], names: ["x", "energy"], curves: [{ of: "0.045 (x-5)^2", tone: "blue" }], land: true, ball: { x: 1.4, moves: "right" }, levels: [{ y: 0.72, label: "E" }], marks: [{ x: 5, label: "lowest" }] }
{ kind: "curves", x: [-3, 3], y: [0, 1.15], names: ["x", ""], curves: [{ of: "exp(-x^2/2)" }], area: { from: -1, to: 1, label: "68%" }, ticks: { x: [[-1, "−σ"], [1, "σ"]] } }
{ kind: "curves", x: [0.5, 5], y: [0, 2.2], names: ["r", ""], curves: [{ of: "1/x", label: "1/r" }, { of: "1/x^2", label: "1/r²" }], marks: [{ x: 1, drop: ["1", "1"] }] }
```

**Teaches well:** the slope as a small triangle, the area as thin strips, bowls and hills of energy, two curves compared. **Not for:** a graph with sliders that the lesson already has, or values to read off.

## bars

Chances and counts. `labels: true` writes the values. `tones: ["orange", "green", "blue"]` gives each bar a color of its own, for bars that stand for lamps or lights. Names: `bar0`, `bar1` ..., `level`.

```ts
{ kind: "bars", values: [1, 4, 6, 4, 1], names: ["0", "1", "2", "3", "4"], labels: true, axis: "heads in 4 throws" }
{ kind: "bars", values: [0.5, 0.25, 0.125], names: ["1", "2", "3"], labels: ["½", "¼", "⅛"], level: { at: 0.3, label: "average" } }
```

## dots

Many dots, each at a place of chance: hits on a screen with `across` (how likely a place is, a formula in x from −3 to 3), or a `cloud` around one point. Names: `dots`, `chance`, `screen`.

```ts
{ kind: "dots", count: 420, across: "cos(3 x)^2 exp(-x^2 / 4)" }
{ kind: "dots", count: 260, cloud: true }
```

**Teaches well:** single hits that build up a pattern, an electron as a cloud. **Not for:** a chance that you want to read as a number. Use `bars`.

## coins

Rows of coins, with a note behind each. Names: `row0` ...

```ts
{ kind: "coins", rows: ["HH", "HT", "TH", "TT"], notes: ["two heads", "one head", "one head", "no head"] }
```

## walk

Steps to the right (1) and left (−1), one below the other. Names: `walk`, `start`, `end`.

```ts
{ kind: "walk", steps: [1, 1, -1, 1, -1, -1, 1, 1] }
```

# Waves

## waves

Rows of waves, and their sum. A row has `waves` (how many fit), `high`, `late` in degrees, `shape: "pulse"` or `"packet"` with a `place`, and `moves`. `wavelength` measures the first row, `late` the shift of the second. Names: `row0`, `row1`, ..., `sum`, `wavelength`, `late`.

```ts
{ kind: "waves", rows: [{ label: "1", high: 1 }, { label: "2", high: 1, late: 90 }], sum: "sum", late: "late" }
{ kind: "waves", rows: [{ waves: 3, moves: "right" }], wavelength: "λ" }
{ kind: "waves", rows: [{ label: "A", shape: "pulse", place: 0.25, moves: "right" }, { label: "B", shape: "pulse", place: 0.75, high: -1, moves: "left" }] }
{ kind: "waves", rows: [{ shape: "packet", waves: 9, moves: "right" }] }
```

## standing

Half waves between two ends, `"held"` or `"free"`. Names: `wave`, `still`, `half`.

```ts
{ kind: "standing", halves: 3, labels: { still: "still", half: "λ/2" } }
{ kind: "standing", halves: 1.5, ends: ["held", "free"] }
```

## crests

Rings around sources, seen from above. `strong` lines run where the ways differ by whole wavelengths, `silent` ones halfway between. `numbers: true` writes that number on each strong line, and they are called `m0`, `m1`, ... Names: `rings`, `rings0`, `strong`, `silent`, `wavelength`, `source0`.

```ts
{ kind: "crests", sources: [{ at: [-1.5, 0], label: "1" }, { at: [1.5, 0], label: "2" }], wavelength: 1, wall: true, show: ["rings", "strong"] }
{ kind: "crests", sources: [{ at: [0, 0] }], wavelength: 0.8, labels: { wavelength: "λ" } }
{ kind: "crests", sources: [{ at: [-0.5, 0] }, { at: [0.5, 0] }], wavelength: 1, show: ["rings", "strong", "silent"] }
```

## slant

Straight crests that run at an angle, and how far apart they are along the way, along the floor and along a wall: the arrow k and its two parts. Names: `crests`, `way`, `wavelength`, `acrossX`, `acrossY`, `angle`.

```ts
{ kind: "slant", angle: 35 }
```

## wake

Rings behind something faster than its waves, and the two lines that touch them all. `boat: true` is the wake on deep water: the waves lie on the circle of half the size, and the edge comes out at 19.5°. `direction` shows one wave: how far its crests and how far its energy got. Names: `thing`, `rings`, `edge`, `angle`, `back`, `radius`, `crests`, `way`, `big`.

```ts
{ kind: "wake", ratio: 0.5 }
{ kind: "wake", boat: true }
{ kind: "wake", boat: true, direction: 40, show: ["thing", "crests", "rings"] }
```

# Light

## surface

A ray at a level surface. The angle is counted from the upright line, and the bent ray follows from the two numbers `n`. `shakes` marks how the light shakes: dots for straight out of the picture, short arrows in the picture. At Brewster's angle the short arrows are missing on the way back, by themselves. `crests: true` draws crests that meet at the surface. Names: `in`, `back`, `bent`, `i`, `r`, `normal`, `straight`, `right` (the right angle between the two rays), `backAngle`, `top`, `below`, `shakes`.

```ts
{ kind: "surface", angle: 50, n: [1, 1.33], labels: { top: "air", below: "water" } }
{ kind: "surface", angle: 56.3, n: [1, 1.5], shakes: "both", labels: { top: "air", below: "glass", right: "" } }
{ kind: "surface", angle: 45, n: [1, 1.5], crests: true, show: ["in", "bent", "normal"] }
{ kind: "surface", angle: 55, n: [1.5, 1], show: ["in", "back", "normal", "i"] }
```

## lens

Three rays, the image and the focus. `f` below 0 spreads the light, `mirror: true` is a curved mirror. Heights are stretched so that the rays can be told apart, lengths along the line are true. Names: `object`, `image`, `focus`, `parallel`, `straight`, `through`, and the distances `f`, `far` (to the thing), `near` (to the image).

```ts
{ kind: "lens", f: 10, object: 25, labels: { f: "f" } }
{ kind: "lens", f: 10, object: 6 }
{ kind: "lens", f: -10, object: 18 }
{ kind: "lens", f: 10, object: 28, mirror: true }
```

## slits

Sources in a row, their ways in one direction, and the small triangle with the extra path. `count` for a grating, `slanted` for light that comes in at an angle, `wall` for two slits and a wall. Names: `gap`, `extra`, `extra0`, `square`, `angle`, `ways`, `way0`, `in`, `extraIn`, `row`, and with a wall `away`, `up`.

```ts
{ kind: "slits", angle: 30 }
{ kind: "slits", count: 4, angle: 25 }
{ kind: "slits", angle: 45, slanted: 20, labels: { extra: "d sin θ_out", extraIn: "d sin θ_in", angle: "" } }
{ kind: "slits", angle: 10, wall: { away: 2, up: 0.006, labels: ["2 m", "6 mm"] } }
```

## layers

X-rays on the layers of a crystal. The two extra pieces are d sin θ each. Names: `rays`, `ray0`, `layers`, `gap`, `square`, `extra`, `angle`, and `lean` for the second θ, at the square line. `square0` and `extra0` are on the way in, `square1` and `extra1` on the way out.

```ts
{ kind: "layers", angle: 30 }
```

## filters

Light through polarizing filters. What gets through is computed and drawn. `light` is an angle from upright, or `"all"`. Names: `light`, `filter0`, `after0`, ...

```ts
{ kind: "filters", light: 0, filters: [45, 90] }
{ kind: "filters", light: "all", filters: [0, 90] }
```

# Charges and currents

## charges

Charges with field `"lines"` or `"arrows"`. `forces: true` draws the push on each, `field: { at: [x, y] }` the field at one place: one arrow for each charge, and the sum. Names: `lines`, `forces`, `field`, `field0`, and each charge by its label or `charge0`.

```ts
{ kind: "charges", charges: [{ q: 1, at: [-1, 0] }, { q: -1, at: [1, 0] }] }
{ kind: "charges", charges: [{ q: 2, at: [0, 0], label: "Q" }], show: "arrows" }
{ kind: "charges", charges: [{ q: 1, at: [-1, 0] }, { q: 1, at: [1, 0] }], forces: true }
{ kind: "charges", charges: [{ q: 1, at: [-1, 0] }, { q: -1, at: [1, 0] }], field: { at: [0, 2], label: "E", each: ["E₊", "E₋"] } }
```

## plates

Two charged plates. `filling` puts an `"insulator"` or `"metal"` between them, `beam` sends a charge through. Names: `plus`, `minus`, `field`, `gap`, `inside`, `path`.

```ts
{ kind: "plates" }
{ kind: "plates", filling: "metal" }
{ kind: "plates", beam: "−" }
```

## gauss

A closed surface that one only thinks of: a ball around a `"point"`, a can around a `"wire"` or through a `"sheet"`. Names: `charge`, `surface`, `field`, `radius`, `length`, `side`, `top`.

```ts
{ kind: "gauss", around: "point" }
{ kind: "gauss", around: "wire" }
{ kind: "gauss", around: "sheet", labels: { top: "A" } }
```

## spread

What goes out of one point spreads over four times the area at twice the distance. Names: `near`, `far`, `rays`, `source`.

```ts
{ kind: "spread" }
```

**Teaches well:** 1/r² for light, sound, fields. **Not for:** a field that is not even on all sides.

## patch

A patch at a slant in a flow, its normal and its shadow. `cone: true` is the slanted cut through a narrow cone from an eye. Names: `flow`, `patch`, `normal`, `angle`, `shadow`, and with a cone `eye` and `sight`, the dotted line from the eye.

```ts
{ kind: "patch", angle: 40, labels: { flow: "h", shadow: "A cos θ", patch: "A" } }
{ kind: "patch", angle: 45, cone: true, labels: { shadow: "p r²", patch: "p r²/cos θ" } }
```

## loop

Once around a square. `cells: [3, 2]` shows how the inner sides cancel. `flow` gives the four numbers as one walks: bottom, right, top, left. Below 0 the flow runs against the walk. Names: `bottom`, `right`, `top`, `left`, `loop`, `cells`, `shared`, `inside`.

```ts
{ kind: "loop", labels: { bottom: "1", right: "2", top: "3", left: "4" } }
{ kind: "loop", cells: [3, 2], show: [] }
{ kind: "loop", flow: [2, 3, -2, -1], labels: { bottom: "2", right: "3", top: "−2", left: "−1" } }
```

## shell

A hollow ball cut into slices, seen from the side: a, x and b make a triangle, and the bit of peel makes the same one again. `you` puts a place on the line through the middle, so many radii away. Names: `radius`, `x`, `ring`, `slice`, `peel`, `small`, `away`, `far`, `you`.

```ts
{ kind: "shell", at: 0.6 }
{ kind: "shell", at: 0.5, you: 2.2 }
```

## rings

A flat sheet cut into rings, and a place above it. Names: `height`, `radius`, `slanted`, `ring`, `angle`, `pull`, `straight`, `sheet`.

```ts
{ kind: "rings" }
{ kind: "rings", high: 1.4, out: 1.3, show: ["height", "slanted", "ring", "pull", "straight", "radius"] }
```

## wires

Wires seen from their end, with rings of field, the push between two, or the field at one place. Names: `rings`, `rings0`, `push`, `field0`, `sum`, and each wire by its label or `wire0`.

```ts
{ kind: "wires", wires: [{ at: [0, 0], flows: "out" }, { at: [3, 0], flows: "out" }] }
{ kind: "wires", wires: [{ at: [0, 0], flows: "out" }, { at: [3, 0], flows: "into" }], at: [1.5, 2] }
```

## wire

One wire in space with rings of field around it. Names: `current`, `field`, `radius`, `hand`.

```ts
{ kind: "wire", hand: true }
{ kind: "wire", labels: { radius: "r" } }
```

## coil

A long coil and its field. The current runs down on the near side, so the field runs to the right. Names: `field`, `current`, `core`, `loop`.

```ts
{ kind: "coil" }
{ kind: "coil", turns: 9, iron: true, labels: { core: "iron" } }
```

## bend

A charge that circles in a magnetic field. Which way follows from the sign and the field. Names: `field`, `velocity`, `push`, `path`, `radius`, `charge`.

```ts
{ kind: "bend", field: "into", charge: "+", labels: { radius: "r" } }
{ kind: "bend", field: "out", charge: "−" }
```

## frame

A loop of wire on an axle in a field: its normal, the angle, the pushes on two sides. Names: `field`, `normal`, `angle`, `current`, `push`, `axle`, `loop`.

```ts
{ kind: "frame", angle: 55 }
```

## circuit

Parts between places of a grid: `wire battery resistor coil capacitor switch box lamp meter generator diode gap`. `windows` are currents that run around, `currents` arrows on a wire. Names: each part by its `name` or label.

```ts
{ kind: "circuit", parts: [{ from: [0, 0], to: [0, 2], is: "battery", label: "V" }, { from: [0, 2], to: [2, 2], is: "resistor", label: "R" }, { from: [2, 2], to: [2, 0], is: "coil", label: "L" }, { from: [2, 0], to: [0, 0] }], currents: [{ at: [1, 0], angle: 180, label: "I" }] }
{ kind: "circuit", parts: [{ from: [0, 2], to: [1.5, 2], is: "box", label: "Z₁" }, { from: [1.5, 2], to: [3, 2], is: "box", label: "Z₂" }, { from: [0, 0], to: [0, 2], is: "generator" }, { from: [1.5, 2], to: [1.5, 0], is: "box", label: "Z₃" }, { from: [3, 2], to: [3, 0], is: "capacitor" }, { from: [0, 0], to: [1.5, 0] }, { from: [1.5, 0], to: [3, 0] }], windows: [{ at: [0.75, 1], label: "I₁" }, { at: [2.25, 1], label: "I₂" }] }
{ kind: "circuit", parts: [{ from: [1.5, 3], to: [0, 1.5], is: "box", label: "Z₁" }, { from: [0, 1.5], to: [1.5, 0], is: "box", label: "Z₂" }, { from: [1.5, 3], to: [3, 1.5], is: "box", label: "Z₃" }, { from: [3, 1.5], to: [1.5, 0], is: "box", label: "Z₄" }, { from: [0, 1.5], to: [3, 1.5], is: "meter", label: "0" }] }
{ kind: "circuit", parts: [{ from: [0, 0], to: [0, 1.6], is: "battery", label: "9 V" }, { from: [0, 1.6], to: [1.5, 1.6], is: "switch", label: "open" }, { from: [1.5, 1.6], to: [3, 1.6], is: "diode", label: "one way" }, { from: [3, 1.6], to: [3, 0], is: "lamp", label: "lamp" }, { from: [3, 0], to: [0, 0] }] }
```

## ladder

Equal sections of a ladder, `"endless"` or closed with a `"box"`. Names: `along`, `down`, `along0`, `down0`, `section`, `end`.

```ts
{ kind: "ladder", sections: 3, end: "endless", labels: { section: "one section" } }
{ kind: "ladder", sections: 2, devices: ["coil", "capacitor"], labels: { along: "L", down: "C" }, end: "box" }
```

# Atoms and matter

## row

Atoms in a row with springs. `shifts` are parts of the distance between two atoms, `odd` is a different one, `walls` hold the ends. Names: `atoms`, `atom0`, `springs`, `shift0`, `gap`.

```ts
{ kind: "row", count: 4, shifts: [0, 0.3, 0.1, -0.2], walls: true }
{ kind: "row", count: 5, odd: 2, names: ["1", "2", "3", "4", "5"], labels: { gap: "b" } }
```

## gas

Atoms in a box, with a `piston` from 0 to 1, `others` of a second kind, `apart` by a thin wall, and `arrows`. Names: `gas`, `others`, `piston`, `push`, `box`, `wall`.

```ts
{ kind: "gas", count: 22, piston: 0.25, arrows: true, labels: { push: "F" } }
{ kind: "gas", count: 14, others: 14, apart: true }
{ kind: "gas", count: 14, others: 14 }
```

## lattice

A flat pattern, its two steps and one cell. `lines: [1, 1]` draws rows of points, `extra` puts another atom into each cell. Names: `a`, `b`, `cell`, `points`, `lines`, `extra`.

```ts
{ kind: "lattice", a: [1, 0], b: [0.35, 0.95], labels: { cell: "cell" } }
{ kind: "lattice", a: [1, 0], b: [0, 1], lines: [1, 1] }
{ kind: "lattice", a: [1, 0], b: [0, 1], extra: [0.5, 0.5], show: ["a", "b", "extra", "cell"] }
```

## cell

One cell in space: `simple`, `body`, `face`, `leaning`, `hexagon`, `thirds`. `plane` cuts it. Names: `corners`, `extra`, `edges`, `plane`, `a`, `b`, `c`, `layer0` ...

```ts
{ kind: "cell", type: "simple", labels: { a: "a", b: "b", c: "c" } }
{ kind: "cell", type: "body" }
{ kind: "cell", type: "face" }
{ kind: "cell", type: "leaning", sides: [1.2, 1, 1.1] }
{ kind: "cell", type: "simple", plane: "corners" }
{ kind: "cell", type: "thirds" }
{ kind: "cell", type: "hexagon" }
```

## dipoles

Small pairs of charge, or `magnets`. `order` runs from 0, a jumble, to 1. Names: `pairs`, `field`, `left`, `right`.

```ts
{ kind: "dipoles", order: 0 }
{ kind: "dipoles", order: 1, labels: { left: "−", right: "+" } }
{ kind: "dipoles", order: 0.6, magnets: true, labels: { field: "B" } }
```

## pipe

Water in a pipe that changes its width. The speeds are computed. Names: `wide`, `narrow`, `v1`, `v2`, `lines`, `water`.

```ts
{ kind: "pipe", widths: [2, 1] }
```

## around

Water around a ball, or with a `wake` behind it. Names: `lines`, `ball`, `wake`.

```ts
{ kind: "around" }
{ kind: "around", wake: true }
```

## cube

A small box with a flow `"through"` its sides, or with the nine numbers of the `"pull"` in a solid. Names: the sides (`left`, `right`, `front`, `back`, `top`, `bottom`), `sides`, `box`; for the pull `S_xx` ... and all three of a face: `face_x`.

```ts
{ kind: "cube", show: "pull" }
{ kind: "cube", show: "through", flow: { left: [-2, "in"], right: [3, "out"], top: [1], bottom: [0.5] }, sides: ["Δx", "Δy", "Δz"] }
```

# Quantum

## levels

Rungs of energy at their true heights. `holds` puts electrons on them, `jumps` are arrows with or without `light`, `columns` and `joins` show how two atoms make a molecule. Names: each level by its label, `jump0`, `joins`.

```ts
{ kind: "levels", levels: [{ energy: 0, label: "E₁" }, { energy: 3, label: "E₂" }], jumps: [{ from: 1, to: 0, light: "h f" }] }
{ kind: "levels", columns: ["atom", "molecule", "atom"], levels: [{ energy: 0, label: "", column: 0, holds: 1 }, { energy: -1, label: "E₀ − A", column: 1, holds: 2 }, { energy: 1, label: "E₀ + A", column: 1 }, { energy: 0, label: "E₀", column: 2, holds: 1 }], joins: [[0, 1], [0, 2], [3, 1], [3, 2]] }
```

## bands

Names: each band by its label, `gap`, `jump`, `level`.

```ts
{ kind: "bands", bands: [{ from: 0, to: 2, full: 1, label: "full" }, { from: 3, to: 5, label: "empty" }], jump: true }
```

## barrier

A wave that meets a wall higher than its energy. What is left behind it is computed from `energy` (a part of the wall's height) and `wide` (in wavelengths). Names: `wall`, `energy`, `wave`, `after`, `width`.

```ts
{ kind: "barrier", energy: 0.6, wide: 0.5, labels: { wall: "V" } }
```

## sorters

Machines that split a beam, one behind the other. `open` lets only some ways through, `tilt` turns a machine. Names: `beam`, `machine0` ..., `end`.

```ts
{ kind: "sorters", machines: [{ label: "S", ways: ["+", "0", "−"], open: ["+"] }, { label: "T", ways: ["+", "0", "−"], tilt: 30 }], end: "count" }
{ kind: "sorters", machines: [{ label: "S", ways: ["up", "down"], open: ["up"] }], end: "" }
```

## states

Two boxes for two states, and what leads from one to the other. Names: `first`, `second`, `link`, `back`.

```ts
{ kind: "states", labels: { first: "1", second: "2", link: "−A", back: "−A" } }
{ kind: "states", labels: { first: "up", second: "down", link: "turn" }, show: ["first", "second", "link"], arrows: [90, 30] }
```

# Space and time

## spacetime

Place to the right, time upward, light at 45 degrees. `speed` adds the slanted axes of a traveler, `read: true` the lines on which an event is read off there. Names: `x`, `t`, `x2`, `t2`, `light`, and each event and path by its label.

```ts
{ kind: "spacetime", speed: 0.6, events: [{ x: 2.6, t: 3, label: "A", read: true }] }
{ kind: "spacetime", cone: true, events: [{ x: 1, t: 2.6, label: "later" }, { x: 2.8, t: 0.6, label: "elsewhere" }] }
{ kind: "spacetime", paths: [{ through: [[0, 0], [0, 4]], label: "at home" }, { through: [[0, 0], [1.6, 2], [0, 4]], label: "traveler" }] }
```

## lightclock

A light clock at rest and one that flies past, with the triangle. Names: `rest`, `up`, `slanted`, `along`.

```ts
{ kind: "lightclock", speed: 0.6 }
```

# Order

## chain

What leads to what. `because` stands beside the arrows, `cycle: true` closes the circle (3 to 5 steps with at most 17 letters in a line). Names: `step0` ...

```ts
{ kind: "chain", steps: ["The coil turns in the field", "The flux through it changes", "A voltage appears"], because: ["cos θ changes", "rate of change"] }
{ kind: "chain", cycle: true, steps: ["current\ngrows", "flux\ngrows", "voltage\npushes back"] }
```

**Not for:** a list. Boxes with arrows say "this makes that".

## pair

Two sketches beside each other, or `stacked` for wide ones. Two of a kind are drawn at one scale and on one level. Names: `left`, `right`, and all others with the side in front: `point("left.weight")`.

```ts
{ kind: "pair", names: ["A pouch", "A cup"], left: { kind: "free", shows: "A round pouch that grows out of a skin", parts: [{ line: [[-2, -0.9], [-0.9, -0.9], [-1.2, 0.5], [0, 1.4], [1.2, 0.5], [0.9, -0.9], [2, -0.9]], smooth: true, tone: "orange", weight: "thick" }] }, right: { kind: "free", shows: "The front of the pouch is pushed in, so that it has two layers, one inside the other", parts: [{ line: [[-2, -0.9], [-0.9, -0.9], [-1.3, 0.5], [-1.2, 1.3], [-0.8, 0.5], [0, 0], [0.8, 0.5], [1.2, 1.3], [1.3, 0.5], [0.9, -0.9], [2, -0.9]], smooth: true, tone: "orange", weight: "thick" }, { arrow: [[0, 2], [0, 0.35]], tone: "purple" }] } }
{ kind: "pair", names: ["In step", "Opposite"], left: { kind: "waves", rows: [{ waves: 2 }, { waves: 2 }], sum: "" }, right: { kind: "waves", rows: [{ waves: 2 }, { waves: 2, late: 180 }], sum: "" } }
{ kind: "pair", names: ["No field", "In a field"], left: { kind: "dipoles", order: 0, count: [3, 4] }, right: { kind: "dipoles", order: 0.9, count: [3, 4] } }
```

**Teaches well:** before and after, in step and opposite, with and without. The strongest sketch there is when only one thing differs.

# The free kind

For everything else. `shows` says what it is, for people who cannot see it. `points` are named places, and `parts` are drawn in their order. Places are names, `"A~B"` for the middle of two, `"A~B:0.3"` for three tenths of the way, `[x, y]` with y upward, or `[right, away, up]` in space, seen as `view: { turn, lift }` says.

The same parts go into `also` of every other kind, in the coordinates of that scene and with its places.

| Part | What it draws |
| --- | --- |
| `{ line: "A B C" }` | Straight lines. `closed`, `fill` (`true`, or a shade of gray from 0, dark, to 1, light), `dash`, `smooth`, `weight: "thin"`, `"thick"` or `"none"` |
| `{ arrow: "A B" }` | An arrow. `both` puts a head on each end, `smooth` bends it softly through more than two places |
| `{ angle: "A B C" }` | The angle at B. A right angle gets its square |
| `{ circle: "A", r: 2 }` | `r: [3, 1]` with `turn` is an ellipse, `around: [0, 0, 1]` a circle in space |
| `{ arc: "A", r: 2, from: 0, to: 90 }` | Against the clock, counted from the right. `tip: true` gives it a head |
| `{ dot: "A" }` | `sign: "+"`, `"−"`, `"out"` or `"into"` |
| `{ span: "A B", away: 20 }` | A distance, measured beside the two places |
| `{ text: "air", at: "A" }` | Words on a place |
| `{ curve: "x^2", from: 0, to: 2 }` | A graph |
| `{ wave: "A B", tip: true }`, `{ spring: "A B" }` | A photon, a spring |
| `{ ground: "A B" }` | Floor, wall, ceiling: solid on the right as you walk from A to B |
| `{ thing: "car", at: "A", size: 1 }` | A thing, with `turn` and `flip`. Standing things stand on the place, round ones have it in their middle |

Each has a `label`, `plain: true` for a letter that is no symbol (H for heads), a `side` (`"above" "below" "left" "right" "in"`), a `tone` (`"orange" "blue" "gold" "green" "pink" "purple" "ink" "quiet"`) and a `name`. Without a name the label is the name.
`is: 5` on a line, arrow or angle is the length or the degrees that the text gives, for the test to compare.

**Rules of the look:** orange for the one thing the sketch is about, blue and gold for the next two, `quiet` and `dash` for lines that only help. Thick for what matters, thin for the rest. No more than five labels.
Leave air: a sketch that fills its corners cannot be read from a chair away.

```ts
{ kind: "free", shows: "A ray that crosses a surface, and the same ray shifted a little to the side", points: { A: [-3, 4], O: [0, 0], P: [0.9, 0], F: [0, 1.2] }, parts: [{ ground: [[-4, 0], [3, 0]] }, { line: "A O", label: "old way", tone: "blue" }, { line: "A P", label: "new way", tone: "orange" }, { line: "O P", label: "d", weight: "thick", tone: "purple" }, { line: [[0, 0], [0, 4]], dash: true, tone: "quiet" }, { angle: ["F", "O", "A"], label: "θ₁" }] }
{ kind: "free", shows: "A block of 3 by 2 in space", view: { turn: 30, lift: 25 }, points: { O: [0, 0, 0], A: [3, 0, 0], B: [3, 2, 0], C: [0, 2, 0] }, parts: [{ line: "O A B C", closed: true, fill: true, tone: "gold" }, { line: "O A", label: "3 m" }, { line: "A B", label: "2 m" }, { arrow: [[1.5, 1, 0], [1.5, 1, 2]], label: "n", tone: "orange" }, { angle: ["O", "A", "B"] }] }
{ kind: "free", shows: "A planet that gets a short tug toward the Sun, and the two triangles that are equally large", points: { S: [0, 0], A: [-3, 3], B: [0, 3], C: [3, 3], D: [3, 1.6] }, parts: [{ line: "S A B", closed: true, fill: true, tone: "blue", weight: "thin", name: "before" }, { line: "S B D", closed: true, fill: true, tone: "gold", weight: "thin", name: "after" }, { line: "B C", dash: true, tone: "quiet" }, { arrow: "A B", tone: "blue", name: "before" }, { arrow: "B D", tone: "orange", name: "after" }, { arrow: "C D", tone: "purple", label: "tug", name: "tug" }, { thing: "sun", at: "S", size: 0.7, label: "S", side: "below" }, { dot: "A", label: "A", side: "above" }, { dot: "B", label: "B", side: "above" }, { dot: "C", label: "C", side: "above" }, { dot: "D", label: "D", side: "right" }] }
{ kind: "free", shows: "The energy of a crystal as a squashed ball, with a field E and the answer P that leans away from it", parts: [{ circle: [0, 0], r: [2.6, 1.4], turn: 25, fill: true, tone: "blue" }, { line: [[-2.36, -1.1], [2.36, 1.1]], dash: true, tone: "quiet" }, { line: [[0.59, -1.27], [-0.59, 1.27]], dash: true, tone: "quiet" }, { arrow: [[0, 0], [1.8, 1.8]], label: "E", tone: "orange" }, { arrow: [[0, 0], [0.75, 2.3]], label: "P", tone: "purple", side: "left" }] }
{ kind: "free", shows: "A turning wheel beside a mirror, and its image. The arrow of the axle points away from the mirror on one side and toward it on the other", parts: [{ line: [[0, -2], [0, 2.2]], weight: "thick", tone: "blue", label: "mirror", side: "above" }, { circle: [-2.4, 0], r: [0.55, 1.3], fill: true, tone: "gold" }, { circle: [2.4, 0], r: [0.55, 1.3], fill: true, tone: "gold" }, { arrow: [[-2.4, 0], [-3.9, 0]], tone: "orange", label: "L" }, { arrow: [[2.4, 0], [0.9, 0]], tone: "orange", label: "L" }, { arrow: [[-3.2, -0.9], [-3.2, 0.9]], tone: "purple", weight: "thin", name: "turning" }, { arrow: [[3.2, -0.9], [3.2, 0.9]], tone: "purple", weight: "thin", name: "turning" }] }
{ kind: "free", shows: "A plus ion in water. The molecules around it turn their minus side, the large ball, toward it", parts: [{ dot: [0, 0], sign: "+", size: 1.9, name: "ion" }, { thing: "water", at: [1.5, 0], size: 1.1, turn: 90, name: "water" }, { thing: "water", at: [-1.5, 0], size: 1.1, turn: -90, name: "water" }, { thing: "water", at: [0, 1.5], size: 1.1, turn: 180, name: "water" }, { thing: "water", at: [0, -1.5], size: 1.1, name: "water" }] }
{ kind: "free", shows: "A small loop of current that lies flat, and the arrows of A on four sides of it, which go around the way the current runs", view: { turn: 20, lift: 32 }, points: { O: [0, 0, 0] }, parts: [{ circle: "O", r: 0.7, around: [0, 0, 1], tone: "orange", weight: "thick", name: "loop" }, { arc: "O", r: 0.7, from: 200, to: 300, around: [0, 0, 1], tip: true, tone: "orange", weight: "thick", label: "I", name: "loop" }, { line: [[0, 0, 0], [0, 0, 2]], dash: true, tone: "quiet", label: "axis" }, { circle: "O", r: 2.2, around: [0, 0, 1], dash: true, tone: "quiet" }, { arrow: [[2.2, -0.7, 0], [2.2, 0.7, 0]], tone: "blue", label: "A", name: "east" }, { arrow: [[0.7, 2.2, 0], [-0.7, 2.2, 0]], tone: "blue", name: "north" }, { arrow: [[-2.2, 0.7, 0], [-2.2, -0.7, 0]], tone: "blue", name: "west" }, { arrow: [[-0.7, -2.2, 0], [0.7, -2.2, 0]], tone: "blue", name: "south" }] }
{ kind: "free", shows: "A ramp with a staircase on it. The level treads look up, the upright risers look to the side", view: { turn: 24, lift: 22 }, parts: [{ line: [[0, 0, 0], [0, 1.6, 0], [3, 1.6, 1.5], [3, 0, 1.5]], closed: true, fill: true, tone: "gold", weight: "thin", name: "ramp" }, { line: [[0, 0, 0], [0, 1.6, 0], [0, 1.6, 0.5], [0, 0, 0.5]], closed: true, fill: true, tone: "purple", weight: "thin", name: "risers" }, { line: [[0, 0, 0.5], [0, 1.6, 0.5], [1, 1.6, 0.5], [1, 0, 0.5]], closed: true, fill: true, tone: "blue", weight: "thin", name: "treads" }, { line: [[1, 0, 0.5], [1, 1.6, 0.5], [1, 1.6, 1], [1, 0, 1]], closed: true, fill: true, tone: "purple", weight: "thin", name: "risers" }, { line: [[1, 0, 1], [1, 1.6, 1], [2, 1.6, 1], [2, 0, 1]], closed: true, fill: true, tone: "blue", weight: "thin", name: "treads" }, { line: [[2, 0, 1], [2, 1.6, 1], [2, 1.6, 1.5], [2, 0, 1.5]], closed: true, fill: true, tone: "purple", weight: "thin", name: "risers" }, { line: [[2, 0, 1.5], [2, 1.6, 1.5], [3, 1.6, 1.5], [3, 0, 1.5]], closed: true, fill: true, tone: "blue", weight: "thin", name: "treads" }, { arrow: [[1.5, 0.8, 1], [1.5, 0.8, 2.3]], tone: "blue", label: "μ cos θ" }, { arrow: [[0, 0.8, 0.25], [-1.2, 0.8, 0.25]], tone: "purple", label: "μ sin θ" }] }
{ kind: "free", shows: "A photon that hits an atom and lifts an electron to a higher level", parts: [{ wave: [[-3, 0.2], [-0.2, 0.2]], tip: true, tone: "gold", label: "h f" }, { line: [[0, -1], [2.4, -1]], weight: "thick" }, { line: [[0, 1.4], [2.4, 1.4]], weight: "thick" }, { arrow: [[1.2, -1], [1.2, 1.4]], tone: "orange" }, { dot: [1.2, -1], tone: "blue", size: 1.6 }] }
```
