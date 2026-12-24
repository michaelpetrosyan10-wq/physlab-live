import { chair, pupil, PUPILS } from "@/lib/art/classroom/pupils";

const CHAIR = chair();
const SEATS = PUPILS.map(pupil);

/** The front row, looking at the board. A seat fills for each student who joins, until the row is full. */
export function FrontRow({ joined }: { joined: number }) {
  return (
    <div className="pointer-events-none relative z-10 -mt-5 flex justify-around overflow-hidden px-2" aria-hidden>
      {SEATS.map((markup, i) => (
        <svg key={i} viewBox="-44 -58 88 112" className={`h-[94px] w-[74px] shrink-0 ${i > 7 ? "max-xl:hidden" : i > 4 ? "max-sm:hidden" : ""}`}>
          <g
            className={`transition-transform duration-500 ease-out ${i < joined ? "" : "translate-y-[110px]"}`}
            dangerouslySetInnerHTML={{ __html: markup }}
          />
          <g dangerouslySetInnerHTML={{ __html: CHAIR }} />
        </svg>
      ))}
    </div>
  );
}
