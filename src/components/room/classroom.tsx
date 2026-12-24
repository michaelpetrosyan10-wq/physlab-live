import type { ReactNode } from "react";
import type { ClassroomArt } from "@/lib/art/classroom/pictures";

function Picture({ name, className }: { name: ClassroomArt; className: string }) {
  return (
    // next/image cannot improve an SVG, and would ship a script to try.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/teacher/art/${name}.svg`} alt="" draggable={false} fetchPriority="high" className={`absolute inset-x-0 -z-10 block w-full max-w-none ${className}`} />
  );
}

interface Props {
  /** Evening once the room is closed. */
  light?: "day" | "evening";
  /** "bare" where a board covers most of the wall, so no window is left half hidden. */
  wall?: "bare";
  /** Who sits in the rows at the bottom. Leave out for a bare wall. */
  rows?: "class" | "free-seat" | "empty";
  className?: string;
  children: ReactNode;
}

/** A classroom wall with the class in front of it. Whatever it is given hangs on that wall. */
export function Classroom({ light = "day", wall, rows, className = "", children }: Props) {
  return (
    <div className={`relative isolate flex flex-col overflow-hidden text-white ${light === "day" ? "bg-[#1f6b62]" : "bg-[#234f60]"} ${className}`}>
      <Picture name={wall ?? light} className="inset-y-0 h-full" />
      {children}
      {/* Keeps its place below the board, however tall the writing on it gets. */}
      {rows && (
        <div className="relative isolate mt-auto h-[clamp(150px,31svh,330px)] shrink-0" aria-hidden>
          <Picture name={rows} className="bottom-0 h-full" />
        </div>
      )}
    </div>
  );
}

/** The blackboard: a wooden frame, a chalk tray and room for writing. */
export function Board({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`relative ${className}`}>
      <div className="on-scene rounded-t-lg border-[10px] border-b-0 border-[#c98a4b] bg-[#0f3a38] md:border-[12px] md:border-b-0">{children}</div>
      <div className="relative -mx-1.5 h-4 rounded-[4px] bg-[#8a5628]" aria-hidden>
        <span className="absolute bottom-full left-[8%] h-1.5 w-10 rounded-sm bg-white" />
        <span className="absolute bottom-full left-[calc(8%+50px)] h-1.5 w-7 rounded-sm bg-gold" />
        <span className="absolute bottom-full right-[8%] h-3 w-16 rounded-t-[3px] bg-[#e9f2ef]" />
      </div>
    </div>
  );
}

/** A shot and a graph in chalk, for a board with room to spare. The ball is the only thing in color. */
export function ChalkDoodles({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 110" className={className} fill="none" stroke="#9fc9bc" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M6 102Q88 -26 172 102" strokeDasharray="0 9" />
      <circle cx="132" cy="52" r="9" fill="var(--flare)" stroke="none" />
      <path d="M250 8V102H414M250 102Q300 98 330 60T410 14" />
    </svg>
  );
}
