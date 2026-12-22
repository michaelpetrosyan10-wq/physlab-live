import type { ReactNode } from "react";
import { compact, fixed } from "@/lib/lab/format";
import { MODULES, type ModuleId, type Params } from "@/lib/lab/modules";
import {
  dampingRatio, dampingRegime, dragConstant, dragForce, inclineForces, naturalFrequency,
  oscillatorForces, projectileDerivative, terminalVelocity, theoreticalPeriod, totalEnergy,
  type Frame, type InclineParams, type OscillatorParams, type ProjectileParams,
} from "@/lib/physics";
import { Equation, Frac, N, O, Pow, Rate, Sub, T, V } from "./math-tree";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-4">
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
}

/** The rules behind the experiment, with the numbers for this moment filled in. */
export function Equations({ module, params, frame }: Props) {
  const def = MODULES[module];
  const formulas = def.formulas?.(params, frame);
  return (
    <div className="grid gap-x-10 md:grid-cols-2">
      {formulas?.map(({ name, rule, worked }) => (
        <section key={name} className="border-t border-line py-4">
          <h3 className="text-sm font-semibold">{name}</h3>
          <p className="mt-1 font-math text-xl">{rule}</p>
          <p className="mt-1 tabular-nums text-muted">{worked}</p>
        </section>
      ))}
      {module === "projectile" && <ProjectileMath p={params as ProjectileParams} frame={frame} />}
      {module === "incline" && <InclineMath p={params as InclineParams} frame={frame} />}
      {module === "oscillator" && <OscillatorMath p={params as OscillatorParams} frame={frame} />}
      {!formulas && (
        <Block title="Energy check">
          <Values rows={[
            ["Kinetic", `${compact(frame.ke)} J`],
            ["Potential", `${compact(frame.pe)} J`],
            ["Thermal", `${compact(frame.thermal)} J`],
            ...(module === "incline" ? [["Minus work done by the push", `${compact(frame.work)} J`] as [string, string]] : []),
            ["Total, which should not change", `${totalEnergy(frame).toFixed(4)} J`],
          ]} />
        </Block>
      )}
    </div>
  );
}
