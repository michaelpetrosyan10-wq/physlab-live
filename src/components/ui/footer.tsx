import Link from "next/link";
import { Logo } from "./header";

const LINK = "inline-flex min-h-11 items-center hover:underline";

/** The same dark band closes every page. `wide` lines it up with an experiment, which uses more of the screen. */
export function Footer({ wide = false }: { wide?: boolean }) {
  return (
    <footer className="on-scene bg-night py-7">
      <div className={`wrap flex flex-wrap items-center gap-x-6 gap-y-1.5 ${wide ? "" : "[--wrap:1240px]"}`}>
        <div className="mr-auto max-md:w-full"><Logo full /></div>
        <Link href="/lessons" className={LINK}>Lessons</Link>
        <Link href="/practice" prefetch={false} className={LINK}>Practice</Link>
        <Link href="/#experiments" className={LINK}>Experiments</Link>
        <Link href="/teacher" className={LINK}>Teachers</Link>
      </div>
    </footer>
  );
}
