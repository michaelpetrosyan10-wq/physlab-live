import type { Metadata } from "next";
import Link from "next/link";
import { OpenRound, SavedNote } from "@/components/practice/notes";
import { RoomArt } from "@/components/practice/room-art";
import { SafeReminder } from "@/components/practice/safe-reminder";
import { Footer } from "@/components/ui/footer";
import { Header } from "@/components/ui/header";
import { ROOMS, type RoomId } from "@/lib/practice/rooms";

export const metadata: Metadata = {
  title: "The practice room",
  description: "New physics problems without end, guessing the sizes of things, spotting impossible formulas, a collection of every formula, and worksheets to print. Free, with no accounts.",
  alternates: { canonical: "/practice" },
};

/** The rooms in reading order. On wide screens they close without gaps. */
const TILES: [RoomId, span: string][] = [
  ["problems", "col-span-2 row-span-2"], ["sizes", ""], ["believe", ""], ["say", ""], ["formulas", ""], ["cannot", "col-span-2"], ["worksheet", ""], ["safe", ""],
];

export default function Practice() {
  return (
    <div className="bg-night text-white [--focus:#ffffff]">
      <div className="on-scene relative overflow-hidden">
        <Header art nav />
        <div className="wrap pt-[84px] [--wrap:1240px] md:pt-[104px]">
          <h1 className="text-[42px] font-extrabold leading-none md:text-[60px]">The practice room</h1>
          <p className="mt-3.5 max-w-[34em] text-[19px]">Good for five minutes or for an hour. Pick a door. Nothing here is a test, and a wrong guess is where the learning starts.</p>
        </div>
      </div>
      <main className="wrap pb-16 pt-7 [--wrap:1240px] md:pt-9">
        <SafeReminder />
        <ul className="grid grid-cols-2 gap-3 [grid-auto-rows:minmax(268px,auto)] md:gap-4 min-[900px]:grid-cols-4 min-[900px]:[grid-auto-rows:330px]">
          {TILES.map(([id, span]) => <Tile key={id} id={id} span={span} />)}
        </ul>
      </main>
      <Footer />
    </div>
  );
}

function Tile({ id, span }: { id: RoomId; span: string }) {
  const { title, line, ground } = ROOMS[id];
  const big = id === "problems";
  return (
    <li className={span}>
      <Link
        href={`/practice/${id}`} prefetch={false}
        className={`group flex h-full flex-col overflow-hidden rounded-2xl ${span === "col-span-2" ? "min-[900px]:flex-row-reverse" : ""} text-white transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-4 focus-visible:outline-white md:rounded-[20px]`}
        style={{ background: ground }}
      >
        <span className={`relative block flex-1 overflow-hidden ${big ? "min-h-[210px]" : "min-h-[130px]"}`}><RoomArt room={id} className="absolute inset-0 size-full origin-bottom transition-transform duration-500 ease-out group-hover:scale-105" /></span>
        <span className={`relative -mt-px block px-3.5 pb-3.5 pt-2 md:px-5 md:pb-[18px] ${span === "col-span-2" ? "min-[900px]:mt-auto min-[900px]:w-[44%]" : ""}`}>
          <span className={`block font-display leading-[1.12] ${big ? "text-[30px] font-extrabold xl:text-4xl" : "text-xl font-bold xl:text-[23px]"}`}>{title}</span>
          <span className={`mt-1 block leading-snug text-white/90 ${big ? "text-lg" : "text-base"}`}>{line}</span>
          {big && <OpenRound />}
          {id === "safe" && <SavedNote />}
        </span>
      </Link>
    </li>
  );
}
