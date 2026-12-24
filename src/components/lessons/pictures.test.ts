import { describe, expect, it } from "vitest";
import { PLOTS, type PlotSpec } from "@/lib/lessons/plots";
import {
  chain, chargeField, chargeLines, cornu, edgeBrightness, edgeTotal, fastField, inside, jiggle, liftChance, offShell, ringSums,
  scattered, squeezed, tap, whirl, wireField, wireLines, type Source,
} from "./pictures";

const { PI, abs, atan2, cos, hypot, sin, sqrt } = Math;
const length = ({ x, y }: { x: number; y: number }) => hypot(x, y);

describe("scattered places", () => {
  it("are Halton's numbers and fill the box evenly at every count", () => {
    expect([1, 2, 3, 4].map((i) => scattered(i, 2))).toEqual([0.5, 0.25, 0.75, 0.125]);
    [1 / 3, 2 / 3, 1 / 9].forEach((place, i) => expect(scattered(i + 1, 3)).toBeCloseTo(place, 12));
    for (const count of [20, 40, 100]) {
      const places = Array.from({ length: count }, (_, i) => ({ x: scattered(i + 1, 2), y: scattered(i + 1, 3) }));
      for (const [left, low] of [[0, 0], [0, 0.5], [0.5, 0], [0.5, 0.5]]) {
        const here = places.filter((p) => p.x >= left && p.x < left + 0.5 && p.y >= low && p.y < low + 0.5).length;
        expect(abs(here - count / 4)).toBeLessThan(3);
      }
    }
  });
});

describe("arrows laid tip to tail", () => {
  it("agree with the formula of the diffraction lesson", () => {
    for (const n of [2, 5, 12, 20]) {
      for (const degrees of [1, 17, 60, 145, 200, 359]) {
        const half = (degrees * PI) / 360;
        expect(length(chain(n, 2 * half)[n])).toBeCloseTo(abs(sin(n * half) / sin(half)), 9);
      }
      expect(length(chain(n, 0)[n])).toBe(n);
      expect(length(chain(n, (2 * PI) / n)[n])).toBeCloseTo(0, 9);
    }
  });
  it("give the numbers of the lessons' questions", () => {
    expect(length(chain(4, PI / 3)[4]) ** 2).toBeCloseTo(3, 9);
    expect(length(chain(2, PI / 2)[2]) ** 2).toBeCloseTo(2, 9);
    // The first little beam is about 1/22 as bright as the big one.
    const best = Math.max(...Array.from({ length: 200 }, (_, i) => length(chain(200, ((1 + i / 200) * 2 * PI) / 200)[200]) ** 2));
    expect(200 ** 2 / best).toBeCloseTo(21.2, 0);
  });
});

describe("Cornu's spiral", () => {
  it("has the known values of the Fresnel integrals", () => {
    expect(cornu(1).x).toBeCloseTo(0.779893, 5);
    expect(cornu(1).y).toBeCloseTo(0.438259, 5);
    expect(cornu(-2).x).toBeCloseTo(-0.488253, 5);
    expect(cornu(-2).y).toBeCloseTo(-0.343416, 5);
    expect(hypot(cornu(8.9).x - 0.5, cornu(8.9).y - 0.5)).toBeLessThan(0.04);
  });
  it("gives a quarter of the light at the edge, and the bands beside it", () => {
    expect(edgeBrightness(0)).toBe(0.25);
    expect(length(edgeTotal(0))).toBeCloseTo(length({ x: 1, y: 1 }) / 2, 12);
    expect(edgeBrightness(1.217)).toBeCloseTo(1.37, 2);
    expect(edgeBrightness(1.873)).toBeCloseTo(0.778, 2);
    expect(edgeBrightness(-3)).toBeLessThan(0.01);
    expect(edgeBrightness(8.5)).toBeGreaterThan(0.94);
  });
  it("agrees with the lesson's graph of the shadow", () => {
    const [, , light] = (PLOTS.shadow as PlotSpec).curves[0];
    // Green light of 500 nm on a wall 1 m away: half a millimeter for each unit.
    for (const u of [-2, -0.6, 0, 0.8, 1.217, 2.4, 3.6]) expect(edgeBrightness(u)).toBeCloseTo(light(u / 2, { b: 1, l: 500 }), 2);
  });
});

/** The flux out of a ball, added up over its skin from the field in space. */
function ballFlux(charges: Source[], ring: { x: number; y: number; r: number }): number {
  let sum = 0;
  const [rows, columns] = [300, 300];
  for (let i = 0; i < rows; i++) {
    const c = -1 + (2 * (i + 0.5)) / rows;
    const s = sqrt(1 - c * c);
    for (let j = 0; j < columns; j++) {
      const a = (2 * PI * (j + 0.5)) / columns;
      const n = [s * cos(a), s * sin(a), c];
      for (const q of charges) {
        const d = [ring.x + ring.r * n[0] - q.x, ring.y + ring.r * n[1] - q.y, ring.r * n[2]];
        sum += (q.amount * (d[0] * n[0] + d[1] * n[1] + d[2] * n[2])) / hypot(...d) ** 3;
      }
    }
  }
  // Divided by 4π, so that a charge of 1 gives 1.
  return (sum * ring.r ** 2) / (rows * columns);
}

describe("fields and the ring", () => {
  const pair: Source[] = [{ x: -0.75, y: 0, amount: 1 }, { x: 0.75, y: 0, amount: -1 }];
  it("spreading has divergence 2 and circling has curl 2, wherever the ring is", () => {
    for (const ring of [{ x: 0, y: 0, r: 0.6 }, { x: 1.7, y: -0.9, r: 0.4 }]) {
      const area = PI * ring.r ** 2;
      const spread = ringSums((p) => p, ring);
      const turn = ringSums(({ x, y }) => ({ x: -y, y: x }), ring);
      expect([spread.out / area, spread.along / area]).toEqual([expect.closeTo(2, 9), expect.closeTo(0, 9)]);
      expect([turn.out / area, turn.along / area]).toEqual([expect.closeTo(0, 9), expect.closeTo(2, 9)]);
    }
  });
  it("a tap and a whirl count only when the ring goes around them", () => {
    for (const [field, key] of [[tap(10, 0.35), "out"], [whirl(10, 0.35), "along"]] as const) {
      const other = key === "out" ? "along" : "out";
      expect(ringSums(field, { x: 0.2, y: 0.1, r: 0.8 })[key]).toBeCloseTo(10, 3);
      expect(ringSums(field, { x: 0.2, y: 0.1, r: 0.8 })[other]).toBeCloseTo(0, 3);
      expect(ringSums(field, { x: 1.4, y: 0.3, r: 0.6 })[key]).toBeCloseTo(0, 6);
      // Well inside the core it is the share of the area.
      expect(ringSums(field, { x: 0.05, y: 0, r: 0.2 })[key]).toBeCloseTo(10 * (0.2 / 0.35) ** 2, 6);
    }
  });
  it("the flux out of a ball is the charge inside, and E never circles", () => {
    const charges: Source[] = [{ x: 0.3, y: 0.1, amount: 1 }, { x: -0.9, y: 0.4, amount: -2 }, { x: 1.6, y: 0, amount: 1 }];
    for (const ring of [{ x: 0, y: 0, r: 0.6 }, { x: -0.3, y: 0, r: 1.3 }, { x: 0.8, y: -1, r: 0.5 }]) {
      expect(ballFlux(charges, ring)).toBeCloseTo(inside(charges, ring), 2);
      expect(ringSums(chargeField(charges), ring, charges).along).toBeCloseTo(0, 6);
    }
  });
  it("stays right when the ring all but touches a charge or a wire", () => {
    // Places that the sliders reach. The first misses the charge by 0.00006.
    const one: Source[] = [{ x: 0.01, y: 0, amount: 1 }];
    const two: Source[] = [{ x: -0.75, y: 0, amount: -1 }, { x: 0.75, y: 0, amount: -1 }];
    for (const ring of [{ x: 0, y: 0.8, r: 0.8 }, { x: 0.02, y: 0.8, r: 0.8 }, { x: 0.5, y: 0.1, r: 0.5 }]) expect(ringSums(chargeField(one), ring, one).along).toBeCloseTo(0, 3);
    for (const ring of [{ x: 0, y: 0.9, r: 0.9 }, { x: -0.74, y: 0.9, r: 0.9 }, { x: 1.9, y: 0.8, r: 1.4 }]) {
      for (const wires of [one, two]) {
        const sums = ringSums(wireField(wires), ring, wires);
        expect(sums.along).toBeCloseTo(inside(wires, ring), 3);
        expect(sums.out).toBeCloseTo(0, 3);
      }
    }
  });
  it("an empty ball between two plus charges takes in as much as it lets out", () => {
    const charges: Source[] = [{ x: -0.75, y: 0, amount: 1 }, { x: 0.75, y: 0, amount: 1 }];
    expect(ballFlux(charges, { x: 0, y: 0, r: 0.4 })).toBeCloseTo(0, 3);
    const field = chargeField(charges);
    expect(field({ x: 0.2, y: 0 }).x).toBeLessThan(0);
    expect(field({ x: 0, y: 0.2 }).y).toBeGreaterThan(0);
  });
  it("four plus charges push inward everywhere in their plane, and the way out is across it", () => {
    const charges: Source[] = [[-0.85, -0.85], [-0.85, 0.85], [0.85, -0.85], [0.85, 0.85]].map(([x, y]) => ({ x, y, amount: 1 }));
    const field = chargeField(charges);
    for (let a = 0; a < 2 * PI; a += 0.1) {
      const v = field({ x: 0.3 * cos(a), y: 0.3 * sin(a) });
      expect(v.x * cos(a) + v.y * sin(a)).toBeLessThan(0);
    }
    expect(ballFlux(charges, { x: 0, y: 0, r: 0.3 })).toBeCloseTo(0, 3);
  });
  it("B circles around the current inside, and never flows out", () => {
    const wires: Source[] = [{ x: -0.75, y: 0, amount: -1 }, { x: 0.75, y: 0, amount: -1 }];
    for (const ring of [{ x: 0, y: 0, r: 1.2 }, { x: 0.8, y: 0.1, r: 0.5 }, { x: 0, y: 1.2, r: 0.5 }, { x: 0.2, y: 0, r: 0.54 }]) {
      const sums = ringSums(wireField(wires), ring, wires);
      expect(sums.along).toBeCloseTo(inside(wires, ring), 6);
      expect(sums.out).toBeCloseTo(0, 6);
    }
  });
  it("a close pair has twice the field at the tip as at the side, and an eighth at twice the distance", () => {
    const field = chargeField([{ x: 0.05, y: 0, amount: 1 }, { x: -0.05, y: 0, amount: -1 }]);
    const [tip, side, far] = [{ x: 1, y: 0 }, { x: 0, y: 1 }, { x: 2, y: 0 }].map((p) => length(field(p)));
    expect(tip / side).toBeCloseTo(2, 1);
    expect(tip / far).toBeCloseTo(8, 0);
  });
  it("lines run from plus to minus, keep the count, and follow the field", () => {
    const lines = chargeLines(pair, 16);
    expect(lines).toHaveLength(16);
    for (const line of lines) expect(hypot(line[line.length - 1].x - 0.75, line[line.length - 1].y)).toBeLessThan(0.06);
    // For charges on one line, the angles they are seen at fix each line: cos a − cos b stays the same.
    for (const line of lines) {
      const sum = ({ x, y }: { x: number; y: number }) => cos(atan2(y, x + 0.75)) - cos(atan2(y, x - 0.75));
      for (const p of line.slice(1, -1)) expect(sum(p)).toBeCloseTo(sum(line[0]), 2);
    }
    expect(chargeLines([{ x: 0, y: 0, amount: 1 }], 12)).toHaveLength(12);
  });
  it("lines around wires close up", () => {
    const one = wireLines([{ x: 0, y: 0, amount: -1 }], 0.06, 3);
    expect(one.length).toBeGreaterThan(5);
    for (const line of one) {
      expect(line[line.length - 1]).toEqual(line[0]);
      for (const p of line) expect(length(p) / length(line[0])).toBeCloseTo(1, 3);
    }
    for (const second of [-1, 1]) {
      const two = wireLines([{ x: -0.75, y: 0, amount: -1 }, { x: 0.75, y: 0, amount: second }], 0.06, 3);
      const closed = two.filter((line) => line[line.length - 1] === line[0]);
      expect(two.length).toBeGreaterThan(8);
      expect(closed.length).toBeGreaterThanOrEqual(two.length - 1);
    }
  });
});

describe("the field of a fast charge", () => {
  it("is weaker ahead and stronger at the side, as the lesson says", () => {
    const v = sqrt(0.99);
    expect(fastField(v, 0)).toBeCloseTo(0.01, 9);
    expect(fastField(v, PI / 2)).toBeCloseTo(10, 9);
    expect(fastField(0, 1)).toBe(1);
    const [, , curve] = (PLOTS.flatten as PlotSpec).curves[0];
    expect(typeof curve(90, { v: 0.9 })).toBe("number");
  });
  it("keeps the flux between two lines the same when the charge moves", () => {
    for (const v of [0, 0.5, 0.9]) {
      for (const angle of [0.3, 1, 1.5, 2.4]) {
        // The flux through the cap that this line sweeps out, as a share of the whole.
        const [end, n] = [squeezed(angle, v), 4000];
        let sum = 0;
        for (let i = 0; i < n; i++) {
          const a = (end * (i + 0.5)) / n;
          sum += (fastField(v, a) * sin(a) * end) / n / 2;
        }
        expect(sum).toBeCloseTo((1 - cos(angle)) / 2, 5);
      }
    }
  });
  it("joins old and new lines on the shell without losing any", () => {
    const [r, v] = [2, 0.8];
    for (const angle of [0.3, 1, 1.5, 2.4]) {
      const out = squeezed(angle, v);
      const p = offShell(r, v, out);
      expect(length(p)).toBeCloseTo(r, 12);
      expect(atan2(p.y, p.x - v * r)).toBeCloseTo(out, 12);
      // Old field through the part of the shell ahead of that place, added up over the shell itself.
      const [end, n] = [atan2(p.y, p.x), 4000];
      let sum = 0;
      for (let i = 0; i < n; i++) {
        const a = (end * (i + 0.5)) / n;
        const [dx, dy] = [r * cos(a) - v * r, r * sin(a)];
        const d = hypot(dx, dy);
        const straight = (dx * cos(a) + dy * sin(a)) / d;
        sum += ((fastField(v, atan2(dy, dx)) / d ** 2) * straight * r * r * sin(a) * end) / n / 2;
      }
      expect(sum).toBeCloseTo((1 - cos(angle)) / 2, 5);
    }
  });
});

describe("the ratchet", () => {
  const [, , curve] = (PLOTS.ratchet as PlotSpec).curves[0];
  it("agrees with the lesson's graph at zero load", () => {
    for (const [h, c] of [[300, 300], [400, 300], [300, 200], [200, 400]]) {
      expect(liftChance(h) / liftChance(c) - 1).toBeCloseTo(curve(0, { h, c }), 9);
    }
  });
  it("goes nowhere at one temperature, forward with a cold catch, back with a hot one", () => {
    // A small repeatable stream of random numbers.
    let seed = 7;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const net = (vanes: number, latch: number) => {
      const tries = 200000;
      let sum = 0;
      for (let i = 0; i < tries; i++) sum += jiggle(vanes, latch, random);
      return sum / tries;
    };
    expect(net(300, 300)).toBeCloseTo(0, 2);
    expect(net(300, 200)).toBeCloseTo(liftChance(300) - liftChance(200), 2);
    expect(net(300, 400)).toBeCloseTo(liftChance(300) - liftChance(400), 2);
    expect(liftChance(400) * 2).toBeLessThan(1);
  });
});

describe("small steps", () => {
  it("shows a quarter of the error for half the step", () => {
    const { sliders, readout } = PLOTS.smallsteps as PlotSpec;
    const [key] = sliders[0];
    const errors = (n: number) => (readout?.({ [key]: n }) ?? []).filter(([, value]) => value.endsWith(" mm")).map(([, value]) => parseFloat(value));
    const [[plain, half], [plainFine, halfFine]] = [errors(10), errors(20)];
    expect([plain, half, plainFine, halfFine]).toEqual([30.6, 1.5, 18.4, 0.4]);
  });
});
