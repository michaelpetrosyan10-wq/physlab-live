import type { Metadata } from "next";
import Link from "next/link";
import { Art } from "@/components/ui/art";
import { buttonClass } from "@/components/ui/controls";
import { Header } from "@/components/ui/header";
import { ball } from "@/lib/art/kit";

export const metadata: Metadata = { title: "Page not found" };

/** A shot that went much too far, all the way from the Earth to the Moon. */
export default function NotFound() {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-[#0b0f22] text-white [--focus:#ffffff]">
      <Header art nav />
      <main className="wrap relative z-10 pt-[92px] [--wrap:1240px] md:pt-28">
        <h1 className="max-w-[12em] text-[42px] font-extrabold leading-none tracking-[-0.015em] md:text-[64px]">There is nothing out here</h1>
        <p className="mt-4 max-w-[27em] text-lg md:text-xl">
          This page does not exist. The address may be mistyped, or the page may have moved.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/" className={buttonClass("primary", "btn-large")}>Go to the home page</Link>
          <Link href="/lessons" className={buttonClass("white", "btn-large")}>Browse lessons</Link>
        </div>
      </main>
      <div className="relative mt-auto h-[360px] md:-mt-24 md:h-auto md:flex-1" aria-hidden>
        <Art name="scene-projectile-moon" first className="absolute inset-0" />
        <svg viewBox="0 0 1500 520" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full overflow-visible">
          <path d="M1370 200Q1010 -90 914 464" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeDasharray="0 17" />
          <ellipse cx="912" cy="514" rx="52" ry="7" fill="#1a1f33" opacity="0.55" />
          <g dangerouslySetInnerHTML={{ __html: ball(912, 494, 21) }} />
        </svg>
      </div>
      <div className="h-11 border-t-[6px] border-[#d7dbe6] bg-[#2c3247]" />
    </div>
  );
}
