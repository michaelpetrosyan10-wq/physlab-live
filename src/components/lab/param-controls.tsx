"use client";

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

function ChoiceRow({ spec, value, disabled, onChange }: RowProps) {
  return (
    <div role="group" aria-label={spec.label}>
      <p className="text-sm">{spec.label}</p>
      <div className="mt-1.5 flex rounded-lg bg-raised p-1">
        {spec.choices?.map((choice, i) => (
          <button
            key={choice}
            type="button"
            aria-pressed={i === value}
            disabled={disabled}
            onClick={() => onChange(i)}
            className={`min-h-9 flex-1 rounded-md px-2 text-sm font-medium leading-tight disabled:cursor-not-allowed ${
              i === value ? "bg-surface shadow-sm" : "text-muted hover:text-ink"
            }`}
          >
            {choice}
          </button>
        ))}
      </div>
    </div>
  );
}

function SliderRow({ spec, value, disabled, onChange }: RowProps) {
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

interface FieldsProps {
  module: ModuleId;
  params: Params;
  disabled: boolean;
  /** Only the few main settings, only the others, or everything. */
  show: "main" | "rest" | "all";
  /** Narrows it further to these settings, in this order. */
  only?: string[];
  className: string;
  onParam: (key: string, value: number) => void;
}

export function ParamFields({ module, params, disabled, show, only, className, onParam }: FieldsProps) {
  const all = MODULES[module].params;
  const specs = only
    ? only.flatMap((key) => all.filter((spec) => spec.key === key))
    : all.filter((spec) => show === "all" || (show === "main") === Boolean(spec.main));
  return (
    <div className={className}>
      {specs.map((spec) => {
        const Row = spec.choices ? ChoiceRow : SliderRow;
        return (
          <Row
            key={`${module}-${spec.key}`}
            spec={spec}
            value={params[spec.key]}
            disabled={disabled}
            onChange={(value) => onParam(spec.key, value)}
          />
        );
      })}
    </div>
  );
}
