import { Art } from "@/components/ui/art";
import type { ModuleId } from "@/lib/lab/modules";

/** These are drawn almost square for the home page. In a low frame, show their middle and not only their ground. */
const TALL: Partial<Record<ModuleId, string>> = { projectile: "-translate-y-[20%]", orbit: "-translate-y-[14%]" };

/** An experiment's world, cropped to fill a low, wide frame. Pictures that end in plain ground let the caption move up onto it. */
export function WorldPicture({ module, first, className }: { module: ModuleId; first?: boolean; className: string }) {
  const shift = TALL[module];
  return (
    <span className={`block overflow-hidden ${shift ? "" : "-mb-3"} ${className}`}>
      <span className={shift ? `block aspect-[616/490] ${shift}` : "block h-full"}><Art name={`tile-${module}`} first={first} /></span>
    </span>
  );
}
