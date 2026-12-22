"use client";

import { Moon, Sun } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { toggleTheme } from "@/lib/hooks/use-theme";
import { IconButton } from "./controls";

export function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2 rounded-md font-semibold tracking-tight">
      <svg viewBox="0 0 28 20" className="h-5 w-7" aria-hidden fill="none">
        <path d="M2 18C7 1 17 1 21 13" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="22.5" cy="16" r="3" fill="var(--ink)" />
      </svg>
      <span className="max-[430px]:sr-only">PhysLab Live</span>
    </Link>
  );
}

export function ThemeToggle() {
  return (
    <IconButton label="Switch between light and dark" onClick={toggleTheme}>
      <Moon className="size-[18px] dark:hidden" aria-hidden />
      <Sun className="hidden size-[18px] dark:block" aria-hidden />
    </IconButton>
  );
}

const NAV = "inline-flex min-h-10 items-center rounded-md px-2 text-sm sm:px-3 font-medium text-muted hover:bg-raised hover:text-ink";

export function Header({ children, nav = false }: { children?: ReactNode; nav?: boolean }) {
  return (
    <header className="flex min-h-14 shrink-0 flex-wrap items-center gap-x-1 gap-y-1 sm:gap-x-4 border-b border-line bg-surface px-4 py-1.5">
      <Logo />
      {nav && (
        <nav aria-label="Main" className="ml-auto flex">
          <Link href="/lessons" className={NAV}>Lessons</Link>
          <Link href="/#experiments" className={NAV}>Experiments</Link>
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
