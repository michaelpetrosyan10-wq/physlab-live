import type { LinkStatus } from "@/lib/rooms";

const LABELS: Record<LinkStatus, string> = {
  connecting: "Connecting",
  live: "Live",
  polling: "Live, updating every few seconds",
  offline: "Reconnecting",
};

/** Sits on art, so it takes the color of the text around it. */
export function LinkBadge({ link }: { link: LinkStatus }) {
  const good = link === "live" || link === "polling";
  return (
    <span className="flex items-center gap-2 text-[15px] font-semibold leading-tight" role="status">
      <span className={`size-2.5 shrink-0 rounded-full ${good ? "bg-current" : "border-2 border-current"}`} aria-hidden />
      {LABELS[link]}
    </span>
  );
}
