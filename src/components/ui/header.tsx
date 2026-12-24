"use client";

import { Moon, Sun } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { toggleTheme } from "@/lib/hooks/use-theme";
import { IconButton } from "./controls";

/** The mark takes the text color around it. `full` keeps the name on small screens. */
export function Logo({ full = false }: { full?: boolean }) {
  return (
    <Link href="/" aria-label="PhysLab Live home" className="flex min-h-11 min-w-11 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg font-display text-xl font-bold">
      <svg viewBox="0 0 34 26" className="h-[26px] w-[34px]" aria-hidden fill="none">
        <path d="M3 23C8 2 20 1 25.5 12" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
        <circle cx="27.5" cy="18" r="5.5" fill="var(--flare)" />
      </svg>
      <span className={full ? "" : "max-sm:hidden"}>PhysLab Live</span>
    </Link>
  );
}

export function ThemeToggle() {
  return (
    <IconButton label="Switch between light and dark" onClick={toggleTheme} className="!text-inherit">
      <Moon className="size-[21px] dark:hidden" aria-hidden />
      <Sun className="hidden size-[21px] dark:block" aria-hidden />
    </IconButton>
  );
}

const NAV =
  "inline-flex min-h-11 items-center rounded-[10px] px-2 text-[15.5px] font-semibold max-[350px]:px-1 hover:bg-[color-mix(in_srgb,currentColor_16%,transparent)] sm:px-3.5 sm:text-base";

interface Props {
  children?: ReactNode;
  nav?: boolean;
  /** Lies over the top of a picture instead of taking its own row. The parent must be `relative`. */
  art?: boolean;
}

export function Header({ children, nav = false, art = false }: Props) {
  return (
    <header
      className={`z-20 flex min-h-14 shrink-0 items-center gap-x-1 pl-4 pr-3 sm:min-h-16 sm:gap-x-1.5 sm:px-7 ${art ? "on-art absolute inset-x-0 top-0" : ""}`}
    >
      <Logo />
      {nav && (
        <nav aria-label="Main" className="ml-auto flex sm:gap-1">
          <Link href="/lessons" className={NAV}>Lessons</Link>
          <Link href="/practice" prefetch={false} className={NAV}>Practice</Link>
          {/* Four do not fit on a narrow phone. The mark leads to the experiments as well. */}
          <Link href="/#experiments" className={`${NAV} max-[460px]:hidden`}>Experiments</Link>
          <Link href="/teacher" className={NAV}>Teachers</Link>
        </nav>
      )}
      {children}
      <div className={children || nav ? "" : "ml-auto"}>
        <ThemeToggle />
      </div>
    </header>
  );
}
