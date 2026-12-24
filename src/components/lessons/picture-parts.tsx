"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/controls";
import type { Point, Theme } from "@/lib/render";

export const WHITE = "#FFFFFF";
export const CYAN = "#8FE8F0";
export const GOLD = "#FFD45E";

/** A slim arrow without a label, with a dark edge that keeps it apart from what lies under it. */
export function dart(ctx: CanvasRenderingContext2D, from: Point, to: Point, color: string, weight = 2, edge?: string) {
  const length = Math.hypot(to.x - from.x, to.y - from.y);
  if (length < 0.5) return;
  const head = Math.min(weight * 4.6, length * 0.62);
  const wide = head * 0.62;
  const shaft = Math.min(weight / 2, wide * 0.5);
  ctx.save();
  ctx.translate(from.x, from.y);
  ctx.rotate(Math.atan2(to.y - from.y, to.x - from.x));
  ctx.beginPath();
  for (const [x, y] of [[0, -shaft], [length - head, -shaft], [length - head, -wide], [length, 0], [length - head, wide], [length - head, shaft], [0, shaft]]) ctx.lineTo(x, y);
  ctx.closePath();
  if (edge) {
    ctx.lineWidth = 4;
    ctx.lineJoin = "round";
    ctx.strokeStyle = edge;
    ctx.stroke();
  }
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

/** A small arrowhead in the middle of a line. */
export function headAt(ctx: CanvasRenderingContext2D, before: Point, after: Point, color: string, size = 6) {
  const a = Math.atan2(after.y - before.y, after.x - before.x);
  ctx.save();
  ctx.translate(after.x, after.y);
  ctx.rotate(a);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (const [x, y] of [[size, 0], [-size * 0.7, -size * 0.75], [-size * 0.7, size * 0.75]]) ctx.lineTo(x, y);
  ctx.fill();
  ctx.restore();
}

/** Plain words straight on the ground. `within` keeps them from running over the side of a narrow picture. */
export function words(ctx: CanvasRenderingContext2D, theme: Theme, text: string, x: number, y: number, align: CanvasTextAlign = "left", within?: number) {
  ctx.font = `600 15px ${theme.sans}`;
  if (within && align !== "center") {
    const wide = ctx.measureText(text).width + 6;
    x = align === "right" ? Math.max(wide, x) : Math.min(within - wide, x);
  }
  ctx.textAlign = align;
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = theme.ink;
  ctx.fillText(text, x, y);
}

/** What to do with the picture, in one line, and what its colors mean. */
export const Task = ({ children, colors }: { children: ReactNode; colors?: readonly (readonly [name: string, color: string])[] }) => (
  <div className="px-4 pt-3.5 min-[900px]:px-7">
    <p className="text-lg font-bold leading-snug">{children}</p>
    {colors && (
      <ul className="mt-1 flex flex-wrap gap-x-5 gap-y-0.5">
        {colors.map(([name, color]) => (
          <li key={name} className="flex items-center gap-2"><span className="size-3 rounded-full" style={{ background: color }} aria-hidden />{name}</li>
        ))}
      </ul>
    )}
  </div>
);

/** A button that stays pressed. It keeps its light ground under the mouse, so that its dark words can be read. */
export const Toggle = ({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) => (
  <Button className="min-h-12 aria-pressed:hover:!bg-ink" aria-pressed={on} onClick={onClick}>{children}</Button>
);

/** One of a few pictures. */
export const Choice = <T extends string>({ label, options, value, onChange, children }: {
  label: string; options: readonly T[]; value: T; onChange: (value: T) => void; children?: ReactNode;
}) => (
  <div className="flex flex-wrap gap-2.5 pt-3">
    <div role="group" aria-label={label} className="contents">
      {options.map((name) => <Toggle key={name} on={name === value} onClick={() => onChange(name)}>{name}</Toggle>)}
    </div>
    {children}
  </div>
);
