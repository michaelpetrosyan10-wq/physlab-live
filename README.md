# PhysLab Live

**Try it: [physlab-live.com](https://physlab-live.com)**

Interactive physics experiments for the classroom. Students predict a result, run the experiment and see how close
they came. It is built for school Chromebooks: nobody needs an account. Teachers open a room with one click
and students join with a 6-digit code.

Twelve experiments cover a first-year course:

| Topic | Experiment | Question |
| --- | --- | --- |
| Motion | Motion in a straight line | What does acceleration really do? |
| Motion | Circular motion | What keeps a ball moving in a circle? |
| Motion | Projectile motion | How far will the ball fly? |
| Forces | Friction on a ramp | When does a block start to slide? |
| Energy | Pendulum | Does a heavier pendulum swing faster? |
| Energy | Springs and damping | What makes a spring bounce fast or slow? |
| Momentum | Collisions and momentum | What happens when two carts crash? |
| Gravity | Gravity and orbits | Why doesn't the Earth fall into the Sun? |
| Waves and sound | Standing waves on a string | How does a guitar string make different notes? |
| Electricity | Electric circuits | Why do bulbs dim when you add more? |
| Light | Refraction of light | Why does a straw look bent in water? |
| Light | Lenses and images | How does a magnifying glass work? |

Interactive lessons teach the ideas from the beginning, with experiments built in. The
[course plan](docs/course-plan.md) lists what is written and what is still to come.

## Run it

Needs Node 20.9 or newer.

```bash
npm install
npm run dev
```

Without any setup the app runs in **demo mode**: every experiment works, and rooms work between tabs of one browser.
To connect real classrooms, add Supabase.

## Connect Supabase

1. Create a Supabase project.
2. Run the files in [`supabase/migrations`](supabase/migrations) in the SQL editor, in order.
3. Copy `.env.example` to `.env.local` and fill in the project URL and publishable key.

`NEXT_PUBLIC_` values are built into the site, so rebuild after changing them.

## The numerical method

Everything in [`src/lib/physics`](src/lib/physics) is pure TypeScript with no knowledge of React or the browser.

- **RK4** ([`rk4.ts`](src/lib/physics/rk4.ts)) solves any first-order system `dy/dt = f(t, y)`.
- **Event location.** A ball rarely lands exactly on a time step. The last step is retried with a bisected size until
  the height is zero, which keeps the landing point 4th-order accurate.
- **Step size.** Steps are at most 1/240 s, and get shorter when drag or damping is strong enough to threaten stability.
- **Energy as a check.** Heat is integrated along with the motion, so kinetic + potential + thermal energy must stay
  constant. The app shows this total live.

The tests compare each engine with exact solutions where they exist: vacuum trajectories, the peak of a vertical shot
with quadratic drag, constant acceleration on the ramp, and the oscillator in all four damping regimes. They also
confirm that halving the step cuts the error about 16 times.

A run is computed in full when settings change, then played back. The result therefore never depends on how fast the
computer draws, and scrubbing and stepping are exact.

## How rooms stay private

- Browsers have no direct access to tables. They call database functions that check every request.
- Creating a room gives the teacher's browser a random key. Only that key can change the room or read student answers,
  and the database stores just a hash of it. Clearing the browser's data loses the room.
- Students are known by nickname only. Rooms expire after 12 hours, and their data is deleted the next time any
  teacher creates a room, or at once when the teacher ends the room.
- Realtime messages say only "something changed" and contain no student data.
- If a school network blocks WebSockets, the app checks for updates every 4 seconds instead.

## Tests

```bash
npm test
npm run typecheck
npm run lint
```

The database tests run the real migration in an in-process Postgres, so they need no Supabase project.

## Layout

```
src/lib/physics      RK4 solver and the physics models
src/lib/lab          Module definitions, playback clock, CSV export
src/lib/render       Canvas drawing for each experiment
src/lib/rooms        Classroom rooms: Supabase and demo backends
src/components       Lab, teacher dashboard and home page
supabase             Database migration and its tests
```
