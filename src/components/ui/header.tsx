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
      <span>PhysLab Live</span>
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

export function Header({ children }: { children?: ReactNode }) {
  return (
    <header className="flex min-h-14 shrink-0 flex-wrap items-center gap-x-4 gap-y-1 border-b border-line bg-surface px-4 py-1.5">
      <Logo />
      {children}
      <div className={children ? "" : "ml-auto"}>
        <ThemeToggle />
      </div>
    </header>
  );
}
