import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Header } from "@/components/ui/header";
import { ROOMS, type RoomId } from "@/lib/practice/rooms";
import { LINK } from "./link";
import { RoomArt } from "./room-art";

/** One room of the practice room, laid out like a lesson: a picture beside a calm column. On a phone it stands small beside the title, because every new question should be in sight. */
export function Room({ room, children }: { room: RoomId; children: ReactNode }) {
  const { title, line, sky, ink } = ROOMS[room];
  return (
    <div className="min-[740px]:grid min-[740px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] print:!block">
      <div
        className="relative overflow-hidden print:hidden min-[740px]:sticky min-[740px]:top-0 min-[740px]:h-svh max-[1200px]:min-[740px]:[&_header_a>span]:hidden max-[1000px]:min-[740px]:[&_header]:px-4 max-[1000px]:min-[740px]:[&_header_nav_a]:px-1.5"
        style={{ background: sky, "--art-ink": ink } as CSSProperties}
      >
        <Header art nav />
        <div className="absolute bottom-0 right-0 top-11 w-[46%] max-[739px]:[mask-composite:intersect] max-[739px]:[mask-image:linear-gradient(to_right,transparent,#000_45%),linear-gradient(transparent,#000_40%)] min-[740px]:top-0 min-[740px]:w-full"><RoomArt room={room} first /></div>
        <div className="on-art relative z-10 px-4 pb-4 pt-[58px] max-[739px]:max-w-[66%] min-[740px]:pb-5 min-[740px]:pt-[72px] min-[900px]:px-7">
          <h1 className="text-[30px] font-extrabold leading-[1.08] tracking-[-0.01em] min-[740px]:text-[clamp(34px,3.6vw,50px)]">{title}</h1>
          <p className="mt-1.5 text-base leading-snug min-[740px]:max-w-[92%] min-[740px]:text-[19px]">{line}</p>
        </div>
      </div>
      <main className="mx-auto w-full max-w-[760px] px-4 pb-24 pt-2 min-[740px]:mx-0 min-[740px]:px-[clamp(22px,4vw,60px)] min-[740px]:pt-4 print:max-w-none print:!p-0">
        <p className="print:hidden"><Link href="/practice" className={`inline-flex min-h-11 items-center ${LINK}`}>The practice room</Link></p>
        <div className="pt-2">{children}</div>
      </main>
    </div>
  );
}
