# The coach: what a real teacher does after a wrong answer

A solution tells you what the answer is. A teacher does more. They find out **how you were thinking**, say why that thinking makes sense and
where it breaks, teach the idea again another way, let you see it happen, give you one habit for next time, and then hand you
a **new problem of the same kind** until it sits. This folder knows how to do that for every question of the course.

`lessons/<slug>.ts` exports `coach: LessonCoach`, one for each lesson. **`lessons/newtons-laws.ts` is the model: read all of it first.**
Types with explanations: `types.ts`. Writing numbers: `write.ts`. Proving answers: `tools.ts`. Random numbers come only from `r`, never from `Math.random`.
After adding a lesson run `node scripts/index-coaches.mjs`.

## What to write for a lesson

1. Read the whole lesson as a student, then print its questions with their keys: `node design-options/coach.mjs questions <slug>`.
2. **Ideas** (3 to 8). Two questions belong together when someone who understands one can do the other. Cover every idea that the lesson really
   teaches and asks about, the hard ones and the "Going deeper" ones too. Never water anything down: explain the hard thing well instead.
   - `teach` explains it **another way** than the lesson did, from the ground up: a thing everybody has held or seen, then small numbers, then the law.
     They have read the lesson once and it did not stick. Do not repeat its pictures.
   - `see` is an experiment or graph of the site: first a guess, then try, then what there was to notice. Every number in it must be true: work it out with
     the formulas in `src/lib/lessons/plots.ts` or `src/lib/physics`. Leave `see` out only when nothing on the site shows the idea.
   - `say` is the test of real understanding: a question a friend might ask, the points of a good answer, and a model answer in plain words.
   - `before` names the earlier lesson to go back to when even the groundwork is missing.
3. **Mistakes** (5 to 16). In physics most of them are sensible beliefs from daily life, or two things taken for one. Say why it is sensible to believe it.
   Then show that it cannot be so: with something they have seen themselves, a small experiment at home, or a case so simple that they can
   check it in their head. `always` is one habit to keep. `thinking` must be true for **every** wrong answer that uses the mistake. Never blame,
   never "careless", never "simply" or "obviously". Choose the `habit` honestly: it is added up over all lessons to show a learner their pattern.
4. **Questions**: every question of the lesson, by its key, with a comment line that says which it is. A full `solution`, one idea a line, with reasons:
   the lesson gives only a sentence or two. `sense`: is the size plausible, what would an extreme case do, do the units come out? For each wrong choice the
   mistake behind it. For a typed number the 3 to 5 numbers people would really type, worked out, and what each of them did.
5. **make**: new problems for each idea at three levels.

## Making problems

- Level 1: one clear step. Level 2: like the lesson. Level 3: a stretch, two ideas together or a new place to use one, never only larger numbers.
- An idea with calculations gives at least 40 different problems in 150 at every level. Vary the thing, the story, what is asked for, and choices or typed.
- An idea without calculations (`concept: true`) gives situations: at least 4 different ones a level and 14 in all, better twice that. Use `fromCases` and let
  the cases fill in things and names. A new situation is one that needs the idea again, not the same sentence with another noun.
- Real values. A river does not flow at 24 m/s and a person does not weigh 3 kg. Look up what is realistic, and say so in `sense` where it helps.
- `wrong`: 2 to 4 wrong answers, the most telling first. Each comes from a real mistake, worked out with these numbers, and `why` names what was done.
- Answers within 3 percent count as right. Wrong ones closer than 6 percent to the right one or to each other are dropped by the engine.
- `proof` finds the answer another way: move it in small steps, count, add up strips, use energy instead of forces, test the claimed answer
  in the first equation. If it repeats your formula it proves nothing. Situations carry an argument in words instead, one that differs from `why`.
- The solution uses the real numbers and rounds only at the end. A sum that is written down must come out right as it is written.
- Numbers through `num`, minus as −, powers like 10⁶ and m/s². Formulas as in the lessons: `F = m a`, `√(2 g h)`, `½ m v²`. No LaTeX, no bold.

## Checking

- `COACH=<slug> npx vitest run src/lib/coach/coach.test.ts` proves 150 problems for each idea and level. When it passes, run it once with `COACH_SEEDS=2000`.
- `node design-options/coach.mjs full <slug> 2` and **read every line as a student would**. Is it true with these numbers? Is the grammar right for 1 and for
  many? Would a good teacher say it like this? Run it three times: new numbers bring new problems to light.
- `node design-options/coach.mjs says <slug>` shows what a learner reads about the questions of the lesson.
- `node design-options/coach.mjs problems <slug> 2` prints problems without their keys, for someone else to solve, and `grade answers.json` compares.
- `check.test.ts` breaks problems on purpose and makes sure that the rules notice.
