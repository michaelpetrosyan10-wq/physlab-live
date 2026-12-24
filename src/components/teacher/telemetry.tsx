"use client";

import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { IconButton, Switch } from "@/components/ui/controls";
import { fixed, percent, withUnit } from "@/lib/lab/format";
import { MODULES } from "@/lib/lab/modules";
import { AWAY_AFTER_MS, studentError, summarize, type RoomState, type Student } from "@/lib/rooms";

const STATUS: Record<Student["status"], string> = {
  ready: "Getting ready",
  predicted: "Prediction in",
  running: "Running",
  done: "Finished",
};
const STEP: Record<Student["status"], number> = { ready: 0, predicted: 1, running: 2, done: 3 };

function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  // Words such as "None yet" are longer than any number, so they are set smaller.
  const size = /\d/.test(value) ? "text-[clamp(44px,7cqi,92px)]" : "text-[clamp(28px,4cqi,52px)]";
  return (
    <div className="flex min-w-0 flex-col">
      <dt className="text-lg leading-tight">{label}</dt>
      <dd className={`mt-auto whitespace-nowrap font-display font-extrabold leading-none tabular-nums ${size}`}>{value}</dd>
      <dd className="mt-1 min-h-5 text-base leading-tight text-muted">{note}</dd>
    </div>
  );
}

/** Along the shot from launch to landing: predict, run, finish. */
function Flight({ step }: { step: number }) {
  const t = step / 3;
  const arc = "M7 25Q32 -13 57 25";
  return (
    <svg viewBox="0 0 64 32" className="h-8 w-16 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden>
      <path d={arc} strokeDasharray="0 6.6" opacity="0.6" />
      {step > 0 && <path d={arc} pathLength="1" strokeDasharray={`${t} 1`} />}
      <circle cx={7 + 50 * t} cy={25 - 76 * t * (1 - t)} r="6" fill="var(--flare)" stroke="none" />
    </svg>
  );
}

function Progress({ student, now, current }: { student: Student; now: number; current: boolean }) {
  if (now - student.lastSeen > AWAY_AFTER_MS) return <span className="text-muted">Away</span>;
  if (!current) return <span className="text-muted">Loading new setup</span>;
  return (
    <span className="flex items-center gap-2.5 whitespace-nowrap">
      <Flight step={STEP[student.status]} />
      {STATUS[student.status]}
    </span>
  );
}

interface Props {
  room: RoomState;
  students: Student[];
  onRemove: (student: Student) => void;
}

const HEAD = "px-3 py-2.5 font-semibold";
const NUMBER = "whitespace-nowrap px-3 text-right tabular-nums";

/** Totals large enough for the back of the room, then one block for each student. Narrow screens stack each block. */
export function Telemetry({ room, students, onRemove }: Props) {
  const [showNames, setShowNames] = useState(true);
  const [showResults, setShowResults] = useState(true);
  // Lets "Away" appear without waiting for another student to report.
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 5_000);
    return () => clearInterval(timer);
  }, []);

  const { round, config } = room;
  const summary = summarize(students, round);
  const of = `of ${summary.joined}`;

  return (
    <section aria-labelledby="class-heading" className="flex flex-1 flex-col">
      <div className="on-scene border-t-[6px] border-[#c98a4b] bg-[#123f3c]">
        <div className="flex flex-wrap items-start gap-x-8 gap-y-3 px-4 pb-3 pt-3.5 [container-type:inline-size] sm:px-7">
          <h2 id="class-heading" className="sr-only">Class results</h2>
          <dl className="grid w-full flex-1 grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-[1fr_1fr_1fr_1.5fr]">
            <Stat label="Joined" value={String(summary.joined)} />
            <Stat label="Predicted" value={config.predictMode ? String(summary.predicted) : "Off"} note={config.predictMode ? of : undefined} />
            <Stat label="Finished" value={String(summary.finished)} note={of} />
            <Stat
              label="Average error"
              value={!showResults ? "Hidden" : summary.averageError === null ? "None yet" : percent(summary.averageError)}
              note={showResults && summary.medianError !== null ? `Median ${percent(summary.medianError)}` : undefined}
            />
          </dl>
          <div className="flex flex-wrap gap-x-7 max-sm:w-full sm:flex-col">
            <Switch label="Names" checked={showNames} onChange={setShowNames} />
            <Switch label="Results" checked={showResults} onChange={setShowResults} />
            <a href="#setup" className="inline-flex min-h-11 items-center font-bold underline underline-offset-4 lg:hidden">Student setup</a>
          </div>
        </div>
      </div>

      {students.length === 0 ? (
        <p className="px-4 py-10 text-center text-xl text-muted sm:px-7 sm:text-2xl">Students appear here as soon as they join with the code.</p>
      ) : (
        <div className="px-1 pb-8 @container sm:px-4">
          <table className="w-full text-left text-lg @max-3xl:block">
            <thead className="@max-3xl:hidden">
              <tr className="text-base text-muted">
                <th scope="col" className={HEAD}>Student</th>
                <th scope="col" className={HEAD}>Progress</th>
                <th scope="col" className={`${HEAD} text-right`}>Prediction</th>
                <th scope="col" className={`${HEAD} text-right`}>Simulated</th>
                <th scope="col" className={`${HEAD} text-right`}>Error</th>
                <th scope="col" className="w-12"><span className="sr-only">Remove</span></th>
              </tr>
            </thead>
            {students.map((student, i) => {
              const current = student.round === round;
              const { unit } = MODULES[student.module].prediction;
              const error = studentError(student);
              const show = (n: number | null) => (current && n !== null ? withUnit(fixed(n), unit) : "");
              const done = current && student.status === "done";
              const name = showNames ? student.nickname : `Student ${i + 1}`;
              const hidden = <span className="text-muted">Hidden</span>;
              return (
                <tbody key={student.id} className="border-t border-line @max-3xl:block @max-3xl:py-1.5">
                  <tr className="@max-3xl:grid @max-3xl:grid-cols-[minmax(0,1fr)_auto_44px] @max-3xl:items-center @3xl:h-14">
                    <th scope="row" className="max-w-56 truncate px-3 text-xl font-bold @max-3xl:max-w-none">{name}</th>
                    <td className="px-3 @max-3xl:col-span-3 @max-3xl:row-start-2"><Progress student={student} now={now} current={current} /></td>
                    <td className={`${NUMBER} @max-3xl:col-start-1 @max-3xl:row-start-3 @max-3xl:text-left`}>
                      {current && student.prediction !== null && <span className="text-muted @3xl:hidden">Prediction </span>}
                      {show(student.prediction)}
                    </td>
                    <td className={`${NUMBER} @max-3xl:col-span-2 @max-3xl:col-start-2 @max-3xl:row-start-3`}>
                      {done && <span className="text-muted @3xl:hidden">Simulated </span>}
                      {!done ? "" : !showResults ? hidden : student.actual === null ? "None" : show(student.actual)}
                    </td>
                    <td className={showResults ? `${NUMBER} font-display text-[26px] font-extrabold` : NUMBER}>
                      {!done || student.prediction === null ? "" : !showResults ? hidden : error === null ? "Not defined" : percent(error)}
                    </td>
                    <td>
                      <IconButton label={`Remove ${name}`} onClick={() => onRemove(student)}>
                        <X className="size-5" aria-hidden />
                      </IconButton>
                    </td>
                  </tr>
                  {current && student.hypothesis && (
                    <tr className="@max-3xl:block">
                      <td colSpan={6} className="max-w-0 @max-3xl:block @max-3xl:max-w-none @max-3xl:pt-1 break-words px-3 pb-3 text-[17px] leading-snug text-muted">
                        <span className="sr-only">Hypothesis: </span>
                        {student.hypothesis}
                      </td>
                    </tr>
                  )}
                </tbody>
              );
            })}
          </table>
        </div>
      )}
    </section>
  );
}
