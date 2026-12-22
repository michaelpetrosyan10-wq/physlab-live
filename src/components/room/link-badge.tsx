import type { LinkStatus } from "@/lib/rooms";

const LABELS: Record<LinkStatus, string> = {
  connecting: "Connecting",
  live: "Live",
  polling: "Live, updating every few seconds",
  offline: "Reconnecting",
};

export function LinkBadge({ link }: { link: LinkStatus }) {
  const good = link === "live" || link === "polling";
  return (
    <span className="flex items-center gap-1.5 text-[13px] text-muted" role="status">
      <span className={`size-2 rounded-full ${good ? "bg-accent" : "border-2 border-line-strong"}`} aria-hidden />
      {LABELS[link]}
    </span>
  );
}
