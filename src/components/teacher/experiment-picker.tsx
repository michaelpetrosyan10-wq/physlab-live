"use client";

import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { IconButton } from "@/components/ui/controls";
import { MODULES, type ModuleId } from "@/lib/lab/modules";
import { SIMULATIONS } from "@/lib/simulations";
import { paletteOf } from "@/lib/worlds/looks";
import { WorldPicture } from "./world-picture";

interface Props {
  current: ModuleId;
  onPick: (module: ModuleId) => void;
  onClose: () => void;
}

/** All the experiments as small worlds. Takes the place of the setup until one is chosen. */
export function ExperimentPicker({ current, onPick, onClose }: Props) {
  const chosen = useRef<HTMLButtonElement>(null);
  useEffect(() => chosen.current?.focus(), []);

  return (
    <div className="flex min-h-0 flex-1 flex-col" onKeyDown={(e) => e.key === "Escape" && onClose()}>
      <div className="flex items-center justify-between py-2.5 pl-5 pr-2.5">
        <h2 id="setup-heading" className="text-2xl font-bold">Pick an experiment</h2>
        <IconButton label="Keep the current experiment" onClick={onClose}>
          <X className="size-6" aria-hidden />
        </IconButton>
      </div>
      <ul className="grid min-h-0 grid-cols-2 gap-3 px-5 pb-6 pt-1.5 sm:max-lg:grid-cols-3 lg:overflow-y-auto">
        {SIMULATIONS.map(({ module }) => {
          const { topic, shortTitle } = MODULES[module];
          const picked = module === current;
          return (
            <li key={module}>
              <button
                ref={picked ? chosen : undefined}
                type="button"
                aria-pressed={picked}
                onClick={() => onPick(module)}
                className={`flex h-full w-full flex-col overflow-hidden rounded-2xl text-left text-white hover:outline-3 hover:outline-white/70 ${
                  picked ? "outline-4 outline-white" : ""
                }`}
                style={{ background: paletteOf(module).ground }}
              >
                <WorldPicture module={module} className="h-[92px] w-full sm:max-lg:h-[130px]" />
                <span className="relative px-3 pb-3 pt-1.5">
                  <span className="block text-sm text-white/90">{topic}</span>
                  <span className="block font-display text-lg font-bold leading-[1.15]">{shortTitle}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
