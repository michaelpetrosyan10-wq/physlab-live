"use client";

import { MODULE_IDS, MODULES, type ModuleId } from "@/lib/lab/modules";

interface Props {
  value: ModuleId;
  onChange: (id: ModuleId) => void;
  disabled?: boolean;
}

export function ModuleTabs({ value, onChange, disabled = false }: Props) {
  return (
    <div role="group" aria-label="Experiment" className="flex rounded-lg bg-raised p-1">
      {MODULE_IDS.map((id) => (
        <button
          key={id}
          type="button"
          aria-pressed={id === value}
          disabled={disabled && id !== value}
          onClick={() => id !== value && onChange(id)}
          className={`min-h-9 flex-1 whitespace-nowrap rounded-md px-3 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 sm:px-4 ${
            id === value ? "bg-surface text-ink shadow-sm" : "text-muted hover:text-ink"
          }`}
        >
          {MODULES[id].shortTitle}
        </button>
      ))}
    </div>
  );
}
