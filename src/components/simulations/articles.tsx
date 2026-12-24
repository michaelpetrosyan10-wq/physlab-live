/**
 * The written part of each simulation page. Numbers are worked out by the
 * physics engine when the site is built, so they always match the simulation.
 */
import type { ReactNode } from "react";
import { Equation, Frac, N, O, Pow, Rate, Sub, V } from "@/components/lab/math-tree";
import { Equation as Rule } from "@/components/lessons/equation-view";
import { fixed } from "@/lib/lab/format";
import { defaultParams, type ModuleId } from "@/lib/lab/modules";
import {
  dampingRatio, idealProjectile, inclineForces, measureRange, simulateProjectile, theoreticalPeriod,
  type InclineParams, type OscillatorParams, type ProjectileParams,
} from "@/lib/physics";

/** One part of the article. Parts flow into two columns, so each stays in one piece. A `wide` part has the page to itself and sets its paragraphs side by side. */
export const Section = ({ title, wide = false, children }: { title: string; wide?: boolean; children: ReactNode }) => (
  <section className="mb-10 break-inside-avoid">
    <h2 className="mb-3.5 text-[30px] font-extrabold">{title}</h2>
    <div className={`text-lg leading-[1.55] ${wide ? "grid gap-x-[72px] gap-y-3 md:grid-cols-2" : "space-y-3"}`}>{children}</div>
  </section>
);

const Question = ({ ask, children }: { ask: string; children: ReactNode }) => (
  <div className="pt-2 first:pt-0">
    <h3 className="font-sans text-xl font-bold leading-[1.3]">{ask}</h3>
    <p className="mt-1">{children}</p>
  </div>
);

function Projectile() {
  const p = defaultParams("projectile") as ProjectileParams;
  const range = (change: Partial<ProjectileParams> = {}) => measureRange(simulateProjectile({ ...p, ...change }));
  const vacuum = idealProjectile(p).range;
  const heavy = p.mass * 10;
  let best = 45;
  for (let angle = 20; angle <= 60; angle++) if (range({ angle }) > range({ angle: best })) best = angle;

  return (
    <>
      <Section title="A worked example">
        <p>
          Most textbook problems ignore the air. This simulator keeps it. The solid line is the real path of the ball,
          and the dotted line is where it would go in a vacuum. Arrows show the speed and the air drag at each moment.
        </p>
        <p>
          With the starting settings, a {p.mass} kg ball launched at {p.speed} m/s and {p.angle}° lands{" "}
          {fixed(range(), 1)} m away. Without air it would travel {fixed(vacuum, 1)} m, so drag takes away{" "}
          {fixed((1 - range() / vacuum) * 100, 0)}% of the range.
        </p>
      </Section>
      <Section title="The equations">
        <p>Without air, the range on level ground has a simple formula:</p>
        <Equation>
          <V>R</V><O>=</O>
          <Frac top={<><Pow of={<Sub of="v" sub="0" />} to="2" /><mi>sin</mi><O>(</O><N>2</N><V>θ</V><O>)</O></>} bottom={<V>g</V>} />
        </Equation>
        <p>Air pushes back with a force that grows with the square of the speed:</p>
        <Equation>
          <Sub of="F" sub="drag" /><O>=</O><Frac top={<N>1</N>} bottom={<N>2</N>} />
          <V>ρ</V><Sub of="C" sub="d" /><V>A</V><Pow of={<V>v</V>} to="2" />
        </Equation>
        <p>
          That force ties the horizontal and vertical motion together, so no simple formula gives the exact path. The
          simulator solves it in small steps using the 4th-order Runge-Kutta method (RK4).
        </p>
      </Section>
      <Section title="Common questions">
        <Question ask="What launch angle gives the longest range?">
          45° in a vacuum. With air resistance the best angle is lower. For the ball above it is about {best}°.
        </Question>
        <Question ask="Does mass affect projectile motion?">
          Not in a vacuum. In air it does, because the same drag force slows a heavy ball less. Make this ball ten
          times heavier ({fixed(heavy, 1)} kg) at the same size and its range grows from {fixed(range(), 1)} m to{" "}
          {fixed(range({ mass: heavy }), 1)} m.
        </Question>
        <Question ask="Why is the path not a symmetrical parabola?">
          Drag keeps removing speed, so the ball covers less ground on the way down than on the way up and falls more
          steeply than it rose.
        </Question>
      </Section>
    </>
  );
}

function Incline() {
  const p = defaultParams("incline") as InclineParams;
  const f = inclineForces(p);
  const slip = (Math.atan(p.staticFriction) * 180) / Math.PI;
  return (
    <>
      <Section title="A worked example">
        <p>
          A block starts at rest halfway up a ramp. The arrows are its free-body diagram: gravity, the normal force,
          friction and any push you add, each labeled in newtons. Tilt the ramp until static friction gives way and the
          block starts to slide.
        </p>
        <p>
          With the starting settings, a {p.mass} kg block on a {p.angle}° ramp weighs {fixed(f.weight, 1)} N. The ramp
          pushes back with a normal force of {fixed(f.normal, 1)} N, and kinetic friction of{" "}
          {fixed(Math.abs(f.friction), 1)} N opposes the slide. The block accelerates down the ramp at{" "}
          {fixed(Math.abs(f.acceleration))} m/s².
        </p>
      </Section>
      <Section title="The equations">
        <p>Split the weight into a part along the ramp and a part pressing into it. The normal force balances the second part:</p>
        <Equation><Sub of="F" sub="N" /><O>=</O><V>m</V><V>g</V><mi>cos</mi><V>θ</V></Equation>
        <p>Static friction can hold the block as long as:</p>
        <Equation><mi>tan</mi><V>θ</V><O>≤</O><Sub of="μ" sub="s" /></Equation>
        <p>Once it slides with no push, its acceleration down the ramp is:</p>
        <Equation>
          <V>a</V><O>=</O><V>g</V><O>(</O><mi>sin</mi><V>θ</V><O>−</O><Sub of="μ" sub="k" /><mi>cos</mi><V>θ</V><O>)</O>
        </Equation>
      </Section>
      <Section title="Common questions">
        <Question ask="At what angle will the block start to slide?">
          When tan θ is greater than the coefficient of static friction. For μ = {p.staticFriction} that is just above{" "}
          {fixed(slip, 1)}°.
        </Question>
        <Question ask="Does a heavier block slide faster?">
          No, not without a push. Gravity and friction both grow with mass, so mass cancels and the acceleration stays
          the same.
        </Question>
        <Question ask="What is the difference between static and kinetic friction?">
          Static friction acts on a block that is not moving. It matches whatever force it needs to, up to a limit.
          Kinetic friction acts once the block slides, has a fixed size, and is usually smaller than that limit.
        </Question>
      </Section>
    </>
  );
}

function Oscillator() {
  const p = defaultParams("oscillator") as OscillatorParams;
  const critical = 2 * Math.sqrt(p.springConstant * p.mass);
  const period = (change: Partial<OscillatorParams> = {}) => theoreticalPeriod({ ...p, ...change }) ?? 0;
  return (
    <>
      <Section title="A worked example">
        <p>
          Pull the mass away from its rest position and let go. The spring pulls it back while a damper resists the
          motion and turns its energy into heat. Arrows show the spring force, the damping force and the velocity.
        </p>
        <p>
          With the starting settings (k = {p.springConstant} N/m, m = {p.mass} kg, b = {p.damping} N·s/m), one full
          cycle takes {fixed(period())} s. The damping ratio is {fixed(dampingRatio(p), 3)}, so the mass swings many
          times before it settles.
        </p>
      </Section>
      <Section title="The equations">
        <p>Newton&apos;s second law for the mass:</p>
        <Equation>
          <V>m</V>
          <Frac top={<><Pow of={<V>d</V>} to="2" /><V>x</V></>} bottom={<><V>d</V><Pow of={<V>t</V>} to="2" /></>} />
          <O>=</O><O>−</O><V>k</V><V>x</V><O>−</O><V>b</V><Rate of={<V>x</V>} />
        </Equation>
        <p>The damping ratio decides what kind of motion you get:</p>
        <p className="text-[1.3rem]"><Rule text="ζ = b/(2 √(k m))" /></p>
        <ul className="list-disc space-y-1 pl-5">
          <li><strong>Underdamped</strong> (ζ less than 1): it swings, a little less each time.</li>
          <li><strong>Critically damped</strong> (ζ equal to 1): it returns as fast as possible without overshooting.</li>
          <li><strong>Overdamped</strong> (ζ more than 1): it creeps back slowly without swinging.</li>
        </ul>
      </Section>
      <Section title="Common questions">
        <Question ask="Does the period depend on how far you pull the spring?">
          No. A bigger pull means more distance to cover, but also a stronger spring force and a higher speed. The two
          effects cancel.
        </Question>
        <Question ask="How does mass change the period?">
          More mass means a longer period. With light damping, four times the mass roughly doubles it: here from{" "}
          {fixed(period())} s to {fixed(period({ mass: p.mass * 4 }))} s.
        </Question>
        <Question ask="How much damping stops the oscillation?">
          Critical damping, b = 2√(km). For the starting spring and mass that is {fixed(critical, 1)} N·s/m.
        </Question>
      </Section>
    </>
  );
}

/** Longer write-ups, for the experiments that have one. */
export const ARTICLES: Partial<Record<ModuleId, () => ReactNode>> = {
  projectile: Projectile,
  incline: Incline,
  oscillator: Oscillator,
};
