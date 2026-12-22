"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { IconButton } from "@/components/ui/controls";
import { compact, fixed } from "@/lib/lab/format";
import type { ModuleId, Params } from "@/lib/lab/modules";
import {
  dampingRatio, dampingRegime, dragConstant, dragForce, inclineForces, naturalFrequency,
  oscillatorForces, projectileDerivative, terminalVelocity, theoreticalPeriod, totalEnergy,
  type Frame, type InclineParams, type OscillatorParams, type ProjectileParams,
} from "@/lib/physics";
import { Equation, Frac, N, O, Pow, Rate, Sub, T, V } from "./math-tree";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-4 first:border-t-0 first:pt-0">
      <h3 className="text-sm font-semibold">{title}</h3>
      {children}
    </section>
  );
}

/** Negative numbers get brackets, so "a × −3" reads correctly. */
const plug = (n: number, digits = 2) => (n < 0 ? `(${fixed(n, digits)})` : fixed(n, digits));

function Values({ rows }: { rows: [label: string, value: string][] }) {
  return (
    <dl className="mt-2 grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 text-sm">
      {rows.map(([label, value]) => (
        <div key={label} className="contents">
          <dt className="text-muted">{label}</dt>
          <dd className="text-right font-medium tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function ProjectileMath({ p, frame }: { p: ProjectileParams; frame: Frame }) {
  const c = dragConstant(p);
  const speed = Math.hypot(frame.vx, frame.vy);
  const [, , ax, ay] = projectileDerivative(p)(frame.t, frame.state);
  const drag = dragForce(p, frame.vx, frame.vy);
  const vt = terminalVelocity(p);
  return (
    <>
      <Block title="Differential equations">
        <Equation>
          <Rate of={<Sub of="v" sub="x" />} /><O>=</O><O>−</O>
          <Frac top={<V>c</V>} bottom={<V>m</V>} /><V>v</V><Sub of="v" sub="x" />
        </Equation>
        <Equation>
          <Rate of={<Sub of="v" sub="y" />} /><O>=</O><O>−</O><V>g</V><O>−</O>
          <Frac top={<V>c</V>} bottom={<V>m</V>} /><V>v</V><Sub of="v" sub="y" />
        </Equation>
        <Equation>
          <V>c</V><O>=</O><Frac top={<N>1</N>} bottom={<N>2</N>} />
          <V>ρ</V><Sub of="C" sub="d" /><V>A</V>
          <O>=</O><N>{c.toFixed(5)}</N><T> kg/m</T>
        </Equation>
        <p className="text-sm text-muted">
          Drag links the two directions through the speed <span className="font-math italic">v</span>, so
          there is no exact formula for the path. RK4 finds it step by step.
        </p>
      </Block>
      <Block title="With this moment's values">
        <Equation>
          <Sub of="a" sub="x" /><O>=</O><O>−</O>
          <Frac top={<N>{c.toFixed(5)}</N>} bottom={<N>{p.mass}</N>} />
          <O>×</O><N>{fixed(speed)}</N><O>×</O><N>{plug(frame.vx)}</N>
          <O>=</O><N>{fixed(ax)}</N>
        </Equation>
        <Equation>
          <Sub of="a" sub="y" /><O>=</O><O>−</O><N>{p.gravity}</N><O>−</O>
          <Frac top={<N>{c.toFixed(5)}</N>} bottom={<N>{p.mass}</N>} />
          <O>×</O><N>{fixed(speed)}</N><O>×</O><N>{plug(frame.vy)}</N>
          <O>=</O><N>{fixed(ay)}</N>
        </Equation>
        <Values rows={[
          ["Speed", `${fixed(speed)} m/s`],
          ["Drag force", `${fixed(Math.hypot(drag.x, drag.y))} N`],
          ["Weight", `${fixed(p.mass * p.gravity)} N`],
          ["Terminal speed", Number.isFinite(vt) ? `${fixed(vt, 1)} m/s` : "None without air"],
        ]} />
      </Block>
    </>
  );
}

function InclineMath({ p, frame }: { p: InclineParams; frame: Frame }) {
  const f = inclineForces(p, frame.state[1]);
  const still = f.regime === "static";
  return (
    <>
      <Block title="Differential equation">
        <Equation>
          <V>m</V><Rate of={<V>v</V>} /><O>=</O><Sub of="F" sub="app" /><O>−</O>
          <V>m</V><V>g</V><mi>sin</mi><V>θ</V><O>+</O><Sub of="F" sub="f" />
        </Equation>
        <Equation><Sub of="F" sub="N" /><O>=</O><V>m</V><V>g</V><mi>cos</mi><V>θ</V></Equation>
        <Equation>
          <O>|</O><Sub of="F" sub="f" /><O>|</O>
          {still
            ? <><O>≤</O><Sub of="μ" sub="s" /><Sub of="F" sub="N" /></>
            : <><O>=</O><Sub of="μ" sub="k" /><Sub of="F" sub="N" /></>}
        </Equation>
        <p className="text-sm text-muted">
          {still
            ? "The block is held. Static friction matches whatever is needed, up to its limit."
            : "The block is sliding. Kinetic friction has a fixed size and opposes the motion."}
        </p>
      </Block>
      <Block title="With this moment's values">
        <Equation>
          <Sub of="F" sub="N" /><O>=</O><N>{p.mass}</N><O>×</O><N>{p.gravity}</N><O>×</O>
          <mi>cos</mi><N>{p.angle}°</N><O>=</O><N>{fixed(f.normal)}</N><T> N</T>
        </Equation>
        <Equation>
          <V>a</V><O>=</O>
          <Frac
            top={<><N>{fixed(p.appliedForce, 1)}</N><O>−</O><N>{fixed(f.weightParallel)}</N><O>+</O><N>{plug(f.friction)}</N></>}
            bottom={<N>{p.mass}</N>}
          />
          <O>=</O><N>{fixed(f.acceleration)}</N>
        </Equation>
        <Values rows={[
          ["Weight along the slope", `${fixed(f.weightParallel)} N`],
          ["Friction", `${fixed(Math.abs(f.friction))} N`],
          ["Most static friction can hold", `${fixed(f.maxStatic)} N`],
          ["Net force (up the slope is positive)", `${fixed(f.net)} N`],
        ]} />
      </Block>
    </>
  );
}

const REGIMES = {
  undamped: "Undamped: it swings forever.",
  underdamped: "Underdamped: it swings, a little less each time.",
  critical: "Critically damped: the fastest return without overshooting.",
  overdamped: "Overdamped: it creeps back without swinging.",
};

function OscillatorMath({ p, frame }: { p: OscillatorParams; frame: Frame }) {
  const f = oscillatorForces(p, frame.x, frame.vx);
  const period = theoreticalPeriod(p);
  return (
    <>
      <Block title="Differential equation">
        <Equation>
          <V>m</V>
          <Frac top={<><Pow of={<V>d</V>} to="2" /><V>x</V></>} bottom={<><V>d</V><Pow of={<V>t</V>} to="2" /></>} />
          <O>=</O><O>−</O><V>k</V><V>x</V><O>−</O><V>b</V><Rate of={<V>x</V>} />
        </Equation>
        {/* A plain √ sign: <msqrt> draws nothing without a dedicated math font. */}
        <Equation>
          <V>ζ</V><O>=</O>
          <Frac top={<V>b</V>} bottom={<><N>2</N><O>√</O><O>(</O><V>k</V><V>m</V><O>)</O></>} />
          <O>=</O><N>{fixed(dampingRatio(p), 3)}</N>
        </Equation>
        <p className="text-sm text-muted">{REGIMES[dampingRegime(p)]}</p>
      </Block>
      <Block title="With this moment's values">
        <Equation>
          <V>a</V><O>=</O>
          <Frac
            top={<><O>−</O><N>{p.springConstant}</N><O>×</O><N>{plug(frame.x, 3)}</N><O>−</O><N>{p.damping}</N><O>×</O><N>{plug(frame.vx, 3)}</N></>}
            bottom={<N>{p.mass}</N>}
          />
          <O>=</O><N>{fixed(f.acceleration)}</N>
        </Equation>
        <Values rows={[
          ["Spring force", `${fixed(f.spring)} N`],
          ["Damping force", `${fixed(f.damper)} N`],
          ["Natural frequency ω₀", `${fixed(naturalFrequency(p))} rad/s`],
          ["Period", period === null ? "None, it never swings" : `${fixed(period, 3)} s`],
        ]} />
      </Block>
    </>
  );
}

interface Props {
  module: ModuleId;
  params: Params;
  frame: Frame;
  /** A prediction is still open, so live values would give the answer away. */
  hidden: boolean;
  onClose: () => void;
}

/**
 * Slides over the side of the lab without blocking it, so students can watch
 * the numbers change while the experiment runs.
 */
export function MathPanel({ module, params, frame, hidden, onClose }: Props) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <aside
      ref={ref}
      tabIndex={-1}
      aria-label="Math and equations"
      className="panel-in fixed inset-y-0 right-0 z-30 flex w-full max-w-sm flex-col border-l border-line bg-surface shadow-xl outline-none"
    >
      <div className="flex min-h-14 items-center justify-between border-b border-line pl-5 pr-2">
        <h2 className="font-semibold">Math and equations</h2>
        <IconButton label="Close" onClick={onClose}><X className="size-5" aria-hidden /></IconButton>
      </div>
      <div className="flex-1 overflow-y-auto p-5">
        {hidden ? (
          <p className="text-sm text-muted">
            The worked equations show the answer, so they open once you lock in your prediction.
          </p>
        ) : (
          <>
            <p className="mb-4 text-sm text-muted">
              Time <span className="font-medium tabular-nums text-ink">{fixed(frame.t)} s</span>. Values update as
              the experiment runs.
            </p>
            {module === "projectile" && <ProjectileMath p={params as ProjectileParams} frame={frame} />}
            {module === "incline" && <InclineMath p={params as InclineParams} frame={frame} />}
            {module === "oscillator" && <OscillatorMath p={params as OscillatorParams} frame={frame} />}
            <Block title="Energy check">
              <Values rows={[
                ["Kinetic", `${compact(frame.ke)} J`],
                ["Potential", `${compact(frame.pe)} J`],
                ["Thermal", `${compact(frame.thermal)} J`],
                ...(module === "incline" ? [["Minus work done by the push", `${compact(frame.work)} J`] as [string, string]] : []),
                ["Total, which should not change", `${totalEnergy(frame).toFixed(4)} J`],
              ]} />
            </Block>
            <Block title="How RK4 takes one step">
              <Equation>
                <msub><mi>y</mi><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow></msub><O>=</O>
                <msub><mi>y</mi><mi>n</mi></msub><O>+</O><Frac top={<V>h</V>} bottom={<N>6</N>} />
                <O>(</O><msub><mi>k</mi><mn>1</mn></msub><O>+</O><N>2</N><msub><mi>k</mi><mn>2</mn></msub>
                <O>+</O><N>2</N><msub><mi>k</mi><mn>3</mn></msub><O>+</O><msub><mi>k</mi><mn>4</mn></msub><O>)</O>
              </Equation>
              <p className="text-sm text-muted">
                Each <span className="font-math italic">k</span> is a slope: one at the start of the step, two in
                the middle and one at the end. Halving the step makes the result about 16 times more accurate.
              </p>
            </Block>
          </>
        )}
      </div>
    </aside>
  );
}
