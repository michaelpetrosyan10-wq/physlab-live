"use client";

import { Download, Upload } from "lucide-react";
import { useRef, useState, useSyncExternalStore } from "react";
import { onProgress } from "@/components/lessons/progress";
import { Button } from "@/components/ui/controls";
import { addWork, download, eraseAll, keepsNothing, putWork, workNow } from "@/lib/practice/keep";
import { BIGGEST, fromFile, hasWork, saySize, type Work } from "@/lib/practice/safe";
import { useLoaded, useLog } from "@/lib/practice/store";
import { Box, Title } from "./bits";
import { dated } from "./notes";

const CARD = "rounded-[18px] border-2 border-line px-4 py-5 min-[740px]:px-6";
/** What the browser holds, as one text, so that the page is drawn again when any of it changes. */
const readAll = () => { try { return Object.keys(localStorage).filter((key) => key.startsWith("physlab:")).map((key) => localStorage.getItem(key)?.length).join(); } catch { return ""; } };
const never = () => () => {};

/** Everything into a file, and a file joined with what is here. There are no accounts, so this is the only way to take it along. */
export function KeepSafe({ course }: { course: string[] }) {
  const loaded = useLoaded(), { saved } = useLog();
  useSyncExternalStore(onProgress, readAll, () => "");
  const blocked = useSyncExternalStore(never, keepsNothing, () => false);
  const file = useRef<HTMLInputElement>(null), told = useRef<HTMLParagraphElement>(null);
  const [incoming, setIncoming] = useState<{ work: Work; savedAt: number | null } | null>(null);
  const [erasing, setErasing] = useState(false);
  const [note, setNote] = useState("");
  /** What was here before a file was joined or everything was erased, to go back to. */
  const [before, setBefore] = useState<Work | null>(null);
  if (!loaded) return null;
  const here = workNow(course), some = hasWork(here);
  const FULL = "This browser did not let us keep it. Nothing was changed.";

  const open = async (chosen: File | undefined) => {
    if (!chosen) return;
    setNote("");
    setBefore(null);
    setIncoming(null);
    if (chosen.size > BIGGEST) return setNote("That file is far too big to be from this site. Nothing was changed.");
    const got = fromFile(await chosen.text().catch(() => ""), course, Date.now());
    if (got.ok) setIncoming(got);
    else setNote(got.problem);
  };
  const change = (work: () => boolean, done: () => string) => {
    const was = workNow(course), ok = work();
    setBefore(ok ? was : null);
    setNote(ok ? done() : FULL);
    // The button that was pressed goes away with its question.
    told.current?.focus({ preventScroll: true });
  };
  return (
    <>
      <p className="text-lg">There are no accounts here, so what you have done lives only in this browser. If the browser is cleaned or the device breaks, it is gone. One small file keeps it safe.</p>
      {blocked && <Box className="mt-4"><p className="text-lg"><strong>This browser does not let us keep anything.</strong> So it cannot remember which lessons you have finished. That happens in some private windows and on some school computers. {some ? "Save a file before you close this page, and use another browser if you can." : "Use another browser if you can."}</p></Box>}
      <div className="mt-5 grid gap-4">
        <section className={CARD}>
          <Title>Save it</Title>
          <p className="mt-2 text-lg">{some ? <>On this device: {saySize(here)}. {saved ? `Last saved on ${dated(saved)}.` : "Never saved so far."}</> : "There is nothing to save on this device yet. Come back after your first lesson."}</p>
          <Button variant="primary" className="btn-large mt-4 max-w-full !whitespace-normal py-2" disabled={!some} onClick={() => { download(course); setBefore(null); setNote("Saved. The file is in your downloads. Its name begins with physlab-progress. Send it to yourself or put it on a stick."); }}><Download className="size-5" aria-hidden />Save my progress to a file</Button>
        </section>
        <section className={CARD}>
          <h2 className="text-[26px] font-extrabold min-[740px]:text-[29px]">Get it back</h2>
          <p className="mt-2 text-lg">Open this page on the other device and choose the file. It is joined with what is there: nothing is lost, and where both know something, the newer one counts.</p>
          <Button className="btn-large mt-4" onClick={() => file.current?.click()}><Upload className="size-5" aria-hidden />Choose my file</Button>
          <input ref={file} type="file" accept="application/json,.json,text/plain" className="hidden" tabIndex={-1} aria-label="The file with your progress" onChange={(e) => { void open(e.target.files?.[0]); e.target.value = ""; }} />
          {incoming && (
            <div role="alertdialog" aria-label="The file you chose" className="mt-4 rounded-[18px] bg-raised px-4 py-4">
              <p className="text-lg"><strong>This file holds {saySize(incoming.work)}</strong>{incoming.savedAt ? `, saved on ${dated(incoming.savedAt)}` : ""}. {some ? "It will be joined with what is on this device." : "It will be put on this device."}</p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Button variant="primary" className="btn-large" autoFocus onClick={() => { change(() => addWork(incoming.work, course), () => `Done. This device now has ${saySize(workNow(course))}.`); setIncoming(null); }}>{some ? "Join them" : "Put it here"}</Button>
                <Button variant="quiet" className="btn-large" onClick={() => setIncoming(null)}>Not now</Button>
              </div>
            </div>
          )}
        </section>
      </div>
      <p ref={told} tabIndex={-1} role="status" className="mt-4 min-h-8 text-lg font-bold outline-none">
        {note}{before && <> <button type="button" className="min-h-11 text-accent underline underline-offset-2" onClick={() => { putWork(before); setBefore(null); setNote("It is as it was before."); told.current?.focus({ preventScroll: true }); }}>Undo that</button></>}
      </p>
      <p className="mt-2 text-base text-muted">The file holds only what you did in the lessons and in the practice room, and what you wrote there to explain an idea. No name, no email, nothing else about you. It goes from this device to you, and nobody else sees it, us included.</p>
      {some && !erasing && <button type="button" className="mt-2 min-h-11 text-base font-bold text-muted underline underline-offset-2 hover:text-ink" onClick={() => setErasing(true)}>Erase my progress on this device</button>}
      {erasing && (
        <Box className="mt-4">
          <p className="text-lg"><strong>Erase all of it?</strong> Finished lessons, reviews and everything from the practice room go from this device. Without a saved file it cannot be brought back later.</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <Button className="btn-large" onClick={() => { change(eraseAll, () => "Erased."); setErasing(false); }}>Erase it</Button>
            <Button variant="quiet" className="btn-large" onClick={() => setErasing(false)}>Keep it</Button>
          </div>
        </Box>
      )}
    </>
  );
}
