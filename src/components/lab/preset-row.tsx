import type { ModuleId, Preset } from "@/lib/lab/modules";
import { LOOKS } from "@/lib/worlds/looks";

interface Props {
  module: ModuleId;
  presets: Preset[];
  current: Preset | null;
  onPick: (preset: Preset) => void;
}

/** One-tap setups. A world can give each one a small round picture. */
export function PresetRow({ module, presets, current, onPick }: Props) {
  const { thumbs = {} } = LOOKS[module];
  const pictured = presets.every(({ label }) => thumbs[label]);
  return (
    <>
      <h2 className="mr-2 whitespace-nowrap text-[19px] font-bold max-md:w-full max-md:text-lg">Try this</h2>
      {presets.map((preset) => (
        <button
          key={preset.label}
          type="button"
          aria-pressed={current === preset}
          onClick={() => onPick(preset)}
          className={`flex items-center justify-center gap-2.5 border-2 font-display text-[17px] font-bold leading-tight hover:border-line-strong ${
            current === preset ? "border-ink bg-ink text-inverse" : "border-transparent bg-raised"
          } ${
            pictured
              ? "min-h-[54px] rounded-full py-1 pl-1.5 pr-4.5 max-md:min-w-0 max-md:flex-1 max-md:basis-0 max-md:flex-col max-md:gap-1.5 max-md:rounded-[14px] max-md:px-0.5 max-md:pb-2 max-md:pt-1.5 max-md:whitespace-nowrap max-md:text-[15px]"
              : "min-h-[54px] rounded-full px-5 max-md:min-h-11 max-md:px-4 max-md:text-base"
          }`}
        >
          {pictured && (
            <svg viewBox="0 0 56 56" className="size-11 shrink-0 max-md:size-9" aria-hidden dangerouslySetInnerHTML={{ __html: thumbs[preset.label] }} />
          )}
          {preset.label}
        </button>
      ))}
    </>
  );
}
