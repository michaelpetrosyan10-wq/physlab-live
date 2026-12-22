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

function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-3xl font-semibold tabular-nums">{value}</dd>
      {note && <dd className="text-[13px] text-muted">{note}</dd>}
    </div>
  );
}

function Progress({ student, now, current }: { student: Student; now: number; current: boolean }) {
  if (now - student.lastSeen > AWAY_AFTER_MS) return <span className="text-muted">Away</span>;
  if (!current) return <span className="text-muted">Loading new setup</span>;
  const step = { ready: 0, predicted: 1, running: 2, done: 3 }[student.status];
  return (
    <span className="flex items-center gap-2 whitespace-nowrap">
      <span className="flex gap-0.5" aria-hidden>
        {[1, 2, 3].map((n) => (
          <span key={n} className={`h-2 w-3.5 rounded-sm ${n <= step ? "bg-accent" : "bg-line"}`} />
        ))}
      </span>
      {STATUS[student.status]}
    </span>
  );
}

interface Props {
  room: RoomState;
  students: Student[];
  onRemove: (student: Student) => void;
}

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
    <section aria-labelledby="class-heading">
      <div className="flex flex-wrap items-center justify-between gap-x-6">
        <h2 id="class-heading" className="text-lg font-semibold tracking-tight">Class results</h2>
        <div className="flex gap-6">
          <Switch label="Names" checked={showNames} onChange={setShowNames} />
          <Switch label="Results" checked={showResults} onChange={setShowResults} />
        </div>
      </div>

      <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-4 rounded-lg border border-line bg-surface p-4 sm:grid-cols-4">
        <Stat label="Joined" value={String(summary.joined)} />
        <Stat label="Predicted" value={config.predictMode ? String(summary.predicted) : "Off"} note={config.predictMode ? of : undefined} />
        <Stat label="Finished" value={String(summary.finished)} note={of} />
        <Stat
          label="Average error"
          value={!showResults ? "Hidden" : summary.averageError === null ? "None yet" : percent(summary.averageError)}
          note={showResults && summary.medianError !== null ? `Median ${percent(summary.medianError)}` : undefined}
        />
      </dl>

      {students.length === 0 ? (
        <p className="mt-3 rounded-lg border border-dashed border-line-strong px-4 py-10 text-center text-muted">
          Students appear here as soon as they join with the code.
        </p>
      ) : (
        <div className="mt-3 overflow-x-auto rounded-lg border border-line bg-surface">
          <table className="w-full min-w-[44rem] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-[13px] text-muted">
                <th className="px-4 py-2.5 font-medium">Student</th>
                <th className="px-3 py-2.5 font-medium">Progress</th>
                <th className="px-3 py-2.5 text-right font-medium">Prediction</th>
                <th className="px-3 py-2.5 text-right font-medium">Simulated</th>
                <th className="px-3 py-2.5 text-right font-medium">Error</th>
                <th className="px-3 py-2.5 font-medium">Hypothesis</th>
                <th className="w-12"><span className="sr-only">Remove</span></th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, i) => {
                const current = student.round === round;
                const { unit } = MODULES[student.module].prediction;
                const error = studentError(student);
                const show = (n: number | null) => (current && n !== null ? withUnit(fixed(n), unit) : "");
                const done = current && student.status === "done";
                const name = showNames ? student.nickname : `Student ${i + 1}`;
                return (
                  <tr key={student.id} className="border-b border-line last:border-b-0">
                    <th scope="row" className="max-w-48 truncate px-4 py-2 font-medium">{name}</th>
                    <td className="px-3 py-2"><Progress student={student} now={now} current={current} /></td>
                    <td className="whitespace-nowrap px-3 py-2 text-right tabular-nums">{show(student.prediction)}</td>
                    <td className="whitespace-nowrap px-3 py-2 text-right tabular-nums">
                      {!done ? "" : !showResults ? <span className="text-muted">Hidden</span> : student.actual === null ? "None" : show(student.actual)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2 text-right font-medium tabular-nums">
                      {!done || student.prediction === null ? "" : !showResults
                        ? <span className="font-normal text-muted">Hidden</span>
                        : error === null ? "Not defined" : percent(error)}
                    </td>
                    <td className="min-w-52 max-w-sm break-words px-3 py-2 text-muted">{current ? student.hypothesis : ""}</td>
                    <td className="pr-1">
                      <IconButton label={`Remove ${name}`} onClick={() => onRemove(student)}>
                        <X className="size-4" aria-hidden />
                      </IconButton>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
