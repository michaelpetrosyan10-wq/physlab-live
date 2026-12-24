"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { onProgress, parseDone, readDone } from "@/components/lessons/progress";
import { Button, buttonClass } from "@/components/ui/controls";
import { shouldRemind } from "@/lib/practice/safe";
import { updateLog, useLoaded, useLog } from "@/lib/practice/store";

/** The hour is enough, and a number that stands still while the page is drawn. */
const hour = () => Math.floor(Date.now() / 3_600_000) * 3_600_000;
const never = () => () => {};

/** Asks once, and never again, to save the progress when there is a lot to lose. It stands on a dark ground. */
export function SafeReminder({ className = "mb-6" }: { className?: string }) {
  const loaded = useLoaded(), log = useLog(), now = useSyncExternalStore(never, hour, () => 0);
  const finished = parseDone(useSyncExternalStore(onProgress, readDone, () => "")).length;
  const [asked, setAsked] = useState(false);
  // Once it was shown it stays until it is answered, or until the page is left.
  if (!loaded || asked || !shouldRemind(finished, log, now)) return null;
  const answer = () => { setAsked(true); updateLog((old) => ({ ...old, reminded: Date.now() })); };
  return (
    <section aria-label="Keep your progress safe" className={`flex flex-wrap items-center justify-between gap-x-8 gap-y-3 rounded-[18px] bg-gold px-4 py-4 text-plate [--focus:#10282d] md:px-6 ${className}`}>
      <p className="max-w-[38em] text-lg leading-snug"><strong>You have finished {finished} lessons.</strong> There are no accounts here, so they live only in this browser. A small file keeps them safe.</p>
      <div className="flex flex-wrap gap-2.5">
        <Link href="/practice/safe" onClick={answer} className={buttonClass("dark")}>Save them to a file</Link>
        <Button variant="quiet" className="!text-plate" onClick={answer}>Not now</Button>
      </div>
    </section>
  );
}
