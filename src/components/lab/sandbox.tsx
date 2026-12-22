"use client";

import { useSearchParams } from "next/navigation";
import { Header } from "@/components/ui/header";
import { defaultParams, isModuleId, type ModuleId } from "@/lib/lab/modules";
import { Lab } from "./lab";

export function Sandbox({ module }: { module: ModuleId }) {
  return (
    <Lab
      solo
      initial={{ module, params: defaultParams(module), locked: false, predictMode: false }}
      header={(tabs) => (
        <Header>
          <div className="order-last w-full sm:order-none sm:mx-auto sm:w-auto">{tabs}</div>
        </Header>
      )}
    />
  );
}

/** Opens the experiment named in the address, such as /sandbox?module=incline. */
export function SandboxFromUrl() {
  const wanted = useSearchParams().get("module");
  const id = isModuleId(wanted) ? wanted : "projectile";
  return <Sandbox key={id} module={id} />;
}
