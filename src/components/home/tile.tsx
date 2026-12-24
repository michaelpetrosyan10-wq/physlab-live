import Link from "next/link";
import { Art } from "@/components/ui/art";
import { MODULES } from "@/lib/lab/modules";
import type { SimulationPage } from "@/lib/simulations";
import { paletteOf } from "@/lib/worlds/looks";

export type TileShape = "small" | "wide" | "tall" | "big";

const SPAN: Record<TileShape, string> = { small: "", wide: "col-span-2", tall: "row-span-2", big: "col-span-2 row-span-2" };
const QUESTION: Record<TileShape, string> = {
  small: "text-lg md:text-[19px] xl:text-[22px]",
  tall: "text-lg md:text-[19px] xl:text-[22px]",
  wide: "text-[22px] md:text-[21px] xl:text-[25px]",
  big: "text-[28px] font-extrabold xl:text-4xl",
};

interface Props {
  page: SimulationPage;
  shape: TileShape;
  /** Lets the picture run behind the caption, for a world without a ground. */
  full?: boolean;
  className?: string;
}

/** One experiment on the home page: its world, with the question standing on the ground. */
export function Tile({ page: { slug, module }, shape, full = false, className = "" }: Props) {
  const { topic, question } = MODULES[module];
  return (
    <li className={`${SPAN[shape]} ${className}`}>
      <Link
        href={`/simulations/${slug}`}
        className="group relative isolate flex h-full flex-col overflow-hidden rounded-2xl text-white transition-transform duration-200 focus-visible:outline-4 focus-visible:outline-white hover:-translate-y-1 md:rounded-[20px]"
        style={{ background: paletteOf(module).ground }}
      >
        <div className={full ? "absolute inset-0 max-md:bottom-[12%]" : "min-h-0 flex-1 overflow-hidden"}>
          <Art name={`tile-${module}`} className="origin-bottom transition-transform duration-500 ease-out group-hover:scale-105" />
        </div>
        <div className={`relative -mt-px px-3.5 pb-3.5 pt-2 md:px-5 md:pb-[18px] md:pt-2.5 ${full ? "mt-auto md:max-w-[72%]" : ""}`}>
          <p className="text-[15px] text-white/90">{topic}</p>
          <h3 className={`mt-0.5 font-bold leading-[1.15] ${QUESTION[shape]}`}>{question}</h3>
        </div>
      </Link>
    </li>
  );
}
