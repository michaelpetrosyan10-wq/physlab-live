"use client";
import { isUnderWay, ROUND } from "@/lib/practice/mix";
import { useLoaded, useLog } from "@/lib/practice/store";

/** On the door of the endless problems: that a round is open. */
export function OpenRound() {
  const { run } = useLog();
  if (!isUnderWay(run)) return null;
  return <span className="mt-2 block text-lg font-bold">You are at problem {run.done.length + 1} of {ROUND}. Go on with it.</span>;
}

export const dated = (ms: number) => new Date(ms).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
export function SavedNote() {
  const loaded = useLoaded(), { saved } = useLog();
  return loaded && saved ? <span className="mt-1.5 block text-base font-bold">Last saved on {dated(saved)}</span> : null;
}
