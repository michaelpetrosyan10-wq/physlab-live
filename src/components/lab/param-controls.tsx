"use client";

import { Lock } from "lucide-react";
import { useId, useState, type CSSProperties } from "react";
import { MathSymbol } from "@/components/ui/controls";
import { bySteps } from "@/lib/lab/format";
import { MODULES, type ModuleId, type Params, type ParamSpec } from "@/lib/lab/modules";

interface RowProps {
  spec: ParamSpec;
  value: number;
  disabled: boolean;
  onChange: (value: number) => void;
}

function ParamRow({ spec, value, disabled, onChange }: RowProps) {
  const id = useId();
  // Holds unfinished typing such as "3." so the box does not fight the user.
  const [draft, setDraft] = useState<string | null>(null);
  const filled = `${((value - spec.min) / (spec.max - spec.min)) * 100}%`;

  const commit = () => {
    const typed = Number(draft);
    if (draft !== null && draft.trim() !== "" && Number.isFinite(typed)) onChange(typed);
    setDraft(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-sm">
          {spec.label} <span className="ml-0.5 text-muted"><MathSymbol text={spec.symbol} /></span>
        </label>
        <span className="flex items-baseline gap-1 text-sm">
          <input
            type="text"
            inputMode="decimal"
            aria-label={`${spec.label}${spec.unit ? ` in ${spec.unit}` : ""}`}
            className="h-8 w-16 rounded-md border border-line bg-surface px-2 text-right tabular-nums disabled:border-transparent disabled:bg-transparent"
            disabled={disabled}
            value={draft ?? bySteps(value, spec.step).replace("\u2212", "-")}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => e.key === "Enter" && commit()}
          />
          <span className="w-11 text-[13px] text-muted">{spec.unit}</span>
        </span>
      </div>
      <input
        id={id}
        type="range"
        className="slider"
        style={{ "--filled": filled } as CSSProperties}
        min={spec.min}
        max={spec.max}
        step={spec.step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

interface Props {
  module: ModuleId;
  params: Params;
  locked: boolean;
  /** Set while a prediction is locked in: changing settings would void it. */
  held?: boolean;
  onParam: (key: string, value: number) => void;
  onPreset: (params: Params) => void;
}

export function ParamControls({ module, params, locked, held = false, onParam, onPreset }: Props) {
  const def = MODULES[module];
  const disabled = locked || held;
  return (
    <div>
      {locked && (
        <p className="mb-3 flex items-center gap-2 rounded-md bg-raised px-3 py-2 text-sm text-muted">
          <Lock className="size-4 shrink-0" aria-hidden /> Your teacher has set these values.
        </p>
      )}
      {!locked && held && (
        <p className="mb-3 rounded-md bg-raised px-3 py-2 text-sm text-muted">
          Settings are fixed while your prediction is locked in.
        </p>
      )}
      {!disabled && (
        <div className="mb-4 flex flex-wrap gap-1.5" role="group" aria-label="Presets">
          {def.presets.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => onPreset(preset.params)}
              className="min-h-8 rounded-full border border-line bg-surface px-3 text-[13px] transition-colors hover:border-accent hover:text-accent"
            >
              {preset.label}
            </button>
          ))}
        </div>
      )}
      <div className="space-y-2.5">
        {def.params.map((spec) => (
          <ParamRow
            key={`${module}-${spec.key}`}
            spec={spec}
            value={params[spec.key]}
            disabled={disabled}
            onChange={(value) => onParam(spec.key, value)}
          />
        ))}
      </div>
    </div>
  );
}
