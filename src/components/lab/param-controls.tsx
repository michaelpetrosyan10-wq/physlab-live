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
      <p className="flex min-h-9 items-center text-base font-bold leading-tight">{spec.label}</p>
      <div className="mt-0.5 flex rounded-xl bg-raised p-1">
        {spec.choices?.map((choice, i) => (
          <button
            key={choice}
            type="button"
            aria-pressed={i === value}
            disabled={disabled}
            onClick={() => onChange(i)}
            className={`min-h-10 flex-1 rounded-[9px] px-2 py-1 text-[15px] font-bold leading-tight disabled:cursor-not-allowed ${
              i === value ? "bg-ink text-inverse" : "text-muted hover:text-ink"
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
    <div className="min-w-0">
      <div className="flex items-center gap-2">
        <label htmlFor={id} className="mr-auto text-base font-bold leading-tight">
          {spec.label} <span className="ml-0.5 whitespace-nowrap font-normal"><MathSymbol text={spec.symbol} /></span>
        </label>
        <input
          type="text"
          inputMode="decimal"
          aria-label={`${spec.label}${spec.unit ? ` in ${spec.unit}` : ""}`}
          className="h-10 w-[70px] shrink-0 rounded-[10px] border-[1.5px] border-line-strong bg-transparent px-2 text-right text-base font-bold tabular-nums disabled:border-transparent"
          disabled={disabled}
          value={draft ?? bySteps(value, spec.step).replace("\u2212", "-")}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => e.key === "Enter" && commit()}
        />
        {spec.unit && <span className="min-w-6 text-base">{spec.unit}</span>}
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

/** Sliders for an experiment. They take their colors from `on-scene` when they sit on a world's ground. */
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
