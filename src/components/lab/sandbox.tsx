"use client";

import { useState } from "react";
import { Header } from "@/components/ui/header";
import { defaultConfig } from "@/lib/rooms";
import { Lab } from "./lab";

export function Sandbox() {
  const [initial] = useState(() => ({ ...defaultConfig(), locked: false, predictMode: false }));
  return (
    <Lab
      solo
      initial={initial}
      header={(tabs) => (
        <Header>
          <div className="order-last w-full sm:order-none sm:mx-auto sm:w-auto">{tabs}</div>
        </Header>
      )}
    />
  );
}
