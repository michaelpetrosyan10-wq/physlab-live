"use client";

import { useRef, useState, type ReactNode } from "react";
import { FLARE } from "@/lib/art/kit";
import { useCanvas, type Paint } from "@/lib/hooks/use-canvas";
import { fixed } from "@/lib/lab/format";
import { plate, stroke, type Point } from "@/lib/render";
import { disc, paintBall } from "@/lib/render/shapes";
import { Board, Slider, Sliders } from "./parts";
import { Choice, CYAN, dart, headAt, Task, WHITE, words } from "./picture-parts";
import { chain, cornu, edgeBrightness, edgeTotal } from "./pictures";

const FAINT = "rgb(255 255 255 / 0.3)";

/** Equal waves, each a little later than the last, laid tip to tail. The orange arrow is their sum. */
function Chain({ children }: { children?: ReactNode }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [n, setN] = useState(12);
  const [degrees, setDegrees] = useState(10);
  const turn = (degrees * Math.PI) / 180;
  const corners = chain(n, turn);
  const total = Math.hypot(corners[n].x, corners[n].y);
  const gone = total < 0.05;

  const paint: Paint = (ctx, box, theme) => {
    ctx.clearRect(0, 0, box.width, box.height);
    // Arrows keep their length while they turn. A bent chain is at most 0.725 of its length high.
    const unit = Math.min(64, (box.width - 80) / n, (box.height - 84) / Math.max(1, 0.725 * n));
    const [xs, ys] = [corners.map((c) => c.x), corners.map((c) => c.y)];
    const middle = { x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2 };
    const at = ({ x, y }: Point): Point => ({ x: box.width / 2 + (x - middle.x) * unit, y: box.height / 2 - (y - middle.y) * unit });
    // All corners lie on one circle. It is shown once there is room for it.
    const radius = (0.5 * unit) / Math.abs(Math.sin(turn / 2));
    const center = at({ x: 0.5, y: 0.5 / Math.tan(turn / 2) });
    if (degrees > 0 && degrees < 360 && radius + 4 < Math.min(center.x, box.width - center.x, center.y, box.height - center.y)) {
      ctx.setLineDash([0, 8]);
      ctx.lineCap = "round";
      ctx.lineWidth = 3;
      ctx.strokeStyle = FAINT;
      ctx.beginPath();
      ctx.arc(center.x, center.y, radius, 0, 2 * Math.PI);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    const points = corners.map(at);
    // The angle from one arrow to the next, shown at the first corner.
    if (degrees > 0 && unit > 40) {
      const [, corner] = points;
      const arm = unit * 0.9;
      stroke(ctx, [corner, { x: corner.x + arm, y: corner.y }], CYAN, 2.5, { dash: [0, 6] });
      ctx.beginPath();
      ctx.lineWidth = 3;
      ctx.strokeStyle = CYAN;
      ctx.arc(corner.x, corner.y, arm * 0.62, 0, -turn, true);
      ctx.stroke();
    }
    for (let i = 0; i < n; i++) dart(ctx, points[i], points[i + 1], WHITE, 3, theme.paper);
    const [start, end] = [points[0], points[n]];
    if (gone) disc(ctx, start, 8, FLARE);
    else dart(ctx, start, end, FLARE, 6, theme.paper);
    disc(ctx, start, 5, WHITE);
    if (gone) return plate(ctx, theme, "Total: nothing", start.x, start.y + 34, { color: FLARE, within: box.width });
    // Beside the orange arrow, on the side away from the chain.
    const [dx, dy] = [(end.x - start.x) / (total * unit), (end.y - start.y) / (total * unit)];
    const reach = 14 + 24 * Math.abs(dy);
    plate(ctx, theme, "Total", (start.x + end.x) / 2 + dy * reach, (start.y + end.y) / 2 - dx * reach + 5, { color: FLARE, within: box.width });
  };
  useCanvas(ref, paint);

  return (
    <Board
      canvas={ref}
      label={`${n} arrows laid tip to tail, each turned ${degrees} degrees from the last. ${gone ? "The chain closes, and the total is nothing." : `The total is as long as ${fixed(total, 1)} arrows.`}`}
      top={<Task colors={[["One wave each", WHITE], ["The total", FLARE]]}>Turn the arrows until the total is nothing.</Task>}
      numbers={[["Turned in all", `${n * degrees}°`], ["Length of the total", `${fixed(total, 2)} arrows`], ["Strength, one alone = 1", fixed(total * total, 1)]]}
    >
      <Sliders>
        <Slider label="Angle from one to the next" value={degrees} min={0} max={360} step={1} show={`${degrees}°`} onChange={setDegrees} />
        <Slider label="Number of arrows" value={n} min={2} max={20} step={1} show={String(n)} onChange={setN} />
      </Sliders>
      {children}
    </Board>
  );
}

/** The spiral is drawn out to here, in ever thinner lines, or its coils would be blots. */
const COILS = [[0, 2.9, 4], [2.9, 4.3, 2], [4.3, 6, 1]] as const;
/** Green light of 500 nm on a wall 1 m behind the edge: half a millimeter for each unit of the spiral. */
const MM = 0.5;
const [DARK, LIT] = [-1.5, 2];
const HEADS = 0.25;

/** Light beside the edge of a shadow, as a walk along Cornu's spiral. */
function Spiral({ children }: { children?: ReactNode }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [mm, setMm] = useState(-0.4);
  const u = mm / MM;
  const total = Math.hypot(edgeTotal(u).x, edgeTotal(u).y) / Math.SQRT2;
  const light = edgeBrightness(u);
  const place = mm === 0 ? "at the edge" : `${fixed(Math.abs(mm), 2)} mm into the ${mm > 0 ? "light" : "shadow"}`;

  const paint: Paint = (ctx, box, theme) => {
    ctx.clearRect(0, 0, box.width, box.height);
    // The wall, as bright as it really is at each place.
    const wall = { x: 16, y: box.height - 50, w: box.width - 32, h: 30 };
    const along = (where: number) => wall.x + ((where - DARK) / (LIT - DARK)) * wall.w;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(wall.x, wall.y, wall.w, wall.h, 9);
    ctx.fillStyle = "#04110F";
    ctx.fill();
    ctx.clip();
    for (let x = 0; x < wall.w; x += 2) {
      // Whole pixels, so that no seams show.
      ctx.fillStyle = `rgb(150 255 178 / ${Math.min(1, edgeBrightness((DARK + ((x + 1) / wall.w) * (LIT - DARK)) / MM) / 1.38)})`;
      ctx.fillRect(wall.x + x, wall.y, 2, wall.h);
    }
    ctx.restore();
    words(ctx, theme, "Shadow", wall.x + 2, box.height - 4);
    words(ctx, theme, "Light", wall.x + wall.w - 2, box.height - 4, "right");
    words(ctx, theme, "Edge", along(0), box.height - 4, "center");

    const room = wall.y - 12;
    const wide = box.width > 420;
    const scale = Math.min(room / 1.62, (box.width - (wide ? 90 : 120)) / 1.8);
    // On a phone it stands a little to the right, for the words on its left.
    const at = (p: Point): Point => ({ x: box.width / 2 + (wide ? 0 : 24) + p.x * scale, y: room / 2 + 4 - p.y * scale });
    const line = (from: number, to: number, color: string) => {
      for (const [near, away, width] of COILS) {
        for (const [a, b] of [[Math.max(from, -away), Math.min(to, -near)], [Math.max(from, near), Math.min(to, away)]]) {
          if (a >= b) continue;
          const points: Point[] = [];
          for (let v = a; v < b; v += 0.02) points.push(at(cornu(v)));
          stroke(ctx, [...points, at(cornu(b))], color, width);
        }
      }
    };
    // The covered strips stay faint, the open ones are laid out.
    line(u, 6, "rgb(255 255 255 / 0.3)");
    line(-6, u, WHITE);
    for (let v = -2.75; v <= Math.min(u, 2.75); v += HEADS) headAt(ctx, at(cornu(v - 0.02)), at(cornu(v)), WHITE, 7);
    const [far, near, end] = [at({ x: -0.5, y: -0.5 }), at({ x: 0.5, y: 0.5 }), at(cornu(u))];
    stroke(ctx, [far, near], CYAN, 2.5, { dash: [0, 7] });
    if (Math.hypot(end.x - far.x, end.y - far.y) > 6) dart(ctx, far, end, FLARE, 6, theme.paper);
    disc(ctx, far, 5, WHITE);
    paintBall(ctx, { x: along(mm), y: wall.y + wall.h / 2 }, 11);
    const coil = scale * 0.31 + 12;
    if (wide) words(ctx, theme, "Strips far away", far.x - coil, far.y + 5, "right", box.width);
    // The loose end is named beside itself, or beside the coil it runs around in.
    if (u < -1) words(ctx, theme, "Loose end", far.x + coil, far.y + 5);
    else if (u <= 0) words(ctx, theme, "Loose end", end.x - 14, end.y - 10, "right", box.width);
    else if (u <= 0.6) words(ctx, theme, "Loose end", end.x + 14, end.y + 22, "left", box.width);
    else words(ctx, theme, "Loose end", wide ? near.x + coil : near.x - coil, near.y + 5, wide ? "left" : "right");
  };
  useCanvas(ref, paint);

  return (
    <Board
      canvas={ref}
      label={`Cornu's spiral, for a spot ${place}. The open strips add up to an arrow ${fixed(total, 2)} times as long as for full light, so the brightness is ${fixed(light, 2)}.`}
      top={<Task colors={[["Open strips", WHITE], ["Their total", FLARE], ["Total with nothing covered", CYAN]]}>Walk out of the shadow and follow the loose end.</Task>}
      numbers={[["Total, full light = 1", fixed(total, 2)], ["Brightness, full light = 1", fixed(light, 2)]]}
    >
      <Sliders>
        <Slider label="Your spot on the wall" value={mm} min={DARK} max={LIT} step={0.02} show={place} onChange={(value) => setMm(Math.round(value * 50) / 50)} />
      </Sliders>
      {children}
    </Board>
  );
}

const VIEWS = ["Edge of a shadow", "Equal turns"] as const;

/** For the lesson on interference: a row of equal senders. */
export const ArrowRow = () => <Chain />;

/** For the lesson on diffraction: the spiral, and the closed ring from the start of the lesson. */
export function ArrowSpiral() {
  const [view, setView] = useState<(typeof VIEWS)[number]>(VIEWS[0]);
  const Shown = view === VIEWS[0] ? Spiral : Chain;
  return <Shown><Choice label="Which arrows" options={VIEWS} value={view} onChange={setView} /></Shown>;
}
