"use client";

/** How the coach's two pages are opened and left. Over a lesson they lie as a layer, so that the lesson stays exactly as it was. */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createContext, use, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { stepAddress } from "@/components/lessons/words-panel";
import { isCoachPage } from "@/lib/study/coach-address";

/** Screens that show the coach themselves when the address changes. Without one the browser simply opens the page. */
let hosts = 0;
export function hostCoach(): () => void {
  hosts++;
  return () => void hosts--;
}

/** How many of the coach's pages were opened since the lesson. It is kept with the entry in the browser's history, so its own way back stays right. */
const depth = (): number => {
  const n: unknown = (history.state as { coach?: unknown } | null)?.coach;
  return typeof n === "number" ? n : 0;
};
/** Next.js takes the new address over from here. The step in the address stays, for the lesson below still reads it. */
export const open = (href: string) => history.pushState({ coach: depth() + 1 }, "", href + location.hash);

/** True inside the layer over a lesson. */
export const InLayer = createContext(false);

/** Leads back to where the learner came from, in one step, however many of the coach's pages lie between. */
export function useWayBack(): (back: string) => void {
  const router = useRouter(), layer = use(InLayer);
  return (back) => {
    const n = depth();
    if (isCoachPage(back.split(/[?#]/)[0])) {
      if (n > (layer ? 1 : 0)) history.back();
      else open(back);
    } else if (layer && n > 0) history.go(-n);
    else router.push(back);
  };
}

/** Where this question stands, for the way back to it. */
export function here(lesson: string, key: string): string {
  const { pathname, search } = location;
  return isCoachPage(pathname) ? pathname + search : pathname === `/lessons/${lesson}` ? `${pathname}#at-${key}` : pathname + (pathname.startsWith("/practice") ? search : "");
}

const isPlain = (e: MouseEvent) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

/** A link to one of the coach's pages. */
export function CoachLink({ href, onClick, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return (
    <a
      href={href} {...props}
      onClick={(e) => {
        onClick?.(e);
        if (!isPlain(e) || hosts === 0) return;
        e.preventDefault();
        open(href);
      }}
    />
  );
}

/** A link back. In a new tab it opens the page itself. */
export function BackLink({ to, onClick, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }) {
  const goBack = useWayBack();
  return (
    <a
      href={to} {...props}
      onClick={(e) => {
        onClick?.(e);
        if (!isPlain(e)) return;
        e.preventDefault();
        goBack(to);
      }}
    />
  );
}

/** The step of the lesson below that someone wants to read once the layer is gone, and the coach's page they come from. */
let landing: { id: string; from: string } | null = null;
export function takeLanding() {
  const to = landing;
  landing = null;
  return to;
}

const below = (step: string) => document.getElementById(`at-${step}`);
/** The lesson below has not come to this step yet, so there is nothing to go to. */
export function useAhead(step: string | undefined): boolean {
  const place = use(InLayer) && step ? below(step) : null;
  return place !== null && place.offsetParent === null;
}

/**
 * A link to a lesson, or to one of its steps. When that lesson lies under the layer, the layer goes away and the page moves to the step.
 * Over any other page it opens beside it, for a review or a warm-up in the middle must not be lost.
 */
export function LessonLink({ lesson, step, className, children }: { lesson: string; /** The key of a step. */ step?: string; className: string; children: ReactNode }) {
  const layer = use(InLayer), goBack = useWayBack();
  const href = step ? stepAddress(lesson, step) : `/lessons/${lesson}`, place = layer && step ? below(step) : null;
  if (!place) return <Link href={href} prefetch={false} target={layer ? "_blank" : undefined} className={className}>{children}</Link>;
  return (
    <a
      href={href} className={className}
      onClick={(e) => {
        if (!isPlain(e)) return;
        e.preventDefault();
        landing = { id: place.id, from: location.pathname + location.search };
        goBack(`/lessons/${lesson}`);
      }}
    >
      {children}
    </a>
  );
}
