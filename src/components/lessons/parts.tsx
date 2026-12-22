import type { CSSProperties } from "react";

export function Slider({ label, value, min, max, step, show, onChange }: {
  label: string; value: number; min: number; max: number; step: number; show: string; onChange: (value: number) => void;
}) {
  return (
    <label className="block text-sm">
      <span className="flex justify-between"><span>{label}</span><span className="font-semibold tabular-nums">{show}</span></span>
      <input
        type="range" className="slider" min={min} max={max} step={step} value={value}
        style={{ "--filled": `${((value - min) / (max - min)) * 100}%` } as CSSProperties}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

export function Numbers({ items }: { items: [label: string, value: string][] }) {
  return (
    <dl className="flex min-h-16 flex-wrap items-center gap-x-8 gap-y-1 border-t border-line px-4 py-2">
      {items.map(([label, value]) => (
        <div key={label}><dt className="text-[13px] text-muted">{label}</dt><dd className="font-semibold tabular-nums">{value}</dd></div>
      ))}
    </dl>
  );
}
