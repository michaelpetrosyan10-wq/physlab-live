"use client";

import type { ReactNode } from "react";
import { Header } from "@/components/ui/header";
import { defaultParams, type ModuleId } from "@/lib/lab/modules";
import { Lab } from "./lab";

/** An experiment for one person, with nothing locked. */
export function Playground({ module, children }: { module: ModuleId; children: ReactNode }) {
  return (
    <Lab
      solo
      initial={{ module, params: defaultParams(module), locked: false, predictMode: false }}
      header={<Header art nav />}
    >
      {children}
    </Lab>
  );
}
