"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/controls";
import { homeOf, isCoachPage, MORE } from "@/lib/study/coach-address";
import type { CoachRoom } from "./room";
import { hostCoach, InLayer, open, takeLanding, useWayBack } from "./way";

/**
 * Shows the coach over the open page. The address changes, but the page below
 * stays as it is, with every answer in it: closing the layer, or the browser's
 * own way back, leads to exactly the same place.
 */
export function CoachLayer() {
  useEffect(hostCoach, []);
  const path = usePathname();
  /** The coach's page that someone left to read a step of the lesson. */
  const [left, setLeft] = useState<string | null>(null);
  if (isCoachPage(path)) return <Layer name={path === MORE ? "New problems" : "Looking back"} onLeft={setLeft} />;
  if (left === null) return null;
  const goOn = () => {
    // From there the way back leads to the question again, and not to the step that was only looked up.
    const question = document.getElementById(homeOf(left)?.split("#")[1] ?? "");
    question?.scrollIntoView({ block: "start", behavior: "instant" });
    question?.focus({ preventScroll: true });
    open(left);
  };
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-20 flex justify-center px-4 print:hidden min-[740px]:left-[52.8%]">
      <div className="pointer-events-auto flex items-center gap-1 rounded-2xl bg-night p-1.5 text-white dark:bg-raised">
        <Button variant="white" className="btn-large" onClick={goOn}>{left.startsWith(MORE) ? "Back to the new problems" : "Back to my answer"}</Button>
        <button type="button" aria-label="Stay here" title="Stay here" className="grid size-11 place-items-center rounded-xl" onClick={() => setLeft(null)}><X className="size-5" aria-hidden /></button>
      </div>
    </div>
  );
}

function Layer({ name, onLeft }: { name: string; /** The page of the coach that they come back to, or null. */ onLeft: (from: string | null) => void }) {
  const box = useRef<HTMLDialogElement>(null);
  const goBack = useWayBack();
  const [room, setRoom] = useState<{ CoachRoom: typeof CoachRoom } | null>(null);
  const [failed, setFailed] = useState(false);
  const [round, setRound] = useState(0);
  useEffect(() => {
    let wanted = true;
    import("./room").then((loaded) => wanted && setRoom(loaded), () => wanted && setFailed(true));
    return () => {
      wanted = false;
    };
  }, [round]);
  useEffect(() => {
    const dialog = box.current, { style } = document.documentElement, before = style.overflow, at = scrollY;
    const from = document.activeElement;
    dialog?.showModal();
    onLeft(null);
    // The page below must not move while someone scrolls here.
    style.overflow = "hidden";
    return () => {
      style.overflow = before;
      dialog?.close();
      const to = takeLanding(), place = to && document.getElementById(to.id);
      if (place) {
        onLeft(to.from);
        // The browser first goes back to where this page was before. Only then is it our turn.
        setTimeout(() => {
          place.scrollIntoView({ block: "start", behavior: "instant" });
          place.focus({ preventScroll: true });
        }, 60);
        return;
      }
      scrollTo({ top: at, behavior: "instant" });
      if (from instanceof HTMLElement) from.focus({ preventScroll: true });
    };
  }, [onLeft]);
  const leave = () => goBack(new URLSearchParams(location.search).get("back") ?? "/lessons");
  return (
    <dialog
      ref={box} aria-label={name} data-coach
      onCancel={(e) => {
        e.preventDefault();
        leave();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-page p-0 text-ink transition-[opacity,translate] duration-200 starting:translate-y-8 starting:opacity-0"
    >
      <InLayer value={true}>
        {room ? <room.CoachRoom /> : (
          <div className="mx-auto max-w-[720px] px-4 py-10 text-lg" role="status">
            <p>{failed ? "This page could not be loaded. Check the connection and try again." : "One moment"}</p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {failed && <Button variant="primary" className="btn-large" onClick={() => { setFailed(false); setRound(round + 1); }}>Try again</Button>}
              <Button className="btn-large" onClick={leave}>Go back</Button>
            </div>
          </div>
        )}
      </InLayer>
    </dialog>
  );
}
